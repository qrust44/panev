// Eighth round: mains and sides built on foods that were still hardly used (leek, celeriac, oyster
// mushrooms, artichokes, gnocchi, couscous, polenta, paneer, ricotta, cashews, carp, smoked fish),
// plus home classics from Czechia, Italy and elsewhere. Own texts, traditional proportions.
export default [
  { id: "porkovy-kolac", n: ["Pórkový koláč se slaninou (flamiche)", "Leek and bacon tart (flamiche)"], s: 6, t: 70, d: 2, m: "main", c: "fr", k: "oven",
    i: ["shortcrust 300", "leek 3", "bacon 120", "butter 20", "egg 3", "cream 200", "emmental 80", "nutmeg 0.25tsp", "salt tt", "pepper tt"],
    st: [["Těstem vylož formu 26 cm a peč naslepo na {190} 15 minut.", "Line a 26 cm tin with the pastry and blind-bake at {190} for 15 minutes.", 20, "0"],
      ["Pórek nakrájej na kolečka a s nakrájenou slaninou ho na másle 10 minut pomalu duste doměkka.", "Slice the leeks and cook them slowly with the chopped bacon in the butter for 10 minutes until soft.", 10, "1 2 3"],
      ["Vejce rozšlehej se smetanou, sýrem, muškátem, solí a pepřem. Pórek rozlož do korpusu, zalij a peč na {180} 30 minut.", "Whisk the eggs with the cream, cheese, nutmeg, salt and pepper. Spread the leeks in the case, pour over and bake at {180} for 30 minutes.", 32, "4 5 6 7 1 0"]] },

  { id: "hliva-na-cesneku", n: ["Hlíva ústřičná na česneku s máslem a tymiánem", "Oyster mushrooms with garlic, butter and thyme"], s: 2, t: 15, d: 1, m: "main", c: "cz", k: "budget",
    i: ["oyster_mushrooms 400", "garlic 3", "butter 30", "thyme 0.5tsp", "parsley 1tbsp", "lemon 0.5", "bread 4", "salt tt", "pepper tt"],
    st: [["Hlívu natrhej na proužky. Na rozpáleném másle ji v jedné vrstvě opékej 5 minut, až zezlátne, neobracej moc často.", "Tear the oyster mushrooms into strips. Fry them in one layer in hot butter for 5 minutes until golden, without turning too often.", 6, "0 2"],
      ["Přidej česnek a tymián, minutu opékej, osol, opepři, pokapej citronem a posyp petrželkou. Podávej s opečeným chlebem.", "Add the garlic and thyme and fry for a minute, then season, squeeze over the lemon and scatter with parsley. Serve with toast.", 2, "1 3 5 4 6"]] },

  { id: "celerovy-rizek", n: ["Celerové řízky s bramborovým salátem", "Celeriac schnitzels with potato salad"], s: 4, t: 45, d: 1, m: "main", c: "cz", k: "budget",
    i: ["celeriac 800", "flour 60", "egg 2", "breadcrumbs 120", "oil 300~", "potato 800", "onion 0.5", "pickles 80", "mayonnaise 120", "mustard 1tsp", "salt tt", "pepper tt"],
    st: [["Brambory uvař ve slupce, oloupej, nakrájej a smíchej s cibulí, okurkami, majonézou, hořčicí, solí a pepřem.", "Boil the potatoes in their skins, peel, slice and mix with the onion, pickles, mayonnaise, mustard, salt and pepper.", 30, "5 6 7 8 9"],
      ["Celer oloupej, nakrájej na plátky 1 cm a 5 minut povař v osolené vodě. Osuš.", "Peel the celeriac, cut into 1 cm slices and simmer in salted water for 5 minutes. Pat dry.", 8, "0"],
      ["Obal v mouce, vejci a strouhance a smaž na oleji dozlatova, 3 minuty z každé strany. Podávej se salátem.", "Coat in flour, egg and breadcrumbs and fry in the oil until golden, 3 minutes a side. Serve with the salad.", 15, "1 2 3 4"]] },

  { id: "kapr-peceny-kmin", n: ["Kapr pečený na kmínu s česnekem", "Carp baked with caraway and garlic"], s: 4, t: 45, d: 1, m: "main", c: "cz", k: "festive classic oven",
    i: ["carp 800", "garlic 4", "caraway 1tsp", "butter 60", "lemon 1", "potato 800", "salt tt"],
    st: [["Porce kapra osol, potři prolisovaným česnekem a posyp kmínem. Nech 20 minut odpočinout.", "Salt the carp portions, rub with crushed garlic and sprinkle with caraway. Leave for 20 minutes.", 20, "0 1 2"],
      ["Brambory uvař. Kapra dej kůží nahoru do vymazaného pekáče, polož na něj kousky másla a peč na {200} 25 minut, polévej výpekem.", "Boil the potatoes. Put the carp skin-side up in a buttered roasting tin, dot with butter and roast at {200} for 25 minutes, basting with the juices.", 25, "5 0 3"],
      ["Podávej s bramborem, výpekem a citronem.", "Serve with the potatoes, the pan juices and lemon.", 0, "5 4"]] },

  { id: "pomazanka-uzena-ryba", n: ["Pomazánka z uzené ryby s cibulkou a citronem", "Smoked fish spread with onion and lemon"], s: 6, t: 10, d: 1, m: "snack", c: "int", k: "nocook",
    i: ["smoked_fish 250", "cream_cheese 150", "sour_cream 50", "red_onion 0.25", "lemon 0.5", "dill 1tbsp", "pepper tt", "bread 6"],
    st: [["Rybu zbav kůže a kostí a rozmačkej vidličkou.", "Skin and bone the fish and mash it with a fork.", 4, "0"],
      ["Smíchej s krémovým sýrem, zakysanou smetanou, nadrobno nakrájenou cibulí, citronovou šťávou, koprem a pepřem. Podávej na chlebu.", "Mix with the cream cheese, sour cream, finely chopped onion, lemon juice, dill and pepper. Serve on bread.", 4, "1 2 3 4 5 6 7"]] },

  { id: "pecene-gnocchi", n: ["Pečené gnocchi s rajčátky, mozzarellou a bazalkou", "Sheet-pan gnocchi with tomatoes and mozzarella"], s: 3, t: 30, d: 1, m: "main", c: "it", k: "oven onepot",
    i: ["gnocchi 500", "cherry_tomato 300", "red_onion 1", "garlic 2", "olive_oil 3tbsp", "mozzarella 125", "basil 2tbsp", "oregano 0.5tsp", "salt tt", "pepper tt"],
    st: [["Gnocchi (syrové z balíčku), rajčátka, cibuli na měsíčky a česnek promíchej s olejem, oreganem, solí a pepřem na plechu.", "Toss the gnocchi (straight from the pack), cherry tomatoes, onion wedges and garlic with the oil, oregano, salt and pepper on a tray.", 5, "0 1 2 3 4 7"],
      ["Peč na {220} 20 minut, promíchej, poklaď natrhanou mozzarellou a peč dalších 5 minut. Posyp bazalkou.", "Roast at {220} for 20 minutes, stir, dot with torn mozzarella and roast for 5 more minutes. Scatter with basil.", 25, "5 6"]] },

  { id: "artycokove-testoviny", n: ["Těstoviny s artyčoky, citronem a parmazánem", "Pasta with artichokes, lemon and parmesan"], s: 3, t: 20, d: 1, m: "main", c: "it",
    i: ["pasta 300", "artichokes 280", "garlic 2", "olive_oil 3tbsp", "lemon 1", "parmesan 50", "parsley 2tbsp", "chilli_flakes 0.25tsp", "salt tt"],
    st: [["Těstoviny uvař v osolené vodě, schovej hrnek vody.", "Cook the pasta in salted water and keep a cup of the water.", 12, "0"],
      ["Na oleji osmahni česnek s chilli, přidej artyčoky (ze sklenice, nakrájené) a 3 minuty opékej dozlatova.", "Fry the garlic with the chilli in the oil, add the artichokes (from a jar, chopped) and fry for 3 minutes until golden.", 4, "3 2 7 1"],
      ["Přidej těstoviny, trochu vody, citronovou kůru a šťávu a parmazán a promíchej do krémova. Posyp petrželkou.", "Add the pasta, a splash of water, the lemon zest and juice and the parmesan and toss until creamy. Scatter with parsley.", 2, "0 4 5 6"]] },

  { id: "polenta-houby-ragu", n: ["Krémová polenta s houbovým ragú", "Creamy polenta with mushroom ragù"], s: 4, t: 40, d: 1, m: "main", c: "it",
    i: ["cornmeal 200", "milk 500", "water 500", "butter 40", "parmesan 50", "mushrooms 400", "dried_mushrooms 15", "onion 1", "garlic 2", "passata 200", "thyme 0.5tsp", "salt tt", "pepper tt"],
    st: [["Sušené houby namoč do 150 ml horké vody. Na polovině másla osmahni cibuli a česnek, přidej žampiony na plátky a opékej, až se odpaří voda.", "Soak the dried mushrooms in 150 ml of hot water. Fry the onion and garlic in half the butter, add the sliced mushrooms and cook until the liquid evaporates.", 12, "6 3 7 8 5"],
      ["Přidej namočené houby i s vodou, passatu a tymián a 15 minut povař. Osol a opepři.", "Add the soaked mushrooms with their water, the passata and thyme and simmer for 15 minutes. Season.", 15, "6 9 10"],
      ["Mléko s vodou a solí přiveď k varu, za stálého šlehání vsyp polentu a vař podle obalu (5–30 minut) do krémova. Vmíchej zbytek másla a parmazán a podávej s ragú.", "Bring the milk and water to the boil with salt, whisk in the polenta and cook as the packet says (5–30 minutes) until creamy. Stir in the rest of the butter and the parmesan and serve with the ragù.", 15, "1 2 0 3 4"]] },

  { id: "paneer-tikka", n: ["Paneer tikka (indický grilovaný sýr se zeleninou)", "Paneer tikka"], s: 3, t: 40, d: 1, m: "main", c: "in",
    i: ["paneer 400", "greek_yogurt 150", "garam_masala 1tsp", "hot_paprika 1tsp", "turmeric 0.5tsp", "garlic 2", "ginger 10", "lemon 1", "bell_pepper 2", "red_onion 1", "oil 2tbsp", "rice 250"],
    st: [["Jogurt smíchej s kořením, česnekem, zázvorem, citronovou šťávou a olejem. Přidej paneer, papriky a cibuli na velké kostky a nech 30 minut marinovat.", "Mix the yogurt with the spices, garlic, ginger, lemon juice and oil. Add the paneer, peppers and onion in big cubes and marinate for 30 minutes.", 30, "1 2 3 4 5 6 7 10 0 8 9"],
      ["Napíchej na špejle a griluj nebo peč na {230} 15 minut, až se okraje opečou. Podávej s rýží.", "Thread onto skewers and grill or roast at {230} for 15 minutes until charred at the edges. Serve with rice.", 15, "0 11"]] },

  { id: "kure-kesu", n: ["Kuře s kešu ořechy (čínské)", "Cashew chicken"], s: 3, t: 25, d: 1, m: "main", c: "cn",
    i: ["chicken_breast 500", "cashews 80", "bell_pepper 1", "onion 1", "garlic 2", "ginger 10", "soy_sauce 3tbsp", "oyster_sauce 1tbsp", "honey 1tsp", "cornstarch 1tbsp", "oil 2tbsp", "rice 250"],
    st: [["Rýži uvař. Kuře nakrájej na kostky a obal ve škrobu se lžící sójové omáčky. Kešu nasucho opraž.", "Cook the rice. Cube the chicken and coat it in the cornstarch with a spoonful of soy sauce. Toast the cashews in a dry pan.", 15, "11 0 9 6 1"],
      ["Na rozpáleném oleji opeč kuře 4 minuty, přidej cibuli a papriku na kousky, česnek a zázvor a 2 minuty prudce opékej.", "Fry the chicken in hot oil for 4 minutes, add the onion and pepper in pieces, the garlic and ginger and stir-fry hard for 2 minutes.", 7, "10 0 3 2 4 5"],
      ["Přidej zbytek sójové omáčky, ústřicovou omáčku, med a 3 lžíce vody, povař a vmíchej kešu. Podávej s rýží.", "Add the rest of the soy sauce, the oyster sauce, honey and 3 tbsp of water, simmer and stir in the cashews. Serve with rice.", 2, "6 7 8 1"]] },

  { id: "tagine-zelenina-cizrna", n: ["Zeleninový tažín s cizrnou a kuskusem", "Vegetable and chickpea tagine with couscous"], s: 4, t: 50, d: 1, m: "main", c: "me", k: "onepot",
    i: ["chickpeas 400", "carrot 2", "zucchini 1", "sweet_potato 300", "onion 1", "garlic 2", "canned_tomato 400", "cumin 1tsp", "cinnamon 0.5tsp", "turmeric 0.5tsp", "dates 6pc", "olive_oil 2tbsp", "couscous 250", "coriander 2tbsp"],
    st: [["Na oleji osmahni cibuli s česnekem, přidej kmín, skořici a kurkumu a minutu opékej.", "Fry the onion and garlic in the oil, add the cumin, cinnamon and turmeric and fry for a minute.", 6, "11 4 5 7 8 9"],
      ["Přidej mrkev, batáty a cuketu na kusy, rajčata, cizrnu, datle a 300 ml vody a přikryté duste 30 minut.", "Add the carrots, sweet potato and courgette in chunks, the tomatoes, chickpeas, dates and 300 ml of water and braise, covered, for 30 minutes.", 30, "1 3 2 6 0 10"],
      ["Kuskus zalij stejným objemem osolené vroucí vody a nech 5 minut přikrytý, pak prohraň. Podávej s tažínem a koriandrem.", "Pour an equal volume of salted boiling water over the couscous, cover for 5 minutes, then fluff. Serve with the tagine and coriander.", 6, "12 13"]] },

  { id: "spenatove-noky", n: ["Špenátové noky s ricottou a máslem se šalvějí (gnudi)", "Spinach and ricotta gnudi with sage butter"], s: 3, t: 40, d: 2, m: "main", c: "it",
    i: ["ricotta 400", "spinach 300", "parmesan 60", "egg 1", "flour 80", "nutmeg 0.25tsp", "butter 50", "sage 1tsp", "salt tt"],
    st: [["Špenát spař, vymačkej a najemno nasekej. Smíchej s ricottou, polovinou parmazánu, vejcem, muškátem, solí a 3 lžícemi mouky.", "Blanch, squeeze and finely chop the spinach. Mix with the ricotta, half the parmesan, the egg, nutmeg, salt and 3 tbsp of the flour.", 12, "1 0 2 3 5 4"],
      ["Tvoř kuličky velikosti ořechu a obal je ve zbytku mouky. Vař je po dávkách ve vroucí osolené vodě, 2 minuty po vyplavání.", "Shape walnut-sized balls and roll them in the rest of the flour. Cook in batches in salted boiling water, 2 minutes after they float.", 20, "4"],
      ["Máslo rozpusť se šalvějí do oříškova, obal v něm noky a posyp zbytkem parmazánu.", "Melt the butter with the sage until nutty brown, toss the gnudi in it and sprinkle with the rest of the parmesan.", 3, "6 7 2"]] },

  { id: "losos-v-alobalu", n: ["Losos v alobalu se zeleninou a koprem", "Salmon baked in foil with vegetables and dill"], s: 2, t: 30, d: 1, m: "main", c: "int", k: "oven",
    i: ["salmon 350", "zucchini 1", "cherry_tomato 150", "lemon 1", "dill 2tbsp", "olive_oil 2tbsp", "garlic 1", "salt tt", "pepper tt"],
    st: [["Na dva velké kusy alobalu rozlož cuketu na kolečka a rajčátka, navrch lososa, osol, opepři, přidej česnek, kopr, plátky citronu a pokapej olejem.", "Lay the sliced courgette and cherry tomatoes on two large pieces of foil, put the salmon on top, season and add garlic, dill and lemon slices and drizzle with oil.", 8, "1 2 0 6 4 3 5"],
      ["Alobal pevně uzavři a peč na {200} 18–20 minut.", "Seal the foil tightly and bake at {200} for 18–20 minutes.", 20, "0"]] },

  { id: "shish-tavuk", n: ["Kuřecí špízy v jogurtu s paprikou a cibulí (šiš tavuk)", "Shish tavuk: Turkish yogurt chicken skewers"], s: 4, t: 40, d: 1, m: "main", c: "me",
    i: ["chicken_breast 700", "greek_yogurt 150", "tomato_paste 1tbsp", "garlic 3", "lemon 1", "paprika 1tsp", "cumin 0.5tsp", "olive_oil 2tbsp", "bell_pepper 2", "red_onion 1", "pita 4", "salt tt"],
    st: [["Jogurt smíchej s protlakem, česnekem, citronovou šťávou, paprikou, kmínem, olejem a solí. Kuře na kostkách v tom nech aspoň 30 minut.", "Mix the yogurt with the tomato paste, garlic, lemon juice, paprika, cumin, oil and salt. Marinate the cubed chicken in it for at least 30 minutes.", 30, "1 2 3 4 5 6 7 0"],
      ["Napíchej kuře na špízy střídavě s paprikou a cibulí a griluj nebo opékej 10–12 minut, často obracej. Podávej s pitou.", "Thread the chicken onto skewers with the pepper and onion and grill or fry for 10–12 minutes, turning often. Serve with pitta.", 12, "0 8 9 10"]] },

  { id: "pecene-kure-citron", n: ["Celé pečené kuře s citronem, česnekem a tymiánem", "Whole roast chicken with lemon, garlic and thyme"], s: 6, t: 100, d: 1, m: "main", c: "int", k: "classic oven festive",
    i: ["chicken_whole 1600", "lemon 1", "garlic 1pc", "thyme 1tsp", "butter 40", "potato 800", "onion 2", "olive_oil 2tbsp", "salt tt", "pepper tt"],
    st: [["Kuře osol a opepři zevnitř i zvenku, do břicha dej rozpůlený citron, rozpůlenou hlavičku česneku a tymián. Kůži potři máslem.", "Season the chicken inside and out, put the halved lemon, a halved head of garlic and the thyme in the cavity and rub the skin with butter.", 10, "0 1 2 3 4"],
      ["Brambory a cibuli na kusy promíchej s olejem a solí v pekáči, navrch polož kuře.", "Toss the potatoes and onions in chunks with the oil and salt in a roasting tin and set the chicken on top.", 5, "5 6 7"],
      ["Peč na {200} asi 80 minut (u stehna musí šťáva vytékat čirá), v půlce polij výpekem. Nech 10 minut odpočinout.", "Roast at {200} for about 80 minutes (the juice at the thigh must run clear), basting halfway. Rest for 10 minutes.", 85, "0"]] },

  { id: "gratin-brambory-porek", n: ["Bramborový gratin s pórkem a sýrem", "Potato and leek gratin with cheese"], s: 6, t: 75, d: 1, m: "side", c: "fr", k: "oven",
    i: ["potato 1200", "leek 2", "cream 300", "milk 200", "garlic 2", "emmental 120", "butter 20", "nutmeg 0.25tsp", "salt tt", "pepper tt"],
    st: [["Brambory nakrájej na tenké plátky, pórek na kolečka. Smetanu s mlékem, česnekem, muškátem, solí a pepřem zahřej.", "Slice the potatoes thinly and the leeks into rings. Heat the cream with the milk, garlic, nutmeg, salt and pepper.", 12, "0 1 2 3 4 7"],
      ["Vymazanou mísu vrstvi bramborami, pórkem a sýrem, zalij smetanou a navrch dej zbytek sýra.", "Layer the potatoes, leeks and cheese in a buttered dish, pour over the cream and finish with cheese.", 8, "6 0 1 5 2"],
      ["Peč přikryté alobalem na {180} 40 minut, pak odkryté 15 minut dozlatova.", "Bake covered with foil at {180} for 40 minutes, then uncovered for 15 minutes until golden.", 55, "0"]] },

  { id: "celerove-pyre", n: ["Celerové pyré s máslem", "Celeriac purée with butter"], s: 4, t: 30, d: 1, m: "side", c: "fr",
    i: ["celeriac 700", "potato 200", "milk 150", "butter 40", "nutmeg 0.25tsp", "salt tt", "pepper tt"],
    st: [["Celer a brambory oloupej, nakrájej na kostky a uvař v osolené vodě doměkka (20 minut). Sceď.", "Peel and cube the celeriac and potatoes and boil in salted water until soft (20 minutes). Drain.", 22, "0 1"],
      ["Rozmixuj s horkým mlékem, máslem a muškátem dohladka a osol, opepři. Hodí se ke steaku, kachně a zvěřině.", "Blend with the hot milk, butter and nutmeg until smooth and season. Goes with steak, duck and game.", 4, "2 3 4"]] },

  { id: "nakladana-cervena-cibule", n: ["Rychle nakládaná červená cibule", "Quick pickled red onions"], s: 8, t: 15, d: 1, m: "side", c: "mx", k: "nocook mealprep",
    i: ["red_onion 2", "vinegar 120", "water 120", "sugar 1tbsp", "salt 1tsp", "allspice 3?"],
    st: [["Cibuli nakrájej na tenké půlkroužky a dej do sklenice.", "Slice the onions into thin half-rings and put them in a jar.", 4, "0"],
      ["Ocet s vodou, cukrem, solí (a novým kořením) přiveď k varu a zalij cibuli. Po 30 minutách je hotová, v lednici vydrží 2 týdny. Na tacos, burgery a saláty.", "Bring the vinegar, water, sugar, salt (and allspice) to the boil and pour over the onions. Ready in 30 minutes; keeps for 2 weeks in the fridge. For tacos, burgers and salads.", 5, "1 2 3 4 5 0"]] },

  { id: "cuketa-grilovana-mata", n: ["Grilovaná cuketa s mátou, citronem a fetou", "Grilled courgette with mint, lemon and feta"], s: 4, t: 20, d: 1, m: "side", c: "gr",
    i: ["zucchini 3", "olive_oil 3tbsp", "lemon 1", "mint 2tbsp", "feta 80", "garlic 1", "salt tt", "pepper tt"],
    st: [["Cukety nakrájej podélně na plátky 5 mm, potři olejem a griluj nebo opékej na rozpálené pánvi 2 minuty z každé strany.", "Slice the courgettes lengthways 5 mm thick, brush with oil and grill or sear in a very hot pan for 2 minutes a side.", 12, "0 1"],
      ["Rozlož na talíř, zalij zbytkem oleje s citronem a prolisovaným česnekem, osol, opepři a posyp mátou a rozdrobenou fetou.", "Lay on a plate, drizzle with the rest of the oil mixed with the lemon and crushed garlic, season and scatter with mint and crumbled feta.", 3, "1 2 5 3 4"]] },

  { id: "kuskus-bylinky-citron", n: ["Kuskus s bylinkami, citronem a mandlemi", "Herby lemon couscous with almonds"], s: 4, t: 15, d: 1, m: "side", c: "me",
    i: ["couscous 250", "veg_stock 300", "lemon 1", "parsley 3tbsp", "mint 2tbsp", "almonds 40", "olive_oil 2tbsp", "salt tt"],
    st: [["Kuskus zalij horkým vývarem, přikryj a nech 5 minut nabobtnat. Prohraň vidličkou.", "Pour the hot stock over the couscous, cover and leave to swell for 5 minutes. Fluff with a fork.", 6, "0 1"],
      ["Vmíchej citronovou kůru a šťávu, olej, nasekané bylinky a opražené mandle a osol.", "Stir in the lemon zest and juice, the oil, chopped herbs and toasted almonds and salt.", 4, "2 6 3 4 5"]] },

  { id: "hrachove-pyre-mata", n: ["Hrachové pyré s mátou a máslem", "Crushed peas with mint and butter"], s: 4, t: 10, d: 1, m: "side", c: "uk", k: "kids",
    i: ["peas 500", "butter 30", "mint 1tbsp", "lemon 0.5", "salt tt", "pepper tt"],
    st: [["Hrášek vař v osolené vodě 3 minuty a sceď.", "Boil the peas in salted water for 3 minutes and drain.", 4, "0"],
      ["Nahrubo rozmačkej s máslem, mátou a citronovou šťávou, osol a opepři. Patří k rybě s hranolky.", "Roughly crush with the butter, mint and lemon juice and season. It belongs with fish and chips.", 2, "1 2 3"]] },

  { id: "pecena-repa-balzamiko", n: ["Pečená červená řepa s balzamikem a tymiánem", "Roast beetroot with balsamic and thyme"], s: 4, t: 60, d: 1, m: "side", c: "int", k: "oven",
    i: ["beetroot 800", "olive_oil 2tbsp", "balsamic 2tbsp", "honey 1tsp", "thyme 1tsp", "walnuts 30?", "salt tt"],
    st: [["Řepu oloupej, nakrájej na měsíčky, promíchej s olejem, tymiánem a solí a peč na {200} 40–45 minut doměkka.", "Peel the beetroot, cut into wedges, toss with the oil, thyme and salt and roast at {200} for 40–45 minutes until tender.", 45, "0 1 4"],
      ["Promíchej s octem a medem a podle chuti posyp ořechy.", "Toss with the vinegar and honey and scatter with walnuts if you like.", 2, "2 3 5"]] },
];
