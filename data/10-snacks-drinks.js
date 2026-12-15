// Snacks and drinks. Own texts.
export default [
  { id: "prazena-cizrna", n: ["Křupavá pečená cizrna", "Crispy roasted chickpeas"], s: 4, t: 40, d: 1, m: "snack", c: "int", k: "oven budget",
    i: ["chickpeas 480", "olive_oil 1tbsp", "smoked_paprika 1tsp", "cumin 0.5tsp", "salt tt"],
    st: [["Cizrnu propláchni a pořádně osuš utěrkou. Čím sušší, tím křupavější.", "Rinse the chickpeas and dry them thoroughly in a tea towel. The drier, the crunchier.", 0, "0"],
      ["Promíchej s olejem, kořením a solí a peč na {200} 30 minut. Dvakrát s plechem zatřes.", "Toss with the oil, spices and salt and roast at {200} for 30 minutes, shaking the tray twice.", 30, "1 2 3 4"]] },

  { id: "energy-balls", n: ["Ovesné energy kuličky", "Oat energy balls"], s: 8, t: 15, d: 1, m: "snack", c: "int", k: "nocook kids mealprep",
    i: ["oats 120", "peanut_butter 120", "honey 60", "chocolate 50", "chia 1tbsp", "salt 1pinch"],
    st: [["Smíchej vločky, arašídové máslo, med, nasekanou čokoládu, chia a sůl.", "Mix the oats, peanut butter, honey, chopped chocolate, chia and salt.", 0, "0 1 2 3 4 5"],
      ["Dej na 20 minut do lednice, pak tvaruj kuličky. V lednici vydrží týden.", "Chill 20 minutes, then roll into balls. They keep a week in the fridge.", 20, ""]] },


  { id: "tvarohova-pomazanka", n: ["Tvarohová pomazánka s česnekem a bylinkami", "Garlic and herb quark spread"], s: 4, t: 10, d: 1, m: "snack", c: "cz", k: "nocook budget",
    i: ["quark 250", "butter 30", "garlic 1", "chives 10", "parsley 5", "salt tt", "pepper tt", "bread 4"],
    st: [["Tvaroh vymíchej s měkkým máslem, prolisovaným česnekem, nasekanými bylinkami, solí a pepřem.", "Beat the quark with the soft butter, crushed garlic, chopped herbs, salt and pepper.", 0, "0 1 2 3 4 5 6"],
      ["Podávej na chlebu.", "Serve on bread.", 0, "7"]] },

  { id: "marinovana-feta", n: ["Marinovaná feta s olivami", "Marinated feta and olives"], s: 6, t: 10, d: 1, m: "snack", c: "gr", k: "nocook festive",
    i: ["feta 300", "olives 150", "olive_oil 120ml", "garlic 2", "chilli_flakes 0.5tsp", "oregano 1tsp", "lemon 0.5", "baguette 200"],
    st: [["Fetu nakrájej na kostky a dej do sklenice s olivami, plátky česneku a kůrou z citronu.", "Cube the feta and layer in a jar with the olives, sliced garlic and lemon zest.", 0, "0 1 3 6"],
      ["Zalij olejem s chilli a oregánem a nech aspoň den v lednici. Podávej s bagetou.", "Cover with oil mixed with the chilli and oregano and leave at least a day in the fridge. Serve with baguette.", 0, "2 4 5 7"]] },

  { id: "jogurt-dip-zelenina", n: ["Zeleninové hranolky s jogurtovým dipem", "Crudités with herb yogurt dip"], s: 4, t: 15, d: 1, m: "snack", c: "int", k: "nocook kids",
    i: ["carrot 3", "cucumber 1", "bell_pepper 1", "celery 2", "greek_yogurt 250", "garlic 1", "dill 5", "lemon 0.25", "salt tt"],
    st: [["Zeleninu nakrájej na hranolky.", "Cut the vegetables into sticks.", 0, "0 1 2 3"],
      ["Jogurt smíchej s česnekem, koprem, citronem a solí a podávej se zeleninou.", "Mix the yogurt with the garlic, dill, lemon and salt and serve with the vegetables.", 0, "4 5 6 7 8"]] },

  { id: "pecene-mandle", n: ["Pražené kořeněné mandle", "Spiced roasted almonds"], s: 8, t: 15, d: 1, m: "snack", c: "es", k: "festive",
    i: ["almonds 250", "olive_oil 1tsp", "smoked_paprika 1tsp", "salt 1tsp"],
    st: [["Mandle promíchej s olejem, paprikou a solí.", "Toss the almonds with the oil, paprika and salt.", 0, "0 1 2 3"],
      ["Peč na {170} 12 minut, až provoní. Nech vychladnout, teprve pak zkřupnou.", "Roast at {170} for 12 minutes until fragrant. They crisp as they cool.", 12, ""]] },

  { id: "smoothie-zelene", n: ["Zelené smoothie", "Green smoothie"], s: 2, t: 5, d: 1, m: "drink", c: "int", k: "nocook",
    i: ["spinach 60", "banana 1", "apple 1", "kiwi 1", "lime 0.5", "water 300ml", "ginger 5?"],
    st: [["Vše rozmixuj dohladka. Když je moc husté, přilij vodu.", "Blend everything until smooth, adding water if too thick.", 0, "0 1 2 3 4 5 6"]] },

  { id: "smoothie-mango", n: ["Mangové smoothie s kokosem", "Mango coconut smoothie"], s: 2, t: 5, d: 1, m: "drink", c: "int", k: "nocook kids",
    i: ["mango 1", "banana 1", "coconut_milk 150ml", "orange 1", "lime 0.5", "ice 100"],
    st: [["Mango, banán, pomerančovou šťávu, kokosové mléko, limetku a led rozmixuj dohladka.", "Blend the mango, banana, orange juice, coconut milk, lime and ice until smooth.", 0, "0 1 2 3 4 5"]] },

  { id: "jahodovy-shake", n: ["Jahodový shake", "Strawberry milkshake"], s: 2, t: 5, d: 1, m: "drink", c: "us", k: "nocook kids",
    i: ["strawberries 250", "milk 300ml", "greek_yogurt 100", "honey 1tbsp", "ice 60"],
    st: [["Vše rozmixuj dohladka a hned podávej.", "Blend everything until smooth and serve straight away.", 0, "0 1 2 3 4"]] },

  { id: "limonada", n: ["Domácí citronáda s mátou", "Homemade mint lemonade"], s: 6, t: 10, d: 1, m: "drink", c: "int", k: "nocook kids",
    i: ["lemon 4", "sugar 100", "water 1500ml", "mint 10", "ice 200"],
    st: [["Cukr rozpusť v hrnku horké vody.", "Dissolve the sugar in a cup of hot water.", 0, "1 2"],
      ["Přidej citronovou šťávu, zbytek studené vody, mátu a led.", "Add the lemon juice, the rest of the water (cold), the mint and the ice.", 0, "0 3 4"]] },

  { id: "horka-cokolada", n: ["Horká čokoláda", "Proper hot chocolate"], s: 2, t: 10, d: 1, m: "drink", c: "int", k: "kids festive",
    i: ["milk 400ml", "chocolate 80", "cocoa 1tbsp", "sugar 1tsp", "cinnamon 1pinch?", "cream 50ml?"],
    st: [["Mléko ohřej skoro k varu.", "Heat the milk until nearly boiling.", 3, "0"],
      ["Stáhni z ohně, přidej nalámanou čokoládu, kakao a cukr a šlehej, až se rozpustí. Navrch dej smetanu a skořici.", "Off the heat, whisk in the broken chocolate, cocoa and sugar until melted. Top with cream and cinnamon.", 0, "1 2 3 4 5"]] },

  { id: "zazvorovy-caj", n: ["Zázvorový čaj s citronem a medem", "Ginger, lemon and honey tea"], s: 2, t: 10, d: 1, m: "drink", c: "int", k: "budget",
    i: ["ginger 30", "water 600ml", "lemon 0.5", "honey 2tbsp"],
    st: [["Zázvor nakrájej na plátky a vař ve vodě 8 minut.", "Slice the ginger and simmer in the water for 8 minutes.", 8, "0 1"],
      ["Přeceď, nech chvíli zchladnout a přidej citron a med.", "Strain, let it cool a little and add the lemon and honey.", 0, "2 3"]] },

  { id: "chai-latte", n: ["Chai latte", "Chai latte"], s: 2, t: 15, d: 1, m: "drink", c: "in", k: "",
    i: ["water 200ml", "milk 300ml", "ginger 10", "cinnamon 0.5tsp", "cloves 3", "pepper 3pinch", "honey 1tbsp", "black_tea 2", "cardamom 4"],
    st: [["Kardamom rozmáčkni nožem. Vodu vař 5 minut se zázvorem, skořicí, hřebíčkem, kardamomem a pepřem.", "Crack the cardamom pods with a knife. Simmer the water with the ginger, cinnamon, cloves, cardamom and pepper for 5 minutes.", 5, "0 2 3 4 5 8"],
      ["Přidej čaj a nech 3 minuty louhovat.", "Add the tea and let it brew for 3 minutes.", 3, "7"],
      ["Přidej mléko, prohřej, přeceď a oslaď medem.", "Add the milk, heat through, strain and sweeten with honey.", 3, "1 6"]] },

  { id: "pomeranc-mrkev-stava", n: ["Pomerančovo-mrkvová šťáva", "Orange and carrot juice"], s: 2, t: 10, d: 1, m: "drink", c: "int", k: "nocook",
    i: ["orange 3", "carrot 2", "ginger 5", "lemon 0.25"],
    st: [["Pomeranče vymačkej. Mrkev se zázvorem odšťav nebo rozmixuj s trochou vody a přeceď.", "Squeeze the oranges. Juice the carrots with the ginger, or blend with a little water and strain.", 0, "0 1 2"],
      ["Smíchej s citronem a podávej vychlazené.", "Mix with the lemon and serve chilled.", 0, "3"]] }
];
