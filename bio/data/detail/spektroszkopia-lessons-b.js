export const LESSON_DETAIL_B = {
  "spek-nmr-alap": {
    blocks: [
      {
        t: "h",
        text: "Mit tud az NMR? Nobel-díjak és a kísérleti elrendezés",
        ref: "MolVil_23 · 4–9. dia"
      },
      {
        t: "p",
        text: "A **mágneses magrezonancia (NMR)** a szerves szerkezetfelderítés legerősebb módszere, mert egyszerre négy szinten ad információt a molekuláról (5. dia): (1) **konstitúció** (az atomok kapcsolódási sorrendje), (2) **konfiguráció** (kettős kötések cisz/transz geometriája, kiralitáselemek relatív konfigurációja), (3) **konformáció** (3D térszerkezet), és (4) **dinamika** (konformerek, rotamerek, tautomerek egymásba alakulási sebessége). A módszer fejlődését négy **Nobel-díj** jelzi (6. dia): **Felix Bloch és Edward Mills Purcell** (1952, fizikai — elméleti alapok és első mérések), **Richard Ernst** (1991, kémiai — nagy felbontású FT-NMR és 2D-NMR), **Kurt Wüthrich** (2002, kémiai — biológiai makromolekulák 3D szerkezete oldatban), valamint **Paul C. Lauterbur és Sir Peter Mansfield** (2003, orvosi — MRI felfedezése)."
      },
      {
        t: "p",
        text: "A kísérleti elrendezés négy alapvető részből áll (7–9. dia): (1) a **szupravezető tekercs**, amely a rendkívül stabil, homogén `B₀` állandó mágneses teret (`z`-irány) állítja elő; (2) a **küvetta (NMR-cső)**, amelyben **5–20 mg mintát 0,5–1,0 ml deuterált oldószerben** (pl. `CDCl₃`, `DMSO-d₆`) oldanak; (3) az **adótekercs**, amely a `B₀`-ra merőleges `B₁` rádiófrekvenciás teret sugározza be (`B₀ >> B₁`); és (4) a **vevőtekercs**, amely a minta válaszjelét detektálja. A szupravezető tekercset egy többrétegű **kriosztát** tartja szupravezető állapotban (9. dia): kívülről befelé **`10⁻⁷ Pa` vákuumkamra**, folyékony **nitrogénkamra (`−196 °C`)**, majd belül folyékony **héliumkamra (`−269 °C`, ~4 K)**, közepén a szobahőmérsékletű mintacsatornával."
      },
      {
        t: "h",
        text: "Az atommagok mágneses tulajdonságai és az NMR-aktivitás feltétele",
        ref: "MolVil_23 · 10–11. dia"
      },
      {
        t: "p",
        text: "Egy atommag akkor **NMR-aktív**, ha saját **magspin-kvantumszáma nem nulla (`I ≠ 0`)**, mert csak ekkor rendelkezik `P = (h / 2π) · √(I(I+1))` spinmomentummal és ezzel arányos **`μ = γ·P`** mágneses dipólusmomentummal (ahol `γ` az atommagra jellemző **giromágneses hányados**). Az `I` értékét a magot felépítő protonok és neutronok párossága szabja meg (10. dia):"
      },
      {
        t: "table",
        caption: "NMR-aktivitás és a legfontosabb mérhető izotópok adatai (MolVil_23 · 10–11. dia)",
        head: ["Izotóp", "Proton / Neutron", "Spin (I)", "Term. előfordulás", "Rel. / Absz. érzékenység", "ν₀ (4,7 T / 9,4 T)"],
        rows: [
          ["¹²C, ¹⁶O", "páros / páros", "0 (NMR-INAKTÍV)", "98,9% / 99,8%", "—", "Nem ad NMR-jelet!"],
          ["¹H", "páratlan / páros", "1/2", "99,98%", "1,00 / 1,00", "200,0 / 400,0 MHz"],
          ["¹³C", "páros / páratlan", "1/2", "1,108%", "1,59·10⁻² / 1,76·10⁻⁴", "50,3 / 100,6 MHz"],
          ["¹⁴N", "páratlan / páratlan", "1 (kvadrupól)", "99,63%", "1,01·10⁻³ / 1,01·10⁻³", "14,4 / 28,9 MHz"],
          ["¹⁵N", "páratlan / páros", "1/2", "0,37%", "1,04·10⁻³ / 3,85·10⁻⁶", "20,3 / 40,5 MHz"],
          ["¹⁹F", "páratlan / páros", "1/2", "100%", "0,83 / 0,83", "188,2 / 376,3 MHz"],
          ["³¹P", "páratlan / páros", "1/2", "100%", "6,63·10⁻² / 6,63·10⁻²", "81,0 / 161,9 MHz"]
        ]
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért a ¹H az NMR „királya”, és miért nem zavarják a ¹²C és ¹⁶O magok a spektrumot?** A ¹H egyszerre rendelkezik `I = 1/2` spinnel (éles vonalak, nincs kvadrupól-kiszélesedés), ~100% természetes gyakorisággal és a legnagyobb giromágneses hányadossal (`γ`), így abszolút érzékenysége ~5700-szorosa a ¹³C-énak. Ráadásul a szerves váz 98,9%-át adó ¹²C és 99,8%-át adó ¹⁶O `I = 0` miatt teljesen „láthatatlan”, nem bonyolítja túl a ¹H-NMR spektrumot."
      },
      {
        t: "h",
        text: "Atommagok viselkedése B₀ térben, Larmor-precesszió és B₀-függő érzékenység",
        ref: "MolVil_23 · 12–15. dia"
      },
      {
        t: "p",
        text: "Külső `B₀` mágneses tér nélkül az atommagok mágneses momentumai véletlenszerű irányban állnak (elfajult állapot). A `z`-irányú `B₀` tér bekapcsolásakor **iránykvantálás** lép fel: a mágneses momentum `z`-komponense csak `2I + 1` diszkrét értéket vehet fel (`m = I, I−1, …, −I`; `μ_z = m·γ·h/(2π)`). Az `I = 1/2` spinkvantumszámú magoknál (`¹H`, `¹³C`) ez **két energiaszintet** (Zeeman-felhasadást) jelent: az alacsonyabb energiájú **`α` (`m = +1/2`, ↑, párhuzamos)** és a magasabb energiájú **`β` (`m = −1/2`, ↓, ellentétes)** állapotot. Eközben a mágneses momentum-vektorok pörgettyűként kúp mentén keringenek `B₀` körül (**Larmor-precesszió**), `ω = γ·B₀` körfrekvenciával."
      },
      {
        t: "callout",
        kind: "formula",
        text: "**Az NMR három alapegyenlete (MolVil_23 · 13–14. dia):**\n1. **Energia-különbség és rezonanciafeltétel:** `ΔE = h·ν₀ = (h / 2π) · γ · B₀`, tehát `ν₀ = (γ / 2π) · B₀` (`4,7 T → 200 MHz`, `9,4 T → 400 MHz` ¹H-re).\n2. **Boltzmann-eloszlás (szintek benépesülése):** `N_β / N_α = e^(−ΔE / kT)`. Mivel `ΔE` rendkívül kicsi (500 MHz-en is csak ~0,20 J/mol), szobahőmérsékleten `N_α` alig néhány milliomodrésszel nagyobb `N_β`-nál — ez az NMR alapvetően kicsi érzékenységének fizikai oka!\n3. **B₀ növelésének kettős haszna:** nagyobb `B₀` mágnessel lineárisan nő `ΔE`, így nő a Boltzmann-felesleg (`N_α − N_β`, tehát az **érzékenység**), ÉS szétfeszül a spektrum Hz-skálája (nő a **felbontás**)."
      },
      {
        t: "p",
        text: "A rádiófrekvenciás **`B₁` tér** (impulzus) hatása a forgó koordináta-rendszerben érthető meg legkönnyebben (15. dia): egy **`90°-os impulzus`** az eredetileg `z`-irányú makroszkopikus mágnesezettséget az `xy`-síkba fordítja — mikroszkopikusan **kiegyenlíti az α és β szintek betöltöttségét, és fáziskoherenciát hoz létre** a precesszáló spinek között. A **`180°-os impulzus`** teljesen invertálja a spinpopulációkat (`−z` irány). Az impulzus kikapcsolása után a koherensen forgó `xy`-mágnesezettség váltakozó feszültséget indukál a vevőtekercsben, miközben lecseng (**FID — Free Induction Decay**, időfüggő jel). A FID-ből **Fourier-transzformációval (FT)** nyerjük a frekvenciafüggő NMR-spektrumot."
      },
      {
        t: "h",
        text: "Kémiai árnyékolás, kémiai eltolódás (δ) és a TMS referencia",
        ref: "MolVil_23 · 18–21. dia"
      },
      {
        t: "p",
        text: "Ha minden proton pontosan ugyanazon a `ν₀` frekvencián rezonálna, az NMR haszontalan lenne a kémiában. A molekulában azonban minden atommagot **elektronfelhő** vesz körül. A külső `B₀` mágneses tér az elektronfelhőben gyenge cirkuláló áramot indukál, amely a Lenz-törvény értelmében a külső térrel **ellentétes irányú indukált mágneses teret (`B_ind = −σ·B₀`)** kelt a mag helyén. Így a mag által ténylegesen érzékelt effektív tér kisebb lesz: **`B_eff = B₀ − σ·B₀ = B₀(1 − σ)`**, ahol `σ` az **árnyékolási állandó**. Ennek megfelelően a rezonanciafeltétel: `h·ν = (h/2π)·γ·B₀(1 − σ)`."
      },
      {
        t: "ul",
        items: [
          "**Nagyobb elektronsűrűség** → **jobban árnyékolt mag** (`σ` nagy) → kisebb `B_eff` → kisebb frekvencia → **kisebb kémiai eltolódás (`δ` jobb oldalon, diamágneses eltolódás)**.",
          "**Kisebb elektronsűrűség** → **kevésbé árnyékolt (árnyékolatlan) mag** (`σ` kicsi) → nagyobb `B_eff` → nagyobb frekvencia → **nagyobb kémiai eltolódás (`δ` bal oldalon, paramágneses eltolódás)**."
        ]
      },
      {
        t: "p",
        text: "A kémiai eltolódás műszerfüggetlen megadásához bevezetjük a dimenziótlan **ppm skálát** (20–21. dia): **`δ = [(ν_jel − ν_ref) / ν₀] · 10⁶` [ppm]**, ahol `ν₀` a spektrométer alapfrekvenciája (pl. `400·10⁶ Hz`), `ν_jel − ν_ref` pedig a Hz-ben mért frekvenciakülönbség. Referenciaként a **tetrametil-szilánt (`TMS`, `Si(CH₃)₄`, `δ = 0,00 ppm`)** használjuk négy okból: (1) a szilícium kisebb elektronegativitása (`1,8`) miatt a 12 metilproton erősebben árnyékolt, mint szinte bármely szerves vegyület protonja, így a szerves jelek pozitív `δ`-ra (`0–12 ppm`) esnek; (2) a 12 ekvivalens proton egyetlen éles, intenzív szingulettet ad már kis mennyiségben is; (3) kémiailag inert, nem reagál a mintával; (4) alacsony forráspontú (`~27 °C`), mérés után könnyen elpárologtatható."
      },
      {
        t: "h",
        text: "A kémiai eltolódást befolyásoló tényezők: I. induktív effektus és III. mezomer effektus",
        ref: "MolVil_23 · 22., 24. dia"
      },
      {
        t: "p",
        text: "A proton környezetének elektronsűrűségét és lokális mágneses terét három fő szerkezeti hatás határozza meg: **induktív effektus**, **mágneses anizotrópia** és **mezomer effektus**. Az **induktív effektus** (`−I` elektronvonzó vagy `+I` elektronküldő hatás, 22. dia) a `σ`-kötéseken át csökkenti vagy növeli az elektronsűrűséget, és a távolsággal gyorsan lecseng. A pozitív töltés vagy nagy elektronegativitású heteroatom drasztikusan lecsökkenti az árnyékolást (nagy `δ`), míg a negatív töltés növeli azt (kis `δ`):"
      },
      {
        t: "table",
        caption: "Induktív, töltés- és mezomer hatások pontos δ értékei a kurzus diáiból (MolVil_23 · 22. és 24. dia)",
        head: ["Hatás / Sorozat", "Vegyületek és mért ¹H-NMR δ értékek (ppm)", "Fizikai magyarázat"],
        rows: [
          ["Halogén −I sorozat", "`CH₃–I` (2,15) < `CH₃–Br` (2,70) < `CH₃–Cl` (3,05) < `CH₃–F` (4,30)", "Növekvő elektronegativitás → erősebb −I → kisebb elektronsűrűség → nagyobb δ"],
          ["Töltés sp³ szénen", "izobután `(CH₃)₃CH` (0,89) → terc-butil-kation `(CH₃)₃C⁺` (4,35)", "Pozitív töltés erősen elszívja az elektronfelhőt"],
          ["Allil-anion vs. kation", "Allil-anion (szélső 2,46; középső 6,28) vs. allil-kation (szélső 8,97; középső 9,64)", "Delokalizált negatív töltés árnyékol, pozitív töltés árnyékolatlanná tesz"],
          ["Aromás 6π töltéssor", "`C₅H₅⁻` (5,37) < benzol `C₆H₆` (7,27) < tropílium `C₇H₇⁺` (9,17)", "Mindhárom aromás 6π gyűrű, a ~2 ppm-es lépcsőket a töltés elektronsűrűsége okozza"],
          ["+M vs. −M aromás gyűrűn", "Fenol (`–OH`, +M): orto 6,7, para 6,8, meta 7,15 vs. Nitrobenzol (`–NO₂`, −M): orto 8,2, para 7,6, meta 7,5", "A +M csoport orto/para helyzetben növeli az elektronsűrűséget (árnyékol), a −M csökkenti (árnyékolatlanít)"],
          ["Konjugált enál (−M)", "Krotonaldehid (`CH₃–CH=CH–CHO`): α-H = 6,17 ppm, β-H = 6,87 ppm", "A karbonil −M rezonanciája a β-szénre tesz parciális pozitív töltést → β-H nagyobb δ!"]
        ]
      },
      {
        t: "h",
        text: "II. Mágneses anizotrópia és az aromás gyűrűáram",
        ref: "MolVil_23 · 23. dia"
      },
      {
        t: "p",
        text: "A puszta induktív effektus nem magyarázza meg, miért jelennek meg az alkén (`~5–6 ppm`), az aromás (`~7–8 ppm`) és az aldehid (`~9–10 ppm`) protonok olyan nagy `δ`-nál, miközben a hármas kötésű **acetilén (`–C≡C–H`)** protonja az erősebb `sp` elektronegativitás ellenére csak `~2–3 ppm`-nél rezonál! A kulcs a **mágneses anizotrópia**: a `π`-kötések és aromás gyűrűk elektronfelhője nem gömbszimmetrikus, ezért a külső `B₀` tér hatására irányfüggő (anizotrop) indukált mágneses teret hoz létre, amely a tér egyes zónáiban **gyengíti (`+` árnyékoló kúp)**, más zónáiban viszont **erősíti (`−` árnyékolatlanító zóna)** a `B₀` teret."
      },
      {
        t: "ul",
        items: [
          "**Aromás gyűrűáram (benzol és [18]annulén, 23. dia)**: a benzol gyűrűjének síkjára merőleges `B₀` tér diamágneses **gyűrűáramot** indít a 6 delokalizált `π`-elektronban. Az indukált mágneses erővonalak a gyűrű **belsejében és felette/alatta gyengítik** `B₀`-t (árnyékolás), a gyűrű **külső oldalán** viszont — ahol az aromás protonok ülnek — **`B₀`-val azonos irányúak, tehát ERŐSÍTIK a teret**! Ezért a benzol protonjai `7,3 ppm`-nél rezonálnak (szemben a ciklohexén `5,6 ppm` és a ciklohexa-1,3-dién `5,6–5,8 ppm` értékeivel). A gyűrűáram leglátványosabb bizonyítéka a **`[18]annulén`** (23. dia): a 12 külső proton erősen árnyékolatlan (**`+9,3 ppm`**), míg a gyűrű belsejébe mutató 6 belső proton az indukált tér árnyékoló zónájában ül, így a TMS-en túl, **`−3,0 ppm`**-en ad jelet!",
          "**Olefin (`C=C`) és karbonil (`C=O`) anizotrópia**: a kettős kötés síkjában lévő protonok (alkén `5,6 ppm`, aldehid `9–10 ppm`, illetve a dián látható aromás keton `C=O`-hoz közeli orto protonja **`8,0 ppm`** a többi `7,0–7,4 ppm`-mel szemben) az árnyékolatlanító zónába esnek; a kettős kötés síkja felett/alatt lévő protonok (pl. norbornén híd-protonjai: `1,0` vs. `1,3 ppm`) viszont gyengébb teret éreznek.",
          "**Acetilén (`C≡C`) anizotrópia**: a hengerszimmetrikus `π`-elektronfelhőben keringő áram a kötéstengely mentén **gyengíti** a `B₀` teret, ezért a terminális alkin protonja erősen árnyékolt marad (`~2–3 ppm`)."
        ]
      },
      {
        t: "example",
        title: "Miért műszerfüggetlen a δ (ppm), miközben a Hz-eltérés változik?",
        steps: [
          "1. A kloroform (`CHCl₃`) protonjának kémiai eltolódása `δ = 7,27 ppm`.",
          "2. Egy **200 MHz-es (4,7 T)** spektrométeren a TMS-től mért frekvenciakülönbsége: `Δν = δ · ν₀ / 10⁶ = 7,27 · 200 = 1454 Hz`.",
          "3. Egy **600 MHz-es (14,1 T)** spektrométeren ugyanannak a protonnak a frekvenciakülönbsége háromszorosára nő: `Δν = 7,27 · 600 = 4362 Hz`.",
          "4. Mivel a `δ` definíciójában leosztunk `ν₀`-lal (`1454/200 = 4362/600 = 7,27 ppm`), bármely mágneses térerősségű műszeren azonos `δ` értéket kapunk."
        ],
        answer: "Δν (Hz) egyenesen arányos B₀-lal, de δ (ppm) teljesen független B₀-tól."
      },
      {
        t: "example",
        title: "Benzol, fenol és nitrobenzol aromás protonjainak δ-sorrendje (MolVil_23 · 24. dia)",
        steps: [
          "1. **Kiindulási pont (benzol)**: mind a 6 proton ekvivalens, `δ = 7,27 ppm`.",
          "2. **Fenol (`–OH`, erős +M donor)**: a rezonanciahatárszerkezetek negatív parciális töltést tesznek az **orto** és **para** szénatomokra → megnő az elektronsűrűség → erősödik az árnyékolás → orto `6,7 ppm`, para `6,8 ppm` (kisebb δ, mint a benzolé!), míg a meta alig változik (`7,15 ppm`).",
          "3. **Nitrobenzol (`–NO₂`, erős −M és −I elektronvonzó)**: a rezonancia pozitív parciális töltést visz az orto/para helyekre, plusz az orto proton közel van a nitrocsoport oxigénjeinek anizotrópiájához → orto `8,2 ppm`, para `7,6 ppm`, meta `7,5 ppm` (mind nagyobb a benzolénál)."
        ],
        answer: "Fenol orto/para < benzol < nitrobenzol meta < para < orto."
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Tipikus ZH-csapdák az NMR alapjainál:** (1) A benzol külső protonjainál a gyűrűáram **ERŐSÍTI** (nem gyengíti!) a külső `B₀` teret — gyengítés a gyűrű belsejében (pl. `[18]annulén` belső H-i, `−3,0 ppm`) és az acetilén tengelyében lép fel! (2) Ne keverd az irányokat: **balra = nagyobb δ = kisebb elektronsűrűség = kevésbé árnyékolt = nagyobb frekvencia (paramágneses eltolódás)**; **jobbra (TMS felé) = kisebb δ = nagyobb elektronsűrűség = jobban árnyékolt (diamágneses eltolódás)**. (3) A `¹²C` és `¹⁶O` azért inaktív, mert `I = 0` (páros proton- ÉS páros neutronszám), nem azért, mert nincs elektronjuk."
      }
    ]
  },

  "spek-nmr-csatol-13c": {
    blocks: [
      {
        t: "h",
        text: "Integrált intenzitás és a spin–spin csatolás fizikai eredete",
        ref: "MolVil_23 · 25–30. dia"
      },
      {
        t: "p",
        text: "Az ¹H-NMR spektrum második nagy információforrása az **integrált intenzitás** (25–26. dia): a rezonanciajel alatti terület pontosan arányos az adott jelet adó kémiailag ekvivalens protonok számával. Az integrálgörbe lépcsőmagasságaiból közvetlenül megkapjuk a molekulában lévő protoncsoportok **relatív darabszám-arányát** (pl. etil-acetátban `1,93 : 2,94 : 3,00 ≈ 2 : 3 : 3`, 25. dia). Fontos azonban, hogy az integrál csak **arányt** ad: a metil-diklóracetát (`Cl₂HC–COOCH₃`, `1H : 3H`) és a dimetil-malonát (`H₂C(COOCH₃)₂`, `2H : 6H`) egyaránt két szingulettet ad `1 : 3` integrálaránnyal (26. dia), ezért a pontos azonosításhoz mindig össze kell vetni a kémiai eltolódással is (`Cl₂HC–` ~6,0 ppm vs. `–CH₂–` ~3,4 ppm)!"
      },
      {
        t: "p",
        text: "A harmadik, szerkezetileg legbeszédesebb jelenség a **spin–spin kölcsönhatás (csatolás)** és a **jelfelhasadás** (27–30. dia). A rezonanciajelek gyakran nem egyes vonalak (szinguletek), hanem finomszerkezettel rendelkező **multipletek**. Ennek oka, hogy a vizsgált `X` mag szomszédságában lévő, kémiailag nem ekvivalens `A` mag (`I = 1/2`) két spinállapotban (`α` ↑ vagy `β` ↓) lehet, és mágneses momentuma a **kémiai kötéseket alkotó elektronfelhőn keresztül** (tipikusan **2–3 kötésen át**, ritkábban 4–5 kötésen) kismértékben megnöveli vagy lecsökkenti az `X` mag által érzékelt helyi mágneses teret. Így az `X` mag két kissé eltérő frekvencián rezonál (dublet), és a szomszédos vonalak távolsága a **csatolási állandó (`J`, mértékegysége `Hz`)**."
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért független a J csatolási állandó a külső B₀ mágneses tértől?** A spin–spin csatolás a molekulán belüli elektronfelhő által közvetített belső mágneses kölcsönhatás, amely kizárólag a kötések számától, típusától és térszerkezetétől függ (a külső `B₀` csak a detektáláshoz kell). Ezért **`J ≠ f(B₀)`** (Hz-ben állandó!), míg a kémiai eltolódás frekvenciakülönbsége **`Δν = f(B₀)`** (Hz-ben egyenesen arányos `B₀`-lal!). Ha `A` csatol `X`-szel, a hatás kölcsönös: mindkét multipletben pontosan ugyanaz a `J_AX` távolság mérhető!"
      },
      {
        t: "h",
        text: "Izokrónia, kémiai és mágneses ekvivalencia, spinrendszerek jelölése",
        ref: "MolVil_23 · 31–33. dia"
      },
      {
        t: "p",
        text: "Mielőtt a jelfelhasadást megszámoljuk, pontosan el kell különíteni három fogalmat (31–32. dia):"
      },
      {
        t: "ul",
        items: [
          "**Izokrón magok**: azonos kémiai eltolódásnál jelet adó magok (oka lehet véletlen jelátfedés vagy kémiai ekvivalencia).",
          "**Kémiailag ekvivalens magok**: olyan magok, amelyeket a molekula szerkezetéből adódó **szimmetriaművelet** egymásba transzformál úgy, hogy a molekula önmagával megkülönböztethetetlen marad (32. dia: forgástengely `C_n` → **homotóp**; szimmetriasík `σ` vagy inverziós centrum `C_i` → **enantiotóp**; ha nincs szimmetriaelem → **diasztereotóp**, ezek kémiailag nem ekvivalensek!). Gyors szigma-kötés körüli rotáció (pl. `–CH₃` csoport) szintén kiegyenlíti a három protont. Kémiailag ekvivalens protonok **egymás jelét nem hasítják fel**.",
          "**Mágnesesen ekvivalens magok**: olyan kémiailag ekvivalens magok, amelyek csoportjának minden tagja a molekula bármely más csatoló magjával **azonos csatolási állandóval (`J`)** csatol (32. dia: pl. `CH₂=CF₂`-ben a két H azonos távolságra és geometriával van a két F-től, `J_HaFa = J_HaFb`? Nem: cisz vs. transz miatt `J_cisz ≠ J_transz`, tehát kémiailag ekvivalensek, de mágnesesen NEM ekvivalensek, `AA'XX'`!)."
        ]
      },
      {
        t: "p",
        text: "A **spinrendszerek jelölésében** (33. dia) az ABC azonos betűjét kapják a kémiailag ekvivalens magok, különböző betűket a nem ekvivalensek. Ha `Δν` nagy (messze vannak), az ABC távoli betűit használjuk (**`AX`**, **`AMX`**); ha `Δν` kicsi (közel vannak), közeli betűket (**`AB`**, **`ABC`**). A kémiailag ÉS mágnesesen ekvivalens magok számát alsó index jelzi (`A₂B`, `A₃X₂`), a kémiailag ekvivalens, de mágnesesen nem ekvivalens magokat felső vessző (`AA'BB'`)."
      },
      {
        t: "h",
        text: "Elsőrendű (AX, Pascal-háromszög) vs. magasabbrendű (AB) spektrumok és a Karplus-görbe",
        ref: "MolVil_23 · 34–40. dia"
      },
      {
        t: "p",
        text: "Egy spinrendszer akkor ad **elsőrendű spektrumot** (`A_nX_m`), ha (1) a csatoló magok kémiai eltolódás-különbsége Hz-ben lényegesen nagyobb a csatolási állandónál (**`Δν / J > 10`**), ÉS (2) a kémiailag ekvivalens magok mágnesesen is ekvivalensek (34. dia). Ekkor a négy elsőrendű szabály érvényes (35–36. dia): (a) `n` db ekvivalens `I = 1/2` szomszédos mag hatására a jel az elvileg `2ⁿ` vonal helyett **`n + 1` vonalra** egyszerűsödik (általánosan `2nI + 1`); (b) a vonalak relatív intenzitásait a **Pascal-háromszög `(n+1)`-edik sora** adja meg (`s: 1`, `d: 1:1`, `t: 1:2:1`, `q: 1:3:3:1`, `qi: 1:4:6:4:1`, `sx: 1:5:10:10:5:1`); (c) bármely két szomszédos vonal távolsága pontosan **`J` (Hz)**; (d) a multiplet pontosan a kémiai eltolódásra (`δ`) centrált szimmetrikus."
      },
      {
        t: "p",
        text: "**Magasabbrendű spektrum** alakul ki, ha **`Δν / J < 10`** (pl. `AB`, `ABC` rendszer, mint az 5-nitrofurán-1-karbonsavban) és/vagy mágnesesen nem ekvivalens magok vannak (`AA'BB'`, pl. orto-diklórbenzol, ftálsav, különbözően para-diszubsztituált benzol, 37. dia). Ilyenkor a kvantummechanikai állapotok keveredése miatt **jeltorzulások** lépnek fel: a belső vonalak intenzitása megnő a külsők rovására (**tetőeffektus** — a vonalak „egymás felé dőlnek”), kombinációs vonalak jelennek meg, és `J` nem olvasható le egyszerűen. Kulcsfontosságú különbség: az **`AB` / `ABC` rendszerek nagyobb `B₀` térerősségen** (pl. 60 MHz → 600 MHz, 39. dia) **`AX` / `AMX` elsőrendűvé tisztulnak** (mert `Δν` 10-szeresére nő, míg `J` állandó!), míg a mágneses nonekvivalencia (`AA'BB'`) végtelen térerőn sem válik elsőrendűvé."
      },
      {
        t: "p",
        text: "A 3D térszerkezet meghatározásának alapja a **Karplus-összefüggés** (40. dia): a vicinális **`³J_HH`** csatolási állandó erősen függ a két C–H kötés közötti **`φ` diéderes szögtől**: `φ = 0°`-nál `³J ≈ 10 Hz`, `φ = 90°`-nál közel **0 Hz** (merőleges pályák nem csatolnak!), `φ = 180°`-nál (antiperiplanáris, pl. ciklohexán diaxiális H-k!) pedig maximális, **`³J ≈ 13 Hz`**. A relaxáció két időállandója (41–42. dia): **`T₁` (longitudinális / spin–rács relaxáció)** a `z`-mágnesezettség termikus egyensúlyba való visszaépülése (`M_z(t) = M_z0(1 − e^(−t/T₁))`), **`T₂` (transzverzális / spin–spin relaxáció)** pedig az `xy`-mágnesezettség és a fáziskoherencia eltűnése (`M_xy(t) = M_xy0 · e^(−t/T₂)`)."
      },
      {
        t: "h",
        text: "¹H-NMR spektrumok elemzése a kurzus 6 mintavegyületén",
        ref: "MolVil_23 · 43–48. dia"
      },
      {
        t: "table",
        caption: "A MolVil_23 43–48. diáin szereplő hat kidolgozott ¹H-NMR spektrum összefoglalása",
        head: ["Vegyület (dia)", "Jellegzetes jelek (δ ppm, integrál, multiplicitás)", "Szerkezeti tanulság"],
        rows: [
          ["1-Brómbután (43. dia)", "`Br–CH₂` 3,45 (2H, t); `CH₂` 1,88 (2H, qi); `CH₂` 1,48 (2H, sx); `CH₃` 0,95 (3H, t)", "4 nem ekvivalens csoport, Pascal-sorozat (`t, qi, sx, t`)"],
          ["Metil-propionát vs. Etil-acetát (44. dia)", "Metil-propionát: `OCH₃` 3,67 (3H, s), `COCH₂` 2,35 (2H, q), `CH₃` 1,15 (3H, t); Etil-acetát: `OCH₂` 4,12 (2H, q), `CH₃CO` 2,04 (3H, s), `CH₃` 1,26 (3H, t)", "Azonos multiplicitások (s, q, t) és integrálok (3:2:3) — a `δ` (az `-O-` melletti csoport ~3,7–4,1 ppm!) dönt!"],
          ["1-Fenil-4-metilpentán-2-on (45. dia)", "`Ph` ~7,3 (5H, m); `Ph–CH₂–CO` 3,68 (2H, s); `CO–CH₂–CH` 2,32 (2H, d); `CH` 2,12 (1H, m); `2×CH₃` 0,88 (6H, d)", "Izobutil-csoport jellegzetes 6H dubletje (`0,88 ppm`) + szigetelt benzil `CH₂` szingulettje"],
          ["Butiraldehid (46. dia)", "`–CHO` 9,77 (1H, t, kis J); `CO–CH₂` 2,42 (2H, td); `CH₂` 1,67 (2H, sx); `CH₃` 0,96 (3H, t)", "Aldehid-H ~9,8 ppm-nél, a szomszédos `CH₂`-vel kis `³J ≈ 1–2 Hz` csatolás → `td`"],
          ["Vinil-acetát (47. dia)", "`=CH–O` (X) 7,28 (1H, dd); `=CH₂` (M) 4,88 (1H, dd); `=CH₂` (A) 4,56 (1H, dd); `CH₃CO` 2,13 (3H, s)", "Klasszikus **AMX** vinilrendszer: 3 nem ekvivalens olefin H, mindegyik `dd` (`J_transz > J_cisz > J_gem`)"],
          ["Etil-vinil-éter (48. dia)", "`=CH–O` (X) 6,46 (1H, dd); `=CH₂` (M) 4,18 (1H, dd); `=CH₂` (A) 3,98 (1H, dd); `OCH₂` 3,75 (2H, q); `CH₃` 1,28 (3H, t)", "AMX + etilcsoport (`q + t`); az éter-oxigén +M hatása erősebben árnyékolja a vinil-H-kat, mint az észter"]
        ]
      },
      {
        t: "h",
        text: "¹³C-NMR spektroszkópia: előnyök, ¹H-lecsatolás, DEPT és kémiai eltolódás",
        ref: "MolVil_23 · 49–69. dia"
      },
      {
        t: "p",
        text: "A **¹³C-NMR** (49–52. dia) `I = 1/2` spinkvantumszámú szénizotópot mér, amelynek **természetes előfordulása mindössze `1,1%`**, giromágneses hányadosa pedig a protonénak kb. negyede (`γ_C ≈ γ_H / 4`, így 9,4 T-n `100 MHz`-en rezonál). **Három fő előnye** a ¹H-NMR-rel szemben: (1) közvetlenül a **szénvázról** ad információt; (2) a **hidrogént nem tartalmazó csoportok** (`C=O`, `C≡N`, kvaterner szén) is tiszta jelet adnak; (3) a nagyon tág, **`0–220 ppm` kémiai eltolódás-tartomány** (~20× szélesebb az ¹H 0–12 ppm skálájánál) miatt rendkívül ritka a jelátfedés, és a `1,1%`-os gyakoriság miatt a `¹³C–¹³C` csatolás valószínűsége elhanyagolható (`0,011² ≈ 0,01%`). **Korlátai**: ~5700× kisebb abszolút érzékenység (hosszabb mérés, több szken), és a rutin spektrum **nem integrálható kvantitatívan** (a H-mentes kvaterner/karbonil szenek lassabb `T₁` relaxációja és a NOE hiánya miatt csúcsaik sokkal alacsonyabbak!)."
      },
      {
        t: "p",
        text: "**¹H-lecsatolás nélküli** ¹³C-spektrumban (53–55. dia) a közvetlen **`¹J_CH = 120–250 Hz`** (sp: `250 Hz` > sp²: `156 Hz` > sp³: `125 Hz`; `CH₄` 125 < `CH₃Cl` 151 < `CH₂Cl₂` 178 < `CHCl₃` 209 Hz, 66. dia) és többkötéses `²J_CH, ³J_CH` csatolások bonyolult, átfedő multiplet-erdővé hasítják a jeleket (pl. etil-acetátban `O–CH₂` `t-qa` `¹J_CH = 147,43 Hz`, `²J_CH = 4,42 Hz`; `CH₃CO` `qa` `¹J_CH = 129,74 Hz`), ami tovább rontja a jel/zaj viszonyt. Ezért rutinszerűen **szélessávú ¹H-lecsatolást** alkalmazunk (56–57. dia): a mérés közben egy második RF-csatornával folyamatosan besugározzuk (telítésbe visszük) a teljes ¹H-tartományt. Ennek kettős haszna van: (1) **eltűnik minden `¹³C–¹H` csatolás**, így minden nem ekvivalens szénatom **egyetlen éles szinguletté** olvad össze; (2) a **nukleáris Overhauser-effektus (NOE)** miatt a H-t hordozó szenek jelintenzitása akár 2–3-szorosára nő! A lecsatolás során elvesztett `CH₃/CH₂/CH/C_q` információt a **DEPT (Distortionless Enhancement by Polarisation Transfer)** kísérlettel nyerjük vissza (57. dia): a DEPT-135 spektrumban a `CH₃` és `CH` jelek **felfelé**, a `CH₂` jelek **lefelé** mutatnak, a kvaterner (H-mentes) szenek pedig **eltűnnek**."
      },
      {
        t: "table",
        caption: "A ¹³C kémiai eltolódást meghatározó négy fő tényező (MolVil_23 · 59–65. dia)",
        head: ["Tényező", "Számszerű tartományok / Adatok a diákból", "Lényeg"],
        rows: [
          ["Hibridizáció (60. dia)", "`sp³` (0–100 ppm) < `sp` (70–110 ppm) < `sp²` (150–250 ppm; alkén/aromás 100–160, karbonil 165–220)", "A ¹³C skála alapbeosztása hibridizáció szerint"],
          ["Induktív effektus (61. dia)", "`H₃C–(CH₂)n–CH₂–X`: `X = H` (Δδ=0), `CH₃` (+9), `SH` (+11), `NH₂` (+29), `Cl` (+31), `OH` (+48), `F` (+68)", "Növekvő elektronegativitás (2,1 → 4,0) erősen növeli a szén δ-ját"],
          ["Nehézatom-effektus (62. dia)", "`CH₄₋ₙXₙ`: `CF₄` (+118,5), `CCl₄` (+96,5), de `CBr₄` (**−28,7**), `CI₄` (**−292,5 ppm**!)", "A sok elektronú nehéz halogének (Br, főleg I) diamágnesesen **erősen árnyékolják** a szomszédos ¹³C-at!"],
          ["Mezomer effektus (63–64. dia)", "Para-C eltolódás `Ph–X`-ben: `N(CH₃)₂` (−11,8), `OCH₃` (−8,1), `CH₃` (−2,8), `H` (0), `COCH₃` (+4,2), `NO₂` (+6,0); karbonil: aceton 207 vs. konjugált enon 196 ppm", "+M donor csökkenti, −M elektronvonzó növeli a para-szén δ-ját; konjugáció kissé árnyékolja a C=O szenet"]
        ]
      },
      {
        t: "h",
        text: "MRI (Magnetic Resonance Imaging) az orvosi diagnosztikában",
        ref: "MolVil_23 · 70–73. dia"
      },
      {
        t: "p",
        text: "Az **MRI (Magnetic Resonance Imaging)** a ¹H-NMR orvosi képalkotó alkalmazása (70–71. dia). Az emberi test kb. **70%-át víz (`H₂O`)** és nagy mennyiségű zsír alkotja, amelyek rengeteg `I = 1/2` spinkvantumszámú hidrogénatomot tartalmaznak. A pácienst erős állandó mágneses térbe (`1,5–3 T`) helyezik, majd a tér három irányában kapcsolt gyenge **mágneses térgradiensekkel** rétegenként és térfogatelemenként (`voxel`) eltérő rezonanciafrekvenciát rendelnek a szövetekhez. Rádiófrekvenciás impulzusokkal megdöntik a protonok spinjét, majd a relaxáció során visszasugárzott jelekből — a szövetek eltérő víztartalma, protonsűrűsége és **`T₁`/`T₂` relaxációs ideje** alapján — számítógép 3D anatómiai képet rekonstruál. Két fő formája a **strukturális MRI (sMRI)** és a szervek/agy működését vizsgáló **funkcionális MRI (fMRI)**."
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért biztonságosabb és jobb lágyrészekre az MRI a CT-nél?** A komputertomográfia (CT) ionizáló röntgensugárzást használ, amely sugárterheléssel jár és elsősorban a csontokat/sűrű szöveteket választja el jól. Az MRI ezzel szemben csak kis energiájú rádióhullámokat és mágneses teret alkalmaz — **teljesen mentes az ionizáló sugárzástól**, nem invazív, és a lágy szövetek (agy, porc, izmok, daganatok) eltérő víztartalma és `T₁/T₂` relaxációja miatt páratlan lágyrész-kontrasztot ad."
      },
      {
        t: "example",
        title: "Etil-acetát, 1-butanol és 1-brómbután ¹³C-NMR spektrumainak összevetése (MolVil_23 · 58., 68–69. dia)",
        steps: [
          "1. **Etil-acetát (`CH₃–C(=O)–O–CH₂–CH₃`, 58. dia)**: 4 éles szingulett — `171,78 ppm` (`C=O`, alacsony, mert nincs rajta H!), `61,03 ppm` (`O–CH₂`), `21,68 ppm` (`CH₃–CO`), `14,84 ppm` (`CH₃`). Közöttük `78,02 / 77,70 / 77,39 ppm`-nél látszik a `CDCl₃` oldószer jellegzetes **1:1:1 tripletje** (a `²H` deutérium spinje `I = 1`, így `2nI+1 = 3` vonalra hasítja a CDCl₃ szénjelét!).",
          "2. **1-Butanol (`CH₃–CH₂–CH₂–CH₂–OH`, 68. dia)**: `C1(OH) = 61,97 ppm`, `C2 = 34,59 ppm`, `C3 = 18,81 ppm`, `C4 = 13,65 ppm` (+ `CDCl₃` triplet `77,1 ppm`-nél). Az `–OH` erős −I hatása C1-et ~62 ppm-re tolja.",
          "3. **1-Brómbután (`CH₃–CH₂–CH₂–CH₂–Br`, 69. dia)**: `C1` és `C2` egymáshoz nagyon közel, `34,75` és `33,52 ppm`-nél (!), `C3 = 21,28 ppm`, `C4 = 13,11 ppm`. A `C1` azért sokkal kisebb `δ`-jú a butanolnál (`~34` vs. `62 ppm`), mert a bróm gyengébb −I hatását a **nehézatom-effektus** tovább árnyékolja!"
        ],
        answer: "Az –OH (+48 ppm) messze eltolja a C1 jelet (62 ppm), míg a –Br a nehézatom-effektus miatt csak ~34 ppm-ig tolja; a CDCl₃ oldószer mindig ~77 ppm-nél ad 1:1:1 tripletet."
      },
      {
        t: "example",
        title: "Metil-propionát és etil-acetát megkülönböztetése ¹H-NMR alapján (MolVil_23 · 44. dia)",
        steps: [
          "1. Mindkét izomer összegképlete `C₄H₈O₂`, és mindkettő pontosan **három jelet** ad azonos multiplicitásokkal és integrálokkal: **1 szingulett (3H), 1 kvartett (2H), 1 triplet (3H)**.",
          "2. **Etil-acetát (`CH₃–C(=O)–O–CH₂–CH₃`)**: az észter-oxigén (`–O–`) közvetlenül a `CH₂` mellett áll, ezért a **2H kvartett** ugrik fel **`4,12 ppm`**-re, míg a karbonil melletti `CH₃` szingulett **`2,04 ppm`**-nél, a terminális `CH₃` triplet **`1,26 ppm`**-nél van.",
          "3. **Metil-propionát (`CH₃–CH₂–C(=O)–O–CH₃`)**: itt az észter-oxigén a `CH₃` mellett áll, ezért a **3H szingulett** kerül **`3,67 ppm`**-re, a karbonil melletti `CH₂` kvartett csak **`2,35 ppm`**-nél, a terminális `CH₃` triplet pedig **`1,15 ppm`**-nél jelenik meg."
        ],
        answer: "4,1 ppm (2H, q) → etil-acetát; 3,7 ppm (3H, s) → metil-propionát."
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Tipikus ZH-csapdák csatolás és ¹³C-NMR témában:** (1) A **`J` csatolási állandó (Hz) NEM függ `B₀`-tól**! Ha 60 MHz-ről 600 MHz-re váltunk, `Δν` (Hz) nő 10-szeresére, `J` marad változatlan — ettől javul `Δν/J` és tisztul ki az `AB → AX`. (2) A rutin ¹H-lecsatolt **¹³C-NMR csúcsai NEM integrálhatók** szénatom-számra a NOE és a lassú `T₁` relaxáció miatt (a C=O mindig gyanúsan alacsony!). (3) A `CDCl₃` 77 ppm-es **1:1:1 tripletjét** ne számold bele a minta szénatomjaiba!"
      }
    ]
  }
};
