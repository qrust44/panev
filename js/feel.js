// How the app answers a touch: whatever you tap gives way under the finger (shown long enough to be seen
// even on a quick tap), Android phones give a tiny buzz, screens slide in, and going back lands where you
// were in the list. Settings → Features → "Feel" switches all of it off; "reduce motion" on the phone keeps
// only the press tint, without movement.
import { app, feat } from "./core.js";

const TAP = 'button, a[href], label, summary, [role="button"], [role="switch"], [data-pick], input[type="checkbox"], input[type="radio"], select';
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = () => matchMedia("(pointer: coarse)").matches;
// Always on since 1.17.0 (it is how the app should feel, not an option); reduced motion still turns the movement down.
const on = () => true;

let held = null, t0 = 0;
function release() {
  const el = held; if (!el) return;
  held = null;
  // A quick tap still shows: the press stays at least 120 ms.
  setTimeout(() => el.classList.remove("prs"), Math.max(0, 120 - (performance.now() - t0)));
}

// A tiny buzz for buttons you tap with a finger (Android; iPhones don't let web apps vibrate).
export function buzz(ms = 8) {
  if (!on() || !coarse() || calm()) return;
  try { navigator.vibrate?.(ms); } catch (_) {}
}

export function initFeel() {
  const mark = () => document.body.classList.toggle("feel", on());
  mark();
  addEventListener("pointerdown", e => {
    if (!on() || e.button > 0) return;
    const el = e.target.closest?.(TAP);
    if (!el || el.disabled || el.getAttribute("aria-disabled") === "true" || el.closest(".prs-no")) return;
    release();
    held = el; t0 = performance.now(); el.classList.add("prs");
  }, { capture: true, passive: true });
  for (const ev of ["pointerup", "pointercancel", "dragstart"]) addEventListener(ev, release, { capture: true, passive: true });
  // Scrolling isn't a tap: let go as soon as the finger moves away.
  addEventListener("scroll", release, { capture: true, passive: true });
  addEventListener("click", e => {
    if (!on()) return;
    const el = e.target.closest?.('button, [role="switch"], [data-pick], input[type="checkbox"]');
    if (el && !el.disabled) buzz(el.matches(".tgl, [role='switch'], input[type='checkbox']") ? 12 : 8);
  }, { capture: true, passive: true });
  return mark;
}

// Screens: new ones slide in, and back brings you to where you were in the list.
const pos = new Map(), stack = [];
export function beforeScreen(hash, changed) {
  if (!changed) return false;
  const last = stack.at(-1);
  if (last != null) pos.set(last, scrollY);
  const back = stack.at(-2) === hash;
  if (back) stack.pop(); else stack.push(hash);
  if (stack.length > 40) stack.splice(0, stack.length - 40);
  return back;
}
export function afterScreen(hash, changed, back) {
  if (!changed) return;
  const y = back ? pos.get(hash) : 0;
  // The list is drawn by now: put it back where it was (a frame later, once its height is known).
  if (y) requestAnimationFrame(() => scrollTo(0, y)); else scrollTo(0, 0);
  if (!on() || calm()) return;
  const pg = app.firstElementChild;
  if (!pg) return;
  pg.classList.remove("enter", "enter-back"); void pg.offsetWidth;
  pg.classList.add(back ? "enter-back" : "enter");
  pg.addEventListener("animationend", () => pg.classList.remove("enter", "enter-back"), { once: true });
}
