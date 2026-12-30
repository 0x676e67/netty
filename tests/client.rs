#![allow(warnings)]
#![allow(clippy::unused_io_amount)]

mod support;

#[cfg(feature = "http2")]
#[path = "client/h2_connect.rs"]
mod h2_connect;

#[cfg(feature = "tunnel")]
#[path = "client/tunnel.rs"]
mod tunnel;

use std::{
    convert::Infallible,
    fmt,
    future::Future,
    io::{Read, Write},
    net::{SocketAddr, TcpListener},
    pin::Pin,
    thread,
    time::Duration,
};

use bytes::Bytes;
use futures_channel::oneshot;
use futures_util::future::{self, FutureExt, LocalBoxFuture, TryFuture, TryFutureExt};
use http::uri::PathAndQuery;
use http_body_util::{BodyExt, StreamBody};
use hyper::{
    Method, Request, StatusCode, Uri, Version,
    body::Frame,
    header::{HeaderMap, HeaderName, HeaderValue},
};
use support::TokioIo;
use tokio::net::TcpStream;

fn s(buf: &[u8]) -> &str {
    std::str::from_utf8(buf).expect("from_utf8")
}

async fn concat<B>(b: B) -> Result<Bytes, B::Error>
where
    B: hyper::body::Body,
{
    b.collect().await.map(|c| c.to_bytes())
}

async fn concat_with_trailers<B>(b: B) -> Result<(Bytes, Option<HeaderMap>), B::Error>
where
    B: hyper::body::Body,
{
    let collect = b.collect().await?;
    let trailers = collect.trailers().cloned();
    let bytes = collect.to_bytes();

    Ok((bytes, trailers))
}

async fn tcp_connect(addr: &SocketAddr) -> std::io::Result<TokioIo<TcpStream>> {
    TcpStream::connect(*addr).await.map(TokioIo::new)
}

#[derive(Clone)]
struct HttpInfo {
    remote_addr: SocketAddr,
}

#[derive(Debug)]
enum Error {
    Io(std::io::Error),
    Proto(netty::Error),
    AbsoluteUriRequired,
    UnsupportedVersion,
}

impl Error {
    fn is_incomplete_message(&self) -> bool {
        match self {
            Self::Proto(err) => err.is_incomplete_message(),
            _ => false,
        }
    }

    fn is_parse(&self) -> bool {
        match self {
            Self::Proto(err) => err.is_parse(),
            _ => false,
        }
    }

    fn is_parse_status(&self) -> bool {
        match self {
            Self::Proto(err) => err.is_parse_status(),
            _ => false,
        }
    }
}

impl fmt::Display for Error {
    fn fmt(&self, fmt: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::Io(err) => err.fmt(fmt),
            Self::Proto(err) => err.fmt(fmt),
            Self::AbsoluteUriRequired => write!(fmt, "client requires absolute-form URIs"),
            Self::UnsupportedVersion => write!(fmt, "request has unsupported HTTP version"),
        }
    }
}

impl From<std::io::Error> for Error {
    fn from(err: std::io::Error) -> Self {
        Self::Io(err)
    }
}

impl From<netty::Error> for Error {
    fn from(err: netty::Error) -> Self {
        Self::Proto(err)
    }
}

macro_rules! test {
    (
        name: $name:ident,
        server:
            expected: $server_expected:expr,
            reply: $server_reply:expr,
        client:
            $(options: {$(
                $c_opt_prop:ident: $c_opt_val:tt,
            )*},)?
            request: {$(
                $c_req_prop:ident: $c_req_val:tt,
            )*},

            response:
                status: $client_status:ident,
                headers: { $($response_header_name:expr => $response_header_val:expr,)* },
                body: $response_body:expr,
                $(trailers: {$(
                    $response_trailer_name:expr => $response_trailer_val:expr,
                )*},)?
    ) => (
        #[test]
        fn $name() {
            let _ = pretty_env_logger::try_init();
            let rt = support::runtime();

            let res = test! {
                INNER;
                name: $name,
                runtime: &rt,
                server:
                    expected: $server_expected,
                    reply: $server_reply,
                client:
                    $(options: {$(
                        $c_opt_prop: $c_opt_val,
                    )*},)?
                    request: {$(
                        $c_req_prop: $c_req_val,
                    )*},
            }.expect("test");

            assert_eq!(res.status(), StatusCode::$client_status);
            $(
                assert_eq!(
                    res
                        .headers()
                        .get($response_header_name)
                        .expect(concat!("response header '", stringify!($response_header_name), "'")),
                    $response_header_val,
                    "response header '{}'",
                    stringify!($response_header_name),
                );
            )*

            let (body, _trailers) = rt.block_on(concat_with_trailers(res))
                .expect("body concat wait");

            let expected_res_body = Option::<&[u8]>::from($response_body)
                .unwrap_or_default();
            assert_eq!(body.as_ref(), expected_res_body);

            $($(
                assert_eq!(
                    _trailers.as_ref().expect("trailers is None")
                        .get($response_trailer_name)
                        .expect(concat!("trailer header '", stringify!($response_trailer_name), "'")),
                    $response_trailer_val,
                    "trailer '{}'",
                    stringify!($response_trailer_name),
                );
            )*)?
        }
    );
    (
        name: $name:ident,
        server:
            expected: $server_expected:expr,
            reply: $server_reply:expr,
        client:
            request: {$(
                $c_req_prop:ident: $c_req_val:tt,
            )*},

            error: $err:expr,
    ) => (
        #[test]
        fn $name() {
            let _ = pretty_env_logger::try_init();
            let rt = support::runtime();

            let err: Error = test! {
                INNER;
                name: $name,
                runtime: &rt,
                server:
                    expected: $server_expected,
                    reply: $server_reply,
                client:
                    request: {$(
                        $c_req_prop: $c_req_val,
                    )*},
            }.unwrap_err();

            fn infer_closure<F: FnOnce(&Error) -> bool>(f: F) -> F { f }

            let closure = infer_closure($err);
            if !closure(&err) {
                panic!("expected error, unexpected variant: {:?}", err);
            }
        }
    );

    (
        INNER;
        name: $name:ident,
        runtime: $runtime:expr,
        server:
            expected: $server_expected:expr,
            reply: $server_reply:expr,
        client:
            $(options: {$(
                $c_opt_prop:ident: $c_opt_val:tt,
            )*},)?
            request: {$(
                $c_req_prop:ident: $c_req_val:tt,
            )*},
    ) => ({
        let server = TcpListener::bind("127.0.0.1:0").expect("bind");
        let addr = server.local_addr().expect("local_addr");
        let rt = $runtime;

        #[allow(unused_assignments, unused_mut)]
        let mut body = BodyExt::boxed(http_body_util::Empty::<bytes::Bytes>::new());
        let mut req_builder = Request::builder();
        $(
            test!(@client_request; req_builder, body, addr, $c_req_prop: $c_req_val);
        )*
        let mut req = req_builder
            .body(body)
            .expect("request builder");

        let res = async move {
            // Wrapper around hyper::client::conn::Builder with set_host field to mimic
            // hyper::client::Builder.
            struct Builder {
                inner: netty::http1::Http1OptionsBuilder,
                set_host: bool,
                http09_responses: bool,
            }

            impl Builder {
                fn new() -> Self {
                    Self {
                        inner: netty::http1::Http1Options::builder(),
                        set_host: true,
                        http09_responses: false,
                    }
                }

                #[allow(unused)]
                fn set_host(mut self, val: bool) -> Self {
                    self.set_host = val;
                    self
                }

                #[allow(unused)]
                fn http09_responses(mut self, val: bool) -> Self {
                    self.http09_responses = val;
                    self.inner = self.inner.http09_responses(val);
                    self
                }
            }

            impl std::ops::Deref for Builder {
                type Target = netty::http1::Http1OptionsBuilder;

                fn deref(&self) -> &Self::Target {
                    &self.inner
                }
            }

            impl std::ops::DerefMut for Builder {
                fn deref_mut(&mut self) -> &mut Self::Target {
                    &mut self.inner
                }
            }

            #[allow(unused_mut)]
            let mut builder = Builder::new();
            $(builder.inner = builder.inner$(.$c_opt_prop($c_opt_val))*;)?

            if req.version() == Version::HTTP_09 && !builder.http09_responses {
                return Err(Error::UnsupportedVersion);
            }

            if req.version() == Version::HTTP_2 {
                return Err(Error::UnsupportedVersion);
            }

            let host = req.uri().host().ok_or(Error::AbsoluteUriRequired)?;
            let port = req.uri().port_u16().unwrap_or(80);

            let stream = TcpStream::connect(format!("{}:{}", host, port)).await?;

            let extra = HttpInfo {
                remote_addr: stream.peer_addr().unwrap(),
            };

            if builder.set_host {
                let host = req.uri().host().expect("no host in uri");
                let port = req.uri().port_u16().expect("no port in uri");

                let host = format!("{}:{}", host, port);

                req.headers_mut().append("Host", HeaderValue::from_str(&host).unwrap());
            }

            let (mut sender, conn) = netty::conn::http1::Builder::default()
                .options(builder.inner.build())
                .handshake(stream)
                .await
                .unwrap();

            tokio::task::spawn(async move {
                if let Err(err) = conn.await {
                    panic!("{}", err);
                }
            });

            let mut builder = Uri::builder();
            if req.method() == Method::CONNECT {
                builder = builder.authority(format!("{}:{}", req.uri().host().unwrap(), req.uri().port_u16().unwrap()));
            } else {
                builder = builder.path_and_query(req.uri().path_and_query().cloned().unwrap_or(PathAndQuery::from_static("/")));
            }
            *req.uri_mut() = builder.build().unwrap();

            let mut resp = sender.try_send_request(req).await.map_err(|e| e.into_error())?;

            resp.extensions_mut().insert(extra);
            Ok(resp)
        };

        let (tx, rx) = oneshot::channel();

        let thread = thread::Builder::new()
            .name(format!("tcp-server<{}>", stringify!($name)));
        thread.spawn(move || {
            let mut inc = server.accept().expect("accept").0;
            inc.set_read_timeout(Some(Duration::from_secs(5))).expect("set_read_timeout");
            inc.set_write_timeout(Some(Duration::from_secs(5))).expect("set_write_timeout");
            let expected = format!($server_expected, addr=addr);
            let mut buf = [0; 4096];
            let mut n = 0;
            while n < buf.len() && n < expected.len() {
                n += match inc.read(&mut buf[n..]) {
                    Ok(n) => n,
                    Err(e) => panic!("failed to read request, partially read = {:?}, error: {}", s(&buf[..n]), e),
                };
            }
            assert_eq!(s(&buf[..n]), expected);

            inc.write_all($server_reply.as_ref()).expect("write_all");
            let _ = tx.send(Ok::<_, Error>(()));
        }).expect("thread spawn");

        let rx = rx.expect("thread panicked");

        rt.block_on(future::try_join(res, rx).map_ok(|r| r.0)).map(move |mut resp| {
            // Always check that HttpConnector has set the "extra" info...
            let extra = resp
                .extensions_mut()
                .remove::<HttpInfo>()
                .expect("HttpConnector should set HttpInfo");

            assert_eq!(extra.remote_addr, addr, "HttpInfo should have server addr");

            resp
        })
    });

    (
        @client_request;
        $req_builder:ident,
        $body:ident,
        $addr:ident,
        $c_req_prop:ident: $c_req_val:tt
    ) => ({
        __client_req_prop!($req_builder, $body, $addr, $c_req_prop: $c_req_val)
    });
}

macro_rules! __client_req_prop {
    ($req_builder:ident, $body:ident, $addr:ident, headers: $map:tt) => {{ __client_req_header!($req_builder, $map) }};

    ($req_builder:ident, $body:ident, $addr:ident, method: $method:ident) => {{
        $req_builder = $req_builder.method(Method::$method);
    }};

    ($req_builder:ident, $body:ident, $addr:ident, version: $version:ident) => {{
        $req_builder = $req_builder.version(hyper::Version::$version);
    }};

    ($req_builder:ident, $body:ident, $addr:ident, url: $url:expr) => {{
        $req_builder = $req_builder.uri(format!($url, addr = $addr));
    }};

    ($req_builder:ident, $body:ident, $addr:ident, body: $body_e:expr) => {{
        $body = BodyExt::boxed(http_body_util::Full::from($body_e));
    }};

    ($req_builder:ident, $body:ident, $addr:ident, body_stream: $body_e:expr) => {{
        $body = BodyExt::boxed(StreamBody::new(futures_util::TryStreamExt::map_ok(
            $body_e,
            Frame::data,
        )));
    }};

    ($req_builder:ident, $body:ident, $addr:ident, body_stream_with_trailers: $body_e:expr) => {{
        use support::trailers::StreamBodyWithTrailers;
        let (body, trailers) = $body_e;
        $body = BodyExt::boxed(StreamBodyWithTrailers::with_trailers(
            futures_util::TryStreamExt::map_ok(body, Frame::data),
            trailers,
        ));
    }};
}

macro_rules! __client_req_header {
    ($req_builder:ident, { $($name:expr => $val:expr,)* }) => {{
        $(
        $req_builder = $req_builder.header($name, $val);
        )*
    }}
}

static REPLY_OK: &str = "HTTP/1.1 200 OK\r\nContent-Length: 0\r\n\r\n";

test! {
    name: client_get,

    server:
        expected: "GET / HTTP/1.1\r\nhost: {addr}\r\n\r\n",
        reply: REPLY_OK,

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
        },
        response:
            status: OK,
            headers: {
                "Content-Length" => "0",
            },
            body: None,
}

test! {
    name: client_get_query,

    server:
        expected: "GET /foo?key=val HTTP/1.1\r\nhost: {addr}\r\n\r\n",
        reply: REPLY_OK,

    client:
        request: {
            method: GET,
            url: "http://{addr}/foo?key=val#dont_send_me",
        },
        response:
            status: OK,
            headers: {
                "Content-Length" => "0",
            },
            body: None,
}

test! {
    name: client_get_req_body_implicitly_empty,

    server:
        expected: "GET / HTTP/1.1\r\nhost: {addr}\r\n\r\n",
        reply: REPLY_OK,

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            body: "", // not Body::empty
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_get_req_body_chunked,

    server:
        expected: "\
            GET / HTTP/1.1\r\n\
            transfer-encoding: chunked\r\n\
            host: {addr}\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\r\n\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            headers: {
                "transfer-encoding" => "chunked",
            },
            body: "hello", // not Body::empty
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_transfer_encoding_repair,

    server:
        expected: "\
            GET / HTTP/1.1\r\n\
            transfer-encoding: foo, chunked\r\n\
            host: {addr}\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\r\n\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            headers: {
                "transfer-encoding" => "foo",
            },
            body: "hello", // not Body::empty
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_get_req_body_chunked_http10,

    server:
        expected: "\
            GET / HTTP/1.0\r\n\
            host: {addr}\r\n\
            content-length: 5\r\n\
            \r\n\
            hello\
            ",
        reply: "HTTP/1.0 200 OK\r\ncontent-length: 0\r\n\r\n",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            headers: {
                "transfer-encoding" => "chunked",
            },
            version: HTTP_10,
            body: "hello",
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_get_req_body_chunked_with_trailer,

    server:
        expected: "\
            GET / HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            Transfer-Encoding: chunked\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\
            Trailer: value\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
        },
        response:
            status: OK,
            headers: {},
            body: &b"hello"[..],
}

test! {
    name: client_get_req_body_chunked_with_multiple_trailers,

    server:
        expected: "\
            GET / HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            Transfer-Encoding: chunked\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\
            Trailer: value\r\n\
            another-trainer: another-value\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
        },
        response:
            status: OK,
            headers: {},
            body: &b"hello"[..],
}

test! {
    name: client_post_req_body_chunked_with_trailer,

    server:
        expected: "\
            POST / HTTP/1.1\r\n\
            trailer: chunky-trailer\r\n\
            host: {addr}\r\n\
            transfer-encoding: chunked\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\
            chunky-trailer: header data\r\n\
            \r\n\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: POST,
            url: "http://{addr}/",
            headers: {
                "trailer" => "chunky-trailer",
            },
            body_stream_with_trailers: (
                (futures_util::stream::once(async { Ok::<_, Infallible>(Bytes::from("hello"))})),
                HeaderMap::from_iter(vec![(
                    HeaderName::from_static("chunky-trailer"),
                    HeaderValue::from_static("header data")
                )].into_iter())),
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_post_req_body_chunked_with_trailer_titlecase,

    server:
        expected: "\
            POST / HTTP/1.1\r\n\
            trailer: Chunky-Trailer\r\n\
            host: {addr}\r\n\
            transfer-encoding: chunked\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\
            chunky-trailer: header data\r\n\
            \r\n\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: POST,
            url: "http://{addr}/",
            headers: {
                "trailer" => "Chunky-Trailer",
            },
            body_stream_with_trailers: (
                (futures_util::stream::once(async { Ok::<_, Infallible>(Bytes::from("hello"))})),
                HeaderMap::from_iter(vec![(
                    HeaderName::from_static("chunky-trailer"),
                    HeaderValue::from_static("header data")
                )].into_iter())),
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_res_body_chunked_with_trailer,

    server:
        expected: "GET / HTTP/1.1\r\nte: trailers\r\nhost: {addr}\r\n\r\n",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            transfer-encoding: chunked\r\n\
            trailer: chunky-trailer\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\
            chunky-trailer: header data\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            headers: {
                "te" => "trailers",
            },
        },
        response:
            status: OK,
            headers: {
                "Transfer-Encoding" => "chunked",
            },
            body: &b"hello"[..],
            trailers: {
                "chunky-trailer" => "header data",
            },
}

test! {
    name: client_res_body_chunked_with_trailer_titlecase,

    server:
        expected: "GET / HTTP/1.1\r\nte: trailers\r\nhost: {addr}\r\n\r\n",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            transfer-encoding: chunked\r\n\
            trailer: Chunky-Trailer\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\
            chunky-trailer: header data\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            headers: {
                "te" => "trailers",
            },
        },
        response:
            status: OK,
            headers: {
                "Transfer-Encoding" => "chunked",
            },
            body: &b"hello"[..],
            trailers: {
                "chunky-trailer" => "header data",
            },
}

test! {
    name: client_res_body_chunked_with_pathological_trailers,

    server:
        expected: "GET / HTTP/1.1\r\nte: trailers\r\nhost: {addr}\r\n\r\n",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            transfer-encoding: chunked\r\n\
            trailer: chunky-trailer1, chunky-trailer2, chunky-trailer3, chunky-trailer4, chunky-trailer5\r\n\
            \r\n\
            5\r\n\
            hello\r\n\
            0\r\n\
            chunky-trailer1: header data1\r\n\
            chunky-trailer2: header data2\r\n\
            chunky-trailer3: header data3\r\n\
            chunky-trailer4: header data4\r\n\
            chunky-trailer5: header data5\r\n\
            sneaky-trailer: not in trailer header\r\n\
            transfer-encoding: chunked\r\n\
            content-length: 5\r\n\
            trailer: foo\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            headers: {
                "te" => "trailers",
            },
        },
        response:
            status: OK,
            headers: {
                "Transfer-Encoding" => "chunked",
            },
            body: &b"hello"[..],
            trailers: {
                "chunky-trailer1" => "header data1",
                "chunky-trailer2" => "header data2",
                "chunky-trailer3" => "header data3",
                "chunky-trailer4" => "header data4",
                "chunky-trailer5" => "header data5",
                "sneaky-trailer" => "not in trailer header",
                "transfer-encoding" => "chunked",
                "content-length" => "5",
                "trailer" => "foo",
            },
}

test! {
    name: client_get_req_body_sized,

    server:
        expected: "\
            GET / HTTP/1.1\r\n\
            content-length: 5\r\n\
            host: {addr}\r\n\
            \r\n\
            hello\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            headers: {
                "Content-Length" => "5",
            },
            // use a "stream" (where Body doesn't know length) with a
            // content-length header
            body_stream: (futures_util::stream::once(async {
                Ok::<_, Infallible>(Bytes::from("hello"))
            })),
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_get_req_body_unknown,

    server:
        expected: "\
            GET / HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            // steam means we don't know the content-length,
            // but we're wrapping a non-empty stream.
            //
            // But since the headers cannot tell us, and the method typically
            // doesn't have a body, the body must be ignored.
            body_stream: (futures_util::stream::once(async {
                Ok::<_, Infallible>(Bytes::from("hello"))
            })),
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_get_req_body_unknown_http10,

    server:
        expected: "\
            GET / HTTP/1.0\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "HTTP/1.0 200 OK\r\ncontent-length: 0\r\n\r\n",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            headers: {
                "transfer-encoding" => "chunked",
            },
            version: HTTP_10,
            // steam means we don't know the content-length,
            // but we're wrapping a non-empty stream.
            //
            // But since the headers cannot tell us, the body must be ignored.
            body_stream: (futures_util::stream::once(async {
                Ok::<_, Infallible>(Bytes::from("hello"))
            })),
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_post_sized,

    server:
        expected: "\
            POST /length HTTP/1.1\r\n\
            content-length: 7\r\n\
            host: {addr}\r\n\
            \r\n\
            foo bar\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: POST,
            url: "http://{addr}/length",
            headers: {
                "Content-Length" => "7",
            },
            body: "foo bar",
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_post_chunked,

    server:
        expected: "\
            POST /chunks HTTP/1.1\r\n\
            transfer-encoding: chunked\r\n\
            host: {addr}\r\n\
            \r\n\
            B\r\n\
            foo bar baz\r\n\
            0\r\n\r\n\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: POST,
            url: "http://{addr}/chunks",
            headers: {
                "Transfer-Encoding" => "chunked",
            },
            body: "foo bar baz",
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_post_unknown,

    server:
        expected: "\
            POST /chunks HTTP/1.1\r\n\
            host: {addr}\r\n\
            transfer-encoding: chunked\r\n\
            \r\n\
            B\r\n\
            foo bar baz\r\n\
            0\r\n\r\n\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: POST,
            url: "http://{addr}/chunks",
            // use a stream to "hide" that the full amount is known
            body_stream: (futures_util::stream::once(async {
                Ok::<_, Infallible>(Bytes::from("foo bar baz"))
            })),
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_post_empty,

    server:
        expected: "\
            POST /empty HTTP/1.1\r\n\
            content-length: 0\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: REPLY_OK,

    client:
        request: {
            method: POST,
            url: "http://{addr}/empty",
            headers: {
                "Content-Length" => "0",
            },
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_head_ignores_body,

    server:
        expected: "\
            HEAD /head HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            content-Length: 11\r\n\
            \r\n\
            Hello World\
            ",

    client:
        request: {
            method: HEAD,
            url: "http://{addr}/head",
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_response_transfer_encoding_not_chunked,

    server:
        expected: "\
            GET /te-not-chunked HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            transfer-encoding: yolo\r\n\
            \r\n\
            hallo\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/te-not-chunked",
        },
        response:
            status: OK,
            headers: {
                "transfer-encoding" => "yolo",
            },
            body: &b"hallo"[..],
}

test! {
    name: client_pipeline_responses_extra,

    server:
        expected: "\
            GET /pipe HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            Content-Length: 0\r\n\
            \r\n\
            HTTP/1.1 200 OK\r\n\
            Content-Length: 0\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/pipe",
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_requires_absolute_uri,

    server:
        expected: "won't get here {addr}",
        reply: "won't reply",

    client:
        request: {
            method: GET,
            url: "/relative-{addr}",
        },
        error: |err| err.to_string() == "client requires absolute-form URIs",
}

test! {
    name: client_error_unexpected_eof,

    server:
        expected: "\
            GET /err HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            ", // unexpected eof before double CRLF

    client:
        request: {
            method: GET,
            url: "http://{addr}/err",
        },
        error: |err| err.is_incomplete_message(),
}

test! {
    name: client_error_parse_version,

    server:
        expected: "\
            GET /err HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HEAT/1.1 200 OK\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/err",
        },
        // should get a Parse(Version) error
        error: |err| err.is_parse(),

}

test! {
    name: client_error_parse_too_large,

    server:
        expected: "\
            GET /err HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: {
            let long_header = "A".repeat(500_000);
            format!("\
                HTTP/1.1 200 OK\r\n\
                {}: {}\r\n\
                \r\n\
                ",
                long_header,
                long_header,
            )
        },

    client:
        request: {
            method: GET,
            url: "http://{addr}/err",
        },
        // should get a Parse(TooLarge) error
        error: |err| err.is_parse(),

}

test! {
    name: client_error_parse_status_out_of_range,

    server:
        expected: "\
            GET /err HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 001 OK\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/err",
        },
        // should get a Parse(Status) error
        error: |err| err.is_parse() && err.is_parse_status(),
}

test! {
    name: client_error_parse_status_syntactically_invalid,

    server:
        expected: "\
            GET /err HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 1 OK\r\n\
            \r\n\
            ",

    client:
        request: {
            method: GET,
            url: "http://{addr}/err",
        },
        // should get a Parse(Status) error
        error: |err| err.is_parse() && err.is_parse_status(),
}

test! {
    name: client_100_continue,

    server:
        expected: "\
            POST /continue HTTP/1.1\r\n\
            content-length: 7\r\n\
            host: {addr}\r\n\
            \r\n\
            foo bar\
            ",
        reply: "\
            HTTP/1.1 100 Continue\r\n\
            \r\n\
            HTTP/1.1 200 OK\r\n\
            Content-Length: 0\r\n\
            \r\n\
            ",

    client:
        request: {
            method: POST,
            url: "http://{addr}/continue",
            headers: {
                "Content-Length" => "7",
            },
            body: "foo bar",
        },
        response:
            status: OK,
            headers: {},
            body: None,
}

test! {
    name: client_connect_method,

    server:
        expected: "\
            CONNECT {addr} HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            \r\n\
            ",

    client:
        request: {
            method: CONNECT,
            url: "{addr}",
        },
        response:
            status: OK,
            headers: {},
            body: None,

}

test! {
    name: client_connect_method_with_absolute_uri,

    server:
        expected: "\
            CONNECT {addr} HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            \r\n\
            ",

    client:
        request: {
            method: CONNECT,
            url: "http://{addr}",
        },
        response:
            status: OK,
            headers: {},
            body: None,

}

test! {
    name: client_h1_rejects_http2,

    server:
        expected: "won't get here {addr}",
        reply: "won't reply",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            version: HTTP_2,
        },
        error: |err| err.to_string() == "request has unsupported HTTP version",
}

test! {
    name: client_always_rejects_http09,

    server:
        expected: "won't get here {addr}",
        reply: "won't reply",

    client:
        request: {
            method: GET,
            url: "http://{addr}/",
            version: HTTP_09,
        },
        error: |err| err.to_string() == "request has unsupported HTTP version",
}

test! {
    name: client_handles_contentlength_values_on_same_line,

    server:
        expected: "GET /foo HTTP/1.1\r\nhost: {addr}\r\n\r\n",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            Content-Length: 3,3\r\n\
            Content-Length: 3,3\r\n\
            \r\n\
            abc\r\n",

    client:
        request: {
            method: GET,
            url: "http://{addr}/foo",
        },
        response:
            status: OK,
            headers: {
            },
            body: &b"abc"[..],
}

test! {
    name: client_allows_http09_when_requested,

    server:
        expected: "\
            GET / HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "Mmmmh, baguettes.",

    client:
        options: {
            http09_responses: true,
        },
        request: {
            method: GET,
            url: "http://{addr}/",
        },
        response:
            status: OK,
            headers: {},
            body: &b"Mmmmh, baguettes."[..],
}

test! {
    name: client_obs_fold_headers,

    server:
        expected: "\
            GET / HTTP/1.1\r\n\
            host: {addr}\r\n\
            \r\n\
            ",
        reply: "\
            HTTP/1.1 200 OK\r\n\
            Content-Length: 0\r\n\
            Fold: just\r\n some\r\n\t folding\r\n\
            \r\n\
            ",

    client:
        options: {
            allow_obsolete_multiline_headers_in_responses: true,
        },
        request: {
            method: GET,
            url: "http://{addr}/",
        },
        response:
            status: OK,
            headers: {
                "fold" => "just some folding",
            },
            body: None,
}

mod conn {
    use std::{
        error::Error,
        io::{self, Read, Write},
        net::{SocketAddr, TcpListener},
        pin::Pin,
        sync::{
            Arc,
            atomic::{AtomicBool, AtomicUsize, Ordering},
        },
        task::{Context, Poll},
        thread,
        time::Duration,
    };

    use bytes::{Buf, Bytes};
    use futures_channel::{mpsc, oneshot};
    use futures_util::future::{self, FutureExt, TryFutureExt, poll_fn};
    use http::{HeaderMap, HeaderName};
    use http_body_util::{BodyExt, Empty, Full, StreamBody};
    use hyper::{
        Method, Request, Response, StatusCode,
        body::{Body, Frame},
        rt::Timer,
        upgrade::OnUpgrade,
    };
    #[cfg(feature = "http2")]
    use netty::http2::Http2Options;
    use netty::{
        conn::{self},
        http1::Http1Options,
    };
    use support::{TokioExecutor, TokioIo, TokioTimer};
    use tokio::{
        io::{AsyncReadExt as _, AsyncWriteExt as _, DuplexStream},
        net::{TcpListener as TkTcpListener, TcpStream},
        sync::Notify,
    };

    use super::{FutureHyperExt, concat, s, support, tcp_connect};
    use crate::support::{header::OrigHeaderMap, rt};

    fn setup_logger() {
        let _ = pretty_env_logger::try_init();
    }

    async fn setup_tk_test_server() -> (TkTcpListener, SocketAddr) {
        setup_logger();
        let listener = TkTcpListener::bind(SocketAddr::from(([127, 0, 0, 1], 0)))
            .await
            .unwrap();
        let addr = listener.local_addr().unwrap();
        (listener, addr)
    }

    fn setup_std_test_server() -> (TcpListener, SocketAddr) {
        setup_logger();
        let listener = TcpListener::bind(SocketAddr::from(([127, 0, 0, 1], 0))).unwrap();
        let addr = listener.local_addr().unwrap();
        (listener, addr)
    }

    fn setup_duplex_test_server() -> (DuplexStream, DuplexStream, SocketAddr) {
        use std::net::{IpAddr, Ipv6Addr};
        setup_logger();

        const BUF_SIZE: usize = 1024;
        let (ioa, iob) = tokio::io::duplex(BUF_SIZE);

        /// A test address inside the 'documentation' address range.
        /// See: <https://www.iana.org/assignments/iana-ipv6-special-registry/iana-ipv6-special-registry.xhtml>
        const TEST_ADDR: IpAddr = IpAddr::V6(Ipv6Addr::new(0x3fff, 0, 0, 0, 0, 0, 0, 1));
        const TEST_SOCKET: SocketAddr = SocketAddr::new(TEST_ADDR, 8080);

        (ioa, iob, TEST_SOCKET)
    }

    #[tokio::test]
    async fn http1_readiness_stays_pending_until_response() {
        let (client_io, server_io, _) = setup_duplex_test_server();
        let received = Arc::new(Notify::new());
        let respond = Arc::new(Notify::new());
        let service = hyper::service::service_fn({
            let received = received.clone();
            let respond = respond.clone();
            move |_| {
                received.notify_one();
                let respond = respond.clone();
                async move {
                    respond.notified().await;
                    Ok::<_, std::convert::Infallible>(Response::new(Empty::<Bytes>::new()))
                }
            }
        });
        let server = tokio::spawn(
            hyper::server::conn::http1::Builder::new()
                .serve_connection(TokioIo::new(server_io), service),
        );
        let (mut client, mut connection) = conn::http1::Builder::default()
            .handshake(client_io)
            .await
            .unwrap();
        let response = client.try_send_request(
            Request::get("/")
                .header("host", "localhost")
                .body(Empty::<Bytes>::new())
                .unwrap(),
        );

        poll_fn(|cx| {
            // An exhausted coop budget makes the queue return Pending even with
            // a buffered request. Readiness must not be re-signaled here.
            while let Poll::Ready(restore) = tokio::task::coop::poll_proceed(cx) {
                restore.made_progress();
            }
            assert!(Pin::new(&mut connection).poll(cx).is_pending());
            assert!(
                client.poll_ready(cx).is_pending(),
                "dispatcher should not report ready while a request is still buffered"
            );
            assert!(!client.is_ready());
            Poll::Ready(())
        })
        .await;

        let connection = tokio::spawn(connection);
        tokio::time::timeout(Duration::from_secs(5), async {
            received.notified().await;
            assert!(!client.is_ready(), "connection is serving the request");
            poll_fn(|cx| {
                assert!(client.poll_ready(cx).is_pending());
                Poll::Ready(())
            })
            .await;

            respond.notify_one();
            assert_eq!(response.await.unwrap().status(), StatusCode::OK);
            client.ready().await.unwrap();
            assert!(client.is_ready());

            drop(client);
            connection.await.unwrap().unwrap();
            server.await.unwrap().unwrap();
        })
        .await
        .expect("HTTP/1 readiness should recover after the response");
    }

    #[tokio::test]
    async fn http1_response_lf_crlf_terminator() {
        struct SplitRead {
            io: DuplexStream,
            split: bool,
        }

        impl tokio::io::AsyncRead for SplitRead {
            fn poll_read(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &mut tokio::io::ReadBuf<'_>,
            ) -> Poll<io::Result<()>> {
                if self.split && buf.remaining() != 0 {
                    let mut byte = [0];
                    let mut part = tokio::io::ReadBuf::new(&mut byte);
                    std::task::ready!(Pin::new(&mut self.io).poll_read(cx, &mut part))?;
                    buf.put_slice(part.filled());
                    Poll::Ready(Ok(()))
                } else {
                    Pin::new(&mut self.io).poll_read(cx, buf)
                }
            }
        }

        impl tokio::io::AsyncWrite for SplitRead {
            fn poll_write(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &[u8],
            ) -> Poll<io::Result<usize>> {
                Pin::new(&mut self.io).poll_write(cx, buf)
            }

            fn poll_flush(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<io::Result<()>> {
                Pin::new(&mut self.io).poll_flush(cx)
            }

            fn poll_shutdown(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
            ) -> Poll<io::Result<()>> {
                Pin::new(&mut self.io).poll_shutdown(cx)
            }
        }

        for split in [false, true] {
            tokio::time::timeout(Duration::from_secs(5), async {
                let (client_io, downstream) = tokio::io::duplex(1024);
                let (upstream, server_io) = tokio::io::duplex(1024);
                let relay = tokio::spawn(async move {
                    let (mut request, mut response) = tokio::io::split(downstream);
                    let (mut server_response, mut server_request) = tokio::io::split(upstream);
                    let upload = tokio::spawn(async move {
                        tokio::io::copy(&mut request, &mut server_request)
                            .await
                            .unwrap();
                    });
                    let mut head = Vec::new();
                    while !head.ends_with(b"\r\n\r\n") {
                        head.push(server_response.read_u8().await.unwrap());
                    }
                    // Hyper generates the response. Change only the last header's
                    // line ending to exercise the full parser's bare-LF support.
                    head.remove(head.len() - 4);
                    assert!(head.ends_with(b"\n\r\n"));
                    response.write_all(&head).await.unwrap();
                    tokio::io::copy(&mut server_response, &mut response)
                        .await
                        .unwrap();
                    response.shutdown().await.unwrap();
                    upload.await.unwrap();
                });
                let server = tokio::spawn(async move {
                    hyper::server::conn::http1::Builder::new()
                        .keep_alive(false)
                        .serve_connection(
                            TokioIo::new(server_io),
                            hyper::service::service_fn(|_request| async {
                                Ok::<_, std::convert::Infallible>(
                                    Response::builder()
                                        .header("a", "b")
                                        .body(Empty::<Bytes>::new())
                                        .unwrap(),
                                )
                            }),
                        )
                        .await
                        .unwrap();
                });
                let (mut client, connection) = conn::http1::Builder::default()
                    .handshake(SplitRead {
                        io: client_io,
                        split,
                    })
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);
                let response = client
                    .try_send_request(Request::get("/").body(Empty::<Bytes>::new()).unwrap())
                    .await
                    .unwrap();
                assert_eq!(response.status(), StatusCode::OK);
                assert_eq!(response.headers()["a"], "b");
                assert!(
                    response
                        .into_body()
                        .collect()
                        .await
                        .unwrap()
                        .to_bytes()
                        .is_empty()
                );
                drop(client);
                connection.await.unwrap().unwrap();
                relay.await.unwrap();
                server.await.unwrap();
            })
            .await
            .expect("LF-CRLF response must parse regardless of read boundaries");
        }
    }

    #[tokio::test]
    async fn http1_client_flushes_end_of_body_buffered_by_write_recheck() {
        /// Yields one data frame, then pends once, then ends the stream.
        ///
        /// The `Pending` deliberately arranges no wake-up: it stands in for a body
        /// whose readiness changes between netty's two write polls of the same
        /// `poll_loop` iteration, which is what leaves the end of the message buffered
        /// by the re-check write.
        #[derive(Debug, Default)]
        struct PendOnceThenEnd {
            polls: u8,
        }

        impl Body for PendOnceThenEnd {
            type Data = Bytes;

            type Error = std::convert::Infallible;

            fn poll_frame(
                mut self: Pin<&mut Self>,
                _cx: &mut Context<'_>,
            ) -> Poll<Option<Result<Frame<Self::Data>, Self::Error>>> {
                self.polls += 1;
                match self.polls {
                    1 => Poll::Ready(Some(Ok(Frame::data(Bytes::from_static(b"hello"))))),
                    2 => Poll::Pending,
                    _ => Poll::Ready(None),
                }
            }
        }

        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io) = tokio::io::duplex(1024);
            let server = tokio::spawn(async move {
                hyper::server::conn::http1::Builder::new()
                    .keep_alive(false)
                    .serve_connection(
                        TokioIo::new(server_io),
                        hyper::service::service_fn(
                            async |request: Request<hyper::body::Incoming>| {
                                assert_eq!(request.headers()["transfer-encoding"], "chunked");
                                // The whole request must arrive, terminating chunk included.
                                // Before the fix the body's chunk arrives but `0\r\n\r\n`
                                // never does, so collecting the body waits forever.
                                assert_eq!(concat(request.into_body()).await.unwrap(), "hello");
                                Ok::<_, std::convert::Infallible>(Response::new(
                                    Empty::<Bytes>::new(),
                                ))
                            },
                        ),
                    )
                    .await
                    .unwrap();
            });
            let (mut client, connection) = conn::http1::Builder::default()
                .handshake(client_io)
                .await
                .unwrap();
            let connection = tokio::spawn(connection);
            let response = client
                .try_send_request(Request::post("/").body(PendOnceThenEnd::default()).unwrap())
                .await
                .unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            response.into_body().collect().await.unwrap();
            connection.await.unwrap().unwrap();
            server.await.unwrap();
        })
        .await
        .expect("request terminator buffered by the write re-check must be flushed");
    }

    // https://github.com/hyperium/hyper/issues/4195
    #[tokio::test]
    async fn http1_request_preserves_hop_by_hop_headers() {
        for values in [vec!["close, x-hop"], vec!["x-hop", "ClOsE"]] {
            tokio::time::timeout(Duration::from_secs(5), async {
                let (client_io, server_io) = tokio::io::duplex(1024);
                let expected = values.clone();
                let server = tokio::spawn(async move {
                    hyper::server::conn::http1::Builder::new()
                        .serve_connection(
                            TokioIo::new(server_io),
                            hyper::service::service_fn(
                                move |request: Request<hyper::body::Incoming>| {
                                    let actual = request
                                        .headers()
                                        .get_all("connection")
                                        .iter()
                                        .map(|v| v.to_str().unwrap())
                                        .collect::<Vec<_>>();
                                    assert_eq!(actual, expected);
                                    assert_eq!(request.headers()["x-hop"], "...");
                                    async {
                                        Ok::<_, std::convert::Infallible>(Response::new(Empty::<
                                            Bytes,
                                        >::new(
                                        )))
                                    }
                                },
                            ),
                        )
                        .await
                        .unwrap();
                });
                let (mut client, connection) = conn::http1::Builder::default()
                    .handshake(client_io)
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);
                let mut request = Request::get("/")
                    .header("x-hop", "...")
                    .body(Empty::<Bytes>::new())
                    .unwrap();
                for value in values {
                    request
                        .headers_mut()
                        .append("connection", value.parse().unwrap());
                }
                let response = client.try_send_request(request).await.unwrap();
                assert_eq!(response.status(), StatusCode::OK);
                response.into_body().collect().await.unwrap();
                assert!(client.ready().await.is_err());
                drop(client);
                connection.await.unwrap().unwrap();
                server.await.unwrap();
            })
            .await
            .expect("hop-by-hop header test should finish");
        }
    }

    #[tokio::test]
    async fn http1_request_connection_close_disables_keep_alive() {
        for (connection_values, reusable) in [
            (&[][..], true),
            (&["keep-alive"][..], true),
            (&["xclose"][..], true),
            (&["close"][..], false),
            (&["keep-alive, close"][..], false),
            (&["keep-alive", "close"][..], false),
            (&["keep-alive", "upgrade, ClOsE"][..], false),
        ] {
            tokio::time::timeout(Duration::from_secs(5), async {
                let (client_io, mut downstream) = tokio::io::duplex(1024);
                let (mut upstream, server_io) = tokio::io::duplex(1024);
                let transport = tokio::spawn(async move {
                    // Hide the first request's Connection fields from Hyper to
                    // simulate a peer that ignores close. Otherwise Hyper's own
                    // shutdown would mask whether the client disables reuse.
                    let mut head = Vec::new();
                    while !head.ends_with(b"\r\n\r\n") {
                        head.push(downstream.read_u8().await.unwrap());
                    }
                    for line in std::str::from_utf8(&head).unwrap().split("\r\n") {
                        if line
                            .split_once(':')
                            .is_some_and(|(name, _)| name.eq_ignore_ascii_case("connection"))
                        {
                            continue;
                        }
                        upstream.write_all(line.as_bytes()).await.unwrap();
                        upstream.write_all(b"\r\n").await.unwrap();
                        if line.is_empty() {
                            break;
                        }
                    }
                    tokio::io::copy_bidirectional(&mut downstream, &mut upstream)
                        .await
                        .unwrap();
                });
                let server = tokio::spawn(async move {
                    hyper::server::conn::http1::Builder::new()
                        .serve_connection(
                            TokioIo::new(server_io),
                            hyper::service::service_fn(
                                async |request: Request<hyper::body::Incoming>| {
                                    assert!(!request.headers().contains_key("connection"));
                                    Ok::<_, std::convert::Infallible>(Response::new(Full::new(
                                        Bytes::from_static(b"hello"),
                                    )))
                                },
                            ),
                        )
                        .await
                        .unwrap();
                });
                let (mut client, connection) = conn::http1::Builder::default()
                    .handshake(client_io)
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);
                let mut request = Request::get("/").body(Empty::<Bytes>::new()).unwrap();
                for value in connection_values {
                    request
                        .headers_mut()
                        .append("connection", value.parse().unwrap());
                }
                let response = client.try_send_request(request).await.unwrap();
                assert!(!response.headers().contains_key("connection"));
                assert_eq!(concat(response.into_body()).await.unwrap(), "hello");
                assert_eq!(
                    client.ready().await.is_ok(),
                    reusable,
                    "Connection values: {connection_values:?}"
                );
                if reusable {
                    let response = client
                        .try_send_request(Request::get("/").body(Empty::<Bytes>::new()).unwrap())
                        .await
                        .unwrap();
                    assert_eq!(concat(response.into_body()).await.unwrap(), "hello");
                }
                drop(client);
                connection.await.unwrap().unwrap();
                transport.await.unwrap();
                server.await.unwrap();
            })
            .await
            .expect("request-side close test should finish");
        }
    }

    #[tokio::test]
    async fn http1_request_trailers_preserve_duplicate_values() {
        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io) = tokio::io::duplex(1024);
            let server = tokio::spawn(async move {
                hyper::server::conn::http1::Builder::new()
                    .keep_alive(false)
                    .serve_connection(
                        TokioIo::new(server_io),
                        hyper::service::service_fn(
                            async |request: Request<hyper::body::Incoming>| {
                                let (body, trailers) =
                                    crate::concat_with_trailers(request.into_body())
                                        .await
                                        .unwrap();
                                assert_eq!(body, "hello");
                                let trailers = trailers.expect("request has trailers");
                                let values = trailers
                                    .get_all("chunky-trailer")
                                    .iter()
                                    .map(|value| value.to_str().unwrap())
                                    .collect::<Vec<_>>();
                                assert_eq!(values, ["first", "second"]);
                                Ok::<_, std::convert::Infallible>(Response::new(
                                    Empty::<Bytes>::new(),
                                ))
                            },
                        ),
                    )
                    .await
                    .unwrap();
            });
            let (mut client, connection) = conn::http1::Builder::default()
                .handshake(client_io)
                .await
                .unwrap();
            let connection = tokio::spawn(connection);
            let mut trailers = HeaderMap::new();
            trailers.append("chunky-trailer", "first".parse().unwrap());
            trailers.append("chunky-trailer", "second".parse().unwrap());
            let frames = [
                Ok::<_, std::convert::Infallible>(Frame::data(Bytes::from_static(b"hello"))),
                Ok(Frame::trailers(trailers)),
            ];
            let response = client
                .try_send_request(
                    Request::post("/")
                        .header("trailer", "chunky-trailer")
                        .body(StreamBody::new(futures_util::stream::iter(frames)))
                        .unwrap(),
                )
                .await
                .unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            response.into_body().collect().await.unwrap();
            connection.await.unwrap().unwrap();
            server.await.unwrap();
        })
        .await
        .expect("request with repeated trailers should finish");
    }

    #[tokio::test]
    async fn http1_trailers_allow_max_headers() {
        tokio::time::timeout(Duration::from_secs(5), async {
            let max_headers = 10;
            let (client_io, server_io) = tokio::io::duplex(1024);
            let server = tokio::spawn(async move {
                hyper::server::conn::http1::Builder::new()
                    .keep_alive(false)
                    .serve_connection(
                        TokioIo::new(server_io),
                        hyper::service::service_fn(move |_request| async move {
                            let mut trailers = HeaderMap::new();
                            let mut names = Vec::new();
                            for i in 0..max_headers {
                                let name = format!("trailer{i}");
                                trailers.insert(
                                    HeaderName::from_bytes(name.as_bytes()).unwrap(),
                                    i.to_string().parse().unwrap(),
                                );
                                names.push(name);
                            }
                            let frames = [
                                Ok::<_, std::convert::Infallible>(Frame::data(Bytes::from_static(
                                    b"1234567890abcdef",
                                ))),
                                Ok(Frame::trailers(trailers)),
                            ];
                            Ok::<_, std::convert::Infallible>(
                                Response::builder()
                                    .header("trailer", names.join(", "))
                                    .body(StreamBody::new(futures_util::stream::iter(frames)))
                                    .unwrap(),
                            )
                        }),
                    )
                    .await
                    .unwrap();
            });
            let (mut client, connection) = conn::http1::Builder::default()
                .options(Http1Options::builder().max_headers(max_headers).build())
                .handshake(client_io)
                .await
                .unwrap();
            let connection = tokio::spawn(connection);
            let response = client
                .try_send_request(
                    Request::get("/")
                        .header("te", "trailers")
                        .body(Empty::<Bytes>::new())
                        .unwrap(),
                )
                .await
                .unwrap();
            let (body, trailers) = crate::concat_with_trailers(response.into_body())
                .await
                .expect("trailers at limit");
            assert_eq!(body, "1234567890abcdef");
            let trailers = trailers.expect("response has trailers");
            assert_eq!(trailers.len(), max_headers);
            for i in 0..max_headers {
                assert_eq!(trailers[format!("trailer{i}")], i.to_string());
            }
            connection.await.unwrap().unwrap();
            server.await.unwrap();
        })
        .await
        .expect("response with trailers at limit should finish");
    }

    #[tokio::test]
    async fn http1_trailers_preserve_duplicate_values() {
        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io) = tokio::io::duplex(1024);
            let server = tokio::spawn(async move {
                hyper::server::conn::http1::Builder::new()
                    .keep_alive(false)
                    .serve_connection(
                        TokioIo::new(server_io),
                        hyper::service::service_fn(|_request| async {
                            let mut trailers = HeaderMap::new();
                            trailers.append("x-trace", "first".parse().unwrap());
                            trailers.append("x-trace", "second".parse().unwrap());
                            let frames = [
                                Ok::<_, std::convert::Infallible>(Frame::data(Bytes::from_static(
                                    b"hello",
                                ))),
                                Ok(Frame::trailers(trailers)),
                            ];
                            Ok::<_, std::convert::Infallible>(
                                Response::builder()
                                    .header("trailer", "x-trace")
                                    .body(StreamBody::new(futures_util::stream::iter(frames)))
                                    .unwrap(),
                            )
                        }),
                    )
                    .await
                    .unwrap();
            });
            let (mut client, connection) = conn::http1::Builder::default()
                .handshake(client_io)
                .await
                .unwrap();
            let connection = tokio::spawn(connection);
            let response = client
                .try_send_request(
                    Request::get("/")
                        .header("te", "trailers")
                        .body(Empty::<Bytes>::new())
                        .unwrap(),
                )
                .await
                .unwrap();
            let (body, trailers) = crate::concat_with_trailers(response.into_body())
                .await
                .unwrap();
            assert_eq!(body, "hello");
            let trailers = trailers.expect("response has trailers");
            let values = trailers
                .get_all("x-trace")
                .iter()
                .map(|value| value.to_str().unwrap())
                .collect::<Vec<_>>();
            assert_eq!(values, ["first", "second"]);
            connection.await.unwrap().unwrap();
            server.await.unwrap();
        })
        .await
        .expect("response with repeated trailers should finish");
    }

    #[tokio::test]
    async fn http1_final_body_frame_shorter_than_content_length() {
        let (client_io, server_io, _) = setup_duplex_test_server();
        let server = tokio::spawn(hyper::server::conn::http1::Builder::new().serve_connection(
            TokioIo::new(server_io),
            hyper::service::service_fn(|req: Request<hyper::body::Incoming>| async move {
                concat(req.into_body()).await?;
                Ok::<_, hyper::Error>(Response::new(Empty::<Bytes>::new()))
            }),
        ));

        let (mut client, connection) = conn::http1::Builder::default()
            .handshake(client_io)
            .await
            .unwrap();
        let connection = tokio::spawn(connection);

        // Full ends the body when it yields its only frame.
        let request = Request::post("/")
            .header("content-length", "10")
            .body(Full::new(Bytes::from_static(b"hello")))
            .unwrap();
        let err = tokio::time::timeout(Duration::from_secs(2), client.try_send_request(request))
            .await
            .expect("short request body should fail without a response")
            .expect_err("short request body should fail");
        assert!(err.error().is_body_write_aborted(), "{err:?}");

        connection.await.unwrap().unwrap();
        let _ = server.await.unwrap();
    }

    #[cfg(not(miri))]
    #[tokio::test]
    async fn http1_close_drains_pending_requests_on_reset() {
        http1_close_drains_pending_requests(true, true).await;
    }

    #[cfg(not(miri))]
    #[tokio::test]
    async fn http1_close_drains_pending_requests_on_eof() {
        http1_close_drains_pending_requests(false, true).await;
    }

    #[cfg(not(miri))]
    #[tokio::test]
    async fn http1_close_drains_pending_requests_without_shutdown() {
        http1_close_drains_pending_requests(false, false).await;
    }

    #[cfg(not(miri))]
    async fn http1_close_drains_pending_requests(reset: bool, should_shutdown: bool) {
        use std::{future::Future, pin::pin, task::Waker};

        struct ClosingIo {
            io: DuplexStream,
            reset: bool,
            eof: bool,
            flushes: Arc<AtomicUsize>,
        }

        impl tokio::io::AsyncRead for ClosingIo {
            fn poll_read(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &mut tokio::io::ReadBuf<'_>,
            ) -> Poll<io::Result<()>> {
                assert!(!self.eof, "closed IO must not be read again");
                let filled = buf.filled().len();
                // Observe the transport close even when the dispatch channel must yield.
                let read = poll_fn(|cx| Pin::new(&mut self.io).poll_read(cx, buf));
                std::task::ready!(pin!(tokio::task::coop::unconstrained(read)).poll(cx))?;
                self.eof = buf.filled().len() == filled;
                if self.eof && self.reset {
                    Poll::Ready(Err(io::ErrorKind::ConnectionReset.into()))
                } else {
                    Poll::Ready(Ok(()))
                }
            }
        }

        impl tokio::io::AsyncWrite for ClosingIo {
            fn poll_write(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &[u8],
            ) -> Poll<io::Result<usize>> {
                Pin::new(&mut self.io).poll_write(cx, buf)
            }

            fn poll_flush(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<io::Result<()>> {
                self.flushes.fetch_add(1, Ordering::Relaxed);
                Pin::new(&mut self.io).poll_flush(cx)
            }

            fn poll_shutdown(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
            ) -> Poll<io::Result<()>> {
                Pin::new(&mut self.io).poll_shutdown(cx)
            }
        }

        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io) = tokio::io::duplex(1024);
            let (close, closed) = oneshot::channel::<()>();
            let server = tokio::spawn(async move {
                let mut connection = pin!(hyper::server::conn::http1::Builder::new()
                    .serve_connection(
                        TokioIo::new(server_io),
                        hyper::service::service_fn(|request: Request<hyper::body::Incoming>| async move {
                            assert_eq!(request.uri(), "/");
                            Ok::<_, std::convert::Infallible>(Response::new(Empty::<Bytes>::new()))
                        }),
                    ));
                tokio::select! {
                    result = &mut connection => panic!("server closed before being asked: {result:?}"),
                    signal = closed => signal.unwrap(),
                }
                connection.as_mut().graceful_shutdown();
                connection.await.unwrap();
            });

            let flushes = Arc::new(AtomicUsize::new(0));
            let (mut client, mut connection) = conn::http1::Builder::default()
                .handshake(ClosingIo {
                    io: client_io,
                    reset,
                    eof: false,
                    flushes: flushes.clone(),
                })
                .await
                .unwrap();

            // Complete an exchange to put the connection into idle keep-alive.
            let mut first = pin!(client.try_send_request(Request::new(Empty::<Bytes>::new())));
            let response = poll_fn(|cx| {
                assert!(Pin::new(&mut connection).poll(cx).is_pending());
                first.as_mut().poll(cx)
            })
            .await
            .unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            assert!(client.is_ready());

            close.send(()).unwrap();
            server.await.unwrap();
            let request = client.try_send_request(
                Request::get("/not-sent")
                    .body(Empty::<Bytes>::new())
                    .unwrap(),
            );
            let mut driver = tokio_test::task::spawn(poll_fn(|cx| {
                if should_shutdown {
                    Pin::new(&mut connection).poll(cx)
                } else {
                    connection.poll_without_shutdown(cx)
                }
            }));

            // Exhaust Tokio's cooperative budget so the closed dispatch channel yields.
            // This exercises the same drain path as an in-progress send.
            while tokio::task::coop::has_budget_remaining() {
                tokio::task::coop::consume_budget().await;
            }
            assert!(
                driver.poll().is_pending(),
                "must finish draining before exiting"
            );
            let cx = &mut Context::from_waker(Waker::noop());
            assert!(matches!(client.poll_ready(cx), Poll::Ready(Err(_))));

            // Resume the drain without polling the closed transport again.
            let flushes_at_close = flushes.load(Ordering::Relaxed);
            tokio::task::yield_now().await;
            assert!(driver.is_woken());
            let result = tokio_test::assert_ready!(driver.poll());
            assert_eq!(flushes.load(Ordering::Relaxed), flushes_at_close);
            if reset {
                let error = result.expect_err("connection reset error");
                let source = error.source().unwrap().downcast_ref::<io::Error>().unwrap();
                assert_eq!(source.kind(), io::ErrorKind::ConnectionReset);
            } else {
                result.unwrap();
            }

            // Cancellation must complete while both the sender and driver remain alive.
            let error = request
                .now_or_never()
                .expect("queued request must finish")
                .unwrap_err();
            assert!(error.error().is_canceled());
            assert_eq!(error.message().unwrap().uri(), "/not-sent");
            assert!(matches!(client.poll_ready(cx), Poll::Ready(Err(_))));
        })
        .await
        .expect("closing connection should finish");
    }

    #[tokio::test]
    async fn http1_flush_before_shutdown() {
        use std::future::Future;

        struct PendingWrite {
            io: DuplexStream,
            resume: Arc<std::sync::atomic::AtomicBool>,
            written: usize,
            shutdown_at: Arc<AtomicUsize>,
        }

        impl tokio::io::AsyncRead for PendingWrite {
            fn poll_read(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &mut tokio::io::ReadBuf<'_>,
            ) -> Poll<io::Result<()>> {
                Pin::new(&mut self.io).poll_read(cx, buf)
            }
        }

        impl tokio::io::AsyncWrite for PendingWrite {
            fn poll_write(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &[u8],
            ) -> Poll<io::Result<usize>> {
                let buf = if !self.resume.load(Ordering::SeqCst) {
                    if self.written != 0 {
                        // The test polls the connection again after releasing the gate.
                        return Poll::Pending;
                    }
                    &buf[..buf.len().min(128)]
                } else {
                    buf
                };
                let written = std::task::ready!(Pin::new(&mut self.io).poll_write(cx, buf))?;
                self.written += written;
                Poll::Ready(Ok(written))
            }

            fn poll_flush(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<io::Result<()>> {
                Pin::new(&mut self.io).poll_flush(cx)
            }

            fn poll_shutdown(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
            ) -> Poll<io::Result<()>> {
                self.shutdown_at.store(self.written, Ordering::SeqCst);
                Pin::new(&mut self.io).poll_shutdown(cx)
            }
        }

        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io) = tokio::io::duplex(8192);
            let (release, released) = oneshot::channel::<()>();
            let server = tokio::spawn(async move {
                let parts = hyper::server::conn::http1::Builder::new()
                    .keep_alive(false)
                    .serve_connection(
                        TokioIo::new(server_io),
                        hyper::service::service_fn(|_request| async {
                            Ok::<_, std::convert::Infallible>(Response::new(Empty::<Bytes>::new()))
                        }),
                    )
                    .without_shutdown()
                    .await
                    .unwrap();
                // Keep the transport open so the client can finish its buffered write
                // after Hyper has sent an early response without consuming the body.
                let _ = released.await;
                drop(parts);
            });
            let resume = Arc::new(std::sync::atomic::AtomicBool::new(false));
            let shutdown_at = Arc::new(AtomicUsize::new(0));
            let (mut client, connection) = conn::http1::Builder::default()
                .handshake(PendingWrite {
                    io: client_io,
                    resume: resume.clone(),
                    written: 0,
                    shutdown_at: shutdown_at.clone(),
                })
                .await
                .unwrap();
            let mut connection = std::pin::pin!(connection);
            let request = client.try_send_request(
                Request::post("/")
                    .body(Full::new(Bytes::from(vec![b'a'; 4096])))
                    .unwrap(),
            );
            let mut request = std::pin::pin!(request);
            let response = poll_fn(|cx| {
                assert!(
                    connection.as_mut().poll(cx).is_pending(),
                    "connection must wait for buffered writes before shutdown"
                );
                request.as_mut().poll(cx)
            })
            .await
            .unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            assert!(response.body().is_end_stream());
            assert_eq!(shutdown_at.load(Ordering::SeqCst), 0);

            resume.store(true, Ordering::SeqCst);
            connection.await.unwrap();
            assert!(shutdown_at.load(Ordering::SeqCst) >= 4096);
            release.send(()).unwrap();
            server.await.unwrap();
        })
        .await
        .expect("buffered request should flush before shutdown");
    }

    /// A transport whose peer takes the first write and then stops reading: every later write
    /// stays pending, like a full socket send buffer, and nothing ever wakes it. The peer
    /// answers once when `respond` is set, with a response body that never completes.
    struct StallAfterFirstWrite {
        wrote: bool,
        stalled: Arc<AtomicBool>,
        respond: Arc<AtomicBool>,
    }

    impl StallAfterFirstWrite {
        const EARLY_RESPONSE: &'static [u8] =
            b"HTTP/1.1 413 Payload Too Large\r\ncontent-length: 10\r\n\r\nab";

        fn new() -> Self {
            Self {
                wrote: false,
                stalled: Arc::new(AtomicBool::new(false)),
                respond: Arc::new(AtomicBool::new(false)),
            }
        }
    }

    impl tokio::io::AsyncRead for StallAfterFirstWrite {
        fn poll_read(
            self: Pin<&mut Self>,
            _cx: &mut Context<'_>,
            buf: &mut tokio::io::ReadBuf<'_>,
        ) -> Poll<io::Result<()>> {
            if self.respond.swap(false, Ordering::SeqCst) {
                buf.put_slice(Self::EARLY_RESPONSE);
                return Poll::Ready(Ok(()));
            }
            Poll::Pending
        }
    }

    impl tokio::io::AsyncWrite for StallAfterFirstWrite {
        fn poll_write(
            mut self: Pin<&mut Self>,
            _cx: &mut Context<'_>,
            buf: &[u8],
        ) -> Poll<io::Result<usize>> {
            if !self.wrote {
                self.wrote = true;
                return Poll::Ready(Ok(buf.len()));
            }
            self.stalled.store(true, Ordering::SeqCst);
            Poll::Pending
        }

        fn poll_flush(self: Pin<&mut Self>, _cx: &mut Context<'_>) -> Poll<io::Result<()>> {
            Poll::Ready(Ok(()))
        }

        fn poll_shutdown(self: Pin<&mut Self>, _cx: &mut Context<'_>) -> Poll<io::Result<()>> {
            // A shutdown has to write too, say a TLS close_notify; the peer never takes it.
            Poll::Pending
        }
    }

    type Boxed<T> = Pin<Box<dyn std::future::Future<Output = T>>>;

    async fn poll_once<T>(future: &mut Boxed<T>) -> Poll<T> {
        poll_fn(|cx| Poll::Ready(future.as_mut().poll(cx))).await
    }

    /// Start an endless chunked upload and poll the connection once, which writes the head,
    /// buffers the body and runs into the peer that stopped reading.
    async fn stalled_upload(
        transport: StallAfterFirstWrite,
    ) -> (
        conn::http1::SendRequest<StreamBody<impl futures_util::Stream>>,
        Boxed<()>,
        Boxed<Response<netty::body::Incoming>>,
    ) {
        let stalled = transport.stalled.clone();
        let (mut client, connection) = conn::http1::Builder::default()
            .handshake(transport)
            .await
            .unwrap();
        let body = StreamBody::new(futures_util::stream::repeat_with(|| {
            Ok::<_, std::convert::Infallible>(Frame::data(Bytes::from(vec![b'a'; 4096])))
        }));
        let request = client.try_send_request(Request::post("/").body(body).unwrap());
        let mut connection: Boxed<()> = Box::pin(connection.map(|result| result.unwrap()));

        assert!(
            poll_once(&mut connection).await.is_pending(),
            "the connection must still be uploading"
        );
        assert!(
            stalled.load(Ordering::SeqCst),
            "the peer must have refused a body write"
        );
        let request = Box::pin(request.map(|result| match result {
            Ok(response) => response,
            Err(_) => panic!("the request must not fail"),
        }));
        (client, connection, request)
    }

    #[tokio::test]
    async fn http1_canceled_upload_closes_without_flush() {
        let (_client, mut connection, request) = stalled_upload(StallAfterFirstWrite::new()).await;

        // Cancel mid-body. One poll must finish the connection: the peer never wakes it again,
        // so a connection that still wants to flush or shut down would hang forever.
        drop(request);
        assert!(
            poll_once(&mut connection).await.is_ready(),
            "a canceled upload must not wait for a peer that stopped reading"
        );
    }

    #[tokio::test]
    async fn http1_early_response_mid_upload_closes_without_flush() {
        let transport = StallAfterFirstWrite::new();
        let respond = transport.respond.clone();
        let (_client, mut connection, mut request) = stalled_upload(transport).await;

        // The peer answers before the upload is done, with a body that never completes.
        respond.store(true, Ordering::SeqCst);
        assert!(
            poll_once(&mut connection).await.is_pending(),
            "the connection must still be reading the response body"
        );
        let Poll::Ready(response) = poll_once(&mut request).await else {
            panic!("the early response must arrive");
        };
        assert_eq!(response.status(), StatusCode::PAYLOAD_TOO_LARGE);

        // Abandon the response. One poll must finish the connection, exactly as for a cancel:
        // the unfinished upload can never complete, so nothing is worth flushing.
        drop(response);
        assert!(
            poll_once(&mut connection).await.is_ready(),
            "an abandoned upload must not wait for a peer that stopped reading"
        );
    }

    #[tokio::test]
    async fn http1_max_header_size_response_head() {
        tokio::time::timeout(Duration::from_secs(5), async {
            for (header_len, too_large) in [(800, false), (1200, true)] {
                let (client_io, server_io) = tokio::io::duplex(4096);
                let server = tokio::spawn(async move {
                    hyper::server::conn::http1::Builder::new()
                        .keep_alive(false)
                        .serve_connection(
                            TokioIo::new(server_io),
                            hyper::service::service_fn(move |_request| async move {
                                Ok::<_, std::convert::Infallible>(
                                    Response::builder()
                                        .header("x-large", "a".repeat(header_len))
                                        .body(Empty::<Bytes>::new())
                                        .unwrap(),
                                )
                            }),
                        )
                        .await
                });
                let (mut client, connection) = conn::http1::Builder::default()
                    .options(Http1Options::builder().max_header_size(1024).build())
                    .handshake(client_io)
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);
                let result = client
                    .try_send_request(Request::get("/").body(Empty::<Bytes>::new()).unwrap())
                    .await;
                if too_large {
                    let error = result.err().expect("response head must respect byte limit");
                    assert!(error.error().is_parse(), "{error:?}");
                    assert_eq!(error.error().to_string(), "message head is too large");
                } else {
                    let response = result.unwrap();
                    assert_eq!(response.status(), StatusCode::OK);
                    assert_eq!(response.headers()["x-large"].as_bytes().len(), header_len);
                    assert!(concat(response.into_body()).await.unwrap().is_empty());
                }
                let _ = connection.await.unwrap();
                server.await.unwrap().unwrap();
            }
        })
        .await
        .expect("response head byte limit should finish");
    }

    #[tokio::test]
    async fn http1_max_header_size_response_trailers() {
        tokio::time::timeout(Duration::from_secs(5), async {
            for (header_len, too_large) in [(800, false), (1200, true)] {
                let (client_io, server_io) = tokio::io::duplex(4096);
                let server = tokio::spawn(async move {
                    hyper::server::conn::http1::Builder::new()
                        .keep_alive(false)
                        .serve_connection(
                            TokioIo::new(server_io),
                            hyper::service::service_fn(move |_request| async move {
                                let mut trailers = HeaderMap::new();
                                trailers.insert("x-large", "a".repeat(header_len).parse().unwrap());
                                let frames = [
                                    Ok::<_, std::convert::Infallible>(Frame::data(
                                        Bytes::from_static(b"hello"),
                                    )),
                                    Ok(Frame::trailers(trailers)),
                                ];
                                Ok::<_, std::convert::Infallible>(
                                    Response::builder()
                                        .header("trailer", "x-large")
                                        .body(StreamBody::new(futures_util::stream::iter(frames)))
                                        .unwrap(),
                                )
                            }),
                        )
                        .await
                });
                let (mut client, connection) = conn::http1::Builder::default()
                    .options(Http1Options::builder().max_header_size(1024).build())
                    .handshake(client_io)
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);
                let response = client
                    .try_send_request(
                        Request::get("/")
                            .header("te", "trailers")
                            .body(Empty::<Bytes>::new())
                            .unwrap(),
                    )
                    .await
                    .unwrap();
                assert_eq!(response.status(), StatusCode::OK);
                let result = crate::concat_with_trailers(response.into_body()).await;
                if too_large {
                    let error = result.expect_err("response trailers must respect byte limit");
                    let source = std::error::Error::source(&error).expect("trailer decode error");
                    assert_eq!(source.to_string(), "chunk trailers bytes over limit");
                } else {
                    let (body, trailers) = result.unwrap();
                    assert_eq!(body, "hello");
                    assert_eq!(
                        trailers.expect("response has trailers")["x-large"]
                            .as_bytes()
                            .len(),
                        header_len,
                    );
                }
                let _ = connection.await.unwrap();
                server.await.unwrap().unwrap();
            }
        })
        .await
        .expect("response trailer byte limit should finish");
    }

    #[tokio::test]
    async fn http1_max_buf_size_split_header_boundary() {
        // Split the Hyper response within a header value so parsing needs a
        // second read with an already partially filled buffer.
        struct SplitRead {
            io: DuplexStream,
            first: bool,
        }

        impl tokio::io::AsyncRead for SplitRead {
            fn poll_read(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &mut tokio::io::ReadBuf<'_>,
            ) -> Poll<std::io::Result<()>> {
                if self.first {
                    let mut bytes = [0; 7000];
                    let len = bytes.len().min(buf.remaining());
                    let mut first = tokio::io::ReadBuf::new(&mut bytes[..len]);
                    std::task::ready!(Pin::new(&mut self.io).poll_read(cx, &mut first))?;
                    self.first = false;
                    buf.put_slice(first.filled());
                    Poll::Ready(Ok(()))
                } else {
                    Pin::new(&mut self.io).poll_read(cx, buf)
                }
            }
        }

        impl tokio::io::AsyncWrite for SplitRead {
            fn poll_write(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &[u8],
            ) -> Poll<std::io::Result<usize>> {
                Pin::new(&mut self.io).poll_write(cx, buf)
            }

            fn poll_flush(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
            ) -> Poll<std::io::Result<()>> {
                Pin::new(&mut self.io).poll_flush(cx)
            }

            fn poll_shutdown(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
            ) -> Poll<std::io::Result<()>> {
                Pin::new(&mut self.io).poll_shutdown(cx)
            }
        }

        tokio::time::timeout(Duration::from_secs(5), async {
            for (header_len, too_large) in [(7000, false), (12000, true)] {
                let (client_io, server_io) = tokio::io::duplex(32768);
                let server = tokio::spawn(async move {
                    hyper::server::conn::http1::Builder::new()
                        .keep_alive(false)
                        .serve_connection(
                            TokioIo::new(server_io),
                            hyper::service::service_fn(move |_request| async move {
                                Ok::<_, std::convert::Infallible>(
                                    Response::builder()
                                        .header("x-large", "a".repeat(header_len))
                                        .body(Empty::<Bytes>::new())
                                        .unwrap(),
                                )
                            }),
                        )
                        .await
                });
                let (mut client, connection) = conn::http1::Builder::default()
                    // Below the 8192-byte minimum, which applies instead.
                    .options(Http1Options::builder().max_buf_size(0).build())
                    .handshake::<_, Empty<Bytes>>(SplitRead {
                        io: client_io,
                        first: true,
                    })
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);
                let result = client
                    .try_send_request(Request::get("/").body(Empty::new()).unwrap())
                    .await;
                if too_large {
                    let error = result
                        .err()
                        .expect("split response head must respect max_buf_size");
                    assert!(error.error().is_parse(), "{error:?}");
                } else {
                    let response = result.unwrap();
                    assert_eq!(response.status(), StatusCode::OK);
                    assert_eq!(response.headers()["x-large"].as_bytes().len(), header_len);
                    assert!(concat(response.into_body()).await.unwrap().is_empty());
                }
                let _ = connection.await.unwrap();
                server.await.unwrap().unwrap();
            }
        })
        .await
        .expect("split header response should finish");
    }

    #[tokio::test]
    async fn get() {
        let (listener, addr) = setup_tk_test_server().await;

        let server = async move {
            let mut sock = listener.accept().await.unwrap().0;
            let mut buf = [0; 4096];
            let n = sock.read(&mut buf).await.expect("read 1");

            // Notably:
            // - Just a path, since just a path was set
            // - No host, since no host was set
            let expected = "GET /a HTTP/1.1\r\n\r\n";
            assert_eq!(s(&buf[..n]), expected);

            sock.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 0\r\n\r\n")
                .await
                .unwrap();
        };

        let client = async move {
            let tcp = tcp_connect(&addr).await.expect("connect");
            let (mut client, conn) = conn::http1::Builder::default()
                .handshake(TokioIo::new(tcp))
                .await
                .expect("handshake");

            tokio::task::spawn(async move {
                conn.await.expect("http conn");
            });

            let req = Request::builder()
                .uri("/a")
                .body(Empty::<Bytes>::new())
                .unwrap();
            let mut res = client.try_send_request(req).await.expect("send_request");
            assert_eq!(res.status(), hyper::StatusCode::OK);
            assert!(res.body_mut().frame().await.is_none());
        };

        future::join(server, client).await;
    }

    #[tokio::test]
    async fn get_custom_reason_phrase() {
        let (listener, addr) = setup_tk_test_server().await;

        let server = async move {
            let mut sock = listener.accept().await.unwrap().0;
            let mut buf = [0; 4096];
            let n = sock.read(&mut buf).await.expect("read 1");

            // Notably:
            // - Just a path, since just a path was set
            // - No host, since no host was set
            let expected = "GET /a HTTP/1.1\r\n\r\n";
            assert_eq!(s(&buf[..n]), expected);

            sock.write_all(b"HTTP/1.1 200 Alright\r\nContent-Length: 0\r\n\r\n")
                .await
                .unwrap();
        };

        let client = async move {
            let tcp = tcp_connect(&addr).await.expect("connect");
            let (mut client, conn) = conn::http1::Builder::default()
                .handshake(TokioIo::new(tcp))
                .await
                .expect("handshake");

            tokio::task::spawn(async move {
                conn.await.expect("http conn");
            });

            let req = Request::builder()
                .uri("/a")
                .body(Empty::<Bytes>::new())
                .unwrap();
            let mut res = client.try_send_request(req).await.expect("send_request");
            assert_eq!(res.status(), hyper::StatusCode::OK);
            assert_eq!(
                res.extensions()
                    .get::<netty::ext::ReasonPhrase>()
                    .expect("custom reason phrase is present")
                    .as_ref(),
                &b"Alright"[..]
            );
            assert_eq!(res.headers().len(), 1);
            assert_eq!(
                res.headers().get(http::header::CONTENT_LENGTH).unwrap(),
                "0"
            );
            assert!(res.body_mut().frame().await.is_none());
        };

        future::join(server, client).await;
    }

    #[test]
    fn incoming_content_length() {
        let (server, addr) = setup_std_test_server();
        let rt = support::runtime();

        let (tx1, rx1) = oneshot::channel();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            let n = sock.read(&mut buf).expect("read 1");

            let expected = "GET / HTTP/1.1\r\n\r\n";
            assert_eq!(s(&buf[..n]), expected);

            sock.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 5\r\n\r\nhello")
                .unwrap();
            let _ = tx1.send(());
        });

        let tcp = rt.block_on(tcp_connect(&addr)).unwrap();

        let (mut client, conn) = rt
            .block_on(conn::http1::Builder::default().handshake(TokioIo::new(tcp)))
            .unwrap();

        rt.spawn(conn.map_err(|e| panic!("conn error: {}", e)).map(|_| ()));

        let req = Request::builder()
            .uri("/")
            .body(Empty::<Bytes>::new())
            .unwrap();
        let res = client
            .try_send_request(req)
            .map_err(|e| e.into_error())
            .and_then(move |mut res| {
                assert_eq!(res.status(), hyper::StatusCode::OK);
                assert_eq!(res.body().size_hint().exact(), Some(5));
                assert!(!res.body().is_end_stream());
                poll_fn(move |ctx| Pin::new(res.body_mut()).poll_frame(ctx)).map(Option::unwrap)
            });

        let rx = rx1.expect("thread panicked");
        let rx = rx.then(|_| TokioTimer.sleep(Duration::from_millis(200)));
        let chunk = rt.block_on(future::join(res, rx).map(|r| r.0)).unwrap();
        assert_eq!(chunk.data_ref().unwrap().len(), 5);
    }

    #[tokio::test]
    async fn dropped_conn_sends_incomplete_body_error() {
        let (listener, addr) = setup_tk_test_server().await;
        let (release_tx, release_rx) = oneshot::channel();

        let server = async move {
            let mut sock = listener.accept().await.unwrap().0;
            let mut buf = [0; 4096];
            let n = sock.read(&mut buf).await.expect("read 1");

            let expected = "GET / HTTP/1.1\r\n\r\n";
            assert_eq!(s(&buf[..n]), expected);

            sock.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 5\r\n\r\n")
                .await
                .unwrap();

            release_rx.await.expect("release server");
        };

        let client = async move {
            let tcp = tcp_connect(&addr).await.expect("connect");
            let (mut client, conn) = conn::http1::Builder::default()
                .handshake(TokioIo::new(tcp))
                .await
                .expect("handshake");

            let conn = tokio::task::spawn(async move {
                conn.await.expect("http conn");
            });

            let req = Request::builder()
                .uri("/")
                .body(Empty::<Bytes>::new())
                .unwrap();
            let mut res = client.try_send_request(req).await.expect("send_request");
            assert_eq!(res.status(), hyper::StatusCode::OK);
            assert_eq!(res.body().size_hint().exact(), Some(5));
            assert!(!res.body().is_end_stream());

            conn.abort();
            let err = conn.await.expect_err("conn task should be aborted");
            assert!(err.is_cancelled(), "{err:?}");

            let err = res
                .body_mut()
                .frame()
                .await
                .expect("body frame")
                .unwrap_err();
            assert!(err.is_incomplete_message(), "{err:?}");

            release_tx.send(()).expect("release server");
        };

        future::join(server, client).await;
    }

    #[test]
    fn aborted_body_isnt_completed() {
        let _ = ::pretty_env_logger::try_init();
        let (server, addr) = setup_std_test_server();
        let rt = support::runtime();

        let (tx, rx) = oneshot::channel();
        let server = thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let expected = "POST / HTTP/1.1\r\ntransfer-encoding: chunked\r\n\r\n5\r\nhello\r\n";
            let mut buf = vec![0; expected.len()];
            sock.read_exact(&mut buf).expect("read 1");
            assert_eq!(s(&buf), expected);

            let _ = tx.send(());

            assert_eq!(sock.read(&mut buf).expect("read 2"), 0);
        });

        let tcp = rt.block_on(tcp_connect(&addr)).unwrap();

        let (mut client, conn) = rt
            .block_on(conn::http1::Builder::default().handshake(TokioIo::new(tcp)))
            .unwrap();

        rt.spawn(conn.map_err(|e| panic!("conn error: {}", e)).map(|_| ()));

        let (mut sender, recv) =
            mpsc::channel::<Result<Frame<Bytes>, Box<dyn Error + Send + Sync>>>(0);

        let sender = thread::spawn(move || {
            sender
                .try_send(Ok(Frame::data("hello".into())))
                .expect("try_send_data");
            support::runtime().block_on(rx).unwrap();

            // Aborts the body in an abnormal fashion.
            let _ = sender.try_send(Err(Box::new(std::io::Error::other("body write aborted"))));
        });

        let req = Request::builder()
            .method(Method::POST)
            .uri("/")
            .body(StreamBody::new(recv))
            .unwrap();
        let res = client.try_send_request(req);
        rt.block_on(res).unwrap_err();

        server.join().expect("server thread panicked");
        sender.join().expect("sender thread panicked");
    }

    #[test]
    fn uri_absolute_form() {
        let (server, addr) = setup_std_test_server();
        let rt = support::runtime();

        let (tx1, rx1) = oneshot::channel();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            let n = sock.read(&mut buf).expect("read 1");

            // Notably:
            // - Still no Host header, since it wasn't set
            let expected = "GET http://hyper.local/a HTTP/1.1\r\n\r\n";
            assert_eq!(s(&buf[..n]), expected);

            sock.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 0\r\n\r\n")
                .unwrap();
            let _ = tx1.send(());
        });

        let tcp = rt.block_on(tcp_connect(&addr)).unwrap();

        let (mut client, conn) = rt
            .block_on(conn::http1::Builder::default().handshake(TokioIo::new(tcp)))
            .unwrap();

        rt.spawn(conn.map_err(|e| panic!("conn error: {}", e)).map(|_| ()));

        let req = Request::builder()
            .uri("http://hyper.local/a")
            .body(Empty::<Bytes>::new())
            .unwrap();

        let res = client
            .try_send_request(req)
            .map_err(|e| e.into_error())
            .and_then(move |res| {
                assert_eq!(res.status(), hyper::StatusCode::OK);
                concat(res)
            });
        let rx = rx1.expect("thread panicked");
        let rx = rx.then(|_| TokioTimer.sleep(Duration::from_millis(200)));
        rt.block_on(future::join(res, rx).map(|r| r.0)).unwrap();
    }

    #[test]
    fn http1_conn_coerces_http2_request() {
        let (server, addr) = setup_std_test_server();
        let rt = support::runtime();

        let (tx1, rx1) = oneshot::channel();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            let n = sock.read(&mut buf).expect("read 1");

            // Not HTTP/2, nor panicked
            let expected = "GET /a HTTP/1.1\r\n\r\n";
            assert_eq!(s(&buf[..n]), expected);

            sock.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 0\r\n\r\n")
                .unwrap();
            let _ = tx1.send(());
        });

        let tcp = rt.block_on(tcp_connect(&addr)).unwrap();

        let (mut client, conn) = rt
            .block_on(conn::http1::Builder::default().handshake(TokioIo::new(tcp)))
            .unwrap();

        rt.spawn(conn.map_err(|e| panic!("conn error: {}", e)).map(|_| ()));

        let req = Request::builder()
            .uri("/a")
            .version(hyper::Version::HTTP_2)
            .body(Empty::<Bytes>::new())
            .unwrap();

        let res = client
            .try_send_request(req)
            .map_err(|e| e.into_error())
            .and_then(move |res| {
                assert_eq!(res.status(), hyper::StatusCode::OK);
                concat(res)
            });
        let rx = rx1.expect("thread panicked");
        let rx = rx.then(|_| TokioTimer.sleep(Duration::from_millis(200)));
        rt.block_on(future::join(res, rx).map(|r| r.0)).unwrap();
    }

    #[tokio::test]
    async fn http1_conn_coerces_http2_streaming_request() {
        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io, _) = setup_duplex_test_server();
            let svc = hyper::service::service_fn(|req: Request<hyper::body::Incoming>| async {
                assert_eq!(req.method(), Method::POST);
                assert_eq!(req.version(), hyper::Version::HTTP_11);
                let chunked = req.headers().get("transfer-encoding").cloned();
                let body = concat(req).await?;
                assert_eq!(body, "hello world");
                assert_eq!(chunked.as_ref().unwrap(), "chunked");
                Ok::<_, hyper::Error>(Response::new(Full::new(body)))
            });
            let server = tokio::spawn(
                hyper::server::conn::http1::Builder::new()
                    .serve_connection(TokioIo::new(server_io), svc),
            );

            let (mut client, connection) = conn::http1::Builder::default()
                .handshake(client_io)
                .await
                .unwrap();
            let connection = tokio::spawn(connection);
            let body = StreamBody::new(futures_util::stream::iter([
                Ok::<_, std::convert::Infallible>(Frame::data(Bytes::from_static(b"hello"))),
                Ok(Frame::data(Bytes::from_static(b" world"))),
            ]));
            assert_eq!(body.size_hint().exact(), None);
            let req = Request::post("/a")
                .version(hyper::Version::HTTP_2)
                .body(body)
                .unwrap();

            let response = client.try_send_request(req).await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            assert_eq!(concat(response).await.unwrap(), "hello world");

            drop(client);
            connection.await.unwrap().unwrap();
            server.await.unwrap().unwrap();
        })
        .await
        .expect("coerced request body should reach the server");
    }

    #[tokio::test]
    async fn http1_rejects_request_version_without_http1_form() {
        // The mock panics on any write other than the final HTTP/1.1 request.
        let io = tokio_test::io::Builder::new()
            .write(b"GET /a HTTP/1.1\r\n\r\n")
            .read(b"HTTP/1.1 200 OK\r\ncontent-length: 0\r\n\r\n")
            .build();
        let (mut client, connection) = conn::http1::Builder::default()
            .handshake(io)
            .await
            .expect("handshake");
        let connection = tokio::spawn(connection);

        for version in [hyper::Version::HTTP_09, hyper::Version::HTTP_3] {
            let req = Request::builder()
                .uri("/a")
                .version(version)
                .body(Empty::<Bytes>::new())
                .unwrap();
            let mut err = client
                .try_send_request(req)
                .await
                .expect_err("version without an HTTP/1 form");
            assert!(err.error().is_user(), "{:?}", err.error());
            assert_eq!(err.take_message().map(|req| req.version()), Some(version));
        }

        // The rejected requests were never written, so the connection stays usable.
        let req = Request::builder()
            .uri("/a")
            .body(Empty::<Bytes>::new())
            .unwrap();
        let res = client.try_send_request(req).await.expect("send_request");
        assert_eq!(res.status(), StatusCode::OK);
        drop(client);
        connection.await.unwrap().unwrap();
    }

    #[test]
    fn pipeline() {
        let (server, addr) = setup_std_test_server();
        let rt = support::runtime();

        let (tx1, rx1) = oneshot::channel();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            sock.read(&mut buf).expect("read 1");
            sock.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 0\r\n\r\n")
                .unwrap();

            let _ = tx1.send(Ok::<_, ()>(()));
        });

        let tcp = rt.block_on(tcp_connect(&addr)).unwrap();

        let (mut client, conn) = rt
            .block_on(conn::http1::Builder::default().handshake(TokioIo::new(tcp)))
            .unwrap();

        rt.spawn(conn.map_err(|e| panic!("conn error: {}", e)).map(|_| ()));

        let req = Request::builder()
            .uri("/a")
            .body(Empty::<Bytes>::new())
            .unwrap();
        let res1 = client
            .try_send_request(req)
            .map_err(|e| e.into_error())
            .and_then(move |res| {
                assert_eq!(res.status(), hyper::StatusCode::OK);
                concat(res)
            });

        // pipelined request will hit NotReady, and thus should return an Error::Cancel
        let req = Request::builder()
            .uri("/b")
            .body(Empty::<Bytes>::new())
            .unwrap();
        let res2 = client.try_send_request(req).map(|result| {
            let err = result.expect_err("res2").into_error();
            assert!(err.is_canceled(), "err not canceled, {:?}", err);
            Ok::<_, ()>(())
        });

        let rx = rx1.expect("thread panicked");
        let rx = rx.then(|_| TokioTimer.sleep(Duration::from_millis(200)));
        rt.block_on(future::join3(res1, res2, rx).map(|r| r.0))
            .unwrap();
    }

    #[test]
    fn upgrade() {
        let (server, addr) = setup_std_test_server();
        let rt = support::runtime();

        let (tx1, rx1) = oneshot::channel();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            sock.read(&mut buf).expect("read 1");
            sock.write_all(
                b"\
                HTTP/1.1 101 Switching Protocols\r\n\
                Upgrade: foobar\r\n\
                \r\n\
                foobar=ready\
            ",
            )
            .unwrap();
            let _ = tx1.send(());

            let n = sock.read(&mut buf).expect("read 2");
            assert_eq!(&buf[..n], b"foo=bar");
            sock.write_all(b"bar=foo").expect("write 2");
        });

        let tcp = rt.block_on(tcp_connect(&addr)).unwrap();

        let io = DebugStream {
            tcp,
            shutdown_called: false,
        };

        let (mut client, mut conn) = rt
            .block_on(conn::http1::Builder::default().handshake(TokioIo::new(io)))
            .unwrap();

        {
            let until_upgrade = poll_fn(|ctx| conn.poll_without_shutdown(ctx));

            let req = Request::builder()
                .uri("/a")
                .body(Empty::<Bytes>::new())
                .unwrap();
            let res = client
                .try_send_request(req)
                .map_err(|e| e.into_error())
                .and_then(move |res| {
                    assert_eq!(res.status(), hyper::StatusCode::SWITCHING_PROTOCOLS);
                    assert_eq!(res.headers()["Upgrade"], "foobar");
                    concat(res)
                });

            let rx = rx1.expect("thread panicked");
            let rx = rx.then(|_| TokioTimer.sleep(Duration::from_millis(200)));
            rt.block_on(future::join3(until_upgrade, res, rx).map(|r| r.0))
                .unwrap();

            // should not be ready now
            rt.block_on(poll_fn(|ctx| {
                assert!(client.poll_ready(ctx).is_pending());
                Poll::Ready(Ok::<_, ()>(()))
            }))
            .unwrap();
        }

        let parts = conn.into_parts();
        let io = parts.io.inner();
        let buf = parts.read_buf;

        assert_eq!(buf, b"foobar=ready"[..]);
        assert!(!io.shutdown_called, "upgrade shouldn't shutdown AsyncWrite");
        rt.block_on(poll_fn(|ctx| {
            let ready = client.poll_ready(ctx);
            std::assert_matches!(&ready, Poll::Ready(Err(_)));
            ready
        }))
        .unwrap_err();

        let mut io = io.tcp.inner();
        let mut vec = vec![];
        rt.block_on(io.write_all(b"foo=bar")).unwrap();
        rt.block_on(io.read_to_end(&mut vec)).unwrap();
        assert_eq!(vec, b"bar=foo");
    }

    #[test]
    fn connect_method() {
        let (server, addr) = setup_std_test_server();
        let rt = support::runtime();

        let (tx1, rx1) = oneshot::channel();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            sock.read(&mut buf).expect("read 1");
            sock.write_all(
                b"\
                HTTP/1.1 200 OK\r\n\
                \r\n\
                foobar=ready\
            ",
            )
            .unwrap();
            let _ = tx1.send(Ok::<_, ()>(()));

            let n = sock.read(&mut buf).expect("read 2");
            assert_eq!(&buf[..n], b"foo=bar", "sock read 2 bytes");
            sock.write_all(b"bar=foo").expect("write 2");
        });

        let tcp = rt.block_on(tcp_connect(&addr)).unwrap();

        let io = DebugStream {
            tcp,
            shutdown_called: false,
        };

        let (mut client, mut conn) = rt
            .block_on(conn::http1::Builder::default().handshake(TokioIo::new(io)))
            .unwrap();

        {
            let until_tunneled = poll_fn(|ctx| conn.poll_without_shutdown(ctx));

            let req = Request::builder()
                .method("CONNECT")
                .uri(addr.to_string())
                .body(Empty::<Bytes>::new())
                .unwrap();
            let res = client
                .try_send_request(req)
                .map_err(|e| e.into_error())
                .and_then(move |res| {
                    assert_eq!(res.status(), hyper::StatusCode::OK);
                    concat(res)
                })
                .map_ok(|body| {
                    assert_eq!(body.as_ref(), b"");
                });

            let rx = rx1.expect("thread panicked");
            let rx = rx.then(|_| TokioTimer.sleep(Duration::from_millis(200)));
            rt.block_on(future::join3(until_tunneled, res, rx).map(|r| r.0))
                .unwrap();

            // should not be ready now
            rt.block_on(poll_fn(|ctx| {
                assert!(client.poll_ready(ctx).is_pending());
                Poll::Ready(Ok::<_, ()>(()))
            }))
            .unwrap();
        }

        let parts = conn.into_parts();
        let io = parts.io.inner();
        let buf = parts.read_buf;

        assert_eq!(buf, b"foobar=ready"[..]);
        assert!(!io.shutdown_called, "tunnel shouldn't shutdown AsyncWrite");

        rt.block_on(poll_fn(|ctx| {
            let ready = client.poll_ready(ctx);
            std::assert_matches!(&ready, Poll::Ready(Err(_)));
            ready
        }))
        .unwrap_err();

        let mut io = io.tcp.inner();
        let mut vec = vec![];
        rt.block_on(io.write_all(b"foo=bar")).unwrap();
        rt.block_on(io.read_to_end(&mut vec)).unwrap();
        assert_eq!(vec, b"bar=foo");
    }

    #[tokio::test]
    async fn client_100_then_http09() {
        let (server, addr) = setup_std_test_server();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            sock.read(&mut buf).expect("read 1");
            sock.write_all(
                b"\
                HTTP/1.1 100 Continue\r\n\
                Content-Type: text/plain\r\n\
                Server: BaseHTTP/0.6 Python/3.12.5\r\n\
                Date: Mon, 16 Dec 2024 03:08:27 GMT\r\n\
            ",
            )
            .unwrap();
            // That it's separate writes is important to this test
            thread::sleep(Duration::from_millis(50));
            sock.write_all(
                b"\
                \r\n\
            ",
            )
            .expect("write 2");
            thread::sleep(Duration::from_millis(50));
            sock.write_all(
                b"\
                This is a sample text/plain document, without final headers.\
                \n\n\
            ",
            )
            .expect("write 3");
        });

        let tcp = tcp_connect(&addr).await.unwrap();

        let (mut client, conn) = conn::http1::Builder::default()
            .options(Http1Options::builder().http09_responses(true).build())
            .handshake(TokioIo::new(tcp))
            .await
            .unwrap();

        tokio::spawn(async move {
            let _ = conn.await;
        });

        let req = Request::builder()
            .uri("/a")
            .body(Empty::<Bytes>::new())
            .unwrap();
        let _res = client.try_send_request(req).await.expect("send_request");
    }

    #[tokio::test]
    async fn client_on_informational_ext() {
        use std::sync::{
            Arc,
            atomic::{AtomicUsize, Ordering},
        };
        let (server, addr) = setup_std_test_server();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            sock.read(&mut buf).expect("read 1");
            sock.write_all(b"HTTP/1.1 100 Continue\r\n\r\n").unwrap();
            sock.write_all(b"HTTP/1.1 200 OK\r\ncontent-length: 0\r\n\r\n")
                .unwrap();
        });

        let tcp = tcp_connect(&addr).await.unwrap();

        let (mut client, conn) = conn::http1::Builder::default()
            .handshake(TokioIo::new(tcp))
            .await
            .unwrap();

        tokio::spawn(async move {
            let _ = conn.await;
        });

        let mut req = Request::builder()
            .uri("/a")
            .body(Empty::<Bytes>::new())
            .unwrap();
        let cnt = Arc::new(AtomicUsize::new(0));
        let cnt2 = cnt.clone();
        netty::ext::on_informational(&mut req, move |res| {
            assert_eq!(res.status(), 100);
            cnt2.fetch_add(1, Ordering::Relaxed);
        });
        let _res = client.try_send_request(req).await.expect("send_request");
        assert_eq!(1, cnt.load(Ordering::Relaxed));
    }

    #[tokio::test]
    async fn client_on_preserve_header_ext() {
        use std::sync::{
            Arc,
            atomic::{AtomicUsize, Ordering},
        };
        let (server, addr) = setup_std_test_server();

        thread::spawn(move || {
            let mut sock = server.accept().unwrap().0;
            sock.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
            sock.set_write_timeout(Some(Duration::from_secs(5)))
                .unwrap();
            let mut buf = [0; 4096];
            let n = sock.read(&mut buf).expect("read 1");
            let req_str = std::str::from_utf8(&buf[..n]).unwrap();
            // Check that the header order is as expected (custom logic: X-ZZZ first)
            assert!(req_str.contains("X-ZZZ: first"));
            assert!(req_str.find("X-ZZZ: first").unwrap() < req_str.find("X-AAA: second").unwrap());
            sock.write_all(b"HTTP/1.1 200 OK\r\ncontent-length: 0\r\n\r\n")
                .unwrap();
        });

        let tcp = tcp_connect(&addr).await.unwrap();

        let (mut client, conn) = conn::http1::Builder::default()
            .handshake(TokioIo::new(tcp))
            .await
            .unwrap();

        tokio::spawn(async move {
            let _ = conn.await;
        });

        let mut req = Request::builder()
            .uri("/header-sort")
            .header("X-AAA", "second")
            .header("X-ZZZ", "first")
            .body(Empty::<Bytes>::new())
            .unwrap();

        let mut orig_headers = OrigHeaderMap::new();
        orig_headers.insert("X-ZZZ");
        orig_headers.insert("X-AAA");

        netty::ext::on_preserve_header(&mut req, orig_headers);

        let _res = client.try_send_request(req).await.expect("send_request");
    }

    #[tokio::test]
    async fn test_try_send_request() {
        use std::future::Future;
        let (done_tx, done_rx) = tokio::sync::oneshot::channel::<()>();
        let (io_srv, io_cli) = tokio_test::io::Builder::new()
            .write(b"GET / HTTP/1.1\r\n\r\n")
            .read(b"HTTP/1.1 200 OK\r\ncontent-length: 0\r\n\r\n")
            .build_with_handle();

        tokio::spawn(async move {
            let _io = io_cli;
            let _ = done_rx.await;
        });

        // make polling fair by putting both in spawns
        tokio::spawn(async move {
            let io = TokioIo::new(io_srv);
            let (mut client, mut conn) = conn::http1::Builder::default()
                .handshake::<_, Empty<Bytes>>(TokioIo::new(io))
                .await
                .expect("http handshake");

            // get the conn ready
            assert!(
                future::poll_fn(|cx| Poll::Ready(Pin::new(&mut conn).poll(cx)))
                    .await
                    .is_pending()
            );
            assert!(client.is_ready());

            // use the connection once
            let mut fut1 =
                std::pin::pin!(client.try_send_request(http::Request::new(Empty::new())));
            let _res1 = future::poll_fn(|cx| {
                if let Poll::Ready(res) = fut1.as_mut().poll(cx) {
                    return Poll::Ready(res);
                }
                match Pin::new(&mut conn).poll(cx) {
                    Poll::Ready(_) => panic!("ruh roh"),
                    Poll::Pending => Poll::Pending,
                }
            })
            .await
            .expect("resp 1");

            assert!(client.is_ready());

            // simulate the server dropping the conn
            let _ = done_tx.send(());
            // let the server task die
            tokio::task::yield_now().await;

            let mut fut2 =
                std::pin::pin!(client.try_send_request(http::Request::new(Empty::new())));
            let poll1 = future::poll_fn(|cx| Poll::Ready(fut2.as_mut().poll(cx))).await;
            assert!(poll1.is_pending(), "not already known to error");

            let mut conn_opt = Some(conn);
            // wasn't a known error, req is in queue, and now the next poll, the
            // conn will be noticed as errored
            let mut err = future::poll_fn(|cx| {
                loop {
                    if let Poll::Ready(res) = fut2.as_mut().poll(cx) {
                        return Poll::Ready(res);
                    }
                    if let Some(ref mut conn) = conn_opt {
                        match Pin::new(conn).poll(cx) {
                            Poll::Ready(_) => {
                                conn_opt = None;
                            } // ok
                            Poll::Pending => return Poll::Pending,
                        };
                    }
                }
            })
            .await
            .expect_err("resp 2");

            assert!(err.take_message().is_some(), "request was returned");
        })
        .await
        .unwrap();
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_shutdown_drains_queued_request_before_resolving() {
        use std::pin::pin;

        use tokio::{
            io::{AsyncRead, ReadBuf, ReadHalf},
            task::coop,
        };

        type Task = Pin<Box<dyn Future<Output = ()> + Send>>;

        #[derive(Clone)]
        struct CaptureExecutor(std::sync::mpsc::Sender<Task>);

        impl<F: Future<Output = ()> + Send + 'static> netty::rt::Executor<F> for CaptureExecutor {
            fn execute(&self, future: F) {
                self.0.send(Box::pin(future)).unwrap();
            }
        }

        struct UnconstrainedRead(ReadHalf<DuplexStream>);

        impl AsyncRead for UnconstrainedRead {
            fn poll_read(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &mut ReadBuf<'_>,
            ) -> Poll<io::Result<()>> {
                // Let the transport observe EOF even when the dispatcher has to yield.
                let read = poll_fn(|cx| Pin::new(&mut self.0).poll_read(cx, buf));
                pin!(coop::unconstrained(read)).poll(cx)
            }
        }

        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io) = tokio::io::duplex(4096);
            let (read, write) = tokio::io::split(client_io);
            let (tasks_tx, tasks_rx) = std::sync::mpsc::channel();
            let (mut client, mut conn) = conn::http2::Builder::new(CaptureExecutor(tasks_tx))
                .handshake(tokio::io::join(UnconstrainedRead(read), write))
                .await
                .unwrap();
            let mut driver = tasks_rx.try_recv().unwrap();
            let mut server = Box::pin(
                hyper::server::conn::http2::Builder::new(TokioExecutor).serve_connection(
                    TokioIo::new(server_io),
                    hyper::service::service_fn(async |_| {
                        Ok::<_, std::convert::Infallible>(Response::new(Empty::<Bytes>::new()))
                    }),
                ),
            );

            // Establish the connection, then close the server while the client driver is idle.
            let request = |uri| Request::get(uri).body(Empty::<Bytes>::new()).unwrap();
            let mut first = pin!(client.try_send_request(request("https://localhost/")));
            let response = poll_fn(|cx| {
                assert!(driver.as_mut().poll(cx).is_pending());
                assert!(server.as_mut().poll(cx).is_pending());
                first.as_mut().poll(cx)
            })
            .await
            .unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            drop(response);
            drop(server);

            let queued_uri = "https://localhost/queued";
            let response = client.try_send_request(request(queued_uri));
            // Force the dispatch receiver to yield even though a request is queued.
            while coop::has_budget_remaining() {
                coop::consume_budget().await;
            }
            let (driver_poll, first_poll) = poll_fn(|cx| {
                let driver_poll = driver.as_mut().poll(cx);
                Poll::Ready((driver_poll, Pin::new(&mut conn).poll(cx)))
            })
            .await;
            assert!(
                client.is_closed(),
                "transport should close in the first poll"
            );
            assert!(
                first_poll.is_pending(),
                "shutdown must wait for dispatch to drain"
            );
            assert!(driver_poll.is_pending());

            driver.as_mut().await;
            let _ = (&mut conn).await;
            let err = response.await.expect_err("request should fail");
            assert!(err.error().is_canceled());
            assert_eq!(err.message().unwrap().uri(), queued_uri);
            drop(conn);
        })
        .await
        .expect("connection and queued request should finish");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_detect_conn_eof() {
        use futures_util::future;

        let (listener, addr) = setup_tk_test_server().await;

        let (shdn_tx, mut shdn_rx) = tokio::sync::watch::channel(false);
        tokio::task::spawn(async move {
            use hyper::{server::conn::http2, service::service_fn};

            loop {
                tokio::select! {
                    res = listener.accept() => {
                        let (stream, _) = res.unwrap();
                        let stream = TokioIo::new(stream);

                        let service = service_fn(|_:Request<hyper::body::Incoming>| future::ok::<_, hyper::Error>(Response::new(Empty::<Bytes>::new())));

                        let mut shdn_rx = shdn_rx.clone();
                        tokio::task::spawn(async move {
                            let mut conn = http2::Builder::new(TokioExecutor)
                                .serve_connection(stream, service);

                            tokio::select! {
                                res = &mut conn => {
                                    res.unwrap();
                                }
                                _ = shdn_rx.changed() => {
                                    Pin::new(&mut conn).graceful_shutdown();
                                    conn.await.unwrap();
                                }
                            }
                        });
                    }
                    _ = shdn_rx.changed() => {
                        break;
                    }
                }
            }
        });

        let io = tcp_connect(&addr).await.expect("tcp connect");
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::task::spawn(async move {
            conn.await.expect("client conn");
        });

        // Sanity check that client is ready
        future::poll_fn(|ctx| client.poll_ready(ctx))
            .await
            .expect("client poll ready sanity");

        let req = Request::builder()
            .uri(format!("http://{}/", addr))
            .body(Empty::<Bytes>::new())
            .expect("request builder");

        client.try_send_request(req).await.expect("req1 send");

        // Sanity check that client is STILL ready
        future::poll_fn(|ctx| client.poll_ready(ctx))
            .await
            .expect("client poll ready after");

        // Trigger the server shutdown...
        let _ = shdn_tx.send(true);

        // Allow time for graceful shutdown roundtrips...
        TokioTimer.sleep(Duration::from_millis(100)).await;

        // After graceful shutdown roundtrips, the client should be closed...
        future::poll_fn(|ctx| client.poll_ready(ctx))
            .await
            .expect_err("client should be closed");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_dispatched_response_survives_connection_drop() {
        tokio::time::timeout(Duration::from_secs(5), async {
            const BODY: &[u8; 2048] = &[b'x'; 2048];
            let (client_io, server_io, _) = setup_duplex_test_server();
            let (accepted_tx, accepted_rx) = oneshot::channel();
            let (respond_tx, respond_rx) = oneshot::channel();
            let gate = std::sync::Mutex::new(Some((accepted_tx, respond_rx)));
            let server = tokio::spawn(async move {
                hyper::server::conn::http2::Builder::new(TokioExecutor)
                    .serve_connection(
                        TokioIo::new(server_io),
                        hyper::service::service_fn(move |_request| {
                            let (accepted_tx, respond_rx) = gate.lock().unwrap().take().unwrap();
                            async move {
                                accepted_tx.send(()).unwrap();
                                respond_rx.await.unwrap();
                                Ok::<_, std::convert::Infallible>(Response::new(Full::new(
                                    Bytes::from_static(BODY),
                                )))
                            }
                        }),
                    )
                    .await
            });
            let (mut client, connection) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .handshake::<_, Empty<Bytes>>(client_io)
                .await
                .unwrap();
            let connection = tokio::spawn(connection);
            let request = Request::get("https://localhost/")
                .body(Empty::<Bytes>::new())
                .unwrap();
            let response = client.try_send_request(request);
            accepted_rx.await.unwrap();

            // Wait for cancellation to actually drop the public connection before
            // the server is allowed to produce any response headers or body.
            connection.abort();
            assert!(connection.await.unwrap_err().is_cancelled());
            assert!(client.is_closed());
            respond_tx.send(()).unwrap();

            let response = response.await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            assert_eq!(concat(response.into_body()).await.unwrap().as_ref(), BODY);
            server.abort();
        })
        .await
        .expect("dispatched response should finish after dropping the connection");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_full_body_requests_spawn_no_tasks() {
        /// Spawns on tokio and counts the futures it spawns.
        #[derive(Clone)]
        struct Counting(Arc<AtomicUsize>);

        impl<F> netty::rt::Executor<F> for Counting
        where
            F: Future<Output = ()> + Send + 'static,
        {
            fn execute(&self, fut: F) {
                self.0.fetch_add(1, Ordering::Relaxed);
                tokio::spawn(fut);
            }
        }

        let (client_io, server_io, _) = setup_duplex_test_server();
        let server = tokio::spawn(async move {
            hyper::server::conn::http2::Builder::new(TokioExecutor)
                .serve_connection(
                    TokioIo::new(server_io),
                    hyper::service::service_fn(async |request: Request<hyper::body::Incoming>| {
                        Ok::<_, std::convert::Infallible>(Response::new(request.into_body()))
                    }),
                )
                .await
        });
        let spawned = Arc::new(AtomicUsize::new(0));
        let (mut client, connection) = conn::http2::Builder::new(Counting(spawned.clone()))
            .handshake::<_, Full<Bytes>>(client_io)
            .await
            .unwrap();
        tokio::spawn(connection);
        let per_connection = spawned.load(Ordering::Relaxed);

        // Each new stream waits to open, which once spawned a body and a response task.
        let responses = Vec::from_fn(8, |_| {
            client.try_send_request(
                Request::post("https://localhost/")
                    .body(Full::new(Bytes::from_static(b"hello")))
                    .unwrap(),
            )
        });
        for response in future::join_all(responses).await {
            let body = concat(response.unwrap().into_body()).await.unwrap();
            assert_eq!(body.as_ref(), b"hello");
        }
        assert_eq!(spawned.load(Ordering::Relaxed), per_connection);
        server.abort();
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_dispatches_until_connection_drops() {
        let (client_io, server_io, _) = setup_duplex_test_server();
        let server = tokio::spawn(async move {
            hyper::server::conn::http2::Builder::new(TokioExecutor)
                .serve_connection(
                    TokioIo::new(server_io),
                    hyper::service::service_fn(async |request: Request<hyper::body::Incoming>| {
                        Ok::<_, std::convert::Infallible>(Response::new(request.into_body()))
                    }),
                )
                .await
        });
        let (mut client, connection) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .handshake::<_, Full<Bytes>>(client_io)
            .await
            .unwrap();
        let request = || {
            Request::post("https://localhost/")
                .body(Full::new(Bytes::from_static(b"hello")))
                .unwrap()
        };

        // The connection task dispatches, so a request completes while `connection` is
        // never polled.
        let response = client.try_send_request(request()).await.unwrap();
        assert_eq!(
            concat(response.into_body()).await.unwrap().as_ref(),
            b"hello"
        );

        // Dropping it stops dispatch, which closes the sender.
        drop(connection);
        tokio::time::timeout(Duration::from_secs(5), async {
            while !client.is_closed() {
                tokio::task::yield_now().await;
            }
        })
        .await
        .expect("dispatch should stop once the connection is dropped");
        let mut error = client
            .try_send_request(request())
            .await
            .expect_err("closed dispatch should reject the request");
        assert!(error.error().is_canceled());
        let unsent = error
            .take_message()
            .expect("dispatch should return the request");
        assert_eq!(unsent.method(), Method::POST);
        assert_eq!(unsent.uri(), "https://localhost/");
        assert_eq!(concat(unsent.into_body()).await.unwrap().as_ref(), b"hello");
        server.abort();
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_connection_task_does_not_wake_itself() {
        use std::task::{Wake, Waker};

        /// Counts the wakeups a future gives its own task while that task polls it.
        struct SelfWakes<F> {
            fut: Pin<Box<F>>,
            count: Arc<AtomicUsize>,
        }

        /// The task's waker, as the polled future sees it.
        struct Polled {
            task: Waker,
            polling: AtomicBool,
            count: Arc<AtomicUsize>,
        }

        impl Wake for Polled {
            fn wake(self: Arc<Self>) {
                self.wake_by_ref();
            }

            fn wake_by_ref(self: &Arc<Self>) {
                if self.polling.load(Ordering::Relaxed) {
                    self.count.fetch_add(1, Ordering::Relaxed);
                }
                self.task.wake_by_ref();
            }
        }

        impl<F: Future> Future for SelfWakes<F> {
            type Output = F::Output;

            fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output> {
                let polled = Arc::new(Polled {
                    task: cx.waker().clone(),
                    polling: AtomicBool::new(true),
                    count: self.count.clone(),
                });
                let waker = Waker::from(polled.clone());
                let poll = self.fut.as_mut().poll(&mut Context::from_waker(&waker));
                polled.polling.store(false, Ordering::Relaxed);
                poll
            }
        }

        /// Spawns on tokio, watching each future for wakeups of its own task.
        #[derive(Clone)]
        struct Watching(Arc<AtomicUsize>);

        impl<F> netty::rt::Executor<F> for Watching
        where
            F: Future<Output = ()> + Send + 'static,
        {
            fn execute(&self, fut: F) {
                tokio::spawn(SelfWakes {
                    fut: Box::pin(fut),
                    count: self.0.clone(),
                });
            }
        }

        let (client_io, server_io, _) = setup_duplex_test_server();
        let server = tokio::spawn(async move {
            hyper::server::conn::http2::Builder::new(TokioExecutor)
                .serve_connection(
                    TokioIo::new(server_io),
                    hyper::service::service_fn(async |request: Request<hyper::body::Incoming>| {
                        Ok::<_, std::convert::Infallible>(Response::new(request.into_body()))
                    }),
                )
                .await
        });
        let self_wakes = Arc::new(AtomicUsize::new(0));
        let (mut client, connection) = conn::http2::Builder::new(Watching(self_wakes.clone()))
            .handshake::<_, Full<Bytes>>(client_io)
            .await
            .unwrap();
        tokio::spawn(connection);

        // A request wakes the connection to write it, and a read wakes the response it
        // completes. The connection task takes both in the poll it is in, as waking itself
        // would send it back through the executor's run queue.
        for _ in 0..16 {
            let request = Request::post("https://localhost/")
                .body(Full::new(Bytes::from_static(b"hello")))
                .unwrap();
            let response = client.try_send_request(request).await.unwrap();
            assert_eq!(
                concat(response.into_body()).await.unwrap().as_ref(),
                b"hello"
            );
        }
        assert_eq!(self_wakes.load(Ordering::Relaxed), 0);
        server.abort();
    }

    // This test can intermittently time out while waiting for the connection to close.
    // See [hyper#3896](https://github.com/hyperium/hyper/issues/3896).
    #[cfg(feature = "http2")]
    #[tokio::test(flavor = "multi_thread", worker_threads = 2)]
    async fn http2_connect_detect_close() {
        // Regression test for failure to fully close connections when using HTTP2 CONNECT
        // We send 2 requests and then drop them. We should see the connection gracefully close.
        use futures_util::future;
        let (client_io, server_io, addr) = setup_duplex_test_server();
        let (tx, rxx) = oneshot::channel::<()>();

        tokio::task::spawn(async move {
            use hyper::{server::conn::http2, service::service_fn};

            let stream = TokioIo::new(server_io);

            let service = service_fn(move |req: Request<hyper::body::Incoming>| {
                tokio::task::spawn(async move {
                    let io = &mut TokioIo::new(hyper::upgrade::on(req).await.unwrap());
                    io.write_all(b"hello\n").await.unwrap();
                });

                future::ok::<_, hyper::Error>(Response::new(Empty::<Bytes>::new()))
            });

            tokio::task::spawn(async move {
                let conn = http2::Builder::new(TokioExecutor).serve_connection(stream, service);
                let _ = conn.await;
                tx.send(()).unwrap();
            });
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::task::spawn(async move {
            conn.await.expect("client conn");
        });

        // Sanity check that client is ready
        future::poll_fn(|ctx| client.poll_ready(ctx))
            .await
            .expect("client poll ready sanity");
        let requests = 2;
        let mut clients = vec![client.clone(), client];
        let (tx, rx) = oneshot::channel::<()>();
        let (tx2, rx2) = oneshot::channel::<()>();
        let mut rxs = vec![rx, rx2];
        for _i in 0..requests {
            let mut client = clients.pop().unwrap();
            let rx = rxs.pop().unwrap();
            let req = Request::builder()
                .method(Method::CONNECT)
                .uri(format!("{}", addr))
                .body(Empty::<Bytes>::new())
                .expect("request builder");

            let resp = client.try_send_request(req).await.expect("req1 send");
            assert_eq!(resp.status(), 200);
            let upgrade = netty::upgrade::on(resp).await.unwrap();
            tokio::task::spawn(async move {
                let _ = rx.await;
                drop(upgrade);
            });
        }
        drop(tx);
        drop(tx2);
        tokio::time::timeout(Duration::from_secs(1), rxx)
            .await
            .expect("drop with 1s")
            .expect("tx dropped without sending");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_keep_alive_detects_unresponsive_server() {
        let (client_io, server_io, _) = setup_duplex_test_server();

        // spawn a server that reads but doesn't write
        tokio::spawn(async move {
            let mut sock = server_io;
            let mut buf = [0u8; 1024];
            loop {
                let n = sock.read(&mut buf).await.expect("server read");
                if n == 0 {
                    // server closed, lets go!
                    break;
                }
            }
        });

        let io = TokioIo::new(client_io);
        let (_client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .timer(rt::TokioTimer::new())
            .options(
                Http2Options::builder()
                    .keep_alive_interval(Duration::from_secs(1))
                    .keep_alive_timeout(Duration::from_secs(1))
                    // enable while idle since we aren't sending requests
                    .keep_alive_while_idle(true)
                    .build(),
            )
            .handshake::<_, hyper::body::Incoming>(TokioIo::new(io))
            .await
            .expect("http handshake");

        conn.await.expect_err("conn should time out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_keep_alive_not_while_idle() {
        // This tests that not setting `http2_keep_alive_while_idle(true)`
        // will use the default behavior which will NOT detect the server
        // is unresponsive while no streams are active.

        let (client_io, server_io, _) = setup_duplex_test_server();

        // spawn a server that reads but doesn't write
        tokio::spawn(async move {
            drain_til_eof(server_io).await.expect("server read");
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .timer(rt::TokioTimer::new())
            .options(
                Http2Options::builder()
                    .keep_alive_interval(Duration::from_secs(1))
                    .keep_alive_timeout(Duration::from_secs(1))
                    .build(),
            )
            .handshake::<_, hyper::body::Incoming>(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::spawn(async move {
            conn.await.expect("client conn shouldn't error");
        });

        // sleep longer than keepalive would trigger
        TokioTimer.sleep(Duration::from_secs(4)).await;

        future::poll_fn(|ctx| client.poll_ready(ctx))
            .await
            .expect("client should be open");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_keep_alive_closes_open_streams() {
        let (client_io, server_io, _addr) = setup_duplex_test_server();

        // spawn a server that reads but doesn't write
        tokio::spawn(async move {
            drain_til_eof(server_io).await.expect("server read");
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .timer(rt::TokioTimer::new())
            .options(
                Http2Options::builder()
                    .keep_alive_interval(Duration::from_secs(1))
                    .keep_alive_timeout(Duration::from_secs(1))
                    .build(),
            )
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::spawn(async move {
            let err = conn.await.expect_err("client conn should timeout");
            assert!(err.is_timeout());
        });

        let req = http::Request::new(Empty::<Bytes>::new());
        let err = client
            .try_send_request(req)
            .await
            .expect_err("request should timeout")
            .into_error();
        assert!(err.is_timeout());

        let err = future::poll_fn(|ctx| client.poll_ready(ctx))
            .await
            .expect_err("client should be closed");
        assert!(
            err.is_closed(),
            "poll_ready error should be closed: {:?}",
            err
        );
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_keep_alive_with_responsive_server() {
        // Test that a responsive server works just when client keep
        // alive is enabled
        use hyper::service::service_fn;

        let (client_io, server_io, _addr) = setup_duplex_test_server();

        // Spawn an HTTP2 server that reads the whole body and responds
        tokio::spawn(async move {
            let sock = TokioIo::new(server_io);
            hyper::server::conn::http2::Builder::new(TokioExecutor)
                .timer(TokioTimer)
                .serve_connection(
                    sock,
                    service_fn(async |req| {
                        tokio::spawn(async move {
                            let _ = concat(req.into_body())
                                .await
                                .expect("server req body aggregate");
                        });
                        Ok::<_, hyper::Error>(http::Response::new(Empty::<Bytes>::new()))
                    }),
                )
                .await
                .expect("serve_connection");
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .timer(rt::TokioTimer::new())
            .options(
                Http2Options::builder()
                    .keep_alive_interval(Duration::from_secs(1))
                    .keep_alive_timeout(Duration::from_secs(1))
                    .build(),
            )
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::spawn(async move {
            conn.await.expect("client conn shouldn't error");
        });

        // Use a channel to keep request stream open
        let (_tx, recv) = mpsc::channel::<Result<Frame<Bytes>, Box<dyn Error + Send + Sync>>>(0);
        let req = http::Request::new(StreamBody::new(recv));

        let _resp = client.try_send_request(req).await.expect("send_request");

        // sleep longer than keepalive would trigger
        TokioTimer.sleep(Duration::from_secs(4)).await;

        future::poll_fn(|ctx| client.poll_ready(ctx))
            .await
            .expect("client should be open");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_saturates_oversized_options() {
        use hyper::service::service_fn;

        let (client_io, server_io, _addr) = setup_duplex_test_server();
        tokio::spawn(async move {
            hyper::server::conn::http2::Builder::new(TokioExecutor)
                .timer(TokioTimer)
                .serve_connection(
                    TokioIo::new(server_io),
                    service_fn(|_| async {
                        Ok::<_, hyper::Error>(http::Response::new(Empty::<Bytes>::new()))
                    }),
                )
                .await
                .expect("serve_connection");
        });

        let mut options = Http2Options::builder()
            .keep_alive_interval(Duration::MAX)
            .keep_alive_timeout(Duration::MAX)
            .keep_alive_while_idle(true)
            .build();
        options.max_send_buffer_size = usize::MAX;
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .timer(rt::TokioTimer::new())
            .options(options)
            .handshake(TokioIo::new(TokioIo::new(client_io)))
            .await
            .expect("http handshake");
        let conn = tokio::spawn(conn);

        let response = client
            .try_send_request(http::Request::new(Empty::<Bytes>::new()))
            .await
            .expect("send_request");
        assert_eq!(response.status(), http::StatusCode::OK);

        // The connection task must still be alive rather than have panicked on overflow.
        conn.abort();
        assert!(conn.await.unwrap_err().is_cancelled());
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_responds_before_consuming_request_body_no_trailers() {
        // Test that a early-response from server works correctly (request body wasn't fully
        // consumed). https://github.com/hyperium/hyper/issues/2872
        use hyper::service::service_fn;

        let _ = pretty_env_logger::try_init();

        let (listener, addr) = setup_tk_test_server().await;

        // Spawn an HTTP2 server that responds before reading the whole request body.
        // It's normal case to decline the request due to headers or size of the body.
        tokio::spawn(async move {
            let sock = TokioIo::new(listener.accept().await.unwrap().0);
            hyper::server::conn::http2::Builder::new(TokioExecutor)
                .timer(TokioTimer)
                .serve_connection(
                    sock,
                    service_fn(|_req| async move {
                        Ok::<_, hyper::Error>(Response::new(Full::new(Bytes::from(
                            "No bread for you!",
                        ))))
                    }),
                )
                .await
                .expect("serve_connection");
        });

        let io = tcp_connect(&addr).await.expect("tcp connect");
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .timer(rt::TokioTimer::new())
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::spawn(async move {
            conn.await.expect("client conn shouldn't error");
        });

        // Use a channel to keep request stream open
        let (_tx, recv) = mpsc::channel::<Result<Frame<Bytes>, Box<dyn Error + Send + Sync>>>(0);
        let req = Request::post("/a").body(StreamBody::new(recv)).unwrap();
        let resp = client.try_send_request(req).await.expect("send_request");
        assert!(resp.status().is_success());

        let (body, trailers) = crate::concat_with_trailers(resp.into_body()).await.unwrap();
        assert_eq!(body.as_ref(), b"No bread for you!");
        assert!(trailers.is_none());
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_responds_before_consuming_request_body_with_trailers() {
        // Test that a early-response from server works correctly (request body wasn't fully
        // consumed). https://github.com/hyperium/hyper/issues/2872
        use hyper::{
            body::{Body, Frame, SizeHint},
            header::{HeaderMap, HeaderValue},
            service::service_fn,
        };

        let _ = pretty_env_logger::try_init();

        let (listener, addr) = setup_tk_test_server().await;

        /// An `HttpBody` implementation whose `is_end_stream()` will
        /// return `true` after sending trailers.
        pub struct TrailersBody(Option<HeaderMap>);

        impl Body for TrailersBody {
            type Data = bytes::Bytes;

            type Error = hyper::Error;

            fn poll_frame(
                mut self: Pin<&mut Self>,
                _cx: &mut Context<'_>,
            ) -> Poll<Option<Result<Frame<Self::Data>, Self::Error>>> {
                if let Some(trailers) = self.0.take() {
                    Poll::Ready(Some(Ok(Frame::trailers(trailers))))
                } else {
                    Poll::Ready(None)
                }
            }

            fn is_end_stream(&self) -> bool {
                self.0.is_none()
            }

            fn size_hint(&self) -> SizeHint {
                SizeHint::with_exact(0)
            }
        }

        // Spawn an HTTP2 server that responds before reading the whole request body.
        // It's normal case to decline the request due to headers or size of the body.
        tokio::spawn(async move {
            let sock = TokioIo::new(listener.accept().await.unwrap().0);
            hyper::server::conn::http2::Builder::new(TokioExecutor)
                .timer(TokioTimer)
                .serve_connection(
                    sock,
                    service_fn(|_req| async move {
                        let mut trailers = HeaderMap::new();
                        trailers.insert("grpc", HeaderValue::from_static("0"));
                        let body = TrailersBody(Some(trailers));
                        Ok::<_, hyper::Error>(http::Response::new(body))
                    }),
                )
                .await
                .expect("serve_connection");
        });

        let io = tcp_connect(&addr).await.expect("tcp connect");
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .timer(rt::TokioTimer::new())
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::spawn(async move {
            conn.await.expect("client conn shouldn't error");
        });

        // Use a channel to keep request stream open
        let (_tx, recv) = mpsc::channel::<Result<Frame<Bytes>, Box<dyn Error + Send + Sync>>>(0);
        let req = Request::post("/a").body(StreamBody::new(recv)).unwrap();
        let resp = client.try_send_request(req).await.expect("send_request");
        assert!(resp.status().is_success());

        let (body, trailers) = crate::concat_with_trailers(resp.into_body()).await.unwrap();

        // No body:
        assert!(body.is_empty());

        // Have our `grpc` trailer:
        let trailers = trailers.expect("response has trailers");
        assert_eq!(trailers.len(), 1);
        assert_eq!(trailers.get("grpc").unwrap(), "0");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_max_local_error_reset_streams() {
        // Oversized response fields can be rejected with a local stream error:
        // https://www.rfc-editor.org/rfc/rfc9113.html#section-10.5.1
        tokio::time::timeout(Duration::from_secs(5), async {
            for limit in [Some(1), None] {
                let (client_io, server_io, _) = setup_duplex_test_server();
                let server = tokio::spawn(async move {
                    hyper::server::conn::http2::Builder::new(TokioExecutor)
                        .serve_connection(
                            TokioIo::new(server_io),
                            hyper::service::service_fn(
                                async |request: Request<hyper::body::Incoming>| {
                                    let mut response =
                                        Response::new(Full::new(Bytes::from_static(b"ok")));
                                    if request.uri().path() == "/large-headers" {
                                        response.headers_mut().insert(
                                            "x-large",
                                            http::HeaderValue::from_bytes(&[b'x'; 1024]).unwrap(),
                                        );
                                    }
                                    Ok::<_, std::convert::Infallible>(response)
                                },
                            ),
                        )
                        .await
                });
                let options = Http2Options::builder()
                    .max_header_list_size(512)
                    .max_local_error_reset_streams(Some(1))
                    .max_local_error_reset_streams(limit)
                    .build();
                let (mut client, connection) = conn::http2::Builder::new(rt::TokioExecutor::new())
                    .options(options)
                    .handshake::<_, Empty<Bytes>>(client_io)
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);

                // Exceed the underlying default of 1024 when disabled, so omitting
                // the explicit None while forwarding options cannot pass this test.
                let resets = if limit.is_some() { 2 } else { 1025 };
                for reset in 0..resets {
                    let request = Request::get("https://localhost/large-headers")
                        .body(Empty::<Bytes>::new())
                        .unwrap();
                    let error = client
                        .try_send_request(request)
                        .await
                        .unwrap_err()
                        .into_error();
                    let cause = error
                        .source()
                        .unwrap()
                        .downcast_ref::<::http2::Error>()
                        .unwrap();
                    let reason = if limit.is_some() && reset == 1 {
                        ::http2::Reason::ENHANCE_YOUR_CALM
                    } else {
                        ::http2::Reason::PROTOCOL_ERROR
                    };
                    assert_eq!(cause.reason(), Some(reason));
                    assert!(!cause.is_remote());
                }

                if limit.is_some() {
                    let error = server.await.unwrap().unwrap_err();
                    let cause = error.source().unwrap().downcast_ref::<h2::Error>().unwrap();
                    assert_eq!(cause.reason(), Some(h2::Reason::ENHANCE_YOUR_CALM));
                    assert!(cause.is_go_away());
                    assert!(cause.is_remote());
                } else {
                    let request = Request::get("https://localhost/ok")
                        .body(Empty::<Bytes>::new())
                        .unwrap();
                    let response = client.try_send_request(request).await.unwrap();
                    assert_eq!(response.status(), StatusCode::OK);
                    assert_eq!(concat(response.into_body()).await.unwrap(), "ok");
                    server.abort();
                }
                connection.abort();
            }
        })
        .await
        .expect("local reset limit test should complete");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_pending_open_request_resolved_on_conn_error() {
        const LAST: u32 = u32::MAX >> 1;
        // (first stream, shut down while the first request is in flight, second request served)
        let cases = [
            // Graceful shutdown refuses the parked request with GOAWAY.
            (1, true, false),
            // Taking the last stream id fails the re-check, yet the stream is valid.
            (LAST - 2, false, true),
        ];
        for (first, shutdown, served) in cases {
            let (client_io, server_io, _) = setup_duplex_test_server();
            let (shutdown_tx, shutdown_rx) = oneshot::channel::<()>();
            let (got, release) = (Arc::new(Notify::new()), Arc::new(Notify::new()));
            let handled = Arc::new(AtomicUsize::new(0));
            let server = tokio::spawn({
                let (got, release, handled) = (got.clone(), release.clone(), handled.clone());
                async move {
                    let service = hyper::service::service_fn(move |_request| {
                        let release = release.clone();
                        handled.fetch_add(1, Ordering::Relaxed);
                        got.notify_one();
                        async move {
                            if shutdown {
                                release.notified().await;
                            }
                            Ok::<_, std::convert::Infallible>(Response::new(Empty::<Bytes>::new()))
                        }
                    });
                    let mut conn = hyper::server::conn::http2::Builder::new(TokioExecutor)
                        .max_concurrent_streams(1)
                        .serve_connection(TokioIo::new(server_io), service);
                    tokio::select! {
                        _ = &mut conn => {}
                        Ok(()) = shutdown_rx => {
                            Pin::new(&mut conn).graceful_shutdown();
                            let _ = conn.await;
                        }
                    }
                }
            });

            let options = Http2Options::builder()
                .initial_max_send_streams(1)
                .initial_stream_id(first)
                .build();
            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .options(options)
                .handshake(client_io)
                .await
                .unwrap();
            let req = || {
                Request::get("http://localhost/")
                    .body(Empty::<Bytes>::new())
                    .unwrap()
            };

            // Queue both before dispatch runs, so the second parks as pending open.
            let res1 = client.try_send_request(req());
            let res2 = client.try_send_request(req());
            tokio::spawn(conn);

            if shutdown {
                got.notified().await;
                shutdown_tx.send(()).unwrap();
                release.notify_one();
            }
            assert_eq!(res1.await.unwrap().status(), StatusCode::OK);
            match res2.await {
                Ok(res) if served => assert_eq!(res.status(), StatusCode::OK),
                Err(err) if !served => {
                    let err = err.into_error();
                    let cause = err
                        .source()
                        .and_then(|cause| cause.downcast_ref::<::http2::Error>())
                        .unwrap_or_else(|| panic!("expected an h2 cause, got {err:?}"));
                    assert!(cause.is_go_away() && cause.is_remote());
                }
                res => panic!("unexpected second response: {res:?}"),
            }

            drop(client);
            server.await.unwrap();
            assert_eq!(handled.load(Ordering::Relaxed), if served { 2 } else { 1 });
        }
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_pending_open_request_served_while_draining() {
        fn frame(kind: u8, flags: u8, stream: u32, payload: &[u8]) -> Vec<u8> {
            let len = (payload.len() as u32).to_be_bytes();
            let mut frame = vec![len[1], len[2], len[3], kind, flags];
            frame.extend_from_slice(&stream.to_be_bytes());
            frame.extend_from_slice(payload);
            frame
        }

        // `:status: 200` (HPACK static index 8) with END_STREAM | END_HEADERS.
        fn ok(stream: u32) -> Vec<u8> {
            frame(1, 0x5, stream, &[0x88])
        }

        // Hyper's graceful shutdown follows GOAWAY(MAX) with a final GOAWAY one
        // PING later, so a raw peer stands in for a draining proxy that keeps
        // serving streams opened after GOAWAY(MAX).
        let (client_io, server_io, _) = setup_duplex_test_server();
        let server = tokio::spawn(async move {
            let (mut rd, mut wr) = tokio::io::split(server_io);
            let mut preface = [0; 24];
            rd.read_exact(&mut preface).await.unwrap();
            // SETTINGS_MAX_CONCURRENT_STREAMS = 1
            wr.write_all(&frame(4, 0, 0, &[0, 3, 0, 0, 0, 1]))
                .await
                .unwrap();

            let (mut opened, mut reset) = (Vec::new(), false);
            let mut head = [0; 9];
            while rd.read_exact(&mut head).await.is_ok() {
                let len = u32::from_be_bytes([0, head[0], head[1], head[2]]) as usize;
                let stream = u32::from_be_bytes([head[5], head[6], head[7], head[8]]);
                let mut payload = vec![0; len];
                rd.read_exact(&mut payload).await.unwrap();
                let out = match (head[3], head[4] & 1) {
                    (4, 0) => frame(4, 1, 0, &[]),
                    (6, 0) => frame(6, 1, 0, &payload),
                    (1, _) => {
                        opened.push(stream);
                        let mut out = ok(stream);
                        if stream == 1 {
                            // GOAWAY(MAX, NO_ERROR)
                            out.extend(frame(7, 0, 0, &[0x7f, 0xff, 0xff, 0xff, 0, 0, 0, 0]));
                        }
                        out
                    }
                    (3, _) => {
                        reset = true;
                        continue;
                    }
                    _ => continue,
                };
                wr.write_all(&out).await.unwrap();
            }
            (opened, reset)
        });

        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .options(Http2Options::builder().initial_max_send_streams(1).build())
            .handshake(client_io)
            .await
            .unwrap();
        let req = || {
            Request::get("http://localhost/")
                .body(Empty::<Bytes>::new())
                .unwrap()
        };

        // Queue both before dispatch runs, so the second parks as pending open.
        let res1 = client.try_send_request(req());
        let res2 = client.try_send_request(req());
        tokio::spawn(conn);

        assert_eq!(res1.await.unwrap().status(), StatusCode::OK);
        assert_eq!(res2.await.unwrap().status(), StatusCode::OK);

        drop(client);
        let (opened, reset) = server.await.unwrap();
        assert_eq!(opened, [1, 3]);
        assert!(!reset, "pending-open stream was reset");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn h2_response_body_reset_without_end_stream() {
        use futures_util::{StreamExt, stream};

        tokio::time::timeout(Duration::from_secs(5), async {
            for content_length in [None, Some("10"), Some("3")] {
                let (client_io, server_io, _) = setup_duplex_test_server();
                let reset = Arc::new(Notify::new());
                let service = hyper::service::service_fn({
                    let reset = reset.clone();
                    move |_req| {
                        let mut response = Response::builder();
                        if let Some(length) = content_length {
                            response = response.header("content-length", length);
                        }
                        let reset = reset.clone();
                        let data = Frame::data(Bytes::from_static(b"abc"));
                        let frames = stream::iter([Ok(data)]).chain(stream::once(async move {
                            reset.notified().await;
                            Err(h2::Error::from(h2::Reason::NO_ERROR))
                        }));
                        let response = response.body(StreamBody::new(frames)).unwrap();
                        future::ok::<_, std::convert::Infallible>(response)
                    }
                });
                let server = tokio::spawn(
                    hyper::server::conn::http2::Builder::new(TokioExecutor)
                        .serve_connection(TokioIo::new(server_io), service),
                );
                let (mut client, connection) = conn::http2::Builder::new(rt::TokioExecutor::new())
                    .handshake(client_io)
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);
                let request = Request::get("https://localhost/")
                    .body(Empty::<Bytes>::new())
                    .unwrap();
                let mut body = client.try_send_request(request).await.unwrap().into_body();
                // Read the DATA before sending the reset so it reaches the body.
                assert_eq!(
                    body.frame().await.unwrap().unwrap().into_data().unwrap(),
                    "abc"
                );
                reset.notify_one();

                let err = match body.collect().await {
                    Err(err) => err,
                    Ok(_) => panic!("reset ended the response body cleanly with Content-Length {content_length:?}"),
                };
                let source = err.source().unwrap();
                assert_eq!(
                    source.downcast_ref::<::http2::Error>().unwrap().reason(),
                    Some(::http2::Reason::NO_ERROR)
                );
                drop(client);
                connection.await.unwrap().unwrap();
                server.await.unwrap().unwrap();
            }
        })
        .await
        .expect("response body reset test timed out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_head_response_size_hint() {
        use http_body_util::Either;

        tokio::time::timeout(Duration::from_secs(5), async {
            for (method, end_stream, trailers, content_length) in [
                (Method::HEAD, true, false, Some("5")),
                (Method::HEAD, false, false, Some("5")),
                (Method::HEAD, false, true, Some("5")),
                (Method::HEAD, false, false, None),
                (Method::GET, false, false, Some("5")),
            ] {
                let (client_io, server_io, _) = setup_duplex_test_server();
                let finish = Arc::new(Notify::new());
                let expected_body = if method == Method::HEAD {
                    Bytes::new()
                } else {
                    Bytes::from_static(b"hello")
                };
                let response_body = expected_body.clone();
                let expected_method = method.clone();
                let service = hyper::service::service_fn({
                    let finish = finish.clone();
                    move |req: Request<hyper::body::Incoming>| {
                        assert_eq!(req.method(), &expected_method);
                        let mut response = Response::builder();
                        if let Some(value) = content_length {
                            response = response.header("content-length", value);
                        }
                        let body = if end_stream {
                            Either::Left(Empty::new())
                        } else {
                            let finish = finish.clone();
                            let data = response_body.clone();
                            Either::Right(StreamBody::new(futures_util::stream::once(async move {
                                finish.notified().await;
                                let frame = if trailers {
                                    let mut headers = HeaderMap::new();
                                    headers.insert("x-finished", "yes".parse().unwrap());
                                    Frame::trailers(headers)
                                } else {
                                    Frame::data(data)
                                };
                                Ok::<_, std::convert::Infallible>(frame)
                            })))
                        };
                        future::ok::<_, std::convert::Infallible>(response.body(body).unwrap())
                    }
                });
                let server = tokio::spawn(
                    hyper::server::conn::http2::Builder::new(TokioExecutor)
                        .serve_connection(TokioIo::new(server_io), service),
                );

                let (mut client, connection) = conn::http2::Builder::new(rt::TokioExecutor::new())
                    .handshake(client_io)
                    .await
                    .unwrap();
                let connection = tokio::spawn(connection);
                let request = Request::builder()
                    .method(method)
                    .uri("https://localhost/")
                    .body(Empty::<Bytes>::new())
                    .unwrap();
                let response = client.try_send_request(request).await.unwrap();
                assert_eq!(response.status(), StatusCode::OK);
                assert_eq!(
                    response
                        .headers()
                        .get("content-length")
                        .map(|value| value.to_str().unwrap()),
                    content_length,
                );
                let mut body = response.into_body();
                assert_eq!(body.size_hint().exact(), Some(expected_body.len() as u64));
                assert_eq!(body.is_end_stream(), end_stream);

                finish.notify_one();
                let collected = (&mut body).collect().await.unwrap();
                if trailers {
                    assert_eq!(collected.trailers().unwrap()["x-finished"], "yes");
                } else {
                    assert!(collected.trailers().is_none());
                }
                assert_eq!(collected.to_bytes(), expected_body);
                assert_eq!(body.size_hint().exact(), Some(0));
                assert!(body.is_end_stream());
                drop(body);

                drop(client);
                connection.await.unwrap().unwrap();
                server.await.unwrap().unwrap();
            }
        })
        .await
        .expect("response bodies should complete");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn h2_connect() {
        let (client_io, server_io, _) = setup_duplex_test_server();

        // Spawn an HTTP2 server that asks for bread and responds with baguette.
        tokio::spawn(async move {
            let sock = server_io;
            let mut h2 = h2::server::handshake(sock).await.unwrap();

            let (req, mut respond) = h2.accept().await.unwrap().unwrap();
            tokio::spawn(async move {
                poll_fn(|cx| h2.poll_closed(cx)).await.unwrap();
            });
            assert_eq!(req.method(), Method::CONNECT);

            let mut body = req.into_body();

            let mut send_stream = respond.send_response(Response::new(()), false).unwrap();

            send_stream.send_data("Bread?".into(), true).unwrap();

            let bytes = body.data().await.unwrap().unwrap();
            assert_eq!(&bytes[..], b"Baguette!");
            let _ = body.flow_control().release_capacity(bytes.len());

            assert!(body.data().await.is_none());
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::spawn(async move {
            conn.await.expect("client conn shouldn't error");
        });

        let req = Request::connect("localhost")
            .body(Empty::<Bytes>::new())
            .unwrap();
        let res = client.try_send_request(req).await.expect("send_request");
        assert_eq!(res.status(), StatusCode::OK);

        let mut upgraded = netty::upgrade::on(res).await.unwrap();

        let mut vec = vec![];
        upgraded.read_to_end(&mut vec).await.unwrap();
        assert_eq!(s(&vec), "Bread?");

        upgraded.write_all(b"Baguette!").await.unwrap();

        upgraded.shutdown().await.unwrap();
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn h2_connect_rejected() {
        let (client_io, server_io, _) = setup_duplex_test_server();
        let (done_tx, done_rx) = oneshot::channel();

        let server = tokio::spawn(async move {
            let sock = server_io;
            let mut h2 = h2::server::handshake(sock).await.unwrap();

            let (req, mut respond) = h2.accept().await.unwrap().unwrap();
            tokio::spawn(async move {
                poll_fn(|cx| h2.poll_closed(cx)).await.unwrap();
            });
            assert_eq!(req.method(), Method::CONNECT);
            let mut req_body = req.into_body();

            let res = Response::builder().status(400).body(()).unwrap();
            let mut send_stream = respond.send_response(res, false).unwrap();
            send_stream
                .send_data("No bread for you!".into(), true)
                .unwrap();
            // The refused request ends cleanly instead of being reset once the
            // client drops the body.
            while let Some(chunk) = req_body.data().await {
                assert!(chunk.expect("request body").is_empty());
            }
            done_rx.await.unwrap();
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .handshake::<_, Empty<Bytes>>(TokioIo::new(io))
            .await
            .expect("http handshake");

        tokio::spawn(async move {
            conn.await.expect("client conn shouldn't error");
        });

        let req = Request::connect("localhost").body(Empty::new()).unwrap();
        let res = client.try_send_request(req).await.expect("send_request");
        assert_eq!(res.status(), StatusCode::BAD_REQUEST);
        assert!(res.extensions().get::<OnUpgrade>().is_none());

        let mut body = String::new();
        concat(res.into_body())
            .await
            .unwrap()
            .reader()
            .read_to_string(&mut body)
            .unwrap();
        assert_eq!(body, "No bread for you!");

        let _ = done_tx.send(());
        tokio::time::timeout(Duration::from_secs(5), server)
            .await
            .expect("server timed out")
            .expect("server");
    }

    #[tokio::test]
    async fn test_body_panics() {
        let (client_io, server_io, _) = setup_duplex_test_server();

        // spawn a server that reads but doesn't write
        tokio::spawn(async move {
            let sock = server_io;
            drain_til_eof(sock).await.expect("server read");
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http1::Builder::default()
            .handshake(TokioIo::new(io))
            .await
            .expect("handshake");

        tokio::spawn(async move {
            conn.await.expect("client conn shouldn't error");
        });

        let req = Request::post("/a")
            .body(http_body_util::BodyExt::map_frame::<_, bytes::Bytes>(
                http_body_util::Full::<bytes::Bytes>::from("baguette"),
                |_| panic!("oopsie"),
            ))
            .unwrap();

        let error = client.try_send_request(req).await.unwrap_err().into_error();

        assert!(error.is_user());
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_preface_ping() {
        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io, _) = setup_duplex_test_server();

            let server = tokio::spawn(async move {
                let (mut rd, mut wr) = tokio::io::split(server_io);
                accept_h2_preface(&mut rd, &mut wr).await;

                // Skip the client's connection setup until the request.
                while read_frame(&mut rd).await.0 != FRAME_HEADERS {}
                let (kind, flags, _, payload) = read_frame(&mut rd).await;
                assert_eq!((kind, flags), (FRAME_PING, 0));
                assert_eq!(payload, 1u64.to_be_bytes());

                // `:status: 200` from the HPACK static table, ending the stream.
                write_frame(&mut wr, FRAME_HEADERS, 0x5, 1, &[0x88]).await;

                // Without an ACK or further reads, the timer closes the connection.
                let (kind, _, _, payload) = read_frame(&mut rd).await;
                assert_eq!(kind, FRAME_GOAWAY);
                assert_eq!(payload, b"\0\0\0\0\0\0\0\x01Failed ping.");
            });

            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .timer(rt::TokioTimer::new())
                .options(
                    Http2Options::builder()
                        .preface_ping(Duration::from_millis(100))
                        .preface_ping_timeout(Duration::from_millis(200))
                        .build(),
                )
                .handshake(TokioIo::new(TokioIo::new(client_io)))
                .await
                .expect("http handshake");
            tokio::spawn(conn);

            // Stay read-idle past the threshold before the request.
            tokio::time::sleep(Duration::from_millis(300)).await;
            let res = client
                .try_send_request(http::Request::new(Empty::<Bytes>::new()))
                .await
                .expect("request");
            assert_eq!(res.status(), StatusCode::OK);
            server.await.expect("server");
        })
        .await
        .expect("test timed out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_keep_alive_timeout_releases_parked_connect() {
        tokio::time::timeout(Duration::from_secs(5), async {
            // The server reads, but sends no SETTINGS and answers no PING.
            let (client_io, server_io, _) = setup_duplex_test_server();
            tokio::spawn(drain_til_eof(server_io));

            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .timer(rt::TokioTimer::new())
                .options(
                    Http2Options::builder()
                        .keep_alive_interval(Duration::from_millis(100))
                        .keep_alive_timeout(Duration::from_millis(100))
                        .build(),
                )
                .handshake(TokioIo::new(TokioIo::new(client_io)))
                .await
                .expect("http handshake");
            tokio::spawn(conn);

            // Extended CONNECT waits for the server's SETTINGS, which keeps the
            // connection busy, so the timeout returns it unsent, canceled by the
            // timeout.
            let mut request = Request::connect("https://localhost:443/chat")
                .body(Empty::<Bytes>::new())
                .unwrap();
            request
                .extensions_mut()
                .insert(::http2::ext::Protocol::from_static("websocket"));
            let mut err = client
                .try_send_request(request)
                .await
                .expect_err("parked request");
            assert!(err.error().is_canceled(), "{:?}", err.error());
            assert!(err.error().is_timeout(), "{:?}", err.error());
            assert!(err.take_message().is_some());
        })
        .await
        .expect("test timed out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_keep_alive_while_body_outlives_handles() {
        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io, _) = setup_duplex_test_server();

            tokio::spawn(async move {
                let (mut rd, mut wr) = tokio::io::split(server_io);
                accept_h2_preface(&mut rd, &mut wr).await;
                while read_frame(&mut rd).await.0 != FRAME_HEADERS {}
                // Response HEADERS without END_STREAM, then no PING answers.
                write_frame(&mut wr, FRAME_HEADERS, 0x4, 1, &[0x88]).await;
                drain_til_eof(rd).await.expect("server read");
            });

            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .timer(rt::TokioTimer::new())
                .options(
                    Http2Options::builder()
                        .keep_alive_interval(Duration::from_millis(100))
                        .keep_alive_timeout(Duration::from_millis(100))
                        .build(),
                )
                .handshake(TokioIo::new(TokioIo::new(client_io)))
                .await
                .expect("http handshake");
            tokio::spawn(conn);

            let res = client
                .try_send_request(http::Request::new(Empty::<Bytes>::new()))
                .await
                .expect("response");
            // The open body alone keeps the connection busy.
            drop(client);
            let err = res
                .into_body()
                .frame()
                .await
                .expect("body error")
                .expect_err("keep-alive timeout");
            assert!(err.is_timeout(), "{:?}", err);
        })
        .await
        .expect("test timed out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_keep_alive_rearms_after_idle() {
        /// Panics if a sleep is polled after it completed, as some timers do.
        struct StrictTimer;

        struct StrictSleep {
            inner: Pin<Box<dyn netty::rt::Sleep>>,
            done: bool,
        }

        impl netty::rt::Timer for StrictTimer {
            fn sleep(&self, duration: Duration) -> Pin<Box<dyn netty::rt::Sleep>> {
                self.sleep_until(self.now() + duration)
            }

            fn sleep_until(&self, deadline: std::time::Instant) -> Pin<Box<dyn netty::rt::Sleep>> {
                let inner = rt::TokioTimer::new().sleep_until(deadline);
                Box::pin(StrictSleep { inner, done: false })
            }
        }

        impl Future for StrictSleep {
            type Output = ();

            fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<()> {
                assert!(!self.done, "sleep polled after it completed");
                futures_util::ready!(self.inner.as_mut().poll(cx));
                self.done = true;
                Poll::Ready(())
            }
        }

        impl netty::rt::Sleep for StrictSleep {
            fn reset(mut self: Pin<&mut Self>, deadline: std::time::Instant) {
                self.inner.as_mut().reset(deadline);
                self.done = false;
            }
        }

        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io, _) = setup_duplex_test_server();

            let server = tokio::spawn(async move {
                let (mut rd, mut wr) = tokio::io::split(server_io);
                accept_h2_preface(&mut rd, &mut wr).await;

                // Stay silent past the interval, then end the response before
                // the PING ACK, so keep-alive is rescheduled on an idle
                // connection. The PING may come before or after the HEADERS.
                let (mut headers, mut ping) = (false, None);
                while !headers || ping.is_none() {
                    match read_frame(&mut rd).await {
                        (FRAME_HEADERS, ..) => headers = true,
                        (FRAME_PING, 0, _, payload) => ping = Some(payload),
                        _ => {}
                    }
                }
                let ping = ping.unwrap();
                write_frame(&mut wr, FRAME_HEADERS, 0x5, 1, &[0x88]).await;
                write_frame(&mut wr, FRAME_PING, 0x1, 0, &ping).await;

                // Idle past the interval, the next request is followed by a PING.
                let (mut headers, mut ping) = (false, false);
                while !(headers && ping) {
                    match read_frame(&mut rd).await {
                        (FRAME_HEADERS, ..) => headers = true,
                        (FRAME_PING, 0, ..) => ping = true,
                        _ => {}
                    }
                }
                write_frame(&mut wr, FRAME_HEADERS, 0x5, 3, &[0x88]).await;
            });

            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .timer(StrictTimer)
                .options(
                    Http2Options::builder()
                        .keep_alive_interval(Duration::from_millis(100))
                        .keep_alive_timeout(Duration::from_secs(1))
                        .build(),
                )
                .handshake(TokioIo::new(TokioIo::new(client_io)))
                .await
                .expect("http handshake");
            tokio::spawn(conn);

            let res = client
                .try_send_request(http::Request::new(Empty::<Bytes>::new()))
                .await
                .expect("first request");
            assert_eq!(res.status(), StatusCode::OK);

            // The rescheduled sleep fires while idle, and the next request
            // arms keep-alive again, which the server checks.
            tokio::time::sleep(Duration::from_millis(300)).await;
            let res = client
                .try_send_request(http::Request::new(Empty::<Bytes>::new()))
                .await
                .expect("second request");
            assert_eq!(res.status(), StatusCode::OK);
            server.await.expect("server");
        })
        .await
        .expect("test timed out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_initial_stream_window_size_sends_window_update() {
        use tokio::io::{AsyncRead, ReadBuf, ReadHalf};

        const ADVERTISED_WINDOW: u32 = 131_072;
        const STREAM_WINDOW: u32 = 12 * 1024 * 1024;
        // The response needs more capacity than SETTINGS_INITIAL_WINDOW_SIZE grants.
        static RESPONSE_BODY: [u8; ADVERTISED_WINDOW as usize + 1] =
            [0; ADVERTISED_WINDOW as usize + 1];

        struct RecordingRead<'a> {
            io: ReadHalf<DuplexStream>,
            received: &'a mut Vec<u8>,
        }

        impl AsyncRead for RecordingRead<'_> {
            fn poll_read(
                mut self: Pin<&mut Self>,
                cx: &mut Context<'_>,
                buf: &mut ReadBuf<'_>,
            ) -> Poll<io::Result<()>> {
                let filled = buf.filled().len();
                std::task::ready!(Pin::new(&mut self.io).poll_read(cx, buf))?;
                self.received.extend_from_slice(&buf.filled()[filled..]);
                Poll::Ready(Ok(()))
            }
        }

        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io, _) = setup_duplex_test_server();

            let server = tokio::spawn(async move {
                let (read, write) = tokio::io::split(server_io);
                let mut received = Vec::new();
                let read = RecordingRead {
                    io: read,
                    received: &mut received,
                };
                let io = TokioIo::new(tokio::io::join(read, write));
                hyper::server::conn::http2::Builder::new(TokioExecutor)
                    .serve_connection(
                        io,
                        hyper::service::service_fn(async |_| {
                            Ok::<_, std::convert::Infallible>(Response::new(Full::new(
                                Bytes::from_static(&RESPONSE_BODY),
                            )))
                        }),
                    )
                    .await
                    .expect("Hyper connection");
                received
            });

            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .options(
                    Http2Options::builder()
                        .initial_window_size(ADVERTISED_WINDOW)
                        .initial_stream_window_size(STREAM_WINDOW)
                        .build(),
                )
                .handshake(client_io)
                .await
                .expect("http handshake");
            let connection = tokio::spawn(conn);

            let request = Request::get("https://localhost/")
                .body(Empty::<Bytes>::new())
                .unwrap();
            let response = client.try_send_request(request).await.expect("request");
            assert_eq!(response.status(), StatusCode::OK);
            let body = response.into_body().collect().await.expect("response body");
            assert_eq!(body.aggregate().remaining(), RESPONSE_BODY.len());
            drop(client);
            connection.await.expect("client task").expect("connection");

            let received = server.await.expect("server task");
            let mut frames = received
                .strip_prefix(b"PRI * HTTP/2.0\r\n\r\nSM\r\n\r\n")
                .expect("client preface");
            let (kind, flags, stream, settings) = read_frame(&mut frames).await;
            assert_eq!((kind, flags, stream), (FRAME_SETTINGS, 0, 0));
            let initial_window = settings
                .chunks_exact(6)
                .find(|setting| setting[..2] == [0, 4])
                .expect("SETTINGS_INITIAL_WINDOW_SIZE");
            assert_eq!(initial_window[2..], ADVERTISED_WINDOW.to_be_bytes());

            loop {
                let (kind, flags, stream, _) = read_frame(&mut frames).await;
                if kind == FRAME_HEADERS {
                    assert_eq!(stream, 1);
                    assert_eq!(flags & 0x4, 0x4, "END_HEADERS");
                    break;
                }
                assert!(
                    kind != FRAME_WINDOW_UPDATE || stream == 0,
                    "stream WINDOW_UPDATE before request HEADERS"
                );
            }
            let (kind, flags, stream, payload) = read_frame(&mut frames).await;
            assert_eq!((kind, flags, stream), (FRAME_WINDOW_UPDATE, 0, 1));
            assert_eq!(payload, (STREAM_WINDOW - ADVERTISED_WINDOW).to_be_bytes());

            // The response beyond the advertised window must use the initial update.
            while !frames.is_empty() {
                let (kind, _, stream, _) = read_frame(&mut frames).await;
                assert!(
                    kind != FRAME_WINDOW_UPDATE || stream == 0,
                    "unexpected extra stream WINDOW_UPDATE"
                );
            }
        })
        .await
        .expect("test timed out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_adaptive_window_waits_for_settings_ack() {
        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io, _) = setup_duplex_test_server();
            let (read_tx, read_rx) = oneshot::channel();

            let server = tokio::spawn(async move {
                let (mut rd, mut wr) = tokio::io::split(server_io);
                let mut preface = [0; 24];
                rd.read_exact(&mut preface).await.expect("client preface");
                // The client SETTINGS stay unacknowledged.
                write_frame(&mut wr, FRAME_SETTINGS, 0, 0, &[]).await;
                while read_frame(&mut rd).await.0 != FRAME_HEADERS {}
                write_frame(&mut wr, FRAME_HEADERS, 0x4, 1, &[0x88]).await;

                // The first DATA read sends a BDP PING. Fill the 65,535-byte
                // stream window and ACK the PING once it is read, which doubles
                // the window.
                write_frame(&mut wr, FRAME_DATA, 0, 1, &[0; 16_384]).await;
                let ping = loop {
                    if let (FRAME_PING, 0, _, payload) = read_frame(&mut rd).await {
                        break payload;
                    }
                };
                for len in [16_384, 16_384, 16_383] {
                    write_frame(&mut wr, FRAME_DATA, 0, 1, &vec![0; len]).await;
                }
                read_rx.await.expect("body read");
                write_frame(&mut wr, FRAME_PING, 0x1, 0, &ping).await;

                // The connection window grows to 131,070 at once, while the
                // stream window waits for the SETTINGS ACK instead of failing
                // the connection.
                let mut released = 0;
                while released < 131_070 {
                    if let (FRAME_WINDOW_UPDATE, _, 0, payload) = read_frame(&mut rd).await {
                        released += u32::from_be_bytes(payload[..4].try_into().unwrap());
                    }
                }
                write_frame(&mut wr, FRAME_SETTINGS, 0x1, 0, &[]).await;
                let settings = loop {
                    if let (FRAME_SETTINGS, 0, _, payload) = read_frame(&mut rd).await {
                        break payload;
                    }
                };
                // SETTINGS_INITIAL_WINDOW_SIZE of 131,070.
                assert_eq!(settings, [0, 4, 0, 1, 0xff, 0xfe]);
                write_frame(&mut wr, FRAME_DATA, 0x1, 1, &[]).await;
            });

            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .options(Http2Options::builder().adaptive_window(true).build())
                .handshake(TokioIo::new(TokioIo::new(client_io)))
                .await
                .expect("http handshake");
            tokio::spawn(conn);

            let res = client
                .try_send_request(http::Request::new(Empty::<Bytes>::new()))
                .await
                .expect("request");
            let mut body = res.into_body();
            let mut read = 0;
            while read < 65_535 {
                let frame = body.frame().await.expect("data").expect("frame");
                read += frame.data_ref().map_or_default(Bytes::len);
            }
            read_tx.send(()).expect("server");
            let rest = body.collect().await.expect("body");
            assert!(rest.to_bytes().is_empty());
            server.await.expect("server");
        })
        .await
        .expect("test timed out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_headers_priority() {
        use netty::http2::{HeadersDependency, HeadersPriority, StreamId};

        tokio::time::timeout(Duration::from_secs(5), async {
            // A parent missing from the declared PRIORITY frames fails the handshake. Stream 2
            // is server-initiated, so it can never be a request's own stream.
            let (client_io, _server_io, _) = setup_duplex_test_server();
            let parent = HeadersDependency::Declared(StreamId::from(2));
            let undeclared = HeadersPriority::new(parent, 0, false);
            let handshake = conn::http2::Builder::new(rt::TokioExecutor::new())
                .options(Http2Options::builder().headers_priority(undeclared).build())
                .handshake::<_, Empty<Bytes>>(TokioIo::new(TokioIo::new(client_io)))
                .await;
            assert!(handshake.is_err(), "undeclared parent");

            let (client_io, server_io, _) = setup_duplex_test_server();
            let server = tokio::spawn(async move {
                let (mut rd, mut wr) = tokio::io::split(server_io);
                accept_h2_preface(&mut rd, &mut wr).await;

                let (flags, payload) = loop {
                    let (kind, flags, _, payload) = read_frame(&mut rd).await;
                    if kind == FRAME_HEADERS {
                        break (flags, payload);
                    }
                };
                // PRIORITY flag, then an exclusive dependency on stream 0 and the weight.
                assert_eq!(flags & 0x20, 0x20);
                assert_eq!(payload[..5], [0x80, 0, 0, 0, 219]);

                // `:status: 200` from the HPACK static table, ending the stream.
                write_frame(&mut wr, FRAME_HEADERS, 0x5, 1, &[0x88]).await;
            });

            let root = HeadersPriority::new(HeadersDependency::Root, 219, true);
            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .options(Http2Options::builder().headers_priority(root).build())
                .handshake(TokioIo::new(TokioIo::new(client_io)))
                .await
                .expect("http handshake");
            tokio::spawn(conn);

            let res = client
                .try_send_request(http::Request::new(Empty::<Bytes>::new()))
                .await
                .expect("request");
            assert_eq!(res.status(), StatusCode::OK);
            server.await.expect("server");
        })
        .await
        .expect("test timed out");
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn http2_keep_alive_counts_any_read() {
        tokio::time::timeout(Duration::from_secs(10), async {
            // Keep-alive without a timer fails the handshake, also when the
            // timer given is an empty `Time`.
            for empty in [false, true] {
                let (client_io, _server_io, _) = setup_duplex_test_server();
                let mut builder = conn::http2::Builder::new(rt::TokioExecutor::new());
                if empty {
                    builder = builder.timer(netty::rt::Time::Empty);
                }
                let handshake = builder
                    .options(
                        Http2Options::builder()
                            .keep_alive_interval(Duration::from_millis(500))
                            .build(),
                    )
                    .handshake::<_, Empty<Bytes>>(TokioIo::new(TokioIo::new(client_io)))
                    .await;
                let err = handshake.err().expect("keep-alive without a timer");
                assert!(err.is_user(), "{err:?}");
            }

            let (client_io, server_io, _) = setup_duplex_test_server();

            let server = tokio::spawn(async move {
                let (mut rd, mut wr) = tokio::io::split(server_io);
                accept_h2_preface(&mut rd, &mut wr).await;

                // Answer with `:status: 200` and keep the response body open.
                while read_frame(&mut rd).await.0 != FRAME_HEADERS {}
                write_frame(&mut wr, FRAME_HEADERS, 0x4, 1, &[0x88]).await;

                // Server PINGs keep the client reading for longer than its
                // interval, so its keep-alive PING only follows the ACKs of all
                // of them. The second time, they keep that PING alive past its
                // timeout, and a late ACK still answers it; a write failing
                // here means the client closed.
                for late_ack in [false, true] {
                    for _ in 0..10 {
                        write_frame(&mut wr, FRAME_PING, 0, 0, &[9; 8]).await;
                        tokio::time::sleep(Duration::from_millis(100)).await;
                    }
                    if late_ack {
                        write_frame(&mut wr, FRAME_PING, 0x1, 0, &[0; 8]).await;
                    }
                    let mut acks = 0;
                    let payload = loop {
                        match read_frame(&mut rd).await {
                            (FRAME_PING, 0x1, _, _) => acks += 1,
                            (FRAME_PING, 0, _, payload) => break payload,
                            _ => {}
                        }
                    };
                    assert_eq!(acks, 10);
                    assert_eq!(payload, [0; 8]);
                }

                // Then, with no ACK or other reads, the client closes with
                // GOAWAY(0, INTERNAL_ERROR).
                let (kind, _, _, payload) = read_frame(&mut rd).await;
                assert_eq!(kind, FRAME_GOAWAY);
                assert_eq!(payload, [0, 0, 0, 0, 0, 0, 0, 2]);
            });

            let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .timer(rt::TokioTimer::new())
                .options(
                    Http2Options::builder()
                        .keep_alive_interval(Duration::from_millis(500))
                        .keep_alive_timeout(Duration::from_millis(500))
                        .ping_payload([0; 8])
                        .build(),
                )
                .handshake(TokioIo::new(TokioIo::new(client_io)))
                .await
                .expect("http handshake");
            let conn = tokio::spawn(conn);

            let res = client
                .try_send_request(http::Request::new(Empty::<Bytes>::new()))
                .await
                .expect("request");
            assert_eq!(res.status(), StatusCode::OK);

            // The open body reports the keep-alive timeout.
            let err = res
                .into_body()
                .frame()
                .await
                .expect("body frame")
                .expect_err("body should time out");
            assert!(err.is_timeout(), "{err:?}");

            let err = conn
                .await
                .expect("conn task")
                .expect_err("conn should time out");
            assert!(err.is_timeout(), "{err:?}");
            server.await.expect("server");
        })
        .await
        .expect("test timed out");
    }

    #[cfg(feature = "http2")]
    const FRAME_DATA: u8 = 0x0;
    #[cfg(feature = "http2")]
    const FRAME_HEADERS: u8 = 0x1;
    #[cfg(feature = "http2")]
    const FRAME_SETTINGS: u8 = 0x4;
    #[cfg(feature = "http2")]
    const FRAME_PING: u8 = 0x6;
    #[cfg(feature = "http2")]
    const FRAME_GOAWAY: u8 = 0x7;
    #[cfg(feature = "http2")]
    const FRAME_WINDOW_UPDATE: u8 = 0x8;

    #[cfg(feature = "http2")]
    /// Reads the client preface and acknowledges the client SETTINGS.
    async fn accept_h2_preface<R, W>(rd: &mut R, wr: &mut W)
    where
        R: tokio::io::AsyncRead + Unpin,
        W: tokio::io::AsyncWrite + Unpin,
    {
        let mut preface = [0; 24];
        rd.read_exact(&mut preface).await.expect("client preface");
        write_frame(wr, FRAME_SETTINGS, 0, 0, &[]).await;
        write_frame(wr, FRAME_SETTINGS, 0x1, 0, &[]).await;
    }

    #[cfg(feature = "http2")]
    /// Reads one frame as `(type, flags, stream id, payload)`.
    async fn read_frame<R>(rd: &mut R) -> (u8, u8, u32, Vec<u8>)
    where
        R: tokio::io::AsyncRead + Unpin,
    {
        let mut head = [0; 9];
        rd.read_exact(&mut head).await.expect("frame head");
        let len = u32::from_be_bytes([0, head[0], head[1], head[2]]) as usize;
        let stream_id = u32::from_be_bytes([head[5], head[6], head[7], head[8]]) & 0x7fff_ffff;
        let mut payload = vec![0; len];
        rd.read_exact(&mut payload).await.expect("frame payload");
        (head[3], head[4], stream_id, payload)
    }

    #[cfg(feature = "http2")]
    async fn write_frame<W>(wr: &mut W, kind: u8, flags: u8, stream_id: u32, payload: &[u8])
    where
        W: tokio::io::AsyncWrite + Unpin,
    {
        let len = (payload.len() as u32).to_be_bytes();
        let mut frame = vec![len[1], len[2], len[3], kind, flags];
        frame.extend_from_slice(&stream_id.to_be_bytes());
        frame.extend_from_slice(payload);
        wr.write_all(&frame).await.expect("write frame");
    }

    async fn drain_til_eof<T: tokio::io::AsyncRead + Unpin>(mut sock: T) -> io::Result<()> {
        let mut buf = [0u8; 1024];
        loop {
            let n = sock.read(&mut buf).await?;
            if n == 0 {
                // socket closed, lets go!
                return Ok(());
            }
        }
    }

    struct DebugStream {
        tcp: TokioIo<TcpStream>,
        shutdown_called: bool,
    }

    impl hyper::rt::Write for DebugStream {
        fn poll_shutdown(
            mut self: Pin<&mut Self>,
            cx: &mut Context<'_>,
        ) -> Poll<Result<(), io::Error>> {
            self.shutdown_called = true;
            Pin::new(&mut self.tcp).poll_shutdown(cx)
        }

        fn poll_flush(
            mut self: Pin<&mut Self>,
            cx: &mut Context<'_>,
        ) -> Poll<Result<(), io::Error>> {
            Pin::new(&mut self.tcp).poll_flush(cx)
        }

        fn poll_write(
            mut self: Pin<&mut Self>,
            cx: &mut Context<'_>,
            buf: &[u8],
        ) -> Poll<Result<usize, io::Error>> {
            Pin::new(&mut self.tcp).poll_write(cx, buf)
        }
    }

    impl hyper::rt::Read for DebugStream {
        fn poll_read(
            mut self: Pin<&mut Self>,
            cx: &mut Context<'_>,
            buf: hyper::rt::ReadBufCursor<'_>,
        ) -> Poll<io::Result<()>> {
            Pin::new(&mut self.tcp).poll_read(cx, buf)
        }
    }

    struct CountingStream {
        tcp: TokioIo<TcpStream>,
        flush_count: Arc<AtomicUsize>,
    }

    impl hyper::rt::Write for CountingStream {
        fn poll_shutdown(
            mut self: Pin<&mut Self>,
            cx: &mut Context<'_>,
        ) -> Poll<Result<(), io::Error>> {
            Pin::new(&mut self.tcp).poll_shutdown(cx)
        }

        fn poll_flush(
            mut self: Pin<&mut Self>,
            cx: &mut Context<'_>,
        ) -> Poll<Result<(), io::Error>> {
            self.flush_count.fetch_add(1, Ordering::Relaxed);
            Pin::new(&mut self.tcp).poll_flush(cx)
        }

        fn poll_write(
            mut self: Pin<&mut Self>,
            cx: &mut Context<'_>,
            buf: &[u8],
        ) -> Poll<Result<usize, io::Error>> {
            Pin::new(&mut self.tcp).poll_write(cx, buf)
        }
    }

    impl hyper::rt::Read for CountingStream {
        fn poll_read(
            mut self: Pin<&mut Self>,
            cx: &mut Context<'_>,
            buf: hyper::rt::ReadBufCursor<'_>,
        ) -> Poll<io::Result<()>> {
            Pin::new(&mut self.tcp).poll_read(cx, buf)
        }
    }

    // https://github.com/hyperium/hyper/issues/4085
    #[tokio::test]
    async fn http1_half_closed_peer_with_open_request_body_does_not_spin() {
        let (listener, addr) = setup_tk_test_server().await;
        let (headers_seen_tx, headers_seen_rx) = oneshot::channel();

        tokio::spawn(async move {
            let mut sock = listener.accept().await.unwrap().0;
            let mut buf = [0; 1024];
            let mut received = Vec::new();

            loop {
                let n = sock.read(&mut buf).await.expect("server read request");
                assert_ne!(n, 0, "client closed before sending request headers");
                received.extend_from_slice(&buf[..n]);

                if received
                    .array_windows::<4>()
                    .any(|window| window == b"\r\n\r\n")
                {
                    break;
                }
            }

            headers_seen_tx.send(()).unwrap();
            sock.shutdown().await.expect("server half-close write");
            tokio::time::sleep(Duration::from_millis(200)).await;
        });

        let flush_count = Arc::new(AtomicUsize::new(0));
        let io = CountingStream {
            tcp: tcp_connect(&addr).await.unwrap(),
            flush_count: flush_count.clone(),
        };
        let (mut client, conn) = conn::http1::Builder::default()
            .handshake::<_, StreamBody<mpsc::Receiver<Result<Frame<Bytes>, io::Error>>>>(
                TokioIo::new(io),
            )
            .await
            .expect("handshake");

        let conn_task = tokio::spawn(async move {
            let _ = conn.await;
        });

        let (_tx, rx) = mpsc::channel::<Result<Frame<Bytes>, io::Error>>(0);
        let req = Request::post("/a").body(StreamBody::new(rx)).unwrap();
        let response_task = tokio::spawn(async move {
            let _ = client.try_send_request(req).await;
        });

        headers_seen_rx.await.unwrap();
        tokio::time::sleep(Duration::from_millis(100)).await;

        let flushes = flush_count.load(Ordering::Relaxed);
        assert!(
            flushes < 100,
            "client spun after peer half-close with open request body: poll_flush={flushes}",
        );

        response_task.abort();
        conn_task.abort();
    }

    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn h2_request_body_write_error() {
        use futures_util::stream;

        // One logical DATA chunk larger than http2 accepts, backed by a single page.
        struct Zeros(usize);

        impl Buf for Zeros {
            fn remaining(&self) -> usize {
                self.0
            }

            fn chunk(&self) -> &[u8] {
                &[0; 4096][..self.0.min(4096)]
            }

            fn advance(&mut self, cnt: usize) {
                self.0 = self.0.checked_sub(cnt).unwrap();
            }
        }

        tokio::time::timeout(Duration::from_secs(5), async {
            let (client_io, server_io, _) = setup_duplex_test_server();
            let headers = Arc::new(Notify::new());
            let reset = Arc::new(Notify::new());
            let service = hyper::service::service_fn({
                let headers = headers.clone();
                let reset = reset.clone();
                move |req: Request<hyper::body::Incoming>| {
                    let headers = headers.clone();
                    let reset = reset.clone();
                    async move {
                        match req.uri().path() {
                            "/deferred" => {
                                // Keep reading even if Hyper drops the service future on reset.
                                tokio::spawn(async move {
                                    headers.notify_one();
                                    let error = req.into_body().collect().await.unwrap_err();
                                    let cause = error
                                        .source()
                                        .unwrap()
                                        .downcast_ref::<h2::Error>()
                                        .unwrap();
                                    assert_eq!(cause.reason(), Some(h2::Reason::INTERNAL_ERROR));
                                    reset.notify_one();
                                });
                                future::pending().await
                            }
                            "/refused" => Err(h2::Error::from(h2::Reason::REFUSED_STREAM).into()),
                            "/early" => {
                                tokio::spawn(req.into_body().collect());
                                Ok(Response::builder()
                                    .status(StatusCode::PAYLOAD_TOO_LARGE)
                                    .body(Full::new(Bytes::from_static(b"too large")))
                                    .unwrap())
                            }
                            _ => {
                                req.into_body().collect().await?;
                                Ok::<_, Box<dyn Error + Send + Sync>>(
                                    Response::new(Full::default()),
                                )
                            }
                        }
                    }
                }
            });
            let server = tokio::spawn(
                hyper::server::conn::http2::Builder::new(TokioExecutor)
                    .serve_connection(TokioIo::new(server_io), service),
            );
            let (mut client, connection) = conn::http2::Builder::new(rt::TokioExecutor::new())
                .handshake(client_io)
                .await
                .unwrap();
            let connection = tokio::spawn(connection);

            let mut failed_upload = async |path: &'static str, body| {
                let request = Request::post(path).body(body).unwrap();
                let err = client.try_send_request(request).await.unwrap_err();
                assert!(err.message().is_none());
                err.into_error()
            };
            let immediate = Full::new(Zeros(1 << 31)).map_err(io::Error::other).boxed();
            let deferred = StreamBody::new(stream::once(async move {
                headers.notified().await;
                Ok(Frame::data(Zeros(1 << 31)))
            }))
            .boxed();
            for (path, body) in [("/immediate", immediate), ("/deferred", deferred)] {
                let err = failed_upload(path, body).await;
                let source = err.source().unwrap();
                let cause = source.downcast_ref::<::http2::Error>().unwrap();
                assert!(cause.to_string().contains("payload too big"), "{cause}");
            }
            reset.notified().await;

            let body = StreamBody::new(stream::iter([Err(io::Error::other("upload failed"))]));
            let err = failed_upload("/user", body.boxed()).await;
            assert!(err.is_user());
            assert_eq!(err.source().unwrap().to_string(), "upload failed");

            let body = StreamBody::new(stream::pending());
            let err = failed_upload("/refused", body.boxed()).await;
            let cause = err
                .source()
                .unwrap()
                .downcast_ref::<::http2::Error>()
                .unwrap();
            assert!(cause.is_remote());
            assert_eq!(cause.reason(), Some(::http2::Reason::REFUSED_STREAM));

            // Fail the upload only after the caller has received the response.
            let (tx, mut rx) = tokio::sync::mpsc::channel(1);
            let body = StreamBody::new(stream::poll_fn(move |cx| rx.poll_recv(cx)));
            let request = Request::post("/early").body(body.boxed()).unwrap();
            let response = client.try_send_request(request).await.unwrap();
            assert_eq!(response.status(), StatusCode::PAYLOAD_TOO_LARGE);
            tx.send(Ok(Frame::data(Zeros(1 << 31)))).await.unwrap();
            tx.closed().await;
            assert_eq!(concat(response.into_body()).await.unwrap(), "too large");

            let request = Request::get("/")
                .body(Empty::new().map_err(io::Error::other).boxed())
                .unwrap();
            let response = client.try_send_request(request).await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            drop(response);
            drop(client);
            connection.await.unwrap().unwrap();
            server.await.unwrap().unwrap();
        })
        .await
        .expect("a failed upload must not hang the request");
    }

    // https://github.com/hyperium/hyper/issues/4040
    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn h2_pipe_task_cancelled_on_response_future_drop() {
        let (client_io, server_io, _) = setup_duplex_test_server();
        let (rst_tx, rst_rx) = oneshot::channel::<bool>();

        tokio::spawn(async move {
            let mut builder = h2::server::Builder::new();
            builder.initial_window_size(0);
            let mut h2 = builder.handshake::<_, Bytes>(server_io).await.unwrap();
            let (req, _respond) = h2.accept().await.unwrap().unwrap();
            tokio::spawn(async move {
                let _ = poll_fn(|cx| h2.poll_closed(cx)).await;
            });

            let mut body = req.into_body();
            let got_rst = tokio::time::timeout(Duration::from_secs(2), body.data())
                .await
                .is_ok_and(|frame| matches!(frame, Some(Err(_)) | None));
            let _ = rst_tx.send(got_rst);
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");
        tokio::spawn(async move {
            let _ = conn.await;
        });

        let req = Request::post("http://localhost/")
            .body(Full::new(Bytes::from(vec![b'x'; 50])))
            .unwrap();
        let res =
            tokio::time::timeout(Duration::from_millis(5), client.try_send_request(req)).await;
        assert!(res.is_err(), "should timeout waiting for response");

        let got_rst = rst_rx.await.expect("server task should complete");
        assert!(got_rst, "server should receive RST_STREAM");
    }

    // https://github.com/hyperium/hyper/issues/4003
    //
    // An idle `PipeToSendStream` must not reserve any connection-level flow
    // control capacity speculatively. If it does, a first stream that has
    // filled the connection window will pin the remaining byte(s), and no
    // second stream can make progress when talking to a peer that only emits
    // `WINDOW_UPDATE` after its receive window is fully exhausted.
    #[cfg(feature = "http2")]
    #[tokio::test]
    async fn h2_idle_stream_does_not_pin_connection_window() {
        use std::sync::{Arc, Mutex};

        // The HTTP/2 spec fixes the initial connection-level window at 65535
        // (RFC 9113 section 6.9.2), and it can only be increased via
        // WINDOW_UPDATE. Stream A therefore sends 65534 bytes to leave exactly
        // one byte of connection window for stream B.
        const STREAM_A_LEN: usize = 65534;

        let (client_io, server_io, _) = setup_duplex_test_server();
        let (stream_a_full_tx, stream_a_full_rx) = oneshot::channel::<()>();
        let (stream_b_got_tx, stream_b_got_rx) = oneshot::channel::<usize>();

        // Raw h2 server that never calls `release_capacity`, so no
        // connection-level WINDOW_UPDATE is ever sent — mimicking peers that
        // only emit WINDOW_UPDATE after their receive window is fully
        // exhausted. The main server task accepts streams in a loop so the
        // h2 codec is driven continuously; each stream is dispatched to a
        // spawned handler that reads the body without ever releasing
        // capacity.
        //
        // The `stream_a_done` channel keeps stream A's server-side request
        // alive until the test is done. Dropping the recv side of stream A
        // would let h2 auto-release its in-flight recv capacity and emit a
        // WINDOW_UPDATE, which would hide the bug.
        let (stream_a_done_tx, stream_a_done_rx) = oneshot::channel::<()>();
        let stream_a_full_tx = Arc::new(Mutex::new(Some(stream_a_full_tx)));
        let stream_b_got_tx = Arc::new(Mutex::new(Some(stream_b_got_tx)));
        let stream_a_done_rx = Arc::new(Mutex::new(Some(stream_a_done_rx)));
        tokio::spawn(async move {
            let mut h2 = h2::server::handshake(server_io).await.unwrap();
            let mut seen = 0u32;
            while let Some(result) = h2.accept().await {
                let (req, mut respond) = result.unwrap();
                seen += 1;
                let which = seen;
                let stream_a_full_tx = stream_a_full_tx.clone();
                let stream_b_got_tx = stream_b_got_tx.clone();
                let stream_a_done_rx = stream_a_done_rx.clone();
                tokio::spawn(async move {
                    let mut body = req.into_body();
                    if which == 1 {
                        // Stream A: drain the burst of body data without ever
                        // releasing recv capacity, then park on the done
                        // channel to hold on to the recv stream.
                        let mut received = 0usize;
                        while received < STREAM_A_LEN {
                            let frame = match body.data().await {
                                Some(Ok(f)) => f,
                                _ => return,
                            };
                            received += frame.len();
                            // Intentionally do NOT call release_capacity.
                        }
                        if let Some(tx) = stream_a_full_tx.lock().unwrap().take() {
                            let _ = tx.send(());
                        }
                        // Keep the recv stream alive so that dropping it
                        // cannot auto-release connection-level recv capacity
                        // and emit a WINDOW_UPDATE mid-test.
                        let done = stream_a_done_rx.lock().unwrap().take();
                        if let Some(done) = done {
                            let _ = done.await;
                        }
                        // Keep `body` in scope until here.
                        drop(body);
                    } else {
                        // Stream B: record the first data frame and respond.
                        let mut received = 0usize;
                        if let Some(Ok(frame)) = body.data().await {
                            received += frame.len();
                        }
                        if let Some(tx) = stream_b_got_tx.lock().unwrap().take() {
                            let _ = tx.send(received);
                        }
                        let mut send = respond.send_response(Response::new(()), false).unwrap();
                        let _ = send.send_data(Bytes::from_static(b"ok"), true);
                    }
                });
            }
        });

        let io = TokioIo::new(client_io);
        let (mut client, conn) = conn::http2::Builder::new(rt::TokioExecutor::new())
            .handshake(TokioIo::new(io))
            .await
            .expect("http handshake");
        tokio::spawn(async move {
            let _ = conn.await;
        });

        // Request A: streaming body that sends STREAM_A_LEN bytes and then
        // stays open, waiting for more data. This fills the advertised
        // connection-level window down to one byte remaining.
        let (mut tx_a, rx_a) =
            mpsc::channel::<Result<Frame<Bytes>, Box<dyn Error + Send + Sync>>>(4);
        let body_a = BodyExt::boxed(StreamBody::new(rx_a));
        let req_a = Request::post("http://localhost/a").body(body_a).unwrap();
        let mut client_a = client.clone();
        let a_handle = tokio::spawn(async move { client_a.try_send_request(req_a).await });

        // Push stream A's body in 16 KiB chunks to match the default h2
        // `SETTINGS_MAX_FRAME_SIZE`.
        use futures_util::SinkExt;
        let mut remaining = STREAM_A_LEN;
        while remaining > 0 {
            let take = remaining.min(16_384);
            let bytes = Bytes::from(vec![b'A'; take]);
            tx_a.send(Ok(Frame::data(bytes)))
                .await
                .expect("stream A channel send");
            remaining -= take;
        }

        // Wait for the server to confirm it received the full body on stream
        // A, which means the connection window is now down to its last byte.
        tokio::time::timeout(Duration::from_secs(5), stream_a_full_rx)
            .await
            .expect("server should receive full stream A body in time")
            .expect("stream_a_full_rx");

        // Give the client's `PipeToSendStream` for stream A a moment to park
        // itself waiting for more body frames, which (with the bug) would
        // speculatively reserve the last byte of connection-level capacity.
        for _ in 0..16 {
            tokio::task::yield_now().await;
        }

        // Request B: one byte of body. With the bug in `PipeToSendStream`,
        // stream A pins the last byte of connection window via a speculative
        // reserve, so stream B can never ship its data frame.
        let body_b = BodyExt::boxed(
            http_body_util::Full::new(Bytes::from_static(b"b"))
                .map_err(|never: std::convert::Infallible| never),
        );
        let req_b = Request::post("http://localhost/b").body(body_b).unwrap();
        let b_fut = client.try_send_request(req_b);

        let received_b = tokio::time::timeout(Duration::from_secs(5), stream_b_got_rx)
            .await
            .expect("stream B must reach the server even while stream A is idle")
            .expect("stream_b_got_rx");
        assert_eq!(
            received_b, 1,
            "stream B should deliver its single body byte"
        );

        // Drive request B to completion so we don't leak the future.
        let _ = tokio::time::timeout(Duration::from_secs(5), b_fut).await;

        // Close stream A cleanly: first release the server-side handler so
        // it drops the recv stream, then drop the body sender.
        let _ = stream_a_done_tx.send(());
        drop(tx_a);
        let _ = tokio::time::timeout(Duration::from_secs(5), a_handle).await;
    }
}

trait FutureHyperExt: TryFuture {
    fn expect(self, msg: &'static str) -> LocalBoxFuture<'static, Self::Ok>;
}

impl<F> FutureHyperExt for F
where
    F: TryFuture + 'static,
    F::Error: std::fmt::Debug,
{
    fn expect(self, msg: &'static str) -> LocalBoxFuture<'static, Self::Ok> {
        Box::pin(
            self.inspect_err(move |e| panic!("expect: {}; error={:?}", msg, e))
                .map(Result::unwrap),
        )
    }
}
