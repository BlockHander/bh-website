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
  ['metals', "hierro y acero (ferrosos); aluminio, cobre, titanio (no ferrosos); aleaciones de ellos", "una barra de acero"],
  ['polymers', "termoplásticos (PP, PET, ABS, PLA) y termoestables (epoxi, melamina, resina de poliéster)", "una pieza moldeada"],
  ['ceramics', "cerámica de barro, vidrio, alúmina, concreto: duros, rígidos, frágiles, resistentes al calor", "una taza"],
  ['composites', "dos materiales combinados: fibras en una matriz (CFRP, GFRP), concreto reforzado", "un laminado de fibra de carbono"],
  ['timbers', "maderas duras (roble, haya), maderas blandas (pino), tableros manufacturados (triplay, MDF)", "una tabla"],
  ['textiles', "fibras naturales (algodón, lana) y sintéticas (poliéster, nailon), tejidas o de punto", "una lámina tejida"],
  ['smart materials', "cambian una propiedad en respuesta a un estímulo: SMA, termocrómicos, piezoeléctricos", "un resorte de AMF"],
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
export const MODS = [['steel', 200], ['aluminum', 70], ['glass', 70], ['CFRP', 110], ["roble (a lo largo de la veta)", 12], ['PLA', 3.5], ['rubber', 0.05]];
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
export const HARD = [["Brinell", "una bola dura; el diámetro de la huella"], ["Vickers", "una pirámide de diamante; las diagonales de la huella"], ["Rockwell", "un cono o una bola; la profundidad de la huella"]];

// ---------- A3.1 thermal and electrical conductivity ----------
// [material, thermal conductivity k (W/m K), thermal diffusivity α (m²/s), electrical resistivity ρ (Ω m)]
export const COND = [['copper', 400, 1.11e-4, 1.7e-8], ['aluminum', 237, 9.7e-5, 2.7e-8], ['steel', 50, 1.3e-5, 1.4e-7], ['glass', 1.0, 3.4e-7, 1e12]];
export const MORE_K = [['PVC', 0.19], ["pino (a lo ancho de la veta)", 0.12], ["espuma de poliestireno", 0.035]];
export const HEAT_T = 60;                                        // s over the loop
export const front = (alpha, t) => 2 * Math.sqrt(alpha * t);     // m: how far heat has reached, roughly
export const PAN = { k: 237, A: 0.02, dT: 2, L: 0.005 };         // an aluminum pan base: W/m K, m², K, m
PAN.P = PAN.k * PAN.A * PAN.dT / PAN.L;
export const WIRE = { rho: 1.7e-8, L: 10, A: 1.5e-6 };           // a copper wire: Ω m, m, m²
WIRE.R = WIRE.rho * WIRE.L / WIRE.A;

// ---------- B3.1 the Ashby chart: Young's modulus against density, log scales ----------
// [name, class, ρ range (Mg/m³), E range (GPa)]
export const ASHBY = [
  ['steels', 'metals', [7.6, 8.1], [190, 215]], ["aleaciones de aluminio", 'metals', [2.6, 2.9], [68, 82]], ["aleaciones de titanio", 'metals', [4.4, 4.8], [100, 120]], ["aleaciones de cobre", 'metals', [8.3, 9.0], [110, 140]],
  ['CFRP', 'composites', [1.5, 1.6], [60, 150]], ['GFRP', 'composites', [1.75, 2.0], [15, 30]],
  ['alumina', 'ceramics', [3.8, 4.0], [340, 400]], ['glass', 'ceramics', [2.4, 2.6], [60, 75]], ['concrete', 'ceramics', [2.2, 2.6], [25, 40]],
  ["madera, a lo largo de la veta", 'natural', [0.4, 0.9], [8, 16]], ["madera, a lo ancho de la veta", 'natural', [0.4, 0.9], [0.5, 1.5]],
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
