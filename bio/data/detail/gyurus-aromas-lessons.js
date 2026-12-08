export const LESSON_DETAIL = {
  "gyu-oszt": {
    blocks: [
      {
        t: "h",
        text: "Gyűrűs vegyületek fő rendszertana: monociklusos és policiklusos vázak",
        ref: "MolVil_18 · 2. dia",
      },
      {
        t: "p",
        text: "A szerves vegyületek nyílt láncú (aciklusos) vázai mellett a **gyűrűs (ciklusos) vegyületek** alkotják a másik nagy szerkezeti főosztályt. A gyűrűk száma alapján első lépésben két csoportot különítünk el: a **monociklusos** vegyületek egyetlen zárt atomgyűrűt tartalmaznak (például ciklohexán, benzol, piridin, pirrol), míg a **policiklusos** vegyületekben kettő vagy több gyűrű kapcsolódik össze valamilyen meghatározott topológia szerint.",
      },
      {
        t: "ul",
        items: [
          "**Monociklusos vegyületek**: egyetlen zárt gyűrű; a gyűrű felbontásához pontosan egyetlen kovalens kötést kell elhasítani.",
          "**Izolált gyűrűs (policiklusos)**: két vagy több gyűrűt egyetlen egyszeres vagy kétszeres kötés köt össze, **nincs közös gyűrűatomjuk**, és a kapcsolódási kötések száma eggyel kevesebb a gyűrűk számánál (pl. **bifenil**, két benzolgyűrű egy C–C kötéssel összekötve).",
          "**Kondenzált policiklusos (orto-kondenzált)**: két gyűrűnek pontosan **két szomszédos közös atomja** (azaz egy közös éle) van; általánosan `n` közös él esetén pontosan `2n` közös atom tartozik a kondenzációhoz (pl. **naftalin**, **antracén**, **fenantrén**).",
          "**Kondenzált policiklusos (orto- és peri-kondenzált)**: egy gyűrű több szomszédos gyűrűvel is osztozik éleken úgy, hogy legalább egy atom három gyűrűhöz is tartozik — így `n` közös él esetén **kevesebb mint `2n` közös atom** van (pl. **pirén**).",
          "**Áthidalt gyűrűs (bridged)**: két vagy több gyűrűnek **több, nem feltétlenül szomszédos közös atomja** (hídfőatomok és közöttük futó atomhidak) van (pl. **norbornán**, biciklo[2.2.2]oktán, **kubán**, **adamantán**).",
          "**Spirociklusos**: két gyűrűnek pontosan **egyetlen közös atomja** (a spiroatom, jellemzően kvaterner sp³ szénatom) van, így a két gyűrű síkja egymásra közel merőleges (pl. **spiro[3.3]heptán**, **spiro[4.5]dekán**).",
        ],
      },
      {
        t: "h",
        text: "Policiklusos topológiák összehasonlítása: közös atomok és közös élek szabálya",
        ref: "MolVil_18 · 3. dia",
      },
      {
        t: "p",
        text: "A MolVil_18 3. diája kifejezetten a közös atomok és közös élek számával tesz éles különbséget az öt policiklusos altípus között. Ez a topológiai megkülönböztetés vizsgán különösen fontos, mert egy rajzolt szerkezetnél egyetlen pillantással el kell tudni dönteni, hogy orto-kondenzált, orto- és peri-kondenzált, áthidalt vagy spirociklusos rendszerről van-e szó.",
      },
      {
        t: "table",
        caption: "Policiklusos rendszerek osztályozása a közös atomok és élek száma alapján (MolVil_18 · 3. dia)",
        head: ["Policiklusos altípus", "Közös atomok száma", "Közös élek / kapcsolódás", "Tipikus példák"],
        rows: [
          ["Izolált gyűrűs", "0 közös atom", "Egyszeres/kétszeres kötés; kapcsolódások száma = gyűrűszám − 1", "Bifenil (`c1ccccc1-c2ccccc2`)"],
          ["Spirociklusos", "1 közös atom (spiroatom)", "0 közös él; a két gyűrű egyetlen csúcsban ér össze", "Spiro[3.3]heptán, spiro[4.5]dekán"],
          ["Orto-kondenzált", "2n közös atom (2 gyűrűnél 2)", "n közös él; minden közös él 2 külön csúcsot ad", "Naftalin, antracén, fenantrén"],
          ["Orto- és peri-kondenzált", "Kevesebb mint 2n közös atom", "n közös él; egy belső atom 3 gyűrűhöz is tartozik", "Pirén (5 közös él, csak 6 közös atom!)"],
          ["Áthidalt gyűrűs", "Több közös atom (≥ 3, ill. 2 hídfő + híd)", "A hídfőatomokat 3 különböző láncút köti össze", "Biciklo[2.2.2]oktán, norbornán, adamantán"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért van a pirénben kevesebb mint `2n` közös atom? A pirén négy hattagú gyűrűből áll, amelyek között `n = 5` közös él húzódik. Ha mindegyik közös él független lenne (mint egy lineáris poli-acénben), akkor `2 × 5 = 10` közös atomra lenne szükség. A pirén két belső szénatomja azonban egyszerre **három** gyűrűhöz is tartozik (ezek a peri-kondenzációs csomópontok), ezért az 5 közös él mindössze **6** közös atomon osztozik (`6 < 10`).",
      },
      {
        t: "mono",
        lines: [
          "c1ccccc1-c2ccccc2          bifenil (izolált gyűrűs, 0 közös atom)",
          "c1ccc2ccccc2c1             naftalin (orto-kondenzált, 1 él, 2 közös atom)",
          "c1cc2ccc3cccc4ccc(c1)c2c34 pirén (orto- és peri-kondenzált, 5 él, 6 közös atom)",
          "C12CCC(CC1)CC2             biciklo[2.2.2]oktán (áthidalt gyűrűs)",
          "C1CCC2(CC1)CCCC2           spiro[4.5]dekán (spirociklusos, 1 közös atom)",
        ],
      },
      {
        t: "h",
        text: "Annulének definíciója, általános képlete és az n > 6 határkérdés",
        ref: "MolVil_18 · 4. dia",
      },
      {
        t: "p",
        text: "Az **annulének** a gyűrűs konjugált szénhidrogének alaposztályát alkotják. A MolVil_18 4. diája szerinti pontos definíció: az annulének a **`CₙHₙ`** (`n > 6`, páros szám) vagy **`CₙHₙ₊₁`** (`n > 6`, páratlan szám) általános képletű, **maximális számú nem kumulált kettős kötést tartalmazó, szubsztituálatlan monociklusos szénhidrogének**. A gyűrű tagjainak számát szögletes zárójelben tüntetjük fel a név előtt.",
      },
      {
        t: "ul",
        items: [
          "**Páros gyűrűtagszám (`CₙHₙ`)**: minden egyes szénatom egy CH egység, a gyűrű mentén végig váltakozó egyes és kettős kötések futnak (`(CH=CH)ₖ`). Példa a diáról: **`[10]annulén`** (`C₁₀H₁₀`), valamint idézőjelben **`'[6]annulén'`** = **benzol** (`C₆H₆`). További gyakori tagok: `[4]annulén` (ciklobutadién, `C₄H₄`), `[8]annulén` (ciklooktatetraén, `C₈H₈`), `[14]annulén` (`C₁₄H₁₄`), `[18]annulén` (`C₁₈H₁₈`).",
          "**Páratlan gyűrűtagszám (`CₙHₙ₊₁`)**: mivel páratlan számú szénatomot nem lehet kizárólag váltakozó `CH=CH` párokba rendezni kumulált kötés nélkül, pontosan egyetlen szénatom telített `CH₂` csoport marad! Ennek helyét `1H-` előtaggal jelöljük (jelölt hidrogén): a dián szereplő példa az **`1H-[9]annulén`** (`C₉H₁₀`, 4 kettős kötés + 1 `CH₂` csoport).",
          "**Miért szerepel a dián `n > 6` és idézőjelben a `'[6]annulén'`?** A szigorú IUPAC-hagyomány az annulén nevet a benzolnál nagyobb gyűrűkre (`n > 6`, tehát `[7]annulén`-től felfelé) vezette be, mert a 4-, 6-tagú gyűrűknek önálló, jól rögzült nevük van (ciklobutadién, benzol). Az aromaticitás tanulmányozásánál azonban a benzolt is gyakran `[6]annulén`-ként emlegetik.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori vizsgahiba, hogy a hallgató az annulén definíciójából kihagyja a **„nem kumulált”** vagy a **„szubsztituálatlan monociklusos”** kitételt. Ha egy gyűrűben kumulált (`C=C=C`, allénszerű) kötés volna, az már nem annulén; ugyanígy a toluol (metilbenzol) vagy a naftalin (biciklusos!) sem annulén.",
      },
      {
        t: "h",
        text: "Heterociklusos vegyületek definíciója és osztályozása",
        ref: "MolVil_18 · 5. dia",
      },
      {
        t: "p",
        text: "A **heterociklusos vegyületek** azok a gyűrűs vegyületek, amelyeknek a gyűrűvázában szénatomo(ka)t és legalább egy széntől eltérő elemet — úgynevezett **heteroatomot** (szerves kémiában leggyakrabban **O, N, S**, ritkábban P, B, Si) — egyaránt találunk. A heterociklusok adják a biokémiailag aktív molekulák (nukleobázisok, hisztidin, triptofán, prolin, porfirinek, vitaminok, alkaloidok) döntő többségét.",
      },
      {
        t: "ol",
        items: [
          "**Telítettség foka szerint**: **telített** heterociklusok (a gyűrűben csak egyszeres kötések vannak, pl. oxirán, tetrahidrofurán, piperidin, 1,4-dioxán) és **telítetlen** heterociklusok (egy vagy több kettős kötés van a gyűrűben; ezen belül kiemelt szerepűek a maximálisan telítetlen, gyakran aromás heterociklusok, pl. furán, pirrol, tiofén, piridin, pirimidin).",
          "**Gyűrűtagszám szerint**: a gyűrűt alkotó összes atom (C + heteroatomok) száma, a Hantzsch–Widman rendszerben jellemzően **3-tól 10-tagúig** (pl. 3-tagú oxirán, 5-tagú pirrol/furán/tiofén, 6-tagú piridin/pirán).",
          "**Heteroatomok minősége szerint**: oxigéntartalmú (`oxa-`), kéntartalmú (`tia-`), nitrogéntartalmú (`aza-`) gyűrűk, illetve vegyes heteroatomos gyűrűk (pl. oxazol: O + N; tiazol: S + N).",
          "**Heteroatomok száma szerint**: egy heteroatom (pl. piridin, pirrol), kettő (`di-`, pl. imidazol, pirazol, pirimidin, pirazin, 1,4-dioxán), három (`tri-`, pl. 1,2,3-triazol, 1,3,5-triazin) vagy még több heteroatom.",
        ],
      },
      {
        t: "h",
        text: "A Hantzsch–Widman nevezéktan felépítése (3–10 tagú monociklusok)",
        ref: "MolVil_18 · 5. dia",
      },
      {
        t: "p",
        text: "A 3–10 tagú monociklusos heterociklusok szisztematikus elnevezésére a **Hantzsch–Widman rendszert** használjuk. A név két fő részből épül fel: **előtag(ok)** (a heteroatomok minősége és száma, szigorú prioritási sorrendben: **O > S > N > P**, azaz `oxa-` > `tia-` > `aza-` > `foszfa-`) + **tő** (amely egyszerre kódolja a **gyűrűtagszámot** és a **telítettséget**, illetve bizonyos gyűrűméreteknél azt is, hogy van-e nitrogén a gyűrűben). Ha az előtag `a`-ra végződik és a tő magánhangzóval kezdődik, az `a` kiesik (pl. `oxa` + `irén` → `oxirén`, `aza` + `ol` → `azol`).",
      },
      {
        t: "table",
        caption: "A Hantzsch–Widman nevezéktan legfontosabb tövei gyűrűtagszám és telítettség szerint",
        head: ["Gyűrűtagszám", "Maximálisan telítetlen (N-nel / N nélkül)", "Telített (N-nel / N nélkül)", "Gyakori példák"],
        rows: [
          ["3", "-irin / -irén", "-iridin / -irán", "Oxirán (etilén-oxid), aziridin, tiirán"],
          ["4", "-et / -et", "-etidin / -etán", "Oxetán, azetidin (β-laktám mag)"],
          ["5", "-ol / -ol", "-olidin / -olán", "Oxol (furán), azol (pirrol), tiol (tiofén), oxolán (THF)"],
          ["6", "-in / -in (O, S: -in)", "-inán (N: hexahidro-) / -án", "Azin (piridin), 1,3-diazin (pirimidin), oxán (THP)"],
          ["7", "-epin / -epin", "-epán / -epán", "Azepin, oxepin, borepin"],
          ["8", "-ocin / -ocin", "-okán / -okán", "Azocin, oxokán"],
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "A 5- és 6-tagú heterociklusoknál a triviális nevek (pirrol, furán, tiofén, imidazol, pirazol, oxazol, tiazol, piridin, pirimidin, pirazin, pirán, piperidin, morfolin) az IUPAC által is elfogadottak, és a kurzus előadásain is ezek szerepelnek a leggyakrabban. A Hantzsch–Widman rendszer alaplogikáját (előtag = heteroatom minősége + száma; tő = gyűrűméret + telítettség) azonban név szerint és szempontonként kérdezheti a vizsga!",
      },
      {
        t: "h",
        text: "Heteroannulének és az izoelektronos származtatás elve",
        ref: "MolVil_18 · 6. dia",
      },
      {
        t: "p",
        text: "A **heteroannulének** olyan heterociklusos vegyületek, amelyek a lehető legnagyobb számú **nem kumulált** kettős kötést tartalmazzák, és közvetlenül az annulénekből származtathatók két elemi atomcsere-művelettel. A MolVil_18 6. diája pirossal emeli ki a legfontosabb elektronikus szabályt: **mindkét esetben a heteroannulén izoelektronos (azonos π-elektronszámú) azzal az annulénnel, amelyből származtattuk**.",
      },
      {
        t: "ul",
        items: [
          "**1. származtatási út — egy `CH` csoportot `X` helyettesít (azonos gyűrűméret)**: a háromvegyértékű `CH` egységet (amely két σ-kötést alkot a gyűrűben, egyet kifelé a H felé, és 1 elektront ad a `pz` π-rendszerbe) egy háromvegyértékű heteroatommal, például **`N`**-atommal cseréljük le. A gyűrű mérete nem változik: a 6-tagú **benzolból (`[6]annulén`, 6π)** a 6-tagú **piridin (`C₅H₅N`, 6π)** jön létre. A nitrogén öt vegyértékelektronjából kettő σ-kötést alkot a két szomszédos szénnel, egy `pz` elektron megy a π-rendszerbe, a maradék kettő pedig kifelé mutató nemkötő párként (a korábbi C–H kötés helyén!) ül egy sp² hibridpályán.",
          "**2. származtatási út — egy `HC=CH` csoportot `X` helyettesít (eggyel kisebb tagszámú gyűrű)**: egy kétszénatomos, 2 π-elektront adó `HC=CH` egységet egyetlen olyan heteroatom-egységgel (`X = NH, O, S`) váltunk ki, amely **2 π-elektront** (egy teljes nemkötő elektronpárt!) képes beadni a `pz` pályára. Így a gyűrű eggyel kisebb lesz (6-tagú → 5-tagú), de a π-elektronok száma pontosan megmarad (6π): a **benzolból (`[6]annulén`, 6π)** így származik a **pirrol (`X = NH`)**, a **furán (`X = O`)** és a **tiofén (`X = S`)**.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért működik a `HC=CH ↔ NH / O / S` ekvivalencia? Egy `HC=CH` egység két σ-kötéssel illeszkedik a gyűrűbe, és egy π-kötés révén **2 π-elektront** ad a konjugált rendszerbe. Az `NH`, `O` vagy `S` atom ugyancsak két σ-kötéssel illeszkedik a gyűrűbe, és egy nemkötő elektronpárja `pz` pályára helyezésével szintén pontosan **2 π-elektront** ad a gyűrűbe. Ezért a pirrol, a furán és a tiofén mind 6π elektronos, benzollal izoelektronos aromás heteroannulének!",
      },
      {
        t: "example",
        title: "Mintafeladat: Heterociklusok elnevezése és heteroannulén-származtatás",
        steps: [
          "1. lépés — **1,3-oxazol** (`c1cocn1`) Hantzsch–Widman elemzése: 5-tagú gyűrű → tő `-ol` (maximálisan telítetlen). Heteroatomok: 1 O (`oxa-`) és 1 N (`aza-`). Prioritás: `O > N`, ezért az oxigén kapja az 1-es, a nitrogén a 3-as helyszámot → `1,3-oxa + aza + ol` → az `a` kieséseivel **1,3-oxazol**.",
          "2. lépés — **Tetrahidrofurán (THF)** (`C1CCOC1`) besorolása: 5-tagú, 1 oxigénatomos, teljesen telített monociklusos heterociklus. Hantzsch–Widman neve: `oxa-` + `-olán` = **oxolán**. Nem heteroannulén, mert telített (nincsenek kettős kötései).",
          "3. lépés — **Pirimidin** (`c1cncnc1`) heteroannulén-levezetése: a benzol (`[6]annulén`, 6π) **két** `CH` csoportját (1-es és 3-as helyzetben) `N`-atomra cseréljük. A gyűrűméret marad 6, mindkét N 1–1 `pz` elektront ad → **6π elektronos**, a benzollal izoelektronos heteroannulén (Hantzsch–Widman neve: **1,3-diazin**).",
          "4. lépés — **Imidazol** (`c1c[nH]cn1`) levezetése: a benzol egy `HC=CH` csoportját `NH`-ra (5-tagú pirrol), majd egy további `CH` csoportját `N`-re cseréljük → 1,3-diazol, továbbra is 6π elektronos izoelektronos heteroannulén!",
        ],
        answer: "A Hantzsch–Widman név mindig `prioritás szerinti heteroatom-előtag(ok) + (gyűrűméret + telítettség) tő`; a heteroannulének pedig `CH → N` vagy `HC=CH → NH/O/S` cserével őrzik meg a π-elektronszámot.",
      },
      {
        t: "h",
        text: "Gyakorlati összefoglaló: gyűrűs vegyületek gyors topológiai besorolása",
        ref: "MolVil_18 · 2–6. dia",
      },
      {
        t: "example",
        title: "Mintafeladat: Öt különböző gyűrűs molekula pontos osztályozása",
        steps: [
          "1. **Ciklohexán (`C₆H₁₂`)**: monociklusos, telített karbociklus (csak szénatomok a gyűrűben). Nem annulén, mert nincsenek kettős kötései.",
          "2. **1H-[9]annulén (`C₉H₁₀`)**: monociklusos, szubsztituálatlan, maximális számú (4 db) nem kumulált kettős kötést tartalmazó szénhidrogén, páratlan `n > 6` → `CₙHₙ₊₁` képletű annulén.",
          "3. **Naftalin (`C₁₀H₈`)**: biciklusos, **orto-kondenzált** karbociklus (1 közös él, 2 közös atom). Nem annulén, mert nem monociklusos!",
          "4. **Pirén (`C₁₆H₁₀`)**: tetraciklusos, **orto- és peri-kondenzált** karbociklus (5 közös él, 6 közös atom, azaz `< 2n`).",
          "5. **Spiro[4.5]dekán (`C₁₀H₁₈`)**: biciklusos, **spirociklusos** telített karbociklus (pontosan 1 közös atom, 0 közös él).",
        ],
        answer: "A vizsgán mindig külön nevezd meg: (1) mono- vs policiklusos (és annak pontos altípusát), (2) karbo- vs heterociklusos, (3) telített vs telítetlen/annulén/heteroannulén.",
      },
    ],
  },

  "gyu-huckel": {
    blocks: [
      {
        t: "h",
        text: "A benzol szerkezete: hipotetikus ciklohexatrién, rezonáns határszerkezetek és NMR gyűrűáram",
        ref: "MolVil_18 · 8–9., 31. dia",
      },
      {
        t: "p",
        text: "A **benzol (`C₆H₆`)** szerkezeti problémája az aromás kémia kiindulópontja. Ha a benzol egy lokalizált, váltakozó egyes és kettős kötésekből álló **hipotetikus 1,3,5-ciklohexatrién** lenne, akkor három rövidebb `C(sp²)=C(sp²)` kettős kötést (`1,32 Å`) és három hosszabb `C(sp²)–C(sp²)` egyes kötést (`1,48 Å`) kellene mérnünk, továbbá az alkénekhez hasonlóan könnyen addícionálna brómot. A kísérletek ezzel szemben azt mutatják, hogy a benzol **szabályos hatszög**, minden szén–szén kötéstávolsága tökéletesen azonos (**`1,40 Å`**), és addíció helyett **szubsztitúcióra** hajlamos.",
      },
      {
        t: "ul",
        items: [
          "**Rezonáns határszerkezetek (MolVil_18 · 8. dia)**: a benzol valódi elektroneloszlása a két egyenértékű **Kekulé-határszerkezet** (és sokkal kisebb súllyal a három, gyűrűn átívelő kötést tartalmazó **Dewar-határszerkezet**) rezonanciahibridje. Gyakori jelölése a hatszögbe írt kör, amely a 6 delokalizált π-elektron egyenletes eloszlását szimbolizálja.",
          "**Gyűrűáram és ¹H NMR bizonyíték (MolVil_18 · 9. és 20. dia)**: külső mágneses térbe (`B₀`) helyezve a benzol 6 delokalizált π-elektronja köráramot (elektron köráramot) indít be. Ez az indukált mágneses tér a gyűrű belsejében gyengíti a külső teret, de a gyűrű **külső oldalán** — pontosan ott, ahol a benzol 6 hidrogénatomja ül — **erősíti** a külső mágneses teret (árnyékoláscsökkenés, deshielding).",
          "**Kémiai eltolódások (MolVil_18 · 9. dia)**: az indukált tér erősítő hatása miatt az aromás protonok lényegesen nagyobb kémiai eltolódásnál jelennek meg a ¹H NMR spektrumban (**`δ aromás-H ≈ 7–8 ppm`**), mint a közönséges nemaromás alkénprotonok (**`δ olefines-H ≈ 5–6 ppm`**).",
        ],
      },
      {
        t: "h",
        text: "KDE, KE és a benzol rezonanciaenergiájának kísérleti meghatározása",
        ref: "MolVil_18 · 10–15., 19. dia",
      },
      {
        t: "p",
        text: "A benzol rendkívüli stabilitásának számszerűsítéséhez a MolVil_18 11–13. diája pontosan megkülönbözteti a **kötési disszociációs energiát (KDE)** és a **kötési energiát (KE)**. A **KDE** egy adott kötés gyököket eredményező (homolitikus) elhasításához szükséges energia: víz esetén az első O–H kötés elhasítása (`H₂O → H· + HO·`) **`118 kcal/mol`**, a másodiké (`HO· → H· + O·`) **`100 kcal/mol`**. Többatomos molekulában tehát `KDE ≠ KE`! A **kötési energia (KE)** az átlagos érték (víz O–H kötésére `(118 + 100) / 2 = 109 kcal/mol`), amelyet az **atomizációs hőből**, azt pedig az **égéshőből** határoznak meg.",
      },
      {
        t: "table",
        caption: "Átlagos kötési energiák (25 °C) és a benzol rezonanciaenergiájának meghatározási módjai (MolVil_18 · 12–14., 19. dia)",
        head: ["Kötés / Rendszer", "Érték (kcal/mol)", "Érték (kJ/mol)", "Jelentés / forrásdia"],
        rows: [
          ["C–H / C–C átlagos KE", "96–99 / 83–85", "400–415 / 345–355", "MolVil_18 · 12. dia"],
          ["C–Cl / C–Br / C–I átlagos KE", "79 / 66 / 52", "330 / 275 / 220", "MolVil_18 · 12. dia"],
          ["C=C / C≡C átlagos KE", "146–151 / 199–200", "610–630 / 835", "MolVil_18 · 12. dia"],
          ["Benzol atomizációs hő (mért vs számított)", "1323 vs 1289 → Δ = 34", "—", "Rezonanciaenergia (13. dia)"],
          ["Empirikus hidrogénezéshő (ciklohexén vs benzol)", "3 × (−28,6) vs −49,3 → ~36", "3 × (−120) − (−210) = 150", "13. és 19. dia"],
          ["Delokalizációs energia (1,3-ciklohexadiénből becsülve)", "−82,2 vs −49,3 → −32,9", "—", "MolVil_18 · 19. dia"],
          ["1,3-butadién konjugációs stabilizáció", "−60,7 vs −57,1 → 3,6", "—", "1-butén (−30,3) kétszereséhez képest (14. dia)"],
        ],
      },
      {
        t: "callout",
        kind: "formula",
        text: "**Rezonanciaenergia definíciója (MolVil_18 · 13. dia)**: a valódi molekula tényleges energiája és a legalacsonyabb energiájú lokalizált határszerkezet számított energiája közötti különbség. Atomizációs hőből: `1323 − 1289 = 34 kcal/mol`. Empirikus hidrogénezéshőből (13. dia): `3 × (−120 kJ/mol) − (−210 kJ/mol) = −150 kJ/mol` (azaz **150 kJ/mol** stabilizáció). A 19. dián a lépcsőzetes hidrogénezésből (ciklohexén `−28,6`, 1,3-ciklohexadién `−55,4`, becsült ciklohexatrién `−82,2`, mért benzol `−49,3 kcal/mol`) **`−32,9 kcal/mol`** delokalizációs energia adódik.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért ad a 1,3-butadién csak **`3,6 kcal/mol`** stabilizációt (14. dia), míg a benzol ~**`34–36 kcal/mol`**-t? Két okból: (1) a nyílt láncú konjugációban szerepel egy `sp²–sp²` egyes kötés, amely nagyobb s-karaktere miatt eleve erősebb és rövidebb a `sp³–sp³` kötésnél (15. dia), plusz kis π-delokalizáció adódik hozzá; (2) a benzolban azonban **zárt gyűrűs**, 6π elektronos delokalizáció alakul ki, amelyben mind a hat π-elektron kizárólag mélyen fekvő kötő molekulapályákra kerül — ez nagyságrenddel nagyobb stabilizációt ad.",
      },
      {
        t: "h",
        text: "A Hückel-szabály három feltétele, a benzol MO-diagramja és a Frost-kör",
        ref: "MolVil_18 · 20–25. dia & 10gy · 7–8. dia",
      },
      {
        t: "p",
        text: "Az aromás rendszer kialakulásához a MolVil_18 20. diája szerint **három szerkezeti és elektronikus feltétel együttes teljesülése** szükséges. Ha bármelyik feltétel sérül, a vegyület nem aromás (vagy `4n` elektron esetén planárisan antiaromás).",
      },
      {
        t: "ol",
        items: [
          "**Folyamatosan konjugált gyűrűs rendszer (`pz` atompályán)**: a gyűrű minden egyes atomjának rendelkeznie kell a gyűrű síkjára merőleges `pz` pályával (`sp²` vagy `sp` hibridállapot, vagy üres `pz` pálya, mint karbokationnál / bóratomnál). Egyetlen közbeékelődött `sp³` `CH₂` csoport megszakítja a gyűrűs átfedést!",
          "**`4n + 2` elektron részvétele a delokalizációban (Hückel-szabály)**: ahol `n = 0, 1, 2, 3, ...`, tehát `2, 6, 10, 14, 18, ...` delokalizált π-elektron szükséges.",
          "**Koplanáris (vagy közel koplanáris) atomváz**: a szomszédos `pz` pályák csak akkor fednek át maximálisan, ha tengelyeik párhuzamosak, vagyis a gyűrű síkban fekszik. A benzolban az energiaszegény aromás állapotra való törekvés kényszeríti közös síkba a szerkezetet.",
        ],
      },
      {
        t: "p",
        text: "A **`4n + 2` szabály kvantumkémiai oka** a molekulapálya-elméletből (MO) és a **Frost-körből** (MolVil_18 · 21–23. dia, 10gy · 7. dia) olvasható le. A **Frost-kör szabálya**: egy `2β` sugarú körbe írjuk bele a szabályos `k`-szöget **egyik csúcsával lefelé**! A sokszög csúcsainak a körrel alkotott metszéspontjai pontosan megadják a `k` darab π-molekulapálya relatív energiaszintjeit. A kör vízszintes átmérője a **nemkötő** szint (`E = α`, az izolált `p` pálya energiája); az alatta lévő csúcsok **kötő**, a felette lévő csúcsok **lazító** molekulapályák.",
      },
      {
        t: "mono",
        lines: [
          "Benzol 6 π-molekulapályája (Frost-körbe írt hatszög, csúcsával lefelé):",
          "  Ψ₆*  (E = α − 2β, 3 vertikális csomósík)         — üres (lazító)",
          "  Ψ₄*, Ψ₅* (E = α − β, 2 csomósík, degenerált)     — üres (LUMO, lazító)",
          "  --------- nemkötő szint (E = α) ---------",
          "  Ψ₂, Ψ₃   (E = α + β, 1 csomósík, degenerált)     — 4 e⁻ (HOMO, kötő)",
          "  Ψ₁       (E = α + 2β, 0 csomósík, minden pz fázisban) — 2 e⁻ (kötő)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Honnan jön a `4n + 2` szám? Mivel a sokszöget **csúcsával lefelé** írjuk a körbe, a legalacsonyabb energiájú `Ψ₁` pálya mindig **egyszeres** (ezt tölti be a **`+2`** elektron), míg fölötte minden energiaszint a szimmetria miatt **kétszeresen degenerált** párként jelenik meg (egy-egy párt **`4`** elektron tölt be). Így a zárt héjú, kizárólag párosított elektronokkal telített kötőpálya-rendszer mindig `2 + 4n = 4n + 2` elektronhoz tartozik! A *cisz*-1,3,5-hexatrién (MolVil_18 · 25. dia) hiába 6π elektronos, teljesen konjugált és planáris: nyílt láncú, így a `C(1)` és `C(6)` `2p` pályái között gyakorlatilag nulla az átfedés, ezért **nem aromás**.",
      },
      {
        t: "h",
        text: "Nem hattagú és ionos π-szextett aromás rendszerek (ciklopentadienid, tropilium, heterociklusok)",
        ref: "MolVil_18 · 31–34. dia & 10gy · 10–12., 15. dia",
      },
      {
        t: "p",
        text: "A Hückel-szabály nem korlátozódik a 6-tagú semleges gyűrűkre: bármely gyűrűméretű molekula vagy **ion** aromás lehet, ha teljesíti a három feltételt. A MolVil_18 31–34. diái és a 10gy 10–15. diái a következő klasszikus π-szextett (és 2π) rendszereket emelik ki:",
      },
      {
        t: "ul",
        items: [
          "**Pirilium-kation (`C₅H₅O⁺`)**: 6-tagú gyűrű, 5 `sp²` C (5π) + 1 pozitív töltésű `O⁺` (1 `pz` elektron a gyűrűben, 1 nemkötő pár kifelé `sp²`-n) → 6π aromás kation (az antocianin növényi festékek alapváza!).",
          "**Ciklopentadienid-anion (`C₅H₅⁻`, MolVil_18 · 32–33. dia)**: az 1,3-ciklopentadién `CH₂` csoportja meglepően savas (**`pKa = 15–16`**, vö. közönséges alkán `pKa ≈ 50`!). Bázis (`B⁻`) hatására protonját leadva az `sp³` szén `sp²`-vé hibridizálódik, a visszamaradó nemkötő elektronpár belép a `pz` pályára → 4 + 2 = **6π elektronos**, planáris aromás anion! A Frost-ötszögben (csúcsával lefelé) pontosan 3 kötő pálya (1 alsó + 2 degenerált) van a nemkötő szint alatt, mindegyik telített.",
          "**Cikloheptatrienilium-kation / tropilium-kation (`C₇H₇⁺`, MolVil_18 · 34. dia)**: a 7-tagú cikloheptatrienolból `-OH⁻` kilépésével (savas közegben) keletkezik. A 3 kettős kötés **6π** elektront ad, a pozitív töltésű C-atom **üres `pz` pályája** pedig biztosítja a folytonos gyűrűs konjugációt → extrém stabil, vízben is létező aromás kation!",
          "**Pirrol (`X = NH`), furán (`X = O`), tiofén (`X = S`)**: 5-tagú semleges heteroannulének, ahol a 4 szénatom 4π elektront, a heteroatom egyik nemkötő párja pedig +2π elektront ad → **6π aromás**.",
          "**1-metilborepin és ciklopropenilium-kation (`10gy · 12., 15. dia`)**: a 7-tagú `1-metilborepin`-ben a bóratomnak **üres `pz` pályája** van (hasonlóan a tropilium-kation `C⁺`-ához), így 6π aromás; a 3-tagú **ciklopropenilium-kation (`C₃H₃⁺`)** pedig **2π elektronnal** (`n = 0`, `4·0 + 2 = 2`) a legkisebb aromás gyűrű!",
        ],
      },
      {
        t: "h",
        text: "Antiaromaticitás (4n), ciklobutadién, ciklooktatetraén és homoaromás ionok",
        ref: "MolVil_18 · 35–41. dia & 10gy · 9. dia",
      },
      {
        t: "p",
        text: "Az **antiaromás vegyületek** olyan folyamatosan konjugált, koplanáris, gyűrűs rendszerek, amelyekben **`4n`** (`4, 8, 12, ...`) π-elektron vesz részt a delokalizációban (MolVil_18 · 35. dia). Ezek **sokkal kevésbé stabilisak**, mint a megfelelő nyílt láncú nemaromás polién (pl. 1,3-ciklobutadién jóval instabilabb az 1,3-butadiénnél), mert a gyűrűs elektronáram itt **destabilizálja** a rendszert. A külső mágneses térben fellépő paramágneses gyűrűáram hatására a külső hidrogénatomok kémiai eltolódása **alacsonyabb**, mint a megfelelő nemaromás rendszer esetén.",
      },
      {
        t: "ul",
        items: [
          "**1,3-ciklobutadién (`C₄H₄`, 4π, MolVil_18 · 36–38. dia)**: a Frost-körbe csúcsával lefelé írt **négyzet** 1 kötő (`2 e⁻`), 2 degenerált **nemkötő** (`1–1 e⁻` a Hund-szabály szerint!) és 1 lazító pályát ad. A négyzetes forma tehát rendkívül reakcióképes diradikális lenne; a molekula ezért **téglalap alakúra torzul** (két rövidebb kettős és két hosszabb egyes kötés, gyorsan egyensúlyban egymással — így **nem diradikális**, de továbbra is extrém instabil, antiaromás, szobahőn azonnal dimerizálódik).",
          "**Ciklopentadienil-kation (`C₅H₅⁺`, 4π, MolVil_18 · 38. dia)**: kísérleti bizonyíték az antiaromaticitásra! Míg a telített **jód-ciklopentán** `Ag⁺`-ionnal könnyen reagálva ciklopentil-kationt ad, addig az **5-jód-1,3-ciklopentadién** `Ag⁺`-ionnal **NEM reagál** (áthúzott reakciónyíl a 38. dián!), mert a keletkező 4π elektronos ciklopentadienil-kation **antiaromás** lenne.",
          "**Ciklooktatetraén (`C₈H₈`, `[8]annulén`, MolVil_18 · 39–41. dia)**: 8π (`4n`, `n = 2`) elektronja van. A Frost-nyolcszög (40. dia) planáris alakban 3 kötő pályán 6 elektront és 2 degenerált nemkötő pályán 2 párosítatlan elektront mutatna (antiaromás!). A rugalmas 8-tagú gyűrű ezt elkerüli: **nem-planáris kád (tub) konformációba hajlik**, ahol a `pz` pályák átfedése megszűnik, a kettős (`1,33 Å`) és egyes (`1,46 Å`) kötések lokalizálódnak → tehát a ciklooktatetraén **nemaromás**! Viszont 2 `Na`-atommal redukálva **`C₈H₈²⁻` (10π, `4·2 + 2`)** dianionná alakul, amely **kisimul planáris, aromás gyűrűvé**!",
          "**Homoaromás vegyületek / ionok (MolVil_18 · 39. dia)**: olyan konjugált gyűrűk, amelyekben egy (vagy több) `sp³` szénatom található, mégis aromás delokalizáció alakul ki a térben átívelő `pz` átfedéssel. A dia példája a ciklooktatetraén protonálásával (`H⁺`) keletkező **homotropilium-kation (`C₈H₉⁺`)**: a 8-as `CH₂` csoport `sp³` hibridizációjú és kiemelkedik a síkból, a 7 többi szénatom 6π elektronja azonban zárt köráramot alkot. ¹H NMR-ben a gyűrű felett/belül elhelyezkedő `H_b` proton extrém módon árnyékolt (**`δ H_b = −0,3 ppm`**), míg a kifelé álló **`H_a = 5,1 ppm`**, a gyűrűs **`H₂–H₆ = 8,5 ppm`**!",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A nagyZH egyik leggyakoribb csapdája: *„A ciklooktatetraén 8π elektronos, tehát antiaromás.”* **HAMIS!** A ciklooktatetraén csak *planáris* állapotban lenne antiaromás; valójában kád alakba hajolva megszünteti a folyamatos konjugációt, így **nemaromás** poliénként viselkedik (lokalizált `1,33 Å` és `1,46 Å` kötésekkel)!",
      },
      {
        t: "h",
        text: "Kondenzált policiklusos aromás szénhidrogének és benzokondenzált anionok",
        ref: "MolVil_18 · 42–44. dia",
      },
      {
        t: "p",
        text: "Kondenzált policiklusos aromás rendszerekben a Kekulé-határszerkezetek **már nem egyenértékűek**, ezért a szén–szén kötéstávolságok sem egyformák, és a teljes molekula rezonanciaenergiája kisebb, mint az egyes benzolgyűrűk rezonanciaenergiáinak összege (MolVil_18 · 42–43. dia).",
      },
      {
        t: "table",
        caption: "Kondenzált policiklusos aromás vegyületek és savas benzokondenzált szénhidrogének adatai (MolVil_18 · 42–44. dia)",
        head: ["Vegyület", "π-elektron / szerkezet", "Rezonanciaenergia vagy pKa", "Kiemelt tulajdonság a diákról"],
        rows: [
          ["Benzol", "6π (1 gyűrű)", "34–36 kcal/mol", "Minden C–C kötés egyforma: 1,40 Å"],
          ["Naftalin", "10π (2 gyűrű, 3 határszerkezet)", "61 kcal/mol", "C₁–C₂ = 1,36 Å (nagyobb kettőskötés-jelleg), C₂–C₃ = 1,42 Å"],
          ["Antracén", "14π (3 lineáris gyűrű)", "84 kcal/mol", "Br₂-vel 9,10-addíció (2 ép benzolgyűrű marad: 2×36 = 72 kcal/mol)"],
          ["Fenantrén", "14π (3 anguláris gyűrű)", "92 kcal/mol", "Stabilabb, mint az izomer antracén (8 kcal/mol többlet)"],
          ["Indén → indenid-anion", "10π (bázis hatására)", "pKa ≈ 20", "A 5-tagú gyűrű CH₂-je deprotonálva aromás 10π aniont ad"],
          ["Fluorén → fluorenid-anion", "14π (bázis hatására)", "pKa ≈ 23", "A középső 5-tagú gyűrű CH₂-je deprotonálva 14π aniont ad"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért addícionál az antracén könnyen `Br₂`-t a 9,10-es pozíciókban, miközben a benzol nem? A benzol brómaddíciója a teljes `36 kcal/mol` aromás stabilizáció elvesztésével járna. Az antracén rezonanciaenergiája `84 kcal/mol`; ha a középső gyűrű 9,10-es atomjaira addícionálódik a bróm (`9,10-dibróm-9,10-dihidroantracén`), a két szélső gyűrű **két különálló, ép benzolgyűrűként** marad meg (`2 × 36 = 72 kcal/mol`), így a molekula mindössze `84 − 72 = 12 kcal/mol` rezonanciaenergiát veszít!",
      },
      {
        t: "h",
        text: "Gyakorló feladatok: hogyan alakíthatunk át nemaromás molekulákat aromássá? (Wade 16-42)",
        ref: "Molvil_10gy · 10–12., 15. dia",
      },
      {
        t: "example",
        title: "Mintafeladat (10gy · 15. dia, Wade 16-42): Nemaromás vegyületek aromássá alakítása",
        steps: [
          "1. **(a) 1,3-ciklopentadién**: van egy `sp³` `CH₂` csoportja (4π). **Erős bázissal (`OH⁻` vagy `EtO⁻`) deprotonáljuk** → **ciklopentadienid-anion** (`6π`, aromás).",
          "2. **(b) 2,4,6-cikloheptatrien-1-ol**: a `CH–OH` szénatom `sp³`. **Savval (`H⁺`) kezelve `-OH⁻` (víz) kilép** → **tropilium-kation** (`C₇H₇⁺`, 6π + üres `pz` pálya, aromás).",
          "3. **(c) 3-klór-1-ciklopropén**: a `CH–Cl` szénatom `sp³`. **`Ag⁺`-ionnal (pl. `AgSbF₆`) `Cl⁻`-t vonunk el** → **ciklopropenilium-kation** (`C₃H₃⁺`, 2π, `n = 0`, aromás).",
          "4. **(d) Protonált pirrol (pirrolium-kation, `NH₂⁺`)**: a nitrogén `sp³`, így elvette a nemkötő párját a gyűrűtől. **Bázissal deprotonáljuk** → semleges **pirrol** (`6π`, aromás).",
          "5. **(e) Ciklooktatetraén**: 8π, nemaromás kád alak. **2 ekvivalens `Na` vagy `K` fémmel redukáljuk (+2 e⁻)** → **ciklooktatetraenid-dianion** (`C₈H₈²⁻`, `10π`, planáris aromás).",
          "6. **(f) 4-klór-4H-pirán**: a 4-es szénatom `sp³`. **`Ag⁺`-ionnal `Cl⁻`-t távolítunk el** → **pirilium-kation** (`6π`, aromás).",
        ],
        answer: "Az aromássá alakítás 3 fő stratégiája: (1) deprotonálás bázissal (+2π e⁻, pl. ciklopentadién), (2) anion-kilépés savval/`Ag⁺`-szal (üres `pz` pálya, pl. tropilium, ciklopropenilium, pirilium), (3) 2-elektronos redukció alkálifémmel (pl. COT → 10π dianion).",
      },
      {
        t: "example",
        title: "Mintafeladat (10gy · 10., 12. dia): Aromás, antiaromás vagy nemaromás?",
        steps: [
          "1. **Pirrolid-anion** (pirrolból a N–H proton eltávolítva, 10gy · 10. dia b): a nitrogénen két nemkötő elektronpár van. Az egyik a `pz` pályán adja a 6π aromás szextettet, a másik merőlegesen, a gyűrű síkjában lévő `sp²` pályán ül → **aromás (6π)**.",
          "2. **1,4-dihidropiridin** (10gy · 10. dia d): a 4-es helyzetben `sp³` `CH₂` van, ami megszakítja a gyűrűs konjugációt → **nemaromás**.",
          "3. **Piridínium-kation** (10gy · 10. dia d): a nitrogén kifelé mutató `sp²` párja protonálódott, a 6π `pz` rendszer sértetlen → **aromás (6π)**.",
          "4. **Cikloheptatrienid-anion (`C₇H₇⁻`)** (10gy · 12. dia h): 3 kettős kötés (6π) + karbanion pár (+2π) = **8π (`4n`)** → planárisan **antiaromás** (valójában elhajolva nemaromás).",
          "5. **1-metilborepin** (10gy · 12. dia h): 3 kettős kötés (6π) + a bóratom üres `pz` pályája lezárja a kört → **aromás (6π)**.",
        ],
        answer: "Mindig ellenőrizd sorban: (1) van-e `sp³` megszakítás? (2) hány π-elektron van a `pz` pályákon? (3) planáris tud-e maradni?",
      },
    ],
  },

  "gyu-hetero-szin": {
    blocks: [
      {
        t: "h",
        text: "Piridin és piridínium-kation: a külső sp² nemkötő elektronpár szerepe",
        ref: "MolVil_18 · 31. dia",
      },
      {
        t: "p",
        text: "A **piridin (`C₅H₅N`)** a benzollal izoelektronos, 6-tagú heteroaromás gyűrű. Mind az öt szénatom, mind a nitrogénatom **`sp²` hibridállapotú**, és mind a hat gyűrűatom pontosan **1–1 elektront** ad a gyűrű síkjára merőleges `pz` pályákból álló, zárt **6π aromás szextettbe**. A nitrogén öt vegyértékelektronjából kettő a szomszédos szénatomokkal alkot σ-kötést, egy a π-rendszer része, a fennmaradó **nemkötő elektronpár pedig a gyűrű síkjában, kifelé mutató `sp²` hibridpályán** helyezkedik el.",
      },
      {
        t: "ul",
        items: [
          "**Bázicitás (`pKaH ≈ 5,2`)**: mivel a piridin nitrogénjének nemkötő elektronpárja **merőleges** a `pz` pályákra és nem vesz részt a 6π aromás rendszerben, könnyedén képes protont (`H⁺`) megkötni (Brønsted-bázis) vagy fémionokhoz/elektrofilekhez koordinálódni (Lewis-bázis).",
          "**Piridínium-kation (`C₅H₅NH⁺`, MolVil_18 · 31. dia)**: a protonálódás során létrejövő piridínium-kationban a nitrogén továbbra is `sp²` hibridállapotú marad, a 6π delokalizált elektronrendszer **teljesen érintetlen**, tehát a piridínium-kation is **aromás**! Emiatt a protonfelvétel nem jár aromás stabilizáció-veszteséggel.",
          "**Összehasonlítás az alifás aminokkal**: a piridin (`pKaH ≈ 5,2`) gyengébb bázis, mint a telített piperidin (`pKaH ≈ 11,1`), mert a piridinben a nemkötő pár nagyobb s-karakterű **`sp²` pályán** (33% s-karakter) szorosabban kötődik a nitrogénmaghoz, mint a piperidin **`sp³` pályáján** (25% s-karakter) — de még így is sokkal bázisosabb a pirrolnál.",
        ],
      },
      {
        t: "h",
        text: "Pirrol, furán és tiofén: miért nem bázisos a pirrol?",
        ref: "MolVil_18 · 32. dia",
      },
      {
        t: "p",
        text: "Az 5-tagú aromás heterociklusokban — **pirrol (`X = NH`)**, **furán (`X = O`)**, **tiofén (`X = S`)** — csak **négy** `sp²` szénatom van, amelyek két kettős kötéssel mindössze **4 π-elektront** adnak. Ahhoz, hogy kialakuljon a Hückel-féle **6π aromás szextett**, a heteroatomnak be kell adnia egyik **nemkötő elektronpárját** a gyűrű síkjára merőleges `pz` pályára (a heteroatom így `sp²` hibridállapotot vesz fel).",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért elhanyagolhatóan gyenge bázis a **pirrol** (`pKaH ≈ −3,8`, majdnem 9 nagyságrenddel gyengébb a piridinnél!)? A pirrol nitrogénjének **egyetlen** nemkötő elektronpárja van, és az teljes egészében lekötött a 6π aromás szextett fenntartásában! Ha ez a nitrogénatom protont kötne meg (`N–H → NH₂⁺`), akkor `sp³` hibridállapotba kényszerülne, a `pz` pálya megszűnne, és **összeomlana a gyűrű aromaticitása** (a 10gy · 10. dia (b) és 15. dia (d) szerinti nemaromás pirrolium-kation keletkezne). Ennek az óriási energiagátnak az ára miatt a pirrol alig protonálható (erős savban inkább a szénatomján protonálódva polimerizál).",
      },
      {
        t: "table",
        caption: "Piridin vs Pirrol (és furán/tiofén) elektronszerkezeti és bázicitási összehasonlítása",
        head: ["Tulajdonság", "Piridin (`c1ccncc1`)", "Pirrol (`c1cc[nH]c1`)", "Furán / Tiofén (`X = O / S`)"],
        rows: [
          ["Gyűrűtagszám és szén-π elektronok", "6-tagú; 5 C → 5π e⁻", "5-tagú; 4 C → 4π e⁻", "5-tagú; 4 C → 4π e⁻"],
          ["Heteroatom hozzájárulása a 6π-hez", "1 e⁻ (pz pályán)", "2 e⁻ (nemkötő pár pz pályán)", "2 e⁻ (egyik pár pz pályán)"],
          ["Maradék nemkötő pár helyzete", "1 pár kifelé, sp² pályán", "Nincs szabad nemkötő pár!", "1 másik pár kifelé, sp² pályán"],
          ["Protonálódás hatása az aromaticitásra", "Aromás marad (piridínium)", "Aromaticitás MEGSZŰNIK!", "Nehézkes (nagy EN / kis bázicitás)"],
          ["Bázicitás (konjugált sav pKaH)", "Bázisos (pKaH ≈ 5,2)", "Alig bázisos (pKaH ≈ −3,8)", "Rendkívül gyenge bázis"],
        ],
      },
      {
        t: "h",
        text: "Több nitrogénatomos heterociklusok bázicitása (Wade 16-34 gyakorlat)",
        ref: "Molvil_10gy · 13–14. dia",
      },
      {
        t: "p",
        text: "A biológiailag kulcsfontosságú heterociklusok (pl. a hisztidin oldalláncát adó **imidazol**, a nukleobázisok: adenin, guanin, citozin, vagy a **pirazol**, **benzotriazol**, **7-azaindol**) egyszerre tartalmaznak **piridin-típusú (`=N–`)** és **pirrol-típusú (`–NH–`)** nitrogénatomokat. A gyakorlati vizsgafeladat (Molvil_10gy · 13. dia, Wade 16-34) mindig azt kéri, hogy **nitrogénatomonként külön** döntsük el, melyik erősen bázisos (könnyen protonálható) és melyik gyengén bázisos!",
      },
      {
        t: "example",
        title: "Mintafeladat (10gy · 13. dia, Wade 16-34): Nitrogénatomok bázicitásának osztályozása",
        steps: [
          "1. **(a) Pirazol** (5-tagú gyűrű, 1,2-diazol, `c1cn[nH]c1`): a `–NH–` nitrogén (pirrol-típusú) adja a nemkötő párját a 6π szextettbe → **gyengén bázisos**. A `=N–` nitrogén (piridin-típusú) 1 elektront ad a π-rendszerbe, nemkötő párja kifelé, `sp²` pályán ül → **erősen bázisos** (ez protonálódik, így a pirazolium-kation aromás marad — vö. 10gy · 12. dia f!).",
          "2. **(b) Morfolin** (6-tagú telített gyűrű O-val és NH-val, `C1COCCN1`): nem aromás! A nitrogén `sp³` hibridizációjú, nemkötő elektronpárja teljesen szabad → **erősen bázisos**.",
          "3. **(c) Oxazol** (5-tagú gyűrű O-val és `=N–`-nel, `c1cocn1`): az oxigén adja a 2π elektront a 6π szextettbe, a `=N–` nitrogén pedig piridin-típusú (`sp²` nemkötő pár kívül) → **erősen bázisos**.",
          "4. **(d) Benzotriazol** (benzolhoz kondenzált 5-tagú triazolgyűrű, egy `–NH–` és két `=N–`): a `–NH–` (pirrol-típusú) párja a 10π aromás rendszer része → **gyengén bázisos**; a két `=N–` (piridin-típusú) párja külső `sp²` pályán ül → **erősen bázisos**.",
          "5. **(e) 7-Azaindol** (piridin + pirrol kondenzálva): a 6-tagú gyűrű `=N–` atomja piridin-típusú → **erősen bázisos**; az 5-tagú gyűrű `–NH–` atomja pirrol-típusú (párja a 10π aromás rendszerben) → **gyengén bázisos**.",
        ],
        answer: "Gyors szabály: aromás gyűrűben a kettős kötésű `=N–` (piridin-típusú) **erősen bázisos**, az egyes kötésű `–NH–` (pirrol-típusú) **gyengén bázisos**; telített gyűrűben az `sp³` `–NH–` mindig **erősen bázisos**.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Vizsgacsapda a **hisztidin / imidazol** és a **pirazol** esetében: sokan azt hiszik, hogy a `–NH–` nitrogén protonálódik, mert „már van rajta hidrogén”. Pont fordítva! A `–NH–` elektronpárja tartja össze a 6π aromás gyűrűt; mindig a **kettős kötésű `=N–` (piridin-típusú)** nitrogén veszi fel a protont!",
      },
      {
        t: "h",
        text: "Konjugált π-rendszerek molekulapályái: az allilrendszertől az 1,3,5-hexatriénig",
        ref: "MolVil_18 · 24., 26–27. dia & 10gy · 2–3. dia",
      },
      {
        t: "p",
        text: "A nyílt láncú konjugált kettős kötések elektronszerkezetét a lineárisan kapcsolódó `pz` atompályák kombinációjával keletkező **π molekulapályák (MO)** írják le. Általános szabály (10gy · 3. dia): `N` darab szomszédos `pz` atompályából pontosan `N` darab π molekulapálya jön létre, és a **`k`-adik energiaszinten a csomósíkok (node-ok) száma `k − 1`**. Minél több a csomósík, annál magasabb a pálya energiája.",
      },
      {
        t: "ul",
        items: [
          "**3 C-atomos allilrendszer (10gy · 2. dia, Wade Figure 15-12)**: 3 `pz` pályából 3 MO alakul ki: kötő **`π₁`** (0 csomósík, minden fázis azonos), nemkötő **`π₂`** (1 csomósík a középső C-atomon, energiája az izolált `p` pályáéval azonos), lazító **`π₃*`** (2 csomósík). Az **allil-kation (`2π`)** csak a `π₁`-et tölti be (`π₂` üres); az **allil-gyök (`3π`)** 1 elektront tesz a `π₂`-re; az **allil-anion (`4π`)** 2 elektront tesz a `π₂`-re. Ezért mindhárom részecske rezonanciával stabilizált, a töltés/gyök kizárólag a két szélső C-atomon jelenik meg!",
          "**4 C-atomos buta-1,3-dién (MolVil_18 · 24. dia)**: kötéstávolságai **`C₁=C₂ = 1,34 Å`**, **`C₂–C₃ = 1,48 Å`** (részleges kettőskötés-jelleg a `C₂–C₃` átfedés miatt!), **`C₃=C₄ = 1,34 Å`**. 4 MO keletkezik: `π₁` és `π₂` kötő (4 elektronnal betöltve, HOMO = `π₂`), `π₃*` és `π₄*` lazító (üres, LUMO = `π₃*`).",
          "**A HOMO–LUMO rés szűkülése a lánc növekedésével (10gy · 3. dia)**: ahogy 2-ről 4-re, majd 6-ra növeljük a konjugált `pz` pályák számát, a kötő és lazító szintek egyre sűrűbben helyezkednek el a nemkötő szint körül. Ennek következtében a **HOMO energiája nő**, a **LUMO energiája csökken**, tehát az **`E_LUMO − E_HOMO` (`ΔE`) energiakülönbség folyamatosan csökken**!",
        ],
      },
      {
        t: "mono",
        lines: [
          "Konjugációs hossz növekedése → ΔE csökkenése → λmax (UV-Vis) növekedése:",
          "  Etén (1 db C=C, 2 pz)              : E_LUMO − E_HOMO → λmax = 171 nm  (távoli UV, színtelen)",
          "  1,3-Butadién (2 konj. C=C, 4 pz)   : E_LUMO − E_HOMO → λmax = 217 nm  (UV, színtelen)",
          "  1,3,5-Hexatrién (3 konj. C=C, 6 pz): E_LUMO − E_HOMO → λmax = 258 nm  (UV, színtelen)",
          "  β-Karotin (11 konj. C=C, 22 pz)    : E_LUMO − E_HOMO → λmax = 454 nm  (látható kék elnyelés → narancssárga!)",
        ],
      },
      {
        t: "h",
        text: "A konjugáció és a szín összefüggése: természetes és szintetikus festékek",
        ref: "MolVil_18 · 28–29. dia",
      },
      {
        t: "p",
        text: "A MolVil_18 28. diája négy tömör pontban foglalja össze a szerves vegyületek színének fizikai eredetét: (1) a HOMO–LUMO pályák energiakülönbsége egyre kisebb, ahogy nő a konjugált kettős kötések száma; (2) kellően kiterjedt konjugáció esetén (jellemzően kb. 7–8 vagy több konjugált kettős kötés, ill. kondenzált/heteroatomos kromoforok) ez az energiakülönbség a **látható fény tartományába (`400–700 nm`)** esik; (3) a megvilágító fény hatására a **HOMO elektronok gerjesztődnek (a LUMO-ra ugranak)**, elnyelve a `ΔE = h·c / λ` hullámhossznak megfelelő fotonokat; (4) a megmaradó (visszaverődő vagy áteresztett) fény **színes lesz**, mert az összetett fehér fényből hiányzik az elnyelt szín (a **komplementer színt** látjuk).",
      },
      {
        t: "table",
        caption: "A MolVil_18 28–30. dián szereplő színes vegyületek, abszorpciós maximumaik és kromofor-típusaik",
        head: ["Vegyület", "Elnyelési λmax (nm)", "Látott szín / forrás", "Kromofor / konjugált rendszer"],
        rows: [
          ["β-Karotin", "454 nm (ε = 140 000)", "Narancssárga (kéket nyel el)", "11 konjugált C=C (karotinoid)"],
          ["Zeaxantin", "452 nm, 483 nm", "Sárga (kukorica)", "11 konjugált C=C + 2 OH (karotinoid)"],
          ["Kvercetin", "372 nm", "Vöröses-narancs (szőlő, hagyma)", "Flavon (benzol + piron + benzol konjugáció)"],
          ["Echinochrome A", "462, 497, 533 nm", "Vörös (tengeri sün)", "Naftokinon + OH csoportok"],
          ["Cianidin-klorid", "535 nm", "Bíborvörös (cseresznye, virágok)", "Antocianin (aromás pirilium + benzolgyűrűk)"],
          ["Indigó", "602 nm", "Kék (növények, farmerfesték)", "Indigoid keresztkonjugált rendszer (N, C=O)"],
          ["Tűroszi bíbor / Mauveine A", "látható tartomány", "Bíbor / lila (első szintetikus festék)", "6,6'-dibrómindigó / fenazinium kromofor"],
          ["FD&C Blue #2 / Yellow #6", "látható tartomány", "Indigókármin (kék) / Sunset Yellow", "Szulfonált indigoid / azo-festék (`–N=N–`)"],
        ],
      },
      {
        t: "h",
        text: "A fenolftalein színváltásának molekuláris oka (sp³ megszakítás vs sp² kinoid konjugáció)",
        ref: "MolVil_18 · 30. dia",
      },
      {
        t: "p",
        text: "A MolVil_18 30. diájának alján szereplő klasszikus feladat a **fenolftalein** sav-bázis indikátor színváltását magyarázza meg kizárólag a hibridizáció és a konjugáció nyelvén. A fenolftalein **pH 8 alatt színtelen** (A szerkezet), **pH 8 felett (`HO⁻` hatására) élénkvörös** (B szerkezet).",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért színtelen az **A** forma és miért vörös a **B** forma? Az **A formában** (pH < 8) a molekula középső szénatomja egy 5-tagú lakton gyűrű tagjaként **`sp³` hibridállapotú** (négy egyes kötése van). Ez a központi `sp³` szénatom **elszigeteli egymástól** a három különálló benzolgyűrűt — a konjugáció nem tud átfutni rajta, így minden gyűrű csak az UV-tartományban nyel el → **színtelen**. Lúgos közegben (`HO⁻`, pH > 8) a lakton gyűrű felnyílik, a központi szénatom **`sp²` hibridállapotúvá** válik (kinoid `C=C` és `C=O` szerkezet alakul ki), így egyetlen hatalmas, **folyamatosan konjugált `sp²` π-rendszer** köti össze a gyűrűket! A HOMO–LUMO rés lecsökken a látható tartományba → a molekula **élénkvörös** lesz.",
      },
      {
        t: "h",
        text: "Színes-e? — a Wade 15-39 gyakorlati döntési algoritmus",
        ref: "Molvil_10gy · 4–6. dia",
      },
      {
        t: "p",
        text: "A 10gy gyakorlat 4–6. diáin szereplő **Wade 15-39** feladatcsoport pontosan a nagyZH egyik jellegzetes képfelismerő feladata: egy összetett szerves szerkezetről el kell dönteni, hogy **valószínűleg színes-e vagy színtelen**, és színes esetben meg kell jelölni a folyamatos `sp²` konjugált rendszert. A döntés kulcsa: **keressük meg, van-e legalább ~7–8 (vagy több kondenzált gyűrűn és heteroatomon átfutó) megszakítatlan `sp²` konjugált egység!**",
      },
      {
        t: "example",
        title: "Mintafeladat (10gy · 4–6. dia, Wade 15-39): Színes vagy színtelen?",
        steps: [
          "1. **(a) Fenoxazinium-típusú festék** (3 kondenzált gyűrű `O`, `N`, `=N⁺(CH₃)₂` csoportokkal): az egész 3-gyűrűs vázon és a töltött nitrogénig végigfut a megszakítatlan `sp²` konjugáció → **SZÍNES**.",
          "2. **(b) Telítetlen karbonsav-származék**: két elszigetelt `C=C` kötés és `C=O`, de közöttük több `sp³` `CH₂` és `CH` szénatom vágja ketté a láncot (max. 2 konjugált kötés együtt) → **SZÍNTELEN**.",
          "3. **(c) Antrakinon-származék (kárminsav-típusú mag)** és **(d) Azo-festék (`Ar–N=N–Ar'`, szulfonátos naftol-származék)**: a (c)-ben mindhárom gyűrű és a két `C=O` csoport, a (d)-ben pedig a benzolgyűrű, az `–N=N–` azocsoport és a naftalingyűrű egyetlen folytonos `sp²` rendszert alkot → mindkettő **SZÍNES**.",
          "4. **(e) Morfin/kodein-típusú alkaloid** és **(h) Nitro-szteroid** és **(k) Klórozott aminoketon**: bár van bennük egy-egy benzolgyűrű vagy izolált `C=C` / `C=O` / `NO₂` csoport, a gyűrűrendszerek nagy része **`sp³` szénatomokból** áll, így nincs kiterjedt konjugáció → mindhárom **SZÍNTELEN**.",
          "5. **(f) Kinoid triarilmetán-festék**, **(g) Eritrozin (jódos xantén-festék)**, **(i) Kantaxantin (11 `C=C` + 2 `C=O` karotinoid)** és **(j) Tartrazin (azo-festék)**: mindegyikben hatalmas, megszakítatlan `sp²` (és heteroatom nemkötő párokkal bővített) konjugált rendszer fut végig a molekulán → mind a négy **SZÍNES**.",
        ],
        answer: "Színesek: (a), (c), (d), (f), (g), (i), (j). Színtelenek: (b), (e), (h), (k). A kiterjedt konjugációt egyetlen közbeékelődött `sp³` szénatom is megszakítja!",
      },
    ],
  },
};
