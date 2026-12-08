export const QUESTION_DETAIL_2 = {
  "q-148": {
    blocks: [
      {
        t: "p",
        text: "Az NMR spektroszkópia alapvetően kis érzékenységű módszer, mert a két Zeeman-spinállapot (`α` és `β`) közötti energiakülönbség — **`ΔE = (h / 2π) · γ · B₀`** — rendkívül kicsi a szobahőmérsékletű termikus energiához (`kT`) képest (MolVil_23 · 13–14. dia; 500 MHz-en is csak ~0,20 J/mol). A két szint betöltöttségének arányát a **Boltzmann-eloszlás** szabja meg: **`N_β / N_α = e^(−ΔE / kT)`**. Mivel az NMR-jel erőssége (nettó abszorpció) kizárólag a két szint közötti betöltöttség-különbségtől (`N_α − N_β`) függ, szobahőmérsékleten csak néhány milliomodrésznyi spinfelesleg adja a mérhető jelet."
      },
      {
        t: "p",
        text: "Amikor **növeljük a külső mágneses térerősséget (`B₀`)** (pl. `4,7 T` [200 MHz] → `9,4 T` [400 MHz] → `14,1 T` [600 MHz]), a `ΔE` energiakülönbség lineárisan nő `B₀`-lal. Ennek következtében a `ΔE / kT` hányados is nő, így az alsó (`α`) állapot túlsúlya (`N_α − N_β`) megnő, ráadásul a nagyobb precessziós frekvencia miatt a vevőtekercsben indukált feszültség is erősebb lesz — összességében **az NMR érzékenysége erősen nő a `B₀` térerősség növelésével** (elméletileg ~`B₀^(3/2)` arányban)."
      },
      {
        t: "callout",
        kind: "tip",
        text: "A nagyobb `B₀` kettős haszonnal jár a gyakorlatban: nemcsak a **jel/zaj viszonyt (érzékenységet)** javítja (kisebb mintaigény, gyorsabb mérés), hanem szétfeszíti a kémiai eltolódások Hz-beli távolságát (`Δν ∝ B₀`) is, ami **növeli a felbontást** és elsőrendűvé tisztítja az AB rendszereket."
      }
    ]
  },

  "q-149": {
    blocks: [
      {
        t: "p",
        text: "A **kémiai árnyékolás** az a jelenség, hogy a molekulában az atommagot körülvevő elektronfelhő a külső `B₀` mágneses tér hatására kismértékben **leárnyékolja** a magot, csökkentve a mag által ténylegesen érzékelt mágneses teret (MolVil_23 · 20. dia). Fizikai oka a Lenz-törvény: a `B₀` tér az elektronfelhőben cirkuláló (diamágneses) elektronmozgást indukál, amely egy a külső térrel **ellentétes irányú indukált mágneses teret (`B_ind = −σ·B₀`)** hoz létre a mag környezetében."
      },
      {
        t: "p",
        text: "A mag helyén így kialakuló effektív mágneses tér: **`B_eff = B₀ − σ·B₀ = B₀(1 − σ)`**, ahol `σ` az adott kémiai környezetre jellemző, dimenziótlan **árnyékolási állandó** (az indukált árnyékolás egyenesen arányos `B₀`-lal). Ennek megfelelően a rezonanciafeltétel **`h·ν = (h / 2π) · γ · B₀(1 − σ)`** alakot ölt."
      },
      {
        t: "ul",
        items: [
          "**Nagyobb elektronsűrűség a mag körül** (pl. TMS, alkán `–CH₃`) → erősebb ellentétes indukált tér (`σ` nagy) → kisebb `B_eff` → alacsonyabb rezonanciafrekvencia → **kisebb `δ` (diamágneses eltolódás, jobb oldal)**.",
          "**Kisebb elektronsűrűség a mag körül** (pl. elektronegatív atom mellett: `CH₃F`, `CHCl₃`) → gyengébb árnyékolás (`σ` kicsi) → nagyobb `B_eff` → magasabb rezonanciafrekvencia → **nagyobb `δ` (paramágneses eltolódás, bal oldal)**."
        ]
      }
    ]
  },

  "q-150": {
    blocks: [
      {
        t: "p",
        text: "A **kémiai eltolódás (`δ`)** a rezonanciavonalak kémiai környezettől függő frekvenciaeltolódása egy szabványos referenciaanyaghoz viszonyítva, **ppm** (milliomodrész) egységben megadva (MolVil_23 · 20–21. dia): **`δ = [(ν_jel − ν_ref) / ν₀] · 10⁶` [ppm]**, ahol `ν_jel` a minta jelének, `ν_ref` a referenciának a frekvenciája, `ν₀` pedig a spektrométer alapfrekvenciája (Hz-ben)."
      },
      {
        t: "p",
        text: "**Miért a tetrametil-szilán (`TMS`, `Si(CH₃)₄`) a referencia?** A TMS négy ideális tulajdonságot egyesít: (1) a szilícium alacsony elektronegativitása (`1,8 < 2,5`) miatt a metilprotonok rendkívül nagy elektronsűrűségűek és erősen árnyékoltak — így `δ(TMS) = 0,00 ppm`-hez képest szinte minden szerves vegyület protonja pozitív `δ`-ra (`0–12 ppm`) esik; (2) mind a 12 protonja kémiailag ekvivalens, így már nyomnyi mennyiségben is **egyetlen éles, erős szingulettet** ad; (3) kémiailag **inert**, nem lép reakcióba és nem képez H-hidat a mintával; (4) alacsony forráspontú (`~27 °C`), mérés után könnyen eltávolítható."
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért ppm-ben adjuk meg a `δ`-t?** A nyers frekvenciakülönbség (`ν_jel − ν_TMS`, Hz) egyenesen arányos a mágnes `B₀` térerősségével (pl. `CHCl₃` 200 MHz-en `1454 Hz`, 600 MHz-en `4362 Hz`). Mivel a `δ` képletében elosztunk a spektrométer `ν₀` frekvenciájával, `B₀` kiesik, így a **ppm skála teljesen műszerfüggetlen** (`7,27 ppm` minden készüléken), a `10⁶` szorzó pedig kényelmes 0–12 (¹H) ill. 0–220 (¹³C) számokat ad."
      }
    ]
  },

  "q-151": {
    blocks: [
      {
        t: "p",
        text: "A szubsztituensek **induktív effektusa (`I`)** a `σ`-kötések mentén történő elektronelmozdulás, amely közvetlenül módosítja a hidrogénatomok körüli elektronsűrűséget, ezáltal a kémiai árnyékolás mértékét (MolVil_23 · 22. dia). Ha egy szénatomhoz a szénnél nagyobb elektronegativitású atom vagy csoport (`–F`, `–O–`, `–Cl`, `–Br`, `–N–`, `–I`) kapcsolódik, **negatív induktív (`−I`) hatásával** elszívja az elektronfelhőt a szénről és a hozzá kapcsolódó protonokról."
      },
      {
        t: "p",
        text: "A csökkenő elektronsűrűség miatt gyengül a proton körül keletkező diamágneses indukált tér (`σ` csökken → árnyékolatlanság / *deshielding*), ezért a proton nagyobb effektív teret (`B_eff = B₀(1−σ)`) érez, nagyobb frekvencián rezonál, és **`δ` (ppm) értéke növekszik**. A hatás **additív** (több elektronegatív atom tovább növeli `δ`-t) és a távolsággal (kötések számával) gyorsan lecseng."
      },
      {
        t: "example",
        title: "Induktív és töltéssorozatok a MolVil_23 22. diájáról",
        steps: [
          "Halogénmetánok (növekvő elektronegativitás): `CH₃–I` (`2,15 ppm`) < `CH₃–Br` (`2,70 ppm`) < `CH₃–Cl` (`3,05 ppm`) < `CH₃–F` (`4,30 ppm`).",
          "Halogénszám additivitása: `CH₄` (`0,23 ppm`) < `CH₃Cl` (`3,05 ppm`) < `CH₂Cl₂` (`5,30 ppm`) < `CHCl₃` (`7,27 ppm`).",
          "Töltés hatása az elektronsűrűségre: izobután `(CH₃)₃CH` (`0,89 ppm`) → terc-butil-kation `(CH₃)₃C⁺` (`4,35 ppm`); aromás 6π gyűrűk: `C₅H₅⁻` (`5,37`) < `C₆H₆` (`7,27`) < `C₇H₇⁺` (`9,17 ppm`)."
        ]
      }
    ]
  },

  "q-152": {
    blocks: [
      {
        t: "p",
        text: "A **mágneses anizotrópia** azt jelenti, hogy a többes kötések (`C=C`, `C=O`, `C≡C`) és az aromás gyűrűk nem gömbszimmetrikus `π`-elektronfelhője a külső `B₀` tér hatására **irányfüggő (térben eltérő irányú) indukált mágneses teret** hoz létre (MolVil_23 · 23. dia). Emiatt egy proton kémiai eltolódása attól függ, hogy a molekula geometriája alapján az indukált tér **árnyékoló** (B₀-t gyengítő) vagy **árnyékolatlanító** (B₀-t erősítő) térrészébe esik-e."
      },
      {
        t: "p",
        text: "**Aromás (benzolgyűrűs) vs. olefin (`C=C`) protonok összehasonlítása:** A **benzolgyűrűben** a `B₀` tér hatására a 6 delokalizált `π`-elektronban erőteljes diamágneses **gyűrűáram** indul meg. Az indukált mágneses erővonalak a gyűrű **belsejében és a gyűrű síkja felett/alatt GYENGÍTIK** a külső `B₀` teret (ezért a `[18]annulén` 6 belső protonja **`−3,0 ppm`**-nél rezonál!), a gyűrű **külső oldalán** viszont — ahol a benzol protonjai ülnek — **ERŐSÍTIK** a `B₀` teret! Emiatt a benzol protonjai erősen árnyékolatlanok (**`7,3 ppm`**, `[18]annulén` külső H-i **`9,3 ppm`**)."
      },
      {
        t: "p",
        text: "Az **olefin (`C=C`)** protonok szintén a kettős kötés anizotrópiájának árnyékolatlanító zónájában (a `C=C` síkjában) helyezkednek el, így itt is **erősíti** az indukált tér a `B₀`-t, de mivel nincs zárt aromás gyűrűáram, a hatás jóval gyengébb: a ciklohexén (`5,6 ppm`) és a ciklohexa-1,3-dién (`5,6–5,8 ppm`) protonjai ~1,5–2 ppm-mel kisebb `δ`-nál jelennek meg, mint a benzol (`7,3 ppm`). Ezzel szemben az **acetilén (`C≡C–H`)** protonja a hengerszimmetrikus `π`-felhő tengelyében ül, ahol az indukált tér **gyengíti** a `B₀`-t (`~2–3 ppm`)."
      }
    ]
  },

  "q-153": {
    blocks: [
      {
        t: "p",
        text: "A **spin–spin kölcsönhatás (csatolás)** az a molekulán belüli mágneses jelenség, amelynek során a vizsgált NMR-aktív mag és a szomszédságában (jellemzően **2–3 kémiai kötés** távolságban, ritkábban 4–5 kötésen át) lévő, kémiailag nem ekvivalens NMR-aktív magok spinállapotai kölcsönösen befolyásolják egymás lokális mágneses terét (MolVil_23 · 27–29. dia). Ennek eredménye a **jelfelhasadás**: a szingulett helyett finomszerkezetű multiplet jelenik meg, amelynek vonalszáma a szomszédos protonok számáról árulkodik."
      },
      {
        t: "p",
        text: "A **csatolási állandó (`J`, mértékegysége `Hz`)** a spin–spin kölcsönhatás erősségének mérőszáma, amely elsőrendű spektrumban közvetlenül leolvasható a multiplet bármely két szomszédos spektrumvonalának távolságaként (pl. `³J_HH` vicinális csatolás nyílt láncban ~7 Hz; `³J_HH` diéderes szögfüggése a Karplus-görbén: `0°`-nál ~10 Hz, `90°`-nál ~0 Hz, `180°`-nál ~13 Hz, 40. dia)."
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért független a `J` értéke a külső `B₀` mágneses térerősségtől (`J ≠ f(B₀)`)?** A spin–spin csatolást nem a külső mágnes, hanem a **molekulán belüli kötő elektronfelhő** közvetíti a két mag saját, állandó nagyságú mágneses momentuma között (a külső `B₀` csak a jel detektálásához szükséges). Ezért `J` kizárólag a molekula belső elektronszerkezetétől és geometriájától függ — egy etilcsoport csatolási állandója 60 MHz-en és 600 MHz-en is pontosan `~7 Hz`!"
      }
    ]
  },

  "q-154": {
    blocks: [
      {
        t: "p",
        text: "Elsőrendű spinrendszerben (`Δν / J > 10` és mágnesesen ekvivalens csoportok esetén) egy vizsgált magcsoport jelét a szomszédságában lévő `n` db ekvivalens `I = 1/2` spinkvantumszámú mag elvileg `2ⁿ` vonalra hasítaná, de mivel az azonos spinállapot-kombinációk energiája megegyezik (elfajultak), a vonalak egybeesnek és **`n + 1` vonalra** egyszerűsödnek (általánosan `2nI + 1`, MolVil_23 · 35–36. dia). A **Pascal-háromszög** `(n + 1)`-edik sora (binomiális együtthatók) pontosan megadja, hány különböző spin-kombináció tartozik az egyes vonalakhoz, és ezzel a multiplet vonalainak **relatív intenzitás-arányát**."
      },
      {
        t: "table",
        caption: "A Pascal-háromszög első sorai és a megfelelő multiplet-elnevezések (MolVil_23 · 35–36. dia)",
        head: ["Szomszédos H-k (n)", "Vonalak száma (n+1)", "Multiplet neve (jele)", "Intenzitás-arány (Pascal)", "Példa (1-brómbután, 43. dia)"],
        rows: [
          ["0", "1", "szingulett (s)", "1", "`CH₃–C(=O)–` (etil-acetát)"],
          ["1", "2", "dublet (d)", "1 : 1", "`–CH(CH₃)₂` metiljei"],
          ["2", "3", "triplet (t)", "1 : 2 : 1", "`Br–CH₂–` és terminális `–CH₃`"],
          ["3", "4", "kvartett (q)", "1 : 3 : 3 : 1", "etilcsoport `–CH₂–`"],
          ["4", "5", "kvintett (qi)", "1 : 4 : 6 : 4 : 1", "`Br–CH₂–CH₂–CH₂–` (C2)"],
          ["5", "6", "szextett (sx)", "1 : 5 : 10 : 10 : 5 : 1", "`–CH₂–CH₂–CH₃` (C3)"]
        ]
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért 1:2:1 a triplet és 1:3:3:1 a kvartett?** Két szomszédos proton spinje négyféleképpen állhat: `↑↑` (1 eset), `↑↓` vagy `↓↑` (2 azonos hatású eset → középső vonal dupla magas!), és `↓↓` (1 eset). Három szomszédnál a `2³ = 8` kombináció `1 (↑↑↑) : 3 (két ↑, egy ↓) : 3 (egy ↑, két ↓) : 1 (↓↓↓)` arányban oszlik meg."
      }
    ]
  },

  "q-155": {
    blocks: [
      {
        t: "p",
        text: "Az **AX típusú spinrendszer** két, egymással spin–spin kölcsönhatásban álló, kémiailag nem ekvivalens magból (vagy mágnesesen ekvivalens csoportból, pl. `A_nX_m`) áll, amelyek kémiai eltolódásának Hz-ben mért távolsága lényegesen nagyobb a köztük lévő csatolási állandónál: **`Δν / J > 10`** (MolVil_23 · 30., 33–34. dia). Emiatt az ABC távoli betűivel (`A` és `X`) jelöljük őket. Az AX rendszer **elsőrendű spektrumot** ad: mindkét mag szimmetrikus, `1 : 1` intenzitású dubletet ad, a két vonal távolsága pontosan `J_AX`, és a multiplet középpontja pontosan a kémiai eltolódás."
      },
      {
        t: "p",
        text: "Ha azonban a két csatoló csoport kémiai eltolódása egymáshoz közel kerül — azaz **`Δν / J < 10`** —, a spinállapotok energiái annyira megközelítik egymást, hogy **kvantummechanikai állapotkeveredés** lép fel, és **magasabbrendű (pl. AB) spektrum** alakul ki (37–39. dia, pl. 5-nitrofurán-1-karbonsav). Ennek következményei: (1) a multiplet elveszíti szimmetriáját, a **belső vonalak intenzitása megnő a külsők rovására** (**tetőeffektus** — a két dublet „egymás felé dől”); (2) bonyolultabb rendszerekben extra **kombinációs vonalak** jelennek meg; (3) a `J` és `δ` már nem olvasható le közvetlenül, csak számítással határozható meg."
      },
      {
        t: "callout",
        kind: "why",
        text: "**Hogyan javítható ki az AB → AX?** Nagyobb `B₀` térerősségű spektrométerrel (pl. 60 MHz → 600 MHz, 39. dia): mivel `Δν` (Hz) tízszeresére nő, míg `J` (Hz) változatlan marad, a `Δν / J` arány megnő és a spektrum elsőrendűvé (AX/AMX) tisztul! (Kivétel a mágneses nonekvivalencia, pl. `AA'BB'`, amely végtelen térerőn sem válik elsőrendűvé.)"
      }
    ]
  },

  "q-156": {
    blocks: [
      {
        t: "p",
        text: "**Kémiailag ekvivalens magoknak** nevezzük a molekulán belül azokat az azonos rendszámú atommagokat, amelyeknek pontosan azonos a kémiai és mágneses környezetük (így azonos a kémiai eltolódásuk, azaz **izokrónok**, és egymás jelét nem hasítják fel, MolVil_23 · 31–32. dia). A pontos szimmetria-alapú definíció szerint két mag akkor kémiailag ekvivalens, ha a molekula kémiai szerkezetéből levezethető **szimmetriaművelettel egymásba transzformálhatók** úgy, hogy a szimmetriaelemekhez viszonyított helyzetük azonos, és a transzformált molekula az eredetitől megkülönböztethetetlen."
      },
      {
        t: "ul",
        items: [
          "**Forgástengely (`C_n`)** cseréli fel őket → **homotóp** magok (mindig kémiailag ekvivalensek, még királis környezetben is; pl. diklórmetán vagy benzol 6 protonja).",
          "**Szimmetriasík (`σ`)** vagy **inverziós centrum (`C_i`)** cseréli fel őket → **enantiotóp** magok (akirális oldószerben kémiailag ekvivalensek, azonos `δ`-t adnak; pl. bróm-klór-metán két H-ja, 32. dia).",
          "**Nincs őket felcserélő szimmetriaelem** (pl. királis centrum melletti `CH₂` két protonja) → **diasztereotóp** magok, amelyek **NEM kémiailag ekvivalensek**, eltérő `δ`-t adnak és egymással is csatolnak!",
          "**Gyors belső mozgás**: szigma-kötés körüli gyors rotáció (pl. `–CH₃` három H-ja, etán 6 H-ja) vagy gyors gyűrűinverzió (ciklohexán szobahőmérsékleten) időátlagban szintén kémiailag ekvivalenssé teszi a magokat."
        ]
      },
      {
        t: "callout",
        kind: "trap",
        text: "Különböztesd meg a kémiai és a **mágneses ekvivalenciát**: kémiailag ekvivalens magok csak akkor mágnesesen is ekvivalensek, ha egy másik csoport minden tagjával **azonos `J`** állandóval csatolnak (pl. para-diszubsztituált benzolnál `AA'BB'` kémiailag ekvivalens, de mágnesesen nem!)."
      }
    ]
  },

  "q-157": {
    blocks: [
      {
        t: "p",
        text: "A **¹³C-NMR spektroszkópia** a `¹³C` izotópot (`I = 1/2`) vizsgálja, amelynek **természetes izotóp-előfordulása mindössze `1,1%`** (pontosabban `1,108%`, MolVil_23 · 11., 51–52. dia; a szén 98,9%-át adó `¹²C` `I = 0` miatt NMR-inaktív!). Alacsony előfordulása és kisebb giromágneses hányadosa (`γ_C ≈ γ_H / 4`) miatt abszolút érzékenysége kb. 5700-szor kisebb az ¹H-énál, mégis nélkülözhetetlen a szerves szerkezetfelderítésben **három fő előnye** miatt:"
      },
      {
        t: "ol",
        items: [
          "**Közvetlen szénváz-információ és hidrogénmentes csoportok kimutatása**: az ¹H-NMR vak a hidrogént nem hordozó szénatomokra, a ¹³C-NMR viszont közvetlenül és tisztán kimutatja a **karbonil (`C=O`)**, **nitril (`C≡N`)**, **alkin (`–C≡C–`)** és **kvaterner szénatomokat** is (pl. etil-acetát `C=O` csúcsa `171,78 ppm`-nél, 58. dia).",
          "**Rendkívül tág kémiai eltolódás-tartomány (`0–220 ppm`)**: kb. húszszor szélesebb az ¹H-NMR `0–12 ppm`-es skálájánál, ezért nagyon ritka a jelátfedés — sok hasonló környezetű atomot tartalmazó nagy molekulákban is szinte minden nem ekvivalens szén külön csúcsot ad.",
          "**Egyszerű, tiszta szingulett-spektrum (¹³C–¹³C csatolás hiánya + ¹H-lecsatolás)**: az `1,1%`-os gyakoriság miatt két `¹³C` atom szomszédságának valószínűsége elhanyagolható (`~0,01%`), így `¹³C–¹³C` csatolás nem zavarja a spektrumot; szélessávú `¹H`-lecsatolással pedig minden szén egyetlen éles szingulettként jelenik meg."
        ]
      }
    ]
  },

  "q-158": {
    blocks: [
      {
        t: "p",
        text: "**¹H-lecsatolás nélkül** a ¹³C-NMR spektrumot rendkívül erős, egy kötésen keresztüli **`¹J_CH = 120–250 Hz`** (`sp³ ~125`, `sp² ~156`, `sp ~250 Hz`), valamint két- és háromkötéses `²J_CH, ³J_CH` heteronukleáris csatolások hasítják fel (MolVil_23 · 52–57., 66. dia). Egy `CH₃` szén kvartetté, egy `CH₂` tripletté, a távolabbi protonok miatt pedig tovább hasadó multiplet-erdővé esik szét (pl. etil-acetátban az `O–CH₂` `t-qa` multipletet ad `¹J_CH = 147,43 Hz` és `²J_CH = 4,42 Hz` csatolásokkal, 54–55. dia). Ez két okból is súlyos probléma: a csúcsok **átfednek**, és a jel intenzitása több vonal között oszlik meg, ami **drasztikusan rontja az amúgy is gyenge jel/zaj viszonyt**."
      },
      {
        t: "p",
        text: "A **szélessávú ¹H-lecsatolás** során a ¹³C-spektrum felvétele alatt egy második, kis energiájú rádiófrekvenciás sugárzással folyamatosan besugározzuk (telítésbe visszük) a teljes ¹H-tartományt (56. dia). Ennek **kettős kedvező hatása** van a spektrumra:"
      },
      {
        t: "ul",
        items: [
          "**Finomszerkezet egyszerűsödése**: a gyorsan váltakozó protonspinek időátlagban kioltják a `¹³C–¹H` csatolást, így minden multiplet **egyetlen éles szinguletté** olvad össze — megszűnik az átfedés, azonnal megszámolhatók a nem ekvivalens szénatomok.",
          "**Érzékenység növekedése**: egyrészt a multiplet energiája egyetlen csúcsba összpontosul, másrészt a **nukleáris Overhauser-effektus (NOE)** következtében a hidrogénatomokat hordozó szenek jelintenzitása akár 2–3-szorosára megnő!"
        ]
      },
      {
        t: "callout",
        kind: "tip",
        text: "A lecsatolás miatt elvesző `CH₃ / CH₂ / CH / C_q` információt **DEPT** kísérlettel (57. dia) nyerjük vissza, miközben megőrizzük a tiszta szingulett-spektrumot."
      }
    ]
  },

  "q-159": {
    blocks: [
      {
        t: "p",
        text: "Míg az **¹H-NMR** kémiai eltolódásai egy szűk, **`0–12 ppm`** (ritkán 14 ppm) tartományba zsúfolódnak, a **¹³C-NMR** tartománya kb. húszszor tágabb, **`0–220 ppm`** (MolVil_23 · 56., 59–65. dia). Ennek fizikai oka, hogy a szénatomon a `2p` vegyértékelektronok paramágneses árnyékolási járuléka sokkal érzékenyebb a kötésszerkezet és az elektronsűrűség változásaira, mint a hidrogén gömbszimmetrikus `1s` elektronja. A ¹³C kémiai eltolódást **négy fő szerkezeti tényező** határozza meg:"
      },
      {
        t: "ul",
        items: [
          "**Hibridizáció (60. dia)**: `sp³` szenek **`0–100 ppm`** (alkil `0–50`, `C–N/C–O` `40–80`) < `sp` szenek **`70–110 ppm`** (`C≡C` `70–95`, `C≡N` `110–125`) < `sp²` szenek **`100–220 ppm`** (alkén/aromás `100–160`, észter/amid `C=O` `165–185`, aldehid/keton `C=O` `190–220 ppm`).",
          "**Induktív (`−I`) effektus (61. dia)**: a szénhez kapcsolódó elektronegatív csoportok elszívják az elektronsűrűséget és nagy `+Δδ` eltolódást okoznak (`H₃C–(CH₂)n–CH₂–X`: `H` 0, `CH₃` +9, `NH₂` +29, `Cl` +31, `OH` +48, `F` +68 ppm). Pl. bután-1-olban `C1(OH) = 62,0`, `C2 = 34,6`, `C3 = 18,8`, `C4 = 13,6 ppm` (68. dia).",
          "**Nehézatom-effektus (62. dia)**: a nagy rendszámú halogének (Br, főleg I) sok elektronja diamágnesesen **árnyékolja** a szomszédos ¹³C-at, csökkentve `δ`-t (`CF₄` +118,5, `CCl₄` +96,5, de `CBr₄` **−28,7**, `CI₄` **−292,5 ppm**; 1-brómbután `C1` csak ~34 ppm!).",
          "**Mezomer (`±M`) effektus (63–64. dia)**: monoszubsztituált benzol para-szénatomját a `+M` csoportok árnyékolják (`–N(CH₃)₂` −11,8; `–OCH₃` −8,1 ppm), a `−M` csoportok árnyékolatlanítják (`–COCH₃` +4,2; `–NO₂` +6,0 ppm)."
        ]
      }
    ]
  },

  "q-160": {
    blocks: [
      {
        t: "p",
        text: "Az **integrált intenzitás** az ¹H-NMR spektrum rezonanciajele alatti terület (amelyet a spektrumon lépcsős integrálgörbeként rajzolnak ki, MolVil_23 · 25–26. dia). Mivel standard mérési feltételek mellett minden rezonáló protonmag azonos mértékben járul hozzá a jelhez, **a jel alatti terület szigorúan egyenesen arányos az adott kémiai környezetben lévő (kémiailag ekvivalens) protonok számával**."
      },
      {
        t: "ol",
        items: [
          "Mérd le az egyes multipletekhez tartozó integrállépcsők magasságát (vagy olvasd le a kiírt integrálértékeket, pl. etil-acetátnál `1,93 : 2,94 : 3,00`, 25. dia).",
          "Oszd el mindet a legkisebb lépcsővel (vagy egy biztosan ismert csoporthoz, pl. `CH₃ = 3H` viszonyítsd), hogy kis egész számú relatív arányt kapj (`2 : 3 : 3`).",
          "Ha ismert az összegképlet (pl. MS-ből), a relatív arányt felszorozva megkapod minden egyes csoport pontos protonszámát; ha nem ismert, akkor is kizárhatsz szerkezeteket."
        ]
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Két fontos figyelmeztetés:** (1) Az integrál önmagában csak **relatív arányt** ad: a metil-diklóracetát (`1H : 3H`) és a dimetil-malonát (`2H : 6H`, 26. dia) egyaránt `1 : 3` arányú két szingulettet ad — a kémiai eltolódás (`δ`) dönt köztük! (2) A kvantitatív integrálás csak az **¹H-NMR**-ben érvényes, a rutin ¹H-lecsatolt **¹³C-NMR**-ben a NOE és az eltérő `T₁` relaxációs idők miatt NEM!"
      }
    ]
  },

  "q-161": {
    blocks: [
      {
        t: "p",
        text: "Az **MRI (Magnetic Resonance Imaging — mágneses magrezonancia képalkotás)** a ¹H-NMR jelenség orvosi diagnosztikai alkalmazása, amelyért Paul C. Lauterbur és Sir Peter Mansfield 2003-ban orvosi Nobel-díjat kapott (MolVil_23 · 6., 70–71. dia). Az emberi test kb. **70%-át víz (`H₂O`)** és jelentős mennyiségű zsír alkotja, így hatalmas mennyiségben tartalmaz páratlan protonszámú (`I = 1/2`) hidrogénatomokat."
      },
      {
        t: "ol",
        items: [
          "**Erős állandó mágneses tér (`B₀`, tipikusan 1,5–3 T)**: a páciens vizsgált testrészében a vízmolekulák és zsírok protonjainak mágneses momentumai iránykvantálódnak.",
          "**Térbeli kódolás mágneses térgradiensekkel**: a szkenner három tengelye mentén kapcsolt gyenge mágneses gradiensek révén minden egyes térfogatelem (`voxel`) és réteg egyedi Larmor-frekvenciát kap.",
          "**Rádiófrekvenciás gerjesztés és relaxáció**: RF-impulzusokkal rétegenként megdöntik a protonok spinjének irányát; a gerjesztés után az eredeti állapotba való visszatérés (**`T₁` és `T₂` relaxáció**) során visszasugárzott jelet detektálják, majd számítógépes Fourier-transzformációval 3D anatómiai képpé rekonstruálják. Két fő típusa a **strukturális MRI (sMRI)** és az agy/szervek működését mérő **funkcionális MRI (fMRI)**."
        ]
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért a legkevésbé invazív és legbiztonságosabb képalkotó eljárás?** Ellentétben a röntgennel és a komputertomográfiával (CT), az MRI **egyáltalán nem használ ionizáló (röntgen- vagy γ-) sugárzást**, csupán kis energiájú rádióhullámokat és mágneses teret alkalmaz, így nincs DNS-károsító sugárterhelés és nem igényel beavatkozást. Emellett a lágy szövetek eltérő víztartalma és `T₁/T₂` relaxációja miatt a CT-nél sokkal jobb lágyrész-kontrasztot ad (agy, gerincvelő, ízületek, daganatok)."
      }
    ]
  }
};
