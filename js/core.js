// Shared pieces: helpers, icons, the logo, settings, data on this phone, preferences, toasts and sheets,
// support and the "add to home screen" guide. Views import what they need from here.
import { STR, t, setLang, getLang } from "./i18n.js";
import { FOODS, norm, DIET_KINDS, dietAllowsFood } from "./foods.js";
import { LIB, LIB_BY_ID, prep } from "./recipes.js";
import * as S from "./store.js";

export const VERSION = "1.6.1";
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
// "panev." in Fraunces Italic turned into curves (brand/logo.json); the full stop is the yolk in a ring of the ink colour.
export const PANEV_D = "M566 -958 236 279Q226 318 230 340Q234 362 266 369L328 379Q348 384 357 393Q366 403 366 417Q366 439 351 453Q336 466 311 467L-148 474Q-170 474 -182 463Q-194 452 -194 433Q-194 417 -184 406Q-174 394 -152 382Q-121 373 -104 363Q-88 353 -80 338Q-71 324 -65 300L268 -908Q274 -931 296 -954Q318 -978 348 -999Q378 -1021 411 -1038Q443 -1055 472 -1065Q500 -1075 518 -1075Q558 -1075 569 -1045Q581 -1016 566 -958ZM124 -634Q108 -620 91 -619Q74 -618 64 -629Q50 -643 57 -667Q64 -691 86 -712Q144 -773 220 -818Q296 -863 392 -888Q488 -912 606 -912Q735 -911 821 -858Q908 -805 948 -711Q989 -617 979 -493Q969 -336 900 -222Q830 -108 723 -46Q616 16 493 15Q379 15 311 -32Q242 -79 220 -154L287 -182Q307 -139 340 -116Q372 -93 417 -92Q475 -92 527 -141Q578 -191 617 -283Q655 -376 670 -507Q685 -614 671 -681Q658 -748 623 -779Q588 -810 539 -811Q432 -812 326 -770Q220 -727 124 -634Z M1871 -295Q1851 -222 1857 -194Q1863 -165 1886 -165Q1903 -165 1920 -178Q1938 -190 1963 -220Q1971 -229 1977 -231Q1982 -234 1987 -233Q2002 -233 2006 -216Q2010 -200 1997 -165Q1962 -82 1886 -32Q1811 19 1714 19Q1640 19 1607 -16Q1575 -52 1575 -115Q1575 -136 1578 -162Q1581 -188 1587 -219Q1592 -250 1600 -285Q1608 -319 1618 -358L1634 -311Q1585 -202 1530 -128Q1476 -55 1410 -18Q1345 19 1264 19Q1159 19 1101 -51Q1043 -121 1049 -257Q1053 -348 1085 -441Q1117 -533 1175 -617Q1234 -700 1316 -765Q1398 -830 1503 -868Q1607 -906 1732 -906Q1833 -906 1904 -891Q1976 -876 2014 -851Q2051 -827 2049 -800Q2047 -777 2033 -766Q2019 -755 2003 -742Q1988 -729 1980 -700ZM1356 -263Q1350 -193 1367 -162Q1383 -132 1408 -132Q1439 -132 1472 -162Q1504 -192 1536 -246Q1568 -300 1598 -373Q1627 -445 1651 -530Q1676 -614 1694 -705Q1703 -754 1697 -781Q1691 -809 1657 -809Q1617 -809 1576 -775Q1535 -741 1497 -684Q1459 -627 1429 -556Q1399 -485 1380 -409Q1360 -334 1356 -263Z M2138 -646Q2119 -646 2116 -667Q2113 -687 2129 -712Q2183 -799 2271 -853Q2359 -906 2451 -906Q2516 -906 2549 -878Q2583 -851 2583 -798Q2583 -765 2570 -724Q2557 -683 2539 -637Q2521 -592 2504 -545Q2488 -498 2480 -455L2455 -460Q2508 -587 2572 -673Q2635 -759 2702 -810Q2768 -861 2834 -883Q2899 -906 2957 -906Q3029 -906 3063 -870Q3098 -835 3099 -772Q3100 -708 3072 -625L2965 -291Q2942 -222 2947 -195Q2951 -167 2975 -167Q2991 -167 3009 -179Q3026 -190 3052 -220Q3060 -229 3065 -231Q3070 -234 3076 -233Q3091 -233 3096 -213Q3101 -194 3084 -159Q3042 -80 2966 -30Q2890 19 2782 19Q2707 19 2672 -11Q2636 -42 2634 -98Q2632 -154 2656 -229L2761 -564Q2785 -639 2777 -671Q2770 -703 2730 -703Q2705 -703 2673 -685Q2642 -667 2608 -628Q2575 -590 2542 -532Q2510 -473 2482 -394Q2464 -343 2453 -305Q2442 -267 2437 -239Q2432 -211 2432 -190Q2432 -164 2441 -143Q2450 -122 2450 -94Q2450 -42 2391 -11Q2331 19 2217 19Q2124 19 2104 -28Q2084 -76 2120 -171L2261 -590Q2286 -660 2284 -687Q2281 -714 2256 -714Q2239 -714 2219 -702Q2199 -690 2166 -657Q2158 -650 2151 -648Q2145 -645 2138 -646Z M3337 -430Q3337 -430 3369 -439Q3401 -449 3453 -465Q3504 -481 3563 -499Q3622 -518 3677 -535Q3732 -552 3770 -565L3740 -525Q3754 -558 3761 -604Q3768 -650 3769 -708Q3769 -760 3752 -790Q3736 -820 3703 -820Q3670 -820 3638 -791Q3605 -763 3578 -710Q3550 -657 3530 -585Q3510 -512 3502 -425Q3489 -301 3534 -233Q3578 -164 3676 -164Q3720 -164 3763 -181Q3806 -198 3846 -233Q3885 -268 3917 -321Q3938 -344 3952 -352Q3966 -361 3980 -357Q3993 -353 3997 -341Q4001 -329 3998 -313Q3972 -220 3907 -145Q3842 -70 3744 -25Q3646 19 3518 19Q3403 19 3326 -27Q3248 -73 3212 -158Q3176 -244 3185 -361Q3194 -475 3237 -575Q3281 -676 3353 -751Q3425 -827 3520 -870Q3615 -913 3727 -913Q3818 -913 3879 -881Q3939 -849 3971 -795Q4003 -742 4008 -676Q4012 -656 4018 -646Q4023 -637 4038 -632Q4048 -629 4052 -622Q4057 -615 4058 -606Q4058 -591 4048 -579Q4037 -567 4008 -558Q3974 -548 3913 -529Q3851 -511 3776 -488Q3701 -466 3624 -443Q3548 -420 3484 -401Q3420 -382 3381 -370Q3341 -358 3341 -358Z M5088 -709Q5088 -598 5056 -491Q5023 -384 4964 -292Q4905 -200 4824 -130Q4742 -60 4644 -20Q4546 19 4437 19Q4327 19 4268 -26Q4209 -72 4209 -160Q4209 -236 4244 -294Q4279 -353 4332 -400Q4385 -447 4441 -487Q4498 -527 4544 -565Q4590 -603 4609 -644L4607 -616Q4549 -616 4498 -632Q4447 -648 4404 -670Q4360 -691 4323 -708Q4285 -726 4253 -727Q4220 -729 4204 -714Q4188 -700 4186 -679Q4181 -644 4238 -618Q4276 -602 4295 -583Q4314 -563 4313 -533Q4311 -498 4285 -476Q4259 -455 4222 -455Q4164 -455 4126 -503Q4089 -551 4095 -632Q4101 -711 4139 -772Q4177 -834 4237 -870Q4297 -906 4371 -906Q4417 -906 4458 -895Q4499 -885 4534 -874Q4569 -864 4597 -864Q4617 -864 4629 -874Q4641 -883 4653 -893Q4664 -902 4681 -902Q4700 -902 4710 -889Q4720 -876 4719 -849Q4716 -801 4702 -743Q4687 -685 4666 -621Q4646 -557 4626 -492Q4606 -426 4593 -363Q4579 -299 4579 -242Q4579 -181 4599 -154Q4618 -127 4650 -126Q4686 -126 4729 -159Q4771 -191 4810 -246Q4850 -300 4876 -366Q4901 -433 4904 -500Q4906 -547 4893 -571Q4879 -595 4855 -617Q4819 -647 4805 -677Q4791 -707 4793 -745Q4795 -789 4815 -825Q4836 -861 4871 -883Q4906 -906 4949 -906Q5016 -906 5052 -856Q5088 -807 5088 -709Z";
export function LOGO(mode = "light", cls = "") {
  // "light" follows the look (ink from CSS, .lgi); "dark" and "paprika" are fixed.
  const I = mode === "dark" ? 'fill="#F7F1E8"' : mode === "paprika" ? 'fill="#FFF8EC"' : 'class="lgi"';
  return `<svg class="logo ${cls}" viewBox="-200 -1080 5846 1560" role="img" aria-label="panev"><path ${I} d="${PANEV_D}"/><circle cx="5404" cy="-232" r="232" ${I}/><circle cx="5404" cy="-232" r="150" fill="#FFC23A"/></svg>`;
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
// The app icon: a cream italic "p." on cast iron, the full stop is the yolk.
export const PANMARK = (cls = "") => `<svg class="${cls}" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#1F1A17"/><g transform="translate(125.1 314.9) scale(0.19612)"><path fill="#F7F1E8" d="${PANEV_D.slice(0, 847)}"/><circle cx="1297" cy="-232" r="232" fill="#F7F1E8"/><circle cx="1297" cy="-232" r="150" fill="#FFC23A"/></g></svg>`;

/* ---------- settings ---------- */
const UNIT_SYS = ["metric", "uk", "us"];
const guessUnits = () => { const l = (navigator.languages || [navigator.language || ""]).join(","); return /en-US/i.test(l) ? "us" : /en-GB/i.test(l) ? "uk" : "metric"; };
export const DEF = { lang: null, units: null, diet: "omni", avoid: [], avoidFoods: [], cuisines: [], maxTime: 0, skill: 2, serv: 2, goals: [], hot: false, share: true, community: true, sousto: false, push: false, pushAsked: false, look: "system", onboarded: false };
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
export function cooked() {
  const c = S.get("cooked", {}), o = {};
  if (c && typeof c === "object") for (const [k, v] of Object.entries(c)) { const d = Array.isArray(v) ? v.filter(x => typeof x === "string" && !isNaN(Date.parse(x))) : []; if (d.length) o[k] = d; }
  return o;
}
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
  if (ST.hot) s += r.flags.includes("X") ? 2 : heatable(r) ? 0.6 : 0;
  if (ST.diet === "flexi") s += r.fits.veg ? 1.5 : 0;
  if (r.tags.includes("classic")) s += 0.6;
  if (isFav(r.id)) s += 1.5;
  const rt = rates()[r.id]; if (rt) s += (rt - 3) * 1.2;
  if (r.own) s += 0.5;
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
// Version, state and code: under "Made by" everywhere it shows. Keep STATE true to where the app is (Hrot's rule).
export const STATE = "stLive";
export const verHTML = () => `<span class="ver">${t("version")} ${VERSION} · <i class="st"></i>${t(STATE)} · <a href="https://github.com/qrust44/panev" target="_blank" rel="noopener">${t("srcGh")}</a></span>`;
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
