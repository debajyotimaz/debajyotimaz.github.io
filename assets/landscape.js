/* Research landscape: topics as bubbles, papers as dots. Hover a paper or topic to see
   what it connects to (everything else fades); click a paper to open it.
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
  const card = document.getElementById("lsCard"), stage = document.getElementById("lsStage"), svg = document.getElementById("lsSvg"), detail = document.getElementById("lsDetail");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

  const theme = Object.fromEntries(L.themes.map((t) => [t.id, t]));
  const papers = L.papers.map((c) => {
    const pub = S.publications.find((p) => p.title.startsWith(c.match));
    return pub ? { ...c, pub, ids: [c.theme, ...(c.also || [])] } : null;
  }).filter(Boolean);
  const openUrl = (p) => (p.pub.links && (p.pub.links.Paper || Object.values(p.pub.links)[0])) || null;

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
  const mark = (node, themes, p, color) => {
    node.classList.add("f"); node.dataset.t = themes.join(" ");
    if (p != null) node.dataset.p = p;
    if (color) node.style.setProperty("--c", color);
    return node;
  };
  const curve = (a, b, bend) => {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    return `M${a[0]} ${a[1]} Q${mx - (dy / len) * bend} ${my + (dx / len) * bend} ${b[0]} ${b[1]}`;
  };

  // Bubbles, each with a small constellation inside.
  L.themes.forEach((t, ti) => {
    const [cx, cy, r] = t.c;
    const g = mark(el("g", {}, gBub), [t.id], null, t.color);
    const b = el("g", { class: "bub-breathe", style: `animation-delay:${-ti * 1.7}s` }, g);
    el("circle", { class: "bub", cx, cy, r }, b);
    const rand = rng(97 + ti * 31), n = t.satellite ? 4 : 8, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + rand() * 0.6, d = r * (0.58 + rand() * 0.34);
      pts.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d]);
    }
    pts.forEach((p, i) => { const q = pts[(i + 1) % n]; el("line", { class: "net-line", x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, g); });
    pts.forEach((p, i) => el("circle", { class: "net-dot", cx: p[0], cy: p[1], r: i % 2 ? 3 : 4.4, style: `animation-delay:${-rand() * 5}s` }, g));
  });

  // Topic-to-topic links, with a pulse travelling along the strong ones.
  L.links.forEach((k, i) => {
    const d = curve(theme[k.a].hub, theme[k.b].hub, k.bend);
    const g = mark(el("g", {}, gLink), [k.a, k.b]); g.dataset.link = "1";
    el("path", { class: k.kind === "strong" ? "link-strong" : "link-soft", d }, g);
    if (k.kind === "strong") {
      const c = el("circle", { class: "pulse", r: 3.4 }, g);
      el("animateMotion", { dur: 6 + i * 1.3 + "s", repeatCount: "indefinite", path: d, begin: -i * 2 + "s" }, c);
    }
  });

  // Paper-to-topic curves: faint at rest, bold and coloured on hover.
  papers.forEach((p, i) => {
    const g = mark(el("g", {}, gPL), p.ids, i);
    p.ids.forEach((id, k) => {
      const path = el("path", { class: "link-paper" + (k ? " also" : ""), d: curve(p.at, theme[id].hub, k ? 22 : 8) }, g);
      path.style.setProperty("--c", theme[id].color);
    });
  });

  const fo = (x, y, w, h, html, cls, parent) => {
    const f = el("foreignObject", { x, y, width: w, height: h }, parent || gLbl);
    const d = document.createElementNS(XH, "div"); d.className = cls; d.innerHTML = html; f.appendChild(d);
    return f;
  };

  // Hubs and titles.
  L.themes.forEach((t) => {
    const [hx, hy] = t.hub, g = mark(el("g", { class: "hub", tabindex: 0, role: "button", "aria-label": t.label }, gNode), [t.id], null, t.color);
    el("circle", { class: "halo", cx: hx, cy: hy, r: 25 }, g);
    el("circle", { class: "ring", cx: hx, cy: hy, r: 25 }, g);
    el("use", { href: "#ic-" + t.icon, x: hx - 12, y: hy - 12, width: 24, height: 24 }, g);
    g.addEventListener("mouseenter", () => hover({ kind: "theme", t }));
    g.addEventListener("mouseleave", () => hover(null));
    g.addEventListener("focus", () => hover({ kind: "theme", t }));
    g.addEventListener("blur", () => hover(null));
    g.addEventListener("click", (e) => { e.stopPropagation(); pin = pin && pin.t === t ? null : { kind: "theme", t }; hover(null); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); g.dispatchEvent(new MouseEvent("click", { bubbles: true })); } });
    const [tx, ty, tw] = t.text;
    fo(tx, ty, tw, 60, `${t.n ? `<span class="n">${t.n}</span>` : ""}<span class="t">${esc(t.label)}</span>`, "tt", g);
  });

  // Papers.
  const dots = papers.map((p, i) => {
    const [x, y] = p.at, home = theme[p.theme];
    const g = mark(el("g", { class: "pdot", tabindex: 0, role: "button", "aria-label": p.pub.title }, gNode), p.ids, i, home.color);
    el("circle", { class: "halo", cx: x, cy: y, r: 12 }, g);
    el("circle", { class: "core", cx: x, cy: y, r: 6.5 }, g);
    g.addEventListener("mouseenter", () => hover({ kind: "paper", i }));
    g.addEventListener("mouseleave", () => hover(null));
    g.addEventListener("focus", () => hover({ kind: "paper", i }));
    g.addEventListener("blur", () => hover(null));
    const choose = () => { pin = { kind: "paper", i }; hover(null); };
    g.addEventListener("click", (e) => { e.stopPropagation(); choose(); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } });
    const lw = p.w || 140;
    let fx = x + 14, fy = y - 10;
    if (p.side === "l") fx = x - 14 - lw;
    if (p.side === "b") { fx = x - lw / 2; fy = y + 13; }
    fo(fx, fy, lw, 52, `<b>${esc(p.label)}</b>`, "lbl " + p.side, g);
    return g;
  });

  // Focus: light up what the hovered item touches, fade the rest.
  let pin = null;
  function apply(f) {
    if (!f) { svg.classList.remove("has-focus"); svg.querySelectorAll(".f.on,.pdot.sel").forEach((n) => n.classList.remove("on", "sel")); return; }
    svg.classList.add("has-focus");
    const ids = f.kind === "paper" ? papers[f.i].ids : [f.t.id];
    svg.querySelectorAll(".f").forEach((n) => {
      const ts = n.dataset.t.split(" ");
      const on = f.kind === "paper" && n.dataset.p != null ? +n.dataset.p === f.i : f.kind === "paper" && n.dataset.link ? ts.every((t) => ids.includes(t)) : ts.some((t) => ids.includes(t));
      n.classList.toggle("on", on);
    });
    dots.forEach((d, j) => d.classList.toggle("sel", f.kind === "paper" && j === f.i));
  }
  function show(f) {
    if (!f) { detail.className = "ls-detail"; detail.innerHTML = `<span class="hint">Hover a topic or paper to follow its connections. Click a paper for its links.</span>`; return; }
    if (f.kind === "paper") {
      const p = papers[f.i], u = openUrl(p);
      detail.className = "ls-detail on";
      detail.style.setProperty("--c", theme[p.theme].color);
      detail.innerHTML = `<div class="v">${esc(p.pub.venue)} · ${esc(p.ids.map((id) => theme[id].label).join(" · "))}</div><div class="t">${esc(p.pub.title)}</div>${p.pub.finding ? `<div class="d">${esc(p.pub.finding)}</div>` : ""}<div class="go">Click for links ↗</div>`;
    } else {
      const t = f.t, ps = papers.filter((p) => p.ids.includes(t.id));
      detail.className = "ls-detail on";
      detail.style.setProperty("--c", t.color);
      detail.innerHTML = `<div class="v">${t.n ? "Topic " + t.n : "Related area"}${pin && pin.t === t ? " · pinned" : ""}</div><div class="t">${esc(t.label)}</div><div class="d">${esc(t.blurb || "")}</div><div class="d">${ps.map((p) => esc(p.label)).join(" · ")}</div>`;
    }
  }
  const links = (pub) => Object.entries(pub.links || {}).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)} ↗</a>`).join("");
  function showCard() {
    if (!pin || pin.kind !== "paper") { card.classList.remove("show"); return; }
    const p = papers[pin.i], s = stage.clientWidth / W, [x, y] = p.at;
    card.style.setProperty("--c", theme[p.theme].color);
    card.innerHTML = `<button class="x" aria-label="Close">×</button><div class="v">${esc(p.pub.venue)}</div><h3>${esc(p.pub.title)}</h3>${p.pub.finding ? `<p>${esc(p.pub.finding)}</p>` : ""}<div class="lk">${links(p.pub)}</div>`;
    card.classList.add("show");
    const cw = card.offsetWidth, ch = card.offsetHeight;
    // Put the card on a side that does not cover the paper's own name.
    const sw = stage.clientWidth, sh = stage.clientHeight;
    let left, top = y * s - 30;
    if (p.side !== "r" && x * s + 24 + cw <= sw - 12) left = x * s + 24;
    else if (p.side !== "l" && x * s - cw - 24 >= 12) left = x * s - cw - 24;
    else { left = x * s - cw / 2; top = y * s + 34; if (top + ch > sh - 12) top = y * s - ch - 34; }
    card.style.left = Math.max(12, Math.min(sw - cw - 12, left)) + "px";
    card.style.top = Math.max(12, Math.min(sh - ch - 12, top)) + "px";
  }
  function clear() { pin = null; hover(null); }
  function hover(f) { const cur = f || pin; apply(cur); show(cur); showCard(); }
  card.addEventListener("click", (e) => { e.stopPropagation(); if (e.target.closest(".x")) clear(); });
  stage.addEventListener("click", clear);
  addEventListener("keydown", (e) => { if (e.key === "Escape") clear(); });
  show(null);

  // Narrow screens: a plain list.
  const list = document.getElementById("lsList");
  if (list) list.innerHTML = L.themes.map((t) => {
    const ps = papers.filter((p) => p.theme === t.id);
    return ps.length ? `<section style="--c:${t.color}"><h2>${t.n ? t.n + " · " : ""}${esc(t.label)}</h2><p>${esc(t.blurb || "")}</p><ul>${ps.map((p) =>
      `<li><a href="${esc(openUrl(p) || "#")}">${esc(p.pub.title)}</a> <span style="color:var(--muted)">(${esc(p.pub.venue)})</span></li>`).join("")}</ul></section>` : "";
  }).join("");
})();
