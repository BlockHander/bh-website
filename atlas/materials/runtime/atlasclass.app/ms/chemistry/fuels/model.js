// Energy from fuels (IB Chemistry Reactivity 1.3): every number the pages quote and the figure draws. Pure data and
// functions; each scene of the figure reads one clock (seconds) through the helpers below. Enthalpies of combustion are
// the IB data booklet's (kJ/mol, 298 K); relative atomic masses its values too.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const frac = x => x - Math.floor(x);
// a run of n steps, `hold` seconds each with a `move`-second blend into the next: { i, j, u } (from step i to j, 0..1)
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}
// 0 → 1 over [a, b] of the run, and back to 0 over [c, d]
const upDown = (u, [a, b], [c, d]) => smooth((u - a) / (b - a)) * (1 - smooth((u - c) / (d - c)));

export const AR = { H: 1.01, C: 12.01, O: 16.00 };
export const mr = counts => Object.entries(counts).reduce((s, [el, n]) => s + AR[el] * n, 0);
export const M_CO2 = mr({ C: 1, O: 2 }), M_H2O = mr({ H: 2, O: 1 }), M_O2 = mr({ O: 2 });
export const DHC_CO = -283;                       // CO + ½O₂ → CO₂
export const DHC_C = -394;                        // C(graphite) + O₂ → CO₂

// ---------- the fuels: ΔHc in kJ/mol; density in g/cm³ (= kg/L) as stored: liquids at 25 °C, or liquefied ----------
export const FUELS = {
  h2: { name: "hidrogen", f: "H<sub>2</sub>", M: mr({ H: 2 }), dHc: -286, C: 0, rho: 0.0708, as: "cecair pada −253 °C" },
  ch4: { name: "metana", f: "CH<sub>4</sub>", M: mr({ C: 1, H: 4 }), dHc: -891, C: 1, rho: 0.423, as: "cecair (LNG) pada −162 °C" },
  oct: { name: "oktana", f: "C<sub>8</sub>H<sub>18</sub>", M: mr({ C: 8, H: 18 }), dHc: -5470, C: 8, rho: 0.703, as: 'liquid' },
  eth: { name: "etanol", f: "C<sub>2</sub>H<sub>5</sub>OH", M: mr({ C: 2, H: 6, O: 1 }), dHc: -1367, C: 2, rho: 0.789, as: 'liquid' },
  meoh: { name: "metanol", f: "CH<sub>3</sub>OH", M: mr({ C: 1, H: 4, O: 1 }), dHc: -726, C: 1, rho: 0.792, as: 'liquid' },
  c: { name: "karbon (arang batu)", f: 'C', M: AR.C, dHc: DHC_C, C: 1, rho: null, as: 'solid' },
};
export const specE = k => -FUELS[k].dHc / FUELS[k].M;                 // kJ/g = MJ/kg
export const densE = k => specE(k) * FUELS[k].rho;                    // MJ/kg × kg/L = MJ/L
export const co2PerMJ = k => FUELS[k].C * M_CO2 / (-FUELS[k].dHc / 1000);   // g of CO₂ per MJ released

// ---------- complete and incomplete combustion of methane, atom by atom ----------
export const BURN = { run: 10, go: [0.2, 0.5], back: [0.84, 0.97] };
export const burnU = c => upDown(frac(c / BURN.run), BURN.go, BURN.back);           // 0 reactants … 1 products
export const Q_CO = -FUELS.ch4.dHc + DHC_CO;                                         // kJ per mol CH₄ burned to CO (608)
export const Q_SOOT = -FUELS.ch4.dHc + DHC_C;                                         // … to C (497)

// ---------- how much oxygen: octane with x mol O₂ per mol; the O goes to H₂O first, then CO, then CO₂ ----------
export const OXY = { lo: 4.5, hi: 12.5, run: 14 };
export const oxyX = c => OXY.lo + (OXY.hi - OXY.lo) * (1 - Math.cos(TAU * c / OXY.run)) / 2;
const oLeft = x => Math.max(2 * x - 9, 0);                                           // O atoms left for the 8 C after 9 H₂O
export const soot = x => Math.max(8 - oLeft(x), 0);
export const co = x => { const o = oLeft(x); return o <= 8 ? o : Math.max(16 - o, 0); };
export const co2 = x => Math.max(oLeft(x) - 8, 0);
export const OCT_CO = 8.5;                                                           // mol O₂ per mol octane, all to CO

// ---------- fossil fuels: coal, crude oil (octane as its model), natural gas (methane) ----------
export const FOSSIL = [
  { key: 'c', name: "arang batu", model: 'carbon', HC: 0 },
  { key: 'oct', name: "minyak mentah", model: 'octane', HC: 18 / 8 },
  { key: 'ch4', name: "gas asli", model: 'methane', HC: 4 },
];
export const FOSS = { run: 12, grow: [0.08, 0.42], back: [0.86, 0.98] };
export const fossU = c => upDown(frac(c / FOSS.run), FOSS.grow, FOSS.back);
export const CO2_PRE = 280, CO2_2023 = 421.1;                                        // ppm: ice cores; Mauna Loa annual mean

// ---------- specific energy against energy density: the marker visits each fuel ----------
export const SCAT = ['h2', 'ch4', 'oct', 'eth', 'meoh'];
export const SCATS = { hold: 2.4, move: 1.0 };
export const scatAt = c => steps(c, SCAT.length, SCATS.hold, SCATS.move);
export const scatNow = c => { const { i, j, u } = scatAt(c); return SCAT[u < 0.5 ? i : j]; };

// ---------- biofuel: six carbons from the air, through glucose and ethanol, and back ----------
export const BIO = { run: 16, n: 6, ferm: 2 };              // C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂: two of the six leave early
// waypoints of the run for each carbon: air, plant, fermenter, burner, air
export const BIOT = { leave: 0.16, plant: 0.36, ferm: 0.54, burn: 0.74, home: 0.92 };
export const bioStage = c => { const u = frac(c / BIO.run); return u < BIOT.leave ? 0 : u < BIOT.plant ? 1 : u < BIOT.ferm ? 2 : u < BIOT.burn ? 3 : u < BIOT.home ? 4 : 0; };
export const BIO_STAGES = ["CO₂ di udara", "fotosintesis: 6 CO₂ → C₆H₁₂O₆", "penapaian: → 2 C₂H₅OH + 2 CO₂", "pembakaran: 2 C₂H₅OH → 4 CO₂", "kembali ke udara: 2 + 4 = 6 CO₂"];

// ---------- fuel cells: hydrogen above, methanol below; electrons round the circuit, H⁺ through the membrane ----------
export const CELL = { e: 4, h: 3, fuel: 5, out: 5 };         // seconds per trip
export const E_PER = { h2: 2, meoh: 6 };                      // electrons per molecule of fuel
export const F = 96485;                                       // C/mol
export const H2O_PER_KG_H2 = 1000 / FUELS.h2.M * M_H2O / 1000;   // kg of water per kg of hydrogen

// the still moment each scene shows a reader who asked for reduced motion
export const STILL = { burn: 6.5, oxy: 4.2, fossil: 6.0, energy: 6.9, bio: 9.6, cell: 2.3 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
