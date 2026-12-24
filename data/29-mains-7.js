// Seventh round of mains: highly rated classics that were still missing from the biggest cuisines
// (Czech, Italian, Mexican, Indian, American, French, Middle Eastern). Own texts, traditional proportions.
export default [
  // ——— Czech ———
  { id: "veprova-panenka-houby", n: ["Vepřová panenka na houbách se smetanou", "Pork tenderloin with mushroom cream sauce"], s: 4, t: 40, d: 2, m: "main", c: "cz", k: "festive",
    i: ["pork_loin 700", "mushrooms 300", "onion 1", "cooking_cream 200", "butter 30", "oil 1tbsp", "thyme 0.5tsp", "white_wine 80?", "parsley 1tbsp", "salt tt", "pepper tt"],
    st: [["Panenku očisti, osol, opepři a na oleji ji ze všech stran zprudka opeč. Dej ji do trouby na {180} na 12–15 minut, pak nech 5 minut odpočinout.", "Trim the tenderloin, season and sear it on all sides in the oil. Put it in the oven at {180} for 12–15 minutes, then rest for 5 minutes.", 22, "0 5"],
      ["Na stejné pánvi rozpusť máslo, osmahni cibuli, přidej houby a tymián a opékej, až se odpaří voda. Podlij vínem.", "Melt the butter in the same pan, fry the onion, add the mushrooms and thyme and cook until the liquid evaporates. Add the wine.", 10, "4 2 1 6 7"],
      ["Přilij smetanu a povař do krémova. Maso nakrájej na medailonky, přelij omáčkou a posyp petrželkou. Podávej s bramborovou kaší nebo knedlíkem.", "Pour in the cream and simmer until creamy. Slice the pork into medallions, spoon over the sauce and scatter with parsley. Serve with mashed potatoes or dumplings.", 5, "3 0 8"]],
    x: ["Uvnitř má zůstat lehce růžová (63 °C).", "It should stay slightly pink inside (63 °C)."] },

  { id: "kureci-stehna-med-horcice", n: ["Kuřecí stehna pečená s medem, česnekem a hořčicí", "Honey, garlic and mustard roast chicken thighs"], s: 4, t: 50, d: 1, m: "main", c: "cz", k: "oven kids budget",
    i: ["chicken_thigh_skin 1000", "honey 3tbsp", "mustard 2tbsp", "garlic 4", "soy_sauce 1tbsp", "paprika 1tsp", "oil 1tbsp", "potato 800", "rosemary 1tsp", "salt tt"],
    st: [["Smíchej med, hořčici, prolisovaný česnek, sójovou omáčku, papriku a olej. Stehna v marinádě obal a osol.", "Mix the honey, mustard, crushed garlic, soy sauce, paprika and oil. Coat the thighs in the marinade and salt them.", 5, "1 2 3 4 5 6 0"],
      ["Brambory nakrájej na měsíčky, osol, posyp rozmarýnem a rozlož do pekáče, navrch dej stehna kůží nahoru.", "Cut the potatoes into wedges, salt, sprinkle with rosemary and spread in a roasting tin with the thighs on top, skin-side up.", 5, "7 8 0"],
      ["Peč na {200} 40–45 minut, v půlce potři šťávou z pekáče, až je kůže lesklá a tmavá.", "Roast at {200} for 40–45 minutes, basting with the pan juices halfway, until the skin is glossy and dark.", 45, "0"]] },

  { id: "plnene-cukety", n: ["Plněné cukety s mletým masem a sýrem", "Courgettes stuffed with mince and cheese"], s: 4, t: 55, d: 1, m: "main", c: "int", k: "oven",
    i: ["zucchini 4", "beef_mince 400", "onion 1", "garlic 2", "passata 300", "oregano 1tsp", "mozzarella 125", "parmesan 30", "olive_oil 1tbsp", "salt tt", "pepper tt"],
    st: [["Cukety podélně rozpul a lžičkou vydlab dužinu, nech 1 cm silnou stěnu. Dužinu nasekej.", "Halve the courgettes lengthways and scoop out the flesh, leaving a 1 cm wall. Chop the flesh.", 8, "0"],
      ["Na oleji osmahni cibuli s česnekem, přidej maso a opeč do sypka. Přidej dužinu, polovinu passaty a oregano, osol, opepři a 5 minut povař.", "Fry the onion and garlic in the oil, add the mince and brown it. Add the courgette flesh, half the passata and the oregano, season and simmer for 5 minutes.", 12, "8 2 3 1 0 4 5"],
      ["Zbytek passaty nalij do zapékací mísy, cukety naplň masem, posyp mozzarellou a parmazánem a peč na {200} 25 minut.", "Pour the rest of the passata into a baking dish, fill the courgettes with the meat, top with mozzarella and parmesan and bake at {200} for 25 minutes.", 25, "4 0 6 7"]] },

  { id: "hovezi-zavitky", n: ["Hovězí závitky s okurkou, slaninou a vejcem", "Beef rolls with gherkin and bacon"], s: 4, t: 120, d: 2, m: "main", c: "cz", k: "classic",
    i: ["beef_round 700", "bacon 100", "pickles 4pc", "egg 2", "mustard 2tbsp", "onion 2", "flour 2tbsp", "tomato_paste 1tbsp", "beef_stock 500", "oil 2tbsp", "salt tt", "pepper tt"],
    st: [["Vejce uvař natvrdo. Maso nakrájej na 4 plátky, naklepej, osol, opepři a potři hořčicí. Na každý dej plátek slaniny, čtvrtku okurky a vejce a pevně zaroluj, sepni párátky.", "Hard-boil the eggs. Cut the beef into 4 slices, pound them thin, season and spread with mustard. Lay a slice of bacon, a quarter of gherkin and egg on each and roll up tightly, securing with cocktail sticks.", 20, "3 0 4 1 2"],
      ["Závitky obal v mouce a na oleji ze všech stran opeč. Přidej cibuli, nech ji zezlátnout, vmíchej protlak a zalij vývarem.", "Dust the rolls in flour and brown them all over in the oil. Add the onions, let them colour, stir in the tomato paste and pour in the stock.", 12, "6 9 5 7 8"],
      ["Přikryté duš 1,5 hodiny doměkka. Šťávu rozmixuj nebo propasíruj a dochuť. Podávej s rýží nebo knedlíkem.", "Braise, covered, for 1½ hours until tender. Blend or sieve the sauce and season. Serve with rice or dumplings.", 90, "8 0"]] },

  // ——— Italy ———
  { id: "fettuccine-alfredo", n: ["Fettuccine Alfredo (těstoviny s máslem a parmazánem)", "Fettuccine Alfredo"], s: 3, t: 20, d: 1, m: "main", c: "it", k: "kids",
    i: ["pasta 350", "butter 60", "parmesan 100", "pepper tt", "salt tt"],
    st: [["Těstoviny uvař v osolené vodě o minutu kratší dobu, než píše obal. Schovej si hrnek vody z těstovin.", "Cook the pasta in salted water for a minute less than the packet says. Keep a cup of the pasta water.", 12, "0"],
      ["Ve velké pánvi rozpusť máslo, přidej těstoviny a půl hrnku vody a mimo oheň postupně vmíchávej najemno nastrouhaný parmazán, dokud nevznikne hladká krémová omáčka. Opepři a podávej hned.", "Melt the butter in a large pan, add the pasta and half a cup of the water and, off the heat, toss in the finely grated parmesan a little at a time until you have a smooth, creamy sauce. Add pepper and serve at once.", 4, "1 0 2 3"]],
    x: ["Původní římská verze je bez smetany: krém udělá jen máslo, sýr a voda z těstovin.", "The original Roman version has no cream: butter, cheese and pasta water make the sauce."] },

  { id: "pasta-al-forno", n: ["Pasta al forno (zapečené těstoviny s ragú a mozzarellou)", "Pasta al forno: baked pasta with ragù"], s: 6, t: 80, d: 1, m: "main", c: "it", k: "oven mealprep",
    i: ["pasta 500", "beef_mince 500", "onion 1", "carrot 1", "garlic 2", "passata 700", "mozzarella 250", "parmesan 60", "olive_oil 2tbsp", "basil 1tbsp", "salt tt", "pepper tt"],
    st: [["Na oleji osmahni nadrobno nakrájenou cibuli a mrkev s česnekem, přidej maso a opeč. Zalij passatou, osol, opepři a 30 minut nech táhnout.", "Fry the finely chopped onion and carrot with the garlic in the oil, add the mince and brown it. Add the passata, season and simmer for 30 minutes.", 40, "8 2 3 4 1 5"],
      ["Těstoviny (penne nebo rigatoni) uvař o 3 minuty kratší dobu, sceď a promíchej s ragú a bazalkou.", "Cook the pasta (penne or rigatoni) 3 minutes short of the packet time, drain and mix with the ragù and basil.", 12, "0 9"],
      ["Polovinu dej do zapékací mísy, rozlož plátky mozzarelly, přidej zbytek, posyp parmazánem a peč na {200} 25 minut.", "Put half in a baking dish, lay over slices of mozzarella, add the rest, sprinkle with parmesan and bake at {200} for 25 minutes.", 25, "6 7"]] },

  { id: "pasta-primavera", n: ["Pasta primavera (těstoviny s jarní zeleninou)", "Pasta primavera with spring vegetables"], s: 4, t: 25, d: 1, m: "main", c: "it", k: "",
    i: ["pasta 350", "broccoli 200", "peas 150", "zucchini 1", "cherry_tomato 200", "garlic 2", "olive_oil 3tbsp", "lemon 1", "parmesan 50", "basil 2tbsp", "salt tt", "pepper tt"],
    st: [["Těstoviny uvař v osolené vodě; poslední 3 minuty k nim přidej brokolici a hrášek. Schovej hrnek vody.", "Cook the pasta in salted water; add the broccoli and peas for the last 3 minutes. Keep a cup of the water.", 12, "0 1 2"],
      ["Na oleji osmahni česnek, přidej cuketu na půlměsíčky a rajčátka a 4 minuty opékej.", "Fry the garlic in the oil, add the courgette in half-moons and the cherry tomatoes and cook for 4 minutes.", 5, "6 5 3 4"],
      ["Přidej těstoviny se zeleninou, trochu vody, citronovou kůru a šťávu a parmazán a promíchej. Posyp bazalkou.", "Add the pasta and veg, a splash of water, the lemon zest and juice and the parmesan and toss. Scatter with basil.", 2, "0 7 8 9"]] },

  { id: "pizzaiola", n: ["Bistecca alla pizzaiola (plátky hovězího v rajčatech s oreganem)", "Beef pizzaiola: steaks in tomato and oregano"], s: 4, t: 40, d: 1, m: "main", c: "it", k: "onepot",
    i: ["beef_round 600", "canned_tomato 400", "garlic 3", "oregano 1tsp", "capers 1tbsp", "olives 40", "olive_oil 3tbsp", "basil 1tbsp", "bread 4", "salt tt", "pepper tt"],
    st: [["Maso nakrájej na tenké plátky, osol a opepři a na oleji je zprudka opeč 1 minutu z každé strany. Vyndej.", "Cut the beef into thin slices, season and sear in the oil for a minute a side. Lift out.", 6, "0 6"],
      ["Na stejném oleji osmahni česnek, přidej rajčata, oregano, kapary a olivy a 15 minut povař.", "Fry the garlic in the same oil, add the tomatoes, oregano, capers and olives and simmer for 15 minutes.", 16, "2 1 3 4 5"],
      ["Vrať maso a 5 minut v omáčce prohřej. Posyp bazalkou a podávej s chlebem na vytírání.", "Return the beef and heat through in the sauce for 5 minutes. Scatter with basil and serve with bread for mopping.", 5, "0 7 8"]] },

  // ——— Mexico ———
  { id: "carne-asada", n: ["Carne asada (mexický grilovaný steak s limetkou a koriandrem)", "Carne asada: Mexican grilled steak"], s: 4, t: 40, d: 1, m: "main", c: "mx", k: "",
    i: ["beef_steak 800", "lime 2", "orange 1", "garlic 3", "cumin 1tsp", "chilli 1", "coriander 4tbsp", "oil 2tbsp", "tortilla 8", "onion 1", "salt tt"],
    st: [["Smíchej šťávu z limet a pomeranče, česnek, kmín, nasekané chilli, polovinu koriandru, olej a sůl. Maso v marinádě nech 30 minut (nebo až 4 hodiny v lednici).", "Mix the lime and orange juice, garlic, cumin, chopped chilli, half the coriander, the oil and salt. Marinate the steak for 30 minutes (or up to 4 hours in the fridge).", 30, "1 2 3 4 5 6 7 0"],
      ["Griluj nebo opeč na rozpálené pánvi 3–4 minuty z každé strany, nech 5 minut odpočinout a nakrájej proti vláknům na tenké plátky.", "Grill or sear in a very hot pan for 3–4 minutes a side, rest for 5 minutes and slice thinly against the grain.", 13, "0"],
      ["Podávej v teplých tortillách s nasekanou cibulí, zbytkem koriandru a limetkou.", "Serve in warm tortillas with chopped onion, the rest of the coriander and lime.", 3, "8 9 6 1"]] },

  { id: "chiles-rellenos", n: ["Chiles rellenos (plněné papriky se sýrem v těstíčku)", "Chiles rellenos: cheese-stuffed peppers in batter"], s: 4, t: 60, d: 2, m: "main", c: "mx", k: "",
    i: ["bell_pepper 4", "cheddar 200", "egg 3", "flour 50", "canned_tomato 400", "onion 0.5", "garlic 1", "chilli 1", "oil 400~", "salt tt"],
    st: [["Papriky opeč nad plamenem nebo pod grilem, až zčernají, nech zapařit pod pokličkou a oloupej. Z boku je nařízni, vyndej semínka a naplň sýrem.", "Char the peppers over a flame or under the grill until blackened, let them steam under a lid and peel. Slit them down the side, remove the seeds and fill with cheese.", 20, "0 1"],
      ["Rajčata rozmixuj s cibulí, česnekem a chilli, osol a 10 minut povař na řídkou omáčku.", "Blend the tomatoes with the onion, garlic and chilli, salt and simmer for 10 minutes into a thin sauce.", 12, "4 5 6 7"],
      ["Bílky ušlehej na tuhý sníh a vmíchej žloutky. Papriky obal v mouce, pak v těstíčku a smaž v oleji 2 minuty z každé strany dozlatova. Podávej v omáčce.", "Whisk the egg whites to stiff peaks and fold in the yolks. Dust the peppers in flour, dip in the batter and fry in the oil for 2 minutes a side until golden. Serve in the sauce.", 15, "2 3 0 8 4"]],
    x: ["V Mexiku se dělají z papriček poblano; obyčejné papriky jsou jemnější.", "In Mexico they're made with poblano chillies; bell peppers are milder."] },

  { id: "kure-mole", n: ["Kuře v mole (pikantní omáčka s čokoládou, zjednodušené mole poblano)", "Chicken in mole sauce (simplified mole poblano)"], s: 4, t: 70, d: 2, m: "main", c: "mx", k: "festive",
    i: ["chicken_thigh 800", "onion 1", "garlic 3", "canned_tomato 400", "chocolate 40", "peanut_butter 2tbsp", "raisins 30", "chilli_flakes 2tsp", "smoked_paprika 1tbsp", "cumin 1tsp", "cinnamon 0.5tsp", "chicken_stock 400", "oil 2tbsp", "sesame 1tbsp", "rice 300"],
    st: [["Na oleji osmahni cibuli a česnek, přidej chilli, papriku, kmín a skořici a minutu opékej. Přidej rajčata, rozinky, arašídové máslo a vývar a 15 minut povař.", "Fry the onion and garlic in the oil, add the chilli, paprika, cumin and cinnamon and fry for a minute. Add the tomatoes, raisins, peanut butter and stock and simmer for 15 minutes.", 20, "12 1 2 7 8 9 10 3 6 5 11"],
      ["Rozmixuj dohladka a vmíchej nalámanou čokoládu. Vlož kuře a přikryté duš 35 minut.", "Blend until smooth and stir in the broken chocolate. Add the chicken and braise, covered, for 35 minutes.", 35, "4 0"],
      ["Rýži uvař. Kuře podávej v omáčce, posypané opraženým sezamem, s rýží a tortillami.", "Cook the rice. Serve the chicken in the sauce, scattered with toasted sesame, with rice and tortillas.", 15, "14 13"]] },

  // ——— India ———
  { id: "vindaloo", n: ["Vindaloo (goanské pálivé vepřové kari s octem)", "Pork vindaloo"], s: 4, t: 120, d: 2, m: "main", c: "in", k: "",
    i: ["pork_shoulder 800", "wine_vinegar 60", "chilli_flakes 1tbsp", "hot_paprika 2tsp", "cumin 1tsp", "cinnamon 0.5tsp", "cloves 4", "pepper 1tsp", "garlic 6", "ginger 30", "onion 2", "tomato 2", "oil 3tbsp", "brown_sugar 1tsp", "rice 300"],
    st: [["Rozmixuj ocet, chilli, papriku, kmín, skořici, hřebíček, pepř, česnek a zázvor na pastu. Maso nakrájej na kostky a nech v ní aspoň 2 hodiny (nejlépe přes noc).", "Blend the vinegar, chilli, paprika, cumin, cinnamon, cloves, pepper, garlic and ginger into a paste. Cube the pork and marinate it in the paste for at least 2 hours (best overnight).", 15, "1 2 3 4 5 6 7 8 9 0"],
      ["Na oleji osmahni cibuli dozlatova, přidej maso i s marinádou a rajčata a 5 minut opékej.", "Fry the onions in the oil until golden, add the pork with its marinade and the tomatoes and fry for 5 minutes.", 15, "12 10 0 11"],
      ["Podlij 300 ml vody, přidej cukr, osol a přikryté duš 1,5 hodiny doměkka. Podávej s rýží.", "Add 300 ml of water and the sugar, salt and braise, covered, for 1½ hours until tender. Serve with rice.", 90, "13 14"]] },

  { id: "baingan-bharta", n: ["Baingan bharta (indický pečený lilek s rajčaty a kořením)", "Baingan bharta: Indian smoky aubergine"], s: 4, t: 50, d: 1, m: "main", c: "in", k: "budget",
    i: ["eggplant 3", "onion 1", "tomato 3", "garlic 3", "ginger 15", "chilli 1", "cumin 1tsp", "turmeric 0.5tsp", "garam_masala 1tsp", "oil 3tbsp", "coriander 2tbsp", "salt tt"],
    st: [["Lilky propíchej vidličkou a peč nad plamenem nebo pod grilem 20–25 minut, obracej, až jsou úplně měkké a slupka černá. Nech vychladnout, oloupej a dužinu rozmačkej.", "Prick the aubergines and roast them over a flame or under the grill for 20–25 minutes, turning, until completely soft and the skin is black. Let them cool, peel and mash the flesh.", 25, "0"],
      ["Na oleji opraž kmín, přidej cibuli a osmahni dozlatova, pak česnek, zázvor a chilli. Přidej rajčata a kurkumu a 8 minut duš.", "Fry the cumin in the oil, add the onion and fry until golden, then the garlic, ginger and chilli. Add the tomatoes and turmeric and cook for 8 minutes.", 15, "9 6 1 3 4 5 2 7"],
      ["Vmíchej lilek a garam masalu, osol a 5 minut povař. Posyp koriandrem a podávej s chlebem naan nebo rýží.", "Stir in the aubergine and garam masala, salt and cook for 5 minutes. Scatter with coriander and serve with naan or rice.", 5, "0 8 10"]] },

  { id: "saag-aloo", n: ["Saag aloo (indické brambory se špenátem)", "Saag aloo: Indian spinach and potatoes"], s: 4, t: 35, d: 1, m: "main", c: "in", k: "onepot budget",
    i: ["potato 700", "spinach 400", "onion 1", "garlic 3", "ginger 15", "cumin 1tsp", "turmeric 0.5tsp", "garam_masala 1tsp", "chilli 1", "oil 3tbsp", "salt tt"],
    st: [["Brambory nakrájej na kostky a 8 minut předvař v osolené vodě. Sceď.", "Cube the potatoes and par-boil them in salted water for 8 minutes. Drain.", 10, "0"],
      ["Na oleji opraž kmín, přidej cibuli, česnek, zázvor a chilli a osmahni. Přidej kurkumu a brambory a opékej 10 minut, až chytnou barvu.", "Fry the cumin in the oil, add the onion, garlic, ginger and chilli and fry. Add the turmeric and potatoes and fry for 10 minutes until they colour.", 14, "9 5 2 3 4 8 6 0"],
      ["Přidej špenát po hrstech, nech zavadnout, vmíchej garam masalu a osol.", "Add the spinach a handful at a time, let it wilt, stir in the garam masala and salt.", 4, "1 7"]] },

  { id: "dal-makhani", n: ["Dal makhani (indická krémová černá čočka s máslem)", "Dal makhani: creamy buttery lentils"], s: 6, t: 100, d: 2, m: "main", c: "in", k: "festive",
    i: ["lentils 250", "kidney_beans 240", "butter 60", "cream 100", "onion 1", "garlic 4", "ginger 20", "tomato_paste 2tbsp", "canned_tomato 200", "garam_masala 1tsp", "hot_paprika 1tsp", "cumin 1tsp", "water 1200", "salt tt"],
    st: [["Čočku (nejlépe černou) namoč na 4 hodiny a uvař ve vodě doměkka, asi 40 minut.", "Soak the lentils (black ones are best) for 4 hours and boil them in the water until soft, about 40 minutes.", 40, "0 12"],
      ["Na polovině másla opraž kmín, přidej cibuli, česnek a zázvor, pak protlak, rajčata, papriku a garam masalu a 5 minut povař.", "Fry the cumin in half the butter, add the onion, garlic and ginger, then the tomato paste, tomatoes, paprika and garam masala and cook for 5 minutes.", 12, "2 11 4 5 6 7 8 10 9"],
      ["Přidej k čočce s fazolemi a velmi pomalu nech táhnout 45 minut, často míchej a trochu čočky rozmačkej. Vmíchej zbytek másla a smetanu a osol.", "Add to the lentils with the beans and simmer very gently for 45 minutes, stirring often and crushing some of the lentils. Stir in the rest of the butter and the cream and salt.", 45, "1 0 2 3"]] },

  // ——— United States ———
  { id: "sloppy-joes", n: ["Sloppy Joes (americké housky s omáčkou z mletého masa)", "Sloppy Joes"], s: 4, t: 30, d: 1, m: "main", c: "us", k: "kids budget",
    i: ["beef_mince 500", "onion 1", "bell_pepper 1", "garlic 2", "ketchup 150", "tomato_paste 1tbsp", "worcester 1tbsp", "mustard 1tbsp", "brown_sugar 1tbsp", "burger_bun 4", "oil 1tbsp", "salt tt"],
    st: [["Na oleji osmahni cibuli a papriku na kostičky, přidej česnek a maso a opeč do sypka.", "Fry the diced onion and pepper in the oil, add the garlic and mince and brown it.", 10, "10 1 2 3 0"],
      ["Přidej kečup, protlak, worcester, hořčici, cukr a 100 ml vody a 10 minut povař do husta.", "Add the ketchup, tomato paste, Worcestershire sauce, mustard, sugar and 100 ml of water and simmer for 10 minutes until thick.", 10, "4 5 6 7 8"],
      ["Housky opeč a naplň je směsí. Podávej s okurkami nebo coleslawem.", "Toast the buns and fill them with the mixture. Serve with pickles or coleslaw.", 3, "9"]] },

  { id: "philly-cheesesteak", n: ["Philly cheesesteak (bageta s hovězím, cibulí a sýrem)", "Philly cheesesteak"], s: 2, t: 25, d: 1, m: "main", c: "us", k: "",
    i: ["beef_steak 350", "onion 1", "bell_pepper 1", "cheddar 80", "baguette 250", "oil 2tbsp", "salt tt", "pepper tt"],
    st: [["Steak dej na 30 minut do mrazáku a pak ho nakrájej na co nejtenčí plátky. Cibuli a papriku nakrájej na proužky.", "Freeze the steak for 30 minutes, then slice it as thinly as you can. Slice the onion and pepper into strips.", 35, "0 1 2"],
      ["Na polovině oleje opékej cibuli s paprikou 8 minut doměkka, odsuň. Na zbytku oleje zprudka opeč maso, osol, opepři a smíchej se zeleninou.", "Fry the onion and pepper in half the oil for 8 minutes until soft and push aside. Sear the beef hard in the rest of the oil, season and mix with the veg.", 12, "5 1 2 0"],
      ["Rozděl na dvě hromádky, navrch dej sýr, přikryj a nech rozpustit. Lopatkou přendej do rozkrojené bagety.", "Divide into two piles, lay the cheese on top, cover and let it melt. Slide into the split baguettes with a spatula.", 3, "3 4"]] },

  { id: "gumbo", n: ["Gumbo (louisianský hustý guláš s kuřetem, klobásou a krevetami)", "Gumbo: chicken, sausage and shrimp"], s: 6, t: 110, d: 3, m: "main", c: "us", k: "festive onepot",
    i: ["chicken_thigh 600", "sausage 250", "shrimp 300", "flour 80", "oil 80", "onion 1", "bell_pepper 1", "celery 2", "garlic 4", "chicken_stock 1500", "canned_tomato 200", "thyme 1tsp", "bay_leaf 2", "hot_paprika 1tsp", "rice 400", "spring_onion 3"],
    st: [["V těžkém hrnci na oleji opékej mouku za stálého míchání 25–30 minut, až je jíška tmavě hnědá jako čokoláda (nesmí se připálit).", "In a heavy pot, cook the flour in the oil, stirring constantly, for 25–30 minutes until the roux is as dark as chocolate (don't let it burn).", 30, "3 4"],
      ["Přidej cibuli, papriku a celer na kostičky a česnek a 5 minut opékej. Postupně vmíchej vývar, přidej rajčata, tymián, bobkový list a papriku.", "Add the diced onion, pepper and celery and the garlic and fry for 5 minutes. Stir in the stock gradually, then add the tomatoes, thyme, bay leaves and paprika.", 8, "5 6 7 8 9 10 11 12 13"],
      ["Přidej kuře na kousky a klobásu na kolečka a 45 minut nech táhnout. Krevety přidej na posledních 5 minut. Podávej na rýži, posypané jarní cibulkou.", "Add the chicken in pieces and the sliced sausage and simmer for 45 minutes. Add the shrimp for the last 5 minutes. Serve over rice, scattered with spring onion.", 50, "0 1 2 14 15"]] },

  { id: "buffalo-kvetak", n: ["Buffalo květák (pečený květák v pálivé omáčce s nivovým dipem)", "Buffalo cauliflower with blue cheese dip"], s: 3, t: 40, d: 1, m: "main", c: "us", k: "oven",
    i: ["cauliflower 900", "flour 80", "milk 120", "garlic 1", "smoked_paprika 1tsp", "hot_paprika 1tsp", "butter 40", "vinegar 1tbsp", "chilli_flakes 1tsp", "blue_cheese 80", "sour_cream 120", "celery 2", "salt tt"],
    st: [["Květák rozeber na růžičky. Mouku rozmíchej s mlékem, česnekem, uzenou paprikou a solí na hustší těstíčko a růžičky v něm obal.", "Break the cauliflower into florets. Whisk the flour with the milk, garlic, smoked paprika and salt into a thick batter and coat the florets in it.", 8, "0 1 2 3 4"],
      ["Rozlož na plech s papírem a peč na {220} 20 minut. Mezitím rozpusť máslo s pálivou paprikou, chilli a octem.", "Spread on a lined tray and bake at {220} for 20 minutes. Meanwhile melt the butter with the hot paprika, chilli and vinegar.", 20, "0 6 5 8 7"],
      ["Květák promíchej s omáčkou a peč dalších 10 minut. Nivu rozmačkej se zakysanou smetanou na dip. Podávej s řapíkatým celerem.", "Toss the cauliflower in the sauce and bake for 10 more minutes. Mash the blue cheese with the sour cream for a dip. Serve with celery sticks.", 10, "0 9 10 11"]] },

  // ——— France ———
  { id: "hachis-parmentier", n: ["Hachis Parmentier (francouzské zapečené maso pod bramborovou kaší)", "Hachis Parmentier"], s: 6, t: 70, d: 1, m: "main", c: "fr", k: "classic oven kids",
    i: ["beef_mince 600", "potato 1200", "onion 1", "carrot 1", "garlic 2", "tomato_paste 1tbsp", "thyme 0.5tsp", "milk 200", "butter 60", "emmental 80", "nutmeg 0.25tsp", "oil 1tbsp", "salt tt", "pepper tt"],
    st: [["Brambory uvař doměkka, rozmačkej s horkým mlékem, polovinou másla a muškátem a osol.", "Boil the potatoes until soft and mash with the hot milk, half the butter and the nutmeg, and salt.", 25, "1 7 8 10"],
      ["Na oleji osmahni cibuli, mrkev a česnek, přidej maso, opeč ho, vmíchej protlak a tymián, podlij troškou vody a 10 minut povař. Osol a opepři.", "Fry the onion, carrot and garlic in the oil, add the mince and brown it, stir in the tomato paste and thyme, add a splash of water and simmer for 10 minutes. Season.", 18, "11 2 3 4 0 5 6"],
      ["Maso dej do zapékací mísy, navrch rozetři kaši, posyp sýrem a kousky másla a peč na {200} 25 minut dozlatova.", "Put the meat in a baking dish, spread the mash over it, sprinkle with cheese and dot with butter and bake at {200} for 25 minutes until golden.", 25, "0 1 9 8"]] },

  { id: "kureci-blanquette", n: ["Kuřecí blanquette (kuře v bílé omáčce s houbami)", "Chicken blanquette: chicken in a creamy white sauce"], s: 4, t: 70, d: 2, m: "main", c: "fr", k: "classic",
    i: ["chicken_thigh 800", "carrot 2", "onion 1", "mushrooms 250", "butter 40", "flour 2tbsp", "cream 150", "egg_yolk 1", "lemon 0.5", "bay_leaf 1", "thyme 0.5tsp", "water 900", "rice 300", "salt tt"],
    st: [["Kuře dej do hrnce s vodou, mrkví, cibulí, bobkovým listem a tymiánem, osol a 40 minut jemně vař. Vývar sceď a schovej.", "Put the chicken in a pot with the water, carrots, onion, bay leaf and thyme, salt and simmer gently for 40 minutes. Strain and keep the broth.", 40, "0 11 1 2 9 10"],
      ["Rýži uvař. Houby na másle opeč a vyndej. Na zbytku másla zpěň mouku a postupně vmíchej 500 ml vývaru, 5 minut povař.", "Cook the rice. Fry the mushrooms in the butter and lift out. Cook the flour in the rest of the butter and gradually whisk in 500 ml of the broth; simmer for 5 minutes.", 15, "12 3 4 5 11"],
      ["Smetanu rozšlehej se žloutkem a citronovou šťávou, vmíchej do omáčky (už nevař). Přidej kuře, mrkev a houby a podávej s rýží.", "Whisk the cream with the yolk and lemon juice and stir into the sauce (don't let it boil again). Add the chicken, carrots and mushrooms and serve with rice.", 4, "6 7 8 0 1 3"]] },

  { id: "tartiflette", n: ["Tartiflette (savojské zapečené brambory se slaninou a sýrem)", "Tartiflette: Savoyard potato, bacon and cheese bake"], s: 4, t: 60, d: 1, m: "main", c: "fr", k: "festive oven",
    i: ["waxy_potato 1000", "bacon 200", "onion 1", "white_wine 100", "hermelin 2", "cream 100", "garlic 1", "pepper tt"],
    st: [["Brambory uvař ve slupce téměř doměkka, oloupej a nakrájej na plátky.", "Boil the potatoes in their skins until almost tender, peel and slice.", 20, "0"],
      ["Na pánvi opeč slaninu s cibulí, podlij vínem a nech odpařit. Zapékací mísu vytři česnekem.", "Fry the bacon with the onion, add the wine and let it evaporate. Rub a baking dish with garlic.", 8, "1 2 3 6"],
      ["Vrstvi brambory se slaninou, zalij smetanou, opepři a navrch polož sýr rozpůlený napříč kůrkou nahoru. Peč na {200} 25 minut, až sýr vyteče a zezlátne.", "Layer the potatoes with the bacon, pour over the cream, add pepper and lay the cheese on top, halved horizontally, rind up. Bake at {200} for 25 minutes until the cheese melts and turns golden.", 25, "0 1 5 7 4"]],
    x: ["Pravý je sýr reblochon; hermelín nebo camembert jsou nejbližší, co seženeš.", "The real thing uses reblochon; Camembert-type cheese is the nearest you'll find."] },

  // ——— Middle East ———
  { id: "lahmacun", n: ["Lahmacun (turecká tenká placka s mletým masem)", "Lahmacun: Turkish flatbread with spiced mince"], s: 4, t: 90, d: 2, m: "main", c: "me", k: "",
    i: ["flour 400", "dry_yeast 1pc", "water 250", "lamb_mince 400", "onion 1", "bell_pepper 1", "tomato 2", "tomato_paste 1tbsp", "garlic 2", "parsley 3tbsp", "hot_paprika 1tsp", "cumin 1tsp", "lemon 1", "olive_oil 2tbsp", "salt tt"],
    st: [["Z mouky, droždí, vody, oleje a soli vypracuj hladké těsto a nech hodinu kynout.", "Knead the flour, yeast, water, oil and salt into a smooth dough and leave to rise for an hour.", 65, "0 1 2 13"],
      ["Cibuli, papriku, rajčata, česnek a polovinu petrželky rozsekej najemno (nebo krátce rozmixuj), smíchej s masem, protlakem, paprikou, kmínem a solí.", "Very finely chop (or pulse) the onion, pepper, tomatoes, garlic and half the parsley and mix with the lamb, tomato paste, paprika, cumin and salt.", 10, "4 5 6 8 9 3 7 10 11"],
      ["Těsto rozděl na 8 dílů a vyválej co nejtenčí placky. Potři je tenkou vrstvou masa a peč na co nejvyšší teplotě ({250}) 6–8 minut. Podávej s petrželkou a citronem, srolované.", "Divide the dough into 8 and roll each as thin as you can. Spread with a thin layer of the meat and bake at the highest heat ({250}) for 6–8 minutes. Serve rolled up with parsley and lemon.", 30, "0 3 9 12"]] },

  { id: "maqluba", n: ["Maqluba (palestinská obrácená rýže s kuřetem a lilkem)", "Maqluba: Palestinian upside-down rice"], s: 6, t: 90, d: 3, m: "main", c: "me", k: "festive",
    i: ["chicken_thigh 800", "rice 400", "eggplant 2", "cauliflower 400", "tomato 2", "onion 1", "garlic 3", "cinnamon 1tsp", "allspice 4", "turmeric 1tsp", "chicken_stock 900", "oil 6tbsp", "almonds 40", "salt tt"],
    st: [["Kuře osmahni s cibulí, česnekem, skořicí, novým kořením a kurkumou, zalij vývarem a 25 minut vař. Vývar sceď a schovej. Rýži propláchni a namoč.", "Brown the chicken with the onion, garlic, cinnamon, allspice and turmeric, pour in the stock and simmer for 25 minutes. Strain and keep the stock. Rinse and soak the rice.", 30, "0 5 6 7 8 9 10 1"],
      ["Lilek na kolečka a květák na růžičky opeč na oleji dozlatova (nebo upeč v troubě).", "Fry the aubergine slices and cauliflower florets in the oil until golden (or roast them).", 20, "2 3 11"],
      ["Do hrnce dej na dno plátky rajčat, pak kuře, zeleninu a navrch rýži. Zalij vývarem 2 cm nad rýži, osol a přikryté na mírném ohni vař 30 minut.", "Lay tomato slices in the bottom of a pot, then the chicken, the veg and the rice on top. Pour in stock to 2 cm above the rice, salt and cook, covered, over a low heat for 30 minutes.", 30, "4 0 2 3 1 10"],
      ["Nech 10 minut odpočinout, na hrnec přilož velký tác a jedním pohybem obrať. Posyp opraženými mandlemi.", "Rest for 10 minutes, put a large platter over the pot and turn it over in one go. Scatter with toasted almonds.", 10, "12"]] },

  { id: "adana-kebab", n: ["Adana kebab (turecké špízy z mletého jehněčího)", "Adana kebab: Turkish minced lamb skewers"], s: 4, t: 40, d: 2, m: "main", c: "me", k: "",
    i: ["lamb_mince 700", "red_onion 1", "bell_pepper 1", "hot_paprika 2tsp", "cumin 1tsp", "parsley 3tbsp", "pita 4", "tomato 2", "greek_yogurt 150", "lemon 1", "salt tt"],
    st: [["Cibuli a papriku nastrouhej najemno a vymačkej šťávu. Smíchej s masem, paprikou, kmínem, polovinou petrželky a solí a 5 minut hněť, aby se směs spojila.", "Finely grate the onion and pepper and squeeze out the juice. Mix with the lamb, paprika, cumin, half the parsley and salt and knead for 5 minutes so it binds.", 12, "1 2 0 3 4 5"],
      ["Mokrýma rukama natvaruj maso na ploché špejle (nebo do podlouhlých válečků) a griluj 8–10 minut, často obracej.", "With wet hands, shape the meat onto flat skewers (or into long sausages) and grill for 8–10 minutes, turning often.", 12, "0"],
      ["Podávej na prohřátých pitách s rajčaty, zbytkem petrželky, jogurtem a citronem.", "Serve on warm pittas with tomatoes, the rest of the parsley, yogurt and lemon.", 3, "6 7 5 8 9"]] },
];
