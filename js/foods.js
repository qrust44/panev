// Panev's own table of basic ingredients. Values per 100 g (or 100 ml), rounded, from public
// composition tables (roughly USDA / Czech tables). Recipe nutrition is worked out from these, so it is
// an estimate, never a lab number.
//
// One row: id | Czech | English | kcal protein carbs fat fibre sugar salt | aisle | kind | flags | unit | g per piece | g per tbsp | cooked ×weight | cup | piece words
//  aisle: where it is in a shop (groups the shopping list)
//  kind: what it is (diets are worked out from it, see DIET_KINDS)
//  flags: G gluten, M milk, E egg, N tree nuts, P peanuts, S soy, Z sesame, F fish, C shellfish,
//         H mushrooms, K coriander, X hot / spicy, A alcohol
//  unit: how it's normally measured: g, ml or pc
//  cooked ×weight: dry grains and pulses grow when cooked (the portion weight sent to Sousto uses it)
//  cup: 1 = in US units shown in cups
//  piece words: "cs one,few,many[,fraction];en one,other" when "ks" / "pcs" would read badly. The 4th Czech
//               form is for fractions ("½ sáčku") when it differs from the 2–4 form
const ROWS = `
chicken_breast|Kuřecí prsa|Chicken breast|110 23 0 1.5 0 0 0.15|meat|poultry||g
chicken_thigh|Kuřecí stehna bez kosti|Boneless chicken thighs|150 19 0 8 0 0 0.2|meat|poultry||g
chicken_thigh_skin|Kuřecí stehna s kůží|Chicken thighs, skin on|215 17 0 16 0 0 0.2|meat|poultry||g|200
chicken_whole|Celé kuře|Whole chicken|200 18 0 14 0 0 0.2|meat|poultry||g
chicken_wings|Kuřecí křídla|Chicken wings|200 18 0 14 0 0 0.2|meat|poultry||g
turkey_breast|Krůtí prsa|Turkey breast|105 23 0 1.2 0 0 0.15|meat|poultry||g
beef_mince|Mleté hovězí|Beef mince|250 17 0 20 0 0 0.2|meat|beef||g
beef_mince_lean|Libové mleté hovězí|Lean beef mince|140 21 0 5 0 0 0.2|meat|beef||g
beef_steak|Hovězí steak (roštěná)|Beef steak (sirloin)|200 20 0 13 0 0 0.15|meat|beef||g|250
beef_chuck|Hovězí plec nebo kližka|Beef chuck or shin|160 20 0 9 0 0 0.15|meat|beef||g
beef_round|Hovězí zadní (válec)|Beef topside|125 22 0 4 0 0 0.15|meat|beef||g
beef_bones|Hovězí kosti na vývar|Beef soup bones|40 4 0 2.5 0 0 0.1|meat|beef||g
pork_shoulder|Vepřová plec|Pork shoulder|200 17 0 15 0 0 0.15|meat|pork||g
pork_neck|Vepřová krkovice|Pork neck|230 16 0 18 0 0 0.15|meat|pork||g
pork_loin|Vepřová kotleta bez kosti|Boneless pork loin|150 21 0 7 0 0 0.15|meat|pork||g|150
pork_belly|Vepřový bůček|Pork belly|480 10 0 48 0 0 0.15|meat|pork||g
pork_mince|Mleté vepřové|Pork mince|250 17 0 20 0 0 0.2|meat|pork||g
mixed_mince|Mleté maso mix (hovězí a vepřové)|Mixed beef and pork mince|250 17 0 20 0 0 0.2|meat|beef||g
bacon|Slanina|Bacon|400 14 1 38 0 0 2.5|meat|pork||g|20
ham|Šunka|Ham|110 18 1.5 3.5 0 1 2|meat|pork||g|20
smoked_meat|Uzené maso|Smoked pork|250 20 0 19 0 0 3|meat|pork||g
sausage|Klobása|Smoked sausage|300 14 1 27 0 0 2.2|meat|pork||g|100
chorizo|Chorizo|Chorizo|450 24 2 38 0 1 2.5|meat|pork|X|g
lamb|Jehněčí (kotletky nebo plec)|Lamb (chops or shoulder)|280 17 0 23 0 0 0.15|meat|lamb||g|80
lamb_mince|Mleté jehněčí|Lamb mince|280 17 0 23 0 0 0.2|meat|lamb||g
lard|Sádlo|Lard|900 0 0 100 0 0 0|meat|pork||g||13
gelatin|Želatina|Gelatine|335 86 0 0 0 0 0.5|bake|gelatin||g|2
salmon|Losos|Salmon|200 20 0 13 0 0 0.1|fish|fish|F|g|130
cod|Treska|Cod|80 18 0 0.7 0 0 0.2|fish|fish|F|g|150
trout|Pstruh|Trout|140 20 0 6.6 0 0 0.1|fish|fish|F|g|250
tuna_can|Tuňák ve vlastní šťávě|Canned tuna in water|110 25 0 1 0 0 0.9|cans|fish|F|g|130
anchovy|Ančovičky|Anchovies|210 29 0 10 0 0 9|cans|fish|F|g|4
shrimp|Krevety|Prawns|85 20 0 0.5 0 0 0.6|fish|sea|C|g
milk|Mléko|Milk|64 3.3 4.8 3.5 0 4.8 0.1|dairy|dairy|M|ml||15||1
cream|Smetana ke šlehání 33 %|Double cream|320 2 3 33 0 3 0.08|dairy|dairy|M|ml||15||1
cooking_cream|Smetana na vaření 12 %|Single cream|130 3 4 12 0 4 0.1|dairy|dairy|M|ml||15||1
sour_cream|Zakysaná smetana|Sour cream|160 3 4 15 0 3.5 0.1|dairy|dairy|M|g||15||1
butter|Máslo|Butter|740 0.7 0.6 82 0 0.6 0.02|dairy|dairy|M|g||14
yogurt|Bílý jogurt|Plain yogurt|65 4 5 3 0 5 0.12|dairy|dairy|M|g||15||1
greek_yogurt|Řecký jogurt|Greek yogurt|100 8 4 5 0 4 0.1|dairy|dairy|M|g||15||1
quark|Tvaroh|Quark|120 13 3.5 5 0 3.5 0.1|dairy|dairy|M|g||15
cream_cheese|Krémový sýr (žervé)|Cream cheese|250 6 4 24 0 3.5 0.8|dairy|dairy|M|g||15
mascarpone|Mascarpone|Mascarpone|430 5 4 44 0 4 0.1|dairy|dairy|M|g||15
mozzarella|Mozzarella|Mozzarella|250 18 2 19 0 1 0.6|dairy|dairy|M|g|125
parmesan|Parmazán|Parmesan|400 35 0 28 0 0 1.6|dairy|dairy|M|g||6
cheddar|Čedar|Cheddar|400 25 1.3 33 0 0.5 1.8|dairy|dairy|M|g
edam|Eidam|Edam cheese|330 26 0 25 0 0 1.8|dairy|dairy|M|g|25
emmental|Ementál|Emmental or Gruyère|380 28 0 29 0 0 0.6|dairy|dairy|M|g
feta|Feta|Feta|265 14 4 21 0 4 2.7|dairy|dairy|M|g
paneer|Paneer|Paneer|300 18 3 24 0 3 0.05|dairy|dairy|M|g
egg|Vejce|Eggs|140 12.5 0.7 9.5 0 0.4 0.35|dairy|egg|E|pc|55
egg_yolk|Žloutek|Egg yolks|320 16 3.6 27 0 0.6 0.1|dairy|egg|E|pc|18||||žloutek,žloutky,žloutků,žloutku;yolk,yolks
yeast|Droždí čerstvé|Fresh yeast|100 12 10 1 7 0 0|dairy|other||g|42
coconut_milk|Kokosové mléko|Coconut milk|180 1.6 3 18 0 2.5 0.05|world|fruit||ml||15||1
plant_milk|Rostlinný nápoj (ovesný nebo sójový)|Plant milk (oat or soy)|45 1 6 1.5 0.5 3.5 0.1|dairy|other||ml||15||1
onion|Cibule|Onion|40 1.1 9 0.1 1.7 4.2 0|veg|veg||pc|120
red_onion|Červená cibule|Red onion|40 1.1 9 0.1 1.7 4.2 0|veg|veg||pc|120
spring_onion|Jarní cibulka|Spring onions|32 1.8 7 0.2 2.6 2.3 0|veg|veg||pc|15
garlic|Česnek|Garlic|150 6.4 33 0.5 2.1 1 0|veg|veg||pc|5||||stroužek,stroužky,stroužků,stroužku;clove,cloves
carrot|Mrkev|Carrots|41 0.9 10 0.2 2.8 4.7 0.1|veg|veg||pc|80
celeriac|Celer bulvový|Celeriac|42 1.5 9 0.3 1.8 1.6 0.25|veg|veg||g
celery|Řapíkatý celer|Celery|16 0.7 3 0.2 1.6 1.3 0.2|veg|veg||pc|40||||řapík,řapíky,řapíků,řapíku;stalk,stalks
parsley_root|Petržel (kořen)|Parsley root or parsnip|55 2.3 12 0.6 4.3 2.3 0|veg|veg||pc|60
potato|Brambory|Potatoes|77 2 17 0.1 2.2 0.8 0|veg|veg||g|150
waxy_potato|Brambory varný typ A|Waxy potatoes|77 2 17 0.1 2.2 0.8 0|veg|veg||g|120
sweet_potato|Batáty|Sweet potatoes|86 1.6 20 0.1 3 4.2 0.1|veg|veg||g|250
tomato|Rajčata|Tomatoes|18 0.9 3.9 0.2 1.2 2.6 0|veg|vfruit||pc|120
cherry_tomato|Cherry rajčata|Cherry tomatoes|20 1 4 0.2 1.3 2.8 0|veg|vfruit||g
canned_tomato|Krájená rajčata (konzerva)|Chopped tomatoes (tin)|21 1.1 3.5 0.2 1 3 0.2|cans|vfruit||g
passata|Passata|Passata|30 1.3 5.5 0.2 1.5 4.5 0.3|cans|vfruit||ml||15||1
tomato_paste|Rajčatový protlak|Tomato purée|80 4.3 18 0.5 4 12 0.2|cans|vfruit||g||16
bell_pepper|Paprika|Peppers|30 1 6 0.3 2 4.2 0|veg|vfruit||pc|150
chilli|Chilli paprička|Chilli|40 2 9 0.4 1.5 5 0|veg|vfruit|X|pc|10
cucumber|Okurka salátová|Cucumber|15 0.7 3.6 0.1 0.5 1.7 0|veg|vfruit||pc|300
zucchini|Cuketa|Courgette|17 1.2 3.1 0.3 1 2.5 0|veg|vfruit||pc|250
eggplant|Lilek|Aubergine|25 1 6 0.2 3 3.5 0|veg|vfruit||pc|300
pumpkin|Dýně hokkaido|Pumpkin (red kuri)|40 1.5 8 0.2 2 3 0|veg|vfruit||g
avocado|Avokádo|Avocado|160 2 9 15 7 0.7 0|veg|vfruit||pc|150
olives|Olivy|Olives|145 1 4 15 3.3 0 2.5|cans|vfruit||g||10
capers|Kapary|Capers|23 2.4 5 0.9 3 0.4 7|cans|veg||g||9
pickles|Kyselé okurky|Gherkins|15 0.5 3 0.2 1 2 1.8|cans|veg||g|40
broccoli|Brokolice|Broccoli|34 2.8 7 0.4 2.6 1.7 0.08|veg|veg||g|400
cauliflower|Květák|Cauliflower|25 1.9 5 0.3 2 1.9 0.08|veg|veg||g|600
cabbage|Bílé zelí|White cabbage|25 1.3 6 0.1 2.5 3.2 0.05|veg|veg||g
red_cabbage|Červené zelí|Red cabbage|31 1.4 7 0.2 2.1 3.8 0.07|veg|veg||g
sauerkraut|Kysané zelí|Sauerkraut|20 0.9 4.3 0.1 2.9 1.8 1.6|cans|veg||g
spinach|Špenát|Spinach|23 2.9 3.6 0.4 2.2 0.4 0.2|veg|veg||g
lettuce|Římský salát|Romaine lettuce|17 1.2 3.3 0.3 2.1 1.2 0|veg|veg||pc|300||||hlávka,hlávky,hlávek;head,heads
rocket|Rukola|Rocket|25 2.6 3.7 0.7 1.6 2 0.07|veg|veg||g
leek|Pórek|Leek|61 1.5 14 0.3 1.8 3.9 0.05|veg|veg||pc|200
mushrooms|Žampiony|Mushrooms|22 3.1 3.3 0.3 1 2 0|veg|veg|H|g
dried_mushrooms|Sušené houby|Dried mushrooms|300 25 40 3 20 3 0|veg|veg|H|g
green_beans|Zelené fazolky|Green beans|31 1.8 7 0.2 3.4 3.3 0|veg|veg||g
peas|Hrášek (mražený)|Peas (frozen)|80 5.4 14 0.4 5 5.7 0|frozen|veg||g
corn|Kukuřice (konzerva)|Sweetcorn (tin)|80 2.9 16 1.2 2 4.5 0.5|cans|grain||g
ginger|Zázvor|Ginger|80 1.8 18 0.8 2 1.7 0|veg|veg||g
beetroot|Červená řepa (vařená)|Beetroot (cooked)|44 1.7 10 0.2 2 8 0.2|veg|veg||g|100
radish|Ředkvičky|Radishes|16 0.7 3.4 0.1 1.6 1.9 0.1|veg|veg||g
parsley|Petrželka (nať)|Parsley|36 3 6 0.8 3.3 0.9 0.1|veg|herb||g||4
dill|Kopr|Dill|43 3.5 7 1.1 2.1 0 0.1|veg|herb||g||3
chives|Pažitka|Chives|30 3.3 4.4 0.7 2.5 1.9 0|veg|herb||g||3
basil|Bazalka|Basil|23 3.2 2.7 0.6 1.6 0.3 0|veg|herb||g||2
coriander|Koriandr (nať)|Coriander|23 2.1 3.7 0.5 2.8 0.9 0.1|veg|herb|K|g||2
mint|Máta|Mint|70 3.8 15 0.9 8 0 0.1|veg|herb||g||2
rosemary|Rozmarýn|Rosemary|131 3.3 21 5.9 14 0 0.1|veg|herb||g|2||||snítka,snítky,snítek;sprig,sprigs
apple|Jablka|Apples|52 0.3 14 0.2 2.4 10 0|veg|fruit||pc|150
banana|Banány|Bananas|89 1.1 23 0.3 2.6 12 0|veg|fruit||pc|120
lemon|Citron|Lemon|29 1.1 9 0.3 2.8 2.5 0|veg|fruit||pc|100
lime|Limetka|Lime|30 0.7 10 0.2 2.8 1.7 0|veg|fruit||pc|60
orange|Pomeranč|Orange|47 0.9 12 0.1 2.4 9.4 0|veg|fruit||pc|180
strawberries|Jahody|Strawberries|32 0.7 7.7 0.3 2 4.9 0|veg|fruit||g
blueberries|Borůvky|Blueberries|57 0.7 14 0.3 2.4 10 0|veg|fruit||g
raspberries|Maliny|Raspberries|52 1.2 12 0.7 6.5 4.4 0|veg|fruit||g
berries|Lesní ovoce (mražené)|Mixed berries (frozen)|50 1 11 0.4 4 7 0|frozen|fruit||g
mango|Mango|Mango|60 0.8 15 0.4 1.6 13.7 0|veg|fruit||pc|300
pineapple|Ananas|Pineapple|50 0.5 13 0.1 1.4 10 0|veg|fruit||g
kiwi|Kiwi|Kiwi|61 1.1 15 0.5 3 9 0|veg|fruit||pc|75
pear|Hrušky|Pears|57 0.4 15 0.1 3.1 10 0|veg|fruit||pc|170
plums|Švestky|Plums|46 0.7 11.4 0.3 1.4 10 0|veg|fruit||g|35
apricots|Meruňky|Apricots|48 1.4 11 0.4 2 9 0|veg|fruit||g|40
grapes|Hroznové víno|Grapes|69 0.7 18 0.2 0.9 15.5 0|veg|fruit||g
watermelon|Meloun vodní|Watermelon|30 0.6 7.6 0.2 0.4 6.2 0|veg|fruit||g
dates|Datle (sušené)|Dates (dried)|280 2.5 75 0.4 8 63 0|nuts|fruit||g|8
raisins|Rozinky|Raisins|300 3 79 0.5 3.7 59 0|nuts|fruit||g||10
coconut|Strouhaný kokos|Desiccated coconut|660 7 24 65 16 7 0|bake|fruit||g||5||1
cranberries|Brusinky (zavařené)|Cranberry sauce|180 0 45 0 1 40 0|cans|fruit||g||18
rice|Rýže (basmati nebo jasmínová)|Rice (basmati or jasmine)|360 7 79 0.6 1.3 0.1 0|dry|grain||g||12|2.8|1
risotto_rice|Rýže na rizoto|Risotto rice|355 7 79 0.6 1.3 0.1 0|dry|grain||g||12|3|1
pasta|Těstoviny|Pasta|355 12.5 72 1.5 3 3 0|dry|grain|G|g|||2.2
rice_noodles|Rýžové nudle|Rice noodles|360 6 80 0.6 1.6 0 0.1|world|grain||g|||2.5
noodles|Pšeničné nudle|Wheat noodles|380 12 70 4 3 2 0.5|world|grain|G E|g|||2.3
couscous|Kuskus|Couscous|360 12.8 72 0.6 5 0 0|dry|grain|G|g||12|2.4|1
bulgur|Bulgur|Bulgur|340 12 76 1.3 12 0.4 0|dry|grain|G|g||12|2.6|1
quinoa|Quinoa|Quinoa|368 14 64 6 7 0 0|dry|grain||g||11|2.7|1
oats|Ovesné vločky|Rolled oats|380 13 60 7 10 1 0|dry|grain|G|g||6||1
flour|Hladká mouka|Plain flour|345 10 73 1.2 3 0.3 0|dry|grain|G|g||8||1
semi_flour|Polohrubá mouka|Semi-coarse flour|345 10 73 1.2 3 0.3 0|dry|grain|G|g||8||1
semolina|Dětská krupice|Semolina|360 12.7 73 1 3.9 0 0|dry|grain|G|g||10||1
breadcrumbs|Strouhanka|Breadcrumbs|395 13 72 5 4.5 6 1.3|dry|grain|G|g||7||1
cornstarch|Kukuřičný škrob|Cornflour (cornstarch)|380 0.3 91 0.1 0.9 0 0|dry|grain||g||8||1
bread|Chléb|Bread|245 8.5 47 1.5 5 2 1.2|bakery|grain|G|pc|40||||krajíc,krajíce,krajíců,krajíce;slice,slices
toast_bread|Toastový chléb|Sandwich bread|265 8 49 3.5 3 5 1.1|bakery|grain|G|pc|30||||plátek,plátky,plátků,plátku;slice,slices
baguette|Bageta|Baguette|270 9 55 1.3 2.4 3 1.4|bakery|grain|G|g
roll|Rohlík nebo houska|Bread roll|290 9 56 3 3 3 1.3|bakery|grain|G|pc|50
burger_bun|Bulka na burger|Burger bun|280 9 49 4.5 2.5 6 1.2|bakery|grain|G|pc|60
tortilla|Pšeničná tortilla|Flour tortilla|300 8 50 7.5 3 3 1.2|bakery|grain|G|pc|60
pita|Pita|Pitta bread|275 9 56 1.2 2.2 1.3 1.3|bakery|grain|G|pc|60
dumpling|Houskový knedlík|Bread dumpling|230 7 45 2 2 2 1|bakery|grain|G E|g|50
gnocchi|Bramborové noky (gnocchi)|Gnocchi|150 3.5 32 0.5 2 1 0.9|dry|grain|G|g
puff_pastry|Listové těsto|Puff pastry|400 6 40 24 1.5 1 0.9|frozen|grain|G|g
ladyfingers|Cukrářské piškoty|Ladyfingers (sponge fingers)|390 8 80 4 1 40 0.3|bake|grain|G E|g|7
biscuits|Máslové sušenky|Digestive biscuits|480 7 68 20 2 25 0.8|bake|grain|G M|g|15
dry_yeast|Sušené droždí|Dried yeast|325 40 41 7.6 27 0 0.1|bake|other||g|7||||sáček,sáčky,sáčků,sáčku;sachet,sachets
baking_powder|Prášek do pečiva|Baking powder|50 0 25 0 0 0 10|bake|other||g|12||||sáček,sáčky,sáčků,sáčku;sachet,sachets
baking_soda|Jedlá soda|Bicarbonate of soda|0 0 0 0 0 0 68|bake|other||g||12
sugar|Cukr|Sugar|400 0 100 0 0 100 0|bake|sugar||g||12.5||1
powdered_sugar|Moučkový cukr|Icing sugar|400 0 100 0 0 100 0|bake|sugar||g||8||1
brown_sugar|Třtinový cukr|Brown sugar|380 0 98 0 0 97 0.1|bake|sugar||g||12.5||1
vanilla_sugar|Vanilkový cukr|Vanilla sugar|400 0 100 0 0 100 0|bake|sugar||pc|8||||sáček,sáčky,sáčků,sáčku;sachet,sachets
vanilla|Vanilkový extrakt|Vanilla extract|290 0 13 0 0 13 0|bake|other||ml||13
honey|Med|Honey|304 0.3 82 0 0.2 82 0|bake|honey||g||21
maple_syrup|Javorový sirup|Maple syrup|260 0 67 0.1 0 60 0|bake|sugar||ml||20
cocoa|Kakao|Cocoa powder|350 20 13 22 33 1.5 0.05|bake|seed||g||6||1
chocolate|Hořká čokoláda|Dark chocolate|600 8 33 43 11 24 0|bake|sugar||g
poppy|Mletý mák|Ground poppy seeds|525 18 28 42 20 3 0|bake|seed||g||9
peanut_butter|Arašídové máslo|Peanut butter|590 25 20 50 6 9 0.4|world|legume|P|g||16
tahini|Tahini (sezamová pasta)|Tahini|595 17 21 54 9 0.5 0.1|world|seed|Z|g||15
red_lentils|Červená čočka|Red lentils|350 24 60 1.1 11 2 0|dry|legume||g|||2.3|1
lentils|Hnědá čočka|Brown lentils|350 25 60 1 11 2 0|dry|legume||g|||2.4|1
split_peas|Žlutý loupaný hrách|Yellow split peas|340 24 60 1.2 15 8 0|dry|legume||g|||2.4|1
chickpeas|Cizrna (konzerva, okapaná)|Chickpeas (tin, drained)|140 7 20 2.5 6 0.5 0.4|cans|legume||g
dried_chickpeas|Cizrna sušená|Dried chickpeas|365 19 61 6 17 11 0|dry|legume||g|||2.2|1
kidney_beans|Červené fazole (konzerva)|Kidney beans (tin, drained)|110 7.5 16 0.5 6 0.5 0.3|cans|legume||g
black_beans|Černé fazole (konzerva)|Black beans (tin, drained)|115 7.5 18 0.5 7 0.3 0.3|cans|legume||g
white_beans|Bílé fazole (konzerva)|White beans (tin, drained)|110 7 17 0.4 5 0.5 0.4|cans|legume||g
tofu|Tofu|Tofu|145 15 2 8.7 2 0.5 0.02|dairy|legume|S|g
soy_sauce|Sójová omáčka|Soy sauce|55 8 5 0.5 0.8 0.5 14.5|world|legume|S G|ml||16
miso|Miso pasta|Miso paste|200 12 26 6 5 6 12|world|legume|S|g||17
gochujang|Gochujang|Gochujang|200 5 40 2 3 20 7|world|legume|S G X|g||18
walnuts|Vlašské ořechy|Walnuts|650 15 14 65 6.7 2.6 0|nuts|nut|N|g||8||1
almonds|Mandle|Almonds|580 21 22 50 12 4.4 0|nuts|nut|N|g||9||1
ground_almonds|Mleté mandle|Ground almonds|580 21 22 50 12 4.4 0|nuts|nut|N|g||7||1
cashews|Kešu|Cashews|553 18 30 44 3.3 6 0|nuts|nut|N|g||9||1
hazelnuts|Lískové ořechy|Hazelnuts|630 15 17 61 10 4 0|nuts|nut|N|g||8||1
pine_nuts|Piniové oříšky|Pine nuts|670 14 13 68 3.7 3.6 0|nuts|nut|N|g||9
peanuts|Arašídy|Peanuts|570 26 16 49 8.5 4 0|nuts|legume|P|g||9||1
sesame|Sezam|Sesame seeds|570 18 23 50 12 0.3 0|nuts|seed|Z|g||9
chia|Chia semínka|Chia seeds|490 17 42 31 34 0 0|nuts|seed||g||12
sunflower_seeds|Slunečnicová semínka|Sunflower seeds|584 21 20 51 8.6 2.6 0|nuts|seed||g||9
pumpkin_seeds|Dýňová semínka|Pumpkin seeds|560 30 11 49 6 1.4 0|nuts|seed||g||9
olive_oil|Olivový olej|Olive oil|884 0 0 100 0 0 0|oil|foil||ml||13.5
oil|Olej (řepkový nebo slunečnicový)|Vegetable oil|884 0 0 100 0 0 0|oil|oil||ml||13.5
sesame_oil|Sezamový olej|Sesame oil|884 0 0 100 0 0 0|world|oil|Z|ml||13.5
coconut_oil|Kokosový olej|Coconut oil|862 0 0 100 0 0 0|oil|foil||g||13.5
salt|Sůl|Salt|0 0 0 0 0 0 100|spice|basic||g||18
pepper|Mletý černý pepř|Ground black pepper|250 10 64 3 25 0.6 0|spice|basic||g||7
paprika|Sladká paprika|Sweet paprika|290 14 54 13 35 10 0.2|spice|spice||g||7
smoked_paprika|Uzená paprika|Smoked paprika|290 14 54 13 35 10 0.2|spice|spice||g||7
hot_paprika|Pálivá paprika|Hot paprika or cayenne|290 14 54 13 35 10 0.2|spice|spice|X|g||7
chilli_flakes|Chilli vločky|Chilli flakes|300 12 50 15 30 10 0.1|spice|spice|X|g||6
cumin|Římský kmín|Ground cumin|375 18 44 22 10.5 2 0.4|spice|spice||g||6
caraway|Kmín|Caraway seeds|333 20 50 15 38 0.6 0|spice|spice||g||6
marjoram|Majoránka|Marjoram|270 13 60 7 40 4 0.2|spice|spice||g||2
oregano|Oregano|Oregano|265 9 69 4 42 4 0|spice|spice||g||3
thyme|Tymián|Thyme|275 9 64 7 37 1.7 0.1|spice|spice||g||3
herbs|Provensálské bylinky|Dried mixed herbs|265 9 64 5 40 4 0.1|spice|spice||g||3
bay_leaf|Bobkový list|Bay leaves|313 7.6 75 8 26 0 0|spice|spice||pc|0.2||||list,listy,listů,listu;leaf,leaves
allspice|Nové koření|Allspice berries|263 6 72 8.7 22 0 0.2|spice|spice||pc|0.2||||kulička,kuličky,kuliček;berry,berries
cinnamon|Skořice|Cinnamon|247 4 81 1.2 53 2.2 0|spice|spice||g||8
nutmeg|Muškátový oříšek|Nutmeg|525 6 49 36 21 28 0|spice|spice||g||7
cloves|Hřebíček|Cloves|274 6 66 13 34 2.4 0.6|spice|spice||pc|0.1||||kus,kusy,kusů,kusu;clove,cloves
curry_powder|Kari koření|Curry powder|325 14 58 14 53 3 0.1|spice|spice||g||6
garam_masala|Garam masala|Garam masala|380 15 45 15 30 3 0.2|spice|spice||g||6
turmeric|Kurkuma|Turmeric|312 10 67 3 23 3 0.1|spice|spice||g||7
gingerbread_spice|Perníkové koření|Mixed spice|300 5 70 8 40 5 0.1|spice|spice||g||6
curry_paste|Kari pasta (červená nebo zelená)|Thai curry paste|120 3 13 6 5 6 7|world|other|C X|g||16
fish_sauce|Rybí omáčka|Fish sauce|35 5 3.6 0 0 3.6 23|world|fish|F|ml||18
vinegar|Ocet|Vinegar|20 0 0.6 0 0 0.4 0|cans|other||ml||15
wine_vinegar|Vinný ocet|Wine vinegar|20 0 0.3 0 0 0 0|cans|other||ml||15
rice_vinegar|Rýžový ocet|Rice vinegar|20 0 1 0 0 1 0|world|other||ml||15
balsamic|Balzamikový ocet|Balsamic vinegar|88 0.5 17 0 0 15 0.05|cans|other||ml||16
mustard|Hořčice|Mustard|66 4 5 3.3 3 3 5.5|cans|other||g||15
dijon|Dijonská hořčice|Dijon mustard|66 4 5 3.3 3 3 5.5|cans|other||g||15
ketchup|Kečup|Ketchup|110 1.3 26 0.2 0.5 22 2|cans|other||g||17
mayonnaise|Majonéza|Mayonnaise|680 1 1 75 0 1 1.2|cans|other|E|g||14
worcester|Worcesterská omáčka|Worcestershire sauce|78 0 19 0 0 10 2.5|cans|fish|F|ml||17
chicken_stock|Kuřecí vývar|Chicken stock|10 1 1 0.3 0 0 0.8|cans|poultry||ml||15||1
beef_stock|Hovězí vývar|Beef stock|10 1 1 0.3 0 0 0.8|cans|beef||ml||15||1
veg_stock|Zeleninový vývar|Vegetable stock|5 0.3 1 0.1 0 0.5 0.8|cans|other||ml||15||1
red_wine|Červené víno|Red wine|85 0.1 2.6 0 0 0.6 0|drinks|alcohol|A|ml||15||1
white_wine|Bílé víno|White wine|82 0.1 2.6 0 0 1 0|drinks|alcohol|A|ml||15||1
beer|Pivo|Beer|43 0.5 3.6 0 0 0 0|drinks|alcohol|A G|ml||15||1
rum|Rum|Rum|230 0 0 0 0 0 0|drinks|alcohol|A|ml||15
coffee|Silná káva (espresso)|Strong coffee (espresso)|2 0.1 0 0 0 0 0|drinks|other||ml||15||1
rice_paper|Rýžový papír|Rice paper wrappers|330 6 80 0.5 1 0 0.5|world|grain||pc|9||||plát,pláty,plátů,plátu;sheet,sheets
nori|Řasa nori|Nori sheets|35 6 5 0.3 0.3 0.5 1.2|world|veg||pc|3||||plát,pláty,plátů,plátu;sheet,sheets
black_salt|Černá sůl kala namak|Black salt (kala namak)|0 0 0 0 0 0 96|spice|basic||g||18
saffron|Šafrán|Saffron|310 11 65 6 4 0 0.4|spice|spice||g||2
sichuan_pepper|Sečuánský pepř|Sichuan peppercorns|300 10 65 8 25 0 0|spice|spice|X|g||6
star_anise|Badyán|Star anise|337 18 50 16 15 0 0|spice|spice||pc|0.5||||hvězdička,hvězdičky,hvězdiček;star,stars
cardamom|Kardamom|Cardamom pods|311 11 68 7 28 0 0|spice|spice||pc|0.2||||lusk,lusky,lusků,lusku;pod,pods
sage|Šalvěj|Sage|315 10 61 13 40 1.7 0|veg|herb||g||2
lemongrass|Citronová tráva|Lemongrass|99 1.8 25 0.5 0 0 0|veg|herb||pc|20||||stonek,stonky,stonků,stonku;stalk,stalks
kale|Kadeřávek|Kale|49 4.3 9 0.9 3.6 2.3 0.1|veg|veg||g
bean_sprouts|Klíčky mungo|Bean sprouts|30 3 6 0.2 1.8 4 0|veg|veg||g
oyster_mushrooms|Hlíva ústřičná|Oyster mushrooms|33 3.3 6 0.4 2.3 1 0|veg|veg|H|g
pecorino|Pecorino romano|Pecorino romano|390 32 0 28 0 0 3|dairy|dairy|M|g||6
ricotta|Ricotta|Ricotta|175 11 3 13 0 0.3 0.2|dairy|dairy|M|g||15
bryndza|Bryndza|Bryndza (soft sheep cheese)|250 14 2 21 0 2 2|dairy|dairy|M|g||15
prosciutto|Pršut|Prosciutto|250 26 0 16 0 0 5|meat|pork||g|15
frankfurters|Párky|Frankfurters|270 12 2 24 0 1 2|meat|pork||pc|50
duck|Kachna (celá)|Whole duck|190 11 0 16 0 0 0.1|meat|poultry||g
chicken_liver|Kuřecí játra|Chicken livers|120 17 0.7 5 0 0 0.2|meat|poultry||g
pork_ribs|Vepřová žebra|Pork ribs|210 12 0 18 0 0 0.12|meat|pork||g
carp|Kapr|Carp|125 18 0 5.6 0 0 0.1|fish|fish|F|g|150
mussels|Slávky (ve skořápce)|Mussels (in shell)|25 3.5 1 0.6 0 0 0.25|fish|sea|C|g
shortcrust|Křehké těsto|Shortcrust pastry|470 6 50 28 2 2 0.8|frozen|grain|G M|g
filo|Filo těsto|Filo pastry|300 7 60 3 2 1 1|frozen|grain|G|g|20||||plát,pláty,plátů,plátu;sheet,sheets
pearl_barley|Kroupy|Pearl barley|350 10 74 1.2 15 0.8 0|dry|grain|G|g|||2.8|1
buckwheat|Pohanka|Buckwheat|345 13 70 3.4 10 0 0|dry|grain||g||12|2.4|1
cornmeal|Kukuřičná krupice (polenta)|Cornmeal (polenta)|365 8 77 3.6 7 0.6 0|dry|grain||g||10||1
popcorn|Kukuřice na popcorn|Popcorn kernels|375 11 74 4.5 15 0.6 0|dry|grain||g||12||1
glass_noodles|Skleněné nudle (batátové)|Glass noodles (sweet potato)|350 0.2 86 0.1 0.5 0 0|world|grain||g|||3
tamarind|Tamarindová pasta|Tamarind paste|240 2.8 62 0.6 5 38 0.1|world|fruit||g||18
doubanjiang|Fazolová chilli pasta doubanjiang|Doubanjiang (chilli bean paste)|180 9 20 7 5 3 15|world|legume|G X|g||18
mirin|Mirin|Mirin|240 0.3 43 0 0 43 0|world|alcohol|A|ml||15
kombu|Řasa kombu|Kombu|50 6 50 1 30 0 7|world|veg||g
wakame|Sušená řasa wakame|Dried wakame|45 3 9 0.6 0.5 0.6 8|world|veg||g||2
kimchi|Kimchi|Kimchi|25 1.5 4 0.5 2 1.5 1.5|world|veg|F X|g
black_tea|Černý čaj|Black tea|0 0 0 0 0 0 0|drinks|other||pc|2||||sáček,sáčky,sáčků,sáčku;bag,bags
jam|Povidla nebo džem|Plum butter or jam|240 0.5 60 0 1.5 50 0|bake|sugar||g||20
water|Voda|Water|0 0 0 0 0 0 0|none|water||ml||15||1
ice|Led|Ice|0 0 0 0 0 0 0|none|water||g
buttermilk|Podmáslí|Buttermilk|40 3.3 4.8 0.9 0 4.8 0.1|dairy|dairy|M|ml||15||1
condensed_milk|Slazené kondenzované mléko|Sweetened condensed milk|321 7.9 54 8.7 0 54 0.3|dairy|dairy|M|g||20
hermelin|Hermelín|Camembert-style cheese (hermelín)|300 20 0.5 24 0 0.5 1.8|dairy|dairy|M|pc|120
blue_cheese|Niva (modrý sýr)|Blue cheese|350 21 2 29 0 0.5 2.5|dairy|dairy|M|g
vanilla_ice_cream|Vanilková zmrzlina|Vanilla ice cream|207 3.5 24 11 0.7 21 0.2|frozen|dairy|M|g||15
brussels_sprouts|Růžičková kapusta|Brussels sprouts|43 3.4 9 0.3 3.8 2.2 0|veg|veg||g
sticky_rice|Lepkavá rýže|Sticky (glutinous) rice|370 6.8 81 0.6 2.8 0 0|world|grain||g|||2.2
matcha|Matcha|Matcha green tea powder|324 30 39 5 38 0 0|world|other||g||6
gyoza_wrappers|Těsto na gyozy (plátky)|Gyoza wrappers|290 9 58 1.5 2 1 0.8|world|grain|G|pc|8||||plátek,plátky,plátků,plátku;wrapper,wrappers
tortilla_chips|Tortilla chipsy|Tortilla chips|490 7 63 23 5 1 1.2|world|grain||g
pork_sausages|Čerstvé vepřové klobásky|Fresh pork sausages|300 14 2 26 0 1 1.8|meat|pork||pc|60||||klobáska,klobásky,klobásek,klobásky;sausage,sausages
oyster_sauce|Ústřicová omáčka|Oyster sauce|51 1.4 11 0.3 0.3 7 9|world|other|C|ml||18
vodka|Vodka|Vodka|231 0 0 0 0 0 0|drinks|alcohol|A|ml||15
meringue|Sněhové pusinky|Meringues|390 5 94 0 0 94 0.1|bake|sugar|E|g
pork_knuckle|Vepřové koleno (s kostí)|Pork knuckle (on the bone)|180 14 0 14 0 0 0.15|meat|pork||g|1200||||koleno,kolena,kolen,kolena;knuckle,knuckles
veal_shank|Telecí kližka na plátky (osso buco)|Veal shank (osso buco)|130 20 0 5.5 0 0 0.2|meat|beef||g|300
clams|Mušle vongole (ve skořápce)|Clams (in shell)|20 3.2 1 0.3 0 0 0.3|fish|sea|C|g
smoked_fish|Uzená treska|Smoked haddock|100 23 0 0.9 0 0 1.5|fish|fish|F|g
marsala|Marsala|Marsala wine|160 0 12 0 0 12 0|drinks|alcohol|A|ml||15
green_papaya|Zelená papája|Green papaya|30 0.5 7 0.1 1.8 4 0|world|fruit||g
hibiscus|Ibišek (sušené květy)|Dried hibiscus flowers|0 0 0 0 0 0 0|drinks|other||g||3
green_tea|Zelený čaj (sypaný)|Green tea (loose)|0 0 0 0 0 0 0|drinks|other||g||2
artichokes|Artyčoková srdce (konzerva, okapaná)|Artichoke hearts (tin, drained)|35 2 7 0.2 3.5 1 0.4|cans|veg||g
fennel|Fenykl|Fennel|31 1.2 7.3 0.2 3.1 3.9 0.05|veg|veg||pc|250||||bulva,bulvy,bulev,bulvy;bulb,bulbs
fava_beans|Bob (konzerva, okapaný)|Fava beans (tin, drained)|75 5.5 12 0.4 5 1 0.3|cans|legume||g
chickpea_flour|Cizrnová mouka|Gram (chickpea) flour|360 22 58 6 11 10 0|world|legume||g||8
cherries|Třešně|Cherries|63 1.1 16 0.2 2.1 12.8 0|veg|fruit||g
egg_white|Bílek|Egg white|52 11 0.7 0.2 0 0.7 0.4|dairy|egg|E|pc|33||||bílek,bílky,bílků,bílku;egg white,egg whites
savoy_cabbage|Kapusta|Savoy cabbage|27 2 6 0.1 3.1 2.3 0.07|veg|veg||g
`;

// Diets, by what each kind of ingredient is. A recipe fits a diet when every ingredient's kind is allowed.
const PLANT = ["veg", "vfruit", "fruit", "herb", "grain", "legume", "nut", "seed", "oil", "foil", "sugar", "spice", "basic", "other", "alcohol", "water"];
const ANIMAL = ["beef", "pork", "poultry", "lamb", "fish", "sea", "gelatin"];
export const DIET_KINDS = {
  omni: null,
  flexi: null,
  pesc: [...PLANT, "dairy", "egg", "honey", "fish", "sea"],
  veg: [...PLANT, "dairy", "egg", "honey"],
  vegan: PLANT,
  // Low-carb and keto are counted from the carbs on the plate, see recipes.js
  lowcarb: null,
  keto: null,
  paleo: ["beef", "pork", "poultry", "lamb", "fish", "sea", "egg", "veg", "vfruit", "fruit", "herb", "nut", "seed", "oil", "foil", "spice", "basic", "honey", "water", "other"],
  // Strict carnivore: only animal foods, with salt and pepper. Butter, cheese and eggs count.
  carni: [...ANIMAL, "dairy", "egg", "basic", "water"],
  // Fruitarian: fruit (including the botanical fruits we cook as veg: tomatoes, peppers, avocado, olives…),
  // nuts and seeds, their oils, and salt.
  fruit: ["fruit", "vfruit", "nut", "seed", "foil", "basic", "water"]
};
// Some plant-looking ingredients aren't: egg noodles, mayonnaise, biscuits with butter, curry paste with shrimp.
// Their allergen flags rule them out too.
export const DIET_NOFLAGS = { vegan: ["M", "E", "F", "C"], veg: ["F", "C"], pesc: [], paleo: ["M"], fruit: ["M", "E", "F", "C"] };
export const dietAllowsFood = (f, d) => { const K = DIET_KINDS[d]; return !K || (K.includes(f.kind) && !(DIET_NOFLAGS[d] || []).some(x => f.flags.includes(x))); };
export const DIETS = ["omni", "flexi", "pesc", "veg", "vegan", "lowcarb", "keto", "paleo", "carni", "fruit"];

// Shop aisles in the order you'd walk through a typical supermarket.
export const AISLES = ["veg", "bakery", "meat", "fish", "dairy", "frozen", "dry", "cans", "world", "bake", "nuts", "spice", "oil", "drinks", "other"];

// Things almost everyone has at home: assumed for "what I have at home" until the person says otherwise.
export const STAPLES = ["salt", "pepper", "oil", "olive_oil", "sugar", "flour", "water", "ice", "paprika", "caraway", "bay_leaf", "allspice", "herbs", "oregano", "vinegar", "cinnamon", "baking_powder"];

export const FOODS = {};
for (const line of ROWS.trim().split("\n")) {
  const [id, cs, en, nut, aisle, kind, flags, unit, pc, tb, cook, cup, words] = line.split("|");
  const [kcal, p, c, f, fib, sug, salt] = nut.split(" ").map(Number);
  let pw = null;
  if (words) { const [a, b] = words.split(";"); pw = { cs: a.split(","), en: b.split(",") }; }
  FOODS[id] = {
    id, cs, en, n: { kcal, p, c, f, fib, sug, salt }, aisle, kind,
    flags: (flags || "").split(" ").filter(Boolean),
    unit: unit || "g", pc: +pc || 0, tb: +tb || (unit === "ml" ? 15 : 0), cook: +cook || 1, cup: cup === "1", pw
  };
}
// Counts towards fruit and veg (what Sousto calls "fvp"). Potatoes don't, like in the 5-a-day rules.
const NOT_FV = new Set(["potato", "waxy_potato", "coconut", "coconut_milk", "olives", "capers", "dried_mushrooms", "cranberries"]);
export const isFV = f => !!f && ["veg", "vfruit", "fruit"].includes(f.kind) && !NOT_FV.has(f.id);

// Diacritics- and case-insensitive text for search.
export const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
