// What's in season now (Czech fields, gardens and forests, plus winter citrus), and recipes that use it.
// A row on Home, switched off in Settings → Features. Months are 1–12.
import { IC, esc, t, FOODS, L2, getLang } from "./core.js";

const W = ["cabbage", "red_cabbage", "sauerkraut", "kale", "brussels_sprouts", "celeriac", "parsley_root", "beetroot", "carrot", "leek", "apple", "orange"];
export const SEASON = {
  1: W, 2: W,
  3: ["leek", "kale", "sauerkraut", "beetroot", "carrot", "celeriac", "spinach", "apple", "orange", "lemon"],
  4: ["spinach", "radish", "spring_onion", "chives", "lettuce", "rocket", "leek"],
  5: ["spinach", "radish", "spring_onion", "chives", "lettuce", "rocket", "strawberries", "dill"],
  6: ["strawberries", "cherries", "peas", "lettuce", "radish", "cucumber", "zucchini", "dill", "waxy_potato", "spring_onion"],
  7: ["cherries", "apricots", "raspberries", "blueberries", "cucumber", "zucchini", "green_beans", "tomato", "cherry_tomato", "bell_pepper", "dill", "basil"],
  8: ["tomato", "cherry_tomato", "bell_pepper", "cucumber", "zucchini", "eggplant", "corn", "green_beans", "plums", "blueberries", "raspberries", "watermelon", "mushrooms", "basil"],
  9: ["plums", "apple", "pear", "grapes", "pumpkin", "tomato", "bell_pepper", "corn", "mushrooms", "eggplant", "cauliflower", "broccoli"],
  10: ["pumpkin", "apple", "pear", "grapes", "cabbage", "red_cabbage", "cauliflower", "broccoli", "brussels_sprouts", "celeriac", "beetroot", "walnuts", "mushrooms"],
  11: ["pumpkin", "cabbage", "red_cabbage", "sauerkraut", "brussels_sprouts", "kale", "celeriac", "parsley_root", "beetroot", "leek", "apple", "pear", "walnuts"],
  12: [...W, "walnuts", "carp"]
};
export const inSeason = (m = new Date().getMonth() + 1) => (SEASON[m] || []).filter(id => FOODS[id]);

// From the recipes that fit you (already in your order): those built on what's in season, most seasonal first.
export function seasonal(list, m) {
  const now = new Set(inSeason(m));
  return list.map(r => [r, new Set(r.ings.filter(g => !g.opt && now.has(g.f)).map(g => g.f))]).filter(([, s]) => s.size)
    .map(([r, s], i) => ({ r, s, k: s.size * 2 - i / 60 })).sort((a, b) => b.k - a.k).slice(0, 10);
}
export function seasonHTML(list, card) {
  const top = seasonal(list.filter(r => r.m !== "drink"));
  if (top.length < 3) return "";
  const count = {};
  for (const { s } of top) for (const f of s) count[f] = (count[f] || 0) + 1;
  const names = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([f]) => L2([FOODS[f].cs, FOODS[f].en]).toLowerCase());
  const mo = new Date().toLocaleDateString(getLang() === "cs" ? "cs-CZ" : "en-GB", { month: "long" }), month = mo.charAt(0).toUpperCase() + mo.slice(1);
  return `<section class="rowsec season"><h2>${IC.leaf}${t("secSeason")}</h2><p class="small">${esc(t("seasonNow", { m: month, list: names.join(", ") }))}</p><div class="hscroll">${top.map(x => card(x.r)).join("")}</div></section>`;
}
