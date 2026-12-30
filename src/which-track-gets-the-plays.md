---
title: Which track gets the plays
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

# Which track gets the plays?

```js
import {makeTooltip} from "./components/tooltip.js";
import {addExpandButtons} from "./components/expand.js";
```

```js
const rows = await FileAttachment("data/track_plays_2001_2025.csv").csv();
```

```js
// ---- Palette: purple leads every hero chart; teal and gold mark smaller categories. ----
const PURPLE = "#9c57f3", TEAL = "#58cec8", GOLD = "#d6b45b", BLUE = "#6fa8ff", SILVER = "#b8b6ae";
const FG = "#f0efec", MID = "#c9c8c3", MUTED = "#898781", GRID = "#2c2c2a", SURFACE = "#1a1a19";
const SVG_STYLE = "max-width:100%;height:auto;display:block;font-family:var(--sans-serif);";
const tip = makeTooltip({minWidth: 150, maxWidth: 280});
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
```

```js
// ---- data prep: one object per album ----
const albums = d3.groups(rows, (r) => r.release_group_id).map(([rg, t]) => {
  t.sort((a, b) => +a.track - +b.track);
  const counts = t.map((r) => +r.plays), total = d3.sum(counts);
  return {rg, artist: t[0].artist, album: t[0].album, year: +t[0].list_year, rank: +t[0].rank, n: counts.length, 
    counts, total, days: t.map((r) => ({day: r.top_day, share: +r.top_day_share})), titles: t.map((r) => r.title), secs: t.map((r) => r.seconds ? +r.seconds : null)};
});
// the comparison set: albums of ordinary length with enough plays to show a shape
const MIN_PLAYS = 30, MIN_TRACKS = 8, MAX_TRACKS = 16, TABLE_PLAYS = 100, LAST_POS = 14;
const SET = albums.filter((a) => a.total >= MIN_PLAYS && a.n >= MIN_TRACKS && a.n <= MAX_TRACKS);
const rel = (a, i) => a.counts[i] / (a.total / a.n);
const shareOfTop = (a, i, extreme) => { const v = extreme(a.counts); return a.counts[i] === v ? 1 / a.counts.filter((c) => c === v).length : 0; };
function position(list, idx) {
  return {n: list.length,
    typical: d3.median(list, (a) => rel(a, idx(a))),
    most: 100 * d3.mean(list, (a) => shareOfTop(a, idx(a), d3.max)),
    least: 100 * d3.mean(list, (a) => shareOfTop(a, idx(a), d3.min)),
    never: 100 * d3.mean(list, (a) => a.counts[idx(a)] === 0 ? 1 : 0),
    even: 100 * d3.mean(list, (a) => 1 / a.n)};
}
const POS = d3.range(1, LAST_POS + 1).map((k) => ({label: String(k), name: `Track ${k}`, ...position(SET.filter((a) => a.n >= k), () => k - 1)}));
const CLOSER = {label: "Closer", name: "Closing track", closer: true, ...position(SET, (a) => a.n - 1)};
const BANDS = [[2001, 2005], [2006, 2010], [2011, 2015], [2016, 2020], [2021, 2025]];
const bandKey = (b) => b.join("–");
const byBand = BANDS.map((b) => { const l = SET.filter((a) => a.year >= b[0] && a.year <= b[1]); return {key: bandKey(b), n: l.length, t1: position(l, () => 0), t2: position(l, () => 1), t3: position(l, () => 2), close: position(l, (a) => a.n - 1)}; });
const PLAYED = albums.filter((a) => a.total >= MIN_PLAYS);
const complete = (a) => a.counts.every((c) => c > 0);
const completeShare = (lo, hi) => { const l = PLAYED.filter((a) => a.n >= lo && a.n <= hi); return 100 * l.filter(complete).length / l.length; };
const S = {
  nAlbums: albums.length, plays: d3.sum(albums, (a) => a.total), nSet: SET.length, nPlayed: PLAYED.length,
  nComplete: PLAYED.filter(complete).length, completePct: 100 * PLAYED.filter(complete).length / PLAYED.length,
  topShare: 100 * d3.median(PLAYED, (a) => d3.max(a.counts) / a.total),
  t1: POS[0], t2: POS[1], t3: POS[2], close: CLOSER
};
const f0 = (v) => v.toFixed(0), x2 = (v) => v.toFixed(2).replace(/0$/, "");
```

<div style="border-left:3px solid #58cec8; padding:0.85rem 1.25rem; margin:1.25rem 0;">
  <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.04em; color:var(--theme-foreground-faint); margin-bottom:0.4rem;">Note from John</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);">A favorite album is not played evenly. This page counts every time KEXP played a song from an album on the 2001 to 2025 listener lists, in KEXP's play records for 2001 through 2025: ${S.plays.toLocaleString()} plays across ${S.nAlbums.toLocaleString()} albums. Each play is matched by song title to a track on one standard edition of the album, whatever it was played from: the album itself, a single, an EP, a greatest hits set, or a soundtrack. Radio, single, and clean edits count. Remixes, live takes, demos, and other special versions don't, and neither do bonus tracks that aren't on the standard edition. Plays are airplay: what DJs chose to put on the air, which is not the same as what listeners love most. Play records come from an independent archive of KEXP's playlists, as used in "Which albums survive?", which counts a little differently, so the totals don't match exactly; track listings are from <a href="https://musicbrainz.org/">MusicBrainz</a>. Details are in Data Notes.</div>
</div>

<p class="phone-note">On a phone? Tap a bar or row to see its details. These charts have more room on a laptop or tablet.</p>

## Where the plays go

Each bar is a position in the running order, from the opening song to the 14th, with the closing song set apart on the right. The first view shows how many plays the song in that position typically gets, compared with an average song on the same album: 1.0 is average. Switch to see how often each position holds an album's most played song, or its least played.

```js
const heroUI = {mode: ["typical", "most", "least"].includes(new URLSearchParams(location.search).get("mode")) ? new URLSearchParams(location.search).get("mode") : "typical"};
function heroChart() {
  const width = 880, h = 340, m = {l: 48, r: 12, t: 26, b: 42};
  const wrap = document.createElement("div"), holder = document.createElement("div");
  const data = [...POS, CLOSER];
  function draw(mode) {
    heroUI.mode = mode;
    holder.innerHTML = "";
    const typical = mode === "typical";
    const top = typical ? Math.ceil(d3.max(data, (d) => d.typical) * 2 + 0.2) / 2 : Math.ceil(d3.max(data, (d) => Math.max(d[mode], d.even)) / 5 + 0.4) * 5;
    const x = d3.scaleBand([...POS.map((d) => d.label), "gap", "Closer"], [m.l, width - m.r]).padding(0.18);
    const y = d3.scaleLinear([0, top], [h - m.b, m.t]);
    const fmt = (v) => typical ? `${x2(v)}×` : `${f0(v)}%`;
    const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE)
      .attr("role", "img").attr("aria-label", "Bar chart by track position. The second song gets the most plays and is most often the album's most played; plays fall steadily after that, and the closing song is down with the last tracks.");
    y.ticks(5).forEach((v) => {
      svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", v === 0 ? "#4a4a46" : GRID);
      svg.append("text").attr("x", m.l - 8).attr("y", y(v)).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MUTED).attr("font-size", 12).text(typical ? `${v}×` : `${v}%`);
    });
    data.forEach((d) => {
      const v = d[mode];
      svg.append("rect").attr("x", x(d.label)).attr("width", x.bandwidth()).attr("y", y(v)).attr("height", y(0) - y(v)).attr("rx", 2).attr("fill", d.closer ? TEAL : PURPLE);
      svg.append("text").attr("x", x(d.label) + x.bandwidth() / 2).attr("y", Math.min(y(v), typical ? y(v) : y(Math.max(v, d.even))) - 6).attr("text-anchor", "middle").attr("fill", FG).attr("font-size", 11.5).attr("font-weight", 600).text(fmt(v));
      if (!typical) svg.append("line").attr("x1", x(d.label) - 2).attr("x2", x(d.label) + x.bandwidth() + 2).attr("y1", y(d.even)).attr("y2", y(d.even)).attr("stroke", SILVER).attr("stroke-width", 2).attr("stroke-dasharray", "4 3");
      svg.append("text").attr("x", x(d.label) + x.bandwidth() / 2).attr("y", h - 24).attr("text-anchor", "middle").attr("fill", d.closer ? MID : MUTED).attr("font-size", 12).text(d.label);
      const html = `<b>${d.name}</b> · ${d.n.toLocaleString()} albums<br>Typical plays: <b>${x2(d.typical)}×</b> an average song<br>Most played song on <b>${d.most.toFixed(1)}%</b><br>Least played on <b>${d.least.toFixed(1)}%</b><br>Never played on <b>${d.never.toFixed(1)}%</b><br><span style="color:#898781">An equal chance would be ${d.even.toFixed(1)}%</span>`;
      svg.append("rect").attr("x", x(d.label) - 3).attr("width", x.bandwidth() + 6).attr("y", m.t).attr("height", h - m.t - m.b).attr("fill", "transparent")
        .on("pointerenter pointermove", (event) => tip.show(event, html)).on("pointerleave", (event) => tip.hide(event));
    });
    if (typical) svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(1)).attr("y2", y(1)).attr("stroke", SILVER).attr("stroke-width", 1.5).attr("stroke-dasharray", "4 3").attr("pointer-events", "none");
    svg.append("text").attr("x", (m.l + x(String(LAST_POS))) / 2).attr("y", h - 6).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text("Position in the running order");
    holder.append(legend([["By position", PURPLE], ["Closing song", TEAL], [typical ? "An average song on the same album" : "If every song had an equal chance", SILVER, true]]), svg.node());
  }
  wrap.append(toggleBar([["typical", "Typical plays"], ["most", "How often it's the most played"], ["least", "How often it's the least played"]], heroUI.mode, draw), holder);
  draw(heroUI.mode);
  return wrap;
}
```

<div class="card" data-chart="hero" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
heroChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);">${S.nSet.toLocaleString()} albums with ${MIN_TRACKS} to ${MAX_TRACKS} tracks and at least ${MIN_PLAYS} plays. "Typical" is the middle (median) album. The closing song is also counted in its numbered position. Later positions exist on fewer albums (hover for the count). When songs tie for most or least played, they share the credit. A few big songs pull an album's average up, so most positions sit below 1.0. The pattern is the same on albums of one length: on the ${SAME[10].n} albums with ten tracks, the second song gets ${x2(SAME[10].t2)} times an average song and the closer ${x2(SAME[10].close)} times; on the ${SAME[12].n} with twelve, ${x2(SAME[12].t2)} times and ${x2(SAME[12].close)} times.</p>

## Look up an album

Type an artist or album to see its plays song by song.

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
    const max = d3.max(a.counts) || 1, avg = a.total / a.n;
    const time = (s) => s == null ? "" : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    out.innerHTML = `<div style="font-size:16px;color:#f0efec"><b>${esc(a.artist)}</b> — ${esc(a.album)}</div>
      <div style="font-size:13px;color:#898781;margin:2px 0 10px">No. ${a.rank} on the ${a.year} list · ${a.total.toLocaleString()} plays, 2001–2025</div>
      ${a.counts.map((c, i) => `<div class="al-row" title="${esc(a.titles[i])}: ${c} plays, ${avg ? (c / avg).toFixed(2) : 0}× an average song on this album"><span class="al-n">${i + 1}</span><span class="al-title">${esc(a.titles[i])} <span class="al-time">${time(a.secs[i])}</span></span><span class="al-bar"><span style="width:${(100 * c / max).toFixed(1)}%"></span></span><b class="al-c">${c ? c.toLocaleString() : "—"}</b></div>`).join("")}`;
  }
  input.addEventListener("input", () => { const a = byLabel.get(input.value); if (a) show(a); });
  input.addEventListener("focus", () => input.select());
  rnd.onclick = () => { const a = PLAYED[Math.floor(Math.random() * PLAYED.length)]; input.value = labelOf(a); show(a); };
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

The chart above shows the whole picture. The sections below unpack it: the openers, the closers, the albums with no filler and the ones that live on a single song.

```js
statTiles([
  {label: "Track 2", value: `${f0(S.t2.most)}%`, caption: `of albums have it as their most played song, more than any other position. An equal chance would be ${f0(S.t2.even)}%.`},
  {label: "The closing song", value: `${x2(S.close.typical)}×`, caption: `the plays of an average song, for the typical album. On ${f0(S.close.never)}% of albums it has never been played.`},
  {label: "Every song played", value: `${f0(S.completePct)}%`, caption: `${S.nComplete.toLocaleString()} of the ${S.nPlayed.toLocaleString()} albums with at least ${MIN_PLAYS} plays have had every track on the air at least once. Only ${f0(100 * PLAYED.filter((a) => a.counts.every((c) => c >= 3)).length / PLAYED.length)}% have had every track played three times or more.`}
])
```

### The second song is the sweet spot

The typical second song gets ${x2(S.t2.typical)}× the plays of an average song on its album, ahead of the opener (${x2(S.t1.typical)}×) and the third (${x2(S.t3.typical)}×). It is the most played song on ${f0(S.t2.most)}% of albums, against ${f0(S.t1.most)}% for the opener, and the least played on only ${f0(S.t2.least)}%. Taken together, the first three songs get about ${f0(FIRST3.share)}% of an album's plays; an even split would give them ${f0(FIRST3.even)}%.

### Openers have slipped on newer lists

Split by when an album made the list, the second song holds its lead in every five-year group. The opener doesn't: it ran above an average song on the 2001 to 2015 lists and below it on the lists since. Short intro tracks aren't the explanation: leave out openers under two minutes and the typical opener still falls, from ${x2(OPEN.early)}× on the 2001 to 2015 lists to ${x2(OPEN.late)}× since.

```js
// the same comparison with openers under two minutes left out
const OPEN = (() => { const l = SET.filter((a) => a.secs[0] >= 120); const m = (test) => d3.median(l.filter(test), (a) => rel(a, 0)); return {early: m((a) => a.year <= 2015), late: m((a) => a.year > 2015)}; })();
```

```js
function periodChart() {
  const width = 880, h = 300, m = {l: 48, r: 110, t: 18, b: 34};
  const x = d3.scalePoint(byBand.map((b) => b.key), [m.l + 24, width - m.r]);
  const y = d3.scaleLinear([0, Math.ceil(d3.max(byBand, (b) => b.t2.typical) * 2 + 0.2) / 2], [h - m.b, m.t]);
  const SERIES = [["t2", "Track 2", PURPLE], ["t1", "Track 1", GOLD], ["t3", "Track 3", BLUE], ["close", "Closer", TEAL]];
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE)
    .attr("role", "img").attr("aria-label", "Typical plays for the first three songs and the closing song, by five-year group of lists. The second song stays highest; the first falls below average on newer lists.");
  y.ticks(5).forEach((v) => {
    svg.append("line").attr("x1", m.l).attr("x2", width - m.r + 12).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", v === 0 ? "#4a4a46" : GRID);
    svg.append("text").attr("x", m.l - 8).attr("y", y(v)).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MUTED).attr("font-size", 12).text(`${v}×`);
  });
  svg.append("line").attr("x1", m.l).attr("x2", width - m.r + 12).attr("y1", y(1)).attr("y2", y(1)).attr("stroke", SILVER).attr("stroke-dasharray", "4 3");
  byBand.forEach((b) => svg.append("text").attr("x", x(b.key)).attr("y", h - 10).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text(b.key));
  // end labels, nudged apart so close lines stay readable
  const ends = SERIES.map(([k, name, color]) => ({name, color, y: y(byBand[4][k].typical), v: byBand[4][k].typical})).sort((a, b) => a.y - b.y);
  ends.forEach((e, i) => { if (i && e.y - ends[i - 1].y < 15) e.y = ends[i - 1].y + 15; });
  ends.forEach((e) => svg.append("text").attr("x", width - m.r + 18).attr("y", e.y).attr("dominant-baseline", "middle").attr("fill", e.color).attr("font-size", 12.5).attr("font-weight", 600).text(`${e.name} ${x2(e.v)}×`));
  SERIES.forEach(([k, name, color]) => {
    svg.append("path").attr("d", d3.line().x((b) => x(b.key)).y((b) => y(b[k].typical))(byBand)).attr("fill", "none").attr("stroke", color).attr("stroke-width", 2.5);
    byBand.forEach((b) => {
      svg.append("circle").attr("cx", x(b.key)).attr("cy", y(b[k].typical)).attr("r", 4).attr("fill", color).attr("stroke", SURFACE).attr("stroke-width", 1.5);
      const html = `<b>${name}</b>, ${b.key} lists<br>Typical plays: <b>${x2(b[k].typical)}×</b><br>Most played on ${f0(b[k].most)}% of ${b.n} albums`;
      svg.append("circle").attr("cx", x(b.key)).attr("cy", y(b[k].typical)).attr("r", 12).attr("fill", "transparent")
        .on("pointerenter pointermove", (event) => tip.show(event, html)).on("pointerleave", (event) => tip.hide(event));
    });
  });
  return svg.node();
}
```

<div class="card" data-chart="periods" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
periodChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);">Typical (median) plays compared with an average song on the same album, by the five-year group of lists an album first appeared on. The same comparison set as the first chart. The data shows the change, not the reason for it; newer albums have also had less time to collect plays.</p>

### Opening with a bang(er)

Not every opener is a warm-up. The opening song is the most played on ${f0(S.t1.most)}% of albums, and on some it takes most of the plays. These are the albums where it has the largest share.

```js
albumTable(BIG.filter((a) => topIdx(a) === 0).sort((a, b) => topShare(b) - topShare(a)).slice(0, 10), [
  {head: "The song", get: (a) => a.titles[0]},
  {head: "Album plays", num: true, get: (a) => a.total.toLocaleString()},
  {head: "That song's share", num: true, get: (a) => `${f0(100 * topShare(a))}%`}
])
```

### The long goodbye

The closing song is the one most often left behind. On ${f0(S.close.never)}% of these albums it has never been played at all, compared with ${f0(NEVER_OTHER)}% for songs elsewhere in the running order. Closers also tend to run long: ${LEN.longPct}% of them are over five minutes, against ${LEN.otherPct}% of other songs. Length is only part of it. Among songs under four minutes, a typical closer gets ${x2(LEN.shortClose)}× an average song and a typical non-closer ${x2(LEN.shortOther)}×. Nor is it just that late songs get less: on these albums the second-to-last song gets ${x2(PENULT)}× an average song, and the closer ${x2(S.close.typical)}×.

```js
const NEVER_OTHER = 100 * d3.sum(SET, (a) => a.counts.slice(0, -1).filter((c) => c === 0).length) / d3.sum(SET, (a) => a.n - 1);
const LEN = (() => {
  const t = SET.flatMap((a) => a.counts.map((c, i) => ({closer: i === a.n - 1, secs: a.secs[i], rel: rel(a, i)}))).filter((d) => d.secs);
  const close = t.filter((d) => d.closer), other = t.filter((d) => !d.closer);
  const long = (l) => f0(100 * l.filter((d) => d.secs > 300).length / l.length);
  return {longPct: long(close), otherPct: long(other), shortClose: d3.median(close.filter((d) => d.secs < 240), (d) => d.rel), shortOther: d3.median(other.filter((d) => d.secs < 240), (d) => d.rel)};
})();
```

```js
// figures quoted in the text: albums of one length, the first three songs' share, the second-to-last song
const SAME = Object.fromEntries([10, 12].map((n) => { const l = SET.filter((a) => a.n === n); return [n, {n: l.length, t2: d3.median(l, (a) => rel(a, 1)), close: d3.median(l, (a) => rel(a, n - 1))}]; }));
const FIRST3 = {share: 100 * d3.mean(SET, (a) => d3.sum(a.counts.slice(0, 3)) / a.total), even: 100 * d3.mean(SET, (a) => 3 / a.n)};
const PENULT = d3.median(SET, (a) => rel(a, a.n - 2));
```

```js
// a small table inside a dark card
function albumTable(list, cols) {
  const card = document.createElement("div");
  card.className = "card";
  card.style.cssText = "background:#1a1a19;padding:1rem 1.25rem;max-width:900px;margin:0 auto;overflow-x:auto;";
  card.innerHTML = `<table class="wt"><thead><tr><th>Album</th>${cols.map((c) => `<th class="${c.num ? "num" : ""}">${c.head}</th>`).join("")}</tr></thead><tbody>${list.map((a) => `<tr><td><b>${esc(a.artist)}</b> — ${esc(a.album)} <span class="wt-dim">${a.year}</span></td>${cols.map((c) => `<td class="${c.num ? "num" : ""}">${esc(c.get(a))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  return card;
}
const BIG = SET.filter((a) => a.total >= TABLE_PLAYS);
const evenness = (a) => d3.min(a.counts) / (a.total / a.n);
const topShare = (a) => d3.max(a.counts) / a.total;
const topIdx = (a) => d3.maxIndex(a.counts);
```

### All killer, no filler

Shorter albums are far more likely to have every song played: ${f0(completeShare(1, 9))}% of albums with nine tracks or fewer, ${f0(completeShare(10, 11))}% with ten or eleven, ${f0(completeShare(12, 13))}% with twelve or thirteen and ${f0(completeShare(14, 99))}% with fourteen or more. A stricter test is how much the least played song gets. On these albums, even the quietest track holds up.

```js
albumTable(BIG.slice().sort((a, b) => evenness(b) - evenness(a)).slice(0, 10), [
  {head: "Tracks", num: true, get: (a) => a.n},
  {head: "Plays", num: true, get: (a) => a.total.toLocaleString()},
  {head: "Least played song, vs average", num: true, get: (a) => `${evenness(a).toFixed(2)}×`}
])
```

<p style="font-size:13px;color:var(--theme-foreground-muted);">Albums with ${MIN_TRACKS} to ${MAX_TRACKS} tracks and at least ${TABLE_PLAYS} plays, ranked by the plays of their least played song compared with the album's average song.</p>

### One song to rule them all

For the typical album with at least ${MIN_PLAYS} plays, the most played song accounts for ${f0(S.topShare)}% of them. At the far end, one song is nearly the whole story.

```js
albumTable(BIG.slice().sort((a, b) => topShare(b) - topShare(a)).slice(0, 10), [
  {head: "The song", get: (a) => a.titles[topIdx(a)]},
  {head: "Album plays", num: true, get: (a) => a.total.toLocaleString()},
  {head: "That song's share", num: true, get: (a) => `${f0(100 * topShare(a))}%`}
])
```

### Songs with a standing appointment

A few songs belong to a day of the week. Mint Royale's "Show Me" is the clearest case: DJs call it the Friday Song, and it accounts for most of the plays on its album. These songs have at least ${TABLE_PLAYS} plays, with ${f0(100 * DAY_SHARE)}% or more of them on one weekday (an even spread would be about 14%).

```js
const DAY_SHARE = 0.6;
const ritual = albums.flatMap((a) => a.counts.map((c, i) => ({...a, song: a.titles[i], songPlays: c, day: a.days[i].day, dayShare: a.days[i].share}))).filter((s) => s.songPlays >= TABLE_PLAYS && s.dayShare >= DAY_SHARE).sort((a, b) => b.dayShare - a.dayShare);
```

```js
albumTable(ritual, [
  {head: "The song", get: (a) => a.song},
  {head: "Plays", num: true, get: (a) => a.songPlays.toLocaleString()},
  {head: "Day", get: (a) => a.day},
  {head: "Share on that day", num: true, get: (a) => `${f0(100 * a.dayShare)}%`}
])
```

### Worth the wait

Sometimes the song that takes over is buried deep. These are the albums where a song from the eighth spot or later has the largest share of plays.

```js
albumTable(BIG.filter((a) => topIdx(a) >= 7).sort((a, b) => topShare(b) - topShare(a)).slice(0, 10), [
  {head: "The song", get: (a) => a.titles[topIdx(a)]},
  {head: "Track", num: true, get: (a) => `${topIdx(a) + 1} of ${a.n}`},
  {head: "That song's share", num: true, get: (a) => `${f0(100 * topShare(a))}%`}
])
```

<div style="border-left:3px solid #58cec8; padding:0.85rem 1.25rem; margin:1.25rem 0;">
  <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.04em; color:var(--theme-foreground-faint); margin-bottom:0.4rem;">Note from John</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);">Here's what these charts can't tell us. Why a song gets played: whether it was a single, how long it is, whether the lyrics can go on the air, what a DJ happened to love. A song that was never played here is not a bad song; it may simply never have come up. Each album is compared against one standard edition, so a release with a different running order, a hidden track or bonus songs can look different from the copy on your shelf. Special versions are spotted from how KEXP's playlist labels them, so an unlabeled one can slip through. And these are albums KEXP listeners put on their favorites lists, so this says nothing about records that didn't make it.</div>
</div>

<p style="font-size:12px; line-height:1.5; color:var(--theme-foreground-faint);">A note on the data: KEXP's own play records have some gaps. They start in April 2001, and a spot check of old playlist pages from 2003 to 2006 found about 3 in every 1,000 plays missing. A larger hole affects Sufjan Stevens, so songs from <em>Illinois</em> and <em>Seven Swans</em> look less played than they were.</p>

```js
addExpandButtons((id) => id === "hero" ? heroUI.mode : undefined);
```

<style>
main > h2 { margin-top: 56px; }
main > h3 { margin-top: 44px; }
.al-row { display: grid; grid-template-columns: 1.6rem minmax(0, 45%) 1fr 3.2rem; gap: .6rem; align-items: center; padding: 3px 0; font-size: 13.5px; color: #dcdcd6; }
.al-n { color: #898781; text-align: right; }
.al-title { overflow-wrap: anywhere; line-height: 1.3; }
.al-time { color: #898781; font-size: 12px; }
.al-bar { position: relative; height: 16px; background: rgba(128,128,128,.12); border-radius: 3px; }
.al-bar span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 3px; background: #9c57f3; }
.al-c { text-align: right; font-weight: 600; }
.wt { width: 100%; font-size: 13px; border-collapse: collapse; margin: 0; max-width: none; }
.wt th { text-align: left; color: #898781; font-weight: 500; border-bottom: 1px solid #44433f; padding: 4px 8px; }
.wt td { color: #dcdcd6; padding: 5px 8px; border-bottom: 1px solid rgba(128,128,128,.15); vertical-align: top; }
.wt .num { text-align: right; white-space: nowrap; }
.wt-dim { color: #898781; font-size: 12px; }
</style>
