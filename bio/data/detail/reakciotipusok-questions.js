export const QUESTION_DETAIL = {
  "q-112": {
    blocks: [
      {
        t: "p",
        text: "A szerves kémiai átalakulások sokfélesége ellenére az elemi reakciótípusok száma kevés (MolVil_21 · 2. dia): a kötésrend és a szénatom telítettségének változása alapján három alapvető típusba soroljuk őket. Vizsgán mindháromnál érdemes megadni a magyar megnevezést, a kötésrend-változást, az általános képletet és egy-egy konkrét előadásbeli mintareakciót.",
      },
      {
        t: "table",
        caption: "A három alapvető szerves kémiai reakciótípus (MolVil_21 · 2. dia)",
        head: ["Típus", "Definíció", "Általános képlet", "Előadás mintareakciója"],
        rows: [
          [
            "**Szubsztitúció** (helyettesítés)",
            "Egy atom vagy csoport kicserélődése másikra a szénatom telítettségének (σ/π arányának) változása nélkül.",
            "`A–B + C → A–C + B` (vagy `R–X + Y → R–Y + X`)",
            "`H₃C–Br + HO⁻ → H₃C–OH + Br⁻`",
          ],
          [
            "**Addíció** (hozzáadás)",
            "Két molekula egyesülése egy telítetlen kötés (`C=C`, `C≡C`, `C=O`) π-kötésének felhasadásával és két új σ-kötés kialakulásával.",
            "`A=B + C–D → C–A–B–D`",
            "`H₂C=CH₂ + Br–Br → Br–CH₂–CH₂–Br`",
          ],
          [
            "**Elimináció** (elvonás)",
            "Két szomszédos (vicinális) atomról kis molekula kilépése új π-kötés (kettős/hármas kötés) kialakulásával.",
            "`C–A–B–D → A=B + C–D`",
            "`H–CH₂–CH₂–OH --(H⁺)--> H₂C=CH₂ + H–OH`",
          ],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Az addíció és az elimináció egymás formális megfordításai: addícióban egy gyengébb π-kötés helyett két erősebb σ-kötés alakul ki (entalpialag kedvező), míg eliminációban 1 molekulából 2 keletkezik (entrópialag kedvező, ΔS > 0, ezért magasabb hőmérsékleten kedvezőbb).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori hiba, hogy a hallgató a szubsztitúciót, addíciót és eliminációt összekeveri a mechanizmusokkal (S_N1, S_N2, E1, E2). Ez a kérdés a **bruttó reakciótípusokra** és azok **általános képleteire** kérdez rá — mindenképp írd fel a képleteket is!",
      },
    ],
  },

  "q-113": {
    blocks: [
      {
        t: "p",
        text: "A szerves reakciók poláris (ionos) mechanizmusaiban a partnereket elektronellátottságuk és elektronpár-mozgatási szerepük alapján különböztetjük meg (MolVil_21 · 3. dia). A **nukleofil** (latin *nucleus* = mag + görög *filosz* = kedvelő) elektronban gazdag részecske, amely egy viszonylag elektronhiányos (`δ+`) centrumot támad meg úgy, hogy egy nemkötő elektronpárját vagy π-elektronpárját **„közösbe adja”** új kovalens kötés kialakításához. Ezzel pontosan megfelel a **Lewis-bázis** (elektronpár-donor) fogalmának, és gyakran redukáló hatású.",
      },
      {
        t: "p",
        text: "Az **elektrofil** ('elektronkedvelő') elektronban szegény részecske (kation, üres pályás molekula vagy polarizálható kötés), amely elektronban gazdag centrumot (pl. `H₂C=CH₂` π-kötését vagy aromás gyűrűt) támad meg úgy, hogy egy elektronpárt **„elszív”** (felvesz). Ez pontosan a **Lewis-sav** (elektronpár-akceptor) szerepe, és esetenként oxidáló hatású.",
      },
      {
        t: "ul",
        items: [
          "**Előadásbeli nukleofil példák (Lewis-bázisok):** `HO⁻`, `EtO⁻`, `EtS⁻`, `H₂O:`, `NH₃:` — pl. `HO:⁻ + H₃C(δ+)–Br(δ−) → HO–CH₃ + :Br⁻`.",
          "**Előadásbeli elektrofil példák (Lewis-savak):** `H⁺`, `NO₂⁺`, `Br–Br`, `O₃`, `AlCl₃` — pl. `H₂C=CH₂ + Br₂ → Br–CH₂–CH₂–Br` (ahol a `Br₂` 14 közös külső elektronja miatt elektronhiányos, a termékben 16 elektron van a két Br körül).",
          "**Kiegészítés (4. dia):** Apoláris, kiegyensúlyozott molekuláknál (pl. `CH₄`) sem nukleofil, sem elektrofil nem hatékony — ott párosítatlan elektronú **gyök** (`Cl•`, UV-fény hatására) kell.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Ne keverd össze a nukleofilitást és a Brønsted-bázicitást! Minden nukleofil Lewis-bázis (elektronpár-donor), de pl. a `Br₂` vagy az `AlCl₃` nem ad le protont, mégis erős elektrofil (Lewis-sav).",
      },
    ],
  },

  "q-114": {
    blocks: [
      {
        t: "p",
        text: "A karbonilcsoport (`C=O`) reaktivitását két egymást erősítő szerkezeti tulajdonság — az erős kötés-polaritás és a síkalkatú geometria — határozza meg (MolVil_21 · 31. dia). Az oxigén elektronegativitása (`3,44`) jóval nagyobb a szénénél (`2,55`), ezért mind a σ-kötésben (`−I` effektus), mind a könnyen eltolható π-kötésben (`−M` effektus) az elektronsűrűség erősen az oxigén felé tolódik: `C(δ+)=O(δ−)` (rezonanciával `C⁺–O⁻`).",
      },
      {
        t: "ul",
        items: [
          "**Elektronhiányos (elektrofil) szénatom:** A nagy `δ+` parciális töltés miatt a karbonil szénatom elektrosztatikusan vonzza az elektronban gazdag **nukleofileket** (`HO⁻`, `RO⁻`, `EtOH`, `CN⁻`, `H⁻`).",
          "**Síkalkatú (`sp²`) geometria:** A karbonil szénatom körül a kötésszögek `~120°`-osak, így a molekulasík felett és alatt nyitott, sztérikusan alig akadályozott a támadási tér a nukleofil számára.",
          "**Stabilizált oxigén-anion köztitermék:** Amikor a nukleofil megtámadja a szénatomot, a `C=O` π-kötés felnyílik, és a kötő elektronpár az elektronegatív oxigénre kerül (`–O⁻`), amely könnyen viseli a negatív töltést, majd protonálódással stabilizálódik.",
        ],
      },
      {
        t: "example",
        title: "Előadásbeli példa: félacetál-képződés és D-glükóz gyűrűzáródása (MolVil_21 · 31. dia)",
        steps: [
          "1. Etanol (`EtOH`, `pK_b = 16,4`) oxigénjének nemkötő elektronpárja nukleofilként megtámadja a `C(δ+)=O(δ−)` karbonil szenet → a π-kötés felnyílik (`–O⁻` és `–O⁺(H)Et`).",
          "2. Protonátrendeződéssel **félacetál** (`R₂C(OH)(OEt)`) jön létre.",
          "3. Ugyanez az intramolekuláris nukleofil addíció zárja a nyílt láncú **D-glükóz** C5-OH csoportját a C1 aldehidre, kialakítva a hattagú **β-D-glükóz** (piranóz) gyűrűt.",
        ],
        answer: "A C(δ+)=O(δ−) polaritás és az sp² síkalkat teszi a karbonilcsoportot tipikus nukleofil addíciós (A_N) centrummá.",
      },
    ],
  },

  "q-115": {
    blocks: [
      {
        t: "p",
        text: "A nukleofil szubsztitúció (`S_N`) és az elektrofil szubsztitúció (`S_E`) közötti alapvető választóvonal a megtámadott szénatom hibridállapota és elektronsűrűsége (MolVil_21 · 9–19. dia). Mindkettő helyettesítés (a telítettség végül változatlan marad), de a támadó reagens polaritása és a köztitermék teljesen ellentétes.",
      },
      {
        t: "table",
        caption: "Nukleofil (S_N) és elektrofil (S_E) szubsztitúció összehasonlítása (MolVil_21 · 9–19. dia)",
        head: ["Szempont", "Nukleofil szubsztitúció (S_N1 / S_N2)", "Elektrofil szubsztitúció (S_E2, aromás)"],
        rows: [
          ["Jellemző szénatom", "**Telített (`sp³`)** szénatom (`C(δ+)–X(δ−)`)", "**Telítetlen (`sp²`)**, elektronban gazdag **aromás gyűrű** (pl. benzol)"],
          ["Szénatom elektronállapota", "Elektronhiányos (`δ+`) a halogén/O `−I` hatása miatt", "Elektronban gazdag delokalizált π-elektronfelhő"],
          ["Támadó reagens", "**Nukleofil** (Lewis-bázis, pl. `HO⁻`, `CN⁻`, `H₂O`)", "**Elektrofil** (Lewis-sav, pl. `NO₂⁺`, `Br₂/FeBr₃`)"],
          ["Mechanizmus / köztitermék", "S_N2: 1 lépés (inverzió); S_N1: 2 lépés, `sp²` karbokation (racemát)", "2 lépés: (1) lassú `σ-komplex` (arénium ion, `1/3+` töltésmegoszlás), (2) gyors `H⁺`-leadás"],
          ["Előadás mintareakció", "`H₃C–Br + HO⁻ → H₃C–OH + Br⁻`", "`C₆H₆ + HNO₃ (cc. H₂SO₄) → C₆H₅NO₂ + H₂O` (`v = k[NO₂⁺][Ar–H]`)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért szubsztitúció és nem addíció megy végbe az aromás gyűrűn? Az első lépésben a `σ-komplex` kialakulásakor ideiglenesen megszűnik az aromás jelleg (`ΔG‡(1)` magas). Ha a második lépésben nukleofil lépne be (addíció), az aromás rendszer végleg elveszne; ehelyett a gyors `H⁺`-leadás (`ΔG‡(2)` kicsi) nagy energiakinyeréssel visszaállítja a stabil aromás π-rendszert.",
      },
    ],
  },

  "q-116": {
    blocks: [
      {
        t: "p",
        text: "Az **S_N2** (szubsztitúció nukleofil bimolekuláris) reakció telített `sp³` szénatomon végbemenő, **egylépéses, összehangolt (koncertált)** helyettesítés (MolVil_21 · 9–11. dia). Mivel mind a szubsztrát, mind a nukleofil részt vesz az egyetlen elemi lépésben, a reakció bruttó másodrendű: `v = k · [szubsztrát] · [nukleofil]` (pl. `d[CH₃OH]/dt = k[CH₃Br][OH⁻]`). A szabadentalpia-diagramon egyetlen energiapúp (`ΔG‡`) látható, köztitermék nincs.",
      },
      {
        t: "ol",
        items: [
          "**Hátoldali (180°-os) támadás:** A nukleofil (`HO⁻`) nemkötő elektronpárját a `δ+` szénatom felé küldi, pontosan a távozó csoport (`Cl⁻`, `Br⁻`) ellentétes oldaláról, így elkerüli a távozó csoport `δ−` elektronfelhőjének elektrosztatikus taszítását, és optimálisan átfed a `C–X` lazító (`σ*`) pályájával.",
          "**Pentakoordinált átmeneti állapot (`[HO(δ−)···CR₃···Cl(δ−)]`):** Az energia-maximumban az új `O–C` kötés részlegesen kialakult, a régi `C–Cl` kötés részlegesen elhasadt. A szénatom öt atommal áll kapcsolatban (két parciális axiális kötés + a három másik szubsztituens egy síkban).",
          "**Konfiguráció-inverzió (Walden-inverzió):** A `Cl⁻` végleges távozásával a síkba fordult három szubsztituens esernyőként átbillen a túloldalra. Ha a kiindulási szubsztrát királis és optikailag tiszta (pl. `(R)-2-brómbután + HO⁻` vagy `(S)-2-brómbután + NaCN/aceton`, `11gy · 11. dia`), a termék **100%-ban invertált** konfigurációjú.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Fontos finomság: a térbeli elrendezés (konfiguráció) S_N2-ben **mindig** invertálódik, de a CIP-betűjel (R/S) csak akkor vált át (`R → S`), ha a belépő és távozó csoport prioritási rangja megegyezik! Vizsgán mindig hangsúlyozd a **pentakoordinált átmeneti állapotot** és a **180°-os hátoldali támadást**.",
      },
    ],
  },

  "q-117": {
    blocks: [
      {
        t: "p",
        text: "Az **S_N1** (szubsztitúció nukleofil monomolekuláris) mechanizmus **két egymást követő elemi lépésben**, egy valódi köztiterméken — **síkalkatú (`sp²`) karbokationon** — keresztül zajlik (MolVil_21 · 13–15. dia). Tipikus példája a terc-butil-bromid hidrolízise: `(CH₃)₃C–Br + HO⁻ → (CH₃)₃C–OH + Br⁻` (vagy vízben/metanolban történő szolvolízis).",
      },
      {
        t: "ol",
        items: [
          "**1. lépés (lassú, sebességmeghatározó — heterolitikus hasadás):** A poláris protikus oldószer szolvatáló hatása segítségével a távozó csoport (`Br⁻` vagy `Cl⁻`) a kötő elektronpárral együtt leszakad a központi szénatomról: `R₃C–Br → R₃C⁺ + Br⁻`. Kialakul a trigonális planáris (`sp²`, 120°-os) **karbokation intermedier**.",
          "**2. lépés (gyors — nukleofil támadás):** A nukleofil (`HO⁻`, `H₂O`, `CH₃OH`) gyorsan megtámadja a karbokation üres `p_z` pályáját. Mivel a síkalkatú karbokation akirális és mindkét oldala egyenértékű, királis szubsztrátból (pl. `(S)-3-bróm-3-metilhexán + H₂O`, `11gy · 5. dia`) 50:50 arányú **racemát** keletkezik.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**A karbokation intermedier szerepe a reakciósebességben:** A kétlépéses energiadiagramon az első lépés aktiválási gátja sokkal magasabb (`ΔG‡(1) >> ΔG‡(2)`), mert itt kell felszakítani a kovalens kötést és létrehozni a magas energiájú kationt. Mivel a reakció sebességét kizárólag ez a lassú lépés korlátozza, a sebességi egyenlet **elsőrendű** (`d[C₄H₉OH]/dt = k[C₄H₉Br]`): a nukleofil koncentrációja nem szerepel benne, viszont minden, ami stabilizálja a karbokationt (3° szerkezet, poláris protikus oldószer), drámaian gyorsítja a reakciót!",
      },
    ],
  },

  "q-118": {
    blocks: [
      {
        t: "p",
        text: "Az S_N1 reakció sebességmeghatározó lépése a karbokation intermedier kialakulása. A Hammond-elv alapján az ehhez vezető átmeneti állapot szerkezete és energiája közel áll a keletkező karbokationéhoz: minél stabilabb a karbokation, annál alacsonyabb az aktiválási energia (`ΔG‡`), és annál gyorsabb az S_N1 reakció. A karbokation-stabilitás és az S_N1 sebesség sorrendje ezért: **tercier (3°) >> szekunder (2°) > primer (1°) > metil**.",
      },
      {
        t: "table",
        caption: "Alkil-bromidok relatív sebessége: S_N2 lassulás, majd S_N1 ugrás (MolVil_21 · 12–13. dia)",
        head: ["Szubsztrát", "Rendűség", "k_relatív", "Domináns mechanizmus"],
        rows: [
          ["`H₃C–Br`", "Metil", "1", "S_N2"],
          ["`MeCH₂–Br`", "Primer (1°)", "0,079", "S_N2"],
          ["`Me₂CH–Br`", "Szekunder (2°)", "0,014", "S_N2 / S_N1 határ"],
          ["`Me₃C–Br`", "Tercier (3°)", "47,2 !", "S_N1 (karbokation stabil!)"],
        ],
      },
      {
        t: "ul",
        items: [
          "**Elektronküldő (+I) effektus és hiperkonjugáció (MolVil_21 · 15. dia):** A tercier karbokationban (`Me₃C⁺`) három alkilcsoport küld elektronsűrűséget (`+I` hatás) és oszt meg szomszédos `C–H` σ-elektronokat (hiperkonjugáció) az üres `p_z` pályával, szétterítve a pozitív töltést.",
          "**Sztérikus feszüléscsökkenés (109° → 120°):** A kiindulási tetraéderes `t-Bu–Br`-ban a három metilcsoport és a nagy térigényű Br szorosan zsúfolt (`109°`). A síkalkatú `sp²` karbokationban a kötésszög `120°`-ra nyílik, így a metilcsoportok sokkal jobban elférnek, ami termodinamikailag is hajtja a disszociációt.",
        ],
      },
    ],
  },

  "q-119": {
    blocks: [
      {
        t: "p",
        text: "A nukleofil szubsztitúció két alapmechanizmusának legegyértelműbb kísérleti megkülönböztetése a **reakciókinetika** (a reakció rendje és a koncentrációfüggés, MolVil_21 · 9. & 13. dia).",
      },
      {
        t: "table",
        caption: "S_N1 és S_N2 összehasonlítása kinetikai és koncentrációs szempontból",
        head: ["Szempont", "S_N1 (monomolekuláris)", "S_N2 (bimolekuláris)"],
        rows: [
          ["Reakció rendje", "Bruttó **elsőrendű** (1)", "Bruttó **másodrendű** (2)"],
          ["Sebességi egyenlet", "`v = k · [szubsztrát]`", "`v = k · [szubsztrát] · [nukleofil]`"],
          ["`[szubsztrát]` megduplázása (2×)", "A sebesség **2-szeresére** nő", "A sebesség **2-szeresére** nő"],
          ["`[nukleofil]` megduplázása (2×)", "A sebesség **változatlan (1×)**!", "A sebesség **2-szeresére** nő"],
          ["Mindkettő megduplázása (2×, 2×)", "A sebesség **2-szeresére** nő", "A sebesség **4-szeresére** nő"],
          ["További sebességtényezők", "Karbokation stabilitása (`3° >> 2°`), poláris protikus oldószer, jó távozó csoport", "Kis sztérikus gátlás (`Me > 1° > 2°`), erős nukleofil, poláris aprotikus oldószer, jó távozó csoport"],
        ],
      },
      {
        t: "example",
        title: "Szemináriumi kinetikai próba (Wade 6-48, 11gy · 10. dia)",
        steps: [
          "1. Reakció: `CH₃CH₂–Br + (CH₃)₃C–O⁻K⁺ → (CH₃)₃C–O–CH₂CH₃` (primer szubsztrát → S_N2, `v = k[EtBr][t-BuO⁻]`).",
          "2. Ha `[EtBr]` duplázódik → a sebesség **2×** lesz. Ha `[t-BuO⁻]` 3× és `[EtBr]` 2× → a sebesség `3 × 2 =` **6×** lesz. S_N1 esetén a nukleofil háromszorozása semmit nem változtatott volna!",
        ],
        answer: "S_N1: csak [RX] számít (1. rendű); S_N2: [RX] és [Nu⁻] is számít (2. rendű).",
      },
    ],
  },

  "q-120": {
    blocks: [
      {
        t: "p",
        text: "Az alkének jellegzetes reakciója az **elektrofil addíció (`A_E`)**, amelyben egy telítetlen `C=C` kettős kötés π-kötése felhasad, és helyette két új, erősebb σ-kötés jön létre (MolVil_21 · 3., 20–24. dia). Ennek alapja, hogy az alkén `C=C` kötése elektronban gazdag, így maga a szubsztrát lép fel **nukleofilként** (elektronpár-donorként) a közeledő elektronhiányos **elektrofil** (`H⁺`, `Br₂`) felé.",
      },
      {
        t: "ul",
        items: [
          "**A π-kötés szerkezete és energiája:** A `C=C` kötés egy erős, két atommag tengelyében elhelyezkedő σ-kötésből és két `2p_z` pálya oldalsó átfedésével képződő **π-kötésből** áll. Az oldalsó átfedés kisebb, ezért a π-elektronok magasabb energiájúak (lazábban kötöttek), mint a σ-elektronok.",
          "**Térbeli hozzáférhetőség:** A π-elektronfelhő a molekulasík felett és alatt, a szénvázon kívül lokalizálódik, így a közeledő elektrofilek számára sztérikusan teljesen nyitott és könnyen polarizálható célpont.",
          "**Analitikai és mechanisztikus következmény (20. dia):** Az alkének azonnal elszíntelenítik a brómos vizet (`Br₂` addíció ciklikus brómóniumionon át) és a `KMnO₄`-oldatot, valamint `H–X` savakkal karbokationon keresztül addícionálnak (`H₂C=CH₂ + HCl → CH₃–CH₂Cl`).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Energetikai hajtóerő: egy gyengébb `C=C` π-kötés és egy reagens σ-kötés felhasadása árán két erős új σ-kötés (`C–H` és `C–X`, vagy két `C–Br`) alakul ki, ezért az elektrofil addíció általában erősen exoterm.",
      },
    ],
  },

  "q-121": {
    blocks: [
      {
        t: "p",
        text: "A hidrogén-halogenidek (`H–X`, ahol `X = F, Cl, Br, I`) alkénekre történő addíciója **kétlépéses ionos mechanizmussal** megy végbe (MolVil_21 · 24–27. dia). Kísérletileg a reakciósebesség a savierősség sorrendjét követi (**`HI > HBr > HCl > HF`**), ami igazolja, hogy az **első, protonálási lépés** a sebességmeghatározó.",
      },
      {
        t: "ol",
        items: [
          "**1. lépés (lassú, sebességmeghatározó — protonálás):** Az alkén π-kötése megtámadja a poláris `H(δ+)–X(δ−)` molekula hidrogénjét. Kialakul egy `C–H` σ-kötés, a másik szénatomon pedig egy **nyílt, síkalkatú (`sp²`) karbokation intermedier** (mivel a hidrogénnek nincs nemkötő elektronpárja, nem tud ciklikus kationt képezni!), miközben `X⁻` távozik. Ennek aktiválási szabadentalpiája magas (`ΔG‡(1)`).",
          "**2. lépés (gyors — nukleofil befogás):** A felszabadult halogenidion (`:X⁻`) gyorsan, kis aktiválási gáttal (`ΔG‡(2)`) reagál a karbokationnal, létrehozva az alkil-halogenidet.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért a stabilabb karbokation keletkezik a sebességmeghatározó lépésben (MolVil_21 · 27. dia, Solomons 328)?** A karbokationok stabilitása a rendűséggel nő (`3° > 2° > 1°`). Mivel a protonálás erősen endoterm lépés, a Hammond-elv értelmében az első átmeneti állapot szerkezete és energiája szorosan hasonlít a kialakuló karbokationéhoz (`primer` vs. `szekunder karbokation-szerű TS`). Így a stabilabb karbokationhoz vezető átmeneti állapot energiája (`ΔG‡(1)`) alacsonyabb, ezért ezen az úton nagyságrendekkel nagyobb a reakciósebesség (pl. propén + HBr → kizárólag 2-brómpropán a szekunder karbokationon át).",
      },
    ],
  },

  "q-122": {
    blocks: [
      {
        t: "p",
        text: "A **Markovnyikov-szabály** az aszimmetrikus alkénekre történő elektrofil addíció **regioszelektivitását** (melyik konstitúciós izomer képződik túlnyomóan) írja le (MolVil_21 · 26–28. dia). Az előadás két megfogalmazását érdemes együtt megadni:",
      },
      {
        t: "ul",
        items: [
          "**Hagyományos (leíró) megfogalmazás:** `H–X` alkénre történő addíciójakor a hidrogénatom arra a telítetlen szénatomra addícionál, amelyik már eleve **több hidrogént** hordoz (a halogén pedig a kevesebb hidrogént hordozó, jobban szubsztituált szénatomra lép).",
          "**Általános (mechanisztikus) megfogalmazás:** Egy nem szimmetrikus reagens kettős kötésre történő ionos addíciójakor a reagens **elektrofil része** úgy kapcsolódik a kettős kötéshez, hogy a keletkező **karbokation intermedier minél alacsonyabb energiájú (stabilabb)** legyen.",
        ],
      },
      {
        t: "p",
        text: "**A karbokation-stabilitási magyarázat:** A karbokationok stabilitása a töltést viselő szénatom rendűségével nő (**`3° > 2° > 1°`**), mert a kapcsolódó alkilcsoportok `+I` elektronküldő effektussal és hiperkonjugációval csökkentik a pozitív töltést. Mivel a protonálás a sebességmeghatározó lépés, és az átmeneti állapot karbokation-szerű, a stabilabb karbokation felé vezető út aktiválási energiája kisebb, így az a reakcióút győz.",
      },
      {
        t: "example",
        title: "Előadásbeli példák a két megfogalmazásra (MolVil_21 · 26–28. dia)",
        steps: [
          "1. `Propén (CH₃–CH=CH₂) + HBr`: a `H⁺` a `=CH₂` szénre lép → szekunder `CH₃–CH⁺–CH₃` (nem primer `CH₃–CH₂–CH₂⁺`) → **2-brómpropán**.",
          "2. `2-metilpropén ((CH₃)₂C=CH₂) + I(δ+)–Cl(δ−)` (28. dia): az elektrofil `I⁺` lép a `=CH₂` szénre → tercier `(CH₃)₂C⁺–CH₂I` → **2-klór-1-jód-2-metilpropán** (itt nincs is H a reagensben, mégis tökéletesen működik a mechanisztikus szabály!).",
        ],
        answer: "A Markovnyikov-irány mindig a stabilabb (magasabb rendű) karbokationt és alacsonyabb Ea-jú TS-t eredményezi.",
      },
    ],
  },

  "q-123": {
    blocks: [
      {
        t: "p",
        text: "Bár mind az alkének `C=C`, mind a karbonilvegyületek `C=O` csoportja `sp²` szénatomot és π-kötést tartalmaz, a kötés polaritása alapjaiban megfordítja a nukleofilekkel szembeni reaktivitásukat (MolVil_21 · 3., 20–24. & 31. dia).",
      },
      {
        t: "table",
        caption: "A C=C és C=O kettős kötések reaktivitásának összehasonlítása",
        head: ["Szempont", "Alkén (`C=C`)", "Karbonilcsoport (`C=O`)"],
        rows: [
          ["Kötéspolaritás", "Apoláris (két azonos EN-ű szénatom)", "Erősen poláris az oxigén felé (`C(δ+)=O(δ−)`, `EN_O = 3,44 > EN_C = 2,55`)"],
          ["Reaktivitás nukleofilekkel", "**Nem reagál** (a π-felhő taszítja a nukleofilt; maga az alkén a nukleofil!)", "**Készségesen reagál** (a `δ+` szénatom elektrofil központ, `sp²` síkalkatú)"],
          ["Jellemző addíciótípus", "**Elektrofil addíció (`A_E`)**", "**Nukleofil addíció (`A_N`)**"],
          ["Első támadó részecske", "Elektrofil (`H⁺`, `Br₂`)", "Nukleofil (`EtOH`, `HO⁻`, `CN⁻`, `H⁻`)"],
          ["Előadás mintapélda", "`CH₂=CH₂ + Br₂ → BrCH₂CH₂Br` vagy `propén + HBr → 2-brómpropán`", "`C=O + EtOH → félacetál`; `D-glükóz → β-D-glükóz` (31. dia)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A nukleofil szempontjából az elektronban gazdag `C=C` π-felhő elektrosztatikus taszítást jelent, ráadásul egy nukleofil támadása instabil karbaniont (`C⁻`) hozna létre. A `C=O` csoportnál viszont a nukleofil támadásakor a π-elektronpár a nagy elektronegativitású oxigénre (`–O⁻`) kerül, ami energetikailag kifejezetten kedvező.",
      },
    ],
  },

  "q-124": {
    blocks: [
      {
        t: "p",
        text: "A **konjugált addíció (1,4-addíció)** konjugált diének (`C¹=C²–C³=C⁴`, pl. buta-1,3-dién) elektrofil addíciójakor (`HCl`, `HBr` vagy `Br₂` reagenssel) fellépő jelenség, amikor a reagens két része nem két szomszédos szénatomra (1,2), hanem a konjugált rendszer két végpontjára (C1 és C4) kapcsolódik, miközben a megmaradó kettős kötés középre (C2–C3 közé) tolódik (MolVil_21 · 40–41. dia).",
      },
      {
        t: "ol",
        items: [
          "**Közös allil-karbokation köztitermék:** A `H⁺` elektrofil a terminális `C1` szénatomra lép, létrehozva a rezonanciastabilizált allil-karbokationt: `[H₂C⁴=CH³–CH²(+)–CH¹₃ ↔ (+)H₂C⁴–CH³=CH²–CH¹₃]`. A pozitív töltés megoszlik a `C2` (szekunder) és `C4` (primer) atomok között.",
          "**1,2 vs. 1,4 támadás:** Ha a `Cl⁻` (vagy `Br⁻`) a `C2` atomot támadja → `3-klórbut-1-én` (**1,2-termék**, monoszubsztituált alkén). Ha a `C4` atomot támadja → `1-klórbut-2-én` (**1,4-termék**, kétszeresen szubsztituált belső alkén).",
          "**Körülmények (hőmérséklet és idő) hatása:** Alacsony hőmérsékleten (pl. `−80 °C`, rövid idő, **irreverzibilis, kinetikai kontroll**) a kisebb `Ea`-jú **1,2-termék** dominál (~80%). Magasabb hőmérsékleten (pl. `+40 °C`, hosszabb idő, **reverzibilis, termodinamikai kontroll**) az egyensúly a stabilabb belső kettős kötésű **1,4-termék** felé tolódik (~80%).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Vigyázz a számozásra! Az '1,4-addíció' a diénrendszer négy szénatomjának pozíciójára utal (`C1`-re `H`, `C4`-re `Cl`, új `C=C` a `C2=C3` helyen), nem feltétlenül a termék IUPAC-nevének számaira (`1-klórbut-2-én`)!",
      },
    ],
  },

  "q-125": {
    blocks: [
      {
        t: "p",
        text: "Az alkének brómaddíciója az előadás legfontosabb példája arra, hogyan bizonyítja a **sztereokémia** a reakciómechanizmust (MolVil_21 · 20–23. dia). Ha `transz-but-2-én`-hez `Br₂`-t adunk, egy egylépéses **szin-addíció** a `(2S,3S)-` és `(2R,3R)-2,3-dibrómbután` racém elegyét adná, egy nyílt karbokation pedig mindhárom izomert. Ezzel szemben kísérletileg **kizárólag a `(2R,3S)-2,3-dibrómbután` (mezo-vegyület)** képződik — azaz szigorúan **anti-addíció** történik!",
      },
      {
        t: "ol",
        items: [
          "**1. Br₂ polarizációja:** A `Br₂` külső héján 14 közös elektron van (elektronhiányos). Az alkén π-felhője koordinálódik hozzá és polarizálja (`Br(δ+)–Br(δ−)`).",
          "**2. Ciklikus brómóniumion-komplex kialakulása:** A `Br₂` heterolitikusan hasad (`Br⁻` távozik), és a brómkation mindkét szénatomhoz kötődve háromtagú **ciklikus brómóniumion intermediert** hoz létre. Ez megakadályozza a `C–C` tengely körüli szabad elfordulást és **teljesen lezárja a molekula egyik oldalát**.",
          "**3. Hátoldali (anti) gyűrűfelnyitás:** A `Br⁻` ion csak a brómhíddal ellentétes oldalról (180°-ban, S_N2-szerűen) támadhatja meg a szénatomok valamelyikét → a két Br atom transz (anti) állásba kerül: `transz-but-2-én → 100% mezo (2R,3S)`, míg `cisz-but-2-én → racém (2R,3R)+(2S,3S)`.",
        ],
      },
      {
        t: "callout",
        kind: "slide",
        text: "Fontos korlátozás a 23. diáról: **„Ez a mechanizmus csak a brómra igaz, más halogénre nem!”** (A bróm mérete és polarizálhatósága ideális a háromtagú brómóniumhíd kialakításához.)",
      },
    ],
  },

  "q-126": {
    blocks: [
      {
        t: "p",
        text: "A **β-elimináció** (más néven **1,2-** vagy **α,β-elimináció**, MolVil_21 · 32. dia) olyan elvonási reakció, amely során egy szerves molekula két szomszédos (vicinális) szénatomjáról kilép egy-egy atom vagy atomcsoport: az **α-szénatomról** egy távozó csoport (`Y`, tipikusan halogén `–Br, –Cl, –I` vagy protonált `–OH₂⁺`), a szomszédos **β-szénatomról** pedig egy hidrogénatom (`H⁺`) bázis hatására.",
      },
      {
        t: "ul",
        items: [
          "**Kötésátrendeződés:** A szakadó `β-C–H` σ-kötés felszabaduló elektronpárja a két szénatom között új **π-kötést** alakít ki, miközben az α-szénről a kötő elektronpárral együtt távozik az `Y⁻` csoport.",
          "**Keletkező termékek:** A fő szerves termék egy **telítetlen vegyület — alkén (`C=C`)** (vagy kettős eliminációnál alkin, `C≡C`), a melléktermék pedig egy kis molekula (pl. `H₂O` + `Br⁻`, vagy `H–X`).",
          "**Regioszelektivitás (Zajcev-szabály, 11gy · 20. dia):** Ha több különböző β-szénatomon van hidrogén (pl. `2-brómbután + EtONa / EtOH, 55 °C`), akkor kis bázis esetén a **többet szubsztituált, stabilabb belső alkén** (`transz-but-2-én`) a főtermék.",
        ],
      },
      {
        t: "example",
        title: "Előadásbeli β-eliminációs példák (MolVil_21 · 2., 32. & 38. dia)",
        steps: [
          "1. Etil-bromid lúgban: `H–CH₂–CH₂–Br + HO⁻ → H₂C=CH₂ (etén) + H₂O + Br⁻` (E2).",
          "2. Etanol savas vízelvonása: `H–CH₂–CH₂–OH --(H⁺)--> H₂C=CH₂ + H₂O`.",
          "3. `2-bróm-2-metilpropán` vízben: `(CH₃)₃C–Br + H₂O → H₂C=C(CH₃)₂ (2-metilprop-1-én) + H₃O⁺ + Br⁻` (E1).",
        ],
        answer: "A β-elimináció vicinális H és Y kilépésével alként (új C=C π-kötést) eredményez.",
      },
    ],
  },

  "q-127": {
    blocks: [
      {
        t: "p",
        text: "A `C=C` kettős kötéshez vezető β-elimináció két fő mechanizmusa az **E2** (bimolekuláris) és az **E1** (monomolekuláris) út (MolVil_21 · 35–38. dia). A kérdés kulcspontjára adott egyértelmű válasz: **az E2 mechanizmusban vesz részt a bázis a sebességmeghatározó lépésben** (mivel az E2 egyetlen, összehangolt lépésből áll).",
      },
      {
        t: "table",
        caption: "Az E2 és E1 mechanizmusok részletes összehasonlítása (MolVil_21 · 35–38. dia)",
        head: ["Jellemző", "E2 (bimolekuláris elimináció)", "E1 (monomolekuláris elimináció)"],
        rows: [
          ["Lépések száma", "**1 összehangolt (szinkronizált) lépés** (nincs intermedier)", "**2 lépés** (`sp²` karbokation intermedieren át)"],
          ["Sebességi egyenlet", "`d[CH₂=CH₂]/dt = k[C₂H₅Br][OH⁻]` (másodrendű)", "`d[CH₂=CMe₂]/dt = k[CH₃–CMe₂Br]` (elsőrendű)"],
          ["Bázis a lassú lépésben?", "**IGEN** — a bázis koncentrációja és erőssége közvetlenül növeli a sebességet", "**NEM** — a bázis csak a 2., gyors deprotonálási lépésben lép be"],
          ["Tipikus körülmények", "Erős bázis (`HO⁻`, `EtO⁻`, `t-BuO⁻`), magasabb T (pl. `50–55 °C`)", "Tercier szubsztrát (`t-BuBr`), gyenge bázis/poláris protikus oldószer (`H₂O`, `EtOH`)"],
          ["Versengő reakció", "S_N2 (primer/szekunder szubsztrátnál)", "S_N1 (közös karbokationból)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Az E2 mechanizmusban a bázis külső β-protont szakít le, miközben a felszabaduló elektronpár π-kötést képez és kilöki a távozó csoportot — ezért E2-nél nincs olyan sztérikus gátlás, mint S_N2-nél, sőt tercier szubsztrátok is rendkívül gyorsan reagálnak E2-vel erős bázis jelenlétében!",
      },
    ],
  },

  "q-128": {
    blocks: [
      {
        t: "p",
        text: "Az **E1** (elimináció monomolekuláris) reakció kétlépéses β-elimináció, amelyet az előadás 38. diája találóan **„csináld magad”** (oldószer/víz által kiváltott szolvolízis) folyamatként mutat be `2-bróm-2-metilpropán` (`t-BuBr`) példáján.",
      },
      {
        t: "ol",
        items: [
          "**1. lépés (lassú, sebességmeghatározó — ionizáció):** A távozó csoport (`Br⁻`) a poláris protikus oldószer (pl. víz) segítségével heterolitikusan lehasad, és létrejön a síkalkatú (`sp²`) **karbokation intermedier** (`(CH₃)₃C⁺`). A sebesség kizárólag a szubsztrát koncentrációjától függ: `d[CH₂=CMe₂]/dt = k[CH₃–CMe₂Br]` (az oldószer/víz koncentrációja irreleváns).",
          "**2. lépés (gyors — deprotonálás):** A karbokation úgy stabilizálódik, hogy egy szomszédos (β) szénatomjáról lead egy protont egy környezeti vízmolekulának (`H₃O⁺` keletkezik), miközben a felszabaduló elektronpár bezárja a `C=C` π-kötést (`2-metilprop-1-én`).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**A karbokation szerepe és a versengő reakció:** A karbokation a közös elágazási pont (köztitermék). Mivel pontosan ugyanez a karbokation keletkezik az **S_N1** mechanizmus első lépésében is, az **E1 reakcióval közvetlenül az S_N1 (monomolekuláris nukleofil szubsztitúció) verseng**! A 38. dia megjegyzése szerint a víz nem „tudja”, mikor nukleofil (`S_N1` → `t-BuOH`) és mikor bázis (`E1` → `2-metilprop-1-én`), ezért szolvolíziskor gyakran vegyes termékelegy keletkezik (hőmérsékletemelés az E1 arányát növeli).",
      },
    ],
  },

  "q-129": {
    blocks: [
      {
        t: "p",
        text: "Mivel sok reagens (pl. `HO⁻`, `RO⁻`, `H₂O`) egyszerre lehet **nukleofil** (a `δ+` szénatomot támadja → `S_N`) és **bázis** (a külső β-protont szakítja le → `E`), a szubsztitúció és az elimináció állandó versengésben áll (MolVil_21 · 33–34. & 38. dia; `11gy · 21–22. dia`). A 34. dia híres hasonlata szerint az `OH⁻` az etil-bromidot „kerülgeti, mint macska a forró kását”: a kimenetelt négy fő tényező dönti el.",
      },
      {
        t: "table",
        caption: "Az S_N és E közötti versengést eldöntő tényezők (MolVil_21 · 34. dia & 11gy · 21–22. dia)",
        head: ["Tényező", "S_N irányba tol", "E irányba tol"],
        rows: [
          ["**Szubsztrát rendűsége**", "Metil, primer (`EtCl + OH⁻ → 99% EtOH`)", "Szekunder (`iPrCl + OH⁻ → 80% propén`), tercier erős bázissal (`100% E2`)"],
          ["**Reagens jellege (Nu vs. Bázis)**", "Jó nukleofil, gyenge bázis (`HS⁻`, `CN⁻`, `I⁻`, `RS⁻`) → S_N2", "Erős bázis (`HO⁻`, `EtO⁻`) és különösen **terjedelmes bázis (`t-BuO⁻`)** → E2"],
          ["**Hőmérséklet (T)**", "Alacsonyabb hőmérséklet (pl. `25 °C`: `3° RBr + MeOH → S_N1` fő)", "Magasabb hőmérséklet (pl. `50 °C` vagy `Δ`): a `T·ΔS` tag az eliminációnak kedvez"],
          ["**Oldószer / koncentráció**", "Gyenge protikus oldószer (szolvolízis) 3°-nál → főleg S_N1 (+ kevés E1)", "Tömény erős bázis + melegítés → tiszta E2"],
        ],
      },
      {
        t: "example",
        title: "Kontrasztos szemináriumi párok (11gy · 21–22. dia)",
        steps: [
          "1. `1-brómbután + CH₃O⁻ (50 °C)` → **S_N2 főtermék** (`1-metoxibután`), vs. `1-brómbután + t-BuO⁻ (50 °C)` → **E2 főtermék** (`but-1-én`), mert a `t-BuO⁻` térigénye blokkolja a hátoldali támadást.",
          "2. `3-bróm-3-etilpentán + HO⁻ (50 °C)` → kizárólag **E2**, vs. `+ CH₃OH (25 °C)` → **S_N1 főtermék** + E1 melléktermék.",
        ],
        answer: "Kis jó Nu + 1° + alacsony T → S_N2; erős/terjedelmes bázis + magas T + 2°/3° → E2.",
      },
    ],
  },

  "q-130": {
    blocks: [
      {
        t: "p",
        text: "Amikor egy kiindulási anyagból (vagy közös köztitermékből) két különböző termék (`D` és `E`) képződhet, a **kinetikai kontroll** és a **termodinamikai kontroll** azt határozza meg, hogy a reakciósebesség (aktiválási energia) vagy a termékek végső stabilitása (szabadentalpia) dönti-e el a termékarányt (MolVil_21 · 39. dia).",
      },
      {
        t: "table",
        caption: "Kinetikai vs. termodinamikai kontroll az energiadiagram alapján (MolVil_21 · 39–41. dia)",
        head: ["Szempont", "Kinetikai kontroll", "Termodinamikai kontroll"],
        rows: [
          ["Meghatározó energetikai mennyiség", "**Aktiválási energia (`Ea` / `ΔG‡`)** — az átmeneti állapot magassága", "**Szabadentalpia (`ΔG°`)** — a termékvölgy mélysége (relatív stabilitás)"],
          ["Domináns termék", "A **gyorsabban képződő** termék (alacsonyabb `Ea`, még ha kevésbé stabil is)", "A **stabilabb** termék (alacsonyabb `G`, még ha lassabban is képződik)"],
          ["Reverzibilitás", "Irreverzibilis (nincs visszaalakulás)", "Reverzibilis (dinamikus egyensúly áll be)"],
          ["Konzervnyitó-analógia (39. dia)", "Olcsó konzervnyitó (B: kisebb kezdeti fájdalom → D: sekélyebb völgy)", "Prémium konzervnyitó (C: magasabb kezdeti gát → E: legmélyebb völgy)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A két kontroll csak akkor ad **eltérő főterméket**, ha a stabilabb termékhez vezető út aktiválási energiája **magasabb**, mint a kevésbé stabil termékhez vezetőé (`Ea(stabilabb) > Ea(kevésbé stabil)`, 39. dia). Ha a gyorsabb termék egyben a stabilabb is, mindkét kontroll ugyanazt a főterméket adja.",
      },
    ],
  },

  "q-131": {
    blocks: [
      {
        t: "p",
        text: "A **buta-1,3-dién + HCl** reakció a kinetikai és termodinamikai kontroll klasszikus tananyagbeli mintapéldája (MolVil_21 · 40–41. dia). Az első lépésben a `H⁺` a terminális `C1` szénatomot protonálja, így létrejön a rezonanciastabilizált **allil-karbokation** (`[H₂C⁴=CH³–CH²(+)–CH¹₃ ↔ (+)H₂C⁴–CH³=CH²–CH¹₃]`), amelyet a `Cl⁻` két helyen támadhat: `C2`-n (**1,2-addíció** → `3-klórbut-1-én`) vagy `C4`-en (**1,4-addíció** → `1-klórbut-2-én`).",
      },
      {
        t: "ul",
        items: [
          "**Melyik a kinetikus termék?** Az **1,2-addíciós termék** (`3-klórbut-1-én`, monoszubsztituált alkén). Ez keletkezik gyorsabban, ezért alacsony hőmérsékleten (pl. `−80 °C`, irreverzibilis kinetikai kontroll) ez dominál (~80%).",
          "**Miért keletkezik gyorsabban az 1,2-termék (40–41. dia)?** Az 1,2-termék felé vezető átmeneti állapotban a részleges pozitív töltés főként a **jobban szubsztituált (szekunder) C2 szénatomon** helyezkedik el (`szekunder karbokation-szerű TS`), míg az 1,4-út átmeneti állapotában a pozitív töltés a kevésbé stabil **primer C4 szénatomon** koncentrálódik (`primer karbokation-szerű TS`). Emiatt az 1,2-út aktiválási energiája (`Ea`) lényegesen alacsonyabb (ráadásul a `Cl⁻` közvetlenül a protonálás helye mellett van — közelségi hatás).",
          "**Melyik a termodinamikai termék?** Az **1,4-addíciós termék** (`1-klórbut-2-én`), mert kétszeresen szubsztituált belső kettős kötése stabilabb; magasabb hőmérsékleten (`+40 °C`, reverzibilis egyensúly) ez válik dominánssá (~80%).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Ne írd, hogy két külön karbokation keletkezik! A `C` állapot **egyetlen közös, rezonanciastabilizált allil-karbokation**, amelyből két eltérő energiájú átmeneti állapot (`D`) ágazik el az 1,2- és 1,4-termék felé!",
      },
    ],
  },

  "q-132": {
    blocks: [
      {
        t: "p",
        text: "Ahhoz, hogy egy reakció termékeloszlását a **termodinamikai kontroll** határozza meg, a 39. és 41. dia alapján egyetlen alapvető fizikai-kémiai feltételnek kell teljesülnie: a reakciónak **reverzibilisnek (egyensúlyinak)** kell lennie — vagyis a kezdetben gyorsabban képződő kinetikus termék (`D`) képes kell legyen a visszaalakulásra a közös köztiterméken (`C`) keresztül, hogy végül a stabilabb termodinamikai termékké (`E`) alakulhasson (`D ⇌ C ⇌ E`).",
      },
      {
        t: "ul",
        items: [
          "**Magasabb hőmérséklet (pl. `+40 °C` a `−80 °C` helyett):** A magasabb hőmérséklet nagyobb átlagos termikus energiát (`RT`) biztosít a molekuláknak, így a részecskék elegendő energiával rendelkeznek nemcsak a magasabb előreirányú aktiválási gát (`Ea(1,4)`), hanem a kinetikus termék **visszairányú aktiválási gátjának** leküzdéséhez is.",
          "**Hosszabb reakcióidő:** A rendszernek időre van szüksége ahhoz, hogy a kezdeti kinetikai eloszlásból a többszöri oda-vissza alakulással beálljon a valódi dinamikus egyensúly.",
          "**Egyensúlyi eloszlás (`ΔG°`):** Egyensúlyban a két termék arányát már nem az átmeneti állapotok magassága (`Ea`), hanem kizárólag a szabadentalpia-különbség (`ΔG° = −RT ln K`) szabja meg, így a mélyebb energiavölgyben lévő stabilabb termék (butadién + HCl/HBr esetén a diszubsztituált belső alkén, az **1,4-termék**) halmozódik fel (~80%).",
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "Vizsgabizonyíték, amit érdemes megemlíteni: ha a `−80 °C`-on előállított tiszta `1,2-terméket` utólag `+40 °C`-ra melegítjük, az az allil-karbokationon át egyensúlyba áll és túlnyomórészt `1,4-termékké` izomerizálódik.",
      },
    ],
  },
};
