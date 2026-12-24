// Tenth round: Korean soups and banchan, soups from around the world, salads and drinks, where the library
// was thinnest. Own texts, traditional proportions.
export default [
  // ——— Korea ———
  { id: "miyeok-guk", n: ["Miyeok-guk (korejská polévka z mořské řasy wakame s hovězím)", "Miyeok-guk: Korean seaweed soup with beef"], s: 4, t: 45, d: 1, m: "soup", c: "kr",
    i: ["wakame 20", "beef_chuck 200", "garlic 3", "sesame_oil 1tbsp", "soy_sauce 2tbsp", "fish_sauce 1tsp", "water 1500", "salt tt"],
    st: [["Řasu namoč na 20 minut do studené vody, vymačkej a nakrájej na kratší kousky.", "Soak the seaweed in cold water for 20 minutes, squeeze it out and cut into shorter pieces.", 20, "0"],
      ["Maso na drobné kousky orestuj na sezamovém oleji s česnekem, přidej řasu a 2 minuty restuj se sójovou omáčkou.", "Fry the finely cut beef in the sesame oil with the garlic, add the seaweed and fry for 2 minutes with the soy sauce.", 6, "1 3 2 0 4"],
      ["Zalij vodou a vař mírně 25 minut. Dochuť rybí omáčkou a solí. V Koreji se jí k narozeninám.", "Add the water and simmer for 25 minutes. Season with fish sauce and salt. In Korea it is eaten on birthdays.", 25, "6 5"]] },

  { id: "kongnamul-guk", n: ["Kongnamul-guk (korejská čirá polévka se sójovými klíčky)", "Kongnamul-guk: Korean soybean sprout soup"], s: 4, t: 25, d: 1, m: "soup", c: "kr", k: "budget",
    i: ["bean_sprouts 300", "kombu 10", "water 1500", "garlic 2", "spring_onion 2", "fish_sauce 1tbsp", "soy_sauce 1tsp", "chilli_flakes 0.5tsp"],
    st: [["Kombu vař ve vodě 10 minut a vyndej.", "Simmer the kombu in the water for 10 minutes and take it out.", 10, "1 2"],
      ["Přidej klíčky a česnek a vař přikryté 8 minut (pokličku po cestě nesundávej, klíčky by zhořkly).", "Add the sprouts and garlic and cook covered for 8 minutes (keep the lid on, or the sprouts turn bitter).", 8, "0 3"],
      ["Dochuť rybí a sójovou omáčkou, přidej jarní cibulku a chilli vločky.", "Season with fish and soy sauce, add the spring onion and chilli flakes.", 2, "5 6 4 7"]] },

  { id: "kalguksu", n: ["Kalguksu (korejské domácí nudle nožem v kuřecím vývaru)", "Kalguksu: Korean knife-cut noodle soup"], s: 4, t: 70, d: 2, m: "soup", c: "kr",
    i: ["flour 300", "water 140", "chicken_thigh 400", "zucchini 1", "potato 1pc", "garlic 4", "onion 1", "spring_onion 2", "soy_sauce 2tbsp", "salt 1tsp", "pepper 0.5tsp"],
    st: [["Mouku se 140 ml vody a solí propracuj na tuhé těsto a nech 30 minut odpočinout.", "Knead the flour, 140 ml water and salt into a stiff dough and rest it for 30 minutes.", 30, "0 1 9"],
      ["Kuře vař s cibulí a česnekem ve 2 l vody 30 minut. Maso vyndej, natrhej a vývar sceď.", "Simmer the chicken with the onion and garlic in 2 l water for 30 minutes. Lift out the meat, shred it and strain the stock.", 32, "2 6 5"],
      ["Těsto tence rozválej, popraš moukou, slož a nakrájej nožem na nudle.", "Roll the dough out thin, dust with flour, fold and cut into noodles with a knife.", 10, "0"],
      ["Do vývaru dej brambor na plátky, za 5 minut nudle a cuketu na nudličky a vař 5 minut. Dochuť sójovou omáčkou a pepřem, vrať maso a posyp jarní cibulkou.", "Add the sliced potato to the stock, after 5 minutes the noodles and zucchini strips and cook for 5 minutes. Season with soy sauce and pepper, return the meat and scatter with spring onion.", 12, "4 0 3 8 10 2 7"]] },

  { id: "hobak-jeon", n: ["Hobak-jeon (korejská cuketa smažená ve vajíčku)", "Hobak-jeon: Korean pan-fried zucchini"], s: 3, t: 20, d: 1, m: "side", c: "kr", k: "kids",
    i: ["zucchini 2", "egg 2", "flour 3tbsp", "salt 0.5tsp", "oil 3tbsp", "soy_sauce 2tbsp", "rice_vinegar 1tbsp", "chilli_flakes 1pinch"],
    st: [["Cuketu nakrájej na kolečka 5 mm, osol a nech 5 minut pustit vodu, osuš.", "Slice the zucchini into 5 mm rounds, salt and leave for 5 minutes, then pat dry.", 6, "0 3"],
      ["Obal v mouce a v rozšlehaném vejci a smaž na oleji 2 minuty z každé strany dozlatova.", "Coat in the flour and beaten egg and fry in the oil for 2 minutes a side until golden.", 10, "2 1 4"],
      ["Podávej s omáčkou ze sójové omáčky, octa a chilli vloček.", "Serve with a dip of soy sauce, vinegar and chilli flakes.", 1, "5 6 7"]] },

  { id: "kongnamul-muchim", n: ["Kongnamul-muchim (korejské sójové klíčky se sezamem)", "Kongnamul-muchim: seasoned soybean sprouts"], s: 4, t: 10, d: 1, m: "side", c: "kr", k: "budget",
    i: ["bean_sprouts 300", "sesame_oil 1tbsp", "garlic 1", "spring_onion 1", "sesame 1tsp", "salt 0.5tsp", "chilli_flakes 0.5tsp?"],
    st: [["Klíčky vař v osolené vodě přikryté 5 minut, sceď a nech vychladnout.", "Cook the sprouts in salted water, covered, for 5 minutes, drain and leave to cool.", 6, "0 5"],
      ["Promíchej se sezamovým olejem, nastrouhaným česnekem, jarní cibulkou, sezamem a podle chuti chilli.", "Toss with the sesame oil, grated garlic, spring onion, sesame and chilli to taste.", 2, "1 2 3 4 6"]] },

  // ——— Soups ———
  { id: "wonton-polevka", n: ["Wonton polévka (čínské taštičky s vepřovým v čirém vývaru)", "Wonton soup"], s: 4, t: 50, d: 2, m: "soup", c: "cn",
    i: ["gyoza_wrappers 24", "pork_mince 250", "shrimp 100", "ginger 10", "spring_onion 3", "soy_sauce 2tbsp", "sesame_oil 1tbsp", "chicken_stock 1500", "spinach 150", "pepper 0.5tsp"],
    st: [["Maso, nasekané krevety, zázvor, polovinu jarní cibulky, lžíci sójové omáčky, sezamový olej a pepř smíchej na náplň.", "Mix the mince, chopped shrimp, ginger, half the spring onion, a spoon of soy sauce, the sesame oil and pepper into a filling.", 8, "1 2 3 4 5 6 9"],
      ["Na každý plát dej lžičku náplně, okraje navlhči, přelož a spoj rohy.", "Put a teaspoon of filling on each wrapper, wet the edges, fold over and join the corners.", 20, "0"],
      ["Vývar s druhou lžící sójové omáčky přiveď k varu, vař wontony 4 minuty, poslední minutu se špenátem. Posyp zbylou cibulkou.", "Bring the stock with the second spoon of soy sauce to the boil, cook the wontons for 4 minutes, the last minute with the spinach. Scatter with the rest of the spring onion.", 6, "7 5 0 8 4"]] },

  { id: "sopa-de-lima", n: ["Sopa de lima (yucatánská kuřecí polévka s limetkou a tortillou)", "Sopa de lima: Yucatán chicken and lime soup"], s: 4, t: 50, d: 1, m: "soup", c: "mx",
    i: ["chicken_breast 400", "chicken_stock 1500", "onion 1", "garlic 3", "tomato 2", "bell_pepper 1", "lime 3", "oregano 1tsp", "cinnamon 1pinch", "tortilla 3", "oil 3tbsp", "coriander 2tbsp", "chilli 1?", "salt tt"],
    st: [["Kuře vař ve vývaru 20 minut, vyndej a natrhej.", "Simmer the chicken in the stock for 20 minutes, lift out and shred.", 20, "0 1"],
      ["Na lžíci oleje orestuj cibuli, česnek, papriku a rajčata 6 minut, přidej do vývaru s oreganem, skořicí a šťávou ze 2 limet a vař 10 minut.", "Fry the onion, garlic, pepper and tomatoes in a spoon of the oil for 6 minutes, add to the stock with the oregano, cinnamon and the juice of 2 limes and simmer for 10 minutes.", 16, "10 2 3 5 4 7 8 6"],
      ["Tortilly nakrájej na proužky a osmaž na zbylém oleji dokřupava. Polévku podávej s masem, tortillou, koriandrem, plátky limety a chilli.", "Cut the tortillas into strips and fry in the rest of the oil until crisp. Serve the soup with the chicken, tortilla strips, coriander, lime slices and chilli.", 6, "9 10 0 11 6 12"]] },

  { id: "rosol", n: ["Rosół (polský nedělní slepičí vývar s nudlemi)", "Rosół: Polish Sunday chicken soup"], s: 6, t: 180, d: 1, m: "soup", c: "int", k: "classic",
    i: ["chicken_thigh 800", "beef_bones 400", "carrot 3", "parsley_root 1", "celeriac 100", "leek 1", "onion 1", "allspice 4", "bay_leaf 2", "pepper 8pc~", "noodles 200", "parsley 2tbsp", "water 3000", "salt 2tsp"],
    st: [["Maso a kosti dej do studené vody, pomalu přiveď k varu a sbírej pěnu.", "Put the meat and bones into cold water, bring slowly to the boil and skim.", 20, "0 1 12"],
      ["Cibuli rozpul a opal řezem na suché pánvi dočerna. Přidej ji s kořenovou zeleninou, pórkem, novým kořením, bobkovým listem, pepřem a solí a nech táhnout velmi mírně 2,5 hodiny (nesmí bublat).", "Halve the onion and char the cut sides in a dry pan. Add it with the root vegetables, leek, allspice, bay, pepper and salt and barely simmer for 2½ hours (it must not boil).", 150, "6 2 3 4 5 7 8 9 13"],
      ["Vývar sceď, mrkev nakrájej na kolečka. Podávej s uvařenými nudlemi, mrkví a petrželkou.", "Strain the stock and slice the carrots. Serve with cooked noodles, the carrot and parsley.", 12, "10 2 11"]] },

  { id: "okroshka", n: ["Okroška (studená ruská polévka s podmáslím, okurkou a koprem)", "Okroshka: cold buttermilk soup"], s: 4, t: 30, d: 1, m: "soup", c: "int", k: "nocook",
    i: ["buttermilk 1000", "potato 3pc", "egg 3", "cucumber 2", "radish 8pc", "ham 150", "dill 3tbsp", "spring_onion 3", "sour_cream 100", "mustard 1tsp", "salt 1tsp"],
    st: [["Brambory ve slupce a vejce uvař, nech vychladnout a oloupej.", "Boil the potatoes in their skins and the eggs, cool and peel.", 25, "1 2"],
      ["Brambory, vejce, okurky, ředkvičky a šunku nakrájej na malé kostičky, přidej nasekaný kopr a jarní cibulku.", "Dice the potatoes, eggs, cucumbers, radishes and ham small and add the chopped dill and spring onion.", 10, "1 2 3 4 5 6 7"],
      ["Zakysanou smetanu rozmíchej s hořčicí, solí a podmáslím, zalij zeleninu a nech hodinu vychladit.", "Whisk the sour cream with the mustard, salt and buttermilk, pour over and chill for an hour.", 3, "8 9 10 0"]] },

  // ——— Salads ———
  { id: "kisir", n: ["Kısır (turecký bulgurový salát s rajčatovou pastou a petrželkou)", "Kısır: Turkish bulgur salad"], s: 4, t: 30, d: 1, m: "salad", c: "me", k: "mealprep",
    i: ["bulgur 200", "water 250", "tomato_paste 2tbsp", "chilli_flakes 1tsp", "olive_oil 4tbsp", "lemon 1", "tomato 2", "cucumber 1", "spring_onion 4", "parsley 4tbsp", "mint 2tbsp", "salt 1tsp"],
    st: [["Bulgur zalij horkou osolenou vodou, přikryj a nech 15 minut nabobtnat.", "Pour hot salted water over the bulgur, cover and leave for 15 minutes to swell.", 15, "0 1 11"],
      ["Ještě teplý promíchej s rajčatovou pastou, chilli a olejem, až zčervená, a nech vychladnout.", "While still warm, mix with the tomato paste, chilli and oil until red, and leave to cool.", 5, "2 3 4"],
      ["Vmíchej nadrobno nakrájená rajčata, okurku, jarní cibulku, petrželku a mátu a citronovou šťávu.", "Stir in the finely chopped tomatoes, cucumber, spring onion, parsley and mint and the lemon juice.", 8, "6 7 8 9 10 5"]] },

  { id: "coban-salatasi", n: ["Çoban salatası (turecký pastýřský salát)", "Çoban salatası: Turkish shepherd’s salad"], s: 4, t: 15, d: 1, m: "salad", c: "me", k: "nocook budget",
    i: ["tomato 4", "cucumber 2", "bell_pepper 1", "red_onion 1", "parsley 3tbsp", "olive_oil 3tbsp", "lemon 1", "salt 1tsp"],
    st: [["Rajčata, okurky, papriku a cibuli nakrájej na drobné kostičky, cibuli prosol a promni.", "Dice the tomatoes, cucumbers, pepper and onion small; rub the onion with a little salt.", 10, "0 1 2 3 7"],
      ["Smíchej s petrželkou, olejem a citronovou šťávou a hned podávej.", "Toss with the parsley, oil and lemon juice and serve at once.", 2, "4 5 6"]] },

  { id: "sunomono", n: ["Sunomono (japonský okurkový salát s wakame v rýžovém octu)", "Sunomono: Japanese cucumber and wakame salad"], s: 4, t: 20, d: 1, m: "side", c: "jp", k: "nocook",
    i: ["cucumber 2", "wakame 5", "rice_vinegar 4tbsp", "sugar 1tbsp", "soy_sauce 1tsp", "salt 0.5tsp", "sesame 1tsp"],
    st: [["Wakame namoč na 10 minut. Okurky nakrájej na tenké plátky, osol a po 5 minutách vymačkej.", "Soak the wakame for 10 minutes. Slice the cucumbers thinly, salt them and squeeze out after 5 minutes.", 10, "1 0 5"],
      ["Ocet s cukrem a sójovou omáčkou rozmíchej, smíchej s okurkou a řasou a posyp sezamem.", "Stir the sugar and soy sauce into the vinegar, toss with the cucumber and seaweed and sprinkle with sesame.", 3, "2 3 4 6"]] },

  // ——— Drinks ———
  { id: "matcha-latte-led", n: ["Ledové matcha latte", "Iced matcha latte"], s: 1, t: 5, d: 1, m: "drink", c: "jp", k: "nocook",
    i: ["matcha 1tsp", "water 50", "milk 200", "honey 1tsp", "ice 120"],
    st: [["Matchu prošlehej s teplou (ne vroucí, asi 80 °C) vodou a medem do hladka a pěny.", "Whisk the matcha with warm (not boiling, about 80 °C) water and the honey until smooth and frothy.", 2, "0 1 3"],
      ["Do sklenice dej led a mléko a navrch nalij matchu.", "Fill a glass with ice and milk and pour the matcha on top.", 1, "4 2"]] },

  { id: "zazvorovy-caj-citron-med", n: ["Zázvorový čaj s citronem a medem", "Ginger tea with lemon and honey"], s: 2, t: 15, d: 1, m: "drink", c: "int", k: "budget",
    i: ["ginger 40", "water 600", "lemon 1", "honey 2tbsp", "cinnamon 1pinch?"],
    st: [["Zázvor nakrájej na tenké plátky a vař ve vodě 10 minut.", "Slice the ginger thinly and simmer in the water for 10 minutes.", 10, "0 1"],
      ["Odstav, přidej citronovou šťávu, med a podle chuti skořici. Med přidávej, až čaj trochu zchladne.", "Take off the heat and add the lemon juice, honey and cinnamon to taste. Add the honey only once it stops boiling.", 2, "2 3 4"]] },
];
