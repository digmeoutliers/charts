---
title: How the 2026 forecast did
toc: false
head: |
  <link rel="icon" href="favicon.png" type="image/png" sizes="32x32">
  <script src="https://cdn.jsdelivr.net/npm/iframe-resizer@5.5.9/js/iframeResizer.contentWindow.min.js">
  </script>
  <script>if (window.self !== window.top) { document.documentElement.classList.add("embedded"); }</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
  <style>html:root { --sans-serif: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; } .embedded { --serif: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; } html.embedded body { font-size: 17px; line-height: 1.6; color: var(--dmo-fg); } .embedded main { margin-top: 0 !important; margin-bottom: 0 !important; min-height: 0 !important; } html.embedded main > p { letter-spacing: -0.01em; } .embedded main > p { margin: 28px 0; } .embedded main > h2 { margin-top: 56px; } .embedded main > h3 { margin-top: 44px; } .embedded .standalone-only + p { margin-top: 0; } .embedded #observablehq-footer { display: none; } p, table, figure, figcaption, h1, h2, h3, h4, h5, h6, .katex-display { max-width: 920px; } .embedded #observablehq-center { margin: 0 !important; } .embedded main > h1, .embedded .standalone-only { display: none; } .dmo-tiles { display: grid; grid-template-columns: 1fr; gap: 1.25rem; } .dmo-tile { padding: 0 0.25rem; } .dmo-tile + .dmo-tile { border-top: 1px solid #33322f; padding-top: 1.25rem; } @media (min-width: 760px) { .dmo-tiles { grid-template-columns: repeat(3, 1fr); gap: 0; } .dmo-tile { padding: 0 1.5rem; } .dmo-tile + .dmo-tile { border-top: 0; padding-top: 0; border-left: 1px solid #33322f; } } html.embedded { --dmo-fg: #15171a; --dmo-bg-solid: #ffffff; --theme-foreground: var(--dmo-fg); --theme-background: var(--dmo-bg-solid); --theme-foreground-muted: color-mix(in srgb, var(--dmo-fg) 68%, var(--dmo-bg-solid)); --theme-foreground-faint: color-mix(in srgb, var(--dmo-fg) 38%, var(--dmo-bg-solid)); --theme-foreground-fainter: color-mix(in srgb, var(--dmo-fg) 18%, var(--dmo-bg-solid)); --theme-foreground-faintest: color-mix(in srgb, var(--dmo-fg) 8%, var(--dmo-bg-solid)); } @media (prefers-color-scheme: dark) { html.embedded { --dmo-fg: #dcdcd6; --dmo-bg-solid: #15171a; } } html.embedded, html.embedded body { background: var(--dmo-bg-solid); }  .phone-note { display: none; font-size: 14px; line-height: 1.5; color: var(--theme-foreground-muted); margin: 0 0 1.25rem; padding: 0.6rem 0.9rem; border-left: 3px solid #9c57f3; } .embedded main > p.phone-note { margin: 0 0 24px; } @media (max-width: 640px) { .phone-note { display: block; } } </style>
  <script>
  (function () {
    var d = document.documentElement, embedded = window.self !== window.top;
    // match the blog page this chart sits in (its light or dark colors) once it tells us what they are
    function ok(v) { return typeof v === "string" && /^rgba?\([0-9., %\/]+\)$/.test(v); }
    window.addEventListener("message", function (e) {
      var t = e.data && e.data.dmoTheme;
      if (!t || e.source !== window.parent) return;
      if (ok(t.fg)) d.style.setProperty("--dmo-fg", t.fg);
      if (ok(t.bg)) d.style.setProperty("--dmo-bg-solid", t.bg);
    });
    if (embedded) { try { window.parent.postMessage({dmoHello: 1}, "*"); } catch (e) {} }
    // links to other sites open in a new tab; links to the blog itself replace the whole page
    function fixLinks() {
      document.querySelectorAll("a[href]").forEach(function (a) {
        try {
          var u = new URL(a.href, location.href);
          if (u.protocol.indexOf("http") !== 0) return;
          if (/(^|\.)digmeoutliers\.com$/.test(u.hostname)) { a.target = "_top"; }
          else if (u.hostname !== location.hostname) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
        } catch (e) {}
      });
    }
    // inside the blog post: no extra space above the first block or under the last one, so the text around the embed sits one normal paragraph gap away
    var trimmed, trimmedTop;
    function trimTail() {
      if (window.self === window.top) return;
      var kids = document.querySelectorAll("main > *"), i;
      for (i = kids.length - 1; i >= 0; i--) {
        if (kids[i].offsetHeight > 0) {
          if (trimmed && trimmed !== kids[i]) trimmed.style.marginBottom = "";
          kids[i].style.marginBottom = "0"; trimmed = kids[i];
          break;
        }
      }
      for (i = 0; i < kids.length; i++) {
        if (kids[i].offsetHeight > 0) {
          if (trimmedTop && trimmedTop !== kids[i]) trimmedTop.style.marginTop = "";
          kids[i].style.marginTop = "0"; trimmedTop = kids[i];
          break;
        }
      }
    }
    var timer;
    function later() { clearTimeout(timer); timer = setTimeout(function () { fixLinks(); trimTail(); }, 100); }
    document.addEventListener("DOMContentLoaded", function () {
      fixLinks(); trimTail();
      new MutationObserver(later).observe(document.body, {childList: true, subtree: true});
    });
  })();
  </script>
  <script>
  // ?chart=<id>: show only that chart, scaled up (used by the Expand pop-up)
  (function () {
    var only = new URLSearchParams(location.search).get("chart");
    if (!only || !/^[a-z0-9-]+$/.test(only)) return;
    var d = document.documentElement;
    d.setAttribute("data-only", only);
    var keepSwitch = false;
    var st = document.createElement("style");
    st.textContent = 'html[data-only] { --dmo-fg: #dcdcd6 !important; --dmo-bg-solid: #1a1a19 !important; }'
      + ' html[data-only], html[data-only] body { background: #1a1a19 !important; }'
      + ' html[data-only] main > *:not([data-chart="' + only + '"])' + (keepSwitch ? ':not(:has(.dmo-ctl))' : '') + ' { display: none !important; }'
      + ' html[data-only] main { max-width: none !important; margin: 0 !important; padding: 14px 18px !important; }'
      + ' html[data-only] #observablehq-center, html[data-only] #observablehq-main { margin: 0 !important; padding: 0 !important; }'
      + ' html[data-only] .card { max-width: none !important; margin: 0 !important; padding: 1rem !important; border: 0 !important; }'
      + ' html[data-only] main svg { width: 100% !important; height: auto !important; }'
      + ' html[data-only] .dmo-expand, html[data-only] #observablehq-footer, html[data-only] .phone-note { display: none !important; }'
      + ' html[data-only] .dmo-seg { margin: 0 0 0.5rem !important; }';
    document.head.appendChild(st);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { try { window.parent.postMessage({dmoCollapse: 1}, "*"); } catch (err) {} } });
  })();
  </script>
  <script>
  // ?part=<name>: show only that section (the post embeds the sections one at a time)
  (function () {
    var p = new URLSearchParams(location.search).get("part");
    if (!p || !/^[a-z]+$/.test(p)) return;
    var s = document.createElement("style");
    s.textContent = 'html main > *:not([data-part="' + p + '"]) { display: none !important; }';
    document.head.appendChild(s);
  })();
  </script>
---

# How the 2026 forecast did

<p class="standalone-only">The charts for <a href="https://digmeoutliers.com/predicting-kexps-2026-list/">Predicting KEXP's 2026 list</a>, scored against the list KEXP revealed on December 18, 2026. The forecast is the one published on December 15, unchanged.</p>

```js
import {makeTooltip} from "./components/tooltip.js";
import {addExpandButtons} from "./components/expand.js";
```

```js
const albums = await FileAttachment("data/scorecard_2026_albums.csv").csv({typed: false});
const tiers = await FileAttachment("data/scorecard_2026_tiers.csv").csv({typed: true});
```

```js
// ---- Palette: purple is what happened; silver is what I said would happen. ----
const PURPLE = "#9c57f3", SILVER = "#b8b6ae";
const FG = "#f0efec", MID = "#c9c8c3", MUTED = "#898781", GRID = "#2c2c2a", SURFACE = "#1a1a19", MISS = "#44443f";
const SVG_STYLE = "max-width:100%;height:auto;display:block;font-family:var(--sans-serif);";
const tip = makeTooltip({minWidth: 150, maxWidth: 300});
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const RULE = new Map([["Near-lock", "80% or more"], ["Likely", "50 to 80%"], ["Toss-up", "20 to 50%"], ["Long shot", "5 to 20%"], ["Remote", "under 5%"]]);
const pct = (v) => v > 0 && v < 0.0095 ? `${(v * 100).toFixed(1)}%` : `${Math.round(v * 100)}%`;
const ordinal = (n) => `#${n}`;

function legend(items) {
  const el = document.createElement("div");
  el.style.cssText = "display:flex;gap:6px 14px;flex-wrap:wrap;margin:0 0 0.6rem;padding-right:80px;font-size:12px;color:#c9c8c3;font-family:var(--sans-serif);";
  items.forEach(([label, mark]) => {
    const s = document.createElement("span");
    s.style.cssText = "display:inline-flex;align-items:center;gap:6px;";
    s.innerHTML = `${mark}${label}`;
    el.append(s);
  });
  return el;
}
const MARK = {
  dot: `<span style="width:11px;height:11px;border-radius:50%;background:${PURPLE};display:inline-block"></span>`,
  range: `<span style="width:22px;height:10px;border-radius:5px;background:${SILVER};opacity:0.35;display:inline-block"></span>`,
  ring: `<span style="width:8px;height:8px;border-radius:50%;border:2px solid ${SILVER};display:inline-block"></span>`,
  hit: `<span style="width:3px;height:14px;background:${PURPLE};display:inline-block"></span>`,
  miss: `<span style="width:3px;height:8px;background:${MISS};display:inline-block"></span>`
};

function tiersChart(width) {
  const narrow = width < 560;
  const rowH = narrow ? 62 : 52, m = {l: narrow ? 8 : 190, r: narrow ? 56 : 76, t: 6, b: 28};
  const h = m.t + m.b + rowH * tiers.length;
  const x = d3.scaleLinear([0, 40], [m.l, width - m.r]);
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE).attr("role", "img")
    .attr("aria-label", "How many albums from each tier made the 2026 list, against the number I expected and my range: " + tiers.map((t) => `${t.tier}, ${t.made} made it, expected about ${Math.round(t.expected)}, range ${t.range_lo} to ${t.range_hi}`).join("; ") + ".");
  [0, 10, 20, 30, 40].forEach((v) => {
    (narrow ? d3.range(tiers.length).map((i) => [m.t + i * rowH + 30, m.t + i * rowH + 58]) : [[m.t, h - m.b]])
      .forEach(([y1, y2]) => svg.append("line").attr("x1", x(v)).attr("x2", x(v)).attr("y1", y1).attr("y2", y2).attr("stroke", v === 0 ? "#4a4a46" : GRID));
    svg.append("text").attr("x", x(v)).attr("y", h - 10).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text(v);
  });
  tiers.forEach((t, i) => {
    const top = m.t + i * rowH, y = top + (narrow ? 44 : rowH / 2);
    const inside = t.made >= t.range_lo && t.made <= t.range_hi;
    const name = svg.append("text").attr("x", 8).attr("y", narrow ? top + 18 : y - 4).attr("fill", FG).attr("font-size", 14).attr("font-weight", 600).text(t.tier);
    if (narrow) name.append("tspan").attr("fill", MUTED).attr("font-weight", 400).attr("font-size", 12).text(`  ${RULE.get(t.tier)}, ${t.albums} albums`);
    else svg.append("text").attr("x", 8).attr("y", y + 13).attr("fill", MUTED).attr("font-size", 12).text(`${RULE.get(t.tier)} · ${t.albums} albums`);
    svg.append("rect").attr("x", x(t.range_lo)).attr("width", x(t.range_hi) - x(t.range_lo)).attr("y", y - 8).attr("height", 16).attr("rx", 8).attr("fill", SILVER).attr("opacity", 0.35);
    svg.append("circle").attr("cx", x(t.expected)).attr("cy", y).attr("r", 7).attr("fill", "none").attr("stroke", SILVER).attr("stroke-width", 2);
    svg.append("circle").attr("cx", x(t.made)).attr("cy", y).attr("r", 6).attr("fill", PURPLE).attr("stroke", SURFACE).attr("stroke-width", 2);
    svg.append("text").attr("x", x(Math.max(t.made, t.range_hi)) + 12).attr("y", y).attr("dominant-baseline", "middle").attr("fill", FG).attr("font-size", 13).attr("font-weight", 600).text(`${t.made}${inside ? "" : " (over)"}`);
    svg.append("rect").attr("x", 0).attr("width", width).attr("y", top).attr("height", rowH).attr("fill", "transparent")
      .on("pointerenter pointermove", (event) => tip.show(event, `<b>${t.tier}</b> (${RULE.get(t.tier)})<br><b>${t.made}</b> of ${t.albums} made the list<br>Their chances added up to <b>${(+t.expected).toFixed(1)}</b><br>My range: <b>${t.range_lo} to ${t.range_hi}</b> (${inside ? "the real count was inside it" : "the real count was outside it"})`))
      .on("pointerleave", (event) => tip.hide(event));
  });
  const wrap = document.createElement("div");
  wrap.append(legend([["Made the list", MARK.dot], ["Albums I expected", MARK.ring], ["My range, nine times in ten", MARK.range]]), svg.node());
  return wrap;
}

const BANDS = [[1, 100, "Ranks 1 to 100"], [101, 200, "101 to 200"], [201, 400, "201 to 400"], [401, 973, "401 to 973"]];
function stripChart(width) {
  const narrow = width < 560;
  const m = {l: 8, r: 8, t: 30, b: 30}, th = 56, h = m.t + th + m.b;
  const n = albums.length;
  const x = d3.scaleLinear([0, n - 1], [m.l, width - m.r]);
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE).attr("role", "img")
    .attr("aria-label", "All 973 albums in order of my forecast chance, from highest to lowest, with the 100 that made the list marked. " + BANDS.map(([a, b, l]) => `${l}: ${albums.slice(a - 1, b).filter((r) => +r.place > 0).length} made it`).join("; ") + ".");
  const base = m.t + th;
  albums.forEach((r, i) => {
    const made = +r.place > 0;
    svg.append("rect").attr("x", x(i) - (made ? 0.9 : 0.5)).attr("width", made ? 1.8 : 1).attr("y", made ? base - 44 : base - 14).attr("height", made ? 44 : 14).attr("fill", made ? PURPLE : MISS);
  });
  svg.append("line").attr("x1", x(99.5)).attr("x2", x(99.5)).attr("y1", m.t - 18).attr("y2", base).attr("stroke", SILVER).attr("stroke-dasharray", "3 3");
  svg.append("text").attr("x", x(99.5) + 6).attr("y", m.t - 8).attr("fill", MID).attr("font-size", 12).text("My top 100 ends here");
  svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", base + 0.5).attr("y2", base + 0.5).attr("stroke", "#4a4a46");
  (narrow ? [1, 100, 400, 973] : [1, 100, 200, 400, 600, 800, 973]).forEach((v) => {
    const anchor = v === 1 ? "start" : v === 973 ? "end" : "middle";
    svg.append("text").attr("x", x(v - 1)).attr("y", base + 18).attr("text-anchor", anchor).attr("fill", MUTED).attr("font-size", 12).text(v);
  });
  const mark = svg.append("line").attr("y1", m.t - 4).attr("y2", base).attr("stroke", FG).attr("stroke-width", 1).attr("opacity", 0);
  svg.append("rect").attr("x", 0).attr("width", width).attr("y", 0).attr("height", h).attr("fill", "transparent")
    .on("pointerenter pointermove", (event) => {
      const px = d3.pointer(event, svg.node())[0];
      let i = Math.max(0, Math.min(n - 1, Math.round(x.invert(px))));
      const reach = Math.max(1, Math.ceil(2 / Math.max(0.01, x(1) - x(0))));
      for (let k = 0; k <= reach; k++) { // prefer an album that made the list when one is within a couple of pixels
        const j = [i - k, i + k].find((v) => v >= 0 && v < n && +albums[v].place > 0);
        if (j !== undefined) { i = j; break; }
      }
      const r = albums[i];
      mark.attr("x1", x(i)).attr("x2", x(i)).attr("opacity", 0.7);
      tip.show(event, `<b>${esc(r.artist)}</b><br>${esc(r.album)}<br>Forecast rank <b>${i + 1}</b> of ${n}, chance <b>${pct(+r.chance)}</b><br>${+r.place > 0 ? `Made the list at <b>${ordinal(r.place)}</b>` : "Did not make the list"}`);
    })
    .on("pointerleave", (event) => { mark.attr("opacity", 0); tip.hide(event); });
  const stats = document.createElement("div");
  stats.style.cssText = "display:flex;flex-wrap:wrap;gap:8px 22px;margin:0.7rem 0 0;font-size:13px;color:#c9c8c3;font-family:var(--sans-serif);";
  BANDS.forEach(([a, b, label]) => {
    const rows = albums.slice(a - 1, b), made = rows.filter((r) => +r.place > 0).length, exp = d3.sum(rows, (r) => +r.chance);
    const s = document.createElement("div");
    s.innerHTML = `<span style="color:#898781;">${label}</span><br><b style="color:#f0efec;">${made}</b> made it, ${exp.toFixed(0)} expected`;
    stats.append(s);
  });
  const wrap = document.createElement("div");
  wrap.append(legend([["Made the list", MARK.hit], ["Did not", MARK.miss]]), svg.node(), stats);
  return wrap;
}
```

<h2>Forecast against result</h2>

<div class="card" data-chart="tiers" data-part="tiers" style="background:#1a1a19;padding:1.5rem 1.25rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
resize((width) => tiersChart(width))
```

</div>

<p data-part="tiers" style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">The ring is what each tier's chances added up to, the band is the range I gave (nine times in ten), and the purple dot is how many albums from the tier made KEXP's list. Four of the five landed inside their bands. The Long shot tier did not.</p>

<h2>Where the 100 came from</h2>

<div class="card" data-chart="strip" data-part="strip" style="background:#1a1a19;padding:1.5rem 1.25rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
resize((width) => stripChart(width))
```

</div>

<p data-part="strip" style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">All 973 albums on the ballot, left to right from my highest chance to my lowest. Each tall purple line is an album that made the list; hover to see which. Most of the list sits at the left, as it should. The surprises were mostly in the stretch just after my top 100, not out at the far right.</p>

<h2>Every album on the ballot, with the result</h2>

```js
function albumTable() {
  const root = document.createElement("div");
  root.style.cssText = "font-family:var(--sans-serif);color:#f0efec;";
  const state = {tier: "made", query: "", sort: "place", dir: 1};
  const PILLS = [["made", "Made the list (100)"], ["top", "Near-lock + Likely"], ...[...RULE.keys()].map((t) => [t, t]), ["all", "All 973"]];
  const COLS = [["artist", "Artist and album", "left"], ["chance", "Chance", "right"], ["place", "Place", "right"], ["plays", "Plays", "right"], ["dj", "DJs", "right"]];
  const data = albums.map((r, i) => ({...r, i, chance: +r.chance, plays: +r.plays, dj: +r.dj, place: +r.place || 9999, key: `${r.artist} ${r.album}`.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()}));

  const search = document.createElement("input");
  search.type = "search"; search.placeholder = "Search artist or album"; search.setAttribute("aria-label", "Search artist or album");
  search.style.cssText = "width:100%;max-width:340px;box-sizing:border-box;font-size:16px;font-family:var(--sans-serif);color:#f0efec;background:#232321;border:1px solid #383835;border-radius:8px;padding:8px 12px;margin:0 0 0.7rem;";
  const pills = document.createElement("div");
  pills.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:0 0 0.7rem;";
  const buttons = PILLS.map(([value, label]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = label;
    b.onclick = () => { state.tier = value; state.query = ""; search.value = ""; if (value === "made") { state.sort = "place"; state.dir = 1; } else if (state.sort === "place") { state.sort = "chance"; state.dir = -1; } draw(); };
    pills.append(b);
    return [b, value];
  });
  const count = document.createElement("div");
  count.setAttribute("aria-live", "polite");
  count.style.cssText = "font-size:13px;color:#898781;margin:0 0 0.5rem;";
  const box = document.createElement("div");
  box.setAttribute("data-iframe-ignore", ""); // the post sizes the frame to the box, never to the rows scrolled out of sight inside it
  box.style.cssText = "max-height:520px;overflow:auto;color-scheme:dark;border-top:1px solid #383835;border-bottom:1px solid #383835;";
  const table = document.createElement("table");
  table.style.cssText = "width:100%;max-width:none;border-collapse:collapse;margin:0;font-size:14px;line-height:1.35;font-family:var(--sans-serif);";
  const thead = document.createElement("thead"), tbody = document.createElement("tbody"), hr = document.createElement("tr");
  const heads = COLS.map(([key, label, align]) => {
    const th = document.createElement("th");
    th.style.cssText = `position:sticky;top:0;background:#1a1a19;text-align:${align};padding:8px 4px;border-bottom:1px solid #383835;white-space:nowrap;vertical-align:bottom;`;
    const b = document.createElement("button");
    b.type = "button";
    b.style.cssText = "border:0;background:transparent;color:#c9c8c3;font:600 12px var(--sans-serif);cursor:pointer;padding:0;";
    b.onclick = () => { state.dir = state.sort === key ? -state.dir : (key === "artist" || key === "place") ? 1 : -1; state.sort = key; draw(); };
    th.append(b); hr.append(th);
    return [th, b, key, label];
  });
  thead.append(hr); table.append(thead, tbody); box.append(table);

  function draw() {
    const q = state.query.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
    const pick = (r) => state.tier === "all" || (state.tier === "made" ? r.place < 9999 : state.tier === "top" ? r.tier === "Near-lock" || r.tier === "Likely" : r.tier === state.tier);
    let rows = data.filter((r) => q ? r.key.includes(q) : pick(r));
    rows.sort((a, b) => state.dir * (state.sort === "artist" ? a.artist.localeCompare(b.artist) : a[state.sort] - b[state.sort]) || a.i - b.i);
    buttons.forEach(([b, v]) => {
      const on = !q && v === state.tier;
      b.setAttribute("aria-pressed", on);
      b.style.cssText = `font-size:13px;font-family:var(--sans-serif);border-radius:999px;padding:5px 10px;cursor:pointer;border:1px solid ${on ? FG : "#383835"};background:${on ? FG : "#232321"};color:${on ? SURFACE : MID};font-weight:${on ? 600 : 400};`;
    });
    heads.forEach(([th, b, key, label]) => {
      const on = key === state.sort;
      b.textContent = label + (on ? (state.dir > 0 ? " ▲" : " ▼") : "");
      th.setAttribute("aria-sort", on ? (state.dir > 0 ? "ascending" : "descending") : "none");
    });
    count.textContent = q ? `${rows.length} of all 973 match your search` : `Showing ${rows.length} of 973`;
    tbody.innerHTML = rows.map((r) => {
      const shown = r.chance >= 0.99 ? "99%" : r.chance < 0.01 ? "&lt;1%" : `${Math.round(r.chance * 100)}%`;
      const made = r.place < 9999;
      return `<tr style="border-bottom:1px solid #2c2c2a;"><td style="padding:7px 4px;"><span style="font-weight:600;color:#f0efec;">${esc(r.artist)}</span><br><span style="color:#c9c8c3;">${esc(r.album)}</span></td>`
        + `<td style="padding:7px 4px;text-align:right;white-space:nowrap;"><span style="font-weight:600;color:#f0efec;font-variant-numeric:tabular-nums;">${shown}</span>`
        + `<div style="width:48px;height:4px;border-radius:2px;background:#2c2c2a;margin:3px 0 2px auto;"><div style="width:${Math.max(2, r.chance * 100)}%;height:4px;border-radius:2px;background:#9c57f3;"></div></div>`
        + `<span style="font-size:11px;color:#898781;">${r.tier}</span></td>`
        + `<td style="padding:7px 4px;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;color:${made ? "#c8a4fa" : "#898781"};font-weight:${made ? 700 : 400};">${made ? "#" + r.place : "not on list"}</td>`
        + `<td style="padding:7px 4px;text-align:right;color:#c9c8c3;font-variant-numeric:tabular-nums;">${r.plays}</td>`
        + `<td style="padding:7px 4px;text-align:right;color:#c9c8c3;font-variant-numeric:tabular-nums;">${r.dj || ""}</td></tr>`;
    }).join("") || `<tr><td colspan="5" style="padding:14px 6px;color:#898781;">No album on the ballot matches that.</td></tr>`;
  }
  search.addEventListener("input", () => { state.query = search.value; box.scrollTop = 0; draw(); });
  buttons.forEach(([b]) => b.addEventListener("click", () => { box.scrollTop = 0; }));
  root.append(search, pills, count, box);
  draw();
  return root;
}
```

<div class="card" data-part="albums" style="background:#1a1a19;padding:1.25rem 0.75rem 1rem;max-width:900px;margin:0 auto;">

```js
albumTable()
```

</div>

<p data-part="albums" style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">Chance is my forecast of making KEXP's 100, as published on December 15. Place is where the album finished on the list KEXP revealed on December 18. Plays are KEXP airplay of the album through November 15, the day before the ballot opened. DJs is how many of the 22 DJ year-end lists I count include the album.</p>

```js
addExpandButtons((id) => undefined);
```
