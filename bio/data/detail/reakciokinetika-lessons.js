// Slide-level detail layer for module: reakciokinetika (lessons)
export const REAKCIOKINETIKA_LESSONS = {
  "kin-seb": {
    blocks: [
      {
        t: "h",
        text: "A reakciókinetika célja és a sztöchiometria vs. mechanizmus különbsége",
        ref: "MolVil_20 · 2. dia (Szerves ea · 190. dia)",
      },
      {
        t: "p",
        text: "A termodinamika megmondja, hogy egy reakció elvileg végbemehet-e spontán (`ΔG < 0`), de semmit sem árul el arról, hogy ez ezredmásodperc vagy évmilliók alatt történik meg. A **kémiai reakciókinetika** a reakciók időbeli lefolyását és sebességét vizsgálja. A 2. dia alapvető megállapítása szerint a kémiai átalakulások ritkán mennek végbe egyetlen lépésben úgy, ahogyan azt a bruttó sztöchiometriai egyenlet sugallná: a legtöbb reakció több, egymás után (**sorosan**) vagy egymás mellett (**párhuzamosan**) lezajló **elemi folyamat (reakciólépés)** eredője. Ezen elemi lépések, a fennálló egyensúlyok és az esetleges köztitermékek összességét nevezzük a **reakció mechanizmusának**.",
      },
      {
        t: "ul",
        items: [
          "**Elsődleges cél**: a reakció sebességének kísérleti megállapítása és az időbeli lefolyást leíró **izoterm bruttó sebességi egyenlet** felírása.",
          "**További (mélyebb) cél**: a koncentráció–idő görbék és a köztitermékek azonosítása alapján a **reakciómechanizmus** felderítése, illetve a téves mechanizmus-hipotézisek kizárása.",
        ],
      },
      {
        t: "h",
        text: "A reakciósebesség definíciója sztöchiometriai együtthatókkal",
        ref: "MolVil_20 · 3. dia (Szerves ea · 191. dia)",
      },
      {
        t: "p",
        text: "Tekintsünk egy homogén, állandó térfogaton és állandó hőmérsékleten, irreverzibilisen és kvantitatíve (köztitermékek felhalmozódása nélkül) lejátszódó reakciót: `νA A + νB B + … → νX X + νY Y + …`. Ha a sebességet egyszerűen egyetlen anyag koncentrációváltozásával adnánk meg, akkor például az `A + B → 2 C` reakcióban a C kétszer olyan gyorsan keletkezne, mint ahogy az A fogy. Hogy a reakció sebessége (`v`) egyetlen, a választott komponensről független és mindig **pozitív** mennyiség legyen, minden komponens koncentrációjának időbeli deriváltját elosztjuk a sztöchiometriai együtthatójával, a fogyó kiindulási anyagok elé pedig **negatív előjelet** teszünk:",
      },
      {
        t: "mono",
        lines: [
          "Általános reakció:   νA A + νB B + ...  →  νX X + νY Y + ...",
          "",
          "                     1  d[A]       1  d[B]      1  d[X]     1  d[Y]",
          "Reakciósebesség: v = − ── ──── = − ── ──── = + ── ──── = + ── ────",
          "                     νA  dt       νB  dt       νX  dt      νY  dt",
          "",
          "Példa (A + B → 2 C):  v = −d[A]/dt = −d[B]/dt = +(1/2)·d[C]/dt",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért kötelező a negatív előjel a reaktánsoknál? A reakció haladtával az A és B reaktánsok fogynak, tehát koncentrációjuk csökken (`d[A]/dt < 0`). A negatív előjel (`−d[A]/dt`) megfordítja az előjelet, így a `v` reakciósebesség minden komponensre ugyanazt a **pozitív** számértéket adja (mértékegysége tipikusan `mol·dm⁻³·s⁻¹`).",
      },
      {
        t: "h",
        text: "A sebességi egyenlet, a reakció rendje és a molekularitás",
        ref: "MolVil_20 · 4. dia (Szerves ea · 192. dia)",
      },
      {
        t: "p",
        text: "Mivel egy elemi lépés csak a megfelelő energiájú részecskék találkozásával (ütközésével) mehet végbe, a reakció sebessége adott hőmérsékleten a reagáló anyagok pillanatnyi koncentrációjának hatványfüggvénye: `v = k · cA^(rA) · cB^(rB) · cC^(rC) · …`. Itt **`k`** a hőmérsékletfüggő **sebességi együttható (sebességi állandó)**, `rA, rB, rC` az egyes komponensekre vonatkozó **részrendek**, összegük (`r = Σ r_i = rA + rB + rC + …`) pedig a reakció **bruttó rendűsége (kinetikai rendje)**.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "A 4. dia legszigorúbb vizsgaszabálya: **a részrendeket (`rA, rB`) és a bruttó rendet KÍSÉRLETILEG kell meghatározni**, soha nem szabad automatikusan a sztöchiometriai együtthatókból kiolvasni! Ezzel szemben a **molekularitás** mechanisztikai, elméleti fogalom: azt adja meg, hány molekula ütközik/lép kölcsönhatásba egyszerre egy **egyetlen elemi reakciólépésben** (unimolekuláris = 1, bimolekuláris = 2, trimolekuláris = 3). Molekularitásról tehát **kizárólag elemi reakciók** esetén beszélhetünk; egy többlépéses reakció kinetikai rendje akár tört szám vagy 0 is lehet!",
      },
      {
        t: "h",
        text: "Integrált sebességi egyenletek és a grafikus linearizálás",
        ref: "MolVil_20 · 5. dia (Szerves ea · 193. dia)",
      },
      {
        t: "p",
        text: "Egyszerű reakciók kinetikai rendjének meghatározásához a kísérletileg mért koncentráció–idő adatokat összevetjük az **integrált sebességi egyenletekkel** (5. dia, *SEBESSÉGI EGYENLETEK* táblázat). A grafikus módszer lényege a **linearizálás**: olyan koncentrációfüggvényt ábrázolunk az idő (`t`) függvényében, amely a feltételezett rendűség esetén **egyenest** ad. Amelyik ábrázolásnál a mérési pontok egyenesre illeszkednek, az adja meg a reakció rendjét, az egyenes **meredekségéből (iránytangenséből)** pedig közvetlenül kiszámítható a `k` sebességi állandó.",
      },
      {
        t: "table",
        caption: "Integrált sebességi egyenletek, felezési idők és k mértékegységek (MolVil_20 · 5. dia)",
        head: ["Bruttó rend (r) és részrendek (a, b)", "Differenciálegyenlet", "Integrált sebességi egyenlet", "Felezési idő (t₁/₂)", "k mértékegysége"],
        rows: [
          ["0. rend (a = 0, b = 0)", "−(1/a)·dA/dt = k", "A₀ − A = a·k·t", "A₀ / (2·a·k)", "mol·dm⁻³·s⁻¹"],
          ["1. rend (a = 1, b = 0)", "−(1/a)·dA/dt = k·A", "ln(A₀ / A) = a·k·t", "ln 2 / (a·k) = 0,693 / (a·k)", "s⁻¹"],
          ["2. rend (a = 2, b = 0)", "−(1/a)·dA/dt = k·A²", "1/A − 1/A₀ = a·k·t", "1 / (a·k·A₀)", "dm³·mol⁻¹·s⁻¹"],
          ["2. rend (a = 1, b = 1)", "−(1/a)·dA/dt = k·A·B", "1/(aB₀ − bA₀) · ln((A₀·B)/(B₀·A)) = a·k·t", "(B₀ ≠ A₀ esetén nem egyszerű)", "dm³·mol⁻¹·s⁻¹"],
        ],
      },
      {
        t: "h",
        text: "Elsőrendű (monomolekuláris) reakciók részletes elemzése",
        ref: "MolVil_20 · 6. dia",
      },
      {
        t: "p",
        text: "A 6. dia külön összefoglalja az **elsőrendű** (monomolekuláris) reakciót (`A → X`). Differenciális alakja: `v = −d[A]/dt = d[X]/dt = k[A]`. Az integrálás exponenciális lecsengést ad: **`[A](t) = [A₀] · e^(−kt)`**. Természetes logaritmust véve kapjuk a lineáris egyenletet: **`ln[A] = −kt + ln[A₀]`**. Ha tehát `ln[A]`-t ábrázoljuk `t` függvényében, csökkenő egyenest kapunk, amelynek függőleges tengelymetszete `ln[A₀]`, meredeksége pedig **`tg α = −k`**.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért **független a kezdőkoncentrációtól (`[A₀]`)** az elsőrendű reakció felezési ideje (`t₁/₂ = ln 2 / k ≈ 0,693 / k`)? Mert ha kétszer annyi molekula van jelen, pontosan kétszer gyorsabban is bomlanak el (`v = k[A]`), így a kiindulási mennyiség felének elfogyásához mindig ugyanannyi idő kell (klasszikus példa: radioaktív bomlás, illetve `SN1` hidrolízis). A 6. dia kiemeli a **reaktivitás** összehasonlítását is: ha `A → X` (`kA`) és `B → Y` (`kB`), és **`kA > kB`**, akkor **A a reaktívabb**.",
      },
      {
        t: "h",
        text: "Másodrendű (bimolekuláris) reakciók és a linearizált grafikon",
        ref: "MolVil_20 · 7. dia",
      },
      {
        t: "p",
        text: "A 7. dia a **másodrendű** (bimolekuláris) reakciót (`A + B → X`) mutatja be, ahol `d[X]/dt = −d[A]/dt = −d[B]/dt = k[A][B]`. Egyetlen komponensre nézve másodrendű (`v = k[A]²`, vagy ekvimoláris `[A₀] = [B₀]` kiindulásnál) az integrált törvény **`1/[A] = 1/[A₀] + k·t`**. Ha **`1/[A]`-t ábrázoljuk `t` függvényében**, emelkedő egyenest kapunk, amelynek tengelymetszete `1/[A₀]`, meredeksége pedig **`tg α = +k`**. Itt a felezési idő **fordítottan arányos a kezdőkoncentrációval** (`t₁/₂ = 1 / (k·[A₀])`): ahogy a reaktáns elfogy és ritkulnak az ütközések, minden következő feleződés kétszer annyi ideig tart!",
      },
      {
        t: "example",
        title: "Mintafeladat 1: SN2 és SN1 reakciók sebességi egyenlete és összehasonlítása",
        steps: [
          "**SN2 példa**: metil-bromid + hidroxidion → metanol + bromidion (`CH₃Br + OH⁻ → CH₃OH + Br⁻`). Egyetlen bimolekuláris elemi lépés, ezért mindkét reaktáns első hatványon szerepel: `v = k · [CH₃Br] · [OH⁻]` (bruttó **másodrendű**, molekularitása bimolekuláris).",
          "**SN1 példa**: terc-butil-bromid szolvolízise vízben (`(CH₃)₃CBr + 2 H₂O → (CH₃)₃COH + H₃O⁺ + Br⁻`). A lassú, sebességmeghatározó lépés a `(CH₃)₃CBr → (CH₃)₃C⁺ + Br⁻` unimolekuláris disszociáció, ezért a nukleofil nem szerepel a sebességi egyenletben: `v = k · [(CH₃)₃CBr]` (bruttó **elsőrendű**, pedig két anyag reagál!).",
          "Ha megduplázzuk `[OH⁻]` koncentrációját: az SN2 sebessége **megduplázódik**, az SN1 sebessége **változatlan marad**.",
        ],
        answer: "SN2: `v = k[CH₃Br][OH⁻]` (2. rendű); SN1: `v = k[(CH₃)₃CBr]` (1. rendű).",
      },
      {
        t: "example",
        title: "Mintafeladat 2: Reakciórend és sebességi állandó meghatározása felezési időből",
        steps: [
          "Egy `A → termék` reakcióban `c₀ = 0,40 mol/dm³` kiindulásnál `t = 20 s` múlva `c = 0,20 mol/dm³`, majd `t = 40 s` múlva `c = 0,10 mol/dm³`.",
          "Vizsgáljuk a felezési időt: `0,40 → 0,20` (`20 s`), majd `0,20 → 0,10` (ismét `20 s`). Mivel `t₁/₂` állandó (független a koncentrációtól), a reakció **elsőrendű**!",
          "Számítsuk ki `k`-t az 5. dia képletével (`a = 1`): `k = ln 2 / t₁/₂ = 0,693 / 20 s = 0,0347 s⁻¹`.",
          "Ellenőrzés: ha a reakció másodrendű lett volna, a második feleződés (`0,20 → 0,10`) `40 s`-ig tartott volna (összesen `60 s` elteltével).",
        ],
        answer: "Elsőrendű reakció, `k = 3,47 × 10⁻² s⁻¹`.",
      },
    ],
  },

  "kin-mech": {
    blocks: [
      {
        t: "h",
        text: "Párhuzamos reakciók és a versengő utak termékaránya (SN2 vs. E2)",
        ref: "MolVil_20 · 8. dia",
      },
      {
        t: "p",
        text: "A szerves kémiában rendkívül gyakori, hogy ugyanaz a kiindulási anyag (**A**) két különböző reakcióúton párhuzamosan két eltérő termékké (**X** és **Y**) alakul: `A → X` (`k₁` sebességi állandóval) és `A → Y` (`k₂` sebességi állandóval). A 8. dia egyenletei szerint az A fogyásának teljes sebessége a két út összege: `−d[A]/dt = k₁[A] + k₂[A] = (k₁ + k₂)[A]`, míg az X termék keletkezési sebessége `d[X]/dt = k₁[A]`, az Y terméké `d[Y]/dt = k₂[A]`. A két termék mennyiségének aránya minden időpillanatban a sebességi állandók arányával egyenlő:",
      },
      {
        t: "mono",
        lines: [
          "      k₁                    d[A]/dt = −(k₁ + k₂)[A]",
          "  A ────→ X                 d[X]/dt = k₁[A] ;   d[Y]/dt = k₂[A]",
          "    └───→ Y                 Termékarány:  [X] / [Y] = k₁ / k₂",
          "      k₂",
          "  Szerves kémiai példa (8. dia): alkil-klorid + OH⁻",
          "    SN2 út (k_SN2) → alkohol (R–OH)    vs.    E2 út (k_E2) → alkén (C=C)",
        ],
      },
      {
        t: "h",
        text: "A stacioner (stacionárius) állapot elve (Steady State Approximation)",
        ref: "MolVil_20 · 9–10. dia",
      },
      {
        t: "p",
        text: "Mi történik, ha egy reakció több egymást követő elemi lépésen és egy nagy energiájú, kis koncentrációjú **köztiterméken (intermedieren, `I`)** keresztül halad? A **9. dia** pontosan levezeti az `A ⇌ I + L` (`k₁` előre, `k₋₁` vissza) és `I + Nu → X` (`k₂`) kétlépéses mechanizmust arra az esetre, amikor a keletkezés lassú, az átalakulás pedig gyors (`k₁ ≪ k₋₁, k₂`). Mivel az `I` intermedier amint keletkezik, szinte azonnal el is reagál, koncentrációja végig kicsi és időben közel állandó marad: **`d[I]/dt ≈ 0`** — ez a **stacioner (stacionárius) állapot elve**.",
      },
      {
        t: "mono",
        lines: [
          "1. lépés (reverzibilis):   A  ⇌  I + L     (k₁ előre, k₋₁ vissza)",
          "2. lépés (termékképzés):   I + Nu  →  X    (k₂)",
          "",
          "Termék sebessége:  d[X]/dt = k₂ [I] [Nu]                                 (1)",
          "Stacioner feltétel: d[I]/dt = k₁[A] − k₋₁[I][L] − k₂[I][Nu] ≈ 0",
          "Ebből [I]:         [I] = k₁[A] / (k₋₁[L] + k₂[Nu])",
          "",
          "Behelyettesítve (1)-be:",
          "  d[X]/dt = (k₁ k₂ [A] [Nu]) / (k₋₁[L] + k₂[Nu]) = [ k₁ k₂ / (k₋₁([L]/[Nu]) + k₂) ] · [A]",
          "",
          "Határeset (ha k₋₁ ≪ k₂, vagy [Nu] nagy):   d[X]/dt = k₁ [A]   →  1. rendű kinetika!",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A **10. dia** fő tanulsága: **egy többlépéses reakció kinetikailag lehet elsőrendű (is)!** Ha az első, disszociációs lépés a lassú (`k₁`) és a nukleofil befogása gyors (`k₂ ≫ k₋₁`), akkor a bruttó sebességi egyenlet `d[X]/dt = k₁[A]` alakra egyszerűsödik, vagyis a nukleofil (`Nu`) koncentrációja teljesen kiesik! A 10. dia az **SN1 versus E1** versengést hozza példának: mindkét út ugyanazon a lassú karbokation-képződésen (`R–Cl ⇌ Cl⁻ + R⁺`) át megy, majd a gyors 2. lépésben ágazik el alkohol (`k₂_SN`) és alkén (`k₂_E1`) felé, így a termékarány **`[ROH]/[C=C] = k_SN1/k_E1 = k₂_SN / k₂_E1`**.",
      },
      {
        t: "h",
        text: "Aktivált komplex, átmeneti állapot (TS) és átmeneti szerkezet",
        ref: "MolVil_20 · 14. dia (Szerves ea · 196. dia)",
      },
      {
        t: "p",
        text: "A 14. dia pontos fogalmi különbséget tesz három, a hétköznapi nyelvben gyakran összemosott kifejezés között, amelyek mind az energiagörbe **maximumához** kapcsolódnak:",
      },
      {
        t: "table",
        caption: "A potenciális energiagörbe maximumához kapcsolódó három fogalom (MolVil_20 · 14. dia)",
        head: ["Fogalom", "Pontos definíció a 14. dia alapján", "Vibráció / rotáció szerepe"],
        rows: [
          ["Aktivált komplex", "Az atomok olyan (neutrális vagy töltött) elrendeződése a potenciális energiagörbe maximumán, amely leírja a reaktáns(ok) termék(ek)ké alakulását egy reakciólépés során.", "Tartalmazza a reakció körülményei között jellemző vibrációkat és rotációkat."],
          ["Átmeneti állapot (transition state, TS)", "Olyan hipotetikus termodinamikai állapot, amely egy adott reakciólépés energiaprofilja maximumának felel meg.", "Termodinamikai állapot (ΔG‡, ΔH‡, ΔS‡ rendelhető hozzá)."],
          ["Átmeneti szerkezet", "Olyan hipotetikus, statikus térbeli atomi elrendeződés az energiagörbe maximumán, amelyet rendszerint elméleti (kvantumkémiai) számításokból kapunk.", "A vibrációs és rotációs mozgások mellőzésével (statikusan) írja le az atomokat."],
        ],
      },
      {
        t: "h",
        text: "Köztitermék (intermedier) vs. átmeneti állapot, sebességmeghatározó lépés és Hammond-elv",
        ref: "MolVil_20 · 15. dia (Szerves ea · 197. dia)",
      },
      {
        t: "p",
        text: "A **15. dia** a **metán gyökös klórozásának** kétlépéses energiaprofilján mutatja be az intermedier, a sebességmeghatározó átmeneti állapot és a Hammond-elv kapcsolatát. A reakció során a `CH₄ + Cl·` kiindulási állapot az első, **magasabb energiájú átmeneti állapoton (`TS1`, *rate-limiting transition state*, `Ea = 17 kJ/mol`)** átjutva egy helyi **energiavölgybe** érkezik: ez a **`·CH₃ + HCl + Cl₂` köztitermék (intermedier)** (`ΔH° = +4 kJ/mol`, enyhén endoterm első lépés). Innen egy jóval alacsonyabb gáton (`TS2`, `Ea = 4 kJ/mol`) keresztül, erősen exoterm lépésben (`ΔH° = −109 kJ/mol`) jut el a `CH₃Cl + Cl·` végtermékhez (bruttó `ΔH° = −105 kJ/mol`).",
      },
      {
        t: "ul",
        items: [
          "**Köztitermék (intermedier)**: két átmeneti állapot közötti helyi **energiaminimumban** lévő valódi kémiai részecske (pl. metilgyök `·CH₃`, karbokation `R₃C⁺`). Véges élettartamú, valódi kémiai kötésekkel rendelkezik, és a 15. dia kiemelése szerint **elvileg mindig, gyakorlatban is sokszor izolálható** vagy spektroszkópiával kimutatható.",
          "**Átmeneti állapot (TS)**: a potenciális energiagörbe **lokális maximuma** (`‡` jelölés), ahol kötések részlegesen hasadnak és képződnek. Nincs élettartama (kb. egyetlen rezgésperiódus, ~10⁻¹³ s), **soha nem izolálható**.",
          "**Sebességmeghatározó lépés**: egy soros mechanizmusban a **legmagasabb energiájú átmeneti állapottal** (legnagyobb effektív aktiválási gáttal) rendelkező lépés (a metán klórozásánál az 1. lépés, `Ea = 17 kJ/mol`), mert ez jelenti a legszűkebb keresztmetszetet a teljes átalakulás sebességében.",
          "**Hammond-elv (15. dia)**: az egymást követő állapotokra igaz, hogy **amelyek energiája közelebb áll egymáshoz, azok szerkezete is jobban hasonlít**. Mivel a metán klórozásánál a `TS1` energiában sokkal közelebb áll a `·CH₃` köztitermékhez (`ΔH° = +4`), mint a kiindulási `CH₄`-hez, a `TS1` szerkezete már erősen gyökszerű (késői, termék-/intermedier-szerű TS); a `TS2` viszont exoterm lépés csúcsa, ezért korai, reaktáns-/intermedier-szerű!",
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A vizsgán az egyik leggyakoribb bukási ok az **intermedier** és a **TS** összekeverése: az intermedier **VÖLGY (minimum, izolálható)**, a TS **CSÚCS (maximum, nem izolálható)**. Szintén ne keverd össze a 'magasabb TS' és a 'nagyobb lokális Ea' fogalmát: egy többlépéses reakció bruttó sebességét a kiindulási állapothoz mérve **legmagasabban fekvő TS csúcs** korlátozza!",
      },
      {
        t: "h",
        text: "Elemi reakció, összefüggő (összehangolt) és egyidejű reakciólépés",
        ref: "MolVil_20 · 17. dia (Szerves ea · 198. dia)",
      },
      {
        t: "p",
        text: "A **17. dia** három mechanisztikai definíciót rögzít, amelyeket különösen az `SN2` és `E2` koncertált mechanizmusoknál alkalmazunk:",
      },
      {
        t: "ul",
        items: [
          "**Elemi reakció**: egy komplex reakcióséma egyetlen lépése, amelyben **nincsenek intermedierek**, és pontosan **egyetlen átmeneti állapoton** keresztül játszódik le.",
          "**Összefüggő (összehangolt / concerted) változások**: azok a kötésváltozások (bontás és képzés), amelyek **ugyanazon elemi reakciólépés** során játszódnak le. Lehetnek, de **nem feltétlenül egyidejűek** (pl. egy aszinkron `E2` vagy `SN2` lépésben az egyik kötés kissé előrébb járhat a másiknál).",
          "**Egyidejű (synchronous) változások**: az egy reakciólépés során **pontosan időben ugyanakkor** (azonos mértékben) lezajló kötésváltozások — ezek szükségszerűen összefüggőek is.",
        ],
      },
      {
        t: "h",
        text: "Kinetikai vs. termodinamikai kontroll versengő reakcióutaknál",
        ref: "MolVil_20 · 8. és 15. dia",
      },
      {
        t: "p",
        text: "Ha egy reaktáns (vagy közös intermedier) két különböző termékké alakulhat — ahol a **kinetikus termék (K)** kisebb aktiválási energiájú (`Ea,K < Ea,T`), tehát gyorsabban képződik, viszont a **termodinamikai termék (T)** alacsonyabb szabadentalpiájú (`ΔG°_T < ΔG°_K`), tehát stabilabb —, a hőmérséklet és a reakcióidő megválasztásával eldönthetjük, melyik domináljon:",
      },
      {
        t: "ul",
        items: [
          "**Kinetikai kontroll**: alacsony hőmérsékleten és rövid reakcióidőnél a reakció **irreverzibilis** (a termékek nem tudják átlépni a magas vissza-aktiválási gátat). A gyorsabban képződő, alacsonyabb `Ea`-jú **kinetikus termék** fagy be nagy többségben.",
          "**Termodinamikai kontroll**: magasabb hőmérsékleten és hosszabb reakcióidőnél a folyamat **reverzibilis** (dinamikus egyensúly alakul ki a termékek és a közös intermedier/reaktáns között). A rendszer végül a legmélyebb szabadentalpia-völgyben, a stabilabb **termodinamikai terméknél** halmozódik fel.",
        ],
      },
      {
        t: "example",
        title: "Mintafeladat 1: Gyors előegyensúly + lassú bimolekuláris lépés → komplex sebességi törvény",
        steps: [
          "Tekintsünk egy kétlépéses mechanizmust: 1. lépés gyors reverzibilis előegyensúly `A + B ⇌ I` (`k₁`, `k₋₁`, egyensúlyi állandó `K = k₁/k₋₁ = [I]/([A][B])`); 2. lépés lassú, sebességmeghatározó bimolekuláris reakció `I + C → P` (`k₂`).",
          "A termék keletkezési sebessége: `v = d[P]/dt = k₂ · [I] · [C]`.",
          "Mivel az `I` köztitermék koncentrációja nem mérhető közvetlenül, az előegyensúlyból kifejezzük: `[I] = K · [A] · [B]`.",
          "Behelyettesítve a sebességi egyenletbe: `v = k₂ · K · [A] · [B] · [C] = k_eff · [A][B][C]`.",
          "Megjegyzés: ha az előegyensúly `A ⇌ 2 I` (disszociáció), akkor `[I] = √(K·[A])`, így a sebességi egyenlet **törtrendű** lesz: `v = k₂·√K · [A]^(1/2) · [C]`!",
        ],
        answer: "Egy gyors előegyensúly egy bimolekuláris lépés előtt harmadrendű (`k_eff[A][B][C]`) vagy akár törtrendű (`[A]^(1/2)`) bruttó sebességi törvényhez vezethet.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: A Hammond-elv alkalmazása az SN1 reakcióra",
        steps: [
          "Az `SN1` első lépése (`R₃C–Br → R₃C⁺ + Br⁻`) erősen **endoterm** (a síkalkatú karbokation intermedier sokkal magasabb energiájú a kiindulási alkil-bromidnál).",
          "A Hammond-elv szerint a `TS1` átmeneti állapot energiában a karbokation intermedierhez áll közel, ezért szerkezete is **karbokation-szerű** (a `C–Br` kötés már majdnem teljesen elszakadt, a szénatom közel planáris és erős `δ+` töltést hordoz).",
          "Fizikai következmény: minden olyan szubsztituens, amely stabilizálja a karbokationt (pl. tercier `R₃C⁺` hiperkonjugációval), szinte ugyanannyival csökkenti a `TS1` energiáját is → ezért sokkal gyorsabb a tercier alkil-halogenidek `SN1` reakciója a szekundereknél!",
        ],
        answer: "Endoterm karbokation-képződésnél a TS1 intermedier-szerű, ezért a karbokation stabilitása közvetlenül megszabja a reakció sebességét.",
      },
    ],
  },

  "kin-arrhenius": {
    blocks: [
      {
        t: "h",
        text: "A reakciósebesség hőmérsékletfüggése és az Arrhenius-egyenlet",
        ref: "MolVil_20 · 11–12. dia (Szerves ea · 194. dia)",
      },
      {
        t: "p",
        text: "Kísérleti tapasztalat, hogy a homogén kémiai reakciók sebessége a hőmérséklet emelésével meredeken nő (sok szerves reakció sebessége +10 °C melegítésre megkétszereződik-megháromszorozódik). Ezt az exponenciális függést írja le az **Arrhenius-egyenlet** (11–12. dia), amely exponenciális, tízes logaritmusú és természetes logaritmusú alakban is használatos:",
      },
      {
        t: "mono",
        lines: [
          "Exponenciális alak:        k = A · e^(−Ea / (R·T))",
          "Tízes logaritmus (11. dia): lg k = lg A − Ea / (2,3 · R · T)      (12)",
          "Linearizált alak (12. dia): ln k = (−Ea / R) · (1 / T) + ln A",
          "",
          "Grafikus meghatározás:  ln k  vs.  1/T  →  egyenes!",
          "  y-tengelymetszet = ln A       meredekség = −Ea / R  →  Ea = −meredekség · R",
        ],
      },
      {
        t: "ul",
        items: [
          "**`k`**: a reakció sebességi együtthatója (állandója) adott `T` Kelvin-hőmérsékleten.",
          "**`A` (preexponenciális tényező)**: az egységnyi idő alatti ütközések gyakoriságát és a kedvező térbeli irányítottság (sztérikus faktor) valószínűségét fejezi ki.",
          "**`Ea` (aktiválási energia, J/mol vagy kJ/mol)**: az a minimális küszöbenergia, amelyet a reagáló részecskéknek el kell érniük a sikeres átalakuláshoz (`Ea = E(TS) − E(reaktánsok)`).",
          "**`e^(−Ea/RT)`**: azoknak az ütközéseknek (molekuláknak) a hányada, amelyek energiája legalább eléri az `Ea` küszöböt (`R = 8,314 J/(mol·K)`).",
          "**Érvényességi korlátok (11. dia)**: a (12) összefüggés csak **szűk hőmérséklet-intervallumban** pontos (mert tág tartományban `A` és `Ea` maga is enyhén függhet `T`-től), és csak akkor érvényes, ha a folyamat **egyszerű és termikus aktiválású** (nem pl. fotokémiai vagy összetett többcsatornás reakció).",
        ],
      },
      {
        t: "h",
        text: "Aktiválási energia és a Maxwell–Boltzmann energiaeloszlás",
        ref: "MolVil_20 · 13. dia (Szerves ea · 195. dia)",
      },
      {
        t: "p",
        text: "A **13. dia** két egymás melletti ábrán köti össze a mikroszkopikus energiaprofilt (`A + B → C + D`, `Ea` gát és `ΔH°` reakcióentalpia) a molekulák termikus energiaeloszlásával (**Maxwell–Boltzmann eloszlás**). Az eloszlásgörbe két hőmérsékletet hasonlít össze: szobahőmérséklet (**300 K**) és forrásban lévő víz (**100 °C = 373 K**). Az ábrán három energiaküszöb szerepel: `4 kJ/mol (1 kcal/mol)`, `40 kJ/mol (10 kcal/mol)` és `80 kJ/mol (19 kcal/mol)`.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért gyorsul drámaian a reakció hőmérséklet-emelésre, holott 300 K-ről 310 K-re az ütközési frekvencia alig ~2%-kal nő? A Maxwell–Boltzmann görbe **magas energiájú farokrészében** (pl. `Ea = 80 kJ/mol` felett) a 300 K-es görbe alatti terület elenyésző, míg a 373 K-es laposabb, jobbra tolódott görbe alatti terület **több nagyságrenddel nagyobb**! Tehát nem az ütközések száma, hanem a **küszöbenergiát (`Ea`) meghaladó energiájú molekulák hányada** ugrik meg exponenciálisan.",
      },
      {
        t: "h",
        text: "Az átmeneti állapot elmélete (Eyring-egyenlet)",
        ref: "MolVil_20 · 16. dia",
      },
      {
        t: "p",
        text: "Míg az Arrhenius-egyenlet tapasztalati formula, a **16. dia** bemutatja a mélyebb elméleti leírást, az **átmeneti állapot elméletét (Eyring-egyenlet)**, amely a `k` sebességi állandót közvetlenül az aktiválási szabadentalpiával (`ΔG‡ = ΔH‡ − TΔS‡`) kapcsolja össze:",
      },
      {
        t: "mono",
        lines: [
          "Eyring-egyenlet:   k = (R·T / (N·h)) · e^(−ΔG‡ / (R·T)),    ahol ΔG‡ = ΔH‡ − T·ΔS‡",
          "                   (N = Avogadro-szám, h = Planck-állandó)",
          "",
          "Linearizálva:      ln(k / T) = −(ΔH‡ / R) · (1 / T) + ΔS‡ / R + ln(R / (N·h))",
          "",
          "Eyring-grafikon:   ln(k / T)  vs.  1 / T  →  egyenes!",
          "  meredekség = −ΔH‡ / R  →  aktiválási entalpia (ΔH‡)",
          "  tengelymetszet = ΔS‡ / R + konst.  →  aktiválási entrópia (ΔS‡)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Mit árul el a `ΔS‡` aktiválási entrópia a mechanizmusról? Egy bimolekuláris `SN2` lépésben két szabad részecske egyetlen rendezett átmeneti állapotba kényszerül (`ΔS‡ < 0`, entrópia csökken), míg egy unimolekuláris `SN1` disszociációban egy molekula két részre kezd szétesni (`ΔS‡ > 0`, rendezetlenség nő). Így az Eyring-ábrázolás közvetlen mechanisztikai bizonyítékot ad!",
      },
      {
        t: "h",
        text: "Katalízis és a kinetika–termodinamika határvonala",
        ref: "MolVil_20 · 13. és 18. dia",
      },
      {
        t: "p",
        text: "A **katalizátor** (és a biológiai rendszerekben az **enzim**) olyan anyag, amely részt vesz a reakciómechanizmusban, de a folyamat végén kémiailag változatlanul regenerálódik. Működésének lényege, hogy egy **új, alacsonyabb aktiválási energiájú (`Ea,kat < Ea`) reakcióutat** nyit meg (stabilizálja az átmeneti állapotot). Mivel a `k` exponenciálisan függ `Ea`-tól, már néhány `kJ/mol`-os gátcsökkenés is sokszoros sebességnövekedést okoz.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Örök vizsgacsapda: a katalizátor **CSAK az aktiválási energiát (`Ea` / `ΔG‡`) csökkenti**, de **SOHA nem változtatja meg a reakció szabadentalpia-változását (`ΔG°`), reakcióhőjét (`ΔH°`) vagy egyensúlyi állandóját (`K_eq`)**! Pontosan azonos arányban gyorsítja az oda- és a visszairányú reakciót, tehát csupán gyorsabban állítja be ugyanazt a termodinamikai egyensúlyt.",
      },
      {
        t: "h",
        text: "Reakciók szabadentalpia-változása (ΔG, ΔG°') és az egyensúlyi állandó",
        ref: "MolVil_20 · 18. dia (Szerves ea · 199. dia)",
      },
      {
        t: "p",
        text: "A **18. dia** a kinetikától a termodinamikai hajtóerő felé lép tovább. Egy általános `A + B ⇌ C + D` reakció aktuális szabadentalpia-változása: **`ΔG = ΔG° + R·T·ln(([C][D])/([A][B]))`**. Ahol `ΔG°` a standard szabadentalpia-változás (minden komponens koncentrációja egységnyi, `1 mol/dm³`). A biokémiában a **`ΔG°'`** jelölést használjuk: itt további feltétel a **`pH = 7`**, és a `H⁺` valamint a `H₂O` aktivitását egységnyinek vesszük. Egyensúlyban nettó átalakulás nem történik (`ΔG = 0`), így:",
      },
      {
        t: "mono",
        lines: [
          "Egyensúlyban (ΔG = 0):   K'_eq = [C]_eq[D]_eq / ([A]_eq[B]_eq)",
          "  ΔG°' = −R·T·ln K'_eq = −2,303 · R·T · log₁₀ K'_eq",
          "  K'_eq = 10^(−ΔG°' / (2,303 · R · T))       (298 K-en: 2,303·RT ≈ 1,36 kcal/mol ≈ 5,70 kJ/mol)",
        ],
      },
      {
        t: "h",
        text: "Pillanatnyi koncentrációk és az ATP-kapcsolás biokémiai csodája",
        ref: "MolVil_20 · 19–20. dia (Szerves ea · 200–201. dia)",
      },
      {
        t: "p",
        text: "A **19. és 20. dia** két számszerű biokémiai példával bizonyítja, hogyan hajt végre az élő sejt olyan reakciókat is, amelyek standard körülmények között (`ΔG°' > 0`) nem mennének végbe spontán:",
      },
      {
        t: "table",
        caption: "A MolVil_20 19–20. diájának két kulcspéldája (298 K, pH = 7)",
        head: ["Példa (dia)", "Standard érték (ΔG°' és K'_eq)", "Sejtbeli állapot / kapcsolás", "Eredmény"],
        rows: [
          ["Triózfoszfát-izomeráz: DHAP ⇌ GAP (19. dia)", "K_eq = [GAP]/[DHAP] = 0,0475 → ΔG°' = +1,80 kcal/mol (+7,53 kJ/mol)", "Pillanatnyi koncentrációk: [DHAP] = 2×10⁻⁴ M, [GAP] = 3×10⁻⁶ M", "ΔG = +1,80 − 2,49 = −0,69 kcal/mol (−2,89 kJ/mol) → spontán megy DHAP → GAP!"],
          ["ATP-kapcsolás: A ⇌ B (20. dia)", "Önmagában: ΔG°' = +4,0 kcal/mol (+13 kJ/mol), K'_eq = 1,15×10⁻³", "Kapcsolva ATP + H₂O ⇌ ADP + Pi (−7,3 kcal/mol = −30,5 kJ/mol) és [ATP]/([ADP][Pi]) ≈ 500", "Bruttó ΔG°' = −3,3 kcal/mol (−13,8 kJ/mol); [B]_eq/[A]_eq = 2,67×10² × 500 = 1,34×10⁵ (~8 nagyságrendes növekedés!)"],
        ],
      },
      {
        t: "example",
        title: "Mintafeladat 1: Aktiválási energia (Ea) számítása két hőmérsékleten mért k értékből",
        steps: [
          "Egy reakció sebességi állandója `T₁ = 300 K`-en `k₁ = 1,0 × 10⁻³ s⁻¹`, míg `T₂ = 310 K`-en `k₂ = 2,0 × 10⁻³ s⁻¹` (tehát +10 K-re pontosan megduplázódott).",
          "Írjuk fel a két hőmérsékletre a linearizált Arrhenius-egyenletet és vonjuk ki egymásból: `ln(k₂ / k₁) = (Ea / R) · (1/T₁ − 1/T₂)`.",
          "Behelyettesítve: `ln(2) = 0,693 = (Ea / 8,314) · (1/300 − 1/310) = (Ea / 8,314) · (10 / 93000)`.",
          "Rendezve: `Ea = 0,693 × 8,314 × 9300 = 53 580 J/mol ≈ 53,6 kJ/mol`.",
        ],
        answer: "Ahhoz, hogy egy reakció sebessége 300 K körül +10 °C-ra megduplázódjon, kb. `Ea ≈ 53,6 kJ/mol` aktiválási energia szükséges.",
      },
      {
        t: "example",
        title: "Mintafeladat 2: Az ATP-kapcsolás 8 nagyságrendes hatásának levezetése (MolVil_20 · 20. dia)",
        steps: [
          "Kiindulási kedvezőtlen reakció (`A ⇌ B`): `ΔG°' = +4,0 kcal/mol`, amiből `K'_eq = 10^(−4,0 / 1,36) = 1,15 × 10⁻³` (a B alig 0,1%-ban keletkezne).",
          "ATP hidrolízis (`ATP + H₂O ⇌ ADP + Pi`): `ΔG°' = −7,3 kcal/mol (−30,5 kJ/mol)`.",
          "Összeadva a két reakciót (`A + ATP + H₂O ⇌ B + ADP + Pi + H⁺`): a szabadentalpiák additívak → `ΔG°'_bruttó = +4,0 − 7,3 = −3,3 kcal/mol (−13,8 kJ/mol)`.",
          "Új egyensúlyi állandó: `K'_eq,bruttó = 10^(+3,3 / 1,36) = 2,67 × 10²` (ez önmagában több mint 2×10⁵-szeres javulás).",
          "Mivel a sejt anyagcseréje aktívan `[ATP]/([ADP][Pi]) ≈ 500` arányt tart fenn, a termék/reaktáns arány: `[B]_eq / [A]_eq = 2,67 × 10² × 500 = 1,34 × 10⁵`.",
          "Összehasonlítás: `1,34 × 10⁵ / (1,15 × 10⁻³) ≈ 1,16 × 10⁸`, vagyis **~8 nagyságrenddel** nőtt a konverzió hatékonysága!",
        ],
        answer: "Az ATP-kapcsolás és a sejt magas `[ATP]/([ADP][Pi])` aránya együtt ~8 nagyságrenddel tolja el az `A → B` átalakulást.",
      },
    ],
  },
};
