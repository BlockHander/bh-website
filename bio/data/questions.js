// Mind a 161 hivatalos szerves kémia ZH típuskérdés (Molvil ZH.pdf / MOLVIL kérdések) kidolgozva
export const EXAM_QUESTIONS = [
  {
    "id": "q-001",
    "index": 1,
    "moduleId": "bevezetes",
    "subtopic": "Molekuláris Reprezentáció és Nevezéktan",
    "numInSubtopic": 1,
    "question": "Hasonlítsa össze a Lewis-képletet, a gyökcsoportos képletet és a vonalas képletet a szerves molekulák reprezentációjában. Magyarázza el, melyik leírás felel meg a valóság melyik modelljének, és melyik a legkevésbé praktikus a használattól függően.",
    "coreIdea": "Három, részletességében eltérő ábrázolási modell létezik: a Lewis-képlet minden elektronpárt megmutat, a gyökcsoportos képlet a funkciós csoportokat vonja össze, a vonalas képlet pedig a szénváz gyors vázolása.",
    "explanation": "A teljes Lewis-képlet az atomok, a kötő elektronpárok és a nemkötő elektronpárok pontos térképét adja — elengedhetetlen reakciómechanizmusok és rezonancia rajzolásához, de nagy molekuláknál átláthatatlanul zsúfolt. A gyökcsoportos képlet (CH3CH2OH) elhagyja az egyszeres kötéseket és összevonja a hidrogéneket: kompakt és könnyen olvasható szövegben, de kevésbé mutatja a térszerkezetet. A vonalas (váz) képletben a töréspontok és láncvégek jelölik a szénatomokat, a C–H kötések implicitek, míg a heteroatomokat és azok H-jait kiírjuk — nagy molekuláknál, gyűrűknél ez a legpraktikusabb, mechanizmusoknál viszont könnyen elnézhetők rajta a nemkötő párok.",
    "example": "Etanol: Lewis-képletben minden H és az oxigén két nemkötő párja kiírva; gyökcsoportosan CH3CH2OH; vonalasan egy megtört vonal végein –OH.",
    "examTip": "Hangsúlyozd, hogy 'minden leírás a valóság egy modellje', és gyakorlati szempontból függ, melyik a legjobb.",
    "relatedTaskIds": [
      "zh-02",
      "zh-03"
    ]
  },
  {
    "id": "q-002",
    "index": 2,
    "moduleId": "bevezetes",
    "subtopic": "Molekuláris Reprezentáció és Nevezéktan",
    "numInSubtopic": 2,
    "question": "Ismertesse a SMILES (Simplified Molecular-Input Line-Entry System) alapelveit. Mutassa be, hogyan jelölik a SMILES-ben a kettős és hármas kötéseket, az elágazásokat zárójelekkel, és hogyan lehet a gyűrűket leírni.",
    "coreIdea": "A SMILES (Simplified Molecular-Input Line-Entry System, Weininger 1986) egydimenziós ASCII karakterlánccal kódolja a molekula topológiáját.",
    "explanation": "A szomszédos atomok vegyjellel, elválasztó nélkül kerülnek egymás mellé, az implicit hidrogéneket a normál vegyérték (C=4, N=3, O=2) egészíti ki. A kettős kötést '=', a hármas kötést '#' jelzi, az aromás kötéseket ':' vagy kisbetűs sp² vegyjelek (pl. c1ccccc1). Elágazásnál a melléklánc zárójelbe `( )` kerül az őt tartó atom után, majd a zárójel lezárása után a főág továbbhalad. Gyűrűknél két egyforma számjegyet teszünk az összekötendő két atom mögé.",
    "example": "Bután: CCCC; Etén: C=C; Etin: C#C; Alanin: NC(C)C(=O)O; Ciklohexán: C1CCCCC1; Naftalin: c1cc2ccccc2cc1.",
    "examTip": "Ügyelj arra, hogy gyűrűzárásnál a szám a már meglévő atom mögé írt címke, nem új atom!",
    "relatedTaskIds": [
      "zh-02",
      "zh-03"
    ]
  },
  {
    "id": "q-003",
    "index": 3,
    "moduleId": "bevezetes",
    "subtopic": "Molekuláris Reprezentáció és Nevezéktan",
    "numInSubtopic": 3,
    "question": "Definiálja a Lewis-képletben szereplő atomok alapesetű jelölését a SMILES rendszerben. Hogyan oldják meg a SMILES-ben a töltéssel rendelkező ionok vagy a tömegszámmal ellátott izotópok reprezentációját?",
    "coreIdea": "Alapértelmezésben a szimpla betűjel semleges, standard vegyértékű, implicit H-kkel telített atomot jelent; minden eltérést szögletes zárójel `[...]` kapcsol ki.",
    "explanation": "Ha zárójelen kívül írjuk az atomot (pl. C, N, O, S, Cl), a rendszer automatikusan hozzáad annyi hidrogént, amennyi a legkisebb normál vegyérték eléréséhez kell (C:4, S:2, Cl:1). Töltött ionoknál, szokatlan vegyértéknél, szabad gyöknél vagy megadott izotópnál kötelező a szögletes zárójel: a vegyjel elé írjuk a tömegszámot, mögé az explicit hidrogénszámot (H2, H4) és a töltést (`+`, `-`, `++`, `-1`).",
    "example": "H2S = S; elemikén (0 H) = [S]; hidroxidion = [OH-]; ammóniumion = [NH4+]; nehézvíz = [2H]O[2H]; Urán-235 = [235U].",
    "examTip": "Nagyon figyelj a `[S]` vs `S` különbségre az előadásdiából (Molvil_15, 9. dia): `[S]` nulla H-t jelent, `S` pedig H2S-t!",
    "relatedTaskIds": [
      "zh-02",
      "zh-03"
    ]
  },
  {
    "id": "q-004",
    "index": 4,
    "moduleId": "bevezetes",
    "subtopic": "Molekuláris Reprezentáció és Nevezéktan",
    "numInSubtopic": 4,
    "question": "Mi a nevezéktan szerepe a molekuláris reprezentációban? Sorolja fel azokat az elvárásokat, amelyeknek egy jó molekuláris leírásnak meg kell felelnie (informativitás, egyértelműség, algoritmizálhatóság).",
    "coreIdea": "A nevezéktan célja, hogy egyértelmű, egyedi és algoritmizálható kapcsolatot teremtsen a molekula neve és szerkezeti képlete között.",
    "explanation": "Egy tudományosan és számítógépesen is használható leíró rendszer négy alapelvárást teljesít: (1) informativitás (tartalmazza a felépítésre vonatkozó alapinformációkat), (2) egyértelműség (egy névhez pontosan egy vegyület tartozik), (3) egyediség (egy vegyületnek ideálisan egy kanonikus neve van), valamint (4) jól definiált, algoritmizálható szabályrendszer (mindkét irányban: névből szerkezet és szerkezetből név).",
    "example": "Ilyen elvárásokra épül a IUPAC szubsztitúciós nevezéktana, a kanonikus SMILES és az 5-rétegű InChI.",
    "examTip": "Ne keverd össze az egyértelműséget (név → 1 molekula) az egyediséggel (molekula → 1 hivatalos név)!",
    "relatedTaskIds": [
      "zh-02",
      "zh-03"
    ]
  },
  {
    "id": "q-005",
    "index": 5,
    "moduleId": "bevezetes",
    "subtopic": "Molekuláris Reprezentáció és Nevezéktan",
    "numInSubtopic": 5,
    "question": "Írja le a szubsztitúciós nevezéktan alapvető lépéseit (leghosszabb lánc kiválasztása, számozás, elnevezés) az alkánok esetén. Magyarázza el, hogyan kell eljárni abban az esetben, ha a leghosszabb lánc nem egyértelműen választható ki.",
    "coreIdea": "Három alaplépés: (1) leghosszabb összefüggő lánc kiválasztása, (2) számozás a szubsztituensekhez közelebbi végtől, (3) név összeállítása ABC-sorrendben.",
    "explanation": "Először megkeressük a legtöbb szénatomot tartalmazó láncot (ez adja az alaptövet, pl. pentán, hexán). Másodszor onnan számozunk, ahol előbb jelenik meg elágazás (kisebb lokáns-sorozat); ha mindkét vég egyforma távol van, a több szubsztituens vagy a második elágazás, végül az ABC-sorrend dönt. Ha több egyforma hosszú leghosszabb lánc van, AZT választjuk főláncnak, amelyiken **több az oldallánc** (és azok egyszerűbbek, kisebb elágazásúak). A név elejére lokánsokkal, ABC-sorrendben írjuk az alkilcsoportokat (`di-, tri-` nem számít ABC-be!).",
    "example": "CC(CC)CCC esetén a 6 szénatomos 3-metilhexán nyer; ha két 6-tagú lánc verseng, az nyer, amelyiken 2 metil van 1 etil helyett.",
    "examTip": "A 'leghosszabb lánc döntetlen' szabálya szinte minden vizsgasorban felbukkan!",
    "relatedTaskIds": [
      "zh-02",
      "zh-03"
    ]
  },
  {
    "id": "q-006",
    "index": 6,
    "moduleId": "bevezetes",
    "subtopic": "Izoméria és Térszerkezet Alapjai",
    "numInSubtopic": 1,
    "question": "Definiálja az izoméria fogalmát. Hasonlítsa össze részletesen a konstitúciós izomereket (szerkezeti izomereket) és a sztereoizomereket. Milyen szempontból különböznek ezek a vegyületcsoportok a kötődés sorrendje tekintetében?",
    "coreIdea": "Az izomerek azonos összegképletű, de eltérő szerkezetű (konstitúciójú vagy térállású) önálló vegyületek.",
    "explanation": "Két főosztályuk az atomok kapcsolódási sorrendjében válik szét: a **konstitúciós (szerkezeti) izomerekben** eltér az atomok összekapcsolódási rendje (kötésgráfja — pl. lánc-, helyzeti/regio- vagy funkciós csoport izoméria). Ezzel szemben a **sztereoizomerekben** az atomok kapcsolódási sorrendje és a kötések típusa teljesen megegyezik, kizárólag az atomok egymáshoz viszonyított háromdimenziós térbeli elrendeződése különbözik.",
    "example": "Konstitúciós: etanol (CH3CH2OH) ↔ dimetil-éter (CH3OCH3). Sztereoizomer: cisz-but-2-én ↔ transz-but-2-én.",
    "examTip": "A sztereoizomeria definíciójának kulcsszava: AZONOS kapcsolódási sorrend, ELTÉRŐ térállás.",
    "relatedTaskIds": [
      "zh-05",
      "zh-06"
    ]
  },
  {
    "id": "q-007",
    "index": 7,
    "moduleId": "bevezetes",
    "subtopic": "Izoméria és Térszerkezet Alapjai",
    "numInSubtopic": 2,
    "question": "Magyarázza el a tautoméria jelenségét. Mutassa be, hogyan jöhet létre pl. a keto-enol vagy a laktim-laktám tautoméria. Mi a tautomerek közötti dinamikus kapcsolat?",
    "coreIdea": "A tautoméria dinamikus egyensúlyban lévő konstitúciós izoméria, amelyben egy proton és egy kettős kötés gyorsan átrendeződik.",
    "explanation": "A tautomerek olyan speciális konstitúciós izomerek, amelyek szobahőmérsékleten kis aktiválási gáton át, reverzibilisen és gyorsan átalakulnak egymásba egy mozgékony H-atom (leggyakrabban α-H) vándorlásával és egy π-kötés áthelyeződésével. **Keto–enol tautoméria**: karbonilvegyület (`-CH-C(=O)-`) ⇌ telítetlen alkohol (`-C=C(OH)-`, rendszerint a keto dominál). **Laktám–laktim tautoméria**: ciklusos amid (`-NH-C(=O)-`) ⇌ hidroxi-imin (`-N=C(OH)-`, pl. nukleinsavbázisoknál az uracilban). A két forma között valódi kémiai egyensúly áll fenn.",
    "example": "Aceton (keto, >99,9%) ⇌ propén-2-ol (enol); uracil laktám ⇌ laktim formák.",
    "examTip": "Soha ne téveszd össze a tautomériát a rezonanciával: tautomériánál atommag (H) is átköltözik!",
    "relatedTaskIds": [
      "zh-05",
      "zh-06"
    ]
  },
  {
    "id": "q-008",
    "index": 8,
    "moduleId": "bevezetes",
    "subtopic": "Izoméria és Térszerkezet Alapjai",
    "numInSubtopic": 3,
    "question": "A szerkezeti képlet kritikus fontosságú a vegyület kémiai viselkedésének meghatározásában. Magyarázza el, miért van szükség a szerkezeti képletre az összegképlet mellett, ha a vegyület kémiai tulajdonságait akarjuk megjósolni, és mi a kapcsolat az izomerek fogalmával.",
    "coreIdea": "Egy összegképlet több különböző vegyületet takarhat (izoméria); a kémiai és fizikai viselkedést a kötésrend és a funkciós csoportok szabják meg.",
    "explanation": "Ugyanazon összegképlethez számos különböző konstitúciós és sztereoizomer tartozhat. A szerkezeti képlet adja meg az atomok pontos kapcsolódási sorrendjét, a kötések típusát (egyes, többszörös) és a funkciós csoportokat — ezek döntik el a polaritást, a H-híd képzést, a sav-bázis jelleget és a reakciókészséget. Szerkezeti képlet nélkül az összegképletből nem jósolható meg sem forráspont, sem reakciótermék.",
    "example": "A C2H6O egyszerre írja le a vízzel elegyedő, +78 °C-on forró etanolt és a −24 °C-os gáz halmazállapotú dimetil-étert!",
    "examTip": "Kösd össze a választ konkrét példával (etanol vs dimetil-éter) és az izoméria fogalmával!",
    "relatedTaskIds": [
      "zh-05",
      "zh-06"
    ]
  },
  {
    "id": "q-009",
    "index": 9,
    "moduleId": "bevezetes",
    "subtopic": "Izoméria és Térszerkezet Alapjai",
    "numInSubtopic": 4,
    "question": "Mutassa be a konfigurációs és a konformációs izomerek közötti különbséget a sztereoizoméria kategóriáján belül. Melyik típusba tartoznak az alkánok rotációs izomerjei és a ciklohexán szék-kád izomerei, és miért nem tekinthetők általában igazi izomereknek a konformerek?",
    "coreIdea": "Konfigurációs izomerek csak kötésbontással alakíthatók egymásba; konformációs izomerek egyszeres σ-kötés körüli elfordulással is átmennek egymásba.",
    "explanation": "A sztereoizomérián belül a **konfigurációs izomerek** (enantiomerek, diasztereomerek, cisz/transz) közti átalakulás energiagátja nagy, mivel kettős kötést vagy szigma-kötést kellene felszakítani — ezek stabilis, izolálható vegyületek. A **konformációs izomerek** (alkánok rotációs állásai, ciklohexán szék–kád formái) csupán egyszeres kötés körüli elfordulással keletkeznek (~12–30 kJ/mol gáttal). Mivel ez az energia szobahőmérsékleten folyamatosan rendelkezésre áll, gyorsan egymásba alakulnak, ezért kémiailag nem tekintjük őket elkülöníthető 'igazi' izomereknek.",
    "example": "Bután anti és gauche állása, valamint a ciklohexán szék ⇌ csavart kád átalakulása konformációs viszony.",
    "examTip": "A vizsgán említsd meg a szigma-kötés körüli ~12–25 kJ/mol-os alacsony forgási energiagátat!",
    "relatedTaskIds": [
      "zh-05",
      "zh-06"
    ]
  },
  {
    "id": "q-010",
    "index": 10,
    "moduleId": "bevezetes",
    "subtopic": "Izoméria és Térszerkezet Alapjai",
    "numInSubtopic": 5,
    "question": "Hasonlítsa össze az enantiomereket és a diasztereomereket. Milyen szempontból azonosak vagy térnek el a fizikai és kémiai tulajdonságaik (pl. optikai forgatóképesség és reaktivitás akirális reagenssel szemben)?",
    "coreIdea": "Az enantiomerek minden skaláris fizikai tulajdonsága azonos és csak optikai forgatásban térnek el; a diasztereomerek minden fizikai tulajdonságukban különböznek.",
    "explanation": "Az **enantiomerek** egymás nem fedhető tükörképei: minden atomközi távolságuk azonos, így akirális környezetben azonos olvadáspontúak, forráspontúak, oldhatóságúak és azonos sebességgel reagálnak akirális reagensekkel; kizárólag a poláros fény síkját forgatják ellentétes irányba (`+` vs `−`, azonos abszolút értékkel) és királis partnerekkel reagálnak másképp. A **diasztereomerek** nem tükörképek → eltérő a térszerkezetük és dipólusmomentumuk → eltérő a forráspontjuk, olvadáspontjuk, spektrumuk és akirális reagenssel szembeni reaktivitásuk is.",
    "example": "(2R,3R)- és (2S,3S)-borkősav enantiomer pár (azonos op. 170 °C); velük a mezo-borkősav diasztereomer (op. 140 °C!).",
    "examTip": "Az akirális vs királis reagens megkülönböztetését külön kérdezi a tétel — ne hagyd ki!",
    "relatedTaskIds": [
      "zh-05",
      "zh-06"
    ]
  },
  {
    "id": "q-011",
    "index": 11,
    "moduleId": "bevezetes",
    "subtopic": "Lewis-elmélet, VSEPR és Rezonancia",
    "numInSubtopic": 1,
    "question": "Ismertesse a Lewis-féle kötési elmélet alapelveit a kovalens kötés vonatkozásában. Definiálja az oktett-szabályt és a nemkötő elektronpárt.",
    "coreIdea": "A Lewis-féle kötéselmélet szerint az atomok valenciaelektron-párjaik megosztásával (kovalens kötés) érik el a stabilis nemesgáz-oktettet.",
    "explanation": "Két atom közös elektronpár létrehozásával alakít ki lokalizált kovalens kötést. Az **oktett-szabály** kimondja, hogy a második periódus főcsoportbeli atomjai (C, N, O, F) nyolc vegyértékelektron (telített s²p⁶ héj) elérésére törekszenek (H: duett). A kötésképzésben közvetlenül részt nem vevő, egyetlen atomhoz tartozó valenciaelektron-párokat **nemkötő elektronpároknak** (magányos elektronpároknak) nevezzük — ezek döntik el a VSEPR téralkatot, a bázicitást és a H-híd akceptor képességet.",
    "example": "NH3: a nitrogénnek 3 kötő elektronpárja (H-kkel) és 1 nemkötő elektronpárja van (összesen 8 elektron = oktett).",
    "examTip": "Emeld ki a lokalizált kötő elektronpár és a nemkötő elektronpár közti szerepkülönbséget.",
    "relatedTaskIds": [
      "zh-01"
    ]
  },
  {
    "id": "q-012",
    "index": 12,
    "moduleId": "bevezetes",
    "subtopic": "Lewis-elmélet, VSEPR és Rezonancia",
    "numInSubtopic": 2,
    "question": "Magyarázza el a rezonáns határszerkezetek szerepét a vegyérték elméletben, különösen azokban az esetekben, ahol egy Lewis-képlet nem elegendő a szerkezet leírására.",
    "coreIdea": "Ha egy molekula delokalizált elektronfelhőjét egyetlen Lewis-képlet torzítja, több határszerkezet kombinációjával (rezonancia) írjuk le a valódi állapotot.",
    "explanation": "A Lewis-elmélet minden kötést két atom közé lokalizál. Sok molekulában és ionban azonban (pl. benzol, karboxilátion, karbonát, amidok) a π- vagy nemkötő elektronok több atom fölött oszlanak meg, így minden kötés egyforma hosszúságúvá válik. Ilyenkor felírunk több érvényes **rezonáns határszerkezetet**: a valódi molekula (rezonanciahibrid) ezek súlyozott átlaga, és energiája mindig **alacsonyabb** bármelyik egyes határszerkezeténél (**rezonancia-stabilizálás**).",
    "example": "A benzolban két Kekulé-szerkezet írja le, hogy minden C–C kötés egyaránt 1,40 Å (félúton a 1,32 Å és 1,48 Å között).",
    "examTip": "Nevezd meg az energia-csökkenést (rezonancia-stabilizálás) és a legkedvezőbb határszerkezet feltételeit (teljes oktett, több kötés, min. töltésszeparáció)!",
    "relatedTaskIds": [
      "zh-01"
    ]
  },
  {
    "id": "q-013",
    "index": 13,
    "moduleId": "bevezetes",
    "subtopic": "Lewis-elmélet, VSEPR és Rezonancia",
    "numInSubtopic": 3,
    "question": "A rezonanciaszerkezetek puszta ábrázolástechnikai fogások. Magyarázza el, mi a különbség a rezonancia, mint fogalom és egy valódi kémiai átalakulás között (az atommagok helyzete, kapcsolódási sorrendje szempontjából).",
    "coreIdea": "A rezonancia pusztán papíron alkalmazott elektron-elrendezési fogás; az atommagok helye és a kémiai kötések kapcsolódási sora nem változik.",
    "explanation": "Valódi kémiai átalakulás során atommagok mozdulnak el, szigma-kötések szakadnak fel vagy jönnek létre, és a kiindulási anyagból új molekula képződik (eltérő atomkoordinátákkal és kapcsolódással). Ezzel szemben a rezonanciaszerkezetek **ugyanannak az egyetlen molekulának** az alternatív elektroneloszlási vázlatai: az atomok száma, pozíciója, kötésszögei és a párosítatlan elektronok száma teljesen változatlan, csak a π- és nemkötő elektronok jelölése tér el.",
    "example": "Formiátion (HCOO⁻): a két határszerkezet ugyanazt az egyetlen, két egyforma C–O kötésű iont közelíti (nem ugrál oda-vissza a negatív töltés).",
    "examTip": "A kulcsmondat a Molvil_15 18. diájáról: az atommagok helyzete és kapcsolódási sorrendje NEM változik!",
    "relatedTaskIds": [
      "zh-01"
    ]
  },
  {
    "id": "q-014",
    "index": 14,
    "moduleId": "bevezetes",
    "subtopic": "Kötéselméletek",
    "numInSubtopic": 1,
    "question": "Hasonlítsa össze az sp2 és sp3 hibridizációt. Jellemezze az sp2 hibridállapot kialakulását (mely atompályák keveredésével) és a megfelelő térbeli szimmetriát.",
    "coreIdea": "Az sp² hibridizációnál 1 s + 2 p pálya keveredik 120°-os síkháromszögbe (1 p_z szabadon marad π-kötéshez), az sp³-nál 1 s + 3 p keveredik 109,5°-os tetraéderbe.",
    "explanation": "Az **sp³** hibridállapotban a 2s és mindhárom 2p pálya keveredik → 4 egyenértékű, 25% s-jellegű hibridpálya tetraéderes szimmetriában (109,5°, csak σ-kötések, pl. metán). Az **sp²** hibridállapotban egy 2s és két 2p pálya (pl. px, py) keveredik → 3 egyenértékű, 33% s-jellegű pálya egy síkban (síkháromszög, 120°), míg a maradék egy **p_z pálya** merőlegesen áll a síkra és oldalsó átfedéssel **π-kötést** képez. A nagyobb s-hányad miatt az sp²–sp² σ-kötés rövidebb és erősebb az sp³–sp³ kötésnél.",
    "example": "Etén (H2C=CH2) síkalkatú sp² (120°); etán (H3C–CH3) tetraéderes sp³ (109,5°).",
    "examTip": "Ne hagyd le a megmaradó merőleges p_z pályát az sp² jellemzéséből!",
    "relatedTaskIds": []
  },
  {
    "id": "q-015",
    "index": 15,
    "moduleId": "bevezetes",
    "subtopic": "Kötéselméletek",
    "numInSubtopic": 2,
    "question": "Magyarázza el a kötéspolaritás és a molekula polaritása közötti különbséget. Mi határozza meg egy molekula polaritását, és hogyan lehetnek apolárisak a vegyületek poláris kötések mellett?",
    "coreIdea": "A kötéspolaritás egy kötés töltésaszimmetriája (ΔEN), míg a molekula polaritása az összes kötésdipólus térbeli vektorösszege.",
    "explanation": "Ha két eltérő elektronegativitású atom kötődik, a közös elektronpár a nagyobb EN-ű atom felé tolódik → poláris kötés (kötésdipólus-vektor). A **molekula polaritását** (nettó dipólusmomentumát, μ) azonban egyszerre határozza meg a kötések polaritása ÉS a molekula **térbeli geometriája**. Szimmetrikus elrendeződésben az egyenlő nagyságú, ellentétes irányú vagy szimmetrikusan széttartó kötésdipólus-vektorok pontosan kioltják egymást → így a molekula egészében **apoláris** marad poláris kötések mellett is!",
    "example": "CO2 (lineáris, 180°) és CCl4 (szabályos tetraéder) poláris kötésekkel is apoláris (μ = 0); a V-alakú H2O poláris (μ = 1,86 D).",
    "examTip": "Használd a 'vektorösszegzés' kifejezést és a CO2 vs H2O példapárt!",
    "relatedTaskIds": []
  },
  {
    "id": "q-016",
    "index": 16,
    "moduleId": "bevezetes",
    "subtopic": "Másodrendű Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 1,
    "question": "Jellemezze a hidrogén-híd kötést. Mi a kialakulásának feltétele, és milyen erősségű ez a kötés a kovalens kötéshez viszonyítva? Hozzon fel legalább négy példát, ahol a H-híd kötés kritikus szerepet játszik (biológiai rendszereket is beleértve).",
    "coreIdea": "A H-híd kötés nagy EN-ű atomhoz (O, N, F) kapcsolt H és egy másik O/N/F nemkötő párja közt hat; másodrendű, ~10–40 kJ/mol erősségű.",
    "explanation": "Kialakulásának feltétele: egy H-híd **donor** (erősen polarizált δ+ hidrogén O–H, N–H vagy F–H kötésben) és egy **akceptor** (nagy elektronegativitású O, N vagy F atom nemkötő elektronpárja). Erőssége kb. tizede-huszada a kovalens kötésének (~10–40 kJ/mol vs ~350–415 kJ/mol), mégis a legerősebb másodrendű kötés. Négy kulcspélda: (1) a víz magas forráspontja (+100 °C) és a jég rácsszerkezete; (2) az etanol magas forráspontja (+78 °C); (3) a DNS két szálának A=T és G≡C bázispárosodása; (4) fehérjék α-hélix és β-redő szerkezetének stabilizálása.",
    "example": "Víz (H2O···H–OH), etanol, DNS bázispárok, α-hélix gerinc-amid H-hídjai.",
    "examTip": "A tétel kifejezetten kér LEGALÁBB NÉGY példát biológiai rendszerekkel együtt — ne állj meg kettőnél!",
    "relatedTaskIds": [
      "zh-09"
    ]
  },
  {
    "id": "q-017",
    "index": 17,
    "moduleId": "bevezetes",
    "subtopic": "Másodrendű Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 2,
    "question": "Magyarázza el, hogyan befolyásolja a H-híd kötés a szerves vegyületek forráspontját az etanol (CH3CH2OH) és a dimetil-éter (CH3OCH3) példáján keresztül.",
    "coreIdea": "Az etanol O–H csoportja miatt erős intermolekuláris H-hidakat képez (+78 °C forráspont), míg a dimetil-éter nem képez H-hidat egymással (−24 °C).",
    "explanation": "Mind az etanol (CH3CH2OH), mind a dimetil-éter (CH3OCH3) azonos összegképletű (C2H6O) és azonos moláris tömegű (46 g/mol). Az etanolban a H közvetlenül a nagy elektronegativitású oxigénhez kapcsolódik, így a molekulák között erős **H-híd hálózat** alakul ki, amelynek szétszakításához sok hőenergia kell (fp. +78,3 °C). A dimetil-éterben minden H szénatomhoz kötődik, így nincs H-híd donor csoport → csak gyengébb dipólus–dipólus és diszperziós erők tartják össze a molekulákat → fp. −24 °C!",
    "example": "Δfp = +102 °C két konstitúciós izomer között kizárólag a H-híd jelenléte miatt.",
    "examTip": "Említsd meg mindkét adatot: azonos összegképlet/tömeg, és hogy az éterben a H szénhez kötődik, ezért nincs donor!",
    "relatedTaskIds": [
      "zh-09"
    ]
  },
  {
    "id": "q-018",
    "index": 18,
    "moduleId": "bevezetes",
    "subtopic": "Másodrendű Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 3,
    "question": "Ismertesse a Van der Waals (diszperziós) kölcsönhatások fajtáit. Hasonlítsa össze ezen erők erősségét a H-híd kötéssel.",
    "coreIdea": "A Van der Waals kölcsönhatások közé tartoznak a dipólus–dipólus, dipólus–indukált dipólus és a London-féle diszperziós erők — mind gyengébbek a H-hídnál.",
    "explanation": "Három fő változata: (1) **Dipólus–dipólus** (állandó dipólusmolekulák között, pl. aceton vagy éter), (2) **Dipólus–indukált dipólus** (poláris molekula torzítja egy apoláris elektronfelhőjét), (3) **Diszperziós (London) kölcsönhatás** (indukált dipólus–indukált dipólus): még apoláris molekulákban (alkánok, He) is az elektronfelhő pillanatnyi ingadozása átmeneti dipólust kelt, amely szomszédjában ellentétes dipólust indukál. Ezek energiája jellemzően ~0,5–5 kJ/mol — lényegesen gyengébb a H-híd ~10–40 kJ/mol kötésénél, bár nagyon nagy felületű alkánoknál összeadódva jelentőssé válik.",
    "example": "Metán (−161 °C) < bután (−0,5 °C) < oktán (+126 °C): növekvő elektronfelhővel erősödő diszperziós erők.",
    "examTip": "Ne feledd: a diszperziós erő MINDEN molekulában működik, apolárisakban ez az egyetlen!",
    "relatedTaskIds": [
      "zh-09"
    ]
  },
  {
    "id": "q-019",
    "index": 19,
    "moduleId": "bevezetes",
    "subtopic": "Másodrendű Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 4,
    "question": "Magyarázza el a szerves vegyületek vízoldhatóságát a \"hasonló a hasonlóban oldódik\" elv alapján. Mi a szerepe az O vagy N atomok és a szénatomok arányának a vízoldhatóságban (példák: hexán vs. hexán-1-ol)?",
    "coreIdea": "'Hasonló a hasonlóban oldódik': a poláris víz jól oldja a H-hídképes/poláris molekulákat, amíg a szénlánc apoláris része nem nő az O/N csoport fölé.",
    "explanation": "A szénhidrogének alapból apolárisak, ezért vízben gyakorlatilag oldhatatlanok (a víz molekulái inkább egymással tartanak fenn erős H-hidat). Ha O vagy N atomot építünk a láncba (pl. -OH, -NH2), az képes H-hidat alkotni a vízzel, nő a polaritás és az oldhatóság. A döntő tényező azonban az O/N-tartalmú poláris fejcsoport és az apoláris szénatomok aránya: kb. 3–4 szénatomig egyetlen -OH elég a jó oldódáshoz (metanol, etanol korlátlan), 6 szénatomnál (hexán-1-ol) az apoláris farok már túlsúlyban van, az oldhatóság nagyon alacsony (~0,6 g/100 ml), a hexán pedig teljesen elkülönül.",
    "example": "Etanol (C2): vízzel minden arányban elegyedik; Hexán-1-ol (C6): alig oldódik; Hexán (C6, O nélkül): oldhatatlan.",
    "examTip": "Külön nevezd meg az O/N : C arány szerepét!",
    "relatedTaskIds": [
      "zh-09"
    ]
  },
  {
    "id": "q-020",
    "index": 20,
    "moduleId": "bevezetes",
    "subtopic": "Másodrendű Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 5,
    "question": "Definiálja a konformáció és konformer fogalmait. Mutassa be a bután konformációinak (szin-periplanáris, anti-periplanáris, szin-klinális, antiklinális) energetikai viszonyait, és magyarázza a fedő állások energiájának növekedését.",
    "coreIdea": "Konformáció = σ-kötés körüli elfordulással változó pillanatnyi alak; konformer = lokális energiaminimum. A fedő állásokat torziós és sztérikus taszítás drágítja.",
    "explanation": "A **konformáció** egyszeres kötések körüli rotációval felvett tetszőleges téralkat; a **konformer** az energiagörbe helyi minimumában található stabilabb állás. A bután C2–C3 kötése mentén: **anti-periplanáris** (180°, 0 kJ/mol — két CH3 legtávolabb, globális minimum); **szin-klinális / gauche** (60° és 300°, +3,8 kJ/mol — nyitott, kis sztérikus kölcsönhatás); **antiklinális** (120° és 240°, +15 kJ/mol — H/CH3 fedő állás); **szin-periplanáris** (0°, +21 kJ/mol — két nagy CH3 fedi egymást, maximális taszítás). A fedő állások energiája két okból nő: (1) a kötő elektronpárok taszítása/hiperkonjugáció elvesztése (**torziós feszülés**) és (2) nagy csoportok elektronfelhőinek összeütközése (**sztérikus feszülés**).",
    "example": "Bután diéderes energia: 180° (0) < 60°/300° (3,8) < 120°/240° (15) < 0° (21 kJ/mol).",
    "examTip": "Vigyázz a helyes sorrendre: anti (0) < gauche (3,8) < antiklinális (15) < szin-periplanáris (21)!",
    "relatedTaskIds": [
      "zh-09"
    ]
  },
  {
    "id": "q-021",
    "index": 21,
    "moduleId": "bevezetes",
    "subtopic": "Funkciós Csoportok és Reakciótípusok",
    "numInSubtopic": 1,
    "question": "Jellemezze az alkoholok csoportosítását értékűség és rendűség szerint. Mi a különbség az éterek és az észterek funkciós csoportja között?",
    "coreIdea": "Az alkoholokat az -OH csoportok száma (értékűség) és a hordozó szénatom rendűsége (1°, 2°, 3°) szerint osztályozzuk; az éter R–O–R', az észter R–COOR'.",
    "explanation": "**Alkoholok**: **értékűség** = a molekulában lévő -OH csoportok száma (egyértékű pl. etanol, kétértékű etilénglikol, háromértékű glicerin). **Rendűség** = annak a C-atomnak a rendűsége, amelyhez az -OH közvetlenül kapcsolódik (primer: C-hez 1 más C kötődik, pl. bután-1-ol; szekunder: 2 C kötődik, pl. izopropanol; tercier: 3 C kötődik, pl. terc-butanol). **Éter vs észter**: az éterben (`R–O–R'`) az oxigén két szénatomhoz egyszeres kötéssel kapcsolódik (nincs karbonil C=O); az észterben (`R–C(=O)–O–R'`) az egyik szénatomhoz kettős kötéssel kapcsolódó karbonil-oxigén és egy másik oxigén együtt alkotja a karboxilészter csoportot.",
    "example": "Éter: dietil-éter (CH3CH2OCH2CH3). Észter: etil-acetát (CH3C(=O)OCH2CH3). Tercier alkohol: (CH3)3COH.",
    "examTip": "Soha ne téveszd össze a tercier alkoholt (sp³ C-hez kötött 3 másik C) a tercier aminnal!",
    "relatedTaskIds": [
      "zh-01",
      "zh-04"
    ]
  },
  {
    "id": "q-022",
    "index": 22,
    "moduleId": "bevezetes",
    "subtopic": "Funkciós Csoportok és Reakciótípusok",
    "numInSubtopic": 2,
    "question": "Mutassa be az amidok stabilitását és gyenge bázicitását. Hogyan lehet rezonanciaszerkezetekkel magyarázni a karbonilcsoport elektronvonzó hatását, ami befolyásolja a nitrogén bázicitását?",
    "coreIdea": "Az amidokban a karbonilcsoport elektronvonzása miatt a nitrogén nemkötő párja delokalizálódik a C–N kötésbe (C(O⁻)=N⁺H2), ezért gyenge bázis és nagyon stabil.",
    "explanation": "Az aminok (R-NH2) szabad nemkötő elektronpárja a nitrogénen helyben marad, ezért erős protonfelvevők (bázisosak). Az **amidokban** (`R–C(=O)–NH2`) a szomszédos elektronvonzó karbonilcsoport C=O π*-pályájával átfedve két jelentős rezonáns határszerkezet írható fel: a semleges `R–C(=O)–NH2` és a töltésmegosztott `R–C(O⁻)=N⁺H2`. Mivel a nitrogén nemkötő elektronpárja így részben megosztódik a C–N és a C=O rendszeren (részleges C=N kettős kötés!), sokkal kevésbé hozzáférhető egy proton számára → az amidok pH 0–14 közt nem protonálódnak, rendkívül stabilak (peptidkötés!).",
    "example": "Acetamid (CH3CONH2) konjugált savának pKa ≈ −0,5 (nagyon gyenge bázis), míg az etilaminé ~10,6.",
    "examTip": "Rajzold le mindkét rezonanciaszerkezetet (a `C=N⁺` kettős kötést és az `O⁻`-t)!",
    "relatedTaskIds": [
      "zh-01",
      "zh-04"
    ]
  },
  {
    "id": "q-023",
    "index": 23,
    "moduleId": "bevezetes",
    "subtopic": "Funkciós Csoportok és Reakciótípusok",
    "numInSubtopic": 3,
    "question": "Ismertesse, milyen típusú reakciótípusokat különböztetünk meg a szerves kémiában a kapcsolódási sorrend változásának alapján. Mik a fő jellemzői ezeknek?",
    "coreIdea": "A kapcsolódási sorrend változása szerint három fő szerves reakciótípus létezik: szubsztitúció (csere), addíció (egyesülés) és elimináció (kilépés).",
    "explanation": "(1) **Szubsztitúció (helyettesítés)**: a szubsztrát egy atomja vagy csoportja kicserélődik egy másikra a kötéstelítettség változása nélkül (`R–X + Y → R–Y + X`, pl. alkil-halogenid SN2 reakciója vagy aromás gyűrű SE nitrálása). (2) **Addíció (hozzáadás)**: többszörös kötésre (C=C, C=O, C≡C) egy vagy több atom/molekula épül be, a kötésrend csökken (`A=B + X–Y → X–A–B–Y`, pl. alkén + Br2). (3) **Elimináció (elvonás)**: egy molekulából két szomszédos atomról kisebb molekula (HX, H2O) lép ki, többszörös kötés vagy gyűrű kialakulásával (`H–C–C–X → C=C + HX`).",
    "example": "Szubsztitúció: CH3Br + OH⁻ → CH3OH + Br⁻; Addíció: CH2=CH2 + HBr → CH3CH2Br; Elimináció: CH3CH2Br + t-BuO⁻ → CH2=CH2.",
    "examTip": "Mindhárom típusnál írj egy egyszerű általános egyenletet és egy konkrét példát!",
    "relatedTaskIds": [
      "zh-01",
      "zh-04"
    ]
  },
  {
    "id": "q-024",
    "index": 24,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Nevezéktan és Funkciós Csoportok",
    "numInSubtopic": 1,
    "question": "Ismertesse a szubsztitúciós nevezéktan alapvető lépéseit az alkánok elnevezésekor. Milyen szabály érvényes arra az esetre, ha a leghosszabb szénlánc kiválasztása nem egyértelmű?",
    "coreIdea": "Lépések: (1) leghosszabb lánc keresése (döntetlennél a több oldallánc nyer), (2) számozás kisebb lokánsokra, (3) ABC-rendezett elnevezés.",
    "explanation": "1. Keresd meg a leghosszabb összefüggő C-láncot. **Ha két vagy több ugyanolyan hosszú leghosszabb lánc van**, azt kell főláncnak választani, amelyikhez **több szubsztituens (elágazás)** kapcsolódik (és ha ez is azonos, a kisebb lokánsú/egyszerűbb). 2. Számozd meg attól a végétől, ahol az első szubsztituens kisebb számot kap; azonosság esetén a második eltérés, majd az ABC-sorrend dönt. 3. Az azonos csoportokat `di-, tri-, tetra-` előtaggal vont össze (ezek nem számítanak ABC-be!), és ABC-sorrendben fűzd a főlánc neve elé.",
    "example": "Ha egy 6 szénatomos főláncnak 1 etil- vagy 2 metil-elágazású változata van, a 2 metil-ágas (több szubsztituenses) változat nyer.",
    "examTip": "A második mondat ('ha nem egyértelmű') a legfontosabb — mindig mondd ki a 'több elágazás' szabályt!",
    "relatedTaskIds": [
      "zh-01",
      "zh-03",
      "zh-04"
    ]
  },
  {
    "id": "q-025",
    "index": 25,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Nevezéktan és Funkciós Csoportok",
    "numInSubtopic": 2,
    "question": "Mutassa be az alkilcsoportok rendűségét a szénatomok rendűségének függvényében.",
    "coreIdea": "Az alkilcsoport rendűségét az határozza meg, hogy a főlánchoz kapcsolódó 1. szénatom hány másik szénatomhoz kötődik a csoporton belül.",
    "explanation": "A szénatomok rendűsége a hozzájuk közvetlenül kapcsolódó szénatomok száma (primer = 1, szekunder = 2, tercier = 3, kvaterner = 4). Egy alkilcsoport rendűsége pedig attól függ, hány szénatom kapcsolódik a **kapcsolódási (1-es) szénatomhoz**: **primer alkilcsoport**nál 0 vagy 1 C (metil, etil, propil, *izobutil* — mert az izobutilban a CH2 kapcsolódik a főlánchoz, azon belül csak 1 C van!); **szekunder**nél 2 C (izopropil, szek-butil); **tercier**nél 3 C (terc-butil).",
    "example": "Terc-butil: `-C(CH3)3` (3 C a kapcsolódó szénen → tercier); Izobutil: `-CH2-CH(CH3)2` (1 C a kapcsolódó CH2-n → primer!).",
    "examTip": "Hatalmas csapda: az IZOBUTIL csoport primer, mert a `-CH2-` végénél kapcsolódik!",
    "relatedTaskIds": [
      "zh-01",
      "zh-03",
      "zh-04"
    ]
  },
  {
    "id": "q-026",
    "index": 26,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Nevezéktan és Funkciós Csoportok",
    "numInSubtopic": 3,
    "question": "Definiálja az alkoholok értékűségét és rendűségét. Hozzon fel példát egy tercier alkoholra.",
    "coreIdea": "Értékűség = az -OH csoportok száma; rendűség = az -OH-t viselő szénatom rendűsége. Tercier alkohol például a 2-metilpropán-2-ol (terc-butanol).",
    "explanation": "Az alkoholok (`R–OH`) **értékűsége** megadja, hány hidroxilcsoport található egy molekulában (egyértékű: metanol, kétértékű: etándiol, háromértékű: glicerin). A **rendűség** azt jelöli, hogy az `-OH` csoportot közvetlenül tartó szénatom hány másik szénatomhoz kapcsolódik (primer 1°: etanol; szekunder 2°: propán-2-ol; tercier 3°: 3 szénatom kapcsolódik hozzá).",
    "example": "Tercier alkohol: `terc-butanol` = `2-metilpropán-2-ol`, képlete `(CH3)3C–OH`, SMILES: `CC(C)(C)O`.",
    "examTip": "Tercier alkoholnál a C-hez 3 db szénatom és 1 db -OH kapcsolódik, hidrogén már egy sem!",
    "relatedTaskIds": [
      "zh-01",
      "zh-03",
      "zh-04"
    ]
  },
  {
    "id": "q-027",
    "index": 27,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Nevezéktan és Funkciós Csoportok",
    "numInSubtopic": 4,
    "question": "Hasonlítsa össze a karbonsavakat és a karbonsavszármazékokat (észter, amid, savhalogenid) a funkciós csoportjaik alapján, vázolva azok általános képletét. Az amid-csoporttal hol találkozhatunk, milyen fontosabb biológiai vegyületben?",
    "coreIdea": "A karbonsav R–COOH csoportból áll; származékaiban az –OH helyén –OR' (észter), –NH2/NR'2 (amid) vagy –X halogén (savhalogenid) áll. Az amid a fehérjék peptidkötése.",
    "explanation": "Minden karbonsav és származéka acilcsoportot (`R–C(=O)–`) tartalmaz: **Karbonsav** `R–COOH` (hidroxil van rajta, H-hídképes sav), **Észter** `R–COOR'` (alkoxicsoport, gyümölcsillatú, nincs savas H), **Amid** `R–CONH2` / `R–CONHR'` (aminocsoport, rezonanciastabilizált, síkalkatú), **Savhalogenid** `R–COX` (pl. X=Cl, nagyon reaktív acilezőszer). A biológiában az amidcsoport alapvető fontosságú: a **fehérjékben és peptidekben** az aminosavak **peptidkötésekkel** (szekunder amidkötésekkel) kapcsolódnak össze (valamint megtalálható az aszparagin és glutamin oldalláncában is).",
    "example": "Etánsav (CH3COOH), etil-etanoát (CH3COOCH2CH3), etánamid (CH3CONH2), etanoil-klorid (CH3COCl).",
    "examTip": "Ügyelj az általános képletek pontos felrajzolására és a fehérje peptidkötés kiemelésére!",
    "relatedTaskIds": [
      "zh-01",
      "zh-03",
      "zh-04"
    ]
  },
  {
    "id": "q-028",
    "index": 28,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Nevezéktan és Funkciós Csoportok",
    "numInSubtopic": 5,
    "question": "Írja le a nitrogén rendűségét az aminok esetén. Milyen az a kémiai reakció, amelynek termékeként szekunder amin keletkezhet egy primer aminból?",
    "coreIdea": "Az aminok rendűségét a nitrogénatomhoz közvetlenül kapcsolódó szénatomok száma adja (1°, 2°, 3°); primer aminból alkilezéssel lesz szekunder amin.",
    "explanation": "Ellentétben az alkoholokkal, az **aminoknál a nitrogénatom rendűségét** vizsgáljuk: hány szénatom (alkil/aril gyök) kötődik közvetlenül a N-atomhoz (primer: `R–NH2`, 1 C; szekunder: `R–NH–R'`, 2 C; tercier: `R3N`, 3 C; kvaterner ammóniumion: `R4N⁺`, 4 C). Primer aminból **nukleofil alkilezéssel** (alkil-halogeniddel, `R'–X` való SN2 reakcióval) szekunder amin keletkezik: `R–NH2 + R'–X → R–NH2⁺–R' X⁻ → R–NH–R' + HX` (felesleg aminnal deprotonálva).",
    "example": "Etil-amin (`CH3CH2NH2`, primer) + brómmetán (`CH3Br`) → N-metil-etilamin (`CH3CH2NHCH3`, szekunder) + HBr.",
    "examTip": "Laborban az alkilezés gyakran továbbmegy tercier aminná/kvaterner sóvá — nagy aminfelesleggel vagy más szintézissel (reduktív aminálás) szabályozható!",
    "relatedTaskIds": [
      "zh-01",
      "zh-03",
      "zh-04"
    ]
  },
  {
    "id": "q-029",
    "index": 29,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Sztereokémia, Konformáció és Izoméria",
    "numInSubtopic": 1,
    "question": "Definiálja a konformáció és a konformer fogalmát. Mi a szerepe a szigma-kötések körüli elfordulásnak a konformációk kialakulásában?",
    "coreIdea": "A konformáció σ-kötések körüli forgatással létrejövő térállás; a konformer az energiaprofil minimumán nyugvó, relatíve stabil állapot.",
    "explanation": "Az egyszeres σ-kötés elektronfelhője tengelyszimmetrikus, így a szénatomok a kötés felbontása nélkül szabadon elfordulhatnak egymáshoz képest. Ez a folyamatos elfordulás végtelen sok **konformációt** hoz létre. Ezek közül a helyi energiaminimumoknak megfelelő (nyitott, kisebb taszítású) állapotokat nevezzük **konformereknek**, míg a csúcsok (fedő állások) az átmeneti energiagátak.",
    "example": "Etánban 3 egyenértékű nyitott (minimum) és 3 fedő (12 kJ/mol gát) állás ismétlődik egy 360°-os fordulat alatt.",
    "examTip": "Hangsúlyozd a 'szigma-kötés tengelyszimmetriája lehetővé teszi az elfordulást kötésbontás nélkül' tényt.",
    "relatedTaskIds": [
      "zh-06",
      "zh-08",
      "zh-09"
    ]
  },
  {
    "id": "q-030",
    "index": 30,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Sztereokémia, Konformáció és Izoméria",
    "numInSubtopic": 2,
    "question": "Ismertesse a bután négy fő konformációjának (szin-periplanáris, szin-klinális, antiklinális, anti-periplanáris) viszonyát. Melyik konformáció a legstabilabb, és miért?",
    "coreIdea": "A bután legstabilabb konformációja a 180°-os anti-periplanáris (0 kJ/mol), mert itt a két metilcsoport legtávolabb helyezkedik el egymástól.",
    "explanation": "A C2–C3 kötés mentén nézve: **anti-periplanáris (180°)**: a két -CH3 ellentétesen áll, minden kötés nyitott → 0 kJ/mol (**legstabilabb!**); **szin-klinális / gauche (60°, 300°)**: nyitott állás, de a metilek közel vannak → +3,8 kJ/mol lokális minimum; **antiklinális (120°, 240°)**: CH3 és H fedi egymást → +15 kJ/mol energiagát; **szin-periplanáris (0°)**: a két CH3 pontosan fedi egymást → +21 kJ/mol, legnagyobb torziós és sztérikus taszítás.",
    "example": "A 0 kJ/mol-os anti és a 3,8 kJ/mol-os gauche állások között szobahőmérsékleten ~70:30 egyensúly áll be az anti javára.",
    "examTip": "Tégy különbséget a nyitott konformerek (anti, gauche) és a fedő átmeneti csúcsok (antiklinális, szin-periplanáris) közt!",
    "relatedTaskIds": [
      "zh-06",
      "zh-08",
      "zh-09"
    ]
  },
  {
    "id": "q-031",
    "index": 31,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Sztereokémia, Konformáció és Izoméria",
    "numInSubtopic": 3,
    "question": "Definiálja az izoméria fogalmát. Hasonlítsa össze a konstitúciós izomereket és a sztereoizomereket. Miben különböznek a tautomerek a konstitúciós izomerek többségétől?",
    "coreIdea": "Azonos összegképlet, eltérő szerkezet = izoméria. A tautomerek gyors dinamikus egyensúlyban egymásba alakuló konstitúciós izomerek.",
    "explanation": "A **konstitúciós izomerekben** az atomok kapcsolódási sorrendje tér el (többnyire nem alakulnak át spontán egymásba szobahőn, külön izolálhatók). A **sztereoizomerekben** a kapcsolódás azonos, a 3D elrendeződés más. A **tautomerek** azért különlegesek a konstitúciós izomerek közt, mert kis energiagáton át egy proton és egy kettős kötés átrendeződésével **dinamikus egyensúlyban folyamatosan átalakulnak egymásba** (pl. keto ⇌ enol).",
    "example": "Etanol vs dimetil-éter (konstitúciós, nem alakulnak át spontán); aceton keto ⇌ enol (tautomer egyensúly).",
    "examTip": "A tétel pont erre kérdez rá: a dinamikus egymásba alakulás különbözteti meg a tautomereket a többi konstitúciós izomertől!",
    "relatedTaskIds": [
      "zh-06",
      "zh-08",
      "zh-09"
    ]
  },
  {
    "id": "q-032",
    "index": 32,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Sztereokémia, Konformáció és Izoméria",
    "numInSubtopic": 4,
    "question": "Hasonlítsa össze az enantiomereket és a diasztereomereket. Jellemezze azok fizikai és kémiai tulajdonságainak azonosságát, illetve eltérését.",
    "coreIdea": "Enantiomerek = nem fedhető tükörképek (azonos fizikai adatok, eltérő optikai forgatás); diasztereomerek = nem tükörképek (eltérő fizikai és kémiai adatok).",
    "explanation": "**Enantiomerek**: minden belső atomtávolságuk megegyezik, ezért azonos az olvadás-/forráspontjuk, sűrűségük, oldhatóságuk, IR/NMR spektrumuk és akirális reagenssel szembeni reakciósebességük — kizárólag a lineárisan polarizált fény síkját forgatják ellentétes irányba, valamint királis környezetben (enzim, receptor) viselkednek eltérően. **Diasztereomerek**: nem tükörképi sztereoizomerek, ezért atomközi távolságaik is különböznek → eltérő forráspont, olvadáspont, polaritás, spektrum és eltérő reakciókészség jellemzi őket.",
    "example": "Cisz- és transz-but-2-én vagy az R,R- és mezo-borkősav egymás diasztereomerjei → desztillációval/átkristályosítással elválaszthatók.",
    "examTip": "Hangsúlyozd az 'akirális vs királis közeg/reagens' különbséget!",
    "relatedTaskIds": [
      "zh-06",
      "zh-08",
      "zh-09"
    ]
  },
  {
    "id": "q-033",
    "index": 33,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Sztereokémia, Konformáció és Izoméria",
    "numInSubtopic": 5,
    "question": "Magyarázza el a kiralitás fogalmát. Melyek a tükrözési szimmetriatengely (Sn) hiányának és jelenlétének következményei a molekula kiralitására nézve?",
    "coreIdea": "Egy molekula akkor és csak akkor királis, ha nem rendelkezik semmilyen rendű tükrözési szimmetriatengellyel (Sn) — különösen se σ-sík, se Ci-centrum nincs benne.",
    "explanation": "**Kiralitás** = az a geometria-tulajdonság, hogy a tárgy vagy molekula nem hozható fedésbe tükörképével sem eltolással, sem forgatással. Az **Sn** (forgató-tükröző tengely) fennállása kizárja a kiralitást: `S1 = σ` (szimmetriasík) és `S2 = Ci` (szimmetriacentrum). Ha bármilyen Sn elem jelen van a molekulában, az **biztosan akirális** (mert az Sn leképezés megegyezik vagy tükörképbe forduló fedést ad). Ha semmilyen Sn elem nincs jelen, a molekula **királis** (akkor is, ha forgástengelye Cn van!).",
    "example": "BrClFCH (nincs Sn → királis); mezo-borkősav (van σ és/vagy Ci → akirális!).",
    "examTip": "Ne csak a 'nincs szimmetriasík' feltételt írd, mert a szimmetriacentrum (S2 = Ci) és magasabb S4 is megszünteti a kiralitást!",
    "relatedTaskIds": [
      "zh-06",
      "zh-08",
      "zh-09"
    ]
  },
  {
    "id": "q-034",
    "index": 34,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Sztereokémia, Konformáció és Izoméria",
    "numInSubtopic": 6,
    "question": "Ismertesse a cisz-transz izoméria fogalmát. Mutassa be a Z/E vagy cisz/transz nevezéktan alapjait.",
    "coreIdea": "A cisz–transz (és az általánosabb CIP-alapú Z/E) izoméria a kettős kötés (vagy gyűrű) két ellentétes síktérfelén való térbeli elhelyezkedést jelöli.",
    "explanation": "A C=C π-kötés gátolja a szabad elfordulást, így ha MINDKÉT kettős kötésű szénatomon két KÜLÖNBÖZŐ ligandum áll, geometriai izoméria lép fel. **Cisz/transz**: két azonos (vagy fő) csoport a kettős kötés azonos oldalán (`cisz`) vagy ellentétes oldalán (`transz`) ül (gyűrűkben ugyanígy!). Ha 3 vagy 4 különböző csoport van a C=C-n, a **CIP Z/E** nevezéktan dönt: mindkét C-en megállapítjuk az 1-es és 2-es prioritást (rendszám alapján). Ha a két 1-es prioritású csoport azonos oldalon áll → **Z** (*zusammen* = együtt); ha átellenes oldalon → **E** (*entgegen* = szemben).",
    "example": "But-2-én: cisz (Z) és transz (E). BrClC=CHF esetén nincs két egyforma csoport → CIP szerint C1-en Br>Cl, C2-n F>H, ha Br és F azonos oldalon áll = Z!",
    "examTip": "SMILES-ben cisz: `C/C=C\\C`, transz: `C/C=C/C` (Szerves ea 95. dia).",
    "relatedTaskIds": [
      "zh-06",
      "zh-08",
      "zh-09"
    ]
  },
  {
    "id": "q-035",
    "index": 35,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Sztereokémia, Konformáció és Izoméria",
    "numInSubtopic": 7,
    "question": "Definiálja a centrális kiralitást. Milyen feltételeket kell teljesítenie egy sp³ szénatomnak, hogy sztereogén centrum legyen?",
    "coreIdea": "Centrális kiralitásnál egy központi atom (jellemzően sp³ szén) 4 különböző ligandumhoz kapcsolódik tetraéderesen, így kiralitási/sztereogén centrummá válik.",
    "explanation": "**Centrális kiralitás** akkor lép fel, amikor a kiralitás egyetlen központi atomhoz kötött ligandumok térbeli elrendeződéséből adódik. Egy **sp³ szénatom** pontosan akkor **sztereogén (királis) centrum**, ha **4 egymástól különböző atom vagy atomcsoport** kapcsolódik hozzá — hiszen bármely két csoport felcserélése a tükörképi (új) sztereoizomert eredményezi. Ha legalább két ligandum azonos (pl. két H vagy két CH3), a szénatom síkja szimmetriasíkot hordoz, így az az atom nem sztereogén.",
    "example": "Alanin α-szénje (`-NH2`, `-COOH`, `-CH3`, `-H` → 4 eltérő csoport, királis); glicin α-szénje (két `-H` → nem sztereogén!).",
    "examTip": "Ne feledd: ha két szubsztituens csak a távolabbi ágában különbözik (pl. etil vs propil), attól még a 4 csoport különböző!",
    "relatedTaskIds": [
      "zh-06",
      "zh-08",
      "zh-09"
    ]
  },
  {
    "id": "q-036",
    "index": 36,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Sztereokémia, Konformáció és Izoméria",
    "numInSubtopic": 8,
    "question": "Mutassa be a konformációs (!) enantiomereket és diasztereomereket a bután esetében. Mely rotációs izomerek tartoznak a konformációs enantiomerek, és melyek a konformációs diasztereomerek csoportjába?",
    "coreIdea": "A bután +gauche (+60°) és −gauche (300°) állása egymás konformációs enantiomerjei; míg az anti (180°) mindkét gauche-hoz képest konformációs diasztereomer.",
    "explanation": "A bután C2–C3 kötése körül három lokális energiavölgy (konformer) van: **anti (180°)**, **+gauche (+60°)** és **−gauche (300° / −60°)**. A két **gauche** forma csavarodott, nincs bennük szimmetriasík vagy szimmetriacentrum, és egymás tükörképei — ezért **konformációs enantiomerek** (azonos energiájúak, +3,8 kJ/mol!). Az **anti** (180°) viszont szimmetriasíkkal és centrummal bír (akirális), és eltérő energiájú (0 kJ/mol) a gauche-hoz képest, nem tükörképe → ezért az anti és bármely gauche **konformációs diasztereomerek**.",
    "example": "+gauche (60°) ↔ −gauche (300°) = konformációs enantiomerek; anti (180°) ↔ ±gauche = konformációs diasztereomerek.",
    "examTip": "Ez a kérdés majdnem szóról szóra szerepel a ZH kérdésbankban — a +60° és 300° párja a pontos válasz!",
    "relatedTaskIds": [
      "zh-06",
      "zh-08",
      "zh-09"
    ]
  },
  {
    "id": "q-037",
    "index": 37,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Kötéspolaritás, Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 1,
    "question": "Magyarázza el a kötéspolaritás és a molekula polaritása közötti alapvető különbséget. Mi a szerepe a vektorösszegzésnek a molekula polaritásának meghatározásában?",
    "coreIdea": "A kötéspolaritás két atom közti elektroneloszlás-eltolódás; a molekula polaritása az összes kötésvektor eredője, így szimmetria esetén kioltódhat.",
    "explanation": "Kötéspolaritás akkor keletkezik, ha a kovalens kötést alkotó két atom elektronegativitása eltér (`ΔEN ≠ 0`), ekkor parciális töltések (`δ+`, `δ−`) jönnek létre. Egy többatomos molekula nettó polaritása (dipólusmomentuma) azonban ezek **háromdimenziós vektorösszegétől** függ. Ha a kötésváz szimmetrikus (pl. CO2 lineáris, BF3 síkháromszög, CCl4 tetraéder, transz-1,2-diklóretén), a vektorok összege nulla lesz → apoláris molekula.",
    "example": "transz-1,2-diklóretén (μ = 0, apoláris) vs cisz-1,2-diklóretén (μ ≠ 0, poláris).",
    "examTip": "A vektorösszegzés szó használata és egy szimmetrikus ellenpélda (pl. CO2 vagy CCl4) biztosítja a teljes pontot.",
    "relatedTaskIds": []
  },
  {
    "id": "q-038",
    "index": 38,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Kötéspolaritás, Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 2,
    "question": "Jellemezze a hidrogén-híd kötést. Milyen atomok között jön létre? Hasonlítsa össze az erősségét a kovalens és a Van der Waals (diszperziós) kölcsönhatásokkal.",
    "coreIdea": "A H-híd az egyik molekula O–H / N–H / F–H hidrogénje és egy másik O/N/F nemkötő elektronpárja közt alakul ki; sokkal gyengébb a kovalens kötésnél, de erősebb a diszperziós erőknél.",
    "explanation": "H-híd kötés létrejöttéhez szükséges (1) nagy elektronegativitású atomhoz (F, O, N) kapcsolt erősen pozitív (δ+) H-atom és (2) egy másik nagy EN-ű, kis méretű atom (F, O, N) nemkötő elektronpárja. Erősségi skála: **kovalens kötés** (~350–415 kJ/mol) >> **H-híd kötés** (~10–40 kJ/mol) > **Van der Waals / diszperziós erők** (~0,5–5 kJ/mol). Tehát a H-híd kb. tized olyan erős, mint egy kovalens kötés, de közel tízszer erősebb a gyenge diszperziós kölcsönhatásnál.",
    "example": "Víz H-hídja (~20 kJ/mol) szemben az O–H kovalens kötéssel (~460 kJ/mol) és a metán diszperziós kölcsönhatásával (~1–2 kJ/mol).",
    "examTip": "Mindig add meg a hozzávetőleges nagyságrendeket (kovalens > H-híd > Van der Waals)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-039",
    "index": 39,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Kötéspolaritás, Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 3,
    "question": "Mutassa be, hogyan befolyásolja a H-híd kötés az alkoholok (pl. etanol) fizikai tulajdonságait (forráspont, oldhatóság), összehasonlítva a hasonló molekulatömegű, de H-hidat képezni képtelen vegyületekkel (pl. éterekkel).",
    "coreIdea": "Az etanolban az O–H hidrogén erős H-híd hálózatot képez (magas fp. +78 °C, vízzel elegyedik), míg a H-híd donor nélküli éterek forráspontja jóval alacsonyabb (−24 °C).",
    "explanation": "Bár az etanol és a dimetil-éter moláris tömege pontosan azonos (46 g/mol), az alkoholmolekulák között a szabad `-OH` csoportok sűrű intermolekuláris H-híd hálózatot építenek. Ennek megbontása forraláskor sok többletenergiát igényel (fp. +78 °C), vízben pedig a vízmolekulák H-hídjaival kicserélődve korlátlanul oldódik. Az éter önmagával nem képez H-hidat (nincs O–H kötése!), vízzel pedig csak akceptorként léphet kapcsolatba, ezért lényegesen kisebb a vízoldhatósága (dietil-éter szinte nem elegyedik) és sokkal alacsonyabb a forráspontja.",
    "example": "Etanol (+78 °C) vs dimetil-éter (−24 °C); bután-1-ol (+118 °C) vs dietil-éter (+35 °C).",
    "examTip": "Hangsúlyozd mind a forráspontot, mind a vízoldhatóságot a kérdés szerint!",
    "relatedTaskIds": []
  },
  {
    "id": "q-040",
    "index": 40,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Kötéspolaritás, Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 4,
    "question": "Miben különböznek az éterek az alkoholoktól a H-híd kötések kialakításának képessége szempontjából, és ennek milyen következménye van a forráspontjukra és az illékonyságukra nézve?",
    "coreIdea": "Az éterek oxigénjén nincs hidrogénatom, ezért egymás között NEM képesek H-híd kötésre (csupán gyengébb dipól-dipólra), így jóval illékonyabbak az alkoholoknál.",
    "explanation": "H-hídhoz két partner kell: donor (O–H) és akceptor (nemkötő párral bíró O). Az alkoholban MINDKETTŐ megvan, ezért a folyadékfázisban molekulaláncokat képeznek. Az **éterekben** (`R–O–R'`) az oxigénhez csak szénatomok kapcsolódnak, tehát az éter csak H-híd **akceptor** lehet (donor H nincs rajta!). Tiszta éterben így nincs H-híd → sokkal kisebb intermolekuláris vonzás → drasztikusan alacsonyabb forráspont és nagy **illékonyság** (gyors párolgás szobahőmérsékleten).",
    "example": "A dietil-éter (fp. 34,6 °C) már kézmelegben is forr, míg az azonos tömegű bután-1-ol 117,7 °C-on forr!",
    "examTip": "Tiszta éterben NINCS H-híd, de vízben oldva a víz O–H-jával akceptorként képezhet H-hidat!",
    "relatedTaskIds": []
  },
  {
    "id": "q-041",
    "index": 41,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Kötéspolaritás, Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 5,
    "question": "Sorolja fel a Van der Waals (diszperziós) kölcsönhatások fő típusait (pl. dipólus-dipólus, indukált dipólus - indukált dipólus). Milyen molekuláris jelenségek okozzák ezeket az elektrosztatikus vonzásokat?",
    "coreIdea": "Fő típusai: állandó dipólus–dipólus, dipólus–indukált dipólus és pillanatnyi–indukált dipólus (London-féle diszperziós erő); mind elektrosztatikus vonzáson alapul.",
    "explanation": "A Van der Waals (másodrendű) erők három elektrosztatikus mechanizmusból erednek: (1) **Dipólus–dipólus**: állandó dipólusmomentummal rendelkező poláris molekulák ellentétes parciális töltései (`δ+` és `δ−`) vonzzák egymást; (2) **Dipólus–indukált dipólus**: egy poláris molekula elektromos tere eltorzítja a szomszéd apoláris elektronfelhőjét; (3) **Diszperziós (London) kölcsönhatás**: a gyorsan mozgó elektronfelhő időbeli fluktuációja pillanatnyi aszimmetriát (pillanatnyi dipólust) hoz létre, amely a szomszédos molekulában szinkronizált indukált dipólust kelt — erőssége a felülettel és a polarizálhatósággal nő.",
    "example": "HCl···HCl (dipól-dipól) vs pentán/neopentán: a hosszú henger alakú n-pentán nagyobb felületen érintkezik (fp. 36 °C), mint a gömbszerű neopentán (fp. 9,5 °C)!",
    "examTip": "Írd le a 'pillanatnyi elektronfelhő-fluktuáció → indukált dipólus' mechanizmust!",
    "relatedTaskIds": []
  },
  {
    "id": "q-042",
    "index": 42,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Kötéspolaritás, Kölcsönhatások és Fizikai Tulajdonságok",
    "numInSubtopic": 6,
    "question": "Magyarázza el a víz poláris jellegét és azt, hogy miért tekinthető jó oldószernek ionos és poláris anyagok esetén. Mi az a hidrátburok?",
    "coreIdea": "A víz V-alakú (104,5°), erősen poláris és H-hídképző, ezért ionokat és poláris molekulákat hidrátburokkal körbevéve stabilizál és old.",
    "explanation": "A vízmolekulában a nagy EN-különbségű két O–H kötés a két nemkötő elektronpár miatt ~104,5°-os V-alakban áll, így nagy nettó dipólusmomentuma van (`μ = 1,86 D`, `ε ≈ 81`). Pozitív pólusa a H-eknél, negatív pólusa az O-nél van. Ionos kristály (NaCl) vagy poláris molekula vízbe kerülésekor a vízmolekulák ellentétes pólusukkal és H-hídjaikkal körbeveszik az oldott részecskét — ezt a rendezett oldószerburkot nevezzük **hidrátburoknak** (ion–dipólus vonzás), amely kompenzálja a rácsenergia felbontásához szükséges energiát.",
    "example": "Na⁺ ion körül a vízmolekulák az oxigén (δ−) végükkel fordulnak befelé; Cl⁻ körül a hidrogénekkel (δ+).",
    "examTip": "A hidrátburok kulcsszó mind itt, mind később az SN1 karbokation/távozó ion oldószeres stabilizálásánál!",
    "relatedTaskIds": []
  },
  {
    "id": "q-043",
    "index": 43,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Spektroszkópia és Kinetika Releváns Kérdései",
    "numInSubtopic": 1,
    "question": "Magyarázza el, mi a HOMO és a LUMO pályák szerepe az elektronátmenetekben. Hogyan kapcsolódik a konjugált kettős kötések kiterjedése (konjugáció) a batokróm eltolódáshoz?",
    "coreIdea": "UV-Vis fény elnyelésekor egy elektron a legmagasabb betöltött molekulapályáról (HOMO) a legalacsonyabb betöltetlenre (LUMO) ugrik; a konjugáció csökkenti ezt a rést (batokróm eltolódás).",
    "explanation": "A **HOMO** (Highest Occupied Molecular Orbital) a legnagyobb energiájú elektrontartalmú kötő/nemkötő pálya, a **LUMO** (Lowest Unoccupied Molecular Orbital) a legalacsonyabb üres lazítópálya. Az abszorbeált foton energiája pontosan `ΔE = E_LUMO − E_HOMO = h·c / λ`. Ahogy nő a konjugált kettős kötések száma, a delokalizált molekulapályák energiája összehúzódik: a HOMO emelkedik, a LUMO süllyed → **csökken a ΔE energiakülönbség** → nagyobb hullámhosszú (kisebb energiájú) fény elnyelésére kerül sor (**batokróm eltolódás**), hosszú poliéneknél akár a látható tartományba (>400 nm) is belépve.",
    "example": "Etén λmax = 171 nm → buta-1,3-dién 217 nm → 1,3,5-hexatrién 258 nm → β-karotin (11 konjugált C=C) ~450 nm (narancssárga!).",
    "examTip": "Mutasd meg az fordított arányosságot: kisebb ΔE = NAGYOBB λmax (batokróm)!",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-044",
    "index": 44,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Spektroszkópia és Kinetika Releváns Kérdései",
    "numInSubtopic": 2,
    "question": "Ismertesse az auxokróm csoport definícióját, és magyarázza el, hogyan befolyásolják ezek a csoportok a kromofór elnyelési helyét és intenzitását.",
    "coreIdea": "Az auxokróm csoport (−OH, −NH2, −OCH3) önmagában nem nyeli el a látható/közeli UV fényt, de a kromofórhoz kapcsolódva nemkötő párjával növeli a λmax-ot és az intenzitást.",
    "explanation": "Míg a **kromofór** a fényelnyelésért közvetlenül felelős telítetlen rendszer (`C=C`, `C=O`, `-N=N-`), az **auxokróm** egy telített kötésű, nemkötő elektronpárral rendelkező szubsztituens (`-OH`, `-OR`, `-NH2`, `-NR2`). A kromofór π-rendszerével való +M konjugáció révén kiterjeszti a delokalizációt és felemeli a HOMO szintet → így **batokróm eltolódást** (nagyobb hullámhossz) és **hiperkróm hatást** (erősebb elnyelés / nagyobb ε moláris extinkciós együttható) okoz.",
    "example": "Benzol λmax = 255 nm → fenol (`-OH` auxokróm) 270 nm → fenolátion (pH emelése!) 287 nm, erősebb elnyeléssel.",
    "examTip": "Említsd mind a helyváltozást (batokróm), mind az intenzitásnövekedést (hiperkróm)!",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-045",
    "index": 45,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Spektroszkópia és Kinetika Releváns Kérdései",
    "numInSubtopic": 3,
    "question": "Mutassa be az IR spektroszkópia alapelvét. Milyen molekuláris mozgásformák gerjesztődnek az infravörös sugárzás elnyelésekor? Magyarázza el, miért a transzmittanciát ábrázoljuk a hullámszám függvényében?",
    "coreIdea": "Az IR sugárzás dipólusmomentum-változással járó molekularezégéseket gerjeszt; a transzmittanciát a hullámszám (cm⁻¹) függvényében ábrázoljuk.",
    "explanation": "Az infravörös foton energiája nem elég elektronátmenethez, viszont rezonánsan gerjeszti a kémiai kötések **vegyérték- (nyújtási)** és **deformációs (hajlító) rezgéseit** — azzal a feltétellel, hogy a rezgés közben változnia kell a molekula dipólusmomentumának. A spektrum x-tengelyén a **hullámszámot (`ν̃ = 1/λ`, cm⁻¹)** adjuk meg (mivel `E = h·c·ν̃`, így közvetlenül arányos a rezgési energiával és a kötés erőállandójával!), y-tengelyen pedig a **transzmittanciát (%)** (az áteresztett fény hányadát, így az elnyelési sávok lefelé mutató völgyként jelennek meg).",
    "example": "O–H nyújtás ~3300 cm⁻¹ (széles), C=O nyújtás ~1710–1740 cm⁻¹ (erős, éles).",
    "examTip": "Írd le az `E = h·c·ν̃` egyenességi okot, amiért a cm⁻¹ kedvezőbb a hullámhossznál!",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-046",
    "index": 46,
    "moduleId": "nevezektan-konformacio",
    "subtopic": "Spektroszkópia és Kinetika Releváns Kérdései",
    "numInSubtopic": 4,
    "question": "Magyarázza el a kinetikai és a termodinamikai kontroll közötti különbséget. Mutassa be a butadién HCl-dal való addíciójának példáján, melyik reakcióút vezet a kinetikus, és melyik a termodinamikai termékhez.",
    "coreIdea": "Kinetikai kontrollnál az alacsonyabb Ea-jú út nyer (gyorsabb termék); termodinamikai kontrollnál a stabilabb termék (alacsonyabb ΔG°) dominál egyensúlyban.",
    "explanation": "**Kinetikai kontroll** esetén a reakció alacsony hőmérsékleten, irreverzibilisen zajlik, így az a termék keletkezik legnagyobb arányban, amelyiknek kisebb az aktiválási energiája (gyorsabban alakul ki). **Termodinamikai kontroll** esetén magasabb hőmérsékleten reverzibilis az átalakulás, beáll az egyensúly, és a legstabilabb (legalacsonyabb szabadentalpiájú) termék uralkodik. **Buta-1,3-dién + HCl** példája: közös allil-kation köztiterméken át **−80 °C-on** a gyorsabb **1,2-addíció** (3-klórbut-1-én, kinetikus termék) dominál, míg **+40 °C-on** a stabilabb, kétszeresen szubsztituált belső kettős kötésű **1,4-addíció** (1-klórbut-2-én, termodinamikus termék) győz.",
    "example": "Buta-1,3-dién + HCl: alacsony T → ~80% 1,2-termék; magas T → ~80% 1,4-termék.",
    "examTip": "Ez a kérdés a Reakciótípusok részben is visszatér (Q129–131) — mindig kösd az irreverzibilitás vs reverzibilitás fogalmához!",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-047",
    "index": 47,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Izoméria Osztályozása és Alapfogalmak",
    "numInSubtopic": 1,
    "question": "Definiálja az izoméria fogalmát. Hasonlítsa össze a konstitúciós izomereket (szerkezeti izomereket) és a sztereoizomereket. Miben tér el a két csoport az atomok kapcsolódási sorrendjében?",
    "coreIdea": "Azonos összegképletű eltérő vegyületek = izomerek; a konstitúciós izomerek atomsorrendje eltér, a sztereoizomereké megegyezik.",
    "explanation": "Az **izoméria** jelensége azt jelenti, hogy ugyanahhoz az összegképlethez több önálló, különböző kémiai entitás tartozik. A két alapkategória az atomok kapcsolódási sorrendjében (kötésgráfjában) válik el: a **konstitúciós izomerekben** az atomok más sorrendben vagy más típusú kötéssel kapcsolódnak egymáshoz (eltérő funkciós csoport, láncelágazás vagy helyzet), míg a **sztereoizomerekben** minden atom pontosan ugyanazzal a partnerrel áll kötésben, kizárólag a térbeli elrendeződés (konfiguráció/konformáció) különböző.",
    "example": "Bután vs 2-metilpropán (konstitúciós); (R)-2-brómbután vs (S)-2-brómbután (sztereoizomerek).",
    "examTip": "Az összegképlet és a kapcsolódási sorrend szavak kötelező elemei a precíz definíciónak.",
    "relatedTaskIds": [
      "zh-05",
      "zh-08"
    ]
  },
  {
    "id": "q-048",
    "index": 48,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Izoméria Osztályozása és Alapfogalmak",
    "numInSubtopic": 2,
    "question": "Magyarázza el, mi a különbség a konfigurációs izomerek és a konformációs izomerek között a molekulán belüli mozgás (rotáció) és az energiaviszonyok szempontjából. Miért nem tekinthetőek a konformerek igazi izomereknek?",
    "coreIdea": "Konfigurációs izomereknél a rotáció gátolt (kötésbontás kell, izolálhatók); konformációs izomereknél szabad σ-rotáció van, gyorsan átalakulnak.",
    "explanation": "A **konfigurációs izomerek** (enantiomerek, diasztereomerek, E/Z alkének) csak kovalens kötések felbontásával és újrakötésével alakíthatók egymásba — energiagátjuk nagy (pl. C=C rotációnál >250 kJ/mol), így stabilak és külön üvegben tárolhatók. A **konformációs izomerek** csupán egyszeres σ-kötések körüli elfordulással alakulnak át, energiagátjuk mindössze ~12–25 kJ/mol. Mivel szobahőmérsékleten a termikus mozgási energia bőségesen átlépi ezt a kis gátat, a konformerek dinamikus egyensúlyban folyamatosan átalakulnak, ezért külön vegyületként nem izolálhatók és nem minősülnek 'igazi' izomereknek.",
    "example": "Etán vagy bután rotációs állásai; ciklohexán szék ⇌ szék átfordulás (Ea ≈ 45 kJ/mol).",
    "examTip": "Említsd a szobahőmérsékleten elérhető termikus energia vs rotációs gát összevetését!",
    "relatedTaskIds": [
      "zh-05",
      "zh-08"
    ]
  },
  {
    "id": "q-049",
    "index": 49,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Izoméria Osztályozása és Alapfogalmak",
    "numInSubtopic": 3,
    "question": "Ismertesse a tautoméria jelenségét. Miben különböznek a tautomerek a legtöbb konstitúciós izomertől, és mutassa be a keto-enol tautoméria alapelvét.",
    "coreIdea": "A tautomerek gyors dinamikus egyensúlyban lévő konstitúciós izomerek; a keto-enolnál egy α-H vándorol a C-ről az O-re és áthelyeződik a C=O ↔ C=C kettős kötés.",
    "explanation": "Míg a legtöbb konstitúciós izomer szobahőmérsékleten elszigetelt, egymásba nem alakuló vegyület (pl. etanol és dimetil-éter), a **tautomerek** kis aktiválási energiával, dinamikus kémiai egyensúlyban gyorsan átalakulnak egymásba. A **keto–enol tautoméria** alapelve: egy karbonilcsoport szomszédos (α) szénatomjáról egy proton leválik és a karbonil-oxigénre vándorol, miközben a C=O π-kötése áthelyeződik a két szénatom közé C=C kötéssé (és vice versa).",
    "example": "H3C–C(=O)–CH3 (keto, 99,99%) ⇌ H3C–C(OH)=CH2 (enol, nyomokban); fenol esetén az enol (aromás!) a 100%-os forma.",
    "examTip": "Jó bónusz megjegyzés: bár általában a keto a stabilabb, aromás stabilizálás miatt (pl. fenol) az enol győzhet!",
    "relatedTaskIds": [
      "zh-05",
      "zh-08"
    ]
  },
  {
    "id": "q-050",
    "index": 50,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Izoméria Osztályozása és Alapfogalmak",
    "numInSubtopic": 4,
    "question": "Jellemezze a konformert (konformációs izomert). Definiálja a kötéselfordulási energia fogalmát és magyarázza el, mi a szerepe a szigma-kötések körüli elfordulásnak a konformációk kialakulásában.",
    "coreIdea": "A konformer az egyszeres kötések körüli forgatás során adódó lokális energiaminimum; a kötéselfordulási energia a rotációs gát leküzdéséhez szükséges energia.",
    "explanation": "Az egyszeres σ-kötések henger-szimmetriája lehetővé teszi, hogy az atomcsoportok a kötéstengely körül elforduljanak, végtelen sok konformációt hozva létre. A **konformer** az energiaprofil mélypontján (helyi minimumában) lévő, viszonylag alacsony energiájú állapot. A **kötéselfordulási (torziós) energia** az a potenciális energiagát, amely elválasztja a szomszédos konformereket a fedő állásoknál fellépő elektronpár- és sztérikus taszítás miatt.",
    "example": "Etán rotációs energiagátja ~12 kJ/mol; bután legnagyobb energiagátja (0°-os szin-periplanárisnál) ~21 kJ/mol.",
    "examTip": "Külön definiáld mind a 'konformert', mind a 'kötéselfordulási energiát'!",
    "relatedTaskIds": [
      "zh-05",
      "zh-08"
    ]
  },
  {
    "id": "q-051",
    "index": 51,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Izoméria Osztályozása és Alapfogalmak",
    "numInSubtopic": 5,
    "question": "Definiálja a cisz-transz izoméria fogalmát a kettős kötést tartalmazó vegyületek esetén.",
    "coreIdea": "A kettős kötés körüli gátolt elfordulás miatt két egyforma vagy prioritásos csoport azonos oldalra (cisz / Z) vagy ellentétes oldalra (transz / E) kerülhet.",
    "explanation": "A C=C kötés π-komponense a két pz pálya párhuzamos átfedéséből áll, ezért a tengely körüli forgás felbontaná a π-kötést (~260 kJ/mol). Ennek következtében a síkban rögzült négy szubsztituens kétféle térállást vehet fel, feltéve hogy MINDKÉT szénatomon két különböző csoport ül. A két azonos (vagy hasonló) csoport a kötés azonos oldalán **cisz**, átellenes oldalán **transz** izomert ad (négy eltérő szubsztituensnél a CIP-alapú Z/E rendszert használjuk).",
    "example": "cisz-but-2-én (op. −139 °C) vs transz-but-2-én (op. −106 °C); olajsav (cisz C=C megtöri a láncot → folyékony olaj).",
    "examTip": "Ne felejtsd ki a szükséges feltételt: ha valamelyik C=C szénen két azonos csoport van (pl. propén: `=CH2`), NINCS cisz–transz izoméria!",
    "relatedTaskIds": [
      "zh-05",
      "zh-08"
    ]
  },
  {
    "id": "q-052",
    "index": 52,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Kiralitás és Szimmetriaelemek",
    "numInSubtopic": 1,
    "question": "Definiálja a kiralitás fogalmát. Mi a kiralitás legfőbb szerkezeti feltétele (a tükrözési szimmetriatengely hiánya)?",
    "coreIdea": "A kiralitás azt jelenti, hogy egy molekula nem hozható fedésbe tükörképével; szerkezeti feltétele bármilyen rendű tükrözési szimmetriatengely (Sn) hiánya.",
    "explanation": "Királis ('kezes') minden olyan tárgy vagy molekula, amelynek tükörképe semmilyen forgatással vagy eltolással nem vihető fedésbe az eredetivel. A szimmetriaelmélet egzakt kritériuma: egy molekula akkor és csak akkor királis, ha **hiányzik belőle minden Sn forgató-tükröző szimmetriatengely** (különösen az `S1 = σ` szimmetriasík és az `S2 = Ci` szimmetriacentrum). Amint akár egyetlen Sn elem fennáll, a molekula azonos tükörképével → akirális.",
    "example": "Alanin királis (nincs Sn); glicin akirális (szimmetriasíkja átmegy a C–COOH síkján).",
    "examTip": "Mindig nevezd meg az `Sn` szimmetriatengelyt (nem csak a 'nincs szimmetriacentrum' vagy '4 különböző csoport'-ot, hiszen vannak centrális szén nélküli királis molekulák is!).",
    "relatedTaskIds": [
      "zh-06",
      "zh-07"
    ]
  },
  {
    "id": "q-053",
    "index": 53,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Kiralitás és Szimmetriaelemek",
    "numInSubtopic": 2,
    "question": "Definiálja a sztereogén centrumot az IUPAC terminológia szerint. Milyen feltételeknek kell megfelelnie egy sp3 szénatomnak, hogy királis centrumnak minősüljön?",
    "coreIdea": "Az IUPAC szerint sztereogén centrum az az atom, amelyen két ligandum felcserélésével új sztereoizomer jön létre; sp³ szénnél ez 4 eltérő csoportot jelent.",
    "explanation": "Az **IUPAC definíció** szerint egy molekula tetszőleges centruma sztereogén, ha a hozzá kapcsolódó **bármely két atom vagy csoport helyének felcserélése új sztereoizomert eredményez** (ez kiterjed a C=C kettős kötések szénatomjaira is!). Speciálisan egy **sp³ hibridállapotú szénatom** pontosan akkor minősül **királis centrumnak**, ha mind a **négy vegyértékén egymástól különböző ligandum** (atom vagy atomcsoport) helyezkedik el.",
    "example": "Bután-2-ol C2 szénatomja (`-OH`, `-CH2CH3`, `-CH3`, `-H` → királis centrum); but-2-én C2 és C3 szénjei sztereogének (cisz↔transz), de nem királis sp³ centrumok!",
    "examTip": "Finom különbség: minden királis centrum sztereogén centrum, de pl. a C=C szénje sztereogén centrum anélkül, hogy sp³ királis centrum lenne!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07"
    ]
  },
  {
    "id": "q-054",
    "index": 54,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Kiralitás és Szimmetriaelemek",
    "numInSubtopic": 3,
    "question": "Jellemezze a szimmetriasíkot (σ) és a szimmetriacentrumot (Ci). Magyarázza el, miért akirális a molekula, ha ezen szimmetriaelemek közül bármelyikkel rendelkezik.",
    "coreIdea": "A szimmetriasík (σ) tükörfelekre osztja a molekulát, a szimmetriacentrum (Ci) az origón át tükröz; mindkettő a Sn család része, így jelenlétük akirálissá tesz.",
    "explanation": "A **szimmetriasík (σ = S1)** olyan képzeletbeli sík a molekulán belül, amelyre tükrözve minden atom az őt alkotó tükörpárjába (vagy önmagába) megy át. A **szimmetriacentrum / inverziós centrum (Ci = S2)** egy olyan pont (atom vagy kötésközép), amelyből bármely atom felé húzott egyenest azonos távolsággal túloldalra meghosszabbítva azonos atomot találunk. Mivel mindkettő páros/páratlan tükrözési műveletet (`Sn`) tartalmaz, a molekula azonos saját tükörképével — ezért ha bármelyikkel rendelkezik, **lehetetlen a kiralitás**.",
    "example": "Mezo-borkősavban az átfedő állásban σ szimmetriasík, az anti állásban Ci inverziós centrum található → akirális.",
    "examTip": "Ha a molekulában van σ vagy Ci, már fölösleges tovább keresni — garantáltan akirális!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07"
    ]
  },
  {
    "id": "q-055",
    "index": 55,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Kiralitás és Szimmetriaelemek",
    "numInSubtopic": 4,
    "question": "Hasonlítsa össze a centrális kiralitást az axiális kiralitással. Hozzon fel példát Axiális kiralitásra.",
    "coreIdea": "Centrális kiralitásnál 1 központi atomhoz kötődik 4 különböző csoport; axiális kiralitásnál a molekula egy tengely körüli csavarodása miatt aszimmetrikus.",
    "explanation": "**Centrális kiralitás**: egy központi atom (jellemzően sp³ szén) körül tetraéderesen elhelyezkedő 4 eltérő csoport adja a kiralitást. **Axiális kiralitás**: nincs klasszikus 4 különböző csoportos királis centrum, hanem a molekula egy tengely (kiralitási tengely) mentén két merőleges vagy csavart síkban gátolt elrendeződést vesz fel, így tükörképe nem fedhető az eredetivel.",
    "example": "Axiális kiralitás példák: szubsztituált allének (pl. `CH3(H)C=C=C(H)CH3`, 1,3-dikloropropadién), orto-szubsztituált bifenil atropizomerek (BINAP), és helikális gyűrűk ([6]helicén, [12]infinitén).",
    "examTip": "A penta-2,3-dién vagy a szubsztituált bifenil a leggyakoribb, legkönnyebben lerajzolható vizsgapélda.",
    "relatedTaskIds": [
      "zh-06",
      "zh-07"
    ]
  },
  {
    "id": "q-056",
    "index": 56,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 1,
    "question": "Definiálja az enantiomereket és a diasztereomereket. Hasonlítsa össze e két sztereoizomer típus fizikai és kémiai tulajdonságait.",
    "coreIdea": "Enantiomerek = tükörképi párok (csak optikai forgatásban és királis közegben térnek el); diasztereomerek = nem tükörképek (minden fizikai tulajdonságuk eltér).",
    "explanation": "Az **enantiomerek** egymás nem fedhető tükörképei — ugyanaz az olvadás-/forráspontjuk, sűrűségük, oldhatóságuk akirális oldószerben és azonosak a standard spektrumaik, csak a polarizált fény síkját forgatják ellentétes irányba (`+α` vs `−α`) és királis partnerekkel (enzimek, királis kolonnákon) viselkednek másképp. A **diasztereomerek** nem tükörképei egymásnak (legalább egy sztereoelemük megegyezik, legalább egy ellentétes) → különböző alakjuk, dipólusuk, olvadáspontjuk, oldhatóságuk és reaktivitásuk van.",
    "example": "(2R,3R) és (2S,3S)-borkősav (enantiomerek) vs (2R,3S) mezo-borkősav (diasztereomer, eltérő op. és vízoldhatóság).",
    "examTip": "Ne írd le úgy, hogy 'az enantiomerek fizikai tulajdonságai eltérnek' — hangsúlyozd az AZONOSSÁGOT az optikai forgatás előjelén kívül!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-057",
    "index": 57,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 2,
    "question": "Magyarázza el a mezo-vegyületek létét. Miért akirális a mezo-vegyület, annak ellenére, hogy több királis centrummal rendelkezik?",
    "coreIdea": "A mezo-vegyület több királis centrumot tartalmaz, ám belső szimmetriája (σ vagy Ci) miatt a két fél kioltja egymást, így az egész molekula akirális.",
    "explanation": "Egy több sztereocentrumos molekula akkor **mezo-vegyület**, ha egyik fele szerkezetileg azonos a másik felével, de ellentétes abszolút konfigurációjú (pl. C2 = R, C3 = S és szubsztituenseik megegyeznek). Ennek következtében megjelenik egy belső szimmetriasík (σ) vagy szimmetriacentrum (Ci): a tükörképe egy 180°-os forgatással fedésbe hozható az eredetivel, és a két centrum optikai forgatása pontosan kompenzálja egymást → **optikailag inaktív és akirális**.",
    "example": "Mezo-borkősav (`(2R,3S)-2,3-dihidroxibutándisav`) és `cisz-1,2-diklórciklopentán`.",
    "examTip": "Fontos: a mezo-vegyületnek NINCS enantiomerje (önmaga a tükörképe!), de a többi (R,R / S,S) izomerrel diasztereomer.",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-058",
    "index": 58,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 3,
    "question": "Mutassa be a bután molekula konformációinak energetikai viszonyait. Melyik konformációs diasztereomer a legstabilisabb, és miért?",
    "coreIdea": "A bután két nyitott (anti 0 kJ/mol, ±gauche 3,8 kJ/mol) és két fedő (15 és 21 kJ/mol) állapotot vesz fel; a legstabilabb konformációs diasztereomer az anti.",
    "explanation": "A bután C2–C3 kötése menti rotáció energiagörbéjén: (1) **anti-periplanáris (180°)**: 0 kJ/mol — maximális távolság a két nagy metilcsoport között, nincs sztérikus és torziós feszülés; (2) **szin-klinális / gauche (60°, 300°)**: 3,8 kJ/mol — nyitott állás, enyhe metil–metil közelség; (3) **antiklinális (120°, 240°)**: ~15 kJ/mol fedő gát; (4) **szin-periplanáris (0°)**: ~21 kJ/mol maximális fedő gát. Mivel az anti és a gauche egymás **konformációs diasztereomerjei** (eltérő energiájú konformerek), közülük az **anti** a legstabilisabb.",
    "example": "Szobahőmérsékleten kb. 70% anti és 30% gauche (±) keverék van jelen.",
    "examTip": "Ügyelj a kérdés pontos szavaira: 'Melyik konformációs diasztereomer a legstabilisabb?' → Az anti-periplanáris!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-059",
    "index": 59,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 4,
    "question": "Rajzolja fel az adott vegyületek Newman-projekcióját!",
    "coreIdea": "Newman-projekcióban a kijelölt C–C kötés tengelye mentén nézve az elülső szén pont (3 ág), a hátsó szén kör, rajta a 3-3 szubsztituenssel.",
    "explanation": "Rajzolási lépések: (1) Jelöld ki a két középső szénatomot (pl. C2–C3). (2) Az elülső C atomot a kör közepéből induló Y-elágazással (120°-onként) rajzold meg, a hozzá csatlakozó 3 csoportot felírva. (3) A hátulsó C atomot egy nagy kör reprezentálja, a kör széléről induló 3 kötéssel: nyitott állásban 60°-ra eltolva az elülsőktől, fedő állásban szinte pontosan mögöttük. (4) Állítsd a legnagyobb csoportokat 180°-ra egymástól a legstabilabb (anti) nézethez.",
    "example": "2-metilbután C2–C3 mentén (08gy, 12–13. dia): elülső C2-n (CH3, CH3, H), hátsó C3-on (CH3, H, H) — két gauche metil pár a minimumban is.",
    "examTip": "Gyakorold az Izoméria/Nevezéktan modul konformációs laborjában a 0°–360° elforgatást!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-060",
    "index": 60,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 5,
    "question": "Melyek a konformációs enantiomerek, és melyek a konformációs diasztereomerek a bután forgási izomerjei között?",
    "coreIdea": "Konformációs enantiomerek: a +60° (+gauche) és 300° (−gauche) formák; konformációs diasztereomerek: az anti (180°) és a két gauche állás.",
    "explanation": "A bután három minimum-energiájú konformere közül a két **gauche (szin-klinális)** állás (+60° és −60°/300°) csavart, szimmetriaelem nélküli, és tükörre tükrözve egymásba alakul át, de nem hozható fedésbe → **konformációs enantiomerek**. Az **anti (180°)** forma tartalmaz szimmetriasíkot és inverziós centrumot, energiája 0 kJ/mol (eltér a gauche 3,8 kJ/mol energiájától), és nem tükörképe a gauche formáknak → így az anti és bármelyik gauche egymás **konformációs diasztereomerjei**.",
    "example": "Bután: `(60° gauche) ↔ (300° gauche)` = enantiomer pár; `(180° anti) ↔ (60° vagy 300° gauche)` = diasztereomer viszony.",
    "examTip": "Ne írj bele fedő (0°, 120°) állapotokat mint stabil izomereket — azok energiagátak!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-061",
    "index": 61,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 6,
    "question": "Ismertesse a D/L relatív konfiguráció fogalmát. Mely vegyülethez viszonyítva határozzák meg a szénhidrátok D/L konfigurációját?",
    "coreIdea": "A D/L rendszer relatív konfiguráció, amelyet a D-(+)-glicerinaldehidhez viszonyítva adunk meg a legtávolabbi királis szénatom alapján.",
    "explanation": "Még mielőtt az abszolút térszerkezetet meg tudták mérni, Emil Fischer a **glicerinaldehidet** (`HOCH2-CH(OH)-CHO`) választotta viszonyítási alapul: a (+) forgató izomert önkényesen D-nek nevezte (Fischerben a királis C-en az -OH jobbra áll), ami szerencsére a valós (R)-konfigurációnak bizonyult. **Szénhidrátokban** úgy döntjük el, hogy D vagy L a cukor, hogy megnézzük a standard Fischer-projekcióban (aldehid/keton felül) a **legtávolabbi (legnagyobb sorszámú) királis C-atomot** (glükóznál C5): ha az `-OH` jobbra van = **D**, ha balra = **L** (aminosavaknál az -NH2 balra = L).",
    "example": "D-glükóz C5-ös szénatomján az -OH jobbra néz (még ha C3-on balra is néz az -OH!).",
    "examTip": "Figyelj: a D/L rendszer NEM ugyanaz, mint a (+) és (−) optikai forgatás, és nem is egyezik meg minden esetben az R/S-sel (pl. L-cisztein = R!).",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-062",
    "index": 62,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 7,
    "question": "Mi a CIP rendszer (Cahn-Ingold-Prelog) célja? Mutassa be a rangsorolás alapjait, és mi a kapcsolat az R/S abszolút konfiguráció és az optikai forgatás iránya között?",
    "coreIdea": "A CIP (Cahn–Ingold–Prelog) rendszer egyértelmű R/S abszolút térállást ad a rendszám szerinti prioritásból; az R/S és a (+)/(−) forgatás között nincs fix kapcsolat.",
    "explanation": "**Célja**: kísérleti fényforgatástól függetlenül, pusztán a 3D atomelrendeződésből megadni az **abszolút konfigurációt (R/S)**. **Rangsorolás**: (1) a centrumhoz kötött 4 atomot rendszámuk (Z) szerint csökkenő sorba állítjuk (1..4); (2) azonosság esetén a következő kötési szféra atomjait vetjük össze, a többszörös kötéseket fantomatomokkal kettőzve/háromszorozva; (3) a 4-es csoportot hátulra nézetve az 1→2→3 óramutatóval egyező köre **R**, ellentétes köre **S**. **Kapcsolat a (+)/(−) iránnyal**: NINCS közvetlen kapcsolat! Az R/S szigorú geometriai konvenció, míg a (+)/(−) egy fizikai mérés eredménye — ugyanúgy léteznek (R)-(+)-, (R)-(−)-, (S)-(+)- és (S)-(−)-vegyületek is.",
    "example": "Példa: (S)-tejsav = (+)-tejsav vízben, míg sója (−) forgatású azonos (S) térszerkezet mellett!",
    "examTip": "Ezt a különbséget (R/S geometria ≠ (+)/(−) fizikai forgatás) mindenképpen mondd ki!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-063",
    "index": 63,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 8,
    "question": "Rajzolja fel egy vegyület (ribóz vagy glükóz) Haworth-projekcióját a Fisher ábra felhasználásával (meg fogom adni)!",
    "coreIdea": "Fischer → Haworth átalakítás: fektesd jobbra a láncot (jobb oldali -OH-k lefelé, bal oldaliak felfelé), hajlítsd gyűrűvé, forgasd a C6-ot felfelé, majd zárd be a C1–O–C5 gyűrűt.",
    "explanation": "Konkrét lépések D-glükózra (Molvil_09gy, 7. dia): (1) A függőleges Fischer-láncot képzeld el úgy, hogy a szénváz görbül előlre nézve, mintha jobbra döntenéd → minden Fischerben **jobbra** álló -OH **lefelé**, minden **balra** álló -OH (pl. glükóznál a C3-OH!) **felfelé** kerül a gyűrűsíkhoz képest. (2) A C4–C5 kötést elforgatva a C5-OH oxigénjét a gyűrűsíkba fordítod hátulra, így D-cukornál a terminális `-CH2OH` (C6) **felfelé** fog állni a Haworth-gyűrű felett! (3) A C5-OH nukleofil addícióval bezárja a gyűrűt a C1 karbonilra → új anomér C1 keletkezik: ha a C1-OH lefelé (transz a C6-hoz) áll = **α**, ha felfelé (cisz a C6-hoz) = **β**.",
    "example": "β-D-glükopiranóz Haworthban: C1-OH fel, C2-OH le, C3-OH fel, C4-OH le, C6-CH2OH fel.",
    "examTip": "Emlékszó a nagyZH rajzhoz: 'JOBBRA = LE, BALRA = FEL', és D-cukornál a C6-CH2OH FEL!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-064",
    "index": 64,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Enantiomerek, Diasztereomerek és Konfiguráció",
    "numInSubtopic": 9,
    "question": "Rajzolja fel a megadott vegyület (ribóz, glükóz) (Haworth-ot megadom) szék konformációját és jelölje az axiális és ekvatoriális szubsztituenseket!",
    "coreIdea": "Haworthból székbe: a 'FEL' álló csoportok a gyűrű felső kötéseire (fel-ax vagy fel-ekv) kerülnek; β-D-glükopiranózban MINDEN gyűrű-szubsztituens ekvatoriális!",
    "explanation": "Átrajzolási szabály: vegyél fel egy standard ciklohexán-szerű széket, ahol a jobb hátsó csúcsban áll a gyűrű-oxigén (`O`), az óramutató szerint előtte a C1 (lefelé mutató csúcs, vagy a szokásos rajzon: O jobb-hátsó-felső, C1 jobb alsó, C4 bal felső). A Haworthban **felfelé** néző kötések a szék azonos szénatomján a **felfelé** mutató (axiális vagy ekvatoriális) helyre kerülnek, a **lefelé** nézők a lefelé mutatóra. Csodálatos tulajdonsága a természet legfontosabb cukrának: a **β-D-glükopiranóz** egyik szék konformációjában a C1-OH, C2-OH, C3-OH, C4-OH és C5-CH2OH **EGYARÁNT EKVATORIÁLIS** helyzetben áll → ezért a legstabilabb hexóz!",
    "example": "α-D-glükózban csak a C1-OH kerül axiálisba (lefelé), minden más marad ekvatoriális; β-D-glükózban 5/5 ekvatoriális.",
    "examTip": "Mindig ellenőrizd a szomszédos szenek váltakozó 'fel–le' axiális irányát, mielőtt ekvatoriálist rajzolsz!",
    "relatedTaskIds": [
      "zh-06",
      "zh-07",
      "zh-08",
      "zh-09",
      "zh-10"
    ]
  },
  {
    "id": "q-065",
    "index": 65,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Spektroszkópiai és Reakciók Összefüggések",
    "numInSubtopic": 1,
    "question": "Definiálja az optikai aktivitást. Magyarázza el, hogyan mérjük a vegyület optikai forgatóképességét, és mi a kapcsolat a - és + jelölések között.",
    "coreIdea": "Az optikai aktivitás a királis vegyületek képessége a síkban polarizált fény rezgési síkjának elforgatására; a `+` (jobbra) és `−` (balra) mérési irányok enantiomerek közt megegyező nagyságúak.",
    "explanation": "Ha lineárisan polarizált fényt (egyetlen síkban rezgő hullámot) vezetünk egy optikailag tiszta királis minta oldatán keresztül **polariméterben**, a fény polarizációs síkja `α` szöggel elfordul (fajlagos forgatóképesség `[α] = α / (l·c)`). Ha a megfigyelő felé nézve az óramutató járásával megegyező irányba (jobbra) fordul = **(+)** (*dextrorotatory*); ha ellentétesen (balra) = **(−)** (*levorotatory*). Két tiszta enantiomer azonos koncentrációnál pontosan ugyanakkora abszolút szögű, de ellentétes előjelű (`+` vs `−`) elfordulást ad (pl. +15,2° vs −15,2°).",
    "example": "Racém elegyben (50% + és 50% −) a két ellentétes hatás teljesen kioltja egymást → nettó α = 0°.",
    "examTip": "Ismételd meg röviden, hogy a +/− jelölés KÍSÉRLETI fényforgatási irány, nem azonos az R/S-sel vagy D/L-lel!",
    "relatedTaskIds": [
      "zh-15"
    ]
  },
  {
    "id": "q-066",
    "index": 66,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Spektroszkópiai és Reakciók Összefüggések",
    "numInSubtopic": 2,
    "question": "Mi a racemizáció? Hogyan lehet egy sztereogén centrum konfigurációját inverzióval megváltoztatni?",
    "coreIdea": "Racemizáció = optikailag tiszta enantiomer 50:50 racém eleggyé alakulása (pl. SN1); konfiguráció-inverzió (térállás megfordulása) hátoldali SN2 támadással érhető el.",
    "explanation": "**Racemizáció**: az a folyamat, amely során egy optikailag aktív, tiszta enantiomerből a két enantiomer 1:1 arányú, optikailag inaktív elegye (racemát) jön létre — például **SN1** reakcióban, ahol a távozó csoport leszakadásakor kialakuló síkalkatú (`sp²`) akirális karbokationt a nukleofil mindkét oldalról 50–50% eséllyel támadja. **Inverzió** (Walden-inverzió): **SN2** mechanizmussal valósítható meg, mert a nukleofil kényszerűen 180°-kal a távozó csoporttal szemben (hátulról) támad, kifordítva a tetraéder másik három kötését, mint egy szélben kiforduló esernyő.",
    "example": "SN1: `(S)-3-bróm-3-metilhexán + H2O → 50:50 racemát`. SN2: `(R)-2-brómbután + NaCN → (S)-2-metilbutánnitril (100% inverzió)`.",
    "examTip": "Említsd mind az SN1 mechanizmus síkalkatú sp² intermedierjét, mind az SN2 180°-os hátoldali támadását!",
    "relatedTaskIds": [
      "zh-15"
    ]
  },
  {
    "id": "q-067",
    "index": 67,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Spektroszkópiai és Reakciók Összefüggések",
    "numInSubtopic": 3,
    "question": "Magyarázza el, mi a különbség a homotóp és az enantiotóp csoportok között. Mutasson be egy példát arra, mikor tekinthető egy molekula prokirálisnak az enantiotóp csoportok alapján.",
    "coreIdea": "Homotóp csoportok cseréje azonos molekulát ad; enantiotóp csoportok cseréje enantiomer párt ad — ilyenkor a szénatom prokirális.",
    "explanation": "**Homotóp** csoportok a molekulán belüli forgási szimmetriával (`Cn`) felcserélhetők: ha az egyiket egy tesztcsoportra (pl. deutériumra `D`) cseréljük, majd a másikat cseréljük, a két kapott termék teljesen azonos (homomer). **Enantiotóp** csoportoknál a molekula csak tükrözési síkkal (σ) cseréli fel őket: ha külön-külön kicseréljük egyiket vagy másikat egy új csoportra, két egymás tükörképét képező **enantiomer** jön létre! Az olyan `Caabc` központú akirális molekulát, ahol két azonos `a` csoport cseréjével királis molekula (enantiomerek) keletkeznek, **prokirálisnak** nevezzük.",
    "example": "Etanol (`CH3-CH2-OH`): a `CH2` két H-atomja enantiotóp (D-re cserélve (R)- vagy (S)-1-deuteroetanolt ad!) → az etanol C1-e prokirális. A `CH3` három H-ja viszont homotóp.",
    "examTip": "Az etanol két CH2 protonja + az enzim (alkohol-dehidrogenáz) sztereoszelektivitása tankönyvi csúcspélda!",
    "relatedTaskIds": [
      "zh-15"
    ]
  },
  {
    "id": "q-068",
    "index": 68,
    "moduleId": "izomeria-sztereokemia",
    "subtopic": "Spektroszkópiai és Reakciók Összefüggések",
    "numInSubtopic": 4,
    "question": "A szerves vegyületek vizsgálatára alkalmazott spektroszkópiai módszerek közül melyek alkalmasak az izomerek (különösen a szerkezeti izomerek) azonosítására, és miért?",
    "coreIdea": "A konstitúciós izomereket az IR, MS (fragmentáció) és főként a 1H/13C-NMR azonnal megkülönbözteti eltérő funkciós csoportjaik és szimmetriájuk miatt.",
    "explanation": "**Konstitúciós izomerek**: (1) **IR-spektroszkópia** elválasztja az eltérő funkciós csoportokat (pl. etanol széles O–H ~3300 cm⁻¹ vs dimetil-éter O–H hiánya, ill. eltérő ujjlenyomat-tartomány); (2) **¹H- és ¹³C-NMR** kimutatja a különböző számú és kémiai eltolódású/csatolású csoportokat (pl. metil-propionát vs etil-acetát eltérő `-OCH2-` vs `-OCH3` eltolódása!); (3) **MS** fragmentációs mintázata eltér (más stabilis fragmens-ionok). **Sztereoizomerek**: diasztereomerek (cisz/transz) megkülönböztethetők IR/NMR-rel (pl. `J_transz > J_cisz`), míg tiszta enantiomerek akirális spektrumai azonosak → polariméter vagy királis módszer kell.",
    "example": "Etil-acetát (`-OCH2-` 4,12 ppm q) vs metil-propionát (`-OCH3` 3,67 ppm s) azonnal megkülönböztethető 1H-NMR-rel!",
    "examTip": "Írd le a különbséget is: konstitúciós/diasztereomerek igen, de tiszta enantiomerek akirális NMR/IR-ben NEM válnak el!",
    "relatedTaskIds": [
      "zh-15"
    ]
  },
  {
    "id": "q-069",
    "index": 69,
    "moduleId": "gyurus-aromas",
    "subtopic": "Gyűrűs Vegyületek Osztályozása és Nevezéktan",
    "numInSubtopic": 1,
    "question": "Hasonlítsa össze a monociklusos és a policiklusos gyűrűs vegyületeket. Adjon példákat policiklusos vegyületekre.",
    "coreIdea": "Monociklusos = egyetlen zárt gyűrű; policiklusos = több összekapcsolt gyűrű (izolált, kondenzált, áthidalt vagy spiro).",
    "explanation": "A gyűrűs szerves vegyületek két fő osztálya: **Monociklusos** vegyületek egyetlen gyűrűt tartalmaznak (ciklohexán, benzol, piridin). **Policiklusos** vegyületek két vagy több gyűrűből állnak, melyek kapcsolódhatnak: (1) izolált kötéssel (**bifenil**), (2) egy közös atomon (**spiro[4.5]dekán**), (3) két szomszédos közös atomon — **orto-kondenzált** (**naftalin**, **antracén**, **fenantrén**), (4) több közös él mentén — **orto- és peri-kondenzált** (**fluorén**, **pirén**), vagy (5) több atomos híddal — **áthidalt gyűrűs** (**norbornán**, **kubán**, **adamantán**).",
    "example": "Monociklusos: ciklohexán, benzol; Policiklusos: naftalin (orto-kondenzált), fluorén (orto- és peri-), kubán (áthidalt).",
    "examTip": "Jó, ha mind a négy policiklusos altípust megnevezed legalább 1-1 példával!",
    "relatedTaskIds": []
  },
  {
    "id": "q-070",
    "index": 70,
    "moduleId": "gyurus-aromas",
    "subtopic": "Gyűrűs Vegyületek Osztályozása és Nevezéktan",
    "numInSubtopic": 2,
    "question": "Definiálja az annulének fogalmát. Hozzon fel példát egy annulénre, amely megfelel a CnHn általános képletnek.",
    "coreIdea": "Az annulének CnHn (páros n) vagy CnHn+1 képletű, maximális számú nem kumulált kettős kötést tartalmazó, szubsztituálatlan monociklusos szénhidrogének.",
    "explanation": "Definíció szerint minden **annulén** egygyűrűs (monociklusos), szubsztituálatlan szénhidrogén, amely a gyűrű mentén a lehető legtöbb **nem kumulált** (váltakozó egyes és kettős) kötést tartalmazza — így páros gyűrűtagszámnál `(CH=CH)k`, azaz `CnHn` képletűek. A gyűrűtagszámot szögletes zárójelben írják a nevük elé.",
    "example": "[4]Annulén (ciklobutadién, C4H4); [6]Annulén (**benzol**, C6H6); [8]Annulén (ciklooktatetraén, C8H8); [18]Annulén (C18H18).",
    "examTip": "Mindig szerepeljen a definícióban: 'szubsztituálatlan, monociklusos, maximális számú NEM KUMULÁLT kettős kötés'!",
    "relatedTaskIds": []
  },
  {
    "id": "q-071",
    "index": 71,
    "moduleId": "gyurus-aromas",
    "subtopic": "Gyűrűs Vegyületek Osztályozása és Nevezéktan",
    "numInSubtopic": 3,
    "question": "Definiálja a heterociklusos vegyületek fogalmát. Hogyan osztályozhatók ezek a vegyületek a források szerint (gyűrűtagszám, heteroatomok száma és minősége)?",
    "coreIdea": "A heterociklusok gyűrűváza szénatom mellett heteroatomokat (N, O, S) is tartalmaz; gyűrűtagszám, heteroatom-szám/minőség és telítettség alapján osztályozzuk őket.",
    "explanation": "**Heterociklusos vegyületek**: olyan zárt gyűrűs vegyületek, amelyek gyűrűrendszerét szénatomok mellett legalább egy ettől eltérő elem (**heteroatom**, jellemzően O, N, S) alkotja. Osztályozásuk (Hantzsch–Widman rendszer alapján): (1) **Gyűrűtagszám** szerint (tipikusan 3-tól 10-tagúig, pl. 5-tagú `-ol`, 6-tagú `-in`), (2) a **heteroatomok minősége** szerint (`oxa-` = oxigén, `aza-` = nitrogén, `tia-` = kén) és **száma** szerint (`di-`, `tri-` stb.), (3) **telítettség** alapján (telített gyűrűk, pl. tetrahidrofurán, vs telítetlen/aromás gyűrűk, pl. furán, piridin, pirrol).",
    "example": "Piridin (6-tagú, 1 N, telítetlen), pirrol (5-tagú, 1 N, aromás), furán (5-tagú, 1 O, aromás), dioxán (6-tagú, 2 O, telített).",
    "examTip": "Nevezd meg külön a Hantzsch–Widman három tengelyét: gyűrűtagszám + heteroatom minősége/száma + telítettség!",
    "relatedTaskIds": []
  },
  {
    "id": "q-072",
    "index": 72,
    "moduleId": "gyurus-aromas",
    "subtopic": "Gyűrűs Vegyületek Osztályozása és Nevezéktan",
    "numInSubtopic": 4,
    "question": "Ismertesse a heteroannulének definícióját. Melyik ismert heteroannulén származtatható annulén (benzol) egy CH csoportjának nitrogénnel való helyettesítésével, és miért tekinthető az izoelektronosnak az annulénnel?",
    "coreIdea": "Heteroannulén = annulénből CH → heteroatom (vagy CH=CH → X) cserével kapott maximálisan telítetlen heterociklus; pl. benzolból piridin (azonos 6π elektron → izoelektronos!).",
    "explanation": "A **heteroannulének** az annulénekből származtatható, maximális számú nem kumulált kettős kötést tartalmazó gyűrűk: vagy úgy, hogy egy `CH` csoportot háromvegyértékű heteroatommal (pl. `N`, `P`) helyettesítünk (ekkor a gyűrűméret marad), vagy egy `HC=CH` párt kétvegyértékű heteroatommal (pl. `O`, `S`, `NH`) pótolunk (1-gyel kisebb gyűrű). A **benzol** ([6]annulén) egyik `CH` egységének nitrogénnel való cseréjével kapjuk a **piridint** (`C5H5N`). Mivel a nitrogén az aromás gyűrűbe pontosan 1 pz elektront ad (pont annyit, mint a lecserélt CH szénatomja!), mindkét gyűrűben **6 delokalizált π-elektron** van, ezért a piridin és a benzol **izoelektronosak**!",
    "example": "Benzol (6π) → Piridin (6π, azonos gyűrűméret) vagy Benzol → Pirrol / Furán / Tiofén (6π, 5-tagú gyűrű).",
    "examTip": "Írd le szó szerint, miért izoelektronos a piridin: azonos számú (6) π-elektron van a gyűrűpályán, a N nemkötő párja az sp² pályán kívül ül!",
    "relatedTaskIds": []
  },
  {
    "id": "q-073",
    "index": 73,
    "moduleId": "gyurus-aromas",
    "subtopic": "Aromaticitás és Antiaromaticitás",
    "numInSubtopic": 1,
    "question": "Ismertesse a benzol hipotetikus ciklohexatrién szerkezetét. Definiálja a rezonanciaenergia fogalmát a benzol stabilitásának szempontjából, és hogyan határozzák meg azt a mért és a számított atomizációs hő különbségeként.",
    "coreIdea": "A benzol rezonanciaenergiája (~36 kcal/mol) a valódi molekula mért és a lokalizált ciklohexatriénre számított atomizációs (vagy hidrogénezési) hőjének különbsége.",
    "explanation": "A hipotetikus **ciklohexatrién** váltakozó egyes (1,48 Å) és kettős (1,32 Å) kötésekkel bírna. A valódi benzolban azonban minden C–C kötés egyforma (1,40 Å), és rendkívül stabilis. Ezt az extra stabilizálódást fejezi ki a **rezonanciaenergia**: mennyivel alacsonyabb a valódi molekula energiája a legalacsonyabb energiájú lokalizált határszerkezeténél. Meghatározása: a mért **atomizációs hő** (amennyi energia a benzol atomokra bontásához kell: **1323 kcal/mol**) és a lokalizált ciklohexatrién kötéshőiből **számított** érték (**1289 kcal/mol**) különbsége: `1323 − 1289 ≈ 34–36 kcal/mol` (hidrogénezéshőből is ~36 kcal/mol jön ki!).",
    "example": "Hipotetikus ciklohexatrién hidrogénezéshője: 3 × (−28,6) = −85,8 kcal/mol lenne; a valódi benzolé csak −49,8 kcal/mol → különbség = 36 kcal/mol!",
    "examTip": "A MolVil_18 13. diája pontosan az atomizációs hő különbségét (`1323 − 1289 ≈ 34–36 kcal/mol`) hozza!",
    "relatedTaskIds": []
  },
  {
    "id": "q-074",
    "index": 74,
    "moduleId": "gyurus-aromas",
    "subtopic": "Aromaticitás és Antiaromaticitás",
    "numInSubtopic": 2,
    "question": "Sorolja fel és magyarázza el a Hückel-szabály három feltételét, amelyek az aromás rendszer kialakulásához szükségesek.",
    "coreIdea": "Hückel 3 feltétele: (1) gyűrűs, folyamatosan konjugált pz pályarendszer, (2) koplanáris (vagy közel koplanáris) váz, (3) 4n + 2 π-elektron.",
    "explanation": "Ahhoz, hogy egy molekula vagy ion aromás legyen (különleges stabilitás, szubsztitúciós reakciókészség, diatróp gyűrűáram), egyszerre kell teljesülnie mindhárom kritériumnak: (1) **Folyamatosan konjugált gyűrűs rendszer** — a gyűrű minden egyes atomjának rendelkeznie kell a síkra merőleges `p_z` (sp²/sp) atompályával (egyetlen sp³ CH2 megszakítja a kört!); (2) **Koplanáris (vagy közel koplanáris) atomváz** — a pz pályák párhuzamos átfedése érdekében a gyűrű síkban marad; (3) **4n + 2 delokalizált π-elektron** (`n = 0, 1, 2...`, azaz `2, 6, 10, 14...` elektron), amely a Frost-körben pontosan betölti az összes kötő molekulapályát.",
    "example": "Benzol (6π, n=1), ciklopentadienid-anion (6π, n=1), tropilium-kation (6π, n=1), naftalin (10π, n=2).",
    "examTip": "Mind a HÁROM feltételt sorold fel — a koplanarítás vagy a folyamatos pz konjugáció lehagyása pontlevonást ér!",
    "relatedTaskIds": []
  },
  {
    "id": "q-075",
    "index": 75,
    "moduleId": "gyurus-aromas",
    "subtopic": "Aromaticitás és Antiaromaticitás",
    "numInSubtopic": 3,
    "question": "Hasonlítsa össze a benzol (aromás) és a ciklobutadién (anti-aromás) stabilitását a Hückel-szabály és a delokalizációban résztvevő π-elektronok száma alapján.",
    "coreIdea": "A benzol 6π elektronnal (4n+2, zárt héjú Frost-kötőpályák) rendkívül stabil aromás; a ciklobutadién 4π-vel (4n, betöltetlen párosított nemkötő pályák) instabil antiaromás.",
    "explanation": "Mind a benzol, mind a síkalkatú 1,3-ciklobutadién gyűrűs, síkban fekvő, folyamatosan konjugált sp² szénhidrogén, mégis viselkedésük ellentétes a π-elektronszám miatt: a **benzol 6 π-elektronja** teljesíti a `4n+2` (n=1) szabályt → a Frost-körben az összes kötő MO (`π1, π2, π3`) telített, párosított elektronokkal → hatalmas rezonancia-stabilizáció. A **ciklobutadién 4 π-elektronja** a `4n` (n=1) kategóriába esik → a Frost-körben 2 elektron az egyetlen kötő pályán ül, a másik 2 elektron pedig két degenerált nemkötő pályára kerül (Hund-szabály szerint diradikális lenne, ezért Jahn–Teller-torzulással téglalappá deformálódik, `1,33` és `1,56 Å`) → extrém instabil **antiaromás**.",
    "example": "Ciklobutadién azonnal dimerizálódik szobahőmérsékleten; a benzol még forró savakkal/Br2-vel sem addícionálódik.",
    "examTip": "Használd a Frost-körös magyarázatot (zárt kötőpályák vs félig töltött nemkötő pályák)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-076",
    "index": 76,
    "moduleId": "gyurus-aromas",
    "subtopic": "Aromaticitás és Antiaromaticitás",
    "numInSubtopic": 4,
    "question": "Definiálja az antiaromás vegyületeket. Sorolja fel a kialakulásuk szerkezeti feltételeit.",
    "coreIdea": "Az antiaromás vegyület sokkal instabilabb a megfelelő nyílt láncú konjugált poliéntől; feltételei: gyűrűs folyamatos konjugáció, planáris váz és 4n π-elektron.",
    "explanation": "**Antiaromás** az a gyűrűs molekula vagy ion, amely elektronszerkezete miatt **energetikailag kedvezőtlenebb (kevésbé stabil)**, mint a neki megfelelő nyílt láncú konjugált analóg (pl. 1,3-ciklobutadién instabilabb az 1,3-butadiénnél). Szerkezeti feltételei: (1) folyamatosan konjugált gyűrűs pz pályarendszer (nincs sp³ megszakítás), (2) koplanáris atomváz (kényszerűen síkban tartva, mint a 4-tagú gyűrűben), (3) **4n** (`4, 8, 12...`) delokalizált π-elektron, ami paramágneses gyűrűáramot és magas energiájú nemkötő elektronokat okoz.",
    "example": "1,3-ciklobutadién (4π), ciklopentadienil-kation (4π), ciklopropenid-anion (4π).",
    "examTip": "Figyelem: ha egy 4n elektronos gyűrű ki tud hajolni a síkból (pl. COT), akkor NEM antiaromás, hanem **nemaromás** lesz!",
    "relatedTaskIds": []
  },
  {
    "id": "q-077",
    "index": 77,
    "moduleId": "gyurus-aromas",
    "subtopic": "Aromaticitás és Antiaromaticitás",
    "numInSubtopic": 5,
    "question": "Mutassa be a ciklopentadienid-anion és a cikloheptatrienilium-kation aromás jellegét a Hückel-szabály alkalmazásával. Mi teszi a ciklopentadiént viszonylag erős savvá az anionjához képest?",
    "coreIdea": "A ciklopentadienid-anion (5 gyűrűtag, 6π) és a tropilium-kation (7 gyűrűtag, 6π) egyaránt zárt 6π aromás rendszer; ezért a ciklopentadién meglepően erős sav (pKa ≈ 16).",
    "explanation": "Mindkét ion folyamatosan konjugált és planáris, továbbá **6 π-elektronnal (`4n+2`, n=1)** bír: (1) a **ciklopentadienid-anionban (`C5H5⁻`)** a 4 szén két kettős kötése ad 4π elektront, a negatív töltésű karbanion sp² pz nemkötő párja pedig még 2-t → összesen 6π! (2) a **cikloheptatrienilium-kationban (`C7H7⁺`, tropilium)** a 3 kettős kötés ad 6π elektront, a pozitív töltésű szén üres pz pályája pedig lezárja a gyűrűs konjugációt! A ciklopentadién azért olyan erős szénhidrogén-sav (**pKa ≈ 16**, majdnem mint az alkoholok!), mert egy proton leadása egy közönséges sp³ CH2-ből ezt a rendkívül stabil, **aromás 6π ciklopentadienid-aniont** hozza létre.",
    "example": "Ciklopentadién + OH⁻ / EtO⁻ ⇌ ciklopentadienid-anion + H2O (teljesen deprotonálható!).",
    "examTip": "Írd ki a pontos pKa ≈ 16 értéket és az sp³ CH2 → sp² aromás szextett átalakulást!",
    "relatedTaskIds": []
  },
  {
    "id": "q-078",
    "index": 78,
    "moduleId": "gyurus-aromas",
    "subtopic": "Aromaticitás és Antiaromaticitás",
    "numInSubtopic": 6,
    "question": "Magyarázza el a konjugáció és a színes vegyületek közötti összefüggést. Hogyan csökkenti a konjugált kettős kötések számának növekedése a HOMO-LUMO energiakülönbséget, és mi a következménye ennek az UV/Vis spektrumban?",
    "coreIdea": "A konjugáció növekedésével a HOMO és LUMO pályák energiája egymáshoz közeledik (ΔE csökken), így az abszorpciós maximum (λmax) az UV-ból a látható fénybe tolódik.",
    "explanation": "Konjugált kettős kötések láncolásakor minden újabb sp² szénpárral új kötő és lazító π molekulapályák jönnek létre, egyre sűrűbb energialépcsővel. Ennek hatására a **HOMO (legmagasabb betöltött) pálya energiája nő**, a **LUMO (legalacsonyabb üres) pálya energiája csökken**, tehát a két szint közötti **ΔE energiakülönbség egyre kisebb lesz**. Mivel `λ = h·c / ΔE`, az **UV-Vis spektrumban a λmax egyre nagyobb hullámhossz felé tolódik (batokróm eltolódás)** — kb. 7–8 konjugált kettős kötés felett az elnyelés eléri a 400–700 nm-es látható tartományt, és a molekula színessé válik!",
    "example": "Etén 171 nm (színtelen) → 1,3,5-hexatrién 258 nm (színtelen) → β-karotin (11 konjugált kettős kötés) ~450 nm (narancs).",
    "examTip": "A 15-39-es gyakorlatnál láttuk: bármilyen sp³ szénatom kettévágja a konjugált rendszert, így nem nő a λmax!",
    "relatedTaskIds": []
  },
  {
    "id": "q-079",
    "index": 79,
    "moduleId": "gyurus-aromas",
    "subtopic": "Aromaticitás és Antiaromaticitás",
    "numInSubtopic": 7,
    "question": "Hasonlítsa össze a ciklooktatetraén (C8H8) viselkedését planáris és nem-planáris (kád) formában. Magyarázza el, miért nem aromás a ciklooktatetraén, és hogyan stabilizálható aromás rendszerként (pl. anionként).",
    "coreIdea": "A ciklooktatetraén (8π) planáris formában antiaromás lenne, ezért kád alakba hajolva nemaromás marad; 2 elektron felvételével (10π dianionná) válik aromássá.",
    "explanation": "A **ciklooktatetraén (C8H8, [8]annulén)** 8 π-elektronnal rendelkezik (`4n`, n=2). Ha síkban (planárisan) maradna, a Frost-körben két elektron két degenerált nemkötő pályára kényszerülne → **antiaromás**, rendkívül instabil állapot lépne fel. Hogy ezt elkerülje, a rugalmas 8-tagú gyűrű meghajlik **kád konformációba**: a szomszédos pz pályák elfordulnak egymástól, megszűnik a gyűrűs folyamatos konjugáció, és a kötések lokalizáltak maradnak (`1,33 Å` vs `1,46 Å`) → tehát a COT közönséges **nemaromás** polién! Ha azonban 2 nátriumatommal redukáljuk (`C8H8 + 2 Na → C8H8²⁻ + 2 Na⁺`), 10 π-elektron keletkezik (`4n+2`, n=2), ami kényszeríti a molekulát, hogy **planáris, aromás** gyűrűvé lapuljon!",
    "example": "Semleges COT (kád, reakcióképes polién) + 2 K/Na → kiterjesztett planáris 10π aromás dianion.",
    "examTip": "Külön emeld ki a kád alak miatti lokalizált kötéseket (`1,33` és `1,46 Å`) és a 8π → 10π átalakulást!",
    "relatedTaskIds": []
  },
  {
    "id": "q-080",
    "index": 80,
    "moduleId": "gyurus-aromas",
    "subtopic": "Speciális Gyűrűs Rendszerek és Kölcsönhatások",
    "numInSubtopic": 1,
    "question": "Hasonlítsa össze a piridin és a pirrol aromás jellegét és bázicitását a heteroatom (N) szerepe alapján. Melyik vegyületben vesz részt a nitrogén nemkötő elektronpárja az aromás π-elektronrendszerben, és ez hogyan befolyásolja a bázicitást?",
    "coreIdea": "Mindkettő aromás (6π): a piridin N nemkötő párja az aromás rendszeren KÍVÜL (sp² pályán) ül → bázisos; a pirrol N párja BENNE van a π-szextettben → alig bázisos.",
    "explanation": "Mind a **piridin** (6-tagú, `C5H5N`), mind a **pirrol** (5-tagú, `C4H5N`) teljesíti a Hückel `6π` szabályt, de nitrogénatomjuk hibridállapota eltérően szerepel: (1) A **piridinben** az 5 C és az 1 N egyaránt 1–1 pz elektront ad a gyűrűbe (6π), míg a N **nemkötő elektronpárja a gyűrű síkjában, kifelé mutató sp² pályán** helyezkedik el → szabadon fogadhat protont anélkül, hogy megbontaná a 6π aromás szextettet → **erősebben bázisos** (pKaH ≈ 5,2). (2) A **pirrolban** csak 4 sp² C-atom van (4π), ezért a nitrogén **beleadja a nemkötő elektronpárját** a delokalizált π-rendszerbe a 6π eléréséhez! Ha ez a N felvenne egy protont, az aromás jelleg megszűnne → így a pirrol **rendkívül gyenge bázis** (pKaH ≈ −3,8).",
    "example": "Piridin + HCl → piridínium-klorid (továbbra is aromás!); pirrol erős savban sem egyszerűen a N-en protonálódik, hanem polimerizál.",
    "examTip": "Ez az egyik leggyakoribb szóbeli/írásbeli kérdés — a két N elektronpár helye dönti el!",
    "relatedTaskIds": []
  },
  {
    "id": "q-081",
    "index": 81,
    "moduleId": "biomolekulak",
    "subtopic": "Aminosavak Szerkezete és Osztályozása",
    "numInSubtopic": 1,
    "question": "Definiálja az α-aminosavak szerkezeti jellemzőit. Magyarázza el, miért kapta a karboxilcsoporthoz képest a nitrogénatomot tartalmazó szénatom a \"2. szénatom\" megjelölés helyett az α-szénatom jelölést a biokémiában.",
    "coreIdea": "Az α-aminosavakban az –NH2 és a –COOH ugyanahhoz a szénatomhoz (C2) kötődik; a görög α betű a karbonilcsoport melletti szomszédos szénatom régi biokémiai jelölése.",
    "explanation": "A természetes fehérjealkotó α-aminosavak közös gerincében egy központi szénatomhoz egy karboxilcsoport (`-COOH`), egy aminocsoport (`-NH2`), egy hidrogén és egy változatos oldallánc (`-R`) kapcsolódik (glicin kivételével mind királis, L-konfigurációjú). A IUPAC számozás szerint a karboxil szénatomja az **1-es**, tehát az aminocsoportot tartó szén a **2. szénatom**. A biokémiában azonban a főcsoportot (`-COOH`) nem számozzák görög betűvel, hanem a mellé közvetlenül következő szénatomot nevezik **α-szénnek**, a következőt β-nak, γ-nak stb.",
    "example": "Alanin: IUPAC neve `2-aminopropánsav`, biokémiailag **α-aminopropionsav** (`α-aminosav`).",
    "examTip": "Pontosan mutasd meg: C1 = karboxil, C2 = α-szén (-NH2 helye).",
    "relatedTaskIds": [
      "zh-13"
    ]
  },
  {
    "id": "q-082",
    "index": 82,
    "moduleId": "biomolekulak",
    "subtopic": "Aminosavak Szerkezete és Osztályozása",
    "numInSubtopic": 2,
    "question": "Csoportosítsa a természetes aminosavakat az oldalláncuk (R) kémiai jellege alapján. Soroljon fel legalább két-két példát savas, semleges és bázisos aminosavakra.",
    "coreIdea": "Oldalláncuk kémiai jellege alapján az α-aminosavak lehetnek apoláris/poláris semlegesek, savasak (extra −COOH) vagy bázisosak (extra −NH2/guanidino/imidazol).",
    "explanation": "A 20 fehérjealkotó aminosav az **R oldallánc** tulajdonságai szerint csoportosítható: (1) **Semleges (apoláris/poláris)**: oldalláncuk nem ionizálódik pH 7 körül — apoláris pl. glicin, **alanin**, **valin**, leucin, fenilalanin; poláris nem töltött pl. **szerin** (`-CH2OH`), treonin, **cisztein** (`-CH2SH`), aszparagin, glutamin. (2) **Savas**: oldalláncukban második karboxilcsoport található → **aszparaginsav (Asp)**, **glutaminsav (Glu)**. (3) **Bázisos**: oldalláncukban protonálható nitrogéntartalmú csoport van → **lizin (Lys)**, **arginin (Arg)** (guanidinocsoport), **hisztidin (His)** (imidazolgyűrű).",
    "example": "Savas: aszparaginsav, glutaminsav. Semleges: alanin, szerin, cisztein. Bázisos: lizin, arginin, hisztidin.",
    "examTip": "A ciszteint (tiol), prolint (gyűrűs amin) és hisztidint (imidazol) különösen érdemes említeni!",
    "relatedTaskIds": [
      "zh-13"
    ]
  },
  {
    "id": "q-083",
    "index": 83,
    "moduleId": "biomolekulak",
    "subtopic": "Aminosavak Szerkezete és Osztályozása",
    "numInSubtopic": 3,
    "question": "Magyarázza el, miért neutrálisak azok az aminosavak, amelyeknek oldallánca nem tartalmaz további savas vagy bázikus csoportot, és miért királis a legtöbb természetes aminosav (a glicin kivételével).",
    "coreIdea": "Extra savas/bázisos oldallánc nélkül a –COOH és –NH2 belső protoncserével nettó 0 töltésű ikeriont ad; 4 eltérő csoport miatt királisak, kivéve a glicint (2 db H!).",
    "explanation": "Azért **neutrálisak** pH ≈ 7 körül a semleges oldalláncú aminosavak (pl. alanin), mert savas `-COOH` csoportjuk átad egy protont bázisos `-NH2` csoportjuknak, így egy +1 és egy −1 töltés egyszerre jelenik meg a molekulán (**ikerion**, nettó töltés = 0). Továbbá az α-szénatomhoz 4 különböző csoport (`-COOH`, `-NH2`, `-H`, `-R`) kapcsolódik → ezért királisak, **kivéve a glicint**, ahol `R = -H`, így két azonos hidrogénatom van az α-szénen és megjelenik egy szimmetriasík (akirális!).",
    "example": "Alanin: α-szénen `-NH3⁺`, `-COO⁻`, `-H`, `-CH3` (nettó 0 töltés, királis). Glicin: két `-H` (akirális).",
    "examTip": "Két kérdést tesz fel egyben: (1) miért neutrálisak (ikerion nettó 0!), (2) miért királisak a glicin kivételével!",
    "relatedTaskIds": [
      "zh-13"
    ]
  },
  {
    "id": "q-084",
    "index": 84,
    "moduleId": "biomolekulak",
    "subtopic": "Aminosavak Szerkezete és Osztályozása",
    "numInSubtopic": 4,
    "question": "A cisztein (Cys) tiolcsoportot tartalmaz. Milyen szerepet játszik ez a csoport a fehérjék harmadlagos szerkezetének kialakításában? Írja le a diszulfidhíd (S-S kötés) kialakulását szulfhidril (S-H) csoportokból kiindulva.",
    "coreIdea": "Két cisztein tiolcsoportja (−SH) oxidációval kovalens diszulfidhidat (−S−S−) alkot, amely összekapcsolja és stabilizálja a fehérjelánc 3D tercier szerkezetét.",
    "explanation": "A cisztein oldalláncában (`-CH2-SH`) található **szulfhidril (tiol) csoport** enyhe oxidáló hatásra hajlamos elveszíteni hidrogénjeit, miközben két távoli ciszteinmaradék kénatomja között **kovalens diszulfidhíd (`–S–S–`)** jön létre (`2 R–SH + [O] → R–S–S–R + H2O`). Mivel a fehérje **harmadlagos (tercier) szerkezetét** elsősorban gyengébb másodrendű erők tartják össze, ezek a kovalens `S–S` hidak molekuláris 'kapocsként' erősen rögzítik a feltekeredett térszerkezetet (és az extracelluláris fehérjékben, pl. inzulinban, láncok közt is előfordulnak).",
    "example": "2 Cisztein (`R-CH2-SH`) → Cisztin (`R-CH2-S–S-CH2-R`) + 2 H⁺ + 2 e⁻.",
    "examTip": "Ne írd azt, hogy a diszulfidhíd másodrendű kötés — az KOVALENS kötés!",
    "relatedTaskIds": [
      "zh-13"
    ]
  },
  {
    "id": "q-085",
    "index": 85,
    "moduleId": "biomolekulak",
    "subtopic": "Aminosavak Sav-Bázis Tulajdonságai",
    "numInSubtopic": 1,
    "question": "Definiálja az ikerionos formát az α-aminosavak vizes oldatban mutatott viselkedése szempontjából. Milyen pH-tartományban található meg az aminosav molekula főként ebben a formában?",
    "coreIdea": "Vizes oldatban az α-aminosavak belső sóként (H3N⁺–CH(R)–COO⁻ ikerionként) fordulnak elő; semleges aminosavaknál ez pH ≈ 4 és 8 (pI körül) között dominál.",
    "explanation": "Az **ikerionos (zwitterionos) forma** olyan belső só, amelyben az aminocsoport protonált (`-NH3⁺`), a karboxilcsoport pedig deprotonált (`-COO⁻`), így a molekula két ellentétes töltést hordoz, de össztöltése nulla. A semleges α-aminosavak pKa1 ≈ 2,3 (`-COOH`) és pKa2 ≈ 9,7 (`-NH3⁺`) értékei közötti tág pH-tartományban (kb. **pH 4–8 között**, főként az **izoelektromos pont pI ≈ 5,5–6,5** körül) túlnyomórészt ebben az ikerionos formában vannak jelen.",
    "example": "Alanin (pKa1 = 2,34; pKa2 = 9,69): pH = 6,0-on >99% `H3N⁺-CH(CH3)-COO⁻`.",
    "examTip": "Írd ki az ikerion pontos szerkezeti képletét: `H3N⁺–CH(R)–COO⁻`!",
    "relatedTaskIds": [
      "zh-13"
    ]
  },
  {
    "id": "q-086",
    "index": 86,
    "moduleId": "biomolekulak",
    "subtopic": "Aminosavak Sav-Bázis Tulajdonságai",
    "numInSubtopic": 2,
    "question": "Hogyan befolyásolja az aminosav oldalláncának természete (savas, bázikus, semleges) az izoelektromos pont (pI) értékét? Hasonlítsa össze a savas (pl. aszparaginsav) és a bázikus (pl. lizin) aminosavak pI értékét.",
    "coreIdea": "Az izoelektromos pont (pI) az a pH, ahol az aminosav nettó töltése 0; savas oldalláncnál alacsony (pI ≈ 2,8), bázisosnál magas (pI ≈ 9,7–10,8).",
    "explanation": "Az **izoelektromos pont (pI)** az a pH-érték, amelyen az aminosav átlagos nettó elektromos töltése pontosan nulla (nem vándorol elektromos térben). (1) **Semleges aminosav**: `pI = (pKa1 + pKa2)/2 ≈ 6`. (2) **Savas aminosav** (pl. aszparaginsav, extra `-COOH`, pKaR ≈ 3,65): csak savas pH-n szorítható vissza a második karboxil disszociációja, így a semleges ikerion a két savas pKa átlagánál áll be: `pI = (1,88 + 3,65)/2 ≈ 2,77`. (3) **Bázisos aminosav** (pl. lizin, extra `-NH2`, pKaR ≈ 10,53): lúgos pH kell, hogy csak egy pozitív töltés maradjon a COO⁻ mellett → `pI = (8,95 + 10,53)/2 ≈ 9,74`.",
    "example": "Aszparaginsav pI = 2,77 (savas); Alanin pI = 6,01 (közel semleges); Lizin pI = 9,74 (bázisos).",
    "examTip": "Add meg mindkét konkrét számítási elvet: savasnál a két kisebb pKa átlaga, bázisosnál a két nagyobb pKa átlaga!",
    "relatedTaskIds": [
      "zh-13"
    ]
  },
  {
    "id": "q-087",
    "index": 87,
    "moduleId": "biomolekulak",
    "subtopic": "Peptidek és Fehérjék",
    "numInSubtopic": 1,
    "question": "Definiálja a peptidkötés kialakulását két aminosav között. Milyen kémiai reakcióval jön létre? Mutassa be egy dipeptid általános szerkezetét.",
    "coreIdea": "A peptidkötés két aminosav kondenzációs reakciójával (vízkilépéssel) alakul ki az egyik –COOH és a másik –NH2 csoportja között, szekunder amidkötést képezve.",
    "explanation": "Két α-aminosav összekapcsolódásakor az egyik aminosav karboxilcsoportja (`-COOH`) és a másik aminocsoportja (`-NH2`) vízmolekula kilépése közben (**kondenzációs reakció**) szekunder **amidkötéssel** (`–C(=O)–NH–`) egyesül. Egy **dipeptid** általános szerkezetében mindig van egy szabad **N-terminális** (`H2N–` vagy `H3N⁺–`) vég, egy középső merev, síkalkatú peptidkötés (`–C(=O)–NH–`) és egy szabad **C-terminális** (`–COOH` vagy `–COO⁻`) vég.",
    "example": "`H2N-CH(R1)-COOH + H2N-CH(R2)-COOH → H2N-CH(R1)-C(=O)-NH-CH(R2)-COOH + H2O`.",
    "examTip": "Mindig jelöld be a keletkező `–C(=O)–NH–` amidcsoportot és a két terminális véget!",
    "relatedTaskIds": [
      "zh-01",
      "zh-13"
    ]
  },
  {
    "id": "q-088",
    "index": 88,
    "moduleId": "biomolekulak",
    "subtopic": "Peptidek és Fehérjék",
    "numInSubtopic": 2,
    "question": "Magyarázza el a polipeptidláncok konformációinak (pl. α-hélix, β-redő) kialakulását. Mely másodrendű kölcsönhatás tartja össze az α-hélix szerkezetét?",
    "coreIdea": "A polipeptidlánc helyi másodlagos téralkatát (α-hélix, β-redő) a peptidgerinc C=O oxigénjei és N–H hidrogénjei közti másodrendű hidrogén-híd kötések stabilizálják.",
    "explanation": "A peptidkötések merev síkjai csak az α-szén két σ-kötése mentén fordulhatnak el, így szabályos térbeli konformációk alakulnak ki: **α-hélix** (jobbra csavarodó spirál, ahol az i-edik aminosav C=O csoportja és az (i+4)-edik N–H csoportja párhuzamos **intralánc H-hidat** képez) és **β-redő** (kihúzott, cikkcakkos szálak között oldalirányban kialakuló **interlánc H-hidak**). Az összetartó kölcsönhatás tehát kifejezetten a **hidrogén-híd kötés**.",
    "example": "α-hélix: 3,6 aminosav/csavarulat, tengellyel párhuzamos H-hidak; β-redő: selyem fibroin, párhuzamos/antiparallel lemezek.",
    "examTip": "Ne feledd: az oldalláncok kifelé/fel-le néznek, a másodlagos szerkezet H-hídjait a FŐLÁNC (gerinc) amidjai alkotják!",
    "relatedTaskIds": [
      "zh-01",
      "zh-13"
    ]
  },
  {
    "id": "q-089",
    "index": 89,
    "moduleId": "biomolekulak",
    "subtopic": "Nukleinsavak Építőkövei (Bázisok és Szénhidrátok)",
    "numInSubtopic": 1,
    "question": "Sorolja fel a nukleinsavak (DNS és RNS) alapvető nitrogéntartalmú bázisainak csoportosítását. Mely bázisok találhatók meg mind a DNS-ben, mind az RNS-ben, és melyik bázis helyettesíti a timint (T) az RNS-ben? Hányszoros kötéssel kapcsolódnak a DNS-ben az egyes párok? (szerkezet még nem szükséges, csak a csoportok)",
    "coreIdea": "Purin bázisok: A, G (kétgyűrűsek); pirimidinek: C, T, U (egygyűrűsek). Közös: A, G, C; RNS-ben T helyett U van. Párok: A=T (2 H-híd) és G≡C (3 H-híd).",
    "explanation": "A nukleinsavak bázisai két szerkezeti csoportra oszlanak: (1) **Purinvázas** (kettős, 9-tagú biciklusos gyűrű): **Adenin (A)** és **Guanin (G)**; (2) **Pirimidinvázas** (egyszerű, 6-tagú gyűrű): **Citozin (C)**, **Timin (T)** és **Uracil (U)**. Mind a DNS-ben, mind az RNS-ben előfordul: **A, G, C**. A DNS-ben található **timint (T)** az RNS-ben az **uracil (U)** helyettesíti (csupán egy metilcsoporttal kevesebb!). A DNS kettős hélixben egy purin mindig egy pirimidinnel párosodik: **A–T két**, **G–C három H-híd kötéssel**.",
    "example": "DNS bázisai: A, T, G, C (A=T 2 H-híd, G≡C 3 H-híd). RNS bázisai: A, U, G, C.",
    "examTip": "Külön figyelj a kérdés végére: hány H-híd tartja az egyes párokat → A–T: 2, G–C: 3!",
    "relatedTaskIds": [
      "zh-14"
    ]
  },
  {
    "id": "q-090",
    "index": 90,
    "moduleId": "biomolekulak",
    "subtopic": "Nukleinsavak Építőkövei (Bázisok és Szénhidrátok)",
    "numInSubtopic": 2,
    "question": "Hasonlítsa össze a ribóz és a 2-dezoxiribóz szerkezetét. Melyik szénhidrát képezi a DNS, és melyik az RNS vázát?",
    "coreIdea": "Mindkettő 5-tagú β-D-pentóz (furanóz): a ribóz C2' szénatomján –OH található (RNS váza), míg a 2-dezoxiribózon a C2'-ről hiányzik az oxigén, csak –H van (DNS váza).",
    "explanation": "A **D-ribóz** egy 5 szénatomos aldopentóz (`C5H10O5`), amely a nukleinsavakban 5-tagú β-D-ribofuranóz gyűrűben van jelen, és minden gyűrűs szénatomján (C2', C3') hordoz hidroxilcsoportot — ez alkotja az **RNS** cukor-foszfát gerincét. A **2-dezoxi-D-ribóz** (`C5H10O4`) annyiban különbözik tőle, hogy a **2-es (C2') szénatomjáról hiányzik az oxigénatom** (`-OH` helyett csak `-H` ül rajta) — ez alkotja a **DNS** vázát, és épp a 2'-OH hiánya teszi a DNS-t sokkal ellenállóbbá a lúgos hidrolízissel szemben.",
    "example": "RNS = Ribonukleinsav (2'-OH van); DNS = Dezoxiribonukleinsav (2'-H, oxigén hiányzik a 2'-szénről).",
    "examTip": "Ne keverd el: a 3'-OH MINDKETTŐBEN megvan, mert ott kapcsolódik a következő foszfodiészter kötés!",
    "relatedTaskIds": [
      "zh-14"
    ]
  },
  {
    "id": "q-091",
    "index": 91,
    "moduleId": "biomolekulak",
    "subtopic": "Nukleinsavak Építőkövei (Bázisok és Szénhidrátok)",
    "numInSubtopic": 3,
    "question": "Definiálja a nukleozidot és a nukleotidot, és milyen további csoport kapcsolódik ehhez, ami nukleotiddá alakítja?",
    "coreIdea": "Nukleozid = bázis + pentóz cukor (N-glikozidos kötéssel); ha ehhez a cukor 5' hidroxiljára foszfátcsoport kapcsolódik, nukleotid jön létre.",
    "explanation": "**Nukleozid**: egy nitrogéntartalmú bázis (purin vagy pirimidin) és egy pentóz (ribóz vagy 2-dezoxiribóz) N-glikozidos kötéssel (C1'–N) egyesült molekulája (pl. adenozin, guanozin, timidin). **Nukleotid**: amikor a nukleozid pentózgyűrűjének `C5'` (ritkábban `C3'`) hidroxilcsoportjához észterkötéssel egy (vagy több) **foszfátcsoport** (`-PO4²⁻`) kapcsolódik — ez a nukleinsavak építőegysége (monomerje).",
    "example": "Adenin + ribóz = **adenozin** (nukleozid); adenozin + 1 foszfát = **AMP** (adenozin-monofoszfát, nukleotid); + 3 foszfát = **ATP**.",
    "examTip": "Jegyezd meg az egyenletet: `Nukleozid = Bázis + Cukor`, `Nukleotid = Nukleozid + Foszfát`!",
    "relatedTaskIds": [
      "zh-14"
    ]
  },
  {
    "id": "q-092",
    "index": 92,
    "moduleId": "biomolekulak",
    "subtopic": "Nukleinsavak Építőkövei (Bázisok és Szénhidrátok)",
    "numInSubtopic": 4,
    "question": "Ismertesse a DNS-ben található komplementer bázispárok kialakulásának alapelvét. Mely bázispárok alakulnak ki a purin- és a pirimidin-bázisok között, és hány H-híd kötés stabilizálja az egyes párokat?",
    "coreIdea": "Sterikus (azonos hélix-átmérő) és H-híd geometriai okokból mindig egy kétgyűrűs purin párosodik egy egygyűrűs pirimidinnel: A–T (2 H-híd) és G–C (3 H-híd).",
    "explanation": "A DNS kettős hélix állandó átmérőjének (~2 nm) fenntartásához mindig egy nagyobb, kétgyűrűs **purin** kapcsolódik egy kisebb, egygyűrűs **pirimidinhez** (Chargaff-szabály: A=T és G=C). Ezen belül a H-híd donor (N–H) és akceptor (=O, =N–) csoportok pontos térbeli illeszkedése dönti el a párokat: az **Adenin (A)** és a **Timin (T)** között **2 H-híd**, míg a **Guanin (G)** és a **Citozin (C)** között **3 H-híd** alakul ki — ezért a G–C gazdag DNS-szakaszok olvadáspontja (denaturációs hőmérséklete) magasabb.",
    "example": "A=T (2 H-híd), G≡C (3 H-híd); RNS-ben A=U (2 H-híd).",
    "examTip": "Írd bele mind a purin–pirimidin térbeli okot, mind a 2 vs 3 H-híd számot!",
    "relatedTaskIds": [
      "zh-14"
    ]
  },
  {
    "id": "q-093",
    "index": 93,
    "moduleId": "biomolekulak",
    "subtopic": "Nukleinsavak Építőkövei (Bázisok és Szénhidrátok)",
    "numInSubtopic": 5,
    "question": "A DNS-ben az egyik szál bázissorrendje ACTTGACCG. Írja le a komplementer szál megfelelő bázissorrendjét.",
    "coreIdea": "Az 5'-ACTTGACCG-3' szál komplementer párja az A↔T és G↔C szabály szerint antiparallel irányban 3'-TGAACTGGC-5' (azaz 5'→3' olvasva: 5'-CGGTCAAGT-3').",
    "explanation": "A DNS bázispárosodása szigorúan komplementer (**A↔T** és **G↔C**) és a két lánc **antiparallel** (az egyik 5'→3', a párja 3'→5' irányú). Lépésről lépésre: A→T, C→G, T→A, T→A, G→C, A→T, C→G, C→G, G→C. Így az eredeti `5'-ACTTGACCG-3'` szállal szemben álló lánc `3'-TGAACTGGC-5'`, amit a szokásos 5'→3' irányban hátulról előre olvasva `5'-CGGTCAAGT-3'` alakban is megadhatunk.",
    "example": "5'-A-C-T-T-G-A-C-C-G-3'  <==>  3'-T-G-A-A-C-T-G-G-C-5' (= 5'-CGGTCAAGT-3').",
    "examTip": "Mindig tüntesd fel az 5' és 3' végpontokat is, mert antiparallel irány nélkül könnyen félreolvasható!",
    "relatedTaskIds": [
      "zh-14"
    ]
  },
  {
    "id": "q-094",
    "index": 94,
    "moduleId": "biomolekulak",
    "subtopic": "Nukleinsavak Építőkövei (Bázisok és Szénhidrátok)",
    "numInSubtopic": 6,
    "question": "Magyarázza el, miért savasak a nukleinsavak, ha bázisok adják a szekvencia sorrendjét? Mely csoport disszociációja teszi lehetővé ezt a tulajdonságot?",
    "coreIdea": "A nukleinsavak vizes közegben savasak, mert a cukor–foszfát gerinc foszfodiészter-kötéseiben lévő maradék foszforsav –OH csoportok leadják protonjukat (–PO2⁻–).",
    "explanation": "Bár a genetikai kódot nitrogéntartalmú (gyengén bázisos tulajdonságú) purin és pirimidin bázisok alkotják, ezek a kettős hélix belsejében H-hidakkal kötöttek és pKa-juk közel sem győz. A molekula külsejét futó cukor–foszfát gerinc minden kötésében egy **foszforsav-maradék** (foszfodiészter) ül, amelynek még van egy szabad savas hidroxilja (`pKa ≈ 1–2`). Ez fiziológiás pH 7-en **teljesen disszociál** (`–O–P(=O)(O⁻)–O–`), így az egész DNS/RNS molekula erősen savas jellegű, negatív töltésű polianion.",
    "example": "DNS fiziológiás pH-n negatív töltésű → ezért vándorol gél-elektroforézisben az anód (+) felé és kötődik bázisos hiszton fehérjékhez!",
    "examTip": "Kulcsszó: a foszfodiészter-kötésben lévő **foszfátcsoport** savas protondisszociációja!",
    "relatedTaskIds": [
      "zh-14"
    ]
  },
  {
    "id": "q-095",
    "index": 95,
    "moduleId": "biomolekulak",
    "subtopic": "Nukleinsavak Építőkövei (Bázisok és Szénhidrátok)",
    "numInSubtopic": 7,
    "question": "Ismertesse a szénhidrátok osztályozását (aldózok/ketózok, gyűrűtagszám). Hasonlítsa össze a D-ribóz és a 2-dezoxiribóz szerkezetét. Melyik szénhidrát képezi a DNS és melyik az RNS vázát?",
    "coreIdea": "Szénhidrátok osztályozása: oxocsoport szerint aldózok (aldehid) vs ketózok (keton); szénatomszám/gyűrűtagszám szerint pentózok/hexózok, ill. 5-tagú furanóz vs 6-tagú piranóz.",
    "explanation": "A monoszacharidokat (1) az oxocsoport jellege szerint **aldózokra** (láncvégi `-CHO` aldehidcsoport, pl. glükóz, ribóz) és **ketózokra** (láncbeli `C=O` ketocsoport, pl. fruktóz) osztjuk; (2) a szénlánc hossza szerint trióz, tetróz, **pentóz** (5 C), **hexóz** (6 C); (3) gyűrűs formájuk tag­száma szerint 5-tagú **furanózra** és 6-tagú **piranózra**. A **D-ribóz** (C5-ön minden C-n `-OH`, C2'-OH megvan) képezi az **RNS** vázát; a **2-dezoxi-D-ribóz** (C2'-ről hiányzik az oxigén, csak `-H`) képezi a **DNS** vázát.",
    "example": "D-glükóz = aldohexóz (6-tagú piranóz); D-fruktóz = ketohexóz (gyakran 5-tagú furanóz); ribóz = aldopentóz (furanóz az RNS-ben).",
    "examTip": "Külön figyelj az előadás 187–189. diájára: a szacharóz α-D-glükózból + β-D-fruktóz furanózból épül fel 1→2 glikozidos kötéssel!",
    "relatedTaskIds": [
      "zh-14"
    ]
  },
  {
    "id": "q-096",
    "index": 96,
    "moduleId": "biomolekulak",
    "subtopic": "Kapcsolódó Kémiai és Biokémiai Témák",
    "numInSubtopic": 1,
    "question": "A glicin az egyetlen α-aminosav, amely nem királis. Magyarázza el a szerkezete alapján, miért nem rendelkezik kiralitással.",
    "coreIdea": "A glicinben az oldallánc egyetlen hidrogénatom (R = H), így az α-szénatomhoz két azonos hidrogénatom kapcsolódik, vagyis nincs 4 különböző ligandum és szimmetriasík van.",
    "explanation": "Egy sp³ szénatom akkor királis (sztereogén) centrum, ha 4 egymástól eltérő atom vagy atomcsoport kötődik hozzá. A **glicin** (`H2N–CH2–COOH`) az egyetlen olyan fehérjealkotó α-aminosav, amelynek R oldallánca egyszerűen egy **hidrogénatom**. Emiatt az α-szénatom négy ligandumából kettő teljesen azonos (`-NH2`, `-COOH`, `-H`, `-H`): van a molekulán belül egy szimmetriasík, tükörképe azonos önmagával → **akirális**.",
    "example": "Glicin (`NCC(=O)O`) szimmetriasíkja tartalmazza a N–C–COOH atomokat és felezi a két α-H szöget.",
    "examTip": "Röviden és biztosan: R = H → két azonos -H az α-szénen → nincs 4 különböző ligandum, van σ-sík → akirális.",
    "relatedTaskIds": [
      "zh-13"
    ]
  },
  {
    "id": "q-097",
    "index": 97,
    "moduleId": "biomolekulak",
    "subtopic": "Kapcsolódó Kémiai és Biokémiai Témák",
    "numInSubtopic": 2,
    "question": "Az aminok bázicitása és az amidok gyenge bázicitása közötti különbséget a rezonancia magyarázza. Mutassa be (szövegesen és képlettel), hogyan csökkenti a karbonilcsoport (C=O) elektronvonzó hatása a nitrogén bázicitását az amidokban.",
    "coreIdea": "Aminban a N nemkötő párja szabad (erősebb bázis); amidban a C=O elektronvonzó/mezomer hatása delokalizálja a nemkötő párt a C–N kötésbe (R–C(O⁻)=N⁺H2), drasztikusan csökkentve a bázicitást.",
    "explanation": "Az **aminokban** (`R–NH2`) a nitrogén nemkötő elektronpárja helyben marad az sp³ hibridpályán, így nagy elektronsűrűsége könnyedén megköti a protont (`pKaH ≈ 10–11`). Az **amidokban** (`R–C(=O)–NH2`) a szomszédos elektronvonzó karbonilcsoport miatt a nitrogén nemkötő elektronpárja rezonanciába lép a C=O kötéssel: `R–C(=O)–NH2  <-->  R–C(O⁻)=N⁺H2`. Mivel a nemkötő pár így részleges C=N kettős kötésbe kötődik és a negatív töltés az elektronegatív oxigénre húzódik át, a nitrogén pozitívabbá válik és alig képes protont felvenni (`pKaH ≈ −0,5`).",
    "example": "Etilamin (`CH3CH2NH2`, bázikus, kékkel festi a lakmuszt) vs acetamid (`CH3CONH2`, semleges vizes oldatban).",
    "examTip": "Rajzold fel a két nyilas rezonancia-képletet `R–C(=O)–NH2 ↔ R–C(O⁻)=N⁺H2`!",
    "relatedTaskIds": [
      "zh-13"
    ]
  },
  {
    "id": "q-098",
    "index": 98,
    "moduleId": "reakciokinetika",
    "subtopic": "Reakciósebesség és Sebességi Törvények",
    "numInSubtopic": 1,
    "question": "Definiálja a reakciósebességet a sztöchiometriai együtthatók figyelembevételével a A+B ↔2 C általános reakcióra. Mi a jelentősége annak, hogy a reaktánsok koncentrációjának időbeli változása negatív előjellel szerepel a definícióban?",
    "coreIdea": "v = −d[A]/dt = −d[B]/dt = +(1/2)·d[C]/dt. A negatív előjel azért kell a fogyó reaktánsokhoz, mert a d[A]/dt derivált negatív, de a reakciósebesség definíció szerint pozitív szám.",
    "explanation": "Az `A + B ↔ 2 C` reakcióban egységnyi idő alatt kétszer annyi C molekula keletkezik, mint amennyi A vagy B elfogy. Hogy a reakció sebessége ne függjön attól, melyik anyagot mérjük, minden koncentráció-változási sebességet elosztunk a sztöchiometriai együtthatójával (`1, 1, 2`): `v = −d[A]/dt = −d[B]/dt = +(1/2) d[C]/dt`. Mivel a reakció előrehaladtával a reaktánsok koncentrációja csökken (`d[A]/dt < 0`), a **negatív előjel** biztosítja, hogy maga a `v` reakciósebesség mindig **pozitív mennyiség** legyen!",
    "example": "Ha 10 s alatt `[A]` 0,10 M-ról 0,08 M-ra csökken, `−Δ[A]/Δt = +0,002 M/s`, miközben `[C]` 0,04 M-mal nő, és `+(1/2)·0,04/10 = +0,002 M/s`.",
    "examTip": "Pontosan ez áll a MolVil_21 9. diája alján is: 'azért van a − előjel, mert elfogynak, ám a sebesség pozitív szám kell legyen!'",
    "relatedTaskIds": [
      "zh-11",
      "zh-12"
    ]
  },
  {
    "id": "q-099",
    "index": 99,
    "moduleId": "reakciokinetika",
    "subtopic": "Reakciósebesség és Sebességi Törvények",
    "numInSubtopic": 2,
    "question": "Hasonlítsa össze az elsőrendű és a másodrendű reakciók koncentrációjának időbeli lefolyását leíró integrált sebességi törvényeket. Melyik koncentrációs függvényt ábrázolva kapunk egyenest az elsőrendű, és melyiket a másodrendű kinetikánál?",
    "coreIdea": "Elsőrendű: [A] = [A]0·e^(−kt) → az ln[A] vs t ábrázolás ad egyenest; Másodrendű: 1/[A] = 1/[A]0 + kt → az 1/[A] vs t ábrázolás ad egyenest.",
    "explanation": "**Elsőrendű reakció** (`v = k[A]`): exponenciális csökkenés `[A](t) = [A]0·e^(−kt)`; az egyeneshez logaritmizálni kell: `ln[A] = ln[A]0 − k·t`, tehát **`ln[A]` vs `t`** ad egyenest (−k meredekség, állandó `t1/2 = ln2/k`). **Másodrendű reakció** (`v = k[A]²`): lassabban csökkenő hiperbolikus lefutás `1/[A](t) = 1/[A]0 + k·t`, tehát itt **`1/[A]` vs `t`** ad egyenest (+k meredekség, koncentrációfüggő `t1/2 = 1/(k[A]0)`).",
    "example": "Radioaktív bomlás / SN1: `ln[A]–t` egyenes; SN2 azonos kiindulási koncentrációkkal (`[RX]=[Nu]`): `1/[A]–t` egyenes.",
    "examTip": "Említsd a meredekség előjelét is (`-k` elsőrendűnél, `+k` másodrendűnél)!",
    "relatedTaskIds": [
      "zh-11",
      "zh-12"
    ]
  },
  {
    "id": "q-100",
    "index": 100,
    "moduleId": "reakciokinetika",
    "subtopic": "Reakciósebesség és Sebességi Törvények",
    "numInSubtopic": 3,
    "question": "Írjon fel egy tetszőleges SN2 reakciót és adja meg a reakciósebességi egyenletét!",
    "coreIdea": "Pl. CH3–Br + OH⁻ → CH3–OH + Br⁻; bimolekuláris, egylépéses hátoldali támadás, sebességi egyenlete másodrendű: v = k · [CH3Br] · [OH⁻].",
    "explanation": "Az SN2 mechanizmusban a nukleofil és a szubsztrát egyszerre vesz részt az egyetlen, összehangolt (koncertált) átmeneti állapotban, amely során a nukleofil hátulról támad, miközben a távozó csoport kilép. Emiatt mindkét anyag koncentrációja első hatványon szerepel a sebességi egyenletben (bruttó másodrendű reakció).",
    "example": "Egyenlet: `CH3CH2Cl + NaCN → CH3CH2CN + NaCl` | Sebességi egyenlet: `v = k · [CH3CH2Cl] · [CN⁻]`.",
    "examTip": "Mindig primer vagy metil szubsztrátot válassz SN2 példának (soha ne terc-butil-bromidot!).",
    "relatedTaskIds": [
      "zh-11",
      "zh-12"
    ]
  },
  {
    "id": "q-101",
    "index": 101,
    "moduleId": "reakciokinetika",
    "subtopic": "Reakciósebesség és Sebességi Törvények",
    "numInSubtopic": 4,
    "question": "Írjon fel egy tetszőleges SN1 reakciót és adja meg a reakciósebességi egyenletét!",
    "coreIdea": "Pl. (CH3)3C–Br + 2 H2O → (CH3)3C–OH + H3O⁺ + Br⁻; kétlépéses karbokationon át, sebességi egyenlete elsőrendű: v = k · [(CH3)3CBr].",
    "explanation": "Az SN1 mechanizmus első, lassú (sebességmeghatározó) lépésében a szubsztrát önmagában disszociál planáris karbokation intermedier és távozó anion képződésével. Mivel a nukleofil (víz/alkohol) csak a második, gyors lépésben kapcsolódik be, a nukleofil koncentrációja NEM szerepel a sebességi egyenletben — a reakció kinetikailag **elsőrendű**.",
    "example": "Egyenlet: `(CH3)3C–Cl + 2 CH3OH → (CH3)3C–OCH3 + CH3OH2⁺ + Cl⁻` | Sebességi egyenlet: `v = k · [(CH3)3CCl]`.",
    "examTip": "Mindig tercier szubsztrátot válassz SN1 példának és írd oda a szekunder vs tercier stabilitást!",
    "relatedTaskIds": [
      "zh-11",
      "zh-12"
    ]
  },
  {
    "id": "q-102",
    "index": 102,
    "moduleId": "reakciokinetika",
    "subtopic": "II. Reakciómechanizmusok, Intermedier és Sebességmeghatározó Lépés",
    "numInSubtopic": 6,
    "question": "Definiálja a reakció mechanizmusát, mint elemi reakciók részletes sorozatát. Mi a célja a kémiai kinetikának a mechanizmusok vizsgálata során?",
    "coreIdea": "A reakciómechanizmus az átalakulást alkotó elemi lépések, egyensúlyok és intermedierek pontos sorozata; a kinetika segít ezek felderítésében és kizárásában.",
    "explanation": "A nettó sztöchiometriai egyenlet csak a kiindulási és végállapotot adja meg, nem árulja el az utat. A **reakciómechanizmus** feltárja a tényleges elemi reakciólépéseket, az átmeneti állapotokat, a kialakuló köztitermékeket (intermediereket) és a köztük lévő egyensúlyokat. A **kémiai kinetika célja** (1) a folyamat sebességének és izoterm bruttó sebességi egyenletének kísérleti meghatározása, valamint (2) az időbeli lefolyás és a köztitermékek vizsgálatából a mechanizmus bizonyítása vagy alternatív mechanizmusok kizárása.",
    "example": "A sebességi egyenlet elárulja, hogy a `(CH3)3CBr` hidrolízise egy lépésben (2. rend) vagy karbokationon át (1. rend, SN1) megy-e végbe.",
    "examTip": "Külön nevezd meg a két célt a MolVil_20 2. diájáról: bruttó sebességi egyenlet megalkotása + mechanizmus felderítése!",
    "relatedTaskIds": []
  },
  {
    "id": "q-103",
    "index": 103,
    "moduleId": "reakciokinetika",
    "subtopic": "II. Reakciómechanizmusok, Intermedier és Sebességmeghatározó Lépés",
    "numInSubtopic": 7,
    "question": "Definiálja a reakció intermediert (köztiterméket). Miben különbözik az intermedier az átmeneti állapottól?",
    "coreIdea": "Az intermedier két TS közti energiavölgy (valódi kémiai részecske, elvileg izolálható); az átmeneti állapot az energiaprofil maximuma (csúcsa, nem izolálható).",
    "explanation": "A **reakcióintermedier (köztitermék)** egy több lépéses reakció két elemi lépése között keletkező, lokális **energiaminimumban** lévő molekuláris vagy ionos részecske (teljes vagy jól definiált kémiai kötésekkel, véges élettartammal — elvileg mindig, sokszor gyakorlatban is izolálható vagy detektálható, pl. sp² karbokation, brómóniumion). Ezzel szemben az **átmeneti állapot (TS)** az energiaprofil lokális **maximuma**, az atomok pillanatnyi konfigurációja részben hasadó és képződő kötésekkel, amely nem izolálható.",
    "example": "SN1-ben a síkalkatú `(CH3)3C⁺` karbokation egy **intermedier**, míg előtte a `[Me3C···Br]‡` szerkezet az **átmeneti állapot**.",
    "examTip": "Ez az ábra (MolVil_20 15. dia) alapfogalma: minimum = intermedier, maximum = TS!",
    "relatedTaskIds": []
  },
  {
    "id": "q-104",
    "index": 104,
    "moduleId": "reakciokinetika",
    "subtopic": "II. Reakciómechanizmusok, Intermedier és Sebességmeghatározó Lépés",
    "numInSubtopic": 8,
    "question": "Mi a sebességmeghatározó lépés szerepe a reakció összsebességének meghatározásában? Magyarázza el, miért a legmagasabb energiájú átmeneti állapotú lépés a sebességmeghatározó.",
    "coreIdea": "Soros reakcióknál a leglassabb (legmagasabb TS-energiájú) lépés szabja meg az átfolyási sebességet, mint egy autópálya legszűkebb szakasza.",
    "explanation": "Ha egy reakció több egymás utáni elemi lépésen halad át, az egyes lépések aktiválási energiája eltérő. A **legmagasabb energiájú átmeneti állapottal** (legnagyobb energiacsúcs / effektív gát) rendelkező lépésen jut át egységnyi idő alatt a legkevesebb molekula (Arrhenius szerint `k ~ e^(-Ea/RT)` exponenciálisan érzékeny!), így ez a legszűkebb keresztmetszet (**sebességmeghatározó lépés**) határozza meg a teljes bruttó reakciósebességet. Az utána következő gyorsabb lépések koncentrációi ezért ki is eshetnek a bruttó sebességi egyenletből.",
    "example": "SN1-ben az 1. lépés (C–X disszociáció) magas TS-csúcsa miatt a lassú lépés → a 2. lépésben támadó nukleofil nincs a sebességi egyenletben.",
    "examTip": "Kösd össze az Arrhenius-tényezővel: magasabb TS → nagyobb gát → exponenciálisan kisebb átkelési sebesség!",
    "relatedTaskIds": []
  },
  {
    "id": "q-105",
    "index": 105,
    "moduleId": "reakciokinetika",
    "subtopic": "II. Reakciómechanizmusok, Intermedier és Sebességmeghatározó Lépés",
    "numInSubtopic": 9,
    "question": "Ismertesse az elemi reakciók molekularitásának (unimolekuláris, bimolekuláris) fogalmát. Mutassa be egy mechanizmus példáján, hogyan vezethet gyors egyensúly egy bimolekuláris reakció előtt komplex sebességi törvényhez.",
    "coreIdea": "Molekularitás = az egy elemi lépésben ütköző molekulák száma (1 = unimolekuláris, 2 = bimolekuláris). Gyors előegyensúly esetén komplex sebességi törvény adódhat.",
    "explanation": "A **molekularitás** kizárólag egyetlen elemi lépésre érvényes: hány részecske lép kölcsönhatásba egyszerre (`unimolekuláris`: 1 molekula bomlik/átrendeződik; `bimolekuláris`: 2 részecske ütközik). Ha egy gyors reverzibilis előegyensúly (`A + B ⇌ I`, egyensúlyi állandó `K = [I]/([A][B])`) után egy lassú bimolekuláris lépés következik (`I + C → termék`, sebesség `v = k2[I][C]`), a köztitermék koncentrációját kifejezve (`[I] = K[A][B]`, vagy stacionárius közelítéssel `d[I]/dt = 0`) a bruttó sebességi egyenlet `v = k2·K·[A][B][C]` harmadrendű vagy törtrendű komplex alakot vehet fel!",
    "example": "Stacioner állapot elvével (`d[I]/dt = 0`, MolVil_20 9–10. dia) ugyanez magyarázza, hogyan lehet egy többlépéses reakció akár 1. rendű (SN1) vagy komplex törtrendű (enzimkinetika).",
    "examTip": "Ne keverd össze a molekularitást (elemi lépés elméleti száma) a kísérleti reakciórenddel!",
    "relatedTaskIds": []
  },
  {
    "id": "q-106",
    "index": 106,
    "moduleId": "reakciokinetika",
    "subtopic": "Hőmérsékletfüggés és Energetika",
    "numInSubtopic": 1,
    "question": "Ismertesse az Arrhenius-egyenletet. Magyarázza el, melyik tag milyen információt hordoz.",
    "coreIdea": "Arrhenius-egyenlet: k = A · e^(−Ea / RT). Itt A a preexponenciális (ütközési/orientációs) faktor, Ea az aktiválási energia, R a gázállandó, T az abszolút hőmérséklet.",
    "explanation": "Az Arrhenius-egyenlet (`k = A·exp(−Ea/(R·T))`) megadja a sebességi együttható hőmérsékletfüggését: (1) **`k`** a reakció sebességi együtthatója (állandója); (2) **`A`** a preexponenciális tényező, amely az egységnyi idő alatti ütközések gyakoriságát és a kedvező térbeli orientáció (sztérikus faktor) valószínűségét hordozza; (3) **`Ea`** az aktiválási energia (J/mol), amely a sikeres átalakuláshoz szükséges minimum energia; (4) **`e^(−Ea/RT)`** a Maxwell–Boltzmann eloszlás szerint azoknak a molekuláknak az aránya, amelyek energiája legalább eléri Ea-t; (5) **`T`** a Kelvin-hőmérséklet, **`R`** = 8,314 J/(mol·K).",
    "example": "Ha `T = 298 K` és `Ea = 50 kJ/mol`, már +10 K melegítés közel megduplázza `e^(−Ea/RT)` értékét!",
    "examTip": "Tüntesd fel a preexponenciális `A` tag fizikai jelentését is (ütközési frekvencia + orientáció)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-107",
    "index": 107,
    "moduleId": "reakciokinetika",
    "subtopic": "Hőmérsékletfüggés és Energetika",
    "numInSubtopic": 2,
    "question": "Definiálja az aktiválási energiát (Ea). Mi a szerepe ennek a paraméternek, és hogyan határozzuk meg kísérletileg?",
    "coreIdea": "Az aktiválási energia (Ea) a reaktánsok és az átmeneti állapot közötti energiakülönbség; kísérletileg több hőmérsékleten mért k-ból az ln k vs 1/T egyenes meredekségéből adódik.",
    "explanation": "Az **aktiválási energia (`Ea`)** az a minimális küszöbenergia, amellyel a reagáló részecskéknek rendelkezniük kell a sikeres ütközéshez és a kémiai kötésátrendeződés elindításához — vagyis az átmeneti állapot és a reaktánsok energiakülönbsége. Szerepe kettős: megszabja a reakció sebességét (kisebb Ea → gyorsabb reakció) és a hőmérséklet-érzékenységet. **Kísérleti meghatározása**: több különböző T hőmérsékleten megmérjük a `k` sebességi állandót, majd az `ln k = ln A − (Ea/R)·(1/T)` függvényt ábrázolva a kapott egyenes meredekségéből `Ea = −m · R` számítható.",
    "example": "Katalizátor hozzáadásakor az új mechanizmusnak kisebb az Ea-ja → meredeksége laposabb, k sokszorosára nő.",
    "examTip": "Ne keverd az Ea-t a reakcióentropiával/entalpiával (`ΔH` a termék és reaktáns különbsége, `Ea` a TS és reaktáns különbsége)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-108",
    "index": 108,
    "moduleId": "reakciokinetika",
    "subtopic": "Hőmérsékletfüggés és Energetika",
    "numInSubtopic": 3,
    "question": "Definiálja az átmeneti állapotot. Milyen kapcsolat van az aktiválási energia (Ea) és a reaktánsok és az átmeneti állapot energiája között?",
    "coreIdea": "Az átmeneti állapot (TS) az energiaprofil csúcsán lévő rövid életű elrendeződés; az aktiválási energia Ea pontosan TS és a kiindulási reaktánsok energiakülönbsége.",
    "explanation": "Az **átmeneti állapot (transition state, TS)** az atomoknak az a magas energiájú, hipotetikus pillanatnyi térbeli elrendeződése egy elemi lépés során, amely pontosan megfelel a potenciális energiagörbe **maximumának** (ahol a régi kötések részben felbomlottak, az újak részben kialakultak). Az **aktiválási energia (`Ea`)** az előre irányuló reakcióban pontosan egyenlő az átmeneti állapot és a reaktánsok energiaszintjének különbségével (`Ea = E(TS) − E(reaktánsok)`).",
    "example": "SN2-ben a trigonalisan síkalkatú `[Nu···C···X]⁻` TS energiája minusz a kiindulási `RX + Nu⁻` energiája adja az `Ea`-t.",
    "examTip": "Külön ügyelj rá, hogy megkülönbözteted az előre (`Ea,előre = E_TS − E_reaktáns`) és vissza (`Ea,vissza = E_TS − E_termék`) aktiválási energiát!",
    "relatedTaskIds": []
  },
  {
    "id": "q-109",
    "index": 109,
    "moduleId": "reakciokinetika",
    "subtopic": "Hőmérsékletfüggés és Energetika",
    "numInSubtopic": 4,
    "question": "Magyarázza el, hogyan függ a reakciósebesség az aktiválási energiától (Ea) és a hőmérséklettől.",
    "coreIdea": "A sebesség exponenciálisan nő, ha csökken az aktiválási energia (Ea) vagy nő a hőmérséklet (T), mert egyre nagyobb hányad lépi át a küszöböt.",
    "explanation": "Az Arrhenius-összefüggés (`v ∝ k = A·e^(−Ea/RT)`) szerint a két paraméter exponenciálisan hat a sebességre: (1) **Ea csökkenésével** (pl. katalizátorral vagy kedvezőbb útvonallal) a negatív kitevő abszolút értéke kisebb lesz → a sebességi együttható **exponenciálisan nő**; (2) **Hőmérséklet (T) emelésével** nő a molekulák átlagos termikus energiája (kiszélesedő Maxwell–Boltzmann eloszlás), ezért a `−Ea/RT` kevésbé negatív → ugrásszerűen megnő azon molekulák száma, amelyek energiája meghaladja az Ea küszöböt → a reakciósebesség meredeken emelkedik.",
    "example": "Szobahőmérséklet környékén 10 °C emelés kb. 2–3-szorosára gyorsítja az átlagos (~50 kJ/mol Ea-jú) reakciókat.",
    "examTip": "Kösd össze a Maxwell–Boltzmann eloszlási görbe Ea küszöb feletti területével (MolVil_20, 13. dia)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-110",
    "index": 110,
    "moduleId": "reakciokinetika",
    "subtopic": "Speciális Kinetikai Jelenségek",
    "numInSubtopic": 1,
    "question": "Magyarázza el a kinetikai kontroll és a termodinamikai kontroll közötti különbséget. Mi a feltétele annak, hogy a kevésbé stabil (kinetikus) termék domináljon a reakció végén?",
    "coreIdea": "Kinetikai kontrollnál a kisebb Ea-jú gyorsabb termék győz; ehhez alacsony T, rövid reakcióidő és irreverzibilitás (a visszaalakulás gátoltsága) kell.",
    "explanation": "Két versengő reakcióút közül **kinetikai kontroll** akkor érvényesül, ha a reakció **irreverzibilis**: az alacsonyabb aktiválási energiájú (`Ea`) úton képződő termék gyorsabban jön létre, és mivel a termékek nem tudnak visszalépni a kiindulási állapotba (a vissza-Ea túl nagy az adott hőmérsékleten), a kevésbé stabil **kinetikus termék** fagy be nagy többségben. **Termodinamikai kontroll** esetén magasabb hőmérsékleten a folyamat reverzibilis, így végső soron a stabilabb (kisebb szabadentalpiájú) termék dominál.",
    "example": "Buta-1,3-dién + HBr −80 °C-on: a termodinamikailag kevésbé stabil 1,2-termék (~80%) marad fenn.",
    "examTip": "A szóban forgó kulcsfeltétel a kevésbé stabil termékhez: ALACSONY hőmérséklet + IRREVERZIBILITÁS!",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-111",
    "index": 111,
    "moduleId": "reakciokinetika",
    "subtopic": "Speciális Kinetikai Jelenségek",
    "numInSubtopic": 2,
    "question": "Mutassa be, hogyan kapcsolódik a kinetikai és a termodinamikai kontroll a reakcióút kiválasztásához. Mi a feltétele annak, hogy a termodinamikai termék legyen a domináns, és mi a feltétele a kinetikai termék dominanciájának?",
    "coreIdea": "Termodinamikai dominanciához reverzibilitás (magasabb T, hosszabb idő) kell, hogy a stabilabb termékbe jussunk; kinetikai dominanciához irreverzibilis körülmények (alacsony T) kellenek.",
    "explanation": "A reakcióút kiválasztása a hőmérséklet és az idő segítségével szabályozható: (1) **Kinetikai termék dominanciájához** alacsony hőmérsékletet és rövid reakcióidőt választunk, hogy a rendszer csak az alacsonyabb `Ea` gátú (gyorsabb) utat tudja átlépni, visszaalakulás (egyensúly) nélkül; (2) **Termodinamikai termék dominanciájához** magasabb hőmérsékletet és hosszabb időt alkalmazunk, hogy mindkét termék visszaléphessen az intermedieren át a nagyobb `Ea`-jú, de mélyebb szabadentalpiájú (`ΔG°`) völgybe (**reverzibilis egyensúly**).",
    "example": "A 1,2-addíciós termék melegítéssel átalakul az 1,4-addíciós termodinamikai termékbe!",
    "examTip": "Írd ki expliciten: kinetikai = kisebb Ea + irreverzibilis; termodinamikus = kisebb ΔG° + reverzibilis.",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-112",
    "index": 112,
    "moduleId": "reakciotipusok",
    "subtopic": "Reakciótípusok és Reagens Jelleg",
    "numInSubtopic": 1,
    "question": "Sorolja fel a szerves kémiai reakciók három alapvető típusát. Definiálja a szubsztitúció, az addíció és az elimináció fogalmát, és adjon meg mindegyikre egy általános képletet.",
    "coreIdea": "Három alaptípus: szubsztitúció (A–B + C → A–C + B), addíció (A=B + C–D → C–A–B–D) és elimináció (H–C–C–X → C=C + HX).",
    "explanation": "A szerves kémiai reakciók kötésrend-változás szerinti osztályozása: (1) **Szubsztitúció** (helyettesítés): egy atom vagy csoport cseréje másikra a szénatom telítettségének változása nélkül — általános képlet: `R–X + Y → R–Y + X`; (2) **Addíció** (hozzáadás): két molekula egyesülése egy telítetlen kötés (π-kötés) felszakadásával — `R2C=CR2 + X–Y → R2CX–CYR2`; (3) **Elimináció** (elvonás): két szomszédos atomról kis molekula kilépése új π-kötés vagy gyűrű kialakulásával — `R2CH–CXR2 → R2C=CR2 + HX`.",
    "example": "CH3Br + OH⁻ → CH3OH + Br⁻ (SN2); CH2=CH2 + Br2 → BrCH2CH2Br (AE); CH3CH2Br + OH⁻ → CH2=CH2 + H2O + Br⁻ (E2).",
    "examTip": "Ügyelj rá, hogy mindhárom definícióhoz odaírd a kért általános képletet!",
    "relatedTaskIds": [
      "zh-18"
    ]
  },
  {
    "id": "q-113",
    "index": 113,
    "moduleId": "reakciotipusok",
    "subtopic": "Reakciótípusok és Reagens Jelleg",
    "numInSubtopic": 2,
    "question": "Definiálja a nukleofil és az elektrofil reagens fogalmát. Mutassa be, hogyan viszonyul a nukleofil a Lewis-bázishoz, és az elektrofil a Lewis-savhoz az elektronpár akceptor/donor jellege szempontjából.",
    "coreIdea": "Nukleofil = elektronpár-donor (Lewis-bázis, δ+ központot támad); Elektrofil = elektronpár-akceptor (Lewis-sav, elektronban gazdag helyet támad).",
    "explanation": "A **nukleofil** ('magkedvelő') elektronban gazdag reagens (negatív ion vagy nemkötő elektronpáros/π-kötésű molekula), amely elektronpárt ad át új kovalens kötés létesítésére — elektronpár-donorként tehát pontosan egy **Lewis-bázisnak** felel meg (pl. `HO⁻`, `EtS⁻`, `NH3`, `CN⁻`). Az **elektrofil** ('elektronkedvelő') elektronhiányos reagens (kation, üres pályás vagy δ+ poláris molekula), amely elektronpárt vesz fel — elektronpár-akceptorként tehát **Lewis-savként** viselkedik (pl. `H⁺`, `NO2⁺`, `AlCl3`, `Br2`).",
    "example": "Nukleofil (`HO:⁻`) adja elektronpárját a `CH3-Br` elektrofil δ+ szénatomjának; alkén π-kötése (nukleofil) támadja a `Br2` elektrofilt.",
    "examTip": "Hangsúlyozd pontosan: Nukleofil = elektronpár-donor = Lewis-bázis; Elektrofil = elektronpár-akceptor = Lewis-sav!",
    "relatedTaskIds": [
      "zh-18"
    ]
  },
  {
    "id": "q-114",
    "index": 114,
    "moduleId": "reakciotipusok",
    "subtopic": "Reakciótípusok és Reagens Jelleg",
    "numInSubtopic": 3,
    "question": "Magyarázza el, hogyan befolyásolja a karbonilcsoport (C=O) polaritása a szénatom kémiai reaktivitását. Miért hajlamos a karbonil szénatom nukleofil addícióra?",
    "coreIdea": "A C=O kötés erősen polarizált az oxigén (δ−) felé, így a karbonil szénatom (δ+) elektronhiányos és síkalkatú → ideális célpont nukleofil támadásra (nukleofil addíció).",
    "explanation": "Mivel az oxigén elektronegativitása sokkal nagyobb a szénénél (3,44 vs 2,55), a `C=O` kötés elektronfelhője (különösen a lazán kötött π-elektronok) erősen az oxigén felé tolódik el: `δ+C=Oδ−` (illetve rezonanciával `C⁺–O⁻`). Ezáltal a síkháromszögű (sp²) karbonil szénatom kifejezetten **elektronhiányos (elektrofil központ)** lesz, így a közeledő elektronban gazdag **nukleofil** támadásnak nincs szterikus akadálya felülről/alulról → felnyílik a π-kötés, azaz **nukleofil addíció (AN)** történik.",
    "example": "Aldehid/keton + HCN (CN⁻ nukleofil) vagy NaBH4 (H⁻) vagy Grignard-reagens (R⁻) → alkohol / ciánhidrin.",
    "examTip": "Kösd össze mindkét okot: (1) EN-különbség miatti δ+ polaritás/rezonancia és (2) az sp² szén síkalkata miatti hozzáférhetőség!",
    "relatedTaskIds": [
      "zh-18"
    ]
  },
  {
    "id": "q-115",
    "index": 115,
    "moduleId": "reakciotipusok",
    "subtopic": "Szubsztitúciós Reakciók",
    "numInSubtopic": 4,
    "question": "Hasonlítsa össze a nukleofil szubsztitúciós reakciókat az elektrofil szubsztitúciós folyamatokkal. Melyik típus jellemző telített szénatomokra, és melyik telítetlen (pl. aromás) rendszerekre?",
    "coreIdea": "Telített sp³ szénatomokon (δ+ C–X kötés) a nukleofil szubsztitúció (SN1/SN2), míg elektronban gazdag telítetlen/aromás gyűrűkön az elektrofil szubsztitúció (SE) jellemző.",
    "explanation": "Telített szénatomon (`sp³ C–X`) az elektronegatív halogén vagy oxigén elektronelszívása miatt a szénatom δ+ töltésű (elektrofil központ), ezért elektronban gazdag **nukleofil** támadja meg (**nukleofil szubsztitúció**, SN1 vagy SN2). Ezzel szemben telítetlen aromás rendszereknél (benzol és származékai) a gyűrű felett és alatt elhelyezkedő **delokalizált π-elektronfelhő** elektronban gazdag, ezért csak elektronhiányos **elektrofilek** tudják megtámadni — majd az addíció helyett protonvesztéssel visszanyerik az aromás stabilitást (**elektrofil aromás szubsztitúció**, SEAr).",
    "example": "SN2: `CH3Br + OH⁻ → CH3OH + Br⁻`; SEAr: `C6H6 + Br2 (FeBr3) → C6H5Br + HBr`.",
    "examTip": "Írd le, miért NEM megy aromás gyűrűn könnyen az addíció: mert az megszüntetné a ~36 kcal/mol aromás stabilizációt!",
    "relatedTaskIds": [
      "zh-11",
      "zh-12",
      "zh-15"
    ]
  },
  {
    "id": "q-116",
    "index": 116,
    "moduleId": "reakciotipusok",
    "subtopic": "Szubsztitúciós Reakciók",
    "numInSubtopic": 5,
    "question": "Ismertesse a SN2 (bimolekuláris nukleofil szubsztitúció) mechanizmusát. Jellemezze az átmeneti állapotot, és magyarázza el, miért jár a reakció konfiguráció inverzióval.",
    "coreIdea": "Az SN2 egylépéses, bimolekuláris hátoldali támadás (v = k[RX][Nu⁻]); az átmeneti állapot síkalkatú C-vel pentakoordinált, és kényszerűen konfiguráció-inverzióhoz vezet.",
    "explanation": "Az **SN2** (szubsztitúció nukleofil bimolekuláris) egyetlen elemi lépésben zajlik (`v = k[RX][Nu⁻]`). A nukleofil pontosan a távozó csoporttal ellentétes oldalról (180°-ban, hátoldali támadás) közelíti meg a központi sp³ szenet, így elkerüli a távozó csoport negatív elektronfelhőjét és kedvező átfedést ér el a C–X σ* pályával. A **pentakoordinált átmeneti állapotban** (`[Nu···CR3···X]`) a szénhez lazán kötődik a belépő és kilépő csoport tengely mentén, a másik három ligandum pedig egy síkba fordul; majd a kilépéssel azok túloldalra billennek (**Walden-inverzió**).",
    "example": "`(R)-2-brómbután + HO⁻ → (S)-bután-2-ol + Br⁻` (100% inverzió!).",
    "examTip": "Rajzold/írd le az átmeneti állapot ötös koordinációját (`[HO···C···Br]⁻`) és a 180°-os hátoldali támadás okát!",
    "relatedTaskIds": [
      "zh-11",
      "zh-12",
      "zh-15"
    ]
  },
  {
    "id": "q-117",
    "index": 117,
    "moduleId": "reakciotipusok",
    "subtopic": "Szubsztitúciós Reakciók",
    "numInSubtopic": 6,
    "question": "Magyarázza el a SN1 (monomolekuláris nukleofil szubsztitúció) reakció két lépését, és mutassa be, mi a karbokation intermedier szerepe a reakció sebességének meghatározásában.",
    "coreIdea": "SN1 két lépésből áll: (1) lassú, sebességmeghatározó C–X hasadás → síkalkatú sp² karbokation intermedier; (2) gyors nukleofil támadás (racemizáció). Sebessége v = k[RX].",
    "explanation": "**1. lépés (lassú, sebességmeghatározó)**: poláris protikus oldószer segítségével a szubsztrát C–X kötése heterolitikusan felhasad, és létrejön egy síkalkatú (`sp²`) **karbokation intermedier** + távozó anion (`X⁻`). Mivel ez az energiagörbe legmagasabb gátját jelentő lépés, **kizárólag ez határozza meg a reakció sebességét** (`v = k[szubsztrát]`, elsőrendű!). **2. lépés (gyors)**: a síkalkatú, üres pz pályával bíró karbokationt a nukleofil mindkét oldalról egyforma eséllyel támadja → királis szubsztrátból **50:50 racemát** keletkezik.",
    "example": "`(CH3)3C–Br → (CH3)3C⁺ + Br⁻` (lassú), majd `(CH3)3C⁺ + H2O → (CH3)3COH2⁺ → (CH3)3COH + H⁺` (gyors).",
    "examTip": "Hangsúlyozd: a nukleofil csak a lassú lépés UTÁN támad, ezért nincs benne a sebességi egyenletben!",
    "relatedTaskIds": [
      "zh-11",
      "zh-12",
      "zh-15"
    ]
  },
  {
    "id": "q-118",
    "index": 118,
    "moduleId": "reakciotipusok",
    "subtopic": "Szubsztitúciós Reakciók",
    "numInSubtopic": 7,
    "question": "Magyarázza el, miért befolyásolja az alkil-halogenid rendűsége (primer, szekunder, tercier) a SN1 reakció sebességét. Melyik rendűség kedvez a karbokation intermedier képződésének, és miért?",
    "coreIdea": "SN1-ben tercier >> szekunder >> primer: a tercier szubsztrát három alkilcsoport +I hatásával/hiperkonjugációval és sztérikus tehermentesüléssel stabilizálja a karbokationt.",
    "explanation": "Mivel az SN1 sebességmeghatározó lépése a karbokation képződése, minél stabilabb a kialakuló kation, annál alacsonyabb az Ea és annál gyorsabb a reakció (Hammond-elv!). A stabilitási sor: **tercier (3°) >> szekunder (2°) > primer (1°) > metil**. A tercier szubsztrát (`R3C–X`) két döntő okból kedvez az SN1-nek (MolVil_21, 15. dia): (1) a három alkilcsoport **elektronküldő (+I) effektusa** (és hiperkonjugációja) csökkenti a központi pozitív töltést; (2) a tetraéderes (109,5°) kiindulási anyagból síkháromszögű (`120°`) sp² karbokation alakul, ami látványosan **csökkenti a zsúfolt tercier szén sztérikus feszülését**!",
    "example": "Relatív szubsztitúciós sebesség brómidoknál (MolVil_21, 13. dia): SN2 csökken `MeBr (1) > EtBr (0,079) > iPrBr (0,014)`, míg `t-BuBr` SN1-re váltva `47,2`-vel ugrik!",
    "examTip": "A szögnyílásból (109° → 120°) adódó sztérikus feszüléscsökkenés az előadásdia külön kiemelt érve — írd bele!",
    "relatedTaskIds": [
      "zh-11",
      "zh-12",
      "zh-15"
    ]
  },
  {
    "id": "q-119",
    "index": 119,
    "moduleId": "reakciotipusok",
    "subtopic": "Szubsztitúciós Reakciók",
    "numInSubtopic": 8,
    "question": "Hasonlítsa össze a SN1 és a SN2 reakciókat a reakció rendje és a reakciósebességet meghatározó tényezők (koncentrációk) szempontjából.",
    "coreIdea": "SN1: elsőrendű (monomolekuláris), v = k[RX], csak a szubsztrát koncentrációja számít; SN2: másodrendű (bimolekuláris), v = k[RX][Nu⁻], mindkettő számít.",
    "explanation": "Összehasonlítás kinetikai szempontból: (1) **SN1**: bruttó **elsőrendű** (monomolekuláris az 1. lépésben), `v = k·[szubsztrát]`. A sebességet kizárólag a szubsztrát koncentrációja, a távozó csoport minősége, a karbokation stabilitása (3° > 2°) és a poláris protikus oldószer befolyásolja; a nukleofil koncentrációjának növelése NEM gyorsítja a reakciót. (2) **SN2**: bruttó **másodrendű** (bimolekuláris), `v = k·[szubsztrát]·[nukleofil]`. Mindkét reaktáns koncentrációjának megduplázása gyorsítja (4× lesz!), és erős, kis térigényű nukleofil + primer/metil szubsztrát kedvez neki.",
    "example": "Etil-bromid + K-terc-butoxid (6-48 feladat): etil-bromid 2× → sebesség 2×; mindkettő 2× és 3× → sebesség 6× (SN2).",
    "examTip": "Tökéletes összefoglalás: add meg a két sebességi egyenletet és a duplázási tesztet!",
    "relatedTaskIds": [
      "zh-11",
      "zh-12",
      "zh-15"
    ]
  },
  {
    "id": "q-120",
    "index": 120,
    "moduleId": "reakciotipusok",
    "subtopic": "Addíciós Reakciók",
    "numInSubtopic": 1,
    "question": "Ismertesse az elektrofil addíciós reakció alapelvét a C=C kettős kötésre. Miért tekinthető az alkén kettős kötése elektronban gazdag területnek?",
    "coreIdea": "Az alkének gyengébben kötött π-elektronpárja a molekulától kifelé (a sík felett és alatt) lokalizálódik, így könnyen hozzáférhető elektronban gazdag (nukleofil) célpont elektrofileknek.",
    "explanation": "A `C=C` kettős kötés egy erős σ-kötésből és a pz pályák oldalsó átfedésével kialakuló **π-kötésből** áll. A π-kötés elektronjai lazábban kötöttek (magasabb energiájúak) és a σ-váztól távol, a molekulasík felett és alatt helyezkednek el, így elektronban gazdag felhőt képeznek. Emiatt az alkén maga **nukleofilként** viselkedik, könnyedén átadja π-elektronjait elektronhiányos **elektrofileknek** (`H⁺`, `Br2`), miközben a π-kötés két új erős σ-kötéssé alakul (**elektrofil addíció**).",
    "example": "`CH2=CH2 + HCl → CH3–CH2Cl` vagy `+ Br2 → BrCH2–CH2Br`.",
    "examTip": "Nevezd meg a π-kötés kisebb kötési energiáját és a molekulasík feletti/alatti elérhetőségét!",
    "relatedTaskIds": []
  },
  {
    "id": "q-121",
    "index": 121,
    "moduleId": "reakciotipusok",
    "subtopic": "Addíciós Reakciók",
    "numInSubtopic": 2,
    "question": "Mutassa be a HX típusú molekulák (pl. HBr) addíciójának mechanizmusát alkénekre. Magyarázza el, miért keletkezik a stabilabb karbokation a sebességmeghatározó lépésben.",
    "coreIdea": "HX addícióban 1. lépésként a H⁺ kapcsolódik a π-kötéshez; azért a stabilabb karbokation keletkezik, mert az ehhez vezető TS energiája alacsonyabb (gyorsabb sebességmeghatározó lépés).",
    "explanation": "A HBr vagy HCl addíciója két lépésben zajlik: (1) **Sebességmeghatározó lépés**: az elektronban gazdag C=C megtámadja a poláris H–X molekula δ+ hidrogénjét, így a kettős kötés két szénatomja közül az egyikhez H lép, a másikon pozitív töltésű **karbokation intermedier** keletkezik (és X⁻). Mivel a Hammond-elv szerint az átmeneti állapot nagyon hasonlít a magas energiájú karbokationra, az alacsonyabb energiájú (stabilabb, magasabb rendű) karbokationhoz vezető TS **alacsonyabb aktiválási energiájú**, így az keletkezik nagyságrendekkel gyorsabban! (2) A nukleofil X⁻ gyorsan reagál a karbokationnal.",
    "example": "`CH3–CH=CH2 + HBr → CH3–CH⁺–CH3` (2°, stabilabb!) → `CH3–CHBr–CH3` (2-brómpropán, főtermék).",
    "examTip": "Hivatkozz a Hammond-elvre és a kisebb Ea-ra a sebességmeghatározó lépésben!",
    "relatedTaskIds": []
  },
  {
    "id": "q-122",
    "index": 122,
    "moduleId": "reakciotipusok",
    "subtopic": "Addíciós Reakciók",
    "numInSubtopic": 3,
    "question": "Definiálja a Markovnyikov-szabályt. Magyarázza el, hogyan magyarázható ez a szabály a keletkező karbokation intermedier relatív stabilitásával.",
    "coreIdea": "Markovnyikov-szabály: aszimmetrikus alkén + HX addíciójakor a hidrogén oda lép, ahol már több H van (így a stabilabb, magasabb rendű karbokation képződik).",
    "explanation": "**Markovnyikov-szabály**: poláris HX reagens aszimmetrikus C=C kettős kötésre való elektrofil addíciójakor a proton (`H⁺`) ahhoz a telítetlen szénatomhoz kapcsolódik, amelyikhez eredetileg több hidrogénatom kötődik (a halogén `X⁻` pedig a kevesebb H-t tartó, jobban szubsztituált szénhez kerül). **Kémiai magyarázata**: pontosan ez az irány képezi a **több alkilcsoport által (+I effektussal és hiperkonjugációval) stabilizált, magasabb rendű karbokation intermediert** (`3° > 2° > 1°`), amelynek alacsonyabb a képződési aktiválási energiája.",
    "example": "2-metilpropén (`(CH3)2C=CH2`) + HBr → tercier karbokation (`(CH3)3C⁺`) → 2-bróm-2-metilpropán (nem 1-bróm-2-metilpropán!).",
    "examTip": "Ne csak a mechanikus 'H oda megy, ahol több H van' mondatot írd le — mindig add meg a karbokation-stabilitási indoklást!",
    "relatedTaskIds": []
  },
  {
    "id": "q-123",
    "index": 123,
    "moduleId": "reakciotipusok",
    "subtopic": "Addíciós Reakciók",
    "numInSubtopic": 4,
    "question": "Hasonlítsa össze a C=C kettős kötés (alkének) reaktivitását a C=O kettős kötés (karbonilcsoport) reaktivitásával a nukleofil szempontjából. Milyen típusú addíció jellemző az alkénekre, és milyen a karbonilcsoportra?",
    "coreIdea": "Az alkének apoláris C=C kötése elektronban gazdag → elektrofil addíció (AE); a C=O kötés erősen poláris az O felé → a δ+ szén miatt nukleofil addíció (AN) jellemző rá.",
    "explanation": "Bár mindkettő π-kötést tartalmaz, elektron eloszlásuk ellentétes: (1) Az **alkén C=C kötésben** két azonos EN-ű szénatom osztozik a szabad π-felhőn → elektronban gazdag, ezért a **nukleofil C=C** vonzza az elektrofileket (**elektrofil addíció, AE**, pl. + Br2 vagy HBr). (2) A **karbonil C=O kötésben** a nagy elektronegativitású oxigén magához rántja az elektronokat → a karbonil szénatom erősen δ+ (elektronhiányos), így könnyedén megtámadják a **nukleofilek** (**nukleofil addíció, AN**, pl. + HCN, NaBH4, aminok).",
    "example": "Etén + HBr = AE (elektrofil támad először); Aceton + HCN = AN (CN⁻ nukleofil támad először a δ+ C=O szénre).",
    "examTip": "Párba állítva tisztán látszik a kontraszt: C=C (elektrongazdag → elektrofil támadás, AE) vs C=O (elektronhiányos C → nukleofil támadás, AN).",
    "relatedTaskIds": []
  },
  {
    "id": "q-124",
    "index": 124,
    "moduleId": "reakciotipusok",
    "subtopic": "Addíciós Reakciók",
    "numInSubtopic": 5,
    "question": "Magyarázza el a konjugált addíció (1,4-addíció) jelenségét. Milyen típusú reagenssel jön létre ez a reakció, és hogyan függ a termék a reakció körülményeitől?",
    "coreIdea": "Konjugált diénhez (pl. buta-1,3-dién + HX) az 1,4-helyzetbe történik addíció a delokalizált allil-karbokation két pozitív pólusa miatt; alacsony T-n 1,2-, melegen 1,4-termék nyer.",
    "explanation": "**Konjugált addíció (1,4-addíció)**: két konjugált kettős kötés (`C=C–C=C`) és elektrofil reagens (`HX` vagy `Br2`) reakciójakor az elsőként belépő `H⁺` az egyik szélső szénre (C1) lép, létrehozva egy rezonanciastabilizált **allil-karbokationt**, amelyben a pozitív töltés C2 és C4 között oszlik meg. Ha a nukleofil a távolabbi **C4-re** támad, miközben a kettős kötés C2–C3 közé tolódik = **1,4-addíció**. Hőmérsékletfüggése: alacsony hőmérsékleten (−80 °C) az irreverzibilis gyors **1,2-termék** dominál (kinetikus kontroll), magasabb hőmérsékleten (+40 °C) reverzibilisen beáll a stabilabb belső kettős kötésű **1,4-termék** (termodinamikai kontroll).",
    "example": "`CH2=CH–CH=CH2 + HBr` → `−80 °C`-on `3-brómbut-1-én` (1,2), `+40 °C`-on `1-brómbut-2-én` (1,4).",
    "examTip": "Hangsúlyozd a közös allil-karbokation rezonanciahibridet és a C2–C3 közé tolódó kettős kötést!",
    "relatedTaskIds": []
  },
  {
    "id": "q-125",
    "index": 125,
    "moduleId": "reakciotipusok",
    "subtopic": "Addíciós Reakciók",
    "numInSubtopic": 6,
    "question": "Mutassa be, hogyan kapcsolódik a sztereokémia és a mechanizmus az alkének halogénaddíciójánál (pl. brómmal). Mi a brómóniumion-komplex szerepe ebben a folyamatban?",
    "coreIdea": "Alkén + Br2 addíciója sztereospecifikus anti-addíció: a π-kötés polarizálja a Br2-t, így ciklikus brómóniumion képződik, amit a Br⁻ kényszerűen hátulról nyit fel.",
    "explanation": "A `transz-but-2-én + Br2` reakciója megdöbbentő sztereokémiai bizonyítékot adott (MolVil_21, 20–23. dia): ha egy lépésben szin-addíció történne, `(2R,3R)` és `(2S,3S)` racém elegy keletkezne; ha szabad nyitott karbokation képződne, mindhárom sztereoizomer megjelennének. Ehelyett kizárólag a **mezo (2R,3S)-2,3-dibrómbután** keletkezik! **Ok**: az elektrondús π-kötés polarizálja a Br2-t, és egy háromtagú **ciklikus brómóniumion-intermedier** alakul ki, amely egyik oldalról lezárja a két szenet. A visszamaradó `Br⁻` ezért kizárólag a túloldalról (180°-ban, hátulról) tudja felnyitni a gyűrűt → szigorú **anti-addíció**!",
    "example": "`transz-but-2-én + Br2 → 100% mezo-2,3-dibrómbután`; `cisz-but-2-én + Br2 → racém (2R,3R)/(2S,3S)` keverék!",
    "examTip": "Írd le a ciklikus brómóniumion intermedier nevét és szerepét — ez a vizsgakérdés fő kulcsa!",
    "relatedTaskIds": []
  },
  {
    "id": "q-126",
    "index": 126,
    "moduleId": "reakciotipusok",
    "subtopic": "Eliminációs Reakciók",
    "numInSubtopic": 1,
    "question": "Definiálja a β-eliminációs reakciókat. Milyen termék keletkezik elimináció során?",
    "coreIdea": "β-eliminációnál a távozó csoporthoz (α-C) képest szomszédos β-szénatomról eltávozik egy H⁺, és a távozó csoport (X⁻) kilépésével C=C (vagy C≡C) kettős kötés jön létre.",
    "explanation": "A **β-elimináció** során egy molekulából két szomszédos (α és β) atomról egy-egy csoport távozik — tipikusan egy hidrogénatom a β-szénről (bázis hatására) és egy nukleofug távozó csoport (`-Br`, `-Cl`, `-I`, `-OH2⁺`) az α-szénről — miközben az így szabaddá váló elektronpár a két szénatom között **π-kötést** alakít ki. A keletkező főtermék tehát egy **telítetlen vegyület (alkén vagy cikloalkén)** és egy kis kilépő molekula (pl. H2O vagy só + H2O).",
    "example": "`CH3-CHBr-CH2-CH3 + EtO⁻ → CH3-CH=CH-CH3 (Zajcev-főtermék: but-2-én) + EtOH + Br⁻`.",
    "examTip": "Ha többféle β-hidrogén van, emlékezz a **Zajcev-szabályra**: a többet szubsztituált (stabilabb) alkén a főtermék (kivéve nagyon terjedelmes bázisnál)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-127",
    "index": 127,
    "moduleId": "reakciotipusok",
    "subtopic": "Eliminációs Reakciók",
    "numInSubtopic": 2,
    "question": "Hasonlítsa össze az E1 és az E2 eliminációs mechanizmusokat. Melyik reakcióban vesz részt a bázis a sebességmeghatározó lépésben?",
    "coreIdea": "E2 egylépéses, bimolekuláris (v = k[RX][Bázis], a bázis részt vesz a sebességmeghatározó lépésben!); E1 kétlépéses, karbokationon át (v = k[RX], bázis csak a 2. lépésben).",
    "explanation": "**E2 (bimolekuláris elimináció)**: egyetlen összehangolt elemi lépés — a bázis pontosan akkor szakítja le a β-protont (anti-periplanáris állásból), amikor az α-szénről kilép a távozó csoport és kialakul a C=C kötés. Tehát **az E2 reakcióban vesz részt a bázis a sebességmeghatározó (egyetlen!) lépésben** (`v = k[RX][Bázis]`). **E1 (monomolekuláris elimináció)**: kétlépéses — (1) lassú heterolitikus hasadással karbokation képződik (itt még NINCS jelen a bázis, `v = k[RX]`), majd (2) gyors deprotonálás adja az alként.",
    "example": "2-brómbután + erős `NaOEt / EtOH 55 °C` → E2; terc-butil-bromid forralása csak tiszta `EtOH`-ban → E1/SN1.",
    "examTip": "Figyelj a kérdésre: 'Melyikben vesz részt a bázis a sebességmeghatározó lépésben?' → Az **E2**-ben!",
    "relatedTaskIds": []
  },
  {
    "id": "q-128",
    "index": 128,
    "moduleId": "reakciotipusok",
    "subtopic": "Eliminációs Reakciók",
    "numInSubtopic": 3,
    "question": "Magyarázza el az E1 mechanizmust. Mi a karbokation intermedier szerepe, és milyen más reakciótípus versenyez az E1-gyel?",
    "coreIdea": "E1-ben az 1. lassú lépésben sp² karbokation intermedier alakul ki, amit a 2. gyors lépésben bázis deprotonál alkénné; közös karbokationja miatt az SN1 verseng vele.",
    "explanation": "Az **E1 mechanizmus** (monomolekuláris elimináció) kétlépéses: (1) **lassú, sebességmeghatározó lépésként** a távozó csoport leszakad (poláris protikus oldószer segítségével) → síkalkatú **karbokation intermedier** jön létre (`v = k[RX]`); (2) gyors lépésként egy gyenge bázis (gyakran maga az oldószer) eltávolít egy szomszédos β-protont, és bezárul a C=C kötés (Zajcev szerint a stabilabb alkén felé). Mivel pontosan ugyanez a karbokation a kiindulópontja a nukleofil szubsztitúciónak is, az **SN1 reakció folyamatosan verseng az E1-gyel** (hőmérsékletemelés az eliminációnak kedvez).",
    "example": "`(CH3)3C–Br + CH3OH → [(CH3)3C⁺]` → vagy E1 `(CH3)2C=CH2`, vagy SN1 `(CH3)3COCH3`.",
    "examTip": "A két versengő reakció: E1 ⚔ SN1 (közös karbokationból!).",
    "relatedTaskIds": []
  },
  {
    "id": "q-129",
    "index": 129,
    "moduleId": "reakciotipusok",
    "subtopic": "Eliminációs Reakciók",
    "numInSubtopic": 4,
    "question": "Hasonlítsa össze az eliminációs reakciók (E) és a nukleofil szubsztitúciós reakciók (SN) közötti versengést. Milyen tényezők (pl. hőmérséklet, bázis/nukleofil erőssége) befolyásolják, hogy melyik termék dominál?",
    "coreIdea": "Alacsony T, kis térigényű jó nukleofil (HS⁻, CN⁻, I⁻) + 1° szubsztrát = SN2; magas T, erős/terjedelmes bázis (t-BuO⁻, OH⁻/MeOH hővel) = E2; 3° + gyenge protikus = SN1/E1.",
    "explanation": "Az **SN és E reakciók versengését** négy fő tényező dönti el: (1) **Hőmérséklet**: emelése mindig az **eliminációnak (E)** kedvez (több részecske keletkezik, kedvezőbb entrópia `TΔS`); (2) **Reagens jellege (bázicitás vs nukleofilitás és térigény)**: gyenge bázis, de jó polarizálható nukleofil (`I⁻`, `HS⁻`, `CN⁻`) az **SN2** felé tol; erős, pláne nagy térigényű bázis (`t-BuO⁻`, koncentrált `EtO⁻` vagy `OH⁻` hővel) az **E2** felé tol; (3) **Szubsztrát rendűsége**: metil/primer inkább SN2 (hacsak nem t-BuO⁻ a bázis!), szekunder versengő, tercier erős bázissal tiszta E2, gyenge oldószerrel SN1/E1 elegy.",
    "example": "1-brómbután + CH3O⁻ → főleg SN2 éter; 1-brómbután + t-BuO⁻ → főleg E2 but-1-én! (11gy, 21. dia).",
    "examTip": "Hőmérséklet növelése = több elimináció (ΔS > 0); terjedelmes bázis = E2!",
    "relatedTaskIds": []
  },
  {
    "id": "q-130",
    "index": 130,
    "moduleId": "reakciotipusok",
    "subtopic": "Kinetikai vs. Termodinamikai Kontroll",
    "numInSubtopic": 1,
    "question": "Magyarázza el, mi a különbség a kinetikai kontroll és a termodinamikai kontroll között a reakciótermékek stabilitása és az aktiválási energia alapján.",
    "coreIdea": "Kinetikai kontrollnál az alacsonyabb Ea-jú, gyorsabban keletkező termék; termodinamikai kontrollnál az alacsonyabb szabadentalpiájú, stabilabb termék dominál.",
    "explanation": "Ha két lehetséges termék verseng: a **kinetikai kontroll** azt jelenti, hogy a reakció sebessége dönt — az a termék alakul ki nagy többségben, amelyikhez vezető átmeneti állapot energiája (**aktiválási energia, Ea**) alacsonyabb, függetlenül attól, hogy maga a termék mennyire stabil. A **termodinamikai kontroll** esetén a reakciótermékek relatív stabilitása (**ΔG° szabadentalpia**) dönt: a mélyebb energiájú, stabilabb termék halmozódik fel az egyensúlyban.",
    "example": "Alacsony T (pl. −80 °C) = kinetikai termék nyer; magas T (+40 °C) = termodinamikai termék nyer.",
    "examTip": "Pontos megkülönböztetés: kinetikai = TS magassága (Ea); termodinamikus = termékvölgy mélysége (ΔG°).",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-131",
    "index": 131,
    "moduleId": "reakciotipusok",
    "subtopic": "Kinetikai vs. Termodinamikai Kontroll",
    "numInSubtopic": 2,
    "question": "Ismertesse a butadién HCl-val való addíciójának példáján keresztül a kinetikai kontroll és a termodinamikai kontroll fogalmát. Mutassa be, melyik termék (1,2- vagy 1,4-addíció) a kinetikus termék, és miért keletkezik gyorsabban.",
    "coreIdea": "Buta-1,3-dién + HCl esetén −80 °C-on a kinetikus 1,2-addíciós termék (3-klórbut-1-én) keletkezik gyorsabban (kisebb Ea a közelítő hatás / stabilabb szekunder karbokation jelleg miatt).",
    "explanation": "A buta-1,3-dién HCl-dal való protonálása után egy rezonanciastabilizált allil-karbokation (`CH3–CH=CH–CH2⁺ ↔ CH3–CH⁺–CH=CH2`) jön létre. A `Cl⁻` két helyen támadhat: C2-n (**1,2-addíció**, terméke 3-klórbut-1-én) vagy C4-en (**1,4-addíció**, terméke 1-klórbut-2-én). Alacsony hőmérsékleten (`−80 °C`, kinetikai kontroll) az **1,2-termék a kinetikus termék**, mert gyorsabban képződik: egyrészt a szekunder C2 nagyobb részleges pozitív töltést visel a stabilabb rezonancia-hozzájárulás és kisebb Ea miatt, másrészt a H⁺-tól kilépett Cl⁻ azonnal mellette helyezkedik el (közelségi hatás).",
    "example": "−80 °C-on kb. 80% 1,2-termék és 20% 1,4-termék keletkezik.",
    "examTip": "Vigyázz: az 1,2-termék gyorsabb (kisebb Ea), az 1,4-termék stabilabb (két alkil szubsztituens a C=C-n)!",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-132",
    "index": 132,
    "moduleId": "reakciotipusok",
    "subtopic": "Kinetikai vs. Termodinamikai Kontroll",
    "numInSubtopic": 3,
    "question": "Mi a feltétele annak, hogy a reakció termékeloszlását a termodinamikai kontroll határozza meg? Milyen körülmények kedveznek a termodinamikai terméknek és miért?",
    "coreIdea": "Termodinamikai kontrollhoz az szükséges, hogy a termékek képződése reverzibilis legyen — ehhez magasabb hőmérséklet és hosszabb reakcióidő kell az egyensúly beállásához.",
    "explanation": "A termodinamikai kontroll csak akkor tud érvényesülni, ha a kezdetben gyorsabban létrejött kinetikus termék képes visszaalakulni a közös köztitermékké (visszalépés az energiagáton), így újra eloszolva a két útvonal között. Ennek kísérleti feltétele a **magasabb hőmérséklet** (hogy a részecskék termikus energiája elegendő legyen a vissza-Ea leküzdéséhez) és a **elegendő reakcióidő**, amíg beáll a valódi **termodinamikai egyensúly**. Ekkor a nagyobb stabilitású (alacsonyabb ΔG°-ú) termék aránya halmozódik fel.",
    "example": "Ha a −80 °C-on kapott 1,2-brómbutént +40 °C-ra melegítjük, az allil-kationon át egyensúlyba áll és ~80% 1,4-termékké alakul.",
    "examTip": "Kulcsszavak: **reverzibilitás**, **magasabb hőmérséklet**, **elegendő idő az egyensúly beállásához**!",
    "relatedTaskIds": [
      "zh-17"
    ]
  },
  {
    "id": "q-133",
    "index": 133,
    "moduleId": "spektroszkopia",
    "subtopic": "UV-Vis Spektroszkópia és Elektronátmenetek",
    "numInSubtopic": 1,
    "question": "Magyarázza el, mi a kromofór és auxokróm csoport szerepe az UV/Vis spektroszkópiában, és hogyan változtatják meg az abszorpciós helyet és intenzitást.",
    "coreIdea": "Kromofór = az UV/Vis fényt elnyelő telítetlen csoport (C=C, C=O, aromás); Auxokróm = nemkötő elektronpáros szubsztituens (–OH, –NH2), amely növeli a λmax-ot és az elnyelés erősségét.",
    "explanation": "Az UV-Vis spektroszkópiában **kromofórnak** nevezzük a molekula azon kovalensen telítetlen vagy nemkötő páros szerkezeti egységét, amely képes `π→π*` vagy `n→π*` elektronátmenettel elnyelni a 200–800 nm-es fényt. Az **auxokróm csoport** (`-OH`, `-OR`, `-NH2`, `-SH`) önmagában ebben a tartományban nem nyel el, de közvetlenül a kromofórhoz kapcsolódva nemkötő elektronpárjával kiterjeszti a konjugációt → lecsökkenti a HOMO–LUMO különbséget, ezáltal **hosszabb hullámhossz felé tolja az elnyelést (batokróm eltolódás)** és **megnöveli az abszorpciós intenzitást (hiperkróm hatás)**.",
    "example": "Benzol (λmax 255 nm, ε=200) → Anilin (`-NH2` auxokróm: 280 nm, ε=1430!).",
    "examTip": "Add meg mindkét hatást az auxokrómnál: hely (batokróm = nagyobb λ) ÉS intenzitás (hiperkróm = nagyobb ε)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-134",
    "index": 134,
    "moduleId": "spektroszkopia",
    "subtopic": "UV-Vis Spektroszkópia és Elektronátmenetek",
    "numInSubtopic": 2,
    "question": "Magyarázza el a konjugáció kiterjedésének hatását a molekulák UV-Vis spektrumára. Hogyan változik a HOMO és LUMO pályák energiakülönbsége a konjugáció növelésével, és ennek mi a következménye a λmax értékére nézve?",
    "coreIdea": "Növekvő konjugációval a HOMO energia emelkedik, a LUMO süllyed → ΔE(HOMO–LUMO) csökken → a λmax nagyobb hullámhossz felé tolódik (batokróm eltolódás).",
    "explanation": "Ahogy növeljük a konjugált kettős kötések számát, az egymással átfedő pz pályákból egyre több közel eső energiaszintű molekulapálya képződik. Ezért a legmagasabb betöltött (**HOMO**) és a legalacsonyabb üres (**LUMO**) pálya közötti **ΔE energiakülönbség folyamatosan csökken**. Mivel a foton energiája fordítottan arányos a hullámhosszal (`ΔE = h·c / λ`), a kisebb energiaátmenet miatt a **`λmax` egyre nagyobb hullámhossz felé tolódik** (kb. 7–8 konjugált C=C felett kilép a 400 nm-es látható fénybe!).",
    "example": "Etén (171 nm) < buta-1,3-dién (217 nm) < 1,3,5-hexatrién (258 nm) < karotinoidok (>450 nm, színes!).",
    "examTip": "Mindig írd le a `λ = h·c / ΔE` összefüggést — ez teszi logikussá, miért nő a λmax!",
    "relatedTaskIds": []
  },
  {
    "id": "q-135",
    "index": 135,
    "moduleId": "spektroszkopia",
    "subtopic": "UV-Vis Spektroszkópia és Elektronátmenetek",
    "numInSubtopic": 3,
    "question": "Definiálja a batokróm és a hipszokróm eltolódást. Mutassa be, hogyan befolyásolja az auxokróm csoport (pl. -OH) a kromofór abszorpciós helyét és intenzitását.",
    "coreIdea": "Batokróm = vöröseltolódás (nagyobb λ felé); Hipszokróm = kékeltolódás (rövidebb λ felé). Auxokróm (-OH) mind a λmax-ot (batokróm), mind az intenzitást (hiperkróm) növeli.",
    "explanation": "**Batokróm eltolódás**: az abszorpciós maximum eltolódása **nagyobb hullámhossz (kisebb energia)** irányába (pl. konjugáció bővítése, pH-val deprotonált auxokróm). **Hipszokróm eltolódás**: eltolódás **rövidebb hullámhossz (nagyobb energia)** irányába (pl. anilin protonálása savval, mert az `-NH3⁺`-on eltűnik a nemkötő elektronpár!). Az **auxokróm csoport** (`-OH`, `-OCH3`, `-NH2`) szabad elektronpárja bekapcsolódik a kromofór π-rendszerébe, emelve a HOMO szintet → így **batokróm** és **hiperkróm** (intenzitásnövelő) eltolódást okoz.",
    "example": "Fenol vízben 270 nm → NaOH hozzáadásával fenolát-anion (`-O⁻`, erősebb auxokróm!) → 287 nm és magasabb abszorbancia; Anilin (280 nm) + H⁺ → anilíniumion (254 nm, hipszokróm!).",
    "examTip": "Nagyszerű kontraszt a vizsgára: fenol + lúg = batokróm; anilin + sav = hipszokróm!",
    "relatedTaskIds": []
  },
  {
    "id": "q-136",
    "index": 136,
    "moduleId": "spektroszkopia",
    "subtopic": "UV-Vis Spektroszkópia és Elektronátmenetek",
    "numInSubtopic": 4,
    "question": "Magyarázza el, miért érdemes UV-Vis spektrofotométert használni HPLC-detektorként. Mi a folyadékkromatográfia és a spektroszkópia kapcsolatának célja?",
    "coreIdea": "A HPLC elválasztja a keverék komponenseit (időbeli szeparáció), az UV-Vis detektor pedig nagy érzékenységgel és szelektíven kimutatja sőt spektrummal azonosítja az eluálódó anyagokat.",
    "explanation": "A folyadékkromatográfia (**HPLC**) és az **UV-Vis spektrofotométer** (különösen a diódasoros DAD) összekapcsolásának célja az összetett elegyek elválasztása és azonnali detektálása: a kromatográf oszlopán retenciós idő szerint szétválnak az egyes komponensek, majd az áramló mobilfázison áthaladva a kromofórt tartalmazó molekulák jellegzetes hullámhosszon fényt nyelnek el (Lambert–Beer törvény szerint az abszorbancia arányos a koncentrációval → pontos **mennyiségi meghatározás**), míg a felvett teljes UV-Vis spektrum segít a komponens **minőségi azonosításában** is.",
    "example": "Gyógyszerhatásosság- és szennyezővizsgálatban egy 5 komponensű tabletta-kivonat egyszerre szeparálható és mennyiségileg mérhető HPLC-DAD-dal.",
    "examTip": "Nevezd meg külön a HPLC szerepét (elválasztás) és az UV-Vis detektorét (érzékeny mennyiségi + kromofór-szelektív minőségi mérés)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-137",
    "index": 137,
    "moduleId": "spektroszkopia",
    "subtopic": "IR Spektroszkópia és Vibrációs Átmenetek",
    "numInSubtopic": 1,
    "question": "Magyarázza el az IR-spektrum kialakulását. Milyen mozgásformákat gerjeszt az infravörös sugárzás? Miért ábrázoljuk rendszerint a transzmittanciát a hullámszám (cm-1) függvényében?",
    "coreIdea": "Az IR sugárzás dipólusmomentum-változással járó kötésrezgéseket (nyújtási és hajlítási) gerjeszt; a transzmittanciát (%) a hullámszám (cm⁻¹) függvényében ábrázoljuk.",
    "explanation": "Infravörös fény elnyelésekor a molekulák energiája **vibrációs (rezgési)** és kísérő rotációs átmeneteket végez: gerjesztődnek a kémiai kötések **vegyértékrezgései** (kötéshossz változik) és **deformációs rezgései** (kötésszög változik), ha közben **változik a molekula dipólusmomentuma**. A spektrum x-tengelyén rendszerint a **hullámszámot (`ν̃ = 1/λ`, cm⁻¹)** használjuk (4000 → 400 cm⁻¹), mert közvetlenül arányos a rezgési energiával (`E = h·c·ν̃`); az y-tengelyen pedig a **transzmittanciát (%)**, ami az átengedett fényt mutatja (így a sávok lefelé mutató csúcsokként látszanak).",
    "example": "O–H nyújtás ~3300 cm⁻¹; C=O ~1715 cm⁻¹; C≡N ~2250 cm⁻¹; homonukleáris N2 nem IR-aktív.",
    "examTip": "Említsd a **dipólusmomentum-változás** feltételét is a mozgásformák mellett!",
    "relatedTaskIds": []
  },
  {
    "id": "q-138",
    "index": 138,
    "moduleId": "spektroszkopia",
    "subtopic": "IR Spektroszkópia és Vibrációs Átmenetek",
    "numInSubtopic": 2,
    "question": "Ismertesse a csoportrezgések és az ujjlenyomat-tartomány (1300-800 cm-1) közötti különbséget az IR-spektrumban. Melyik tartomány segít a funkciós csoportok azonosításában?",
    "coreIdea": "A csoportrezgési tartomány (4000–1300 cm⁻¹) egyedi kötések rezgéseiből mutatja a funkciós csoportokat; az ujjlenyomat-tartomány (1300–800 cm⁻¹) a teljes váz egyedi mintázata.",
    "explanation": "**Csoportrezgési tartomány (~4000–1300 cm⁻¹)**: főként kéttagú vagy könnyű atomot hordozó funkciós csoportok lokalizált nyújtási rezgései jelennek meg itt (O–H/N–H ~3300, C–H ~2900, C≡N ~2250, C=O ~1720 cm⁻¹). Mivel ezek közel függetlenek a molekula többi részétől, **ez segít közvetlenül a funkciós csoportok azonosításában!** **Ujjlenyomat-tartomány (~1300–800 cm⁻¹)**: itt az egész szénváz összekapcsolt C–C, C–O nyújtásai és hajlító rezgései sűrűn egymásra hatnak — funkciós csoportra kevésbé olvasható le, de ujjlenyomatként megkülönböztet két hasonló izomert.",
    "example": "Propan-1-ol vs propan-2-ol: mindkettőben ~3300 cm⁻¹-nél ül az O–H sáv, de 1300–800 cm⁻¹ között teljesen eltér a spektrumuk!",
    "examTip": "A kérdés két része: (1) mi a különbség, (2) melyik azonosítja a funkciós csoportokat → a csoportrezgések tartománya (>1300 cm⁻¹)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-139",
    "index": 139,
    "moduleId": "spektroszkopia",
    "subtopic": "Tömegspektrometria (MS)",
    "numInSubtopic": 1,
    "question": "Definiálja a tömegspektrometria (MS) alapelvét. Milyen fő részekből áll egy tömegspektrométer készülék?",
    "coreIdea": "Az MS a vizsgált molekulából ionokat képez nagyvákuumban, majd elektromos/mágneses térrel fajlagos tömegük (m/z) szerint szétválasztja és detektálja őket.",
    "explanation": "A **tömegspektrometria (MS)** alapelve, hogy a semleges molekulákat ionizáljuk, majd az ionokat vákuumban (`~10⁻⁵ Pa`) **tömeg/töltés arányuk (`m/z`)** alapján szeparáljuk és számoljuk — eredménye az intenzitás vs `m/z` vonaldiagram. Egy tömegspektrométer **öt fő egységből** áll (MolVil_22, 38. dia): (1) **mintabeviteli rendszer** (direkt, GC, HPLC), (2) **ionforrás** (EI, CI, ESI, MALDI), (3) **tömeganalizátor** (mágneses/kettős fókuszálású, TOF, kvadrupól, ioncsapda, FT-MS), (4) **detektor** (elektronsokszorozó, szcintillációs számláló) és (5) **adatfeldolgozó/vákuumrendszer**.",
    "example": "EI-ben `M + e⁻ → M•⁺ + 2 e⁻` keletkezik, majd mágneses vagy kvadrupól mező szelektálja az ionokat m/z szerint.",
    "examTip": "Nevezd meg mind a 4–5 műszerfőrészt pontosan!",
    "relatedTaskIds": []
  },
  {
    "id": "q-140",
    "index": 140,
    "moduleId": "spektroszkopia",
    "subtopic": "Tömegspektrometria (MS)",
    "numInSubtopic": 2,
    "question": "Hasonlítsa össze a lágy (pl. ESI, MALDI) és a kemény (pl. EI) ionizációs módszereket. Melyik módszer eredményez jelentős fragmentációt, és melyiket használják inkább biológiai makromolekulák (pl. fehérjék) vizsgálatára?",
    "coreIdea": "Kemény (EI, ~70 eV) ionizáció erős fragmentációt okoz (jó kis molekulák ujjlenyomatához); lágy (ESI, MALDI) alig fragmentál (ideális fehérjékhez, makromolekulákhoz).",
    "explanation": "**Kemény ionizáció (EI – elektronütközéses)**: gázfázisban ~70 eV-os nagyenergiájú elektronokkal bombázzuk a molekulát; mivel ez jóval meghaladja a ~8–12 eV-os kötés-/ionizációs energiát, a keletkező `M•⁺` gyökkation erősen **fragmentálódik** (jelgazdag spektrum, néha az M⁺ teljesen el is tűnik!). Kis illékony szerves molekulák szerkezetfelderítésére használjuk. **Lágy ionizáció (ESI – elektroporlasztás, MALDI – lézerdeszorpció)**: alig ad át fölös belső energiát, ezért szinte sértetlen kvázimolekulaionokat (`[M+H]⁺`, `[M+nH]ⁿ⁺`) hoz létre. Hőérzékeny **biológiai makromolekulák (fehérjék, peptidek, nukleinsavak, 200 kDa felett is)** vizsgálatára ideális!",
    "example": "2-metilbután-1-al EI-spektruma tele van töredékcsúccsal (m/z 57, 41, 29); egy 50 kDa fehérje ESI-MS-e sértetlen ioncsoportokat ad.",
    "examTip": "Említsd a 2002-es Nobel-díjas ESI és MALDI párost a makromolekulákhoz!",
    "relatedTaskIds": []
  },
  {
    "id": "q-141",
    "index": 141,
    "moduleId": "spektroszkopia",
    "subtopic": "Tömegspektrometria (MS)",
    "numInSubtopic": 3,
    "question": "Definiálja a molekulaiont (M+) és a töredékiont (m+). Mi az ionizációs energia és a megjelenési energia közötti különbség?",
    "coreIdea": "M⁺ = 1 elektron leadásával kapott teljes tömegű gyökkation; m⁺ = belőle hasadással képződött töredékion. Ionizációs energia (M⁺-hoz) < megjelenési energia (m⁺-hoz).",
    "explanation": "**Molekulaion (`M•⁺`)**: a vizsgált semleges molekulából egy elektron eltávolításával keletkező, egyszeres pozitív töltésű gyökkation, amely még hordozza a teljes molekula tömegét (`M`). **Töredékion (`m⁺`)**: a nagy belső energiájú molekulaion kémiai kötéseinek elhasadásával vagy átrendeződésével keletkező kisebb `m/z`-jű ion. **Különbség**: az **ionizációs energia** (`~8–12 eV`) az a minimum energia, ami az `M → M•⁺ + e⁻` folyamat beindításához kell; a **megjelenési energia** mindig ennél nagyobb, mert már nemcsak az ionizációhoz, hanem az adott kémiai kötés elhasításához és a `m⁺` töredékion detektálható megjelenéséhez is elég energiát kell közölni.",
    "example": "Metán: IE ≈ 12,6 eV (`CH4•⁺` megjelenése), `CH3⁺` töredékion megjelenési energiája ≈ 14,3 eV.",
    "examTip": "Figyelj az egyértelmű különbségre: megjelenési energia > ionizációs energia a kötésbontási igény miatt!",
    "relatedTaskIds": []
  },
  {
    "id": "q-142",
    "index": 142,
    "moduleId": "spektroszkopia",
    "subtopic": "Tömegspektrometria (MS)",
    "numInSubtopic": 4,
    "question": "Magyarázza el az izotópcsúcsok szerepét a molekulaszerkezet meghatározásában. Mely atomok jelenlétére utalhat a jellegzetes izotópintenzitás-arány?",
    "coreIdea": "A jellegzetes M / M+2 (vagy M+1) izotópcsúcs-arányok azonnal felfedik bizonyos elemek (Cl 3:1, Br 1:1, C 1,1% M+1) jelenlétét és pontos számát.",
    "explanation": "Mivel a természetben a legtöbb elem több stabil izotópból áll, egy molekula különböző tömegszámú változatai egymástól 1 vagy 2 m/z egységre külön izotópcsúcsokat adnak. Ezek intenzitásaránya ujjlenyomatként azonosítja a heteroatomokat: (1) **Klór (Cl)**: `³⁵Cl : ³⁷Cl ≈ 75,8% : 24,2%` → **`M : M+2 ≈ 3 : 1`** intenzitásarány; (2) **Bróm (Br)**: `⁷⁹Br : ⁸¹Br ≈ 50,7% : 49,3%` → jellegzetes **`M : M+2 ≈ 1 : 1`** ikercsúcs; (3) **Kén (S)**: `³⁴S ≈ 4,2%` látható M+2-t ad; (4) **Szén (¹³C)**: `1,1%` minden C-atomra → az `M+1` csúcsból becsülhető a C-atomok száma!",
    "example": "1-brómbután: `m/z = 136` és `m/z = 138` közel azonos magasságú (1:1) ikercsúcsa azonnal jelzi a brómot!",
    "examTip": "Cl (3:1) és Br (1:1) M+2 izotóparányát álmodból felkeltve is tudni kell!",
    "relatedTaskIds": []
  },
  {
    "id": "q-143",
    "index": 143,
    "moduleId": "spektroszkopia",
    "subtopic": "Tömegspektrometria (MS)",
    "numInSubtopic": 5,
    "question": "Ismertesse a kettős fókuszálású mágneses analizátor működési elvét. Mi a jelentősége a nagy felbontóképességnek (HRMS) a pontos összegképlet meghatározásánál, figyelembe véve az izotópok eltérő pontos tömegét?",
    "coreIdea": "Kettős fókuszálású HRMS-ben az elektromos (E) és mágneses (B) szektor egyszerre fókuszál sebességre és irányra; így az izotópok pontos tömegdefektusából 4 tizedesre adja az összegképletet.",
    "explanation": "Az egyszerű mágneses szektor `m/z = r²B² / (2U)` elven választ el, de az ionforrásból eltérő kinetikus energiájú ionok kiszélesítik a jelet (kis felbontás `R_s ~ 1000–2000`). A **kettős fókuszálású analizátor** egy elektrosztatikus (E) szektorral először szűri a kinetikus energiát/sebességet, majd a mágneses szektorral (B) fókuszál irányra → a felbontóképesség **`R_s > 10⁴–10⁵`** értékre ugrik (**HRMS**). Mivel a ¹²C tömege pontosan `12,0000 Da`, míg pl. ¹H = `1,007825`, ¹⁴N = `14,00307`, ¹⁶O = `15,99491`, az azonos kerekített tömegű molekulák pontos tömege különbözik — így HRMS-sel egyértelműen kiszámítható a pontos **elemi összegképlet**!",
    "example": "Nominálisan mind `m/z = 28` vagy `30`, de HRMS-sel külön válik a `CO` (27,9949), `N2` (28,0061) és `C2H4` (28,0313) — MolVil_22, 52. dia!",
    "examTip": "Említsd mind az E + B kettős szektor elvét, mind a pontos atomtömegekből (tömegdefektus) adódó összegképlet-meghatározást!",
    "relatedTaskIds": []
  },
  {
    "id": "q-144",
    "index": 144,
    "moduleId": "spektroszkopia",
    "subtopic": "Tömegspektrometria (MS)",
    "numInSubtopic": 6,
    "question": "Ismertesse a fragmentációs mechanizmusokat, általánosságban bemutatva, hogy milyen fő ionokat kapunk ezek eredményeként?",
    "coreIdea": "Az EI-ben gerjesztett M•⁺ kötései a leggyengébb helyeken hasadnak (szigma/α-hasadás, H-átrendeződés), egy stabilis kationt (m⁺, ez detektálható!) és egy semleges gyököt vagy molekulát adva.",
    "explanation": "A nagy energiájú `M•⁺` gyökkation többféle karakterisztikus **fragmentációs mechanizmussal** esik szét alacsonyabb energiájú darabokra: (1) **Egyszerű kötés-hasadás / α-hasadás**: páros elektronú, rezonancia- vagy induktíve stabilizált kation (`m⁺`) és semleges gyök keletkezik (`M•⁺ → m⁺ + R•`, pl. oxigén melletti α-hasadásnál aciliumion `R-C≡O⁺`); (2) **Átrendeződések** (pl. McLafferty-átrendeződés karboniloknál): γ-H átadásával egy neutrális molekula (`pl. etén, M−28`) és egy új páratlan elektronú gyökkation (`m•⁺`) képződik. Csak a **pozitív töltésű ionokat** detektálja a készülék!",
    "example": "2-metilbután-1-al (M=86): α-hasadással `m/z=29 (CHO⁺)` és `m/z=57`, McLafferty-átrendeződéssel `m/z=58` keletkezik (MolVil_22, 56–57. dia).",
    "examTip": "Fontos szabály: minden egyszeres hasadásnál az M•⁺-ból 1 ion (látható!) és 1 semleges gyök (láthatatlan!) jön létre.",
    "relatedTaskIds": []
  },
  {
    "id": "q-145",
    "index": 145,
    "moduleId": "spektroszkopia",
    "subtopic": "Tömegspektrometria (MS)",
    "numInSubtopic": 7,
    "question": "Definiálja a báziscsúcsot a tömegspektrumban. Mi a jelentősége a tömegspektrum azon fragmenseinek (pl. m/z = 41, 77), amelyek stabilis ionokat képviselnek?",
    "coreIdea": "Báziscsúcs = a tömegspektrum legmagasabb (100%-osnak vett) csúcsa; az m/z = 41, 77 stb. intenzív töredékek azért erősek, mert különösen stabil kationok (allil, fenil) keletkeznek.",
    "explanation": "A **báziscsúcs** a tömegspektrum **legnagyobb intenzitású ionja**, amelynek magasságához (100%) viszonyítják az összes többi csúcs relatív intenzitását. A spektrumban különösen kiemelkedő fragmentációs csúcsok azért keletkeznek nagy hozammal, mert **stabilis kationokat** (alacsonyabb képződési aktiválási energiájú szerkezeti egységeket) képviselnek: pl. **`m/z = 41`** (`C3H5⁺`, rezonanciastabilizált allilkation), **`m/z = 77`** (`C6H5⁺`, fenilkation, aromás gyűrű jelenlétét jelzi!), **`m/z = 57`** (`C4H9⁺` terc-butil-kation), **`m/z = 91`** (`C7H7⁺`, aromás tropiliumkation).",
    "example": "Benzilszármazékok spektrumában szinte mindig óriási báziscsúcs az `m/z = 91` tropiliumkation vagy az `m/z = 77` fenilkation!",
    "examTip": "Mindig különböztesd meg a báziscsúcsot (legnagyobb intenzitású csúcs = 100%) a molekulaiontól (legnagyobb tömegű M⁺ csúcs)!",
    "relatedTaskIds": []
  },
  {
    "id": "q-146",
    "index": 146,
    "moduleId": "spektroszkopia",
    "subtopic": "Az NMR Fizikai Alapjai és Működése",
    "numInSubtopic": 1,
    "question": "Melyik atommagok tekinthetők NMR-aktívnak? Milyen feltételnek kell megfelelnie a mag spin kvantumszámnak (I) ahhoz, hogy a mag NMR-aktív legyen?",
    "coreIdea": "Csak azok az atommagok NMR-aktívak, amelyek magspin-kvantumszáma nem nulla (I ≠ 0, például I = 1/2 az ¹H, ¹³C, ¹⁹F, ³¹P magoknál); a ¹²C és ¹⁶O I = 0 miatt NMR-inaktív.",
    "explanation": "Egy atommag csak akkor léphet kölcsönhatásba a külső mágneses térrel (rendelkezik mágneses momentummal `μ = γ·I·ħ`), ha a **magspin-kvantumszáma I ≠ 0** (I értéke lehet egész vagy félegész: `1/2, 1, 3/2...`, páros-páros atommagoknál — mint ¹²C, ¹⁶O — a protonok és neutronok spinje kioltja egymást, így `I = 0`, nincs NMR jel!). A nagy felbontású szerves spektroszkópiában a legkedvezőbbek az **`I = 1/2`** spinű magok: **¹H, ¹³C, ¹⁹F, ³¹P**, mert nincsenek kvadrupól-kiszélesedő jeleik.",
    "example": "¹H (I=1/2, aktív), ¹³C (I=1/2, aktív), ¹²C (I=0, INAKTÍV!), ¹⁴N (I=1, aktív de széles).",
    "examTip": "Nevezd meg az ¹²C és ¹⁶O I = 0-s példáját — pontosan emiatt kell a ¹³C izotóp a szén-NMR-hez!",
    "relatedTaskIds": [
      "zh-19"
    ]
  },
  {
    "id": "q-147",
    "index": 147,
    "moduleId": "spektroszkopia",
    "subtopic": "Az NMR Fizikai Alapjai és Működése",
    "numInSubtopic": 2,
    "question": "Ismertesse az NMR spektroszkópia fizikai alapját. Mutassa be a magspinnel rendelkező atommagok viselkedését, amikor külső mágneses teret (B0) kapcsolunk be, és magyarázza el, mi történik a változó mágneses tér hatására.",
    "coreIdea": "B0 térben az I ≠ 0 magok mágneses momentumai iránykvantálódnak (α/β szintek, Larmor-precesszió); a B1 RF-tér kiegyenlíti a betöltöttséget és fáziskohereciát kelt → FID → spektrum.",
    "explanation": "Külső mágneses tér nélkül a magspinek irányai véletlenszerűek, energiájuk azonos. Amikor erős **B0** külső állandó mágneses teret kapcsolunk be: (1) a `I = 1/2` magok **iránykvantálódnak** `2I+1 = 2` diszkrét energiaszintre (`α` a térrel párhuzamos, alacsonyabb E; `β` ellentétes, magasabb E), amelyek energiatávolsága `ΔE = hν = γ·ħ·B0`, miközben a B0 tengely körül Larmor-precessziót végeznek. (2) Ezután egy B0-ra merőleges, pontosan az átmenet frekvenciájú változó rádiófrekvenciás (**B1 RF**) impulzust sugárzunk be: ez **kiegyenlíti a két szint betöltöttségét** és **fáziskoherenciát** hoz létre a precesszáló magok közt, majd az eredeti állapotba való relaxáció közben indukált feszültséget (FID) Fourier-transzformációval spektrummá alakítjuk.",
    "example": "4,7 T térben az ¹H rezonanciafrekvenciája 200 MHz; 9,4 T térben 400 MHz.",
    "examTip": "A MolVil_23 13–15. diáinak pontos két kulcskifejezése a B1 hatásánál: 'betöltöttséget kiegyenlíti + fáziskoherenciát alakít ki'!",
    "relatedTaskIds": [
      "zh-19"
    ]
  },
  {
    "id": "q-148",
    "index": 148,
    "moduleId": "spektroszkopia",
    "subtopic": "Az NMR Fizikai Alapjai és Működése",
    "numInSubtopic": 3,
    "question": "Magyarázza el, hogyan függ az NMR érzékenysége a mágneses térerősségtől (B0).",
    "coreIdea": "Az NMR érzékenysége erősen nő a B0 növelésével, mert nő a két spinállapot közti ΔE különbség és ezzel a Boltzmann-eloszlás szerinti alsó szint túlsúlya (ΔN).",
    "explanation": "Az NMR-mérés nettó jele az alacsonyabb (`α`) és magasabb (`β`) energiaszintet elfoglaló magok **betöltöttség-különbségéből (`ΔN = N_α − N_β`)** származik. Mivel az energiakülönbség rádiófrekvenciás tartományban pici, a Boltzmann-eloszlás szerint alig néhány ppm a többlet az α szinten — ezért az NMR alapból kevésbé érzékeny az UV/IR-nél. Ahogy növeljük a külső **`B0`** mágneses térerősséget, **`ΔE = γ·ħ·B0` arányosan nő**, megnő a betöltöttség-különbség (`ΔN ∝ B0`), így az **érzékenység (jel/zaj arány)** és a kémiai eltolódás felbontása is jelentősen javul (`∝ B0^(3/2)`).",
    "example": "600 MHz-es (14,1 T) spektrométer jóval érzékenyebb és élesebb felbontású egy 60 MHz-esnél (1,41 T).",
    "examTip": "Írd le mind a `ΔE ∝ B0` kapcsolatot, mind a Boltzmann-betöltöttség-különbség növekedését!",
    "relatedTaskIds": [
      "zh-19"
    ]
  },
  {
    "id": "q-149",
    "index": 149,
    "moduleId": "spektroszkopia",
    "subtopic": "Kémiai Eltolódás (δ) és Árnyékolás",
    "numInSubtopic": 1,
    "question": "Definiálja a kémiai árnyékolás jelenségét. Magyarázza el, hogyan hoz létre az elektronfelhő mozgása a külső mágneses térrel ellentétes irányú indukált mágneses teret a mag környezetében.",
    "coreIdea": "Kémiai árnyékolás = a külső B0 tér hatására a magot körülvevő elektronfelhő ellentétes irányú indukált mágneses teret kelt, így csökkenti a mag által érzékelt effektív teret.",
    "explanation": "Egy molekula atommagjai nem csupaszok, hanem mozgó **elektronfelhő** veszi körül őket. A külső állandó `B0` mágneses tér hatására ezek a töltött elektronok cirkuláló mozgásba (Lenz-törvény szerinti diamágneses áramlásba) jönnek, ami egy **`B0`-lal ellentétes irányú indukált másodlagos mágneses teret (`Bind = −σ·B0`)** hoz létre a mag helyén. A mag által ténylegesen érzékelt effektív tér ezért kisebb lesz: **`Beff = B0 − Bind = B0(1 − σ)`**, ahol `σ` az árnyékolási állandó. Minél nagyobb az elektronsűrűség a mag körül, annál erősebb az árnyékolás (kisebb δ ppm).",
    "example": "A TMS-ben a szilícium alacsony elektronegativitása miatt nagy elektronsűrűség veszi körül a metil H-kat → erős árnyékolás (0 ppm).",
    "examTip": "Mindig írd le a Lenz-szerű ellentétes indukált teret (`Beff = B0(1 − σ)`)!",
    "relatedTaskIds": [
      "zh-20"
    ]
  },
  {
    "id": "q-150",
    "index": 150,
    "moduleId": "spektroszkopia",
    "subtopic": "Kémiai Eltolódás (δ) és Árnyékolás",
    "numInSubtopic": 2,
    "question": "Definiálja a kémiai eltolódást (δ). Miért használjuk referenciaként a tetrametil-szilánt (TMS), és miért van a δ értéke ppm egységben megadva?",
    "coreIdea": "δ = (ν_jel − ν_TMS) / ν_0 × 10⁶ (ppm). A TMS minden közönséges protonnál erősebben árnyékolt (0 ppm referenciapont), a ppm pedig műszerfüggetlenné teszi a skálát.",
    "explanation": "**Kémiai eltolódás (`δ`)**: a molekula adott magjának kémiai környezetfüggő rezonanciafrekvencia-eltérése a referenciamolekulától. **Miért TMS (`Si(CH3)4`)?** (1) A szilícium elektronegativitása kisebb a szénénél, így mind a **12 ekvivalens protonja** nagyon erősen árnyékolt — egyetlen éles csúcsot ad 0 ppm-en, és szinte minden szerves vegyület protonja e fölött (pozitív δ) jelenik meg; (2) kémiailag inert, (3) alacsony forráspontú (27 °C), könnyen eltávolítható. **Miért ppm?** Ha az abszolút `ν − ν_TMS` Hz-értéket leosztjuk a spektrométer `ν_0` frekvenciájával (MHz), és megszorozzuk `10⁶`-nal (parts per million), a **`δ` érték teljesen független lesz a műszer mágneses térerősségétől** (200 vs 600 MHz-en is ugyanannyi ppm!).",
    "example": "Kloroform H-je 200 MHz-en 1454 Hz, 600 MHz-en 4362 Hz távol van a TMS-től, de mindkettőben pontosan `δ = 7,27 ppm`.",
    "examTip": "Külön válaszolj mind a TMS előnyeire, mind a ppm műszerfüggetlenségére!",
    "relatedTaskIds": [
      "zh-20"
    ]
  },
  {
    "id": "q-151",
    "index": 151,
    "moduleId": "spektroszkopia",
    "subtopic": "Kémiai Eltolódás (δ) és Árnyékolás",
    "numInSubtopic": 3,
    "question": "Ismertesse a szubsztituensek induktív hatásának (I) szerepét a protonok kémiai eltolódásában. Magyarázza el, hogyan növeli az elektronegatív atom jelenléte a δ értéket.",
    "coreIdea": "Elektronegatív szubsztituens (−I effektussal) elszívja az elektronsűrűséget a szénről és protonjairól → gyengül az árnyékolás → nagyobb Beff → nő a δ ppm értéke.",
    "explanation": "Az atommag körüli elektronfelhő árnyékoló pajzsot ad a külső B0 térrel szemben. Ha a szénatomhoz egy nagy elektronegativitású atom vagy csoport (`-F`, `-OH`, `-Cl`, `-Br`, `-NO2`) kapcsolódik, az **−I (elektronvonzó) induktív effektusával** elhúzza maga felé a σ-kötés elektronpárját, ritkítva az elektronsűrűséget a szomszédos hidrogénatomok körül. Gyengül a maggal ellentétes indukált tér (`σ` csökken = **árnyékolatlanság / deshielding**), a mag nagyobb effektív `Beff` teret érez, ezért nagyobb frekvencián — **nagyobb `δ` (ppm) értéknél** (lefelé a skálán, downfield) rezonál!",
    "example": "`CH4` (0,23 ppm) < `CH3I` (2,16) < `CH3Br` (2,68) < `CH3Cl` (3,05) < `CH3F` (4,26 ppm); ill. `CH3Cl` < `CH2Cl2` (5,3) < `CHCl3` (7,27 ppm).",
    "examTip": "A halogénmetánok sorozata a legjobb és leggyorsabb bizonyíték az −I hatásra!",
    "relatedTaskIds": [
      "zh-20"
    ]
  },
  {
    "id": "q-152",
    "index": 152,
    "moduleId": "spektroszkopia",
    "subtopic": "Kémiai Eltolódás (δ) és Árnyékolás",
    "numInSubtopic": 4,
    "question": "Definiálja az anizotrópiát az NMR-ben. Hasonlítsa össze a benzolgyűrűs (aromás) és a C=C kettős kötésen (olefin) elhelyezkedő protonok kémiai eltolódását. Melyik esetben gyengíti az indukált mágneses tér a B0 teret a protonnál, és melyik esetben erősíti?",
    "coreIdea": "Anizotrópia = irányfüggő mágneses tér többes/aromás kötések elektronfelhőjében. A benzol külső protonjainál az indukált tér ERŐSÍTI a B0-t (~7–8 ppm), az alkénnél gyengébb (~5–6 ppm).",
    "explanation": "**Mágneses anizotrópia**: a π-elektronokat tartalmazó (aromás, olefin, karbonil, acetilén) rendszerekben a külső `B0` mágneses tér irányfüggő, nem gömbszimmetrikus indukált teret gerjeszt. A **benzolgyűrűben** (MolVil_18 9. dia; MolVil_23 23. dia) a 6π elektronban létrejövő diamágneses gyűrűáram mágneses erővonalai a gyűrű belsejében ellentétesek B0-lal (**gyengítik** B0-t → pl. [18]annulén belső H-i negatív ppm!), ám a gyűrű KÜLSŐ oldalán visszafordulva pont **egyirányúak és ERŐSÍTIK `B0`-t**! Mivel a benzol protonjai kívül ülnek, erős árnyékolatlanságot szenvednek (**δ ≈ 7–8 ppm**). A nem aromás **C=C kettős kötés (olefin)** elektronjaiban nincs zárt gyűrűáram, az anizotrópia-erősítés jóval mérsékeltebb (**δ ≈ 5–6 ppm**).",
    "example": "Benzol: `7,27 ppm` (aromás gyűrűáram kívül erősíti B0-t!) vs Etén: `5,25 ppm` vs Etin (`C≡C` H-je a gyengítő kúpban ül → csak `~2,0–2,9 ppm`!).",
    "examTip": "Pontosan így felelj a két kérdésre: benzol külső H-jainál **erősíti** B0-t (7–8 ppm); belső annulén/acetilén tengelyében **gyengíti** B0-t!",
    "relatedTaskIds": [
      "zh-20"
    ]
  },
  {
    "id": "q-153",
    "index": 153,
    "moduleId": "spektroszkopia",
    "subtopic": "Spin-Spin Kölcsönhatás és Jelfelhasadás",
    "numInSubtopic": 1,
    "question": "Definiálja a spin-spin kölcsönhatást (csatolást). Magyarázza el, mi az a csatolási állandó (J), és miért független a J értéke a külső mágneses térerősségtől?",
    "coreIdea": "Spin–spin csatolás = szomszédos (≤3 kötés) magok spinkölcsönhatása kötéseken keresztül, ami jelfelhasadást okoz; J a kötésgeometria állandója, ezért független B0-tól.",
    "explanation": "**Spin–spin kölcsönhatás (csatolás)**: kémiai kötéseken (általában 2–3 kötésen át, kötőelektronokon közvetítve) két nem ekvivalens szomszédos NMR-aktív mag mágneses spinállapota (`α` vagy `β`) gyengén megváltoztatja egymás lokális mágneses terét, ami a jelek finomszerkezetes felhasadását eredményezi. A felhasadt multiplet szomszédos vonalainak távolsága (Hz-ben) a **csatolási állandó (`J`)**. Mivel ez a kölcsönhatás a két atommag belső elektronszerkezetéből és a diéderes kötésgeometriából (Karplus-összefüggés) fakad, semmilyen külső mágnes nem befolyásolja → **`J` (Hz) teljesen független `B0`-tól**!",
    "example": "Etilcsoportban `J = 7 Hz` akkor is, ha 60 MHz-es, és akkor is, ha 600 MHz-es spektrométeren mérjük le.",
    "examTip": "Hangsúlyozd: J értéke belső kölcsönhatás eredménye (elektronokon át!), míg a δ-hoz tartozó Δν függ B0-tól!",
    "relatedTaskIds": [
      "zh-21"
    ]
  },
  {
    "id": "q-154",
    "index": 154,
    "moduleId": "spektroszkopia",
    "subtopic": "Spin-Spin Kölcsönhatás és Jelfelhasadás",
    "numInSubtopic": 2,
    "question": "Mutassa be a Pascal-háromszög szerepét az elsőrendű spektrumok elemzésében. Hogyan adja meg a Pascal-háromszög a multiplet (pl. triplet, kvartett) vonalainak intenzitás-arányait?",
    "coreIdea": "Elsőrendű spektrumban n azonos I=1/2 szomszéd n+1 vonalra hasítja a jelet; a Pascal-háromszög sorai adják meg az arányokat (d 1:1, t 1:2:1, q 1:3:3:1).",
    "explanation": "Ha egy protoncsoportnak `n` darab ekvivalens, vele csatoló (I = 1/2) szomszédos protonja van, azok `2^n` lehetséges spin-kombinációja `n+1` különböző energiaszintet ad — a keletkező **multiplet vonalainak relatív intenzitását** a kombinatorika szerinti **Pascal-háromszög** (`(a+b)^n` binomiális együtthatói) írja le: `n=0` szingulet (`1`); `n=1` dublet (`1:1`); **`n=2` triplet (`1:2:1`)**; **`n=3` kvartett (`1:3:3:1`)**; `n=4` kvintett (`1:4:6:4:1`); `n=5` szextett (`1:5:10:10:5:1`).",
    "example": "1-brómbután: `Br-CH2-` szomszédja 2 H → triplet (`1:2:1`); középső `-CH2-` szomszédja 4 H → kvintett (`1:4:6:4:1`); `-CH3` szomszédja 2 H → triplet (`1:2:1`).",
    "examTip": "Írd fel számszerűen mind a triplet (1:2:1), mind a kvartett (1:3:3:1) arányát!",
    "relatedTaskIds": [
      "zh-21"
    ]
  },
  {
    "id": "q-155",
    "index": 155,
    "moduleId": "spektroszkopia",
    "subtopic": "Spin-Spin Kölcsönhatás és Jelfelhasadás",
    "numInSubtopic": 3,
    "question": "Jellemezze az AX típusú spinrendszert. Magyarázza el, mi az oka annak, ha két kémiailag különböző magcsoport (A és X) jeleinek távolsága (Δν) kicsi a csatolási állandóhoz képest, ami magasabb rendű spektrumot (pl. AB rendszert) eredményez.",
    "coreIdea": "AX rendszerben két csatoló csoport jele messze van egymástól (Δν >> J), így szép szimmetrikus Pascal-multipletet kapunk; ha Δν/J kicsi, kvantummechanikai keveredés (AB, tetőeffektus) lép fel.",
    "explanation": "Az **AX típusú spinrendszer** az ideális **elsőrendű spektrum**: két egymással csatoló, eltérő környezetű mag (A és X) rezonanciafrekvenciájának különbsége (`Δν`, Hz-ben) sokkal nagyobb a csatolási állandónál (**`Δν / J > ~6–10`**). Ekkor a jelek tiszta, szimmetrikus dubletként (1:1) jelennek meg. Ha azonban `Δν` összemérhetővé válik `J`-vel (**`Δν / J` kicsi**, pl. gyenge `B0` mágnesnél vagy hasonló kémiai eltolódásnál), a két spinállapot hullámfüggvénye kvantummechanikailag keveredik → kialakul a **magasabbrendű AB rendszer**: a vonalak intenzitása **tetőeffektussal** a közép felé nő (a külső vonalak összemennek), a frekvenciák eltolódnak, és végül `Δν → 0`-nál **A2** szinguletté olvad össze!",
    "example": "MolVil_23 38–39. dia: 60 MHz-en összekuszált AB/ABX spektrum, ugyanaz a minta 600 MHz-en tiszta AX/AMX elsőrendűvé válik (mert Δν 10×-re nő)!",
    "examTip": "Kulcsfeltétel: **Δν / J arány** dönti el az elsőrendű (AX) vs magasabbrendű (AB) határt!",
    "relatedTaskIds": [
      "zh-21"
    ]
  },
  {
    "id": "q-156",
    "index": 156,
    "moduleId": "spektroszkopia",
    "subtopic": "Spin-Spin Kölcsönhatás és Jelfelhasadás",
    "numInSubtopic": 4,
    "question": "Definiálja a kémiailag ekvivalens magok fogalmát. Milyen szimmetriaművelet szükséges ahhoz, hogy a molekulán belüli magok kémiailag ekvivalensek legyenek?",
    "coreIdea": "Kémiailag ekvivalens magok kémiai környezete és δ eltolódása azonos; ehhez a molekulában szimmetriaműveletnek (forgástengely Cn, vagy szimmetriasík σ / Ci) kell felcserélnie őket.",
    "explanation": "Két vagy több atommag **kémiailag ekvivalens**, ha a molekulán belüli környezetük azonos (azonos `δ` ppm-nél rezonálnak), ezért **egyetlen közös jelet adnak és egymást nem hasítják fel**. Ehhez az szükséges, hogy létezzen olyan **szimmetriaművelet** (forgási tengely `Cn`, tükörsík `σ`, vagy inverziós centrum `Ci`, ill. szobahőn gyors rotáció pl. `-CH3`), amely a két magot egymásba viszi át (homotóp vagy enantiotóp viszony — szemben a szimmetriaelem nélküli diasztereotóp protonokkal!).",
    "example": "Benzol mind a 6 H-ja C6/σ műveletekkel ekvivalens → 1 db szingulet! Etán `CH3–CH3` gyors rotációval + szimmetriával 6 ekvivalens H → 1 szingulet!",
    "examTip": "Figyelj: a gyors C–C kötéselfordulás és a molekuláris szimmetriaművelet (`Cn`, `σ`) együtt említendő!",
    "relatedTaskIds": [
      "zh-21"
    ]
  },
  {
    "id": "q-157",
    "index": 157,
    "moduleId": "spektroszkopia",
    "subtopic": "13C NMR Spektroszkópia",
    "numInSubtopic": 1,
    "question": "Ismertesse a 13C NMR spektroszkópia három fő előnyét az 1H NMR-hez képest a szerves szerkezetfelderítésben. Milyen a 13C atommag természetes izotóp-előfordulása?",
    "coreIdea": "13C NMR 3 előnye: (1) közvetlen szénváz-információ (H-mentes C=O, C≡N is látszik), (2) nagyon tág 0–220 ppm skála (alig van átfedés), (3) ¹H-lecsatolással egyszerű, éles szinguletek. Természetes előfordulása csak 1,1%!",
    "explanation": "**A ¹³C-NMR három fő előnye**: (1) Közvetlenül a szénvázról tájékoztat: **láthatóvá válnak a hidrogént nem hordozó szénatomok is** (`C=O`, `C≡N`, kvaterner sp³ és aromás szénatomok); (2) **Kémiai eltolódási tartománya nagyon tág (~0–220 ppm)**, így szinte minden különböző szénatom tiszta, elkülönült csúcsot ad átfedés nélkül; (3) **Szélessávú ¹H-lecsatolással** eltüntethető a zavaró C–H hasadás, így minden nem ekvivalens szén egyetlen éles vonalként jelenik meg (ráadásul a NOE növeli a jelet). **Természetes előfordulás**: a ¹³C izotóp csak **`1,1%`**-ban fordul elő a természetben (`98,9%` ¹²C, ami I=0 inaktív!), ezért alacsony az érzékenysége.",
    "example": "Etil-acetát 13C-NMR: 4 éles csúcs (`171,8`, `61,0`, `21,7`, `14,8 ppm`) — látszik a H nélküli karboxil C=O is!",
    "examTip": "Sorold fel pontosan mindhárom előnyt ÉS a **1,1%** természetes előfordulást!",
    "relatedTaskIds": [
      "zh-22"
    ]
  },
  {
    "id": "q-158",
    "index": 158,
    "moduleId": "spektroszkopia",
    "subtopic": "13C NMR Spektroszkópia",
    "numInSubtopic": 2,
    "question": "Magyarázza el az 1H lecsatolás szükségességét a 13C NMR-ben. Milyen hatással van a lecsatolás a spektrumra (finomszerkezet, érzékenység)?",
    "coreIdea": "1H-lecsatolásnál folyamatosan besugározzuk a protonokat a mérés alatt; így megszűnik a ¹³C–¹H csatolás (minden C egyetlen éles szingulet lesz) ÉS a NOE növeli az érzékenységet.",
    "explanation": "Lecsatolás nélkül minden ¹³C-atom jelét a hozzá közvetlenül kapcsolódó hidrogének (`¹J_CH ~ 125–250 Hz`!) óriási kvartettekre/triplettekre/dublettekre hasítanák, ami az amúgy is gyenge jeleket szétaprózná és összeakasztaná. A **szélessávú protonlecsatolás (¹H-decoupling)** során a ¹³C mérés közben egy második RF-csatornával folyamatosan telítésben tartjuk az összes ¹H-magot (gyors átugrálást okozva az α/β állapotok között). **Kettős hatása**: (1) **finomszerkezet eltűnése** — minden kémiailag különböző szénatom egyetlen, áttekinthető éles szinguletté olvad össze; (2) **érzékenység növekedése** — az energia egy csúcsba koncentrálódik ÉS a nukleáris Overhauser-effektus (**NOE**) felerősíti a H-hordozó szenek jelét!",
    "example": "MolVil_23 57. dia: lecsatolás nélkül többvonalas multiplet-erdő; lecsatolással 4 kristálytiszta szingulet (+ DEPT-tel külön látszik a CH3/CH2/CH!).",
    "examTip": "Kettős előnyét emeld ki: (1) egyszerűsödő finomszerkezet (egy vonal/szén), (2) NOE + csúcs-összeolvadás miatti nagyobb érzékenység!",
    "relatedTaskIds": [
      "zh-22"
    ]
  },
  {
    "id": "q-159",
    "index": 159,
    "moduleId": "spektroszkopia",
    "subtopic": "13C NMR Spektroszkópia",
    "numInSubtopic": 3,
    "question": "Hasonlítsa össze a 13C kémiai eltolódásának tartományát (tipikusan 0-200 ppm) a 1H tartományával. Milyen szerkezeti tényezők befolyásolják leginkább a 13C kémiai eltolódását (pl. hibridizáció és induktív/mezomer effektusok)?",
    "coreIdea": "13C tartománya ~0–220 ppm (~20× tágabb az 1H 0–12 ppm skálájánál); fő tényezői a szén hibridizációja, az elektronegatív atomok −I és a konjugált csoportok mezomer (±M) hatása.",
    "explanation": "Míg az **¹H-NMR** szűk `0–12 ppm` (ritkán 14 ppm) sávba zsúfolódik, a **¹³C-NMR** kb. húszszor szélesebb, **`0–220 ppm`** tartományban szórja szét a jeleket — ezért sokkal ritkább a csúcsátfedés. A ¹³C eltolódást meghatározó fő szerkezeti tényezők: (1) **Hibridizáció**: `sp³` alkil szén (0–50 ppm), `sp` hármas kötés (`C≡C` 70–95 ppm), `sp²` alkén és aromás szén (100–160 ppm); (2) **Induktív (−I) hatás**: elektronegatív O, N, Cl felfelé tol (`C–O` 50–80 ppm; nehézatom-effektus Br/I); (3) **Mezomer (±M) és karbonil hatás**: a `C=O` karbonil-szenek kiugranak **165–220 ppm**-re (észter/amid 165–185, keton/aldehid 190–220 ppm!).",
    "example": "Bután-1-ol (MolVil_23 68. dia): C1(OH) = 62,0 ppm, C2 = 34,6, C3 = 18,8, C4 = 13,6 ppm; Etil-acetát C=O = 171,8 ppm.",
    "examTip": "Adj konkrét ppm-tartományokat az sp³, C–O, sp²/aromás és karbonil szénre!",
    "relatedTaskIds": [
      "zh-22"
    ]
  },
  {
    "id": "q-160",
    "index": 160,
    "moduleId": "spektroszkopia",
    "subtopic": "NMR Alkalmazásai",
    "numInSubtopic": 1,
    "question": "Magyarázza el, mi a szerepe az integrált intenzitásnak az NMR spektrumban. Hogyan használható ez az adat a molekulában található különböző kémiai környezetű protonok relatív számának meghatározására?",
    "coreIdea": "Az 1H-NMR-ben a jel alatti terület (integrált intenzitás) pontosan arányos az adott jelet adó ekvivalens protonok számával — így megadja a különböző csoportok H-arányát.",
    "explanation": "Mivel az 1H-NMR jel erőssége azonos relaxációs feltételek mellett közvetlenül arányos a rezonáló protonmagok darabszámával, a csúcsgörbe alatti terület kiintegrálásával (**integrált intenzitás**, lépcsős integrálgörbe) megkapjuk a molekulában található különböző kémiai környezetű **protoncsoportok relatív darabszám-arányát**. A legkisebb lépcsőhöz (pl. 1H vagy ismert 3H) viszonyítva az egész számú arányból (pl. `3 : 2 : 3`) azonnal kiderül, hány proton tartozik az egyes multipletjelekhez.",
    "example": "Etil-acetát (`CH3-CO-OCH2-CH3`): a három jel integrálaránya `2 : 3 : 3` → a kvartett `2H` (`CH2`), a szingulet `3H` (`CH3CO`), a triplet `3H` (`CH3`)!",
    "examTip": "Megjegyzésként érdemes hozzátenni: az integrálás az **¹H-NMR**-ben kvantitatív, a rutin protonlecsatolt **¹³C-NMR**-ben viszont NEM!",
    "relatedTaskIds": [
      "zh-16",
      "zh-19"
    ]
  },
  {
    "id": "q-161",
    "index": 161,
    "moduleId": "spektroszkopia",
    "subtopic": "NMR Alkalmazásai",
    "numInSubtopic": 2,
    "question": "Ismertesse a MRI (Magnetic Resonance Imaging) működési elvét az orvosi diagnosztikában. Miért tekinthető az MRI az egyik legkevésbé invazív és legkevésbé veszélyes képalkotó eljárásnak?",
    "coreIdea": "Az MRI az emberi test víz- és zsírhidrogénjeinek NMR-jeléből mágneses térgradiensekkel 3D lágyrész-képet készít — ionizáló röntgen/γ-sugárzás nélkül, így nem invazív.",
    "explanation": "Az **MRI (Magnetic Resonance Imaging)** fizikai alapja ugyanaz a proton-NMR jelenség: a pácienst erős állandó mágneses térbe (`1,5–3 T`) helyezik, majd a szövetekben nagy mennyiségben lévő víz és zsírmolekulák **¹H-atommagjait** rádiófrekvenciás impulzusokkal gerjesztik. A test három tengelye mentén kapcsolt gyenge **mágneses térgradiensekkel** minden térfogatelem (`voxel`) egyedi rezonanciafrekvenciát kap, majd a szövetek eltérő **T1 és T2 relaxációs idejéből** és proton-sűrűségéből számítógép (2D/3D Fourier-transzformációval) nagy kontrasztú anatómiai képet rekonstruál. **Miért biztonságos / kevésbé invazív?** Mert csupán gyenge energiájú **rádióhullámokat és mágneses teret** használ — **nincs ionizáló (röntgen-, γ- vagy részecske-) sugárzás**, nincs sugárterhelés és nem igényel feltétlenül műtéti beavatkozást.",
    "example": "A T1/T2 súlyozás tűélesen elkülöníti az agy szürke- és fehérállományát, a porcot, az ereket és a daganatokat.",
    "examTip": "Kulcspontok: víz/zsír protonok NMR-je + térgradiensek + T1/T2 kontraszt + IONIZÁLÓ SUGÁRZÁS HIÁNYA!",
    "relatedTaskIds": [
      "zh-16",
      "zh-19"
    ]
  }
];
