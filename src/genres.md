---
title: What genre are they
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

# What genre are they?

```js
import {makeTooltip} from "./components/tooltip.js";
import {addExpandButtons} from "./components/expand.js";
import {makeSunburst, FAMILY_PALETTE, SPLIT, SPLIT_CSS, addSplitPattern} from "./components/sunburst.js";
```

```js
const albums = await FileAttachment("data/genre_albums.csv").csv();
const rawTerms = await FileAttachment("data/genre_album_terms.csv").csv();
const entries = await FileAttachment("data/who_is_on_the_list_2001_2025.csv").csv({typed: true});
```

```js
// ---- Palette: purple leads every hero chart; teal and gold mark smaller categories. ----
const PURPLE = "#9c57f3", TEAL = "#58cec8", GOLD = "#d6b45b", BLUE = "#6fa8ff", GREY = "#6b6a66", SILVER = "#b8b6ae";
const FG = "#f0efec", MID = "#c9c8c3", MUTED = "#898781", GRID = "#2c2c2a", SURFACE = "#1a1a19";
const SVG_STYLE = "max-width:100%;height:auto;display:block;font-family:var(--sans-serif);";
const years = d3.range(2001, 2026);
const tip = makeTooltip({minWidth: 150, maxWidth: 280});
const CLASS_COLOR = {"Independent": PURPLE, "Major": TEAL, "Self-released": GOLD, "No label on file": GOLD};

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
  items.forEach(([label, color]) => {
    const s = document.createElement("span");
    s.style.cssText = "display:inline-flex;align-items:center;gap:6px;";
    s.innerHTML = `<span style="width:11px;height:11px;border-radius:2px;background:${color};display:inline-block"></span>${label}`;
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
// ---- data prep: every entry on a list (album x year) with the album's primary family / super-genre / genre ----
const byRg = new Map(albums.map((a) => [a.release_group_id, a]));
const E = entries.map((e) => { const a = byRg.get(e.release_group_id) ?? {}; return {year: +e.list_year, rg: e.release_group_id, cluster: a.primary_cluster || "", sup: a.primary_super_genre || "", genre: a.primary_genre || ""}; });
const withGenre = E.filter((e) => e.cluster);
const BANDS = [[2001, 2005], [2006, 2010], [2011, 2015], [2016, 2020], [2021, 2025]];
const bandKey = (b) => b.join("–");
const inBand = (rows, b) => rows.filter((e) => e.year >= b[0] && e.year <= b[1]);
const share = (rows, test) => rows.length ? 100 * rows.filter(test).length / rows.length : 0;
// Indie pop and its neighbors (some are Pop only on musicmap, some also sit under a rock super-genre).
// The third hero view counts them, and the albums split evenly between Pop and Rock, with Rock.
const NEIGHBORS = new Set(["Indie Pop (Twee)", "Dream Pop & Shoegaze", "Synthpop & New Romantics", "(Early) Pop Rock & Power Pop", "Indie Folk & Freakfolk / New Weird America", "Singer/Songwriter", "Indietronica & Chillwave"]);
const clusterOf = (e, moved) => moved && (e.cluster === SPLIT || (e.cluster === "Pop (Music)" && NEIGHBORS.has(e.genre))) ? "Rock" : e.cluster;
const first = BANDS[0], last = BANDS[4];
const pct = (v) => v > 0 && v < 1 ? "under 1%" : `${v.toFixed(0)}%`;
const S = {
  rock0: share(inBand(withGenre, first), (e) => e.cluster === "Rock"), rock1: share(inBand(withGenre, last), (e) => e.cluster === "Rock"),
  pop0: share(inBand(withGenre, first), (e) => e.cluster === "Pop (Music)"), pop1: share(inBand(withGenre, last), (e) => e.cluster === "Pop (Music)"),
  alt0: share(inBand(withGenre, first), (e) => e.sup === "Alternative Rock / Indie"), alt1: share(inBand(withGenre, last), (e) => e.sup === "Alternative Rock / Indie"),
  rockM0: share(inBand(withGenre, first), (e) => clusterOf(e, true) === "Rock"), rockM1: share(inBand(withGenre, last), (e) => clusterOf(e, true) === "Rock"),
  popM0: share(inBand(withGenre, first), (e) => clusterOf(e, true) === "Pop (Music)"), popM1: share(inBand(withGenre, last), (e) => clusterOf(e, true) === "Pop (Music)"),
  split0: share(inBand(withGenre, first), (e) => e.cluster === SPLIT), split1: share(inBand(withGenre, last), (e) => e.cluster === SPLIT),
  nSplit: albums.filter((a) => a.primary_cluster === SPLIT).length,
  nAlb: albums.length, nWith: albums.filter((a) => a.primary_cluster).length, nEntries: E.length, nEntWith: withGenre.length
};
// artists with two or more list albums that have a genre, and how many of them span more than one family (splits aside)
const artistOf = new Map(entries.map((e) => [e.release_group_id, e.artist_id]));
const byArtist = d3.groups(albums.filter((a) => a.primary_cluster), (a) => artistOf.get(a.release_group_id)).filter(([, v]) => v.length >= 2);
const artistSpread = {multi: byArtist.length, mixed: byArtist.filter(([, v]) => new Set(v.map((a) => a.primary_cluster).filter((c) => c !== SPLIT)).size > 1).length};
const popAlbums = albums.filter((a) => a.primary_cluster === "Pop (Music)");
const popCount = (g) => popAlbums.filter((a) => a.primary_genre === g).length;
```

<div style="border-left:3px solid #58cec8; padding:0.85rem 1.25rem; margin:1.25rem 0;">
  <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.04em; color:var(--theme-foreground-faint); margin-bottom:0.4rem;">Note from John</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);">Genres here are not my opinion of the music. Each album's genre comes from the genres and tags that MusicBrainz users have applied to the album, counted as votes (how many users applied each term). I mapped each term by hand to a place in a published genre hierarchy and set aside terms that are not genres. An album's "primary" genre is the one with the most votes, decided from the top of the hierarchy down; when Pop and Rock come out exactly level, I show the album as a split between them. About 6% of albums (${S.nAlb - S.nWith} of ${S.nAlb.toLocaleString()}) have no usable genre information and are left out of the genre shares. A word of caution about all of this: these are crowd-sourced labels applied today, to albums from 25 years of lists, then sorted by me into someone else's scheme. They're a useful map, but they don't snap to a canonical framework. Details are in Data Notes. The genre hierarchy used here, its names, and which genre sits inside which, comes from <a href="https://musicmap.info/">musicmap</a>, &copy; Kwinten Crauwels. It is an extraordinary piece of work and worth an hour of your time. I have not reproduced its map, and this project is not affiliated with or endorsed by musicmap. Genre and tag data: <a href="https://musicbrainz.org/">MusicBrainz</a>, CC BY-NC-SA 3.0. As everywhere in this series, the lists are KEXP listeners' favorites, so this is a picture of what one Indie-leaning audience loves, not of all music.</div>
</div>

<p class="phone-note">On a phone? Tap a bar or row to see its details. These charts have more room on a laptop or tablet.</p>

## The shape of the lists

Every album on the 2001 to 2025 lists, sorted into three layers: families in the middle, super-genres around them, genres on the outside. A slice's size is how many genre tags MusicBrainz users have given the albums in it. Click a slice to zoom in, and click the center to come back out. The table underneath lists the albums in whatever is selected.

<div class="card" style="background:#1a1a19;padding:1.5rem;max-width:1100px;margin:0 auto;">

```js
makeSunburst({albums, terms: rawTerms, startMode: "tags"})
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);">A tag counts once per album however many people applied it; the votes are only used later, to pick each album's single primary genre. "Electronic" is left out wherever an album has other genre tags. Some genres have two main super-genres on musicmap (for example, Dream Pop &amp; Shoegaze has both Pop and Alternative Rock / Indie); they are shown in both places and their tags count in both. "Count albums" instead puts each album in one slice, under its primary genre, which is why Rock grows so large there; albums level between Pop and Rock get a striped slice of their own, whose outer rings name the pair of super-genres and genres each one sits between. "(general)" is a tag or album that names a family or super-genre but nothing more specific.</p>

## What the lists sound like, year by year

Each bar is one list year, split by the primary family of music of each album. Switch to see the families inside Rock, and to see what happens if the neighbors of Indie Rock are counted with Rock. Hover or tap a bar for the counts.

```js
const heroUI = {mode: ["families", "inside", "indie"].includes(new URLSearchParams(location.search).get("mode")) ? new URLSearchParams(location.search).get("mode") : "families"};
const FAMILY_COLOR = {"Rock": PURPLE, [SPLIT]: SPLIT_CSS, "Pop": GOLD, "EDM / Dance": TEAL, "Rap / Hip-Hop": BLUE, "R&B": "#e0709a", "Other": GREY};
const FAMILY_NAME = {"Rock": "Rock", "Pop (Music)": "Pop", "EDM / Dance": "EDM / Dance", "Rap / Hip-Hop Music": "Rap / Hip-Hop", "Rhythm 'N' Blues (R&B)": "R&B", [SPLIT]: SPLIT};
const FAMILY_ORDER = ["Rock", SPLIT, "Pop", "EDM / Dance", "Rap / Hip-Hop", "R&B", "Other"];
const ROCK_COLOR = {"Alternative Rock / Indie": PURPLE, "Golden Age / Classic Rock": "#cdb0fa", "Punk / New Wave": "#5b2fa3", "Contemporary Rock": "#8b8cf0", "Other Rock": "#3f2a6b", [SPLIT]: SPLIT_CSS, "Not Rock": GREY};
const ROCK_ORDER = ["Alternative Rock / Indie", "Golden Age / Classic Rock", "Punk / New Wave", "Contemporary Rock", "Other Rock", SPLIT, "Not Rock"];
const ROCK_SUPER = {"Alternative Rock / Indie": "Alternative Rock / Indie", "Golden Age / Classic Rock": "Golden Age / Classic Rock", "Punk (Rock) / (New) Wave": "Punk / New Wave", "Contemporary (Rock)": "Contemporary Rock"};
function heroGroup(e, mode) {
  if (mode === "inside") return e.cluster === SPLIT ? SPLIT : e.cluster === "Rock" ? (ROCK_SUPER[e.sup] || "Other Rock") : "Not Rock";
  return FAMILY_NAME[clusterOf(e, mode === "indie")] || "Other";
}
function heroChart() {
  const width = 880, h = 340, m = {l: 48, r: 16, t: 24, b: 34};
  const wrap = document.createElement("div");
  const holder = document.createElement("div");
  function draw(mode) {
    heroUI.mode = mode;
    holder.innerHTML = "";
    const order = mode === "inside" ? ROCK_ORDER : FAMILY_ORDER, color = mode === "inside" ? ROCK_COLOR : FAMILY_COLOR;
    const x = d3.scaleBand(years, [m.l, width - m.r]).paddingInner(0.18);
    const y = d3.scaleLinear([0, 100], [h - m.b, m.t]);
    const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE)
      .attr("role", "img").attr("aria-label", "Share of each list year's albums by primary family of music, 2001 to 2025. Rock is the largest family throughout but its share shrinks, while Pop's share grows; the third view counts Indie Pop and its neighbors with Rock.");
    const splitFill = addSplitPattern(svg, `hero-split-${mode}`);
    [0, 25, 50, 75, 100].forEach((v) => {
      svg.append("line").attr("x1", m.l).attr("x2", width - m.r).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", v === 0 ? "#4a4a46" : GRID);
      svg.append("text").attr("x", m.l - 8).attr("y", y(v)).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MUTED).attr("font-size", 12).text(`${v}%`);
    });
    years.forEach((yr) => {
      const r = withGenre.filter((e) => e.year === yr);
      const counts = d3.rollup(r, (v) => v.length, (e) => heroGroup(e, mode));
      let acc = 0;
      const lines = [];
      order.forEach((g) => {
        const n = counts.get(g) || 0, s = 100 * n / r.length;
        if (n) svg.append("rect").attr("x", x(yr)).attr("width", x.bandwidth()).attr("y", y(acc + s)).attr("height", Math.max(y(acc) - y(acc + s) - 1, 0.5)).attr("fill", g === SPLIT ? splitFill : color[g]);
        lines.push(`<span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:${color[g]};margin-right:6px"></span>${g}: <b>${s.toFixed(0)}%</b> (${n})`);
        acc += s;
      });
      const html = `<b>${yr} list</b> · ${r.length} albums with a genre<br>${lines.join("<br>")}`;
      svg.append("rect").attr("x", x(yr) - 2).attr("width", x.bandwidth() + 4).attr("y", m.t).attr("height", h - m.t - m.b).attr("fill", "transparent")
        .on("pointerenter pointermove", (event) => tip.show(event, html)).on("pointerleave", (event) => tip.hide(event));
    });
    [2001, 2005, 2010, 2015, 2020, 2025].forEach((yr) => svg.append("text").attr("x", x(yr) + x.bandwidth() / 2).attr("y", h - 10).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text(yr));
    holder.append(legend(order.map((g) => [g, color[g]])), svg.node());
  }
  wrap.append(toggleBar([["families", "Musicmap's families"], ["inside", "Inside Rock"], ["indie", "Indie Pop counted with Rock"]], heroUI.mode, draw), holder);
  draw(heroUI.mode);
  return wrap;
}
```

<div class="card" data-chart="hero" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
heroChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);">Shares are of albums with a usable genre (${S.nEntWith.toLocaleString()} of ${S.nEntries.toLocaleString()} entries). "Other" groups Downtempo / Ambient, Blue Note, Country, Industrial & Gothic, (Heavy) Metal, Jamaican / Reggae and World. The striped segment is albums whose Pop and Rock votes are exactly level. The third view counts those with Rock, along with albums filed in Pop under seven neighbors of Indie Rock (Indie Pop, Dream Pop and Shoegaze, Synthpop, Power Pop and early Pop Rock, Indie Folk, Indietronica and Chillwave, Singer-Songwriter).</p>

## How the genres are sorted

### Two kinds of label, counted together

MusicBrainz has two overlapping ways to describe an album's sound. It keeps a short list of official genres, and it lets users add free-text tags, which can be anything: a genre, a mood, a country, a decade, a joke. People use them inconsistently. One user files an album under the official genre "indie rock"; another types "indie rock" as a tag; a third types "dreamy". They are not mutually exclusive, and plenty of real genre information lives only in tags (${(100 * rawTerms.filter((r) => r.source === "tags").length / rawTerms.length).toFixed(0)}% of the term entries on these albums are tag-only). So I count both. MusicBrainz lists each official genre among the tags as well, so I count every word once: its votes are the number of users who applied it.

### A map to hang them on

On their own, the tags are a mess: ${new Set(rawTerms.map((r) => r.term)).size.toLocaleString()} different terms appear on the albums on these lists alone, and about half of them are not genres at all ("english", "male vocalist", "bittersweet", and a pile of chart and review-site labels). To make sense of them I used the hierarchy built by [musicmap](https://musicmap.info/), a huge, carefully researched map of popular music. It sorts music into super-genres and the genres inside them, dates each genre by the year it emerged, and groups some super-genres into three bigger clusters: Rock, Blue Note (Blues, Jazz and Gospel) and Dance / EDM. I use "families" for the top layer: those three clusters, plus each super-genre that stands on its own, such as Pop or Country.

I'd rather send you to the real thing than copy their map badly. Go and look at [musicmap.info](https://musicmap.info/): it is laid out like a subway map. Super-genres run across the page and time runs down it, so older genres sit near the top and newer ones lower down, and every genre has a first-appearance date. It is worth the visit. What I did was hang MusicBrainz's terms underneath that structure.

### How a term finds its place

Every term was mapped by hand, and not always to the same depth. Some terms are specific enough to name a genre ("post-punk" sits in Post-Punk, inside the Punk / New Wave super-genre, inside Rock). Some only fit a super-genre. Some only fit a family: the tag "rock" tells you the family and nothing more, so it counts as a vote for Rock and for no narrower genre. A few of the terms on these albums have two main places in musicmap's scheme (${[...d3.rollup(rawTerms.filter((r) => r.status === "genre"), (v) => new Set(v.map((r) => [r.cluster, r.super_genre, r.genre].join("|"))).size, (r) => r.term).values()].filter((n) => n > 1).length} of them, such as "ambient techno", which is both Downtempo / Ambient and EDM / Dance), and those count toward both. Terms that aren't genres were set aside: ${new Set(rawTerms.filter((r) => r.status === "not a genre").map((r) => r.term)).size} of the ${new Set(rawTerms.map((r) => r.term)).size.toLocaleString()} on these albums.

### One genre per album

Each album gets one primary genre, decided from the top down in three steps: first its family, then a super-genre inside that family, then a genre inside that super-genre. At each step the choice with the most votes wins. If two are level, the one named by more different tag words wins, and if they are still level, the one backed by more different musicmap genres. Two mechanical rules settle what is left, so the answer is the same every time (they are in Data Notes). The one exception is Pop against Rock, below. When an album's terms only reach the family level, its primary genre stops there.

Top-down matters. An album whose votes are spread across ten Rock sub-genres and one Pop genre is a Rock album even if the Pop genre has more votes than any single Rock one, because the family is decided first. And an album's genre comes from that album's own votes only, not from the artist's, even when the votes are few or level. Artists can move between records: of the ${artistSpread.multi.toLocaleString()} with two or more albums on the lists, ${artistSpread.mixed} (about one in ${Math.round(artistSpread.multi / artistSpread.mixed) === 5 ? "five" : Math.round(artistSpread.multi / artistSpread.mixed)}) have albums in more than one family, not counting Pop / Rock splits.

<div style="border-left:3px solid #58cec8; padding:0.85rem 1.25rem; margin:1.25rem 0;">
  <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.04em; color:var(--theme-foreground-faint); margin-bottom:0.4rem;">Note from John</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);">"Electronic" is not a genre here. I treat it as a descriptor, like "acoustic", because it spans everything from Synth-Pop to Techno. "Acoustic" is set aside entirely. "Electronic" counts only when an album has no other genre tag at all, and then it files the album under EDM / Dance. Otherwise it is set aside, however many people applied it: Gorillaz's first album lands in Rock, Goldfrapp's <em>Supernature</em> in Pop and M.I.A.'s <em>Arular</em> in Rap / Hip-Hop. More specific words, such as Indietronica or Electropop, are different: they name genres, so they count like any other.</div>
</div>

### Genres that sit in two places

Musicmap gives each genre one or two main super-genres, and some also have a related one. I follow the main ones, and several genres have two. Dream Pop and Shoegaze sit under Pop and under Rock's Alternative Rock / Indie; Synthpop under Pop and Punk / New Wave; Indietronica, Chillwave and Indie Folk under Pop and Contemporary Rock; Britpop under Pop and Alternative Rock / Indie. A vote for one of these counts once in each place. Because it adds the same to both, it can't settle Pop against Rock by itself: the album's other tags do. Albums carrying these tags most often end up in Rock:

```js
const HOME_GENRES = [["Dream Pop & Shoegaze", ["dream pop", "shoegaze"]], ["Synthpop & New Romantics", ["synthpop", "synth-pop"]], ["Indie Folk & Freakfolk", ["indie folk"]], ["Indietronica & Chillwave", ["indietronica", "indietronic", "chillwave", "indie electronic"], "indietronica or chillwave"]];
function homesTable() {
  const rows = HOME_GENRES.map(([name, terms, label]) => {
    const ids = new Set(rawTerms.filter((r) => terms.includes(r.term)).map((r) => r.release_group_id));
    const a = albums.filter((x) => ids.has(x.release_group_id) && x.primary_cluster);
    const n = (c) => a.filter((x) => x.primary_cluster === c).length;
    return {name, tags: label ?? terms.join(" or "), total: a.length, rock: n("Rock"), pop: n("Pop (Music)"), split: n(SPLIT), other: a.length - n("Rock") - n("Pop (Music)") - n(SPLIT)};
  });
  return Inputs.table(rows, {columns: ["tags", "total", "rock", "pop", "split", "other"], header: {tags: "Tag on the album", total: "Albums", rock: "Rock", pop: "Pop", split: "Pop / Rock split", other: "Another family"}, select: false, layout: "auto"});
}
```

<div class="homes">

```js
homesTable()
```

</div>

When Pop and Rock are exactly level on votes, I don't force a choice. The album is shown as a **Pop / Rock split**: ${S.nSplit} albums, ${(100 * S.nSplit / S.nWith).toFixed(1)}% of those with a genre. Most are level because they have matching numbers of separate Pop and Rock votes, not only because of a genre with two main super-genres. Shout Out Louds' *Our Ill Wills*, for example, has one vote each for "indie pop", "pop", "indie rock" and "rock". A split album has no single super-genre or genre, so it is left out of figures at those levels; the album-count circle and the explorer group splits by the pair they sit between.

### Explore it

Pick a family to see its super-genres, then a super-genre to see its genres, then a genre to see the MusicBrainz terms and the albums beneath it. Switch between "primary genre only" (each album counted once, under its winning genre) and "every genre and tag" (each album counted under every genre its votes touch). Click any album to see its tags and how they added up.

```js
// ---- the hierarchy explorer (albums on the lists, drill-down) ----
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const NONE = "(not mapped this deep)";
const LEVELS = ["cluster", "super_genre", "genre", "term"];
const rowsByAlbum = new Map();
for (const r of rawTerms) { r.votes = +r.votes; if (!rowsByAlbum.has(r.release_group_id)) rowsByAlbum.set(r.release_group_id, []); rowsByAlbum.get(r.release_group_id).push(r); }
const primary = (a) => [a.primary_cluster || "", a.primary_super_genre || "", a.primary_genre || ""];
function rowsIn(a, path, mode) {
  const rs = (rowsByAlbum.get(a.release_group_id) ?? []).filter((r) => r.status === "genre" && r.set_aside !== "1");
  const p = primary(a);
  return rs.filter((r) => {
    for (let d = 0; d < Math.min(path.length, 3); d++) {
      const want = path[d], have = r[LEVELS[d]] || NONE;
      if (have !== want) return false;
      if (mode === "primary" && d < 3 && (p[d] || NONE) !== want) return false;
    }
    return true;
  });
}
function ghChildren(path, mode) {
  const depth = path.length, out = new Map();
  if (mode === "primary" && path[0] === SPLIT && depth >= 3) return out;   // split albums stop at the pair of genres: no single branch of tags
  const add = (name, a, official) => { if (!out.has(name)) out.set(name, {albums: new Set(), official: false}); const o = out.get(name); o.albums.add(a); if (official) o.official = true; };
  for (const a of albums) {
    const p = primary(a);
    if (mode === "primary") {
      if (depth === 0) { add(p[0] || "(no primary genre)", a); continue; }
      if (depth <= 2) { const ok = path.every((w, d) => (p[d] || NONE) === w); if (ok) add(p[depth] || NONE, a); continue; }
    }
    const rs = rowsIn(a, path, mode);
    if (!rs.length && mode === "primary" && depth === 3) {
      if (path.every((w, d) => (p[d] || NONE) === w)) add("(no tag on this album reaches this level)", a);
      continue;
    }
    for (const r of rs) add(depth < 3 ? (r[LEVELS[depth]] || NONE) : r.term, a, depth === 3 && r.source.includes("genres"));
  }
  return out;
}
function ghAlbumsAt(path, mode) {
  const set = new Set(), depth = path.length;
  if (depth === 0) { albums.forEach((a) => set.add(a)); return [...set]; }
  const prefix = path.slice(0, 3);
  for (const a of albums) {
    const p = primary(a);
    if (mode === "primary" && !prefix.every((w, d) => (p[d] || (d === 0 ? "(no primary genre)" : NONE)) === w)) continue;
    if (mode === "all" || path.length === 4) {
      const rs = rowsIn(a, prefix, mode);
      if (!rs.length) continue;
      if (path.length === 4 && !rs.some((r) => r.term === path[3])) continue;
    }
    set.add(a);
  }
  return [...set];
}
const ghWrap = html`<div class="gh"></div>`;
const ghState = {mode: "primary", path: [], album: null};
const ghColor = (depth, family) => family === SPLIT ? SPLIT_CSS : d3.interpolateLab(FAMILY_PALETTE[family] ?? GREY, "#ffffff")([0, 0, 0.3, 0.55][depth]);   // family colour; lighter at each level down, as in the sunburst
function ghRender() {
  const {mode, path, album} = ghState, depth = path.length;
  // remember how far the album list was scrolled, so "back to the list" returns to the same spot
  const oldList = ghWrap.querySelector(".gh-albums"), where = [mode, ...path].join("|");
  if (oldList) ghState.scroll = {where: oldList.dataset.where, top: oldList.scrollTop};
  const kids = depth < 4 ? ghChildren(path, mode) : new Map();
  const list = ghAlbumsAt(path, mode);
  const total = depth === 0 ? albums.length : list.length;
  const ents = [...kids.entries()].map(([k, v]) => [k, v.albums.size, v.official]).sort((a, b) => b[1] - a[1]);
  const max = d3.max(ents, (e) => e[1]) || 1;
  const crumbs = ["All albums", ...path].map((c, i) => `<a href="#" data-up="${i}">${esc(c)}</a>`).join(" › ");
  ghWrap.innerHTML = `
    <div class="gh-top">
      <label><input type="radio" name="ghmode" value="primary" ${mode === "primary" ? "checked" : ""}> Primary genre only <span class="gh-dim">(one place per album)</span></label>
      <label><input type="radio" name="ghmode" value="all" ${mode === "all" ? "checked" : ""}> Every genre and tag <span class="gh-dim">(an album can sit in several branches)</span></label>
    </div>
    <div class="gh-crumbs">${crumbs}</div>
    <div class="gh-cols">
      <div class="gh-left">
        <div class="gh-h">${path[0] === SPLIT && mode === "primary" && depth === 3 ? "Split albums" : depth < 4 ? ["Families", "Super-genres", "Genres", "MusicBrainz genres / tags"][depth] : "Albums with this tag"} <span class="gh-dim">· ${total.toLocaleString()} albums${depth ? " in this branch" : ""}</span></div>
        ${ents.map(([k, n, off]) => `<div class="gh-row" data-k="${encodeURIComponent(k)}"><div class="gh-label">${esc(k)}${depth === 3 ? `<span class="gh-badge ${off ? "off" : ""}">${off ? "MusicBrainz genre" : "tag"}</span>` : ""}</div><div class="gh-bar"><span style="width:${(100 * n / max).toFixed(1)}%;background:${ghColor(depth, depth === 0 ? k : path[0])}"></span><b>${n.toLocaleString()}</b></div></div>`).join("")}
        ${depth === 4 ? "" : ents.length ? "" : `<div class="gh-dim">${path[0] === SPLIT ? "Pop and Rock votes are level on these albums. Click one to see its tags." : "Nothing further down this branch."}</div>`}
      </div>
      <div class="gh-right">
        <div class="gh-h">${album ? "How this album's tags map" : "Albums in this branch"} <span class="gh-dim">· click one to see how its tags add up</span></div>
        ${album ? ghTrace(album) : ghAlbumList(list)}
      </div>
    </div>`;
  const newList = ghWrap.querySelector(".gh-albums");
  if (newList) { newList.dataset.where = where; if (ghState.scroll?.where === where) newList.scrollTop = ghState.scroll.top; }
  ghWrap.querySelectorAll("input[name=ghmode]").forEach((el) => el.addEventListener("change", (e) => { ghState.mode = e.target.value; ghState.path = []; ghState.album = null; ghRender(); }));
  ghWrap.querySelectorAll("[data-up]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); ghState.path = ghState.path.slice(0, +el.dataset.up); ghState.album = null; ghRender(); }));
  ghWrap.querySelectorAll(".gh-row").forEach((el) => el.addEventListener("click", () => { if (ghState.path.length < 4) { ghState.path = [...ghState.path, decodeURIComponent(el.dataset.k)]; ghState.album = null; ghRender(); } }));
  ghWrap.querySelectorAll("[data-album]").forEach((el) => el.addEventListener("click", () => { ghState.album = byRg.get(el.dataset.album); ghRender(); }));
  ghWrap.querySelectorAll("[data-back]").forEach((el) => el.addEventListener("click", (e) => { e.preventDefault(); ghState.album = null; ghRender(); }));
}
function ghAlbumList(list) {
  const shown = [...list].sort((a, b) => a.artist_name.localeCompare(b.artist_name) || a.years.localeCompare(b.years));
  return `<div class="gh-albums">${shown.map((a) => `<a href="#" data-album="${a.release_group_id}" onclick="return false"><b>${esc(a.artist_name)}</b> — ${esc(a.album)} <span class="gh-dim">${esc(a.years)}</span></a>`).join("")}</div>${shown.length > 15 ? `<div class="gh-dim gh-more">Scroll inside the box to see all ${shown.length.toLocaleString()}.</div>` : ""}`;
}
function ghTrace(a) {
  const p = primary(a), rs = rowsByAlbum.get(a.release_group_id) ?? [];
  const terms = new Map();
  for (const r of rs) { if (!terms.has(r.term)) terms.set(r.term, {term: r.term, votes: r.votes, source: r.source, status: r.status, aside: r.set_aside === "1", paths: []}); if (r.status === "genre") terms.get(r.term).paths.push([r.cluster, r.super_genre, r.genre].filter(Boolean).join(" › ")); }
  const list = [...terms.values()].sort((x, y) => (x.status === "genre" ? 0 : 1) - (y.status === "genre" ? 0 : 1) || y.votes - x.votes);
  return `<div class="gh-trace"><a href="#" data-back="1" onclick="return false">← back to the list</a>
    <div class="gh-album"><b>${esc(a.artist_name)}</b> — ${esc(a.album)} <span class="gh-dim">(${esc(a.years)})</span></div>
    <div class="gh-primary">Primary genre: <b>${esc([p[0], p[1], p[2]].filter(Boolean).join(" › ") || "none assigned")}</b></div>
    <table class="gh-t"><thead><tr><th>Term on MusicBrainz</th><th>Votes</th><th>Type</th><th>Where it lands in the hierarchy</th></tr></thead><tbody>
    ${list.map((t) => `<tr class="${t.status === "genre" ? "" : "gh-ex"}"><td>${esc(t.term)}</td><td>${t.votes}</td><td>${t.source.includes("genres") ? "genre" : "tag"}</td><td>${t.aside ? "set aside: the album has other genre tags" : t.status === "genre" ? esc(t.paths.join("  |  ")) : "not a genre (left out)"}</td></tr>`).join("")}
    </tbody></table></div>`;
}
ghRender();
```

<div class="card" style="background:#1a1a19;padding:1.25rem 1.5rem;max-width:1100px;margin:0 auto;color:#dcdcd6;">

```js
ghWrap
```

</div>

## Interesting observations

The charts above show the whole picture. The sections below unpack it: the Indie core, what sits inside Pop, which tags are rising and falling, and how the names on these albums have shifted.

```js
statTiles([
  {label: "Indie and Alternative", value: `${S.alt0.toFixed(0)}% → ${S.alt1.toFixed(0)}%`, caption: "Share of albums in the Alternative Rock / Indie super-genre, 2001–2005 lists compared with 2021–2025."},
  {label: "Rock family", value: `${S.rock0.toFixed(0)}% → ${S.rock1.toFixed(0)}%`, caption: "Share of albums in the Rock family, same periods."},
  {label: "Pop family", value: `${S.pop0.toFixed(0)}% → ${S.pop1.toFixed(0)}%`, caption: `Same periods, not counting albums split between Pop and Rock. With Indie Pop and its neighbors counted with Rock: ${pct(S.popM0)} → ${pct(S.popM1)}.`}
])
```

### The Indie core has nearly halved

The Alternative Rock / Indie super-genre (musicmap's name for the broad Indie-and-Alternative stretch of Rock) went from ${S.alt0.toFixed(0)}% of albums on the 2001 to 2005 lists to ${S.alt1.toFixed(0)}% on the 2021 to 2025 lists. Some of that went to other kinds of Rock: the Post-Punk and New Wave group went from ${share(inBand(withGenre, first), (e) => e.sup === "Punk (Rock) / (New) Wave").toFixed(0)}% to ${share(inBand(withGenre, last), (e) => e.sup === "Punk (Rock) / (New) Wave").toFixed(0)}% and the Golden Age and Classic Rock group from ${share(inBand(withGenre, first), (e) => e.sup === "Golden Age / Classic Rock").toFixed(0)}% to ${share(inBand(withGenre, last), (e) => e.sup === "Golden Age / Classic Rock").toFixed(0)}%. Rock as a whole is still the biggest family, but it has shrunk too, from ${S.rock0.toFixed(0)}% of albums to ${S.rock1.toFixed(0)}% after peaking at ${share(inBand(withGenre, BANDS[1]), (e) => e.cluster === "Rock").toFixed(0)}% in 2006 to 2010, and some of that is where the map draws its lines (see "Pop is wider than it sounds" below). The core genre of the Indie super-genre, Alternative Rock / Indie II, is the primary genre of ${albums.filter((a) => a.primary_genre === "Alternative Rock / Indie II").length.toLocaleString()} of the ${S.nAlb.toLocaleString()} albums, ${(100 * albums.filter((a) => a.primary_genre === "Alternative Rock / Indie II").length / S.nAlb).toFixed(0)}% of everything on the lists, which is part of why the family-level view above is more useful than the genre-level one.

```js
const PANELS = [
  {color: PURPLE, title: "Alternative Rock / Indie", test: (e) => e.sup === "Alternative Rock / Indie", note: "super-genre"},
  {color: PURPLE, title: "Golden Age / Classic Rock", test: (e) => e.sup === "Golden Age / Classic Rock", note: "super-genre"},
  {color: PURPLE, title: "Punk / New Wave", test: (e) => e.sup === "Punk (Rock) / (New) Wave", note: "super-genre"},
  {color: PURPLE, title: "Contemporary Rock", test: (e) => e.sup === "Contemporary (Rock)", note: "super-genre"},
  {color: FAMILY_PALETTE["Pop (Music)"], title: "Pop", test: (e) => e.cluster === "Pop (Music)", note: "family"},
  {color: FAMILY_PALETTE["Rap / Hip-Hop Music"], title: "Rap / Hip-Hop", test: (e) => e.cluster === "Rap / Hip-Hop Music", note: "family"},
  {color: FAMILY_PALETTE["Rhythm 'N' Blues (R&B)"], title: "R&B", test: (e) => e.cluster === "Rhythm 'N' Blues (R&B)", note: "family"},
  {color: FAMILY_PALETTE["EDM / Dance"], title: "EDM / Dance", test: (e) => e.cluster === "EDM / Dance", note: "family"}
];
function panelsChart() {
  const cols = 4, pw = 200, ph = 120, gap = 14, m = {l: 8, r: 8, t: 36, b: 24};
  const width = cols * pw + (cols - 1) * gap, height = 2 * ph + gap + 6;
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, height]).attr("width", width).attr("height", height).attr("style", SVG_STYLE)
    .attr("role", "img").attr("aria-label", "Eight small charts showing each super-genre or family's share of albums in five-year groups of lists. Alternative Rock / Indie falls; Pop, Punk / New Wave and R&B rise.");
  PANELS.forEach((p, i) => {
    const ox = (i % cols) * (pw + gap), oy = Math.floor(i / cols) * (ph + gap);
    const vals = BANDS.map((b) => { const r = inBand(withGenre, b); return {key: bandKey(b), n: r.filter(p.test).length, total: r.length, s: share(r, p.test)}; });
    const top = Math.max(d3.max(vals, (v) => v.s) * 1.25, 4);
    const x = d3.scalePoint(vals.map((v) => v.key), [ox + m.l + 14, ox + pw - m.r - 14]);
    const y = d3.scaleLinear([0, top], [oy + ph - m.b, oy + m.t]);
    const g = svg.append("g");
    g.append("rect").attr("x", ox).attr("y", oy).attr("width", pw).attr("height", ph).attr("rx", 6).attr("fill", "#202020");
    g.append("text").attr("x", ox + 10).attr("y", oy + 18).attr("fill", FG).attr("font-size", 13).attr("font-weight", 600).text(p.title);
    g.append("line").attr("x1", ox + m.l).attr("x2", ox + pw - m.r).attr("y1", y(0)).attr("y2", y(0)).attr("stroke", "#3a3a37");
    g.append("path").attr("d", d3.line().x((v) => x(v.key)).y((v) => y(v.s))(vals)).attr("fill", "none").attr("stroke", p.color).attr("stroke-width", 2.5);
    vals.forEach((v, j) => {
      g.append("circle").attr("cx", x(v.key)).attr("cy", y(v.s)).attr("r", 3.5).attr("fill", p.color).attr("stroke", "#202020").attr("stroke-width", 1.5);
      if (j === 0 || j === vals.length - 1) g.append("text").attr("x", x(v.key)).attr("y", y(v.s) - 9).attr("text-anchor", j === 0 ? "start" : "end").attr("fill", MID).attr("font-size", 11.5).attr("font-weight", 600).text(`${v.s.toFixed(0)}%`);
      const html = `<b>${p.title}</b> <span style="color:#898781">(${p.note})</span><br>${v.key}: <b>${v.s.toFixed(1)}%</b> · ${v.n} of ${v.total} albums`;
      g.append("circle").attr("cx", x(v.key)).attr("cy", y(v.s)).attr("r", 14).attr("fill", "transparent").style("cursor", "pointer")
        .on("pointerenter pointermove", (event) => tip.show(event, html)).on("pointerleave", (event) => tip.hide(event));
    });
    g.append("text").attr("x", x(vals[0].key)).attr("y", oy + ph - 8).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 10.5).text("2001–05");
    g.append("text").attr("x", x(vals[4].key)).attr("y", oy + ph - 8).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 10.5).text("2021–25");
  });
  return svg.node();
}
```

<div class="card" data-chart="panels" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:920px;margin:0 auto;position:relative;">

```js
panelsChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);">Share of albums with a usable genre in each five-year group of lists. Each panel has its own vertical scale, so compare the direction and the labels, not the heights. The first four are super-genres inside the Rock family; the other four are families. Albums split between Pop and Rock are not counted in any of the Rock or Pop panels.</p>

### "Pop" is wider than it sounds

Pop climbed from ${S.pop0.toFixed(0)}% to ${S.pop1.toFixed(0)}% of albums between the first and last five years, and in 2025 alone it was ${share(withGenre.filter((e) => e.year === 2025), (e) => e.cluster === "Pop (Music)").toFixed(0)}%. Before you read that as "KEXP listeners have discovered Pop", look at what's inside it. Of the ${popAlbums.length} albums whose primary family is Pop (split albums not included), ${popCount("Indie Pop (Twee)")} are Indie Pop (the Twee side of it), ${popCount("Synthpop & New Romantics")} Synthpop, ${popCount("(Early) Pop Rock & Power Pop")} Power Pop and early Pop Rock, ${popCount("Dream Pop & Shoegaze")} Dream Pop and Shoegaze, ${popCount("Singer/Songwriter")} Singer-Songwriter, ${popCount("Indietronica & Chillwave")} Indietronica and Chillwave and ${popCount("Indie Folk & Freakfolk / New Weird America")} Indie Folk. Only ${popCount("Pop (Music)")} are plain Pop. All of those have Pop as a main super-genre on musicmap. For Indie Pop, Power Pop and Singer-Songwriter it is the only main one, though Indie Pop also has Alternative Rock / Indie as a related one. Dream Pop, Synthpop, Indie Folk and Indietronica have a Rock super-genre as a second main one, and the ones counted here leaned Pop on their other tags.

How much of the rise is just where the line is drawn? I tried it the other way. Counting those seven genres, and the albums split between Pop and Rock, with Rock, the Rock family goes from ${S.rockM0.toFixed(0)}% of albums in 2001 to 2005 to ${S.rockM1.toFixed(0)}% in 2021 to 2025, and Pop goes from ${pct(S.popM0)} to ${pct(S.popM1)}. Most of the Pop rise is those neighbors of Indie Rock, not Pop in the radio sense. What is left is real, though smaller: plain Pop and Dance Pop went from ${inBand(withGenre, first).filter((e) => e.genre === "Pop (Music)" || e.genre === "Dance Pop").length === 1 ? "just 1 album" : `${inBand(withGenre, first).filter((e) => e.genre === "Pop (Music)" || e.genre === "Dance Pop").length} albums`} on the 2001 to 2005 lists to ${inBand(withGenre, last).filter((e) => e.genre === "Pop (Music)" || e.genre === "Dance Pop").length} on the 2021 to 2025 lists. The third view of the year-by-year chart lets you see both.

### Who's growing, who's shrinking

Each row is one MusicBrainz genre or tag. The grey dot is the share of albums carrying it on the 2001 to 2005 lists; the colored dot is the share on the 2021 to 2025 lists. Only terms that appear on at least 40 albums are shown.

```js
// share of entries (album x year) whose album carries each term, early vs late; genre terms only (not-a-genre terms are left out)
const termsByRg = new Map();
for (const r of rawTerms) { if (r.status !== "genre") continue; if (!termsByRg.has(r.release_group_id)) termsByRg.set(r.release_group_id, new Set()); termsByRg.get(r.release_group_id).add(r.term); }
const termShare = (b, term) => share(inBand(E, b), (e) => termsByRg.get(e.rg)?.has(term));
const albumsWith = d3.rollup([...termsByRg.entries()].flatMap(([rg, s]) => [...s].map((t) => [rg, t])), (v) => v.length, (d) => d[1]);
const moverTerms = [...albumsWith.entries()].filter(([, n]) => n >= 40).map(([term, n]) => ({term, n, a: termShare(first, term), b: termShare(last, term)})).map((d) => ({...d, change: d.b - d.a}));
const growers = moverTerms.slice().sort((x, y) => d3.descending(x.change, y.change)).slice(0, 10);
const shrinkers = moverTerms.slice().sort((x, y) => d3.ascending(x.change, y.change)).slice(0, 10);
function moversGenreChart() {
  const width = 880, rowH = 26, m = {l: 170, r: 30, t: 52, b: 22}, gapBetween = 34;
  const rowsAll = [...growers.map((d) => ({...d, up: true})), ...shrinkers.map((d) => ({...d, up: false}))];
  const h = m.t + rowsAll.length * rowH + gapBetween + m.b;
  const maxV = Math.ceil(d3.max(rowsAll, (d) => Math.max(d.a, d.b)) / 10) * 10;
  const x = d3.scaleLinear([0, maxV], [m.l, width - m.r]);
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE)
    .attr("role", "img").attr("aria-label", "The ten genre terms whose share of albums grew most and the ten that shrank most between the 2001 to 2005 and 2021 to 2025 lists.");
  d3.range(0, maxV + 1, 10).forEach((v) => {
    svg.append("line").attr("x1", x(v)).attr("x2", x(v)).attr("y1", m.t - 8).attr("y2", h - m.b).attr("stroke", GRID);
    svg.append("text").attr("x", x(v)).attr("y", m.t - 14).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 11.5).text(`${v}%`);
  });
  const yAt = (i) => m.t + i * rowH + (i >= 10 ? gapBetween : 0) + rowH / 2;
  svg.append("text").attr("x", 4).attr("y", m.t - 14).attr("fill", MID).attr("font-size", 12).attr("font-weight", 600).text("Growing");
  svg.append("text").attr("x", 4).attr("y", yAt(10) - rowH / 2 - 10).attr("fill", MID).attr("font-size", 12).attr("font-weight", 600).text("Shrinking");
  rowsAll.forEach((d, i) => {
    const y = yAt(i), col = d.up ? TEAL : PURPLE;
    svg.append("text").attr("x", m.l - 10).attr("y", y).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", FG).attr("font-size", 13).text(d.term);
    svg.append("line").attr("x1", x(d.a)).attr("x2", x(d.b)).attr("y1", y).attr("y2", y).attr("stroke", col).attr("stroke-width", 3).attr("stroke-opacity", 0.7);
    svg.append("circle").attr("cx", x(d.a)).attr("cy", y).attr("r", 5).attr("fill", SILVER);
    svg.append("circle").attr("cx", x(d.b)).attr("cy", y).attr("r", 5.5).attr("fill", col);
    const html = `<b>${d.term}</b><br>2001–2005: <b>${d.a.toFixed(1)}%</b> of albums<br>2021–2025: <b>${d.b.toFixed(1)}%</b> of albums<br><span style="color:#898781">${d.n} albums carry it in all</span>`;
    svg.append("rect").attr("x", 0).attr("width", width).attr("y", y - rowH / 2).attr("height", rowH).attr("fill", "transparent").style("cursor", "pointer")
      .on("pointerenter pointermove", (event) => tip.show(event, html)).on("pointerleave", (event) => tip.hide(event));
  });
  return svg.node();
}
```

<div class="card" data-chart="movers" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
legend([["2001–2005", SILVER], ["2021–2025, growing", TEAL], ["2021–2025, shrinking", PURPLE]])
```

```js
moversGenreChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);">An album can carry several terms, so the shares don't add to 100%. "Electronic" is shown as the tag it is, even though it only counts toward an album's genre when there is nothing else (see the note above).</p>

### Genres evolve

A genre name is a snapshot. The lists show how the tags on these albums have shifted:

```js
// colours follow the sunburst: indie rock, alternative rock and post-punk are all in the Rock family, indie pop and dream pop in Pop; lighter tints tell lines of the same family apart
const tint = (c, t) => d3.interpolateLab(c, "#ffffff")(t);
const TAGS = [["indie rock", PURPLE], ["alternative rock", tint(PURPLE, 0.35)], ["post-punk", tint(PURPLE, 0.62)], ["indie pop", GOLD], ["dream pop", tint(GOLD, 0.4)]];
function tagsChart() {
  const width = 880, h = 330, m = {l: 48, r: 130, t: 24, b: 34};
  const x = d3.scalePoint(BANDS.map(bandKey), [m.l + 20, width - m.r]);
  const series = TAGS.map(([term, color]) => ({term, color, vals: BANDS.map((b) => ({key: bandKey(b), s: termShare(b, term), n: inBand(E, b).filter((e) => termsByRg.get(e.rg)?.has(term)).length, total: inBand(E, b).length}))}));
  const top = Math.ceil(d3.max(series, (s) => d3.max(s.vals, (v) => v.s)) / 20) * 20;
  const y = d3.scaleLinear([0, top], [h - m.b, m.t]);
  const svg = d3.create("svg").attr("viewBox", [0, 0, width, h]).attr("width", width).attr("height", h).attr("style", SVG_STYLE)
    .attr("role", "img").attr("aria-label", "Share of albums carrying each tag by five-year group of lists. The “indie rock” and “alternative rock” tags fall; “post-punk” rises.");
  d3.range(0, top + 1, 20).forEach((v) => {
    svg.append("line").attr("x1", m.l).attr("x2", width - m.r + 10).attr("y1", y(v)).attr("y2", y(v)).attr("stroke", v === 0 ? "#4a4a46" : GRID);
    svg.append("text").attr("x", m.l - 8).attr("y", y(v)).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", MUTED).attr("font-size", 12).text(`${v}%`);
  });
  BANDS.forEach((b) => svg.append("text").attr("x", x(bandKey(b))).attr("y", h - 10).attr("text-anchor", "middle").attr("fill", MUTED).attr("font-size", 12).text(bandKey(b)));
  // end-of-line names: spread them out so close lines don't print on top of each other
  const labelY = new Map(), byEnd = series.map((s) => ({term: s.term, y: y(s.vals[4].s)})).sort((a, b) => a.y - b.y);
  byEnd.forEach((d, i) => { if (i && d.y < byEnd[i - 1].y + 15) d.y = byEnd[i - 1].y + 15; });
  byEnd.forEach((d) => labelY.set(d.term, d.y));
  const groups = new Map();
  let pinned = null;
  const focus = (t) => groups.forEach((g, k) => g.attr("opacity", !t || k === t ? 1 : 0.15));
  series.forEach((s) => {
    const g = svg.append("g").style("transition", "opacity .15s");
    groups.set(s.term, g);
    g.append("path").attr("d", d3.line().x((v) => x(v.key)).y((v) => y(v.s)).curve(d3.curveMonotoneX)(s.vals)).attr("fill", "none").attr("stroke", s.color).attr("stroke-width", 3);
    s.vals.forEach((v) => g.append("circle").attr("cx", x(v.key)).attr("cy", y(v.s)).attr("r", 4.5).attr("fill", s.color).attr("stroke", SURFACE).attr("stroke-width", 2));
    const end = s.vals[4];
    g.append("text").attr("x", x(end.key) + 12).attr("y", labelY.get(s.term)).attr("dominant-baseline", "middle").attr("fill", s.color).attr("font-size", 13).attr("font-weight", 600).text(s.term);
    const html = `<b>${s.term}</b><br>` + s.vals.map((v) => `${v.key}: <b>${v.s.toFixed(1)}%</b> (${v.n} of ${v.total})`).join("<br>");
    g.append("path").attr("d", d3.line().x((v) => x(v.key)).y((v) => y(v.s))(s.vals)).attr("fill", "none").attr("stroke", "transparent").attr("stroke-width", 18).attr("pointer-events", "stroke").style("cursor", "pointer")
      .on("pointerenter pointermove", (event) => { focus(s.term); tip.show(event, html); }).on("pointerleave", (event) => { focus(pinned); tip.hide(event); })
      .on("click", (event) => { pinned = pinned === s.term ? null : s.term; focus(pinned); event.stopPropagation(); });
  });
  svg.on("click", () => { pinned = null; focus(null); });
  return svg.node();
}
```

<div class="card" data-chart="tags" style="background:#1a1a19;padding:1.5rem 1.5rem 1rem;max-width:900px;margin:0 auto;position:relative;">

```js
tagsChart()
```

</div>

<p style="font-size:13px;color:var(--theme-foreground-muted);">Share of the albums on each five-year group of lists that carry the tag. Tags are applied today, not when the album came out.</p>

- The **"alternative rock"** tag was on ${termShare(first, "alternative rock").toFixed(0)}% of albums on the 2001 to 2005 lists and ${termShare(last, "alternative rock").toFixed(0)}% on the 2021 to 2025 lists.
- The **"indie rock"** tag was on ${termShare(first, "indie rock").toFixed(0)}% in 2001 to 2005, peaked at ${d3.max(BANDS, (b) => termShare(b, "indie rock")).toFixed(0)}%, and was on ${termShare(last, "indie rock").toFixed(0)}% by 2021 to 2025.

A caution that applies to everything above: the tags are applied by MusicBrainz users today, and not necessarily when an album came out. A record from 2003 is labeled with today's vocabulary. So some of what looks like a change in the music is a change in the words, and some of what looks like a fading genre is just a name people stopped reaching for.

<div style="border-left:3px solid #58cec8; padding:0.85rem 1.25rem; margin:1.25rem 0;">
  <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.04em; color:var(--theme-foreground-faint); margin-bottom:0.4rem;">Note from John</div>
  <div style="font-size:15px; line-height:1.6; color:var(--theme-foreground-muted);">Here's what these charts can't tell us. The labels are crowd-sourced and uneven: famous albums have hundreds of votes, small ones have a few, and about 6% of albums have no genre information at all. The hierarchy is one person's scheme, and I mapped to it by hand: musicmap makes calls that others would make differently (filing Indie Pop under Pop rather than Rock is the clearest), and I made calls too, about which terms to set aside and how deep to map vague ones like "rock", "alternative" or "electronic". Someone else doing this exercise would get somewhat different shares. Musicmap's research runs to 2016, so newer sounds are filed under older names. Musicmap itself cautions that sorting albums into genres oversimplifies them. The lists are listeners' favorites, so this describes what one Indie-leaning public radio audience loves, not music in general.</div>
</div>

<p style="font-size:12px;color:var(--theme-foreground-muted);">The genre hierarchy is from <a href="https://musicmap.info/">musicmap.info</a>, &copy; Kwinten Crauwels, and is not covered by this site's Creative Commons license. This project is not affiliated with or endorsed by musicmap. Genre and tag data are from MusicBrainz (CC BY-NC-SA 3.0), and the genre tables built from them are shared under that license.</p>

```js
addExpandButtons((id) => id === "hero" ? heroUI.mode : undefined);
```

<style>
/* "two places" table: wrap long names and headings instead of cutting them off */
.homes table th, .homes table td { white-space: normal !important; overflow: visible !important; text-overflow: clip !important; vertical-align: bottom; padding-right: 10px; }
.homes table td { vertical-align: top; }
.homes table tr > :first-child { display: none; } /* empty selection column */
.homes table tr > :nth-child(2) { min-width: 6.5rem; }
@media (max-width: 480px) { .homes table { font-size: 11.5px; } .homes table th, .homes table td { padding-left: 0; padding-right: 6px; } .homes table tr > :last-child { padding-right: 0; } .homes table tr > :nth-child(2) { min-width: 4.5rem; } }
.gh { max-width: 1100px; font-size: 14px; color: #dcdcd6; }
.gh-dim { color: #898781; font-size: 12.5px; font-weight: 400; }
.gh-top { display: flex; gap: 1.5rem; flex-wrap: wrap; margin-bottom: .75rem; }
.gh-crumbs { margin: .25rem 0 1rem; font-size: 14px; }
.gh-crumbs a, .gh-trace a { color: #58cec8; }
.gh-cols { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2rem; }
@media (max-width: 800px) { .gh-cols { grid-template-columns: 1fr; } }
.gh-h { font-weight: 600; margin-bottom: .5rem; }
.gh-row { display: grid; grid-template-columns: minmax(120px, 42%) 1fr; gap: .6rem; align-items: center; padding: 3px 0; cursor: pointer; }
.gh-row:hover .gh-label { text-decoration: underline; }
.gh-label { font-size: 13.5px; overflow-wrap: anywhere; }
.gh-bar { position: relative; height: 20px; background: rgba(128,128,128,.12); border-radius: 3px; }
.gh-bar span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 3px; opacity: .85; }
.gh-bar b { position: absolute; left: 6px; top: 1px; font-size: 12px; font-weight: 600; color: #fff; text-shadow: 0 0 3px #000; }
.gh-badge { margin-left: 6px; font-size: 10.5px; padding: 1px 5px; border-radius: 8px; border: 1px solid #6f6d68; color: #898781; white-space: nowrap; }
.gh-badge.off { border-color: #d6b45b; color: #d6b45b; }
.gh-albums { max-height: 420px; overflow-y: auto; overflow-x: hidden; border: 1px solid #33322f; border-radius: 6px; padding: 2px 10px; scrollbar-color: #55544f #1a1a19; }
.gh-more { margin-top: .5rem; }
.gh-albums a { display: block; padding: 3px 0; font-size: 13.5px; cursor: pointer; text-decoration: none; color: inherit; }
.gh-albums a:hover { text-decoration: underline; }
.gh-album { margin: .6rem 0 .2rem; font-size: 15px; }
.gh-primary { margin-bottom: .6rem; font-size: 13.5px; }
.gh-t { width: 100%; font-size: 12.5px; border-collapse: collapse; }
.gh-t th { text-align: left; color: #898781; font-weight: 500; border-bottom: 1px solid #44433f; padding: 3px 6px; }
.gh-t td { color: #dcdcd6; padding: 3px 6px; border-bottom: 1px solid rgba(128,128,128,.15); vertical-align: top; }
.gh-ex td { color: #898781; text-decoration: line-through; text-decoration-color: rgba(128,128,128,.4); }
</style>
