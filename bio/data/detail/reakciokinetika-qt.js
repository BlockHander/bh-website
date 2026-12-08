// Slide-level detail layer for module: reakciokinetika (questions q-098..q-111)
export const REAKCIOKINETIKA_QUESTIONS = {
  "q-098": {
    blocks: [
      {
        t: "p",
        text: "Homogén, állandó térfogaton és állandó hőmérsékleten lejátszódó reakcióban (köztitermékek felhalmozódása nélkül) a **reakciósebességet (`v`)** a komponensek koncentrációjának időegységre jutó változásával definiáljuk, a sztöchiometriai együtthatókkal normálva (MolVil_20 · 3. dia). Az `A + B ⇌ 2 C` reakcióban minden egyes elfogyó `A` és `B` molekulára pontosan **kettő** `C` molekula keletkezik, ezért a `d[C]/dt` értékét el kell osztani `2`-vel, hogy a sebesség ne függjön attól, melyik anyag koncentrációját mérjük:",
      },
      {
        t: "mono",
        lines: [
          "Reakció:   A + B  ⇌  2 C      (νA = 1, νB = 1, νC = 2)",
          "",
          "Sebesség:  v = − d[A]/dt = − d[B]/dt = + (1/2) · d[C]/dt     [mol · dm⁻³ · s⁻¹]",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért szerepel **negatív előjel** a reaktánsok (`A`, `B`) időbeli deriváltja előtt? Az előre irányuló reakció során a kiindulási anyagok elfogynak, így koncentrációjuk csökken az idővel, vagyis `d[A]/dt < 0` és `d[B]/dt < 0`. A negatív előjel (`−d[A]/dt`) biztosítja, hogy a reakciósebesség fizikailag értelmes, **pozitív mennyiség** legyen, és pontosan megegyezzen a termékek pozitív, normált keletkezési sebességével (`+(1/2)·d[C]/dt`).",
      },
    ],
  },
  "q-099": {
    blocks: [
      {
        t: "p",
        text: "Az egyszerű kinetikai rendek megkülönböztetésének leggyakoribb kísérleti módszere a **grafikus linearizálás** (MolVil_20 · 5–7. dia): a mért koncentráció–idő adatokból olyan függvényt ábrázolunk az idő (`t`) ellenében, amely az adott rendűség integrált sebességi törvénye szerint **egyenest** ad. Az elsőrendű és másodrendű (`v = k[A]²`) reakciók pontos összevetése:",
      },
      {
        t: "table",
        head: ["Jellemző", "Elsőrendű reakció (v = k[A])", "Másodrendű reakció (v = k[A]²)"],
        rows: [
          ["Időbeli lefolyás [A](t)", "Exponenciális csökkenés: [A](t) = [A₀]·e^(−kt)", "Lassabb hiperbolikus csökkenés: [A](t) = [A₀] / (1 + k[A₀]t)"],
          ["Linearizált integrált egyenlet", "ln[A] = ln[A₀] − k·t   (vagy ln([A₀]/[A]) = kt)", "1/[A] = 1/[A₀] + k·t   (vagy 1/[A] − 1/[A₀] = kt)"],
          ["Melyik függvény ad egyenest t ellenében?", "ln[A] vs. t  (meredekség: tg α = −k)", "1/[A] vs. t  (meredekség: tg α = +k)"],
          ["Felezési idő (t₁/₂)", "t₁/₂ = ln 2 / k ≈ 0,693 / k  (állandó!)", "t₁/₂ = 1 / (k·[A₀])  (nő, ahogy [A] csökken!)"],
          ["k mértékegysége", "s⁻¹", "dm³ · mol⁻¹ · s⁻¹"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Vigyázz a meredekség előjelére: `ln[A]` vs. `t` **csökkenő** egyenes (`meredekség = −k`), míg `1/[A]` vs. `t` **emelkedő** egyenes (`meredekség = +k`). Ha `ln([A₀]/[A])`-t ábrázolsz `t` ellenében, az természetesen origón átmenő, `+k` meredekségű emelkedő egyenes.",
      },
    ],
  },
  "q-100": {
    blocks: [
      {
        t: "p",
        text: "Az **SN2** (*szubsztitúció, nukleofil, bimolekuláris*) reakció egyetlen **elemi (összehangolt / koncertált)** lépésben játszódik le, köztitermék nélkül. A nukleofil pontosan `180°`-os szögből, a távozó csoporttal ellentétes oldalról (hátoldali támadás) közelíti meg az `sp³` szénatomot, miközben a távozó csoport leszakad (Walden-féle konfiguráció-inverzió). Klasszikus példa a metil-bromid vagy primer alkil-klorid reakciója hidroxidionnal (MolVil_20 · 8. dia):",
      },
      {
        t: "mono",
        lines: [
          "Reakcióegyenlet:    CH₃–Br  +  OH⁻   →   CH₃–OH  +  Br⁻",
          "Átmeneti állapot:   [ HO ··· CH₃ ··· Br ]⁻‡   (pentakoordinált TS, nincs intermedier)",
          "Sebességi egyenlet: v = k · [CH₃Br] · [OH⁻]",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Mivel a reakció egyetlen bimolekuláris elemi lépés, amelynek átmeneti állapotában mind a szubsztrát (`CH₃Br`), mind a nukleofil (`OH⁻`) részt vesz, a sebességi egyenletben mindkét reaktáns első hatványon szerepel: a reakció szubsztrátra 1., nukleofilra 1., **bruttó másodrendű**. Ha bármelyik koncentrációját megduplázzuk, a sebesség megduplázódik; ha mindkettőt megduplázzuk, a sebesség megnégyszereződik.",
      },
    ],
  },
  "q-101": {
    blocks: [
      {
        t: "p",
        text: "Az **SN1** (*szubsztitúció, nukleofil, unimolekuláris*) reakció kétlépéses mechanizmussal, síkalkatú **karbokation köztiterméken (intermedieren)** keresztül játszódik le (MolVil_20 · 9–10. dia). Klasszikus példa a terc-butil-bromid (vagy terc-butil-klorid) vízben vagy alkoholban végbemenő szolvolízise:",
      },
      {
        t: "mono",
        lines: [
          "Bruttó reakció:       (CH₃)₃C–Br  +  2 H₂O   →   (CH₃)₃C–OH  +  H₃O⁺  +  Br⁻",
          "",
          "1. lépés (lassú, RDS): (CH₃)₃C–Br   ⇌   (CH₃)₃C⁺  +  Br⁻       (k₁, unimolekuláris)",
          "2. lépés (gyors):      (CH₃)₃C⁺ + H₂O → (CH₃)₃C–OH₂⁺  →  (CH₃)₃C–OH + H₃O⁺",
          "",
          "Sebességi egyenlet:    v = k · [(CH₃)₃CBr]",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért **elsőrendű** a reakció, holott két anyag reagál? A stacionárius állapot elve (MolVil_20 · 9–10. dia) megmutatja, hogy mivel az első, disszociációs lépés a lassú, **sebességmeghatározó lépés** (`k₁ ≪ k₂`), a nukleofil (`H₂O` vagy `OH⁻`) csak a már kialakult karbokationt fogja be a második, gyors lépésben. Ezért a nukleofil koncentrációja **nem jelenik meg** a bruttó sebességi egyenletben (rá nézve 0. rendű) — ez a legfontosabb bizonyíték arra, hogy egy többlépéses reakció is lehet kinetikailag elsőrendű!",
      },
    ],
  },
  "q-102": {
    blocks: [
      {
        t: "p",
        text: "A bruttó sztöchiometriai egyenlet kizárólag az anyagmérleget (a kiindulási anyagokat és a végtermékeket) adja meg, de elrejti, hogy molekuláris szinten milyen úton történik az átalakulás. A **reakciómechanizmus** a reakciót felépítő, egymás után (**sorosan**) vagy egymás mellett (**párhuzamosan**) lejátszódó **elemi reakciólépések** részletes sorozata, amely pontosan megadja a részfolyamatokat, a fennálló egyensúlyokat, a keletkező **köztitermékeket (intermediereket)** és az **átmeneti állapotokat** (MolVil_20 · 2. dia).",
      },
      {
        t: "ul",
        items: [
          "**1. cél (leíró/kvantitatív)**: a reakció sebességének kísérleti meghatározása és az időbeli lefolyást leíró **izoterm bruttó sebességi egyenlet** (`v = k·[A]^rA·[B]^rB...`) felállítása, valamint a hőmérsékletfüggés (`Ea`, `A`) megmérése.",
          "**2. cél (mechanisztikai)**: a koncentráció–idő görbékből, a kísérleti részrendekből, az esetleges köztitermékek azonosításából (pl. spektroszkópiával vagy csapdázással) és az aktiválási paraméterekből (`ΔH‡`, `ΔS‡`) a **reakciómechanizmus felderítése** és az összeférhetetlen alternatív mechanizmusok kizárása.",
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "Fontos tudományelméleti pont: a kinetikai mérések egy mechanizmust **cáfolni (kizárni)** teljes bizonyossággal tudnak (pl. ha egy javasolt mechanizmus 2. rendet jósol, de a mérés 1. rendet ad), viszont önmagukban csak *alátámasztják* a javasolt mechanizmust — ezért egészítik ki őket sztereokémiai (pl. racemizáció vs. inverzió) és izotópjelöléses vizsgálatokkal.",
      },
    ],
  },
  "q-103": {
    blocks: [
      {
        t: "p",
        text: "A **reakcióintermedier (köztitermék)** egy többlépéses reakció két egymást követő elemi lépése között keletkező, majd a következő lépésben elreagáló kémiai részecske (pl. karbokation `R₃C⁺` az SN1-ben, metilgyök `·CH₃` a metán klórozásánál, MolVil_20 · 15. dia). A potenciális energiagörbén az intermedier egy **lokális energiaminimumban (völgyben)** helyezkedik el, így véges élettartamú és elvileg mindig (gyakorlatban is sokszor, megfelelő alacsony hőmérsékletű vagy spektroszkópiai technikákkal) kimutatható, illetve izolálható.",
      },
      {
        t: "table",
        head: ["Tulajdonság", "Köztitermék (intermedier)", "Átmeneti állapot (TS)"],
        rows: [
          ["Helye az energiaprofilon", "Lokális minimum (energiavölgy)", "Lokális maximum (energiacsúcs, ‡)"],
          ["Kémiai kötések", "Teljes, jól definiált kötések (valódi molekula/ion/gyök)", "Részlegesen hasadó és részlegesen képződő kötések"],
          ["Élettartam", "Véges (mérhető, ns–óra skála)", "Gyakorlatilag nulla (~10⁻¹³ s, egy rezgésperiódus)"],
          ["Izolálhatóság", "Elvileg mindig, sokszor gyakorlatban is izolálható", "Soha nem izolálható"],
          ["Példa (MolVil_20 · 15. dia)", "·CH₃ metilgyök (+ HCl) a metán klórozásánál", "[H₃C···H···Cl]·‡ aktivált komplex"],
        ],
      },
    ],
  },
  "q-104": {
    blocks: [
      {
        t: "p",
        text: "Ha egy reakció több, sorosan egymás után következő elemi lépésen át halad a kiindulási anyagoktól a termékekig, az összsebességet a lánc **leglassabb lépése**, az ún. **sebességmeghatározó lépés** (*rate-determining / rate-limiting step*) szabja meg. Az analógia egy többsávos autópálya útszűkülete vagy több hegyi hágó közül a legmagasabb hágó: hiába gyorsak az előtte vagy utána következő szakaszok, a teljes átbocsátóképességet a legszűkebb keresztmetszet korlátozza.",
      },
      {
        t: "callout",
        kind: "why",
        text: "Miért a **legmagasabb energiájú átmeneti állapottal** rendelkező lépés a sebességmeghatározó? Az Arrhenius-egyenlet (`k = A·e^(−Ea/RT)`) és az Eyring-egyenlet (`k ∝ e^(−ΔG‡/RT)`) szerint a sebességi állandó **exponenciálisan** csökken a gát magasságával. A kiindulási állapothoz mérve legmagasabban fekvő átmeneti állapot (`TS`) csúcsán jut át egységnyi idő alatt a legkevesebb molekula. A metán klórozásánál (MolVil_20 · 15. dia) az 1. lépés (`Ea = 17 kJ/mol`) csúcsa jóval magasabb a 2. lépésénél (`Ea = 4 kJ/mol`), ezért az 1. lépés a *rate-limiting* lépés. Az SN1-ben a karbokation-képződés (`TS1`) a legmagasabb csúcs, ezért az utána következő gyors nukleofil-támadás koncentrációja ki is esik a bruttó sebességi egyenletből.",
      },
    ],
  },
  "q-105": {
    blocks: [
      {
        t: "p",
        text: "A **molekularitás** kizárólag **egyetlen elemi reakciólépésre** értelmezhető fogalom: megadja, hány részecske (molekula, ion, gyök) vesz részt közvetlenül az adott elemi lépés átmeneti állapotában (MolVil_20 · 4. dia). **Unimolekuláris** lépésben 1 részecske bomlik vagy izomerizálódik (`A → I + L`, `v = k[A]`), **bimolekuláris** lépésben 2 részecske ütközik (`A + B → X`, `v = k[A][B]`). (Trimolekuláris lépés rendkívül ritka a három részecske egyidejű ütközésének elenyésző valószínűsége miatt.)",
      },
      {
        t: "p",
        text: "Hogyan vezethet egy **gyors reverzibilis előegyensúly** egy **bimolekuláris lépés előtt** komplex (harmadrendű vagy törtrendű) bruttó sebességi egyenlethez? Vezessük le a két klasszikus esetet (MolVil_20 · 9. dia stacionárius/előegyensúlyi gondolatmenete alapján):",
      },
      {
        t: "mono",
        lines: [
          "1. eset (asszociációs előegyensúly → harmadrendű kinetika):",
          "  Gyors egyensúly:      A + B  ⇌  I     (K = [I] / ([A][B])  ⇒  [I] = K[A][B])",
          "  Lassú bimolekuláris:  I + C  →  P     (v = k₂ [I] [C])",
          "  Bruttó sebesség:      v = k₂ · K · [A] · [B] · [C] = k_eff · [A][B][C]  (3. rendű!)",
          "",
          "2. eset (disszociációs előegyensúly → törtrendű kinetika):",
          "  Gyors egyensúly:      A₂  ⇌  2 A·     (K = [A·]² / [A₂]  ⇒  [A·] = √(K · [A₂]))",
          "  Lassú bimolekuláris:  A· + B  →  P    (v = k₂ [A·] [B])",
          "  Bruttó sebesség:      v = k₂·√K · [A₂]^(1/2) · [B]                      (1,5-ed rendű!)",
        ],
      },
    ],
  },
  "q-106": {
    blocks: [
      {
        t: "p",
        text: "Az **Arrhenius-egyenlet** a reakciósebességi állandó (`k`) hőmérsékletfüggését írja le egyszerű, termikus aktiválású reakciókra (MolVil_20 · 11–12. dia): `k = A · e^(−Ea / (R·T))`, illetve logaritmizálva `ln k = ln A − (Ea / R) · (1 / T)` (tízes logaritmussal: `lg k = lg A − Ea / (2,3·RT)`). Az egyenlet minden egyes tagjának világos fizikai jelentése van:",
      },
      {
        t: "table",
        head: ["Tag", "Neve és mértékegysége", "Fizikai tartalma / információja"],
        rows: [
          ["k", "Sebességi együttható (állandó)", "Adott T hőmérsékleten jellemzi a reakció fajlagos sebességét (mértékegysége a rendtől függ)."],
          ["A", "Preexponenciális (frekvencia-) tényező", "Az egységnyi idő alatti ütközések gyakoriságát és a sikeres térbeli orientáció (sztérikus faktor) valószínűségét egyesíti."],
          ["Ea", "Aktiválási energia (J/mol vagy kJ/mol)", "A sikeres átalakuláshoz szükséges minimális küszöbenergia (E(TS) − E(reaktánsok))."],
          ["R és T", "Egyetemes gázállandó és abszolút hőmérséklet", "R = 8,314 J/(mol·K); T mindig Kelvinben (K = °C + 273,15)."],
          ["e^(−Ea/RT)", "Boltzmann-faktor (0 és 1 közötti arányszám)", "Az ütköző molekulák azon hányada, amelyek termikus energiája legalább eléri az Ea küszöböt."],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "A 11. dia külön kiemeli az érvényességi korlátot: az Arrhenius-egyenlet csak **szűk hőmérséklet-intervallumban** pontos (mert `A` és `Ea` maga is enyhén hőmérsékletfüggő), és csak **egyszerű, termikus aktiválású** folyamatokra érvényes.",
      },
    ],
  },
  "q-107": {
    blocks: [
      {
        t: "p",
        text: "Az **aktiválási energia (`Ea`)** az a minimális küszöbenergia (mólnyi mennyiségre vonatkoztatva, `kJ/mol` vagy `J/mol`), amellyel a reagáló részecskéknek rendelkezniük kell ahhoz, hogy ütközésük eredményes legyen és a kémiai kötések átrendeződése elinduljon. Az energiaprofilon az `Ea` pontosan az **átmeneti állapot (TS)** és a **kiindulási anyagok (reaktánsok)** energiaszintjének különbsége (`Ea = E(TS) − E(reaktánsok)`, MolVil_20 · 13. dia).",
      },
      {
        t: "ul",
        items: [
          "**Szerepe**: (1) megszabja a reakció sebességének nagyságrendjét (kisebb `Ea` → exponenciálisan nagyobb `k` és gyorsabb reakció; a katalizátor éppen `Ea`-t csökkenti); (2) megszabja a reakció **hőmérséklet-érzékenységét** (nagyobb `Ea`-jú reakció sebessége meredekebben nő melegítésre).",
          "**Kísérleti meghatározása (MolVil_20 · 12. dia)**: több különböző `T` (Kelvin) hőmérsékleten megmérjük a `k` sebességi állandót, majd elkészítjük az **Arrhenius-grafikont**, vagyis `ln k` értékét ábrázoljuk `1/T` függvényében (`ln k = (−Ea/R)·(1/T) + ln A`). A pontokra illesztett egyenes negatív meredeksége `m = −Ea/R`, amiből **`Ea = −m · R`** (tengelymetszetből pedig `ln A` nyerhető).",
        ],
      },
      {
        t: "callout",
        kind: "tip",
        text: "Két hőmérsékleten (`T₁, T₂`) mért `k₁, k₂` értékekből grafikon nélkül is számítható: `ln(k₂/k₁) = (Ea/R)·(1/T₁ − 1/T₂)`.",
      },
    ],
  },
  "q-108": {
    blocks: [
      {
        t: "p",
        text: "A **MolVil_20 14. diájának** pontos definíciója szerint az **átmeneti állapot (transition state, TS)** olyan hipotetikus termodinamikai állapot, amely egy adott elemi reakciólépés potenciális energiaprofilja **maximumának** felel meg (jele `‡`). Az energiagörbe csúcsán elhelyezkedő atomi elrendeződésben a régi kémiai kötések részlegesen megnyúltak/hasadnak, az új kötések pedig részlegesen kialakulóban vannak (ha a vibrációkat és rotációkat is beleértjük, **aktivált komplexről**, ha statikus, számított geometriáról beszélünk, **átmeneti szerkezetről** szólunk). Az átmeneti állapot nem izolálható.",
      },
      {
        t: "mono",
        lines: [
          "Előre irányuló reakció aktiválási energiája:   Ea(előre)  = E(TS) − E(reaktánsok)",
          "Visszairányú reakció aktiválási energiája:     Ea(vissza) = E(TS) − E(termékek)",
          "Kapcsolat a reakcióhővel:                      ΔH°        = Ea(előre) − Ea(vissza)",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "Ebből a kapcsolatból azonnal érthető a 13. és 15. dia energiaprofilja: egy exoterm reakcióban (`ΔH° < 0`, a termékek mélyebben vannak a reaktánsoknál) a visszairányú aktiválási energia (`Ea(vissza)`) szükségszerűen nagyobb, mint az előre irányuló (`Ea(előre)`), így a visszaalakulás sokkal lassabb.",
      },
    ],
  },
  "q-109": {
    blocks: [
      {
        t: "p",
        text: "A reakciósebesség (`v = k · [reaktánsok]^r`) az Arrhenius-egyenleten (`k = A · e^(−Ea/(R·T))`) keresztül **exponenciálisan** függ mind az aktiválási energiától (`Ea`), mind a hőmérséklettől (`T`) (MolVil_20 · 11–13. dia):",
      },
      {
        t: "ul",
        items: [
          "**Az aktiválási energia (`Ea`) hatása**: az `Ea` negatív előjellel áll a kitevőben (`−Ea/RT`). Ezért ha `Ea` **csökken** (pl. katalizátor, kedvezőbb oldószer vagy stabilabb intermedier miatt), a negatív kitevő abszolút értéke kisebb lesz, a Boltzmann-faktor (`e^(−Ea/RT)`) és így a sebesség **exponenciálisan nő**. Fordítva: nagy `Ea` esetén a reakció szobahőmérsékleten gyakorlatilag megáll.",
          "**A hőmérséklet (`T`) hatása**: a `T` a kitevő nevezőjében szerepel. Ha `T` **nő**, a `−Ea/RT` tört kevésbé negatív (közelít a nullához), így `e^(−Ea/RT)` és a reakciósebesség **exponenciálisan emelkedik**.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "A fizikai okot a **13. dia Maxwell–Boltzmann eloszlása** (300 K vs. 373 K) teszi szemléletessé: melegítésre az energiaeloszlás görbéje ellaposodik és a nagyobb energiák felé tolódik. Emiatt a magas energiájú farokrészben (pl. `Ea = 80 kJ/mol` felett) a küszöbenergiát meghaladó molekulák aránya sokszorosára ugrik — sokkal erősebben, mint ahogy az ütközések puszta száma nőne!",
      },
    ],
  },
  "q-110": {
    blocks: [
      {
        t: "p",
        text: "Ha ugyanabból a kiindulási anyagból (vagy közös köztitermékből) két versengő reakcióúton két különböző termék keletkezhet — egy kisebb aktiválási energiájú (`Ea,K < Ea,T`), de magasabb szabadentalpiájú **kinetikus termék (K)**, illetve egy nagyobb aktiválási energiájú (`Ea,T`), de mélyebb energiavölgyben ülő, stabilabb **termodinamikai termék (T)** —, két végletes szabályozási mód létezik:",
      },
      {
        t: "ul",
        items: [
          "**Kinetikai kontroll**: a termékarányt a képződési **sebességek** (vagyis az átmeneti állapotok magassága, `ΔEa`) döntik el (`[K]/[T] = k_K/k_T`). A gyorsabban képződő, kevésbé stabil **kinetikus termék** dominál.",
          "**Termodinamikai kontroll**: a termékarányt a termékek **relatív stabilitása** (szabadentalpia-különbsége, `ΔΔG°`) dönti el (`[T]/[K] = e^(−ΔΔG°/RT)`). A stabilabb **termodinamikai termék** dominál.",
        ],
      },
      {
        t: "callout",
        kind: "why",
        text: "**Mi a pontos feltétele annak, hogy a kevésbé stabil (kinetikus) termék domináljon a reakció végén?** A reakciónak **irreverzibilisnek** kell lennie: a hőmérsékletnek elég alacsonynak (és a reakcióidőnek elég rövidnek) kell lennie ahhoz, hogy a gyorsan kialakuló kinetikus termék **ne tudja átlépni a visszaalakulás aktiválási gátját** (`Ea,vissza`). Így nem áll be egyensúly a két termék között, és a gyorsabb úton képződő termék „befagy” a rendszerben.",
      },
    ],
  },
  "q-111": {
    blocks: [
      {
        t: "p",
        text: "A **kinetikai és termodinamikai kontroll** közvetlenül a reakcióút szelektív megválasztásának eszköze a szerves szintézisekben (klasszikus példa: konjugált diének, pl. 1,3-butadién HBr-addíciója 1,2- vs. 1,4-termékre, vagy aromás szulfonálás). Mivel az alacsonyabb `Ea`-jú út gyorsabb, de a mélyebb `ΔG°`-jú termék stabilabb, a kísérleti körülményekkel (**hőmérséklet és reakcióidő**) bármelyik termék főtermékké tehető:",
      },
      {
        t: "table",
        head: ["Szempont", "Kinetikai kontroll (kinetikus termék dominál)", "Termodinamikai kontroll (termodinamikai termék dominál)"],
        rows: [
          ["Döntő energiaparaméter", "Aktiválási energia (Ea / ΔG‡ — alacsonyabb TS csúcs nyer)", "Termékek szabadentalpiája (ΔG° — mélyebb völgy nyer)"],
          ["Reverzibilitás feltétele", "Irreverzibilis (a termék nem alakul vissza reaktánssá)", "Reverzibilis (dinamikus egyensúly áll be a két út között)"],
          ["Hőmérséklet és idő", "Alacsony hőmérséklet, rövid reakcióidő", "Magasabb hőmérséklet, hosszabb reakcióidő"],
          ["Termék tulajdonsága", "Gyorsabban képződik, de termodinamikailag kevésbé stabil", "Lassabban képződik, de termodinamikailag stabilabb"],
        ],
      },
      {
        t: "callout",
        kind: "trap",
        text: "Fontos megjegyzés: ha ugyanaz a termék rendelkezik a kisebb `Ea`-val ÉS a mélyebb `ΔG°`-val is, akkor nincs ellentét — alacsony és magas hőmérsékleten is ugyanaz a főtermék. A kinetikai vs. termodinamikai kontroll kérdése mindig a **kereszteződő energiaprofilú** (versengő) reakcióutakra vonatkozik!",
      },
    ],
  },
};

export const REAKCIOKINETIKA_TASKS = {};
