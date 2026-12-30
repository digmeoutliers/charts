---
title: Which albums survive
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

# Which albums survive?

```js
import {makeTooltip} from "./components/tooltip.js";
import {addExpandButtons} from "./components/expand.js";
```

```js
const rows = await FileAttachment("data/album_plays_by_year_2001_2025.csv").csv({typed: true});
const kexp = await FileAttachment("data/kexp_plays_per_year.csv").csv({typed: true});
const yard = await FileAttachment("data/list_yardstick_2003_2020.csv").csv({typed: true});
```

```js
// ---- Palette: purple leads every hero chart; teal and gold mark smaller categories. ----
const PURPLE = "#9c57f3", TEAL = "#58cec8", GOLD = "#d6b45b", BLUE = "#6fa8ff", SILVER = "#b8b6ae";
const FG = "#f0efec", MID = "#c9c8c3", MUTED = "#898781", GRID = "#2c2c2a", SURFACE = "#1a1a19";
const SVG_STYLE = "max-width:100%;height:auto;display:block;font-family:var(--sans-serif);";
const tip = makeTooltip({minWidth: 150, maxWidth: 300});
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

// small pill buttons used inside the dark chart cards
function toggleBar(options, current, onPick) {
  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:0 0 0.9rem;";
  const buttons = options.map(([value, label]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = label;
    b.onclick = () => { current = value; paint(); onPick(value); };
    bar.append(b);
    return [b, value];
  });
  function paint() {
    buttons.forEach(([b, v]) => {
      const on = v === current;
      b.style.cssText = `font-size:13px;font-family:var(--sans-serif);border-radius:999px;padding:5px 12px;cursor:pointer;border:1px solid ${on ? FG : "#383835"};background:${on ? FG : "#232321"};color:${on ? SURFACE : MID};font-weight:${on ? 600 : 400};`;
    });
  }
  paint();
  return bar;
}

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

function statTiles(defs) {
  const wrap = document.createElement("div");
  wrap.className = "dmo-tiles";
  const card = document.createElement("div");
  card.className = "card";
  card.style.cssText = "background:#1a1a19;padding:1.75rem 1.5rem;max-width:920px;margin:0 auto;";
  card.append(wrap);
  defs.forEach((t) => {
    const tile = document.createElement("div");
    tile.className = "dmo-tile";
    const label = document.createElement("div");
    label.style.cssText = "color:#898781;font-size:12px;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:0.5rem;";
    label.textContent = t.label;
    const value = document.createElement("div");
    value.style.cssText = "color:#f0efec;font-size:32px;font-weight:600;font-family:var(--sans-serif);line-height:1.1;";
    value.textContent = t.value;
    const caption = document.createElement("div");
    caption.style.cssText = "color:#c9c8c3;font-size:13px;margin-top:0.6rem;line-height:1.4;";
    caption.textContent = t.caption;
    tile.append(label, value, caption);
    wrap.append(tile);
  });
  return card;
}

// small table in the dark card style
function miniTable(head, body) {
  const el = document.createElement("div");
  el.innerHTML = `<table class="mt"><thead><tr>${head.map((h, i) => `<th${i ? ' class="n"' : ""}>${h}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  return el;
}
```

```js
// ---- data prep ----
// KEXP's own records start in April 2001, so 2001 is thin. Plays are shown "adjusted to a typical year":
// each year's count is scaled by (an average year of KEXP airplay) / (all of KEXP's plays that year).
const YEARS = d3.range(2001, 2026);
const KEXP = new Map(kexp.map((r) => [r.year, r.plays]));
const TYPICAL_YEAR = d3.mean(d3.range(2002, 2026), (y) => KEXP.get(y));
const SCALE = new Map(YEARS.map((y) => [y, TYPICAL_YEAR / KEXP.get(y)]));
const albums = rows.map((r) => {
  const nr = new Set(String(r.no_record_years ?? "").split(";").filter(Boolean).map(Number));   // years with no record in KEXP's data: blank, not zero
  const raw = YEARS.map((y) => r["y" + y]);
  return {rg: r.release_group_id, artist: r.artist, album: r.album, year: r.list_year, rank: r.rank, group: r.group, nr, raw,
    adj: YEARS.map((y, i) => nr.has(y) ? null : raw[i] * SCALE.get(y)), total: d3.sum(raw)};
});
const at = (a, y) => y >= 2001 && y <= 2025 ? a.adj[y - 2001] : null;
const f0 = (v) => v.toFixed(0), f1 = (v) => v.toFixed(1), x2 = (v) => v.toFixed(2).replace(/0$/, "");
const pct = (v) => `${f0(100 * v)}%`;
const BANDS = [[2001, 2005], [2006, 2010], [2011, 2015], [2016, 2020], [2021, 2025]];
const bandOf = (y) => BANDS.find((b) => y >= b[0] && y <= b[1]);
const bandLabel = (b) => `${b[0]}–${String(b[1]).slice(2)}`;
const bandColor = ["#cdb0fa", "#b88af6", "#9c57f3", "#7a3fd0", "#5b2fa3"];

// the grid: one row per list year, one column per play year
const CELLS = YEARS.map((ly) => {
  const l = albums.filter((a) => a.year === ly);
  return {year: ly, n: l.length, cells: YEARS.map((py) => {
    const v = l.map((a) => at(a, py)).filter((x) => x != null);
    return {py, n: v.length, median: d3.median(v), mean: d3.mean(v), played: 100 * d3.mean(v, (x) => x > 0 ? 1 : 0)};
  })};
});

// plays in a given number of years after the list year (0 = the list year itself), over the lists that have that year
const after = (list, off) => list.filter((a) => a.year + off <= 2025).map((a) => at(a, a.year + off)).filter((x) => x != null);
const typicalAt = (list, off) => d3.median(after(list, off));
// share of list-year plays still there a year later, for albums that had 30+ plays in their list year
const kept = (list, off) => d3.median(list.filter((a) => a.year + off <= 2025 && at(a, a.year) >= 30 && at(a, a.year + off) != null), (a) => at(a, a.year + off) / at(a, a.year));
const RET1 = kept(albums, 1), RET2 = kept(albums, 2), RET5 = kept(albums, 5), RET10 = kept(albums, 10);
const old15 = albums.filter((a) => a.year <= 2015);
const playedNow = (list) => d3.mean(list, (a) => at(a, 2025) > 0 ? 1 : 0);
const NOW = YEARS.map(() => 0);
const share2025 = d3.sum(albums, (a) => a.raw[24]) / KEXP.get(2025);
const newest = d3.sum(albums.filter((a) => a.year >= 2021), (a) => a.adj[24]) / d3.sum(albums, (a) => a.adj[24]);
const S = {n: albums.length, plays: d3.sum(albums, (a) => a.total)};

// plays in the five years after the list year; null (album left out) if any of those years has no record
const fiveAfter = (a, ly) => {
  const v = d3.range(1, 6).map((k) => at(a, ly + k));
  return v.includes(null) ? null : d3.sum(v);
};

// strength of each list: the typical album's plays in the five years after, as a multiple of the same figure for the
// comparison group (KEXP's 100 most-played new albums of that year that never made a list), then against the average year.
// Starts at 2003: KEXP's records begin in April 2001, so older albums would look new before that.
const YARD = new Map(yard.map((r) => [r.list_year, r.median_five]));
const FIVE = d3.range(2003, 2021).map((ly) => {
  const tot = albums.filter((a) => a.year === ly).map((a) => fiveAfter(a, ly)).filter((x) => x != null);
  const median = d3.median(tot);
  return {year: ly, n: tot.length, median, other: YARD.get(ly), times: median / YARD.get(ly)};
});
const TIMES_BASE = d3.mean(FIVE, (d) => d.times);
FIVE.forEach((d) => d.index = d.times / TIMES_BASE);
const meanOf = (a, b, key) => d3.mean(FIVE.filter((d) => d.year >= a && d.year <= b), (d) => d[key]);

// relative standing: list-year plays and five-year plays against the median album on the same list
const rel0 = new Map(), rel5 = new Map();
for (const ly of YEARS) {
  const l = albums.filter((a) => a.year === ly);
  const m0 = d3.median(l, (a) => at(a, ly));
  l.forEach((a) => rel0.set(a.rg, at(a, ly) == null ? null : at(a, ly) / m0));
  if (ly <= 2020) {
    const m5 = d3.median(l, (a) => fiveAfter(a, ly));
    l.forEach((a) => { const t = fiveAfter(a, ly); if (t != null) rel5.set(a.rg, t / m5); });
  }
}
function standing(list) {
  const x = list.filter((a) => rel0.get(a.rg) != null);
  return {n: list.length, y0: d3.median(x, (a) => rel0.get(a.rg)), y5: d3.median(list.filter((a) => rel5.has(a.rg)), (a) => rel5.get(a.rg)), now: playedNow(list.filter((a) => a.year <= 2024))};
}
const RANK_BANDS = [["1 to 10", 1, 10], ["11 to 25", 11, 25], ["26 to 50", 26, 50], ["51 to 75", 51, 75], ["76 and below", 76, 999]].map(([label, lo, hi]) => ({label, ...standing(albums.filter((a) => a.rank >= lo && a.rank <= hi))}));
// "expected": the share still played in 2025 that a group's list years alone would predict (newer lists have more albums still on the air)
const NOW_BY_YEAR = new Map(YEARS.map((y) => [y, playedNow(albums.filter((a) => a.year === y))]));
const GROUPS = ["Groups", "Solo men", "Solo women"].map((g) => {
  const l = albums.filter((a) => a.group === g);
  return {label: g, ...standing(l), expected: d3.mean(l.filter((a) => a.year <= 2024), (a) => NOW_BY_YEAR.get(a.year))};
});

const bestLater = albums.filter((a) => a.year <= 2020 && a.nr.size === 0 && a.total >= 150).map((a) => {
  const best = d3.greatest(YEARS, (y) => at(a, y));
  return {a, best, gap: best - a.year};
});
const bloomers = bestLater.filter((d) => d.gap >= 3).sort((p, q) => q.gap - p.gap || at(q.a, q.best) - at(p.a, p.best));
const survivors = albums.filter((a) => a.year <= 2015).sort((p, q) => q.raw[24] - p.raw[24]).slice(0, 10);
const weakest = d3.least(FIVE, (d) => d.index);
```

<div style="border-left:3px solid #58cec8; padding:0.85rem 1.25rem; margin:1.25rem 0;">
  <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.04em; color:var(--theme-foreground-faint); margin-bottom:0.4rem;">Note from John</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);">This page follows the albums on KEXP's 2001 to 2025 listener lists through the airwaves: ${S.plays.toLocaleString()} plays of ${S.n.toLocaleString()} albums, from 2001 through 2025. A play counts when KEXP's playlist names the album, or when it is a song from the album, matched by artist, album and song names, and by MusicBrainz identifiers. That often includes plays listed under a single, an EP or a compilation. Only standard versions count: live, remix and demo versions are left out. Plays from long before an album came out are left out, unless KEXP's own identifier names the album. Plays are airplay: what DJs chose to put on the air, even if it was queued up from a listener request. KEXP's own records start in April 2001, so each year's count is adjusted to a typical year of airplay (about ${(Math.round(TYPICAL_YEAR / 1000) * 1000).toLocaleString()} plays); hover a bar in the album lookup for the raw number. For two albums, KEXP's records are missing plays that certainly happened (Sufjan Stevens's <i>Illinois</i> in 2005 and 2006, and <i>Seven Swans</i> from 2004 to 2006), so those years are left blank rather than shown as zero. The list year is the calendar year of the list, and KEXP reveals each list in December, so the list year is the run-up to the list. Details are in Data Notes.</div>
</div>

<p class="phone-note">On a phone? Tap a cell, bar or row to see its details. These charts have more room on a laptop or tablet.</p>

## After the list

Each row is one year's list. Each column is a year when the plays happened. The shading shows how many plays the typical album on that list got that year: the diagonal outline is the list year itself, and the rows fade to the right as the years go by. Switch to see average plays, or how many of the albums were played at all.

```js
const heroUI = {mode: ["typical", "average", "played"].includes(new URLSearchParams(location.search).get("mode")) ? new URLSearchParams(location.search).get("mode") : "typical"};
function heroGrid() {
  const width = 880, m = {l: 50, r: 6, t: 40, b: 6}, cw = (width - m.l - m.r) / 25, ch = 19, h = m.t + 25 * ch + m.b;
  const wrap = document.createElement("div"), holder = document.createElement("div");
  function draw(mode) {
    heroUI.mode = mode;
    holder.innerHTML = "";
    const val = (c) => mode === "typical" ? c.median : mode === "average" ? c.mean : c.played;
    const all = CELLS.flatMap((r) => r.cells).filter((c) => c.n > 0).map(val).sort(d3.ascending);
    const top = mode === "played" ? 100 : d3.quantile(all, 0.97);
    const color = d3.scaleSequentialSqrt([0, top], d3.interpolateRgbBasis(["#1e1b27", "#4a2a8a", PURPLE, "#e3d3fc"])).clamp(true);
    const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE)
      .attr("role", "img").attr("aria-label", "Grid of list years against play years. Each list's albums are played most in the list year and much less in the years after.");
    YEARS.forEach((py, i) => svg.append("text").attr("x", m.l + i * cw + cw / 2).attr("y", m.t - 8).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 10.5).text(String(py).slice(2)));
    CELLS.forEach((row, j) => {
      svg.append("text").attr("x", m.l - 8).attr("y", m.t + j * ch + ch / 2).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MID).attr("font-size", 11).text(row.year);
      row.cells.forEach((c, i) => {
        const v = c.n ? val(c) : null, fill = v == null ? "#1a1a19" : color(v);
        const light = v != null && d3.lab(fill).l > 62;
        svg.append("rect").attr("x", m.l + i * cw + 0.5).attr("y", m.t + j * ch + 0.5).attr("width", cw - 1).attr("height", ch - 1).attr("rx", 2).attr("fill", fill)
          .attr("stroke", c.py === row.year ? FG : "none").attr("stroke-width", c.py === row.year ? 1.5 : 0);
        if (v != null && (mode === "played" ? v >= 1 : v >= 0.5)) svg.append("text").attr("x", m.l + i * cw + cw / 2).attr("y", m.t + j * ch + ch / 2).attr("text-anchor", "middle").attr("dominant-baseline", "middle")
          .attr("fill", light ? "#15171a" : "#e9e7e2").attr("font-size", 9.5).attr("pointer-events", "none").text(mode === "played" ? f0(v) : v >= 100 ? f0(v) : v >= 10 ? f0(v) : f1(v));
        const html = c.n ? `<b>${row.year} list, played in ${c.py}</b> (${c.py < row.year ? `${row.year - c.py} year${row.year - c.py === 1 ? "" : "s"} before the list` : c.py === row.year ? "the list year" : `${c.py - row.year} year${c.py - row.year === 1 ? "" : "s"} after`})<br>${c.n} albums<br>Typical album: <b>${f1(c.median)}</b> plays<br>Average album: <b>${f1(c.mean)}</b> plays<br>Played at least once: <b>${f0(c.played)}%</b>` : `<b>${row.year} list, ${c.py}</b><br>No record`;
        svg.append("rect").attr("x", m.l + i * cw).attr("y", m.t + j * ch).attr("width", cw).attr("height", ch).attr("fill", "transparent")
          .on("pointerenter pointermove", (event) => tip.show(event, html)).on("pointerleave", (event) => tip.hide(event));
      });
    });
    svg.append("text").attr("x", m.l + 25 * cw / 2).attr("y", 12).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 11.5).text("Year the plays happened");
    const key = document.createElement("div");
    key.style.cssText = "display:flex;align-items:center;gap:8px;margin:0 0 0.6rem;font-size:13px;color:#c9c8c3;font-family:var(--sans-serif);";
    const stops = d3.range(0, 1.01, 0.1).map((t) => color(top * t * t)).join(",");
    key.innerHTML = `<span>${mode === "played" ? "Fewer albums played" : "Fewer plays"}</span><span style="width:160px;height:10px;border-radius:5px;background:linear-gradient(90deg,${stops})"></span><span>${mode === "played" ? "All played" : "More plays"}</span><span style="margin-left:12px;display:inline-flex;align-items:center;gap:6px;"><span style="width:12px;height:12px;border:1.5px solid ${FG};border-radius:2px;display:inline-block"></span>the list year</span>`;
    holder.append(key, svg.node());
  }
  wrap.append(toggleBar([["typical", "Typical plays"], ["average", "Average plays"], ["played", "Share of albums played"]], heroUI.mode, draw), holder);
  draw(heroUI.mode);
  return wrap;
}
```

<div class="card" data-chart="hero" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
heroGrid()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">${S.n.toLocaleString()} albums, grouped by the year of the first list they made. "Typical" is the middle (median) album on that list; "average" is pulled up by a few big albums. Plays are adjusted to a typical year of KEXP airplay. The two blank-record albums are left out of the years they have no record for. Plays from before a list year are mostly lead singles and albums released late the year before. Most of the plays from two or more years before are one album: Radiohead's <i>OK Computer</i>, from 1997, which made the 2017 list when it was reissued. A few of the other faint early cells look like tagging slips in KEXP's own records.</p>

## Look up an album

Type an artist or album to see its plays year by year.

```js
const labelOf = (a) => `${a.artist} — ${a.album}`;
const byLabel = new Map(albums.map((a) => [labelOf(a), a]));
function lookup() {
  const wrap = document.createElement("div");
  const bar = document.createElement("div");
  bar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:0 0 1rem;";
  const input = document.createElement("input");
  input.type = "search"; input.setAttribute("list", "album-list"); input.placeholder = "Artist or album";
  input.setAttribute("aria-label", "Search for an album");
  input.style.cssText = "flex:1;min-width:220px;font-size:14px;font-family:var(--sans-serif);background:#232321;color:#f0efec;border:1px solid #383835;border-radius:8px;padding:7px 11px;";
  const dl = document.createElement("datalist");
  dl.id = "album-list";
  [...byLabel.keys()].sort(d3.ascending).forEach((k) => { const o = document.createElement("option"); o.value = k; dl.append(o); });
  const rnd = document.createElement("button");
  rnd.type = "button"; rnd.textContent = "Surprise me";
  rnd.style.cssText = "font-size:13px;font-family:var(--sans-serif);border-radius:999px;padding:6px 14px;cursor:pointer;border:1px solid #383835;background:#232321;color:#c9c8c3;";
  const out = document.createElement("div");
  function show(a) {
    const width = 860, h = 250, m = {l: 44, r: 8, t: 14, b: 30};
    const top = Math.max(10, d3.max(YEARS, (y, i) => a.adj[i] ?? 0)) * 1.12;
    const x = d3.scaleBand(YEARS, [m.l, width - m.r]).paddingInner(0.2);
    const y = d3.scaleLinear([0, top], [h - m.b, m.t]).nice();
    const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE).attr("role", "img").attr("aria-label", `Plays of ${a.album} by year`);
    svg.append("defs").append("pattern").attr("id", "norec").attr("width", 6).attr("height", 6).attr("patternUnits", "userSpaceOnUse").attr("patternTransform", "rotate(45)").append("rect").attr("width", 3).attr("height", 6).attr("fill", "#55544f");
    y.ticks(4).forEach((v) => {
      svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", v === 0 ? "#4a4a46" : GRID);
      svg.append("text").attr("x", m.l - 8).attr("y", y(v)).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MUTED).attr("font-size", 12).text(v);
    });
    YEARS.forEach((yr, i) => {
      const v = a.adj[i], isList = yr === a.year;
      if (v == null) svg.append("rect").attr("x", x(yr)).attr("width", x.bandwidth()).attr("y", m.t).attr("height", h - m.b - m.t).attr("fill", "url(#norec)").attr("opacity", 0.55);
      else svg.append("rect").attr("x", x(yr)).attr("width", x.bandwidth()).attr("y", y(v)).attr("height", y(0) - y(v)).attr("rx", 1.5).attr("fill", isList ? GOLD : PURPLE);
      if ([2001, 2005, 2010, 2015, 2020, 2025].includes(yr)) svg.append("text").attr("x", x(yr) + x.bandwidth() / 2).attr("y", h - 10).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text(yr);
      const html = v == null ? `<b>${yr}</b><br>No record in KEXP's data` : `<b>${yr}</b>${isList ? " · list year" : ""}<br><b>${a.raw[i].toLocaleString()}</b> plays${yr === 2001 ? `<br><span style="color:#898781">${f0(v)} adjusted to a typical year</span>` : ""}`;
      svg.append("rect").attr("x", x(yr) - 1).attr("width", x.bandwidth() + 2).attr("y", m.t).attr("height", h - m.t - m.b).attr("fill", "transparent")
        .on("pointerenter pointermove", (event) => tip.show(event, html)).on("pointerleave", (event) => tip.hide(event));
    });
    const peak = d3.greatest(YEARS, (yr) => at(a, yr));
    out.innerHTML = `<div style="font-size:16px;color:#f0efec"><b>${esc(a.artist)}</b> — ${esc(a.album)}</div>
      <div style="font-size:13px;color:#898781;margin:2px 0 8px">No. ${a.rank} on the ${a.year} list · ${a.total.toLocaleString()} plays, 2001–2025${a.nr.size ? ` · ${[...a.nr].sort().join(" and ")}: no record in KEXP's data` : peak ? ` · busiest year ${peak}` : ""}</div>`;
    out.append(legend([["List year", GOLD], ["Other years", PURPLE]]), svg.node());
  }
  input.addEventListener("input", () => { const a = byLabel.get(input.value); if (a) show(a); });
  input.addEventListener("focus", () => input.select());
  const pool = albums.filter((a) => a.total >= 100);
  rnd.onclick = () => { const a = pool[Math.floor(Math.random() * pool.length)]; input.value = labelOf(a); show(a); };
  const start = albums.find((a) => a.artist === "The Postal Service" && a.album === "Give Up") ?? d3.greatest(albums, (a) => a.total);
  input.value = labelOf(start);
  show(start);
  bar.append(input, rnd);
  wrap.append(bar, dl, out);
  return wrap;
}
```

<div class="card" style="background:#1a1a19;padding:1.25rem 1.5rem;max-width:900px;margin:0 auto;">

```js
lookup()
```

</div>

## Interesting observations

The chart above shows the whole picture. The sections below pick it apart: how fast an album fades, how many are still on the air, the few that last, what a high finish is worth, and which years' lists have held up best.

```js
statTiles([
  {label: "The year after", value: pct(RET1), caption: `of its list-year plays the typical album gets the next year, among albums with 30 or more plays in their list year. After five years it is ${pct(RET5)}.`},
  {label: "Still on the air", value: pct(playedNow(old15)), caption: `of the albums on the 2001 to 2015 lists were played at least once in 2025. The typical one got about ${f0(d3.median(old15, (a) => at(a, 2025)))} plays.`},
  {label: "On the air today", value: `${f0(100 * share2025)}%`, caption: `of everything KEXP played in 2025 was from an album on one of these lists, and ${f0(100 * newest)}% of those plays were from the five newest lists.`}
])
```

### The big drop is the first year

The typical album gets about ${f0(typicalAt(albums, 0))} plays in its list year, ${f0(typicalAt(albums, 1))} the year after, ${f0(typicalAt(albums, 3))} in the third year after and ${f0(typicalAt(albums, 10))} ten years on. Newer lists fade faster: the typical album on the 2001 to 2005 lists kept ${pct(kept(albums.filter((a) => a.year <= 2005), 1))} of its list-year plays the next year, against ${pct(kept(albums.filter((a) => a.year >= 2016 && a.year <= 2020), 1))} for the 2016 to 2020 lists.

```js
function fadeChart() {
  const width = 880, h = 340, m = {l: 48, r: 88, t: 22, b: 44}, maxOff = 10;
  const lines = BANDS.map((b, i) => {
    const l = albums.filter((a) => a.year >= b[0] && a.year <= b[1]);
    const cap = Math.min(maxOff, 2025 - (b[1] - 2));
    return {b, color: bandColor[i], pts: d3.range(0, cap + 1).map((k) => ({k, v: typicalAt(l, k), n: after(l, k).length}))};
  });
  const x = d3.scaleLinear([0, maxOff], [m.l, width - m.r]);
  const y0 = d3.scaleLog([1, 200], [h - m.b, m.t]).clamp(true), y = (v) => y0(Math.max(v, 1));
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE)
    .attr("role", "img").attr("aria-label", "Typical plays per album by years since the list, for five groups of lists, on a log scale. Every group drops sharply in the first year and keeps falling more slowly; newer lists start lower.");
  [1, 2, 5, 10, 20, 50, 100, 200].forEach((v) => {
    svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", v === 1 ? "#4a4a46" : GRID);
    svg.append("text").attr("x", m.l - 8).attr("y", y(v)).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MUTED).attr("font-size", 12).text(v);
  });
  d3.range(0, maxOff + 1).forEach((k) => svg.append("text").attr("x", x(k)).attr("y", h - 24).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text(k === 0 ? "List year" : k));
  svg.append("text").attr("x", (m.l + width - m.r) / 2).attr("y", h - 6).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text("Years after the list year");
  lines.forEach((L) => {
    svg.append("path").attr("d", d3.line().x((p) => x(p.k)).y((p) => y(p.v))(L.pts)).attr("fill", "none").attr("stroke", L.color).attr("stroke-width", 2.5);
    L.pts.forEach((p) => {
      svg.append("circle").attr("cx", x(p.k)).attr("cy", y(p.v)).attr("r", 3.2).attr("fill", L.color).attr("stroke", SURFACE).attr("stroke-width", 1.5);
      const html = `<b>${bandLabel(L.b)} lists</b> · ${p.k === 0 ? "list year" : `${p.k} year${p.k === 1 ? "" : "s"} after`}<br>Typical album: <b>${f1(p.v)}</b> plays<br><span style="color:#898781">${p.n} albums</span>`;
      svg.append("circle").attr("cx", x(p.k)).attr("cy", y(p.v)).attr("r", 12).attr("fill", "transparent").style("cursor", "pointer")
        .on("pointerenter pointermove", (event) => tip.show(event, html)).on("pointerleave", (event) => tip.hide(event));
    });
  });
  // end-of-line labels, nudged apart where lines finish close together
  const ends = lines.map((L) => { const last = L.pts[L.pts.length - 1]; return {L, k: last.k, y: y(last.v)}; }).sort((p, q) => p.y - q.y);
  ends.forEach((e, i) => { if (i && e.y - ends[i - 1].y < 14 && Math.abs(e.k - ends[i - 1].k) < 2) e.y = ends[i - 1].y + 14; });
  ends.forEach((e) => svg.append("text").attr("x", x(e.k) + 8).attr("y", e.y).attr("dominant-baseline", "middle").attr("fill", e.L.color).attr("font-size", 12).attr("font-weight", 600).text(bandLabel(e.L.b)));
  return svg.node();
}
```

<div class="card" data-chart="fade" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
fadeChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">Typical (median) plays per album, by the five-year group of lists, on a log scale: each gridline is about double or two and a half times the one below, so the long tail stays visible. A line stops where the group's lists no longer all have that many years behind them. Plays are adjusted to a typical year of KEXP airplay.</p>

### Most albums are still played, but lightly

The albums are not forgotten. On the 2001 to 2015 lists, ${pct(playedNow(old15))} of the albums got at least one play in 2025, but only ${pct(d3.mean(old15, (a) => at(a, 2025) >= 10 ? 1 : 0))} got ten or more. Naturally, the younger the list, the more of its albums are still being played, since they've had less time to leave rotation. That isn't the same as fading slowly, as the newer lists show in their first year.

```js
function stillChart() {
  const width = 880, h = 300, m = {l: 48, r: 12, t: 26, b: 44};
  const data = BANDS.map((b, i) => { const l = albums.filter((a) => a.year >= b[0] && a.year <= Math.min(b[1], 2024)); return {label: b[1] === 2025 ? "2021–24" : bandLabel(b), n: l.length, any: 100 * playedNow(l), ten: 100 * d3.mean(l, (a) => at(a, 2025) >= 10 ? 1 : 0)}; });
  const x0 = d3.scaleBand(data.map((d) => d.label), [m.l, width - m.r]).padding(0.28), x1 = d3.scaleBand(["any", "ten"], [0, x0.bandwidth()]).padding(0.08);
  const y = d3.scaleLinear([0, 100], [h - m.b, m.t]);
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE).attr("role", "img").attr("aria-label", "Share of albums from each group of lists that were played in 2025: most were played at least once, far fewer ten or more times.");
  [0, 25, 50, 75, 100].forEach((v) => {
    svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", v === 0 ? "#4a4a46" : GRID);
    svg.append("text").attr("x", m.l - 8).attr("y", y(v)).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MUTED).attr("font-size", 12).text(`${v}%`);
  });
  data.forEach((d) => {
    [["any", PURPLE], ["ten", TEAL]].forEach(([k, c]) => {
      svg.append("rect").attr("x", x0(d.label) + x1(k)).attr("width", x1.bandwidth()).attr("y", y(d[k])).attr("height", y(0) - y(d[k])).attr("rx", 2).attr("fill", c);
      svg.append("text").attr("x", x0(d.label) + x1(k) + x1.bandwidth() / 2).attr("y", y(d[k]) - 6).attr("text-anchor", "middle").attr("fill", FG).attr("font-size", 12).attr("font-weight", 600).text(`${f0(d[k])}%`);
    });
    svg.append("text").attr("x", x0(d.label) + x0.bandwidth() / 2).attr("y", h - 22).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text(d.label);
    svg.append("rect").attr("x", x0(d.label)).attr("width", x0.bandwidth()).attr("y", m.t).attr("height", h - m.t - m.b).attr("fill", "transparent")
      .on("pointerenter pointermove", (event) => tip.show(event, `<b>${d.label} lists</b> · ${d.n} albums<br>Played in 2025: <b>${f0(d.any)}%</b><br>Ten or more plays: <b>${f0(d.ten)}%</b>`)).on("pointerleave", (event) => tip.hide(event));
  });
  const wrap = document.createElement("div");
  wrap.append(legend([["Played at least once in 2025", PURPLE], ["Played ten or more times", TEAL]]), svg.node());
  return wrap;
}
```

<div class="card" data-chart="still" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
stillChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">Share of the albums on each group of lists, by the year they first made a list. The 2025 list is left out because its albums are still in their list year.</p>

### The ones that last

A few albums are still on the air in numbers, years later. Among the 2001 to 2015 lists, these were played the most in 2025:

```js
miniTable(["Album", "List year", "Finish", "Plays in 2025", "Plays in list year"], survivors.map((a) => [`<b>${esc(a.artist)}</b> — ${esc(a.album)}`, a.year, `No. ${a.rank}`, a.raw[24].toLocaleString(), f0(at(a, a.year))]))
```

Mint Royale's *On the Ropes* is played mostly for one song, "Show Me", known to KEXP listeners as "The Friday Song". Most of the rest are the albums you'd expect to stay: LCD Soundsystem, M83, OutKast.

### Late bloomers

It is rare for an album to find its biggest audience after the list. Of the ${bestLater.length.toLocaleString()} albums on the 2001 to 2020 lists with 150 or more plays, only ${bloomers.length} had their busiest year three or more years afterward:

```js
miniTable(["Album", "List year", "Busiest year", "Plays that year"], bloomers.slice(0, 6).map((d) => [`<b>${esc(d.a.artist)}</b> — ${esc(d.a.album)}`, d.a.year, d.best, f0(at(d.a, d.best))]))
```

### Finishing high pays off

Where an album finished on its list says a lot about how much it was played, in the list year and for years afterward. The table compares each album with the middle album on the same list, so a list's own strength cancels out.

```js
miniTable(["Finish on the list", "Albums", "List-year plays vs the middle album", "Next five years vs the middle album", "Played in 2025"], RANK_BANDS.map((d) => [d.label, d.n.toLocaleString(), `${x2(d.y0)}×`, `${x2(d.y5)}×`, pct(d.now)]))
```

An album that finishes in the top ten gets about ${f1(RANK_BANDS[0].y0)} times the plays of the middle album on its list in the list year, and about ${f1(RANK_BANDS[0].y5)} times over the next five years. Nearly all of them (${pct(RANK_BANDS[0].now)}) were still played in 2025, against ${pct(RANK_BANDS[4].now)} of the albums that finished 76th or lower.

### Bands, solo men and solo women

"Who's on the list?" showed how many albums came from bands, solo men and solo women. How much were those albums played? Measured the same way:

```js
miniTable(["", "Albums", "List-year plays vs the middle album", "Next five years vs the middle album", "Played in 2025"], GROUPS.map((d) => [d.label, d.n.toLocaleString(), `${x2(d.y0)}×`, `${x2(d.y5)}×`, pct(d.now)]))
```

Bands and solo women are about even with the middle album; albums by solo men get somewhat less airplay (${x2(GROUPS[1].y5)}× over five years). Solo women's albums are the most likely to still be on the air in 2025 (${pct(GROUPS[2].now)}, against ${pct(GROUPS[0].now)} for bands and ${pct(GROUPS[1].now)} for solo men). Part of that lead is age: solo women's albums tend to be newer, and from their list years alone you would expect ${pct(GROUPS[2].expected)} of them to be still played (${pct(GROUPS[0].expected)} for bands, ${pct(GROUPS[1].expected)} for solo men). They still lead, by less than it looks. This is airplay, not taste, and these gaps are small next to the gap between a No. 1 finish and a No. 80 finish.

### Which lists lasted?

Raw play counts make the older lists look much stronger: the typical album on the 2003 to 2005 lists got ${f0(meanOf(2003, 2005, "median"))} plays in the five years after its list year, against ${f0(meanOf(2016, 2020, "median"))} for the 2016 to 2020 lists. But KEXP changed too. It now spreads about the same number of plays over many more albums, so nearly every album gets fewer. To allow for that, I measure each list against albums from the same year that didn't make it: the 100 new albums KEXP played most that never appeared on any listener list. A list scores above 1.00 when its albums outplayed that group, over the next five years, by more than the average list did.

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

<p style="font-size:13px;color:var(--theme-foreground-muted);margin-top:10px;">For each list year: the typical (median) list album's plays in the five calendar years after, divided by the same figure for the comparison albums, and then by the average of that across 2003 to 2020. The comparison albums are the 100 that KEXP played most in that year among new albums that never made a list (first played that year or the year before, with at least three different songs). The chart starts in 2003 because KEXP's records begin in April 2001, which makes older albums look new before then. The 2021 to 2025 lists don't yet have five years behind them.</p>

In the five years after, the typical album on the 2003 to 2015 lists got about ${f1(meanOf(2003, 2015, "times"))} times the plays of the typical comparison album, and on the 2016 to 2020 lists about ${f1(meanOf(2016, 2020, "times"))} times. So most of the lists held up about equally well, and the big gap in raw plays is largely the station spreading its airplay wider. The later lists did hold up less well even allowing for that, mostly 2018 to 2020, with ${weakest.year} the lowest. That fits the faster first-year fade shown above. The data shows the pattern, not the reason, and a different comparison group would give somewhat different figures.

2007 stands out as the strongest list. <i>Sound of Silver</i>, <i>In Rainbows</i>, <i>Neon Bible</i>, and <i>Boxer</i> all stayed on the air, and the typical album on that list kept more of its plays the next year than on the lists around it. 2008 looks low mostly because KEXP's other new albums that year were played unusually often. Its list included lasting albums too, such as MGMT's <i>Oracular Spectacular</i> and The Helio Sequence's <i>Keep Your Eyes Ahead</i>.

<div style="border-left:3px solid #58cec8; padding:0.85rem 1.25rem; margin:1.25rem 0 0;">
  <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.04em; color:var(--theme-foreground-faint); margin-bottom:0.4rem;">Note from John</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);"><b>How a play is matched to an album.</b> KEXP's playlist usually names the album, and that settles it. When it names a single, an EP or a live session, or nothing at all, I try to match the artist and song to the album the song belongs to. So a play of "Smells Like Teen Spirit" counts toward <i>Nevermind</i>, even when it was played from a box set or greatest-hits album that also contains it. Only the standard version of a song counts. Radio, single and clean edits like "Rusty Cage (edit)" count, as do remasters. Live, remix, demo, acoustic and instrumental versions don't, unless that version is what's on the album. Extra songs from a deluxe or expanded edition of the same album can count too.</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);margin-top:0.7rem;">Here's what these charts can't tell us. Airplay is a DJ's choice, shaped by new releases, themes and a station's own habits, so a fading album may be one listeners still love. KEXP's records have gaps: none before April 2001, and a spot check of old playlist pages from 2003 to 2006 found about 3 in every 1,000 plays missing, so the counts are close, not exact. A play is matched to an album by KEXP's identifiers, names and track listings, so a song that appears on several releases can still be credited to the wrong one. And the lists are listeners' favorites, so this describes what one indie-leaning public radio audience loves and what its radio station played, not music in general.</div>
</div>


```js
addExpandButtons((id) => id === "hero" ? heroUI.mode : undefined);
```

<style>
.mt { border-collapse: collapse; width: 100%; max-width: 920px; font-size: 14px; font-family: var(--sans-serif); }
.mt th { text-align: left; color: var(--theme-foreground-muted); font-weight: 500; font-size: 12.5px; padding: 6px 12px 6px 0; border-bottom: 1px solid var(--theme-foreground-faint); vertical-align: bottom; }
.mt td { padding: 7px 12px 7px 0; border-bottom: 1px solid var(--theme-foreground-fainter); vertical-align: top; }
.mt th.n, .mt td.n { text-align: right; white-space: nowrap; }
.mt tr:last-child td { border-bottom: 0; }
</style>
