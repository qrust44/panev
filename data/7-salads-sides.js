// Salads and sides, including fruit-only (fruitarian) dishes. Own texts.
export default [
  { id: "coleslaw", n: ["Coleslaw", "Coleslaw"], s: 6, t: 15, d: 1, m: "side", c: "us", k: "nocook budget",
    i: ["cabbage 400", "red_cabbage 150", "carrot 2", "mayonnaise 100", "yogurt 80", "vinegar 1tbsp", "sugar 1tsp", "mustard 1tsp", "salt tt", "pepper tt"],
    st: [["Zelí nakrouhej najemno, mrkev nastrouhej.", "Finely shred the cabbages and grate the carrots.", 0, "0 1 2"],
      ["Smíchej majonézu, jogurt, ocet, cukr, hořčici, sůl a pepř a promíchej se zeleninou. Nech 20 minut odležet.", "Mix the mayonnaise, yogurt, vinegar, sugar, mustard, salt and pepper and toss with the vegetables. Leave 20 minutes.", 20, "3 4 5 6 7 8 9"]] },

  { id: "okurkovy-salat", n: ["Okurkový salát s koprem", "Cucumber salad with dill"], s: 4, t: 10, d: 1, m: "side", c: "cz", k: "nocook budget",
    i: ["cucumber 2", "vinegar 3tbsp", "water 100ml", "sugar 2tsp", "salt tt", "dill 5", "sour_cream 80?"],
    st: [["Okurky nakrájej na tenké plátky.", "Slice the cucumbers very thinly.", 0, "0"],
      ["Zalij nálevem z vody, octa, cukru a soli, posyp koprem a nech 15 minut v lednici. Kdo chce, přidá zakysanou smetanu.", "Pour over a dressing of water, vinegar, sugar and salt, add the dill and chill 15 minutes. Add sour cream if you like.", 15, "1 2 3 4 5 6"]] },

  { id: "salat-nicoise", n: ["Salát niçoise", "Niçoise salad"], s: 2, t: 25, d: 1, m: "salad", c: "fr", k: "",
    i: ["waxy_potato 300", "green_beans 150", "egg 2", "tuna_can 1pc", "cherry_tomato 150", "olives 40", "lettuce 0.5pc", "anchovy 4pc?", "olive_oil 3tbsp", "wine_vinegar 1tbsp", "dijon 1tsp", "salt tt"],
    st: [["Brambory uvař doměkka, fazolky poslední 4 minuty s nimi. Vejce uvař 8 minut.", "Boil the potatoes until tender, adding the beans for the last 4 minutes. Boil the eggs 8 minutes.", 18, "0 1 2"],
      ["Rozšlehej olej, ocet, hořčici a sůl.", "Whisk the oil, vinegar, mustard and salt.", 0, "8 9 10 11"],
      ["Na salát rozlož brambory, fazolky, tuňáka, rajčátka, olivy, půlky vajec a ančovičky a zalij dresinkem.", "Arrange the potatoes, beans, tuna, tomatoes, olives, halved eggs and anchovies on the lettuce and pour over the dressing.", 0, "3 4 5 6 7"]] },

  { id: "salat-kinoa", n: ["Quinoa salát s pečenou zeleninou a fetou", "Quinoa salad with roast vegetables and feta"], s: 4, t: 40, d: 1, m: "salad", c: "int", k: "mealprep oven",
    i: ["quinoa 200", "sweet_potato 1pc", "bell_pepper 2", "red_onion 1", "olive_oil 4tbsp", "chickpeas 240", "feta 120", "rocket 60", "lemon 1", "honey 1tsp", "salt tt", "pepper tt"],
    st: [["Batát, papriky a cibuli nakrájej, promíchej s polovinou oleje a solí a peč na {200} 25 minut.", "Chop the sweet potato, peppers and onion, toss with half the oil and salt and roast at {200} for 25 minutes.", 25, "1 2 3 4 10"],
      ["Quinou propláchni a vař 15 minut. Sceď a nech vychladnout.", "Rinse the quinoa and simmer 15 minutes. Drain and cool.", 15, "0"],
      ["Rozšlehej zbytek oleje s citronem, medem, solí a pepřem.", "Whisk the remaining oil with the lemon, honey, salt and pepper.", 0, "8 9 11"],
      ["Smíchej quinou, zeleninu, cizrnu a rukolu s dresinkem a navrch rozdrob fetu.", "Toss the quinoa, vegetables, chickpeas and rocket with the dressing and crumble over the feta.", 0, "5 6 7"]] },

  { id: "cuketove-nudle", n: ["Cuketové nudle s pestem a krevetami", "Zucchini noodles with pesto and shrimp"], s: 2, t: 15, d: 1, m: "main", c: "it", k: "",
    i: ["zucchini 2", "shrimp 250", "olive_oil 2tbsp", "garlic 2", "basil 30", "pine_nuts 25", "parmesan 30", "cherry_tomato 150", "lemon 0.5", "salt tt", "pepper tt"],
    st: [["Cukety nakrájej škrabkou nebo spiralizérem na nudle.", "Cut the zucchini into noodles with a peeler or spiralizer.", 0, "0"],
      ["Bazalku, oříšky, sýr, polovinu oleje a citron rozmixuj na pesto.", "Blend the basil, nuts, cheese, half the oil and the lemon into a pesto.", 0, "4 5 6 8"],
      ["Na zbytku oleje opeč krevety s česnekem 3 minuty. Přidej rajčátka a cuketu a jen 1 minutu prohřej.", "Fry the shrimp with the garlic in the remaining oil for 3 minutes. Add the tomatoes and zucchini and warm for just 1 minute.", 4, "1 2 3 7"],
      ["Promíchej s pestem, osol a opepři.", "Toss with the pesto and season.", 0, "9 10"]] },

  { id: "pecene-brambory", n: ["Křupavé pečené brambory s rozmarýnem", "Crispy rosemary roast potatoes"], s: 4, t: 60, d: 1, m: "side", c: "uk", k: "oven budget",
    i: ["potato 1000", "olive_oil 4tbsp", "rosemary 3pc", "garlic 4", "salt tt"],
    st: [["Brambory oloupej, nakrájej na velké kusy a 8 minut je povař v osolené vodě. Sceď a zatřes s nimi v hrnci, ať mají rozbité okraje.", "Peel and chunk the potatoes and parboil 8 minutes in salted water. Drain and shake them in the pan to rough up the edges.", 8, "0 4"],
      ["Na plechu rozehřej olej v troubě na {220}, vsyp brambory, obrať je v oleji a peč 40 minut. V polovině je otoč.", "Heat the oil on a tray in the oven at {220}, tip in the potatoes, turn them in the oil and roast 40 minutes, turning halfway.", 40, "1"],
      ["Posledních 10 minut přidej rozmarýn a nerozloupané stroužky česneku.", "Add the rosemary and unpeeled garlic for the last 10 minutes.", 10, "2 3"]] },

  { id: "pecena-zelenina", n: ["Pečená kořenová zelenina", "Roast root vegetables"], s: 4, t: 45, d: 1, m: "side", c: "int", k: "oven budget",
    i: ["carrot 4", "parsley_root 2", "beetroot 2pc", "red_onion 2", "olive_oil 3tbsp", "thyme 1tsp", "honey 1tbsp", "salt tt", "pepper tt"],
    st: [["Zeleninu nakrájej na podobně velké kusy a promíchej s olejem, tymiánem, solí a pepřem.", "Cut the vegetables into similar chunks and toss with the oil, thyme, salt and pepper.", 0, "0 1 2 3 4 5 7 8"],
      ["Peč na {200} 35 minut. Posledních 5 minut pokap medem.", "Roast at {200} for 35 minutes, drizzling with honey for the last 5.", 35, "6"]] },

  { id: "rizi-bisi", n: ["Rizi bizi", "Rice with peas"], s: 4, t: 25, d: 1, m: "side", c: "cz", k: "budget kids",
    i: ["rice 250", "butter 20", "onion 0.5", "peas 200", "veg_stock 550ml", "salt tt"],
    st: [["Na másle osmahni cibuli, přidej rýži a minutu ji opékej.", "Soften the onion in the butter, add the rice and toast for a minute.", 3, "0 1 2"],
      ["Zalij vývarem, osol a vař pod pokličkou 15 minut. Posledních 5 minut přidej hrášek.", "Add the stock, season and cook covered for 15 minutes, adding the peas for the last 5.", 15, "3 4 5"]] },

  { id: "cervene-zeli", n: ["Dušené červené zelí s jablkem", "Braised red cabbage with apple"], s: 6, t: 60, d: 1, m: "side", c: "cz", k: "festive budget",
    i: ["red_cabbage 800", "apple 2", "onion 1", "butter 30", "brown_sugar 2tbsp", "vinegar 3tbsp", "cloves 3", "bay_leaf 1", "water 150ml", "salt tt"],
    st: [["Na másle osmahni cibuli a cukr, až lehce zkaramelizuje.", "Fry the onion with the sugar in the butter until lightly caramelised.", 5, "2 3 4"],
      ["Přidej nakrouhané zelí, nastrouhaná jablka, ocet, koření a vodu. Osol.", "Add the shredded cabbage, grated apples, vinegar, spices and water. Season.", 0, "0 1 5 6 7 8 9"],
      ["Duš pod pokličkou asi 50 minut doměkka.", "Braise covered for about 50 minutes until soft.", 50, ""]] },

  { id: "ovocny-salat", n: ["Ovocný salát s limetkou a mátou", "Fruit salad"], s: 4, t: 15, d: 1, m: "dessert", c: "int", k: "nocook kids",
    i: ["mango 1", "pineapple 300", "strawberries 250", "kiwi 2", "grapes 200", "orange 1", "lime 1", "almonds 30?"],
    st: [["Ovoce nakrájej na kousky o velikosti sousta.", "Cut the fruit into bite-sized pieces.", 0, "0 1 2 3 4"],
      ["Pomeranč vymačkej, smíchej s limetkovou šťávou a nastrouhanou kůrou a přelij ovoce. Posyp nasekanými mandlemi.", "Mix the orange juice with the lime juice and zest and pour over. Sprinkle with chopped almonds.", 0, "5 6 7"]] },

  { id: "melounovy-salat", n: ["Melounový salát s okurkou a limetkou", "Watermelon, cucumber and lime salad"], s: 4, t: 10, d: 1, m: "salad", c: "int", k: "nocook",
    i: ["watermelon 800", "cucumber 1", "lime 1", "olive_oil 1tbsp", "pumpkin_seeds 30", "salt 1pinch"],
    st: [["Meloun a okurku nakrájej na kostky.", "Cut the watermelon and cucumber into cubes.", 0, "0 1"],
      ["Pokap limetkou a olejem, lehce osol a posyp semínky.", "Dress with lime and oil, salt lightly and scatter with the seeds.", 0, "2 3 4 5"]],
    x: ["Špetka soli zvýrazní sladkost melounu.", "A pinch of salt makes the melon taste sweeter."] },

  { id: "avokado-rajce-salat", n: ["Salát z avokáda, rajčat a manga", "Avocado, tomato and mango salad"], s: 2, t: 10, d: 1, m: "salad", c: "int", k: "nocook",
    i: ["avocado 2", "cherry_tomato 250", "mango 0.5", "lime 1", "olive_oil 1tbsp", "sunflower_seeds 20", "chilli 0.5?", "salt 1pinch"],
    st: [["Avokádo, rajčátka a mango nakrájej na kousky.", "Cut the avocado, tomatoes and mango into pieces.", 0, "0 1 2"],
      ["Zalij limetkovou šťávou a olejem, osol a posyp semínky a chilli.", "Dress with lime juice and oil, salt lightly and sprinkle with the seeds and chilli.", 0, "3 4 5 6 7"]] },

  { id: "rajcatovy-salat-cibule", n: ["Rajčatový salát s cibulí", "Tomato and onion salad"], s: 4, t: 10, d: 1, m: "side", c: "cz", k: "nocook budget",
    i: ["tomato 6", "onion 1", "olive_oil 2tbsp", "vinegar 1tbsp", "sugar 1tsp", "salt tt", "pepper tt", "chives 5"],
    st: [["Rajčata nakrájej na měsíčky, cibuli na tenká kolečka.", "Cut the tomatoes into wedges and the onion into thin rings.", 0, "0 1"],
      ["Zalij olejem, octem s cukrem, osol, opepři a posyp pažitkou.", "Dress with the oil and the vinegar with sugar, season and add the chives.", 0, "2 3 4 5 6 7"]] },

  { id: "salat-cocka-feta", n: ["Čočkový salát s fetou a mátou", "Lentil salad with feta and mint"], s: 4, t: 30, d: 1, m: "salad", c: "gr", k: "mealprep",
    i: ["lentils 200", "red_onion 0.5", "cherry_tomato 200", "cucumber 0.5", "feta 120", "mint 10", "parsley 10", "olive_oil 4tbsp", "lemon 1", "dijon 1tsp", "salt tt", "pepper tt"],
    st: [["Čočku vař 20 minut, aby zůstala celá. Sceď.", "Simmer the lentils for 20 minutes so they hold their shape. Drain.", 20, "0"],
      ["Ještě teplou ji promíchej s dresinkem z oleje, citronu, hořčice, soli a pepře.", "Toss while warm with a dressing of oil, lemon, mustard, salt and pepper.", 0, "7 8 9 10 11"],
      ["Přidej zeleninu, bylinky a rozdrobenou fetu.", "Add the vegetables, herbs and crumbled feta.", 0, "1 2 3 4 5 6"]] },

  { id: "asijsky-okurkovy", n: ["Asijský okurkový salát se sezamem", "Smashed cucumber salad"], s: 2, t: 10, d: 1, m: "side", c: "cn", k: "nocook",
    i: ["cucumber 1", "garlic 1", "soy_sauce 1tbsp", "rice_vinegar 1tbsp", "sesame_oil 1tsp", "sugar 0.5tsp", "chilli_flakes 1pinch", "sesame 1tsp", "salt 1pinch"],
    st: [["Okurku rozklepni plochou nože nebo válečkem a nalámej na kousky. Osol a nech 10 minut.", "Smash the cucumber with the flat of a knife or a rolling pin and break into chunks. Salt and leave 10 minutes.", 10, "0 8"],
      ["Slij vodu a promíchej s česnekem, sójovkou, octem, olejem, cukrem a chilli. Posyp sezamem.", "Pour off the water and toss with the garlic, soy sauce, vinegar, oil, sugar and chilli. Sprinkle with sesame.", 0, "1 2 3 4 5 6 7"]] },

  { id: "pecene-batatove-hranolky", n: ["Pečené batátové hranolky", "Baked sweet potato fries"], s: 2, t: 35, d: 1, m: "side", c: "us", k: "oven kids",
    i: ["sweet_potato 2pc", "cornstarch 1tbsp", "olive_oil 2tbsp", "smoked_paprika 1tsp", "salt tt"],
    st: [["Batáty nakrájej na hranolky, promíchej se škrobem (díky němu zkřupnou), olejem, paprikou a solí.", "Cut the sweet potatoes into fries and toss with the cornstarch (it crisps them), oil, paprika and salt.", 0, "0 1 2 3 4"],
      ["Rozlož v jedné vrstvě na plech a peč na {220} 25 minut. V polovině je otoč.", "Spread in one layer on a tray and bake at {220} for 25 minutes, turning halfway.", 25, ""]] },

  { id: "fazolkovy-salat", n: ["Zelené fazolky s mandlemi", "Green beans with almonds"], s: 4, t: 15, d: 1, m: "side", c: "fr", k: "",
    i: ["green_beans 500", "butter 20", "almonds 40", "garlic 1", "lemon 0.5", "salt tt"],
    st: [["Fazolky vař v osolené vodě 5 minut a zchlaď ve studené vodě.", "Boil the beans in salted water for 5 minutes and cool in cold water.", 5, "0 5"],
      ["Na másle opeč plátky mandlí a česnek, přidej fazolky a prohřej. Pokap citronem.", "Toast the sliced almonds and garlic in the butter, add the beans and warm through. Finish with lemon.", 3, "1 2 3 4"]] },

  { id: "kuskus-salat", n: ["Kuskus s bylinkami a citronem", "Herby lemon couscous"], s: 4, t: 10, d: 1, m: "side", c: "me", k: "budget",
    i: ["couscous 200", "veg_stock 250ml", "olive_oil 2tbsp", "lemon 1", "parsley 15", "mint 10", "raisins 30?", "salt tt"],
    st: [["Kuskus zalij vroucím vývarem, přikryj a nech 5 minut.", "Pour the boiling stock over the couscous, cover and leave 5 minutes.", 5, "0 1"],
      ["Rozdrob vidličkou a vmíchej olej, citron, bylinky a rozinky.", "Fluff with a fork and stir in the oil, lemon, herbs and raisins.", 0, "2 3 4 5 6 7"]] },

  { id: "salat-cervena-repa", n: ["Salát z červené řepy s kozím sýrem a ořechy", "Beetroot salad with feta and walnuts"], s: 2, t: 15, d: 1, m: "salad", c: "int", k: "",
    i: ["beetroot 3pc", "rocket 60", "feta 100", "walnuts 40", "olive_oil 2tbsp", "balsamic 1tbsp", "honey 1tsp", "salt tt"],
    st: [["Uvařenou řepu nakrájej na měsíčky.", "Cut the cooked beetroot into wedges.", 0, "0"],
      ["Rukolu dej na talíř, přidej řepu, rozdrobený sýr a ořechy. Zalij olejem rozšlehaným s balsamikem, medem a solí.", "Put the rocket on plates with the beetroot, crumbled cheese and walnuts. Dress with the oil whisked with the balsamic, honey and salt.", 0, "1 2 3 4 5 6 7"]] }
];
