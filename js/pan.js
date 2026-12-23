// Baking in a different tin: the recipe's tin is read from its steps ({cm24} round, {cm30} × {cm20} rectangle),
// and every amount is scaled by the ratio of the areas. Switched off in Settings → Features.
import { t, nf } from "./core.js";

export const PANS = [
  { k: "r18", shape: "r", d: 18 }, { k: "r20", shape: "r", d: 20 }, { k: "r22", shape: "r", d: 22 }, { k: "r24", shape: "r", d: 24 },
  { k: "r26", shape: "r", d: 26 }, { k: "r28", shape: "r", d: 28 },
  { k: "s20", shape: "s", w: 20, h: 20 }, { k: "s23", shape: "s", w: 23, h: 23 },
  { k: "q30", shape: "s", w: 30, h: 20 }, { k: "q33", shape: "s", w: 33, h: 23 }, { k: "t40", shape: "s", w: 40, h: 30 }
];
export const area = p => p.shape === "r" ? Math.PI * (p.d / 2) ** 2 : p.w * p.h;
export const panLabel = p => p.shape === "r" ? t("panRound", { d: p.d }) : p.k === "t40" ? t("panTray", { w: p.w, h: p.h }) : t("panRect", { w: p.w, h: p.h });

// The tin a recipe is written for, or null when its steps name none.
export function panOf(r) {
  if (!["baking", "dessert"].includes(r.m)) return null;
  for (const s of r.steps) {
    const txt = s.t[0] || "";
    const rect = txt.match(/\{cm(\d+)\}\s*×\s*\{cm(\d+)\}/);
    if (rect) { const w = +rect[1], h = +rect[2]; return PANS.find(p => p.shape === "s" && p.w === w && p.h === h) || { k: "x" + w + "x" + h, shape: "s", w, h }; }
    // A round tin: "forma … {cm24}", "dortová forma o průměru {cm24}". Small sizes are pieces or circles of dough.
    const rd = txt.match(/(form|plech|tin|pan|dish)[^.{]{0,40}\{cm(\d+)\}|\{cm(\d+)\}[^.{]{0,12}(form|tin|pan|dish)/i);
    if (rd) { const d = +(rd[2] || rd[3]); if (d >= 15 && d <= 32) return PANS.find(p => p.shape === "r" && p.d === d) || { k: "r" + d, shape: "r", d }; }
  }
  return null;
}
// How much more (or less) of everything the chosen tin needs.
export const panRatio = (from, to) => from && to ? area(to) / area(from) : 1;
// The step text with the new tin's size, where it's the same shape; otherwise the note above the steps says it.
export function panStep(txt, from, to) {
  if (!from || !to || to.k === from.k) return txt;
  if (from.shape === "s" && to.shape === "s") return txt.replace(`{cm${from.w}} × {cm${from.h}}`, `{cm${to.w}} × {cm${to.h}}`);
  if (from.shape === "r" && to.shape === "r") return txt.replace(`{cm${from.d}}`, `{cm${to.d}}`);
  return txt;
}
export const panNote = (from, to) => t("panNote", { pan: panLabel(to), x: nf(panRatio(from, to), 2) });
