---
title: Predicting KEXP's 2026 list (opening picture)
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
  // ?part=<name>: show only that section (the post embeds the three sections one at a time)
  (function () {
    var p = new URLSearchParams(location.search).get("part");
    if (!p || !/^[a-z]+$/.test(p)) return;
    var s = document.createElement("style");
    s.textContent = 'html main > *:not([data-part="' + p + '"]) { display: none !important; }';
    document.head.appendChild(s);
  })();
  </script>
---

# Predicting KEXP's 2026 list

<p class="standalone-only">The opening picture for <a href="https://digmeoutliers.com/predicting-kexps-2026-list/">Predicting KEXP's 2026 list</a>: one dot for each album on the ballot. A forecast made before the results, not the list itself.</p>

```js
import {makeTooltip} from "./components/tooltip.js";
import {addExpandButtons} from "./components/expand.js";
```

```js
const albums = await FileAttachment("data/forecast_2026_albums.csv").csv({typed: false});
const tiers = await FileAttachment("data/forecast_2026_tiers.csv").csv({typed: true});
```

```js
// ---- same picture as the still image (content-drafts/make_forecast_hero.py): a sunflower spiral, best chance at the centre ----
const STYLE = {"Near-lock": ["#f0e6ff", 19], "Likely": ["#c095fa", 18], "Toss-up": ["#9c57f3", 17], "Long shot": ["#66399f", 15.5], "Remote": ["#382a50", 14]};
const RULE = {"Near-lock": "80% or more", "Likely": "50 to 80%", "Toss-up": "20 to 50%", "Long shot": "5 to 20%", "Remote": "under 5%"};
const SORTED = albums.map((r) => ({...r, chance: +r.chance})).sort((a, b) => b.chance - a.chance);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const shown = (p) => p >= 0.99 ? "99%" : p < 0.01 ? "&lt;1%" : `${Math.round(p * 100)}%`;   // as in the album table
const tip = makeTooltip({maxWidth: 240});
const state = {tier: null};   // kept across redraws

const LAYOUTS = new Map();
function layout(narrow) {
  if (LAYOUTS.has(narrow)) return LAYOUTS.get(narrow);
  // phones get a near-square frame so the dots stay big enough to tap
  const L = narrow ? {W: 1200, H: 1300, RX: 565, RY: 615, k: 0.74, gap: 5} : {W: 2400, H: 1260, RX: 1100, RY: 570, k: 1, gap: 7};
  const n = SORTED.length, golden = Math.PI * (3 - Math.sqrt(5));
  const pts = SORTED.map((r, i) => {
    const d = Math.sqrt((i + 0.5) / n), a = i * golden, [fill, rad] = STYLE[r.tier];
    return {r, fill, rad: rad * L.k, x: L.W / 2 + L.RX * d * Math.cos(a), y: L.H / 2 + L.RY * d * Math.sin(a)};
  });
  for (let pass = 0; pass < 60; pass++) {       // nudge squeezed neighbours apart
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      for (let j = i + 1; j < n; j++) {
        const q = pts[j], dx = q.x - p.x, dy = q.y - p.y, need = p.rad + q.rad + L.gap;
        if (Math.abs(dx) < need && Math.abs(dy) < need) {
          const dist = Math.hypot(dx, dy) || 0.01;
          if (dist < need) { const push = (need - dist) / dist / 2; p.x -= dx * push; p.y -= dy * push; q.x += dx * push; q.y += dy * push; }
        }
      }
    }
  }
  const out = {...L, pts};
  LAYOUTS.set(narrow, out);
  return out;
}
```

```js
function hero(width) {
  const {W, H, pts} = layout(width < 560);
  const wrap = document.createElement("div");
  const svg = d3.create("svg").attr("viewBox", [0, 0, W, H]).attr("style", "display:block;width:100%;height:auto;cursor:crosshair;")
    .attr("role", "img").attr("aria-label", `${pts.length} dots, one for each album on the 2026 ballot, coloured by the chance of making the list. The albums are listed in the searchable table lower on the page.`);
  const dots = svg.append("g").selectAll("circle").data(pts).join("circle").attr("cx", (p) => p.x).attr("cy", (p) => p.y).attr("r", (p) => p.rad).attr("fill", (p) => p.fill);
  const ring = svg.append("circle").attr("fill", "none").attr("stroke", "#ffffff").attr("stroke-width", W / 480).attr("pointer-events", "none").style("display", "none");

  let near = null;   // lookup over the dots that are lit
  const pick = (event) => {
    const node = svg.node(), [x, y] = d3.pointer(event, node), p = near.pts[near.tree.find(x, y)];
    const reach = Math.max(p.rad * 1.7, 14 / Math.min(node.getBoundingClientRect().width / W, node.getBoundingClientRect().height / H));   // at least a fingertip
    if (Math.hypot(x - p.x, y - p.y) > reach) { ring.style("display", "none"); tip.hideNow(); return; }
    ring.attr("cx", p.x).attr("cy", p.y).attr("r", p.rad + W / 300).style("display", null);
    tip.show(event, `<b>${esc(p.r.artist)}</b><br><i>${esc(p.r.album)}</i><br>Chance of making the list: <b>${shown(p.r.chance)}</b><br><span style="color:#c9c8c3">${p.r.tier}</span>`);
  };
  svg.on("pointermove", pick).on("pointerdown", pick)
    .on("pointerleave", (event) => { if (event.pointerType !== "touch") { ring.style("display", "none"); tip.hide(event); } });

  const pills = document.createElement("div");
  pills.style.cssText = "display:flex;gap:5px;flex-wrap:wrap;justify-content:center;margin:6px 8px 8px;";
  const note = document.createElement("div");
  note.style.cssText = "text-align:center;font-size:13px;line-height:1.4;color:#c9c8c3;margin:0 14px;min-height:2.8em;font-family:var(--sans-serif);";
  note.setAttribute("aria-live", "polite");

  const choices = [{tier: null, label: "All", count: pts.length}, ...tiers.map((t) => ({tier: t.tier, label: t.tier, count: t.albums}))];
  const buttons = choices.map((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = (c.tier ? `<span style="width:10px;height:10px;border-radius:50%;background:${STYLE[c.tier][0]};border:1px solid #6f6e6a;display:inline-block"></span>` : "") + `${c.label} <span style="opacity:0.65">${c.count.toLocaleString("en-US")}</span>`;
    b.onclick = () => { state.tier = state.tier === c.tier ? null : c.tier; apply(); };
    pills.append(b);
    return [c, b];
  });

  function apply() {
    const lit = pts.filter((p) => !state.tier || p.r.tier === state.tier);
    near = {pts: lit, tree: d3.Delaunay.from(lit, (p) => p.x, (p) => p.y)};
    dots.attr("opacity", (p) => !state.tier || p.r.tier === state.tier ? 1 : 0.14);
    dots.attr("fill", (p) => state.tier === "Remote" && p.r.tier === "Remote" ? "#8566c4" : p.fill);   // the darkest tier needs a lift when picked alone
    ring.style("display", "none");
    tip.hideNow();
    buttons.forEach(([c, b]) => {
      const on = state.tier === c.tier;
      b.setAttribute("aria-pressed", on);
      b.style.cssText = `display:inline-flex;align-items:center;gap:5px;font-size:12px;font-family:var(--sans-serif);border-radius:999px;padding:5px 9px;cursor:pointer;border:1px solid ${on ? "#f0efec" : "#383835"};background:${on ? "#f0efec" : "#232321"};color:${on ? "#1a1a19" : "#c9c8c3"};font-weight:${on ? 600 : 400};`;
    });
    const t = tiers.find((t) => t.tier === state.tier);
    note.innerHTML = t
      ? `<b style="color:#f0efec">${t.albums} ${t.tier.toLowerCase()} albums</b> (${RULE[t.tier]}). Nine times in ten, ${t.range_lo} to ${t.range_hi} of them make the list.`
      : `One dot for each album on the ballot. The brighter the dot, the better its chance.<br>Hover or tap a dot to see which album it is.`;
  }

  wrap.append(svg.node(), pills, note);
  apply();
  return wrap;
}
```

<div class="card" data-chart="hero" style="background:#1a1a19;border-radius:8px;padding:4px 0 12px;max-width:900px;margin:0 auto;position:relative;">

```js
resize((width) => hero(width))
```

</div>

```js
addExpandButtons();
```

<style>html[data-only] .card svg { max-height: calc(100vh - 150px); }</style>
