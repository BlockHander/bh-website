// Mind a 8 szerves kémiai modul mély, első elvekből építkező tananyaggal és mind a 15 előadásvideóval

export const MODULES = [
  {
    id: "bevezetes",
    order: 1,
    code: "01",
    title: "Bevezetés a szerves kémiába",
    subtitle: "Molekuláris reprezentáció, SMILES, Lewis és rezonancia, hibridizáció és másodrendű erők",
    causalLink: "Minden más ebből indul: ha nem látod, hogyan oszlanak el az elektronok (Lewis, sp²/sp³, polaritás), nem érted meg sem a molekula térbeli alakját, sem a forráspontokat, sem azt, hol támad később egy nukleofil.",
    bigQuestion: "Hogyan írjuk le egyértelműen egy molekula szerkezetét, és hogyan szabja meg az elektroneloszlás a fizikai tulajdonságait?",
    labId: "smiles",
    sourceSlides: "Molvil_15_szerves_bevezeto-2021.pdf (20 dia), Szerves ea.pdf 1–20., 44–54. dia",
    videos: [
      { title: "Szerves vegyületek és reprezentációjuk", url: "https://youtu.be/GrlafTTcaAo", kind: "Előadás" }
    ],
    lessons: [
      {
        id: "bev-rep",
        title: "A szerkezeti képlettől a SMILES-ig és InChI-ig",
        slideRef: "Molvil_15 · 2–15. dia",
        intuition: "A TIC10 rákellenes molekula 2014-es esete bizonyította, hogy egy rosszul leírt vagy félreolvasott szerkezeti képlet milliárdos szabadalmi hibához és hatástalan szerhez vezethet. Az összegképlet (pl. C2H6O) csak az atomok darabszámát mondja meg, nem árulja el, hogy etanolt vagy dimetil-étert tartasz a kezedben.",
        mechanism: "A három rajzos modell egyre tömörül: (1) Teljes Lewis-képlet minden atomot, kötést és nemkötő elektronpárt kiír — mechanizmusokhoz kiváló, nagy molekuláknál áttekinthetetlen. (2) Gyökcsoportos képlet (CH3CH2OH) összevonja a H-kat és elhagyja az egyszeres kötéseket. (3) Vonalas (váz) képletben a töréspontok és láncvégek jelölik a szénatomokat, a C–H kötések rejtettek, a heteroatomokat és a hozzájuk kötött H-kat kiírjuk. Számítógépes rögzítésre a SMILES született (Weininger, 1986): atomok vegyjellel, implicit H a normál vegyértékig, `=` kettős és `#` hármas kötés, `( )` elágazás, kisbetűs atomok aromás rendszerre, számjegyek (`C1...1`) gyűrűzárásra, `[NH4+]` vagy `[2H]` töltésre és izotópra. Az InChI 5 rétegben (konnektivitás, H/tautoméria, izotóp, sztereokémia, elektronika) normalizál és kanonizál.",
        workedExamples: [
          {
            title: "SMILES dekódolás: NC(C)C(=O)O",
            steps: [
              "N → terminális -NH2 aminocsoport (N vegyértéke 3 → 2 implicit H).",
              "C → kapcsolódik az N-hez; mellette `(C)` elágazásként egy metil (-CH3) áll rajta (marad 1 implicit H).",
              "C(=O)O → az elágazás után a főlánc a C-től folytatódik: kettős kötéssel O és egyszeressel OH → -COOH karboxilcsoport.",
              "Szabályos név: 2-aminopropánsav (alanin)."
            ]
          },
          {
            title: "Töltött ionok, izotópok és gyűrűk SMILES-ban",
            steps: [
              "Szögletes zárójel kikapcsolja az alapértelmezést: `[NH4+]` ammóniumion, `[OH-]` hidroxidion, `[Fe+2]` vas(II)ion, `[2H]O[2H]` nehézvíz (D2O).",
              "Gyűrűk: `C1CCCCC1` ciklohexán; `C1=CCCCC1` ciklohexén; `c1ccccc1` benzol (kisbetűs `c` = aromás sp²!); `c1cc2ccccc2cc1` naftalin; `C12C3C4C1C5C4C3C25` kubán."
            ]
          }
        ],
        examTraps: [
          "A SMILES lánc iránya NEM mindig a leghosszabb IUPAC-lánc! A `CC(CC)CCC` helyes neve 3-metilhexán, NEM 2-etilpentán.",
          "A zárójel belsejében az atom az előtte lévő atomhoz kötődik, majd a zárójel bezárása után a következő atom NEM a zárójel végéhez, hanem a zárójel előtti atomhoz kapcsolódik vissza!"
        ],
        keyTerms: ["Lewis-képlet", "Vonalas képlet", "SMILES", "InChI", "Kanonizálás", "Egyértelműség"],
        socraticCheck: {
          prompt: "Melyik molekulát írja le pontosan a `CC(C)C(=O)O` SMILES kód?",
          options: [
            "Butánsav (egyenes 4 szénlánc)",
            "2-metilpropánsav (izobutánsav)",
            "Metil-propionát (észter)"
          ],
          correctIndex: 1,
          why: "A 2. szénatomhoz egy `(C)` metil-elágazás kapcsolódik, majd a főág folytatódik a `C(=O)O` karboxilcsoporttal → (CH3)2CH-COOH = 2-metilpropánsav."
        }
      },
      {
        id: "bev-lewis-rez",
        title: "Lewis-korlátok, oktett-szabály és rezonancia",
        slideRef: "Molvil_15 · 16–20. dia",
        intuition: "Sok molekula valós elektroneloszlását egyetlen pálcikás képlet meghamisítja: a benzolban vagy a karboxilátionban két azonos hosszúságú kötés van, mégis az egyik rajzon egyszeres, a másikon kettős. A rezonancia nem két molekula ide-oda ugrálása, hanem egy köztes valóság két papíron lerajzolt közelítése.",
        mechanism: "A kovalens kötésben a második periódus elemei (C, N, O, F) a nemesgáz-oktettet (8 vegyértékelektron) igyekeznek elérni, a nem kötő vegyértékelektronok nemkötő elektronpárt alkotnak. A rezonáns határszerkezetek szigorú szabályai: (1) mindegyik érvényes Lewis-képlet, (2) az atommagok helye, száma és kötésszögei NEM változnak (csak a π- és nemkötő elektronok mozognak!), (3) azonos a párosítatlan elektronok száma, (4) a kisebb energiájú határszerkezet dominál (teljes oktett, több kötés, minimális töltésszeparáció, negatív töltés a nagyobb EN-ű O/N atomon), (5) ha egy töltés több atomon megoszlik, az **rezonancia-stabilizálást** eredményez.",
        workedExamples: [
          {
            title: "Miért gyenge bázisok az amidok az aminokhoz képest?",
            steps: [
              "Az aminokban (R–NH2) a N nemkötő elektronpárja lokalizált → könnyen vesz fel protont (bázisos).",
              "Az amidokban (R–C(=O)–NH2) a N nemkötő párja átfed a karbonil π*-pályájával: az egyik határszerkezet `R-C(=O)-NH2`, a másik `R-C(O⁻)=NH2⁺`.",
              "Mivel a nemkötő elektronpár delokalizálódik az oxigén felé (részleges C=N kettős kötés!), a nitrogén sokkal kevésbé képes protont megkötni → az amidok stabilak és alig bázisosak."
            ]
          }
        ],
        examTraps: [
          "Soha ne írd, hogy a rezonanciaszerkezetek gyorsan átalakulnak egymásba! Ez csak a tautomériára igaz (ott egy H-atom valóban áthelyeződik); a rezonancia csak elektron-ábrázolási fogás."
        ],
        keyTerms: ["Oktett-szabály", "Nemkötő elektronpár", "Rezonancia-stabilizálás", "Töltésszeparáció", "Amid rezonancia"],
        socraticCheck: {
          prompt: "Miben különbözik a rezonancia a keto-enol tautomériától?",
          options: [
            "A rezonanciánál csak elektronok helyeződnek át azonos atomkoordináták mellett, míg tautomériánál egy H-atom és a kötésrend is valóságosan átrendeződik.",
            "A tautoméria gyorsabb a rezonanciánál.",
            "Mindkettő valós kémiai egyensúly két külön izolálható molekula között."
          ],
          correctIndex: 0,
          why: "A rezonancia határszerkezetek egyetlen molekula elméleti leírásai (atommagok mozdulatlanok); a tautomerek valódi, egymásba alakuló konstitúciós izomerek."
        }
      },
      {
        id: "bev-hibrid-pol",
        title: "Hibridizáció (sp³ vs sp²) és a molekula polaritása",
        slideRef: "Molvil_15 & Szerves ea · 44–53. dia",
        intuition: "Két elektronegatív atom között a kötés erősen poláris (pl. C=O vagy C–Cl), mégis a CO2 és a CCl4 teljesen apoláris. Miért? Mert a polaritás nem skalár szám, hanem háromdimenziós vektorösszeg!",
        mechanism: "A szénatom a 2s és a három 2p pályája keverésével (hibridizációval) hoz létre egyenértékű irányított σ-kötéseket: **sp³** = egy s + három p pálya keveredése → 4 egyenértékű pálya tetraéderes szimmetriában (109,5°, 25% s-jelleg). **sp²** = egy s + két p (pl. px, py) keveredése → 3 hibridpálya síkháromszögben (120°, 33% s-jelleg), míg a maradék pz pálya merőlegesen π-kötést ad. Nagyobb s-jelleg miatt az elektronok közelebb vannak a maghoz → az sp²–sp² σ-kötés rövidebb és erősebb az sp³–sp³ kötésnél! A kötéspolaritást a ΔEN okozza; a **molekula polaritása** az összes kötésdipólus vektorának térbeli eredője.",
        workedExamples: [
          {
            title: "CO2 vs H2O és transz-1,2-diklóretén vs cisz-1,2-diklóretén",
            steps: [
              "CO2: a két C=O kötés erősen poláris, de a lineáris (180°) elrendezés miatt a két azonos nagyságú, ellentétes vektor kioltja egymást → μ = 0 D (apoláris).",
              "Víz (H2O): két nemkötő elektronpár miatt V-alakú (~104,5°) → a két O–H dipólusvektor összegződik → μ = 1,86 D (erősen poláris)."
            ]
          }
        ],
        examTraps: [
          "ZH-klasszikus: ne írd, hogy 'ha minden kötés poláris, a molekula is poláris' — mindig hivatkozz a térbeli szimmetriára és a vektorösszegzésre!"
        ],
        keyTerms: ["sp3 tetraéder", "sp2 síkháromszög", "s-jelleg", "Dipólusmomentum", "Vektorösszegzés"],
        socraticCheck: {
          prompt: "Miért rövidebb és erősebb az sp²–sp² σ-kötés az sp³–sp³ kötésnél?",
          options: [
            "Mert az sp² pályának nagyobb az s-jellege (33% vs 25%), ezért az elektronok átlagosan közelebb vannak az atommaghoz.",
            "Mert az sp² szénatom nagyobb tömegű.",
            "Mert az sp³ szénben több a π-kötés."
          ],
          correctIndex: 0,
          why: "A gömbszimmetrikus s-pálya közelebb húzza a kötőelektronokat az atommaghoz, így nagyobb s-hányaddal tömörebb, erősebb kötés alakul ki."
        }
      },
      {
        id: "bev-masodrendu",
        title: "Másodrendű kölcsönhatások, forráspont és vízoldhatóság",
        slideRef: "Szerves ea · 47–51. dia",
        intuition: "Az etanol (C2H6O) +78 °C-on forr, míg pontosan ugyanolyan képletű és moláris tömegű konstitúciós izomerje, a dimetil-éter (CH3OCH3) már −24 °C-on gáz! Ezt a több mint 100 °C-os ugrást egyetlen különleges másodrendű kötés okozza.",
        mechanism: "A kötéserősségi rangsor: kovalens kötés (~350–415 kJ/mol) >> **H-híd kötés** (~10–40 kJ/mol) > **dipólus–dipólus** és ion–dipólus kölcsönhatás > **London-féle diszperziós erő** (pillanatnyi indukált dipólusok, ~0,5–5 kJ/mol). A H-híd akkor jön létre, ha nagy elektronegativitású atomhoz (O, N, F) közvetlenül kapcsolódó parciálisan pozitív H-atom (donor) egy másik O/N/F atom nemkötő elektronpárjával (akceptor) lép kölcsönhatásba. A vízoldhatóság a 'hasonló a hasonlóban oldódik' elvet követi: a poláris vízmolekulák hidrátburkot vonnak az ionok és poláris/H-hídképes csoportok köré, miközben a hosszú apoláris szénhidrogén-lánc taszítja a vizet (hexán oldhatatlan, etanol korlátlanul elegyedik, hexán-1-ol már csak alig oldódik, mert 6 apoláris C jut 1 OH-ra).",
        workedExamples: [
          {
            title: "4 kritikus H-híd példa a kémiából és biológiából",
            steps: [
              "1. A víz anomális magas forráspontja (+100 °C) és a jég kisebb sűrűsége.",
              "2. Az etanol (+78 °C) vs dimetil-éter (−24 °C): az éterben nincs O–H hidrogén, így egymás között nem képez H-hidat!",
              "3. A DNS két szálának komplementer bázispárosodása (A=T 2 H-híd, G≡C 3 H-híd).",
              "4. A fehérjék másodlagos és harmadlagos szerkezetének (α-hélix, β-redő) stabilizálása az amid N–H és C=O között."
            ]
          }
        ],
        examTraps: [
          "Az éterek oxigénjén VAN nemkötő pár, tehát vízzel (mint H-híd akceptor) még képezhetnek H-hidat (kis láncnál vízoldhatók), de ÖNMAGUKBAN tiszta folyadékként nincs donor H-juk → ezért illékonyak!"
        ],
        keyTerms: ["H-híd kötés", "Diszperziós kölcsönhatás", "Dipólus–dipólus", "Hidrátburok", "Forráspontkülönbség"],
        socraticCheck: {
          prompt: "Miért csökken drasztikusan a vízoldhatóság a metanol → bután-1-ol → hexán-1-ol sorozatban?",
          options: [
            "Mert az egy szem poláris -OH csoportra jutó apoláris szénhidrogén-rész aránya megnő, így a diszperziós kölcsönhatású apoláris lánc megbontja a víz H-híd hálózatát.",
            "Mert a hexán-1-ol hidroxilcsoportja elveszíti a nemkötő elektronpárjait.",
            "Mert a hosszabb szénlánc kovalens kötést hoz létre önmagával."
          ],
          correctIndex: 0,
          why: "Az O/C arány csökkenésével az apoláris szénhidrogén-rész túlsúlyba kerül a poláris H-hídképes fejcsoporthoz képest."
        }
      }
    ]
  },
  {
    id: "nevezektan-konformacio",
    order: 2,
    code: "02",
    title: "Szerves kémiai nevezéktan és konformáció",
    subtitle: "Funkciós csoportok, IUPAC szubsztitúciós nevezéktan, Newman-projekció és ciklohexán szék",
    causalLink: "Miután megismertük a kötéseket és az egyszerű képleteket, itt tanuljuk meg a pontos szisztematikus névadást ÉS azt, hogy az egyszeres σ-kötések körüli forgás milyen 3D alakokat (konformereket) hoz létre.",
    bigQuestion: "Hogyan nevezzük el bármely elágazó vagy gyűrűs szerves molekulát, és melyik 3D konformációba csavarodik energia-minimumra?",
    labId: "conformer",
    sourceSlides: "Molvil_16_szerves_csoportok-2021.pdf (47 dia), Molvil_08gy_nevezektan_full_2021.pdf (14 dia)",
    videos: [
      { title: "Nevezéktan és konformáció (Előadás)", url: "https://youtu.be/0g_1OHshFv4", kind: "Előadás" },
      { title: "Nevezéktan és konformáció (Gyakorlat)", url: "https://youtu.be/dV0xUrtHt-M", kind: "Gyakorlat" }
    ],
    lessons: [
      {
        id: "nev-alkil",
        title: "Szubsztitúciós nevezéktan, rendűség és alkán/cikloalkán szabályok",
        slideRef: "Molvil_16 · 10–15. dia & 08gy · 2–5. dia",
        intuition: "A IUPAC szubsztitúciós nevezéktan olyan, mint egy GPS-cím: először megkeressük a főutcát (leghosszabb lánc), majd onnan számozzuk a házszámokat, amerre a legkisebb számok esnek az elágazásokra.",
        mechanism: "Négy kötelező lépés: (1) **Főlánc kiválasztása**: a legtöbb szénatomot tartalmazó összefüggő lánc. Döntetlen esetén azt a láncot választjuk, amelyiken **több az oldallánc** (és azok egyszerűbbek!). (2) **Számozás**: onnan kezdjük, amelyik véghez hamarabb (kisebb sorszámnál) van szubsztituens; azonos távolságnál a második különbség, majd az ABC-sorrend dönt. (3) **Szubsztituensek és szénatomok rendűsége**: primer (1 C-hez kötődik), szekunder (2), tercier (3), kvaterner (4); az alkilcsoport rendűsége a kapcsolódási C-atom rendűsége alapján: izopropil (szekunder), szek-butil (szekunder), izobutil (primer!), terc-butil (tercier). (4) **Név összerakása**: lokánsok + ABC-sorrend (a `di-, tri-, szek-, terc-` NEM számít az ABC-be, az `izo-` és `ciklo-` IGEN!). Cikloalkánoknál: ha a nyílt lánc több szénből áll, mint a gyűrű, a lánc a főlánc (pl. `4-ciklobutilnonán`); ha a gyűrű nagyobb/egyenlő, a gyűrű az alapvegyület (`1,1-dimetil-3-szek-butilciklopentán`).",
        workedExamples: [
          {
            title: "Gyakorlat Wade 3-4 & 3-14: megtévesztő láncok",
            steps: [
              "`(CH3)2CHCH2CH3` → leghosszabb lánc 4 C, 2-es szénen metil → 2-metilbután.",
              "`CH3CH2CH(CH2CH3)CH(CH3)CH(CH3)2` (vagy 3-4c): vigyázat a kézzel behúzott etilágra! Ha az etilág növeli a láncot, azt is be kell venni a főláncba → 3-etil-2-metilhexán.",
              "`CCCC(C1CCC1)CCCCC`: nyílt lánc = 9 C (nonán) > gyűrű = 4 C (ciklobutil) → 4-ciklobutilnonán."
            ]
          }
        ],
        examTraps: [
          "Az ABC-rendezésben `terc-butil` a `b`-nél van (a `terc-` nem számít), míg `izopropil` az `i`-nél van!",
          "Cikloalkán számozását a több szubsztituenst hordozó szénatomtól kezdjük (pl. `1,1-dimetil-3-ciklopropilciklohexán`, NEM `3,3-dimetil-1-ciklopropil`)."
        ],
        keyTerms: ["Leghosszabb szénlánc", "Lokáns", "Rendűség (1°–4°)", "ABC-sorrend", "Cikloalkán főlánc"],
        socraticCheck: {
          prompt: "Hogyan nevezzük a CH3-CH2-CH(CH2CH3)-CH2-CH2-CH3 molekulát, ha egyenesen írva '3-propilpentánnak' tűnik?",
          options: [
            "3-etilhexán — mert a propilág meghosszabbítja a láncot 6 szénatomra!",
            "3-propilpentán, mert vízszintesen 5 szénatom látható.",
            "2-etilpentán."
          ],
          correctIndex: 0,
          why: "A C3-nál leágazó etil és a 3 szénes jobboldali ág együtt 6 szénatomos hexán főláncot ad, rajta egy 3-etil elágazással."
        }
      },
      {
        id: "nev-funkcios",
        title: "Funkciós csoportok: alkoholok, éterek, karbonil- és karbonsav-származékok",
        slideRef: "Molvil_16 · 16–30. dia & 08gy · 7–8. dia",
        intuition: "A szerves kémia ABC-je a funkciós csoportok felismerése: ugyanaz az oxigénatom egészen más kémiai tulajdonságot ad, ha H-hez kötődik (-OH), ha két szén közt ül (-O-), vagy ha C=O-hoz csatlakozik (-COOH, -COOR, -CONH2).",
        mechanism: "Fontosztályok és szerkezetük: **Alkoholok** (R–OH): **értékűség** = az -OH csoportok száma (1, 2, 3...), **rendűség** = az -OH-t hordozó szénatom rendűsége (primer etanol, szekunder propán-2-ol, tercier 2-metilpropán-2-ol = terc-butanol). **Éterek**: R–O–R' (nincs C=O és nincs O–H). **Aldehidek** (R–CHO) vs **ketonok** (R–CO–R'). **Karbonsavak** (R–COOH) és származékaik: **észter** (R–COOR'), **amid** (R–CONH2 / R–CONHR' — a fehérjék peptidkötése!), **savhalogenid** (R–COX). **Aminok**: az amin rendűsége a nitrogénhez közvetlenül kötött C-atomok száma (primer RNH2, szekunder R2NH, tercier R3N). Primer aminból alkil-halogeniddel alkilezéssel (`R-NH2 + R'-X → R-NH-R' + HX`) szekunder amin nyerhető.",
        workedExamples: [
          {
            title: "Citromsavciklus triviális vs IUPAC nevek (08gy · 8. dia)",
            steps: [
              "Citrát → 3-karboxi-3-hidroxipentándisav; Izocitrát → 3-karboxi-2-hidroxipentándisav.",
              "α-Ketoglutarát → 2-oxopentándisav; Szukcinát → butándisav; Fumarát → but-2-éndisav; Malát → 2-hidroxibutándisav."
            ]
          }
        ],
        examTraps: [
          "Örök csapda: a tercier alkohol szénatom-rendűség alapján tercier (`(CH3)3C-OH`), míg a tercier amin NITROGÉN-rendűség alapján tercier (`(CH3)3N`) — így a terc-butil-amin (`(CH3)3C-NH2`) PRIMER amin, mert a N-hez csak egy C kötődik!"
        ],
        keyTerms: ["Értékűség vs rendűség", "Észter vs éter", "Karbonsavszármazék", "Amidcsoport", "Alkilezés"],
        socraticCheck: {
          prompt: "Milyen rendűségű amin a terc-butil-amin, (CH3)3C–NH2?",
          options: [
            "Primer amin (mert a nitrogénhez csak 1 db szénatom kapcsolódik).",
            "Tercier amin (mert terc-butilcsoport van benne).",
            "Kvaterner ammóniumsó."
          ],
          correctIndex: 0,
          why: "Aminoknál a nitrogénhez közvetlenül kapcsolódó szénatomok száma határozza meg a rendűséget: az -NH2 nitrogénjén csak egy C áll → primer amin."
        }
      },
      {
        id: "nev-newman",
        title: "Szigma-kötés körüli elfordulás, Newman-projekció és a bután konformációi",
        slideRef: "Molvil_16 · 31–39. dia & 08gy · 9–14. dia",
        intuition: "A σ-kötés henger-szimmetrikus az atommagok tengelye körül, így a kötés megtörése nélkül is szabadon foroghat. Mégsem minden szög egyforma kényelmes: ahogy egy zsúfolt liftben sem fordulunk egymás felé orral, a nagy metilcsoportok is minél messzebb kerülnének egymástól.",
        mechanism: "**Konformáció**: a molekula egy σ-kötés körüli elfordulással változó pillanatnyi térbeli elrendeződése. **Konformer**: az energiaprofil helyi minimumában található, viszonylag stabilis konformáció (szobahőmérsékleten gyorsan átalakulnak, kötéselfordulási gát ≈ 12–21 kJ/mol). **Newman-projekcióban** a bután (C2–C3 kötés) négy jellegzetes állása: (1) `0° szin-periplanáris` (teljesen fedő, két -CH3 egymáson): ~21 kJ/mol — torziós + erős sztérikus taszítás, energiagát! (2) `60° / 300° szin-klinális (gauche)`: 3,8 kJ/mol — nyitott, lokális minimum, enyhe sztérikus taszítás. (3) `120° / 240° antiklinális` (fedő): ~15 kJ/mol — energiagát. (4) `180° anti-periplanáris (anti)`: 0 kJ/mol — globális energiaminimum, legstabilabb! A +60° és −60° (300°) gauche konformerek egymás tükörképei → **konformációs enantiomerek**; az anti és a gauche pedig nem tükörképek → **konformációs diasztereomerek**.",
        workedExamples: [
          {
            title: "Miért ugrik meg a fedő állás energiája két okból is?",
            steps: [
              "1. Torziós feszülés: etánban már a H-ek fedő állása is ~12 kJ/mol gátat ad a kötőelektron-párok taszítása és a hiperkonjugáció megszűnése miatt.",
              "2. Sztérikus feszülés (térgátlás): butánban 0°-nál a két nagy metilcsoport elektronfelhői összeütköznek → +9 kJ/mol többlet → összesen ~21 kJ/mol!"
            ]
          }
        ],
        examTraps: [
          "A ZH gyakran kérdezi: 'Melyik rotációs izomer konformációs enantiomer?' Válasz: a két gauche állás (+60° és −60°/300°) egymás tükörképe! Az anti (180°) önmaga szimmetriasíkja miatt akirális."
        ],
        keyTerms: ["Newman-projekció", "Szin-periplanáris", "Szin-klinális (gauche)", "Antiklinális", "Anti-periplanáris"],
        socraticCheck: {
          prompt: "Mi a sztereokémiai viszony a bután anti (180°) és +gauche (60°) konformerei között?",
          options: [
            "Konformációs diasztereomerek (eltérő energiájúak, nem tükörképek).",
            "Konformációs enantiomerek (tükörképek).",
            "Konstitúciós izomerek."
          ],
          correctIndex: 0,
          why: "A +gauche és −gauche egymás konformációs enantiomerjei, míg az anti és a gauche egymásnak nem tükörképei → konformációs diasztereomerek."
        }
      },
      {
        id: "nev-ciklohexan",
        title: "Gyűrűfeszülés és a ciklohexán szék–kád konformációi",
        slideRef: "Molvil_16 · 40–47. dia",
        intuition: "Egy lapos hatszög belső szöge 120°, miközben az sp³ szénatom 109,5°-ot kíván — ezért a ciklohexán 'összegörbül' szék formába, ahol minden szöge pontosan 109,5° ÉS minden kötése tökéletesen nyitott állású lesz.",
        mechanism: "Az égéshők mutatják, hogy a ciklopropán (60°-os szögfeszülés + fedő H-ek) és ciklobután nagyon feszült, a ciklopentán kevéssé, míg a **ciklohexán** a szék konformációban teljesen feszülésmentes! A **kád (boat)** konformáció magasabb energiájú (~29 kJ/mol), mert oldalsó C–H kötései fedő állásban vannak és a két 'zászlórúd' (flagpole) H egymásba ütközik (a **csavart kád** valamivel kedvezőbb). A székben 6 **axiális** (függőlegesen fel/le) és 6 **ekvatoriális** (oldalra kifelé mutató) kötés van. Az axiális szubsztituens **1,3-diaxiális sztérikus taszításba** (gauche helyzet) lép a gyűrű azonos oldali többi axiális csoportjával, míg az ekvatoriális szubsztituens anti helyzetben van → ezért a nagy térigényű csoportok (különösen a *terc*-butil) az **ekvatoriális** pozíciót preferálják. Gyűrűátfordulás (ring flip) során minden axiális ekvatoriálissá válik és fordítva, de cisz/transz viszonyuk NEM változik!",
        workedExamples: [
          {
            title: "Metilciklohexán és diszubsztituált ciklohexánok",
            steps: [
              "Metilciklohexánban szobahőmérsékleten ~95%-ban az ekvatoriális konformer van jelen (ΔG ≈ 7,1 kJ/mol).",
              "Ha C1-en és C4-en cisz-helyzetben van két különböző csoport, mindig az egyik ax, a másik ekv → a nagyobb térigényű (pl. t-Bu) kényszerül ekvatoriálisba."
            ]
          }
        ],
        examTraps: [
          "Sose rajzold a cisz-1,4-ciklohexánt két ekvatoriális kötéssel! Cisz-1,2 és cisz-1,4 esetén mindig 1 ax + 1 ekv; míg cisz-1,3 és transz-1,4 esetén lehet mindkettő ekvatoriális."
        ],
        keyTerms: ["Szék konformáció", "Kád / csavart kád", "Axiális és ekvatoriális", "1,3-diaxiális taszítás", "Gyűrűátfordulás"],
        socraticCheck: {
          prompt: "Mi történik egy cisz-1,3-dimetilciklohexán molekula gyűrűátfordulásakor?",
          options: [
            "A diekvatoriális konformerből diaxiális konformer lesz, de a két metilcsoport továbbra is cisz (azonos oldali) marad.",
            "A cisz-vegyületből transz-vegyület keletkezik.",
            "Mindkét kötés axiálisból szintén axiálisba fordul."
          ],
          correctIndex: 0,
          why: "A gyűrűátfordulás az axiális és ekvatoriális helyzeteket felcseréli, de a felfelé mutató kötések továbbra is felfelé mutatnak, tehát a cisz/transz konfiguráció változatlan."
        }
      }
    ]
  },
  {
    id: "izomeria-sztereokemia",
    order: 3,
    code: "03",
    title: "Izoméria és sztereokémia",
    subtitle: "Konstitúció vs sztereoizoméria, tautoméria, kiralitás, CIP R/S, Fischer/Haworth, enantiomerek és prokiralitás",
    causalLink: "Az élő rendszerek enzimjei és receptorai maguk is királisak: míg egy egyszerű oldószer nem tesz különbséget tükörképek között, az emberi szervezetben az egyik enantiomer gyógyszer, a másik hatástalan vagy mérgező lehet.",
    bigQuestion: "Hogyan osztályozzuk az azonos összegképletű vegyületeket, honnan tudjuk biztosan, hogy egy molekula királis-e, és hogyan jelöljük a térállását?",
    labId: "cip",
    sourceSlides: "Szerves ea.pdf · 86–140. dia, Molvil-09gy_izomeria_2023.pdf (16 dia), MolVil_09gy_szerves_sztereokemia.pdf (13 dia)",
    videos: [
      { title: "Szerves izoméria I.", url: "https://youtu.be/eGDivCIX5ts", kind: "Előadás" },
      { title: "Szerves izoméria II.", url: "https://youtu.be/lc3GpUrMnag", kind: "Előadás" },
      { title: "Izoméria és sztereokémia gyakorlások", url: "https://youtu.be/KVm-XbN7odk", kind: "Gyakorlat" }
    ],
    lessons: [
      {
        id: "izo-oszt",
        title: "Izoméria osztályozása, tautoméria és konformáció vs konfiguráció",
        slideRef: "Szerves ea · 86–100. dia",
        intuition: "Az izoméria családfájának első elágazása egyetlen kérdésen múlik: ugyanabban a sorrendben kapcsolódnak az atomok, vagy nem?",
        mechanism: "**Izomerek**: azonos összegképletű, de eltérő szerkezetű különböző vegyületek. (1) **Konstitúciós (szerkezeti) izomerek**: az atomok kapcsolódási sorrendje (konnektivitás) különbözik (pl. lánc-, helyzeti/regio-, funkciós csoport izoméria). Különleges alcsoport a **tautoméria** (pl. keto–enol, laktám–laktim, uracil formái): itt két konstitúciós izomer egy H-atom és egy kettős kötés gyors, dinamikus vándorlásával **folyamatosan átalakul egymásba**! (2) **Sztereoizomerek**: a kapcsolódási sorrend azonos, csak a térbeli elrendeződés tér el. Belül a **konfigurációs izomerek** (enantiomerek, diasztereomerek, cisz/transz) σ-kötés körüli elfordulással NEM alakíthatók egymásba (kötésbontás kell), míg a **konformációs izomerek** rotációval könnyen egymásba alakulnak, ezért szobahőmérsékleten többnyire nem különíthetők el 'igazi' izomerként (kivéve gátolt rotációjú atropizomerek).",
        workedExamples: [
          {
            title: "SMILES vs InChI tautoméria kezelése (Szerves ea · 93. dia)",
            steps: [
              "Az uracil keto (laktám) és enol (laktim) tautomerjei különböző SMILES kódot kapnak (`C1(=O)C=CNC(=O)N1` vs `C1(O)C=CNC(=O)N=1`), mert a SMILES egy konkrét tautomert rögzít.",
              "Az InChI mobilis hidrogénrétege képes az összes gyorsan átalakuló tautomerre azonos egyedi azonosítót adni."
            ]
          }
        ],
        examTraps: [
          "Az E/Z cisz–transz nevezéktant gyűrűkben és alkénekben egyaránt ellenőrizd: csak akkor van cisz–transz izoméria egy C=C kötésen, ha MINDKÉT kettős kötésű szénatomon két KÜLÖNBÖZŐ csoport ül!"
        ],
        keyTerms: ["Konstitúciós izomer", "Tautoméria", "Keto–enol", "Konfigurációs vs konformációs", "Cisz–transz / E–Z"],
        socraticCheck: {
          prompt: "Miért NEM tekinthetők az etán vagy bután rotációs konformerei szobahőmérsékleten 'igazi' izolálható izomereknek?",
          options: [
            "Mert az egyszeres kötés körüli elfordulási energiagát (~12–21 kJ/mol) jóval kisebb, mint a szobahőmérsékleten rendelkezésre álló termikus energia, így gyorsan egymásba alakulnak.",
            "Mert minden konformer azonos energiájú.",
            "Mert a konformerek atomi kapcsolódása eltérő."
          ],
          correctIndex: 0,
          why: "Az alacsony (~12–21 kJ/mol) rotációs gát szobahőmérsékleten másodpercenként milliószor átugorható, így a konformerek dinamikus elegyként léteznek."
        }
      },
      {
        id: "izo-kiralitas",
        title: "Kiralitás, szimmetriaelemek és sztereogén centrumok",
        slideRef: "Szerves ea · 103–110. dia",
        intuition: "A jobb kezed és a bal kezed tükörképei egymásnak, mégsem tudod a jobb kesztyűt kényelmesen a bal kezedre húzni. Egy molekula pontosan ugyanígy akkor királis, ha nem hozható fedésbe a tükörképével.",
        mechanism: "A kiralitás pontos, általános szerkezeti feltétele: a molekulának **NEM lehet semmilyen rendű tükrözési szimmetriatengelye (Sn)**. Ennek legfontosabb speciális esetei: `S1 = σ` (**szimmetriasík**: két egymásnak tükörképi félre osztja a molekulát) és `S2 = Ci` (**szimmetriacentrum / inverziós centrum**: minden pont átellenes pontjával azonos távolságra ekvivalens). Ha akár σ, akár Ci van → a molekula biztosan **akirális**! Figyelem: forgási szimmetriatengely (Cn, mint a kéz nélküli propellernél) önmagában MÉG megenged kiralitást! **Sztereogén centrum** (IUPAC): olyan atom, amelyhez két ligandum felcserélésével új sztereoizomer jön létre. **Centrális kiralitás**: leggyakrabban sp³ szénatom 4 különböző ligandummal. **Axiális kiralitás**: kiralitáscentrum nélküli molekula, amely egy tengely mentén csavart/gátolt elrendeződés miatt nem hozható fedésbe tükörképével (pl. megfelelően szubsztituált allének `R1R2C=C=CR3R4`, vagy bifenil atropizomerek, vagy a [12]infinitén!).",
        workedExamples: [
          {
            title: "Miért lehet egy több királis centrumos molekula mégis akirális (mezo-vegyület)?",
            steps: [
              "Vegyszerezett klasszikus: (2R,3S)-borkősav. C2 és C3 egyaránt 4 különböző csoportot köt.",
              "Azonban a C2–C3 kötésre merőleges szimmetriasík (σ) — vagy egy másik konformációban inverziós centrum (Ci) — a molekula felső (R) felét pontosan átviszi az alsó (S) félbe.",
              "Mivel van belső tükrözési szimmetriaeleme, a molekula tükörképe forgatással fedésbe hozható önmagával → akirális **mezo-vegyület**, optikailag inaktív!"
            ]
          }
        ],
        examTraps: [
          "ZH-csapda: a mezo-vegyületben VAN két (vagy több) királis centrum, mégis az EGÉSZ molekula akirális a belső szimmetriasík (σ) vagy inverziós centrum (Ci) miatt!"
        ],
        keyTerms: ["Sn tükrözési szimmetriatengely", "Szimmetriasík (σ)", "Szimmetriacentrum (Ci)", "Centrális vs axiális kiralitás", "Mezo-vegyület"],
        socraticCheck: {
          prompt: "Ha egy molekulában találunk egy kétszeres forgástengelyt (C2), de nincs benne sem σ, sem Ci, sem magasabb Sn tengely, akkor a molekula...",
          options: [
            "Királis! (Mert a sima forgástengely Cn nem tiltja a kiralitást, csak az Sn tükrözési szimmetriatengelyek).",
            "Biztosan akirális.",
            "Mindig mezo-vegyület."
          ],
          correctIndex: 0,
          why: "A transz-1,2-dimetilciklobutánban vagy a (P,P)-infiniténben is van C2 forgástengely, mégis királisak, mert nincs bennük tükrözési szimmetriaelem (Sn)."
        }
      },
      {
        id: "izo-cip",
        title: "CIP (R/S), Fischer- és Haworth-projekciók, relatív D/L rendszer",
        slideRef: "Szerves ea · 111–116. dia & 09gy · 2–9. dia",
        intuition: "A (+) és (−) előjel csak egy mért kísérleti szám (merre forgatja a poláros fényt), semmit nem árul el arról, balra vagy jobbra áll az -OH csoport az atomon! Ehhez egy egyértelmű térbeli nyelv, a Cahn–Ingold–Prelog (CIP) szabály kell.",
        mechanism: "**CIP R/S szabályok**: (1) A centrumhoz közvetlenül kötődő atomokat rendszámuk (Z) szerint rangsoroljuk (1 = legnagyobb Z, 4 = legkisebb). Azonos atomoknál a következő kapcsolódó atomhármast hasonlítjuk össze a legmagasabb atomtól kezdve. Kettős/hármas kötéseket fantomatomokkal bontjuk szét (pl. `C=O` úgy számít, mint `C(O,O)`). (2) A 4-es csoportot hátulra forgatjuk. (3) 1→2→3 óramutatóval egyező = **R** (*rectus*), ellentétes = **S** (*sinister*). **Fischer-projekció**: vízszintes kötések felénk (ék), függőlegesek tőlünk el (hátulra) mutatnak. Gyors **VCR-szabály**: ha a 4-es csoport függőleges (Vertical) és 1→2→3 óramutató (Clockwise) = R; ha a 4-es vízszintes (Horizontal), az eredmény megfordul! **D/L relatív konfiguráció**: Emil Fischer vezette be a **D-(+)-glicerinaldehid**hez viszonyítva; cukrokban a legtávolabbi (C5) aszimmetrikus C-n az -OH jobbra = D (aminosavaknál az -NH2 balra = L!). Fontos: az R/S abszolút konfiguráció és a (+)/(−) optikai forgatás iránya között NINCS általános matematikai összefüggés!",
        workedExamples: [
          {
            title: "β-D-glükopiranóz gyűrűszámítás (09gy · 7–9. dia)",
            steps: [
              "Nyílt D-glükóz CIP: C2=R (D), C3=S (L), C4=R (D), C5=R (D).",
              "Gyűrűzáródáskor a C5-OH támadja a C1 aldehidet → új C1 anomér sztereocentrum alakul ki; az összes gyűrűszubsztituens ekvatoriális helyzetű a β-D-glükopiranóz székben, C1 = R(β), C4 = S (mivel C3-C2-O-C1 lánc magasabb prioritású lesz C5-CH2OH-nál!)."
            ]
          }
        ],
        examTraps: [
          "Kettős vizsgacsapda: (1) SOHA ne mondd, hogy az R izomer mindig jobbra (+), az S pedig balra (−) forgat! (2) Ne feledd a Fischer-projekció vízszintes szabályát!"
        ],
        keyTerms: ["CIP prioritás", "Fantomatomok", "R/S konfiguráció", "Fischer VCR szabály", "D/L glicerinaldehid"],
        socraticCheck: {
          prompt: "Hogyan viszonyul egymáshoz egy molekula (R)/(S) betűjele és a poláros fény (+)/(−) forgatási iránya?",
          options: [
            "Nincs köztük általános egyértelmű megfeleltetés: az (R)/(S) csak a térbeli elrendezést, a (+)/(−) csak a kísérletben mért fényforgatás előjelét jelenti.",
            "Minden (R) izomer jobbra (+) forgatja a poláros fényt.",
            "A D-cukrok mindig (S) konfigurációjúak és (−) forgatásúak."
          ],
          correctIndex: 0,
          why: "Például az (S)-tejsav jobbra (+) forgat, de sója (−)-ba vált; a (+)/(−) csak polariméterrel mérhető."
        }
      },
      {
        id: "izo-tulajdonsag",
        title: "Enantiomerek vs diasztereomerek, optikai aktivitás, racemizáció és prokiralitás",
        slideRef: "Szerves ea · 118–138. dia",
        intuition: "Miért választhatók szét két diasztereomer (pl. mezo- és (R,R)-borkősav) kristályai sima desztillációval vagy átkristályosítással, miközben két enantiomert képtelenség egyszerű főzéssel szétválasztani?",
        mechanism: "**Enantiomerek** (egymás nem fedhető tükörképei): minden skaláris fizikai tulajdonságuk (olvadáspont, forráspont, oldhatóság, IR/NMR spektrum) és akirális reagenssel szembeni reaktivitásuk **teljesen azonos**! Csak két dologban térnek el: a lineárisan polarizált fény síkját ellentétes irányba, de azonos szöggel forgatják (**optikai aktivitás**, `[α]`, (+)/(−)), valamint királis környezetben (enzim, királis kromatográfia) eltérően reagálnak. **Diasztereomerek** (nem tükörképi sztereoizomerek): két pont közti távolságok eltérnek bennük → **minden fizikai tulajdonságuk (olvadáspont, polaritás, spektrum) különbözik**, így közönséges módszerekkel elválaszthatók! **Racemizáció**: optikailag tiszta enantiomer 50:50 racém eleggyé alakulása (pl. SN1 köztes síkalkatú karbokationon át), míg **inverzió** az SN2 reakcióban megy végbe. **Homotóp vs enantiotóp**: ha két azonos csoport egyenkénti cseréjével azonos molekula adódik = homotóp (NMR-ben azonos jel!); ha két tükörképi enantiomer adódik = **enantiotóp**, és az őket hordozó szénatom **prokirális** (pl. etanol CH2 két protonja vagy citrát CH2-karboximetil ágai!).",
        workedExamples: [
          {
            title: "Prokiralitás a biokémiában: etanol és citrát",
            steps: [
              "Az etanol `CH3–CH2–OH` C1 szénatomján két H áll. Ha egyiket deuteráljuk (`D`), (R)- vagy (S)-1-deuteroetanolt kapunk — két enantiomert!",
              "Ezért az etanol C1-es H-atomjai **enantiotóp** csoportok, maga a C1 szénatom pedig **prokirális**. Az alkohol-dehidrogenáz enzim kizárólag az egyiket (pro-R H) szakítja le!"
            ]
          }
        ],
        examTraps: [
          "Spektroszkópiával (IR, MS, sima NMR) a konstitúciós izomerek és a diasztereomerek jól megkülönböztethetők, de egy enantiomer pár akirális oldószerben UGYANAZT az 1H-NMR és IR spektrumot adja!"
        ],
        keyTerms: ["Enantiomer vs diasztereomer", "Optikai aktivitás", "Racemizáció vs inverzió", "Homotóp vs enantiotóp", "Prokirális molekula"],
        socraticCheck: {
          prompt: "Melyik állítás IGAZ két enantiomerre (királis adalék nélkül, szokásos akirális közegben)?",
          options: [
            "Forráspontjuk, oldhatóságuk vízben és 1H-NMR spektrumuk teljesen megegyezik; csak az optikai forgatás előjele ellentétes.",
            "Az egyik forráspontja magasabb, ezért frakcionált desztillációval elválaszthatók.",
            "Akirális NaOH-dal reagálva más terméket adnak."
          ],
          correctIndex: 0,
          why: "Akirális térben két tükörképi molekula energiája és minden interatomos távolsága azonos, ezért fizikai tulajdonságaik és spektrumaik azonosak."
        }
      }
    ]
  },
  {
    id: "gyurus-aromas",
    order: 4,
    code: "04",
    title: "Gyűrűs vegyületek és aromaticitás",
    subtitle: "Gyűrűs osztályozás, annulének, heterociklusok, Hückel 4n+2 vs 4n, Frost-kör és konjugált színek",
    causalLink: "Ha több C=C kötést zárunk gyűrűbe, az elektronok hirtelen vagy extrém stabilitást nyernek (aromás), vagy extrém instabilitásba taszítják a molekulát (antiaromás) — ez szabja meg a heterociklusok bázicitását és a molekulák színét is.",
    bigQuestion: "Miért nem addícionál a benzol brómot úgy, mint egy alkén, miért olyan savas a ciklopentadién, és miért bázisos a piridin, míg a pirrol szinte egyáltalán nem?",
    labId: "huckel",
    sourceSlides: "MolVil_18_gyurus_vegyuletek-2020.pdf (44 dia), Molvil_10gy_gyurus-2020.pdf (15 dia), infinitene d2cp00637e.pdf",
    videos: [
      { title: "Gyűrűs vegyületek", url: "https://youtu.be/EtwbxNU2J4E", kind: "Előadás" },
      { title: "Konjugált kettős-kötés rendszerek, Aromaticitás", url: "https://youtu.be/bwkkNXiYZF8", kind: "Előadás" }
    ],
    lessons: [
      {
        id: "gyu-oszt",
        title: "Gyűrűs rendszerek, annulének és Hantzsch–Widman heterociklusok",
        slideRef: "MolVil_18 · 2–6. dia",
        intuition: "A benzol csupán egy gyűszűnyi tagja a hatalmas gyűrűs vegyületcsaládnak: ha a láncvégek záródnak, már egy vagy több közös él/atom mentén egészen új topológiák születnek.",
        mechanism: "Gyűrűs rendszerek osztályozása: **monociklusos** (1 gyűrű, pl. ciklohexán) vs **policiklusos**: izolált (bifenil), **spiro** (1 közös atom), **orto-kondenzált** (2 közös atom, pl. naftalin), **orto- és peri-kondenzált** (több él mentén osztozó, pl. pirén, fluorén), **áthidalt** (norbornán, kubán). **Annulének**: `CnHn` (páros n) vagy `CnHn+1` képletű, maximális számú nem kumulált kettős kötést tartalmazó szubsztituálatlan monociklusos szénhidrogének (pl. [6]annulén = benzol, [8]annulén = ciklooktatetraén). **Heterociklusok**: a gyűrűvázban szén mellett heteroatomot (N, O, S) is tartalmazó gyűrűk; Hantzsch–Widman nevezéktanban osztályozva a **gyűrűtagszám** (3–10), a **heteroatomok száma és minősége** (`oxa-` O, `aza-` N, `tia-` S), valamint a **telítettség** szerint. **Heteroannulének**: annulénből CH → heteroatom (azonos gyűrűméret, pl. benzol → piridin, izoelektronos 6π!) vagy HC=CH → heteroatom (1-gyel kisebb gyűrűméret, pl. benzol → pirrol/furán/tiofén) cserével vezethetők le.",
        workedExamples: [
          {
            title: "Miért izoelektronos a piridin a benzollal?",
            steps: [
              "A benzolban 6 sp² CH egység ad 1–1 pz elektront → 6π rendszer.",
              "A piridinben egy CH helyére sp² N kerül: az öt C (5 e⁻) és a N (1 e⁻) továbbra is pontosan 6 delokalizált π-elektront ad a gyűrűben; a N felesleges elektronpárja kifelé, a gyűrű síkjában elhelyezkedő sp² hibridpályán marad."
            ]
          }
        ],
        examTraps: [
          "Ne írd, hogy az annulénben kumulált (C=C=C) kötések lehetnek! A definíció szigorúan kiköti: *nem kumulált*, maximális számú kettős kötés."
        ],
        keyTerms: ["Monociklusos vs policiklusos", "Annulén", "Heterociklus", "Hantzsch–Widman", "Heteroannulén"],
        socraticCheck: {
          prompt: "Melyik állítás írja le pontosan a Hantzsch–Widman osztályozás szempontjait heterociklusos vegyületekre?",
          options: [
            "Gyűrűtagszám (3–10), a heteroatomok minősége (oxa/aza/tia) és száma, valamint a telítettség foka.",
            "Kizárólag a szubsztituensek ABC-sorrendje.",
            "Csak a molekulatömeg és a forráspont."
          ],
          correctIndex: 0,
          why: "A Hantzsch–Widman név az előtagból (heteroatom minősége+száma) és a tőből (gyűrűméret + telítettség) épül fel."
        }
      },
      {
        id: "gyu-huckel",
        title: "Rezonanciaenergia, Hückel 4n+2 szabály és a Frost-kör",
        slideRef: "MolVil_18 · 8–24., 31–41. dia & 10gy · 7–12. dia",
        intuition: "Miért robban a ciklobutadién még mínusz fokokon is, miközben a benzol szobahőn békésen ellenáll? A csúcsra állított sokszög (Frost-kör) megmutatja, hogy a 6π elektron pontosan lezárja az összes kötő molekulapályát, míg a 4π két félkész gyököt hagy nemkötő pályákon!",
        mechanism: "**Benzol vs hipotetikus ciklohexatrién**: a benzol minden C–C kötése azonos (1,40 Å; vö. C=C 1,32 Å, C–C 1,48 Å), és hidrogénezéshője/atomizációs hője **36 kcal/mol-lal (rezonanciaenergia!)** stabilabb a lokalizált szerkezetre számítottnál (mért atomizációs hő 1323 vs számított 1289 kcal/mol). **Aromaticitás 3 feltétele (Hückel)**: (1) gyűrűs, folyamatosan konjugált pz pályarendszer, (2) koplanáris (vagy közel koplanáris) atomváz, (3) **4n + 2** delokalizált π-elektron (2, 6, 10, 14...). **Antiaromaticitás**: ha (1) és (2) teljesül, de **4n** π-elektron (4, 8, 12...) van benne → Frost-körön két félig töltött nemkötő MO adódik → **sokkal instabilabb** még a megfelelő nyílt láncú vegyületnél is (pl. 1,3-ciklobutadién 4π, téglalap alakú torzulás!). Ha a molekula ki tud hajolni a síkból (pl. **ciklooktatetraén**, C8H8, 8π → kád alakot vesz fel!), akkor inkább **nemaromássá** válik, hogy elkerülje az antiaromás destabilizációt!",
        workedExamples: [
          {
            title: "Aromás ionok: Ciklopentadienid-anion és Tropilium-kation",
            steps: [
              "Ciklopentadién (pKa ≈ 16 — szokatlanul savas szénhidrogén!): egy H⁺ leadásával az sp³ CH2 sp²-vé válik, a visszamaradó elektronpárral pedig 6π elektronos, gyűrűs, planáris **ciklopentadienid-anion** jön létre (n=1 aromás!).",
              "Cikloheptatrién-kation (tropilium, C7H7⁺): 3 kettős kötés (6π) + üres pz pálya → folyamatos konjugáció, 6π → extrém stabil aromás kation!",
              "Ciklooktatetraén + 2 Na → 10π elektronos planáris ciklooktatetraenid-dianion (4·2+2 = 10 → aromás lesz!)."
            ]
          },
          {
            title: "[12]Infinitén (kiegészítő anyag: d2cp00637e.pdf)",
            steps: [
              "12 benzolgyűrűből csavarodott D2 szimmetriájú kétélű (Lk=2) királis szénrendszer 48 π-elektronnal.",
              "Bár a naiv Möbius-számolás antiaromásnak jósolná, az élmenti nem-kereszteződő diatróp gyűrűáramok és a rétegzett π–π kölcsönhatás miatt az egész molekula aromás árnyékolást mutat."
            ]
          }
        ],
        examTraps: [
          "A ZH kedvenc kérdése: 'Miért nem antiaromás a ciklooktatetraén?' Válasz: mert 8π elektronnal planárisan antiaromás lenne, ezért kád (nem-planáris) alakba hajlik és nemaromás marad!"
        ],
        keyTerms: ["Hückel 4n+2", "Antiaromás 4n", "Rezonanciaenergia", "Frost-kör", "Ciklopentadienid", "Ciklooktatetraén"],
        socraticCheck: {
          prompt: "Miért szokatlanul erős sav a ciklopentadién (pKa ≈ 16) a legtöbb alkánhoz (pKa ≈ 50) képest?",
          options: [
            "Mert deprotonálásával egy folyamatosan konjugált, planáris, 6π elektronos aromás anion (ciklopentadienid-anion) képződik.",
            "Mert oxigénatom van a gyűrűjében.",
            "Mert a ciklopentadién eleve antiaromás és felbomlik."
          ],
          correctIndex: 0,
          why: "A konjugált bázis aromás stabilizálása (4n+2 = 6π) óriási mértékben megkönnyíti a proton leadását."
        }
      },
      {
        id: "gyu-hetero-szin",
        title: "Piridin vs Pirrol bázicitása és a konjugáció hatása a színre",
        slideRef: "MolVil_18 · 28–32. dia & 10gy · 2–6., 13. dia",
        intuition: "Mind a piridin, mind a pirrol aromás, és mindkettőben egyetlen nitrogénatom ül egy nemkötő elektronpárral. Mégis a piridin vígan protonálódik, míg a pirrolról csak erős savval csikarható ki — pontosan azért, mert a pirrol elektronpárja 'főállásban' tartja össze a gyűrű aromás szextettjét!",
        mechanism: "**Piridin vs pirrol (Wade 16-34)**: A **piridinben** a 6π elektronpályát 5 szénatom és a nitrogén 1-1 pz elektronja adja; a N nemkötő párja **az aromás rendszeren kívül**, a gyűrű síkjában lévő sp² pályán ül → könnyen fogad protont (bázisos, mert protonálva sem szűnik meg az aromaticitás!). A **pirrolban** csak 4 szénatom van (4π e⁻), ezért a nitrogén **beadja a nemkötő elektronpárját** a π-szextettbe, hogy meglegyen a 6π aromás állapot! Protonálódásakor ez a pár lekötődne a H⁺-hoz és az aromaticitás elveszne → alig bázisos! **Konjugált kettős kötések és szín**: minél hosszabb a folytonos konjugált sp² rendszer (etén 171 nm → butadién 217 nm → hexatrién 258 nm → likopin >450 nm), annál jobban **csökken a HOMO–LUMO energiakülönbség** → a molekula nagyobb hullámhosszú (kisebb energiájú) fotonokat nyel el, így az UV-ből átcsúszik a látható fénybe (színes vegyületek!).",
        workedExamples: [
          {
            title: "Imidazol (hisztidin oldallánc) két nitrogénje",
            steps: [
              "Az 5-tagú imidazolgyűrűben két nitrogén van: az egyikhez H kapcsolódik (pirrol-típusú: párja az aromás 6π-ben van, NEM bázisos!), a másik csak gyűrűtag (=N–, piridin-típusú: párja sp² pályán kívül ül → ez a BÁZISOS nitrogén protonálódik!)."
            ]
          }
        ],
        examTraps: [
          "Ha egy 15-39-es típusú színes-e feladatban az sp² konjugációt egyetlen sp³ CH2 vagy CH csoport megszakítja (pl. két külön benzolgyűrű között -CH2- van), a konjugáció NEM fut át rajta → nem tolódik a látható tartományba!"
        ],
        keyTerms: ["Piridin bázicitás", "Pirrol π-szextett", "Imidazol két N-je", "HOMO–LUMO rés", "Konjugáció kiterjedése"],
        socraticCheck: {
          prompt: "Miért lényegesen gyengébb bázis a pirrol a piridinnél?",
          options: [
            "Mert a pirrol nitrogénjének nemkötő elektronpárja részese a 6π aromás rendszernek, így protonálódása tönkretenné az aromaticitást.",
            "Mert a piridin 6 tagú gyűrű, a pirrol pedig csak 5 tagú, és az oxigén miatt.",
            "Mert a pirrol antiaromás."
          ],
          correctIndex: 0,
          why: "A piridin N nemkötő párja egy szabad sp² pályán kívül van (protonálható); a pirrol N elektronpárja a pz π-szextettet adja."
        }
      }
    ]
  },
  {
    id: "biomolekulak",
    order: 5,
    code: "05",
    title: "Fehérjék, örökítőanyag és szénhidrátok építőkövei",
    subtitle: "α-aminosavak, ikerion és pI, peptidkötés, purin/pirimidin bázisok, ribóz vs dezoxiribóz, cukrok",
    causalLink: "Most már az összes szerves kémiai eszközt (funkciós csoportok, kiralitás, H-hidak, rezonancia) látjuk egyszerre működni az élet molekuláiban: egyetlen cisztein tiol vagy egyetlen ribóz 2'-OH dönt DNS és RNS, szerkezet és stabilitás között.",
    bigQuestion: "Hogyan ad az aminosavak ikerionos szerkezete pH-függő töltést és peptid-vázat, és hogyan épül fel a DNS 5'→3' savas cukor-foszfát gerince?",
    labId: "bio",
    sourceSlides: "Szerves ea.pdf · 180–189. dia + Video: Fehérjék és örökítőanyag építőkövei",
    videos: [
      { title: "Fehérjék és örökítőanyag építőkövei", url: "https://youtu.be/n18jnq3lyMM", kind: "Előadás" }
    ],
    lessons: [
      {
        id: "bio-as",
        title: "α-Aminosavak szerkezete, osztályozása és az ikerion (pI)",
        slideRef: "Szerves ea · 180–184. dia",
        intuition: "Miért olvad az alanin csak közel 300 °C-on (bomlással), mint egy konyhasó-kristály, miközben hasonló molekulatömegű szerves savak már szobahőmérsékleten folyadékok? Mert az aminosav saját magával belső sóvá alakul!",
        mechanism: "A fehérjealkotó α-aminosavakban a karboxilcsoport (-COOH, C1) melletti 2. szénatom — a biokémiai görög jelölés szerint az **α-szén** — hordozza a bázisos aminocsoportot (-NH2), egy H-t és az R oldalláncot. A **glicin** (R = H) kivételével mindegyik királis (természetben L-sor; CIP-ben L-cisztein kivételével mind S!). **Osztályozás az R oldallánc szerint**: (1) apoláris/neutrális (glicin, alanin, valin, leucin, izoleucin, metionin, prolin [gyűrűs szekunder amin], fenilalanin, triptofán [indol]), (2) poláris/neutrális (szerin, treonin, cisztein [tiol -SH → diszulfidhíd S–S!], tirozin, aszparagin, glutamin), (3) **savas** (−COOH oldallánc: aszparaginsav, glutaminsav), (4) **bázisos** (NH2 / guanidino / imidazol: lizin, arginin, hisztidin). **Poláris oldószerben (víz)**: a savas -COOH átad egy protont a bázisos -NH2-nek → **ikerion (zwitterion)**: `H3N⁺–CH(R)–COO⁻`. Azon a pH-értéken, ahol az átlagos nettó töltés nulla, található az **izoelektromos pont (pI)**: semlegeseknél ~5–6, savas oldalláncnál erősen savas (pI ≈ 2,8–3,2), bázisos oldalláncnál lúgos (pI ≈ 9,7–10,8)!",
        workedExamples: [
          {
            title: "Cisztein diszulfidhídja (–S–S–) és a fehérje harmadlagos szerkezete",
            steps: [
              "Két cisztein –CH2–SH tiolcsoportja enyhe oxidációval (`2 R-SH → R-S-S-R + 2H⁺ + 2e⁻`) kovalens diszulfidhidat képez.",
              "Ez a kovalens keresztkötés rögzíti a távoli láncszakaszok egymáshoz viszonyított téralkatát (tercier szerkezet)."
            ]
          }
        ],
        examTraps: [
          "Ha megkérdik: 'Miért neutrális az alanin, ha nincs más csoportja, mégis az -NH2 bázisos és -COOH savas?' Válasz: mert semleges vizes oldatban belső protoncserével nettó 0 töltésű ikeriont alkot!"
        ],
        keyTerms: ["α-aminosav", "Glicin akiralitása", "Ikerion (zwitterion)", "Izoelektromos pont (pI)", "Diszulfidhíd"],
        socraticCheck: {
          prompt: "Miért ~2,8 az aszparaginsav izoelektromos pontja (pI), miközben a liziné ~9,7?",
          options: [
            "Mert az aszparaginsav extra -COOH oldalláncát csak alacsony pH-n lehet protonáltan (semleges nettó töltésűként) tartani, míg a lizin extra -NH2 csoportja csak magas pH-n deprotonálódik.",
            "Mert a lizin nem képez ikeriont.",
            "Mert az aszparaginsav D-konfigurációjú."
          ],
          correctIndex: 0,
          why: "A pI két legközelebbi semleges átmenet pKa átlaga: két savas csoportnál a savas, két bázisos csoportnál a lúgos tartományba esik."
        }
      },
      {
        id: "bio-peptid",
        title: "Peptidkötés, rezonancia és fehérjeszerkezet (α-hélix, β-redő)",
        slideRef: "Szerves ea · 180–183. dia + Molvil_15",
        intuition: "A peptidkötés papíron csak egy egyszerű C–N szigma-kötés, mégis merev és síkalkatú, mint egy kettős kötés — emiatt nem rogyik össze a fehérjelánc, hanem pontos hélixszé és redővé tekeredik.",
        mechanism: "**Peptidkötés**: két aminosav kondenzációs reakcióval (vízkilépéssel) kapcsolódik az egyik α-karboxil- és a másik α-aminocsoportja között → **szekunder amidcsoport (`–C(=O)–NH–`)** jön létre (dipeptid: N-terminális szabad amincsoporttól a C-terminális szabad karboxil felé olvasva!). A karbonilcsoport elektronvonzó hatása és a N nemkötő párjának delokalizációja miatt a C–N kötés ~40% kettős kötés karakterű (rezonanciaszerkezet: `–C(O⁻)=N⁺H–`), így **planáris és gátolt rotációjú**, valamint nem protonálódik (gyenge bázicitás). **Másodlagos szerkezet**: az egymástól bizonyos távolságra lévő gerinc-amidok `C=O` (akceptor) és `N–H` (donor) csoportjai között kialakuló szabályos **H-híd kötés-hálózat** hozza létre az **α-hélixet** (intralánc H-hidak i és i+4 között) és a **β-redőt** (láncok/szakaszok közti H-hidak).",
        workedExamples: [
          {
            title: "Amid rezonancia: miért stabil és nem bázisos a peptidkötés?",
            steps: [
              "1. határszerkezet: `R–C(=O)–NH–R'` (semleges).",
              "2. határszerkezet: `R–C(O⁻)=N⁺H–R'` (a N nemkötő párja átlép a C–N kötésbe, a π-pár felugrik az O-ra).",
              "Következmény: a N elektronpárja lefoglalt → vizes oldatban pH 0–14 között nem protonálódik le!"
            ]
          }
        ],
        examTraps: [
          "A peptidkötést összetartó kémiai kötés KOVALENS (amidkötés), de az α-hélixet és β-redőt másodrendű H-HIDAK stabilizálják!"
        ],
        keyTerms: ["Peptidkötés", "Kondenzáció (–H2O)", "Amid rezonancia", "α-hélix", "β-redő"],
        socraticCheck: {
          prompt: "Melyik kölcsönhatás tartja össze elsősorban az α-hélix másodlagos fehérjeszerkezetet?",
          options: [
            "A peptidgerinc C=O és N–H csoportjai közötti másodrendű hidrogén-híd kötések.",
            "Cisztein diszulfidhidak.",
            "Ionos sóhidak az α-szénatomok között."
          ],
          correctIndex: 0,
          why: "A szabályos tengelymenti H-híd lánc (i-edik C=O és i+4-edik N–H) hozza létre az α-hélix csavarodását."
        }
      },
      {
        id: "bio-nukleinsav",
        title: "Nukleinsavak: purin/pirimidin bázisok, cukor-foszfát váz és szénhidrátok",
        slideRef: "Szerves ea · 185–189. dia",
        intuition: "Furcsának tűnik: miért hívjuk dezoxiribonukleinsavnak (SAVnak!), amikor benne négy nitrogéntartalmú BÁZIS kódolja az információt? Mert a molekulalánc külsejét foszforsav-észterek szegélyezik, amelyek vizes közegben leadják protonjukat!",
        mechanism: "**Bázisok**: kétgyűrűs **purinok** (Adenin A, Guanin G) és egygyűrűs **pirimidinek** (Citozin C, Timin T, Uracil U). Mindkettőben közös: A, G, C; a **DNS**-ben **T** (5-metiluracil), míg az **RNS**-ben **U** szerepel! **Cukorkomponens**: öt tagú furanózgyűrű — RNS-ben **β-D-ribóz** (C2'-n `-OH` van), DNS-ben **2-dezoxi-β-D-ribóz** (C2'-ről hiányzik az oxigén → csak `-H` van, ami megakadályozza a lúgos lánchasadást, ezért stabil az örökítőanyag!). **Nukleozid** = bázis + cukor; **Nukleotid** = nukleozid + foszfátcsoport (C5'-en). A szálat **3'→5' foszfodiészter kötés** fűzi össze, a **foszfátcsoport disszociációja miatt a nukleinsavak savasak**. **Komplementer bázispárok** (purin–pirimidin!): **A=T (2 H-híd)** és **G≡C (3 H-híd)**. **Szénhidrátok**: aldehid csoporttal **aldóz** (glükóz, ribóz), ketocsoporttal **ketóz** (fruktóz); gyűrűtagszám szerint 5-tagú furanóz / 6-tagú piranóz (pentóz = 5 C, hexóz = 6 C); szacharóz = α-D-glükóz + β-D-fruktóz 1→2 glikozidos kötéssel.",
        workedExamples: [
          {
            title: "Komplementer DNS-szál írása (ZH-08/5. kérdés)",
            steps: [
              "Adott szál: `5'-ACTTGACCG-3'`",
              "Bázispár-csere (A↔T, G↔C): `T-G-A-A-C-T-G-G-C`",
              "Antiparallel irány megjelölése: `3'-TGAACTGGC-5'` (vagy `5'-CGGTCAAGT-3'`)."
            ]
          }
        ],
        examTraps: [
          "Vigyázz a két gyakori keverésre: (1) purin (2 gyűrű: A, G) vs pirimidin (1 gyűrű: C, T, U — hosszabb név, KISEBB gyűrű!), (2) A–T között 2, G–C között 3 H-híd van!"
        ],
        keyTerms: ["Purin (A,G)", "Pirimidin (C,T,U)", "Ribóz vs 2-dezoxiribóz", "Nukleozid vs nukleotid", "Foszfodiészter 3'→5'", "Aldóz vs ketóz"],
        socraticCheck: {
          prompt: "Miért kémiailag jóval stabilabb a DNS vizes lúgos közegben az RNS-nél?",
          options: [
            "Mert a DNS 2-dezoxiribóz cukorjából hiányzik a reaktív C2'-OH csoport, amely az RNS-ben képes megtámadni a szomszédos foszfodiészter kötést.",
            "Mert a DNS-ben nincs foszfátcsoport.",
            "Mert az RNS csak pirimidinekből áll."
          ],
          correctIndex: 0,
          why: "A ribóz 2'-OH csoportja belső nukleofilként elhasíthatja a foszfodiészter-kötést; ennek hiányában (2-dezoxi) a DNS hosszú távon is stabil marad."
        }
      }
    ]
  },
  {
    id: "reakciokinetika",
    order: 6,
    code: "06",
    title: "Reakciókinetika",
    subtitle: "Reakciósebesség, integrált törvények, elemi lépés, intermedier vs TS, Arrhenius, katalízis és ΔG°",
    causalLink: "Egy reakció lehet termodinamikailag kedvező (ΔG° < 0), mégsem indul el szobahőmérsékleten (pl. gyémánt → grafit vagy metán + klór sötétben). A kinetika mondja meg, milyen gyorsan és milyen köztes lépcsőkön át jutunk el a termékhez.",
    bigQuestion: "Mit mér a kísérleti sebességi egyenlet, miben különbözik a köztitermék az átmeneti állapottól, és miért gyorsít drámaian a hőmérséklet és a katalizátor?",
    labId: "kinetics",
    sourceSlides: "MolVil_20_reakciokinetika_2020.pdf (20 dia) + Szerves ea.pdf 190–201. dia",
    videos: [
      { title: "A reakciókinetika alapjai", url: "https://youtu.be/7aC7zH0Nix0", kind: "Előadás" }
    ],
    lessons: [
      {
        id: "kin-seb",
        title: "Reakciósebesség, részrendek és integrált sebességi törvények",
        slideRef: "MolVil_20 · 3–7. dia",
        intuition: "Az A + B → 2 C egyenletben kétszer olyan gyorsan keletkezik a C, mint ahogy az A fogy. Ha azt akarjuk, hogy egyetlen, egységes sebességszám írja le az egész reakciót, el kell osztanunk a sztöchiometriai együtthatókkal — és a fogyó reaktánsok elé mínusz jelet kell tennünk, hogy a sebesség pozitív legyen.",
        mechanism: "Homogén, állandó térfogatú `A + B → 2 C` reakció sebessége: `v = -d[A]/dt = -d[B]/dt = +(1/2)·d[C]/dt`. A **sebességi egyenlet** `v = k · [A]^rA · [B]^rB`, ahol a **részrendeket (rA, rB) és a bruttó rendűséget KÍSÉRLETILEG kell meghatározni** (nem szabad automatikusan a sztöchiometriából kiolvasni!). **Integrált sebességi törvények**: (1) **Elsőrendű** (`v = k[A]`): `[A](t) = [A]0 · e^(-kt)`, azaz **`ln[A]` vs `t`** ad **egyenest** (−k meredekséggel, állandó felezési idő `t1/2 = ln2 / k`). (2) **Másodrendű** (`v = k[A]^2`): **`1/[A]` vs `t`** ad **egyenest** (+k meredekséggel, `t1/2 = 1/(k[A]0)`). A **molekularitás** kizárólag egyetlen elemi lépésre érvényes elméleti szám (unimolekuláris = 1 részecske, bimolekuláris = 2 részecske ütközése).",
        workedExamples: [
          {
            title: "SN2 vs SN1 sebességi egyenlet (ZH-11 & ZH-12)",
            steps: [
              "SN2 (bimolekuláris, másodrendű): `CH3Br + OH⁻ → CH3OH + Br⁻`, sebesség `v = k[CH3Br][OH⁻]`.",
              "SN1 (többlépéses, kinetikailag elsőrendű!): `(CH3)3CBr + 2 H2O → (CH3)3COH + H3O⁺ + Br⁻`, sebesség `v = k[(CH3)3CBr]`."
            ]
          }
        ],
        examTraps: [
          "Klasszikus csapda: 'egy többlépéses reakció rendje és molekularitása ugyanaz' → HAMIS! Molekularitás csak elemi lépésre értelmezhető, míg a kinetikai rendűség a teljes mechanizmus kísérleti eredője (pl. az SN1 több lépésből áll, mégis 1. rendű!)."
        ],
        keyTerms: ["Reakciósebesség", "Reakciórend", "Molekularitás", "ln[A] vs t (1. rend)", "1/[A] vs t (2. rend)", "Felezési idő"],
        socraticCheck: {
          prompt: "Melyik függvényt ábrázolva az idő (t) függvényében kapunk egyenest egy elsőrendű és egy másodrendű reakciónál?",
          options: [
            "Elsőrendűnél ln[A] vs t, másodrendűnél 1/[A] vs t ad egyenest.",
            "Elsőrendűnél [A] vs t, másodrendűnél ln[A] vs t.",
            "Mindkettőnél 1/[A]² vs t."
          ],
          correctIndex: 0,
          why: "Az integrált sebességi törvények linearizálása adja: 1. rend → ln[A] = ln[A]0 − kt; 2. rend → 1/[A] = 1/[A]0 + kt."
        }
      },
      {
        id: "kin-mech",
        title: "Elemi reakciók, intermedier vs átmeneti állapot és sebességmeghatározó lépés",
        slideRef: "MolVil_20 · 8–10., 14–17. dia",
        intuition: "Képzelj el két hegyi hágót és köztük egy magashegyi völgyet! A hágó csúcsán nem lehet tábort verni (ez az átmeneti állapot), de a hágók közti völgyben egy rövid ideig megpihenhetsz (ez az intermedier). A túra teljes menetidejét pedig a legmagasabb hágó (a sebességmeghatározó lépés) szabja meg!",
        mechanism: "**Elemi reakció**: egy mechanizmus egyetlen köztes lépése, amelyben nincs intermedier, egyetlen **átmeneti állapoton (TS, aktivált komplex)** megy keresztül (az energiagörbe maximuma — nem izolálható!). **Intermedier (köztitermék)**: két egymást követő átmeneti állapot közötti energiavölgyben (helyi minimumban) keletkező, kötésekkel rendelkező, elvileg izolálható vagy kimutatható részecske (pl. karbokation SN1-ben). **Sebességmeghatározó lépés**: egy soros mechanizmus leglassabb (legmagasabb TS-energiájú) lépése határozza meg a bruttó sebességet. **Előegyensúly / stacionárius közelítés**: ha egy gyors reverzibilis előegyensúly (`A ⇌ I`) után egy lassú bimolekuláris lépés következik (`I + B → C`), a `d[I]/dt ≈ 0` stacionárius állapot elvével kifejezhető `[I]`, ami komplex, tört vagy 1. rendűvé egyszerűsödő sebességi egyenlethez vezethet. **Hammond-elv**: egy TS szerkezete leginkább ahhoz az állapothoz (reaktánshoz, intermedierhez vagy termékhez) hasonlít, amelyik energiában a legközelebb van hozzá.",
        workedExamples: [
          {
            title: "SN1 energiaprofil és az aktivált komplex vs intermedier",
            steps: [
              "TS1: részlegesen megnyúlt C···Br kötés (energiamaximum, nem izolálható, vibrációkkal együtt: aktivált komplex).",
              "Völgy: síkalkatú `R3C⁺` karbokation intermedier (valódi helyi energiaminimum, megfelelő körülmények közt spektroszkópiával észlelhető!).",
              "TS2: alacsonyabb energiagát a gyors nukleofil-rákapcsolódásnál."
            ]
          }
        ],
        examTraps: [
          "Sose keverd össze az átmeneti állapotot (TS = energiagörbe csúcsa, nem izolálható) az intermedierrel (energiavölgy, elvileg izolálható)!"
        ],
        keyTerms: ["Elemi lépés", "Átmeneti állapot (TS)", "Intermedier", "Sebességmeghatározó lépés", "Hammond-elv", "Stacionárius állapot"],
        socraticCheck: {
          prompt: "Mi a legfontosabb különbség a reakcióintermedier és az átmeneti állapot (TS) között az energiaprofilon?",
          options: [
            "Az intermedier egy helyi energiavölgy (minimum, véges élettartamú molekula/ion), míg a TS egy energiagörbe-maximum (csúcs), amelynek nincs élettartama.",
            "A TS mindig alacsonyabb energiájú a kiindulási anyagoknál.",
            "Mindkettő lepalackozható szobahőmérsékleten."
          ],
          correctIndex: 0,
          why: "A TS az atomok pillanatnyi maximum-energiájú elrendeződése kötésbontás/-képzés közben; az intermedier egy valódi, völgyben ülő kémiai részecske."
        }
      },
      {
        id: "kin-arrhenius",
        title: "Arrhenius-egyenlet, aktiválási energia (Ea), hőmérséklet és szabadentalpia",
        slideRef: "MolVil_20 · 11–13., 18–20. dia",
        intuition: "Miért gyorsul meg sok reakció kétszeresére-háromszorosára már +10 °C melegítésre? Nem azért, mert 10 °C-kal többet ütköznek a molekulák (az csak ~2%!), hanem mert a Maxwell–Boltzmann eloszlás farokrészében ugrásszerűen megnő az Ea-t elérő molekulák aránya!",
        mechanism: "**Arrhenius-egyenlet**: `k = A · e^(-Ea / RT)`, illetve logaritmizálva `ln k = ln A − (Ea / R) · (1 / T)`. Tagjai: `A` preexponenciális (ütközési/orientációs) tényező; `Ea` az **aktiválási energia** (a TS és a reaktánsok közti energiakülönbség, minimum energia, amellyel az ütközés eredményes lehet). Kísérletileg különböző hőmérsékleteken megmért `k` értékekből az `ln k` vs `1/T` egyenes meredekségéből (`−Ea/R`) határozzuk meg az `Ea`-t! A sebesség exponenciálisan nő `T` emelésével és `Ea` csökkentésével (katalizátor!). **Termodinamikai kapcsolás (ΔG°)**: `ΔG° = −RT ln K_eq`. Ha egy reakció magától nem menne végbe (`ΔG° > 0`, pl. GAP ⇌ DHAP), az élő sejt egy erősen exergonikus folyamattal (ATP → ADP + Pi) kapcsolva több nagyságrenddel tolja el az átalakulást!",
        workedExamples: [
          {
            title: "ATP-kapcsolás a sejtben (MolVil_20 · 19–20. dia)",
            steps: [
              "A triózfoszfát-izomeráz reakciója K_eq = 0,0475 esetén megállna, ha [GAP]/[DHAP] nagyobb, kivéve amikor az aktuális pillanatnyi koncentrációk eltolják.",
              "Ha `[ATP]/([ADP][Pi])` ~500 a sejtben, az ATP-hidrolízishez kapcsolt folyamat konverzióhatékonysága ~8 nagyságrenddel megnő!"
            ]
          }
        ],
        examTraps: [
          "Az aktiválási energiát (Ea) és a reakcióhőt/ΔG°-t ne keverd: a katalizátor CSÖKKENTI az Ea-t (gyorsítja az oda- és visszairányt is!), de NEM változtatja meg a ΔG°-t és az egyensúlyi állandót!"
        ],
        keyTerms: ["Arrhenius-egyenlet", "Aktiválási energia (Ea)", "Maxwell–Boltzmann eloszlás", "ln k vs 1/T", "ΔG° és kapcsolt reakciók"],
        socraticCheck: {
          prompt: "Hogyan határozzuk meg kísérletileg egy reakció aktiválási energiáját (Ea)?",
          options: [
            "Több hőmérsékleten megmérjük a k sebességi állandót, és ln k értékét 1/T függvényében ábrázolva az egyenes meredekségéből (−Ea/R) kiszámítjuk.",
            "A termékek és reaktánsok entalpiakülönbségéből.",
            "Egyetlen szobahőmérsékletű titrálásból."
          ],
          correctIndex: 0,
          why: "Az Arrhenius-egyenlet linearizált formája (`ln k = ln A − Ea/(RT)`) egyenes összefüggést ad `1/T`-vel."
        }
      }
    ]
  },
  {
    id: "reakciotipusok",
    order: 7,
    code: "07",
    title: "Reakciótípusok és mechanizmusok",
    subtitle: "Nukleofil/elektrofil/gyökös reagensek, SN2 vs SN1, elektrofil/nukleofil addíció, E2 vs E1 és kontroll",
    causalLink: "Minden szerves kémiai átalakulás három alapesetre bontható: helyettesítés (szubsztitúció), hozzáadás (addíció) és elvonás (elimináció). Az, hogy pontosan melyik győz és milyen térállású terméket kapunk, kiszámítható a szubsztrát rendűségéből, a reagens erősségéből és a hőmérsékletből.",
    bigQuestion: "Mikor megy egy alkil-halogenid SN2-vel (inverzió), mikor SN1-gyel (racemizáció), mikor veszi át a helyét az E2 (Zajcev), és hogyan fordíthatjuk meg a termék arányát hőmérséklettel?",
    labId: "kinetics",
    sourceSlides: "MolVil_21_reakciotipusok-2020.pdf (41 dia), Molvil_11gy_reakciomechanizmusok-2020.pdf (23 dia)",
    videos: [
      { title: "Reakciótípusok és példák (1. rész)", url: "https://youtu.be/zsoIPDvqJAA", kind: "Előadás" },
      { title: "Reakciótípusok példák (2. rész)", url: "https://youtu.be/1lr3XYfqEe0", kind: "Gyakorlat" }
    ],
    lessons: [
      {
        id: "reak-alap",
        title: "Reakciótípusok, reagensek (Nu/E/gyök) és az induktív effektus",
        slideRef: "MolVil_21 · 2–8. dia",
        intuition: "Miért reagál a Br–CH3 tizenkétszer gyorsabban OH⁻ ionnal, mint a Br–CH2CH3? Két okból is: a szomszéd metilcsoport egyrészt elektront tolva gyengíti a támadási pont pozitív töltését (+I hatás), másrészt útban is van a hátoldali támadásnál!",
        mechanism: "Három alaptípus kapcsolódási rend alapján: **Szubsztitúció** (`A–B + C → A–C + B`), **Addíció** (`A=B + C–D → C–A–B–D`), **Elimináció** (`C–A–B–D → A=B + C–D`). **Reagensek**: (1) **Nukleofil** (elektronpár-donor = **Lewis-bázis**, pl. HO⁻, EtO⁻, EtS⁻, H2O, NH3) a δ+ központot támadja; (2) **Elektrofil** (elektronpár-akceptor = **Lewis-sav**, pl. H⁺, NO2⁺, Br2, AlCl3) elektronban gazdag π-kötést vagy aromás gyűrűt támad; (3) **Gyök** (párosítatlan elektron, homolitikus hasadás UV fénnyel, pl. `Cl2 → 2 Cl•`, `CH4 + Cl2` sötétben nem reagál, UV-ban láncrobbanás!). **Induktív effektus (I)**: a σ-kötés elektronpárjának eltolódása az EN-különbség miatt (−I: elektronvonzó pl. -X, -OH, -NO2; +I: elektronküldő pl. alkilcsoportok). A statikus hatás mellett **dinamikus** I-effektust okoz külső ion/dipólus tér (polarizálhatóság: `C–I > C–Br > C–Cl > C–F`). A **karbonilcsoport (C=O)** oxigénje −I és −M hatással δ+ töltést hoz létre a C-atomon → ezért támadják nukleofilek (**nukleofil addíció**, ellentétben az alkének C=C kötésének elektrofil addíciójával!).",
        workedExamples: [
          {
            title: "Telített vs telítetlen szénatom szubsztitúciója",
            steps: [
              "Telített (sp³) C–X kötés C-atomja részlegesen pozitív (δ+) → **nukleofil szubsztitúció** (SN1 / SN2).",
              "Telítetlen elektronban gazdag aromás benzolgyűrű → **elektrofil szubsztitúció** (SE, pl. brómozás, nitrálás), mert az aromás rendszer megtartása kedvezőbb az addíciónál!"
            ]
          }
        ],
        examTraps: [
          "Ne keverd az alkének és a karbonilcsoport addícióját: C=C elektronban gazdag → **elektrofil addíció (AE)**; C=O szénje elektronhiányos (δ+) → **nukleofil addíció (AN)**!"
        ],
        keyTerms: ["Szubsztitúció / Addíció / Elimináció", "Nukleofil (Lewis-bázis)", "Elektrofil (Lewis-sav)", "Gyökös láncmechanizmus", "Induktív effektus"],
        socraticCheck: {
          prompt: "Miért jellemző a C=O karbonilcsoportra a nukleofil addíció, míg a C=C alkénre az elektrofil addíció?",
          options: [
            "Mert a C=O kötés erősen poláris az oxigén felé, így a szénatom δ+ töltésű (elektrofil központ), míg az alkén π-felhője elektronban gazdag (nukleofil központ).",
            "Mert a C=O kötés apoláris.",
            "Mert a karbonilcsoportban nincs π-kötés."
          ],
          correctIndex: 0,
          why: "A nagyobb elektronegativitású O elszívja az elektronsűrűséget a szénről, így a karbonil C vonzza a nukleofileket."
        }
      },
      {
        id: "reak-sn",
        title: "SN2 (inverzió) vs SN1 (karbokation és racemizáció) szubsztitúciók",
        slideRef: "MolVil_21 · 9–15. dia & 11gy · 2–17. dia",
        intuition: "Ha egy tercier szubsztrátnál mindhárom hidrogént metilre cseréljük, a hátoldali út teljesen eltorlaszolódik — az SN2 nullára lassul, majd hirtelen 47-szeres sebességű új mechanizmus (SN1) ugrik be, mert a központi szén képes ledobni a bromidot és síkalkatú kationná nyílni!",
        mechanism: "**SN2 (bimolekuláris)**: egy lépés, `v = k[RX][Nu⁻]`. A nukleofil pontosan 180°-ban, hátulról támad → pentakoordinált TS → **100% konfiguráció-inverzió** (Walden-inverzió). Sebességi sor: `CH3Br (1) > CH3CH2Br (0,079) > (CH3)2CHBr (0,014) >> tercier (0)` a sztérikus gátlás miatt. **SN1 (monomolekuláris)**: két lépés, `v = k[RX]`. (1) Lassú, sebességmeghatározó heterolitikus C–X hasadás (poláris protikus oldószer stabilizálja) → **planáris sp² karbokation intermedier** (109°→120° szögnyílás csökkenti a sztérikus feszülést + a három alkilcsoport +I hatása és hiperkonjugációja stabilizálja a pozitív töltést!). (2) Gyors nukleofil támadás a sík két oldaláról egyforma eséllyel → **racemát (50:50)** keletkezik. Tercier rendűség erősen gyorsítja (`t-BuBr = 47,2` relatív sebesség!).",
        workedExamples: [
          {
            title: "11gy · 5., 11–12. dia: királis szubsztrátok viselkedése",
            steps: [
              "(a) Szekunder alkil-bromid + `NaCN / aceton` (jó nukleofil, aprotikus oldószer) → tiszta SN2 → invertált Fischer-projekció!",
              "(b) `(S)-3-bróm-3-metilhexán + H2O` (tercier szubsztrát, gyenge nukleofil, protikus oldószer) → SN1 → 50% (R) + 50% (S) racém alkohol!"
            ]
          }
        ],
        examTraps: [
          "Tilos azt írni, hogy tercier alkil-halogenid SN2-vel reagál, vagy primer (pl. metil-bromid) SN1-gyel! Mindkét véglet képtelenség (sztérikus gátlás vs instabil primer karbokation)."
        ],
        keyTerms: ["SN2 mechanizmus", "Walden-inverzió", "SN1 mechanizmus", "Karbokation stabilitás (3°>2°>1°)", "Racemát képzés"],
        socraticCheck: {
          prompt: "Mi történik az `(R)-2-brómbután` reakciósebességével egy SN1 szolvolízisnél, ha megduplázzuk a víz (vagy metanol) koncentrációját, illetve ha tercier szubsztrátra cseréljük?",
          options: [
            "Az SN1 sebesség a nukleofil koncentrációjától független (nem gyorsul meg), de tercier szubsztrát esetén drámaian nő a stabilabb karbokation miatt.",
            "Mindkétszer megduplázódik.",
            "Tercier szubsztrátnál leáll a reakció."
          ],
          correctIndex: 0,
          why: "SN1 esetén `v = k[szubsztrát]`, a nukleofil csak a sebességmeghatározó karbokation-képződés UTÁN lép be."
        }
      },
      {
        id: "reak-add-elim",
        title: "Elektrofil addíció (Markovnyikov, Br₂ anti-addíció) és Elimináció (E1/E2)",
        slideRef: "MolVil_21 · 20–41. dia & 11gy · 18–23. dia",
        intuition: "Ha a *transz*-but-2-énhez egy lépésben adódna hozzá a Br2, két különböző királis terméket kapnánk — a kísérletben viszont egyetlen, optikailag inaktív mezo-vegyület születik! Ez leplezte le a gyűrűs brómóniumiont.",
        mechanism: "**Elektrofil addíció C=C-re**: (1) HX addíció (`HBr`): először a proton kapcsolódik a π-kötéshez → **Markovnyikov-szabály**: a proton ahhoz a szénatomhoz lép, amelyen több H van, mert így a **stabilabb (magasabb rendű) karbokation intermedier** jön létre a sebességmeghatározó lépésben! (2) **Br2 addíció**: az elektronban gazdag π-felhő polarizálja a Br–Br kötést → **ciklikus brómóniumion intermedier** képződik → a Br⁻ kényszerűen a túloldalról támadva nyitja fel (**anti-addíció**, *transz*-but-2-énből mezo (2R,3S)-2,3-dibrómbutánt ad!). **β-Elimináció (HX kilépés → alkén)**: **E2** (egylépéses, bimolekuláris `v = k[RX][Bázis]`, a bázis részt vesz a lassú lépésben, erős/térigényes bázis + magas T kedvez, **Zajcev-szabály**: a többet szubsztituált, stabilabb belső alkén a főtermék). **E1** (kétlépéses karbokationon át `v = k[RX]`, verseng az SN1-gyel!). **Versengés (SN vs E)**: erős, nem túl bázisos nukleofil (`HS⁻, CN⁻, I⁻`) + primer R-X → SN2; nagy térigényű erős bázis (`t-BuO⁻`) vagy magas T → E2; tercier R-X + protikus oldószer 25 °C → SN1 + E1.",
        workedExamples: [
          {
            title: "11gy · 21–22. dia: Mechanizmus- és termékválasztó döntési fa",
            steps: [
              "Primer RBr + `CH3O⁻` (kis bázis/jó Nu) → túlnyomórészt SN2 éter.",
              "Primer RBr + `t-BuO⁻` (óriási térigényű bázis) → SN2 hátoldali út blokkolva → majdnem 100% E2 alkén!",
              "Tercier RBr + `HO⁻ / 50 °C` → szinte kizárólag E2; tercier RBr + gyenge `CH3OH / 25 °C` → SN1 főtermék (+ kevés E1)."
            ]
          }
        ],
        examTraps: [
          "Ne írd a Br2 addícióra, hogy szabad karbokationon át szin- és anti-elegyet ad — pontosan a sztereospecifikus **anti-addíció** a ciklikus brómóniumion bizonyítéka!"
        ],
        keyTerms: ["Markovnyikov-szabály", "Ciklikus brómóniumion", "Anti-addíció", "E2 vs E1", "Zajcev-szabály", "SN vs E versengés"],
        socraticCheck: {
          prompt: "Mi történik, ha 1-brómbutánt kálium-terc-butoxiddal (t-BuO⁻) melegítünk?",
          options: [
            "A nagy térigényű erős bázis nem fér hozzá hátulról az SN2-höz, ezért E2 eliminációval but-1-én keletkezik.",
            "SN1 reakcióval terc-butil-alkohol lesz.",
            "100% SN2 éter keletkezik."
          ],
          correctIndex: 0,
          why: "A terjedelmes t-BuO⁻ bázis sztérikusan akadályozott az SN2 támadáshoz, ezért kívülről könnyedén leszakít egy β-protont (E2)."
        }
      },
      {
        id: "reak-kontroll",
        title: "Konjugált 1,2 vs 1,4 addíció és a Kinetikai vs Termodinamikai kontroll",
        slideRef: "MolVil_21 · 31–41. dia",
        intuition: "Miért más a termék télen (−80 °C) és nyáron (+40 °C), ha ugyanazt a buta-1,3-diént keverjük össze HBr-rel? Mert hidegben minden molekula ott ragad, ahová először gyorsan leesett; melegben viszont ki-be ugrálnak, amíg meg nem találják a legmélyebb völgyet!",
        mechanism: "A buta-1,3-dién protonálásával **rezonanciastabilizált allil-karbokation** alakul ki, ahol a pozitív töltés megoszlik a C2 és C4 szénatomok között. (1) **Kinetikus kontroll** (alacsony hőmérséklet, pl. −80 °C, rövid idő, **irreverzibilis** út): a kisebb aktiválási energiájú (Ea) úton gyorsabban képződő termék dominál — itt az **1,2-addíciós termék** (3-brómbut-1-én, nagyobb részleges + töltésű szekunder C2 közelében). (2) **Termodinamikai kontroll** (magasabb hőmérséklet, pl. +40 °C, **reverzibilis** egyensúly): a visszalépés megnyílik, így az egyensúlyban az alacsonyabb szabadentalpiájú (stabilabb) termék gyűlik fel — itt az **1,4-addíciós termék** (1-brómbut-2-én), mert kétszeresen szubsztituált belső kettős kötése energetikailag stabilabb!",
        workedExamples: [
          {
            title: "Buta-1,3-dién + HCl / HBr két hőmérsékleten",
            steps: [
              "−80 °C: ~80% 1,2-termék (kinetikus, alacsonyabb Ea, gyorsabb), ~20% 1,4-termék.",
              "+40 °C (vagy az 1,2-termék utólagos melegítése): visszaalakul az allil-kationba → ~80% 1,4-termék (termodinamikus, stabilabb belső C=C)."
            ]
          }
        ],
        examTraps: [
          "A ZH gyakori pontlevonása: nem elég leírni, hogy 'kinetikus = gyors, termodinamikus = stabil'. Meg kell nevezni az Ea vs ΔG° különbséget ÉS az **irreverzibilitás vs reverzibilis egyensúly** feltételét!"
        ],
        keyTerms: ["Kinetikai kontroll", "Termodinamikai kontroll", "1,2-addíció", "1,4-konjugált addíció", "Allil-karbokation", "Reverzibilitás"],
        socraticCheck: {
          prompt: "Milyen kísérleti feltétel teszi lehetővé, hogy egy reakcióban a termodinamikailag stabilabb termék domináljon a gyorsabban képződő helyett?",
          options: [
            "Magasabb hőmérséklet és hosszabb reakcióidő, amely mellett a lépések reverzibilisek és beáll a termodinamikai egyensúly.",
            "Mélyhűtés −80 °C-on.",
            "Olyan gyors leállítás, hogy a termék ne alakulhasson vissza."
          ],
          correctIndex: 0,
          why: "A termodinamikai kontrollhoz elegendő termikus energia kell a visszairányú aktiválási gát leküzdéséhez (reverzibilitás)."
        }
      }
    ]
  },
  {
    id: "spektroszkopia",
    order: 8,
    code: "08",
    title: "Spektroszkópia: UV-Vis, IR, MS, ¹H-NMR és ¹³C-NMR",
    subtitle: "Elektronátmenetek, molekularezégések, tömegspektrometria, kémiai eltolódás, spin-spin csatolás és szénváz",
    causalLink: "Míg eddig molekulákat rajzoltunk és reagáltattunk, az igazi kémikus műszerekkel néz be a lombikba: a fény (UV/IR), a vákuumbeli tömegszelekció (MS) és a mágneses atommag-rezonancia (NMR) együtt teljes bizonyossággal megmondja a molekula pontos szerkezetét.",
    bigQuestion: "Mit látunk a molekulából UV-Vis, IR, tömegspektrométer és 1H/13C-NMR segítségével, és hogyan azonosítunk ismeretlen vegyületet egy 1H-NMR spektrumból?",
    labId: "spectro",
    sourceSlides: "MolVil_22_spektroszkopia-UV-VIS-IR-MS-2023.pdf (59 dia), MolVil_23_spektroszkopia-NMR-2020.pdf (73 dia)",
    videos: [
      { title: "Tömegspektrometria (MS)", url: "https://youtu.be/XSJ_hTduxuk", kind: "Előadás" },
      { title: "UV-Vis és IR spektroszkópia", url: "https://youtu.be/oyMur7aspcU", kind: "Előadás" },
      { title: "1H-NMR és 13C-NMR spektroszkópia", url: "https://youtu.be/RtrtWTEGo-8", kind: "Előadás" }
    ],
    lessons: [
      {
        id: "spek-uv-ir",
        title: "UV-Vis (kromofór, auxokróm, HPLC) és IR (csoportrezgés vs ujjlenyomat)",
        slideRef: "MolVil_22 · 1–31. dia",
        intuition: "Az UV-Vis az elektronok tánca (látható fényig csökkenő HOMO–LUMO ugrások), az IR pedig a kémiai kötések rugóként való rezgése, ahol minden funkciós csoport saját jellegzetes hangon szólal meg.",
        mechanism: "**UV-Vis**: vegyértékelektron-átmeneteket gerjeszt (n→π*, π→π*). **Kromofór**: a fényelnyelésért felelős telítetlen/konjugált csoport (`C=C`, `C=O`, aromás gyűrű). A konjugáció kiterjedésével csökken a HOMO–LUMO rés → a λmax nagyobb hullámhossz felé tolódik (**batokróm / vöröseltolódás**; rövidebb λ felé: **hipszokróm**). **Auxokróm** csoport (pl. `-OH`, `-NH2`, `-OCH3`): nem nyeli el önmagában a fényt, de nemkötő elektronpárjával konjugálódva a kromofórral növeli az intenzitást (**hiperkróm**) és batokróm eltolódást okoz (pH is befolyásolja, pl. fenol → fenolát!). HPLC-detektorként az eluált vegyületek szelektív, érzékeny detektálását és UV-spektrum-alapú azonosítását adja. **IR spektroszkópia**: az infravörös sugárzás csak olyan **molekularezégéseket (vegyérték- és deformációs rezgések)** gerjeszt, amelyek során változik a molekula **dipólusmomentuma** (ezért a szimmetrikus N2 vagy O2 IR-inaktív!). Rendszerint a **transzmittanciát (%) ábrázoljuk a hullámszám (`ν̃ = 1/λ`, cm⁻¹) csökkenő függvényében**, mivel `ν̃` egyenesen arányos az energiával (`E = h·c·ν̃`). Két fő tartomány: **csoportrezgések** (4000–1300 cm⁻¹: pl. széles O–H ~3300, C=O ~1700–1750, C–H ~2900) → funkciós csoportok azonosítása; **ujjlenyomat-tartomány** (1300–800 cm⁻¹) → a teljes molekula egyedi váza.",
        workedExamples: [
          {
            title: "Alkohol vs éter/észter gyors megkülönböztetése IR-rel",
            steps: [
              "Etanol / sav: jellegzetes széles H-hidas O–H sáv 3200–3500 cm⁻¹ között.",
              "Etil-acetát: nincs O–H sáv, viszont éles, nagyon erős C=O sáv ~1740 cm⁻¹-nél!"
            ]
          }
        ],
        examTraps: [
          "Ne feledd: az IR spektrum x-tengelye a **hullámszám (cm⁻¹)** (fordított irányban 4000 → 400), az y-tengely pedig a **transzmittancia (%)**, ezért a csúcsok lefelé lógnak!"
        ],
        keyTerms: ["Kromofór & auxokróm", "Batokróm vs hipszokróm", "HPLC–UV", "IR transzmittancia & cm⁻¹", "Csoportrezgés vs ujjlenyomat (1300–800)"],
        socraticCheck: {
          prompt: "Melyik IR hullámszám-tartomány alkalmas leginkább a funkciós csoportok (pl. -OH, C=O, C≡N) közvetlen azonosítására?",
          options: [
            "A csoportrezgési tartomány (kb. 4000–1300 cm⁻¹), míg az 1300–800 cm⁻¹ az egyedi ujjlenyomat-tartomány.",
            "Kizárólag az 1300–800 cm⁻¹ ujjlenyomat-tartomány.",
            "A 200–400 nm tartomány."
          ],
          correctIndex: 0,
          why: "A kétatomos vagy kis funkciós csoportok nyújtási rezgései jól lokalizált sávokat adnak 1300 cm⁻¹ fölött."
        }
      },
      {
        id: "spek-ms",
        title: "Tömegspektrometria (MS): EI vs lágy ionizáció, HRMS és izotópcsúcsok",
        slideRef: "MolVil_22 · 32–59. dia",
        intuition: "A tömegspektrométer tulajdonképpen egy szuperérzékeny molekulamérleg nagyvákuumban: az elektromos vagy mágneses térbe küldött ionok fajlagos tömegtöltés-aránya (`m/z`) tizedesjegynyi pontossággal megmondja az elemi összegképletet is!",
        mechanism: "Fő részek: mintabevitel → **ionforrás** → **analizátor** (mágneses/kettős fókuszálású, TOF, kvadrupól, ioncsapda) → **detektor** (elektronsokszorozó). **Ionizáció**: (1) **Kemény (EI, elektronütközéses, ~70 eV)**: gázfázisú molekulából egy elektront kiütve **molekulaion (`M•⁺`)** keletkezik (**ionizációs energia**), majd a felesleges energia miatt jelentős **fragmentáció** zajlik (**megjelenési energia**: amennyi a konkrét `m⁺` töredékion létrejöttéhez kell!). A legmagasabb intenzitású csúcs (100%) a **báziscsúcs**; a stabilis fragmens-ionok (pl. `m/z 41` allil/propil, `m/z 77` fenil, `m/z 57` terc-butil/acilium, `m/z 91` tropilium) elárulják a szerkezeti építőköveket. (2) **Lágy ionizáció (ESI, MALDI, CI, FAB)**: alig fragmentál, megőrzi a sértetlen molekulát (`[M+H]⁺`), ideális hőérzékeny **biológiai makromolekulákhoz (fehérjék, nukleinsavak)** és LC–MS-hez. **Izotópcsúcsok**: jellegzetes `M / M+2` arány azonnal leleplezi a **³⁵Cl : ³⁷Cl ≈ 3:1** és a **⁷⁹Br : ⁸¹Br ≈ 1:1** atomokat (a `¹³C` adja az M+1 csúcsot!). **Kettős fókuszálású HRMS**: az elektromos szektor (E) energiára fókuszál, a mágneses (B) `m/z`-re → `R_s > 10⁴–10⁵` felbontással elkülöníti az azonos nominális tömegű molekulákat (pl. CO vs N2 vs C2H4) a pontos izotóptömegek alapján!",
        workedExamples: [
          {
            title: "2-metilbután-1-al EI-MS és izotópfelismerés (MolVil_22 · 57–58. dia)",
            steps: [
              "M•⁺ = 86, α-hasadásból adódik m/z = 57 (CH3CH2CH(CH3)⁺, báziscsúcs!) és m/z = 29 (HCO⁺), McLafferty-átrendeződésből m/z = 58.",
              "Ha egy spektrumban M és M+2 csúcs 1:1 arányú → biztosan van benne 1 Br-atom; ha 3:1 arányú → biztosan van benne 1 Cl-atom."
            ]
          }
        ],
        examTraps: [
          "Mindig különböztesd meg az **ionizációs energiát** (amikor `M → M•⁺ + e⁻` létrejön) a **megjelenési energiától** (amikor már töredékion `m⁺` is megjelenik, ez nagyobb!)."
        ],
        keyTerms: ["M•⁺ molekulaion", "Báziscsúcs", "EI vs ESI / MALDI", "Izotópcsúcs (Cl 3:1, Br 1:1)", "Kettős fókuszálású HRMS", "Ionizációs vs megjelenési energia"],
        socraticCheck: {
          prompt: "Melyik ionizációs módszert választanád egy 40 kDa-os sértetlen fehérje molekulatömegének meghatározásához?",
          options: [
            "Lágy ionizációt (ESI vagy MALDI), mert alig fragmentálja a hőérzékeny makromolekulát.",
            "70 eV-os EI elektronütközéses ionizációt, mert az szétrobbantja kisebb darabokra.",
            "Lángfotometriát."
          ],
          correctIndex: 0,
          why: "A fehérjék nem párologtathatók bomlás nélkül a kemény EI ionforrásban; az ESI és MALDI erre kapott Nobel-díjat (2002)."
        }
      },
      {
        id: "spek-nmr-alap",
        title: "NMR fizikai alapjai, kémiai eltolódás (δ), árnyékolás és anizotrópia",
        slideRef: "MolVil_23 · 6–24. dia",
        intuition: "A mágneses térbe ültetett proton pici iránytűként viselkedik: ha sűrű elektronfelhő veszi körül (alkán), az mint egy pajzs leárnyékolja a külső mágnestől. Ha viszont egy oxigén vagy a benzol gyűrűárama letépi róla az elektronokat, 'meztelenül' nagyobb térbe kerül és magasabb ppm-en rezonál!",
        mechanism: "**NMR-aktivitás**: csak az `I ≠ 0` spinkvantumszámú atommagok (pl. ¹H, ¹³C, ¹⁹F, ³¹P: `I = 1/2`; a páros-páros ¹²C és ¹⁶O `I = 0` → inaktív!). Külső **B0** térben a két spinállapot (α/β) energiája szétválik (`ΔE = hν = γ·ħ·B0`). Az **érzékenység** erősen nő `B0`-lal (nagyobb `ΔE` → nagyobb Boltzmann-féle betöltöttség-különbség az alsó és felső szint között!). **Kémiai árnyékolás**: a B0 hatására a mag körüli elektronfelhő ellentétes irányú indukált teret (`Bind`) kelt → a mag effektív tere `Beff = B0(1 − σ)`. **Kémiai eltolódás (δ, ppm)**: a referenciától (tetrametil-szilán, **TMS**, 12 ekvivalens erősen árnyékolt proton, δ = 0 ppm, kémiailag inert, illékony) való eltérés a készülék frekvenciájára normálva (`× 10⁶`), így műszerfüggetlen! **Elektronegatív szubsztituens (−I)**: elvonja az elektronsűrűséget → gyengíti az árnyékolást → **nő a δ** (`CH4` 0,2 < `CH3Cl` 3,05). **Mágneses anizotrópia**: a **benzol** delokalizált π-elektronjainak diamágneses gyűrűárama a gyűrű KÜLSŐ szélén (a protonoknál!) **erősíti** B0-t (`δ ≈ 7–8 ppm`), míg az etén kettős kötésénél ez kisebb (`δ ≈ 5–6 ppm`); a gyűrű belseje/felett viszont gyengíti B0-t (pl. annulének belső protonjai akár negatív δ ppm!).",
        workedExamples: [
          {
            title: "Miért a TMS a 0 ppm referencia?",
            steps: [
              "A szilícium kisebb elektronegativitású a szénnél → a 12 metil-H erősen árnyékolt (szinte minden szerves proton fölötte van, >0 ppm).",
              "Mind a 12 proton ekvivalens (egyetlen éles csúcs), alacsony forráspontú (könnyen elpárologtatható), kémiailag inert."
            ]
          }
        ],
        examTraps: [
          "Figyelj az anizotrópia kérdésre: a benzol külső aromás protonjainál az indukált tér **ERŐSÍTI** a külső B0-t (ezért ~7,3 ppm, lejjebb tolva az olefines 5,3 ppm-hez képest!), míg a gyűrű belsejében (vagy az acetilén tengelyében) gyengíti!"
        ],
        keyTerms: ["I ≠ 0 spinkvantumszám", "B0 és érzékenység", "Kémiai árnyékolás", "TMS & ppm skála", "Induktív effektus", "Anizotrópia & gyűrűáram"],
        socraticCheck: {
          prompt: "Miért adunk meg minden NMR kémiai eltolódást (δ) ppm-ben a sima Hz frekvenciaeltérés helyett?",
          options: [
            "Mert a ν_0 műszerfrekvenciával való leosztás miatt a δ (ppm) érték függetlenné válik a különböző (pl. 200 vs 600 MHz) spektrométerek mágneses térerősségétől.",
            "Mert a Hz csak IR-ben használatos.",
            "Mert a TMS csak ppm-ben ad jelet."
          ],
          correctIndex: 0,
          why: "Egy adott proton jele 600 MHz-en háromszor annyi Hz-re esik a TMS-től, mint 200 MHz-en, de ppm-ben pontosan ugyanaz marad!"
        }
      },
      {
        id: "spek-nmr-csatol-13c",
        title: "Integrál, spin-spin csatolás (J), Pascal, AX vs AB, ¹³C-NMR és MRI",
        slideRef: "MolVil_23 · 25–73. dia",
        intuition: "Az integrál elárulja a lakók számát, a jelfelhasadás pedig megmondja, hány szomszéd lakik a szomszédos lakásban! Míg a 1H-NMR szűk sávban (0–12 ppm) zsúfolódik össze, a 13C-NMR 200 ppm-es tágas autópályáján még a hidrogén nélküli karbonilok is tisztán látszanak.",
        mechanism: "**Integrált intenzitás**: a jel alatti terület pontosan arányos az adott kémiai környezetű protonok számával (relatív H-arány). **Spin-spin csatolás**: szomszédos (≤3 kötés) nem ekvivalens protonok mágneses spinállapota felhasítja a jelet **(n+1) vonalra**, a **Pascal-háromszög** intenzitásarányaival (s: 1; d: 1:1; t: 1:2:1; q: 1:3:3:1). A csúcsok távolsága a **csatolási állandó (J, Hz)**, amely a kötések geometriájától és elektronszerkezetétől függ, így **független B0-tól**! **Kémiai ekvivalencia**: szimmetriaművelettel (vagy gyors rotációval) felcserélhető magok nem hasítják fel egymást. **Elsőrendű (AX) vs magasabbrendű (AB)**: elsőrendű spektrum csak `Δν / J > ~6–10` mellett alakul ki; ha két csatoló csoport jele túl közel van (`Δν / J` kicsi), **tetőeffektus** és AB torzulás lép fel (amit nagyobb `B0` mágnessel — pl. 60 MHz → 600 MHz — ki lehet javítani!). **¹³C-NMR előnyei**: (1) közvetlen szénváz-információ (látszanak a C=O, C≡N, kvaterner C-k is!), (2) nagyon tág `0–220 ppm` tartomány → ritka átfedés, (3) **¹H-lecsatolással** eltűnik a C–H hasadás (minden C egy szinguletté olvad) ÉS a NOE növeli az érzékenységet (hátrány: `1,1%` természetes előfordulás, gyenge érzékenység, rutin spektrumban **nem integrálható**!). **MRI**: a test víz- és zsírhidrogénjeinek térbeli mágneses gradienssel kódolt NMR-képalkotása — **ionizáló sugárzás nélkül**, lágyrészekre kiváló, minimálisan invazív.",
        workedExamples: [
          {
            title: "Etil-acetát vs Metil-propionát & 1-brómbután (MolVil_23 · 43–44., 58. dia)",
            steps: [
              "1-Brómbután: `Br-CH2-CH2-CH2-CH3` → 2H (t, 3,45 ppm), 2H (qi, 1,85 ppm), 2H (sx, 1,45 ppm), 3H (t, 0,95 ppm).",
              "Etil-acetát ¹³C-NMR: 171,8 (C=O, alacsony!), 61,0 (O–CH2), 21,7 (CH3CO), 14,8 (CH3), valamint 77,4 ppm körül a `CDCl3` oldószer jellemző hármas csúcsa."
            ]
          }
        ],
        examTraps: [
          "Soha ne írd a ZH-ba, hogy a `J` (Hz) nő a nagyobb B0 mágnessel! A `Δν` (Hz) nő B0-lal (ezért tisztul ki az AB → AX), de maga a `J` csatolási állandó állandó marad!"
        ],
        keyTerms: ["Integrál", "Pascal-háromszög", "J csatolási állandó", "AX vs AB rendszer", "13C-NMR & 1H-lecsatolás", "MRI"],
        socraticCheck: {
          prompt: "Miért tisztul ki gyakran egy bonyolult magasabbrendű AB-spektrum szép elsőrendű AX-spektrummá, ha 60 MHz-es műszer helyett 600 MHz-esen mérjük le ugyanazt a mintát?",
          options: [
            "Mert a két jel közti frekvenciakülönbség (Δν, Hz) tízszeresére nő, míg a J csatolási állandó változatlan marad, így megnő a Δν/J arány.",
            "Mert 600 MHz-en a J csatolási állandó nullára csökken.",
            "Mert 600 MHz-en megszűnik a spin-spin csatolás."
          ],
          correctIndex: 0,
          why: "A nagyobb külső B0 szétfeszíti a kémiai eltolódás frekvenciakülönbségét Hz-ben (Δν), miközben J állandó, így teljesül az elsőrendű Δν >> J feltétel."
        }
      }
    ]
  }
];
