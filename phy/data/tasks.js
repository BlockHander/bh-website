export const PHY_TASKS = [
  // EGYENÁRAM
  {
    id: "pt-01",
    order: 1,
    moduleId: "egyenaram",
    source: "2024.12.05 ZH (B csoport) · 2. feladat",
    category: "Vegyes ellenálláshálózat",
    prompt: "Számolja ki az ellenálláshálózat eredő ellenállását! R₁ = 5 Ω, R₂ = 45 Ω (párhuzamosan), velük sorban R₃ = 5,5 Ω, és az egész felső ággal párhuzamosan R₄ = 10 Ω.",
    formulaUsed: "Soros: R_e = R_a + R_b · Párhuzamos: R_e = (R_a·R_b)/(R_a + R_b)",
    blueprintSteps: [
      "Azonnal keresd a belső párhuzamos blokkot: R₁ ∥ R₂.",
      "Add hozzá sorosan R₃-at (R_felső = R₁₂ + R₃).",
      "Végül számold ki R_felső ∥ R₄ eredőjét."
    ],
    workedDrills: [
      {
        prompt: "R₁ = 5 Ω, R₂ = 45 Ω, R₃ = 5,5 Ω, R₄ = 10 Ω",
        solutionSteps: [
          "R₁₂ = (5 · 45) / (5 + 45) = 225 / 50 = 4,5 Ω.",
          "Felső ág: R_felső = R₁₂ + R₃ = 4,5 + 5,5 = 10 Ω.",
          "Teljes eredő: R_e = R_felső ∥ R₄ = (10 · 10) / (10 + 10) = 5 Ω."
        ],
        finalAnswer: "R_e = 5 Ω",
        trapNote: "Két egyforma 10 Ω-os ág párhuzamosan pontosan a fele: 5 Ω."
      }
    ]
  },
  {
    id: "pt-02",
    order: 2,
    moduleId: "egyenaram",
    source: "Fizika 2. ZH gyakorlás · 2. feladat",
    category: "Vegyes ellenálláshálózat",
    prompt: "Számolja ki az A–B kapcsok közötti eredő ellenállást: (10 Ω ∥ 40 Ω) sorban 22 Ω-mal, és ezzel párhuzamosan 20 Ω.",
    formulaUsed: "R_p = (R₁·R₂)/(R₁+R₂),  R_s = R_p + R₃",
    blueprintSteps: [
      "Redukáld a 10 Ω ∥ 40 Ω párhuzamos párt.",
      "Add hozzá a soros 22 Ω-ot.",
      "Végezd el az utolsó párhuzamosítást a 20 Ω-mal."
    ],
    workedDrills: [
      {
        prompt: "10 Ω ∥ 40 Ω + 22 Ω, mindez ∥ 20 Ω",
        solutionSteps: [
          "R₁₂ = (10 · 40) / (10 + 40) = 400 / 50 = 8 Ω.",
          "Felső ág: R_felső = 8 + 22 = 30 Ω.",
          "Eredő: R_AB = (30 · 20) / (30 + 20) = 600 / 50 = 12 Ω."
        ],
        finalAnswer: "R_AB = 12 Ω",
        trapNote: "A 20 Ω alul párhuzamosan van az egész felső 30 Ω-os ággal, ne add hozzá sorosan!"
      }
    ]
  },
  {
    id: "pt-03",
    order: 3,
    moduleId: "egyenaram",
    source: "Gyakorló feladatsor · 1. & 11. Gyakorlás · 1.",
    category: "Vegyes kapcsolás feszültségosztással",
    prompt: "Vegyes kapcsolás: (12 Ω ∥ 4 Ω) sorban 5 Ω-mal, U = 24 V-on (Gyak 1.); ill. (6 Ω ∥ 4 Ω) sorban 20 Ω-mal, U = 14 V-on (11. Gyak 1.). Számold ki R_e-t és a párhuzamos blokk feszültségét!",
    formulaUsed: "R_e = R_p + R_s · I = U / R_e · U_p = I · R_p",
    blueprintSteps: [
      "Számold ki a párhuzamos tag eredőjét (R_p).",
      "Add hozzá a soros tagot → R_e.",
      "Főáram I = U / R_e, majd feszültségesés U_p = I · R_p."
    ],
    workedDrills: [
      {
        prompt: "12 Ω ∥ 4 Ω sorban 5 Ω-mal, U = 24 V",
        solutionSteps: [
          "R_p = (12 · 4)/(12 + 4) = 48/16 = 3 Ω.",
          "R_e = 3 + 5 = 8 Ω.",
          "I = 24 V / 8 Ω = 3 A → U₁₂ = I · R_p = 3 A · 3 Ω = 9 V."
        ],
        finalAnswer: "R_e = 8 Ω, U₁₂ = 9 V",
        trapNote: "Párhuzamos ágakban a feszültség azonos, ezért a 12 Ω-os és a 4 Ω-os ellenálláson is 9 V esik."
      },
      {
        prompt: "11. Gyakorlás 1.: 6 Ω ∥ 4 Ω sorban 20 Ω-mal, U = 14 V",
        solutionSteps: [
          "R_p = (6 · 4)/(6 + 4) = 2,4 Ω → R_e = 2,4 + 20 = 22,4 Ω.",
          "I = 14 / 22,4 = 0,625 A → U₆ = 0,625 · 2,4 = 1,5 V."
        ],
        finalAnswer: "R_e = 22,4 Ω, U₆ = 1,5 V",
        trapNote: "Ellenőrzés: 20 Ω-on 0,625 · 20 = 12,5 V esik; 1,5 + 12,5 = 14 V!"
      }
    ]
  },
  {
    id: "pt-04",
    order: 4,
    moduleId: "egyenaram",
    source: "6. Egyenáram feladatok · 8–10. & 2. ZH gyak 5/C",
    category: "Kirchhoff-törvények és szuperpozíció",
    prompt: "Többforrásos hálózatok megoldása Kirchhoff I–II törvénnyel és a szuperpozíció elvével (2024 gyak 5/C: 16 V, 1 Ω bal; 10 V, 2 Ω jobb; 4 Ω középen · ill. Gyakorló 7. szuperpozíció).",
    formulaUsed: "Kirchhoff I: ∑I = 0 · Kirchhoff II: ∑U = 0 · Ohm: U = I·R",
    blueprintSteps: [
      "Vedd fel a csomóponti irányokat: pl. I₁ és I₂ befelé, I₃ = I₁ + I₂ középen lefelé.",
      "Írj 2 hurokegyenletet: bal hurok és jobb hurok.",
      "Szuperpozíciónál külön kapcsold be U₀-t (I₀ szakadás) és külön I₀-t (U₀ rövidzár), majd add össze I₃ = I₃' + I₃''!"
    ],
    workedDrills: [
      {
        prompt: "Fizika 2. ZH gyak 5/C: U₁ = 16 V (1 Ω), U₂ = 10 V (2 Ω), középen R₃ = 4 Ω",
        solutionSteps: [
          "Csomópont: I₃ = I₁ + I₂.",
          "Bal hurok: 16 − 1·I₁ − 4·I₃ = 0 → 16 − I₁ − 4(I₁ + I₂) = 0 → 5I₁ + 4I₂ = 16.",
          "Jobb hurok: 10 − 2·I₂ − 4·I₃ = 0 → 10 − 2I₂ − 4(I₁ + I₂) = 0 → 4I₁ + 6I₂ = 10 → 2I₁ + 3I₂ = 5.",
          "Megoldás: 15I₁ + 12I₂ = 48 és 8I₁ + 12I₂ = 20 → 7I₁ = 28 → I₁ = 4 A; I₂ = (5 − 8)/3 = −1 A; I₃ = 4 − 1 = 3 A."
        ],
        finalAnswer: "I₁ = 4 A, I₂ = −1 A (töltődik!), I₃ = 3 A",
        trapNote: "A negatív I₂ előjel azt jelzi, hogy a 10 V-os forráson az áram a választott iránnyal ellentétesen (visszafelé) folyik!"
      },
      {
        prompt: "Gyakorló 7. (Szuperpozíció): U₀ = 12 V, I₀ = 6 A, R₁ = 3 Ω, R₂ = 2 Ω, R₃ = 6 Ω, R₄ = 6 Ω",
        solutionSteps: [
          "1. lépés (csak U₀ aktív, I₀ szakadás): R₂ + R₄ = 2 + 6 = 8 Ω van párhuzamosan R₃ = 6 Ω-mal → R_p = (6·8)/14 = 24/7 Ω. Főáram I₁' = 12 / (3 + 24/7) = 84/45 = 1,867 A → U₃' = 1,867 · 24/7 = 6,4 V → I₃' = 6,4/6 = 1,067 A (lefelé).",
          "2. lépés (csak I₀ = 6 A aktív, U₀ rövidzár): R₁ ∥ R₃ = 3 ∥ 6 = 2 Ω; ezzel sorban R₂ = 2 Ω → felső ág 4 Ω, párhuzamosan R₄ = 6 Ω-mal. Áramosztással az ágba jutó áram: I_ág = 6 · 6/(4+6) = 3,6 A (balra). R₁ és R₃ között megoszlik: I₃'' = 3,6 · 3/(3+6) = 1,2 A (lefelé).",
          "Összegzés: I₃ = 1,067 + 1,2 = 2,267 A (U₃ = I₃·R₃ = 13,6 V)."
        ],
        finalAnswer: "I₃ ≈ 2,27 A, U₃ = 13,6 V",
        trapNote: "Mindkét részáram lefelé mutat R₃-on, ezért összeadódnak!"
      }
    ]
  },
  // MÁGNESSÉG
  {
    id: "pt-05",
    order: 5,
    moduleId: "magnesseg",
    source: "2024.12.05 ZH · 5. & Gyak 4. & 2. ZH gyak 5/A",
    category: "Lorentz-erő vezetőre és körhurok mágneses tere",
    prompt: "Homogén mágneses térben lévő áramjárta vezetőre ható erő (F = B·I·l·sin α) és adott hosszúságú vezetőből hajlított körhurok középpontjában mérhető mágneses indukció (B = μ₀I/(2R)).",
    formulaUsed: "F = B·I·l·sin(α) · 2πR = l · B = μ₀·I / (2R)",
    blueprintSteps: [
      "Ellenőrizd a mértékegységeket: l méterben (30 cm = 0,30 m, 1 cm = 0,01 m), α fokban.",
      "Vezetőre ható erő: F = B · I · l · sin(α).",
      "Körhuroknál előbb 2πR = l → R = l/(2π), majd B = μ₀·I / (2R)."
    ],
    workedDrills: [
      {
        prompt: "2024 ZH 5.: l = 30 cm, I = 1 A, B = 0,5 T, α = 60° (a); majd körhurok középpontja (b)",
        solutionSteps: [
          "a) F = 0,5 T · 1 A · 0,30 m · sin(60°) = 0,15 · 0,866 = 0,130 N.",
          "b) Körhurok sugara: R = 0,30 / (2π) ≈ 0,04775 m.",
          "B_közép = (4π·10⁻⁷ · 1) / (2 · 0,04775) = 1,316·10⁻⁵ T ≈ 13,2 μT."
        ],
        finalAnswer: "a) F = 0,130 N; b) B = 13,2 μT",
        trapNote: "Ne felejtsd el l-ből kiszámolni R-et (sok hallgató tévesen 0,30 m-t ír a sugár helyére)!"
      },
      {
        prompt: "2. ZH gyak 5/A: B = 1 T, I = 1 A, l = 1 cm = 0,01 m, α = 30°",
        solutionSteps: [
          "F = 1 · 1 · 0,01 · sin(30°) = 0,01 · 0,5 = 0,005 N = 5 mN."
        ],
        finalAnswer: "F = 5 mN",
        trapNote: "sin(30°) = 0,5."
      }
    ]
  },
  {
    id: "pt-06",
    order: 6,
    moduleId: "magnesseg",
    source: "7. Mágnességtan feladatok · 5–7.",
    category: "Faraday indukció (változó B(t)) és ciklotron sugár",
    prompt: "Időben változó háromszögjel B(t) indukálta áram egy téglalap keretben (2×3 cm, R = 200 μΩ, B_max = 0,01 T, T/2 = 0,01 s) és elektron körpálya sugara.",
    formulaUsed: "ε = −dΦ/dt = −A·(dB/dt) · r = m_e·v / (e·B)",
    blueprintSteps: [
      "Számold ki a meredekséget dB/dt = ΔB/Δt.",
      "Szorozd meg A területtel (m²-ben!) → |ε|, majd I = |ε|/R.",
      "Elektron körpálya: q·v·B = m_e·v²/r → r = m_e·v / (e·B)."
    ],
    workedDrills: [
      {
        prompt: "Téglalap keret A = 6·10⁻⁴ m², R = 2·10⁻⁴ Ω, ΔB = 0,01 T / 0,01 s",
        solutionSteps: [
          "dB/dt = +1 T/s (0–0,01 s), −1 T/s (0,01–0,02 s).",
          "|ε| = 6·10⁻⁴ · 1 = 6·10⁻⁴ V.",
          "|I| = 6·10⁻⁴ / (2·10⁻⁴) = 3 A → ±3 A-es négyszögjel!"
        ],
        finalAnswer: "I(t) = ∓3 A szakaszonként konstans négyszögjel",
        trapNote: "cm² → m² átváltásnál a szorzó 10⁻⁴, nem 10⁻²!"
      }
    ]
  },
  // VÁLTAKOZÓ ÁRAM
  {
    id: "pt-07",
    order: 7,
    moduleId: "valtakozaram",
    source: "2. ZH gyak 5/B & Gyakorló 3. & 11. Gyak 3.",
    category: "Soros RC és RL váltakozó áramú hálózat",
    prompt: "230 V, 50 Hz hálózatra kötött soros RC (R = 80 Ω, |Z| = 100 Ω) vagy soros RL (R = 120 Ω, |Z| = 130 Ω) körök számítása.",
    formulaUsed: "|Z| = √(R² + X²) · X_C = 1/(ωC) · X_L = ωL · I = U/|Z| · cos φ = R/|Z|",
    blueprintSteps: [
      "Számold ki a reaktanciát: X = √(|Z|² − R²).",
      "ω = 2πf = 100π ≈ 314,16 rad/s segítségével számold ki C-t vagy L-et.",
      "I_eff = U_eff / |Z|, majd φ = arccos(R/|Z|)."
    ],
    workedDrills: [
      {
        prompt: "2. ZH gyak 5/B: Soros RC, R = 80 Ω, |Z| = 100 Ω, 230 V, 50 Hz",
        solutionSteps: [
          "X_C = √(100² − 80²) = 60 Ω.",
          "C = 1 / (2π·50 · 60) ≈ 53,05 μF.",
          "I_eff = 230 / 100 = 2,3 A.",
          "Fáziseltolódás: cos φ = 80/100 = 0,8 → φ = −36,87° (az áram siet a feszültséghez képest)."
        ],
        finalAnswer: "X_C = 60 Ω, C ≈ 53,1 μF, I_eff = 2,3 A, φ = −36,9°",
        trapNote: "RC-nél az áram siet (φ < 0 az impedanciában), RL-nél a feszültség siet (φ > 0)!"
      },
      {
        prompt: "11. Gyakorlás 3.: Soros RL, R = 120 Ω, |Z| = 130 Ω, 230 V, 50 Hz",
        solutionSteps: [
          "X_L = √(130² − 120²) = √2500 = 50 Ω.",
          "L = 50 / (2π·50) = 1 / (2π) ≈ 0,159 H.",
          "I_eff = 230 / 130 ≈ 1,77 A; φ = +arccos(120/130) ≈ +22,62°."
        ],
        finalAnswer: "X_L = 50 Ω, L ≈ 0,159 H, I_eff ≈ 1,77 A, φ ≈ +22,6°",
        trapNote: "50² + 120² = 130² (5–12–13 háromszög)."
      }
    ]
  },
  {
    id: "pt-08",
    order: 8,
    moduleId: "valtakozaram",
    source: "8. Váltóáram feladatok · 4., 7., 8.",
    category: "Kondenzátor csúcsárama és RC alul-/felüláteresztő szűrő",
    prompt: "C = 4,7 μF kondenzátor U₀ = 10 V, f = 1 kHz generátoron (4.); ill. RC alul- és felüláteresztő szűrő határfrekvenciája és fázistolása (7–8.).",
    formulaUsed: "I₀ = U₀ / X_C = ω·C·U₀ · f_h = 1 / (2π·R·C)",
    blueprintSteps: [
      "4. feladat: ω = 2π·1000 rad/s, I₀ = ω · C · U₀.",
      "Szűrőknél R = X_C adja f_h = 1/(2πRC)-t, ahol |U_ki/U_be| = 1/√2 ≈ 0,707."
    ],
    workedDrills: [
      {
        prompt: "C = 4,7 μF, f = 1 kHz, U₀ = 10 V",
        solutionSteps: [
          "ω = 2π·1000 ≈ 6283,2 rad/s.",
          "I₀ = 6283,2 · 4,7·10⁻⁶ · 10 ≈ 0,295 A = 295 mA."
        ],
        finalAnswer: "I₀ ≈ 0,295 A (295 mA)",
        trapNote: "Ha a kérdés csúcsértéket kér és U₀ csúcsérték van megadva, nem kell √2-vel szorozni/osztani!"
      }
    ]
  },
  // OPTIKA
  {
    id: "pt-09",
    order: 9,
    moduleId: "optika",
    source: "2024.12.05 ZH · 3. & Gyakorló 6. & 11. Gyak 6.",
    category: "Lencsekészítők képlete, leképezés és kromatikus aberráció",
    prompt: "Síkonvex (egyik oldal sík, másik R görbületű) gyűjtőlencse fókusztávolsága, képtávolság (1/f = 1/t + 1/k) és diszperziós eltérés számítása kék/vörös fényre.",
    formulaUsed: "1/f = (n − 1)·(1/R₁ + 1/R₂) · 1/f = 1/t + 1/k",
    blueprintSteps: [
      "Síkonvexnél R₁ = ∞ (1/R₁ = 0), tehát f = R / (n − 1).",
      "Leképezésnél 1/k = 1/f − 1/t.",
      "Más színre új f' → n' = 1 + R / f'."
    ],
    workedDrills: [
      {
        prompt: "2024 ZH 3.: n = 1,5, R = 20 cm, t = 50 cm; majd kék fénnyel Δf = −3 cm",
        solutionSteps: [
          "a) 1/f = (1,5 − 1)·(0 + 1/20) = 0,5/20 = 1/40 → f = 40 cm.",
          "b) 1/k = 1/40 − 1/50 = 1/200 → k = 200 cm (valódi kép).",
          "c) f_kék = 40 − 3 = 37 cm → n_kék = 1 + R/f_kék = 1 + 20/37 ≈ 1,541."
        ],
        finalAnswer: "a) f = 40 cm, b) k = 200 cm, c) n_kék ≈ 1,54",
        trapNote: "Kék fénnyel a lencse erősebben tör, ezért f rövidebb és n nagyobb!"
      },
      {
        prompt: "Gyakorló 6.: n = 1,6, R = 15 cm, k = 40 cm; n_kék = 1,64",
        solutionSteps: [
          "a) f = 15 / (1,6 − 1) = 25 cm.",
          "b) 1/t = 1/25 − 1/40 = (8 − 5)/200 = 3/200 → t = 66,67 cm.",
          "c) f_kék = 15 / (1,64 − 1) = 23,44 cm → Δf = −1,56 cm."
        ],
        finalAnswer: "a) f = 25 cm, b) t = 66,7 cm, c) Δf = −1,56 cm",
        trapNote: "Mindig ellenőrizd, hogy egy vagy két görbült felületű-e a lencse (bikonvexnél R₁ = R₂ = R, tehát kétszeres 2/R)!"
      }
    ]
  },
  {
    id: "pt-10",
    order: 10,
    moduleId: "optika",
    source: "9. Optika feladatok · 1., 2., 4., 5., 7., 8.",
    category: "Snellius–Descartes, párhuzamos eltolás, antireflexió és távcső-bővítő",
    prompt: "Vízfelszín fénytörése (n=1,33), 4 mm ablaküveg eltolása (45°), MgF₂ réteg vastagsága, Brewster-szög és lézernyaláb-bővítő lencsepár.",
    formulaUsed: "n₂/n₁ = sin α / sin β · d_min = λ₀/(4n) · tan α_B = n",
    blueprintSteps: [
      "Törésnél β = arcsin(sin α / n).",
      "Ablaküveg párhuzamos eltolás: Δx = d · sin(α − β) / cos(β).",
      "Nyalábbővítő: két konfokális lencse távolsága d = f₁ + f₂, nagyítás D₂/D₁ = f₂/f₁."
    ],
    workedDrills: [
      {
        prompt: "4 mm ablaküveg (n = 1,5), α = 45°; ill. 2 mm → 5 mm lézerbővítő",
        solutionSteps: [
          "Üveg eltolás: sin β = sin(45°)/1,5 = 0,4714 → β = 28,13°. Δx = 4 mm · sin(45° − 28,13°)/cos(28,13°) ≈ 1,32 mm.",
          "Lézernyaláb-bővítő: M = 5/2 = 2,5× → f₂ = 2,5·f₁ (pl. f₁ = 40 mm, f₂ = 100 mm), távolságuk d = f₁ + f₂ = 140 mm (Kepler-rendszer)."
        ],
        finalAnswer: "Δx ≈ 1,32 mm; konfokális lencsepár f₂/f₁ = 2,5, d = f₁+f₂",
        trapNote: "Nyalábbővítőnél a két lencse fókusza egybeesik (köztes valós fókuszpontban keresztezik egymást a sugarak)!"
      }
    ]
  },
  // FÉLVEZETŐK
  {
    id: "pt-11",
    order: 11,
    moduleId: "felvezetok",
    source: "2024.12.05 ZH · 4. & 2. ZH gyak 4. & Gyakorló 5.",
    category: "LED szalag és áramkorlátozó előtét-ellenállás méretezése",
    prompt: "Soros vagy párhuzamos LED-ek méretezése előtét-ellenállással: R, P_R, hatásfok η, és a LED színe a nyitófeszültségből.",
    formulaUsed: "R = (U_táp − U_LED) / I_össz · P_R = I²·R · η = U_LED / U_táp · E_f [eV] ≈ 1240 / λ [nm]",
    blueprintSteps: [
      "SOROS LED-ek: feszültség összeadódik (U_LED = N·U_f), áram változatlan (I_össz = I_LED).",
      "PÁRHUZAMOS LED-ek: feszültség marad U_f, áramok összeadódnak (I_össz = N·I_LED).",
      "R = (U_táp − U_LED) / I_össz; hatásfok η = (U_LED·I) / (U_táp·I) = U_LED / U_táp."
    ],
    workedDrills: [
      {
        prompt: "2. ZH gyak 4.: U = 24 V, 3 soros LED (U_f = 2,4 V, I = 240 mA)",
        solutionSteps: [
          "a) U_LED = 3 · 2,4 = 7,2 V → U_R = 24 − 7,2 = 16,8 V → R = 16,8 / 0,240 = 70 Ω.",
          "b) P_R = 0,24² · 70 = 4,032 W.",
          "c) η = 7,2 / 24 = 30%.",
          "d) U_f = 2,4 V → λ ≈ 1240 / 2,4 ≈ 517 nm (zöld színű fény)."
        ],
        finalAnswer: "a) 70 Ω, b) 4,03 W, c) 30%, d) ~517 nm (zöld)",
        trapNote: "Párhuzamos LED-eknél (Gyakorló 5: 4 párhuzamos LED, U = 9 V, U_f = 2 V, I = 20 mA) I_össz = 4·20 = 80 mA, R = (9−2)/0,08 = 87,5 Ω, η = 2/9 = 22,2%!"
      }
    ]
  },
  {
    id: "pt-12",
    order: 12,
    moduleId: "felvezetok",
    source: "10. Félvezető feladatok · 1., 5., 7.",
    category: "Shockley-egyenlet, Zener-limitálás és LED hullámhossz",
    prompt: "Ideális dióda nyitófeszültségének számolása (I = 100 mA, I₀ = 1 pA), Zener-limiter teljesítménye (U_be = 6 V, U_Z = 5,1 V, R = 1 Ω) és LED nyitófeszültség vs hullámhossz.",
    formulaUsed: "I_d = I₀·(exp(qU_d/(k_B·T)) − 1) · E_f = h·c / λ",
    blueprintSteps: [
      "Shockley átrendezése: U_d = (k_B·T/q) · ln(I/I₀ + 1), ahol T = 300 K-re k_B·T/q = 0,02585 V.",
      "Zenernél ha U_be > U_Z, a Zeneren max U_Z = 5,1 V esik, az áram I_max = (U₀ − U_Z)/R, P_max = U_Z·I_max.",
      "LED: λ = hc / E_f, ahol h = 4,1357·10⁻¹⁵ eVs a képletlapon!"
    ],
    workedDrills: [
      {
        prompt: "10. feladatsor 5. & 7.: Zener 6 V csúcs, U_Z = 5,1 V, R = 1 Ω; ill. 1,9 V és 450 nm LED",
        solutionSteps: [
          "Zener csúcsban: U_R = 6,0 − 5,1 = 0,9 V → I_max = 0,9 V / 1 Ω = 0,9 A → P_Z,max = 5,1 V · 0,9 A = 4,59 W.",
          "1,9 V LED: λ ≈ (4,1357·10⁻¹⁵ · 3·10⁸) / 1,9 ≈ 653 nm (vörös). 450 nm kék LED: E_f ≈ 2,76 eV → U_nyitó ≈ 2,75–3,0 V."
        ],
        finalAnswer: "P_Z,max = 4,59 W; 1,9 V → ~653 nm (vörös); 450 nm → ~2,76 V",
        trapNote: "A Zener-dióda teljesítménye az aktuális rajta eső feszültség (5,1 V) és áram (0,9 A) szorzata!"
      }
    ]
  }
];
