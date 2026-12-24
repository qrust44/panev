// Sixth round: salads, sides and snacks, the meals with the fewest recipes. Well-known, highly rated
// classics from many cuisines; own texts, traditional proportions.
export default [
  // ——— Salads ———
  { id: "kureci-salat-sezam", n: ["Asijský salát s kuřetem, zelím a sezamovou zálivkou", "Asian chicken salad with cabbage and sesame dressing"], s: 3, t: 25, d: 1, m: "salad", c: "int", k: "mealprep",
    i: ["chicken_breast 400", "cabbage 300", "red_cabbage 150", "carrot 2", "spring_onion 3", "coriander 3tbsp", "peanuts 40", "soy_sauce 2tbsp", "rice_vinegar 2tbsp", "sesame_oil 1tbsp", "honey 1tbsp", "ginger 10", "lime 1", "sesame 1tbsp"],
    st: [["Kuře vlož do vroucí osolené vody, stáhni plamen a nech 12 minut jen táhnout. Nech ho vychladnout ve vodě a natrhej na nudličky.", "Put the chicken in boiling salted water, turn down the heat and poach for 12 minutes. Let it cool in the water and shred it.", 15, "0"],
      ["Obě zelí najemno nakrájej, mrkev nastrouhej na nudličky, cibulku nasekej.", "Finely shred both cabbages, cut the carrots into matchsticks and chop the spring onions.", 8, "1 2 3 4"],
      ["Rozmíchej sójovou omáčku, ocet, sezamový olej, med, nastrouhaný zázvor a limetovou šťávu. Promíchej se zeleninou a kuřetem a posyp koriandrem, arašídy a sezamem.", "Whisk the soy sauce, vinegar, sesame oil, honey, grated ginger and lime juice. Toss with the veg and chicken and scatter with coriander, peanuts and sesame.", 4, "7 8 9 10 11 12 0 5 6 13"]] },

  { id: "salat-cocka-pecena-repa", n: ["Salát z čočky s pečenou červenou řepou, fetou a vlašskými ořechy", "Lentil and roast beetroot salad with feta and walnuts"], s: 4, t: 50, d: 1, m: "salad", c: "int", k: "mealprep oven",
    i: ["lentils 200", "beetroot 400", "feta 150", "walnuts 50", "rocket 60", "red_onion 0.5", "olive_oil 4tbsp", "balsamic 2tbsp", "honey 1tsp", "thyme 0.5tsp", "salt tt", "pepper tt"],
    st: [["Řepu oloupej, nakrájej na měsíčky, pokapej lžící oleje, posyp tymiánem a peč na {200} 35 minut doměkka.", "Peel the beetroot, cut into wedges, drizzle with a spoonful of oil, sprinkle with thyme and roast at {200} for 35 minutes until tender.", 35, "1 6 9"],
      ["Čočku uvař doměkka (20 minut), sceď a ještě teplou promíchej se zbytkem oleje, octem, medem, solí a pepřem.", "Boil the lentils until tender (20 minutes), drain and while still warm toss with the rest of the oil, the vinegar, honey, salt and pepper.", 20, "0 6 7 8"],
      ["Přidej řepu, nakrájenou cibuli a rukolu, navrch rozdrob fetu a posyp opraženými ořechy.", "Add the beetroot, sliced onion and rocket, crumble the feta over and scatter with toasted walnuts.", 4, "1 5 4 2 3"]] },

  { id: "dakos", n: ["Dakos (krétský salát s rajčaty a fetou na sucharech)", "Dakos: Cretan tomato and feta salad on rusks"], s: 2, t: 15, d: 1, m: "salad", c: "gr", k: "nocook",
    i: ["bread 4", "tomato 3", "feta 120", "olives 40", "capers 1tbsp", "oregano 1tsp", "olive_oil 4tbsp", "red_onion 0.5?", "salt tt"],
    st: [["Chleba nakrájej silněji a vysuš v troubě na {150} 15 minut na suchary (nebo použij hotové). Pokapej je vodou a polovinou oleje.", "Slice the bread thickly and dry it in the oven at {150} for 15 minutes into rusks (or use ready-made ones). Sprinkle with water and half the oil.", 15, "0 6"],
      ["Rajčata nastrouhej nahrubo, osol a rozlož na suchary. Navrch rozdrob fetu, přidej olivy, kapary a cibuli, posyp oreganem a zalij zbytkem oleje.", "Coarsely grate the tomatoes, salt and spread over the rusks. Crumble the feta on top, add olives, capers and onion, sprinkle with oregano and drizzle with the rest of the oil.", 5, "1 2 3 4 7 5 6"]] },

  { id: "teply-salat-dyne-cizrna", n: ["Teplý salát z pečené dýně, cizrny a špenátu", "Warm roast squash, chickpea and spinach salad"], s: 3, t: 40, d: 1, m: "salad", c: "int", k: "oven mealprep",
    i: ["pumpkin 600", "chickpeas 400", "spinach 100", "red_onion 1", "olive_oil 3tbsp", "cumin 1tsp", "smoked_paprika 1tsp", "tahini 2tbsp", "lemon 1", "pumpkin_seeds 30", "salt tt"],
    st: [["Dýni nakrájej na kostky, cizrnu sceď a osuš. Promíchej s cibulí na měsíčky, olejem, kmínem, paprikou a solí a peč na {210} 30 minut.", "Cube the squash, drain and dry the chickpeas. Toss with the onion in wedges, the oil, cumin, paprika and salt and roast at {210} for 30 minutes.", 30, "0 1 3 4 5 6"],
      ["Tahini rozmíchej s citronovou šťávou, špetkou soli a vodou na řídkou zálivku.", "Whisk the tahini with the lemon juice, a pinch of salt and water into a pourable dressing.", 3, "7 8"],
      ["Horkou zeleninu promíchej se špenátem, aby trochu zvadl, pokapej zálivkou a posyp semínky.", "Toss the hot veg with the spinach so it wilts a little, drizzle with the dressing and scatter with the seeds.", 2, "2 7 9"]] },

  { id: "yam-woon-sen", n: ["Yam woon sen (thajský salát ze skleněných nudlí s krevetami)", "Yam woon sen: Thai glass noodle salad with prawns"], s: 2, t: 20, d: 1, m: "salad", c: "th",
    i: ["glass_noodles 100", "shrimp 200", "pork_mince 100?", "tomato 1", "red_onion 0.5", "celery 1", "coriander 2tbsp", "lime 2", "fish_sauce 2tbsp", "sugar 1tsp", "chilli 2", "peanuts 30"],
    st: [["Nudle namoč do horké vody na 5 minut a sceď. Krevety (a maso) 2–3 minuty povař v troše vody a sceď.", "Soak the noodles in hot water for 5 minutes and drain. Simmer the prawns (and pork) in a little water for 2–3 minutes and drain.", 8, "0 1 2"],
      ["Rozmíchej limetovou šťávu, rybí omáčku, cukr a nasekané chilli.", "Mix the lime juice, fish sauce, sugar and chopped chilli.", 2, "7 8 9 10"],
      ["Promíchej nudle, krevety, rajče na měsíčky, cibuli, celer na plátky a koriandr se zálivkou a posyp arašídy. Podávej hned.", "Toss the noodles, prawns, tomato wedges, onion, sliced celery and coriander with the dressing and scatter with peanuts. Serve at once.", 4, "0 1 2 3 4 5 6 11"]] },

  { id: "ensalada-mixta", n: ["Ensalada mixta (španělský míchaný salát s tuňákem a vejcem)", "Ensalada mixta: Spanish mixed salad with tuna and egg"], s: 2, t: 15, d: 1, m: "salad", c: "es", k: "nocook budget",
    i: ["lettuce 1", "tomato 2", "tuna_can 160", "egg 2", "olives 40", "red_onion 0.5", "corn 80", "carrot 1", "olive_oil 3tbsp", "wine_vinegar 1tbsp", "salt tt"],
    st: [["Vejce uvař natvrdo (10 minut), zchlaď a nakrájej na čtvrtky.", "Hard-boil the eggs (10 minutes), cool and quarter.", 10, "3"],
      ["Salát natrhej, rajčata nakrájej na měsíčky, cibuli na kroužky, mrkev nastrouhej. Rozlož na talíře, přidej kukuřici, olivy, tuňáka a vejce.", "Tear the lettuce, cut the tomatoes into wedges and the onion into rings and grate the carrot. Arrange on plates with the corn, olives, tuna and eggs.", 6, "0 1 5 7 6 4 2 3"],
      ["Osol a zalij olejem a octem až u stolu.", "Salt and dress with the oil and vinegar at the table.", 0, "8 9"]] },

  { id: "salat-hruska-niva", n: ["Salát s hruškou, nivou a vlašskými ořechy", "Pear, blue cheese and walnut salad"], s: 2, t: 10, d: 1, m: "salad", c: "fr", k: "nocook",
    i: ["lettuce 1", "rocket 50", "pear 1", "blue_cheese 80", "walnuts 40", "honey 1tsp", "dijon 1tsp", "olive_oil 3tbsp", "wine_vinegar 1tbsp", "salt tt"],
    st: [["Ořechy nasucho opraž a nahrubo nalámej. Hrušku nakrájej na tenké plátky.", "Toast the walnuts in a dry pan and break them up roughly. Slice the pear thinly.", 4, "4 2"],
      ["Rozmíchej hořčici, med, ocet, olej a sůl.", "Whisk the mustard, honey, vinegar, oil and salt.", 2, "6 5 8 7"],
      ["Natrhaný salát a rukolu promíchej se zálivkou, rozlož hrušku, rozdrob nivu a posyp ořechy.", "Toss the torn lettuce and rocket with the dressing, lay over the pear, crumble the blue cheese and scatter with the walnuts.", 2, "0 1 2 3 4"]] },

  { id: "okurkovy-salat-kopr-jogurt", n: ["Okurkový salát s koprem a jogurtem po polsku (mizeria)", "Mizeria: Polish cucumber salad with dill"], s: 4, t: 15, d: 1, m: "side", c: "int", k: "nocook budget",
    i: ["cucumber 2", "sour_cream 150", "dill 2tbsp", "lemon 0.5", "sugar 0.5tsp", "salt tt", "pepper tt"],
    st: [["Okurky nakrájej na tenká kolečka, osol a nech 10 minut pustit vodu. Vodu slij.", "Slice the cucumbers thinly, salt and leave for 10 minutes to release their water. Pour it off.", 10, "0"],
      ["Smíchej se zakysanou smetanou, koprem, citronovou šťávou, cukrem a pepřem. Podávej vychlazené k řízku nebo bramborám.", "Mix with the sour cream, dill, lemon juice, sugar and pepper. Serve chilled with schnitzel or potatoes.", 3, "1 2 3 4"]] },

  { id: "vinegret", n: ["Vinegret (ruský salát z červené řepy, brambor a kyselého zelí)", "Vinegret: beetroot, potato and sauerkraut salad"], s: 6, t: 60, d: 1, m: "salad", c: "int", k: "budget mealprep",
    i: ["beetroot 500", "potato 400", "carrot 2", "pickles 150", "sauerkraut 150", "peas 150", "red_onion 1", "oil 4tbsp", "dill 2tbsp", "salt tt", "pepper tt"],
    st: [["Řepu, brambory a mrkev uvař ve slupce doměkka (řepa asi 50 minut, brambory a mrkev 25), nech vychladnout a oloupej.", "Boil the beetroot, potatoes and carrots in their skins until tender (beetroot about 50 minutes, potatoes and carrots 25), let cool and peel.", 50, "0 1 2"],
      ["Všechno nakrájej na malé kostičky, okurky a cibuli také. Řepu nejdřív promíchej se lžící oleje, ať salát celý nezčervená.", "Cut everything into small dice, the pickles and onion too. Toss the beetroot with a spoonful of oil first so the whole salad doesn't turn red.", 10, "0 1 2 3 6 7"],
      ["Smíchej se zelím, hráškem, zbytkem oleje a koprem, osol a opepři.", "Mix with the sauerkraut, peas, the rest of the oil and the dill and season.", 2, "4 5 7 8"]] },

  { id: "salat-mango-avokado-krevety", n: ["Salát s mangem, avokádem a krevetami", "Mango, avocado and prawn salad"], s: 2, t: 15, d: 1, m: "salad", c: "int",
    i: ["shrimp 250", "mango 1", "avocado 1", "lettuce 1", "red_onion 0.5", "coriander 2tbsp", "lime 1", "olive_oil 2tbsp", "chilli 1?", "garlic 1", "salt tt"],
    st: [["Krevety s česnekem opeč na lžíci oleje 2–3 minuty, až zrůžoví, a osol.", "Fry the prawns with the garlic in a spoonful of oil for 2–3 minutes until pink and salt them.", 4, "0 9 7"],
      ["Mango a avokádo nakrájej na kostky, cibuli nadrobno. Promíchej s natrhaným salátem, koriandrem, chilli, limetovou šťávou a zbytkem oleje a navrch dej krevety.", "Cube the mango and avocado and finely chop the onion. Toss with the torn lettuce, coriander, chilli, lime juice and the rest of the oil and put the prawns on top.", 6, "1 2 4 3 5 8 6 7 0"]] },

  { id: "oi-muchim", n: ["Oi muchim (korejský pikantní okurkový salát)", "Oi muchim: Korean spicy cucumber salad"], s: 4, t: 15, d: 1, m: "side", c: "kr", k: "nocook",
    i: ["cucumber 2", "chilli_flakes 1tbsp", "garlic 1", "soy_sauce 1tbsp", "rice_vinegar 1tbsp", "sugar 1tsp", "sesame_oil 1tsp", "sesame 1tsp", "spring_onion 1", "salt tt"],
    st: [["Okurky nakrájej na plátky, osol a nech 10 minut odstát, pak lehce vymačkej.", "Slice the cucumbers, salt and leave for 10 minutes, then squeeze lightly.", 10, "0"],
      ["Promíchej s chilli, prolisovaným česnekem, sójovou omáčkou, octem, cukrem, sezamovým olejem, cibulkou a sezamem.", "Toss with the chilli, crushed garlic, soy sauce, vinegar, sugar, sesame oil, spring onion and sesame.", 3, "1 2 3 4 5 6 8 7"]] },

  { id: "izraelsky-salat", n: ["Izraelský salát (drobně krájená zelenina s citronem a petrželí)", "Israeli salad: finely diced vegetables with lemon"], s: 4, t: 15, d: 1, m: "salad", c: "me", k: "nocook budget",
    i: ["tomato 4", "cucumber 2", "bell_pepper 1", "red_onion 0.5", "parsley 3tbsp", "mint 1tbsp", "lemon 1", "olive_oil 3tbsp", "salt tt", "pepper tt"],
    st: [["Rajčata, okurky, papriku a cibuli nakrájej na co nejmenší kostičky (čím menší, tím lepší).", "Dice the tomatoes, cucumbers, pepper and onion as small as you can (the smaller the better).", 10, "0 1 2 3"],
      ["Promíchej s nasekanou petrželí a mátou, citronovou šťávou a olejem, osol a opepři. Podávej hned.", "Toss with the chopped parsley and mint, the lemon juice and oil and season. Serve at once.", 2, "4 5 6 7"]] },

  // ——— Sides ———
  { id: "kroupove-rizoto", n: ["Kroupové rizoto s houbami a parmazánem", "Pearl barley risotto with mushrooms and parmesan"], s: 4, t: 50, d: 1, m: "side", c: "int",
    i: ["pearl_barley 250", "mushrooms 300", "onion 1", "garlic 2", "veg_stock 1000", "butter 30", "parmesan 50", "thyme 0.5tsp", "white_wine 100?", "parsley 1tbsp", "salt tt"],
    st: [["Na polovině másla osmahni cibuli s česnekem, přidej kroupy a 2 minuty opékej. Podlij vínem a nech ho odpařit.", "Fry the onion and garlic in half the butter, add the barley and toast for 2 minutes. Add the wine and let it evaporate.", 6, "5 2 3 0 8"],
      ["Postupně podlévej horkým vývarem a míchej, asi 35 minut, až jsou kroupy měkké a krémové.", "Add the hot stock a ladle at a time, stirring, for about 35 minutes until the barley is tender and creamy.", 35, "4 0"],
      ["Mezitím na pánvi opeč houby s tymiánem. Vmíchej je do krup se zbytkem másla a parmazánem a posyp petrželkou.", "Meanwhile fry the mushrooms with the thyme. Stir them into the barley with the rest of the butter and the parmesan and scatter with parsley.", 8, "1 7 5 6 9"]] },

  { id: "dusena-kapusta", n: ["Dušená kapusta se smetanou a muškátovým oříškem", "Creamed savoy cabbage with nutmeg"], s: 4, t: 30, d: 1, m: "side", c: "cz", k: "classic budget",
    i: ["savoy_cabbage 800", "potato 200", "onion 1", "garlic 2", "butter 30", "cream 100", "nutmeg 0.25tsp", "caraway 0.5tsp", "salt tt", "pepper tt"],
    st: [["Kapustu nakrájej na nudličky a brambory na kostičky. Vař je v osolené vodě s kmínem 12 minut doměkka a sceď.", "Shred the cabbage and dice the potatoes. Boil them in salted water with the caraway for 12 minutes until soft and drain.", 15, "0 1 7"],
      ["Na másle osmahni cibuli s česnekem, přidej kapustu s bramborami, část brambor rozmačkej, vmíchej smetanu a muškát a 5 minut povař.", "Fry the onion and garlic in the butter, add the cabbage, crush some of the potato, stir in the cream and nutmeg and simmer for 5 minutes.", 8, "4 2 3 0 1 5 6"]],
    x: ["Patří k pečenému masu, karbanátkům nebo k vajíčku.", "Goes with roast meat, patties or a fried egg."] },

  { id: "pecene-fenykl-parmazan", n: ["Pečený fenykl s parmazánem", "Roast fennel with parmesan"], s: 4, t: 45, d: 1, m: "side", c: "it", k: "oven",
    i: ["fennel 3", "olive_oil 3tbsp", "parmesan 40", "lemon 0.5", "garlic 2", "thyme 0.5tsp", "salt tt", "pepper tt"],
    st: [["Fenykl nakrájej na měsíčky, promíchej s olejem, plátky česneku, tymiánem, solí a pepřem a rozlož na plech.", "Cut the fennel into wedges, toss with the oil, sliced garlic, thyme, salt and pepper and spread on a tray.", 5, "0 1 4 5"],
      ["Peč na {200} 25 minut, posyp parmazánem a peč dalších 10 minut dozlatova. Pokapej citronem.", "Roast at {200} for 25 minutes, sprinkle with parmesan and roast for 10 more minutes until golden. Squeeze over the lemon.", 35, "2 3"]] },

  { id: "fazolky-mandle", n: ["Zelené fazolky s mandlemi a máslem (haricots verts amandine)", "Green beans amandine"], s: 4, t: 15, d: 1, m: "side", c: "fr",
    i: ["green_beans 500", "almonds 40", "butter 30", "lemon 0.5", "garlic 1", "salt tt"],
    st: [["Fazolky vař v osolené vodě 5 minut, aby zůstaly křupavé, a zchlaď je ve studené vodě.", "Boil the beans in salted water for 5 minutes so they stay crisp, then cool them in cold water.", 6, "0"],
      ["Na másle opraž plátky mandlí s česnekem dozlatova, přidej fazolky, prohřej a pokapej citronem.", "Toast the flaked almonds with the garlic in the butter until golden, add the beans, heat through and squeeze over the lemon.", 5, "2 1 4 0 3"]] },

  { id: "ruzickova-kapusta-slanina", n: ["Růžičková kapusta se slaninou a medem", "Brussels sprouts with bacon and honey"], s: 4, t: 30, d: 1, m: "side", c: "us", k: "oven festive",
    i: ["brussels_sprouts 600", "bacon 100", "olive_oil 2tbsp", "honey 1tbsp", "balsamic 1tbsp", "salt tt", "pepper tt"],
    st: [["Kapustičky rozpul, promíchej s olejem, solí a pepřem a s nakrájenou slaninou rozlož na plech.", "Halve the sprouts, toss with the oil, salt and pepper and spread on a tray with the chopped bacon.", 5, "0 2 1"],
      ["Peč na {210} 20–25 minut, až jsou okraje tmavé a křupavé. Pokapej medem a octem a promíchej.", "Roast at {210} for 20–25 minutes until the edges are dark and crisp. Drizzle with honey and vinegar and toss.", 25, "3 4"]] },

  { id: "bulgur-pilaf", n: ["Bulgurový pilaf s rajčaty a paprikou (turecký)", "Turkish bulgur pilaf with tomato and pepper"], s: 4, t: 30, d: 1, m: "side", c: "me", k: "onepot budget",
    i: ["bulgur 250", "onion 1", "bell_pepper 1", "tomato_paste 1tbsp", "tomato 1", "butter 20", "olive_oil 1tbsp", "veg_stock 500", "mint 0.5tsp", "salt tt"],
    st: [["Na másle a oleji osmahni cibuli s paprikou, přidej protlak a nastrouhané rajče a 3 minuty povař.", "Fry the onion and pepper in the butter and oil, add the tomato paste and grated tomato and cook for 3 minutes.", 8, "5 6 1 2 3 4"],
      ["Vsyp bulgur, zalij horkým vývarem, osol, přidej mátu a přikryté na mírném ohni vař 12 minut. Stáhni, přikryj utěrkou a nech 10 minut dojít.", "Add the bulgur, pour in the hot stock, salt, add the mint and cook, covered, over a low heat for 12 minutes. Take off the heat, cover with a cloth and leave for 10 minutes.", 22, "0 7 8"]] },

  { id: "kimchi-domaci", n: ["Domácí kimchi (rychlé, z čínského zelí)", "Quick homemade kimchi"], s: 10, t: 60, d: 2, m: "side", c: "kr", k: "mealprep",
    i: ["cabbage 1200", "salt 60", "garlic 6", "ginger 20", "fish_sauce 3tbsp", "chilli_flakes 4tbsp", "sugar 1tbsp", "spring_onion 4", "carrot 1", "radish 150"],
    st: [["Zelí nakrájej na kousky 4 cm, prosyp solí, promíchej a nech 1 hodinu (občas promíchej), až změkne. Pořádně ho propláchni a nech okapat.", "Cut the cabbage into 4 cm pieces, sprinkle with salt, toss and leave for an hour (tossing now and then) until soft. Rinse it well and drain.", 60, "0 1"],
      ["Rozmixuj česnek, zázvor, rybí omáčku, chilli a cukr na pastu.", "Blend the garlic, ginger, fish sauce, chilli and sugar into a paste.", 3, "2 3 4 5 6"],
      ["V rukavicích promíchej zelí s pastou, cibulkou, nudličkami mrkve a ředkve. Natlač do sklenic, zavři a nech 1–2 dny při pokojové teplotě, pak dej do lednice.", "Wearing gloves, mix the cabbage with the paste, spring onions, carrot and radish matchsticks. Pack into jars, close and leave at room temperature for 1–2 days, then refrigerate.", 10, "0 5 7 8 9"]],
    x: ["V lednici vydrží týdny a postupně kysne. Vegansky: místo rybí omáčky sójová.", "Keeps for weeks in the fridge and gets more sour. Vegan: soy sauce instead of fish sauce."] },

  { id: "bratkartoffeln", n: ["Opečené brambory s cibulí a slaninou (Bratkartoffeln)", "Bratkartoffeln: German fried potatoes"], s: 4, t: 40, d: 1, m: "side", c: "int", k: "budget",
    i: ["waxy_potato 1000", "onion 1", "bacon 100", "butter 20", "oil 2tbsp", "caraway 0.5tsp", "marjoram 0.5tsp", "chives 1tbsp", "salt tt", "pepper tt"],
    st: [["Brambory uvař ve slupce (nejlépe den předem), oloupej a nakrájej na plátky.", "Boil the potatoes in their skins (best the day before), peel and slice.", 25, "0"],
      ["Na oleji v široké pánvi opékej brambory v jedné vrstvě, neobracej je moc často, až jsou zespodu zlaté. Přidej slaninu, cibuli a máslo a opékej dalších 8 minut.", "Fry the potatoes in one layer in a wide pan of oil without turning them too often until golden underneath. Add the bacon, onion and butter and fry for 8 more minutes.", 15, "4 0 2 1 3"],
      ["Okořeň kmínem, majoránkou, solí a pepřem a posyp pažitkou.", "Season with caraway, marjoram, salt and pepper and scatter with chives.", 1, "5 6 7"]] },

  { id: "ryze-s-nudlemi", n: ["Arabská rýže s nudlemi (ruz bil šaarija)", "Arabic rice with vermicelli"], s: 4, t: 30, d: 1, m: "side", c: "me", k: "budget",
    i: ["rice 300", "pasta 60", "butter 30", "water 600", "salt tt"],
    st: [["Rýži propláchni a nech 10 minut okapat. Na másle opraž nalámané tenké nudle dozlatova.", "Rinse the rice and let it drain for 10 minutes. Toast the broken thin noodles in the butter until golden.", 12, "0 1 2"],
      ["Přidej rýži, promíchej, zalij vroucí vodou, osol a přikryté vař na mírném ohni 15 minut. Nech 5 minut dojít a prohrábni vidličkou.", "Add the rice, stir, pour in boiling water, salt and cook, covered, over a low heat for 15 minutes. Rest for 5 minutes and fluff with a fork.", 20, "0 3"]] },

  { id: "pecena-mrkev-med-tahini", n: ["Pečená mrkev s medem, kmínem a tahini", "Roast carrots with honey, cumin and tahini"], s: 4, t: 35, d: 1, m: "side", c: "me", k: "oven",
    i: ["carrot 8", "olive_oil 2tbsp", "honey 1tbsp", "cumin 1tsp", "tahini 2tbsp", "lemon 0.5", "sesame 1tsp", "parsley 1tbsp", "salt tt"],
    st: [["Mrkev podélně rozpul, promíchej s olejem, medem, kmínem a solí a peč na {210} 25–30 minut, až zkaramelizuje.", "Halve the carrots lengthways, toss with the oil, honey, cumin and salt and roast at {210} for 25–30 minutes until caramelised.", 30, "0 1 2 3"],
      ["Tahini rozmíchej s citronem a vodou, pokapej mrkev a posyp sezamem a petrželkou.", "Whisk the tahini with lemon and water, drizzle over the carrots and scatter with sesame and parsley.", 3, "4 5 6 7"]] },

  // ——— Snacks ———
  { id: "tiropitakia", n: ["Tiropitakia (řecké trojúhelníčky z těsta filo se sýrem)", "Tiropitakia: Greek cheese filo triangles"], s: 6, t: 45, d: 2, m: "snack", c: "gr", k: "festive oven",
    i: ["filo 250", "feta 250", "ricotta 150", "egg 1", "mint 1tbsp", "butter 80", "pepper tt"],
    st: [["Fetu rozdrob a smíchej s ricottou, vejcem, mátou a pepřem.", "Crumble the feta and mix with the ricotta, egg, mint and pepper.", 4, "1 2 3 4"],
      ["Pláty filo nakrájej podélně na pruhy 7 cm a potři rozpuštěným máslem. Na konec pruhu dej lžičku náplně a skládej do trojúhelníku až do konce.", "Cut the filo lengthways into 7 cm strips and brush with melted butter. Put a teaspoon of filling at one end and fold into a triangle all the way along.", 20, "0 5"],
      ["Potři máslem a peč na {190} 20 minut dozlatova.", "Brush with butter and bake at {190} for 20 minutes until golden.", 20, "5"]] },

  { id: "pimientos-asados", n: ["Pimientos asados (pečené papriky s česnekem a olivovým olejem)", "Pimientos asados: roasted peppers with garlic"], s: 4, t: 50, d: 1, m: "snack", c: "es", k: "oven nocook",
    i: ["bell_pepper 4", "garlic 2", "olive_oil 4tbsp", "wine_vinegar 1tbsp", "salt tt", "bread 4?"],
    st: [["Papriky celé peč na {220} 35 minut, obracej je, až slupka zčerná. Dej je do misky, přikryj a nech 10 minut zapařit.", "Roast the whole peppers at {220} for 35 minutes, turning, until the skin blackens. Put them in a bowl, cover and leave to steam for 10 minutes.", 45, "0"],
      ["Sloupni slupku, vyndej semínka a natrhej na proužky. Zalij olejem, octem, plátky česneku a osol. Podávej s chlebem.", "Peel off the skin, remove the seeds and tear into strips. Dress with the oil, vinegar, sliced garlic and salt. Serve with bread.", 5, "0 2 3 1 5"]] },

  { id: "orechy-rozmaryn-med", n: ["Ořechová směs s rozmarýnem a medem", "Rosemary and honey roasted nuts"], s: 8, t: 20, d: 1, m: "snack", c: "int", k: "festive",
    i: ["walnuts 100", "cashews 100", "almonds 100", "hazelnuts 80", "honey 2tbsp", "butter 15", "rosemary 1tsp", "chilli_flakes 0.25tsp", "salt 1tsp"],
    st: [["Med s máslem rozpusť a promíchej s ořechy, nasekaným rozmarýnem, chilli a solí.", "Melt the honey with the butter and toss with the nuts, chopped rosemary, chilli and salt.", 3, "4 5 0 1 2 3 6 7"],
      ["Rozlož na plech s papírem a peč na {170} 12–15 minut, v půlce promíchej. Nech vychladnout, ztvrdnou.", "Spread on a lined tray and roast at {170} for 12–15 minutes, stirring halfway. Let them cool; they crisp up.", 15, "0 1 2 3"]] },

  { id: "kesu-pomazanka", n: ["Kešu sýrová pomazánka s česnekem a bylinkami (veganská)", "Vegan cashew cheese spread with garlic and herbs"], s: 6, t: 15, d: 1, m: "snack", c: "int", k: "nocook",
    i: ["cashews 200", "lemon 1", "garlic 1", "chives 2tbsp", "dill 1tbsp", "olive_oil 2tbsp", "salt 0.5tsp", "water 80"],
    st: [["Kešu namoč aspoň na 4 hodiny (nebo 15 minut do vroucí vody) a sceď.", "Soak the cashews for at least 4 hours (or 15 minutes in boiling water) and drain.", 15, "0"],
      ["Rozmixuj je s citronovou šťávou, česnekem, olejem, solí a vodou dohladka. Vmíchej nasekanou pažitku a kopr. Podávej na chleba nebo k zelenině.", "Blend them with the lemon juice, garlic, oil, salt and water until smooth. Stir in the chopped chives and dill. Serve on bread or with vegetables.", 5, "0 1 2 5 6 7 3 4"]] },

  { id: "pita-chipsy", n: ["Pečené pita chipsy s oreganem a sezamem", "Baked pita chips with oregano and sesame"], s: 4, t: 20, d: 1, m: "snack", c: "me", k: "oven budget",
    i: ["pita 4", "olive_oil 3tbsp", "oregano 1tsp", "sesame 1tbsp", "salt 0.5tsp", "lemon 0.5"],
    st: [["Pity rozřízni na dva plátky a nakrájej na trojúhelníky. Promíchej s olejem, oreganem, sezamem a solí.", "Split the pittas into two layers and cut into triangles. Toss with the oil, oregano, sesame and salt.", 5, "0 1 2 3 4"],
      ["Peč na {190} 8–10 minut dokřupava a pokapej citronem. Podávej s hummusem nebo tzatziki.", "Bake at {190} for 8–10 minutes until crisp and squeeze over the lemon. Serve with hummus or tzatziki.", 10, "5"]] },

  { id: "cha-gio", n: ["Chả giò (vietnamské smažené závitky s masem)", "Chả giò: Vietnamese fried spring rolls"], s: 6, t: 60, d: 2, m: "snack", c: "vn", k: "festive",
    i: ["rice_paper 20", "pork_mince 400", "shrimp 150", "glass_noodles 40", "carrot 1", "mushrooms 60", "onion 0.5", "egg 1", "fish_sauce 1tbsp", "pepper 0.5tsp", "oil 800~", "lettuce 1", "mint 2tbsp"],
    st: [["Nudle namoč, sceď a nastříhej. Krevety a houby nasekej, mrkev nastrouhej. Smíchej s masem, cibulí, vejcem, rybí omáčkou a pepřem.", "Soak, drain and snip the noodles. Chop the prawns and mushrooms and grate the carrot. Mix with the mince, onion, egg, fish sauce and pepper.", 15, "3 1 5 4 2 6 7 8 9"],
      ["Rýžový papír na chvilku namoč, dej na něj lžíci náplně, zahni boky a pevně zaroluj do závitku 8 cm.", "Dip a rice paper briefly, put a spoonful of filling on it, fold in the sides and roll up tightly into an 8 cm roll.", 25, "0"],
      ["Smaž v oleji na {170} 6–8 minut dozlatova, nejdřív na nižší teplotě, aby se maso propeklo. Podávej zabalené v salátu s mátou.", "Fry in oil at {170} for 6–8 minutes until golden, starting cooler so the meat cooks through. Serve wrapped in lettuce with mint.", 15, "10 11 12"]] },

  { id: "gimbap", n: ["Gimbap (korejské rolky z rýže a nori se zeleninou a vejcem)", "Gimbap: Korean rice and seaweed rolls"], s: 4, t: 50, d: 2, m: "snack", c: "kr", k: "mealprep",
    i: ["rice 300", "nori 5", "egg 3", "carrot 2", "spinach 150", "ham 100", "pickles 80", "sesame_oil 2tbsp", "sesame 1tbsp", "soy_sauce 1tbsp", "oil 1tbsp", "salt tt"],
    st: [["Rýži uvař a smíchej se lžící sezamového oleje, sezamem a solí. Vejce osmaž na tenkou omeletu a nakrájej na proužky.", "Cook the rice and mix it with a spoonful of sesame oil, the sesame and salt. Fry the eggs into a thin omelette and cut into strips.", 20, "0 7 8 2 10"],
      ["Mrkev na nudličky krátce osmahni, špenát spař, vymačkej a ochuť sójovou omáčkou. Šunku a okurky nakrájej na proužky.", "Briefly fry the carrot matchsticks, blanch and squeeze the spinach and season it with soy sauce. Cut the ham and pickles into strips.", 10, "3 4 9 5 6"],
      ["Na nori rozprostři tenkou vrstvu rýže (nahoře nech 2 cm), naskládej proužky a pevně zaroluj. Potři zbytkem sezamového oleje a nakrájej ostrým mokrým nožem.", "Spread a thin layer of rice on a nori sheet (leave 2 cm free at the top), lay on the strips and roll up tightly. Brush with the rest of the sesame oil and slice with a sharp wet knife.", 15, "1 0 2 3 4 5 6 7"]] },

  { id: "htipiti", n: ["Pomazánka z pečené papriky a fety (htipiti)", "Htipiti: roasted pepper and feta dip"], s: 6, t: 40, d: 1, m: "snack", c: "gr", k: "oven",
    i: ["bell_pepper 3", "feta 200", "greek_yogurt 80", "garlic 1", "chilli_flakes 0.5tsp", "olive_oil 2tbsp", "oregano 0.5tsp"],
    st: [["Papriky upeč na {220} 30 minut doměkka, nech zapařit pod pokličkou, oloupej a zbav semínek.", "Roast the peppers at {220} for 30 minutes until soft, let them steam under a lid, peel and deseed.", 35, "0"],
      ["Rozmačkej je vidličkou nebo krátce rozmixuj s fetou, jogurtem, česnekem, chilli a olejem, ať zůstanou kousky. Posyp oreganem.", "Mash them with a fork or pulse briefly with the feta, yogurt, garlic, chilli and oil, leaving it a little chunky. Sprinkle with oregano.", 4, "0 1 2 3 4 5 6"]] },

  { id: "pogacsa", n: ["Pogácsa (maďarské slané pagáčky se sýrem)", "Pogácsa: Hungarian cheese scones"], s: 10, t: 60, d: 2, m: "snack", c: "hu", k: "festive oven",
    i: ["flour 400", "butter 150", "sour_cream 200", "dry_yeast 1pc", "egg 2", "cheddar 120", "salt 1tsp", "sugar 1tsp", "caraway 1tsp?"],
    st: [["Mouku s droždím, cukrem a solí zpracuj s máslem na drobenku, přidej zakysanou smetanu, jedno vejce a polovinu sýra a vypracuj vláčné těsto. Nech 30 minut odpočinout.", "Rub the butter into the flour with the yeast, sugar and salt, add the sour cream, one egg and half the cheese and knead into a smooth dough. Rest for 30 minutes.", 40, "0 3 7 6 1 2 4 5"],
      ["Vyválej na 2 cm, povrch nožem nařízni do mřížky a vykrajuj kolečka 4 cm. Potři rozšlehaným vejcem a posyp zbytkem sýra (a kmínem).", "Roll out to 2 cm, score the top in a crisscross and cut out 4 cm rounds. Brush with beaten egg and scatter with the rest of the cheese (and caraway).", 10, "0 4 5 8"],
      ["Peč na {200} 18–20 minut dozlatova.", "Bake at {200} for 18–20 minutes until golden.", 20, "0"]] },
];
