// Seventh round: more salads, snacks and drinks, still the meals with the fewest recipes, using
// foods that were hardly used (kale, fennel, radish, grapes, watermelon, kiwi, quinoa, buttermilk).
export default [
  // ——— Salads ———
  { id: "salat-kapusta-jablko", n: ["Salát z kadeřávku s jablkem, brusinkami a ořechy", "Kale salad with apple, cranberries and walnuts"], s: 3, t: 15, d: 1, m: "salad", c: "us", k: "nocook mealprep",
    i: ["kale 200", "apple 1", "cranberries 40", "walnuts 40", "feta 80", "olive_oil 3tbsp", "lemon 1", "honey 1tsp", "dijon 1tsp", "salt tt"],
    st: [["Kadeřávek zbav tvrdých stonků, natrhej a se špetkou soli a lžící oleje ho minutu prohněť rukama, až změkne.", "Strip the kale from the tough stalks, tear it and massage it with a pinch of salt and a spoonful of oil for a minute until it softens.", 4, "0 5"],
      ["Rozmíchej zbytek oleje, citronovou šťávu, med a hořčici.", "Whisk the rest of the oil with the lemon juice, honey and mustard.", 2, "5 6 7 8"],
      ["Přidej jablko na tenké plátky, brusinky, ořechy a rozdrobenou fetu, zalij zálivkou a promíchej.", "Add the thinly sliced apple, cranberries, walnuts and crumbled feta, pour over the dressing and toss.", 3, "1 2 3 4"]] },

  { id: "salat-meloun-feta-mata", n: ["Salát z melounu s fetou, mátou a limetkou", "Watermelon, feta and mint salad"], s: 4, t: 10, d: 1, m: "salad", c: "gr", k: "nocook",
    i: ["watermelon 800", "feta 150", "mint 3tbsp", "red_onion 0.5", "lime 1", "olive_oil 2tbsp", "olives 40?", "pepper tt"],
    st: [["Meloun nakrájej na kostky, cibuli na tenké půlkroužky a nech ji 5 minut v limetové šťávě.", "Cube the watermelon, slice the onion into thin half-rings and leave it in the lime juice for 5 minutes.", 6, "0 3 4"],
      ["Na meloun rozdrob fetu, přidej cibuli i se šťávou, olivy a mátu, pokapej olejem a opepři.", "Crumble the feta over the melon, add the onion with its juice, the olives and mint, drizzle with oil and add pepper.", 3, "1 3 6 2 5"]] },

  { id: "salat-quinoa-mango-cerne-fazole", n: ["Quinoa salát s černými fazolemi, mangem a limetkou", "Quinoa salad with black beans, mango and lime"], s: 4, t: 25, d: 1, m: "salad", c: "mx", k: "mealprep",
    i: ["quinoa 150", "black_beans 400", "mango 1", "bell_pepper 1", "corn 150", "red_onion 0.5", "coriander 3tbsp", "lime 2", "olive_oil 3tbsp", "cumin 0.5tsp", "salt tt"],
    st: [["Quinou propláchni a uvař ve dvojnásobku vody 15 minut, nech vychladnout.", "Rinse the quinoa and cook in twice its volume of water for 15 minutes; let it cool.", 15, "0"],
      ["Fazole sceď a propláchni. Mango, papriku a cibuli nakrájej na kostičky.", "Drain and rinse the beans. Dice the mango, pepper and onion.", 6, "1 2 3 5"],
      ["Všechno smíchej s kukuřicí, koriandrem, limetovou šťávou, olejem, kmínem a solí.", "Mix everything with the corn, coriander, lime juice, oil, cumin and salt.", 2, "0 1 2 3 5 4 6 7 8 9"]] },

  { id: "salat-fenykl-redkvicky", n: ["Křupavý salát z fenyklu, ředkviček a jablka", "Crisp fennel, radish and apple salad"], s: 3, t: 15, d: 1, m: "salad", c: "it", k: "nocook",
    i: ["fennel 1", "radish 8", "apple 1", "parmesan 40", "lemon 1", "olive_oil 3tbsp", "walnuts 30", "salt tt", "pepper tt"],
    st: [["Fenykl, ředkvičky a jablko nakrájej na co nejtenčí plátky (nejlépe na struhadle).", "Slice the fennel, radishes and apple as thinly as you can (best on a mandoline).", 8, "0 1 2"],
      ["Promíchej s citronovou šťávou, olejem, solí a pepřem, navrch dej hoblinky parmazánu a ořechy.", "Toss with the lemon juice, oil, salt and pepper and top with parmesan shavings and walnuts.", 2, "4 5 3 6"]] },

  { id: "salat-hroznove-vino-kure", n: ["Kuřecí salát s hroznovým vínem a celerem (Waldorf s kuřetem)", "Chicken salad with grapes and celery"], s: 3, t: 25, d: 1, m: "salad", c: "us", k: "mealprep",
    i: ["chicken_breast 400", "grapes 150", "celery 2", "walnuts 40", "greek_yogurt 100", "mayonnaise 2tbsp", "lemon 0.5", "lettuce 1", "salt tt", "pepper tt"],
    st: [["Kuře vlož do vroucí osolené vody, stáhni plamen a nech 12 minut jen táhnout. Nech vychladnout a nakrájej na kostičky.", "Put the chicken in boiling salted water, turn down the heat and poach for 12 minutes. Let it cool and dice it.", 15, "0"],
      ["Jogurt rozmíchej s majonézou, citronovou šťávou, solí a pepřem. Přidej kuře, rozpůlené hrozny, celer na plátky a ořechy.", "Mix the yogurt with the mayonnaise, lemon juice, salt and pepper. Add the chicken, halved grapes, sliced celery and walnuts.", 5, "4 5 6 0 1 2 3"],
      ["Podávej na listech salátu nebo v pečivu.", "Serve on lettuce leaves or in bread.", 0, "7"]] },

  { id: "salat-tunak-fazole", n: ["Salát z bílých fazolí s tuňákem a červenou cibulí (italský)", "Italian white bean and tuna salad"], s: 3, t: 10, d: 1, m: "salad", c: "it", k: "nocook budget",
    i: ["white_beans 400", "tuna_can 160", "red_onion 0.5", "parsley 3tbsp", "lemon 1", "olive_oil 3tbsp", "rocket 40", "salt tt", "pepper tt"],
    st: [["Fazole sceď a propláchni. Cibuli nakrájej na tenké půlkroužky.", "Drain and rinse the beans. Slice the onion into thin half-rings.", 3, "0 2"],
      ["Smíchej fazole s cibulí, natrhaným tuňákem, petrželkou, citronovou šťávou a olejem, osol, opepři a podávej na rukole.", "Mix the beans with the onion, flaked tuna, parsley, lemon juice and oil, season and serve on rocket.", 3, "0 2 1 3 4 5 6"]] },

  { id: "salat-kroupy-zelenina", n: ["Salát z krup s pečenou zeleninou a fetou", "Pearl barley salad with roast vegetables and feta"], s: 4, t: 45, d: 1, m: "salad", c: "int", k: "mealprep oven",
    i: ["pearl_barley 200", "zucchini 1", "bell_pepper 2", "red_onion 1", "cherry_tomato 200", "feta 150", "olive_oil 4tbsp", "balsamic 2tbsp", "basil 2tbsp", "salt tt", "pepper tt"],
    st: [["Kroupy uvař v osolené vodě doměkka (30 minut) a sceď.", "Boil the barley in salted water until tender (30 minutes) and drain.", 30, "0"],
      ["Cuketu, papriky a cibuli nakrájej na kousky, s rajčátky promíchej s polovinou oleje a solí a peč na {210} 25 minut.", "Cut the courgette, peppers and onion into pieces, toss with the cherry tomatoes, half the oil and salt and roast at {210} for 25 minutes.", 25, "1 2 3 4 6"],
      ["Smíchej kroupy se zeleninou, zbytkem oleje, octem a bazalkou, opepři a rozdrob navrch fetu.", "Mix the barley with the veg, the rest of the oil, the vinegar and basil, add pepper and crumble the feta on top.", 3, "0 6 7 8 5"]] },

  { id: "bramborovy-salat-nemecky", n: ["Švábský bramborový salát s octem a vývarem (bez majonézy)", "Swabian potato salad with vinegar and stock"], s: 4, t: 40, d: 1, m: "salad", c: "int", k: "budget",
    i: ["waxy_potato 1000", "onion 1", "veg_stock 200", "vinegar 4tbsp", "oil 4tbsp", "mustard 1tsp", "sugar 1tsp", "chives 2tbsp", "cucumber 1?", "salt tt", "pepper tt"],
    st: [["Brambory uvař ve slupce, oloupej ještě teplé a nakrájej na tenká kolečka.", "Boil the potatoes in their skins, peel while still warm and slice thinly.", 25, "0"],
      ["Vývar s nadrobno nakrájenou cibulí, octem, hořčicí, cukrem, solí a pepřem přiveď k varu a zalij jím teplé brambory. Nech 15 minut nasáknout.", "Bring the stock to the boil with the finely chopped onion, vinegar, mustard, sugar, salt and pepper and pour over the warm potatoes. Leave to soak for 15 minutes.", 17, "2 1 3 5 6 0"],
      ["Vmíchej olej, pažitku a případně okurku na tenká kolečka. Podává se vlažný.", "Stir in the oil, chives and, if you like, thinly sliced cucumber. Serve lukewarm.", 2, "4 7 8"]] },

  // ——— Snacks ———
  { id: "pecena-cizrna-paprika", n: ["Pečená cizrna s uzenou paprikou a kmínem", "Crispy roast chickpeas with smoked paprika"], s: 4, t: 40, d: 1, m: "snack", c: "int", k: "oven budget",
    i: ["chickpeas 400", "olive_oil 2tbsp", "smoked_paprika 1tsp", "cumin 0.5tsp", "garlic 1", "salt 0.5tsp"],
    st: [["Cizrnu sceď, propláchni a důkladně osuš utěrkou (slupky, které odpadnou, vyhoď).", "Drain, rinse and dry the chickpeas thoroughly with a towel (throw away any loose skins).", 5, "0"],
      ["Promíchej s olejem a peč na {200} 25 minut, pak přidej papriku, kmín, prolisovaný česnek a sůl a peč dalších 5–10 minut dokřupava.", "Toss with the oil and roast at {200} for 25 minutes, then add the paprika, cumin, crushed garlic and salt and roast for another 5–10 minutes until crisp.", 35, "1 2 3 4 5"]] },

  { id: "syrove-tycinky", n: ["Sýrové tyčinky z listového těsta", "Cheese straws"], s: 6, t: 30, d: 1, m: "snack", c: "uk", k: "kids festive oven",
    i: ["puff_pastry 300", "cheddar 100", "parmesan 30", "egg 1", "paprika 0.5tsp", "caraway 0.5tsp?"],
    st: [["Listové těsto rozválej, potři rozšlehaným vejcem a na polovinu nasyp sýry a papriku. Přelož, lehce převálej a znovu potři vejcem.", "Roll out the puff pastry, brush with beaten egg and scatter the cheeses and paprika over half of it. Fold over, roll lightly and brush with egg again.", 8, "0 3 1 2 4"],
      ["Nakrájej na proužky 1,5 cm, každý zatoč do spirály a posyp kmínem. Peč na {200} 12–15 minut dozlatova.", "Cut into 1.5 cm strips, twist each into a spiral and sprinkle with caraway. Bake at {200} for 12–15 minutes until golden.", 18, "0 5"]] },

  { id: "pomazanka-z-cervene-repy", n: ["Pomazánka z červené řepy s tvarohem a vlašskými ořechy", "Beetroot, quark and walnut spread"], s: 6, t: 10, d: 1, m: "snack", c: "cz", k: "nocook budget",
    i: ["beetroot 250", "quark 250", "walnuts 40", "garlic 1", "lemon 0.5", "salt tt", "pepper tt"],
    st: [["Uvařenou červenou řepu nastrouhej najemno a vymačkej šťávu.", "Finely grate the cooked beetroot and squeeze out the juice.", 4, "0"],
      ["Smíchej s tvarohem, nasekanými ořechy, prolisovaným česnekem a citronovou šťávou, osol a opepři. Podávej na chlebu.", "Mix with the quark, chopped walnuts, crushed garlic and lemon juice and season. Serve on bread.", 4, "1 2 3 4"]] },

  { id: "avokadova-pomazanka", n: ["Avokádová pomazánka s vejcem a pažitkou", "Avocado and egg spread with chives"], s: 4, t: 15, d: 1, m: "snack", c: "int", k: "budget",
    i: ["avocado 2", "egg 3", "lemon 0.5", "chives 2tbsp", "red_onion 0.25", "salt tt", "pepper tt", "bread 4"],
    st: [["Vejce uvař natvrdo (10 minut), zchlaď a oloupej.", "Hard-boil the eggs (10 minutes), cool and peel.", 10, "1"],
      ["Avokádo rozmačkej s citronovou šťávou, vejce nakrájej nadrobno a vmíchej s pažitkou a cibulkou. Osol, opepři a namaž na chleba.", "Mash the avocado with the lemon juice, chop the eggs finely and stir them in with the chives and onion. Season and spread on bread.", 5, "0 2 1 3 4 7"]] },

  { id: "kale-chips", n: ["Chipsy z kadeřávku", "Kale chips"], s: 3, t: 25, d: 1, m: "snack", c: "us", k: "oven",
    i: ["kale 200", "olive_oil 1tbsp", "salt 0.5tsp", "smoked_paprika 0.5tsp", "parmesan 20?"],
    st: [["Kadeřávek zbav stonků, natrhej na kousky, důkladně osuš a promíchej s olejem, solí a paprikou.", "Strip the kale from the stalks, tear into pieces, dry thoroughly and toss with the oil, salt and paprika.", 5, "0 1 2 3"],
      ["Rozlož v jedné vrstvě na plechy s papírem a peč na {140} 15–20 minut, až jsou křupavé. Hned posyp parmazánem.", "Spread in a single layer on lined trays and bake at {140} for 15–20 minutes until crisp. Sprinkle with parmesan straight away.", 18, "0 4"]] },

  { id: "plnene-papricky", n: ["Plněné baby papričky s krémovým sýrem a slaninou", "Peppers stuffed with cream cheese and bacon"], s: 4, t: 30, d: 1, m: "snack", c: "us", k: "oven festive",
    i: ["chilli 12", "cream_cheese 150", "cheddar 50", "bacon 100", "garlic 1"],
    st: [["Papričky (jalapeño nebo jiné větší) podélně rozpul a vydlab semínka (v rukavicích).", "Halve the chillies (jalapeños or other large ones) lengthways and scrape out the seeds (wear gloves).", 8, "0"],
      ["Krémový sýr smíchej s nastrouhaným čedarem a česnekem, naplň papričky a každou obtoč kouskem slaniny.", "Mix the cream cheese with the grated cheddar and garlic, fill the chillies and wrap each in a piece of bacon.", 8, "1 2 4 0 3"],
      ["Peč na {200} 15–18 minut, až je slanina křupavá.", "Bake at {200} for 15–18 minutes until the bacon is crisp.", 18, "0"]] },

  { id: "labneh", n: ["Labneh (cezený jogurt s olivovým olejem a mátou)", "Labneh: strained yogurt with olive oil and mint"], s: 6, t: 720, d: 1, m: "snack", c: "me", k: "nocook",
    i: ["greek_yogurt 500", "salt 0.5tsp", "olive_oil 3tbsp", "mint 1tsp", "paprika 0.5tsp", "pita 3"],
    st: [["Jogurt osol, dej do utěrky nebo plenky v cedníku nad mísou a nech přes noc v lednici okapat, až je hustý jako krémový sýr.", "Salt the yogurt, put it in a cloth in a sieve over a bowl and leave in the fridge overnight to drain until as thick as cream cheese.", 720, "0 1"],
      ["Rozetři na talíř, udělej lžící důlky, zalij olejem a posyp mátou a paprikou. Podávej s pitou.", "Spread on a plate, make swirls with a spoon, pour over the oil and sprinkle with mint and paprika. Serve with pitta.", 3, "2 3 4 5"]] },

  { id: "kukurice-grilovana", n: ["Grilovaná kukuřice s máslem, chilli a limetkou", "Grilled corn with butter, chilli and lime"], s: 4, t: 20, d: 1, m: "snack", c: "mx", k: "kids",
    i: ["corn 600", "butter 40", "chilli_flakes 0.5tsp", "lime 1", "parmesan 30", "coriander 1tbsp", "salt tt"],
    st: [["Klasy kukuřice (4 kusy) griluj nebo opékej na rozpálené pánvi 10–12 minut, často je obracej, až místy zčernají.", "Grill or char the corn cobs (4 of them) in a very hot pan for 10–12 minutes, turning often, until blackened in places.", 12, "0"],
      ["Potři máslem, posyp solí, chilli, parmazánem a koriandrem a pokapej limetkou.", "Brush with butter and sprinkle with salt, chilli, parmesan and coriander and squeeze over the lime.", 2, "1 2 4 5 3"]] },

  // ——— Drinks ———
  { id: "kiwi-smoothie", n: ["Smoothie z kiwi, banánu a špenátu", "Kiwi, banana and spinach smoothie"], s: 2, t: 5, d: 1, m: "drink", c: "int", k: "nocook kids",
    i: ["kiwi 3", "banana 1", "spinach 40", "yogurt 150", "honey 1tbsp", "water 150", "ice 100"],
    st: [["Kiwi oloupej a se všemi ostatními surovinami rozmixuj dohladka. Podávej hned.", "Peel the kiwis and blend them with everything else until smooth. Serve at once.", 4, "0 1 2 3 4 5 6"]] },

  { id: "ananas-kokos-smoothie", n: ["Ananasové smoothie s kokosovým mlékem a limetkou", "Pineapple, coconut and lime smoothie"], s: 2, t: 5, d: 1, m: "drink", c: "int", k: "nocook",
    i: ["pineapple 300", "coconut_milk 150", "banana 1", "lime 0.5", "ice 100"],
    st: [["Všechno rozmixuj dohladka a podávej vychlazené.", "Blend everything until smooth and serve chilled.", 3, "0 1 2 3 4"]] },

  { id: "podmaslove-smoothie", n: ["Podmáslový nápoj s jahodami", "Strawberry buttermilk drink"], s: 2, t: 5, d: 1, m: "drink", c: "cz", k: "nocook kids",
    i: ["buttermilk 400", "strawberries 200", "honey 1tbsp", "vanilla 0.5tsp"],
    st: [["Jahody rozmixuj s podmáslím, medem a vanilkou a podávej vychlazené.", "Blend the strawberries with the buttermilk, honey and vanilla and serve chilled.", 3, "1 0 2 3"]] },

  { id: "jablecny-punc", n: ["Horký jablečný punč se skořicí a pomerančem (nealko)", "Hot spiced apple punch (alcohol-free)"], s: 6, t: 25, d: 1, m: "drink", c: "int", k: "festive kids",
    i: ["apple 4", "orange 1", "water 1200", "honey 3tbsp", "cinnamon 1tsp", "cloves 4", "star_anise 1", "ginger 10"],
    st: [["Jablka nakrájej na měsíčky, pomeranč na kolečka. Dej je do hrnce s vodou, skořicí, hřebíčkem, badyánem a zázvorem.", "Cut the apples into wedges and the orange into slices. Put them in a pot with the water, cinnamon, cloves, star anise and ginger.", 5, "0 1 2 4 5 6 7"],
      ["Přiveď k varu a 15 minut nech táhnout pod pokličkou. Sceď, oslaď medem a podávej horké.", "Bring to the boil and simmer, covered, for 15 minutes. Strain, sweeten with honey and serve hot.", 16, "3"]] },

  { id: "matcha-ledova", n: ["Ledová matcha s mlékem a medem", "Iced matcha latte with honey"], s: 1, t: 5, d: 1, m: "drink", c: "jp", k: "nocook",
    i: ["matcha 1tsp", "water 60", "milk 200", "honey 1tbsp", "ice 100"],
    st: [["Matchu prošlehej s teplou vodou (80 °C) a medem dohladka, bez hrudek.", "Whisk the matcha with the warm water (80 °C) and honey until smooth and lump-free.", 2, "0 1 3"],
      ["Do sklenice dej led a mléko a nalij navrch matchu.", "Put the ice and milk in a glass and pour the matcha over the top.", 1, "4 2"]] },

  { id: "bananove-mleko", n: ["Korejské banánové mléko", "Korean banana milk"], s: 2, t: 5, d: 1, m: "drink", c: "kr", k: "nocook kids",
    i: ["banana 2", "milk 400", "honey 1tbsp", "vanilla 0.25tsp"],
    st: [["Zralé banány rozmixuj s mlékem, medem a vanilkou dohladka a podávej vychlazené.", "Blend the ripe bananas with the milk, honey and vanilla until smooth and serve chilled.", 3, "0 1 2 3"]] },

  { id: "sahlab", n: ["Sahlab (arabský horký mléčný nápoj se skořicí a ořechy)", "Sahlab: hot milk pudding drink with cinnamon"], s: 3, t: 15, d: 1, m: "drink", c: "me", k: "festive",
    i: ["milk 700", "cornstarch 3tbsp", "sugar 3tbsp", "vanilla 0.5tsp", "cinnamon 0.5tsp", "coconut 1tbsp", "almonds 20"],
    st: [["Škrob rozmíchej v troše studeného mléka. Zbytek mléka s cukrem přiveď k varu, vlij škrob a za stálého míchání vař 4 minuty, až zhoustne.", "Whisk the cornstarch into a little of the cold milk. Bring the rest of the milk to the boil with the sugar, pour in the starch and cook, stirring, for 4 minutes until thick.", 8, "1 0 2"],
      ["Přidej vanilku, rozlij do hrnků a posyp skořicí, kokosem a nasekanými mandlemi.", "Add the vanilla, pour into cups and sprinkle with cinnamon, coconut and chopped almonds.", 2, "3 4 5 6"]] },

  { id: "portokalada", n: ["Domácí pomerančová limonáda s mátou", "Homemade orange lemonade with mint"], s: 4, t: 10, d: 1, m: "drink", c: "gr", k: "nocook",
    i: ["orange 4", "lemon 1", "sugar 40", "mint 2tbsp", "water 600", "ice 200"],
    st: [["Pomeranče a citron vymačkej. Cukr rozpusť v troše teplé vody.", "Squeeze the oranges and lemon. Dissolve the sugar in a little warm water.", 5, "0 1 2 4"],
      ["Smíchej se zbytkem studené (nebo perlivé) vody a natrhanou mátou a podávej s ledem.", "Mix with the rest of the cold (or sparkling) water and torn mint and serve with ice.", 2, "4 3 5"]] },
];
