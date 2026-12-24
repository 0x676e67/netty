"use strict";

const byId = id => document.getElementById(id);
const repo = "https://github.com/0x676e67/netty";
const data = window.BENCHMARK_DATA;
const series = new Map();
const cursor = byId("cursor");
const filter = byId("filter");
const pageSize = 10;
let current;
let visible;
let page = 0;
let limit = 30;

const workloads = {
    empty: ["empty", "Empty request", "GET", "with an empty response"],
    req_10b: ["upload-10b", "Upload 10 B", "POST", "with a 10 B body"],
    req_100kb: ["upload-100k", "Upload 100 KiB", "POST", "with a 100 KiB body"],
    both_100kb: ["both-100k", "100 KiB each way", "POST", "with a 100 KiB request and response"],
    both_10mb: ["both-10m", "10 MiB each way", "POST", "with a 10 MiB request and response"],
    req_10mb: ["upload-10m", "Upload 10 MiB", "POST", "with a 10 MiB body"],
    res_1mb: ["download-1m", "Download 1 MiB", "GET", "with a 1 MiB response"],
    res_10mb: ["download-10m", "Download 10 MiB", "GET", "with a 10 MiB response"],
    req_10kb_100_chunks: ["chunks", "Default window", "POST", "with 100 chunks of 10 KiB and the default flow control window"],
    req_10kb_100_chunks_adaptive_window: ["adaptive", "Adaptive window", "POST", "with 100 chunks of 10 KiB and an adaptive flow control window"],
    req_10kb_100_chunks_max_window: ["max", "Maximum window", "POST", "with 100 chunks of 10 KiB and the maximum flow control window"],
};

function describe(id) {
    const [version, mode, count, ...parts] = id.split("_");
    const protocol = version.replace("http", "HTTP/");
    const parallel = mode === "parallel";
    const key = parts.join("_");
    const workload = workloads[key];
    const group = parallel ? `Parallel × ${count.slice(1)}` : "Sequential";
    if (!workload) {
        return { id, protocol, group, slug: id, label: id, description: id, order: Infinity, points: [] };
    }
    const [path, label, method, payload] = workload;
    const slug = version + (parallel ? "/parallel/" : "/") + path;
    const requests = parallel ? `${count.slice(1)} parallel ${method} requests, each` : `One ${method} request`;
    const order = Object.keys(workloads).indexOf(key);
    return { id, protocol, group, slug, label, description: `${requests} ${payload}.`, order, points: [] };
}

function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
}

function duration(ns) {
    if (ns >= 1e6) return (ns / 1e6).toFixed(2) + " ms";
    if (ns >= 1e3) return (ns / 1e3).toFixed(2) + " µs";
    return ns.toFixed(2) + " ns";
}

function dateTime(date) {
    return new Date(date).toISOString().slice(0, 16).replace("T", " ");
}

function commitLink(link, commit) {
    link.href = `${repo}/commit/${commit.id}`;
    link.textContent = commit.id.slice(0, 7);
    link.title = commit.message;
}

function buildCatalog() {
    for (const run of data.entries.end_to_end) {
        for (const bench of run.benches) {
            if (!series.has(bench.name)) series.set(bench.name, describe(bench.name));
            const item = series.get(bench.name);
            const last = item.points.at(-1);
            const point = { run, bench };
            const criterion = run.tool === "criterion" && last?.run.tool !== "criterion";
            const noDelay = item.protocol === "HTTP/2" && run.http2TcpNoDelay && !last?.run.http2TcpNoDelay;
            if (criterion || noDelay) {
                point.setup = [criterion && "Criterion", noDelay && "TCP_NODELAY"].filter(Boolean).join(" + ");
                item.baseline = point;
            } else {
                point.previous = last?.run.commit.id === run.commit.id ? last.previous : last?.bench.value;
            }
            item.points.push(point);
        }
    }
    const groups = new Map();
    for (const item of [...series.values()].sort((a, b) => a.order - b.order)) {
        const name = item.protocol + " " + item.group;
        if (!groups.has(name)) {
            const group = document.createElement("section");
            const title = element("h2", item.protocol);
            title.append(element("span", item.group));
            group.append(title);
            byId("cases").append(group);
            groups.set(name, group);
        }
        const link = element("a", item.label);
        link.href = "#" + item.slug;
        link.title = item.id;
        link.dataset.search = [item.id, name, item.label, item.description].join(" ").toLowerCase();
        link.append(element("span", duration(item.points.at(-1).bench.value)));
        link.addEventListener("click", () => {
            byId("browse").setAttribute("aria-expanded", "false");
            filter.value = "";
            filterCases();
            byId("content").focus({ preventScroll: true });
            window.scrollTo(0, 0);
        });
        groups.get(name).append(link);
        item.link = link;
    }
}

function selectCase() {
    const hash = location.hash.slice(1);
    current?.link.removeAttribute("aria-current");
    current = [...series.values()].find(item => item.slug === hash || item.id === hash)
        ?? series.get("http1_consecutive_x1_empty") ?? series.values().next().value;
    if (hash === current.id && hash !== current.slug) history.replaceState(null, "", "#" + current.slug);
    current.link.setAttribute("aria-current", "page");
    byId("protocol").textContent = current.protocol;
    byId("name").textContent = current.label;
    byId("permalink").href = "#" + current.slug;
    byId("identifier").textContent = current.id;
    byId("description").textContent = current.description;
    byId("setup").hidden = !current.baseline;
    byId("setup-note").hidden = !current.baseline;
    if (current.baseline) {
        const { setup, run } = current.baseline;
        byId("setup-name").textContent = setup;
        byId("nodelay-note").hidden = current.protocol !== "HTTP/2" || !run.http2TcpNoDelay;
        commitLink(byId("since"), run.commit);
    }
    document.title = `${current.protocol} · ${current.label} — netty benchmarks`;
    byId("ranges").lastElementChild.textContent = `All (${current.points.length})`;
    page = 0;
    renderRuns();
    selectRange();
}

function selectRange() {
    visible = limit ? current.points.slice(-limit) : current.points;
    cursor.max = visible.length - 1;
    cursor.value = cursor.max;
    cursor.disabled = visible.length === 1;
    draw();
}

function svg(tag, attrs) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    byId("chart").append(node);
    return node;
}

function draw() {
    const chart = byId("chart");
    const { width, height } = chart.getBoundingClientRect();
    if (!width) return;
    chart.replaceChildren();
    const values = visible.map(point => point.bench.value);
    const boundary = visible.indexOf(current.baseline);
    const sorted = values.slice(Math.max(0, boundary)).sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    const median = (sorted[middle] + sorted[sorted.length - 1 - middle]) / 2;
    byId("median-label").hidden = sorted.length < 2;
    byId("median").textContent = duration(median);

    const left = 64;
    const right = width - 12;
    const bottom = height - 32;
    const padding = boundary >= 0 ? 32 : 12;
    const max = Math.max(...values);
    const unit = max >= 1e6 ? 1e6 : max >= 1e3 ? 1e3 : 1;
    const scale = 10 ** Math.floor(Math.log10(max / 5));
    const step = [1, 2, 2.5, 5, 10].find(n => n * scale >= max / 5) * scale;
    const top = Math.ceil(max / step) * step;
    const x = i => values.length === 1 ? (left + right) / 2 : left + (right - left) * i / (values.length - 1);
    const y = value => bottom - (bottom - padding) * value / top;

    for (let i = 0; i <= Math.round(top / step); i++) {
        const yy = y(i * step);
        svg("line", { x1: left, x2: right, y1: yy, y2: yy, class: "grid" });
        const label = svg("text", { x: left - 10, y: yy + 4, "text-anchor": "end" });
        label.textContent = +(i * step / unit).toFixed(2) + (unit === 1e6 ? " ms" : unit === 1e3 ? " µs" : " ns");
    }
    const ticks = Math.min(values.length, Math.max(2, Math.floor((right - left) / 100) + 1));
    for (let i = 0; i < ticks; i++) {
        const index = ticks === 1 ? 0 : Math.round(i * (values.length - 1) / (ticks - 1));
        const anchor = i === ticks - 1 ? "end" : i === 0 ? "start" : "middle";
        svg("text", { x: x(index), y: height - 7, "text-anchor": anchor })
            .textContent = visible[index].run.commit.id.slice(0, 7);
    }

    // Comparisons and the trend line restart when the measurement setup changes.
    if (boundary >= 0) {
        const xx = x(boundary);
        svg("line", { x1: xx, x2: xx, y1: padding - 8, y2: bottom, class: "switch" });
        const label = svg("text", { y: 14, class: "switch-label" });
        label.textContent = current.baseline.setup;
        const labelWidth = label.getComputedTextLength();
        label.setAttribute("x", Math.max(4, Math.min(xx - labelWidth / 2, right - labelWidth)));
    }
    if (sorted.length > 1) {
        svg("line", { x1: x(Math.max(0, boundary)), x2: right, y1: y(median), y2: y(median), class: "baseline" });
    }
    const path = values.map((value, i) => `${x(i)},${y(value)}`);
    function trace(start, end) {
        const points = path.slice(start, end).join(" ");
        svg("polygon", { points: `${x(start)},${bottom} ${points} ${x(end - 1)},${bottom}`, class: "area" });
        svg("polyline", { points, class: "trace" });
    }
    if (boundary > 0) trace(0, boundary);
    trace(Math.max(0, boundary), values.length);
    if ((right - left) / values.length > 12) {
        values.forEach((value, i) => svg("circle", { cx: x(i), cy: y(value), r: 3, class: "sample" }));
    } else if (boundary >= 0) {
        svg("circle", { cx: x(boundary), cy: y(values[boundary]), r: 3, class: "sample" });
    }
    const guide = svg("line", { y1: padding, y2: bottom, class: "guide" });
    const dot = svg("circle", { r: 5, class: "point" });
    cursor.style.left = left + "px";
    cursor.style.width = right - left + "px";

    function inspect(index) {
        const { run, bench } = visible[index];
        const time = duration(bench.value);
        guide.style.display = index === boundary ? "none" : "";
        guide.setAttribute("x1", x(index));
        guide.setAttribute("x2", x(index));
        dot.setAttribute("cx", x(index));
        dot.setAttribute("cy", y(bench.value));
        byId("duration").textContent = time;
        commitLink(byId("revision"), run.commit);
        byId("subject").textContent = run.commit.message.split("\n")[0];
        byId("date").textContent = dateTime(run.date) + " UTC";
        cursor.setAttribute("aria-valuetext", `${time}, ${run.commit.id.slice(0, 7)}, ${dateTime(run.date)} UTC`);
    }
    cursor.oninput = () => inspect(cursor.valueAsNumber);
    cursor.onpointermove = event => {
        if (event.pointerType === "mouse" && !event.buttons) {
            const index = Math.round(event.offsetX / (right - left) * (values.length - 1));
            inspect(Math.max(0, Math.min(values.length - 1, index)));
        }
    };
    cursor.onpointerleave = cursor.oninput;
    inspect(cursor.valueAsNumber);
}

function renderRuns() {
    const points = current.points;
    const end = points.length - page * pageSize;
    const start = Math.max(0, end - pageSize);
    const table = byId("runs");
    table.replaceChildren();
    for (const point of points.slice(start, end).reverse()) {
        const { run, bench, previous } = point;
        const row = table.insertRow();
        const commit = row.insertCell();
        const link = document.createElement("a");
        commitLink(link, run.commit);
        const subject = element("span", run.commit.message.split("\n")[0], "subject");
        subject.title = run.commit.message;
        commit.append(link, subject);

        const date = row.insertCell();
        date.textContent = dateTime(run.date);
        if (run.runner) {
            const { cpu, cores, image, imageVersion, kernel, rustc } = run.runner;
            const info = document.createElement("details");
            info.append(element("summary", "Runner"));
            info.append(element("div", [cpu, `${cores} logical CPUs`, image, imageVersion, kernel, rustc].filter(Boolean).join(" · ")));
            const workflow = element("a", "View run");
            workflow.href = `${repo}/actions/runs/${run.runId}`;
            info.append(workflow);
            commit.append(info);
        }
        const time = row.insertCell();
        time.textContent = duration(bench.value);
        time.title = bench.value + " " + bench.unit;
        const spread = row.insertCell();
        // In the earliest results the ± prefix was decoded with the wrong encoding.
        const range = Number(bench.range?.split(" ").at(-1));
        spread.textContent = Number.isFinite(range) ? duration(range) : "—";
        spread.title = run.tool === "criterion" ? "Standard deviation" : "Maximum minus minimum";
        const change = row.insertCell();
        if (point === current.baseline) {
            change.textContent = "Baseline";
            change.title = "First run with " + point.setup;
        } else if (previous) {
            const percent = (bench.value / previous - 1) * 100;
            change.textContent = (percent > 0 ? "+" : "") + percent.toFixed(1) + "%";
            if (percent > 100) change.className = "increase";
        } else {
            change.textContent = "—";
        }
    }
    byId("newer").disabled = page === 0;
    byId("older").disabled = start === 0;
    byId("count").textContent = `${points.length - end + 1}–${points.length - start} of ${points.length} runs`;
}

function filterCases() {
    const terms = filter.value.toLowerCase().trim().split(/\s+/);
    for (const { link } of series.values()) {
        link.hidden = !terms.every(term => link.dataset.search.includes(term));
    }
    for (const group of byId("cases").children) group.hidden = !group.querySelector("a:not([hidden])");
    byId("no-match").hidden = !!byId("cases").querySelector("a:not([hidden])");
}

filter.oninput = filterCases;

filter.onkeydown = event => {
    if (event.key === "Enter") byId("cases").querySelector("a:not([hidden])")?.click();
    if (event.key === "Escape" && filter.value) {
        event.preventDefault();
        event.stopPropagation();
        filter.value = "";
        filterCases();
    }
};

const browse = byId("browse");
browse.onclick = () => {
    const open = browse.getAttribute("aria-expanded") === "true";
    browse.setAttribute("aria-expanded", String(!open));
};

document.addEventListener("keydown", event => {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && event.target !== filter) {
        event.preventDefault();
        browse.setAttribute("aria-expanded", "true");
        filter.focus();
    }
    if (event.key === "Escape" && browse.offsetWidth &&
        browse.getAttribute("aria-expanded") === "true" && !filter.value) {
        browse.setAttribute("aria-expanded", "false");
        browse.focus();
    }
});

for (const button of byId("ranges").children) {
    button.onclick = () => {
        for (const option of byId("ranges").children) option.setAttribute("aria-pressed", option === button);
        limit = Number(button.value);
        selectRange();
    };
}

byId("newer").onclick = () => { page--; renderRuns(); };
byId("older").onclick = () => { page++; renderRuns(); };
byId("download").onclick = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const link = element("a", "Download");
    link.href = url;
    link.download = "netty-benchmarks.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};

document.querySelector(".skip").onclick = event => {
    event.preventDefault();
    byId("content").focus();
};

const theme = byId("theme");
function setTheme(dark) {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    theme.setAttribute("aria-pressed", dark);
}
const preference = matchMedia("(prefers-color-scheme: dark)");
setTheme(preference.matches);
preference.onchange = event => setTheme(event.matches);
theme.onclick = () => setTheme(document.documentElement.dataset.theme !== "dark");

const statusText = byId("status");
if (!Array.isArray(data?.entries?.end_to_end)) {
    statusText.textContent = "Could not load the benchmark history. Reload the page or check the ";
    const workflow = element("a", "latest workflow run");
    workflow.href = repo + "/actions/workflows/bench.yml";
    statusText.append(workflow, ".");
} else {
    buildCatalog();
    if (!series.size) {
        statusText.textContent = "No results yet. The first completed benchmark will appear here.";
    } else {
        statusText.hidden = true;
        byId("results").hidden = false;
        byId("updated").textContent = "Updated " + dateTime(data.lastUpdate) + " UTC";
        selectCase();
        window.addEventListener("hashchange", selectCase);
        new ResizeObserver(draw).observe(byId("plot"));
    }
}
