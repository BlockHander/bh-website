// Kémiailag ellenőrzött adatkészletek a 7 interaktív tanulólaborhoz

export const LABS_DATA = {
  // Labor 1: SMILES ↔ IUPAC ↔ Funkciós csoport dekódoló (Bevezetés + Nevezéktan)
  smilesLibrary: [
    {
      id: "alanin",
      nameHu: "2-aminopropánsav (alanin)",
      smiles: "NC(C)C(=O)O",
      altSmiles: ["CC(N)C(=O)O", "O=C(O)C(C)N"],
      formula: "C3H7NO2",
      dbe: 1,
      groups: ["Primer aminocsoport (-NH2)", "Karboxilcsoport (-COOH)"],
      breakdown: [
        "N → terminális -NH2 csoport",
        "C(C) → α-CH szénatom metil elágazással (-CH3) a zárójelben",
        "C(=O)O → a zárójel után a főlánc folytatódik a karboxilcsoporttal (-COOH)"
      ],
      trap: "Vigyázz: az C(=O)O nem éter és nem külön keton+alkohol, hanem EGY karboxilcsoport!",
      svgNodes: [
        { x: 45, y: 80, label: "H2N" },
        { x: 115, y: 80, label: "CH" },
        { x: 115, y: 30, label: "CH3" },
        { x: 190, y: 80, label: "C" },
        { x: 190, y: 30, label: "O" },
        { x: 255, y: 110, label: "OH" }
      ],
      svgBonds: [[0,1,1],[1,2,1],[1,3,1],[3,4,2],[3,5,1]]
    },
    {
      id: "3-metilhexan",
      nameHu: "3-metilhexán",
      smiles: "CC(CC)CCC",
      altSmiles: ["CCC(C)CCC", "CCCC(C)CC"],
      formula: "C7H16",
      dbe: 0,
      groups: ["Telített szénváz (alkán)"],
      breakdown: [
        "CC → első két szénatom (C1–C2)",
        "(CC) → 2 szénatomos etil-elágazás a 2. atomon",
        "CCC → további 3 szénatom a főágon — összekötve az etil-ággal a leghosszabb lánc 6 szén (hexán)!"
      ],
      trap: "Klasszikus ZH-csapda: a '2-etilpentán' helytelen név ugyanerre a molekulára! A leghosszabb lánc 6 szénatomos → 3-metilhexán.",
      svgNodes: [
        { x: 40, y: 100, label: "CH3" },
        { x: 95, y: 70, label: "CH" },
        { x: 95, y: 25, label: "CH3" },
        { x: 150, y: 100, label: "CH2" },
        { x: 205, y: 70, label: "CH2" },
        { x: 260, y: 100, label: "CH2" },
        { x: 315, y: 70, label: "CH3" }
      ],
      svgBonds: [[0,1,1],[1,2,1],[1,3,1],[3,4,1],[4,5,1],[5,6,1]]
    },
    {
      id: "izobutansav",
      nameHu: "2-metilpropánsav (izobutánsav)",
      smiles: "CC(C)C(=O)O",
      altSmiles: ["O=C(O)C(C)C"],
      formula: "C4H8O2",
      dbe: 1,
      groups: ["Karboxilcsoport (-COOH)"],
      breakdown: [
        "CC(C) → 3 szénatomos lánc a 2-es helyen metil elágazással",
        "C(=O)O → terminális karboxilcsoport (C1 prioritás a számozásban)"
      ],
      trap: "A számozás mindig a karboxil szénatomjától indul (1-es), így az elágazás a 2-es szénre esik.",
      svgNodes: [
        { x: 45, y: 40, label: "CH3" },
        { x: 105, y: 80, label: "CH" },
        { x: 45, y: 120, label: "CH3" },
        { x: 180, y: 80, label: "C" },
        { x: 180, y: 30, label: "O" },
        { x: 250, y: 110, label: "OH" }
      ],
      svgBonds: [[0,1,1],[2,1,1],[1,3,1],[3,4,2],[3,5,1]]
    },
    {
      id: "etil-acetat",
      nameHu: "etil-acetát (etil-etanoát)",
      smiles: "CC(=O)OCC",
      altSmiles: ["CCOC(=O)C", "O=C(C)OCC"],
      formula: "C4H8O2",
      dbe: 1,
      groups: ["Észtercsoport (-COO-)"],
      breakdown: [
        "CC(=O) → acetilrész (CH3–C=O)",
        "O → észter-hídoxigén",
        "CC → etilcsoport az oxigénen"
      ],
      trap: "Konstitúciós izomerje a metil-propionátnak (CCC(=O)OC) és az izobutánsavnak (CC(C)C(=O)O)!",
      svgNodes: [
        { x: 40, y: 90, label: "CH3" },
        { x: 105, y: 90, label: "C" },
        { x: 105, y: 35, label: "O" },
        { x: 170, y: 90, label: "O" },
        { x: 235, y: 90, label: "CH2" },
        { x: 300, y: 90, label: "CH3" }
      ],
      svgBonds: [[0,1,1],[1,2,2],[1,3,1],[3,4,1],[4,5,1]]
    },
    {
      id: "acetamid",
      nameHu: "etánamid (acetamid)",
      smiles: "CC(=O)N",
      altSmiles: ["NC(=O)C"],
      formula: "C2H5NO",
      dbe: 1,
      groups: ["Primer amidcsoport (-CONH2)"],
      breakdown: [
        "CC(=O) → acetilrész",
        "N → a karbonil szénatomhoz közvetlenül kapcsolódó -NH2 (rezonanciastabilizált, nagyon gyenge bázis!)"
      ],
      trap: "Az amid N nemkötő párja konjugálódik a C=O kötéssel (C–N részleges kettős kötés karakter) → sokkal kevésbé bázisos, mint egy amin!",
      svgNodes: [
        { x: 55, y: 90, label: "CH3" },
        { x: 135, y: 90, label: "C" },
        { x: 135, y: 35, label: "O" },
        { x: 215, y: 90, label: "NH2" }
      ],
      svgBonds: [[0,1,1],[1,2,2],[1,3,1]]
    },
    {
      id: "cianoanizol",
      nameHu: "3-cianoanizol (3-metoxibenzonitril)",
      smiles: "COc1cccc(C#N)c1",
      altSmiles: ["COc(c1)cccc1C#N"],
      formula: "C8H7NO",
      dbe: 6,
      groups: ["Aromás gyűrű", "Éter (metoxi -OCH3)", "Nitril (-C≡N)"],
      breakdown: [
        "CO → metoxicsoport (CH3O–)",
        "c1cccc(...)c1 → kisbetűs aromás benzolgyűrű 1-es gyűrűzárással",
        "(C#N) → a 3-as (meta) helyzetben hármas kötésű nitril elágazás"
      ],
      trap: "Kisbetűs `c` a SMILES-ben mindig sp² aromás szénatomot jelöl!",
      svgNodes: [
        { x: 40, y: 75, label: "CH3O" },
        { x: 110, y: 75, label: "Ar1" },
        { x: 155, y: 40, label: "Ar2" },
        { x: 215, y: 40, label: "Ar3" },
        { x: 215, y: 110, label: "Ar4" },
        { x: 155, y: 110, label: "Ar5" },
        { x: 285, y: 40, label: "C≡N" }
      ],
      svgBonds: [[0,1,1],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,1,1],[3,6,1]]
    },
    {
      id: "ciklobutilnonan",
      nameHu: "4-ciklobutilnonán",
      smiles: "CCCC(C1CCC1)CCCCC",
      altSmiles: ["CCCCCC(C1CCC1)CCC"],
      formula: "C13H26",
      dbe: 1,
      groups: ["Alkán főlánc (9 C)", "Cikloalkán gyűrű (4 C szubsztituens)"],
      breakdown: [
        "CCCC → 4 szénatomos szakasz",
        "(C1CCC1) → a 4-es szénhez kapcsolódó 4-tagú ciklobutil gyűrű",
        "CCCCC → még 5 szénatom → összesen 9 szénatomos főlánc (nonán), nagyobb mint a 4-tagú gyűrű, ezért a gyűrű a szubsztituens!"
      ],
      trap: "Mindig hasonlítsd össze a nyílt lánc és a gyűrű szénatomszámát: itt 9 > 4, ezért nonán a főlánc!",
      svgNodes: [
        { x: 35, y: 95, label: "C1-C3" },
        { x: 120, y: 95, label: "C4(CH)" },
        { x: 120, y: 40, label: "Ciklo-C4" },
        { x: 205, y: 95, label: "C5-C9" }
      ],
      svgBonds: [[0,1,1],[1,2,1],[1,3,1]]
    },
    {
      id: "kuban",
      nameHu: "kubán (pentaciklo[4.2.0.0^{2,5}.0^{3,8}.0^{4,7}]oktán)",
      smiles: "C12C3C4C1C5C4C3C25",
      altSmiles: ["C12C3C4C1C1C2C3C41"],
      formula: "C8H8",
      dbe: 5,
      groups: ["Policiklusos feszült szénhidrogén"],
      breakdown: [
        "Nyolc C-atom egymás után, több többszörös gyűrűzárási számmal (1..5)",
        "C12 → egyszerre nyitja az 1-es és 2-es gyűrűt",
        "C25 → egy szénatomon két gyűrű is záródhat (számjegyek közvetlenül egymás mellett)"
      ],
      trap: "A 'C25' NEM 25-ös sorszámú gyűrű, hanem a 2-es ÉS az 5-ös gyűrűzárás jelölése (>9-nél %-kal jelölnénk, pl. %10)!",
      svgNodes: [
        { x: 95, y: 45, label: "C1" },
        { x: 185, y: 45, label: "C2" },
        { x: 185, y: 115, label: "C3" },
        { x: 95, y: 115, label: "C4" },
        { x: 125, y: 25, label: "C5" },
        { x: 215, y: 25, label: "C6" },
        { x: 215, y: 95, label: "C7" },
        { x: 125, y: 95, label: "C8" }
      ],
      svgBonds: [[0,1,1],[1,2,1],[2,3,1],[3,0,1],[4,5,1],[5,6,1],[6,7,1],[7,4,1],[0,4,1],[1,5,1],[2,6,1],[3,7,1]]
    }
  ],

  // Labor 2: Konformációk — Bután diéderes energia & Ciklohexán szék átfordulás
  conformerLab: {
    butaneCurve: [
      { angle: 0, energy: 21.0, nameHu: "Szin-periplanáris (teljesen fedő)", type: "Eclipsed (max)", isStable: false, note: "A két nagy -CH3 csoport pontosan fedi egymást → maximális sztérikus és torziós taszítás (~21 kJ/mol).", stereoRelation: "Nem konformer (energiacsúcs / átmeneti állapot)" },
      { angle: 60, energy: 3.8, nameHu: "+Szin-klinális (+gauche)", type: "Staggered (lokális min)", isStable: true, note: "Nyitott állás, de a két -CH3 egymás mellett 60°-ban van → enyhe gauche sztérikus feszülés (3,8 kJ/mol).", stereoRelation: "Konformációs enantiomerje a 300° (−gauche) formának!" },
      { angle: 120, energy: 15.0, nameHu: "Antiklinális (fedő)", type: "Eclipsed (lokális max)", isStable: false, note: "Mindkét -CH3 egy-egy H-atomot fed → torziós feszülés (~15 kJ/mol).", stereoRelation: "Energiacsúcs" },
      { angle: 180, energy: 0.0, nameHu: "Anti-periplanáris (anti)", type: "Staggered (globális min)", isStable: true, note: "A két -CH3 egymással ellentétesen 180°-ban áll → nulla torziós és minimális sztérikus taszítás (0 kJ/mol).", stereoRelation: "Konformációs diasztereomerje a gauche formáknak!" },
      { angle: 240, energy: 15.0, nameHu: "Antiklinális (fedő)", type: "Eclipsed (lokális max)", isStable: false, note: "A 120°-os fedő állás tükörképe (~15 kJ/mol).", stereoRelation: "Energiacsúcs" },
      { angle: 300, energy: 3.8, nameHu: "−Szin-klinális (−gauche)", type: "Staggered (lokális min)", isStable: true, note: "Nyitott gauche állás (3,8 kJ/mol).", stereoRelation: "Konformációs enantiomerje a 60° (+gauche) formának!" },
      { angle: 360, energy: 21.0, nameHu: "Szin-periplanáris (teljesen fedő)", type: "Eclipsed (max)", isStable: false, note: "Visszaérünk a 0°-os energiMaximumba (~21 kJ/mol).", stereoRelation: "Energiacsúcs" }
    ],
    cyclohexanePresets: [
      {
        id: "metil",
        nameHu: "Metilciklohexán",
        c1: "CH3",
        c4: "H",
        relation: "Monoszubsztituált",
        deltaG: "7,1 kJ/mol",
        eqRatio: "~95% ekvatoriális / 5% axiális",
        why: "Axiális helyzetben a metilcsoport két axiális H-val (C3 és C5) 1,3-diaxiális sztérikus taszításba kerül (≈ 2 gauche bután-kölcsönhatás); ekvatoriálisan kifelé, anti állásban néz."
      },
      {
        id: "tbu",
        nameHu: "terc-Butilciklohexán",
        c1: "t-Bu",
        c4: "H",
        relation: "Konformációs zár",
        deltaG: "20,5 kJ/mol",
        eqRatio: ">99,99% ekvatoriális",
        why: "A hatalmas -(CH3)3 csoport 1,3-diaxiális taszítása olyan óriási (~20 kJ/mol), hogy gyakorlatilag rögzíti a gyűrűt az ekvatoriális konformerben."
      },
      {
        id: "cisz-1-4",
        nameHu: "cisz-1-terc-butil-4-metilciklohexán",
        c1: "t-Bu",
        c4: "CH3",
        relation: "cisz (mindkettő fel)",
        deltaG: "13,4 kJ/mol (különbség)",
        eqRatio: ">99% (t-Bu ekvatoriális + CH3 axiális)",
        why: "Cisz 1,4-helyzetben az egyik szubsztituens szükségszerűen axiális, a másik ekvatoriális! Mivel a t-Bu igénye sokkal nagyobb (20,5 vs 7,1 kJ/mol), a t-Bu nyer és ekvatoriálisba kerül, a metil pedig axiális marad."
      },
      {
        id: "transz-1-4",
        nameHu: "transz-1-terc-butil-4-metilciklohexán",
        c1: "t-Bu",
        c4: "CH3 (transz)",
        relation: "transz (ellentétes oldal)",
        deltaG: "27,6 kJ/mol (különbség)",
        eqRatio: ">99,99% (mindkettő ekvatoriális!)",
        why: "Transz 1,4-elrendezésben az egyik konformernél MINDKÉT csoport ekvatoriális (maximális stabilitás), átfordulás után pedig MINDKETTŐ axiális lenne!"
      }
    ]
  },

  // Labor 3: CIP R/S & Sztereokémia műhely
  cipMolecules: [
    {
      id: "kloretanol",
      nameHu: "(S)-1-klóretanol",
      sourceRef: "09gy, 2. dia",
      groups: [
        { pos: "Jobb", label: "-Cl", zDesc: "Z(Cl) = 17 → 1. prioritás", priority: 1 },
        { pos: "Bal", label: "-OH", zDesc: "Z(O) = 8 → 2. prioritás", priority: 2 },
        { pos: "Fent", label: "-CH3", zDesc: "Z(C) = 6 → 3. prioritás", priority: 3 },
        { pos: "Hátul (vonalkázott)", label: "-H", zDesc: "Z(H) = 1 → 4. prioritás", priority: 4 }
      ],
      rotationDir: "Óramutatóval ellentétes (1→2→3)",
      hLocation: "hátul",
      config: "S",
      explanation: "A közvetlenül kapcsolódó atomok rendszáma: Cl (17) > O (8) > C (6) > H (1). A 4-es (-H) már hátul van, az 1→2→3 irány balra (óramutatóval ellentétes) fordul → S konfiguráció."
    },
    {
      id: "l-alanin",
      nameHu: "L-Alanin ((S)-2-aminopropánsav)",
      sourceRef: "16_Szerves_ea & 09gy",
      groups: [
        { pos: "Bal (vízszintes Fischer)", label: "-NH2", zDesc: "Z(N) = 7 → 1. prioritás", priority: 1 },
        { pos: "Fent (függőleges Fischer)", label: "-COOH", zDesc: "C(O,O,O) → 2. prioritás", priority: 2 },
        { pos: "Lent (függőleges Fischer)", label: "-CH3", zDesc: "C(H,H,H) → 3. prioritás", priority: 3 },
        { pos: "Jobb (vízszintes Fischer)", label: "-H", zDesc: "Z(H) = 1 → 4. prioritás", priority: 4 }
      ],
      rotationDir: "Óramutatóval egyező (1→2→3), DE a H vízszintes (előre mutat) → megfordul!",
      hLocation: "elöl (vízszintes)",
      config: "S",
      explanation: "VCR-szabály Fischer-projekcióban: mivel a 4-es csoport (-H) vízszintesen áll (felénk néz!), a látszólagos óramutató-irányt meg kell fordítani (HCS: Horizontal-Clockwise = S)."
    },
    {
      id: "l-cisztein",
      nameHu: "L-Cisztein ((R)-2-amino-3-szulfanilpropánsav)",
      sourceRef: "Szerves ea 184. dia",
      groups: [
        { pos: "Bal (vízszintes Fischer)", label: "-NH2", zDesc: "Z(N) = 7 → 1. prioritás", priority: 1 },
        { pos: "Lent (függőleges Fischer)", label: "-CH2SH", zDesc: "C(S,H,H) ahol Z(S)=16 > Z(O)=8! → 2. prioritás", priority: 2 },
        { pos: "Fent (függőleges Fischer)", label: "-COOH", zDesc: "C(O,O,O) ahol Z(O)=8 → 3. prioritás", priority: 3 },
        { pos: "Jobb (vízszintes Fischer)", label: "-H", zDesc: "Z(H) = 1 → 4. prioritás", priority: 4 }
      ],
      rotationDir: "Óramutatóval ellentétes (1→2→3), DE a H vízszintes → megfordul!",
      hLocation: "elöl (vízszintes)",
      config: "R",
      explanation: "A cisztein híres vizsgacsapda! Mind a -COOH, mind a -CH2SH szénatommal kötődik, de a második szférában a kénatom (Z=16) nagyobb az oxigénnél (Z=8). Ezért -CH2SH megelőzi a -COOH-t, így ugyanabban az L-térállásban az abszolút konfiguráció (R)!"
    },
    {
      id: "d-glukoz-c1",
      nameHu: "β-D-glükopiranóz C1 (anomér centrum)",
      sourceRef: "09gy, 8–9. dia",
      groups: [
        { pos: "Gyűrű-O (C5 felé)", label: "-O-C5", zDesc: "O(C) → 1. prioritás", priority: 1 },
        { pos: "Ekvatoriális", label: "-OH", zDesc: "O(H) → 2. prioritás", priority: 2 },
        { pos: "Gyűrű-C2", label: "-C2H(OH)", zDesc: "C(O,C,H) → 3. prioritás", priority: 3 },
        { pos: "Axiális", label: "-H", zDesc: "Z(H) = 1 → 4. prioritás", priority: 4 }
      ],
      rotationDir: "Óramutatóval egyező (H hátul/alul)",
      hLocation: "hátul",
      config: "R",
      explanation: "A C1 anomér szénatomhoz két oxigén kapcsolódik: a gyűrűoxigénhez még egy szénatom (C5) kötődik, az -OH-hoz csak H → a gyűrűoxigén nyeri az 1-es prioritást! β-D-glükózban a C1 konfigurációja R."
    }
  ],

  // Labor 4: Hückel 4n+2 & Frost-kör & Heterociklus elemző
  huckelRings: [
    { id: "benzol", nameHu: "Benzol", formula: "C6H6", vertices: 6, piElectrons: 6, cyclicConjugated: true, planar: true, classification: "Aromás", rule: "4n + 2 (n = 1)", pKaOrNote: "C–C kötés mind 1,40 Å; rezonanciaenergia ~36 kcal/mol; Frost-körben minden kötő MO zárt héjon tele van.", vertexDownFrost: true },
    { id: "ciklobutadien", nameHu: "1,3-Ciklobutadién", formula: "C4H4", vertices: 4, piElectrons: 4, cyclicConjugated: true, planar: true, classification: "Antiaromás", rule: "4n (n = 1)", pKaOrNote: "Frost-körben 2 degenerált nemkötő MO-ra jut 2 elektron → extrém instabil, téglalappá torzul (1,33 vs 1,56 Å).", vertexDownFrost: true },
    { id: "ciklopentadienid", nameHu: "Ciklopentadienid-anion", formula: "C5H5⁻", vertices: 5, piElectrons: 6, cyclicConjugated: true, planar: true, classification: "Aromás", rule: "4n + 2 (n = 1)", pKaOrNote: "A ciklopentadién kiemelkedően erős sav (pKa ≈ 16!), mert egy proton leadásával az sp³ CH2 átalakul és zárt 6π aromás anion jön létre.", vertexDownFrost: true },
    { id: "tropilium", nameHu: "Tropilium-kation (cikloheptatrienilium)", formula: "C7H7⁺", vertices: 7, piElectrons: 6, cyclicConjugated: true, planar: true, classification: "Aromás", rule: "4n + 2 (n = 1)", pKaOrNote: "A pozitív töltésű üres p-pálya zárja a konjugációt 6π elektronnal → vízben is stabilis sóként izolálható!", vertexDownFrost: true },
    { id: "cot", nameHu: "Ciklooktatetraén (COT)", formula: "C8H8", vertices: 8, piElectrons: 8, cyclicConjugated: true, planar: false, classification: "Nemaromás (kád alak)", rule: "4n (n = 2) planárisan antiaromás lenne → kimenekül!", pKaOrNote: "Planárisan 8π elektronnal antiaromás lenne, ezért kád (nem planáris) alakba hajlik és lokalizált kettős kötései vannak (1,33 és 1,46 Å). 2 Na-mal redukálva 10π aromás dianionná alakul!", vertexDownFrost: true },
    { id: "piridin", nameHu: "Piridin", formula: "C5H5N", vertices: 6, piElectrons: 6, cyclicConjugated: true, planar: true, classification: "Aromás (bázisos N)", rule: "4n + 2 (n = 1)", pKaOrNote: "Heteroannulén (izoelektronos a benzollal). A N az aromás π-szextettbe 1 p_z elektront ad, a NEMKÖTŐ elektronpárja kifelé mutató sp² pályán ül → protonálható, bázisos!", vertexDownFrost: true },
    { id: "pirrol", nameHu: "Pirrol", formula: "C4H5N", vertices: 5, piElectrons: 6, cyclicConjugated: true, planar: true, classification: "Aromás (nagyon gyenge bázis)", rule: "4n + 2 (n = 1)", pKaOrNote: "A 4 szén 4π elektronja mellé a N-atom BEADJA a nemkötő elektronpárját a gyűrű π-szextettjébe! Ezért ha protonálódna, megszűnne az aromaticitása → alig bázisos!", vertexDownFrost: true },
    { id: "imidazol", nameHu: "Imidazol", formula: "C3H4N2", vertices: 5, piElectrons: 6, cyclicConjugated: true, planar: true, classification: "Aromás (1 bázisos + 1 nem bázisos N)", rule: "4n + 2 (n = 1)", pKaOrNote: "A két nitrogén eltérő: az NH pirrol-típusú (2 e⁻ a gyűrűben), a =N– piridin-típusú (sp² nemkötő pár szabad → ez protonálódik, fontos hisztidin oldallánc!).", vertexDownFrost: true }
  ],

  // Labor 5: Aminosav ikerion & DNS/RNS szerkezet
  aminoAcids: [
    { id: "ala", nameHu: "Alanin (Ala)", group: "Semleges (apoláris)", pKa1: 2.34, pKa2: 9.69, pKaR: null, pI: 6.01, sideChain: "-CH3", note: "Tipikus neutrális α-aminosav: pH 3 és 9 között szinte 100%-ban az ikerionos (H3N⁺–CH(CH3)–COO⁻) forma uralkodik." },
    { id: "asp", nameHu: "Aszparaginsav (Asp)", group: "Savas oldallánc", pKa1: 1.88, pKa2: 9.60, pKaR: 3.65, pI: 2.77, sideChain: "-CH2COOH", note: "Két karboxilcsoportja miatt erősen savas a pI ≈ 2,77! pH 7-en nettó −1 töltésű (mindkét -COOH deprotonált)." },
    { id: "lys", nameHu: "Lizin (Lys)", group: "Bázisos oldallánc", pKa1: 2.18, pKa2: 8.95, pKaR: 10.53, pI: 9.74, sideChain: "-(CH2)4NH2", note: "Két aminocsoportja miatt lúgos a pI ≈ 9,74! pH 7-en nettó +1 töltésű (mindkét -NH2 protonált)." },
    { id: "cys", nameHu: "Cisztein (Cys)", group: "Tiolcsoportos (poláris)", pKa1: 1.96, pKa2: 10.28, pKaR: 8.18, pI: 5.07, sideChain: "-CH2SH", note: "Oxidációval két ciszteinből diszulfidhíd (–S–S–, cisztin) alakul ki, ami kovalensen stabilizálja a fehérjék tercier szerkezetét." }
  ],

  // Labor 6: Reakciókinetika & Mechanizmus (SN2, SN1, E2, E1, Kinetikus vs Termodinamikus)
  reactionProfiles: [
    {
      id: "sn2",
      title: "SN2 · Bimolekuláris nukleofil szubsztitúció",
      rateLaw: "v = k · [RX] · [Nu⁻]",
      order: "Másodrendű (egy elemi lépés)",
      stereo: "100% Walden-inverzió (hátoldali támadás)",
      favoredBy: "CH3–X > primer > szekunder (tercier NEM!), erős nukleofil (OH⁻, CN⁻, HS⁻, I⁻), poláris aprotikus oldószer (aceton, DMSO)",
      points: [[0, 32], [50, 78], [100, 14]], // x%, y(E%)
      labels: [{ x: 50, y: 84, text: "TS [HO···C···Br]⁻" }, { x: 10, y: 24, text: "RX + Nu⁻" }, { x: 86, y: 8, text: "RNu + X⁻" }],
      explanation: "Egyetlen átmeneti állapoton át halad: amint a nukleofil hátulról támad, a távozó csoport egyidejűleg hasad le. Nincs köztitermék (intermedier), ezért mindkét koncentráció szerepel a sebességi egyenletben."
    },
    {
      id: "sn1",
      title: "SN1 · Monomolekuláris nukleofil szubsztitúció",
      rateLaw: "v = k · [RX]",
      order: "Elsőrendű (két lépés; 1. a sebességmeghatározó)",
      stereo: "Racemát képződés (~50:50)",
      favoredBy: "Tercier >> szekunder (primer NEM!), gyenge nukleofil/szolvolízis (H2O, CH3OH), jó távozó csoport (I > Br > Cl), poláris protikus oldószer",
      points: [[0, 34], [34, 85], [52, 54], [74, 66], [100, 16]],
      labels: [{ x: 34, y: 91, text: "TS1 (Ea nagy)" }, { x: 52, y: 45, text: "Karbokation (sp²)" }, { x: 74, y: 73, text: "TS2" }],
      explanation: "Az energiaminimum-völgy az izolálható elvű síkalkatú karbokation intermedier! Ennek létrejötte (TS1) a legmagasabb energiagát, tehát ez a sebességmeghatározó lépés — a nukleofil csak utána érkezik mindkét oldalról."
    },
    {
      id: "kin-term",
      title: "Kinetikus vs. Termodinamikai kontroll (Buta-1,3-dién + HBr)",
      rateLaw: "Alacsony T (−80 °C) → 1,2-termék | Magas T (+40 °C) → 1,4-termék",
      order: "Versengő reakcióutak közös allil-intermedierből",
      stereo: "Kinetikus = alacsonyabb Ea; Termodinamikus = alacsonyabb ΔG°",
      favoredBy: "−80 °C (irreverzibilis) → gyorsabb 1,2-addíció (80%); +40 °C (reverzibilis egyensúly) → stabilabb belső alkén, 1,4-addíció (80%)",
      dualCurves: {
        kinetic: [[0, 42], [28, 72], [45, 52], [68, 70], [100, 24]],
        thermo:  [[0, 42], [28, 72], [45, 52], [74, 84], [100, 10]]
      },
      labels: [{ x: 45, y: 44, text: "Allil-kation" }, { x: 68, y: 63, text: "1,2 TS (kisebb Ea)" }, { x: 74, y: 90, text: "1,4 TS (nagyobb Ea)" }],
      explanation: "Közös allil-karbokation köztitermékből két termék keletkezhet: az 1,2-termék alacsonyabb aktiválási gáton át gyorsabban képződik (kinetikus), de a diszubsztituált kettős kötésű 1,4-termék mélyebb energiaállapotba esik (termodinamikus)."
    }
  ],

  // Labor 7: Spektroszkópiai összerakó (UV-Vis, IR, MS, 1H-NMR, 13C-NMR ismeretlen feladatok)
  spectroPuzzles: [
    {
      id: "etil-acetat-vs-metil-propionat",
      title: "1. számú ismeretlen észter (C4H8O2)",
      prompt: "Az alábbi 1H-NMR jelek láthatók: δ 4,12 ppm (2H, kvartett), δ 2,05 ppm (3H, szingulet), δ 1,25 ppm (3H, triplet). Melyik észter ez?",
      peaks1H: [
        { ppm: 4.12, mult: "q", integral: "2H", heights: [1, 3, 3, 1], assign: "-OCH2- (oxigén mellett!)" },
        { ppm: 2.05, mult: "s", integral: "3H", heights: [1], assign: "CH3-C(=O)-" },
        { ppm: 1.25, mult: "t", integral: "3H", heights: [1, 2, 1], assign: "-OCH2-CH3" }
      ],
      peaks13C: "171,8 ppm (C=O) · 61,0 ppm (OCH2) · 21,7 ppm (CH3CO) · 14,8 ppm (CH3)",
      irClue: "1740 cm⁻¹ erős éles C=O vegyértékrezgés; nincs széles O–H sáv (3300 cm⁻¹ körül üres!).",
      options: [
        "Etil-acetát (CH3-C(=O)-OCH2CH3)",
        "Metil-propionát (CH3CH2-C(=O)-OCH3)",
        "Vajsav / butánsav (CH3CH2CH2COOH)"
      ],
      correctIndex: 0,
      why: "A 2H kvartett 4,12 ppm-en van — ez bizonyítja, hogy az etilcsoport -CH2- része közvetlenül az észter-oxigénhez (-O-) kapcsolódik! Metil-propionátnál a 3H szingulet lenne ~3,7 ppm-en."
    },
    {
      id: "metil-propionat",
      title: "2. számú ismeretlen észter (C4H8O2)",
      prompt: "Ugyanaz a képlet (C4H8O2), de a spektrumon: δ 3,67 ppm (3H, szingulet), δ 2,35 ppm (2H, kvartett), δ 1,15 ppm (3H, triplet). Melyik molekula?",
      peaks1H: [
        { ppm: 3.67, mult: "s", integral: "3H", heights: [1], assign: "-OCH3 (oxigén mellett!)" },
        { ppm: 2.35, mult: "q", integral: "2H", heights: [1, 3, 3, 1], assign: "-CH2-C(=O)-" },
        { ppm: 1.15, mult: "t", integral: "3H", heights: [1, 2, 1], assign: "CH3-CH2-" }
      ],
      peaks13C: "174,5 ppm (C=O) · 51,6 ppm (OCH3) · 27,5 ppm (CH2) · 9,2 ppm (CH3)",
      irClue: "1740 cm⁻¹ éles C=O sáv.",
      options: [
        "Etil-acetát",
        "Metil-propionát",
        "2-Metilpropánsav"
      ],
      correctIndex: 1,
      why: "Most a 3H szingulet csúszott le ~3,67 ppm-re (tehát a metil ül az oxigénen: -OCH3), a 2H kvartett pedig ~2,35 ppm-re került a karbonilszén mellé."
    },
    {
      id: "butiraldehid",
      title: "3. számú ismeretlen oxovegyület (C4H8O)",
      prompt: "δ 9,75 ppm (1H, triplet), δ 2,42 ppm (2H, triplet-dublet), δ 1,66 ppm (2H, szextett), δ 0,96 ppm (3H, triplet).",
      peaks1H: [
        { ppm: 9.75, mult: "t", integral: "1H", heights: [1, 2, 1], assign: "-CHO aldehid proton!" },
        { ppm: 2.42, mult: "td", integral: "2H", heights: [1,1, 2,2, 1,1], assign: "-CH2-CHO" },
        { ppm: 1.66, mult: "sx", integral: "2H", heights: [1,5,10,10,5,1], assign: "-CH2-" },
        { ppm: 0.96, mult: "t", integral: "3H", heights: [1, 2, 1], assign: "-CH3" }
      ],
      peaks13C: "202,4 ppm (aldehid C=O) · 45,7 ppm · 15,6 ppm · 13,7 ppm",
      irClue: "1725 cm⁻¹ C=O + jellemző 2720/2820 cm⁻¹ aldehid C–H dublet; EI-MS: M⁺ = 72, m/z 44 (McLafferty).",
      options: [
        "Butanon (etil-metil-keton)",
        "Butiraldehid (butanal)",
        "Tetrahidrofurán"
      ],
      correctIndex: 1,
      why: "A 9–10 ppm közötti 1H jel (itt tripletként hasadva a szomszédos -CH2- miatt) és a >200 ppm-es ¹³C csúcs egyértelműen aldehidre utal (butanal)."
    },
    {
      id: "1-brombutan",
      title: "4. számú ismeretlen alkil-halogenid (C4H9Br)",
      prompt: "δ 3,45 ppm (2H, triplet), δ 1,85 ppm (2H, kvintett), δ 1,45 ppm (2H, szextett), δ 0,95 ppm (3H, triplet). MS-ben M⁺ = 136 és M+2 = 138 (~1:1 arány!).",
      peaks1H: [
        { ppm: 3.45, mult: "t", integral: "2H", heights: [1, 2, 1], assign: "Br-CH2-" },
        { ppm: 1.85, mult: "qi", integral: "2H", heights: [1,4,6,4,1], assign: "-CH2- (4 szomszéd H)" },
        { ppm: 1.45, mult: "sx", integral: "2H", heights: [1,5,10,10,5,1], assign: "-CH2- (5 szomszéd H)" },
        { ppm: 0.95, mult: "t", integral: "3H", heights: [1, 2, 1], assign: "-CH3" }
      ],
      peaks13C: "34,8 ppm (C-Br) · 33,5 ppm · 21,3 ppm · 13,1 ppm (MolVil_23, 69. dia)",
      irClue: "Nincs C=O, nincs O–H; C–Br nyújtás 650 cm⁻¹ alatt.",
      options: [
        "1-Brómbután",
        "2-Brómbután",
        "terc-Butil-bromid"
      ],
      correctIndex: 0,
      why: "Négy különböző protonjel (2H:2H:2H:3H) láncra utal, a MS M / M+2 ≈ 1:1 izotópcsúcs-pár pedig Br (⁷⁹Br : ⁸¹Br ≈ 50,7 : 49,3%) jelenlétét bizonyítja!"
    }
  ]
};
