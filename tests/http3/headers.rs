use http_body::Body;

use super::*;

struct Preserve;

impl netty::ext::OnPreserveHeaderCallback for Preserve {
    fn call(&self, headers: &mut HeaderMap) {
        // The callback must see automatically inserted framing fields.
        assert_eq!(headers["content-length"], "0");
        let mut old = std::mem::take(headers);
        headers.insert("x-last", old.remove("x-last").unwrap());
        headers.insert("x-first", old.remove("x-first").unwrap());
        headers.extend(old);
        headers.insert("x-preserved", "yes".parse().unwrap());
    }

    fn call_visit(
        &self,
        _: &mut HeaderMap,
        _: &mut dyn FnMut(&dyn AsRef<[u8]>, &http::HeaderValue),
    ) {
        panic!("HTTP/3 uses the header map callback, like HTTP/2");
    }
}

#[tokio::test]
async fn priority_updates_require_opt_in_and_prefer_the_extension() {
    use futures_util::FutureExt;
    use netty::http3::PriorityUpdate;

    bounded(async {
        for enabled in [false, true] {
            let mut options = Http3Options::builder().send_grease(false);
            if enabled {
                options = options.send_priority_update(true);
            }
            let (_, server_config, client_config) = tls::config();
            let (client, server, _endpoints) = quic_pair(server_config, client_config).await;
            let capture = capture::Capture::default();
            let (mut tx, _driver) = Builder::new(Exec)
                .options(options.build())
                .handshake::<_, ClientBody>(native::Connection::new(client))
                .await
                .unwrap();
            let mut server = h3::server::builder()
                .build::<_, Bytes>(capture.connection(server))
                .await
                .unwrap();
            let requests = [
                (Some("u=1, i"), None),
                (Some("u=1, i"), Some("u=2")),
                (None, Some("u=3")),
                (None, None),
            ];
            let client = async {
                for (header, extension) in requests {
                    let mut request = Request::get("https://localhost/");
                    if let Some(value) = header {
                        request = request.header("priority", value);
                    }
                    if let Some(value) = extension {
                        request = request
                            .extension(PriorityUpdate::new(http::HeaderValue::from_static(value)));
                    }
                    tx.try_send_request(request.body(Full::new(Bytes::new())).unwrap())
                        .await
                        .unwrap()
                        .into_body()
                        .collect()
                        .await
                        .unwrap();
                }
                capture.settings().await;
                let expected: &[&[u8]] = if enabled {
                    &[b"\x00u=1, i", b"\x04u=2", b"\x08u=3"]
                } else {
                    &[]
                };
                for (index, &payload) in expected.iter().enumerate() {
                    let (kind, value) = capture.control_frame(index + 1).await;
                    assert_eq!(kind, 0xf0700);
                    assert_eq!(value.as_ref(), payload);
                }
                assert_eq!(
                    capture.control_frame(expected.len() + 1).now_or_never(),
                    None
                );
            };
            let peer = async {
                for (header, _) in requests {
                    let (request, mut stream) = server
                        .accept()
                        .await
                        .unwrap()
                        .unwrap()
                        .resolve_request()
                        .await
                        .unwrap();
                    assert_eq!(
                        request.headers().get("priority").map(|v| v.as_bytes()),
                        header.map(str::as_bytes)
                    );
                    stream.send_response(Response::new(())).await.unwrap();
                    stream.finish().await.unwrap();
                }
                let _ = server.accept().await;
            };
            tokio::select! {
                () = client => {}
                () = peer => panic!("server closed before requests completed"),
            }
        }
    })
    .await;
}

#[tokio::test]
async fn configured_pseudo_order_reaches_peer_on_cloned_and_reused_senders() {
    use netty::http3::{PseudoId, PseudoOrder};

    bounded(async {
        for configured in [false, true] {
            let custom = PseudoOrder::builder()
                .extend([
                    PseudoId::Path,
                    PseudoId::Authority,
                    PseudoId::Method,
                    PseudoId::Scheme,
                ])
                .build();
            let options = Http3Options::builder()
                .send_grease(false)
                .headers_pseudo_order(configured.then_some(custom.clone()))
                .build();
            let (_, server_config, client_config) = tls::config();
            let (client, server, _endpoints) = quic_pair(server_config, client_config).await;
            let capture = capture::Capture::default();
            let server_builder = h3::server::builder();
            let (client, server) = tokio::join!(
                Builder::new(Exec)
                    .options(options)
                    .handshake::<_, ClientBody>(native::Connection::new(client)),
                server_builder.build::<_, Bytes>(capture.connection(server))
            );
            let (mut tx, driver) = client.unwrap();
            let mut server = server.unwrap();
            let mut client_driver = Box::pin(driver);
            let server_task = tokio::spawn(async move {
                for _ in 0..2 {
                    let (_, mut stream) = server
                        .accept()
                        .await
                        .unwrap()
                        .unwrap()
                        .resolve_request()
                        .await
                        .unwrap();
                    stream.send_response(Response::new(())).await.unwrap();
                    stream.finish().await.unwrap();
                }
                let _ = server.accept().await;
            });
            let mut cloned = tx.clone();
            for request_index in 0..2 {
                let sender = if request_index == 0 {
                    &mut cloned
                } else {
                    &mut tx
                };
                let extension = if configured {
                    PseudoOrder::default()
                } else {
                    custom.clone()
                };
                sender
                    .try_send_request(
                        Request::get("https://localhost/order")
                            .header("x-order", "present")
                            .extension(extension)
                            .body(Full::new(Bytes::new()))
                            .unwrap(),
                    )
                    .await
                    .unwrap()
                    .into_body()
                    .collect()
                    .await
                    .unwrap();
                let expected = if configured {
                    [":path", ":authority", ":method", ":scheme", "x-order"]
                } else {
                    [":method", ":scheme", ":authority", ":path", "x-order"]
                };
                assert_eq!(capture.header_names(request_index * 4), expected);
            }
            drop(cloned);
            drop(tx);
            client_driver.as_mut().graceful_shutdown();
            client_driver.await.unwrap();
            server_task.await.unwrap();
        }
    })
    .await;
}

#[tokio::test]
async fn preserve_header_callback_reaches_peer_in_order() {
    bounded(async {
        let Pair {
            mut tx,
            driver,
            mut server,
            _endpoints,
            ..
        } = pair(Http3Options::default()).await;
        let mut drive = Box::pin(driver);
        let peer = tokio::spawn(async move {
            let (request, mut stream) = server
                .accept()
                .await
                .unwrap()
                .unwrap()
                .resolve_request()
                .await
                .unwrap();
            assert_eq!(request.headers()["x-preserved"], "yes");
            let names: Vec<_> = request.headers().keys().map(|name| name.as_str()).collect();
            assert_eq!(
                names,
                ["x-last", "x-first", "content-length", "x-preserved"]
            );
            stream.send_response(Response::new(())).await.unwrap();
            stream.finish().await.unwrap();
            let _ = server.accept().await;
        });
        let mut request = Request::post("https://localhost/")
            .header("x-first", "one")
            .header("x-last", "two")
            .body(Full::new(Bytes::new()))
            .unwrap();
        netty::ext::on_preserve_header(&mut request, Preserve);
        tx.try_send_request(request)
            .await
            .unwrap()
            .into_body()
            .collect()
            .await
            .unwrap();
        drop(tx);
        drive.as_mut().graceful_shutdown();
        drive.await.unwrap();
        peer.await.unwrap();
    })
    .await;
}

#[tokio::test]
async fn request_content_length_matches_method_and_body() {
    let cases = [
        ("GET", "", None),
        ("HEAD", "", None),
        ("DELETE", "", None),
        ("OPTIONS", "", None),
        ("POST", "", Some("0")),
        ("PUT", "", Some("0")),
        ("PATCH", "", Some("0")),
        ("GET", "data", Some("4")),
        ("GET", "", Some("0")),
    ];
    bounded(async {
        let Pair {
            mut tx,
            driver,
            mut server,
            _endpoints,
            ..
        } = pair(Http3Options::default()).await;
        let mut drive = Box::pin(driver);
        let peer = tokio::spawn(async move {
            for (method, body, length) in cases {
                let (request, mut stream) = server
                    .accept()
                    .await
                    .unwrap()
                    .unwrap()
                    .resolve_request()
                    .await
                    .unwrap();
                assert_eq!(request.method(), method);
                assert_eq!(
                    request
                        .headers()
                        .get("content-length")
                        .map(|v| v.to_str().unwrap()),
                    length,
                    "{method}"
                );
                let mut received = BytesMut::new();
                while let Some(mut data) = stream.recv_data().await.unwrap() {
                    received.extend_from_slice(&data.copy_to_bytes(data.remaining()));
                }
                assert_eq!(received.as_ref(), body.as_bytes());
                stream.send_response(Response::new(())).await.unwrap();
                stream.finish().await.unwrap();
            }
            let _ = server.accept().await;
        });
        for (index, (method, body, _)) in cases.into_iter().enumerate() {
            let mut request = Request::builder().method(method).uri("https://localhost/");
            if index == cases.len() - 1 {
                request = request.header("content-length", "0");
            }
            tx.try_send_request(
                request
                    .body(Full::new(Bytes::from_static(body.as_bytes())))
                    .unwrap(),
            )
            .await
            .unwrap()
            .into_body()
            .collect()
            .await
            .unwrap();
        }
        drop(tx);
        drive.as_mut().graceful_shutdown();
        drive.await.unwrap();
        peer.await.unwrap();
    })
    .await;
}

#[tokio::test]
async fn connection_headers_are_stripped_before_sending() {
    bounded(async {
        let Pair {
            mut tx,
            driver,
            mut server,
            _endpoints,
            ..
        } = pair(Http3Options::default()).await;
        let mut drive = Box::pin(driver);
        let peer = tokio::spawn(async move {
            for te in [None, Some("trailers")] {
                let (request, mut stream) = server
                    .accept()
                    .await
                    .unwrap()
                    .unwrap()
                    .resolve_request()
                    .await
                    .unwrap();
                for name in [
                    "connection",
                    "keep-alive",
                    "proxy-connection",
                    "upgrade",
                    "transfer-encoding",
                    "x-hop",
                ] {
                    assert!(!request.headers().contains_key(name), "{name}");
                }
                assert_eq!(request.headers()["x-end-to-end"], "kept");
                assert_eq!(request.headers().get("te").map(|v| v.to_str().unwrap()), te);
                stream.send_response(Response::new(())).await.unwrap();
                stream.finish().await.unwrap();
            }
            let _ = server.accept().await;
        });
        for te in ["gzip", "trailers"] {
            let request = Request::get("https://localhost/")
                .header("connection", "keep-alive, x-hop")
                .header("keep-alive", "timeout=5")
                .header("proxy-connection", "keep-alive")
                .header("upgrade", "websocket")
                .header("transfer-encoding", "chunked")
                .header("x-hop", "removed")
                .header("x-end-to-end", "kept")
                .header("te", te)
                .body(Full::new(Bytes::new()))
                .unwrap();
            tx.try_send_request(request)
                .await
                .unwrap()
                .into_body()
                .collect()
                .await
                .unwrap();
        }
        drop(tx);
        drive.as_mut().graceful_shutdown();
        drive.await.unwrap();
        peer.await.unwrap();
    })
    .await;
}

#[tokio::test]
async fn informational_content_length_does_not_set_final_body_length() {
    bounded(async {
        let Pair {
            mut tx,
            driver,
            mut server,
            _endpoints,
            ..
        } = pair(Http3Options::default()).await;
        let mut drive = Box::pin(driver);
        let peer = tokio::spawn(async move {
            let (_, mut stream) = server
                .accept()
                .await
                .unwrap()
                .unwrap()
                .resolve_request()
                .await
                .unwrap();
            // More heads than one poll budget must still reach the final response.
            for length in ["0", "123"].into_iter().cycle().take(40) {
                stream
                    .send_response(
                        Response::builder()
                            .status(103)
                            .header("content-length", length)
                            .body(())
                            .unwrap(),
                    )
                    .await
                    .unwrap();
            }
            stream
                .send_response(
                    Response::builder()
                        .header("content-length", "4")
                        .body(())
                        .unwrap(),
                )
                .await
                .unwrap();
            stream.send_data(Bytes::from_static(b"done")).await.unwrap();
            stream.finish().await.unwrap();
            let _ = server.accept().await;
        });
        let response = tx
            .try_send_request(
                Request::get("https://localhost/")
                    .body(Full::new(Bytes::new()))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), 200);
        assert_eq!(
            response.into_body().collect().await.unwrap().to_bytes(),
            "done"
        );
        drop(tx);
        drive.as_mut().graceful_shutdown();
        drive.await.unwrap();
        peer.await.unwrap();
    })
    .await;
}

#[tokio::test]
async fn response_size_hint_tracks_data_and_keeps_trailers() {
    bounded(async {
        let Pair {
            mut tx,
            driver,
            mut server,
            _endpoints,
            ..
        } = pair(Http3Options::default()).await;
        let mut drive = Box::pin(driver);
        let (resume, resumed) = oneshot::channel();
        let peer = tokio::spawn(async move {
            let (_, mut stream) = server
                .accept()
                .await
                .unwrap()
                .unwrap()
                .resolve_request()
                .await
                .unwrap();
            stream
                .send_response(
                    Response::builder()
                        .header("content-length", "6")
                        .body(())
                        .unwrap(),
                )
                .await
                .unwrap();
            stream.send_data(Bytes::from_static(b"one")).await.unwrap();
            resumed.await.unwrap();
            stream.send_data(Bytes::from_static(b"two")).await.unwrap();
            let mut trailers = HeaderMap::new();
            trailers.insert("x-finished", "yes".parse().unwrap());
            stream.send_trailers(trailers).await.unwrap();
            stream.finish().await.unwrap();
            let _ = server.accept().await;
        });
        let response = tx
            .try_send_request(
                Request::get("https://localhost/")
                    .body(Full::new(Bytes::new()))
                    .unwrap(),
            )
            .await
            .unwrap();
        let mut body = response.into_body();
        assert_eq!(body.size_hint().exact(), Some(6));
        let mut left = 6;
        while left > 3 {
            let data = body.frame().await.unwrap().unwrap().into_data().unwrap();
            left -= data.len() as u64;
            assert_eq!(body.size_hint().exact(), Some(left));
        }
        assert_eq!(left, 3);
        resume.send(()).unwrap();
        while left > 0 {
            let data = body.frame().await.unwrap().unwrap().into_data().unwrap();
            left -= data.len() as u64;
            assert_eq!(body.size_hint().exact(), Some(left));
        }
        assert!(
            !body.is_end_stream(),
            "zero remaining bytes must not hide trailers"
        );
        assert_eq!(
            body.frame()
                .await
                .unwrap()
                .unwrap()
                .into_trailers()
                .unwrap()["x-finished"],
            "yes"
        );
        assert!(body.frame().await.is_none());
        assert!(body.is_end_stream());
        assert_eq!(body.size_hint().exact(), Some(0));
        drop(tx);
        drive.as_mut().graceful_shutdown();
        drive.await.unwrap();
        peer.await.unwrap();
    })
    .await;
}

#[tokio::test]
async fn connect_udp_success_that_breaks_capsules_resets_both_directions() {
    use netty::http3::Protocol;
    use tokio::io::{AsyncReadExt, AsyncWriteExt};

    bounded(async {
        let Pair {
            mut tx,
            driver,
            mut server,
            _endpoints,
            ..
        }: Pair = pair_config(Http3Options::default(), Exec, false, false, true, None).await;
        let mut client_driver = Box::pin(driver);
        let server_task = tokio::spawn(async move {
            // Content-Length breaks the Capsule Protocol (RFC 9297 §3.2), and a malformed response
            // is a stream error in both directions (RFC 9114 §4.1.2).
            // https://www.rfc-editor.org/rfc/rfc9297.html#section-3.2
            let resolver = server.accept().await.unwrap().unwrap();
            let (_, mut stream) = resolver.resolve_request().await.unwrap();
            let response = Response::builder()
                .header("content-length", "0")
                .body(())
                .unwrap();
            stream.send_response(response).await.unwrap();
            let code = h3::error::Code::H3_MESSAGE_ERROR;
            assert_eq!(reset_code(&mut stream).await, code);
            assert_eq!(stop_code(&mut stream).await, code);
            // Other Extended CONNECT protocols keep their tunnel.
            let resolver = server.accept().await.unwrap().unwrap();
            let (_, mut stream) = resolver.resolve_request().await.unwrap();
            let response = Response::builder()
                .header("content-length", "0")
                .body(())
                .unwrap();
            stream.send_response(response).await.unwrap();
            let mut chunk = stream.recv_data().await.unwrap().unwrap();
            assert_eq!(chunk.copy_to_bytes(chunk.remaining()), "ping");
            stream.send_data(Bytes::from_static(b"pong")).await.unwrap();
            stream.finish().await.unwrap();
            let _ = server.accept().await;
        });

        let connect = |protocol| {
            let mut request = Request::connect("https://localhost/tunnel")
                .body(Full::new(Bytes::new()))
                .unwrap();
            request.extensions_mut().insert(protocol);
            request
        };
        let error = tx
            .try_send_request(connect(Protocol::CONNECT_UDP))
            .await
            .unwrap_err();
        assert!(!error.error().is_user(), "{:?}", error.error());
        let mut response = tx
            .try_send_request(connect(Protocol::WEB_TRANSPORT))
            .await
            .unwrap();
        let mut tunnel = netty::upgrade::on(&mut response).await.unwrap();
        tunnel.write_all(b"ping").await.unwrap();
        tunnel.flush().await.unwrap();
        let mut pong = [0; 4];
        tunnel.read_exact(&mut pong).await.unwrap();
        assert_eq!(&pong, b"pong");
        drop(tunnel);
        drop(tx);
        client_driver.as_mut().graceful_shutdown();
        client_driver.await.unwrap();
        server_task.await.unwrap();
    })
    .await;
}
