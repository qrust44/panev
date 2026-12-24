// Fish, plus dishes for carnivore, keto and paleo eaters. Own texts.
export default [
  { id: "steak-maslo", n: ["Hovězí steak s máslem", "Pan-seared steak with butter"], s: 2, t: 20, d: 2, m: "main", c: "int", k: "classic",
    i: ["beef_steak 2pc", "salt tt", "pepper tt?", "butter 30", "lard 10"],
    st: [["Steaky vyndej z lednice aspoň 30 minut předem, osuš je a štědře osol.", "Take the steaks out of the fridge at least 30 minutes ahead, pat dry and salt generously.", 0, "0 1"],
      ["Litinovou pánev rozpal do kouře, přidej sádlo a steaky opékej 2–3 minuty z každé strany. Neposouvej je.", "Heat a cast iron pan until smoking, add the lard and sear the steaks 2–3 minutes a side without moving them.", 5, "4"],
      ["Přidej máslo a poslední minutu steaky lžící přelévej pěnícím máslem.", "Add the butter and baste the steaks with the foaming butter for the last minute.", 1, "3"],
      ["Nech je 5 minut odpočinout na prkénku, pak nakrájej napříč vláknem. Opepři.", "Rest 5 minutes on a board, then slice across the grain. Add pepper.", 5, "2"]],
    x: ["Středně propečený steak má uvnitř kolem 55 °C. S teploměrem nemusíš hádat.", "Medium-rare is about 55 °C inside; a thermometer saves guessing."] },

  { id: "kureci-stehna-krupava", n: ["Křupavá kuřecí stehna z trouby", "Crispy oven chicken thighs"], s: 4, t: 50, d: 1, m: "main", c: "int", k: "oven budget",
    i: ["chicken_thigh_skin 6pc", "salt tt", "butter 20"],
    st: [["Stehna osuš papírovou utěrkou a ze všech stran osol. Suchá kůže je základ křupavosti.", "Pat the thighs dry with kitchen paper and salt all over. Dry skin is the key to crackling.", 0, "0 1"],
      ["Dej je kůží nahoru na plech, navrch kousky másla, a peč na {210} asi 40 minut, až je kůže zlatá a křupavá.", "Lay them skin up on a tray with small knobs of butter and roast at {210} for about 40 minutes until golden and crisp.", 40, "2"]] },

  { id: "pecene-kridla", n: ["Pečená kuřecí křídla", "Baked chicken wings"], s: 4, t: 55, d: 1, m: "snack", c: "us", k: "oven kids",
    i: ["chicken_wings 1200", "baking_powder 1tbsp", "salt 2tsp", "butter 40", "hot_paprika 1tsp", "garlic 1"],
    st: [["Křídla osuš a promíchej s práškem do pečiva a solí. Prášek vytáhne z kůže vlhkost a kůže pak zkřupne.", "Pat the wings dry and toss with the baking powder and salt. It draws moisture out of the skin so it crisps.", 0, "0 1 2"],
      ["Rozlož je na mřížku nad plechem a peč 20 minut na {120}, pak 30 minut na {220}.", "Spread on a rack over a tray and bake 20 minutes at {120}, then 30 minutes at {220}.", 50, ""],
      ["Rozpusť máslo s pálivou paprikou a česnekem a křídla v něm obal.", "Melt the butter with the hot paprika and garlic and toss the wings in it.", 0, "3 4 5"]] },

  { id: "pork-belly", n: ["Pečený vepřový bůček s křupavou kůží", "Crispy roast pork belly"], s: 8, t: 150, d: 2, m: "main", c: "cz", k: "oven festive",
    i: ["pork_belly 1500", "salt 1tbsp", "caraway 1tsp?", "garlic 4?", "water 300ml"],
    st: [["Kůži bůčku nařízni do mřížky (jen kůži, ne maso), osuš a vetři do ní sůl. Ideálně nech přes noc odkryté v lednici.", "Score the skin in a grid (skin only, not the meat), pat dry and rub in the salt. Ideally leave uncovered in the fridge overnight.", 0, "0 1"],
      ["Spodní stranu potři česnekem a kmínem. Dej kůží nahoru do pekáče s vodou a peč na {160} 2 hodiny.", "Rub the underside with garlic and caraway. Put skin side up in a tin with the water and roast at {160} for 2 hours.", 120, "2 3 4"],
      ["Na konci zvyš teplotu na {240} a peč 20–25 minut, až kůže nabubří a zkřupne.", "Turn the oven up to {240} for 20–25 minutes until the skin puffs and crackles.", 22, ""]] },

  { id: "jehneci-kotlety", n: ["Jehněčí kotletky na másle", "Lamb chops with butter"], s: 2, t: 20, d: 1, m: "main", c: "gr", k: "",
    i: ["lamb 6pc", "salt tt", "butter 25", "rosemary 1pc?", "garlic 2?"],
    st: [["Kotletky osol a nech 20 minut při pokojové teplotě.", "Salt the chops and leave 20 minutes at room temperature.", 0, "0 1"],
      ["Na rozpálené pánvi je opékej 3 minuty z každé strany. Opeč i tukový okraj, postav je na hranu.", "Sear in a hot pan 3 minutes a side, also standing them on the fatty edge to render it.", 7, ""],
      ["Přidej máslo, rozmarýn a česnek a kotletky přelévej. Nech 3 minuty odpočinout.", "Add the butter, rosemary and garlic and baste. Rest 3 minutes.", 3, "2 3 4"]] },

  { id: "hovezi-placky", n: ["Hovězí placky s vejcem a sýrem", "Beef patties with egg and cheese"], s: 2, t: 15, d: 1, m: "main", c: "us", k: "budget",
    i: ["beef_mince 400", "salt tt", "butter 15", "egg 2", "cheddar 40"],
    st: [["Z masa vytvaruj 4 placky (moc ho nehněť) a osol je.", "Shape the beef into 4 patties without kneading and salt them.", 0, "0 1"],
      ["Opeč je na rozpálené pánvi 3 minuty z každé strany. V poslední minutě na ně polož sýr.", "Fry in a hot pan 3 minutes a side, adding the cheese for the last minute.", 6, "4"],
      ["Na másle usmaž volská oka a podávej je na plackách.", "Fry the eggs in the butter and serve them on the patties.", 3, "2 3"]] },

  { id: "losos-maslo", n: ["Losos na másle s citronem", "Butter-basted salmon"], s: 2, t: 15, d: 1, m: "main", c: "int", k: "",
    i: ["salmon 2pc", "salt tt", "butter 30", "lemon 0.5?", "dill 5?"],
    st: [["Lososa osuš a osol.", "Pat the salmon dry and salt it.", 0, "0 1"],
      ["Opékej ho na pánvi kůží dolů na středním ohni 5 minut, až je kůže křupavá.", "Cook skin side down over medium heat for 5 minutes until the skin is crisp.", 5, ""],
      ["Otoč ho, přidej máslo a 2 minuty ho přelévej. Podávej s citronem a koprem.", "Flip, add the butter and baste for 2 minutes. Serve with lemon and dill.", 2, "2 3 4"]] },

  { id: "krevety-cesnek", n: ["Krevety na másle a česneku", "Garlic butter shrimp"], s: 2, t: 10, d: 1, m: "main", c: "es", k: "",
    i: ["shrimp 400", "butter 40", "garlic 4", "chilli_flakes 0.5tsp", "lemon 0.5", "parsley 10", "salt tt", "baguette 120?"],
    st: [["Na másle krátce osmahni plátky česneku a chilli.", "Briefly fry the sliced garlic and chilli in the butter.", 1, "1 2 3"],
      ["Přidej krevety, osol a opékej 2–3 minuty, až zrůžoví.", "Add the shrimp, season and cook 2–3 minutes until pink.", 3, "0 6"],
      ["Pokap citronem, posyp petrželkou a podávej s bagetou na vytírání.", "Finish with lemon and parsley and serve with bread for mopping up.", 0, "4 5 7"]] },

  { id: "carnivore-miska", n: ["Masová snídaňová miska (carnivore)", "Carnivore breakfast bowl"], s: 1, t: 15, d: 1, m: "breakfast", c: "int", k: "",
    i: ["beef_mince 150", "bacon 40", "egg 2", "butter 10", "salt tt"],
    st: [["Slaninu opeč dokřupava a vyndej. Na výpeku opeč maso, rozdrob ho a osol.", "Fry the bacon until crisp and set aside. Brown the mince in the fat, breaking it up, and season.", 8, "0 1 4"],
      ["Na másle usmaž vejce, dej je na maso a navrch nadrob slaninu.", "Fry the eggs in the butter, put them on the beef and crumble over the bacon.", 3, "2 3"]] },

  { id: "vajecna-pomazanka", n: ["Vaječná pomazánka s máslem", "Egg and butter spread"], s: 2, t: 15, d: 1, m: "snack", c: "cz", k: "budget",
    i: ["egg 5", "butter 40", "cream_cheese 40", "salt tt", "chives 5?", "mustard 1tsp?"],
    st: [["Vejce vař 9 minut natvrdo, zchlaď a oloupej.", "Hard-boil the eggs for 9 minutes, cool and peel.", 9, "0"],
      ["Nastrouhej je najemno a smíchej s měkkým máslem, sýrem a solí (a pažitkou a hořčicí).", "Finely grate them and mix with the soft butter, cream cheese and salt (plus chives and mustard).", 0, "1 2 3 4 5"]] },

  { id: "pstruh-mandle", n: ["Pstruh na másle s mandlemi", "Trout with brown butter and almonds"], s: 2, t: 25, d: 1, m: "main", c: "fr", k: "classic",
    i: ["trout 2pc", "flour 2tbsp", "salt tt", "oil 1tbsp", "butter 40", "almonds 40", "lemon 1", "parsley 10", "potato 500"],
    st: [["Brambory uvař v osolené vodě.", "Boil the potatoes in salted water.", 20, "8"],
      ["Pstruhy osuš, osol uvnitř i venku a obal v mouce.", "Pat the trout dry, salt inside and out and dust with flour.", 0, "0 1 2"],
      ["Opeč je na oleji a trošce másla, asi 5 minut z každé strany, dozlatova. Vyndej.", "Fry in the oil and a little butter, about 5 minutes a side, until golden. Set aside.", 10, "3 4"],
      ["Na zbytku másla opeč plátky mandlí dozlatova, přidej citron a petržel a přelij rybu.", "Toast the sliced almonds in the rest of the butter until golden, add lemon and parsley and pour over the fish.", 2, "5 6 7"]] },

  { id: "treska-rajcata", n: ["Treska pečená s rajčaty a olivami", "Baked cod with tomatoes and olives"], s: 4, t: 30, d: 1, m: "main", c: "it", k: "oven onepot",
    i: ["cod 4pc", "cherry_tomato 400", "olives 80", "capers 1tbsp", "garlic 3", "olive_oil 3tbsp", "oregano 1tsp", "lemon 1", "salt tt", "pepper tt", "parsley 10"],
    st: [["Rajčátka, olivy, kapary a česnek promíchej v pekáči s olejem a oregánem a peč 10 minut na {200}.", "Toss the tomatoes, olives, capers and garlic with the oil and oregano in a dish and roast 10 minutes at {200}.", 10, "1 2 3 4 5 6"],
      ["Přidej osolené kusy tresky a peč dalších 12 minut, až ryba zbělá a rozpadá se na lupínky.", "Nestle in the seasoned cod and roast 12 more minutes until it flakes.", 12, "0 8 9"],
      ["Pokap citronem a posyp petrželkou.", "Finish with lemon and parsley.", 0, "7 10"]] },

  { id: "fish-tacos", n: ["Rybí tacos se zelím a limetkou", "Fish tacos"], s: 4, t: 30, d: 1, m: "main", c: "mx", k: "",
    i: ["cod 500", "smoked_paprika 1tsp", "cumin 0.5tsp", "oil 1tbsp", "lime 2", "tortilla 8", "red_cabbage 200", "greek_yogurt 150", "avocado 1", "coriander 10", "salt tt"],
    st: [["Rybu okořeň paprikou, kmínem a solí a opeč na oleji, asi 3 minuty z každé strany. Rozdrob na kousky.", "Season the fish with the paprika, cumin and salt and fry in the oil about 3 minutes a side. Break into flakes.", 6, "0 1 2 3 10"],
      ["Zelí nakrouhej najemno a promíchej se šťávou z jedné limetky a solí.", "Finely shred the cabbage and toss with the juice of one lime and salt.", 0, "6 4"],
      ["Jogurt rozmíchej s limetkou. Tortilly ohřej a plň rybou, zelím, avokádem, omáčkou a koriandrem.", "Mix the yogurt with lime. Warm the tortillas and fill with fish, slaw, avocado, sauce and coriander.", 0, "5 7 8 9"]] },

  { id: "tunakovy-salat", n: ["Tuňákový salát s fazolemi", "Tuna and white bean salad"], s: 2, t: 10, d: 1, m: "salad", c: "it", k: "nocook budget",
    i: ["tuna_can 1pc", "white_beans 240", "red_onion 0.5", "cherry_tomato 150", "rocket 50", "olive_oil 2tbsp", "lemon 0.5", "salt tt", "pepper tt"],
    st: [["Fazole propláchni, cibuli nakrájej na tenké proužky, rajčátka rozpul.", "Rinse the beans, slice the onion thinly and halve the tomatoes.", 0, "1 2 3"],
      ["Smíchej s tuňákem a rukolou, zalij olejem a citronem, osol a opepři.", "Mix with the tuna and rocket, dress with oil and lemon and season.", 0, "0 4 5 6 7 8"]] },

  { id: "losos-pecene-zelenina", n: ["Losos s pečenou zeleninou na jednom plechu", "One-tray salmon and vegetables"], s: 4, t: 35, d: 1, m: "main", c: "int", k: "oven onepot",
    i: ["salmon 4pc", "broccoli 400", "cherry_tomato 250", "red_onion 1", "olive_oil 3tbsp", "garlic 2", "lemon 1", "salt tt", "pepper tt", "dill 5"],
    st: [["Brokolici, rajčátka a cibuli promíchej s olejem, česnekem, solí a pepřem a peč 12 minut na {210}.", "Toss the broccoli, tomatoes and onion with the oil, garlic, salt and pepper and roast 12 minutes at {210}.", 12, "1 2 3 4 5 7 8"],
      ["Přidej osoleného lososa a plátky citronu a peč dalších 12 minut. Posyp koprem.", "Add the seasoned salmon and lemon slices and roast 12 more minutes. Scatter with dill.", 12, "0 6 9"]] },

  { id: "keto-kure-spenat", n: ["Kuřecí prsa se smetanovým špenátem", "Chicken with creamy spinach"], s: 2, t: 25, d: 1, m: "main", c: "int", k: "",
    i: ["chicken_breast 400", "butter 20", "garlic 2", "spinach 200", "cream 100ml", "parmesan 30", "salt tt", "pepper tt"],
    st: [["Kuře osol, opepři a opeč na másle, asi 6 minut z každé strany. Vyndej.", "Season the chicken and fry in the butter, about 6 minutes a side. Set aside.", 12, "0 1 6 7"],
      ["Na výpeku osmahni česnek, přidej špenát a nech zavadnout.", "Fry the garlic in the pan juices, add the spinach and let it wilt.", 2, "2 3"],
      ["Přilij smetanu a parmazán, 2 minuty povař a vrať kuře.", "Add the cream and parmesan, simmer 2 minutes and return the chicken.", 2, "4 5"]] },

  { id: "keto-burger-salat", n: ["Burger v salátu (bez housky)", "Lettuce-wrap burgers"], s: 2, t: 20, d: 1, m: "main", c: "us", k: "",
    i: ["beef_mince 400", "salt tt", "pepper tt", "cheddar 50", "lettuce 0.5pc", "tomato 1", "pickles 40", "red_onion 0.25", "mayonnaise 2tbsp", "mustard 1tsp"],
    st: [["Z masa vytvaruj 2 placky, osol a opepři a opeč na rozpálené pánvi 4 minuty z každé strany. Na konci přidej sýr.", "Shape 2 patties, season and fry in a hot pan 4 minutes a side, adding the cheese at the end.", 8, "0 1 2 3"],
      ["Místo housky zabal do velkých listů salátu s rajčetem, okurkou, cibulí, majonézou a hořčicí.", "Wrap in large lettuce leaves instead of a bun with tomato, pickle, onion, mayonnaise and mustard.", 0, "4 5 6 7 8 9"]] },

  { id: "keto-karfiolova-kase", n: ["Květáková kaše s máslem", "Buttery cauliflower mash"], s: 4, t: 20, d: 1, m: "side", c: "int", k: "",
    i: ["cauliflower 1pc", "butter 40", "cream_cheese 50", "garlic 1", "salt tt", "pepper tt", "chives 5?"],
    st: [["Květák rozeber na růžičky a vař v osolené vodě 10 minut doměkka. Pořádně sceď.", "Break the cauliflower into florets and boil in salted water for 10 minutes until soft. Drain well.", 10, "0"],
      ["Rozmixuj s máslem, sýrem a česnekem dohladka. Osol, opepři a posyp pažitkou.", "Blend with the butter, cheese and garlic until smooth. Season and add chives.", 0, "1 2 3 4 5 6"]] },

  { id: "paleo-kure-batat", n: ["Kuře s batáty a paprikou z jednoho plechu", "One-tray chicken with sweet potato and peppers"], s: 4, t: 45, d: 1, m: "main", c: "int", k: "oven onepot mealprep",
    i: ["chicken_thigh 800", "sweet_potato 2pc", "bell_pepper 2", "red_onion 1", "olive_oil 3tbsp", "smoked_paprika 2tsp", "garlic 3", "thyme 1tsp", "salt tt", "pepper tt", "lemon 0.5"],
    st: [["Batáty, papriky a cibuli nakrájej na kousky. Vše i s kuřetem promíchej s olejem, kořením, česnekem, solí a pepřem.", "Chop the sweet potatoes, peppers and onion. Toss everything, chicken included, with the oil, spices, garlic, salt and pepper.", 0, "0 1 2 3 4 5 6 7 8 9"],
      ["Rozlož na plech a peč na {210} 35 minut. Pokap citronem.", "Spread on a tray and roast at {210} for 35 minutes. Squeeze over the lemon.", 35, "10"]] },

  { id: "avokado-vejce-pecene", n: ["Pečené avokádo s vejcem", "Baked eggs in avocado"], s: 2, t: 20, d: 1, m: "breakfast", c: "int", k: "oven",
    i: ["avocado 2", "egg 4", "bacon 40?", "salt tt", "pepper tt", "chilli_flakes 1pinch"],
    st: [["Avokáda rozpul, vyndej pecku a trochu dužiny, aby se vešlo vejce.", "Halve the avocados, remove the stones and scoop out a little flesh to fit an egg.", 0, "0"],
      ["Do každé půlky rozklepni vejce, osol, opepři a peč na {200} asi 15 minut.", "Crack an egg into each half, season and bake at {200} for about 15 minutes.", 15, "1 3 4"],
      ["Posyp opečenou slaninou a chilli.", "Top with crisp bacon and chilli flakes.", 0, "2 5"]] }
];
