// Sixth round of mains: Hungary, Korea, Vietnam, Thailand, Spain, Greece, China, and foods that were
// hardly used (turkey, duck, lamb, trout, mussels, liver). Own texts, traditional proportions.
export default [
  // ——— Hungary ———
  { id: "csirkepaprikas", n: ["Csirkepaprikás (maďarské paprikové kuře s noky)", "Csirkepaprikás: Hungarian paprika chicken with dumplings"], s: 4, t: 70, d: 2, m: "main", c: "hu", k: "classic",
    i: ["chicken_thigh 900", "onion 2", "bell_pepper 1", "tomato 1", "paprika 2tbsp", "lard 30", "sour_cream 200", "flour 1tbsp", "flour 300", "egg 2", "water 150", "salt tt"],
    st: [["Cibuli nakrájej nadrobno a na sádle ji pomalu 10 minut osmahni dozlatova. Stáhni z ohně a vmíchej mletou papriku.", "Chop the onions finely and fry them slowly in the lard for 10 minutes until golden. Take off the heat and stir in the paprika.", 10, "1 5 4"],
      ["Přidej kuře, čerstvou papriku a rajče nakrájené na kousky, osol, podlij troškou vody a přikryté duš 40 minut doměkka.", "Add the chicken, the pepper and tomato in pieces, salt, add a splash of water and braise, covered, for 40 minutes until tender.", 40, "0 2 3"],
      ["Mezitím z mouky, vajec, vody a soli umíchej husté těsto a lžičkou (nebo přes struhadlo) ho házej do vroucí osolené vody. Jakmile noky vyplavou, sceď je.", "Meanwhile mix the flour, eggs, water and salt into a thick batter and drop it by the teaspoon (or through a grater) into boiling salted water. Drain the dumplings once they float.", 12, "8 9 10"],
      ["Zakysanou smetanu rozmíchej se lžící mouky, vmíchej do šťávy a 3 minuty povař. Podávej s noky.", "Whisk the sour cream with a spoonful of flour, stir it into the sauce and simmer for 3 minutes. Serve with the dumplings.", 4, "6 7"]],
    x: ["Paprika do horkého tuku jen na chvíli a mimo oheň, jinak zhořkne.", "Add the paprika off the heat and only briefly, or it turns bitter."] },

  { id: "porkolt", n: ["Pörkölt (maďarský hovězí guláš)", "Pörkölt: Hungarian beef stew"], s: 6, t: 150, d: 1, m: "main", c: "hu", k: "classic onepot",
    i: ["beef_chuck 1200", "onion 4", "lard 40", "paprika 3tbsp", "caraway 1tsp", "garlic 3", "bell_pepper 1", "tomato 1", "salt tt"],
    st: [["Na sádle pomalu osmahni hodně nadrobno nakrájené cibule, až zmizí a zezlátne (15 minut). Stáhni z ohně a vmíchej mletou papriku.", "Fry the very finely chopped onions slowly in the lard until they melt and turn golden (15 minutes). Take off the heat and stir in the paprika.", 15, "1 2 3"],
      ["Přidej maso na kostky 3 cm, kmín, česnek a sůl, promíchej a přikryté duš ve vlastní šťávě; podlévej jen po troškách vodou.", "Add the beef in 3 cm cubes, the caraway, garlic and salt, stir and braise, covered, in its own juices, adding water only a little at a time.", 90, "0 4 5"],
      ["Přidej čerstvou papriku a rajče na kousky a duš ještě 30 minut, až je maso měkké a šťáva hustá. Podávej s noky nebo chlebem.", "Add the pepper and tomato in pieces and braise for another 30 minutes until the beef is tender and the sauce thick. Serve with dumplings or bread.", 30, "6 7"]],
    x: ["Pörkölt nemá mouku: šťávu zahustí jen cibule.", "Pörkölt has no flour: only the onions thicken it."] },

  { id: "toltott-kaposzta", n: ["Töltött káposzta (maďarské plněné zelí s kysaným zelím)", "Töltött káposzta: Hungarian stuffed cabbage rolls"], s: 6, t: 150, d: 3, m: "main", c: "hu", k: "festive",
    i: ["cabbage 1500", "pork_mince 600", "rice 120", "onion 1", "smoked_meat 150", "sauerkraut 600", "paprika 2tbsp", "egg 1", "sour_cream 200", "garlic 2", "lard 20", "salt tt", "pepper tt"],
    st: [["Hlávku zelí spař vroucí vodou a postupně z ní sundávej listy, ze kterých vyřízni silné žebro.", "Scald the cabbage in boiling water and peel off the leaves one by one, cutting out the thick rib.", 15, "0"],
      ["Cibuli osmahni na sádle, vmíchej polovinu mleté papriky a smíchej s masem, nevařenou rýží, vejcem, česnekem, solí a pepřem.", "Fry the onion in the lard, stir in half the paprika and mix with the mince, the raw rice, the egg, garlic, salt and pepper.", 6, "3 10 6 1 2 7 9"],
      ["Do listů zabal náplň do pevných závitků. Do hrnce dej polovinu kysaného zelí, na něj závitky a uzené maso, zakryj zbytkem zelí, posyp zbytkem mleté papriky a zalij vodou těsně pod povrch.", "Wrap the filling in the leaves into firm rolls. Put half the sauerkraut in a pot, then the rolls and the smoked meat, cover with the rest of the sauerkraut, sprinkle with the rest of the paprika and add water to just below the top.", 20, "0 5 4 6"],
      ["Přikryté pomalu duš 1,5 hodiny. Podávej se zakysanou smetanou.", "Cover and simmer gently for 1½ hours. Serve with sour cream.", 90, "8"]],
    x: ["Druhý den je ještě lepší. V Maďarsku je to vánoční jídlo.", "Even better the next day; in Hungary it's a Christmas dish."] },

  { id: "rantott-gomba", n: ["Rántott gomba (obalované smažené žampiony s tatarkou)", "Rántott gomba: breaded fried mushrooms with tartare sauce"], s: 4, t: 30, d: 1, m: "main", c: "hu", k: "kids budget",
    i: ["mushrooms 600", "flour 80", "egg 2", "breadcrumbs 150", "oil 500~", "mayonnaise 100", "pickles 40", "lemon 0.5", "salt tt"],
    st: [["Žampiony očisti, větší rozpul a osol. Obal je v mouce, rozšlehaných vejcích a strouhance.", "Clean the mushrooms, halve the larger ones and salt them. Coat in flour, then beaten egg, then breadcrumbs.", 10, "0 1 2 3"],
      ["Smaž je v rozpáleném oleji (asi {170}) 4–5 minut dozlatova a nech okapat na papíru.", "Fry them in hot oil (about {170}) for 4–5 minutes until golden and drain on paper.", 15, "4"],
      ["Majonézu smíchej s nasekanými okurkami a citronovou šťávou. Podávej s bramborami nebo rýží.", "Mix the mayonnaise with chopped pickles and lemon juice. Serve with potatoes or rice.", 3, "5 6 7"]] },

  // ——— Korea ———
  { id: "dakgalbi", n: ["Dakgalbi (korejské pálivé kuře se zelím a batáty)", "Dakgalbi: Korean spicy stir-fried chicken"], s: 4, t: 40, d: 1, m: "main", c: "kr", k: "onepot",
    i: ["chicken_thigh 700", "gochujang 3tbsp", "soy_sauce 2tbsp", "chilli_flakes 1tbsp", "honey 1tbsp", "garlic 4", "ginger 10", "cabbage 300", "sweet_potato 250", "onion 1", "spring_onion 3", "sesame_oil 1tbsp", "oil 2tbsp", "mozzarella 100?"],
    st: [["Smíchej gochujang, sójovou omáčku, chilli, med, prolisovaný česnek, zázvor a sezamový olej. Kuře nakrájej na kousky a nech v marinádě aspoň 20 minut.", "Mix the gochujang, soy sauce, chilli, honey, crushed garlic, ginger and sesame oil. Cut the chicken into pieces and leave it in the marinade for at least 20 minutes.", 20, "1 2 3 4 5 6 11 0"],
      ["Ve velké pánvi na oleji opékej batáty na tenkých plátcích a cibuli 5 minut, přidej kuře s marinádou a zelí na velké kusy.", "In a large pan, fry the thinly sliced sweet potato and the onion in the oil for 5 minutes, then add the chicken with its marinade and the cabbage in big pieces.", 8, "12 8 9 0 7"],
      ["Opékej za častého míchání 12 minut, až je kuře hotové a batáty měkké. Přidej jarní cibulku a podle chuti posyp mozzarellou a nech ji rozpustit.", "Stir-fry for 12 minutes until the chicken is cooked and the sweet potato soft. Add the spring onion and, if you like, scatter mozzarella over and let it melt.", 12, "10 13"]] },

  { id: "jeyuk-bokkeum", n: ["Jeyuk bokkeum (korejské pálivé vepřové)", "Jeyuk bokkeum: Korean spicy pork"], s: 3, t: 30, d: 1, m: "main", c: "kr",
    i: ["pork_shoulder 500", "gochujang 2tbsp", "chilli_flakes 1tbsp", "soy_sauce 2tbsp", "sugar 1tbsp", "garlic 4", "ginger 10", "onion 1", "spring_onion 2", "sesame_oil 1tbsp", "sesame 1tsp", "oil 1tbsp", "rice 250"],
    st: [["Maso nakrájej na velmi tenké plátky (napůl zmražené se krájí nejlíp) a smíchej s gochujangem, chilli, sójovou omáčkou, cukrem, česnekem, zázvorem a sezamovým olejem.", "Slice the pork very thinly (it's easiest half-frozen) and mix it with the gochujang, chilli, soy sauce, sugar, garlic, ginger and sesame oil.", 10, "0 1 2 3 4 5 6 9"],
      ["Rýži uvař. Na rozpálené pánvi s olejem opékej maso s cibulí na proužky 8 minut, až se začne karamelizovat.", "Cook the rice. Fry the pork with the onion in strips in a very hot oiled pan for 8 minutes until it starts to caramelise.", 15, "12 11 0 7"],
      ["Přidej jarní cibulku, posyp sezamem a podávej s rýží a listy salátu na zabalení.", "Add the spring onion, sprinkle with sesame and serve with rice and lettuce leaves for wrapping.", 1, "8 10"]] },

  { id: "kimchi-bokkeumbap", n: ["Kimchi bokkeumbap s vejcem (korejská smažená rýže s kimchi)", "Kimchi fried rice with a fried egg"], s: 2, t: 20, d: 1, m: "main", c: "kr", k: "budget",
    i: ["rice 150", "kimchi 200", "bacon 80", "gochujang 1tbsp", "soy_sauce 1tbsp", "sesame_oil 1tbsp", "egg 2", "spring_onion 1", "nori 1", "oil 1tbsp"],
    st: [["Slaninu nakrájej a opeč na pánvi. Přidej nakrájené kimchi i se šťávou a 3 minuty opékej.", "Chop the bacon and fry it. Add the chopped kimchi with its juice and fry for 3 minutes.", 6, "2 1"],
      ["Přidej vychladlou uvařenou rýži, gochujang a sójovou omáčku a opékej, až se rýže lehce přichytí ke dnu. Zakápni sezamovým olejem.", "Add the cooked, cooled rice, gochujang and soy sauce and fry until the rice catches slightly on the bottom. Finish with sesame oil.", 6, "0 3 4 5"],
      ["Zvlášť na oleji usmaž volská oka. Rýži dej na talíře, navrch vejce, jarní cibulku a natrhanou nori.", "Fry the eggs sunny side up in the oil. Put the rice on plates and top with the eggs, spring onion and torn nori.", 4, "9 6 7 8"]] },

  // ——— Vietnam ———
  { id: "thit-kho", n: ["Thịt kho (vietnamský karamelizovaný bůček s vejci)", "Thịt kho: Vietnamese caramelised pork belly with eggs"], s: 6, t: 100, d: 2, m: "main", c: "vn", k: "classic onepot",
    i: ["pork_belly 800", "egg 4", "sugar 3tbsp", "fish_sauce 4tbsp", "garlic 4", "onion 1", "coconut_milk 400", "pepper 0.5tsp", "rice 300"],
    st: [["Vejce uvař natvrdo a oloupej. Bůček nakrájej na kostky 4 cm, spař vroucí vodou a sceď.", "Hard-boil and peel the eggs. Cut the pork belly into 4 cm cubes, blanch in boiling water and drain.", 15, "1 0"],
      ["V hrnci rozpusť cukr na tmavý karamel, přidej maso, česnek a cibuli a obracej, až se obalí. Přilij rybí omáčku a kokosové mléko (nebo kokosovou vodu) a doplň vodou, aby bylo maso skoro ponořené.", "Melt the sugar in a pot into a dark caramel, add the pork, garlic and onion and turn until coated. Pour in the fish sauce and the coconut milk (or coconut water) and top up with water until the meat is almost covered.", 8, "2 0 4 5 3 6"],
      ["Přidej vejce a pepř a bez pokličky nech táhnout 1 hodinu, až je maso měkké a šťáva tmavá a lesklá. Podávej s rýží.", "Add the eggs and pepper and simmer uncovered for an hour until the pork is tender and the sauce dark and glossy. Serve with rice.", 60, "1 7 8"]] },

  { id: "bo-luc-lac", n: ["Bò lúc lắc (vietnamské hovězí kostky s pepřem a řeřichou)", "Bò lúc lắc: Vietnamese shaking beef"], s: 3, t: 30, d: 1, m: "main", c: "vn",
    i: ["beef_steak 500", "soy_sauce 2tbsp", "oyster_sauce 1tbsp", "sugar 1tsp", "garlic 4", "pepper 1tsp", "oil 2tbsp", "red_onion 1", "butter 15", "rocket 80", "tomato 2", "lime 1", "rice 250"],
    st: [["Steak nakrájej na kostky 2,5 cm a promíchej se sójovou a ústřicovou omáčkou, cukrem, polovinou česneku a pepřem. Nech 15 minut odpočinout.", "Cut the steak into 2.5 cm cubes and mix with the soy and oyster sauces, the sugar, half the garlic and the pepper. Leave for 15 minutes.", 15, "0 1 2 3 4 5"],
      ["Rýži uvař. Na velmi rozpálené pánvi s olejem opeč maso v jedné vrstvě, minutu nehýbej, pak pánví zatřes. Po 3 minutách přidej cibuli, zbytek česneku a máslo a ještě minutu protřepej.", "Cook the rice. Sear the beef in one layer in a very hot oiled pan without moving it for a minute, then shake the pan. After 3 minutes add the onion, the rest of the garlic and the butter and shake for one more minute.", 10, "12 6 0 7 4 8"],
      ["Na talíře dej rukolu a rajčata na plátky, navrch maso. Podávej s rýží a limetkou se solí a pepřem na namáčení.", "Put rocket and sliced tomatoes on plates and the beef on top. Serve with rice and lime juice with salt and pepper for dipping.", 3, "9 10 11"]] },

  { id: "goi-cuon", n: ["Gỏi cuốn (čerstvé vietnamské závitky s krevetami a arašídovou omáčkou)", "Gỏi cuốn: fresh Vietnamese rolls with prawns"], s: 4, t: 40, d: 2, m: "main", c: "vn",
    i: ["rice_paper 12", "shrimp 250", "rice_noodles 100", "lettuce 1", "mint 3tbsp", "coriander 3tbsp", "cucumber 1", "carrot 1", "peanut_butter 3tbsp", "soy_sauce 2tbsp", "lime 1", "chilli 1?"],
    st: [["Krevety 2 minuty povař a podélně rozpůl. Nudle namoč podle obalu a sceď. Okurku a mrkev nakrájej na tenké nudličky.", "Boil the prawns for 2 minutes and halve them lengthways. Soak the noodles as the packet says and drain. Cut the cucumber and carrot into thin matchsticks.", 12, "1 2 6 7"],
      ["Rýžový papír namoč na pár vteřin do teplé vody a polož na vlhkou utěrku. Doprostřed dej salát, nudle, zeleninu a bylinky, nahoru tři půlky krevet a pevně zaroluj, boky zahni dovnitř.", "Dip a rice paper in warm water for a few seconds and lay it on a damp cloth. Put lettuce, noodles, veg and herbs in the middle, three prawn halves on top and roll up tightly, folding in the sides.", 20, "0 3 2 6 7 4 5 1"],
      ["Arašídové máslo rozmíchej se sójovou omáčkou, limetkou, chilli a trochou horké vody na omáčku k namáčení.", "Whisk the peanut butter with the soy sauce, lime, chilli and a little hot water into a dipping sauce.", 3, "8 9 10 11"]] },

  // ——— Thailand ———
  { id: "gai-yang", n: ["Gai yang (thajské grilované kuře s citronovou trávou)", "Gai yang: Thai grilled lemongrass chicken"], s: 4, t: 60, d: 1, m: "main", c: "th", k: "oven",
    i: ["chicken_thigh_skin 1000", "lemongrass 2", "garlic 5", "coriander 3tbsp", "fish_sauce 3tbsp", "soy_sauce 1tbsp", "brown_sugar 1tbsp", "pepper 1tsp", "turmeric 0.5tsp", "sticky_rice 300", "chilli 2", "lime 1"],
    st: [["Citronovou trávu, česnek, koriandr (i se stonky) a pepř rozmixuj s rybí a sójovou omáčkou, cukrem a kurkumou. Kuře v marinádě nech aspoň 30 minut (nejlépe přes noc).", "Blend the lemongrass, garlic, coriander (stalks too) and pepper with the fish and soy sauces, the sugar and turmeric. Marinate the chicken for at least 30 minutes (best overnight).", 30, "1 2 3 7 4 5 6 8 0"],
      ["Lepkavou rýži namoč a uvař v páře (nebo podle obalu). Kuře griluj nebo peč na {220} 30–35 minut, až je kůže křupavá.", "Soak and steam the sticky rice (or cook it as the packet says). Grill the chicken or roast it at {220} for 30–35 minutes until the skin is crisp.", 35, "9 0"],
      ["Chilli nasekej a smíchej s limetovou šťávou a lžící rybí omáčky na rychlou omáčku. Podávej s rýží.", "Chop the chilli and mix with the lime juice and a spoonful of fish sauce for a quick dipping sauce. Serve with the rice.", 3, "10 11 4"]] },

  { id: "khao-pad", n: ["Khao pad (thajská smažená rýže s vejcem a kuřetem)", "Khao pad: Thai fried rice with chicken and egg"], s: 2, t: 20, d: 1, m: "main", c: "th", k: "budget",
    i: ["rice 150", "chicken_breast 200", "egg 2", "onion 0.5", "garlic 3", "tomato 1", "fish_sauce 1tbsp", "soy_sauce 1tbsp", "sugar 1tsp", "oil 2tbsp", "spring_onion 1", "cucumber 0.5", "lime 0.5"],
    st: [["Kuře nakrájej na nudličky a na rozpáleném oleji s česnekem a cibulí ho 4 minuty opékej.", "Cut the chicken into strips and fry it in hot oil with the garlic and onion for 4 minutes.", 5, "1 9 4 3"],
      ["Odsuň ke kraji, rozklepni vejce a míchej, až se srazí. Přidej vychladlou rýži, rajče na měsíčky, rybí a sójovou omáčku a cukr a 3 minuty prudce opékej.", "Push to one side, crack in the eggs and stir until set. Add the cooked, cooled rice, the tomato in wedges, the fish and soy sauces and the sugar and stir-fry hard for 3 minutes.", 5, "2 0 5 6 7 8"],
      ["Posyp jarní cibulkou a podávej s plátky okurky a limetkou.", "Scatter with spring onion and serve with cucumber slices and lime.", 1, "10 11 12"]] },

  { id: "pad-pak", n: ["Pad pak (thajská restovaná zelenina s ústřicovou omáčkou)", "Pad pak: Thai stir-fried vegetables in oyster sauce"], s: 2, t: 15, d: 1, m: "main", c: "th", k: "budget",
    i: ["broccoli 250", "carrot 1", "cabbage 150", "mushrooms 150", "garlic 3", "oyster_sauce 2tbsp", "soy_sauce 1tbsp", "sugar 1tsp", "oil 2tbsp", "tofu 200", "rice 200"],
    st: [["Rýži uvař. Tofu nakrájej na kostky a na polovině oleje ho opeč dozlatova, vyndej.", "Cook the rice. Cube the tofu, fry it in half the oil until golden and lift it out.", 15, "10 9 8"],
      ["Na zbytku oleje krátce osmahni česnek, přidej mrkev na plátky a brokolici a 2 minuty prudce opékej se lžící vody. Přidej zelí a houby a opékej ještě 2 minuty.", "Briefly fry the garlic in the rest of the oil, add the sliced carrot and the broccoli and stir-fry hard for 2 minutes with a spoonful of water. Add the cabbage and mushrooms and fry for 2 more minutes.", 5, "4 1 0 2 3"],
      ["Vmíchej ústřicovou a sójovou omáčku, cukr a tofu a podávej hned s rýží.", "Stir in the oyster and soy sauces, the sugar and the tofu and serve at once with rice.", 1, "5 6 7 9"]] },

  // ——— Spain ———
  { id: "fabada", n: ["Fabada asturiana (asturské fazole s chorizem a uzeným)", "Fabada asturiana: Asturian bean stew"], s: 6, t: 150, d: 1, m: "main", c: "es", k: "classic onepot",
    i: ["white_beans 500", "chorizo 200", "smoked_meat 200", "pork_belly 200", "onion 1", "garlic 3", "saffron 1pinch", "smoked_paprika 1tsp", "bay_leaf 2", "olive_oil 2tbsp", "water 2000", "salt tt"],
    st: [["Fazole (sušené) namoč přes noc. Dej je do hrnce se studenou vodou, celým chorizem, uzeným masem, bůčkem, cibulí, česnekem a bobkovým listem.", "Soak the dried beans overnight. Put them in a pot with cold water, the whole chorizo, the smoked meat, pork belly, onion, garlic and bay leaves.", 10, "0 10 1 2 3 4 5 8"],
      ["Přiveď k varu, seber pěnu, přidej šafrán, mletou papriku a olej a velmi pomalu nech táhnout 2 hodiny. Nemíchej, jen hrncem občas zatřes a podlij studenou vodou, aby fazole zůstaly celé.", "Bring to the boil, skim, add the saffron, paprika and oil and simmer very gently for 2 hours. Don't stir; just shake the pot now and then and add a splash of cold water so the beans stay whole.", 120, "6 7 9"],
      ["Maso vyndej, nakrájej a vrať. Osol a nech 15 minut odpočinout.", "Lift out the meat, slice it and put it back. Salt and leave to rest for 15 minutes.", 15, "1 2 3"]],
    x: ["Se sterilovanými fazolemi stačí 40 minut vaření.", "With canned beans 40 minutes is enough."] },

  { id: "pisto-manchego", n: ["Pisto manchego (španělská dušená letní zelenina s vejcem)", "Pisto manchego: Spanish summer vegetable stew with egg"], s: 4, t: 50, d: 1, m: "main", c: "es", k: "onepot budget",
    i: ["zucchini 2", "bell_pepper 2", "onion 2", "tomato 5", "garlic 3", "olive_oil 4tbsp", "sugar 1tsp", "egg 4", "bread 4", "salt tt"],
    st: [["Cibuli a papriky nakrájej na kostičky a na oleji 15 minut pomalu duš. Přidej cuketu a česnek a duš dalších 10 minut.", "Dice the onions and peppers and cook them slowly in the oil for 15 minutes. Add the courgettes and garlic and cook for 10 more minutes.", 25, "2 1 5 0 4"],
      ["Rajčata nastrouhej nebo nakrájej, přidej s cukrem a solí a duš 15 minut do husta.", "Grate or chop the tomatoes, add them with the sugar and salt and cook for 15 minutes until thick.", 15, "3 6"],
      ["Navrch usmaž volská oka a podávej s chlebem.", "Top with fried eggs and serve with bread.", 4, "7 8"]] },

  { id: "merluza-salsa-verde", n: ["Merluza en salsa verde (treska v zelené omáčce se slávkami)", "Merluza en salsa verde: hake in green sauce with clams"], s: 4, t: 30, d: 2, m: "main", c: "es",
    i: ["cod 700", "clams 300", "garlic 4", "olive_oil 4tbsp", "flour 1tbsp", "white_wine 100", "water 200", "parsley 4tbsp", "salt tt"],
    st: [["Rybu nakrájej na porce a osol. Mušle propláchni ve studené vodě.", "Cut the fish into portions and salt them. Rinse the clams in cold water.", 5, "0 1"],
      ["V široké pánvi na oleji jemně osmahni nasekaný česnek, zapraš moukou, přilij víno a vodu a za míchání povař do lehce husté omáčky.", "Gently fry the chopped garlic in the oil in a wide pan, dust with the flour, add the wine and water and simmer, stirring, into a lightly thickened sauce.", 5, "3 2 4 5 6"],
      ["Vlož rybu, přidej mušle, posyp petrželkou a přikryté vař 6–8 minut, pánví jemně krouž, až se mušle otevřou (zavřené vyhoď).", "Add the fish and clams, scatter with parsley and cook, covered, for 6–8 minutes, gently swirling the pan, until the clams open (throw away any that don't).", 8, "0 1 7"]] },

  // ——— Greece ———
  { id: "stifado", n: ["Stifado (řecké hovězí dušené s perlovými cibulkami a skořicí)", "Stifado: Greek beef stew with shallots and cinnamon"], s: 6, t: 150, d: 2, m: "main", c: "gr", k: "festive onepot",
    i: ["beef_chuck 1200", "onion 800g", "tomato_paste 2tbsp", "canned_tomato 400", "red_wine 250", "wine_vinegar 2tbsp", "garlic 4", "cinnamon 1tsp", "cloves 3", "bay_leaf 2", "allspice 4", "olive_oil 4tbsp", "salt tt", "pepper tt"],
    st: [["Maso nakrájej na velké kostky a na oleji ho zprudka opeč ze všech stran. Přidej česnek a protlak a minutu opékej.", "Cut the beef into large cubes and brown it hard in the oil on all sides. Add the garlic and tomato paste and fry for a minute.", 12, "0 11 6 2"],
      ["Zalij vínem a octem, přidej rajčata a koření, osol, opepři a přikryté duš 1 hodinu.", "Pour in the wine and vinegar, add the tomatoes and spices, season and braise, covered, for an hour.", 60, "4 5 3 7 8 9 10"],
      ["Malé cibulky oloupej (celé), krátce je opeč na pánvi a přidej k masu. Duš ještě hodinu, až je maso měkké a cibulky sklovité. Podávej s rýží nebo bramborami.", "Peel the small onions (keep them whole), brown them briefly and add them to the beef. Braise for another hour until the meat is tender and the onions glossy. Serve with rice or potatoes.", 65, "1"]] },

  { id: "kleftiko", n: ["Kleftiko (řecké jehněčí pečené v pergamenu s bramborami)", "Kleftiko: Greek lamb baked in parchment with potatoes"], s: 6, t: 210, d: 2, m: "main", c: "gr", k: "festive oven",
    i: ["lamb 1200", "potato 800", "onion 2", "garlic 6", "lemon 2", "oregano 2tsp", "rosemary 1tsp", "feta 150", "olive_oil 5tbsp", "white_wine 150", "salt tt", "pepper tt"],
    st: [["Jehněčí potři česnekem, citronovou šťávou, oreganem, rozmarýnem, olejem, solí a pepřem a nech aspoň hodinu odpočinout.", "Rub the lamb with garlic, lemon juice, oregano, rosemary, oil, salt and pepper and leave for at least an hour.", 60, "0 3 4 5 6 8"],
      ["Do pekáče vylož velký kus pečicího papíru. Dej na něj brambory na velké kusy a cibuli, navrch maso a rozdrobenou fetu, zalij vínem a papír pevně zabal (ať pára neuniká).", "Line a roasting tin with a big piece of parchment. Put the potatoes in big chunks and the onions on it, the lamb and crumbled feta on top, pour over the wine and wrap the paper tightly so no steam escapes.", 10, "1 2 0 7 9"],
      ["Peč na {160} 3 hodiny. Nakonec papír rozbal a 20 minut dopeč na {200}, aby maso zhnědlo.", "Bake at {160} for 3 hours. Open the paper at the end and bake for 20 more minutes at {200} so the lamb browns.", 200, "0"]] },

  { id: "fasolakia", n: ["Fasolakia (řecké zelené fazolky v rajčatech s olivovým olejem)", "Fasolakia: Greek green beans braised in tomato"], s: 4, t: 60, d: 1, m: "main", c: "gr", k: "onepot budget",
    i: ["green_beans 800", "potato 400", "onion 2", "garlic 3", "canned_tomato 400", "olive_oil 100", "parsley 3tbsp", "feta 120?", "sugar 1tsp", "salt tt"],
    st: [["Na oleji osmahni cibuli a česnek doměkka. Přidej rajčata, cukr a 200 ml vody.", "Soften the onions and garlic in the oil. Add the tomatoes, sugar and 200 ml of water.", 8, "5 2 3 4 8"],
      ["Přidej fazolky a brambory na velké kusy, osol a přikryté pomalu duš 45 minut, až je všechno měkké a omáčka hustá a lesklá.", "Add the beans and the potatoes in big pieces, salt and braise gently, covered, for 45 minutes until everything is soft and the sauce thick and glossy.", 45, "0 1"],
      ["Vmíchej petrželku a podávej vlažné s fetou a chlebem.", "Stir in the parsley and serve lukewarm with feta and bread.", 0, "6 7"]] },

  // ——— China ———
  { id: "hong-shao-rou", n: ["Hong shao rou (čínský červeně dušený bůček)", "Hong shao rou: Chinese red-braised pork belly"], s: 6, t: 110, d: 2, m: "main", c: "cn", k: "classic",
    i: ["pork_belly 800", "sugar 3tbsp", "soy_sauce 4tbsp", "white_wine 60", "ginger 20", "spring_onion 3", "star_anise 2", "cinnamon 1pinch", "oil 1tbsp", "rice 300"],
    st: [["Bůček nakrájej na kostky 3 cm, dej do studené vody, přiveď k varu, 3 minuty povař a sceď.", "Cut the pork belly into 3 cm cubes, put in cold water, bring to the boil, boil for 3 minutes and drain.", 10, "0"],
      ["V hrnci s olejem rozpusť cukr na jantarový karamel, vhoď maso a obracej, až se obalí. Přidej víno, sójovou omáčku, zázvor, cibulku, badyán a skořici a zalij horkou vodou tak, aby bylo maso ponořené.", "Melt the sugar in the oiled pot into an amber caramel, add the pork and turn until coated. Add the wine, soy sauce, ginger, spring onion, star anise and cinnamon and pour in hot water to cover.", 6, "8 1 0 3 2 4 5 6 7"],
      ["Přikryté nech táhnout 1 hodinu, pak odkryj a na vyšším ohni vař, až šťáva zhoustne a maso se leskne. Podávej s rýží.", "Simmer, covered, for an hour, then uncover and boil until the sauce thickens and the pork is glossy. Serve with rice.", 70, "9"]],
    x: ["V Číně se dává rýžové víno (šaoxing); suché bílé víno je dobrá náhrada.", "In China it's made with Shaoxing rice wine; dry white wine is a good stand-in."] },

  { id: "yu-xiang-qiezi", n: ["Yu xiang qiezi (lilek v sečuánské omáčce s česnekem)", "Yu xiang qiezi: Sichuan fish-fragrant aubergine"], s: 3, t: 30, d: 1, m: "main", c: "cn", k: "budget",
    i: ["eggplant 2", "pork_mince 100?", "doubanjiang 1tbsp", "garlic 4", "ginger 10", "spring_onion 2", "soy_sauce 1tbsp", "rice_vinegar 1tbsp", "sugar 1tbsp", "cornstarch 1tsp", "oil 4tbsp", "rice 250"],
    st: [["Rýži uvař. Lilky nakrájej na hranolky, osol a nech 10 minut pustit vodu, pak je osuš. Smíchej sójovou omáčku, ocet, cukr, škrob a 100 ml vody.", "Cook the rice. Cut the aubergines into batons, salt them, leave for 10 minutes, then pat dry. Mix the soy sauce, vinegar, sugar, cornstarch and 100 ml of water.", 15, "11 0 6 7 8 9"],
      ["Na 3 lžících oleje opékej lilek 6–8 minut, až je měkký a zlatý, vyndej. Na zbytku oleje opeč maso, doubanjiang, česnek a zázvor.", "Fry the aubergine in 3 tbsp of the oil for 6–8 minutes until soft and golden and lift it out. Fry the mince, doubanjiang, garlic and ginger in the rest.", 10, "10 0 1 2 3 4"],
      ["Vrať lilek, vlij omáčku a povař, až zhoustne a obalí ho. Posyp jarní cibulkou.", "Put the aubergine back, pour in the sauce and simmer until it thickens and coats it. Scatter with spring onion.", 2, "0 5"]] },

  // ——— Foods that were hardly used ———
  { id: "kruti-prsa-zampiony", n: ["Krůtí prsa na žampionech se smetanou", "Turkey breast with mushrooms and cream"], s: 4, t: 35, d: 1, m: "main", c: "int", k: "kids",
    i: ["turkey_breast 600", "mushrooms 300", "onion 1", "garlic 2", "cooking_cream 200", "butter 20", "oil 1tbsp", "thyme 1tsp", "flour 1tbsp", "parsley 1tbsp", "salt tt", "pepper tt"],
    st: [["Krůtí prsa nakrájej na plátky, naklepej, osol, opepři a lehce obal v mouce. Na oleji je opeč 3 minuty z každé strany a vyndej.", "Slice the turkey breast, flatten it, season and dust lightly with flour. Fry in the oil for 3 minutes a side and lift out.", 10, "0 8 6"],
      ["Na másle osmahni cibuli, přidej houby na plátky, česnek a tymián a opékej, až se odpaří voda.", "Fry the onion in the butter, add the sliced mushrooms, garlic and thyme and cook until the liquid evaporates.", 8, "5 2 1 3 7"],
      ["Přilij smetanu, vrať maso a 5 minut povař. Posyp petrželkou a podávej s rýží nebo bramborami.", "Pour in the cream, return the turkey and simmer for 5 minutes. Scatter with parsley and serve with rice or potatoes.", 5, "4 0 9"]] },

  { id: "kruti-burgery", n: ["Krůtí burgery se zelím a jogurtovou omáčkou", "Turkey burgers with slaw and yogurt sauce"], s: 4, t: 30, d: 1, m: "main", c: "us", k: "kids",
    i: ["turkey_breast 600", "egg 1", "breadcrumbs 40", "onion 0.5", "garlic 1", "smoked_paprika 1tsp", "burger_bun 4", "cabbage 150", "carrot 1", "greek_yogurt 150", "lemon 0.5", "oil 1tbsp", "salt tt", "pepper tt"],
    st: [["Krůtí maso umel (nebo kup mleté) a smíchej s vejcem, strouhankou, nastrouhanou cibulí, česnekem, paprikou, solí a pepřem. Vytvaruj 4 placky.", "Mince the turkey (or buy it minced) and mix with the egg, breadcrumbs, grated onion, garlic, paprika, salt and pepper. Shape into 4 patties.", 10, "0 1 2 3 4 5"],
      ["Zelí a mrkev najemno nakrájej a smíchej s polovinou jogurtu a citronovou šťávou. Zbytek jogurtu osol na omáčku.", "Finely shred the cabbage and carrot and mix with half the yogurt and the lemon juice. Salt the rest of the yogurt for the sauce.", 6, "7 8 9 10"],
      ["Placky opékej na oleji 5 minut z každé strany, až jsou propečené. Housky opeč a slož s omáčkou a zelím.", "Fry the patties in the oil for 5 minutes a side until cooked through. Toast the buns and build with the sauce and slaw.", 12, "11 6 9 7"]] },

  { id: "kachni-prsa-pomeranc", n: ["Kachní prsa s pomerančovou omáčkou", "Duck breast with orange sauce"], s: 2, t: 35, d: 2, m: "main", c: "fr", k: "festive",
    i: ["duck 400", "orange 2", "honey 1tbsp", "balsamic 1tbsp", "butter 20", "thyme 0.5tsp", "potato 400", "salt tt", "pepper tt"],
    st: [["Brambory uvař. Kůži kachních prsou nařízni do mřížky (ne do masa), osol a opepři.", "Boil the potatoes. Score the duck skin in a crisscross (not into the meat) and season.", 20, "6 0"],
      ["Prsa polož kůží dolů na studenou pánev a na středním ohni 10 minut pomalu vypékej tuk. Otoč a opékej 3–4 minuty. Nech 8 minut odpočinout.", "Lay the breasts skin-side down in a cold pan and render the fat slowly over a medium heat for 10 minutes. Turn and cook for 3–4 minutes. Rest for 8 minutes.", 22, "0"],
      ["Z pánve slij většinu tuku, přidej šťávu z pomerančů, med, ocet a tymián a svař na polovinu. Vmíchej máslo. Prsa nakrájej a podávej s omáčkou a bramborami.", "Pour off most of the fat, add the orange juice, honey, vinegar and thyme and reduce by half. Whisk in the butter. Slice the duck and serve with the sauce and potatoes.", 6, "1 2 3 5 4 6"]],
    x: ["Uvnitř má zůstat růžové. Tuk z pánve schovej na brambory.", "It should stay pink inside. Keep the fat for roasting potatoes."] },

  { id: "pstruh-na-masle-bylinky", n: ["Pstruh pečený s bylinkovým máslem a bramborem", "Baked trout with herb butter and potatoes"], s: 2, t: 40, d: 1, m: "main", c: "cz", k: "classic oven",
    i: ["trout 2pc", "butter 50", "parsley 2tbsp", "dill 1tbsp", "garlic 2", "lemon 1", "potato 500", "caraway 0.5tsp", "salt tt", "pepper tt"],
    st: [["Brambory uvař ve slupce s kmínem. Máslo smíchej s nasekanými bylinkami a česnekem.", "Boil the potatoes in their skins with caraway. Mix the butter with the chopped herbs and garlic.", 20, "6 7 1 2 3 4"],
      ["Pstruhy osol, opepři zevnitř i zvenku a do břicha dej plátky citronu a polovinu másla. Polož na plech s papírem a navrch dej zbytek másla.", "Season the trout inside and out and put lemon slices and half the butter in each cavity. Lay them on a lined tray and dot the rest of the butter over.", 5, "0 5 1"],
      ["Peč na {200} 18–20 minut, až se maso u kosti snadno odděluje. Podávej s bramborami a šťávou z plechu.", "Bake at {200} for 18–20 minutes until the flesh comes away easily from the bone. Serve with the potatoes and the pan juices.", 20, "0 6"]],
    x: ["Počítá se celý pstruh asi 300 g na osobu.", "Allow one whole trout of about 300 g each."] },

  { id: "moules-frites", n: ["Moules marinières (slávky na víně s hranolky)", "Moules marinières with fries"], s: 2, t: 40, d: 2, m: "main", c: "fr", k: "festive",
    i: ["mussels 1000", "white_wine 200", "onion 1", "garlic 3", "butter 30", "parsley 3tbsp", "cream 60?", "potato 600", "oil 800~", "salt tt"],
    st: [["Brambory nakrájej na hranolky, propláchni a osuš. Smaž je dvakrát: nejdřív 5 minut na {160}, pak 3 minuty na {190} dozlatova. Osol.", "Cut the potatoes into fries, rinse and dry. Fry them twice: first for 5 minutes at {160}, then for 3 minutes at {190} until golden. Salt.", 25, "7 8"],
      ["Slávky vyčisti, odstraň vousky a vyhoď ty, které jsou otevřené a po poklepu se nezavřou.", "Clean the mussels, pull off the beards and throw away any that are open and don't close when tapped.", 10, "0"],
      ["Ve velkém hrnci na másle osmahni cibuli s česnekem, přilij víno, přiveď k varu a vsyp slávky. Přikryj a 4–5 minut vař, hrncem třes, až se otevřou. Přidej smetanu a petrželku a podávej s hranolky.", "Soften the onion and garlic in the butter in a large pot, pour in the wine, bring to the boil and tip in the mussels. Cover and cook for 4–5 minutes, shaking the pot, until they open. Add the cream and parsley and serve with the fries.", 8, "4 2 3 1 0 6 5"]] },

  { id: "kureci-jatra-jablka", n: ["Kuřecí játra s jablky a cibulí", "Chicken livers with apples and onions"], s: 2, t: 20, d: 1, m: "main", c: "int", k: "budget",
    i: ["chicken_liver 400", "apple 1", "onion 1", "butter 20", "marjoram 1tsp", "flour 1tbsp", "balsamic 1tbsp", "bread 2", "salt tt", "pepper tt"],
    st: [["Játra očisti, osuš a obal v mouce. Cibuli nakrájej na půlkolečka, jablko na měsíčky.", "Trim and dry the livers and dust them with flour. Slice the onion into half-rings and the apple into wedges.", 5, "0 5 2 1"],
      ["Na másle osmahni cibuli s jablkem 5 minut, vyndej. Na stejné pánvi zprudka opeč játra 2 minuty z každé strany (uvnitř mají zůstat lehce růžová).", "Fry the onion and apple in the butter for 5 minutes and lift out. In the same pan, sear the livers for 2 minutes a side (they should stay slightly pink).", 9, "3 2 1 0"],
      ["Vrať cibuli s jablkem, přidej majoránku a ocet, teprve teď osol a opepři. Podávej s chlebem nebo bramborovou kaší.", "Return the onion and apple, add the marjoram and vinegar and only now season. Serve with bread or mashed potatoes.", 1, "4 6 7"]] },

  { id: "irish-stew", n: ["Irish stew (irský jehněčí guláš s bramborami)", "Irish stew: lamb, potatoes and onions"], s: 6, t: 150, d: 1, m: "main", c: "uk", k: "classic onepot",
    i: ["lamb 1000", "potato 1000", "onion 3", "carrot 3", "thyme 1tsp", "bay_leaf 2", "parsley 3tbsp", "water 1000", "salt tt", "pepper tt"],
    st: [["Jehněčí nakrájej na velké kusy, osol a opepři. Polovinu brambor nakrájej na tenké plátky, zbytek na velké kusy.", "Cut the lamb into big pieces and season. Slice half the potatoes thinly and cut the rest into big chunks.", 10, "0 1"],
      ["Do hrnce vrstvi tenké brambory, maso, cibuli a mrkev, přidej tymián a bobkový list a zalij vodou. Přikryté pomalu nech táhnout 1,5 hodiny; tenké brambory se rozvaří a šťávu zahustí.", "Layer the thin potatoes, lamb, onions and carrots in a pot, add the thyme and bay leaves and pour in the water. Cover and simmer gently for 1½ hours; the thin potatoes break down and thicken the stew.", 90, "1 0 2 3 4 5 7"],
      ["Přidej velké kusy brambor a vař dalších 30 minut doměkka. Posyp petrželkou.", "Add the big chunks of potato and cook for 30 more minutes until tender. Scatter with parsley.", 30, "1 6"]] },
];
