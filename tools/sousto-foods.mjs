// Copies Sousto's basic foods into Panev (data/sousto-foods.js), so an ingredient Panev's own table
// doesn't know can still be counted (js/match.js). Same author, same kind of numbers (per 100 g).
//
//   node tools/sousto-foods.mjs [path to the sousto checkout, default ../sousto]
//
// Left out: Sousto's canteen plates (whole dishes, not ingredients) and anything Panev already has
// under the same name. Run it again when Sousto's foods change.
import { writeFileSync } from "node:fs";
import { resolve, join, dirname } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(process.argv[2] || join(ROOT, "..", "sousto"));
const { FOODS: SO } = await import(pathToFileURL(join(src, "js/foods.js")).href);
const { FOODS: PA, norm } = await import(pathToFileURL(join(ROOT, "js/foods.js")).href);

const have = new Set(Object.values(PA).flatMap(f => [norm(f.cs), norm(f.en)]));
const rows = SO.filter(f => !/k/.test(f.kind) && !f.id.startsWith("b:pl-") && !have.has(norm(f.cs)) && !have.has(norm(f.en)))
  .map(f => {
    const P = f.per, pc = f.portions.find(p => /^1\s/.test(p.en) && !/serving|bowl|plate|portion|glass|cup|handful|slice|row/.test(p.en))?.g || 0;
    return [f.id.slice(2), f.cs, f.en, P.kcal, P.p, P.c, P.f, P.fib ?? 0, P.sug ?? 0, P.salt ?? 0, pc, /[fv]/.test(f.kind) && !/s/.test(f.kind) ? (/f/.test(f.kind) ? "f" : "v") : ""];
  });
writeFileSync(join(ROOT, "data/sousto-foods.js"), `// Sousto's basic foods (sousto.hrot.org), made by tools/sousto-foods.mjs. Do not edit by hand.
// id | Czech | English | kcal protein carbs fat fibre sugar salt per 100 g | g per piece | fruit or veg
export default ${JSON.stringify(rows).replace(/\],\[/g, "],\n[")};
`);
console.log(rows.length + " foods -> data/sousto-foods.js");
