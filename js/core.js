// Shared pieces: helpers, icons, the logo, settings, data on this phone, preferences, toasts and sheets,
// support and the "add to home screen" guide. Views import what they need from here.
import { STR, t, setLang, getLang } from "./i18n.js";
import { FOODS, norm, DIET_KINDS, dietAllowsFood } from "./foods.js";
import { LIB, LIB_BY_ID, prep } from "./recipes.js";
import * as S from "./store.js";

export const VERSION = "1.0.0";
export const $ = s => document.querySelector(s);
export const app = $("#app");
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const L2 = pair => Array.isArray(pair) ? (getLang() === "cs" ? pair[0] : pair[1] ?? pair[0]) : pair;

const ua = navigator.userAgent;
export const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
export const isAndroid = /Android/.test(ua);
export const isMobile = isIOS || isAndroid || /Mobile|Mobi/.test(ua);
export const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
export let installEvt = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; });
export const useInstall = () => { const e = installEvt; installEvt = null; return e; };

/* ---------- icons (stroke, 24 × 24) ---------- */
const P = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const IC = {
  search: P('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.3-4.3"/>'),
  x: P('<path d="M18 6 6 18M6 6l12 12"/>'),
  back: P('<path d="m15 18-6-6 6-6"/>'), right: P('<path d="m9 18 6-6-6-6"/>'), down: P('<path d="m6 9 6 6 6-6"/>'),
  heart: P('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>'),
  heartOn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>',
  star: P('<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
  starOn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
  cart: P('<path d="M3 4h2.2l2.3 11h10.3L20 8H6.3"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/>'),
  gear: P('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  book: P('<path d="M5 4.5h11.5a2 2 0 0 1 2 2V20H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h11.5M9 8.5h6"/>'),
  pan: P('<circle cx="9.5" cy="12" r="6"/><circle cx="9.5" cy="12" r="2" fill="currentColor"/><path d="M15.5 12H22"/>'),
  clock: P('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  flame: P('<path d="M12 21c-3.6 0-6-2.5-6-5.8 0-3.8 3.4-5.6 4-9.7 2.7 1.7 4 4.2 3.7 6.6 1-.4 1.7-1.3 2-2.4 1.5 1.5 2.3 3.4 2.3 5.5 0 3.3-2.4 5.8-6 5.8z"/>'),
  users: P('<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16 14.6c2.4-.2 4 1.3 4.5 4"/>'),
  plus: P('<path d="M12 5v14M5 12h14"/>'), minus: P('<path d="M5 12h14"/>'),
  check: P('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  share: P('<path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"/>'),
  trash: P('<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13"/>'), edit: P('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
  copy: P('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
  sliders: P('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>'),
  sort: P('<path d="M7 4v16M3.5 16.5 7 20l3.5-3.5M17 20V4M13.5 7.5 17 4l3.5 3.5"/>'),
  timer: P('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 2.5h5M12 2.5V6"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect fill="currentColor" x="6" y="5" width="4" height="14" rx="1"/><rect fill="currentColor" x="14" y="5" width="4" height="14" rx="1"/></svg>',
  sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  home: P('<path d="M4 10.5 12 4l8 6.5V20H4z"/><path d="M10 20v-5h4v5"/>'),
  list: P('<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>'),
  phone: P('<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M11 18.5h2"/>'),
  lock: P('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>'),
  globe: P('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z"/>'),
  leaf: P('<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19 13 11"/>'),
  sparkle: P('<path d="M12 3.5 13.8 10l6.7 2-6.7 2L12 20.5 10.2 14 3.5 12l6.7-2z"/>'),
  note: P('<path d="M5 4.5h14v10l-5 5H5z"/><path d="M14 19.5v-5h5"/>'),
  dots: P('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>'),
  menu: P('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  tabs: P('<rect x="4" y="7" width="13" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/>'),
  bookmark: P('<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>'),
  ext: P('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  undo: P('<path d="M9 7 4.5 11.5 9 16"/><path d="M5 11.5h9a5 5 0 0 1 0 10h-2"/>'),
  bowl: P('<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M8 20h8M9 7c0-1.5 1-2 1-3.5M13 7c0-1.5 1-2 1-3.5"/>')
};

/* ---------- logo ---------- */
// "panev": the p is a frying pan seen from above. On light ground the egg white is the ground colour,
// on paprika it's Bílek, on dark the colours flip.
const P_PATH = "M0,-264H156V107a78,78 0 0,1 -156,0zM78,71a36,36 0 1,0 0.01,0z";
export const ANEV = "M764 14Q720 14 686-3.5Q652-21 633-54.5Q614-88 614-136Q614-181 631.5-210.5Q649-240 682.5-257.5Q716-275 763-286.5Q810-298 870-307Q899-312 918.5-316.5Q938-321 948-331Q958-341 958-360Q958-385 940-403Q922-421 882-421Q854-421 831.5-411Q809-401 793-382Q777-363 769-336L627-378Q640-420 663.5-451Q687-482 720-502.5Q753-523 795.5-532.5Q838-542 886-542Q966-542 1016.5-516.5Q1067-491 1091.5-437.5Q1116-384 1116-300L1116-219Q1116-183 1117.5-146.5Q1119-110 1121.5-73.5Q1124-37 1128 0L986 0Q982-23 978-55.5Q974-88 972-122L953-122Q939-84 912.5-52.5Q886-21 848.5-3.5Q811 14 764 14M837-100Q855-100 873.5-106.5Q892-113 909-124.5Q926-136 940-153Q954-170 961-190L959-253Q950-248 939-245Q916-238 892.5-234Q869-230 846.5-225.5Q824-221 806.5-214Q789-207 779-195Q769-183 769-162Q769-134 788-117Q807-100 837-100M1356 0L1195 0L1195-528L1325-528L1327-373L1347-373Q1360-429 1384-467Q1408-505 1445-523.5Q1482-542 1532-542Q1625-542 1673.5-477Q1722-412 1722-270L1722 0L1560 0L1560-252Q1560-334 1536.5-371.5Q1513-409 1467-409Q1429-409 1404.5-386Q1380-363 1368-325Q1356-287 1356-240M2049 14Q1983 14 1931-3.5Q1879-21 1842.5-55Q1806-89 1787-139Q1768-189 1768-254Q1768-317 1786.5-370Q1805-423 1839.5-461.5Q1874-500 1924.5-521Q1975-542 2038-542Q2102-542 2150.5-521.5Q2199-501 2230.5-461Q2262-421 2277-363.5Q2292-306 2287-232L1923-229Q1928-168 1958-138Q1993-101 2048-101Q2075-101 2093-108.5Q2111-116 2122.5-127.5Q2134-139 2140.5-153Q2147-167 2151-180L2291-150Q2283-113 2265.5-83Q2248-53 2218.5-31Q2189-9 2147.5 2.5Q2106 14 2049 14M1927-313L2140-315Q2140-340 2132-359Q2119-390 2094-404.5Q2069-419 2040-419Q2005-419 1978.5-400Q1952-381 1937-345Q1931-331 1927-313M2686 0L2464 0L2291-527L2470-527L2570-126L2587-126L2689-527L2860-527";
export function LOGO(mode = "light", cls = "") {
  // "light" follows the look (colours from CSS: .lgi ink, .lgh the hole); the others are fixed.
  const fixed = mode !== "light", ink = mode === "dark" ? "#F7F1E8" : "#1F1A17";
  const white = mode === "paprika" ? "#FFF8EC" : mode === "dark" ? "#1F1A17" : "#FFF8EC";
  const I = fixed ? `fill="${ink}"` : `class="lgi"`, H = fixed ? `fill="${white}"` : `class="lgh"`;
  return `<svg class="logo ${cls}" viewBox="0 -566 2868 761" role="img" aria-label="panev"><path ${I} fill-rule="evenodd" d="${P_PATH}"/><circle cx="292" cy="-264" r="292" ${I}/><circle cx="292" cy="-264" r="146" ${H}/><circle cx="292" cy="-264" r="74" fill="#FFC23A"/><path ${I} d="${ANEV}"/></svg>`;
}
/* ---------- look: light (white paper), dark (dark paprika) or as the phone ---------- */
export const LOOKS = ["system", "light", "dark"];
const darkQ = matchMedia("(prefers-color-scheme: dark)");
export function applyLook(look = ST.look) {
  if (!LOOKS.includes(look)) look = "system";
  const root = document.documentElement;
  if (look === "system") delete root.dataset.look; else root.dataset.look = look;
  try { localStorage.setItem("panev:look", look); } catch (_) {}
  paintBar();
}
// The browser bar takes the page colour; in cooking mode it's cast iron.
export function paintBar() {
  const m = document.querySelector('meta[name="theme-color"]'); if (!m) return;
  const look = document.documentElement.dataset.look || (darkQ.matches ? "dark" : "light");
  m.content = document.body?.classList.contains("cooking") ? "#1F1A17" : look === "dark" ? "#B5401C" : "#FFFFFF";
}
darkQ.addEventListener?.("change", paintBar);
// The app icon: a pan with a fried egg, the handle down to the right.
export const PANMARK = (cls = "") => `<svg class="${cls}" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#E4572E"/><g transform="translate(209.9 225.3) rotate(35)"><rect x="0" y="-32.1" width="420" height="64.2" fill="#1F1A17"/><circle r="169" fill="#1F1A17"/><circle r="140.2" fill="#FFF8EC"/><circle r="50.7" fill="#FFC23A"/></g></svg>`;

/* ---------- settings ---------- */
const UNIT_SYS = ["metric", "uk", "us"];
const guessUnits = () => { const l = (navigator.languages || [navigator.language || ""]).join(","); return /en-US/i.test(l) ? "us" : /en-GB/i.test(l) ? "uk" : "metric"; };
export const DEF = { lang: null, units: null, diet: "omni", avoid: [], avoidFoods: [], cuisines: [], maxTime: 0, skill: 2, serv: 2, goals: [], sousto: false, look: "system", onboarded: false };
export let ST = loadST();
export function loadST() {
  const s = { ...structuredClone(DEF), ...(S.get("settings", {}) || {}) };
  if (!UNIT_SYS.includes(s.units)) s.units = guessUnits();
  for (const k of ["avoid", "avoidFoods", "cuisines", "goals"]) if (!Array.isArray(s[k])) s[k] = [];
  s.serv = clamp(+s.serv || 2, 1, 12);
  return s;
}
export const reloadST = () => { ST = loadST(); if (typeof document !== "undefined") applyLook(ST.look); return ST; };
export const resetST = () => { ST = structuredClone(DEF); ST.units = guessUnits(); applyLook("system"); return ST; };
export const saveST = () => S.set("settings", ST);

/* ---------- data on this phone ---------- */
export const favs = () => S.get("favs", []);
export const isFav = id => favs().includes(id);
export function toggleFav(id) { const f = favs(); S.set("favs", f.includes(id) ? f.filter(x => x !== id) : [id, ...f]); return !f.includes(id); }
export const rates = () => S.get("rates", {});
export const setRate = (id, v) => { const r = { ...rates() }; if (v) r[id] = v; else delete r[id]; S.set("rates", r); };
export const notes = () => S.get("notes", {});
export const cooked = () => S.get("cooked", {});
export const pantry = () => S.get("pantry", null) ?? [...STAPLES_DEFAULT];
import { STAPLES } from "./foods.js";
const STAPLES_DEFAULT = STAPLES;
export const ownRaw = () => S.get("own", []);

let ownCache = null, ownKey = null;
export function ownList() {
  const raw = ownRaw();
  if (raw !== ownKey) { ownKey = raw; ownCache = raw.map(r => { try { return prep(r, true); } catch (_) { return null; } }).filter(Boolean); }
  return ownCache;
}
export const allRecipes = () => [...ownList(), ...LIB];
export const byId = id => LIB_BY_ID[id] || ownList().find(r => r.id === id) || null;
export const name = r => L2(r.n);

/* ---------- preferences: what fits this person ---------- */
// Things people can leave out. Each is a set of ingredient flags and/or kinds.
export const AVOID = {
  gluten: { f: "G" }, milk: { f: "M" }, egg: { f: "E" }, nuts: { f: "N" }, peanuts: { f: "P" }, soy: { f: "S" }, sesame: { f: "Z" },
  fish: { f: "F", k: "fish" }, shellfish: { f: "C", k: "sea" }, pork: { k: "pork" }, beef: { k: "beef" }, lamb: { k: "lamb" }, poultry: { k: "poultry" },
  mushrooms: { f: "H" }, coriander: { f: "K" }, spicy: { f: "X" }, alcohol: { f: "A" }
};
const ingHits = (g, a) => { const f = FOODS[g.f]; if (!f) return false; const A = AVOID[a]; return !!A && ((A.f && f.flags.includes(A.f)) || (A.k && f.kind === A.k)); };
// The ingredients of a recipe this person doesn't eat (optional ones don't count).
export function avoidedIngs(r, st = ST) {
  return r.ings.map((g, i) => [g, i]).filter(([g]) => !g.opt && (st.avoid.some(a => ingHits(g, a)) || st.avoidFoods.includes(g.f))).map(([, i]) => i);
}
// What a diet already leaves out, so nobody has to tick it again: a vegetarian never sees "pork" to avoid,
// and the ingredient picker doesn't offer bacon. Worked out from the ingredient table, not written by hand.
export const foodInDiet = (f, d = ST.diet) => dietAllowsFood(f, d);
const foodHits = (f, a) => { const A = AVOID[a]; return !!A && ((A.f && f.flags.includes(A.f)) || (A.k && f.kind === A.k)); };
const covCache = {};
export const avoidCovered = (a, d = ST.diet) => (covCache[d + a] ??= !!DIET_KINDS[d] && !Object.values(FOODS).some(f => foodInDiet(f, d) && foodHits(f, a)));
export const dietOK = (r, d = ST.diet) => d === "omni" || d === "flexi" || !!r.fits[d];
export const fitsMe = (r, st = ST) => dietOK(r, st.diet) && !avoidedIngs(r, st).length;

// How well a recipe suits this person, for "For you". Diet and avoids are filters, this only orders.
export function score(r, day = 0) {
  let s = 0;
  if (ST.cuisines.length) s += ST.cuisines.includes(r.c) ? 3 : 0;
  if (ST.maxTime) s += r.t <= ST.maxTime ? 1.5 : -2.5 * Math.min(2, (r.t - ST.maxTime) / ST.maxTime);
  if (ST.skill === 1) s += r.d === 1 ? 1 : r.d === 3 ? -2 : 0;
  if (ST.skill === 3) s += r.d >= 2 ? 0.5 : 0;
  const G = ST.goals;
  if (G.includes("protein")) s += Math.min(3, r.per.p / 12);
  if (G.includes("light")) s += r.per.kcal <= 450 ? 2 : r.per.kcal >= 750 ? -2 : 0;
  if (G.includes("veggie")) s += r.fvp * 5;
  if (G.includes("budget")) s += r.tags.includes("budget") ? 2 : 0;
  if (G.includes("mealprep")) s += r.tags.includes("mealprep") ? 2 : 0;
  if (G.includes("kids")) s += r.tags.includes("kids") ? 2 : r.flags.includes("X") ? -2 : 0;
  if (G.includes("quick")) s += r.t <= 20 ? 2 : r.t <= 30 ? 1 : -1;
  if (ST.diet === "flexi") s += r.fits.veg ? 1.5 : 0;
  if (r.tags.includes("classic")) s += 0.6;
  if (isFav(r.id)) s += 1.5;
  const rt = rates()[r.id]; if (rt) s += (rt - 3) * 1.2;
  if (r.own) s += 0.5;
  // A little day-to-day variety, the same all day.
  s += (hash(r.id + day) % 100) / 100 * 1.4;
  return s;
}
export function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export const todayNum = () => { const d = new Date(); return d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(); };

/* ---------- small things ---------- */
export const nf = (v, d = 0) => new Intl.NumberFormat(getLang() === "cs" ? "cs-CZ" : "en-GB", { maximumFractionDigits: d }).format(v);
export const fmtTime = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;
export const fmtClock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
export const MEALS = ["breakfast", "soup", "main", "salad", "side", "snack", "dessert", "baking", "drink"];
export const CUISINES = ["cz", "it", "fr", "es", "gr", "me", "in", "th", "cn", "jp", "kr", "vn", "mx", "us", "uk", "hu", "int"];
// A recipe's mark: its number in the book ("No. 042"), or the first letter of your own recipe.
export function tile(r, cls = "") {
  const own = !r.no, ch = own ? esc((name(r).match(/[\p{L}\d]/u) || ["?"])[0].toUpperCase()) : String(r.no).padStart(3, "0");
  return `<span class="tile ${cls}${own ? " own" : ""}" aria-hidden="true"><i>${own ? t("mineShort") : "No."}</i><b>${ch}</b></span>`;
}
export const download = (blob, fname) => {
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fname;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
};
export const vibrate = p => { try { navigator.vibrate?.(p); } catch (_) {} };

/* ---------- navigation ---------- */
let renderFn = () => {};
export const setRender = f => { renderFn = f; };
export const render = () => renderFn();
export function go(path, replace) {
  const h = "#/" + path.replace(/^#?\/?/, "");
  if (location.hash === h || (h === "#/" && !location.hash)) return render();
  if (replace) { history.replaceState(history.state, "", h); render(); } else location.hash = h;
}
// Where we've been, so "back" never leaves the app: a link opened from outside goes back to Home.
const trail = [location.hash || "#/"];
addEventListener("hashchange", () => { const h = location.hash || "#/"; if (trail.at(-2) === h) trail.pop(); else if (trail.at(-1) !== h) trail.push(h); });
export function goBack(fallback = "") { if (trail.length > 1) history.back(); else go(fallback, true); }
export const route = () => (location.hash.replace(/^#\/?/, "") || "").split("/");

/* ---------- toast ---------- */
let toastT = 0;
export function toast(msg, undo, label) {
  let el = $(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  el.className = "toast" + (undo ? "" : " solo") + (sheetEl ? " up" : "") + (document.querySelector(".nav") && !sheetEl ? " nav" : "");
  el.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button type="button">${esc(label || t("undo"))}</button>` : ""}`;
  if (undo) { let used = false; el.querySelector("button").onclick = () => { if (used) return; used = true; undo(); el.classList.remove("on"); }; }
  requestAnimationFrame(() => el.classList.add("on"));
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 4000);
}

/* ---------- sheets ---------- */
export let sheetEl = null;
let scrimEl = null, sheetCleanup = null;
export const onSheetClose = f => { sheetCleanup = f; };
export function openSheet(title, body, foot = "", cls = "") {
  closeSheet(true);
  scrimEl = document.createElement("div"); scrimEl.className = "scrim";
  sheetEl = document.createElement("div"); sheetEl.className = "sheet " + cls; sheetEl.setAttribute("role", "dialog"); sheetEl.setAttribute("aria-modal", "true"); sheetEl.setAttribute("aria-label", title);
  sheetEl.innerHTML = `<div class="sh-h"><h2>${esc(title)}</h2><button class="icon" data-close aria-label="${t("close")}">${IC.x}</button></div><div class="sh-b">${body}</div>${foot ? `<div class="sh-f">${foot}</div>` : ""}`;
  // A sheet on its way out takes no more taps, however fast they come.
  const me = sheetEl; me.addEventListener("click", e => { if (sheetEl !== me) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  document.body.append(scrimEl, sheetEl);
  $(".toast")?.classList.add("up");
  scrimEl.onclick = () => closeSheet();
  sheetEl.querySelector("[data-close]").onclick = () => closeSheet();
  requestAnimationFrame(() => { scrimEl?.classList.add("on"); sheetEl?.classList.add("on"); });
  if (!history.state?.sheet) history.pushState({ sheet: 1 }, "");
  return sheetEl;
}
export function closeSheet(silent) {
  if (sheetCleanup) { const f = sheetCleanup; sheetCleanup = null; f(); }
  if (!sheetEl) return;
  const s = sheetEl, c = scrimEl; sheetEl = scrimEl = null;
  s.inert = true; s.style.pointerEvents = c.style.pointerEvents = "none";
  $(".toast")?.classList.remove("up");
  s.classList.remove("on"); c.classList.remove("on");
  setTimeout(() => { s.remove(); c.remove(); }, 300);
  if (!silent && history.state?.sheet) history.back();
}
addEventListener("popstate", () => { if (sheetEl) closeSheet(true); });
addEventListener("keydown", e => { if (e.key === "Escape" && sheetEl) closeSheet(); });

/* ---------- credits and support ---------- */
// Voluntary support, same as hrot.org/contact.html. Buy Me a Coffee always first, then Liberapay, then crypto.
const SUPPORT = {
  bmc: "https://buymeacoffee.com/hrot",
  liberapay: "https://liberapay.com/qRust44/",
  btc: "bc1q2ad3wgwvg7n7gvlhqsx9dcuwp743g20n052qwy",
  ln: "lno1zrxq8pjw7qjlm68mtp7e3yvxee4y5xrgjhhyf2fxhlphpckrvevh50u0qf8wf4dr6hkqmts2jhgcpwdnfqpcraqlqqwqqjk7s42kkpkn8n5jyqsrgzxysd2hzugpf3n3v3vj4zccx5nl9xp54lshmfzvna29kjn2gx5sqvchwf4kwq4lnlh5cn5zmdhherp30zje34wzvhm3252aty7mv6ly3sslpwxmreafwe9sgcw8uq2wy66mereeqtlxwj92lucxztn8hpph78mg3mka9cevx8ghneelfws8vq7c20qlkqqstprv3gz5ewcy5sage5cc05n9yq",
  xmr: "88o72i7Kh4nXmn4V6BA5sFc8zXgGzRp5CGmpEByrwvv6Dcmt3yEtfYXfVssFcgQpZRZvhoqNBDXdkYFj7MGzhfnjHdg49Rv"
};
export const creditsHTML = () => `<div class="credits"><a class="made" href="https://hrot.org/" target="_blank" rel="noopener">${t("madeBy")} <img src="icons/hrot-star.svg" width="17" height="23" alt=""> Hrot ${t("and")} Claude</a><button class="supbtn" data-support>${t("support")}</button></div>`;
export function openSupport() {
  const pay = [["bmc", "Buy Me a Coffee", "☕ " + t("supBmc")], ["liberapay", "Liberapay", "♥ " + t("supLp")]];
  const coins = [["btc", "Bitcoin"], ["ln", "Lightning (BOLT12)"], ["xmr", "Monero"]];
  const sh = openSheet(t("supT"), `<p class="sub" style="margin:-4px 0 0">${t("supIntro")}</p>
    ${pay.map(([k, nm, cta]) => `<div class="coin"><b>${nm}</b><span class="small">${t("sup_" + k)}</span><a class="btn small ${k === "bmc" ? "bmc" : ""}" href="${SUPPORT[k]}" target="_blank" rel="noopener">${cta}</a></div>`).join("")}
    ${coins.map(([k, nm]) => `<div class="coin"><div class="crow"><b>${nm}</b><button class="pill" data-copy="${k}">${t("copy")}</button></div><code>${esc(SUPPORT[k])}</code><span class="small">${t("sup_" + k)}</span></div>`).join("")}`);
  sh.querySelectorAll("[data-copy]").forEach(b => b.onclick = async () => {
    try { await navigator.clipboard.writeText(SUPPORT[b.dataset.copy]); b.textContent = t("copied"); setTimeout(() => { b.textContent = t("copy"); }, 1500); }
    catch (_) { const c = b.closest(".coin").querySelector("code"); const r = document.createRange(); r.selectNodeContents(c); getSelection().removeAllRanges(); getSelection().addRange(r); }
  });
}
export const bindSupport = root => root.querySelectorAll("[data-support]").forEach(b => b.onclick = openSupport);

/* ---------- add to home screen: pick a phone and a browser, an animated phone shows the taps ---------- */
const BROWSERS = { ios: ["safari", "chrome", "firefox", "brave"], android: ["chrome", "samsung", "firefox", "brave"] };
const BNAME = { safari: "Safari", chrome: "Chrome", firefox: "Firefox", brave: "Brave", samsung: "Samsung Internet" };
const GUIDES = {
  ios: {
    safari: { bar: "bottom", icon: "share", center: 1, menu: ["copy", "bookmark", "home"], hi: 2, ok: "add" },
    chrome: { bar: "top", icon: "share", menu: ["copy", "bookmark", "home"], hi: 2, ok: "add" },
    firefox: { bar: "bottom", icon: "menu", menu: ["bookmarks", "history", "share"], hi: 2, ok: "add" },
    // Brave on iPhone has no "Add to Home Screen": send people to Safari.
    brave: { safari: 1 }
  },
  android: {
    chrome: { bar: "top", icon: "dots", menu: ["newtab", "bookmarks", "install"], hi: 2, ok: "installBtn" },
    samsung: { bar: "bottom", icon: "menu", menu: ["bookmarks", "history", "addpage"], hi: 2, ok: "add" },
    firefox: { bar: "top", icon: "dots", menu: ["newtab", "bookmarks", "addhome"], hi: 2, ok: "add" },
    brave: { bar: "bottom", icon: "dots", menu: ["newtab", "bookmarks", "install"], hi: 2, ok: "installBtn" }
  }
};
const detectBrowser = () => navigator.brave ? "brave" : /CriOS|Chrome/.test(ua) && !/SamsungBrowser|EdgA|EdgiOS/.test(ua) ? "chrome" : /FxiOS|Firefox/.test(ua) ? "firefox" : /SamsungBrowser/.test(ua) ? "samsung" : isIOS ? "safari" : "chrome";
let gPlat = isAndroid ? "android" : "ios", gBrow = detectBrowser(), guideTimer = 0;
export const stopGuide = () => clearInterval(guideTimer);
function mockHTML(sp) {
  const M = STR[getLang()].mr;
  const btn = `<span class="hi" id="m-btn">${IC[sp.icon === "dots" ? "dotsV" : sp.icon] || IC[sp.icon]}</span>`, addr = `<span class="addr">panev.hrot.org</span>`;
  const bar = sp.bar === "top" ? `<div class="bar top">${addr}${btn}</div>`
    : `<div class="bar top">${addr}</div><div class="bar">${sp.center ? `${IC.back}<span style="opacity:.4">${IC.right}</span>${btn}${IC.bookmark}${IC.tabs}` : `${IC.back}<span style="opacity:.4">${IC.right}</span>${IC.plus}${IC.tabs}${btn}`}</div>`;
  const rows = sp.menu.map((k, i) => `<div class="row ${i === sp.hi ? "hi2" : ""}">${esc(M[k])}</div>`).join("");
  return `<div class="mock" id="mock">${bar}<div class="${sp.bar === "top" ? "menu" : "msheet"}" id="m-sheet">${rows}</div>
    <div class="confirm" id="m-conf"><div class="ap"><div>${PANMARK()}</div><b>Panev</b></div><div class="ct"><span>${t("cancel")}</span><b class="hi">${esc(sp.ok === "add" ? t("add") : M.installBtn)}</b></div></div></div>`;
}
IC.share2 = IC.share; IC.dotsV = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/></svg>';
export function mountGuide(root) {
  const box = root.querySelector("#guide"); if (!box) return;
  if (!BROWSERS[gPlat].includes(gBrow)) gBrow = BROWSERS[gPlat][0];
  const toSafari = !!GUIDES[gPlat][gBrow].safari, sp = toSafari ? GUIDES.ios.safari : GUIDES[gPlat][gBrow];
  const steps = STR[getLang()].guide[gPlat][toSafari ? "safari" : gBrow];
  const url = location.origin + location.pathname;
  box.innerHTML = `<div class="fld"><span>${t("pickBrowser")}</span><div class="seg" role="group"><button data-gp="ios" aria-pressed="${gPlat === "ios"}">iPhone</button><button data-gp="android" aria-pressed="${gPlat === "android"}">Android</button></div></div>
    <div class="pills">${BROWSERS[gPlat].map(b => `<button class="pill" data-gb="${b}" aria-pressed="${b === gBrow}">${BNAME[b]}</button>`).join("")}</div>
    ${toSafari ? `<div class="msg warn"><b>${t("braveIosT")}</b><span>${t("braveIosS")}</span>
      <div class="row2"><a class="btn small" href="x-safari-${esc(url)}">${t("openSafari")}</a><button class="btn ghost small" id="g-copy">${t("copyLink")}</button></div></div><b>${t("thenSafari")}</b>` : ""}
    ${mockHTML(sp)}${steps.map((k, i) => `<div class="stepbox" data-gs="${i}"><span class="n">${i + 1}</span><span>${esc(k)}</span></div>`).join("")}
    ${gPlat === "ios" && gBrow !== "safari" && !toSafari ? `<p class="small">${t("iosNote")}</p>` : ""}`;
  box.querySelectorAll("[data-gp]").forEach(b => b.onclick = () => { gPlat = b.dataset.gp; gBrow = gPlat === "ios" ? (isIOS ? detectBrowser() : "safari") : (isAndroid ? detectBrowser() : "chrome"); mountGuide(root); });
  box.querySelectorAll("[data-gb]").forEach(b => b.onclick = () => { gBrow = b.dataset.gb; mountGuide(root); });
  const gc = box.querySelector("#g-copy");
  if (gc) gc.onclick = async () => { try { await navigator.clipboard.writeText(url); toast(t("linkCopied")); } catch (_) { toast(url); } };
  clearInterval(guideTimer);
  let f = 0;
  const show = () => {
    box.querySelector("#m-sheet")?.classList.toggle("on", f === 1);
    box.querySelector("#m-conf")?.classList.toggle("on", f === 2);
    box.querySelector("#m-btn")?.classList.toggle("hi", f === 0);
    box.querySelectorAll("[data-gs]").forEach(x => x.classList.toggle("on", +x.dataset.gs === f));
    f = (f + 1) % 3;
  };
  show();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) guideTimer = setInterval(() => { if (!box.isConnected) return clearInterval(guideTimer); show(); }, 2200);
}
export const installBlock = () => installEvt
  ? `<button class="btn" id="inst">${IC.phone}${t("installNow")}</button><p class="small center">${t("installOr")}</p><div id="guide" class="guide"></div>`
  : `<div id="guide" class="guide"></div>`;
export function bindInstall(root, after) {
  const b = root.querySelector("#inst");
  if (b) b.onclick = async () => { const e = useInstall(); if (!e) return; e.prompt(); try { await e.userChoice; } catch (_) {} after?.(); };
  mountGuide(root);
}

export { t, getLang, setLang, S, norm, FOODS };
