// Slide-level detail layer for module: biomolekulak (questions q-081..q-097 & tasks zh-13, zh-14)
export const BIOMOLEKULAK_QUESTIONS = {
  "q-081": {
    blocks: [
      {
        t: "p",
        text: "A természetes fehérjealkotó **α-aminosavak** általános képlete `H₂N–CH(R)–COOH` (vizes oldatban ikerionosan `⁺H₃N–CH(R)–COO⁻`). Szerkezeti sajátosságuk, hogy egyetlen központi `sp³` hibridizációjú szénatomhoz egyidejűleg kapcsolódik a savas **karboxilcsoport** (`–COOH`), a bázisos **aminocsoport** (`–NH₂`; a prolinnál gyűrűs szekunder amin), egy **hidrogénatom** és a 20 aminosavat megkülönböztető **R oldallánc**. A szerves kémiai IUPAC-nevezéktanban a legmagasabb rangú funkciós csoport szénatomja, vagyis a karboxilcsoport szénatomja kapja az **1-es sorszámot**, ezért az aminocsoportot hordozó szén a **2. szénatom** (pl. alanin = 2-aminopropánsav).",
      },
      {
        t: "callout",
        kind: "why",
        text: "A biokémiában a karboxilcsoportot funkcionális végcsoportként kezelik, és a hozzá közvetlenül kapcsolódó szénatomtól kezdik a görög ábécé szerinti jelölést: ez az **α-szén (Cα)**, az oldallánc további szénatomjai pedig sorban a **β, γ, δ, ε** jelölést kapják (Szerves ea · 180. dia). Ezért minden fehérjealkotó építőkő α-aminosav, és azonnal megkülönböztethető a biológiailag szintén létező β-aminosavaktól (pl. β-alanin) vagy γ-aminosavaktól (pl. GABA, γ-aminovajsav), amelyek nem épülnek be a riboszomális fehérjeláncba.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori hiba azt írni, hogy az α-szén az '1-es szénatom'! A karboxilcsoport szénje a C1, tehát az α-szén mindig a **2. szénatom**, a β-szén (amely a treoninban és az izoleucinban második kiralitáscentrum!) pedig a **3. szénatom**.",
      },
    ],
  },
  "q-082": {
    blocks: [
      {
        t: "p",
        text: "A 20 fehérjealkotó α-aminosav a közös gerinc mellett az **R oldallánc** kémiai jellege (polaritása, aromás jellege és pH 7-en mutatott sav–bázis töltése) alapján négy fő csoportba sorolható (Szerves ea · 181–184. dia):",
      },
      {
        t: "table",
        head: ["Csoport", "Oldallánc jellemzője (pH ≈ 7)", "Előadási példák (Szerves ea 181–184. dia)"],
        rows: [
          ["Semleges, apoláris", "Hidrofób szénhidrogén, tioéter vagy gyűrűs amin; nincs töltés", "Glicin (Gly), Alanin (Ala), Valin (Val), Leucin (Leu), Izoleucin (Ile), Metionin (Met), Prolin (Pro), Fenilalanin (Phe), Triptofán (Trp)"],
          ["Semleges, poláris", "H-híd-képző –OH, –SH vagy amidcsoport; pH 7-en semleges", "Szerin (Ser), Treonin (Thr), Cisztein (Cys), Tirozin (Tyr), Aszparagin (Asn), Glutamin (Gln)"],
          ["Savas (anionos)", "Extra karboxilcsoport az oldalláncban (pH 7-en –COO⁻)", "Aszparaginsav (Asp, –CH₂COOH), Glutaminsav (Glu, –CH₂CH₂COOH)"],
          ["Bázisos (kationos)", "Protonálható N-tartalmú csoport (amin, guanidino, imidazol)", "Lizin (Lys, ε-NH₂), Arginin (Arg, guanidino), Hisztidin (His, imidazolgyűrű)"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Ne sorold az **aszparagint (Asn)** és a **glutamint (Gln)** a savas vagy a bázisos aminosavak közé! Oldalláncuk **amidcsoport** (`–CONH₂`), amely a rezonancia miatt nem bázisos, és protont sem ad le pH 7-en — tehát poláris, de **semleges** aminosavak!",
      },
    ],
  },
  "q-083": {
    blocks: [
      {
        t: "p",
        text: "A kérdés két független szerkezeti okot kér: (1) **Miért neutrálisak a semleges oldalláncú aminosavak?** Bár minden α-aminosav hordoz egy savas `–COOH` és egy bázisos `–NH₂` csoportot, ezek azonos számban (1:1 arányban) vannak jelen. Vizes oldatban, semleges pH körül belső protonátadás zajlik le: a karboxilcsoport protont ad át az aminocsoportnak, így **`⁺H₃N–CH(R)–COO⁻` ikerion** alakul ki. A `+1` és `−1` töltés pontosan kiegyenlíti egymást, tehát a molekula össztöltése **0** (neutrális), ha az R oldallánc nem hordoz további savas vagy bázisos csoportot (pl. alanin, valin, leucin).",
      },
      {
        t: "p",
        text: "(2) **Miért királis a 19 többi aminosav, és miért kivétel a glicin?** Egy tetraéderes (`sp³`) szénatom akkor kiralitáscentrum (aszimmetriacentrum), ha mind a **négy** hozzá kapcsolódó atom vagy atomcsoport különbözik egymástól. Az α-aminosavaknál a Cα-hoz `–NH₃⁺`, `–COO⁻`, `–H` és `–R` kapcsolódik. Amíg `R ≠ –H`, a négy ligandum különböző, ezért a molekula és tükörképe (L- és D-enantiomer, Szerves ea · 180. dia) nem hozható fedésbe. A **glicin** esetén viszont `R = –H`, így a Cα-n két azonos hidrogénatom van → a molekula szimmetriasíkkal rendelkezik, tükörképe azonos önmagával, tehát **akirális**.",
      },
      {
        t: "callout",
        kind: "tip",
        text: "Érdemes hozzátenni szóbelin, hogy két aminosav (a **treonin** és az **izoleucin**) nem egy, hanem **két** kiralitáscentrummal (Cα és Cβ) rendelkezik, és a fehérjékben mindkettőnek a 4 lehetséges sztereoizomerje közül csak egyetlen fordul elő.",
      },
    ],
  },
  "q-084": {
    blocks: [
      {
        t: "p",
        text: "A **cisztein (Cys)** oldallánca (`–CH₂–SH`) egy reaktív **tiol- (szulfhidril-) csoportot** tartalmaz (Szerves ea · 184. dia). Két, a polipeptidlánc feltekeredése folytán térben egymás közelébe kerülő cisztein-oldallánc tiolcsoportja enyhe oxidáló körülmények között két protont és két elektront veszítve egyetlen erős, kovalens **diszulfidhidat (`–S–S–`)** képez (a dimer neve **cisztin**). A reakció megfordítható: redukálószerek hatására a `–S–S–` kötés visszahasítható két `–SH` csoporttá.",
      },
      {
        t: "mono",
        lines: [
          "2 R–CH₂–SH   ⇌   R–CH₂–S–S–CH₂–R  +  2 H⁺  +  2 e⁻",
          " (Cisztein)          (Cisztin, kovalens S–S híd)",
          "Oxidációval (pl. O₂):  2 R–SH + 1/2 O₂  →  R–S–S–R + H₂O",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Míg a fehérjék **harmadlagos (tercier) szerkezetét** túlnyomórészt gyenge másodrendű kölcsönhatások (hidrofób hatás, H-hidak, ionos sóhidak) alakítják ki, a diszulfidhíd valódi **kovalens keresztkötés** (kötési energiája ~210–250 kJ/mol). Molekuláris kapocsként tartósan rögzíti a feltekeredett lánc térbeli alakját, és különösen fontos az extracelluláris, oxidálóbb környezetben működő fehérjéknél (pl. inzulin két lánca között, antitestek, haj keratinja). A 184. dia érdekessége: a kén nagy rendszáma (`Z = 16`) miatt az L-cisztein az egyetlen természetes fehérjealkotó L-aminosav, amely CIP szerint **(R)-konfigurációjú**.",
      },
    ],
  },
  "q-085": {
    blocks: [
      {
        t: "p",
        text: "Az **ikerionos (zwitterionos) forma** (`⁺H₃N–CH(R)–COO⁻`) az α-aminosavak belső só alakja, amelyben a savas karboxilcsoport leadott egy protont (`–COO⁻`, negatív töltés), a bázisos aminocsoport pedig felvette azt (`–NH₃⁺`, pozitív töltés). Mivel a pozitív és a negatív töltés ugyanazon a molekulán belül helyezkedik el, az ikerion **nettó töltése nulla**, ugyanakkor rendkívül nagy a dipólusmomentuma. Poláris oldószerben (vízben) a vízmolekulák erősen szolvatálják mindkét ionos pólust, ami termodinamikailag sok nagyságrenddel stabilabbá teszi az ikeriont a töltés nélküli `H₂N–CH(R)–COOH` formánál.",
      },
      {
        t: "ul",
        items: [
          "**pH < pKa1 (kb. pH < 2)**: erősen savas közegben a `–COO⁻` is protonálódik → kationos forma (`⁺H₃N–CH(R)–COOH`, nettó töltés **+1**).",
          "**pKa1 < pH < pKa2 (kb. pH 2,3–9,7; döntően pH 4–8, maximuma a pI ≈ 5,5–6,5 körül)**: semleges oldalláncú aminosavaknál ebben a széles pH-tartományban szinte 100%-ban az **ikerionos forma** uralkodik (nettó töltés **0**).",
          "**pH > pKa2 (kb. pH > 9,7)**: erősen lúgos közegben az `–NH₃⁺` is leadja protonját → anionos forma (`H₂N–CH(R)–COO⁻`, nettó töltés **−1**).",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A 181–184. diák minden aminosavat ikerionként rajzolnak. Gyakori vizsgahiba, hogy a hallgató azt írja: 'vízben csak pontosan pH = 7-en ikerion az aminosav'. Valójában a semleges aminosavaknál kb. **pH 4 és pH 8 között** végig >98%-ban az ikerion a fő forma!",
      },
    ],
  },
  "q-086": {
    blocks: [
      {
        t: "p",
        text: "Az **izoelektromos pont (pI)** az a jellemző pH-érték, amelyen az aminosav átlagos nettó töltése pontosan **nulla** (elektromos térben nem vándorol). Mivel a `pI` mindig a nettó 0 töltésű formát két oldalról határoló két `pKa` érték számtani közepe, az oldallánc sav–bázis jellege drasztikusan eltolja a `pI`-t a semleges tartománytól:",
      },
      {
        t: "table",
        head: ["Aminosav típusa", "Példa és pKa értékek", "pI kiszámítása", "Nettó töltés pH 7-en"],
        rows: [
          ["Semleges", "Alanin: pKa1 = 2,34; pKa2 = 9,69", "pI = (2,34 + 9,69)/2 = 6,02", "0 (ikerion)"],
          ["Savas", "Aszparaginsav (Asp): pKa1 = 1,88; pKaR = 3,65; pKa2 = 9,60", "pI = (1,88 + 3,65)/2 = 2,77", "−1 (aszpartát)"],
          ["Bázisos", "Lizin (Lys): pKa1 = 2,18; pKa2 = 8,95; pKaR = 10,53", "pI = (8,95 + 10,53)/2 = 9,74", "+1 (kationos)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Mi a fizikai oka a két szélsőségnek? Az **aszparaginsavnak** két savas karboxilcsoportja van: pH 7-en mindkettő deprotonált (`−2`), míg az egyetlen aminocsoport `+1`, így az össztöltés `−1`. Ahhoz, hogy a második karboxilcsoport visszaprotonálódjon és az össztöltés `0` legyen, erősen **savas** közegbe (`pI ≈ 2,8`) kell menni. A **lizinnek** két bázisos aminocsoportja van: pH 7-en mindkettő protonált (`+2`), a karboxil `−1`, így az össztöltés `+1`. Ahhoz, hogy az egyik aminocsoport deprotonálódjon és az össztöltés `0` legyen, erősen **lúgos** közeg (`pI ≈ 9,7`) szükséges.",
      },
    ],
  },
  "q-087": {
    blocks: [
      {
        t: "p",
        text: "A **peptidkötés** két α-aminosav között kialakuló kovalens **szekunder amidkötés (`–C(=O)–NH–`)**. Kémiailag **kondenzációs reakcióval** (vízkilépéssel) jön létre: az egyik aminosav α-karboxilcsoportjának `–OH` csoportja és a másik aminosav α-aminocsoportjának egyik `–H` atomja `H₂O` molekula formájában kilép, miközben az 1. aminosav karbonil-szénje és a 2. aminosav nitrogénatomja között új C–N kötés létesül. Az amid-rezonancia miatt (`–C(=O)–NH– ↔ –C(O⁻)=N⁺H–`) a peptidkötés ~40% kettős kötés karakterű, síkalkatú és gátolt rotációjú.",
      },
      {
        t: "mono",
        lines: [
          "Dipeptid általános szerkezete (pH ≈ 7, N → C irányban):",
          "",
          "           R₁     O          R₂",
          "           |      ||         |",
          "    ⁺H₃N — CH — C — NH — CH — COO⁻",
          "    ^^^^^      ^^^^^^^        ^^^^",
          " N-terminális  peptidkötés   C-terminális",
          "  (szabad      (merev sík,    (szabad",
          "  aminvég)     transz)        karboxilvég)",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Ne téveszd össze a kondenzáció irányát: két különböző aminosavból (pl. Ala és Gly) **két különböző dipeptid** képezhető (`Ala–Gly` és `Gly–Ala`), mert nem mindegy, melyikük adja a karboxil- és melyikük az aminocsoportját! A szekvenciát mindig az **N-terminálistól a C-terminális felé** adjuk meg.",
      },
    ],
  },
  "q-088": {
    blocks: [
      {
        t: "p",
        text: "A polipeptidlánc gerincében a peptidkötések az amid-rezonancia miatt merevek és síkalkatúak, ezért a lánc csak a közbeékelődő `Cα` szénatomok melletti két egyszeres σ-kötés (`N–Cα` és `Cα–C`) mentén tud elfordulni. Amikor ezek a elfordulási (torziós) szögek szabályosan ismétlődnek, rendezett **másodlagos (szekunder) fehérjeszerkezetek** alakulnak ki, amelyeket a peptidgerinc `C=O` (H-híd akceptor) és `N–H` (H-híd donor) csoportjai közötti **másodrendű hidrogén-híd kötések** stabilizálnak:",
      },
      {
        t: "ul",
        items: [
          "**α-hélix**: jobbra csavarodó spirális konformáció (fordulatonként 3,6 aminosav), amelyben a **tengellyel párhuzamos, láncon belüli (intralánc) H-hidak** kötik össze minden `i`-edik aminosav `C=O` oxigénjét az `(i+4)`-edik aminosav `N–H` hidrogénjével. Az oldalláncok (`–R`) kifelé állnak a spirál felületéről.",
          "**β-redő (β-lemez)**: csaknem teljesen kinyújtott, cikkcakkos polipeptid-szakaszok (β-szálak) egymás mellé fekszenek (párhuzamosan vagy antiparallel módon), és a szomszédos szálak gerince között kialakuló **interlánc H-hidak** tartják össze a redőzött lemezt; az oldalláncok felváltva a sík fölé és alá néznek.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Bár egyetlen H-híd energiája viszonylag kicsi (~15–25 kJ/mol), az α-hélixben és a β-redőben minden egyes gerinc-peptidkötés részt vesz a H-híd hálózatban. A több tucat párhuzamosan ható, lineáris geometriájú H-híd kooperatívan hatalmas stabilizáló energiát ad — miközben az oldalláncok szabadon maradnak a tercier szerkezet és a biológiai funkció számára.",
      },
    ],
  },
  "q-089": {
    blocks: [
      {
        t: "p",
        text: "A nukleinsavak nitrogéntartalmú aromás bázisait heterociklusos gyűrűrendszerük alapján két csoportra osztjuk (Szerves ea · 185. dia):",
      },
      {
        t: "ul",
        items: [
          "**Purinbázisok** (kétgyűrűs, kondenzált 6- és 5-tagú biciklusos váz): **Adenin (A)** és **Guanin (G)**.",
          "**Pirimidinbázisok** (egygyűrűs, 6-tagú gyűrű): **Citozin (C)**, **Timin (T)** és **Uracil (U)**.",
          "**Közös és eltérő bázisok**: mind a DNS-ben, mind az RNS-ben megtalálható az **adenin (A)**, a **guanin (G)** és a **citozin (C)**. A DNS-ben szereplő **timint (T)** (5-metiluracil) az RNS-ben az **uracil (U)** helyettesíti.",
        ],
      },
      {
        t: "p",
        text: "A DNS kettős hélixében a bázispárosodás mindig egy purin és egy pirimidin között jön létre, meghatározott számú **hidrogén-híd kötéssel**: az **adenin és a timin (`A=T`) között 2 db H-híd**, míg a **guanin és a citozin (`G≡C`) között 3 db H-híd** alakul ki.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "A kérdésben szereplő 'hányszoros kötéssel' kifejezés a bázispárok közötti **H-hidak számára** vonatkozik (2 illetve 3 másodrendű H-híd), NEM pedig kovalens kettős/hármas kötésre! A két DNS-szál között nincs kovalens kötés — ezért tud a kettős hélix replikációkor és transzkripciókor szétnyílni.",
      },
    ],
  },
  "q-090": {
    blocks: [
      {
        t: "p",
        text: "Mind a **D-ribóz**, mind a **2-dezoxi-D-ribóz** 5 szénatomos **aldopentóz**, amely a nukleinsavak vázában 5-tagú gyűrűs **β-D-furanóz** formában (C1'–O–C4' félacetálgyűrű) van jelen (Szerves ea · 186. dia). Összehasonlításuk a C2' szénatomon mutatkozó egyetlen, de sorsdöntő különbségen alapul:",
      },
      {
        t: "table",
        head: ["Tulajdonság", "D-ribóz (β-D-ribofuranóz)", "2-dezoxi-D-ribóz (2-dezoxi-β-D-ribofuranóz)"],
        rows: [
          ["Összegképlet", "C₅H₁₀O₅", "C₅H₁₀O₄ (egy O-val kevesebb)"],
          ["C2' szubsztituens", "–OH (hidroxilcsoport)", "–H (nincs oxigén a 2-es szénen!)"],
          ["C3' és C5' szubsztituens", "–OH és –CH₂OH (foszfodiészter-kötéshez)", "–OH és –CH₂OH (foszfodiészter-kötéshez)"],
          ["Melyik nukleinsav váza?", "RNS (ribonukleinsav)", "DNS (dezoxiribonukleinsav)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A `2'-OH` hiánya nem véletlen evolúciós részlet: az RNS-ben a `C2'-OH` csoport közvetlenül a foszfodiészter-kötés mellett áll, így bázikus közegben belső nukleofil támadással el tudja hasítani a saját láncát (2',3'-ciklikus foszfát köztiterméken át). A DNS 2-dezoxiribózában nincs `2'-OH`, ezért a DNS nagyságrendekkel stabilabb hidrolízissel szemben, és alkalmas az örökítőanyag hosszú távú tárolására.",
      },
    ],
  },
  "q-091": {
    blocks: [
      {
        t: "p",
        text: "A nukleinsavak szerkezeti építőelemeit két lépcsőben definiáljuk:",
      },
      {
        t: "ol",
        items: [
          "**Nukleozid** = nitrogéntartalmú bázis (purin vagy pirimidin) + pentóz cukor (D-ribóz vagy 2-dezoxi-D-ribóz), amelyeket a cukor **C1'** anomer szénatomja és a bázis gyűrűs nitrogénje (purin N9, pirimidin N1) közötti **β-N-glikozidos kötés** kapcsol össze. Példák: adenin + ribóz = **adenozin**; timin + 2-dezoxiribóz = **dezoxitimidin**.",
          "**Nukleotid** = nukleozid + egy (vagy több: di-, tri-) **foszfátcsoport** (`–PO₄²⁻`), amely foszforsav-észter kötéssel kapcsolódik a pentóz cukor **C5'-OH** (ritkábban C3'-OH) csoportjához. Példák: adenozin-5'-monofoszfát (**AMP**), adenozin-5'-trifoszfát (**ATP**), dezoxicitidin-5'-monofoszfát (**dCMP**).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A **foszfátcsoport** hozzákapcsolása alakítja a semleges nukleozidot **nukleotiddá**, és ez teszi lehetővé (1) a polinukleotid lánc kialakítását (3'→5' foszfodiészter-kötésekkel), (2) a nukleinsavak savas jellegét és vízoldhatóságát, valamint (3) az energiaközvetítést (ATP-ben a foszfátanhidrid-kötések hidrolízise `ΔG°' = −30,5 kJ/mol`, MolVil_20 · 20. dia).",
      },
    ],
  },
  "q-092": {
    blocks: [
      {
        t: "p",
        text: "A DNS kettős hélixében a két antiparallel láncot a bázisok közötti **komplementer bázispárosodás** tartja össze. Ennek két szigorú szerkezeti alapelve van:",
      },
      {
        t: "ol",
        items: [
          "**Méretkomplementaritás (purin + pirimidin)**: a kettős hélix egyenletes (~2 nm) átmérőjéhez mindig egy nagyobb, kétgyűrűs **purin** (`A` vagy `G`) áll szemben egy kisebb, egygyűrűs **pirimidinnel** (`T` vagy `C`). Két purin túl széles lenne és kidudorítaná a hélixet, két pirimidin pedig nem érné el egymást a H-hidakhoz.",
          "**H-híd donor/akceptor illeszkedés**: a gyűrűkön lévő H-híd donor (`–NH₂`, `N–H`) és akceptor (`C=O`, `=N–`) csoportok térbeli elrendeződése (Szerves ea · 185. dia) egyértelműen kijelöli a párokat: az **Adenin (A) csak Timinnel (T)** képez **2 H-hidat** (`A=T`), a **Guanin (G) pedig csak Citozinnal (C)** képez **3 H-hidat** (`G≡C`).",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Következmény: a Chargaff-szabály szerint kétszálú DNS-ben a mólarányok mindig `[A] = [T]` és `[G] = [C]`. Mivel a `G≡C` pár 3 H-híddal (és erősebb π-stacking kölcsönhatással) kötődik, a magasabb G–C arányú DNS-szakaszok hőmérsékleti szétválásához (denaturációjához) magasabb olvadáspont (`Tm`) szükséges.",
      },
    ],
  },
  "q-093": {
    blocks: [
      {
        t: "p",
        text: "A DNS két lánca **komplementer** (`A↔T`, `G↔C`) és **antiparallel** (ha a megadott szál `5'→3'` irányú, a vele szemben álló komplementer szál `3'→5'` irányban fut). Ha a feladat nem jelöli külön az irányt, a konvenció szerint a megadott szál `5'→3'` irányú: `5'-ACTTGACCG-3'`.",
      },
      {
        t: "mono",
        lines: [
          "Adott szál:        5' - A - C - T - T - G - A - C - C - G - 3'",
          "                        :   :   :   :   :   :   :   :   :",
          "                        :   :   :   :   :   :   :   :   :  (A=T: 2 H-híd, G≡C: 3 H-híd)",
          "Komplementer szál: 3' - T - G - A - A - C - T - G - G - C - 5'",
          "",
          "Szabványos 5'→3' irányban olvasva (jobbról balra): 5'-CGGTCAAGT-3'",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Mindig írd oda a `3'` és `5'` végeket! Ha pusztán `TGAACTGGC`-t írsz irányjelölés nélkül, az félreérthető, mert a biokémiai konvenció irányjelölés nélkül az `5'→3'` irányt feltételezi — pedig a komplementer szál `5'→3'` sorrendje fordított (`5'-CGGTCAAGT-3'`)! Plusz pontot ér megjegyezni, hogy ebben a 9 bázispáros szakaszban 4 A=T (8 H-híd) és 5 G≡C (15 H-híd), azaz összesen 23 H-híd van.",
      },
    ],
  },
  "q-094": {
    blocks: [
      {
        t: "p",
        text: "A nukleinsavak (DNS, RNS) elnevezése első látásra paradoxnak tűnik, hiszen a szekvenciát nitrogéntartalmú **bázisok** (purinok, pirimidinek) adják. A savas jelleg oka mégis egyértelmű: a nukleinsav-lánc külső, vizes közeggel érintkező gerincét alkotó **foszfodiészter-kötések** minden egyes nukleotidnál tartalmaznak egy **foszforsav-maradékot** (`–O–P(=O)(OH)–O–`).",
      },
      {
        t: "p",
        text: "A foszforsav háromértékű sav; a láncban két hidroxilcsoportja észterkötést alkot (az egyik cukor `C3'`- és a következő cukor `C5'`-oxigénjével), de a **harmadik savas `–OH` csoportja szabadon marad**. Ennek a csoportnak a savállandója rendkívül alacsony (`pKa ≈ 1–2`), tehát vizes oldatban, sőt már erősen savas közegben is **teljes mértékben ledisszociál** (`–P(=O)(OH)– → –P(=O)(O⁻)– + H⁺`).",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért nem semlegesítik ezt a bázisok? Egyrészt a purin és pirimidin bázisok aromás gyűrűs rendszerek, amelyek csak nagyon gyengén bázisosak (`pKaH ≈ 3,5–4,5`), másrészt a kettős hélix belsejében H-hidakkal le vannak kötve. Így a foszfátcsoportok disszociációja messze dominál: a DNS és az RNS fiziológiás pH 7-en erős savként viselkedő, nagy negatív töltésű **polianion** (ezért kötődnek hozzájuk pozitív töltésű bázisos fehérjék, pl. hisztonok lizin- és arginin-oldalláncai).",
      },
    ],
  },
  "q-095": {
    blocks: [
      {
        t: "p",
        text: "A **szénhidrátokat** (monoszacharidokat) a Szerves ea 186–189. diái alapján három fő szerkezeti szempont szerint osztályozzuk:",
      },
      {
        t: "ul",
        items: [
          "**Oxocsoport (karbonil) jellege szerint**: **aldózok** (láncvégi aldehidcsoport, `–CHO`, pl. D-ribóz, D-glükóz) és **ketózok** (láncközi ketocsoport, `C=O`, pl. D-fruktóz, C2-n ketocsoport).",
          "**Szénatomszám szerint**: trióz (3 C, pl. glicerinaldehid), tetróz (4 C), **pentóz** (5 C, pl. ribóz), **hexóz** (6 C, pl. glükóz, fruktóz).",
          "**Gyűrűs (félacetál/félketál) forma tagszáma szerint**: 5-tagú **furanóz** gyűrű (4 C + 1 O, pl. β-D-ribofuranóz, β-D-fruktofuranóz) és 6-tagú **piranóz** gyűrű (5 C + 1 O, pl. α-D-glükopiranóz, β-D-fruktopiranóz — a 189. dia szerint a fruktóz mindkét gyűrűméretben létezik egyensúlyban).",
        ],
      },
      {
        t: "p",
        text: "**D-ribóz vs. 2-dezoxi-D-ribóz (186. dia)**: mindkettő aldopentóz, és a nukleinsavakban 5-tagú β-furanóz gyűrűként szerepel. A **D-ribóz** (`C₅H₁₀O₅`) a C2' szénatomon `–OH` csoportot hordoz, és ez alkotja az **RNS** vázát. A **2-dezoxi-D-ribóz** (`C₅H₁₀O₄`) a C2' szénatomról elvesztette az oxigénatomot (ott csak `–H` van), és ez alkotja a **DNS** vázát — épp ez a hiányzó `2'-OH` adja a DNS sokkal nagyobb hidrolitikus stabilitását.",
      },
    ],
  },
  "q-096": {
    blocks: [
      {
        t: "p",
        text: "Egy molekula akkor **királis**, ha nem hozható fedésbe a saját tükörképével. Tetraéderes (`sp³`) szénatom esetében ennek szükséges feltétele az aszimmetriacentrum (sztereogén centrum): a szénatomhoz **négy egymástól különböző** atomnak vagy atomcsoportnak kell kapcsolódnia. A természetes α-aminosavak általános képlete `⁺H₃N–Cα(H)(R)–COO⁻`, ahol három csoport adott (`–NH₃⁺`, `–COO⁻`, `–H`), a negyedik pedig az R oldallánc.",
      },
      {
        t: "mono",
        lines: [
          "      H",
          "      |",
          "⁺H₃N—Cα—COO⁻   (Glicin: R = H  →  két azonos –H ligandum!)",
          "      |",
          "      H",
          "Szimmetriasík (σ): a N–Cα–C(O₂) sík pontosan tükörképpé képezi le a két H-t.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A **glicin** (`H₂N–CH₂–COOH`, Szerves ea · 181. dia) az egyetlen fehérjealkotó α-aminosav, amelyben az oldallánc egyszerűen egy **hidrogénatom** (`R = –H`). Mivel így a Cα szénatomon két teljesen azonos hidrogénatom található, a `N–Cα–COOH` atomokon átfektetett sík belső **szimmetriasík** (az egyik H a másik tükörképe). Emiatt a glicin tükörképe fedésbe hozható önmagával, nem létezik belőle L- és D-izomer, nem optikailag aktív — tehát **akirális**.",
      },
    ],
  },
  "q-097": {
    blocks: [
      {
        t: "p",
        text: "Az alifás **aminok** (`R–NH₂`) közepesen erős bázisok (`pKaH ≈ 10–11`, vizes oldatban pH 7-en teljesen `R–NH₃⁺` formában protonálódnak), míg az **amidok** (`R–C(=O)–NH₂`, illetve a fehérjék peptidkötései) rendkívül gyenge bázisok (`pKaH ≈ −0,5`, vizes oldatban semlegesek maradnak). A különbséget a **Molvil_15 (17–20. dia)** rezonanciaelmélete magyarázza:",
      },
      {
        t: "mono",
        lines: [
          "Amin:   R–NH₂  (lokalizált nemkötő pár az sp³ nitrogénen → könnyen köt H⁺-t)",
          "",
          "Amid:   R–C(=O)–N̈H₂   ↔   R–C(O⁻)=N⁺H₂",
          "        (semleges)         (rezonancia-határszerkezet: C=N⁺ kettős kötés!)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Az amidokban a karbonilcsoport (`C=O`) kétféleképpen csökkenti a nitrogén bázicitását: (1) **rezonanciahatás (mezomer effektus)**: a nitrogén nemkötő elektronpárja delokalizálódik az elektronegatív karbonil-oxigén felé, részleges C=N kettős kötést hozva létre, miközben a nitrogén részleges **pozitív töltést (`δ+`)** kap. Ha a nitrogén mégis protont kötne meg (`–C(=O)–NH₃⁺`), a nemkötő pár lekötődne és **elveszne a teljes amid rezonancia-stabilizáció** (~60–80 kJ/mol); (2) **induktív hatás**: a karbonil-szén elektronvonzása a σ-kötésen át is csökkenti a nitrogén elektronsűrűségét.",
      },
    ],
  },
};

export const BIOMOLEKULAK_TASKS = {
  "zh-13": {
    blocks: [
      {
        t: "h",
        text: "Részletes megoldási séma: α-aminosavak alaptulajdonságai és poláris oldószeres viselkedése",
        ref: "Szerves ea · 180–184. dia",
      },
      {
        t: "ol",
        items: [
          "**Általános szerkezet és α-jelölés**: rajzold fel az `⁺H₃N–CH(R)–COO⁻` (és semleges `H₂N–CH(R)–COOH`) képletet; magyarázd meg, hogy a karboxilcsoport a C1, a mellette lévő C2 a biokémiában az **α-szén**, amelyhez `–NH₂`, `–COOH`, `–H` és `–R` kapcsolódik.",
          "**Kiralitás és kivételek**: a **glicin** (`R = –H`) kivételével mind a 19 többi királis, fehérjékben L-konfigurációjú (CIP szerint L-cisztein kivételével mind S, mert a S atom `Z = 16 > O`; a **treonin** és **izoleucin** 2 kiralitáscentrummal rendelkezik).",
          "**Oldallánc szerinti osztályozás**: sorolj fel példákat az apoláris (Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp), poláris semleges (Ser, Thr, Cys [diszulfidhíd], Tyr, Asn, Gln), savas (Asp, Glu) és bázisos (Lys, Arg, His) csoportokból.",
          "**Poláris oldószer (víz) → ikerion (zwitterion)**: írd fel a belső sav–bázis egyensúlyt (`H₂N–CH(R)–COOH ⇌ ⁺H₃N–CH(R)–COO⁻`), és vezesd le a makroszkopikus tulajdonságokat: magas olvadáspont (bomlással), jó vízoldhatóság, apoláris oldószerekben való oldhatatlanság, amfoter (puffer) viselkedés.",
          "**pH-függés és izoelektromos pont (pI)**: add meg a kationos (savas közeg), ikerionos (pI körül, nettó 0 töltés) és anionos (lúgos közeg) formákat, valamint hogy a savas oldallánc alacsonyra (`pI ≈ 2,8–3,2`), a bázisos oldallánc magasra (`pI ≈ 9,7–10,8`) tolja a `pI`-t.",
        ],
      },
      {
        t: "example",
        title: "Gyakorlófeladat 1 (nagyZH stílus): Glutaminsav (Glu) töltésformái és pI-je",
        steps: [
          "Adott: glutaminsav (`HOOC–CH₂–CH₂–CH(NH₂)–COOH`), `pKa1(α-COOH) = 2,19`, `pKaR(γ-COOH) = 4,25`, `pKa2(α-NH₃⁺) = 9,67`.",
          "pH = 1 (< 2,19): teljesen protonált kation, `HOOC–(CH₂)₂–CH(NH₃⁺)–COOH`, töltés = **+1**.",
          "pH = 3,2 (2,19 < pH < 4,25): α-COOH deprotonálódik → `HOOC–(CH₂)₂–CH(NH₃⁺)–COO⁻`, töltés = **0** (ikerion).",
          "pH = 7,0 (4,25 < pH < 9,67): a γ-COOH is deprotonálódik → `⁻OOC–(CH₂)₂–CH(NH₃⁺)–COO⁻` (glutamát), töltés = **−1**.",
          "pH = 12 (> 9,67): az α-NH₃⁺ is deprotonálódik → `⁻OOC–(CH₂)₂–CH(NH₂)–COO⁻`, töltés = **−2**.",
          "Izoelektromos pont: a 0 töltésű formát határoló két pKa átlaga → `pI = (2,19 + 4,25) / 2 = 3,22`.",
        ],
        answer: "pI(Glu) = 3,22; fiziológiás pH 7-en a glutaminsav −1 töltésű anionként (glutamát) van jelen.",
      },
      {
        t: "example",
        title: "Gyakorlófeladat 2: Prolin, cisztein és glicin szerkezeti különlegességei",
        steps: [
          "**Glicin (`NCC(=O)O`)**: `R = –H`, ezért az egyetlen akirális α-aminosav (szimmetriasík a két H között).",
          "**Prolin (`O=C(O)C1CCCN1`)**: oldallánca visszazáródik az α-aminocsoportra, 5-tagú **pirrolidingyűrűt** képezve (szekunder amin, ikerionosan `⁺H₂N` — merevsége miatt megtöri az α-hélixet).",
          "**Cisztein (`NC(CS)C(=O)O`)**: `–CH₂–SH` tiolcsoportja miatt CIP szerint `(R)`-konfigurációjú, és oxidációval `–S–S–` kovalens diszulfidhidat képez (cisztin).",
        ],
        answer: "E három kivétel a nagyZH-k leggyakoribb kiegészítő részkérdése az aminosavaknál.",
      },
    ],
  },
  "zh-14": {
    blocks: [
      {
        t: "h",
        text: "Részletes megoldási séma: nukleinsavak felépítése (bázis, cukor, foszfát, 5'→3' gerinc)",
        ref: "Szerves ea · 185–186. dia",
      },
      {
        t: "ol",
        items: [
          "**Monomer hierarchia**: különítsd el élesen a **nukleozidot** (bázis + pentóz, β-N-glikozidos kötéssel a C1'-n) és a **nukleotidot** (nukleozid + foszfátcsoport a C5'-n).",
          "**Nitrogéntartalmú bázisok**: kétgyűrűs **purinok** (`A`, `G`) és egygyűrűs **pirimidinek** (`C`, `T` csak DNS-ben, `U` csak RNS-ben; `T` = 5-metiluracil).",
          "**Pentóz cukor**: RNS-ben **β-D-ribofuranóz** (`C2'-OH` jelen van), DNS-ben **2-dezoxi-β-D-ribofuranóz** (`C2'-H`, az oxigén hiánya miatt sokkal stabilabb a lúgos hidrolízissel szemben).",
          "**Lánckapcsolás és savas jelleg**: a nukleotidokat **3'→5' foszfodiészter-kötések** kapcsolják össze (`C3'-O–P(=O)(O⁻)–O–C5'`). A foszforsav-maradék szabad hidroxilja `pKa ≈ 1–2` miatt pH 7-en teljesen disszociál → ez adja a nukleinsavak **savas** (polianionos) jellegét!",
          "**Kettős hélix és bázispárok**: a két DNS-szál **antiparallel** (`5'→3'` szemben `3'→5'`), a bázisok purin–pirimidin párokban H-hidakkal kapcsolódnak: **A=T (2 H-híd)** és **G≡C (3 H-híd)**.",
        ],
      },
      {
        t: "example",
        title: "Gyakorlófeladat 1 (nagyZH stílus): DNS-szakasz átírása komplementer DNS-re és mRNS-re",
        steps: [
          "Adott DNS kódoló szál: `5'-GCTATGCCA-3'`.",
          "Komplementer (templát) DNS-szál (`A↔T`, `G↔C`, antiparallel): `3'-CGATACGGT-5'` (azaz `5'-TGGCATAGC-3'`).",
          "Ha a templátszálról (`3'-CGATACGGT-5'`) mRNS íródik át (`A→U`, `T→A`, `G↔C`): `5'-GCUAUGCCA-3'` (megfigyelhető, hogy a T-k helyére U került!).",
          "H-hidak száma a DNS kettős szálban: 4 db A–T pár (`8` H-híd) + 5 db G–C pár (`15` H-híd) = **23 H-híd**.",
        ],
        answer: "Komplementer DNS: `3'-CGATACGGT-5'`; mRNS: `5'-GCUAUGCCA-3'`; összesen 23 H-híd.",
      },
      {
        t: "example",
        title: "Gyakorlófeladat 2: Két DNS-szakasz hőstabilitásának (olvadáspontjának) összehasonlítása",
        steps: [
          "1. szakasz: `5'-ATATATAT-3'` / `3'-TATATATA-5'` → 8 db A=T pár → `8 × 2 = 16` H-híd.",
          "2. szakasz: `5'-GCGCGCGC-3'` / `3'-CGCGCGCG-5'` → 8 db G≡C pár → `8 × 3 = 24` H-híd.",
          "Következtetés: azonos hossz mellett a 2. szakaszt 50%-kal több H-híd (és kedvezőbb bázis-stacking) tartja össze, ezért magasabb hőmérsékleten denaturálódik (magasabb `Tm`).",
        ],
        answer: "A G–C gazdag DNS-szakasz hőstabilitása (olvadáspontja) magasabb a páronkénti 3 H-híd miatt.",
      },
    ],
  },
};
