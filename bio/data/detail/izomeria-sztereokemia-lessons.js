// Slide-level detail layer for module: izomeria-sztereokemia (Lessons)

export const LESSON_DETAIL = {
  "izo-oszt": {
    blocks: [
      {
        t: "h",
        text: "Az izoméria fogalma és teljes osztályozási fája",
        ref: "Szerves ea · 86–87. dia",
      },
      {
        t: "p",
        text: "**Izomerek** azok a különböző kémiai vegyületek, amelyeknek **azonos az összegképletük**, de **eltérő a szerkezetük**. A szerves kémia az izomériát két nagy főágra osztja aszerint, hogy az atomok kapcsolódási sorrendje (kötésgráfja, azaz konstitúciója) eltér-e vagy megegyezik:",
      },
      {
        t: "ul",
        items: [
          "**Konstitúciós (szerkezeti vagy struktúr-) izomerek**: az atomok kapcsolódási sorrendje (konnektivitása) eltérő. Ide tartozik a szénváz-izoméria, a helyzeti (regio-) izoméria, a funkciós csoport izoméria, valamint különleges, dinamikus alcsoportként a **tautoméria** (keto–enol, laktim–laktám, gyűrű–lánc tautoméria).",
          "**Sztereoizomerek**: az atomok kapcsolódási sorrendje teljesen megegyezik, kizárólag a kölcsönös térbeli elrendeződésük tér el. Ezen belül két merőleges szempont szerint ágaznak tovább: tükörképi viszony szerint **enantiomerekre** (fedésbe nem hozható tükörképi párok) és **diasztereomerekre** (nem enantiomer sztereoizomerek), átalakíthatóság szerint pedig **konfigurációs** (kötésmenti rotációval nem alakíthatók egymásba) és **konformációs** (σ-kötés körüli elfordulással, kötésfelszakítás nélkül egymásba alakuló) izomerekre.",
        ],
      },
      {
        t: "table",
        head: ["Sztereoizomer-osztály", "Kötésmenti rotációval átalakul?", "Tükörképi pár?", "Előadás szerinti fő példák"],
        rows: [
          ["Konfigurációs enantiomerek (optikai izomerek)", "Nem (kötésbontás kell)", "Igen", "Centrális kiralitás, axiális kiralitás (allének, spiránok), helikális kiralitás"],
          ["Konformációs enantiomerek", "Igen (függ az energiagáttól)", "Igen", "Atropizomerek, csavart kádak, gauche és antiklinális alkán-konformerek"],
          ["Konfigurációs diasztereomerek (akirális)", "Nem", "Nem", "Alkének E/Z (cisz–transz) izomerjei, diszubsztituált cikloalkánok, kondenzált bicikloalkánok (dekalin)"],
          ["Konfigurációs diasztereomerek (királis)", "Nem", "Nem", "Több kiralitáscentrumot tartalmazó nem tükörképi párok (pl. 2,3-dibrómpentán epimerjei)"],
          ["Konformációs diasztereomerek", "Igen", "Nem", "Alkánok rotációs izomerjei (anti vs gauche), ciklohexán szék–kád izomerjei"],
        ],
        caption: "A sztereoizomerek négyes felosztása az előadás 87. diája alapján.",
      },
      {
        t: "h",
        text: "Konstitúciós izoméria, telítetlenségi fok (DBE) és kombinatorikus robbanás",
        ref: "Szerves ea · 88–90. dia",
      },
      {
        t: "p",
        text: "A konstitúciós izomerek különálló, eltérő fizikai és kémiai tulajdonságú vegyületek. Az előadás az alábbi alaptípusokat emeli ki: **funkciós csoport izoméria** (`CH₃OCH₃` dimetil-éter vs `CH₃CH₂OH` etanol), **szénváz-izoméria** (`n-bután` vs `izobután`; `n-pentán` vs `izopentán` vs `neopentán`), valamint **helyzeti izoméria** (`pent-1-én` vs `pent-2-én`, illetve `1-klórpropán` vs `2-klórpropán`).",
      },
      {
        t: "callout",
        kind: "formula",
        text: "**DBE (Double Bond Equivalent, telítetlenségi fok)**: egy gyűrű az összetétel szempontjából pontosan ekvivalens egy kettős kötéssel (`DBE = 1`), mert mindkettő 2 hidrogénatommal csökkenti a telített nyílt láncú alkán (`CₙH₂ₙ₊₂`) hidrogénszámát. Általános képlete: `DBE = C + 1 − (H + X − N) / 2`. Ezért a `C₅H₁₀` (`DBE = 1`) képlethez egyszerre tartoznak nyílt láncú alkének (`pent-1-én`, `pent-2-én`) és telített gyűrűk (`ciklopentán`, `metilciklobután`).",
      },
      {
        t: "p",
        text: "A szénatomok számával a konstitúciós izomerek száma exponenciálisan nő (90. dia). Már egyszerű alkánoknál (`CₙH₂ₙ₊₂`) és monoszubsztituált származékaiknál (`CₙH₂ₙ₊₁X`) látványos ez a növekedés:",
      },
      {
        t: "table",
        head: ["Szénatomszám", "Alkán szénvázak (CₙH₂ₙ₊₂)", "Monoszubsztituált származékok (CₙH₂ₙ₊₁X)"],
        rows: [
          ["C₂", "1 (etán)", "1"],
          ["C₃", "1 (propán)", "2 (1-X-propán, 2-X-propán)"],
          ["C₄", "2 (n-bután, izobután)", "4 (n-butil, szek-butil, izobutil, terc-butil)"],
          ["C₅", "3 (n-pentán, izopentán, neopentán)", "8"],
          ["C₆", "5 fajta", "18 fajta"],
          ["C₇", "9 fajta", "74 fajta"],
        ],
        caption: "Konstitúciós izomerek számának növekedése C₂-től C₇-ig (Szerves ea · 90. dia).",
      },
      {
        t: "h",
        text: "Regioizoméria kémiai reakciókban",
        ref: "Szerves ea · 91. dia",
      },
      {
        t: "p",
        text: "A **regioizoméria** a helyzeti (szerkezeti) izoméria reakciókémiai megjelenése: amikor egy kiindulási anyagból egy reakció során az új kötés többféle pozícióban is kialakulhat, eltérő kapcsolódási sorrendű **regioizomer termékek** jönnek létre. Az előadás két klasszikus példája:",
      },
      {
        t: "ul",
        items: [
          "**Két regioizomer termék (alkén + HBr addíció)**: α-metilsztirol (`Ph–C(CH₃)=CH₂`) és `HBr` reakciójában a brómatom kapcsolódhat a belső, tercier benziles szénre (`Ph–C(Br)(CH₃)–CH₃`, Markovnyikov-termék) vagy a terminális szénre (`Ph–CH(CH₃)–CH₂Br`, anti-Markovnyikov-termék).",
          "**Három regioizomer termék (aromás elektrofil szubsztitúció)**: anizol (`Ph–OCH₃`) brómozásakor (`Br₂ / FeBr₃`) a brómatom a metoxicsoporthoz képest *orto-* (2-), *meta-* (3-) vagy *para-* (4-) helyzetbe léphet be, így három regioizomer brómanizol keletkezhet.",
        ],
      },
      {
        t: "h",
        text: "Tautoméria: dinamikus szerkezeti izoméria és SMILES vs InChI",
        ref: "Szerves ea · 88., 92–93. dia",
      },
      {
        t: "p",
        text: "A **tautomerek** olyan konstitúciós izomerek, amelyek egy **mobilis hidrogénatom (proton)** és egy **kettős kötés** helyzetében különböznek, és kis aktiválási gáttal, gyors, reverzibilis protoncsere révén folyamatosan átalakulnak egymásba. Emiatt ugyanaz a vegyület kétféle szerkezettel is reagálhat. Három fő típusa a **keto–enol (oxo–enol)**, a **laktim–laktám** és a **gyűrű–lánc** tautoméria (utóbbi a monoszacharidok nyílt aldehid ↔ gyűrűs félacetál egyensúlya).",
      },
      {
        t: "table",
        head: ["Rendszer", "Keto / laktám forma aránya", "Enol / laktim forma aránya", "Megjegyzés (pKa / stabilizálás)"],
        rows: [
          ["Aceton (`CH₃–C(=O)–CH₃`)", "99,99975%", "0,00025%", "pKa = 20; a C=O kötés erősebb, mint a C=C + O–H kombináció"],
          ["Acetilaceton (`CH₃–CO–CH₂–CO–CH₃`)", "20%", "80%", "pKa = 9; az enol konjugált rendszert és 6-tagú intramolekuláris H-kötéses gyűrűt képez"],
          ["Piroszőlősav (`CH₃–C(=O)–COOH`)", "Domináns oxo-forma", "Kisebb enol-forma (`CH₂=C(OH)–COOH`)", "88. dia példája a gyors, reverzibilis protoncserére"],
          ["Uracil (nukleobázis)", "Stabil „aminos” (dilaktám) forma", "Instabil egyszeres és kétszeres fenolos (laktim) formák", "A dilaktám forma biztosítja a szabályos Watson–Crick H-kötéseket"],
        ],
        caption: "Tautomeria-egyensúlyok és arányok a 88. és 92. dia alapján.",
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért dominál az acetonnál a keto forma (99,99975%), míg az acetilacetonnál az enol (80%)?** Kötési energiák szempontjából egy `C=O + C–H` kötéskombináció kb. 45–60 kJ/mol-lal stabilabb, mint a `C=C + O–H` együttes, ezért egyszerű ketonoknál a keto-forma elsöprő túlsúlyban van. Az 1,3-diketon acetilaceton enoljában azonban két extra stabilizáló tényező is belép: (1) a kialakuló `C=C` kötés konjugációba lép a másik `C=O` csoporttal, és (2) az enol `-OH` hidrogénje a másik karbonil oxigénjével feszülésmentes, **6-tagú gyűrűs intramolekuláris hidrogénkötést** képez. Ez a két hatás megfordítja az egyensúlyt és 11 nagyságrenddel csökkenti a `pKa`-t (20 → 9).",
      },
      {
        t: "mono",
        lines: [
          "Uracil tautomerjeinek SMILES kódjai (explicit tautomerek — 93. dia):",
          "  C1(=O)C=CNC(=O)N1     dilaktám (stabil 'aminos' forma)",
          "  C1(O)C=CNC(=O)N=1     egyszeres laktim (instabil egyszeres fenolos forma)",
          "  C1(O)C=CN=C(O)N=1     dilaktim (instabil kétszeres fenolos forma)",
          "",
          "Uracil InChI kódja (mobilis hidrogénréteggel mindháromra AZONOS):",
          "  InChI=1S/C4H4N2O2/c7-3-1-2-5-4(8)6-3/h1-2H,(H2,5,6,7,8)",
        ],
      },
      {
        t: "h",
        text: "Konfigurációs vs konformációs izoméria és az alkének cisz–transz (E/Z) izomériája",
        ref: "Szerves ea · 86–87., 94–95. dia",
      },
      {
        t: "p",
        text: "A sztereoizomerek alapvető energetikai vízválasztója a **rotációs gát**: ha két térbeli forma közötti átalakuláshoz kovalens kötést (például egy `C=C` π-kötést, ~260 kJ/mol, vagy egy királis szén σ-kötését) kell felszakítani, akkor **konfigurációs izomerekről** beszélünk — ezek szobahőmérsékleten önálló, izolálható vegyületek. Ha viszont csupán egyszeres σ-kötések körüli elfordulás (rotációs gát jellemzően ~12–21 kJ/mol, ciklohexán gyűrűátfordulásnál ~45 kJ/mol) viszi át egyiket a másikba, akkor **konformációs izomerekről (konformerekről)** van szó, amelyek szobahőmérsékleten gyors dinamikus egyensúlyban vannak, ezért többnyire nem különíthetők el önálló „igazi” izomerként.",
      },
      {
        t: "p",
        text: "Alkénekben a `C=C` kettős kötés π-átfedése megakadályozza a szabad rotációt. **Szükséges és elégséges feltétel** a cisz–transz (általánosabban CIP-alapú *Z/E*) izoméria fellépéséhez, hogy **mindkét kettős kötésű szénatomhoz két különböző szubsztituens** kapcsolódjon. Például a `but-2-én` létezik `cisz-but-2-én` és `transz-but-2-én` formában (sztereoizomerek), míg a `but-1-én` (`H₂C=CH–CH₂CH₃`, egyik szénen két azonos H) és a `2-metilbut-2-én` (`(CH₃)₂C=CH–CH₃`, egyik szénen két azonos `CH₃`) nem mutat cisz–transz izomériát. A `but-1-én` és a `but-2-én` egymásnak konstitúciós izomerjei.",
      },
      {
        t: "mono",
        lines: [
          "Alkének cisz–transz jelölése SMILES-ban és InChI-ban (95. dia):",
          "  cisz-but-2-én:   C/C=C\\C   vagy   C\\C=C/C",
          "                   InChI=1/C4H8/c1-3-4-2/h3-4H,1-2H3/b4-3-",
          "  transz-but-2-én: C/C=C/C   vagy   C\\C=C\\C",
          "                   InChI=1/C4H8/c1-3-4-2/h3-4H,1-2H3/b4-3+",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Gyakori SMILES-tévesztés**: a `/` és `\\` jelek az irányított lánc mentén a kötés „felfelé” vagy „lefelé” dőlését jelzik. A `C/C=C/C` ezért **transz** (az első metil felfelé jön be a C=C-be, tehát lefelé áll a kettős kötéshez képest, a második felfelé megy ki — ellentétes oldalon vannak!), míg a `C/C=C\\C` a **cisz** (mindkét metil azonos oldalon áll). Ezt a 117. dián lévő szabály is megerősíti: két egyforma jel (`/ ... /` vagy `\\ ... \\`) esetén a nem zárójelezett lánc-ligandumok a kettős kötés ellentétes oldalán (transz), két különböző jel (`/ ... \\`) esetén az azonos oldalán (cisz) állnak!",
      },
      {
        t: "h",
        text: "Cisz–transz izoméria cikloalkánokban és policiklusos gyűrűkben",
        ref: "Szerves ea · 96–102. dia",
      },
      {
        t: "p",
        text: "Diszubsztituált cikloalkánokban a gyűrűs szerkezet korlátozza a C–C kötések szabad 360°-os elfordulását, így a gyűrű közép-síkjához képest két szubsztituens állhat azonos oldalon (**cisz**) vagy ellentétes oldalon (**transz**). Ezek valódi **konfigurációs diasztereomerek**, amelyek eltérő fiziko-kémiai paraméterekkel (op., fp.) rendelkeznek, és **a gyűrűátfordulás (szék ⇌ szék) SOHA nem változtatja meg a cisz vagy transz konfigurációt**!",
      },
      {
        t: "table",
        head: ["Vegyület", "cisz izomer adatai", "transz izomer adatai", "Konformációs megjegyzés"],
        rows: [
          ["1,2-dimetilciklopentán", "fp. 100 °C", "fp. 92 °C", "Két szomszédos szubsztituens"],
          ["1,3-dimetilciklopentán", "fp. 91 °C", "fp. 92 °C", "1,3-helyzetű szubsztituensek"],
          ["1,2-dimetilciklohexán", "op. −50,1 °C · fp. 130 °C", "op. −89,4 °C · fp. 123,7 °C", "cisz: (a,e) ⇌ (e,a); transz: (e,e) domináns ⇌ (a,a)"],
          ["1,3-dimetilciklohexán", "op. −76 °C · fp. 120 °C", "op. −90 °C · fp. 124 °C", "cisz: (e,e) domináns ⇌ (a,a); transz: (a,e) ⇌ (e,a)"],
          ["1,4-dimetilciklohexán", "op. −87 °C · fp. 124 °C", "op. −37 °C · fp. 120 °C", "transz-(e,e) >99% vs transz-(a,a) <1%; cisz-(a,e) két ekvivalens szék"],
          ["Dekalin (biciklo[4.4.0]dekán)", "fp. 195 °C", "fp. 185,5 °C", "cisz: (a,e) anelláció (hajlított, flexibilis); transz: (e,e) anelláció (merev, síkszerű)"],
        ],
        caption: "Cisz–transz cikloalkánok és dekalin fizikai adatai és szék-egyensúlyai (Szerves ea · 97–102. dia).",
      },
      {
        t: "p",
        text: "A több gyűrűt tartalmazó (policiklusos) vegyületek három fő szerkezeti típusát mutatja be a 101–102. dia: (1) **kondenzált (fused) biciklusok** — két szomszédos közös atom (hídfő-szénatomok), pl. `biciklo[4.4.0]dekán` (**dekalin**); (2) **áthidalt (bridged) biciklusok** — nem szomszédos közös hídfő-szénatomok, pl. `biciklo[2.2.1]heptán` (**norbornán**) és a természetes alkaloid **kokain**; (3) **spirociklusos** vegyületek — pontosan egy közös szénatom, pl. `spiro[4.4]nonán`. A dekalin cisz–transz izomériája közvetlen analógja az 1,2-dimetilciklohexánénak: a `cisz-dekalinban` a második gyűrű az egyik hídfőn axiálisan, a másikon ekvatoriálisan kapcsolódik (mindkét hídfő-H azonos oldalon), míg a `transz-dekalinban` mindkét gyűrűkötés ekvatoriális, ami rendkívül stabil, de gyűrűátfordulásra képtelen (merev) szerkezetet ad.",
      },
      {
        t: "example",
        title: "Mintafeladat 1: Miért marad a transz-1,4-dimetilciklohexán gyűrűátfordulás után is transz? (99–100. dia)",
        steps: [
          "1. lépés: Rajzoljuk fel a `transz-1,4-dimetilciklohexán` stabilabb szék konformációját. C1-en a `-CH₃` a **felső** ekvatoriális kötésen, a `-H` az alsó axiálison áll; C4-en a `-CH₃` az **alsó** ekvatoriális kötésen, a `-H` a felső axiálison áll → egyik metil „fel”, a másik „le” néz (transz, diekvatoriális, >99%).",
          "2. lépés: Hajtsuk végre a gyűrűátfordulást (szék ⇌ szék). Minden axiális kötés ekvatoriálissá, minden ekvatoriális axiálissá válik, **de a felső kötés felső marad, az alsó pedig alsó marad**!",
          "3. lépés: Átfordulás után C1-en a `-CH₃` felső axiálisba, C4-en a `-CH₃` alsó axiálisba kerül (diaxiális, <1% minor konformer). Továbbra is az egyik metil „fel”, a másik „le” mutat, tehát a molekula **transz** maradt.",
        ],
        answer: "Gyűrűátforduláskor (e,e) ↔ (a,a) konformációs átalakulás történik, de a cisz/transz konfiguráció változatlan marad, mert a „fel” és „le” orientációk nem cserélődnek fel.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: C₅H₁₀O összegképletű konstitúciós izomerek és tautomerek szétválogatása",
        steps: [
          "1. lépés: Számoljuk ki a telítetlenségi fokot: `DBE = 5 + 1 − 10/2 = 1`. Ez pontosan egy kettős kötést (`C=O` vagy `C=C`) vagy egy gyűrűt jelent.",
          "2. lépés: Írjunk fel különböző konstitúciós izomereket: (a) funkciós csoport izomerek: `pentán-2-on` (keton) vs `pentanal` (aldehid) vs `ciklopentanol` (gyűrűs alkohol); (b) helyzeti (regio-) izomerek: `pentán-2-on` vs `pentán-3-on`; (c) szénváz-izomerek: `pentanal` vs `3-metilbutanal` vs `2,2-dimetilpropanal`.",
          "3. lépés: Keressük meg a `pentán-2-on` enol tautomerjeit: a C=O melletti α-szénről (C1 vagy C3) egy proton az oxigénre vándorol → `pent-1-én-2-ol` (`CH₂=C(OH)CH₂CH₂CH₃`) és `pent-2-én-2-ol` (`CH₃C(OH)=CHCH₂CH₃`). Mindkettő konstitúciós izomerje a pentán-2-onnak, de gyors egyensúlyban áll vele.",
        ],
        answer: "A DBE = 1 képletből lánc-, helyzeti, funkciós csoport izomerek és dinamikus keto–enol tautomerek egyaránt levezethetők, anélkül hogy az összegképlet megváltozna.",
      },
    ],
  },

  "izo-kiralitas": {
    blocks: [
      {
        t: "h",
        text: "A kiralitás fogalma és a négy kiralitástípus",
        ref: "Szerves ea · 103–104. dia",
      },
      {
        t: "p",
        text: "A **királis** (görög *kheir* = kéz, „kezes”) tárgyak vagy molekulák tükörképükkel **nem hozhatók fedésbe** sem forgatással (rotáció), sem eltolással (transzláció). A 104. dia pontosító megjegyzése szerint ez alól a konformációs sztereoizomerek képeznek kivételt, ahol a molekulán belüli σ-kötés körüli rotáció átviheti egymásba a két tükörképi konformert (pl. a bután két gauche alakját).",
      },
      {
        t: "table",
        head: ["Kiralitás típusa", "Szerkezeti elem / geometriai alap", "Konfigurációs jelölés", "Előadás szerinti példák"],
        rows: [
          ["Centrális kiralitás", "Sztereogén centrum (1 vagy több királis atom)", "R, S (abszolút) · D, L (relatív)", "Bután-2-ol, 2,3-dibrómpentán, aminosavak, monoszacharidok"],
          ["Axiális kiralitás", "Kiralitási tengely körüli gátolt elhelyezkedés", "R, S (vagy Rₐ, Sₐ)", "Szubsztituált allének, spirovegyületek, bifenil atropizomerek (6,6'-dinitrodifénsav)"],
          ["Planáris kiralitás", "Kiralitási síkhoz viszonyított aszimmetrikus helyzet", "P (pR), M (pS)", "Csavart kádak, transz-cikloalkének, `(o-toluilsav)Cr(CO)₃` fémkomplex"],
          ["Helikális kiralitás", "Nem síkbeli csavarvonal (spirális szerkezet)", "P (jobbra csavarodó), M (balra csavarodó)", "Heptahelicén, DNS kettős hélixe, polipeptidek α-hélixe, n-bután gauche/antiklinális konformerei"],
        ],
        caption: "A kiralitás négy alaptípusa a Szerves ea 104., 120–123. diái alapján.",
      },
      {
        t: "h",
        text: "Szimmetriaelemek és a kiralitás egzakt feltétele (Sn hiánya)",
        ref: "Szerves ea · 105–107. dia",
      },
      {
        t: "p",
        text: "Hogyan dönthető el egy tetszőleges molekuláról — akár királis szénatom nélkül is —, hogy királis-e? A válasz a molekuláris szimmetriaelemek vizsgálatában rejlik. Négy alapvető szimmetriaelemet különböztetünk meg:",
      },
      {
        t: "ul",
        items: [
          "**Szimmetriasík (σ)**: olyan sík, amely a molekulát két egymásnak tükörképi félre osztja. Ha van σ → a molekula **biztosan akirális**.",
          "**n-ed rendű forgási szimmetriatengely (Cₙ)**: a molekulát a tengely körül `360°/n` szöggel elforgatva az eredetitől megkülönbözhetetlen helyzetbe jutunk. **Figyelem**: a `Cₙ` tengely jelenléte **NEM zárja ki** a kiralitást (pl. a transz-1,2-dimetilciklopropán vagy a `(2R,3R)`-borkősav rendelkezik `C₂` tengellyel, mégis királis!).",
          "**Szimmetriacentrum / inverziós centrum (Cᵢ)**: olyan pont, amelyen át bármely atomot az ellenkező irányba azonos távolságra tükrözve azonos atomhoz jutunk. Ha van `Cᵢ` → a molekula **biztosan akirális**, de hiánya önmagában nem garantálja a kiralitást (lehet még σ vagy magasabb `Sₙ`).",
          "**n-ed rendű tükrözési (forgató-tükröző) szimmetriatengely (Sₙ)**: a molekulát a tengely körül `360°/n` szöggel elforgatjuk, majd a tengelyre merőleges síkra tükrözzük; ha így az eredeti objektumot kapjuk vissza, a tengely fennáll (`n` páros vagy `1`).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért a tükrözési szimmetriatengely (`Sₙ`) hiánya a kiralitás egyetlen szükséges ÉS elégséges feltétele?** Az `Sₙ` művelet minden tükörképi önátfedést magában foglal: az **`S₁` tengely** (360°-os elforgatás + merőleges síkra tükrözés) pontosan egyenértékű a **szimmetriasíkkal (`σ`)**, míg az **`S₂` tengely** (180°-os elforgatás + merőleges síkra tükrözés) pontosan egyenértékű a **szimmetriacentrumos inverzióval (`Cᵢ`)** (106. dia). Léteznek azonban olyan különleges akirális molekulák is, amelyekben nincs sem `σ`, sem `Cᵢ`, mégis van `S₄` tengelyük (90°-os forgatás + tükrözés). Tehát: **van bármilyen `Sₙ` ⇔ akirális; nincs semmilyen `Sₙ` ⇔ királis.**",
      },
      {
        t: "p",
        text: "A 106–107. dia szemléletes példái az `S₁` és `S₂` műveletre: a `transz-but-2-én` rendelkezik `S₂` (inverziós centrum a C=C közepén) és `S₁` (molekulasík) elemekkel is; a `transz-1,3-dimetilciklobután` (és az `1,3-dikarboxiciklobután` egyik izomerje) `S₂` centrummal bír; a **mezo-borkősav** pedig nyitott (anti) konformációjában a C2–C3 kötés közepén lévő **`S₂` (`Cᵢ`)** inverziós centrumon keresztül megy át önmagába (fedő állásban pedig `S₁ = σ` szimmetriasíkja van).",
      },
      {
        t: "h",
        text: "Sztereogén centrum és centrális kiralitás",
        ref: "Szerves ea · 108–109. dia",
      },
      {
        t: "p",
        text: "Az **IUPAC terminológia** szerint **sztereogén centrum** minden olyan atom, amelyhez kapcsolódó bármely két ligandum felcserélésével új sztereoizomer jön létre. Ez tágabb fogalom, mint a királis centrum: például a `but-2-én` C2 és C3 `sp²` szénatomjai is sztereogének (mert a `-H` és `-CH₃` cseréjével cisz-ből transz lesz), noha a molekula akirális. **Centrális kiralitásról** akkor beszélünk, ha a kiralitás egy pont (kiralitáscentrum / aszimmetriacentrum) körüli tetraéderes elrendeződésből fakad: egy `sp³` szénatom (vagy más tetraéderes atom, pl. kvaterner ammónium `N⁺` vagy szulfoxid `S`) pontosan akkor királis centrum, ha **négy különböző ligandum** kapcsolódik hozzá.",
      },
      {
        t: "p",
        text: "A 108–109. dia mintapéldája a **bután-2-ol** (`CH₃–CH(OH)–CH₂CH₃`): a C2 szénatomon négy különböző csoport ül (`-OH`, `-CH₂CH₃`, `-CH₃`, `-H`). Ha a `(R)-bután-2-ol` tükörképét (`(S)-bután-2-ol`) 180°-kal elforgatjuk, hogy a `-CH₃` és `-CH₂CH₃` csoportok fedésbe kerüljenek, akkor a `-OH` és a `-H` pontosan felcserélve marad — a két molekula nem hozható fedésbe.",
      },
      {
        t: "h",
        text: "„Sem nem szükséges, sem nem elégséges” — axiális, planáris és helikális kiralitás",
        ref: "Szerves ea · 120–123. dia",
      },
      {
        t: "p",
        text: "A sztereokémia egyik legfontosabb tétele (120. és 129. dia): **egy sztereogén (királis) centrum jelenléte sem nem szükséges, sem nem elégséges feltétele a kiralitásnak!** (Kivétel az az eset, amikor pontosan *egyetlen* királis centrum van a molekulában: az mindig királis.)",
      },
      {
        t: "p",
        text: "**Miért nem szükséges?** Mert kiralitáscentrum nélkül is létrejöhet nem fedhető tükörképi pár:",
      },
      {
        t: "ul",
        items: [
          "**Allének axiális kiralitása** (120–121. dia): a kumulált `C=C=C` rendszer központi szénatomja `sp` hibridizációjú, két π-kötésének síkjai pontosan **90°-os szöget** zárnak be egymással. Emiatt a két végén lévő szubsztituensek egymásra merőleges síkokban fekszenek (hasonlóan egy megnyújtott tetraéderhez). Ha mindkét szélső szénen két különböző csoport áll (pl. `1,3-diklórallén`: `Cl(H)C=C=C(H)Cl`, vagy `4-bróm-penta-2,3-diénsav`: `Br(CH₃)C=C=C(H)COOH`), a molekulának nincs `Sₙ` tengelye, tehát királis! Konfigurációjának (`R`/`S`) meghatározása a 121. dia szerint: nézzünk végig az allén tengelyén, állapítsuk meg a prioritást az elülső (`Br > CH₃`) és a hátsó (`COOH > H`) szénen, majd az **elülső alacsonyabb felől a hátulsó magasabb felé** (vagy elülső 1 → elülső 2 → hátulsó 3) haladva olvassuk le a forgásirányt.",
          "**Spirovegyületek és bifenil atropizomerek** (122. dia): ugyanaz a merőleges síkú geometria jelenik meg a megfelelően szubsztituált spiránokban (két merőleges 4- vagy 6-tagú gyűrű egy közös sp³ szénen) és az *orto*-szubsztituált bifenilekben (pl. **6,6'-dinitrodifénsav**, ahol a nagy `-NO₂` és `-COOH` csoportok sztérikus ütközése meggátolja a központi C–C kötés körüli elfordulást → **atropizoméria**).",
          "**Planáris kiralitás** (120. dia): egy gyűrűsík egyik oldalához nagy fémkomplex (pl. `Cr(CO)₃`) koordinálódik, miközben a benzolgyűrűn két eltérő *orto*- vagy *meta*-szubsztituens (`-COOH`, `-CH₃`) töri meg a szimmetriasíkot → a két oldalról koordinált forma egymás enantiomerje.",
          "**Helikális kiralitás** (123. dia): a **heptahelicén** (7 orto-kondenzált benzolgyűrű) sztérikus torlódás miatt nem tud síkban maradni, hanem jobbra (`P`) vagy balra (`M`) csavarodó spirálba tekeredik (konfigurációs enantiomerek). Ugyanez a `P`/`M` helikális leírás alkalmazható az **n-bután** két gauche konformerére (konformációs enantiomerek), a DNS kettős hélixére és a fehérjék α-hélixére.",
        ],
      },
      {
        t: "h",
        text: "Miért nem elégséges a királis centrum? Mezo-vegyületek és pszeudoaszimmetria",
        ref: "Szerves ea · 126–130. dia",
      },
      {
        t: "p",
        text: "**Miért nem elégséges?** Ha egy molekulában két (vagy több) királis centrum van, de a molekula két fele szerkezetileg azonos és ellentétes abszolút konfigurációjú (pl. `2R,3S`), akkor a molekulában megjelenik egy belső szimmetriasík (`σ`) vagy szimmetriacentrum (`Cᵢ`). Az ilyen molekulát **mezo-vegyületnek** nevezzük: tartalmaz királis centrumokat, mégis **egészében akirális és optikailag inaktív**, mert az egyik fél forgatását a másik fél belsőleg (intramolekulárisan) kompenzálja.",
      },
      {
        t: "p",
        text: "Az előadás két kiemelt példája a **mezo-2,3-butándiol** (129. dia), a **mezo-2,3-dibrómbután** (126–128. dia) és a **mezo-borkősav** (130. dia). A 130. dia bemutatja a **pszeudoaszimmetria** fogalmát is (trihidroxiglutársav, `HOOC–CH(OH)–CH(OH)–CH(OH)–COOH`): ha a C2 centrum `R`, a C4 centrum pedig `S`, akkor a középső C3 szénatomon két olyan csoport áll, amelyek csak konfigurációjukban térnek el (`R` vs `S`, CIP szerint `R > S`). Ekkor a C3 centrum **pszeudoaszimmetrikus** (kis `r` vagy `s` betűvel jelöljük), és a molekula két ilyen formája (`(2R,3r,4S)` és `(2R,3s,4S)`) egyaránt **akirális, optikailag inaktív mezo-diasztereomer**, míg a `(2R,4R)` és `(2S,4S)` páros optikailag aktív enantiomer pár (bennük C3 nem sztereogén!).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Klasszikus nagyZH-csapda**: a hallgatók gyakran összekeverik a **mezo-vegyületet** és a **racém elegyet (racemátot)**, mert mindkettő optikailag inaktív (`α = 0°`). A lényegi különbség: a **racemát** *két különböző királis molekula* (50% R + 50% S) fizikai keveréke (intermolekuláris kompenzáció, elválasztható királis módszerrel), míg a **mezo-vegyület** *egyetlen akirális vegyület* (intramolekuláris kompenzáció, nincs enantiomerje, nem rezolválható!).",
      },
      {
        t: "h",
        text: "Gyakorló szimmetriavizsgálat és axiális R/S meghatározás",
        ref: "Szerves ea · 121. dia",
      },
      {
        t: "example",
        title: "Mintafeladat 1: Szimmetriaelem-vizsgálat — királis vagy akirális?",
        steps: [
          "1. lépés (`cisz-1,2-diklórciklopentán`): A C1–C2 kötést felező, a gyűrűsíkra merőleges sík (`σ = S₁`) az egyik `-Cl`-t átviszi a másik `-Cl`-be → van szimmetriasík → **akirális mezo-vegyület** (noha C1 és C2 is királis centrum!).",
          "2. lépés (`transz-1,2-diklórciklopentán`): Nincs szimmetriasíkja és nincs szimmetriacentruma; van ugyan egy `C₂` forgástengelye, de `C₂` nem zárja ki a kiralitást → nincs `Sₙ` → **királis** (létezik `(1R,2R)` és `(1S,2S)` enantiomer párja).",
          "3. lépés (`1,3-diklórpropadién`, `Cl(H)C=C=C(H)Cl`): Nincs sp³ királis centruma, de a két `C=C` kötés merőlegessége miatt nincs sem `σ`, sem `Cᵢ`, sem `S₄` → **axiálisan királis**.",
        ],
        answer: "cisz-1,2-diklórciklopentán: akirális (mezo); transz-1,2-diklórciklopentán: királis (centrális); 1,3-diklórpropadién: királis (axiális).",
      },
      {
        t: "example",
        title: "Mintafeladat 2: Axiális kiralitás konfigurációjának meghatározása (121. dia)",
        steps: [
          "1. lépés: Vegyük a `Br(CH₃)C=C=C(H)COOH` allént, és nézzünk végig a `C=C=C` tengely mentén a brómos végétől (elöl) a karboxilos vége (hátul) felé.",
          "2. lépés: Rangsoroljuk külön az elülső és külön a hátsó szénatom két csoportját rendszám szerint: elöl `1: -Br > 2: -CH₃`; hátul `3: -COOH > 4: -H` (az elülső csoportok mindig megelőzik a hátulsókat a tengely menti nézetben).",
          "3. lépés: A 121. dia elrendezésében elöl felül `-Br` (1), alul `-CH₃` (2), hátul jobbra `-COOH` (3), balra `-H` (4). Az `1 → 2 → 3` (fent → lent → jobbra, azaz az elülső alacsonyabb `-CH₃` felől a hátulsó magasabb `-COOH` felé) **óramutató járásával ellentétes** irányú → **(S)** (vagy `Sₐ`) konfiguráció.",
        ],
        answer: "A megadott 121. diabeli allén abszolút konfigurációja (S) (axiális kiralitás).",
      },
    ],
  },

  "izo-cip": {
    blocks: [
      {
        t: "h",
        text: "A konfiguráció megadásának három rendszere és függetlenségük",
        ref: "Szerves ea · 110., 114–116. dia",
      },
      {
        t: "p",
        text: "Egy királis molekula konfigurációjának leírására a szerves kémiában három különböző, egymástól **elvileg teljesen független** rendszert használunk (110. dia):",
      },
      {
        t: "ul",
        items: [
          "**Abszolút konfiguráció (`R` / `S`)**: az atomok valós, 3D térbeli elhelyezkedését adja meg szigorú, egyértelmű szabályrendszer (Cahn–Ingold–Prelog, **CIP**) alapján.",
          "**Relatív konfiguráció (`D` / `L`)**: egy önkényesen választott referenciavegyülethez (a **D-(+)-glicerinaldehidhez**) viszonyítva adja meg a térállást — ma főként monoszacharidoknál és α-aminosavaknál használatos.",
          "**Optikai forgatás iránya (`(+)` / `(−)` vagy `d` / `l`)**: kizárólag kísérleti, polariméterrel mért fizikai adat, amely megmutatja, hogy az anyag oldata jobbra (`+`) vagy balra (`−`) forgatja-e a síkban polarizált fényt.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "**A vizsga leggyakoribb tévhite**: a `(+)/(−)`, a `D/L` és az `R/S` jelölések között **NINCS általános egyértelmű összefüggés**! A 116. dia bizonyítéka: az `(R)-2-metilbután-1-ol` jobbra forgat (`[α]D²⁵ = +5,756°`), de ha az `-OH` csoportját `-Cl`-re cseréljük azonos térállás megtartásával, az `(R)-1-klór-2-metilbután` már balra forgat (`[α]D²⁵ = −1,64°`)! Hasonlóan az `(R)-bután-2-ol` balra (`−13,52°`), a `(S)-bután-2-ol` jobbra (`+13,52°`) forgat, a természetes **L-aminosavak** többsége `(S)`, viszont az **L-cisztein** `(R)`!",
      },
      {
        t: "h",
        text: "A Cahn–Ingold–Prelog (CIP) rangsorolási szabályok lépésről lépésre",
        ref: "Szerves ea · 111–113. dia · 09gy · 2–3. dia",
      },
      {
        t: "p",
        text: "A CIP-rendszer célja, hogy bármely tetraéderes sztereocentrum négy ligandumát egyértelműen `1 > 2 > 3 > 4` (az előadás jelölésével `a > b > c > d`) prioritási sorrendbe állítsa, majd ebből meghatározza az `R` (*rectus*, jobbra) vagy `S` (*sinister*, balra) konfigurációt:",
      },
      {
        t: "ol",
        items: [
          "**1. szabály (Rendszám / atomtömeg a közvetlen szférában)**: a királis centrumhoz közvetlenül kapcsolódó atomok közül a **nagyobb rendszámú (Z)** kapja a magasabb prioritást: `I (53) > Br (35) > Cl (17) > S (16) > P (15) > F (9) > O (8) > N (7) > C (6) > H (1)`. Izotópoknál a nagyobb tömegszám nyer (`T > D > H`).",
          "**2. szabály (Konnektivitás menti kiterjesztés — szférák)**: ha két közvetlenül kapcsolódó atom azonos elem (pl. mindkettő C), megvizsgáljuk a hozzájuk kapcsolódó atomhármast **csökkenő rendszám szerinti sorrendben**, és az **első eltérés („hirtelen halál” / sudden death)** dönt! Nem az atomok rendszámának összege számít: például a `-CH₂Cl` (`C(Cl,H,H)`) megelőzi a `-CF₃`-at? Nem, `-C(F,F,F)` vs `-C(Cl,H,H)`: a legmagasabb atom `Cl (17) > F (9)`, tehát **`-CH₂Cl > -CF₃`**! Ugyanígy `-CH₂Br > -CH₂Cl > -CH₂OH > -CH₃`.",
          "**3. szabály (Többszörös kötések — fantomatomok)**: kettős kötést kettőzve (duplikálva), hármas kötést háromszorozva (triplikálva) kezelünk úgy, hogy a kötés mindkét végére „mezítelen” (tovább nem folytatódó) fantomatomokat írunk: `C=O → C(O,(O))`, `C=C → C(C,(C))`, `C≡N → C(N,(N),(N))`, `C≡C → C(C,(C),(C))`. Ezért a keton (`C(O,O,C)`) > aldehid (`C(O,O,H)`) > alkohol (`C(O,H,H)`); és a `terc-butil` (`C(C,C,C)`) > `vinil` (`-CH=CH₂`, `C(C,(C),H)`) > `izopropil` (`C(C,C,H)`, ahol a két C csak H-khoz kötődik, míg a vinil C-je még egy C-hez!).",
          "**4. szabály (Térbeli leolvasás)**: a molekulát úgy forgatjuk (vagy úgy nézzük), hogy a **4-es (legkisebb prioritású) csoport tőlünk elfelé (hátrafelé)** mutasson („ne lássuk”). Ha az `1 → 2 → 3` kör az óramutató járásával megegyező = **`R`**, ha ellentétes = **`S`**. Ha a 4-es csoport éppen felénk (ékre) néz, egyszerűen olvassuk le `1 → 2 → 3` irányát, és **fordítsuk meg** az eredményt!",
        ],
      },
      {
        t: "mono",
        lines: [
          "Gyakorlaton tanult csoportprioritási sorrendek (09gy · 3. dia & ea · 112. dia):",
          "  -OCH₃ > -OH > -NHCH₃ > -NH₂ > -C(CH₃)₂OH > -CH(CH₃)OH > -CH₂OH > -CH₃ > -H",
          "  -Cl > -SH > -OH > -H        |   -CH₂Br > -CH₂Cl > -CH₂OH > -CH₃",
          "  Keton (1) > Aldehid (2) > Alkin (3) > Alkén (4) > Alkán (5)",
          "  -C(CH₃)₃ [C(C,C,C)] > -CH=CH₂ [C(C,(C),H)] > -CH(CH₃)₂ [C(C,C,H)]",
        ],
      },
      {
        t: "h",
        text: "Fischer-projekció és a VCR-szabály",
        ref: "09gy · 4–6. dia · gy09a · 7. oldal",
      },
      {
        t: "p",
        text: "A több királis centrumot tartalmazó nyílt láncú biomolekulák (szénhidrátok, aminosavak) 2D-s ábrázolására Emil Fischer alkotta meg a **Fischer-projekciót**. Szigorú geometriai konvenciója: (1) a leghosszabb szénlánc függőlegesen fut, a leginkább oxidált szénatom (pl. `-CHO`, `-COOH`) van **felül**; (2) a **függőleges kötések hátrafelé (tőlünk el)**, a **vízszintes kötések előrefelé (felénk, ékszerűen)** mutatnak — mint egy „csokornyakkendő” vagy ölelő karok.",
      },
      {
        t: "callout",
        kind: "tip",
        text: "**VCR-szabály Fischer-projekcióban (gy09a · 7. oldal)**: `Vertical + Clockwise = R`! Ha a 4-es csoport **függőlegesen** áll (azaz hátrafelé mutat), akkor az `1 → 2 → 3` óramutató irány = **R**, ellentétes = **S**. Ha viszont a 4-es csoport **vízszintesen** áll (ahogy a cukrok és aminosavak szinte minden királis szenén a `-H`!), akkor felénk mutat, ezért az irány **megfordul**: óramutató = **S** (`HCS`), óramutatóval ellentétes = **R**!",
      },
      {
        t: "p",
        text: "A 09gy 4–6. diái három kulcspéldán mutatják be a Fischer-projekciót: (1) **`(S)-tejsav`**: felül `-COOH` (2), alul `-CH₃` (3), balra `-OH` (1), jobbra `-H` (4). `1 → 2 → 3` óramutatóval egyező, de a H vízszintes → **`S`**. (2) **`(R)-propán-1,2-diol`**: felül `-CH₂OH` (2), alul `-CH₃` (3), jobbra `-OH` (1), balra `-H` (4). `1 → 2 → 3` ellentétes, H vízszintes → **`R`**. (3) **Nyílt láncú D-glükóz**: minden királis szénen (C2–C5) a kisebb sorszámú (oxidáltabb, C1 felőli) szénlánc magasabb prioritású, mint a nagyobb sorszámú! Emiatt nyílt aldózokban minden jobb oldali `-OH` (`D`) **`R`** konfigurációt, minden bal oldali `-OH` (`L`) **`S`** konfigurációt ad: **D-glükóz = `2R, 3S, 4R, 5R`**.",
      },
      {
        t: "h",
        text: "Relatív D/L konfiguráció és a kémiai korreláció szabálya",
        ref: "Szerves ea · 114. dia",
      },
      {
        t: "p",
        text: "A röntgendiffrakciós szerkezetmeghatározás előtt (1951-ig) nem lehetett tudni egyetlen királis molekula valós 3D-s térállását sem. Emil Fischer ezért a **(+)-glicerinaldehidet** választotta viszonyítási alapul, és önkényesen úgy rajzolta fel Fischer-projekcióban, hogy az `-OH` csoport **jobbra** álljon (**D-(+)-glicerinaldehid**; utólag igazolódott, hogy ez valóban az **`R`** abszolút konfiguráció). Két molekula relatív konfigurációja akkor hozható korrelációba, ha **kizárólag olyan kémiai átalakításokkal** visszük át egyiket a másikba, amelyek **nem bontanak fel kötést a királis szénatomon**! A 114. dia példasora: `D-(+)-glicerinaldehid` → (aldehid oxidációja) `2,3-dihidroxipropionsav` → (C3 redukciója) `D-(−)-tejsav` (mind `R` abszolút és `D` relatív). A dián pirossal jelölt figyelmeztetés: a `D-(−)-tejsav → D-(−)-alanin` közvetlen lépés **nem megengedett**, mert ahhoz a királis szén `C–O` kötését kellene elszakítani!",
      },
      {
        t: "h",
        text: "Haworth-projekció, szék konformáció és a β-D-glükopiranóz C4-paradoxona",
        ref: "09gy · 7–9. dia · gy09a · 9–12. oldal",
      },
      {
        t: "p",
        text: "Vizes oldatban a D-glükóz nyílt lánca intramolekuláris félacetál-képződéssel (a C5-OH nukleofil addíciója a síkalkatú `sp²` C1 aldehidre) hattagú piranóz-gyűrűvé záródik. A **Fischer → Haworth átalakítás** lépései (09gy · 7. dia): (1) döntsük jobbra a függőleges Fischer-láncot → ami Fischerben **jobbra** volt (`C2-OH`, `C4-OH`), az a gyűrűsíkhoz képest **lefelé**, ami **balra** volt (`C3-OH`), az **felfelé** néz; (2) forgassuk el a C4–C5 kötést úgy, hogy a C5-OH oxigénje hátra, a gyűrűzárás helyzetébe kerüljön → ekkor D-cukrokban a C6 `-CH₂OH` csoport **felfelé** fordul; (3) gyűrűzáródáskor a C1 új sztereogén centrummá (**anomér szénatom**, az egyetlen olyan C, amelyhez **két oxigénatom** kapcsolódik!) válik: ha a C1-OH **felfelé** (cisz a C6-hoz) áll = **β-anomér**, ha **lefelé** (transz a C6-hoz) = **α-anomér**.",
      },
      {
        t: "table",
        head: ["Szénatom", "Nyílt D-glükóz (CIP)", "β-D-glükopiranóz (CIP)", "Fischer (D/L)", "Szék helyzet (β-anomér)"],
        rows: [
          ["C1 (anomér)", "sp² (nem királis)", "R (β) · [α-nál: S]", "—", "Ekvatoriális (α-nál: axiális)"],
          ["C2", "R", "R", "D (le)", "Ekvatoriális"],
          ["C3", "S", "S", "L (fel)", "Ekvatoriális"],
          ["C4", "R", "S (megváltozott jelölés!)", "D (le)", "Ekvatoriális"],
          ["C5", "R", "R", "D (C6 fel)", "Ekvatoriális (`-CH₂OH`)"],
        ],
        caption: "A nyílt D-glükóz és a gyűrűs β-D-glükopiranóz sztereocentrumainak összehasonlítása (09gy · 6–9. dia).",
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért változik a C4-es szénatom CIP-jele `R`-ről `S`-re gyűrűzáródáskor, miközben a C4 térszerkezete egyáltalán nem változott?** A C4-en négy csoport van: `1: -OH`, `4: -H`, valamint a `C3` és `C5` gyűrűs szénatomok. Első körben `C3` és `C5` egyaránt `C(O,C,H)` összetételű (döntetlen!). Ezért a legmagasabb prioritású kapcsolódó atomjukat — az **oxigéneket** — hasonlítjuk össze „hirtelen halál” elven (09gy · 9. dia): a `C3` oxigénje hidroxilcsoport (`-O-H`), míg a `C5` oxigénje a gyűrűzáródás miatt acetál-éter oxigén lett (`-O-C1`)! Mivel `C > H`, **gyűrűs glükózban a `C5` megelőzi a `C3`-at** (ellentétben a nyílt lánccal, ahol a C1 aldehid felé haladó C3 győzött). A 2-es és 3-as prioritás felcserélődése miatt a C4 neve `R`-ről `S`-re vált, noha a kötésekhez senki nem nyúlt!",
      },
      {
        t: "h",
        text: "Sztereocentrumok és kettős kötések kódolása SMILES-ban és InChI-ban",
        ref: "Szerves ea · 117. dia",
      },
      {
        t: "p",
        text: "A kemoinformatikában a sztereokémiát szöveges kódokkal is rögzítjük (117. dia). A **SMILES** a sztereogén atom szögletes zárójelében `@` (az előző kötés felől nézve a többi 3 ligandum felsorolási sorrendje **óramutatóval ellentétes**, pozitív) vagy `@@` (**óramutatóval megegyező**, negatív) jellel adja meg a konfigurációt. A 117. dia mintavegyülete a `(2R,3E,5Z)-2-hidroxihepta-3,5-diénnitril`: SMILES-a `C/C=C\\C=C\\[C@@H](O)C#N`. Az **InChI** a sztereokémiát külön rétegekben kódolja: `/b` a kettős kötések geometriája (`-` vagy `+`), `/t` a tetraéderes centrumok paritása, `/m1` az abszolút enantiomer kiválasztása, `/s1` pedig azt jelzi, hogy abszolút sztereokémiáról van szó (`/s2` relatív sztereokémiát jelöl).",
      },
      {
        t: "example",
        title: "Mintafeladat 1: β-D-glükopiranóz C1 anomér centrumának CIP-meghatározása (09gy · 8. dia)",
        steps: [
          "1. lépés: Soroljuk fel a C1 négy ligandumát: gyűrűs oxigén (`-O-C5`), hidroxilcsoport (`-OH`), `C2` (`-CH(OH)-`) és `-H`.",
          "2. lépés: Állapítsuk meg a prioritást: a két oxigén megelőzi a C2-t és a H-t. A gyűrűs oxigénhez szén (`C5`) kapcsolódik, a hidroxil-oxigénhez csak hidrogén (`H`) → **`1: -O-C5 > 2: -OH > 3: C2 > 4: -H`**.",
          "3. lépés: A β-anomérben C1-en a `-OH` felfelé, a `-H` lefelé (hátrafelé fordítva) áll. A C1-re ránézve a 4-es `-H` hátul van; az `1 (-O-C5) → 2 (-OH) → 3 (C2)` kör **óramutató járásával megegyező** → **`R`**.",
        ],
        answer: "A β-D-glükopiranóz C1 anomér szénatomja (R), az α-D-glükopiranóz C1 szénatomja pedig (S) konfigurációjú.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: Gyakorló feladatok a 09gy 10., 14–15. diáról (L-aszpartát, D-mannóz, D-xilóz)",
        steps: [
          "1. lépés (`L-aszpartát`, 09gy · 10b. dia): A zwitterionos α-szén ligandumai: `1: -NH₃⁺` (N), `2: -COO⁻` (`C(O,O,O)`), `3: -CH₂COO⁻` (`C(C,H,H)`), `4: -H`. A 4-es H hátrafelé (vonalkázott) áll, az `1 → 2 → 3` irány óramutatóval ellentétes → **`(S)`** (L-konfiguráció).",
          "2. lépés (`2-(S)-3-(S)-4-(R)-5-(R)-6-pentahidroxilhexanal`, 09gy · 14. dia): Aldohexóz, ahol `R` = jobb oldali `-OH`, `S` = bal oldali `-OH`. Fischerben felül `-CHO`, alul `-CH₂OH`; C2-OH **balra** (S), C3-OH **balra** (S), C4-OH **jobbra** (R), C5-OH **jobbra** (R) → ez a **D-mannóz**!",
          "3. lépés (`2-(R)-3-(S)-4-(R)-5-tetrahidroxilpentanal`, 09gy · 15. dia): Aldopentóz; C2-OH **jobbra** (R), C3-OH **balra** (S), C4-OH **jobbra** (R) → ez a **D-xilóz**!",
        ],
        answer: "L-aszpartát = (S); 2S,3S,4R,5R-hexóz = D-mannóz; 2R,3S,4R-pentóz = D-xilóz.",
      },
    ],
  },

  "izo-tulajdonsag": {
    blocks: [
      {
        t: "h",
        text: "Enantiomerek vs diasztereomerek fizikai és kémiai tulajdonságai",
        ref: "Szerves ea · 108., 124–130. dia",
      },
      {
        t: "p",
        text: "A sztereoizomerek laboratóriumi és biológiai viselkedésének kulcsa az **enantiomerek** és a **diasztereomerek** közötti éles fiziko-kémiai különbség. Két **enantiomerben** bármely két atom közötti belső távolság, kötésszög és dipólusmomentum nagysága pontosan megegyezik, ezért **akirális környezetben minden skaláris fizikai és kémiai tulajdonságuk azonos** (olvadáspont, forráspont, sűrűség, törésmutató, oldhatóság akirális oldószerben, IR-, MS-, ¹H- és ¹³C-NMR-spektrum). Példa a 108. diáról: az `(R)-` és `(S)-bután-2-ol` egyaránt `fp. = 99,5 °C`, `d₄²⁰ = 0,808`, `nD²⁰ = 1,397`, és kizárólag két dologban térnek el: (1) a síkban polarizált fény síkját azonos mértékben, de ellentétes irányba forgatják (`[α]D²⁵ = −13,52°` vs `+13,52°`), valamint (2) **más királis molekulákkal** (enzimek, receptorok, királis kromatográfiás állófázis, rezolváló reagensek) szemben eltérő a kölcsönhatásuk és reaktivitásuk.",
      },
      {
        t: "p",
        text: "Ezzel szemben két **diasztereomer** nem tükörképe egymásnak, így a molekulán belüli atomtávolságok, a molekula alakja és nettó dipólusmomentuma eltér (pl. `cisz-` vs `transz-1,2-diklóretén`, vagy `2,3-dibrómpentán` nem tükörképi párjai). Emiatt **minden fizikai tulajdonságuk** (op., fp., törésmutató, oldhatóság, IR- és NMR-spektrum) és akirális reagenssel szembeni reaktivitásuk is **különbözik**, tehát egyszerű laboratóriumi módszerekkel (desztilláció, átkristályosítás, hagyományos oszlopkromatográfia) elválaszthatók.",
      },
      {
        t: "table",
        head: ["Tulajdonság / vizsgálat", "Enantiomer pár (pl. (R)/(S)-bután-2-ol)", "Diasztereomer pár (pl. (2R,3R) vs mezo-borkősav)", "Konstitúciós izomerek (pl. etanol vs dimetil-éter)"],
        rows: [
          ["Olvadás- és forráspont, sűrűség, nD", "Teljesen azonos", "Eltérő", "Erősen eltérő"],
          ["Oldhatóság akirális oldószerben", "Teljesen azonos", "Eltérő", "Eltérő"],
          ["Optikai forgatóképesség `[α]`", "Azonos abszolút érték, ellentétes előjel", "Eltérő nagyság és/vagy előjel (mezo: 0°)", "Nem összefüggő"],
          ["IR, MS, akirális ¹H/¹³C-NMR", "Teljesen azonos!", "Eltérő (különböző δ és J értékek)", "Markánsan eltérő"],
          ["Elválaszthatóság sima desztillációval", "Nem (királis rezolválás / királis HPLC kell)", "Igen", "Igen"],
        ],
        caption: "Izomertípusok fizikai, spektroszkópiai és elválasztástechnikai összevetése (Szerves ea · 108., 125. dia).",
      },
      {
        t: "p",
        text: "Több kiralitáscentrum (`n` db) esetén elvileg legfeljebb **`2ⁿ`** sztereoizomer létezik. A 124–125. dia mintapéldája a **`2,3-dibrómpentán`** (`n = 2`, a két láncvég különböző: `-CH₃` és `-CH₂CH₃`, tehát nincs mezo-forma → pontosan 4 sztereoizomer: `1` és `2` enantiomer pár; `3` és `4` enantiomer pár). Az `1` és `3`, illetve `2` és `4` párok csak a C2-es, míg `1` és `4`, illetve `2` és `3` csak a C3-as centrum konfigurációjában különböznek: az ilyen, pontosan **egyetlen sztereocentrumban eltérő diasztereomer párokat epimereknek** nevezzük (C2-epimer, C3-epimer). Ha viszont a két láncvég azonos (pl. **`2,3-dibrómbután`**, 126–128. dia), akkor a négy elméleti formából kettő (`(2S,3R)` és `(2R,3S)`) 180°-os forgatással fedésbe hozható (**mezo-alak**), így csak 3 sztereoizomer létezik.",
      },
      {
        t: "h",
        text: "Az optikai aktivitás eredete és mérése (polarimetria)",
        ref: "Szerves ea · 115–116., 118–119. dia",
      },
      {
        t: "p",
        text: "A lineárisan (síkban) polarizált fény egyetlen síkban rezgő elektromágneses hullám. Amikor áthalad egy királis vegyület optikailag tiszta oldatán (vagy folyadékán), a molekula aszimmetrikus elektronfelhőjével kölcsönhatva a polarizációs sík `α` szöggel elfordul (**optikai aktivitás**). A mért `α` elfordulási szög egyenesen arányos az oldat `c` koncentrációjával (`g/mL`), a küvetta `l` rétegvastagságával (`dm`, azaz `1 dm = 10 cm`), valamint az anyagra jellemző **fajlagos forgatóképességgel (`[α]`)** adott hőmérsékleten (`T`) és hullámhosszon (`λ`):",
      },
      {
        t: "callout",
        kind: "formula",
        text: "**Biot-törvény**: `α = [α]λᵀ · l · c`, vagyis **`[α]λᵀ = α / (l · c)`**. A 115. dia szabványos példája: `[α]D²⁵ = +3,12°` azt jelenti, hogy a nátriumlámpa D-vonalán (`λ = 589,6 nm`), `25 °C`-on, `1,00 g/mL` koncentrációjú oldat egy `10 cm`-es (`1 dm`) küvettában pontosan `+3,12°`-kal (jobbra, óramutató irányába) forgatja el a polarizált fény síkját.",
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért nem forgat egy akirális molekula vagy egy racemát, noha egyetlen rögzített molekula mindig elfordítja egy picit a fénysugarat? (118–119. dia)** Oldatban a molekulák véletlenszerű orientációban mozognak. (A) **Akirális molekula** (pl. `2-propanol`) esetén bármely adott térbeli orientációhoz statisztikusan pontosan ugyanannyi pontos tükörképi orientációjú molekula található az oldatban → a piciny jobbra és balra forgatások kioltják egymást, nettó `α = 0°`. (B) **Tiszta enantiomer** (pl. `(R)-2-butanol`) esetén a tükörképi pár (`(S)-2-butanol`) nincs jelen → nincs kompenzáció → makroszkópos elfordulás mérhető. (C) **Racemát** (50% R + 50% S) esetén mindkét tükörképi pár azonos számban van jelen → teljes külső kompenzáció, nettó `α = 0°`.",
      },
      {
        t: "h",
        text: "Konformációs enantiomerek és diasztereomerek (n-bután és ciklohexán)",
        ref: "Szerves ea · 131–132. dia",
      },
      {
        t: "p",
        text: "Az **n-bután** C2–C3 kötése körüli elfordulása során hat kitüntetett konformációt különböztetünk meg a két metilcsoport bezárt diéderes szöge (`φ`) szerint (131–132. dia, energiák a kurzus Wade 3-12 diái szerint):",
      },
      {
        t: "table",
        head: ["Diéderes szög (φ)", "Konformáció neve", "Relatív energia (kJ/mol)", "Típus / sztereokémiai viszony"],
        rows: [
          ["0°", "szinperiplanáris (teljesen fedő)", "~21 kJ/mol", "Energiagát (CH₃/CH₃ ütközés + torziós feszülés), akirális"],
          ["+60°", "szinklinális (+gauche, P)", "3,8 kJ/mol", "Lokális minimum · konformációs enantiomer párja a −60°-nak"],
          ["+120°", "antiklinális (fedő)", "~15 kJ/mol", "Energiagát (CH₃/H ütközés) · konformációs enantiomer párja a −120°-nak"],
          ["180°", "antiperiplanáris (anti)", "0 kJ/mol", "Globális minimum (legstabilabb), akirális (σ és Cᵢ) · diasztereomerje a gauche-nak"],
          ["240° (−120°)", "antiklinális (fedő)", "~15 kJ/mol", "Energiagát · tükörképe a +120°-nak"],
          ["300° (−60°)", "szinklinális (−gauche, M)", "3,8 kJ/mol", "Lokális minimum · tükörképe a +60°-nak"],
        ],
        caption: "Az n-bután konformációinak energiája és sztereokémiai viszonyai (Szerves ea · 131–132. dia).",
      },
      {
        t: "p",
        text: "A 132. dia pontos szabálya: **konformációs enantiomerek** a két szinklinális (`+60°` és `−60°` gauche) konformer, illetve a két antiklinális (`+120°` és `−120°`) konformer páronként. Az összes többi, nem tükörképi pár — különösen az **anti (180°)** és bármelyik **gauche (±60°)** — egymás **konformációs diasztereomerje**! Szintén a 132. dia mutatja be a ciklohexán gyűrűátfordulását és a csavart kádakon át zajló **pszeudorotációt**, ahol minden axiális kötés ekvatoriálissá alakul.",
      },
      {
        t: "h",
        text: "Sztereospecifikus, sztereoszelektív reakciók, racemizáció, inverzió és gyógyszerhatás",
        ref: "Szerves ea · 133. dia",
      },
      {
        t: "p",
        text: "A sztereokémia reakciómechanizmusokban való szerepét a 133. dia precíz fogalomrendszere foglalja össze:",
      },
      {
        t: "ul",
        items: [
          "**Sztereospecifikus reakció**: a csak konfigurációjukban eltérő kiindulási anyagok eltérő sztereoizomer termékeket adnak (pl. **SN2 reakció**, ahol a nukleofil 180°-kal a távozó csoporttal szemben, hátulról támad, így tiszta `(R)` szubsztrátból tiszta `(S)` termék keletkezik — **Walden-inverzió**).",
          "**Sztereoszelektív reakció**: egy racém vagy akirális kiindulási anyagból a lehetséges sztereoizomer termékek **eltérő mennyiségben** keletkeznek. Ha a termékek enantiomerek → **enantioszelektív**; ha diasztereomerek → **diasztereoszelektív** reakció.",
          "**Regioszelektív reakció**: egy adott kötés létesülése vagy megszűnése kedvezményezett más pozíciókhoz képest (pl. HX addíciója aszimmetrikus alkénre → főként egy regioizomer képződik).",
          "**Racemizáció**: optikailag tiszta enantiomer átalakulása 50:50 arányú, optikailag inaktív racém eleggyé (klasszikus mechanizmusa az **SN1 reakció**: a távozó csoport leszakadásával síkalkatú, akirális `sp²` karbokation képződik, amelyet a nukleofil mindkét oldalról egyenlő valószínűséggel támad).",
          "**Enantiomer-felesleg (`ee`)**: `ee (%) = 100 × |([S] − [R])| / ([S] + [R])` (a 133. dia képlete: `ee = 100 × ([S] − [R]) / ([S] + [R])`). Tiszta enantiomerre `ee = 100%`, racemátra `ee = 0%`.",
          "**Eutomer vs disztomer**: királis gyógyszerek esetén az **eutomer** a kívánt biológiai hatást kiváltó (hatásos) enantiomer, míg a **disztomer** a kevésbé hatásos, hatástalan vagy nem kívánatos mellékhatással rendelkező tükörképi pár.",
        ],
      },
      {
        t: "h",
        text: "Topicitás és prokiralitás: homotóp, enantiotóp és diasztereotóp csoportok és oldalak",
        ref: "Szerves ea · 134–136. dia",
      },
      {
        t: "p",
        text: "A **topicitás** (helyettesítési próba egy képzeletbeli `Z` akirális tesztcsoporttal) megmutatja, hogyan viselkedik egy molekulában két látszólag azonos csoport vagy egy síkalkatú (`sp²`) centrum két oldala. Ez alapvető mind az enzimkémiában, mind az NMR-spektroszkópiában:",
      },
      {
        t: "table",
        head: ["Topicitási kategória", "Tesztcsoport (`Z`) cseréjének / addíciójának eredménye", "Előadás (134–136. dia) példája", "Prokiralitás / NMR-viselkedés"],
        rows: [
          ["Homotóp csoportok", "Teljesen **azonos** molekula", "Etán (`CH₃–CH₃`) vagy metilcsoport H-atomjai", "Nem prokirális · NMR-ben azonos jel"],
          ["Enantiotóp csoportok", "**Enantiomer pár** keletkezik", "Etanol (`CH₃–CH₂–OH`) C1-es két H-atomja", "**Prokirális**! · Akirális NMR-ben azonos, enzim (királis közeg) megkülönbözteti"],
          ["Diasztereotóp csoportok", "**Diasztereomer pár** keletkezik", "Királis `2-klórbután` (`CH₃–CH(Cl)–CH₂–CH₃`) C3-as két H-atomja", "Akirális NMR-ben is **különböző** kémiai eltolódás (eltérő környezet!)"],
          ["Homotóp oldalak", "Bármely oldalról támadás **azonos** terméket ad", "Formaldehid (`H₂C=O`) + `A⁻` nukleofil", "Nem prokirális"],
          ["Enantiotóp oldalak", "Két oldalról támadás **enantiomereket** ad", "Acetaldehid (`CH₃–CH=O`) + `A⁻` nukleofil", "**Prokirális** karbonil-szén (`Re`/`Si` oldal)"],
          ["Diasztereotóp oldalak", "Két oldalról támadás **diasztereomereket** ad", "Királis `2-metilbutanal` (`Et–CH(Me)–CHO`) + `HCN`", "Diasztereoszelektív addíció (eltérő aktiválási energiák)"],
        ],
        caption: "A homotóp, enantiotóp és diasztereotóp csoportok és oldalak rendszerezése (Szerves ea · 134–136. dia).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "**NMR- és prokiralitás-csapda**: két enantiotóp proton (pl. etanol `-CH₂-`) akirális oldószerben felvett ¹H-NMR spektrumban **egyetlen** közös jelet ad (kémiailag ekvivalensek szimmetrikus környezetben), de egy **királis enzim** (alkohol-dehidrogenáz) 100%-os szelektivitással megkülönbözteti őket! Ezzel szemben két **diasztereotóp** proton (ha a molekulában már van egy másik királis centrum, pl. 2-klórbután C3-H₂) már sima, akirális NMR-ben is **két külön jelet** adhat és egymással is csatolhat!",
      },
      {
        t: "h",
        text: "Spektroszkópiai megkülönböztethetőség és elválasztási stratégia",
        ref: "Szerves ea · 108., 125. dia · 09gy · 16. dia",
      },
      {
        t: "p",
        text: "A szerves vegyületek szerkezetvizsgálatában alapvető kérdés, melyik spektroszkópiai módszer mely izomertípust tudja elkülöníteni: a **konstitúciós izomereket** az IR (eltérő funkciós csoportok és ujjlenyomat-tartomány), a tömegspektrometria (eltérő fragmentáció) és főként a **¹H- és ¹³C-NMR** (eltérő jelszám, kémiai eltolódás és csatolási mintázat) egyértelműen azonosítja. A **diasztereomerek** (beleértve a cisz/transz izomereket és a több centrumos epimereket) eltérő 3D geometriájuk miatt szintén különböző IR- és NMR-spektrumot adnak (`J_transz > J_cisz`, eltérő `δ` értékek), és sima desztillációval vagy átkristályosítással is elválaszthatók. Ezzel szemben két **enantiomer** akirális közegben azonos IR-, MS- és NMR-spektrumot ad — megkülönböztetésükhöz **polarimetria** vagy királis közeg (királis HPLC, királis NMR-eltolódási reagens, diasztereomer sóképzés/rezolválás) szükséges.",
      },
      {
        t: "example",
        title: "Mintafeladat 1: Sztereokémiai viszonyok megállapítása — Wade 5-30 (09gy · 16. dia)",
        steps: [
          "1. lépés `(a)` pár: `2,3-butándiol` Fischerben: bal oldalon mindkét `-OH` jobbra (`2R,3S`), jobb oldalon mindkét `-OH` balra (`2S,3R`). Ha a jobb oldali rajzot 180°-kal elforgatjuk a papír síkjában, pontosan megkapjuk a bal oldalit → **ugyanaz a vegyület (mezo-2,3-butándiol)**, nem elválasztható!",
          "2. lépés `(b)` pár: `bután-1,2,3-triol` (`CH₂OH` fent, `CH₃` lent): bal oldalon mindkét `-OH` jobbra, jobb oldalon mindkét `-OH` balra. Mivel a két láncvég különböző (`-CH₂OH` ≠ `-CH₃`), nincs belső tükörsík → 180°-os forgatás nem viszi át egymásba → **enantiomerek** (sima desztillációval/átkristályosítással NEM elválaszthatók).",
          "3. lépés `(c)` pár: `2,3-butándiol`: bal oldalon C2-OH jobbra, C3-OH balra (`2R,3R`); jobb oldalon C2-OH balra, C3-OH jobbra (`2S,3S`) → tükörképek, 180°-os forgatással sem fedhetők → **enantiomerek**.",
          "4. lépés `(f)` és `(g)` párok (`1,3-dimetilciklohexán`ok): `(f)`-ben mindkét rajz transz (egyik metil ék, másik szaggatott) és tükörképei egymásnak → **enantiomerek**; `(g)`-ben az egyik transz, a másik cisz → **diasztereomerek** (desztillációval elválaszthatók!).",
        ],
        answer: "(a) azonos (mezo); (b) enantiomerek; (c) enantiomerek; (f) enantiomerek; (g) diasztereomerek (elválaszthatók).",
      },
      {
        t: "example",
        title: "Mintafeladat 2: Enantiomer-felesleg (ee) és fajlagos forgatóképesség számítása",
        steps: [
          "1. lépés: Tegyük fel, hogy `(S)-(+)-bután-2-ol` tiszta mintájának fajlagos forgatóképessége `[α]D²⁵ = +13,52°` (108., 115. dia). Egy szintetizált keverékben `80% (S)` és `20% (R)` izomer van jelen.",
          "2. lépés: Számoljuk ki az enantiomer-felesleget: `ee = 100 × (80 − 20) / (80 + 20) = 60%` (S-felesleg). A 20% R izomer pontosan 20% S izomert kompenzál (40% racemát), így a maradék 60% S adja a nettó forgatást.",
          "3. lépés: A keverék várható fajlagos forgatóképessége: `[α]keverék = 0,60 × (+13,52°) = +8,11°`.",
        ],
        answer: "ee = 60% (S), a keverék várható fajlagos forgatóképessége +8,11°.",
      },
    ],
  },
};
