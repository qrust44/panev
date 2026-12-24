# Pravidla (stejná jako v qrust44/hrot a v Soustu)

- **Podpora:** kdekoli jsou vedle sebe možnosti podpory (Buy Me a Coffee, Liberapay, kryptoměny), je **Buy Me a Coffee vždy první**, Liberapay až za ním. Platí pro web, aplikaci, texty do obchodů i výčty v textu. Pořadí v okně podpory: Buy Me a Coffee (https://buymeacoffee.com/hrot), Liberapay (https://liberapay.com/qRust44/), Bitcoin, Lightning, Monero.
- **Tlačítko podpory:** vždy „♥ Support me“ / „♥ Podpoř mě“ a okno „Support me“ / „Podpoř mě“, nikdy s názvem projektu („Podpořit Panev“ ne).
- **Autoři:** „Made by ⭐ Hrot and Claude“ s hvězdou Hrotu a odkazem na hrot.org, vedle tlačítko podpory.
- **Značka Hraz:** vždy „Hraz“ / „HRAZ“, nikdy „Hráz“.
- **Značka Panev:** vždy „Panev“ / „panev“ / „PANEV“, nikdy „Pánev“. Česky se neskloňuje („v aplikaci Panev“, ne „v Panvi“).
- **Bitcoin adresa:** jediná veřejná on-chain Bitcoin adresa Hrota je `bc1q2ad3wgwvg7n7gvlhqsx9dcuwp743g20n052qwy`. Platí všude. Žádná jiná (ani dřívější) Bitcoin adresa se nikde nesmí objevit.
- **Verze a stav v patičce:** u každého Hrotova vlastního projektu (hrot.org, Hraz, Sousto, Panev, Kujon i každý nový; ne u webů pro jiné lidi) je na výchozí stránce dole u patičky „Made by Hrot and Claude“ vždy řádek s **nejnovější verzí** a **odkazem na GitHub**. **Stav se píše jen u toho, co ještě není vydané** (např. „V přípravě“, „Tahle verze teprve míří do obchodů“). U vydaného projektu tam není nic navíc, ani „V provozu“ / „Live“, jen „Verze X.Y“. Pořadí v patičce: vlevo autoři s pixelovou hvězdou, uprostřed podpora, vpravo verze a kód. Při každém vydání verzi i stav hned aktualizovat, ať tam nikdy není nic zastaralého. Kde to je: hrot.org `SITE_VER` a `SITE_STATE` v `symbol.js` (datum poslední změny); Sousto a Panev `VERSION` + `STATE` (`verHTML`, prázdný `STATE` = vydáno); Kujon `VERSION` + `STATE` v `js/ui.js`, patička v `js/support.js`; Hraz `demo/version.js` (z buildu) + texty `state` v `index.html`. Každý projekt má navíc v kořeni `version.json` (`version`, `state`: `live` / `in-store` / `store-pending` / `prep`, `updated` RRRR-MM-DD), ze kterého čte stránka hrot.org/projects.html; při vydání ho aktualizovat taky (Hrazu ho píše `node build.mjs`, stav `in-store` se mění ručně). Nový projekt přidat i na projects.html.
- **Commity** česky. **README** česky a podrobně (jako u Sousta).

# Pro práci na aplikaci Panev

- Čisté HTML, CSS a ES moduly, žádný build ani framework. Spouští se z jakéhokoli statického serveru (`python3 -m http.server`).
- Při **každé** změně souborů zvýšit `V` v `sw.js`; nový soubor přidat i do `CORE` v `sw.js`.
- Barvy jen ze značky (viz README, „Identita“). **Žádná zelená.** Žloutek `#FFC23A` jen na žloutek v logu a na minutky.
- Recepty v knihovně jsou **vlastní texty**, ne převzaté z webů nebo kuchařek. Hodnocení se nevymýšlí: hvězdičky dává jen uživatel sám sobě.
- Propojení se Soustem je jednosměrné odkazem `#recipe=` (formát v README). Sousto ho čte od verze 1.11.0 (`readRecipeLink` v qrust44/sousto). Při změně formátu upravit obě aplikace a oba README, staré odkazy musí dál fungovat.
- Před commitem: `node tools/check-recipes.mjs` a se spuštěným serverem `node tools/e2e.cjs`, `node tools/e2e2.cjs`, `node tools/overflow.cjs`, `node tools/share.cjs`, `node tools/backup.cjs`, `node tools/push.cjs`, `node tools/community.mjs`, `node tools/match.cjs`, `node tools/features.cjs`, `node tools/shoppick.cjs`, `node tools/searchcats.cjs`, `node tools/photos.cjs`, `node tools/pphotos.cjs`, `RUNS=4 node tools/chaos.cjs 150` (crash test, náhodné klikání a poškozená data) a bez serveru `node tools/find-eval.mjs` (při změně hledání v `js/find.js` musí projít).
- Recepty od lidí (`js/people.js`, Worker `panev-community`): po změně sdílení nebo hlasování pustit i `node tools/people.cjs` (zkouší živý server, zapíše a stáhne jeden testovací recept).
- Každá nová funkce, která něco přidává do aplikace, má svůj přepínač v Nastavení → Funkce (`FEATS` v `js/core.js`) a vypnutá úplně zmizí.
- Server minutek (`server/timers.js`, Worker `panev-push`) dostává jen náhodné id minutky a čas. Texty upozornění zůstávají v telefonu (`pushmsg`). Tak to musí zůstat.
- **Kontrola před pushem:** spustit `python3 tools/check.py` a opravit, co najde. Totéž pouští GitHub Actions při každém pushi (`.github/workflows/check.yml`); červený křížek u commitu na GitHubu znamená, že je něco rozbité.
- **Fotky jídel** (`data/photos.js`, `img/r/`): jen z Wikimedia Commons pod volnou licencí (CC0, volné dílo, CC BY, CC BY-SA), nikdy generované. U každé autor, licence a název souboru, aplikace je ukazuje pod fotkou. Obrázky nejsou v `CORE`, ukládají se až při zobrazení (`panev-img`).
