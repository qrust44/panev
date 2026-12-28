# Panev – recepty a vaření krok po kroku

**Panev** je webová aplikace (PWA) na recepty a vaření v telefonu. Slogan: *Dobré jídlo, krok po kroku.* / *Good food, step by step.* Čeština i angličtina jsou plnohodnotné. Jazyk se vybere podle telefonu a jde přepnout na první obrazovce nebo v Nastavení. Adresa: https://panev.hrot.org/ (GitHub Pages z tohohle repozitáře, záznam CNAME `panev` → `qrust44.github.io` u Porkbunu). Patří do rodiny [hrot.org](https://hrot.org) vedle Sousta a Hrazu.

Bez účtu: všechno, co si člověk uloží (oblíbené, hodnocení, poznámky, vlastní recepty, nákupní seznam, preference), zůstává v prohlížeči v telefonu (IndexedDB, náhradně localStorage). Aplikace funguje i bez internetu. Ven jde jen jedna věc: když si někdo upraví recept z knihovny po svém, Panev anonymně pošle, **co** se změnilo (viz [Komunitní úpravy](#komunitní-úpravy-receptů)). Obojí jde v Nastavení vypnout. Když zapneš nabízení vlastních receptů ostatním (Recepty od lidí), jde ven celý ten jeden recept, a jen ten, který nabídneš (viz [Recepty od lidí](#recepty-od-lidí)). Odkaz do Sousta se otevírá jen na přání.

Název je vždy **Panev** / panev / PANEV, nikdy „Pánev“. Česky se neskloňuje („v aplikaci Panev“).

## Co umí

- **Úvodní průvodce** (7 kroků, všechno jde přeskočit a později změnit v Nastavení):
  1. jazyk a co aplikace umí;
  2. jak jíš: všechno, flexitarián, pescetarián, vegetarián, vegan, low-carb, keto, paleo, carnivore, fruitarián;
  3. co vynecháváš: lepek, mléko, vejce, ořechy, arašídy, sója, sezam, ryby, korýše, vepřové, hovězí, jehněčí, drůbež, houby, koriandr, pálivé, alkohol a k tomu libovolné konkrétní suroviny („olivy“, „celer“);
  4. kuchyně, které máš rád;
  5. tvoje kuchyně: kolik máš ve všední den času, jak zkušeně vaříš, pro kolik lidí obvykle;
  6. na čem ti záleží: rychlá jídla, víc bílkovin, lehčí jídla, víc zeleniny, levně, vařím do zásoby, vařím pro děti;
  7. návod „Přidat na plochu“.

  V telefonu v prohlížeči jde krok „Přidat na plochu“ hned jako druhý („Nejdřív si dej Panev na plochu“, dole „Pokračovat v prohlížeči“). Na iPhonu má totiž aplikace na ploše vlastní úložiště, oddělené od Safari, takže co by člověk vyplnil v prohlížeči, musel by na ploše vyplnit znovu; na iPhonu to krok i výslovně říká. Na Androidu se po nainstalování tlačítkem pokračuje dál. V aplikaci na ploše se krok nezobrazuje, na počítači zůstává na konci.

  U stravy a vynechávek se průběžně ukazuje, kolik receptů ti sedí. Průvodce i Nastavení drží logiku: co už vylučuje tvoje strava, se jako vynechávka nenabízí (vegetarián nevybírá „bez masa“, vegan „bez mléka a vajec“, carnivore „bez lepku“) a jen se o tom ukáže věta. Ve výběru surovin, kuchyní, rychlých volbách, filtrech i spíži se nabízí jen to, co ke stravě sedí a pro co existuje aspoň jeden recept.
- **Na míru:** recepty, které nesedí ke stravě nebo obsahují něco, co vynecháváš, se skryjí. Pod hledáním je vždycky vidět, kolik jich je schovaných, a jedním ťuknutím se dají ukázat. U takového receptu je v detailu upozornění a vynechaná surovina je zvýrazněná. Pořadí „Nejlíp pro tebe“ (`score` v `js/core.js`) bere v úvahu oblíbené kuchyně, čas, zkušenost, cíle, tvoje hodnocení i to, jestli máš suroviny doma. Flexitariánům dává dopředu bezmasá jídla.
- **Hlavní obrazovka „Co dnes uvaříš?“:**
  - hledání podle názvu i surovin bez ohledu na diakritiku;
  - druhé ťuknutí na Recepty v dolní liště (když už jsi na hlavní obrazovce) smaže hledání, rychlé volby i filtry a vrátí se nahoru (od 1.21.0; od 2.1.0 to funguje stejně ve všech záložkách, viz „Dolní lišta a suroviny“);
  - rychlé volby (Pro tebe, Do 30 minut, Z toho, co mám doma, Snídaně, Polévky, Hlavní jídla, Saláty, Sladké, Svačiny, Oblíbené);
  - **Z toho, co mám doma** dělí recepty do skupin: *Uvaříš hned* (máš všechno, koření a sůl se počítají jako doma), *Chybí jen jedna věc* a *Chybí víc věcí*; nahoře je, co máš doma, s tlačítkem Upravit;
  - plán týdne (`js/plan.js` s hledáním `js/find.js`) a editor (`js/editor.js`) se načtou, až když jsou potřeba (a potichu tři vteřiny po startu), takže první obrazovka je tu dřív; offline kopie je má vždycky;
  - **Recept dne** (každý den jiný, vybraný z toho, co ti sedí);
  - pásy Rychlovky a Oblíbené klasiky;
  - seznam Pro tebe s řazením.
- **Filtry:**
  - chod, čas, vlastnosti (veganské, vegetariánské, pescetariánské, bez lepku, bez mléka, hodně bílkovin, lehké, low-carb, keto, paleo, carnivore, fruitariánské, levné, do zásoby, jeden hrnec, pro děti, bez vaření), kuchyně, náročnost a kalorie;
  - „musí obsahovat“ a „bez“ s našeptávačem surovin.
- **Řazení:** nejlíp pro tebe, nejrychlejší, nejméně kalorií, nejvíc bílkovin, tvoje hodnocení, nejméně surovin, abecedně.
- **Co mám doma:** spíž se zaškrtá (rychlá volba „Základ“ = sůl, pepř, olej, mouka, cukr…). Recepty se pak řadí podle toho, kolik surovin už máš, a na nákupní seznam jde jen to, co chybí (zbytek je ve sbalené skupině „Doma máš“).
- **Detail receptu:**
  - porce ±;
  - tlačítka Začít vařit, Na nákupní seznam a (když je zapnuté) Do Sousta;
  - kalorie, bílkoviny, sacharidy a tuky na porci, k tomu vláknina, cukry, sůl a váha porce;
  - suroviny k odškrtnutí, přepočítané na porce a jednotky, u nadpisu tlačítko **Upravit** (u receptu z knihovny udělá vlastní kopii, kde jde cokoli vyměnit, přidat nebo vynechat) a pod seznamem krátká nápověda;
  - suroviny rozdělené na to hlavní a „Koření a doladění“ (koření, olej, voda, čerstvé bylinky a všechno nepovinné; `ingGroups` v `js/detail.js`);
  - u surovin, které se špatně shánějí (tamarind, doubanjiang, kala namak, pecorino, citronová tráva, mirin, kombu, šafrán, sečuánský pepř…), nenápadné „náhrada“: ťuknutím se ukáže, čím je nahradit (`js/subs.js`, 52 surovin, kontroluje `tools/check-recipes.mjs`);
  - když recept upravila komunita, nad surovinami je řádek „Upraveno komunitou · kuchařů: N“ se seznamem změn a odkazem „Zobrazit původní“;
  - postup s minutkami a tip; kdo má rád pálivé, dostane u pálivých a „pálivitelných“ jídel radu, jak přitlačit;
  - tvoje hodnocení 1–5 hvězdiček a poznámka s tlačítkem **Uložit** (od 2.2.0): recept s poznámkou se objeví v Moje → S poznámkou, odkaz „Všechny poznámky“ tam vede rovnou. Pole roste s textem (`grow` v `js/core.js`, stejně kroky v editoru), takže je vidět vždy celý. Rozepsaná poznámka se neztratí ani bez tlačítka, prázdná uložená se smaže. Úprava receptu je nahoře u surovin a v nabídce ⋯; oblíbené;
  - u surovin se nezaškrtnuté políčko ukazuje prázdné, fajfka se objeví až po klepnutí;
  - **sdílení receptu** (tlačítko Sdílet nahoře nebo v menu ⋯), viz „Sdílení receptu“ níže;
  - **Upravit po svém:** u receptu z knihovny tlačítko zkopíruje recept do Mých receptů, kde jde změnit cokoli (množství, suroviny, kroky, minutky). U vlastních receptů úprava a smazání.
- **Režim vaření:**
  - křížek nahoře se zeptá: **Ukončit vaření** (zmizí z hlavní obrazovky, minutky se zastaví a smažou i ze serveru, nepočítá se jako uvařené; hláška má Vrátit) nebo **Jen odložit** (počká nahoře na hlavní obrazovce, minutky běží). Lišta „Právě vaříš“ na hlavní obrazovce má vpravo vlastní křížek na ukončení (od 1.21.0);
  - velký text jednoho kroku a jen suroviny k tomu kroku s množstvím;
  - displej nezhasne (Wake Lock);
  - přejíždění prstem mezi kroky, seznam všech surovin;
  - **minutky** (jediné místo, kde je žlutá): ťuknutí spustí a zastaví, +1 min. Běží i v jiných krocích (ty jsou vidět dole) a i když je aplikace v pozadí: ukládá se čas konce. Na konci pípnutí, vibrace a hláška, i když jsi zrovna jinde v aplikaci.
  - **Minutky na zamčeném telefonu** (nepovinné): pod první spuštěnou minutkou se jednou objeví dotaz „Má minutka zazvonit i se zamčeným telefonem?“ (Zapnout / Teď ne), jde to zapnout i vypnout v Nastavení → Minutky. Pak minutka zazvoní upozorněním i se zamčeným displejem nebo v jiné aplikaci, viz „Minutky na zamčeném telefonu“ níže.
  - Na hlavní obrazovce je tmavý pruh „Právě vaříš“ s živou minutkou.
  - Na konci „Dobrou chuť!“, hodnocení a (se Soustem) odeslání do Sousta. Recept se zapíše do Moje → S poznámkou, část „Uvařené a hodnocené“.
- **Nákupní seznam:**
  - suroviny ze všech receptů se sečtou (stejné jednotky dohromady, jinak na gramy);
  - porce jdou měnit přímo v seznamu;
  - seřazeno podle oddělení obchodu: zelenina, pečivo, maso, ryby, mléčné, mražené, trvanlivé, konzervy, světová kuchyně, pečení, ořechy, koření, oleje, nápoje, ostatní;
  - odškrtávání, vlastní položky („pytle na odpadky“), smazání odškrtnutých, „Vrátit“, sdílení jako text (WhatsApp, zpráva…), odkazem, QR kódem nebo tiskem (viz Funkce), počet položek na ikoně v liště.
- **Moje:** Oblíbené, S poznámkou, Moje recepty. **S poznámkou** (od 2.2.0, nahradila záložku Uvařené): nahoře recepty s poznámkou, nejnovější první, i s textem poznámky (první tři řádky, delší se rozbalí tlačítkem „Celá poznámka“), hvězdičkami a datem vaření; pod nimi „Uvařené a hodnocené“, tedy to, co jsi uvařil(a) nebo ohodnotil(a) a nic k tomu nenapsal(a). Od 1.21.0 jsou oblíbené **podle chodů** (Hlavní jídla, Polévky, Snídaně, Saláty, Přílohy, Svačiny a dipy, Dezerty, Pečení, Nápoje, každý s ikonou a nadpisem). Čipy nahoře s počtem jídel chod ťuknutím skryjí nebo ukážou (skrytý je přeškrtnutý), volba se pamatuje (`favHide`). Když jsou oblíbená jídla jen z jednoho chodu, je to obyčejný seznam. Přepínač „Oblíbené podle chodů“ v Nastavení → Funkce.
- **Úprava receptu z knihovny zůstává na svém místě** (od 1.21.0): uložená úprava (kopie s `from` = id původního receptu) nahradí původní recept všude v seznamech, v hledání i v oblíbených. V oblíbených zůstane jedna položka na stejném místě, i s hvězdičkami a poznámkou (`moveMarks` v `js/core.js`). Původní recept je dál k otevření: tvoje úprava má dole odkaz „Původní recept“ a původní recept nahoře upozornění „Tenhle recept máš upravený po svém“ s odkazem. „Upravit“ u původního receptu otevře tvou úpravu, druhá kopie nevznikne. Smazáním úpravy se do oblíbených vrátí původní recept.
- **Odebraná surovina zmizí i z postupu** (od 1.21.0, `cleanSteps` v `js/editor.js`, přepínač „Odebrat i z postupu“): když v editoru odebereš surovinu, aplikace ji podle kmene slova (takže i „česneku“, „rozpůlenými chilli“) vyškrtne z kroků tam, kde je ve výčtu: „Osmahni cibuli, česnek a chilli.“ → „Osmahni cibuli a česnek.“ Funguje česky i anglicky, bez serveru. Krok, kde je jediná („Nasekej chilli.“), nechá být a orámuje ho, ať ho upravíš sám. Hláška řekne, ze kterých kroků zmizela, a má Vrátit. Slova, která má i jiná surovina v receptu (chilli paprička vs. chilli vločky), se neškrtají.
  - Vlastní editor: suroviny s našeptávačem z tabulky, takže se spočítají kalorie a strava; jde napsat i cokoli jiného.
  - **Suroviny vlastními slovy:** surovinu jde napsat po svém, česky i anglicky, s diakritikou i bez a v jakémkoli tvaru („2 cibule“, „hrášku“, „stroužek česneku“, „onions“, „kuře“, „smetana na šlehání“), a Panev ji sám pozná a započítá do kalorií. Pod políčkem se hned ukáže, za co ji počítá („≈ Hrášek (mražený)“), nebo že ji nezná. Když je množství prázdné a v názvu je číslo („2 cibule“, „200 g špaget“, „1 lžíce oleje“), Panev si ho vezme do množství a jednotky sám, a u surovin počítaných na kusy přepne jednotku na kusy. Našeptávač nabízí nejbližší suroviny. Jak to funguje (`js/match.js`, všechno v telefonu, bez serveru a zdarma): 1. tabulka surovin aplikace Panev podle názvu a hrubého kmene slova (cibule, cibuli, cibulí; hrášek, hrášku; tomatoes); 2. slovník jiných názvů (`ALIAS`: kuře, slehačka, zucchini, špagety, bujón…); 3. když ji Panev nezná, potraviny ze Sousta (`data/sousto-foods.js`, 347 základních potravin zkopírovaných ze sousto.hrot.org příkazem `node tools/sousto-foods.mjs ../sousto`, třeba tvarůžky nebo hummus). Uloží se jen to, co jsi napsal(a), rozpoznání se počítá pokaždé znovu, takže formát receptů, sdílení i staré recepty zůstávají stejné a starší vlastní recepty se začnou počítat samy. Poznaná surovina se započítá do kalorií, porce a podílu ovoce a zeleniny (i do Sousta), ale strava (vegan, bez lepku…) se u receptu s vlastními slovy dál řídí jen tím, co zaškrtneš, protože jde o odhad. V detailu receptu je pod živinami „Poznáno podle názvu: hrách = Žlutý loupaný hrách“ a „Nepočítá se (neznámé): …“. Vlastní položky v nákupním seznamu se podle toho zařadí do správného oddělení.
  - **Poskládat ze surovin** (`#/edit/pick`) a v editoru „Naklikat suroviny“: celá tabulka surovin podle oddělení obchodu s hledáním a volbou „Označit, co mám doma“. Ťukáním se vybere, co do jídla patří, a pak se jen doplní množství a postup.
- **Jednotky:** metrické, britské (lžíce, °C a plynová trouba) a americké (cups, oz, lb, °F, palce u forem). Teploty v postupu se píšou jako `{180}`, velikosti forem jako `{cm24}` a převádí se samy.
- **Pálivé mi chutná** (schované na konci „Na čem mi záleží“, v průvodci není): pálivá jídla jdou v „Nejlíp pro tebe“ dopředu (+2), jídla kuchyní, které pálivé snesou, trochu (+0,6, `heatable` v `js/core.js`), a v detailu je rada, jak přitlačit. Vylučuje se s vynecháním „Pálivé“: novější volba vyhraje.
- **Komunita** (Nastavení): „Posílat moje úpravy“ a „Používat úpravy komunity“, obojí ve výchozím stavu zapnuté, viz níže.
- **Vzhled** (Nastavení): světlý (bílý), tmavý (tmavá paprika) a podle telefonu. Uloží se i do `localStorage` (`panev:look`), aby se správná barva ukázala hned při startu bez probliknutí.
- **Funkce, které jde vypnout** (Nastavení → Funkce, každá má vlastní přepínač a vypnutá z aplikace úplně zmizí; uloženo v `settings.feat`; od 1.17.0 jsou rozdělené do skupin Hledání a recepty, Vaření, Nákup, Vlastní recepty (plán a jeho připomínky jsou od 1.20.0 přímo na hlavní stránce Nastavení), u každé skupiny je vidět, kolik je zapnuto). Všechno běží v prohlížeči, zdarma, bez účtu, data zůstávají v telefonu:
  - **Recepty od lidí** (`js/people.js`, viz [Recepty od lidí](#recepty-od-lidí)): recepty, které napsali nebo hodně upravili jiní uživatelé, s jasným označením, že nejsou oficiální z aplikace Panev; „V pořádku“ / „Nechci ho“; na hlavní obrazovce řada „Od lidí“. Vypnuté se nic nestahuje, neposílá ani neukazuje.
  - **Vybrat, co koupit** (`pickShop` v `js/detail.js`): „Na nákupní seznam“ u receptu nejdřív otevře krátký seznam jeho surovin se zaškrtávátky. Rovnou odškrtnuté je, co máš ve spíži („máš doma“) a co sis odškrtl v seznamu surovin receptu. Odškrtni, co máš nebo nechceš kupovat. U suroviny, kterou vynecháš a ke které Panev zná náhradu, se objeví „Koupit radši: …“: jedním ťuknutím jde na seznam náhrada jako vlastní položka („Obyčejná sůl (místo: černá sůl kala namak)“). Tlačítko ukazuje, kolik toho přidá. Vynechané suroviny si recept na seznamu pamatuje (`skip` u receptu v `shop.rs`), takže se nevrátí ani po změně porcí. Vypnuté přidá „Na nákupní seznam“ všechno rovnou jako dřív.
  - **Fotky jídel** (`libPhoto` v `js/core.js`, data v `data/photos.js`, obrázky v `img/r/`, ve výchozím stavu zapnuté): recepty z knihovny mají fotku hotového jídla, nahoře v receptu velkou (600 × 400) a v seznamech malou místo čísla. Všechny jsou z **Wikimedia Commons** pod volnou licencí (CC0, volné dílo, CC BY, CC BY-SA), žádná není vygenerovaná. Pod velkou fotkou je vždy autor, licence a odkaz na stránku souboru, jak licence chtějí. Vybrané jsou podle článku o daném jídle na Wikipedii (hlavní fotka článku, u jídel, která mají společný článek, další fotka z něj) a ručně prohlédnuté, nehodící se jsou vyřazené. Recept bez dobré fotky má dál číslo z knihovny. Fotky nejsou v offline kopii hned: stáhne se vždy ta, která je zrovna vidět, a pak zůstane v telefonu (vlastní mezipaměť `panev-img` v `sw.js`, kterou nové verze nemažou). Když fotka nejde načíst, zmizí a zůstane číslo. **Víc fotek u jednoho receptu:** `PHOTOS[id]` může být i seznam (`img/r/<id>.webp`, `<id>-2.webp`, `-3`…). Nahoře v receptu je vždy jedna, každý den jiná (`photoTurn`: podle dne a id receptu, takže se střídají, ale během dne se nemění), a do střídání patří i schválené fotky od lidí. Má-li jídlo víc fotek, je v rohu fotky malý štítek s foťákem a počtem; ťuknutím na fotku se otevře galerie „Fotky tohohle jídla“ se všemi fotkami, každá s autorem a licencí (u fotek od lidí „Fotka od člověka“). Když má recept nahoře fotku, velký čtverec s číslem receptu se neukazuje (opakoval by ji) a název má celou šířku. Vypnutím přepínače fotky úplně zmizí. Přepínač „Fotky k vlastním receptům“ je jiná věc, ten je pro tvoje fotky tvých receptů.
  - **Fotky od lidí** (`js/pphotos.js`, Worker `panev-community`, ve výchozím stavu zapnuté): uvařil(a) jsi recept z knihovny? Pod receptem je „Přidat fotku svého jídla“. Telefon fotku zmenší (nejvýš 1000 px) a nakreslí ji znovu jako JPEG, takže z fotoaparátu nejde nic dalšího (místo, čas, typ telefonu). Před odesláním se ukáže, co přesně se pošle, a nic neodejde bez potvrzení. Na server jde jen obrázek, id receptu a náhodné id instalace (aby fotku mohl smazat jen autor). Ostatní u nové fotky vidí „Nová fotka. Sedí k tomuhle receptu?“ s tlačítky **Sedí** a **Nesedí**. Když řeknou aspoň 3 lidé, že sedí, a je jich aspoň dvakrát víc než těch, co říkají opak, fotka je schválená a pod receptem ji vidí každý v řadě fotek (ťuknutím se otevře velká). Když řeknou aspoň 3 lidé, že nesedí, a jsou to aspoň dvě třetiny hlasů, fotka zmizí všem. „Nesedí“ ji na tvém telefonu skryje hned. Jedna osoba má u receptu jednu fotku (nová nahradí starou), nejvýš 5 fotek denně, a svou fotku můžeš kdykoli smazat. Seznam fotek (bez obrázků) se stahuje nejvýš jednou za 3 hodiny, obrázky až při zobrazení. Vypnutím přepínače sekce zmizí a aplikace se na fotky vůbec neptá.
  - **Rychlé kategorie v hledání** (`catsHTML` a `isSweet` v `js/home.js`, ve výchozím stavu zapnuté): když ťukneš do hledání na úvodní stránce, rozbalí se pod ním dva řádky voleb, **Sladké / Slané** a **Snídaně / Oběd / Večeře / Jiné**. Jdou kombinovat i s psaným hledáním, ťuknutím na vybranou volbu se zruší. Sladké jsou dezerty a všechno, co má sladidlo nebo ovoce a nic slaného (maso, ryby, cibule, česnek, slaná zelenina nebo sýr, vývar, omáčky) a cukry dají aspoň 8 % kalorií, takže mrkvový dort je sladký, chleba ani focaccia ne. Oběd jsou polévky a hlavní jídla, večeře hlavní jídla, saláty a polévky do 45 minut, jiné jsou svačiny, přílohy, dezerty, pečení a nápoje. Panel je vidět jen při hledání: ťuknutím kamkoli jinam se schová a nezabírá místo. Co je vybrané, platí dál a zůstane jako jeden malý řádek štítků s křížkem (ťuknutím se volba zruší); dalším ťuknutím do hledání se panel zase otevře.
  - **Odezva** (`js/feel.js`): co ťukneš, se znatelně zamáčkne (tlačítka, štítky, řádky receptů, lišta, přepínače; i krátké ťuknutí je vidět aspoň 120 ms), srdíčko a odškrtnutá surovina krátce poskočí, Android jemně zavibruje (iPhone webovým aplikacím vibrovat nedovolí), nová obrazovka naskočí v krátké vlně zdola, Zpět přijede zleva a **Zpět tě vrátí na stejné místo v seznamu**. Když má telefon zapnuté „omezit pohyb“, zůstane jen ztmavení při stisku, bez pohybu a vibrací. Od 1.17.0 je to základ aplikace a nejde vypnout (přepínač v Nastavení zmizel). Stará hláška se už při otevření okna neukáže (od 2.0.3): schovaná zůstane schovaná, obyčejná zmizí a jen hláška s Vrátit se přesune nad okno (`toastForSheet` v `js/core.js`).
  - **Plán na týden** (`#/plan`, `js/plan.js`, záložka Plán v liště): jídla do dnů (tento, příští i minulý týden), porce u každého jídla, „Celý týden na nákupní seznam“ jedním ťuknutím (i s Vrátit), „Navrhnout jídla na prázdné dny“ (od dneška, hlavní jídla, co ti sedí, ne dvakrát za týden, ne nic uvařeného v posledních 14 dnech, nejvýš dvě jídla z jedné kuchyně), tisk plánu. Na receptu ikona kalendáře a „Do plánu“ v nabídce: vybereš den z příštích sedmi. Uloženo pod `plan` (`{den: [{id, porce}]}`), dny starší než 8 týdnů se zahodí, poškozená data se při čtení pročistí.
  - **Co uvařit z… (hledání podle surovin a kontextu)** (`js/find.js`, v plánu tlačítko „Co uvařit z…“ a hledání u „Přidat“ u každého dne; přepínač „Hledat podle surovin“ pod Plánem na týden). Napíšeš, co máš nebo na co máš chuť, klidně celou větou („zbylo mi kuře a rýže“, „něco sladkého ke kávě“, „rychlá večeře bez masa“), česky nebo anglicky, s diakritikou i bez, v jakémkoli tvaru a i nedopsané („mouční“). Nad výsledky je řádek „Hledám: …“ s tím, čemu Panev rozuměl.
    - **Suroviny** v každém tvaru a i lidově: „jablka“, „jablek“, „jablečný“, „jabka“; „zemáky“, „erteple“; „kuřecí“, „kuřátko“; „čokoška“, „kafe“, „hříbky“, „karfiol“, „paradajky“, „vajíčka“, „mleté“… Přídavná jména se převedou na surovinu („jahodový“ → jahody, „mrkvový“ → mrkev). Dvě slova, která tvoří jednu surovinu („kokosové mléko“, „červená čočka“, „mleté maso“), se berou spolu.
    - **Skupiny surovin**: houby, ryba, mořské plody, maso, drůbež, kuřecí, vepřové, hovězí, zelenina, ovoce, luštěniny, sýr, těstoviny, ořechy, bylinky, bobule, citrusy, smetana, obiloviny.
    - **Druh jídla**: moučník, dezert, zákusek, sladkosti, polévka, vývar, salát, snídaně, oběd, večeře, hlavní jídlo, příloha, svačina, chuťovky, pomazánka, pití, koktejl, smoothie…
    - **Konkrétní jídla podle názvu**: dort, koláč, buchty, sušenky a cukroví, palačinky a lívance, kaše, knedlíky a taštičky, pizza a placky, sendvič a burger, tacos, rizoto a rýže, kari, guláš a dušené, omáčka (svíčková, koprovka, rajská), zapékané (lasagne, musaka, žemlovka), řízek, pečeně, karbanátky, chleba a pečivo, dip, z woku, nudlová polévka, miska (bowl), z vajec, krémové, zmrzlina, pěna a krém. Jídla, která to mají v názvu, jdou první („svíčková“ → Svíčková na smetaně).
    - **Kuchyně**: česká (i „domácí“, „od babičky“), italská, francouzská, mexická, indická, thajská, japonská, čínská, korejská, vietnamská, řecká, španělská, maďarská, britská, americká, blízkovýchodní (turecká, arabská, marocká…), a souhrnně asijská, středomořská, ze světa.
    - **Přání**: vegan, bez masa, pescetariánské, rychlé, snadné, náročné, lehké, zdravé, sytné, hodně bílkovin, hodně vlákniny, málo sacharidů, keto, paleo, levné, pro děti, v jednom hrnci, bez vaření, na víc dní (do krabičky), na slavnost (Vánoce, návštěva, narozeniny, rande), klasika, pálivé, nepálivé, sladké, slané, zahřeje (na zimu), osvěží (na léto), sezónní, s alkoholem a bez.
    - **Způsob přípravy**: v troubě, na grilu, smažené, dušené, vařené nebo v páře, na pánvi, v mikrovlnce.
    - **Čísla**: „do 20 minut“, „za dvacet minut“, „do čtvrt hodiny“, „za půl hodiny“, „za hodinu“, „do dvou hodin“, „pod 500 kcal“, „méně než 300 kcal“, „aspoň 30 g bílkovin“, „víc než 40 g bílkovin“, „pro 4 lidi“ (nevadí).
    - **Situace**: po tréninku, na hubnutí, na kocovinu, když jsem nemocný / na nachlazení, na piknik / na výlet / do vlaku, k filmu, nedělní oběd, romantická večeře / rande, málo práce / pro lenochy, hodně zeleniny, málo tuku, málo soli, málo cukru, do školy / do krabičky, bezlepkové, bezlaktózové.
    - **Osobní**: „něco nového“ (co jsi ještě nevařil), „oblíbené“ (jen z oblíbených), „co mám doma“ (jen ze surovin ve spíži, koření a sůl se nepočítají).
    - **Řazení**: „nejrychlejší“, „nejlehčí“, „nejvíc bílkovin“, „nejsytnější“, „nejlevnější“, „nejjednodušší“ seřadí výsledky podle toho.
    - **Překlepy**: slovo, které Panev nezná, porovná se slovníkem a s jedním překlepem (u dlouhých slov se dvěma) se opraví: „brokolyce“, „polefka“, „moucnyk“, „vegeteriánské“, „italksé“. Slovo z názvu receptu („carbonara“) se neopravuje.
    - **Slovník jiných názvů a anglických slov**: „eggplant“ = lilek, „garbanzo“ = cizrna, „cukina“ = cuketa, „hamburgery“, „smažák“, „limča“, „nuggets“, „pork chops“, „mleté maso“ / „ground beef“, „sladké brambory“, „hot chocolate“, „spring rolls“, „chipsy“, „chimney cake“ / „trdelník“, „tokbokki“, „katsu don“; „hot“, „ostré“ i „pikantní“ znamená pálivé; zdrobněliny a nářečí („kuřátko“, „polívka“, „zemáky“, „erteple“, „vajca“, „karfiol“) a anglické překlepy („chiken“, „brocoli“, „soop“, „pankakes“, „vegeterian“). Vycpávková slova („mnam“, „dobrota“, „tasty“) se přeskočí.
    - **Celý název jídla** („vepřo knedlo zelo“, „kuře na paprice“, „smažený sýr“) dá to jídlo na první místo, i když název zní jako druh jídla nebo přání („bramborový salát“ je příloha, „keto pizza“, „smoothie bowl“ je snídaně). Stačí i všechna slova názvu v jiném pořadí nebo bez předložek („shepherd pie“, „buchtičky šodó“), jedno neobvyklé slovo z názvu („tartiflette“) a s překlepem v názvu („gzapacho“, „kuajda“, „vepor knedlo“, „shephred pie“), protože slova z názvů receptů jsou ve slovníku pro opravu překlepů taky.
    - **„bez …“** (i „nechci“, „nejím“, „nemám rád“, „alergie na“, „kromě“, „žádné“, „no“, „without“, a víc najednou: „bez lepku, laktózy a vajec“, „nechci houby ani cibuli“, „no nuts or eggs“; „bez ryb, vejce“ ale vejce chce): bez masa, lepku, laktózy (mléka), vajec, ořechů, hub, ryb, alkoholu, koriandru, pálivého, sóji, sezamu, cukru, vepřového, trouby, vaření, a bez jakékoli suroviny („bez smetany“, „bez cibule“). Nepovinná surovina, kterou jde vynechat, nevadí.
    - **Spojení**: „k pivu“ (chuťovky), „ke kávě“ (sladké), „k masu“ (příloha), „na chleba“ (pomazánky), „k snídani“, „k obědu“, „k večeři“ (u oběda a večeře jdou napřed hlavní jídla, pak polévky a saláty).
    - **Kontext**: „koláč“ sám je sladký, „koláč se špenátem“ je slaný (spanakopita); „upéct“ samo je pečení moučníků, „upéct kuře“ je kuře v troubě; „sladká snídaně“ je snídaně, která je sladká; „dort“ nedá focaccii ani chleba; „vegan dort“ je veganský a sladký.
    - **Řazení**: kolik zadaných surovin jídlo má, jestli je surovina hlavní (podíl na váze) nebo jen na ozdobu, jestli je slovo v názvu, trochu i sezóna, a pak to, co ti sedí (oblíbená, tvoje strava a cíle). Když nic nemá všechno najednou, ukáže jídla aspoň s něčím a řekne to; když nic nenajde, řekne to taky. U každého jídla je vidět, kterou ze surovin obsahuje. Respektuje stravu a vynechávky z Nastavení. Hledá v telefonu, offline, nejpomalejší dotaz trvá desítky milisekund.
  - **Výživa u každého jídla** (Nastavení → Funkce, **ve výchozím stavu vypnutá**): pod každým jídlem ve všech seznamech (hlavní obrazovka, výsledky hledání, Moje, plán i hledání v plánu) bílkoviny, sacharidy, tuky, cukry, vláknina a sůl na porci, nejen kalorie, a v detailu receptu rámeček s výživou (kalorie, bílkoviny, sacharidy, tuky, vláknina, cukry, sůl, velikost porce). Vypnutá ukazuje detail jen kalorie na porci v řádku s časem a obtížností (od 1.16.1; dřív byl rámeček vidět vždycky). Čísla jsou spočítaná ze surovin.
  - **Večeře na čas** (`js/dinner.js`): v nabídce receptu a u každého dne v plánu („Na čas“). Zadáš, kdy chceš jíst, a uvidíš časovou osu: kdy začít s každým jídlem a každým krokem (kroky s minutkou mají svůj čas, zbytek času receptu se rozdělí mezi ostatní kroky, všechno skončí najednou). Když už to nestihneš, řekne nejdřívější čas. „Připomeň mi to“ uloží připomínky (start každého jídla a kroky s minutkou), které zazvoní a ukážou hlášku, když je Panev otevřený.
  - **Číst kroky nahlas** (`js/voice.js`): v režimu vaření tlačítko s reproduktorem. Čte hlas telefonu (Web Speech API, funguje offline, když je hlas nainstalovaný), jednotky čte slovy („180 stupňů“, „půl“). Pod tím „Číst každý krok sám“ (vypnuté) a **Hlasové ovládání** (vypnuté): tlačítko s mikrofonem, povely „další“, „zpět“, „znovu“, „minutka“, „suroviny“ (anglicky „next“, „back“, „repeat“, „timer“, „ingredients“), bez ohledu na diakritiku; ostatní se ignoruje. Poslouchá prohlížeč; Chrome posílá zvuk k rozpoznání Googlu, pokud telefon neumí rozpoznávat offline (Panev o to žádá přes `processLocally`), proto je to ve výchozím stavu vypnuté a v Nastavení to tak stojí. Odchodem z vaření se poslouchání i čtení zastaví.
  - **Vložit recept jako text** (`js/paste.js`, v Moje → Moje recepty): vložíš recept z webu, zprávy nebo poznámek (nebo „Vložit ze schránky“) a Panev najde název, porce, čas, suroviny s množstvím a postup, a otevře ho v editoru ke kontrole. Rozumí nadpisům (Suroviny/Ingredients, Postup/Method/Instructions…), odrážkám, číslovaným i nečíslovaným krokům, zlomkům (½, 1/2, 1 1/2), rozsahům (2–3), jednotkám česky i anglicky (g, kg, dkg, ml, dl, l, lžíce, lžička, špetka, ks, stroužek, plechovka, cup, oz, lb, tbsp, tsp…), „podle chuti“, „na ozdobu“ (nepovinné) i množství na konci řádku („Mouka – 200 g“). Minuty v kroku se stanou minutkou. Čte se jen v telefonu.
  - **Jiná velikost formy** (`js/pan.js`): u dortů a pečení, kde postup jmenuje formu (`{cm24}` kulatá, `{cm30} × {cm20}` hranatá), je pod porcemi výběr formy (kulaté 18–28 cm, čtverce 20 a 23 cm, 30 × 20, 33 × 23, plech 40 × 30). Všechna množství se přepočítají poměrem ploch, postup ukáže novou velikost (u stejného tvaru), poznámka řekne, kolikrát víc a že se doba pečení může lišit. Platí i pro vaření, nákupní seznam a tisk.
  - **Poslat seznam odkazem nebo QR**: u nákupního seznamu volba Text, Odkaz, QR kód a Tisk. Odkaz `https://panev.hrot.org/#/list/<g.|j.>…` nese jen to, co je ještě potřeba koupit (název a množství, max. 150 řádků), zabalené stejně jako sdílený recept, za `#`, takže se nic neposílá na server. Druhý telefon seznam nejdřív ukáže a „Přidat do mého seznamu“ ho přidá jako vlastní položky. Poškozený nebo podvržený odkaz se ořízne a ukáže jako text.
  - **Fotky k vlastním receptům** (`js/photo.js`): v editoru „Přidat fotku“ (fotoaparát nebo galerie). Fotka se v telefonu zmenší na JPEG o delší straně 1080 px a čtvercový náhled 160 px a uloží pod `ph:<id receptu>`. Ukáže se na receptu, v seznamech a při tisku, je i v záloze; smazáním receptu zmizí (Vrátit ji vrátí). Do atributu `src` se pustí jen skutečný base64 obrázek.
  - **Sezóna** (`js/season.js`): na hlavní obrazovce řada „Teď v sezóně“ s jídly z toho, co v Česku daný měsíc roste (a zimní citrusy, kapr v prosinci), s výčtem surovin.
  - **Tisk a PDF**: recept (i s fotkou a zvolenou formou), nákupní seznam (s políčky k odškrtnutí, podle oddělení) a plán na týden na čisté stránce s logem. Vypnutím zmizí i „Tisk / PDF“ ve sdílení receptu.
- **Písmo** (Nastavení → Vzhled): Panev (Fraunces) nebo písmo telefonu. Uloží se i do `localStorage` (`panev:font`), aby platilo hned při startu.
- **Na počítači** se ukáže úvodní stránka: co Panev je, 6 funkcí a velký QR kód s logem „otevři si to v telefonu“. Jde to přeskočit („Přesto použít na počítači“) a aplikace se pak ukáže v úzkém sloupci.
- **Návod „Přidat na plochu“** s výběrem telefonu a prohlížeče (iPhone: Safari, Brave, Firefox, Chrome; Android: Brave, Firefox, Chrome, Samsung Internet), předvybere se ten, ve kterém je stránka otevřená. Animovaný telefon ukáže každé ťuknutí tak, jak to v prohlížeči skutečně vypadá (ověřeno v prosinci 2026): Safari v iOS 26 ve výchozím kompaktním vzhledu (⋯ vedle adresy dole → Sdílet → Přidat na plochu → „Otevřít jako webovou aplikaci“ → Přidat), Chrome a Firefox na iPhonu (Sdílet v adresním řádku), Brave na Androidu (⋮ vpravo v dolní liště → Nainstalovat aplikaci), Firefox na Androidu (⋮ → Více → Přidat na plochu), Chrome (⋮ nahoře → Nainstalovat aplikaci) a Samsung Internet (☰ vpravo dole → Přidat stránku do → Domovská obrazovka). Řádky nabídek, jejichž přesné pořadí se mezi verzemi mění, jsou jen šedé proužky: popsaný je vždycky jen ten, na který se ťuká. Na kroky se dá ťuknout a telefon ukáže ten krok (i při vypnutých animacích). Brave na iPhonu na plochu přidávat neumí, proto návod pošle do Safari. Kód je v `js/guide.js`, stejný soubor jako v Soustu. Na Androidu i tlačítko Instalovat, když ho prohlížeč nabídne.
- **Úvodní animace** (jen v telefonu, asi 2,75 s, jednou za spuštění): na Litině se jedním tahem nakreslí pánev, tedy „p“ (nejdřív okraj, pak rukojeť; kreslí ji maska z čáry se `stroke-dashoffset`), vedle se dopíše krémové „anev“ (písmena postupně vyjedou a odkryje je šikmá maska jako tah pera). Nad pánví se objeví vajíčko, praskne, půlky skořápky odletí do stran a obsah spadne do pánve, rozplácne se, zhoupne a začne se potichu smažit (bílek dostane zlatý okraj, kolem občas prskne bublinka oleje, odletí pár kapek a rozejde se tenká vlna). Nakonec pánev cukne jako při podhazování a volské oko v ní poskočí. Pak se objeví slogan kurzívou (česky nebo anglicky podle uloženého jazyka, `panev:lang` v `localStorage`). Lišta prohlížeče je během animace Litina. Čas se počítá až od chvíle, kdy je animace opravdu vidět (`window.__spT0`). Při omezení animací se jen krátce ukáže hotové logo, na počítači se neukazuje.
- **Offline a aktualizace:** service worker drží všechny soubory (cache-first a na pozadí stáhne novou verzi). Nová verze se zapne sama přes `controllerchange`, ale jen když to nikoho neruší (ne při vaření, ne v editoru, ne s otevřeným oknem), jinak při odchodu aplikace do pozadí.
- **Data** (Nastavení):
  - stažení zálohy (JSON);
  - poslání do jiného telefonu (sdílení souboru, kde to nejde, stáhne se);
  - obnovení ze zálohy (kontroluje tvar dat i jednotlivé položky uvnitř, takže ani poškozená nebo ručně upravená záloha nic nerozbije; nákupní seznam a „Uvařené“ si při čtení nechají jen platné položky);
  - smazání všeho (dvě ťuknutí).

## Knihovna receptů

827 receptů v `data/*.js`, všechny česky i anglicky. Jsou to **vlastní texty** k oblíbeným a nejlépe hodnoceným klasikám (inspirace: žebříčky nejoblíbenějších a nejlépe hodnocených receptů Allrecipes, Food52, Food.com, Taste of Home, BBC Good Food, Serious Eats, české žebříčky nejhledanějších jídel, TasteAtlas). Recepty jsou kuchařsky zkontrolované: typické suroviny a postupy originálu (kala namak v tofu scramble, pecorino v cacio e pepe, tamarind v pad thai, doubanjiang a sečuánský pepř v mapo tofu, kroupy v kubě, citronová tráva v tom kha, šafrán v paelle, čaj a kardamom v chai, kombu dashi v miso polévce, marsala v kuřeti na marsale, mušle vongole ve špagetách, zelená papája v som tam, cizrnová mouka v bhaji, třešně s peckami v clafoutis). Žádný text ani hodnocení nejsou převzaté. Hvězdičky si dává jen uživatel sám.

| soubor | co v něm je |
|---|---|
| `1-breakfast.js` | snídaně (kaše, lívance, shakshuka, overnight oats, vaječné muffiny…) |
| `2-soups.js` | polévky (česnečka, kulajda, vývar, gulášovka, tom kha, ramen, gazpacho…) |
| `3-czech.js` | česká klasika (svíčková, guláš, vepřo knedlo zelo, řízek, bramboráky, ovocné knedlíky…) |
| `4-italian.js` | Itálie (carbonara, ragù, lasagne, rizoto, pizza, tiramisu…) |
| `5-asian.js` | Asie (butter chicken, dal, pad thai, kari, kung pao, bibimbap, poke…) |
| `6-world.js` | Mexiko, Středomoří, Blízký východ, USA, Británie, Francie, Španělsko |
| `7-salads-sides.js` | saláty a přílohy, i čistě ovocné |
| `8-fish-special.js` | ryby a jídla pro carnivore, keto a paleo |
| `9-desserts.js` | dezerty a pečení (bábovka, perník, brownies, cheesecake, koláče…) |
| `10-snacks-drinks.js` | svačiny a nápoje |
| `11-more-breakfast-soups.js` | další snídaně a polévky (zelená shakshuka, turecká vejce, tamagoyaki, congee, frankfurtská, dršťková z hlívy, boršč, harira, phở…) |
| `12-more-czech-italian.js` | další česká a italská klasika (rajská, pečená kachna, bryndzové halušky, smažený kapr, šunkofleky, saltimbocca, ribollita, rizoto milanese…) |
| `13-more-asian.js` | další Asie (dan dan, katsu curry, oyakodon, japchae, larb, bánh mì, biryani, rajma, okonomiyaki…) |
| `14-more-world-veg.js` | svět a víc pro vegany, keto, carnivore a fruitariány (musaka, spanakopita, tajine, enchiladas, jambalaya, fazolový burger, muhammara…) |
| `15-more-sweet-sides-drinks.js` | další dezerty, pečení, přílohy a nápoje (buchty, žemlovka, focaccia, chléb bez hnětení, pavlova, svařák…) |
| `16-breakfast-soups-3.js` | další snídaně a polévky (vejce Benedikt, vafle, menemen, chilaquiles, císařský trhanec, tom yum, avgolemono, caldo verde, kmínová, halászlé…) |
| `17-mains-3.js` | další hlavní jídla (parmigiana, Stroganov, rogan josh, korma, pad see ew, gyudon, adobo, rendang, coq au vin, pastitsio, čevapčiči, holubky, moravský vrabec, bún chả, lomo saltado…) |
| `18-sides-salads-snacks-3.js` | další přílohy, saláty a svačiny (houskový a bramborový knedlík, naan, polenta, waldorf, cobb, ceviche, vlašský a šopský salát, chlebíčky, utopenci, nakládaný hermelín, arancini, gyozy…) |
| `19-sweet-drinks-3.js` | další dezerty, pečení a nápoje (churros, flan, fondant, banoffee, pastel de nata, baklava, apple pie, koblihy, vánočka, linecké, perníčky, frgál, míša řezy, horchata, frappé, grog…) |
| `20-breakfast-soups-4.js` | další snídaně a polévky (migas, kedgeree, ful medames, domácí granola, batátový hash, laksa, italská svatební, egg drop, zuppa toscana, salmorejo, polévka z černých fazolí, kapustnica) |
| `21-mains-4.js` | další hlavní jídla (pečené koleno, BBQ žebra, kuře na marsale, kuře generála Tsa, jerk kuře, arroz con pollo, feijoada, carnitas, spaghetti alle vongole, pasta e ceci, ossobuco, kuře po kyjevsku, beef Wellington, hainanské kuře, piri-piri, švédské kuličky, cannelloni, ruské pirohy) |
| `22-sides-salads-snacks-4.js` | další přílohy, svačiny a saláty (yorkshirský pudink, frijoles refritos, turecký pilaf, dušený špenát, bramborové krokety, šťouchané brambory, kachumber, onion bhaji, pajeon, empanadas, sausage rolls, dip se špenátem a artyčoky, som tam, salade lyonnaise, taco salát, fenykl s pomerančem) |
| `23-sweet-drinks-4.js` | další dezerty, pečení a nápoje (lemon posset, clafoutis, profiteroly, tvarohové knedlíky, crêpes Suzette, lanýže, Sachrův dort, medovník, kokosky, bagely, preclíky, madlenky, citronové řezy, agua de jamaica, thajský ledový čaj, marocký mátový čaj, eggnog) |
| `24-classics-5.js` | klasiky z méně zastoupených kuchyní a česká domácí kuchyně (rakott krumpli, túrós csusza, gyeran-jjim, yangnyeom chicken, cà ri gà, gà kho gừng, rajčata s vejci, cibulové placky, sečuánské fazolky, karaage, nikujaga, nasu dengaku, huevos rotos, lentejas, gigantes plaki, amatriciana, tarte tatin, matar paneer, imam bayıldı, mercimek köftesi, welsh rarebit, buchtičky se šodó, kynuté knedlíky, švestkový koláč, hrachová kaše…) |
| `25-soups-breakfast-6.js` | další polévky a snídaně (canh chua, bún bò Huế, sundubu jjigae, rasam, pozole verde, jota, cock-a-leekie, vánoční zelňačka, japonská snídaně, youtiao, tvarohové lívance, bougatsa, pan con tomate, khao tom…) |
| `26-mains-6.js` | další hlavní jídla (csirkepaprikás, pörkölt, töltött káposzta, dakgalbi, jeyuk bokkeum, thịt kho, bò lúc lắc, gai yang, fabada, stifado, kleftiko, hong shao rou, kachní prsa s pomerančem, moules-frites, irish stew…) |
| `27-salads-sides-snacks-6.js` | další saláty, přílohy a svačiny (dakos, yam woon sen, vinegret, izraelský salát, kroupové rizoto, bratkartoffeln, domácí kimchi, tiropitakia, pimientos asados, chả giò, gimbap, htipiti, pogácsa…) |
| `28-sweet-drinks-6.js` | další dezerty, pečení a nápoje (meruňkové knedlíky, arroz con leche, crema catalana, galaktoboureko, dorayaki, kheer, pecan pie, kremrole, pão de queijo, crostata, basbousa, hotteok, champurrado, sujeonggwa, nimbu pani…) |
| `29-mains-7.js` | další hlavní jídla (vepřová panenka s houbami, hovězí závitky, fettuccine Alfredo, pasta al forno, carne asada, chiles rellenos, mole, vindaloo, dal makhani, sloppy joes, Philly cheesesteak, gumbo, tartiflette, lahmacun, maqluba, adana kebab…) |
| `30-asia-7.js` | Japonsko, Čína, Thajsko, Vietnam a Korea (katsudon, tonjiru, hiyashi chuka, agedashi tofu, kare raisu, jiaozi, char siu, lví hlavy, pet yang, pad woon sen, tod man pla, cơm tấm, bún thịt nướng, cá kho tộ, galbi jjim, tteokbokki, samgyetang…) |
| `31-salads-snacks-drinks-7.js` | saláty, svačiny a nápoje (kadeřávek s jablkem, meloun s fetou, quinoa s mangem, fenykl s ředkvičkami, švábský bramborový salát, pečená cizrna, sýrové tyčinky, kale chips, labneh, kiwi smoothie, jablečný punč, ledová matcha, sahlab…) |
| `32-sweet-7.js` | česká cukrárna a cukroví (rakvičky, laskonky, větrník, makový a tvarohový koláč, rumové kuličky, ořechové rohlíčky, švestkové knedlíky) a svět (semifreddo, Salcburské noky, mug cake, čokoládový salám, shrikhand, muhallebi, buñuelos) |
| `33-mains-sides-8.js` | hlavní jídla a přílohy z méně používaných surovin (pórkový koláč, hlíva na česneku, celerový řízek, pečený kapr, pečené gnocchi, polenta s houbovým ragú, paneer tikka, tažín, gnudi, šiš tavuk, pečené kuře s citronem, gratin s pórkem, celerové pyré, nakládaná cibule…) |
| `34-hungary-2.js` | Maďarsko (Jókai bableves, hortobágyi palacsinta, rakott káposzta, főzelék, kürtőskalács, somlói galuska, meggyleves) |
| `35-fish-meat-9.js` | Ryby, jehněčí, krůta, kachna (treska v pivním těstíčku, losos s miso, krevety saganaki, paella de mariscos, jehněčí kari, kachna hoisin s palačinkami) |
| `36-vegan-sides-9.js` | Vegan a přílohy (chilli s batáty, kung pao tofu, phở chay, espinacas con garbanzos, khao niao, horenso gomaae, kinpira, pipirrana) |
| `37-world-sweet-9.js` | Sladké ze světa (loukoumades, portokalopita, japonský cheesecake, mitarashi dango, conchas, kunafa, maamoul, torrijas, tarta de Santiago, Dobos, flódni) |
| `38-breakfast-snacks-9.js` | Snídaně a svačiny (poha, upma, jok, khai jeow, cōng yóu bǐng, baozi, bánh xèo, moo ping, kluay tod) |
| `39-soups-korea-drinks-10.js` | Korea a polévky (miyeok-guk, kongnamul-guk, kalguksu, hobak-jeon, wonton, sopa de lima, rosół, okroška), saláty (kısır, çoban salatası, sunomono), nápoje (ledové matcha latte, zázvorový čaj) |

Pokrytí stravy (počítá se samo ze surovin): všechno 827, pescetarián 549, vegetarián 491, vegan 158, low-carb 208, keto 59, paleo 77, carnivore 13, fruitarián 17.

Podle druhu: snídaně 67, polévky 75, hlavní jídla 310, přílohy 78, svačiny 65, saláty 53, dezerty 66, pečení 68, nápoje 45. Podle kuchyně: česká 138, mezinárodní 123, italská 74, americká 59, Blízký východ 46, mexická 42, francouzská 38, indická 36, britská 35, řecká 34, thajská 33, španělská 32, japonská 32, čínská 31, korejská 29, vietnamská 24, maďarská 21.


Pořadí v souborech určuje číslo receptu v kuchařce („No. 001“ na dlaždici). Nové recepty proto patří na konec posledního souboru nebo do nového, ať se čísla nemění.

### Formát receptu

```js
{ id: "cesnecka",                       // adresa #/r/cesnecka, jen a-z 0-9 -
  n: ["Česnečka…", "Czech garlic soup…"], // název česky, anglicky
  s: 4, t: 30, d: 1,                     // porce, celkový čas v minutách, náročnost 1–3
  m: "soup",                             // breakfast soup main salad side snack dessert baking drink
  c: "cz",                               // kuchyně: cz it fr es gr me in th cn jp kr vn mx us uk hu int
  k: "classic budget onepot",            // classic budget mealprep onepot kids nocook festive oven
  i: ["potato 400", "garlic 6", "water 1200ml", "salt tt", "parsley 5?", "oil 300ml~"],
  st: [["česky", "anglicky", 15, "0 3 4"], …], // krok: text, minutka (0 = žádná), čísla surovin k tomu kroku
  x: ["tip česky", "tip anglicky"] }     // nepovinné
```

- **Suroviny:** `id množstvíJednotka`, kde id je z `js/foods.js`. Jednotky jsou `g`, `ml`, `pc` (kusy), `tbsp`, `tsp` a `pinch`; `tt` znamená podle chuti. Bez jednotky platí výchozí jednotka suroviny (`egg 2` = 2 kusy, ale `potato 2` = 2 g, takže `potato 2pc`). `?` znamená nepovinné (nepočítá se do kalorií ani stravy), `~` olej na smažení (nakupuje se celý, do kalorií se počítá jen 15 %).
- Voda se do váhy porce počítá jen u polévek a nápojů. Vodu na vaření rýže a těstovin nepsat: jejich nabobtnání (`cooked ×weight`) je v tabulce.
- Teploty v textu `{180}` (°C), velikosti forem `{cm24}`.
- Štítky „rychlé“ (do 30 min), „bez lepku“, „bez mléka“, „hodně bílkovin“ a „lehké“ i všechny stravy se dopočítají samy (`prep` v `js/recipes.js`):
  - low-carb: do 25 g čistých sacharidů a do 12 g cukru na porci;
  - keto: do 10 g čistých sacharidů a bez obilí a cukru;
  - carnivore: jen maso, ryby, vejce, mléčné, sůl a voda;
  - fruitarián: jen ovoce, plodová zelenina, ořechy, semínka, olivový a kokosový olej;
  - navíc rozhodují alergeny (`DIET_NOFLAGS` v `js/foods.js`): vaječné nudle, majonéza nebo máslové sušenky nejsou veganské, kari pasta s krevetami není vegetariánská.

Kontrola knihovny: `node tools/check-recipes.mjs` (s `-v` vypíše kalorie, váhu porce a stravy každého receptu). Hlídá:
- známé suroviny a čísla surovin v krocích;
- že se každá surovina v nějakém kroku použije;
- oba jazyky;
- rozumné kalorie a porce;
- překlepy typu „mozzarella 1“ (= 1 g);
- že v tipech nejsou značky `{180}` (v tipech se nepřevádějí, teplota se píše rovnou: „100 °C“).

### Tabulka surovin

`js/foods.js`: 301 surovin, hodnoty na 100 g z veřejných tabulek složení (zaokrouhlené). Na řádek: id, česky, anglicky, kcal, bílkoviny, sacharidy, tuky, vláknina, cukry, sůl, oddělení obchodu, druh (podle něj se pozná strava), alergeny a vlastnosti (G lepek, M mléko, E vejce, N ořechy, P arašídy, S sója, Z sezam, F ryby, C korýši, H houby, K koriandr, X pálivé, A alkohol), jednotka, gramy na kus, gramy na lžíci, nabobtnání vařením, jestli se v US ukazuje v cups, slova pro kusy („stroužek, stroužky, stroužků, stroužku; clove, cloves“, čtvrtý český tvar je pro zlomky: „½ stroužku“). Kalorie receptu jsou proto vždy odhad, což aplikace u čísel i říká.

## Sdílení receptu

Okno **Sdílet recept** nejdřív nabídne **verzi**, pokud jich je víc:

- **Původní**: recept z knihovny tak, jak je napsaný;
- **Komunitní**: když ho komunita upravila (viz „Komunitní úpravy receptů“);
- **Moje úprava**: každá tvoje kopie „Upravit po svém“ (víc kopií se očísluje).

Vlastní recept napsaný od nuly má jen sám sebe. Sdílí se v počtu porcí, který máš zrovna nastavený. Formáty:

| Formát | Co z toho je | Jak se pošle |
|---|---|---|
| Odkaz | Recept z knihovny beze změn: krátký `https://panev.hrot.org/#/r/<id>`. Cokoli upraveného: celý recept v odkazu `#/import/<kód>`. | systémové sdílení, nebo zkopírování |
| Text | Název, porce, čas, kalorie, suroviny, postup, tip | systémové sdílení (zpráva, e-mail), nebo zkopírování |
| Markdown | Totéž s nadpisy a odrážkami, do Obsidianu, Notionu, Bearu | soubor `.md`, nebo zkopírování |
| Obrázek | PNG kartička 1080 px široká jako stránka z kuchařky (Mouka, Litina, Paprika, logo dole), vysoká podle receptu | sdílení souboru, kde to nejde, stáhne se |
| PDF nebo tisk | Jen recept, suroviny ve dvou sloupcích, logo dole | okno tisku, v něm Uložit jako PDF |
| Soubor Panev | `<název>.panev.json`, `{"panev":1,"recipe":{…}}` ve formátu vlastního receptu, s oběma jazyky | sdílení souboru, nebo stažení |

**Kód v odkazu `#/import/`** je JSON receptu ve stejném tvaru jako vlastní recept (`n`, `s`, `t`, `d`, `m`, `c`, `diet`, `i`, `st`, případně `x` a `from`), zkomprimovaný gzipem a zakódovaný base64url s předponou `g.` (bez komprese `j.`). Jako u Sousta je všechno za `#`, takže se to na žádný server nepošle. Na druhém telefonu se recept ukáže jako náhled („Někdo ti poslal recept“) s tlačítkem **Uložit do mých receptů**. Kdo Panev ještě nemá, projde nejdřív úvodním nastavením a hned potom se mu recept ukáže (cíl si Panev pamatuje v `sessionStorage`). Soubor Panev se otevře v Moje recepty → Vlastní → **Otevřít soubor s receptem**. Přijatý recept se vždycky pročistí: neznámé suroviny se změní na text, délky a počty se ořežou, `from` se nechá jen u existujícího receptu z knihovny. Kód je v `js/share.js`.

## Propojení se Soustem (nepovinné)

[Sousto](https://sousto.hrot.org) je aplikace na počítání kalorií od stejného autora. Panev ho **nepotřebuje** a ve výchozím stavu o něm v aplikaci nic není. V Nastavení → Sousto jde zapnout tlačítko **Do Sousta**. Pak je v detailu receptu a na konci vaření. Otevře Sousto s hodnotami **na jednu porci**, Sousto se zeptá, kolik jsi snědl(a), a zapíše to. Jsou to dvě samostatné aplikace na různých adresách, takže nesdílí úložiště. Propojení je jednosměrné, jen odkazem.

### Formát odkazu `#recipe=`

```
https://sousto.hrot.org/#recipe=j.<base64url(JSON)>
https://sousto.hrot.org/#recipe=g.<base64url(gzip(JSON))>
```

- `j.` je JSON v UTF-8, `g.` je totéž zabalené gzipem (`CompressionStream("gzip")`). Panev pošle tu kratší variantu. base64url = base64 s `-` a `_` místo `+` a `/`, bez `=` na konci.
- Část za `#` se na server neposílá, data jsou jen v telefonu.
- JSON (všechny hodnoty na **1 porci**, chybějící klíče se vynechají):

```json
{"app":"panev","v":1,"name":"Shakshuka","lang":"cs","portion_g":509,
 "kcal":476,"protein":21.5,"carbs":39.4,"fat":25.7,"fiber":7.3,"sugar":13.1,"salt":2,"fvp":0.7,"fruit":0,"veg":0.7}
```

| klíč | význam |
|---|---|
| `app`, `v` | vždy `"panev"` a verze formátu `1` |
| `name` | název receptu v jazyce aplikace |
| `lang` | `cs` nebo `en` |
| `portion_g` | odhadovaná váha porce v gramech (uvařené) |
| `kcal`, `protein`, `carbs`, `fat`, `fiber`, `sugar`, `salt` | na porci, gramy (kcal) |
| `fvp` | podíl ovoce a zeleniny v porci 0–1 (pro tečky v Soustu) |
| `fruit`, `veg` | totéž zvlášť pro ovoce a pro zeleninu (0–1) |

Kód je `soustoPayload` a `soustoLink` v `js/detail.js`.

**Jak to funguje mezi webovými aplikacemi.** Panev a Sousto jsou dvě různé adresy, takže každá má vlastní úložiště a nic si nevidí. Přenáší se jen odkaz. Co se stane po klepnutí, záleží na telefonu:

- **Android:** nainstalovaná webová aplikace si „chytá“ odkazy na svou adresu, takže odkaz z aplikace Panev otevře rovnou Sousto z plochy. I kdyby se otevřel v kartě prohlížeče, má Sousto na Androidu v prohlížeči i v aplikaci stejná data. Proto tlačítko „Do Sousta“ na Androidu nic neukazuje ani nekopíruje: jedno klepnutí a je to v Soustu.
- **iPhone, Panev v Safari:** odkaz otevře Sousto v Safari. Aplikace na ploše má ale svoje vlastní úložiště, oddělené od Safari, takže tam Sousto začne od nuly.
- **iPhone, Panev z plochy:** iOS neumí otevřít jinou aplikaci z plochy odkazem. Odkaz by se otevřel v dočasném okně prohlížeče uvnitř aplikace Panev, kde Sousto začíná od úvodního nastavení. Proto tam Panev odkaz neotvírá. Tlačítko **Zkopírovat pro Sousto** ho jen zkopíruje. V Soustu (od verze 1.15.0) pak stačí v Hledání klepnout na **Vložit z aplikace Panev**: Sousto si odkaz přečte ze schránky (iOS se jednou zeptá bublinou Vložit). Odkaz jde vložit i ručně do pole Hledání. Tlačítko v Soustu se ukáže až po prvním receptu z aplikace Panev a jde vypnout v Nastavení Sousta. V aplikaci Panev je celé propojení ve výchozím stavu vypnuté (Nastavení → Sousto). Sousto odkaz čte od verze 1.11.0 (`readRecipeLink` v repozitáři Sousta). Otevře okno s gramy předvyplněné na jednu porci a jde vybrat ½, 1 nebo 2 porce.

GitHub Pages posílá `Access-Control-Allow-Origin: *`, takže by si Sousto v budoucnu mohlo knihovnu receptů načíst i přímo (`data/*.js`).

## Autoři a podpora

Dole v Nastavení a v patičce stránky pro počítač je „Made by ⭐ Hrot and Claude“ (hvězda Hrotu, odkaz na hrot.org) a tlačítko „♥ Podpoř mě“ (anglicky „♥ Support me“). To otevře okno s podporou v pořadí Buy Me a Coffee, Liberapay, Bitcoin, Lightning, Monero (`SUPPORT` v `js/core.js`).

## Soubory

- `index.html` (úvodní animace je přímo v něm), `app.css`, `manifest.webmanifest`, `sw.js` (při každé změně souborů zvýšit `V`), `CNAME` (panev.hrot.org), `robots.txt` a `sitemap.xml` (pro vyhledávače)
- `js/app.js` start, směrování (`#/`, `#/r/<id>`, `#/cook`, `#/mine`, `#/shop`, `#/plan`, `#/list/<kód>`, `#/settings`, `#/edit/<id|new|pick|paste|copy:id>`), minutky a aktualizace
- `js/plan.js` plán na týden; `js/find.js` hledání podle surovin a druhu jídla; `js/dinner.js` večeře na čas a připomínky; `js/voice.js` čtení nahlas a hlasové povely; `js/paste.js` čtení receptu z textu; `js/pan.js` velikost formy; `js/photo.js` fotky vlastních receptů; `js/season.js` sezóna
- `js/core.js` nastavení, preference a jejich vyhodnocení, ikony, logo, okna, hlášky, podpora
- `js/guide.js` návod „Přidat na plochu“ s animovaným telefonem (stejný soubor jako v Soustu)
- `js/home.js` hlavní obrazovka, filtry, řazení, spíž, Moje
- `js/detail.js` detail receptu a Sousto; `js/share.js` sdílení receptu ve všech formátech a otevření sdíleného receptu; `js/subs.js` náhrady za těžko sehnatelné suroviny; `js/community.js` komunitní úpravy (rozdíl proti knihovně, odeslání, stažení a použití); `js/cook.js` režim vaření; `js/push.js` minutky na zamčeném telefonu (push); `js/shop.js` nákupní seznam; `js/settings.js` Nastavení; `js/onboard.js` průvodce a stránka pro počítač; `js/editor.js` vlastní recepty
- `js/recipes.js` výpočty z receptů; `js/foods.js` suroviny; `js/units.js` jednotky; `js/store.js` úložiště; `js/i18n.js` všechny texty (CS + EN)
- `data/` knihovna receptů
- `fonts/` Fraunces (proměnné, i kurzíva), OFL, licence vedle; zmenšené `tools/fonts.py` na to, co Panev používá (váhy 300–700, optická velikost do 72, latinka a středoevropská písmena: 506 KB → 308 KB, celá offline kopie po kompresi 903 KB → 735 KB), `vendor/qrcode.js` (qrcode-generator, MIT)
- `brand/` logo a ikona jako SVG a `brand/logo.json` (pánev-„p“ a křivky písmen „anev“), z něj se vše generuje: `node tools/make-icons.cjs` (Playwright) udělá `brand/*.svg` i všechny ikony v `icons/`
- `server/` komunitní server (Cloudflare Worker `worker.js` + D1 `schema.sql`) a server minutek (`timers.js`, Worker `panev-push` s Durable Objectem)
- `tools/` kontroly (viz níže), `docs/zadani.md` původní zadání

## Identita

**Čtyři barvy, každá má svou práci** (od 2.0.0, stejně na všech obrazovkách):

| barva | hex | kde |
|---|---|---|
| Paprika | `#E4572E` | záhlaví obrazovek, hlavní akce („Začít vařit“, „Dál“), pánev na tmavém podkladu |
| Žloutek | `#FFC23A` | **co je vybrané, zapnuté nebo právě teď**: zvolená možnost, otevřená karta v liště, dnešní den v plánu, minutka; a karta „Teď v sezóně“ |
| Litina | `#1F1A17` | text, pevné plochy (Recept dne, štítky), režim vaření, první obrazovka zakládání, úvodní animace |
| bílá | `#FFFFFF` | podklad světlého vzhledu, hledání, bílek |

Cokoli dalšího je jen odstín těchhle čtyř: Paprika tmavá `#B5401C` (malý barevný text, podklad tmavého vzhledu), světlý žloutek `#FFE3A3`, `#FFF3D8` a `#FFF8E9` (měkké plochy a karty), `#574D46` (vedlejší text), Mouka `#F7F1E8` (písmena loga na Litině). **Žádná zelená.** Text na Paprice je Litina, bílá jen u velkých nadpisů a obrázků (kvůli kontrastu).

**Pánev s vejcem** (`PAN(ikona)` v `js/art.js`) je postavička celé aplikace, stejná jako v úvodní animaci: pohled shora, vejce do ní spadne, stoupá pára a ve žloutku je obrázek toho, co je na obrazovce. Je na Receptech, na začátku a konci zakládání, v Receptu dne, u kroků na pánvi, na konci vaření (tam vejce obrací) a na stránce pro počítač; jinde ji od 2.1.0 střídají další věci z kuchyně (níž). **Vybrat něco = rozklepnout vejce:** u zvolené možnosti spadne vajíčko do malé pánvičky, přepínač má místo kolečka vejce, i hlášky mají vajíčko.

**Další věci z kuchyně** (od 2.1.0, `ART(druh, ikona)` v `js/art.js`): pánev zůstává tváří aplikace (úvod, Recepty, logo) a ostatní místa mají vlastní kresbu ve stejném stylu, taky s jedním místem na piktogram:
- **záhlaví:** Moje kuchařka se stužkou, Plán prostřený talíř, Nákup papírová taška, Nastavení slánka a mlýnek („dochuť si to“);
- **zakládání:** jak jíš talíř, co vynecháváš prkénko s nožem, kuchyně hrnec, tvoje kuchyně mísa s metlou, na čem ti záleží váha;
- **vaření:** u každého kroku obrázek toho, čím se dělá (pánev, hrnec, trouba, prkénko, mísa, minutník, talíř). Pozná se z prvního pokynu v textu (`stepTool`: „Osmahni…“ pánev, „Nakrájej…“ prkénko, „Troubu rozehřej…“ trouba); když to není jasné, není tam nic;
- **prázdné stránky:** nic nenalezeno je poklop s prázdným talířem, vlastní recepty mísa, S poznámkou hrnec;
- **Recept dne bez fotky** podle chodu (`COURSE_ART`), **postup nákupu** je váleček a **okna** mají nahoře kostkovaný ubrus.

**Barvy druhů jídel** (`.m-soup`, `.m-main`… v `app.css`): recept bez fotky má barevnou dlaždici s piktogramem a každý chod má všude stejnou dvojici barev (polévka bílá na Paprice, hlavní jídlo žlutá na Litině, snídaně Litina na Žloutku…). Stejnou barvu má i záhlaví receptu bez fotky.

**Pohyb:** tlačítka mají spodní hranu a při ťuknutí se zamáčknou, obrazovky naskakují ve vlně, kroky vaření se posouvají, minutka se vyprazdňuje podle zbývajícího času a u oblíbeného, odškrtnuté položky a dokončeného jídla vyprskne pár kapek (`splat` v `js/feel.js`). Se zapnutým „omezit pohyb“ v telefonu se nic z toho nehýbe.

**Piktogramy pro přehlednost (od 1.19.0).** Aby se věci daly rozeznat na první pohled a ne jen podle textu, mají vlastní malé obrázky ve stylu ostatních ikon (tenká čára, žádná výplň, `IC` v `js/core.js`):
- **druh jídla** (`COURSE_IC`): snídaně hrnek, polévka miska, hlavní jídlo talíř s vidličkou, příloha miska s kuličkami, svačina trojúhelník sýra, salát miska s listy, dezert kousek dortu, pečení bochník, pití sklenice. Ukazuje se v dlaždici u receptu, který nemá fotku (místo čísla; číslo z kuchařky zůstává malé na velkých dlaždicích), a u chodů ve filtrech;
- **rychlé kategorie v hledání:** sladké dort, slané slánka, snídaně východ slunce, oběd slunce, večeře měsíc, jiné trojúhelník sýra. Chuť a čas dne jsou dvě spojené lišty na měkkém podkladu a liší se i barvou výběru (chuť Paprika, čas dne Litina), takže je hned vidět, co je co;
- **strava a vlastnosti** (`DIET_IC`, `PROP_IC`): veganské list, vegetariánské mrkev, s rybou ryba, bez lepku přeškrtnutý klas, bez mléka přeškrtnuté mléko, low-carb, keto kapka, hodně bílkovin činka, levné mince, do zásoby krabička, jeden hrnec hrnec, pro děti úsměv, bez vaření přeškrtnutý plamen. Ve štítcích u receptu (na měkkém podkladu místo rámečku), ve filtrech a u slova „Veganské“ / „Vegetariánské“ v seznamech;
- **oddělení obchodu** v nákupním seznamu (`AISLE_IC`): zelenina mrkev, pečivo bochník, maso stehno, ryby ryba, mléčné mléko, mražené vločka, trvanlivé sklenice, konzervy plechovka, koření slánka, olej kapka, pití sklenice;
- **sekce na úvodní stránce:** Rychlovky hodiny, Oblíbené klasiky hvězda, Od lidí lidé.

- **zakládání a předvolby** (od 2.0.0, `js/art.js`): vlastní obrázek má každá kuchyně (`CUISINE_IC`: česká pivo, italská pizza, francouzská croissant, japonská onigiri…), každá surovina k vynechání (`AVOID_IC`: klas, mléko, prasátko, houba…), cíl (`GOAL_IC`) i zkušenost v kuchyni (`SKILL_IC`: vejce, volské oko, kuchařská čepice).

Dva vzhledy (proměnné na začátku `app.css`, `:root` a `:root[data-theme=dark]`). Atribut `data-theme` na `<html>` počítá `index.html` ještě před vykreslením a pak `applyLook()` z nastavení (`data-look`), nebo z telefonu; pravidla se proto píšou jen jednou, bez kopie v `prefers-color-scheme`:
- **světlý:** bílý podklad, záhlaví Paprika, karty světlý žloutek;
- **tmavý:** podklad Paprika tmavá, záhlaví, karty, okna i lišta Litina, hlavní akce Žloutek, ostatní tlačítka bílá.

Režim vaření je vždycky Litina se žlutou minutkou.

**Zakládání** (`js/onboard.js`): první obrazovka je Litina a plynule navazuje na úvodní animaci. Všechny další kroky mají stejnou stavbu: papriková hlava s pánví a postupem, pod ní volby na jednom podkladu, dole jedno velké tlačítko.

Tvary jsou **oblé jako pánev a vejce** (do 1.21.0 ostré rohy a tenké linky): karty 18–24 px, tlačítka 16 px, štítky a kroužky úplně kulaté. Čísla receptů jako v kuchařce, čísla kroků v kroužcích jedné barvy (Paprika, stejně v receptu, v editoru i při vaření; barvy se u nich nestřídají, protože by nic neznamenaly), jediné písmo Fraunces na všechno (nadpisy, text, tlačítka, čísla), s malými písmeny jako v knize a množství se stejně širokými číslicemi (`tabular-nums`). Žádné drobné verzálky ani strojopis. Písmo je v `fonts/`. Proměnná `--mono` v `app.css` zůstala jen jako název role (čísla a množství) a ukazuje taky na Fraunces. Záměrně jiný jazyk než Sousto, aby obě aplikace nevypadaly jako ze stejné dílny.

Žádná zelená. Tón: kamarád v kuchyni.

**Logo** je slovo **„panev“**, ve kterém je **„p“ pánev při pohledu shora**: kruh je okraj litinové pánve, nožička „p“ je rukojeť (skloněná jako kurzíva, s dírkou na pověšení) a v pánvi je volské oko (bílek barvy písma, žloutek `#FFC23A`). Za ním „anev“ kurzívou Fraunces (řez 500, opsz 144, SOFT 50, WONK 1; od 1.16.1 tenčí než dřív, aby síla tahu písmen odpovídala okraji pánve), převedené na křivky, takže nezávisí na písmu. V aplikaci má logo barvu podle vzhledu (`--logo`), žloutek je vždycky `#FFC23A`. Ikona aplikace je krémová pánev-„p“ s volským okem na Litině (zaoblený čtverec; maskovatelná verze je menší, aby se vešla do kruhu). Zdroj je `brand/logo.json` (část `pan`: rukojeť, okraj, bílek, žloutek). Z něj vychází `node tools/make-icons.cjs` (všechny ikony a `brand/*.svg`), `LOGO()` a `PANMARK()` v `js/core.js` i úvodní animace v `index.html`.

## Vývoj a testy

```bash
python3 -m http.server 8765
```

```bash
node tools/check-recipes.mjs
```

```bash
node tools/e2e.cjs
```

```bash
node tools/e2e2.cjs
```

```bash
node tools/overflow.cjs
```

```bash
node tools/share.cjs
```

```bash
node tools/backup.cjs
```

```bash
node tools/push.cjs
```

```bash
node tools/match.cjs
```

```bash
node tools/features.cjs
```

```bash
node tools/shoppick.cjs
```

```bash
node tools/searchcats.cjs
```

```bash
node tools/photos.cjs
node tools/pphotos.cjs
RUNS=4 node tools/chaos.cjs 150
```

```bash
node tools/find-eval.mjs
```

- `e2e.cjs` (telefon, česky) projde:
  - průvodce, hledání, filtry, řazení a spíž;
  - detail, porce, nákupní seznam se sčítáním, minutky, konec vaření;
  - vlastní recept, Nastavení, odkaz do Sousta (rozbalí ho a zkontroluje), zálohu a smazání.
- `e2e2.cjs`: angličtina s americkými jednotkami, offline po první návštěvě, stránka pro počítač s QR kódem.
- `overflow.cjs`: na 320 px širokém telefonu nic nepřetéká do strany, včetně všech receptů.
- `share.cjs`: zaškrtávání surovin, sdílení vlastní úpravy ve všech šesti formátech (odkaz, text, Markdown, obrázek, tisk, soubor). Pak otevření odkazu na „druhém telefonu“ (nejdřív úvodní nastavení, potom náhled a uložení), otevření souboru a poškozený odkaz. Pokusné úpravy na komunitní server neposílá.
- `backup.cjs`: obnoví sedm poškozených záloh (HTML v každém poli, špatné typy, rozbitý nákupní seznam, „Uvařené“ jako čísla, vlastní recepty bez surovin…) a ověří, že aplikace po nich i po restartu normálně funguje a nic z nich se nespustí.
- `push.cjs` (plný Chromium, starý headless režim upozornění neumí): dotaz pod běžící minutkou, co přesně jde na server minutek při zapnutí, +1 min, pauze, druhé minutce a konci vaření (jen `id` a čas), texty uložené v telefonu, upozornění ze service workeru po doručení push zprávy (přes DevTools), „Teď ne“, vypnutí v Nastavení a iPhone v Safari. Push služba i server jsou tu jen náhražky, nic neodchází.
- `node tools/push-live.mjs` je zkouška naostro proti nasazenému serveru: přihlásí se ke skutečné push službě Mozilly jako prohlížeč, naplánuje pokusné minutky (náhodná id) a ověří, že push dorazí včas (obvykle 0,1 s po čase), dá se rozšifrovat, zrušená minutka nezazvoní, posunutá zazvoní jednou a server odmítne cizí weby i nesmyslná data. Za proxy potřebuje `npm i undici`. Do běžných kontrol před commitem nepatří.

- `find-eval.mjs` (bez prohlížeče, jen Node): 493 dotazů na „Co uvařit z…“, u každého pravidlo, které musí splnit všechny výsledky (a u některých první místa), dotazy, které nesmí nic najít, a 4 000 náhodných kombinací surovin, druhů jídla, kuchyní, „bez …“, čísel a přání, zamíchaných, velkými písmeny i bez diakritiky. Každá zadaná podmínka musí platit pro každý výsledek. Pak každý recept podle prvních dvou slov názvu, česky i anglicky, jak je napsaný i s jedním překlepem (vypadlé, prohozené nebo špatné písmeno): musí být mezi prvními deseti (aspoň 98 % bez překlepu a 93 % s překlepem; teď 1 497 a 1 444 z 1 509). Navíc 57 pokusů hledání rozbít (prázdný dotaz, emoji, 5 000 znaků, `<script>`, `__proto__`, znaky regulárních výrazů, jiná písma, nulové znaky): nic nesmí spadnout a žádný dotaz nesmí trvat přes 300 ms. `-v` vypíše všechny dotazy.
- `features.cjs` (121 kontrol): všechny funkce z verze 1.10 a jejich vypnutí v Nastavení. Plán (přidání, hledání podle surovin a kontextu: „žampiony“, „moučník jablka“, „mouční“, „čokoládový dort“, „koláč se špenátem“, „upéct kuře“ proti „upéct“, „rychlá večeře bez masa“, „bez lepku a bez laktózy“, „italské těstoviny do 20 minut“, „pod 400 kcal“, „zbylo mi kuře a rýže“, „zemáky“, „k pivu“, „houby bez smetany“, řádek „Hledám:“, částečná shoda, nesmysl, výběr dne, vypnutí; výživa u každého jídla: výchozí vypnutí, přepínač, hlavní obrazovka, plán, hledání, seznamy s čísly receptu, nic nepřetéká; návrh týdne bez opakování, porce, celý týden do nákupu, odebrání a Vrátit, příští týden, tisk, poškozená data), večeře na čas (časová osa, pořadí, začátek o čas receptu dřív, připomínka, která zazvoní, rozbité připomínky), čtení nahlas a povely (s podvrženou řečí prohlížeče: čte jednotky slovy, sám další krok, „další“/„zpět“/„znovu“/„suroviny“, nic jiného, konec poslouchání), čtení textu (14 druhů řádků surovin, český a anglický recept, editor, výživa, prázdný a obří text, schránka), forma (×1,36 pro 28 místo 24 cm, krok, vaření, hranatá, recepty bez formy), seznam (QR, odkaz, druhý telefon, podvržený a rozbitý odkaz, HTML jako text), fotky (zmenšení, náhled, podvržená fotka v záloze, smazání a Vrátit), sezóna (každé roční období), tisk, písmo a angličtina.

- `photos.cjs`: každá fotka v `data/photos.js` má autora, volnou licenci a oba obrázky a patří k receptu; v receptu je fotka s autorem, licencí a odkazem, recept bez fotky má číslo, v seznamech jsou malé fotky, viděná fotka jde i offline a vypnutím přepínače všechno zmizí.
- `chaos.cjs`: crash test, jako když aplikaci dostane někdo, kdo ji nezná a snaží se ji rozbít. Náhodně ťuká na cokoli, píše nesmysly do všech polí (HTML, dlouhé texty, emoji, „NaN“, „-1“, arabštinu), otvírá rozbité adresy (`#/r/%E0`, `#/edit/<script>`, `#recipe=AAAA`), mačká Zpět a Vpřed, otáčí telefon, přepíná offline, načítá stránku znovu uprostřed práce a přepisuje uložená data nesmysly (jiné typy, `null`, obří texty). Po každém kroku hlídá chyby, prázdnou stránku, vodorovné posouvání a „undefined“, „NaN“ nebo „[object Object]“ na obrazovce. Běží ve čtyřech podobách (česky na telefonu, anglicky tmavě, malý displej 320 px, počítač) a s danými semínky, takže každý nález jde zopakovat. Počet kroků a semínko: `node tools/chaos.cjs 300 21`, počet běhů: `RUNS=16`.
- `pphotos.cjs`: fotky od lidí proti falešnému serveru: schválená fotka je v řadě, nová se ptá „Sedí?“, hlas posílá jen id instalace, id fotky a hlas, „Nesedí“ ji skryje, přidání jde přes potvrzovací okno a pošle jen JPEG bez EXIF, id receptu a id instalace, vlastní fotku jde smazat a vypnutím přepínače sekce zmizí a neodejde žádný požadavek.

Testy potřebují Playwright s Chromiem. Druhý argument je složka na screenshoty.

## Komunitní úpravy receptů

Když víc lidí změní recept z knihovny podobně, změní se pro všechny.

1. **Upravit po svém** udělá kopii receptu, která si pamatuje, odkud je (`from`). Při uložení `js/community.js` spočítá rozdíl proti knihovně (přepočtený na porce originálu) a pošle jen ten: `-cukr` (vynecháno), `~česnek:1.5` (množství, zaokrouhlené na 0,25 / 0,5 / 0,75 / 1,25 / 1,5 / 2 / 3×), `+chilli:1:pc` (přidáno, s množstvím). K tomu id receptu a náhodné číslo instalace. Žádné jméno, účet, texty ani vlastní recepty. Nové uložení nahradí předchozí hlas, uložení beze změn ho vezme zpět.
2. **Server** (`server/worker.js`, Cloudflare Worker `panev-community` na https://panev-community.hrot.workers.dev, databáze D1 `panev-community`): `POST /v1/edits` hlas uloží (přísná kontrola formátu, max. 4 kB, max. 60 receptů za den z jedné adresy), `GET /v1/community` vrátí schválené změny. IP adresa se neukládá, jen její osolený hash (sůl je tajná proměnná `SALT` workeru), aby jeden člověk nehlasoval víckrát. Hlasy starší než rok se nepočítají.
3. **Pravidlo:** podobné změny se sčítají dohromady, nemusí být stejné do písmene. Počítá se **záměr** u každé suroviny receptu:
   - **víc** suroviny (jakýkoli poměr nad 1×), nebo **míň** (poměr pod 1×, nebo úplné vynechání);
   - **přidat** něco z **rodiny podobných surovin**: chilli, chilli vločky a pálivá paprika jsou jedno „přidat něco pálivého“, parmazán, pecorino, čedar a ementál jedno „přidat tvrdý sýr“, cibule, červená a jarní cibulka a pórek jedna rodina a tak dál. Rodiny jsou v `FAMILIES` ve workeru, surovina mimo ně je sama sebou. Výměna cibule za červenou cibuli a jiná výměna za jarní cibulku se tak sečtou jako jedna výměna.

   Záměr platí, když ho má aspoň **3 různí lidé** a zároveň aspoň **polovina** všech, kdo daný recept upravili. Pak se z něj udělá konkrétní změna: u množství medián poměrů (zaokrouhlený na 0,25–3×), vynechání jen když surovinu vynechala aspoň polovina z nich (jinak se jen ubere), u přidání surovina, kterou z rodiny vybralo nejvíc lidí, s mediánem jejich množství. Když chce jedna skupina víc a druhá míň téhož, vyhraje větší. Aplikace dostává změny ve stejném tvaru jako dřív, takže se v ní nic měnit nemuselo. Sčítání (`aggregate`) jde vyzkoušet bez serveru: `node tools/community.mjs`.
4. **Aplikace** stahuje schválené změny nejvýš dvakrát denně (4 s po startu) a použije je od další obrazovky: vynechaná surovina se stane nepovinnou (kroky se o ní dál zmiňují), množství se přepočítá, přidaná surovina jde na konec. V detailu je vidět, co komunita změnila, a „Zobrazit původní“.

Nasazení serveru: vytvořit D1 databázi a spustit `server/schema.sql`, nahrát `server/worker.js` s vazbou `DB` na databázi a tajnou proměnnou `SALT` (náhodný řetězec; když se změní, staré hlasy se už nespárují s lidmi; bez něj server zápisy odmítne) a zapnout workers.dev. Povolené původy (CORS) jsou v `ORIGINS` ve workeru. Jeden člověk = jedna adresa, u IPv6 celý blok /64 (`netOf`), jinak by si telefon s miliardou adres odhlasoval změnu sám. Přidat jde najednou nejvýš `ADD_MAX` (1500 g/ml, 12 ks, 8 lžic, 4 špetky) a aplikace přijatý přídavek použije, jen když sedí k receptu (`sane` v `js/community.js`: koření nejvýš 1,5 % váhy jídla, aspoň 5 g, cokoli jiného nejvýš třetina).

## Recepty od lidí

Kdo napíše vlastní recept, nebo recept z knihovny hodně předělá, může ho nabídnout ostatním. Ostatní ho uvidí s označením, že je od uživatele a ne oficiální z aplikace Panev, a můžou říct, jestli ho chtějí. Když ho odmítne hodně lidí, zmizí všem a zůstane jen autorovi.

1. **Nabídnutí** (editor, přepínač „Nabídnout ostatním“; jen když je zapnutá funkce Recepty od lidí): u nového receptu je zapnutý, u kopie receptu z knihovny jen při **velké změně** (jiný název, jiný počet kroků, nebo aspoň 3 suroviny vyměněné, přidané či vynechané; `bigChange` v `js/people.js`). Malá úprava jde jen jako komunitní změna (viz výš). Volba se pamatuje u receptu. Při uložení jde na server celý recept (název, suroviny, postup, tip, `from`) a náhodné číslo instalace, bez jména. Server vrátí id (`sid`), které si recept nechá; další uložení recept na serveru nahradí. Vypnutí přepínače nebo smazání receptu ho ze serveru stáhne (smazání jde vrátit, pak se nabídne znovu). Autor u receptu vidí „Nabídnuto ostatním“, nebo „Ostatní ho odmítli, takže teď ho máš jen ty“.
2. **Co vidí ostatní:** aplikace stáhne seznam nejvýš jednou za 3 hodiny (5 s po startu, hned po zapnutí funkce) a každý recept pročistí stejně jako recept z odkazu (`clean` v `js/share.js`). Recepty od lidí mají id `p-<id>`, objeví se v hledání, ve filtrech, v plánu, v řadě „Od lidí“ na hlavní obrazovce (nejnovější), ne v „Receptu dne“, Rychlovkách ani Klasikách. Dlaždice má místo čísla „Od lidí“ a čárkovaný rámeček, detail nahoře rámeček „Od uživatele, není oficiální z aplikace Panev. Napsal ho někdo, kdo Panev používá; nikdo z týmu Panev ho nekontroloval.“, u předělaného receptu odkaz na originál, počty hlasů a tlačítka **V pořádku** a **Nechci ho**. „Nechci ho“ recept na tom telefonu hned skryje (s Vrátit). Ve „Pro tebe“ jsou recepty od lidí trochu níž, víc schválené výš.
3. **Server** (stejný Worker `panev-community`, tabulky `shared` a `judg` v D1): `POST /v1/recipes` (max. 40 kB, 10 nových receptů za den z jedné adresy, recept se ořeže na to, co recept může mít: `shrink`), `POST /v1/recipes/del` (jen autor podle čísla instalace), `POST /v1/judge` (`1` / `-1` / `0`, jeden hlas na člověka podle osoleného hashe IP, autor o svém nehlasuje, max. 300 hlasů za den), `GET /v1/recipes` (nejnovějších 400, mezipaměť 5 minut, každá změna ji smaže). **Pravidlo:** recept zmizí, když ho odmítne aspoň **5 lidí** a zároveň tvoří aspoň **dvě třetiny** všech hlasů (`rejected`). Pak ho server natrvalo vyřadí (`gone = 1`) a nikomu ho už nepošle; autorovi zůstane v telefonu jako jeho vlastní recept. Server ho pak ani nepřijme zpátky.

**Fotky od lidí na serveru** (tabulky `photos` a `pjudg` v D1, viz `server/schema.sql`): `POST /v1/photos` (jen JPEG, který začíná `FF D8 FF` a končí `FF D9`, 2 kB až 400 kB, 5 fotek za den z jedné adresy, nová fotka téhož člověka k témuž receptu nahradí starou), `POST /v1/photos/del` (jen autor), `POST /v1/photos/judge` (`1` / `-1` / `0`, jeden hlas na člověka, autor o své fotce nehlasuje), `GET /v1/photos` (seznam bez obrázků: id, recept, hlasy, `ok` = schválená; mezipaměť 5 minut, každá změna ji smaže), `GET /v1/photos/<id>.jpg` (obrázek s `Content-Security-Policy: default-src 'none'` a `nosniff`, uložený na rok, smazaný nebo odmítnutý vrací 404). **Pravidla:** schválená je, když `up ≥ 3` a `up ≥ 2 × dn` (`pApproved`); zmizí, když `dn ≥ 3` a `dn` tvoří aspoň dvě třetiny hlasů (`pRejected`).
4. **Testy:** `node tools/community.mjs` zkouší `shrink` a `rejected` bez serveru, `node tools/people.cjs` celý postup naostro (tři telefony, nabídnout, uvidět, schválit, odmítnout, vypnout, smazat; zapíše a zase stáhne jeden testovací recept).

## Dolní lišta a suroviny (od 1.21.0)

- **Dolní lišta je vidět pořád**, i v receptu a v editoru; schovaná je jen v režimu vaření (ten má vlastní tlačítka dole) a v úvodním průvodci.
- **Všechny záložky se chovají stejně** (od 2.1.0, `TAB` a `goTab` v `js/core.js`, `startOver` v `js/home.js`):
  - přijdeš z jiné záložky → jsi tam, kde jsi ji nechal (S poznámkou, otevřený recept, příští týden, podstránka nastavení), i na stejném místě stránky;
  - ťukneš na záložku, ve které už jsi → z receptu nebo podstránky na její první obrazovku, a tam začne znovu: Recepty smažou hledání, Moje skočí na Oblíbené, Plán na tento týden, a všechno se vrátí nahoru;
  - recept a editor patří k záložce, ze které jsi je otevřel (ta svítí), a šipka zpět zůstane v ní. Vaření, sdílený recept a sdílený seznam si záložka nepamatuje.
- **Volitelná surovina, která je jídlo** (feta, šunka, ořechy), zůstává mezi hlavními surovinami, poslední a s označením „(nepovinné)“. Pod nadpisem „Koření a doladění“ je jen koření, olej, bylinky a voda (a volitelné věci, které aplikace nezná), aby sýr nevypadal jako koření.

## Nastavení (od 1.20.0)

Aby nastavení nezahlcovalo, hlavní stránka má jen to, co se mění často:

- **Moje chuť**: jak jím, co vynechávám, kuchyně, moje kuchyně, na čem mi záleží, co mám doma.
- **Plán a upozornění**: přepínač Plán jídel (vypnutý zmizí i záložka Plán z lišty dole), pod ním „Připomínat jídla z plánu“ s volbou hodiny a „Hledat podle surovin“, dál přepínač Upozornění (minutky i připomínky; kde nejdou, je tam vysvětlení proč) a rozbalovací „Jak to funguje a co vidí server“.
- **Další**: řádky s krátkým shrnutím, které otevřou vlastní stránku: Jazyk a vzhled (`#/settings/look`: jazyk, jednotky, vzhled, písmo), Funkce (`#/settings/feats`: všechny přepínače funkcí ve skupinách), Komunita a Sousto (`#/settings/comm`), Tvoje data (`#/settings/data`: záloha, obnovení, smazání), Přidat na plochu.
- **O aplikaci Panev** s autory, podporou a verzí.

Každá podstránka má nahoře šipku zpět na Nastavení.

## Minutky na zamčeném telefonu

Telefon aplikaci na pozadí uspí, takže minutka sama zazvonit nemůže. Když je to zapnuté, zazvoní za ni malý server přes push upozornění.

1. **Aplikace** (`js/push.js`): po zapnutí si od prohlížeče vyžádá povolení upozornění a push předplatné. Při každé změně běžících minutek (spuštění, pauza, +1 min, druhá minutka, konec vaření) pošle na server **celý seznam** běžících minutek: `POST /v1/timers` s `{ sub, timers: [{ id, at }] }`. `id` je náhodné (`<začátek vaření v base36>s<krok>`), `at` je čas konce v ms. Prázdný seznam = nic neběží. Seznam se kontroluje každou vteřinu (`checkTimers`) a hned po ťuknutí na minutku, na server jde jen když se změnil; když se odeslání nepovede (offline), zkusí to znovu za 15 s.
2. **Co server vidí:** jen push adresu telefonu, náhodné `id` a čas. Text upozornění („Minutka u kroku 3 doběhla“, název jídla) si aplikace uloží u sebe pod klíčem `pushmsg` a service worker ho při příchodu push zprávy přečte z IndexedDB. Push zpráva obsahuje jen `{"t":"<id>"}` a je šifrovaná (RFC 8291). Doběhlá minutka se ze serveru hned smaže.
3. **Server** (`server/timers.js`, Cloudflare Worker `panev-push` na https://panev-push.hrot.workers.dev): pro každý telefon jeden Durable Object (`TimerBox`, jméno = SHA-256 push adresy), který si nastaví budík (`setAlarm`) přesně na čas nejbližší minutky a v tu vteřinu pošle push. Přijímá jen požadavky z `panev.hrot.org`, push adresy známých služeb (Apple, Google, Mozilla, Microsoft), nejvýš 12 minutek, nejdál den dopředu a 300 změn za hodinu na telefon. Když push služba řekne, že předplatné už neplatí (404/410), všechno o telefonu smaže.
4. **Service worker** (`sw.js`): u položek začínajících `p` ukáže připomínku plánu (bez vibrací, sama zmizí), jinak upozornění „⏰ Minutka u kroku N doběhla“ s názvem jídla (neznámá minutka: „⏰ Minutka doběhla“), ťuknutí otevře režim vaření. Když je aplikace zrovna na obrazovce, upozornění je tiché (aplikace pípá sama) a po zazvonění v aplikaci se zavře.
5. **Připomínky jídel z plánu** (od 1.20.0, přepínač „Připomínat jídla z plánu“ v Nastavení → Plán a upozornění, ve výchozím stavu zapnutý, potřebuje zapnutá upozornění): pro každý den z příštích 8 dnů, kdy je v plánu nějaké jídlo, pošle aplikace na server ještě jednu položku s `id` = `p` + datum (`p20261225`) a časem ve zvolenou hodinu (7, 9, 12, 16 nebo 18 h, výchozí 9 h; `settings.planHour`). Text („🍳 Dnes vaříš: Svíčková na smetaně“, víc jídel „… a další (2)“) zůstává v telefonu v `pushmsg`, ťuknutí otevře recept, u víc jídel plán. Server dál vidí jen náhodné `id` a čas. Seznam se posílá znovu při každé změně plánu, hodiny, přepínačů a při návratu do aplikace; vypnutý plán nebo připomínky ho ze serveru hned smažou. Server bere nejvýš 24 položek a nejvýš 8 dnů dopředu. Po prvním jídle přidaném do plánu se aplikace jednou zeptá „Připomenout ti to v ten den?“ (na iPhonu v Safari jen vysvětlí, že to jde v aplikaci na ploše).
6. **Kde to jde:** Android (Chrome, Samsung Internet, Firefox) i v prohlížeči; iPhone od iOS 16.4 jen v aplikaci na ploše, v Safari Nastavení vysvětlí proč. Zakázaná upozornění se v Nastavení taky vysvětlí.

Nasazení serveru: nahrát `server/timers.js` jako modul s vazbou Durable Object `BOX` na třídu `TimerBox` (migrace `new_sqlite_classes: ["TimerBox"]`, funguje i na bezplatném plánu) a tajnou proměnnou `VAPID_PRIVATE` (soukromý klíč P-256 jako JWK). Veřejná část klíče je `VAPID_PUBLIC` v `server/timers.js` a `VAPID` v `js/push.js`; když se klíč změní, telefony se musí přihlásit znovu (vypnout a zapnout). Zapnout workers.dev. Klíč byl vygenerovaný přímo v Cloudflare, soukromá část nikde jinde není.

## Nasazení

1. Repozitář `qrust44/panev` → Settings → Pages: zdroj „Deploy from a branch“, větev `main`, složka `/ (root)`.
2. U Porkbunu v DNS pro hrot.org záznam **CNAME** `panev` → `qrust44.github.io`.
3. V Settings → Pages vyplnit Custom domain `panev.hrot.org` (soubor `CNAME` už v repozitáři je) a po vydání certifikátu zapnout **Enforce HTTPS**.

## Dál

- Snímky obrazovky do `store/`.
- Hlasování komunity i o krocích postupu a časech (teď jen suroviny).

## Licence
Vlastní kód, texty a obrázky: [MIT](LICENSE), © Hrot. Cizí části mají dál svou licenci:
- fotky jídel (`img/r/`): Wikimedia Commons, každá pod licencí a s autorem podle `data/photos.js` (CC0, volné dílo, CC BY, CC BY-SA)
- písmo ve `fonts/`: SIL OFL
- `vendor/qrcode.js` (qrcode-generator): MIT, © Kazuhiko Arase
