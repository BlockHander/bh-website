// Materials: every number the pages quote and the figure draws. Property values are typical room-temperature figures
// from materials handbooks and Ashby's charts (rounded, for teaching; real grades vary widely); worked examples are
// computed here from them. Embodied energies and prices are rough, typical values (hypothetical where stated).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const r0 = x => Math.round(x).toString();
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };

export const RUN = { classes: 21, plastics: 16, sma: 16, strength: 16, stiff: 12, tough: 16, conduct: 16, ashby: 16, tubes: 16, impact: 18 };
export const STILL = { classes: 4, plastics: 6, sma: 9, strength: 9, stiff: 3, tough: 9, conduct: 10, ashby: 6, tubes: 5, impact: 13 };
export const T = (s, k) => (s.reduced ? STILL[k] : frac(s.c / RUN[k]) * RUN[k]);
export const U = (s, k) => T(s, k) / RUN[k];
export const cycle = (s, k, n) => { const x = U(s, k) * n; return { k: Math.min(Math.floor(x), n - 1), u: frac(x) }; };

// ---------- A3.1 the classes ----------
export const CLASSES = [
  ['metals', "鐵與鋼（黑色金屬）；鋁、銅、鈦（有色金屬）；它們的合金", "一根鋼棒"],
  ['polymers', "熱塑性塑膠（PP、PET、ABS、PLA）與熱固性塑膠（環氧樹脂、三聚氰胺、聚酯樹脂）", "一個模塑零件"],
  ['ceramics', "陶器、玻璃、氧化鋁、混凝土：硬、剛、脆、耐熱", "一個馬克杯"],
  ['composites', "兩種材料的組合：基體中的纖維（CFRP、GFRP）、鋼筋混凝土", "一塊碳纖維層合板"],
  ['timbers', "硬木（橡木、山毛櫸）、軟木（松木）、人造板（膠合板、MDF）", "一塊木板"],
  ['textiles', "天然纖維（棉、毛）與合成纖維（滌綸、尼龍），梭織或針織", "一張編織片"],
  ['smart materials', "對刺激做出反應而改變性質：SMA、熱致變色、壓電", "一根形狀記憶合金彈簧"],
];

// ---------- A3.1 thermoplastic and thermoset: the figure's temperature over the loop ----------
export const TEMP = { room: 20, hot: 180 };                     // °C
export const tempAt = u => TEMP.room + (TEMP.hot - TEMP.room) * (1 - Math.cos(2 * Math.PI * u)) / 2;
// the shape-memory spring: cold and squashed, heated past its transition, it springs back
export const SMA = { af: 70 };                                  // °C, a nitinol's austenite finish temperature (typical)
export const smaAt = u => ({ squash: smooth(0.06, 0.24, u) * (1 - smooth(0.4, 0.55, u)), heat: smooth(0.32, 0.42, u) * (1 - smooth(0.72, 0.9, u)), load: smooth(0.04, 0.12, u) * (1 - smooth(0.26, 0.3, u)) });

// ---------- A3.1 density ----------
export const DENS = { a: 50, b: 40, c: 20, m: 108 };            // mm, g: an aluminum block
DENS.V = DENS.a * DENS.b * DENS.c / 1000;                       // cm³
DENS.rho = DENS.m / DENS.V;                                     // g/cm³
// ---------- A3.1 strength: stress = F/A; concrete, strong in compression, weak in tension ----------
export const ROD = { d: 10, F: 8000 };                          // mm, N: an aluminum rod in tension
ROD.A = Math.PI * ROD.d ** 2 / 4; ROD.sigma = ROD.F / ROD.A;
export const CONC = { comp: 30, tens: 3, d: 100 };              // MPa, MPa, mm: a concrete cylinder and bar of 100 mm diameter
CONC.A = Math.PI * CONC.d ** 2 / 4;
CONC.Fc = CONC.comp * CONC.A / 1000; CONC.Ft = CONC.tens * CONC.A / 1000;   // kN to break
// the figure's load over the loop, as a fraction of the compressive failure load
export const loadAt = u => smooth(0.05, 0.75, u) * (1 - smooth(0.88, 0.98, u));

// ---------- A3.1 stiffness: Young's modulus E = σ/ε ----------
export const STIFF = { L: 2000, dL: 0.5, sigma: 50 };            // mm, mm, MPa: a steel tie
STIFF.eps = STIFF.dL / STIFF.L; STIFF.E = STIFF.sigma / STIFF.eps / 1000;   // GPa
export const MODS = [['steel', 200], ['aluminum', 70], ['glass', 70], ['CFRP', 110], ["橡木（順紋）", 12], ['PLA', 3.5], ['rubber', 0.05]];
export const ELINES = [['steel', 200], ['CFRP', 110], ['aluminum', 70]];
export const SIG = 140;                                          // MPa on the three bars

// ---------- A3.1 toughness and ductility: two hypothetical curves, a ductile metal and a brittle ceramic ----------
export const DUCT = { E: 200e3, sy: 250, su: 400, eu: 0.20, ef: 0.30 };   // MPa, strains
export const ductile = e => { const ey = DUCT.sy / DUCT.E; if (e <= ey) return DUCT.E * e; if (e <= DUCT.eu) return DUCT.sy + (DUCT.su - DUCT.sy) * Math.sin(Math.PI / 2 * (e - ey) / (DUCT.eu - ey)); return DUCT.su - 80 * ((e - DUCT.eu) / (DUCT.ef - DUCT.eu)) ** 2; };
export const BRIT = { E: 380e3, sf: 300 };
BRIT.ef = BRIT.sf / BRIT.E;
export const area = (fn, a, b, n = 4000) => { let s = 0; for (let i = 0; i < n; i++) s += fn(a + (b - a) * (i + 0.5) / n); return s * (b - a) / n; };
export const TOUGH_D = area(ductile, 0, DUCT.ef);                // MJ/m³
export const TOUGH_B = BRIT.sf * BRIT.ef / 2;
export const PCT_EL = DUCT.ef * 100;
export const HARD = [["布氏硬度", "一個硬球；壓痕的直徑"], ["維氏硬度", "一個金剛石角錐；壓痕的對角線"], ["Rockwell", "一個圓錐或球；壓痕的深度"]];

// ---------- A3.1 thermal and electrical conductivity ----------
// [material, thermal conductivity k (W/m K), thermal diffusivity α (m²/s), electrical resistivity ρ (Ω m)]
export const COND = [['copper', 400, 1.11e-4, 1.7e-8], ['aluminum', 237, 9.7e-5, 2.7e-8], ['steel', 50, 1.3e-5, 1.4e-7], ['glass', 1.0, 3.4e-7, 1e12]];
export const MORE_K = [['PVC', 0.19], ["松木（橫紋）", 0.12], ["聚苯乙烯泡沫", 0.035]];
export const HEAT_T = 60;                                        // s over the loop
export const front = (alpha, t) => 2 * Math.sqrt(alpha * t);     // m: how far heat has reached, roughly
export const PAN = { k: 237, A: 0.02, dT: 2, L: 0.005 };         // an aluminum pan base: W/m K, m², K, m
PAN.P = PAN.k * PAN.A * PAN.dT / PAN.L;
export const WIRE = { rho: 1.7e-8, L: 10, A: 1.5e-6 };           // a copper wire: Ω m, m, m²
WIRE.R = WIRE.rho * WIRE.L / WIRE.A;

// ---------- B3.1 the Ashby chart: Young's modulus against density, log scales ----------
// [name, class, ρ range (Mg/m³), E range (GPa)]
export const ASHBY = [
  ['steels', 'metals', [7.6, 8.1], [190, 215]], ["鋁合金", 'metals', [2.6, 2.9], [68, 82]], ["鈦合金", 'metals', [4.4, 4.8], [100, 120]], ["銅合金", 'metals', [8.3, 9.0], [110, 140]],
  ['CFRP', 'composites', [1.5, 1.6], [60, 150]], ['GFRP', 'composites', [1.75, 2.0], [15, 30]],
  ['alumina', 'ceramics', [3.8, 4.0], [340, 400]], ['glass', 'ceramics', [2.4, 2.6], [60, 75]], ['concrete', 'ceramics', [2.2, 2.6], [25, 40]],
  ["木材，順紋", 'natural', [0.4, 0.9], [8, 16]], ["木材，橫紋", 'natural', [0.4, 0.9], [0.5, 1.5]],
  ['polymers', 'polymers', [0.9, 1.5], [0.8, 4]], ['elastomers', 'polymers', [0.9, 1.3], [0.001, 0.05]], ['foams', 'foams', [0.02, 0.3], [0.001, 0.3]],
];
export const gm = ([a, b]) => Math.sqrt(a * b);                   // a range's geometric middle
// specific stiffness E/ρ, from the middles (GPa per Mg/m³ = MJ/kg)
export const specific = row => gm(row[3]) / gm(row[2]);
export const GUIDE = { lo: 5, hi: 60 };                           // the guideline E/ρ = c sweeps from lo to hi
export const guideAt = u => GUIDE.lo * (GUIDE.hi / GUIDE.lo) ** ((1 - Math.cos(2 * Math.PI * u)) / 2);

// ---------- B3.1 three tubes of equal bending stiffness: same diameter, the wall thickened as E falls ----------
export const TUBE = { D: 30, L: 0.6, t0: 1.0 };                   // mm, m, mm (the steel tube's wall)
export const TUBES = [['steel', 7800, 200, 25, 1.0], ['aluminum', 2700, 70, 200, 2.5], ['CFRP', 1600, 110, 250, 40]].map(([n, rho, E, ee, cost]) => {
  const t = TUBE.t0 * 200 / E, m = rho * Math.PI * (TUBE.D / 1000) * (t / 1000) * TUBE.L;   // thin wall: EI ∝ E t, so t ∝ 1/E
  return { n, rho, E, ee, cost, t, m, energy: m * ee, price: m * cost };
});
// cost ($/kg) and embodied energy (MJ/kg, primary production) are rough typical values
