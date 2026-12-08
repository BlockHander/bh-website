// Slide-level detail layer for module: biomolekulak (lessons)
export const BIOMOLEKULAK_LESSONS = {
  "bio-as": {
    blocks: [
      {
        t: "h",
        text: "Az α-aminosavak általános szerkezete és a görög betűs jelölés",
        ref: "Szerves ea · 180. dia",
      },
      {
        t: "p",
        text: "A fehérjék 20 természetes, genetikailag kódolt építőköve kivétel nélkül **α-aminosav**. Közös szerkezeti gerincükben egy központi tetraéderes (`sp³`) szénatomhoz négy csoport kapcsolódik: egy savas **karboxilcsoport** (`–COOH`), egy bázisos **aminocsoport** (`–NH₂`, prolinnál gyűrűbe zárt szekunder amin), egy **hidrogénatom** (`–H`) és egy változatos kémiai tulajdonságú **R oldallánc**. A szerves kémiai IUPAC-számozás a legmagasabb prioritású főcsoport, a karboxilcsoport szénatomját jelöli **1-es** szénatomnak, így az aminocsoportot hordozó szén a **2. szénatom** (2-aminokarbonsavak). A biokémia ezzel szemben a karboxilcsoport után következő első szénatomot nevezi **α-szénnek (Cα)**, a következőt **β-szénnek (Cβ)**, majd γ-, δ-, ε-szénnek — ezért hívjuk őket α-aminosavaknak.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért éppen a görög betűs jelölés maradt fenn a fehérjekémiában? A peptidgerinc mentén ismétlődő `–NH–CαH(R)–C(=O)–` egységekben a `Cα` az egyetlen szénatom, amely minden aminosavban az oldallánc rögzítési pontja. Ha az oldalláncot `Cβ, Cγ, Cδ, Cε` szerint jelöljük, a lánc hosszától függetlenül azonnal látszik, hány kötésre van egy funkciós csoport (pl. a lizin ε-aminocsoportja) a fehérje főláncától.",
      },
      {
        t: "h",
        text: "Kiralitás, L/D-sor, CIP R/S konfiguráció és a két kiralitáscentrumú kivételek",
        ref: "Szerves ea · 180. és 184. dia",
      },
      {
        t: "p",
        text: "Mivel a Cα szénatomhoz négy különböző szubsztituens (`–NH₃⁺`, `–COO⁻`, `–H`, `–R`) kapcsolódik, a **glicin** (`R = –H`) kivételével mind a 19 többi fehérjealkotó α-aminosav **királis**. A 180. dia pálcikamodellje közvetlenül szembeállítja az **L-izomer** és a **D-izomer** tükörképi elrendeződését: a természetben a fehérjék felépítésében kizárólag az **L-aminosavak** vesznek részt (Fischer-projekcióban a `–COOH` felül, az `–R` alul, a `–NH₂` pedig **balra** áll). Két aminosav — a **treonin (Thr)** és az **izoleucin (Ile)** — nemcsak a Cα, hanem a **Cβ szénatomon is királis**, így mindkettőnek `2² = 4` sztereoizomerje (két diasztereomer enantiomerpárja) létezik, de a 180. dia kiemelése szerint a fehérjékben a 4 sztereoizomer közül csak egyetlen meghatározott fordul elő (`(2S,3R)`-treonin és `(2S,3S)`-izoleucin).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori ZH-csapda az L-sor és a CIP (R/S) konfiguráció összekeverése! A 19 királis L-aminosav közül 18 valóban **(S)-konfigurációjú** a Cahn–Ingold–Prelog szabályok szerint, mert a prioritási sorrend: `1. –NH₂ (N, Z=7) > 2. –COOH (C(O,O,O)) > 3. –R (C(C/H...)) > 4. –H`. A **184. dia** külön felhívja a figyelmet az egyetlen kivételre: az **L-ciszteinben (Cys)** az oldallánc `–CH₂–SH` kénatomja (`Z = 16`) nagyobb rendszámú, mint a karboxilcsoport oxigénatomja (`Z = 8`), így a prioritás megfordul (`–CH₂SH > –COOH`), ezért a C2 atom abszolút konfigurációja **R** — miközben térbeli elrendeződése azonos a többi L-aminosavéval!",
      },
      {
        t: "h",
        text: "A 20 fehérjealkotó α-aminosav teljes áttekintése az oldallánc (R) alapján",
        ref: "Szerves ea · 181–184. dia",
      },
      {
        t: "p",
        text: "A 181–184. diák minden egyes fehérjealkotó aminosavat ikerionos (`⁺H₃N–CH(R)–COO⁻`) alakban, 3D pálcikamodellel és szerkezeti képlettel mutatnak be, kiemelve a speciális funkciós csoportokat. Az oldallánc polaritása és sav–bázis jellege határozza meg, hogyan hajtogatódik fel a fehérje vizes közegben: az apoláris láncok a hidrofób belső magba fordulnak, míg a poláris és töltött oldalláncok a vizes felszínen vagy az aktív centrumban helyezkednek el.",
      },
      {
        t: "table",
        caption: "A 20 természetes α-aminosav csoportosítása, jelölése és kulcsfontosságú oldallánc-jellemzői (Szerves ea 181–184. dia)",
        head: ["Csoport (oldallánc)", "Név (3 betű / 1 betű)", "Oldallánc (–R) és speciális jellemző", "Semleges SMILES"],
        rows: [
          ["Apoláris, alifás", "Glicin (Gly / G)", "–H (egyetlen akirális α-aminosav)", "NCC(=O)O"],
          ["Apoláris, alifás", "Alanin (Ala / A)", "–CH₃ (metil)", "CC(N)C(=O)O"],
          ["Apoláris, alifás", "Valin (Val / V)", "–CH(CH₃)₂ (izopropil)", "CC(C)C(N)C(=O)O"],
          ["Apoláris, alifás", "Leucin (Leu / L)", "–CH₂–CH(CH₃)₂ (izobutil)", "CC(C)CC(N)C(=O)O"],
          ["Apoláris, alifás", "Izoleucin (Ile / I)", "–CH(CH₃)–CH₂CH₃ (szek-butil; 2 kiralitáscentrum!)", "CCC(C)C(N)C(=O)O"],
          ["Apoláris, kéntartalmú", "Metionin (Met / M)", "–CH₂–CH₂–S–CH₃ (tioéter csoport)", "CSCCC(N)C(=O)O"],
          ["Apoláris, gyűrűs", "Prolin (Pro / P)", "pirrolidingyűrű (a Cα és az α-N gyűrűbe zárva, szekunder amin)", "O=C(O)C1CCCN1"],
          ["Aromás, apoláris", "Fenilalanin (Phe / F)", "–CH₂–C₆H₅ (aromás fenilgyűrű)", "NC(Cc1ccccc1)C(=O)O"],
          ["Aromás, poláris", "Tirozin (Tyr / Y)", "–CH₂–C₆H₄–OH (fenolos OH-t tartalmazó aromás gyűrű)", "NC(Cc1ccc(O)cc1)C(=O)O"],
          ["Aromás, heterociklus", "Triptofán (Trp / W)", "–CH₂–indol (biciklusos indolgyűrű)", "NC(Cc1c[nH]c2ccccc12)C(=O)O"],
          ["Poláris, semleges", "Szerin (Ser / S)", "–CH₂–OH (primer alkoholos hidroxil)", "NC(CO)C(=O)O"],
          ["Poláris, semleges", "Treonin (Thr / T)", "–CH(OH)–CH₃ (szekunder alkohol; 2 kiralitáscentrum!)", "CC(O)C(N)C(=O)O"],
          ["Poláris, kéntartalmú", "Cisztein (Cys / C)", "–CH₂–SH (tiol/szulfhidril; CIP: R; diszulfidhíd-képző)", "NC(CS)C(=O)O"],
          ["Poláris, amid", "Aszparagin (Asn / N)", "–CH₂–C(=O)NH₂ (az Asp amidja, semleges)", "NC(=O)CC(N)C(=O)O"],
          ["Poláris, amid", "Glutamin (Gln / Q)", "–CH₂–CH₂–C(=O)NH₂ (a Glu amidja, semleges)", "NC(=O)CCC(N)C(=O)O"],
          ["Savas (negatív pH 7-en)", "Aszparaginsav (Asp / D)", "–CH₂–COOH (pH 7-en –CH₂–COO⁻, aszpartát)", "NC(CC(=O)O)C(=O)O"],
          ["Savas (negatív pH 7-en)", "Glutaminsav (Glu / E)", "–CH₂–CH₂–COOH (pH 7-en –CH₂CH₂COO⁻, glutamát)", "NC(CCC(=O)O)C(=O)O"],
          ["Bázisos (pozitív pH 7-en)", "Lizin (Lys / K)", "–(CH₂)₄–NH₂ (ε-aminocsoport, pH 7-en –NH₃⁺)", "NCCCCC(N)C(=O)O"],
          ["Bázisos (pozitív pH 7-en)", "Arginin (Arg / R)", "–(CH₂)₃–NH–C(=NH)–NH₂ (guanidinocsoport, erősen bázisos)", "NC(=N)NCCCC(N)C(=O)O"],
          ["Bázisos (puffer pH 7-en)", "Hisztidin (His / H)", "–CH₂–imidazol (imidazolgyűrű, pKaR ≈ 6,0)", "NC(Cc1cnc[nH]1)C(=O)O"],
        ],
      },
      {
        t: "h",
        text: "A cisztein tiolcsoportja és a diszulfidhíd (cisztein ⇌ cisztin)",
        ref: "Szerves ea · 184. dia",
      },
      {
        t: "p",
        text: "A 184. dia külön reakciósémával mutatja be a **cisztein (Cys)** egyedülálló redoxikémiáját. Két ciszteinmolekula (vagy egy polipeptidlánc két távoli cisztein-oldallánca) `–CH₂–SH` **szulfhidril (tiol)** csoportja enyhe oxidáló hatásra két protont és két elektront veszítve egyetlen kovalens **diszulfidhidat (`–S–S–`)** képez; a két összekapcsolt ciszteinből álló dimer neve **cisztin**. A folyamat reverzibilis: redukálószer hatására a diszulfidhíd visszahasad két szabad tiolcsoporttá.",
      },
      {
        t: "mono",
        lines: [
          "2 R–CH₂–SH   ⇌   R–CH₂–S–S–CH₂–R  +  2 H⁺  +  2 e⁻",
          "  Cisztein           Cisztin (diszulfidhíd)",
          "  (redukált)         (oxidált; pl. inzulin láncai között)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért létfontosságú a diszulfidhíd a fehérjék harmadlagos szerkezetében? A fehérjék téralkatát (tercier és kvaterner szerkezetét) főként gyenge másodrendű kölcsönhatások (H-hidak, hidrofób hatás, ionos sóhidak) tartják fenn, amelyek hőmérséklet- vagy pH-változásra könnyen megbomlanak. A `–S–S–` diszulfidhíd viszont valódi **kovalens kötés**, amely molekuláris kapocsként tartósan rögzíti az egymástól szekvenciában távoli láncszakaszokat vagy külön polipeptidláncokat (pl. inzulin, antitestek, keratin).",
      },
      {
        t: "h",
        text: "Ikerionos (zwitterionos) szerkezet és viselkedés poláris oldószerben",
        ref: "Szerves ea · 180–184. dia",
      },
      {
        t: "p",
        text: "A 181–184. diák szerkezeti képletein feltűnő, hogy egyetlen aminosav sem `H₂N–CH(R)–COOH` semleges alakban szerepel, hanem mindegyik **`⁺H₃N–CH(R)–COO⁻`** alakban! Ennek oka, hogy az aminosav egyazon molekulán belül tartalmaz egy savas (`–COOH`, `pKa1 ≈ 2,0–2,4`) és egy bázisos (`–NH₂`, konjugált savának `pKa2 ≈ 9,0–9,8`) csoportot. Szilárd kristályrácsban és poláris oldószerben (különösen vízben, semleges pH körül) belső sav–bázis reakcióval proton megy át a karboxilcsoportról az aminocsoportra, létrehozva az **ikeriont (zwitteriont)**.",
      },
      {
        t: "ul",
        items: [
          "**Fizikai következmények**: Az ikerionos belső só szerkezet miatt az aminosavak között erős elektrosztatikus (ion–ion) vonzás hat a kristályrácsban → kiugróan magas olvadáspont (gyakran 200–300 °C felett, bomlással olvadnak, nem párolognak el) és nagy dipólusmomentum.",
          "**Oldhatóság**: Vízben és más erősen poláris oldószerekben jól oldódnak (a vízdipólusok hatékonyan szolvatálják a `–NH₃⁺` és `–COO⁻` csoportokat), míg apoláris szerves oldószerekben (pl. hexán, éter) gyakorlatilag oldhatatlanok.",
          "**Amfoter (puffer) jelleg**: Sav hozzáadására a `–COO⁻` vesz fel protont (`→ –COOH`, kationos forma, nettó `+1`), lúg hozzáadására a `–NH₃⁺` ad le protont (`→ –NH₂`, anionos forma, nettó `−1`).",
        ],
      },
      {
        t: "h",
        text: "Az izoelektromos pont (pI) és az oldallánc hatása",
        ref: "Szerves ea · 181–183. dia",
      },
      {
        t: "p",
        text: "Az **izoelektromos pont (pI)** az a pH-érték, amelyen az aminosav molekulák átlagos nettó elektromos töltése pontosan **nulla** (elektromos térben nem vándorolnak sem a katód, sem az anód felé, és vízoldhatóságuk is itt minimális). A `pI` értékét annak a két `pKa` értéknek a számtani közepe adja, amelyek a nettó `0` töltésű (ikerionos) formát két oldalról határolják:",
      },
      {
        t: "table",
        caption: "Aminosav-típusok tipikus pKa értékei, izoelektromos pontja (pI) és uralkodó töltése pH = 7-en",
        head: ["Aminosav-típus", "Példa", "pI képlet", "Jellemző pI", "Nettó töltés pH = 7-en"],
        rows: [
          ["Semleges oldalláncú", "Alanin (pKa1=2,34; pKa2=9,69)", "(pKa1 + pKa2) / 2", "≈ 6,0 (5,5–6,5)", "0 (ikerion)"],
          ["Savas oldalláncú", "Aszparaginsav (pKa1=1,88; pKaR=3,65; pKa2=9,60)", "(pKa1 + pKaR) / 2", "≈ 2,8 (Asp: 2,77; Glu: 3,22)", "−1 (mindkét karboxil –COO⁻)"],
          ["Bázisos oldalláncú", "Lizin (pKa1=2,18; pKa2=8,95; pKaR=10,53)", "(pKa2 + pKaR) / 2", "≈ 9,7 (Lys: 9,74; Arg: 10,76)", "+1 (mindkét amin –NH₃⁺)"],
        ],
      },
      {
        t: "example",
        title: "Mintafeladat 1: Az aszparaginsav (Asp) töltésállapotai pH 1 → 12 tartományban és pI-számítása",
        steps: [
          "Írjuk fel a három ionizálható csoport pKa értékét: α-COOH (`pKa1 = 1,88`), oldallánc β-COOH (`pKaR = 3,65`), α-NH₃⁺ (`pKa2 = 9,60`).",
          "pH < 1,88: minden csoport protonált → `⁺H₃N–CH(CH₂COOH)–COOH`, nettó töltés **+1**.",
          "1,88 < pH < 3,65: az erősebben savas α-COOH leadja protonját → `⁺H₃N–CH(CH₂COOH)–COO⁻`, nettó töltés **0** (ez az ikerion!).",
          "3,65 < pH < 9,60 (így pH = 7-en is): a β-COOH is deprotonálódik → `⁺H₃N–CH(CH₂COO⁻)–COO⁻`, nettó töltés **−1**.",
          "pH > 9,60: az α-NH₃⁺ is leadja protonját → `H₂N–CH(CH₂COO⁻)–COO⁻`, nettó töltés **−2**.",
          "A nettó 0 töltésű formát a `pKa1` és a `pKaR` fogja közre → `pI = (1,88 + 3,65) / 2 = 2,77`.",
        ],
        answer: "pI(Asp) ≈ 2,77; fiziológiás pH 7-en az aszparaginsav −1 töltésű (aszpartát) formában van jelen.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: A lizin (Lys) és az alanin (Ala) elkülönítése elektroforézissel pH = 6,0-on",
        steps: [
          "Az alanin izoelektromos pontja `pI(Ala) ≈ 6,02`. Mivel `pH ≈ pI`, az alanin nettó töltése 0, így elektromos térben gyakorlatilag a startvonalon marad.",
          "A lizin izoelektromos pontja `pI(Lys) = (8,95 + 10,53) / 2 = 9,74`. Mivel a közeg pH-ja (6,0) jóval kisebb, mint `pI(Lys)`, a lizin mindkét aminocsoportja protonált (`⁺H₃N–(CH₂)₄–CH(NH₃⁺)–COO⁻`), nettó töltése **+1**.",
          "A +1 töltésű lizin a negatív elektród (katód) felé vándorol, miközben egy savas aminosav (pl. Glu, `pI = 3,22`, nettó töltés −1 pH 6-on) az anód (+) felé indulna el.",
        ],
        answer: "pH = 6,0-on Ala helyben marad (0), Lys a katód (−) felé, Glu az anód (+) felé vándorol.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Soha ne átlagold mindhárom pKa értéket savas vagy bázisos aminosavnál! Ha Asp esetén `(1,88 + 3,65 + 9,60)/3 = 5,04`-et számolnál, olyan pH-t kapnál, ahol az Asp már szinte 100%-ban −1 töltésű! Mindig csak a **nettó 0 töltésű állapotot közrefogó két pKa** átlagát szabad venni.",
      },
    ],
  },

  "bio-peptid": {
    blocks: [
      {
        t: "h",
        text: "A peptidkötés kialakulása: kondenzáció és irányítottság (N- és C-terminális)",
        ref: "Szerves ea · 180–183. dia",
      },
      {
        t: "p",
        text: "A fehérjék és peptidek úgy épülnek fel, hogy két α-aminosav **kondenzációs reakcióval** (egy molekula víz kilépésével) összekapcsolódik: az egyik aminosav α-karboxilcsoportja (`–COOH`) reagál a másik aminosav α-aminocsoportjával (`–NH₂`). A kialakuló kovalens kötés kémiailag egy **szekunder amidkötés (`–C(=O)–NH–`)**, amelyet fehérjékben **peptidkötésnek** nevezünk. Mivel a két kiindulási aminosav aszimmetrikus, a keletkező dipeptidnek mindig két különböző vége van: a bal oldalon hagyományosan a szabad aminocsoportot hordozó **N-terminális**, a jobb oldalon pedig a szabad karboxilcsoportot hordozó **C-terminális** áll. A szekvenciát mindig **N → C irányban** írjuk és olvassuk (pl. Ala–Gly ≠ Gly–Ala!).",
      },
      {
        t: "mono",
        lines: [
          "⁺H₃N–CH(R₁)–COO⁻  +  ⁺H₃N–CH(R₂)–COO⁻   ⇌   ⁺H₃N–CH(R₁)–C(=O)–NH–CH(R₂)–COO⁻  +  H₂O",
          "   Aminosav 1           Aminosav 2             N-terminális   [peptidkötés]   C-terminális",
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "Vizes oldatban két szabad aminosav közvetlen kondenzációja termodinamikailag kedvezőtlen (a hidrolízis felé áll az egyensúly); a sejtben ezért a riboszómán a karboxilcsoportot előzetesen aktiválják (aminoacil-tRNS észterként, ATP felhasználásával), mielőtt a peptidkötés kialakul.",
      },
      {
        t: "h",
        text: "A Lewis-képletek korlátai és a rezonancia öt szabálya",
        ref: "Molvil_15 · 17–20. dia",
      },
      {
        t: "p",
        text: "A peptidkötés különleges merevségének és kémiai viselkedésének megértéséhez a **Molvil_15 (17–20. dia)** rezonanciaelmélete adja az alapot. Ha egy molekula valódi elektroneloszlását egyetlen Lewis-képlet rosszul írja le (mint az acetátion, a formaldehid vagy az amidok esetén), több **rezonancia-határszerkezettel** közelítjük a valóságot — ezeket kétirányú rezonancianyíl (`↔`) köti össze, és a valódi molekula ezek **rezonanciahibridje** (nem pedig két egymásba alakuló anyag egyensúlya!). A 19–20. dia öt kötelező szabályt rögzít:",
      },
      {
        t: "ol",
        items: [
          "**Érvényes Lewis-képletek**: minden rezonanciaszerkezetnek szabályos Lewis-képletnek kell lennie (második periódusbeli C, N, O atomon legfeljebb 8 elektron).",
          "**Csak elektronok mozognak**: a határszerkezetek kizárólag a π-elektronok és a nemkötő elektronpárok elhelyezkedésében különböznek; az atommagok száma, kapcsolódása és térbeli helyzete (kötésszögei) változatlan.",
          "**Azonos számú párosítatlan elektron**: minden határszerkezetben ugyanannyi párosítatlan elektron van (stabil molekulákban 0).",
          "**A domináns határszerkezet kiválasztása**: az alacsonyabb energiájú szerkezet a domináns — stabilabb az a szerkezet, amelyben teljesül az oktettszabály, minél több a kovalens kötés, minimális a töltésszeparáció, és az esetleges negatív töltés nagy elektronegativitású atomon (O, N, S) ül.",
          "**Rezonancia-stabilizálás**: különösen jelentős stabilizáció lép fel, ha egy töltés két vagy több atomon eloszlik (delokalizálódik), például a karboxilátionban (`–COO⁻`) a két oxigénatom között.",
        ],
      },
      {
        t: "h",
        text: "Amid-rezonancia: a peptidkötés részleges kettős kötés jellege és síkalkata",
        ref: "Molvil_15 · 17–20. dia",
      },
      {
        t: "p",
        text: "Az amidcsoportban (`–C(=O)–NH–`) a nitrogénatom nemkötő elektronpárja közvetlenül szomszédos a karbonilcsoport π-kötésével. Mivel az oxigén erősen elektronegatív, a nitrogén nemkötő elektronpárja átfedésbe lép a karbonil π-rendszerével, így két fő rezonancia-határszerkezet írja le a peptidkötést:",
      },
      {
        t: "mono",
        lines: [
          "      :O:                    :O:⁻",
          "       ||                     |",
          "  –Cα–C–N–Cα–     ↔     –Cα–C=N⁺–Cα–",
          "        |                     |",
          "        H                     H",
          "  (1) semleges, domináns   (2) töltésszeparált (~40% súlyú!)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A (2) határszerkezetben ugyan van töltésszeparáció, mégis rendkívül jelentős (~40%-os) a hozzájárulása, mert a Molvil_15 20. diájának 4. szabálya szerint **minden nehéz atom (C, N, O) teljes oktettel rendelkezik**, és a negatív töltés a leginkább elektronegatív oxigénatomra kerül! Emiatt a C–N peptidkötés nem egyszerű σ-kötés: kötéstávolsága (~133 pm) rövidebb egy egyszeres C–N kötésnél (~147 pm) és közelít a C=N kettős kötéshez (~127 pm), forgási gátja pedig ~80 kJ/mol. Ennek következtében a peptidkötés **6 atomja (`Cα₁, C, O, N, H, Cα₂`) egyetlen merev síkban** fekszik, és sztérikus okokból a két `Cα` atom szinte mindig **transz** elrendeződésű (kivéve prolin előtt, ahol cisz-peptidkötés is előfordul).",
      },
      {
        t: "h",
        text: "Miért gyenge bázisok az amidok az aminokhoz képest?",
        ref: "Molvil_15 · 17–20. dia",
      },
      {
        t: "p",
        text: "A vizsgakérdések egyik kedvenc kapcsolódási pontja az aminok és az amidok bázicitásának összevetése. Egy alifás **aminban** (`R–NH₂`) a nitrogénatom `sp³` hibridizációjú, nemkötő elektronpárja lokalizált, nagy elektronsűrűséget képvisel, ezért könnyedén felvesz egy protont (`R–NH₃⁺`, konjugált sav `pKaH ≈ 10–11`). Egy **amidban** (`R–C(=O)–NH₂`) vagy peptidkötésben viszont a nitrogén `sp²`-szerű, nemkötő elektronpárja delokalizálódik a karbonilcsoport felé. Ez kettős hatással csökkenti a bázicitást: egyrészt a karbonilcsoport elektronvonzó (induktív) hatása csökkenti a N elektronsűrűségét, másrészt a rezonancia lefoglalja a nemkötő elektronpárt — ha a nitrogén protonálódna, megszűnne a rezonancia-stabilizálás! Ezért az amidok `pKaH`-ja `≈ −0,5`, vizes oldatban pH 0–14 között gyakorlatilag semlegesek maradnak (sőt erős savban inkább a karbonil-oxigén protonálódik, mert ott megmarad a rezonancia!).",
      },
      {
        t: "table",
        caption: "Alifás amin vs. amid (peptidkötés) szerkezeti és sav–bázis összehasonlítása",
        head: ["Tulajdonság", "Alifás amin (R–NH₂)", "Amid / Peptidkötés (R–C(=O)–NH–R')"],
        rows: [
          ["Nitrogén hibridizációja", "sp³ (trigonális piramis)", "sp² (síkalkatú, 6 atom egy síkban)"],
          ["Nemkötő elektronpár helyzete", "Lokalizált a nitrogénen", "Delokalizált a C=O π-rendszerrel (rezonancia)"],
          ["C–N kötés karaktere és rotáció", "Tiszta σ-kötés, szabad rotáció", "~40% kettős kötés karakter, gátolt rotáció (~80 kJ/mol)"],
          ["Bázicitás (konjugált sav pKaH)", "Bázisos (pKaH ≈ 10–11; pH 7-en –NH₃⁺)", "Nagyon gyenge bázis (pKaH ≈ −0,5; pH 7-en semleges)"],
        ],
      },
      {
        t: "h",
        text: "A fehérjék szerkezeti szintjei és a másodlagos szerkezetek (α-hélix, β-redő)",
        ref: "Szerves ea · 180–184. dia",
      },
      {
        t: "p",
        text: "Mivel maga a peptidkötés síkalkatú és merev, a polipeptidlánc térbeli hajtogatódását kizárólag a Cα szénatom melletti két egyszeres kötés (`N–Cα` [φ szög] és `Cα–C` [ψ szög]) körüli elfordulás határozza meg. A fehérjék felépítését négy egymásra épülő szerveződési szinten írjuk le:",
      },
      {
        t: "ul",
        items: [
          "**Elsődleges (primer) szerkezet**: az aminosavak pontos, genetikailag meghatározott sorrendje (szekvenciája) N-terminálistól C-terminálisig, amelyet kovalens **peptidkötések** tartanak össze.",
          "**Másodlagos (szekunder) szerkezet**: a peptidgerinc szabályosan ismétlődő lokális térszerkezetei — elsősorban az **α-hélix** és a **β-redő (β-lemez)** —, amelyeket kizárólag a gerinc `C=O` (H-híd akceptor) és `N–H` (H-híd donor) csoportjai között kialakuló **másodrendű hidrogén-híd kötések** stabilizálnak.",
          "**Harmadlagos (tercier) szerkezet**: egyetlen polipeptidlánc teljes háromdimenziós feltekeredése, amelyet az **oldalláncok (R)** közötti kölcsönhatások rögzítenek: hidrofób hatás, H-hidak, ionos sóhidak (pl. Asp⁻···⁺Lys), van der Waals erők és a kovalens **cisztein diszulfidhidak (`–S–S–`)**.",
          "**Negyedleges (kvaterner) szerkezet**: több különálló polipeptidlánc (alegység) térbeli összekapcsolódása működőképes fehérjekomplexszé (pl. hemoglobin 4 alegysége).",
        ],
      },
      {
        t: "h",
        text: "Az α-hélix és a β-redő szerkezeti részletei",
        ref: "Szerves ea · 180–183. dia",
      },
      {
        t: "p",
        text: "Az **α-hélix** egy jobbra csavarodó, rugószerű spirál (fordulatonként 3,6 aminosav), amelyben minden `i`-edik aminosav karbonil-oxigénje (`C=O`) egy tengelyirányú, **láncon belüli (intralánc) H-hidat** képez az `(i+4)`-edik aminosav amid-hidrogénjével (`N–H`). Az oldalláncok (`–R`) kifelé néznek a spirál palástjáról, így nem ütköznek sztérikusan. A **prolin** gyűrűs szerkezete miatt nincs szabad `N–H` hidrogénje és merev a `N–Cα` kötése, ezért klasszikus „hélixtörő” aminosav. A **β-redő (β-lemez)** ezzel szemben csaknem teljesen kinyújtott, harmonikaszerűen cikkcakkos polipeptid-szakaszokból (β-szálakból) áll, amelyek egymás mellé rendeződve (párhuzamosan vagy antiparallel módon) **szálak közötti (interlánc) H-hidakkal** kapcsolódnak össze; az oldalláncok felváltva a lemez síkja fölé és alá mutatnak.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Tipikus vizsgahiba a kötések szintjének összekeverése: a **peptidkötés** kovalens (elsődleges szerkezet), az **α-hélixet és β-redőt** a gerinc `C=O···H–N` **hidrogén-híd kötései** tartják össze (másodlagos szerkezet), a **diszulfidhíd** pedig oldalláncok közti kovalens kötés (harmadlagos/negyedleges szerkezet)! Soha ne írd azt, hogy az α-hélixet diszulfidhidak vagy oldallánc-kölcsönhatások tartják össze!",
      },
      {
        t: "example",
        title: "Mintafeladat 1: Dipeptid felírása és töltésének meghatározása (Ala–Asp, pH = 7)",
        steps: [
          "Az **Ala–Asp** dipeptidben az alanin az N-terminális (szabad `α-NH₃⁺`), az aszparaginsav a C-terminális (szabad `α-COO⁻` és oldallánc `β-COO⁻`).",
          "Az alanin `–COOH` és az aszparaginsav `–NH₂` csoportja között egy vízmolekula kilépésével kialakul a semleges, síkalkatú `–C(=O)–NH–` peptidkötés.",
          "Szerkezete pH = 7-en: `⁺H₃N–CH(CH₃)–C(=O)–NH–CH(CH₂COO⁻)–COO⁻`.",
          "Össztöltés számítása pH = 7-en: `+1` (N-terminális `–NH₃⁺`) + `0` (peptidkötés, nem protonálódik!) + `−1` (Asp oldallánc `–COO⁻`) + `−1` (C-terminális `–COO⁻`) = **−1**.",
        ],
        answer: "Ala–Asp szerkezete pH 7-en `⁺H₃N–CH(CH₃)–CONH–CH(CH₂COO⁻)–COO⁻`, nettó töltése −1.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: Rezonanciaszerkezetek felírása acetátionra és acetamidra (Molvil_15 · 18–20. dia)",
        steps: [
          "Acetátion (`CH₃COO⁻`, 18. dia): a két oxigénatom egyenértékű, a negatív töltés egyenlően oszlik el köztük: `CH₃–C(=O)–O⁻  ↔  CH₃–C(O⁻)=O`. Mindkét C–O kötés hossza azonos (1,5-es kötésrend).",
          "Acetamid (`CH₃CONH₂`): `CH₃–C(=O)–NH₂  ↔  CH₃–C(O⁻)=N⁺H₂`. Itt a két határszerkezet nem azonos energiájú: az első (töltésszeparáció nélküli) a domináns, de a második is jelentős, mert minden atom oktettje teljesül.",
          "Következtetés: az acetamid nitrogénjén lévő nemkötő pár delokalizált, ezért a molekula síkalkatú, a C–N kötés gátolt rotációjú, és a nitrogén nem bázisos.",
        ],
        answer: "Mindkét rendszerben a π-delokalizáció stabilizál; amidokban ez okozza a peptidkötés planáris merevségét és gyenge bázicitását.",
      },
    ],
  },

  "bio-nukleinsav": {
    blocks: [
      {
        t: "h",
        text: "Nukleinsavak bázisai: purinok és pirimidinek",
        ref: "Szerves ea · 185. dia",
      },
      {
        t: "p",
        text: "A nukleinsavak (DNS és RNS) genetikai információt hordozó részei a nitrogéntartalmú heterociklusos aromás bázisok. A **185. dia** (Nitrogen-containing bases) két alapvető szerkezeti családba sorolja őket gyűrűrendszerük alapján:",
      },
      {
        t: "ul",
        items: [
          "**Pirimidinbázisok** (egygyűrűs, 6-tagú, két nitrogénatomot tartalmazó aromás heterociklus): **Citozin (C)**, **Uracil (U)** és **Timin (T)**. A timin kémiailag **5-metiluracil** (a C5 szénatomon hordoz egy extra `–CH₃` csoportot az uracilhoz képest).",
          "**Purinbázisok** (kétgyűrűs, kondenzált 6-tagú pirimidin + 5-tagú imidazol gyűrűből álló, 4 gyűrűs nitrogénatomot tartalmazó biciklus): **Adenin (A)** és **Guanin (G)**.",
          "**Előfordulás DNS-ben és RNS-ben**: az **A, G és C** mindkét nukleinsavban közös; a **DNS**-ben a negyedik bázis a **timin (T)**, míg az **RNS**-ben a timint az **uracil (U)** helyettesíti.",
        ],
      },
      {
        t: "table",
        caption: "A nukleinsav-bázisok összehasonlítása (Szerves ea · 185. dia)",
        head: ["Bázis", "Csoport (gyűrű)", "Előfordulás", "Komplementer pár", "H-hidak száma"],
        rows: [
          ["Adenin (A)", "Purin (kettős, 6+5 gyűrű)", "DNS és RNS", "Timin (DNS) / Uracil (RNS)", "2 H-híd"],
          ["Guanin (G)", "Purin (kettős, 6+5 gyűrű)", "DNS és RNS", "Citozin (C)", "3 H-híd"],
          ["Citozin (C)", "Pirimidin (egyszerű, 6-tagú)", "DNS és RNS", "Guanin (G)", "3 H-híd"],
          ["Timin (T)", "Pirimidin (5-metiluracil)", "Csak DNS", "Adenin (A)", "2 H-híd"],
          ["Uracil (U)", "Pirimidin (metil nélküli T)", "Csak RNS", "Adenin (A)", "2 H-híd"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért használ a DNS uracil helyett timint, miközben a metilcsoport szintézise energiát igényel? A citozin spontán hidrolitikus dezaminációval lassan uracillá alakul. Ha az uracil normális DNS-bázis lenne, a sejt javítóenzimei nem tudnák eldönteni, hogy egy adott helyen lévő U eredeti bázis-e vagy sérült citozin. Mivel a DNS-ben csak T lehet, minden megjelenő U azonnal felismerhető mutációként és kijavítható!",
      },
      {
        t: "h",
        text: "D-ribóz és 2-dezoxi-D-ribóz: az RNS és a DNS cukorváza",
        ref: "Szerves ea · 186. dia",
      },
      {
        t: "p",
        text: "A **186. dia** egymás mellett ábrázolja nyílt láncú Fischer-projekcióban és zárt 5-tagú Haworth-gyűrűként a **D-ribózt** és a **2-dezoxi-D-ribózt**. Mindkettő 5 szénatomos **aldopentóz**, amely a nukleinsavakban 5-tagú **β-D-furanóz** gyűrű formájában van jelen (a gyűrű a C1 aldehid-szén és a C4 hidroxilcsoport között félacetál-képződéssel záródik; a β-anomerben a C1-en lévő csoport és a C5 `–CH₂OH` egyaránt felfelé, azonos oldalra néz). A döntő szerkezeti különbség egyetlen oxigénatom:",
      },
      {
        t: "ul",
        items: [
          "**D-ribóz (`C₅H₁₀O₅`)** — az **RNS** cukorkomponense: a **C2' szénatomon hidroxilcsoport (`–OH`)** található (a C3'-n szintén `–OH`).",
          "**2-dezoxi-D-ribóz (`C₅H₁₀O₄`)** — a **DNS** cukorkomponense: a **C2' szénatomról hiányzik az oxigén**, ott csak hidrogénatom (`–H`) ül (nyílt láncban `–CH₂–` csoport a C2 helyén).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért kémiailag sokkal stabilabb a DNS az RNS-nél? Az RNS C2'-OH csoportja közvetlenül szomszédos a C3'-hez kapcsolódó foszfodiészter-kötéssel. Lúgos vagy enyhén bázisos közegben a 2'-OH deprotonálódva (`2'-O⁻`) belső nukleofilként megtámadja a foszforatomot, és elhasítja az RNS-láncot! A DNS 2-dezoxiribózában nincs 2'-OH csoport, így ez az önhasító út zárva van — ezért alkalmas a DNS az örökítőanyag hosszú távú, stabil tárolására.",
      },
      {
        t: "h",
        text: "Nukleozid, nukleotid, 3'→5' foszfodiészter-kötés és a nukleinsavak savas jellege",
        ref: "Szerves ea · 185–186. dia",
      },
      {
        t: "p",
        text: "A nukleinsav-építőkövek elnevezésében szigorú hierarchia van. A cukor szénatomjait vesszővel (`1', 2', 3', 4', 5'`) jelöljük, hogy megkülönböztessük őket a bázis gyűrűatomjainak számozásától (`1, 2, 3...`):",
      },
      {
        t: "ol",
        items: [
          "**Nukleozid = bázis + pentóz**: a nitrogéntartalmú bázis (purinnál N9, pirimidinnél N1) **β-N-glikozidos kötéssel** kapcsolódik a ribóz vagy 2-dezoxiribóz **C1'** szénatomjához (pl. adenozin, guanozin, citidin, uridin, dezoxitimidin).",
          "**Nukleotid = nukleozid + foszfátcsoport(ok)**: a nukleozid **C5'-OH** (ritkábban C3'-OH) csoportjához foszforsav-észter kötéssel egy, kettő vagy három foszfátcsoport csatlakozik (pl. AMP, ADP, ATP; dAMP, dGMP, dCMP, dTMP). A nukleotid a nukleinsavak valódi monomeregysége.",
          "**Polinukleotid lánc (3'→5' foszfodiészter-kötés)**: a szomszédos nukleotidokat az egyik cukor **C3'-OH** és a következő cukor **C5'-foszfát** csoportja között kialakuló **foszfodiészter-kötés** fűzi össze. A lánc emiatt irányított: egyik végén szabad **5'-foszfát**, a másik végén szabad **3'-OH** áll.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért **savasak** a nukleinsavak (dezoxiribonukleinSAV, ribonukleinSAV), ha a genetikai kódot bázisok adják? A lánc külső gerincét alkotó minden egyes foszfodiészter-híd (`–O–P(=O)(OH)–O–`) egy foszforsav-maradék, amelynek fennmaradó szabad `–OH` csoportja erős savként (`pKa ≈ 1–2`) viselkedik. Fiziológiás pH 7-en ez a proton **teljesen ledisszociál**, így minden nukleotidegységre jut egy negatív töltés (`–O–P(=O)(O⁻)–O–`), ami az egész DNS/RNS molekulát savas jellegű polianionná teszi — míg a bázisok gyengén bázisosak és a hélix belsejében H-hidakkal le vannak kötve.",
      },
      {
        t: "h",
        text: "Komplementer bázispárosodás és a DNS kettős hélix alapelve",
        ref: "Szerves ea · 185. dia",
      },
      {
        t: "p",
        text: "A DNS két polinukleotid-szála egymással ellentétes irányban (**antiparallel**: az egyik `5'→3'`, a másik `3'→5'`) futva jobbmenetes kettős hélixet képez. A cukor–foszfát gerinc kívül, a hidrofób bázisok pedig síkjukkal egymásra rétegződve (π–π stacking) belül helyezkednek el. A hélix egyenletes (~2 nm) átmérőjéhez mindig egy nagyobb **purin** párosodik egy kisebb **pirimidinnel**, méghozzá a H-híd donor (`N–H`) és akceptor (`C=O`, `=N–`) csoportok pontos geometriai illeszkedése szerint: **A=T (2 H-híd)** és **G≡C (3 H-híd)**. Emiatt a G–C tartalomban gazdagabb DNS-szakaszok hőstabilitása (olvadáspontja, `Tm`) magasabb.",
      },
      {
        t: "h",
        text: "Szénhidrátok osztályozása: aldózok, ketózok és D-glükóz / D-fruktóz",
        ref: "Szerves ea · 187. dia",
      },
      {
        t: "p",
        text: "A szénhidrátok (szacharidok) polihidroxi-aldehidek vagy polihidroxi-ketonok. Osztályozásuk három szempont szerint történik: (1) a karbonilcsoport jellege szerint **aldózok** (láncvégi `–CHO`, pl. D-ribóz, D-glükóz) és **ketózok** (láncbeli `C=O`, pl. D-fruktóz); (2) a szénatomok száma szerint trióz (3 C), tetróz (4 C), **pentóz** (5 C), **hexóz** (6 C); (3) a gyűrűs (félacetál / félketál) forma tagszáma szerint 5-tagú **furanóz** (4 C + 1 O) és 6-tagú **piranóz** (5 C + 1 O).",
      },
      {
        t: "ul",
        items: [
          "**D-glükóz (187. dia)**: aldohexóz (`C₆H₁₂O₆`). A dia három vetületben mutatja be: nyílt láncú **Fischer-projekció** (kiralitáscentrumok a dián feltüntetve: `C2(R), C3(S), C4(R), C5(R)`), **perspektivikus szék-konformáció** (α-D-glükopiranóz, ahol a C1-OH axiálisan lefelé áll, míg a C2, C3, C4 OH-k és a C5–CH₂OH ekvatoriálisak!), valamint **Haworth-vetület** (6-tagú piranózgyűrű).",
          "**D-fruktóz (187. dia)**: ketohexóz (`C₆H₁₂O₆`, a C2-n ketocsoport!). Savas vagy bázisos katalízissel (`H⁺` vagy `⁻OH`) belső félketál-képződéssel gyűrűvé záródik (a dián a nyílt láncú forma és az 5-tagú gyűrűs β-D-fruktofuranóz egyensúlya látható).",
        ],
      },
      {
        t: "h",
        text: "Szacharóz (1→2 glikozidos kötés) és a fruktóz izomer formái",
        ref: "Szerves ea · 188–189. dia",
      },
      {
        t: "ul",
        items: [
          "**Szacharóz (188. dia)**: diszacharid, amelyben egy **α-D-glükopiranóz** (C1 anomer szén) és egy **β-D-fruktofuranóz** (C2 anomer szén) **α,β-1,2-glikozidos kötéssel** (`C1–O–C2`) kapcsolódik össze. Mivel mindkét monoszacharid anomer szénatomja le van kötve a glikozidos kötésben, a szacharóz nem tud felnyílni szabad aldehiddé/ketonná (nem redukáló diszacharid).",
          "**A fruktóz izomer formái (189. dia, kiegészítő anyag)**: a nyílt láncú D-fruktóz vizes oldatban négy gyűrűs izomerrel áll dinamikus egyensúlyban: **α-D-fruktofuranóz**, **β-D-fruktofuranóz** (5-tagú gyűrű, magasabb hőmérsékleten, `≥ 80 °C` felé tolódva), valamint **α-D-fruktopiranóz** és **β-D-fruktopiranóz** (6-tagú gyűrű).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Két állandó ZH-tévesztés: (1) **Purin vs. pirimidin**: a hosszabb szó (pirimidin) jelöli a KISEBB, egygyűrűs bázist (C, T, U), a rövidebb szó (purin) a NAGYOBB, kétgyűrűst (A, G)! (2) **Nukleozid vs. nukleotid**: a nukleo**t**id tartalmazza a foszfá**t**ot (a két `t` betű segít megjegyezni!).",
      },
      {
        t: "example",
        title: "Mintafeladat 1: Komplementer DNS-szál meghatározása és H-hidak összeszámlálása",
        steps: [
          "Adott DNS-templátszál: `5'-ACTTGACCG-3'` (9 nukleotid).",
          "Írjuk fel alá a komplementer bázisokat (`A↔T`, `G↔C`), figyelve az antiparallel irányra (`3'→5'`): `3'-TGAACTGGC-5'`.",
          "Szabványos `5'→3'` irányban (jobbról balra olvasva): `5'-CGGTCAAGT-3'`.",
          "Számoljuk meg a két szál közötti H-hidakat: 4 db A–T pár (`4 × 2 = 8` H-híd) + 5 db G–C pár (`5 × 3 = 15` H-híd) = **23 H-híd**.",
        ],
        answer: "Komplementer szál: `3'-TGAACTGGC-5'` (= `5'-CGGTCAAGT-3'`); összesen 23 H-híd stabilizálja a szakaszt.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: DNS vs. RNS teljes szerkezeti összehasonlítása (4 kulcspont)",
        steps: [
          "1. Cukorkomponens: DNS-ben **2-dezoxi-β-D-ribofuranóz** (C2'-H), RNS-ben **β-D-ribofuranóz** (C2'-OH).",
          "2. Pirimidinbázis: DNS-ben **timin (T)** (+ C), RNS-ben **uracil (U)** (+ C); a purinok (A, G) közösek.",
          "3. Térszerkezet: DNS jellemzően **kettős, antiparallel hélix** (A=T, G≡C), RNS jellemzően **egyszálú** (helyi hajtűkanyarokban A=U, G≡C párosodással).",
          "4. Kémiai stabilitás: a DNS lúgos közegben sokkal stabilabb a 2'-OH hiánya miatt; mindkettő savas polianion a 3'→5' foszfodiészter-gerinc miatt.",
        ],
        answer: "A két molekula a C2'-OH jelenlétében, a T/U cserében, a szálak számában és kémiai stabilitásában tér el.",
      },
    ],
  },
};
