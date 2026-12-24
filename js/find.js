// "What can I make with…": everyday words become ingredients, a kind of dish, a cuisine, a way of cooking,
// an occasion and wishes, and recipes are ranked by how well they answer all of it. Czech and English,
// with or without accents, in any word form ("jablka", "jablek", "jablečný", "jabka" all mean apples).
// Context matters: "koláč" alone is sweet, "koláč se špenátem" isn't; "upéct" alone means baking, "upéct
// kuře" means the oven; "sladká snídaně" is breakfast that's sweet, not breakfast or dessert.
import { FOODS, norm } from "./foods.js";
import { matchFood } from "./match.js";
import { grams } from "./recipes.js";

const SWEET_M = ["dessert", "baking"];
const SWEETS = /sugar|honey|maple|syrup|jam|chocolate|cocoa|nutella|banana|raisin|date|vanilla|condensed|caramel|marmalade|povidl/;
const sweetFood = f => f.kind === "fruit" || SWEETS.test(f.id);
const isSweet = r => r.m === "dessert" || (r.m === "baking" && r.per.sug >= 8) || (r.m === "drink" && r.per.sug >= 10) ||
  (["breakfast", "snack"].includes(r.m) && usesIds(r, sweetFood) && !usesIds(r, savoury) && r.per.sug >= 8);
// The steps' text, worked out once per recipe, for ways of cooking.
const stepsOf = new WeakMap();
const steps = r => { if (!stepsOf.has(r)) stepsOf.set(r, norm((r.steps || []).map(s => (Array.isArray(s.t) ? s.t : [s.t]).join(" ")).join(" "))); return stepsOf.get(r); };
const has = (r, re) => re.test(r.nameHay) || re.test(steps(r));
const anyFlag = (r, fl) => fl.some(f => r.flags.includes(f));
const usesIds = (r, test) => r.ings.some(g => g.f && !g.opt && FOODS[g.f] && test(FOODS[g.f]));

// Kinds of dish. Several of them widen each other ("polévka nebo salát"). [words, meals, label]
const MEALS = [
  [["moucnik", "dezert", "dessert", "zakusek", "zakusk", "cukrar", "mlsan", "mlsk", "laskot", "dobrot", "sladkost", "sweets", "treat", "pudding", "pudink"], SWEET_M, "meal_dessert"],
  [["polevk", "polivk", "polivec", "soup", "vyvar", "broth", "kulajd", "chowder"], ["soup"], "meal_soup"],
  [["salat", "salad"], ["salad"], "meal_salad"],
  [["snidan", "breakfast", "brunch", "rano", "ranni"], ["breakfast"], "meal_breakfast"],
  [["obed", "obid", "lunch", "poledn"], ["main", "soup", "salad"], "fx_lunch"],
  [["vecer", "dinner", "supper"], ["main", "soup", "salad"], "fx_dinner"],
  [["hlavni", "main"], ["main"], "meal_main"],
  [["priloh", "side"], ["side"], "meal_side"],
  [["svacin", "svacit", "snack", "dopoledn", "odpoledn", "chutovk", "jednohub", "party", "finger"], ["snack"], "meal_snack"],
  [["pomazank", "dip", "spread"], ["snack"], "fx_spread"],
  [["piti", "napoj", "drink", "koktejl", "cocktail", "smoothie", "limonad", "lemonade", "shake", "frappe", "kakao", "punc"], ["drink"], "meal_drink"],
];
// Dishes by name. [words, name pattern, kind of dish when nothing savoury is asked for, label]
const DISHES = [
  [["dort", "torta", "torte", "cake", "cheesecake", "brownie", "medovnik", "sachr", "pavlov"], /dort|cake|brownie|torte|torta|sachr|medovnik|pavlov|bublanin|babovk/, SWEET_M, "fx_cake"],
  [["kolac", "pie", "tart", "frgal", "quiche", "crumble", "strudl", "zavin", "clafout"], /kolac|pie|tart|frgal|quiche|crumble|strudl|zavin|clafout|galett|tatin/, SWEET_M, "fx_pie"],
  [["buchty", "buchet", "buchtic", "buchta", "kynut", "koblih", "donut", "vanock", "babovk", "bublanin"], /buch|kynut|koblih|donut|vanock|babovk|bublanin|skolek|kolac/, SWEET_M, "fx_bun"],
  [["susenk", "cookie", "cukrov", "rohlick", "pernik", "linecke", "kokosk", "biscuit"], /susenk|cookie|cukrov|rohlick|pernik|linec|kokosk|biscuit|shortbread|makron/, SWEET_M, "fx_cookie"],
  [["palacin", "livanc", "livanec", "crepe", "pancake", "vafl", "waffle", "trhanec", "kaiserschm", "bosak"], /palacin|livan|crep|pancake|vafl|waffle|trhanec|trhance|kaiserschm|french toast|bosak/, null, "fx_pancake"],
  [["kase", "kasi", "porridge", "oatmeal", "ovesn", "granol", "musli", "muesli", "overnight"], /kase|porridge|oat|ovesn|granol|musli|muesli|chia/, null, "fx_porridge"],
  [["knedl", "dumpling", "gyoz", "pierog", "halusk", "noky", "gnocch", "ravioli", "tascic", "pelmen", "wonton"], /knedl|dumpling|gyoz|pierog|halusk|noky|gnocch|raviol|tascic|pelmen|wonton/, null, "fx_dumpling"],
  [["pizz", "focacc", "flatbread", "placka", "placky", "langos", "lahmacun"], /pizz|focacc|plack|langos|lahmacun|flatbread|naan|pita/, null, "fx_flatbread"],
  [["burger", "hamburger", "sendvic", "sandwich", "toast", "bageta", "baget", "chlebic", "wrap", "obloz"], /burger|sendvic|sandwich|toast|baget|chlebic|wrap|bocadill|banh mi/, null, "fx_sandwich"],
  [["taco", "tacos", "burrito", "quesadill", "tortill", "nacho", "enchilad", "fajit"], /taco|burrito|quesadill|tortill|nacho|enchilad|fajit/, null, "fx_taco"],
  [["rizot", "risott", "pilaf", "pilav", "paell", "biryan"], /rizot|risott|pilaf|pilav|paell|biryan|arroz|jambalaya/, null, "fx_risotto"],
  [["kari", "curry", "dhal", "masala", "korma", "vindaloo", "tikka"], /kari|curry|dal |dal$|dhal|masala|korma|vindaloo|tikka|rendang|massaman/, null, "fx_curry"],
  [["gulas", "goulash", "gulyas", "perkelt", "paprikas", "stroganov", "ragu", "ragout", "stew"], /gulas|goulash|gulyas|perkelt|paprikas|stroganov|ragu|ragout|stew|chili|bourguign|na vine/, null, "fx_stew"],
  [["omack", "sauce", "svickov", "koprovk", "rajsk", "znojemsk"], /omack|sauce|svickov|koprov|rajsk|na smetane|znojem|smetanov|bechamel|gravy/, null, "fx_sauce"],
  [["naky", "zapek", "zapecen", "gratin", "lasagn", "musak", "moussak", "casserole", "pastitsio", "shepherd", "zemlovk", "fleck"], /naky|zapek|zapec|gratin|lasagn|musak|moussak|casserol|pastitsio|shepherd|zemlovk|fleck|cannellon|parmigian/, null, "fx_bake"],
  [["rizek", "rizk", "schnitzel", "smazak", "cordon", "kiev", "milanese", "tonkats", "katsu"], /rizek|schnitzel|smaz|cordon|kiev|milanes|tonkats|katsu|parizsk/, null, "fx_schnitzel"],
  [["steak", "biftek", "roastbeef", "pecinka", "bucek", "koleno", "zebra", "zebirk", "ribs"], /steak|biftek|roastbeef|pecen|pecink|roast|bucek|koleno|zebr|ribs/, null, "fx_roast"],
  [["karbanat", "fasirk", "meatball", "kofta", "kofte", "kotlet", "polpett", "cevap", "sekan", "meatloaf", "kebab"], /karban|fasirk|meatball|kofta|kofte|kotlet|polpett|cevap|sekan|meatloaf|kebab|keft/, null, "fx_meatball"],
  [["chleb", "chleba", "bread", "peciv", "bagel", "rohlik", "houska", "bulk", "brioch", "loaf"], /chleb|bread|peciv|bagel|rohlik|housk|bulk|brioch|loaf|focacc|vanock|scone|pagac/, ["baking"], "fx_bread"],
  [["hummus", "guacamol", "salsa", "tzatzik", "pesto", "dresink", "dressing"], /hummus|guacamol|salsa|tzatzik|baba gan|pesto|dresink|dressing|aioli|mutabal/, null, "fx_dip"],
  [["wok", "stirfry", "chow", "yakisob"], /wok|stir|pad |chow mein|lo mein|yakisob|kung pao|japchae/, null, "fx_wok"],
  [["ramen", "pho", "udon", "soba", "laksa"], /ramen|pho |pho$|udon|soba|laksa|noodle soup|tom yum|tom kha/, null, "fx_ramen"],
  [["bowl", "poke", "buddha", "bibimbap"], /bowl|poke|buddha|bibimbap|misa/, null, "fx_bowl"],
  [["omelet", "michan", "hemenex", "shakshuk", "frittat", "benedikt", "benedict", "scrambled"], /vejce|vajic|omelet|michan|hemenex|shakshuk|frittat|benedi|scrambl|huevos/, null, "fx_eggs"],
  [["krem", "kremov", "creamy"], /krem|cream/, null, "fx_cream"],
  [["zmrzlin", "sorbet", "nanuk", "parfait", "semifredd"], /zmrzlin|ice cream|sorbet|nanuk|parfait|semifredd|granit/, SWEET_M, "fx_ice"],
  [["mousse", "panna", "brule", "flan", "tiramis", "trifle", "posset"], /pena|mousse|panna|brul|flan|tiramis|trifle|posset|pudink|pudding/, SWEET_M, "fx_mousse"],
];
// Cuisines (the recipe's cuisine code). Several widen each other. [words, codes, label]
const CUISINES = [
  [["cesk", "czech", "domac", "babick", "maminc", "moravsk"], ["cz"], "c_cz"], [["italsk", "italian", "itali"], ["it"], "c_it"], [["francouz", "french"], ["fr"], "c_fr"],
  [["mexick", "mexican", "texmex"], ["mx"], "c_mx"], [["indick", "indian"], ["in"], "c_in"], [["thajsk", "thai"], ["th"], "c_th"], [["japonsk", "japan"], ["jp"], "c_jp"],
  [["cinsk", "chinese"], ["cn"], "c_cn"], [["korejsk", "korean"], ["kr"], "c_kr"], [["vietnam"], ["vn"], "c_vn"], [["reck", "greek"], ["gr"], "c_gr"],
  [["spanel", "spanish"], ["es"], "c_es"], [["madar", "hungar", "uhersk"], ["hu"], "c_hu"], [["britsk", "anglick", "english", "british", "skotsk", "irsk"], ["uk"], "c_uk"],
  [["americk", "american", "usa"], ["us"], "c_us"], [["asijsk", "asian", "orient"], ["th", "jp", "cn", "kr", "vn", "in"], "fx_asian"],
  [["stredomor", "mediterr"], ["it", "gr", "es", "me", "fr"], "fx_med"], [["arabsk", "libanon", "turec", "turk", "marock", "izrael", "persk", "iran", "blizkovychod", "levant"], ["me"], "c_me"],
  [["svetov", "international", "exotick", "exotic"], ["int", "th", "jp", "cn", "kr", "vn", "in", "mx", "me"], "fx_world"],
];
// Wishes: what a dish must be. [words, test, label]
const WISHES = [
  [["vegan", "rostlinn", "plant based"], r => r.fits.vegan, "fx_vegan"],
  [["vegetarian", "bezmas", "veggie", "postn", "meatless", "vegetar"], r => r.fits.veg, "fx_veg"],
  [["pescet", "pescat"], r => r.fits.pesc, "fx_pesc"],
  [["rychl", "quick", "fast", "narychl", "hned", "spech", "chvilk", "expres", "lenoch", "lazy"], r => r.t <= 30, "fx_quick"],
  [["lehk", "light", "dietn", "nizkokal", "hubn", "fit", "stihl", "lowcal", "redukc"], r => r.tags.includes("light") || r.per.kcal <= 450, "fx_light"],
  [["zdrav", "healthy", "vyzivn"], r => r.tags.includes("light") || r.fvp >= 0.5 || (r.per.fib >= 7 && r.per.kcal <= 650), "fx_healthy"],
  [["protein", "bilkovin", "sval", "posilov", "gym", "high protein", "fitness"], r => r.tags.includes("hp") || r.per.p >= 30, "fx_protein"],
  [["vlaknin", "fiber", "fibre"], r => r.per.fib >= 8, "fx_fiber"],
  [["sytn", "syty", "syta", "vydatn", "hutn", "hearty", "zasyt", "hladov", "hungry"], r => r.per.kcal >= 550 || r.tags.includes("hp"), "fx_hearty"],
  [["lowcarb", "low carb", "nizkosach", "bezsach"], r => r.fits.lowcarb, "fx_lowcarb"],
  [["keto", "ketogen"], r => r.fits.keto, "fx_keto"],
  [["paleo"], r => r.fits.paleo, "fx_paleo"],
  [["levn", "budget", "student", "uspor", "cheap", "ekonom"], r => r.tags.includes("budget"), "fx_budget"],
  [["deti", "detsk", "decka", "kids", "child", "batol", "skolk"], r => r.tags.includes("kids"), "fx_kids"],
  [["jeden hrnec", "jednom hrnci", "jednom hrnc", "onepot", "one pot", "jeden plech", "jednom plechu", "one pan", "malo nadobi"], r => r.tags.includes("onepot"), "fx_onepot"],
  [["nevaren", "studena kuchyne", "no cook", "nocook", "syrov", "raw"], r => r.tags.includes("nocook"), "fx_nocook"],
  [["meal prep", "mealprep", "do krabicky", "krabick", "na vic dni", "dopredu", "predem", "do prace", "make ahead"], r => r.tags.includes("mealprep"), "fx_prep"],
  [["vanoc", "christmas", "xmas", "svatek", "svatecn", "slavnost", "oslav", "hosty", "navstev", "narozenin", "festive", "silvestr", "velikonoc", "easter", "nedeln", "sunday", "romant", "rande"], r => r.tags.includes("festive"), "fx_festive"],
  [["klasik", "klasick", "tradicn", "classic", "traditional", "osvedcen", "poctiv"], r => r.tags.includes("classic"), "fx_classic"],
  [["paliv", "ostr", "spicy", "chilli", "pikant"], r => r.flags.includes("X"), "fx_hot"],
  [["jemn", "mild", "nepaliv"], r => !r.flags.includes("X"), "fx_mild"],
  [["sladk", "sweet", "na mlsani", "na zub"], isSweet, "fx_sweet"],
  [["slan", "savory", "savoury"], r => !isSweet(r) && r.m !== "drink", "fx_savory"],
  [["tepl", "zahrat", "zahreje", "zimn", "zima", "mraz", "comfort", "hrejiv", "warm"], r => ["soup", "main"].includes(r.m) && !r.tags.includes("nocook"), "fx_warm"],
  [["osvez", "leto", "letn", "vedro", "horko", "chladn", "refresh", "summer", "studen"], r => r.tags.includes("nocook") || ["salad", "drink"].includes(r.m) || /gazpach|salmorej|zmrzlin|sorbet|ceviche/.test(r.nameHay), "fx_cool"],
  [["nealko", "virgin", "mocktail"], r => !r.flags.includes("A"), "fx_noalc"],
  [["alkohol", "boozy"], r => r.flags.includes("A"), "fx_alc"],
  [["snadn", "jednoduch", "zacatec", "beginner", "nenarocn", "easy", "simple"], r => r.d <= 1, "fx_easy"],
  [["narocn", "vyzva", "challeng", "advanced", "fajnsmek"], r => r.d >= 3, "fx_hard"],
  [["sezon", "seasonal", "cerstv"], (r, o) => !o.season?.size || r.ings.some(g => o.season.has(g.f)), "fx_season"],
];
// Ways of cooking. [words, test, label]
const METHODS = [
  [["troub", "v troube", "oven", "zapec", "pecen", "roast", "baked"], r => r.tags.includes("oven") || /troub|oven/.test(steps(r)), "fx_oven"],
  [["gril", "grill", "bbq", "barbecue", "opekan", "na ohni", "udir"], r => has(r, /gril|bbq|barbecue/), "fx_grill"],
  [["smaz", "fried", "fritovan", "fritez", "obalov", "trojobal", "krupav", "crispy"], r => has(r, /smaz|fried|deep.fr|fritov|obal|krupav|crisp/), "fx_fried"],
  [["dusen", "dusit", "braise", "pomalu", "slow"], r => has(r, /dus|stew|brais|slow|pomalu/), "fx_braised"],
  [["vareny", "uvaren", "boil", "poach", "pareni", "parou", "steam", "napar"], r => has(r, /var|boil|poach|steam|parou|napar/), "fx_boiled"],
  [["panv", "na panvi", "skillet", "orest", "opecen", "sear"], r => has(r, /panv|panev|pan |skillet|orest|opec|sear/), "fx_pan"],
  [["mikrovl", "microwave"], r => /mikrovl|microwave/.test(steps(r)), "fx_micro"],
];
// What a "without" ("bez", "no", "without") rules out. [words, test, label]
const WITHOUT = [
  [["mas", "meat"], r => r.fits.veg, "fx_veg"], [["lepk", "gluten"], r => !r.flags.includes("G"), "fx_nogluten"],
  [["laktoz", "mlek", "mlecn", "dairy", "milk", "lactose"], r => !r.flags.includes("M"), "fx_nodairy"], [["vajec", "vejc", "vajic", "egg"], r => !r.flags.includes("E"), "fx_noegg"],
  [["orech", "orisk", "nut", "arasid", "peanut"], r => !anyFlag(r, ["N", "P"]), "fx_nonuts"], [["houb", "mushroom"], r => !r.flags.includes("H"), "fx_nomush"],
  [["ryb", "fish", "morsk", "seafood", "kreve", "shellfish"], r => !anyFlag(r, ["F", "C"]), "fx_nofish"], [["alkohol", "alcohol", "vina", "piva"], r => !r.flags.includes("A"), "fx_noalc"],
  [["koriandr", "cilantro", "coriander"], r => !r.flags.includes("K"), "fx_nocori"], [["paliv", "chilli", "chili", "ostr", "spicy", "spice"], r => !r.flags.includes("X"), "fx_mild"],
  [["soj", "soy"], r => !r.flags.includes("S"), "fx_nosoy"], [["sezam", "sesame"], r => !r.flags.includes("Z"), "fx_nosesame"],
  [["cukr", "sugar", "slazen"], r => r.per.sug <= 8, "fx_nosugar"], [["vepr", "pork"], r => !usesIds(r, f => /pork|bacon|ham|sausage|lard|frankfurt|chorizo|salami|prosciut|pancett/.test(f.id)), "fx_nopork"],
  [["troub", "oven", "peceni"], r => !r.tags.includes("oven"), "fx_nooven"], [["vareni", "cooking"], r => r.tags.includes("nocook"), "fx_nocook"],
];
const STOP = new Set(("a i s se z ze na do od pro nebo neco nejake nejaky nejakou nejakej nejakeho chci chtel chtela chteli bych mam mame mit dat dam si mi me mne nam jsem je jak co kde ted dneska dnes zitra " +
  "recept recepty receptu jidlo jidla jidel jidlem uvarit uvarim uvaril varit udelat udelam pripravit chut chuti chutna dobre dobry dobrou dobra dobreho nejlepsi treba prosim please nejak tak uz jeste taky take " +
  "aby kdyz ktery ktera ktere ale jen jenom hlavne spis mozna doma zbylo zbyl zbyla zbyly zbytek zbytky lednici lednice spajz ty to ten ta the and or with from some something anything recipe recipes dish dishes " +
  "make cook want for of in on to my have using use idea ideas napad napady inspirace tip tipy papu papat ke ku ve po pri za kus trochu hodne moc malo vsechno cokoli cokoliv jakoukoli nejakym nejakymi neceho").split(" "));
// Everyday words and spellings that Panev's food names don't use.
const SYN = { jabka: "jablka", jabko: "jablko", zemaky: "brambory", zemiaky: "brambory", erteple: "brambory", krumple: "brambory", paradajky: "rajcata", paradajka: "rajcata", rajcicka: "rajcata",
  kuratko: "kure", kurata: "kure", kurecina: "kure", kurecinu: "kure", mliko: "mleko", mlika: "mleko", cokoska: "cokolada", cokosku: "cokolada", kafe: "kava", kafi: "kava", kaficko: "kava",
  cesnak: "cesnek", karfiol: "kvetak", uhorky: "okurky", uhorka: "okurka", slivky: "svestky", slivka: "svestky", visne: "tresne", visni: "tresne", krocan: "kruta", krocana: "kruta",
  mlete: "mlete maso", mleteho: "mlete maso", mletym: "mlete maso", ovesne: "ovesne vlocky", vlocky: "ovesne vlocky", vlocek: "ovesne vlocky", parek: "parky", parkem: "parky", burty: "klobasa",
  spek: "slanina", spekem: "slanina", vajca: "vejce", vajco: "vejce", vajicko: "vejce", vajicka: "vejce", vajickem: "vejce", vajec: "vejce", vajecny: "vejce", mrkvicka: "mrkev", mrkvicku: "mrkev",
  cibulka: "cibule", cibulku: "cibule", majolka: "majoneza", jahudky: "jahody", cucoriedky: "boruvky", makarony: "testoviny", spirale: "testoviny", kolinka: "testoviny", vretena: "testoviny",
  ryza: "ryze", ryzou: "ryze", ryzi: "ryze", banany: "banan", bananu: "banan" };

const starts = (w, list) => list.some(x => !x.includes(" ") && (w.startsWith(x) || (x.length > 4 && x.startsWith(w) && w.length >= 5)));
// The stem a Czech word keeps in all its forms, roughly: "jablka", "jablko", "jablek" → "jabl".
const stem = w => w.length > 5 ? w.slice(0, w.length - 2) : w.length > 3 ? w.slice(0, w.length - 1) : w;
// Words for a whole group of foods. [words, test, savoury]
const GROUPS = [
  [["houb", "mushroom", "hrib", "hrib"], f => f.flags.includes("H"), true],
  [["ryb", "fish"], f => f.kind === "fish" || f.flags.includes("F"), true],
  [["morsk", "seafood", "plody"], f => f.flags.includes("C") || /shrimp|prawn|squid|mussel|octop|clam|scallop|crab/.test(f.id), true],
  [["maso", "masa", "masem", "masu", "meat", "masit"], f => ["meat", "poultry"].includes(f.kind), true],
  [["drub", "poultry"], f => f.kind === "poultry", true],
  [["ovoce", "ovocn", "fruit"], f => f.kind === "fruit", false],
  [["zelenin", "vegetable", "veggies"], f => ["veg", "vfruit"].includes(f.kind) && !/stock/.test(f.id), true],
  [["lusten", "legume", "pulses"], f => /lentil|bean|chickpea|split_pea|edamame/.test(f.id), true],
  [["syr", "cheese"], f => /syr|cheese|parmaz|mozzar|eidam|cheddar|feta|hermelin|gorgonz|ricott|mascarp|halloum|niva|gouda|brie|camembert|pecorin|grana|emental|tvaruz/.test(norm(f.cs + " " + f.en)), true],
  [["kure", "kuret", "kurec", "chicken"], f => /^chicken/.test(f.id) && !/stock/.test(f.id), true],
  [["vepr", "pork"], f => /^pork|bacon|^ham|lard/.test(f.id), true],
  [["hovez", "beef"], f => /beef/.test(f.id) && !/stock|bones/.test(f.id), true],
  [["testovin", "pasta", "spaget", "nudl", "noodle"], f => /pasta|spaghetti|noodle|tagliat|penne|lasagn|macaroni|gnocchi|udon|soba|ramen/.test(f.id), true],
  [["orech", "orisk", "nuts"], f => f.flags.includes("N") || f.flags.includes("P"), false],
  [["bylin", "bylink", "herb"], f => /basil|parsley|dill|chive|mint|thyme|rosemary|oregano|sage|coriander|tarragon|herbs/.test(f.id) && !/root/.test(f.id), true],
  [["bobul", "berr", "lesni"], f => /berr|raspb|strawb|blueb|blackb|currant|cranb/.test(f.id), false],
  [["smetan", "slehack", "slehac", "cream"], f => /cream/.test(f.id) && !/ice_cream|cream_cheese/.test(f.id), false],
  [["citrus"], f => /lemon|lime|orange|grapefruit|mandarin|clementine/.test(f.id), false],
];
// Foods that turn a dish savoury: then "koláč" can be a quiche and "upéct" means the oven.
const savoury = f => ["meat", "poultry", "fish"].includes(f.kind) || f.flags.includes("F") || f.flags.includes("C") || f.flags.includes("H") ||
  (f.kind === "veg" && !/carrot|pumpkin|beet|zucchini|sweet_potato|rhubarb|poppy/.test(f.id)) || /cheese|feta|edam|parmesan|cheddar|mozzarella|halloumi|onion|garlic|bacon|ham|sausage/.test(f.id);

// The food a word means, trying everyday spellings and Czech word forms: adjectives ("jahodový",
// "jablečný", "mrkvový"), and the endings of the cases ("jablek", "brambory", "kuřetem").
const fmemo = new Map();
function foodOf(w) {
  if (fmemo.has(w)) return fmemo.get(w);
  const tries = [];
  if (SYN[w]) tries.push(SYN[w]);
  tries.push(w);
  let b = w.replace(/(oveho|ovych|ovymi|ovym|ovou|ovem|ovy|ova|ove|ovi)$/, "");
  if (b !== w && b.length >= 2) tries.push(b, b + "y", b + "a", b + "e", b + "i", b.replace(/(.)$/, "e$1"), b.replace(/c$/, "k") + "a");
  b = w.replace(/(ecneho|ecnych|ecnou|ecnym|ecny|ecna|ecne)$/, "");
  if (b !== w) tries.push(b + "ka", b + "ko", b + "ky", b + "ce", b + "ek");
  b = w.replace(/(neho|nych|nou|nym|ny|na|ne|ni)$/, "");
  if (b !== w && b.length >= 3) tries.push(b + "i", b + "e", b + "a", b);
  b = w.replace(/(ich|ech|ach|ami|emi|etem|em|um|ou|ek|y|u|e|i|a)$/, "");
  if (b !== w && b.length >= 3) tries.push(b, b + "a", b + "y", b + "e", b + "o");
  let f = null;
  for (const x of tries) { const g = matchFood(x); if (g && FOODS[g.id] && !/stock/.test(g.id)) { f = g; break; } }
  if (fmemo.size > 3000) fmemo.clear();
  fmemo.set(w, f);
  return f;
}

// What the words ask for, and what Panev understood ("said": [[label key, params]]).
export function parseFind(q) {
  let s = " " + norm(q).replace(/[^\p{L}\d ]+/gu, " ").replace(/\s+/g, " ").trim() + " ";
  const P = { meals: new Set(), sweet: new Set(), dishes: [], cuisines: new Set(), wishes: [], methods: [], terms: [], not: [], maxT: 0, maxK: 0, minP: 0, said: [] };
  const say = (k, o) => { if (!P.said.some(([a, b]) => a === k && JSON.stringify(b) === JSON.stringify(o))) P.said.push([k, o]); };
  // Numbers: "do 20 minut", "za 15 min", "pod 500 kcal", "aspoň 30 g bílkovin".
  s = s.replace(/ (?:do|za|pod|max|maximalne|under|within|in|nejvys)? ?(\d{1,3}) ?(?:min|minut|minuty|minutach|mins|minutes) /g, (_, n) => { P.maxT = +n; say("fx_minutes", { n: +n }); return " "; });
  s = s.replace(/ (?:do|za|within|in|under) (?:hodiny|hodinu|hodku|hour|an hour) /g, () => { P.maxT = 60; say("fx_minutes", { n: 60 }); return " "; });
  s = s.replace(/ (?:do|pod|max|maximalne|under|nejvys)? ?(\d{2,4}) ?(?:kcal|kalori\w*|cal|calories) /g, (_, n) => { P.maxK = +n; say("fx_kcal", { n: +n }); return " "; });
  s = s.replace(/ (?:aspon|alespon|min|minimalne|nad|over|at least)? ?(\d{1,3}) ?(?:g|gramu)? ?(?:bilkovin\w*|protein\w*) /g, (_, n) => { P.minP = +n; say("fx_minp", { n: +n }); return " "; });
  s = s.replace(/ (?:pro|for) \d+ ?(?:lidi|osob|osoby|people|persons)? /g, " ");
  // Phrases of two or more words.
  const PH = [
    [["k pivu", "k vinu", "na party", "na oslavu", "na chlebicky"], ["snack"], "meal_snack"], [["ke kave", "ke kafi", "ke caji", "k caji", "with coffee"], SWEET_M, "fx_coffee"],
    [["k masu", "k rybe", "ke steaku", "jako priloh", "on the side"], ["side"], "meal_side"], [["na chleba", "na chleb", "na pecivo", "na toast", "on bread"], ["snack"], "fx_spread"],
    [["k snidani", "na snidani", "for breakfast"], ["breakfast"], "meal_breakfast"], [["k obedu", "na obed", "for lunch"], ["main", "soup", "salad"], "fx_lunch"],
    [["k veceri", "na veceri", "for dinner"], ["main", "soup", "salad"], "fx_dinner"],
  ];
  for (const [l, m, k] of PH) for (const x of l) if (s.includes(" " + x + " ")) { s = s.replace(" " + x + " ", " "); m.forEach(y => P.meals.add(y)); say(k); }
  for (const [l, fn, k] of [...WISHES, ...METHODS.map(m => [...m, "method"])]) for (const x of l.filter(x => x.includes(" "))) if (s.includes(" " + x + " ")) { s = s.replace(" " + x + " ", " "); (METHODS.some(m => m[1] === fn) ? P.methods : P.wishes).push(fn); say(k); }
  // "bez X", "without X", "no X".
  s = s.replace(/ (?:bez|without|no|zadne|zadny|ani) (\p{L}+)/gu, (_, w) => {
    const x = WITHOUT.find(([l]) => starts(w, l));
    if (x) { P.not.push(x[1]); say(x[2]); return " "; }
    const g = GROUPS.find(([l]) => starts(w, l)), f = g ? null : foodOf(w);
    const ids = new Set(g ? Object.values(FOODS).filter(g[1]).map(y => y.id) : f ? [f.id] : []);
    if (ids.size) { P.not.push(r => !r.ings.some(i => i.f && !i.opt && ids.has(i.f))); say("fx_without", { x: f ? f.id : w }); }
    return " ";
  });
  const ws = s.split(" ").filter(w => w.length > 1 && !STOP.has(w));
  let bake = false;
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    const m = MEALS.find(([l]) => starts(w, l)); if (m) { m[1].forEach(x => P.meals.add(x)); say(m[2]); continue; }
    const d = DISHES.find(([l]) => starts(w, l)); if (d) { P.dishes.push({ re: d[1], meals: d[2], stem: stem(w) }); say(d[3]); continue; }
    const c = CUISINES.find(([l]) => starts(w, l)); if (c) { c[1].forEach(x => P.cuisines.add(x)); say(c[2]); continue; }
    // "upéct", "péct", "pečení", "bake" are baking, unless the oven is for something savoury (decided below).
    if (/^(upect|upec|pect|peceni|pecem|pecu|napect|bake|baking)/.test(w)) { bake = true; continue; }
    const h = WISHES.find(([l]) => starts(w, l)); if (h) { P.wishes.push(h[1]); say(h[2]); continue; }
    const me = METHODS.find(([l]) => starts(w, l)); if (me) { P.methods.push(me[1]); say(me[2]); continue; }
    // Two words that make one food ("kokosové mléko", "red lentils") before one.
    const g = GROUPS.find(([l]) => starts(w, l));
    const one = g ? null : foodOf(w);
    let two = !g && i + 1 < ws.length ? matchFood(w + " " + ws[i + 1]) : null;
    if (two && !FOODS[two.id]) two = null;
    const useTwo = !!two && two.id !== one?.id && two.id !== foodOf(ws[i + 1])?.id && !/stock/.test(two.id);
    const f = useTwo ? two : one;
    if (useTwo) i++;
    const ids = new Set(g ? Object.values(FOODS).filter(g[1]).map(x => x.id) : []);
    if (f) ids.add(f.id);
    P.terms.push({ w, ids, stem: useTwo ? "\u0000" : stem(w), savoury: g ? g[2] : !!f && savoury(f) });
    say(f || g ? "fx_food" : "fx_word", { x: f ? f.id : w });
  }
  const salty = P.terms.some(t => t.savoury) || [...P.meals].some(m => ["main", "soup", "side", "salad"].includes(m));
  if (bake) { if (salty) { P.methods.push(METHODS[0][1]); say("fx_oven"); } else { SWEET_M.forEach(x => P.sweet.add(x)); P.mustSweet = P.bakeSweet = true; say("fx_baking"); } }
  // A sweet dish name keeps its kind only when nothing savoury is asked for with it ("koláč se špenátem").
  for (const d of P.dishes) if (d.meals && !salty) { d.meals.forEach(x => P.sweet.add(x)); if (d.meals === SWEET_M) P.mustSweet = true; }
  // Every word also counts a little when it's in a dish's name ("svíčková" is Svíčková first).
  P.words = ws.map(stem).filter(x => x.length >= 3);
  P.salty = salty;
  P.asked = !!(P.meals.size || P.sweet.size || P.dishes.length || P.cuisines.size || P.wishes.length || P.methods.length || P.terms.length || P.not.length || P.maxT || P.maxK || P.minP);
  return P;
}

// A stem at the start of a word ("kur" in "kuřecí", not in "kukuřičný").
const inWord = (hay, st) => { const i = hay.indexOf(st); return i === 0 || (i > 0 && (hay.indexOf(" " + st) >= 0 || hay.indexOf("(" + st) >= 0)); };

// How a recipe answers the words: null when it doesn't, else { s, hits, hit: [food ids it uses] }.
function judge(r, P, o) {
  const kinds = new Set([...P.meals, ...P.sweet]);
  if (kinds.size && !kinds.has(r.m)) return null;
  // A sweet kind with no meal asked for alongside it is sweet: no focaccia for "dort".
  if (P.mustSweet && !P.meals.size && !isSweet(r)) return null;
  // Asked for a meal and a sweet dish name ("dort k snídani")? Then the sweet one has to fit too.
  if (P.cuisines.size && !P.cuisines.has(r.c)) return null;
  if (!P.wishes.every(fn => fn(r, o)) || !P.methods.every(fn => fn(r)) || !P.not.every(fn => fn(r))) return null;
  if ((P.maxT && r.t > P.maxT) || (P.maxK && r.per.kcal > P.maxK) || (P.minP && r.per.p < P.minP)) return null;
  let hits = 0, s = 0; const hit = [];
  const total = r.ings.reduce((a, g) => a + grams(g), 0) || 1;
  for (const T of P.terms) {
    const used = r.ings.filter(g => g.f && T.ids.has(g.f) && !g.opt);
    if (used.length) {
      hits++; hit.push(used[0].f);
      // A main ingredient counts for more than a garnish.
      const share = used.reduce((a, g) => a + grams(g), 0) / total;
      s += 10 + Math.min(4, share * 12);
    // A word Panev knows as a food only counts in the name; an unknown one anywhere in the recipe.
    } else if ((T.stem.length >= 4 && inWord(T.ids.size ? r.nameHay : r.hay, T.stem)) || (!T.ids.size && T.stem.length >= 4 && inWord(steps(r), T.stem))) { hits++; s += T.ids.size ? 7 : 6; }
    else continue;
    if (inWord(r.nameHay, T.stem)) s += 4;
  }
  if (P.terms.length && !hits) return null;
  // Dish names: a cake asked for is a cake first; a savoury "koláč" must really be one.
  let dish = 0;
  for (const d of P.dishes) if (d.re.test(r.nameHay)) dish++;
  if (P.dishes.length && !dish && (P.salty || P.dishes.every(d => !d.meals))) return null;
  s += dish * 9;
  for (const w of P.words) if (inWord(r.nameHay, w)) s += 3;
  for (const d of P.dishes) if (inWord(r.nameHay, d.stem)) s += 12;
  if (P.bakeSweet && r.m === "baking") s += 4;
  if (o.season?.size) s += Math.min(2, r.ings.filter(g => o.season.has(g.f)).length * 0.5);
  return { s, hits, hit };
}

// Recipes for the words, best first. All ingredient words must fit when any recipe manages that;
// otherwise those that use the most of them ("partial"). opts.season: foods in season.
export function findRecipes(list, q, extra = () => 0, opts = {}) {
  const P = parseFind(q);
  if (!P.asked) return { list: [], P, partial: false };
  const all = list.map(r => [r, judge(r, P, opts)]).filter(([, j]) => j);
  const full = all.filter(([, j]) => j.hits === P.terms.length);
  const use = full.length ? full : all.filter(([, j]) => j.hits > 0);
  use.sort((a, b) => b[1].s - a[1].s || extra(b[0]) - extra(a[0]));
  return { list: use.map(([r, j]) => ({ r, hit: j.hit })), P, partial: !full.length && use.length > 0 };
}
