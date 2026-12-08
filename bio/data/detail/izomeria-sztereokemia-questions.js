// Slide-level detail layer for module: izomeria-sztereokemia (Official Exam Questions q-047..q-068)

export const QUESTION_DETAIL = {
  "q-047": {
    blocks: [
      {
        t: "p",
        text: "Az **izoméria** a szerves kémia azon alapjelensége, hogy **azonos összegképlethez** (ugyanolyan számú és minőségű atomokhoz) **eltérő szerkezetű, különböző kémiai vegyületek** tartoznak (Szerves ea · 86–87. dia). A két fő osztályt az atomok kapcsolódási sorrendje (kötésgráfja, azaz a **konstitúció**) választja el egymástól élesen:",
      },
      {
        t: "table",
        head: ["Szempont", "Konstitúciós (szerkezeti / struktúr-) izomerek", "Sztereoizomerek"],
        rows: [
          ["Atomok kapcsolódási sorrendje", "**Eltérő** (más atomok kapcsolódnak egymáshoz, vagy eltérő a kötésrend)", "**Teljesen azonos** (azonos a kötésgráf és a funkciós csoportok helyzete)"],
          ["Különbség oka", "Eltérő szénváz, funkciós csoport, szubsztituens-helyzet vagy mobilis H (tautoméria)", "Kizárólag az atomok **kölcsönös térbeli elrendeződése** (konfiguráció vagy konformáció)"],
          ["Alcsoportok (87. dia)", "Szénváz-, helyzeti (regio-), funkciós csoport izoméria, tautoméria", "Enantiomerek és diasztereomerek (mindkettő konfigurációs és konformációs bontásban)"],
          ["Előadás példái", "Dimetil-éter vs etanol (`C₂H₆O`); pent-1-én vs ciklopentán (`C₅H₁₀`, DBE=1)", "cisz- vs transz-but-2-én; `(R)-` vs `(S)-bután-2-ol`; bután anti vs gauche"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Vizsgahiba**: sokan a cisz/transz alkéneket vagy az R/S enantiomereket „szerkezeti izomernek” nevezik. A „szerkezeti izomer” a **konstitúciós izomer** szinonimája — a cisz/transz és R/S párokban minden atom ugyanazzal a szomszéddal áll kötésben, ezért azok **sztereoizomerek**!",
      },
    ],
  },

  "q-048": {
    blocks: [
      {
        t: "p",
        text: "A sztereoizomerek két fő csoportja a **molekulán belüli rotáció lehetősége** és a két állapotot elválasztó **aktiválási energiagát** nagysága alapján különül el (Szerves ea · 86–87., 131–132. dia):",
      },
      {
        t: "ul",
        items: [
          "**Konfigurációs izomerek** (enantiomerek, konfigurációs diasztereomerek, E/Z alkének, cisz/transz cikloalkánok): egyszeres kötés körüli elfordulással **nem alakíthatók egymásba**. Átalakításukhoz kovalens kötést kell felszakítani és újrakötni (például egy `C=C` π-kötés felbontása ~260 kJ/mol, egy királis `C–X` σ-kötésé >300 kJ/mol). Mivel az energiagát sokszorosa a szobahőmérsékleti termikus energiának, önálló, palackozható, izolálható vegyületek.",
          "**Konformációs izomerek (konformerek / rotamerek)**: pusztán egyszeres σ-kötések körüli elfordulással, **kötésfelszakítás nélkül** alakulnak egymásba. A rotációs gát kicsi: etánnál ~12 kJ/mol, n-butánnál ~15 kJ/mol (antiklinális) és ~21 kJ/mol (szinperiplanáris), ciklohexán gyűrűátfordulásnál ~45 kJ/mol.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért nem tekinthetők a konformerek „igazi” izomereknek?** Szobahőmérsékleten (~298 K) a molekulák ütközési termikus energiája könnyedén, másodpercenként milliószor–milliárdszor átlépi a ~12–45 kJ/mol-os rotációs gátakat (kb. 80–100 kJ/mol felett válik egy rotációs gát szobahőmérsékleten izolálhatóvá, mint a nagy *orto*-szubsztituenseket hordozó bifenil **atropizomereknél**). Így az alkán- vagy ciklohexán-konformerek nem különíthetők el külön vegyületként, hanem gyors dinamikus egyensúlyi elegyet alkotnak.",
      },
    ],
  },

  "q-049": {
    blocks: [
      {
        t: "p",
        text: "A **tautoméria** a konstitúciós izoméria különleges alcsoportja (Szerves ea · 87–88., 92–93. dia). Míg a legtöbb konstitúciós izomer (pl. etanol és dimetil-éter, vagy n-bután és izobután) szobahőmérsékleten stabil, egymásba nem alakuló önálló vegyület, addig a **tautomerek** egy mozgékony hidrogénatom (proton) és egy kettős kötés helyének megváltozásával **gyors, reverzibilis dinamikus egyensúlyban** folyamatosan átalakulnak egymásba. Emiatt látszólag ugyanaz a vegyület kétféle szerkezettel is reagálhat.",
      },
      {
        t: "ol",
        items: [
          "**Keto–enol (oxo–enol) tautoméria alapelve**: egy karbonilcsoport (`C=O`) melletti α-szénatomon lévő savas C–H proton leválik és a karbonil oxigénatomjára vándorol (`-OH`), miközben a `C=O` π-kötése áthelyeződik a két szénatom közé (`C=C`). Az előadás három típusa: **keto–enol**, **laktim–laktám** (pl. uracil dilaktám ↔ laktim formái) és **gyűrű–lánc** tautoméria.",
          "**Egyensúlyi arányok a 92. diáról**: egyszerű ketonokban a keto forma dominál — **aceton** esetén `99,99975% oxo ⇌ 0,00025% enol` (`pKa = 20`), mert a `C=O` kötés lényegesen erősebb a `C=C` kötésnél. Ezzel szemben az 1,3-diketon **acetilaceton** esetén az enol forma a fő komponens (`20% diketo ⇌ 80% enol`, `pKa = 9`), mert az enol konjugált `C=C–C=O` rendszert és egy feszülésmentes 6-tagú **intramolekuláris hidrogénkötéses gyűrűt** képez.",
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "**Kemoinformatikai kiegészítés (93. dia)**: a SMILES mindig egy konkrét tautomert rögzít (az uracil dilaktám és laktim formáinak különböző a SMILES kódja), míg az **InChI** a mobilis hidrogénréteggel `(H2,5,6,7,8)` mindhárom tautomerre azonos egyedi kódot ad.",
      },
    ],
  },

  "q-050": {
    blocks: [
      {
        t: "p",
        text: "Az egyszeres **σ-kötések** elektronfelhője a kötéstengelyre nézve **hengerszimmetrikus**, ezért a két kapcsolódó atomcsoport a kötéstengely körül anélkül tud elfordulni, hogy a σ-átfedés megszűnne. Ennek eredményeként végtelen sok térbeli elrendeződés (**konformáció**) jön létre, amelyek energiája a diéderes szögtől (`φ`) függően periodikusan változik (Szerves ea · 86., 131–132. dia).",
      },
      {
        t: "ul",
        items: [
          "**Konformer (konformációs izomer)**: a potenciális energiagörbe **lokális minimumában** (völgyében) elhelyezkedő, viszonylag stabil, nyitott (staggered) állású konformáció — pl. etán nyitott állása, n-bután **anti** (0 kJ/mol) és **±gauche** (3,8 kJ/mol) állásai, vagy a ciklohexán **szék** és **csavart kád** alakjai.",
          "**Kötéselfordulási energia (rotációs energiagát)**: az a potenciális energiakülönbség, amelyet a molekulának le kell küzdenie ahhoz, hogy az egyik konformerből a szomszédosba forduljon át — vagyis a köztes **fedő (eclipsed)** energiamaximum és a nyitott minimum energiájának különbsége.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Honnan ered a kötéselfordulási gát?** Két összetevőből: (1) **torziós feszülés**, amely a fedő állásban egymás mögé kerülő C–H/C–C kötő elektronpárok taszításából (és a nyitott állás stabilizáló σ → σ* hiperkonjugációjának elvesztéséből) fakad — etánban ez ~12 kJ/mol; (2) **sztérikus (van der Waals) feszülés**, amikor nagyobb csoportok elektronfelhői fedő állásban ütköznek — n-butánban a `CH₃/H` fedő gát (120°) ~15 kJ/mol, a `CH₃/CH₃` fedő gát (0°) pedig ~21 kJ/mol.",
      },
    ],
  },

  "q-051": {
    blocks: [
      {
        t: "p",
        text: "A **cisz–transz (geometriai) izoméria** kettős kötésű vegyületekben (alkénekben) a konfigurációs diasztereoméria egyik fő formája (Szerves ea · 87., 94–95. dia). Fizikai oka, hogy a `C=C` kettős kötés `π`-komponensét a két szénatom párhuzamos `p_z` atompályáinak oldalirányú átfedése alkotja: a kötéstengely körüli 90°-os elfordulás megszüntetné ezt az átfedést (~260 kJ/mol energiabefektetés), ezért a szobahőmérsékleti rotáció teljesen gátolt.",
      },
      {
        t: "ul",
        items: [
          "**Szükséges és elégséges szerkezeti feltétel (94. dia)**: a `C=C` kettős kötés megléte önmagában NEM elég! **Mindkét** kettős kötésű szénatomhoz **két különböző szubsztituensnek** kell kapcsolódnia (`abC=Ccd`, ahol `a ≠ b` ÉS `c ≠ d`). Ha akárcsak az egyik szénen két azonos csoport áll (pl. `but-1-én`: `H₂C=CH–CH₂CH₃`, vagy `2-metilbut-2-én`: `(CH₃)₂C=CH–CH₃`), nincs cisz–transz izoméria.",
          "**Elnevezés**: ha a két szénen van egy-egy azonos (vagy referencia-) szubsztituens, és azok a `C=C` kötés **azonos oldalán** állnak = **cisz**, ha **ellentétes oldalán** = **transz** (pl. `cisz-but-2-én`, SMILES `C/C=C\\C` vs `transz-but-2-én`, SMILES `C/C=C/C`). Ha három vagy négy különböző szubsztituens van, a CIP-prioritások alapján adjuk meg a **Z** (*zusammen*, magasabb prioritásúak azonos oldalon) és **E** (*entgegen*, ellentétes oldalon) jelölést.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Gyakori hiba**: a `cisz` nem mindig `Z`, és a `transz` nem mindig `E`! A cisz/transz a főlánc vagy azonos csoportok viszonyát nézi, míg az `E/Z` szigorúan a CIP rendszám-prioritást (pl. halogénatom belépése megfordíthatja a prioritást).",
      },
    ],
  },

  "q-052": {
    blocks: [
      {
        t: "p",
        text: "A **kiralitás** (görög *kheir* = kéz) egy tárgy vagy molekula azon geometriai tulajdonsága, hogy **tükörképével nem hozható fedésbe** sem forgatással (rotáció), sem eltolással (transzláció) — pontosan úgy, ahogyan a jobb és a bal kéz egymás tükörképei, mégsem illeszthetők egymásra (Szerves ea · 104–106. dia).",
      },
      {
        t: "p",
        text: "A kiralitás **egyetlen, általános, szükséges és elégséges szerkezeti feltétele**: a molekulának **ne legyen semmilyen rendű tükrözési (forgató-tükröző) szimmetriatengelye (`Sₙ`)**. Az `Sₙ` művelet `360°/n` szöggel való elforgatásból és a tengelyre merőleges síkra történő tükrözésből áll (`n` páros vagy `1`):",
      },
      {
        t: "ul",
        items: [
          "**`S₁ = σ` (szimmetriasík)**: 360°-os elforgatás + merőleges síkra tükrözés = egyszerű síktükrözés. Ha van `σ`, a molekula biztosan akirális.",
          "**`S₂ = Cᵢ` (szimmetriacentrum / inverziós centrum)**: 180°-os elforgatás + merőleges síkra tükrözés = pontra tükrözés. Ha van `Cᵢ`, a molekula biztosan akirális.",
          "**Magasabb rendű `S₄`, `S₆` tengelyek**: ritka esetekben egy molekulában nincs sem `σ`, sem `Cᵢ`, mégis akirális egy `S₄` tengely miatt. Viszont a sima **forgástengely (`Cₙ`)** jelenléte **nem zárja ki** a kiralitást (pl. `(2R,3R)`-borkősavnak van `C₂` tengelye, mégis királis).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Vizsgacsapda**: soha ne mondd, hogy a kiralitás feltétele „királis szénatom jelenléte”! A 120. és 129. dia hangsúlyozza: sztereogén centrum jelenléte **sem nem szükséges** (pl. királis allének, bifenilek, helicének), **sem nem elégséges** (pl. akirális mezo-vegyületek). Az `Sₙ` hiánya az egzakt feltétel!",
      },
    ],
  },

  "q-053": {
    blocks: [
      {
        t: "p",
        text: "Az **IUPAC terminológia** szerint **sztereogén centrum** (sztereocentrum) egy molekula minden olyan atomja (vagy fókuszpontja), amelyhez kapcsolódó **bármely két ligandum (atom vagy atomcsoport) helyének felcserélése új sztereoizomert eredményez** (Szerves ea · 109. dia). Ez a definíció általános: nemcsak a tetraéderes `sp³` atomokra érvényes, hanem például az alkének `sp²` szénatomjaira is (a `but-2-én` C2 szénjén a `-H` és `-CH₃` cseréjével `cisz`-ből `transz` diasztereomer lesz, tehát C2 és C3 is sztereogén centrum, noha nem királis!).",
      },
      {
        t: "p",
        text: "Egy **`sp³` hibridállapotú szénatom** pontosan akkor minősül **királis centrumnak** (aszimmetriacentrum, kiralitáscentrum), ha **négy egymástól különböző ligandum** (`a ≠ b ≠ c ≠ d`) kapcsolódik hozzá tetraéderes elrendeződésben. Ekkor a négy ligandum közül bármely kettő felcserélése az eredeti tükörképét (enantiomerjét, vagy több centrum esetén diasztereomerjét) adja. Fontos, hogy a különbözőség az egész szubsztituens-ágra vonatkozik: gyűrűben a két irányban körbehaladva is vizsgálni kell, hogy a két útvonal eltér-e (pl. `4-metilciklohexanol` C1-e nem királis, mert a két gyűrűág szimmetrikus, míg a `3-metilciklohexanol` C1-e és C3-a is királis centrum!).",
      },
      {
        t: "callout",
        kind: "tip",
        text: "**Példa és pontosítás**: a `bután-2-ol` C2 szénatomja (`-OH`, `-CH₂CH₃`, `-CH₃`, `-H`) királis `sp³` centrum (egyben sztereogén is). Ha egy molekulában pontosan **egy** királis centrum van, a molekula garantáltan királis; ha több van, ellenőrizni kell a mezo-szimmetriát!",
      },
    ],
  },

  "q-054": {
    blocks: [
      {
        t: "p",
        text: "A **szimmetriasík (`σ`)** és a **szimmetriacentrum (`Cᵢ`)** a két leggyakoribb, szabad szemmel is könnyen felismerhető tükrözési szimmetriaelem a szerves molekulákban (Szerves ea · 105–107. dia):",
      },
      {
        t: "ul",
        items: [
          "**Szimmetriasík (`σ = S₁`)**: olyan képzeletbeli sík a molekulán belül, amely a molekulát két olyan félre bontja, amelyek egymásnak pontos tükörképei (minden síkon kívüli atom tükörképe egy vele azonos atom a másik oldalon, a síkban fekvő atomok önmagukba mennek át). Példa: `glicin`, `cisz-1,2-diklórciklopentán`, `mezo-borkősav` fedő állása.",
          "**Szimmetriacentrum / inverziós centrum (`Cᵢ = S₂`)**: olyan kitüntetett pont a molekulában (lehet atom vagy üres tér, pl. egy kötés vagy gyűrű közepe), amelyen át a molekula bármely elemét az ellenkező irányba azonos távolságra meghosszabbítva azonos elemhez jutunk (`(x, y, z) → (−x, −y, −z)`). Példa a 106–107. diáról: `transz-but-2-én`, `transz-1,3-dimetilciklobután`, valamint a `mezo-borkősav` nyitott (anti) konformációja.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért akirális minden olyan molekula, amelynek van `σ`-ja vagy `Cᵢ`-je?** Mindkettő a tükrözési szimmetriatengelyek (`Sₙ`) speciális esete (`σ = S₁`, `Cᵢ = S₂`). Egy ilyen művelet lényegében előállítja a molekula tükörképét (vagy tükörképének 180°-kal elforgatott változatát), és mivel ez szimmetriaművelet, az eredmény **megkülönböztethetetlen az eredetitől**. Vagyis a molekula fedésbe hozható saját tükörképével → definíció szerint **akirális**. Ugyanakkor a `Cᵢ` (vagy `σ`) *hiánya* önmagában még nem bizonyítja a kiralitást, mert fennállhat a másik elem vagy egy `S₄` tengely.",
      },
    ],
  },

  "q-055": {
    blocks: [
      {
        t: "p",
        text: "A kiralitás nem csak egyetlen szénatom körül alakulhat ki. A **centrális** és az **axiális kiralitás** a kiralitás két fő geometriai típusa (Szerves ea · 104., 109., 120–122. dia):",
      },
      {
        t: "table",
        head: ["Szempont", "Centrális kiralitás", "Axiális kiralitás"],
        rows: [
          ["Geometriai alap", "Egyetlen **pont** (sztereogén centrum, pl. `sp³` C-atom 4 eltérő ligandummal)", "Egy **kiralitási tengely**, amely mentén a szubsztituensek két egymásra merőleges vagy csavart síkban rögzülnek"],
          ["Királis centrum szükséges?", "Igen (legalább 1 sztereogén atom)", "**Nem**! Királis `sp³` szénatom nélkül is fennáll"],
          ["Kialakulás oka", "Tetraéderes elrendeződés 4 különböző csoporttal", "Merőleges `π`-kötések (`sp` C), merőleges spirogyűrűk, vagy sztérikusan gátolt σ-rotáció (atropizoméria)"],
          ["Konfiguráció megadása", "CIP `R`/`S` a centrum 4 ligandumából", "Tengely menti nézet: elülső 1 > 2, hátulsó 3 > 4 → `R`/`S` (`Rₐ`/`Sₐ`), 121. dia szabálya"],
        ],
      },
      {
        t: "p",
        text: "**Axiális kiralitás példái az előadásból (120–122. dia)**: (1) **Szubsztituált allének**: `1,3-diklórallén` (`Cl(H)C=C=C(H)Cl`) vagy `4-bróm-penta-2,3-diénsav` (`Br(CH₃)C=C=C(H)COOH`), ahol a középső `sp` szén két merőleges π-kötése miatt a két vég merőleges síkban áll; (2) **Spirovegyületek**: két merőleges gyűrű egy közös szénen, eltérő végcsoportokkal; (3) **Bifenil atropizomerek**: `6,6'-dinitrodifénsav`, ahol az *orto* `-NO₂` és `-COOH` csoportok sztérikus ütközése megakadályozza a két benzolgyűrű közötti C–C kötés átfordulását.",
      },
    ],
  },

  "q-056": {
    blocks: [
      {
        t: "p",
        text: "Az **enantiomerek** egymás **fedésbe nem hozható tükörképei** (minden sztereoelemük konfigurációja ellentétes, pl. `(2R,3R)` és `(2S,3S)`). A **diasztereomerek** ezzel szemben **nem tükörképi sztereoizomerek** — vagy nincs bennük kiralitás (`cisz`/`transz` alkének és cikloalkánok), vagy több sztereocentrumuk közül legalább egy megegyezik és legalább egy ellentétes (pl. `(2R,3R)` és `(2R,3S)`).",
      },
      {
        t: "table",
        head: ["Tulajdonság", "Enantiomerek (pl. `(R)` vs `(S)-bután-2-ol`, 108. dia)", "Diasztereomerek (pl. `cisz` vs `transz-1,2-diklóretén`, `2,3-dibrómpentán` 1 vs 3)"],
        rows: [
          ["Belső atomtávolságok és dipólusmomentum", "Teljesen azonosak", "Eltérőek (más 3D geometria)"],
          ["Fizikai állandók (op., fp., sűrűség, törésmutató)", "Azonosak (`fp. 99,5 °C`, `d₄²⁰ 0,808`, `nD²⁰ 1,397`)", "Eltérőek (különböző op., fp., oldhatóság)"],
          ["Optikai forgatóképesség `[α]`", "Azonos nagyságú, ellentétes előjelű (`−13,52°` vs `+13,52°`)", "Eltérő (akár az egyik `0°`, ha mezo)"],
          ["Spektrumok (IR, MS, akirális NMR)", "Teljesen azonosak", "Eltérőek (megkülönböztethetők)"],
          ["Kémiai reaktivitás", "Akirális reagenssel azonos; **királis reagenssel / enzimmel eltérő**", "Akirális és királis reagenssel egyaránt eltérő"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Fizikai magyarázat**: az akirális tér és minden skaláris fizikai kölcsönhatás tükörszimmetrikus, ezért egy jobb- és egy balkezes molekula ugyanannyi energiával kötődik akirális oldószerhez és ugyanúgy kristályosodik önmagával. Csak egy másik **királis** objektum (pl. cirkulárisan polarizált fénykomponens vagy királis enzim-kötőhely) képes különbséget tenni köztük — mint ahogy egy jobb kesztyű csak a jobb kézre illik.",
      },
    ],
  },

  "q-057": {
    blocks: [
      {
        t: "p",
        text: "A **mezo-vegyület** olyan több (legalább két) királis centrumot tartalmazó molekula, amely **egészében mégis akirális és optikailag inaktív** (Szerves ea · 126–130. dia). Létezése közvetlen bizonyítéka annak, hogy királis centrumok jelenléte nem elégséges feltétele a molekuláris kiralitásnak.",
      },
      {
        t: "ul",
        items: [
          "**Szerkezeti feltétele**: a molekulában legalább két olyan királis centrum van, amelyeken a szubsztituensek halmaza páronként azonos (a molekula két fele konstitúciójában egyforma), konfigurációjuk azonban ellentétes (`R` és `S`).",
          "**Miért akirális?**: mert a molekula egyik fele a másik felének pontos tükörképe, így a molekulán belül megjelenik egy **szimmetriasík (`σ = S₁`)** (fedő konformációban, pl. Fischer-rajzon) vagy egy **szimmetriacentrum (`Cᵢ = S₂`)** (nyitott anti konformációban, 107. dia). Ha tükrözzük a molekulát, a kapott tükörkép egy egyszerű 180°-os forgatással fedésbe hozható az eredetivel — tehát a mezo-alak önmaga tükörképe!",
          "**Miért optikailag inaktív?**: a két ellentétes konfigurációjú fél azonos nagyságú, de ellentétes irányú optikai hatást kelt, így **intramolekuláris (belső) kompenzáció** lép fel (`[α] = 0°`).",
        ],
      },
      {
        t: "p",
        text: "**Előadásbeli példák**: `mezo-2,3-dibrómbután` (`(2R,3S)` = `(2S,3R)`, 126–128. dia), `mezo-2,3-butándiol` (129. dia) és `mezo-borkősav` (130. dia). Mindegyiknél a `2² = 4` elméleti sztereoizomer helyett csak **3** létezik: egy optikailag aktív enantiomer pár `(R,R)/(S,S)` és egy akirális mezo-diasztereomer.",
      },
    ],
  },

  "q-058": {
    blocks: [
      {
        t: "p",
        text: "Az **n-bután** (`CH₃–CH₂–CH₂–CH₃`) C2–C3 kötése menti 360°-os elfordulás során két különböző energiájú nyitott (minimum) és két különböző energiájú fedő (maximum) állás ismétlődik (Szerves ea · 131–132. dia, Wade 3-12 adatok):",
      },
      {
        t: "table",
        head: ["Diéderes szög (CH₃–CH₃)", "Elnevezés", "Relatív energia", "Feszülés oka"],
        rows: [
          ["180°", "Antiperiplanáris (**anti**)", "**0 kJ/mol**", "Nincs torziós és sztérikus feszülés (legstabilabb)"],
          ["60° és 300° (−60°)", "Szinklinális (**±gauche**)", "**3,8 kJ/mol**", "Nyitott (nincs torziós gát), de enyhe CH₃/CH₃ sztérikus közelség (gauche-kölcsönhatás)"],
          ["120° és 240° (−120°)", "Antiklinális (fedő)", "**~15 kJ/mol**", "Torziós feszülés + két `CH₃/H` és egy `H/H` fedő ütközés"],
          ["0°", "Szinperiplanáris (teljesen fedő)", "**~21 kJ/mol**", "Maximális torziós + erős `CH₃/CH₃` van der Waals sztérikus taszítás"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Melyik konformációs diasztereomer a legstabilisabb, és miért?** Az **anti-periplanáris (180°)** konformer! Az anti és a két gauche egymás konformációs diasztereomerjei (eltérő energiájú, nem tükörképi konformerek), és az anti azért a legstabilabb (0 kJ/mol, szobahőmérsékleten ~70%-os arány), mert benne egyrészt minden kötés nyitott (minimális elektronpár-taszítás), másrészt a két térszükségletes metilcsoport egymástól a lehető legtávolabb (180°-ra) helyezkedik el, így elkerülik a gauche-ban fellépő 3,8 kJ/mol-os sztérikus taszítást.",
      },
    ],
  },

  "q-059": {
    blocks: [
      {
        t: "p",
        text: "A **Newman-projekció** egy kiválasztott `C–C` σ-kötés tengelye mentén nézve mutatja meg a két szomszédos `sp³` szénatom szubsztituenseinek relatív diéderes szögét (`φ`). A rajzolás szigorú lépései:",
      },
      {
        t: "ol",
        items: [
          "**Kötéstengely kijelölése**: válasszuk ki a vizsgált `C–C` kötést (pl. n-butánnál C2–C3, 2-metilbutánnál C2–C3), és döntsük el, melyik szén van elöl és melyik hátul.",
          "**Elülső szénatom**: egy középpontból induló, egymással 120°-os szöget bezáró **három sugaras vonal** (Y vagy fordított Y) jelöli, a végükre írva a 3 szubsztituenst.",
          "**Hátulsó szénatom**: egy nagy **kör** jelképezi; a három hozzá kapcsolódó kötés a **kör kerületéről** indul kifelé 120°-onként. **Nyitott (staggered)** állásban a hátsó kötések pontosan az elülsők között félúton (60°-ra eltolva), **fedő (eclipsed)** állásban közvetlenül az elülsők mellett (0°-hoz közel, enyhén eltolva a láthatóság kedvéért) helyezkednek el.",
          "**Stabilitás ellenőrzése**: ha a legstabilabb konformert kérik, forgassuk a hátsó kört úgy, hogy a legnagyobb térszükségletű csoportok 180°-ra (anti), nyitott állásba kerüljenek.",
        ],
      },
      {
        t: "mono",
        lines: [
          "n-Bután C2–C3 anti (180°, 0 kJ/mol) vs +gauche (60°, 3,8 kJ/mol):",
          "  Elülső C2: CH₃ (12 óra), H (4 óra), H (8 óra)",
          "  Hátulsó C3 (anti):    CH₃ (6 óra), H (2 óra), H (10 óra)   -> φ = 180°",
          "  Hátulsó C3 (+gauche): CH₃ (2 óra), H (6 óra), H (10 óra)   -> φ = +60°",
          "  Hátulsó C3 (fedő 0°): CH₃ (12 óra), H (4 óra), H (8 óra)   -> φ = 0° (21 kJ/mol)",
        ],
      },
    ],
  },

  "q-060": {
    blocks: [
      {
        t: "p",
        text: "Az n-bután forgási izomerjei között a tükörképi viszony alapján pontosan elkülöníthetők a **konformációs enantiomerek** és a **konformációs diasztereomerek** (Szerves ea · 123., 131–132. dia):",
      },
      {
        t: "ul",
        items: [
          "**Konformációs enantiomerek**: olyan tükörképi konformerek, amelyek nem hozhatók fedésbe puszta merev forgatással (csak belső C–C rotációval alakulnak egymásba), és energiájuk pontosan egyenlő. A 132. dia szerint n-butánban **két ilyen pár** van: (1) a két **szinklinális (gauche)** energiaminimum: `+60°` (`P` hélix) és `300° / −60°` (`M` hélix), mindkettő `3,8 kJ/mol`; (2) a két **antiklinális** fedő állapot: `+120°` és `240° / −120°`, mindkettő `~15 kJ/mol`.",
          "**Konformációs diasztereomerek**: az összes többi, **nem tükörképi** viszonyban álló konformer-pár — energiájuk és belső metil–metil távolságuk eltérő! A legfontosabb példa az **antiperiplanáris (`180°`, 0 kJ/mol)** konformer viszonya bármelyik **gauche (`±60°`, 3,8 kJ/mol)** konformerhez (valamint az anti és a fedő állapotok, vagy a 0°-os szinperiplanáris és a 120°-os antiklinális viszonya).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Szimmetriai ok**: az `anti` (180°) és a `szinperiplanáris` (0°) állás rendelkezik szimmetriasíkkal (`σ`, az anti `Cᵢ`-vel is), ezért akirálisak és önmaguk tükörképei. A `+60°` és `−60°` gauche állásokban azonban a két metilcsoport helikálisan (`P` és `M`, 123. dia) csavarodik el, így nincs bennük `Sₙ` elem — ezért képeznek enantiomer párt!",
      },
    ],
  },

  "q-061": {
    blocks: [
      {
        t: "p",
        text: "A **D/L rendszer** történelmi eredetű **relatív konfigurációs** jelölés, amelyet Emil Fischer vezetett be a röntgendiffrakció felfedezése előtt, amikor még csak molekulák egymáshoz viszonyított térszerkezetét lehetett kémiai átalakításokkal bizonyítani (Szerves ea · 110., 114. dia; 09gy · 6. dia).",
      },
      {
        t: "ul",
        items: [
          "**Viszonyítási alap**: a **D-(+)-glicerinaldehid** (`HOCH₂–CH(OH)–CHO`), amelynek Fischer-projekciójában (`-CHO` felül, `-CH₂OH` alul) a C2 királis szén `-OH` csoportja **jobbra** áll. Utólag (1951-ben, Bijvoet röntgendiffrakciós mérésével) igazolódott, hogy Fischer szerencsés választása pontosan az **`(R)`** abszolút konfigurációnak felel meg.",
          "**Szénhidrátok D/L meghatározása**: a nyílt láncú cukrot standard **Fischer-projekcióba** írjuk (a leginkább oxidált karbonilcsoport, `-CHO` vagy `C=O`, felül áll, a szénlánc függőleges). Megkeressük a karbonilcsoporttól **legtávolabbi (legnagyobb sorszámú) királis szénatomot** (aldohexózoknál, pl. glükóznál ez a **C5**, aldopentózoknál a **C4**): ha ezen a szénatomon az `-OH` csoport **jobbra** áll = **D-cukor**, ha **balra** = **L-cukor** (a többi királis szén `-OH` iránya, pl. D-glükóznál C3-OH balra, nem befolyásolja a D/L besorolást!).",
          "**Kémiai korreláció feltétele (114. dia)**: relatív konfiguráció csak olyan reakciókkal örökíthető át (`D-(+)-glicerinaldehid → 2,3-dihidroxipropionsav → D-(−)-tejsav`), amelyek nem érintik a királis centrum kötéseit.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Vizsgacsapda**: a `D`/`L` betűk (kis kapitálissal) **NEM** az optikai forgatás irányát (`(+)`/`(−)`) jelentik! Például a **D-fruktóz** balra (`−`), a **D-(−)-tejsav** szintén balra (`−`) forgat, mégis mindkettő `D`-konfigurációjú.",
      },
    ],
  },

  "q-062": {
    blocks: [
      {
        t: "p",
        text: "A **Cahn–Ingold–Prelog (CIP) rendszer** célja, hogy egy királis molekula bármely sztereogén centrumának valós, háromdimenziós térszerkezetét — azaz **abszolút konfigurációját (`R` / `S`)** — kísérleti fényforgatási méréstől és referenciavegyületektől függetlenül, pusztán a szerkezeti képletből egyértelműen megadja (Szerves ea · 110–113., 116. dia; 09gy · 2–3. dia).",
      },
      {
        t: "ol",
        items: [
          "**1. Rendszám szerinti prioritás**: a centrumhoz közvetlenül kapcsolódó négy atomot csökkenő rendszám (`Z`) szerint rangsoroljuk (`1 > 2 > 3 > 4`, pl. `Cl > O > C > H` az 1-klór-1-etanolnál).",
          "**2. További szférák („hirtelen halál”)**: azonos elemű ligandumoknál a hozzájuk kapcsolódó atomokat hasonlítjuk össze csökkenő rendszám sorrendjében, az első eltérés dönt (`-CH₂Br > -CH₂Cl > -CH₂OH > -CH₃`).",
          "**3. Többszörös kötések (fantomatomok)**: a kettős kötést kettőzve, a hármast háromszorozva kezeljük „mezítelen” fantomatomokkal (`C=O` → `C(O,(O))`, `C≡N` → `C(N,(N),(N))`), így `keton > aldehid > alkohol`.",
          "**4. R/S leolvasás**: a 4-es csoportot tőlünk elfelé (hátrafelé) forgatjuk; ha az `1 → 2 → 3` körüljárás óramutatóval megegyező = **`R`** (*rectus*), ha ellentétes = **`S`** (*sinister*).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Kapcsolat az R/S és a (+)/(−) forgatási irány között**: **NINCS általános összefüggés!** Az `R`/`S` pusztán geometriai szabályrendszer, a `(+)`/`(−)` pedig bonyolult elektronfelhő–fény kölcsönhatás kísérleti eredménye. A 116. dia példája: az `(R)-2-metilbután-1-ol` jobbra (`+5,756°`), míg az azonos térállású `(R)-1-klór-2-metilbután` balra (`−1,64°`), és az `(R)-bután-2-ol` is balra (`−13,52°`) forgat!",
      },
    ],
  },

  "q-063": {
    blocks: [
      {
        t: "p",
        text: "A **Fischer → Haworth átalakítás** célja, hogy a nyílt láncú monoszacharid (D-glükóz vagy D-ribóz) intramolekuláris félacetál-képződéssel létrejövő gyűrűs formáját (piranóz vagy furanóz) hibátlan sztereokémiával rajzoljuk fel (09gy · 7. dia):",
      },
      {
        t: "ol",
        items: [
          "**1. lépés (Lánc elfektetése jobbra)**: a függőleges Fischer-projekciót döntsük 90°-kal jobbra, úgy hogy C1 jobbra, a láncvégi `-CH₂OH` balra kerüljön. Ekkor érvényesül a főszabály: minden Fischerben **jobbra** álló `-OH` **lefelé**, minden **balra** álló `-OH` **felfelé** fog állni a gyűrűsíkhoz képest!",
          "**2. lépés (Gyűrűzáró szén elforgatása)**: D-glükóznál a C5-OH oxigénje zárja a 6-tagú piranózgyűrűt (D-ribóznál a C4-OH az 5-tagú furanózgyűrűt). A C4–C5 (ribóznál C3–C4) kötést úgy forgatjuk el, hogy a gyűrűzáró `-OH` a C1 felé hátra kerüljön: mivel D-cukorban ez az `-OH` jobbra állt, az elforgatás hatására a terminális **`-CH₂OH` csoport (C6 glükózban, C5 ribózban) FELFELÉ** fordul a gyűrűsík fölé!",
          "**3. lépés (Gyűrűzárás és α/β anomér)**: a gyűrűs oxigén jobb hátsó (piranóznál) vagy felső (furanóznál) csúcsba kerül, tőle jobbra az új **C1 anomér szénatom** (az egyetlen C, amelyhez két O kötődik). Ha `C1-OH` **lefelé** (transz a terminális `-CH₂OH`-hoz) = **α-anomér**; ha **felfelé** (cisz a `-CH₂OH`-hoz) = **β-anomér**.",
        ],
      },
      {
        t: "mono",
        lines: [
          "Ellenőrző séma (D-cukrok Haworth-orientációja, C1-től haladva):",
          "  β-D-glükopiranóz (6-tagú): C1-OH FEL | C2-OH LE  | C3-OH FEL | C4-OH LE  | C5-CH₂OH FEL",
          "  α-D-glükopiranóz (6-tagú): C1-OH LE  | C2-OH LE  | C3-OH FEL | C4-OH LE  | C5-CH₂OH FEL",
          "  β-D-ribofuranóz  (5-tagú): C1-OH FEL | C2-OH LE  | C3-OH LE  | C4-CH₂OH FEL (minden OH jobbra volt!)",
        ],
      },
    ],
  },

  "q-064": {
    blocks: [
      {
        t: "p",
        text: "A hattagú piranózgyűrű (pl. D-glükopiranóz) valós 3D alakja nem a síkszerű Haworth-hatszög, hanem a ciklohexánhoz hasonló, feszülésmentes **szék konformáció** (09gy · 7. dia). A Haworth → szék átírás szabálya pontos és mechanikus:",
      },
      {
        t: "ol",
        items: [
          "**1. Székváz megrajzolása**: rajzoljunk standard ⁴C₁ széket úgy, hogy a **gyűrűs oxigén (`O`) a jobb hátsó felső** csúcsban legyen, tőle jobbra-előre haladva az óramutató irányában: **C1** (jobb alsó csúcs), **C2** (jobb elülső felső), **C3** (bal elülső alsó), **C4** (bal hátsó felső), **C5** (középső hátsó alsó).",
          "**2. Axiális és ekvatoriális kötések berajzolása**: az axiális kötések szigorúan váltakozva mutatnak fel és le (C1: **le-ax**, C2: **fel-ax**, C3: **le-ax**, C4: **fel-ax**, C5: **le-ax**). Minden szénen a másik kötés az ekvatoriális, ellentétes függőleges komponenssel (C1: **fel-ekv**, C2: **le-ekv**, C3: **fel-ekv**, C4: **le-ekv**, C5: **fel-ekv**).",
          "**3. Haworth-csoportok átvitele**: minden Haworthban **FEL** álló csoport a szék megfelelő szenén a **FEL** mutató kötésre, minden **LE** álló a **LE** mutató kötésre kerül!",
        ],
      },
      {
        t: "table",
        head: ["Szénatom", "β-D-glükopiranóz csoport", "Haworth irány", "Szék pozíció (⁴C₁)", "α-D-glükopiranóz eltérés"],
        rows: [
          ["C1", "`-OH` (és `-H`)", "FEL (β)", "**Ekvatoriális** (`-H` axiális)", "`-OH` LE → **axiális**!"],
          ["C2", "`-OH` (és `-H`)", "LE", "**Ekvatoriális** (`-H` axiális)", "Azonos (ekvatoriális)"],
          ["C3", "`-OH` (és `-H`)", "FEL", "**Ekvatoriális** (`-H` axiális)", "Azonos (ekvatoriális)"],
          ["C4", "`-OH` (és `-H`)", "LE", "**Ekvatoriális** (`-H` axiális)", "Azonos (ekvatoriális)"],
          ["C5", "`-CH₂OH` (és `-H`)", "FEL (D)", "**Ekvatoriális** (`-H` axiális)", "Azonos (ekvatoriális)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért a D-glükóz a természet leggyakoribb monoszacharidja?** Mert a **β-D-glükopiranóz** az egyetlen aldohexóz, amelynek ⁴C₁ szék konformációjában **mind az 5 nem-hidrogén szubsztituens ekvatoriális** helyzetű — teljesen mentes az 1,3-diaxiális sztérikus taszítástól! (Öttagú ribofuranóz esetén nem szék, hanem boríték/envelope konformáció alakul ki.)",
      },
    ],
  },

  "q-065": {
    blocks: [
      {
        t: "p",
        text: "Az **optikai aktivitás** a királis vegyületek optikailag tiszta (vagy enantiomer-felesleggel rendelkező) mintáinak azon fizikai tulajdonsága, hogy elforgatják az áthaladó **lineárisan (síkban) polarizált fény** rezgési síkját (Szerves ea · 115–116., 118–119. dia).",
      },
      {
        t: "ol",
        items: [
          "**Mérés polariméterrel**: a monokromatikus fényforrás (szabványosan nátriumlámpa D-vonala, `λ = 589,6 nm`) fényét egy polarizátor egyetlen síkban rezgővé alakítja. Ez áthalad a pontos `l` hosszúságú (dm-ben, jellemzően `1 dm = 10 cm`) mintaküvettán, amelyben `c` koncentrációjú (`g/mL`) oldat van adott `T` hőmérsékleten (pl. `25 °C`). A kilépő fény elfordulási szögét (`α`) az analizátor elforgatásával olvassuk le.",
          "**Fajlagos forgatóképesség**: a mért `α` értéket koncentrációra és rétegvastagságra normáljuk: **`[α]λᵀ = α / (l · c)`**. A 115. dia példája: `[α]D²⁵ = +3,12°` azt jelenti, hogy `1,00 g/mL` oldat `10 cm`-es küvettában `25 °C`-on, `589,6 nm`-en `+3,12°`-kal forgat.",
          "**A `(+)` és `(−)` jelölések kapcsolata**: a fénysugárral szembenézve az óramutató járásával megegyező (jobbra) forgatás **`(+)`** (*dextrorotatory*, régebben `d`), az ellentétes (balra) forgatás **`(−)`** (*levorotatory*, régebben `l`). Egy enantiomer pár két tagja azonos körülmények között **pontosan azonos abszolút értékű, de ellentétes előjelű** fajlagos forgatóképességet ad (pl. `(R)-(−)-bután-2-ol: −13,52°` vs `(S)-(+)-bután-2-ol: +13,52°`).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért `0°` az akirális oldat és a racemát forgatása? (118–119. dia)** Akirális molekuláknál (pl. 2-propanol) minden molekulához van tükörképi orientációjú pár az oldatban; racemátnál (50% R + 50% S) pedig a két enantiomer pontosan kiegyenlíti egymást — makroszkóposan teljes a kompenzáció.",
      },
    ],
  },

  "q-066": {
    blocks: [
      {
        t: "p",
        text: "A **racemizáció** az a folyamat, amely során egy optikailag aktív, enantiomertiszta vegyület optikailag inaktív **racém eleggyé (50% R + 50% S)** alakul át (Szerves ea · 133. dia). Kémiai reakciókban klasszikusan akkor következik be, ha a királis szénatom átmenetileg elveszíti tetraéderes térszerkezetét és **síkalkatú, akirális intermedier** (pl. `sp²` karbokation, enol vagy síkalkatú gyök) képződik:",
      },
      {
        t: "ul",
        items: [
          "**Racemizáció SN1 reakcióban**: a távozó csoport (pl. `-Br`) leszakadásával síkalkatú `sp²` karbokation jön létre, amelynek két oldala (felső és alsó) ekvivalens (enantiotóp). A nukleofil (pl. `H₂O`) mindkét oldalról egyenlő (50–50%) eséllyel támad, így `(R)` és `(S)` termék 1:1 keveréke (racemát) képződik (gyakorlatban az ionpár-árnyékolás miatt enyhe inverziós többlet előfordulhat).",
          "**Konfiguráció-inverzió (Walden-inverzió) SN2 reakcióban**: egy sztereogén centrum abszolút térszerkezetének célzott megfordítása **sztereospecifikus SN2 reakcióval** valósítható meg. Az SN2 egyetlen, összehangolt (koncertált) lépésben zajlik: a nukleofil a távozó csoport `C–X` kötésének hátoldali `σ*` lazítópályájába, pontosan **180°-kal a távozó csoporttal szemben** támad. A pentakoordinált trigonális bipiramis átmeneti állapoton át a másik három szubsztituens átbillen a túloldalra (mint egy szélben kiforduló esernyő) → 100%-os konfiguráció-inverzió!",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Finom vizsgacsapda**: a konfiguráció térbeli inverziója (Walden-inverzió) szinte mindig megfordítja az `R/S` betűjelet is (pl. `(R)-2-brómbután + CN⁻ → (S)-2-metilbutánnitril`), **DE** csak akkor, ha a belépő nukleofil CIP-prioritási sorszáma megegyezik a távozó csoportéval! Ha eltérő prioritású csoport lép be, a térállás attól még invertálódott, akkor is, ha a CIP betűjel véletlenül azonos marad.",
      },
    ],
  },

  "q-067": {
    blocks: [
      {
        t: "p",
        text: "A **topicitás** (helyettesítési próba) segítségével döntjük el, hogy egy molekulán belül két konstitúciójában azonos csoport (pl. két `-H` atom) sztereokémiailag egyenértékű-e vagy sem (Szerves ea · 134–135. dia). A teszt során képzeletben külön-külön kicseréljük először az egyik, majd a másik vizsgált csoportot egy akirális `Z` tesztcsoportra (pl. deutériumra, `D`), és összevetjük a két kapott terméket:",
      },
      {
        t: "table",
        head: ["Kategória", "Szimmetriakapcsolat", "`Z`-re cserélés eredménye", "Prokiralitás & példa (134–135. dia)"],
        rows: [
          ["**Homotóp** csoportok", "Forgástengely (`Cₙ`) viszi át őket egymásba", "Teljesen **azonos** molekula (homomer)", "**Nem prokirális** · pl. etán (`CH₃–CH₃`) H-atomjai, vagy etanol `-CH₃` protonjai"],
          ["**Enantiotóp** csoportok", "Csak szimmetriasík (`σ`) vagy `Sₙ` viszi át őket egymásba", "**Enantiomer pár** (`R` és `S`)", "**Prokirális**! · pl. etanol (`CH₃–CH₂–OH`) C1-es két H-atomja"],
          ["**Diasztereotóp** csoportok", "Semmilyen szimmetriaművelet nem viszi át őket egymásba", "**Diasztereomer pár**", "Már van másik sztereocentrum · pl. `2-klórbután` C3-as két H-atomja"],
        ],
      },
      {
        t: "p",
        text: "**Példa prokirális molekulára (135. dia)**: az **etanol** (`CH₃–CH₂–OH`) maga akirális (van szimmetriasíkja a `C–C–O` síkban). Ha azonban a C1-es `-CH₂-` csoport két H-atomja közül az egyiket `Z`-re (vagy `D`-re) cseréljük, `(R)-1-deuteroetanolt`, ha a másikat cseréljük, `(S)-1-deuteroetanolt` kapunk — vagyis két enantiomert! Ezért az etanol C1-es két protonja **enantiotóp**, maga a C1 szénatom (és az etanol molekula) pedig **prokirális**. Akirális környezetben (pl. sima ¹H-NMR) a két proton megkülönböztethetetlen, de **disszimmetrikus (királis) környezetben** — például az alkohol-dehidrogenáz enzim aktív helyén — eltérően viselkednek (az enzim kizárólag a *pro-R* hidrogént távolítja el!).",
      },
    ],
  },

  "q-068": {
    blocks: [
      {
        t: "p",
        text: "A szerves vegyületek spektroszkópiai módszerei (IR, MS, ¹H- és ¹³C-NMR, UV-Vis) közül a **konstitúciós (szerkezeti) izomerek** azonosítására és egyértelmű megkülönböztetésére **az IR, az MS és kiemelten az NMR-spektroszkópia** egyaránt kiválóan alkalmas, mivel a konstitúciós izomerekben más az atomok kapcsolódási sorrendje, így mások a funkciós csoportok, a szimmetria és a kémiai környezetek:",
      },
      {
        t: "ul",
        items: [
          "**IR-spektroszkópia**: azonnal elkülöníti a **funkciós csoport izomereket** a jellegzetes vegyértékrezgések alapján (pl. etanolnál erős, széles `O–H` sáv ~3300 cm⁻¹-nél, míg dimetil-éternél ez hiányzik; propanal vs aceton eltérő `C–H` aldehid-sávok ~2720–2820 cm⁻¹). Azonos funkciós csoportú lánc- és helyzeti izomereket a `1500–500 cm⁻¹` **ujjlenyomat-tartomány** egyedi mintázata különbözteti meg.",
          "**¹H- és ¹³C-NMR-spektroszkópia (legerősebb eszköz)**: a konstitúciós izomerekben eltér a kémiailag különböző szén- és hidrogénatomok száma (jelek száma), a szomszédos elektronegatív atomok miatti **kémiai eltolódás (`δ`)**, valamint a szomszédos protonok száma szerinti **multiplicitás (`n + 1` szabály)**. Klasszikus példa: **etil-acetát** (`CH₃COOCH₂CH₃`: a `-OCH₂-` kvartett `4,12 ppm`-nél, az acetil `-CH₃` szingulett `2,05 ppm`-nél) vs **metil-propionát** (`CH₃CH₂COOCH₃`: a `-OCH₃` szingulett `3,67 ppm`-nél, a `-CH₂-` kvartett `2,33 ppm`-nél).",
          "**Tömegspektrometria (MS)**: bár a molekulatömeg (`M⁺` csúcs) azonos összegképlet miatt megegyezik, a molekulaion különböző helyeken hasad el, így a **fragmentációs mintázat** (báziscsúcs, jellegzetes fragmensionok) eltér (pl. elágazó alkánok stabilabb tercier/szekunder kationokra szakadnak).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Fontos kiegészítés sztereoizomerekre (108., 125. dia)**: a **diasztereomerek** (pl. cisz/transz alkének: `J_transz ≈ 12–18 Hz > J_cisz ≈ 6–12 Hz`, vagy `2,3-dibrómpentán` diasztereomerjei) szintén megkülönböztethetők IR-rel és NMR-rel. Ezzel szemben **tiszta enantiomerek** akirális oldószerben **teljesen azonos** IR-, MS- és NMR-spektrumot adnak — elkülönítésükhöz polarimetria vagy királis segédanyag/oldószer szükséges!",
      },
    ],
  },
};
