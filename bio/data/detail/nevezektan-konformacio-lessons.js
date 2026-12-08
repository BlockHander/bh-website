// Slide-level detail layer for module: nevezektan-konformacio (lessons)
export const LESSON_DETAIL = {
  "nev-alkil": {
    blocks: [
      { t: "h", text: "Alkánok alapnevei és fizikai tulajdonságaik", ref: "Molvil_16 · 3–4. dia" },
      {
        t: "p",
        text: "A telített, nyílt láncú szénhidrogének (**alkánok**, általános képletük `CₙH₂ₙ₊₂`) kizárólag C–C és C–H egyszeres (σ) kötéseket tartalmaznak. Az elágazás nélküli láncokat **normál-alkánoknak (n-alkánoknak)** nevezzük. A szubsztitúciós nevezéktan alapját az első tíz–tizenegy alkán tőneve adja; minden egyéb nyílt láncú szerves vegyület főláncát ezekből származtatjuk.",
      },
      {
        t: "table",
        head: ["Szénatomszám", "Alkán neve", "Összegképlet", "Forráspont (°C)", "Olvadáspont (°C)", "Sűrűség (g/cm³)"],
        rows: [
          ["1", "metán", "CH₄", "−164", "−183", "0,55"],
          ["2", "etán", "C₂H₆", "−89", "−183", "0,51"],
          ["3", "propán", "C₃H₈", "−42", "−189", "0,50"],
          ["4", "bután", "C₄H₁₀", "0", "−138", "0,58"],
          ["5", "pentán", "C₅H₁₂", "36", "−130", "0,63"],
          ["6", "hexán", "C₆H₁₄", "69", "−95", "0,66"],
          ["7", "heptán", "C₇H₁₆", "98", "−91", "0,68"],
          ["8", "oktán", "C₈H₁₈", "126", "−57", "0,70"],
          ["9", "nonán", "C₉H₂₀", "151", "−51", "0,72"],
          ["10", "dekán", "C₁₀H₂₂", "174", "−30", "0,73"],
          ["11", "undekán", "C₁₁H₂₄", "196", "−26", "0,74"],
        ],
        caption: "Elágazás nélküli n-alkánok összegképlete és fizikai adatai (Molvil_16 · 3–4. dia, Table 2-2 és Table 3-2).",
      },
      {
        t: "callout",
        kind: "why",
        text: "A forráspont minden egyes `–CH₂–` egység hozzáadásával nagyjából 25–30 °C-kal emelkedik: a hosszabb szénlánc nagyobb molekulafelületet és könnyebben polarizálható elektronfelhőt jelent, így erősödnek a molekulák közötti London-féle diszperziós kölcsönhatások. A sűrűség eközben végig 1 g/cm³ alatt marad (0,50–0,74 g/cm³), ezért az alkánok a víz felszínén úsznak. Szobahőmérsékleten (20–25 °C) a C₁–C₄ alkánok gázok, a C₅–C₁₁ tagok folyadékok.",
      },
      { t: "h", text: "A szubsztitúciós nevezéktan négy alapszabálya", ref: "Molvil_16 · 5–8. dia" },
      {
        t: "p",
        text: "Az elágazó alkánokat a IUPAC szubsztitúciós nevezéktana szerint négy szigorú, egymásra épülő lépésben nevezzük el. A főláncot alkotó szénatomokon a hidrogénatomok helyére lépő csoportokat **szubsztituenseknek** nevezzük.",
      },
      {
        t: "ol",
        items: [
          "**1. szabály – A leghosszabb összefüggő szénlánc (főlánc) megkeresése:** A leghosszabb lánc ritkán fut tisztán vízszintesen vagy függőlegesen a rajzon; minden lehetséges elágazási irányt végig kell számolni. **Döntetlen szabálya:** ha két vagy több azonos hosszúságú leghosszabb lánc is létezik, **mindig azt kell választani, amelyikhez több szubsztituens kapcsolódik** (így az oldalláncok is egyszerűbbek lesznek). Például az 5. dia mintamolekulájában két 7 szénatomos lánc is rajzolható: az egyikhez 3, a másikhoz 4 szubsztituens kapcsolódik, ezért a 4 szubsztituenses heptánlánc a helyes (`3-etil-2,4,5-trimetilheptán`).",
          "**2. szabály – A főlánc számozása:** A számozást attól a láncvégtől indítjuk, amelyikhez **közelebb esik az első elágazás** (kisebb lokáns). Ha mindkét vég felől azonos sorszámú szénatomon jelenik meg az első szubsztituens, akkor a **második elágazás** kisebb sorszáma dönt (első eltérés elve). Ha a lokánssorozat teljesen szimmetrikus, az **ABC-sorrendben előrébb álló csoport** kapja a kisebb számot.",
          "**3. szabály – Az alkilcsoportok elnevezése és helyük megadása:** Az alkilcsoportok nevét a megfelelő alkán `-án` végződésének `-il` végződésre cserélésével kapjuk (metán → metil, etán → etil, propán → propil, bután → butil, pentán → pentil; régies neve `amil`). Minden szubsztituens elé odaírjuk annak a főlánc-szénatomnak a sorszámát (lokánsát), amelyhez kapcsolódik.",
          "**4. szabály – Összerendezés ABC-sorrendbe és többszöröző előtagok:** A különböző szubsztituenseket **ABC-sorrendben** soroljuk fel (számokat kötőjellel választjuk el a betűktől, a számokat egymástól vesszővel). Az azonos csoportokat `di-` (2), `tri-` (3), `tetra-` (4), `penta-` (5), `hexa-` (6), `hepta-` (7) előtaggal vonjuk össze, de minden egyes előforduláshoz ki kell írni a lokánst (akkor is, ha ugyanaz a szám ismétlődik, pl. `2,2-dimetil`).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Az ABC-sorrend meghatározásakor a többszöröző előtagok (`di-`, `tri-`, `tetra-`) és a kötőjellel írt rendűségi előtagok (`szek-`, `terc-`, `n-`) **NEM** számítanak bele a betűrendbe! Ezzel szemben a kötőjel nélkül egybeírt `izo-`, `neo-` és `ciklo-` előtagok **IGEN**, beleszámítanak. Így például: `terc-butil` a **b**-nél, `szek-butil` a **b**-nél, `dimetil` az **m**-nél, de az `izopropil` és `izobutil` az **i**-nél, a `ciklopropil` pedig a **c**-nél szerepel!",
      },
      { t: "h", text: "Szénatomok és alkilcsoportok rendűsége, az „izo” szerkezeti egység", ref: "Molvil_16 · 9–11. dia" },
      {
        t: "p",
        text: "A szerves kémiában alapvető fontosságú egy szénatom **rendűsége**, amely azt adja meg, hány másik **szénatomhoz** kapcsolódik közvetlenül. A 10. dia ezt a fogalmat közvetlenül összeköti az elágazó alkilcsoportok elnevezésével. Az általános alkilcsoport jele `R`; ha egy képletben több különböző alkilcsoport szerepel, `R, R', R''` vagy `R₁, R₂, R₃` jelölést használunk (11. dia).",
      },
      {
        t: "table",
        head: ["Alkilcsoport neve", "Szerkezeti képlet", "Kapcsolódó C rendűsége", "Csoport rendűsége és megjegyzés"],
        rows: [
          ["metil", "CH₃–", "0 (nincs más C rajta)", "metil (primerként kezelt)"],
          ["etil", "CH₃–CH₂–", "1° (1 C-hez kötődik)", "primer alkilcsoport"],
          ["propil (n-propil)", "CH₃–CH₂–CH₂–", "1°", "primer alkilcsoport"],
          ["izopropil", "(CH₃)₂CH–", "2° (2 C-hez kötődik)", "szekunder alkilcsoport, izo-végződés"],
          ["butil (n-butil)", "CH₃–CH₂–CH₂–CH₂–", "1°", "primer alkilcsoport"],
          ["izobutil", "(CH₃)₂CH–CH₂–", "1° (a CH₂ kapcsolódik!)", "PRIMER alkilcsoport (gyakori ZH-csapda!)"],
          ["szek-butil", "CH₃–CH₂–CH(CH₃)–", "2° (2 C-hez kötődik)", "szekunder alkilcsoport"],
          ["terc-butil (t-butil)", "(CH₃)₃C–", "3° (3 C-hez kötődik)", "tercier alkilcsoport"],
          ["izopentil (izoamil)", "(CH₃)₂CH–CH₂–CH₂–", "1°", "primer alkilcsoport, izo-végződés"],
        ],
        caption: "A leggyakoribb C₁–C₅ alkilcsoportok szerkezete és rendűsége (Molvil_16 · 9–10. dia).",
      },
      {
        t: "callout",
        kind: "why",
        text: "A `szek-butil` és `terc-butil` nevek közvetlenül a főlánchoz csatlakozó („feji”) szénatom szubsztitúciós fokából erednek: a `szek-butil` kapcsolódó szénatomja szekunder (2 másik szénhez kötődik), a `terc-butil` kapcsolódó szénatomja tercier (3 másik szénhez kötődik). Az `izobutil` csoportban viszont a `(CH₃)₂CH–` elágazás a távoli végen ül (ezt nevezi a 9. dia **„iso” grouping**-nak: láncvégi két metil egy CH-n), míg a főlánchoz egy primer `–CH₂–` szénatom kapcsolódik!",
      },
      { t: "h", text: "Összetett (elágazó) szubsztituensek elnevezése", ref: "Molvil_16 · 12. dia" },
      {
        t: "p",
        text: "Ha egy oldallánc túl bonyolult ahhoz, hogy egyszerű triviális neve legyen (mint az izopropil vagy terc-butil), akkor **szisztematikus módszerrel** nevezzük el, zárójelbe téve az összetett csoport nevét:",
      },
      {
        t: "ul",
        items: [
          "Az oldalláncon belül megkeressük a leghosszabb láncot, amely a **főlánchoz kapcsolódó szénatomtól (1-es szén, „head carbon”)** indul.",
          "Az oldallánc számozása **kötelezően** a kapcsolódási szénatomtól indul 1-essel, soha nem a másik végétől!",
          "Az oldallánc saját elágazásait a szokásos módon lokánsokkal és ABC-sorrendben eléje írjuk, majd az egészet **zárójelbe** tesszük a főlánc lokánsa mögé.",
          "Példák a 12. diáról: `–CH(CH₂CH₃)–CH(CH₃)–CH₃` neve `(1-etil-2-metilpropil)` csoport, teljes vegyületként `3-etil-5-(1-etil-2-metilpropil)nonán`; a `–C(CH₃)₂–CH₂–CH(CH₃)–CH₃` csoport neve `(1,1,3-trimetilbutil)`, gyűrűn `1,1-dimetil-3-(1,1,3-trimetilbutil)ciklooktán`.",
        ],
      },
      { t: "h", text: "Cikloalkánok: fizikai adatok és elnevezési szabályok", ref: "Molvil_16 · 13–15. dia" },
      {
        t: "p",
        text: "A gyűrűs telített szénhidrogének (**cikloalkánok**) általános képlete `CₙH₂ₙ` (két hidrogénnel kevesebb, mint az azonos szénatomszámú nyílt láncú alkáné, mert a gyűrűzárás két C–H kötést vált ki egy C–C kötéssel). Egyszerűsített vonalképletük szabályos sokszög: háromszög (ciklopropán), négyzet (ciklobután), ötszög (ciklopentán), hatszög (ciklohexán), hétszög (cikloheptán).",
      },
      {
        t: "table",
        head: ["Cikloalkán", "Összegképlet", "Forráspont (°C)", "Olvadáspont (°C)", "Sűrűség (g/cm³)"],
        rows: [
          ["ciklopropán", "C₃H₆", "−33", "−128", "0,72"],
          ["ciklobután", "C₄H₈", "−12", "−50", "0,75"],
          ["ciklopentán", "C₅H₁₀", "49", "−94", "0,75"],
          ["ciklohexán", "C₆H₁₂", "81", "7", "0,78"],
          ["cikloheptán", "C₇H₁₄", "118", "−12", "0,81"],
        ],
        caption: "Egyszerű cikloalkánok fizikai tulajdonságai (Molvil_16 · 13. dia, Table 3-4).",
      },
      {
        t: "ul",
        items: [
          "**Egyetlen szubsztituens a gyűrűn:** nincs szükség lokánsra (minden gyűrű-szén egyenértékű), pl. `metilciklopentán`, `terc-butilcikloheptán`, `(1,2-dimetilpropil)ciklohexán`.",
          "**Gyűrű vagy nyílt lánc a főlánc?** Ha a nyílt lánc **több szénatomot** tartalmaz, mint a gyűrű (vagy fontos funkciós csoportot, pl. hármas kötést hordoz), akkor a nyílt lánc a főlánc, és a gyűrű cikloalkil-szubsztituensként szerepel: `4-ciklopropil-3-metiloktán` (8 C > 3 C), `5-ciklobutilpent-1-in` (hármas kötés a láncban!). Két gyűrű esetén a nagyobb a főlánc: `ciklopentilciklohexán` (14. dia).",
          "**Kettő vagy több szubsztituens a gyűrűn (15. dia):** A gyűrű szénatomjait úgy számozzuk körbe, hogy a szubsztituensek a lehető legkisebb számkészletet kapják. **Elsőként onnan indítjuk az 1-es számot, ahol több szubsztituens ül** (pl. `1,1,3-trimetilciklopentán`, `1,1-dietil-4-izopropilciklohexán`). Ha két helyen is egyforma számú szubsztituens van, az **ABC-sorrendben előrébb álló** csoport kapja az 1-est (pl. `1-etil-2-metilciklobután`).",
        ],
      },
      { t: "h", text: "SMILES-jelölés gyakorlata és a kubán kódolása", ref: "08gy · 2–6. dia" },
      {
        t: "p",
        text: "A 8. gyakorlaton minden elnevezett alkán és cikloalkán szerkezetét **SMILES** (Simplified Molecular Input Line Entry System) sztringként is felírjuk. A fő szabályok: a főláncot egybefüggő `C`-láncként írjuk, a hidrogéneket nem jelöljük; az elágazásokat kerek zárójelbe `(...)` tesszük közvetlenül a kapcsolódó szénatom mögé; a gyűrűzárást pedig a nyitó és záró atom mögé írt azonos számjeggyel (`1`, `2`, ...) jelöljük.",
      },
      {
        t: "mono",
        lines: [
          "3-etil-4-metilhexán                CCC(CC)C(C)CC",
          "4-terc-butil-2-metilheptán         CC(C)CC(C(C)(C)C)CCC",
          "4-ciklobutilnonán                  CCCC(C1CCC1)CCCCC",
          "1-etil-3-metilcikloheptán          C1(CC)CC(C)CCCC1",
          "Kubán (8 C, 5 gyűrűzárási pár)     C12C3C4C1C5C4C3C25",
        ],
      },
      {
        t: "callout",
        kind: "slide",
        text: "A 08gy 6. diája külön kiemeli a **kubán** (`C₈H₈`) SMILES-át: `C12C3C4C1C5C4C3C25`. A „linearizált kubán” gráfon jól látható, hogy két olyan szénatom is van, amelyen egyszerre két gyűrű nyílik/záródik (`C12` és `C25`), és minden egyes szénatomon legalább egy gyűrűzáró címke szerepel.",
      },
      {
        t: "example",
        title: "Gyakorlat Wade 3-4: Megtévesztő rajzok IUPAC-neve és SMILES-a (08gy · 3. dia)",
        steps: [
          "**(a) `(CH₃)₂CHCH₂CH₃`:** Leghosszabb lánc 4 C (bután), a C2-n egy metil → `2-metilbután`, SMILES: `CC(C)CC`.",
          "**(b) `CH₃–C(CH₃)₂–CH₃`:** Leghosszabb lánc 3 C (propán), a C2-n két metil → `2,2-dimetilpropán` (neopentán), SMILES: `CC(C)(C)C`.",
          "**(c) `CH₃CH₂CH(CH₂CH₃)–CH(CH₃)₂`:** Vízszintesen 5 szén látszik, de ha a `–CH₂CH₃` elágazástól indulva számoljuk a láncot a `–CH(CH₃)₂` egyik metiljéig, 6 szénatomos hexánláncot kapunk! A 2-es szénen metil, a 3-ason etil ül → `3-etil-2-metilhexán`, SMILES: `CC(C)C(CC)CCC`.",
          "**(e) `CH₃CH₂C(CH₃)₂–CH(CH₂CH₃)–CH(CH₃)₂` típusú sűrűn elágazó lánc (3-4e):** A 6 szénatomos főlánc C3-as szénjén etil, C2-n két metil, C4-en és C5-ön egy-egy metil ül → `3-etil-2,2,4,5-tetrametilhexán`.",
        ],
        answer: "(a) 2-metilbután, (b) 2,2-dimetilpropán, (c) 3-etil-2-metilhexán, (e) 3-etil-2,2,4,5-tetrametilhexán.",
      },
      {
        t: "example",
        title: "Gyakorlat Wade 3-14: Cikloalkánok szisztematikus elnevezése (08gy · 4. dia)",
        steps: [
          "**(a) Ciklopentángyűrű két metillel egy szénen és egy szek-butillel a 3-as szénen:** A számozást a két metilcsoportot viselő szénatomnál kezdjük (1-es pozíció), hogy a szubsztituensek az `1,1,3` lokánssorozatot kapják (nem `1,3,3`). ABC-sorrendben a `szek-butil` (**b**) megelőzi a `dimetil`-t (**m**) → `3-szek-butil-1,1-dimetilciklopentán`.",
          "**(b) Ciklohexángyűrű két metillel az 1-es, és egy ciklopropilcsoporttal a 3-as szénen:** A nagyobb gyűrű (6 C) a főlánc, az 1-es pozíció a geminális dimetil helye. ABC-ben `ciklopropil` (**c**) megelőzi a `dimetil`-t (**m**) → `3-ciklopropil-1,1-dimetilciklohexán`.",
          "**(c) 9 szénatomos nyílt lánc a 4-es szénen egy ciklobutilgyűrűvel:** Mivel a nyílt lánc (9 C) hosszabb a gyűrűnél (4 C), a nyílt lánc a főlánc (`nonán`), a gyűrű pedig szubsztituens → `4-ciklobutilnonán`, SMILES: `CCCC(C1CCC1)CCCCC`.",
        ],
        answer: "(a) 3-szek-butil-1,1-dimetilciklopentán; (b) 3-ciklopropil-1,1-dimetilciklohexán; (c) 4-ciklobutilnonán.",
      },
    ],
  },

  "nev-funkcios": {
    blocks: [
      { t: "h", text: "Telítetlen és aromás szénhidrogének", ref: "Molvil_16 · 16–19. dia" },
      {
        t: "p",
        text: "A **funkciós csoport** egy molekula azon atomja vagy atomcsoportja, amely elsősorban meghatározza a vegyület kémiai reakciókészségét és fizikai tulajdonságait. Már a szén–szén többszörös kötések is funkciós csoportnak számítanak:",
      },
      {
        t: "ul",
        items: [
          "**Alkének (`C=C`, `-én` végződés):** A kettős kötés a molekula legreaktívabb része; helyzetét a kettős kötés két szénatomja közül a **kisebb sorszámúval** adjuk meg (`etén/etilén`, `propén/propilén`, `but-1-én`, `but-2-én`). A π-kötés megakadályozza a szabad elfordulást, így cisz–transz geometriai izoméria léphet fel (`cisz-but-2-én`, `transz-but-2-én`, `cisz-hex-2-én`, `transz-hex-2-én`).",
          "**Cikloalkének (17. dia):** Kis és közepes gyűrűkben a kettős kötés kizárólag cisz állású lehet (`ciklopentén`, `ciklohexén`), ezért a `cisz-` előtagot elhagyjuk. Nagyobb gyűrűkben (pl. 10-tagú gyűrűnél) már előfordulhat transz kettős kötés is: `transz-ciklodecén`.",
          "**Alkinek (`C≡C`, `-in` végződés):** A hármas kötés sp-hibridizált szénatomjai miatt **lineáris (180°)**, ezért az alkinekben **nincs cisz–transz izoméria**! Példák: `etin (acetilén)`, `propin (metilacetilén)`, `but-1-in`, `but-2-in`.",
          "**Aromás szénhidrogének / arének (18–19. dia):** A benzol (`C₆H₆`) és származékai (`etilbenzol`, általános `alkilbenzol`) hattagú, három konjugált kettős kötéssel rajzolt, különlegesen stabil gyűrűt tartalmaznak. Az általános arilcsoport jele **`Ar`**, a benzolgyűrű mint szubsztituens pedig **fenilcsoport**, rövidítése **`Ph`** (pl. `fenilciklopentán`).",
        ],
      },
      { t: "h", text: "Alkoholok és éterek: oxigéntartalmú σ-kötéses csoportok", ref: "Molvil_16 · 20–21. dia" },
      {
        t: "p",
        text: "Az **alkoholok** általános képlete `R–OH`, funkciós csoportjuk a **hidroxilcsoport (`–OH`)**, nevük `-ol` végződésű (`metanol`, `etanol`, `propán-1-ol`, `propán-2-ol / izopropil-alkohol`). Két fogalmat kell szigorúan megkülönböztetni:",
      },
      {
        t: "ul",
        items: [
          "**Értékűség:** a molekulában található hidroxilcsoportok (`–OH`) száma (egyértékű: etanol; kétértékű: etándiol; háromértékű: glicerin).",
          "**Rendűség:** az `–OH` csoportot közvetlenül hordozó szénatom rendűsége (primer 1°: `CH₃CH₂OH`; szekunder 2°: `CH₃–CH(OH)–CH₃`; tercier 3°: `(CH₃)₃C–OH`).",
        ],
      },
      {
        t: "p",
        text: "Az **éterek** általános képlete `R–O–R'`, funkciós csoportjuk az **étercsoport (`–O–`)**. Két alkil- vagy arilcsoport kapcsolódik egy oxigénatomhoz (`dietil-éter`, gyűrűs aromás éterként a `furán`, illetve `metil-terc-butil-éter`). Mivel az oxigénatomon **nincs hidrogénatom (`O–H`)**, a tiszta éterek egymás között nem képeznek hidrogénkötést, de az oxigén nemkötő elektronpárjaival **H-híd akceptorként** képesek kapcsolódni vízhez, alkoholokhoz és aminokhoz (21. dia: dimetil-éter H-hídja vízzel).",
      },
      { t: "h", text: "Karbonilvegyületek (aldehidek, ketonok) és karbonsavak", ref: "Molvil_16 · 22–23. dia" },
      {
        t: "p",
        text: "Az **aldehidek** (`R–CHO`, `-al` vagy `-aldehid` végződés) és a **ketonok** (`R–CO–R'`, `-on` végződés) közös funkciós csoportja a **karbonilcsoport (`C=O`)**. A ketonban a karbonil-szénhez két szénatom kapcsolódik (`propán-2-on / aceton`, `bután-2-on / metil-etil-keton`, `ciklohexanon`), míg az aldehidben legalább egy hidrogénatom (`etanal / acetaldehid`, `propanal / propionaldehid`, `butanal / butiraldehid`). A 22. dia három fontos csoportnevet külön kiemel:",
      },
      {
        t: "ul",
        items: [
          "**keto csoport:** `–C(=O)–` (két szén közötti karbonil),",
          "**oxo csoport:** `=O` (előtagként használt karbonil-oxigén, pl. `2-oxopentándisav`),",
          "**formil csoport:** `–CH=O` (aldehidcsoport szubsztituensként).",
        ],
      },
      {
        t: "p",
        text: "A kis szénatomszámú (≤ 4 C) aldehidek és ketonok vízzel korlátlanul elegyednek, mert a poláris `C=O` oxigénje két nemkötő elektronpárjával H-hidat képez a vízmolekulákkal. A **karbonsavak** (`R–COOH`, `-sav` végződés) a **karboxilcsoportot** tartalmazzák: `metánsav (hangyasav)`, `etánsav (ecetsav)`, `propánsav (propionsav)`, `butánsav (vajsav)`. Bár a karboxilcsoport látszólag egy karbonil és egy hidroxil összekapcsolása, teljesen önálló kémiai tulajdonságú, gyenge sav (`pKₐ ≈ 5`).",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért savasabbak a karbonsavak (`pKₐ ≈ 5`) nagyságrendekkel az alkoholoknál (`pKₐ ≈ 16`)? A 23. dia egyensúlya megmutatja: protonleadás után **karboxilát-anion (`R–COO⁻`)** keletkezik, amelyben a negatív töltés rezonanciával egyenletesen delokalizálódik a **két ekvivalens oxigénatom** között (`R–C(=O)–O⁻ ↔ R–C(–O⁻)=O`). Ez a rezonanciastabilizáció sokkal kedvezőbbé teszi a disszociációt.",
      },
      { t: "h", text: "Karbonsavszármazékok, aminok és az amidcsoport különleges szerkezete", ref: "Molvil_16 · 24–26. dia" },
      {
        t: "table",
        head: ["Vegyületosztály", "Általános képlet", "Csoportnév", "Dia-példa", "Fő kémiai jellemző"],
        rows: [
          ["Karbonsav", "R–COOH", "karboxil", "ecetsav (CH₃COOH)", "savas (pKₐ ≈ 5), erős H-híd"],
          ["Savhalogenid", "R–COX (pl. –COCl)", "savhalogenid", "acetil-klorid (CH₃COCl)", "rendkívül reaktív acilezőszer"],
          ["Észter", "R–COOR'", "észter (–O–CO–)", "etil-acetát (CH₃COOCH₂CH₃)", "nincs savas H, hidrolizálható"],
          ["Amid", "R–CONH₂ / –CONHR' / –CONR'₂", "amid (–CONH–)", "acetamid, N-metilacetamid, N,N-dimetilbenzamid", "legstabilabb savszármazék, gyenge bázis, síkalkatú"],
          ["Amin", "R–NH₂ / R–NH–R' / R₃N", "amino", "metilamin, etilmetilamin, trietilamin, piperidin, nikotin", "bázikus (Kb ≈ 10⁻⁴), alkaloidok alapja"],
        ],
        caption: "Karbonsavszármazékok és aminok összehasonlítása (Molvil_16 · 24–26. dia).",
      },
      {
        t: "p",
        text: "Az **aminok** az ammóniából (`NH₃`) származtathatók a hidrogénatomok alkil- vagy arilcsoportokkal való helyettesítésével (`R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻`, `K_b ≈ 10⁻⁴`). A természetben előforduló bázikus nitrogéntartalmú vegyületeket **alkaloidoknak** nevezzük (25. dia: `piperidin`, `nikotin`). Az aminok **értékűsége** az aminocsoportok száma, **rendűsége** viszont a **nitrogénatomhoz közvetlenül kapcsolódó szénatomok száma** (primer: 1 C, szekunder: 2 C, tercier: 3 C).",
      },
      {
        t: "callout",
        kind: "why",
        text: "Az **amidok** (26. dia) miért sokkal stabilabbak és miért rendkívül gyenge bázisok az aminokhoz képest? A nitrogén nemkötő elektronpárja delokalizálódik a szomszédos elektronvonzó karbonilcsoport felé: `R–C(=O)–NH₂ ↔ R–C(–O⁻)=N⁺H₂`. Ennek két következménye van: (1) a nitrogén elektronpárja lekötődik, ezért alig protonálható (gyenge bázis); (2) a C–N kötés részleges kettőskötés-jelleget kap, ami gátolja a forgást és **síkalkatúvá** teszi az amidcsoportot — ez határozza meg a fehérjék **peptidkötéseinek** merev térszerkezetét!",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Funkciós csoportok felismerésekor a leggyakoribb vizsgahiba az összetett karbonilcsoportok szétdarabolása! A `–COOH` **egyetlen karboxilcsoport** (TILOS külön ketonnak + alkoholnak nevezni), a `–COOR'` **egyetlen észtercsoport** (nem keton + éter), a `–CONH–` pedig **egyetlen amidcsoport** (nem keton + amin). Ugyanígy figyelj az aminok vs alkoholok rendűségére: a `terc-butilamin`, `(CH₃)₃C–NH₂` **primer amin** (a N-hez csak 1 C kötődik!), míg a `terc-butanol`, `(CH₃)₃C–OH` **tercier alkohol**!",
      },
      { t: "h", text: "Kötéspolaritás, vektorösszegzés és másodrendű kölcsönhatások", ref: "Molvil_16 · 28–35. dia" },
      {
        t: "p",
        text: "Egyetlen kovalens kötés polaritását a **kötés-dipólusmomentum** (`μ = δ × d`) méri, ahol `δ` a parciális töltés, `d` a töltések távolsága; egysége a debye (`1 D = 3,34 × 10⁻³⁰ C·m`; ökölszabály: `μ [D] = 4,8 × δ [elemi töltés] × d [Å]`). A 29. dia (Table 2-1) fontos kötés-dipólusmomentumai: `C–N 0,22 D`, `H–C 0,3 D`, `C–O 0,86 D`, `C–I 1,29 D`, `H–N 1,31 D`, `C–Br 1,48 D`, `C–F 1,51 D`, `H–O 1,53 D`, `C–Cl 1,56 D`, `C=O 2,4 D`, `C≡N 3,6 D`.",
      },
      {
        t: "p",
        text: "Egy többatomos molekula nettó dipólusmomentuma a kötésvektorok **térbeli vektorösszege** (29–30. dia). Ezért poláris kötések mellett is lehet apoláris a molekula, ha a szimmetria kioltja a vektorokat (`CO₂`: μ = 0; `CCl₄`: μ = 0). Aszimmetrikus geometriánál viszont nagy eredő dipólus keletkezik: `NH₃` (1,5 D), `H₂O` (1,9 D), `formaldehid` (2,3 D), `aceton` (2,9 D), `acetonitril` (3,9 D). A molekulák közötti másodrendű (intermolekuláris) vonzások három fő típusa:",
      },
      {
        t: "ul",
        items: [
          "**Dipól–dipól kölcsönhatás (31. dia):** Állandó dipólusú molekulák (`CH₃Cl` stb.) ellentétes pólusai (`δ+ ··· δ−`) egymás felé fordulva vonzzák egymást.",
          "**London-féle diszperziós kölcsönhatás (32–33. dia):** Pillanatnyi elektronfelhő-fluktuációk indukált dipólusokat keltenek a szomszédos molekulában. Minden molekulában hat, és nagy felületnél/sok elektronnál nagyon erős lehet: ezért a `CCl₄` (`μ = 0`, fp. `77 °C`) magasabb hőmérsékleten forr, mint a poláris kloroform (`CHCl₃`, `μ = 1,0 D`, fp. `62 °C`)! A `C₅H₁₂` izomereknél a felület csökkenésével csökken a forráspont: `n-pentán` (`36 °C`) > `izopentán` (`28 °C`) > `neopentán` (`10 °C`).",
          "**Hidrogén(híd)kötés (34–35. dia):** Nagy elektronegativitású atomhoz (`O, N, F`) kötött `δ+` hidrogén és egy másik `O/N/F` nemkötő elektronpárja közötti erős, irányított vonzás. Energiája **~20 kJ/mol (~5 kcal/mol)**, szemben egy kovalens `C–H / N–H / O–H` kötés **~400 kJ/mol (~100 kcal/mol)** energiájával. Hatása drámai: `etanol` (fp. `78 °C`) vs `dimetil-éter` (fp. `−25 °C`); illetve az aminoknál a N–H kötések számával nő a forráspont: `trimetilamin` (0 N–H, `3,5 °C`) < `etilmetilamin` (1 N–H, `37 °C`) < `propilamin` (2 N–H, `49 °C`).",
        ],
      },
      { t: "h", text: "Biokémiai vegyületek funkciós csoportjai és IUPAC-nevei", ref: "08gy · 7–8. dia" },
      {
        t: "p",
        text: "A gyakorlat 7–8. diája a biokémia két kulcsfontosságú vegyületcsoportján — a 20 proteinogén **aminosavon** és a **citromsavciklus (Krebs-ciklus)** köztes termékein — gyakoroltatja a többfunkciós molekulák IUPAC-nevezéktanát és funkciós csoportjainak azonosítását.",
      },
      {
        t: "table",
        head: ["Biokémiai név", "IUPAC név (08gy · 8. dia)", "Jellemző funkciós csoportok"],
        rows: [
          ["citrát", "3-karboxi-3-hidroxipentándisav", "3 karboxil + 1 tercier alkoholos –OH"],
          ["cisz-akonitát", "3-karboxipent-2-éndisav", "3 karboxil + 1 C=C kettős kötés"],
          ["izocitrát", "3-karboxi-2-hidroxipentándisav", "3 karboxil + 1 szekunder alkoholos –OH"],
          ["α-ketoglutarát (oxoglutarát)", "2-oxopentándisav", "2 karboxil + 1 ketocsoport (2-oxo)"],
          ["szukcinát", "butándisav", "2 karboxilcsoport (telített C₄ lánc)"],
          ["fumarát", "but-2-éndisav (transz)", "2 karboxil + 1 C=C kettős kötés"],
          ["malát", "2-hidroxibutándisav", "2 karboxil + 1 szekunder –OH"],
          ["oxálacetát", "2-oxobutándisav", "2 karboxil + 1 ketocsoport (2-oxo)"],
        ],
        caption: "A citromsavciklus köztitermékeinek biokémiai és szisztematikus IUPAC-nevei (08gy · 8. dia).",
      },
      {
        t: "example",
        title: "Aminosavak szisztematikus elnevezése és funkciós csoportjai (08gy · 7. dia)",
        steps: [
          "**Alanin (`CH₃–CH(NH₂)–COOH`):** 3 szénatomos karbonsav főlánc (propánsav), a C2-n aminocsoport → `2-aminopropánsav` (karboxil + primer amino).",
          "**Aszparagin (`H₂N–CO–CH₂–CH(NH₂)–COOH`):** 4 szénatomos karbonsav, C2-n amino, C3-on karbamoil (`–CONH₂`) → `2-amino-3-karbamoilpropánsav` (karboxil + primer amino + primer amid!).",
          "**Cisztein (`HS–CH₂–CH(NH₂)–COOH`):** `2-amino-3-merkaptopropánsav` (karboxil + primer amino + tiol `–SH`).",
          "**Tirozin (`HO–C₆H₄–CH₂–CH(NH₂)–COOH`):** `2-amino-3-(4-hidroxifenil)propánsav` (karboxil + primer amino + fenolos –OH + aromás gyűrű).",
        ],
        answer: "A fő funkciós csoport (karbonsav) adja a végződést (`-sav`) és az 1-es lokánst; minden alacsonyabb rangú csoport előtagként (`amino-`, `hidroxi-`, `oxo-`, `merkapto-`, `karbamoil-`) kerül a név elé.",
      },
      {
        t: "example",
        title: "Miért magasabb a propilamin (49 °C) forráspontja, mint az izomer trimetilaminé (3,5 °C)? (Molvil_16 · 35. dia)",
        steps: [
          "Mindkét vegyület összegképlete azonos (`C₃H₉N`, moláris tömegük 59 g/mol), tehát a diszperziós erők közel azonosak.",
          "A **trimetilamin** `(CH₃)₃N` tercier amin: a nitrogénen nincs `N–H` kötés, ezért tiszta állapotban **nem tud H-hidat képezni** önmagával → forráspontja mindössze `3,5 °C`.",
          "Az **etilmetilamin** (szekunder, 1 db `N–H`) már képez H-hidat (`37 °C`), a **propilamin** (primer, 2 db `N–H`) pedig még sűrűbb H-híd hálózatot alakít ki → forráspontja `49 °C`.",
        ],
        answer: "A forráspontot az intermolekuláris H-híd donorok (`N–H`) száma határozza meg: `0 (3,5 °C) < 1 (37 °C) < 2 (49 °C)`.",
      },
    ],
  },

  "nev-newman": {
    blocks: [
      { t: "h", text: "Szénhidrogének hibridizációja, téralkata és 3D rajzolása", ref: "Molvil_16 · 37–39. dia" },
      {
        t: "p",
        text: "A telített szénatom egy `2s` és három `2p` (`pₓ, pᵧ, p_z`) atompálya keveredésével **négy ekvivalens `sp³` hibridpályát** képez, amelyek szabályos **tetraéder** csúcsai felé mutatnak, egymással **`109,5°`**-os szöget bezárva (metán, 37. dia). Az **etánban** (`CH₃–CH₃`, 39. dia) két metilcsoport `sp³` hibridpályái tengelyirányban (lineárisan) átfedve alkotják a `C–C` σ-kötést: a `C–C` kötéstávolság **`1,54 Å`**, a `C–H` kötéstávolság **`1,10 Å`**, a `H–C–C` kötésszög pedig **`109,6°`** (közel ideális tetraéder).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "A 38. dia piros keretben külön kiemeli a **3D ékvonalas rajzolás kötelező szabályát**: a síkban fekvő két kötés (sima vonal) mindig egy `~109,5°`-os „V-alakot” alkot, a térben felénk mutató (**teli ék**) és a tőlünk elfelé mutató (**szaggatott ék**) kötéseknek pedig ennek a V-nek a **külső (tompaszögű) oldalán** kell állniuk! Tilos a két ékvonalat a két síkbeli kötés közé vagy egymással szemben, keresztbe rajzolni.",
      },
      { t: "h", text: "Szigma-kötés körüli elfordulás, Newman- és fűrészbak-projekció", ref: "Molvil_16 · 40–41. dia" },
      {
        t: "p",
        text: "Mivel a `C–C` egyszeres σ-kötés elektronfelhője a kötéstengelyre nézve **hengerszimmetrikus**, a két `sp³` hibridpálya lineáris átfedése a kötés körüli elfordulás során végig változatlan marad (40. dia). Ezért szobahőmérsékleten az egyszeres kötések mentén a csoportok a kötés felbontása nélkül szabadon elfordulhatnak.",
      },
      {
        t: "ul",
        items: [
          "**Newman-projekció (40–41. dia):** Pontosan a vizsgált `C–C` kötés tengelye mentén nézünk rá a molekulára. Az **elülső szénatomot** a középpontban találkozó három vonal (Y-alak), a **hátulsó szénatomot** pedig egy nagyobb kör jelöli, amelynek széléből indulnak ki a hátsó szénhez kapcsolódó kötések.",
          "**Fűrészbak- (sawhorse) szerkezet (41. dia):** Oldalról, ferdén látjuk a `C–C` kötést és a két szén három-három kötését.",
          "**Alapállások a diéderes szög (`θ`) alapján:** **fedő állás** (*eclipsed*, `θ = 0°`), ahol az elülső és hátulsó kötések fedik egymást; **nyitott állás** (*staggered*, `θ = 60°`), ahol a hátsó kötések pontosan felezik az elülső kötések közti szöget; valamint **csavart állás** (*skew*, minden egyéb köztes szög).",
        ],
      },
      { t: "h", text: "Konformáció, konformer és az etán energiaprofilja", ref: "Molvil_16 · 42–43. dia" },
      {
        t: "p",
        text: "A 42. dia pontosan elválasztja a két alapfogalmat: **konformáció** az egyes kötések körüli elfordulással létrejöhető *bármely* téralkat (végtelen sok van belőlük), míg **konformer** kizárólag a potenciálisenergia-görbe **energiaminimumainak** megfelelő, relatíve stabil téralkat.",
      },
      {
        t: "p",
        text: "A konformációk pontos számszerű leírására a **diéderes (torziós) szöget (`φ_ijkl` vagy `θ`)** használjuk (43. dia): négy egymáshoz kapcsolódó atom (`i–j–k–l`) definiálja; ez az első három atom (`i, j, k`) által kifeszített sík és a második három atom (`j, k, l`) által kifeszített sík által bezárt szög — Newman-projekcióban egyszerűen az elülső `j–i` és a hátulsó `k–l` kötés közötti elfordulási szög.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Az **etán** potenciálisenergia-görbéje (42. dia) `60°`-onként váltakozó völgyeket (nyitott állás: `60°, 180°, 300°`) és csúcsokat (fedő állás: `0°, 120°, 240°`) mutat; a két állapot közti energiakülönbség (torziós gát) **`12,6 kJ/mol` (`3,0 kcal/mol`)**, vagyis egyetlen H/H fedő párra kb. `4,2 kJ/mol` jut. Miért kedvezőbb a nyitott állás? Két okból: (1) a fedő állásban a kötő elektronpárok közelebb kerülnek egymáshoz (torziós taszítás); (2) nyitott állásban az elülső `C–H` σ-kötőpálya pontosan párhuzamos a hátulsó `C–H` σ* lazítópályával, ami stabilizáló **hiperkonjugációs** elektronátfedést tesz lehetővé.",
      },
      { t: "h", text: "A bután konformációi és teljes energiaprofilja", ref: "Molvil_16 · 44–46. dia" },
      {
        t: "p",
        text: "Ha az etán mindkét szénatomján egy-egy hidrogént metilcsoportra cserélünk, megkapjuk a **butánt (`CH₃–CH₂–CH₂–CH₃`)**. A `C2–C3` kötés mentén nézve az elülső C2-n és a hátulsó C3-on egyaránt egy `–CH₃` és két `–H` található. A `360°`-os elfordulás során a két nagy metilcsoport relatív helyzete miatt négy különböző típusú karakterisztikus állás alakul ki (44–45. dia):",
      },
      {
        t: "table",
        head: ["Diéderes szög (CH₃–CH₃)", "Magyar / IUPAC elnevezés", "Állás típusa", "Relatív energia (Molvil_16 · 45. dia)", "Kölcsönhatások és szerep"],
        rows: [
          ["0° (360°)", "szin-periplanáris (teljesen fedő)", "fedő (globális maximum)", "~21 kJ/mol (5 kcal/mol)", "1 db CH₃/CH₃ + 2 db H/H fedés; erős torziós + sztérikus taszítás"],
          ["60° és 300° (−60°)", "szin-klinális (gauche)", "nyitott (lokális minimum)", "3,8 kJ/mol (0,9 kcal/mol)", "nyitott kötések, de a két CH₃ közelsége enyhe sztérikus taszítást ad"],
          ["120° és 240°", "antiklinális (fedő)", "fedő (lokális maximum)", "15 kJ/mol (3,6 kcal/mol)", "2 db CH₃/H + 1 db H/H fedés; közepes energiagát"],
          ["180°", "anti-periplanáris (anti)", "nyitott (globális minimum)", "0 kJ/mol (legalacsonyabb)", "a két CH₃ legtávolabb áll, nincs sztérikus és torziós feszülés"],
        ],
        caption: "A bután C2–C3 kötése körüli elfordulás energiaprofilja (Molvil_16 · 44–45. dia, Wade Figure 3-11).",
      },
      {
        t: "callout",
        kind: "why",
        text: "A 46. dia térkitöltő (Kalott-) modelljén szemléletesen látszik a **sztérikus feszülés (térgátlás)** eredete: `0°`-nál a két metilcsoport hidrogénatomjainak van der Waals-elektronfelhői fizikailag egymásba ütköznek. Míg az etán 3 db H/H fedése csak `12,6 kJ/mol` torziós feszülést okoz, a bután `0°`-os állásában a CH₃/CH₃ ütközés további `~9–12 kJ/mol` sztérikus többletet ad hozzá, így ugrik a gát `~21 kJ/mol`-ra. Mivel ez a gát még mindig jóval kisebb, mint a szobahőmérsékleti konformációs rögzítéshez szükséges `~80–100 kJ/mol`, a bután konformerei szobahőn másodpercenként sok milliószor alakulnak át egymásba (nem választhatók szét!).",
      },
      { t: "h", text: "Konformációs enantiomerek, diasztereomerek és hosszú alkánláncok", ref: "Molvil_16 · 45 & 47. dia" },
      {
        t: "p",
        text: "A bután három energiaminimuma (konformere) közötti sztereokémiai viszony kiemelt vizsgakérdés: a **`+60°`-os (`+gauche`)** és a **`300°`-os (`−60°`, `−gauche`)** konformerek csavarodottak, nincs bennük szimmetriasík (`σ`) sem szimmetriacentrum (`Cᵢ`), és egymás nem fedésbe hozható tükörképei — ezért **konformációs enantiomerek** (energiájuk is pontosan megegyezik: `3,8 kJ/mol`). Ezzel szemben az **`anti` (`180°`)** konformer akirális (van szimmetriasíkja és szimmetriacentruma), energiája eltérő (`0 kJ/mol`), és nem tükörképe a gauche formáknak — így az anti és bármelyik gauche állás egymás **konformációs diasztereomerjei**.",
      },
      {
        t: "p",
        text: "A 47. dia megmutatja, hogyan épül fel egy **hosszú szénláncú alkán** (pl. `oktán`) legstabilabb téralkata: ha minden egyes belső `C–C` kötés mentén a legkedvezőbb **anti-periplanáris (`180°`)** nyitott állás valósul meg, a szénváz szabályos, egy síkban fekvő **cikkcakk** elrendeződést vesz fel (ezért rajzoljuk a szerves vonalképleteket cikkcakkban!).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori ZH-tévedés, hogy a hallgatók az `anti` (`180°`) és a `gauche` (`60°`) állást nevezik konformációs enantiomernek, vagy a fedő csúcsokat (`0°`, `120°`) is konformernek sorolják. Jegyezd meg: (1) a fedő állások átmeneti energiagátak, NEM konformerek; (2) kizárólag a **`+gauche` (`+60°`) és `−gauche` (`300°`)** pár alkot konformációs enantiomer párt!",
      },
      { t: "h", text: "Gyakorlati feladatok: propán, 2-metilpropán, 2-metilbután és aminosavak", ref: "08gy · 10–14. dia" },
      {
        t: "p",
        text: "A 8. gyakorlat 10–14. diái a butánnál egyszerűbb és bonyolultabb rendszereken gyakoroltatják a Newman-projekciót és a torziós energiagörbe felrajzolását. **Propánban** (Figure 3-9, 10. dia) egyetlen `C–C` kötés mentén 3 egyforma nyitott és 3 egyforma fedő állás váltakozik, a fedő állás gátja **`13,8 kJ/mol` (`3,3 kcal/mol`)** (2 db H/H + 1 db CH₃/H fedés; vagyis egy CH₃/H fedés kb. `1,2 kJ/mol`-lal magasabb, mint egy H/H fedés). A 14. dia biokémiai példaként két két-kiralitáscentrumos aminosav — a **`(2S,3R)-treonin`** és a **`(2S,3S)-izoleucin`** — Newman-projekcióját mutatja a `C2–C3` kötés mentén, szemléltetve, hogyan kerülik el a nagy térigényű oldalláncok (`–CH₃`, `–CH₂CH₃`, `–OH`, `–COO⁻`, `–NH₃⁺`) a fedő állást.",
      },
      {
        t: "example",
        title: "Gyakorlat Wade 3-11: A 2-metilpropán C1–C2 kötése körüli elfordulás (08gy · 10–11. dia)",
        steps: [
          "**1. Csoportok azonosítása:** A `CH₃–CH(CH₃)₂` molekulában az elülső `C1` szénhez 3 db `–H`, a hátulsó `C2` szénhez 2 db `–CH₃` és 1 db `–H` kapcsolódik.",
          "**2. Nyitott állások (`60°, 180°, 300°`):** Mivel az elülső szénen három egyforma hidrogén ül, mindhárom nyitott állás teljesen ekvivalens (0 kJ/mol alapvonal).",
          "**3. Fedő állások (`0°, 120°, 240°`):** Mindhárom fedő állásban pontosan 2 db `CH₃/H` fedés és 1 db `H/H` fedés lép fel → mindhárom energiagát azonos magasságú, kissé nagyobb a propán `13,8 kJ/mol`-os gátjánál (~15 kJ/mol).",
        ],
        answer: "Szabályos, 3 egyenlő völgyből és 3 egyenlő csúcsból álló szinuszszerű görbe (`120°`-os periódussal), amelynek amplitúdója nagyobb a propánénál (`>13,8 kJ/mol`).",
      },
      {
        t: "example",
        title: "Gyakorlat Wade 3-12: A 2-metilbután C2–C3 kötése körüli elfordulás (08gy · 12–13. dia)",
        steps: [
          "**1. Csoportok azonosítása:** A `(CH₃)₂CH–CH₂–CH₃` molekulában az elülső `C2`-n **két `–CH₃` és egy `–H`**, a hátulsó `C3`-on **egy `–CH₃` és két `–H`** áll.",
          "**2. Nyitott állások (konformerek):** Kétféle völgy létezik! A legstabilabb konformerben a hátsó `–CH₃` az elülső egyik `–CH₃` és a `–H` közé esik → csak **1 db gauche `CH₃/CH₃`** kölcsönhatás (két ilyen egyenértékű, tükörképi völgy van, pl. `60°` és `300°`). A harmadik nyitott állásban (`180°`) a hátsó `–CH₃` a két elülső `–CH₃` közé ékelődik → **2 db gauche `CH₃/CH₃`** kölcsönhatás (kb. `+3,8 kJ/mol`-lal magasabb lokális minimum).",
          "**3. Fedő állások (energiagátak):** Két egyenértékű **legmagasabb csúcsnál** (`0°`, `120°`) a hátsó `–CH₃` az elülső egyik `–CH₃`-at fedi → `1 db CH₃/CH₃ + 1 db CH₃/H + 1 db H/H` fedés. A harmadik, **alacsonyabb csúcsnál** (`240°`) a hátsó `–CH₃` az elülső `–H`-t fedi, a hátsó két `–H` pedig a két elülső `–CH₃`-at → `3 db CH₃/H` fedés (nincs `CH₃/CH₃` ütközés!).",
        ],
        answer: "A 2-metilbutánban nincs teljesen anti (gauche-mentes) állapot: a két egyenértékű 1-gauche konformer a globális minimum, a 2-gauche konformer a magasabb lokális minimum.",
      },
    ],
  },

  "nev-ciklohexan": {
    blocks: [
      { t: "h", text: "Gyűrűfeszülés és a cikloalkánok égéshői", ref: "Szerves ea · 80. dia" },
      {
        t: "p",
        text: "A cikloalkánok belső stabilitását közvetlenül mérhetjük az **égéshőjükkel**: ha egy gyűrűs molekula feszült, az égése során a normál kötésenergián túl a gyűrűfeszülésből származó többletenergia is felszabadul. Egy hosszú, feszülésmentes nyílt láncú alkánban egyetlen `–CH₂–` csoportra **`658,6 kJ/mol` (`157,4 kcal/mol`)** égéshő jut — minden ennél nagyobb érték közvetlenül a gyűrűfeszülést mutatja.",
      },
      {
        t: "table",
        head: ["Gyűrűméret", "Cikloalkán", "Moláris égéshő (kJ/mol)", "Égéshő / CH₂ (kJ/mol)", "Feszülés / CH₂ (kJ/mol)", "Teljes gyűrűfeszülés (kJ/mol)"],
        rows: [
          ["3", "ciklopropán", "2091 (499,8 kcal)", "697,1", "38,5 (9,2 kcal)", "115 (27,6 kcal)"],
          ["4", "ciklobután", "2744 (655,9 kcal)", "686,1", "27,5 (6,6 kcal)", "110 (26,3 kcal)"],
          ["5", "ciklopentán", "3320 (793,5 kcal)", "664,0", "5,4 (1,3 kcal)", "27 (6,5 kcal)"],
          ["6", "ciklohexán", "3951 (944,4 kcal)", "658,6", "0,0 (0,0 kcal)", "0,0 (0,0 kcal)"],
          ["7", "cikloheptán", "4637 (1108,2 kcal)", "662,4", "3,8 (0,9 kcal)", "27 (6,4 kcal)"],
          ["8", "ciklooktán", "5309 (1268,9 kcal)", "663,6", "5,1 (1,2 kcal)", "41 (9,7 kcal)"],
          ["referencia", "hosszú nyílt alkán", "—", "658,6 (157,4 kcal)", "0,0", "0,0"],
        ],
        caption: "Egyszerű cikloalkánok égéshői és gyűrűfeszülése (Szerves ea · 80. dia, Table 3-5).",
      },
      {
        t: "callout",
        kind: "why",
        text: "A gyűrűfeszülés két (nagyobb gyűrűkben három) fizikai forrásból ered: (1) **szögfeszülés** (Baeyer-feszülés), amikor a `C–C–C` kötésszög eltér az ideális `109,5°`-os tetraéderes szögtől; (2) **torziós feszülés** (Pitzer-feszülés), amikor a szomszédos `C–H` kötések fedő állásba kényszerülnek; (3) közepes gyűrűknél (`C₇–C₁₁`) a gyűrű belsejébe mutató hidrogének **transzannuláris sztérikus taszítása** — ezért nagyobb a ciklooktán feszülése (`41 kJ/mol`), mint a cikloheptáné (`27 kJ/mol`)!",
      },
      { t: "h", text: "Kis és öttagú gyűrűk téralkata: ciklopropán, ciklobután, ciklopentán", ref: "Szerves ea · 74–76. dia" },
      {
        t: "ul",
        items: [
          "**Ciklopropán (`C₃H₆`, 74. dia):** Három pont mindig egy síkot határoz meg, így a gyűrű mereven síkalkatú (`60°`-os belső szög, hatalmas szögfeszülés), ráadásul a Newman-projekció szerint **minden egyes `C–C` kötés mentén tökéletes fedő állásban** vannak a hidrogének. Ez magyarázza a `115 kJ/mol`-os óriási gyűrűfeszülést.",
          "**Ciklobután (`C₄H₈`, 75. dia):** Ha síkalkatú lenne, `90°`-os szöge mellett mind a 8 `C–H` kötés teljesen fedő lenne. Ehelyett a gyűrű **kissé meghajlik** (*slightly folded*), így a belső szög `88°`-ra csökken ugyan, de a hidrogének kilépnek a teljes fedésből (*not quite eclipsed*), csökkentve a torziós feszülést (összesen `110 kJ/mol`).",
          "**Ciklopentán (`C₅H₁₀`, 76. dia):** A szabályos ötszög szöge (`108°`) már nagyon közel áll a `109,5°`-hoz, de síkban 10 db fedő `C–H` kötése lenne. Ezért az egyik `–CH₂–` csoport kiemelkedik a többi négy síkjából (**„boríték” / envelope konformáció**), amivel a szomszédos kötések nyitott állásba kerülnek (`27 kJ/mol`). A kiemelkedő szénatom helye folyamatosan körbevándorol a gyűrűn (pszeudorotáció). **Biológiai jelentőség:** a nukleinsavakban (RNS, DNS) lévő **ribóz és dezoxiribóz** öttagú furanózgyűrűinek konformációja is ezen alapul!",
        ],
      },
      { t: "h", text: "A ciklohexán szék, kád és csavart kád konformációi", ref: "Szerves ea · 77–79. dia" },
      {
        t: "p",
        text: "A **ciklohexán** (`C₆H₁₂`) a természet legkedvezőbb telített gyűrűje: ha lapos hatszög lenne, `120°`-os belső szögei és 12 fedő hidrogénje feszülést okozna. Ehelyett **szék (chair) konformációba** hajlik (77. dia), ahol: (1) minden `C–C–C` kötésszög pontosan **`109,5°`** (zéró szögfeszülés), és (2) a Newman-projekcióban a párhuzamos „ülés” kötések mentén nézve **minden egyes kötés tökéletesen nyitott (staggered) állású** (zéró torziós feszülés) → teljes gyűrűfeszülés = **`0,0 kJ/mol`**! **Biológiai jelentőség:** a hattagú gyűrűt alkotó cukrok (pl. **glükóz** piranózgyűrűje) térszerkezetét a ciklohexán szék konformációja szabja meg.",
      },
      {
        t: "p",
        text: "A **kád (boat) konformáció** (78. dia) kötésszögei szintén közel tetraéderesek, mégis **`29 kJ/mol` (`6,9 kcal/mol`)**-lal magasabb energiájú a széknél két okból: (1) a két oldalsó `C–C` kötés mentén a `C–H` kötések **fedő állásban** vannak (torziós feszülés), és (2) a kád két végén (C1 és C4) befelé néző két **„zászlórúd” (*flagpole*) hidrogén** egymásba ütközik (sztérikus taszítás). Ha a kád enyhén megcsavarodik (**csavart kád / *twist-boat***), a flagpole hidrogének eltávolodnak és a fedés is csökken, így az energia **`23 kJ/mol` (`5,5 kcal/mol`)**-ra süllyed (lokális minimum!).",
      },
      {
        t: "mono",
        lines: [
          "Ciklohexán gyűrűátfordulásának energiaprofilja (Szerves ea · 79. dia):",
          "  Szék (0 kJ/mol)  -->  Félszék (42 kJ/mol, 10 kcal/mol)  -->  Csavart kád (23 kJ/mol, 5,5 kcal/mol)",
          "  -->  Kád (29 kJ/mol, 6,9 kcal/mol)  -->  Csavart kád (23 kJ/mol)  -->  Félszék (42 kJ/mol)  -->  Fordított szék (0 kJ/mol)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A szék → szék átfordulás legmagasabb energiagátja a **félszék (*half-chair*)** átmeneti állapot (**`42 kJ/mol` = `10 kcal/mol`**), amelyben 5 szénatom kénytelen közel egy síkba kerülni, egyszerre okozva szög- és torziós feszülést. Ez a `42 kJ/mol`-os gát szobahőmérsékleten olyan gyorsan leküzdhető (~10⁵ átfordulás másodpercenként), hogy a ciklohexán két szék konformere villámgyors egyensúlyban van.",
      },
      { t: "h", text: "Axiális és ekvatoriális kötések, gyűrűátfordulás", ref: "Szerves ea · 81–82. dia" },
      {
        t: "p",
        text: "A szék konformáció 12 darab `C–H` kötése két, geometriailag élesen elkülönülő 6-os csoportra oszlik (81. dia):",
      },
      {
        t: "ul",
        items: [
          "**6 axiális (ax) kötés:** a gyűrű tengelyével párhuzamosan, függőlegesen állnak — 3 felfelé (C1, C3, C5) és 3 lefelé (C2, C4, C6), körben szigorúan váltakozva (fel–le–fel–le–fel–le).",
          "**6 ekvatoriális (ekv) kötés:** a gyűrű „egyenlítője” mentén kifelé, ferdén mutatnak; mindegyik ellentétes irányba dől a saját szénatomja axiális kötéséhez képest (ahol az ax függőlegesen **fel** mutat, ott az ekv enyhén **lefelé** dől; ahol az ax **le**, ott az ekv enyhén **felfelé**).",
          "**Gyűrűátfordulás (*ring-flip*, 82. dia):** a szék egyik csúcsát lehajtva, a szemköztit felhajtva a másik szék konformerbe jutunk. Ennek során **minden axiális kötés ekvatoriálissá alakul, és minden ekvatoriális kötés axiálissá válik**! Viszont a felfelé mutató kötések továbbra is felfelé (a gyűrű felső oldalán), a lefelé mutatók pedig továbbra is lefelé maradnak — tehát a **cisz/transz viszony NEM változik**!",
        ],
      },
      { t: "h", text: "Metilciklohexán és az 1,3-diaxiális taszítás fizikai magyarázata", ref: "Szerves ea · 82–84. dia" },
      {
        t: "p",
        text: "Egyetlen szubsztituens esetén — például **metilciklohexánban** (82–84. dia) — a két szék konformer már **nem egyenlő energiájú**: az **ekvatoriális** metilcsoportot tartalmazó szék **`7,1 kJ/mol` (`1,7 kcal/mol`)**-lal stabilabb az axiálisnál, ezért szobahőmérsékleten az egyensúlyi keverék ~95%-át az ekvatoriális konformer adja.",
      },
      {
        t: "callout",
        kind: "why",
        text: "A 83. dia Newman-projekciói kristálytisztán megadják a fizikai okot: ha a metilcsoport **axiális**, akkor a `C1–C2` és a `C1–C6` kötések mentén nézve **két szomszédos gyűrű-metiléncsoporttal (`C3` és `C5`) is gauche (`60°`) állásba kerül**! Ez térben pontosan az **1,3-diaxiális sztérikus taszítás** az axiális metil és a C3, C5 szénatomok azonos oldalra néző axiális hidrogénjei között (2 × 3,8 kJ/mol ≈ 7,6 kJ/mol, mért érték `7,1 kJ/mol`). Ezzel szemben az **ekvatoriális** metilcsoport **anti (`180°`)** állásban van a gyűrű metiléncsoportjaihoz képest, így mentes a sztérikus taszítástól.",
      },
      { t: "h", text: "Diszubsztituált ciklohexánok és a csavart kád esete", ref: "Szerves ea · 84–85. dia" },
      {
        t: "p",
        text: "Két vagy több szubsztituens esetén a legstabilabb szék konformer mindig az, amelyikben **a legtöbb — és különösen a legnagyobb térigényű — csoport ekvatoriális helyzetben** áll (84. dia). Két szubsztituens cisz/transz viszonya egyértelműen meghatározza, hogy milyen axiális/ekvatoriális kombinációk lehetségesek:",
      },
      {
        t: "table",
        head: ["Helyzet a gyűrűn", "cisz (mindkettő fel, vagy mindkettő le)", "transz (egyik fel, másik le)"],
        rows: [
          ["1,2-diszubsztituált", "ax, ekv ⇌ ekv, ax (azonos csoportoknál egyforma energia!)", "ekv, ekv (stabilabb) ⇌ ax, ax"],
          ["1,3-diszubsztituált", "ekv, ekv (stabilabb) ⇌ ax, ax", "ax, ekv ⇌ ekv, ax"],
          ["1,4-diszubsztituált", "ax, ekv ⇌ ekv, ax", "ekv, ekv (stabilabb) ⇌ ax, ax"],
        ],
        caption: "Diszubsztituált ciklohexánok cisz/transz és axiális/ekvatoriális összefüggései (Szerves ea · 84–85. dia).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Soha ne keverd össze a **cisz/transz** és az **axiális/ekvatoriális** fogalmakat! A `cisz` kizárólag azt jelenti, hogy mindkét szubsztituens a gyűrű *ugyanazon oldalán* (mindkettő felfelé vagy mindkettő lefelé) áll. Ez 1,3-helyzetben lehet `ekv, ekv`, de 1,2- és 1,4-helyzetben `cisz` esetén kötelezően **az egyik axiális, a másik ekvatoriális**! További különleges eset (85. dia): **nagyon nagy térigényű csoportoknál** (pl. `transz-1,3-di-terc-butilciklohexán` vagy `cisz-1,4-di-terc-butilciklohexán`), ahol mindkét szék konformerben az egyik hatalmas *terc*-butilcsoport axiális pozícióba kényszerülne, a gyűrű inkább **csavart kád (*twist-boat*) konformációba** fordul, mert abban mindkét *terc*-butil elkerülheti az 1,3-diaxiális ütközést!",
      },
      {
        t: "example",
        title: "Stabilabb szék konformer meghatározása: transz-1,3-dimetil- vs cisz-1,3-dimetilciklohexán (Szerves ea · 84–85. dia)",
        steps: [
          "**1. `cisz-1,3-dimetilciklohexán`:** A C1 és C3 csúcsok szimmetrikusan ugyanolyan állásúak (mindkettőnél az ax felfelé, az ekv enyhén lefelé mutat). Mivel a két metil `cisz` (pl. mindkettő lefelé), az egyik székben **mindkettő ekvatoriális (`ekv, ekv`)**, gyűrűátfordulás után pedig **mindkettő axiális (`ax, ax`)**. A diekvatoriális forma sokkal stabilabb (az `ax, ax` formában a két metil még egymással is 1,3-diaxiális taszításba lép!).",
          "**2. `cisz-1,2-dimetilciklohexán` (85. dia):** C1-en ax = fel, ekv = le; C2-n ax = le, ekv = fel. Ha mindkettő felfelé mutat (`cisz`), akkor C1-en axiális, C2-n ekvatoriális (`ax, ekv`). Gyűrűátfordulás után C1 ekvatoriális, C2 axiális (`ekv, ax`). Mivel a két csoport azonos, a két szék konformer **pontosan azonos energiájú** (50:50 arány).",
        ],
        answer: "cisz-1,3-dimetilciklohexánnál a diekvatoriális szék dominál; cisz-1,2-dimetilciklohexánnál a két szék konformer egyforma energiájú.",
      },
      {
        t: "example",
        title: "Különböző méretű csoportok: cisz-1-terc-butil-4-metilciklohexán (Szerves ea · 84–85. dia)",
        steps: [
          "**1. Pozíciók elemzése:** 1,4-cisz elrendeződésben (mindkét csoport felfelé) az egyik székben `C1-ax (t-Bu), C4-ekv (Me)`, a gyűrűátfordulás utáni másik székben `C1-ekv (t-Bu), C4-ax (Me)` állás adódik.",
          "**2. Térigények összevetése:** Az axiális metilcsoport energiabüntetése `7,1 kJ/mol`, míg a gömbszerű, hatalmas *terc*-butilcsoporté `>20 kJ/mol` (mivel egyik metilje elkerülhetetlenül a gyűrű belseje felé ütközik a C3/C5 axiális hidrogénekkel).",
          "**3. Konformációs zár:** A *terc*-butilcsoport gyakorlatilag „lehorgonyozza” a gyűrűt abba a szék konformációba, amelyben ő **ekvatoriális**, a kisebb metilcsoport pedig kénytelen **axiális** helyzetet felvenni.",
        ],
        answer: "A domináns (>99%) szék konformerben a C1 *terc*-butil ekvatoriális, a C4 metil axiális helyzetben van.",
      },
    ],
  },
};
