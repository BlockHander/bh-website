// Slide-level detail layer for module: nevezektan-konformacio (questions q-024..q-046)
export const QUESTION_DETAIL = {
  "q-024": {
    blocks: [
      {
        t: "p",
        text: "A IUPAC **szubsztitúciós nevezéktan** lényege, hogy minden elágazó alkánt egyetlen, alapvegyületnek választott nyílt lánc (főlánc) és a hozzá hidrogénatomok helyére belépő szubsztituensek (oldalláncok) rendszereként írunk le. A Molvil_16 (5–8. dia) négy szigorú lépésben adja meg az eljárást:",
      },
      {
        t: "ol",
        items: [
          "**Leghosszabb összefüggő szénlánc kiválasztása:** Ez adja a vegyület tőnevét (`metán–dekán`). A főlánc a képletekben gyakran megtörik, ritkán fut tisztán vízszintesen. **Döntetlen szabálya (amikor nem egyértelmű):** ha két vagy több, azonos szénatomszámú leghosszabb lánc is létezik, **kötelezően azt kell főláncnak választani, amelyikhez több szubsztituens kapcsolódik** (így kevesebb összetett, elágazó oldallánc marad).",
          "**Főlánc számozása:** Attól a láncvégtől indulunk 1-essel, amelyikhez közelebb esik az első szubsztituens (legkisebb első lokáns). Holtverseny esetén az **első eltérés elve** dönt: az a számozási irány nyer, amelyiknél a második (vagy következő) elágazás kisebb sorszámot kap. Teljes lokánsszimmetria esetén az ABC-sorrendben előrébb álló csoport kapja a kisebb számot.",
          "**Alkilcsoportok elnevezése:** Az oldalláncok nevét a megfelelő alkán `-án` végződésének `-il`-re cserélésével képezzük (`metil`, `etil`, `propil`, illetve összetett csoportoknál a kapcsolódási széntől számozva, zárójelben).",
          "**Összeállítás ABC-sorrendben:** A szubsztituenseket betűrendben soroljuk fel, mindegyik elé odaírva a lokánsát. A többször előforduló azonos csoportokat `di-, tri-, tetra-, penta-, hexa-, hepta-` előtaggal vonjuk össze, de minden egyes előfordulás lokánsát kiírjuk.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Példa a döntetlen szabályára (Molvil_16 · 5–8. dia): a `3-etil-2,4,5-trimetilheptán` molekulában két 7 szénatomos lánc is található, de az egyikhez csak 3 (köztük egy összetett izopropil), a másikhoz viszont **4 egyszerű szubsztituens** kapcsolódik — ezért a 4 szubsztituenses lánc a helyes. Tipikus hiba még, hogy a `di-, tri-, szek-, terc-` előtagokat beleszámítják az ABC-sorrendbe (pedig nem szabad; csak az `izo-` és `ciklo-` számít!).",
      },
    ],
  },

  "q-025": {
    blocks: [
      {
        t: "p",
        text: "Egy **szénatom rendűségét** az határozza meg, hány másik **szénatomhoz** kapcsolódik közvetlenül kovalens kötéssel (Molvil_16 · 10. dia): a **primer (1°)** szénatom 1, a **szekunder (2°)** 2, a **tercier (3°)** 3, a **kvaterner (4°)** szénatom pedig 4 másik szénatomhoz kötődik. A metán szénatomja (0 C) külön áll, a gyakorlatban primer jellegűként kezeljük.",
      },
      {
        t: "p",
        text: "Egy **alkilcsoport (`R–`) rendűsége** közvetlenül annak az egyetlen szénatomnak (a **kapcsolódási vagy „feji” szénatomnak**) a rendűségétől függ, amellyel a csoport a főlánchoz csatlakozik — pontosabban attól, hogy az alkilcsoporton belül hány további szénatom kapcsolódik ehhez a kapcsolódási szénhez:",
      },
      {
        t: "table",
        head: ["Alkilcsoport rendűsége", "Csoporton belüli C-k a kapcsolódó C-n", "Képlet és konkrét példák (Molvil_16 · 9–10. dia)"],
        rows: [
          ["Primer (1°) alkilcsoport", "0 vagy 1 db C", "metil (`CH₃–`), etil (`CH₃CH₂–`), n-propil, n-butil (`CH₃CH₂CH₂CH₂–`), **izobutil** (`(CH₃)₂CH–CH₂–`), izopentil"],
          ["Szekunder (2°) alkilcsoport", "2 db C", "izopropil (`(CH₃)₂CH–`), **szek-butil** (`CH₃CH₂–CH(CH₃)–`)"],
          ["Tercier (3°) alkilcsoport", "3 db C", "**terc-butil** (`(CH₃)₃C–`)"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A `szek-butil` és `terc-butil` elnevezés szó szerint a kapcsolódási szénatom szekunder (2°), illetve tercier (3°) voltára utal. A vizsgán a legnagyobb csapda az **izobutil** csoport (`(CH₃)₂CH–CH₂–`): bár tartalmaz egy tercier CH-csoportot, a főlánchoz a végső `–CH₂–` szénatommal kapcsolódik, amelyhez a csoporton belül csak egyetlen szénatom kötődik — ezért az izobutil **primer** alkilcsoport! Kvaterner alkilcsoport pedig nem létezhet, mert a kapcsolódási vegyérték miatt legfeljebb 3 szénatom fér el mellette.",
      },
    ],
  },

  "q-026": {
    blocks: [
      {
        t: "p",
        text: "Az **alkoholok** (`R–OH`) hidroxilcsoportot (`–OH`) tartalmazó, telített `sp³` szénatomhoz kapcsolódó oxigéntartalmú vegyületek (Molvil_16 · 20. dia). Két egymástól független szerkezeti mutatóval jellemezzük őket:",
      },
      {
        t: "ul",
        items: [
          "**Értékűség:** a molekulában található hidroxilcsoportok (`–OH`) száma. Ennek alapján beszélünk **egyértékű** (pl. metanol `CH₃OH`, etanol `CH₃CH₂OH`), **kétértékű** (diolok, pl. etán-1,2-diol / etilénglikol `HO–CH₂–CH₂–OH`) és **háromértékű** (triolok, pl. propán-1,2,3-triol / glicerin) alkoholokról.",
          "**Rendűség:** annak a **szénatomnak a rendűsége**, amelyhez az `–OH` csoport közvetlenül kapcsolódik — vagyis hány másik szénatom kötődik az `–OH`-t viselő szénhez. **Primer (1°) alkohol:** 0 vagy 1 szénatom (metanol, etanol, propán-1-ol); **szekunder (2°) alkohol:** 2 szénatom (propán-2-ol / izopropil-alkohol); **tercier (3°) alkohol:** 3 szénatom kapcsolódik a hidroxilcsoportot hordozó szénhez, így azon már egyetlen hidrogénatom sincs.",
        ],
      },
      {
        t: "p",
        text: "**Példa tercier alkoholra:** a **`2-metilpropán-2-ol`** (triviális nevén **terc-butanol** vagy *terc*-butil-alkohol), szerkezeti képlete `(CH₃)₃C–OH`, SMILES-a `CC(C)(C)O`. Egyértékű (1 db `–OH`), ugyanakkor tercier (3°) alkohol, mert a C2-es központi szénatom három metilcsoporthoz kötődik.",
      },
      {
        t: "callout",
        kind: "why",
        text: "A rendűség alapvetően meghatározza az alkoholok oxidálhatóságát és szubsztitúciós/eliminációs reakcióit: a primer alkoholok aldehiddé majd karbonsavvá, a szekunder alkoholok ketonná oxidálhatók, míg a tercier alkoholok (mivel a C–OH szénatomon nincs lehasítható hidrogén) enyhe körülmények között nem oxidálhatók, savas közegben viszont stabil tercier karbokationon át könnyen dehidratálódnak vagy SN1 reakcióba lépnek.",
      },
    ],
  },

  "q-027": {
    blocks: [
      {
        t: "p",
        text: "A **karbonsavak** (`R–COOH`) és a **karbonsavszármazékok** közös szerkezeti magja az **acilcsoport** (`R–C(=O)–`), amelyhez különböző elektronegatív heteroatom-csoportok kapcsolódnak (Molvil_16 · 23–26. dia). Minden karbonsavszármazék savas vagy bázikus hidrolízissel visszaalakítható karbonsavvá.",
      },
      {
        t: "table",
        head: ["Vegyületcsalád", "Általános képlet", "Acilhoz kötött csoport", "Példa", "Fő sajátság"],
        rows: [
          ["Karbonsav", "R–C(=O)–OH", "hidroxil (–OH)", "ecetsav (CH₃COOH)", "savas (pKₐ ≈ 5), karboxilát rezonancia, erős H-híd"],
          ["Savhalogenid", "R–C(=O)–X (X = Cl, Br)", "halogén (–X)", "acetil-klorid (CH₃COCl)", "legreaktívabb származék (jó távozó csoport)"],
          ["Észter", "R–C(=O)–O–R'", "alkoxi (–OR')", "etil-acetát (CH₃COOCH₂CH₃)", "nincs savas H, kellemes illat, lipidek kötése"],
          ["Amid", "R–C(=O)–NH₂ / –NHR' / –NR'₂", "amino (–NH₂, –NHR')", "acetamid (CH₃CONH₂), N-metilacetamid", "legstabilabb származék, gyenge bázis, síkalkatú"],
        ],
      },
      {
        t: "p",
        text: "**Biológiai előfordulás:** Az **amidcsoport** (`–C(=O)–NH–`) a biokémia egyik legfontosabb kötéstípusa: a **fehérjékben és peptidekben** az aminosavakat összekapcsoló **peptidkötés** kémiailag egy szekunder amidkötés! Emellett primer amidcsoport (`–CONH₂`) található az **aszparagin** és a **glutamin** aminosavak oldalláncában is (08gy · 7. dia).",
      },
      {
        t: "callout",
        kind: "why",
        text: "A Molvil_16 26. diája kiemeli az amidcsoport stabilitásának és síkalkatának okát: a nitrogén nemkötő elektronpárja konjugálódik a karbonilcsoporttal (`R–C(=O)–NH₂ ↔ R–C(–O⁻)=N⁺H₂`). Ez a részleges `C=N` kettőskötés-jelleg meggátolja a szabad elfordulást, merev síkban tartja a peptidkötés 6 atomját, ami kulcsfontosságú a fehérjék α-hélix és β-redő másodlagos szerkezetének kialakulásához.",
      },
    ],
  },

  "q-028": {
    blocks: [
      {
        t: "p",
        text: "Az **aminok** az ammónia (`NH₃`) szerves származékai, amelyekben egy, kettő vagy mindhárom hidrogénatomot alkil- vagy arilcsoport (`R`) helyettesít (Molvil_16 · 25. dia). Rendkívül fontos különbség az alkoholokhoz képest, hogy az aminoknál **nem a szénatom, hanem közvetlenül a nitrogénatom rendűségét** adjuk meg — vagyis azt, hány szénatom kapcsolódik közvetlenül a nitrogénhez:",
      },
      {
        t: "ul",
        items: [
          "**Primer (1°) amin (`R–NH₂`):** 1 szénatom a nitrogénen (pl. metilamin `CH₃NH₂`, propilamin `CH₃CH₂CH₂NH₂`).",
          "**Szekunder (2°) amin (`R–NH–R'`):** 2 szénatom a nitrogénen (pl. etilmetilamin `CH₃CH₂NHCH₃`, gyűrűs aminként a `piperidin`).",
          "**Tercier (3°) amin (`R–N(R')–R''`):** 3 szénatom a nitrogénen (pl. trietilamin `(CH₃CH₂)₃N`, nikotin gyűrűs N-jei).",
          "**Kvaterner ammóniumsó (`R₄N⁺ X⁻`):** 4 szénatom kötődik a pozitív töltésű nitrogénhez (már nem rendelkezik nemkötő elektronpárral).",
        ],
      },
      {
        t: "p",
        text: "**Szekunder amin előállítása primer aminból:** Mivel a primer amin nitrogénatomján lévő nemkötő elektronpár erős **nukleofil** (és bázis, `K_b ≈ 10⁻⁴`), **alkil-halogeniddel (`R'–X`) végzett nukleofil szubsztitúcióval (N-alkilezés, SN2 mechanizmus)** új `C–N` kötés alakul ki: `R–NH₂ + R'–X → R–NH₂⁺–R' X⁻`. A keletkező szekunder ammóniumsót bázis (vagy a feleslegben lévő primer amin) deprotonálja, így szabad **szekunder amin (`R–NH–R'`)** keletkezik. Konkrét példa: `CH₃CH₂NH₂ + CH₃Br → CH₃CH₂NHCH₃ + HBr` (etilaminból N-metil-etilamin).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Vizsgacsapda 1: a `(CH₃)₃C–NH₂` (*terc*-butilamin) **primer amin** (a N-hez csak 1 C kötődik!), nem tercier! Vizsgacsapda 2: a közvetlen alkilezésnél a keletkező szekunder amin is nukleofil, így könnyen tovább alkileződhet tercier aminná és kvaterner ammóniumsóvá (túlalkilezés) — ezt a gyakorlatban nagy primer aminfelesleggel vagy **reduktív aminálással** (aldehid/keton + primer amin → imin → redukció) kerülik el.",
      },
    ],
  },

  "q-029": {
    blocks: [
      {
        t: "p",
        text: "A Molvil_16 40–42. diája precízen megkülönbözteti a két fogalmat: **konformáció** minden olyan térbeli elrendeződés (téralkat), amely egy molekulán belül az egyszeres kötések körüli elfordulással — kémiai kötés felbontása nélkül — létrejöhet. Mivel a diéderes szög folyamatosan változhat `0°` és `360°` között, egyetlen molekulának végtelen sok konformációja van. Ezzel szemben **konformernek** kizárólag a potenciálisenergia-görbe **helyi vagy globális energiaminimumainak** megfelelő, relatíve stabil konformációkat nevezzük (pl. etánban a 3 nyitott állás, butánban az anti és a két gauche állás).",
      },
      {
        t: "p",
        text: "**A σ-kötés szerepe:** Az egyszeres `C–C` σ-kötést a két `sp³` hibridpálya tengelyirányú (lineáris) átfedése hozza létre (Molvil_16 · 40. dia). Ez az elektronfelhő a kötéstengelyre nézve **hengerszimmetrikus**, ezért az egyik szénatom elfordítása a másikhoz képest egyáltalán nem rontja a pályák átfedését — a kötés nem szakad el és nem gyengül. Ezzel szemben a kettős kötések π-kötésében a `p`-pályák oldalirányú átfedése elforduláskor megszűnne, ezért ott nincs szabad rotáció.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Bár a σ-kötés megengedi a forgást, az elfordulás mégsem teljesen energiaminimum nélküli: a szomszédos szénatomokon ülő kötések és csoportok közötti torziós és sztérikus kölcsönhatások periodikus energiagátakat hoznak létre (etánban `12,6 kJ/mol` = `3,0 kcal/mol`, propánban `13,8 kJ/mol`, butánban `15` és `~21 kJ/mol`). Mivel ezek a gátak jóval alacsonyabbak a szobahőmérsékleti konformációs rögzítés határánál, a konformerek szobahőn rendkívül gyorsan átalakulnak egymásba.",
      },
    ],
  },

  "q-030": {
    blocks: [
      {
        t: "p",
        text: "A **bután** (`CH₃–CH₂–CH₂–CH₃`) `C2–C3` kötése körüli `360°`-os elfordulását a két végső metilcsoport által bezárt diéderes szöggel (`θ`) jellemezzük (Molvil_16 · 44–46. dia, Wade Figure 3-11). A potenciálisenergia-profil négy jellegzetes állást különít el:",
      },
      {
        t: "table",
        head: ["Konformáció", "Diéderes szög", "Típus", "Relatív energia", "Szerkezeti ok"],
        rows: [
          ["szin-periplanáris", "0° (360°)", "teljesen fedő (globális max.)", "~21 kJ/mol (5 kcal/mol)", "CH₃/CH₃ + 2 H/H fedés: max. torziós + sztérikus taszítás"],
          ["szin-klinális (gauche)", "60° és 300°", "nyitott (lokális minimum)", "3,8 kJ/mol (0,9 kcal/mol)", "nyitott kötések, de a két CH₃ közelsége enyhe térgátlást ad"],
          ["antiklinális", "120° és 240°", "fedő (lokális maximum)", "15 kJ/mol (3,6 kcal/mol)", "2 CH₃/H + 1 H/H fedés: közepes energiagát"],
          ["anti-periplanáris (anti)", "180°", "nyitott (globális minimum)", "0 kJ/mol (legalacsonyabb)", "a két CH₃ legtávolabb áll, nincs torziós és sztérikus feszülés"],
        ],
      },
      {
        t: "p",
        text: "**Miért a `180°`-os anti-periplanáris állás a legstabilabb?** Kettős fizikai okból: (1) **nyitott állású**, tehát a szomszédos kötések `60°`-ra vannak egymástól, így minimális a kötő elektronpárok torziós taszítása és maximális a `σ → σ*` hiperkonjugációs stabilizáció; (2) a két nagy térigényű metilcsoport egymástól a lehető legnagyobb távolságban (`180°`) helyezkedik el, ezért teljesen megszűnik a van der Waals-elektronfelhők **sztérikus taszítása** (amely a gauche állásban még `+3,8 kJ/mol`, a `0°`-os szin-periplanáris állásban pedig a Kalott-modellen látható ütközés miatt összesen `~21 kJ/mol` feszülést okoz).",
      },
      {
        t: "callout",
        kind: "tip",
        text: "Szobahőmérsékleten a Boltzmann-eloszlás alapján a molekulák kb. 70%-a a `0 kJ/mol`-os anti-periplanáris, és ~30%-a a két egyenértékű (`+60°` és `300°`) `3,8 kJ/mol`-os gauche konformerben tartózkodik.",
      },
    ],
  },

  "q-031": {
    blocks: [
      {
        t: "p",
        text: "**Izoméria:** olyan molekulák közötti viszony, amelyeknek az **összegképlete azonos** (ugyanazokból az atomokból, azonos darabszámban épülnek fel), de a **szerkezetük eltérő**, ezért eltérő tulajdonságokkal rendelkeznek (Szerves ea · 86. dia). Az izomerek két fő osztálya:",
      },
      {
        t: "ul",
        items: [
          "**Konstitúciós (szerkezeti) izomerek:** az atomok **kapcsolódási sorrendje (konstitúciója)** különbözik. Alcsoportjai a láncizoméria (pl. `n-bután` vs `izobután`), a helyzetizoméria (pl. `propán-1-ol` vs `propán-2-ol`) és a funkciós csoport izoméria (pl. `etanol` `CH₃CH₂OH` vs `dimetil-éter` `CH₃–O–CH₃`). Ezek egymástól független, stabil vegyületek, amelyek szobahőmérsékleten nem alakulnak át spontán egymásba.",
          "**Sztereoizomerek:** az atomok kapcsolódási sorrendje (és a kötések rendje) **teljesen azonos**, kizárólag az atomok **háromdimenziós térbeli elrendeződése** tér el. Ide tartoznak a konformációs izomerek (σ-kötés körüli elfordulással átalakíthatók) és a konfigurációs izomerek (enantiomerek, diasztereomerek, cisz–transz/E–Z izomerek, amelyek egymásba alakításához kötésbontás szükséges).",
        ],
      },
      {
        t: "p",
        text: "**Miben különböznek a tautomerek a konstitúciós izomerek többségétől?** A **tautomerek** speciális konstitúciós izomerek (hiszen egy hidrogénatom és egy π-kötés helye is megváltozik bennük), de a szokásos konstitúciós izomerekkel ellentétben **alacsony aktiválási energiájú, gyors, reverzibilis dinamikus egyensúlyban folyamatosan egymásba alakulnak**! Emiatt a két tautomer forma hagyományos módszerekkel többnyire nem választható szét külön üvegbe.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Legfontosabb példák: (1) **keto–enol tautoméria** (pl. aceton `CH₃–C(=O)–CH₃ ⇌ CH₂=C(OH)–CH₃`, ahol az egyensúly többnyire a keto forma felé tolódik el a `C=O` kötés nagyobb energiája miatt); (2) **laktám–laktim** és **amin–imin tautoméria** a DNS nukleobázisaiban (pl. guanin, timin), ahol a ritka tautomer megjelenése hibás bázispárosodást (pontmutációt) okozhat!",
      },
    ],
  },

  "q-032": {
    blocks: [
      {
        t: "p",
        text: "A konfigurációs sztereoizomerek két, egymást kizáró kategóriája az **enantiomer** és a **diasztereomer** viszony. Mindkettőnél azonos az atomok kapcsolódási sorrendje, de a két izomer térbeli viszonya alapvetően eltér:",
      },
      {
        t: "table",
        head: ["Szempont", "Enantiomerek", "Diasztereomerek"],
        rows: [
          ["Geometriai viszony", "Egymás nem fedésbe hozható tükörképei (minden kiralitáscentrum ellentétes: R,R ↔ S,S)", "NEM tükörképei egymásnak (pl. R,R ↔ R,S vagy cisz ↔ transz)"],
          ["Belső atomközi távolságok", "Minden atompár távolsága pontosan azonos", "Eltérő atomközi távolságok és dipólusmomentum"],
          ["Fizikai tulajdonságok (fp., op., sűrűség, oldhatóság, IR/NMR)", "Teljesen AZONOSAK (kivéve a polarizált fény forgatási iránya: +α vs −α)", "ELTÉRŐEK → desztillációval, kristályosítással, kromatográfiával szétválaszthatók"],
          ["Kémiai tulajdonságok", "Akirális reagenssel AZONOS; királis környezetben (enzim, receptor) ELTÉRŐ", "Már akirális reagenssel szemben is ELTÉRŐ reakciósebesség és stabilitás"],
        ],
      },
      {
        t: "p",
        text: "**Konkrét példák:** Az `(R)-` és `(S)-tejsav` vagy a `(2R,3R)-` és `(2S,3S)-borkősav` enantiomer párok: azonos olvadáspontúak (`170 °C`), de az optikai forgatóképességük ellentétes előjelű (`+12°` vs `−12°`). Ezzel szemben a `(2R,3R)-borkősav` és az akirális `mezo-(2R,3S)-borkősav` (olvadáspontja `140 °C`), vagy a `cisz-` és `transz-but-2-én` egymás **diasztereomerjei**, így már egyszerű fizikai módszerekkel elválaszthatók.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért azonosak az enantiomerek fizikai adatai? Mert a tükrözés távolságtartó (izometrikus) transzformáció: az intramolekuláris távolságok és az önmagukkal kialakított intermolekuláris erők megegyeznek. Királis partnerrel (pl. egy fehérje aktív helyével) viszont az egyik enantiomer `jobb kéz–jobb kesztyű`, a másik `bal kéz–jobb kesztyű` (diasztereomer komplex!) kapcsolatot ad, amelyek eltérő energiájúak — ezért hat másként két enantiomer gyógyszer a szervezetben.",
      },
    ],
  },

  "q-033": {
    blocks: [
      {
        t: "p",
        text: "**Kiralitás (kézjelleg):** egy tárgy vagy molekula azon geometriai tulajdonsága, hogy **nem hozható fedésbe a saját tükörképével** semmilyen térbeli eltolással és forgatással (mint a jobb és a bal tenyerünk). Ha a molekula fedésbe hozható tükörképével, akkor **akirális**.",
      },
      {
        t: "p",
        text: "A kiralitás pontos, minden esetre érvényes szimmetriatani kritériuma a **tükrözési szimmetriatengelyek (`Sₙ`, más néven forgató-tükröző tengelyek)** vizsgálata. Egy `Sₙ` művelet `360°/n` szögű elforgatásból és az erre merőleges síkra való tükrözésből áll. Két legfontosabb speciális esete:",
      },
      {
        t: "ul",
        items: [
          "**`S₁ = σ` (szimmetriasík):** `360°`-os elforgatás + tükrözés, azaz egyszerű síktükrözés.",
          "**`S₂ = Cᵢ` (szimmetriacentrum / inverziós középpont):** `180°`-os elforgatás + merőleges síkra tükrözés, azaz középpontos tükrözés (`(x,y,z) → (−x,−y,−z)`).",
          "**Magasabb rendű `Sₙ` (pl. `S₄`):** olyan ritka molekulákban is kizárja a kiralitást, amelyekben sem `σ`, sem `Cᵢ` nincs jelen.",
        ],
      },
      {
        t: "p",
        text: "**Következmények a kiralitásra nézve:** (1) Ha egy molekulában **bármilyen rendű `Sₙ` szimmetriaelem jelen van** (`σ`, `Cᵢ`, `S₄`, ...), akkor a molekula **biztosan akirális**, mert az `Sₙ` művelet a molekulát a saját tükörképével azonos állásba viszi. (2) Egy molekula **akkor és csak akkor királis, ha egyáltalán nem rendelkezik `Sₙ` tükrözési szimmetriatengellyel**! Figyelem: a szokásos forgástengely (`Cₙ`, pl. `C₂`) jelenléte *nem* zárja ki a kiralitást (pl. a `(2R,3R)-borkősav` rendelkezik `C₂` tengellyel, mégis királis).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori vizsgahiba azt mondani, hogy „akkor akirális, ha van szimmetriasíkja”. Ez nem teljes! Például a `transz-1,3-diklór-2,4-dimetilciklobután` vagy a `mezo-borkősav` anti konformere **szimmetriacentrum (`S₂ = Cᵢ`)** miatt akirális még akkor is, ha épp nincs benne `σ`-sík. Mindig az `Sₙ` hiányát mondd ki szükséges és elégséges feltételként!",
      },
    ],
  },

  "q-034": {
    blocks: [
      {
        t: "p",
        text: "A **cisz–transz (geometriai) izoméria** a diasztereoméria egyik formája, amely merev szerkezeti elem — jellemzően **`C=C` kettős kötés** (a π-kötés gátolja a szabad elfordulást) vagy **gyűrűs váz** (pl. diszubsztituált cikloalkánok) — mentén lép fel, amennyiben a két érintett szénatom **mindegyikéhez két egymástól különböző csoport** kapcsolódik (Molvil_16 · 16–17. dia).",
      },
      {
        t: "ul",
        items: [
          "**Cisz / transz nevezéktan:** Akkor egyértelmű, ha a két szénatomon van közös (azonos) csoport (pl. két H vagy két főlánc-rész). **Cisz:** a két azonos csoport a kettős kötés tengelyének (vagy a gyűrű átlagsíkjának) **azonos oldalán** áll (pl. `cisz-but-2-én`, SMILES: `C/C=C\\C`). **Transz:** a két azonos csoport **ellentétes oldalon** áll (pl. `transz-but-2-én`, SMILES: `C/C=C/C`). Kis gyűrűs cikloalkének (ciklopentén, ciklohexén) csak cisz formában léteznek; nagy gyűrűben (pl. `transz-ciklodecén`) már transz is lehetséges.",
          "**CIP-alapú Z / E nevezéktan:** Ha a `C=C` kötésen három vagy négy különböző szubsztituens ül (így a cisz/transz egyértelműen nem alkalmazható), a **Cahn–Ingold–Prelog (CIP)** prioritási szabályokat alkalmazzuk: mindkét kettős kötésű szénatomon külön-külön rangsoroljuk a két kapcsolódó atomot **rendszámuk csökkenő sorrendjében** (azonos atomnál lépésről lépésre haladunk kifelé, többszörös kötést többszörös atomként számolva). Ha a két **1-es (magasabb) prioritású** csoport a kettős kötés azonos oldalára esik → **`Z`** (*zusammen* = együtt); ha ellentétes oldalára → **`E`** (*entgegen* = szemben).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Soha ne tételezd fel automatikusan, hogy `cisz = Z` és `transz = E`! Például az `1-bróm-1-klór-2-fluoretén` (`BrClC=CHF`) esetén C1-en `Br (Z=35) > Cl (Z=17)`, C2-n `F (Z=9) > H (Z=1)`: ha Br és F azonos oldalon áll, az `Z`. Még megtévesztőbb a `2-klórbut-2-én`: itt a két metil `transz` állásában a nagyobb rendszámú `Cl` és a `CH₃` kerülhet egy oldalra, ami **`Z`** konfigurációt ad!",
      },
    ],
  },

  "q-035": {
    blocks: [
      {
        t: "p",
        text: "**Centrális kiralitás** akkor áll fenn, amikor egy molekula kiralitása egyetlen központi atom (leggyakrabban `sp³` hibridállapotú szénatom, ritkábban kvaterner nitrogén, foszfor vagy kén) körüli tetraéderes elrendeződésből ered. Ezt a központi atomot **kiralitáscentrumnak** vagy **sztereogén centrumnak** (aszimmetriás szénatomnak, jelölése `C*`) nevezzük.",
      },
      {
        t: "p",
        text: "**Az `sp³` szénatom sztereogén centrummá válásának feltételei:** (1) A szénatom `sp³` hibridizált legyen, azaz négy egyszeres kötése közel tetraéderes (`109,5°`) térbeli elrendeződésben álljon (egy síkalkatú `sp²` vagy lineáris `sp` szénatom soha nem lehet centrálisan királis, mert maga a molekulasík szimmetriasíkot képez!). (2) A szénatomhoz **négy egymástól különböző atom vagy atomcsoport** (`a ≠ b ≠ c ≠ d`) kapcsolódjon. Ekkor bármely két csoport felcserélése a kiindulási molekula nem fedésbe hozható tükörképét (másik sztereoizomerjét, `R ↔ S`) hozza létre.",
      },
      {
        t: "p",
        text: "**Konkrét példák:** Az **alanin** (`CH₃–CH(NH₂)–COOH`) α-szénatomja sztereogén centrum, mert négy különböző csoport (`–NH₂`, `–COOH`, `–CH₃`, `–H`) kapcsolódik hozzá → `(R)-` és `(S)-alanin` létezik. Ezzel szemben a **glicin** (`H₂N–CH₂–COOH`) α-szénatomján két azonos `–H` atom ül, ezért szimmetriasík halad át rajta → **nem sztereogén**, akirális.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Két gyakori vizsgacsapda: (1) A 4 csoport különbözőségét nemcsak az első kapcsolódó atom dönti el, hanem a teljes lánc (pl. a `bután-2-ol` C2-jén van `–CH₃` és `–CH₂CH₃` — mindkettő szénnel indul, mégis különbözőek, így C2 sztereogén!). Gyűrűnél mindkét irányba körbe kell járni a gyűrűt! (2) Ha egy molekulában **két vagy több** sztereogén centrum van, az egész molekula mégis lehet akirális belső szimmetriasík/centrum miatt (**mezo-vegyület**, pl. mezo-borkősav).",
      },
    ],
  },

  "q-036": {
    blocks: [
      {
        t: "p",
        text: "A **bután** (`CH₃–CH₂–CH₂–CH₃`) `C2–C3` kötése mentén történő forgatás során három energiaminimum — azaz három **konformer** (rotációs izomer) — alakul ki (Molvil_16 · 44–45. dia): az **`anti-periplanáris` (`180°`, `0 kJ/mol`)**, a **`+gauche` / `+szin-klinális` (`+60°`, `3,8 kJ/mol`)** és a **`−gauche` / `−szin-klinális` (`300°` = `−60°`, `3,8 kJ/mol`)**.",
      },
      {
        t: "ul",
        items: [
          "**Konformációs enantiomerek (`+gauche` és `−gauche`):** A `+60°`-os és a `300°`-os (`−60°`-os) gauche konformerekben a két metilcsoport egymáshoz képest csavarodott helyzetben áll. Ha egy képzeletbeli tükör elé tesszük a `+60°`-os Newman-projekciót, a tükörképben a hátsó metilcsoport a másik oldalra (`300°` / `−60°`) kerül. Mivel egyik gauche állásban sincs sem szimmetriasík (`σ`), sem szimmetriacentrum (`Cᵢ`), a `+gauche` és `−gauche` **egymás nem fedésbe hozható tükörképei** — pontosan azonos energiával (`3,8 kJ/mol`)! Mivel σ-kötés körüli elfordulással átalakulnak egymásba, **konformációs enantiomereknek** nevezzük őket.",
          "**Konformációs diasztereomerek (`anti` vs `+gauche`, valamint `anti` vs `−gauche`):** A `180°`-os `anti` konformer szimmetriasíkkal és szimmetriacentrum-mal is rendelkezik (akirális). Az `anti` és bármelyik `gauche` forma **nem tükörképe egymásnak**, eltérőek a metilcsoportok közötti távolságok és eltérő a belső energiájuk is (`0 kJ/mol` vs `3,8 kJ/mol`) — ezért **konformációs diasztereomerek**.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Bár a `+gauche` és `−gauche` egyedi molekulái királisak, egy üveg bután mégsem optikailag aktív: egyrészt a két enantiomer konformer azonos energiájú, így pontosan **1:1 arányban (racém keverékként)** van jelen, másrészt a köztük lévő `~21 kJ/mol`-os (`0°`) és `15 kJ/mol`-os (`120°`) gátak szobahőmérsékleten nanoszekundumok alatt átléphetők, így nem izolálhatók külön.",
      },
    ],
  },

  "q-037": {
    blocks: [
      {
        t: "p",
        text: "A **kötéspolaritás** egyetlen kovalens kötés sajátossága: akkor alakul ki, ha a kötést alkotó két atom elektronegativitása eltér (`ΔEN ≠ 0`), így a kötő elektronpár eltolódik a nagyobb elektronegativitású atom felé (`δ+ → δ−`). Mértéke a **kötés-dipólusmomentum** (`μ = δ × d`, egysége a debye, `1 D = 3,34 × 10⁻³⁰ C·m`; Molvil_16 · 28–29. dia, pl. `C–O: 0,86 D`, `H–O: 1,53 D`, `C–Cl: 1,56 D`, `C=O: 2,4 D`, `C≡N: 3,6 D`).",
      },
      {
        t: "p",
        text: "A **molekula polaritása** ezzel szemben az egész molekula eredő dipólusmomentuma (`μ_eredő`), amelyet **az egyes kötés-dipólusmomentumok (és a nemkötő elektronpárok járulékainak) háromdimenziós vektorösszegzése** ad meg (Molvil_16 · 29–30. dia). Mivel a dipólusmomentum irányított vektormennyiség, a molekula **térgeometriája** dönti el, hogy a poláris kötések erősítik-e vagy kioltják egymást:",
      },
      {
        t: "ul",
        items: [
          "**Kioldódás (poláris kötések, mégis apoláris molekula, `μ = 0`):** Szimmetrikus elrendeződésnél a kötésvektorok összege nulla — `CO₂` (lineáris, két `180°`-os `C=O` vektor kioltja egymást), `CCl₄` (szabályos tetraéder, `μ = 0`, 32. dia), `BF₃` (síkháromszög), `transz-1,2-diklóretén`.",
          "**Összeadódás (poláris molekula, `μ ≠ 0`):** Aszimmetrikus geometriánál nem nulla az eredő vektor — `formaldehid` (`2,3 D`), `NH₃` (`1,5 D`, trigonális piramis), `H₂O` (`1,9 D`, V-alak), `aceton` (`2,9 D`), `acetonitril` (`3,9 D`), `CHCl₃` (`1,0 D`).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A Molvil_16 29. és 30. diája kétszer is hangsúlyozza: **poláris kötés ≠ poláris molekula!** A vizsgán mindig írd le a `μ = δ × d` vektorjelleget, és hozz legalább egy szimmetrikus ellenpéldát (`CO₂` vagy `CCl₄`) az aszimmetrikus párja (`H₂O` vagy `CHCl₃`) mellé.",
      },
    ],
  },

  "q-038": {
    blocks: [
      {
        t: "p",
        text: "A **hidrogén(híd)kötés** nem valódi kovalens kötés, hanem egy különlegesen erős, irányított másodrendű (elektrosztatikus + részleges töltésátviteli) vonzás (Molvil_16 · 34–35. dia). Kialakulásához két feltételnek kell egyszerre teljesülnie:",
      },
      {
        t: "ol",
        items: [
          "**H-híd donor:** olyan hidrogénatom, amely nagy elektronegativitású, kis méretű atomhoz (**F, O vagy N**) kapcsolódik kovalensen (`O–H`, `N–H`, szervetlen kémiában `F–H`). A nagy `ΔEN` miatt a hidrogén erősen elektronhiányos (`δ+`, szinte csupasz proton jellegű).",
          "**H-híd akceptor:** egy másik nagy elektronegativitású atom (**F, O vagy N**) szabad, **nemkötő elektronpárja** (`δ−`). (Szerves molekulákban jellemzően `O–H` és `N–H` donorok, valamint oxigén- és nitrogénatomok nemkötő elektronpárjai között alakul ki.)",
        ],
      },
      {
        t: "table",
        head: ["Kölcsönhatás típusa", "Jellemző kötésenergia (Molvil_16 · 34. dia)", "Relatív erősség és szerep"],
        rows: [
          ["Kovalens kötés (C–H, N–H, O–H)", "~400 kJ/mol (~100 kcal/mol)", "Erős, elsőrendű kémiai kötés; molekulaváz összetartása"],
          ["Hidrogén-híd kötés", "~20 kJ/mol (~5 kcal/mol; tartomány: 10–40 kJ/mol)", "Kb. 20× gyengébb a kovalensnél, de ~10× erősebb a diszperziósnál"],
          ["Van der Waals (diszperziós / dipól-dipól)", "~0,5–5 kJ/mol", "Leggyengébb egyedi vonzás, de nagy felületen összeadódik"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Éppen ez a „köztes” `~20 kJ/mol`-os energiaszint teszi a hidrogénkötést az élet alapjává: elég erős ahhoz, hogy stabilizálja a DNS kettős hélixét (A–T és G–C bázispárok) és a fehérjék α-hélixét/β-redőjét, ugyanakkor elég gyenge ahhoz, hogy enzimek vagy enyhe hőmérséklet-emelés reverzibilisen felbonthassa (pl. DNS replikációkor) a kovalens gerinc sérülése nélkül.",
      },
    ],
  },

  "q-039": {
    blocks: [
      {
        t: "p",
        text: "A hidrogén-híd kötés fizikai tulajdonságokra gyakorolt drámai hatását a Molvil_16 34. diája két azonos összegképletű (`C₂H₆O`) és azonos moláris tömegű (`46 g/mol`) konstitúciós izomer, az **etanol (`CH₃–CH₂–OH`)** és a **dimetil-éter (`CH₃–O–CH₃`)** összevetésével bizonyítja:",
      },
      {
        t: "table",
        head: ["Tulajdonság", "Etanol (CH₃CH₂OH)", "Dimetil-éter (CH₃–O–CH₃)"],
        rows: [
          ["H-híd önmagával", "Erős (van O–H donor ÉS O akceptor)", "Nincs (nincs O–H donor!)"],
          ["Forráspont (Molvil_16 · 34. dia)", "+78 °C (folyadék szobahőn)", "−25 °C (gáz szobahőn; >100 °C különbség!)"],
          ["Vízoldhatóság", "Korlátlanul elegyedik (donor és akceptor is vízzel)", "Csak korlátozottan oldódik (vízzel csak akceptor)"],
        ],
      },
      {
        t: "p",
        text: "**Forráspont magyarázata:** Folyékony etanolban az `–OH` csoportok kiterjedt, háromdimenziós intermolekuláris H-híd hálózatot alkotnak. Forraláskor (gázfázisba lépéshez) nemcsak a gyenge diszperziós és dipól-dipól erőket, hanem ezeket a `~20 kJ/mol`-os H-hidakat is fel kell bontani, ami jóval magasabb hőmérsékletet igényel (`+78 °C`). Az éterben csak gyengébb dipól-dipól és diszperziós vonzás tartja össze a molekulákat (`−25 °C`). Ugyanez a tendencia látszik a C₄ izomereknél is: `bután-1-ol` (`+118 °C`) vs `dietil-éter` (`+35 °C`).",
      },
      {
        t: "p",
        text: "**Vízoldhatóság magyarázata:** Az alkohol `–OH` csoportja a vízhez hasonlóan egyszerre donor és akceptor, így a víz saját H-híd hálózatába zökkenőmentesen beépül (metanol, etanol, propanol korlátlanul elegyedik vízzel). A hosszabb szénláncú alkoholoknál az apoláris alkilrész fokozatosan rontja az oldhatóságot, de mindig jobban oldódnak az azonos szénatomszámú étereknél.",
      },
    ],
  },

  "q-040": {
    blocks: [
      {
        t: "p",
        text: "A hidrogén-híd kötés kialakulásának alapfeltétele egy **donor** (`O–H` vagy `N–H`) és egy **akceptor** (nemkötő elektronpárral bíró `O` vagy `N`) egyidejű jelenléte (Molvil_16 · 20–21. és 34. dia). Az **alkoholok (`R–OH`)** mindkettővel rendelkeznek, ezért tiszta folyadékfázisban egymással kiterjedt H-híd hálózatot képeznek.",
      },
      {
        t: "p",
        text: "Az **éterek (`R–O–R'`)** szerkezeti kulcskülönbsége, hogy az oxigénatomhoz **két szénatom kapcsolódik, hidrogénatom viszont egy sem** (nincs `O–H` kötésük). Ennek két közvetlen következménye van:",
      },
      {
        t: "ul",
        items: [
          "**Tiszta éterben NINCS H-híd kötés:** Mivel nincs H-híd donor, két étermolekula nem tud egymással hidrogénkötést létesíteni; kizárólag a jóval gyengébb dipól–dipól és London-féle diszperziós kölcsönhatások tartják össze őket.",
          "**Alacsony forráspont és nagy illékonyság:** Mivel a molekulák elválasztásához sokkal kevesebb energia szükséges, az éterek forráspontja az azonos molekulatömegű alkoholokéhoz képest `~80–100 °C`-kal alacsonyabb (`dimetil-éter: −25 °C` vs `etanol: +78 °C`; `dietil-éter: +34,6 °C` vs `bután-1-ol: +117,7 °C`). Az alacsony forráspont közvetlen velejárója a magas gőznyomás és a **nagy illékonyság** — a dietil-éter már szobahőmérsékleten is rendkívül gyorsan párolog (ezért használták régen inhalációs altatószerként és ma hidegindítóként, 21. dia).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Fontos árnyalat (Molvil_16 · 21. dia ábrája): azt soha ne mondd, hogy az éterek *egyáltalán* nem képeznek H-hidat! **Egymás között** nem képeznek, de az oxigén két nemkötő elektronpárja révén **H-híd akceptorként** képesek kapcsolódni vízhez, alkoholokhoz vagy aminokhoz (ezért a kis szénatomszámú éterek, pl. THF, dimetil-éter, bizonyos mértékig oldódnak vízben).",
      },
    ],
  },

  "q-041": {
    blocks: [
      {
        t: "p",
        text: "A **Van der Waals (másodrendű) kölcsönhatások** a semleges molekulák között fellépő, elektromos dipólusokból eredő elektrosztatikus vonzások gyűjtőneve (Molvil_16 · 31–33. dia). Három fő típusát különböztetjük meg:",
      },
      {
        t: "ol",
        items: [
          "**Állandó dipólus – állandó dipólus (Keesom-erő, 31. dia):** Két poláris molekula (pl. `CH₃Cl`, aceton) állandó parciális töltései (`δ+` és `δ−`) egymás felé orientálódva vonzzák egymást. Folyadékban és szilárd fázisban a molekulák túlnyomórészt a vonzó fej–farok orientációt veszik fel.",
          "**Állandó dipólus – indukált dipólus (Debye-erő):** Egy poláris molekula elektromos tere eltorzítja a szomszédos apoláris molekula szimmetrikus elektronfelhőjét, abban ideiglenes (indukált) dipólust keltve, amely vonzódik a kiváltó dipólushoz.",
          "**Pillanatnyi dipólus – indukált dipólus (London-féle diszperziós erő, 32–33. dia):** Minden atomban és molekulában — az apolárisakban is — a mozgó elektronfelhő időbeli fluktuációi miatt bármely pillanatban kialakulhat egyenetlen töltéseloszlás (**pillanatnyi dipólus**). Ez a szomszédos molekula elektronfelhőjét szinkronban eltaszítja/eltorzítja (**indukált dipólus**), így korrelált, nettó vonzó elektrosztatikus kölcsönhatás jön létre.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A London-erők erőssége két tényezővel nő: a **polarizálhatósággal** (elektronszám/atomméret) és az **érintkezési felülettel**. A Molvil_16 32–33. diája két klasszikus bizonyítékot hoz: (1) az apoláris `CCl₄` (`μ = 0`, 4 nagy, jól polarizálható Cl-atom) forráspontja **`77 °C`**, magasabb a poláris `CHCl₃` (`μ = 1,0 D`, **`62 °C`**) forráspontjánál! (2) A `C₅H₁₂` izomereknél az elágazás gömbszerűvé teszi a molekulát és csökkenti az érintkezési felületet: `n-pentán` (**`36 °C`**) > `izopentán` (**`28 °C`**) > `neopentán` (**`10 °C`**).",
      },
    ],
  },

  "q-042": {
    blocks: [
      {
        t: "p",
        text: "A **vízmolekula (`H₂O`)** poláris jellege két tényező együttes eredménye (Molvil_16 · 30. dia): (1) az oxigén elektronegativitása (`3,44`) jóval nagyobb a hidrogénénél (`2,20`), így mindkét `O–H` kötés erősen poláris (`μ_O–H = 1,53 D`, oxigénen `δ−`, hidrogéneken `δ+`); (2) az oxigén két nemkötő elektronpárja miatt a molekula nem lineáris, hanem **`~104,5°`-os V-alakú**, így a két kötésvektor nem oltja ki egymást, hanem nagy nettó dipólusmomentummá adódik össze (**`μ ≈ 1,86–1,9 D`**), emellett a víz rendkívül nagy dielektromos állandóval (`ε ≈ 80`) és sűrű H-hídképző képességgel bír.",
      },
      {
        t: "p",
        text: "**Miért kiváló oldószere az ionos és poláris anyagoknak? A hidrátburok szerepe:** Ionos kristályok (pl. `NaCl`) vízbe kerülésekor a vízmolekulák erős **ion–dipólus kölcsönhatással** orientálódnak a felszíni ionok köré: a kationok (`Na⁺`) felé a negatív oxigénvégükkel (`δ−`), az anionok (`Cl⁻`) felé pedig a pozitív hidrogénjeikkel (`δ+`) fordulnak. Az iont (vagy poláris molekulát) körülvevő, elektrosztatikusan és H-hidakkal rendezett vízmolekula-réteget nevezzük **hidrátburoknak**.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Az oldódás energetikai feltétele, hogy a hidrátburok kialakulásakor felszabaduló **hidratációs energia** fedezze (vagy megközelítse) a kristályrács felbontásához szükséges **rácsenergiát**, miközben a rendezetlen oldat kialakulása entrópianövekedéssel jár. A víz nagy dielektromos állandója ráadásul leárnyékolja az ellentétes töltésű ionok közötti Coulomb-vonzást, megakadályozva azok újraegyesülését. Poláris szerves molekulák (pl. etanol, glükóz) esetén pedig a víz H-hidakkal és dipól–dipól erőkkel épít hidrátburkot az oldott részecskék köré („hasonló a hasonlóban oldódik”).",
      },
    ],
  },

  "q-043": {
    blocks: [
      {
        t: "p",
        text: "UV–Vis (ultraibolya–látható) sugárzás elnyelésekor a molekula vegyértékelektronjai alacsonyabb energiájú betöltött molekulapályáról magasabb energiájú betöltetlen molekulapályára gerjesztődnek. A legkisebb energiát (leghosszabb hullámhosszt) igénylő átmenet a **HOMO** (*Highest Occupied Molecular Orbital* – legmagasabb energiájú betöltött pálya) és a **LUMO** (*Lowest Unoccupied Molecular Orbital* – legalacsonyabb energiájú üres lazítópálya) között zajlik (jellemzően `π → π*` vagy `n → π*` átmenet).",
      },
      {
        t: "p",
        text: "Az elnyelt foton energiája és hullámhossza között fordított arányosság áll fenn: **`ΔE = E_LUMO − E_HOMO = h · c / λ`**. Minél kisebb a `ΔE` energiarés, annál **nagyobb hullámhosszú (`λ_max`)** fényt nyel el a molekula.",
      },
      {
        t: "p",
        text: "**A konjugáció és a batokróm eltolódás kapcsolata:** Amikor több kettős kötés **konjugált rendszerbe** rendeződik (váltakozó egyes és kettős kötések, átfedő `p`-pályák), a `π`-elektronok egyre nagyobb térrészben delokalizálódnak. A molekulapálya-elmélet szerint `n` darab `p`-pályából `n` darab `π`-molekulapálya keletkezik, amelyek energiája egyre sűrűbben helyezkedik el: **a HOMO szintje emelkedik, a LUMO szintje süllyed**, tehát a **`ΔE` energiarés csökken**. Ennek következménye a **batokróm (vörös) eltolódás**: az elnyelési maximum (`λ_max`) a nagyobb hullámhosszok felé tolódik el.",
      },
      {
        t: "mono",
        lines: [
          "Konjugált poliének batokróm eltolódása:",
          "  etén (1 C=C)          λ_max = 171 nm  (vákuum-UV, színtelen)",
          "  buta-1,3-dién (2 C=C) λ_max = 217 nm  (UV, színtelen)",
          "  hexa-1,3,5-trién (3)  λ_max = 258 nm  (UV, színtelen)",
          "  β-karotin (11 C=C)    λ_max ≈ 450 nm  (kék fény elnyelése → narancssárga szín!)",
        ],
      },
    ],
  },

  "q-044": {
    blocks: [
      {
        t: "p",
        text: "Az UV–Vis spektroszkópiában két szerkezeti egységet különítünk el: a **kromofór** az a telítetlen, `π`-kötéseket tartalmazó funkciós csoport (`C=C`, `C=O`, `–N=N–`, `–NO₂`, aromás gyűrű), amely közvetlenül felelős az elektronátmenetért és a fényelnyelésért. Ezzel szemben az **auxokróm csoport** olyan telített kötésű, **nemkötő elektronpárral rendelkező szubsztituens** (`–OH`, `–OR`, `–NH₂`, `–NHR`, `–NR₂`, `–SH`, halogének), amely önmagában nem nyel el a közeli UV vagy látható tartományban, de egy kromofórhoz közvetlenül kapcsolódva jelentősen módosítja annak elnyelési spektrumát.",
      },
      {
        t: "ul",
        items: [
          "**Hatás az elnyelés helyére (batokróm eltolódás):** Az auxokróm nemkötő (`n`) elektronpárja `+M` (pozitív mezomer) effektussal konjugálódik a kromofór `π`-rendszerével. Ez megnöveli a delokalizáció kiterjedését és **megemeli a HOMO energiáját** → csökken a `HOMO–LUMO` energiarés (`ΔE`) → az abszorpciós maximum (`λ_max`) a **nagyobb hullámhosszok felé tolódik** (batokróm / vörös eltolódás).",
          "**Hatás az elnyelés intenzitására (hiperkróm hatás):** A kiterjedtebb elektronátrendeződés növeli az átmeneti dipólusmomentumot és az átmenet valószínűségét, így nő a moláris extinkciós együttható (`ε`), vagyis az elnyelési csúcs **intenzívebbé (magasabbá)** válik.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Klasszikus példa a benzol–fenol–fenolát sor: a **benzol** (`λ_max = 255 nm`, `ε ≈ 200`) egy `–OH` auxokróm belépésével **fenollá** alakulva `270 nm`-re (`ε ≈ 1450`) tolódik. Lúgos közegben a fenol deprotonálódik **fenolátionná (`Ph–O⁻`)**, ahol az oxigén negatív töltése még erősebb elektronküldő auxokróm → `λ_max = 287 nm`, `ε ≈ 2600`! (Ugyanezért működnek a pH-indikátorok színváltása és a szerves festékek színmélyítése.)",
      },
    ],
  },

  "q-045": {
    blocks: [
      {
        t: "p",
        text: "**Az IR (infravörös) spektroszkópia alapelve:** Az infravörös tartomány (`~4000–400 cm⁻¹`) fotonjainak energiája nem elegendő elektronok gerjesztésére, viszont pontosan megegyezik a kovalens kötések **kvantált rezgési energiaszintjei** közötti különbséggel. Egy rezgési módus akkor **IR-aktív** (csak akkor nyel el IR-sugárzást), ha a rezgés során **megváltozik a molekula dipólusmomentuma** (ezért a szimmetrikus `O₂`, `N₂` vagy a `CO₂` szimmetrikus nyújtása IR-inaktív).",
      },
      {
        t: "ul",
        items: [
          "**Vegyérték- (nyújtási, stretching) rezgések:** a kötéstengely mentén periodikusan változik a kötéstávolság (lehet szimmetrikus vagy aszimmetrikus). Nagyobb energiát igényelnek, főként a **`4000–1500 cm⁻¹`** funkciós csoport tartományban jelennek meg (pl. `O–H` ~3300 cm⁻¹ széles sáv, `C–H` ~2900–3100 cm⁻¹, `C=O` ~1710–1740 cm⁻¹ erős, éles sáv).",
          "**Deformációs (hajlító, bending) rezgések:** a kötésszögek változnak (ollózó, kaszáló, billenő, csavaró rezgések). Kisebb energiájúak, zömmel az **`1500–400 cm⁻¹`** ujjlenyomat-tartományban láthatók.",
        ],
      },
      {
        t: "p",
        text: "**Miért a transzmittanciát ábrázoljuk a hullámszám függvényében?** A **hullámszám** definíciója `ν̃ = 1 / λ` (mértékegysége `cm⁻¹`, az 1 cm-re eső hullámok száma). A Planck-egyenlet szerint **`E = h · c · ν̃`**, tehát a hullámszám **egyenesen arányos a rezgési energiával** (és a Hooke-törvény alapján a kötés `k` erőállandójának négyzetgyökével, így az erősebb `C≡C / C=O` kötések mindig nagyobb hullámszámnál jelennek meg, mint az egyes `C–C / C–O` kötések). Az y-tengelyen a **transzmittanciát** (`T = I / I₀`, százalékban) adjuk meg: ahol a minta nem nyel el, `T ≈ 100%` (felső alapvonal), ahol pedig elnyel, a transzmittancia lecsökken, így az elnyelési sávok jól elkülönülő, lefelé mutató csúcsokként (völgyekként) rajzolódnak ki.",
      },
    ],
  },

  "q-046": {
    blocks: [
      {
        t: "p",
        text: "Amikor egy kiindulási anyag két különböző termékké (`P₁` és `P₂`) is átalakulhat, a termékek arányát a reakciókörülményektől függően kétféle szabályozás határozhatja meg:",
      },
      {
        t: "ul",
        items: [
          "**Kinetikai kontroll:** Alacsony hőmérsékleten és rövid reakcióidőnél a reakció gyakorlatilag **irreverzibilis** (a termékek nem tudnak visszaalakulni a kiindulási állapotba vagy a közös köztitermékbe). Ekkor az a termék (**kinetikus termék**) keletkezik túlsúlyban, amelyhez a **legalacsonyabb aktiválási energia (`Eₐ`)** tartozik — tehát amelyik **gyorsabban** képződik.",
          "**Termodinamikai kontroll:** Magasabb hőmérsékleten (és/vagy hosszabb idő után) a reakció **reverzibilissá** válik: a termékek képesek visszaalakulni, így beáll a termodinamikai egyensúly. Ekkor a **legalacsonyabb szabadentalpiájú (legstabilabb) termék** (**termodinamikai termék**) dominál, függetlenül attól, hogy lassabban keletkezett.",
        ],
      },
      {
        t: "p",
        text: "**A buta-1,3-dién + HCl addíciójának mechanizmusa és két reakcióútja:** Az első, sebességmeghatározó lépésben a `H⁺` a terminális C1 szénatomhoz kapcsolódik, és egy **rezonanciastabilizált allil-karbokation** köztitermék jön létre (`CH₃–CH⁺–CH=CH₂ ↔ CH₃–CH=CH–CH₂⁺`), amelyben a pozitív töltés a C2 és C4 szénatomon oszlik meg. A `Cl⁻` nukleofil két helyen támadhat:",
      },
      {
        t: "table",
        head: ["Reakcióút", "Termék", "Hőmérséklet és arány", "Fizikai ok"],
        rows: [
          ["1,2-addíció (kinetikus)", "3-klórbut-1-én", "−80 °C-on dominál (~80%)", "Alacsonyabb Eₐ: a C2 szekunder allilkation-jellege nagyobb δ+ töltést hordoz, és a Cl⁻ ionpár közelebb van a protonálás helyéhez (proximitási hatás)"],
          ["1,4-addíció (termodinamikai)", "1-klórbut-2-én", "+40 °C-on dominál (~80%)", "Alacsonyabb ΔG°: a belső, kétszeresen szubsztituált `C=C` kettős kötés hiperkonjugáció miatt stabilabb a terminális, egyszeresen szubsztituált `C=C`-nél"],
        ],
      },
    ],
  },
};
