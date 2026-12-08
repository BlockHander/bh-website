// Slide-level detail layer for module: izomeria-sztereokemia (NagyZH Tasks zh-05..zh-08)

export const TASK_DETAIL = {
  "zh-05": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: konstitúciós izomer felrajzolása és felismerése",
        ref: "Szerves ea · 88–92. dia",
      },
      {
        t: "p",
        text: "A nagyZH-ban egy megadott vegyülethez kell egy (vagy több) **konstitúciós (szerkezeti) izomert** felrajzolni, illetve képletpárokról eldönteni, hogy konstitúciós izomerek-e. Az egyetlen megkerülhetetlen alapszabály: **az összegképletnek (és így a `DBE`-nek) pontosan meg kell egyeznie, míg az atomok kapcsolódási sorrendjének (konnektivitásának) el kell térnie**.",
      },
      {
        t: "ol",
        items: [
          "**Összegképlet és DBE meghatározása**: számold össze a C, H, O, N, X atomokat, és számítsd ki a telítetlenségi fokot (`DBE = C + 1 − (H + X − N) / 2`). Ne feledd a 89. dia szabályát: **1 gyűrű = 1 kettős kötés (`DBE = 1`)**!",
          "**Válassz a négy konstitúciós módosítás közül**: (a) **szénváz-izoméria** (egy láncvégi `-CH₃` áthelyezése belső szénre, elágazás létrehozása); (b) **helyzeti / regioizoméria** (kettős kötés, halogén, `-OH` vagy gyűrűszubsztituens áthelyezése más sorszámú szénatomra); (c) **funkciós csoport izoméria** (alkohol ↔ éter, aldehid ↔ keton, karbonsav ↔ észter, alkén ↔ cikloalkán); (d) **tautoméria** (keto ↔ enol).",
          "**Ellenőrzés**: ellenőrizd minden szén négy vegyértékét, számold újra a H-atomokat, és győződj meg róla, hogy nem csupán az eredeti molekulát forgattad el vagy hajlítottad meg (pl. `1-klórpropán` és `3-klórpropán` ugyanaz a vegyület!).",
        ],
      },
      {
        t: "example",
        title: "Gyakorló feladat 1 (89. dia mintájára): C₅H₁₀ összegképletű konstitúciós izomerek felrajzolása",
        steps: [
          "1. lépés: `DBE = 5 + 1 − 10/2 = 1` → pontosan egy `C=C` kettős kötés VAGY egy gyűrű lehet a molekulában.",
          "2. lépés (nyílt láncú alkének — helyzeti és láncizomerek): `pent-1-én` (`CH₂=CHCH₂CH₂CH₃`), `pent-2-én` (`CH₃CH=CHCH₂CH₃`), `2-metilbut-1-én`, `3-metilbut-1-én`, `2-metilbut-2-én`.",
          "3. lépés (gyűrűs izomerek — funkciós/vázizomerek): `ciklopentán`, `metilciklobután`, `etilciklopropán`, `1,1-dimetilciklopropán`, `1,2-dimetilciklopropán`.",
        ],
        answer: "Bármely két eltérő nevű szerkezet a fenti listából (pl. pent-1-én ↔ ciklopentán ↔ metilciklobután) szabályos konstitúciós izomer pár.",
      },
      {
        t: "example",
        title: "Gyakorló feladat 2 (91. dia mintájára): Regioizomerek felismerése reakciótermékek között",
        steps: [
          "1. lépés: Adott az anizol (`Ph–OCH₃`) brómozásából származó két termék: `2-brómanizol` (*orto*) és `4-brómanizol` (*para*).",
          "2. lépés: Mindkettő összegképlete `C₇H₇BrO` (`DBE = 4`, benzolgyűrű), de a brómatom eltérő gyűrűpozícióban kapcsolódik a metoxicsoporthoz képest.",
          "3. lépés: Mivel az atomok kapcsolódási sorrendje eltér, ezek **helyzeti (regio-) konstitúciós izomerek** (nem sztereoizomerek!).",
        ],
        answer: "A 2-brómanizol és a 4-brómanizol konstitúciós (regio-) izomerek.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "**NagyZH-csapda**: `cisz-but-2-én` és `transz-but-2-én`, illetve `(R)-bután-2-ol` és `(S)-bután-2-ol` **NEM** konstitúciós izomerek! Ha a feladat konstitúciós izomert kér a `cisz-but-2-én`-hez, akkor a `but-1-én`, a `2-metilpropén` vagy a `ciklobután` a jó válasz — NEM a `transz-but-2-én`!",
      },
    ],
  },

  "zh-06": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: enantiomer rajzolása és a „van-e egyáltalán?” szűrés",
        ref: "Szerves ea · 105–109., 120., 126–129. dia",
      },
      {
        t: "p",
        text: "A feladat szövegében a zárójeles **„(ha vannak)”** kitétel szándékos vizsgacsapda: a megadott vegyületek között szinte biztosan lesz legalább egy **akirális** (szimmetriasíkkal vagy inverziós centrummal rendelkező, esetleg **mezo-**) molekula, amelynek **nincs enantiomerje**! Ezért mindig a kiralitás-ellenőrzéssel kezdj.",
      },
      {
        t: "ol",
        items: [
          "**1. Kiralitás-teszt (van-e `σ`, `Cᵢ` vagy más `Sₙ`?)**: ha a molekulában nincs királis centrum ÉS nincs axiális/planáris/helikális kiralitása, vagy ha több királis centrum van, de belső szimmetriasík (`σ`) / inverziós centrum (`Cᵢ`) viszi át az egyik felet a másikba (**mezo**), akkor írd le világosan: *„Akirális (mezo), nincs enantiomerje!”*",
          "**2. Enantiomer megrajzolása (3 egyenértékű, hibabiztos módszer)**: (a) **Külső tükörsík**: húzz egy függőleges tükörvonalat a molekula mellé és tükrözz minden atomot, éket és vonalkázott kötést; (b) **Ék ↔ szaggatott csere**: hagyd helyben a teljes síkbeli vázat, és **MINDEN** sztereocentrumnál fordítsd át a teli éket szaggatottra és a szaggatottat teli ékre; (c) **Fischer-projekcióban**: tükrözd a jobb és bal oldali csoportokat **minden** királis szénen (és ellenőrizd, nem kapsz-e 180°-os forgatással azonos mezo-alakot!).",
          "**3. Ellenőrzés**: ha 1 centrum van, `R → S`; ha 2 centrum van, `(R,R) → (S,S)` vagy `(R,S) → (S,R)` (csak ha nem mezo!). Soha ne fordíts meg csak egyet a kettőből, mert az diasztereomert ad!",
        ],
      },
      {
        t: "example",
        title: "Gyakorló feladat 1 (126–128. dia alapján): 2,3-dibrómbután és 1,3-diklórallén enantiomerjei",
        steps: [
          "1. lépés (`(2R,3R)-2,3-dibrómbután`): Fischerben C2-Br balra, C3-Br jobbra (vagy fordítva). Nincs belső szimmetriasíkja → királis. Mindkét centrumot tükrözve kapjuk az enantiomerjét: **`(2S,3S)-2,3-dibrómbután`**.",
          "2. lépés (`(2R,3S)-2,3-dibrómbután`): Fischerben mindkét Br azonos oldalra esik → a C2–C3 kötésre merőleges belső szimmetriasík (`σ`) felezi a molekulát → **mezo-vegyület, akirális, nincs enantiomerje**.",
          "3. lépés (`1,3-diklórallén`, `Cl(H)C=C=C(H)Cl`, 120. dia): nincs sp³ királis centruma, mégis **axiálisan királis** a két merőleges π-sík miatt! Enantiomerjét úgy kapjuk meg, hogy a bal oldali (vagy jobb oldali) szénen az éken álló `-Cl` és a szaggatotton álló `-H` helyét felcseréljük (vagy az egész molekulát függőleges tükörsíkra tükrözzük).",
        ],
        answer: "(2R,3R)-2,3-dibrómbután → (2S,3S)-2,3-dibrómbután; (2R,3S)-2,3-dibrómbután → nincs enantiomerje (mezo); 1,3-diklórallén → tükörképi axiális enantiomer pár.",
      },
      {
        t: "example",
        title: "Gyakorló feladat 2: Cisz- és transz-1,2-diklórciklopentán enantiomerjei",
        steps: [
          "1. lépés (`cisz-1,2-diklórciklopentán`): mindkét `-Cl` éken áll (fel). Ha átcseréljük mindkettőt szaggatottra (le), az így kapott rajzot egyszerűen átfordítva a papíron (180°-os forgatás) visszakapjuk az eredetit! Belső `σ` sík miatt **mezo → nincs enantiomerje**.",
          "2. lépés (`transz-1,2-diklórciklopentán`): C1-Cl éken (fel), C2-Cl szaggatotton (le). Nincs `σ`, nincs `Cᵢ` (csak `C₂` tengely van, ami megengedi a kiralitást!). Ék ↔ szaggatott cserével: C1-Cl szaggatotton, C2-Cl éken → **ez az enantiomerje** (`(1R,2R)` ↔ `(1S,2S)`).",
        ],
        answer: "A cisz-1,2-diklórciklopentán akirális (nincs enantiomerje); a transz-1,2-diklórciklopentán királis, ék/szaggatott cserével kapjuk az enantiomerjét.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Örök csapda gyűrűknél**: egy szimmetrikus `cisz-1,2-` vagy `cisz-1,3-` diszubsztituált cikloalkánnál (két azonos csoporttal) az ék ↔ szaggatott csere becsapós, mert látszólag új rajzot ad, de a két rajz **ugyanaz a mezo-molekula** fejjel lefelé! Mindig keresd a szimmetriasíkot!",
      },
    ],
  },

  "zh-07": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: CIP abszolút konfiguráció (R/S) hibamentes meghatározása",
        ref: "Szerves ea · 111–113. dia · 09gy · 2–15. dia",
      },
      {
        t: "p",
        text: "A CIP `R/S` meghatározás a nagyZH egyik legbiztosabb pontszerző feladata, ha szisztematikusan haladsz és elkerülöd a három tipikus hibát (fantomatomok elrontása, 4-es csoport előre nézésének elfelejtése, gyűrűs cukrok C4-es prioritáscseréje).",
      },
      {
        t: "ol",
        items: [
          "**1. Sztereocentrumok kiszűrése**: jelöld csillaggal (`*`) minden `sp³` szénatomot, amelyhez 4 különböző csoport kapcsolódik. (Ha `sp²` vagy két azonos csoport van rajta — pl. `-CH₂-`, `-CH₃` — nem királis centrum!)",
          "**2. Prioritási sorrend (`1 > 2 > 3 > 4`)**: közvetlenül kötődő atom rendszáma (`Z`) dönt. Döntetlen esetén írd fel a következő szféra atomhármasait csökkenő rendszámban, és az **első eltérés („hirtelen halál”)** dönt. Kettős/hármas kötéseknél használj **mezítelen fantomatomokat** (`C=O → C(O,(O))`, `C=C → C(C,(C))`, `C≡N → C(N,(N),(N))`).",
          "**3. A 4-es csoport helyzete**: (a) ha **szaggatotton (hátul)** áll → `1 → 2 → 3` óramutató = **`R`**, ellentétes = **`S`**; (b) ha **éken (elöl)** áll → fordítsd meg (`CW = S`, `CCW = R`); (c) ha **síkban** áll → cserélj meg képzeletben 2 csoportot (a 4-est a hátsóval), olvasd le, és **fordítsd meg egyszer** az eredményt (egyetlen csere mindig invertál!); (d) **Fischerben** alkalmazd a **VCR-szabályt** (függőleges 4-es: `CW = R`; vízszintes 4-es: `CW = S`).",
        ],
      },
      {
        t: "example",
        title: "Gyakorló feladat 1 (09gy · 3. dia): (R)-2-metilbután-1-ol és 1-klór-1-etanol",
        steps: [
          "1. lépés (`1-klór-1-etanol`, 09gy · 2. dia): C1 ligandumai: `-Cl` (Z=17 → **1**), `-OH` (Z=8 → **2**), `-CH₃` (Z=6 → **3**), `-H` (Z=1 → **4**). A 4-es H-t hátra forgatva az `1 (Cl) → 2 (OH) → 3 (CH₃)` kör óramutatóval ellentétes → **`(S)`**.",
          "2. lépés (`2-metilbután-1-ol`, 09gy · 3. dia): C2-n három szén és egy H (`4`) ül. Hasonlítsuk össze a három szén atomhármasát: `-CH₂OH` = `C(O,H,H)` → **1**; `-CH₂CH₃` = `C(C,H,H)` → **2**; `-CH₃` = `C(H,H,H)` → **3**. A 09gy 3. dián a `-H` hátul (szaggatott) van, az `1 → 2 → 3` óramutató irányú → **`(R)-2-metilbután-1-ol`**.",
        ],
        answer: "1-klór-1-etanol (ábrázolt izomer) = (S); 2-metilbután-1-ol (09gy 3. dia) = (R).",
      },
      {
        t: "example",
        title: "Gyakorló feladat 2 (09gy · 8–10. dia): β-D-glükopiranóz C4 és L-aszpartát",
        steps: [
          "1. lépés (`β-D-glükopiranóz C4`, 09gy · 9. dia): `1: -OH`, `4: -H`. A két szomszédos szén (`C3` és `C5`) első körben egyaránt `C(O,C,H)`. „Hirtelen halál” a legmagasabb atomon (oxigénen): a C3 oxigénje `-O-H`, a C5 oxigénje a gyűrűs acetál `-O-C1`! Mivel `C > H`, **`2: C5 > 3: C3`**. A 4-es H felfelé/hátrafelé fordításával `1 (-OH) → 2 (C5) → 3 (C3)` óramutatóval ellentétes → **`(4S)`** (ellentétben a nyílt glükóz `(4R)`-jével!).",
          "2. lépés (`L-aszpartát`, 09gy · 10b. dia): `1: -NH₃⁺` (N), `2: -COO⁻` (`C(O,O,O)`), `3: -CH₂COO⁻` (`C(C,H,H)`), `4: -H` (szaggatott, hátul). Az `1 → 2 → 3` óramutatóval ellentétes → **`(S)`**.",
        ],
        answer: "β-D-glükopiranóz C4 = (S); L-aszpartát = (S).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Síkban álló 4-es csoport csapdája**: ha a 4-es `-H` nem éken és nem is szaggatotton, hanem a papír síkjában (sima vonalon) áll, ne próbáld fejben hibásan forgatni! Használd az **egycserés trükköt**: cseréld meg a 4-es csoportot a szaggatott kötésen álló csoporttal, olvasd le `1 → 2 → 3` irányát, majd **fordítsd meg** az eredményt (R ↔ S). Ez 100%-ban egzakt és másodpercek alatt elvégezhető.",
      },
    ],
  },

  "zh-08": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: összes sztereoizomer felrajzolása és páronkénti viszonyok",
        ref: "Szerves ea · 124–130. dia · 09gy · 16. dia",
      },
      {
        t: "p",
        text: "Ez a feladat egyesíti a sztereokémia összes elemét: meg kell számolnod és fel kell rajzolnod egy molekula **összes létező sztereoizomerjét**, majd minden párra pontosan meg kell nevezned a viszonyt (**enantiomer**, **diasztereomer**, esetleg **mezo / azonos**).",
      },
      {
        t: "ol",
        items: [
          "**1. Sztereoelemek számlálása (`n`)**: számold össze az összes királis `sp³` centrumot ÉS az összes `E/Z`-képes `C=C` kettős kötést! A maximális elméleti sztereoizomerszám **`2ⁿ`**.",
          "**2. Szisztematikus felírás (Fischer- vagy ék-vonalas rajzban)**: írd fel sorban az összes kombinációt — pl. `n = 2` esetén: `(R,R)`, `(S,S)`, `(R,S)`, `(S,R)`. Ha van `E/Z` kettős kötés is, kombináld azzal (pl. `2-brómpent-3-én`: `(2R,3E)`, `(2S,3E)`, `(2R,3Z)`, `(2S,3Z)`).",
          "**3. Mezo-szűrés (duplikátumok törlése)**: ha a molekula két vége konstitúciójában azonos (pl. `2,3-dibrómbután`, `borkősav`, `1,2-dimetilciklohexán`), ellenőrizd az `(R,S)` és `(S,R)` formát! Ha 180°-os forgatással fedésbe hozhatók, az **egyetlen akirális mezo-vegyület**, így a létező sztereoizomerek száma **`2ⁿ − 1`** (2 centrum esetén **3**).",
          "**4. Páronkénti viszonyok mátrixa**: (a) minden sztereocentrum ellentétes (`(R,R)` ↔ `(S,S)`) és nem mezo → **enantiomer pár**; (b) legalább egy sztereoelem azonos és legalább egy ellentétes (`(R,R)` ↔ `(R,S)`, vagy `E` ↔ `Z`) → **diasztereomer pár** (ha csak egyetlen centrum tér el, külön néven **epimer**!).",
        ],
      },
      {
        t: "example",
        title: "Gyakorló feladat 1 (124–125. dia): 2,3-dibrómpentán összes sztereoizomerje és viszonyai",
        steps: [
          "1. lépés: Két királis centrum van (C2 és C3), a két láncvég **különböző** (`-CH₃` ≠ `-CH₂CH₃`), tehát nem lehet belső szimmetriasík → nincs mezo-forma → pontosan **`2² = 4`** sztereoizomer létezik.",
          "2. lépés: A 4 izomer: **1** = `(2R,3R)`, **2** = `(2S,3S)`, **3** = `(2S,3R)`, **4** = `(2R,3S)`.",
          "3. lépés (páronkénti viszonyok a 125. dia mátrixa szerint): **1 ↔ 2** és **3 ↔ 4** = **enantiomer párok** (tükörképek, azonos op./fp.); **1 ↔ 3** és **2 ↔ 4** = **diasztereomerek (C2-epimerek)**; **1 ↔ 4** és **2 ↔ 3** = **diasztereomerek (C3-epimerek)** (eltérő op., fp., IR/NMR, elválaszthatók).",
        ],
        answer: "4 sztereoizomer: két enantiomer pár (1↔2 és 3↔4), minden keresztpár (1↔3, 1↔4, 2↔3, 2↔4) diasztereomer (epimer).",
      },
      {
        t: "example",
        title: "Gyakorló feladat 2 (09gy · 16. dia, Wade 5-30d és 5-30e): Kevert nézetű párok eldöntése",
        steps: [
          "1. lépés (`5-30d`, `1-bróm-1-klóretán` két 3D nézete): állapítsuk meg a CIP-konfigurációt mindkettőre (`1: -Br`, `2: -Cl`, `3: -CH₃`, `4: -H`). Az első szerkezetben a H síkban/elöl, a másodikban elforgatva van; CIP-pel mindkettőre egyértelműen kiderül, hogy **enantiomerek** (`R` vs `S`) vagy **azonosak** — soha ne szemmértékre tippelj, mindig CIP-pel ellenőrizz!",
          "2. lépés (`5-30e`, `2-bróm-4-metilciklohexanol` két rajza): nézzük meg a 3 szubsztituens (`-OH`, `-Br`, `-CH₃`) relatív pozícióját a gyűrűn! Ha az egyik rajzban a `-Br` a C2-es, a másikban más pozícióban vagy eltérő cisz/transz viszonyban van, azonnal eldől: eltérő kapcsolódás = **konstitúciós izomer**; azonos kapcsolódás, eltérő cisz/transz = **diasztereomer**; minden centrum ellentétes = **enantiomer**.",
        ],
        answer: "Mindig 3 lépcsőben dönts: (1) azonos-e a kapcsolódás (ha nem → konstitúciós)? (2) minden centrum fordított-e (→ enantiomer, hacsak nem mezo)? (3) különben → diasztereomer.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Összes sztereoizomer csapda**: ne felejtsd ki a **`C=C` kettős kötéseket** a `2ⁿ` képletből! Például a `pent-3-én-2-ol`-nak (`CH₃–CH(OH)–CH=CH–CH₃`) 1 királis szénatomja (`R/S`) és 1 sztereogén kettős kötése (`E/Z`) van → `n = 2`, tehát **`2² = 4`** sztereoizomerje létezik (`(R,E)`, `(S,E)`, `(R,Z)`, `(S,Z)`), ahol `(R,E)` és `(S,E)` enantiomerek, `(R,E)` és `(R,Z)` pedig diasztereomerek!",
      },
    ],
  },
};
