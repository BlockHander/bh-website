// Slide-level detail layer for module `bevezetes` — Lessons
// Sources: Molvil_15_szerves_bevezeto-2021.pdf (slides 1–20), Szerves ea.pdf (slides 1–19, 44–55)

export const LESSON_DETAIL = {
  "bev-rep": {
    blocks: [
      {
        t: "h",
        text: "Miért létkérdés a pontos szerkezeti reprezentáció? A TIC10 története (2014)",
        ref: "Molvil_15 · 2. dia",
      },
      {
        t: "p",
        text: "A szerves kémiai reprezentáció nem puszta formalizmus, hanem kísérleti, ipari és jogi szempontból is kritikus kérdés. Az előadás nyitó esettanulmánya a **TIC10** (ONC201) rákellenes gyógyszerjelölt 2014-es esete: az eredeti, 1970-es évekbeli szintetikus leírás alapján szabadalmaztatott triciklusos szerkezetet független eljárással újból előállítva kiderült, hogy az **biológiailag inaktív**. A tényleges szintézis során valójában egy eltérő gyűrűkondenzációjú izomer (az alsó szerkezet a dián) keletkezett, amely valóban erős rákellenes hatású volt — ezt végül a hibát feltáró kutatócsoport szabadalmaztatta.",
      },
      {
        t: "p",
        text: "A két szerkezet azonos összegképletű és szinte azonos gyűrűvázú (egy benzil- és egy 2-metilbenzil-csoporttal szubsztituált triciklusos imidazo-pirido-pirimidinon származék), mégis a két gyűrű kapcsolódási rendjének (konstitúciójának) eltérése döntötte el a biológiai aktivitást és juttatta az ígéretes hatóanyagot beláthatatlan szabadalmi jogvitába. Az előadás tanulsága: **mindig ellenőrizzük, pontosan milyen molekula van a kezünkben!**",
      },
      {
        t: "h",
        text: "Elvárások egy jó molekuláris leíró rendszerrel szemben",
        ref: "Molvil_15 · 3. dia",
      },
      {
        t: "p",
        text: "A kémiai reprezentáció alapelve: **minden leírás a valóság valamilyen modelljének felel meg**. A síkba rajzolt szerkezeti képlet ugyan a kémikusok elsődleges, intuitív nyelve („a” reprezentáció), de adatbázisokban, szöveges keresésben, gépi feldolgozásban és nagy makromolekuláknál sokszor nem praktikus. Egy korszerű leíró rendszerrel szemben az előadás **hat elvárást** fogalmaz meg:",
      },
      {
        t: "ol",
        items: [
          "**Informativitás:** a leírás maga hordozza a molekula felépítésére (atomok, kötések, funkciós csoportok) vonatkozó lényegi információkat.",
          "**Egyértelműség (leírás → 1 vegyület):** egy adott névből vagy kódsorozatból pontosan egyetlen molekulaszerkezet legyen visszaállítható.",
          "**Egyediség (vegyület → 1 leírás):** ideális esetben minden vegyülethez egyetlen kanonikus (kitüntetett) azonosító tartozzon, így kizárható a duplikáció az adatbázisokban.",
          "**Jól definiált (algoritmizálható) szabályrendszer:** a kódolás és dekódolás egzakt, gépileg is végrehajtható lépésekből álljon.",
          "**Valósághűség:** a rendszer legyen képes a vegyületről meglévő kémiai tudásunkat (izotópok, töltések, sztereokémia, tautoméria) hűen visszaadni.",
          "**Számítógépes támogatás:** könnyű tárolás, indexelés, kereshetőség és programozói interfész (API).",
        ],
      },
      {
        t: "p",
        text: "A gyakorlatban három elterjedt rendszer tölti be ezt a szerepet: a **IUPAC szabályos nevezéktan**, a **SMILES** és az **InChI**.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori vizsgahiba az **egyértelműség** és az **egyediség** felcserélése! Egyértelműség = egy kódból csak egy molekula rajzolható (a normál SMILES ezt teljesíti). Egyediség = egy molekulának csak egyetlen kódja létezik (a normál SMILES ezt NEM teljesíti, mert például az etanol írható `CCO`, `OCC` vagy `C(O)C` formában is — egyediséget csak a kanonikus SMILES vagy az InChI biztosít).",
      },
      {
        t: "h",
        text: "A három rajzos modell: teljes Lewis-, gyökcsoportos és vonalas képlet",
        ref: "Molvil_15 · 4–6. dia (Wade 1-2 és 1-4 táblázat)",
      },
      {
        t: "p",
        text: "A molekulaszerkezet papíron három, fokozatosan tömörülő modellben ábrázolható. A **teljes Lewis-képlet** minden atomot, minden kovalens kötést és minden nemkötő elektronpárt kiír — ez elengedhetetlen reakciómechanizmusok (elektronpár-eltolódások) és rezonanciaszerkezetek megértéséhez, de már egy hexánnál vagy gyűrűs vegyületnél is zsúfolt. A **gyökcsoportos (kondenzált) képlet** összevonja a szénatomokhoz kapcsolódó hidrogéneket, elhagyja az egyszeres kötéseket és ismétlődő csoportokat zárójelbe von (`(CH₃)₃CH`, `CH₃(CH₂)₄CH₃`). A **vonalas (váz-, angolul line–angle) képlet** cikkcakkos töröttvonallal ábrázolja a szénvázat: minden csúcspont és vonalvég egy szénatom, a C–H kötések implicitek (a szén négy vegyértékéig), viszont a heteroatomokat (`O`, `N`, `S`, halogének) és a **heteroatomhoz közvetlenül kötött hidrogéneket** (`–OH`, `–NH₂`, `–COOH`) mindig kötelező kiírni.",
      },
      {
        t: "table",
        caption: "A Molvil_15 4–6. dián szereplő mintavegyületek (Wade 1-2 és 1-4 táblázat)",
        head: ["Vegyület", "Gyökcsoportos képlet", "Vonalas / Lewis sajátosság"],
        rows: [
          ["Etán", "`CH₃CH₃`", "Lewis-ben 6 C–H és 1 C–C kötés; vonalasan egyetlen szakasz"],
          ["Izobután (2-metilpropán)", "`(CH₃)₃CH`", "Központi CH köré három metilág; elágazás zárójellel összevonva"],
          ["n-Hexán", "`CH₃(CH₂)₄CH₃`", "6 csúcsból/végpontból álló cikkcakk vonal (5 szakasz)"],
          ["Dietil-éter", "`CH₃CH₂OCH₂CH₃` vagy `(CH₃CH₂)₂O`", "Lewis-képletben az oxigénen 2 nemkötő elektronpár"],
          ["Etanol", "`CH₃CH₂OH`", "Az `–OH` oxigénjén 2 nemkötő pár, a H kiírva"],
          ["Izopropil-alkohol (propán-2-ol)", "`(CH₃)₂CHOH`", "A középső C-n áll az `–OH` csoport"],
          ["Dimetil-amin", "`(CH₃)₂NH`", "A nitrogénen 1 nemkötő elektronpár és 1 explicit H"],
          ["Hex-2-én", "`CH₃CH=CHCH₂CH₂CH₃`", "A 2. és 3. szénatom között párhuzamos kettős vonal"],
          ["Hexán-3-ol", "`CH₃CH₂CH(OH)CH₂CH₂CH₃`", "A 3. csúcsról leágazó `–OH` csoport"],
          ["Ciklohex-2-én-1-on", "gyűrűs kondenzált képlet", "Hatszög, 1-es csúcson `=O`, 2–3 között gyűrűn belüli kettős vonal"],
          ["2-Metilciklohexán-1-ol", "gyűrűs kondenzált képlet", "Hatszög `–OH`-val és a szomszédos csúcson `–CH₃` (vagy puszta vonalvég)"],
          ["Nikotinsav (niacin, B₃-vitamin)", "piridingyűrű + `–COOH`", "Aromás 6-tagú gyűrű 1 gyűrűs N-nel (nemkötő párral) és 3-as helyzetű `–COOH`-val"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért cikkcakkos (kb. 120°-os szögű) a vonalas képlet? Mert a telített sp³ szénatomok 109,5°-os tetraéderes lánca síkba vetítve cikkcakk alakot ad, az sp² láncok pedig valóságosan is 120°-osak. Egyedül a hármas kötésű sp szénatomokat (`–C≡C–`) illik lineárisan (180°-ban) rajzolni.",
      },
      {
        t: "h",
        text: "SMILES alapelvei: atomok, implicit hidrogének, töltések és izotópok",
        ref: "Molvil_15 · 7–9. dia",
      },
      {
        t: "p",
        text: "A **SMILES** (*Simplified Molecular-Input Line-Entry System*, David Weininger, 1986) a molekula topológiáját (kötésgráfját) egyetlen ASCII karakterláncba kódolja. Gyakorlás után gyorsabban gépelhető be vele egy összetett szerkezet, mint amennyi idő alatt egérrel lerajzolnánk. Az alapszabályok: a szomszédos atomokat vegyjelükkel egymás mellé írjuk; az organikus részhalmaz (B, C, N, O, P, S, F, Cl, Br, I) atomjait szögletes zárójel nélkül írva a rendszer automatikusan annyi **implicit hidrogénnel** telíti, amennyi a legkisebb normál vegyértékük eléréséhez szükséges (C: 4, N: 3, O: 2, S: 2, halogének: 1).",
      },
      {
        t: "p",
        text: "Minden ettől eltérő tulajdonságot — elektromos töltést, szokatlan vegyértéket, hidrogénmentes elemi állapotot, megadott tömegszámú izotópot vagy ismeretlen atomot — **szögletes zárójel `[...]`** használatával kell megadni. A szögletes zárójel kikapcsolja az implicit hidrogén-kiegészítést! Szintaxisa belül: `[tömegszám][vegyjel][H-szám][töltés]`.",
      },
      {
        t: "table",
        caption: "SMILES atom-, töltés- és izotópjelölések (Molvil_15 · 8–9. dia)",
        head: ["SMILES kód", "Vegyület / részecske", "Szabály és magyarázat"],
        rows: [
          ["`[S]`", "Elemi kénatom (0 H)", "Szögletes zárójelben az alapértelmezett H-szám 0, töltés 0, tömeg nincs megadva"],
          ["`S`", "Hidrogén-szulfid (`H₂S`)", "Zárójel nélkül a kén legkisebb normál vegyértéke 2 → 2 implicit H"],
          ["`Cl`", "Hidrogén-klorid (`HCl`)", "A klór legkisebb normál vegyértéke 1 → 1 implicit H"],
          ["`C`", "Metán (`CH₄`)", "A szén normál vegyértéke 4 → 4 implicit H"],
          ["`[OH-]` vagy `[OH-1]`", "Hidroxidion (`OH⁻`)", "Töltésszám hiányában a töltés egységnyi (`+` = `+1`, `-` = `-1`)"],
          ["`[NH4+]`", "Ammóniumion (`NH₄⁺`)", "Explicit 4 H és `+1` töltés szögletes zárójelben"],
          ["`[Fe+2]` vagy `[Fe++]`", "Vas(II)ion (`Fe²⁺`)", "A töltésjel ismételhető (`++` = `+2`)"],
          ["`[235U]`", "Urán-235 izotóp", "A vegyjel előtti egész szám tömegszámként értelmezett"],
          ["`[2H]O[2H]`", "Deutérium-oxid (`D₂O`, nehézvíz)", "A deutérium 2-es tömegszámú hidrogénizotópként (`[2H]`)"],
          ["`[*+2]`", "Ismeretlen +2 töltésű kation", "A `*` ismeretlen (wildcard) rendszámú atomot jelöl"],
        ],
      },
      {
        t: "h",
        text: "Kötések, elágazások és gyűrűzárás a SMILES rendszerben",
        ref: "Molvil_15 · 10–13. dia",
      },
      {
        t: "p",
        text: "A kötések jelölése egyszerű ASCII jelekkel történik: szomszédos alifás atomok között az alapértelmezés az egyszeres kötés (`-`, elhagyható: `CC` = `C-C` etán; `OO` hidrogén-peroxid — a szabály nemcsak szénatomokra érvényes!). A kettős kötés jele `=` (`C=O` vagy `O=C` formaldehid, az atomsorrend nem számít), a hármas kötésé `#` (`C#N` vagy `N#C` hidrogén-cianid; `C#C` etin), az aromás kötésé `:`, míg az aromás sp² atomokat **kisbetűs vegyjellel** írjuk (`c`, `n`, `o`, `s`). Az előadás külön megjegyzi a kisbetűs `cc` (etén) vs `cccc` (butadién) finomságot: noha nem aromás sp² szénatomok között az alapértelmezett kötés lehetne kettős, a konjugált diéneknél ez félrevezető, ezért az etént rendesen `C=C`, a buta-1,3-diént pedig `C=CC=C` formában írjuk.",
      },
      {
        t: "p",
        text: "**Elágazások** jelölésére kerek zárójelet `( )` használunk: a zárójel tartalma a közvetlenül előtte álló atomhoz kapcsolódik, majd a zárójel bezárása után a lánc **nem a zárójel végéhez, hanem a zárójel előtti elágazási ponthoz** kötődik tovább. Egy atomhoz több elágazás is csatlakozhat (`C(F)(F)F` = `FC(F)F` fluoroform; `Cl(=O)(=O)(=O)[O-]` perklorátion), a kötések az elágazáson belülre is kerülhetnek (`CC(C)C(=O)O` izobutánsav), és az elágazások **egymásba ágyazhatók** (`CCCC(C(=O)O)CCC` = 2-propilpentánsav).",
      },
      {
        t: "p",
        text: "**Gyűrűk** leírásakor gondolatban elvágunk minden gyűrűben egy kötést, hogy feszítőfát (elágazó láncot) kapjunk, majd a két elvágott végatom mögé ugyanazt az egyjegyű számot írjuk (`1`, `2`, ...). A szám nem új atom, hanem zárócímke! A gyűrűzáró kötés alapértelmezett típusa megegyezik a normál kötésekkel (`C1CCCCC1` ciklohexán; `c1ccccc1` benzol), kettős kötésnél a `=` bármelyik (vagy mindkét) szám elé kerülhet (`C1=CCCCC1` vagy `C1CCCCC=1` ciklohexén). Egy atomon több gyűrű is záródhat (`c12c(cccc1)cccc2` vagy `c1cc2ccccc2cc1` naftalin), és a már lezárt számjegyek **újra felhasználhatók** egy másik gyűrűhöz (`c1ccccc1c2ccccc2` vagy `c1ccccc1c1ccccc1` bifenil).",
      },
      {
        t: "mono",
        lines: [
          "=== Molvil_15 8., 11–13. dia SMILES-gyűjtemény ===",
          "CCCC                  bután",
          "O=C=O                 szén-dioxid",
          "CC(=O)O               ecetsav",
          "CN(C)C                trimetil-amin",
          "NC(C)C(=O)O           alanin (2-aminopropánsav)",
          "CC(C)C(=O)O           izobutánsav (2-metilpropánsav)",
          "CCCC(C(=O)O)CCC       2-propilpentánsav (egymásba ágyazott elágazás)",
          "O=Cl(=O)(=O)[O-]      perklorátion",
          "C1CCCCC1              ciklohexán",
          "C1=CCCCC1             ciklohexén",
          "c1ccccc1              benzol",
          "c1cc2ccccc2cc1        naftalin (kondenzált gyűrűpár)",
          "c1ccccc1c2ccccc2      bifenil (két külön gyűrű)",
          "COc(c1)cccc1C#N       3-cianoanizol",
          "N1CCN(CC1)C(C(F)=C2)=CC(=C2C4=O)N(C3CC3)C=C4C(=O)O   Ciprofloxacin",
        ],
      },
      {
        t: "example",
        title: "Komplex gyűrűs gyógyszermolekula SMILES-kódolása: 3-cianoanizol és Ciprofloxacin",
        steps: [
          "1. lépés — 3-cianoanizol (`COc(c1)cccc1C#N`): induljunk a metoxicsoporttól (`CO`), amely az aromás gyűrű 1-es szénatomjához (`c`) kapcsolódik. Az 1-es szénen elágazás nyílik `(c1)` a 2-es szénatomra, ahol az `1`-es gyűrűzárás nyit. Ezután a főág az 1-es széntől a másik irányba halad körbe a gyűrűn (`cccc1` = 6, 5, 4, 3-as szénatomok, ahol a `1` bezárja a gyűrűt a 2-es szénhez), végül a 3-as szénhez csatlakozik a nitrilcsoport (`C#N`).",
          "2. lépés — Ciprofloxacin (Molvil_15 · 13. dia, A→B→C→D módszer): a molekulában négy gyűrű van (piperazin, benzol, kinolon, ciklopropil). B lépésben minden gyűrűben pontosan egy kötést vágunk el, és 1, 2, 3, 4 számokkal címkézzük a két-két végpontot.",
          "3. lépés — C és D lépés: a piperazin `N1`-es nitrogénjétől elindulva egyetlen folytonos útvonalon bejárjuk a feszítőfát, minden leágazást zárójelbe téve: `N1CCN(CC1)` (piperazin gyűrű 1-es zárással) → `C(C(F)=C2)=CC(=C2C4=O)` (fluorozott gyűrű 2-es zárással és a 4-es kinolongyűrű karboniljával) → `N(C3CC3)` (ciklopropil 3-as gyűrűvel) → `C=C4C(=O)O` (4-es gyűrű lezárása és karboxilcsoport).",
        ],
        answer: "A 4 gyűrűs Ciprofloxacin hibátlanul leírható egyetlen 50 karakteres SMILES sorral: `N1CCN(CC1)C(C(F)=C2)=CC(=C2C4=O)N(C3CC3)C=C4C(=O)O`.",
      },
      {
        t: "h",
        text: "Az InChI (International Chemical Identifier) réteges felépítése",
        ref: "Molvil_15 · 14–15. dia",
      },
      {
        t: "p",
        text: "Mivel a SMILES-ban ugyanaz a molekula többféleképpen is leírható (nem eleve kanonikus), a **IUPAC** és a **NIST** (*National Institute of Standards and Technology*) 2001-ben elindította az **InChI** (*International Chemical Identifier*) kidolgozását. Célja egy nyílt forráskódú, gyártófüggetlen, valóban **egységes és egyedi** azonosító létrehozása volt. Emberi szemmel nehezebben olvasható, mint a SMILES, viszont adatbázisok (PubChem, ChemSpider, ChemSketch) közötti egyértelmű azonosításra kiváló.",
      },
      {
        t: "p",
        text: "Az InChI **5 rétegben (layers)** tárolja a szerkezeti információkat, a rétegeket és alrétegeket `/` jel és egy azonosító betű választja el (`InChI=1/...`, ahol az `1` a verziószám):",
      },
      {
        t: "ul",
        items: [
          "**1. Főréteg — Konnektivitás:** összegképlet (pl. `C7H6O2`), nehézatom-kapcsolódás (`/c...`) és hidrogénréteg (`/h...`).",
          "**2. Tautoméria / töltés (mobilis hidrogének):** a karboxil- vagy amid/uracil-hidrogének mozgékonyságát közös alrétegben rögzíti (pl. `(H,8,9)` a benzoesav két karboxil-oxigénje között), így az összes tautomer **ugyanazt** az InChI-t kapja (szemben a SMILES-szal, ahol minden tautomer külön kód).",
          "**3. Izotópösszetétel (`/i...`):** csak akkor jelenik meg, ha a természetes izotópeloszlástól eltérő atom van jelen (pl. `/i4+1` a 4-es szénen lévő ¹³C jelölésére).",
          "**4. Sztereokémia (`/t...`, `/m...`, `/s...`, `/b...`):** kettős kötések geometriája és tetraéderes kiralitáscentrumok paritása.",
          "**5. Elektronikus szerkezet / töltés (`/q...`, `/p...`):** össztöltés és protonáltsági állapot (pl. `/p+1` protonált aminocsoportnál).",
        ],
      },
      {
        t: "p",
        text: "Az InChI-generáló algoritmus **3 fő lépésből** áll: **(1) normalizálás** (redundáns, ábrázolásfüggő információk — például Kekulé-kötésrend vagy tautomeria-változat — eltávolítása), **(2) kanonizálás** (egyértelmű, gráfalapú atomazonosító számok hozzárendelése), **(3) szerializálás** (a kanonikus rétegek karakterlánccá alakítása).",
      },
      {
        t: "example",
        title: "InChI rétegek olvasása: benzoesav és ¹³C-jelzett protonált L-glutaminsav",
        steps: [
          "Benzoesav (`InChI=1/C7H6O2/c8-7(9)6-4-2-1-3-5-6/h1-5H,(H,8,9)`): az `1` a verziószám; `C7H6O2` az összegképlet; `/c8-7(9)6-4-2-1-3-5-6` a 7 szén- és 2 oxigénatom (8, 9) kapcsolódási gráfja; `/h1-5H,(H,8,9)` jelzi, hogy az 1–5 aromás szénen 1-1 fix H van, a maradék 1 H pedig mobilis a 8-as és 9-es oxigén között.",
          "L-glutaminsav (`InChI=1/C5H9NO4/c6-3(5(9)10)1-2-4(7)8/h3H,1-2,6H2,(H,7,8)(H,9,10)/p+1/t3-/m0/s1/i4+1`): a főréteg után `/p+1` jelzi a protonált `–NH₃⁺` állapotot; `/t3-/m0/s1` a 3-as kiralitáscentrum abszolút (L) konfigurációját; `/i4+1` pedig azt, hogy a 4-es karboxil-szénatom tömegszáma +1-gyel nagyobb az átlagosnál, azaz ¹³C izotóp!",
        ],
        answer: "A réteges felépítés miatt két adatbázis-rekord már a főréteg (`/c`, `/h`) alapján is összevethető, még akkor is, ha az egyikben nem adták meg a sztereokémiát vagy az izotópot.",
      },
      {
        t: "callout",
        kind: "tip",
        text: "Összehasonlítás a vizsgára: a **SMILES** rövid, ember által könnyen gépelhető, de alapból nem egyedi és expliciten külön kezeli a tautomereket. Az **InChI** embernek nehezen olvasható, de **egyedi (kanonikus)**, réteges és a mobilis hidrogének révén egyesíti a tautomereket (lásd Szerves ea · 93. dia: az uracil három tautomerjének 3 különböző SMILES kódja van, de egyetlen közös InChI-je).",
      },
    ],
  },

  "bev-lewis-rez": {
    blocks: [
      {
        t: "h",
        text: "A Lewis-képletek alappillérei és az atomok gyakori kötésmintázatai",
        ref: "Molvil_15 · 16. dia (Wade Summary táblázat)",
      },
      {
        t: "p",
        text: "A szerves vegyületek elektronszerkezetének első közelítése a **Lewis-féle kötéselmélet**. Az előadás három tömör alapfeltevést emel ki („Lewis-képletek dióhéjban”): **(1) oktett-szabály** (minden második periódusbeli atom — C, N, O, F — nyolc vegyértékelektron, azaz telített s²p⁶ nemesgáz-konfiguráció elérésére törekszik, a H pedig duettet képez), **(2) lokalizált kötések** (minden kovalens kötő elektronpár pontosan két szomszédos atom között helyezkedik el), **(3) egész formális töltések** (minden atom egész töltést hordoz; szerves molekulákban a `−1`, `0`, `+1` értékek reálisak).",
      },
      {
        t: "p",
        text: "A formális töltés gyorsan megállapítható a periódusos rendszer szerinti vegyértékelektronok számából, ha levonjuk belőle a nemkötő elektronok számát és a kovalens kötések (vonalak) számát: `FT = V − (nemkötő e⁻) − (kötések száma)`. Ennek ismeretében a szerves kémiában leggyakoribb öt elemcsoport kötésmintázata azonnal felismerhető a táblázatból.",
      },
      {
        t: "table",
        caption: "Atomok gyakori kötésmintázatai szerves vegyületekben és ionokban (Molvil_15 · 16. dia)",
        head: ["Atom", "Vegyérték e⁻", "Pozitív töltésű (+1)", "Semleges (0)", "Negatív töltésű (−1)"],
        rows: [
          ["**B** (bór)", "3", "— (nem jellemző)", "3 kötés, 0 nemkötő pár (**nincs oktett!**)", "4 kötés, 0 nemkötő pár (`–B⁻–`, teljes oktett)"],
          ["**C** (szén)", "4", "3 kötés, 0 nemkötő pár (karbokation, **nincs oktett!**)", "4 kötés, 0 nemkötő pár", "3 kötés, 1 nemkötő pár (karbanion, teljes oktett)"],
          ["**N** (nitrogén)", "5", "4 kötés, 0 nemkötő pár (pl. `NH₄⁺`)", "3 kötés, 1 nemkötő pár (pl. `NH₃`)", "2 kötés, 2 nemkötő pár (pl. `NH₂⁻`)"],
          ["**O** (oxigén)", "6", "3 kötés, 1 nemkötő pár (pl. `H₃O⁺`)", "2 kötés, 2 nemkötő pár (pl. `H₂O`)", "1 kötés, 3 nemkötő pár (pl. `OH⁻`)"],
          ["**Halogének (F, Cl, Br, I)**", "7", "2 kötés, 2 nemkötő pár (pl. `–Cl⁺–`)", "1 kötés, 3 nemkötő pár (pl. `R–Cl`)", "0 kötés, 4 nemkötő pár (halogenidion, `Cl⁻`)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért nincs oktettje a semleges bórnak és a karbokationnak? A bór csak 3, a karbokation szénatomja pedig egy elektron elvesztése után szintén csak 3 vegyértékelektronnal járul hozzá a kötésekhez, így 3 kovalens kötésben összesen 6 elektron veszi körül őket (üres 2p pálya!). Ez teszi a bórvegyületeket (pl. BF₃) és a karbokationokat rendkívül erős **elektronpár-akceptorokká (Lewis-savakká / elektrofilekké)**.",
      },
      {
        t: "h",
        text: "A Lewis-képletek korlátai és a rezonanciahibrid fogalma",
        ref: "Molvil_15 · 17. dia (Wade 1-9A)",
      },
      {
        t: "p",
        text: "A lokalizált elektronpár-modell ott vall kudarcot, ahol a valódi molekula π- vagy nemkötő elektronjai több atom fölött **delokalizálódnak**. Ha egy molekula elektronszerkezete nagyon rosszul modellezhető egyetlen Lewis-szerkezettel, két választásunk van: vagy kilépünk a Lewis-keretből (molekulapálya-elmélet, MO), vagy a Lewis-nyelven belül **több rezonanciaszerkezettel (rezonáns határszerkezettel)** közelítjük a valóságot.",
      },
      {
        t: "p",
        text: "A dián szereplő mintapélda a `[H₂CNH₂]⁺` (iminiumion). Egyetlen Lewis-képlettel vagy `H₂C⁺–NH₂` (szénen pozitív töltés, nincs oktett, nitrogénen nemkötő pár), vagy `H₂C=N⁺H₂` (kettős kötés, minden atomnak teljes oktettje van, pozitív töltés a nitrogénen) formában rajzolhatnánk. A valóságos molekula — a **rezonanciahibrid** — e két határszerkezet kombinációja (`H₂C(δ⁺)⋯N(δ⁺)H₂`), amelyben a C–N kötés az egyszeresnél rövidebb, és a pozitív töltés megoszlik a szén és a nitrogén között.",
      },
      {
        t: "h",
        text: "Rezonancia vs. kémiai egyensúly — ábrázolástechnikai fogás!",
        ref: "Molvil_15 · 18. dia",
      },
      {
        t: "p",
        text: "Az előadás külön hangsúlyozza: **a rezonanciaszerkezetek nem valódi kémiai átalakulást jelölnek, hanem pusztán ábrázolástechnikai fogások**. A valódi molekula nem ugrál oda-vissza a két rajzolt forma között — ez még akkor is igaz, ha kvantitatívan meg tudjuk becsülni, hogy a két határszerkezet milyen arányú lineáris kombinációja közelíti legjobban a valódi elektroneloszlást.",
      },
      {
        t: "p",
        text: "A 18. dia két klasszikus ábrával teszi világossá a különbséget:",
      },
      {
        t: "ul",
        items: [
          "**Ecetsav disszociációja és az acetátion (`CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺`):** az ecetsav és az acetátion között valódi **kémiai egyensúly** (`⇌`) áll fenn, mert egy proton ténylegesen átlép a vízmolekulára. Ezzel szemben az acetátion két karboxilát-határszerkezete (`CH₃–C(=O)–O⁻ ↔ CH₃–C(O⁻)=O`) között **rezonancia** (`↔`) van: egyetlen szimmetrikus ionról van szó, amelyben mindkét C–O kötés azonos hosszúságú és mindkét oxigén `−1/2` töltést visel.",
          "**Formaldehid (`H₂C=O`) és elektrosztatikus potenciáltérképe (EPM):** a semleges `H₂C=O` határszerkezetben minden atomnak teljes az oktettje és nincs töltésszeparáció (**domináns / major contributor**), míg a töltésszeparált `H₂C⁺–O⁻` szerkezetben a szénnek nincs oktettje (**alárendelt / minor contributor**). Mégis ez a kis súlyú második határszerkezet magyarázza meg a formaldehid EPM-jén látható erős elektronhiányt (kék régió) a szénen, elektrontöbbletet (piros régió) az oxigénen és a jelentős dipólusmomentumot (`μ = 2,3 D`).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A két leggyakoribb ZH-hiba: (1) A rezonanciát kettős egyensúlyi nyíllal (`⇌`) jelölni kétirányú rezonancianyíl (`↔`) helyett. (2) Azt írni, hogy „a két rezonanciaszerkezet gyorsan alakul egymásba” — az a **tautoméria** (ahol egy H-atom ténylegesen átvándorol)! A rezonancia határszerkezetek külön-külön nem léteznek a valóságban.",
      },
      {
        t: "h",
        text: "A rezonanciaszerkezetek öt szigorú szabálya",
        ref: "Molvil_15 · 19–20. dia",
      },
      {
        t: "p",
        text: "A 19–20. dián szereplő öt szabály közül az első három **szerkesztési (érvényességi) feltétel**, míg a **4. és 5. pont a rezonanciaszerkezetek és az ábrázolni kívánt kémiai valóság (energia, stabilitás) kapcsolatáról szól**:",
      },
      {
        t: "ol",
        items: [
          "**Érvényes Lewis-képlet:** minden egyes rezonanciaszerkezetnek önmagában is helyes Lewis-szerkezetnek kell lennie (a második periódus elemei — C, N, O — soha nem léphetik túl az oktettet, azaz nem lehet 5 kötésű szén vagy 5 kötésű nitrogén!).",
          "**Változatlan atommag-pozíciók:** a rezonanciaszerkezetek kizárólag az elektronok (jellemzően π-kötések és nemkötő elektronpárok) elhelyezkedésében különbözhetnek. Az atomok száma, kapcsolódási sorrendje, térbeli helyzete és a **kötésszögek sem** változhatnak!",
          "**Azonos számú párosítatlan elektron:** minden rezonanciaszerkezetben ugyanannyi párosítatlan elektronnak kell lennie (a legstabilabb zárt héjú molekuláknál ez 0 — minden elektron párosított).",
          "**Domináns határszerkezet kiválasztása (energia-szempont):** az a határszerkezet dominál (áll legközelebb a valódi elektroneloszláshoz), amelyiknek a **legalacsonyabb az energiája**. A stabilitás kritériumai sorrendben: (a) teljesüljön az **oktett-szabály** minél több atomon, (b) legyen **minél több kovalens kötés**, (c) a **töltésszeparáció** legyen minimális, (d) ha van negatív töltés, az lehetőleg **nagy elektronegativitású atomon** (`O`, `N`, `S`) helyezkedjen el.",
          "**Rezonancia-stabilizálás:** ha több hasonló energiájú (vagy azonos) határszerkezet írható fel — különösen, ha egy **töltés két vagy több atomon is megoszlik** —, a valódi molekula/ion energiája jelentősen alacsonyabb lesz bármelyik egyedi határszerkezeténél. Ez a **rezonancia-stabilizálás** (pl. karboxilátionban a negatív töltés két oxigénen oszlik meg).",
        ],
      },
      {
        t: "h",
        text: "Allilkation vs. hibás H-áthelyezés és az amidok rezonanciája",
        ref: "Molvil_15 · 19. dia & Szerves ea · 43. dia",
      },
      {
        t: "p",
        text: "A 19. dia szemléletes ellenpéldát mutat a 2. szabályra: az **allilkation** (`[H₂C=CH–CH₂]⁺ ↔ [⁺H₂C–CH=CH₂]`) két ekvivalens rezonanciaszerkezete helyes, mert csak a C=C π-kötés elektronpárja tolódott át, minden C–H kötés érintetlen maradt. Ha viszont a középső szénről áthelyezünk egy hidrogénatomot a szélső szénre, az **NEM rezonancia**, hanem egy másik konstitúciós izomer (átrendeződött kation) — hiszen egy atommag elmozdult.",
      },
      {
        t: "h",
        text: "Mintafeladatok és energetikai háttér: miért stabilizál a delokalizáció?",
        ref: "Molvil_15 · 17–20. dia & Szerves ea · 43. dia",
      },
      {
        t: "example",
        title: "Domináns határszerkezet és rezonancia-stabilizálás: [H₂CNH₂]⁺ és acetamid",
        steps: [
          "1. `[H₂CNH₂]⁺` iminiumion: az `A` szerkezet (`H₂C⁺–NH₂`) 4 kötést tartalmaz, és a szénatomnak csak 6 elektronja van (nincs oktett). A `B` szerkezet (`H₂C=N⁺H₂`) 5 kötést tartalmaz, és MINDEN nehézatoma (C és N) eléri a teljes oktettet. Bár a pozitív töltés a nagyobb elektronegativitású N-en van, az oktett-szabály és a többlet kovalens kötés erősebb szempont → a `B` (`H₂C=N⁺H₂`) a domináns határszerkezet.",
          "2. Acetamid (`CH₃–C(=O)–NH₂`, Szerves ea · 43. dia): az I. határszerkezet semleges (`CH₃–C(=O)–NH₂`, teljes oktett, nincs töltésszeparáció → domináns). A II. határszerkezetben a nitrogén nemkötő párja átfed a karbonilrendszerrel (`CH₃–C(O⁻)=N⁺H₂`, szintén teljes oktett, de töltésszeparált → jelentős súlyú mellékszerkezet, mert a negatív töltés a nagy EN-ű oxigénre kerül!).",
          "3. Következmény az amidokra: a II. határszerkezet részleges C=N kettős kötés-jelleget ad, ezért az amidcsoport **síkalkatú** (gátolt C–N rotáció), rendkívül **stabil** (peptidkötés), és mivel a N nemkötő párja delokalizált, az amidok **nagyon gyenge bázisok** (ellentétben az aminokkal).",
        ],
        answer: "Az oktett-szabály és a töltésdelokalizáció együtt magyarázza a `[H₂CNH₂]⁺` kötésrendjét és az amidok (peptidkötések) kivételes stabilitását és gyenge bázicitását.",
      },
      {
        t: "example",
        title: "Miért erősebb sav az ecetsav (pKₐ ≈ 4,8), mint az etanol (pKₐ ≈ 16)?",
        steps: [
          "1. Az etanol deprotonálásakor keletkező etoxidionban (`CH₃CH₂O⁻`) a negatív töltés egyetlen oxigénatomon lokalizálódik — nincs rezonanciaszerkezete.",
          "2. Az ecetsav deprotonálásakor keletkező acetátionban (`CH₃COO⁻`, Molvil_15 · 18. dia) két pontosan egyenértékű határszerkezet írható fel (`CH₃–C(=O)–O⁻ ↔ CH₃–C(O⁻)=O`), így a negatív töltés két nagy elektronegativitású oxigénatom között egyenlően oszlik meg.",
          "3. Az 5. szabály szerint a töltés delokalizációja erős **rezonancia-stabilizálást** eredményez a konjugált bázisban, ami drasztikusan megkönnyíti a proton leadását (kb. 11 nagyságrenddel erősebb sav!).",
        ],
        answer: "A karboxilátion két ekvivalens rezonanciaszerkezete miatt a karbonsavak sok nagyságrenddel erősebb savak az alkoholoknál.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Kvantummechanikai háttér: miért csökkenti az energiát a delokalizáció? A Heisenberg-féle határozatlansági elv értelmében minél nagyobb térrészben (több atommag fölött) mozoghat szabadon egy elektron, annál kisebb a kinetikus energiája. A rezonanciahibrid energiája ezért **mindig alacsonyabb**, mint a legstabilabb egyedi határszerkezeté — a különbség a rezonanciaenergia.",
      },
    ],
  },

  "bev-hibrid-pol": {
    blocks: [
      {
        t: "h",
        text: "Kötéspolaritás és a kötésdipólus-momentum (μ) kvantitatív leírása",
        ref: "Szerves ea · 44–45. dia (Wade Table 2-1)",
      },
      {
        t: "p",
        text: "Ha két eltérő elektronegativitású atom alkot kovalens kötést, a közös elektronpár eltolódik a nagyobb elektronegativitású atom felé: azon parciális negatív (`δ⁻`), a másikon parciális pozitív (`δ⁺`) töltés alakul ki. Az egyes kötések polaritásának mennyiségi mértéke a **kötésdipólus-momentum (`μ`)**, amely vektoros mennyiség (a `+→` nyíl a pozitív végtől a negatív felé mutat).",
      },
      {
        t: "callout",
        kind: "formula",
        text: "**Dipólusmomentum definíciója (Szerves ea · 44. dia):** `μ = δ × d`, ahol `δ` a dipólus végpontjain lévő töltés nagysága, `d` a töltések távolsága. Mértékegysége a **Debye (D)**: `1 D = 3,34 × 10⁻³⁰ C·m`. Ha egy proton és egy elektron (`1,60 × 10⁻¹⁹ C`) `1 Å` (`10⁻¹⁰ m`) távolságra van egymástól: `μ = 1,60 × 10⁻²⁹ C·m = 4,8 D`. Gyakorlati ökölszabály: `μ (D) = 4,8 × δ (elemi töltésben) × d (Å)`.",
      },
      {
        t: "table",
        caption: "Gyakori kovalens kötések dipólusmomentuma Debye-ben (Szerves ea · 45. dia, Wade Table 2-1)",
        head: ["Kötés (δ⁺ → δ⁻)", "Dipólusmomentum, μ (D)", "Kötés (δ⁺ → δ⁻)", "Dipólusmomentum, μ (D)"],
        rows: [
          ["`C → N`", "0,22 D", "`H → C`", "0,3 D"],
          ["`C → O`", "0,86 D", "`H → N`", "1,31 D"],
          ["`C → F`", "1,51 D", "`H → O`", "1,53 D"],
          ["`C → Cl`", "1,56 D", "`C = O`", "2,4 D"],
          ["`C → Br`", "1,48 D", "`C ≡ N`", "3,6 D"],
          ["`C → I`", "1,29 D", "—", "—"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért nagyobb a `C–Cl` kötés dipólusmomentuma (1,56 D), mint a nagyobb elektronegativitás-különbségű `C–F` kötésé (1,51 D)? Mert `μ = δ × d`! Bár a fluor elektronegatívabb (nagyobb `δ`), a klóratom jóval nagyobb sugara miatt a `C–Cl` kötéshossz (`d`) jelentősen nagyobb, és a szorzat enyhén a `C–Cl` javára billen. Ugyanígy a `C=O` (2,4 D) és a `C≡N` (3,6 D) kiugróan polárisak, mert a könnyen polarizálható π-elektronok is eltolódnak az O és N felé.",
      },
      {
        t: "h",
        text: "Kötéspolaritás ≠ molekula polaritása: térbeli vektorösszegzés",
        ref: "Szerves ea · 45–46. dia",
      },
      {
        t: "p",
        text: "A molekula egészének polaritását (eredő dipólusmomentumát) nem csupán az határozza meg, hogy vannak-e benne poláris kötések, hanem az egyes kötésdipólusok **és a nemkötő elektronpárok dipólusjárulékainak térbeli vektorösszege**! Ha a molekula térbeli szimmetriája miatt a vektorok kiegyenlítik egymást, a molekula poláris kötések ellenére is **apoláris (`μ = 0 D`)** lesz.",
      },
      {
        t: "table",
        caption: "Molekulák eredő dipólusmomentumai a Szerves ea 45–46. és 48. diájáról",
        head: ["Molekula", "Téralkat", "Eredő μ (D)", "Vektorösszegzés és EPM magyarázat"],
        rows: [
          ["Szén-dioxid (`O=C=O`)", "Lineáris (180°)", "**0 D**", "Két egyenlő `C=O` (2,4 D) vektor pontosan ellentétes irányú → kioltják egymást"],
          ["Szén-tetraklorid (`CCl₄`)", "Szabályos tetraéder (109,5°)", "**0 D**", "Négy egyenlő `C–Cl` (1,56 D) vektor tetraéderes szimmetriában kioltja egymást"],
          ["Kloroform (`CHCl₃`)", "Torzult tetraéder", "**1,0 D**", "Három `C–Cl` és egy `H–C` vektor összeadódik a Cl-ok irányába"],
          ["Ammónia (`NH₃`)", "Trigonális piramis (~107°)", "**1,5 D**", "A három `H→N` vektor és a csúcsban álló nemkötő elektronpár egy irányba erősíti egymást"],
          ["Víz (`H₂O`)", "V-alakú (~104,5°)", "**1,9 D** (1,86 D)", "A két `H→O` vektor és a két nemkötő elektronpár összeadódik az O felé"],
          ["Formaldehid (`H₂C=O`)", "Síkháromszög (sp²)", "**2,3 D**", "A két `H→C` vektor és a `C=O` vektor egy irányba mutat"],
          ["Aceton (`(CH₃)₂C=O`)", "Síkháromszög (sp² C=O)", "**2,9 D**", "A `C=O` dipólust a két metilcsoport induktív elektrontolása tovább erősíti"],
          ["Acetonitril (`CH₃–C≡N`)", "Lineáris `C–C≡N` (sp)", "**3,9 D**", "A rendkívül poláris `C≡N` (3,6 D) és a `CH₃→C` vektorok egy egyenes mentén összegződnek"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Klasszikus ZH-csapda: a hallgatók gyakran elfelejtik a **nemkötő elektronpárok** szerepét a dipólusmomentumban, vagy azt állítják, hogy „ha polárisak a kötések, a molekula is poláris”. Mindig hivatkozz a **térszerkezetre** és a **vektorösszegzésre**, és említsd meg a `CO₂` (`μ = 0`) vs. `H₂O` (`μ = 1,9 D`) vagy `CCl₄` (`μ = 0`) vs. `CHCl₃` (`μ = 1,0 D`) párost!",
      },
      {
        t: "h",
        text: "Hibridizáció: sp³ (tetraéder) a metán és az etán példáján",
        ref: "Szerves ea · 52, 54–55. dia",
      },
      {
        t: "p",
        text: "A szénatom alapállapotú elektronkonfigurációja (`1s² 2s² 2p²`) látszólag csak két párosítatlan elektront és merőleges (90°-os) p-pályákat jósolna, miközben a metán (`CH₄`) kísérletileg négy teljesen egyenértékű C–H kötést és **109,5°-os** szabályos tetraéderes szögeket mutat. A megoldás a **hibridizáció**: a szénatom a 2s és mindhárom 2p (`p_x`, `p_y`, `p_z`) atompályáját keveri össze, így **négy egyenértékű sp³ hibridpálya** keletkezik (25% s-jelleg, 75% p-jelleg).",
      },
      {
        t: "p",
        text: "Az sp³ hibridpályák aszimmetrikusak (egy nagy kötő lebeny és egy kis ellentétes fázisú lebeny), ami sokkal erősebb irányított átfedést ad a hidrogén 1s pályájával vagy egy másik szén sp³ pályájával. Az **etán (`CH₃–CH₃`)** szerkezeti adatai az 54. diáról: a két szén sp³ pályájának tengelyirányú átfedéséből hengerszimmetrikus **C–C σ-kötés** jön létre (**1,54 Å**), a C–H kötések hossza **1,10 Å**, a kötésszögek közel tetraéderesek (**109,6°**). Mivel a σ-kötés hengerszimmetrikus a kötéstengelyre, a két metilcsoport elfordulásakor a pályák átfedése változatlan marad — ezért lehetséges a **szabad rotáció** az egyszeres kötések körül (55. dia).",
      },
      {
        t: "h",
        text: "Az sp² hibridizáció kialakulása és összevetése az sp³ állapottal",
        ref: "Molvil_15 & Szerves ea · 52–54. dia, alapismeretek",
      },
      {
        t: "p",
        text: "Kettős kötésű szénatomoknál (alkének, karbonilcsoportok, aromás gyűrűk) a 2s pálya csak **két 2p pályával** (pl. `2p_x` és `2p_y`) hibridizálódik. Így **három egyenértékű sp² hibridpálya** jön létre egy közös síkban, **120°-os** szögekkel (**síkháromszög / trigonális planáris** szimmetria, **33,3% s-jelleg**). A hibridizációból kimaradó egyetlen **hibridizálatlan `2p_z` pálya** merőlegesen áll a síkháromszög síkjára, és a szomszédos sp² atom `2p_z` pályájával oldalsó átfedéssel létrehozza a **π-kötést**.",
      },
      {
        t: "table",
        caption: "Az sp³ és sp² (valamint kitekintésként az sp) hibridállapot összevetése",
        head: ["Tulajdonság", "sp³ hibridizáció", "sp² hibridizáció", "sp hibridizáció (kitekintés)"],
        rows: [
          ["Keveredő pályák", "`2s + 2p_x + 2p_y + 2p_z`", "`2s + 2p_x + 2p_y` (marad `2p_z`)", "`2s + 2p_x` (marad `2p_y`, `2p_z`)"],
          ["Hibridpályák száma és s-jellege", "4 db · 25% s-jelleg", "3 db · 33,3% s-jelleg", "2 db · 50% s-jelleg"],
          ["Térbeli szimmetria és kötésszög", "Tetraéder · 109,5°", "Síkháromszög · 120°", "Lineáris · 180°"],
          ["Kötéstípusok (C-atomnál)", "4 σ-kötés", "3 σ-kötés + 1 π-kötés", "2 σ-kötés + 2 π-kötés"],
          ["Kötés körüli elfordulás", "Szabad (σ hengerszimmetrikus)", "Gátolt (π-kötés felszakadna)", "Lineáris (hengerszimmetrikus π-felhő)"],
          ["Mintavegyület", "Metán (`CH₄`), etán (`1,54 Å`)", "Etén (`H₂C=CH₂`), formaldehid", "Etin (`HC≡CH`), acetonitril"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért rövidebb és erősebb az sp²–sp² σ-kötés, mint az sp³–sp³ σ-kötés? A gömbszimmetrikus `2s` pálya energiája alacsonyabb és átlagos sugara kisebb (közelebb van az atommaghoz), mint a `2p` pályáé. Minél nagyobb egy hibridpálya **s-jellege** (sp³: 25% < sp²: 33,3% < sp: 50%), annál közelebb húzza az elektronokat az atommaghoz, így a kötés tömörebb, rövidebb és erősebb — sőt a szén effektív elektronegativitása is nő ebben a sorrendben!",
      },
      {
        t: "h",
        text: "Térbeli molekulaszerkezetek helyes rajzolása (ék-vonalkázott és Newman-projekció)",
        ref: "Szerves ea · 53, 55. dia",
      },
      {
        t: "p",
        text: "A 3D tetraéderes szénatom síkba rajzolásának szigorú konvenciója van (53. dia): a **sima vonalak** a papír síkjában fekszenek, a **teli ék (wedge)** az olvasó felé mutat ki a síkból, a **szaggatott ék (dash)** pedig az olvasótól távolodva a sík mögé mutat. Az 53. dia piros keretben kiemeli a tipikus rajzolási hibát: a két síkbeli kötés által bezárt ~109,5°-os V-alak **külső (konvex) oldalára** kell rajzolni a teli és a szaggatott éket (egymás mellé), soha nem szabad a síkbeli kötések közé, vagy azoktól 180°-kal szembe húzni külön-külön a két éket, mert az nem ad ki valós tetraédert!",
      },
      {
        t: "p",
        text: "Az 55. dia bevezeti a **Newman-projekciót** is, amely a C–C σ-kötés tengelye mentén nézve ábrázolja a két szomszédos szénatom szubsztituenseit: az elülső szénatom egy pont, amiből három kötés indul ki 120°-onként, a hátulsó szénatomot pedig egy kör jelképezi, amelynek pereméről indulnak a hátulsó kötések. Ez a nézet teszi azonnal láthatóvá a fedő és nyitott konformációkat.",
      },
      {
        t: "h",
        text: "Mintafeladatok: molekula-polaritás és dipólusmomentum-becslés",
        ref: "Szerves ea · 44–46. dia",
      },
      {
        t: "example",
        title: "Polaritás-elemzés lépésről lépésre: cisz- vs. transz-1,2-diklóretén és CO₂ vs. H₂O",
        steps: [
          "1. Vizsgáld meg a kötéspolaritást: mindkét `C–Cl` kötés erősen poláris (`μ = 1,56 D`, a Cl felé mutat). Az sp² szénatomok miatt a molekula síkalkatú.",
          "2. `transz`-1,2-diklóretén: a két `C–Cl` kötés a kettős kötés két ellentétes oldalán, pontosan 180°-kal szemben áll → a két egyenlő nagyságú, ellentétes irányú dipólusvektor kioltja egymást → **μ = 0 D (apoláris)**.",
          "3. `cisz`-1,2-diklóretén: a két `C–Cl` kötés a kettős kötés azonos oldalán áll → a kettős kötésre merőleges komponenseik összeadódnak → **μ > 0 (poláris)**, ezért magasabb a forráspontja is.",
          "4. Ugyanez a logika a `CO₂` (lineáris, 180° → `μ = 0 D`) és a `H₂O` (2 nemkötő pár miatt V-alakú, ~104,5° → `μ = 1,9 D`) esetén.",
        ],
        answer: "A polaritás eldöntésének kötelező algoritmusa: (1) hibridizáció/VSEPR téralkat → (2) egyes kötések és nemkötő párok dipólusvektorai → (3) térbeli vektorösszegzés.",
      },
      {
        t: "example",
        title: "Dipólusmomentum becslése az ökölszabállyal (Szerves ea · 44. dia)",
        steps: [
          "1. Adott a `μ (D) = 4,8 × δ × d (Å)` összefüggés.",
          "2. Számoljuk ki egy képzeletbeli, 100%-osan ionos (`δ = 1,0 e`) és `1,54 Å` hosszúságú kötés dipólusmomentumát: `μ_ionos = 4,8 × 1,0 × 1,54 = 7,39 D`.",
          "3. Ha egy valós, kb. `1,54 Å`-os kovalens kötés mért dipólusmomentuma `1,56 D` (pl. `C–Cl`), akkor az átlagos parciális töltésszeparáció mindössze `δ ≈ 1,56 / 7,39 ≈ 0,21 e` (tehát a kötés kb. 21%-ban ionos jellegű).",
        ],
        answer: "A kovalens kötésekben megjelenő parciális töltések (`δ⁺`, `δ⁻`) jellemzően az elemi töltés töredékei (0,1–0,3 e), mégis óriási hatással vannak a molekula tulajdonságaira.",
      },
    ],
  },

  "bev-masodrendu": {
    blocks: [
      {
        t: "h",
        text: "A másodrendű (intermolekuláris) kölcsönhatások hierarchiája",
        ref: "Szerves ea · 47–51. dia",
      },
      {
        t: "p",
        text: "Míg az elsőrendű (kovalens) kötések az atomokat tartják össze egy molekulán belül (~400 kJ/mol), addig a vegyületek makroszkopikus fizikai tulajdonságait — **forráspont, olvadáspont, illékonyság, oldhatóság, viszkozitás** — a molekulák között ható **másodrendű (intermolekuláris) kölcsönhatások** szabják meg. Ezek energiája egy-két nagyságrenddel kisebb a kovalens kötésénél, mégis a molekulák halmazállapotát és biológiai térszerkezetét alapvetően meghatározzák.",
      },
      {
        t: "table",
        caption: "Első- és másodrendű kölcsönhatások energetikai összevetése (Szerves ea · 47–51. dia)",
        head: ["Kölcsönhatás típusa", "Tipikus energia", "Mikor lép fel?", "Mintavegyület az előadásból"],
        rows: [
          ["Kovalens kötés (C–H, N–H, O–H)", "**~400 kJ/mol** (~100 kcal/mol)", "Molekulán belüli közös elektronpár", "Etán, etanol, víz"],
          ["**Hidrogén-híd kötés**", "**~20 kJ/mol** (~5 kcal/mol; tartomány: 10–40 kJ/mol)", "`O–H`, `N–H` (vagy `F–H`) donor + `O`, `N` (vagy `F`) nemkötő pár akceptor", "Víz, etanol, metanol, propil-amin"],
          ["**Dipólus–dipólus**", "~2–10 kJ/mol", "Állandó dipólusmomentumú (`μ > 0`) poláris molekulák között", "Klórmetán (`CH₃Cl`), aceton, dimetil-éter"],
          ["**London-féle diszperziós erő**", "~0,5–5 kJ/mol (nagy felületnél összeadódik!)", "**Minden** molekulában (apolárisakban ez az egyetlen!)", "`CCl₄`, n-pentán, izopentán, neopentán"],
        ],
      },
      {
        t: "h",
        text: "Dipólus–dipólus kölcsönhatás poláris molekulák között",
        ref: "Szerves ea · 47. dia (Wade Figure 2-23)",
      },
      {
        t: "p",
        text: "Az állandó dipólusmomentummal rendelkező poláris molekulák — az előadás példáján a **klórmetán (`CH₃–Cl`)** — folyadék- és szilárd fázisban úgy orientálódnak, hogy az egyik molekula parciálisan pozitív (`δ⁺`) vége a szomszédos molekula parciálisan negatív (`δ⁻`) végéhez forduljon (**fej–farok vonzás**, gyakori elrendeződés). Az azonos pólusok közelítése (`+`/`+` vagy `−`/`−`) taszításhoz vezet, ami ritkább. Folyadékban a molekulák a hőmozgás ellenére is túlnyomórészt a vonzó orientációt részesítik előnyben, így nettó vonzóerő lép fel, amely növeli a forráspontot az azonos moláris tömegű apoláris molekulákéhoz képest.",
      },
      {
        t: "h",
        text: "London-féle diszperziós erők: polarizálhatóság és molekulafelület",
        ref: "Szerves ea · 48–49. dia (Wade 2-10B)",
      },
      {
        t: "p",
        text: "Hogyan lehetséges, hogy a teljesen apoláris **szén-tetraklorid (`CCl₄`, `μ = 0 D`)** forráspontja **77 °C**, vagyis 15 °C-kal *magasabb*, mint a poláris **kloroformé (`CHCl₃`, `μ = 1,0 D`, fp. 62 °C)**? A válasz a **London-féle diszperziós erő** (a Van der Waals-erők egyik fő típusa): még egy teljesen szimmetrikus, apoláris molekulában sem egyenletes az elektronfelhő eloszlása minden egyes pillanatban. A véletlenszerű elektronmozgás **pillanatnyi (átmeneti) dipólust** hoz létre, amely a szomszédos, érintkező molekulában ellentétes irányú **indukált dipólust** kelt — a két korrelált átmeneti dipólus pedig vonzza egymást.",
      },
      {
        t: "p",
        text: "A diszperziós erő erősségét két tényező szabja meg: **(1) az elektronfelhő mérete és polarizálhatósága** (a 4 nagy, sok elektronos klóratomot tartalmazó `CCl₄` sokkal könnyebben polarizálható, mint a 3 klórt és 1 kis hidrogént tartalmazó `CHCl₃`), valamint **(2) a molekulák érintkezési felülete**. Ezt igazolja látványosan a három `C₅H₁₂` konstitúciós izomer forráspont-sora (49. dia):",
      },
      {
        t: "table",
        caption: "A molekulafelület (elágazottság) hatása a forráspontra C₅H₁₂ izomereknél (Szerves ea · 49. dia)",
        head: ["Izomer", "Szerkezeti képlet", "Alak / érintkezési felület", "Forráspont"],
        rows: [
          ["**n-Pentán**", "`CH₃CH₂CH₂CH₂CH₃`", "Nyújtott lánc — legnagyobb érintkezési felület", "**36 °C**"],
          ["**Izopentán** (2-metilbután)", "`(CH₃)₂CHCH₂CH₃`", "Egyszeresen elágazó — közepes felület", "**28 °C**"],
          ["**Neopentán** (2,2-dimetilpropán)", "`(CH₃)₄C`", "Kompakt, közel gömbszerű — legkisebb felület", "**10 °C**"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért csökkenti az elágazás az alkánok forráspontját? Azonos tömeg (és elektronszám) mellett a gömb a legkisebb felszínű geometriai test. A gömbszerű neopentán molekulák csak kis felületen érintkeznek egymással, így kevesebb korrelált pillanatnyi dipólus alakul ki közöttük, mint a hosszúkás n-pentán láncok mentén.",
      },
      {
        t: "h",
        text: "Hidrogén-híd kötés: feltételek, erősség és forráspont-ugrások",
        ref: "Szerves ea · 50–51. dia (Wade 2-10C)",
      },
      {
        t: "p",
        text: "A **hidrogén-híd kötés** nem valódi kovalens kötés, hanem egy rendkívül erős, irányított elektrosztatikus (dipólus–dipólus) és részben kovalens jellegű vonzás. Kialakulásának két együttes feltétele van: **(1) H-híd donor:** nagy elektronegativitású atomhoz (`O`, `N` vagy `F`) közvetlenül kapcsolódó, erősen polarizált elektrofil `δ⁺` hidrogénatom (szerves vegyületekben az `O–H` és `N–H` csoportok, mivel `H–F` kötés szerves molekulában nem fordul elő); és **(2) H-híd akceptor:** egy másik nagy elektronegativitású atom (`O`, `N` vagy `F`) **nemkötő elektronpárja**.",
      },
      {
        t: "p",
        text: "A H-híd felbontásához kb. **20 kJ/mol (5 kcal/mol)** energia szükséges (szemben a C–H, N–H, O–H kovalens kötések ~400 kJ/mol-os értékével). Ez a ~20 kJ/mol-os többletvonzás drámai forráspont-különbségeket okoz azonos moláris tömegű izomerek között:",
      },
      {
        t: "table",
        caption: "H-híd képzés hatása azonos moláris tömegű izomerek forráspontjára (Szerves ea · 50–51. dia)",
        head: ["Izomerpár / sorozat", "Vegyület", "H-híd donor (O–H / N–H) száma", "Forráspont"],
        rows: [
          ["`C₂H₆O` (M = 46)", "**Etanol** (`CH₃CH₂OH`)", "1 db `O–H` (erős H-híd hálózat)", "**+78 °C**"],
          ["`C₂H₆O` (M = 46)", "**Dimetil-éter** (`CH₃OCH₃`)", "0 db (nincs donor H!)", "**−25 °C** (≈ −24 °C)"],
          ["`C₃H₉N` (M = 59)", "**Propil-amin** (`CH₃CH₂CH₂NH₂`, 1°)", "2 db `N–H`", "**+49 °C**"],
          ["`C₃H₉N` (M = 59)", "**Etil-metil-amin** (`CH₃CH₂NHCH₃`, 2°)", "1 db `N–H`", "**+37 °C**"],
          ["`C₃H₉N` (M = 59)", "**Trimetil-amin** (`(CH₃)₃N`, 3°)", "0 db `N–H` (nincs donor H!)", "**+3,5 °C**"],
        ],
      },
      {
        t: "p",
        text: "Figyeld meg az **amin-sorozatot** (51. dia): mindhárom izomerben ugyanannyi szén-, hidrogén- és nitrogénatom van, mégis a tercier trimetil-amin (`+3,5 °C`) 45,5 °C-kal alacsonyabb hőmérsékleten forr, mint a primer propil-amin (`+49 °C`), mert a tercier aminban nincs N–H kötés, így önmagával nem képezhet H-hidat! Emellett az alkoholok H-hídjai erősebbek az aminokéinál, mert az oxigén elektronegatívabb a nitrogénnél, így az `O–H` kötés erősebben polarizált (lásd az etanol +78 °C vs. propil-amin +49 °C, bár a propil-amin nehezebb!).",
      },
      {
        t: "h",
        text: "Biológiai jelentőség és a vízoldhatóság („hasonló a hasonlóban oldódik”)",
        ref: "Szerves ea · 37–39., 50–51. dia",
      },
      {
        t: "p",
        text: "A hidrogén-híd kötés a biológiai rendszerek kulcskötése, mert egyszerre **elég erős** ahhoz, hogy meghatározott 3D szerkezeteket tartson fenn testhőmérsékleten, de **elég gyenge** ahhoz, hogy enzimek segítségével (pl. DNS-replikációkor) gyorsan bontható és újraépíthető legyen. Négy vizsgaképes példa: **(1)** a víz anomálisan magas forráspontja (+100 °C) és a jég kisebb sűrűsége; **(2)** az etanol (+78 °C) és dimetil-éter (−25 °C) közötti >100 °C-os különbség; **(3)** a **DNS kettős hélix** komplementer bázispárosodása (A–T között 2, G–C között 3 H-híd); **(4)** a **fehérjék** másodlagos és harmadlagos szerkezetének (`α`-hélix, `β`-redő) stabilizálása a peptidgerinc `N–H` és `C=O` csoportjai között.",
      },
      {
        t: "h",
        text: "Vízoldhatóság: a „hasonló a hasonlóban oldódik” elv és az O/C arány",
        ref: "Szerves ea · 37–39., 50–51. dia",
      },
      {
        t: "p",
        text: "A szerves vegyületek **vízoldhatósága** a „hasonló a hasonlóban oldódik” elvet követi. Egy vegyület akkor oldódik jól vízben, ha a vízmolekulákkal kialakított új kölcsönhatások (H-hidak, dipólus–dipólus vagy ion–dipólus hidrátburok) energiája legalább kompenzálja a víz saját, erős H-híd hálózatának megbontásához szükséges energiát. Ezt a **poláris H-hídképes atomok (`O`, `N`) és az apoláris szénatomok aránya** dönti el:",
      },
      {
        t: "ul",
        items: [
          "**Kismolekulájú alkoholok (metanol, etanol, propán-1-ol), ketonok (aceton), aldehidek (acetaldehid):** kb. 3–4 szénatomig egyetlen `O` vagy `N` atom elegendő ahhoz, hogy a vegyület vízzel **korlátlanul elegyedjen** (a ketonok és éterek nem donorok, de oxigénjük nemkötő párjával **H-híd akceptorként** kapcsolódnak a víz `O–H` hidrogénjeihez, lásd Szerves ea · 38–39. dia!).",
          "**Hosszabb láncú alkoholok (pl. hexán-1-ol):** 6 szénatomra már csak 1 darab `–OH` csoport jut — az apoláris szénhidrogén-farok dominál, megbontja a víz H-híd hálózatát, ezért a hexán-1-ol már csak alig oldódik vízben (~0,6 g/100 ml).",
          "**Szénhidrogének (pl. hexán):** egyáltalán nincs `O` vagy `N` atomjuk, nem tudnak H-hidat képezni a vízzel → vízben gyakorlatilag **oldhatatlanok**, külön fázist alkotnak.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Nagyon gyakori vizsgacsapda: „a dimetil-éter és az aceton nem képez H-hidat, ezért nem oldódnak vízben”. **HAMIS!** Tiszta folyadékként valóban nem képeznek H-hidat *önmagukkal* (mert nincs `O–H` donoruk, ezért alacsony a forráspontjuk), de **vízzel** szemben az oxigénjük nemkötő elektronpárja kiváló **H-híd akceptor**! Ezért a kis szénláncú éterek (dimetil-éter, THF) és ketonok (aceton) jól oldódnak, sőt elegyednek vízzel.",
      },
      {
        t: "example",
        title: "Forráspont-sorrend felállítása vegyes másodrendű erőkkel",
        steps: [
          "1. Feladat: állítsd növekvő forráspont-sorrendbe az alábbi, közel azonos moláris tömegű (M ≈ 58–60 g/mol) vegyületeket: `n-bután` (58), `aceton` (58), `propán-1-ol` (60), `trimetil-amin` (59), `propil-amin` (59).",
          "2. Csak diszperziós erő (apoláris): `n-bután` (`−0,5 °C`) — a legalacsonyabb.",
          "3. Poláris, de önmagával nem H-hídképes (nincs N–H/O–H donor): `trimetil-amin` (`+3,5 °C`, gyengébb dipólus) < `aceton` (`+56 °C`, erős `C=O` dipólus, `μ = 2,9 D`).",
          "4. Önmagával H-hídképes: `propil-amin` (`+49 °C`, N–H gyengébb H-híd, így az erősen poláris aceton alá is kerülhet!) < `propán-1-ol` (`+97 °C`, erős O–H H-híd hálózat).",
        ],
        answer: "A forráspont-sorrend mindig a legerősebb *intermolekuláris* vonzóerőt tükrözi: diszperzió < gyenge dipólus < erős dipólus / N–H H-híd < erős O–H H-híd.",
      },
      {
        t: "example",
        title: "Oldhatósági döntés az O/C arány alapján",
        steps: [
          "1. Hasonlítsuk össze a `hexán` (`C₆H₁₄`), a `hexán-1-ol` (`C₆H₁₃OH`) és a `glükóz` (`C₆H₁₂O₆`) vízoldhatóságát — mindhárom 6 szénatomos!",
          "2. Hexán: 0 O / 6 C → tisztán hidrofób, csak diszperziós erő → vízben oldhatatlan.",
          "3. Hexán-1-ol: 1 O / 6 C → a hattagú apoláris lánc elnyomja az egyetlen `–OH` csoportot → vízben alig oldódik.",
          "4. Glükóz: 6 O / 6 C (5 db `–OH` és 1 gyűrűs `–O–`) → minden szénatomra jut egy H-hídképes oxigén → vízben rendkívül jól oldódik!",
        ],
        answer: "Nem a molekulatömeg, hanem a poláris (O, N) és apoláris (C) részek aránya szabja meg a vízoldhatóságot.",
      },
    ],
  },
};
