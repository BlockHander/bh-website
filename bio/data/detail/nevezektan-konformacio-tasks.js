// Slide-level detail layer for module: nevezektan-konformacio (tasks zh-01, zh-04, zh-09, zh-10)
export const TASK_DETAIL = {
  "zh-01": {
    blocks: [
      { t: "h", text: "Megoldási protokoll: vegyületek tervezése megadott funkciós csoportokkal", ref: "Molvil_16 · 16–26. dia" },
      {
        t: "ol",
        items: [
          "**1. Szerkezeti mag ellenőrzése:** Pontosan írd fel a kért funkciós csoport atomi kapcsolódását és kötésrendjét (alkohol `R–OH`, éter `R–O–R'`, aldehid `R–CHO`, keton `R–CO–R'`, karbonsav `R–COOH`, észter `R–COOR'`, savhalogenid `R–COX`, amid `R–CONH₂ / –CONHR' / –CONR'₂`, amin `R–NH₂ / R₂NH / R₃N`).",
          "**2. Legegyszerűbb, egyértelmű váz választása:** A vizsgán ne bonyolítsd túl a szénláncot — válassz `C₂–C₄` láncot vagy benzolgyűrűt, ahol minden kötés vegyértéke (`C = 4`, `N = 3`, `O = 2`, `H = 1`) első ránézésre ellenőrizhető.",
          "**3. Rendűség és értékűség ellenőrzése:** Ha a feladat *szekunder alkoholt*, *tercier alkoholt* vagy *szekunder amint* kér, a rajz után számold meg a kapcsolódó szénatomokat: alkoholnál az `–OH`-t viselő **szénatomon**, aminnál közvetlenül a **nitrogénatomon**!",
          "**4. Szisztematikus név + SMILES ellenőrzése:** Mindig adj meg szabályos IUPAC-nevet (és ha a dián szerepel, a triviális nevet zárójelben), majd fejben ellenőrizd, hogy a név pontosan visszaadja-e a rajzolt képletet.",
        ],
      },
      {
        t: "example",
        title: "Mintafeladat 1: Karbonsavszármazékok felírása azonos C₂ acilvázra (Molvil_16 · 23–26. dia)",
        steps: [
          "**Feladat:** Rajzolj fel és nevezz meg egy karbonsavat, egy savkloridot, egy észtert, egy primer amidot és egy szekunder amidot!",
          "**Karbonsav:** `etánsav (ecetsav)`, `CH₃–COOH`, SMILES: `CC(=O)O` — karboxilcsoport (`–COOH`).",
          "**Savhalogenid:** `etanoil-klorid (acetil-klorid)`, `CH₃–COCl`, SMILES: `CC(=O)Cl` — az `–OH` helyén `–Cl` áll.",
          "**Észter:** `etil-etanoát (etil-acetát)`, `CH₃–COO–CH₂CH₃`, SMILES: `CC(=O)OCC` — az `–OH` helyén etoxicsoport (`–OCH₂CH₃`) áll.",
          "**Primer és szekunder amid:** `etánamid (acetamid)`, `CH₃–CONH₂`, SMILES: `CC(=O)N`; valamint `N-metiletánamid (N-metilacetamid)`, `CH₃–CONH–CH₃`, SMILES: `CC(=O)NC` (a peptidkötés szerkezeti modellje).",
        ],
        answer: "Az összes vegyület közös `CH₃–C(=O)–` acilcsoportra épül; a hozzá kapcsolódó `–OH`, `–Cl`, `–OR'`, `–NH₂/–NHR'` határozza meg a vegyületosztályt.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: Rendűséghez kötött alkoholok, éter és aminok (Molvil_16 · 20–21, 25. dia)",
        steps: [
          "**Feladat:** Adj példát egy szekunder alkoholra, egy tercier alkoholra, egy aszimmetrikus éterre és egy tercier aminra!",
          "**Szekunder alkohol:** `propán-2-ol (izopropil-alkohol)`, `CH₃–CH(OH)–CH₃`, SMILES: `CC(O)C` — az `–OH`-t hordozó C2 két szénhez kapcsolódik.",
          "**Tercier alkohol:** `2-metilpropán-2-ol (terc-butanol)`, `(CH₃)₃C–OH`, SMILES: `CC(C)(C)O` — a C2 három szénhez kapcsolódik.",
          "**Aszimmetrikus éter:** `metil-terc-butil-éter`, `CH₃–O–C(CH₃)₃`, SMILES: `COC(C)(C)C` (Molvil_16 · 21. dia).",
          "**Tercier amin:** `trietilamin`, `(CH₃CH₂)₃N`, SMILES: `CCN(CC)CC` — a nitrogénhez három etilcsoport (3 szénatom) kötődik.",
        ],
        answer: "Propán-2-ol (2° alkohol), 2-metilpropán-2-ol (3° alkohol), metil-terc-butil-éter, trietilamin (3° amin).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Ha a feladat **aldehidet** kér, a `C=O` csoportot mindig a **lánc végére** tedd (`R–CH=O`, legalább egy H kapcsolódik a karbonil-szénhez), **keton** esetén pedig két szénatom **közé** (`R–CO–R'`, legkisebb keton a 3 szénatomos aceton)! Ha a feladat **tercier amint** kér, soha ne rajzolj `(CH₃)₃C–NH₂`-t (az primer amin!).",
      },
    ],
  },

  "zh-04": {
    blocks: [
      { t: "h", text: "Szisztematikus pásztázási stratégia funkciós csoportok felismeréséhez", ref: "Molvil_16 · 16–26. dia & 08gy · 7–8. dia" },
      {
        t: "ol",
        items: [
          "**1. Pásztázd a molekulát heteroatomok (O, N, S, halogén) és többszörös kötések mentén:** Minden olyan pont, ahol nem `C–C` vagy `C–H` egyszeres kötés van, potenciális funkciós csoport.",
          "**2. A „karbonil-csomag” szabálya (legfontosabb lépés!):** Ha találsz egy `C=O` csoportot, **azonnal nézd meg mindkét közvetlen szomszédját**! Ha az egyik szomszéd `–OH` → **karboxilcsoport**; ha `–O–C` → **észter**; ha `–NH₂ / –NHR / –NR₂` → **amid**; ha `–Cl/–Br` → **savhalogenid**; ha `–H` (és a másik C vagy H) → **aldehid**; ha mindkét szomszéd szénatom → **keton**.",
          "**3. Hidroxil- és aminocsoportok finomítása:** Különítsd el az **alkoholos hidroxilcsoportot** (`sp³` szénen, érdemes a rendűséget is odaírni: 1°, 2°, 3°) a **fenolos hidroxilcsoporttól** (közvetlenül aromás benzolgyűrűn!). Ugyanígy különítsd el az **amin** (telített szénen, bázikus) nitrogént az **amid** nitrogéntől (karbonil mellett, nem bázikus) és az aromás heterociklusos nitrogéntől (pl. piridin/imidazol).",
          "**4. Szén–szén többszörös kötések és gyűrűk:** Ne felejtsd el bekarikázni az izolált **alkén (`C=C`)**, **alkin (`C≡C`)** és **aromás gyűrű** egységeket sem!",
        ],
      },
      {
        t: "example",
        title: "Mintafeladat 1: Citromsavciklus köztitermékei — citrát és α-ketoglutarát (08gy · 8. dia)",
        steps: [
          "**(a) Citromsav / citrát (`HOOC–CH₂–C(OH)(COOH)–CH₂–COOH`, 3-karboxi-3-hidroxipentándisav):**",
          "Pásztázás: három helyen látunk `–C(=O)–OH` egységet (fiziológiás pH-n `–COO⁻` karboxilátként) → **3 db karboxilcsoport**.",
          "A középső C3 szénatomon egy `–OH` ül, amelyhez három másik szénatom (`–CH₂–`, `–CH₂–`, `–COOH`) kapcsolódik → **1 db tercier alkoholos hidroxilcsoport**.",
          "**(b) α-Ketoglutársav (`HOOC–C(=O)–CH₂–CH₂–COOH`, 2-oxopentándisav):**",
          "Két láncvégi `–COOH` → **2 db karboxilcsoport**. A C2-n lévő `C=O` mindkét oldalon szénatomhoz (C1 és C3) kapcsolódik → **1 db ketocsoport (karbonilcsoport)** (nem karbonsav és nem észter!).",
        ],
        answer: "Citromsav: 3 karboxil + 1 tercier alkoholos –OH. α-Ketoglutársav: 2 karboxil + 1 ketocsoport.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: Biológiai vegyületek — nikotin és aszparagin (Molvil_16 · 25. dia & 08gy · 7. dia)",
        steps: [
          "**(a) Nikotin (Molvil_16 · 25. dia):** Két gyűrűből áll. A hattagú gyűrű egy nitrogéntartalmú **aromás heterociklus (piridingyűrű)**. A hozzá kapcsolódó öttagú telített gyűrű (pirrolidin) nitrogénatomjához három telített szénatom (`–CH₃` és két gyűrű-szén) kötődik → **tercier amin**.",
          "**(b) Aszparagin (`H₂N–C(=O)–CH₂–CH(NH₂)–COOH`, 08gy · 7. dia):** A C1-en **karboxilcsoport** (`–COOH`), a C2-n **primer aminocsoport** (`–NH₂`), a láncvégi C4-en pedig a `C=O` és az `–NH₂` közvetlenül összekapcsolódik → **primer amidcsoport** (`–CONH₂`).",
        ],
        answer: "Nikotin: aromás heterociklus (piridin) + tercier amin. Aszparagin: karboxil + primer amin + primer amid.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "A `08gy` 7. diáján szereplő aszparagin és glutamin a ZH-k kedvenc csapdája: a két nitrogén közül az α-szénen lévő `–NH₂` **primer amin**, a láncvégi `–CONH₂` viszont **amid** — ha mindkettőt aminnak írod, pontlevonás jár!",
      },
    ],
  },

  "zh-09": {
    blocks: [
      { t: "h", text: "Lépésről lépésre: Newman-projekció és torziós energiagörbe rajzolása", ref: "Molvil_16 · 40–46. dia & 08gy · 9–14. dia" },
      {
        t: "ol",
        items: [
          "**1. Tengely és szubsztituensek leolvasása:** Azonosítsd a megadott `C–C` kötést (pl. `C2–C3`). Írd ki külön-külön, melyik 3 csoport kapcsolódik az **elülső szénhez** (középpontból induló 3 vonal) és melyik 3 a **hátulsó szénhez** (nagy kör széléből induló 3 vonal).",
          "**2. Kiindulási (`0°`) fedő állás felrajzolása:** Rögzítsd az elülső szénatomot (pl. a legnagyobb csoport felfelé `12 óránál`), és a hátsó szén legnagyobb csoportját is tedd `0°`-ra (kissé eltolva, hogy látható maradjon). Így kapod a kiindulási fedő állást.",
          "**3. Forgatás `60°`-os lépésekben (`0° → 60° → 120° → 180° → 240° → 300° → 360°`):** Csak az egyik (jellemzően a hátsó) szénatomot forgasd az óramutató járásával megegyezően `60°`-onként! A páratlan szorzók (`60°, 180°, 300°`) mindig **nyitott állások (konformerek, völgyek)**, a párosak (`0°, 120°, 240°, 360°`) mindig **fedő állások (energiagátak, csúcsok)**.",
          "**4. Energiarangsor felállítása:** Számold meg minden állásban a kölcsönhatásokat! Fedő állásnál: `CH₃/CH₃` (legerősebb, `~12–13 kJ/mol`) > `CH₃/H` (`~5,4–6 kJ/mol`) > `H/H` (`~4,2 kJ/mol`). Nyitott állásnál: minden `gauche CH₃/CH₃` pár `+3,8 kJ/mol` többletenergiát jelent a `0 kJ/mol`-os `anti` álláshoz képest.",
        ],
      },
      {
        t: "example",
        title: "Mintafeladat 1: 2-metilbután C2–C3 kötése mentén (Wade 3-12, 08gy · 12–13. dia)",
        steps: [
          "**1. Csoportok:** Elülső `C2`: `CH₃`, `CH₃`, `H`. Hátulsó `C3`: `CH₃`, `H`, `H`.",
          "**2. Legstabilabb nyitott állás (globális minimum, két egyenértékű konformer):** A hátsó `CH₃` az elülső egyik `CH₃` és az elülső `H` közé kerül → csak **1 db gauche `CH₃/CH₃`** kölcsönhatás (`+3,8 kJ/mol` egy ideális antihoz képest, itt ez a minimum!). A másik két nyitott állásból az egyik ennek tükörképe (szintén 1 gauche), a harmadikban viszont a hátsó `CH₃` a **két elülső `CH₃` közé** esik → **2 db gauche `CH₃/CH₃`** (magasabb lokális minimum, `+3,8 kJ/mol`-lal a globális minimum felett).",
          "**3. Fedő állások (csúcsok):** Rögzítsük az elülső `C2` csoportjait `12h (CH₃)`, `4h (CH₃)`, `8h (H)` helyzetben. Ha a hátsó `CH₃` `12h`-nál vagy `4h`-nál áll, akkor `1 db CH₃/CH₃ + 1 db CH₃/H + 1 db H/H` fedés lép fel — ez a **két egyenértékű legmagasabb csúcs**. Ha a hátsó `CH₃` a `8h`-nál lévő elülső `H`-t fedi, akkor a hátsó két `H` a két elülső `CH₃`-at fedi → **`3 db CH₃/H` fedés** (`CH₃/CH₃` ütközés nélkül), ez az **egy alacsonyabb csúcs**.",
        ],
        answer: "2 egyenértékű legstabilabb nyitott (1 gauche), 1 magasabb nyitott (2 gauche); 2 legmagasabb fedő (1 CH₃/CH₃ + 1 CH₃/H + 1 H/H) és 1 alacsonyabb fedő (3 CH₃/H).",
      },
      {
        t: "example",
        title: "Mintafeladat 2: 2-metilpropán C1–C2 kötése (Wade 3-11, 08gy · 10–11. dia)",
        steps: [
          "**1. Csoportok:** Elülső `C1`: `H, H, H`. Hátulsó `C2`: `CH₃, CH₃, H`.",
          "**2. Nyitott állások (`60°, 180°, 300°`):** Mindhárom állás tökéletesen azonos, 0 kJ/mol alapvonal.",
          "**3. Fedő állások (`0°, 120°, 240°`):** Mindhárom fedő állásban pontosan `2 db CH₃/H + 1 db H/H` fedés lép fel → mindhárom energiagát egyforma magasságú (nagyobb a propán `13,8 kJ/mol`-os gátjánál, `~15–16 kJ/mol`).",
        ],
        answer: "Három egyenlő völgy és három egyenlő, `~15–16 kJ/mol` magas csúcs, `120°`-os szimmetriával.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "A 2-metilbutánnál (Wade 3-12) sokan elrontják a fedő állások párosítását! Mindig írd fel óramutató-pozíciókkal (`12h, 4h, 8h`) mind a 3 fedő párt — így azonnal kiderül, melyik csúcsban van `CH₃/CH₃` ütközés és melyikben csak `CH₃/H` fedés!",
      },
    ],
  },

  "zh-10": {
    blocks: [
      { t: "h", text: "Ciklohexán szék rajzolása és szubsztituensek pontos elhelyezése", ref: "Szerves ea · 77–85. dia" },
      {
        t: "ol",
        items: [
          "**1. A szék vázának felrajzolása (3 párhuzamos pár):** A ciklohexán szék 6 gyűrűkötése **3 pár párhuzamos szakaszból** áll (`C1–C2 ∥ C4–C5`, `C2–C3 ∥ C5–C6`, `C3–C4 ∥ C6–C1`). Rajzolj két kissé eltolt párhuzamos ferde vonalat (az „ülés” két oldala), majd bal oldalon zárd lefelé mutató csúccsal, jobb oldalon felfelé mutató csúccsal.",
          "**2. A 6 axiális kötés berajzolása:** Függőleges egyenesek! A **felfelé álló gyűrűcsúcsokról** (C1, C3, C5) függőlegesen **felfelé**, a **lefelé álló csúcsokról** (C2, C4, C6) függőlegesen **lefelé** húzd őket — körben szigorúan váltakozva.",
          "**3. A 6 ekvatoriális kötés berajzolása:** Minden ekvatoriális kötés (a) **ellentétes függőleges irányba dől**, mint az adott szén axiális kötése (ha `ax = fel`, akkor `ekv = enyhén le`; ha `ax = le`, akkor `ekv = enyhén fel`), és (b) **párhuzamos a szomszédos kötés utáni („második szomszéd”) gyűrűkötéssel**!",
          "**4. Gyűrűátfordulás (*ring-flip*) és stabilitási döntés:** Rajzold meg a másik széket is (tükrözve a csúcsok fel/le állását): minden `ax → ekv` és `ekv → ax`, de ami **felül** volt, az **felül** marad! Az a szék nyer, amelyikben több — illetve a **nagyobb térigényű** (`t-Bu > i-Pr > Et ≈ Me`) — szubsztituens áll **ekvatoriálisan**.",
        ],
      },
      {
        t: "example",
        title: "Mintafeladat 1: transz-1,3-dimetilciklohexán és cisz-1,3-dimetilciklohexán összehasonlítása (Szerves ea · 84–85. dia)",
        steps: [
          "**(a) `cisz-1,3-dimetilciklohexán`:** Válasszuk a C1-et és C3-at felfelé mutató csúcsnak (`ax = fel`, `ekv = enyhén le`). Ha mindkét metil **lefelé** (`cisz`) áll, akkor mindkettő **ekvatoriális (`ekv, ekv`)**! Gyűrűátfordulás után mindkettő **axiális (`ax, ax`)** lesz, ahol erős 1,3-diaxiális taszítás lép fel → a `diekvatoriális` szék toronymagasan stabilabb.",
          "**(b) `transz-1,3-dimetilciklohexán`:** Az egyik metil felfelé (C1 `ax`), a másik lefelé (C3 `ekv`) áll → `(ax, ekv)`. Gyűrűátfordulás után C1 `ekv`, C3 `ax` → `(ekv, ax)`. Mivel mindkét székben pontosan 1 axiális és 1 ekvatoriális metil van, a **két szék konformer azonos energiájú** (50:50 egyensúly), és a `transz` izomer összességében **kevésbé stabil**, mint a diekvatoriális `cisz-1,3` izomer!",
        ],
        answer: "cisz-1,3-dimetilciklohexán → diekvatoriális szék dominál; transz-1,3-dimetilciklohexán → két egyenlő energiájú (ax, ekv) szék.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: transz-1-terc-butil-4-metil- vs transz-1,3-di-terc-butilciklohexán (Szerves ea · 85. dia)",
        steps: [
          "**(a) `transz-1-terc-butil-4-metilciklohexán`:** C1 (`ax = fel`, `ekv = le`) és C4 (`ax = le`, `ekv = fel`). Transz helyzetben (C1 le, C4 fel) **mindkét csoport ekvatoriális (`ekv, ekv`)** — ez a maximálisan stabil, szinte 100%-os szék konformer.",
          "**(b) `transz-1,3-di-terc-butilciklohexán` (85. dia különleges esete):** Mindkét szék konformerben az egyik hatalmas *terc*-butilcsoport **axiális** helyzetbe kényszerülne (`>20 kJ/mol` 1,3-diaxiális taszítás). Ez már megközelíti/meghaladja a csavart kád (`23 kJ/mol`) többletenergiáját, ezért a gyűrű **csavart kád (*twist-boat*) konformációba** fordul, ahol mindkét *terc*-butil elkerülheti az axiális ütközést!",
        ],
        answer: "transz-1-terc-butil-4-metilciklohexán: diekvatoriális szék; transz-1,3-di-terc-butilciklohexán: a csavart kád konformáció a legstabilabb.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "ZH-ellenőrzőlista a székrajzodhoz: (1) A 3–3 axiális kötés valóban függőleges és fel–le váltakozik? (2) Minden szénen az `ax` és `ekv` ellentétes (egyik fel, másik le) irányú? (3) Gyűrűátfordulás után a cisz csoportok továbbra is a gyűrű azonos oldalán (mindkettő fel vagy mindkettő le) maradtak?",
      },
    ],
  },
};
