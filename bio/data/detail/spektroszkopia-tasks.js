export const TASK_DETAIL = {
  "zh-16": {
    blocks: [
      {
        t: "h",
        text: "Szisztematikus 5 lépéses ¹H-NMR spektrum-azonosítási protokoll",
        ref: "MolVil_23 · 25–48. dia"
      },
      {
        t: "ol",
        items: [
          "**Jelek száma (= kémiailag nem ekvivalens protoncsoportok)**: számold meg a spektrum különálló jelcsoportjait (ne számold bele a TMS `0 ppm` és a `CDCl₃` `7,27 ppm` oldószercsúcsát!). Ez azonnal kizárja a rossz szimmetriájú jelölteket.",
          "**Integrálok leolvasása (relatív H-arány)**: olvasd le a lépcsőarányokat (`1H, 2H, 3H, 5H, 6H`). Keresd a jellegzetes csoport-ujjlenyomatokat: `5H` (`7–7,5 ppm`) = monoszubsztituált fenilgyűrű; `6H` (`d`, `~0,9 ppm`) = izopropil `–CH(CH₃)₂`; `9H` (`s`, `~1,0–1,4 ppm`) = terc-butil `–C(CH₃)₃`.",
          "**Multiplicitások (`n + 1` szabály és Pascal-arányok)**: minden csoporthoz rendeld hozzá a szomszédos (≤3 kötés) nem ekvivalens protonok számát (`s` = 0, `d` = 1, `t` = 2, `q` = 3, `qi` = 4, `sx` = 5). Külön figyelj az etilcsoport (`2H q` + `3H t`), a propilcsoport (`t + sx + t`) és a vinilcsoport (`3× 1H dd`, AMX rendszer) mintázatára.",
          "**Kémiai eltolódás (`δ`, ppm) ellenőrzése**: ez dönt az azonos multiplicitású izomerek között! Alapzónák: alkán `0,8–1,5`; `C=O`/aromás melletti `CH₂/CH₃` `2,0–2,5` (benzil `~3,6`); `–O–` melletti `OCH₃/OCH₂` `3,5–4,2`; alkén `4,5–6,5`; aromás `6,5–8,5`; aldehid `9,5–10,0`; karbonsav `10–13 ppm`.",
          "**Összevetés és keresztellenőrzés**: ellenőrizd, hogy a csatoló párok valóban ugyanazzal a `J` távolsággal rendelkeznek-e, és nincs-e megmagyarázatlan csúcs."
        ]
      },
      {
        t: "example",
        title: "Mintafeladat 1: 1-Fenil-4-metilpentán-2-on vs. butiraldehid azonosítása (MolVil_23 · 45–46. dia)",
        steps: [
          "1. **A-spektrum elemzése (45. dia)**: 5 jelcsoport látható: `~7,3 ppm` (`5H, m`), `3,68 ppm` (`2H, s`), `2,32 ppm` (`2H, d`), `2,12 ppm` (`1H, m`), `0,88 ppm` (`6H, d`).",
          "2. A `7,3 ppm` (`5H`) egy monoszubsztituált fenilgyűrű (`Ph–`); a `3,68 ppm` (`2H, s`) szomszéd nélküli `CH₂` a fenil és a karbonil között (`Ph–CH₂–C(=O)–`). A `0,88 ppm` (`6H, d`) + `2,12 ppm` (`1H, m`) + `2,32 ppm` (`2H, d`) pontosan az izobutil-lánc (`–C(=O)–CH₂–CH(CH₃)₂`)! Tehát ez az **1-fenil-4-metilpentán-2-on**.",
          "3. **B-spektrum elemzése (46. dia)**: 4 jelcsoport: **`9,77 ppm` (`1H, t`, kis J)**, `2,42 ppm` (`2H, td`), `1,67 ppm` (`2H, sx`), `0,96 ppm` (`3H, t`).",
          "4. A `9,77 ppm`-es `1H` triplet azonnal elárulja az **aldehidcsoportot (`–CHO`)**, amelyhez egy `–CH₂–CH₂–CH₃` propillánc csatlakozik (`2H td` → `2H sx` → `3H t`). Tehát ez a **butiraldehid** (`CH₃CH₂CH₂CHO`)."
        ],
        answer: "A = 1-fenil-4-metilpentán-2-on (`Ph–CH₂–CO–CH₂–CH(CH₃)₂`); B = butiraldehid (`CH₃CH₂CH₂CHO`)."
      },
      {
        t: "example",
        title: "Mintafeladat 2: Vinil-acetát vs. etil-vinil-éter (AMX vinilrendszerek, MolVil_23 · 47–48. dia)",
        steps: [
          "1. Mindkét vegyületben van `–O–CH=CH₂` vinilcsoport, amely **3 db `1H dd`** (dublet-dublet, AMX spinrendszer) jelet ad, mert a három olefin proton kémiailag nem ekvivalens (`J_transz ≠ J_cisz ≠ J_gem`).",
          "2. **Vinil-acetát (`CH₃–C(=O)–O–CH=CH₂`, 47. dia)**: a maradék protonok egyetlen **`3H` szingulettet (`2,13 ppm`)** adnak (`CH₃–CO–`), a vinil `=CH–O` (`X`) protonja pedig az észter elektronvonzása miatt **`7,28 ppm`**-ig tolódik (a másik kettő `4,88` és `4,56 ppm`).",
          "3. **Etil-vinil-éter (`CH₃–CH₂–O–CH=CH₂`, 48. dia)**: a maradék protonok egy **`2H` kvartett (`3,75 ppm`, `O–CH₂`)** és egy **`3H` triplet (`1,28 ppm`, `CH₃`)** párját adják, míg az éter-oxigén +M hatása miatt a vinil protonok jobban árnyékoltak (`X = 6,46`, `M = 4,18`, `A = 3,98 ppm`)."
        ],
        answer: "3H s (2,13 ppm) + X (7,28 ppm) → vinil-acetát; 2H q (3,75 ppm) + 3H t (1,28 ppm) + X (6,46 ppm) → etil-vinil-éter."
      },
      {
        t: "callout",
        kind: "trap",
        text: "Ha két jelöltnek azonos a multiplicitása és az integrála (pl. metil-propionát vs. etil-acetát, vagy metil-diklóracetát vs. dimetil-malonát), **soha ne tippelj** — mindig az elektronegatív oxigénhez vagy klórhoz közvetlenül kapcsolódó csoport nagyobb `δ` eltolódása dönt!"
      }
    ]
  },

  "zh-19": {
    blocks: [
      {
        t: "h",
        text: "Az NMR alapjelenségének teljes vizsgafeleleti váza",
        ref: "MolVil_23 · 7–15. dia"
      },
      {
        t: "p",
        text: "A „Mi az NMR alapjelensége?” nagyZH-kérdésre egy maximális pontszámú válasz **négy logikai pillérből** épül fel: (1) **kinek van jele?** (NMR-aktivitás, `I ≠ 0` feltétel); (2) **mi történik `B₀` állandó térben?** (iránykvantálás, Zeeman-felhasadás, Larmor-precesszió, Boltzmann-eloszlás); (3) **mi történik `B₁` rádiófrekvenciás impulzus hatására?** (rezonanciafeltétel, 90°/180° impulzus, fáziskoherencia); (4) **hogyan lesz ebből spektrum?** (FID és Fourier-transzformáció)."
      },
      {
        t: "table",
        caption: "Az NMR alapjelenségének négy kulcsegyenlete és fizikai jelentése (MolVil_23 · 10–15. dia)",
        head: ["Lépés", "Összefüggés", "Fizikai tartalom"],
        rows: [
          ["Mágneses momentum", "`μ = γ · P = γ · (h/2π) · √(I(I+1))`", "Csak `I ≠ 0` mag (pl. `¹H, ¹³C, ¹⁹F, ³¹P`: `I = 1/2`) rendelkezik mágneses momentummal; `¹²C, ¹⁶O` (`I = 0`) inaktív."],
          ["Zeeman-felhasadás és rezonancia", "`ΔE = h·ν₀ = (h/2π) · γ · B₀`", "`B₀` térben `2I+1` (= 2) nívó (`α` ↑ és `β` ↓) alakul ki; `ν₀` a rádiófrekvenciás tartományba esik (`4,7 T → 200 MHz`, `9,4 T → 400 MHz`)."],
          ["Boltzmann-eloszlás", "`N_β / N_α = e^(−ΔE / kT)`", "Az alsó `α` szint enyhe többlete adja a makroszkopikus `M_z` mágnesezettséget és az érzékenységet."],
          ["RF-gerjesztés és FT", "`B₁ ⊥ B₀` (90° impulzus) → FID → FT", "Kiegyenlíti a betöltöttséget és fáziskoherenciát hoz létre; a relaxáló `xy`-mágnesezettség FID jelét Fourier-transzformáció alakítja spektrummá."]
        ]
      },
      {
        t: "example",
        title: "Mintafeladat 1: Miért kell 4,7 T helyett 9,4 T vagy 14,1 T szupravezető mágnes?",
        steps: [
          "1. A rezonanciaegyenlet szerint `ΔE = (h/2π)·γ·B₀`, tehát `B₀` megkétszerezésével (`4,7 T → 9,4 T`) a proton rezonanciafrekvenciája `200 MHz`-ről `400 MHz`-re nő.",
          "2. A nagyobb `ΔE` miatt a Boltzmann-eloszlás szerinti `N_α − N_β` populációkülönbség megkétszereződik → jelentősen **nő az érzékenység** (gyorsabb mérés, kisebb mintaigény, ami `5–20 mg` minta `0,5–1,0 ml` oldószerben).",
          "3. Ugyanakkor a kémiai eltolódások közti Hz-távolság (`Δν`) is megduplázódik, miközben a `J` csatolási állandó változatlan marad → **nő a felbontás** és eltűnnek a magasabbrendű torzulások."
        ],
        answer: "Nagyobb B₀ → nagyobb ΔE → nagyobb Boltzmann-túlsúly (érzékenység) és nagyobb Δν/J arány (felbontás)."
      },
      {
        t: "example",
        title: "Mintafeladat 2: ¹H vs. ¹³C rezonanciafrekvencia ugyanabban a 9,4 T mágnesben (MolVil_23 · 11., 51. dia)",
        steps: [
          "1. `B₀ = 9,4 T` mágneses térben a `¹H` rezonanciafrekvenciája `400,0 MHz`.",
          "2. A `¹³C` giromágneses hányadosa a protonénak nagyjából egynegyede (`γ_C ≈ γ_H / 4`), ezért pontosan ugyanabban a `9,4 T`-s mágnesben a `¹³C` `~100,6 MHz`-en rezonál (míg `¹⁹F` `376,3 MHz`, `³¹P` `161,9 MHz`)."
        ],
        answer: "Ugyanabban a B₀ térben minden izotóp a saját γ giromágneses hányadosának megfelelő, egymástól távoli RF-frekvencián rezonál."
      }
    ]
  },

  "zh-20": {
    blocks: [
      {
        t: "h",
        text: "A kémiai eltolódás (δ) definíciója és a három fő befolyásoló tényező",
        ref: "MolVil_23 · 20–24. dia"
      },
      {
        t: "p",
        text: "A „Mi a kémiai eltolódás?” feladattípusnál négy dolgot kell tisztán leírni: (1) **a kémiai árnyékolás fizikája** (`B_eff = B₀(1 − σ)` — a külső `B₀` tér az elektronfelhőben ellentétes irányú indukált teret kelt); (2) **a `δ` (ppm) definíciója** (`δ = [(ν_jel − ν_TMS) / ν₀] · 10⁶`) és hogy miért műszerfüggetlen; (3) **a TMS referencia négy előnye** (`Si(CH₃)₄`: 0 ppm, 12 ekvivalens H → 1 éles csúcs, inert, illékony); (4) **a három szerkezeti tényező** (induktív effektus, mágneses anizotrópia/gyűrűáram, mezomer effektus)."
      },
      {
        t: "example",
        title: "Mintafeladat 1: [18]Annulén és aromás gyűrűáram vs. induktív effektus (MolVil_23 · 22–23. dia)",
        steps: [
          "1. **Induktív sorozat**: `CH₃–I` (`2,15`) < `CH₃–Br` (`2,70`) < `CH₃–Cl` (`3,05`) < `CH₃–F` (`4,30 ppm`) — a növekvő elektronegativitás csökkenti az elektronsűrűséget, gyengíti az árnyékolást (`σ` kisebb), így növeli `δ`-t.",
          "2. **Aromás gyűrűáram a `[18]annulén`-ben**: a 18 delokalizált `π`-elektron (`4n+2`, `n=4`) diamágneses gyűrűárama a gyűrű **külső oldalán erősíti** a `B₀`-t → a 12 külső proton **`+9,3 ppm`**-en jelenik meg; a gyűrű **belsejében viszont gyengíti** `B₀`-t → a 6 belső proton a TMS-en túl, **`−3,0 ppm`**-en rezonál!",
          "3. Ugyanezért jelenik meg a benzol (`7,3 ppm`) ~1,7 ppm-mel nagyobb `δ`-nál, mint a nem aromás ciklohexén (`5,6 ppm`)."
        ],
        answer: "Induktív effektus az elektronsűrűséget változtatja; az anizotrópia és gyűrűáram térbeli iránytól függően erősíti (+9,3 ppm) vagy gyengíti (−3,0 ppm) a B₀ teret."
      },
      {
        t: "example",
        title: "Mintafeladat 2: Mezomer effektus hatása fenolban, nitrobenzolban és krotonaldehidben (MolVil_23 · 24. dia)",
        steps: [
          "1. **Fenol (`–OH`, `+M`)**: a rezonancia elektronban gazdaggá teszi az orto és para szénatomokat → az orto (`6,7 ppm`) és para (`6,8 ppm`) protonok erősebben árnyékoltak a benzolnál (`7,27 ppm`), míg a meta alig változik (`7,15 ppm`).",
          "2. **Nitrobenzol (`–NO₂`, `−M`, `−I`)**: az orto/para helyekről elszívja az elektronsűrűséget → orto `8,2 ppm`, para `7,6 ppm`, meta `7,5 ppm`.",
          "3. **Krotonaldehid (`CH₃–CH=CH–CHO`)**: bár az α-proton közelebb van a karbonilhoz, a `−M` rezonancia (`⁺CH–CH=CH–O⁻`) a **β-szénre** tesz részleges pozitív töltést → `δ(β-H) = 6,87 ppm > δ(α-H) = 6,17 ppm`!"
        ],
        answer: "A +M csoport csökkenti, a −M csoport növeli a konjugált helyzetű protonok δ értékét."
      },
      {
        t: "callout",
        kind: "trap",
        text: "Ne írd azt, hogy a nagyobb `δ` „erősebb árnyékolást” jelent! Fordítva: **nagyobb `δ` (balra) = kisebb elektronsűrűség = GYENGÉBB árnyékolás (árnyékolatlanság / paramágneses eltolódás)**."
      }
    ]
  },

  "zh-21": {
    blocks: [
      {
        t: "h",
        text: "A spin–spin csatolás mechanizmusa, elsőrendű vs. magasabbrendű rendszerek",
        ref: "MolVil_23 · 27–40. dia"
      },
      {
        t: "p",
        text: "A „Mi a csatolás jelensége?” kérdés teljes kidolgozásához öt elemet érdemes sorra venni: (1) **fizikai mechanizmus** (szomszédos, 2–3 kötésen belüli, kémiailag nem ekvivalens NMR-aktív magok spinállapotai a kötő elektronfelhőn keresztül befolyásolják egymás lokális terét); (2) **`n + 1` szabály és Pascal-háromszög** (`1`, `1:1`, `1:2:1`, `1:3:3:1`, `1:4:6:4:1`); (3) **csatolási állandó `J` (Hz)**, amely kizárólag a belső kötésszerkezettől és a Karplus-féle diéderes szögtől függ, ezért **`J ≠ f(B₀)`**; (4) **kémiai ekvivalencia** (ekvivalens protonok nem hasítják fel egymást); (5) **elsőrendű (`AX`, `Δν/J > 10`) vs. magasabbrendű (`AB`, `Δν/J < 10`, tetőeffektus; `AA'BB'`)**."
      },
      {
        t: "example",
        title: "Mintafeladat 1: 1-Brómbután teljes csatolási elemzése (MolVil_23 · 43. dia)",
        steps: [
          "1. Szerkezet: `Br–C¹H₂–C²H₂–C³H₂–C⁴H₃` — négy kémiailag nem ekvivalens protoncsoport (a `C–C` kötések körüli gyors rotáció miatt mindegyik `CH₂` és `CH₃` saját protonjai ekvivalensek).",
          "2. **`C¹H₂–Br` (~3,45 ppm, `2H`)**: 2 szomszédos protonja van (`C²H₂`) → `2 + 1 = 3` vonal, **triplet (`1:2:1`)**.",
          "3. **`C²H₂` (~1,88 ppm, `2H`)**: 4 közel hasonló `³J` csatolású szomszédja van (`2 + 2`) → `4 + 1 = 5` vonal, **kvintett (`1:4:6:4:1`)**.",
          "4. **`C³H₂` (~1,48 ppm, `2H`)**: 5 szomszédja van (`2 + 3`) → `5 + 1 = 6` vonal, **szextett (`1:5:10:10:5:1`)**.",
          "5. **`C⁴H₃` (~0,95 ppm, `3H`)**: 2 szomszédja van (`C³H₂`) → `2 + 1 = 3` vonal, **triplet (`1:2:1`)**."
        ],
        answer: "1-Brómbután: 3,45 (2H, t), 1,88 (2H, qi), 1,48 (2H, sx), 0,95 ppm (3H, t)."
      },
      {
        t: "example",
        title: "Mintafeladat 2: 60 MHz-es ABX/AMX spektrum kitisztulása 600 MHz-en és Karplus-szabály (MolVil_23 · 39–40. dia)",
        steps: [
          "1. Tételezzük fel, hogy két csatoló proton kémiai eltolódás-különbsége `Δδ = 0,20 ppm`, csatolási állandójuk `J = 8 Hz`.",
          "2. **60 MHz-en**: `Δν = 0,20 · 60 = 12 Hz` → `Δν / J = 12 / 8 = 1,5 < 10` → erősen torzult **AB** spektrum (tetőeffektus, belső vonalak megnőnek).",
          "3. **600 MHz-en**: `Δν = 0,20 · 600 = 120 Hz`, míg `J` marad **`8 Hz`** → `Δν / J = 120 / 8 = 15 > 10` → szép szimmetrikus, elsőrendű **AX** dubletpár!",
          "4. **3D geometria (Karplus, 40. dia)**: ciklohexán gyűrűben a két diaxiális H diéderes szöge `180°` → nagy `³J_aa ≈ 10–13 Hz`, míg az axiális–ekvatoriális (`60°`) csak `~2–5 Hz` (`90°`-nál `~0 Hz`), így a csatolási állandó elárulja a konformációt is."
        ],
        answer: "Nagyobb B₀ a Δν növelésével (állandó J mellett) alakítja át az AB rendszert AX-szé; a ³J_HH értéke pedig a φ diéderes szögre jellemző."
      }
    ]
  },

  "zh-22": {
    blocks: [
      {
        t: "h",
        text: "¹H-NMR és ¹³C-NMR részletes összehasonlítása minden vizsgaszempontból",
        ref: "MolVil_23 · 11., 50–69. dia"
      },
      {
        t: "table",
        caption: "¹H-NMR vs. ¹³C-NMR összehasonlító táblázat (MolVil_23 · 11., 51–58., 66. dia)",
        head: ["Szempont", "¹H-NMR", "¹³C-NMR"],
        rows: [
          ["Spin és term. gyakoriság", "`I = 1/2`, **99,98%**", "`I = 1/2`, csak **1,108%** (`¹²C` `I = 0`, inaktív!)"],
          ["Giromágneses hányados és ν₀ (9,4 T)", "Nagy `γ_H` → `400,0 MHz`", "`γ_C ≈ γ_H / 4` → `100,6 MHz`"],
          ["Abszolút érzékenység", "**1,00** (nagyon érzékeny, gyors mérés)", "**1,76·10⁻⁴** (~5700× gyengébb, sok szken/összegzés kell)"],
          ["Kémiai eltolódás tartománya", "Szűk: **`0–12 ppm`** (gyakori átfedés)", "Nagyon tág: **`0–220 ppm`** (~20× szélesebb, ritka átfedés)"],
          ["Mit mutat meg?", "Csak a hidrogéneket és környezetüket", "Közvetlenül a **szénvázat**, beleértve a **H-mentes** `C=O`, `C≡N`, kvaterner C-ket is!"],
          ["Csatolás a rutin spektrumban", "Erős `¹H–¹H` csatolás (multipletek, Pascal, szomszédság)", "`¹³C–¹³C` elhanyagolható (`0,01%`); szélessávú **`¹H`-lecsatolással** minden C egyetlen éles **szingulett** (+ NOE érzékenységnövelés)"],
          ["Integrálhatóság", "**Kvantitatív** (terület ∝ H-szám)", "Rutin spektrumban **NEM integrálható** (lassú `T₁` és eltérő NOE miatt a kvaterner/C=O csúcsok alacsonyak!)"]
        ]
      },
      {
        t: "example",
        title: "Mintafeladat 1: Etil-acetát ¹H- és ¹³C-NMR spektrumának együttes értelmezése (MolVil_23 · 25., 57–58. dia)",
        steps: [
          "1. **¹H-NMR**: 3 jel (`4,12 ppm 2H q`, `2,04 ppm 3H s`, `1,26 ppm 3H t`) — pontosan integrálható, megadja a szomszédságot, de a karbonil-szén (`C=O`) nem látszik közvetlenül.",
          "2. **¹H-lecsatolt ¹³C-NMR**: 4 éles szingulett (`171,78 ppm C=O`, `61,03 ppm O–CH₂`, `21,68 ppm CH₃CO`, `14,84 ppm CH₃`) + `CDCl₃` 1:1:1 triplet (`77,70 ppm`). A `C=O` csúcs egyértelműen igazolja az észtercsoportot, de magassága jóval kisebb, mint a H-t hordozó szeneké (NOE hiánya + lassú relaxáció).",
          "3. **DEPT-135 kiegészítés (57. dia)**: a `171,78 ppm` (`C=O`) eltűnik (kvaterner), a `61,03 ppm` (`CH₂`) lefelé mutat, a `21,68` és `14,84 ppm` (`CH₃`) felfelé mutat — tökéletes kiegészítése a ¹H-lecsatolásnak."
        ],
        answer: "A ¹H-NMR a protonszámot (integrál) és kapcsolódást (csatolás), a ¹³C-NMR (+ DEPT) a teljes szénvázat és a H-mentes funkciós csoportokat adja meg."
      },
      {
        t: "example",
        title: "Mintafeladat 2: 1-Butanol vs. 1-brómbután ¹³C-NMR spektruma és a nehézatom-effektus (MolVil_23 · 62., 68–69. dia)",
        steps: [
          "1. **1-Butanol (`CH₃CH₂CH₂CH₂OH`)**: 4 távoli szingulett: `C1(OH) = 61,97`, `C2 = 34,59`, `C3 = 18,81`, `C4 = 13,65 ppm`.",
          "2. **1-Brómbután (`CH₃CH₂CH₂CH₂Br`)**: `C1/C2 = 34,75` és `33,52 ppm`, `C3 = 21,28`, `C4 = 13,11 ppm`.",
          "3. Míg ¹H-NMR-ben a `Br–CH₂` (`3,45 ppm`) majdnem olyan nagy eltolódású, mint az `HO–CH₂` (`~3,6 ppm`), a ¹³C-NMR-ben a bróm melletti `C1` majdnem **30 ppm-mel kisebb `δ`-jú** a **nehézatom-effektus** diamágneses árnyékolása miatt!"
        ],
        answer: "A ¹³C-NMR az –OH (62 ppm) és –Br (~34 ppm) csoportokat sokkal élesebben választja el a nehézatom-effektus révén."
      }
    ]
  }
};
