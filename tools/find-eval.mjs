// Hundreds of ways people ask "what can I make with…", each with a check on what must come back.
// Runs in Node in a few seconds: node tools/find-eval.mjs  (add -v to see every query's top results)
import { LIB } from "../js/recipes.js";
import { FOODS } from "../js/foods.js";
import { findRecipes, parseFind } from "../js/find.js";

const V = process.argv.includes("-v");
const ings = r => r.ings.filter(g => g.f && !g.opt).map(g => g.f);
const kind = r => new Set(ings(r).map(f => FOODS[f]?.kind));
const uses = (...ids) => r => ings(r).some(f => ids.some(i => i instanceof RegExp ? i.test(f) : f === i));
const usesKind = (...k) => r => k.some(x => kind(r).has(x));
const noKind = (...k) => r => !k.some(x => kind(r).has(x));
const meal = (...m) => r => m.includes(r.m);
const name = re => r => re.test(r.nameHay);
const and = (...f) => r => f.every(x => x(r));
const or = (...f) => r => f.some(x => x(r));
const not = f => r => !f(r);
const flag = f => r => r.flags.includes(f);
const tag = t => r => r.tags.includes(t);
const cz = c => r => r.c === c;
const MEAT = ["poultry", "beef", "pork", "lamb"];
const sweet = meal("dessert", "baking", "breakfast", "drink", "snack");

// [query, check over every result, min results, check over the top 5 (optional)]
const C = [
  // Ingredients, in every form and spelling.
  ["žampiony", uses("mushrooms", "oyster_mushrooms", "dried_mushrooms", "shiitake"), 8],
  ["houby", flag("H"), 10], ["hříbky", flag("H"), 5], ["houbový", flag("H"), 5], ["s houbami", flag("H"), 5],
  ["jablka", r => true, 6, uses("apple")], ["jablek", r => true, 6, uses("apple")], ["jabka", r => true, 6, uses("apple")], ["jablečný", r => true, 4, uses("apple")], ["jablko", r => true, 6, uses("apple")], ["apples", r => true, 6, uses("apple")],
  ["brambory", r => true, 20, uses(/potato/)], ["zemáky", r => true, 20, uses(/potato/)], ["erteple", r => true, 20, uses(/potato/)], ["bramborový", r => true, 10, uses(/potato/)], ["potatoes", r => true, 20, uses(/potato/)],
  ["kuře", usesKind("poultry"), 20], ["kuřecí", usesKind("poultry"), 20], ["kuřátko", usesKind("poultry"), 10], ["chicken", usesKind("poultry"), 20], ["kuřetem", usesKind("poultry"), 10],
  ["maso", usesKind(...MEAT), 40], ["masové", usesKind(...MEAT), 10], ["s masem", usesKind(...MEAT), 40], ["meat", usesKind(...MEAT), 40],
  ["vepřové", usesKind("pork"), 15], ["vepřák", usesKind("pork"), 10], ["hovězí", usesKind("beef"), 15], ["hovězí maso", usesKind("beef"), 15], ["jehněčí", usesKind("lamb"), 2], 
  ["ryba", usesKind("fish"), 10], ["ryby", usesKind("fish"), 10], ["rybí", usesKind("fish"), 5], ["losos", uses("salmon", "smoked_salmon"), 4], ["tuňák", uses(/tuna/), 2], ["krevety", uses("shrimp"), 4], ["mořské plody", or(usesKind("sea"), flag("C")), 4],
  ["sýr", r => true, 15], ["sýrový", r => true, 8], ["se sýrem", r => true, 15], ["tvaroh", uses("quark"), 5], ["tvarohový", uses("quark"), 5], ["smetana", uses(/cream/), 10],
  ["vejce", uses("egg"), 20], ["vajíčka", uses("egg"), 20], ["vajíčko", uses("egg"), 20], ["eggs", uses("egg"), 20],
  ["rýže", uses(/rice/), 20], ["rýží", uses(/rice/), 20], ["těstoviny", r => true, 15], ["špagety", r => true, 6], ["nudle", r => true, 8],
  ["čočka", uses(/lentil/), 5], ["cizrna", uses(/chickpea/), 5], ["cizrnou", uses(/chickpea/), 5], ["fazole", or(uses(/bean|doubanj/), name(/fazol/)), 4], ["luštěniny", usesKind("legume"), 15],
  ["dýně", uses("pumpkin"), 3], ["dýňový", uses("pumpkin"), 3], ["mrkev", r => true, 20, uses("carrot")], ["mrkvový", r => true, 5, uses("carrot")], ["cuketa", uses("zucchini"), 4], ["lilek", uses("eggplant"), 3], ["špenát", uses("spinach"), 6], ["brokolice", uses("broccoli"), 5], ["květák", uses("cauliflower"), 2], ["karfiol", uses("cauliflower"), 2], ["zelí", uses(/cabbage|sauerkraut/), 5], ["rajčata", or(uses(/tomato|passata/), name(/rajc|tomat/)), 20], ["paradajky", or(uses(/tomato|passata/), name(/rajc|tomat/)), 20], ["paprika", or(uses(/bell_pepper|pepper/), name(/papri|pepper/)), 10, uses(/bell_pepper/)], ["okurka", uses("cucumber"), 5], ["avokádo", uses("avocado"), 4], ["cibule", uses(/onion/), 30], ["česnek", uses("garlic"), 30],
  ["jahody", uses("strawberries"), 4], ["jahodový", r => true, 4, uses("strawberries")], ["banán", uses("banana"), 5], ["banánový", uses("banana"), 3], ["borůvky", uses("blueberries"), 2], ["maliny", uses("raspberries"), 2], ["švestky", uses("plums"), 1], ["hrušky", uses("pear"), 1], ["citron", uses("lemon"), 15], ["mango", uses("mango"), 3], ["ovoce", usesKind("fruit"), 30],
  ["čokoláda", uses(/chocolate|cocoa/), 8], ["čokoládový", uses(/chocolate|cocoa/), 6], ["čokoška", uses(/chocolate|cocoa/), 6], ["kakao", or(uses(/cocoa|chocolate/), meal("drink")), 3], ["med", uses("honey"), 8], ["mák", uses("poppy"), 1], ["ořechy", or(usesKind("nut"), flag("N"), flag("P")), 10], ["kokos", uses(/coconut/), 5], ["kokosové mléko", uses("coconut_milk"), 6], ["skořice", uses("cinnamon"), 8], ["vanilka", or(uses(/vanilla/), name(/vanil/)), 6],
  ["slanina", uses("bacon"), 8], ["šunka", uses("ham"), 4], ["klobása", uses(/sausage|chorizo/), 3], ["párky", uses("frankfurters"), 1], ["mleté maso", uses(/mince/), 6], ["mletého masa", uses(/mince/), 6], ["tofu", uses("tofu"), 4], ["kuskus", uses("couscous"), 1], ["quinoa", uses("quinoa"), 1], ["ovesné vločky", uses("oats"), 3], ["vločky", uses("oats"), 3], ["kafe", or(uses("coffee"), name(/kav|coffee|tiramis/)), 2],
  // Two at once, and a sentence.
  ["kuře a rýže", and(usesKind("poultry"), uses(/rice/)), 4], ["zbylo mi kuře a rýže", and(usesKind("poultry"), uses(/rice/)), 4], ["mám doma vajíčka a sýr", uses("egg"), 5], ["brambory s mrkví", and(uses(/potato/), uses("carrot")), 4], ["těstoviny se sýrem", r => true, 5],
  ["co uvařit z mletého masa", uses(/mince/), 5], ["něco z brokolice", uses("broccoli"), 4], ["chtěl bych něco s lososem", uses("salmon", "smoked_salmon"), 3], ["dnes mám chuť na houby", flag("H"), 5], ["v lednici mám špenát a vejce", and(uses("spinach"), uses("egg")), 1],
  // Kinds of dish.
  ["moučník", meal("dessert", "baking"), 30], ["mouční", meal("dessert", "baking"), 30], ["moucnik", meal("dessert", "baking"), 30], ["dezert", meal("dessert", "baking"), 30], ["zákusek", meal("dessert", "baking"), 30], ["sladkosti", meal("dessert", "baking"), 30], ["dessert", meal("dessert", "baking"), 30],
  ["polévka", meal("soup"), 30], ["polívka", meal("soup"), 30], ["polévky", meal("soup"), 30], ["soup", meal("soup"), 30], ["vývar", meal("soup"), 3], ["salát", meal("salad"), 15], ["snídaně", meal("breakfast"), 20], ["k snídani", meal("breakfast"), 20], ["na snídani", meal("breakfast"), 20], ["večeře", meal("main", "soup", "salad"), 50], ["k večeři", meal("main", "soup", "salad"), 50], ["oběd", meal("main", "soup", "salad"), 50], ["příloha", meal("side"), 15], ["svačina", meal("snack"), 15], ["pomazánka", meal("snack"), 3], ["pití", meal("drink"), 15], ["smoothie", meal("drink"), 3], ["koktejl", meal("drink"), 3],
  ["dort", meal("dessert", "baking"), 5, name(/dort|cake|brownie|cheesecake|bab|sachr|medovnik|pavlov/)], ["dorty", meal("dessert", "baking"), 5], ["koláč", meal("dessert", "baking"), 5, name(/kolac|pie|tart|crumble|zavin|frgal|strud/)], ["koláče", meal("dessert", "baking"), 5], ["buchty", meal("dessert", "baking"), 2], ["sušenky", meal("dessert", "baking"), 3], ["cukroví", meal("dessert", "baking"), 3], ["palačinky", name(/palacin|livan|crep|pancake|toast|vafl/), 4], ["lívance", name(/palacin|livan|crep|pancake|toast|vafl/), 4],
  ["kaše", name(/kase|porridge|oat|granol|chia|musli/), 3], ["knedlíky", name(/knedl|dumpling|gyoz|pierog|halusk|nok|gnocch|wonton|tastick/), 4], ["pizza", name(/pizz|focacc|plack|langos|flatbread|pita|naan/), 2], ["burger", name(/burger|sendvic|sandwich|toast|baget|chlebic|wrap|banh/), 2], ["tacos", name(/taco|burrito|quesadill|tortill|nacho|enchilad|fajit/), 2], ["rizoto", name(/rizot|risott|pilaf|paell|biryan|arroz|jambalaya/), 3], ["kari", name(/kari|curry|dal|masala|korma|tikka|rendang|massaman/), 5], ["guláš", name(/gulas|goulash|gulyas|perkelt|paprikas|stroganov|ragu|stew|chili|bourguign|na vine/), 4], ["řízek", name(/rizek|schnitzel|smaz|cordon|kiev|milanes|katsu|parizsk/), 2], ["karbanátky", name(/karban|meatball|kofta|kofte|kotlet|polpett|cevap|sekan|kebab|keft|fasirk/), 3], ["chleba", meal("baking"), 3], ["svíčková", r => true, 1, [name(/svickov/), 1]], ["carbonara", r => true, 1, [name(/carbonara/), 1]], ["lasagne", r => true, 1, [name(/lasagn/), 1]], ["řízek", r => true, 2, [name(/rizek|schnitzel/), 1]],
  // Context.
  ["koláč se špenátem", and(uses("spinach"), not(meal("dessert"))), 1], ["slaný koláč", not(meal("dessert")), 1], ["upéct", meal("dessert", "baking"), 10], ["něco upéct", meal("dessert", "baking"), 10], ["upéct kuře", usesKind("poultry"), 4], ["péct maso", usesKind(...MEAT), 4],
  ["sladká snídaně", meal("breakfast"), 5], ["slaná snídaně", meal("breakfast"), 5], ["něco sladkého", sweet, 20], ["něco slaného", not(meal("dessert", "drink")), 20], ["sladké s tvarohem", uses("quark"), 3], ["jablečný dort", meal("dessert", "baking"), 3, uses("apple")], ["čokoládový dort", meal("dessert", "baking"), 3, uses(/chocolate|cocoa/)], ["mrkvový dort", meal("dessert", "baking"), 1, uses("carrot")],
  ["vegan dort", and(r => r.fits.vegan, meal("dessert", "baking")), 2], ["dort bez lepku", and(not(flag("G")), meal("dessert", "baking")), 2], ["dezert bez lepku a bez laktózy", and(not(flag("G")), not(flag("M"))), 3], ["polévka bez masa", and(meal("soup"), r => r.fits.veg), 10],
  // Wishes and numbers.
  ["rychlé", r => r.t <= 30, 50], ["něco rychlého", r => r.t <= 30, 50], ["rychlovka", r => r.t <= 30, 30], ["na rychlo", r => r.t <= 30, 30], ["do 20 minut", r => r.t <= 20, 20], ["za 15 minut", r => r.t <= 15, 10], ["do půl hodiny", r => r.t <= 30, 30], ["do hodiny", r => r.t <= 60, 50], ["max 30 min", r => r.t <= 30, 30],
  ["pod 400 kcal", r => r.per.kcal <= 400, 30], ["do 500 kalorií", r => r.per.kcal <= 500, 30], ["aspoň 30 g bílkovin", r => r.per.p >= 30, 10], ["hodně bílkovin", or(tag("hp"), r => r.per.p >= 30), 30], ["proteinové", or(tag("hp"), r => r.per.p >= 30), 30], ["lehké", or(tag("light"), r => r.per.kcal <= 450), 30], ["dietní", or(tag("light"), r => r.per.kcal <= 450), 30], ["sytné", r => r.per.kcal >= 550 || r.tags.includes("hp"), 30],
  ["vegan", r => r.fits.vegan, 30], ["veganské", r => r.fits.vegan, 30], ["vegetariánské", r => r.fits.veg, 50], ["bez masa", r => r.fits.veg, 50], ["bezmasé", r => r.fits.veg, 50], ["bez lepku", not(flag("G")), 50], ["bezlepkové", not(flag("G")), 50], ["bez laktózy", not(flag("M")), 50], ["bez mléka", not(flag("M")), 50], ["bez vajec", not(flag("E")), 50], ["bez ořechů", and(not(flag("N")), not(flag("P"))), 50], ["bez cibule", not(uses(/onion|shallot/)), 50], ["bez smetany", not(uses(/^cream$|cooking_cream|sour_cream|whipping/)), 50], ["nechci maso", r => r.fits.veg, 30], ["žádné maso", r => r.fits.veg, 30],
  ["levné", tag("budget"), 30], ["pro děti", tag("kids"), 30], ["pro studenty", tag("budget"), 30], ["na Vánoce", tag("festive"), 20], ["vánoční", tag("festive"), 20], ["na návštěvu", tag("festive"), 20], ["pálivé", flag("X"), 20], ["ostré", flag("X"), 20], ["nepálivé", not(flag("X")), 50],
  ["v jednom hrnci", tag("onepot"), 20], ["bez vaření", tag("nocook"), 20], ["do krabičky", tag("mealprep"), 10], ["na víc dní", tag("mealprep"), 10], ["klasika", tag("classic"), 50],
  ["v troubě", or(tag("oven"), r => true), 20], ["na grilu", r => true, 5], ["smažené", r => true, 10], ["bez trouby", not(tag("oven")), 50],
  // Cuisines.
  ["italské", cz("it"), 20], ["italská kuchyně", cz("it"), 20], ["česká jídla", cz("cz"), 40], ["něco českého", cz("cz"), 40], ["domácí", cz("cz"), 40], ["asijské", r => ["th", "jp", "cn", "kr", "vn", "in"].includes(r.c), 30], ["mexické", cz("mx"), 10], ["indické", cz("in"), 10], ["thajské", cz("th"), 8], ["japonské", cz("jp"), 8], ["čínské", cz("cn"), 8], ["řecké", cz("gr"), 8], ["francouzské", cz("fr"), 10], ["španělské", cz("es"), 8], ["maďarské", cz("hu"), 3], ["americké", cz("us"), 10], ["turecké", cz("me"), 10], ["středomořské", r => ["it", "gr", "es", "me", "fr"].includes(r.c), 30],
  // Several things at once.
  ["rychlá večeře bez masa", and(r => r.t <= 30, r => r.fits.veg, meal("main", "soup", "salad")), 10], ["italské těstoviny do 20 minut", and(cz("it"), r => r.t <= 20), 2], ["lehký salát s kuřetem", and(meal("salad"), usesKind("poultry")), 1], ["levná polévka", and(meal("soup"), tag("budget")), 10], ["vegan kari", and(r => r.fits.vegan), 1], ["česká polévka", and(meal("soup"), cz("cz")), 8], ["pálivé kuře", and(usesKind("poultry"), flag("X")), 3], ["sladká snídaně bez lepku do 15 minut", and(meal("breakfast"), not(flag("G")), r => r.t <= 15), 1], ["něco k pivu", meal("snack"), 10], ["ke kávě", meal("dessert", "baking"), 10], ["příloha k masu", meal("side"), 10], ["na chleba", meal("snack"), 3],
  // English.
  ["quick dinner", and(r => r.t <= 30, meal("main", "soup", "salad")), 20], ["chicken curry", usesKind("poultry"), 2], ["apple cake", meal("dessert", "baking"), 3], ["vegan soup", and(meal("soup"), r => r.fits.vegan), 5], ["no meat", r => r.fits.veg, 30], ["without gluten", not(flag("G")), 30], ["something sweet", sweet, 20], ["under 30 minutes", r => r.t <= 30, 30], ["breakfast with eggs", and(meal("breakfast"), uses("egg")), 5],
  // Typos.
  ["brokolyce", uses("broccoli"), 4], ["polefka", meal("soup"), 20], ["spagetty", r => true, 4], ["cokoladovi dort", meal("dessert", "baking"), 3], ["kureci prsa", usesKind("poultry"), 5], ["zampiony", flag("H"), 5], ["moucnyk", meal("dessert", "baking"), 20], ["palacinkx", name(/palacin|livan|crep|pancake|toast|vafl/), 3], ["vegeteriánské", r => r.fits.veg, 30], ["italksé", cz("it"), 10], ["jahodovy", r => true, 3, uses("strawberries")],
  // Saying no, in many ways and several at once.
  ["bez lepku a laktózy", and(not(flag("G")), not(flag("M"))), 30], ["bez lepku, laktózy a vajec", and(not(flag("G")), not(flag("M")), not(flag("E"))), 15], ["bez masa a bez ryb", and(r => r.fits.veg), 30], ["nechci houby ani cibuli", and(not(flag("H")), not(uses(/onion/))), 30], ["nemám rád koriandr", not(flag("K")), 50], ["alergie na ořechy", and(not(flag("N")), not(flag("P"))), 50], ["žádné mléko", not(flag("M")), 50], ["kromě vepřového", noKind("pork"), 50], ["no nuts or eggs", and(not(flag("N")), not(flag("P")), not(flag("E"))), 30], ["dort bez vajec", and(not(flag("E")), meal("dessert", "baking")), 2], ["polévka bez masa a s houbami", and(meal("soup"), r => r.fits.veg, flag("H")), 2], ["těstoviny bez masa", r => r.fits.veg, 5], ["kuře bez smetany", and(usesKind("poultry"), not(uses(/^cream$|cooking_cream|sour_cream|whipping/))), 10],
  // Numbers in words, and limits.
  ["za dvacet minut", r => r.t <= 20, 20], ["do deseti minut", r => r.t <= 10, 2], ["do čtvrt hodiny", r => r.t <= 15, 10], ["za půl hodiny", r => r.t <= 30, 30], ["do dvou hodin", r => r.t <= 120, 100], ["méně než 300 kcal", r => r.per.kcal <= 300, 10], ["víc než 40 g bílkovin", r => r.per.p >= 40, 3], ["polévka do 30 minut pod 300 kcal", and(meal("soup"), r => r.t <= 30, r => r.per.kcal <= 300), 3], ["pro 4 lidi", r => true, 0],
  // Orderings.
  ["nejrychlejší večeře", meal("main", "soup", "salad"), 20, [(r) => r.t <= 15, 3]], ["nejlehčí dezert", meal("dessert", "baking"), 10, [(r) => r.per.kcal <= 250, 3]], ["nejvíc bílkovin", r => true, 20, [(r) => r.per.p >= 45, 3]], ["nejsytnější polévka", meal("soup"), 10, [(r) => r.per.kcal >= 500, 2]],
  // Situations.
  ["po tréninku", or(tag("hp"), r => r.per.p >= 28), 20], ["na hubnutí", or(tag("light"), r => r.per.kcal <= 450), 30], ["na kocovinu", meal("soup", "main"), 10], ["když jsem nemocný", meal("soup", "drink"), 10], ["na nachlazení", meal("soup", "drink"), 10], ["na piknik", r => true, 15], ["na výlet", r => true, 15], ["k filmu", meal("snack", "dessert"), 10], ["nedělní oběd", meal("main"), 10], ["romantická večeře", meal("main", "soup", "salad"), 5], ["málo práce", r => r.d <= 1, 20], ["hodně zeleniny", r => r.fvp >= 0.5 || r.vegp >= 0.5, 20], ["málo tuku", r => r.per.f <= 15, 20], ["málo cukru", r => r.per.sug <= 8, 30], ["něco na zahřátí", meal("soup", "main"), 30], ["na léto", r => true, 20], ["grilovačka", r => true, 3], ["na party", meal("snack"), 10], ["brunch", meal("breakfast"), 20], ["do školy", meal("snack", "salad", "baking"), 10],
  // Context, harder.
  ["slaný koláč", not(meal("dessert")), 1], ["slaná snídaně bez vajec", and(meal("breakfast"), not(flag("E"))), 2], ["sladké bez cukru", r => r.per.sug <= 8, 1], ["dort k narozeninám", meal("dessert", "baking"), 3], ["moučník z jablek a skořice", and(meal("dessert", "baking"), uses("apple")), 2], ["česká klasika k obědu", and(cz("cz"), tag("classic"), meal("main", "soup", "salad")), 15], ["něco italského s houbami", and(cz("it"), flag("H")), 1], ["indické bez masa", and(cz("in"), r => r.fits.veg), 4], ["asijská polévka s nudlemi", and(meal("soup"), r => ["th", "jp", "cn", "kr", "vn", "in"].includes(r.c)), 2], ["pečené kuře s bramborami", and(usesKind("poultry"), uses(/potato/)), 1], ["smažený sýr", r => true, 1, [name(/smaz/), 1]], ["vepřo knedlo zelo", r => true, 1, [name(/vepro knedlo/), 1]], ["kuře na paprice", r => true, 1, [name(/kure na paprice/), 1]], ["mrkvový salát", or(meal("salad"), name(/mrkvovy salat/)), 1, [uses("carrot"), 1]], ["bramborová polévka", meal("soup"), 1, [uses(/potato/), 1]], ["rybí polévka", and(meal("soup"), usesKind("fish")), 1], ["houbová omáčka", flag("H"), 1], ["jablečný štrúdl", meal("dessert", "baking"), 1, [name(/zavin|strud/), 1]],
  // English, harder.
  ["something quick without meat", and(r => r.t <= 30, r => r.fits.veg), 20], ["healthy breakfast", meal("breakfast"), 5], ["chocolate dessert", and(meal("dessert", "baking"), uses(/chocolate|cocoa/)), 5], ["spicy noodles", flag("X"), 2], ["fish for dinner", and(usesKind("fish"), meal("main", "soup", "salad")), 5], ["gluten free cake", and(not(flag("G")), meal("dessert", "baking")), 1], ["fastest lunch", meal("main", "soup", "salad"), 10, [(r) => r.t <= 15, 3]],
  // Synonyms, slang and English, with typos.
  ["eggplant", uses("eggplant"), 8], ["aubergine", uses("eggplant"), 8], ["courgette", uses("zucchini"), 6], ["cukína", uses("zucchini"), 6], ["garbanzo", uses(/chickpea/), 5], ["arugula", uses("rocket"), 3],
  ["prawns", usesKind("sea"), 8], ["shrimps", usesKind("sea"), 8], ["cilantro", uses("coriander"), 10], ["scallions", uses("spring_onion"), 10], ["capsicum", uses("bell_pepper"), 10], ["beets", uses("beetroot"), 3],
  ["ground beef", uses(/beef_mince|mixed_mince/), 5], ["mleté maso", uses(/mince/), 10], ["sladké brambory", uses("sweet_potato"), 4], ["sweet potatoes", uses("sweet_potato"), 4], ["kyselé zelí", uses("sauerkraut"), 5],
  ["turkey", uses("turkey_breast"), 2], ["krocan", uses("turkey_breast"), 2], ["duck", uses("duck"), 2], ["kachna", uses("duck"), 2], ["jehněčí", usesKind("lamb"), 5], ["pstruh", uses("trout"), 2], ["slávky", uses("mussels"), 2],
  ["chiken", usesKind("poultry"), 30], ["chickn", usesKind("poultry"), 30], ["brocoli", uses("broccoli"), 5], ["mushroms", flag("H"), 10], ["cheeze", r => true, 30], ["choclate", or(uses(/chocolate|cocoa/), name(/cokol|chocol/)), 10],
  ["cinamon", uses("cinnamon"), 20], ["vanila", or(uses(/vanilla/), name(/vanil/)), 6], ["stawberry", or(uses("strawberries"), name(/jahod|strawb/)), 4], ["bluberries", uses("blueberries"), 3], ["potatos", or(uses(/potato/), name(/bram|potat/)), 30],
  ["soop", meal("soup"), 30], ["sallad", meal("salad"), 30], ["deserts", meal("dessert", "baking"), 30], ["breakfest", meal("breakfast"), 30], ["pankakes", name(/palacin|livan|crep|pancake|toast|vafl|dorayaki|hotteok|dan bing|plack|bing/), 5], ["omlette", r => true, 5, [name(/omelet|vejce|vajec|shakshuk|frittat|menemen|tamago|huevos/), 3]],
  ["vegeterian", r => r.fits.veg, 100], ["vegitarian", r => r.fits.veg, 100], ["glutenfree", not(flag("G")), 100], ["dairyfree", not(flag("M")), 100],
  ["hamburger", name(/burger/), 2, [name(/burger/), 2]], ["cupcake", meal("dessert", "baking"), 3], ["muffin", meal("dessert", "baking", "breakfast"), 2], ["sushi", name(/sushi|onigiri|poke|gimbap/), 2], ["kebab", name(/kebab|gyros|doner|shawarm|souvlak|adana|kofta/), 3], ["gyros", name(/kebab|gyros|doner|shawarm|souvlak|adana|kofta/), 3],
  ["čaj", meal("drink"), 5], ["tea", meal("drink"), 5], ["iced tea", meal("drink"), 2], ["limča", meal("drink"), 5], ["hranolky", name(/hranol|fries|frites|chips/), 3], ["fries", name(/hranol|fries|frites|chips/), 3], ["spring rolls", name(/zavit|cuon|cha gio|gimbap|rolk/), 2],
  ["hot chocolate", meal("drink"), 1, [name(/cokol|ciocc|chocol/), 2]], ["dal", r => true, 3, [uses(/lentil/), 3]], ["naan", name(/naan/), 1], ["pho", name(/pho|nudl|ramen|bun|laksa|polev|soup|vyvar/), 1], ["lentil soup", and(meal("soup"), uses(/lentil/)), 3],
  ["pork chops", usesKind("pork"), 1], ["nuggets", r => true, 3], ["squid", usesKind("sea"), 3], ["tempeh", uses("tofu"), 5], ["hot", flag("X"), 30], ["něco ostrého", flag("X"), 30], ["pikantní kuře", and(flag("X"), usesKind("poultry")), 5],
  ["zemáky", or(uses(/potato/), name(/bram|potat/)), 30], ["erteple", or(uses(/potato/), name(/bram|potat/)), 30], ["kuřátko", usesKind("poultry"), 20], ["vajca", or(uses(/egg/), name(/vejc|vajec|egg/)), 50], ["karfiol", uses("cauliflower"), 5], ["baklažán", uses("eggplant"), 8],
  ["šlehačka", r => true, 10], ["smetanka", r => true, 10], ["polívka", meal("soup"), 30], ["vývárek", meal("soup"), 30], ["gulášek", name(/gulas|goulash|gulyas|perkelt|paprikas|stroganov|ragu|stew|chili|bourguign|na vine/), 5],
  ["řízeček", name(/rizek|rizk|schnitzel|katsu|kyjev|smazen|obalovan|rantott|parmigiana|milanese/), 3], ["smažák", r => true, 1, [name(/smazeny syr/), 1]], ["knedla", r => true, 5], ["chlebíčky", r => true, 1, [name(/chlebic/), 2]],
  ["něco dobrého na zub", r => true, 0], ["mnam mnam", r => true, 0],
  // Wave 5: second recipe round, by name, odd spellings and descriptions.
  ["katsu don", r => true, 1, [name(/katsudon/), 1]], ["katsudon", r => true, 1, [name(/katsudon/), 1]], ["tokbokki", name(/tteokbokki/), 1], ["topokki", name(/tteokbokki/), 1], ["laskonky", name(/laskonk/), 1], ["vetrnik", name(/vetrnik/), 1],
  ["chimney cake", name(/kurtos/), 1], ["trdlo", name(/kurtos/), 1], ["chipsy", name(/chips|hranol|fries/), 3], ["kale chips", name(/kaderav|kale/), 1], ["zapékané zelí", uses(/cabbage|sauerkraut/), 1], ["bun cha", r => true, 1, [name(/bun cha/), 1]],
  ["com tam", r => true, 1, [name(/com tam/), 1]], ["vánoční kapr", uses("carp"), 2], ["rumové kuličky", r => true, 1, [name(/rumove kulicky/), 1]], ["kešu kuře", and(uses("cashews"), usesKind("poultry")), 1], ["tažín", name(/tagin|tazin/), 1],
  ["hlíva", uses("oyster_mushrooms"), 2], ["višňová polévka", meal("soup"), 1], ["kachna kari", uses("duck"), 1], ["fish cakes", r => true, 1, [name(/tod man/), 1]], ["mug cake", r => true, 1, [name(/mug cake|hrnk/), 1]],
  ["švestkové knedlíky", uses("plums"), 1, [name(/svestk/), 1]], ["makový koláč", uses("poppy"), 2], ["korejská žebra", cz("kr"), 1], ["bramborový salát", r => true, 1, [name(/bramborovy salat/), 1]], ["smoothie bowl", r => true, 1, [name(/smoothie bowl/), 1]], ["quiche lorraine", r => true, 1, [name(/quiche/), 1]], ["keto pizza", r => true, 1, [name(/keto pizza/), 1]],
  ["gzapacho", name(/gazpacho/), 1], ["mxnestrone", name(/minestrone/), 1], ["kuajda", meal("soup"), 1, [name(/kulajda/), 2]], ["vepor knedlo", r => true, 1, [name(/vepro knedlo/), 1]], ["kulajda bez hub", not(flag("H")), 0], ["knedlíčky čínské", cz("cn"), 1], ["samgyetang", name(/samgyetang/), 1], ["polenta", uses("cornmeal"), 2],
];
// Trying to break it: garbage, huge input, odd characters. Nothing may throw, and each query must be fast.
const BREAK = ["", " ", "   ,,, ;;; ", "🍕🍔🌮", "∑∂ƒ©˙∆˚¬", "a".repeat(5000), "bez ".repeat(200), "kuře ".repeat(300), "<script>alert(1)</script>", "${7*7}", "{{constructor}}", "__proto__", "constructor", "toString",
  "(.*)+$", "[a-z]{1,100000}", "\\\\\\", "\u0000\u0001\u0002", "\u202e kuře", "ｋｕřｅ", "KUŘE!!!", "kuře???", "kuře...kuře", "1e9 kcal", "-5 minut", "999999 minut", "0 kcal", "do 0 minut", "bez bez bez", "nechci nechci", "ne", "a a a", "s", "se", "with",
  "bez", "nechci", "alergie na", "pro", "do", "za", "pod", "nejrychlejší nejlehčí nejvíc bílkovin", "nejrychlejší", "Ǩůřé", "κοτόπουλο", "курица", "鶏肉", "دجاج", "kuře".split("").reverse().join(""), "1234567890", "kuře123", "123kuře", "kuře-rýže", "kuře/rýže", "kuře|rýže", "kuře\trýže\nhouby"];
let bt = 0, bmax = 0, bfail = 0;
for (const q of BREAK) {
  const t = Date.now();
  try { const o = findRecipes(LIB, q, () => 0, { cooked: new Set(), favs: new Set(), have: new Set() }); if (!Array.isArray(o.list)) throw new Error("no list"); } catch (e) { bfail++; console.log("✗ break:", JSON.stringify(q).slice(0, 40), e.message); }
  const d = Date.now() - t; bt += d; bmax = Math.max(bmax, d);
}
const BRK = [bfail, bmax];
// With what's at home, what's been cooked and favourites.
const HOME = [
  ["co mám doma", { have: new Set(["egg", "butter", "milk", "flour", "sugar", "salt", "pepper", "oil", "onion", "potato"]) }, r => r.ings.filter(g => g.f && !g.opt && !["spice", "basic", "water", "oil"].includes(FOODS[g.f]?.kind)).every(g => ["egg", "butter", "milk", "flour", "sugar", "salt", "pepper", "oil", "onion", "potato"].includes(g.f)), 1],
  ["něco nového", { cooked: new Set(LIB.slice(0, 400).map(r => r.id)) }, r => LIB.indexOf(r) >= 400, 20],
  ["oblíbené polévky", { favs: new Set(["kulajda", "cesnecka", "svickova"]) }, r => ["kulajda", "cesnecka"].includes(r.id), 2],
];
// Queries that must find nothing and not break.
const EMPTY = ["xyzzy", "asdfghjkl", "<img src=x onerror=alert(1)>", "';--", "qqqq wwww", "🍕🍕", "a".repeat(400)];

let fail = 0, n = 0;
for (const [q, all, min, top] of C) {
  n++;
  const o = findRecipes(LIB, q, () => 0);
  const L = o.list.map(x => x.r);
  const bad = L.filter(r => !all(r));
  const [tp, tk] = Array.isArray(top) ? top : [top, 5];
  const tbad = tp ? L.slice(0, tk).filter(r => !tp(r)) : [];
  const okk = L.length >= min && !bad.length && !tbad.length;
  if (!okk) fail++;
  if (!okk || V) console.log(`${okk ? "✓" : "✗"} ${q}: ${L.length}${L.length < min ? " (want ≥" + min + ")" : ""}${bad.length ? " wrong: " + bad.slice(0, 4).map(r => r.id).join(", ") : ""}${tbad.length ? " top wrong: " + tbad.map(r => r.id).join(", ") : ""}  [${o.P.said.map(([k, p]) => k + (p ? ":" + (p.x ?? p.n) : "")).join(" ")}]${V ? "\n    " + L.slice(0, 5).map(r => r.id).join(", ") : ""}`);
}
for (const q of EMPTY) { n++; const o = findRecipes(LIB, q); if (o.list.length) { fail++; console.log(`✗ “${q.slice(0, 30)}” should find nothing, found ${o.list.length}`); } }
for (const [q, o, all, min] of HOME) {
  n++;
  const L = findRecipes(LIB, q, () => 0, o).list.map(x => x.r);
  const bad = L.filter(r => !all(r));
  if (L.length < min || bad.length) { fail++; console.log(`✗ ${q}: ${L.length}${bad.length ? " wrong: " + bad.slice(0, 4).map(r => r.id).join(", ") : ""}`); } else if (V) console.log(`✓ ${q}: ${L.length}`);
}
// Thousands of random combinations: each piece is a hard rule every answer must keep.
const PIECES = {
  food: [["kuře", usesKind("poultry")], ["kuřecí", usesKind("poultry")], ["hovězí", usesKind("beef")], ["vepřové", usesKind("pork")], ["ryba", usesKind("fish")], ["vejce", uses("egg")], ["brambory", r => true], ["rýže", r => true], ["houby", flag("H")], ["sýr", r => true], ["čočka", r => true], ["cizrna", r => true], ["jablka", r => true], ["čokoláda", r => true], ["tvaroh", r => true], ["špenát", r => true], ["rajčata", r => true], ["těstoviny", r => true], ["mrkev", r => true], ["tofu", r => true]],
  meal: [["polévka", meal("soup")], ["salát", meal("salad")], ["snídaně", meal("breakfast")], ["večeře", meal("main", "soup", "salad")], ["moučník", meal("dessert", "baking")], ["svačina", meal("snack")], ["příloha", meal("side")], ["pití", meal("drink")]],
  cuisine: [["italské", cz("it")], ["české", cz("cz")], ["asijské", r => ["th", "jp", "cn", "kr", "vn", "in"].includes(r.c)], ["mexické", cz("mx")], ["indické", cz("in")], ["francouzské", cz("fr")]],
  not: [["bez lepku", not(flag("G"))], ["bez laktózy", not(flag("M"))], ["bez vajec", not(flag("E"))], ["bez masa", r => r.fits.veg], ["bez ořechů", and(not(flag("N")), not(flag("P")))], ["bez hub", not(flag("H"))], ["bez ryb", and(not(flag("F")), not(flag("C")))], ["nechci cibuli", not(uses(/onion|shallot/))], ["bez alkoholu", not(flag("A"))], ["vegan", r => r.fits.vegan], ["bez vepřového", noKind("pork")]],
  num: [["do 15 minut", r => r.t <= 15], ["do 30 minut", r => r.t <= 30], ["za hodinu", r => r.t <= 60], ["pod 400 kcal", r => r.per.kcal <= 400], ["pod 600 kcal", r => r.per.kcal <= 600], ["aspoň 25 g bílkovin", r => r.per.p >= 25]],
  wish: [["rychlé", r => r.t <= 30], ["pálivé", flag("X")], ["nepálivé", not(flag("X"))], ["v jednom hrnci", tag("onepot")], ["bez vaření", tag("nocook")], ["v troubě", r => true], ["sladké", r => true], ["levné", r => true], ["lehké", r => true], ["pro děti", r => true]],
};
// Rules that may be let go of when nothing answers everything ("partial"), so they aren't checked then.
const SOFTQ = new Set(["levné", "lehké", "pro děti", "sladké"]);
let seed = 7; const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
let combos = 0, cfail = 0, empty = 0, partials = 0; const shown = [];
const t0 = Date.now();
for (let i = 0; i < 4000; i++) {
  const parts = [];
  for (const k of Object.keys(PIECES)) if (rnd(100) < (k === "food" ? 70 : k === "meal" ? 50 : 30)) parts.push(PIECES[k][rnd(PIECES[k].length)]);
  if (rnd(100) < 25) parts.push(PIECES.food[rnd(PIECES.food.length)]);
  if (rnd(100) < 20) parts.push(PIECES.not[rnd(PIECES.not.length)]);
  if (!parts.length) continue;
  // Shuffled, in random case, sometimes without accents.
  for (let a = parts.length - 1; a > 0; a--) { const b = rnd(a + 1); [parts[a], parts[b]] = [parts[b], parts[a]]; }
  let q = parts.map(p => p[0]).join(rnd(3) ? " " : ", ");
  if (rnd(4) === 0) q = q.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (rnd(5) === 0) q = q.toUpperCase();
  combos++;
  const o = findRecipes(LIB, q, () => 0);
  if (!o.list.length) { empty++; continue; }
  if (o.partial) partials++;
  // Hard rules always hold; a food word only when everything was found.
  const rules = parts.filter(p => !(o.partial && (SOFTQ.has(p[0]) || PIECES.food.includes(p))));
  const bad = o.list.map(x => x.r).filter(r => !rules.every(p => p[1](r)));
  if (bad.length) { cfail++; if (shown.length < 15) shown.push(`✗ “${q}”: ${bad.slice(0, 3).map(r => r.id + " (" + rules.filter(p => !p[1](r)).map(p => p[0]).join(", ") + ")").join("; ")}`); }
}
shown.forEach(x => console.log(x));
console.log(`${combos} random combinations in ${Date.now() - t0} ms: ${combos - empty} with answers (${partials} partial), ${empty} with none, ${cfail} broke a rule`);
n++; if (cfail) fail++;
n++; if (BRK[0] || BRK[1] > 300) { fail++; console.log(`✗ break: ${BRK[0]} threw, slowest ${BRK[1]} ms`); } else console.log(`${BREAK.length} attempts to break it: none threw, slowest ${BRK[1]} ms`);
// Every recipe by the first two words of its name, in both languages, as written and with one typo
// (a letter dropped, two swapped or one wrong): the recipe must be in the first ten.
{
  const nrm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  let seed = 7; const rnd = k => (seed = (seed * 1103515245 + 12345) % 2147483648) % k;
  const typo = w => { if (w.length < 5) return w; const i = 1 + rnd(w.length - 2), k = rnd(3);
    return k === 0 ? w.slice(0, i) + w.slice(i + 1) : k === 1 ? w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2) : w.slice(0, i) + "x" + w.slice(i + 1); };
  let all = 0, ok = 0, okT = 0; const miss = [];
  for (const r of LIB) for (const lang of [0, 1]) {
    const words = nrm(r.n[lang]).replace(/\(.*$/, "").split(/[^a-z]+/).filter(w => w.length > 2).slice(0, 2);
    if (!words.length) continue;
    all++;
    const top = q => findRecipes(LIB, q).list.slice(0, 10).some(x => x.r.id === r.id);
    if (top(words.join(" "))) ok++; else miss.push(words.join(" ") + " → " + r.id);
    const qt = [typo(words[0]), ...words.slice(1)].join(" ");
    if (top(qt)) okT++; else if (V) miss.push(qt + " → " + r.id);
  }
  // Generic two-word starts ("hot and", "oven baked") can't all win, so the bar is a share.
  const pass = ok / all >= 0.98 && okT / all >= 0.93;
  n++; if (!pass) fail++;
  console.log(`${pass ? "" : "✗ "}names: ${ok} of ${all} found as written, ${okT} with a typo`);
  if (V || !pass) miss.slice(0, 40).forEach(x => console.log("  ✗", x));
}
console.log(fail ? `${fail} of ${n} FAILED` : `ALL OK (${n} queries)`);
process.exit(fail ? 1 : 0);
