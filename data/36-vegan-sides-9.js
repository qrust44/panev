// Ninth round: more vegan mains (still the smallest diet after carnivore and keto) and sides and salads
// from Spain, Thailand, Japan and Vietnam. Own texts, traditional proportions.
export default [
  // ——— Vegan mains ———
  { id: "veganske-chili-batat", n: ["Veganské chili s batáty a černými fazolemi", "Vegan sweet potato and black bean chili"], s: 4, t: 45, d: 1, m: "main", c: "mx", k: "onepot mealprep budget",
    i: ["sweet_potato 2pc", "black_beans 400", "kidney_beans 400", "onion 1", "garlic 3", "bell_pepper 1", "canned_tomato 400", "cumin 1tsp", "smoked_paprika 1tsp", "chilli_flakes 0.5tsp", "olive_oil 2tbsp", "lime 1", "coriander 2tbsp", "rice 250"],
    st: [["Na oleji osmahni cibuli, česnek a papriku, přidej kmín, uzenou papriku a chilli.", "Fry the onion, garlic and pepper in the oil and add the cumin, smoked paprika and chilli.", 6, "10 3 4 5 7 8 9"],
      ["Přidej batáty na kostky, rajčata, scezené fazole a 300 ml vody a vař 25 minut, až batáty změknou. Rýži uvař.", "Add the cubed sweet potatoes, the tomatoes, drained beans and 300 ml of water and simmer for 25 minutes until the sweet potato is soft. Cook the rice.", 25, "0 6 1 2 13"],
      ["Dochuť limetkou a posyp koriandrem. Podávej s rýží.", "Season with lime and scatter with coriander. Serve with rice.", 1, "11 12 13"]] },

  { id: "tofu-kung-pao", n: ["Kung pao tofu s arašídy", "Kung pao tofu"], s: 3, t: 25, d: 1, m: "main", c: "cn",
    i: ["tofu 400", "cornstarch 2tbsp", "peanuts 50", "bell_pepper 1", "spring_onion 3", "garlic 3", "ginger 10", "chilli_flakes 1tsp", "sichuan_pepper 0.5tsp", "soy_sauce 3tbsp", "rice_vinegar 1tbsp", "sugar 1tbsp", "oil 3tbsp", "rice 250"],
    st: [["Rýži uvař. Tofu osuš, nakrájej na kostky, obal ve škrobu a opeč na oleji dozlatova. Vyndej.", "Cook the rice. Pat the tofu dry, cube it, coat in the cornstarch and fry in the oil until golden. Lift out.", 15, "13 0 1 12"],
      ["Na zbytku oleje krátce osmahni chilli a sečuánský pepř, přidej česnek, zázvor, papriku a jarní cibulku a minutu opékej.", "Briefly fry the chilli and Sichuan pepper in the remaining oil, add the garlic, ginger, pepper and spring onion and fry for a minute.", 3, "7 8 5 6 3 4"],
      ["Přidej sójovou omáčku, ocet, cukr a lžíci vody, vrať tofu, vmíchej arašídy a podávej s rýží.", "Add the soy sauce, vinegar, sugar and a spoonful of water, return the tofu, stir in the peanuts and serve with rice.", 2, "9 10 11 0 2 13"]] },

  { id: "cizrnove-kari-kokos", n: ["Cizrnové kari s kokosovým mlékem a špenátem", "Chickpea, coconut and spinach curry"], s: 4, t: 30, d: 1, m: "main", c: "in", k: "onepot budget mealprep",
    i: ["chickpeas 800", "coconut_milk 400", "canned_tomato 400", "spinach 150", "onion 1", "garlic 3", "ginger 15", "curry_powder 2tbsp", "oil 2tbsp", "lime 1", "rice 300"],
    st: [["Na oleji osmahni cibuli, česnek a zázvor, přidej kari koření a minutu opékej.", "Fry the onion, garlic and ginger in the oil, add the curry powder and fry for a minute.", 7, "8 4 5 6 7"],
      ["Přidej rajčata, kokosové mléko a scezenou cizrnu a 15 minut vař. Rýži uvař.", "Add the tomatoes, coconut milk and drained chickpeas and simmer for 15 minutes. Cook the rice.", 15, "2 1 0 10"],
      ["Vmíchej špenát, nech zavadnout a dochuť limetkou.", "Stir in the spinach, let it wilt and season with lime.", 2, "3 9"]] },

  { id: "houbovy-stroganov-vegan", n: ["Veganský houbový Stroganov", "Vegan mushroom stroganoff"], s: 3, t: 30, d: 1, m: "main", c: "int",
    i: ["mushrooms 500", "onion 1", "garlic 2", "smoked_paprika 1tsp", "dijon 1tsp", "soy_sauce 1tbsp", "plant_milk 250", "flour 1tbsp", "olive_oil 2tbsp", "pasta 240", "parsley 2tbsp"],
    st: [["Těstoviny uvař. Na oleji osmahni cibuli, přidej žampiony na plátky a opékej, až se odpaří voda a zezlátnou.", "Cook the pasta. Fry the onion in the oil, add the sliced mushrooms and cook until their liquid evaporates and they colour.", 12, "9 8 1 0"],
      ["Přidej česnek, mletou papriku a mouku, minutu opékej, zalij rostlinným mlékem a přidej hořčici a sójovou omáčku. Vař 3 minuty do husta.", "Add the garlic, paprika and flour and fry for a minute, then pour in the plant milk and add the mustard and soy sauce. Simmer for 3 minutes until thick.", 5, "2 3 7 6 4 5"],
      ["Podávej s těstovinami a petrželkou.", "Serve with the pasta and parsley.", 0, "9 10"]] },

  { id: "cockove-karbanatky-vegan", n: ["Čočkové karbanátky s mrkví (veganské)", "Vegan lentil and carrot patties"], s: 4, t: 45, d: 1, m: "main", c: "int", k: "budget mealprep",
    i: ["red_lentils 200", "carrot 2", "onion 1", "garlic 2", "oats 60", "cumin 1tsp", "smoked_paprika 1tsp", "parsley 2tbsp", "oil 3tbsp", "potato 800", "salt tt", "pepper tt"],
    st: [["Čočku uvař v 400 ml vody dosucha (12 minut) a nech vychladnout. Brambory uvař.", "Cook the lentils in 400 ml of water until dry (12 minutes) and let them cool. Boil the potatoes.", 15, "0 9"],
      ["Smíchej s nastrouhanou mrkví, nadrobno nakrájenou cibulí, česnekem, ovesnými vločkami, kořením a petrželkou. Vytvaruj 8 placek.", "Mix with the grated carrot, finely chopped onion, garlic, oats, spices and parsley. Shape into 8 patties.", 10, "1 2 3 4 5 6 7"],
      ["Opeč na oleji 4 minuty z každé strany dozlatova. Podávej s bramborem.", "Fry in the oil for 4 minutes a side until golden. Serve with the potatoes.", 10, "8 9"]] },

  { id: "pho-chay", n: ["Phở chay (veganská vietnamská nudlová polévka s tofu)", "Phở chay: vegan Vietnamese noodle soup"], s: 4, t: 60, d: 1, m: "soup", c: "vn",
    i: ["veg_stock 1500", "onion 1", "ginger 30", "star_anise 3", "cinnamon 0.5tsp", "soy_sauce 3tbsp", "rice_noodles 250", "tofu 250", "mushrooms 150", "bean_sprouts 100", "basil 2tbsp", "lime 1", "chilli 1"],
    st: [["Cibuli a zázvor rozpul a opeč na suché pánvi dočerna. Dej do vývaru s badyánem a skořicí a 30 minut nech táhnout, pak sceď a dochuť sójovou omáčkou.", "Halve the onion and ginger and char them in a dry pan. Add to the stock with the star anise and cinnamon and simmer for 30 minutes, then strain and season with soy sauce.", 40, "1 2 0 3 4 5"],
      ["Do vývaru přidej houby a tofu na kostky a 5 minut povař. Nudle připrav podle obalu.", "Add the mushrooms and cubed tofu to the broth and simmer for 5 minutes. Prepare the noodles as the packet says.", 6, "8 7 6"],
      ["Do misek dej nudle, zalij vývarem a podávej s klíčky, bazalkou, limetkou a chilli.", "Put the noodles in bowls, pour over the broth and serve with the bean sprouts, basil, lime and chilli.", 3, "6 9 10 11 12"]] },

  { id: "pecene-tofu-arasidova", n: ["Pečené tofu s arašídovou omáčkou a zeleninou", "Baked tofu bowl with peanut sauce"], s: 2, t: 35, d: 1, m: "main", c: "th", k: "oven",
    i: ["tofu 400", "soy_sauce 3tbsp", "cornstarch 1tbsp", "peanut_butter 3tbsp", "lime 1", "maple_syrup 1tbsp", "garlic 1", "carrot 1", "cucumber 1", "rice 150", "sesame 1tsp", "sesame_oil 1tbsp"],
    st: [["Tofu nakrájej na kostky, promíchej se lžící sójové omáčky, sezamovým olejem a škrobem a peč na {210} 25 minut dokřupava. Rýži uvař.", "Cube the tofu, toss with a spoonful of soy sauce, the sesame oil and cornstarch and bake at {210} for 25 minutes until crisp. Cook the rice.", 25, "0 1 11 2 9"],
      ["Arašídové máslo rozmíchej se zbytkem sójové omáčky, limetkou, javorovým sirupem, česnekem a 3 lžícemi teplé vody.", "Whisk the peanut butter with the rest of the soy sauce, the lime, maple syrup, garlic and 3 tbsp of warm water.", 3, "3 1 4 5 6"],
      ["Do misek dej rýži, tofu, mrkev a okurku na nudličky, zalij omáčkou a posyp sezamem.", "Fill bowls with the rice, tofu and carrot and cucumber in strips, pour over the sauce and sprinkle with sesame.", 4, "9 0 7 8 10"]] },

  // ——— Sides: Spain, Thailand, Japan ———
  { id: "espinacas-garbanzos", n: ["Espinacas con garbanzos (sevillský špenát s cizrnou)", "Espinacas con garbanzos: Seville spinach and chickpeas"], s: 4, t: 25, d: 1, m: "side", c: "es", k: "budget",
    i: ["spinach 400", "chickpeas 400", "garlic 3", "bread 1", "cumin 1tsp", "smoked_paprika 1tsp", "wine_vinegar 1tbsp", "olive_oil 4tbsp", "salt tt"],
    st: [["Na oleji opeč krajíc chleba a česnek dozlatova, vyndej a v hmoždíři rozdrť s kmínem, paprikou a octem na pastu.", "Fry the slice of bread and the garlic in the oil until golden, lift out and pound with the cumin, paprika and vinegar into a paste.", 8, "7 3 2 4 5 6"],
      ["Na stejném oleji nech zavadnout špenát, přidej scezenou cizrnu, pastu a pár lžic vody a 5 minut povař.", "Wilt the spinach in the same oil, add the drained chickpeas, the paste and a few spoonfuls of water and simmer for 5 minutes.", 8, "0 1"]] },

  { id: "champinones-ajillo", n: ["Champiñones al ajillo (žampiony na česneku po španělsku)", "Champiñones al ajillo: Spanish garlic mushrooms"], s: 4, t: 15, d: 1, m: "side", c: "es",
    i: ["mushrooms 500", "garlic 5", "olive_oil 4tbsp", "chilli_flakes 0.25tsp", "white_wine 50", "lemon 0.5", "parsley 2tbsp", "salt tt"],
    st: [["Na rozpáleném oleji opékej žampiony na čtvrtky 5 minut dozlatova.", "Fry the quartered mushrooms in hot oil for 5 minutes until golden.", 6, "2 0"],
      ["Přidej plátky česneku a chilli, minutu opékej, zalij vínem a nech odpařit. Dochuť citronem, solí a petrželkou.", "Add the sliced garlic and chilli and fry for a minute, pour in the wine and let it bubble away. Season with lemon, salt and parsley.", 3, "1 3 4 5 6"]] },

  { id: "pad-pak-boong", n: ["Pad pak boong (thajský smažený špenát s česnekem a chilli)", "Thai stir-fried greens with garlic and chilli"], s: 3, t: 10, d: 1, m: "side", c: "th",
    i: ["spinach 400", "garlic 4", "chilli 2", "oyster_sauce 1tbsp", "soy_sauce 1tsp", "sugar 0.5tsp", "oil 2tbsp"],
    st: [["Česnek a chilli rozdrť. Na rozpáleném oleji je 20 vteřin opékej.", "Crush the garlic and chillies. Fry them in very hot oil for 20 seconds.", 2, "1 2 6"],
      ["Přidej špenát (originál je vodní špenát), ústřicovou a sójovou omáčku a cukr a prudce opékej 1–2 minuty, jen do zavadnutí.", "Add the spinach (the original uses water spinach), oyster and soy sauces and sugar and stir-fry hard for 1–2 minutes, just until wilted.", 2, "0 3 4 5"]] },

  { id: "khao-niao", n: ["Lepkavá rýže v páře (khao niao)", "Thai sticky rice (khao niao)"], s: 4, t: 30, d: 1, m: "side", c: "th",
    i: ["sticky_rice 300", "water 1000"],
    st: [["Rýži namoč aspoň na 4 hodiny (nebo přes noc) do studené vody a sceď.", "Soak the rice in cold water for at least 4 hours (or overnight) and drain.", 5, "0 1"],
      ["Dej ji do síta nebo napařovače vyloženého utěrkou nad vroucí vodu a přikrytou vař v páře 20–25 minut, v půlce ji obrať. Podává se k larbu, som tamu a grilovanému masu.", "Put it in a sieve or steamer lined with a cloth over boiling water and steam, covered, for 20–25 minutes, turning it halfway. Serve with larb, som tam and grilled meat.", 25, "0"]] },

  { id: "horenso-gomaae", n: ["Hōrensō no goma-ae (japonský špenát se sezamovou omáčkou)", "Hōrensō no goma-ae: spinach with sesame dressing"], s: 3, t: 10, d: 1, m: "side", c: "jp",
    i: ["spinach 400", "sesame 3tbsp", "soy_sauce 1tbsp", "sugar 1tsp", "mirin 1tsp"],
    st: [["Sezam nasucho opraž a v hmoždíři rozdrť, smíchej se sójovou omáčkou, cukrem a mirinem.", "Toast the sesame in a dry pan, crush it in a mortar and mix with the soy sauce, sugar and mirin.", 4, "1 2 3 4"],
      ["Špenát 30 vteřin spař, zchlaď, vymačkej a nakrájej. Promíchej s omáčkou.", "Blanch the spinach for 30 seconds, cool, squeeze out and chop. Toss with the dressing.", 4, "0"]] },

  { id: "kinpira-mrkev", n: ["Kinpira z mrkve a ředkve (japonsky na sójové omáčce)", "Carrot and radish kinpira"], s: 3, t: 15, d: 1, m: "side", c: "jp",
    i: ["carrot 2", "radish 200", "sesame_oil 1tbsp", "soy_sauce 1.5tbsp", "mirin 1tbsp", "sugar 1tsp", "chilli_flakes 0.25tsp", "sesame 1tsp"],
    st: [["Mrkev a ředkev (originál je lopuch gobó) nakrájej na tenké nudličky.", "Cut the carrot and radish (the original uses burdock root) into thin matchsticks.", 6, "0 1"],
      ["Na sezamovém oleji je 3 minuty prudce opékej, přidej sójovou omáčku, mirin, cukr a chilli a opékej, až se šťáva odpaří. Posyp sezamem.", "Stir-fry in the sesame oil for 3 minutes, add the soy sauce, mirin, sugar and chilli and cook until the liquid has gone. Sprinkle with sesame.", 5, "2 0 1 3 4 5 6 7"]] },

  // ——— Salads: Spain, Vietnam ———
  { id: "pipirrana", n: ["Pipirrana (andaluský salát z rajčat, papriky a okurky)", "Pipirrana: Andalusian chopped salad"], s: 4, t: 15, d: 1, m: "salad", c: "es", k: "nocook",
    i: ["tomato 4", "bell_pepper 1", "cucumber 1", "onion 1", "tuna_can 160", "egg 2", "olive_oil 4tbsp", "wine_vinegar 2tbsp", "salt tt"],
    st: [["Vejce uvař natvrdo. Rajčata, papriku, okurku a cibuli nakrájej na drobné kostičky.", "Hard-boil the eggs. Dice the tomatoes, pepper, cucumber and onion finely.", 12, "5 0 1 2 3"],
      ["Promíchej s olejem, octem a solí, přidej tuňáka a nakrájená vejce a nech 15 minut v chladu.", "Toss with the oil, vinegar and salt, add the tuna and chopped eggs and chill for 15 minutes.", 3, "6 7 4 5"]] },

  { id: "goi-ga", n: ["Gỏi gà (vietnamský salát se zelím a kuřetem)", "Gỏi gà: Vietnamese chicken and cabbage salad"], s: 4, t: 30, d: 1, m: "salad", c: "vn",
    i: ["chicken_breast 400", "cabbage 400", "carrot 1", "red_onion 1", "mint 3tbsp", "coriander 2tbsp", "peanuts 40", "fish_sauce 3tbsp", "lime 2", "sugar 2tbsp", "garlic 2", "chilli 1"],
    st: [["Kuře vlož do vroucí vody, stáhni plamen a 12 minut nech táhnout. Nech vychladnout a natrhej.", "Put the chicken in boiling water, turn down the heat and poach for 12 minutes. Cool and shred.", 15, "0"],
      ["Rybí omáčku smíchej s limetkou, cukrem, česnekem a chilli. Cibuli nakrájej na tenko a nech 5 minut v zálivce.", "Mix the fish sauce with the lime, sugar, garlic and chilli. Slice the onion thinly and leave in the dressing for 5 minutes.", 6, "7 8 9 10 11 3"],
      ["Smíchej nakrouhané zelí, mrkev, kuře a bylinky se zálivkou a posyp arašídy.", "Toss the shredded cabbage, carrot, chicken and herbs with the dressing and scatter with peanuts.", 4, "1 2 0 4 5 6"]] },

  { id: "salat-okurka-vietnam", n: ["Vietnamský okurkový salát s arašídy a mátou", "Vietnamese cucumber salad with peanuts and mint"], s: 3, t: 10, d: 1, m: "salad", c: "vn", k: "nocook",
    i: ["cucumber 2", "carrot 1", "mint 2tbsp", "peanuts 30", "rice_vinegar 2tbsp", "fish_sauce 1tbsp", "sugar 1tbsp", "lime 1", "chilli 1"],
    st: [["Okurky a mrkev nakrájej na tenké plátky a nudličky.", "Slice the cucumbers thinly and cut the carrot into matchsticks.", 5, "0 1"],
      ["Smíchej ocet, rybí omáčku, cukr, limetu a chilli, promíchej se zeleninou a mátou a posyp drcenými arašídy.", "Mix the vinegar, fish sauce, sugar, lime and chilli, toss with the vegetables and mint and scatter with crushed peanuts.", 3, "4 5 6 7 8 2 3"]] },
];
