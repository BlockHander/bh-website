// Slide-level detail layer for module `bevezetes` — Questions q-013 to q-023

export const QUESTION_DETAIL_2 = {
  "q-013": {
    blocks: [
      {
        t: "p",
        text: "A Molvil_15 18–20. diája nyomatékosan leszögezi: **a rezonanciaszerkezetek nem valódi kémiai átalakulást jelölnek, hanem pusztán ábrázolástechnikai fogások**, amelyekkel egyetlen molekula delokalizált elektroneloszlását közelítjük a lokalizált Lewis-nyelv keretein belül. Ez akkor is igaz, ha becsülni tudjuk, milyen súlyú kombinációjuk írja le legjobban a valóságot.",
      },
      {
        t: "table",
        caption: "Rezonancia (`↔`) vs. valódi kémiai átalakulás / egyensúly (`⇌`)",
        head: ["Szempont", "Rezonancia (`↔`)", "Valódi kémiai átalakulás / egyensúly (`⇌`)"],
        rows: [
          ["Részt vevő molekulák száma", "**Egyetlen** valós molekula/ion (a rezonanciahibrid)", "**Két vagy több** ténylegesen létező, eltérő molekula/ion"],
          ["**Atommagok helyzete és kötésszögei**", "**Szigorúan változatlanok!** Egyetlen atommag sem mozdulhat el", "Atommagok elmozdulnak, kötésszögek és koordináták megváltoznak"],
          ["**Kapcsolódási sorrend (`σ`-váz)**", "**Változatlan** — kizárólag `π`- és nemkötő elektronok ábrázolása tér el", "`σ`-kötések szakadnak fel és/vagy jönnek létre"],
          ["Párosítatlan elektronok száma", "Minden határszerkezetben azonos (ált. 0)", "Változhat (pl. gyökös reakciókban)"],
          ["Példa a Molvil_15 18–19. diájáról", "Acetátion két karboxilát-határszerkezete; allilkation `[H₂C=CH–CH₂]⁺ ↔ [⁺H₂C–CH=CH₂]`", "Ecetsav + `H₂O ⇌` acetátion + `H₃O⁺`; vagy H-atom áthelyezése allilkationban (**NEM rezonancia!**)"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A 19. dia rajza kiváló vizsgapélda: ha az allilkationban csak a `π`-kötés elektronpárját mozdítod el, az érvényes rezonancia; ha viszont egy hidrogénatomot is átraksz másik szénre, az már új konstitúciós izomer (valódi kémiai átalakulás), **tilos** `↔` nyíllal összekötni!",
      },
    ],
  },

  "q-014": {
    blocks: [
      {
        t: "p",
        text: "A **hibridizáció** (Szerves ea · 52, 54. dia) során a szénatom vegyértékhéjának atompályái (`2s` és `2p`) matematikai lineáris kombinációval azonos energiájú, erősen irányított hibridpályákká egyesülnek. Az **sp²** és **sp³** hibridállapot összevetése a szerves kémia térszerkezeti alapja:",
      },
      {
        t: "table",
        caption: "Az sp² és sp³ hibridizáció összevetése",
        head: ["Jellemző", "sp² hibridizáció", "sp³ hibridizáció"],
        rows: [
          ["Keveredő atompályák", "Egy `2s` + két `2p` (pl. `2p_x`, `2p_y`)", "Egy `2s` + mindhárom `2p` (`2p_x`, `2p_y`, `2p_z`)"],
          ["Létrejövő hibridpályák", "**3 db** egyenértékű sp² pálya (**33,3% s-jelleg**)", "**4 db** egyenértékű sp³ pálya (**25% s-jelleg**)" ],
          ["Megmaradó pálya", "**1 db hibridizálatlan `2p_z` pálya**, a síkra merőlegesen", "Nincs megmaradó p-pálya"],
          ["Térbeli szimmetria és szög", "**Síkháromszög** (trigonális planáris), **120°**", "**Szabályos tetraéder**, **109,5°** (etánnál 109,6°)"],
          ["Kötések típusa és rotáció", "3 `σ`-kötés + 1 oldalsó átfedésű `π`-kötés; **gátolt rotáció**", "4 hengerszimmetrikus `σ`-kötés; **szabad rotáció**"],
          ["Mintavegyület", "Etén (`H₂C=CH₂`), formaldehid (`H₂C=O`), benzol", "Metán (`CH₄`), etán (`CH₃–CH₃`, `C–C = 1,54 Å`)"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért erősebb és rövidebb az sp²–sp² `σ`-kötés az sp³–sp³ kötésnél? Mert az sp² hibridpálya **s-jellege nagyobb** (33,3% vs. 25%), a gömbszimmetrikus `2s` pálya pedig közelebb van a pozitív atommaghoz. Emellett a merőleges `2p_z` pálya oldalsó átfedése (`π`-kötés) csak akkor marad fenn, ha a két sp² centrum egy síkban marad — ez okozza a kettős kötések körüli rotáció gátoltságát és a `cisz`/`transz` (`E`/`Z`) izomériát.",
      },
    ],
  },

  "q-015": {
    blocks: [
      {
        t: "p",
        text: "A **kötéspolaritás** egyetlen kovalens kötésen belüli töltésaszimmetriát jelent, amelyet a két kötött atom elektronegativitás-különbsége (`ΔEN`) és a kötéshossz (`d`) határoz meg: `μ = δ × d` (mértékegysége a Debye, `1 D = 3,34 × 10⁻³⁰ C·m`; Szerves ea · 44–45. dia, Wade Table 2-1, pl. `C–Cl = 1,56 D`, `C=O = 2,4 D`, `C≡N = 3,6 D`). Ezzel szemben a **molekula polaritása** az egész molekula eredő dipólusmomentuma.",
      },
      {
        t: "p",
        text: "A molekula polaritását **két tényező együttesen** határozza meg: **(1)** az egyes kötések és nemkötő elektronpárok dipólusvektorainak nagysága, és **(2)** a molekula **háromdimenziós térbeli geometriája (szimmetriája)**. Mivel a dipólusmomentum **vektormennyiség**, a molekula eredő dipólusmomentumát a kötésdipólusok **térbeli vektorösszegzése** adja meg.",
      },
      {
        t: "ul",
        items: [
          "**Poláris kötések, mégis apoláris molekula (`μ = 0 D`):** ha a szimmetrikus téralkat miatt az azonos nagyságú kötésdipólus-vektorok pontosan kioltják egymást. Két vizsgapélda a 45. és 48. diáról: **szén-dioxid (`O=C=O`)** — két erős `C=O` dipólus (`2,4 D`) lineárisan, 180°-ban kioltja egymást; **szén-tetraklorid (`CCl₄`)** — négy `C–Cl` dipólus (`1,56 D`) szabályos tetraéderes szimmetriában kiegyenlíti egymást (`μ = 0`).",
          "**Poláris kötések + aszimmetrikus geometria (`μ > 0 D`):** a **víz (`H₂O`)** V-alakú (104,5°, `μ = 1,9 D`), az **ammónia (`NH₃`)** trigonális piramis (`μ = 1,5 D`), a **formaldehid (`H₂C=O`)** (`μ = 2,3 D`), az **aceton** (`μ = 2,9 D`) és az **acetonitril** (`μ = 3,9 D`) mind erősen polárisak, mert a vektorok (és a nemkötő párok) egy irányba összegződnek.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Soha ne írd, hogy „a `CO₂` azért apoláris, mert a kötései apolárisak”! A `C=O` kötés rendkívül poláris (`2,4 D`), a molekula kizárólag a 180°-os szimmetria és a vektorösszegzés miatt apoláris.",
      },
    ],
  },

  "q-016": {
    blocks: [
      {
        t: "p",
        text: "A **hidrogén-híd kötés** (Szerves ea · 50–51. dia, Wade 2-10C) nem valódi kovalens kötés, hanem különlegesen erős, irányított másodrendű (dipólus–dipólus) vonzó kölcsönhatás. **Kialakulásának két feltétele:** (1) nagy elektronegativitású atomhoz (`O`, `N` vagy `F`) kovalensen kapcsolódó, erősen parciálisan pozitív (`δ⁺`) elektrofil hidrogénatom (**donor**; szerves vegyületekben `O–H` és `N–H`), és (2) egy másik nagy elektronegativitású atom (`O`, `N`, `F`) **nemkötő elektronpárja (akceptor)**.",
      },
      {
        t: "p",
        text: "**Erőssége a kovalens kötéshez viszonyítva:** a 50. dia adatai szerint egy H-híd felszakításához **kb. 20 kJ/mol (5 kcal/mol)** (általános tartomány: 10–40 kJ/mol) energia szükséges, szemben egy normál `C–H`, `N–H` vagy `O–H` kovalens kötés **~400 kJ/mol (100 kcal/mol)** kötési energiájával — vagyis a H-híd kb. **huszada** a kovalens kötés erősségének, mégis a legerősebb másodrendű erő.",
      },
      {
        t: "ol",
        items: [
          "**Víz anomális tulajdonságai:** a kis moláris tömegű (`18 g/mol`) víz a 3D H-híd hálózat miatt `+100 °C`-on forr (szemben a `H₂S` `−60 °C`-ával), és a jég nyitott H-hidas rácsa kisebb sűrűségű a folyékony víznél.",
          "**Szerves izomerek forráspontja:** az **etanol** (`+78 °C`) és a **dimetil-éter** (`−25 °C`) közötti >100 °C-os különbség, illetve a `C₃H₉N` aminok (`propil-amin 49 °C > etil-metil-amin 37 °C > trimetil-amin 3,5 °C`).",
          "**DNS kettős hélix bázispárosodása:** a két komplementer szálat az adenin–timin között **2**, a guanin–citozin között **3** specifikus H-híd tartja össze — elég stabilan a genetikai kód őrzéséhez, de elég gyengén a replikációs szétválasztáshoz.",
          "**Fehérjék másodlagos és harmadlagos szerkezete:** az `α`-hélixet és a `β`-redőt a peptidgerinc amidcsoportjainak `N–H` (donor) és `C=O` (akceptor) csoportjai között kialakuló szabályos H-híd hálózat stabilizálja.",
        ],
      },
    ],
  },

  "q-017": {
    blocks: [
      {
        t: "p",
        text: "Az **etanol (`CH₃CH₂OH`)** és a **dimetil-éter (`CH₃OCH₃`)** tökéletes kontrollpár a hidrogén-híd forráspontra gyakorolt hatásának bemutatására (Szerves ea · 50. dia), mert pontosan azonos az összegképletük (`C₂H₆O`) és a moláris tömegük (`46 g/mol`), így a diszperziós erők nagyságrendje közel azonos.",
      },
      {
        t: "ul",
        items: [
          "**Etanol (`CH₃–CH₂–OH`, fp. `+78 °C`):** az oxigénhez közvetlenül kapcsolódó hidrogénatom az oxigén nagy elektronegativitása miatt erősen polarizált (`O(δ⁻)–H(δ⁺)`). Így minden etanolmolekula egyszerre **H-híd donor** (az `O–H` révén) és **H-híd akceptor** (az oxigén 2 nemkötő párja révén). Folyadékfázisban kiterjedt intermolekuláris H-híd hálózat alakul ki (~20 kJ/mol kötésenként), amelynek szétszakításához magas hőenergia kell.",
          "**Dimetil-éter (`CH₃–O–CH₃`, fp. `−25 °C` / `−24 °C`):** bár szintén tartalmaz oxigénatomot (és két nemkötő elektronpárt), **minden hidrogénatomja szénatomhoz kötődik** (`C–H` alig poláris, `μ = 0,3 D`). Nincs H-híd donor csoportja, így tiszta dimetil-éterben a molekulák **nem képeznek egymással H-hidat** — csupán gyengébb dipólus–dipólus és London-féle diszperziós erők tartják őket össze, ezért szobahőmérsékleten gáz.",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A több mint **100 °C-os forráspont-különbség** kizárólag a tiszta folyadékban fennálló intermolekuláris H-hidak számlájára írható! Ne keverd ezt össze a vízoldhatósággal: vízzel szemben a dimetil-éter oxigénje akceptorként igenis képez H-hidat (Szerves ea · 38. dia).",
      },
    ],
  },

  "q-018": {
    blocks: [
      {
        t: "p",
        text: "A **Van der Waals-kölcsönhatások** a semleges molekulák között ható gyengébb másodrendű erők gyűjtőneve (Szerves ea · 47–49. dia). Három fajtájukat különböztetjük meg, amelyek mindegyike gyengébb a hidrogén-híd kötésnél:",
      },
      {
        t: "ol",
        items: [
          "**Dipólus–dipólus kölcsönhatás (állandó–állandó):** tartós dipólusmomentumú poláris molekulák ellentétes parciális töltésű végeinek (`δ⁺···δ⁻`) fej–farok vonzása (pl. klórmetán `CH₃Cl` a 47. dián, aceton). Tipikus energiája ~2–10 kJ/mol.",
          "**Dipólus–indukált dipólus kölcsönhatás:** egy poláris molekula elektromos tere eltorzítja egy szomszédos apoláris molekula elektronfelhőjét, abban átmeneti dipólust indukálva.",
          "**London-féle diszperziós erő (indukált dipólus–indukált dipólus):** az elektronfelhő pillanatnyi kvantummechanikai ingadozása még teljesen apoláris molekulákban is átmeneti dipólust hoz létre, amely a szomszédos molekulában korrelált, ellentétes irányú dipólust indukál (48–49. dia). **Minden** molekulában működik, apolárisakban ez az egyetlen vonzóerő! Energiája egyedi érintkezésenként kicsi (~0,5–5 kJ/mol), de **erősen nő az elektronfelhő polarizálhatóságával és a molekulák érintkezési felületével**.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Összehasonlítás a H-híddal (~20 kJ/mol): egyetlen diszperziós vagy dipólus-kölcsönhatás lényegesen gyengébb egy H-hídnál, **azonban** nagy elektronfelhőjű vagy nagy felületű molekuláknál a diszperziós erők összeadódva felülkerekedhetnek a dipólus-erőkön! Ezt bizonyítja a 48. dia példája: az apoláris `CCl₄` (`μ = 0`, fp. `77 °C`) magasabb hőmérsékleten forr, mint a poláris `CHCl₃` (`μ = 1,0 D`, fp. `62 °C`), valamint a 49. dia pentán-sora (`n-pentán 36 °C > izopentán 28 °C > neopentán 10 °C`).",
      },
    ],
  },

  "q-019": {
    blocks: [
      {
        t: "p",
        text: "A **„hasonló a hasonlóban oldódik”** elv energetikai jelentése az, hogy egy anyag akkor oldódik jól egy oldószerben, ha az oldott anyag és az oldószer molekulái között kialakuló új másodrendű kölcsönhatások legalább olyan erősek, mint a tiszta oldószer és a tiszta oldott anyag saját kohéziós erői. A víz rendkívül poláris, sűrű H-híd hálózatot alkot, ezért jól oldja az ionokat (hidrátburok) és a H-híd képzésére képes poláris molekulákat, viszont kiszorítja az apoláris szénhidrogéneket.",
      },
      {
        t: "p",
        text: "Szerves vegyületeknél az oldhatóság kulcsa a **poláris, H-hídképes heteroatomok (`O`, `N`) és az apoláris szénatomok aránya** (hydrofil fej vs. hidrofób szénhidrogén-farok):",
      },
      {
        t: "table",
        caption: "Az O : C arány hatása a vízoldhatóságra (Szerves ea · 37–39. dia)",
        head: ["Vegyület", "O : C arány", "Kölcsönhatás vízzel", "Vízoldhatóság"],
        rows: [
          ["**Etanol** (`CH₃CH₂OH`)", "1 : 2", "Erős H-híd donor + akceptor, rövid apoláris lánc", "Korlátlanul elegyedik"],
          ["**Bután-1-ol** (`C₄H₉OH`)", "1 : 4", "Határeset: a 4 C-es lánc már érezhetően gátolja", "Mérsékelten oldódik (~7–8 g/100 ml)"],
          ["**Hexán-1-ol** (`C₆H₁₃OH`)", "1 : 6", "Az 1 db `–OH` már nem kompenzálja a 6 apoláris C víz-rácsbontó hatását", "Alig oldódik (~0,6 g/100 ml)"],
          ["**Hexán** (`C₆H₁₄`)", "0 : 6", "Csak diszperziós erő; nem képez H-hidat a vízzel", "Gyakorlatilag oldhatatlan (külön fázis)"],
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "Ökölszabály a vizsgára: egyetlen `O` vagy `N` atom (alkohol, keton, aldehid, amin, kis éter) általában **3–4 szénatomot** tud vízoldhatóvá tenni. Ha több `–OH` csoport van a molekulában (pl. etilénglikol, glicerin, glükóz), az `O/C` arány nagy marad, így még 6 szénatom mellett is kiváló a vízoldhatóság!",
      },
    ],
  },

  "q-020": {
    blocks: [
      {
        t: "p",
        text: "A **konformáció** (Szerves ea · 56–61. dia) egy molekula tetszőleges téralkata, amely egyszeres `σ`-kötések körüli elfordulással, kötésbontás nélkül érhető el. A **konformer** ezzel szemben a potenciálisenergia-görbe **helyi energiaminimumának** megfelelő, viszonylag stabilis konformáció. A konformációkat 4 szomszédos atom által meghatározott **diéderes szöggel (`φ`)** jellemezzük (58. dia).",
      },
      {
        t: "table",
        caption: "A bután C2–C3 kötése menti konformációinak energiaviszonyai (Szerves ea · 59–61. dia, Wade)",
        head: ["Diéderes szög (CH₃–CH₃)", "Elnevezés", "Állás típusa", "Relatív energia", "Fizikai ok"],
        rows: [
          ["**180°**", "**Anti-periplanáris** (anti)", "Nyitott (konformer, globális min.)", "**0 kJ/mol**", "A két `CH₃` legtávolabb; nincs torziós és sztérikus feszülés"],
          ["**60° és 300°**", "**Szin-klinális** (gauche)", "Nyitott (konformer, lokális min.)", "**3,8 kJ/mol** (0,9 kcal/mol)", "Nyitott kötések, de a két szomszédos `CH₃` elektronfelhője gyengén taszítja egymást"],
          ["**120° és 240°**", "**Antiklinális** (eclipsed)", "Fedő (energiagát)", "**15 kJ/mol** (3,6 kcal/mol)", "Két `CH₃/H` és egy `H/H` fedő pár → torziós + mérsékelt sztérikus feszülés"],
          ["**0° (360°)**", "**Szin-periplanáris** (totally eclipsed)", "Teljesen fedő (globális max.)", "**~21 kJ/mol** (5 kcal/mol)", "Két nagy `CH₃` csoport egymást fedi → maximális sztérikus + torziós taszítás"],
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért nő meg a fedő állások energiája? Két okból (61. dia): **(1) torziós feszülés** — a fedő állásban lévő szomszédos `σ`-kötések elektronpárjai közelebb kerülnek egymáshoz (és megszűnik a nyitott állást stabilizáló `σ → σ*` hiperkonjugáció); **(2) sztérikus feszülés** — a nagy térigényű metilcsoportok hidrogénjeinek elektronfelhői 0°-nál átfedésbe kerülnek és erősen taszítják egymást (a 61. dia térkitöltéses modelljén ez jól látszik).",
      },
    ],
  },

  "q-021": {
    blocks: [
      {
        t: "p",
        text: "Az **alkoholok** (`R–OH`, Szerves ea · 37. dia) hidroxilcsoportot tartalmazó vegyületek, amelyeket két független szempont — **értékűség** és **rendűség** — szerint csoportosítunk:",
      },
      {
        t: "ul",
        items: [
          "**Értékűség:** a molekulában található hidroxilcsoportok (`–OH`) száma. Egyértékű pl. a metanol (`CH₃OH`) és az etanol (`CH₃CH₂OH`); kétértékű az etilénglikol (`HOCH₂CH₂OH`); háromértékű a glicerin (`HOCH₂CH(OH)CH₂OH`).",
          "**Rendűség:** annak az `sp³` szénatomnak a rendűsége (azaz a hozzá közvetlenül kapcsolódó **többi szénatom száma**), amelyik a hidroxilcsoportot hordozza! **Primer (1°):** a C–OH szénhez 1 más szén kötődik (pl. etanol, propán-1-ol); **szekunder (2°):** 2 más szén kötődik (pl. propán-2-ol / izopropil-alkohol); **tercier (3°):** 3 más szén kötődik (pl. 2-metilpropán-2-ol / terc-butanol). (A metanol 0°-ú / speciális primer eset.)",
        ],
      },
      {
        t: "p",
        text: "**Éterek vs. észterek (Szerves ea · 38. és 41. dia):** az **éterek** általános képlete `R–O–R'`: egyetlen kétértékű oxigénatom két alkil- vagy arilcsoportot köt össze egyszeres kötésekkel, **nincs karbonilcsoportjuk** (pl. dietil-éter `CH₃CH₂OCH₂CH₃`, metil-terc-butil-éter, furán). Az **észterek** ezzel szemben karbonsavszármazékok (`R–C(=O)–O–R'`, csoportnév: `–O–CO–`), amelyekben egy karbonilcsoport (`C=O`) szénatomjához kapcsolódik egy alkoxicsoport (`–O–R'`; pl. etil-acetát `CH₃COOCH₂CH₃`). Az észterek savas vagy bázisos hidrolízissel karbonsavvá és alkohollá bonthatók, míg az éterek kémiailag sokkal ellenállóbbak.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori keverés: az **alkoholok rendűségét** a `–OH`-t hordozó **szénatomhoz** kötött szénatomok száma adja, míg az **aminok rendűségét** (42. dia) közvetlenül a **nitrogénatomhoz** kötött szénatomok száma! A terc-butil-amin (`(CH₃)₃C–NH₂`) ezért primer amin, míg a terc-butanol (`(CH₃)₃C–OH`) tercier alkohol.",
      },
    ],
  },

  "q-022": {
    blocks: [
      {
        t: "p",
        text: "Az **amidok** (`R–C(=O)–NH₂`, `R–C(=O)–NHR'`, `R–C(=O)–NR'₂`; Szerves ea · 43. dia) a **legstabilabb karbonsavszármazékok** (ez biztosítja a fehérjék peptidkötéseinek élettani stabilitását), és a szerkezetileg közeli aminokkal szemben **rendkívül gyenge bázisok** (vizes oldatban, élettani pH-n gyakorlatilag nem protonálódnak; míg az etil-amin konjugált savának `pKₐ ≈ 10,6`, az acetamidé `≈ −0,5`).",
      },
      {
        t: "p",
        text: "**Rezonanciaszerkezetes magyarázat (43. dia ábrája):** az amidokban a nitrogén nemkötő elektronpárja nem marad a nitrogénen lokalizálva, hanem az elektronvonzó karbonilcsoport `C=O` `π`-rendszerével konjugációba lép. Két jelentős rezonáns határszerkezet írható fel:",
      },
      {
        t: "mono",
        lines: [
          "   :O:                       :O:⁻",
          "    ||                        |",
          "R - C - NH₂      <---->   R - C = NH₂⁺",
          "       :                      (részleges C=N kettős kötés!)",
          "(domináns, semleges)      (jelentős mellékszerkezet: O⁻ nagy EN-ű atomon!)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Három közvetlen következmény a 43. diáról: **(1) Gyenge bázicitás:** a második határszerkezetben a nitrogén nemkötő elektronpárja lekötődik a `C=N` kötésbe és pozitív parciális töltés alakul ki a N-en, így nem tud protont megkötni (az acetamid EPM-jén is látszik, hogy az elektronfelesleg az oxigénen van, nem a nitrogénen). **(2) Nagy stabilitás:** a karbonil-szén elektrofilitását a N elektrondonor hatása erősen csökkenti. **(3) Síkalkat:** a részleges `C=N` kettős kötés miatt a `C–N` kötés körüli rotáció gátolt, az amidcsoport merev és síkalkatú!",
      },
    ],
  },

  "q-023": {
    blocks: [
      {
        t: "p",
        text: "A szerves kémiai reakciók egyik alapvető osztályozása a **szubsztrát kapcsolódási sorrendjének és telítettségének változása** alapján történik. E szerint három fő reakciótípust különböztetünk meg:",
      },
      {
        t: "table",
        caption: "A három fő szerves reakciótípus a kapcsolódási sorrend változása szerint",
        head: ["Reakciótípus", "Általános séma", "Kötéstelítettség / `π`-kötés változása", "Jellemző példa"],
        rows: [
          [
            "**Szubsztitúció** (helyettesítés)",
            "`R–X + Y → R–Y + X`",
            "A telítettség **nem változik**: 1 `σ`-kötés felszakad, 1 új `σ`-kötés keletkezik",
            "`CH₃Br + OH⁻ → CH₃OH + Br⁻` (`S_N2`); benzol nitrálása (`S_E`); metán klórozása (`S_R`)",
          ],
          [
            "**Addíció** (egyesülés / hozzáadás)",
            "`A=B + X–Y → X–A–B–Y`",
            "Telítettség **nő** (kötésrend csökken): 1 `π`-kötés felszakad, 2 új `σ`-kötés keletkezik",
            "`CH₂=CH₂ + HBr → CH₃CH₂Br` (`A_E`); `CH₂=CH₂ + Br₂ → BrCH₂CH₂Br`; karbonil `A_N`",
          ],
          [
            "**Elimináció** (elvonás / kilépés)",
            "`H–C–C–X → C=C + HX`",
            "Telítettség **csökken** (addíció fordítottja!): 2 `σ`-kötés felszakad, 1 új `π`-kötés (vagy gyűrű) keletkezik",
            "`CH₃CH₂Br + t-BuO⁻ → CH₂=CH₂ + t-BuOH + Br⁻` (`E2`); alkohol dehidratálása alkénné",
          ],
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "Kiegészítés a teljes képhez: az addíció és az elimináció pontosan egymás ellentettjei (`σ`- és `π`-kötések mérlege felcserélődik). Emellett egyes rendszerezések negyedik kategóriaként említik az **átrendeződést (izomerizációt)** is, amikor új reagens belépése vagy kilépése nélkül, molekulán belül rendeződik át a kapcsolódási sorrend.",
      },
    ],
  },
};
