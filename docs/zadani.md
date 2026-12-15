# Panev: zadání pro nový projekt

Tenhle dokument je předávka z chatu, kde vzniklo Sousto. Obsahuje všechno, co je k Panvi zatím rozhodnuté. Mluv se mnou česky.

## 1. Co je Panev
- **Panev** je webová aplikace (PWA) na recepty a vaření. Patří do rodiny hrot.org, ale je to samostatný projekt. Další projekty z rodiny:
  - Sousto: počítání kalorií, https://sousto.hrot.org, repozitář qrust44/sousto
  - Hraz: rozšíření do prohlížeče
- **Pro koho:** hlavně pro lidi, kteří Sousto nepoužívají a ani nechtějí. Aplikace musí dávat smysl úplně sama o sobě. Propojení se Soustem je jen malý bonus (viz kapitola 4).
- **Název:**
  - V logu se píše malými písmeny „panev“, v textu „Panev“ nebo „PANEV“.
  - Je s krátkým a a **bez diakritiky, nikdy „Pánev“**.
  - Není to české slovo, je to samostatný neutrální název jako Sousto nebo Hraz. Funguje v češtině i angličtině.
  - V češtině ho raději neskloňuj: „v aplikaci Panev“, ne „v Panvi“.
- **Jazyky:** angličtina a čeština, obě plnohodnotné. Výchozí jazyk se vybere podle telefonu, přepínač je v Nastavení.
- **Adresa (návrh):** https://panev.hrot.org, servírovaná přes GitHub Pages z tohohle repozitáře. Nastavení je stejné jako u Sousta:
  - záznam CNAME `panev` → `qrust44.github.io` u Porkbunu (ten si nastavím sám),
  - soubor `CNAME` v repozitáři.

## 2. Technika (stejně jako Sousto)
- Čisté HTML, CSS a ES moduly, bez build kroku a bez frameworku.
- Bez účtu a bez serveru. Všechno zůstává v telefonu (IndexedDB) a funguje offline přes service worker. Při každé změně souborů zvýšit verzi `V` v `sw.js`.
- Automatická aktualizace jako v Soustu:
  - Nová verze se stáhne na pozadí.
  - Aplikace se do ní přepne sama, když to nikoho neruší: hned, pokud není nic otevřené, jinak při odchodu do pozadí.
  - Při návratu do popředí se kontroluje, jestli není nová verze.
  - Vzor je ve Soustu v `js/app.js`, hledej `controllerchange`.
- Návod „Přidat na plochu“ podle telefonu a prohlížeče, na Androidu tlačítko Instalovat.
- Na počítači se ukáže úvodní stránka s QR kódem „otevři v telefonu“, kterou jde přeskočit.
- Písma stáhnout do `fonts/` (licence OFL), nenačítat z Googlu: Bricolage Grotesque 800 a Instrument Sans 400/600/700.
- Repozitář qrust44/sousto si můžeš otevřít jako vzor: struktura souborů, i18n, úložiště, záloha a obnova, návod na plochu, okno podpory, README. Kód Sousta ale neměň (viz kapitola 4).

## 3. Co má umět (první verze)
Vychází z náhledu, který jsme spolu dělali: https://claude.ai/artifact/DksX4yY2d3PPj2DWpE5KEt. Jde přečíst nástrojem read_artifact nebo read_file. V náhledu má Sousto ještě zelenou a aplikace starý název.
- **Domů:**
  - nadpis „Co dnes uvaříš?“,
  - filtry jako čipy (rychlé do 30 min, vegetariánské, z toho, co mám doma…),
  - karta „Recept dne“,
  - seznam receptů.
- **Knihovna i vlastní recepty:**
  - V aplikaci je základní knihovna receptů.
  - Uživatel si může psát vlastní: název, porce, čas, suroviny, kroky a u kroku volitelně minutka.
  - Recepty v knihovně musí být **vlastní texty**, ne opsané z webů nebo kuchařek.
  - Na začátku stačí menší počet dobrých receptů (třeba 30 až 50) v obou jazycích.
- **Detail receptu:**
  - přepočet na počet porcí (− / +),
  - suroviny,
  - kcal a makra na porci, spočítané ze surovin (orientačně, z vlastní tabulky základních surovin, podobně jako `js/foods.js` v Soustu),
  - tlačítka Začít vařit a Na nákupní seznam.
- **Režim vaření:**
  - krok po kroku velkým písmem,
  - displej nezhasne (Wake Lock),
  - u kroku jsou vidět jeho suroviny,
  - minutka u kroku, ťuknutím start a pauza (minutky jsou místo, kde se smí použít žlutá),
  - na konci „Dobrou chuť“.
- **Nákupní seznam:**
  - položky z receptů podle počtu porcí,
  - stejné suroviny sloučené,
  - skupiny podle oddělení v obchodě,
  - odškrtávání a vlastní položky,
  - sdílení jako text.
- **Nastavení:**
  - jazyk,
  - jednotky (metrické / UK / US jako v Soustu),
  - data: záloha, obnovení, přenos do jiného telefonu, smazání všeho,
  - sekce Sousto (viz kapitola 4),
  - dole autoři a podpora.

## 4. Propojení se Soustem: jen trochu
- **Kde se o Soustu mluví:** Panev se dá používat úplně bez Sousta, a proto se o Soustu mluví jen v Nastavení, v sekci „Sousto“. V ní je:
  - krátce, co Sousto je,
  - přepínač „Ukazovat tlačítko Zapsat do Sousta“, výchozí vypnuto.

  Teprve když ho člověk zapne, objeví se v detailu receptu tlačítko „Do Sousta“.
- **Jak se data předávají:** aplikace na sebe nevidí, každá má svou adresu a svoje data, a Panev ze Sousta nic nečte. Předává se jen odkazem a jen jedním směrem:
  - Panev otevře `https://sousto.hrot.org/#recipe=j.<base64url JSON>`.
  - Pro gzip se místo `j.` použije `g.`, stejně jako u `#import=`, které už v Soustu funguje.
  - Část za `#` se na žádný server neposílá.
- **Obsah JSON:** návrh verze 1, hodnoty jsou na 1 porci:
  `{"app":"panev","v":1,"name":"Kuřecí curry s rýží","lang":"cs","portion_g":450,"kcal":560,"protein":38,"carbs":58,"fat":19,"fiber":6,"sugar":7,"salt":1.8,"fvp":0.4}`
  - Volitelné položky se mohou vynechat.
  - `fvp` je podíl ovoce a zeleniny, jak ho Sousto počítá u receptů.
- **Strana Sousta zatím není hotová.** Sousto musí:
  - přečíst `#recipe=`,
  - ukázat okno „Z aplikace Panev: Kuřecí curry, kolik jsi snědl (½ / 1 / 1½ porce / gramy)“,
  - zapsat to k jídlu dne, případně uložit mezi recepty.

  To se udělá zvlášť, při práci na repozitáři qrust44/sousto. V tomhle projektu jen připrav odesílání a popiš formát v README.

## 5. Vizuální identita (hotová, schválená)
Celé plátno s identitou je na https://claude.ai/artifact/XDxa9fYVudwmKWJgdnEUcm.
- Obsahuje desky Main, Logo, Colors, Type, Icon, Splash a App.
- Soubory `project/*.dc.html` jdou přečíst nástrojem read_file.
- Panev je samostatná značka: **žádná zelená** a nic, co by vypadalo jako Sousto.

**Barvy**

| Název | Hodnota | Použití |
|---|---|---|
| Paprika | `#E4572E` | Hlavní barva: pozadí ikony a úvodní obrazovky, velké plochy a tlačítka. Jako text jen od 24 px (kontrast na Mouce 3,28). |
| Litina | `#1F1A17` | Text, logo, tmavé plochy. Text na paprice je litinový (kontrast 4,68). |
| Žloutek | `#FFC23A` | Jen žloutek v logu a minutky, nic jiného. |
| Mouka | `#F7F1E8` | Pozadí aplikace. |
| Bílek | `#FFF8EC` | Karty a bílek v logu na paprice. |
| Paprika tmavá | `#B5401C` | Malý barevný text a odkazy (kontrast 5,03 na Mouce). |
| Popel | `#4F4741` | Vedlejší text (kontrast 8,10 na Mouce). |
| Světlý text na tmavém | `#D8CEC4` | Text na tmavých plochách. |
| Linky a okraje | `#E4DACB` | Oddělovací linky a okraje. |

**Písma**
- Bricolage Grotesque ExtraBold 800: nadpisy a čísla, prostrkání −3 až −4 %.
- Instrument Sans 400/600/700: text.

**Logo**
- Slovo „panev“ malými písmeny.
- Písmeno **p je pánev shora**:
  - litinový okraj je bříško písmene,
  - bílek je jeho dírka,
  - uprostřed je žlutý žloutek,
  - rukojeť je nožička p: vede rovně dolů, je zakulacená a má dírku na pověšení.
- Zbytek slova („anev“) je Bricolage Grotesque 800 převedené na křivky, prostrkání −4 %.
- Barvy podle pozadí:
  - na světlém má bílek barvu pozadí,
  - na paprice má bílek barvu Bílku,
  - na tmavém se barvy otočí: písmena Mouka, bílek Litina.
- Nejmenší velikost: slovo široké 72 px.
- Volné místo kolem loga: aspoň dvojnásobek průměru žloutku.
- P neotáčet, nepsat ho písmem a žloutek nikdy nevynechávat.

**Ikona aplikace**
- Paprikový čtverec, systém si ho ořízne sám.
- Na něm velká pánev s volským okem a **rukojetí šikmo dolů doprava (35°)**, která přetéká přes okraj.
- Pánev zabírá 66 % šířky a leží v bezpečné zóně, takže ji kulatý ořez Androidu nikdy neusekne. Oříznout se smí jen rukojeť.
- Z `ikona.svg` vyrenderuj PNG 192, 512, maskable a apple-touch-icon. Sousto to dělá v `make-icons.py`.

**Úvodní animace**
Je na desce Splash na plátně. Trvá asi 2,5 až 3 s a přehraje se jen jednou při spuštění, ne ve smyčce.
1. Na paprikovém pozadí se objeví velká pánev jako na ikoně, s rukojetí šikmo dolů doprava.
2. Rozlije se bílek a do pánve dopadne žloutek.
3. Pánev se zmenší a posune přesně na místo p v logu. Rukojeť se přitom otočí z 35° rovně dolů, zkrátí se a zesílí, okraj zesílí a z pánve je písmeno p.
4. Vedle se dopíše „anev“ a pak se ukáže aplikace.

Další pravidla animace:
- Logo se nikdy neukáže dvakrát.
- Při omezení animací (prefers-reduced-motion) se jen krátce ukáže hotové logo.
- Na počítači se animace neukazuje.
- Animace se počítá až od chvíle, kdy je opravdu vidět. Sousto to řeší přes `window.__spT0`.

**Tón:** kamarád v kuchyni, krátké věty, žádné výčitky. Slogan: „Dobré jídlo, krok po kroku.“ / „Good food, step by step.“

## 6. Pravidla projektu (dej je do CLAUDE.md v repozitáři)
- **Podpora:** kdekoli jsou vedle sebe možnosti podpory (Buy Me a Coffee, Liberapay, kryptoměny), je **Buy Me a Coffee vždy první**, Liberapay až za ním. Platí pro web, aplikaci, rozšíření, texty do obchodů i výčty v textu.
- **Tlačítko podpory:** vždy „♥ Support me“ / „♥ Podpoř mě“ a okno „Support me“ / „Podpoř mě“, nikdy s názvem projektu („Support Hraz“, „Podpořit Sousto“…). Platí i pro každý nový projekt.
- **Značka Hraz:** rozšíření se jmenuje vždy „Hraz“ / „HRAZ“, nikdy „Hráz“ (ani česky). Slovo „hráz“ s diakritikou je jen podstatné jméno pro stavbu.
- **Značka Panev:** vždy „panev“ / „Panev“ / „PANEV“, nikdy „Pánev“, bez diakritiky. Je to samostatný název, ne české slovo.
- **Autoři a podpora v aplikaci:** stejně jako v Soustu.
  - Dole v Nastavení „Made by ⭐ Hrot and Claude“ s pixelovou hvězdou Hrotu a odkazem na hrot.org.
  - Vedle tlačítko „♥ Support me“.
  - Okno podpory má pořadí: Buy Me a Coffee (https://buymeacoffee.com/hrot), Liberapay (https://liberapay.com/qRust44/), Bitcoin, Lightning, Monero.
  - Adresy kryptoměn vezmi z hrot.org/contact.html nebo ze `SUPPORT` v `js/app.js` v Soustu.
- Zprávy commitů piš česky. README česky a podrobně, jako má Sousto.

## 7. Později (ne teď)
- Karta Panve na hrot.org v sekci Development → Apps, stejně jako má Sousto (repozitář qrust44/qrust44.github.io). Po každé změně webu se v jeho `sw.js` mění `V` na `hrot-` a 8 náhodných hex znaků.
- Na straně Sousta přijímat `#recipe=` (kapitola 4).

## 8. Soubory loga
Jsou i jako přílohy: `logo-na-svetlem.svg`, `logo-na-paprice.svg`, `logo-na-tmavem.svg` a `ikona.svg`. Kdyby přílohy nešly, níž je logo na světlém pozadí a ikona. Ostatní varianty loga vzniknou jen změnou barev podle kapitoly 5.

Logo na světlém pozadí:
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -566 2868 761" role="img" aria-label="panev"><path fill="#1F1A17" fill-rule="evenodd" d="M0,-264H156V107a78,78 0 0,1 -156,0zM78,71a36,36 0 1,0 0.01,0z"/><circle cx="292" cy="-264" r="292" fill="#1F1A17"/><circle cx="292" cy="-264" r="146" fill="#F7F1E8"/><circle cx="292" cy="-264" r="74" fill="#FFC23A"/><path fill="#1F1A17" d="M764 14Q720 14 686-3.5Q652-21 633-54.5Q614-88 614-136Q614-181 631.5-210.5Q649-240 682.5-257.5Q716-275 763-286.5Q810-298 870-307Q899-312 918.5-316.5Q938-321 948-331Q958-341 958-360Q958-385 940-403Q922-421 882-421Q854-421 831.5-411Q809-401 793-382Q777-363 769-336L627-378Q640-420 663.5-451Q687-482 720-502.5Q753-523 795.5-532.5Q838-542 886-542Q966-542 1016.5-516.5Q1067-491 1091.5-437.5Q1116-384 1116-300L1116-219Q1116-183 1117.5-146.5Q1119-110 1121.5-73.5Q1124-37 1128 0L986 0Q982-23 978-55.5Q974-88 972-122L953-122Q939-84 912.5-52.5Q886-21 848.5-3.5Q811 14 764 14M837-100Q855-100 873.5-106.5Q892-113 909-124.5Q926-136 940-153Q954-170 961-190L959-253Q950-248 939-245Q916-238 892.5-234Q869-230 846.5-225.5Q824-221 806.5-214Q789-207 779-195Q769-183 769-162Q769-134 788-117Q807-100 837-100M1356 0L1195 0L1195-528L1325-528L1327-373L1347-373Q1360-429 1384-467Q1408-505 1445-523.5Q1482-542 1532-542Q1625-542 1673.5-477Q1722-412 1722-270L1722 0L1560 0L1560-252Q1560-334 1536.5-371.5Q1513-409 1467-409Q1429-409 1404.5-386Q1380-363 1368-325Q1356-287 1356-240M2049 14Q1983 14 1931-3.5Q1879-21 1842.5-55Q1806-89 1787-139Q1768-189 1768-254Q1768-317 1786.5-370Q1805-423 1839.5-461.5Q1874-500 1924.5-521Q1975-542 2038-542Q2102-542 2150.5-521.5Q2199-501 2230.5-461Q2262-421 2277-363.5Q2292-306 2287-232L1923-229Q1928-168 1958-138Q1993-101 2048-101Q2075-101 2093-108.5Q2111-116 2122.5-127.5Q2134-139 2140.5-153Q2147-167 2151-180L2291-150Q2283-113 2265.5-83Q2248-53 2218.5-31Q2189-9 2147.5 2.5Q2106 14 2049 14M1927-313L2140-315Q2140-340 2132-359Q2119-390 2094-404.5Q2069-419 2040-419Q2005-419 1978.5-400Q1952-381 1937-345Q1931-331 1927-313M2686 0L2464 0L2291-527L2470-527L2570-126L2587-126L2689-527L2860-527"/></svg>
```

Ikona 512 × 512:
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs><clipPath id="c512"><rect width="512" height="512" rx="0"/></clipPath></defs><g clip-path="url(#c512)"><rect width="512" height="512" fill="#E4572E"/>
<g transform="translate(209.9 225.3) rotate(35)"><rect x="0" y="-32.1" width="512" height="64.2" fill="#1F1A17"/><circle r="169.0" fill="#1F1A17"/><circle r="140.2" fill="#FFF8EC"/><circle r="50.7" fill="#FFC23A"/></g></g></svg>
```

## 9. Jak začít
1. Ulož tenhle dokument do repozitáře jako `docs/zadani.md`, SVG soubory dej do `brand/` a založ `CLAUDE.md` s pravidly z kapitoly 6.
2. Než začneš psát kód, krátce mi shrň plán první verze a zeptej se na to, co z tohohle dokumentu nejde rozhodnout.
