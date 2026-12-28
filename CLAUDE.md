# Pravidla (stejná jako v qrust44/hrot a v Soustu)

- **Autoři:** „Made by ⭐ Hrot and Claude“ s hvězdou Hrotu a odkazem na hrot.org, vedle tlačítko podpory.
- **Značka Panev:** vždy „Panev“ / „panev“ / „PANEV“, nikdy „Pánev“. Česky se neskloňuje („v aplikaci Panev“, ne „v Panvi“).
- **Commity** česky. **README** česky a podrobně (jako u Sousta).

# Pro práci na aplikaci Panev

- Čisté HTML, CSS a ES moduly, žádný build ani framework. Spouští se z jakéhokoli statického serveru (`python3 -m http.server`).
- Při **každé** změně souborů zvýšit `V` v `sw.js`; nový soubor přidat i do `CORE` v `sw.js`.
- Barvy jen ze značky (viz README, „Identita“). **Žádná zelená.** Čtyři barvy mají pevné role: **Paprika** = záhlaví a hlavní akce, **Žloutek** = vybrané, zapnuté nebo právě teď, **Litina** = text, pevné plochy a vaření, **bílá** = podklad; jinak jen jejich odstíny. Nové obrazovky dostanou záhlaví s kresbou z kuchyně (`headHTML(…, druh)`, kresby `ART` v `js/art.js`; pánev je hlavní, ale ne všude), volby piktogram a prázdné stránky pánev (`emptyPan`). Styly psát přes role v `:root` a `[data-theme=dark]`, nekopírovat do `prefers-color-scheme`.
- Recepty v knihovně jsou **vlastní texty**, ne převzaté z webů nebo kuchařek. Hodnocení se nevymýšlí: hvězdičky dává jen uživatel sám sobě.
- Propojení se Soustem je jednosměrné odkazem `#recipe=` (formát v README). Sousto ho čte od verze 1.11.0 (`readRecipeLink` v qrust44/sousto). Při změně formátu upravit obě aplikace a oba README, staré odkazy musí dál fungovat.
- Před commitem: `node tools/check-recipes.mjs` a se spuštěným serverem `node tools/e2e.cjs`, `node tools/e2e2.cjs`, `node tools/overflow.cjs`, `node tools/share.cjs`, `node tools/backup.cjs`, `node tools/push.cjs`, `node tools/community.mjs`, `node tools/match.cjs`, `node tools/features.cjs`, `node tools/pantry.cjs`, `node tools/shoppick.cjs`, `node tools/searchcats.cjs`, `node tools/photos.cjs`, `node tools/pphotos.cjs`, `node tools/everyday.cjs`, `RUNS=4 node tools/chaos.cjs 150` (crash test, náhodné klikání a poškozená data) a bez serveru `node tools/find-eval.mjs` (při změně hledání v `js/find.js` musí projít).
- Recepty od lidí (`js/people.js`, Worker `panev-community`): po změně sdílení nebo hlasování pustit i `node tools/people.cjs` (zkouší živý server, zapíše a stáhne jeden testovací recept).
- **Vzhled a pohodlí na prvním místě:** u každé změny hlídat, aby aplikace zůstala kompaktní, čistá a hezká a aby se jí nehorší používat. Nová věc nesmí zabírat zbytečné místo ani přidávat kroky; co je potřeba jen chvíli, se ukáže jen tehdy (jako rychlé kategorie jen při hledání). Před commitem změnu prohlédnout na snímku telefonu (světlý i tmavý vzhled).
- **Testy nesmí psát na živý server** (`panev-community`): každý `newContext` v `tools/*.cjs` obalit `noLive` z `tools/nolive.cjs` (hlídá to `tools/check.py`). Výjimka je jen `tools/people.cjs`, který po sobě uklidí.
- Každá nová funkce, která něco přidává do aplikace, má svůj přepínač v Nastavení → Funkce (`FEATS` v `js/core.js`) a vypnutá úplně zmizí.
- Server minutek (`server/timers.js`, Worker `panev-push`) dostává jen náhodné id minutky a čas. Texty upozornění zůstávají v telefonu (`pushmsg`). Tak to musí zůstat.
- **Kontrola před pushem:** spustit `python3 tools/check.py` a opravit, co najde. Totéž pouští GitHub Actions při každém pushi (`.github/workflows/check.yml`); červený křížek u commitu na GitHubu znamená, že je něco rozbité.
- **Fotky jídel** (`data/photos.js`, `img/r/`): jen z Wikimedia Commons pod volnou licencí (CC0, volné dílo, CC BY, CC BY-SA), nikdy generované. U každé autor, licence a název souboru, aplikace je ukazuje pod fotkou. Obrázky nejsou v `CORE`, ukládají se až při zobrazení (`panev-img`). **Fotka musí sedět ke štítkům receptu:** u vegetariánského žádné maso ani ryba, u veganského ani vejce, sýr, jogurt nebo smetana, u receptu bez lepku žádný chleba, placky ani těstoviny z pšenice, a nic, co v receptu není (jiné jídlo, přílohy navíc). Při přidávání fotek je projít po skupinách podle štítků (veganské, vegetariánské, bez mléka, bez lepku, nízkosacharidové).

<!-- společná pravidla: začátek (zdroj je qrust44/hrot tools/rules/shared.md; měnit tam a zkopírovat do všech projektů) -->
## Společná pravidla všech Hrotových projektů

Platí pro hrot.org, Sousto, Panev, Hraz, Kujon, Unruled i každý nový projekt (ne pro weby dělané pro jiné lidi).

- **Podpora:** kdekoli jsou vedle sebe možnosti podpory, je **Buy Me a Coffee vždy první**, Liberapay až za ním. Pořadí v okně podpory: Buy Me a Coffee (https://buymeacoffee.com/hrot), Liberapay (https://liberapay.com/qRust44/), Bitcoin, Lightning, Monero. Platí pro web, aplikace, rozšíření, texty do obchodů i výčty v textu.
- **Tlačítko podpory:** vždy „♥ Support me“ / „♥ Podpoř mě“ a okno „Support me“ / „Podpoř mě“, nikdy s názvem projektu („Support Hraz“, „Podpořit Sousto“ ne). Vzhled tlačítka zůstává podle projektu.
- **Texty v okně podpory** (všude stejné, jen název projektu se mění):
  - úvod: „{Projekt} is free, without ads or a subscription, and it stays that way. If it helps you, you can chip in. Thank you!“ / „{Projekt} je zdarma, bez reklam a předplatného, a tak to i zůstane. Jestli ti pomáhá, můžeš přispět. Díky!“ (u hry místo „If it helps you“ / „Jestli ti pomáhá“: „If you enjoy it“ / „Jestli tě baví“)
  - Buy Me a Coffee: „A one-off tip by card, in a couple of clicks.“ / „Jednorázové spropitné kartou, na pár kliknutí.“, tlačítko „☕ Buy me a coffee“ / „☕ Kup mi kafe“
  - Liberapay: „Pay by card. Liberapay is open source and takes no cut of its own.“ / „Platba kartou. Liberapay je open source a nebere si vlastní provizi.“, tlačítko „♥ Donate“ / „♥ Přispět“
  - Bitcoin: „On-chain, native SegWit address.“ / „Přímo na blockchainu (on-chain), nativní SegWit adresa.“
  - Lightning (BOLT12): „A reusable Lightning offer. Fast and cheap.“ / „Opakovaně použitelná platební nabídka (offer) přes Lightning. Rychlé a levné.“
  - Monero: „Private by default: amounts and addresses stay hidden.“ / „Soukromé už z principu: částky i adresy zůstanou skryté.“
  - kopírování: „Copy“ / „Kopírovat“
- **Adresy pro dary:** jediná veřejná on-chain Bitcoin adresa je `bc1q2ad3wgwvg7n7gvlhqsx9dcuwp743g20n052qwy`; žádná jiná (ani dřívější) se nikde nesmí objevit. Lightning nabídka (BOLT12, `lno1zrxq8pjw…`) a Monero adresa (`88o72i7Kh4nX…`) jsou ve všech projektech stejné jako na hrot.org.
- **Jazyky:** všechno je anglicky i česky. V přepínači jazyka je **angličtina vždy první** („English | Čeština“, „EN | CS“), češtinu zapne první spuštění podle jazyka telefonu nebo prohlížeče.
- **Značka Hraz:** rozšíření se jmenuje vždy „Hraz“ / „HRAZ“, nikdy „Hráz“ (ani česky). Slovo „hráz“ s diakritikou je jen podstatné jméno pro stavbu.
- **Patička výchozí stránky:** vlevo „Made by ★ Hrot and Claude“ (česky „Vytvořili ★ Hrot a Claude“) s pixelovou hvězdou `hrot-star.svg` a odkazem na hrot.org, uprostřed tlačítko podpory, vpravo verze a „Code on GitHub“ / „Kód na GitHubu“. Cokoli dalšího (soukromí, kontakt, zdroje dat) na řádku pod tím, menším písmem. Na mobilu a v úzkém panelu (třeba úvod Unruled) všechno pod sebou, zarovnané vlevo. Výjimka: hrot.org má vlastní patičku („Built by Hrot and Claude“, „Version …“ a odkazy, bez stavu).
- **Verze a stav:** v patičce je vždy **nejnovější verze**. **Stav se píše jen u toho, co ještě není vydané** („In development“ / „Ve vývoji“, „This version is on its way to the stores“ / „Tahle verze teprve míří do obchodů“); u vydaného jen „Version X.Y“ / „Verze X.Y“. Uvnitř aplikace nebo rozšíření (Nastavení, Přehled) je dole jen „Version X.Y.Z“ / „Verze X.Y.Z“, číslo z jednoho zdroje. Při každém vydání hned aktualizovat:
  - verzi v kódu: Sousto `VERSION` + `STATE` v `js/app.js`, Panev v `js/core.js` (prázdný `STATE` = vydáno); Kujon `VERSION` + `STATE` v `js/ui.js`; Hraz `manifest.base.json` → `node build.mjs` (píše `demo/version.js` i `version.json`), texty `state` v `index.html`; Unruled `package.json` a `version.json`; hrot.org `SITE_VER` v `symbol.js` (datum poslední změny),
  - cache service workeru (`sw.js`),
  - `version.json` v kořeni projektu (`version`, `state`: `live` / `in-store` / `store-pending` / `prep` / `in-development`, `updated` RRRR-MM-DD).
  - čísla, která o projektu píše hrot.org, jsou ve `version.json` v `facts` (Panev počet receptů, Sousto potraviny, jídla z řetězců a produkty, Hraz dřeva, dekorace a fáze, Unruled vlastnosti, skupiny, rysy a činnosti). Kontrola projektu hlídá, že sedí s kódem; když přibude recept, dřevo nebo činnost, oprav `facts` (Hraz je zapíše sám přes `node build.mjs`). Na hrot.org je pak přepíše stejná Action jako verze.
  Stránka hrot.org/projects.html čte `version.json` živě a GitHub Action v qrust44/hrot (`.github/workflows/versions.yml`) každé tři hodiny přepíše čísla i do HTML, takže tam není potřeba nic dělat ručně. Popisy novinek na hrot.org/web-development.html se ale píšou ručně. Nový projekt přidat na projects.html i web-development.html.
- **Změna patří vždy na oba weby:** při každé viditelné změně projektu (vzhled, barvy, ovládání, nová funkce) se ve stejném kroku, bez připomínání, upraví i **web projektu** (úvodní stránka, obrázky, ikony, `store/` snímky, případné další stránky) a **hrot.org** (snímky a logo v `assets/projects/<projekt>/`, popis na web-development.html, číslo na projects.html, zápis v changelog.html + `python3 tools/feed/make.py`, `V` v sw.js). Obojí commitnout a pushnout.
<!-- společná pravidla: konec -->
