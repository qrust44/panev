// Seventh round: Japan, China, Thailand, Vietnam and Korea, which still had the fewest recipes.
// Well-known, highly rated dishes; own texts, traditional proportions.
export default [
  // ——— Japan ———
  { id: "katsudon", n: ["Katsudon (řízek s vejcem a cibulí na rýži)", "Katsudon: pork cutlet and egg rice bowl"], s: 2, t: 40, d: 2, m: "main", c: "jp",
    i: ["pork_loin 260", "flour 25", "egg 4", "breadcrumbs 60", "oil 300~", "onion 1", "soy_sauce 3tbsp", "mirin 3tbsp", "sugar 1tbsp", "water 150", "rice 160", "spring_onion 1"],
    st: [["Rýži uvař. Maso nakrájej na dva plátky, naklepej, osol, obal v mouce, v jednom rozšlehaném vejci a ve strouhance a usmaž v oleji 3 minuty z každé strany dozlatova.", "Cook the rice. Cut the pork into two slices, pound them, salt, coat in flour, one beaten egg and breadcrumbs and fry in the oil for 3 minutes a side until golden.", 20, "10 0 1 2 3 4"],
      ["V malé pánvi svař vodu, sójovou omáčku, mirin a cukr, přidej cibuli na tenké plátky a 4 minuty povař.", "In a small pan, bring the water, soy sauce, mirin and sugar to the boil, add the thinly sliced onion and simmer for 4 minutes.", 5, "9 6 7 8 5"],
      ["Řízek nakrájej na proužky a polož do omáčky. Zalij zbylými rozšlehanými vejci, přikryj a minutu nech jen lehce ztuhnout. Sklouzni na rýži a posyp jarní cibulkou.", "Slice the cutlet and lay it in the sauce. Pour over the rest of the eggs, beaten, cover and leave for a minute until just set. Slide onto the rice and scatter with spring onion.", 2, "0 2 10 11"]] },

  { id: "tonjiru", n: ["Tonjiru (japonská miso polévka s vepřovým a zeleninou)", "Tonjiru: pork and vegetable miso soup"], s: 4, t: 35, d: 1, m: "soup", c: "jp", k: "onepot",
    i: ["pork_belly 200", "potato 200", "carrot 1", "radish 150", "onion 1", "tofu 150", "miso 4tbsp", "sesame_oil 1tbsp", "spring_onion 2", "water 1000"],
    st: [["Bůček nakrájej na tenké plátky a na sezamovém oleji ho osmahni. Přidej mrkev, ředkev, brambory a cibuli na kousky a 2 minuty opékej.", "Slice the pork belly thinly and fry it in the sesame oil. Add the carrot, radish, potatoes and onion in pieces and fry for 2 minutes.", 6, "0 7 2 3 1 4"],
      ["Zalij vodou, seber pěnu a vař 15 minut doměkka. Přidej tofu na kostky.", "Add the water, skim and simmer for 15 minutes until tender. Add the cubed tofu.", 16, "9 5"],
      ["Stáhni z ohně, rozmíchej miso a posyp jarní cibulkou.", "Take off the heat, stir in the miso and scatter with spring onion.", 2, "6 8"]] },

  { id: "hiyashi-chuka", n: ["Hiyashi chuka (japonské studené nudle se zeleninou a vejcem)", "Hiyashi chuka: cold ramen salad"], s: 2, t: 25, d: 1, m: "main", c: "jp",
    i: ["noodles 200", "ham 80", "cucumber 1", "egg 2", "cherry_tomato 100", "soy_sauce 3tbsp", "rice_vinegar 3tbsp", "sugar 1tbsp", "sesame_oil 1tbsp", "sesame 1tsp", "oil 1tsp"],
    st: [["Vejce rozšlehej a na oleji upeč tenkou omeletu, nakrájej na nudličky. Šunku a okurku nakrájej na proužky, rajčátka rozpul.", "Beat the eggs and cook a thin omelette in the oil, then cut it into strips. Cut the ham and cucumber into strips and halve the tomatoes.", 8, "3 10 1 2 4"],
      ["Nudle uvař, propláchni studenou vodou a dobře sceď. Smíchej sójovou omáčku, ocet, cukr a sezamový olej.", "Cook the noodles, rinse in cold water and drain well. Mix the soy sauce, vinegar, sugar and sesame oil.", 8, "0 5 6 7 8"],
      ["Nudle dej na talíře, navrch v řadách vejce, šunku, okurku a rajčata, zalij zálivkou a posyp sezamem.", "Put the noodles on plates, lay the egg, ham, cucumber and tomatoes in rows on top, pour over the dressing and sprinkle with sesame.", 3, "0 3 1 2 4 9"]] },

  { id: "agedashi-tofu", n: ["Agedashi tofu (smažené tofu v jemném vývaru)", "Agedashi tofu"], s: 2, t: 20, d: 1, m: "snack", c: "jp",
    i: ["tofu 300", "cornstarch 3tbsp", "oil 300~", "soy_sauce 2tbsp", "mirin 2tbsp", "water 200", "kombu 5", "ginger 10", "spring_onion 1", "radish 50"],
    st: [["Kombu nech 10 minut louhovat v horké vodě, vyndej a přidej sójovou omáčku a mirin.", "Steep the kombu in hot water for 10 minutes, remove it and add the soy sauce and mirin.", 10, "6 5 3 4"],
      ["Tofu osuš, nakrájej na kostky, obal ve škrobu a smaž v oleji 3–4 minuty dozlatova.", "Pat the tofu dry, cut into cubes, coat in cornstarch and fry in the oil for 3–4 minutes until golden.", 6, "0 1 2"],
      ["Tofu dej do misek, zalij teplým vývarem a navrch dej nastrouhaný zázvor, ředkev a jarní cibulku.", "Put the tofu in bowls, pour over the warm broth and top with grated ginger, radish and spring onion.", 2, "0 7 9 8"]] },

  { id: "kare-raisu", n: ["Kare raisu (japonské domácí kari s kuřetem a zeleninou)", "Japanese home-style chicken curry"], s: 4, t: 50, d: 1, m: "main", c: "jp", k: "kids onepot",
    i: ["chicken_thigh 500", "potato 300", "carrot 2", "onion 2", "apple 0.5", "curry_powder 2tbsp", "flour 3tbsp", "butter 40", "soy_sauce 1tbsp", "ketchup 1tbsp", "chicken_stock 800", "rice 300"],
    st: [["Na polovině másla osmahni cibuli dozlatova, přidej kuře na kousky, mrkev a brambory a opékej 3 minuty.", "Fry the onions in half the butter until golden, add the chicken in pieces, the carrots and potatoes and fry for 3 minutes.", 12, "7 3 0 2 1"],
      ["Zalij vývarem, přidej nastrouhané jablko a 20 minut vař. Rýži uvař.", "Pour in the stock, add the grated apple and simmer for 20 minutes. Cook the rice.", 20, "10 4 11"],
      ["Na zbytku másla osmahni mouku s kari kořením na hnědou jíšku, rozšlehej ji v kari, přidej sójovou omáčku a kečup a 5 minut povař, až zhoustne. Podávej s rýží.", "Cook the flour with the curry powder in the rest of the butter to a brown roux, whisk it into the curry, add the soy sauce and ketchup and simmer for 5 minutes until thick. Serve with rice.", 8, "7 6 5 8 9 11"]] },

  // ——— China ———
  { id: "jiaozi", n: ["Jiaozi (čínské vařené taštičky s vepřovým a zelím)", "Jiaozi: Chinese boiled pork and cabbage dumplings"], s: 4, t: 70, d: 2, m: "main", c: "cn", k: "festive",
    i: ["gyoza_wrappers 40", "pork_mince 400", "cabbage 250", "ginger 15", "garlic 2", "spring_onion 3", "soy_sauce 3tbsp", "sesame_oil 1tbsp", "rice_vinegar 3tbsp", "chilli_flakes 0.5tsp"],
    st: [["Zelí nakrájej najemno, osol a po 10 minutách vymačkej. Smíchej s masem, zázvorem, česnekem, jarní cibulkou, lžící sójové omáčky a sezamovým olejem.", "Chop the cabbage finely, salt it and squeeze it out after 10 minutes. Mix with the mince, ginger, garlic, spring onion, a spoonful of soy sauce and the sesame oil.", 15, "2 1 3 4 5 6 7"],
      ["Na každý plátek těsta dej lžičku náplně, okraje navlhči, přelož napůl a uzavři do vlnek.", "Put a teaspoon of filling on each wrapper, wet the edges, fold in half and pleat to seal.", 30, "0"],
      ["Vař ve vroucí vodě po dávkách: když vyplavou, přilij hrnek studené vody a nech znovu vzkypět, celkem asi 6 minut. Podávej s omáčkou ze zbytku sójové omáčky, octa a chilli.", "Boil in batches: when they float, add a cup of cold water and bring back to the boil, about 6 minutes in all. Serve with a dip of the rest of the soy sauce, the vinegar and chilli.", 15, "0 6 8 9"]] },

  { id: "sezamove-kure", n: ["Kuře se sezamem (sesame chicken)", "Sesame chicken"], s: 3, t: 35, d: 1, m: "main", c: "cn", k: "kids",
    i: ["chicken_breast 500", "cornstarch 4tbsp", "egg 1", "oil 300~", "soy_sauce 3tbsp", "honey 2tbsp", "rice_vinegar 1tbsp", "garlic 2", "ginger 10", "sesame 2tbsp", "spring_onion 2", "rice 250"],
    st: [["Rýži uvař. Kuře nakrájej na kostky, obal ve vejci a 3 lžících škrobu a smaž v oleji 5 minut dozlatova.", "Cook the rice. Cut the chicken into cubes, coat in the egg and 3 tbsp of the cornstarch and fry in the oil for 5 minutes until golden.", 15, "11 0 2 1 3"],
      ["V pánvi svař sójovou omáčku, med, ocet, česnek, zázvor a 80 ml vody. Zahusti zbytkem škrobu rozmíchaným ve vodě.", "In a pan, bring the soy sauce, honey, vinegar, garlic, ginger and 80 ml of water to the boil. Thicken with the rest of the cornstarch mixed with water.", 4, "4 5 6 7 8 1"],
      ["Vhoď kuře, promíchej, posyp sezamem a jarní cibulkou. Podávej s rýží.", "Toss in the chicken, sprinkle with sesame and spring onion. Serve with rice.", 1, "0 9 10 11"]] },

  { id: "char-siu", n: ["Char siu (kantonské pečené vepřové v medové glazuře)", "Char siu: Cantonese honey roast pork"], s: 4, t: 80, d: 2, m: "main", c: "cn", k: "oven festive",
    i: ["pork_neck 800", "honey 4tbsp", "soy_sauce 3tbsp", "oyster_sauce 2tbsp", "brown_sugar 2tbsp", "garlic 3", "star_anise 1", "cinnamon 0.5tsp", "white_wine 2tbsp", "rice 300"],
    st: [["Maso nakrájej na podélné pásy 5 cm silné. Smíchej 2 lžíce medu, sójovou a ústřicovou omáčku, cukr, česnek, drcený badyán, skořici a víno a maso v tom nech aspoň 4 hodiny (nejlépe přes noc).", "Cut the pork into long strips 5 cm thick. Mix 2 tbsp of the honey, the soy and oyster sauces, sugar, garlic, crushed star anise, cinnamon and wine and marinate the pork for at least 4 hours (best overnight).", 15, "0 1 2 3 4 5 6 7 8"],
      ["Maso polož na mřížku nad plech s trochou vody a peč na {200} 25 minut. Otoč, potři marinádou a peč dalších 20 minut.", "Lay the pork on a rack over a tray with a little water and roast at {200} for 25 minutes. Turn, brush with the marinade and roast for another 20 minutes.", 45, "0"],
      ["Potři zbytkem medu a dej na 3–5 minut pod gril, až okraje zkaramelizují. Nakrájej a podávej s rýží.", "Brush with the rest of the honey and put under the grill for 3–5 minutes until the edges caramelise. Slice and serve with rice.", 5, "1 9"]] },

  { id: "shizitou", n: ["Čínské dušené vepřové kuličky lví hlava (shizitou)", "Lion's head meatballs"], s: 4, t: 70, d: 2, m: "main", c: "cn",
    i: ["pork_mince 600", "egg 1", "cornstarch 2tbsp", "ginger 15", "spring_onion 3", "soy_sauce 3tbsp", "sesame_oil 1tbsp", "cabbage 500", "chicken_stock 600", "oil 3tbsp", "sugar 1tsp", "rice 300"],
    st: [["Maso smíchej s vejcem, škrobem, nastrouhaným zázvorem, polovinou cibulky, lžící sójové omáčky a sezamovým olejem a 3 minuty hněť. Vytvaruj 8 velkých koulí.", "Mix the mince with the egg, cornstarch, grated ginger, half the spring onion, a spoonful of soy sauce and the sesame oil and knead for 3 minutes. Shape into 8 large balls.", 10, "0 1 2 3 4 5 6"],
      ["Koule opeč na oleji dozlatova ze všech stran.", "Brown the balls all over in the oil.", 10, "9 0"],
      ["Do hrnce dej polovinu zelí na velké kusy, na ně koule, zakryj zbytkem zelí, zalij vývarem se zbytkem sójové omáčky a cukrem a přikryté duš 40 minut. Podávej s rýží a zbytkem cibulky.", "Put half the cabbage in big pieces in a pot, the balls on top, cover with the rest of the cabbage, pour in the stock with the rest of the soy sauce and the sugar and braise, covered, for 40 minutes. Serve with rice and the rest of the spring onion.", 40, "7 8 5 10 11 4"]] },

  { id: "brokolice-cesnek-ustricova", n: ["Čínská smažená brokolice s česnekem a ústřicovou omáčkou", "Chinese garlic broccoli with oyster sauce"], s: 3, t: 15, d: 1, m: "side", c: "cn", k: "budget",
    i: ["broccoli 500", "garlic 4", "oyster_sauce 2tbsp", "soy_sauce 1tsp", "sugar 0.5tsp", "oil 2tbsp", "sesame_oil 1tsp"],
    st: [["Brokolici rozeber na růžičky a 1 minutu spař ve vroucí osolené vodě, sceď.", "Break the broccoli into florets, blanch in salted boiling water for 1 minute and drain.", 4, "0"],
      ["Na rozpáleném oleji krátce osmahni plátky česneku, přidej brokolici, ústřicovou a sójovou omáčku, cukr a lžíci vody a 2 minuty prudce opékej. Zakápni sezamovým olejem.", "Briefly fry the sliced garlic in hot oil, add the broccoli, oyster and soy sauces, sugar and a spoonful of water and stir-fry hard for 2 minutes. Finish with sesame oil.", 3, "5 1 0 2 3 4 6"]] },

  // ——— Thailand ———
  { id: "kaeng-phet-ped", n: ["Kaeng phet pet yang (červené kari s kachnou a ananasem)", "Red curry with roast duck and pineapple"], s: 4, t: 40, d: 2, m: "main", c: "th", k: "festive",
    i: ["duck 500", "curry_paste 3tbsp", "coconut_milk 400", "pineapple 200", "cherry_tomato 150", "fish_sauce 2tbsp", "brown_sugar 1tbsp", "basil 3tbsp", "chilli 1?", "rice 300"],
    st: [["Kachní prsa opeč kůží dolů na suché pánvi 8 minut, otoč na 3 minuty, nech odpočinout a nakrájej na plátky. Rýži uvař.", "Cook the duck breast skin-side down in a dry pan for 8 minutes, turn for 3 minutes, rest and slice. Cook the rice.", 15, "0 9"],
      ["Na lžíci kachního tuku osmahni kari pastu, přilij kokosové mléko a přiveď k varu. Přidej rybí omáčku a cukr.", "Fry the curry paste in a spoonful of duck fat, pour in the coconut milk and bring to the boil. Add the fish sauce and sugar.", 5, "1 2 5 6"],
      ["Přidej ananas, rajčátka a kachnu a 3 minuty prohřej. Vmíchej bazalku a chilli a podávej s rýží.", "Add the pineapple, cherry tomatoes and duck and heat for 3 minutes. Stir in the basil and chilli and serve with rice.", 4, "3 4 0 7 8 9"]] },

  { id: "pad-woon-sen", n: ["Pad woon sen (smažené skleněné nudle s vejcem a zeleninou)", "Pad woon sen: stir-fried glass noodles"], s: 2, t: 20, d: 1, m: "main", c: "th",
    i: ["glass_noodles 120", "shrimp 150", "egg 2", "cabbage 150", "carrot 1", "onion 0.5", "tomato 1", "garlic 3", "oyster_sauce 1tbsp", "soy_sauce 1tbsp", "fish_sauce 1tsp", "sugar 1tsp", "oil 2tbsp", "spring_onion 1"],
    st: [["Nudle namoč na 8 minut do teplé vody a sceď. Smíchej ústřicovou, sójovou a rybí omáčku s cukrem.", "Soak the noodles in warm water for 8 minutes and drain. Mix the oyster, soy and fish sauces with the sugar.", 8, "0 8 9 10 11"],
      ["Na oleji osmahni česnek, přidej krevety a minutu opékej. Přidej cibuli, mrkev, zelí a rajče a 2 minuty prudce opékej.", "Fry the garlic in the oil, add the prawns and fry for a minute. Add the onion, carrot, cabbage and tomato and stir-fry hard for 2 minutes.", 4, "12 7 1 5 4 3 6"],
      ["Odsuň ke kraji, rozklepni vejce a zamíchej. Přidej nudle a omáčku a 2 minuty míchej, až nasáknou. Posyp jarní cibulkou.", "Push aside, crack in the eggs and scramble them. Add the noodles and sauce and toss for 2 minutes until absorbed. Scatter with spring onion.", 3, "2 0 13"]] },

  { id: "tod-man-pla", n: ["Tod man pla (thajské rybí placičky s kari pastou)", "Tod man pla: Thai fish cakes"], s: 4, t: 30, d: 2, m: "snack", c: "th",
    i: ["cod 500", "curry_paste 2tbsp", "egg 1", "fish_sauce 1tbsp", "sugar 1tsp", "green_beans 60", "cornstarch 1tbsp", "oil 300~", "cucumber 0.5", "rice_vinegar 3tbsp", "chilli 1"],
    st: [["Rybu rozmixuj s kari pastou, vejcem, rybí omáčkou, cukrem a škrobem na lepivou hmotu. Vmíchej fazolky na tenká kolečka.", "Blend the fish with the curry paste, egg, fish sauce, sugar and cornstarch into a sticky paste. Stir in the thinly sliced green beans.", 8, "0 1 2 3 4 6 5"],
      ["Mokrýma rukama tvoř placičky 5 cm a smaž je v oleji 2 minuty z každé strany dozlatova.", "With wet hands, shape 5 cm cakes and fry in the oil for 2 minutes a side until golden.", 15, "7"],
      ["Okurku nakrájej na kostičky, smíchej s octem, lžičkou cukru a chilli a podávej k placičkám.", "Dice the cucumber, mix with the vinegar, a teaspoon of sugar and the chilli and serve with the cakes.", 3, "8 9 10"]] },

  { id: "kluay-buat-chi", n: ["Kluay buat chi (banány v kokosovém mléce)", "Kluay buat chi: bananas in coconut milk"], s: 4, t: 15, d: 1, m: "dessert", c: "th", k: "budget",
    i: ["banana 4", "coconut_milk 400", "sugar 3tbsp", "salt 1pinch", "sesame 1tsp?"],
    st: [["Kokosové mléko s cukrem a špetkou soli přiveď k varu.", "Bring the coconut milk to the boil with the sugar and a pinch of salt.", 4, "1 2 3"],
      ["Přidej banány nakrájené na kousky a 4 minuty povař, až změknou. Podávej teplé, posypané sezamem.", "Add the bananas in pieces and simmer for 4 minutes until soft. Serve warm, sprinkled with sesame.", 4, "0 4"]] },

  // ——— Vietnam ———
  { id: "com-tam", n: ["Cơm tấm (vietnamská rýže s grilovaným vepřovým a vejcem)", "Cơm tấm: broken rice with grilled pork"], s: 4, t: 50, d: 2, m: "main", c: "vn",
    i: ["pork_neck 600", "fish_sauce 4tbsp", "sugar 2tbsp", "garlic 4", "lemongrass 1", "honey 1tbsp", "oil 2tbsp", "rice 300", "egg 4", "cucumber 1", "tomato 2", "lime 1", "chilli 1"],
    st: [["Maso nakrájej na plátky 1 cm a smíchej s polovinou rybí omáčky, lžící cukru, česnekem, citronovou trávou, medem a olejem. Nech 30 minut.", "Slice the pork 1 cm thick and mix with half the fish sauce, a spoonful of sugar, the garlic, lemongrass, honey and oil. Leave for 30 minutes.", 30, "0 1 2 3 4 5 6"],
      ["Rýži uvař. Maso griluj nebo opeč na rozpálené pánvi 3 minuty z každé strany, až zkaramelizuje. Usmaž volská oka.", "Cook the rice. Grill or sear the pork in a very hot pan for 3 minutes a side until caramelised. Fry the eggs sunny side up.", 15, "7 0 8"],
      ["Zbytek rybí omáčky smíchej se zbytkem cukru, limetkou, chilli a 3 lžícemi vody. Podávej rýži s masem, vejcem, okurkou a rajčaty a omáčkou.", "Mix the rest of the fish sauce with the rest of the sugar, the lime, chilli and 3 tbsp of water. Serve the rice with the pork, egg, cucumber and tomatoes and the sauce.", 5, "1 2 11 12 9 10"]] },

  { id: "bun-thit-nuong", n: ["Bún thịt nướng (nudlový salát s grilovaným vepřovým)", "Bún thịt nướng: noodle salad with grilled pork"], s: 3, t: 45, d: 1, m: "salad", c: "vn",
    i: ["pork_shoulder 400", "rice_noodles 200", "lettuce 1", "cucumber 1", "carrot 1", "mint 3tbsp", "coriander 2tbsp", "peanuts 40", "fish_sauce 4tbsp", "sugar 2tbsp", "garlic 3", "lime 2", "chilli 1"],
    st: [["Maso nakrájej na tenké plátky a nalož do 2 lžic rybí omáčky, lžíce cukru a česneku na 30 minut. Pak ho griluj nebo opeč dozlatova.", "Slice the pork thinly and marinate it in 2 tbsp of the fish sauce, a spoonful of sugar and the garlic for 30 minutes. Then grill or fry until golden.", 40, "0 8 9 10"],
      ["Nudle uvař a propláchni studenou vodou. Okurku a mrkev nakrájej na nudličky.", "Cook the noodles and rinse in cold water. Cut the cucumber and carrot into matchsticks.", 8, "1 3 4"],
      ["Do misek dej salát, nudle, zeleninu, bylinky a maso. Zbytek rybí omáčky smíchej s cukrem, limetkou, chilli a 4 lžícemi vody, zalij a posyp arašídy.", "Put lettuce, noodles, veg, herbs and pork in bowls. Mix the rest of the fish sauce with the sugar, lime, chilli and 4 tbsp of water, pour over and scatter with peanuts.", 4, "2 1 3 4 5 6 0 8 9 11 12 7"]] },

  { id: "ca-kho-to", n: ["Cá kho tộ (vietnamská ryba dušená v karamelu)", "Cá kho tộ: Vietnamese caramel fish"], s: 3, t: 35, d: 1, m: "main", c: "vn", k: "onepot",
    i: ["salmon 500", "sugar 3tbsp", "fish_sauce 3tbsp", "garlic 3", "onion 0.5", "pepper 1tsp", "chilli 1", "spring_onion 2", "water 150", "rice 250"],
    st: [["Rýži uvař. V hrnci rozpusť cukr na tmavý karamel, opatrně přilij vodu a rybí omáčku a rozmíchej.", "Cook the rice. Melt the sugar in a pot to a dark caramel, carefully pour in the water and fish sauce and stir.", 15, "9 1 8 2"],
      ["Přidej česnek, cibuli, chilli a pepř, vlož rybu na kusy a na mírném ohni bez pokličky duš 15 minut, občas ji polij šťávou, až zhoustne.", "Add the garlic, onion, chilli and pepper, lay in the fish in pieces and simmer gently, uncovered, for 15 minutes, basting now and then, until the sauce thickens.", 15, "3 4 6 5 0"],
      ["Posyp jarní cibulkou a podávej s rýží.", "Scatter with spring onion and serve with rice.", 0, "7 9"]] },

  { id: "che-chuoi", n: ["Chè chuối (vietnamský banánový dezert s tapiokou a kokosem)", "Chè chuối: banana and coconut dessert"], s: 4, t: 25, d: 1, m: "dessert", c: "vn",
    i: ["banana 4", "coconut_milk 400", "sugar 60", "cornstarch 2tbsp", "peanuts 30", "sesame 1tsp", "water 300", "salt 1pinch"],
    st: [["Banány nakrájej na kousky, posyp lžící cukru a nech 10 minut pustit šťávu.", "Cut the bananas into pieces, sprinkle with a spoonful of sugar and leave for 10 minutes.", 10, "0 2"],
      ["Vodu se zbytkem cukru a solí přiveď k varu, přidej banány a 3 minuty vař. Přilij kokosové mléko a zahusti škrobem rozmíchaným ve vodě (tradičně tapioková zrníčka).", "Bring the water to the boil with the rest of the sugar and the salt, add the bananas and cook for 3 minutes. Pour in the coconut milk and thicken with the cornstarch mixed with water (traditionally tapioca pearls).", 6, "6 2 7 0 1 3"],
      ["Podávej teplé, posypané drcenými arašídy a sezamem.", "Serve warm, scattered with crushed peanuts and sesame.", 1, "4 5"]] },

  // ——— Korea ———
  { id: "galbi-jjim", n: ["Galbi jjim (korejská dušená hovězí žebra)", "Galbi jjim: Korean braised short ribs"], s: 4, t: 150, d: 2, m: "main", c: "kr", k: "festive",
    i: ["beef_chuck 1200", "soy_sauce 6tbsp", "pear 1", "onion 1", "garlic 6", "ginger 15", "sugar 2tbsp", "sesame_oil 1tbsp", "carrot 2", "potato 300", "dates 6pc", "water 600", "rice 300"],
    st: [["Maso (nejlépe žebra) namoč na hodinu do studené vody, pak 5 minut povař a opláchni.", "Soak the meat (short ribs are best) in cold water for an hour, then boil for 5 minutes and rinse.", 65, "0"],
      ["Hrušku, cibuli, česnek a zázvor rozmixuj se sójovou omáčkou, cukrem a sezamovým olejem. Maso s touto směsí dej do hrnce, zalij vodou a přikryté duš 1 hodinu.", "Blend the pear, onion, garlic and ginger with the soy sauce, sugar and sesame oil. Put the meat in a pot with this, add the water and braise, covered, for an hour.", 60, "2 3 4 5 1 6 7 0 11"],
      ["Přidej mrkev a brambory na velké kusy a datle a duš dalších 25 minut, až je maso měkké a šťáva hustá. Podávej s rýží.", "Add the carrots and potatoes in big pieces and the dates and braise for another 25 minutes until the meat is tender and the sauce thick. Serve with rice.", 25, "8 9 10 12"]] },

  { id: "tteokbokki", n: ["Tteokbokki (korejské rýžové válečky v pálivé omáčce)", "Tteokbokki: spicy rice cakes"], s: 2, t: 25, d: 1, m: "snack", c: "kr",
    i: ["gnocchi 400", "gochujang 2tbsp", "chilli_flakes 1tsp", "soy_sauce 1tbsp", "sugar 1tbsp", "cabbage 100", "spring_onion 2", "egg 2", "water 400", "sesame 1tsp"],
    st: [["Vejce uvař natvrdo a oloupej. Vodu přiveď k varu a rozmíchej v ní gochujang, chilli, sójovou omáčku a cukr.", "Hard-boil and peel the eggs. Bring the water to the boil and stir in the gochujang, chilli, soy sauce and sugar.", 10, "7 8 1 2 3 4"],
      ["Přidej válečky (pravé jsou rýžové tteok, gnocchi je dobrá náhrada) a zelí a za míchání vař 8 minut, až omáčka zhoustne.", "Add the rice cakes (real ones are tteok; gnocchi are a good stand-in) and the cabbage and cook, stirring, for 8 minutes until the sauce thickens.", 8, "0 5"],
      ["Přidej vejce a jarní cibulku, promíchej a posyp sezamem.", "Add the eggs and spring onion, toss and sprinkle with sesame.", 1, "7 6 9"]] },

  { id: "sigeumchi-namul", n: ["Sigeumchi namul (korejský špenát se sezamem)", "Sigeumchi namul: Korean sesame spinach"], s: 4, t: 10, d: 1, m: "side", c: "kr",
    i: ["spinach 500", "garlic 1", "soy_sauce 1tbsp", "sesame_oil 1tbsp", "sesame 1tbsp", "salt 1pinch"],
    st: [["Špenát spař na 30 vteřin ve vroucí vodě, zchlaď ve studené a pořádně vymačkej.", "Blanch the spinach in boiling water for 30 seconds, cool in cold water and squeeze out hard.", 3, "0"],
      ["Promíchej s prolisovaným česnekem, sójovou omáčkou, sezamovým olejem, sezamem a špetkou soli. Podává se studené jako banchan.", "Toss with the crushed garlic, soy sauce, sesame oil, sesame and a pinch of salt. Served cold as a banchan.", 2, "1 2 3 4 5"]] },

  { id: "samgyetang", n: ["Samgyetang (korejská kuřecí polévka se zázvorem a rýží)", "Samgyetang: Korean ginseng chicken soup"], s: 4, t: 90, d: 1, m: "soup", c: "kr", k: "onepot",
    i: ["chicken_whole 1200", "sticky_rice 100", "garlic 10", "ginger 30", "dates 6pc", "spring_onion 3", "water 2500", "salt tt", "pepper tt"],
    st: [["Lepkavou rýži namoč na 30 minut. Kuře naplň částí rýže, česneku a datlí a nohy svaž.", "Soak the sticky rice for 30 minutes. Fill the chicken with some of the rice, garlic and dates and tie the legs.", 30, "1 0 2 4"],
      ["Dej do hrnce s vodou, zbytkem rýže, česneku a datlí a zázvorem na plátky a nech táhnout 1 hodinu (pravá verze má i kořen ženšenu).", "Put it in a pot with the water, the rest of the rice, garlic and dates and the sliced ginger and simmer for an hour (the real version also has ginseng root).", 60, "6 1 2 4 3"],
      ["Podávej celé kuře v misce s vývarem, posypané jarní cibulkou; sůl a pepř si každý přidá sám.", "Serve the whole chicken in a bowl of broth, scattered with spring onion; everyone adds salt and pepper themselves.", 2, "0 5"]] },
];
