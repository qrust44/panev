// "What can I make with…": everyday words become ingredients, a kind of dish, a cuisine, a way of cooking,
// an occasion and wishes, and recipes are ranked by how well they answer all of it. Czech and English,
// with or without accents, in any word form ("jablka", "jablek", "jablečný", "jabka" all mean apples).
// Context matters: "koláč" alone is sweet, "koláč se špenátem" isn't; "upéct" alone means baking, "upéct
// kuře" means the oven; "sladká snídaně" is breakfast that's sweet, not breakfast or dessert.
import { FOODS, norm } from "./foods.js";
import { matchFood } from "./match.js";
import { grams, LIB } from "./recipes.js";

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
  [["polevk", "polivk", "polivec", "soup", "vyvar", "broth", "chowder"], ["soup"], "meal_soup"],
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
  [["dort", "torta", "torte", "cake", "cheesecake", "brownie", "medovnik", "sachr", "pavlov", "muffin", "cupcake", "mufin"], /dort|cake|brownie|torte|torta|sachr|medovnik|pavlov|bublanin|babovk|muffin/, SWEET_M, "fx_cake"],
  [["kolac", "pie", "tart", "frgal", "quiche", "crumble", "strudl", "zavin", "clafout"], /kolac|pie|tart|frgal|quiche|crumble|strudl|zavin|clafout|galett|tatin/, SWEET_M, "fx_pie"],
  [["buchty", "buchet", "buchtic", "buchta", "kynut", "koblih", "donut", "vanock", "babovk", "bublanin"], /buch|kynut|koblih|donut|vanock|babovk|bublanin|skolek|kolac/, SWEET_M, "fx_bun"],
  [["susenk", "cookie", "cukrov", "rohlick", "pernik", "linecke", "kokosk", "biscuit"], /susenk|cookie|cukrov|rohlick|pernik|linec|kokosk|biscuit|shortbread|makron/, SWEET_M, "fx_cookie"],
  [["palacin", "livanc", "livanec", "crepe", "pancake", "vafl", "waffle", "trhanec", "kaiserschm", "bosak"], /palacin|livan|crep|pancake|vafl|waffle|trhanec|trhance|kaiserschm|french toast|bosak/, null, "fx_pancake"],
  [["kase", "kasi", "porridge", "oatmeal", "ovesn", "granol", "musli", "muesli", "overnight"], /kase|porridge|oat|ovesn|granol|musli|muesli|chia/, null, "fx_porridge"],
  [["knedl", "dumpling", "gyoz", "pierog", "halusk", "noky", "gnocch", "ravioli", "tascic", "pelmen", "wonton"], /knedl|dumpling|gyoz|pierog|halusk|noky|gnocch|raviol|tascic|pelmen|wonton/, null, "fx_dumpling"],
  [["pizz", "focacc", "flatbread", "placka", "placky", "langos", "lahmacun"], /pizz|focacc|plack|langos|lahmacun|flatbread|naan|pita/, null, "fx_flatbread"],
  [["burger", "hamburg", "cheeseburg"], /burger/, null, "fx_burger"],
  [["sendvic", "sandwich", "toast", "bageta", "baget", "chlebic", "wrap", "obloz"], /burger|sendvic|sandwich|toast|baget|chlebic|wrap|bocadill|banh mi|cheesesteak|sloppy/, null, "fx_sandwich"],
  [["taco", "tacos", "burrito", "quesadill", "tortill", "nacho", "enchilad", "fajit"], /taco|burrito|quesadill|tortill|nacho|enchilad|fajit/, null, "fx_taco"],
  [["rizot", "risott", "pilaf", "pilav", "paell", "biryan"], /rizot|risott|pilaf|pilav|paell|biryan|arroz|jambalaya/, null, "fx_risotto"],
  [["kari", "curry", "dhal", "masala", "korma", "vindaloo", "tikka"], /kari|curry|dal |dal$|dhal|masala|korma|vindaloo|tikka|rendang|massaman/, null, "fx_curry"],
  [["gulas", "goulash", "gulyas", "perkelt", "paprikas", "stroganov", "ragu", "ragout", "stew"], /gulas|goulash|gulyas|perkelt|paprikas|stroganov|ragu|ragout|stew|chili|bourguign|na vine/, null, "fx_stew"],
  [["omack", "sauce", "svickov", "koprovk", "rajsk", "znojemsk"], /omack|sauce|svickov|koprov|rajsk|na smetane|znojem|smetanov|bechamel|gravy/, null, "fx_sauce"],
  [["naky", "zapek", "zapecen", "gratin", "lasagn", "musak", "moussak", "casserole", "pastitsio", "shepherd", "zemlovk", "fleck"], /naky|zapek|zapec|gratin|lasagn|musak|moussak|casserol|pastitsio|shepherd|zemlovk|fleck|cannellon|parmigian/, null, "fx_bake"],
  [["rizek", "rizk", "schnitzel", "smazak", "cordon", "kiev", "milanese", "tonkats", "katsu"], /rizek|schnitzel|smaz|cordon|kiev|milanes|tonkats|katsu|parizsk/, null, "fx_schnitzel"],
  [["steak", "biftek", "roastbeef", "pecinka", "bucek", "koleno", "zebra", "zebirk", "ribs"], /steak|biftek|roastbeef|pecen|pecink|roast|bucek|koleno|zebr|ribs/, null, "fx_roast"],
  [["karbanat", "fasirk", "meatball", "kofta", "kofte", "kotlet", "polpett", "cevap", "sekan", "meatloaf"], /karban|fasirk|meatball|kofta|kofte|kotlet|polpett|cevap|sekan|meatloaf|keft/, null, "fx_meatball"],
  [["chleb", "chleba", "bread", "peciv", "bagel", "rohlik", "houska", "bulk", "brioch", "loaf"], /chleb|bread|peciv|bagel|rohlik|housk|bulk|brioch|loaf|focacc|vanock|scone|pagac/, ["baking"], "fx_bread"],
  [["hummus", "guacamol", "salsa", "tzatzik", "pesto", "dresink", "dressing"], /hummus|guacamol|salsa|tzatzik|baba gan|pesto|dresink|dressing|aioli|mutabal/, null, "fx_dip"],
  [["wok", "stirfry", "chow", "yakisob"], /wok|stir|pad |chow mein|lo mein|yakisob|kung pao|japchae/, null, "fx_wok"],
  [["ramen", "pho", "udon", "soba", "laksa"], /ramen|pho |pho$|(^| )udon|soba|laksa|noodle soup|tom yum|tom kha|bun bo|nudlova polevka/, null, "fx_ramen"],
  [["bowl", "poke", "buddha", "bibimbap"], /bowl|poke|buddha|bibimbap|misa/, null, "fx_bowl"],
  [["kebab", "gyros", "doner", "shawarm", "souvlak", "adana", "suvlak"], /kebab|gyros|doner|shawarm|souvlak|adana|kofta/, null, "fx_kebab"],
  [["sushi", "suši", "maki", "onigiri", "gimbap", "kimbap"], /sushi|onigiri|poke|gimbap|maki/, null, "fx_sushi"],
  [["caj", "caje", "caji", "cajik", "cajicek", "tea", "teas", "chai"], /caj|tea|chai|matcha|sujeong/, ["drink"], "fx_tea"],
  [["hranolk", "hranolek", "fries", "frites", "hranulky", "chips", "chipsy", "cipsy", "crisps"], /hranol|fries|frites|chips|chipsy|crisps/, null, "fx_fries"],
  [["zavitk", "zavitek", "springroll", "rolky", "rolka"], /zavit|cuon|cha gio|gimbap|rolk/, null, "fx_rolls"],
  [["omelet", "omelette", "omlet", "michan", "hemenex", "shakshuk", "frittat", "benedikt", "benedict", "scrambled"], /vejce|vajic|omelet|michan|hemenex|shakshuk|frittat|benedi|scrambl|huevos/, null, "fx_eggs"],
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
  [["stredomor", "mediterr"], ["it", "gr", "es", "me", "fr"], "fx_med"], [["arabsk", "libanon", "turec", "turkis", "turkey cuisine", "marock", "izrael", "persk", "iran", "blizkovychod", "levant"], ["me"], "c_me"],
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
  [["vanoc", "christmas", "xmas", "svatek", "svatecn", "slavnost", "oslav", "hosty", "navstev", "narozenin", "festive", "silvestr", "velikonoc", "easter"], r => r.tags.includes("festive"), "fx_festive"],
  [["klasik", "klasick", "tradicn", "classic", "traditional", "osvedcen", "poctiv"], r => r.tags.includes("classic"), "fx_classic"],
  [["paliv", "ostr", "spicy", "chilli", "pikant"], r => r.flags.includes("X"), "fx_hot"],
  [["jemn", "mild", "nepaliv"], r => !r.flags.includes("X"), "fx_mild"],
  [["sladk", "sweet", "na mlsani", "na zub"], isSweet, "fx_sweet"],
  [["slany", "slana", "slane", "slaneho", "slanou", "slanych", "slanem", "savory", "savoury"], r => !isSweet(r) && r.m !== "drink", "fx_savory"],
  [["bezlepk", "glutenfree", "gluten free"], r => !r.flags.includes("G"), "fx_nogluten"],
  [["bezlakt", "lactosefree", "dairy free", "dairyfree", "lactose free"], r => !r.flags.includes("M"), "fx_nodairy"],
  [["nizkotucn", "low fat", "lowfat", "malo tuku", "libov", "lean"], r => r.per.f <= 15, "fx_lowfat"],
  [["malo soli", "low salt", "bez soli", "neslan"], r => r.per.salt <= 1, "fx_lowsalt"],
  [["malo cukru", "low sugar", "nizkocukr"], r => r.per.sug <= 8, "fx_nosugar"],
  [["hodne zeleniny", "plne zeleniny", "zeleninov", "veggie packed", "lots of veg"], r => r.fvp >= 0.5 || r.vegp >= 0.5, "fx_veggy"],
  [["po treninku", "po cviceni", "pred treninkem", "na svaly", "na objem", "post workout", "after the gym"], r => r.tags.includes("hp") || r.per.p >= 28, "fx_protein"],
  [["na hubnuti", "kdyz hubnu", "na dietu", "na diete", "dieta", "for weight loss"], r => r.tags.includes("light") || r.per.kcal <= 450, "fx_light"],
  [["na kocovinu", "kocovin", "po flamu", "po party", "hangover", "kocour"], r => r.m === "soup" || (r.m === "main" && r.per.kcal >= 550), "fx_hangover"],
  [["kdyz jsem nemocn", "na nachlazeni", "nachlazen", "pri nemoci", "nemocn", "chripk", "rymu", "when ill", "a cold"], r => r.m === "soup" || (r.m === "drink" && /caj|tea|zazvor|ginger/.test(r.nameHay)), "fx_sick"],
  [["na piknik", "piknik", "na vylet", "na cestu", "na turu", "do vlaku", "do batohu", "picnic"], r => r.tags.includes("nocook") || r.tags.includes("mealprep") || ["snack", "baking", "salad"].includes(r.m), "fx_picnic"],
  [["k filmu", "na film", "k televizi", "na gauc", "k serialu", "movie night"], r => r.m === "snack" || (r.m === "dessert" && r.t <= 30), "fx_movie"],
  [["nedelni", "na nedeli", "nedele", "sunday lunch", "sunday roast"], r => r.m === "main" && (r.tags.includes("classic") || r.tags.includes("festive")), "fx_sunday"],
  [["romanticka", "romanticky", "na rande", "rande", "valentyn", "date night"], r => r.tags.includes("festive") || r.d >= 2, "fx_festive"],
  [["malo prace", "bez prace", "skoro bez prace", "lenivy", "liny", "bez namahy", "no effort", "low effort"], r => r.d <= 1 && r.ings.length <= 9, "fx_easy"],
  [["neco noveho", "nove", "noveho", "nevyzkousen", "co jsem nevaril", "jeste jsem nevaril", "nevaril", "neco jineho", "something new", "new to me"], (r, o) => !o.cooked?.has(r.id), "fx_new"],
  [["oblibene", "oblibenych", "moje oblib", "favorit", "favourite", "favorite"], (r, o) => !o.favs || o.favs.has(r.id), "fx_fav"],
  [["co mam doma", "z toho co mam", "ze spajzu", "doma mam", "what i have", "from my pantry"], (r, o) => !o.have || r.ings.filter(g => g.f && !g.opt && FOODS[g.f] && !["spice", "basic", "water", "oil"].includes(FOODS[g.f].kind)).every(g => o.have.has(g.f)), "fx_pantry"],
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
  [["orech", "orisk", "nut", "arasid", "peanut"], r => !anyFlag(r, ["N", "P"]), "fx_nonuts"], [["houb", "hub", "mushroom"], r => !r.flags.includes("H"), "fx_nomush"],
  [["ryb", "fish", "morsk", "seafood", "kreve", "shellfish"], r => !anyFlag(r, ["F", "C"]), "fx_nofish"], [["alkohol", "alcohol", "vina", "piva"], r => !r.flags.includes("A"), "fx_noalc"],
  [["koriandr", "cilantro", "coriander"], r => !r.flags.includes("K"), "fx_nocori"], [["paliv", "chilli", "chili", "ostr", "spicy", "spice"], r => !r.flags.includes("X"), "fx_mild"],
  [["soj", "soy"], r => !r.flags.includes("S"), "fx_nosoy"], [["sezam", "sesame"], r => !r.flags.includes("Z"), "fx_nosesame"],
  [["cukr", "sugar", "slazen"], r => r.per.sug <= 8, "fx_nosugar"], [["vepr", "pork"], r => !usesIds(r, f => f.kind === "pork"), "fx_nopork"],
  [["troub", "oven", "peceni"], r => !r.tags.includes("oven"), "fx_nooven"], [["vareni", "cooking"], r => r.tags.includes("nocook"), "fx_nocook"],
];
const STOP = new Set(("a i s se z ze na do od pro nebo neco nejake nejaky nejakou nejakej nejakeho chci chtel chtela chteli bych mam mame mit dat dam si mi me mne nam jsem je jak co kde ted dneska dnes zitra " +
  "recept recepty receptu jidlo jidla jidel jidlem uvarit uvarim uvaril varit udelat udelam pripravit chut chuti chutna dobre dobry dobrou dobra dobreho nejlepsi treba prosim please nejak tak uz jeste taky take " +
  "aby kdyz ktery ktera ktere ale jen jenom hlavne spis mozna doma zbylo zbyl zbyla zbyly zbytek zbytky lednici lednice spajz ty to ten ta the and or with from some something anything recipe recipes dish dishes " +
  "kuchyne kuchyni kuchyn cuisine food foods styl style stylu jidlicka chci si dat chtela chteli bychom mohl mohla muzu muzes dej ukaz najdi hledam hledej poradte porad doporuc nejake " +
  "make cook want for of in on to my have using use idea ideas napad napady inspirace tip tipy papu papat ke ku ve po pri za kus trochu hodne moc malo vsechno cokoli cokoliv jakoukoli nejakym nejakymi neceho").split(" "));
// Everyday words and spellings that Panev's food names don't use.
const SYN = { jabka: "jablka", jabko: "jablko", zemaky: "brambory", zemiaky: "brambory", erteple: "brambory", krumple: "brambory", paradajky: "rajcata", paradajka: "rajcata", rajcicka: "rajcata",
  kuratko: "kure", kurata: "kure", kurecina: "kure", kurecinu: "kure", mliko: "mleko", mlika: "mleko", cokoska: "cokolada", cokosku: "cokolada", kafe: "kava", kafi: "kava", kaficko: "kava",
  cesnak: "cesnek", karfiol: "kvetak", uhorky: "okurky", uhorka: "okurka", slivky: "svestky", slivka: "svestky", visne: "tresne", visni: "tresne", krocan: "kruta", krocana: "kruta",
  mlete: "mlete maso", mleteho: "mlete maso", mletym: "mlete maso", ovesne: "ovesne vlocky", vlocky: "ovesne vlocky", vlocek: "ovesne vlocky", parek: "parky", parkem: "parky", burty: "klobasa",
  spek: "slanina", spekem: "slanina", vajca: "vejce", vajco: "vejce", vajicko: "vejce", vajicka: "vejce", vajickem: "vejce", vajec: "vejce", vajecny: "vejce", mrkvicka: "mrkev", mrkvicku: "mrkev",
  cibulka: "cibule", cibulku: "cibule", majolka: "majoneza", jahudky: "jahody", cucoriedky: "boruvky", makarony: "testoviny", spirale: "testoviny", kolinka: "testoviny", vretena: "testoviny",
  ryza: "ryze", ryzou: "ryze", ryzi: "ryze", banany: "banan", bananu: "banan" };

// A word starts with one of the list's, or (part = a half-written word) is the start of one: "mouční" → "moučník".
const starts = (w, list, part = true) => list.some(x => !x.includes(" ") && (w.startsWith(x) || (part && x.length > 4 && x.startsWith(w) && w.length >= 5)));
// The stem a Czech word keeps in all its forms, roughly: "jablka", "jablko", "jablek" → "jabl".
const stem = w => w.length > 5 ? w.slice(0, w.length - 2) : w.length > 3 ? w.slice(0, w.length - 1) : w;
// Words for a whole group of foods. [words, test, savoury]
const GROUPS = [
  [["houb", "mushroom", "hrib", "hrib"], f => f.flags.includes("H"), true],
  [["ryb", "fish"], f => f.kind === "fish", true],
  [["morsk", "seafood", "plody"], f => f.kind === "sea", true],
  [["maso", "masa", "masem", "masu", "meat", "masit"], f => MEAT.includes(f.kind), true],
  [["drub", "poultry"], f => f.kind === "poultry", true],
  [["ovoce", "ovocn", "fruit"], f => f.kind === "fruit", false],
  [["zelenin", "vegetable", "veggies"], f => ["veg", "vfruit"].includes(f.kind) && !/stock/.test(f.id), true],
  [["lusten", "legume", "pulses"], f => f.kind === "legume", true],
  [["syr", "cheese"], f => /syr|cheese|parmaz|mozzar|eidam|cheddar|feta|hermelin|gorgonz|ricott|mascarp|halloum|niva|gouda|brie|camembert|pecorin|grana|emental|tvaruz/.test(norm(f.cs + " " + f.en)), true],
  [["kure", "kuret", "kurec", "chicken"], f => /^chicken/.test(f.id) && !/stock/.test(f.id), true],
  [["vepr", "pork"], f => f.kind === "pork", true],
  [["zeli", "zelim", "zelny", "zelne", "cabbage"], f => /cabbage|sauerkraut/.test(f.id), true],
  [["hovez", "beef"], f => f.kind === "beef" && !/stock|bones/.test(f.id), true],
  [["jehn", "lamb", "skopov", "mutton"], f => f.kind === "lamb", true],
  [["testovin", "pasta", "spaget", "nudl", "noodle"], f => /pasta|spaghetti|noodle|tagliat|penne|lasagn|macaroni|gnocchi|udon|soba|ramen/.test(f.id), true],
  [["orech", "orisk", "nuts"], f => f.kind === "nut" || f.flags.includes("N") || f.flags.includes("P"), false],
  [["semin", "seed"], f => f.kind === "seed", false],
  [["bylin", "bylink", "herb"], f => f.kind === "herb", true],
  [["bobul", "berr", "lesni"], f => /berr|raspb|strawb|blueb|blackb|currant|cranb/.test(f.id), false],
  [["smetan", "slehack", "slehac", "cream"], f => /cream/.test(f.id) && !/ice_cream|cream_cheese/.test(f.id), false],
  [["citrus"], f => /lemon|lime|orange|grapefruit|mandarin|clementine/.test(f.id), false],
];
// Foods that turn a dish savoury: then "koláč" can be a quiche and "upéct" means the oven.
const MEAT = ["poultry", "beef", "pork", "lamb"];
const savoury = f => [...MEAT, "fish", "sea"].includes(f.kind) || f.flags.includes("F") || f.flags.includes("C") || f.flags.includes("H") ||
  (f.kind === "veg" && !/carrot|pumpkin|beet|zucchini|sweet_potato|rhubarb|poppy/.test(f.id)) || /cheese|feta|edam|parmesan|cheddar|mozzarella|halloumi|onion|garlic|bacon|ham|sausage/.test(f.id);

// The food a word means, trying everyday spellings and Czech word forms: adjectives ("jahodový",
// "jablečný", "mrkvový"), and the endings of the cases ("jablek", "brambory", "kuřetem").
const fmemo = new Map();
function foodOf(w) {
  if (fmemo.has(w)) return fmemo.get(w);
  const tries = [];
  if (SYN[w]) tries.push(SYN[w]);
  tries.push(w);
  // English: "lentil" for lentils, "tomatoes" for tomato.
  if (/^[a-z]+$/.test(w) && w.length >= 4) tries.push(w + "s", w.replace(/(es|s)$/, ""));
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

// Small typos: "brokolyce", "polefka", "spagetty". Words of 5+ letters within one edit (two for 9+).
function near(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
let VOCAB = null;
function vocab() {
  if (VOCAB) return VOCAB;
  const set = new Set();
  // Words of the lists are beginnings ("polevk"), so a typo is compared with as much of the word.
  const pre = new Set();
  for (const T of [MEALS, DISHES, CUISINES, WISHES, METHODS, GROUPS]) for (const [l] of T) for (const x of l) if (!x.includes(" ") && x.length >= 5) pre.add(x);
  for (const f of Object.values(FOODS)) for (const x of norm(f.cs + " " + f.en).split(/[^a-z]+/)) if (x.length >= 5) set.add(x);
  for (const x of Object.keys(SYN)) if (x.length >= 5) set.add(x);
  // Words from recipe names come last, so "gzapacho" finds gazpacho and "kuajda" kulajda.
  const names = new Set(LIB.flatMap(r => r.nameHay.split(/[^a-z]+/)).filter(x => x.length >= 5 && !pre.has(x) && !set.has(x)));
  return (VOCAB = [...[...pre].map(x => [x, true, false]), ...[...set].filter(x => !pre.has(x)).map(x => [x, false, false]), ...[...names].map(x => [x, false, true])]);
}
const tmemo = new Map();
let NAMEW = null;
function fixTypo(w) {
  if (w.length < 5 || /\d/.test(w)) return null;
  // A word that's in a recipe's name is no typo ("carbonara").
  NAMEW ||= new Set(LIB.flatMap(r => r.nameHay.split(/[^a-z]+/)).filter(x => x.length >= 5));
  if (NAMEW.has(w)) return null;
  if (tmemo.has(w)) return tmemo.get(w);
  const lim = w.length >= 9 ? 2 : 1;
  let best = null, bd = 99;
  let bn = false;
  for (const [x, pre, nm] of vocab()) {
    if (x[0] !== w[0] && x[1] !== w[1]) continue;
    let d = near(w, x);
    if (pre && w.length > x.length) { const dp = Math.min(near(w.slice(0, x.length), x), near(w.slice(0, x.length + 1), x)); if (dp <= 1) d = Math.min(d, dp); }
    if (d < bd || (d === bd && best && (bn && !nm || (bn === nm && x.length > best.length)))) { bd = d; best = x; bn = nm; }
  }
  const out = bd <= lim && bd > 0 ? best : null;
  tmemo.set(w, out);
  return out;
}

// Everyday words, slang and other languages for words Panev knows another way. Whole phrases first.
const PHRASES = [
  [/ katsu ?don /g, " katsudon "], [/ (tt?[eo]{1,2}k ?b[oa]kk?i|topokki|toppokki) /g, " tteokbokki "], [/ chimney cakes? /g, " trdlo "], [/ trdelnik /g, " trdlo "],
  [/ (sladke|sladkych|sladkymi) (brambory|brambor|bramborami) /g, " bataty "], [/ sweet potato(es)? /g, " bataty "],
  [/ (kysele|kyselym|kyseleho) zeli /g, " kysane zeli "], [/ (mlete|mleteho|mletym|mletou) (maso|masa|masem) /g, " mlete "],
  [/ (ground|minced) (meat|beef|pork) /g, (m, a, b) => b === "meat" ? " mlete " : " mlete " + (b === "beef" ? "hovezi" : "veprove") + " "],
  [/ hot chocolate /g, " horka cokolada piti "], [/ (horka|horkou|teplou|tepla) (cokolada|cokoladu|cokolady) /g, " cokolada piti "], [/ hot dogs? /g, " parky "], [/ iced tea /g, " ledovy caj "], [/ spring rolls? /g, " zavitky "],
  [/ fish (and|n) chips /g, " fish chips hranolky "], [/ mac (and|n) cheese /g, " mac cheese "], [/ ice cream /g, " zmrzlina "],
  [/ pork chops? /g, " veprovy steak "], [/ lamb chops? /g, " jehneci kotlety "], [/ (vepr\w*|veprov\w*) kotlet\w* /g, " veprovy steak "], [/ ohnivy /g, " palive "],
];
const WORDS = {
  hamburgery: "hamburger", hamburgeru: "hamburger", smazak: "smazeny syr", smazaka: "smazeny syr", smazaky: "smazeny syr", soop: "soup", sup: "soup", supe: "soup", soupe: "soup",
  eggplant: "lilek", eggplants: "lilek", garbanzo: "cizrna", garbanzos: "cizrna", arugula: "rukola", cukina: "cuketa", cukiny: "cuketa",
  strawberry: "jahody", stawberry: "jahody", strawbery: "jahody", limca: "limonada", limco: "limonadu", limonadka: "limonada", milkshake: "shake",
  prsicka: "prsa", prsicko: "prsa", stehynka: "stehna", stehynko: "stehna", kridylka: "kridla", kridylko: "kridla",
  sausages: "sausage", nuggets: "rizek", nugety: "rizek", nugetky: "rizek", chops: "steak", chop: "steak",
  dal: "cocka", daal: "cocka", dhal: "cocka", lentil: "lentils", yoghurt: "jogurt", yogurt: "jogurt", turkey: "kruti", krocan: "kruti", krocana: "kruti", morka: "kruti",
  squid: "morske", calamari: "morske", kalamar: "morske", kalamary: "morske", chobotnice: "morske", octopus: "morske", krab: "morske", kraby: "morske", crab: "morske", humr: "morske", lobster: "morske", ustrice: "morske", oysters: "morske",
  tempeh: "tofu", seitan: "tofu", tofuu: "tofu",
  hot: "palive", spicy: "palive", ostre: "palive", ostry: "palive", ostra: "palive", ostreho: "palive", pikantni: "palive", pikant: "palive",
  mnam: "", mnamka: "", dobrota: "", dobrotu: "", dobroty: "", fajn: "", super: "", vyborne: "", vyborny: "", chutne: "", chutny: "", tasty: "", yummy: "", delicious: "",
};

// Numbers written as words, for "za dvacet minut", "do půl hodiny".
const NUMW = { peti: 5, deseti: 10, patnacti: 15, dvaceti: 20, triceti: 30, ctyriceti: 40, padesati: 50, sedesati: 60, pet: 5, deset: 10, patnact: 15, dvacet: 20, petadvacet: 25, tricet: 30, ctyricet: 40, padesat: 50, sedesat: 60, devadesat: 90, ten: 10, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60 };
const NEG = /^(bez|without|nechci|nechces|nejim|nejime|nesmim|nesnasim|nemuzu|krome|except|zadne|zadny|zadna|zadnou|ani|nemam rad|nemam rada|alergie na|alergicky na|alergicka na|no|not)$/;
// Words in the form "bez" asks for ("bez česneku", "bez vajec"), so they can follow without a second "bez".
const GEN = /^(lepku|laktozy|mleka|mlecnych|vajec|vajicek|orechu|orisku|arasidu|masa|ryb|hub|houb|cukru|soli|alkoholu|cesneku|soje|sezamu|koriandru|korysu|smetany|syra|syru|papriky|chilli|lusten\w*|morskych|plodu)$/;
function isGen(w) {
  if (GEN.test(w)) return true;
  // Not the food's own name as it stands ("kuře", "vejce", "cibule" are asked for, not left out).
  const f = foodOf(w);
  if (SYN[w] || /(y|ky|ce)$/.test(w)) return false;
  return !!f && !norm(FOODS[f.id].cs + " " + FOODS[f.id].en).split(/[^a-z]+/).includes(w);
}
const CONJ = new Set(["zz", "a", "ani", "nebo", "ci", "and", "or", "nor", "i"]);
// Words that order the results: "nejrychlejší", "nejméně kalorií", "nejvíc bílkovin".
const SORTS = [
  [/^(nejrychlej|nejkratsi|fastest|quickest)/, "t", "fx_s_fast"], [/^(nejlehc|nejdietn|lowest|nejmene kalori)/, "kcal", "fx_s_light"],
  [/^(nejvic bilkovin|nejproteinov|most protein|nejbilkovinov)/, "p", "fx_s_protein"], [/^(nejsytn|nejvydatn|most filling)/, "kcalDown", "fx_s_hearty"],
  [/^(nejlevn|cheapest)/, "cheap", "fx_s_cheap"], [/^(nejjednodus|nejsnadn|easiest)/, "easy", "fx_s_easy"],
];
// Wishes that may be let go of when nothing answers everything (a "light chicken salad" that isn't quite light).
const SOFT = new Set(["fx_light", "fx_healthy", "fx_hearty", "fx_easy", "fx_classic", "fx_festive", "fx_budget", "fx_kids", "fx_warm", "fx_cool", "fx_season", "fx_hangover", "fx_sick", "fx_picnic", "fx_movie", "fx_sunday", "fx_veggy", "fx_lowfat", "fx_lowsalt", "fx_fiber", "fx_prep"]);
// One food stands for its close kin too: "cibule" for red onion and spring onions, "rajčata" for cherry tomatoes.
function kin(f, w) {
  const st = w.length > 6 ? w.slice(0, w.length - 2) : w.slice(0, w.length - 1);
  const ids = new Set([f.id]);
  if (st.length < 4) return ids;
  const hot = f.flags.includes("X");
  for (const g of Object.values(FOODS)) if (g.kind === f.kind && g.flags.includes("X") === hot && norm(g.cs + " " + g.en).split(/[^a-z]+/).some(x => x.startsWith(st))) ids.add(g.id);
  return ids;
}

// What the words ask for, and what Panev understood ("said": [[label key, params]]).
export function parseFind(q) {
  let s = " " + norm(String(q || "").slice(0, 300).replace(/[,;+&]/g, " zz ")).replace(/[^\p{L}\d ]+/gu, " ").replace(/\s+/g, " ").trim() + " ";
  for (const [re, to] of PHRASES) s = s.replace(re, to);
  s = " " + s.trim().split(" ").map(w => WORDS[w] ?? w).filter(Boolean).join(" ") + " ";
  const mapped = s.replace(/ zz /g, " ").trim();
  const P = { meals: new Set(), sweet: new Set(), dishes: [], cuisines: new Set(), wishes: [], methods: [], terms: [], not: [], maxT: 0, maxK: 0, minP: 0, said: [], sort: "" };
  const say = (k, o) => { if (!P.said.some(([a, b]) => a === k && JSON.stringify(b) === JSON.stringify(o))) P.said.push([k, o]); };
  const wish = (fn, k) => { P.wishes.push({ fn, k }); say(k); };
  // Numbers: "do 20 minut", "za dvacet minut", "do půl hodiny", "pod 500 kcal", "aspoň 30 g bílkovin".
  s = s.replace(/ (\p{L}+) (?=min|minut|minuty|minutes)/gu, (m, w) => NUMW[w] ? " " + NUMW[w] + " " : m);
  const time = n => { P.maxT = n; say("fx_minutes", { n }); return " "; };
  s = s.replace(/ (?:do|za|pod|max|maximalne|under|within|in|nejvys|nanejvys|mene nez|less than)? ?(\d{1,3}) ?(?:min|minut|minuty|minutach|mins|minutes) /g, (_, n) => time(+n));
  s = s.replace(/ (?:do|za|within|in|under|max) (?:pul|half an?) (?:hodiny|hodinu|hodky|hour) /g, () => time(30));
  s = s.replace(/ (?:do|za|within|in|under|max) (?:ctvrt|ctvrthodiny|a quarter of an?) ?(?:hodiny|hodinu|hour)? /g, () => time(15));
  s = s.replace(/ (?:do|za|within|in|under|max) (?:hodiny|hodinu|hodku|hour|an hour|jedne hodiny) /g, () => time(60));
  s = s.replace(/ (?:do|za|within|in|under|max) (?:dvou|dve|two|2) (?:hodin|hodiny|hours) /g, () => time(120));
  s = s.replace(/ (?:do|pod|max|maximalne|under|nejvys|mene nez|less than)? ?(\d{2,4}) ?(?:kcal|kalori\w*|cal|calories) /g, (_, n) => { P.maxK = +n; say("fx_kcal", { n: +n }); return " "; });
  s = s.replace(/ (?:aspon|alespon|min|minimalne|nad|over|at least|vic nez|more than)? ?(\d{1,3}) ?(?:g|gramu)? ?(?:bilkovin\w*|protein\w*) /g, (_, n) => { P.minP = +n; say("fx_minp", { n: +n }); return " "; });
  s = s.replace(/ (?:pro|for) (?:\d+|jednoho|jednu|dva|dve|dvou|tri|ctyri|pet|sest|one|two|three|four|six) ?(?:lidi|osob|osoby|osobu|people|persons|deti)? /g, " ");
  // Orderings.
  for (const [re, k, l] of SORTS) { const m = s.match(new RegExp(" (" + re.source.slice(2, -1) + ")\\p{L}*( bilkovin\\p{L}*| kalori\\p{L}*)? ", "u")); if (m) { P.sort = k; say(l); s = s.replace(m[0], " "); } }
  // Phrases of two or more words.
  const PH = [
    [["k pivu", "k vinu", "na party", "na oslavu", "na chlebicky", "na mejdan"], ["snack"], "meal_snack"], [["ke kave", "ke kafi", "ke caji", "k caji", "with coffee", "with tea"], SWEET_M, "fx_coffee"],
    [["k masu", "k rybe", "ke steaku", "jako priloh", "on the side", "k rizku", "ke kureti"], ["side"], "meal_side"], [["na chleba", "na chleb", "na pecivo", "na toast", "na rohlik", "on bread"], ["snack"], "fx_spread"],
    [["k snidani", "na snidani", "for breakfast", "rano"], ["breakfast"], "meal_breakfast"], [["k obedu", "na obed", "for lunch"], ["main", "soup", "salad"], "fx_lunch"],
    [["k veceri", "na veceri", "for dinner", "vecer"], ["main", "soup", "salad"], "fx_dinner"], [["do skoly", "svacina do"], ["snack", "salad", "baking"], "fx_box"],
  ];
  for (const [l, m, k] of PH) for (const x of l) if (s.includes(" " + x + " ")) { s = s.replace(" " + x + " ", " "); m.forEach(y => P.meals.add(y)); say(k); }
  for (const [l, fn, k] of WISHES) for (const x of l.filter(x => x.includes(" "))) if (s.includes(" " + x + " ")) { s = s.replace(" " + x + " ", " "); wish(fn, k); }
  for (const [l, fn, k] of METHODS) for (const x of l.filter(x => x.includes(" "))) if (s.includes(" " + x + " ")) { s = s.replace(" " + x + " ", " "); P.methods.push(fn); say(k); }
  for (const x of ["nemam rad", "nemam rada", "alergie na", "alergicky na", "alergicka na", "free of"]) s = s.split(" " + x + " ").join(" bez ");
  // "bez X", "nechci X", "bez lepku a laktózy", "no nuts or eggs".
  const raw = s.split(" ").filter(Boolean), keep = [];
  const without = w => {
    const x = WITHOUT.find(([l]) => starts(w, l, false));
    if (x) { P.not.push(x[1]); say(x[2]); return true; }
    const g = GROUPS.find(([l]) => starts(w, l, false)), f = g ? null : foodOf(w) || (fixTypo(w) && foodOf(fixTypo(w)));
    const ids = g ? new Set(Object.values(FOODS).filter(g[1]).map(y => y.id)) : f ? kin(f, w) : new Set();
    if (!ids.size) return false;
    P.not.push(r => !r.ings.some(i => i.f && !i.opt && ids.has(i.f))); say("fx_without", { x: f ? f.id : w }); return true;
  };
  for (let i = 0; i < raw.length; i++) {
    if (!NEG.test(raw[i]) || i + 1 >= raw.length) { keep.push(raw[i]); continue; }
    let j = i + 1;
    while (j < raw.length && STOP.has(raw[j]) && !CONJ.has(raw[j])) j++;
    if (j >= raw.length || !without(raw[j])) { keep.push(raw[i]); continue; }
    // "a laktózy", "ani ořechů", "nebo vajec": more of the same, until "s"/"se"/"with" or a word that isn't one.
    // More of the same: "bez lepku a laktózy", "bez lepku laktózy", "nechci houby ani cibuli", "no nuts or eggs".
    // After "a"/"and" only a word in the "bez" form goes on: "bez ryb, vejce" asks for eggs, "bez ryb a vajec" not.
    const en = /^(without|no|not|except)$/.test(raw[i]);
    // A comma only goes on with a word plainly in that form ("bez lepku, laktózy"), not "bez vaření, kuře".
    const more = (c, w) => c === "zz" ? GEN.test(w) || (en && !!WITHOUT.find(([l]) => starts(w, l, false))) : /^(ani|nebo|ci|or|nor)$/.test(c) || en || !/^(bez|krome)$/.test(raw[i]) || isGen(w);
    for (;;) {
      if (j + 2 < raw.length && CONJ.has(raw[j + 1]) && more(raw[j + 1], raw[j + 2]) && without(raw[j + 2])) { j += 2; continue; }
      if (j + 1 < raw.length && /^(bez|krome)$/.test(raw[i]) && GEN.test(raw[j + 1]) && without(raw[j + 1])) { j += 1; continue; }
      break;
    }
    i = j;
  }
  const ws = keep.filter(w => w !== "zz" && w.length > 1 && !STOP.has(w));
  let bake = false;
  for (let i = 0; i < ws.length; i++) {
    let w = ws[i];
    for (let pass = 0; pass < 2; pass++) {
      // A known food is never read as half of another word ("paprika" isn't "paprikáš", "kokos" isn't "kokosky").
      const part = !foodOf(w);
      const m = MEALS.find(([l]) => starts(w, l, part)); if (m) { m[1].forEach(x => P.meals.add(x)); say(m[2]); break; }
      const d = DISHES.find(([l]) => starts(w, l, part)); if (d) { P.dishes.push({ re: d[1], meals: d[2], stem: stem(w) }); say(d[3]); break; }
      const c = CUISINES.find(([l]) => starts(w, l, part)); if (c) { c[1].forEach(x => P.cuisines.add(x)); say(c[2]); break; }
      // "upéct", "péct", "pečení", "bake" are baking, unless the oven is for something savoury (decided below).
      if (/^(upect|upec|pect|peceni|pecem|pecu|napect|bake|baking)/.test(w)) { bake = true; break; }
      const h = WISHES.find(([l]) => starts(w, l, part)); if (h) { wish(h[1], h[2]); break; }
      const me = METHODS.find(([l]) => starts(w, l, part)); if (me) { P.methods.push(me[1]); say(me[2]); break; }
      // Two words that make one food ("kokosové mléko", "red lentils") before one.
      const g = GROUPS.find(([l]) => starts(w, l, part));
      const one = g ? null : foodOf(w);
      let two = !g && i + 1 < ws.length ? matchFood(w + " " + ws[i + 1]) : null;
      if (two && !FOODS[two.id]) two = null;
      const useTwo = !!two && two.id !== one?.id && two.id !== foodOf(ws[i + 1])?.id && !/stock/.test(two.id);
      const f = useTwo ? two : one;
      // Nothing known: a small typo of something known gets a second go.
      if (!f && !g && pass === 0) { const fx = fixTypo(w); if (fx) { w = fx; continue; } }
      if (useTwo) i++;
      const ids = g ? new Set(Object.values(FOODS).filter(g[1]).map(x => x.id)) : f ? (useTwo ? new Set([f.id]) : kin(f, w)) : new Set();
      P.terms.push({ w, ids, group: !!g, stem: useTwo ? "\u0000" : stem(w), savoury: g ? g[2] : !!f && savoury(f) });
      say(f || g ? "fx_food" : "fx_word", { x: f ? f.id : w });
      break;
    }
  }
  const salty = P.terms.some(t => t.savoury) || [...P.meals].some(m => ["main", "soup", "side", "salad"].includes(m)) || P.said.some(([k]) => k === "fx_savory");
  if (bake) { if (salty) { P.methods.push(METHODS[0][1]); say("fx_oven"); } else { SWEET_M.forEach(x => P.sweet.add(x)); P.mustSweet = P.bakeSweet = true; say("fx_baking"); } }
  // A sweet dish name keeps its kind only when nothing savoury is asked for with it ("koláč se špenátem").
  for (const d of P.dishes) if (d.meals && !salty) { d.meals.forEach(x => P.sweet.add(x)); if (d.meals === SWEET_M) P.mustSweet = true; }
  // Every word also counts a little when it's in a dish's name ("svíčková" is Svíčková first).
  P.words = ws.map(stem).filter(x => x.length >= 3);
  // The phrase for whole-name matches, with typos in name words fixed ("gzapacho", "shephred pie").
  P.phrase = mapped.split(" ").map(t => { const fx = t.length >= 5 && fixTypo(t); return fx && NAMEW?.has(fx) ? fx : t; }).join(" ");
  P.salty = salty;
  P.asked = !!(P.meals.size || P.sweet.size || P.dishes.length || P.cuisines.size || P.wishes.length || P.methods.length || P.terms.length || P.not.length || P.maxT || P.maxK || P.minP || P.sort);
  return P;
}

// A stem at the start of a word ("kur" in "kuřecí", not in "kukuřičný").
const inWord = (hay, st) => { const i = hay.indexOf(st); return i === 0 || (i > 0 && (hay.indexOf(" " + st) >= 0 || hay.indexOf("(" + st) >= 0)); };

const NW = new WeakMap();
const nameWords = r => { let x = NW.get(r); if (!x) NW.set(r, (x = new Set(r.nameHay.split(/[^a-z0-9]+/)))); return x; };

// The whole query is a dish's name: its start ("vepřo knedlo zelo"), all its words ("shepherd pie" for
// Shepherd's pie, "buchtičky šodó") or one unusual word of it that isn't a food ("tartiflette").
function isNamed(r, P) {
  const ph = P.phrase, pw = ph.split(" ").filter(Boolean);
  // Loose matches only when no word was read as a kind, cuisine or wish ("polévka" stays soups only).
  const loose = !P.meals.size && !P.cuisines.size && !P.wishes.length && !P.methods.length && !P.not.length;
  if (pw.length >= 2) return (ph.length >= 8 || (ph.length >= 7 && pw.every(w => w.length >= 3))) && (r.nameHay.includes(ph) || (loose && pw.every(w => w.length >= 3 && nameWords(r).has(w))));
  return loose && pw.length === 1 && pw[0].length >= 6 && nameWords(r).has(pw[0]) && !foodOf(pw[0]);
}

// How a recipe answers the words: null when it doesn't, else { s, hits, hit: [food ids it uses] }.
function judge(r, P, o, soft) {
  // Asked for a dish by its name ("vepřo knedlo zelo", "bramborový salát", "keto pizza"): that's an answer,
  // whatever the words parse to, even when the name reads like a kind or a wish. "bez …" still counts.
  const named = isNamed(r, P);
  const kinds = new Set([...P.meals, ...P.sweet]);
  if (!named) {
    if (kinds.size && !kinds.has(r.m)) return null;
    // A sweet kind with no meal asked for alongside it is sweet: no focaccia for "dort".
    if (P.mustSweet && !P.meals.size && !isSweet(r)) return null;
    if (P.cuisines.size && !P.cuisines.has(r.c)) return null;
    if (!P.wishes.every(w => (soft && SOFT.has(w.k)) || w.fn(r, o)) || !P.methods.every(fn => fn(r))) return null;
  }
  if (!P.not.every(fn => fn(r))) return null;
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
    // A food Panev knows counts in a dish's name too ("rajčatová rýže" made with passata); an unknown word
    // anywhere in the recipe. Groups ("kuřecí") never by name: "chicken" isn't "chickpeas".
    } else if (!T.group && !T.ids.size && T.w.length >= 3 && nameWords(r).has(T.w)) { hits++; s += 9; }
    else if (!T.group && ((T.ids.size ? T.stem.length >= 5 && inWord(r.nameHay, T.stem) : T.stem.length >= 4 && inWord(r.hay, T.stem)) || (!T.ids.size && T.stem.length >= 5 && inWord(steps(r), T.stem)))) { hits++; s += T.ids.size ? 7 : 6; }
    else continue;
    if (inWord(r.nameHay, T.stem)) s += 4;
  }
  if (named) hits = P.terms.length;
  if (P.terms.length && !hits) return null;
  // Dish names: a cake asked for is a cake first; a savoury "koláč" must really be one.
  let dish = 0;
  for (const d of P.dishes) if (d.re.test(r.nameHay)) dish++;
  if (P.dishes.length && !dish && !named && (P.salty || P.dishes.every(d => !d.meals))) return null;
  s += dish * 9;
  for (const w of P.words) if (inWord(r.nameHay, w)) s += 3;
  // The whole query is a dish's name, or the start of it ("vepřo knedlo zelo", "kuře na paprice").
  if (named) s += 30;
  for (const d of P.dishes) if (inWord(r.nameHay, d.stem)) s += 12;
  if (P.bakeSweet && r.m === "baking") s += 4;
  // "Večeře" or "oběd" means a main dish first, then soups and salads.
  if (P.meals.size > 1 && P.meals.has("main") && r.m === "main") s += 3;
  if (o.season?.size) s += Math.min(2, r.ings.filter(g => o.season.has(g.f)).length * 0.5);
  return { s, hits, hit };
}
const SORTKEY = { t: r => r.t, kcal: r => r.per.kcal, p: r => -r.per.p, kcalDown: r => -r.per.kcal, cheap: r => (r.tags.includes("budget") ? 0 : 1) * 1000 + r.ings.length, easy: r => r.d * 100 + r.t };

// Recipes for the words, best first. All ingredient words must fit when any recipe manages that;
// otherwise those that use the most of them ("partial"). When nothing answers every wish, the softer
// ones ("lehký", "pro děti") are let go of and that's "partial" too.
// opts: season (food ids in season), cooked (recipe ids cooked), favs (favourite ids), have (food ids at home).
export function findRecipes(list, q, extra = () => 0, opts = {}) {
  const P = parseFind(q);
  if (!P.asked) return { list: [], P, partial: false };
  let partial = false, all = list.map(r => [r, judge(r, P, opts, false)]).filter(([, j]) => j);
  if (!all.length && P.wishes.some(w => SOFT.has(w.k))) { all = list.map(r => [r, judge(r, P, opts, true)]).filter(([, j]) => j); partial = all.length > 0; }
  const full = all.filter(([, j]) => j.hits === P.terms.length);
  const use = full.length ? full : all.filter(([, j]) => j.hits > 0);
  if (!full.length && use.length) partial = true;
  const key = SORTKEY[P.sort];
  use.sort((a, b) => (key ? key(a[0]) - key(b[0]) : 0) || b[1].s - a[1].s || extra(b[0]) - extra(a[0]));
  return { list: use.map(([r, j]) => ({ r, hit: j.hit })), P, partial };
}
