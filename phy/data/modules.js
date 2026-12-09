export const MODULES = [
  {
    id: "egyenaram",
    code: "06",
    title: "Egyenáramú hálózatok és elektrotechnika",
    subtitle: "Ohm-törvény, vegyes kapcsolás, feszültségosztó, Kirchhoff, szuperpozíció és Thévenin",
    sourceSlides: "Fizika_elQadás_06 · 6. Egyenáram feladatok · 5. házi",
    bigQuestion: "Hogyan oszlik el az áram és a feszültség bármilyen egyenáramú hálózatban az energia- és töltésmegmaradás alapján?",
    causalLink: "Az Ohm-törvény a lokális anyagjellemzőt (R = U/I) adja meg, erre épül a soros/párhuzamos redukció, majd az általános hálózatokat a Kirchhoff-törvények, a szuperpozíció és a Thévenin-helyettesítés oldja meg.",
    labId: "dc-circuit",
    lessons: [
      {
        id: "dc-ohm-teljesitmeny",
        title: "Áramerősség, Ohm-törvény, vezetőképesség és teljesítmény",
        slideRef: "Fizika ea. 06 · 3–6. dia & 8. dia",
        intuition: "A feszültség a töltésekre ható 'nyomáskülönbség', az áram a tényleges töltésáramlás, az ellenállás pedig a közeg fékező hatása. Nem az elfogyasztott elektronok fogynak el, hanem a helyzeti energiájuk alakul hővé vagy fénnyé.",
        mechanism: "Az áramerősség I = Q/t (C/s = A), iránya konvenció szerint a pozitív töltések mozgásiránya. Ohm törvénye: R = U/I (Ω = V/A), míg a reciprok mennyiség a vezetőképesség G = I/U = 1/R (S = A/V). A disszipált elektromos teljesítmény P = W/t = U·I = I²·R = U²/R. Tökéletes vezetőben (R = 0) és tökéletes szigetelőben (I = 0) a disszipált teljesítmény egyaránt nulla. Valódi generátor belső ellenállással (Rb) bír: maximális hatásfok (η → 100%) nagy terhelő ellenállásnál (Rt ≫ Rb) van, míg maximális teljesítményátadás (illesztés) Rt = Rb esetén lép fel (ekkor η = 50%!).",
        workedExamples: [
          {
            title: "Ideális vs. valós áram- és feszültségforrás, mérőműszerek (6. ea. 8. dia)",
            steps: [
              "Ideális feszültségforrás belső ellenállása Rb = 0 Ω (feszültsége állandó terheléstől függetlenül).",
              "Ideális áramforrás belső ellenállása Rb = ∞ (árama állandó, párhuzamosan nem söntöl).",
              "Ideális feszültségmérő Rb = ∞ (szakadás, nem vesz fel áramot); ideális árammérő Rb = 0 Ω (rövidzár)."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda: A legnagyobb HATÁSFOK nem Rt = Rb esetén van! Rt = Rb esetén a leadott TELJESÍTMÉNY maximális (η = 50%), a hatásfok viszont Rt → ∞ felé tartva nő (η = Rt / (Rt + Rb)).",
          "ZH-csapda: P = I²R miatt adott ellenálláson a teljesítmény az áram NÉGYZETÉVEL arányos, nem lineárisan!"
        ],
        keyTerms: ["Ohm-törvény", "Vezetőképesség (G)", "Maximális hatásfok", "Ideális források", "Teljesítmény (P = I²R)"],
        socraticCheck: {
          prompt: "Mikor ad le egy belső ellenállású telep maximális hatásfokot, illetve maximális teljesítményt?",
          options: [
            "Maximális teljesítmény: Rt = Rb (ekkor η = 50%); maximális hatásfok: ha Rt ≫ Rb.",
            "Mindkettő Rt = Rb esetén maximális (100% hatásfokkal).",
            "Ideális feszültségforrás belső ellenállása végtelen."
          ],
          correctIndex: 0,
          why: "P_terh = U₀² · Rt / (Rt + Rb)², ennek deriváltja Rt = Rb-nél nulla (50% hatásfok). A hatásfok viszont η = Rt / (Rt + Rb), ami Rt növelésével közelít 1-hez."
        }
      },
      {
        id: "dc-kapcsolas-osztok",
        title: "Soros/párhuzamos redukció, feszültségosztó és méréshatár-bővítés",
        slideRef: "Fizika ea. 06 · 5. dia & 6. feladatsor 1–7.",
        intuition: "Soros ágban ugyanaz az áram halad át minden elemen (mint egy csőben), ezért a feszültség oszlik meg; párhuzamos ágakon ugyanaz a feszültség esik, ezért az áram ágazik szét a nagyobb vezetőképességű út felé.",
        mechanism: "Soros kapcsolás: Re = R₁ + R₂ + ... (feszültségosztó: U_ki = U_be · R₂ / (R₁ + R₂)). Párhuzamos kapcsolás: Ge = G₁ + G₂ + ..., azaz 1/Re = 1/R₁ + 1/R₂, két ellenállásra Re = (R₁·R₂)/(R₁ + R₂). Feszültségmérő méréshatár-bővítése: a műszerrel sorba kötünk egy Re előtét-ellenállást; a megnövelt méréshatár U_max' = U_max · (Rm + Re)/Rm. Árammérőnél párhuzamos söntellenállást kötünk be. Egyenfeszültségen állandósult állapotban a kondenzátor szakadásként viselkedik (árama 0, de feszültséget tárol!).",
        workedExamples: [
          {
            title: "Feszültségmérő méréshatár-bővítése (6. feladatsor 6. feladat)",
            steps: [
              "Adatok: Rm = 500 Ω, U_méréshatár = 5 V, sorba kötött Re = 10 kΩ = 10 000 Ω.",
              "A műszer maximális árama: I_max = 5 V / 500 Ω = 10 mA.",
              "Az új teljes ellenállás: R_össz = 500 + 10 000 = 10 500 Ω.",
              "Az új méréshatár: U_új = I_max · R_össz = 0,01 A · 10 500 Ω = 105 V (21-szeresére nő!)."
            ]
          }
        ],
        examTraps: [
          "Ha egy ellenálláson nem folyik áram (I = 0), akkor Ohm törvénye szerint U = I·R = 0 V — a két kivezetése közötti feszültség NEM lehet bármekkora (ellentétben a szakadással / ideális kondenzátorral!).",
          "Egyenáramú kondenzátor-ellenállás vegyes kapcsolásban (6. feladatsor 7. feladat) a kondenzátoron át nem folyik stacionárius áram, de az A–B pontok közötti feszültséget a kapacitásosztó és az ellenállásosztó különbsége adja!"
        ],
        keyTerms: ["Soros kapcsolás", "Párhuzamos vezetőképesség", "Feszültségosztó", "Előtét-ellenállás", "Kondenzátor DC-n"],
        socraticCheck: {
          prompt: "Párhuzamosan kapcsolunk két ellenállást (R₁ = 10 Ω, R₂ = 20 Ω). Mi adódik össze pontosan?",
          options: [
            "A vezetőképességek (Ge = G₁ + G₂ = 0,1 S + 0,05 S = 0,15 S → Re = 6,67 Ω).",
            "Az ellenállások (Re = 10 + 20 = 30 Ω).",
            "Az ágakon eső feszültségek összege adja a telepfeszültséget."
          ],
          correctIndex: 0,
          why: "Párhuzamos kapcsolásnál a feszültség azonos, az áramok összeadódnak (I = I₁ + I₂), tehát I/U = G₁ + G₂ = Ge."
        }
      },
      {
        id: "dc-kirchhoff-szuperpozicio",
        title: "Kirchhoff-törvények, szuperpozíció elve és Thévenin-helyettesítés",
        slideRef: "Fizika ea. 06 · 7–11. dia",
        intuition: "Amikor több feszültségforrás vagy hídkapcsolás miatt az áramkör nem bontható soros-párhuzamos elemekre, a csomóponti töltésmegmaradás (Kirchhoff I) és a hurokfeszültség-összeg (Kirchhoff II) mindig pontos egyenletrendszert ad.",
        mechanism: "Kirchhoff I. (csomóponti törvény): ∑I_be = ∑I_ki (a be- és kifolyó áramok előjeles összege 0). Kirchhoff II. (huroktörvény): bármely zárt hurokban ∑U_k = 0 (források és esések előjelesen). Szuperpozíció elve (lineáris hálózatokra): minden független forrás hatását külön-külön számoljuk ki úgy, hogy a többi feszültségforrást rövidre zárjuk (U=0), a többi áramforrást pedig megszakítjuk (I=0), végül az áramokat/feszültségeket előjelesen összegezzük. Thévenin-tétel: bármely lineáris kétpólus helyettesíthető egy U_th (üresjárási feszültség) és egy vele soros R_th (passzivált forrásokkal mért eredő ellenállás) soros kapcsolásával.",
        workedExamples: [
          {
            title: "Thévenin-egyenértékes (6. feladatsor 9. feladat)",
            steps: [
              "Adott: U₀ = 80 V, R₁ = 20 Ω, R₃ = 20 Ω lefelé, majd R₂ = 30 Ω az A kapocs felé.",
              "Üresjárási feszültség (A–B nyitott): R₂-n nincs áram, U_AB0 = U₀ · R₃ / (R₁ + R₃) = 80 · 20 / 40 = 40 V.",
              "Belső ellenállás (U₀ rövidzár!): R₁ ∥ R₃ = (20·20)/(20+20) = 10 Ω, ezzel sorban van R₂ = 30 Ω → R_th = 10 + 30 = 40 Ω.",
              "Végeredmény: U_th = 40 V, R_th = 40 Ω."
            ]
          }
        ],
        examTraps: [
          "Szuperpozíciónál és Thévenin-ellenállásnál a Feszültségforrást RÖVIDZÁRRAL (drót), az Áramforrást SZAKADÁSSAL (kivesszük) kell passziválni — soha nem fordítva!",
          "Kirchhoff II-nél tartsunk következetes körüljárási irányt: ha az áramirány megegyezik a körüljárással, az ellenálláson −I·R feszültségesést írunk."
        ],
        keyTerms: ["Kirchhoff I–II", "Szuperpozíció", "Thévenin-tétel", "Forráspassziválás"],
        socraticCheck: {
          prompt: "Szuperpozíció alkalmazásakor mit teszünk az éppen 'kikapcsolt' ideális áramforrással és feszültségforrással?",
          options: [
            "Az áramforrást szakadással (I = 0), a feszültségforrást rövidzárral (U = 0) helyettesítjük.",
            "Mindkettőt rövidre zárjuk.",
            "Az áramforrást rövidre zárjuk, a feszültségforrást elvágjuk."
          ],
          correctIndex: 0,
          why: "A feszültségforrás nulla feszültség mellett rövidzár (U=0), az áramforrás nulla áram mellett szakadás (I=0) — ez pontosan megfelel ideális belső ellenállásaiknak (0 vs ∞)."
        }
      }
    ]
  },
  {
    id: "magnesseg",
    code: "07",
    title: "Mágneses tér és elektromágneses indukció",
    subtitle: "Biot–Savart, Ampère-törvény, Lorentz-erő, Faraday-indukció és Lenz-törvény",
    sourceSlides: "Fizika_elQadás_07 · 7. Mágnességtan feladatok · 6. házi",
    bigQuestion: "Hogyan kelt az áram mágneses teret, milyen erő hat a mozgó töltésekre, és hogyan hoz létre a változó fluxus feszültséget?",
    causalLink: "Minden mozgó töltés (egyenáram is!) mágneses teret kelt (Biot–Savart / Ampère); a tér erővel hat más mozgó töltésekre (Lorentz); a mágneses fluxus időbeli változása pedig elektromos mezőt indukál (Faraday/Lenz).",
    labId: "magnetic",
    lessons: [
      {
        id: "mag-biot-ampere",
        title: "Mágneses indukció (B), térerősség (H), Biot–Savart és Ampère-törvény",
        slideRef: "Fizika ea. 07 · 2–7. dia",
        intuition: "A mágneses erővonalak mindig zárt hurkokat alkotnak a vezető körül (nincs mágneses monopólus), irányukat a jobbkéz-szabály mutatja meg.",
        mechanism: "A Biot–Savart-törvény megadja egy dL áramelem keltette dB indukciót: dB = (μ₀·I / 4πr²)·(dL × r̂), ahol μ₀ = 4π·10⁻⁷ N/A² (T·m/A). Vákuumban B = μ₀·H (H egysége A/m, B egysége T = kg/(s²A)). Az Ampère-törvény: ∮ B·dl = μ₀·I_átfolyó. Három alapkonfiguráció: (1) Végtelen hosszú egyenes vezetőn kívül: B = μ₀·I / (2πr), vezető belsejében (r < R): B = μ₀·I·r / (2πR²). (2) R sugarú körhurok középpontjában: B = μ₀·I / (2R). (3) Hosszú tekercs (szolenoid) belsejében: B = μ₀·(N/l)·I = μ₀·n·I.",
        workedExamples: [
          {
            title: "Egyenes vezető térerőssége és indukciója (7. feladatsor 1. feladat)",
            steps: [
              "Adatok: I = 0,3 A.",
              "a) r = 1 m távolságban a mágneses térerősség: H = I / (2πr) = 0,3 / (2π·1) ≈ 0,0477 A/m.",
              "b) r = 3 m távolságban a mágneses indukció: B = μ₀·I / (2πr) = (4π·10⁻⁷ · 0,3) / (2π·3) = 2·10⁻⁸ T = 20 nT."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda: Egyenáram IS kelt állandó mágneses teret! (A 2. ZH gyakori hamis állítása: 'Csak a változó áram hoz létre mágneses teret' → HAMIS!).",
          "Figyelj a 2π vs 2 különbségre: egyenes vezetőnél a nevezőben 2πr van, körhurok középpontjában csak 2R (π kiesik!)."
        ],
        keyTerms: ["Biot–Savart-törvény", "Ampère-törvény", "B = μ₀I/(2πr)", "Körhurok B = μ₀I/(2R)", "Szolenoid"],
        socraticCheck: {
          prompt: "Egy 30 cm hosszú drótból kör alakú hurkot hajlítunk (I = 1 A). Mekkora B a középpontjában?",
          options: [
            "Kerület 2πr = 0,30 m → r ≈ 0,0477 m, majd B = μ₀I/(2r) ≈ 1,32·10⁻⁵ T.",
            "B = μ₀I/(2π·0,30).",
            "B = 0, mert a hurok záródik."
          ],
          correctIndex: 0,
          why: "Először a drót hosszából (kerület = 2rπ) meg kell határozni a körhurok r sugarát, majd alkalmazni a B = μ₀I/(2r) képletet!"
        }
      },
      {
        id: "mag-lorentz-vezeto",
        title: "Lorentz-erő, áramjárta vezetőre ható erő és párhuzamos vezetők",
        slideRef: "Fizika ea. 07 · 8–10. dia",
        intuition: "A mágneses erő mindig merőleges mind a töltés sebességére, mind a mágneses térre, ezért nem végez munkát — csak elkanyarítja a részecskét kör- vagy spirálpályára.",
        mechanism: "Mozgó töltésre ható Lorentz-erő: F = q·(v × B), nagysága F = q·v·B·sin(α). Ha v ⊥ B, a centripetális erő egyenlő a Lorentz-erővel: m·v²/r = q·v·B → körpálya sugara r = m·v / (q·B). Áramjárta egyenes vezető darabjára ható erő: F = I·(L × B), nagysága F = B·I·L·sin(α). Két párhuzamos, d távolságban lévő áramjárta vezető közt ható erő hosszegységenként: F/L = (μ₀·I₁·I₂) / (2πd) — egyirányú áramok vonzzák, ellentétesek taszítják egymást, és az erő mindkét árammal egyenesen arányos.",
        workedExamples: [
          {
            title: "Mágneses térben lévő áramjárta vezető (2024 ZH 5a & Gyakorló 4.)",
            steps: [
              "ZH 5a: B = 0,5 T, I = 1 A, L = 0,30 m, α = 60° → F = B·I·L·sin(60°) = 0,5 · 1 · 0,30 · (√3/2) ≈ 0,130 N.",
              "Gyakorló 4: B = 0,4 T, L = 1,5 m, I = 5 A, F = 1,5 N → sin(α) = 1,5 / (0,4 · 5 · 1,5) = 0,5 → α = 30°."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda: Ha a szög α = 0° vagy 180° (párhuzamos a térrel), sin(α) = 0 → F = 0 N! Mindig ellenőrizd, hogy α a vezető és B közti szög-e.",
          "Áramjárta vezetők között az erő mindkét árammal egyenesen arányos (IGAZ!)."
        ],
        keyTerms: ["Lorentz-erő", "F = BIl·sin(α)", "Ciklotron sugár", "Párhuzamos vezetők"],
        socraticCheck: {
          prompt: "Ha egy homogén mágneses térbe merőlegesen belőtt elektron sebességét megduplázzuk, hogyan változik a körpálya sugara?",
          options: [
            "Megduplázódik (r = mv / (qB)).",
            "Négyszeresére nő.",
            "Változatlan marad."
          ],
          correctIndex: 0,
          why: "mv²/r = qvB egyenletből az egyik v kiesik, így r = mv/(qB), vagyis egyenesen arányos a sebességgel."
        }
      },
      {
        id: "mag-faraday-lenz",
        title: "Mágneses fluxus, Faraday indukciós törvény és Lenz-szabály",
        slideRef: "Fizika ea. 07 · 11–13. dia",
        intuition: "A természet 'ellenáll' a mágneses fluxus hirtelen megváltozásának: az indukált áram mindig olyan saját mágneses teret kelt, ami akadályozza a változást.",
        mechanism: "A mágneses fluxus: Φ = B · A · cos(θ), ahol θ a B vektor és a felület normálisa (merőlegese) közti szög. Faraday törvénye: az indukált feszültség (EMF) ε = −dΦ/dt (N menetes tekercsnél −N·dΦ/dt). A mínusz előjel a Lenz-törvényt jelenti: az indukált feszültség és áram MINDIG akadályozza (kompenzálni próbálja) az őt létrehozó fluxusváltozást (energiamegmaradás!). Állandó területű, időben lineárisan változó B(t) esetén (háromszögjel) dB/dt szakaszonként állandó, ezért az indukált áram négyszögjel! Forgó keretnél Φ(t) = B·A·cos(ωt) → ε(t) = B·A·ω·sin(ωt).",
        workedExamples: [
          {
            title: "Háromszögjel B(t) indukált árama (7. feladatsor 5. feladat)",
            steps: [
              "Adatok: A = 2 cm × 3 cm = 6·10⁻⁴ m², R = 200 μΩ = 2·10⁻⁴ Ω, ΔB = 0,01 T Δt = 0,01 s alatt.",
              "Felfutó ág (0–0,01 s): |ε| = A · (ΔB/Δt) = 6·10⁻⁴ · (0,01 / 0,01) = 6·10⁻⁴ V = 0,6 mV.",
              "Indukált áram nagysága: |I| = ε / R = 6·10⁻⁴ / 2·10⁻⁴ = 3 A (konstans +3 A felfutáskor, −3 A lefutáskor → négyszögjel!)."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda: 'Az indukált feszültség mindig SEGÍTI az őt létrehozó folyamatot' → HAMIS! Mindig AKADÁLYOZZA (Lenz-törvény).",
          "Forgó keretnél (7. feladatsor 6. feladat) ellenőrizd, hogy a megadott szög a B és a keret SÍKJA, vagy B és a felület NORMÁLISA közti szög-e (ha ω=2πf, ε_max = B·A·2πf)."
        ],
        keyTerms: ["Mágneses fluxus (Φ)", "Faraday-törvény", "Lenz-szabály", "Forgó keret"],
        socraticCheck: {
          prompt: "Ha egy kereten átmenő mágneses indukció lineárisan nő, majd lineárisan csökken (háromszögjel), milyen alakú az indukált áram I(t) függvénye?",
          options: [
            "Szakaszonként állandó előjelváltó négyszögjel.",
            "Szintén háromszögjel.",
            "Nulla, mert egyenletes a változás."
          ],
          correctIndex: 0,
          why: "ε = −A·(dB/dt). Lineáris növekedésnél dB/dt állandó pozitív → állandó negatív áram; lineáris csökkenésnél dB/dt állandó negatív → állandó pozitív áram."
        }
      }
    ]
  },
  {
    id: "valtakozaram",
    code: "09",
    title: "Váltakozó áram, impedancia és rezonancia",
    subtitle: "Effektív érték, fáziseltolódás, komplex impedancia, RLC rezonancia és RC szűrők",
    sourceSlides: "Fizika_elQadás_08 · 8. Váltóáram feladatok · 7. házi",
    bigQuestion: "Miért okoz fáziseltolódást a tekercs és a kondenzátor, és hogyan alakul az impedancia a frekvencia függvényében?",
    causalLink: "A kapacitás az feszültség változására (i = C·du/dt), az induktivitás az áram változására (u = L·di/dt) reagál; szinuszos jelre ez ±90° fáziseltolást és frekvenciafüggő reaktanciát ad, amelyből soros RLC-ben rezonancia születik.",
    labId: "ac-rlc",
    lessons: [
      {
        id: "ac-effektiv-teljesitmeny",
        title: "Szinuszos váltakozó áram, effektív érték és teljesítmény",
        slideRef: "Fizika ea. 08 · 3–6. dia",
        intuition: "A 230 V-os hálózati feszültség nem a csúcsérték, hanem az az egyenfeszültség, amelyik ugyanakkora hőt termelne egy ohmos ellenálláson.",
        mechanism: "Szinuszos jel: u(t) = U₀·sin(ωt), ahol ω = 2πf = 2π/T. Az effektív érték a négyzetes közép (RMS): U_eff = U₀ / √2 és I_eff = I₀ / √2 (pl. 230 V effektív → U₀ ≈ 325 V csúcs!). Ellenálláson az átlagteljesítmény P = U_eff · I_eff = U_eff² / R = U₀² / (2R). Ideális tekercs és ideális kondenzátor átlagosan NEM disszipál teljesítményt (a mágneses ill. elektromos mezőben tárolt energiát oda-vissza adják a hálózatnak).",
        workedExamples: [
          {
            title: "Csúcsfeszültségből disszipált teljesítmény (8. feladatsor 1–2.)",
            steps: [
              "1. feladat: R = 50 Ω, U₀ = 1 V → U_eff = 1 / √2 V → P = U_eff² / R = (1/2) / 50 = 0,01 W = 10 mW.",
              "2. feladat: Négyszögjel áram (+3 A és −3 A) esetén I(t)² állandóan 9 A², ezért I_eff = 3 A! Így R = 10 Ω-on P = 3² · 10 = 90 W."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda: A √2-es osztás CSAK szinuszos (vagy koszinuszos) jelre érvényes! Szimmetrikus négyszögjel effektív értéke maga a csúcsérték (I_eff = I₀)!",
          "A teljesítményképletben P = U·I csak effektív értékekkel és tiszta ohmos terhelésnél igaz (általában P = U_eff · I_eff · cos(φ))."
        ],
        keyTerms: ["Effektív érték (RMS)", "U₀ = √2·U_eff", "Átlagteljesítmény", "Körfrekvencia (ω = 2πf)"],
        socraticCheck: {
          prompt: "Ha egy 50 Ω-os ellenállásra U₀ = 1 V csúcsértékű szinuszos feszültséget kapcsolunk, mekkora az átlagos disszipált teljesítmény?",
          options: [
            "0,01 W (mert U_eff = 1/√2 V, így P = U₀²/(2R) = 1/100 W).",
            "0,02 W (U₀²/R).",
            "0,005 W."
          ],
          correctIndex: 0,
          why: "Szinuszos jelnél P = U_eff²/R = (U₀/√2)²/R = U₀²/(2R) = 1/(2·50) = 0,01 W."
        }
      },
      {
        id: "ac-rlc-impedancia",
        title: "R, L, C komplex impedanciája, fáziseltolódás és vektorábra",
        slideRef: "Fizika ea. 08 · 7–9. dia",
        intuition: "A kondenzátor alacsony frekvencián 'szakadás', magas frekvencián 'rövidzár'; a tekercs pont fordítva: egyenáramnak drót, nagy frekvencián blokkolja az áramot.",
        mechanism: "Az időtartománybeli alapegyenletek: R-re u = R·i (0° fázis); C-re i = C·du/dt → X_C = 1/(ωC), Z_C = −j/(ωC) (áram siet 90°-kal, vagyis feszültség késik); L-re u = L·di/dt → X_L = ωL, Z_L = +jωL (feszültség siet 90°-kal). Soros RLC kapcsolás teljes impedanciája: Z = R + j(ωL − 1/(ωC)), nagysága |Z| = √(R² + (X_L − X_C)²), fázisszöge tan(φ) = (X_L − X_C) / R. Rezonanciafrekvencián (Thomson-képlet): ω₀ = 1/√(LC), amikor X_L = X_C → az impedancia minimális és tisztán ohmos: |Z_min| = R!",
        workedExamples: [
          {
            title: "Soros RC vagy RL hálózat (2024 ZH 5B & Gyakorló 3.)",
            steps: [
              "Adatok: R = 80 Ω, |Z| = 100 Ω, U = 230 V, f = 50 Hz (ω = 2π·50 = 100π ≈ 314,16 rad/s).",
              "Reaktancia Pitagorasszal: X = √(Z² − R²) = √(100² − 80²) = 60 Ω.",
              "Kapacitás (ZH 5B): C = 1/(ω·X_C) = 1/(314,16 · 60) ≈ 53,05 μF. Induktivitás (Gyak 3): L = X_L/ω = 60/314,16 ≈ 0,191 H.",
              "Áram: I_eff = U/Z = 230/100 = 2,3 A. Fázisszög: cos(φ) = R/Z = 0,8 → φ = ±36,87°."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda (2024 ZH 1b!): 'A rezonanciafrekvencián a soros RLC kapcsolás impedanciája NULLA' → HAMIS! X_L és X_C ejti ki egymást, így Z = R (minimális, nem nulla!).",
          "ZH-csapda (Gyakorlás 1f!): 'A kondenzátor impedanciája a frekvenciával egyenesen arányos' → HAMIS! X_C = 1/(ωC) FORDÍTOTTAN arányos a frekvenciával!"
        ],
        keyTerms: ["X_L = ωL", "X_C = 1/(ωC)", "Impedancia |Z|", "Thomson-rezonancia (ω₀)", "Fáziseltolódás"],
        socraticCheck: {
          prompt: "Soros RLC körben ha növeljük a frekvenciát jóval a rezonanciafrekvencia fölé, melyik tag dominálja az impedanciát?",
          options: [
            "Az induktív reaktancia (X_L = ωL → ∞, tekercs viselkedés).",
            "A kapacitív reaktancia (X_C = 1/ωC → ∞).",
            "Mindkettő nullához tart."
          ],
          correctIndex: 0,
          why: "Magas frekvencián ωL nő, míg 1/(ωC) nullához tart, tehát a tekercs dominál és a kör induktívvá válik."
        }
      },
      {
        id: "ac-szurok-energia",
        title: "RC feszültségosztó szűrők, határfrekvencia és nagyfeszültségű átvitel",
        slideRef: "Fizika ea. 08 · 10–11. dia & 8. feladatsor 7–9.",
        intuition: "Ha egy feszültségosztóban az egyik elem kondenzátor, akkor az osztás aránya frekvenciafüggő lesz — így kapunk alul- vagy felüláteresztő szűrőt.",
        mechanism: "Aluláteresztő RC szűrő (bemenet R-en át, kimenet C-n): alacsony frekvencián X_C ≫ R → U_ki ≈ U_be (0° fázis); magas frekvencián X_C ≪ R → U_ki/U_be ≈ X_C/R → 0 (−90° fázis); határfrekvencián (R = X_C): f_h = 1/(2πRC), ekkor |U_ki/U_be| = 1/√2 ≈ 0,707 (−3 dB) és φ = −45°. Felüláteresztő CR szűrő (bemenet C-n át, kimenet R-en): alacsony f-nél vág (+90°), magas f-nél átenged (0°), határfrekvencián 1/√2 (+45°). Nagyfeszültségű távvezeték: adott P = U·I teljesítmény továbbításához minél nagyobb U, annál kisebb I kell, így a vezeték ellenállásán fellépő P_veszt = I²·R_vez = (P²/U²)·R_vez drasztikusan csökken.",
        workedExamples: [
          {
            title: "R–rLC sávszűrő osztó (8. feladatsor 3. feladat)",
            steps: [
              "Bemenet R-en át, kimenet egy soros r–L–C ág felett (ahol r a tekercs veszteségi ellenállása).",
              "a) f = 0 Hz-en: a kondenzátor szakadás → kimeneti ágban nincs áram → U_ki / U_be = 1.",
              "b) Rezonanciafrekvencián (ω₀ = 1/√(LC)): X_L és X_C kiejti egymást, csak r marad → U_ki / U_be = r / (R + r)."
            ]
          }
        ],
        examTraps: [
          "Határfrekvencián (R = X_C) a feszültségosztás aránya NEM 1/2, hanem 1/√2 ≈ 0,707, mert R és X_C derékszöget zár be a komplex síkon!"
        ],
        keyTerms: ["Aluláteresztő szűrő", "Felüláteresztő szűrő", "Határfrekvencia f_h = 1/(2πRC)", "Nagyfeszültségű távvezeték"],
        socraticCheck: {
          prompt: "Miért továbbítják az elektromos energiát nagy távolságra több száz kV feszültségen?",
          options: [
            "Adott teljesítménynél (P = U·I) a nagy feszültség kis áramot eredményez, így a P_veszt = I²R hőveszteség négyzetesen csökken.",
            "Mert a nagy feszültség növeli a vezeték ellenállását.",
            "Mert az egyenáram nem tud hosszú vezetéken áthaladni."
          ],
          correctIndex: 0,
          why: "I = P/U, tehát a tízszeres feszültség tizedére csökkenti az áramot és századára csökkenti a vezetéken disszipált I²R veszteséget."
        }
      }
    ]
  },
  {
    id: "optika",
    code: "10",
    title: "Geometriai és hullámoptika",
    subtitle: "Snellius–Descartes, teljes visszaverődés, lencsék, interferencia, diffrakció és polarizáció",
    sourceSlides: "Fizika_elQadás_09 · 9. Optika feladatok · 8. házi",
    bigQuestion: "Hogyan változik meg a fény iránya és hullámhossza közeghatáron és lencséken áthaladva, és mikor mutatkozik meg a hullámtermészete?",
    causalLink: "A fény frekvenciája közegváltáskor állandó marad, de sebessége n-szeresére csökken; ez okozza a törést, a lencsék leképezését, míg a résen áthaladó hullámok fáziskülönbsége adja a diffrakciót és interferenciát.",
    labId: "optics",
    lessons: [
      {
        id: "opt-tores-teljes",
        title: "Elektromágneses hullám, törésmutató, Snellius–Descartes és teljes visszaverődés",
        slideRef: "Fizika ea. 09 · 3–8. dia",
        intuition: "Amikor a fény sűrűbb közegbe (pl. vízbe, üvegbe) lép, lelassul, ezért a hullámfront 'befordul' a beesési merőleges felé — a színe (frekvenciája) viszont nem változik meg.",
        mechanism: "Vákuumban c = 1/√(μ₀ε₀) ≈ 2,998·10⁸ m/s, hullámhossz λ = c/f. Törésmutató: n = c/v = λ₀/λ₁ ≥ 1. Közegváltáskor a frekvencia f ÁLLANDÓ, ezért λ₁ = λ₀/n. Snellius–Descartes-törvény: n₁·sin(α) = n₂·sin(β), azaz n₂/n₁ = λ₁/λ₂ = v₁/v₂ = sin(α)/sin(β). Ha n₁ > n₂ (optikailag sűrűbből ritkábbba lépünk), létezik egy α_határ határszög: sin(α_h) = n₂/n₁; efelett teljes visszaverődés (pl. optikai szál!) lép fel. A törésmutató általában függ a frekvenciától (diszperzió → prizma színbontása és lencsék kromatikus aberrációja; kék fényre n nagyobb, ezért f kisebb!).",
        workedExamples: [
          {
            title: "532 nm zöld lézer vízben (9. feladatsor 1. & 2. ZH gyak 3.)",
            steps: [
              "Adatok: λ₀ = 532 nm, α = 30°, n_víz = 1,33.",
              "a) Frekvencia (változatlan!): f = c / λ₀ = 3·10⁸ / (532·10⁻⁹) ≈ 5,64·10¹⁴ Hz.",
              "b) Hullámhossz a vízben: λ₁ = λ₀ / n = 532 / 1,33 = 400 nm.",
              "c) Törési szög: sin(β) = sin(30°)/1,33 = 0,5/1,33 ≈ 0,3759 → β ≈ 22,08°."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda (2024 ZH 1d & Gyakorlás 1k): 'Az optikailag sűrűbb közegben a fény FREKVENCIÁJA nagyobb lesz' → HAMIS! A frekvencia ÁLLANDÓ, a terjedési sebesség és a hullámhossz csökken!",
          "ZH-csapda (Gyakorlás 1l): 'Optikailag sűrűbb közegbe érve a fénysugár a beesési merőlegeshez törik' → IGAZ! (Ritkábbba lépve távolodik tőle.)"
        ],
        keyTerms: ["Snellius–Descartes", "Törésmutató n = c/v", "Teljes visszaverődés", "Diszperzió"],
        socraticCheck: {
          prompt: "Ha egy domború üveglencsét zöld helyett kék fénnyel világítunk meg, mi történik a fókusztávolságával?",
          options: [
            "Rövidebb lesz (a kék fényre az üveg törésmutatója nagyobb, így erősebben törik).",
            "Hosszabb lesz.",
            "Nem változik, mert a lencse geometriája állandó."
          ],
          correctIndex: 0,
          why: "Normál diszperziónál n_kék > n_vörös; a lencsekészítők képletében 1/f = (n−1)(1/R₁+1/R₂), nagyobb n nagyobb törőerőt (kisebb f-et) jelent!"
        }
      },
      {
        id: "opt-lencsek-lekepezes",
        title: "Vékony és vastag lencsék, leképezési törvény, valódi és virtuális kép",
        slideRef: "Fizika ea. 09 · 9–13. dia",
        intuition: "Ha a fénysugarak ténylegesen metszik egymást a lencse mögött, az képernyőre vetíthető (valódi kép); ha csak a meghosszabbításuk metszik egymást, azt csak szemmel/optikával látjuk (virtuális kép).",
        mechanism: "Vékony lencsék lencsekészítők képlete: 1/f = (n − 1)·(1/R₁ + 1/R₂) (domború felület R > 0, sík R = ∞, homorú R < 0). Leképezési törvény: 1/f = 1/t + 1/k, nagyítás N = −k/t (nagysága |k/t|). Ha k > 0: valódi, fordított kép (ernyőn felfogható!). Ha t < f (tárgy a fókuszon belül van gyűjtőlencsénél): k < 0 → látszólagos (virtuális), egyenes állású, nagyított kép (nagyító!). Két d távolságra lévő lencse eredő fókusza: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂). Vastag lencse: 1/f = 1/f₁ + 1/f₂ − d/(n·f₁f₂).",
        workedExamples: [
          {
            title: "Háromszoros valódi vs virtuális kép (9. feladatsor 3. feladat)",
            steps: [
              "Adatok: f = 12 cm, |N| = 3.",
              "Valódi kép (k > 0): k = 3t → 1/12 = 1/t + 1/(3t) = 4/(3t) → t = 16 cm (ekkor k = 48 cm).",
              "Virtuális kép (k < 0): k = −3t → 1/12 = 1/t − 1/(3t) = 2/(3t) → t = 8 cm (ekkor k = −24 cm)."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda (2024 ZH 1e & Gyakorlás 1n): 'A virtuális kép ernyőre leképeződik, de szemünkkel nem láthatjuk' → HAMIS! Pont fordítva: ernyőn NEM fogható fel, de a szemünkkel (szemlencsével) láthatjuk!",
          "Síkonvex lencsénél (R₁ = ∞, R₂ = 20 cm): 1/∞ = 0, így 1/f = (n−1)/R₂ → n = 1,5 esetén f = 20/(0,5) = 40 cm!"
        ],
        keyTerms: ["Lencsekészítők képlete", "1/f = 1/t + 1/k", "Valódi vs Virtuális kép", "Nagyítás (N = −k/t)"],
        socraticCheck: {
          prompt: "Egy gyűjtőlencse fókusztávolsága f = 40 cm (n = 1,5, sík-domború, R = 20 cm). Hol keletkezik a kép, ha a gyertya t = 50 cm-re áll?",
          options: [
            "k = 200 cm-re a lencse túloldalán (valódi, fordított, 4× nagyított kép).",
            "k = 22,2 cm-re.",
            "k = −200 cm-re (virtuális kép)."
          ],
          correctIndex: 0,
          why: "1/k = 1/40 − 1/50 = (5 − 4)/200 = 1/200 → k = +200 cm (t > f, tehát valódi kép)."
        }
      },
      {
        id: "opt-hullamoptika",
        title: "Diffrakció, interferencia (antireflexiós bevonat) és polarizáció",
        slideRef: "Fizika ea. 09 · 14–18. dia & 9. feladatsor 4–5.",
        intuition: "A fény hullámtermészete két dologban árulja el magát: szűk résen áthaladva annál jobban SZÉTSZÓRÓDIK, minél szűkebb a rés; a vízről vagy üvegről visszaverődő fény pedig egy kitüntetett szögben teljesen polarizálódik.",
        mechanism: "Huygens–Fresnel-elv: a hullámfront minden pontja elemi gömbhullámok forrása. Egyréses diffrakció: első minimum szögfeltétele a·sin(θ) = λ → minél KISEBB az a résméret, annál SZÉLESEBB a diffrakciós nyaláb az ernyőn! Vékonyréteg-interferencia (antireflexiós bevonat): a két határfelületről visszaverődő hullámok akkor oltják ki egymást, ha az oda-vissza útkülönbség fél hullámhossz: 2·n_bevonat·d = λ/2 → d = λ / (4·n_bevonat). Polarizáció: a fény transzverzális EM hullám; visszaverődéssel a természetben is keletkezik polarizált fény (vízfelszín, égbolt!). Brewster-szög esetén a visszavert és megtört sugár merőleges egymásra (teljesen síkpolarizált visszavert fény): tan(α_B) = n₂/n₁.",
        workedExamples: [
          {
            title: "Antireflexiós MgF₂ bevonat & Brewster-szög (9. feladatsor 4–5.)",
            steps: [
              "Antireflexiós réteg: λ₀ = 550 nm, n₂ (MgF₂) = 1,38, üveg n₁ = 1,8 (mindkét határfelületen sűrűbb közegről verődik vissza, így azonos fázisugrás van).",
              "Minimális vastagság a kioltáshoz: d = λ₀ / (4·n₂) = 550 / (4 · 1,38) ≈ 99,6 nm.",
              "Brewster-szög vízfelszínre (n = 1,33): tan(α_B) = 1,33 → α_B = 53,06° (a Nap látószöge a horizont felett 90° − 53,06° = 36,94°)."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda (Gyakorlás 1o!): 'Minél kisebb résen halad át a fény, annál KESKENYEBB fénynyalábot kapunk' → HAMIS! Pont fordítva: minél kisebb a rés, annál SZÉLESEBB az elhajlási kép!",
          "ZH-csapda (Gyakorlás 1p!): 'Polarizált fény a természetben nem fordul elő' → HAMIS! A vízfelszínről visszavert vagy a légkörben szóródott fény természetesen polarizált (ezért működik a polárszűrős napszemüveg)."
        ],
        keyTerms: ["Huygens–Fresnel", "Diffrakció (a·sinθ = λ)", "Antireflexió d = λ/(4n)", "Brewster-szög (tan α_B = n)"],
        socraticCheck: {
          prompt: "Ha egy lézersugarat egyre keskenyebb résen bocsátunk át, hogyan változik a távoli ernyőn látható folt szélessége?",
          options: [
            "Kiszélesedik (sin θ ≈ λ/a fordítottan arányos a rés szélességével).",
            "Összeszűkül a rés szélességével arányosan.",
            "Nem változik."
          ],
          correctIndex: 0,
          why: "A hullámtermészet (Huygens–Fresnel) miatt θ ~ λ/a: minél szűkebb az a rés, annál nagyobb szögben terül szét a fény."
        }
      }
    ]
  },
  {
    id: "felvezetok",
    code: "11",
    title: "Félvezetők, diódák, LED és lézer",
    subtitle: "Sávszerkezet, n/p adalékolás, PN-átmenet, dióda karakterisztika, LED és lézer",
    sourceSlides: "Fizika_elQadás_10 · 10. Félvezető feladatok · 2024 ZH 4.",
    bigQuestion: "Miért vezet a félvezető hőre vagy feszültségre egy irányban, és hogyan határozza meg a tiltott sáv szélessége a LED színét?",
    causalLink: "A vegyérték- és vezetési sáv közötti tiltott sáv szélessége adja az alapvető hőmérsékleti és adalékolási tulajdonságokat; a p- és n-rétegek találkozása létrehozza a PN-átmenet egyenirányító gátját, a sávközi rekombináció pedig pontos fotonenergiájú (színű) fényt bocsát ki.",
    labId: "semiconductor",
    lessons: [
      {
        id: "semi-sav-adalekolas",
        title: "Sávszerkezet, tiszta félvezető és n/p típusú adalékolás",
        slideRef: "Fizika ea. 10 · 2–6. dia",
        intuition: "Fémekben az elektronok szabadon átléphetnek üres állapotokba; szigetelőkben hatalmas a szakadék (tiltott sáv); félvezetőkben ez a tiltott sáv pont olyan keskeny (~1 eV), hogy már szobahőmérsékleten vagy parányi szennyezéssel irányítani tudjuk a vezetést.",
        mechanism: "A szilíciumkristály (Si⁴⁺) 4 kovalens kötést alkot. Abszolút 0 K-en a vegyértéksáv tele van, a vezetési sáv üres → szigetelő. Szobahőmérsékleten a termikus gerjesztés néhány elektront feljuttat a vezetési sávba, hátrahagyva egy pozitív töltésű lyukat → tiszta (intrinsic) félvezető gyengén vezet (hőmérséklettel NŐ a vezetőképessége!). Adalékolás (nagyon kicsi koncentráció: tipikusan ~10⁻⁶ = 1 ppm, NEM 1%!): (1) n-típusú: V. főcsoportbeli donor atom (pl. As⁵⁺, P) 5 vegyértékelektronnal → 1 felesleges elektron könnyen a vezetési sávba jut (donorszint közel a vezetési sávhoz). (2) p-típusú: III. főcsoportbeli akceptor atom (pl. B³⁺) 3 vegyértékelektronnal → lyuk keletkezik (akceptorszint közel a vegyértéksávhoz).",
        workedExamples: [
          {
            title: "Tiszta vs. adalékolt Si értelmezése (10. ea. 2–6. dia & 2. ZH gyak 1q–s)",
            steps: [
              "Tiszta Si tiltott sávja ~1,1 eV: szobahőmérsékleten kevés a szabad töltéshordozó, tehát rossz vezető (IGAZ).",
              "n-típusú adalék (As⁵⁺): eggyel TÖBB vegyértékelektronja van, mint a Si-nak (IGAZ).",
              "Adalékolás aránya: már 10⁻⁶–10⁻⁴ arány drasztikusan növeli a vezetést; NEM kell 1% adalékanyag (1s → HAMIS!)."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda (Gyakorlás 1s!): 'Dióda csak olyan félvezetőből készíthető, amiben az atomok legalább kb. 1%-át teszi ki az adalék' → HAMIS! Ez milliomod (ppm) nagyságrend!",
          "Ne keverd: fémek ellenállása melegítésre NŐ, félvezetők vezetőképessége melegítésre NŐ (ellenállása CSÖKKEN)!"
        ],
        keyTerms: ["Tiltott sáv", "Vezetési / vegyértéksáv", "n-típusú (donor, As⁵⁺)", "p-típusú (akceptor, B³⁺)"],
        socraticCheck: {
          prompt: "Mi történik a tiszta szilícium vezetőképességével, ha bóratomokkal (B³⁺) adalékoljuk nagyon kis (ppm) koncentrációban?",
          options: [
            "p-típusú félvezető lesz: akceptorszint alakul ki a vegyértéksáv felett, megnő a lyukak száma és a vezetőképesség.",
            "n-típusú félvezető lesz felesleges elektronokkal.",
            "Semmi, mert a kristályosodáshoz legalább 1% adalék kell."
          ],
          correctIndex: 0,
          why: "A 3 vegyértékű bór egy elektront 'elrabol' a kötésekből (lyuk jön létre), ami már 10⁻⁶ arányú adalékolásnál is nagyságrendekkel növeli a vezetőképességet."
        }
      },
      {
        id: "semi-pn-dioda",
        title: "PN-átmenet, nyitó/záróirány, Shockley-egyenlet és egyenirányítás",
        slideRef: "Fizika ea. 10 · 7–10. dia & 10. feladatsor 1–5.",
        intuition: "A p és n réteg határán a szabad töltéshordozók átdiffundálnak és kiejtik egymást, egy töltéshordozó-szegény 'vámpír-zónát' (kiürített határréteget) hagyva, amely csak egy irányból nyitható át.",
        mechanism: "PN-átmenetben a határrétegben rögzített pozitív (n-oldal) és negatív (p-oldal) rácsionok belső elektromos teret hoznak létre. Záróirány (− a p-re, + az n-re): a szegény zóna kiszélesedik, csak elhanyagolható I₀ záróáram folyik a letörési feszültségig (Zener-tartomány!). Nyitóirány (+ az anód/p-re, − a katód/n-re): a gát csökken, küszöbfeszültség felett (~0,7 V Si) az áram exponenciálisan nő: I_d = I₀·(e^(q·U_d / (k_B·T)) − 1). Alkalmazások: egyutas (csak félhullám) és kétutas hídegyenirányító (mindkét félhullám, két dióda esése ~1,4 V) pufferkondenzátorral, valamint Zener-diódás feszültséglimitálás (záróirányban U_Z = 5,1 V-on rögzít).",
        workedExamples: [
          {
            title: "Soros dióda Shockley-egyenlettel (10. feladatsor 1. feladat)",
            steps: [
              "Adatok: I = 100 mA = 0,1 A, I₀ = 1 pA = 10⁻¹² A, R = 10 Ω, szobahőmérséklet T = 300 K (k_B·T/q ≈ 0,02585 V).",
              "Diódán eső nyitófeszültség: U_d = (k_B·T/q) · ln(I/I₀ + 1) ≈ 0,02585 · ln(10¹¹) ≈ 0,655 V.",
              "Telep EMF-je: ε = U_d + I·R = 0,655 + 0,1·10 = 1,655 V.",
              "Dióda egyenáramú ellenállása: R_d = U_d / I = 6,55 Ω; disszipált teljesítménye: P_d = U_d · I ≈ 65,5 mW."
            ]
          }
        ],
        examTraps: [
          "Zener-diódát feszültségstabilizálónak ZÁRÓIRÁNYBAN kötünk be (nyitóirányban csak ~0,7 V-on vág, záróirányban pontosan a letörési feszültségén, pl. 5,1 V-on!).",
          "Pufferkondenzátor nélküli egyenirányító szaggatott félhullámokat ad; a kondenzátor feltöltődik a csúcsra és kisülve kisimítja a kimenetet."
        ],
        keyTerms: ["PN-átmenet", "Szegény zóna", "Shockley-egyenlet", "Hídegyenirányító", "Zener-dióda"],
        socraticCheck: {
          prompt: "Mi történik a PN-dióda kiürített határrétegével záróirányú feszültség rákapcsolásakor?",
          options: [
            "A töltéshordozó-szegény zóna kiszélesedik, és a letörésig csak parányi I₀ szivárgási áram folyik.",
            "Összeszűkül és nagy áram indul meg.",
            "Fényt bocsát ki."
          ],
          correctIndex: 0,
          why: "Záróirányban a külső tér elhúzza a többségi hordozókat a határtól, tovább növelve a potenciálgátat."
        }
      },
      {
        id: "semi-led-lezer-napelem",
        title: "LED méretezése és színe, lézerdióda és fotodióda/napelem",
        slideRef: "Fizika ea. 10 · 11–13. dia & 10. feladatsor 6–7.",
        intuition: "A LED-ben az áram által összenyomott elektronok és lyukak találkozásakor a tiltott sáv energiája fotonként szabadul fel — ezért függ a LED színe közvetlenül a nyitófeszültségétől.",
        mechanism: "LED (Light Emitting Diode): nyitóirányban az elektronok a vezetési sávból a vegyértéksávba rekombinálódnak, kibocsátva egy E_f = h·f = h·c/λ energiájú fotont. Mivel E_f ≈ E_g ≈ q·U_nyitó (eV-ban: U_nyitó [V] ≈ E_f [eV] ≈ 1240 / λ [nm]), a hosszabb hullámhosszú vörös LED (~650 nm) nyitófeszültsége ~1,9 V, a sárga/narancs (~590–620 nm) ~2,0–2,1 V, a zöld (~530 nm) ~2,3–2,4 V, a kék (~450 nm) ~2,75–3,2 V! Áramkorlátozó előtét-ellenállás méretezése: R = (U_táp − U_LED_össz) / I_össz; hatásfok (LED teljesítmény / összteljesítmény) η = P_LED / P_össz = U_LED_össz / U_táp. Lézerdióda: az elsődleges fénykibocsátási mechanizmus a STIMULÁLT EMISSZIÓ (koherens, monokromatikus fény kvázi-rezonátorban). Fotodióda / napelem: a beérkező foton elektron-lyuk párt kelt a határrétegben, ami külső áramot hajt meg.",
        workedExamples: [
          {
            title: "LED szalag méretezése (2024 ZH 4. & 2. ZH gyak 4.)",
            steps: [
              "2024 ZH 4.: U = 12 V, 3 soros LED (U_f = 2 V/db, I = 20 mA = 0,02 A) + soros R.",
              "a) LED-eken összesen 3 · 2 V = 6 V esik, marad az ellenálláson U_R = 12 − 6 = 6 V → R = 6 V / 0,02 A = 300 Ω.",
              "b) Ellenálláson disszipált teljesítmény: P_R = I²·R = 0,02² · 300 = 0,12 W (vagy U_R·I = 6 · 0,02).",
              "c) Hatásfok: η = 6 V / 12 V = 50%. d) U_f = 2 V → E_f ≈ 2 eV → λ ≈ 1240/2 = 620 nm (narancs / vöröses-sárga)."
            ]
          }
        ],
        examTraps: [
          "ZH-csapda: Soros LED-eknél a NYITÓFESZÜLTSÉGEK adódnak össze (U_össz = 3·U_f), az áram azonos; párhuzamos LED-eknél az ÁRAMOK adódnak össze (I_össz = 4·I_LED), a feszültség egy db U_f!",
          "ZH-csapda (Gyakorlás 1t!): Lézerdiódában a STIMULÁLT emisszió az elsődleges mechanizmus, NEM a spontán!"
        ],
        keyTerms: ["LED szín (E = hc/λ)", "Előtét-ellenállás", "Hatásfok η = U_LED/U_táp", "Stimulált emisszió (Lézer)", "Fotodióda / napelem"],
        socraticCheck: {
          prompt: "Ha egy kék LED 450 nm hullámhosszú fényt bocsát ki, mekkora nyitófeszültségre számíthatunk (h = 4,136·10⁻¹⁵ eVs, c = 3·10⁸ m/s)?",
          options: [
            "kb. 2,75 V (mivel E_f = hc/λ ≈ 2,76 eV).",
            "kb. 1,5 V, mint a vörös LED-nél.",
            "kb. 0,7 V, mint a közönséges Si diódánál."
          ],
          correctIndex: 0,
          why: "E_f = (4,136·10⁻¹⁵ eVs · 3·10⁸ m/s) / (450·10⁻⁹ m) ≈ 2,76 eV → ehhez legalább ~2,76 V nyitófeszültség kell!"
        }
      }
    ]
  }
];
