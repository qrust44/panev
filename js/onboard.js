// First run: language, how you eat, what you leave out, cuisines, your kitchen, what matters,
// and putting Panev on the home screen (on a phone that comes right after the first screen). On a computer: what Panev is, and a QR code to open it on the phone.
import { $, app, esc, IC, t, getLang, setLang, ST, saveST, render, go, LOGO, PANMARK, standalone, installBlock, bindInstall, stopGuide, creditsHTML, verHTML, bindSupport, fitsMe, allRecipes, isMobile, isIOS, PAN, ART, paintBar } from "./core.js";
import { PANELS } from "./settings.js";

const STEPS = ["hello", "diet", "avoid", "cuisines", "kitchen", "goals", "install"];
const STEP_IC = { diet: "plate", avoid: "x", cuisines: "globe", kitchen: "hat", goals: "heart", install: "phone" };
// Every step has its own thing from the kitchen; the first screen and the home screen guide keep the pan.
const STEP_ART = { diet: "plate", avoid: "board", cuisines: "pot", kitchen: "bowl", goals: "scale", install: "pan" };
let ob = null, obSeen = -1;
export function renderOb() {
  stopGuide();
  if (!ob) ob = { i: 0, p: structuredClone({ diet: ST.diet, avoid: ST.avoid, avoidFoods: ST.avoidFoods, cuisines: ST.cuisines, maxTime: ST.maxTime, skill: ST.skill, serv: ST.serv, goals: ST.goals }) };
  // On a phone, the home screen comes first: on iPhone the home-screen app keeps its own storage, so
  // whatever is filled in here in the browser would have to be filled in again there.
  const steps = standalone() ? STEPS.filter(s => s !== "install") : isMobile ? ["hello", "install", ...STEPS.filter(s => s !== "hello" && s !== "install")] : STEPS;
  const k = steps[ob.i], last = ob.i === steps.length - 1;
  const dots = `<div class="dots" aria-hidden="true">${steps.slice(1).map((_, j) => `<i class="${j === ob.i - 1 ? "on" : j < ob.i - 1 ? "done" : ""}"></i>`).join("")}</div>`;
  let head = "", body, foot = `<button class="btn" id="ob-next">${last ? t("obDone") : t("next")}</button>`;
  if (k === "hello") {
    body = `<div class="hello">${PAN()}<div role="heading" aria-level="1" style="display:contents">${LOGO("dark", "big")}</div><p class="tag">${t("tagline")}</p>
      <div class="seg" role="group" aria-label="${t("language")}"><button data-l="en" aria-pressed="${getLang() === "en"}">English</button><button data-l="cs" aria-pressed="${getLang() === "cs"}">Čeština</button></div>
      <ul class="hl">${["obF1", "obF2", "obF3"].map((x, j) => `<li><i class="oi">${[IC.book, IC.edit, IC.cart][j]}</i><span>${t(x, { n: allRecipes().length })}</span></li>`).join("")}</ul></div>`;
    foot = `<button class="btn pap" id="ob-next">${t("start")}</button><p class="small center">${t("noAccount")}</p>`;
  } else if (k === "install") {
    const first = !last;
    head = t(first ? "obInstallFirstT" : "obInstallT"); body = `<p class="sub">${t("obInstallS")}</p>${first && isIOS ? `<p class="msg">${t("obInstallIOS")}</p>` : ""}${installBlock()}`;
    foot = first ? `<button class="link center" id="ob-skip">${t("obInBrowser")}</button>` : `<button class="btn" id="ob-next">${t("obDone")}</button><button class="link center" id="ob-later">${t("later")}</button>`;
  } else {
    const n = k === "diet" || k === "avoid" ? allRecipes().filter(r => fitsMe(r, { ...ST, ...ob.p })).length : null;
    head = t("ob_" + k + "_T"); body = `<p class="sub">${t("ob_" + k + "_S")}</p><div id="panel"></div>`; if (n != null) foot = `<p class="count" id="cnt">${t("obCount", { n })}</p>` + foot;
    if (k !== "diet") foot += `<button class="link center" id="ob-skip">${t("skip")}</button>`;
  }
  app.innerHTML = `<div class="page ob ob-${k}">${ob.i ? `<div class="hhero obhead${obSeen !== ob.i ? " new" : ""}"><div class="obtop"><button class="icon" id="ob-back" aria-label="${t("back")}">${IC.back}</button>${dots}<span style="width:44px"></span></div><h1>${head}</h1>${ART(STEP_ART[k], IC[STEP_IC[k]])}</div>` : ""}
    <div class="obb">${body}</div><div class="obf">${foot}</div></div>`;
  obSeen = ob.i; paintBar();
  const panel = $("#panel");
  if (panel) {
    const draw = () => { panel.innerHTML = PANELS[k].html(ob.p); PANELS[k].bind(panel, ob.p, draw); count(); };
    const count = () => { const c = $("#cnt"); if (c) c.textContent = t("obCount", { n: allRecipes().filter(r => fitsMe(r, { ...ST, ...ob.p })).length }); };
    draw();
    panel.addEventListener("click", () => setTimeout(count, 0));
  }
  app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { setLang(b.dataset.l); ST.lang = b.dataset.l; saveST(); renderOb(); });
  const next = () => { if (last) return finishOb(); ob.i++; renderOb(); scrollTo(0, 0); };
  $("#ob-next") && ($("#ob-next").onclick = next);
  $("#ob-skip") && ($("#ob-skip").onclick = next);
  $("#ob-later") && ($("#ob-later").onclick = finishOb);
  $("#ob-back") && ($("#ob-back").onclick = () => { ob.i--; renderOb(); scrollTo(0, 0); });
  if (k === "install") bindInstall(app, last ? finishOb : next);
}
function finishOb() {
  Object.assign(ST, ob.p); ST.onboarded = true; ST.lang = getLang(); saveST();
  ob = null; stopGuide(); const nx = sessionStorage.getItem("panev:next"); sessionStorage.removeItem("panev:next"); go(nx || "", true); render(); scrollTo(0, 0);
}

/* ---------- on a computer ---------- */
export function renderDesk() {
  const url = location.origin + location.pathname;
  document.body.classList.add("deskmode");
  const FI = [IC.book, IC.sliders, IC.timer, IC.cart, IC.box, IC.lock];
  const n = allRecipes().length;
  app.innerHTML = `<div class="desk">
    <div class="dk-top"><header class="dk-h"><div class="brand">${LOGO("dark")}</div>
      <div class="seg" role="group" aria-label="${t("language")}"><button data-l="en" aria-pressed="${getLang() === "en"}">EN</button><button data-l="cs" aria-pressed="${getLang() === "cs"}">CS</button></div></header>
    <section class="dk-main dk-hero"><div class="dk-txt">
        <h1>${t("deskH")}</h1>
        <p class="lead">${t("deskLead", { n })}</p>
        <div class="chips2">${["chipFree", "chipNoAcc", "chipNoAds", "chipOffline"].map(k => `<span>${t(k)}</span>`).join("")}</div>
      </div>${PAN()}</section></div>
    <section class="dk-main dk-body"><div class="feats">${[1, 2, 3, 4, 5, 6].map(i => `<div class="ft"><span>${FI[i - 1]}</span><div><b>${t("f" + i + "t")}</b><p>${t("f" + i + "d")}</p></div></div>`).join("")}</div>
      <div class="dk-qr"><div class="qrcard">
        <h2>${t("qrT")}</h2><p>${t("qrS")}</p>
        <div class="qrbox"><canvas id="qr" width="560" height="560" aria-label="QR"></canvas><div class="qrlogo">${PANMARK()}</div></div>
        <div class="url">${esc(url.replace(/^https?:\/\//, ""))}</div>
      </div><button class="link" id="anyway">${t("desktopAnyway")}</button></div>
    </section>
    <footer class="dk-f">${creditsHTML()}<span class="f-ver">${verHTML()}</span><span class="f-x">${t("deskFoot")}</span></footer></div>`;
  app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { setLang(b.dataset.l); ST.lang = b.dataset.l; saveST(); renderDesk(); });
  bindSupport(app);
  $("#anyway").onclick = () => { sessionStorage.setItem("panev-desk", "1"); document.body.classList.remove("deskmode"); render(); };
  const draw = () => {
    // High error correction, so the logo in the middle doesn't stop it scanning.
    const q = window.qrcode(0, "H"); q.addData(url); q.make();
    const cv = $("#qr"); if (!cv) return;
    const g = cv.getContext("2d"), m = q.getModuleCount(), cell = Math.floor(cv.width / m), off = Math.floor((cv.width - cell * m) / 2);
    g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = "#1F1A17";
    for (let r = 0; r < m; r++) for (let c = 0; c < m; c++) if (q.isDark(r, c)) g.fillRect(off + c * cell, off + r * cell, cell, cell);
  };
  if (window.qrcode) draw();
  else { const s = document.createElement("script"); s.src = "vendor/qrcode.js"; s.onload = draw; document.head.appendChild(s); }
}
export const showDesk = () => !isMobile && !standalone() && !sessionStorage.getItem("panev-desk");
