// Recognising an ingredient written in your own words ("2 cibule", "hrášku", "onions", "kuřecí maso"),
// so it counts towards calories even when nobody picked it from the list. All in the phone, no server.
//
// 1. Panev's own table (js/foods.js), by Czech or English name, any letter case, with or without accents,
//    and in other forms of the word (cibule, cibuli, cibulí; hrášek, hrášku; tomato, tomatoes).
// 2. Other words for the same thing (ALIAS below: "kuře" is chicken, "smetana" single cream, "zucchini" courgette).
// 3. When Panev doesn't know it, Sousto's basic foods (data/sousto-foods.js, copied from sousto.hrot.org).
//
// Nothing about the recipe is changed or saved: the name you wrote stays, the match is worked out each time.
import { FOODS, norm } from "./foods.js";
import SOUSTO from "../data/sousto-foods.js";

// Sousto's foods as Panev foods. They don't say what kind of food they are, so they never decide a diet.
export const SFOODS = {};
for (const [id, cs, en, kcal, p, c, f, fib, sug, salt, pc, fv] of SOUSTO)
  SFOODS["s:" + id] = { id: "s:" + id, cs, en, n: { kcal, p, c, f, fib, sug, salt }, aisle: "other", kind: "", flags: [], unit: "g", pc, tb: 15, cook: 1, fv, sousto: true };
export const anyFood = id => FOODS[id] || SFOODS[id] || null;

// Other names, in your words -> Panev's food. Written without accents; each word is matched in any form.
const ALIAS = {
  // poultry, meat, fish
  "kure": "chicken_breast", "kureci maso": "chicken_breast", "kureci prso": "chicken_breast", "chicken": "chicken_breast", "chicken fillet": "chicken_breast",
  "kureci stehno": "chicken_thigh", "chicken thigh": "chicken_thigh", "kruta": "turkey_breast", "kruti maso": "turkey_breast", "turkey": "turkey_breast",
  "mlete maso": "mixed_mince", "minced meat": "mixed_mince", "ground beef": "beef_mince", "hovezi maso": "beef_chuck", "beef": "beef_chuck", "hovezi": "beef_chuck",
  "veprove maso": "pork_shoulder", "veprove": "pork_shoulder", "jehneci maso": "lamb", "kachni": "duck", "duck": "duck",
  "slanina": "bacon", "anglicka slanina": "bacon", "pancetta": "bacon", "spek": "bacon", "parky": "frankfurters", "parek": "frankfurters", "hot dog": "frankfurters", "klobasa": "sausage",
  "prosciutto": "prosciutto", "sunka": "ham", "ryba": "cod", "fish": "cod", "bila ryba": "cod", "tunak": "tuna_can", "tuna": "tuna_can", "krevety": "shrimp", "shrimp": "shrimp", "prawn": "shrimp",
  // dairy, eggs
  "vajicko": "egg", "vajicka": "egg", "vejce": "egg", "egg": "egg", "zloutek": "egg_yolk", "smetana": "cooking_cream", "sladka smetana": "cream", "slehacka": "cream", "slehackova smetana": "cream",
  "smetana na slehani": "cream", "heavy cream": "cream", "whipping cream": "cream", "cream": "cooking_cream", "kysana smetana": "sour_cream", "zakysanka": "sour_cream", "creme fraiche": "sour_cream",
  "jogurt": "yogurt", "bily jogurt": "yogurt", "recky jogurt": "greek_yogurt", "syr": "edam", "strouhany syr": "edam", "tvrdy syr": "edam", "cheese": "cheddar", "parmigiano": "parmesan", "grana padano": "parmesan",
  "gouda": "edam", "gruyere": "emmental", "lucina": "cream_cheese", "philadelphia": "cream_cheese", "zerve": "cream_cheese", "tvaroh": "quark", "cottage": "quark", "maslicko": "butter",
  "mleko": "milk", "polotucne mleko": "milk", "plnotucne mleko": "milk", "ovesne mleko": "plant_milk", "sojove mleko": "plant_milk", "mandlove mleko": "plant_milk", "oat milk": "plant_milk", "soy milk": "plant_milk", "almond milk": "plant_milk",
  // vegetables
  "hrach": "split_peas", "hrach suchy": "split_peas", "loupany hrach": "split_peas", "hrasek": "peas", "zeleny hrasek": "peas", "pea": "peas", "green pea": "peas",
  "rajce": "tomato", "rajcatko": "cherry_tomato", "cherry": "cherry_tomato", "tomato": "tomato", "konzervovana rajcata": "canned_tomato", "loupana rajcata": "canned_tomato", "protlak": "tomato_paste", "pyre": "tomato_paste",
  "paprika cervena": "bell_pepper", "mleta paprika": "paprika", "paprika mleta": "paprika", "ground paprika": "paprika", "paprika zluta": "bell_pepper", "bell pepper": "bell_pepper", "pepper red": "bell_pepper", "capsicum": "bell_pepper", "chilli": "chilli", "chili": "chilli", "feferonka": "chilli",
  "okurka": "cucumber", "salatova okurka": "cucumber", "nakladana okurka": "pickles", "kyselá okurka": "pickles", "zucchini": "zucchini", "cuketka": "zucchini", "baklazan": "eggplant", "lilek": "eggplant",
  "dyne": "pumpkin", "squash": "pumpkin", "brambora": "potato", "brambor": "potato", "potato": "potato", "batat": "sweet_potato", "sladke brambory": "sweet_potato", "mrkvicka": "carrot",
  "cibulka": "spring_onion", "zelena cibulka": "spring_onion", "scallion": "spring_onion", "salotka": "onion", "shallot": "onion", "cesnek": "garlic", "strouzek cesneku": "garlic", "clove garlic": "garlic", "stroužek": "garlic",
  "celer": "celeriac", "salat": "lettuce", "ledovy salat": "lettuce", "hlavkovy salat": "lettuce", "lettuce": "lettuce", "spenat": "spinach", "baby spenat": "spinach", "zeli": "cabbage", "kysane zeli": "sauerkraut",
  "houby": "mushrooms", "zampion": "mushrooms", "mushroom": "mushrooms", "susene houby": "dried_mushrooms", "hliva": "oyster_mushrooms", "fazolky": "green_beans", "zelene fazolky": "green_beans", "kukurice": "corn", "sweetcorn": "corn",
  "repa": "beetroot", "cervena repa": "beetroot", "beet": "beetroot", "petrzel": "parsley_root", "pastinak": "parsley_root", "petrzelka": "parsley", "natka": "parsley", "koriandr": "coriander", "cilantro": "coriander",
  "porek": "leek", "brokolice": "broccoli", "kvetak": "cauliflower", "avokado": "avocado", "olivy": "olives", "zazvor": "ginger", "klicky": "bean_sprouts",
  // fruit
  "jablko": "apple", "banan": "banana", "citronova stava": "lemon", "stava z citronu": "lemon", "lemon juice": "lemon", "limetkova stava": "lime", "lime juice": "lime",
  "hruska": "pear", "svestka": "plums", "blumy": "plums", "merunka": "apricots", "jahoda": "strawberries", "boruvka": "blueberries", "malina": "raspberries", "lesni plody": "berries", "hrozny": "grapes", "meloun": "watermelon",
  // grains, bread, pasta
  "ryze": "rice", "dlouhozrnna ryze": "rice", "jasminova ryze": "rice", "basmati": "rice", "arborio": "risotto_rice", "spagety": "pasta", "spaghetti": "pasta", "penne": "pasta", "fusilli": "pasta", "makarony": "pasta", "tagliatelle": "pasta",
  "nudle": "noodles", "noodles": "noodles", "lasagne": "pasta", "testoviny": "pasta", "mouka": "flour", "hladka mouka": "flour", "polohruba mouka": "semi_flour", "hruba mouka": "semi_flour", "flour": "flour", "krupice": "semolina", "vlocky": "oats",
  "ovesne vlocky": "oats", "chleba": "bread", "chleb": "bread", "toust": "toast_bread", "toastovy chleb": "toast_bread", "rohlik": "roll", "houska": "roll", "knedlik": "dumpling", "tortilla": "tortilla", "wrap": "tortilla",
  "strouhanka": "breadcrumbs", "skrob": "cornstarch", "solamyl": "cornstarch", "maizena": "cornstarch", "kroupy": "pearl_barley", "pohanka": "buckwheat", "polenta": "cornmeal", "piskoty": "ladyfingers", "susenky": "biscuits",
  // pulses, nuts, seeds
  "cocka": "lentils", "cervena cocka": "red_lentils", "cizrna": "chickpeas", "fazole": "kidney_beans", "cervene fazole": "kidney_beans", "bile fazole": "white_beans", "cerne fazole": "black_beans", "beans": "kidney_beans",
  "orechy": "walnuts", "vlasske orechy": "walnuts", "orisky": "hazelnuts", "liskove orisky": "hazelnuts", "mandle": "almonds", "kesu": "cashews", "arasidy": "peanuts", "burske orisky": "peanuts", "sezamova seminka": "sesame",
  // sugar, baking
  "cukr krupice": "sugar", "krystal": "sugar", "cukr krystal": "sugar", "mouckovy cukr": "powdered_sugar", "trtinovy cukr": "brown_sugar", "vanilka": "vanilla", "vanilkovy lusk": "vanilla", "prasek do peciva": "baking_powder",
  "kypřici prasek": "baking_powder", "soda": "baking_soda", "drozdi": "yeast", "susene drozdi": "dry_yeast", "cokolada": "chocolate", "horka cokolada": "chocolate", "kakao": "cocoa", "med": "honey", "dzem": "jam", "povidla": "jam", "marmelada": "jam",
  // oils, sauces, spices, liquids
  "olej": "oil", "repkovy olej": "oil", "slunecnicovy olej": "oil", "rostlinny olej": "oil", "oil": "oil", "olivovy olej": "olive_oil", "extra panensky olivovy olej": "olive_oil", "sadlo": "lard", "maslo": "butter",
  "sul": "salt", "mořska sul": "salt", "pepr": "pepper", "cerny pepr": "pepper", "kmin": "caraway", "rimsky kmin": "cumin", "skorice": "cinnamon", "majoranka": "marjoram", "bobkovy list": "bay_leaf", "nove koreni": "allspice",
  "sojovka": "soy_sauce", "sojova omacka": "soy_sauce", "soy": "soy_sauce", "horcice": "mustard", "kecup": "ketchup", "tatarka": "mayonnaise", "majoneza": "mayonnaise", "ocet": "vinegar", "balzamiko": "balsamic",
  "vyvar": "veg_stock", "bujon": "veg_stock", "kostka bujonu": "veg_stock", "stock": "veg_stock", "broth": "veg_stock", "kureci vyvar": "chicken_stock", "hovezi vyvar": "beef_stock", "vino": "white_wine", "voda": "water", "pivo": "beer", "kava": "coffee", "caj": "black_tea"
};

// Words that say nothing about which food it is ("fresh", "chopped", "na kostičky").
const STOP = new Set(("a s se z ze na do v ve k ke o od po pro nebo bez dle podle i u " +
  "cerstvy cerstva cerstve cerstvou nakrajeny nakrajena nakrajene nasekany nasekana nasekane jemne nadrobno nahrubo kostky kosticky platky platek kousky kousek " +
  "strouhany strouhana strouhane vareny varena varene syrovy syrova syrove velky velka velke maly mala male stredni hrst trochu podle chuti dle chuti " +
  "plnotucny plnotucna plnotucne polotucny polotucna polotucne nizkotucny nizkotucna nizkotucne light bio domaci kvalitni oblibeny oblibena " +
  "na ozdobu na posypani chlazeny chlazena chlazene mrazeny mrazena mrazene " +
  "and or of the a an to for with fresh chopped diced sliced minced grated large small medium finely roughly cooked raw frozen handful some optional taste").split(" "));
// Amounts written into the name ("2 lžíce", "200 g", "1/2 ks").
const AMOUNT = /^(?:\d+(?:[.,/]\d+)?|½|¼|¾|\d+[-–]\d+)$|^(?:g|kg|dkg|ml|l|dl|ks|kus|kusy|kusu|pc|pcs|lzice|lzic|lzicka|lzicky|lzicek|lzi|tbsp|tsp|cup|cups|spetka|spetky|hrnek|hrnku|plechovka|plechovky|baleni|stroužek|strouzky|strouzek|strouzku|clove|cloves|can|tin|pack)$/;

// A rough stem: the same for most forms of one Czech or English word (cibule, cibuli, cibulí; hrášek, hrášku; tomatoes).
export function stem(w) {
  if (w.length <= 3) return w;
  w = w.replace(/ies$/, "y").replace(/oes$/, "o").replace(/([^s])s$/, "$1");
  for (const e of ["ami", "emi", "ymi", "ech", "ich", "ach", "ove", "ova", "ovy", "ovi", "ou", "em", "om", "um", "a", "e", "i", "o", "u", "y"])
    if (w.endsWith(e) && w.length - e.length >= 3) { w = w.slice(0, -e.length); break; }
  // hrášek / hrášku, mrkev / mrkve, sýr / sýru: the "e" that comes and goes
  return w.length > 4 ? w.replace(/e([kcvlnr])$/, "$1") : w;
}
const words = s => norm(s).replace(/\([^)]*\)/g, " ").split(/[^a-z0-9½¼¾/.,–-]+/).filter(Boolean);
const key = s => words(s).filter(w => !AMOUNT.test(w) && !STOP.has(w)).map(stem);
// Words that only say what sort of thing it is ("kešu ořechy", "feta sýr"): missing them costs less.
const GENERIC = new Set(["orech", "orisk", "syr", "mas", "omack", "koren", "semink", "nut", "cheese", "meat", "sauce", "seed", "spice"]);
const same = (a, b) => a === b || (Math.min(a.length, b.length) >= 5 && (a.startsWith(b) || b.startsWith(a)));

// Every food once, with the stems of its names: the main name, and the words in brackets as extras.
const INDEX = [];
function add(f, label, extra = 0) {
  const main = key(label), all = [...main, ...words((label.match(/\(([^)]*)\)/) || [])[1] || "").map(stem)];
  if (main.length) INDEX.push({ f, main, all, extra, phrase: main.join(" ") });
}
for (const f of Object.values(FOODS)) { add(f, f.cs); add(f, f.en); }
for (const [a, id] of Object.entries(ALIAS)) if (FOODS[id]) add(FOODS[id], a, 0.15);
for (const f of Object.values(SFOODS)) { add(f, f.cs, -0.2); add(f, f.en, -0.2); }

// How well a name fits one entry: the share of your words it has, less a bit for each of its words you didn't write.
function score(q, e) {
  if (q.join(" ") === e.phrase) return 3 + e.extra;
  let hit = 0, all = 0;
  for (const w of q) { const wt = GENERIC.has(w) ? 0.5 : 1; all += wt; if (e.all.some(x => same(w, x))) hit += wt; }
  if (!hit) return 0;
  const used = e.main.filter(x => q.some(w => same(w, x))).length;
  if (!used) return 0;
  // The word that names the food is usually first or last ("cibule červená", "červená cibule").
  const head = q.some(w => same(w, e.main[0]) || same(w, e.main[e.main.length - 1]));
  return hit / all * 2 - (e.main.length - used) * 0.45 + e.extra + (head ? 0.2 : 0);
}

// Best foods for a name, best first: [{ f, s }]. Panev's own before Sousto's when they fit as well.
export function rank(name, limit = 6) {
  const q = key(name);
  if (!q.length || q.join("").length < 3) return [];
  const best = new Map();
  for (const e of INDEX) { const s = score(q, e); if (s > 0.9 && s > (best.get(e.f.id)?.s ?? 0)) best.set(e.f.id, { f: e.f, s }); }
  return [...best.values()].sort((a, b) => b.s - a.s || (a.f.sousto ? 1 : 0) - (b.f.sousto ? 1 : 0)).slice(0, limit);
}

// The food a written name stands for, or null when it isn't clear enough to count.
const memo = new Map();
export function matchFood(name) {
  const n = norm(name).trim();
  if (memo.has(n)) return memo.get(n);
  const [a, b] = rank(name, 2);
  // Clear means: a good fit, and not a tie between two different things.
  const f = a && a.s >= 1.45 && !(b && b.s === a.s) ? a.f : null;
  if (memo.size > 2000) memo.clear();
  memo.set(n, f);
  return f;
}
