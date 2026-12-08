export const QUESTION_DETAIL = {
  "q-069": {
    blocks: [
      {
        t: "p",
        text: "A gyűrűs szerves vegyületek elsődleges topológiai felosztása a molekulában található zárt gyűrűk számán alapul (MolVil_18 · 2–3. dia). A **monociklusos** vegyületek pontosan egyetlen zárt gyűrűt tartalmaznak (egyetlen kötés elhasításával nyílt láncúvá válnak, pl. ciklohexán, benzol, piridin, furán). Ezzel szemben a **policiklusos** vegyületekben kettő vagy több gyűrű kapcsolódik össze — ezeket a **közös atomok és közös élek száma** alapján öt pontosan elkülöníthető altípusba soroljuk:",
      },
      {
        t: "table",
        caption: "A policiklusos vegyületek öt topológiai altípusa (MolVil_18 · 2–3. dia)",
        head: ["Altípus", "Közös atomok / élek szabálya", "Példavegyületek"],
        rows: [
          ["Izolált gyűrűs", "0 közös atom; gyűrűket egyszeres/kétszeres kötés köti össze (kapcsolódás = gyűrűszám − 1)", "Bifenil"],
          ["Spirociklusos", "Pontosan 1 közös atom (spiroatom), 0 közös él; a gyűrűk síkja merőleges", "Spiro[3.3]heptán, spiro[4.5]dekán"],
          ["Orto-kondenzált", "Két gyűrűnek 2 szomszédos közös atomja (1 közös éle) van; n közös él → 2n közös atom", "Naftalin, antracén, fenantrén"],
          ["Orto- és peri-kondenzált", "n közös élhez kevesebb mint 2n közös atom tartozik (egy atom 3 gyűrűhöz is tartozhat)", "Pirén (5 él, 6 közös atom)"],
          ["Áthidalt gyűrűs", "Több közös atom (hídfőatomok), amelyeket legalább 3 különálló láncút (híd) köt össze", "Biciklo[2.2.2]oktán, norbornán, kubán"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori szóbeli hiba, hogy a hallgató az **orto- és peri-kondenzált** rendszert egyszerűen „többgyűrűsnek” mondja, holott a pontos matematikai megkülönböztetés a `2n` közös atom (orto) vs `< 2n` közös atom (orto és peri) szabálynál húzódik!",
      },
    ],
  },

  "q-070": {
    blocks: [
      {
        t: "p",
        text: "A MolVil_18 4. diája szerinti pontos definíció alapján az **annulének** a **`CₙHₙ`** (`n > 6`, páros gyűrűtagszám) vagy **`CₙHₙ₊₁`** (`n > 6`, páratlan gyűrűtagszám) általános képletű, **maximális számú nem kumulált kettős kötést tartalmazó, szubsztituálatlan monociklusos szénhidrogének**. A gyűrűtagszámot szögletes zárójelben írjuk a név elé (`[n]annulén`).",
      },
      {
        t: "ul",
        items: [
          "**Páros `n` (`CₙHₙ` képlet)**: minden szénatom egy `CH` egység, így a gyűrű mentén végig váltakozó egyes és kettős kötések futnak. A dián szereplő konkrét `CₙHₙ` példák: **`[10]annulén` (`C₁₀H₁₀`)** és idézőjelben a **`'[6]annulén'` = benzol (`C₆H₆`)**. További nevezetes `CₙHₙ` annulének: `[4]annulén` (ciklobutadién, `C₄H₄`), `[8]annulén` (ciklooktatetraén, `C₈H₈`), `[14]annulén` (`C₁₄H₁₄`), `[18]annulén` (`C₁₈H₁₈`).",
          "**Páratlan `n` (`CₙHₙ₊₁` képlet)**: mivel páratlan számú szénatomnál egy szénatomra nem jut kettős kötés (kumulált `C=C=C` kötés nélkül), egy telített `CH₂` csoport marad a gyűrűben; pl. **`1H-[9]annulén` (`C₉H₁₀`)**.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért zárja ki a definíció a kumulált kettős kötéseket? Mert kumulált (`C=C=C`) kötések megengedésével egy adott gyűrűméretben a kettős kötések száma nem lenne egyértelműen váltakozó (`sp²` konjugált), hanem `sp` hibridizációjú, merőleges π-pályájú szakaszok jelennének meg, amelyek megtörik a gyűrűs konjugációt.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Vizsgán ügyelj arra, hogy a definíció mind a négy pillérét kimondd: (1) `CₙHₙ` / `CₙHₙ₊₁` általános képlet, (2) **monociklusos** szénhidrogén, (3) **szubsztituálatlan**, (4) **maximális számú, nem kumulált** kettős kötés!",
      },
    ],
  },

  "q-071": {
    blocks: [
      {
        t: "p",
        text: "**Heterociklusos vegyületeknek** nevezzük azokat a gyűrűs vegyületeket, amelyeknek a gyűrűvázában szénatomo(ka)t és legalább egy széntől eltérő atomot — **heteroatomot** (leggyakrabban O, N, S, ritkábban P, B) — egyaránt találunk (MolVil_18 · 5. dia). A források szerint a heterociklusokat négy egymást kiegészítő szempont szerint osztályozzuk:",
      },
      {
        t: "ol",
        items: [
          "**Telítettség foka szerint**: **telített** heterociklusok (a gyűrűben csak egyszeres kötések vannak, pl. oxirán, tetrahidrofurán/oxolán, piperidin, 1,4-dioxán, morfolin) vs **telítetlen** heterociklusok (kettős kötést tartalmazó, kiemelten a maximálisan telítetlen aromás gyűrűk: furán, pirrol, tiofén, piridin, pirimidin).",
          "**Gyűrűtagszám szerint**: a gyűrűben lévő összes atom (szén + heteroatomok) száma, a Hantzsch–Widman rendszerben jellemzően 3-tól 10-tagúig (pl. 3-tagú `-irán/-irén`, 5-tagú `-olán/-ol`, 6-tagú `-án/-in`, 7-tagú `-epán/-epin`).",
          "**Heteroatomok minősége szerint**: oxigéntartalmú (`oxa-`), kéntartalmú (`tia-`), nitrogéntartalmú (`aza-`) gyűrűk; vegyes heteroatomoknál a szigorú prioritási sorrend **`O > S > N > P`** (pl. 1,3-oxazol, 1,3-tiazol).",
          "**Heteroatomok száma szerint**: egy heteroatomos (pl. piridin, pirrol, furán), két heteroatomos (`di-`, pl. pirazol, imidazol, pirimidin, pirazin) vagy több heteroatomos (`tri-`, `tetra-`, pl. triazol, triazin) rendszerek.",
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "A szóbeli válaszban kiváló összekötés, ha megemlíted a biológiai jelentőséget is: a DNS/RNS nukleobázisai (purin-, pirimidingyűrű), a hisztidin (imidazol), a triptofán (indol) és a prolin (pirrolidin) mind heterociklusos vegyületek.",
      },
    ],
  },

  "q-072": {
    blocks: [
      {
        t: "p",
        text: "A **heteroannulének** a lehető legnagyobb számú **nem kumulált** kettős kötést tartalmazó monociklusos heterociklusok, amelyek formálisan az annulénekből kétféle atomcserével származtathatók (MolVil_18 · 6. dia): (1) egy **`CH` csoport helyettesítése `X` heteroatommal** (a gyűrűméret változatlan marad), vagy (2) egy **`HC=CH` csoport helyettesítése `X` heteroatommal** (a gyűrű eggyel kisebb tagszámú lesz).",
      },
      {
        t: "ul",
        items: [
          "**Benzol → Piridin (`CH → N` csere)**: a benzol (`[6]annulén`, `C₆H₆`) egyik `CH` egységét egy háromvegyértékű nitrogénatommal helyettesítve a 6-tagú **piridint (`C₅H₅N`)** kapjuk.",
          "**Miért izoelektronos a piridin a benzollal?** A lecserélt `CH` egység szénatomja két σ-kötést alkotott a gyűrűben, egyet kifelé a hidrogénnel, és pontosan **1 elektront adott a `pz` π-rendszerbe**. A helyére lépő `sp²` nitrogénatom ugyancsak két σ-kötést alkot a szomszédos szénatomokkal, pontosan **1 elektront ad a `pz` π-rendszerbe**, a maradék két vegyértékelektronja pedig kifelé mutató nemkötő elektronpárként (a korábbi `C–H` kötés helyén!) ül egy `sp²` hibridpályán. Így mindkét gyűrűben pontosan **6 delokalizált π-elektron** kering (azonos π-elektronszám és gyűrűtopológia → izoelektronosak!).",
          "**Összehasonlítás a `HC=CH → NH` úttal**: ha a benzol egy `HC=CH` (2π) egységét `NH`-ra cseréljük, a 5-tagú **pirrolt (`C₄H₅N`)** kapjuk, amely szintén izoelektronos a benzollal (6π), mert a nitrogén a teljes nemkötő párját (2π e⁻) beadja a `pz` rendszerbe.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Az izoelektronos kapcsolat magyarázza, hogy mind a piridin, mind a pirrol stabilis, 6π elektronos aromás vegyület — mégis teljesen eltérő a bázicitásuk, mert a piridinben maradt egy szabad `sp²` elektronpár a gyűrű síkjában, míg a pirrolban az elektronpár a π-szextett része.",
      },
    ],
  },

  "q-073": {
    blocks: [
      {
        t: "p",
        text: "A **hipotetikus 1,3,5-ciklohexatrién** a benzol lokalizált modellje: váltakozó három egyes (`C(sp²)–C(sp²) ≈ 1,48 Å`) és három kettős (`C(sp²)=C(sp²) ≈ 1,32 Å`) kötésből álló, rezonancia nélküli hatszög lenne (MolVil_18 · 8., 31. dia). Ezzel szemben a valódi benzolban minden szén–szén kötés egyforma (**`1,40 Å`**), és termodinamikailag sokkal stabilabb a lokalizált modellnél.",
      },
      {
        t: "p",
        text: "Ezt a többletstabilitást számszerűsíti a **rezonanciaenergia**: definíció szerint a **valódi molekula tényleges energiája és a legalacsonyabb energiájú lokalizált határszerkezet számított energiája közötti különbség** (MolVil_18 · 13. dia). Meghatározása két kísérleti úton történik a diák szerint:",
      },
      {
        t: "ol",
        items: [
          "**Atomizációs hőből (MolVil_18 · 13. dia)**: az **atomizációs hő** (amelyet égéshőből határoznak meg) az az energia, amely 1 mol gáz halmazállapotú molekula szabad atomokra bontásához szükséges. A valódi benzol **mért atomizációs hője `1323 kcal/mol`**. Ha egy lokalizált Kekulé-határszerkezet (A vagy B: 6 db `C–H`, 3 db `C–C`, 3 db `C=C` kötés) atomizációs hőjét az átlagos kötési energiákból (KE) összeadjuk, **`1289 kcal/mol`**-t kapunk. A kettő különbsége adja a benzol rezonanciaenergiáját: **`1323 − 1289 = 34 kcal/mol`**.",
          "**Empirikus rezonanciaenergia hidrogénezéshőből (MolVil_18 · 13. és 19. dia)**: a ciklohexén hidrogénezéshője `−120 kJ/mol` (`−28,6 kcal/mol`). Három független kettős kötésre `3 × (−120) = −360 kJ/mol` várható, a valódi benzolé azonban csak `−210 kJ/mol` (`−49,3 kcal/mol`) → a különbség **`3 × (−120) − (−210) = −150 kJ/mol` (`~36 kcal/mol`)** (illetve a 1,3-ciklohexadién `−55,4 kcal/mol`-os értékéből extrapolált `−82,2 kcal/mol`-hoz képest `−32,9 kcal/mol` delokalizációs energia).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Ne keverd össze a **kötési disszociációs energiát (KDE)** az **átlagos kötési energiával (KE)**! A lokalizált ciklohexatrién `1289 kcal/mol`-os számításához mindig az átlagos kötési energiákat (KE, 12. dia táblázata) használják.",
      },
    ],
  },

  "q-074": {
    blocks: [
      {
        t: "p",
        text: "Ahhoz, hogy egy gyűrűs molekula vagy ion **aromás** legyen (extra rezonancia-stabilizáció, elektrofil szubsztitúciós reakciókészség, külső protonokat árnyékoláscsökkentő gyűrűáram), a MolVil_18 20. diája szerint **mindhárom Hückel-feltételnek egyszerre kell teljesülnie**:",
      },
      {
        t: "ol",
        items: [
          "**1. Folyamatosan konjugált gyűrűs rendszer (`pz` atompályán)**: a gyűrű minden egyes atomjának rendelkeznie kell a gyűrű síkjára merőleges `pz` atompályával (`sp²` vagy `sp` szén/heteroatom, ill. üres `pz` pálya kationnál vagy bóratomnál). Ha akár egyetlen `sp³` szénatom (`CH₂`) megszakítja a kört (pl. 1,3-ciklopentadién, 1,4-dihidropiridin), vagy ha a lánc nem záródik gyűrűbe (pl. *cisz*-1,3,5-hexatrién, ahol `C(1)` és `C(6)` között nulla az átfedés, 25. dia), a rendszer **nem aromás**.",
          "**2. `4n + 2` elektron részvétele a delokalizációban (Hückel-szabály)**: ahol `n = 0, 1, 2, 3, ...`, vagyis **`2, 6, 10, 14, 18, ...`** delokalizált π-elektron szükséges. Kvantumkémiai oka a **Frost-kör**: a csúcsával lefelé körbe írt sokszögben a legalacsonyabb kötő pálya egyszeres (`2 e⁻`), a felette lévők párosával degeneráltak (`4n e⁻`), így pontosan `4n + 2` elektron tölti be maradéktalanul, párosított spinekkel az összes kötő MO-t.",
          "**3. Koplanáris (vagy közel koplanáris) atomváz**: a szomszédos `pz` pályák csak akkor fednek át hatékonyan, ha tengelyeik párhuzamosak. A nagy stabilizáció kényszeríti síkba a gyűrűt (pl. benzol, `C₅H₅⁻`, `C₇H₇⁺`, `C₈H₈²⁻`). Ha sztérikus akadály vagy `4n` elektron miatti elhajlás megtöri a síkalkatot, megszűnik az aromaticitás.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A benzol azért **sokkal stabilisabb** a lineáris `1,3,5-hexatriénnél` (20. dia), mert a zárt gyűrűs köráram minden kötő pályát lejjebb tol (különösen a 0 csomósíkú `Ψ₁`-et `α + 2β`-ig), és eltünteti a láncvégek miatti csomópontokat.",
      },
    ],
  },

  "q-075": {
    blocks: [
      {
        t: "p",
        text: "A **benzol (`C₆H₆`, 6π)** és a **1,3-ciklobutadién (`C₄H₄`, 4π)** a Hückel-szabály két ellentétes végletét testesíti meg (MolVil_18 · 20–23., 35–38., 41. dia). Mindkettő gyűrűs, koplanáris és folyamatosan konjugált `sp²` szénhidrogén — stabilitásbeli szakadékukat kizárólag a **delokalizációban részt vevő π-elektronok száma** (`4n + 2` vs `4n`) okozza.",
      },
      {
        t: "table",
        caption: "A benzol (aromás) és az 1,3-ciklobutadién (antiaromás) összehasonlítása (MolVil_18 · 23., 36–38., 41. dia)",
        head: ["Szempont", "Benzol (`C₆H₆`)", "1,3-Ciklobutadién (`C₄H₄`)"],
        rows: [
          ["π-elektronok száma", "6π → `4n + 2` (`n = 1`), **aromás**", "4π → `4n` (`n = 1`), **antiaromás**"],
          ["Frost-kör MO betöltés", "3 kötő pálya (Ψ₁, Ψ₂, Ψ₃) teljesen telített (6 e⁻, mind párosított)", "1 kötő pálya (2 e⁻) + 2 degenerált **nemkötő** pálya (1–1 e⁻!)"],
          ["Geometria és kötéshosszak", "Szabályos hatszög, minden C–C = 1,40 Å", "Téglalapra torzul (nem diradikális!), lokalizált C=C és C–C"],
          ["Stabilitás nyílt analóghoz képest", "Sokkal stabilabb az 1,3,5-hexatriénnél (+34–36 kcal/mol)", "Sokkal instabilabb az 1,3-butadiénnél (szobahőn azonnal dimerizál)"],
          ["NMR gyűrűáram hatása", "Külső H-atomok δ-ja nő (7–8 ppm)", "Külső H-atomok δ-ja csökken (paramágneses gyűrűáram)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A MolVil_18 36–38. és 41. diája külön hangsúlyozza: a négyzetes ciklobutadiénben a két legmagasabb energiájú elektron két degenerált **nemkötő** pályára kényszerülne (triplet diradikális, Hund-szabály). Hogy ezt elkerülje, a molekula **téglalap alakúra torzul** (a két nemkötő szint felhasad, így a két elektron párosodik az alacsonyabbon — ezért a 38. dia szerint **nem diradikális**, de a téglalapban lévő gyűrűfeszültség és elektronikus destabilizáció miatt továbbra is extrém instabil antiaromás vegyület!).",
      },
    ],
  },

  "q-076": {
    blocks: [
      {
        t: "p",
        text: "**Antiaromás vegyületeknek** nevezzük azokat a gyűrűs konjugált rendszereket, amelyek a gyűrűs elektronáram destabilizáló hatása miatt **sokkal kevésbé stabilisak (magasabb energiájúak), mint a megfelelő nyílt láncú nemaromás vegyület** (például a 1,3-ciklobutadién sokkal instabilabb, mint a lineáris 1,3-butadién; MolVil_18 · 35. dia).",
      },
      {
        t: "ol",
        items: [
          "**1. Folyamatosan konjugált gyűrűs rendszer (`pz` atompályán)**: minden gyűrűatom `sp²` (vagy üres `pz` pályás), nincs `sp³` megszakítás.",
          "**2. `4n` elektron részvétele a delokalizációban (Hückel-szabály)**: ahol `n = 1, 2, 3, ...`, vagyis **`4, 8, 12, ...`** π-elektron kering a gyűrűben. A Frost-körben ez mindig azt eredményezi, hogy a legfelső 2 elektron két degenerált nemkötő pályára kerül.",
          "**3. A gyűrűrendszert alkotó atomváz koplanáris (vagy közel koplanáris) legyen**: a gyűrű nem tud kitérni a síkból (pl. a kis 4- vagy 5-tagú gyűrűk merevsége miatt).",
        ],
      },
      {
        t: "ul",
        items: [
          "**Kísérleti példák a diákról (MolVil_18 · 35., 38. dia)**: **1,3-ciklobutadién** (`4π`, téglalappá torzul, azonnal dimerizálódik) és **ciklopentadienil-kation (`C₅H₅⁺`, 4π)** — az 5-jód-1,3-ciklopentadién `Ag⁺`-ionnal egyáltalán nem ad karbokationt, míg a telített jód-ciklopentán könnyen reagál!",
          "**Spektroszkópiai jellemző**: a fellépő **paramágneses gyűrűáram** a külső hidrogénatomok ¹H NMR kémiai eltolódását **lefelé** (alacsonyabb ppm irányába) tolja a nemaromás analóghoz képest.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Mindig tedd hozzá a különbséget az **antiaromás** és a **nemaromás** között: ha egy `4n` π-elektronos gyűrű elég nagy és rugalmas ahhoz, hogy **kihajoljon a síkból** (pl. ciklooktatetraén, `8π`, kád alak), akkor a 3. feltétel nem teljesül → **nemaromás**, nem pedig antiaromás!",
      },
    ],
  },

  "q-077": {
    blocks: [
      {
        t: "p",
        text: "A **ciklopentadienid-anion (`C₅H₅⁻`)** és a **cikloheptatrienilium-kation (tropilium-kation, `C₇H₇⁺`)** a nem 6-tagú, ionos **π-szextett** aromás rendszerek iskolapéldái (MolVil_18 · 32–34. dia). Mindkettő pontosan teljesíti a Hückel-szabály mindhárom feltételét:",
      },
      {
        t: "ul",
        items: [
          "**Ciklopentadienid-anion (`C₅H₅⁻`, 5-tagú gyűrű, 6π)**: a kiindulási 1,3-ciklopentadiénben 4 `sp²` szénatom (2 kettős kötés = `4π e⁻`) és 1 `sp³` `CH₂` csoport van (nem aromás). Egy proton leadásakor a negatív töltésű szénatom `sp²` hibridállapotba rendeződik, a visszamaradó nemkötő elektronpárja (`+2π e⁻`) a `pz` pályára kerül → folytonos gyűrűs konjugáció, planáris váz, **`4 + 2 = 6π` (`4·1 + 2`)** elektron! A Frost-körbe csúcsával lefelé írt ötszögben (33. dia) pontosan 3 kötő pálya (1 alsó + 2 degenerált) van a nemkötő szint alatt, mindegyik telített, és mind az 5 szénatom teljesen egyenértékű.",
          "**Cikloheptatrienilium- / tropilium-kation (`C₇H₇⁺`, 7-tagú gyűrű, 6π)**: a cikloheptatrienolból `-OH⁻` kilépésével (34. dia) képződik. A 3 kettős kötés **`6π`** elektront ad, a pozitív töltésű 7. szénatom **`sp²` hibridállapotú üres `pz` pályája** pedig bezárja a folytonos konjugált kört → planáris, **`6π` (`4·1 + 2`)** aromás kation!",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért olyan erős sav a **ciklopentadién** (`pKa = 15–16`, MolVil_18 · 32–33. dia; vö. közönséges alkánok `pKa ≈ 50`, alkének `pKa ≈ 44`)? Egy sav erősségét a konjugált bázisának (anionjának) stabilitása szabja meg. Míg a ciklopentadién önmagában **nem aromás** (az `sp³` `CH₂` megszakítja a kört), egyetlen `H⁺` leadásával **rendkívül stabil, 6π aromás ciklopentadienid-anion** keletkezik! Ez az óriási aromás stabilizációs nyereség több mint 30 `pKa`-egységgel (10³⁰-szorosan!) megnöveli a ciklopentadién savasságát, így már vizes/alkoholos `OH⁻` vagy `EtO⁻` bázissal is könnyen deprotonálható (hasonló okból savas az indén `pKa ≈ 20` → `10π` és a fluorén `pKa ≈ 23` → `14π` is, 44. dia).",
      },
    ],
  },

  "q-078": {
    blocks: [
      {
        t: "p",
        text: "A szerves vegyületek színe és a **konjugált kettős kötések** száma közötti közvetlen fizikai összefüggést a molekulapálya-elmélet magyarázza meg (MolVil_18 · 26–30. dia, 10gy · 3–6. dia). Ha `N` darab `sp²` szénatom `pz` pályája folyamatosan konjugálódik, `N` darab π molekulapálya jön létre (`N/2` kötő és `N/2` lazító), amelyek energiaszintjei egyre sűrűbben helyezkednek el a nemkötő energiaszint körül.",
      },
      {
        t: "ol",
        items: [
          "**HOMO–LUMO energiarés (`ΔE`) csökkenése**: minden egyes újonnan hozzákapcsolt konjugált kettős kötéssel a legmagasabb betöltött molekulapálya (**HOMO**) energiája **nő**, a legalacsonyabb üres pálya (**LUMO**) energiája pedig **csökken**. Ennek eredőjeként a **`ΔE = E_LUMO − E_HOMO`** gerjesztési energia folyamatosan csökken.",
          "**Következmény az UV/Vis spektrumban (batokróm / vöröseltolódás)**: mivel a foton energiája és hullámhossza fordítottan arányos (`ΔE = h·c / λ`), a kisebb `ΔE` **egyre nagyobb hullámhosszú (`λmax`)** fényelnyelést jelent. Konkrét értékek a diákról (10gy · 3. dia, MolVil_18 · 28–29. dia): **etén** (`1 C=C`): **`171 nm`** (UV, színtelen) → **1,3-butadién** (`2 C=C`): **`217 nm`** (UV, színtelen) → **1,3,5-hexatrién** (`3 C=C`): **`258 nm`** (UV, színtelen) → **β-karotin** (`11 konjugált C=C`): **`454 nm`** (`ε = 140 000`, kék fényt nyel el → **narancssárga**!).",
          "**Látott szín kialakulása**: amikor `λmax` eléri a **400–700 nm-es látható tartományt** (kb. 7–8 vagy több konjugált kettős kötésnél, ill. heteroatomos/aromás festékeknél, mint **indigó 602 nm**, **cianidin-klorid 535 nm**, **zeaxantin 452/483 nm**), a molekula HOMO elektronjai a látható fény adott hullámhosszát elnyelve a LUMO-ra gerjesztődnek; szemünk a fehér fényből megmaradó **komplementer színt** látja.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A **fenolftalein** (MolVil_18 · 30. dia) és a **Wade 15-39** feladatok (10gy · 4–6. dia) legfontosabb tanulsága: nem elég, ha sok kettős kötés van a molekulában — a konjugációnak **folyamatosnak (`sp²`)** kell lennie! Ha egyetlen **`sp³` szénatom** megszakítja a láncot (mint a fenolftalein színtelen laktonformájában), a `λmax` visszaugrik az UV-ba és a vegyület színtelen marad.",
      },
    ],
  },

  "q-079": {
    blocks: [
      {
        t: "p",
        text: "A **ciklooktatetraén (`C₈H₈`, `[8]annulén`)** a Hückel-szabály és a molekulageometria kölcsönhatásának tankönyvi bizonyítéka (MolVil_18 · 39–41. dia). Mivel 4 kettős kötésében **8 π-elektron** van (`4n`, `n = 2`), teljesen másként viselkedne kényszerített planáris állapotban, mint tényleges, ellazult kád konformációjában:",
      },
      {
        t: "table",
        caption: "A ciklooktatetraén (C₈H₈) planáris (hipotetikus) vs kád (valódi) formája és aromás dianionja (MolVil_18 · 39–41. dia)",
        head: ["Állapot", "Elektronszám és geometria", "MO / kötéstávolságok", "Osztályozás és viselkedés"],
        rows: [
          ["Hipotetikus planáris COT", "8π (`4n`), sík nyolcszög", "Frost-nyolcszög: 3 kötő (6 e⁻) + 2 nemkötő (1–1 e⁻!)", "**Antiaromás** — extrém instabil lenne"],
          ["Valódi semleges COT", "8π, **nem-planáris kád (tub)** alak", "Lokalizált kötések: `C=C = 1,33 Å`, `C–C = 1,46 Å`", "**Nemaromás** polién (alkénszerűen addícionál!)"],
          ["COT-dianion (`C₈H₈²⁻`)", "**10π (`4·2 + 2`)**, 2 Na-mal redukálva", "A 2 nemkötő pálya megtelik → zárt héj, azonos C–C", "**Aromás**, teljesen **planáris** nyolcszög!"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért **nem aromás** (és nem is antiaromás!) a semleges ciklooktatetraén? Planáris alakban a Frost-nyolcszög két degenerált nemkötő pályára kényszerítené a 7. és 8. elektront (40–41. dia), ami súlyos antiaromás destabilizációt okozna, ráadásul a szabályos nyolcszög `135°`-os kötésszöge feszült lenne az `sp²` ideális `120°`-ához képest. A rugalmas 8-tagú gyűrű ezért **kád alakba hajlik**: a szomszédos `pz` pályák elfordulnak egymástól, megszűnik a gyűrűs delokalizáció, és közönséges **nemaromás** poliénként stabilizálódik.",
      },
      {
        t: "p",
        text: "**Stabilizálása aromás rendszerként**: (1) **redukcióval** — 2 ekvivalens nátriummal vagy káliummal (`C₈H₈ + 2 Na → C₈H₈²⁻ + 2 Na⁺`, 39. dia) 2 elektront vesz fel, így **`10π`** (`4n + 2`, `n = 2`) elektronos, **planáris aromás dianionná** alakul; (2) **protonálással (`+ H⁺`)** — a 39. dián szereplő **homotropilium-kation (`C₈H₉⁺`)** jön létre, amely 6π elektronos **homoaromás** ion (`δ H_b = −0,3 ppm`).",
      },
    ],
  },

  "q-080": {
    blocks: [
      {
        t: "p",
        text: "Mind a **piridin (`C₅H₅N`, 6-tagú)**, mind a **pirrol (`C₄H₅N`, 5-tagú)** planáris, folyamatosan konjugált, **6π elektronos aromás** heterociklus (MolVil_18 · 6., 31–32. dia). Óriási bázicitásbeli különbségük (`piridin pKaH ≈ 5,2` vs `pirrol pKaH ≈ −3,8`, közel 9 nagyságrend!) kizárólag abból fakad, hogy a **nitrogén nemkötő elektronpárja hol helyezkedik el**:",
      },
      {
        t: "ul",
        items: [
          "**Piridin (a nemkötő pár KÍVÜL van az aromás rendszeren)**: az öt `sp²` szénatom (`5π`) és a `sp²` nitrogénatom (`1π`) 1–1 elektront ad a gyűrű síkjára merőleges `pz` pályák alkotta 6π szextettbe. A nitrogén **nemkötő elektronpárja a gyűrű síkjában, kifelé mutató `sp²` hibridpályán** ül, teljesen merőlegesen a π-felhőre. Protonálódásakor (`piridin + H⁺ → piridínium-kation`, 31. dia) ez a külső pár köti meg a protont, miközben a 6π aromás szextett **sértetlen marad** → a piridin **könnyen protonálható, bázisos** vegyület.",
          "**Pirrol (a nemkötő pár BENNE van az aromás π-rendszerben)**: a 4 `sp²` szénatom két kettős kötése csak `4π` elektront ad. A 6π aromás szextett eléréséhez a nitrogénnek **be kell adnia az egyetlen nemkötő elektronpárját** (`+2π e⁻`) a `pz` pályára! Ha ez a nitrogén protont venne fel (`–NH– → –NH₂⁺–`), `sp³` hibridállapotba menne át, a nemkötő pár lekötődne a protonhoz, és **megszűnne a gyűrű aromaticitása** → a protonálódás rendkívül kedvezőtlen, ezért a pirrol **alig bázisos** (erős savban inkább gyűrűszénen protonálódva polimerizál).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Ugyanez az elv működik több nitrogénatomos biológiai gyűrűkben is (10gy · 13. dia, Wade 16-34): az **imidazolban** (hisztidin oldallánc), a **pirazolban**, a **benzotriazolban** és a **7-azaindolban** mindig a **piridin-típusú (`=N–`)** nitrogén az erősen bázisos, protonálható hely, míg a **pirrol-típusú (`–NH–`)** nitrogén gyengén bázisos, mert elektronpárja az aromás rendszert tartja fenn!",
      },
    ],
  },
};
