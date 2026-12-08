// Kidolgozott 1. ZH / alapozó vizsgakérdések (52 db) — igény szerint (lazy) betöltve
export const FOUNDATIONS_QUESTIONS = [
  {
    "id": "alap-01",
    "num": 1,
    "topic": "Atomszerkezet és kvantumkémia",
    "question": "Mik az izotópok és miért lehet instabil egy izotóp? Vázolja az izotóptáblázatot és magyarázza a stabil és instabil izotópok elhelyezkedését! Mutasson be részletesen egy példát, ahol az izotópok bomlási tulajdonságát ki lehet használni!",
    "answer": "Izotóp: Egy adott kémiai elem atomjai között különböző tömegszámú atomfajták lehetnek.\nEzeket az atomfajtákat hívjuk az illető elem izotópjainak.\nMásképp fogalmazva: izotópok: azok a nuklidok, amelyek atommagjai azonos számú\nprotonból, de eltérő számú neutronból épülnek fel (a tömegszámuk különbözik). Egy adott elem\nizotópjai ugyanazon helyet foglalják el a periódusos rendszerben.\nInstabil izotóp:\nAz instabil atommagok hosszabb-rövidebb\nidő elteltével alacsonyabb energiaszintű\nállapotba mennek át (így stabilizálódnak),\nés eközben radioaktív sugárzást bocsátanak\nki. (Stabil az izotóp, ha nem figyelhető meg\nradioaktív bomlás. Közel azonos proton- és\nneutronszám esetén.)\nTáblázat:\nStabil: ha n ~= p+\nInstabil: ha n>vagy<p+\nEz a kisebb atomokra teljesül, de a p+ szám\nnövekedésével egyre jellemzőbb az instabil\natommag jelenléte. Általánosságban\nelmondható, hogy a 83-as rendszámú\nelemnél kisebbek rendelkeznek stabil\natommaggal, míg a nagyobbak nem.\nPélda: gyógyászat, fertőtlenítés, tartósítás, indikáció, stb. A kormeghatározást részletezem, de\ninnen is lehet csemegézni: http://www.tankonyvtar.hu/hu/tartalom/tkt/kornyezettechnika-eloszo/ch08s05.html\nA szénizotópos kormeghatározás olyan radiometrikus kormeghatározási módszer, amely a\ntermészetben előforduló 14C izotópot használja a széntartalmú anyagok korának\nmeghatározására kb. 50-60 ezer évre visszamenően. A régészet területén ezt abszolút\nkormeghatározásnak tekintik. (1949,Willard Frank Libby és munkatársai, Chicagói Egyetem)\n• A szénnek két stabil ( 12C és 13C) illetve egy instabil (14C) izotópja van a Földön. A 14C felezési\nideje 5736 év.\n• Fennmaradásának oka: a Föld légkörében a kozmikus sugárzás, mely nitrogént alakít át 14C-é. A\n14C a légkörben reakcióba lép az oxigénnel, ennek eredménye szén-dioxid lesz.\n• A növények felveszik a légköri szén-dioxidot, így a 14C a tápláléklánccal minden élőlényhez eljut.\n• A C-14-es izotóp koncentrációja minden élő szervezetben azonos. Amennyiben egy élő szervezet\nelpusztul, a benne lévő izotóp koncentrációja csökken a β-bomlások következtében.\n• A kormeghatározást az aktivitás mérésével végzik. Ismert az élő szervezetben lévő C-14\naktivitása: 15,2 bomlás/grammperc.\n• Megmérik a lelet aktivitását és a következő összefüggés alapján meghatározható a lelet kora:\na= a(null) szor 2 a mínusz t/T-edikenen",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-02",
    "num": 2,
    "topic": "Atomszerkezet és kvantumkémia",
    "question": "Magyarázza el a radioaktív atommagok bomlásának főbb módjait (legalább 3-at)! Melyik a jellemző bomlási folyamata pl. az U-238 (Z=92)-nak?",
    "answer": "Radioaktív bomlás\nα – bomlás: Nehéz atomoknál fordul elő.\nKorpuszkuláris természetű, benne olyan\nrészecskék (ún. α-részecskék) haladnak,\namelyek:\n• tömege 4 tömegegység\n• töltése pozitív, értéke az elektron töltésének\nkétszerese\n• kezdősebessége (v) 14 000-22 000 km/sec, és függ\nattól, milyen radioaktív elemből származik\n• áthatolóképessége aránylag kicsiny, néhány cm\nvastag levegőréteg, vagy 0,05 mm vastag\nalumíniumlemez már teljesen elnyeli\n• hatótávolsága (levegőben való teljes elnyelődése)\nértéke 2,5-8,6 cm között mozog és jellemző arra a\nradioaktív elemre, amelyből a sugárzás származik\n• kinetikus energiája igen nagy (4-9 MeV), a\nhatótávolsággal arányos\nβ – sugárzás: a fénysebességet megközelítő sebességgel (100 000-300 000 km/sec) haladó\nelektronokból áll, amelyek:\n• áthatolóképessége (a nagy sebesség és a kis tömeg következtében), az α-sugarakénál lényegesen nagyobb.\nMég 1-2 m-es levegőréteg, vagy 5 mm vastag alumíniumréteg sem nyeli el teljesen\n• hatótávolsága nem egységes\n• kinetikus energiája (a kicsi tömeg miatt), az α-részecskénél általában lényegesen kisebb (0,05 - 5 MeV)\nn>p+ esetén: n<p+ esetén:\nγ – sugárzás: Izomer magátalakulás (kísérő jelenség). Nem korpuszkuláris jellegű, hanem fény\ntermészetű elektromágneses sugárzás, melynek:\n• hullámhossza: 0,1 Ä-nél (1 nm-nél) rövidebb\n• frekvenciája és energiája a legerősebb energiájú röntgensugarakénál is nagyobb (MeV) nagyságrendű.\nEnergiájára azon elektronok energiájából lehet következtetni, amelyek gerjesztés hatására, a különböző\nanyagokból eltávoznak\n• áthatoló képessége igen nagy, több cm vastag alumíniumlemez és 10 m vastag levegőréteg sem nyeli el\nteljesen\nU-238 (Z=92) jellemző bomlási folyamata:\nα, β bomlások",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-03",
    "num": 3,
    "topic": "Atomszerkezet és kvantumkémia",
    "question": "Ismertesse a Bohr modellt, és magyarázza el, hogy miért csak a H és Hidrogén-szerű atomok elektronszerkezetét és viselkedését írja le kielégítően!",
    "answer": "Bohr modell:\nA pozitívan töltött atommag körül keringenek az elektronok.\nA Bohr modell félig kvantumos jellegű, és\nígy posztulátumokra támaszkodik:\n1. Az elektronok csak bizonyos megengedett sugarú\npályákon keringhetnek az atommag körül, amelyeken\nnem sugároznak. Mivel az E energia ezeken a\npályákon állandó, az elektron stacionárius állapotban\nvan.\nKörpálya esetén az egyes pályák sugarait az határozza\nmeg, hogy a keringő elektron impulzusnyomatéka a\nh/2π értéknek csak egész számú többszöröse lehet.\n2. A stacionárius állapotok közti átmenetek úgy mennek\nvégbe, hogy az elektron átugrik egyik állapotból a\nmásikba, és eközben az atom elektromágneses\nhullámokat bocsát ki. A kisugárzott fény rezgésszámát\na Bohr-féle frekvencia-feltétel határozza meg:\nA két energiaállapot közti különbség egyenlő a\nkibocsátott vagy elnyelt sugárzás\nenergiakvantumával.\nAz energiaszintek az impulzusmomentum (L) diszkrét\nértékeitől függenek:\nahol az n a főkvantumszám, a h pedig a Planck-állandó\nA Bohr-modell „jó” eredményeket csak az egy elektronnal rendelkező rendszerek\nesetében ad, ilyenek a hidrogén vagy az ionizált hélium.\nA Bohr-féle atommodell még a legegyszerűbb atom, a hidrogénatom esetében sem írja le\nhelyesen az atommag körül elhelyezkedő elektron mozgását. Szerinte ugyanis az elektron síkban\nmozog, így a hidrogénatom lapos korong alakú volna. Ezzel szemben a kísérletek egyértelműen\nigazolták, hogy a hidrogénatom alapállapotában a negatív (elektron) töltés eloszlása\ngömbszimmetrikus. (Tőkés Béla, Donáth-Nagy Gabriella: Kémiai előadások és Laboratóriumi gyakorlatok 35-\n36.oldal, Scientia Kiadó, Kolozsvár,2002)\nLegfőbb baj azonban a Bohr-féle atommodellel kapcsolatban az, hogy az általa sugallt\nbolygórendszerhez hasonlatos atomkép teljesen tarthatatlan. A kvantummechanika megmutatta,\nhogy a pálya (tehát a sebesség és hely) fogalma a mikrovilágban nem értelmezhető, így az atomi\nelektronok mozgását a bolygók mozgásához hasonlítani nem lehetséges. (Elméleti Fizika 2. Török\nJános, Orosz László, Kertész János, 2014. március 11.)\nKísérletekkel bizonyították, hogy az elektronhéjban levő elektronnak többféle állapota\nlehetséges, mint amennyi az n kvantumszám alapján adódna. A színképvonalak észlelt\nváltozásainak magyarázatára az elektronhéj elektronállapotait négyféle kvantumszámmal: a fő-\n,\nmellék-, mágneses és spinkvantumszámmal definiálták. Ezek segítségével magyarázni lehetett az\natomok színképét.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-04",
    "num": 4,
    "topic": "Atomszerkezet és kvantumkémia",
    "question": "Ismertesse a Bohr-Sommerfeld atommodell 4 kvantumszámát, és értelmezze azokat, ábrán is!",
    "answer": "Egy elektron állapotát az atommag terében négy kvantumszámmal jellemezhetjük. Ez a négy\nkvantumszám: n, l, m és s (héj, alhéj, pálya, elektron viselkedése mágneses térben)\nFőkvantumszám (n): Az ellipszis\nnagytengelyét, tehát a pálya energiáját\nhatározza meg.\nÉrtéke 1, 2, 3, …, n pozitív, egész értékeket vehet\nfel. A nekik megfelelő elektronhéjakat K, L, M, N,\nO, P, Q betűkkel jelöljük. A legkisebb\nenergianívót a K jelenti, az elektron itt\ntartózkodik a legközelebb a maghoz.\nMellékkvantumszám (l): Az ellipszis\nkistengelyét, az elektron\nimpulzusmomentumát határozza meg.\nÉrtéke a 0, 1, 2, …, (n – 1) tartományban bármely\negész szám lehet. A megfelelő\nelektronállapotokat az s, p, d, f, g, h betűkkel\njelöljük. A mellékkvantumszám tehát a\nfőkvantumszámtól függ. Ha n = 1 (K), az ℓ csak\nzérus (s) lehet; ha n = 2 (L), az ℓ már kétféle\nértéket vehet fel: 0 (s) és 1 (p). Adott\nfőkvantumszám esetén az s energiaszint a\nlegalacsonyabb és a p, d, f sorrendben növekszik.\nMágneses kvantumszám (m): Az eddigiek\nalapján az elektron ellipszis pályája síkban\nvan, melynek térbeli irányítottsága\ntetszőleges. Külső mágneses térben azonban\na keringő elektron – mint elemi mágnes –\npályasíkja energetikailag csak jól\nmeghatározott, kvantált helyzeteket vehet\nfel a mágneses térerővektorhoz viszonyítva.\nÉrtéke –1 ≤ mℓ /ℓ ≤ +1, azaz –ℓ ≤ mℓ ≤ +ℓ.\nLátható, hogy adott ℓ-hez összesen 2ℓ +1\nkülönböző mℓ egész számú érték tartozik.\nSpinkvantumszám (s): az elektron a saját\ntengelye körül is forog és ennek a\nmozgásnak is van számításba jövő forgási\nimpulzusa. Itt csak két eset lehetséges:\njobbra vagy balra történő forgása, illetve az\nimpulzusmomentum-vektor irányítása\nmegegyezik vagy ellentétes a térerő\nirányításával.\nÉrtéke s=±1/2\nIllusztrációk a megértéshez:\n1.\nn=K,L (héj)\nl=s,p (alhéj)\nm= -1,0,1 (itt: x,y,z) (tengelyek)\n2.\nn, l, m és már s is\ns=+1/2, +1/2\n+1/2, -1/2\n+1/2, -1/2\n3. Térben:",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-05",
    "num": 5,
    "topic": "Atomszerkezet és kvantumkémia",
    "question": "Ismertesse a Pauli-elvet és a Hund-szabályt! Ezek felhasználásával \"töltse fel\" elektronnal az O atomot (elektronszerkezete 1s2 2s2 2p4), melyik elektron melyik pályát fogja elfoglalni? (Lehet még N vagy F atom elektronelrendezése is)",
    "answer": "A Pauli-féle tilalmi elv (1925) kimondja, hogy az atom elektronburkában nem\nlehetséges két olyan elektron, amelynek mind a négy kvantumszáma megegyezik. Más\nszóval: adott állapotban, amelyet négy kvantumszám határoz meg, csak egyetlen\nelektron lehet.\nA Hund-szabály kimondja: az elektronok az egyes atompályákon úgy helyezkednek el,\nhogy közülük minél több legyen a párosítatlan spinű. Az elektronburokban az azonos\nenergiájú szintek közül a különböző mágneses kvantumszámúak töltődnek be először,\naz elektronok párképződése csupán az egyenértékű helyek részleges betöltöttsége után\nindul be. Így vannak az elektronok a legmesszebb egymástól azonos spinnel -maximális\nmultiplicitás.\nNitrogén elektronszerkezete: Oxigén: Fluor:",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-06",
    "num": 6,
    "topic": "Atomszerkezet és kvantumkémia",
    "question": "Magyarázza el, hogy miért “előnyös” az ún. nemesgáz elektronszerkezet!",
    "answer": "Hogyan töltődnek fel az atompályák? (pl. Rn esetén 1s2 2s2 2p6 3s2 3p6\n4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6)\nStabilis vegyértékelektron-szerkezet. Minimális energiájú rendszernek tekinthető,\nkevéssé reakcióképes. Minden más atom, a vegyfolyamatok során, vagyis amikor kémiai\nkötést hoz létre, ilyen minimális energiájú rendszer létrehozására, azaz a nemesgázokra\njellemző s2 p6 elektronkonfiguráció (oktett) megvalósítására törekszik (oktett-elv).",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-07",
    "num": 7,
    "topic": "Atomszerkezet és kvantumkémia",
    "question": "Magyarázza el, hogyan bizonyítja az elektron hullámtermészetét az elektronokkal elvégzett 2 rés kísérlet! (mi tapasztalható, az minek a következménye?) Majd foglalja össze az elektron Schrödinger-modelljét, milyen jelentést hordoz a hullámfüggvény, mi a kapcsolata az elektron",
    "answer": "megtalálási valószínűségével? Segítse ábrával a magyarázatát!(fordítva)\nA Schrödinger-féle atommodell\n(1926) szerint az elektronok nem kör\nvagy ellipszis alakú pályán keringenek,\nsőt adott pillanatban az elektron pontos\nhelyét sem tudjuk megadni az atomban.\nCsupán a megtalálási valószínűsége\nadható meg. E modell értelmében az\nelektron atomi pályájának azt a teret\ntekintjük az atommag körüli térben,\namelyen belül 90%-os valószínűséggel\ntalálható meg az elektron.\n• Az elektronok interferenciájára vonatkozó\nkísérletek alapján arra az eredményre jutottunk,\nhogy az elektronoknak hullámtermészete is van,\ns hullámhosszukat tömegük, valamint\nsebességük határozza meg.\n• A mag körül keringő elektronnal a hozzátartozó\nhullám is a pálya mentén terjed.\n• Az elektron hullámtermészetéből az következik,\nhogy az atom stacionárius állapotában nem\nlehetséges tetszés szerinti elektronpálya, hanem\ncsak olyan, amelynek szögimpulzusa a h/2π\negész számú többszöröse.\n• Az ún. Schrödinger-féle egyenlet:\n• A hullámmechanika alapfeltételeiből külön\nposztulátum nélkül következik, hogy az atomok\nenergiatartalma stacionáriusan csak\nmeghatározott értékeket vehet fel.\n• ψxψ (ψ négyzet) annak a valószínűsége, hogy az\nelektron adott időpontban a tér valamely helyén\ntalálható. A valószínűségnek az atommagtól\nkülönböző távolságokban maximuma, illetve\nminimuma van. A maximumok helyei\ntekinthetők az elektron „pályáinak” az atomban.\nEzek az ún. orbitálok, a tartózkodási\nvalószínűség maximumainak helyei.\nAz átfogóbb, bár bonyolultabb\nhullámmechanikai felfogást az teszi\njogosulttá, hogy az elektroneloszlások és\nszimmetriaviszonyok leírásával mind az\negyszerűbb, mind a bonyolultabb esetek,\nvalamint a molekulaképződés\nmagyarázatára is felhasználható.\nA hullámegyenlet megoldásában,\nminden önkényes feltevés nélkül, itt is\nmegjelenik az n, ℓ, m és s kvantumszám;\nmíg azonban a klasszikus\nkvantumelméletben a pálya és a saját\nszögimpulzust ℓh/2π, illetve sh/2π adta\nmeg, a kvantummechanikában ezek az\nösszefüggések:\nA kvantummechanika alapján\nkiszámítható, hogy az atomok különböző\nállapotaiban hogyan változik a\ntöltéssűrűség a hellyel. Az elektronfelhő\nállapotának a leírására továbbra is\nmegtartjuk az ismertetett négy\nkvantumszámot.\n\nRÖVIDEN:\nSchrödinger hullámfüggvénnyel (ψ) írta le az elektron mozgását, melynek értékkészlete\na komplexszámok halmaza. |Ψ|2 (négyzet) ábrázolása adja meg az elektron megtalálási\nvalószínűségét.\nEgy adott rendszerre felírt Schrödinger egyenlet megoldása az adott rendszer diszkrét\nenergiaértékeit eredményezi, amely energiákon az elektronok elhelyezkedhetnek.\nA kvantumszámok ismeretében Schrödinger egyenleteiből adott pálya energiája, és\nalakja is kiszámolható: H*ψ=W*ψ (ahol H - két vonal van felette- a Hamilton-operátor, ψ\naz elektron hullámfüggvénye, W a pálya energiája)\nKét rés kísérlet magyarázata:\n• Az ernyő mindegyik pontja mindkét résből kap hullámokat, azonban a hullámok útja a\nfényforrástól a réseken át az ernyőig nem lesz azonos hosszúságú, így a hullámok nem lesznek\nazonos fázisban. A hullámok természetéből fakadó interferencia hatására egyes helyeken erősítik,\nmáshol kioltják egymást.\n• A kísérlet másik figyelemre méltó eredményét akkor láthatjuk, ha elérjük, hogy a fényforrás\negyszerre csak egy fotont bocsásson ki.\n• Ha csak egy rést nyitunk ki, nem kapunk sávokat, csupán összefüggő képet az ernyő mentén.\n\n• Amikor két résen át egyenként indítjuk a fotonokat, arra számíthatnánk, hogy vagy az egyik, vagy\na másik résen haladnak át és nincs társuk, ami kiolthatná őket, tehát úgy kellene viselkedniük,\nmintha csak egy rés lenne: egyenletes eloszlást várnánk az ernyőn.\n• A valóságban azonban akkor is megjelennek a sávok az ernyőn, ha egyenként küldjük át a résen a\nfényrészecskéket.\n• A kvantummechanika szerint egy-egy foton ki tudja oltani saját magát. A fényrészecske egyszerre\nmindkét résen keresztülmegy. Ahogy átért a két résen, két külön hullámként viselkedik.\nDestruktív interferencia lép fel, kioltja önmagát.\n• A fény tehát lényegében részecskékből, kvantumokból tevődik össze, amelyek mindegyike\nönmagában hullámként viselkedik.\n• Abban az esetben, ha két lehetséges, alternatív útból csak az egyik áll nyitva számukra, azon\nmennek végig. Ha csak a másik, akkor azon haladnak. Ha azonban mindkettő, akkor a két út\nkiolthatja egymást, s egyiken sem mehetnek végig.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-08",
    "num": 8,
    "topic": "Atomszerkezet és kvantumkémia",
    "question": "Mi a spektroszkópia? Ismertesse az abszorpciós és az emissziós spektroszkópiák főbb fajtáit! Milyen atomi vagy molekuláris tulajdonságot lehet velük vizsgálni?",
    "answer": "Spektroszkópia: a sugárzások és a részecskék valamint a részecskék közötti\nkölcsönhatások vizsgálati módszere\nabszorpciós: az elnyelt sugárzás vizsgálata\n• atomabszorpciós: nyomnyi mennyiség vizsgálata\n• UV/VIS: színes vegyületek gerjesztése\n• infravörös: molekula kötései gerjesztődnek\n• NMR(mágneses magrezonancia): atommag mágneses tulajdonsága alapján molekulaszerkezet\nvizsgálata\nemissziós: a kibocsátott sugárzás vizsgálata\n• fluoreszcens: gerjesztésre látható fény kibocsátása\n• röntgen fluoreszcens: röntgensugárzást bocsát ki: gerjesztett atom-, elektronszerkezet felderítése",
    "overlapsOrganic": true,
    "organicModuleId": "spektroszkopia",
    "organicNote": "Az abszorpció és emisszió elve adja az UV-Vis, IR és NMR alapját."
  },
  {
    "id": "alap-09",
    "num": 9,
    "topic": "Kémiai kötések és másodrendű kölcsönhatások",
    "question": "Ismertesse a Lewis-féle kötési elméletet, valamint mutassa meg az oktett",
    "answer": "szabályt az alábbi molekulákon: F2, O2, N2, H2O!\nLewis-féle kötési elmélet :\nAz elemek és vegyületek halmazai az atomok kapcsolódásával - kémiai kötések\nkialakításával jönnek létre. Szabad atomként csak a nemesgázatomok léteznek.\nA vegyérték elektronnak alapvető szerepe van a kémiai kötés kialakításában.\n• e- átvitel ionos kötés.\n• Elektronok megosztása: kovalens kötés.\n• e- átvitele során az atomok nemesgáz konfigurációra törekszenek. (oktett\nszabály)\n• Lewis szimbólumok:\n Egy vegyjel jelenti az atomot és a törzs elektronokat.\n A vegyjel körüli pontok a vegyérték elektronok.\n\nOxigén molekula Víz molekula\nFluor molekula Nitrogén molekula",
    "overlapsOrganic": true,
    "organicModuleId": "bevezetes",
    "organicNote": "Közvetlenül kapcsolódik a Bevezetés Lewis-képlet és oktett-szabály tananyagához."
  },
  {
    "id": "alap-10",
    "num": 10,
    "topic": "Kémiai kötések és másodrendű kölcsönhatások",
    "question": "Ismertesse a vegyérték elméletet és ebben a rezonáns határszerkezetek szerepét!",
    "answer": "Különféle vegyértékszerkezetek lineáris kombinációjával állítjuk elő a molekula\nelektronszerkezetét\nRezonáns határszerkezetek: A rezonanciaelmélet szerint a molekula tényleges\nelektroneloszlása hipotetikus határszerkezetek kombinációjaként (\"rezonanciahibridjeként\")\njellemezhető.\n\npl: SO3\n Mindegyik határszerkezet korrekt Lewis- szerkezet kell legyen.\n Mindegyik határszerkezetben az atommagok helyzete azonos kell legyen.\n A rezonanciában részt vevő atomok azonos síkban kell legyenek.\n Mindegyik határszerkezetben azonos kell legyen a párosítatlan elektronok száma.\n A tényleges molekula energiatartalma kisebb, mint bármely határszerkezeté.\n Az egyes határszerkezetek nem azonos módon járulnak hozzá a valóságos szerkezethez. Minél\ntöbb- közel azonos energiájú - rezonáns határszerkezet írható fel, annál nagyobb a rezonancia\nenergia.\n A több kovalens kötést tartalmazó szerkezetek stabilisabbak.\n Töltés-szeparálódás csökkenti a stabilitást.\n A negatív töltésű határszerkezetek közül az a stabilisabb, amelyben a negatív töltést a nagyobb\nelektronegativitású atom viseli.\n A normálistól (természetestől) lényegesen eltérő kötésszöget vagy kötéshosszt tartalmazó\nszerkezetek instabilisak.",
    "overlapsOrganic": true,
    "organicModuleId": "bevezetes",
    "organicNote": "A rezonancia és delokalizáció alapozza meg az amidok, karboxilátok és az aromaticitás megértését."
  },
  {
    "id": "alap-11",
    "num": 11,
    "topic": "Kémiai kötések és másodrendű kölcsönhatások",
    "question": "Ismertesse a Vegyértékhéj elektronpár taszítási elméletet (VSEPR), és alkalmazza azt a H2O, NH4+ valamint a BF3 és NH3BF3 molekulákra!",
    "answer": "A molekulageometria az elektron-elektron kölcsönhatástól függ kizárólag (figyelmen\nkívül hagyva az e-mag, és a mag-mag kölcsönhatásokat)\nElektronpárok elhelyezkedése egy központi atom körül: a kötő és nemkötő\nelektronpárok taszítják egymást, a térben a lehető legtávolabb helyezkednek el.\nKötő elektronpár:\n térigénye nő, ha a szubsztituens EN-a kisebb\n térigénye „arányosan” nő a központi atom és a szubsztituens közötti EN\nkülönbséggel\nNemkötő elektronpár:\n nagyobb a térigénye, mint a kötő elektronpárnak\nKétszeres kötés térigénye nagyobb, mint az egyszeres kötésé\nEzek a standard kötésszögek megváltozását eredményezik.\nTéralkatok: Víz: torzult tetraéderes ( „V” alakú)\n\nAmmóniumion: tetraéderes\nNH3BF3: 2 trigonális piramis a csúcsnál összekapcsolva\nBF3:síkháromszöges",
    "overlapsOrganic": true,
    "organicModuleId": "bevezetes",
    "organicNote": "A VSEPR téralkat határozza meg a molekulák polaritását és sztereokémiáját."
  },
  {
    "id": "alap-12",
    "num": 12,
    "topic": "Kémiai kötések és másodrendű kölcsönhatások",
    "question": "Ismertesse a molekulapálya elméletet részletesen (LCAO-MO) az atompályák kombinálódásának felhasználásával és ábrázolja a F2",
    "answer": "Az LCAO-MO (Lineáris Kombinációval Alkotott Molekulapályák) elmélet szerint az atompályák hullámfüggvényeinek összeadásával és kivonásával az egész molekulára kiterjedő molekulapályák (MO) jönnek létre:\n- Kötő MO (σ, π): azonos fázisú átfedés (konstruktív interferencia), az elektronok a két atommag között sűrűsödnek, energiája alacsonyabb a kiindulási atompályákénál.\n- Lazító MO (σ*, π*): ellentétes fázisú átfedés (destruktív interferencia), csomósík van az atommagok között, energiája magasabb.\n- Kötésrend = (kötő elektronok száma − lazító elektronok száma) / 2.\n\nAz F₂ molekula MO-energiadiagramja (F: 1s² 2s² 2p⁵, összesen 14 vegyértékelektron):\n- Feltöltési sorrend (O₂, F₂ esetén s–p keveredés kicsi, így σ2p < π2p):\n  (σ2s)² (σ*2s)² (σ2p)² (π2p)⁴ (π*2p)⁴ (σ*2p)⁰\n- Kötésrend = (8 − 6) / 2 = 1 → egyszeres kovalens kötés, minden elektron párosított (diamágneses).\n- Összehasonlítás: O₂ esetén (12 vegyértékelektron) a π*2p pályákon 2 párosítatlan elektron van (Hund-szabály) → kötésrend = 2, paramágneses! B₂ esetén (6 vegyértékelektron, s–p keveredés miatt π2p < σ2p) a π2p pályán 2 párosítatlan elektron ül → kötésrend = 1, szintén paramágneses.",
    "overlapsOrganic": true,
    "organicModuleId": "gyurus-aromas",
    "organicNote": "Az LCAO-MO elv közvetlen folytatása a konjugált diének és a benzol Frost-köre."
  },
  {
    "id": "alap-13",
    "num": 13,
    "topic": "Kémiai kötések és másodrendű kölcsönhatások",
    "question": "Hasonlítsa össze a három elsőrendű kötést (kovalens, fémes, ionos), a kötőelektron forrása, és elhelyezkedése, polaritás, az elektronegativitás szerepe szempontjából!",
    "answer": "A három elsőrendű kémiai kötés összehasonlítása:\n\n1. Kovalens kötés:\n- Kötőelektron forrása és helye: a két atom által közösen beadott (megosztott) elektronpár, amely a két atommag között lokalizált (vagy rezonancia/delokalizáció esetén több atom között oszlik meg).\n- Elektronegativitás (ΔEN) és polaritás: ΔEN = 0 esetén apoláris (pl. H₂, C–C), 0 < ΔEN < ~1,7–2,0 esetén poláris kovalens (pl. C–O, O–H, C=O; a nagyobb EN-ű atom felé tolódik az elektronfelhő → δ− / δ+).\n- Tulajdonságok: irányított kötés (meghatározott kötésszög és téralkat!), szerves vegyületek alapváza.\n\n2. Ionos kötés:\n- Kötőelektron forrása és helye: nagy ΔEN (> ~1,7–2,0) miatt a kisebb EN-ű fém elektron(oka)t ad át a nagyobb EN-ű nemfémnek → kation (+) és anion (−) keletkezik, nem megosztott elektronpár, hanem minden irányban ható elektrosztatikus vonzás tartja össze az ionrácsot.\n- Polaritás: teljes töltésszeparáció.\n- Tulajdonságok: nem irányított, magas olvadáspontú kristályrács, poláros oldószerben (víz) gyakran jól oldódik és elektrolitként vezet.\n\n3. Fémes kötés:\n- Kötőelektron forrása és helye: kis elektronegativitású fématomok könnyen leadják vegyértékelektronjaikat → pozitív fématom-törzsek rácsa egy közös, az egész kristályra kiterjedő delokalizált „elektrongázban”.\n- Polaritás: apoláris (azonos vagy közel azonos EN-ű fématomok).\n- Tulajdonságok: nem irányított, ezért a rácssíkok törés nélkül elcsúszhatnak (képlékenység), kiváló elektromos és hővezetés a szabadon mozgó delokalizált elektronok miatt.",
    "overlapsOrganic": true,
    "organicModuleId": "bevezetes",
    "organicNote": "A kovalens kötéspolaritás adja a funkciós csoportok reakciókészségét és az induktív effektust."
  },
  {
    "id": "alap-14",
    "num": 14,
    "topic": "Kémiai kötések és másodrendű kölcsönhatások",
    "question": "Jellemezze a H-híd kötést! Erősség, mik között alakulhat ki? Írjon legalább 4 példát, ahol megtalálható (biológiából vett példa is lehet) Elektrosztatikus vonzóerő egy részleges pozitív töltésű hidrogénatom és egy részleges negatív töltésű, nagy elektronegativitású és kisméretű atom (N, O vagy F)",
    "answer": "között.\n egy kötött Hidrogén atom és egy elektronegatív atom közötti vonzó\nkölcsönhatás\n gyengébb mint a kovalens, de erősebb, mint a diszperziós kötések\n molekulák között illetve nagyobb molekulán belül is\n Térben irányított kötés. (Lineáris elhelyezkedésnél a legerősebb.)\n fehérjék, nukleinsavak szerkezetének meghatározó kötése\nPl: alkoholok, víz, fehérjék, nukleinsavak",
    "overlapsOrganic": true,
    "organicModuleId": "bevezetes",
    "organicNote": "A H-híd határozza meg az alkoholok forráspontját, a vízoldhatóságot, az α-hélixet és a DNS-bázispárokat."
  },
  {
    "id": "alap-15",
    "num": 15,
    "topic": "Kémiai kötések és másodrendű kölcsönhatások",
    "question": "Ismertesse a víz fizikai és kémiai tulajdonságait!",
    "answer": " színtelen, szagtalan folyadék\n Sűrűsége - a hőmérséklettől függően - 1 g/cm3 körüli érték (maximum: 4C-on)\n Légköri nyomáson mért olvadáspontja 0 °C, forráspontja 100 °C.\n A víz a természetben mind légnemű, mind cseppfolyós, mind a szilárd halmazállapotban\nelőforduló anyag\n A vízmolekula: poláris, az oxigénatomhoz két, egymással 105°-os szöget bezáró,\nhidrogénatom kapcsolódik\n A molekulák között fellépő másodlagos kémiai kötések: hidrogénhíd-kötés\n hidrát burok képzésére öndisszociációra, autoprotolízisre képes\n amfoter anyag, kiváló oldószer (poláris anyagokat old)\n O atom sp3-as hibridállapotban van",
    "overlapsOrganic": true,
    "organicModuleId": "biomolekulak",
    "organicNote": "A víz poláris közege és hidrátburka kulcsfontosságú az aminosavak ikerionos viselkedésénél és az SN1 szolvolízisnél."
  },
  {
    "id": "alap-16",
    "num": 16,
    "topic": "Egyensúlyok, sav-bázis elméletek és szén",
    "question": "Írja fel az alábbi egyensúlyi kémiai reakcióra a tömeghatás törvényét PCl5 <-> PCl3+Cl2, és ezen keresztül magyarázza a nyomás-, és koncentrációváltoztatás hatásán keresztül a legkisebb kényszer elvét!",
    "answer": "Tömeghatás törvénye: A kémiai reakciók egyensúlyára érvényes összefüggés, amely szerint\nhomogén (egyfázisos) rendszerben, kémiai egyensúlyban a kiindulási anyagok koncentrációi\nszorzatának és a keletkező anyagok koncentrációi szorzatának hányadosa meghatározott\nhőmérsékleten állandó.\nPCl5 <-> PCl3+Cl2: K= [PCl3][Cl2]/[PCl5]\nP nő kiindulási anyag képződésének irányába tolódik el a reakció\nkii.a. c nő-> termékképződés irányába\ntermék c nő-> kii.a. képződés irányába\nA Le Chatelier elv szerint egy egyensúlyi rendszert, ha egy külső hatás éri, akkor az egyensúly\núgy változik meg, hogy a külső hatást csökkenteni tudja. Ha a nyomás, a koncentráció vagy a\nhőmérséklet változik meg akkor végeredményben az oda- vagy visszajátszódó reakciósebesség\nváltozik meg.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-17",
    "num": 17,
    "topic": "Egyensúlyok, sav-bázis elméletek és szén",
    "question": "Hasonlítsa össze részletesen az Arrhenius-Ostwald, Brønsted-Lowry valamint a Lewis sav-bázis elméletet!",
    "answer": "Arrhenius sav-bázis elmélete (példával) –\nSavak: oxóniumionra, bázisok: hidroxidionra disszociálnak vizes oldatban.\nA sav-bázis reakciók lényege a bázisok hidroxidionjainak (OH−) és a savak hidrogénionjainak\n(H+) vízképzési reakciója: H+ + OH− ⇌ H2O\nAz erős és gyenge savak – ugyanígy az erős és gyenge bázisok – között csak a disszociáció\nmértékében van különbség.\nArrhenius megállapította, hogy az ecetsav (CH3COOH) – mely gyenge sav – disszociációjának\nmértéke nő, ha azt vízzel hígítja. CH3COOH + H2O ⇌ CH3COO− + H3O+\nBrönsted és Lowry sav-bázis elmélete (példával) –\nA savak és bázisok erősségét azok protonkötő képessége határozza meg. az erős savak könnyen\nadnak le míg az erős bázisok erős protonkötő képességgel rendelkeznek.\nErős savakból gyenge konjugált bázis, erős bázisból gyenge konjugált sav keletkezik.\npl. HCl+H₂O -> H₃O⁺ + Cl⁻\nLewis sav-bázis elmélete (példával) –\nA Lewis-féle sav-bázis elmélet az elektronpároknak a kialakuló kötésben való eredete alapján\ntárgyalja a savakat és bázisokat.\nLewis szerint sav az az anyag, ami elektronpár-akceptor, vagyis elektronpár felvételére képes.\nA bázisok pedig elektronpár-donorok (elektronpár leadására képesek).\nA Lewis-elmélet a komplexkémiai reakciók megmagyarázására jól használható, a fémionok\nLewis-féle savak, a ligandumok (akik az elektronpárt adják a datív kötésbe) pedig a Lewis-féle\nbázisok.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-18",
    "num": 18,
    "topic": "Egyensúlyok, sav-bázis elméletek és szén",
    "question": "Ismertesse a Lewis-féle sav-bázis elméletet, és azonosítsa az alábbi",
    "answer": "reakciókban a Lewis savat és a Lewis bázist:\nH+ + NH3 → NH4+\nBF3 + F− → BF4−\nPCl5 + Cl− → PCl6−\nCO + BF3 → COBF3\nLewis sav-bázis elmélete (példával) –\nA Lewis-féle sav-bázis elmélet az elektronpároknak a kialakuló kötésben való eredete alapján\ntárgyalja a savakat és bázisokat.\nLewis szerint sav az az anyag, ami elektronpár-akceptor, vagyis elektronpár felvételére képes.\nA bázisok pedig elektronpár-donorok (elektronpár leadására képesek).\nA Lewis-elmélet a komplexkémiai reakciók megmagyarázására jól használható, a fémionok\nLewis-féle savak, a ligandumok (akik az elektronpárt adják a datív kötésbe) pedig a Lewis-féle\nbázisok.\n\nH+ + NH3 → NH4+\ns b\nBF3 + F− → BF4−\ns b\nPCl5 + Cl− → PCl6−\ns b\nCO + BF3 → COBF3\nb s",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-19",
    "num": 19,
    "topic": "Egyensúlyok, sav-bázis elméletek és szén",
    "question": "Ismertesse a kemény és lágy savak és bázisok (Pearson-féle elmélet) szerint a kemény és lágy savak közötti különbséget, mondjon rájuk példát is!",
    "answer": "Kemény savak és bázisok\n• kis atom/ionsugár\n• magas oxidációfok\n• alacsony polarizálhatóság\n• nagy elektronegativitás (bázisoknál)\n• kis elektronegativitás (savaknál)\n• alacsony energiájú HOMO\n(bázisoknál)\n• magas energiájú LUMO (savaknál)\nLágy savak és bázisok\n• nagy atom/ionsugár\n• alacsony vagy 0-s oxidációfok\n• nagy polarizálhatóság\n• alacsony elektronegativitás\n• alacsony energiájú LUMO (savaknál)\n• magas energiájú HOMO (bázisoknál)\nKemény sav: H+, Li+, Na+, K+, R3C+ Lágy savak: Hg+, Ag+, BH3\nKemény bázis: OH-, Cl-, F-, NH3 Lágy bázisok: H-, I-, CO,RS-, C6H6",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-20",
    "num": 20,
    "topic": "Egyensúlyok, sav-bázis elméletek és szén",
    "question": "Mit tud a szupersavakról! Milyen alkalmazási területét ismeri, hogyan lehet előállítani?",
    "answer": "Szupersav: savasabb, mint a cc. kénsav\nFelhasználása: szerves kationok előállítására és fenntartására egyes reakciókhoz\nElőállítása: általában egy erős Lewis-sav és egy erős Bronstend-sav kombinációjából\npl:\nSO3 + HF → FSO3H (fluorsulfuric acid)\ntrifluoromethanesulfonic acid, CF3SO3H, pKa~ -15\nfluoroantimonic acid, HSbF6, pKa~ -25\n1994 Oláh György – Kémiai Nobel díj",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-21",
    "num": 21,
    "topic": "Egyensúlyok, sav-bázis elméletek és szén",
    "question": "Ismertesse az elemek előfordulási lehetőségeit a természetben, és hozzon mindegyikre legalább 2-2 példát!",
    "answer": "természetben csak elemi állapotban: nemesgázok pl: He,Ne…stb\ntermészetben elemi/kötött állapotban is: pl O-> O2 ,H2O, C\ntermészetben csak kötött állapotban: pl.: Na,F",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-22",
    "num": 22,
    "topic": "Egyensúlyok, sav-bázis elméletek és szén",
    "question": "Ismertesse a szén vegyületeit, felhasználásukat, valamint hasonlítsa össze a grafit és a gyémánt tulajdonságait!",
    "answer": "elemi állapotban : gyémánt,grafit\nvegyületekben: szerves vegyületek fő alkotója\nszerves fémvegyületekben\nszervetlen vegyületekben (főleg CO2,CO,CN- és ezek vegyületeivel)\nFelhasználás:\n• petrokémia,finomítók\n• -kompozit anyagok\n• -színezék\n• -fémkohászat\n• -szerszámgyártás\ngyémánt: legkeményebb, elektromosan szigetelő, legjobb hővezető, kockarács, izotróp anyag,\ncsiszolóanyag\ngrafit: legpuhább, elektromosan vezető, hőszigetelő, hexagonális kristályrács, elég anizotróp,\nkenőanyag",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-23",
    "num": 23,
    "topic": "Halmazállapotok és fázisegyensúly",
    "question": "Sorolja fel a gázhalmazállapot jellemzőit, és ismertesse a kinetikus gázelméletet, Maxwell-Boltzmann eloszlással! Magyarázza el a diffúzió jelenségét, mitől függ a diffúziós távolság?",
    "answer": "Gázhalmazállapot:\n• nincs alak-, térfogattartó képesség\n• a molekulák haladó-, forgó-,rezgőmozgása figyelhető meg\n• teljesen rendezetlen állapot\n• jól diffundál\n• kitölti a rendelkezésre álló teret\n• összenyomható / kompresszibilis\nKinetikus gázelmélet:\n• A gázmolekulák pontszerűek, melyek állandó és egymástól független mozgást\nvégeznek a tér minden irányában.\n• Méretük elhanyagolható a távolságukhoz képest\n• Az intermolekuláris erők gyengék\n• A gázmolekulák egymáshoz, valamint az edény falához rugalmasan ütköznek.\n• A molekulák sebessége és ezzel mozgási energiájuk is különböző, de átlaguk állandó.\n• A molekulák mozgása a klasszikus mechanika törvényeinek segítségével leírható.\n• A molekulák mozgásának minden lehetséges mozgásirányára ugyanannyi energia jut.\n\nMaxwell-Boltzmann eloszlás: A gázmolekulák sebessége az ütközések miatt folyamatosan\nváltozik, ezért az egyes molekulák sebessége nem határozható meg ( a molekulák rugalmas\nütközését feltételezve ) a molekulák sebességeloszlása adott hőmérsékleten állandó. A\nmolekulák sebességeloszlását a Maxwell-Boltzmann-féle sebességeloszlási görbék írják le.\nAdott hőmérsékleten a görbék maximuma annál a sebességnél van, amellyel a molekulák\nlegnagyobb része mozog(legvalószínűbb sebesség), de ennél kisebb és nagyobb sebességgel\nmozgó molekulák is megtalálhatók a gázállapotú halmazban\nAz összes molekula sebességének figyelembevételével kiszámolható az átlagos sebesség, amely\na legvalószínűbb sebességhez közeli érték, de azzal nem egyezik meg. Ha növeljük a\nhőmérsékletet az eloszlási görbék maximuma és az átlagos sebesség a nagyobb sebességek felé\ntolódik el.\nA hőmérsékletet növelve nő a gázmolekulák lehetséges állapotainak száma → T növelésével a\nrendezetlenség is nő\ndiffúzió: Hőmozgás okozta anyagáramlás, amely egy rendszert a koncentráció-különbségek\nkiegyenlítődése irányába mozdít el. Fizikai kifejezéssel élve, a rendszerek önként elmozdulnak a\nrendezettebb állapotok felől a kevésbé rendezettek irányába. Ez az entrópianövekedés tétele.\n(A diffúzió anyagtranszport folyamat, amely az atomoknak – illetve a korábban felsorolt anyagi\nrészecskéknek – a nagy kémiai potenciálú helyekről a kis kémiai potenciálú helyekre való\náramlásával játszódik le.)\nA diffúziós távolság :\naz R(t) távolság átlagos értéke az idő négyzetgyökével egyenesen arányosan növekszik",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-24",
    "num": 24,
    "topic": "Halmazállapotok és fázisegyensúly",
    "question": "Írja fel az egyesített gáztörvényt ideális és reális gázokra! (milyen feltételekkel élünk, amikor ideális és amikor reális gázokat tekintünk)?",
    "answer": "Igazolja, hogy a reális gáztörvény tartalmazza az ideális esetet is!\nNyomás-térfogat összefüggése állandó hőmérsékleten : Boyle törvénye Állandó\nhőmérsékleten adott mennyiségű gáz nyomásának és térfogatának szorzata állandó. PV=k (\nha T áll. )\nTérfogat-hőmérséklet összefüggés állandó nyomáson : Charles törvénye Állandó\nnyomáson adott mennyiségű gáz térfogata egyenesen arányos a gáz hőmérsékletével. Ha egy\nideális gáz térfogatát a hőmérséklet függvényében ábrázoljuk, egyenest kapunk\n\nEgyesített Gáztörvény : Boyle és Charles törvényének egyesítésével a gáz három\nállapotjelzője között az alábbi összefüggés van : PV/T = állandó\nIdeális gáztörvény : Boyle, Charles és Avogadro törvényeinek egyesítése PV=nRT\nA gázok térfogata a nyomástól és a hőmérséklettől is függ ezért a gáz térfogatából még nem\nkövetkeztethetünk a gázok mennyiségére. A gázok mennyisége összehasonlítható, ha\ntérfogatukat állandó nyomásra és hőmérsékletre vonatkoztatjuk. Kísérleti tapasztalatok\nszerint bármely ideális gáz 1móljának térfogata 273,15K ( 0°C ) hőmérsékleten és 0,1Mra\nnyomáson 22,41dm\nReális gázok : (p+(n2 *a//V2)*(V-nb)=nRT\na= részecskék közti vonzás\nb=1 mol részecske átlagos térkitöltése\n→ ezek az ideális gázok esetén 0-val egyenlők,tehát a reális gáztörvény tartalmazza az\nideálist is\nAlacsony hőmérsékleten és nagy nyomáson eltéréseket tapasztalunk a gáztörvényektől : a\ngáz reális gázként viselkedik. Az eltérés oka, hogy a nagy nyomáson a gáz térfogata oly\nmértékben csökken, hogy a molekulák saját térfogata már nem hanyagolható el a gáz által\nbetöltött térfogathoz képest. Ezért a gáz rendelkezésre álló „üres” térfogata nem egyezik meg\na gáztartály teljes térfogatával, az a molekulák által elfoglalt térfogathányaddal csökken.\nEzért a nyomás növelésekor a térfogat kisebb mértékben csökken, mint azt az ideális\ngáztörvény alapján várnánk.\nA gázmolekulák között ható vonzóerőket ( kölcsönhatásokat ) nem lehet elhanyagolni.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-25",
    "num": 25,
    "topic": "Halmazállapotok és fázisegyensúly",
    "question": "Sorolja fel a folyékony halmazállapot jellemzőit, ismertesse a molekulák között ható kohéziós erők hatását részletesen! (felületi feszültség, nedvesítés, kapilláris hatás – mit tud ezekről? Ábra!)",
    "answer": "A kinetikus elmélet szerint a folyékony halmazállapotot a következők jellemzik :\n• A részecskék között számottevő vonzóerők működnek\n• A részecskék a közöttük ható vonzó- és taszítóerők egyensúlyának megfelelő\ntávolságban helyezkednek el egymástól.\n• A folyékony anyagok térfogata viszonylag állandó és nagy erőhatásokra is csak\nkismértékben változik\n• A részecskék kinetikai energiája a folyadékokban abszolút hőmérséklettel arányos\n• A folyadékokban a részecskék állandó rendezetlen mozgásban vannak, ezt bizonyítja\na folyadékok diffúziója, párolgása és a folyadékok könnyen bekövetkező\nalakváltozása.\nkohéziós /összetartó erők:\nfelületi feszültség: -felületi molekulák a fő tömeg felé törekszenek->a\nlehető legkisebb felület elérésére a cél. Egy új felület létrehozásához\nszükséges munka [N/m]\nelegyedési tulajdonság\n\nnedvesítés: folyadék molekulái\nés a szomszédos anyagok közti\nkölcsönhatás\nkapilláris hatás: emelkedés/süllyedés: folyadékoszlop súlya\n+folyadék és kapilláris fala közti adhéziós erő",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-26",
    "num": 26,
    "topic": "Halmazállapotok és fázisegyensúly",
    "question": "Sorolja fel a szilárd halmazállapot jellemzőit, és rajzolja le a leggyakoribb kristályrács-szerkezeteket!",
    "answer": "• nagy alak/térfogattartó képesség\n• molekulák: rezgőmozgás\n• globálisan rendezett állapot: kristályos → rögzített térbeli pozíciók\n• lokális rendezettség: amorf anyagoknál\n• kristályos szerkezet:\no szabályos elrendeződés, rögzített térbeli pozíciók\no csak rezgés lehetséges\no a szerkezettől függ a kristály sávstruktúrája, optikai tulajdonságai is",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-27",
    "num": 27,
    "topic": "Halmazállapotok és fázisegyensúly",
    "question": "Értelmezze a víz fázisdiagramját (görbék, hármaspont, kritikus pont), sorolja fel a megfelelő halmazállapot-változásokat!",
    "answer": "Hármaspont: (T)\nT=273,16 K\np=0,6117 kPa\nKritikus pont: (C)\nT=647 K\np=22,064 MPa\nHőmérséklet vagy nyomásváltozás hatására\nmegváltozik az anyag halmazállapota:\n◦ szilárd → olvadás → folyadék → párolgás →\ngőz, ◦ szilárd → szublimáció →\ngőz, ◦ gőz → kicsapódás vagy\nkondenzáció → folyadék →fagyás vagy\ndermedés → szilárd, ◦ gőz → kicsapódás vagy\nkondenzáció → szilárd",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-28",
    "num": 28,
    "topic": "Halmazállapotok és fázisegyensúly",
    "question": "Írja le, mit tud a plazma halmazállapotról!",
    "answer": "Hozzon példát plazma halmazállapottal hol találkozhatunk?\n(magas hőmérsékleten)gerjesztett ionizált gáz állapot\n• gázszerű halmazállapot\n• ionizált atomok vagy molekulák\n• nem kötött elektronok is\n• vezeti az elektromos áramot,mágnesezhető\nElőfordulása:\n• mesterségesen: plazmatv, neoncső\n• természetben: villámlás, gömbvillám, ionoszféra, világűrben",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-29",
    "num": 29,
    "topic": "Termodinamika",
    "question": "Hasonlítsa össze az intenzív és extenzív mennyiségeket, mi a kapcsolat közöttük! Két különböző termodinamikai rendszer esetén hogyan viselkednek?",
    "answer": "Intenzív mennyiségek: nem függ a vizsgált rendszer méretétől, mennyiségétől vagy tömegétől\n(méretinvariáns)\npl:hőmérséklet, nyomás, sűrűség, felületi feszültség, kémiai potenciál, koncentráció, moláris\ntérfogat, egyéb fajlagos és moláris mennyiségek\nExtenzív mennyiségek: függ a vizsgált rendszer méretétől, mennyiségétől\npl:tömeg, térfogat, hosszúság, elektromos ellenállás, entrópia, entalpia, energia\nKét extenzív menny. hányadosa -> intenzív mennyiség\npl: tömeg(ex)/térfogat(ex)= sűrűség(int)\nKét különböző rendszer összakapcsolása esetén: az extenzív mennyiségek összeadódnak, az\nintenzív mennyiségek kiegyenlítődnek",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-30",
    "num": 30,
    "topic": "Termodinamika",
    "question": "Ismertesse a termodinamika 0. és 1. főtételét, és következményeiket!",
    "answer": "0. főtétel: (Termodinamikai egyensúlyról)\nha A és B rendszer egyensúlyban van, valamint A és C is, akkor B és C is egyensúlyban vannak\negymással.\negyensúly: ha a kölcsönhatásokat jellemző intenzív állapothatározók azonosak\n(pl. hőmérséklet,nyomás)\naz egyensúlyából önként nem mozdul ki a rendszer\n1.főtétel: ( Energiamegmaradás törvénye)\nEgy nyugvó és zárt rendszer belső energiáját (∆U) megváltoztatni csak munkavégzéssel (W) és\nhőközléssel (Q) lehet.\nenergiát nem lehet a semmiből létrehozni, vagy megsemmisíteni, átalakul egyik formájából a\nmásikba - nem lehet olyan periodikusan működő gépet (örökmozgót) létrehozni, amelyik\nhőfelvétel nélkül képes lenne munkát végezni (azaz nincs elsőfajú perpetuum mobile)",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-31",
    "num": 31,
    "topic": "Termodinamika",
    "question": "Ismertesse a termodinamika 2. és 3. főtételét, és következményeiket!",
    "answer": "2.főtétel: (Entrópia)\nAmikor 2 termodinamikai rendszer kapcsolatba kerül egymással az entrópiájuk növekszik az\negyensúlyi állapotig. - Spontán folyamatokban (amelyek az egyensúly elérésére törekednek) az\nentrópia növekszik\nEntrópia (S): molekuláris rendezetlenség mértéke, állapotok termodinamikai valószínűségének\nmértéke (w)\nKövetkezmény:\nnem lehet olyan periodikusan működő gépet (örökmozgót) létrehozni, amelyik a felvett hőt\nteljes mértékben munkává tudja alakítani, azaz nincs másodfajú perpetuum mobile\n3.főtétel: (Abszolút nulla fok)\nAbszolút nulla fokon egy tökéletes kristály entrópiája nulla. Az abszolút 0 fok nem érhető el ->\nnincs teljesen tökéletes kristály\nHa egy rendszer aszimptotikusan megközelíti az abszolút 0 fokot, minden folyamat abbamarad\nés a rendszer entrópiájának értéke egy minimum érték felé tart aszimptotikusan.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-32",
    "num": 32,
    "topic": "Termodinamika",
    "question": "Részletezze az entalpiáról tanultakat! A reakcióhő milyen különböző formáit ismeri?",
    "answer": "Az entalpia (jele H, mértékegysége J) hasonlóan a belső energiához extenzív mennyiség, egy\nzárt rendszer - felépítésétől függő - összes energiatartalmát jelenti. Tartalmazza a rendszert\nalkotó részecskék egyenesvonalú mozgási energiáját, rezgési és forgási energiáját az atomok és a\nmolekulák elektronjainak energiáját és az atommagokon belüli kötési energiákat. (Térfogati\nmunka, és belső energia összege)\nReakcióhő: az a hőmennyiség, amelyik elnyelődik/felszabadul, amikor a reakcióegyenlet\nsztöchiometriai együtthatóinak megfelelő átalakulás végbemegy.\nA sztöchiometriai egyenletből - termokémiai egyenletet, ha: feltüntetjük az anyagok\nhalmazállapotát és képződéshőket. Ha a jobb és bal oldalak képződéshőjét összeadjuk,\nmegkapjuk az ún. reakcióhőt. Ha a reakcióhő negatív, a folyamat exoterm, pozitív reakcióhő\nestén a folyamat endoterm. A kémiai folyamatok reakcióhője csak a kezdeti és végállapottól függ.\n\nfajtái:\nKépződéshő: Σ Kötési energia, az a reakcióhő, amikor az anyag 1 mólnyi mennyisége elemi\nrészeiből képződik (hm) elemek képződéshője = 0\nAtomizációs hő: Σ Kötésfelszakítási energia\nÉgéshő: mennyi energia szükséges 1 mol vegyület elégetéséhez O2-ben\nMódosulatváltozási hő",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-33",
    "num": 33,
    "topic": "Termodinamika",
    "question": "Részletezze a szabad entalpiaváltozásról tanultakat! Vizsgálja meg az egyensúlyi reakció irányát az entalpia változásának és az entrópia változásának függvényében!",
    "answer": "Entalpia : H=U+pV\n(H entalpia, U belső energia, p nyomás, V térfogat)\nÁllandó nyomáson tehát (vagyis amikor a rendszer szabadon tágulhat) a közölt hő az entalpia\nváltozását adja meg. Ha egy reakció ilyen körülmények között megy végbe, akkor tehát a\nfolyamathoz tartozó entalpiaváltozást célszerű megadni.\nszabadentalpia, vagy Gibbs-féle szabadenergia: G = H - TS\n(G szabadentalpia, H entalpia, T hőmérséklet, S entrópia)\nA folyamatok spontán a szabadentalpia csökkenés irányában mennek végbe. G extenzív\n(összeadódó) mennyiség, azaz keverékek esetében a szabadentalpia a komponensek\nszabadentalpiáinak összege.\nspontán végbemenő reverzibilis reakció spontán nem végbemenő\nA ΔGtől függően egy tendencia, hogy a kémiai reakciók melyik irányba folynak le spontán:",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-34",
    "num": 34,
    "topic": "Termodinamika",
    "question": "Milyen összefüggés van egy egyensúlyra vezető reakciónál az egyensúlyi állandó és a szabad entalpia-változás között? Ismertesse az egyensúlyi összetételt a szabad entalpia változásának függvényében!",
    "answer": "Ha egy rendszert állandó nyomáson és hőmérsékleten magára hagyunk, a termodinamika\ntörvényszerűségeinek megfelelően szabadentalpiája spontán módon csökken mindaddig, míg\nminimumát el nem éri.\nVan egy olyan reakcióelegy-összetétel, amelynél G-nek (szabadentalpia) minimuma van, azaz a\nrendszer egyensúlyi. Az egyensúlyi állapotra törekvést jellemzi az affinitás, mely a reakció során\nbekövetkező szabadentalpia-változás (–1)-szerese. Ez a makroszkopikusan végbemenő\nátalakulások hajtóereje. Egyensúlyi állapotba jutva a rendszerben további makroszkopikus\nváltozás nem történik, de molekuláris szinten az egyensúlyi állapot dinamikus, azaz azonos\nmértékű folytonos odavissza alakulás történik anélkül, hogy ez megváltoztatná az egyensúlyi\nelegy összetételét.\nfelírható a szabad entalpia változása:\nmivel:\nEgyensúlyban: kiterjeszthető folyadékfázis-beli egyensúlyokra:\nHa a szabadentalpia értéke negatív, akkor az egyensúlyi állandó (K) a termékek felé van eltolva.\nHa pozitív, akkor pedig akkor a kiindulásianyagok felé fog elmozdulni (ellentétes irányú\nreakció).",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-35",
    "num": 35,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Ismertesse az elegyszabályt 2 komponensű elegy gőztenziójára (Raoult-tv), és vizsgálja meg a komponensek közötti kohéziós erő hatását! Ábrázolja ezeket p - x diagramon is!",
    "answer": "Elegyszabály: az elegy tulajdonságai a komponensek tulajdonságaiból additívan tevődik össze.\n2 komponens esetén: A= az elegy valamely tulajdonsága\nRaoult törvény:\n\nHa a két anyag közti kohéziós erő\nnagyobb mint az egyes anyagokban külön-\nkülön, akkor a tenzió csökken.\nHa a két anyag közti kohéziós erő kisebb\nmint az egyes anyagokban külön-külön,\nakkor a tenzió megnő.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-36",
    "num": 36,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Az egyensúlyi állapotra vonatkozó kémiai potenciál kiegyenlítődésének segítségével mutassa meg az oldott anyag eloszlása hogyan számítható ki két nem keveredő folyadékfázis esetén? (pl. jód oldása víz és szén- tetraklorid oldószerekben)",
    "answer": "Megoszlási hányados:\n• Két egymással nem elegyedő\nfolyadék fázisban oldott anyag\n• Az anyag 2 fázisbeli kémiai potenciálja fog megegyezni egyensúly esetén (egyszerre\ntelítődik a 2 oldat)",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-37",
    "num": 37,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Ábrázolja és értelmezze a kétkomponensű elegyek folyadék-gőz fázisegyensúlyi diagramját (T - x diagram) ideális elegyekre (halgörbe)!",
    "answer": "Ábrázoljon egy melegítési görbét kb. x1f=0,75 összetételből kiindulva (1.\nkomponens legyen a kevésbé illékonyabb komponens)!\n\nMelegítési útvonal: lentről felfelé\nLehűlési útvonal: fentről lefelé\nGőzfázisban: (az ábrán-felül) az illékonyabb komponens(x2g) anyagmennyisége a nagyobb, a\nkisebb anyagmennyiségű komponens(x1g) értelem szerűen a kevésbé illékony.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-38",
    "num": 38,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Ábrázolja és értelmezze a kétkomponensű elegyek folyadék-gőz fázisegyensúlyi diagramját (T - x diagram) minimális forráspontú azeotróp összetétel esetén (pl. víz+etil-alkohol)! Jellemezze a fontosabb összetételeket és szétválasztási lehetőségeket!",
    "answer": "V= Vapor görbe- fölötte gázfázis\nkettő között: egyszerre van jelen a gáz és foly. fázis\nL=Likvidusz görbe-alatta foly. fázis\n/itt: az össztenziónak minimuma van\nt01, t02: forráspont\nHa az össztenziónak szélsőértéke van, akkor\negyensúlyban a gőz összetétele megegyezik a\nfolyadékéval.\nEzt a pontot nevezzük azeotróp pontnak. Azeotróp\nösszetételű folyadékot nem lehet desztillációval\nszétválasztani, mert a távozó gőz móltörtje ugyanakkora,\nmint a folyadéké.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-39",
    "num": 39,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Ábrázolja és értelmezze a kétkomponensű elegyek folyadék-gőz fázisegyensúlyi diagramját (T - x diagram) maximális forráspontú azeotróp összetétel esetén (pl. víz+sósav)! Jellemezze a fontosabb összetételeket és szétválasztási lehetőségeket!",
    "answer": "V= Vapor görbe- fölötte gázfázis\nkettő között: egyszerre van jelen a gáz és foly. fázis\nL=Likvidusz görbe-alatta foly. fázis\n/itt: az össztenziónak minimuma van\nt01, t02: forráspont\nHa az össztenziónak szélsőértéke van, akkor egyensúlyban\na gőz összetétele megegyezik a folyadékéval.\nEzt a pontot nevezzük azeotróp pontnak. Azeotróp\nösszetételű folyadékot nem lehet desztillációval\nszétválasztani, mert a távozó gőz móltörtje ugyanakkora,\nmint a folyadéké.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-40",
    "num": 40,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Vizsgálja meg a minimális összetételű azeotróp elegy folyadék-gőz fázisegyensúlyi viselkedését különböző folyadékfázis-összetételekből kiindulva! Írja le, hogy mit tapasztalhatunk!",
    "answer": "A minimális forráspontú (pozitív nyomásmaximumos) azeotróp elegy folyadék–gőz fázisegyensúlya (pl. etanol–víz: ~95,6% etanol, T_az ≈ 78,15 °C < 78,3 °C tiszta etanol < 100 °C víz):\n- Miért alakul ki? Az A–B molekulák közötti kölcsönhatás gyengébb, mint az A–A és B–B kölcsönhatások átlaga → pozitív eltérés a Raoult-törvénytől → a gőznyomás egy köztes összetételnél maximumot ér el, ezért a forráspont ugyanott minimumot (T_az) mutat.\n- A T–x fázisdiagramon a harmatpont- és forrpontgörbe ebben az x_az azeotróp pontban érinti egymást (itt x_folyadék = y_gőz).\n- Desztillációs viselkedés két tartományból indulva:\n  1. Ha az induló elegy összetétele x < x_az (A-ban szegényebb): a desztilláció során a gőz (párlat) az azeotróp összetétel felé dúsul, míg a lepárló lombikban (maradékban) a magasabb forráspontú tiszta komponens (pl. víz) marad vissza.\n  2. Ha x > x_az (A-ban dúsabb): a párlat itt is az x_az azeotróp összetétel felé tart (hiszen az a legalacsonyabb forráspontú elegy!), a maradékban pedig a másik tiszta komponens (tiszta etanol) dúsul fel.\n- Következmény: egyszerű vagy frakcionált desztillációval az azeotróp összetételnél (pl. 95,6% etanol) tovább egyik irányból sem lehet tisztítani az elegyet — ehhez harmadik komponens (pl. ciklohexán) vagy molekulaszita szükséges.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-41",
    "num": 41,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Ábrázolja és értelmezze a kétkomponensű elegyek szilárd-folyadék fázisegyensúlyi diagramját (T - x diagram) eutektikus összetétel esetén (pl. víz+NaCl)! Jellemezze a fontosabb összetételeket és szétválasztási lehetőségeket!",
    "answer": "Sok olyan anyagpár létezik, amelyek folyadékfázisban (az olvadáspontjuk fölött) korlátlanul\nelegyednek egymásban, viszont szilárd fázisban nem elegyednek. Ez utóbbi azt jelenti, hogy a\nmolekulák nem épülnek be egymás kristályrácsába, a komponensek külön-külön\nkristályosodnak.\nFolyadékfázisban elegyedő, szilárd fázisban nem elegyedő komponenspár fázisdiagramja:\nNaCl, és H2O jelöli a tiszta\nkomponenseket, amelyeknek\nolvadáspontja (fagyáspontja) T.\nAz ezekből kiinduló, és az E pontban\ntalálkozó görbéket fagyáspont-\ngörbéknek (oldhatósági\ngörbéknek) nevezzük. Az elnevezés\narra utal, hogy adott összetételű\nfolyadékelegy hűtés során milyen\nhőmérsékleten kezd megszilárdulni.\nAz olvadáspontgörbe egy vízszintes\negyenes, ami azt jelenti, hogy bármilyen összetételű kristálykeveréket melegítünk, ezen a\nhőmérsékleten kezd megolvadni.\n\nAz olvadék összetételét a \"találkozási pont\" eutektikus pont mutatja. Az eutektikus pont adatai\naz eutektikus összetétel és eutektikus hőmérséklet. Az eutektikus hőmérsékleten három fázis\nvan egyensúlyban: tiszta szilárd NaCl, tiszta szilárd H2O és eutektikus összetételű olvadék.\nAmikor elérjük az eutektikus hőmérsékletet, elkezd a rendszer olvadni. Az olvadék eutektikus\nösszetételű. Egy darabig három fázis van jelen, miközben a hőmérséklet nem változik. Olvadás\nközben mindkét szilárd fázis mennyisége csökken. A szilárd fázisok közül először a H2O fogy el,\nezután tovább melegszik a rendszer, és egy darabig tiszta szilárd NaCl és NaCl-ra telített olvadék\nvan egyensúlyban.\nTehát a hőmérséklet növelésével kinyerhető NaCl, amint a H2O távozik a rendszerből.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-42",
    "num": 42,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Értelmezze a kétkomponensű elegyek szilárd-folyadék fázisegyensúlyi diagramját (T - x diagram) eutektikus összetétel esetén (pl. víz+NaCl)!",
    "answer": "Vizsgálja meg az oldhatóság szempontjából a diagramot!\nSok olyan anyagpár létezik, amelyek folyadékfázisban (az olvadáspontjuk fölött) korlátlanul\nelegyednek egymásban, viszont szilárd fázisban nem elegyednek. Ez utóbbi azt jelenti, hogy a\nmolekulák nem épülnek be egymás kristályrácsába, a komponensek külön-külön\nkristályosodnak.\nFolyadékfázisban elegyedő, szilárd fázisban nem elegyedő komponenspár fázisdiagramja:\nA görbéket oldhatósági görbéknek\nnevezzük. A bal oldali görbéről az\nNaCl oldhatóságát, a jobb oldaliról a\nH2O oldhatóságát olvashatjuk le\nkülönböző hőmérsékleteken.\nAz olvadáspontgörbe egy vízszintes\negyenes, ami azt jelenti, hogy\nbármilyen összetételű\nkristálykeveréket melegítünk, ezen a\nhőmérsékleten kezd megolvadni.\nAz olvadék összetételét a 2 görbe+ az\negyenes találkozási pontja, az eutektikus pont mutatja.\nOldhatóság változása a hőmérséklettel: korlátolt oldhatóság (összetétel megfelelő határok\nközött)",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-43",
    "num": 43,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Vizsgálja meg az eutektikus összetételű elegy szilárd-folyadék fázisegyensúlyi viselkedését különböző összetételekből kiindulva melegítés, valamint hűtés esetére is! Írja le, hogy mit tapasztalhatunk!",
    "answer": "Szilárd – folyadék fázisegyensúly:\nSok olyan anyagpár létezik, amelyek folyadékfázisban (az olvadáspontjuk fölött) korlátlanul\nelegyednek egymásban, viszont szilárd fázisban nem elegyednek. Ez utóbbi azt jelenti, hogy a\nmolekulák nem épülnek be egymás kristályrácsába, a komponensek külön-külön\nkristályosodnak.\n\nMelegítés:\nI. először eutektikum, majd később elegy\nII. csak eutektikum\nIII. először eutektikum, majd elegy\nHűtés:\nI. 1-es anyag tisztán, majd eutektikum\nII. csak eutektikum\nIII. 2-es anyag, majd eutektikum\neutektikum: két v. több összetevő olyan elegye, amelynek az\nösszetevőinél alacsonyabb az olvadáspontja",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-44",
    "num": 44,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Ismertesse, hogy mit jelent híg oldatok esetén a kolligatív tulajdonság és foglalja össze a tanult 4 kolligatív tulajdonságot!",
    "answer": "Kolligatív az a tulajdonság, amely csak az oldószer anyagi minőségétől függenek, az oldott\nanyagétól nem.\nA híg oldatok törvénye a tiszta anyagok fázisdiagramján szemléltethetők.\ntenziócsökkenés(Δp): moláris tömeg meghatározásához használható\nfagyáspontcsökkenés(ΔmT): a tiszta oldószerhez viszonyítva az egyensúlyi hármaspont a\nkisebb hőmérséklet felé tolódik\nforráspontemelkedés(ΔbT): a tiszta oldószerhez viszonyítva az egyensúlyi forráspont megnő.\n• híg oldat szükséges (cR<1)\n• oldódjon az anyag az oldószerben\n• kémiai reakció ne lépjen fel\n• kifagyásnál csak az oldószer fagy ki (ld. fázisegyensúly)\nozmózisnyomás: ha egy oldat és egy más koncentrációjú oldat féligáteresztő hártyán keresztül\nérintkezik, akkor önként folyamat játszódik le, hogy a koncentráció kiegyenlítődjön.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-45",
    "num": 45,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Írja le a forráspontemelkedés és a fagyáspontcsökkenés jelenségét! A híg oldat melyik tulajdonságával arányos? Mutassa be a víz fázisdiagramján ezeket a változásokat!",
    "answer": "A tenziócsökkenés következtében ideális híg oldatok forráspontja magasabb, fagyáspontja\nalacsonyabb, mint a tiszta oldószeré. Az oldat forráspontja (fagyáspontja) ill. a tiszta oldószer\nforráspontja (fagyáspontja) közötti különbséget forráspontemelkedésnek\n(fagyáspontcsökkenésnek) nevezzük.\nFagyáspont-csökkenés(ΔmT): oldat esetében a tiszta oldószerhez viszonyítva az egyensúlyi\nhármaspont a kisebb hőmérséklet felé eltolódik. Ennek a nagysága az oldott komponens\nmolalitásával (mB) egyenesen arányos, az arányossági tényező az oldószer anyagi állandója az\nún. molális fagyáspontcsökkenés.\nForráspont-emelkedés (ΔbT): oldat esetében a tiszta oldószerhez viszonyítva az egyensúlyi\nforráspont megnő. Ennek a nagysága az oldott komponens molalitásával (mB) egyenesen\narányos, az arányossági tényező az oldószer anyagi állandója az ún. molális forráspont-\nnövekedés.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-46",
    "num": 46,
    "topic": "Elegyek, fázisdiagramok és kolligatív tulajdonságok",
    "question": "Ismertesse az ozmózisnyomás jelenségét, és a Pfeffer-Van't Hoff törvényt!",
    "answer": "Mire lehet felhasználni, és mutassa meg, hogy miért nem érdemes infúzióba\ndesztillált vizet tölteni? Mi történne ilyen esetben?\nEgy féligáteresztő hártyával, melyen csak az oldószer részecskéi jutnak át, elválasztunk két\nkülönböző koncentrációjú oldatot. A koncentráció kiegyenlítődése céljából az oldószer\nrészecskéi mozgásba kezdenek, mely végállapotában a koncentrációkülönbség megszűnik.\nEz nyomással ellensúlyozható ~ ozmózisnyomás\nPfeffer (állandó hőmérsékleten):\nVan’t Hoff (hőmérsékletfüggés):\negyesítve: Pfeffer - Van’t Hoff:\nFelhasználás: pl.: moláris tömeg meghatározására jó, nagy effektusokat lehet észlelni (pl.\npolimer tömegének meghatározása)\n\nA desztillált víz azért nem alkalmas infúziónak, mivel az izotóniás oldattal szemben csak az\noldószer molekuláit tartalmazza (víz), és az ozmózisnyomás következtében a víz a\nvörösvértestbe áramlana, ami annak a „pusztulását okozná” (hipotóniás oldat).",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-47",
    "num": 47,
    "topic": "Elektrokémia",
    "question": "Jellemezze az elektrolitokat! Elektrokémiában milyen töltésvándorlásokat ismer? Mi megy végbe a határfelületeken? Mi az elektródpotenciál, és az mitől alakul ki?",
    "answer": "Elektrolit: olyan oldatok, amelyekben szabad ionok, töltéssel rendelkező molekulák találhatók,\namelyek az elektromos töltést tudják szállítani (ionos vezetők; vízben ionok, hidrátburokkal;\nsóolvadékok)\nmérhető tulajdonságuk: vezetőképesség\na töltések vándorlása = vezetés\nelektron – szilárd anyagokban (pl. fémekben) - elsőfajú vezető\nion – folyadékokban, elektrolitban - másodfajú vezető\n(szilárd-folyadék fázishatáron játszódik le)\nFázishatáron: elektronvezetésből ionvezetésbe megy át a töltésvándorlás, vagy a fordított\nirányba. Ha a folyamat: önként megy végbe: galvánelemek; külső erő (elektromos erő) hatására\nmegy végbe: elektrolízis\nElektródpotenciál:\nFém elektródot, elektrolit oldatba merítünk. Ha az elektron nem távozik el az elektrolit és a fém\nhatárfelületéről, akkor az anódon elektronfelesleg, az oldatban pedig kation-többlet alakul ki,\nami egy elektrokémiai kettős réteget hoz létre, ami potenciálkülönbséget okoz. A katódon\nelektron hiány, tehát pozitív töltésfelesleg, a vele érintkező elektrolitban pedig az anionok\nfeleslege lép fel.\nA standardpotenciál: a fémek ionjainak egységnyi koncentrációjú oldatában mért\npotenciálértéke a hidrogénionokéhoz viszonyítva.\nAz elektródpotenciál függ:\n• az anyagi minőségtől\n• az ion aktivitástól\n• a hőmérséklettől\n• a nyomástól",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-48",
    "num": 48,
    "topic": "Elektrokémia",
    "question": "Definiálja az elektromotoros erőt! Galváncella esetén hogyan vezethető le?",
    "answer": "Mi a kapcsolata a koncentrációkkal? (Nernst egyenlet!)\nElektromotoros erő: Az áramforrás azon képessége, amellyel saját belső feszültségét\nlétrehozza. Kiszámítható bármely galvánelem két elektródjának potenciálkülönbségeként. Az\nelektromotoros erő értéke megegyezés szerint csak pozitív lehet, ezért mindig a katód\npotenciáljából vonják ki az anódét: EMF = ε+ - ε-\nDaniell elem elektromotoros ereje:\nRedukció és oxidáció megy végbe\n\n(minél pozitívabb a redox potenciál, annál oxidálóbb hatású a folyamat)\nMegfigyelhető, hogy az oxidált forma koncentrációját növelve - ahol c(redukált forma ) állandó,\nnövekszik az elektródpotenciál, ezzel ellentétben a redukált forma koncentrációját növelve - ox.\nforma konc. áll., az elektródpotenciál csökken.",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-49",
    "num": 49,
    "topic": "Elektrokémia",
    "question": "Ismertesse mind a koncentrációs, mind galvánelemeket az elektródokon végbemenő folyamatokkal!",
    "answer": "Koncentrációs cella:\nFelépítése: elektród | xM oldat || yM odat| elektród\n(-)Anód: oxidáció:\nfémoldódás\n(+)Katód: redukció:\nfémkiválás\nGalvánelem(Daniel elem): Galváncellákban kémiai energia alakul át elektromos munkává\nFelépítése: elektród(fém1) |fém1ion(aq)||fém2 ion(aq) | elektród(fém2)\nReakciók:\n(+)Katód: redukció:\nfémkiválás\n(-)Anód: oxidáció:\nfémoldódás",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-50",
    "num": 50,
    "topic": "Elektrokémia",
    "question": "Ismertessen részletesen egy önként végbemenő elektrokémiai rendszert, azaz galváncellát az elektródokon végbemenő folyamatokkal! Ábra!",
    "answer": "Felépítése: elektród(fém1) |fém1ion(aq)||fém2 ion(aq) | elektród(fém2)\n(+)Katód: redukció\n(fémkiválás)\n(-)Anód: oxidáció\n(fémoldódás)",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-51",
    "num": 51,
    "topic": "Elektrokémia",
    "question": "Ismertesse Faraday I. és II. törvényét!",
    "answer": "Faraday I. törvénye (1834): Az elektrolízis során az elektródokon képződő anyag tömege (m)\narányos az áthaladó elektromos töltésmennyiséggel (Q).\nFaraday II. törvénye: Adott elektromos töltésmennyiséggel elektrolizált anyag mennyisége\narányos az anyag kémiai egyenértéksúlyával. Más szavakkal: azonos töltésmennyiség különböző\nelektrolitokból kémiailag egyenértékű anyagmennyiséget választ ki.\negyesítve: n az átalakított mólok száma: n=I*t / z*F",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  },
  {
    "id": "alap-52",
    "num": 52,
    "topic": "Elektrokémia",
    "question": "Ismertesse az elektrolízis jelenségét legalább egy példával illusztrálva, ismertetve az elektródokon végbemenő folyamatokkal!",
    "answer": "Elektrolizáló cella: elektromos energiát alakít át kémiai energiává.\nA nátrium-klorid olvadékának elektrolízise során olyan elektródákat kell használni, melyek nem\nreagálnak az elektrolízis termékeivel, a klórgázzal és a fémnátriummal.\nNaCl elektrolízis:\n(-)Katód: redukció –nátriumion (+)Anód: oxidáció – kloridion",
    "overlapsOrganic": false,
    "organicModuleId": null,
    "organicNote": null
  }
];
