import * as d3 from "npm:d3";
import {html} from "npm:htl";
import {makeTooltip} from "./tooltip.js";

const FG = "#f0efec", MID = "#c9c8c3", MUTED = "#898781", RULE = "#33322f";
const tip = makeTooltip({minWidth: 150, maxWidth: 280});
// Inner ring = these standard colors; the middle and outer rings are the same color mixed toward white.
export const FAMILY_PALETTE = {
  "Rock": "#9c57f3", "Pop (Music)": "#d6b45b", "EDM / Dance": "#58cec8", "Rap / Hip-Hop Music": "#6fa8ff", "Rhythm 'N' Blues (R&B)": "#e0709a",
  "Country": "#c98a52", "Downtempo / Ambient": "#79c27b", "Blue Note": "#5b5fc7", "Industrial & Gothic": "#b04a4a", "(Heavy) Metal": "#a8a8a8",
  "Jamaican (Music) / Reggae": "#c6d84a", "World": "#e07b39"
};
// Albums whose Pop and Rock votes are exactly level: drawn as purple and gold stripes. The outer rings name the pair each one sits between.
export const SPLIT = "Pop / Rock split";
export const SPLIT_CSS = `repeating-linear-gradient(45deg, ${FAMILY_PALETTE["Rock"]} 0 3px, ${FAMILY_PALETTE["Pop (Music)"]} 3px 6px)`;
export function addSplitPattern(svg, id, shade = (c) => c) {
  const p = svg.append("defs").append("pattern").attr("id", id).attr("patternUnits", "userSpaceOnUse").attr("width", 8).attr("height", 8).attr("patternTransform", "rotate(45)");
  p.append("rect").attr("width", 8).attr("height", 8).attr("fill", shade(FAMILY_PALETTE["Rock"]));
  p.append("rect").attr("width", 4).attr("height", 8).attr("fill", shade(FAMILY_PALETTE["Pop (Music)"]));
  return `url(#${id})`;
}
// Three colour treatments to compare. mix(base, toward, amount) by depth (1 = family, 2 = super-genre, 3 = genre). Text is the same colour on every slice within a treatment.
const PALETTES = {
  "Standard to lighter": {mix: [null, ["#ffffff", 0], ["#ffffff", 0.3], ["#ffffff", 0.55]], text: "#fff", halo: "#111"},
  "Deeper to standard": {mix: [null, ["#000000", 0.35], ["#000000", 0.18], ["#000000", 0]], text: "#fff", halo: "#111"},
  "Dark, standard, light": {mix: [null, ["#000000", 0.38], ["#000000", 0], ["#ffffff", 0.35]], text: "#fff", halo: "#111"}
};
const paletteState = {name: "Dark, standard, light"};
const fillOf = (d) => { const [to, amt] = PALETTES[paletteState.name].mix[d.depth]; return d3.interpolateLab(FAMILY_PALETTE[d.data.cluster] ?? "#888888", to)(amt); };
const GENERAL = "(general)";   // an album or tag whose genre stops at the level above

// One "item" per album (album mode) or per album-and-tag pair (tag mode), placed at family > super-genre > genre.
const place = (a, c, s0, g0, term) => { const s = s0 || c, g = g0 || s; return {a, term, c, s: s === c ? c : s, g: g === s || g === c ? GENERAL : g}; };
const WORDS = {albums: ["album", "albums"], tags: ["genre tag", "genre tags"]};
const plural = (n, mode) => `${n.toLocaleString()} ${WORDS[mode][n === 1 ? 0 : 1]}`;
const sortName = (s) => s.replace(/^the\s+/i, "").toLowerCase();

// Zoomable three-ring genre sunburst + table of the albums in the selected slice.
// albums = genre_albums.csv rows, terms = genre_album_terms.csv rows. palettePicker adds the colour-treatment dropdown (mockup only).
export function makeSunburst({albums, terms, startMode = "tags", palettePicker = false}) {
  const albumById = new Map(albums.map((a) => [a.release_group_id, a]));
  const ITEMS = {
    albums: albums.filter((a) => a.primary_cluster).map((a) => place(a, a.primary_cluster, a.primary_super_genre, a.primary_genre)),
    tags: terms.filter((t) => t.status === "genre" && t.set_aside !== "1" && t.cluster && albumById.has(t.release_group_id)).map((t) => place(albumById.get(t.release_group_id), t.cluster, t.super_genre, t.genre, t.term))
  };
  const WIDTH = 760, RADIUS = WIDTH / 8, LH = 12.5, FONT = 11.5;
  const uid = "gs" + Math.random().toString(36).slice(2, 7);
  const style = html`<style>
    .${uid} { color:${FG}; font-family:var(--sans-serif); }
    .${uid} .bar button { font:inherit; font-size:13px; color:${MID}; background:transparent; border:1px solid #55544f; border-radius:999px; padding:4px 12px; cursor:pointer; margin-right:6px; }
    .${uid} .bar button[aria-pressed="true"] { background:#9c57f3; border-color:#9c57f3; color:#fff; }
    .${uid} .blurb { font-size:13px; line-height:1.5; color:${MID}; margin:0.7rem 0 1rem; max-width:720px; }
    .${uid} .top { display:flex; flex-wrap:wrap; gap:1.25rem; align-items:flex-start; }
    .${uid} .svgbox { flex:1 1 480px; min-width:0; }
    .${uid} .side { flex:1 1 260px; min-width:240px; }
    .${uid} .crumbs { font-size:13px; color:${MUTED}; margin-bottom:0.6rem; line-height:1.7; }
    .${uid} .crumbs a { color:${MID}; cursor:pointer; text-decoration:underline; text-decoration-color:#55544f; }
    .${uid} .row { display:flex; align-items:center; gap:0.55rem; width:100%; background:transparent; border:0; border-top:1px solid ${RULE}; color:${FG}; font:inherit; font-size:13px; padding:5px 2px; text-align:left; cursor:pointer; }
    .${uid} .row:hover { background:#242422; }
    .${uid} .row .sw { width:12px; height:12px; border-radius:3px; flex:none; }
    .${uid} .row .nm { flex:1; min-width:0; }
    .${uid} .row .ct { color:${MID}; font-variant-numeric:tabular-nums; white-space:nowrap; }
    .${uid} .tablebox { margin-top:1.6rem; border-top:1px solid #55544f; padding-top:1rem; }
    .${uid} .thead { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:0.5rem 1rem; margin-bottom:0.5rem; }
    .${uid} .thead h4 { margin:0; font-size:15px; font-weight:600; color:${FG}; }
    .${uid} .thead input { font:inherit; font-size:13px; background:#111; color:${FG}; border:1px solid #55544f; border-radius:6px; padding:4px 8px; width:200px; }
    .${uid} table { border-collapse:collapse; width:100%; font-size:13px; }
    .${uid} .scroll { max-height:420px; overflow-y:auto; overflow-x:hidden; border:1px solid ${RULE}; border-radius:6px; padding:0 10px; scrollbar-color:#55544f #1a1a19; }
    .${uid} th { position:sticky; top:0; background:#1a1a19; text-align:left; color:${MUTED}; font-weight:600; font-size:12px; padding:4px 8px 4px 0; border-bottom:1px solid #55544f; }
    .${uid} td { color:${FG}; padding:5px 8px 5px 0; border-bottom:1px solid ${RULE}; vertical-align:top; line-height:1.4; }
    .${uid} th, .${uid} td { overflow-wrap:anywhere; }
    .${uid} td:nth-child(1), .${uid} td:nth-child(2) { min-width:7rem; overflow-wrap:normal; }
    .${uid} td.yr { white-space:nowrap; color:${MID}; }
    .${uid} td.tg { color:${MID}; }
    .${uid} .more { margin-top:0.7rem; font:inherit; font-size:13px; color:${FG}; background:transparent; border:1px solid #55544f; border-radius:6px; padding:5px 12px; cursor:pointer; }
    .${uid} .fine { font-size:12px; color:${MUTED}; margin-top:0.6rem; }
  </style>`;

  const root_el = html`<div class="${uid}"></div>`;
  const bar = html`<div class="bar"></div>`;
  const blurb = html`<p class="blurb"></p>`;
  const body = html`<div></div>`;
  const MODES = [["albums", "Count albums"], ["tags", "Count genre tags"]];
  const buttons = MODES.map(([m, label]) => { const b = html`<button type="button">${label}</button>`; b.addEventListener("click", () => show(m)); return b; });
  const pick_el = html`<select aria-label="Color treatment" style="font:inherit;font-size:13px;background:#111;color:${FG};border:1px solid #55544f;border-radius:6px;padding:4px 8px;margin-left:0.6rem;">${Object.keys(PALETTES).map((n) => html`<option>${n}</option>`)}</select>`;
  pick_el.value = paletteState.name;
  pick_el.addEventListener("change", () => { paletteState.name = pick_el.value; show(curMode); });
  bar.append(...buttons);
  if (palettePicker) bar.append(html`<span style="color:${MUTED};font-size:13px;margin-left:0.8rem;">Colors:</span>`, pick_el);
  let curMode = startMode;
  root_el.append(style, bar, blurb, body);

  function show(mode) {
    curMode = mode;
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", MODES[i][0] === mode));
    blurb.textContent = mode === "albums"
      ? "Each album is counted once, under its single primary genre. Because so many albums land in Rock, Rock fills most of the circle. The striped slice is albums whose Pop and Rock votes are exactly level; click it to see what each one sits between."
      : "Every genre tag MusicBrainz users have given these albums is counted, not just each album's top pick. An album tagged “indie rock”, “post-punk” and “dream pop” adds a slice to each, so the smaller genres get more of the circle. \"Electronic\" is left out wherever an album has other genre tags.";
    body.replaceChildren(build(mode));
  }

  // Slices run in size order, except that the Pop / Rock split sits between Rock and Pop, as on the year-by-year chart.
  const familyRank = (d) => d.depth === 1 ? ({"Rock": 0, [SPLIT]: 1, "Pop (Music)": 2}[d.data.cluster] ?? 3) : 0;
  function build(mode) {
    const items = ITEMS[mode];
    const tree = {name: "All", children: [...d3.group(items, (d) => d.c)].map(([c, v]) => ({name: c, cluster: c, children: [...d3.group(v, (d) => d.s)].map(([s, w]) => ({name: s, cluster: c, children: [...d3.group(w, (d) => d.g)].map(([g, x]) => ({name: g, cluster: c, items: x, value: x.length}))}))}))};
    const root = d3.partition().size([2 * Math.PI, 4])(d3.hierarchy(tree).sum((d) => d.value || 0).sort((a, b) => familyRank(a) - familyRank(b) || b.value - a.value));
    const total = root.value;
    root.each((d) => d.current = d);
    const pathOf = (d) => d.ancestors().reverse().slice(1).map((a) => a.data.name).join(" › ");
    const arc = d3.arc().startAngle((d) => d.x0).endAngle((d) => d.x1).padAngle((d) => Math.min((d.x1 - d.x0) / 2, 0.004)).padRadius(RADIUS * 1.5)
      .innerRadius((d) => d.y0 * RADIUS).outerRadius((d) => Math.max(d.y0 * RADIUS, d.y1 * RADIUS - 1));
    let focus = root, sel = root, limit = 60, query = "";
    const nice = (d) => d.data.name === GENERAL ? "(general): no more specific genre" : d.data.name;
    const rootName = mode === "albums" ? "All albums" : "All genre tags";

    const svg = d3.create("svg").attr("viewBox", [-WIDTH / 2, -WIDTH / 2, WIDTH, WIDTH]).attr("width", WIDTH).attr("height", WIDTH).attr("style", "max-width:100%;height:auto;display:block;margin:0 auto;")
      .attr("role", "img").attr("aria-label", `Zoomable sunburst of the genre hierarchy (${WORDS[mode][1]}): families, super-genres and genres. Click a slice to zoom in. The table below lists the albums in the selected slice.`);
    const nodes = root.descendants().slice(1);
    // one striped fill per ring, all kept dark: stripes in the lighter shades made the white labels unreadable
    const splitFill = [0.38, 0.28, 0.45].map((amt, i) => addSplitPattern(svg, `${uid}-split-${mode}-${i + 1}`, (c) => d3.interpolateLab(c, "#000000")(amt)));
    const path = svg.append("g").selectAll("path").data(nodes).join("path").attr("fill", (d) => d.data.cluster === SPLIT ? splitFill[d.depth - 1] : fillOf(d)).attr("d", (d) => arc(d.current)).style("cursor", "pointer")
      .on("click", (event, d) => pick(d))
      .on("pointerenter pointermove", (event, d) => tip.show(event, `<b>${nice(d)}</b><br><span style="color:#898781">${pathOf(d)}</span><br>${plural(d.value, mode)} · ${(100 * d.value / total).toFixed(1)}% of all`))
      .on("pointerleave", (event) => tip.hide(event));
    const label = svg.append("g").attr("pointer-events", "none").attr("text-anchor", "middle").style("user-select", "none").selectAll("text").data(nodes).join("text").attr("font-size", FONT).attr("font-weight", 600).attr("fill-opacity", 0);
    const hole = svg.append("circle").datum(root).attr("r", RADIUS).attr("fill", "none").attr("pointer-events", "all").style("cursor", "pointer").on("click", () => zoom(focus.parent || root));
    const centerText = svg.append("text").attr("text-anchor", "middle").attr("pointer-events", "none");

    // ---- geometry once the focus changes (the visible rings are stretched to fill the circle)
    const k = (p) => p.depth === 0 ? 1 : 3 / (3 - p.depth);
    const ry = (y, kk) => y >= 1 ? 1 + (y - 1) * kk : y;
    function targetOf(p) {
      const kk = k(p), w = p.x1 - p.x0;
      root.each((d) => d.target = {x0: Math.max(0, Math.min(1, (d.x0 - p.x0) / w)) * 2 * Math.PI, x1: Math.max(0, Math.min(1, (d.x1 - p.x0) / w)) * 2 * Math.PI, y0: ry(Math.max(0, d.y0 - p.depth), kk), y1: ry(Math.max(0, d.y1 - p.depth), kk)});
    }
    const visible = (d) => d.y0 >= 0.999 && d.x1 - d.x0 > 1e-6;
    const labelTransform = (d) => { const x = (d.x0 + d.x1) / 2 * 180 / Math.PI, y = (d.y0 + d.y1) / 2 * RADIUS; return `rotate(${x - 90}) translate(${y},0) rotate(${x < 180 ? 0 : 180})`; };
    function wrap(name, maxCh) {
      const out = []; let line = "";
      for (const w of name.split(/\s+/)) { if (line && (line + " " + w).length > maxCh) { out.push(line); line = w; } else line = line ? line + " " + w : w; }
      if (line) out.push(line);
      if (out.length > 3) { out.length = 3; out[2] = out[2].replace(/.{0,2}$/, "") + "…"; }
      return out.map((l) => l.length > maxCh + 2 ? l.slice(0, maxCh + 1) + "…" : l);
    }
    // only the ring just outside the focus is labelled; slices too thin for their text stay unlabelled (the list on the right names them)
    function labelLines(d) {
      const t = d.target;
      if (!visible(t) || Math.abs(t.y0 - 1) > 0.001) return null;
      const thick = (t.y1 - t.y0) * RADIUS, arcLen = (t.x1 - t.x0) * ((t.y0 + t.y1) / 2) * RADIUS;
      const lines = wrap(d.data.name, Math.max(6, Math.floor((thick - 14) / (FONT * 0.56))));
      return lines.length * LH <= arcLen - 3 ? lines : null;
    }
    function setLabels() {
      label.each(function (d) {
        const lines = labelLines(d), el = d3.select(this);
        el.selectAll("tspan").remove();
        if (!lines) { el.attr("fill-opacity", 0); return; }
        lines.forEach((l, i) => el.append("tspan").attr("x", 0).attr("dy", i === 0 ? `${0.35 - (lines.length - 1) * 0.55}em` : "1.1em").text(l));
        const P = PALETTES[paletteState.name];
        el.attr("fill", P.text).attr("stroke", P.halo ?? "none").attr("stroke-width", P.halo ? 1.6 : 0).attr("paint-order", "stroke").attr("stroke-linejoin", "round").attr("transform", labelTransform(d.target)).attr("fill-opacity", 1);
      });
    }

    function setCenter(p) {
      centerText.selectAll("tspan").remove();
      const lines = wrap(p === root ? rootName : p.data.name, 16);
      lines.forEach((l, i) => centerText.append("tspan").attr("x", 0).attr("dy", i === 0 ? `${-0.2 - (lines.length - 1) * 0.55}em` : "1.15em").attr("font-size", 13).attr("font-weight", 600).attr("fill", FG).text(l));
      centerText.append("tspan").attr("x", 0).attr("dy", "1.5em").attr("font-size", 12).attr("fill", MID).text(plural(p.value, mode));
    }

    function pick(p) { if (p.children) zoom(p); else select(p); }   // a genre with nothing underneath is only selected
    function zoom(p) {
      focus = p; hole.datum(p.parent || root);
      targetOf(p); setCenter(p); select(p); renderSide();
      label.attr("fill-opacity", 0);
      path.transition().duration(650).tween("data", (d) => { const i = d3.interpolate(d.current, d.target); return (u) => d.current = i(u); })
        .attr("fill-opacity", (d) => visible(d.target) ? 1 : 0).attr("pointer-events", (d) => visible(d.target) ? "auto" : "none").attrTween("d", (d) => () => arc(d.current));
      clearTimeout(zoom.t); zoom.t = setTimeout(setLabels, 700);
    }
    function select(n) { sel = n; limit = 60; path.attr("stroke", (d) => d === sel ? "#ffffff" : "none").attr("stroke-width", 1.5); renderTable(); }

    // ---- right-hand list: the slices of the ring around the focus, with their counts
    const side = html`<div class="side"></div>`;
    function renderSide() {
      const crumbs = html`<div class="crumbs"></div>`;
      const chain = focus.ancestors().reverse();
      chain.forEach((a, i) => {
        const link = html`<a>${a === root ? rootName : a.data.name}</a>`;
        if (a === focus) link.style.cssText = "color:#f0efec;text-decoration:none;cursor:default;font-weight:600;"; else link.addEventListener("click", () => zoom(a));
        crumbs.append(link); if (i < chain.length - 1) crumbs.append(" › ");
      });
      const rows = focus.children.map((c) => {
        const r = html`<button type="button" class="row"><span class="sw" style="background:${c.data.cluster === SPLIT ? SPLIT_CSS : fillOf(c)}"></span><span class="nm">${nice(c)}</span><span class="ct">${c.value.toLocaleString()} · ${(100 * c.value / focus.value).toFixed(1)}%</span></button>`;
        r.addEventListener("click", () => pick(c)); return r;
      });
      side.replaceChildren(crumbs, ...rows);
    }

    // ---- table: the albums in the selected slice
    const tablebox = html`<div class="tablebox"></div>`;
    function renderTable() {
      const its = sel.leaves().flatMap((l) => l.data.items), byAlbum = new Map();
      for (const it of its) { const e = byAlbum.get(it.a.release_group_id) ?? {a: it.a, terms: [], g: it.g === GENERAL ? it.s : it.g}; if (it.term) e.terms.push(it.term); byAlbum.set(it.a.release_group_id, e); }
      const rows = [...byAlbum.values()].sort((x, y) => sortName(x.a.artist_name).localeCompare(sortName(y.a.artist_name)) || x.a.years.localeCompare(y.a.years));
      const q = query.trim().toLowerCase();
      const shown = q ? rows.filter((r) => (r.a.artist_name + " " + r.a.album + " " + r.terms.join(" ")).toLowerCase().includes(q)) : rows;
      const title = sel === root ? rootName.replace("genre tags", "albums") : nice(sel);
      const head = html`<div class="thead"><h4>${title}: ${rows.length.toLocaleString()} album${rows.length === 1 ? "" : "s"}${sel === root || sel.depth === 1 ? "" : html` <span style="color:${MUTED};font-weight:400;font-size:13px">· ${pathOf(sel)}</span>`}</h4></div>`;
      const input = html`<input type="search" placeholder="Filter artist, album${mode === "tags" ? ", tag" : ""}…" aria-label="Filter the table">`;
      input.value = query; input.addEventListener("input", () => { query = input.value; limit = 60; renderTable(); const i2 = tablebox.querySelector("input"); i2.focus(); i2.setSelectionRange(query.length, query.length); });
      head.append(input);
      const tbl = html`<div class="scroll"><table><thead><tr><th>Artist</th><th>Album</th><th>List year</th><th>${mode === "tags" ? "Genre tags in this slice" : "Primary genre"}</th></tr></thead><tbody>${shown.map((r) => html`<tr><td>${r.a.artist_name}</td><td>${r.a.album}</td><td class="yr">${r.a.years}</td><td class="tg">${mode === "tags" ? r.terms.join(", ") : r.g}</td></tr>`)}</tbody></table></div>`;
      const kids = [head, tbl];
      if (shown.length > 9) kids.push(html`<p class="fine">Scroll inside the box to see all ${shown.length.toLocaleString()}.</p>`);
      if (q && !shown.length) kids.push(html`<p class="fine">No albums match “${query}”.</p>`);
      if (mode === "tags") kids.push(html`<p class="fine">An album appears once here even if several of its tags fall in this slice. The "(general)" slices are tags that name a family or super-genre but nothing more specific.</p>`);
      tablebox.replaceChildren(...kids);
    }

    root.each((d) => d.target = d); setCenter(root); setLabels(); renderSide(); select(root);
    return html`<div><div class="top"><div class="svgbox">${svg.node()}<p class="fine" style="text-align:center">Click a slice to zoom in. Click the center to go back up. The white outline marks what the table shows.</p></div>${side}</div>${tablebox}</div>`;
  }

  show(startMode);
  return root_el;
}
