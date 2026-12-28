// Shared pieces: helpers, icons, the logo, settings, data on this phone, preferences, toasts and sheets,
// support and the "add to home screen" guide. Views import what they need from here.
import { STR, t, setLang, getLang } from "./i18n.js";
import { makeGuide } from "./guide.js";
import { FOODS, norm, DIET_KINDS, dietAllowsFood } from "./foods.js";
import { LIB, LIB_BY_ID, prep } from "./recipes.js";
import * as S from "./store.js";
import { PHOTOS } from "../data/photos.js";
import { MORE_IC, PAN, ART, COURSE_ART, stepTool, CUISINE_IC, AVOID_IC, GOAL_IC, SKILL_IC } from "./art.js";
export { PAN, ART, COURSE_ART, stepTool, CUISINE_IC, AVOID_IC, GOAL_IC, SKILL_IC };

export const VERSION = "2.3.0";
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
  ...MORE_IC,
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
  chart: P('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  leaf: P('<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19 13 11"/>'),
  sparkle: P('<path d="M12 3.5 13.8 10l6.7 2-6.7 2L12 20.5 10.2 14 3.5 12l6.7-2z"/>'),
  note: P('<path d="M5 4.5h14v10l-5 5H5z"/><path d="M14 19.5v-5h5"/>'),
  dots: P('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>'),
  menu: P('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  tabs: P('<rect x="4" y="7" width="13" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/>'),
  bookmark: P('<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>'),
  ext: P('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  undo: P('<path d="M9 7 4.5 11.5 9 16"/><path d="M5 11.5h9a5 5 0 0 1 0 10h-2"/>'),
  cal: P('<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  speak: P('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
  mic: P('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'),
  cam: P('<path d="M4 7.5h3.5L9 5h6l1.5 2.5H20v12H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  print: P('<path d="M7 9V3.5h10V9M7 17H4.5V9h15v8H17"/><path d="M7 14h10v6.5H7z"/>'),
  paste: P('<rect x="5" y="4.5" width="14" height="16" rx="1.5"/><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 13.5h7M8.5 17h4"/>'),
  qr: P('<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2v2"/>'),
  bowl: P('<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M8 20h8M9 7c0-1.5 1-2 1-3.5M13 7c0-1.5 1-2 1-3.5"/>'),
  // 1.19.0: pictograms for kinds of dish, times of day, taste and diets, so they read at a glance.
  cup: P('<path d="M4.5 9.5h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 11h1.5a2.5 2.5 0 0 1 0 5h-1.7M9 3.5c0 1.5-1 2-1 3.5M13 3.5c0 1.5-1 2-1 3.5"/>'),
  plate: P('<circle cx="13" cy="12.5" r="7"/><circle cx="13" cy="12.5" r="3.5"/><path d="M3 4v5a1.5 1.5 0 0 0 1.5 1.5M6 4v5a1.5 1.5 0 0 1-1.5 1.5m0 0V21"/>'),
  side: P('<path d="M3.5 13h17a8.5 7 0 0 1-17 0z"/><circle cx="8.5" cy="10" r="1.6"/><circle cx="12.5" cy="8.5" r="1.6"/><circle cx="16" cy="10.3" r="1.6"/>'),
  snack: P('<path d="M4 18 12 5l8 13z"/><circle cx="11" cy="13" r="1.3"/><circle cx="14.5" cy="15.5" r="1"/><circle cx="9" cy="16.3" r=".9"/>'),
  salad: P('<path d="M3.5 12.5h17a8.5 7.5 0 0 1-17 0z"/><path d="M7 12.5c-.5-3 1-5 3.5-5.5M12 12.5c0-3.5 2-5.5 5-5.5-.3 2.5-1.6 4.5-3.5 5.5"/>'),
  cake: P('<path d="M4 20V12l14-5.5V20z"/><path d="M4 15.5h14M14 6.5V4"/><circle cx="14" cy="3" r=".6"/>'),
  bread: P('<path d="M4 19V11.5a4 4 0 0 1 1.3-7.2C7 3.5 9 4 12 4s5-.5 6.7.3A4 4 0 0 1 20 11.5V19z"/><path d="M9 8.5l1.5 2M13 8l1.5 2"/>'),
  glass: P('<path d="M6 7h12l-1.5 13.5h-9z"/><path d="M6.6 12h10.8M13 7l2-4.5h3"/>'),
  sunrise: P('<path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 6v3M5 10.5l1.8 1.3M19 10.5l-1.8 1.3M3.5 21h17"/>'),
  moon: P('<path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5z"/>'),
  salt: P('<path d="M8 9.5 9.5 4h5L16 9.5V20H8z"/><path d="M8 9.5h8M11 6.3h.01M13 6.3h.01"/>'),
  carrot: P('<path d="M14.5 9.5 4 20c-.6.6.4 1.6 1 1l10.5-10.5zM14.5 9.5c1.5-1.5 4-1.5 5 .5-2 1-3.5 1.5-5 1"/><path d="M14.5 9.5c1.5-1.5 1.5-4-.5-5-1 2-1.5 3.5-1 5M8.5 15.5l1.5 1.5M11 13l1.3 1.3"/>'),
  fish: P('<path d="M3 12c3-5 9-6 13-2l4-3v10l-4-3c-4 4-10 3-13-2z"/><circle cx="8" cy="11" r=".9"/>'),
  wheatX: P('<path d="M12 21V8M12 12c-2 0-3.5-1.5-3.5-3.5 2 0 3.5 1.5 3.5 3.5zm0 0c2 0 3.5-1.5 3.5-3.5-2 0-3.5 1.5-3.5 3.5zm0 4c-2 0-3.5-1.5-3.5-3.5 2 0 3.5 1.5 3.5 3.5zm0 0c2 0 3.5-1.5 3.5-3.5-2 0-3.5 1.5-3.5 3.5zM12 8c-1-1-1-3 0-4.5 1 1.5 1 3.5 0 4.5M4 4l16 16"/>'),
  milkX: P('<path d="M8 21V9.5L10 6V3h4v3l2 3.5V21z"/><path d="M8 13h8M4 4l16 16"/>'),
  drop: P('<path d="M12 3.5C9 8 6.5 11 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 11 15 8 12 3.5z"/>'),
  bone: P('<path d="M8.5 8.5 15.5 15.5M6.5 4a2.2 2.2 0 0 0-2 3.5 2.2 2.2 0 0 0 1 3.4l3-3A2.2 2.2 0 0 0 6.5 4zM17.5 20a2.2 2.2 0 0 0 2-3.5 2.2 2.2 0 0 0-1-3.4l-3 3a2.2 2.2 0 0 0 2 3.9z"/>'),
  leg: P('<path d="M14 4a6 6 0 0 1 4 9.5c-1.5 1.5-4 2-5.5 1.5L9 18.5a2 2 0 1 1-3 1 2 2 0 1 1 1-3L10.5 13C10 11.5 10.5 9 12 7.5A6 6 0 0 1 14 4z"/>'),
  apple: P('<path d="M12 7.5c-2-1.5-7-1.5-7 4.5 0 4 3 8.5 5 8.5 1 0 1.3-.5 2-.5s1 .5 2 .5c2 0 5-4.5 5-8.5 0-6-5-6-7-4.5zM12 7.5c0-2 1-3.5 3-4"/>'),
  dumbbell: P('<path d="M7 7v10M17 7v10M4 9.5v5M20 9.5v5M7 12h10"/>'),
  lowcarb: P('<path d="M4 7h16M7 12h10M10 17h4"/>'),
  bell: P('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>'),
  feather: P('<path d="M20 4C11 4 6 9 6 18l-2 2M6 18c6 0 11-3 12-9h-5M9 14h6"/>'),
  coin: P('<circle cx="12" cy="12" r="8.5"/><path d="M14.5 8.5h-3.5a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9.5M12 7v1.5M12 16.5V18"/>'),
  box: P('<path d="M4 8h16v11H4zM4 8l2-3.5h12L20 8M9.5 12h5"/>'),
  pot: P('<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM3 10h18M10 7h4M12 7V5"/>'),
  smile: P('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>'),
  flameX: P('<path d="M12 21c-3.6 0-6-2.5-6-5.8 0-3.8 3.4-5.6 4-9.7 2.7 1.7 4 4.2 3.7 6.6 1-.4 1.7-1.3 2-2.4 1.5 1.5 2.3 3.4 2.3 5.5 0 3.3-2.4 5.8-6 5.8zM4 4l16 16"/>'),
  milk: P('<path d="M8 21V9.5L10 6V3h4v3l2 3.5V21z"/><path d="M8 13h8"/>'),
  snow: P('<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 6l2.5-1.5M9.5 19.5 12 18l2.5 1.5"/>'),
  jar: P('<path d="M7 7h10v12a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19zM8 3.5h8V7H8zM7 11.5h10"/>'),
  can: P('<ellipse cx="12" cy="5.5" rx="6" ry="2"/><path d="M6 5.5v13c0 1.1 2.7 2 6 2s6-.9 6-2v-13M6 10h12M6 14.5h12"/>'),
  nut: P('<path d="M12 3.5c3.5 0 6 2.5 6 6 0 5-3 11-6 11s-6-6-6-11c0-3.5 2.5-6 6-6zM12 8v8"/>')
};
// The pictogram for each kind of dish (r.m).
export const COURSE_IC = { breakfast: "cup", soup: "bowl", main: "plate", side: "side", snack: "snack", salad: "salad", dessert: "cake", baking: "bread", drink: "glass" };
export const courseIcon = r => IC[COURSE_IC[r?.m] || "plate"];
export const PROP_IC = { light: "feather", budget: "coin", mealprep: "box", onepot: "pot", kids: "smile", nocook: "flameX" };
export const AISLE_IC = { veg: "carrot", bakery: "bread", meat: "leg", fish: "fish", dairy: "milk", frozen: "snow", dry: "jar", cans: "can", world: "globe", bake: "cake", nuts: "nut", spice: "salt", oil: "drop", drinks: "glass", other: "dots" };
export const DIET_IC = { vegan: "leaf", veg: "carrot", pesc: "fish", gf: "wheatX", df: "milkX", lowcarb: "lowcarb", keto: "drop", paleo: "bone", carni: "leg", fruit: "apple", hp: "dumbbell" };

/* ---------- logo ---------- */
// "panev" in Fraunces Italic turned into curves (brand/logo.json); the "p" is drawn as the pan (PAN below).
export const PANEV_D = "M566 -958 236 279Q226 318 230 340Q234 362 266 369L328 379Q348 384 357 393Q366 403 366 417Q366 439 351 453Q336 466 311 467L-148 474Q-170 474 -182 463Q-194 452 -194 433Q-194 417 -184 406Q-174 394 -152 382Q-121 373 -104 363Q-88 353 -80 338Q-71 324 -65 300L268 -908Q274 -931 296 -954Q318 -978 348 -999Q378 -1021 411 -1038Q443 -1055 472 -1065Q500 -1075 518 -1075Q558 -1075 569 -1045Q581 -1016 566 -958ZM124 -634Q108 -620 91 -619Q74 -618 64 -629Q50 -643 57 -667Q64 -691 86 -712Q144 -773 220 -818Q296 -863 392 -888Q488 -912 606 -912Q735 -911 821 -858Q908 -805 948 -711Q989 -617 979 -493Q969 -336 900 -222Q830 -108 723 -46Q616 16 493 15Q379 15 311 -32Q242 -79 220 -154L287 -182Q307 -139 340 -116Q372 -93 417 -92Q475 -92 527 -141Q578 -191 617 -283Q655 -376 670 -507Q685 -614 671 -681Q658 -748 623 -779Q588 -810 539 -811Q432 -812 326 -770Q220 -727 124 -634Z M1763 -256Q1741 -172 1747 -142Q1752 -112 1778 -112Q1797 -112 1818 -126Q1839 -141 1870 -178Q1878 -187 1883 -190Q1889 -192 1894 -190Q1905 -189 1907 -176Q1909 -163 1899 -139Q1862 -66 1800 -24Q1738 18 1663 18Q1605 18 1577 -12Q1550 -40 1550 -94Q1550 -114 1553 -142Q1557 -170 1565 -209Q1574 -248 1587 -299Q1601 -351 1620 -417L1634 -388Q1578 -257 1516 -167Q1454 -76 1384 -29Q1314 18 1234 18Q1137 18 1086 -56Q1036 -130 1053 -277Q1062 -368 1098 -456Q1133 -545 1191 -623Q1249 -702 1326 -762Q1404 -822 1498 -856Q1592 -891 1699 -891Q1776 -891 1831 -879Q1885 -867 1913 -848Q1942 -828 1940 -806Q1939 -788 1928 -778Q1917 -768 1905 -756Q1893 -745 1887 -723ZM1263 -275Q1248 -180 1271 -135Q1293 -90 1332 -90Q1370 -90 1412 -124Q1453 -158 1494 -220Q1534 -282 1572 -363Q1609 -445 1640 -540Q1671 -635 1692 -736Q1700 -776 1692 -798Q1683 -819 1646 -819Q1595 -819 1545 -788Q1494 -758 1448 -704Q1402 -650 1364 -581Q1326 -511 1300 -433Q1273 -354 1263 -275Z M2051 -678Q2038 -680 2036 -695Q2035 -710 2047 -728Q2095 -804 2166 -847Q2237 -890 2310 -890Q2363 -890 2391 -867Q2419 -843 2419 -796Q2419 -766 2406 -725Q2394 -684 2376 -636Q2357 -588 2337 -534Q2317 -481 2301 -424L2281 -428Q2335 -558 2398 -647Q2461 -736 2526 -789Q2592 -843 2655 -867Q2718 -890 2772 -890Q2839 -890 2869 -857Q2899 -824 2898 -764Q2897 -704 2870 -624L2748 -248Q2723 -172 2728 -143Q2733 -114 2760 -114Q2778 -114 2800 -127Q2821 -141 2853 -179Q2860 -187 2865 -190Q2870 -192 2875 -190Q2886 -189 2889 -174Q2892 -160 2880 -136Q2837 -64 2775 -23Q2714 18 2632 18Q2573 18 2544 -8Q2515 -34 2513 -82Q2512 -130 2533 -196L2658 -590Q2687 -679 2676 -715Q2665 -750 2621 -750Q2589 -750 2546 -726Q2504 -702 2458 -652Q2412 -602 2369 -526Q2325 -450 2290 -346Q2271 -290 2260 -253Q2250 -216 2245 -192Q2241 -168 2241 -152Q2241 -128 2249 -111Q2256 -93 2256 -70Q2256 -30 2212 -6Q2168 18 2088 18Q2020 18 2007 -20Q1993 -58 2023 -137L2187 -616Q2216 -695 2212 -726Q2208 -756 2180 -756Q2159 -756 2136 -742Q2112 -727 2078 -689Q2070 -681 2064 -679Q2057 -676 2051 -678Z M3103 -426Q3103 -426 3138 -438Q3173 -451 3229 -470Q3284 -490 3348 -513Q3411 -536 3469 -557Q3527 -578 3565 -592L3543 -560Q3553 -584 3558 -617Q3563 -651 3563 -696Q3564 -755 3542 -792Q3520 -828 3478 -828Q3436 -828 3394 -796Q3352 -764 3315 -706Q3279 -648 3252 -567Q3226 -486 3214 -389Q3198 -252 3245 -180Q3292 -108 3388 -108Q3436 -108 3483 -128Q3531 -148 3573 -190Q3615 -231 3648 -297Q3662 -314 3672 -321Q3682 -328 3693 -325Q3703 -323 3707 -313Q3711 -303 3707 -286Q3680 -201 3623 -132Q3565 -63 3479 -23Q3394 18 3282 18Q3181 18 3113 -26Q3044 -70 3014 -154Q2984 -236 2995 -352Q3006 -465 3049 -564Q3092 -662 3160 -736Q3228 -811 3314 -853Q3400 -895 3496 -895Q3573 -895 3624 -866Q3675 -836 3702 -787Q3728 -738 3732 -678Q3734 -662 3739 -655Q3745 -648 3758 -646Q3767 -645 3773 -640Q3778 -635 3779 -628Q3781 -616 3773 -606Q3765 -597 3742 -590Q3711 -579 3653 -558Q3594 -538 3523 -514Q3451 -489 3378 -464Q3305 -440 3244 -419Q3182 -398 3145 -385Q3107 -372 3107 -372Z M4697 -718Q4697 -600 4666 -492Q4636 -383 4581 -290Q4527 -198 4453 -128Q4380 -59 4295 -21Q4209 18 4117 18Q4023 18 3974 -26Q3926 -70 3926 -158Q3927 -232 3958 -296Q3989 -360 4036 -416Q4083 -473 4133 -523Q4184 -572 4224 -618Q4264 -663 4280 -706L4281 -681Q4234 -681 4191 -693Q4149 -705 4110 -721Q4072 -737 4037 -750Q4002 -762 3971 -763Q3932 -764 3910 -745Q3889 -726 3888 -698Q3884 -668 3931 -646Q3960 -634 3974 -618Q3989 -603 3988 -580Q3987 -552 3967 -535Q3946 -518 3916 -518Q3872 -518 3842 -555Q3813 -592 3817 -657Q3821 -723 3853 -775Q3885 -828 3936 -859Q3988 -890 4051 -890Q4092 -890 4132 -881Q4172 -871 4206 -862Q4240 -852 4265 -852Q4284 -852 4295 -861Q4306 -870 4316 -878Q4325 -887 4339 -887Q4353 -887 4360 -876Q4367 -864 4364 -839Q4358 -791 4337 -732Q4316 -673 4289 -608Q4262 -543 4237 -476Q4211 -408 4194 -341Q4178 -274 4178 -212Q4178 -148 4199 -117Q4220 -87 4259 -87Q4307 -87 4360 -128Q4413 -170 4460 -238Q4507 -307 4537 -390Q4567 -474 4569 -558Q4570 -604 4560 -627Q4549 -651 4528 -670Q4498 -695 4486 -719Q4474 -744 4476 -774Q4477 -806 4491 -832Q4506 -858 4531 -874Q4557 -890 4588 -890Q4639 -890 4668 -848Q4697 -807 4697 -718Z";
// The pan: "p" seen from above, a cast-iron rim with the handle as its stem and a fried egg in it (brand/logo.json, pan).
const PANLOGO = { h: "M216 -897L-137 423A66 66 0 0 0 -10 457L344 -863A66 66 0 0 0 216 -897ZM-76 360A24 24 0 1 0 -28 360A24 24 0 1 0 -76 360Z", r: "M105 -450A455 455 0 1 0 1015 -450A455 455 0 1 0 105 -450ZM225 -450A335 335 0 1 0 895 -450A335 335 0 1 0 225 -450Z", w: "M818 -498Q830 -438 811 -382Q792 -326 762 -270Q732 -215 669 -209Q607 -202 545 -197Q484 -191 436 -230Q388 -269 368 -325Q348 -381 336 -441Q323 -501 363 -547Q402 -594 444 -637Q486 -679 547 -676Q607 -673 660 -654Q713 -634 760 -596Q806 -558 818 -498Z", y: [598, -468, 122] };
const panSVG = I => `<path ${I} fill-rule="evenodd" d="${PANLOGO.h}"/><path ${I} fill-rule="evenodd" d="${PANLOGO.r}"/><path ${I} d="${PANLOGO.w}"/><circle cx="${PANLOGO.y[0]}" cy="${PANLOGO.y[1]}" r="${PANLOGO.y[2]}" fill="#FFC23A"/>`;
export function LOGO(mode = "light", cls = "") {
  // "light" follows the look (ink from CSS, .lgi); "dark" and "paprika" are fixed.
  const I = mode === "dark" ? 'fill="#F7F1E8"' : mode === "paprika" ? 'fill="#FFF8EC"' : 'class="lgi"';
  return `<svg class="logo ${cls}" viewBox="-220 -1010 5009 1560" role="img" aria-label="panev">${panSVG(I)}<path ${I} d="${PANEV_D.slice(847)}"/></svg>`;
}
/* ---------- look: light (white paper), dark (dark paprika) or as the phone ---------- */
export const LOOKS = ["system", "light", "dark"];
const darkQ = matchMedia("(prefers-color-scheme: dark)");
export function applyLook(look = ST.look) {
  if (!LOOKS.includes(look)) look = "system";
  const root = document.documentElement;
  if (look === "system") delete root.dataset.look; else root.dataset.look = look;
  root.dataset.theme = themeOf();
  if (ST?.font === "system") root.dataset.font = "system"; else delete root.dataset.font;
  try { localStorage.setItem("panev:look", look); localStorage.setItem("panev:font", ST?.font === "system" ? "system" : "panev"); } catch (_) {}
  paintBar();
}
// The browser bar takes the page colour; in cooking mode it's cast iron.
const themeOf = () => document.documentElement.dataset.look || (darkQ.matches ? "dark" : "light");
export function paintBar() {
  const m = document.querySelector('meta[name="theme-color"]'); if (!m) return;
  const look = themeOf(), head = !!document.querySelector(".hhero");
  m.content = document.body?.classList.contains("cooking") ? "#1F1A17" : document.querySelector(".ob-hello") ? "#1F1A17" : look === "dark" ? (head ? "#1F1A17" : "#B5401C") : head ? "#E4572E" : "#FFFFFF";
}
darkQ.addEventListener?.("change", () => { document.documentElement.dataset.theme = themeOf(); paintBar(); });
// The app icon: a cream italic "p." on cast iron, the full stop is the yolk.
export const PANMARK = (cls = "") => `<svg class="${cls}" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#1F1A17"/><g transform="translate(130.7 317.7) scale(0.24683)">${panSVG('fill="#F7F1E8"')}</g></svg>`;

/* ---------- settings ---------- */
const UNIT_SYS = ["metric", "uk", "us"];
const guessUnits = () => { const l = (navigator.languages || [navigator.language || ""]).join(","); return /en-US/i.test(l) ? "us" : /en-GB/i.test(l) ? "uk" : "metric"; };
// Features that can be switched off one by one in Settings → Features. Voice commands start off:
// in some browsers (Chrome) the speech is recognised on Google's servers.
export const FEATS = ["searchCats", "people", "shopPick", "macros", "plan", "planFind", "planNote", "favGroups", "stepClean", "dinner", "voice", "voiceAuto", "voiceCmd", "paste", "pan", "listShare", "photos", "libPhotos", "pplPhotos", "season", "print"];
const FEAT_OFF = ["voiceAuto", "voiceCmd", "macros"];
// When the reminder for the day's planned meal comes (hour of the day).
export const PLAN_HOURS = [7, 9, 12, 16, 18];
export const DEF = { lang: null, units: null, diet: "omni", avoid: [], avoidFoods: [], cuisines: [], maxTime: 0, skill: 2, serv: 2, goals: [], hot: false, share: true, community: true, sousto: false, push: false, pushAsked: false, planHour: 9, planAsked: false, look: "system", font: "panev", feat: Object.fromEntries(FEATS.map(f => [f, !FEAT_OFF.includes(f)])), onboarded: false };
export let ST = loadST();
export function loadST() {
  const s = { ...structuredClone(DEF), ...(S.get("settings", {}) || {}) };
  if (!UNIT_SYS.includes(s.units)) s.units = guessUnits();
  for (const k of ["avoid", "avoidFoods", "cuisines", "goals"]) if (!Array.isArray(s[k])) s[k] = [];
  s.serv = clamp(+s.serv || 2, 1, 12);
  const fe = s.feat && typeof s.feat === "object" && !Array.isArray(s.feat) ? s.feat : {};
  s.feat = Object.fromEntries(FEATS.map(f => [f, typeof fe[f] === "boolean" ? fe[f] : DEF.feat[f]]));
  if (s.font !== "system") s.font = "panev";
  if (!PLAN_HOURS.includes(s.planHour)) s.planHour = 9;
  return s;
}
export const reloadST = () => { ST = loadST(); if (typeof document !== "undefined") applyLook(ST.look); return ST; };
export const resetST = () => { ST = structuredClone(DEF); ST.units = guessUnits(); applyLook("system"); return ST; };
export const saveST = () => S.set("settings", ST);
export const feat = f => !!ST.feat?.[f];

/* ---------- data on this phone ---------- */
export const favs = () => S.get("favs", []);
export const isFav = id => favs().includes(id);
export function toggleFav(id) { const f = favs(); S.set("favs", f.includes(id) ? f.filter(x => x !== id) : [id, ...f]); return !f.includes(id); }
export const rates = () => S.get("rates", {});
export const setRate = (id, v) => { const r = { ...rates() }; if (v) r[id] = v; else delete r[id]; S.set("rates", r); };
export const notes = () => { const o = S.get("notes", {}), n = {}; if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) if (typeof v === "string" && v.trim()) n[k] = v; return n; };
// The newest note goes last (Mine → With a note lists them from the end).
export const setNote = (id, v) => { const n = notes(), x = String(v).trim(); if (x === (n[id] || "")) return; delete n[id]; if (x) n[id] = x; S.set("notes", n); };
export function cooked() {
  const c = S.get("cooked", {}), o = {};
  if (c && typeof c === "object") for (const [k, v] of Object.entries(c)) { const d = Array.isArray(v) ? v.filter(x => typeof x === "string" && !isNaN(Date.parse(x))) : []; if (d.length) o[k] = d; }
  return o;
}
export const pantry = () => S.get("pantry", null) ?? [...STAPLES_DEFAULT];
import { STAPLES } from "./foods.js";
const STAPLES_DEFAULT = STAPLES;
// Your recipes as stored, without anything that isn't a recipe (damaged storage must not break the app).
let ownSrc = null, ownOk = [];
export const ownRaw = () => { const a = S.get("own", []); if (a !== ownSrc) { ownSrc = a; ownOk = a.filter(r => r && typeof r === "object" && typeof r.id === "string"); } return ownOk; };

let ownCache = null, ownKey = null;
export function ownList() {
  const raw = ownRaw();
  if (raw !== ownKey) { ownKey = raw; ownCache = raw.map(r => { try { return prep(r, true); } catch (_) { return null; } }).filter(Boolean); }
  return ownCache;
}
// Recipes from people (js/people.js): shown like the library but marked, without the ones you rejected
// or offered yourself. Ids are "p-<server id>".
let pplCache = [], pplKey = null;
export function pplList() {
  if (!ST.feat?.people) return [];
  const data = S.get("ppl", null), votes = S.get("pplv", {}), own = ownRaw();
  const key = [data, votes, own];
  if (!pplKey || key.some((x, i) => x !== pplKey[i])) {
    pplKey = key;
    const mine = new Set(own.map(r => r.sid).filter(Boolean));
    pplCache = (data?.r || []).filter(x => !mine.has(x.id) && votes[x.id] !== -1).map(x => {
      try { return { ...prep({ ...x.r, id: "p-" + x.id }, true), own: false, ppl: { id: x.id, up: x.up, dn: x.dn, ts: x.ts } }; } catch (_) { return null; }
    }).filter(Boolean);
  }
  return pplCache;
}
// Your own version of a library recipe (an edited copy; `from` = the library id) takes the original's place in
// every list, so a favourite you adjusted stays one entry. The original is still one tap away from your version.
export const verOf = r => !!(r?.own && r.from && LIB_BY_ID[r.from]);
export const versionOf = id => ownList().find(r => r.from === id && LIB_BY_ID[id]) || null;
export const allRecipes = () => { const own = ownList(), hid = new Set(own.filter(verOf).map(r => r.from)); return [...own, ...(hid.size ? LIB.filter(r => !hid.has(r.id)) : LIB), ...pplList()]; };
// A favourite (or rating, note) moves to your version when you save it, and back to the original when you delete it.
export function moveMarks(from, to) {
  const f = favs(); if (f.includes(from) && !f.includes(to)) S.set("favs", f.map(x => x === from ? to : x));
  for (const k of ["rates", "notes"]) { const o = S.get(k, {}) || {}; if (o[from] != null && o[to] == null) { const n = { ...o, [to]: o[from] }; delete n[from]; S.set(k, n); } }
}
export const byId = id => LIB_BY_ID[id] || ownList().find(r => r.id === id) || (typeof id === "string" && id.startsWith("p-") ? pplList().find(r => r.id === id) : null) || null;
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
  if (ST.hot) s += r.flags.includes("X") ? 2 : heatable(r) ? 0.6 : 0;
  if (ST.diet === "flexi") s += r.fits.veg ? 1.5 : 0;
  if (r.tags.includes("classic")) s += 0.6;
  if (isFav(r.id)) s += 1.5;
  const rt = rates()[r.id]; if (rt) s += (rt - 3) * 1.2;
  if (r.own) s += 0.5;
  if (r.ppl) s -= 0.5 - Math.min(0.5, (r.ppl.up - r.ppl.dn) * 0.1);
  // A little day-to-day variety, the same all day.
  s += (hash(r.id + day) % 100) / 100 * 1.4;
  return s;
}
// Dishes that take chilli well even when the recipe is mild: hot cuisines, and anything with chilli as an option.
const HOT_C = ["in", "th", "cn", "kr", "vn", "mx", "me", "hu"];
export const heatable = r => !r.flags.includes("X") && (r.ings.some(g => g.opt && FOODS[g.f]?.flags.includes("X")) || (HOT_C.includes(r.c) && ["main", "soup", "side", "salad", "snack"].includes(r.m)));
export function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
export const todayNum = () => { const d = new Date(); return d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(); };

/* ---------- small things ---------- */
export const nf = (v, d = 0) => new Intl.NumberFormat(getLang() === "cs" ? "cs-CZ" : "en-GB", { maximumFractionDigits: d }).format(v);
export const fmtTime = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;
export const fmtClock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };
export const MEALS = ["breakfast", "soup", "main", "salad", "side", "snack", "dessert", "baking", "drink"];
export const CUISINES = ["cz", "it", "fr", "es", "gr", "me", "in", "th", "cn", "jp", "kr", "vn", "mx", "us", "uk", "hu", "int"];
// A recipe's mark: its number in the book ("No. 042"), or the first letter of your own recipe.
// Protein, carbs, fat, sugar, fibre and salt a serving, under every dish in lists (Settings → Features, off by default).
export const macroHTML = r => !ST.feat?.macros || !r?.per ? "" : `<span class="mac" aria-label="${esc(t("macA"))}">${[["p", "macP"], ["c", "macC"], ["f", "macF"], ["sug", "macS"], ["fib", "macFib"], ["salt", "macSalt"]].map(([k, l]) => `<i>${t(l)} <b>${nf(r.per[k] || 0, r.per[k] < 10 ? 1 : 0)} g</b></i>`).join("")}</span>`;
// A library dish's photo (data/photos.js): {big, thumb, by, lic, page}, or null when there is none or it's turned off.
// All Commons photos of a library recipe. PHOTOS[id] is one [author, licence, file] or a list of them; the first is
// img/r/<id>.webp, the next ones img/r/<id>-2.webp, -3… (thumbs in img/r/t/ with the same names).
export function libPhotos(r) {
  const p = r && !r.own && !r.ppl && ST.feat?.libPhotos ? PHOTOS[r.id] : null;
  if (!p || !/^[a-z0-9-]+$/.test(r.id)) return [];
  return (Array.isArray(p[0]) ? p : [p]).map((x, i) => {
    const f = r.id + (i ? "-" + (i + 1) : "");
    return { big: `img/r/${f}.webp`, thumb: `img/r/t/${f}.webp`, by: x[0], lic: x[1], page: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(x[2].replace(/^File:/, "").replace(/ /g, "_")) };
  });
}
// The one shown today: with more photos they take turns, a different one each day.
export const photoTurn = (id, n) => n > 1 ? (todayNum() + hash(id)) % n : 0;
export function libPhoto(r) { const all = libPhotos(r); return all.length ? all[photoTurn(r.id, all.length)] : null; }
// The coloured head of every main screen: title, buttons, and the pan with that screen's pictogram in the yolk.
export const headHTML = (title, ic, acts = "", back = "", kind = "pan") => `<div class="hhero tab${back ? " sub" : ""}"><header class="top">${back}<h1>${title}</h1>${acts}</header>${ART(kind, ic)}</div>`;
export const emptyPan = (ic, kind = "pan") => ART(kind, ic, "inempty");
export function tile(r, cls = "") {
  const lp = cls !== "hero" ? libPhoto(r) : null;
  if (lp) return `<span class="tile ph ${cls}" aria-hidden="true"><img src="${lp.thumb}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('noimg')"></span>`;
  const ph = r.own && ST.feat?.photos ? photoOf(r.id) : null;
  if (ph) return `<span class="tile ph ${cls}" aria-hidden="true"><img src="${cls === "hero" ? ph.big : ph.thumb}" alt="" loading="lazy" decoding="async"></span>`;
  const own = !r.no, ch = own ? esc((name(r).match(/[\p{L}\d]/u) || ["?"])[0].toUpperCase()) : String(r.no).padStart(3, "0");
  // Without a photo the tile shows what kind of dish it is; the cookbook number stays small on the big tiles.
  return `<span class="tile m-${MEALS.includes(r.m) ? r.m : "main"} ${cls}${own ? " own" : ""}${r.ppl ? " ppl" : ""}" aria-hidden="true">${courseIcon(r)}<i>${r.ppl ? t("pplShort") : own ? t("mineShort") : "No."}</i><b>${ch}</b></span>`;
}
// Photos of your own recipes, kept on this phone as small JPEGs ("ph:<id>" = {big, thumb}). Only a real
// base64 image gets into a src attribute, so a hand-edited backup can't put anything else there.
const IMG_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/;
export const okImg = s => typeof s === "string" && s.length < 3e6 && IMG_RE.test(s);
export function photoOf(id) {
  const p = S.get("ph:" + id, null);
  return p && okImg(p.big) && okImg(p.thumb) ? p : null;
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
  if (replace) { history.replaceState(history.state, "", h); trail[trail.length - 1] = { h, tab: tabFor(h, TAB.cur) }; TAB.cur = trail.at(-1).tab; render(); } else location.hash = h;
}
// The five tabs of the bottom bar. A recipe or the editor belongs to the tab it was opened from. Each tab remembers
// where you left it (screen and scroll), so coming back from another tab lands there; the bar itself is in home.js.
// The plan's week (0 = this week). Here so the tab bar can start it over without loading the plan.
export const PLAN = { wk: 0 };
export const TAB = { cur: "home", root: { home: "#/", mine: "#/mine", plan: "#/plan", shop: "#/shop", settings: "#/settings" } };
const tabFor = (h, cur) => { const v = h.replace(/^#\/?/, "").split("/")[0]; return v in TAB.root ? v : ["r", "edit", "cook", "import", "list"].includes(v) ? cur : "home"; };
const left = {};
let jump = null;
export const takeJump = () => { const j = jump; jump = null; return j; };
export function goTab(k) {
  const m = left[k], r = m && /^#\/r\/(.+)$/.exec(m.h);
  let ok = !!m; if (r) { try { ok = !!byId(decodeURIComponent(r[1])); } catch (_) { ok = false; } }
  jump = { k, y: ok ? m.y : 0 };
  location.hash = ok ? m.h : TAB.root[k];
}
// Where we've been, so "back" never leaves the app: a link opened from outside goes back to Home.
const trail = [{ h: location.hash || "#/", tab: tabFor(location.hash || "#/", "home") }];
TAB.cur = trail[0].tab;
addEventListener("hashchange", () => {
  const h = location.hash || "#/", was = trail.at(-1);
  if (!jump && trail.at(-2)?.h === h) trail.pop(); else if (was.h !== h) trail.push({ h, tab: jump ? jump.k : tabFor(h, was.tab) });
  TAB.cur = trail.at(-1).tab;
  // Leaving a tab: a one-off page (cooking, something shared) isn't worth coming back to, its tab starts from the top.
  if (TAB.cur !== was.tab) left[was.tab] = /^#\/(cook|import|list)\b/.test(was.h) ? null : { h: was.h.replace("/settings/prefs", "/settings"), y: scrollY };
});
// Back stays in its tab: after a trip to another one it goes to the start of this tab, not over there.
export function goBack(fallback = "") { const p = trail.at(-2); if (p && p.tab === TAB.cur) history.back(); else go(p ? TAB.root[TAB.cur] : fallback, true); }
export const route = () => (location.hash.replace(/^#\/?/, "") || "").split("/");

/* ---------- toast ---------- */
let toastT = 0, toastAt = 0;
// A text box as tall as what's in it, so no line is ever hidden (also after turning the phone).
export function grow(el) {
  if (!el) return;
  let w = 0;
  const fit = () => { if (!el.isConnected) return; const y = scrollY; el.style.height = "auto"; el.style.height = el.scrollHeight + el.offsetHeight - el.clientHeight + "px"; if (scrollY !== y) scrollTo(0, y); };
  el.classList.add("grow"); el.addEventListener("input", fit); fit(); document.fonts?.ready.then(fit);
  if (window.ResizeObserver) new ResizeObserver(() => { if (el.offsetWidth !== w) { w = el.offsetWidth; fit(); } }).observe(el);
}

export function toast(msg, undo, label) {
  let el = $(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  const shown = el.classList.contains("on"); toastAt = performance.now();
  el.className = "toast" + (undo ? "" : " solo") + (sheetEl ? " up" : "") + (document.querySelector(".nav") && !sheetEl ? " bar" : "");
  el.innerHTML = `<span>${esc(msg)}</span>${undo ? `<button type="button">${esc(label || t("undo"))}</button>` : ""}`;
  if (undo) { let used = false; el.querySelector("button").onclick = () => { if (used) return; used = true; undo(); el.classList.remove("on"); }; }
  // A new one starts from its own edge, not from where the last one was hidden.
  if (!shown) { el.style.transition = "none"; void el.offsetWidth; el.style.transition = ""; }
  requestAnimationFrame(() => el.classList.add("on"));
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 4000);
}

// When a window opens: a message that came with it, or one with Undo, moves above it. An older plain one goes away,
// and a hidden one stays hidden (it used to fly across the screen with its old text).
function toastForSheet() {
  const el = $(".toast"); if (!el) return;
  const fresh = performance.now() - toastAt < 100, undo = !!el.querySelector("button");
  if (fresh || (undo && el.classList.contains("on"))) el.classList.add("up"); else { clearTimeout(toastT); el.classList.remove("on"); }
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
  toastForSheet();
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
  $(".toast.on")?.classList.remove("up");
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
// Version, state and code: under "Made by" everywhere it shows. The state shows only before a release (Hrot's rule).
export const STATE = ""; // empty = released, nothing is shown; otherwise an i18n key, e.g. "in preparation"
export const verHTML = () => `<span class="ver">${t("version")} ${VERSION}${STATE ? ` · <i class="st"></i>${t(STATE)}` : ""} · <a href="https://github.com/qrust44/panev" target="_blank" rel="noopener">${t("srcGh")}</a></span>`;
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

/* ---------- add to home screen: the guide with the animated phone lives in guide.js ---------- */
const GD = makeGuide({ name: "Panev", host: "panev.hrot.org", logo: () => PANMARK(), t, getLang, esc, toast: (...a) => toast(...a), isIOS, isAndroid });
export const stopGuide = () => GD.stop();
export const mountGuide = root => GD.mount(root);
export const installBlock = () => installEvt
  ? `<button class="btn" id="inst">${IC.phone}${t("installNow")}</button><p class="small center">${t("installOr")}</p><div id="guide" class="guide"></div>`
  : `<div id="guide" class="guide"></div>`;
export function bindInstall(root, after) {
  const b = root.querySelector("#inst");
  if (b) b.onclick = async () => { const e = useInstall(); if (!e) return; e.prompt(); try { await e.userChoice; } catch (_) {} after?.(); };
  mountGuide(root);
}

export { t, getLang, setLang, S, norm, FOODS };
