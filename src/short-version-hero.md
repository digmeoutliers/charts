---
title: 25 lists, the short version (opening picture)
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
const ac = await FileAttachment("data/age_and_career_2001_2025.csv").csv({typed: true});
const geo = await FileAttachment("data/geography_2001_2025.csv").csv({typed: true});
const lab = await FileAttachment("data/labels_2001_2025.csv").csv({typed: true});
const gen = await FileAttachment("data/genre_albums.csv").csv({typed: true});
const U = await Promise.all([FileAttachment("images/wrapup-hero-0.jpg").url(), FileAttachment("images/wrapup-hero-1.jpg").url(), FileAttachment("images/wrapup-hero-2.jpg").url(), FileAttachment("images/wrapup-hero-3.jpg").url(), FileAttachment("images/wrapup-hero-4.jpg").url()]);
```

```js
// ---- the figures behind each frame, worked out from the data (five-year groups of lists) ----
const GROUPS = [2001, 2006, 2011, 2016, 2021].map((from) => ({from, to: from + 4}));
const inGroup = (g) => (d) => d.list_year >= g.from && d.list_year <= g.to;
const GENRE = new Map(); for (const r of gen) if (!GENRE.has(r.release_group_id)) GENRE.set(r.release_group_id, r);
const acGenre = ac.filter((r) => GENRE.get(r.release_group_id)?.primary_cluster != null);
const share = (rows, pred) => GROUPS.map((g) => `${(100 * d3.mean(rows.filter(inGroup(g)), (d) => pred(d) ? 1 : 0)).toFixed(0)}%`);
const FACTS = [
  ["Share from the US", share(geo, (d) => d.country === "United States"), "from the US"],
  ["Share on independent labels", share(lab, (d) => d.owner_class === "Independent"), "independent"],
  ["Share with indie / alternative as the main genre", share(acGenre, (d) => GENRE.get(d.release_group_id).primary_super_genre === "Alternative Rock / Indie"), "indie / alt"],
  ["Median years into their careers", GROUPS.map((g) => String(Math.round(d3.median(ac.filter(inGroup(g)), (d) => d.career_years)))), "years in"],
  ["Share who are bands", share(ac, (d) => d.artist_type === "Group"), "bands"]
];
```

```js
// ---- the picture: five circles on a timeline; Play steps through the profile, then rests on the band share ----
function hero() {
  const N = FACTS.length, LAST = N - 1;
  const wrap = document.createElement("div");
  wrap.className = "hero-card";
  wrap.innerHTML = `<svg viewBox="0 0 2400 1260" font-family="Inter, Segoe UI, Arial, sans-serif"><rect width="2400" height="1260" fill="#1a1a19"/><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="50" x2="2370" y1="0" y2="0"><stop offset="0" stop-color="#9c57f3"/><stop offset="1" stop-color="#58cec8"/></linearGradient></defs><line x1="50" y1="560" x2="2340" y2="560" stroke="url(#g)" stroke-width="16" stroke-linecap="round"/><path d="M2288 504 L2368 560 L2288 616" fill="none" stroke="#58cec8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><clipPath id="c0"><circle cx="260" cy="560" r="188"/></clipPath><circle cx="260" cy="560" r="188" fill="#232321"/><g clip-path="url(#c0)"><svg x="72" y="372" width="376" height="376" viewBox="0 0 900 900"><image href="${U[0]}" width="1280" height="1422"/></svg></g><path d="M72 622 h376 v126 a188 188 0 0 1 -376 0 z" fill="#15171a" fill-opacity="0.82" clip-path="url(#c0)"/><circle cx="260" cy="560" r="188" fill="none" stroke="#9c57f3" stroke-width="16"/><text id="v0" class="sw" x="260" y="686" text-anchor="middle" fill="#f0efec" font-size="60" font-weight="700">75%</text><text id="l0" class="sw" x="260" y="720" text-anchor="middle" fill="#c9c8c3" font-size="26">bands</text><text x="260" y="840" text-anchor="middle" fill="#9c57f3" font-size="46" font-weight="600">2001–05</text><text x="260" y="890" text-anchor="middle" fill="#898781" font-size="26">US indie, independent label</text><text x="260" y="926" text-anchor="middle" fill="#898781" font-size="26">6 years in</text><text x="260" y="974" text-anchor="middle" fill="#c9c8c3" font-size="28">Death Cab for Cutie</text><clipPath id="c1"><circle cx="690" cy="560" r="188"/></clipPath><circle cx="690" cy="560" r="188" fill="#232321"/><g clip-path="url(#c1)"><svg x="502" y="372" width="376" height="376" viewBox="170 10 580 580"><image href="${U[1]}" width="960" height="640"/></svg></g><path d="M502 622 h376 v126 a188 188 0 0 1 -376 0 z" fill="#15171a" fill-opacity="0.82" clip-path="url(#c1)"/><circle cx="690" cy="560" r="188" fill="none" stroke="#8b75e8" stroke-width="16"/><text id="v1" class="sw" x="690" y="686" text-anchor="middle" fill="#f0efec" font-size="60" font-weight="700">77%</text><text id="l1" class="sw" x="690" y="720" text-anchor="middle" fill="#c9c8c3" font-size="26">bands</text><text x="690" y="840" text-anchor="middle" fill="#8b75e8" font-size="46" font-weight="600">2006–10</text><text x="690" y="890" text-anchor="middle" fill="#898781" font-size="26">US indie, independent label</text><text x="690" y="926" text-anchor="middle" fill="#898781" font-size="26">6 years in</text><text x="690" y="974" text-anchor="middle" fill="#c9c8c3" font-size="23">Thao &amp; the Get Down Stay Down</text><clipPath id="c2"><circle cx="1120" cy="560" r="188"/></clipPath><circle cx="1120" cy="560" r="188" fill="#232321"/><g clip-path="url(#c2)"><svg x="932" y="372" width="376" height="376" viewBox="40 0 640 640"><image href="${U[2]}" width="960" height="640"/></svg></g><path d="M932 622 h376 v126 a188 188 0 0 1 -376 0 z" fill="#15171a" fill-opacity="0.82" clip-path="url(#c2)"/><circle cx="1120" cy="560" r="188" fill="none" stroke="#7a92de" stroke-width="16"/><text id="v2" class="sw" x="1120" y="686" text-anchor="middle" fill="#f0efec" font-size="60" font-weight="700">68%</text><text id="l2" class="sw" x="1120" y="720" text-anchor="middle" fill="#c9c8c3" font-size="26">bands</text><text x="1120" y="840" text-anchor="middle" fill="#7a92de" font-size="46" font-weight="600">2011–15</text><text x="1120" y="890" text-anchor="middle" fill="#898781" font-size="26">US indie, independent label</text><text x="1120" y="926" text-anchor="middle" fill="#898781" font-size="26">7 years in</text><text x="1120" y="974" text-anchor="middle" fill="#c9c8c3" font-size="28">Deer Tick</text><clipPath id="c3"><circle cx="1550" cy="560" r="188"/></clipPath><circle cx="1550" cy="560" r="188" fill="#232321"/><g clip-path="url(#c3)"><svg x="1362" y="372" width="376" height="376" viewBox="100 0 520 520"><image href="${U[3]}" width="960" height="641"/></svg></g><path d="M1362 622 h376 v126 a188 188 0 0 1 -376 0 z" fill="#15171a" fill-opacity="0.82" clip-path="url(#c3)"/><circle cx="1550" cy="560" r="188" fill="none" stroke="#69b0d3" stroke-width="16"/><text id="v3" class="sw" x="1550" y="686" text-anchor="middle" fill="#f0efec" font-size="60" font-weight="700">59%</text><text id="l3" class="sw" x="1550" y="720" text-anchor="middle" fill="#c9c8c3" font-size="26">bands</text><text x="1550" y="840" text-anchor="middle" fill="#69b0d3" font-size="46" font-weight="600">2016–20</text><text x="1550" y="890" text-anchor="middle" fill="#898781" font-size="26">US indie, independent label</text><text x="1550" y="926" text-anchor="middle" fill="#898781" font-size="26">10 years in</text><text x="1550" y="974" text-anchor="middle" fill="#c9c8c3" font-size="28">Car Seat Headrest</text><clipPath id="c4"><circle cx="1980" cy="560" r="188"/></clipPath><circle cx="1980" cy="560" r="188" fill="#232321"/><g clip-path="url(#c4)"><svg x="1792" y="372" width="376" height="376" viewBox="250 20 500 500"><image href="${U[4]}" width="960" height="640"/></svg></g><path d="M1792 622 h376 v126 a188 188 0 0 1 -376 0 z" fill="#15171a" fill-opacity="0.82" clip-path="url(#c4)"/><circle cx="1980" cy="560" r="188" fill="none" stroke="#58cec8" stroke-width="16"/><text id="v4" class="sw" x="1980" y="686" text-anchor="middle" fill="#f0efec" font-size="60" font-weight="700">58%</text><text id="l4" class="sw" x="1980" y="720" text-anchor="middle" fill="#c9c8c3" font-size="26">bands</text><text x="1980" y="840" text-anchor="middle" fill="#58cec8" font-size="46" font-weight="600">2021–25</text><text x="1980" y="890" text-anchor="middle" fill="#898781" font-size="26">US indie, independent label</text><text x="1980" y="926" text-anchor="middle" fill="#898781" font-size="26">11 years in</text><text x="1980" y="974" text-anchor="middle" fill="#c9c8c3" font-size="28">Cherry Glazerr</text><text id="cap" x="1200" y="250" text-anchor="middle" fill="#f0efec" font-size="64" font-weight="600" opacity="0"></text></svg><div class="hero-bar"><button type="button" class="hero-play">▶︎ Play the profile</button><div class="hero-dots"></div></div>`;
  const cap = wrap.querySelector("#cap"), play = wrap.querySelector(".hero-play"), dots = wrap.querySelector(".hero-dots");
  wrap.querySelector("svg").setAttribute("role", "img");
  wrap.querySelector("svg").setAttribute("aria-label", "Five circles on a timeline, one for each five-year group of lists, with the share of albums by bands: " + FACTS[LAST][1].join(", ") + ". Play steps through more of the typical favorite's profile.");
  let timer = null;
  FACTS.forEach((f, k) => { const d = document.createElement("div"); d.className = "hero-dot"; d.title = f[0]; d.onclick = () => { stop(); show(k); }; dots.append(d); });
  function show(k) {
    const els = [...wrap.querySelectorAll(".sw"), cap];
    els.forEach((e) => e.style.opacity = 0);
    setTimeout(() => {
      for (let i = 0; i < 5; i++) { wrap.querySelector("#v" + i).textContent = FACTS[k][1][i]; wrap.querySelector("#l" + i).textContent = FACTS[k][2]; }
      cap.textContent = FACTS[k][0];
      wrap.querySelectorAll(".sw").forEach((e) => e.style.opacity = 1);
      cap.style.opacity = k === LAST ? 0 : 1;                 // the last frame is the hero image, with no caption
      [...dots.children].forEach((d, j) => d.className = "hero-dot" + (j === k ? " on" : ""));
    }, 250);
  }
  function stop() { clearInterval(timer); timer = null; play.textContent = "↻ Replay"; }
  play.onclick = () => { if (timer) return; let k = 0; show(0); play.textContent = "Playing…"; timer = setInterval(() => { k++; show(k); if (k === LAST) stop(); }, 4000); };
  invalidation.then(() => clearInterval(timer));
  show(LAST);
  return wrap;
}
```

```js
hero()
```

<style>
.hero-card { background: #1a1a19; border-radius: 8px; overflow: hidden; padding: 0 0 0.5rem; max-width: 1200px; margin: 0 auto; }
.hero-card svg { display: block; width: 100%; height: auto; font-family: var(--sans-serif); }
.hero-card .sw, .hero-card #cap { transition: opacity .25s; }
.hero-bar { display: flex; align-items: center; justify-content: center; gap: 16px; margin: 4px 0 6px; flex-wrap: wrap; }
.hero-play { font: inherit; font-size: 15px; padding: 8px 20px; border-radius: 999px; border: 2px solid #9c57f3; background: transparent; color: #f0efec; cursor: pointer; }
.hero-play:hover { background: #9c57f3; }
.hero-dots { display: flex; gap: 10px; }
.hero-dot { width: 12px; height: 12px; border-radius: 50%; background: #3a3a37; cursor: pointer; }
.hero-dot.on { background: #58cec8; }
</style>
