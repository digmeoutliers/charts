---
title: 25 lists, the short version
toc: false
head: |
  <link rel="icon" href="favicon.png" type="image/png" sizes="32x32">
  <script src="https://cdn.jsdelivr.net/npm/iframe-resizer@5.5.9/js/iframeResizer.contentWindow.min.js">
  </script>
  <script>if (window.self !== window.top) { document.documentElement.classList.add("embedded"); }</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
  <style>.embedded { --serif: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; } html.embedded body { font-size: 17px; line-height: 1.6; color: var(--dmo-fg); } .embedded main { margin-top: 0 !important; margin-bottom: 0 !important; } html.embedded main > p { letter-spacing: -0.01em; } .embedded main > p { margin: 28px 0; } .embedded main > h2 { margin-top: 56px; } .embedded main > h3 { margin-top: 44px; } .embedded .standalone-only + p { margin-top: 0; } .embedded #observablehq-footer { display: none; } p, table, figure, figcaption, h1, h2, h3, h4, h5, h6, .katex-display { max-width: 920px; } .embedded #observablehq-center { margin: 0 !important; } .embedded main > h1, .embedded .standalone-only { display: none; } .dmo-tiles { display: grid; grid-template-columns: 1fr; gap: 1.25rem; } .dmo-tile { padding: 0 0.25rem; } .dmo-tile + .dmo-tile { border-top: 1px solid #33322f; padding-top: 1.25rem; } @media (min-width: 760px) { .dmo-tiles { grid-template-columns: repeat(3, 1fr); gap: 0; } .dmo-tile { padding: 0 1.5rem; } .dmo-tile + .dmo-tile { border-top: 0; padding-top: 0; border-left: 1px solid #33322f; } } html.embedded { --dmo-fg: #15171a; --dmo-bg-solid: #ffffff; --theme-foreground: var(--dmo-fg); --theme-background: var(--dmo-bg-solid); --theme-foreground-muted: color-mix(in srgb, var(--dmo-fg) 68%, var(--dmo-bg-solid)); --theme-foreground-faint: color-mix(in srgb, var(--dmo-fg) 38%, var(--dmo-bg-solid)); --theme-foreground-fainter: color-mix(in srgb, var(--dmo-fg) 18%, var(--dmo-bg-solid)); --theme-foreground-faintest: color-mix(in srgb, var(--dmo-fg) 8%, var(--dmo-bg-solid)); } @media (prefers-color-scheme: dark) { html.embedded { --dmo-fg: #dcdcd6; --dmo-bg-solid: #15171a; } } html.embedded, html.embedded body { background: var(--dmo-bg-solid); }  .phone-note { display: none; font-size: 14px; line-height: 1.5; color: var(--theme-foreground-muted); margin: 0 0 1.25rem; padding: 0.6rem 0.9rem; border-left: 3px solid #9c57f3; } .embedded main > p.phone-note { margin: 0 0 24px; } @media (max-width: 640px) { .phone-note { display: block; } } </style>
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
---

# 25 lists: the short version

```js
import {makeTooltip} from "./components/tooltip.js";
import {addExpandButtons} from "./components/expand.js";
```

```js
const ac = await FileAttachment("data/age_and_career_2001_2025.csv").csv({typed: true});
const geo = await FileAttachment("data/geography_2001_2025.csv").csv({typed: true});
const lab = await FileAttachment("data/labels_2001_2025.csv").csv({typed: true});
const alb = await FileAttachment("data/albums_2001_2025.csv").csv({typed: true});
const gen = await FileAttachment("data/genre_albums.csv").csv({typed: true});
const circle = await FileAttachment("data/annual_circle_2001_2025.csv").csv({typed: true});
const rows = await FileAttachment("data/album_plays_by_year_2001_2025.csv").csv({typed: true});
const kexp = await FileAttachment("data/kexp_plays_per_year.csv").csv({typed: true});
const yard = await FileAttachment("data/list_yardstick_2003_2020.csv").csv({typed: true});
```

```js
// ---- Palette: purple leads every hero chart; teal and gold mark smaller categories. ----
const PURPLE = "#9c57f3", TEAL = "#58cec8", GOLD = "#d6b45b", SILVER = "#b8b6ae";
const FG = "#f0efec", MID = "#c9c8c3", MUTED = "#898781", GRID = "#2c2c2a", SURFACE = "#1a1a19";
const SVG_STYLE = "max-width:100%;height:auto;display:block;font-family:var(--sans-serif);";
const tip = makeTooltip({minWidth: 150, maxWidth: 300});
const f0 = (v) => v.toFixed(0), f1 = (v) => v.toFixed(1), x2 = (v) => v.toFixed(2).replace(/0$/, "");

// a row of color swatches with labels
function legend(items) {
  const el = document.createElement("div");
  el.style.cssText = "display:flex;gap:6px 16px;flex-wrap:wrap;margin:0 0 0.6rem;font-size:13px;color:#c9c8c3;font-family:var(--sans-serif);";
  items.forEach(([label, color, dashed]) => {
    const s = document.createElement("span");
    s.style.cssText = "display:inline-flex;align-items:center;gap:6px;";
    s.innerHTML = dashed ? `<span style="width:18px;border-top:2px dashed ${color};display:inline-block"></span>${label}` : `<span style="width:11px;height:11px;border-radius:2px;background:${color};display:inline-block"></span>${label}`;
    el.append(s);
  });
  return el;
}
```

```js
// ---- "What changed": five-year groups of lists, figures worked out the way the earlier posts do ----
const GROUPS = [["2001–05", 2001], ["2006–10", 2006], ["2011–15", 2011], ["2016–20", 2016], ["2021–25", 2021]].map(([label, from]) => ({label, from, to: from + 4}));
const inGroup = (g) => (d) => d.list_year >= g.from && d.list_year <= g.to;
const firstOf = (rowsOf) => { const m = new Map(); for (const r of rowsOf) if (!m.has(r.release_group_id)) m.set(r.release_group_id, r); return m; };
const GENRE = firstOf(gen);
const acGenre = ac.filter((r) => GENRE.get(r.release_group_id)?.primary_cluster != null);   // entries that have a genre
const pctOf = (pred) => (r) => 100 * d3.mean(r, (d) => pred(d) ? 1 : 0);
const isIndie = (r) => GENRE.get(r.release_group_id).primary_super_genre === "Alternative Rock / Indie";
const PANELS = [
  {title: "Albums by bands", rows: ac, f: pctOf((d) => d.artist_type === "Group"), top: 100, fmt: (v) => `${f0(v)}%`, what: "of the albums were by bands"},
  {title: "Albums by solo women", rows: ac, f: pctOf((d) => d.artist_type === "Person" && d.artist_gender === "Female"), top: 100, fmt: (v) => `${f0(v)}%`, what: "of the albums were by solo women"},
  {title: "Typical years into a career", rows: ac, f: (r) => d3.median(r, (d) => d.career_years), top: 12, fmt: (v) => f0(v), what: "years into their careers, for the typical artist"},
  {title: "Artists from the U.S.", rows: geo, f: pctOf((d) => d.country === "United States"), top: 100, fmt: (v) => `${f0(v)}%`, what: "of the artists were from the United States"},
  {title: "Typical studio album, minutes", rows: alb.filter((d) => d.type === "Studio album"), f: (r) => d3.median(r, (d) => d.runtime_min), top: 52, fmt: (v) => f0(v), what: "minutes for the typical studio album"},
  {title: "Albums on major labels", rows: lab, f: pctOf((d) => d.owner_class === "Major"), top: 100, fmt: (v) => `${f0(v)}%`, what: "of the albums were on major labels"},
  {title: "Indie / Alternative core", rows: acGenre, f: pctOf(isIndie), top: 100, fmt: (v) => `${f0(v)}%`, what: "of the albums with a genre were Indie / Alternative"}
].map((p) => ({...p, bars: GROUPS.map((g) => { const r = p.rows.filter(inGroup(g)); return {group: g, n: r.length, value: p.f(r)}; })}));

// what held steady, worked out from the data
const firstYear = new Map(); for (const r of circle) firstYear.set(r.artist_id, Math.min(firstYear.get(r.artist_id) ?? 9999, r.list_year));
const recent = circle.filter((r) => r.list_year >= 2016);
const FIRST_SHARE = d3.mean(recent, (r) => firstYear.get(r.artist_id) === r.list_year ? 1 : 0);
const SEATTLE_SHARE = d3.mean(geo, (d) => d.city === "Seattle" ? 1 : 0);
const labelYears = d3.rollup(lab.filter((r) => r.label), (v) => new Set(v.map((r) => r.list_year)).size, (r) => r.label);
const ALL_25 = [...labelYears].filter(([, n]) => n === 25).map(([name]) => name.replace(/ Records$/, "")).sort();
const TOP_GENRE_NOW = d3.greatest(d3.rollups(acGenre.filter(inGroup(GROUPS[4])), (v) => v.length, (r) => GENRE.get(r.release_group_id).primary_super_genre), (d) => d[1])[0];
```

## What changed across 25 lists

The same traits, one small chart each, for the Listeners' Favorite lists in five-year groups.

```js
function panelChart(p) {
  const width = 440, h = 180, m = {l: 8, r: 8, t: 24, b: 28};
  const x = d3.scaleBand(p.bars.map((b) => b.group.label), [m.l, width - m.r]).padding(0.22);
  const y = d3.scaleLinear([0, p.top], [h - m.b, m.t]);
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE + "width:100%;")
    .attr("role", "img").attr("aria-label", `${p.title}, by five-year group of lists: ` + p.bars.map((b) => `${b.group.label} ${p.fmt(b.value)}`).join(", ") + ".");
  svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(0)).attr("y2", y(0)).attr("stroke", "#4a4a46");
  p.bars.forEach((b) => {
    const bx = x(b.group.label), bw = x.bandwidth(), top = y(b.value);
    svg.append("rect").attr("x", bx).attr("width", bw).attr("y", top).attr("height", y(0) - top).attr("rx", 3).attr("fill", PURPLE);
    svg.append("text").attr("x", bx + bw / 2).attr("y", top - 7).attr("text-anchor", "middle").attr("fill", FG).attr("font-size", 13).attr("font-weight", 600).text(p.fmt(b.value));
    svg.append("text").attr("x", bx + bw / 2).attr("y", h - 8).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 11).text(b.group.from === 2001 ? b.group.label : b.group.label.slice(2));
    svg.append("rect").attr("x", bx - 3).attr("width", bw + 6).attr("y", m.t - 14).attr("height", h - m.t - m.b + 14).attr("fill", "transparent")
      .on("pointerenter pointermove", (event) => tip.show(event, `<b>${b.group.label} lists</b><br><b>${p.fmt(b.value)}</b> ${p.what}<br><span style="color:#898781">${b.n} albums</span>`)).on("pointerleave", (event) => tip.hide(event));
  });
  return svg.node();
}
function changesChart() {
  const grid = document.createElement("div");
  grid.className = "dmo-panels";
  PANELS.forEach((p) => {
    const cell = document.createElement("div");
    const title = document.createElement("div");
    title.style.cssText = "color:#f0efec;font-size:15px;font-weight:600;margin:0 0 0.15rem;font-family:var(--sans-serif);";
    title.textContent = p.title;
    cell.append(title, panelChart(p));
    grid.append(cell);
  });
  const steady = document.createElement("div");
  steady.style.cssText = "font-family:var(--sans-serif);";
  steady.innerHTML = `<div style="color:#f0efec;font-size:15px;font-weight:600;margin:0 0 0.6rem;">What held steady</div>
    <ul style="margin:0;padding:0;list-style:none;color:#c9c8c3;font-size:15px;line-height:1.5;">
      <li style="margin-bottom:0.7rem;">About <b style="color:#f0efec">1 spot in ${Math.round(1 / FIRST_SHARE)}</b> on the lists since 2016 goes to a first-timer.</li>
      <li style="margin-bottom:0.7rem;">Seattle is the hometown of about <b style="color:#f0efec">1 entry in ${Math.round(1 / SEATTLE_SHARE)}</b>.</li>
      <li style="margin-bottom:0.7rem;">${ALL_25.length === 2 ? `${ALL_25[0]} and ${ALL_25[1]}` : `${ALL_25.length} labels`}: on <b style="color:#f0efec">all 25</b> lists.</li>
      <li>${TOP_GENRE_NOW} is still the biggest slice of the genre map.</li>
    </ul>`;
  grid.append(steady);
  return grid;
}
```

<div class="card" data-chart="changes" style="background:#1a1a19;padding:1.5rem 1.5rem 1.25rem;max-width:900px;margin:0 auto;position:relative;">

```js
changesChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">Each bar is one five-year group of lists, from 2001 to 2005 up to 2021 to 2025. Bands and solo women are from MusicBrainz's artist type and gender; career years are the typical artist's years since their first release; the U.S. share is by the artist's home country; studio album length is the total of the track times on the album's main release; major labels are the label's owner today, as in the labels post; the Indie / Alternative core is the share of albums with a genre whose main super-genre is Alternative Rock / Indie, as in the genre post. Earlier posts sometimes compared decades, so a few figures here differ from theirs by a few points.</p>

## Which lists held up?

Older lists have had more years to collect plays, and KEXP now spreads its airplay across many more albums. To compare fairly, each list is measured against albums from the same year that didn't make it: the 100 new albums KEXP played most that never appeared on any listener list. A list scores above 1.00 when its albums outplayed that group, over the next five years, by more than the average list did.

```js
// ---- the same data prep as "Which albums survive?", so the figures match ----
const YEARS = d3.range(2001, 2026);
const KEXP = new Map(kexp.map((r) => [r.year, r.plays]));
const TYPICAL_YEAR = d3.mean(d3.range(2002, 2026), (y) => KEXP.get(y));
const SCALE = new Map(YEARS.map((y) => [y, TYPICAL_YEAR / KEXP.get(y)]));
const albums = rows.map((r) => {
  const nr = new Set(String(r.no_record_years ?? "").split(";").filter(Boolean).map(Number));   // years with no record in KEXP's data: blank, not zero
  const raw = YEARS.map((y) => r["y" + y]);
  return {rg: r.release_group_id, year: r.list_year, nr, adj: YEARS.map((y, i) => nr.has(y) ? null : raw[i] * SCALE.get(y))};
});
const at = (a, y) => y >= 2001 && y <= 2025 ? a.adj[y - 2001] : null;
const fiveAfter = (a, ly) => {
  const v = d3.range(1, 6).map((k) => at(a, ly + k));
  return v.includes(null) ? null : d3.sum(v);
};
const YARD = new Map(yard.map((r) => [r.list_year, r.median_five]));
const FIVE = d3.range(2003, 2021).map((ly) => {
  const tot = albums.filter((a) => a.year === ly).map((a) => fiveAfter(a, ly)).filter((x) => x != null);
  const median = d3.median(tot);
  return {year: ly, n: tot.length, median, other: YARD.get(ly), times: median / YARD.get(ly)};
});
const TIMES_BASE = d3.mean(FIVE, (d) => d.times);
FIVE.forEach((d) => d.index = d.times / TIMES_BASE);
const strongest = d3.greatest(FIVE, (d) => d.index), weakest = d3.least(FIVE, (d) => d.index);
const second = d3.greatest(FIVE.filter((d) => d !== strongest), (d) => d.index);
const meanOf = (a, b, key) => d3.mean(FIVE.filter((d) => d.year >= a && d.year <= b), (d) => d[key]);
```

```js
function strengthChart() {
  const width = 880, h = 320, m = {l: 48, r: 12, t: 26, b: 44};
  const x = d3.scaleBand(FIVE.map((d) => d.year), [m.l, width - m.r]).padding(0.2);
  const y = d3.scaleLinear([0, Math.ceil(d3.max(FIVE, (d) => d.index) * 4) / 4 + 0.1], [h - m.b, m.t]);
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE)
    .attr("role", "img").attr("aria-label", "How well each year's list held up in the five years after it, compared with KEXP's other big new albums of the same year. Lists from 2003 to 2015 are mostly close to or above the average year; the 2018 to 2020 lists are well below it.");
  y.ticks(5).forEach((v) => {
    svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", v === 0 ? "#4a4a46" : GRID);
    svg.append("text").attr("x", m.l - 8).attr("y", y(v)).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MUTED).attr("font-size", 12).text(`${x2(v)}×`);
  });
  FIVE.forEach((d) => {
    svg.append("rect").attr("x", x(d.year)).attr("width", x.bandwidth()).attr("y", y(d.index)).attr("height", y(0) - y(d.index)).attr("rx", 2).attr("fill", Math.round(d.index * 100) >= 100 ? PURPLE : TEAL);
    svg.append("text").attr("x", x(d.year) + x.bandwidth() / 2).attr("y", y(d.index) - 6).attr("text-anchor", "middle").attr("fill", FG).attr("font-size", 10.5).attr("font-weight", 600).text(x2(d.index));
    svg.append("text").attr("x", x(d.year) + x.bandwidth() / 2).attr("y", h - 24).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 11).text(d.year === 2003 || d.year % 5 === 0 ? d.year : "'" + String(d.year).slice(2));
    svg.append("rect").attr("x", x(d.year) - 2).attr("width", x.bandwidth() + 4).attr("y", m.t).attr("height", h - m.t - m.b).attr("fill", "transparent")
      .on("pointerenter pointermove", (event) => tip.show(event, `<b>${d.year} list</b><br>Typical list album: <b>${f0(d.median)}</b> plays in the five years after<br>Typical comparison album: <b>${f0(d.other)}</b> plays<br>The list album got <b>${f1(d.times)}×</b> as many<br>Against the average year: <b>${x2(d.index)}×</b><br><span style="color:#898781">${d.n} list albums</span>`)).on("pointerleave", (event) => tip.hide(event));
  });
  svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(1)).attr("y2", y(1)).attr("stroke", SILVER).attr("stroke-width", 1.5).attr("stroke-dasharray", "4 3").attr("pointer-events", "none");
  const wrap = document.createElement("div");
  wrap.append(legend([["Average year or better", PURPLE], ["Below the average year", TEAL], ["The average year", SILVER, true]]), svg.node());
  return wrap;
}
```

<div class="card" data-chart="strength" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
strengthChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">For each list year: the typical (median) list album's plays in the five calendar years after, divided by the same figure for the comparison albums, and then by the average of that across 2003 to 2020. The chart starts in 2003 because KEXP's records begin in April 2001, which makes older albums look new before then. The 2021 to 2025 lists don't yet have five years behind them. Figures are the same as in <a href="https://digmeoutliers.com/which-albums-survive/">Which albums survive?</a></p>

The ${strongest.year} list held up best (${x2(strongest.index)}), then ${second.year} (${x2(second.index)}). Most lists from 2003 to 2015 stayed close to the average year or above it. The later lists lag, mostly 2018 to 2020, with ${weakest.year} the lowest (${x2(weakest.index)}). The data shows the pattern, not the reason, and a different comparison group would give somewhat different figures.

<div style="border-left:3px solid #58cec8; padding:0.85rem 1.25rem; margin:1.25rem 0 0;">
  <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.04em; color:var(--theme-foreground-faint); margin-bottom:0.4rem;">Note from John</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);">The first chart comes from the same data as the earlier posts, grouped in five-year blocks. The second is the list-strength chart from "Which albums survive?", which counts plays of any version of a song, so it will change a little when I update that post after the 2026 list. Plays are airplay, the choices of KEXP's DJs, which isn't the same as what listeners love most. KEXP's records start in April 2001, so the oldest lists can't be compared fairly. And these are albums KEXP listeners put on their favorites lists, so this says nothing about records that didn't make it. Details are in Data Notes.</div>
</div>


```js
addExpandButtons((id) => undefined);
```

<style>
.dmo-panels { display: grid; grid-template-columns: 1fr; gap: 1.5rem 2rem; }
@media (min-width: 760px) { .dmo-panels { grid-template-columns: 1fr 1fr; } }
</style>
