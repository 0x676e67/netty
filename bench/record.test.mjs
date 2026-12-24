import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./record.mjs", import.meta.url));
const prefix = "window.BENCHMARK_DATA = ";
const h1 = "http1_consecutive_x1_empty";
const h2 = "http2_parallel_x10_empty";
const commit = { id: "b".repeat(40), message: "Update a dependency" };
const previous = {
    commit: { id: "a".repeat(40) },
    tool: "cargo",
    benches: [{ name: h1, value: 100 }, { name: h2, value: 150 }],
};

function record(t, history, results, sha = commit.id) {
    const dir = mkdtempSync(join(tmpdir(), "netty-criterion-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const reports = join(dir, "end_to_end");
    const data = join(dir, "data.js");
    const event = join(dir, "event.json");
    const summary = join(dir, "summary.md");
    const source = prefix + JSON.stringify({ repoUrl: "https://github.com/0x676e67/netty", entries: { end_to_end: history } });
    writeFileSync(data, source);
    writeFileSync(event, JSON.stringify({ head_commit: commit }));
    mkdirSync(reports);
    for (const [index, [name, value]] of results.entries()) {
        const path = join(reports, String(index), "new");
        mkdirSync(path, { recursive: true });
        writeFileSync(join(path, "benchmark.json"), JSON.stringify({ group_id: "end_to_end", function_id: name }));
        writeFileSync(join(path, "estimates.json"), JSON.stringify({
            median: { point_estimate: value },
            std_dev: { point_estimate: 12.375 },
        }));
    }
    const result = spawnSync(process.execPath, [script, reports, data], {
        encoding: "utf8",
        env: {
            ...process.env,
            GITHUB_EVENT_PATH: event,
            GITHUB_SHA: sha,
            GITHUB_RUN_ID: "42",
            GITHUB_STEP_SUMMARY: summary,
        },
    });
    const output = readFileSync(data, "utf8");
    if (result.status !== 0) {
        assert.equal(output, source, "a rejected run must not change history");
        return result;
    }
    assert.ok(output.startsWith(prefix));
    const runs = JSON.parse(output.slice(prefix.length)).entries.end_to_end;
    assert.deepEqual(runs.slice(0, -1), history);
    return { ...result, run: runs.at(-1), summary: readFileSync(summary, "utf8") };
}

test("the first Criterion run starts a new baseline for both protocols", t => {
    const result = record(t, [previous], [[h1, 350.25], [h2, 460]]);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.run.tool, "criterion");
    assert.equal(result.run.http2TcpNoDelay, true);
    assert.equal(result.run.runId, "42");
    assert.ok(result.run.runner.cpu);
    assert.deepEqual(result.run.benches[0], { name: h1, value: 350.25, range: "± 12.38", unit: "ns/iter" });
    assert.match(result.summary, /New Criterion baseline/);
    assert.equal(result.summary.match(/\| — \| — \|/g).length, 2);
});

test("large changes are informational and reruns compare against a different commit", t => {
    const baseline = { ...previous, tool: "criterion", http2TcpNoDelay: true, runner: { cpu: "other CPU" } };
    const rerun = { ...baseline, commit, benches: [{ name: h1, value: 240 }, { name: h2, value: 275 }] };
    const result = record(t, [baseline, rerun], [[h1, 241], [h2, 300]]);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.summary, /different CPU/);
    assert.match(result.summary, /http1_.*100\.00 \| \*\*2\.41×\*\*/);
    assert.match(result.summary, /http2_.*150\.00 \| 2\.00×/);
});

test("reject incomplete, invalid or duplicate measurements", t => {
    for (const results of [[], [[h1, 10]], [[h1, 10], [h2, 0]], [[h1, 10], [h1, 11], [h2, 12]]]) {
        const result = record(t, [previous], results);
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /Incomplete|Invalid or duplicate/);
    }
});

test("reject a push event for another commit", t => {
    const result = record(t, [previous], [[h1, 10], [h2, 20]], previous.commit.id);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /does not match/);
});
