#![deny(warnings)]

mod support;

use std::{convert::Infallible, net::SocketAddr};

use criterion::{
    BenchmarkGroup, Criterion, Throughput, criterion_group, criterion_main, measurement::WallTime,
};
use futures_util::future::join_all;
use http::{Method, Request, Response};
use http_body_util::BodyExt;
use netty::http2::Http2Options;

use crate::support::{rt, tokiort};

type BoxedBody = http_body_util::combinators::BoxBody<bytes::Bytes, Infallible>;

fn end_to_end(criterion: &mut Criterion) {
    let _ = pretty_env_logger::try_init();
    let mut group = criterion.benchmark_group("end_to_end");
    let body_10b = &[b's'; 10];
    let chunk_10kib = &[b'x'; 10 * 1024];
    let body_100kib = &[b'x'; 100 * 1024];
    let body_1mib = &[b'x'; 1024 * 1024];
    let body_10mib = &[b'x'; 10 * 1024 * 1024];
    let chunks = || {
        opts()
            .http2()
            .parallel(10)
            .method(Method::POST)
            .request_chunks(chunk_10kib, 100)
    };

    for (name, options) in [
        ("http1_consecutive_x1_empty", opts()),
        (
            "http1_consecutive_x1_req_10b",
            opts().method(Method::POST).request_body(body_10b),
        ),
        (
            "http1_consecutive_x1_both_100kb",
            opts()
                .method(Method::POST)
                .request_body(body_100kib)
                .response_body(body_100kib),
        ),
        (
            "http1_consecutive_x1_both_10mb",
            opts()
                .method(Method::POST)
                .request_body(body_10mib)
                .response_body(body_10mib),
        ),
        ("http1_parallel_x10_empty", opts().parallel(10)),
        (
            "http1_parallel_x10_req_10mb",
            opts()
                .parallel(10)
                .method(Method::POST)
                .request_body(body_10mib),
        ),
        (
            "http1_parallel_x10_req_10kb_100_chunks",
            opts()
                .parallel(10)
                .method(Method::POST)
                .request_chunks(chunk_10kib, 100),
        ),
        (
            "http1_parallel_x10_res_1mb",
            opts().parallel(10).response_body(body_1mib),
        ),
        (
            "http1_parallel_x10_res_10mb",
            opts().parallel(10).response_body(body_10mib),
        ),
        ("http2_consecutive_x1_empty", opts().http2()),
        (
            "http2_consecutive_x1_req_10b",
            opts().http2().method(Method::POST).request_body(body_10b),
        ),
        (
            "http2_consecutive_x1_req_100kb",
            opts()
                .http2()
                .method(Method::POST)
                .request_body(body_100kib),
        ),
        ("http2_parallel_x10_empty", opts().http2().parallel(10)),
        (
            "http2_parallel_x10_req_10mb",
            opts()
                .http2()
                .parallel(10)
                .method(Method::POST)
                .request_body(body_10mib)
                .http2_max_window(),
        ),
        ("http2_parallel_x10_req_10kb_100_chunks", chunks()),
        (
            "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            chunks().http2_adaptive_window(),
        ),
        (
            "http2_parallel_x10_req_10kb_100_chunks_max_window",
            chunks().http2_max_window(),
        ),
        (
            "http2_parallel_x10_res_1mb",
            opts()
                .http2()
                .parallel(10)
                .response_body(body_1mib)
                .http2_max_window(),
        ),
        (
            "http2_parallel_x10_res_10mb",
            opts()
                .http2()
                .parallel(10)
                .response_body(body_10mib)
                .http2_max_window(),
        ),
    ] {
        // Keep the parallel HTTP/1 cases disabled until the fixture supports them.
        if !options.http2 && options.parallel_cnt > 1 {
            continue;
        }
        options.bench(&mut group, name);
    }
}

criterion_group!(benches, end_to_end);
criterion_main!(benches);

enum Client {
    Http1(netty::conn::http1::SendRequest<BoxedBody>),
    Http2(netty::conn::http2::SendRequest<BoxedBody>),
}

#[derive(Clone)]
struct Opts {
    http2: bool,
    http2_stream_window: Option<u32>,
    http2_conn_window: Option<u32>,
    http2_adaptive_window: bool,
    parallel_cnt: u32,
    request_method: Method,
    request_body: Option<&'static [u8]>,
    request_chunks: usize,
    response_body: &'static [u8],
}

fn opts() -> Opts {
    Opts {
        http2: false,
        http2_stream_window: None,
        http2_conn_window: None,
        http2_adaptive_window: false,
        parallel_cnt: 1,
        request_method: Method::GET,
        request_body: None,
        request_chunks: 0,
        response_body: b"",
    }
}

impl Opts {
    fn http2(mut self) -> Self {
        self.http2 = true;
        self
    }

    fn http2_max_window(mut self) -> Self {
        const MAX_WINDOW: u32 = u32::MAX >> 1;
        assert!(!self.http2_adaptive_window);
        self.http2_stream_window = Some(MAX_WINDOW);
        self.http2_conn_window = Some(MAX_WINDOW);
        self
    }

    fn http2_adaptive_window(mut self) -> Self {
        assert!(self.http2_stream_window.is_none());
        assert!(self.http2_conn_window.is_none());
        self.http2_adaptive_window = true;
        self
    }

    fn method(mut self, m: Method) -> Self {
        self.request_method = m;
        self
    }

    fn request_body(mut self, body: &'static [u8]) -> Self {
        self.request_body = Some(body);
        self
    }

    fn request_chunks(mut self, chunk: &'static [u8], cnt: usize) -> Self {
        assert!(cnt > 0);
        self.request_body = Some(chunk);
        self.request_chunks = cnt;
        self
    }

    fn response_body(mut self, body: &'static [u8]) -> Self {
        self.response_body = body;
        self
    }

    fn parallel(mut self, cnt: u32) -> Self {
        assert!(cnt > 0, "parallel count must be larger than 0");
        self.parallel_cnt = cnt;
        self
    }

    fn connect(&self) -> (tokio::runtime::Runtime, Client, http::Uri) {
        let rt = tokio::runtime::Builder::new_current_thread()
            .enable_all()
            .build()
            .expect("rt build");

        let addr = spawn_server(&rt, self);

        let client = rt.block_on(async {
            let tcp = tokio::net::TcpStream::connect(addr).await.unwrap();
            if self.http2 {
                // Delayed small writes on either peer can stall chunked uploads for ~40 ms.
                tcp.set_nodelay(true).unwrap();

                let (tx, conn) = netty::conn::http2::Builder::new(rt::TokioExecutor::new())
                    .options(
                        Http2Options::builder()
                            .initial_window_size(self.http2_stream_window)
                            .initial_connection_window_size(self.http2_conn_window)
                            .adaptive_window(self.http2_adaptive_window)
                            .build(),
                    )
                    .handshake(tcp)
                    .await
                    .unwrap();
                tokio::spawn(conn);
                Client::Http2(tx)
            } else {
                let (tx, conn) = netty::conn::http1::Builder::default()
                    .handshake(tcp)
                    .await
                    .unwrap();
                tokio::spawn(conn);
                Client::Http1(tx)
            }
        });

        let url: http::Uri = format!("http://{}/hello", addr).parse().unwrap();

        (rt, client, url)
    }

    fn bench(self, group: &mut BenchmarkGroup<'_, WallTime>, name: &str) {
        let req_len = self.request_body.map_or_default(<[u8]>::len) as u64;
        let req_len = if self.request_chunks > 0 {
            req_len * self.request_chunks as u64
        } else {
            req_len
        };
        let bytes_per_iter = (req_len + self.response_body.len() as u64) * self.parallel_cnt as u64;
        group.throughput(if bytes_per_iter == 0 {
            Throughput::Elements(u64::from(self.parallel_cnt))
        } else {
            Throughput::Bytes(bytes_per_iter)
        });

        // Set up only selected cases and reuse one connection across warm-up and sampling.
        let mut connection = None;
        group.bench_function(name, |b| {
            let (rt, client, url) = connection.get_or_insert_with(|| self.connect());
            let make_request = || {
                let chunk_cnt = self.request_chunks;
                let body = if chunk_cnt > 0 {
                    let (mut tx, rx) = futures_channel::mpsc::channel(0);

                    let chunk = self
                        .request_body
                        .expect("request_chunks means request_body");
                    rt.spawn(async move {
                        use futures_util::SinkExt;
                        use hyper::body::Frame;
                        for _ in 0..chunk_cnt {
                            tx.send(Ok(Frame::data(bytes::Bytes::from(chunk))))
                                .await
                                .expect("send_data");
                        }
                    });
                    http_body_util::StreamBody::new(rx).boxed()
                } else if let Some(chunk) = self.request_body {
                    http_body_util::Full::new(bytes::Bytes::from(chunk)).boxed()
                } else {
                    http_body_util::Empty::new().boxed()
                };
                let mut req = Request::new(body);
                *req.method_mut() = self.request_method.clone();
                *req.uri_mut() = url.clone();
                req
            };

            let mut send_request = |req| {
                let fut = match client {
                    Client::Http1(tx) => {
                        futures_util::future::Either::Left(tx.try_send_request(req))
                    }
                    Client::Http2(tx) => {
                        futures_util::future::Either::Right(tx.try_send_request(req))
                    }
                };
                async {
                    let res: Response<netty::body::Incoming> = fut.await.expect("client wait");
                    let mut body = res.into_body();
                    while let Some(frame) = body.frame().await {
                        frame.expect("read response body");
                    }
                }
            };

            if self.parallel_cnt == 1 {
                b.iter(|| {
                    let req = make_request();
                    rt.block_on(send_request(req));
                });
            } else {
                b.iter(|| {
                    let futs = (0..self.parallel_cnt).map(|_| {
                        let req = make_request();
                        send_request(req)
                    });
                    rt.block_on(join_all(futs));
                });
            }
        });
    }
}

fn spawn_server(rt: &tokio::runtime::Runtime, opts: &Opts) -> SocketAddr {
    use http_body_util::Full;
    use hyper::service::service_fn;
    use tokio::net::TcpListener;
    let addr = "127.0.0.1:0".parse::<std::net::SocketAddr>().unwrap();

    let listener = rt.block_on(async { TcpListener::bind(&addr).await.unwrap() });

    let addr = listener.local_addr().unwrap();
    let body = opts.response_body;
    let opts = opts.clone();
    rt.spawn(async move {
        while let Ok((sock, _)) = listener.accept().await {
            let service = service_fn(move |req: Request<hyper::body::Incoming>| async move {
                let mut req_body = req.into_body();
                while let Some(frame) = req_body.frame().await {
                    frame.expect("read request body");
                }
                Ok::<_, Infallible>(Response::new(Full::<bytes::Bytes>::from(body)))
            });
            if opts.http2 {
                sock.set_nodelay(true).unwrap();
                tokio::spawn(
                    hyper::server::conn::http2::Builder::new(tokiort::TokioExecutor)
                        .initial_stream_window_size(opts.http2_stream_window)
                        .initial_connection_window_size(opts.http2_conn_window)
                        .adaptive_window(opts.http2_adaptive_window)
                        .serve_connection(tokiort::TokioIo::new(sock), service),
                );
            } else {
                tokio::spawn(
                    hyper::server::conn::http1::Builder::new()
                        .serve_connection(tokiort::TokioIo::new(sock), service),
                );
            }
        }
    });
    addr
}
