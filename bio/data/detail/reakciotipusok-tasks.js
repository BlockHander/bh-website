export const TASK_DETAIL = {
  "zh-11": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: S_N2 reakció és sebességi egyenlet felírása",
        ref: "MolVil_21 · 9–12. dia & 11gy · 2–4., 10–17. dia",
      },
      {
        t: "p",
        text: "A nagyZH-ban egy „tetszőleges S_N2 reakció” felírásakor ne kockáztass határesetet (pl. szekunder bromid erős bázissal, ahol az E2 is beleszól!): válassz egyértelműen **metil- vagy primer alkil-halogenidet** (`CH₃–Br`, `CH₃CH₂–Br`, `CH₃–I`) és egy **erős, kis térigényű nukleofilt** (`HO⁻`, `CN⁻`, `I⁻`, `EtS⁻`, `CH₃CH₂O⁻`). A teljes pontszámhoz írd fel a rendezett egyenletet, jelöld meg a szubsztrátot, nukleofilt és távozó csoportot, majd add meg a másodrendű sebességi egyenletet pontos koncentráció-jelöléssel (`[ ]`).",
      },
      {
        t: "ol",
        items: [
          "**1. lépés — Szubsztrát választása:** Metil (`CH₃Br`) vagy primer (`CH₃CH₂Br`) alkil-halogenid, ahol a hátoldali támadás sztérikusan akadálytalan.",
          "**2. lépés — Nukleofil választása:** Kis térigényű, erős nukleofil (`HO⁻`, `CN⁻`, `I⁻`, `EtO⁻` vagy `EtS⁻`).",
          "**3. lépés — Egyenlet és átmeneti állapot:** Egylépéses folyamat pentakoordinált átmeneti állapoton (`[Nu(δ−)···CR₃···X(δ−)]`) át; királis szubsztrátnál teljes **inverzió**.",
          "**4. lépés — Sebességi egyenlet:** `v = d[termék]/dt = k · [szubsztrát] · [nukleofil]` (bruttó másodrendű, bimolekuláris).",
        ],
      },
      {
        t: "example",
        title: "1. szemináriumi mintafeladat: Nettó ionegyenlet és kinetika (11gy · 4. & 14. dia)",
        steps: [
          "1. **Feladat (`11gy · 4. dia (a)`):** `CH₃–I + CH₃CH₂O⁻Na⁺ → CH₃–O–CH₂CH₃ + Na⁺I⁻` (etil-metil-éter képződése).",
          "2. **Szereplők azonosítása:** Szubsztrát = `CH₃–I` (metil-jodid, `δ+` szén); Nukleofil = `CH₃CH₂O⁻` (etoxidion); Távozó csoport = `I⁻` (jodidion; a `Na⁺` csak ellenion).",
          "3. **Nettó ionegyenlet:** `CH₃CH₂O⁻ + CH₃–I → CH₃CH₂–O–CH₃ + I⁻`.",
          "4. **Sebességi egyenlet:** `v = d[CH₃OCH₂CH₃]/dt = k · [CH₃I] · [CH₃CH₂O⁻]` (bruttó másodrendű: `[CH₃I]` duplázása 2×, mindkettő duplázása 4× sebességet ad).",
        ],
        answer: "CH₃CH₂O⁻ + CH₃I → CH₃OCH₂CH₃ + I⁻  |  v = k · [CH₃I] · [CH₃CH₂O⁻]",
      },
      {
        t: "example",
        title: "2. szemináriumi mintafeladat: Királis S_N2 reakció Fischer-vetületben (Wade 6-55a, 11gy · 11. dia)",
        steps: [
          "1. **Kiindulási anyag:** `(S)-2-brómbután + NaCN` acetonban (poláris aprotikus oldószer, kiváló S_N2 közeg).",
          "2. **Mechanizmus:** A `CN⁻` nukleofil szénatomja hátulról (180°-ban) támadja a `C2` szénatomot, kiszorítva a `Br⁻` iont.",
          "3. **Sztereokémia:** Teljes Walden-inverzió → `(R)-2-metilbutánnitril` keletkezik.",
          "4. **Sebességi egyenlet:** `v = k · [2-brómbután] · [CN⁻]`.",
        ],
        answer: "(S)-2-brómbután + CN⁻ → (R)-2-metilbutánnitril + Br⁻  |  v = k · [2-brómbután] · [CN⁻]",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Gyakori ZH-hiba: ne válassz tercier szubsztrátot (`t-BuBr`) S_N2 példának, és ne felejtsd le a nukleofil koncentrációját a sebességi egyenletből (`v = k[RX][Nu⁻]`)!",
      },
    ],
  },

  "zh-12": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: S_N1 reakció és sebességi egyenlet felírása",
        ref: "MolVil_21 · 13–15. dia & 11gy · 4–7. dia",
      },
      {
        t: "p",
        text: "Tetszőleges **S_N1** reakció felírásakor a legbiztosabb választás egy **tercier alkil-halogenid** (`(CH₃)₃C–Br` vagy `(CH₃)₃C–Cl`) és egy **poláris protikus oldószer / gyenge nukleofil** (`H₂O`, `CH₃OH`, `EtOH`), mivel ilyenkor a hátoldali S_N2 út teljesen blokkolva van, a tercier karbokation pedig a `+I` effektus és a `109° → 120°` sztérikus feszüléscsökkenés miatt rendkívül stabil.",
      },
      {
        t: "ol",
        items: [
          "**1. lépés (lassú, sebességmeghatározó):** A `C–X` kötés heterolitikusan hasad a poláris protikus oldószerben → síkalkatú (`sp²`) tercier karbokation + `X⁻`.",
          "**2. lépés (gyors):** A semleges nukleofil (`H₂O` vagy `CH₃OH`) megtámadja a karbokationt → alkil-oxóniumion, amelyet egy második oldószermolekula gyorsan deprotonál semleges alkohollá vagy éterré.",
          "**3. lépés — Sebességi egyenlet:** `v = k · [szubsztrát]` — a nukleofil/oldószer **NEM** szerepel az egyenletben (elsőrendű, monomolekuláris)!",
        ],
      },
      {
        t: "example",
        title: "1. szemináriumi mintafeladat: terc-butil-klorid metanolízise (11gy · 4. dia c)",
        steps: [
          "1. **Bruttó egyenlet:** `(CH₃)₃C–Cl + 2 CH₃OH → (CH₃)₃C–OCH₃ + CH₃OH₂⁺ + Cl⁻`.",
          "2. **1. lépés (lassú):** `(CH₃)₃C–Cl → (CH₃)₃C⁺ + Cl⁻` (síkalkatú terc-butil-karbokation képződése).",
          "3. **2. lépés (gyors):** `(CH₃)₃C⁺ + CH₃OH → (CH₃)₃C–O⁺(H)CH₃`, majd a második `CH₃OH` deprotonálja → `(CH₃)₃C–OCH₃` (terc-butil-metil-éter) + `CH₃OH₂⁺`.",
          "4. **Sebességi egyenlet:** `v = d[(CH₃)₃COCH₃]/dt = k · [(CH₃)₃CCl]`.",
        ],
        answer: "(CH₃)₃CCl + 2 CH₃OH → (CH₃)₃COCH₃ + CH₃OH₂⁺ + Cl⁻  |  v = k · [(CH₃)₃CCl]",
      },
      {
        t: "example",
        title: "2. szemináriumi mintafeladat: Gyűrűs tercier bromid szolvolízise (11gy · 7. dia)",
        steps: [
          "1. **Kiindulási anyag:** `1-bróm-4-terc-butil-1-metilciklohexán + CH₃OH`.",
          "2. **1. lépés (lassú):** A `Br⁻` lehasad → síkalkatú `sp²` karbokation a C1 szénatomon (`v = k · [szubsztrát]`).",
          "3. **2. lépés (gyors):** A `CH₃OH` mind axiális (a), mind ekvatoriális (b) irányból megtámadja a C1 szénatomot, majd egy második `CH₃OH` deprotonálja → két diasztereomer (cisz- és transz-) metil-éter keletkezik.",
        ],
        answer: "v = k · [1-bróm-4-terc-butil-1-metilciklohexán] (elsőrendű); termék: cisz + transz metil-éterek elegye.",
      },
      {
        t: "callout",
        kind: "trap",
        text: "A leggyakoribb pontlevonás: ha valaki S_N1-nél is beleírja a `[H₂O]` vagy `[OH⁻]` koncentrációt a sebességi egyenletbe. Ellenőrizd mindig: S_N**1** = **1** koncentrációtényező (`v = k[RX]`)!",
      },
    ],
  },

  "zh-15": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: Inverzió (S_N2) vs. racemátképzés (S_N1)",
        ref: "MolVil_21 · 10. & 14. dia & 11gy · 5., 11–13. dia",
      },
      {
        t: "p",
        text: "Ez a típusfeladat pontosan a `MolVil_21 · 14. dia` zöld összefoglaló dobozára („memo”) kérdez rá: **a tisztán S_N2 mechanizmusú reakció királis szénen inverzióhoz vezet; a tisztán S_N1 mechanizmusú reakció királis szénen racemátot eredményez**. A kiváló válaszban ne csak a két mechanizmus nevét írd le, hanem adj meg egy-egy optikailag tiszta királis szubsztrátot, a terméket, és röviden indokold meg a térbeli okot!",
      },
      {
        t: "table",
        caption: "Inverzió és racemátképzés összefoglalása (MolVil_21 · 10., 14. dia)",
        head: ["Sztereokémiai kimenetel", "Mechanizmus", "Térbeli / mechanisztikus ok", "Mintareakció"],
        rows: [
          [
            "**Inverzió** (Walden-inverzió)",
            "**S_N2**",
            "Egylépéses, 180°-os hátoldali támadás pentakoordinált átmeneti állapoton át → a három másik ligandum átbillen",
            "`(R)-2-brómbután + HO⁻ → (S)-bután-2-ol + Br⁻`",
          ],
          [
            "**Racemátképzés** (50% R + 50% S)",
            "**S_N1**",
            "Kétlépéses mechanizmus síkalkatú (`sp²`), akirális karbokationon át → a nukleofil fentről és lentről azonos eséllyel támad",
            "`(S)-3-bróm-3-metilhexán + H₂O → (±)-3-metilhexán-3-ol`",
          ],
        ],
      },
      {
        t: "example",
        title: "1. szemináriumi példa (Inverzió — S_N2): Wade 6-55b (11gy · 12. dia)",
        steps: [
          "1. **Feladat:** `(2R,3S)-2-bróm-3-metilpentán` (két királis centrum: C2-n `Br`, C3-on `CH₃`, `H`, `Et`) + `NaOH` víz/aceton elegyben (S_N2).",
          "2. **Reakciócentrum:** Kizárólag a `C2` szénatom reagál (a `C3` centrum érintetlen marad!).",
          "3. **Kimenetel:** A `C2`-n a `HO⁻` hátulról kiszorítja a `Br⁻`-t → a `C2` konfigurációja invertálódik (`R → S`), míg a `C3` változatlan (`S`) marad → **`(2S,3S)-3-metilpentán-2-ol`** (egyetlen diasztereomer!).",
        ],
        answer: "S_N2 inverzió: csak a reakciócentrum (C2) fordul meg, a szomszédos királis centrum változatlan marad.",
      },
      {
        t: "example",
        title: "2. szemináriumi példa (Racemátképzés — S_N1): 11gy · 5. dia",
        steps: [
          "1. **Kiindulási anyag:** Optikailag tiszta `(S)-3-bróm-3-metilhexán` (tercier királis szénatom: `–CH₃`, `–CH₂CH₃`, `–CH₂CH₂CH₃`, `–Br`) + `H₂O`.",
          "2. **1. lépés:** A `Br⁻` leszakad → akirális, trigonális planáris `sp²` karbokation képződik.",
          "3. **2. lépés:** A víz mindkét oldalról 50–50% arányban támad, majd egy másik vízmolekula deprotonálja → **50% (R)- + 50% (S)-3-metilhexán-3-ol** (optikailag inaktív racém elegy).",
        ],
        answer: "S_N1 racemizáció: (S)-3-bróm-3-metilhexán + H₂O → (±)-3-metilhexán-3-ol (50:50).",
      },
      {
        t: "callout",
        kind: "trap",
        text: "Két plusz tipp: (1) Ne írd, hogy az S_N1 *minden* vegyületből racemátot ad — csak akkor, ha a kiindulási `C–X` szénatom királis volt (pl. `t-BuBr` akirális, nem racemizálódik)! (2) A HX alkén-addíció (`but-1-én + HBr`, 29. dia) szintén síkalkatú karbokationon át ad racemátot.",
      },
    ],
  },

  "zh-17": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: Kinetikai és termodinamikai kontroll pontos definíciója",
        ref: "MolVil_21 · 39–41. dia",
      },
      {
        t: "p",
        text: "A definíciós nagyZH-kérdésnél négy kötelező fogalmi elemnek kell megjelennie a válaszodban: (1) **aktiválási energia (`Ea`)** vs. **termékstabilitás (`ΔG°`)**, (2) **irreverzibilitás** vs. **reverzibilis egyensúly**, (3) **hőmérséklet és reakcióidő** szerepe, és (4) a **buta-1,3-dién + HCl/HBr** (1,2 vs. 1,4) mintapélda.",
      },
      {
        t: "ul",
        items: [
          "**Kinetikai kontroll:** A reakció termékeloszlását a képződési sebességek határozzák meg; az a termék dominál (**kinetikus termék**), amelyhez **alacsonyabb aktiválási energia (`Ea`)** tartozik. Akkor érvényesül, ha **alacsony hőmérsékleten** és rövid reakcióidő mellett a folyamat **irreverzibilis** (nincs visszaalakulás).",
          "**Termodinamikai kontroll:** A reakció termékeloszlását a termékek relatív stabilitása (**alacsonyabb szabadentalpia, `ΔG°`**) határozza meg; a stabilabb **termodinamikai termék** dominál. Akkor érvényesül, ha **magasabb hőmérsékleten** és elegendő idő alatt a folyamat **reverzibilis** és beáll a dinamikus egyensúly.",
          "**Előfeltétel (39. dia):** A két kontroll akkor ad eltérő főterméket, ha a stabilabb termékhez vezető út aktiválási energiája magasabb (`Ea(termodinamikai) > Ea(kinetikai)`).",
        ],
      },
      {
        t: "example",
        title: "1. mintafeladat: Buta-1,3-dién + HCl energiadiagram és termékek (MolVil_21 · 40–41. dia)",
        steps: [
          "1. **Közös intermedier:** `H₂C=CH–CH=CH₂ + H⁺ → [H₂C=CH–CH⁺–CH₃ ↔ ⁺H₂C–CH=CH–CH₃]` (allil-karbokation).",
          "2. **Kinetikai út (`−80 °C`, irreverzibilis):** A `Cl⁻` gyorsabban támad a `C2`-n, mert a szekunder karbokation-szerű átmeneti állapot energiája alacsonyabb → **`3-klórbut-1-én`** (1,2-termék, monoszubsztituált alkén, ~80%).",
          "3. **Termodinamikai út (`+40 °C`, reverzibilis):** Az egyensúlyban a kétszeresen szubsztituált belső kettős kötést tartalmazó, stabilabb **`1-klórbut-2-én`** (1,4-termék, ~80%) dominál.",
        ],
        answer: "−80 °C (kinetikai): 3-klórbut-1-én (1,2); +40 °C (termodinamikai): 1-klórbut-2-én (1,4).",
      },
      {
        t: "example",
        title: "2. mintafeladat: A konzervnyitó-analógia értelmezése vizsgakérdésként (MolVil_21 · 39. dia)",
        steps: [
          "1. Az `A` állapotból két púp vezet ki: `B` (alacsonyabb gát → `D` sekélyebb völgy) és `C` (magasabb gát → `E` mélyebb völgy).",
          "2. Ha a rendszer nem tud visszajutni `D`-ből `A`-ba (irreverzibilis, hideg) → minden molekula `D`-ben marad (kinetikai kontroll).",
          "3. Ha `D ⇌ A ⇌ E` egyensúly beállhat (meleg, reverzibilis) → a molekulák áramlanak a legmélyebb `E` völgybe (termodinamikai kontroll).",
        ],
        answer: "Kinetikai = B gát alacsonyabb → D; Termodinamikai = D ⇌ E egyensúly → mélyebb E.",
      },
    ],
  },

  "zh-18": {
    blocks: [
      {
        t: "h",
        text: "Megoldási protokoll: Nukleofil és elektrofil reagens definíciója és felismerése",
        ref: "MolVil_21 · 3. & 31. dia & 11gy · 2–4. dia",
      },
      {
        t: "p",
        text: "A nukleofil és elektrofil definíciója a szerves kémia alapnyelve — vizsgán mindig kapcsold össze az **elektronsűrűséget**, a **támadott centrumot** és a **Lewis-sav/bázis** megfeleltetést, majd adj meg legalább 3-3 konkrét példát (anionos és semleges molekulát egyaránt!).",
      },
      {
        t: "table",
        caption: "Nukleofil és elektrofil teljes vizsgadefiníciója (MolVil_21 · 3. dia)",
        head: ["Fogalom", "Szó szerinti jelentés", "Elektronpár-szerep (Lewis)", "Támadási célpont", "Példák"],
        rows: [
          [
            "**Nukleofil**",
            "'Atommag-kedvelő' (*nucleus + filosz*)",
            "**Elektronpár-donor = Lewis-bázis** (elektronpár „közösbeadása”)",
            "Elektronhiányos (`δ+`) centrum (`C–Br`, `C=O`)",
            "`HO⁻`, `EtO⁻`, `EtS⁻`, `CN⁻`, `H₂O:`, `NH₃:`, alkén π-kötés",
          ],
          [
            "**Elektrofil**",
            "'Elektron-kedvelő'",
            "**Elektronpár-akceptor = Lewis-sav** (elektronpár „elszívása”)",
            "Elektronban gazdag centrum (`C=C`, aromás gyűrű, nemkötő e⁻-pár)",
            "`H⁺`, `NO₂⁺`, `Br–Br`, `O₃`, `AlCl₃`, `C(δ+)–X`, `C(δ+)=O`",
          ],
        ],
      },
      {
        t: "example",
        title: "1. szemináriumi feladat: Nukleofil, szubsztrát és távozó csoport kijelölése (11gy · 3–4. dia)",
        steps: [
          "1. `CH₃CH₂CH₂S⁻Na⁺ + CH₃–I → CH₃CH₂CH₂SCH₃ + Na⁺I⁻` (`3. dia a`): Nukleofil = `CH₃CH₂CH₂S⁻` (tiolátion, Lewis-bázis); Elektrofil centrum = `CH₃–I` szénatomja; Távozó csoport = `I⁻`.",
          "2. `H₃N: (felesleg) + CH₃CH₂CH₂–Br → CH₃CH₂CH₂–NH₂ + NH₄⁺ + Br⁻` (`3. dia c`): A semleges `NH₃` nemkötő elektronpárjával **nukleofilként** támadja a `δ+` szénatomot, majd egy második `NH₃` **bázisként** deprotonálja a köztes `R–NH₃⁺` iont!",
          "3. `Ph–CH₂–Br + 2 NH₃ → Ph–CH₂–NH₂ + NH₄Br` (`4. dia e`): Nukleofil = `NH₃`; Szubsztrát (elektrofil szén) = benzil-bromid; Távozó csoport = `Br⁻`.",
        ],
        answer: "Minden reakcióban a nemkötő e⁻-párral/negatív töltéssel rendelkező partner a nukleofil, a δ+ C-atom az elektrofil.",
      },
      {
        t: "example",
        title: "2. mintafeladat: Két kettős kötés kontrasztja — hol a nukleofil és hol az elektrofil?",
        steps: [
          "1. **`CH₂=CH₂ + Br₂ → BrCH₂CH₂Br`:** Az etén `C=C` π-felhője elektronban gazdag → **nukleofil**; a `Br₂` (14 külső elektron) elektronhiányos → **elektrofil** (elektrofil addíció, `A_E`).",
          "2. **`CH₃–CHO + EtOH → CH₃–CH(OH)(OEt)`:** Az acetaldehid `C(δ+)=O(δ−)` szénatomja elektronhiányos → **elektrofil**; az etanol oxigénjének nemkötő elektronpárja → **nukleofil** (nukleofil addíció, `A_N`).",
        ],
        answer: "Alkénnél a szerves molekula a nukleofil (A_E); karbonilnál a szerves molekula C-atomja az elektrofil (A_N).",
      },
    ],
  },
};
