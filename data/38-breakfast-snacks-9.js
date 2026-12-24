// Ninth round: breakfasts from India, Thailand and elsewhere, and snacks from China, Vietnam and
// Thailand, which had almost none. Own texts, traditional proportions.
export default [
  // ——— Breakfast ———
  { id: "poha", n: ["Poha (indická snídaně z rýžových vloček s kurkumou a arašídy)", "Poha: Indian flattened rice with turmeric and peanuts"], s: 2, t: 20, d: 1, m: "breakfast", c: "in", k: "budget",
    i: ["oats 150", "onion 1", "potato 1pc", "peanuts 30", "turmeric 0.5tsp", "cumin 0.5tsp", "chilli 1", "lemon 0.5", "coriander 1tbsp", "oil 2tbsp", "sugar 0.5tsp", "salt tt"],
    st: [["Vločky (originál jsou rýžové vločky poha, ovesné jsou náhrada) krátce propláchni a nech 5 minut okapat.", "Briefly rinse the flakes (the original uses rice flakes, poha; oats stand in) and leave to drain for 5 minutes.", 5, "0"],
      ["Na oleji opraž arašídy a kmín, přidej cibuli, chilli a brambor na drobné kostičky a 8 minut opékej doměkka. Vmíchej kurkumu.", "Toast the peanuts and cumin in the oil, add the onion, chilli and finely diced potato and fry for 8 minutes until soft. Stir in the turmeric.", 10, "9 3 5 1 6 2 4"],
      ["Přidej vločky, cukr a sůl, promíchej a 2 minuty prohřej. Pokapej citronem a posyp koriandrem.", "Add the flakes, sugar and salt, toss and heat for 2 minutes. Squeeze over the lemon and scatter with coriander.", 3, "0 10 7 8"]] },

  { id: "upma", n: ["Upma (jihoindická slaná krupicová kaše se zeleninou)", "Upma: South Indian savoury semolina"], s: 2, t: 20, d: 1, m: "breakfast", c: "in", k: "budget",
    i: ["semolina 120", "onion 1", "carrot 1", "peas 60", "ginger 10", "chilli 1", "oil 2tbsp", "cumin 0.5tsp", "water 400", "lemon 0.5", "coriander 1tbsp", "salt tt"],
    st: [["Krupici nasucho opraž 4 minuty, až voní, a dej stranou.", "Dry-toast the semolina for 4 minutes until fragrant and set aside.", 4, "0"],
      ["Na oleji opraž kmín, přidej cibuli, zázvor, chilli, mrkev na kostičky a hrášek a 4 minuty opékej. Zalij vodou, osol a přiveď k varu.", "Toast the cumin in the oil, add the onion, ginger, chilli, diced carrot and peas and fry for 4 minutes. Add the water, salt and bring to the boil.", 6, "6 7 1 4 5 2 3 8"],
      ["Za stálého míchání vsyp krupici a vař 2 minuty do husta. Pokapej citronem a posyp koriandrem.", "Pour in the semolina, stirring, and cook for 2 minutes until thick. Squeeze over the lemon and scatter with coriander.", 3, "0 9 10"]] },

  { id: "jok-moo", n: ["Jok (thajská rýžová kaše s vepřovými kuličkami a zázvorem)", "Jok: Thai rice porridge with pork balls"], s: 3, t: 50, d: 1, m: "breakfast", c: "th",
    i: ["rice 150", "chicken_stock 1200", "pork_mince 250", "garlic 2", "soy_sauce 2tbsp", "fish_sauce 1tbsp", "ginger 20", "spring_onion 2", "egg 3", "pepper 0.5tsp"],
    st: [["Rýži vař ve vývaru 35–40 minut za občasného míchání, až se rozpadne na hustou kaši.", "Simmer the rice in the stock for 35–40 minutes, stirring now and then, until it breaks down into a thick porridge.", 40, "0 1"],
      ["Maso smíchej s česnekem, sójovou omáčkou a pepřem a tvoř malé kuličky. Vař je v kaši 5 minut. Dochuť rybí omáčkou.", "Mix the mince with the garlic, soy sauce and pepper and roll into small balls. Cook them in the porridge for 5 minutes. Season with fish sauce.", 8, "2 3 4 9 5"],
      ["Rozlij do misek, do každé rozklepni vejce (v horké kaši se zatáhne) a posyp zázvorem na nudličky a jarní cibulkou.", "Ladle into bowls, crack an egg into each (it sets in the hot porridge) and top with ginger in thin strips and spring onion.", 2, "8 6 7"]] },

  { id: "khai-jeow", n: ["Khai jeow (thajská nadýchaná omeleta na rýži)", "Khai jeow: Thai puffy omelette on rice"], s: 1, t: 15, d: 1, m: "breakfast", c: "th",
    i: ["egg 3", "fish_sauce 1tsp", "lime 0.25", "oil 100~", "rice 80", "spring_onion 1", "chilli 1?"],
    st: [["Rýži uvař. Vejce s rybí omáčkou a kapkou limety šlehej vidličkou do pěny.", "Cook the rice. Whisk the eggs with the fish sauce and a drop of lime with a fork until frothy.", 12, "4 0 1 2"],
      ["Olej v malém woku rozpal do kouře a vlij vejce z výšky. Nech je 30 vteřin nafouknout, obrať a za 30 vteřin vyndej. Podávej na rýži s jarní cibulkou a chilli.", "Heat the oil in a small wok until smoking and pour the eggs in from a height. Let them puff for 30 seconds, flip and lift out after another 30. Serve on rice with spring onion and chilli.", 2, "3 0 4 5 6"]] },

  { id: "jablecna-kase-crumble", n: ["Pražená ovesná kaše s jablkem a skořicí (apple crumble oats)", "Apple crumble porridge"], s: 2, t: 15, d: 1, m: "breakfast", c: "uk", k: "kids budget",
    i: ["oats 100", "milk 400", "apple 1", "cinnamon 0.5tsp", "maple_syrup 1tbsp", "butter 10", "walnuts 20", "brown_sugar 1tsp"],
    st: [["Vločky vař s mlékem a skořicí 5 minut do krémova.", "Cook the oats with the milk and cinnamon for 5 minutes until creamy.", 6, "0 1 3"],
      ["Jablko na kostičky orestuj na másle s cukrem a nasekanými ořechy dozlatova, navrch dej na kaši a zakápni javorovým sirupem.", "Fry the diced apple in the butter with the sugar and chopped walnuts until golden, spoon over the porridge and drizzle with maple syrup.", 5, "2 5 7 6 4"]] },

  { id: "breakfast-quesadilla", n: ["Snídaňová quesadilla s vejcem, fazolemi a sýrem", "Breakfast quesadilla with egg, beans and cheese"], s: 2, t: 15, d: 1, m: "breakfast", c: "mx", k: "kids",
    i: ["tortilla 2", "egg 3", "black_beans 120", "cheddar 60", "spring_onion 1", "butter 10", "salt tt"],
    st: [["Vejce osol a na másle udělej měkkou míchanici.", "Salt the eggs and scramble them softly in the butter.", 4, "1 5"],
      ["Na polovinu každé tortilly dej fazole, vejce, sýr a jarní cibulku, přelož a opeč na suché pánvi 2 minuty z každé strany. Nakrájej na trojúhelníky.", "Put beans, egg, cheese and spring onion on one half of each tortilla, fold over and toast in a dry pan for 2 minutes a side. Cut into wedges.", 6, "0 2 1 3 4"]] },

  // ——— Snacks: China, Vietnam, Thailand ———
  { id: "cong-you-bing", n: ["Cōng yóu bǐng (čínské placky s jarní cibulkou)", "Cōng yóu bǐng: Chinese spring onion pancakes"], s: 4, t: 60, d: 2, m: "snack", c: "cn", k: "budget",
    i: ["flour 300", "water 200", "spring_onion 5", "sesame_oil 2tbsp", "oil 4tbsp", "salt 1tsp", "soy_sauce 2tbsp", "rice_vinegar 1tbsp"],
    st: [["Mouku smíchej s horkou vodou na hladké těsto a nech 30 minut odpočinout pod fólií.", "Mix the flour with the hot water into a smooth dough and rest it under cling film for 30 minutes.", 35, "0 1"],
      ["Rozděl na 4 díly, každý tence rozválej, potři sezamovým olejem, posyp solí a jarní cibulkou, sviň do válečku, stoč do šneka a znovu rozválej na placku.", "Divide into 4, roll each out thinly, brush with sesame oil, sprinkle with salt and spring onion, roll up into a log, coil into a snail and roll out again into a pancake.", 15, "3 5 2"],
      ["Smaž na oleji 3 minuty z každé strany dozlatova a dokřupava. Podávej se sójovou omáčkou s octem.", "Fry in the oil for 3 minutes a side until golden and crisp. Serve with soy sauce mixed with vinegar.", 12, "4 6 7"]] },

  { id: "baozi", n: ["Baozi (čínské kynuté buchtičky v páře s vepřovým)", "Baozi: Chinese steamed pork buns"], s: 6, t: 120, d: 3, m: "snack", c: "cn", k: "festive",
    i: ["flour 400", "milk 220", "dry_yeast 1pc", "sugar 2tbsp", "pork_mince 400", "spring_onion 3", "ginger 15", "soy_sauce 2tbsp", "oyster_sauce 1tbsp", "sesame_oil 1tbsp", "cabbage 150"],
    st: [["Z mouky, vlažného mléka, droždí a cukru vypracuj hladké těsto a nech hodinu kynout.", "Knead the flour, lukewarm milk, yeast and sugar into a smooth dough and leave to rise for an hour.", 65, "0 1 2 3"],
      ["Maso smíchej s nadrobno nakrájeným zelím, jarní cibulkou, zázvorem, sójovou a ústřicovou omáčkou a sezamovým olejem.", "Mix the mince with the finely chopped cabbage, spring onion, ginger, soy and oyster sauces and sesame oil.", 10, "4 10 5 6 7 8 9"],
      ["Těsto rozděl na 12 kousků, každý rozválej, naplň a zaškrť nahoře do záhybů. Nech 20 minut dokynout na čtverečcích papíru a vař v páře 15 minut.", "Divide the dough into 12, roll each out, fill and pleat shut at the top. Rise for 20 minutes on squares of paper and steam for 15 minutes.", 45, "0"]] },

  { id: "banh-xeo", n: ["Bánh xèo (vietnamská křupavá palačinka s krevetami a klíčky)", "Bánh xèo: Vietnamese crispy pancake"], s: 4, t: 40, d: 2, m: "snack", c: "vn",
    i: ["flour 150", "cornstarch 50", "coconut_milk 200", "water 250", "turmeric 1tsp", "shrimp 200", "pork_belly 150", "bean_sprouts 150", "spring_onion 2", "oil 4tbsp", "lettuce 1", "mint 2tbsp", "fish_sauce 3tbsp", "lime 1", "sugar 1tbsp"],
    st: [["Mouku, škrob, kokosové mléko, vodu, kurkumu a jarní cibulku rozšlehej na řídké těstíčko a nech 15 minut odpočinout. Rybí omáčku smíchej s limetkou, cukrem a 3 lžícemi vody.", "Whisk the flour, cornstarch, coconut milk, water, turmeric and spring onion into a thin batter and rest it for 15 minutes. Mix the fish sauce with the lime, sugar and 3 tbsp of water.", 15, "0 1 2 3 4 8 12 13 14"],
      ["Na rozpáleném oleji opeč pár plátků bůčku a krevet, nalij naběračku těstíčka, zakrouž, přidej klíčky a přikryté peč 3 minuty, pak odkryté, až okraje zkřupavějí.", "In hot oil, fry a few slices of pork belly and shrimp, pour in a ladle of batter, swirl, add bean sprouts and cook covered for 3 minutes, then uncovered until the edges crisp.", 20, "9 6 5 7"],
      ["Přelož napůl. Jí se zabalené v listech salátu s mátou a namáčené v omáčce.", "Fold in half. Eat wrapped in lettuce leaves with mint, dipped in the sauce.", 2, "10 11"]] },

  { id: "goi-cuon-chay", n: ["Gỏi cuốn chay (veganské letní závitky s tofu)", "Gỏi cuốn chay: vegan summer rolls with tofu"], s: 3, t: 30, d: 1, m: "snack", c: "vn", k: "nocook",
    i: ["rice_paper 12", "tofu 200", "rice_noodles 80", "lettuce 1", "carrot 1", "cucumber 1", "mint 2tbsp", "coriander 2tbsp", "peanut_butter 2tbsp", "soy_sauce 1tbsp", "lime 0.5", "maple_syrup 1tsp", "oil 1tbsp"],
    st: [["Tofu nakrájej na proužky a opeč na oleji dozlatova. Nudle spař a sceď. Mrkev a okurku nakrájej na nudličky.", "Cut the tofu into strips and fry in the oil until golden. Soak and drain the noodles. Cut the carrot and cucumber into matchsticks.", 12, "1 12 2 4 5"],
      ["Rýžový papír namoč na pár vteřin do teplé vody, naplň salátem, nudlemi, zeleninou, tofu a bylinkami a zaroluj.", "Dip a rice paper in warm water for a few seconds, fill with lettuce, noodles, vegetables, tofu and herbs and roll up.", 15, "0 3 2 4 5 1 6 7"],
      ["Arašídové máslo rozmíchej se sójovou omáčkou, limetkou, sirupem a trochou teplé vody na dip.", "Whisk the peanut butter with the soy sauce, lime, syrup and a little warm water into a dip.", 3, "8 9 10 11"]] },

  { id: "moo-ping", n: ["Moo ping (thajské grilované vepřové špízy)", "Moo ping: Thai grilled pork skewers"], s: 4, t: 40, d: 1, m: "snack", c: "th",
    i: ["pork_neck 600", "garlic 4", "coriander 2tbsp", "oyster_sauce 2tbsp", "fish_sauce 1tbsp", "soy_sauce 1tbsp", "brown_sugar 2tbsp", "pepper 0.5tsp", "coconut_milk 100", "oil 1tbsp"],
    st: [["Česnek, koriandr a pepř rozdrť na pastu, smíchej s ústřicovou, rybí a sójovou omáčkou, cukrem, olejem a polovinou kokosového mléka.", "Pound the garlic, coriander and pepper into a paste and mix with the oyster, fish and soy sauces, sugar, oil and half the coconut milk.", 5, "1 2 7 3 4 5 6 9 8"],
      ["Maso nakrájej na tenké plátky, nalož aspoň na 30 minut a napíchej na namočené špejle.", "Slice the pork thinly, marinate for at least 30 minutes and thread onto soaked skewers.", 35, "0"],
      ["Griluj nebo opékej 3–4 minuty z každé strany a potírej zbytkem kokosového mléka. Podávej s lepkavou rýží.", "Grill or sear for 3–4 minutes a side, basting with the rest of the coconut milk. Serve with sticky rice.", 8, "0 8"]] },

  { id: "kluay-tod", n: ["Kluay tod (thajské smažené banány v kokosovém těstíčku)", "Kluay tod: Thai fried bananas"], s: 4, t: 20, d: 1, m: "snack", c: "th", k: "kids",
    i: ["banana 4", "flour 80", "cornstarch 2tbsp", "coconut 30", "coconut_milk 120", "sugar 2tbsp", "sesame 1tbsp", "oil 400~", "salt 1pinch"],
    st: [["Mouku, škrob, kokos, cukr, sezam a sůl smíchej s kokosovým mlékem na husté těstíčko.", "Mix the flour, cornstarch, coconut, sugar, sesame and salt with the coconut milk into a thick batter.", 4, "1 2 3 5 6 8 4"],
      ["Banány podélně rozpul, obal v těstíčku a smaž na oleji 3 minuty dozlatova. Nech okapat na papíru.", "Halve the bananas lengthways, coat in the batter and fry in the oil for 3 minutes until golden. Drain on paper.", 10, "0 7"]] },
];
