// Slide-level detail layer for module `bevezetes` — Questions q-001 to q-012

export const QUESTION_DETAIL_1 = {
  "q-001": {
    blocks: [
      {
        t: "p",
        text: "A Molvil_15 előadás (3–6. dia) alapelve, hogy **minden kémiai leírás a valóság egy-egy modellje**: nincs egyetlen „legjobb” képlet, hanem a felhasználás célja (mechanizmus, szöveges adatbázis, nagy gyűrűs molekula) dönti el, melyik a praktikus és melyik a legkevésbé praktikus.",
      },
      {
        t: "table",
        caption: "A három rajzos reprezentáció összehasonlítása (Molvil_15 · 4–6. dia, Wade 1-2 és 1-4 táblázat)",
        head: ["Modell", "Mit ábrázol (valóság-modell)", "Előny / hol praktikus", "Hol a legkevésbé praktikus"],
        rows: [
          [
            "**Teljes Lewis-képlet**",
            "Minden atomot, minden lokalizált kötő elektronpárt és minden nemkötő elektronpárt kiír",
            "Reakciómechanizmusok, formális töltések, oktett-ellenőrzés és rezonancia rajzolásánál nélkülözhetetlen",
            "Nagyobb molekuláknál (`n-hexán`, gyűrűk, gyógyszerek) rendkívül lassú és áttekinthetetlenül zsúfolt",
          ],
          [
            "**Gyökcsoportos (kondenzált) képlet**",
            "A funkcionális egységeket és az egyes C-atomokhoz tartozó H-kat összevonja (`CH₃(CH₂)₄CH₃`, `(CH₃)₂CHOH`)",
            "Egysoros szövegben, egyszerű nyílt láncú vegyületeknél tömör és gyorsan gépelhető",
            "Többgyűrűs rendszereknél (pl. nikotinsav, 2-metilciklohexán-1-ol) és 3D térszerkezetnél nehézkes",
          ],
          [
            "**Vonalas (váz) képlet**",
            "A szénváz topológiáját és közelítő 120°-os cikkcakk geometriáját adja; C és C–H rejtett, heteroatom + annak H-ja kiírva",
            "Közepes és nagy szerves molekulák, gyűrűk, sztereokémia gyors és tiszta ábrázolására a legpraktikusabb",
            "Kezdőknél vagy elektronpár-követésnél elrejti a C–H kötéseket és a nemkötő elektronpárokat (pl. piridin N-párja)",
          ],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Vizsgatipp: mindig mondd ki szó szerint, hogy *minden ábrázolás a valóság egy közelítő modellje*, és említs konkrét példát a 4–6. diáról (pl. dietil-éter: `CH₃CH₂OCH₂CH₃`, vagy nikotinsav piridingyűrűvel). Vonalas képletnél a heteroatomokhoz kötött H-kat (`–OH`, `–NH–`) soha nem szabad elhagyni!",
      },
    ],
  },

  "q-002": {
    blocks: [
      {
        t: "p",
        text: "A **SMILES** (*Simplified Molecular-Input Line-Entry System*, David Weininger, 1986; Molvil_15 · 7–12. dia) egyetlen ASCII karaktersorral írja le a molekula kötésgráfját. Alapelvei: a szomszédos atomok vegyjellel, elválasztó nélkül követik egymást; a normál vegyértékű organikus atomok (C: 4, N: 3, O: 2, S: 2, halogének: 1) szabad vegyértékeit a rendszer automatikusan **implicit hidrogénekkel** telíti; az alapértelmezett kötés alifás atomok között az egyszeres kötés (`-`, elhagyható, pl. `CCCC` bután, `OO` hidrogén-peroxid).",
      },
      {
        t: "ul",
        items: [
          "**Kettős, hármas és aromás kötések:** kettős kötés jele `=` (`C=O` formaldehid, `O=C=O` szén-dioxid, `C=CC=C` butadién), hármas kötés jele `#` (`C#C` etin, `C#N` hidrogén-cianid). Az aromás kötés jele `:`, a delokalizált aromás sp² atomokat pedig **kisbetűs vegyjellel** írjuk (`c1ccccc1` benzol).",
          "**Elágazások zárójelekkel `( )`:** a zárójel tartalma a közvetlenül előtte álló atomhoz kapcsolódik, majd a zárójel bezárása után a főág továbbra is a zárójel előtti atomtól folytatódik! A kötésjel a zárójelen belülre tehető (`CC(C)C(=O)O` izobutánsav), egy atomra több elágazás is kerülhet (`C(F)(F)F` fluoroform, `O=Cl(=O)(=O)[O-]` perklorátion), és az elágazások egymásba ágyazhatók (`CCCC(C(=O)O)CCC` 2-propilpentánsav).",
          "**Gyűrűk leírása számjegyekkel:** minden gyűrűben gondolatban elvágunk egy kötést, és a két elvágott atom mögé ugyanazt a számjegyet írjuk (`C1CCCCC1` ciklohexán). Kettős gyűrűzáró kötésnél a `=` bármelyik zárószám elé kerülhet (`C1=CCCCC1` vagy `C1CCCCC=1` ciklohexén). Egy atomon több gyűrű is záródhat (`c12c(cccc1)cccc2` vagy `c1cc2ccccc2cc1` naftalin), a már lezárt számok pedig újra felhasználhatók (`c1ccccc1c1ccccc1` bifenil).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori hiba: a gyűrűzáró számjegy (`1`, `2`) **nem** egy új szénatom, hanem a közvetlenül előtte álló atomhoz tartozó „csatlakozási címke”. A `C1CCCCC1` ezért 6 (és nem 8) szénatomos ciklohexán!",
      },
    ],
  },

  "q-003": {
    blocks: [
      {
        t: "p",
        text: "A SMILES rendszerben (Molvil_15 · 9. dia) az ún. organikus részhalmaz atomjait (`B, C, N, O, P, S, F, Cl, Br, I`) szögletes zárójel nélkül, puszta vegyjellel írjuk, amennyiben **(1)** semlegesek (töltés = 0), **(2)** természetes izotópösszetételűek (tömegszám nincs rögzítve), és **(3)** a legkisebb normál vegyértéküknek megfelelő számú implicit hidrogén kapcsolódik hozzájuk. Így önmagában a `C` metánt (`CH₄`, vegyérték 4), az `S` hidrogén-szulfidot (`H₂S`, vegyérték 2), a `Cl` pedig hidrogén-kloridot (`HCl`, vegyérték 1) jelent.",
      },
      {
        t: "p",
        text: "Amint ettől bármiben el kell térni — **töltött ion, megadott tömegszámú izotóp, nem organikus elem (fém), hidrogénmentes elemi atom vagy szokatlan vegyérték** —, kötelező a **szögletes zárójel `[...]`**. A szögletes zárójel kikapcsolja az implicit hidrogén-pótlást (alapértelmezett H-szám = 0!), ezért az atomhoz kötött hidrogéneket belül expliciten ki kell írni. A belső sorrend: `[tömegszám][vegyjel][H-szám][töltés]`.",
      },
      {
        t: "mono",
        lines: [
          "[S]                 elemi kénatom (0 H, töltés 0, tömeg nincs megadva) vs. S = H₂S!",
          "[OH-] vagy [OH-1]   hidroxidion (szám nélkül a '+' = +1, '-' = -1)",
          "[NH4+]              ammóniumion (4 explicit H, +1 töltés)",
          "[Fe+2] vagy [Fe++]  vas(II)ion (a töltésjel ismételhető: ++ = +2)",
          "[235U]              Urán-235 izotóp (vegyjel előtti szám = tömegszám)",
          "[2H]O[2H]           deutérium-oxid (D₂O, nehézvíz)",
          "[*+2]               +2 töltésű, ismeretlen rendszámú kation",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Kiemelt vizsgacsapda (Molvil_15 · 9. dia): a `[S]` és a `S` két teljesen különböző részecske! A `[S]` egyetlen meztelen kénatom (0 hidrogén), míg a zárójel nélküli `S` két implicit hidrogénnel kiegészített `H₂S` molekulát kódol.",
      },
    ],
  },

  "q-004": {
    blocks: [
      {
        t: "p",
        text: "A nevezéktan (és általánosabban a molekuláris reprezentáció, Molvil_15 · 2–3. dia) szerepe, hogy megbízható, félreértésmentes nyelvet adjon a kémikusok és a számítógépes adatbázisok kezébe: egy rosszul megadott vagy kétértelmű leírás súlyos kísérleti és szabadalmi hibákhoz vezet (mint a 2014-es **TIC10** gyógyszerjelölt esetében). A szerkezeti képlet ugyan kiváló vizuális modell, de szövegben, indexelésben és keresésben nem praktikus — ezért van szükség szabályos nevezéktanra, SMILES-ra és InChI-re.",
      },
      {
        t: "ol",
        items: [
          "**Informativitás:** a leírás magából a névből vagy kódból kiolvashatóvá teszi a molekula felépítését (szénváz, funkciós csoportok, szubsztituensek).",
          "**Egyértelműség (leírás → 1 vegyület):** egy névhez vagy kódhoz pontosan egyetlen molekulaszerkezet tartozhat, kétértelműség nem megengedett.",
          "**Egyediség (vegyület → 1 leírás):** ideálisan egy adott vegyületnek csak egyetlen hivatalos (kanonikus) leírása van, így ugyanaz a molekula nem szerepelhet két néven egy adatbázisban.",
          "**Jól definiált, algoritmizálható szabályok:** a név ↔ szerkezet átalakítás egyértelmű lépéssorral, gépileg is végrehajtható legyen.",
          "**Valósághűség (tudáshűség):** képes legyen pontosan visszaadni a vegyületről meglévő összes információt (pl. sztereokémia, izotóp, töltés, tautoméria).",
          "**Számítógépes támogatás:** adatbázis-kezelésre, keresésre és programozott feldolgozásra alkalmas formátum.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért fontos különválasztani az egyértelműséget és az egyediséget? A normál SMILES például **egyértelmű** (`CCO` biztosan etanol), de nem **egyedi** (`OCC` is etanol). A IUPAC preferált neve (PIN) és a háromlépéses (normalizálás → kanonizálás → szerializálás) **InChI** viszont mindkét követelményt egyszerre teljesíti.",
      },
    ],
  },

  "q-005": {
    blocks: [
      {
        t: "p",
        text: "A IUPAC szubsztitúciós nevezéktana alkánok esetén (Szerves ea · 22–29. dia) négy szigorú lépésből áll. A cél, hogy bármely elágazó szénhidrogénhez egyértelmű, algoritmizálható nevet rendeljünk:",
      },
      {
        t: "ol",
        items: [
          "**1. Leghosszabb összefüggő szénlánc (főlánc) kiválasztása:** megkeressük a legtöbb szénatomot tartalmazó láncot — ez ritkán vízszintes vagy egyenes a rajzon! **Döntetlen esetén** (ha több egyforma hosszúságú leghosszabb lánc létezik) **azt a láncot kell választani, amelyikhez több szubsztituens kapcsolódik** (és így egyszerűbb, kevésbé elágazó oldalláncokat ad).",
          "**2. A főlánc számozása:** attól a végétől kezdjük a számozást, amelyikhez közelebb esik az első elágazás (kisebb lokáns). **Holtverseny esetén** az dönt, amelyikhez a **második** szubsztituens közelebb esik (első eltérés elve: a lokánssorozatot pontról pontra vetjük össze, nem összegezzük!). Ha a lokánssorozat szimmetrikus, az **ABC-sorrendben előrébb álló** szubsztituens kapja a kisebb számot.",
          "**3. Az alkilcsoportok (oldalláncok) elnevezése:** a szénatomszám és elágazás alapján (`metil`, `etil`, `propil`, `izopropil`, `butil`, `szek-butil`, `izobutil`, `terc-butil`).",
          "**4. A név összeállítása ABC-sorrendben:** a szubsztituenseket ABC-sorrendben soroljuk fel, eléjük írva a lokánsukat. Az azonos csoportokat többszöröző előtagokkal vonjuk össze (`di-`, `tri-`, `tetra-`), amelyek **nem számítanak bele az ABC-sorrendbe** (a `szek-` és `terc-` sem, viszont az `izo-` és `neo-` igen!).",
        ],
      },
      {
        t: "example",
        title: "Döntetlen-szabály gyakorlatban: 3-etil-2-metilhexán vs. 3-izopropilhexán",
        steps: [
          "1. Képzeljünk el egy 6 szénatomos főláncot, amelynek egyik választásánál 1 darab izopropilcsoport (összesen 1 szubsztituens) áll a 3-as szénen, míg egy másik, szintén 6 szénatomos láncot választva a 2-es szénen metil, a 3-as szénen etil (összesen 2 szubsztituens) található.",
          "2. Mivel mindkét lánc 6 szénatomos, a több szubsztituenst hordozó lánc nyer → főlánc = hexán, 2 szubsztituenssel.",
          "3. ABC-sorrend: `etil` megelőzi a `metil`-t → helyes név: **3-etil-2-metilhexán** (és NEM 3-izopropilhexán).",
        ],
        answer: "3-etil-2-metilhexán.",
      },
    ],
  },

  "q-006": {
    blocks: [
      {
        t: "p",
        text: "Az **izoméria** (Szerves ea · 86–87. dia) azt a jelenséget jelenti, hogy **azonos összegképletű**, de eltérő szerkezetű, önálló vegyületek léteznek. Az izomerek két fő osztályának elválasztó kritériuma pontosan az **atomok kapcsolódási sorrendje (konstitúciója, kötésgráfja)**.",
      },
      {
        t: "table",
        caption: "Konstitúciós izomerek és sztereoizomerek összehasonlítása (Szerves ea · 86–91. dia)",
        head: ["Szempont", "Konstitúciós (szerkezeti) izomerek", "Sztereoizomerek"],
        rows: [
          ["Összegképlet", "Azonos", "Azonos"],
          ["**Atomok kapcsolódási sorrendje**", "**Eltérő** (más atom melyik másikhoz kötődik)", "**Azonos** (ugyanaz a kötésgráf és kötéstípus)"],
          ["Térbeli elrendeződés", "A más kapcsolódás miatt eleve más", "**Eltérő** 3D kölcsönös térbeli helyzet"],
          ["Főbb altípusok a dián", "Lánc-, helyzeti (regio-), funkciós csoport izoméria, **tautoméria**", "**Konfigurációs** (enantiomerek, diasztereomerek, cisz/transz, E/Z) és **konformációs** izomerek"],
          ["Példa", "Etanol (`CH₃CH₂OH`) vs. dimetil-éter (`CH₃OCH₃`); `C₅H₁₂` pentán-izomerek; gyűrű vs. kettős kötés (DBE = 1)", "`cisz`- és `transz`-but-2-én; `(R)`- és `(S)`-alanin; ciklohexán szék vs. kád"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A 89. dia fontos kiegészítése: a **DBE (Double Bond Equivalent / telítetlenségi fok)** szempontjából **egy gyűrű ekvivalens egy kettős kötéssel**, így például a ciklohexán (`C₆H₁₂`) és a hex-1-én (`C₆H₁₂`) konstitúciós izomerek (mindkettőnél DBE = 1, de teljesen más a kapcsolódási sorrend).",
      },
    ],
  },

  "q-007": {
    blocks: [
      {
        t: "p",
        text: "A **tautoméria** (Szerves ea · 87., 92–93. dia) a konstitúciós (szerkezeti) izoméria olyan speciális esete, amelyben ugyanannak a vegyületnek két (vagy több) szerkezeti formája **gyors, reverzibilis, dinamikus kémiai egyensúlyban (`⇌`)** áll egymással, ezért a vegyület látszólag kétféle szerkezettel is képes reagálni. A folyamat lényege, hogy egy **kettős kötés és egy mozgékony hidrogénatom (proton) helyzete megváltozik**.",
      },
      {
        t: "ul",
        items: [
          "**Keto–enol (oxo–enol) tautoméria:** karbonilvegyület `α`-helyzetű hidrogénje átvándorol a karbonil-oxigénre, miközben a `C=O` kettős kötés átkerül a `C=C` pozícióba: `–CH–C(=O)– ⇌ –C=C(OH)–` (pl. aceton ⇌ propén-2-ol; egyszerű ketonoknál a keto forma >99,9%-ban dominál, mert a `C=O` kötés energetikailag erősebb a `C=C` kötésnél).",
          "**Laktám–laktim tautoméria:** ciklusos amidokban és nukleinsavbázisokban (a 92. dia példája az **uracil**) az `–NH–C(=O)–` (laktám) egység és az `–N=C(OH)–` (laktim) forma között alakul ki egyensúly. Az uracilnál mindkét karbonilcsoport részt vehet, így több tautomer is felírható (ez kritikus a DNS-bázispárosodás pontosságánál!).",
          "**Gyűrű–lánc tautoméria:** a 87. dián szereplő harmadik típus (pl. monoszacharidok nyílt láncú aldehid/keton és gyűrűs félacetál formája közötti egyensúly).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Vizsgakérdésként is visszaköszön a 93. dia különbségtétele: (1) A tautoméria **valódi kémiai egyensúly** (atommag mozdul el!), NEM rezonancia. (2) A **SMILES** minden egyes tautomert külön kóddal ír le (pl. uracil 3 tautomerje 3 külön SMILES), míg az **InChI** a mobilis hidrogének rétegével (`(H2,5,6,7,8)`) **egyetlen** közös kódban fogja össze az összes tautomert.",
      },
    ],
  },

  "q-008": {
    blocks: [
      {
        t: "p",
        text: "Az **összegképlet** kizárólag a molekulát alkotó elemek minőségét és pontos darabszámát (sztöchiometriáját) adja meg, de semmit sem árul el az atomok kapcsolódási rendjéről, a kötések többszörösségéről, a funkciós csoportokról és a térszerkezetről. Az **izoméria** jelensége miatt egyetlen összegképlethez gyakran több — nagyobb szénatomszámnál akár több ezer — teljesen eltérő fizikai, kémiai és biológiai tulajdonságú vegyület tartozik.",
      },
      {
        t: "ul",
        items: [
          "**Fizikai tulajdonságok (forráspont, halmazállapot, oldhatóság):** a `C₂H₆O` összegképlet egyaránt leírja az **etanolt** (`CH₃CH₂OH`, `O–H` H-híd donor → szobahőmérsékleten folyadék, fp. `+78 °C`, vízzel korlátlanul elegyedik) és a **dimetil-étert** (`CH₃OCH₃`, nincs `O–H` → gáz, fp. `−25 °C`). Ugyanígy a `C₃H₉N` összegképlet takarja a `+49 °C`-on forró propil-amint és a `+3,5 °C`-on forró trimetil-amint.",
          "**Kémiai reaktivitás:** a funkciós csoport határozza meg a sav-bázis jelleget és a reakciókészséget — az etanol nátriummal hidrogént fejleszt és oxidálható aldehiddé/karbonsavvá, míg a dimetil-éter ezekben a reakciókban inert.",
          "**Biológiai hatás:** a 2014-es **TIC10** példája (Molvil_15 · 2. dia) igazolja, hogy még két rendkívül hasonló, azonos összegképletű triciklusos konstitúciós izomer közül is az egyik rákellenes hatóanyag, a másik teljesen inaktív.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Összefoglalva: a kémiai viselkedést az elektronfelhő eloszlása, a kötéspolaritás és a térszerkezet szabja meg — ezeket pedig csak a **szerkezeti képlet** (és sztereokémiája) határozza meg egyértelműen, az összegképlet soha.",
      },
    ],
  },

  "q-009": {
    blocks: [
      {
        t: "p",
        text: "A sztereoizomérián belül (Szerves ea · 55–57., 86–87. dia) a **konfigurációs** és **konformációs** izomerek közötti határvonalat az **egymásba alakulás mechanizmusa és energiagátja** húzza meg:",
      },
      {
        t: "ul",
        items: [
          "**Konfigurációs izomerek:** az atomok térbeli elrendeződése rögzített; kötésmenti rotációval **nem** alakíthatók egymásba, átalakításukhoz legalább egy `σ`- vagy `π`-kötés felszakítása és újraképződése szükséges (nagy energiagát, jellemzően >100–250 kJ/mol). Ide tartoznak a konfigurációs enantiomerek (optikai izomerek, kiralitáscentrum) és a konfigurációs diasztereomerek (pl. `cisz`/`transz`, `E`/`Z` alkének, több kiralitáscentrumú molekulák). Szobahőmérsékleten önállóan izolálhatók.",
          "**Konformációs izomerek (konformerek):** kizárólag egyszeres `σ`-kötések körüli elfordulással, **kötésfelszakítás nélkül** egymásba alakulnak (a `σ`-kötés hengerszimmetrikus átfedése rotáció közben is fennmarad!). A 87. dia besorolása szerint **mind az alkánok rotációs izomerjei** (pl. bután anti/gauche), **mind a ciklohexán szék–kád izomerjei** a **konformációs diasztereomerek** (illetve a gauche/csavart kád tükörképi párjai a konformációs enantiomerek) közé tartoznak.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért nem tekinthetők a konformerek általában „igazi” (elkülöníthető) izomereknek? Mert a köztük lévő forgási/gyűrűátfordulási energiagát kicsi (alkánoknál ~12–21 kJ/mol, ciklohexán gyűrűátfordulásnál ~42–45 kJ/mol), így a szobahőmérsékleti hőmozgás (`RT ≈ 2,5 kJ/mol`) másodpercenként milliószor–milliárdszor átviszi őket egymásba. Izolálható „igazi” izomerré csak akkor válnak, ha a sztérikus gátlás akkora (>80–100 kJ/mol, pl. **atropizoméria**), hogy a rotáció szobahőmérsékleten befagy.",
      },
    ],
  },

  "q-010": {
    blocks: [
      {
        t: "p",
        text: "A sztereoizomerek két egymást kizáró csoportja az **enantiomerek** (egymás fedésbe nem hozható tükörképi párjai) és a **diasztereomerek** (minden más sztereoizomer, azaz nem tükörképek; Szerves ea · 87. dia). Fizikai és kémiai viselkedésük alapvetően eltér a belső geometriai szimmetria miatt.",
      },
      {
        t: "table",
        caption: "Enantiomerek és diasztereomerek tulajdonságainak összehasonlítása",
        head: ["Tulajdonság / teszt", "Enantiomerek (tükörképi pár)", "Diasztereomerek (nem tükörképek)"],
        rows: [
          ["Atomközi távolságok, dipólusmomentum", "Minden belső távolság és `μ` **azonos**", "Eltérő térbeli távolságok és `μ`"],
          ["Skaláris fizikai tulajdonságok (op., fp., sűrűség, oldhatóság akirális oldószerben)", "**Teljesen azonosak** (hagyományos desztillációval/kristályosítással nem választhatók el!)", "**Eltérőek** (pl. kristályosítással, kromatográfiával, desztillációval elválaszthatók)"],
          ["Optikai forgatóképesség (`[α]`)", "**Azonos abszolút érték, ellentétes előjel** (`+` vs. `−`)", "Eltérő nagyságúak, az előjel is lehet azonos vagy ellentétes (vagy 0, pl. mezo-forma)"],
          ["Reaktivitás **akirális** reagenssel", "**Azonos** reakciósebesség és aktiválási energia", "**Eltérő** reakciósebesség és termék-arány"],
          ["Reaktivitás **királis** reagenssel / enzimmel", "**Eltérő** (mert az átmeneti állapotok már diasztereomerek lesznek!)", "**Eltérő**"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Fizikai magyarázat: két enantiomer minden belső atom–atom távolsága megegyezik, ezért az akirális közeggel (és egy akirális reagenssel) azonos energiájú kölcsönhatásba lépnek — mint ahogy a jobb és bal kéz ugyanúgy fog meg egy szimmetrikus botot. Ha viszont egy **királis** partnerrel (pl. enzim aktív centrumával vagy bal/jobb kesztyűvel) találkoznak, a létrejövő komplexek már **diasztereomerek**, eltérő energiával és sebességgel! Klasszikus példa: `(2R,3R)`- és `(2S,3S)`-borkősav enantiomerek (op. 170 °C, `[α] = ±12°`), míg a velük diasztereomer mezo-borkősav op.-ja 140 °C és optikailag inaktív.",
      },
    ],
  },

  "q-011": {
    blocks: [
      {
        t: "p",
        text: "A **Lewis-féle kötéselmélet** (Molvil_15 · 16. dia) a kovalens kötést úgy írja le, hogy két atom a legkülső (vegyérték-) héján lévő elektronjaiból egy vagy több **közös (lokalizált) elektronpárt** hoz létre. A három alapelv a diáról: **(1)** az oktett-szabály érvényesülése, **(2)** minden kötés két atom között lokalizált, **(3)** minden atom egész formális töltést (`−1`, `0`, `+1`) hordoz.",
      },
      {
        t: "ul",
        items: [
          "**Oktett-szabály:** a második periódus főcsoportbeli elemei (`C`, `N`, `O`, `F`) kovalens kötések kialakításával a stabilis nemesgáz-konfigurációra, azaz **8 vegyértékelektronra** (`s²p⁶`) törekszenek (a hidrogén a hélium 2 elektronos duettjére). Kivétel a szén/bór elektronhiányos esete: semleges bór (`BF₃`, 6 e⁻) és karbokation (`R₃C⁺`, 6 e⁻), amelyeknél nincs teljes oktett.",
          "**Nemkötő (magányos) elektronpár:** olyan vegyértékelektron-pár, amely nem vesz részt kovalens kötésben, hanem kizárólag egyetlen atom atompályáján (vagy hibridpályáján) helyezkedik el. Semleges szerves molekulákban a szénnek 0, a nitrogénnek 1 (`NH₃`, aminok), az oxigénnek 2 (`H₂O`, alkoholok, éterek), a halogéneknek 3 nemkötő elektronpárjuk van.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért kritikus a nemkötő elektronpárok felismerése? Mert ezek szabják meg: (1) a **VSEPR-geometriát** (erősebben taszítanak a kötő pároknál → `H₂O` 104,5°, `NH₃` 107°), (2) a **molekula dipólusmomentumát**, (3) a **Lewis-bázicitást / nukleofilitást** (proton- vagy elektrofil-megkötés), és (4) a **H-híd akceptor** képességet.",
      },
    ],
  },

  "q-012": {
    blocks: [
      {
        t: "p",
        text: "A Lewis-modell minden kötést két atom közé lokalizál. Számos szerves molekulában és ionban azonban a `π`- és nemkötő elektronok több atom felett **delokalizálódnak**, így egyetlen Lewis-képlet meghamisítja a kötéshosszakat és a töltéseloszlást (Molvil_15 · 17–20. dia). Ilyenkor több érvényes **rezonáns határszerkezet** kombinációjával közelítjük a valódi elektronszerkezetet, azaz a **rezonanciahibridet**.",
      },
      {
        t: "ul",
        items: [
          "**Mit mutat meg a hibrid?** A valódi molekula átmenet a határszerkezetek között: az **acetátionban** (`CH₃–C(=O)–O⁻ ↔ CH₃–C(O⁻)=O`, 18. dia) mindkét C–O kötés azonos hosszúságú és mindkét O `−1/2` töltésű; a `[H₂CNH₂]⁺` iminiumionban (17. dia) a pozitív töltés megoszlik a C és N között; a **benzolban** minden C–C kötés egyaránt `1,40 Å`.",
          "**Melyik határszerkezet dominál (4. szabály)?** A legalacsonyabb energiájú! Feltételei: (a) teljesüljön az **oktett-szabály**, (b) legyen **minél több kötés**, (c) minimális legyen a **töltésszeparáció**, (d) negatív töltés lehetőleg **nagy EN-ű atomon** (`O, N, S`) álljon. Példa: a formaldehidnél a semleges `H₂C=O` dominál a töltésszeparált `H₂C⁺–O⁻` felett, de az utóbbi magyarázza a `C=O` polaritását.",
          "**Rezonancia-stabilizálás (5. szabály):** ha egy töltés több atomon megoszlik, a rezonanciahibrid energiája **alacsonyabb** lesz bármelyik egyedi határszerkezeténél — ez magyarázza a karboxilátion stabilitását és a karbonsavak savasságát.",
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "Mindig tedd hozzá a Molvil_15 17. diájának zárógondolatát is: ha egy Lewis-képlet kevés, a rezonancia mellett a *másik megoldás*, hogy kilépünk a Lewis-keretből és a delokalizált **molekulapálya-elméletet (MO)** használjuk.",
      },
    ],
  },
};
