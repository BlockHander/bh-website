// Mind a 22 hivatalos nagyZH feladattípus (Szerves típuskerdesek.pdf) megoldási útmutatóval és kidolgozott mintapéldákkal

export const NAGYZH_TASKS = [
  {
    id: "zh-01",
    order: 1,
    moduleId: "nevezektan-konformacio",
    category: "Funkciós csoportok",
    prompt: "Rajzoljon fel/Nevezzen meg olyan vegyületeket, amelyek a megadott funkciós csoportokkal rendelkeznek (pl. hidroxilcsoport, karboxilcsoport, amidcsoport)!",
    blueprintSteps: [
      "Azonosítsd pontosan a kért funkciós csoport szerkezeti egységét és kötésrendjét (pl. -OH alkohol/fenol, -COOH karboxil, -CONH2/-CONHR amid, -COOR észter, -O- éter).",
      "Válassz legegyszerűbb, félreérthetetlen láncot (pl. C2–C4), ügyelve az értékűségre és rendűségre.",
      "Írd fel a szabályos szubsztitúciós nevet (szükség esetén a triviális nevet is zárójelben) és ellenőrizd a szén vegyértékét (4 kötés)."
    ],
    workedDrills: [
      {
        prompt: "Adj egy-egy példát hidroxil-, karboxil- és amidcsoportot tartalmazó vegyületre!",
        given: "Hidroxilcsoport (-OH), karboxilcsoport (-COOH), amidcsoport (-C(=O)NH-)",
        solutionSteps: [
          "Hidroxilcsoport: etanol (CH3CH2OH, SMILES: CCO) — primer, egyértékű alkohol; vagy terc-butanol (2-metilpropán-2-ol, CC(C)(C)O) — tercier alkohol.",
          "Karboxilcsoport: etánsav / ecetsav (CH3COOH, CC(=O)O) — a C=O és az -OH ugyanazon a szénatomon ül!",
          "Amidcsoport: etánamid / acetamid (CH3CONH2, CC(=O)N) vagy N-metilacetamid (CC(=O)NC), fehérjékben a peptidkötés."
        ],
        finalAnswer: "Etanol (CCO), Etánsav (CC(=O)O), Etánamid (CC(=O)N)",
        trapNote: "Gyakori ZH-hiba: az észtert (-C(=O)O-R) és az étert (-O-), illetve a ketont + amint együtt (ha nem ugyanazon a C-n van a C=O és az NH2) összekeverik az amiddal!"
      }
    ]
  },
  {
    id: "zh-02",
    order: 2,
    moduleId: "bevezetes",
    category: "SMILES → IUPAC",
    prompt: "Rajzoljon fel/Ismerjen fel SMILES kóddal megadott vegyületeket (pl. NC(C)C(=O)O, CC(CC)CCC stb.) és adja meg szabályos nevüket!",
    blueprintSteps: [
      "Bontsd ki a SMILES láncot balról jobbra: minden zárójel `( ... )` az előtte álló atomhoz kapcsolódó elágazás, amelynek vége után a főlánc folytatódik az elágazás ELŐTTI atomtól!",
      "Pótold az implicit H-kat a standard vegyértékek szerint (C:4, N:3, O:2, halogén:1) és rajzold fel vonalas/gyökcsoportos képlettel.",
      "Vigyázz a SMILES-csapdára: a SMILES lánc iránya NEM feltétlenül a leghosszabb IUPAC-főlánc! Mindig keresd meg újra a leghosszabb összefüggő láncot a rajzon, számozd a megfelelő végéről, és rendezd ABC-be a szubsztituenseket."
    ],
    workedDrills: [
      {
        prompt: "Fejtsd meg a két ZH-mintát: (a) NC(C)C(=O)O és (b) CC(CC)CCC!",
        given: "NC(C)C(=O)O  |  CC(CC)CCC",
        solutionSteps: [
          "(a) NC(C)C(=O)O: N (=NH2) kötődik a 2. atomhoz (CH), amelyhez elágazásként egy metil (-CH3) kapcsolódik, majd a főág folytatódik egy C(=O)O karboxilcsoporttal → H2N-CH(CH3)-COOH.",
          "Főlánc (a): 3 szénatomos karbonsav (propánsav, karboxil szénje az 1-es), a 2-es szénen -NH2 → 2-aminopropánsav (alanin).",
          "(b) CC(CC)CCC: C1-C2(elágazás: C2a-C2b etil)-C3-C4-C5 → vigyázat, a zárójelen kívüli lánc csak 5 szén (pentán), DE az etil-elágazással együtt C2b-C2a-C2(CH3)-C3-C4-C5 már 6 szénatomos főláncot ad!"
        ],
        finalAnswer: "(a) 2-aminopropánsav (alanin)  |  (b) 3-metilhexán (NEM 2-etilpentán!)",
        trapNote: "A CC(CC)CCC klasszikus csapda: aki mechanikusan az egyenes SMILES-gerincet veszi főláncnak, 2-etilpentánt ír — pedig a leghosszabb lánc 6 szénatomos (3-metilhexán)!"
      }
    ]
  },
  {
    id: "zh-03",
    order: 3,
    moduleId: "bevezetes",
    category: "IUPAC → SMILES",
    prompt: "Rajzoljon fel/Ismerjen fel (szabályos) névvel megadott vegyületeket (pl. 2-amino-propánsav, 2-etilpentán stb.) és adja meg egy érvényes SMILES reprezentációjukat! (szubsztitúciós nevezéktan)",
    blueprintSteps: [
      "Fejtsd fel hátulról a nevet: az alaplánc (pl. propánsav = 3 C + COOH a 1-es szénen; hexán = 6 C) adja a gerincet.",
      "Helyezd el a szubsztituenseket a lokáns számok szerint (ha a név hibás vagy nem kanonikus, mint a '2-etilpentán', a szerkezet attól még egyértelműen felrajzolható!).",
      "Írd le a rajzot SMILES-ban: minden elágazást tégy zárójelbe `( )`, a kettős kötést `=`-vel, gyűrűt azonos számjeggyel (`C1...1`) jelöld."
    ],
    workedDrills: [
      {
        prompt: "Add meg a '2-amino-propánsav' és a '2-etilpentán' érvényes SMILES kódját!",
        given: "2-aminopropánsav  |  2-etilpentán (hibás triviális/gyakorló név a 3-metilhexánra)",
        solutionSteps: [
          "2-aminopropánsav: 3 szénatomos karbonsav (C1=O és OH, C2-n NH2, C3=CH3) → SMILES: CC(N)C(=O)O vagy NC(C)C(=O)O vagy O=C(O)C(C)N.",
          "2-etilpentán: 5 szénatomos lánc 2-es szénjén egy C2H5 etilcsoport → CC(CC)CCC (vagy kanonikusan a 6 szénatomos főláncon: CCC(C)CCC)."
        ],
        finalAnswer: "2-aminopropánsav: NC(C)C(=O)O  |  2-etilpentán / 3-metilhexán: CC(CC)CCC (vagy CCC(C)CCC)",
        trapNote: "Minden érvényes SMILES jó! Nem kell kanonikusnak lennie, de a zárójelpárnak és a gyűrűszámoknak pontosan záródniuk kell."
      }
    ]
  },
  {
    id: "zh-04",
    order: 4,
    moduleId: "nevezektan-konformacio",
    category: "Funkciós csoportok felismerése",
    prompt: "Jelölje és nevezze meg a vegyületekben található funkciós csoportokat!",
    blueprintSteps: [
      "Keress minden heteroatomot (O, N, S, halogén) és többszörös kötést (C=C, C≡C, aromás gyűrű).",
      "Olvasd egyben az azonos szénhez kapcsolódó atomokat! A -COOH EGY karboxilcsoport (nem külön keton + alkohol!); a -CONH- EGY amidcsoport (nem külön keton + amin!); a -COOR EGY észtercsoport (nem keton + éter!).",
      "Különböztesd meg a fenolos -OH-t (aromás gyűrűn) az alkoholos -OH-tól, és az amin nitrogénjét a heterociklusos/amid nitrogéntől."
    ],
    workedDrills: [
      {
        prompt: "Azonosítsd a funkciós csoportokat a ciprofloxacinban / paracetamolban: HO-C6H4-NH-C(=O)-CH3!",
        given: "4-hidroxiacetanilid (paracetamol): aromás gyűrűn -OH és -NH-C(=O)-CH3",
        solutionSteps: [
          "A benzolgyűrűn lévő -OH: fenolos hidroxilcsoport.",
          "A gyűrűs sp² rendszer: aromás (fenil/aril) gyűrű.",
          "A -NH-C(=O)-CH3 együttesen: (szekunder) amidcsoport — tilos külön aminnak és karbonilnak nevezni!"
        ],
        finalAnswer: "Fenolos hidroxilcsoport (-OH), aromás gyűrű, szekunder amidcsoport (-NH-CO-)",
        trapNote: "A legtöbb pont az összetett karbonilszármazékok (karboxil, észter, amid) szétszedése miatt vész el."
      }
    ]
  },
  {
    id: "zh-05",
    order: 5,
    moduleId: "izomeria-sztereokemia",
    category: "Konstitúciós izoméria",
    prompt: "Rajzolja fel/Ismerje fel a vegyületek egy-egy konstitúciós izomerjét!",
    blueprintSteps: [
      "Számold meg a kiindulási molekula pontos összegképletét és a telítetlenségi fokát (DBE = C + 1 − (H + X − N)/2).",
      "Módosítsd az atomok kapcsolódási sorrendjét (láncelágazás, funkciós csoport helyzete = regioizoméria, vagy eltérő funkciós csoport, pl. alkohol ↔ éter, aldehid ↔ keton, cikloalkán ↔ alkén).",
      "Ellenőrizd, hogy az új szerkezet összegképlete pontosan megegyezik, de neve/konnektivitása különböző."
    ],
    workedDrills: [
      {
        prompt: "Adj 3 különböző konstitúciós izomert a C4H10O és egyet a C3H6O képletre!",
        given: "Etanol/éter vagy C4H10O (pl. bután-1-ol) és C3H6O (propanal)",
        solutionSteps: [
          "C4H10O (DBE=0): bután-1-ol (lánc-alkohol), bután-2-ol (helyzeti/regioizomer), 2-metilpropán-1-ol (láncizomer), dietil-éter (CH3CH2OCH2CH3, funkciós csoport izomer!).",
          "C3H6O (DBE=1): propanal (CH3CH2CHO, aldehid) ↔ aceton (CH3COCH3, keton) ↔ ciklopropanol (gyűrűs alkohol!)."
        ],
        finalAnswer: "Bután-1-ol ↔ Bután-2-ol ↔ Dietil-éter; Propanal ↔ Aceton",
        trapNote: "A cisz/transz vagy R/S változatok NEM konstitúciós izomerek, hanem sztereoizomerek — mert az atomok kapcsolódási sorrendje bennük azonos!"
      }
    ]
  },
  {
    id: "zh-06",
    order: 6,
    moduleId: "izomeria-sztereokemia",
    category: "Enantiomer rajzolás",
    prompt: "Rajzolja fel/Ismerje fel a megadott vegyületek enantiomerjeit (ha vannak)!",
    blueprintSteps: [
      "Először ellenőrizd, királis-e a molekula: van-e sztereogén centrum (4 különböző ligandum) és nincs-e belső szimmetriasík (σ) vagy szimmetriacentrum (Ci) — vigyázz a mezo-vegyületekre!",
      "Ha akirális (pl. mezo-borkősav vagy propán-2-ol), írd oda: 'nincs enantiomerje, mert akirális'.",
      "Ha királis: tükrözd az egész molekulát tükörsíkon át, VAGY ék-vonalas rajzban tartsd helyben a síkban lévő kötéseket és cseréld meg az elöl (ék) és hátul (vonalkázott) álló ligandumokat MINDEN sztereocentrumon!"
    ],
    workedDrills: [
      {
        prompt: "Add meg az (R)-2-brómbután és a (2R,3S)-mezo-borkősav enantiomerjét!",
        given: "(R)-2-brómbután  |  (2R,3S)-borkősav (mezo)",
        solutionSteps: [
          "(R)-2-brómbután: C2-n 4 eltérő csoport (-Br, -CH2CH3, -CH3, -H). Ék és vonalkázott csoport felcserélésével (vagy teljes tükörképpel) megkapjuk az (S)-2-brómbutánt.",
          "(2R,3S)-borkősav: belső tükörsík felezi a C2–C3 kötést, tükörképe forgatással (180° a síkban) fedésbe hozható önmagával → akirális mezo-vegyület, NINCS enantiomerje!"
        ],
        finalAnswer: "(S)-2-brómbután; a mezo-borkősavnak nincs enantiomerje.",
        trapNote: "Ha egy molekulában 2 sztereocentrum van és csak az egyiket invertálod, diasztereomert kapsz, nem enantiomert! Az enantiomerhez MINDEN centrum konfigurációját meg kell fordítani (és kizárni a mezo-szimmetriát)."
      }
    ]
  },
  {
    id: "zh-07",
    order: 7,
    moduleId: "izomeria-sztereokemia",
    category: "CIP R/S konfiguráció",
    prompt: "Adja meg a sztereogén centrumok (ha vannak) abszolút konfigurációját a Cahn-Ingold-Prelog szabályok segítségével!",
    blueprintSteps: [
      "1. Keresd meg az sp³ centrumokat 4 különböző ligandummal.",
      "2. Rendszám (Z) alapján rangsorold a közvetlenül kapcsolódó atomokat (1 = legnagyobb Z, 4 = legkisebb Z). Azonos atomnál lépj a következő szférára; kettős/hármas kötést bonts fel fantomatomokkal.",
      "3. Helyezd a 4-es (legkisebb prioritású) csoportot hátulra (vonalkázott kötésre). Ha elöl (ék) van, olvasd le 1→2→3 irányát és fordítsd meg; Fischerben a VCR-szabály (Függőleges-Óramutató = R) él.",
      "4. Olvasd le 1 → 2 → 3 körüljárását: óramutató járásával megegyező = R, ellentétes = S."
    ],
    workedDrills: [
      {
        prompt: "Határozd meg az L-alanin (NH2-CH(CH3)-COOH) és az L-cisztein (NH2-CH(CH2SH)-COOH) konfigurációját!",
        given: "Természetes L-aminosavak Fischerben (-NH2 balra, -COOH fent, -R lent, -H jobbra)",
        solutionSteps: [
          "L-alanin: 1: -NH2 (N, Z=7), 2: -COOH (C(O,O,O)), 3: -CH3 (C(H,H,H)), 4: -H. Fischerben a H vízszintesen áll → 1→2→3 óramutatóval egyező lenne R, de vízszintes H miatt megfordul → (S)-alanin!",
          "L-cisztein (vizsga-klasszikus!): 1: -NH2 (N, Z=7), 2: -CH2SH (a kén Z=16 megelőzi a karboxil oxigénjét Z=8!), 3: -COOH, 4: -H → a 2-es és 3-as felcserélődése miatt az L-cisztein (R)-konfigurációjú!"
        ],
        finalAnswer: "L-alanin = (S); L-cisztein = (R)",
        trapNote: "A -CH2SH csoport a kén (Z=16) miatt magasabb CIP-prioritású a -COOH-nál (C csak O-hoz kötődik, Z=8). Emellett az L-aminosavak közül csak a cisztein (és szelenocisztein) R!"
      }
    ]
  },
  {
    id: "zh-08",
    order: 8,
    moduleId: "izomeria-sztereokemia",
    category: "Összes sztereoizomer & viszonyok",
    prompt: "Rajzolja fel/Ismerje fel megott vegyületek összes sztereoizomerjét és jelölje meg, milyen viszonyban vannak egymással!",
    blueprintSteps: [
      "Határozd meg a sztereoelemek (kiralitáscentrumok + cisz/transz kettős kötések) n számát: a maximális sztereoizomerszám 2ⁿ.",
      "Írd fel szisztematikusan a lehetséges kombinációkat: (R,R), (S,S), (R,S), (S,R).",
      "Ellenőrizd, hogy valamelyik két konfiguráció megegyezik-e belső szimmetriasík/centrum miatt (mezo!).",
      "Páronként állapítsd meg a viszonyt: tükörképek = enantiomerek; nem tükörképek = diasztereomerek."
    ],
    workedDrills: [
      {
        prompt: "Borkősav (HOOC-CH(OH)-CH(OH)-COOH) összes sztereoizomerje és viszonyuk!",
        given: "2 sztereogén centrum, két végén azonos (-COOH, -OH, -H)",
        solutionSteps: [
          "Elméleti max: 2² = 4, de (2R,3S) és (2S,3R) azonos szimmetriasík miatt (mezo-borkősav) → 3 létező sztereoizomer van.",
          "I = (2R,3R) és II = (2S,3S): egymás enantiomerjei (optikailag aktívak).",
          "III = (2R,3S) mezo: mind I-gyel, mind II-vel diasztereomer viszonyban áll (akirális)."
        ],
        finalAnswer: "3 sztereoizomer: (2R,3R) ↔ (2S,3S) enantiomer pár; mezo mindkettővel diasztereomer.",
        trapNote: "Ha a két centrum két különböző szubsztituenst hordoz (pl. 2-bróm-3-klórbután), nincs mezo-forma, mind a 4 sztereoizomer (2 enantiomer pár) létezik!"
      }
    ]
  },
  {
    id: "zh-09",
    order: 9,
    moduleId: "nevezektan-konformacio",
    category: "Newman-projekció",
    prompt: "Rajzolja fel a vegyületek Newman-projekcióját!",
    blueprintSteps: [
      "Válaszd ki a kijelölt C–C tengelyt (pl. bután C2–C3), és nézz rá elölről (elülső szén = Y-elágazás pontból, hátulsó szén = nagy kör mögül).",
      "Helyezd el pontosan a 3-3 csoportot: nyitott állásban 60°-onként, fedő állásban 0° eltolással.",
      "Stabilitás: anti-periplanáris (180°, 0 kJ/mol) > szin-klinális / gauche (60°/300°, ~3,8 kJ/mol) > antiklinális fedő (120°/240°, ~15 kJ/mol) > szin-periplanáris fedő (0°, ~21 kJ/mol)."
    ],
    workedDrills: [
      {
        prompt: "Rajzold fel a bután legstabilabb és leginstabilabb Newman-projekcióját a C2–C3 kötés mentén!",
        given: "CH3-CH2-CH2-CH3 (C2–C3 tengely)",
        solutionSteps: [
          "Elülső C2-höz: egy -CH3 és két -H kapcsolódik; hátsó C3-hoz szintén egy -CH3 és két -H.",
          "Anti-periplanáris (legstabilabb, E=0 kJ/mol): a két -CH3 egymással 180°-ban (ellentétesen, felül és alul), az összes kötés nyitott (60°).",
          "Szin-periplanáris (leginstabilabb, ~21 kJ/mol): a két -CH3 fedi egymást 0°-nál, erős torziós és sztérikus taszítás."
        ],
        finalAnswer: "Anti (180°) = globális minimum; szin-periplanáris (0°) = globális maximum.",
        trapNote: "Emlékeztető: a két gauche (+60° és −60°/300°) forma nem fedésbe hozható tükörképe egymásnak → konformációs enantiomerek; az anti és gauche egymásnak konformációs diasztereomerjei!"
      }
    ]
  },
  {
    id: "zh-10",
    order: 10,
    moduleId: "nevezektan-konformacio",
    category: "Ciklohexán szék konformáció",
    prompt: "Rajzolja fel a megadott vegyület szék konformációját és jelölje az axiális és ekvatoriális szubsztituenseket!",
    blueprintSteps: [
      "Rajzolj két párhuzamos, kissé eltolt vonalat a szék két oldalának, majd húzd meg a csúcsokhoz tartó párhuzamos kötéseket (felfelé és lefelé mutató csúcsok váltakozva).",
      "Axiális kötések (6 db): függőlegesek! Felfelé álló gyűrű-csúcson felfelé, lefelé álló csúcson lefelé mutatnak.",
      "Ekvatoriális kötések (6 db): a gyűrű átlagsíkja körül ferdén kifelé mutatnak, mindig PÁRHUZAMOSAN a két szomszédos helyett a következő-következő gyűrűkötéssel, és iránya ellentétes az adott szén axiális kötésével (ha ax fel → ekv kissé le).",
      "Gyűrűátforduláskor minden axiális ekvatoriálissá alakul és fordítva, a cisz/transz relatív viszony NEM változik!"
    ],
    workedDrills: [
      {
        prompt: "Rajzold fel a cisz-1-terc-butil-4-metilciklohexán stabilabb szék konformációját!",
        given: "C1-en terc-butil (nagy térigény), C4-en metil, cisz állásban (mindkettő felül).",
        solutionSteps: [
          "Cisz helyzet C1 és C4 között azt jelenti, hogy egyikük axiális, másikuk ekvatoriális kell legyen (mivel C1 ax=fel, C4 ax=le!).",
          "A hatalmas terc-butilcsoport (1,3-diaxiális taszítás ~20 kJ/mol) szinte teljesen kizárja az axiális helyzetet → C1 terc-butil kényszerítően EKVATORIÁLIS (fel-kifelé).",
          "Így a C4 metil cisz-helyzetben kénytelen AXIÁLIS (fel) pozíciót felvenni."
        ],
        finalAnswer: "Domináns konformer: C1 terc-butil ekvatoriális, C4 metil axiális.",
        trapNote: "A 'cisz' NEM azt jelenti, hogy mindkettő axiális! A cisz azt jelenti, hogy a gyűrű ugyanazon oldalán (mindkettő fel vagy mindkettő le) állnak."
      }
    ]
  },
  {
    id: "zh-11",
    order: 11,
    moduleId: "reakciotipusok",
    category: "SN2 reakció & sebességi egyenlet",
    prompt: "Írjon fel egy tetszőleges SN2 reakciót és adja meg a reakciósebességi egyenletét!",
    blueprintSteps: [
      "Válassz metil- vagy primer alkil-halogenidet (pl. CH3Br vagy CH3CH2Cl) és egy jó nukleofilt (pl. HO⁻, CN⁻, I⁻, EtS⁻).",
      "Írd fel az egyenletet (egy lépés, pentakoordinált átmeneti állapoton keresztül).",
      "Add meg a másodrendű, bimolekuláris sebességi egyenletet: v = k · [szubsztrát] · [nukleofil]."
    ],
    workedDrills: [
      {
        prompt: "Brómmetán (vagy (R)-2-brómbután) reakciója hidroxidionnal:",
        given: "CH3–Br + OH⁻ → CH3–OH + Br⁻",
        solutionSteps: [
          "Mechanizmus: egylépéses, összehangolt (koncertált) hátoldali támadás.",
          "Átmeneti állapot: [HO···CH3···Br]⁻, ahol a C–O részlegesen kialakult, a C–Br részlegesen hasadt.",
          "Sebességi egyenlet: v = d[CH3OH]/dt = k · [CH3Br] · [OH⁻] (bruttó másodrendű)."
        ],
        finalAnswer: "CH3Br + OH⁻ → CH3OH + Br⁻ | v = k[CH3Br][OH⁻]",
        trapNote: "A sebességi egyenletben MINDKÉT partner (szubsztrát ÉS nukleofil) első hatványon szerepel!"
      }
    ]
  },
  {
    id: "zh-12",
    order: 12,
    moduleId: "reakciotipusok",
    category: "SN1 reakció & sebességi egyenlet",
    prompt: "Írjon fel egy tetszőleges SN1 reakciót és adja meg a reakciósebességi egyenletét!",
    blueprintSteps: [
      "Válassz tercier alkil-halogenidet (pl. terc-butil-bromid, (CH3)3CBr) és poláris protikus oldószert/gyenge nukleofilt (pl. H2O vagy CH3OH).",
      "Mutasd be a két lépést: (1) lassú disszociáció → planáris sp² karbokation + Br⁻; (2) gyors nukleofil támadás (+ deprotonálás).",
      "Add meg az elsőrendű, monomolekuláris sebességi egyenletet: v = k · [szubsztrát] (a nukleofil NEM szerepel benne!)."
    ],
    workedDrills: [
      {
        prompt: "terc-butil-bromid hidrolízise vízben (szolvolízis):",
        given: "(CH3)3C–Br + 2 H2O → (CH3)3C–OH + H3O⁺ + Br⁻",
        solutionSteps: [
          "1. lépés (lassú, sebességmeghatározó): (CH3)3C–Br → (CH3)3C⁺ + Br⁻ (a +I effektus és a 109°→120° sztérikus feszüléscsökkenés stabilizálja a tercier karbokationt).",
          "2. lépés (gyors): (CH3)3C⁺ + H2O → (CH3)3C–OH2⁺ → (deprotonálás) (CH3)3C–OH.",
          "Sebességi egyenlet: v = k · [(CH3)3CBr] (elsőrendű, [H2O]-tól független)."
        ],
        finalAnswer: "(CH3)3CBr + 2 H2O → (CH3)3COH + H3O⁺ + Br⁻ | v = k[(CH3)3CBr]",
        trapNote: "Ne felejtsd ki: az SN1 sebességét a nukleofil koncentrációjának duplázása NEM változtatja meg!"
      }
    ]
  },
  {
    id: "zh-13",
    order: 13,
    moduleId: "biomolekulak",
    category: "Aminosavak szerkezete & ikerion",
    prompt: "Írja le az aminosavak alaptulajdonságait! Poláris oldószerben hogyan viselkednek?",
    blueprintSteps: [
      "Írd le az általános szerkezetet: központi α-szénhez kapcsolódik egy -NH2 bázisos aminocsoport, egy -COOH savas karboxilcsoport, egy H és egy oldallánc (R). (A glicin kivételével mind királis, fehérjékben L-konfigurációjú).",
      "Magyarázd el a poláris oldószeres (pl. víz, pH≈7) viselkedést: belső sav-bázis reakcióval proton átadódik a -COOH-ról az -NH2-re → **ikerion (zwitterion)**: H3N⁺–CH(R)–COO⁻.",
      "Következmények: nagy dipólusmomentum, ionos jellegű erős kölcsönhatások → magas olvadáspont, jó vízoldhatóság, amfoter viselkedés (izoelektromos pont pI)."
    ],
    workedDrills: [
      {
        prompt: "Alanin uralkodó formái pH = 1, pH = 6 (pI ≈ 6,0) és pH = 11 közegben:",
        given: "Alanin (H2N-CH(CH3)-COOH)",
        solutionSteps: [
          "Erősen savas közeg (pH=1): mindkét csoport protonált → kationos forma (+1 töltés): H3N⁺-CH(CH3)-COOH.",
          "Semleges/pI körül (pH=6): ikerion (zwitterion, nettó 0 töltés): H3N⁺-CH(CH3)-COO⁻ — vízben ez a fő forma!",
          "Erősen lúgos közeg (pH=11): mindkét csoport deprotonált → anionos forma (−1 töltés): H2N-CH(CH3)-COO⁻."
        ],
        finalAnswer: "Vizes oldatban pH≈7 körül az α-aminosav nem semleges molekulaként, hanem H3N⁺-CH(R)-COO⁻ ikerionként van jelen.",
        trapNote: "Két állandó ZH-kérdés együtt: glicin miért akirális (R=H → két azonos H az α-szénen) + miért jó a vízoldhatóság és magas az olvadáspont (ikerion!)."
      }
    ]
  },
  {
    id: "zh-14",
    order: 14,
    moduleId: "biomolekulak",
    category: "Nukleinsavak felépítése",
    prompt: "Ismertesse a nukleinsavak felépítését (purin, pirimidin bázisok, ribóz, dezoxiribóz, foszfát…, 5’-3’)!",
    blueprintSteps: [
      "Monomeregység = nukleotid = bázis + pentóz cukor (nukleozid) + foszfátcsoport (savas jelleg oka!).",
      "Bázisok: kétgyűrűs **purinok** (Adenin A, Guanin G) és egygyűrűs **pirimidinek** (Citozin C; DNS-ben Timin T, RNS-ben Uracil U).",
      "Cukor: β-D-ribofuranóz (RNS, 2'-OH van!) vs 2-dezoxi-β-D-ribofuranóz (DNS, 2'-H → nagyobb kémiai stabilitás).",
      "Kötések: N-glikozidos kötés C1'–bázis között; 3'→5' foszfodiészter kötés a láncban; komplementer H-hidak: A=T (2 H-híd) és G≡C (3 H-híd), antiparallel 5'→3' kettős hélix."
    ],
    workedDrills: [
      {
        prompt: "Írd le az 5'-ACTTGACCG-3' DNS-szál komplementerét és nevezd meg a bázisok közti H-hidak számát!",
        given: "5'-ACTTGACCG-3'",
        solutionSteps: [
          "Szabály: A↔T (2 H-híd), G↔C (3 H-híd) és a komplementer szál antiparallel (3'→5').",
          "5'-A-C-T-T-G-A-C-C-G-3' párja 3'-T-G-A-A-C-T-G-G-C-5' (vagy 5'→3' irányban olvasva: 5'-CGGTCAAGT-3')."
        ],
        finalAnswer: "3'-TGAACTGGC-5' (azaz 5'-CGGTCAAGT-3'); A–T: 2 H-híd, G–C: 3 H-híd.",
        trapNote: "Mindig jelöld az 5' és 3' végeket, és említsd meg, hogy a foszforsav-maradék disszociációja miatt SAVAS a DNS/RNS a 'bázisok' ellenére!"
      }
    ]
  },
  {
    id: "zh-15",
    order: 15,
    moduleId: "reakciotipusok",
    category: "Sztereokémia: inverzió vs racemizáció",
    prompt: "Mondjon példát olyan reakciómechanizmusra, amire inverzió jellemző és egy olyanra, amilyenre a racemát képzés!",
    blueprintSteps: [
      "Inverzió: **SN2 mechanizmus** (pl. (R)-2-brómbután + OH⁻/aceton → (S)-bután-2-ol). Magyarázat: kényszerű hátoldali (180°) támadás a távozó csoporttal ellentétes oldalról → Walden-inverzió.",
      "Racemát képzés: **SN1 mechanizmus** (pl. (S)-3-bróm-3-metilhexán + H2O → 50:50 (R)/(S)-3-metilhexán-3-ol). Magyarázat: síkalkatú (sp²) akirális karbokation intermedier, amelyet a nukleofil mindkét félről azonos valószínűséggel támad."
    ],
    workedDrills: [
      {
        prompt: "Add meg mindkét eset egyenletét és a konfigurációváltozás okát!",
        given: "Optikailag tiszta királis szubsztrátok",
        solutionSteps: [
          "SN2 példa: (R)-2-brómoktán + NaOH → (S)-oktán-2-ol + NaBr (100% inverzió, mert a hátoldali támadás során a szubsztituensek átbillennek).",
          "SN1 példa: (S)-3-bróm-3-metilhexán + H2O → (±)-3-metilhexán-3-ol (racém elegy; a síkalkatú sp² karbokation síkjának két oldala ekvivalens)."
        ],
        finalAnswer: "Inverzió: SN2 | Racemátképzés: SN1",
        trapNote: "Figyelem: az inverzió nem mindig jelent automatikus R→S betűváltást, ha a belépő és távozó csoport CIP-prioritása eltér — a TÉRBELI elrendezés fordul meg!"
      }
    ]
  },
  {
    id: "zh-16",
    order: 16,
    moduleId: "spektroszkopia",
    category: "1H-NMR spektrum azonosítás",
    prompt: "Azonosítsa a vegyületek közül az egyik 1H NMR spektrumát! Melyik csoport milyen multiplicitású és integrálú jelet ad a spektrumban:",
    blueprintSteps: [
      "1. Számold meg a kémiailag nem ekvivalens protoncsoportokat → ennyi jelet látsz.",
      "2. Nézd meg az integrálokat (H-arány, pl. 3H : 2H : 3H).",
      "3. Alkalmazd az (n+1) szabályt minden csoportra: hány szomszédos (≤3 kötésnyire lévő, nem ekvivalens) H van?",
      "4. A kémiai eltolódás (δ ppm) dönt az azonos sémájú izomerek között (pl. O-hoz vagy C=O-hoz kapcsolódó CH2 vs CH3: az -O-CH2 ~4,1 ppm, míg a -C(=O)-CH2 ~2,3 ppm!)."
    ],
    workedDrills: [
      {
        prompt: "Különböztesd meg a metil-propionátot (CH3CH2C(=O)OCH3) és az etil-acetátot (CH3C(=O)OCH2CH3) 1H-NMR alapján!",
        given: "Két izomer észter (C4H8O2): mindkettőben 1 szingulet (3H), 1 kvartett (2H), 1 triplet (3H) van!",
        solutionSteps: [
          "Metil-propionát: -OCH3 (3H s ~3,67 ppm!), -C(=O)CH2- (2H q ~2,35 ppm), -CH3 (3H t ~1,15 ppm).",
          "Etil-acetát: -OCH2- (2H q ~4,12 ppm!), CH3-C(=O)- (3H s ~2,05 ppm), -CH3 (3H t ~1,25 ppm).",
          "A döntő bizonyíték: amelyik csoport az észter-oxigén (-O-) mellett van, az ~3,7–4,2 ppm-en jelenik meg! Ha a 2H kvartett ~4,1 ppm-en van, akkor etil-acetát; ha a 3H szingulet ~3,7 ppm-en, akkor metil-propionát."
        ],
        finalAnswer: "4,1 ppm (2H, q) → etil-acetát | 3,7 ppm (3H, s) → metil-propionát",
        trapNote: "Ez az előadás (MolVil_23, 44. dia) pontos példája — ne csak a multiplicitást nézd, hanem az O-szomszédság miatti ~2 ppm-es eltolódáskülönbséget is!"
      }
    ]
  },
  {
    id: "zh-17",
    order: 17,
    moduleId: "reakciotipusok",
    category: "Kinetikai vs termodinamikai kontroll",
    prompt: "Definiálja a kinetikai és a termodinamikai kontroll fogalmát!",
    blueprintSteps: [
      "Kinetikai kontroll: a sebességi viszonyok (alacsonyabb aktiválási energia Ea → gyorsabb képződés) döntenek; akkor érvényesül, ha alacsony hőmérsékleten és rövid reakcióidő mellett a folyamat irreverzibilis.",
      "Termodinamikai kontroll: a termékek relatív stabilitása (alacsonyabb szabadentalpia ΔG°) dönt; akkor érvényesül, ha magasabb hőmérsékleten / hosszabb idő alatt a folyamat reverzibilis és beáll az egyensúly.",
      "Mintapélda: buta-1,3-dién + HBr/HCl: alacsony T (−80 °C) → 1,2-addíciós termék (kinetikus, kisebb Ea); magas T (+40 °C) → 1,4-addíciós termék (termodinamikus, magasabb szubsztituáltságú belső C=C)."
    ],
    workedDrills: [
      {
        prompt: "Magarázd el a buta-1,3-dién + HBr reakcióját −80 °C-on és +40 °C-on!",
        given: "H2C=CH–CH=CH2 + HBr → allil-karbokation → 1,2- vs 1,4-termék",
        solutionSteps: [
          "−80 °C-on a kis hőenergia miatt a visszaalakulás gátolt (irreverzibilis). A 1,2-termék átmeneti állapota alacsonyabb Ea-jú (szekunder allil-karbokation-szerű rezonanciaszerkezet + közelségi hatás) → 1,2-termék (~80%) dominál = kinetikus kontroll.",
          "+40 °C-on a termékek visszaalakulhatnak az allil-kationba (reverzibilis). A kétszeresen szubsztituált belső kettős kötést tartalmazó 1,4-termék stabilabb (kisebb energia) → 1,4-termék (~80%) dominál = termodinamikai kontroll."
        ],
        finalAnswer: "Kinetikus = alacsonyabb Ea, gyorsabb termék (−80 °C: 1,2); Termodinamikus = stabilabb termék, egyensúly (+40 °C: 1,4).",
        trapNote: "Mindig szerepeljen a válaszban a REVERZIBILITÁS és a HŐMÉRSÉKLET szerepe!"
      }
    ]
  },
  {
    id: "zh-18",
    order: 18,
    moduleId: "reakciotipusok",
    category: "Nukleofil és elektrofil",
    prompt: "Definiálja a nukleofil és az elektrofil reagens fogalmát!",
    blueprintSteps: [
      "Nukleofil ('atommag-kedvelő'): elektronban gazdag részecske (nemkötő elektronpár vagy π-kötés, gyakran negatív töltés), amely elektronpárját adja át a partnerének = **Lewis-bázis** (pl. HO⁻, NH3, CN⁻, alkén).",
      "Elektrofil ('elektron-kedvelő'): elektronhiányos részecske (üres pálya vagy δ+ központ, gyakran pozitív töltés), amely elektronpárt vesz fel = **Lewis-sav** (pl. H⁺, NO2⁺, AlCl3, Br2, karbonil C)."
    ],
    workedDrills: [
      {
        prompt: "Jelöld ki a nukleofilt és az elektrofilt: (a) CH3CH=CH2 + HBr, (b) CH3Br + CN⁻!",
        given: "(a) Propén + HBr  |  (b) Brómmetán + cianidion",
        solutionSteps: [
          "(a) A propén π-kötése elektronban gazdag → nukleofil; a HBr δ+ hidrogénje → elektrofil.",
          "(b) A CN⁻ szénatomja nemkötő elektronpárral → nukleofil; a CH3Br δ+ szénatomja → elektrofil."
        ],
        finalAnswer: "Nukleofil = elektronpár-donor (Lewis-bázis); Elektrofil = elektronpár-akceptor (Lewis-sav).",
        trapNote: "Ne keverd össze az elektrofilt a savval pusztán protonátadás szempontjából: a Br2 vagy az AlCl3 nem ad protont, mégis erős elektrofil (Lewis-sav)!"
      }
    ]
  },
  {
    id: "zh-19",
    order: 19,
    moduleId: "spektroszkopia",
    category: "NMR alapjelenség",
    prompt: "Mi az NMR alapjelensége?",
    blueprintSteps: [
      "Azon atommagok (I ≠ 0, pl. ¹H, ¹³C, ¹⁹F, ³¹P: I = 1/2), amelyek mágneses momentummal rendelkeznek, külső állandó mágneses térbe (B0) helyezve iránykvantálódnak (2I+1, azaz I=1/2 esetén 2 nívóra hasadnak: α párhuzamos és β ellentétes).",
      "A két energiaszint közti ΔE = hν = γ·ħ·B0 energiakülönbség a rádiófrekvenciás (RF) tartományba esik.",
      "A B0 térre merőlegesen besugárzott megfelelő frekvenciájú B1 RF-tér rezonanciát vált ki: kiegyenlíti a betöltöttséget és fáziskohereciát hoz létre, majd a relaxáció során detektált FID jelet Fourier-transzformációval spektrummá alakítják."
    ],
    workedDrills: [
      {
        prompt: "Mikor NMR-aktív egy mag, és hogyan függ ΔE a B0 térerősségtől?",
        given: "¹H (I=1/2), ¹²C (I=0), ¹³C (I=1/2)",
        solutionSteps: [
          "¹²C (páros proton- és neutronszám) spinje I=0 → NMR-inaktív! ¹H és ¹³C spinje I=1/2 → NMR-aktív.",
          "ΔE = γ·h·B0 / (2π), tehát minél erősebb a B0 mágneses tér (pl. 9,4 T = 400 MHz vs 4,7 T = 200 MHz), annál nagyobb ΔE és a Boltzmann-eloszlás szerinti betöltöttség-különbség → nő az érzékenység és a felbontás!"
        ],
        finalAnswer: "I ≠ 0 spinkvantumszámú magok Zeeman-felhasadása B0 térben és rezonáns RF-elnyelése.",
        trapNote: "A ΔE arányos B0-lal — ezért egyre erősebb szupravezető mágneseket (400–1000 MHz) használnak!"
      }
    ]
  },
  {
    id: "zh-20",
    order: 20,
    moduleId: "spektroszkopia",
    category: "Kémiai eltolódás (δ)",
    prompt: "Mi a kémiai eltolódás?",
    blueprintSteps: [
      "Az atommag körüli elektronfelhő a külső B0 tér hatására indukált mágneses teret (Bind = −σ·B0) hoz létre, így a mag által érzékelt effektív tér Beff = B0(1 − σ) csökken (**árnyékolás**).",
      "Mivel a különböző kémiai környezetű csoportokban más az elektronsűrűség (induktív effektus, mezomer effektus, anizotrópia), a magok kissé eltérő frekvencián rezonálnak.",
      "Hogy a műszer térerősségétől független adatot kapjunk, a rezonanciafrekvencia-eltérést a referenciához (TMS = tetrametil-szilán, δ = 0 ppm) viszonyítva adjuk meg ppm-ben: δ = (ν − ν_TMS) / ν_0 · 10⁶."
    ],
    workedDrills: [
      {
        prompt: "Miért jelenik meg a CH3Cl (3,05 ppm) nagyobb δ-nál, mint a CH4 (0,23 ppm), és a benzol (7,27 ppm) miért nagyobb δ-nál, mint az etén (5,25 ppm)?",
        given: "Induktív hatás vs mágneses anizotrópia",
        solutionSteps: [
          "CH3Cl vs CH4: a klór elektronvonzó (−I) hatása elszívja az elektronsűrűséget a szénről és protonjairól → gyengül az árnyékolás (árnyékolatlanság / deshielding) → nagyobb Beff → kisebb B0 mellett rezonál → nagyobb δ ppm!",
          "Benzol vs etén: a benzol delokalizált π-elektronjaiban B0 hatására diamágneses gyűrűáram indul, amely a gyűrű KÜLSŐ oldalán (ahol az aromás H-k ülnek) ERŐSÍTI a külső B0 teret → erősen árnyékolatlanok (7–8 ppm)."
        ],
        finalAnswer: "Elektronsűrűség és anizotrópia okozta lokális rezonanciaeltérés ppm-ben a TMS-hez képest.",
        trapNote: "A δ (ppm) FÜGGETLEN a készülék frekvenciájától (200 vs 600 MHz), míg a Hz-ben mért Δν skálázódik!"
      }
    ]
  },
  {
    id: "zh-21",
    order: 21,
    moduleId: "spektroszkopia",
    category: "Spin-spin csatolás",
    prompt: "Mi a csatolás jelensége az NMR spektroszkópiában?",
    blueprintSteps: [
      "A kémiai kötéseken (jellemzően 3 kötésen, vicinálisan) keresztül a szomszédos, kémiailag nem ekvivalens NMR-aktív magok mágneses momentumai (spinállapotai: α vagy β) gyengén befolyásolják egymás lokális terét.",
      "Ez a jelfelhasadást eredményezi: n db azonos szomszédos (I=1/2) mag hatására a jel (n+1) vonalra hasad, amelyek relatív intenzitását a Pascal-háromszög adja meg.",
      "A szomszédos vonalak távolsága a **csatolási állandó (J, Hz)**, amely kizárólag a molekula elektronszerkezetétől és geometriájától függ, ezért **független B0-tól**."
    ],
    workedDrills: [
      {
        prompt: "Milyen jelet ad az etilcsoport (–CH2–CH3) 1H-NMR spektruma?",
        given: "–CH2– (2H) szomszédságában –CH3 (3H)",
        solutionSteps: [
          "A –CH3 protonok szomszédja a –CH2– (n = 2) → 2+1 = 3 vonal (triplet, intenzitás 1:2:1).",
          "A –CH2– protonok szomszédja a –CH3 (n = 3) → 3+1 = 4 vonal (kvartett, intenzitás 1:3:3:1).",
          "A két multiplet vonaltávolsága (J) megegyezik (~7 Hz)!"
        ],
        finalAnswer: "CH2 = kvartett (1:3:3:1), CH3 = triplet (1:2:1), azonos J csatolási állandóval.",
        trapNote: "A kémiailag ekvivalens protonok (pl. egy -CH3 saját 3 H-ja vagy az etán 6 H-ja) NEM hasítják fel egymás jelét!"
      }
    ]
  },
  {
    id: "zh-22",
    order: 22,
    moduleId: "spektroszkopia",
    category: "1H vs 13C NMR",
    prompt: "Mi a különbség (előny/hátrány) az 1H és a 13C NMR esetén?",
    blueprintSteps: [
      "Izotópgyakoriság és érzékenység: ¹H ~99,985%, nagy γ → rendkívül érzékeny, gyors mérés, integrálható jelek; ¹³C természetes gyakorisága csak 1,1% (¹²C I=0 inaktív!) és γ kisebb (~1/4) → kb. 5700× kevésbé érzékeny, sokkal több idő/szken kell, rutin spektrumban általában NEM integráljuk kvantitatívan (eltérő relaxáció és NOE miatt).",
      "Kémiai eltolódás tartománya: ¹H szűk (0–12 ppm) → gyakori jelátfedés; ¹³C nagyon tág (0–220 ppm) → éles, szinte minden szénatom külön csúcsot ad!",
      "Információtartalom: ¹H csak a hidrogéneket látja, erős ¹H–¹H csatolással (multiplicitás = szomszédság); ¹³C közvetlenül mutatja a szénvázat ÉS a H-mentes csoportokat is (C=O, C≡N, kvaterner C), és rutinszerű ¹H-lecsatolással minden szén egyetlen éles szinguletet ad."
    ],
    workedDrills: [
      {
        prompt: "Milyen hibát vét, aki egy rutin ¹³C-NMR spektrum csúcsmagasságait arányosítani próbálja a szénatomok számával?",
        given: "Etil-acetát ¹³C spektrum (MolVil_23, 58. dia): C=O csúcs alacsony, CH3 és OCH2 magas!",
        solutionSteps: [
          "A H-t nem hordozó kvaterner/karbonil szenek lassabban relaxálnak (hosszabb T1) és nem kapnak NOE-erősítést a ¹H-besugárzástól → csúcsuk sokkal alacsonyabb!",
          "Ezért a rutin ¹³C-NMR csúcsai NEM integrálhatók közvetlenül a protonszám/szénszám megadására — ellentétben az ¹H-NMR-rel."
        ],
        finalAnswer: "¹H előnye: nagy érzékenység, pontos integrál és csatolás; ¹³C előnye: 0–220 ppm tág felbontás, látszanak a H-mentes szenek (C=O, C≡N); ¹³C hátránya: 1,1% gyakoriság, gyengébb érzékenység, nem integrálható.",
        trapNote: "Mindhárom dimenziót (érzékenység/izotóp, ppm skála, H-mentes szénváz + lecsatolás/integrál) érdemes megnevezni a maximális pontért!"
      }
    ]
  }
];
