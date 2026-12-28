// Start-up, the router (#/…), the intro and updates.
import { app, ST, setLang, getLang, S, setRender, route, go, closeSheet, sheetEl, stopGuide, reloadST, toast, t, takeJump, applyLook, paintBar, feat } from "./core.js";
import { detectLang } from "./i18n.js";
import { applyCommunity, syncCommunity } from "./community.js";
import { syncPeople } from "./people.js";
import { syncPhotos } from "./pphotos.js";
import { syncTimers } from "./push.js";
import { renderHome, renderMine, navHTML, setMineTab } from "./home.js";
import { renderDetail } from "./detail.js";
import { renderCook, leaveCook, checkTimers } from "./cook.js";
import { renderShop, renderListImport } from "./shop.js";
import { renderSettings } from "./settings.js";
import { renderOb, renderDesk, showDesk } from "./onboard.js";
import { renderImport } from "./share.js";
import { initFeel, beforeScreen, afterScreen } from "./feel.js";

let lastView = "";
// The plan (with its search) and the editor load the first time they're needed, and quietly a few seconds
// after the start, so the first screen comes sooner. The offline copy (sw.js) has them either way.
const LZ = {};
const loadLZ = m => LZ[m] ? Promise.resolve(LZ[m]) : import(`./${m}.js`).then(x => (LZ[m] = x));
const lazy = (m, f) => { if (LZ[m]) return f(LZ[m]); loadLZ(m).then(() => render(), () => {}); app.innerHTML = `<div class="page lazy" aria-busy="true"></div>`; };
function render() {
  const h = location.hash || "#/", [v0, a0] = route(), view0 = v0 + "/" + (a0 || "");
  const changed = ST.onboarded && !showDesk() && view0 !== lastView;
  const jump = takeJump(), back = beforeScreen(h, changed, jump);
  const out = draw();
  paintBar();
  afterScreen(h, changed, back, jump);
  return out;
}
function draw() {
  stopGuide();
  if (showDesk()) return renderDesk();
  document.body.classList.remove("deskmode");
  const [v, a] = route();
  // A shared recipe opened before the first setup: shown right after it.
  if (!ST.onboarded) { if ((v === "r" || v === "import" || v === "list") && a) sessionStorage.setItem("panev:next", location.hash); if (lastView !== "ob") scrollTo(0, 0); lastView = "ob"; return renderOb(); }
  if (v !== "cook") leaveCook();
  const view = v + "/" + (a || "");
  if (view !== lastView && sheetEl) closeSheet(true);
  lastView = view;
  document.body.dataset.view = v || "home";
  // A broken address (#/r/%E0) must not stop the app: it just won't find the recipe.
  const dec = x => { try { return decodeURIComponent(x); } catch (_) { return x; } };
  if (v === "r" && a) return renderDetail(dec(a));
  if (v === "cook") return renderCook();
  if (v === "mine") return renderMine(navHTML);
  if (v === "shop") return renderShop(navHTML);
  if (v === "plan" && feat("plan")) return lazy("plan", m => m.renderPlan(navHTML));
  if (v === "list" && a) return renderListImport(a);
  if (v === "settings") return renderSettings(navHTML, a);
  if (v === "edit" && a) return lazy("editor", m => m.renderEditor(dec(a)));
  if (v === "import" && a) return renderImport(a);
  return renderHome(navHTML);
}
setRender(render);
addEventListener("hashchange", () => { if (!/^#recipe=/.test(location.hash)) render(); });

(async () => {
  await S.load();
  reloadST();
  applyCommunity();
  applyLook();
  const feelMark = initFeel();
  // Your recipe got its place on the server (or was rejected): its page says so straight away.
  addEventListener("panev:own", e => { if (location.hash === "#/r/" + e.detail) render(); });
  addEventListener("panev:feat", () => { feelMark(); syncTimers(); if (feat("people")) syncPeople(null, true); if (feat("pplPhotos")) syncPhotos(null, true); });
  setLang(ST.lang || detectLang());
  // An old link or a typo: start at home.
  if (location.hash && !location.hash.startsWith("#/")) history.replaceState(null, "", location.pathname + location.search);
  render();
  // Intro: "panev" is written, the yolk lands as the full stop, then the app.
  const sp = document.getElementById("splash");
  if (sp) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const end = () => { sp.classList.add("out"); paintBar(); setTimeout(() => sp.remove(), 560); };
    if (window.__spSkip) sp.remove();
    else if (calm) setTimeout(end, 700);
    else { const wait = () => window.__spT0 == null ? setTimeout(wait, 50) : setTimeout(end, Math.max(0, window.__spT0 + 2750 - performance.now())); wait(); }
  }
  // Community changes to library recipes: fetched quietly, shown from the next screen on.
  setTimeout(() => syncCommunity(), 4000);
  setTimeout(() => ["plan", "editor"].forEach(m => loadLZ(m).catch(() => {})), 3000);
  // Recipes from people: fetched quietly. Only Home is redrawn when something new came (its "From people" row),
  // and not while you type there; any other screen picks them up the next time it is drawn.
  // Plan reminders: the list for the server is refreshed when the app opens and comes back to the screen.
  setTimeout(syncTimers, 3000); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") syncTimers(); });
  setTimeout(() => syncPhotos(() => { if (!sheetEl && /^#\/r\//.test(location.hash) && !document.querySelector("input:focus, textarea:focus")) render(); }), 6000);
  setTimeout(() => syncPeople(() => { if (ST.onboarded && !sheetEl && (location.hash || "#/") === "#/" && !document.querySelector("input:focus, textarea:focus")) render(); }), 5000);
  // Timers ring wherever you are in the app.
  setInterval(checkTimers, 1000);
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    // A new version takes over in the background. Reload into it the moment nobody would notice:
    // right away if nothing is open and nobody's cooking, otherwise the next time the app goes to the background.
    let hadCtl = !!navigator.serviceWorker.controller, swap = false;
    const quiet = () => !sheetEl && ST.onboarded && !location.hash.startsWith("#/cook") && !location.hash.startsWith("#/edit") && !document.querySelector("input:focus, textarea:focus");
    const reload = () => { if (!swap) return; swap = false; location.reload(); };
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (!hadCtl) { hadCtl = true; return; } swap = true; if (quiet()) reload(); });
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") { if (!location.hash.startsWith("#/edit")) reload(); } else navigator.serviceWorker.getRegistration().then(r => r?.update()).catch(() => {}); });
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
export { setMineTab, go, toast, t, getLang };
