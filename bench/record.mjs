// Append one complete Criterion run to the existing GitHub Pages history.
import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { availableParallelism, cpus, release } from "node:os";
import { join } from "node:path";

function readJson(path) {
    return JSON.parse(readFileSync(path, "utf8"));
}

function measurements(directory, lastRun) {
    const names = new Set();
    const benches = [];
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name === "report") continue;
        const dir = join(directory, entry.name, "new");
        // The function ID is the historical series name. Directory names can be truncated.
        const { group_id, function_id: name } = readJson(join(dir, "benchmark.json"));
        const estimates = readJson(join(dir, "estimates.json"));
        const value = estimates.median.point_estimate;
        const deviation = estimates.std_dev.point_estimate;
        if (
            group_id !== "end_to_end" || !name || names.has(name) ||
            !Number.isFinite(value) || value <= 0 || !Number.isFinite(deviation) || deviation < 0
        ) {
            throw new Error(`Invalid or duplicate Criterion result for ${name}`);
        }
        names.add(name);
        benches.push({ name, value, range: `± ${deviation.toFixed(2)}`, unit: "ns/iter" });
    }
    if (!benches.length || lastRun?.benches.some(bench => !names.has(bench.name))) {
        throw new Error("Incomplete end_to_end results. Check for missing or renamed benchmarks.");
    }
    return benches;
}

const [directory, dataPath] = process.argv.slice(2);
const { head_commit: commit } = readJson(process.env.GITHUB_EVENT_PATH);
if (!commit?.id || commit.id !== process.env.GITHUB_SHA) {
    throw new Error("The push event does not match the benchmark commit");
}

const prefix = "window.BENCHMARK_DATA = ";
const source = readFileSync(dataPath, "utf8");
if (!source.startsWith(prefix)) throw new Error("Unrecognized benchmark history");
const data = JSON.parse(source.slice(prefix.length));
const history = data.entries.end_to_end;
const benches = measurements(directory, history.at(-1));
const previous = history.findLast(run => run.commit.id !== commit.id);
const runner = {
    cpu: cpus()[0].model,
    cores: availableParallelism(),
    image: process.env.ImageOS,
    imageVersion: process.env.ImageVersion,
    kernel: release(),
    rustc: execFileSync("rustc", ["--version"], { encoding: "utf8" }).trim(),
};

data.lastUpdate = Date.now();
history.push({
    commit,
    date: data.lastUpdate,
    tool: "criterion",
    benches,
    http2TcpNoDelay: true,
    runner,
    runId: process.env.GITHUB_RUN_ID,
});
writeFileSync(dataPath, prefix + JSON.stringify(data, null, 2));

const site = "https://0x676e67.github.io/netty/";
const summary = [
    `### [End-to-end benchmarks](${site})`,
    "",
    `${runner.cpu} · ${runner.cores} logical CPUs · ${runner.rustc}`,
    "",
];
// A new harness changes sampling for every case. HTTP/2 also enables TCP_NODELAY.
const baseline = previous?.tool === "criterion" ? previous : undefined;
if (baseline) {
    const link = `[${baseline.commit.id.slice(0, 7)}](${data.repoUrl}/commit/${baseline.commit.id})`;
    summary.push(
        `Compared with ${link}, the last recorded run of a different commit.`,
        "Bold ratios exceed 2×. Confirm slowdowns on the same machine, as hosted runners vary.",
    );
    if (baseline.runner?.cpu && baseline.runner.cpu !== runner.cpu) {
        summary.push(`The baseline ran on a different CPU (${baseline.runner.cpu}).`);
    }
} else {
    summary.push("New Criterion baseline. HTTP/2 now uses TCP_NODELAY on both ends.");
}
summary.push("", "| Benchmark | Median (ns/iter) | Previous | Ratio |", "| --- | ---: | ---: | ---: |");
for (const { name, value } of benches) {
    const prior = baseline?.benches.find(bench => bench.name === name)?.value;
    let change = "—";
    if (prior) {
        const ratio = value / prior;
        change = `${ratio.toFixed(2)}×`;
        if (ratio > 2) change = `**${change}**`;
    }
    summary.push(`| [\`${name}\`](${site}#${name}) | ${value.toFixed(2)} | ${prior?.toFixed(2) ?? "—"} | ${change} |`);
}
appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join("\n") + "\n");
