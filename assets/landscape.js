/* Research landscape: themes as bubbles, papers as dots, connections between them.
   Content lives in data.js (SITE.landscape + SITE.publications). No build step. */
(() => {
  const S = window.SITE, L = S && S.landscape;
  if (!L) return;
  const NS = "http://www.w3.org/2000/svg", XH = "http://www.w3.org/1999/xhtml";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const rng = (seed) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

  const [W, H] = L.size;
  const stage = document.getElementById("lsStage"), svg = document.getElementById("lsSvg");
  const card = document.getElementById("lsCard");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  const theme = Object.fromEntries(L.themes.map((t) => [t.id, t]));
  const papers = L.papers.map((c) => {
    const pub = S.publications.find((p) => p.title.startsWith(c.match));
    return pub ? { ...c, pub } : null;
  }).filter(Boolean);

  const defs = el("defs", {}, svg);
  const ICONS = {
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5L15.5 10"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 3.5 3L16 12l4 4"/>',
    graph: '<circle cx="6" cy="17" r="2.2"/><circle cx="18" cy="17" r="2.2"/><circle cx="12" cy="6" r="2.2"/><path d="M12 8.2v3.3M10.5 12.5L7 15M13.5 12.5L17 15"/>',
  };
  for (const k in ICONS) {
    const s = el("symbol", { id: "ic-" + k, viewBox: "0 0 24 24" }, defs);
    s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor");
    s.setAttribute("stroke-width", "1.7"); s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
    s.innerHTML = ICONS[k];
  }

  const gBub = el("g", {}, svg), gLink = el("g", {}, svg), gPL = el("g", {}, svg), gNode = el("g", {}, svg), gLbl = el("g", {}, svg);
  const mark = (node, themes, p) => { node.classList.add("f"); node.dataset.t = themes.join(" "); if (p != null) node.dataset.p = p; return node; };

  // Bubbles with a small constellation inside each.
  L.themes.forEach((t, ti) => {
    const [cx, cy, r] = t.c;
    const g = mark(el("g", {}, gBub), [t.id]);
    const b = el("g", { class: "bub-breathe", style: `animation-delay:${-ti * 1.7}s` }, g);
    el("circle", { class: "bub" + (t.satellite ? " sat" : ""), cx, cy, r }, b);
    const rand = rng(97 + ti * 31), n = t.satellite ? 4 : 8, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + rand() * 0.6, d = r * (0.58 + rand() * 0.34);
      pts.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d]);
    }
    pts.forEach((p, i) => { const q = pts[(i + 1) % n]; el("line", { class: "net-line", x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, g); });
    pts.forEach((p, i) => { if (i % 3 === 0) el("line", { class: "net-line", x1: p[0], y1: p[1], x2: t.hub[0], y2: t.hub[1], "stroke-opacity": ".5" }, g); });
    pts.forEach((p, i) => el("circle", { class: "net-dot", cx: p[0], cy: p[1], r: i % 2 ? 3.2 : 4.6, style: `animation-delay:${-rand() * 5}s` }, g));
  });

  // Theme-to-theme links, with a pulse travelling along the strong ones.
  L.links.forEach((k, i) => {
    const a = theme[k.a].hub, b = theme[k.b].hub, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const d = `M${a[0]} ${a[1]} Q${mx - (dy / len) * k.bend} ${my + (dx / len) * k.bend} ${b[0]} ${b[1]}`;
    const g = mark(el("g", {}, gLink), [k.a, k.b]);
    el("path", { class: k.kind === "strong" ? "link-strong" : "link-soft", d }, g);
    if (k.kind === "strong") {
      const c = el("circle", { class: "pulse", r: 3.4 }, g);
      const m = el("animateMotion", { dur: 6 + i * 1.3 + "s", repeatCount: "indefinite", path: d, begin: -i * 2 + "s" }, c);
    }
  });

  // Paper-to-theme lines.
  papers.forEach((p, i) => {
    const home = theme[p.theme], g = mark(el("g", {}, gPL), [p.theme, ...(p.also || [])], i);
    if (!home.satellite) el("line", { class: "link-paper", x1: p.at[0], y1: p.at[1], x2: home.hub[0], y2: home.hub[1] }, g);
    (p.also || []).forEach((o) => el("line", { class: "link-also", x1: p.at[0], y1: p.at[1], x2: theme[o].hub[0], y2: theme[o].hub[1] }, g));
  });

  const fo = (x, y, w, h, html, cls) => {
    const f = el("foreignObject", { x, y, width: w, height: h }, gLbl);
    const d = document.createElementNS(XH, "div"); d.className = cls; d.innerHTML = html; f.appendChild(d);
    return f;
  };

  // Hubs and their titles.
  L.themes.forEach((t) => {
    const [hx, hy] = t.hub, g = mark(el("g", { class: "hub", tabindex: 0, role: "button", "aria-label": t.label }, gNode), [t.id]);
    el("circle", { class: "halo", cx: hx, cy: hy, r: 25 }, g);
    el("circle", { class: "ring", cx: hx, cy: hy, r: 25 }, g);
    el("use", { href: "#ic-" + t.icon, x: hx - 12, y: hy - 12, width: 24, height: 24 }, g);
    g.addEventListener("mouseenter", () => focus([t.id]));
    g.addEventListener("mouseleave", () => unfocus());
    g.addEventListener("click", (e) => { e.stopPropagation(); pinTheme(t); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pinTheme(t); } });
    const [tx, ty, tw] = t.text;
    mark(fo(tx, ty, tw, 120, `${t.n ? `<span class="n">${t.n}</span>` : ""}<span class="t">${esc(t.label)}</span>${t.blurb ? `<span class="d">${esc(t.blurb)}</span>` : ""}`, "tt" + (t.satellite ? " sat" : "")), [t.id]);
  });

  // Papers.
  const dots = papers.map((p, i) => {
    const [x, y] = p.at, g = mark(el("g", { class: "pdot", tabindex: 0, role: "button", "aria-label": p.pub.title }, gNode), [p.theme, ...(p.also || [])], i);
    el("circle", { class: "halo", cx: x, cy: y, r: 11 }, g);
    el("circle", { class: "core", cx: x, cy: y, r: 6.5 }, g);
    g.addEventListener("mouseenter", () => { focus([p.theme, ...(p.also || [])], i); preview(i); });
    g.addEventListener("mouseleave", () => { unfocus(); hideCard(); });
    g.addEventListener("focus", () => { focus([p.theme, ...(p.also || [])], i); preview(i); });
    g.addEventListener("blur", () => { unfocus(); hideCard(); });
    g.addEventListener("click", (e) => { e.stopPropagation(); pinPaper(i); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pinPaper(i); } });
    const lw = p.w || 200, lh = 96, v = p.pub.venue.replace(/^Findings of /, "Findings ").replace(/^ACM /, "");
    const html = `<b>${esc(p.label)}</b><i>(${esc(v)})</i>`;
    let fx = x + 14, fy = y - 10;
    if (p.side === "l") fx = x - 14 - lw;
    if (p.side === "b") { fx = x - lw / 2; fy = y + 14; }
    mark(fo(fx, fy, lw, lh, html, "lbl " + p.side), [p.theme, ...(p.also || [])], i);
    return g;
  });

  // Focus handling: dim everything except what the hovered item touches.
  let pinned = null;
  function focus(ids, pi) {
    svg.classList.add("has-focus");
    svg.querySelectorAll(".f").forEach((n) => {
      const ts = n.dataset.t.split(" ");
      const on = pi != null && n.dataset.p != null ? +n.dataset.p === pi : ts.some((t) => ids.includes(t));
      n.classList.toggle("on", on);
    });
  }
  function unfocus() {
    if (pinned) return restorePinned();
    svg.classList.remove("has-focus");
    svg.querySelectorAll(".f.on").forEach((n) => n.classList.remove("on"));
  }
  function restorePinned() {
    if (pinned.kind === "paper") { const p = papers[pinned.i]; focus([p.theme, ...(p.also || [])], pinned.i); }
    else focus([pinned.id]);
  }

  // Card
  const scale = () => stage.clientWidth / W;
  function place(x, y) {
    const s = scale(), cw = card.offsetWidth, ch = card.offsetHeight;
    let left = x * s + 22, top = y * s - 20;
    if (left + cw > stage.clientWidth - 12) left = x * s - cw - 22;
    left = Math.max(12, left);
    top = Math.max(12, Math.min(stage.clientHeight - ch - 12, top));
    card.style.left = left + "px"; card.style.top = top + "px";
  }
  const links = (pub) => Object.entries(pub.links || {}).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)} ↗</a>`).join("");
  function preview(i) {
    if (pinned) return;
    const p = papers[i];
    card.className = "ls-card";
    card.innerHTML = `<div class="v">${esc(p.pub.venue)}</div><h3>${esc(p.pub.title)}</h3>`;
    place(p.at[0], p.at[1]); card.classList.add("show");
  }
  function pinPaper(i) {
    const p = papers[i];
    pinned = { kind: "paper", i };
    dots.forEach((d, j) => d.classList.toggle("sel", j === i));
    card.className = "ls-card pin";
    card.innerHTML = `<button class="x" aria-label="Close">×</button><div class="v">${esc(p.pub.venue)}</div><h3>${esc(p.pub.title)}</h3><p>${esc(p.pub.finding || "")}</p><div class="lk">${links(p.pub)}</div>`;
    place(p.at[0], p.at[1]); card.classList.add("show");
    stage.classList.add("pinned"); restorePinned();
  }
  function pinTheme(t) {
    pinned = { kind: "theme", id: t.id };
    dots.forEach((d) => d.classList.remove("sel"));
    const list = papers.map((p, i) => [p, i]).filter(([p]) => p.theme === t.id || (p.also || []).includes(t.id));
    card.className = "ls-card pin";
    card.innerHTML = `<button class="x" aria-label="Close">×</button><div class="v">${esc(t.n ? "Theme " + t.n : "Related area")}</div><h3>${esc(t.label)}</h3>${t.blurb ? `<p>${esc(t.blurb)}</p>` : ""}<ul>${list.map(([p, i]) => `<li><button data-i="${i}">${esc(p.label)}</button></li>`).join("")}</ul>`;
    place(t.hub[0], t.hub[1]); card.classList.add("show");
    stage.classList.add("pinned"); restorePinned();
  }
  function hideCard() { if (!pinned) card.classList.remove("show"); }
  function clear() {
    pinned = null; stage.classList.remove("pinned"); dots.forEach((d) => d.classList.remove("sel"));
    card.classList.remove("show", "pin"); unfocus();
  }
  card.addEventListener("click", (e) => {
    if (e.target.closest(".x")) return clear();
    const b = e.target.closest("[data-i]"); if (b) pinPaper(+b.dataset.i);
  });
  stage.addEventListener("click", (e) => { if (!card.contains(e.target)) clear(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") clear(); });

  // Mobile fallback list
  const list = document.getElementById("lsList");
  if (list) list.innerHTML = L.themes.filter((t) => !t.satellite || papers.some((p) => p.theme === t.id)).map((t) =>
    `<section><h2>${t.n ? t.n + " · " : ""}${esc(t.label)}</h2>${t.blurb ? `<p>${esc(t.blurb)}</p>` : ""}<ul>${papers.filter((p) => p.theme === t.id).map((p) =>
      `<li><a href="${esc(Object.values(p.pub.links || {})[0] || "#")}">${esc(p.label)}</a> <span style="color:var(--muted)">(${esc(p.pub.venue)})</span></li>`).join("")}</ul></section>`).join("");
})();
