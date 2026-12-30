window.BENCHMARK_DATA = {
  "lastUpdate": 1798645059046,
  "repoUrl": "https://github.com/0x676e67/netty",
  "entries": {
    "end_to_end": [
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c91cfbd2f3d7ca76ec4498bcc6c2c6164023583",
          "message": "Add default feature and tracing logging",
          "timestamp": "2026-04-28T14:22:21+08:00",
          "tree_id": "c572260330a33718ddaf6ed11bc61b02030ca9de",
          "url": "https://github.com/0x676e67/netty/commit/5c91cfbd2f3d7ca76ec4498bcc6c2c6164023583"
        },
        "date": 1777357829384,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68834,
            "range": "卤 2024.42",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3906983,
            "range": "卤 136817.52",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20574,
            "range": "卤 438.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22796,
            "range": "卤 449.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33172,
            "range": "卤 557.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101514,
            "range": "卤 1409.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000014,
            "range": "卤 2917.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86656,
            "range": "卤 1644.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 19867286,
            "range": "卤 8311315.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32000909,
            "range": "卤 8245052.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7407201,
            "range": "卤 156283.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49184892,
            "range": "卤 722910.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50693018,
            "range": "卤 956732.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5364005,
            "range": "卤 155334.46",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91f8bcc881aa9d438a3a1b8ce462f2d49d5c9142",
          "message": "Bump actions/cache from 3 to 5 (#3)\n\nBumps [actions/cache](https://github.com/actions/cache) from 3 to 5.\n- [Release notes](https://github.com/actions/cache/releases)\n- [Changelog](https://github.com/actions/cache/blob/main/RELEASES.md)\n- [Commits](https://github.com/actions/cache/compare/v3...v5)\n\n---\nupdated-dependencies:\n- dependency-name: actions/cache\n  dependency-version: '5'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-28T14:43:08+08:00",
          "tree_id": "33315d82ad4b3fb1f768e59ddfd2690afe37724a",
          "url": "https://github.com/0x676e67/netty/commit/91f8bcc881aa9d438a3a1b8ce462f2d49d5c9142"
        },
        "date": 1777358762522,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69605,
            "range": "卤 1351.71",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4086904,
            "range": "卤 55054.16",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22103,
            "range": "卤 208.44",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23368,
            "range": "卤 240.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28266,
            "range": "卤 375.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 95115,
            "range": "卤 2698.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999982,
            "range": "卤 3144.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77430,
            "range": "卤 1505.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7893092,
            "range": "卤 545139.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7956744,
            "range": "卤 8182904.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7690568,
            "range": "卤 74492.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53855007,
            "range": "卤 946020.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52680277,
            "range": "卤 1069083.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5467542,
            "range": "卤 144058.22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7aa43cd197e5d27353cdf6c17c4299e9ce793bcc",
          "message": "Create README.md",
          "timestamp": "2026-04-28T14:52:01+08:00",
          "tree_id": "8a78936b01189c03edcf9a191d4a4e4f06378e05",
          "url": "https://github.com/0x676e67/netty/commit/7aa43cd197e5d27353cdf6c17c4299e9ce793bcc"
        },
        "date": 1777359301715,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69249,
            "range": "卤 1953.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4177784,
            "range": "卤 107493.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20308,
            "range": "卤 597.97",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22629,
            "range": "卤 591.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33322,
            "range": "卤 659.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101970,
            "range": "卤 1462.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000048,
            "range": "卤 7789.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86193,
            "range": "卤 2225.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7542784,
            "range": "卤 117794.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32002238,
            "range": "卤 8116885.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7378102,
            "range": "卤 176802.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49324960,
            "range": "卤 580104.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49326329,
            "range": "卤 418101.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5029301,
            "range": "卤 67767.77",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "edc728ce465e801fc82d14ca4d5a9b13bcaf60bd",
          "message": "Update README.md\n\nRemoved Crates.io badge from",
          "timestamp": "2026-04-28T14:55:01+08:00",
          "tree_id": "b183d21fc1772658d5cf71d45a5d3d96507679b5",
          "url": "https://github.com/0x676e67/netty/commit/edc728ce465e801fc82d14ca4d5a9b13bcaf60bd"
        },
        "date": 1777359470045,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69129,
            "range": "卤 1495.05",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4165205,
            "range": "卤 262936.06",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20974,
            "range": "卤 424.46",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23519,
            "range": "卤 420.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33276,
            "range": "卤 963.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 99953,
            "range": "卤 2194.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000231,
            "range": "卤 11064.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86042,
            "range": "卤 1583.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7375993,
            "range": "卤 124474.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7378299,
            "range": "卤 82008.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7188346,
            "range": "卤 90272.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 90105730,
            "range": "卤 527894.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 47765722,
            "range": "卤 804004.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4928030,
            "range": "卤 100323.22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "155bd1d2a496aff42bfed4a123527306b3f569ee",
          "message": "Update README.md",
          "timestamp": "2026-04-28T14:56:41+08:00",
          "tree_id": "f51651d8e82f3839b767bd735c1ca13a1fe27d2a",
          "url": "https://github.com/0x676e67/netty/commit/155bd1d2a496aff42bfed4a123527306b3f569ee"
        },
        "date": 1777359578281,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69462,
            "range": "卤 974.91",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4402981,
            "range": "卤 309785.65",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20795,
            "range": "卤 402.88",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23001,
            "range": "卤 339.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33568,
            "range": "卤 1036.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102068,
            "range": "卤 13584.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000065,
            "range": "卤 6615.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86636,
            "range": "卤 2219.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7638078,
            "range": "卤 114690.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32422410,
            "range": "卤 8418467.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7572327,
            "range": "卤 134952.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 50904857,
            "range": "卤 576911.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51727466,
            "range": "卤 2105502.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5506508,
            "range": "卤 58984.38",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9a965faca422aef072ac80871ac547a1b54f209",
          "message": "Update Cargo.toml",
          "timestamp": "2026-04-28T15:56:16+08:00",
          "tree_id": "50be68345f1d2e5d9e9e4cf857e799f7d0be1f55",
          "url": "https://github.com/0x676e67/netty/commit/d9a965faca422aef072ac80871ac547a1b54f209"
        },
        "date": 1777363146720,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 51341,
            "range": "卤 770.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3509615,
            "range": "卤 515676.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17054,
            "range": "卤 151.16",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18037,
            "range": "卤 285.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21912,
            "range": "卤 554.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75373,
            "range": "卤 1508.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999997,
            "range": "卤 5848.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62777,
            "range": "卤 891.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 6474824,
            "range": "卤 500773.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 31001793,
            "range": "卤 8156481.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6281596,
            "range": "卤 133240.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 41921736,
            "range": "卤 930845.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 42152142,
            "range": "卤 705053.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4280133,
            "range": "卤 219885.95",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60d573fe90953a09e3c22361f5f157cdb3e72996",
          "message": "test: update tests (#4)",
          "timestamp": "2026-04-28T20:45:09+08:00",
          "tree_id": "ed75d54eec55e9dfe46f6887436ef1725943eb26",
          "url": "https://github.com/0x676e67/netty/commit/60d573fe90953a09e3c22361f5f157cdb3e72996"
        },
        "date": 1777380505232,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 48500,
            "range": "卤 841.85",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3233143,
            "range": "卤 119585.71",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17064,
            "range": "卤 357.70",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18505,
            "range": "卤 148.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22580,
            "range": "卤 293.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 72029,
            "range": "卤 1470.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000062,
            "range": "卤 15530.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 64121,
            "range": "卤 806.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 6265184,
            "range": "卤 79543.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6150882,
            "range": "卤 45873.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6083107,
            "range": "卤 106210.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 82999765,
            "range": "卤 996440.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 42482610,
            "range": "卤 2592808.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4355440,
            "range": "卤 52878.65",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ed3f407ff24af82d0444f7246c0a6f4231c1996",
          "message": "feat(rt): runtime-agnostic (#5)",
          "timestamp": "2026-04-28T21:14:14+08:00",
          "tree_id": "a8f7aa9a7decd95177e43a9472a2c4efe98882e7",
          "url": "https://github.com/0x676e67/netty/commit/8ed3f407ff24af82d0444f7246c0a6f4231c1996"
        },
        "date": 1777382233873,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69276,
            "range": "卤 2640.47",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4318045,
            "range": "卤 580158.94",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20690,
            "range": "卤 544.35",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23062,
            "range": "卤 365.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32931,
            "range": "卤 810.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101406,
            "range": "卤 2913.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000251,
            "range": "卤 8274.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86557,
            "range": "卤 1612.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 19878146,
            "range": "卤 8313227.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 40022128,
            "range": "卤 8445694.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7545680,
            "range": "卤 116052.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53742692,
            "range": "卤 463873.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51015042,
            "range": "卤 525309.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5407952,
            "range": "卤 71507.75",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "42c5f98d986df84b5e97eb4ab665db0bd5729e4e",
          "message": "remove unused mod",
          "timestamp": "2026-04-28T21:22:31+08:00",
          "tree_id": "b1e712284cde8173f80360182a1ac7dc4f0b796b",
          "url": "https://github.com/0x676e67/netty/commit/42c5f98d986df84b5e97eb4ab665db0bd5729e4e"
        },
        "date": 1777382732840,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69790,
            "range": "卤 1165.60",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4028198,
            "range": "卤 231902.05",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20636,
            "range": "卤 799.83",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22874,
            "range": "卤 655.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33821,
            "range": "卤 1162.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101464,
            "range": "卤 3771.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999863,
            "range": "卤 11105.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86990,
            "range": "卤 3185.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 23998059,
            "range": "卤 8310747.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32257263,
            "range": "卤 8726001.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7563146,
            "range": "卤 101998.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 91001117,
            "range": "卤 2035947.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51926987,
            "range": "卤 888110.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5123017,
            "range": "卤 73434.92",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "8fd6035f022a0b835e7e30542737865242cc3dc6",
          "message": "remove parking_lot",
          "timestamp": "2026-04-28T21:27:00+08:00",
          "tree_id": "16f7ad4eede31dffb9a28a66752d4a35e5e34c48",
          "url": "https://github.com/0x676e67/netty/commit/8fd6035f022a0b835e7e30542737865242cc3dc6"
        },
        "date": 1777383008225,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 71154,
            "range": "卤 2013.38",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3951245,
            "range": "卤 294884.32",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20920,
            "range": "卤 549.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23409,
            "range": "卤 851.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33920,
            "range": "卤 2623.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101320,
            "range": "卤 2419.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000227,
            "range": "卤 6201.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 87415,
            "range": "卤 1810.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7651419,
            "range": "卤 16253798.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7637495,
            "range": "卤 139186.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7482908,
            "range": "卤 105555.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 50249631,
            "range": "卤 966303.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49193213,
            "range": "卤 1189337.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5188543,
            "range": "卤 8127868.85",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7eb58470a2951cfd89b711797509315e3be79993",
          "message": "feat(ext): add `ext::on_informational()` callback extension (#6)",
          "timestamp": "2026-04-29T11:56:53+08:00",
          "tree_id": "20e105fe3ab1c79f2fce263307e61ee9dd9a37de",
          "url": "https://github.com/0x676e67/netty/commit/7eb58470a2951cfd89b711797509315e3be79993"
        },
        "date": 1777435191691,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 71319,
            "range": "卤 3151.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4395561,
            "range": "卤 548023.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20796,
            "range": "卤 2732.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23461,
            "range": "卤 836.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34180,
            "range": "卤 1123.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 104194,
            "range": "卤 2261.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999946,
            "range": "卤 9236.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 89230,
            "range": "卤 1860.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7680723,
            "range": "卤 16401662.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7811273,
            "range": "卤 115517.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7628973,
            "range": "卤 264167.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 93000860,
            "range": "卤 2113978.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53925447,
            "range": "卤 708826.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5438868,
            "range": "卤 92563.82",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97cd5e2b4e7772ea15692a63240538c36958c801",
          "message": "update package description in Cargo.toml",
          "timestamp": "2026-04-29T14:11:32+08:00",
          "tree_id": "88ddceebb925b6b18a5034baffb8a3bf8a7eeb80",
          "url": "https://github.com/0x676e67/netty/commit/97cd5e2b4e7772ea15692a63240538c36958c801"
        },
        "date": 1777443286420,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68219,
            "range": "卤 1740.03",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4429324,
            "range": "卤 268311.89",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20644,
            "range": "卤 626.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23110,
            "range": "卤 859.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33418,
            "range": "卤 529.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101058,
            "range": "卤 2584.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000291,
            "range": "卤 41764.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86503,
            "range": "卤 2117.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 23985731,
            "range": "卤 8425967.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7599408,
            "range": "卤 97590.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7355561,
            "range": "卤 133508.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 93995533,
            "range": "卤 995880.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51675207,
            "range": "卤 2292755.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5226415,
            "range": "卤 93723.83",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e03d484424f61262d3dad056791bf925cb6ae6ad",
          "message": "Update README.md",
          "timestamp": "2026-04-29T14:12:21+08:00",
          "tree_id": "23fb06f991c9f08e202be82fbd78c5f0e0c3bdd9",
          "url": "https://github.com/0x676e67/netty/commit/e03d484424f61262d3dad056791bf925cb6ae6ad"
        },
        "date": 1777443315848,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 61757,
            "range": "卤 1220.77",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4075051,
            "range": "卤 76999.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22142,
            "range": "卤 2278.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23347,
            "range": "卤 527.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28226,
            "range": "卤 370.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 91202,
            "range": "卤 1879.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999955,
            "range": "卤 3470.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77831,
            "range": "卤 1632.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 24182053,
            "range": "卤 8358199.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32659871,
            "range": "卤 8158989.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7704334,
            "range": "卤 77771.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 54716266,
            "range": "卤 658505.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54213007,
            "range": "卤 462519.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5521060,
            "range": "卤 34388.42",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9eb860f2a9fd2f6ce927bdde701ff9ad6b393be1",
          "message": "feat(ext): add `ext::on_preserve_header()` callback extension (#7)",
          "timestamp": "2026-04-29T14:14:47+08:00",
          "tree_id": "d993343cbfdd22857026e92b3c04e30cadcf390a",
          "url": "https://github.com/0x676e67/netty/commit/9eb860f2a9fd2f6ce927bdde701ff9ad6b393be1"
        },
        "date": 1777443479113,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68509,
            "range": "卤 2644.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4420239,
            "range": "卤 161771.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20664,
            "range": "卤 530.32",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22936,
            "range": "卤 936.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33711,
            "range": "卤 594.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101932,
            "range": "卤 1292.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000299,
            "range": "卤 3617.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86294,
            "range": "卤 1713.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7669044,
            "range": "卤 16371452.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32518863,
            "range": "卤 8400999.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7591577,
            "range": "卤 102899.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 50809144,
            "range": "卤 41510131.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52837756,
            "range": "卤 856262.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5104308,
            "range": "卤 74518.12",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "cbba4237df73d945998ea45d8032d2e908b2a382",
          "message": "remove unused mod",
          "timestamp": "2026-04-29T14:51:31+08:00",
          "tree_id": "7a20b38d5c58ad7603edfd43ff1fc88eb8f6f929",
          "url": "https://github.com/0x676e67/netty/commit/cbba4237df73d945998ea45d8032d2e908b2a382"
        },
        "date": 1777445665282,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69551,
            "range": "卤 1527.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4068592,
            "range": "卤 79678.88",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20494,
            "range": "卤 269.06",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22788,
            "range": "卤 583.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33562,
            "range": "卤 814.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100780,
            "range": "卤 2155.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000270,
            "range": "卤 5535.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86422,
            "range": "卤 2670.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7582585,
            "range": "卤 16376015.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7575131,
            "range": "卤 181049.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7437867,
            "range": "卤 142082.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 91197211,
            "range": "卤 24632111.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50204233,
            "range": "卤 1924890.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5165428,
            "range": "卤 76247.58",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "fd289908151f3e802eca415107df4575412962e7",
          "message": "ci: release-plz",
          "timestamp": "2026-04-29T15:34:57+08:00",
          "tree_id": "a14e5cb770b4f40531e730f80b0288d9b81ad4b1",
          "url": "https://github.com/0x676e67/netty/commit/fd289908151f3e802eca415107df4575412962e7"
        },
        "date": 1777448257051,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68574,
            "range": "卤 790.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4006046,
            "range": "卤 97979.73",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20140,
            "range": "卤 410.83",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22441,
            "range": "卤 496.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32856,
            "range": "卤 632.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 99416,
            "range": "卤 2344.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000071,
            "range": "卤 41411.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85138,
            "range": "卤 1507.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7468779,
            "range": "卤 95155.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32001451,
            "range": "卤 8236291.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7448616,
            "range": "卤 167384.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49421220,
            "range": "卤 388979.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49534291,
            "range": "卤 8097586.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5129574,
            "range": "卤 64361.48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "345948a182b68c05cd74b2f96be2816f853e631b",
          "message": "chore: release v0.1.0 (#8)",
          "timestamp": "2026-04-29T16:24:16+08:00",
          "tree_id": "f894814a3a7eff69dea048a58aad174a03f63cda",
          "url": "https://github.com/0x676e67/netty/commit/345948a182b68c05cd74b2f96be2816f853e631b"
        },
        "date": 1777451238880,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70142,
            "range": "卤 1031.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4176299,
            "range": "卤 244382.70",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20560,
            "range": "卤 298.43",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23150,
            "range": "卤 9777.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33816,
            "range": "卤 912.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101142,
            "range": "卤 7080.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999966,
            "range": "卤 4605.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86823,
            "range": "卤 1247.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 19886048,
            "range": "卤 8326030.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32045325,
            "range": "卤 8285450.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7265290,
            "range": "卤 78504.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 91213064,
            "range": "卤 1007035.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52424168,
            "range": "卤 1481233.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5195888,
            "range": "卤 162993.47",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "702f3439ac113cbca020daa08f49d08a8db829d8",
          "message": "refactor(ext): rename method to `call_visit` and clarify its purpose (#10)",
          "timestamp": "2026-04-29T23:28:16+08:00",
          "tree_id": "97ac21861c35261ff1342019211a5b32965cdb85",
          "url": "https://github.com/0x676e67/netty/commit/702f3439ac113cbca020daa08f49d08a8db829d8"
        },
        "date": 1777476680848,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 36870,
            "range": "卤 699.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4027667,
            "range": "卤 200275.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 11085,
            "range": "卤 207.32",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 12746,
            "range": "卤 208.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18602,
            "range": "卤 350.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 53318,
            "range": "卤 1263.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999946,
            "range": "卤 4761.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 65211,
            "range": "卤 852.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 4307799,
            "range": "卤 78860.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 28728897,
            "range": "卤 8185130.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4184208,
            "range": "卤 38885.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 33037557,
            "range": "卤 189572.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 32959738,
            "range": "卤 611233.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3372667,
            "range": "卤 62862.24",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2a67950cf81bfdadd538f820eb494c793341c15",
          "message": "Fix capitalization in package description",
          "timestamp": "2026-04-29T23:28:55+08:00",
          "tree_id": "68e52506f4e0977cc73236b15a057947eb281363",
          "url": "https://github.com/0x676e67/netty/commit/e2a67950cf81bfdadd538f820eb494c793341c15"
        },
        "date": 1777476707324,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 77610,
            "range": "卤 1602.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3995584,
            "range": "卤 57944.38",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20041,
            "range": "卤 684.41",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22571,
            "range": "卤 526.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32938,
            "range": "卤 1168.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106786,
            "range": "卤 2878.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000025,
            "range": "卤 4331.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85757,
            "range": "卤 1438.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 24034482,
            "range": "卤 8394034.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7899785,
            "range": "卤 99407.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7689758,
            "range": "卤 79742.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49239876,
            "range": "卤 372627.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51214013,
            "range": "卤 335910.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5290102,
            "range": "卤 40700.28",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7fd0c8939fc3041f855eda616ef59f8b6d9df924",
          "message": "chore: release v0.2.0 (#11)",
          "timestamp": "2026-04-29T23:34:00+08:00",
          "tree_id": "f5d8e2fcfc1ed2e6421b8b1b17b0f5cd1afac265",
          "url": "https://github.com/0x676e67/netty/commit/7fd0c8939fc3041f855eda616ef59f8b6d9df924"
        },
        "date": 1777477048895,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 63138,
            "range": "卤 1040.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4403828,
            "range": "卤 245502.33",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22302,
            "range": "卤 296.99",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23471,
            "range": "卤 312.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28253,
            "range": "卤 1056.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 91755,
            "range": "卤 1463.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000300,
            "range": "卤 35476.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 76962,
            "range": "卤 1208.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7889642,
            "range": "卤 125151.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32689030,
            "range": "卤 8130040.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7672815,
            "range": "卤 85361.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 95594139,
            "range": "卤 2000542.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55886302,
            "range": "卤 654205.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5598728,
            "range": "卤 93089.76",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95348235400e630cfa9a876c162e34c60cff0e4e",
          "message": "docs(body): fix docs build (#12)",
          "timestamp": "2026-04-30T00:02:53+08:00",
          "tree_id": "6cc4c4bed3a0fbeb80e6bb9fa4dccf00abc2e858",
          "url": "https://github.com/0x676e67/netty/commit/95348235400e630cfa9a876c162e34c60cff0e4e"
        },
        "date": 1777478736110,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68451,
            "range": "卤 1194.59",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4042726,
            "range": "卤 183729.87",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20692,
            "range": "卤 333.23",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23114,
            "range": "卤 327.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32953,
            "range": "卤 933.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100698,
            "range": "卤 2741.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999775,
            "range": "卤 7892.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 87129,
            "range": "卤 1587.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7598402,
            "range": "卤 130334.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32285313,
            "range": "卤 8429047.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7289920,
            "range": "卤 97439.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49731070,
            "range": "卤 909191.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52247457,
            "range": "卤 392010.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5140526,
            "range": "卤 98403.09",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "791d5bc4d83263457d7a9b5d28ea752bb881d6ad",
          "message": "fmt",
          "timestamp": "2026-04-30T00:02:35+08:00",
          "tree_id": "366df0c09944651dfa6867469a684af91c260364",
          "url": "https://github.com/0x676e67/netty/commit/791d5bc4d83263457d7a9b5d28ea752bb881d6ad"
        },
        "date": 1777478759005,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70480,
            "range": "卤 2269.26",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4532439,
            "range": "卤 328419.97",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20424,
            "range": "卤 681.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22748,
            "range": "卤 844.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34131,
            "range": "卤 3219.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102361,
            "range": "卤 1960.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999989,
            "range": "卤 6493.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86360,
            "range": "卤 2168.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 23841020,
            "range": "卤 8273279.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32408389,
            "range": "卤 8425687.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7438064,
            "range": "卤 157476.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49452660,
            "range": "卤 807234.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52111049,
            "range": "卤 498415.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5198823,
            "range": "卤 77771.76",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "522250d6e84fa410cfc99a8dfc49bfb436e1e4b8",
          "message": "chore: release v0.2.1 (#13)",
          "timestamp": "2026-04-30T00:09:43+08:00",
          "tree_id": "e87930a7ccf873c8bfc699a773c417fed0f6b235",
          "url": "https://github.com/0x676e67/netty/commit/522250d6e84fa410cfc99a8dfc49bfb436e1e4b8"
        },
        "date": 1777479169825,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69579,
            "range": "卤 3228.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4475706,
            "range": "卤 394464.08",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20889,
            "range": "卤 367.90",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23165,
            "range": "卤 549.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34589,
            "range": "卤 737.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 103871,
            "range": "卤 4153.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000234,
            "range": "卤 40920.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 87269,
            "range": "卤 1820.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 24010427,
            "range": "卤 8354412.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7814937,
            "range": "卤 262321.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7543100,
            "range": "卤 98729.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 51733600,
            "range": "卤 706777.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54573172,
            "range": "卤 908257.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5408218,
            "range": "卤 167592.41",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e207fc580858217995f09fd0a6dbd63d6faf5fca",
          "message": "Update README.md",
          "timestamp": "2026-05-07T07:43:14+08:00",
          "tree_id": "ef950df74f3dd5ab0ba1c81446d764986cea8a91",
          "url": "https://github.com/0x676e67/netty/commit/e207fc580858217995f09fd0a6dbd63d6faf5fca"
        },
        "date": 1778111168916,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 52569,
            "range": "卤 1199.79",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3212821,
            "range": "卤 156266.06",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17207,
            "range": "卤 203.20",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18224,
            "range": "卤 227.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22007,
            "range": "卤 491.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 71147,
            "range": "卤 658.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000047,
            "range": "卤 20108.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62876,
            "range": "卤 856.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 6317564,
            "range": "卤 78597.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6355304,
            "range": "卤 80842.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5936446,
            "range": "卤 42825.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 82998606,
            "range": "卤 1197199.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 41877673,
            "range": "卤 644095.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4415165,
            "range": "卤 30821.62",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9bc4a72495cd058332958475b8bf0b91a95b3707",
          "message": "fix(http2): do not reserve capacity before body data is available (#15)\n\n* fix(http2): do not reserve capacity before body data is available\n\n* fmt",
          "timestamp": "2026-05-08T18:21:22+08:00",
          "tree_id": "cb9fbc145f6399ddf4e64be288910080b5c6c224",
          "url": "https://github.com/0x676e67/netty/commit/9bc4a72495cd058332958475b8bf0b91a95b3707"
        },
        "date": 1778235858818,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 62482,
            "range": "卤 1477.93",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4445542,
            "range": "卤 915344.38",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22172,
            "range": "卤 1276.39",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23525,
            "range": "卤 1222.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28147,
            "range": "卤 522.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 90975,
            "range": "卤 987.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999995,
            "range": "卤 25068.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 76891,
            "range": "卤 1115.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16123990,
            "range": "卤 16395310.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24445204,
            "range": "卤 8242170.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7831967,
            "range": "卤 175337.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 54327741,
            "range": "卤 1037173.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55729159,
            "range": "卤 742091.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5514346,
            "range": "卤 126473.50",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9bc4a72495cd058332958475b8bf0b91a95b3707",
          "message": "fix(http2): do not reserve capacity before body data is available (#15)\n\n* fix(http2): do not reserve capacity before body data is available\n\n* fmt",
          "timestamp": "2026-05-08T18:21:22+08:00",
          "tree_id": "cb9fbc145f6399ddf4e64be288910080b5c6c224",
          "url": "https://github.com/0x676e67/netty/commit/9bc4a72495cd058332958475b8bf0b91a95b3707"
        },
        "date": 1778236096706,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 62885,
            "range": "卤 992.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4111883,
            "range": "卤 88645.93",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22083,
            "range": "卤 269.52",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23284,
            "range": "卤 233.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28521,
            "range": "卤 874.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 92299,
            "range": "卤 1642.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000057,
            "range": "卤 3628.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78933,
            "range": "卤 1158.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16115274,
            "range": "卤 16372729.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32278433,
            "range": "卤 8439114.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7643699,
            "range": "卤 46180.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53547501,
            "range": "卤 717416.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 56854476,
            "range": "卤 673271.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5598264,
            "range": "卤 48046.15",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80ee670647b211b15392561bc291453dcef009ac",
          "message": "revert: \"build(deps): reduce dependency on futures-channel\" (#16)",
          "timestamp": "2026-05-08T20:50:09+08:00",
          "tree_id": "400c9b158fdfffb4aca0ccc99d7a8f7aa32e051d",
          "url": "https://github.com/0x676e67/netty/commit/80ee670647b211b15392561bc291453dcef009ac"
        },
        "date": 1778244766522,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 63043,
            "range": "卤 832.04",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4239450,
            "range": "卤 354410.69",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22171,
            "range": "卤 1009.70",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23533,
            "range": "卤 293.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 27791,
            "range": "卤 262.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 96456,
            "range": "卤 1668.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999680,
            "range": "卤 6911.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77876,
            "range": "卤 1420.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16481935,
            "range": "卤 16630993.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7806082,
            "range": "卤 193852.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7677956,
            "range": "卤 238561.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 54221929,
            "range": "卤 953326.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54750245,
            "range": "卤 1131912.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5631368,
            "range": "卤 189271.62",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03a1652c4a062a6fd6e01f1edd6947a2cf240538",
          "message": "chore: release v0.2.2 (#14)",
          "timestamp": "2026-05-08T21:25:30+08:00",
          "tree_id": "c7489dd31aa21c0c5a64ced641735364773576bd",
          "url": "https://github.com/0x676e67/netty/commit/03a1652c4a062a6fd6e01f1edd6947a2cf240538"
        },
        "date": 1778246907391,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68168,
            "range": "卤 1646.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4309710,
            "range": "卤 98464.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22246,
            "range": "卤 304.47",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23395,
            "range": "卤 5374.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28244,
            "range": "卤 526.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 95756,
            "range": "卤 3075.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999998,
            "range": "卤 5934.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 79622,
            "range": "卤 1307.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16477600,
            "range": "卤 16567999.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 28863478,
            "range": "卤 9077800.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7834844,
            "range": "卤 77303.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53808360,
            "range": "卤 1060034.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 56325385,
            "range": "卤 744674.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5652342,
            "range": "卤 56555.15",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b8c74da17c1262a0f7ac3595fbb3c622a74d554",
          "message": "crate: Add wreq-rt (#17)",
          "timestamp": "2026-05-11T00:40:54+08:00",
          "tree_id": "ceb28336d64e8e9fea3117f3bccf2ae2eee9e51c",
          "url": "https://github.com/0x676e67/netty/commit/5b8c74da17c1262a0f7ac3595fbb3c622a74d554"
        },
        "date": 1778431421000,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 64763,
            "range": "卤 8881.60",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4170870,
            "range": "卤 44941.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22003,
            "range": "卤 257.65",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23590,
            "range": "卤 1551.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28214,
            "range": "卤 452.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 91352,
            "range": "卤 1291.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000214,
            "range": "卤 4163.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77595,
            "range": "卤 1680.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16488430,
            "range": "卤 16491389.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24404301,
            "range": "卤 24808342.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7721485,
            "range": "卤 149421.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94998158,
            "range": "卤 726209.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55283752,
            "range": "卤 1231995.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5535062,
            "range": "卤 63237.12",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f1d6188572c0731fbbddb7ef0875127250d087f",
          "message": "Update Cargo.toml",
          "timestamp": "2026-05-11T00:42:21+08:00",
          "tree_id": "9eac54099476c5dfe2330a17e75cb46f822513c7",
          "url": "https://github.com/0x676e67/netty/commit/9f1d6188572c0731fbbddb7ef0875127250d087f"
        },
        "date": 1778431513945,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68039,
            "range": "卤 1195.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4140553,
            "range": "卤 36765.47",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22035,
            "range": "卤 355.55",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23490,
            "range": "卤 8622.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 27971,
            "range": "卤 338.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 91647,
            "range": "卤 1226.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000135,
            "range": "卤 3453.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77842,
            "range": "卤 1528.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7971547,
            "range": "卤 125748.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7886627,
            "range": "卤 122176.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7702044,
            "range": "卤 180381.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53709653,
            "range": "卤 1006397.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52713697,
            "range": "卤 905042.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5544324,
            "range": "卤 8159323.96",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ccd6d6bcbbdf7fce2706ea95eaca4ce140101cbb",
          "message": "Update rust-toolchain",
          "timestamp": "2026-05-11T00:43:57+08:00",
          "tree_id": "9eac54099476c5dfe2330a17e75cb46f822513c7",
          "url": "https://github.com/0x676e67/netty/commit/ccd6d6bcbbdf7fce2706ea95eaca4ce140101cbb"
        },
        "date": 1778431598610,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70686,
            "range": "卤 2214.79",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4283115,
            "range": "卤 136876.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21002,
            "range": "卤 505.38",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23581,
            "range": "卤 530.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34169,
            "range": "卤 948.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105504,
            "range": "卤 3452.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000036,
            "range": "卤 4325.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 87675,
            "range": "卤 1271.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 32003112,
            "range": "卤 16521759.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7642486,
            "range": "卤 151919.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7505762,
            "range": "卤 95826.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 50087116,
            "range": "卤 370595.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50976131,
            "range": "卤 1003579.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5074420,
            "range": "卤 59284.55",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18a4aa406610e8ae22d045211aa8c0d979b941c4",
          "message": "Update rustfmt.toml",
          "timestamp": "2026-05-11T00:44:17+08:00",
          "tree_id": "9edcba650b9b28f2a34f3652d72554cd829223a9",
          "url": "https://github.com/0x676e67/netty/commit/18a4aa406610e8ae22d045211aa8c0d979b941c4"
        },
        "date": 1778431663419,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 48745,
            "range": "卤 469.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4025737,
            "range": "卤 332241.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17256,
            "range": "卤 180.45",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18254,
            "range": "卤 418.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21910,
            "range": "卤 705.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 70523,
            "range": "卤 7310.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000024,
            "range": "卤 29011.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62740,
            "range": "卤 1380.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14443379,
            "range": "卤 16463913.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6109394,
            "range": "卤 63399.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5998563,
            "range": "卤 85453.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 83999349,
            "range": "卤 1222966.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43032539,
            "range": "卤 589407.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4393393,
            "range": "卤 484892.27",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c24168dff4db333e472d19456bb8d8c4937f4528",
          "message": "Update LICENSE",
          "timestamp": "2026-05-11T00:44:50+08:00",
          "tree_id": "f43044f4101f24fe796eca8c6db487cd2abd29f4",
          "url": "https://github.com/0x676e67/netty/commit/c24168dff4db333e472d19456bb8d8c4937f4528"
        },
        "date": 1778431666664,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 66348,
            "range": "卤 7226.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4216940,
            "range": "卤 74099.46",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21739,
            "range": "卤 198.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23238,
            "range": "卤 302.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28482,
            "range": "卤 413.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 91971,
            "range": "卤 4907.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999964,
            "range": "卤 27868.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78806,
            "range": "卤 1096.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 8009229,
            "range": "卤 103504.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8182994,
            "range": "卤 238102.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8106118,
            "range": "卤 87210.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 96598418,
            "range": "卤 1000069.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55375295,
            "range": "卤 692736.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5462753,
            "range": "卤 47302.31",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b66f548c39a8a5040bde90f5f7c102c9b2e076b8",
          "message": "Update .gitignore",
          "timestamp": "2026-05-11T00:45:47+08:00",
          "tree_id": "4b97eff030f5b4012dfa8451023a7faa2ba02292",
          "url": "https://github.com/0x676e67/netty/commit/b66f548c39a8a5040bde90f5f7c102c9b2e076b8"
        },
        "date": 1778431714743,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68704,
            "range": "卤 2039.48",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4198961,
            "range": "卤 153320.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20917,
            "range": "卤 461.85",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22986,
            "range": "卤 521.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32827,
            "range": "卤 906.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 99612,
            "range": "卤 2482.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000110,
            "range": "卤 6820.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86038,
            "range": "卤 1034.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15934060,
            "range": "卤 16571129.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24047581,
            "range": "卤 8291953.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7482225,
            "range": "卤 141930.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 51399924,
            "range": "卤 13024835.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50174923,
            "range": "卤 555102.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5218305,
            "range": "卤 208555.74",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4fe465f602238c2ad8eef8621bf28fc324e98f7c",
          "message": "Update ci.yml",
          "timestamp": "2026-05-11T00:46:19+08:00",
          "tree_id": "77243dfabede7379c598f7cd22e03e114022e301",
          "url": "https://github.com/0x676e67/netty/commit/4fe465f602238c2ad8eef8621bf28fc324e98f7c"
        },
        "date": 1778431764086,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69554,
            "range": "卤 928.38",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4114763,
            "range": "卤 249952.35",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20634,
            "range": "卤 399.89",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22800,
            "range": "卤 502.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33052,
            "range": "卤 1355.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 103322,
            "range": "卤 2948.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000024,
            "range": "卤 8067.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86140,
            "range": "卤 3839.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15825903,
            "range": "卤 16296731.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 23888977,
            "range": "卤 16362728.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7589223,
            "range": "卤 149478.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 92997912,
            "range": "卤 1005951.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49839177,
            "range": "卤 1205355.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5260169,
            "range": "卤 81961.71",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac182ca76a83b922594ef92f1ae17ddd70ef84ab",
          "message": "fmt Cargo.toml",
          "timestamp": "2026-05-11T00:47:27+08:00",
          "tree_id": "6a86d0f4c921690d288c74e77da780ed1708bbca",
          "url": "https://github.com/0x676e67/netty/commit/ac182ca76a83b922594ef92f1ae17ddd70ef84ab"
        },
        "date": 1778431801402,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 67860,
            "range": "卤 740.59",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3979953,
            "range": "卤 202065.66",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 19857,
            "range": "卤 411.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 21836,
            "range": "卤 561.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32761,
            "range": "卤 568.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100446,
            "range": "卤 2650.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999897,
            "range": "卤 11261.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86915,
            "range": "卤 2134.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7597063,
            "range": "卤 183825.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 31762994,
            "range": "卤 16330481.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7326495,
            "range": "卤 121604.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49384287,
            "range": "卤 1177173.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51449220,
            "range": "卤 751237.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5069869,
            "range": "卤 125807.15",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ea795de81e2c4f5db22cc5219ad6437e6a6eb3c",
          "message": "fmt Cargo.toml",
          "timestamp": "2026-05-11T00:47:57+08:00",
          "tree_id": "03d4c4fbbc7b4d8eb790c72b586120a09f73022c",
          "url": "https://github.com/0x676e67/netty/commit/3ea795de81e2c4f5db22cc5219ad6437e6a6eb3c"
        },
        "date": 1778431868368,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 62815,
            "range": "卤 1041.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4203300,
            "range": "卤 45781.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21984,
            "range": "卤 225.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23243,
            "range": "卤 391.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28235,
            "range": "卤 419.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 91591,
            "range": "卤 1625.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000088,
            "range": "卤 20384.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78139,
            "range": "卤 2010.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16114720,
            "range": "卤 16414677.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24342180,
            "range": "卤 16377499.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7702178,
            "range": "卤 93508.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94800380,
            "range": "卤 796870.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53363903,
            "range": "卤 781674.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5432855,
            "range": "卤 129298.68",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "65659ad9a503b78736f79bba3ee51f138106dccf",
          "message": "chore: Add homepage",
          "timestamp": "2026-05-11T00:53:54+08:00",
          "tree_id": "2e9c02ef9443966edf6c8b312260bf3b26b16b2e",
          "url": "https://github.com/0x676e67/netty/commit/65659ad9a503b78736f79bba3ee51f138106dccf"
        },
        "date": 1778432215704,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68826,
            "range": "卤 1574.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4096709,
            "range": "卤 64693.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20536,
            "range": "卤 359.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22734,
            "range": "卤 450.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32808,
            "range": "卤 558.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101076,
            "range": "卤 2147.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999866,
            "range": "卤 5199.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86389,
            "range": "卤 1630.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15719138,
            "range": "卤 16338188.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7379110,
            "range": "卤 122769.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7341607,
            "range": "卤 129229.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 92198057,
            "range": "卤 916159.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50493013,
            "range": "卤 924995.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5058897,
            "range": "卤 53518.13",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "757e1947dd6b149ef19c56fb805e7f97ffa1fcd5",
          "message": "perf(rt): improve poll read (#19)\n\n* perf(rt): improve poll read\n\n* fmt",
          "timestamp": "2026-05-11T04:59:35+08:00",
          "tree_id": "62c138d054bd90d35e9f571bc2b0f44b9caa3f30",
          "url": "https://github.com/0x676e67/netty/commit/757e1947dd6b149ef19c56fb805e7f97ffa1fcd5"
        },
        "date": 1778446941261,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 64420,
            "range": "卤 908.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4244490,
            "range": "卤 289239.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22124,
            "range": "卤 186.58",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23266,
            "range": "卤 188.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28560,
            "range": "卤 640.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 92830,
            "range": "卤 3029.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000138,
            "range": "卤 5491.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78438,
            "range": "卤 1367.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16129616,
            "range": "卤 16441638.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 25119844,
            "range": "卤 8419172.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7826527,
            "range": "卤 147270.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53539641,
            "range": "卤 501429.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52882679,
            "range": "卤 793352.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5426552,
            "range": "卤 72797.18",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "ed0b5643ea7e24d6838ffd2fabc1e6a5474c5d5c",
          "message": "fmt deps",
          "timestamp": "2026-05-11T04:59:13+08:00",
          "tree_id": "a61c634f2b684ee813c2222362c75a7d49e2bea8",
          "url": "https://github.com/0x676e67/netty/commit/ed0b5643ea7e24d6838ffd2fabc1e6a5474c5d5c"
        },
        "date": 1778446950368,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 62499,
            "range": "卤 1350.04",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4269348,
            "range": "卤 147837.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22100,
            "range": "卤 280.21",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23415,
            "range": "卤 443.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28383,
            "range": "卤 713.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 92823,
            "range": "卤 1445.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000126,
            "range": "卤 20558.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78788,
            "range": "卤 2177.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16119852,
            "range": "卤 16395094.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 28514988,
            "range": "卤 12756778.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7672975,
            "range": "卤 78997.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94997488,
            "range": "卤 1416365.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55566135,
            "range": "卤 1782584.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5345504,
            "range": "卤 61871.77",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c3e97277cc84cc25761b03a485d0f98a5207c1c0",
          "message": "chore: release (#18)",
          "timestamp": "2026-05-11T05:03:29+08:00",
          "tree_id": "9b78f03cc7f1a22545005172029331797cd528ee",
          "url": "https://github.com/0x676e67/netty/commit/c3e97277cc84cc25761b03a485d0f98a5207c1c0"
        },
        "date": 1778447174705,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69608,
            "range": "卤 1022.88",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4005951,
            "range": "卤 88206.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21213,
            "range": "卤 533.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23444,
            "range": "卤 615.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34388,
            "range": "卤 1041.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102155,
            "range": "卤 1595.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000029,
            "range": "卤 6280.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86351,
            "range": "卤 2515.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15795252,
            "range": "卤 16267350.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7600417,
            "range": "卤 128515.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 15767536,
            "range": "卤 8214580.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49818467,
            "range": "卤 780331.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51511777,
            "range": "卤 546476.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5001915,
            "range": "卤 57433.95",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73ed8f5910b7e831c540c665842235315197e5b4",
          "message": "test(proto):  Add dropped conn send incomplete body test (#20)",
          "timestamp": "2026-05-13T07:07:40+08:00",
          "tree_id": "f1506ee279a93e089bd76b87bc1153c0787fb1ab",
          "url": "https://github.com/0x676e67/netty/commit/73ed8f5910b7e831c540c665842235315197e5b4"
        },
        "date": 1778627435309,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 62727,
            "range": "卤 895.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4195823,
            "range": "卤 171033.66",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22014,
            "range": "卤 195.43",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23225,
            "range": "卤 317.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28280,
            "range": "卤 767.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 91944,
            "range": "卤 2369.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000030,
            "range": "卤 44031.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 79423,
            "range": "卤 1088.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16289433,
            "range": "卤 16507889.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24555998,
            "range": "卤 28981942.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7761220,
            "range": "卤 178245.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 95003496,
            "range": "卤 598133.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55739120,
            "range": "卤 787349.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5494679,
            "range": "卤 52817.48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10de0709f4747715d517c2da1094b14eb0d3b89b",
          "message": "refactor(lib): replace unwraps with expects (#22)",
          "timestamp": "2026-05-20T08:57:25+08:00",
          "tree_id": "eabeba1cbb499b78dd55476baa49437b688f9110",
          "url": "https://github.com/0x676e67/netty/commit/10de0709f4747715d517c2da1094b14eb0d3b89b"
        },
        "date": 1779238822992,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68230,
            "range": "卤 2173.20",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4212986,
            "range": "卤 299314.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20335,
            "range": "卤 431.93",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22606,
            "range": "卤 548.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 31901,
            "range": "卤 695.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100316,
            "range": "卤 2324.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999722,
            "range": "卤 23083.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85389,
            "range": "卤 2540.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15796749,
            "range": "卤 16417660.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7611273,
            "range": "卤 163409.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7542065,
            "range": "卤 87445.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49779535,
            "range": "卤 802554.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49488490,
            "range": "卤 650502.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5184382,
            "range": "卤 60694.93",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e77be3078e930788284f792b8c0482a38fd26cb",
          "message": "refactor(lib):  use a panic_if_poisoned() helper for mutexes (#21)",
          "timestamp": "2026-05-20T08:57:14+08:00",
          "tree_id": "11da1d1f0855fc2195df79c17c6a05bad3e2951c",
          "url": "https://github.com/0x676e67/netty/commit/5e77be3078e930788284f792b8c0482a38fd26cb"
        },
        "date": 1779238846164,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 36619,
            "range": "卤 1054.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3948700,
            "range": "卤 171713.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 11297,
            "range": "卤 171.87",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 12805,
            "range": "卤 140.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18487,
            "range": "卤 637.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 52649,
            "range": "卤 1452.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000907,
            "range": "卤 25046.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 64856,
            "range": "卤 483.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12634091,
            "range": "卤 16406903.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4351186,
            "range": "卤 57890.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4174132,
            "range": "卤 58702.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 33334031,
            "range": "卤 305221.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 33541636,
            "range": "卤 357107.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3413056,
            "range": "卤 47366.99",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eddd30c5bb7b33569dfa8f755ef7d6f13b54ac74",
          "message": "chore: release (#23)",
          "timestamp": "2026-05-21T08:37:55+08:00",
          "tree_id": "965428ff5c0845770da494c5e222d3678771f31d",
          "url": "https://github.com/0x676e67/netty/commit/eddd30c5bb7b33569dfa8f755ef7d6f13b54ac74"
        },
        "date": 1779324070528,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70317,
            "range": "卤 1374.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4201592,
            "range": "卤 221356.39",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22074,
            "range": "卤 431.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23254,
            "range": "卤 284.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28069,
            "range": "卤 358.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 95785,
            "range": "卤 1396.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000020,
            "range": "卤 20952.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77460,
            "range": "卤 1260.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16115284,
            "range": "卤 16361243.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8017035,
            "range": "卤 41014182.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7817958,
            "range": "卤 99725.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 96995804,
            "range": "卤 1005121.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54494599,
            "range": "卤 1009859.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5463788,
            "range": "卤 96214.24",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eddd30c5bb7b33569dfa8f755ef7d6f13b54ac74",
          "message": "chore: release (#23)",
          "timestamp": "2026-05-21T08:37:55+08:00",
          "tree_id": "965428ff5c0845770da494c5e222d3678771f31d",
          "url": "https://github.com/0x676e67/netty/commit/eddd30c5bb7b33569dfa8f755ef7d6f13b54ac74"
        },
        "date": 1779497897678,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 67439,
            "range": "卤 8811.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4255942,
            "range": "卤 111658.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21812,
            "range": "卤 634.90",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22909,
            "range": "卤 240.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 27542,
            "range": "卤 476.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 95520,
            "range": "卤 1933.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999972,
            "range": "卤 4438.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77715,
            "range": "卤 1655.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16262898,
            "range": "卤 16603627.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24610080,
            "range": "卤 24993225.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7831453,
            "range": "卤 188725.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 96199346,
            "range": "卤 41613715.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54143826,
            "range": "卤 900915.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5678905,
            "range": "卤 74433.45",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6eaac5cad2d76691badfdc741250f96e8a6b1a36",
          "message": "test(client): fix misuse of `path_and_query` in CONNECT test (#25)",
          "timestamp": "2026-05-27T15:44:39+08:00",
          "tree_id": "568365c8ba0e21402f385cacbbfae5805303049a",
          "url": "https://github.com/0x676e67/netty/commit/6eaac5cad2d76691badfdc741250f96e8a6b1a36"
        },
        "date": 1779868056036,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 62707,
            "range": "卤 1058.17",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4237962,
            "range": "卤 162145.42",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22029,
            "range": "卤 317.11",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23394,
            "range": "卤 255.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28046,
            "range": "卤 293.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 92320,
            "range": "卤 3201.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000130,
            "range": "卤 41116.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77486,
            "range": "卤 1420.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16124052,
            "range": "卤 16427481.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 40797685,
            "range": "卤 41091240.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7723008,
            "range": "卤 95350.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53992091,
            "range": "卤 1042807.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 56676214,
            "range": "卤 434775.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5474065,
            "range": "卤 75619.46",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f6e5547c1c68801c32fad4f5b977feb40ffa821",
          "message": "Update README.md",
          "timestamp": "2026-05-27T16:58:57+08:00",
          "tree_id": "5c3a78b050681a3b307852c1b4685c3037640bd1",
          "url": "https://github.com/0x676e67/netty/commit/2f6e5547c1c68801c32fad4f5b977feb40ffa821"
        },
        "date": 1779872502293,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 62026,
            "range": "卤 926.45",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4143028,
            "range": "卤 42779.94",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22029,
            "range": "卤 211.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23378,
            "range": "卤 387.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 27850,
            "range": "卤 816.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 95144,
            "range": "卤 5034.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999822,
            "range": "卤 5448.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77779,
            "range": "卤 1395.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 8138683,
            "range": "卤 87907.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24355167,
            "range": "卤 16367805.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7943377,
            "range": "卤 163182.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 54713385,
            "range": "卤 670294.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54508724,
            "range": "卤 2134643.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5640782,
            "range": "卤 75122.42",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3e9bedd292fd19aae77fce914ff696cec874bc3",
          "message": "Update README.md",
          "timestamp": "2026-05-27T16:59:54+08:00",
          "tree_id": "8d965483d302af5e3ea074ca7ea9f8fc6b883f63",
          "url": "https://github.com/0x676e67/netty/commit/f3e9bedd292fd19aae77fce914ff696cec874bc3"
        },
        "date": 1779872571595,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68435,
            "range": "卤 1548.99",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4165991,
            "range": "卤 250429.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20294,
            "range": "卤 396.79",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22361,
            "range": "卤 634.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33213,
            "range": "卤 905.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101354,
            "range": "卤 1825.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000148,
            "range": "卤 27394.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 87451,
            "range": "卤 2108.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15817854,
            "range": "卤 16442254.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7706669,
            "range": "卤 114900.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7468390,
            "range": "卤 85739.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 92004951,
            "range": "卤 935158.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49776739,
            "range": "卤 924030.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5107558,
            "range": "卤 84471.84",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea56836fc1c110c56e914ef550c4b3206cc0a933",
          "message": "fix(http1): fix busy loop when peer half-closes and open body (#27)",
          "timestamp": "2026-05-31T13:49:33+08:00",
          "tree_id": "799fdedec809f87bab004fb2e3978995493132cc",
          "url": "https://github.com/0x676e67/netty/commit/ea56836fc1c110c56e914ef550c4b3206cc0a933"
        },
        "date": 1780206738973,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69340,
            "range": "卤 1213.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4519211,
            "range": "卤 382402.52",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20962,
            "range": "卤 396.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23299,
            "range": "卤 6675.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33285,
            "range": "卤 796.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101624,
            "range": "卤 1289.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999767,
            "range": "卤 7764.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86661,
            "range": "卤 1252.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15952341,
            "range": "卤 16512244.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7525934,
            "range": "卤 171459.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7399741,
            "range": "卤 160852.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49808371,
            "range": "卤 802523.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50161030,
            "range": "卤 227700.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5102817,
            "range": "卤 104472.83",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74aa79439c61b8f2d92395722614bdb440bbd729",
          "message": "chore: release (#26)",
          "timestamp": "2026-05-31T14:04:18+08:00",
          "tree_id": "5e1853596875be9374ff0f487ed6c3c2e29d8000",
          "url": "https://github.com/0x676e67/netty/commit/74aa79439c61b8f2d92395722614bdb440bbd729"
        },
        "date": 1780207654099,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 48055,
            "range": "卤 637.40",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3602753,
            "range": "卤 323895.84",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17196,
            "range": "卤 175.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 17366,
            "range": "卤 163.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21686,
            "range": "卤 313.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75786,
            "range": "卤 1814.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000159,
            "range": "卤 25493.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 63475,
            "range": "卤 974.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14470692,
            "range": "卤 16478513.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 14648263,
            "range": "卤 16672839.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6005987,
            "range": "卤 532208.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 84991170,
            "range": "卤 1115925.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43371627,
            "range": "卤 392665.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4289413,
            "range": "卤 38880.65",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dfb9106e2a4e6e3d779da3d62a3da471bbb5489e",
          "message": "fix(http1): flush buffered data before shutdown (#30)",
          "timestamp": "2026-06-24T18:58:58+08:00",
          "tree_id": "d26e23538f2bee82a2ea1a883d4c4221f9c504a3",
          "url": "https://github.com/0x676e67/netty/commit/dfb9106e2a4e6e3d779da3d62a3da471bbb5489e"
        },
        "date": 1782298913100,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68745,
            "range": "卤 716.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3972685,
            "range": "卤 184147.64",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20335,
            "range": "卤 720.52",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22642,
            "range": "卤 1007.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33132,
            "range": "卤 1366.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 99574,
            "range": "卤 1797.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999928,
            "range": "卤 5457.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86058,
            "range": "卤 2439.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15806736,
            "range": "卤 16363580.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32176396,
            "range": "卤 16344948.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7403541,
            "range": "卤 110362.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 50992627,
            "range": "卤 1351723.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50250455,
            "range": "卤 727984.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5137203,
            "range": "卤 349723.87",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74aa79439c61b8f2d92395722614bdb440bbd729",
          "message": "chore: release (#26)",
          "timestamp": "2026-05-31T14:04:18+08:00",
          "tree_id": "5e1853596875be9374ff0f487ed6c3c2e29d8000",
          "url": "https://github.com/0x676e67/netty/commit/74aa79439c61b8f2d92395722614bdb440bbd729"
        },
        "date": 1782300226542,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68070,
            "range": "卤 1881.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4078418,
            "range": "卤 61637.35",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20476,
            "range": "卤 654.43",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22548,
            "range": "卤 474.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32827,
            "range": "卤 1407.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100321,
            "range": "卤 2206.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000003,
            "range": "卤 2989.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84060,
            "range": "卤 2170.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15819234,
            "range": "卤 16394301.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7552834,
            "range": "卤 99633.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7566858,
            "range": "卤 112815.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49511836,
            "range": "卤 736910.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49308248,
            "range": "卤 750874.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5047988,
            "range": "卤 70350.65",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6481a17b03abaf205a88b39a0f8dd6c5e3b07033",
          "message": "chore(deps): bump actions/checkout from 6 to 7 (#29)\n\nBumps [actions/checkout](https://github.com/actions/checkout) from 6 to 7.\n- [Release notes](https://github.com/actions/checkout/releases)\n- [Changelog](https://github.com/actions/checkout/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/actions/checkout/compare/v6...v7)\n\n---\nupdated-dependencies:\n- dependency-name: actions/checkout\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-01T09:03:41+08:00",
          "tree_id": "ae81a01004880e111a2d5b27f9628f12be50a658",
          "url": "https://github.com/0x676e67/netty/commit/6481a17b03abaf205a88b39a0f8dd6c5e3b07033"
        },
        "date": 1782867999612,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 48081,
            "range": "卤 1061.88",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3464839,
            "range": "卤 293818.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17205,
            "range": "卤 174.73",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18230,
            "range": "卤 257.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 20824,
            "range": "卤 233.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 68031,
            "range": "卤 1211.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000027,
            "range": "卤 4071.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 60192,
            "range": "卤 836.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14074308,
            "range": "卤 16587286.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5961849,
            "range": "卤 41141762.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5831004,
            "range": "卤 115926.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 41776754,
            "range": "卤 1295618.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 40628972,
            "range": "卤 623734.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4146954,
            "range": "卤 62263.51",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d7e027a53117b628f95af29fc07bfca7fb4d727",
          "message": "chore(deps): bump actions/cache from 5 to 6 (#33)\n\nBumps [actions/cache](https://github.com/actions/cache) from 5 to 6.\n- [Release notes](https://github.com/actions/cache/releases)\n- [Changelog](https://github.com/actions/cache/blob/main/RELEASES.md)\n- [Commits](https://github.com/actions/cache/compare/v5...v6)\n\n---\nupdated-dependencies:\n- dependency-name: actions/cache\n  dependency-version: '6'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-01T09:03:28+08:00",
          "tree_id": "24f6741be1b6cae59ba581ddda80f80ba13dad24",
          "url": "https://github.com/0x676e67/netty/commit/0d7e027a53117b628f95af29fc07bfca7fb4d727"
        },
        "date": 1782868004444,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 67236,
            "range": "卤 1753.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3938366,
            "range": "卤 90441.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20759,
            "range": "卤 646.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22723,
            "range": "卤 738.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32640,
            "range": "卤 1426.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100726,
            "range": "卤 2247.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000021,
            "range": "卤 5110.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84836,
            "range": "卤 959.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15821116,
            "range": "卤 16345145.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7431588,
            "range": "卤 129502.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7365307,
            "range": "卤 165291.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 93007580,
            "range": "卤 1192105.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 48708408,
            "range": "卤 460634.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5245259,
            "range": "卤 62254.69",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "172d5ddab6935c8f0616db3e3b79378233359506",
          "message": "Modify Dependabot config for cargo updates",
          "timestamp": "2026-08-23T01:23:59+08:00",
          "tree_id": "901f71a2d47851906fce101ceb8ac6b7c894100b",
          "url": "https://github.com/0x676e67/netty/commit/172d5ddab6935c8f0616db3e3b79378233359506"
        },
        "date": 1787419628477,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 63802,
            "range": "卤 1411.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4916937,
            "range": "卤 359221.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 23456,
            "range": "卤 481.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24906,
            "range": "卤 299.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 29680,
            "range": "卤 591.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 97129,
            "range": "卤 1607.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999994,
            "range": "卤 5588.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77547,
            "range": "卤 1076.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16797646,
            "range": "卤 16423647.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 29379889,
            "range": "卤 8429657.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8364019,
            "range": "卤 220176.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 60320341,
            "range": "卤 2498120.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 58475924,
            "range": "卤 1356188.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 6030154,
            "range": "卤 135845.52",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4af3c7784a945da7ee89d843c248581bbece0e7",
          "message": "fix(ci): use default Cargo Dependabot strategy",
          "timestamp": "2026-08-23T01:36:21+08:00",
          "tree_id": "c45f06722787beeb1f4460109c661ad576f87aab",
          "url": "https://github.com/0x676e67/netty/commit/b4af3c7784a945da7ee89d843c248581bbece0e7"
        },
        "date": 1787420356847,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 63471,
            "range": "卤 2023.36",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4172087,
            "range": "卤 52891.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 23417,
            "range": "卤 262.36",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24809,
            "range": "卤 191.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 29625,
            "range": "卤 499.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 98441,
            "range": "卤 2106.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999849,
            "range": "卤 3627.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77502,
            "range": "卤 1971.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16791050,
            "range": "卤 16330177.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8447849,
            "range": "卤 73336.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8262138,
            "range": "卤 120628.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 99000214,
            "range": "卤 1021955.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 59346662,
            "range": "卤 1157991.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5829302,
            "range": "卤 45912.27",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b5602c3eb2130940aa9b4a1b01054c03740a1ed",
          "message": "Update .gitignore",
          "timestamp": "2026-08-28T22:28:53+08:00",
          "tree_id": "86b2b4b00350427d337b1ffdf06937548a8031c2",
          "url": "https://github.com/0x676e67/netty/commit/0b5602c3eb2130940aa9b4a1b01054c03740a1ed"
        },
        "date": 1787927503295,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 64246,
            "range": "卤 1773.14",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4467031,
            "range": "卤 175851.99",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 23596,
            "range": "卤 536.28",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24495,
            "range": "卤 377.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 29565,
            "range": "卤 508.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100513,
            "range": "卤 1874.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000264,
            "range": "卤 25301.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77786,
            "range": "卤 1548.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16765704,
            "range": "卤 16356570.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8526560,
            "range": "卤 145120.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 24890149,
            "range": "卤 8377041.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 61006814,
            "range": "卤 1796116.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 59643656,
            "range": "卤 1077397.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 6080814,
            "range": "卤 47305.25",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "807044863b31477dac462a9ba47216946d568a15",
          "message": "feat(client): expose HTTP/2 current max stream count (#35)",
          "timestamp": "2026-09-08T05:13:21+08:00",
          "tree_id": "84398b4660a0c9b8f0b26cc3e450370e83885ef4",
          "url": "https://github.com/0x676e67/netty/commit/807044863b31477dac462a9ba47216946d568a15"
        },
        "date": 1788815782705,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91199,
            "range": "卤 1809.40",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4201530,
            "range": "卤 234159.52",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21536,
            "range": "卤 1260.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23851,
            "range": "卤 551.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34482,
            "range": "卤 822.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105262,
            "range": "卤 2613.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000012,
            "range": "卤 33900.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85519,
            "range": "卤 1438.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16141439,
            "range": "卤 16373625.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8038133,
            "range": "卤 87010.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7759278,
            "range": "卤 133450.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52013207,
            "range": "卤 316204.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52217299,
            "range": "卤 528439.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5526087,
            "range": "卤 72063.36",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dae7159cc6b0ff1788a07c57a69844eeb3a1717e",
          "message": "feat(client): implement Eq and Hash for HTTP options (#37)",
          "timestamp": "2026-09-08T20:17:18+08:00",
          "tree_id": "5dcb03332be729ef0fdb62dbfa89c08f88c11cff",
          "url": "https://github.com/0x676e67/netty/commit/dae7159cc6b0ff1788a07c57a69844eeb3a1717e"
        },
        "date": 1788870011964,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 100721,
            "range": "卤 1841.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4138319,
            "range": "卤 108819.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21568,
            "range": "卤 507.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24489,
            "range": "卤 406.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34899,
            "range": "卤 1123.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105794,
            "range": "卤 1193.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000140,
            "range": "卤 42510.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85995,
            "range": "卤 1406.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 32566558,
            "range": "卤 16385386.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7970994,
            "range": "卤 128950.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7825819,
            "range": "卤 188350.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52918171,
            "range": "卤 648661.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55705922,
            "range": "卤 623873.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5644651,
            "range": "卤 90484.41",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a1877e045e79bb97fcc5dcdee5328ca7a5770c3",
          "message": "fix(http2): fix internals of HTTP/2 CONNECT upgrades (#38)",
          "timestamp": "2026-09-09T00:04:37+08:00",
          "tree_id": "ee3a640a1ae8b5e8f2e1bc8d5c8f84e2d5eee5e2",
          "url": "https://github.com/0x676e67/netty/commit/9a1877e045e79bb97fcc5dcdee5328ca7a5770c3"
        },
        "date": 1788883643222,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91556,
            "range": "卤 1173.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4119296,
            "range": "卤 63003.42",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21341,
            "range": "卤 590.21",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24289,
            "range": "卤 599.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34408,
            "range": "卤 905.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 110299,
            "range": "卤 3050.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000108,
            "range": "卤 3815.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85958,
            "range": "卤 1825.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7979125,
            "range": "卤 144999.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7883442,
            "range": "卤 100345.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7750008,
            "range": "卤 104799.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52110927,
            "range": "卤 445372.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53903243,
            "range": "卤 544989.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5284568,
            "range": "卤 349399.01",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02eb3ff54c5ac85bf6bd7e2a4d93d19b346b3c70",
          "message": "fix(http2): avoid buffering `Upgraded` writes without send capacity (#40)",
          "timestamp": "2026-09-09T00:27:22+08:00",
          "tree_id": "43959da131379bf258f3782d6de656cb05d3a60e",
          "url": "https://github.com/0x676e67/netty/commit/02eb3ff54c5ac85bf6bd7e2a4d93d19b346b3c70"
        },
        "date": 1788885020041,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 38813,
            "range": "卤 9025.42",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3093511,
            "range": "卤 626466.45",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15562,
            "range": "卤 320.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 15886,
            "range": "卤 1072.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18805,
            "range": "卤 960.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 55684,
            "range": "卤 7577.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999790,
            "range": "卤 35298.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 49266,
            "range": "卤 2698.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13286991,
            "range": "卤 16555068.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 27642545,
            "range": "卤 10176914.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4960776,
            "range": "卤 267757.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 75688366,
            "range": "卤 42538326.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 33695336,
            "range": "卤 2336903.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3330468,
            "range": "卤 167923.98",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4da489701c24580592f84a00ee60f8e9c2691c3",
          "message": "feat(client): add a `TrySendError::error()` method (#44)",
          "timestamp": "2026-09-09T01:06:49+08:00",
          "tree_id": "2d11f72b2e4530fa6741df4311b22c024c9df7e3",
          "url": "https://github.com/0x676e67/netty/commit/e4da489701c24580592f84a00ee60f8e9c2691c3"
        },
        "date": 1788887388546,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 37244,
            "range": "卤 930.59",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4868226,
            "range": "卤 737106.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 11664,
            "range": "卤 589.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 13414,
            "range": "卤 293.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19466,
            "range": "卤 393.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 54703,
            "range": "卤 1060.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000190,
            "range": "卤 28814.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 65638,
            "range": "卤 7330.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12802102,
            "range": "卤 16618033.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 22315942,
            "range": "卤 13350421.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4419127,
            "range": "卤 103877.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 35504082,
            "range": "卤 461611.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35414632,
            "range": "卤 418440.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3609272,
            "range": "卤 94944.29",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "075fd78eca6b93d2f95353e33c10f64849faf88d",
          "message": "feat(error): add `Error::is_shutdown()` (#45)",
          "timestamp": "2026-09-09T01:31:56+08:00",
          "tree_id": "d25dc79e27f16072b7e2dcb559a200d86d0ad324",
          "url": "https://github.com/0x676e67/netty/commit/075fd78eca6b93d2f95353e33c10f64849faf88d"
        },
        "date": 1788888899168,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 93271,
            "range": "卤 8865.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4578130,
            "range": "卤 355053.06",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21422,
            "range": "卤 440.23",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23895,
            "range": "卤 852.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33792,
            "range": "卤 518.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106246,
            "range": "卤 1904.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999865,
            "range": "卤 8633.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85288,
            "range": "卤 2009.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16303092,
            "range": "卤 16343664.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24326759,
            "range": "卤 8177285.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7791092,
            "range": "卤 135471.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52460027,
            "range": "卤 1052355.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52636952,
            "range": "卤 296463.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5589358,
            "range": "卤 91368.10",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "083c243fa0642b6aa2bbbae7772e8f395e8834c2",
          "message": "docs(error): add more information about `is_incomplete_message()` (#46)",
          "timestamp": "2026-09-09T01:46:02+08:00",
          "tree_id": "eae3cb0ba4f32de875f1f094e0bf2359e1080393",
          "url": "https://github.com/0x676e67/netty/commit/083c243fa0642b6aa2bbbae7772e8f395e8834c2"
        },
        "date": 1788889773063,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 33907,
            "range": "卤 1060.35",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3425231,
            "range": "卤 263142.01",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 9930,
            "range": "卤 99.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 11180,
            "range": "卤 527.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 15441,
            "range": "卤 652.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 45897,
            "range": "卤 2118.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999988,
            "range": "卤 17088.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 64245,
            "range": "卤 1025.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12651118,
            "range": "卤 16417247.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 12739227,
            "range": "卤 16446111.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4366383,
            "range": "卤 83898.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 32763568,
            "range": "卤 1352442.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 32532575,
            "range": "卤 796036.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3339175,
            "range": "卤 91608.95",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87d0ce6879fe4616392a5eca857faa5fd4206e7c",
          "message": "feat(client): add HTTP/2 `max_local_error_reset_streams` option (#47)",
          "timestamp": "2026-09-09T05:57:22+08:00",
          "tree_id": "e75dba3bedd0682dd8ab06cd744dc70004e59801",
          "url": "https://github.com/0x676e67/netty/commit/87d0ce6879fe4616392a5eca857faa5fd4206e7c"
        },
        "date": 1788904815074,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90722,
            "range": "卤 1363.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3912708,
            "range": "卤 83870.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20820,
            "range": "卤 391.64",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23194,
            "range": "卤 434.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32934,
            "range": "卤 808.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101224,
            "range": "卤 2395.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000090,
            "range": "卤 23473.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84528,
            "range": "卤 2095.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15967613,
            "range": "卤 16381504.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7768205,
            "range": "卤 100106.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7672015,
            "range": "卤 70994.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 57175394,
            "range": "卤 13137119.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50251498,
            "range": "卤 474601.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5423782,
            "range": "卤 113057.57",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90dc70edb2ac03cd47d5d8c11cff33c1f1eb6d8e",
          "message": "docs(client): document Drop behavior for Connection types (#48)",
          "timestamp": "2026-09-09T15:14:38+08:00",
          "tree_id": "28c6710cb3fdbf7105477aa0f354f5ea2d634707",
          "url": "https://github.com/0x676e67/netty/commit/90dc70edb2ac03cd47d5d8c11cff33c1f1eb6d8e"
        },
        "date": 1788938257263,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 93244,
            "range": "卤 1708.84",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 5038110,
            "range": "卤 222829.46",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20976,
            "range": "卤 387.34",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23420,
            "range": "卤 543.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34063,
            "range": "卤 659.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 109704,
            "range": "卤 7062.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000036,
            "range": "卤 8388.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84576,
            "range": "卤 1023.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 32316405,
            "range": "卤 16593774.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7887593,
            "range": "卤 171953.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7655834,
            "range": "卤 151972.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94196663,
            "range": "卤 614142.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51595187,
            "range": "卤 702165.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5292320,
            "range": "卤 94971.54",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18cdef77ab809b937f4dde239c466bc46ccd5d0e",
          "message": "feat(http2): add  `reset_stream_duration()` client option (#49)",
          "timestamp": "2026-09-09T15:29:22+08:00",
          "tree_id": "1a7d7fd9b039e67bfab4c1adead17c5d378e03d4",
          "url": "https://github.com/0x676e67/netty/commit/18cdef77ab809b937f4dde239c466bc46ccd5d0e"
        },
        "date": 1788939129735,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 95430,
            "range": "卤 4105.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4087656,
            "range": "卤 67658.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21016,
            "range": "卤 399.11",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23542,
            "range": "卤 905.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33827,
            "range": "卤 1899.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 104254,
            "range": "卤 7624.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000029,
            "range": "卤 24583.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84375,
            "range": "卤 1638.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7831483,
            "range": "卤 103985.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 28602905,
            "range": "卤 12929888.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7661116,
            "range": "卤 84595.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 51187914,
            "range": "卤 654532.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52635565,
            "range": "卤 271600.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5355384,
            "range": "卤 69725.95",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3fa8ca12a6347a666e84844de80c627d672cfb05",
          "message": "docs(client): document cancel safety for client send_request futures (#50)",
          "timestamp": "2026-09-09T15:36:31+08:00",
          "tree_id": "37dbb023f0c282f0a161f4c6f39ebff752193a26",
          "url": "https://github.com/0x676e67/netty/commit/3fa8ca12a6347a666e84844de80c627d672cfb05"
        },
        "date": 1788939544452,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 93837,
            "range": "卤 1579.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4390860,
            "range": "卤 167043.85",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21779,
            "range": "卤 370.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24077,
            "range": "卤 715.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34785,
            "range": "卤 1161.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 107826,
            "range": "卤 9432.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000197,
            "range": "卤 32582.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86916,
            "range": "卤 1769.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16335975,
            "range": "卤 16411875.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8000485,
            "range": "卤 112806.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7981324,
            "range": "卤 178012.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53116268,
            "range": "卤 925968.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54992969,
            "range": "卤 790393.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5352169,
            "range": "卤 127355.52",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0964206b425f0ddd2a991f439d54a3979e05f458",
          "message": "docs(error): add detailed doc comments to Error query methods (#51)",
          "timestamp": "2026-09-09T15:47:09+08:00",
          "tree_id": "2aa9a2ec792234634bedfc8209259ddd62542b47",
          "url": "https://github.com/0x676e67/netty/commit/0964206b425f0ddd2a991f439d54a3979e05f458"
        },
        "date": 1788940216124,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69260,
            "range": "卤 1642.54",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4901790,
            "range": "卤 163775.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 23463,
            "range": "卤 351.05",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24767,
            "range": "卤 302.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 29238,
            "range": "卤 384.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 96650,
            "range": "卤 3000.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000341,
            "range": "卤 5282.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77311,
            "range": "卤 1409.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16951112,
            "range": "卤 16241266.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 41789325,
            "range": "卤 41533424.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8354125,
            "range": "卤 94852.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 99204400,
            "range": "卤 1406483.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 60194681,
            "range": "卤 2541878.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 6063184,
            "range": "卤 304402.61",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5821049ee66bad20eefc7c28fcfa5db5a9e62968",
          "message": "style(lib); fix 'undocumented_unsafe_blocks' lint (#52)",
          "timestamp": "2026-09-10T01:43:18+08:00",
          "tree_id": "c010d45e06a6a2b9204b6d486941e7504d4bbd70",
          "url": "https://github.com/0x676e67/netty/commit/5821049ee66bad20eefc7c28fcfa5db5a9e62968"
        },
        "date": 1788975975233,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 48846,
            "range": "卤 696.65",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3208731,
            "range": "卤 38936.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18065,
            "range": "卤 229.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19183,
            "range": "卤 452.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22994,
            "range": "卤 485.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 77668,
            "range": "卤 3556.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999995,
            "range": "卤 35166.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62270,
            "range": "卤 641.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14795368,
            "range": "卤 16464620.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 27069818,
            "range": "卤 16504734.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6463438,
            "range": "卤 69645.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 86797514,
            "range": "卤 810164.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44697019,
            "range": "卤 565517.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4754672,
            "range": "卤 42479.66",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e54a6299073584d90ea6ba526e39856e9c4f9576",
          "message": "fix(http1): more strictly enforce max_buf_size when parsing (#53)",
          "timestamp": "2026-09-10T14:15:18+08:00",
          "tree_id": "636e4a30e94d5d42d1987b4243de93d1c9b404b7",
          "url": "https://github.com/0x676e67/netty/commit/e54a6299073584d90ea6ba526e39856e9c4f9576"
        },
        "date": 1789021104821,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 64761,
            "range": "卤 3622.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4245236,
            "range": "卤 284601.85",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22616,
            "range": "卤 295.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23792,
            "range": "卤 257.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28447,
            "range": "卤 443.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 94264,
            "range": "卤 1751.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000151,
            "range": "卤 4736.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77350,
            "range": "卤 1514.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16768492,
            "range": "卤 16356225.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8569991,
            "range": "卤 64600.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8402892,
            "range": "卤 90521.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 99500962,
            "range": "卤 1000408.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 59851405,
            "range": "卤 518899.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 6008072,
            "range": "卤 126858.08",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6f3ca69ef79716863d7044bd4491a5c080caebf",
          "message": "fix(http1): flush buffered data before shutdown (#54)",
          "timestamp": "2026-09-10T14:52:23+08:00",
          "tree_id": "00dbe11677849c0193f0227317841b71935dffb4",
          "url": "https://github.com/0x676e67/netty/commit/e6f3ca69ef79716863d7044bd4491a5c080caebf"
        },
        "date": 1789023328183,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 92931,
            "range": "卤 1849.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4453491,
            "range": "卤 279004.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22038,
            "range": "卤 418.18",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24451,
            "range": "卤 751.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34499,
            "range": "卤 908.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105455,
            "range": "卤 2252.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999800,
            "range": "卤 26219.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85256,
            "range": "卤 3937.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16384086,
            "range": "卤 16505987.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 36776098,
            "range": "卤 40912552.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7989976,
            "range": "卤 126485.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94000927,
            "range": "卤 1003652.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53802145,
            "range": "卤 1563992.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5577526,
            "range": "卤 90622.42",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1e4d1d39dbc3e84e11a73b3c48f36049e2d9c03",
          "message": "fix(http1): use append for repeat trailers (#55)\n\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>",
          "timestamp": "2026-09-10T15:08:00+08:00",
          "tree_id": "281f5b81d71418db9a06ca31a642799017135be6",
          "url": "https://github.com/0x676e67/netty/commit/b1e4d1d39dbc3e84e11a73b3c48f36049e2d9c03"
        },
        "date": 1789024261948,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91740,
            "range": "卤 1304.07",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6449135,
            "range": "卤 510104.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21625,
            "range": "卤 357.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24033,
            "range": "卤 629.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34313,
            "range": "卤 702.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 107961,
            "range": "卤 2233.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999853,
            "range": "卤 27418.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84664,
            "range": "卤 1357.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16330987,
            "range": "卤 8263390.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24397283,
            "range": "卤 16601566.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7831345,
            "range": "卤 181658.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94004879,
            "range": "卤 614133.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52129784,
            "range": "卤 434138.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5372931,
            "range": "卤 83269.21",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "36f042768198f05e860ac1be47a23a53cc6cddbc",
          "message": "Update README",
          "timestamp": "2026-09-10T15:50:44+08:00",
          "tree_id": "7b9f98a780d58b5898447768a88bf17aef6941cf",
          "url": "https://github.com/0x676e67/netty/commit/36f042768198f05e860ac1be47a23a53cc6cddbc"
        },
        "date": 1789026829362,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 48948,
            "range": "卤 846.39",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3577516,
            "range": "卤 407505.54",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18215,
            "range": "卤 215.86",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19213,
            "range": "卤 270.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22673,
            "range": "卤 216.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 78666,
            "range": "卤 5066.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999937,
            "range": "卤 21509.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62031,
            "range": "卤 2089.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15150418,
            "range": "卤 16311147.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 27414687,
            "range": "卤 8470217.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6772911,
            "range": "卤 67401.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 87803590,
            "range": "卤 1010405.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 45143862,
            "range": "卤 1420280.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4546781,
            "range": "卤 67013.82",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "4974a1ce64d06d91bed4f6c79dd8c41488b3111c",
          "message": "Update README",
          "timestamp": "2026-09-10T15:52:55+08:00",
          "tree_id": "ab7b4ce5fa802a27528542aa025eb042c961ac27",
          "url": "https://github.com/0x676e67/netty/commit/4974a1ce64d06d91bed4f6c79dd8c41488b3111c"
        },
        "date": 1789026965118,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 93014,
            "range": "卤 5474.77",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4358154,
            "range": "卤 453795.18",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21545,
            "range": "卤 1006.95",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23727,
            "range": "卤 458.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 35038,
            "range": "卤 1451.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 107059,
            "range": "卤 1983.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000252,
            "range": "卤 8297.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85577,
            "range": "卤 2891.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16456046,
            "range": "卤 16557842.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24321886,
            "range": "卤 16553403.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7767887,
            "range": "卤 467221.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94207393,
            "range": "卤 1803941.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54299600,
            "range": "卤 2010341.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5548533,
            "range": "卤 97490.59",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2735e70f6a539571672fd276af8cf7647ec515a",
          "message": "Update README\n\nRemoved the Relationship section and added Accolades section.",
          "timestamp": "2026-09-10T15:55:09+08:00",
          "tree_id": "7a2990d70658d524906374fa0b6c24beb1399697",
          "url": "https://github.com/0x676e67/netty/commit/f2735e70f6a539571672fd276af8cf7647ec515a"
        },
        "date": 1789027098895,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 63349,
            "range": "卤 1235.64",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4700744,
            "range": "卤 310387.86",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 23425,
            "range": "卤 291.07",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24746,
            "range": "卤 181.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 29174,
            "range": "卤 494.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101149,
            "range": "卤 2138.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999814,
            "range": "卤 28982.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77325,
            "range": "卤 1326.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16951857,
            "range": "卤 16328067.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8641452,
            "range": "卤 103057.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8423350,
            "range": "卤 117768.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 99503671,
            "range": "卤 1614955.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 57624864,
            "range": "卤 1751311.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5883630,
            "range": "卤 136736.15",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2aa668d3408ec53c3070549404d7460ae0b2d418",
          "message": "fix(http1): allow up to max_headers trailers (#56)\n\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>",
          "timestamp": "2026-09-10T15:55:30+08:00",
          "tree_id": "f132c6415f025da14c0f8bef46d17cbc5ee9ca10",
          "url": "https://github.com/0x676e67/netty/commit/2aa668d3408ec53c3070549404d7460ae0b2d418"
        },
        "date": 1789027109315,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91568,
            "range": "卤 1096.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4343123,
            "range": "卤 440475.22",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21633,
            "range": "卤 504.05",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23814,
            "range": "卤 590.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34491,
            "range": "卤 981.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105059,
            "range": "卤 2521.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000200,
            "range": "卤 7502.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 87206,
            "range": "卤 3160.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16303046,
            "range": "卤 16305440.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8015941,
            "range": "卤 4728581.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7915199,
            "range": "卤 123649.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 96390395,
            "range": "卤 926487.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53103744,
            "range": "卤 698918.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5505921,
            "range": "卤 74266.71",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7fbb519e07c4de2545d2eeb4b92f991f0e8630ca",
          "message": "fix(release): configure workspace publishing and changelogs (#58)\n\n* fix(release): configure workspace publishing and changelogs\n\n* fix(release): load standalone git-cliff configuration",
          "timestamp": "2026-09-10T16:25:55+08:00",
          "tree_id": "953c119ac554c7d9df23ea487769d9d7c98d7119",
          "url": "https://github.com/0x676e67/netty/commit/7fbb519e07c4de2545d2eeb4b92f991f0e8630ca"
        },
        "date": 1789028965458,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 29299,
            "range": "卤 429.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3128282,
            "range": "卤 14177.18",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 8577,
            "range": "卤 468.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 9530,
            "range": "卤 422.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 13222,
            "range": "卤 867.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 40303,
            "range": "卤 1113.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000011,
            "range": "卤 4057.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 54289,
            "range": "卤 695.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 11821128,
            "range": "卤 16270558.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3692356,
            "range": "卤 50844.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3620270,
            "range": "卤 58956.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 26432500,
            "range": "卤 602260.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 26488516,
            "range": "卤 317045.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2766267,
            "range": "卤 44112.91",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9aeeddbbf087cbf4ecee0135e45a186c7ec4b74b",
          "message": "Update README badges for CI and Crates.io",
          "timestamp": "2026-09-10T16:39:37+08:00",
          "tree_id": "e513e6eb69eab0a154942f7d5da857fd832e0778",
          "url": "https://github.com/0x676e67/netty/commit/9aeeddbbf087cbf4ecee0135e45a186c7ec4b74b"
        },
        "date": 1789029745488,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 37991,
            "range": "卤 893.34",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2487816,
            "range": "卤 93241.56",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 14627,
            "range": "卤 134.31",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 15400,
            "range": "卤 498.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18777,
            "range": "卤 1234.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 56007,
            "range": "卤 3421.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000079,
            "range": "卤 29902.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 50657,
            "range": "卤 1629.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5256261,
            "range": "卤 301690.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4985028,
            "range": "卤 37015811.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5032487,
            "range": "卤 305707.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 34407417,
            "range": "卤 2177616.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35691754,
            "range": "卤 2238061.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3573971,
            "range": "卤 171747.40",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93842951666a09a513d9e1d1974dfe20775a7179",
          "message": "fix(http1): use append for repeat trailer values in encoder (#59)\n\nCo-authored-by: greymoth <m.hirakawa07@icloud.com>",
          "timestamp": "2026-09-11T08:35:28+08:00",
          "tree_id": "acaa99ec101f971fb3c75ad53c115b6ee22729cf",
          "url": "https://github.com/0x676e67/netty/commit/93842951666a09a513d9e1d1974dfe20775a7179"
        },
        "date": 1789087101667,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90105,
            "range": "卤 1266.23",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6391758,
            "range": "卤 460246.05",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21223,
            "range": "卤 558.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23271,
            "range": "卤 388.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34434,
            "range": "卤 1098.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 104817,
            "range": "卤 2010.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999950,
            "range": "卤 7276.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85813,
            "range": "卤 1568.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16142953,
            "range": "卤 16410516.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32598100,
            "range": "卤 222266.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7787980,
            "range": "卤 112950.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52092660,
            "range": "卤 871523.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51496979,
            "range": "卤 377677.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5503197,
            "range": "卤 96445.14",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56fc782190e893510c8a253ae513bde67d69e05e",
          "message": "fix(http1): evict pooled conn on request-side Connection: close (#60)\n\nhyper's client derives connection reuse from the response alone, so a\nrequest carrying `Connection: close` whose backend response omits it\n(keeps the socket alive) leaves the connection pooled and reusable.\nDisable keep-alive at request-encode time when the outgoing request\ncarries a `Connection: close` token so the connection is evicted\nregardless of the response.\n\nEvery `Connection` header line is inspected via a `connection_any_close`\nhelper (over `get_all`), not just the first, so a `close` on a later\nline or within a comma-separated value is honored.\n\nAdds a conn-level regression test (client Conn + write_head) asserting a\n`Connection: close` request disables keep-alive -- including\ncomma-separated and multi-line forms -- while a keep-alive request stays\nreusable.\n\nBackport adaptation: the regression uses a wreq-proto client and an upstream\nHyper server instead of inspecting Conn internals, with a test transport\nthat hides the request Connection fields from the server.\n\nCo-authored-by: Sam Landfried <slandfried@bignerdranch.com>\nCo-authored-by: Sam Landfried <samlland@amazon.com>",
          "timestamp": "2026-09-11T13:37:14+08:00",
          "tree_id": "2d7e777d56235312acd5a331cb7e9e5977a6c120",
          "url": "https://github.com/0x676e67/netty/commit/56fc782190e893510c8a253ae513bde67d69e05e"
        },
        "date": 1789105202312,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90904,
            "range": "卤 16730.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3978092,
            "range": "卤 140566.86",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20788,
            "range": "卤 480.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23103,
            "range": "卤 473.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34204,
            "range": "卤 575.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 103634,
            "range": "卤 1731.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000030,
            "range": "卤 4612.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84210,
            "range": "卤 5383.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15987163,
            "range": "卤 16435416.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24177105,
            "range": "卤 24706897.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7598177,
            "range": "卤 121749.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53840758,
            "range": "卤 290189.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51573494,
            "range": "卤 380040.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5420474,
            "range": "卤 261511.01",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43b6f1db7e43524893a3e13fe17be48c134a6ca5",
          "message": "fix(http1): flush bytes buffered by the write re-check before yielding (#61)\n\n`poll_loop`'s main path always calls `poll_flush` after `poll_write`. The\n\"wants_write_again\" re-check added in #3988 calls `poll_write` a second time\nand returns straight out of the loop when it pends, skipping that flush.\n\nThat second write can buffer bytes before it pends. When a response body\nreaches end-of-stream between the two write polls, `end_body()` buffers the\nend of the message and the write then pends on the *next* message\n(`poll_msg`). Returning there strands the terminating chunk in the write\nbuffer: the wake-ups the connection is left waiting on are for reads, so\nnothing flushes it. The peer receives the body but never the terminator and\nwaits until it gives up, at which point the connection reports\n`IncompleteMessage` from `mid_message_detect_eof`.\n\nObserved on a server streaming a chunked body fed from another thread, at\nroughly one connection in 600k. hyper's own trace shows the divergence:\n\n    healthy:  buf.len=24, buf.len=5, flushed 29 bytes\n    stalled:  buf.len=24, flushed 24 bytes, buf.len=5, <nothing>\n\nFlush what the re-check buffered before yielding. Guard the flush on there\nbeing buffered bytes so the call pattern is otherwise unchanged.\n\nAdd a test that drives the interleaving deterministically: a body that yields\none data frame, then pends, then ends the stream on the very next poll, all\nwithin a single `poll_loop` iteration.\n\nBackport adaptation: exercise the same body-poll interleaving on a\nwreq-proto client request, with upstream Hyper consuming the complete\nchunked body before responding. The test uses duplex I/O and adds Debug\nto the body for the local try_send_request error type.\n\nCo-authored-by: Bailey Hayes <ricochet@users.noreply.github.com>",
          "timestamp": "2026-09-11T14:08:04+08:00",
          "tree_id": "7ebd8c2356ffb2f34e2edaf4777c175b755aa250",
          "url": "https://github.com/0x676e67/netty/commit/43b6f1db7e43524893a3e13fe17be48c134a6ca5"
        },
        "date": 1789107057682,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 98434,
            "range": "卤 2772.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4547692,
            "range": "卤 172569.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21189,
            "range": "卤 660.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23418,
            "range": "卤 907.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33118,
            "range": "卤 614.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102784,
            "range": "卤 2322.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000105,
            "range": "卤 11374.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84263,
            "range": "卤 2626.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16131683,
            "range": "卤 16453773.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7947349,
            "range": "卤 103932.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7724307,
            "range": "卤 92538.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 51698024,
            "range": "卤 1852736.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50853805,
            "range": "卤 1233870.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5441364,
            "range": "卤 66243.23",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72a4b6160b54cf8ca33baafb3fb9230014f4782e",
          "message": "perf(http2): reserve minimal send capacity when piping request bodies (#62)\n\nReserving the full chunk length makes every in-flight stream a heavyweight\nclaimant in the connection-window distribution for as long as it waits for\ncapacity, which is costly once the streams sharing a connection collectively\ndemand more than the window the peer advertises.\n\nThe chunk is still only reserved against once it is in hand, so capacity can\nnever be pinned by a body that produces nothing (#4003). h2 raises the\nrequested send capacity to the buffered length inside `send_data`, so the\ndemand eventually signalled to the peer is unchanged; only the transient claim\nheld while the stream waits for its first byte of capacity differs.\n\nBackport adaptation: the dependency is named http2 locally; its send_data\ncapacity behavior matches the upstream h2 implementation.\n\nCo-authored-by: Sander Saares <sander@saares.eu>",
          "timestamp": "2026-09-14T09:30:51+08:00",
          "tree_id": "f2c08973e3735f31d2a2a17968372c094b558b11",
          "url": "https://github.com/0x676e67/netty/commit/72a4b6160b54cf8ca33baafb3fb9230014f4782e"
        },
        "date": 1789349619054,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90761,
            "range": "卤 1441.40",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3946200,
            "range": "卤 225601.08",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20971,
            "range": "卤 827.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22682,
            "range": "卤 564.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32573,
            "range": "卤 697.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101827,
            "range": "卤 1515.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000095,
            "range": "卤 40601.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84310,
            "range": "卤 916.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15974312,
            "range": "卤 16420680.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7849391,
            "range": "卤 86021.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7623960,
            "range": "卤 117761.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 51457551,
            "range": "卤 1320880.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51427884,
            "range": "卤 489664.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5372599,
            "range": "卤 50961.99",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "361958c500ffc016400b9391d4d8599509cabdd4",
          "message": "fix(http1): recognize `\\n\\r\\n` as a head terminator in the partial-read fast path (#63)\n\n`is_complete_fast` recognizes `\\r\\n\\r\\n` and `\\n\\n` as head terminators but not `\\n\\r\\n`, while the full parser (httparse) accepts all three. So a request whose head ends with `\\n\\r\\n` parses fine when it arrives in a single read, but stalls when it arrives split across reads: the fast path never reports the head complete and the connection keeps waiting for more bytes.\n\nThis extends the `\\n` branch to also accept a following `\\r\\n`, using the same panic-safe slicing idiom as the `\\r` branch. Added the `\\n\\r\\n` witness and the `\\n\\r` negative to `test_is_complete_fast`, plus a parse-level test documenting that the full parser accepts this terminator.\n\nCloses #4145\n\nBackport adaptation: retain the fast-scan positive and negative witnesses\nin a local unit test, and replace the server parse test with a wreq-proto\nclient receiving a Hyper-generated response through a transport that\nadjusts the final header line ending and tests whole and bytewise reads.\n\nCo-authored-by: Nam2ee <81401376+nam2ee@users.noreply.github.com>",
          "timestamp": "2026-09-15T00:51:05+08:00",
          "tree_id": "2caff653f229577002abd2e8e23db1641e3fb5c4",
          "url": "https://github.com/0x676e67/netty/commit/361958c500ffc016400b9391d4d8599509cabdd4"
        },
        "date": 1789404855104,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91468,
            "range": "卤 1248.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4680078,
            "range": "卤 314786.38",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21609,
            "range": "卤 625.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24205,
            "range": "卤 575.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34056,
            "range": "卤 691.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 104926,
            "range": "卤 1847.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000163,
            "range": "卤 25005.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85249,
            "range": "卤 1336.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 32397272,
            "range": "卤 16389328.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7887585,
            "range": "卤 143757.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7611239,
            "range": "卤 116573.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 96007198,
            "range": "卤 2513656.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52632222,
            "range": "卤 2182460.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5236340,
            "range": "卤 137116.57",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1078de8873450b091579b04e49f10a112fdbb3ca",
          "message": "docs(body): add streaming read examples (#64)\n\nShow how to process data and trailer frames while preserving back-pressure, and contrast that with intentionally collecting a bounded body in memory.\n\nCloses #2201\n\nBackport adaptation: use wreq_proto paths and import Bytes directly from\nbytes because the local body module does not re-export it.\n\nCo-authored-by: Morax <100508620+fzlzjerry@users.noreply.github.com>",
          "timestamp": "2026-09-15T01:01:48+08:00",
          "tree_id": "7ffcecfb0090fa1845adcb09f3779a23b86f7745",
          "url": "https://github.com/0x676e67/netty/commit/1078de8873450b091579b04e49f10a112fdbb3ca"
        },
        "date": 1789405478641,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 48777,
            "range": "卤 702.06",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3321167,
            "range": "卤 155649.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18198,
            "range": "卤 207.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19198,
            "range": "卤 221.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22858,
            "range": "卤 321.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75353,
            "range": "卤 1123.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999909,
            "range": "卤 3572.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62948,
            "range": "卤 778.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14971339,
            "range": "卤 16466691.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6625955,
            "range": "卤 122595.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6498634,
            "range": "卤 191856.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 88000794,
            "range": "卤 15617.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 46891426,
            "range": "卤 312564.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4606723,
            "range": "卤 42131.50",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51b58de2acb0096922fc340753b16937a4206c0e",
          "message": "style(lib): fix missing_errors_doc lint (#65)\n\nRefs: #4071\n\nBackport adaptation: retain documentation for existing client connection APIs;\nomit the lint configuration and documentation for absent free handshake,\nsend_request, and Upgraded::downcast APIs. Document that the local HTTP/1\nbuilder handshake currently returns no error.\n\nCo-authored-by: Murilo Silva <zafkielc@gmail.com>",
          "timestamp": "2026-09-15T01:06:11+08:00",
          "tree_id": "f63b9a686314e4ae56ce4911aed8ca47494e28de",
          "url": "https://github.com/0x676e67/netty/commit/51b58de2acb0096922fc340753b16937a4206c0e"
        },
        "date": 1789405751219,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 55059,
            "range": "卤 1164.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3456998,
            "range": "卤 196969.14",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18202,
            "range": "卤 295.11",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19199,
            "range": "卤 250.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22696,
            "range": "卤 548.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 80131,
            "range": "卤 2287.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999834,
            "range": "卤 4120.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62010,
            "range": "卤 1013.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14785636,
            "range": "卤 16415269.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6658886,
            "range": "卤 41392270.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6463229,
            "range": "卤 91236.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 87000351,
            "range": "卤 624720.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 45152315,
            "range": "卤 510541.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4640196,
            "range": "卤 102779.25",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ce0cc8bf0c478094fd1b88054eb13eb4cd4414a",
          "message": "docs(lib): expand crate-level cancel safety section with HTTP/1 vs HTTP/2 (#66)\n\nCloses #4054\n\nBackport adaptation: scope the documentation to request futures, use local\ntry_send_request links and transport-neutral I/O wording, and clarify that\nconnection/background tasks must be driven to complete cancellation and\nthat HTTP/2 resets apply to opened streams.\n\nCo-authored-by: MsfPablo <129399053+MsfPablo@users.noreply.github.com>",
          "timestamp": "2026-09-15T01:10:25+08:00",
          "tree_id": "5914197c370f2bc33cdf7dde39a31a59a3895700",
          "url": "https://github.com/0x676e67/netty/commit/2ce0cc8bf0c478094fd1b88054eb13eb4cd4414a"
        },
        "date": 1789406001721,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49236,
            "range": "卤 671.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4000869,
            "range": "卤 204780.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18252,
            "range": "卤 834.34",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19267,
            "range": "卤 1200.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22899,
            "range": "卤 348.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 76644,
            "range": "卤 5675.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000006,
            "range": "卤 4909.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 61910,
            "range": "卤 1190.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14928473,
            "range": "卤 16503992.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6632382,
            "range": "卤 62124.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6562351,
            "range": "卤 95208.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 87000206,
            "range": "卤 320341.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 47124953,
            "range": "卤 2138052.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4751642,
            "range": "卤 80218.84",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b4f76b0e4feb4c53547e3c13c494cdcd37e5a28",
          "message": "chore(deps): bump http from 1.4.2 to 1.5.0 (#68)",
          "timestamp": "2026-09-16T00:57:21+08:00",
          "tree_id": "5a71f9db94e1976a5a6cd946d419bd30ee127fe4",
          "url": "https://github.com/0x676e67/netty/commit/7b4f76b0e4feb4c53547e3c13c494cdcd37e5a28"
        },
        "date": 1789491596223,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 99141,
            "range": "卤 10263.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4368048,
            "range": "卤 147931.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21460,
            "range": "卤 369.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23826,
            "range": "卤 497.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34189,
            "range": "卤 739.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 108704,
            "range": "卤 4985.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000018,
            "range": "卤 6620.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84920,
            "range": "卤 2029.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16303374,
            "range": "卤 16406524.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 16264924,
            "range": "卤 16524918.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7897081,
            "range": "卤 166893.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52901511,
            "range": "卤 1169710.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52032294,
            "range": "卤 444582.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5525811,
            "range": "卤 92823.97",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "16445ff30aa1934b8139ac21ccc6ff3ef9d71a8a",
          "message": "perf(body): simpler custom Incoming channel (#67)",
          "timestamp": "2026-09-16T00:57:06+08:00",
          "tree_id": "14d194cc27bd9ae031eb84fb7a776441add60f10",
          "url": "https://github.com/0x676e67/netty/commit/16445ff30aa1934b8139ac21ccc6ff3ef9d71a8a"
        },
        "date": 1789491599550,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 37233,
            "range": "卤 447.03",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3989611,
            "range": "卤 374744.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 11551,
            "range": "卤 516.32",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 13280,
            "range": "卤 168.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19246,
            "range": "卤 462.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 54061,
            "range": "卤 1938.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000126,
            "range": "卤 38715.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 64478,
            "range": "卤 1332.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12834081,
            "range": "卤 16363940.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 21077721,
            "range": "卤 16577200.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4375897,
            "range": "卤 77276.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 75410588,
            "range": "卤 1205838.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 33711533,
            "range": "卤 274708.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3505629,
            "range": "卤 79945.70",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb0528d2d847e2cbc8cafd7b915efb94597963f3",
          "message": "chore(deps): bump futures-util from 0.3.32 to 0.3.34 (#75)",
          "timestamp": "2026-09-16T00:58:30+08:00",
          "tree_id": "8fd02a188abc69de65a07f0d843c005a0d8fc08f",
          "url": "https://github.com/0x676e67/netty/commit/fb0528d2d847e2cbc8cafd7b915efb94597963f3"
        },
        "date": 1789491684017,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90204,
            "range": "卤 1453.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4052515,
            "range": "卤 91952.93",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21675,
            "range": "卤 2075.54",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23866,
            "range": "卤 397.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33901,
            "range": "卤 4601.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 104324,
            "range": "卤 2721.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999846,
            "range": "卤 34838.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85022,
            "range": "卤 2061.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16155157,
            "range": "卤 16406154.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8064485,
            "range": "卤 119411.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7758815,
            "range": "卤 100715.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52827450,
            "range": "卤 619515.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52694908,
            "range": "卤 975391.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5402221,
            "range": "卤 194235.05",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3038ad31b207348c35a5a358d267b841f08c4cf",
          "message": "chore(deps): bump http-body-util from 0.1.3 to 0.1.5 (#74)",
          "timestamp": "2026-09-16T00:58:06+08:00",
          "tree_id": "54e841c147eb9f0d36e932009f18753e3453330a",
          "url": "https://github.com/0x676e67/netty/commit/f3038ad31b207348c35a5a358d267b841f08c4cf"
        },
        "date": 1789491687068,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 29833,
            "range": "卤 2099.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3036503,
            "range": "卤 77912.93",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 8677,
            "range": "卤 914.02",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 9510,
            "range": "卤 869.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 13310,
            "range": "卤 872.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 41464,
            "range": "卤 5105.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000077,
            "range": "卤 21301.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57235,
            "range": "卤 4832.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12155056,
            "range": "卤 16766711.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 36882555,
            "range": "卤 12809163.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3888835,
            "range": "卤 337311.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 69784500,
            "range": "卤 1818307.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 28915404,
            "range": "卤 1433592.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3004770,
            "range": "卤 293481.35",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e103ea095cdf3ec6eca2e40815f1e1691524cde8",
          "message": "fix(http1): preserve hop-by-hop when setting close or keep-alive (#78)\n\nThis adjusts https://github.com/hyperium/hyper/pull/4110 to use `append` instead of `insert` when a nonzero number of \"connection\" headers are already present, and only if none of the existing headers already include the value being added.\n\nFixes https://github.com/hyperium/hyper/issues/4195\n\nBackport adaptation: use the local HTTP/1 module layout and replace the raw\nserver fixture with an upstream Hyper server, checking combined and repeated\nConnection fields and retaining the hop-by-hop header value.\n\nCo-authored-by: David Tolnay <dtolnay@gmail.com>",
          "timestamp": "2026-09-16T22:42:54+08:00",
          "tree_id": "0fe87d5a93b35e46fbd07a3e0b29a204b2e80291",
          "url": "https://github.com/0x676e67/netty/commit/e103ea095cdf3ec6eca2e40815f1e1691524cde8"
        },
        "date": 1789569951667,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 29203,
            "range": "卤 264.41",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3257473,
            "range": "卤 190973.01",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 8544,
            "range": "卤 93.57",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 9517,
            "range": "卤 100.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 13245,
            "range": "卤 171.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 38627,
            "range": "卤 691.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999981,
            "range": "卤 6999.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 54261,
            "range": "卤 1612.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 11809634,
            "range": "卤 16339432.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24056706,
            "range": "卤 16362155.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3573023,
            "range": "卤 67725.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 27561396,
            "range": "卤 394448.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 27005927,
            "range": "卤 227200.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2888262,
            "range": "卤 37245.87",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5e13003f61bf32234bb9195a4551f06fe1aedfe",
          "message": "docs(rt): improve `rt` module overview (#79)\n\nBackport adaptation: use the local crate name, describe Tokio IO traits and\nwreq-rt adapters outside this module, and omit the Hyper-specific runtime\nguide link. Executor and timer descriptions retain the upstream wording.\n\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>",
          "timestamp": "2026-09-17T00:35:54+08:00",
          "tree_id": "b04d6c7ca46e3564fcba0c8ef84c7fa03e483a06",
          "url": "https://github.com/0x676e67/netty/commit/a5e13003f61bf32234bb9195a4551f06fe1aedfe"
        },
        "date": 1789576724162,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91436,
            "range": "卤 2467.90",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6696471,
            "range": "卤 610572.34",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21248,
            "range": "卤 496.77",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23624,
            "range": "卤 578.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34143,
            "range": "卤 1012.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 104868,
            "range": "卤 10034.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000303,
            "range": "卤 24434.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86193,
            "range": "卤 2510.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16278322,
            "range": "卤 8245932.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 16131702,
            "range": "卤 8447335.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7656867,
            "range": "卤 120774.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52367019,
            "range": "卤 2097354.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53947397,
            "range": "卤 817251.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5487823,
            "range": "卤 70410.28",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "587b44bbb61fd8619779e7dea381e60911eac9be",
          "message": "docs(client): fix HTTP/2 max concurrent stream link to spec (#80)\n\nBackport adaptation: apply the unchanged URL correction to the local\nHTTP/2 options builder, where max_concurrent_streams is defined.\n\nCo-authored-by: dentiny <dentinyhao@gmail.com>",
          "timestamp": "2026-09-17T00:36:06+08:00",
          "tree_id": "a31b6d1228f66da34c6fc0983571c169f5604f77",
          "url": "https://github.com/0x676e67/netty/commit/587b44bbb61fd8619779e7dea381e60911eac9be"
        },
        "date": 1789576755695,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68654,
            "range": "卤 899.84",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4247289,
            "range": "卤 150863.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 23586,
            "range": "卤 309.51",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24899,
            "range": "卤 179.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 29747,
            "range": "卤 400.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 98024,
            "range": "卤 1672.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999957,
            "range": "卤 7243.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77817,
            "range": "卤 1638.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16777430,
            "range": "卤 16397158.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8559239,
            "range": "卤 37389900.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8368964,
            "range": "卤 507501.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 100999265,
            "range": "卤 624377.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 60038322,
            "range": "卤 878556.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5888168,
            "range": "卤 72639.02",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4ff7448a698c1e03addd92c8aa3674eda4f57ac",
          "message": "chore(deps): bump tokio-util from 0.7.18 to 0.7.19 (#69)\n\nBumps [tokio-util](https://github.com/tokio-rs/tokio) from 0.7.18 to 0.7.19.\n- [Release notes](https://github.com/tokio-rs/tokio/releases)\n- [Commits](https://github.com/tokio-rs/tokio/compare/tokio-util-0.7.18...tokio-util-0.7.19)\n\n---\nupdated-dependencies:\n- dependency-name: tokio-util\n  dependency-version: 0.7.19\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-18T17:34:13+08:00",
          "tree_id": "fa9d0f8449368cbfb5279b285a355c0e7ee35f55",
          "url": "https://github.com/0x676e67/netty/commit/b4ff7448a698c1e03addd92c8aa3674eda4f57ac"
        },
        "date": 1789724225398,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90577,
            "range": "卤 3323.71",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6380924,
            "range": "卤 502193.40",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21614,
            "range": "卤 324.64",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23881,
            "range": "卤 484.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34153,
            "range": "卤 942.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106536,
            "range": "卤 1857.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999875,
            "range": "卤 5793.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84900,
            "range": "卤 1352.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16132080,
            "range": "卤 16414516.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32599971,
            "range": "卤 303596.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7784259,
            "range": "卤 105209.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53032968,
            "range": "卤 8289145.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53182816,
            "range": "卤 527279.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5302319,
            "range": "卤 64874.83",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "3d279e6443a2882b6d82fd1097516acc3a6922dc",
          "message": "Merge branch 'feat/task-02-http3-client'",
          "timestamp": "2026-09-23T01:44:53+08:00",
          "tree_id": "400cae1dd2ac58d62d3f86315999a08fa1919e4f",
          "url": "https://github.com/0x676e67/netty/commit/3d279e6443a2882b6d82fd1097516acc3a6922dc"
        },
        "date": 1790099298178,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 98095,
            "range": "卤 1761.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6612251,
            "range": "卤 668275.95",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21534,
            "range": "卤 1932.85",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23324,
            "range": "卤 638.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34826,
            "range": "卤 1479.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 111706,
            "range": "卤 3863.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999961,
            "range": "卤 11759.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86237,
            "range": "卤 1523.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16318949,
            "range": "卤 16530269.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8171863,
            "range": "卤 131286.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8216949,
            "range": "卤 142423.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52737137,
            "range": "卤 706846.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52939620,
            "range": "卤 684291.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5437041,
            "range": "卤 106037.50",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "cf58dfd2c8324c35dad13d4652fe0f97da5e2f66",
          "message": "fix(deps): pin http3 dependencies directly to git",
          "timestamp": "2026-09-23T01:51:00+08:00",
          "tree_id": "97dcf8a55ff5e60bacb6bd03fcb966940adb1ec5",
          "url": "https://github.com/0x676e67/netty/commit/cf58dfd2c8324c35dad13d4652fe0f97da5e2f66"
        },
        "date": 1790099682882,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 40489,
            "range": "卤 420.46",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2608754,
            "range": "卤 124687.54",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15571,
            "range": "卤 301.06",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16369,
            "range": "卤 272.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18492,
            "range": "卤 454.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 55320,
            "range": "卤 521.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000132,
            "range": "卤 30968.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 51886,
            "range": "卤 957.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13667569,
            "range": "卤 16442246.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5409616,
            "range": "卤 455063.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5109549,
            "range": "卤 235013.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 35985296,
            "range": "卤 1901569.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35792298,
            "range": "卤 2958521.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3468284,
            "range": "卤 8215397.72",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d4c1e40c78812062743e9dd6838cb5c9578093a",
          "message": "chore(deps): bump h2 from 0.4.18 to 0.4.19 (#76)\n\nBumps [h2](https://github.com/hyperium/h2) from 0.4.18 to 0.4.19.\n- [Release notes](https://github.com/hyperium/h2/releases)\n- [Changelog](https://github.com/hyperium/h2/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/hyperium/h2/compare/v0.4.18...v0.4.19)\n\n---\nupdated-dependencies:\n- dependency-name: h2\n  dependency-version: 0.4.19\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-23T01:59:31+08:00",
          "tree_id": "b209119246c011a3bc2e404b1b56b54a295ceed7",
          "url": "https://github.com/0x676e67/netty/commit/1d4c1e40c78812062743e9dd6838cb5c9578093a"
        },
        "date": 1790100173028,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 48681,
            "range": "卤 1291.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3497299,
            "range": "卤 252322.51",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18292,
            "range": "卤 341.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19213,
            "range": "卤 189.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22732,
            "range": "卤 656.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75407,
            "range": "卤 4122.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999796,
            "range": "卤 3355.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62065,
            "range": "卤 1253.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14945273,
            "range": "卤 16439189.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 23189696,
            "range": "卤 16347799.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6640446,
            "range": "卤 93484.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 45873716,
            "range": "卤 449337.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 45076545,
            "range": "卤 480904.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4610031,
            "range": "卤 55936.95",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "754cedd154e94582799a421713267e409c637b64",
          "message": "chore(deps): bump http-body from 1.0.1 to 1.1.0 (#72)\n\nBumps [http-body](https://github.com/hyperium/http-body) from 1.0.1 to 1.1.0.\n- [Release notes](https://github.com/hyperium/http-body/releases)\n- [Commits](https://github.com/hyperium/http-body/compare/v1.0.1...v1.1.0)\n\n---\nupdated-dependencies:\n- dependency-name: http-body\n  dependency-version: 1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-23T02:08:36+08:00",
          "tree_id": "d8963cf8a80bfa9c4cb674e1e61134401c66ad48",
          "url": "https://github.com/0x676e67/netty/commit/754cedd154e94582799a421713267e409c637b64"
        },
        "date": 1790100738865,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 50083,
            "range": "卤 682.56",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3407093,
            "range": "卤 358115.71",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18373,
            "range": "卤 360.79",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19275,
            "range": "卤 197.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 23118,
            "range": "卤 234.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75803,
            "range": "卤 1179.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999898,
            "range": "卤 4779.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 62956,
            "range": "卤 1476.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14939594,
            "range": "卤 16477961.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6632229,
            "range": "卤 83648.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6775924,
            "range": "卤 136088.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 86198854,
            "range": "卤 1405924.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 46452619,
            "range": "卤 558245.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4576046,
            "range": "卤 84331.78",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7c0760d467707c49cfd0329d18ebf40a0ffccde5",
          "message": "chore: update hwire repository links (#83)",
          "timestamp": "2026-09-23T09:07:15+08:00",
          "tree_id": "4e2d741808b0dc2f8045ff0b89d27842a640c5a7",
          "url": "https://github.com/0x676e67/netty/commit/7c0760d467707c49cfd0329d18ebf40a0ffccde5"
        },
        "date": 1790125847573,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49856,
            "range": "卤 399.84",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3262821,
            "range": "卤 169024.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18062,
            "range": "卤 271.55",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19025,
            "range": "卤 239.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22877,
            "range": "卤 356.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75857,
            "range": "卤 1256.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999996,
            "range": "卤 28277.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 61874,
            "range": "卤 968.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15120527,
            "range": "卤 16469390.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 23397187,
            "range": "卤 16713990.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6693311,
            "range": "卤 119500.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 45826890,
            "range": "卤 586319.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 45136917,
            "range": "卤 636383.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4686003,
            "range": "卤 31531.88",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb4f614c8df160bd4a1bd8a27b5372d7c64d8592",
          "message": "refactor(http3): use caller-driven requests (#81)\n\n* refactor(http3): run requests in the caller's future and the connection task on the executor\n\n* docs(http3): describe the connection model, feature gates and internal types\n\n* Update README.md\n\n* refactor(http3): simplify connection and datagram drivers\n\n* chore(http3): update driver lifecycle dependency\n\n* fix(bench): stop the native HTTP/3 driver after measurement\n\n* fix(http3): wake settings waiters on graceful shutdown\n\n* Update README.md\n\n* style: fmt code\n\n* refactor(http3): align connection generic bounds\n\n* fix(http3): keep connections open after senders drop\n\n* fix: restore empty default features\n\n* refactor(http3): align request body bounds\n\n* docs(http3): align request method documentation\n\n* docs(http3): clarify request recovery boundary\n\n* fix(http3): drain connections when the last sender drops\n\n* docs(http3): clarify generic executor implementations\n\n* docs(quic): require idempotent connection close\n\n* perf(http3): avoid repeated shutdown cancellation\n\n* fix(http3): preserve CONNECT permission errors while draining\n\n* style: fmt code\n\n* refactor(http3): unify client task structure",
          "timestamp": "2026-09-23T09:18:45+08:00",
          "tree_id": "10fa6a744d1b4d7d071aae0bbb2a2d37be55b3da",
          "url": "https://github.com/0x676e67/netty/commit/eb4f614c8df160bd4a1bd8a27b5372d7c64d8592"
        },
        "date": 1790126567359,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 94379,
            "range": "± 23377.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6380107,
            "range": "± 405188.51",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21730,
            "range": "± 780.33",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24375,
            "range": "± 582.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34440,
            "range": "± 1961.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105916,
            "range": "± 2569.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000201,
            "range": "± 5816.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85700,
            "range": "± 3624.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16487526,
            "range": "± 16505715.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 40804170,
            "range": "± 12785854.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 24618724,
            "range": "± 16264692.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53096555,
            "range": "± 392410.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52509287,
            "range": "± 404315.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5689071,
            "range": "± 73782.60",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "70617bcb899fed1386370bfe2e947ad9a658670a",
          "message": "Merge pull request #84 from 0x676e67/fix/release-plz-http3-baseline\n\nfix(ci): patch HTTP/3 for release-plz baseline",
          "timestamp": "2026-09-23T09:30:17+08:00",
          "tree_id": "05c00cbb4e10e98f2817099cdd4ec088fff9f517",
          "url": "https://github.com/0x676e67/netty/commit/70617bcb899fed1386370bfe2e947ad9a658670a"
        },
        "date": 1790127218182,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 53454,
            "range": "± 839.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3418482,
            "range": "± 351843.41",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18212,
            "range": "± 185.87",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19168,
            "range": "± 203.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22945,
            "range": "± 607.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75694,
            "range": "± 1196.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999914,
            "range": "± 3540.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 61257,
            "range": "± 771.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15026365,
            "range": "± 16425170.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6826471,
            "range": "± 33680351.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6671897,
            "range": "± 350299.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 87999472,
            "range": "± 21845.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 47652844,
            "range": "± 198689.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4607464,
            "range": "± 72608.67",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "85530ada7a77a3b8d806c1c4bfe131e8d7d2e5a8",
          "message": "refactor(http3): use named polling futures (#82)",
          "timestamp": "2026-09-23T09:32:06+08:00",
          "tree_id": "0bfdaacd50c5eb026fafeee3dd55d2a1a1a92df6",
          "url": "https://github.com/0x676e67/netty/commit/85530ada7a77a3b8d806c1c4bfe131e8d7d2e5a8"
        },
        "date": 1790127407170,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 93672,
            "range": "± 2320.14",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6651866,
            "range": "± 627697.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21390,
            "range": "± 572.95",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23385,
            "range": "± 496.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33922,
            "range": "± 759.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106586,
            "range": "± 3189.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000473,
            "range": "± 8655.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84628,
            "range": "± 3020.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16465695,
            "range": "± 16508923.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8010198,
            "range": "± 132841.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8181068,
            "range": "± 160419.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94497746,
            "range": "± 1110687.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52774809,
            "range": "± 1000003.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5344151,
            "range": "± 139881.09",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7eb449c6a8fb84a4ebe3bda64b1196743ebb5ce6",
          "message": "chore(deps): bump smallvec from 1.15.2 to 1.16.1 (#73)\n\nBumps [smallvec](https://github.com/servo/rust-smallvec) from 1.15.2 to 1.16.1.\n- [Release notes](https://github.com/servo/rust-smallvec/releases)\n- [Commits](https://github.com/servo/rust-smallvec/compare/v1.15.2...v1.16.1)\n\n---\nupdated-dependencies:\n- dependency-name: smallvec\n  dependency-version: 1.16.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-23T09:53:01+08:00",
          "tree_id": "51e4dc1c0a6b9a99e35eff20aafafd0a75903ccb",
          "url": "https://github.com/0x676e67/netty/commit/7eb449c6a8fb84a4ebe3bda64b1196743ebb5ce6"
        },
        "date": 1790128610050,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90898,
            "range": "± 1195.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6323270,
            "range": "± 428768.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21714,
            "range": "± 775.91",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24316,
            "range": "± 489.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34610,
            "range": "± 707.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101644,
            "range": "± 1693.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000063,
            "range": "± 21550.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85003,
            "range": "± 1036.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16313171,
            "range": "± 16368286.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8223047,
            "range": "± 141421.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8116062,
            "range": "± 135116.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 76035967,
            "range": "± 9066524.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54509989,
            "range": "± 923628.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5395218,
            "range": "± 101139.74",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "5fa0311bfb3d1389470f23d2b7020ef338af2635",
          "message": "chore(deps): update http3 to 0.2.0",
          "timestamp": "2026-09-23T11:15:17+08:00",
          "tree_id": "b7b095596653f0ecf7913bf3288710775b892c3b",
          "url": "https://github.com/0x676e67/netty/commit/5fa0311bfb3d1389470f23d2b7020ef338af2635"
        },
        "date": 1790133537008,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 92965,
            "range": "± 2472.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6470268,
            "range": "± 543379.42",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20474,
            "range": "± 386.21",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23087,
            "range": "± 2305.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33137,
            "range": "± 1367.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 103273,
            "range": "± 2054.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000090,
            "range": "± 6903.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84710,
            "range": "± 2802.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16311167,
            "range": "± 16381879.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24664985,
            "range": "± 8587845.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7881368,
            "range": "± 227203.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52584437,
            "range": "± 1311672.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53119464,
            "range": "± 501107.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5542079,
            "range": "± 65544.37",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "5fa0311bfb3d1389470f23d2b7020ef338af2635",
          "message": "chore(deps): update http3 to 0.2.0",
          "timestamp": "2026-09-23T11:15:17+08:00",
          "tree_id": "b7b095596653f0ecf7913bf3288710775b892c3b",
          "url": "https://github.com/0x676e67/netty/commit/5fa0311bfb3d1389470f23d2b7020ef338af2635"
        },
        "date": 1790146916196,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90786,
            "range": "± 1985.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6332441,
            "range": "± 480531.64",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20935,
            "range": "± 926.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23419,
            "range": "± 264.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33852,
            "range": "± 836.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105840,
            "range": "± 2840.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000044,
            "range": "± 5456.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86080,
            "range": "± 2683.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16313261,
            "range": "± 16395199.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32600834,
            "range": "± 544718.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8078405,
            "range": "± 274072.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 95798051,
            "range": "± 1628533.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54309713,
            "range": "± 963872.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5482853,
            "range": "± 78328.28",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa2cb3b12cf43d5ce6b9a23e5ebc8cdc9cbc5448",
          "message": "chore(deps): bump quinn from 0.11.11 to 0.11.12 (#85)",
          "timestamp": "2026-09-23T15:13:26+08:00",
          "tree_id": "3cc03050af78e71fa3e92162467316f5a31928d0",
          "url": "https://github.com/0x676e67/netty/commit/aa2cb3b12cf43d5ce6b9a23e5ebc8cdc9cbc5448"
        },
        "date": 1790147800547,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 93869,
            "range": "± 1866.33",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6619659,
            "range": "± 917042.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21644,
            "range": "± 428.23",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23815,
            "range": "± 350.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33939,
            "range": "± 2100.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106008,
            "range": "± 2725.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999970,
            "range": "± 7365.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84505,
            "range": "± 2370.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16462793,
            "range": "± 16506995.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8010350,
            "range": "± 158902.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8127492,
            "range": "± 184297.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52163049,
            "range": "± 771062.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54669676,
            "range": "± 531263.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5378083,
            "range": "± 92863.76",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa2cb3b12cf43d5ce6b9a23e5ebc8cdc9cbc5448",
          "message": "chore(deps): bump quinn from 0.11.11 to 0.11.12 (#85)",
          "timestamp": "2026-09-23T15:13:26+08:00",
          "tree_id": "3cc03050af78e71fa3e92162467316f5a31928d0",
          "url": "https://github.com/0x676e67/netty/commit/aa2cb3b12cf43d5ce6b9a23e5ebc8cdc9cbc5448"
        },
        "date": 1790249795756,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91693,
            "range": "± 1599.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6280937,
            "range": "± 512343.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21315,
            "range": "± 362.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23601,
            "range": "± 393.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34551,
            "range": "± 1276.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 103935,
            "range": "± 13785.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999975,
            "range": "± 3839.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86273,
            "range": "± 1274.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16134559,
            "range": "± 16446995.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7875028,
            "range": "± 119529.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7765301,
            "range": "± 75122.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 92999848,
            "range": "± 1596007.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54249341,
            "range": "± 740211.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5284845,
            "range": "± 51639.96",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00c269b70675c56e22610699567c493707615734",
          "message": "chore (#138)",
          "timestamp": "2026-09-25T16:46:35+08:00",
          "tree_id": "81d3a95de5cfd7209be946f7cc1f7097396f56d2",
          "url": "https://github.com/0x676e67/netty/commit/00c269b70675c56e22610699567c493707615734"
        },
        "date": 1790326200990,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 89948,
            "range": "± 2156.60",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6379548,
            "range": "± 488999.11",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21207,
            "range": "± 479.45",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23320,
            "range": "± 1691.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33460,
            "range": "± 646.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 107373,
            "range": "± 3328.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000032,
            "range": "± 3670.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85293,
            "range": "± 1317.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16303212,
            "range": "± 16349901.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8165857,
            "range": "± 16428772.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7829594,
            "range": "± 137197.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 95199534,
            "range": "± 1010907.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51386575,
            "range": "± 605236.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5409183,
            "range": "± 72082.06",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "077777f733aa0c54adbe61da56cf3be97bb905a5",
          "message": "chore(deps): bump rustls from 0.23.41 to 0.23.45 (#137)\n\nBumps [rustls](https://github.com/rustls/rustls) from 0.23.41 to 0.23.45.\n- [Release notes](https://github.com/rustls/rustls/releases)\n- [Changelog](https://github.com/rustls/rustls/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/rustls/rustls/compare/v/0.23.41...v/0.23.45)\n\n---\nupdated-dependencies:\n- dependency-name: rustls\n  dependency-version: 0.23.45\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-25T16:47:31+08:00",
          "tree_id": "ba3d4824c07dfbade4abcf738702a9d68d5b2f02",
          "url": "https://github.com/0x676e67/netty/commit/077777f733aa0c54adbe61da56cf3be97bb905a5"
        },
        "date": 1790326268925,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90904,
            "range": "± 9257.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 7162352,
            "range": "± 691700.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21462,
            "range": "± 896.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23821,
            "range": "± 633.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33633,
            "range": "± 668.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105429,
            "range": "± 2532.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000043,
            "range": "± 10438.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86055,
            "range": "± 65759.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16297938,
            "range": "± 16489825.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8016322,
            "range": "± 133281.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7860234,
            "range": "± 115976.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94803353,
            "range": "± 1403335.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55045837,
            "range": "± 3209995.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5513778,
            "range": "± 160192.70",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae79c3cf5fa4915decedc42981fc161b3ca9471b",
          "message": "Clean up release-plz workflow by removing HTTP/3 patch\n\nRemoved HTTP/3 patching steps from the workflow.",
          "timestamp": "2026-09-25T16:53:16+08:00",
          "tree_id": "8090dde82efa51fee302cd4d975da95d13ba8596",
          "url": "https://github.com/0x676e67/netty/commit/ae79c3cf5fa4915decedc42981fc161b3ca9471b"
        },
        "date": 1790326596334,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 62162,
            "range": "± 2726.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4290975,
            "range": "± 92303.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 23697,
            "range": "± 420.03",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24536,
            "range": "± 354.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 28965,
            "range": "± 581.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100948,
            "range": "± 3569.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000259,
            "range": "± 4951.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77360,
            "range": "± 1954.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16782332,
            "range": "± 16410126.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24835943,
            "range": "± 16449343.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8370816,
            "range": "± 78673.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 58148803,
            "range": "± 3330801.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 58793525,
            "range": "± 1102238.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5815033,
            "range": "± 65501.47",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40a116442d9a6f80200ca1433a394825902d2b7f",
          "message": "Update .release-plz.toml",
          "timestamp": "2026-09-25T17:03:28+08:00",
          "tree_id": "1684683e40cacb6ba1a67e9f2d6ff8293117f5c3",
          "url": "https://github.com/0x676e67/netty/commit/40a116442d9a6f80200ca1433a394825902d2b7f"
        },
        "date": 1790327218775,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 29053,
            "range": "± 4186.26",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3225248,
            "range": "± 26798.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 8474,
            "range": "± 62.65",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 9431,
            "range": "± 291.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 13142,
            "range": "± 486.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 38644,
            "range": "± 571.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999929,
            "range": "± 3246.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 54243,
            "range": "± 1931.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 11829380,
            "range": "± 16315099.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 36005335,
            "range": "± 16320716.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3619165,
            "range": "± 31664.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 27194847,
            "range": "± 360330.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 26765659,
            "range": "± 801995.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2805774,
            "range": "± 57081.48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aac6ea010535418eaa4a55f4a5d896ff4e604269",
          "message": "chore(deps): bump rcgen from 0.14.9 to 0.14.10 (#141)\n\nBumps [rcgen](https://github.com/rustls/rcgen) from 0.14.9 to 0.14.10.\n- [Release notes](https://github.com/rustls/rcgen/releases)\n- [Commits](https://github.com/rustls/rcgen/compare/v/0.14.9...v0.14.10)\n\n---\nupdated-dependencies:\n- dependency-name: rcgen\n  dependency-version: 0.14.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-26T00:36:59+08:00",
          "tree_id": "decbb6f87ba3d452b88ee6d9cece46f221949a23",
          "url": "https://github.com/0x676e67/netty/commit/aac6ea010535418eaa4a55f4a5d896ff4e604269"
        },
        "date": 1790354430610,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91537,
            "range": "± 1825.71",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6500051,
            "range": "± 570716.47",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21769,
            "range": "± 606.65",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23724,
            "range": "± 1108.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34216,
            "range": "± 1130.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105947,
            "range": "± 2375.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999726,
            "range": "± 7836.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85159,
            "range": "± 3538.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 32598698,
            "range": "± 16495908.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8014410,
            "range": "± 239569.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7792915,
            "range": "± 209541.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52498574,
            "range": "± 583481.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53488585,
            "range": "± 545238.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5341617,
            "range": "± 148842.67",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba276158354d200b7dbbd2f98b2e0c3524a7f5ce",
          "message": "Update .cliff.toml",
          "timestamp": "2026-09-26T00:37:57+08:00",
          "tree_id": "decbb6f87ba3d452b88ee6d9cece46f221949a23",
          "url": "https://github.com/0x676e67/netty/commit/ba276158354d200b7dbbd2f98b2e0c3524a7f5ce"
        },
        "date": 1790354475567,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 63827,
            "range": "± 827.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4305173,
            "range": "± 151977.95",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 23346,
            "range": "± 304.11",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 24505,
            "range": "± 289.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 29428,
            "range": "± 503.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100553,
            "range": "± 7171.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000241,
            "range": "± 4984.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78102,
            "range": "± 1059.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16980703,
            "range": "± 16328866.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8489800,
            "range": "± 157679.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8537338,
            "range": "± 160933.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 58321284,
            "range": "± 915300.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 57813840,
            "range": "± 484577.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5979731,
            "range": "± 193940.04",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "gngpp",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "8dfe0fa328534bb377439b9368d4adca65193cc0",
          "message": "Update changelog",
          "timestamp": "2026-09-26T00:46:08+08:00",
          "tree_id": "7961f350dc5bcea3dcdf5ead4e84b65996c5a7fd",
          "url": "https://github.com/0x676e67/netty/commit/8dfe0fa328534bb377439b9368d4adca65193cc0"
        },
        "date": 1790354965687,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 96099,
            "range": "± 3419.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6622290,
            "range": "± 557575.22",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21581,
            "range": "± 619.58",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23361,
            "range": "± 439.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34254,
            "range": "± 942.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 111035,
            "range": "± 3113.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000324,
            "range": "± 6832.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84635,
            "range": "± 46548.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 8463653,
            "range": "± 188401.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8345135,
            "range": "± 37164581.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 8210693,
            "range": "± 271170.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52644148,
            "range": "± 700119.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53792504,
            "range": "± 572952.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5577002,
            "range": "± 91964.40",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f598a3edfcc72c4ad0ca7e1a0aff884ee1cff3d7",
          "message": "fix(http2): do not reserve capacity for idle Upgraded streams (#140)\n\nThe send task of an HTTP/2 `Upgraded` stream reserved one byte of capacity at the top of\nevery loop, before any write was queued. As with `PipeToSendStream` before #4061, an idle\ntunnel then pins the last byte of the connection-level window, and a second stream can\ndeadlock against peers that only send WINDOW_UPDATE once their window is exhausted.\n\nPull the next write from the channel first, hold it until h2 has capacity, and only then\nreserve. The next write is still not pulled before the held one is handed to h2, so the\nwriter keeps seeing backpressure. The task now always polls the channel when it holds\nnothing, which makes the separate close notification unnecessary, so remove it.\n\nRefs #4003\n\nLocal adaptation: retain netty's http2 crate paths and Tokio I/O traits.\nUse the existing deterministic CONNECT driver with an upstream Hyper server\ninstead of the upstream raw h2 server. Keep the server's upgraded receive\nside unread to withhold WINDOW_UPDATE, and assert that the second one-byte\nrequest completes before reading the tunnel. No dependency changes.\n\nCo-authored-by: Leo Camus <leo.camus23@gmail.com>",
          "timestamp": "2026-09-28T01:11:53+08:00",
          "tree_id": "4bea3af3236f623ccb8ee0dbbdecae48f23036c1",
          "url": "https://github.com/0x676e67/netty/commit/f598a3edfcc72c4ad0ca7e1a0aff884ee1cff3d7"
        },
        "date": 1790529347364,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91245,
            "range": "± 3639.87",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6783146,
            "range": "± 660201.32",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21550,
            "range": "± 521.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23745,
            "range": "± 505.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33764,
            "range": "± 944.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 104795,
            "range": "± 2326.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999897,
            "range": "± 5175.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86141,
            "range": "± 2023.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16221117,
            "range": "± 16396430.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7963053,
            "range": "± 131896.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7943678,
            "range": "± 141311.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94300042,
            "range": "± 1703443.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54704235,
            "range": "± 894184.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5468411,
            "range": "± 186756.95",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c8cc0af2338f5a28cb46013e5402b4dcca50a1d",
          "message": "Update Cargo.toml",
          "timestamp": "2026-09-28T16:09:28+08:00",
          "tree_id": "2161c2087ec6c9c792233ac4d5407aac48b27ea1",
          "url": "https://github.com/0x676e67/netty/commit/2c8cc0af2338f5a28cb46013e5402b4dcca50a1d"
        },
        "date": 1790583184128,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91963,
            "range": "± 1723.57",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6381024,
            "range": "± 483977.03",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20741,
            "range": "± 475.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23054,
            "range": "± 529.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33602,
            "range": "± 668.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102284,
            "range": "± 4909.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999791,
            "range": "± 9751.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84357,
            "range": "± 1967.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16102162,
            "range": "± 16431590.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7763229,
            "range": "± 150781.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7661593,
            "range": "± 140463.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 92389274,
            "range": "± 1008484.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53111277,
            "range": "± 1266404.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5256546,
            "range": "± 154394.29",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b1799b6459a72186108bd8808f9ed11e0402999",
          "message": "chore: bump MSRV to 1.98 and edition to 2024 (#142)",
          "timestamp": "2026-09-30T01:31:16+08:00",
          "tree_id": "ea806da3a09396cb1ac9245db77e12a6832f2996",
          "url": "https://github.com/0x676e67/netty/commit/0b1799b6459a72186108bd8808f9ed11e0402999"
        },
        "date": 1790703303875,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 37023,
            "range": "± 652.70",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3617992,
            "range": "± 107229.02",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 11962,
            "range": "± 265.57",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 13492,
            "range": "± 241.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19780,
            "range": "± 452.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 55297,
            "range": "± 3076.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000136,
            "range": "± 26431.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 65495,
            "range": "± 1588.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12825360,
            "range": "± 16461375.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 21289209,
            "range": "± 8571168.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 20872923,
            "range": "± 8688784.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 74991722,
            "range": "± 42017727.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 33342430,
            "range": "± 334108.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3410782,
            "range": "± 49666.86",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e662849da65d1becd823aad2ee200bdf5b410df",
          "message": "chore(deps): bump smallvec from 1.16.1 to 1.16.2 (#143)\n\nBumps [smallvec](https://github.com/servo/rust-smallvec) from 1.16.1 to 1.16.2.\n- [Release notes](https://github.com/servo/rust-smallvec/releases)\n- [Commits](https://github.com/servo/rust-smallvec/compare/v1.16.1...v1.16.2)\n\n---\nupdated-dependencies:\n- dependency-name: smallvec\n  dependency-version: 1.16.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-03T07:34:50+08:00",
          "tree_id": "be692bea1391131c440a17780368cbbfac950e69",
          "url": "https://github.com/0x676e67/netty/commit/7e662849da65d1becd823aad2ee200bdf5b410df"
        },
        "date": 1790984264577,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 41235,
            "range": "± 848.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2649014,
            "range": "± 114865.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17622,
            "range": "± 4413.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16971,
            "range": "± 199.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19871,
            "range": "± 759.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 59857,
            "range": "± 2022.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999979,
            "range": "± 2133.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 51245,
            "range": "± 601.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13652694,
            "range": "± 16491545.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 29601755,
            "range": "± 17314373.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5216660,
            "range": "± 93315.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 36168679,
            "range": "± 2882370.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 36839005,
            "range": "± 1907525.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3638774,
            "range": "± 191116.89",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8652ddf5e386d66b7f03cceedbc6b319d849762",
          "message": "fix(http1): close canceled connections without flushing (#145)\n\n* fix(http1): close canceled connections without flushing\n\n* fix(http1): skip the shutdown flush for unfinished uploads\n\n* test(http1): drive abandoned uploads against a transport that stops reading",
          "timestamp": "2026-10-03T23:12:34+08:00",
          "tree_id": "92d232c95e48f040d546575b9a02e3cc9e8f84b0",
          "url": "https://github.com/0x676e67/netty/commit/f8652ddf5e386d66b7f03cceedbc6b319d849762"
        },
        "date": 1791040578316,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 24734,
            "range": "± 695.69",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3170293,
            "range": "± 28819.28",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 7141,
            "range": "± 96.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7923,
            "range": "± 481.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10812,
            "range": "± 95.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32487,
            "range": "± 920.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000060,
            "range": "± 14392.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 47339,
            "range": "± 8586.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 11184643,
            "range": "± 16348190.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 19364772,
            "range": "± 16401837.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 27639443,
            "range": "± 8249958.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 65209325,
            "range": "± 2320785.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 23409250,
            "range": "± 416838.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2406893,
            "range": "± 28535.29",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3fa91527201cd138ad3c20ef50547cfc17b734a2",
          "message": "style(lib): address cast-possible-truncation clippy findings (#148)",
          "timestamp": "2026-10-06T00:14:44+08:00",
          "tree_id": "188b75cc71920badb6751db9357442132a730b8e",
          "url": "https://github.com/0x676e67/netty/commit/3fa91527201cd138ad3c20ef50547cfc17b734a2"
        },
        "date": 1791217087748,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90370,
            "range": "± 2476.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6383607,
            "range": "± 574896.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21372,
            "range": "± 456.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23536,
            "range": "± 520.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33832,
            "range": "± 2246.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106187,
            "range": "± 8470.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000125,
            "range": "± 4886.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84088,
            "range": "± 1426.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16145263,
            "range": "± 16407529.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7953506,
            "range": "± 99961.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7674504,
            "range": "± 75083.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 71399906,
            "range": "± 8262054.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50806740,
            "range": "± 340329.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5466097,
            "range": "± 58732.98",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "663b094fe80389c393880d8d5168c73131629336",
          "message": "perf(body): skip waking a closed peer when a channel end drops (#150)",
          "timestamp": "2026-10-06T07:39:06+08:00",
          "tree_id": "20444bd06cd353aca03e306de52701caa09b1184",
          "url": "https://github.com/0x676e67/netty/commit/663b094fe80389c393880d8d5168c73131629336"
        },
        "date": 1791243760264,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 50123,
            "range": "± 748.31",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3260042,
            "range": "± 88001.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18223,
            "range": "± 379.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19250,
            "range": "± 358.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 23070,
            "range": "± 368.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75765,
            "range": "± 2158.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999851,
            "range": "± 3087.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 61142,
            "range": "± 899.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14938630,
            "range": "± 8403515.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6609082,
            "range": "± 52453.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6551631,
            "range": "± 122219.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 86800356,
            "range": "± 911796.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44982613,
            "range": "± 717123.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4536094,
            "range": "± 89196.20",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22a2b4aa4fa8cfa532792ecfa6cc176d891fda10",
          "message": "feat(http1): add max_header_size limit for server and client (#149)\n\nAdds max_header_size(val: usize) on both server and client HTTP/1 builders.\nThis allows configuring an explicit byte limit for request/response headers\n(including the start line and chunked trailers).\n\nWhen the limit is exceeded:\n- On server: responds with 431 Request Header Fields Too Large and closes the connection.\n- On client: returns a Parse::TooLarge error (is_parse_too_large).\n- On chunked decoder: replaces existing TODO in proto/h1/conn.rs with the configured h1_max_header_size.\n\nCloses #3832.\n\nLocal adaptation: expose the client setting through Http1OptionsBuilder and the existing owned-builder API; omit server-only code because netty has no server implementation. Keep the existing parser configuration borrow and error classifiers. Replace raw-socket client regressions with an upstream Hyper server and cover the existing chunked trailer decoder.\n\nLocal adaptation: use the repository's Rust 2024 let-chain form for the header-limit guards to satisfy local Clippy without changing the comparisons or error behavior.\n\nCo-authored-by: Dahale Aditya Dnyaneshwar <adityadahale96@gmail.com>",
          "timestamp": "2026-10-06T08:36:34+08:00",
          "tree_id": "cc89363f26b70bad7f83916d5c6ddef40d93bad9",
          "url": "https://github.com/0x676e67/netty/commit/22a2b4aa4fa8cfa532792ecfa6cc176d891fda10"
        },
        "date": 1791247253312,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 93026,
            "range": "± 2572.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6720571,
            "range": "± 509468.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21753,
            "range": "± 526.79",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23921,
            "range": "± 1201.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34109,
            "range": "± 538.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 110339,
            "range": "± 7314.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999864,
            "range": "± 9259.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84419,
            "range": "± 1586.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16303834,
            "range": "± 16432573.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8269576,
            "range": "± 255845.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 32668528,
            "range": "± 8169328.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 97608982,
            "range": "± 1782989.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54692913,
            "range": "± 1986756.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5512541,
            "range": "± 206565.78",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3703f250846b832f222dc284e84af771c7e855a2",
          "message": "feat(http2): gate extended CONNECT on peer SETTINGS (#151)",
          "timestamp": "2026-10-08T00:06:08+08:00",
          "tree_id": "a2471b2e81dbabf6607b53953083168fd9e0fe44",
          "url": "https://github.com/0x676e67/netty/commit/3703f250846b832f222dc284e84af771c7e855a2"
        },
        "date": 1791389505903,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 91758,
            "range": "± 3411.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 6994341,
            "range": "± 553337.41",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20761,
            "range": "± 504.59",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23109,
            "range": "± 616.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34020,
            "range": "± 742.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 104887,
            "range": "± 2509.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000485,
            "range": "± 11417.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86090,
            "range": "± 1726.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16217027,
            "range": "± 8325401.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7920358,
            "range": "± 102827.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7693052,
            "range": "± 195064.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52185670,
            "range": "± 637291.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53928306,
            "range": "± 589617.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5319457,
            "range": "± 90109.85",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5ec55002583e16c0730247e1a3a406e76d3bd24",
          "message": "fix(http1): let a Connection close token win over a later keep-alive (#147)",
          "timestamp": "2026-10-08T00:06:30+08:00",
          "tree_id": "5018626c1ec977920c97ec128a4991aba7472c11",
          "url": "https://github.com/0x676e67/netty/commit/a5ec55002583e16c0730247e1a3a406e76d3bd24"
        },
        "date": 1791389533740,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 93838,
            "range": "± 4441.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 7061690,
            "range": "± 503638.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21406,
            "range": "± 1077.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23975,
            "range": "± 821.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34266,
            "range": "± 1713.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 110248,
            "range": "± 3242.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000104,
            "range": "± 23990.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85767,
            "range": "± 2649.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16320544,
            "range": "± 16340252.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7990448,
            "range": "± 160156.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7778988,
            "range": "± 101553.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 94408874,
            "range": "± 2210798.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52855474,
            "range": "± 668948.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5353398,
            "range": "± 77098.72",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e89ccbf31331f9b3638e447632bab3a3b72e997",
          "message": "feat(proxy): add HTTP CONNECT tunnel connector (#152)\n\n* feat(proxy): add HTTP CONNECT tunnel connector\n\n* fix(proxy): validate CONNECT target and harden tunnel handshake\n\n* test(proxy): use Hyper for CONNECT regressions",
          "timestamp": "2026-10-15T08:50:22+08:00",
          "tree_id": "8ed04e59e983752b7d5a57ea493ec22dca0a2597",
          "url": "https://github.com/0x676e67/netty/commit/6e89ccbf31331f9b3638e447632bab3a3b72e997"
        },
        "date": 1792025691893,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 39233,
            "range": "± 1030.37",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2730939,
            "range": "± 126041.61",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15591,
            "range": "± 433.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16433,
            "range": "± 755.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19081,
            "range": "± 762.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 61230,
            "range": "± 1294.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000084,
            "range": "± 17059.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 49255,
            "range": "± 649.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13278433,
            "range": "± 16505276.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 21976177,
            "range": "± 8267625.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4976365,
            "range": "± 242521.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 33563109,
            "range": "± 1685054.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35163128,
            "range": "± 385657.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3455135,
            "range": "± 180747.50",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e7f1c6c373ca2784c3fdd5262a701946d1262cd",
          "message": "chore(deps): bump hyper from 1.11.1 to 1.12.0 (#156)\n\nBumps [hyper](https://github.com/hyperium/hyper) from 1.11.1 to 1.12.0.\n- [Release notes](https://github.com/hyperium/hyper/releases)\n- [Changelog](https://github.com/hyperium/hyper/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/hyperium/hyper/compare/v1.11.1...v1.12.0)\n\n---\nupdated-dependencies:\n- dependency-name: hyper\n  dependency-version: 1.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T08:50:49+08:00",
          "tree_id": "90c2197049f2a143ce7d40c1632f78d219b734ed",
          "url": "https://github.com/0x676e67/netty/commit/1e7f1c6c373ca2784c3fdd5262a701946d1262cd"
        },
        "date": 1792025747871,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 24774,
            "range": "± 704.67",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2985519,
            "range": "± 46434.59",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 7188,
            "range": "± 125.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7824,
            "range": "± 72.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 11209,
            "range": "± 44.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 34119,
            "range": "± 741.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000244,
            "range": "± 12706.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 46238,
            "range": "± 358.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 11167048,
            "range": "± 16340732.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 19704561,
            "range": "± 16556840.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2970694,
            "range": "± 49355.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 64211876,
            "range": "± 2341015.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 24113752,
            "range": "± 1941078.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2575147,
            "range": "± 198680.95",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df70076402bb5c497f5930e2eb96696eff747452",
          "message": "chore(deps): bump smallvec from 1.16.2 to 1.16.3 (#158)\n\nBumps [smallvec](https://github.com/servo/rust-smallvec) from 1.16.2 to 1.16.3.\n- [Release notes](https://github.com/servo/rust-smallvec/releases)\n- [Commits](https://github.com/servo/rust-smallvec/compare/v1.16.2...v1.16.3)\n\n---\nupdated-dependencies:\n- dependency-name: smallvec\n  dependency-version: 1.16.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T08:51:07+08:00",
          "tree_id": "1a686e2dfbf1909a7867b64d9ba23ef9075125e7",
          "url": "https://github.com/0x676e67/netty/commit/df70076402bb5c497f5930e2eb96696eff747452"
        },
        "date": 1792026115935,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 41817,
            "range": "± 672.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2967813,
            "range": "± 278134.40",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15643,
            "range": "± 274.37",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16200,
            "range": "± 268.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18966,
            "range": "± 235.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 58743,
            "range": "± 1111.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999928,
            "range": "± 5700.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 51251,
            "range": "± 1794.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13824226,
            "range": "± 16458130.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5328100,
            "range": "± 530399.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5237756,
            "range": "± 168897.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 35343735,
            "range": "± 896598.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 36231186,
            "range": "± 1338699.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3529796,
            "range": "± 256911.79",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e86e91377b7bdb2042d6db49c23f54e2cecca967",
          "message": "chore(deps): bump h2 from 0.4.19 to 0.4.20 (#157)\n\nBumps [h2](https://github.com/hyperium/h2) from 0.4.19 to 0.4.20.\n- [Release notes](https://github.com/hyperium/h2/releases)\n- [Changelog](https://github.com/hyperium/h2/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/hyperium/h2/compare/v0.4.19...v0.4.20)\n\n---\nupdated-dependencies:\n- dependency-name: h2\n  dependency-version: 0.4.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-15T08:51:29+08:00",
          "tree_id": "4b03c159164547336616a10437cac5eb64e0c3fa",
          "url": "https://github.com/0x676e67/netty/commit/e86e91377b7bdb2042d6db49c23f54e2cecca967"
        },
        "date": 1792026152295,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 42008,
            "range": "± 2192.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2420520,
            "range": "± 266675.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15576,
            "range": "± 536.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16147,
            "range": "± 222.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18711,
            "range": "± 921.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 55498,
            "range": "± 1523.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999989,
            "range": "± 7379.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 50550,
            "range": "± 585.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13653347,
            "range": "± 16334438.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8227990,
            "range": "± 16652675.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4986309,
            "range": "± 134796.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 32733904,
            "range": "± 1289604.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 32616066,
            "range": "± 3202149.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3429826,
            "range": "± 274457.66",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c475e73d4ade28d43d0f9530a58262623c2a24a",
          "message": "feat(proxy): add SOCKS connector backed by tokio-socks (#161)",
          "timestamp": "2026-10-16T09:58:24+08:00",
          "tree_id": "577000f2b888221fd3e0fd2ef1281ec58403b2a8",
          "url": "https://github.com/0x676e67/netty/commit/6c475e73d4ade28d43d0f9530a58262623c2a24a"
        },
        "date": 1792116096334,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 67022,
            "range": "± 2271.95",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4071341,
            "range": "± 331966.18",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20745,
            "range": "± 368.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22446,
            "range": "± 524.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33224,
            "range": "± 1761.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 109444,
            "range": "± 2105.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999867,
            "range": "± 8182.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85544,
            "range": "± 1374.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16237140,
            "range": "± 16371266.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7994402,
            "range": "± 95698.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 24364309,
            "range": "± 8336856.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52198988,
            "range": "± 386189.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53348772,
            "range": "± 515783.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5293142,
            "range": "± 112065.41",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed7c465bd020ca4ee7a1c14f5faec610d227bdc4",
          "message": "chore(deps): bump want from 0.3.1 to 0.3.2 (#160)",
          "timestamp": "2026-10-17T00:55:34+08:00",
          "tree_id": "d5094229cdb7513c8720cd2241a502affd6c59f3",
          "url": "https://github.com/0x676e67/netty/commit/ed7c465bd020ca4ee7a1c14f5faec610d227bdc4"
        },
        "date": 1792169942299,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 71575,
            "range": "± 2268.28",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4209874,
            "range": "± 220249.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21595,
            "range": "± 583.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23365,
            "range": "± 887.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34533,
            "range": "± 1129.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106139,
            "range": "± 3704.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999891,
            "range": "± 6179.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 84904,
            "range": "± 3524.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16143448,
            "range": "± 16373253.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24285803,
            "range": "± 16719174.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7751534,
            "range": "± 120712.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 96196686,
            "range": "± 1117186.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54402231,
            "range": "± 489149.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5619963,
            "range": "± 101770.02",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "688f481deeebc3a2d592efd6866ed8636f542da9",
          "message": "fix(http1): always remove content-length if transfer-encoding is sent (#165)\n\nLocal adaptation: use netty's Encode fields in the regression test; the h1_max_header_size initializers are already present.\n\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>",
          "timestamp": "2026-10-20T00:02:40+08:00",
          "tree_id": "95e94fc565d3d87cb4b619852a8d0ff51debbaf1",
          "url": "https://github.com/0x676e67/netty/commit/688f481deeebc3a2d592efd6866ed8636f542da9"
        },
        "date": 1792425959809,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69150,
            "range": "± 1146.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3959324,
            "range": "± 198316.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21365,
            "range": "± 317.83",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23320,
            "range": "± 502.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34511,
            "range": "± 531.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 108673,
            "range": "± 2768.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000066,
            "range": "± 9091.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86042,
            "range": "± 1991.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 32559560,
            "range": "± 16394322.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8076553,
            "range": "± 162287.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 24209064,
            "range": "± 8271993.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 51829228,
            "range": "± 727070.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51366089,
            "range": "± 992501.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5410238,
            "range": "± 71511.91",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6dd9291f2823dfe615b1ae41c4f16afa3ae7cb0",
          "message": "fix(http1): remove content-length if transfer-encoding is auto-added (#166)\n\nLocal adaptation: use netty's Encode fields in the regression test.\n\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>",
          "timestamp": "2026-10-20T11:08:26+08:00",
          "tree_id": "b785bf7a4dd8f1bcf0cf64bc8eec20c2a9af8784",
          "url": "https://github.com/0x676e67/netty/commit/f6dd9291f2823dfe615b1ae41c4f16afa3ae7cb0"
        },
        "date": 1792465926071,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70181,
            "range": "± 820.66",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4130278,
            "range": "± 212743.03",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21506,
            "range": "± 516.28",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23559,
            "range": "± 928.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34381,
            "range": "± 1018.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102863,
            "range": "± 1814.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000219,
            "range": "± 25770.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86838,
            "range": "± 1795.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 8012176,
            "range": "± 273148.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 28708941,
            "range": "± 13135325.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7715633,
            "range": "± 105468.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49727551,
            "range": "± 429207.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51987636,
            "range": "± 285199.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5337272,
            "range": "± 94158.05",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cfc04f41fa9b5a6cab5560acf05150933c81fb62",
          "message": "chore(deps): bump tokio from 1.53.1 to 1.53.3 (#169)\n\nBumps [tokio](https://github.com/tokio-rs/tokio) from 1.53.1 to 1.53.3.\n- [Release notes](https://github.com/tokio-rs/tokio/releases)\n- [Commits](https://github.com/tokio-rs/tokio/compare/tokio-1.53.1...tokio-1.53.3)\n\n---\nupdated-dependencies:\n- dependency-name: tokio\n  dependency-version: 1.53.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-20T20:33:19+08:00",
          "tree_id": "f61b802f1a82bf73ed43fa85f2afb2999989d629",
          "url": "https://github.com/0x676e67/netty/commit/cfc04f41fa9b5a6cab5560acf05150933c81fb62"
        },
        "date": 1792499790991,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49601,
            "range": "± 1060.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3357762,
            "range": "± 171315.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17946,
            "range": "± 281.36",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18615,
            "range": "± 256.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22903,
            "range": "± 857.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 75588,
            "range": "± 2240.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000046,
            "range": "± 34447.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 61645,
            "range": "± 1494.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 6480748,
            "range": "± 62529.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6408458,
            "range": "± 85472.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6227393,
            "range": "± 67070.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 85400059,
            "range": "± 41218398.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44402084,
            "range": "± 878341.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4545811,
            "range": "± 34312.70",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3070e0515e28af4177695cb2b2bfcbed6dbb561c",
          "message": "feat(http3)!: configure pseudo-header order through options (#167)",
          "timestamp": "2026-10-21T11:02:32+08:00",
          "tree_id": "10a206983e3714ee501ed794b9876ba48791ffd5",
          "url": "https://github.com/0x676e67/netty/commit/3070e0515e28af4177695cb2b2bfcbed6dbb561c"
        },
        "date": 1792551954642,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 54344,
            "range": "± 1069.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3354185,
            "range": "± 185141.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18077,
            "range": "± 204.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18775,
            "range": "± 251.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 23032,
            "range": "± 405.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 77733,
            "range": "± 2121.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999944,
            "range": "± 20278.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 61986,
            "range": "± 985.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 30821295,
            "range": "± 8285387.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6446855,
            "range": "± 80057.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6362016,
            "range": "± 404142.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 43316887,
            "range": "± 587439.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44515805,
            "range": "± 399885.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4594815,
            "range": "± 56870.85",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e83ecb4a23ef6b96ea55f9a410a4955cf1e49683",
          "message": "feat(proxy): add SOCKS5 UDP ASSOCIATE with sans-IO datagram framing (#154)\n\n* feat(proxy): add HTTP CONNECT tunnel connector\n\n* feat(proxy): add SOCKS connector backed by tokio-socks\n\n* feat(proxy): add SOCKS5 UDP ASSOCIATE with sans-IO datagram framing\n\n* fix(proxy): validate CONNECT target and harden tunnel handshake\n\n* test(proxy): use Hyper for CONNECT regressions\n\n* fix(proxy): check SOCKS destination and credentials before connecting\n\n* fix(proxy): split mixed SOCKS5 UDP batches and read mapped addresses as IPv4\n\n* test(proxy): relay SOCKS5 UDP through fast-socks5\n\n* fix(proxy): match link-local SOCKS5 relays by scope\n\n* test(proxy): move QUIC relay fixture to local harness\n\n* feat(proxy): keep the control peer's scope in SOCKS5 relay_addr\n\n* test(proxy): answer SOCKS5 handshakes with fast-socks5",
          "timestamp": "2026-10-22T10:13:21+08:00",
          "tree_id": "20f91c9896251342bb02877c136bcc8dc34fb1ba",
          "url": "https://github.com/0x676e67/netty/commit/e83ecb4a23ef6b96ea55f9a410a4955cf1e49683"
        },
        "date": 1792635415607,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69735,
            "range": "± 1252.46",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4264982,
            "range": "± 274014.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21075,
            "range": "± 588.16",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23184,
            "range": "± 662.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34095,
            "range": "± 977.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 105054,
            "range": "± 2571.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000631,
            "range": "± 52640.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 86535,
            "range": "± 1327.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 24798362,
            "range": "± 8258228.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7899565,
            "range": "± 115170.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7687781,
            "range": "± 111348.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 92997281,
            "range": "± 41999966.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52236638,
            "range": "± 1283889.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5428026,
            "range": "± 94961.08",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b1a9e1934006edb2c7e336f083384a7217437cb",
          "message": "ci: run on pushes to main (#173)",
          "timestamp": "2026-10-22T16:00:06+08:00",
          "tree_id": "48484858dc1f1b59ea809f1a8f1e6268c8956f05",
          "url": "https://github.com/0x676e67/netty/commit/8b1a9e1934006edb2c7e336f083384a7217437cb"
        },
        "date": 1792656206179,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69979,
            "range": "± 1227.55",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4036103,
            "range": "± 216621.55",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21343,
            "range": "± 643.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23038,
            "range": "± 285.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33799,
            "range": "± 666.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 108635,
            "range": "± 8297.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999955,
            "range": "± 6594.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 85953,
            "range": "± 1630.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 8351528,
            "range": "± 113560.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7848418,
            "range": "± 192822.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7556227,
            "range": "± 157400.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 51583619,
            "range": "± 8640992.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53102460,
            "range": "± 875511.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5377137,
            "range": "± 100607.90",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c671f45299bff5b6a8bcc4c37dafbc0dba0d0f6f",
          "message": "perf(http2): shrink tasks and defer cancellation channel allocation (#182)",
          "timestamp": "2026-10-27T07:11:20+08:00",
          "tree_id": "33416a755911a982642df5b7df5b019963765d1c",
          "url": "https://github.com/0x676e67/netty/commit/c671f45299bff5b6a8bcc4c37dafbc0dba0d0f6f"
        },
        "date": 1793056475457,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 42083,
            "range": "± 1110.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3121914,
            "range": "± 645966.41",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 16286,
            "range": "± 453.97",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16958,
            "range": "± 310.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19734,
            "range": "± 19023.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 60829,
            "range": "± 1253.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000199,
            "range": "± 21835.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 49925,
            "range": "± 721.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13784615,
            "range": "± 16510984.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 26330525,
            "range": "± 9580558.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5297618,
            "range": "± 167045.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 35559054,
            "range": "± 1778598.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 37640247,
            "range": "± 6490265.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3851713,
            "range": "± 251598.46",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ead9810b68e9bc0cc0e431757d68b62316b114c",
          "message": "chore(deps): bump tokio-test from 0.4.5 to 0.4.6 (#144)",
          "timestamp": "2026-10-27T07:11:45+08:00",
          "tree_id": "2e7674d29e76ec691b6add12a7ce3e47e56d9291",
          "url": "https://github.com/0x676e67/netty/commit/9ead9810b68e9bc0cc0e431757d68b62316b114c"
        },
        "date": 1793056482145,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49383,
            "range": "± 670.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3302192,
            "range": "± 255240.51",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18196,
            "range": "± 681.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18896,
            "range": "± 262.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 23084,
            "range": "± 316.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 78949,
            "range": "± 1666.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000179,
            "range": "± 24229.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 59676,
            "range": "± 1229.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14770879,
            "range": "± 16528184.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6658259,
            "range": "± 54588.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6531801,
            "range": "± 50481.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 45657306,
            "range": "± 376184.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 47441038,
            "range": "± 491852.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4715898,
            "range": "± 35137.22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8c39fd90d364d8327115c0d6555f54373668342",
          "message": "Merge pull request #162 from 0x676e67/demo/proxy-masque\n\nfeat(proxy): add MASQUE CONNECT-UDP client",
          "timestamp": "2026-10-27T15:11:33+08:00",
          "tree_id": "257fe16399eda2812114d7ca9ae203d62fe1b6f3",
          "url": "https://github.com/0x676e67/netty/commit/e8c39fd90d364d8327115c0d6555f54373668342"
        },
        "date": 1793085329940,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69387,
            "range": "± 969.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3987175,
            "range": "± 87786.86",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21655,
            "range": "± 354.84",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23284,
            "range": "± 312.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32691,
            "range": "± 5430.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 112926,
            "range": "± 1594.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000027,
            "range": "± 3137.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 80378,
            "range": "± 1383.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16288839,
            "range": "± 16355925.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8073795,
            "range": "± 96709.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7709168,
            "range": "± 94476.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 52386436,
            "range": "± 774679.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51917297,
            "range": "± 876215.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5259127,
            "range": "± 54391.64",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d59857a0700b9f8f7989a38c1a378592926eb23e",
          "message": "Update README.md",
          "timestamp": "2026-10-27T17:09:11+08:00",
          "tree_id": "0e0d1d3673964b40913bf59a2d24e86e8ca04bb6",
          "url": "https://github.com/0x676e67/netty/commit/d59857a0700b9f8f7989a38c1a378592926eb23e"
        },
        "date": 1793092363180,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69761,
            "range": "± 1962.11",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3968442,
            "range": "± 213107.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21754,
            "range": "± 261.35",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23426,
            "range": "± 648.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34155,
            "range": "± 607.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 113672,
            "range": "± 3051.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000233,
            "range": "± 42063.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 81675,
            "range": "± 1516.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 16186389,
            "range": "± 16389275.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8112912,
            "range": "± 141170.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7820986,
            "range": "± 78784.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 96011078,
            "range": "± 990916.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54829415,
            "range": "± 1880375.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5276874,
            "range": "± 400614.12",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eafb182c1bed6be7f20a6878743994a9e515b9cb",
          "message": "ci: add PR template check (#187)",
          "timestamp": "2026-10-27T20:24:25+08:00",
          "tree_id": "f543d3a00353b1ecc0c1a4487d57a7342a0b81b4",
          "url": "https://github.com/0x676e67/netty/commit/eafb182c1bed6be7f20a6878743994a9e515b9cb"
        },
        "date": 1793104063817,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 41202,
            "range": "± 1091.05",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2623776,
            "range": "± 709803.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15562,
            "range": "± 722.22",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16339,
            "range": "± 410.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18901,
            "range": "± 821.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 60062,
            "range": "± 1933.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999981,
            "range": "± 5793.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 48821,
            "range": "± 1405.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13450537,
            "range": "± 16569638.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 29593115,
            "range": "± 17345883.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5156720,
            "range": "± 109341.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 34512636,
            "range": "± 4006423.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 34466463,
            "range": "± 4722236.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3453974,
            "range": "± 143942.64",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4da422fe6470c95432b85bef5d1d5a691a8beff9",
          "message": "Merge pull request #164 from 0x676e67/demo/proxy-masque-h2\n\nfeat(proxy): add MASQUE CONNECT-UDP over HTTP/2",
          "timestamp": "2026-10-28T06:03:51+08:00",
          "tree_id": "9cd00ad5650d5f20e1789c4541bd0e3b08739704",
          "url": "https://github.com/0x676e67/netty/commit/4da422fe6470c95432b85bef5d1d5a691a8beff9"
        },
        "date": 1793138849133,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 41145,
            "range": "± 2285.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2657448,
            "range": "± 189250.42",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15355,
            "range": "± 1128.71",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16359,
            "range": "± 1141.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18147,
            "range": "± 1272.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 56936,
            "range": "± 4000.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000018,
            "range": "± 26600.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 48898,
            "range": "± 2858.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 21799860,
            "range": "± 8284393.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 13715853,
            "range": "± 24671852.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4820572,
            "range": "± 367511.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 32457678,
            "range": "± 1731194.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 40782240,
            "range": "± 9734972.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3449236,
            "range": "± 343251.91",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b877a6f4efc661c534ac4dbff2032a899b668780",
          "message": "chore(deps): bump tokio from 1.53.3 to 1.54.1 (#185)\n\nBumps [tokio](https://github.com/tokio-rs/tokio) from 1.53.3 to 1.54.1.\n- [Release notes](https://github.com/tokio-rs/tokio/releases)\n- [Commits](https://github.com/tokio-rs/tokio/compare/tokio-1.53.3...tokio-1.54.1)\n\n---\nupdated-dependencies:\n- dependency-name: tokio\n  dependency-version: 1.54.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-28T06:04:14+08:00",
          "tree_id": "5d49b8bef7b956abe64fa34a40c03593117af3a0",
          "url": "https://github.com/0x676e67/netty/commit/b877a6f4efc661c534ac4dbff2032a899b668780"
        },
        "date": 1793138917176,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69216,
            "range": "± 1387.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4463817,
            "range": "± 395008.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21817,
            "range": "± 724.51",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23019,
            "range": "± 502.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34247,
            "range": "± 1005.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106725,
            "range": "± 1629.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40998898,
            "range": "± 29772.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 82648,
            "range": "± 1438.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 48999993,
            "range": "± 125243.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32601568,
            "range": "± 24743628.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 24286396,
            "range": "± 8238166.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 53997687,
            "range": "± 1637999.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 54702057,
            "range": "± 872289.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5500020,
            "range": "± 172141.58",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41977320273a564e9e26b597e5d91ecdab7d8bb4",
          "message": "perf(http3): box connection task to shrink spawned futures (#189)",
          "timestamp": "2026-10-29T09:36:03+08:00",
          "tree_id": "78bf423aed8f08cdd51954fa8a1a3c54d915a965",
          "url": "https://github.com/0x676e67/netty/commit/41977320273a564e9e26b597e5d91ecdab7d8bb4"
        },
        "date": 1793237878630,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 28367,
            "range": "± 4201.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3057586,
            "range": "± 33573.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 7108,
            "range": "± 58.94",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7692,
            "range": "± 98.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10585,
            "range": "± 104.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 31469,
            "range": "± 1573.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41001215,
            "range": "± 79224.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 42334,
            "range": "± 781.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 23401443,
            "range": "± 8410666.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3009648,
            "range": "± 50530.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2885281,
            "range": "± 59708.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 25561964,
            "range": "± 43535804.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 22257389,
            "range": "± 344827.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2319742,
            "range": "± 20083.06",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "163c6b45973b8b7acec1a66e24e160349a546374",
          "message": "fix(masque): stop HTTP/2 tunnel receive on drop and close sends on reset (#188)\n\n* fix(masque): stop HTTP/2 receiving when the receiver drops and report resets to the sender\n\n* perf(masque): stop HTTP/2 receiving through a flag instead of a per-read lock",
          "timestamp": "2026-10-29T09:36:39+08:00",
          "tree_id": "fe5446ffaf5cbf0e333eca7c774fd03c01c9b870",
          "url": "https://github.com/0x676e67/netty/commit/163c6b45973b8b7acec1a66e24e160349a546374"
        },
        "date": 1793237931109,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 53170,
            "range": "± 939.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3260542,
            "range": "± 30354.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18112,
            "range": "± 216.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18731,
            "range": "± 1794.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22686,
            "range": "± 500.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 78633,
            "range": "± 2114.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999581,
            "range": "± 21453.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58974,
            "range": "± 1090.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 31032265,
            "range": "± 8453933.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 24465655,
            "range": "± 26056288.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6667350,
            "range": "± 105860.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 44293431,
            "range": "± 707802.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 45364673,
            "range": "± 176176.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4591691,
            "range": "± 35232.34",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6aa7db7cdfb3f400f6bc4dbca16104e242437aa1",
          "message": "chore(deps): bump tokio-util from 0.7.19 to 0.7.20 (#159)\n\nBumps [tokio-util](https://github.com/tokio-rs/tokio) from 0.7.19 to 0.7.20.\n- [Release notes](https://github.com/tokio-rs/tokio/releases)\n- [Commits](https://github.com/tokio-rs/tokio/compare/tokio-util-0.7.19...tokio-util-0.7.20)\n\n---\nupdated-dependencies:\n- dependency-name: tokio-util\n  dependency-version: 0.7.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-29T09:37:00+08:00",
          "tree_id": "92e4a94e463120ccca19d65c16c7b11a1c7c1307",
          "url": "https://github.com/0x676e67/netty/commit/6aa7db7cdfb3f400f6bc4dbca16104e242437aa1"
        },
        "date": 1793237955738,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49664,
            "range": "± 775.04",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3466098,
            "range": "± 228648.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18188,
            "range": "± 187.66",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18841,
            "range": "± 403.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22716,
            "range": "± 551.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 73303,
            "range": "± 2368.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999753,
            "range": "± 18652.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 59059,
            "range": "± 1897.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 31026471,
            "range": "± 8320632.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6529096,
            "range": "± 18392061.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6405637,
            "range": "± 87327.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 44553767,
            "range": "± 705612.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 45207578,
            "range": "± 1265992.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4531430,
            "range": "± 74823.92",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98c5ee82edea18cb705f307281bb662344b20254",
          "message": "chore(deps): track http3 with RFC 9218 priority signals (#192)\n\n* chore(deps): track http3 with RFC 9218 priority signals\n\n* feat(http3)!: use http3's SettingsOrder in Http3Options",
          "timestamp": "2026-11-02T11:00:34+08:00",
          "tree_id": "de52ab6e5db17b19b4b9e8668309d70f867b97b2",
          "url": "https://github.com/0x676e67/netty/commit/98c5ee82edea18cb705f307281bb662344b20254"
        },
        "date": 1793588551117,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 28440,
            "range": "± 921.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2923837,
            "range": "± 148665.20",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 7053,
            "range": "± 73.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7641,
            "range": "± 79.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10475,
            "range": "± 196.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 31143,
            "range": "± 3605.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999889,
            "range": "± 77465.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 41604,
            "range": "± 1128.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 2980444,
            "range": "± 33564.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 2941408,
            "range": "± 34901.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2864583,
            "range": "± 217988.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 25940900,
            "range": "± 2924170.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 22730594,
            "range": "± 2553244.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2392070,
            "range": "± 224072.52",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f441a7ae7d096b258766ab16da5810d6bd3994a",
          "message": "fix(http2): let h2 resolve pending-open requests on connection error (#191)\n\n* fix(http2): let h2 resolve pending-open requests on connection error\n\n* test(http2): serve pending-open regressions from hyper",
          "timestamp": "2026-11-02T11:28:55+08:00",
          "tree_id": "d660ddd4db0345b3d6937764c8bedb8f1abbd950",
          "url": "https://github.com/0x676e67/netty/commit/5f441a7ae7d096b258766ab16da5810d6bd3994a"
        },
        "date": 1793590268139,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49193,
            "range": "± 1361.11",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3470355,
            "range": "± 130731.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17678,
            "range": "± 195.97",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18505,
            "range": "± 193.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21791,
            "range": "± 220.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 71155,
            "range": "± 1519.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999556,
            "range": "± 24401.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57050,
            "range": "± 927.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 26653824,
            "range": "± 8200097.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6166967,
            "range": "± 8419191.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5958148,
            "range": "± 104270.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 42727076,
            "range": "± 699802.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43373872,
            "range": "± 279584.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4384026,
            "range": "± 45430.07",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e53746abc632056e3a8e518e10e26f6b86a21e6",
          "message": "feat(http2)!: make HTTP/2 an optional default feature (#193)\n\n* feat(http2): make HTTP/2 an optional default feature\n\n* refactor(http2): group feature-gated imports\n\n* style(http2): place inline before feature cfg attributes\n\n* fix(deps): enable tokio sync explicitly\n\n* test(http2): run HTTP/1 and tunnel tests without the http2 feature\n\n* refactor(http2): move SendWhen into the HTTP/2 client\n\n* refactor(masque): attach the HTTP/2 stream reset outside UdpTunnel::new\n\n* refactor(http2): group HTTP/2 and HTTP/3 header rules under one cfg\n\n* refactor(rt): gate bounds on the HTTP/2 or HTTP/3 feature",
          "timestamp": "2026-11-03T11:45:44+08:00",
          "tree_id": "b94f6db41dd1552c7106b088c58a68f3b723605d",
          "url": "https://github.com/0x676e67/netty/commit/6e53746abc632056e3a8e518e10e26f6b86a21e6"
        },
        "date": 1793677714727,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 139713,
            "range": "± 2398.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 7504243,
            "range": "± 351411.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21513,
            "range": "± 499.70",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23246,
            "range": "± 480.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32820,
            "range": "± 1135.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102737,
            "range": "± 1736.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000083,
            "range": "± 18930.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77707,
            "range": "± 1708.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 31855016,
            "range": "± 8465380.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 33883542,
            "range": "± 8157309.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7509727,
            "range": "± 94073.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 91601087,
            "range": "± 17433692.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51499448,
            "range": "± 734629.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5100050,
            "range": "± 209181.55",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29076b55c1568537898e33ff2b9a3c3dd4f4ff80",
          "message": "fix(http3): return admission permits once only the response body remains (#195)",
          "timestamp": "2026-11-05T08:44:56+08:00",
          "tree_id": "8bbfbaba4698f8b715e05ddb197a4aa942599548",
          "url": "https://github.com/0x676e67/netty/commit/29076b55c1568537898e33ff2b9a3c3dd4f4ff80"
        },
        "date": 1793839632622,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 78905,
            "range": "± 6105.69",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3688554,
            "range": "± 372278.66",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18114,
            "range": "± 225.83",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18892,
            "range": "± 313.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22199,
            "range": "± 388.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 72832,
            "range": "± 1425.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41001936,
            "range": "± 121624.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57778,
            "range": "± 940.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 30634067,
            "range": "± 8402797.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6384180,
            "range": "± 25643741.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6142738,
            "range": "± 65378.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 43812375,
            "range": "± 888248.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43962982,
            "range": "± 549163.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4469605,
            "range": "± 84984.21",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fcc31ee514442abbc31d6bc9f9844b9733da6e7",
          "message": "feat(http2)!: add preface ping, ping payload and read-based keep-alive (#190)",
          "timestamp": "2026-11-05T13:08:21+08:00",
          "tree_id": "a51b845cf322acb24031e7038d8532181e12b0c9",
          "url": "https://github.com/0x676e67/netty/commit/5fcc31ee514442abbc31d6bc9f9844b9733da6e7"
        },
        "date": 1793855423913,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 42257,
            "range": "± 690.52",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2672025,
            "range": "± 68068.66",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15535,
            "range": "± 920.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16039,
            "range": "± 979.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18144,
            "range": "± 372.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 58528,
            "range": "± 3038.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000354,
            "range": "± 30409.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 47954,
            "range": "± 4514.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 25729269,
            "range": "± 8269719.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5088395,
            "range": "± 25539158.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4880033,
            "range": "± 316851.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 33314691,
            "range": "± 1755143.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 33300128,
            "range": "± 3435457.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3417950,
            "range": "± 603966.22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a40c00b04d73aea21cff2a7f3cc10d519bed131",
          "message": "fix(http2): cap keep-alive durations instead of overflowing (#196)\n\n* fix(http2): cap keep-alive durations instead of overflowing\n\n* refactor(http2): scope the keep-alive cap to Config::new",
          "timestamp": "2026-11-06T12:37:10+08:00",
          "tree_id": "2350a3be7610a6cfcb4b313186a5b6c832f6e6cd",
          "url": "https://github.com/0x676e67/netty/commit/8a40c00b04d73aea21cff2a7f3cc10d519bed131"
        },
        "date": 1793939948594,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 42091,
            "range": "± 763.01",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2704966,
            "range": "± 149959.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15988,
            "range": "± 219.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16578,
            "range": "± 1164.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19171,
            "range": "± 330.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 58566,
            "range": "± 2452.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000414,
            "range": "± 33083.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 50229,
            "range": "± 1754.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 26439813,
            "range": "± 9489116.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5386936,
            "range": "± 21198396.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5144763,
            "range": "± 247979.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 35077103,
            "range": "± 2899421.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35012249,
            "range": "± 1625496.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3567555,
            "range": "± 37991.02",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9723d93883bf514e2fc468583cb1f398089238cd",
          "message": "feat(http2): add DATA and header frame caps and one frame per write (#197)\n\n* feat(http2): add DATA and header frame caps and one frame per write\n\n* test(http2): drop the frame option test that http2 already covers",
          "timestamp": "2026-11-06T13:17:50+08:00",
          "tree_id": "ea42c047ff58d93eeb5a385a35509cb72dec20db",
          "url": "https://github.com/0x676e67/netty/commit/9723d93883bf514e2fc468583cb1f398089238cd"
        },
        "date": 1793942432345,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 52566,
            "range": "± 4452.08",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3322067,
            "range": "± 86315.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17641,
            "range": "± 319.04",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18270,
            "range": "± 211.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22206,
            "range": "± 356.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 72725,
            "range": "± 1813.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000003,
            "range": "± 17623.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58177,
            "range": "± 1907.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 22840946,
            "range": "± 8258888.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 32193196,
            "range": "± 8410907.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5988155,
            "range": "± 478225.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 84202527,
            "range": "± 41470366.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43770055,
            "range": "± 372740.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4453752,
            "range": "± 38298.23",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0cbdc6563594e9cc33d1b032e911bd9e776af7f",
          "message": "fix(http1): reject request versions without an HTTP/1 form (#198)",
          "timestamp": "2026-11-06T14:07:13+08:00",
          "tree_id": "aba1b83e7a21c2cb1fde51b11c6f9bede5bf07ca",
          "url": "https://github.com/0x676e67/netty/commit/b0cbdc6563594e9cc33d1b032e911bd9e776af7f"
        },
        "date": 1793945376266,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 54895,
            "range": "± 876.31",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3306374,
            "range": "± 138926.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18182,
            "range": "± 247.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18910,
            "range": "± 346.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 23409,
            "range": "± 256.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 74069,
            "range": "± 3923.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999439,
            "range": "± 24496.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58789,
            "range": "± 1385.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 30737860,
            "range": "± 8364984.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6464648,
            "range": "± 18358762.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6184956,
            "range": "± 43768.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 84899042,
            "range": "± 41655619.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43679509,
            "range": "± 1048140.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4335822,
            "range": "± 89342.22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d7d65e62e43fb1f7e1a47015a02d60f91a0c431",
          "message": "fix(masque): keep capsule write wakeups for tasks sharing a tunnel (#199)",
          "timestamp": "2026-11-06T14:07:28+08:00",
          "tree_id": "82d8052f6765a356ef363e8337adb33a1391225c",
          "url": "https://github.com/0x676e67/netty/commit/1d7d65e62e43fb1f7e1a47015a02d60f91a0c431"
        },
        "date": 1793945388287,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 37790,
            "range": "± 583.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4273932,
            "range": "± 658720.45",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 12222,
            "range": "± 250.59",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 13295,
            "range": "± 395.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19404,
            "range": "± 292.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 60450,
            "range": "± 1377.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41002880,
            "range": "± 142364.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 60479,
            "range": "± 1718.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 4622439,
            "range": "± 76648.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 29879546,
            "range": "± 16207440.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4340537,
            "range": "± 760304.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 36060887,
            "range": "± 760390.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 34241131,
            "range": "± 364824.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3513047,
            "range": "± 106192.32",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ff06b43f7c4174c8ac66465ee79597b6e56896f",
          "message": "chore(deps): track http2 with the consecutive empty DATA frame limit (#200)",
          "timestamp": "2026-11-06T14:48:11+08:00",
          "tree_id": "56cc04552c90b0cfe3995a606eeedf54bcd934dd",
          "url": "https://github.com/0x676e67/netty/commit/1ff06b43f7c4174c8ac66465ee79597b6e56896f"
        },
        "date": 1793947834275,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49973,
            "range": "± 939.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3244997,
            "range": "± 56934.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18139,
            "range": "± 311.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18885,
            "range": "± 190.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22695,
            "range": "± 720.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 74250,
            "range": "± 1545.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999508,
            "range": "± 22830.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58576,
            "range": "± 949.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 30658247,
            "range": "± 8324103.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6377271,
            "range": "± 21522091.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6160574,
            "range": "± 83821.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 43104539,
            "range": "± 251833.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43462786,
            "range": "± 463237.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4414838,
            "range": "± 53311.73",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd9325597432c65912d3e882120f7f2b2143add0",
          "message": "fix(http2): keep a BDP window waiting for the SETTINGS ACK (#201)",
          "timestamp": "2026-11-06T16:36:26+08:00",
          "tree_id": "00deb6bdeed1d69168a0372137b859b5c168ebd0",
          "url": "https://github.com/0x676e67/netty/commit/cd9325597432c65912d3e882120f7f2b2143add0"
        },
        "date": 1793954351343,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70666,
            "range": "± 1829.59",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3998997,
            "range": "± 177474.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21914,
            "range": "± 331.58",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23448,
            "range": "± 451.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33569,
            "range": "± 1237.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 103773,
            "range": "± 1970.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41000115,
            "range": "± 11651.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78944,
            "range": "± 3082.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 31967148,
            "range": "± 8489631.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 33997260,
            "range": "± 8128760.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7510183,
            "range": "± 159863.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 91995581,
            "range": "± 41157986.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49973335,
            "range": "± 959864.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5266115,
            "range": "± 55759.70",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "distinct": true,
          "id": "d2f797b7c244f792f549fc6f37071f642253b06f",
          "message": "chore(deps): track http2 with the error GOAWAY reason kept on idle close",
          "timestamp": "2026-11-06T10:48:03Z",
          "tree_id": "dca0538d587498f010fd5de010ef634bd78d98c2",
          "url": "https://github.com/0x676e67/netty/commit/d2f797b7c244f792f549fc6f37071f642253b06f"
        },
        "date": 1793962257634,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49599,
            "range": "± 1110.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3605275,
            "range": "± 310128.14",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18093,
            "range": "± 259.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18859,
            "range": "± 357.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22529,
            "range": "± 296.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 74162,
            "range": "± 2213.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40998173,
            "range": "± 22140.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58527,
            "range": "± 1183.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 23045387,
            "range": "± 8350428.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6426562,
            "range": "± 18339156.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6102611,
            "range": "± 47639.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 85990018,
            "range": "± 41099884.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44822307,
            "range": "± 289736.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4576464,
            "range": "± 571217.19",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd039299eebc32bd4bdfa23e59e7857e67ed30f6",
          "message": "fix(http2): count reads toward the keep-alive timeout (#202)\n\n* fix(http2): count reads toward the keep-alive timeout\n\n* fix(http2): close the remaining keep-alive and BDP gaps\n\n* fix(http2): report the keep-alive timeout to parked and closing requests",
          "timestamp": "2026-11-06T20:43:54+08:00",
          "tree_id": "3f217df92bbb08317625621743e8c899759672a4",
          "url": "https://github.com/0x676e67/netty/commit/fd039299eebc32bd4bdfa23e59e7857e67ed30f6"
        },
        "date": 1793969210158,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70739,
            "range": "± 2408.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4284430,
            "range": "± 215553.33",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21915,
            "range": "± 862.31",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23374,
            "range": "± 505.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33931,
            "range": "± 884.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 106022,
            "range": "± 2453.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 41001032,
            "range": "± 204244.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 79611,
            "range": "± 1901.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 24451872,
            "range": "± 8398008.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 16035085,
            "range": "± 25606724.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7779721,
            "range": "± 82805.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 93000298,
            "range": "± 1317565.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53529381,
            "range": "± 1318081.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5305191,
            "range": "± 180290.59",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b2bc3c9eaf76a144e4a8353afc955484ffd39f5",
          "message": "fix(http2): read keep-alive idleness from the connection's streams (#203)",
          "timestamp": "2026-11-07T07:15:16+08:00",
          "tree_id": "745e92d80d8dc939d085f4b38205a833d0648dad",
          "url": "https://github.com/0x676e67/netty/commit/2b2bc3c9eaf76a144e4a8353afc955484ffd39f5"
        },
        "date": 1794007054650,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 50041,
            "range": "± 1033.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3331090,
            "range": "± 200099.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18082,
            "range": "± 206.90",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18871,
            "range": "± 207.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22604,
            "range": "± 398.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 78620,
            "range": "± 4265.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999441,
            "range": "± 21647.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58216,
            "range": "± 654.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 30824105,
            "range": "± 8381112.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6483386,
            "range": "± 40724754.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6167682,
            "range": "± 105281.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 43024266,
            "range": "± 522168.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44434814,
            "range": "± 427141.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4463094,
            "range": "± 108367.41",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a30c0feea0fca65f884ce2ec2b16055941e934a",
          "message": "fix(http): clamp buffer sizes and correct stale option docs (#204)",
          "timestamp": "2026-11-09T11:35:37+08:00",
          "tree_id": "8460ddfa8e7840131198f818d371ff8b6273c7ba",
          "url": "https://github.com/0x676e67/netty/commit/9a30c0feea0fca65f884ce2ec2b16055941e934a"
        },
        "date": 1794195488531,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 54605,
            "range": "± 6575.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3712640,
            "range": "± 532857.65",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18163,
            "range": "± 339.40",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18736,
            "range": "± 232.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 22559,
            "range": "± 592.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 73211,
            "range": "± 1212.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 40999905,
            "range": "± 25112.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57930,
            "range": "± 733.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 28173186,
            "range": "± 8356779.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6694072,
            "range": "± 41596024.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6252614,
            "range": "± 491604.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 85396959,
            "range": "± 41614098.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44496777,
            "range": "± 651363.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4554653,
            "range": "± 89090.33",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a1c92895df2718b71c78730b85670aab0f2d806",
          "message": "perf(http2): drive client connections in a single task (#205)\n\n* perf(http2): dispatch client requests without per-request tasks\n\n* refactor(http2): hand responses to the connection task over a channel\n\n* feat(http2): expose the write buffer size\n\n* perf(http2): advertise a 64 KiB max frame size by default\n\n* perf(http2): drive dispatch and responses in the connection task\n\n* refactor(http2): tidy the connection task and dispatch handle\n\n* refactor(http2): restore the ClientTask name\n\n* refactor(http2): name the client channel types\n\n* docs(http2): refresh the client task docs\n\n* refactor(http2): dispatch requests as a stream of responses\n\n* perf(http2): wake the connection task's parts separately\n\n* refactor(http2): stop dispatch through the done channel\n\n* refactor(http2): poll the connection task's parts through a wrapper future\n\n* docs(http2): update the connection must_use note and impl markers\n\n* test(http2): check the connection task does not wake itself\n\n* chore(deps): require http2 0.5.20",
          "timestamp": "2026-11-11T17:44:36+08:00",
          "tree_id": "6a40ba9186b5c061efcff151a7b252855619def8",
          "url": "https://github.com/0x676e67/netty/commit/3a1c92895df2718b71c78730b85670aab0f2d806"
        },
        "date": 1794390399014,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 45114,
            "range": "± 970.69",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3052661,
            "range": "± 909975.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 16918,
            "range": "± 602.52",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 17584,
            "range": "± 358.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19573,
            "range": "± 346.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 57021,
            "range": "± 988.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 20168,
            "range": "± 311.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 50271,
            "range": "± 1491.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13059907,
            "range": "± 16028774.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4682759,
            "range": "± 157556.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4698008,
            "range": "± 399310.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 31961459,
            "range": "± 8519366.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 37046299,
            "range": "± 4023365.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3786787,
            "range": "± 287176.74",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "52608f297fb53396e8a5fff5b6a286c1460f667a",
          "message": "chore(deps): bump smallvec from 1.16.3 to 1.16.5 (#206)\n\nBumps [smallvec](https://github.com/servo/rust-smallvec) from 1.16.3 to 1.16.5.\n- [Release notes](https://github.com/servo/rust-smallvec/releases)\n- [Commits](https://github.com/servo/rust-smallvec/compare/v1.16.3...v1.16.5)\n\n---\nupdated-dependencies:\n- dependency-name: smallvec\n  dependency-version: 1.16.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-11T17:45:09+08:00",
          "tree_id": "de752d10cc10dc78d97ee766c44d1d46e35c6987",
          "url": "https://github.com/0x676e67/netty/commit/52608f297fb53396e8a5fff5b6a286c1460f667a"
        },
        "date": 1794390409112,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 39219,
            "range": "± 2745.08",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2634324,
            "range": "± 200148.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15018,
            "range": "± 402.24",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 15482,
            "range": "± 348.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 17403,
            "range": "± 541.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 52601,
            "range": "± 2055.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 18097,
            "range": "± 800.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 45768,
            "range": "± 813.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12661299,
            "range": "± 16528347.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4292381,
            "range": "± 288122.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4092520,
            "range": "± 196292.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 29203975,
            "range": "± 9265736.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35158734,
            "range": "± 4199032.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3528348,
            "range": "± 101049.85",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a03da6495fe660b5cd4360f5c2d86aa83a468b0e",
          "message": "refactor: adopt newer stable Rust APIs (#210)",
          "timestamp": "2026-11-16T10:29:32+08:00",
          "tree_id": "b2602f2c84278503b27512030f2e29ff2c0a98de",
          "url": "https://github.com/0x676e67/netty/commit/a03da6495fe660b5cd4360f5c2d86aa83a468b0e"
        },
        "date": 1794796287988,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 41761,
            "range": "± 2444.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2533298,
            "range": "± 227411.65",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15013,
            "range": "± 185.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 15585,
            "range": "± 619.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18225,
            "range": "± 1158.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 51567,
            "range": "± 1302.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 18403,
            "range": "± 1280.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 46017,
            "range": "± 1765.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 4505953,
            "range": "± 12399414.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 20610239,
            "range": "± 17038884.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4179087,
            "range": "± 85220.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 29589407,
            "range": "± 9449588.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 33400943,
            "range": "± 2047703.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3401810,
            "range": "± 160310.84",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3963a44abd8048d0f98fac2e5a593834fdb2cccd",
          "message": "chore: raise MSRV to Rust 1.100 (#211)",
          "timestamp": "2026-11-16T10:48:50+08:00",
          "tree_id": "d230e18ac7f6296b5bfa11cfc947a65ece6e33e1",
          "url": "https://github.com/0x676e67/netty/commit/3963a44abd8048d0f98fac2e5a593834fdb2cccd"
        },
        "date": 1794797460151,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49696,
            "range": "± 748.04",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3383675,
            "range": "± 302459.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18077,
            "range": "± 343.63",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18989,
            "range": "± 212.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21663,
            "range": "± 1966.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 69211,
            "range": "± 1383.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22914,
            "range": "± 722.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57017,
            "range": "± 1192.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5601218,
            "range": "± 200478.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 26664282,
            "range": "± 8106546.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5364458,
            "range": "± 89759.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 39112095,
            "range": "± 8363566.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44351601,
            "range": "± 334698.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4511347,
            "range": "± 94812.28",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3963a44abd8048d0f98fac2e5a593834fdb2cccd",
          "message": "chore: raise MSRV to Rust 1.100 (#211)",
          "timestamp": "2026-11-16T10:48:50+08:00",
          "tree_id": "d230e18ac7f6296b5bfa11cfc947a65ece6e33e1",
          "url": "https://github.com/0x676e67/netty/commit/3963a44abd8048d0f98fac2e5a593834fdb2cccd"
        },
        "date": 1794797459615,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 33058,
            "range": "± 1513.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3466224,
            "range": "± 90262.35",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 9818,
            "range": "± 171.31",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 10575,
            "range": "± 934.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 14378,
            "range": "± 1145.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 42688,
            "range": "± 2273.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 15385,
            "range": "± 779.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56432,
            "range": "± 3279.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14089765,
            "range": "± 4216731.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3852118,
            "range": "± 114199.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3803389,
            "range": "± 130362.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 30667228,
            "range": "± 525569.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 29068759,
            "range": "± 623962.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3042725,
            "range": "± 123692.76",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b6d90919bf25732df31231f7c43ea4f73e2bdf4",
          "message": "refactor: simplify header slots and upgrade results (#212)",
          "timestamp": "2026-11-16T11:11:57+08:00",
          "tree_id": "dace0b8a231499b6eba5b68db757968529eb3ee2",
          "url": "https://github.com/0x676e67/netty/commit/1b6d90919bf25732df31231f7c43ea4f73e2bdf4"
        },
        "date": 1794798843032,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 55792,
            "range": "± 1211.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3351988,
            "range": "± 263834.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18200,
            "range": "± 473.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18869,
            "range": "± 364.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21780,
            "range": "± 903.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 68440,
            "range": "± 23584.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 23101,
            "range": "± 446.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57836,
            "range": "± 648.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5622965,
            "range": "± 49482.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5478728,
            "range": "± 51013.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5393325,
            "range": "± 168828.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38832337,
            "range": "± 8538253.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43109973,
            "range": "± 525051.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4444149,
            "range": "± 42939.65",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a76dda8f4a8d252042320707d13108296fe8146",
          "message": "perf(http1): scan fragmented headers with array windows (#213)",
          "timestamp": "2026-11-16T11:21:46+08:00",
          "tree_id": "3003233c45f55ec80d08524d6d44d9d27ff856a5",
          "url": "https://github.com/0x676e67/netty/commit/2a76dda8f4a8d252042320707d13108296fe8146"
        },
        "date": 1794799424560,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 41557,
            "range": "± 2689.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2825267,
            "range": "± 466559.77",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 14928,
            "range": "± 140.99",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 15439,
            "range": "± 239.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18072,
            "range": "± 1355.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 51254,
            "range": "± 555.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 17973,
            "range": "± 248.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 45318,
            "range": "± 617.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12699032,
            "range": "± 8389251.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 12536848,
            "range": "± 16492888.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4245445,
            "range": "± 222915.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 29031976,
            "range": "± 1745161.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35089383,
            "range": "± 2920884.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3541232,
            "range": "± 150557.93",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aecedc4263e1fa629e07e846a0e8659dbf19258d",
          "message": "refactor(http3): split client request handling (#209)",
          "timestamp": "2026-11-16T11:44:25+08:00",
          "tree_id": "6cccc099e61a3bfa1c3c62e6bbe4c1af3c4a9ef8",
          "url": "https://github.com/0x676e67/netty/commit/aecedc4263e1fa629e07e846a0e8659dbf19258d"
        },
        "date": 1794800786371,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49749,
            "range": "± 1091.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3465592,
            "range": "± 187408.56",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18151,
            "range": "± 247.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18872,
            "range": "± 362.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21594,
            "range": "± 449.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 67218,
            "range": "± 1637.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22841,
            "range": "± 176.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56399,
            "range": "± 1364.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5561454,
            "range": "± 8243803.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 13625394,
            "range": "± 16425657.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5251352,
            "range": "± 106438.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38993949,
            "range": "± 8261678.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43983771,
            "range": "± 986142.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4504364,
            "range": "± 385513.05",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19b7735a8fcb40577667dfec6de9fee3864afb90",
          "message": "refactor: simplify HTTP encoding and polling (#214)",
          "timestamp": "2026-11-16T11:55:01+08:00",
          "tree_id": "c1cd64e7963c2232eaeb0742d91ff0aabbe80a05",
          "url": "https://github.com/0x676e67/netty/commit/19b7735a8fcb40577667dfec6de9fee3864afb90"
        },
        "date": 1794801416634,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49702,
            "range": "± 2983.58",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3336835,
            "range": "± 149140.45",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18098,
            "range": "± 689.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18853,
            "range": "± 471.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21524,
            "range": "± 528.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 68524,
            "range": "± 1056.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22979,
            "range": "± 594.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56710,
            "range": "± 2972.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5615787,
            "range": "± 12638379.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 13652639,
            "range": "± 16350200.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5347919,
            "range": "± 125131.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38916327,
            "range": "± 8348477.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43974447,
            "range": "± 481290.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4385754,
            "range": "± 682489.31",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27a96ea0eb331aa308cc12635a0a704f06533bff",
          "message": "Merge pull request #207 from 0x676e67/fix/task-01-http1-response-content-length-4263\n\nfix(http1): drop Content-Length when a response also has Transfer-Encoding",
          "timestamp": "2026-11-16T11:57:58+08:00",
          "tree_id": "808b8dd7a4111433a98587adee78ba3be086a15a",
          "url": "https://github.com/0x676e67/netty/commit/27a96ea0eb331aa308cc12635a0a704f06533bff"
        },
        "date": 1794801597339,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49240,
            "range": "± 727.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3329886,
            "range": "± 385399.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18094,
            "range": "± 462.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18739,
            "range": "± 339.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21612,
            "range": "± 364.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 70256,
            "range": "± 3395.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22861,
            "range": "± 439.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58145,
            "range": "± 1225.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5711476,
            "range": "± 16256822.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5466843,
            "range": "± 199256.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5429779,
            "range": "± 258095.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38776199,
            "range": "± 8359942.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43299284,
            "range": "± 264936.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4401100,
            "range": "± 40823.58",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e62f45739c274533aa1ba52aab48eafe3c245fd9",
          "message": "Merge pull request #215 from 0x676e67/refactor/simplify-stable-rust-idioms\n\nrefactor: simplify Rust idioms and fix release-plz",
          "timestamp": "2026-11-16T12:34:48+08:00",
          "tree_id": "a7be7c8c472f6b07745c347b079658b16b792795",
          "url": "https://github.com/0x676e67/netty/commit/e62f45739c274533aa1ba52aab48eafe3c245fd9"
        },
        "date": 1794803813525,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 34105,
            "range": "± 689.71",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3551746,
            "range": "± 118514.61",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 10188,
            "range": "± 179.52",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 10882,
            "range": "± 303.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 14771,
            "range": "± 444.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 43451,
            "range": "± 1556.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 15864,
            "range": "± 484.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57586,
            "range": "± 3706.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12358347,
            "range": "± 8247478.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 12321926,
            "range": "± 24404914.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4009218,
            "range": "± 100441.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 32295145,
            "range": "± 1580297.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 33056281,
            "range": "± 1507252.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3123634,
            "range": "± 34225.81",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5aa87432e82e32d690e0e5f5d17b3dfa68ba17b7",
          "message": "chore(deps): bump actions/github-script from 7 to 9 (#194)\n\nBumps [actions/github-script](https://github.com/actions/github-script) from 7 to 9.\n- [Release notes](https://github.com/actions/github-script/releases)\n- [Commits](https://github.com/actions/github-script/compare/v7...v9)\n\n---\nupdated-dependencies:\n- dependency-name: actions/github-script\n  dependency-version: '9'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-16T12:37:02+08:00",
          "tree_id": "53ded5d8084ea1747677dbe037a3a2f4bed7bd88",
          "url": "https://github.com/0x676e67/netty/commit/5aa87432e82e32d690e0e5f5d17b3dfa68ba17b7"
        },
        "date": 1794803987148,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69839,
            "range": "± 1355.34",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4291517,
            "range": "± 235635.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22079,
            "range": "± 2153.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23566,
            "range": "± 1013.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 34269,
            "range": "± 809.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101811,
            "range": "± 2418.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 38033,
            "range": "± 1293.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78388,
            "range": "± 1489.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15132906,
            "range": "± 8337186.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6979809,
            "range": "± 157403.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7006630,
            "range": "± 543907.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 46280355,
            "range": "± 8537388.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 53161367,
            "range": "± 758020.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5337568,
            "range": "± 201976.05",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8208be6559522a0731c9396dd772bff1e62a808c",
          "message": "chore(deps): bump rustls from 0.23.45 to 0.23.46 (#168)\n\nBumps [rustls](https://github.com/rustls/rustls) from 0.23.45 to 0.23.46.\n- [Release notes](https://github.com/rustls/rustls/releases)\n- [Changelog](https://github.com/rustls/rustls/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/rustls/rustls/compare/v/0.23.45...v/0.23.46)\n\n---\nupdated-dependencies:\n- dependency-name: rustls\n  dependency-version: 0.23.46\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-16T12:37:16+08:00",
          "tree_id": "6e398f86bdeba46ce3b4bbe9f57a381deeac5b22",
          "url": "https://github.com/0x676e67/netty/commit/8208be6559522a0731c9396dd772bff1e62a808c"
        },
        "date": 1794803990800,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70600,
            "range": "± 2141.94",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4141016,
            "range": "± 85011.57",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21745,
            "range": "± 401.07",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23527,
            "range": "± 498.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33016,
            "range": "± 630.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101205,
            "range": "± 13813.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37606,
            "range": "± 950.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78463,
            "range": "± 3135.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15235802,
            "range": "± 8302092.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6986703,
            "range": "± 120576.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6704691,
            "range": "± 96220.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 45810455,
            "range": "± 8819907.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50999708,
            "range": "± 633491.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5347097,
            "range": "± 64586.85",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "61ed270955e66a68e3abcbd012bdd1c15147c765",
          "message": "Update Cargo.toml",
          "timestamp": "2026-11-16T16:54:42+08:00",
          "tree_id": "b9f8f30a42e9c63991732f443c08b667b14f973b",
          "url": "https://github.com/0x676e67/netty/commit/61ed270955e66a68e3abcbd012bdd1c15147c765"
        },
        "date": 1794819398917,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 50159,
            "range": "± 684.57",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3463616,
            "range": "± 222437.77",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18174,
            "range": "± 747.16",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18890,
            "range": "± 330.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21946,
            "range": "± 870.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 69009,
            "range": "± 2084.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 23301,
            "range": "± 469.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57204,
            "range": "± 1009.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5549575,
            "range": "± 221592.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5359680,
            "range": "± 129690.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5326260,
            "range": "± 50204.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38811311,
            "range": "± 8369927.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44453503,
            "range": "± 417392.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4488782,
            "range": "± 88289.44",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a07c2575bbc85be5cd1afac41bcc1b2e61a0625",
          "message": "fix(http1): drain in-flight requests before dispatcher shutdown (#208)",
          "timestamp": "2026-11-17T12:33:09+08:00",
          "tree_id": "9c1d6e508605ce893e8edde6fa9b5b7b3d8e3194",
          "url": "https://github.com/0x676e67/netty/commit/9a07c2575bbc85be5cd1afac41bcc1b2e61a0625"
        },
        "date": 1794890103253,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49691,
            "range": "± 829.46",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3246034,
            "range": "± 59451.22",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18128,
            "range": "± 4394.42",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18818,
            "range": "± 208.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21743,
            "range": "± 299.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 67387,
            "range": "± 2470.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22969,
            "range": "± 298.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56668,
            "range": "± 1032.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5613635,
            "range": "± 124366.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5546397,
            "range": "± 16481880.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5357921,
            "range": "± 110202.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38877671,
            "range": "± 8440383.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43921771,
            "range": "± 288504.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4461964,
            "range": "± 47781.63",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ea2d731b736390bd31ce46ce1db87b77dab66ba",
          "message": "refactor: simplify header folding and datagram setup (#218)",
          "timestamp": "2026-11-17T12:34:02+08:00",
          "tree_id": "8c2f40aac59da051b8d4315f923016d7dffe8205",
          "url": "https://github.com/0x676e67/netty/commit/4ea2d731b736390bd31ce46ce1db87b77dab66ba"
        },
        "date": 1794890151118,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 25004,
            "range": "± 225.39",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2984893,
            "range": "± 23633.66",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6990,
            "range": "± 48.38",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7733,
            "range": "± 243.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10579,
            "range": "± 69.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32322,
            "range": "± 318.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11416,
            "range": "± 93.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 43851,
            "range": "± 921.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5179589,
            "range": "± 12171372.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 11274353,
            "range": "± 16367460.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2982428,
            "range": "± 56426.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 26239901,
            "range": "± 8316045.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 26482477,
            "range": "± 179595.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2468025,
            "range": "± 17777.54",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8df52fd2cdae9de51e8a0a27dad010286aa740f",
          "message": "refactor: simplify response handling and test helpers (#217)",
          "timestamp": "2026-11-17T12:33:42+08:00",
          "tree_id": "1a60cdaaea0b189361974cd59e2cda508f827fdd",
          "url": "https://github.com/0x676e67/netty/commit/f8df52fd2cdae9de51e8a0a27dad010286aa740f"
        },
        "date": 1794890152594,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 25146,
            "range": "± 336.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3098369,
            "range": "± 352497.19",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6932,
            "range": "± 92.48",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7585,
            "range": "± 103.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10559,
            "range": "± 116.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 31975,
            "range": "± 772.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11286,
            "range": "± 149.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 44025,
            "range": "± 1215.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13247119,
            "range": "± 4124194.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3044169,
            "range": "± 71758.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2975652,
            "range": "± 69253.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 29879888,
            "range": "± 2535820.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 24865292,
            "range": "± 772714.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3070172,
            "range": "± 273602.20",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bfff345e5b8f6bcb6303935961171788777cd28",
          "message": "fix(http2): strip all headers named in every Connection header (#219)\n\nHeaderMap::remove returns only the first value, so headers listed in a\nsecond Connection line were still sent over HTTP/2.\n\nLocal adaptation:\nApply the fix in netty's shared HTTP/2 and HTTP/3 request filter. Move\nout the first value with HeaderMap::remove and keep the remaining values\nin a SmallVec before changing the map. This keeps the empty and\nsingle-value paths allocation-free.\n\nCo-authored-by: Patrick Hintermayer <patrick@immometrica.com>",
          "timestamp": "2026-11-17T13:44:24+08:00",
          "tree_id": "5ae4c2bb3d925dbb02b515210114993e331332fe",
          "url": "https://github.com/0x676e67/netty/commit/2bfff345e5b8f6bcb6303935961171788777cd28"
        },
        "date": 1794894407141,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69279,
            "range": "± 1373.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4010052,
            "range": "± 155432.97",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21427,
            "range": "± 457.28",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22902,
            "range": "± 634.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32903,
            "range": "± 713.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 99447,
            "range": "± 2436.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37433,
            "range": "± 1322.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78317,
            "range": "± 1703.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15249456,
            "range": "± 8385394.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7082482,
            "range": "± 8354963.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6943635,
            "range": "± 129554.85",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 44954398,
            "range": "± 8420229.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50067270,
            "range": "± 542743.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5085127,
            "range": "± 85698.36",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18059f3440a9e5ffd5312f22180f4098cfb6d5e9",
          "message": "perf(http1): read chunk framing bytes without split_to (#222)\n\n* perf(http1): read chunk framing bytes without split_to\n\nThe chunked decoder read every size, CRLF and trailer byte through\nread_mem(1), paying a split_to().freeze() per byte. Add read_byte to\nMemRead and use it in the byte! macro. About 3x faster decoding for\nsmall chunks.\n\nLocal adaptation:\nKeep the decoder benchmark in the local validation directory. It\nmeasures netty's Buffered reader in a release build.\n\n* Update io.rs\n\n---------\n\nCo-authored-by: Patrick Hintermayer <patrick@immometrica.com>",
          "timestamp": "2026-11-17T14:34:05+08:00",
          "tree_id": "c038ad915cb4e527754d4fcb3e3fa25c90e58ccc",
          "url": "https://github.com/0x676e67/netty/commit/18059f3440a9e5ffd5312f22180f4098cfb6d5e9"
        },
        "date": 1794897397695,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70685,
            "range": "± 2008.33",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4675630,
            "range": "± 492080.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 22016,
            "range": "± 502.62",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23859,
            "range": "± 963.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33729,
            "range": "± 5013.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101723,
            "range": "± 3698.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37515,
            "range": "± 2451.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 79131,
            "range": "± 2856.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15282127,
            "range": "± 8256664.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6975235,
            "range": "± 347719.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6701735,
            "range": "± 223983.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 46810786,
            "range": "± 9203842.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51758163,
            "range": "± 1914872.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5345889,
            "range": "± 153820.45",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1427441861a3b353f150c21adf9c2b755fab4272",
          "message": "refactor(http1): use DropGuard for request body cleanup (#220)\n\n* fix(http1): drain in-flight requests before dispatcher shutdown\n\nKeep the closed dispatch receiver alive until all in-progress sends have published and canceled their callbacks\n\nPreserve the connection result across drain polls and keep upgrade handoffs unchanged\n\nCloses #4202\n\nLocal adaptation:\nKeep netty's existing upload shutdown rules and require the close hook\non its client dispatcher. Store the connection result only while draining\nis pending. Cover EOF, reset, and poll_without_shutdown with a Hyper\nserver and controlled client I/O.\n\n* refactor(http1): use DropGuard for request body cleanup\n\n---------\n\nCo-authored-by: 赤坂理子 <Kayano04@outlook.jp>",
          "timestamp": "2026-11-18T10:30:34+08:00",
          "tree_id": "c397babcec0faf0f8804a3ec6d8ac74044b8e39f",
          "url": "https://github.com/0x676e67/netty/commit/1427441861a3b353f150c21adf9c2b755fab4272"
        },
        "date": 1794969152547,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 29408,
            "range": "± 761.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3195256,
            "range": "± 117000.21",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 8755,
            "range": "± 403.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 9459,
            "range": "± 400.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 13207,
            "range": "± 1670.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 38916,
            "range": "± 2084.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 13884,
            "range": "± 423.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 50948,
            "range": "± 3230.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15188087,
            "range": "± 4143677.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3563051,
            "range": "± 4557486.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3459538,
            "range": "± 325883.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 28290714,
            "range": "± 1840989.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 29149867,
            "range": "± 675101.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2756155,
            "range": "± 56787.15",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cb2519c5bc158654ff6206ab8442cc6ffbf4e29",
          "message": "fix(http1): error when final body chunk is shorter than content-length (#221)\n\nA body whose only frame ends the stream goes through write_body_and_end,\nwhich ignored a short write and just closed the writer. The client then\nwaited forever for a response. Return the same BodyWriteAborted error\nthat end_body already returns for streamed bodies.\n\nLocal adaptation:\nReuse netty's body-write error handling. The regression drives the\nnetty client against a Hyper server over Tokio duplex I/O and checks\nBodyWriteAborted through try_send_request.\n\nCo-authored-by: Patrick Hintermayer <patrick@immometrica.com>",
          "timestamp": "2026-11-18T10:30:54+08:00",
          "tree_id": "36a8d71232baecd4c98e6eda423c989c63068716",
          "url": "https://github.com/0x676e67/netty/commit/0cb2519c5bc158654ff6206ab8442cc6ffbf4e29"
        },
        "date": 1794969181767,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 50852,
            "range": "± 6263.32",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3567868,
            "range": "± 341474.44",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18135,
            "range": "± 206.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18758,
            "range": "± 396.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21519,
            "range": "± 468.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 67853,
            "range": "± 2639.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22554,
            "range": "± 418.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56341,
            "range": "± 989.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13763477,
            "range": "± 16518488.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5448618,
            "range": "± 91603.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5447992,
            "range": "± 52392.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38948669,
            "range": "± 8406564.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44266002,
            "range": "± 314463.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4527089,
            "range": "± 121558.87",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2a210e1e77b66f7ff1d90de5f71405418234590",
          "message": "fix(http1): prevent `SendRequest` from reporting ready while a request is pending (#223)\n\nRepresent the initial buffer slot with a want and signal each subsequent want only once per receive cycle\n\nDo not restore readiness on Pending or withdraw a grant when dequeuing a request\nExtend the existing regression to check readiness while the request is still queued\n\nFixes #4246\n\nLocal adaptation:\nApply the grant to netty's try_send and bounded HTTP/1 receive path.\nHTTP/2 reads directly from the shared queue. Keep shutdown draining\nand use a Hyper server in the readiness regression.\n\nCo-authored-by: Asuka <Kayano04@outlook.jp>",
          "timestamp": "2026-11-18T10:49:49+08:00",
          "tree_id": "5d504e6d866cca59eb4c59c4a98f9521109bed94",
          "url": "https://github.com/0x676e67/netty/commit/d2a210e1e77b66f7ff1d90de5f71405418234590"
        },
        "date": 1794970301011,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49394,
            "range": "± 1219.90",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3283330,
            "range": "± 32713.50",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18038,
            "range": "± 323.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18716,
            "range": "± 248.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21583,
            "range": "± 221.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 68328,
            "range": "± 1210.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22941,
            "range": "± 262.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56248,
            "range": "± 801.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13700730,
            "range": "± 16228682.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 13694216,
            "range": "± 16506389.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5279792,
            "range": "± 41379.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38570600,
            "range": "± 8236880.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43999076,
            "range": "± 221043.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4477345,
            "range": "± 44716.73",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "501f1768783ef0edb761bf69fad9de9651e527c7",
          "message": "fix(http1): preserve streaming bodies when coercing HTTP/2 requests (#224)\n\nAllow chunked framing for HTTP/2 requests serialized as HTTP/1.1.\nPreviously, unknown-length bodies without Content-Length used a\nzero-length encoder and were silently discarded.\n\nAdd an integration regression that verifies the HTTP/1.1 version,\nchunked framing, complete payload, and body termination.\n\nLocal adaptation:\nRun the regression over netty's Tokio duplex fixture with a Hyper\nserver. Use netty's HTTP/1 builder and try_send_request to drive the\nclient.\n\nCo-authored-by: Shuvro Roy <shuvro.nsu.cse@gmail.com>",
          "timestamp": "2026-11-18T13:14:53+08:00",
          "tree_id": "3893d1bdc60ef702eb7a1ade81d4b46bd172ff8b",
          "url": "https://github.com/0x676e67/netty/commit/501f1768783ef0edb761bf69fad9de9651e527c7"
        },
        "date": 1794979001033,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 24815,
            "range": "± 341.07",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2993475,
            "range": "± 219866.04",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6900,
            "range": "± 127.73",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7536,
            "range": "± 47.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10477,
            "range": "± 92.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32114,
            "range": "± 218.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11216,
            "range": "± 94.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 43771,
            "range": "± 1077.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 11259818,
            "range": "± 8166203.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3080156,
            "range": "± 29788.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3014653,
            "range": "± 23560.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 26085238,
            "range": "± 195491.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 26666598,
            "range": "± 305821.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2733831,
            "range": "± 17463.66",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "abaa73d5964af776424f7f5bbd351af9bf52a555",
          "message": "fix(http2): report zero body size hint for HEAD responses (#225)\n\n* fix(http1): preserve streaming bodies when coercing HTTP/2 requests\n\nAllow chunked framing for HTTP/2 requests serialized as HTTP/1.1.\nPreviously, unknown-length bodies without Content-Length used a\nzero-length encoder and were silently discarded.\n\nAdd an integration regression that verifies the HTTP/1.1 version,\nchunked framing, complete payload, and body termination.\n\nLocal adaptation:\nRun the regression over netty's Tokio duplex fixture with a Hyper\nserver. Use netty's HTTP/1 builder and try_send_request to drive the\nclient.\n\n* fix(http2): report zero body size hint for HEAD responses\n\nCarry the request method through response mapping and use an exact body\nlength of zero for HEAD responses. Their Content-Length describes the\ncorresponding GET representation, not the bytes in the response body.\n\nPreserve the response header and receive stream so delayed completion and\ntrailers remain observable. Cover immediate completion, empty DATA,\ntrailers, missing Content-Length, and a GET response as a control.\n\nLocal adaptation:\nCarry the HEAD flag through netty's single-task dispatcher. The\nregression uses Hyper as the HTTP/2 server and releases the delayed\nresponse frames after checking the size hint and end-of-stream state.\n\n---------\n\nCo-authored-by: Shuvro Roy <shuvro.nsu.cse@gmail.com>",
          "timestamp": "2026-11-18T14:39:04+08:00",
          "tree_id": "6acb35aabd9aaca77c23d463d51a8aeb7f3d3fc0",
          "url": "https://github.com/0x676e67/netty/commit/abaa73d5964af776424f7f5bbd351af9bf52a555"
        },
        "date": 1794984051151,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 24867,
            "range": "± 155.83",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3125793,
            "range": "± 33853.90",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6925,
            "range": "± 64.88",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7551,
            "range": "± 97.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10428,
            "range": "± 43.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32004,
            "range": "± 722.77",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11244,
            "range": "± 81.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 43996,
            "range": "± 576.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 3120105,
            "range": "± 33059.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 11256276,
            "range": "± 8260203.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3003598,
            "range": "± 19129.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 25782971,
            "range": "± 176434.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 26396845,
            "range": "± 97980.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2719548,
            "range": "± 18978.90",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "36df69717a27431973adfb582805a82863f17290",
          "message": "fix(http2): prevent requests from hanging during concurrent connection shutdown race (#227)\n\n* fix(http2): prevent requests from hanging during concurrent connection shutdown race\n\nLocal adaptation:\nUse the existing Receiver::poll_close in netty's single-task HTTP/2\ndriver. Keep polling the receiver after the transport has finished\nand report the saved dispatch result after the queue drains.\n\n* test(http2): test for http2 connection shutdown race of pending reqs (#228)\n\nLocal adaptation\n\nDrive the combined HTTP/2 connection and dispatch task against a\nHyper server over a duplex stream. Let transport reads observe EOF\nwhen Tokio defers queue polling. Check that cancellation returns the\noriginal request while the public connection is still retained.\n\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>\n\n---------\n\nCo-authored-by: mingley <46031485+mingley@users.noreply.github.com>\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>",
          "timestamp": "2026-11-20T12:11:52+08:00",
          "tree_id": "e4860e9f9c6887f7ec022fa77ed367e545fd15cf",
          "url": "https://github.com/0x676e67/netty/commit/36df69717a27431973adfb582805a82863f17290"
        },
        "date": 1795148022751,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 25040,
            "range": "± 346.33",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3228066,
            "range": "± 73722.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 7047,
            "range": "± 45.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7646,
            "range": "± 51.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10513,
            "range": "± 66.89",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32192,
            "range": "± 219.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11324,
            "range": "± 79.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 43771,
            "range": "± 235.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 3117828,
            "range": "± 50456.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 11189213,
            "range": "± 4175473.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2982470,
            "range": "± 17379.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 27874823,
            "range": "± 8260726.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 28055376,
            "range": "± 490915.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2571628,
            "range": "± 14752.34",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd7884894c556fcdd4cfdb0b1932c3a6a60ab860",
          "message": "Update http2.rs",
          "timestamp": "2026-11-20T23:54:43+08:00",
          "tree_id": "7f2ad58cd40e566ea56ed66eb41d365ecd57ccfb",
          "url": "https://github.com/0x676e67/netty/commit/fd7884894c556fcdd4cfdb0b1932c3a6a60ab860"
        },
        "date": 1795190229262,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 61869,
            "range": "± 992.33",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4242130,
            "range": "± 381916.34",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21822,
            "range": "± 346.71",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22653,
            "range": "± 665.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 26248,
            "range": "± 1644.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 83583,
            "range": "± 2422.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 27782,
            "range": "± 737.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 68920,
            "range": "± 1529.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15015218,
            "range": "± 16359884.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6771376,
            "range": "± 157048.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7383301,
            "range": "± 113534.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 49247076,
            "range": "± 8621351.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 55076748,
            "range": "± 1432077.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5717405,
            "range": "± 227891.36",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b9e4ee036e9cdd31dcf4ba036049a1d37f22fef2",
          "message": "perf(client): expose named response futures (#230)",
          "timestamp": "2026-11-26T07:06:03+08:00",
          "tree_id": "7c71a4fd6a5867158bc3178c15a0d2d478157009",
          "url": "https://github.com/0x676e67/netty/commit/b9e4ee036e9cdd31dcf4ba036049a1d37f22fef2"
        },
        "date": 1795648110050,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70086,
            "range": "± 1895.80",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4057213,
            "range": "± 242419.84",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21586,
            "range": "± 534.93",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23133,
            "range": "± 564.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33141,
            "range": "± 1230.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 98828,
            "range": "± 2859.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37737,
            "range": "± 798.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78310,
            "range": "± 2098.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15224547,
            "range": "± 16294236.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6844562,
            "range": "± 209997.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6770778,
            "range": "± 100827.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 46318826,
            "range": "± 355616.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 50606900,
            "range": "± 437015.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5274952,
            "range": "± 68729.83",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "444022d808b3d55310a9d9fa0671a56b5b1a075c",
          "message": "feat(http2): expose the initial stream receive window target (#229)\n\n* feat(http2): expose the initial stream receive window target\n\n* test(http2): verify initial stream window updates with Hyper\n\n* fix(http2): classify oversized stream window targets as user errors\n\n* fix(http2): assert the initial stream window limit during handshake\n\n* fix(http2): validate stream window and send buffer options in setters\n\n* refactor(http2): inline initial stream window assertions\n\n* Update http2.rs\n\n* Update client.rs\n\n* docs(http2): clarify oversized stream window handshake errors\n\n* fix(http2): assert the connection window limit in the setter",
          "timestamp": "2026-11-26T09:33:02+08:00",
          "tree_id": "22cb2dd73ed9807f71beeb6798ab43103d9b44f8",
          "url": "https://github.com/0x676e67/netty/commit/444022d808b3d55310a9d9fa0671a56b5b1a075c"
        },
        "date": 1795656900838,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 25111,
            "range": "± 354.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3017476,
            "range": "± 21702.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6854,
            "range": "± 113.17",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7548,
            "range": "± 110.91",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10527,
            "range": "± 112.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32461,
            "range": "± 669.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11321,
            "range": "± 128.07",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 44242,
            "range": "± 541.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 3151502,
            "range": "± 53417.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3115910,
            "range": "± 28752.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3064171,
            "range": "± 50858.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 27181376,
            "range": "± 219425.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 27382975,
            "range": "± 279196.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2779060,
            "range": "± 26564.48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b385e40336a84d371dd248cca28eaae9a868063b",
          "message": "refactor(client): unify and shrink conn::ResponseFuture (#234)\n\n* refactor(client): unify and shrink conn::ResponseFuture\n\n* refactor(client): rename ResponseFuture inner enum to Kind",
          "timestamp": "2026-11-26T10:43:56+08:00",
          "tree_id": "98b9c6ca4ec5019a3723023d483ec26b7a5edfbd",
          "url": "https://github.com/0x676e67/netty/commit/b385e40336a84d371dd248cca28eaae9a868063b"
        },
        "date": 1795661153689,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49876,
            "range": "± 628.98",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3369397,
            "range": "± 305730.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17937,
            "range": "± 563.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18633,
            "range": "± 300.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21395,
            "range": "± 302.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 69865,
            "range": "± 4119.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22684,
            "range": "± 1165.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 55830,
            "range": "± 868.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5663042,
            "range": "± 16238856.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5506445,
            "range": "± 8274429.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5274256,
            "range": "± 68160.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38367349,
            "range": "± 8258551.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 42957533,
            "range": "± 1910102.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4414161,
            "range": "± 49759.10",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "69b1e15faa036bacdebe320d15ef877e40299b09",
          "message": "fix(proxy): classify SOCKS5 authentication failures (#235)\n\nfix(proxy): classify SOCKS5 authentication failures",
          "timestamp": "2026-11-26T14:37:43+08:00",
          "tree_id": "b1338ab06f5173809142bf468ab93884ad2c65a6",
          "url": "https://github.com/0x676e67/netty/commit/69b1e15faa036bacdebe320d15ef877e40299b09"
        },
        "date": 1795675170778,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 39925,
            "range": "± 2197.78",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2996994,
            "range": "± 415572.21",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15806,
            "range": "± 1624.18",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16175,
            "range": "± 478.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 17989,
            "range": "± 535.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 52011,
            "range": "± 1451.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 18166,
            "range": "± 931.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 44967,
            "range": "± 765.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 4353837,
            "range": "± 224519.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4300832,
            "range": "± 535888.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4326246,
            "range": "± 297910.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 29009781,
            "range": "± 2871404.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 34895408,
            "range": "± 2319580.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3555581,
            "range": "± 267918.99",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bcf094a10daa51d0d47ba4d3cc7222ae8594ce76",
          "message": "chore(deps): bump pin-project-lite from 0.2.17 to 0.2.18 (#231)\n\nBumps [pin-project-lite](https://github.com/taiki-e/pin-project-lite) from 0.2.17 to 0.2.18.\n- [Release notes](https://github.com/taiki-e/pin-project-lite/releases)\n- [Changelog](https://github.com/taiki-e/pin-project-lite/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/taiki-e/pin-project-lite/compare/v0.2.17...v0.2.18)\n\n---\nupdated-dependencies:\n- dependency-name: pin-project-lite\n  dependency-version: 0.2.18\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-27T10:19:44+08:00",
          "tree_id": "efc11c7e563898b6c365776179bbd584bb8c373f",
          "url": "https://github.com/0x676e67/netty/commit/bcf094a10daa51d0d47ba4d3cc7222ae8594ce76"
        },
        "date": 1795746097581,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 25031,
            "range": "± 261.43",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3025288,
            "range": "± 54783.70",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6869,
            "range": "± 137.46",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7538,
            "range": "± 50.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10423,
            "range": "± 181.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32217,
            "range": "± 481.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11224,
            "range": "± 169.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 43278,
            "range": "± 530.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 3137205,
            "range": "± 29753.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3103053,
            "range": "± 92673.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3042764,
            "range": "± 36012.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 27097545,
            "range": "± 8439444.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 23770081,
            "range": "± 333096.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2501309,
            "range": "± 44727.69",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a3d666ec5cd887fefb6db7152ff4b22affeb071",
          "message": "feat(proxy): log CONNECT failure status and reason (#237)\n\n* fix(proxy): log CONNECT failure status and reason\n\n* test(proxy): remove CONNECT logging capture test",
          "timestamp": "2026-12-01T10:29:05+08:00",
          "tree_id": "80cf44303f47122929591c520ddb3076f0d0c243",
          "url": "https://github.com/0x676e67/netty/commit/7a3d666ec5cd887fefb6db7152ff4b22affeb071"
        },
        "date": 1796092254041,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 24891,
            "range": "± 258.12",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3074844,
            "range": "± 18594.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6891,
            "range": "± 109.42",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7550,
            "range": "± 56.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10480,
            "range": "± 165.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32249,
            "range": "± 158.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11194,
            "range": "± 86.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 43232,
            "range": "± 1316.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 3138114,
            "range": "± 44421.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3081240,
            "range": "± 44550.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2978133,
            "range": "± 26155.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 26432126,
            "range": "± 8318478.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 26887493,
            "range": "± 420927.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2747656,
            "range": "± 30362.92",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "289bc81f9bcc56b1dabc1589a98b11002cacb23b",
          "message": "docs(lib): update obsolete RFC references to RFC 9110, 9112 and 9113 (#238)\n\nRFC 7230, 7231 and 2616 were obsoleted by RFC 9110 and RFC 9112 (2022),\nand RFC 7540 by RFC 9113. The cited sections keep their headings:\nRFC 7230 3.3.3 is RFC 9112 6.3 (Message Body Length), RFC 2616 14.20 is\nRFC 9110 10.1.1 (Expect), RFC 7540 5.1.2 is RFC 9113 5.1.2.\n\nLocal adaptation: update the four remaining client-side RFC references in\nnetty. The Transfer-Encoding precedence comment already cites RFC 9112,\nand the server-side references do not apply.\n\nCo-authored-by: Shiran <shiran.s.yu@gmail.com>",
          "timestamp": "2026-12-01T11:16:23+08:00",
          "tree_id": "1f6c946555fadb9032c2b2a960d5a7b22f0707a3",
          "url": "https://github.com/0x676e67/netty/commit/289bc81f9bcc56b1dabc1589a98b11002cacb23b"
        },
        "date": 1796095088525,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 42620,
            "range": "± 1021.08",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3681988,
            "range": "± 622676.65",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 16098,
            "range": "± 292.61",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16806,
            "range": "± 231.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18626,
            "range": "± 196.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 54648,
            "range": "± 1422.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 18973,
            "range": "± 247.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 50635,
            "range": "± 1225.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12796174,
            "range": "± 16285414.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4614829,
            "range": "± 188807.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4550201,
            "range": "± 457537.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 30960029,
            "range": "± 8710393.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35672647,
            "range": "± 2169274.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3969067,
            "range": "± 227535.68",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60111a5d09942b9b1c74e2deb977e91fde38c9a5",
          "message": "fix(ci): exempt Dependabot from PR template verification (#242)",
          "timestamp": "2026-12-02T08:55:26+08:00",
          "tree_id": "9081b1434e7eee2d26fabcb4753cd816759e6cb5",
          "url": "https://github.com/0x676e67/netty/commit/60111a5d09942b9b1c74e2deb977e91fde38c9a5"
        },
        "date": 1796173035932,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 39488,
            "range": "± 2007.41",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2597953,
            "range": "± 179835.36",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15227,
            "range": "± 965.06",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 15703,
            "range": "± 1089.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 17406,
            "range": "± 984.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 50885,
            "range": "± 2708.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 17921,
            "range": "± 861.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 44416,
            "range": "± 624.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12525855,
            "range": "± 16285642.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4250495,
            "range": "± 213792.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4202816,
            "range": "± 272465.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 28074290,
            "range": "± 8238797.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 31994452,
            "range": "± 1083030.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3607549,
            "range": "± 57693.98",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9028463225720f6e71c9ede7585565f41ef1249",
          "message": "chore(deps): bump pretty_env_logger from 0.5.0 to 0.6.0 (#239)",
          "timestamp": "2026-12-02T08:56:29+08:00",
          "tree_id": "bc8673a8ff37d6be62d32edc699fafcbd9239be2",
          "url": "https://github.com/0x676e67/netty/commit/d9028463225720f6e71c9ede7585565f41ef1249"
        },
        "date": 1796173116431,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 42687,
            "range": "± 842.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2955904,
            "range": "± 464850.35",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 16415,
            "range": "± 720.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 17000,
            "range": "± 401.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 19080,
            "range": "± 844.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 55908,
            "range": "± 9179.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 19570,
            "range": "± 658.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 49132,
            "range": "± 689.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12982175,
            "range": "± 16316148.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 12823521,
            "range": "± 16444580.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4490773,
            "range": "± 145823.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 30630587,
            "range": "± 3780249.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35766972,
            "range": "± 2484198.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3536207,
            "range": "± 129122.32",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5aa71098eff9d37778cabccbadc916f9714bd1f9",
          "message": "chore(deps): bump hyper from 1.12.0 to 1.13.0 (#241)",
          "timestamp": "2026-12-02T08:56:50+08:00",
          "tree_id": "e2a321c75bc224e987d3ab499fb98ddcc4c1db11",
          "url": "https://github.com/0x676e67/netty/commit/5aa71098eff9d37778cabccbadc916f9714bd1f9"
        },
        "date": 1796173130439,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 41473,
            "range": "± 1321.07",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2692453,
            "range": "± 109976.54",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15894,
            "range": "± 340.84",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16539,
            "range": "± 552.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18232,
            "range": "± 269.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 52682,
            "range": "± 1419.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 18205,
            "range": "± 231.54",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 45358,
            "range": "± 944.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12540365,
            "range": "± 16284298.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4260868,
            "range": "± 216794.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4252957,
            "range": "± 384777.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 28867202,
            "range": "± 1354415.34",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 34925975,
            "range": "± 5702491.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3416772,
            "range": "± 1090675.82",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f52604c2aa174f738b5fac1ee215653bb9ea5f1a",
          "message": "chore(deps): bump h2 from 0.4.20 to 0.4.21 (#240)",
          "timestamp": "2026-12-02T08:57:04+08:00",
          "tree_id": "0edc9f68a064aae98b145d959c305b312ac4732d",
          "url": "https://github.com/0x676e67/netty/commit/f52604c2aa174f738b5fac1ee215653bb9ea5f1a"
        },
        "date": 1796173169767,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 43981,
            "range": "± 1080.86",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2902538,
            "range": "± 124525.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 16007,
            "range": "± 729.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 16363,
            "range": "± 684.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 18317,
            "range": "± 387.87",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 54921,
            "range": "± 2701.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 19054,
            "range": "± 214.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 47114,
            "range": "± 1032.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 12868868,
            "range": "± 8845945.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 20940468,
            "range": "± 16376895.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4482310,
            "range": "± 282487.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 30459217,
            "range": "± 9288268.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 35558968,
            "range": "± 4070759.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3576704,
            "range": "± 241889.05",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b358239aba6b7042fb1617f54cffb2e1787b8c5a",
          "message": "refactor(http1): reject bare LF in trailers (#236)",
          "timestamp": "2026-12-02T08:57:38+08:00",
          "tree_id": "ec11ba2a41580537a956f750169fec20e7904f5b",
          "url": "https://github.com/0x676e67/netty/commit/b358239aba6b7042fb1617f54cffb2e1787b8c5a"
        },
        "date": 1796173191233,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 25021,
            "range": "± 335.29",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3129129,
            "range": "± 31562.14",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6898,
            "range": "± 157.48",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7563,
            "range": "± 99.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10511,
            "range": "± 533.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 31638,
            "range": "± 494.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11319,
            "range": "± 903.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 43615,
            "range": "± 1100.95",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 3129305,
            "range": "± 57203.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 11298787,
            "range": "± 4638365.79",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2998581,
            "range": "± 65580.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 27389187,
            "range": "± 258963.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 25093468,
            "range": "± 229347.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2838718,
            "range": "± 28964.00",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f52604c2aa174f738b5fac1ee215653bb9ea5f1a",
          "message": "chore(deps): bump h2 from 0.4.20 to 0.4.21 (#240)",
          "timestamp": "2026-12-02T08:57:04+08:00",
          "tree_id": "0edc9f68a064aae98b145d959c305b312ac4732d",
          "url": "https://github.com/0x676e67/netty/commit/f52604c2aa174f738b5fac1ee215653bb9ea5f1a"
        },
        "date": 1796173622186,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 55765,
            "range": "± 2292.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3707321,
            "range": "± 254435.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18061,
            "range": "± 322.17",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18890,
            "range": "± 222.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21682,
            "range": "± 334.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 68771,
            "range": "± 2259.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 23091,
            "range": "± 442.81",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56657,
            "range": "± 2616.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13743540,
            "range": "± 16166145.75",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 21926450,
            "range": "± 16693205.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5368466,
            "range": "± 114500.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 39438637,
            "range": "± 8531552.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 44097159,
            "range": "± 853623.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4461176,
            "range": "± 101892.48",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88a10a2a1d07fbb0fe18c3f88b311cd14113544d",
          "message": "refactor(http1): reject bare LF in trailers (#243)\n\nUnlike headers, HTTP/1.1 chunked decoding *only* declares CRLF as frame\ndelimiters. Thus, until now, our parser has only cared about finding CRLFs, and\nthen treating anything inside as trailers.\n\nSee https://errata.rfc-editor.org/eid7633/\n\nIf a message body sends 'trailers' with bare LFs, hyper will parse past them,\nand then eventually ignore any invalid trailers.\n\nThe change: we now look for bare LFs within the trailer section, and will return\na parse error. This is stricer than we need to be. But it appears that some\nother HTTP/1 implementations improperly treat bare LF as boundaries, and get\nconfused.\n\nThis is not a bug in hyper. But we do add this to help people using other buggy\nsoftware. (And to get the AI security scanners to stop claiming there's a big\nbug in here.)\n\nLocal adaptation: add a unit test in netty that exercises the two trailer decoder states directly.\n\nbackport: https://github.com/hyperium/hyper/commit/32e7d3fc18682441b34964b94372da3fff91851f\n\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>",
          "timestamp": "2026-12-02T10:31:11+08:00",
          "tree_id": "ec11ba2a41580537a956f750169fec20e7904f5b",
          "url": "https://github.com/0x676e67/netty/commit/88a10a2a1d07fbb0fe18c3f88b311cd14113544d"
        },
        "date": 1796178839405,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49919,
            "range": "± 5447.07",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3329305,
            "range": "± 55277.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18061,
            "range": "± 147.72",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18689,
            "range": "± 527.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21616,
            "range": "± 407.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 71289,
            "range": "± 1976.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22853,
            "range": "± 753.35",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56340,
            "range": "± 1176.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13755384,
            "range": "± 12262405.32",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5447193,
            "range": "± 249898.83",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5381066,
            "range": "± 347821.63",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38615376,
            "range": "± 8401540.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43448740,
            "range": "± 976096.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4467359,
            "range": "± 67118.66",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8f9c94a69f31d40e9a22ea39d95e3a61471d948",
          "message": "chore(deps): bump bytes from 1.12.1 to 1.12.2 (#233)\n\n* refactor(http1): reject bare LF in trailers (#236)\n\n* chore(deps): bump bytes from 1.12.1 to 1.12.2\n\nBumps [bytes](https://github.com/tokio-rs/bytes) from 1.12.1 to 1.12.2.\n- [Release notes](https://github.com/tokio-rs/bytes/releases)\n- [Changelog](https://github.com/tokio-rs/bytes/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/tokio-rs/bytes/compare/v1.12.1...v1.12.2)\n\n---\nupdated-dependencies:\n- dependency-name: bytes\n  dependency-version: 1.12.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: 0x676e67 <gngppz@gmail.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T10:31:26+08:00",
          "tree_id": "16a2004f3391c9b63b920b8ff3b71b376ce59128",
          "url": "https://github.com/0x676e67/netty/commit/c8f9c94a69f31d40e9a22ea39d95e3a61471d948"
        },
        "date": 1796179094380,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49526,
            "range": "± 952.17",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3375748,
            "range": "± 265132.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18135,
            "range": "± 224.64",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18747,
            "range": "± 428.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21481,
            "range": "± 383.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 70159,
            "range": "± 3330.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22624,
            "range": "± 310.01",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56100,
            "range": "± 992.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13750184,
            "range": "± 8187082.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5374077,
            "range": "± 436399.11",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5329025,
            "range": "± 146983.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38398417,
            "range": "± 8278037.99",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43363400,
            "range": "± 730810.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4800948,
            "range": "± 114146.13",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3a8ee3c4c24a9d2396a7238cacd1fce6cc41698",
          "message": "fix(http2): propagate early EOF NO_ERROR on body reads (#245)\n\nLocal adaptation: keep netty's keep-alive timeout mapping for DATA and\ntrailers. The pinned http2 revision already preserves received END_STREAM\nacross resets. Document that requirement for removing the Git patch.\n\nExercise the client against a Hyper server that resets the response\nthrough a body error. The server-side request body test does not apply\nto netty's client-only HTTP/2 implementation.\n\nbackport: https://github.com/hyperium/hyper/commit/71325101031883ddb4f338041458fc6877161ea7\n\nCo-authored-by: Sean McArthur <sean@seanmonstar.com>",
          "timestamp": "2026-12-10T17:30:45+08:00",
          "tree_id": "168d1f0e34b0fe2ed8f3e056b8508ef7fce0bd44",
          "url": "https://github.com/0x676e67/netty/commit/f3a8ee3c4c24a9d2396a7238cacd1fce6cc41698"
        },
        "date": 1796895198977,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70538,
            "range": "± 1922.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4128898,
            "range": "± 183670.75",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21762,
            "range": "± 716.86",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 23382,
            "range": "± 604.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32802,
            "range": "± 1197.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 99915,
            "range": "± 4375.92",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37045,
            "range": "± 7097.15",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77306,
            "range": "± 1262.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15238634,
            "range": "± 16239166.28",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 6934729,
            "range": "± 137882.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6877938,
            "range": "± 90312.12",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 45707395,
            "range": "± 8329970.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52216930,
            "range": "± 488805.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5295486,
            "range": "± 67847.13",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "921432bf5d3a7531d9764c4c0e81f9e5a29e5d0f",
          "message": "feat(http3): forward critical stream priority and support PRIORITY_UPDATE (#246)\n\n* feat(http3): forward critical stream priority and support PRIORITY_UPDATE\n\n* chore(deps): pin http3 to main after priority support merged\n\n* docs(rt): clarify QUIC send stream priority\n\n* feat(http3): make request priority updates opt-in",
          "timestamp": "2026-12-11T13:50:44+08:00",
          "tree_id": "ca3b4a10f9e091a19445786e188129f61cfe71a6",
          "url": "https://github.com/0x676e67/netty/commit/921432bf5d3a7531d9764c4c0e81f9e5a29e5d0f"
        },
        "date": 1796968410095,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 78848,
            "range": "± 5492.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4348276,
            "range": "± 305012.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 21268,
            "range": "± 885.66",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22537,
            "range": "± 391.29",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32167,
            "range": "± 870.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102237,
            "range": "± 2861.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 36779,
            "range": "± 1164.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 76133,
            "range": "± 1939.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 15211110,
            "range": "± 16266806.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 27431749,
            "range": "± 8205839.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6718127,
            "range": "± 102844.06",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 47154171,
            "range": "± 467460.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51146683,
            "range": "± 974973.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5374849,
            "range": "± 894153.38",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21d6d848ca5d7231f1804f7a29bcb613cabb7883",
          "message": "chore(deps): bump http from 1.5.0 to 1.6.0 (#248)\n\nBumps [http](https://github.com/hyperium/http) from 1.5.0 to 1.6.0.\n- [Release notes](https://github.com/hyperium/http/releases)\n- [Changelog](https://github.com/hyperium/http/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/hyperium/http/compare/v1.5.0...v1.6.0)\n\n---\nupdated-dependencies:\n- dependency-name: http\n  dependency-version: 1.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-12T10:25:10+08:00",
          "tree_id": "61a3907dad26c4d14984125f367fe9b2534d1e21",
          "url": "https://github.com/0x676e67/netty/commit/21d6d848ca5d7231f1804f7a29bcb613cabb7883"
        },
        "date": 1797042439255,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 35925,
            "range": "± 1642.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3770505,
            "range": "± 162898.18",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 10290,
            "range": "± 256.02",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 11062,
            "range": "± 331.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 15094,
            "range": "± 355.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 45416,
            "range": "± 2489.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 16150,
            "range": "± 225.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 57147,
            "range": "± 1396.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 4219938,
            "range": "± 114615.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 8269444,
            "range": "± 4161834.88",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4107131,
            "range": "± 85157.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 32910677,
            "range": "± 571735.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 33948544,
            "range": "± 347752.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3194565,
            "range": "± 75579.98",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8a687291d8721d883653941c21ebb05ba1418ba",
          "message": "chore(deps): bump pin-project-lite from 0.2.18 to 0.2.19 (#247)\n\nBumps [pin-project-lite](https://github.com/taiki-e/pin-project-lite) from 0.2.18 to 0.2.19.\n- [Release notes](https://github.com/taiki-e/pin-project-lite/releases)\n- [Changelog](https://github.com/taiki-e/pin-project-lite/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/taiki-e/pin-project-lite/compare/v0.2.18...v0.2.19)\n\n---\nupdated-dependencies:\n- dependency-name: pin-project-lite\n  dependency-version: 0.2.19\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-12T10:25:27+08:00",
          "tree_id": "f96a538e7200cd523b8817c109b40d9d55d5b512",
          "url": "https://github.com/0x676e67/netty/commit/d8a687291d8721d883653941c21ebb05ba1418ba"
        },
        "date": 1797042458907,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49960,
            "range": "± 432.26",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3291519,
            "range": "± 47232.82",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18092,
            "range": "± 313.26",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18735,
            "range": "± 210.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21157,
            "range": "± 525.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 72457,
            "range": "± 2283.37",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22473,
            "range": "± 1542.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 55029,
            "range": "± 705.16",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13964970,
            "range": "± 12518546.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 9575831,
            "range": "± 4481081.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5381486,
            "range": "± 85199.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38541948,
            "range": "± 8253742.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 42993614,
            "range": "± 555131.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4367763,
            "range": "± 34579.24",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "465396471603eb6fc3b3ba4c34fc7b36497731bd",
          "message": "chore(deps): bump smallvec from 1.16.5 to 1.16.6 (#232)\n\nBumps [smallvec](https://github.com/smallvec/smallvec) from 1.16.5 to 1.16.6.\n- [Release notes](https://github.com/smallvec/smallvec/releases)\n- [Commits](https://github.com/smallvec/smallvec/compare/v1.16.5...v1.16.6)\n\n---\nupdated-dependencies:\n- dependency-name: smallvec\n  dependency-version: 1.16.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-12T10:32:50+08:00",
          "tree_id": "f85916c4e400f9ea11a09cf590b8f9cf60fb3f66",
          "url": "https://github.com/0x676e67/netty/commit/465396471603eb6fc3b3ba4c34fc7b36497731bd"
        },
        "date": 1797042991093,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 51197,
            "range": "± 2823.08",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3696549,
            "range": "± 367699.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18814,
            "range": "± 1033.15",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19800,
            "range": "± 851.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 23250,
            "range": "± 1083.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 73152,
            "range": "± 3917.40",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 24104,
            "range": "± 1979.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 61008,
            "range": "± 3084.66",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 14190213,
            "range": "± 12490345.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 16474877,
            "range": "± 29218422.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5319995,
            "range": "± 301845.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38945310,
            "range": "± 8846126.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43848008,
            "range": "± 2772009.46",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4399045,
            "range": "± 118446.34",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8565670b70b11eeee484f55b0f8be6115ed7082",
          "message": "fix(http2): keep client connection when adaptive window update finds SETTINGS pending (#252)\n\nWith the adaptive window, a BDP window size update while an earlier\nSETTINGS frame waits for its ACK made h2 return SendSettingsWhilePending,\nand the client connection closed with it. The window size is now kept and\nsent once the ACK has been read.\n\nCloses #4297\n\nLocal adaptation: netty #201 (cd93255) already defers the stream window\nupdate and polls the connection again after the ACK. The existing\nhttp2_adaptive_window_waits_for_settings_ack test covers this case.\nThis commit records the upstream fix without changing the tree.\n\nbackport: https://github.com/hyperium/hyper/commit/fca57ce2fd06196bdae7d9911ac058cd9f9f3599\n\nCo-authored-by: Atishay Kasliwal <61780293+atishay-kasliwal@users.noreply.github.com>",
          "timestamp": "2026-12-12T10:54:19+08:00",
          "tree_id": "f85916c4e400f9ea11a09cf590b8f9cf60fb3f66",
          "url": "https://github.com/0x676e67/netty/commit/c8565670b70b11eeee484f55b0f8be6115ed7082"
        },
        "date": 1797044214618,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70421,
            "range": "± 1606.69",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4175716,
            "range": "± 127821.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 19837,
            "range": "± 449.47",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 21525,
            "range": "± 535.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 31225,
            "range": "± 3659.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 94453,
            "range": "± 1981.50",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 34400,
            "range": "± 586.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 72504,
            "range": "± 1199.53",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 6899422,
            "range": "± 160323.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 27215892,
            "range": "± 8617485.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 6437447,
            "range": "± 69934.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 45122441,
            "range": "± 8681707.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 49974868,
            "range": "± 477778.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5264749,
            "range": "± 97227.03",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5b6b5f4e4df1e25c086cd88b7d87f4b17c43826",
          "message": "perf(http2): release a read frame's memory in upgraded streams (#261)\n\nAn upgraded HTTP/2 stream kept the empty remainder of the last DATA\npayload it read. That slice still referenced the connection buffer the\nframe was decoded from, so an idle upgraded stream held that memory\nuntil its next frame arrived.\n\nLocal adaptation: Use the existing `this` binding for the receive buffer\nin netty's `AsyncRead::poll_read` implementation.\n\nbackport: https://github.com/hyperium/hyper/commit/2a6eef70dfab92c47225e7ed66a22800de2b9ee0\n\nCo-authored-by: Alexander Emelin <frvzmb@gmail.com>",
          "timestamp": "2026-12-16T11:41:30+08:00",
          "tree_id": "2ec77471d4394155641834d659f313d988c4ebba",
          "url": "https://github.com/0x676e67/netty/commit/b5b6b5f4e4df1e25c086cd88b7d87f4b17c43826"
        },
        "date": 1797392610267,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 54668,
            "range": "± 2576.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3463241,
            "range": "± 205322.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17497,
            "range": "± 198.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18172,
            "range": "± 261.59",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 20888,
            "range": "± 528.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 67447,
            "range": "± 1285.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22184,
            "range": "± 408.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 54585,
            "range": "± 1368.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5516595,
            "range": "± 12376672.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5525456,
            "range": "± 8328102.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5273703,
            "range": "± 57412.00",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38864068,
            "range": "± 8442061.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43223589,
            "range": "± 1422406.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4381908,
            "range": "± 61413.00",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "600c20bf9a1a54e63eadb00652625cd07ba2b908",
          "message": "chore(deps): bump hyper from 1.13.0 to 1.13.1 (#255)\n\nBumps [hyper](https://github.com/hyperium/hyper) from 1.13.0 to 1.13.1.\n- [Release notes](https://github.com/hyperium/hyper/releases)\n- [Changelog](https://github.com/hyperium/hyper/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/hyperium/hyper/compare/v1.13.0...v1.13.1)\n\n---\nupdated-dependencies:\n- dependency-name: hyper\n  dependency-version: 1.13.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-16T11:42:01+08:00",
          "tree_id": "b6a647736f008d8da53d656d05a8d8497d0e26bb",
          "url": "https://github.com/0x676e67/netty/commit/600c20bf9a1a54e63eadb00652625cd07ba2b908"
        },
        "date": 1797392639498,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49970,
            "range": "± 3331.76",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3266791,
            "range": "± 58511.27",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18018,
            "range": "± 254.48",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18723,
            "range": "± 306.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21193,
            "range": "± 376.19",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 67644,
            "range": "± 1561.61",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22458,
            "range": "± 209.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 54768,
            "range": "± 789.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13725174,
            "range": "± 12697864.45",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5375042,
            "range": "± 48692.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5319080,
            "range": "± 75947.98",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 38216658,
            "range": "± 8285011.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 42800127,
            "range": "± 444847.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4360047,
            "range": "± 52340.61",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b9c27e6181fa89bffcb4c2db4e5262c13e48e39",
          "message": "chore(deps): bump socket2 from 0.6.5 to 0.6.7 (#254)\n\nBumps [socket2](https://github.com/rust-lang/socket2) from 0.6.5 to 0.6.7.\n- [Release notes](https://github.com/rust-lang/socket2/releases)\n- [Changelog](https://github.com/rust-lang/socket2/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/rust-lang/socket2/compare/v0.6.5...v0.6.7)\n\n---\nupdated-dependencies:\n- dependency-name: socket2\n  dependency-version: 0.6.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-24T11:06:26+08:00",
          "tree_id": "d8a212dcdd670ea3c2cb49e09d4dfcc54d576789",
          "url": "https://github.com/0x676e67/netty/commit/2b9c27e6181fa89bffcb4c2db4e5262c13e48e39"
        },
        "date": 1798081736234,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 49996,
            "range": "± 1245.46",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3234514,
            "range": "± 72742.77",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 18713,
            "range": "± 505.22",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 19598,
            "range": "± 679.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21773,
            "range": "± 681.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 65523,
            "range": "± 1853.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22596,
            "range": "± 1808.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 55543,
            "range": "± 4038.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 13485624,
            "range": "± 16394853.74",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5395536,
            "range": "± 191898.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5404597,
            "range": "± 224291.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 35301100,
            "range": "± 2154293.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 41883378,
            "range": "± 2180320.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4237471,
            "range": "± 122327.24",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "765daf76403f28519177a15e0658379b8b8cff5a",
          "message": "chore(deps): bump smallvec from 1.16.6 to 1.16.7 (#263)\n\nBumps [smallvec](https://github.com/smallvec/smallvec) from 1.16.6 to 1.16.7.\n- [Release notes](https://github.com/smallvec/smallvec/releases)\n- [Commits](https://github.com/smallvec/smallvec/compare/v1.16.6...v1.16.7)\n\n---\nupdated-dependencies:\n- dependency-name: smallvec\n  dependency-version: 1.16.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-24T11:06:54+08:00",
          "tree_id": "c80e0f4295e34b2f2cd7d02403503ee2bc1fc93b",
          "url": "https://github.com/0x676e67/netty/commit/765daf76403f28519177a15e0658379b8b8cff5a"
        },
        "date": 1798081744214,
        "tool": "cargo",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 25330,
            "range": "± 632.94",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 2830386,
            "range": "± 32399.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6897,
            "range": "± 139.87",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7496,
            "range": "± 91.90",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10412,
            "range": "± 127.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32472,
            "range": "± 201.17",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11150,
            "range": "± 147.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 42465,
            "range": "± 1060.80",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 11225563,
            "range": "± 16254000.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 11370669,
            "range": "± 12728821.84",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 2932712,
            "range": "± 60580.20",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 26565051,
            "range": "± 39573190.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 23679649,
            "range": "± 701671.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2722558,
            "range": "± 11428.66",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7befe9edb17ca4c9c385e59f75503efd27b2b3ce",
          "message": "perf(bench): migrate benchmarks to Criterion on stable Rust (#267)",
          "timestamp": "2026-12-24T14:33:56+08:00",
          "tree_id": "fff4e1ec46e0939d10de7dcdb69d93f817efae9f",
          "url": "https://github.com/0x676e67/netty/commit/7befe9edb17ca4c9c385e59f75503efd27b2b3ce"
        },
        "date": 1798094195686,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 35647.72947976879,
            "range": "± 1014.40",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3764102.588235294,
            "range": "± 57982.36",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 10143.373006050606,
            "range": "± 120.18",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 10998.342032967033,
            "range": "± 91.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 15108.546262254902,
            "range": "± 33.60",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 42720.005208333336,
            "range": "± 462.52",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 16072.464472700074,
            "range": "± 97.33",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58931.48532388664,
            "range": "± 414.25",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 4278835.777777778,
            "range": "± 28517.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4337347.909090909,
            "range": "± 39874.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4220240.388888889,
            "range": "± 29613.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 32943537,
            "range": "± 170973.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 31067408,
            "range": "± 198733.26",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3246746.9,
            "range": "± 24283.83",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "INTEL(R) XEON(R) PLATINUM 8573C",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.100.1 (20ddd0171 2026-11-25)"
        },
        "runId": "51527697476"
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7386453a45bf883e40c19a8189f7561c72288c9e",
          "message": "ci(bench): avoid duplicate GitHub Pages builds (#268)",
          "timestamp": "2026-12-24T14:54:10+08:00",
          "tree_id": "69172b4c883090e197936463f4ec4c4804359443",
          "url": "https://github.com/0x676e67/netty/commit/7386453a45bf883e40c19a8189f7561c72288c9e"
        },
        "date": 1798095400705,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 53493.08547008547,
            "range": "± 478.55",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3671129.5625,
            "range": "± 145715.84",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 17963.34715576821,
            "range": "± 87.41",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 18623.51441911563,
            "range": "± 60.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 21512.389663182345,
            "range": "± 70.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 71113.20954907162,
            "range": "± 452.38",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 22921.31574074074,
            "range": "± 288.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 56124.89504504504,
            "range": "± 316.93",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 5885476.613636363,
            "range": "± 94396.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 5667018.705882353,
            "range": "± 90754.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 5489306.9,
            "range": "± 33937.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 37673563,
            "range": "± 241136.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 43852011,
            "range": "± 634021.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 4434372.5,
            "range": "± 52721.13",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "AMD EPYC 9V74 80-Core Processor",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.100.1 (20ddd0171 2026-11-25)"
        },
        "runId": "51530797959"
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fe9be2718c754237c663265f592feacc84d96d6",
          "message": "chore(deps): bump tokio from 1.54.1 to 1.55.0 (#259)\n\nBumps [tokio](https://github.com/tokio-rs/tokio) from 1.54.1 to 1.55.0.\n- [Release notes](https://github.com/tokio-rs/tokio/releases)\n- [Commits](https://github.com/tokio-rs/tokio/compare/tokio-1.54.1...tokio-1.55.0)\n\n---\nupdated-dependencies:\n- dependency-name: tokio\n  dependency-version: 1.54.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-24T18:29:42+08:00",
          "tree_id": "f2604a1e952335b0eada029cee1d4e75fe56df62",
          "url": "https://github.com/0x676e67/netty/commit/1fe9be2718c754237c663265f592feacc84d96d6"
        },
        "date": 1798108340275,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 24904.006940427993,
            "range": "± 54.32",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3124867.923076923,
            "range": "± 5864.23",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 6726.819307832423,
            "range": "± 37.92",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 7353.195340501792,
            "range": "± 37.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 10509.849196355826,
            "range": "± 31.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 32161.955729166668,
            "range": "± 87.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 11258.06852189781,
            "range": "± 22.49",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 42884.6951048951,
            "range": "± 187.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 3113334.1923076925,
            "range": "± 17373.76",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 3181032.785714286,
            "range": "± 7161.30",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 3074497.025,
            "range": "± 19129.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 27279777,
            "range": "± 219771.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 24850467,
            "range": "± 72580.24",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 2598688.277777778,
            "range": "± 9885.97",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "Intel(R) Xeon(R) 6975P-C",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1021-aws",
          "rustc": "rustc 1.100.1 (20ddd0171 2026-11-25)"
        },
        "runId": "51565898252"
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "690148edc7bac2afd22393deb12f2279075d3af9",
          "message": "chore(deps): bump h3 from 0.0.8 to 0.0.9 (#258)",
          "timestamp": "2026-12-28T08:27:36+08:00",
          "tree_id": "188fae63aac9182b170457f5859b27f684c5274f",
          "url": "https://github.com/0x676e67/netty/commit/690148edc7bac2afd22393deb12f2279075d3af9"
        },
        "date": 1798417822203,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68452.36851851852,
            "range": "± 2249.10",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4797152.96,
            "range": "± 34769.81",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20093.492424242424,
            "range": "± 200.00",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 21525.48951048951,
            "range": "± 153.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32922.14738475177,
            "range": "± 255.86",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100202.81182795699,
            "range": "± 1081.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37247.00438116101,
            "range": "± 461.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 76719.79207277452,
            "range": "± 837.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7178383.555555556,
            "range": "± 122441.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7136210.25,
            "range": "± 75720.55",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7130511.857142857,
            "range": "± 47968.41",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 43790360,
            "range": "± 221355.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51601336.5,
            "range": "± 264996.94",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5311066.807692308,
            "range": "± 34774.79",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "AMD EPYC 7763 64-Core Processor",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.101.0 (4fe83d837 2026-12-22)"
        },
        "runId": "52195028883"
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28d502dcde694010416213e401ba32083c633766",
          "message": "chore(deps): bump rustls from 0.23.46 to 0.23.49 (#257)",
          "timestamp": "2026-12-28T08:27:55+08:00",
          "tree_id": "1a9b6a9aa18223e6fc92ad913798abc5d6b2f5d4",
          "url": "https://github.com/0x676e67/netty/commit/28d502dcde694010416213e401ba32083c633766"
        },
        "date": 1798417987262,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 90205.09150326798,
            "range": "± 733.14",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 7181209.833333333,
            "range": "± 311156.96",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20899.628401360544,
            "range": "± 216.53",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22493.775824175824,
            "range": "± 206.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 32707.80268490375,
            "range": "± 246.97",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 102513.60119047618,
            "range": "± 725.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 36795.45887445888,
            "range": "± 289.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 76193.67042404723,
            "range": "± 614.78",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7282449.88,
            "range": "± 35942.68",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7242295.1,
            "range": "± 36149.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7171162,
            "range": "± 95349.43",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 44215302,
            "range": "± 95488.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52013921.5,
            "range": "± 131425.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5337826.368421053,
            "range": "± 25190.17",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "AMD EPYC 7763 64-Core Processor",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.101.0 (4fe83d837 2026-12-22)"
        },
        "runId": "52195065359"
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d11d80c2539dcf66f6f5e7eb16c44040d828aa9a",
          "message": "test(http3): use AWS-LC and align h3-quinn with h3 0.0.9 (#269)",
          "timestamp": "2026-12-28T09:10:42+08:00",
          "tree_id": "bc2e5594c31fce7d5ccd5311b7be9a8c19e8b324",
          "url": "https://github.com/0x676e67/netty/commit/d11d80c2539dcf66f6f5e7eb16c44040d828aa9a"
        },
        "date": 1798420429697,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 35411.488979591835,
            "range": "± 546.95",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3712665.5,
            "range": "± 33116.13",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 9896.172666819537,
            "range": "± 77.30",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 10727.93,
            "range": "± 51.62",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 15103.908564408564,
            "range": "± 378.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 45012.933436532505,
            "range": "± 302.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 16250.383852242743,
            "range": "± 78.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 58593.13853765805,
            "range": "± 261.71",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 4251941.854166667,
            "range": "± 51026.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4312264,
            "range": "± 31919.02",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4218661.363636363,
            "range": "± 29590.39",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 32625254.333333332,
            "range": "± 218722.23",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 31656352,
            "range": "± 155490.73",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3230611.289473684,
            "range": "± 25700.18",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "INTEL(R) XEON(R) PLATINUM 8573C",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.101.0 (4fe83d837 2026-12-22)"
        },
        "runId": "52200288136"
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a14aadd0567da71aeac98d25036d208f007555c5",
          "message": "chore(deps): bump h3-quinn from 0.0.10 to 0.0.12 (#256)",
          "timestamp": "2026-12-28T09:11:17+08:00",
          "tree_id": "bc2e5594c31fce7d5ccd5311b7be9a8c19e8b324",
          "url": "https://github.com/0x676e67/netty/commit/a14aadd0567da71aeac98d25036d208f007555c5"
        },
        "date": 1798420668928,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 69244.21762270846,
            "range": "± 1792.09",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 7148901.52631579,
            "range": "± 487022.83",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20303.979464613127,
            "range": "± 120.56",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22006.873291925465,
            "range": "± 168.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33112.31311827957,
            "range": "± 324.69",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 99277.14426523297,
            "range": "± 1321.36",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37440.5155210643,
            "range": "± 438.09",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 77280.31363636363,
            "range": "± 1124.56",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7452330.315789473,
            "range": "± 51990.10",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7225270.294117647,
            "range": "± 49770.05",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7026179.538461538,
            "range": "± 75099.67",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 44603997.5,
            "range": "± 806050.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 52660871.5,
            "range": "± 496435.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5458426.944444444,
            "range": "± 192174.34",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "AMD EPYC 7763 64-Core Processor",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.101.0 (4fe83d837 2026-12-22)"
        },
        "runId": "52200360991"
      },
      {
        "commit": {
          "author": {
            "email": "gngppz@gmail.com",
            "name": "0x676e67",
            "username": "0x676e67"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8fcb7b3fc2cfef99842e9955f69b62b2085beb3",
          "message": "test(benches): enable TCP_NODELAY for HTTP/2 benchmarks (#270)\n\nEnable TCP_NODELAY on both the client and server to reduce the impact\nof Nagle's algorithm on benchmark results.\n\nRefs: #3572\n\nLocal adaptation\n\nnetty #267 (7befe9e) already enables TCP_NODELAY on the netty client\nand the Hyper server for HTTP/2 benchmarks. Keep the existing Criterion\nbenchmarks and record the upstream change without modifying any files.\n\nbackport: https://github.com/hyperium/hyper/commit/0f74b6133bde007bc91d3b134b45d026ca7cadaf\n\nCo-authored-by: Sif <qingyuehanxi@gmail.com>",
          "timestamp": "2026-12-29T19:59:18+08:00",
          "tree_id": "bc2e5594c31fce7d5ccd5311b7be9a8c19e8b324",
          "url": "https://github.com/0x676e67/netty/commit/b8fcb7b3fc2cfef99842e9955f69b62b2085beb3"
        },
        "date": 1798545747796,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 70269.39772727272,
            "range": "± 543.83",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4832562.083333333,
            "range": "± 26567.16",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20429.241887417218,
            "range": "± 117.49",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 21940.936387900358,
            "range": "± 181.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33016.80996131528,
            "range": "± 184.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 100391.81612903226,
            "range": "± 744.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37096.73852295409,
            "range": "± 373.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 78730.72714486638,
            "range": "± 619.70",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7486287.545454546,
            "range": "± 71843.31",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7364270.5,
            "range": "± 53372.51",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7233193.75,
            "range": "± 60479.42",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 45987668,
            "range": "± 340158.72",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51720046,
            "range": "± 140986.21",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5304090.4130434785,
            "range": "± 20413.59",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "AMD EPYC 7763 64-Core Processor",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.101.0 (4fe83d837 2026-12-22)"
        },
        "runId": "52515803383"
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4bbd9e43394b3c9c45fcae11e6c75857d1c98a2e",
          "message": "chore(deps): bump tracing-subscriber from 0.3.23 to 0.3.24 (#262)",
          "timestamp": "2026-12-30T12:40:49+08:00",
          "tree_id": "2e033611050d3579b1c1d6eea0213676cc69018c",
          "url": "https://github.com/0x676e67/netty/commit/4bbd9e43394b3c9c45fcae11e6c75857d1c98a2e"
        },
        "date": 1798605838066,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 68475.47407407407,
            "range": "± 2073.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 4892962.541666667,
            "range": "± 98967.25",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 20785.70918062201,
            "range": "± 406.31",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 22265.46156462585,
            "range": "± 535.48",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 33036.59595959596,
            "range": "± 542.64",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 101968.54357204487,
            "range": "± 2326.96",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 37044.36874663798,
            "range": "± 598.03",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 76934.509375,
            "range": "± 3029.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 7285651.142857143,
            "range": "± 159996.47",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 7255345.434782608,
            "range": "± 129218.82",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 7030402.846153846,
            "range": "± 106488.58",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 45333876.5,
            "range": "± 802863.57",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 51710088,
            "range": "± 603880.27",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 5329396,
            "range": "± 73696.51",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "AMD EPYC 7763 64-Core Processor",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.101.0 (4fe83d837 2026-12-22)"
        },
        "runId": "52680790637"
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3bd3cc379e22f8d629f22fbb6b8473cbbecb6884",
          "message": "chore(deps): bump rcgen from 0.14.10 to 0.14.12 (#260)",
          "timestamp": "2026-12-30T23:35:06+08:00",
          "tree_id": "52ee3d91b3d7357109c65e5e34d82069c47267fe",
          "url": "https://github.com/0x676e67/netty/commit/3bd3cc379e22f8d629f22fbb6b8473cbbecb6884"
        },
        "date": 1798645059046,
        "tool": "criterion",
        "benches": [
          {
            "name": "http1_consecutive_x1_both_100kb",
            "value": 41959.33789954338,
            "range": "± 347.68",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_both_10mb",
            "value": 3009043.638888889,
            "range": "± 142948.74",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_empty",
            "value": 15269.573529411764,
            "range": "± 179.97",
            "unit": "ns/iter"
          },
          {
            "name": "http1_consecutive_x1_req_10b",
            "value": 15749.06313131313,
            "range": "± 249.18",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_empty",
            "value": 17377.134353741498,
            "range": "± 323.22",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_100kb",
            "value": 52921.432266009855,
            "range": "± 528.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_consecutive_x1_req_10b",
            "value": 18604.78872104733,
            "range": "± 219.44",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_empty",
            "value": 44820.28065843621,
            "range": "± 883.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks",
            "value": 4852407.25,
            "range": "± 108971.13",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_adaptive_window",
            "value": 4671926.038461538,
            "range": "± 164742.14",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10kb_100_chunks_max_window",
            "value": 4541308.033333333,
            "range": "± 149012.04",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_req_10mb",
            "value": 28507300.333333332,
            "range": "± 2592760.08",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_10mb",
            "value": 34728904.333333336,
            "range": "± 2356020.65",
            "unit": "ns/iter"
          },
          {
            "name": "http2_parallel_x10_res_1mb",
            "value": 3541843.3695652173,
            "range": "± 279043.02",
            "unit": "ns/iter"
          }
        ],
        "http2TcpNoDelay": true,
        "runner": {
          "cpu": "AMD EPYC 9V45 96-Core Processor",
          "cores": 4,
          "image": "ubuntu26",
          "imageVersion": "20261214.36.1",
          "kernel": "7.0.0-1024-azure",
          "rustc": "rustc 1.101.0 (4fe83d837 2026-12-22)"
        },
        "runId": "52782151302"
      }
    ]
  }
}