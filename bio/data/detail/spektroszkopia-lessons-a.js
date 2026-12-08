export const LESSON_DETAIL_A = {
  "spek-uv-ir": {
    blocks: [
      {
        t: "h",
        text: "Az elektromágneses spektrum és a molekuláris energiaformák",
        ref: "MolVil_22 · 3–4. dia"
      },
      {
        t: "p",
        text: "A spektroszkópiai módszerek közös alapelve, hogy a molekula csak meghatározott kvantált energiájú fotonokat képes elnyelni: **E = h·ν = h·c/λ** (ahol `c = 3·10⁸ m/s`, `h = 6,63·10⁻³⁴ J·s`, `N_A = 6,02·10²³ 1/mol`, a moláris átmeneti energia pedig `E_mol = E·N_A`). Egy molekula teljes belső energiája három, nagyságrendekben elkülönülő komponensből áll: **elektronenergia >> rezgési (vibrációs) energia >> forgási (rotációs) energia**. Emiatt az elektromágneses színkép más-más tartományai más-más molekuláris mozgásformát gerjesztenek."
      },
      {
        t: "table",
        caption: "A három fő szerves spektroszkópiai módszer energiatartományai (MolVil_22 · 3. és 21. dia)",
        head: ["Tartomány / Módszer", "Hullámhossz / Hullámszám", "Frekvencia ν (Hz)", "Moláris energia E_mol", "Spektrum jellemzője"],
        rows: [
          ["UV (távoli / közeli)", "100–200 nm / 200–380 nm (200 nm)", "1,50·10¹⁵", "596 kJ/mol", "4×-es tartomány, 4–5 széles sávrendszer"],
          ["Látható (ibolya → vörös)", "380–780 nm (400 → 800 nm)", "7,50·10¹⁴ → 3,75·10¹⁴", "298 → 149 kJ/mol", "Vegyértékelektron-átmenetek (színesség)"],
          ["IR (középső infravörös)", "4000 → 400 cm⁻¹ (2,5 → 25 μm)", "1,2·10¹⁴ → 1,2·10¹³", "47,7 → 4,77 kJ/mol", "10×-es tartomány, 20–30 rezgési sáv"],
          ["¹H-NMR (11,7 T)", "λ ≈ 0,6 m (rádióhullám)", "500·10⁶ (500 MHz)", "0,20 J/mol", "≈10 ppm (0,001%) sáv, 20–30 finomszerkezetű jel, <1 Hz felbontás"]
        ]
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért állnak széles sávrendszerekből az UV-Vis spektrumok?** Amikor egy 200–600 kJ/mol energiájú UV/látható foton elektronátmenetet gerjeszt, energiája egyúttal a sokkal kisebb energiakülönbségű rezgési (5–50 kJ/mol) és forgási állapotok tömegét is egyszerre gerjeszti. Oldatfázisban az oldószermolekulákkal való ütközések ezeket a vonalakat összemossák, így sima haranggörbéket kapunk; finomszerkezetet csak gőzfázisban vagy apoláris oldószerben (pl. benzol izooktánban) látunk."
      },
      {
        t: "h",
        text: "UV-Vis elektronátmenetek: HOMO–LUMO és a konjugáció hatása",
        ref: "MolVil_22 · 5–9. dia"
      },
      {
        t: "p",
        text: "Az ultraibolya és látható fény elnyelésekor a molekula vegyértékelektronjai egy betöltött molekulapályáról — legkönnyebben a legmagasabb energiájú betöltött pályáról (**HOMO**) — egy üres lazítópályára, legkönnyebben a legalacsonyabb energiájú üres pályára (**LUMO**) ugranak. A formaldehid (`H₂C=O`) energiaszint-diagramja (5. dia) pontosan mutatja a pályák energia-sorrendjét alulról felfelé: `σ(C–H) < σ(C–O) < π(C–O) < n(p_y) ≈ n(s) < π*(C–O) < σ*(C–O) < σ*(C–H)`. Ebből négyféle elektronátmenet adódik:"
      },
      {
        t: "ul",
        items: [
          "**σ → σ***: legnagyobb energiájú átmenet (telített szénhidrogének, pl. alkánok); a távoli (vákuum) UV-ba (<150 nm) esik, ezért a hexán vagy ciklohexán kiváló UV-átlátszó oldószer 200 nm fölött.",
          "**n → σ***: heteroatomok (O, N, S, halogének) nemkötő elektronpárjának gerjesztése (pl. alkoholok, éterek, aminok), jellemzően 150–250 nm között.",
          "**π → π***: telítetlen kötések (`C=C`, `C=O`, `C=N`, aromás gyűrűk) kötő π-elektronjainak átmenete; nagy valószínűségű, ezért **nagyon intenzív** (`lg ε ≈ 4–5`, azaz `ε ≈ 10⁴–10⁵`).",
          "**n → π***: heteroatomot tartalmazó többszörös kötések (`C=O`, `C=N`, `N=O`) legkisebb energiájú, tehát **leghosszabb hullámhosszú** átmenete, de szimmetria-tiltottság miatt **gyenge intenzitású** (`lg ε ≈ 1–3`, jellemzően `ε ≈ 10–1000`)."
        ]
      },
      {
        t: "p",
        text: "Az előadás három konkrét spektrumpéldán igazolja ezt: az **N-benzilidén-butilamin** (`Ph–CH=N–(CH₂)₃–CH₃`, 7. dia) spektrumában a rövidebb hullámhosszú `π→π*` sáv `244 nm`-nél erős (`lg ε ≈ 4,1`), míg a hosszabb hullámhosszú `n→π*` sáv `276 nm`-nél gyengébb (`lg ε ≈ 3,1`). A **konjugáció kiterjedésével** a π-pályák egyre több, egymáshoz közel eső energiaszintre hasadnak: a HOMO felemelkedik, a LUMO lesüllyed, így a `ΔE(HOMO–LUMO)` rés csökken, és az elnyelési maximum (`λ_max`) nagyobb hullámhossz felé tolódik (**batokróm eltolódás**). Az **aceton** (`CH₃–CO–CH₃`) és a konjugált **metil-vinil-keton** (`CH₃–CO–CH=CH₂`, 9. dia) összehasonlításában a `π→π*` sáv `187 nm`-ről `219 nm`-re, az `n→π*` sáv pedig `270 nm`-ről `324 nm`-re tolódik. A **D-tesztoszteron** (csak egy konjugált enon egység, metanolban `λ_max = 241 nm`, `lg ε = 4,217` és `309 nm`, `lg ε = 1,918`, 8. dia) még színtelen, míg a 11 konjugált kettős kötést tartalmazó **β-karotin** (hexánban `273 nm`, `343 nm`, majd `451 nm` [`lg ε = 5,131`] és `481 nm` [`lg ε = 5,072`]) már mélyen a látható kék tartományban nyel el, ezért élénk narancssárga!"
      },
      {
        t: "h",
        text: "Sáveltolódások, kromofór és auxokróm csoportok",
        ref: "MolVil_22 · 10–13. dia"
      },
      {
        t: "p",
        text: "Az UV-Vis spektrum változásait négy szakkifejezéssel írjuk le (10. dia): a **batokróm hatás (vöröseltolódás)** a sávrendszer eltolódása nagyobb hullámhossz (`λ`) felé; a **hipszokróm hatás (kékeltolódás)** eltolódás rövidebb hullámhossz felé; a **hiperkróm hatás** az elnyelés intenzitásának (`ε`) növekedése; a **hipokróm hatás** pedig az intenzitás csökkenése."
      },
      {
        t: "ul",
        items: [
          "**Kromofór csoport**: olyan funkciós csoport, amelynek kötő (`π`) vagy nemkötő (`n`) elektronjai az átlagosnál kisebb energiával, intenzíven gerjeszthetők, így elsősorban felelős a molekula UV-Vis fényabszorpciójáért. A dián szereplő lista: **aromás gyűrű, `–C=C–`, `–C=O`, `–C=N–`, `–NO₂`, `–SO₂–`, `–N=N–`**.",
          "**Auxokróm csoport**: olyan szubsztituens, amely önmagában nem okoz elnyelést a közeli UV/látható tartományban, de közvetlenül a kromofórhoz kapcsolódva — **induktív, mezomer és szterikus hatásokon** keresztül — megváltoztatja a kromofór elnyelési helyét (jellemzően **batokróm**) és intenzitását (jellemzően **hiperkróm**). A dián szereplő lista: **`–OH`, `–OR`, `–NH₂`, halogének**."
        ]
      },
      {
        t: "p",
        text: "Az auxokróm hatás látványosan látszik a **benzol (a), fenol (b) és anilin (c)** izooktánban felvett UV-spektrumán (13. dia): a benzol 255 nm körüli, finomszerkezettel tagolt, gyenge sávja (`lg ε ≈ 2,3`) a hidroxilcsoport hatására a fenolban ~270–275 nm-re tolódik és megerősödik (`lg ε ≈ 3,0`), az erősebb +M elektronküldő `–NH₂` csoportot hordozó anilinben pedig még tovább, ~285–290 nm-re és még nagyobb intenzitásra (`lg ε ≈ 3,2`) tolódik, miközben a finomszerkezet is elmosódik."
      },
      {
        t: "h",
        text: "Oldószer- és pH-hatás, Lambert–Beer-törvény és HPLC-detektálás",
        ref: "MolVil_22 · 11., 14–19. dia"
      },
      {
        t: "p",
        text: "Az oldószer polaritása ellentétesen hat a `π→π*` és az `n→π*` átmenetekre (14–15. dia), mert a poláris oldószer mindig a **polárisabb állapotot stabilizálja** erősebben (csökkenti annak energiáját):"
      },
      {
        t: "table",
        caption: "Oldószer- és pH-hatások összefoglalása az UV-Vis spektrumban (MolVil_22 · 11., 14–16. dia)",
        head: ["Rendszer / Átmenet", "Körülmény változása", "Energiakülönbség (ΔE)", "Spektrumváltozás", "Előadáspélda"],
        rows: [
          ["π → π* (polározottság nő gerjesztéskor)", "Apoláris → poláris oldószer", "Gerjesztett állapot stabilizálódik → ΔE csökken", "Batokróm eltolódás", "2-butenol (hexán ~205 nm → EtOH ~215 nm)"],
          ["n → π* (polározottság csökken gerjesztéskor)", "Apoláris → poláris oldószer", "Alapállapot (n-pár H-híddal) stabilizálódik → ΔE nő", "Hipszokróm eltolódás", "Karbonilvegyületek (C=O) vízben vs hexánban"],
          ["Fenol ⇌ Fenolát + H⁺", "Lúgosítás (pH növelés)", "–O⁻ erősebb +M donor, konjugáció kiterjed az O-re → ΔE csökken", "Batokróm + hiperkróm", "Fenol (270 nm) → fenolát (287 nm)"],
          ["Anilin + H⁺ ⇌ Anilíniumion", "Savanyítás (pH csökkentés)", "–NH₃⁺ elveszíti nemkötő elektronpárját, megszűnik a N konjugációja → ΔE nő", "Hipszokróm + hipokróm", "Anilin (280 nm) → anilíniumion (254 nm, benzolszerű)"]
        ]
      },
      {
        t: "p",
        text: "Mennyiségi elemzésre a **Lambert–Beer-törvény** (17. dia) szolgál: `I = I₀·e^(−k·l·c)`, illetve tízes alapú logaritmussal **`A = lg(I₀/I) = ε·l·c`**, ahol `A` az abszorbancia, `l` a rétegvastagság (`cm`, tipikusan `1 cm`-es kvarc küvetta, mivel az üveg elnyeli az UV-t!), `c` a koncentráció (`mol/dm³` vagy `g/dm³`), `ε` pedig az anyagra jellemző, hullámhosszfüggő, de koncentrációtól független moláris vagy fajlagos abszorbciós (extinkciós) együttható. A csúcsokat `λ_max` és `lg ε_max` értékekkel jellemezzük. A méréshez mindössze **~10 μg minta** elegendő oldatfázisban (18. dia). Az UV-Vis legfontosabb gyakorlati alkalmazásai (19. dia): **HPLC-detektorként** átáramlásos cellával (egyetlen hullámhosszon vagy diódasoros detektorral [DAD] teljes spektrumokat felvéve a kromatográfiásan elválasztott komponensek azonosítására és mennyiségi mérésére), **reakciókinetikai vizsgálatok** (koncentrációváltozás időbeli követése) és **kromofór csoportok azonosítása**."
      },
      {
        t: "h",
        text: "Infravörös (IR) spektroszkópia: Hooke-törvény, transzmittancia és rezgéstípusok",
        ref: "MolVil_22 · 20–26. dia"
      },
      {
        t: "p",
        text: "Az infravörös spektroszkópia a látható fény és a mikrohullámok közötti **`4000–400 cm⁻¹`** hullámszámtartományban (2,5–25 μm) a molekulák **rezgési (vibrációs) és forgási (rotációs)** állapotait gerjeszti (22. dia). Ahhoz, hogy egy rezgés IR-aktív legyen, a rezgés során **változnia kell a molekula elektromos dipólusmomentumának** (ezért a szimmetrikus homonukleáris molekulák, pl. `N₂`, `O₂`, `H₂`, nem adnak IR-jelet). Az energiát a **hullámszám** (`ν̃ = 1/λ`, mértékegysége `cm⁻¹`) közvetlenül, egyenes arányban adja meg: **`E = h·ν = h·c·ν̃`**. A spektrumban hagyományosan a **transzmittanciát** (`T = I/I₀ · 100%`) ábrázoljuk a csökkenő hullámszám (`4000 → 400 cm⁻¹`) függvényében, ezért az elnyelési sávok felülről lefelé mutatnak, alakjuk pedig lehet erős (*strong*), közepes (*medium*), gyenge (*weak*), éles (*sharp*) vagy széles (*wide*, 26. dia)."
      },
      {
        t: "callout",
        kind: "formula",
        text: "**Hooke-törvény kétatomos oszcillátorra (MolVil_22 · 23. dia):** `ν̃ = (1 / 2πc) · √(f / μ)`, ahol `μ = (m₁·m₂)/(m₁ + m₂)` a redukált tömeg, `f` pedig a kötés erőállandója. Két közvetlen fizikai következménye van: (1) **erősebb kötés (`f` nagyobb) → nagyobb hullámszám** (`C≡C ~2200 > C=C ~1650 > C–C ~1100 cm⁻¹`); (2) **könnyebb atom (`μ` kisebb) → nagyobb hullámszám** (`O–H`, `N–H`, `C–H` mind `~3000–3600 cm⁻¹` körül rezegnek a kis H-tömeg miatt!)."
      },
      {
        t: "p",
        text: "Az alaprezgések (normálrezgések) elvileg az egész molekulát érintik, a gyakorlatban mégis megkülönböztetünk **vegyértékrezgéseket** (kötéshossz-változás: `ν_s` szimmetrikus és `ν_as` aszimmetrikus) és **deformációs rezgéseket** (kötésszög-változás: `β` síkban, `γ` síkra merőlegesen, `δ` kitüntetett irány nélkül, 24. dia). Mintaelőkészítés négy módon történik (25. dia): **KBr-pasztilla** (szilárd minta IR-átlátszó KBr-mal összepréselve, ref.: üres KBr), **folyadékfilm** (illékony oldószerből KBr-ra cseppentve és elpárologtatva), **folyadékfázis** (KBr-t nem oldó, kevés sávot adó oldószerben: `CHCl₃`, `CCl₄`, paraffin; ref.: oldószeres küvetta) és **gáz/gőzfázis** (gázküvettában, ahol a forgási finomszerkezet is láthatóvá válik)."
      },
      {
        t: "h",
        text: "Csoportrezgések vs. ujjlenyomat-tartomány és jellemző IR-sávok",
        ref: "MolVil_22 · 23., 27–31. dia"
      },
      {
        t: "p",
        text: "Az IR-spektrumot két fő diagnosztikai régióra osztjuk: a **`4000–1300 cm⁻¹` csoportrezgési tartományra**, ahol jól lokalizált két- vagy háromatomos funkciós csoportok vegyértékrezgései jelennek meg (funkciós csoportok jelenlétének vagy hiányának közvetlen igazolása), valamint az **`1300–800 cm⁻¹` ujjlenyomat-tartományra**, ahol a teljes molekulaváz (`C–C`, `C–O`, `C–N`) összetett csatolt és deformációs rezgései egyedi, adatbázis-alapú azonosításra alkalmas mintázatot adnak."
      },
      {
        t: "table",
        caption: "A kurzus diáján szereplő jellemző IR elnyelési sávok (MolVil_22 · 27–28. dia)",
        head: ["Csoport / Rezgés", "Hullámszám (cm⁻¹)", "Jellegzetesség / Megjegyzés"],
        rows: [
          ["ν(O–H) alkohol, fenol", "3600–3200", "Széles, erős sáv a H-híd kötések miatt"],
          ["ν(O–H) karbonsav (–COOH)", "3400–2400", "Rendkívül széles, elnyúlt sáv (erős dimer H-híd)"],
          ["ν(N–H₂) primer amin / ν(N–H)", "~3500 és ~3400 / 3350–3300", "Primer amin kettős (ν_as, ν_s), szekunder egyetlen sáv"],
          ["ν(C–H): sp / sp² / sp³", "3300 / 3100–3000 / 3000–2850", "A 3000 cm⁻¹ választóvonal elkülöníti az sp² és sp³ C–H-t"],
          ["ν(C≡N), ν(C≡C) / kumulének (N=C=N, N₃)", "~2200 / ~2100", "Üres „csendes” tartományban (2400–2100 cm⁻¹) jól felismerhető"],
          ["ν(C=O) karbonilvegyületek", "1850–1400 (tip. 1650–1800)", "Nagyon erős, éles sáv (nagy dipólusmomentum-változás!)"],
          ["ν(C=C) olefin / aromás gyűrű", "1670–1640 / 1600, 1580, 1500, 1450", "Aromásnál 3–4 jellegzetes vázrezgési sáv"],
          ["ν(NO₂) / ν(SO₂X)", "1560 és 1350 / 1400–1350 és 1200–1150", "Aszimmetrikus és szimmetrikus vegyértékrezgés párja"],
          ["γ(C–H) aromás szubsztitúciós minta", "mono: 690 és 750; orto: 730–750; meta: 700 és 780; para: 800", "Síkra merőleges C–H hajlítás elárulja a benzol szubsztitúcióját"]
        ]
      },
      {
        t: "example",
        title: "Allil-amin (H₂C=CH–CH₂–NH₂) vs. 1-butanol (CH₃CH₂CH₂CH₂OH) IR-spektrumának elemzése (MolVil_22 · 29–30. dia)",
        steps: [
          "1. **3600–3100 cm⁻¹ tartomány**: az 1-butanol spektrumában egyetlen, nagyon széles, lekerekített sáv látszik ~3350 cm⁻¹ körül (`ν_assoc O–H`). Az allil-aminban ehelyett két, egymáshoz közeli közepes sáv jelenik meg ~3380 és ~3300 cm⁻¹-nél (`ν_assoc N–H as` és `ν_assoc N–H s`), ami primer aminra (`–NH₂`) jellemző.",
          "2. **3100–2850 cm⁻¹ tartomány**: az 1-butanolban csak `3000 cm⁻¹` alatti alifás (`sp³`) C–H vegyértékrezgések látszanak (~2960–2870 cm⁻¹). Az allil-aminban `3000 cm⁻¹` fölött is megjelenik a `ν_olefine C–H` (~3080 cm⁻¹) a vinilcsoport miatt.",
          "3. **1700–1400 cm⁻¹ tartomány**: az allil-aminban jól látszik az olefin `ν(C=C)` (~1645 cm⁻¹) és a primer amin `β(NH₂)` hajlítása (~1600 cm⁻¹), míg az 1-butanolban 1600–1800 cm⁻¹ között teljesen üres a spektrum (nincs C=C és nincs C=O), csak `δ_as(CH₃)/β_s(CH₂)` (~1465 cm⁻¹) és `δ_s(CH₃)` (~1380 cm⁻¹) látható.",
          "4. **Ujjlenyomat-tartomány (<1300 cm⁻¹)**: az 1-butanol erős `ν(C–O)` sávot ad ~1050 cm⁻¹-nél; az allil-amin pedig `ν(C–N)` (~1080 cm⁻¹) és intenzív `γ(CH=CH₂)` vinil síkra merőleges hajlítási sávokat (~990 és ~915 cm⁻¹) mutat."
        ],
        answer: "A 3600–3200 cm⁻¹ sáv alakja (széles egyes O–H vs. kettős NH₂), a 3080 cm⁻¹ feletti sp² C–H és a 1645 cm⁻¹ C=C egyértelműen elkülöníti a két vegyületet."
      },
      {
        t: "example",
        title: "Fenol és anilin UV-spektrumának pH-függése (MolVil_22 · 11. dia)",
        steps: [
          "1. **Fenol lúgosítása (`Ph–OH + OH⁻ → Ph–O⁻ + H₂O`)**: a semleges fenolban az oxigén két nemkötő párja részben konjugálódik a gyűrűvel (`λ_max ≈ 270 nm`). Deprotonáláskor a negatív töltésű fenolát-oxigén (`–O⁻`) sokkal készségesebben küldi elektronjait az aromás π-rendszerbe (erősebb +M auxokróm), ami tovább csökkenti a HOMO–LUMO rést → **batokróm** (287 nm) és **hiperkróm** eltolódás.",
          "2. **Anilin savanyítása (`Ph–NH₂ + H⁺ → Ph–NH₃⁺`)**: az anilinben a nitrogén nemkötő elektronpárja erős auxokróm (`λ_max ≈ 280 nm`, `ε ≈ 1430`). Protonáláskor a nemkötő pár megkötődik a protonnal (`–NH₃⁺`), megszűnik a konjugáció a benzolgyűrűvel, és az anilíniumion spektruma visszaesik a szubsztituálatlan benzoléra (`λ_max ≈ 254 nm`, `ε ≈ 160`) → **hipszokróm** és **hipokróm** eltolódás."
        ],
        answer: "Fenol + lúg = batokróm + hiperkróm; Anilin + sav = hipszokróm + hipokróm."
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Tipikus ZH-csapdák UV-Vis és IR témában:** (1) Ne keverd össze a `π→π*` és `n→π*` oldószerhatását: poláris oldószer a `π→π*`-t **batokróm**, az `n→π*`-t viszont **hipszokróm** irányba tolja! (2) Az IR-spektrumban a vízszintes tengely **balról jobbra csökkenő hullámszám (`4000 → 400 cm⁻¹`)**, a függőleges tengely pedig **transzmittancia (`%`)**, tehát az elnyelési csúcsok **lefelé** lógnak, és a kisebb `T%` jelent erősebb elnyelést. (3) Ne felejtsd ki a dipólusmomentum-változás feltételét: `N₂`, `O₂` vagy tökéletesen szimmetrikus `R₂C=CR₂` kettős kötés C=C nyújtása IR-inaktív!"
      }
    ]
  },

  "spek-ms": {
    blocks: [
      {
        t: "h",
        text: "A tömegspektrometria alapelve, fő fogalmai és a készülék felépítése",
        ref: "MolVil_22 · 32–38. dia"
      },
      {
        t: "p",
        text: "A **tömegspektrometria (MS)** a többi spektroszkópiai módszertől eltérően **nem elektromágneses sugárzás elnyelésén alapul**, hanem egy nagyvákuumban működő, ultranagy érzékenységű molekulamérleg. A mintát elpárologtatjuk, molekuláiból töltött részecskéket (ionokat) hozunk létre, majd ezeket elektromos és/vagy mágneses tér segítségével **fajlagos tömegük (`m/z` = tömeg / töltésszám)** szerint szétválasztjuk és detektáljuk. Az ionáram-intenzitást a fajlagos tömeg (`m/z`) függvényében ábrázoló vonaldiagram a **tömegspektrum**. Mivel minden szerves vegyület — még a szerkezeti izomerek is — eltérő arányban fragmentálódik, nincs két olyan szerves vegyület, amelynek karakterisztikus tömegspektruma teljesen azonos lenne."
      },
      {
        t: "p",
        text: "A szakterület jelentőségét három **Nobel-díj** fémjelzi (35. dia): **Francis William Aston** (1922, kémiai — első tömegspektrometriás kísérletek, izotópok felfedezése), **Wolfgang Paul és Hans G. Dehmelt** (1989, fizikai — kvadrupól és ioncsapda, Q-ITMS alapjai), valamint **John Bennet Fenn és Koichi Tanaka** (2002, kémiai — lágy ionizáció, ESI és MALDI biológiai makromolekulákhoz)."
      },
      {
        t: "table",
        caption: "A tömegspektrometria alapfogalmai (MolVil_22 · 36–37. dia)",
        head: ["Fogalom", "Definíció", "Mire használjuk a spektrumban?"],
        rows: [
          ["Molekulaion (M•⁺)", "Egységnyi pozitív töltésű gyökkation, amely a semleges molekulából 1 elektron kilépésével keletkezik (`M + e⁻ → M•⁺ + 2 e⁻`).", "A spektrum legnagyobb `m/z` értékű fő csúcsa (izotópcsúcsok nélkül); közvetlenül megadja a pontos molekulatömeget."],
          ["Töredékion (m⁺)", "A molekulaionból bomlással (hasadással és/vagy átrendeződéssel) keletkező kisebb tömegű töltött részecske.", "A fragmensek tömegéből és a semleges vesztésekből (`M − m`) következtetünk a szerkezetre."],
          ["Ionizációs energia (IE)", "Az a minimális energia (~8–12 eV), amely 1 elektron eltávolításához szükséges a molekulából.", "Ennél nagyobb energiánál jelenik meg az `M•⁺` csúcs."],
          ["Megjelenési energia (AE)", "Az a minimális energia, amely egy adott töredékion (`m⁺`) kialakulásához szükséges.", "Mindig nagyobb, mint az IE, mert a kötésfelhasítás energiáját is fedezni kell."],
          ["Báziscsúcs", "A tömegspektrum legintenzívebb csúcsa, amelynek intenzitását 100%-nak vesszük.", "Minden más csúcs relatív intenzitását ehhez viszonyítjuk (karakterisztikus tömegspektrum)."],
          ["Fajlagos tömeg (m/z)", "Az ion tömegének és elemi töltésszámának hányadosa.", "Egyszeres töltésnél (`z = 1`) numerikusan egyenlő az ion tömegével (Da)."]
        ]
      },
      {
        t: "p",
        text: "A tömegspektrométer **öt fő egységből** áll (38. dia), amelyek az ionforrástól a detektorig **nagyvákuumban** (~10⁻⁵ Pa) működnek, hogy az ionok ne ütközzenek levegőmolekulákkal: (1) **Mintabevitel** (direkt, GC vagy HPLC csatolás), (2) **Ionforrás** (ionizálás és gyorsítás: EI, CI, FAB, MALDI, ESI), (3) **Analizátor** (m/z szerinti elválasztás: mágneses, TOF, kvadrupól, ioncsapda, FTMS), (4) **Detektor** (elektronsokszorozó vagy szcintillációs/fotoelektron-sokszorozó, 54. dia), (5) **Adatfeldolgozás**."
      },
      {
        t: "h",
        text: "Kemény (EI) és lágy (CI, FAB, ESI, MALDI) ionizációs módszerek",
        ref: "MolVil_22 · 39–43. dia"
      },
      {
        t: "p",
        text: "Az ionizációs módszer megválasztása eldönti, hogy a molekula darabokra hullik-e (szerkezeti ujjlenyomat), vagy egyben marad-e (molekulatömeg-mérés makromolekulákon). A **kemény ionizáció** standard módszere az **elektronütközéses ionizáció (EI)**, amelyben nagyvákuumban (`10⁻⁵ Pa`, `25–400 °C`) **`50–75 eV` (tipikusan 70 eV)** energiájú termikus elektronokkal bombázzák a gázfázisú mintát. Mivel a szerves molekulák ionizációs energiája csupán `8–12 eV`, a felesleges ~60 eV energia erősen gerjeszti az `M•⁺` gyökkationt → **jelentős fragmentáció**, jelgazdag spektrum, de instabil molekuláknál az `M•⁺` csúcs gyakran gyenge vagy nem is detektálható."
      },
      {
        t: "table",
        caption: "A hat fő ionizációs módszer összehasonlítása (MolVil_22 · 39–43. dia)",
        head: ["Módszer", "Jelleg", "Működési mechanizmus / Fázis", "Tipikus ion / Alkalmazási kör"],
        rows: [
          ["EI (Electron-impact)", "Kemény", "Gázfázis (10⁻⁵ Pa, 25–400 °C), 50–75 eV elektronnyaláb: `M + e⁻ → M•⁺ + 2 e⁻`.", "Erős fragmentáció, kis illékony molekulák, GC-MS, könyvtári azonosítás."],
          ["CI (Chemical Ionization)", "Lágy", "Reaktáns gáz (pl. `CH₄`) EI-ionizációja → `[CH₅]⁺` protonátadása: `M + [CH₅]⁺ → [MH]⁺ + CH₄`.", "Kevés fragmens, erős `[M+H]⁺` kvázimolekula-ion, molekulatömeg-mérés."],
          ["FAB (Fast Atom Bombardment)", "Lágy", "Reaktáns gázból (Ar) gyors semleges atomnyalábbal bombázzák a folyadékmátrixban lévő mintát.", "Pozitív és negatív ionok is vizsgálhatók, kevésbé illékony anyagok."],
          ["ESI (Electrospray Ionization)", "Lágy", "Mintaoldat nagyfeszültségű kapillárisból porlasztva, szárítógázzal széteső töltött cseppek, csökkenő nyomás.", "Nem degradáló, közvetlen **LC-MS** csatolás; termikusan érzékeny makromolekulák (**~200 kDa**-ig), többszörös töltésű ionok."],
          ["MALDI (Matrix Assisted Laser Desorption)", "Lágy", "Szilárd mátrixba ágyazott mintára UV-lézer impulzus → fotodeszorpció és mátrixközvetített ionizáció.", "Termikusan érzékeny biológiai makromolekulák, **proteomika (~500 kDa**-ig), jellemzően `z = 1`."],
          ["APCI", "Lágy", "Atmoszférikus nyomású kémiai ionizáció.", "Közepesen poláris kis molekulák LC-MS elemzése."]
        ]
      },
      {
        t: "h",
        text: "Analizátorok és a kettős fókuszálású HRMS működése",
        ref: "MolVil_22 · 44–53. dia"
      },
      {
        t: "p",
        text: "Az ionforrásból érkező ionokat az **analizátor** választja szét `m/z` szerint. Az előadás öt analizátortípust tárgyal (44–47. dia):"
      },
      {
        t: "ul",
        items: [
          "**Mágneses szektoranalizátor**: az `U` feszültséggel felgyorsított (`z·e·U = ½ m·v²`) ionok a `B` mágneses térben Lorentz-erő (`F = z·e·v·B`) hatására körpályára kényszerülnek (`m·v²/r = z·e·v·B`). A sebességet kiküszöbölve kapjuk a tömegspektrometria alapegyenletét: **`m/z = (r²·B²) / (2·U)`** (49–50. dia). A mágneses térerősséget (`B`) folyamatosan pásztázva az ionok ~¼ körív megtétele után sorban jutnak a detektorba.",
          "**Repülési idő (TOF) analizátor**: az `U` kihúzófeszültséggel felgyorsított ionok egyenletes sebességgel (`v = s/t`) repülnek végig az `s` hosszúságú csövön: **`m/z = (2·e·U / s²) · t²`**. A könnyebb ionok gyorsabban érnek célba (`t ∝ √(m/z)`).",
          "**Kvadrupól analizátor (QMA/QMF)**: négy párhuzamos, oszcilláló elektromos terű elektróda között adott frekvencián csak egyetlen szűk `m/z` tartomány ionjai haladnak át stabil pályán.",
          "**Ioncsapda (ITMS)** és **Fourier-transzformációs MS (FTICR)**: az FTICR-ben szupravezető mágnes teljes körpályán keringteti az ionokat; a detektortekercs által felvett interferogram Fourier-transzformációjával extrém nagy felbontású és érzékenységű spektrumot kapunk."
        ]
      },
      {
        t: "callout",
        kind: "why",
        text: "**Miért kell kettős fókuszálás a nagy felbontáshoz (HRMS)? (48–53. dia)** Egyszeres mágneses fókuszálásnál az azonos `m/z`-jű ionok enyhén eltérő kinetikus energiával lépnek ki az ionforrásból, ezért a mágnesben kissé eltérő sugarú íven repülnek → szélesebb ionnyaláb, kisebb felbontás (`R_s ≈ 1000–2000`, mint a Q, IT, TOF műszereknél). A **kettős fókuszálású** készülékben egy **elektromos szektor (`E`)** először kinetikus energia szerint szűri és fókuszálja a nyalábot, majd a **mágneses szektor (`B`)** tömeg/töltés szerint választ szét → rendkívül éles csúcsok, **`R_s = m / Δm = 10⁴–10⁵`** felbontóképesség!"
      },
      {
        t: "h",
        text: "Nagy felbontóképesség (HRMS) és az elemi összetétel meghatározása",
        ref: "MolVil_22 · 48–54. dia"
      },
      {
        t: "p",
        text: "A nagy felbontóképesség (**HRMS**) jelentősége az **elemi összetétel (pontos összegképlet) meghatározása**: a tömegdefektus miatt a ¹²C (`12,0000`) kivételével minden izotóp pontos tömege eltér az egész számtól: **`¹H = 1,0078`**, **`¹⁴N = 14,003`**, **`¹⁶O = 15,995`** (51. dia). Ezért a nominálisan egyaránt `m/z = 30`-as ionok pontos tömege jól mérhetően különbözik: **`C₂H₆` = 30,046950**, **`CH₂O` = 30,010565**, **`NO` = 29,997989**. A `CH₂O` és `NO` szétválasztásához `R_s = 30 / (30,010565 − 29,997989) ≈ 2400` kell (52. dia), míg nagyobb tömegnél a `C₂₁H₂₃NS` (`321,155122`) és a `C₂₄H₁₉N` (`321,151750`) elválasztásához már **`R_s ≈ 95 000`** szükséges (53. dia) — erre csak a HRMS képes."
      },
      {
        t: "h",
        text: "Izotópcsúcsok és jellegzetes izotóparányok",
        ref: "MolVil_22 · 37. dia"
      },
      {
        t: "p",
        text: "A molekulaion (`M•⁺`) mellett `M+1` és `M+2` helyen megjelenő **izotópcsúcsok** a természetben előforduló nehezebb stabil izotópoktól származnak. Intenzitásarányuk azonnal elárulja bizonyos elemek jelenlétét és darabszámát:"
      },
      {
        t: "table",
        caption: "A szerves MS-ben legfontosabb izotópcsúcs-mintázatok",
        head: ["Elem", "Fő izotópok", "Természetes arány", "Spektrumban látható M : M+1 : M+2 minta"],
        rows: [
          ["Szén (C)", "¹²C / ¹³C", "98,9% / 1,1%", "`M+1` intenzitása ≈ `1,1% × C-atomok száma` (pl. 10 szénnél ~11%)"],
          ["Klór (Cl)", "³⁵Cl / ³⁷Cl", "75,8% / 24,2%", "1 db Cl esetén **`M : M+2 ≈ 3 : 1`**; 2 db Cl esetén `M : M+2 : M+4 ≈ 9 : 6 : 1`"],
          ["Bróm (Br)", "⁷⁹Br / ⁸¹Br", "50,7% / 49,3%", "1 db Br esetén **`M : M+2 ≈ 1 : 1`** ikercsúcs; 2 db Br esetén `1 : 2 : 1`"],
          ["Kén (S)", "³²S / ³⁴S", "95,0% / 4,2%", "Jól látható `~4,4%`-os **`M+2`** csúcs minden kénatom után"]
        ]
      },
      {
        t: "h",
        text: "Fragmentációs mechanizmusok és a tömegspektrum értelmezésének menete",
        ref: "MolVil_22 · 55–59. dia"
      },
      {
        t: "p",
        text: "Az EI-ionforrásban keletkező, nagy belső energiájú `ABC•⁺` molekulaion nagyvákuumban **monomolekuláris** folyamatokkal bomlik (55. dia). Egy kötés homolitikus vagy heterolitikus hasadásával keletkezhet egy kation és egy semleges gyök (`ABC•⁺ → AB⁺ + C•` vagy `AB• + C⁺`), illetve átrendeződéssel egy új gyökkation és egy semleges molekula (`ABC•⁺ → AB•⁺ + C`, vagy izomerizáció `ABC•⁺ → ACB•⁺`). **Csak a töltött részecskét detektáljuk!** A fragmentáció mindig a stabilabb kation és/vagy stabilabb semleges molekula kialakulása felé kedvezményezett."
      },
      {
        t: "p",
        text: "A tömegspektrum szisztematikus értelmezése **négy lépésből** áll (58. dia): (1) a **molekulaion (`M•⁺`)** azonosítása; (2) a **molekulaionhoz közeli csúcsok (semleges vesztések)** értelmezése: `M−1` (`H`), `M−2` (`H₂`), `M−15` (`CH₃`), `M−16` (`O, CH₄, NH₂`), `M−17` (`NH₃, OH`), `M−18` (`H₂O`), `M−19` (`F`), `M−20` (`HF`), `M−26` (`C₂H₂`), `M−27` (`HCN, C₂H₃`), `M−28` (`CO, C₂H₄, N₂`), `M−29` (`CHO, C₂H₅`), `M−31` (`OCH₃`), `M−32` (`CH₃OH, S`), `M−44` (`CO₂, C₃H₈`), `M−45` (`COOH, C₂H₅O`); (3) **kis tömegű stabilis fragmens-ionok** felismerése: `15` (`CH₃⁺`), `18` (`H₂O•⁺`), `31` (`CH₂OH⁺`), `36/38` (`HCl•⁺`), `41` (`C₃H₅⁺`, allil), `45` (`COOH⁺, C₂H₄OH⁺`), `48` (`SO⁺`), `60` (`CH₃COOH•⁺`), `64` (`SO₂•⁺`), `76` (`C₆H₄•⁺`), `77` (`C₆H₅⁺`, fenil), `78` (`C₆H₆•⁺`), `79` (`C₆H₇⁺, C₅H₅N⁺`), `149` (`(ftálsavanhidrid+H)⁺`, tipikus lágyító-szennyező!); (4) a középső tartomány értelmezése a fragmentációs szabályok alapján. Felhasználói választási szempontok (59. dia): tömegtartomány, felvételi sebesség, felbontóképesség, érzékenység (kimutatási határ) és ionátviteli hatásfok."
      },
      {
        t: "example",
        title: "A 2-metilbután-1-al (M = 86) fragmentációs útjai és EI-spektruma (MolVil_22 · 56–57. dia)",
        steps: [
          "1. **Molekulaion**: `CH₃–CH₂–CH(CH₃)–CHO` molekulatömege `M = 86`, az `M•⁺` gyökkation kis intenzitással megjelenik `m/z = 86`-nál.",
          "2. **α-hasadás (kétféle töltésmegoszlással)**: a karbonilcsoport és az α-szén közötti kötés hasad. Ha a pozitív töltés a szek-butil töredéken marad (és `•CHO` gyök lép ki), megkapjuk a stabil szekunder karbokationt: **`m/z = 57` (`[CH₃CH₂CH(CH₃)]⁺`)**, amely a spektrum **báziscsúcsa (100%)**! Ha a töltés a formilcsoporton marad, **`m/z = 29` (`HCO⁺`)** keletkezik.",
          "3. **McLafferty-átrendeződés**: a γ-szénről (`CH₃–CH₂–...`) hattagú ciklikus átmeneti állapoton keresztül egy H-atom átvándorol a karbonil-oxigénre, miközben semleges etén (`H₂C=CH₂`, 28 Da) hasad le. A maradék enol gyökkation tömege `86 − 28 =` **`m/z = 58`** (`[CH₃–CH=CH–OH]•⁺`), intenzív, páros tömegű átrendeződési csúcs!",
          "4. **További bomlás**: az `m/z = 57` kationból `CH₄` (16 Da) vesztésével vagy láncbomlással megjelenik a stabilis allilkation (**`m/z = 41`**, `C₃H₅⁺`)."
        ],
        answer: "Jellegzetes csúcsok: m/z = 86 (M•⁺), 58 (McLafferty, −C₂H₄), 57 (báziscsúcs, szek-butil⁺), 41 (allil⁺), 29 (CHO⁺)."
      },
      {
        t: "example",
        title: "HRMS felbontóképesség számítása: CH₂O vs. NO (MolVil_22 · 51–52. dia)",
        steps: [
          "1. **Nominális tömeg**: mind a formaldehid (`CH₂O`: 12 + 2·1 + 16 = 30), mind a nitrogén-monoxid (`NO`: 14 + 16 = 30) egész számra kerekítve `m/z = 30`.",
          "2. **Pontos tömegek**: a dián szereplő pontos izotóptömegekkel `CH₂O = 30,010565`, `NO = 29,997989`, különbségük `Δm = 0,012576`.",
          "3. **Szükséges felbontóképesség**: `R_s = m / Δm = 30 / 0,012576 ≈ 2385 ≈ 2400`. Egy kis felbontású kvadrupól (`R_s ≈ 1000`) egyetlen összeolvadt csúcsnak látná a kettőt, míg egy kettős fókuszálású HRMS (`R_s = 10⁴–10⁵`) tisztán szétválasztja őket."
        ],
        answer: "R_s ≈ 2400 szükséges a CH₂O és az NO elválasztásához; nagyobb molekuláknál (pl. m/z = 321) már R_s ≈ 95 000 kell."
      },
      {
        t: "callout",
        kind: "trap",
        text: "**Tipikus ZH-csapdák tömegspektrometriában:** (1) A **báziscsúcs (100%)** NEM feltétlenül a molekulaion (`M•⁺`)! EI-ben a báziscsúcs leggyakrabban egy különösen stabil töredékion (pl. `m/z = 57` a 2-metilbután-1-alban, vagy `m/z = 91` tropíliumkation). (2) A tömegspektrométer **semleges gyököket és molekulákat nem detektál** — csak a tömegveszteségből (`M − m⁺`) tudjuk, mi lépett ki. (3) Ne keverd az ionizációs energiát (IE, `M•⁺` keletkezése) a megjelenési energiával (AE, `m⁺` töredékion keletkezése): mindig `AE > IE`."
      }
    ]
  }
};
