// Cooking mode out loud: the phone reads each step with its own voice (works offline where the voice is
// installed), and, where the browser can listen, a few spoken commands: next, back, repeat, timer, ingredients.
// Both are switched on in Settings → Features. Panev never records anything itself.
import { getLang, norm } from "./core.js";

export const canSpeak = () => typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;
export const canListen = () => !!SR();

let voiceCache = {};
function voiceFor(lang) {
  if (voiceCache[lang]) return voiceCache[lang];
  const vs = speechSynthesis.getVoices(), want = lang === "cs" ? /^cs/i : /^en/i;
  const pick = vs.filter(v => want.test(v.lang)).sort((a, b) => (b.localService - a.localService) || (/GB/.test(b.lang) - /GB/.test(a.lang)))[0] || null;
  if (pick) voiceCache[lang] = pick;
  return pick;
}
if (canSpeak()) speechSynthesis.addEventListener?.("voiceschanged", () => { voiceCache = {}; });
export const hasVoice = () => canSpeak() && (speechSynthesis.getVoices().length === 0 || !!voiceFor(getLang()));

// Units read as words: "180 °C" → "180 stupňů", "½" → "půl".
function spoken(txt, lang) {
  const cs = lang === "cs";
  return txt.replace(/°\s?C/g, cs ? " stupňů" : " degrees Celsius").replace(/°\s?F/g, cs ? " stupňů Fahrenheita" : " degrees Fahrenheit")
    .replace(/(\d)\s*½/g, cs ? "$1 a půl" : "$1 and a half").replace(/½/g, cs ? "půl" : "half").replace(/¼/g, cs ? "čtvrt" : "a quarter").replace(/¾/g, cs ? "tři čtvrtě" : "three quarters")
    .replace(/(\d)\s*[–-]\s*(\d)/g, cs ? "$1 až $2" : "$1 to $2").replace(/\bmin\b/g, cs ? "minut" : "minutes");
}
export function speak(txt, onEnd) {
  if (!canSpeak()) return false;
  stopSpeak();
  const lang = getLang(), u = new SpeechSynthesisUtterance(spoken(txt, lang));
  u.lang = lang === "cs" ? "cs-CZ" : "en-GB";
  const v = voiceFor(lang); if (v) u.voice = v;
  u.rate = 0.95;
  if (onEnd) u.onend = u.onerror = onEnd;
  speechSynthesis.speak(u);
  return true;
}
export function stopSpeak() { try { if (canSpeak()) speechSynthesis.cancel(); } catch (_) {} }
export const speaking = () => canSpeak() && speechSynthesis.speaking;

/* ---------- spoken commands ---------- */
// Matched without accents: "další", "dalsi" and "Další!" are the same.
const CMD = {
  prev: /\b(zpet|predchozi|predesly|back|previous)\b/,
  next: /\b(dal|dalsi|pokracuj|hotovo|next|continue|done)\b/,
  again: /\b(znovu|opakuj|precti|zopakuj|repeat|again|read)\b/,
  timer: /\b(minutk\w*|casovac|spust|start|stop|zastav|pauza|timer|pause)\b/,
  ings: /\b(suroviny|ingredience|ingredients)\b/
};
export function commandOf(said) {
  const s = norm(said);
  for (const [k, re] of Object.entries(CMD)) if (re.test(s)) return k;
  return null;
}
let rec = null, wantListen = false, handler = null;
export function listen(onCmd, onState) {
  const C = SR(); if (!C) return false;
  handler = onCmd; wantListen = true;
  if (rec) return true;
  rec = new C();
  rec.lang = getLang() === "cs" ? "cs-CZ" : "en-GB";
  rec.continuous = true; rec.interimResults = false; rec.maxAlternatives = 3;
  // Chrome can listen on the phone itself when the language pack is there.
  try { if ("processLocally" in rec) rec.processLocally = true; } catch (_) {}
  rec.onresult = e => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (!e.results[i].isFinal) continue;
      for (const alt of e.results[i]) { const c = commandOf(alt.transcript); if (c) { handler?.(c); break; } }
    }
  };
  rec.onerror = e => { if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "language-not-supported") { wantListen = false; onState?.("denied"); } };
  // The browser stops listening after a while; start again for as long as cooking mode wants it.
  rec.onend = () => { if (wantListen) { try { rec.start(); return; } catch (_) {} } rec = null; onState?.("off"); };
  try { rec.start(); onState?.("on"); } catch (_) { rec = null; return false; }
  return true;
}
export function stopListen() { wantListen = false; handler = null; try { rec?.stop(); } catch (_) {} rec = null; }
export const listening = () => !!rec && wantListen;
