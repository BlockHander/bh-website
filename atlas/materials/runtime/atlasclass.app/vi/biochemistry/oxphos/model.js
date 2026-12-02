// Oxidative phosphorylation model: every number the pages quote and the figure draws. Pure functions of one clock
// (seconds); every loop closes on its run.
// Sources: standard reduction potentials and the per-glucose tally: Lehninger, Principles of Biochemistry (8th ed.),
// Tables 19-2 and 19-5; protons pumped (4, 4, 2), Δψ and ΔpH across the inner membrane, 8 c subunits in the
// mammalian rotor and 1 H⁺ to import each Pᵢ: Lehninger ch. 19.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };

export const F = 96.485;                  // kJ/(V·mol)
export const R = 8.314e-3, T = 310, RT = R * T;

// ---------- 6.1 the redox ladder ----------
// [couple, E°′ (V), carrier as drawn]
export const LADDER = [
  ['NAD⁺/NADH', -0.320, 'NADH'],
  ['Q/QH₂', 0.045, 'ubiquinone'],
  ["cyt c (Fe³⁺/Fe²⁺)", 0.254, "cytochrome c"],
  ['½O₂/H₂O', 0.816, 'oxygen'],
];
export const SUCC = 0.031;                                            // fumarate/succinate: enters at Q
export const dG = (n, e1, e2) => -n * F * (e2 - e1);                  // kJ/mol for n electrons from couple 1 to 2
export const dGtotal = dG(2, LADDER[0][1], LADDER[3][1]);             // −219.2 kJ/mol, NADH → O₂
export const LAD = { run: 8 };
export const ladderAt = c => { const t = frac(c / LAD.run) * 4; return Math.min(t, 3); };   // 0–3 down the rungs, then a hold

// ---------- 6.2 the chain ----------
// [complex, H⁺ pumped per 2 e⁻, inhibitor]
export const COMPLEX = [
  ["Phức hợp I", 4, 'rotenone'],
  ["Phức hợp II", 0, 'malonate'],
  ["Phức hợp III", 4, "antimycin A"],
  ["Phức hợp IV", 2, "cyanide, CO, azide"],
];
export const H_NADH = COMPLEX[0][1] + COMPLEX[2][1] + COMPLEX[3][1];  // 10
export const H_SUCC = COMPLEX[2][1] + COMPLEX[3][1];                  // 6
export const CHAIN = { run: 9 };
// the electron pair's path: 0 at NADH, 1 through I, 2 Q to III, 3 cyt c to IV, 4 onto O₂; then a hold
export const chainAt = c => Math.min(frac(c / CHAIN.run) * 5, 4);

// ---------- 6.3 the proton-motive force ----------
export const PMF = { dpsi: 0.15, dpH: 0.75 };                         // V; pH units, matrix more alkaline
export const dGchem = 2.303 * RT * PMF.dpH;                           // 4.4 kJ/mol
export const dGelec = F * PMF.dpsi;                                   // 14.5 kJ/mol
export const dGH = dGchem + dGelec;                                   // 18.9 kJ/mol per H⁺ moved out
export const captured = H_NADH * dGH;                                 // 189 kJ/mol stored per NADH
export const PMF_RUN = 4;

// ---------- 6.4 ATP synthase ----------
export const SYN = { c: 8, perTurn: 3, run: 9 };                      // c-ring subunits; ATP per 360°; s per turn
export const hPerATP = SYN.c / SYN.perTurn + 1;                        // 3.67: through the rotor, plus one for Pᵢ import
export const synAngle = c => TAU * frac(c / SYN.run);
export const ATP_CELL = 50;                                            // kJ/mol to make ATP in the cell (about)

// ---------- 6.5 the tally ----------
export const PO = { nadh: H_NADH / 4, fadh2: H_SUCC / 4 };             // 2.5 and 1.5, at 4 H⁺ per ATP
// per glucose, Lehninger Table 19-5: [source, ATP (malate–aspartate shuttle), ATP (glycerol 3-phosphate shuttle)]
export const TALLY = [
  ["đường phân: 2 ATP", 2, 2],
  ["đường phân: 2 NADH", 2 * PO.nadh, 2 * PO.fadh2],
  ["pyruvate DH: 2 NADH", 2 * PO.nadh, 2 * PO.nadh],
  ["chu trình: 2 GTP", 2, 2],
  ["chu trình: 6 NADH", 6 * PO.nadh, 6 * PO.nadh],
  ["chu trình: 2 FADH₂", 2 * PO.fadh2, 2 * PO.fadh2],
];
export const total = col => TALLY.reduce((a, r) => a + r[col], 0);    // 32 and 30
export const TAL = { dt: 1.2, hold: 2.8 };
export const TAL_RUN = TALLY.length * TAL.dt + TAL.hold;
export const talShown = c => (c % TAL_RUN) / TAL.dt;                   // 0–6, then held at 6+
