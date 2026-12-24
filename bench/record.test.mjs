import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./record.mjs", import.meta.url));
const prefix = "window.BENCHMARK_DATA = ";
const name = "http1_consecutive_x1_empty";
const bench = { type: "bench", name, median: 240.75, deviation: 175.2 };
const end = { type: "suite", event: "ok", measured: 1, failed: 0, filtered_out: 0 };
const previous = { commit: { id: "a".repeat(40) }, benches: [{ name, value: 100 }] };
const commit = { id: "b".repeat(40), message: "Update a dependency" };
const history = [previous, { commit, benches: [{ name, value: 200 }] }];
const source = prefix + JSON.stringify({ entries: { end_to_end: history } });

function record(t, events, initial = source) {
    const dir = mkdtempSync(join(tmpdir(), "netty-benchmark-"));
    t.after(() => rmSync(dir, { recursive: true }));
    const output = join(dir, "output");
    const data = join(dir, "data.js");
    const event = join(dir, "event");
    const summary = join(dir, "summary");
    writeFileSync(output, events.map(e => JSON.stringify(e)).join("\n"));
    writeFileSync(data, initial);
    writeFileSync(event, JSON.stringify({ head_commit: commit }));
    const result = spawnSync(process.execPath, [script, output, data], {
        encoding: "utf8",
        env: {
            ...process.env,
            GITHUB_EVENT_PATH: event,
            GITHUB_SHA: commit.id,
            GITHUB_RUN_ID: "123",
            GITHUB_STEP_SUMMARY: summary,
        },
    });
    return { ...result, data: readFileSync(data, "utf8"), summary };
}

test("a slowdown is reported against the previous distinct commit without failing", t => {
    const result = record(t, [bench, end]);
    assert.equal(result.status, 0, result.stderr);
    assert.match(readFileSync(result.summary, "utf8"), /\*\*2\.41×\*\*/);
    assert.ok(result.data.startsWith(prefix));
    const runs = JSON.parse(result.data.slice(prefix.length)).entries.end_to_end;
    assert.deepEqual(runs.slice(0, -1), history);
    assert.deepEqual(runs.at(-1).benches, [{ name, value: 240.75, range: "± 175.20", unit: "ns/iter" }]);
    assert.equal(runs.at(-1).runId, "123");
    assert.equal(runs.at(-1).http2TcpNoDelay, true);
    assert.ok(runs.at(-1).runner.cpu);
});

test("only HTTP/2 starts a new baseline when TCP_NODELAY is enabled", t => {
    const h2 = { ...bench, name: "http2_consecutive_x1_empty" };
    const events = [bench, h2, { ...end, measured: 2 }];
    const baseline = { ...previous, benches: [previous.benches[0], { name: h2.name, value: 80 }] };
    for (const enabled of [false, true]) {
        if (enabled) baseline.http2TcpNoDelay = true;
        const initial = prefix + JSON.stringify({ entries: { end_to_end: [baseline] } });
        const result = record(t, events, initial);
        assert.equal(result.status, 0, result.stderr);
        const summary = readFileSync(result.summary, "utf8");
        assert.match(summary, /http1_.*100\.00.*2\.41×/);
        assert.match(summary, enabled ? /http2_.*80\.00.*3\.01×/ : /http2_.*—.*—/);
    }
});

test("incomplete or failed runs leave the history untouched", t => {
    for (const events of [
        [bench],
        [bench, { ...end, event: "failed" }],
        [bench, { ...end, measured: 2 }],
        [bench, { ...end, filtered_out: 1 }],
    ]) {
        const result = record(t, events);
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /complete, successful/);
        assert.equal(result.data, source);
    }
});

test("duplicate results cannot add two points for the same benchmark in one run", t => {
    const result = record(t, [bench, bench, { ...end, measured: 2 }]);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /duplicate benchmark/);
    assert.equal(result.data, source);
});

test("a malformed history cannot be silently replaced", t => {
    const result = record(t, [bench, end], prefix + "{");
    assert.notEqual(result.status, 0);
    assert.equal(result.data, prefix + "{");
});
