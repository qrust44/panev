// Checks the recipe library: run `node tools/check-recipes.mjs` from the project folder.
import { readFileSync } from "node:fs";
import { LIB } from "../js/recipes.js";
import { FOODS } from "../js/foods.js";
import { SUBS } from "../js/subs.js";
const ids = new Set(); let bad = 0;
const err = (r, m) => { bad++; console.log("✗", r.id, m); };
for (const r of LIB) {
  if (ids.has(r.id)) err(r, "duplicate id"); ids.add(r.id);
  if (!/^[a-z0-9-]+$/.test(r.id)) err(r, "id");
  if (!r.n?.[0] || !r.n?.[1]) err(r, "name");
  if (!(r.s >= 1 && r.t >= 1 && [1, 2, 3].includes(r.d))) err(r, "s/t/d");
  if (!"breakfast soup main salad side snack dessert baking drink".split(" ").includes(r.m)) err(r, "meal " + r.m);
  if (!"cz it fr es gr me in th cn jp kr vn mx us uk hu int".split(" ").includes(r.c)) err(r, "cuisine " + r.c);
  for (const k of (r.k || "").split(" ").filter(Boolean)) if (!"classic budget mealprep onepot kids nocook festive oven".split(" ").includes(k)) err(r, "tag " + k);
  const used = new Set();
  r.steps.forEach((s, i) => {
    if (!s.t[0] || !s.t[1] || s.t[0] === s.t[1] && s.t[0].length > 20) err(r, "step text " + i);
    for (const x of s.ings || []) { if (!(x >= 0 && x < r.ings.length)) err(r, `step ${i} ing ${x}`); used.add(x); }
    for (const tx of s.t) { const m = tx.match(/\{(\d+|cm\d+)\}/g); if (m) for (const q of m) if (!/^\{(1\d\d|2\d\d|cm\d+)\}$/.test(q)) err(r, "token " + q); if (/\{(?!\d|cm)/.test(tx)) err(r, "brace"); }
  });
  r.ings.forEach(g => { const f = FOODS[g.f]; if (g.u === "g" && g.q != null && g.q < 10 && f.pc && f.pc >= 2) err(r, `"${g.f} ${g.q}" means ${g.q} g: did you mean ${g.q}pc?`); });
  r.ings.forEach((g, i) => { if (!used.has(i) && !["salt", "pepper"].includes(g.f)) err(r, "ingredient never used in a step: " + g.f); });
  if (r.x && (!r.x[0] || !r.x[1])) err(r, "tip");
  if (r.x && r.x.some(tx => /\{/.test(tx))) err(r, "tip: {} tokens are not converted in tips, write the temperature out");
  const p = r.per;
  if (!(p.kcal > 20 && p.kcal < 1400)) err(r, "kcal " + p.kcal);
  if (r.m !== "drink" && r.m !== "soup" && r.m !== "snack" && r.m !== "side" && r.m !== "dessert" && r.m !== "baking" && p.kcal < 120) err(r, "kcal low " + p.kcal);
  if (r.portion < (r.m === "snack" ? 25 : 40) || r.portion > 1100) err(r, "portion " + r.portion);
}
const n = LIB.length, cnt = d => LIB.filter(r => r.fits[d]).length;
for (const [id, v] of Object.entries(SUBS)) if (!FOODS[id] || v.length !== 2 || !v[0] || !v[1]) { bad++; console.log("✗ subs.js", id); }
// hrot.org writes the number of recipes from version.json (facts.recipes): it has to match the library
const vj = JSON.parse(readFileSync(new URL("../version.json", import.meta.url), "utf8"));
if (vj.facts?.recipes !== n) { bad++; console.log(`✗ version.json: facts.recipes is ${vj.facts?.recipes}, the library has ${n} recipes`); }
console.log(`${n} recipes, ${bad} problems`);
console.log("diets:", ["omni", "pesc", "veg", "vegan", "lowcarb", "keto", "paleo", "carni", "fruit"].map(d => d + " " + cnt(d)).join(", "));
const by = k => Object.entries(LIB.reduce((a, r) => (a[r[k]] = (a[r[k]] || 0) + 1, a), {})).map(x => x.join(" ")).join(", ");
console.log("meals:", by("m")); console.log("cuisines:", by("c"));
if (process.argv[2] === "-v") for (const r of LIB) console.log(r.id.padEnd(28), String(r.per.kcal).padStart(4), "kcal", String(r.portion).padStart(4), "g  P", r.per.p, "C", r.per.c, "F", r.per.f, Object.keys(r.fits).filter(d => r.fits[d] && !["omni", "flexi"].includes(d)).join(","));
process.exit(bad ? 1 : 0);
