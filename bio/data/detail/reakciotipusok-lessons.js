export const LESSON_DETAIL = {
  "reak-alap": {
    blocks: [
      {
        t: "h",
        text: "A szerves kémiai reakciók három alaptípusa",
        ref: "MolVil_21 · 2. dia",
      },
      {
        t: "p",
        text: "Bár a szerves kémiában több millió vegyület létezik, az **elemi reakciók típusa kevés**: a kötésrend-változás és a szénvázhoz kapcsolódó atomok számának változása alapján minden alapvető átalakulás három nagy osztályba sorolható. A **szubsztitúció** (helyettesítés) során egy atomot vagy atomcsoportot egy másikra cserélünk anélkül, hogy a szénatom telítettsége (σ/π kötésszáma) megváltozna. Az **addíció** (hozzáadás) során egy telítetlen kötés (C=C, C≡C vagy C=O) π-kötése felhasad, és két új σ-kötés alakul ki. Az **elimináció** (elvonás) ennek pontos megfordítása: két szomszédos (vicinális) szénatomról kilép egy-egy atom vagy csoport, miközben a felszabaduló elektronpárból új π-kötés jön létre.",
      },
      {
        t: "table",
        caption: "A három alapvető reakciótípus az előadás mintareakcióival (MolVil_21 · 2. dia)",
        head: ["Reakciótípus", "Magyar megnevezés", "Kötésváltozás", "Előadás mintareakciója"],
        rows: [
          [
            "Szubsztitúció",
            "helyettesítés",
            "1 σ hasad, 1 új σ alakul (kötésrend változatlan)",
            "`H₃C–Br + HO⁻ → H₃C–OH + Br⁻` (Br cseréje OH-ra)",
          ],
          [
            "Addíció",
            "hozzáadás",
            "1 π hasad, 2 új σ alakul (telítettség nő)",
            "`H₂C=CH₂ + Br–Br → Br–CH₂–CH₂–Br` (Br₂ hozzáadása)",
          ],
          [
            "Elimináció",
            "elvonás",
            "2 σ hasad, 1 új π alakul (telítettség csökken)",
            "`H–CH₂–CH₂–OH --(H⁺)--> H₂C=CH₂ + H–OH` (H és OH elvonása)",
          ],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A három reakciótípus energetikailag is összekapcsolódik: a σ-kötések erősebbek a π-kötéseknél, ezért az addíció entalpia szempontjából általában kedvező (exoterm), míg az elimináció során egy molekulából kettő keletkezik, ami entrópia szempontjából kedvező (ΔS > 0). Ezért növeli a hőmérséklet emelése (T·ΔS tag) szinte mindig az elimináció arányát.",
      },

      {
        t: "h",
        text: "Reagenstípusok: Nukleofil, Elektrofil és Gyök",
        ref: "MolVil_21 · 3–4. dia",
      },
      {
        t: "p",
        text: "Egy reakció lefolyásához a szubsztrát (a vizsgált szerves molekula) és a reagens elektroneloszlásának egymást kiegészítőnek kell lennie. A **nukleofil** szó a latin *nucleus* ('mag') és a görög *filosz* ('valamit kedvelő') szavakból ered: olyan **elektronban gazdag** részecske (anion vagy nemkötő elektronpárral, illetve π-kötéssel rendelkező semleges molekula), amely egy részlegesen pozitív (`δ+`), elektronhiányos szénatomot támad meg. Ezek a csoportok jellegzetesen **Lewis-bázisok** (és esetenként redukáló hatásúak), reakcióképességüket egy elektronpár **„közösbeadásával”** (koordinatív kovalens kötés kialakításával) fejtik ki.",
      },
      {
        t: "p",
        text: "Az **elektrofil** ('elektronkedvelő') ezzel ellentétben **elektronban szegény** reagens (kation, elektronhiányos üres pályával rendelkező molekula vagy erősen polarizálható kötés), amely egy elektronban gazdag centrumot — például egy alkén `H₂C=CH₂` π-felhőjét vagy egy aromás gyűrűt — támad meg. Az elektrofilek jellegzetes **Lewis-savak** (és esetenként oxidáló hatásúak), tevékenységüket egy elektronpár **„elszívásán”** keresztül fejtik ki.",
      },
      {
        t: "table",
        caption: "A három reagenstípus összehasonlítása az előadás példáival (MolVil_21 · 3–4. dia)",
        head: ["Reagenstípus", "Elektronállapot / Lewis-jelleg", "Tipikus célpont", "Előadás példái"],
        rows: [
          [
            "Nukleofil (Nu)",
            "Elektronban gazdag, elektronpár-donor = **Lewis-bázis**",
            "Elektronhiányos `δ+` szén (`C(δ+)–Br(δ−)`, `C(δ+)=O(δ−)`)",
            "`HO⁻`, `EtO⁻`, `EtS⁻`, `H₂O:`, `NH₃:`",
          ],
          [
            "Elektrofil (E)",
            "Elektronhiányos, elektronpár-akceptor = **Lewis-sav**",
            "Elektronban gazdag π-kötés (`H₂C=CH₂`, aromás gyűrű)",
            "`H⁺`, `NO₂⁺`, `Br–Br`, `O₃`, `AlCl₃`",
          ],
          [
            "Gyök (R•, X•)",
            "Párosítatlan elektronnal rendelkező semleges részecske",
            "Elektronszerkezetében kiegyensúlyozott, apoláris molekula (pl. `CH₄`)",
            "`Cl•` (keletkezése: `Cl:Cl --(fény/UV)--> Cl• + Cl•`)",
          ],
        ],
      },
      {
        t: "callout",
        kind: "slide",
        text: "Miért elektronhiányos (elektrofil) a semleges Br₂ molekula? A 3. dia megjegyzése szerint a `Br₂` molekula külső (vegyérték-) héján összesen **14 közös elektron** van a két brómatom körül, míg az addíciós termékben, az 1,2-dibrómetánban (`Br–CH₂–CH₂–Br`) már `2 × 8 = 16` elektron veszi körül a két brómatomot. A brómmolekula tehát a π-kötésből származó elektronpár felvételével növeli az elektronellátottságát.",
      },
      {
        t: "p",
        text: "Ha egy molekula elektronszerkezete teljesen kiegyensúlyozott — ilyen a metán (`CH₄`), amelyben sem erősen polarizált `δ+` központ, sem elérhető π-felhő nincs —, akkor **sem nukleofil, sem elektrofil** nem tud vele eredményesen reagálni. Ilyenkor **gyökös reakcióra** van szükség: a `Cl–Cl` kötés UV-fény (foton) hatására **homolitikusan** hasad (`Cl:Cl → Cl• + Cl•`), és a rendkívül reakcióképes, párosítatlan elektronú klórgyök (`Cl•`) megindítja a szubsztitúciós láncreakciót (`H₃C–H + Cl–Cl → H₃C–Cl + H–Cl`). Foton (fény) hiányában nincs gyökképződés, így sötétben a `CH₄ + Cl₂` elegy egyáltalán nem reagál, míg UV-fény hatására a gázkeverék robbanásszerűen reagál.",
      },

      {
        t: "h",
        text: "Elektronos és sztérikus hatás: miért 12-szer lassabb az etil-bromid?",
        ref: "MolVil_21 · 5. dia",
      },
      {
        t: "p",
        text: "Az előadás 5. diája egy klasszikus kísérleti esettanulmányon keresztül mutatja be, hogyan befolyásolja a szubsztrát szerkezete a reakciósebességet. Hasonlítsuk össze a brómmetán és a brómetán reakcióját hidroxidionnal: `H₃C–Br + HO⁻ → H₃C–OH + Br⁻` szemben a `CH₃–CH₂–Br + HO⁻ → CH₃–CH₂–OH + Br⁻` reakcióval. A kísérleti megfigyelés szerint a második reakció **12-szer lassabban** megy végbe, mint az első. Ennek egyszerre két egymást erősítő molekuláris oka van:",
      },
      {
        t: "ul",
        items: [
          "**Elektronos hatás (+I effektus):** Az etilcsoportban a szomszédos metilcsoport (`Me–`) elektronküldő hatása miatt a reakciócentrumot képező metilén-szénatom (`–CH₂–Br`) pozitív polarizáltsága csökken (`δ+`) a brómmetán erősebben pozitív szénatomjához (`δ++`) képest. Az elektrosztatikus potenciáltérképen (ahol a kék a `δ+`, a zöld-sárga a semleges, a piros a `δ−` tartomány) jól látszik, hogy a `H₃C–Br` szénoldala sokkal intenzívebben kék (pozitívabb), így jobban vonzza a negatív `HO⁻` iont.",
          "**Sztérikus (térbeli) hatás:** Az etilcsoport (`CH₃–CH₂–`) térigénye jelentősen nagyobb, mint a metilcsoporté (`H₃C–`). Mivel a hidroxidionnak a brómatommal ellentétes oldalról kell megközelítenie a szénatomot, a hidrogén helyére lépő metilcsoport fizikailag árnyékolja a támadási útvonalat, növelve az átmeneti állapot energiáját.",
        ],
      },

      {
        t: "h",
        text: "Statikus induktív effektus, dipólusmomentum és előjel-konvenció",
        ref: "MolVil_21 · 6–7. dia",
      },
      {
        t: "p",
        text: "Az **induktív effektus (I)** két különböző elektronegativitású atom közötti σ-kötés kötő elektronpárjának tartós eltolódását jelenti. A **statikus induktív effektus** magából a molekula belső szerkezetéből (a konstitúcióból) fakad, külső hatás nélkül is fennáll. Kvantitatív mértéke a **dipólusmomentum (dipólusnyomaték)**, `μ = e · l`, amelynek egysége a Debye (`D`). Ha `1 Å` (`10⁻¹⁰ m`) távolságban helyezkedik el egy elemi negatív és egy elemi pozitív töltés, akkor a dipólusmomentum pontosan `μ = 4,8 D`. A molekulák polaritása makroszkóposan a **dielektromos állandó (ε)** segítségével is jellemezhető.",
      },
      {
        t: "table",
        caption: "Dipólusmomentum (μ) és dielektromos állandó (ε) értékek az előadásból (MolVil_21 · 6. dia)",
        head: ["Anyag / rendszer", "Mért mennyiség", "Érték", "Kémiai jelentése"],
        rows: [
          ["1 e⁺ és 1 e⁻, l = 1 Å", "Dipólusmomentum (μ)", "4,8 D", "Elméleti referenciaérték (teljes töltésszétválás)"],
          ["Gázfázisú víz (H₂O)", "Dipólusmomentum (μ)", "1,86 D", "Erősen poláris, hajlított molekula (O: δ−, H: δ+)"],
          ["Etén (`H₂C=CH₂`)", "Dipólusmomentum (μ)", "0 D", "Teljesen szimmetrikus, nincs eredő dipólusa"],
          ["Propén (`H₃C–HC=CH₂`)", "Dipólusmomentum (μ)", "0,4 D", "A metilcsoport (+I) elektront tol az sp² szén felé (`δ+ H₃C → HC(δ−)=CH₂`)"],
          ["Paraffin (alkánok)", "Dielektromos állandó (ε)", "1,9–2,2", "Apoláris közeg, gyenge ionstabilizáló képesség"],
          ["Etanol (EtOH)", "Dielektromos állandó (ε)", "24", "Közepesen poláris protikus oldószer"],
          ["Víz (H₂O)", "Dielektromos állandó (ε)", "81", "Nagyon erősen poláris protikus oldószer (kiváló ionszolvatáció)"],
        ],
      },
      {
        t: "p",
        text: "Az induktív effektus **előjelét** a `C–H` kötéshez viszonyítva definiáljuk (7. dia). Ha a szénhez kapcsolódó `X` atom vagy csoport elektronegativitása nagyobb a szénénél (`EN_X > EN_C`, például halogének `–F, –Cl, –Br, –I`, `–OH`, `–OR`, `–NO₂`), akkor az elektronpár `X` felé tolódik (`C(δ+)–X(δ−)`): ez a **negatív induktív effektus (−I)**, az `X` csoport **elektronvonzó**. Ha viszont a kapcsolódó `Y` atom vagy csoport kisebb elektronegativitású vagy elektronküldő jellegű (`EN_Y < EN_C`, például fémek, alkilcsoportok `–CH₃, –C₂H₅, –C(CH₃)₃` egy `sp²` vagy `δ+` szénhez képest), akkor `C(δ−)–Y(δ+)` polarizáció alakul ki: ez a **pozitív induktív effektus (+I)**, az `Y` csoport **elektronküldő**.",
      },

      {
        t: "h",
        text: "Dinamikus induktív effektus és kötéspolarizálhatóság",
        ref: "MolVil_21 · 8. dia",
      },
      {
        t: "p",
        text: "Amikor egy reagens (ion vagy dipólus) megközelít egy szerves molekulát, annak **külső erőtere** tovább torzítja a kovalens σ-kötés elektronfelhőjét. Ezt a reakció pillanatában fellépő, ideiglenes polarizálódást nevezzük **dinamikus induktív effektusnak**. A különböző σ-kötések érzékenysége (polarizálhatósága) külső erőtérrel szemben határozott sorrendet követ:",
      },
      {
        t: "mono",
        lines: [
          "Perióduson belüli sorrend (balról jobbra csökken a polarizálhatóság):",
          "  C–C  >  C–N  >  C–O  >  C–F",
          "",
          "Halogéncsoport menti sorrend (fentről lefelé nő az atomméret és a polarizálhatóság):",
          "  C–I  >  C–Br  >  C–Cl  >  C–F",
          "",
          "Összefüggés a statikus és dinamikus hatás között:",
          "  • Nagy statikus I-effektus (pl. C–F)  →  kicsi a dinamikus I-effektus (kötés merev)",
          "  • Kis statikus I-effektus  (pl. C–I)  →  nagy a dinamikus I-effektus (kötés érzékeny)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért a C–I a legpolarizálhatóbb és miért a C–F a legmerevebb kötés? A fluor kis atomsugarú és extrém elektronegatív, ezért a kötő elektronpárt már alapállapotban szorosan magához húzza (nagy statikus −I), így egy közeledő ion alig tudja tovább mozdítani. A jód viszont nagy atomsugarú, külső elektronjai távol vannak az atommagtól és lazán kötöttek, ezért külső elektromos térben könnyedén eltorzulnak — ráadásul a C–I kötés a leggyengébb is, így az `I⁻` kiváló távozó csoport.",
      },

      {
        t: "h",
        text: "Előretekintés: miért más a C=C és a C=O kettős kötés reakcióiránya?",
        ref: "MolVil_21 · 3. & 31. dia",
      },
      {
        t: "p",
        text: "A reagenstípusok és az induktív polarizáció ismeretében azonnal megjósolható a szerves kémia egyik legfontosabb kettőssége. Az **alkének `C=C` kötésében** két azonos elektronegativitású szénatom osztozik a lazán kötött, a molekulasík felett és alatt elhelyezkedő π-elektronfelhőn. Emiatt az alkén elektronban gazdag (**nukleofil**), tehát **elektrofilekkel** reagál (**elektrofil addíció, A_E**). Ezzel szemben a **karbonilcsoport (`C=O`)** oxigénje nagy elektronegativitásával (`−I` és `−M` hatással) erősen magához vonzza mind a σ-, mind a π-elektronokat (`δ+C=Oδ−`). Így a síkalkatú karbonil-szénatom kifejezetten elektronhiányos (**elektrofil központ**), ezért **nukleofilek** támadják meg (**nukleofil addíció, A_N**).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori ZH-tévesztés: sokan minden kettős kötésre automatikusan 'elektrofil addíciót' írnak, vagy összekeverik a Lewis-sav/bázis megfeleltetést. Jegyezd meg biztosan: (1) Nukleofil = elektronpár-donor = Lewis-bázis; Elektrofil = elektronpár-akceptor = Lewis-sav. (2) `C=C` elektrongazdag → elektrofil addíció (`A_E`); `C=O` szénje `δ+` → nukleofil addíció (`A_N`).",
      },

      {
        t: "h",
        text: "Mintafeladatok a reagensjelleg és az elektronhatások elemzésére",
        ref: "MolVil_21 · 2–8. dia",
      },
      {
        t: "example",
        title: "Reakciótípus és támadó reagens azonosítása négy különböző átalakulásban",
        steps: [
          "1. `H₃C–Br + EtS⁻ → H₃C–SEt + Br⁻`: a Br atomot az EtS csoport helyettesíti a telítettség változása nélkül → **szubsztitúció**. Az `EtS⁻` negatív töltésű elektronpár-donor (Lewis-bázis) = **nukleofil**, a `H₃C–Br` `δ+` szénatomja az elektrofil központ → **nukleofil szubsztitúció (S_N)**.",
          "2. `CH₂=CH₂ + HBr → CH₃–CH₂Br`: a π-kötés felhasad és két új σ-kötés képződik → **addíció**. Az alkén π-felhője elektronban gazdag, a `HBr` `δ+` hidrogénje elektronhiányos **elektrofil** → **elektrofil addíció (A_E)**.",
          "3. `CH₃–CH=O + EtOH → CH₃–CH(OH)(OEt)`: a `C=O` π-kötés felnyílik → **addíció**. A karbonil szénatom `δ+`, az etanol oxigénje nemkötő elektronpárjával **nukleofilként** támad → **nukleofil addíció (A_N)** (félacetál-képződés).",
          "4. `CH₄ + Cl₂ --(UV)--> CH₃Cl + HCl`: egy H atom cserélődik Cl atomra → **szubsztitúció**, de mivel a `CH₄` apoláris, csak UV-fény hatására keletkező `Cl•` **gyökkel** indul meg → **gyökös szubsztitúció (S_R)**.",
        ],
        answer: "(1) S_N (Nu: EtS⁻), (2) A_E (E: H⁺/HBr), (3) A_N (Nu: EtOH), (4) S_R (gyök: Cl•).",
      },
      {
        t: "example",
        title: "Miért reagál gyorsabban a jódmetán (CH₃I) mint a fluormetán (CH₃F) nukleofilekkel?",
        steps: [
          "1. Statikus I-effektus szempontjából a `C–F` kötés jóval polárisabb (`EN_F = 4,0`), így a szénatom alapállapotban pozitívabb, mint a `CH₃I`-ben.",
          "2. A reakciósebességet azonban a kötés hasíthatósága és a **dinamikus induktív effektus** (polarizálhatóság) dönti el: a `C–I > C–Br > C–Cl > C–F` sorrend alapján a `C–I` kötés sokkal könnyebben polarizálódik a közeledő nukleofil erőterében.",
          "3. Ezen felül a `C–I` kötés lényegesen gyengébb a `C–F` kötésnél, és a nagy méretű `I⁻` anion stabilan viseli a negatív töltést (kiváló távozó csoport), míg a `F⁻` rendkívül rossz távozó csoport.",
        ],
        answer: "A CH₃I a nagy dinamikus polarizálhatóság és a gyenge C–I kötés (jó I⁻ távozó csoport) miatt nagyságrendekkel gyorsabban reagál, mint a CH₃F.",
      },
    ],
  },

  "reak-sn": {
    blocks: [
      {
        t: "h",
        text: "Az S_N2 reakció kinetikája és a reakciósebesség definíciója",
        ref: "MolVil_21 · 9. dia",
      },
      {
        t: "p",
        text: "A telített (`sp³`) szénatomon végbemenő nukleofil szubsztitúció alapvető vizsgálati kérdése: **egyformán befolyásolja-e a reagens (`HO⁻`) és a szubsztrát (`CH₃Br`) koncentrációja a reakció sebességét?** A módszer a résztvevő molekulák koncentrációinak időbeli követése a `HO⁻ + CH₃–Br → HO–CH₃ + Br⁻` reakcióban. A kísérleti tapasztalat egyértelmű: **igen**, mindkét partner moláris koncentrációja első hatványon szerepel a sebességi egyenletben.",
      },
      {
        t: "mono",
        lines: [
          "A reakciósebesség általános definíciója (A + B → X + Y esetén):",
          "  v = −d[A]/dt = −d[B]/dt = +d[X]/dt",
          "  (Azért szerepel '−' előjel A és B előtt, mert koncentrációjuk csökken az időben,",
          "   a reakciósebesség viszont definíciószerűen pozitív szám.)",
          "",
          "Az S_N2 reakció másodrendű (bimolekuláris) sebességi egyenlete:",
          "  d[CH₃OH]/dt = k · [CH₃Br] · [OH⁻]",
          "  • S = szubsztitúció   • N = nukleofil   • 2 = bimolekuláris (2 molekula a lassú lépésben)",
        ],
      },

      {
        t: "h",
        text: "Az S_N2 mechanizmus, pentakoordinált átmeneti állapot és Walden-inverzió",
        ref: "MolVil_21 · 10. dia",
      },
      {
        t: "p",
        text: "Mivel a sebességi egyenletben mindkét reaktáns megjelenik, a két részecskének **egyetlen közös, összehangolt (koncertált) elemi lépésben** kell ütköznie (Solomons 237). A hidroxidion egyik nemkötő elektronpárját a pozitívan polarizált (`δ+`) szénatom felé irányítja, pontosan a távozó `Cl⁻` vagy `Br⁻` atommal **ellentétes oldalról (180°-os hátoldali támadás)**, amit az elektrosztatika megfelelő orientációja is kikényszerít (elkerüli a `δ−` halogén elektronfelhőjének taszítását).",
      },
      {
        t: "ol",
        items: [
          "**Közelítés:** A nukleofil (`HO⁻`) hátulról megközelíti a `C(δ+)–Cl(δ−)` kötés tengelyét; a `C–Cl` kötés közben megnyúlik.",
          "**Pentakoordinált átmeneti állapot (`[HO(δ−)···C···Cl(δ−)]`):** Az energia-maximumban az `O–C` kötés részlegesen már kialakult, míg a `C–Cl` kötés részlegesen elhasadt. A szénatomhoz kapcsolódó másik három szubsztituens egy síkba fordul (trigonális bipiramis jellegű elrendezés), tehát a szén konfigurációja az **inverzió felé tart**.",
          "**Termékképződés (inverzió):** Az `O–C` kötés teljesen kialakul, a `C–Cl` kötés megszűnik (`Cl⁻` távozik), a három másik csoport pedig esernyőként átbillen a túloldalra. Ha a kiindulási szénatom **királis és optikailag tiszta**, a tisztán S_N2 reakció **100% konfiguráció-inverzióhoz** (Walden-inverzió) vezet — az eredeti és a termék elrendezése nem azonos (tükörképi viszonyú).",
        ],
      },

      {
        t: "h",
        text: "Az S_N2 reakció termodinamikája és egyensúlyi számítása",
        ref: "MolVil_21 · 11. dia",
      },
      {
        t: "p",
        text: "Az előadás 11. diája a `HO⁻ + CH₃–Br ⇌ HO–CH₃ + Br⁻` reakció szabadentalpia-diagramját (Solomons 237) és termodinamikai teljességét vezeti le. A szabadentalpia (`ΔG`) a reakciókoordináta függvényében **egyetlen energiapúpot** mutat (nincs köztitermék-völgy!): a kiindulási állapottól a púp tetejéig (átmeneti állapot) mérhető az **aktiválási szabadentalpia (`ΔG‡`)**, a kiindulási anyagok és a termékek közötti szintkülönbség pedig a reakció **szabadentalpia-változása (`ΔG° = −100 kJ/mol`)**.",
      },
      {
        t: "callout",
        kind: "formula",
        text: "Termodinamikai teljesség számítása `T = 333 K` hőmérsékleten (MolVil_21 · 11. dia): `ΔG° = −2,303 · R · T · log K_eq`, ahonnan `log K_eq = −ΔG° / (2,303 · R · T) = −(−100 kJ/mol) / (2,303 × 0,00831 kJ/(mol·K) × 333 K) = 15,7`. Ebből `K_eq = 10¹⁵·⁷`, ami azt jelenti, hogy a reakció gyakorlatilag **teljesen végbemegy**.",
      },

      {
        t: "h",
        text: "Szubsztrát-rendűség és mechanizmusváltás: S_N2-ből S_N1-be",
        ref: "MolVil_21 · 12–13. dia",
      },
      {
        t: "p",
        text: "Mi történik, ha a brómmetán hidrogénjeit fokozatosan metilcsoportokra cseréljük? Az etil-bromidnál (`CH₃–CH₂–Br + OH⁻ → C₂H₅–OH + Br⁻`) a sebesség jelentősen lelassul, de a kísérlet igazolja, hogy a sebességi egyenlet továbbra is másodrendű (`d[C₂H₅OH]/dt = k[C₂H₅Br][OH⁻]`), csak kisebb a `k` állandó — tehát még S_N2. Izopropil-bromidnál (`Me₂CH–Br`) a hátoldali út még jobban bezárul, a relatív sebesség tovább zuhan. Amikor azonban mindhárom hidrogént metilre cseréljük (**terc-butil-bromid**, `Me₃C–Br`), a sebesség váratlanul **47,2-szeresére ugrik**!",
      },
      {
        t: "table",
        caption: "Alkil-bromidok relatív nukleofil szubsztitúciós sebessége (MolVil_21 · 12–13. dia)",
        head: ["Szubsztrát", "Rendűség", "Relatív sebesség (k_relatív)", "Domináns mechanizmus", "Sebességi egyenlet"],
        rows: [
          ["`H₃C–Br` (brómmetán)", "Metil", "1", "S_N2", "`v = k[CH₃Br][OH⁻]`"],
          ["`MeCH₂–Br` (brómetán)", "Primer (1°)", "0,079", "S_N2", "`v = k[C₂H₅Br][OH⁻]`"],
          ["`Me₂CH–Br` (2-brómpropán)", "Szekunder (2°)", "0,014", "S_N2 (lassú) / S_N1 határeset", "kevert / feltételfüggő"],
          ["`Me₃C–Br` (terc-butil-bromid)", "Tercier (3°)", "47,2 !", "S_N1", "`v = k[C₄H₉Br]`"],
        ],
      },
      {
        t: "p",
        text: "A terc-butil-bromidnál mért ugrás azért lehetetlen S_N2-vel, mert három metilcsoport teljesen blokkolja a hátoldali támadást. A koncentrációfüggés vizsgálata megoldja a rejtélyt: a sebesség **csak a szubsztrát (`C₄H₉Br`) koncentrációjától függ**, a reagens (`OH⁻`) koncentrációjától egyáltalán nem (`d[C₄H₉OH]/dt = k[C₄H₉Br]`). Ez az elsőrendű, monomolekuláris **S_N1** (szubsztitúció nukleofil monomolekuláris) mechanizmus.",
      },

      {
        t: "h",
        text: "Az S_N1 mechanizmus két lépése, a karbokation stabilitása és a racemizáció",
        ref: "MolVil_21 · 14–15. dia & 11gy · 5–7. dia",
      },
      {
        t: "p",
        text: "Az S_N1 mechanizmus (Solomons 245) két különálló elemi lépésben zajlik, egy valódi, kimutatható köztiterméken (**karbokation intermedier**) keresztül:",
      },
      {
        t: "ol",
        items: [
          "**1. lépés (lassú, sebességmeghatározó — heterolitikus ionizáció):** A poláris protikus oldószer segítségével a halogénatom (`Cl⁻` vagy `Br⁻`) a kötő elektronpárral együtt eltávolodik a központi szénatomtól. Kialakul a síkháromszögű (`sp²`), üres `p_z` pályával rendelkező **karbokation** (átmeneti termék). Mivel a nukleofil ebben a lépésben nem vesz részt, a reakció elsőrendű (`v = k[RX]`).",
          "**2. lépés (gyors — nukleofil támadás):** A nukleofil (pl. `HO⁻`, `H₂O` vagy `CH₃OH`) nemkötő elektronpárjával megtámadja a síkalkatú karbokationt. Mivel a sík két oldala (fentről és lentről) akirális szempontból ekvivalens, a támadás mindkét irányból 50–50% valószínűséggel történik. Királis kiindulási anyagból ezért **racemát** (enantiomerek 1:1 elegye) képződik — ahogy a `11gy · 5. dia` az `(S)-3-bróm-3-metilhexán + H₂O` szolvolízisénél mutatja (50% R + 50% S alkohol, ahol a feleslegben lévő víz deprotonálja a köztes alkil-oxóniumiont).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Hogyan képes a `t-Bu–Br` heterolitikusan bomlani, és mi stabilizálja a tercier karbokationt (MolVil_21 · 15. dia)? Három tényező működik együtt: (1) a megnyúló `C–Br` kötéshossz fokozatosan növeli a részleges töltéseket (`δ++ → δ+++`), amit a poláris oldószer szolvatál; (2) a három metilcsoport **elektronküldő (+I) effektusa** (és hiperkonjugációja) enyhíti a központi szén pozitív töltését; (3) a kiindulási tetraéderes (`109°`) `t-Bu–Br`-ban a nagy térigényű Br és a három Me csoport zsúfolt, míg a síkalkatú (`120°`) karbokationban a metilcsoportok sokkal jobban elférnek (**sztérikus feszüléscsökkenés**).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Figyelj a gyűrűs szubsztrátokra (`11gy · 6–7. dia`)! Ha a karbokation egy gyűrűben már eleve tartalmaz egy másik szubsztituenst — például `4-terc-butil-1-bróm-1-metilciklohexán` metanolízisénél (`CH₃OH`) —, akkor a síkalkatú karbokation két oldaláról történő támadás **két diasztereomert** (cisz- és transz-metil-étert, axiális ill. ekvatoriális `–OCH₃` csoporttal) eredményez, nem enantiomerpárt!",
      },

      {
        t: "h",
        text: "Elektrofil szubsztitúció telítetlen (aromás) szénatomon: S_E2 nitrálás",
        ref: "MolVil_21 · 16–19. dia",
      },
      {
        t: "p",
        text: "A nukleofil szubsztitúció a telített `sp³` szénatomok reakciója. Ezzel szemben a telítetlen, elektronban gazdag **aromás gyűrűkön** (pl. benzol) **elektrofil szubsztitúció (S_E)** megy végbe, mert a delokalizált π-rendszer vonzza az elektrofileket, és az addíció helyett egy proton leadásával megőrzi az aromás stabilitást. A benzol nitrálása (`C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O`) kiválóan illusztrálja a folyamatot (16. dia): sem önmagában a tömény `HNO₃` (nem megy számottevően), sem önmagában a tömény `H₂SO₄` (nincs termék) nem ad nitrobenzolt — a két sav együttes jelenléte szükséges a rendkívül erős elektrofil, a **nitrónium kation (`NO₂⁺`)** előállításához.",
      },
      {
        t: "mono",
        lines: [
          "A nitrónium kation (NO₂⁺) keletkezése (MolVil_21 · 16. dia):",
          "  pKa értékek: H₂SO₄ = −3  (erősebb sav!)   |   HNO₃ = −1,4  (itt bázisként protonálódik!)",
          "  1. O₂N–OH + H₂SO₄  ⇌  O₂N–OH₂⁺ + HSO₄⁻",
          "  2. O₂N–OH₂⁺  ⇌  NO₂⁺ + H₂O  (majd H₂O + H₂SO₄ → H₃O⁺ + HSO₄⁻)",
          "  Bruttó egyenlet:  HNO₃ + 2 H₂SO₄  ⇌  NO₂⁺ + H₃O⁺ + 2 HSO₄⁻",
          "  (Megjegyzés: a NO₂⁺ elektrofil előre elkészített NO₂⁺BF₄⁻ sóként is felhasználható.)",
          "",
          "Kinetika (17. dia):  d[Ar–NO₂]/dt = k · [NO₂⁺] · [Ar–H]  →  másodrendű, bimolekuláris (S_E2)",
        ],
      },
      {
        t: "p",
        text: "A mechanizmus (18–19. dia) kétlépéses: az **első, lassú lépésben** (`ΔG‡(1)` nagyobb!) az aromás gyűrű megtámadja az `E–A` (`NO₂⁺`) elektrofilt, átmenetileg megszűnik az aromás jelleg, és kialakul a rezonanciastabilizált **σ-komplex (arénium ion)**, amelyben a pozitív töltés az *orto*- és *para*-helyzetű szénatomokon oszlik meg (`1/3+` mindhárom pozícióban). A **második, gyors lépésben** (`ΔG‡(2)` kicsi!) a bázis eltávolítja a protont, és a gyűrű nagy energiakinyeréssel visszanyeri az aromás állapotot.",
      },

      {
        t: "h",
        text: "Szemináriumi mintafeladatok: S_N2/S_N1 kinetika, sebesség-összehasonlítás és sztereokémia",
        ref: "11gy · 2–17. dia",
      },
      {
        t: "example",
        title: "Wade 6-44 & 6-48: S_N2 reakciósebesség-összehasonlítás és kinetikai teszt (11gy · 8–10. dia)",
        steps: [
          "1. **6-44 (a):** `1-klórpentán` (primer) vs `2-klór-3-metilbután` / `2-klórbután` (szekunder) → a **primer** (`1-klórpentán`) reagál gyorsabban S_N2-vel, mert kisebb a sztérikus gátlása.",
          "2. **6-44 (b):** `1-klórbután` vs `1-jódbután` → az **1-jódbután** gyorsabb, mert a `C–I` kötés gyengébb és polarizálhatóbb (`I⁻` jobb távozó csoport, mint `Cl⁻`).",
          "3. **6-44 (e):** `klórciklohexán` (szekunder) vs `(klórmetil)ciklohexán` (primer) → a primer **`(klórmetil)ciklohexán`** gyorsabb S_N2-ben.",
          "4. **6-44 (f):** `1-bróm-2-metilpropán` (izobutil-bromid, 1 β-elágazás) vs `1-bróm-2,2-dimetilpropán` (neopentil-bromid, 2 β-elágazás) → az **1-bróm-2-metilpropán** nagyságrendekkel gyorsabb, mert a neopentil-csoport β-szénje teljesen eltorlaszolja a hátoldali utat.",
          "5. **6-48 kinetikai teszt** (`CH₃CH₂–Br + t-BuO⁻K⁺ → t-Bu–O–CH₂CH₃`, S_N2, `v = k[EtBr][t-BuO⁻]`): (a) ha `[EtBr]` duplázódik → a sebesség **2-szeresére** nő; (b) ha `[t-BuO⁻]` 3× és `[EtBr]` 2× → a sebesség `3 × 2 =` **6-szorosára** nő; (c) ha a hőmérséklet nő → `k` exponenciálisan nő, így a sebesség **nő**.",
        ],
        answer: "S_N2 gyorsaság: 1° > 2° >> neopentil/3°; jobb távozó csoport I⁻ > Br⁻ > Cl⁻; bimolekuláris duplázási teszt: 2×, 6×, nő.",
      },
      {
        t: "example",
        title: "Wade 6-55 & 6-56: Fischer-vetületű S_N2 inverzió és intramolekuláris S_N2 (11gy · 11–17. dia)",
        steps: [
          "1. **6-55 (a):** `(S)-2-brómbután` (Fischer-vetületben fent `CH₃`, lent `CH₂CH₃`, balra `H`, jobbra `Br`) + `NaCN` acetonban (poláris aprotikus oldószer → tiszta S_N2). A `CN⁻` hátulról támad, így a Fischer-vetületben a `CN` a **bal** oldalra, a `H` a **jobb** oldalra kerül → `(R)-2-metilbutánnitril` (teljes inverzió!).",
          "2. **6-55 (c):** `(R)-3-bróm-2,3-dimetilpentán` (tercier szubsztrát!) + `EtOH, hő` → tercier szubsztrát gyenge protikus oldószerben **S_N1**-gyel reagál → a síkalkatú karbokation miatt **racém** `(R)` és `(S)` etil-éter keletkezik (plusz E1 melléktermék).",
          "3. **6-56 (g):** `4-klórbután-1-ol` (`HO–CH₂–CH₂–CH₂–CH₂–Cl`) + `NaOH`: az `OH⁻` először deprotonálja az alkohol `–OH` csoportját `–O⁻` alkoxiddá, majd ez a belső nukleofil **intramolekuláris S_N2** támadással kiszorítja a `Cl⁻`-t, öttagú gyűrűs étert, **tetrahidrofuránt (THF)** képezve.",
          "4. **6-56 (h):** `transz-1-bróm-4-metilciklohexán` (ék `Br`, szaggatott `CH₃`) + `NaOH / CH₃OH` → S_N2 inverzióval a `HO` csoport szaggatott kötésre kerül → **`cisz-4-metilciklohexanol`** (és metoxid támadásával `cisz-1-metoxi-4-metilciklohexán`).",
        ],
        answer: "6-55(a): inverzió (S→R); 6-55(c): S_N1 racemát; 6-56(g): tetrahidrofurán (intramolekuláris S_N2); 6-56(h): transz → cisz inverzió.",
      },
    ],
  },

  "reak-add-elim": {
    blocks: [
      {
        t: "h",
        text: "Elektrofil addíció C=C kötésre: a brómaddíció sztereokémiai bizonyítéka",
        ref: "MolVil_21 · 20–23. dia",
      },
      {
        t: "p",
        text: "A szerves molekulákban a `C=C` kettős kötés klasszikus analitikai kimutatása a `Br₂`-os (brómos víz elszíntelenedése) vagy a `KMnO₄`-os próba (20. dia). Első ránézésre csábító lenne a brómaddíciót egyetlen egyszerű, egyidejű lépéssel (`H₂C=CH₂ + Br–Br → Br–CH₂–CH₂–Br`) leírni, de a sztereokémiai kísérlet egyértelműen cáfolja ezt!",
      },
      {
        t: "p",
        text: "Tekintsük a `transz-but-2-én` reakcióját brómmal (21–22. dia). Ha a `Br₂` egy lépésben a kettős kötés ugyanazon oldalára addícionálódna (**szin-addíció**), akkor a két metilcsoport továbbra is átellenes oldalon maradna, és a várt termék a `(2S,3S)-` illetve `(2R,3R)-2,3-dibrómbután` racém elegye lenne. A kísérleti tapasztalat azonban az, hogy **egyáltalán nem ezek, hanem kizárólag a `(2R,3S)-2,3-dibrómbután` (mezo-vegyület)** keletkezik! Ha a kapott termékben a két brómatomot fedőállásba forgatjuk, a két metilcsoport a molekula **ugyanazon térfelére** kerül — ez pedig csak **anti-addícióval** (a két Br átellenes oldalról történő belépésével) jöhet létre.",
      },
      {
        t: "ol",
        items: [
          "**1. Polarizáció:** A `Br₂` molekula külső (N-) héján összesen 14 közös elektron van, ezért elektronhiányos elektrofilnek tekinthető. Az alkén elektronban gazdag π-felhője koordinálódik hozzá és polarizálja a `Br–Br` kötést (`Br(δ+)–Br(δ−)`).",
          "**2. Ciklikus brómóniumion-intermedier:** A `Br₂` heterolitikusan hasad (`Br⁻` távozik), és a keletkező brómkation a π-rendszerrel háromtagú **ciklikus brómóniumion** köztiterméket képez, amely a molekulasík egyik oldalát teljesen lezárja.",
          "**3. Anti-felnyitás:** A felszabadult `Br⁻` nukleofil kizárólag a lezárt gyűrűvel ellentétes oldalról (180°-ban, hátulról) tudja megtámadni valamelyik szénatomot, felnyitva a háromtagú gyűrűt → szigorúan sztereospecifikus **anti-addíció**.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Az előadás 23. diája külön kiemeli: **„Ez a mechanizmus csak a brómra igaz, más halogénre nem!”** (Klórnál és különösen fluornál a nyílt karbokation-jelleg vagy gyökös út is jelentős.) Továbbá ne feledd: ha nyílt, szabad karbokation képződne `Br₂`-vel, akkor mindhárom sztereoizomer (`2R,3R`, `2S,3S` és `2R,3S` mezo) megjelennének — pontosan a tiszta `2R,3S` mezo-termék bizonyítja a ciklikus brómóniumion létét!",
      },

      {
        t: "h",
        text: "HX addíció alkénekre: mechanizmus, Markovnyikov-szabály és sztereokémia",
        ref: "MolVil_21 · 24–30. dia",
      },
      {
        t: "p",
        text: "Hidrogén-halogenidek (`H–X`, ahol `X = F, Cl, Br, I`) addíciójakor a reakciósebességet a reagens **savierőssége** határozza meg: **`HI > HBr > HCl > HF`** (24. dia). Ebből következik, hogy a **protonálási lépés** a sebességmeghatározó (lassú) lépés (`ΔG‡(1) > ΔG‡(2)`, 25. dia). Mivel a hidrogénatomnak nincs nemkötő elektronpárja, nem tud háromtagú gyűrűs kationt képezni — így a köztitermék itt **nyílt, síkalkatú (`sp²`) karbokation**.",
      },
      {
        t: "p",
        text: "Aszimmetrikus alkén — például **propén (`Me–CH=CH₂`) + HBr** — esetén (26–27. dia) két konstitúciós izomer képződhetne: `1-brómpropán` (primer karbokationon át) vagy `2-brómpropán` (szekunder karbokationon át). Kísérletileg **csak a 2-brómpropán** keletkezik. Az ok a Solomons 328 szabadentalpia-diagramon látszik: a karbokationok stabilitása a rendűséggel nő (**tercier 3° > szekunder 2° > primer 1°**). Mivel az első átmeneti állapot karbokation-szerű (Hammond-elv), a szekunder karbokationhoz vezető átmeneti állapot aktiválási energiája (`ΔG‡(1)`) jóval alacsonyabb, így ez az út nagyságrendekkel gyorsabb.",
      },
      {
        t: "callout",
        kind: "slide",
        text: "**Markovnyikov-szabály (28. dia):** (1) *Hagyományos megfogalmazás:* HX alkénre történő addíciójakor a hidrogénatom arra a szénatomra addícionál, amelyik már eleve több hidrogént hordoz. (2) *Általános, mechanisztikus megfogalmazás:* egy nem szimmetrikus reagens ionos addíciójakor a reagens **elektrofil része** úgy kapcsolódik a kettős kötéshez, hogy a keletkező **karbokation intermedier minél alacsonyabb energiájú** legyen. Példa: `2-metilpropén + I(δ+)–Cl(δ−) → 2-klór-1-jód-2-metilpropán` (az elektrofil `I⁺` lép a `=CH₂` végére, így tercier karbokation keletkezik!). Ha potenciálisan két vagy több konstitúciós izomer adódhatna, de csak egy (vagy túlnyomóan egy) keletkezik, a reakció **regioszelektív**.",
      },
      {
        t: "h",
        text: "A HX addíció sztereokémiája és a savkatalizált vízaddíció",
        ref: "MolVil_21 · 29–30. dia",
      },
      {
        t: "p",
        text: "Milyen a HX addíció **sztereokémiája** (29. dia)? A `but-1-én + HX` reakcióban képződő szekunder karbokation (`C₂H₅–CH⁺–CH₃`) **akirális, trigonális planáris** szerkezetű. A halogenidion (`X⁻`) a sík mindkét oldaláról egyenlő eséllyel támad, így `(S)-2-halobután` és `(R)-2-halobután` 1:1 elegyét (**racemátot**) kapjuk — a HX addíció tehát **regioszelektív, de nem sztereoszelektív**! Hasonló mechanizmussal történik a **savkatalizált vízaddíció** is (30. dia): `Me₂C=CH₂ + H₂O / H₂SO₄ → Me₃C–OH`, amelyhez olyan sav kell, amelynek anionja (`HSO₄⁻`) gyenge nukleofil, így a víz eredményesebben támadja meg a tercier karbokationt.",
      },

      {
        t: "h",
        text: "Nukleofil addíció C=O kettős kötésre: félacetálok és a D-glükóz gyűrűzáródása",
        ref: "MolVil_21 · 31. dia",
      },
      {
        t: "p",
        text: "A karbonilcsoport (`C(δ+)=O(δ−)`) elektronhiányos szénatomját nukleofilek támadják meg (31. dia). Alkohollal (`EtOH`, `pK_b = 16,4`; összevetve `MeOH: 16,0`, `H₂O: 15,7`) reagálva a nukleofil oxigén megtámadja a karbonil szenet, majd protonátrendeződéssel **félacetál** (`R₂C(OH)(OEt)`) alakul ki. Ennek biokémiailag döntő esete az **intramolekuláris félacetál-képződés**: a nyílt láncú **D-glükóz** C5 szénatomja körüli 120°-os elforgatással preformálja a gyűrűs alakot, majd a C5 hidroxilcsoport oxigénje nukleofilként megtámadja a C1 aldehidcsoportot, létrehozva a hattagú piranóz gyűrűt (**β-D-glükóz**, illetve α-anomer). Ugyanígy alakulnak ki az aldózok és ketózok piranóz és furanóz gyűrűi.",
      },

      {
        t: "h",
        text: "β-Elimináció: E2 (bimolekuláris) és E1 (monomolekuláris) mechanizmusok",
        ref: "MolVil_21 · 32–38. dia",
      },
      {
        t: "p",
        text: "A `C=C` kettős kötés kialakulását eredményező **1,2- vagy α,β- (röviden β-) elimináció** során egy bázis eltávolít egy protont a távozó csoport (`Y`, pl. `Br`) szomszédos (vicinális, β) szénatomjáról, miközben az α-szénről kilép az `Y⁻` ion (32. dia). A kulcskérdés (33–34. dia): **honnan tudja a `HO⁻` ion, hogy mikor lépjen fel nukleofilként (S_N2) és mikor bázisként (E2)?** A válasz: **nem tudja!** A `HO⁻` az etil-bromidot „kerülgeti, mint macska a forró kását”, a végeredményt a szubsztrát szerkezete és a kinetikai paraméterek döntik el: `EtCl + OH⁻` főleg `EtOH`-t (**99% S_N2**) és csak **1% etént (E2)** ad, míg a sztérikusan jobban akadályozott `iPrCl + OH⁻` már csak **20% iPr-OH-t (S_N2)** és **80% propént (E2)** eredményez!",
      },
      {
        t: "table",
        caption: "Az E2 és E1 eliminációs mechanizmusok összehasonlítása (MolVil_21 · 35–38. dia)",
        head: ["Szempont", "E2 mechanizmus (35–36. dia)", "E1 mechanizmus (37–38. dia)"],
        rows: [
          ["Lépések száma", "1 összehangolt (szinkronizált) lépés", "2 lépés (karbokation köztiterméken át)"],
          ["Sebességi egyenlet", "`d[CH₂=CH₂]/dt = k[C₂H₅Br][OH⁻]` (másodrendű)", "`d[CH₂=CMe₂]/dt = k[CH₃–CMe₂Br]` (elsőrendű)"],
          ["Bázis szerepe", "Részt vesz a sebességmeghatározó lépésben (erős bázis kell)", "Nem szerepel a lassú lépésben (már víz/oldószer is elég: „csináld magad” szolvolízis)"],
          ["Sztérikus gátlás", "Nincs (a bázis külső β-protont szakít le, nem a szénatomot támadja!)", "Tercier szubsztrátot segíti (karbokation stabilitás + 109°→120°)"],
          ["Versengő reakció", "S_N2 (primer/szekunder szubsztrátnál)", "S_N1 (ugyanabból a karbokationból; vegyes termék!)"],
        ],
      },
      {
        t: "p",
        text: "Az **E2 mechanizmusban** (36. dia) a hidroxidion nemkötő elektronpárja megkezdi a `β-C` egyik hidrogénjének leszakítását (`HO(δ−)···H`), közben a szakadó `H–C` kötés felszabaduló elektronpárja elkezdi kialakítani a `C=C` π-kötést, aminek hatására a távozó csoport (`Y(δ−)`) elindul. Az **E1 mechanizmusban** (37–38. dia) a `2-bróm-2-metilpropán` (`t-BuBr`) vízben már erős bázis nélkül is eliminálódik: az 1. lassú lépésben lehasad a `Br⁻` (karbokation képződése), a 2. gyors lépésben pedig egy környezeti vízmolekula leszakít egy β-protont (`H₃O⁺` képződik), és kialakul a `2-metilprop-1-én`. Mivel a víz sem „tudja”, hogy mikor nukleofil (S_N1) és mikor bázis (E1), E1-nél szinte mindig vegyes szubsztitúciós–eliminációs termékelegy keletkezik.",
      },

      {
        t: "h",
        text: "Zajcev-szabály és az S_N vs. E versengés döntési mátrixa",
        ref: "11gy · 18–23. dia",
      },
      {
        t: "p",
        text: "Ha egy alkil-halogenid több különböző β-szénatomon hordoz hidrogént, az elimináció **regioszelektív**: a **Zajcev-szabály** értelmében kis/közepes méretű bázis esetén a **többet szubsztituált, termodinamikailag stabilabb alkén** lesz a főtermék. Az E2 sebességet gyorsítja (Wade 6-45, `11gy · 18–19. dia`): (1) magasabb rendű szubsztrát (`3° > 2° > 1°`, mert stabilabb, többet szubsztituált alkén-szerű az átmeneti állapot), (2) jobb távozó csoport (`I > Br > Cl`), és (3) konjugált kettős kötés kialakulása (pl. benzil-bromid vagy allil-bromid → konjugált dién/sztirol!).",
      },
      {
        t: "example",
        title: "11gy · 20–22. dia: Zajcev-szabály és S_N1 / S_N2 / E1 / E2 döntési fa öt feladaton",
        steps: [
          "1. **Zajcev (20. dia):** `2-brómbután + EtONa / EtOH (55 °C)` → E2 elimináció; a főtermék a kétszeresen szubsztituált **`transz-but-2-én`** (melléktermék a `cisz-but-2-én` és kevés `but-1-én`). Ugyanígy `1-bróm-1-etilciklopentán`-szerű / `(1-brómetil)ciklopentán + EtONa/EtOH 55 °C` → a háromszorosan szubsztituált **etilidénciklopentán (B)** a főtermék, nem a monoszubsztituált vinilciklopentán (A).",
          "2. **21. dia (a):** `1-brómbután` (1°) + `CH₃O⁻ / CH₃OH (50 °C)` (kis, erős nukleofil és bázis) → **S_N2 főtermék** (`1-metoxibután`), mellette kis mennyiségű **E2 melléktermék** (`but-1-én`).",
          "3. **21. dia (b):** `1-brómbután` (1°) + `t-BuO⁻ / t-BuOH (50 °C)` (óriási térigényű erős bázis) → a hátoldali S_N2 út sztérikusan blokkolva van → **E2 főtermék** (`but-1-én`), elenyésző S_N2.",
          "4. **21. dia (c):** `(R)-2-brómbután` (2°) + `HS⁻ / CH₃OH (50 °C)` (erős, polarizálható nukleofil, de nagyon gyenge bázis!) → szinte kizárólag **S_N2** (`(S)-bután-2-tiol`, inverzióval!).",
          "5. **22. dia (d) vs (e):** `3-bróm-3-etilpentán` (3°) + `HO⁻ / CH₃OH (50 °C)` (erős bázis + melegítés) → kizárólag **E2** (`3-etilpent-2-én`). Ugyanez a tercier bromid csak gyenge `CH₃OH`-ban **25 °C**-on → **S_N1 főtermék** (`3-etil-3-metoxipentán`) + **E1 melléktermék** (`3-etilpent-2-én`).",
        ],
        answer: "1°+MeO⁻: S_N2 fő; 1°+t-BuO⁻: E2 fő; 2°+HS⁻: S_N2 kizárólagos; 3°+HO⁻/50°C: E2; 3°+MeOH/25°C: S_N1 fő + E1 mellék.",
      },
      {
        t: "example",
        title: "11gy · 23. dia: Sztirol előállítása két izomer bromidból (konjugáció hatása)",
        steps: [
          "1. Mind a **(2-brómetil)benzol** (`Ph–CH₂–CH₂–Br`, primer) mind az **(1-brómetil)benzol** (`Ph–CH(Br)–CH₃`, szekunder benzil-bromid) `KOH / EtOH, Δ` hatására E2 eliminációval **sztirolt** (`Ph–CH=CH₂`) ad.",
          "2. Bár az (1) szubsztrát primer, a `KOH/EtOH` erős bázis melegítéssel (Δ) mégis kiváló hozammal viszi E2 irányba, mert a kialakuló kettős kötés **konjugációba kerül a benzolgyűrűvel** (a sztirol erősen stabilizált), és az átmeneti állapot már hordozza ezt a konjugációs stabilizációt.",
          "3. A (2) szubsztrátnál (szekunder benzil-bromid) a β-hidrogének a metilcsoporton vannak, és szintén ugyanaz a konjugált sztirol a kizárólagos alkéntermék.",
        ],
        answer: "Mindkét izomer KOH/EtOH/Δ hatására E2 mechanizmussal konjugált sztirolt ad.",
      },
    ],
  },

  "reak-kontroll": {
    blocks: [
      {
        t: "h",
        text: "A kinetikai és termodinamikai kontroll alapelve: a konzervnyitó-analógia",
        ref: "MolVil_21 · 39. dia",
      },
      {
        t: "p",
        text: "Ha egy kiindulási anyag (vagy közös köztitermék) két különböző, versengő úton két eltérő termékhez (`D` és `E`) vezethet, akkor a termékeloszlást két egymással szemben álló elv szabályozhatja. Az előadás 39. diája ezt az **„olcsó és a drága konzervnyitó esetével”** (az `y`-tengelyen „Rossz érzések”, az `x`-tengelyen reakciókoordináta) teszi azonnal érthetővé:",
      },
      {
        t: "table",
        caption: "A 39. dia konzervnyitó-analógiájának lefordítása kémiai energiadiagramra",
        head: ["Állapot a diagramon", "Konzervnyitó analógia", "Kémiai megfelelője"],
        rows: [
          ["A", "Nincs konzervnyitó", "Kiindulási anyag (vagy közös köztitermék)"],
          ["B (alacsonyabb púp)", "Olcsó („Dollar Store”) konzervnyitó megvétele (kisebb kezdeti fájdalom)", "Alacsonyabb aktiválási energiájú (`Ea`) átmeneti állapot → gyorsabb út"],
          ["C (magasabb púp)", "Prémium konzervnyitó megvétele (fájdalmasabb kiadás!)", "Magasabb aktiválási energiájú (`Ea`) átmeneti állapot → lassabb út"],
          ["D (sekélyebb völgy)", "Olcsó konzervnyitó birtoklása (gyakori bosszúság)", "**Kinetikus termék**: gyorsabban keletkezik, de kevésbé stabil (magasabb `G`)"],
          ["E (mélyebb völgy)", "Prémium konzervnyitó birtoklása (elégedettség)", "**Termodinamikai termék**: lassabban keletkezik, de stabilabb (alacsonyabb `G`)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A 39. dia két szigorú feltételt fogalmaz meg ahhoz, hogy a kinetikai és a termodinamikai kontroll elváljon egymástól: (1) a **stabilabb termékhez (`E`) vezető reakcióút aktiválási energiája magasabb legyen**, mint a kevésbé stabil termékhez (`D`) vezetőé (`Ea(E) > Ea(D)`); (2) a **termodinamikai kontroll** érvényesüléséhez a reakciónak **egyensúlyinak (reverzibilisnek)** kell lennie, vagyis a `D → E` átalakulásnak a kiindulási/köztes állapoton keresztüli visszaalakulással reálisan végbe kell tudnia menni.",
      },

      {
        t: "h",
        text: "Konjugált diének addíciója: buta-1,3-dién + HCl és az allil-karbokation",
        ref: "MolVil_21 · 40–41. dia",
      },
      {
        t: "p",
        text: "A szerves kémia legfontosabb mintapéldája a **buta-1,3-dién (`H₂C=CH–CH=CH₂`) + HCl** (vagy HBr) elektrofil addíciója. Az első lépésben a `H⁺` az egyik terminális szénatomra (`C1`) addícionál (mert a belső `C2` protonálása nem konjugált, instabil primer kationt adna!). Így létrejön egy **rezonanciastabilizált allil-karbokation** (`C` állapot a 40. dia energiadiagramján), amelyben a pozitív töltés delokalizálódik a `C2` és `C4` szénatomok között:",
      },
      {
        t: "mono",
        lines: [
          "1. lépés (protonálás C1-en → közös allil-karbokation, C):",
          "  H₂C⁴=CH³–CH²=CH¹₂  +  H⁺  →  [ H₂C⁴=CH³–CH²(+)–CH¹₃  ↔  (+)H₂C⁴–CH³=CH²–CH¹₃ ]",
          "                                 szekunder allil-forma       primer allil-forma",
          "                                 (nagyobb pozitív töltés!)   (kisebb pozitív töltés)",
          "",
          "2. lépés (Cl⁻ támadása két lehetséges helyen):",
          "  • Támadás C2-n → 3-klórbut-1-én  (1,2-addíciós termék: monoszubsztituált alkén)",
          "  • Támadás C4-n → 1-klórbut-2-én  (1,4-addíciós termék: diszubsztituált belső alkén)",
        ],
      },

      {
        t: "h",
        text: "Az energiadiagram részletes elemzése: miért gyorsabb az 1,2 és miért stabilabb az 1,4?",
        ref: "MolVil_21 · 40–41. dia",
      },
      {
        t: "p",
        text: "A 40–41. dián látható energiadiagram (`A → B → C → két elágazó D → két E`) pontosan megmagyarázza, miért keresztezi egymást a két görbe. A közös allil-karbokation (`C`) két különböző átmeneti állapoton (`D`) át reagálhat a `Cl⁻` ionnal:",
      },
      {
        t: "ul",
        items: [
          "**Miért alacsonyabb az 1,2-addíció aktiválási energiája?** Az `1,2-termék` felé vezető átmeneti állapotban a részleges pozitív töltés főként a **jobban szubsztituált (szekunder) C2 szénatomon** összpontosul (`szekunder karbokation-szerű TS`, alacsonyabb energia). Ezzel szemben az `1,4-termék` felé vezető átmeneti állapotban a pozitív töltés a **kevésbé szubsztituált (primer) C4 szénatomon** jelenik meg (`primer karbokation-szerű TS`, magasabb energia). Emellett ionpár/közelségi hatás is segíti a `Cl⁻` gyors támadását a protonálás helye melletti `C2`-n.",
          "**Miért stabilabb (alacsonyabb energiájú) az 1,4-addíciós termék?** A végső állapotok stabilitását az alkén kettős kötésének szubsztituáltsága dönti el (Zajcev-elvhez hasonlóan, hiperkonjugáció miatt): az `1,4-termék` (`CH₃–CH=CH–CH₂Cl`) **kétszeresen szubsztituált belső alkén**, míg az `1,2-termék` (`CH₃–CH(Cl)–CH=CH₂`) csak **egyszeresen szubsztituált terminális alkén**. Ezért az `1,4-termék` völgye mélyebb (`ΔG°` kedvezőbb).",
        ],
      },

      {
        t: "h",
        text: "Hőmérséklet, reakcióidő és reverzibilitás: hogyan irányítjuk a termékarányt?",
        ref: "MolVil_21 · 39–41. dia",
      },
      {
        t: "table",
        caption: "Kinetikai vs. termodinamikai kontroll összehasonlítása (buta-1,3-dién + HX)",
        head: ["Jellemző", "Kinetikai kontroll", "Termodinamikai kontroll"],
        rows: [
          ["Döntő tényező", "Reakciósebesség (kisebb `Ea` / alacsonyabb TS)", "Termékstabilitás (alacsonyabb szabadentalpia `ΔG°`)"],
          ["Reverzibilitás", "**Irreverzibilis** (visszalépés gátolt)", "**Reverzibilis** (dinamikus egyensúly áll be)"],
          ["Kísérleti feltételek", "Alacsony hőmérséklet (pl. `−80 °C`), rövid reakcióidő", "Magasabb hőmérséklet (pl. `+40 °C`), hosszabb reakcióidő"],
          ["Domináns termék (butadién + HX)", "**1,2-addíciós termék** (`3-halobut-1-én`, ~80%)", "**1,4-addíciós termék** (`1-halobut-2-én`, ~80%)"],
          ["Kettős kötés típusa", "Monoszubsztituált (kevésbé stabil)", "Diszubsztituált belső (stabilabb)"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A nagyZH leggyakoribb hibája, hogy a hallgató csak annyit ír: 'kinetikus = gyors, termodinamikus = stabil'. A teljes pontszámhoz kötelező kimondani: (1) a kinetikus út alacsonyabb **aktiválási energiájú (`Ea`)**, a termodinamikai termék alacsonyabb **szabadentalpiájú (`ΔG°`)**; (2) a termodinamikai kontrollhoz elengedhetetlen a **reverzibilitás** (egyensúlyi állapot, ahol a kinetikus termék visszaalakulhat a közös köztitermékké)!",
      },

      {
        t: "h",
        text: "Kísérleti próba: a kinetikus termék utólagos átalakítása termodinamikaivá",
        ref: "MolVil_21 · 39–41. dia",
      },
      {
        t: "p",
        text: "A termodinamikai kontroll egyik legelegánsabb kísérleti bizonyítéka a hőmérséklet-ugrásos próba. Ha a buta-1,3-dién + HBr reakciót `−80 °C`-on lefuttatjuk, ~80% `3-brómbut-1-én` (1,2) és ~20% `1-brómbut-2-én` (1,4) keletkezik. Ha ezután a tiszta `1,2-terméket` elkülönítjük és felmelegítjük `+40 °C`-ra, a termikus energia elegendővé válik a `C–Br` kötés visszaionizációjához: a molekula visszalép a közös allil-karbokationba (`C`), majd újra eloszlik, és az egyensúly beálltával az elegy átalakul ~80% `1,4-termék` + ~20% `1,2-termék` arányúvá!",
      },
      {
        t: "callout",
        kind: "tip",
        text: "Általános összefüggés a korábbi leckékkel: ha egy reakcióban a gyorsabb termék egyben a stabilabb is (pl. propén + HBr → 2-brómpropán), akkor a kinetikai és a termodinamikai kontroll **ugyanazt a terméket** adja, így hőmérséklettel nem fordítható meg a szelektivitás. A kontroll-váltás csak akkor működik, ha a két energiagörbe **keresztezi egymást** (`Ea` sorrend ellentétes a `ΔG°` sorrenddel)!",
      },

      {
        t: "h",
        text: "Konjugált diének brómaddíciója és a hőmérséklet-vezérlés összegzése",
        ref: "MolVil_21 · 39–41. dia",
      },
      {
        t: "p",
        text: "Ugyanez a kinetikai vs. termodinamikai kettősség érvényesül akkor is, ha buta-1,3-diénre egy ekvivalens `Br₂`-t addícionálunk: alacsony hőmérsékleten a `3,4-dibrómbut-1-én` (1,2-termék) képződik gyorsabban, míg magasabb hőmérsékleten a stabilabb belső kettős kötésű `transz-1,4-dibrómbut-2-én` (1,4-termék) válik főtermékké. A vizsgán tehát bármely konjugált addíciós feladatnál három gyors ellenőrző kérdést tegyél fel: (1) Mi a közös, rezonanciastabilizált **allil-karbokation**? (2) Melyik támadási hely ad alacsonyabb aktiválási energiájú (jobban szubsztituált karbokation-jellegű) átmeneti állapotot → **kinetikus termék**? (3) Melyik termék tartalmaz többet szubsztituált, stabilabb kettős kötést → **termodinamikai termék**?",
      },
      {
        t: "h",
        text: "Mintafeladatok a kinetikai és termodinamikai kontroll alkalmazására",
        ref: "MolVil_21 · 39–41. dia",
      },
      {
        t: "example",
        title: "Buta-1,3-dién + HCl reakciójának elemzése két különböző hőmérsékleten",
        steps: [
          "1. **Protonálás (`C1`-en):** `CH₂=CH–CH=CH₂ + HCl → [CH₃–CH⁺–CH=CH₂ ↔ CH₃–CH=CH–CH₂⁺] + Cl⁻`. A pozitív töltés `C2` (szekunder) és `C4` (primer) között oszlik meg.",
          "2. **Alacsony hőmérsékleten (`−80 °C`, rövid idő):** a rendszer nem kap elég hőenergiát a termékek visszaionizációjához (irreverzibilis). A kisebb aktiválási energiájú (szekunder karbokation-szerű TS) út nyer → a főtermék a **`3-klórbut-1-én`** (1,2-addíció, kinetikus termék).",
          "3. **Magasabb hőmérsékleten (`+40 °C`, hosszabb idő):** a termékek vissza tudnak alakulni az allil-karbokationba (reverzibilis egyensúly). Az egyensúlyban a mélyebb energiájú, kétszeresen szubsztituált belső kettős kötést tartalmazó **`1-klórbut-2-én`** (1,4-addíció, termodinamikai termék) halmozódik fel.",
        ],
        answer: "Alacsony T: 3-klórbut-1-én (1,2, kinetikus); magas T: 1-klórbut-2-én (1,4, termodinamikai).",
      },
      {
        t: "example",
        title: "Mi történik, ha egy energiadiagramon a gyorsabb termék egyben a stabilabb is?",
        steps: [
          "1. Tegyük fel, hogy a `P₁` termékhez alacsonyabb aktiválási energia tartozik (`Ea(P₁) < Ea(P₂)`), ÉS a `P₁` szabadentalpiája is alacsonyabb (`G(P₁) < G(P₂)`).",
          "2. Alacsony hőmérsékleten (irreverzibilis, kinetikai kontroll) `P₁` keletkezik gyorsabban → `P₁` a főtermék.",
          "3. Magasabb hőmérsékleten (reverzibilis egyensúly, termodinamikai kontroll) szintén a stabilabb `P₁` dominál (bár a magasabb T kissé növelheti a `P₂` Boltzmann-arányát, soha nem fordítja meg a főterméket).",
          "4. Következtetés: kinetikai vs. termodinamikai termékváltás **csak akkor létezik**, ha a 39. dia első feltétele teljesül (`Ea(stabilabb) > Ea(kevésbé stabil)`).",
        ],
        answer: "Mindkét hőmérsékleti tartományban P₁ marad a főtermék; termékváltáshoz az Ea és ΔG° sorrendjének ellentétesnek kell lennie.",
      },
    ],
  },
};
