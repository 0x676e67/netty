#![deny(warnings)]

use std::convert::Infallible;

use bytes::Buf;
use criterion::{BenchmarkId, Criterion, Throughput, criterion_group, criterion_main};
use futures_util::{StreamExt, stream};
use http_body::Frame;
use http_body_util::{BodyExt, StreamBody};

fn body(criterion: &mut Criterion) {
    let rt = tokio::runtime::Builder::new_current_thread()
        .build()
        .expect("rt build");
    let small: &[u8] = &[b'x'; 1_000];
    let large: &[u8] = &[b'x'; 10_000];
    let mut group = criterion.benchmark_group("body");

    for (name, chunks) in [
        ("bytes_1_000_count_2", &[small; 2][..]),
        ("bytes_1_000_count_10", &[small; 10][..]),
        ("bytes_10_000_count_1", &[large; 1][..]),
        ("bytes_10_000_count_10", &[large; 10][..]),
    ] {
        let total: usize = chunks.iter().map(|chunk| chunk.len()).sum();
        let body = || {
            StreamBody::new(
                stream::iter(chunks.iter()).map(|&chunk| Ok::<_, Infallible>(Frame::data(chunk))),
            )
        };
        group.throughput(Throughput::Bytes(total as u64));

        group.bench_function(BenchmarkId::new("aggregate", name), |b| {
            b.iter(|| {
                rt.block_on(async {
                    let buf = BodyExt::collect(body()).await.unwrap().aggregate();
                    assert_eq!(buf.remaining(), total);
                });
            });
        });

        group.bench_function(BenchmarkId::new("manual_into_vec", name), |b| {
            b.iter(|| {
                rt.block_on(async {
                    let mut body = body();
                    let mut vec = Vec::new();
                    while let Some(chunk) = body.next().await {
                        vec.extend_from_slice(chunk.unwrap().into_data().unwrap());
                    }
                    assert_eq!(vec.len(), total);
                });
            });
        });

        group.bench_function(BenchmarkId::new("to_bytes", name), |b| {
            b.iter(|| {
                rt.block_on(async {
                    let bytes = BodyExt::collect(body()).await.unwrap().to_bytes();
                    assert_eq!(bytes.len(), total);
                });
            });
        });
    }
}

criterion_group!(benches, body);
criterion_main!(benches);
