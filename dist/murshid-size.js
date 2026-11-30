import { LitElement as F, nothing as S, html as s, css as R } from "lit";
import { property as L, state as y } from "lit/decorators.js";
const b = () => window.salla ?? window.Salla, B = async () => {
  var r, t;
  try {
    await ((t = (r = b()) == null ? void 0 : r.onReady) == null ? void 0 : t.call(r));
  } catch {
  }
}, D = () => {
  var r, t, e, a, i;
  try {
    const c = ((t = (r = b()) == null ? void 0 : r.lang) == null ? void 0 : t.locale) ?? ((i = (a = (e = b()) == null ? void 0 : e.config) == null ? void 0 : a.get) == null ? void 0 : i.call(a, "user.language_code"));
    if (typeof c == "string" && c) return c.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, j = () => D() === "en", n = (r, t) => j() ? t : r, h = (r, t = "") => {
  if (r == null) return t;
  if (typeof r == "string") {
    const e = r.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return h(JSON.parse(e), t);
      } catch {
      }
    return e || t;
  }
  if (typeof r == "number" || typeof r == "boolean") return String(r);
  if (typeof r == "object") {
    const e = r, a = e[D()] ?? e.ar ?? e.en ?? Object.values(e).find((i) => typeof i == "string" && i);
    return typeof a == "string" && a.trim() ? a : t;
  }
  return t;
}, x = (r, t = "") => {
  const e = Array.isArray(r) ? r[0] : r, a = typeof e == "object" && e ? e.value : e;
  return a == null || a === "" ? t : String(a);
}, d = (r, t = 0) => {
  const e = Number(r);
  return r === "" || r == null || !Number.isFinite(e) ? t : e;
}, g = (r, t = !1) => r == null || r === "" ? t : r === !0 || r === "true" || r === 1 || r === "1", O = (r) => Array.isArray(r) ? r : [], E = (r) => {
  var t, e;
  try {
    const a = (e = (t = b()) == null ? void 0 : t.money) == null ? void 0 : e.call(t, r);
    if (a) return String(a);
  } catch {
  }
  return `${Math.round(r * 100) / 100} ${n("ر.س", "SAR")}`;
};
async function P(r, t = 1, e) {
  var a, i, c;
  await B();
  try {
    return await ((c = (i = (a = b()) == null ? void 0 : a.cart) == null ? void 0 : i.addItem) == null ? void 0 : c.call(i, e ? { id: r, quantity: t, notes: e } : { id: r, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function W(r, t = !0) {
  var e, a, i;
  try {
    (i = t ? (e = b()) == null ? void 0 : e.success : (a = b()) == null ? void 0 : a.error) == null || i(r);
  } catch {
  }
}
const H = (r, t) => {
  var e, a, i;
  try {
    (i = (a = (e = b()) == null ? void 0 : e.event) == null ? void 0 : a.on) == null || i.call(a, r, t);
  } catch {
  }
}, v = "tw_smart_mem_v1", G = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function z() {
  try {
    return { ...G(), ...JSON.parse(localStorage.getItem(v) || "{}") };
  } catch {
    return G();
  }
}
function Y(r) {
  try {
    localStorage.setItem(v, JSON.stringify(r));
  } catch {
  }
}
function $(r) {
  const t = z();
  return r(t), Y(t), t;
}
function T() {
  let r = !1;
  try {
    r = !sessionStorage.getItem(v), sessionStorage.setItem(v, "1");
  } catch {
  }
  return r ? $((t) => {
    t.visits += 1, t.last = Date.now();
  }) : z();
}
const k = (r, t = 1) => $((e) => {
  e.seen[r.id] = (e.seen[r.id] || 0) + t, e.prices = [...e.prices.slice(-29), r.price], r.category && (e.tags[r.category] = (e.tags[r.category] || 0) + t);
}), A = (r, t) => $((e) => {
  e.answers[r] = t;
});
let N = !1;
function q() {
  N || (N = !0, H("cart::item.added", (r) => {
    var e;
    const t = Number(((e = r == null ? void 0 : r.data) == null ? void 0 : e.product_id) ?? 0);
    t && $((a) => {
      a.carted.includes(t) || (a.carted = [...a.carted.slice(-40), t]);
    });
  }));
}
const J = () => {
  const r = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || r >= 700 && r < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || r < 700 ? "mobile" : "desktop";
}, U = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var K = Object.defineProperty, X = (r, t, e, a) => {
  for (var i = void 0, c = r.length - 1, l; c >= 0; c--)
    (l = r[c]) && (i = l(t, e, i) || i);
  return i && K(t, e, i), i;
};
const Q = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, I = /* @__PURE__ */ new Set();
function V(r) {
  const t = Q[r];
  if (!t || I.has(t)) return t;
  I.add(t);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), t;
}
const Z = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, tt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], M = class M extends F {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), q(), T();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var e;
      t.some((a) => a.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, e = J();
    return !!(g(t.s_hide_mobile) && e === "mobile" || g(t.s_hide_desktop) && e !== "mobile");
  }
  vars(t = "") {
    const e = this.c, a = [], i = (l, o) => {
      o !== "" && o != null && a.push(`${l}:${o}`);
    };
    g(e.s_custom_colors) && (i("--a", e.s_accent || ""), i("--a2", e.s_accent2 || ""), i("--bgc", e.s_bg || ""), i("--fgc", e.s_text || ""), i("--cardc", e.s_card || "")), i("--r", `${d(e.s_radius, 22)}px`), i("--gap", `${d(e.s_gap, 18)}px`), i("--ts", `${d(e.s_title_size, 38)}px`), i("--fs", `${d(e.s_text_size, 16)}px`), i("--pt", `${d(e.s_pad_top, 56)}px`), i("--pb", `${d(e.s_pad_bottom, 56)}px`), i("--maxw", Z[x(e.s_width, "normal")] ?? "1240px"), i("--sh", tt[Math.max(0, Math.min(5, d(e.s_shadow, 2)))]), i("--ms", `${d(e.s_anim_ms, 700)}ms`), i("--ov", String(d(e.s_overlay, 45) / 100)), e.s_bg_image && i("--bgimg", `url("${String(e.s_bg_image)}")`);
    const c = V(x(e.s_font, "inherit"));
    return c && i("font-family", `'${c}', inherit`), a.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${x(t.s_theme, "auto")}`,
      `al-${x(t.s_align, "start")}`,
      `an-${x(t.s_anim, "rise")}`,
      `pt-${x(t.s_pattern, "none")}`,
      `bs-${x(t.s_btn_style, "pill")}`,
      g(t.s_border) ? "bordered" : "",
      g(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, e = {}, a = "", i = "", c = !0) {
    if (this.hiddenNow()) return S;
    const l = this.c, o = h(l.eyebrow, e.eyebrow ?? ""), f = h(l.title, e.title ?? ""), p = h(l.subtitle, e.sub ?? ""), m = c && g(l.s_show_head, !0) && (o || f || p);
    return s`<section class="${this.cls()} ${a}" style=${this.vars(i)} id=${String(l.s_anchor || "") || S}>
      <div class="wrap">${m ? s`<header class="head">${o ? s`<span class="eyebrow">${o}</span>` : ""}${f ? s`<h2 class="title">${f}</h2>` : ""}${p ? s`<p class="sub">${p}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const e = t.filter(Boolean);
    return !e.length || !U() || !g(this.c.s_hints, !0) ? "" : s`<aside class="hints" role="note"><b>💡 ${n("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((a) => s`<li>${a}</li>`)}</ul></aside>`;
  }
  card(t, e = {}) {
    var a;
    return s`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => k(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(a = e.badges) != null && a.length ? s`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => k(t)}>${t.name}</a>
        <div class="pr"><b>${E(t.price)}</b>${t.regular > t.price ? s`<s>${E(t.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && t.rating > 0 ? s`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? s` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? s`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? n("أضف للسلة", "Add to cart") : n("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, e = 1, a) {
    k(t, 3), await P(t.id, e, a) ? W(n("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
M.base = R`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let w = M;
X([
  L({ type: Object })
], w.prototype, "config");
var et = Object.defineProperty, _ = (r, t, e, a) => {
  for (var i = void 0, c = r.length - 1, l; c >= 0; c--)
    (l = r[c]) && (i = l(t, e, i) || i);
  return i && et(t, e, i), i;
};
const C = class C extends w {
  constructor() {
    super(...arguments), this.h = 160, this.w = 60, this.fit = "regular", this.done = !1;
  }
  willUpdate(t) {
    if (!t.has("config")) return;
    const e = z().answers;
    g(this.c.remember, !0) && e.size_h ? (this.h = Number(e.size_h), this.w = Number(e.size_w), this.fit = e.size_fit || "regular", this.done = !0) : (this.h = d(this.c.default_h, 160), this.w = d(this.c.default_w, 62));
  }
  rows() {
    return O(this.c.chart).map((t) => ({ size: h(t.size), hMin: d(t.h_min), hMax: d(t.h_max, 999), wMin: d(t.w_min), wMax: d(t.w_max, 999), length: h(t.length), note: h(t.note) })).filter((t) => t.size);
  }
  calc(t) {
    if (!t.length) return null;
    const e = (p) => {
      const m = this.h < p.hMin ? p.hMin - this.h : this.h > p.hMax ? this.h - p.hMax : 0;
      return (this.w < p.wMin ? p.wMin - this.w : this.w > p.wMax ? this.w - p.wMax : 0) * d(this.c.weight_importance, 60) / 50 + m * (100 - d(this.c.weight_importance, 60)) / 50;
    };
    let a = t.map((p, m) => ({ k: m, d: e(p) })).sort((p, m) => p.d - m.d)[0].k;
    const i = t[a], c = this.h >= i.hMin && this.h <= i.hMax, l = this.w >= i.wMin && this.w <= i.wMax;
    this.fit === "tight" && (a = Math.max(0, a - (l && this.w - i.wMin < (i.wMax - i.wMin) / 3 ? 1 : 0))), this.fit === "loose" && (a = Math.min(t.length - 1, a + (l && i.wMax - this.w < (i.wMax - i.wMin) / 2 ? 1 : 0)));
    const o = c && l ? 92 : c || l ? 70 : 45, f = l && (this.w - i.wMin < 2 || i.wMax - this.w < 2);
    return { i: a, row: t[a], conf: f ? o - 15 : o, edge: f };
  }
  render() {
    const t = this.c, e = this.rows(), a = this.calc(e), i = n("سم", "cm"), c = n("كجم", "kg"), l = () => {
      this.done = !0, A("size_h", String(this.h)), A("size_w", String(this.w)), A("size_fit", this.fit);
    };
    return this.shell(
      s`${this.hints([!e.length && n("أضف جدول المقاسات من الإعدادات (المقاس، الطول، الوزن).", "Add your size chart in the settings.")])}
      ${a ? s`<div class="g"><div class="panel f">
        <div class="row"><label>${n("طولك", "Height")} <b>${this.h} ${i}</b></label><input type="range" min=${d(t.h_from, 140)} max=${d(t.h_to, 195)} .value=${String(this.h)} @input=${(o) => {
        this.h = +o.target.value, this.done = !1;
      }} /></div>
        <div class="row"><label>${n("وزنك", "Weight")} <b>${this.w} ${c}</b></label><input type="range" min=${d(t.w_from, 40)} max=${d(t.w_to, 130)} .value=${String(this.w)} @input=${(o) => {
        this.w = +o.target.value, this.done = !1;
      }} /></div>
        ${g(t.ask_fit, !0) ? s`<div class="row"><label>${n("كيف تحب اللبسة؟", "Preferred fit")}</label><div class="fits">${[["tight", n("ضيّقة", "Fitted")], ["regular", n("عادية", "Regular")], ["loose", n("واسعة", "Loose")]].map(([o, f]) => s`<button class="chip ${this.fit === o ? "on" : ""}" @click=${() => {
        this.fit = o, this.done = !1;
      }}>${f}</button>`)}</div></div>` : ""}
        <button class="btn" @click=${l}>${n("احسب مقاسي", "Find my size")}</button>
        ${g(t.show_table, !0) ? s`<table><tr><th>${n("المقاس", "Size")}</th><th>${n("الطول", "Height")}</th><th>${n("الوزن", "Weight")}</th>${e.some((o) => o.length) ? s`<th>${h(t.length_label, n("الطول المناسب", "Length"))}</th>` : ""}</tr>
          ${e.map((o, f) => s`<tr class=${f === a.i ? "on" : ""}><td>${o.size}</td><td><bdi dir="ltr">${o.hMin}–${o.hMax}</bdi></td><td><bdi dir="ltr">${o.wMin}–${o.wMax}</bdi></td>${e.some((p) => p.length) ? s`<td>${o.length}</td>` : ""}</tr>`)}</table>` : ""}
      </div>
      <div class="panel res">${a ? s`<span class="muted">${this.done ? n("مقاسك المقترح", "Your size") : n("مقاسك المتوقع · يتحدّث مع المؤشرات", "Estimated size · updates live")}</span><div class="big">${a.row.size}</div>
          ${a.row.length ? s`<div class="len">${h(t.length_label, n("الطول المناسب", "Length"))}: ${a.row.length}</div>` : ""}
          ${g(t.show_confidence, !0) ? s`<div class="conf">${n("دقة الترشيح", "Confidence")} <span class="bar"><i style=${`width:${a.conf}%`}></i></span> ${a.conf}%</div>` : ""}
          ${a.edge ? s`<p class="note">${n("أنت على حدود مقاسين؛ لو تحب الراحة خذ الأكبر.", "You are between two sizes; size up for comfort.")}</p>` : ""}
          ${a.row.note ? s`<p class="note">${a.row.note}</p>` : ""}${h(t.footer) ? s`<p class="note">${h(t.footer)}</p>` : ""}
          <a class="btn" href=${String(t.link || "/")}>${h(t.button, n("تسوّق مقاسك", "Shop your size"))}</a>` : s`<div class="fig">📏</div><p class="note">${n("حرّك المؤشرات واضغط «احسب مقاسي»", "Move the sliders and tap «Find my size»")}</p>`}</div></div>` : ""}`,
      { eyebrow: n("مستشار المقاس", "Size advisor"), title: n("مقاسك الصح من أول مرة", "Your right size, first time") }
    );
  }
};
C.styles = [w.base, R`
    .g { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--gap) * 1.4); align-items: stretch; } @media (max-width: 860px) { .g { grid-template-columns: 1fr; } }
    .f { display: grid; gap: 18px; } .row { display: grid; gap: 8px; } .row label { display: flex; justify-content: space-between; font-weight: 800; }
    .row label b { color: var(--A); font-size: 20px; font-variant-numeric: tabular-nums; } input[type=range] { width: 100%; accent-color: var(--A); height: 28px; }
    .fits { display: flex; gap: 8px; flex-wrap: wrap; }
    .res { display: grid; place-items: center; text-align: center; gap: 8px; background: linear-gradient(160deg, color-mix(in srgb, var(--A) 16%, var(--CARD)), var(--CARD)); }
    .big { font-size: clamp(64px, 10vw, 110px); font-weight: 900; line-height: 1; color: var(--A); }
    .conf { display: inline-flex; gap: 8px; align-items: center; font-weight: 700; font-size: 14px; } .bar { width: 120px; height: 8px; border-radius: 9px; background: var(--LINE); overflow: hidden; } .bar i { display: block; height: 100%; background: var(--A); }
    .note { opacity: .75; line-height: 1.8; max-width: 380px; } .len { font-weight: 800; }
    .fig { font-size: 64px; opacity: .25; }
    table { width: 100%; border-collapse: collapse; margin-top: 18px; font-size: 14px; } td, th { padding: 8px; border-bottom: 1px solid var(--LINE); text-align: center; } tr.on td { background: color-mix(in srgb, var(--A) 16%, transparent); font-weight: 800; }
  `];
let u = C;
_([
  y()
], u.prototype, "h");
_([
  y()
], u.prototype, "w");
_([
  y()
], u.prototype, "fit");
_([
  y()
], u.prototype, "done");
typeof u < "u" && u.registerSallaComponent("salla-murshid-size");
export {
  u as default
};
