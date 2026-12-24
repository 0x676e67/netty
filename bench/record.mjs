// Append libtest's JSON events to the history already served at dev/bench/data.js.
import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism, cpus, release } from "node:os";

function measurements(output) {
    const events = output.trim().split("\n").map(line => JSON.parse(line));
    const results = events.filter(event => event.type === "bench");
    const summary = events.at(-1);
    if (
        summary.type !== "suite" || summary.event !== "ok" || summary.failed !== 0 ||
        summary.filtered_out !== 0 || !results.length || summary.measured !== results.length
    ) {
        throw new Error("Expected a complete, successful end_to_end benchmark run");
    }

    const names = new Set();
    return results.map(({ name, median, deviation }) => {
        if (
            !name || names.has(name) || !Number.isFinite(median) || median <= 0 ||
            !Number.isFinite(deviation) || deviation < 0
        ) {
            throw new Error(`Invalid or duplicate benchmark result for ${name}`);
        }
        names.add(name);
        return { name, value: median, range: `± ${deviation.toFixed(2)}`, unit: "ns/iter" };
    });
}

const [outputPath, dataPath] = process.argv.slice(2);
const { head_commit: commit } = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
if (commit?.id !== process.env.GITHUB_SHA) {
    throw new Error("The push event does not match the benchmark commit");
}
const benches = measurements(readFileSync(outputPath, "utf8"));
const prefix = "window.BENCHMARK_DATA = ";
const source = readFileSync(dataPath, "utf8");
if (!source.startsWith(prefix)) {
    throw new Error("Unrecognized benchmark history. Refusing to overwrite it.");
}

const data = JSON.parse(source.slice(prefix.length));
const history = data.entries.end_to_end;
const previous = history.findLast(run => run.commit.id !== commit.id);
const runner = {
    cpu: cpus()[0].model,
    cores: availableParallelism(),
    image: process.env.ImageOS,
    imageVersion: process.env.ImageVersion,
    kernel: release(),
    rustc: execFileSync("rustc", ["+nightly", "--version"], { encoding: "utf8" }).trim(),
};

data.lastUpdate = Date.now();
history.push({
    commit,
    date: data.lastUpdate,
    tool: "cargo",
    benches,
    http2TcpNoDelay: true,
    runner,
    runId: process.env.GITHUB_RUN_ID,
});
writeFileSync(dataPath, prefix + JSON.stringify(data, null, 2));

// Shared runners can produce very different timings for the same commit.
const site = "https://0x676e67.github.io/netty/";
const summary = [
    `### [End-to-end benchmarks](${site})`,
    "",
    `${runner.cpu} · ${runner.cores} logical CPUs · ${runner.rustc}`,
    "",
];
if (previous) {
    const baseline = `[${previous.commit.id.slice(0, 7)}](${data.repoUrl}/commit/${previous.commit.id})`;
    summary.push(
        `The baseline is ${baseline}, the last recorded run of a different commit.`,
        "Bold ratios exceed 2×. Confirm slowdowns on the same machine, as hosted runners vary.",
        "",
    );
    if (previous.runner && previous.runner.cpu !== runner.cpu) {
        summary.push(`The baseline used a different CPU (${previous.runner.cpu}).`, "");
    }
    if (!previous.http2TcpNoDelay) {
        summary.push("HTTP/2 starts a new baseline with TCP_NODELAY enabled at both ends.", "");
    }
}
summary.push("| Benchmark | ns/iter | Previous | Ratio |", "| --- | ---: | ---: | ---: |");
for (const { name, value } of benches) {
    const comparable = !name.startsWith("http2_") || previous?.http2TcpNoDelay;
    const prior = comparable ? previous?.benches.find(bench => bench.name === name)?.value : undefined;
    const link = `[\`${name}\`](${site}#${name})`;
    let change = "—";
    if (prior) {
        const ratio = value / prior;
        change = `${ratio.toFixed(2)}×`;
        if (ratio > 2) change = `**${change}**`;
    }
    summary.push(`| ${link} | ${value.toFixed(2)} | ${prior?.toFixed(2) ?? "—"} | ${change} |`);
}
appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join("\n") + "\n");
