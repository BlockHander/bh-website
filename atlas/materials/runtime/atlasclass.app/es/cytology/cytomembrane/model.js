// Membranes and potentials model: every number the pages quote and the figure draws. Pure data and functions; each
// scene reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// ---------- 2.1 the bilayer: lateral diffusion ----------
export const BI = { run: 24, D: 1, thick: 5 };                    // D in µm²/s (a phospholipid), thickness in nm
export const rms = (D, t) => Math.sqrt(4 * D * t);                // root-mean-square distance in a plane, µm
export const timeFor = (D, r) => r * r / (4 * D);                 // s to wander r µm
export const RMS_1S = rms(BI.D, 1);                               // 2 µm
export const CELL_CROSS = timeFor(BI.D, 20);                      // 100 s to wander across a 20 µm cell
export const LIPIDS = [
  ['phosphatidylcholine', "sobre todo en la capa externa", 'neutral'],
  ['sphingomyelin', "capa externa", 'neutral'],
  ['phosphatidylethanolamine', "sobre todo en la capa interna", 'neutral'],
  ['phosphatidylserine', "capa interna", 'negative'],
  ['cholesterol', "ambas capas", "la rigidiza; aproximadamente uno por fosfolípido en la membrana plasmática"],
];

// ---------- 2.2 membrane proteins: a helix's length, and a hydropathy plot ----------
export const HELIX = { rise: 0.15, core: 3 };                     // nm per residue along an α helix; hydrophobic core, nm
export const RESIDUES = HELIX.core / HELIX.rise;                  // 20 residues span the core
// a hypothetical 120-residue protein's hydropathy (Kyte–Doolittle style, averaged over a 19-residue window): one
// stretch of hydrophobic residues near 45–65 stands out above the threshold
export const HYD = { n: 120, threshold: 1.6, window: 19 };
export const hydro = i => -0.9 + 3.1 * Math.exp(-(((i - 55) / 10) ** 4)) + 0.55 * Math.sin(i / 5.3) * Math.cos(i / 11);
export const PROT = { run: 12 };

// ---------- 2.3 the gradients, and the Na⁺/K⁺ pump ----------
// typical mammalian concentrations, mM (Alberts, Essential Cell Biology, table 12-1)
export const IONS = {
  'K⁺': { z: 1, out: 5, in: 140 },
  'Na⁺': { z: 1, out: 145, in: 12 },
  'Cl⁻': { z: -1, out: 110, in: 10 },
  'Ca²⁺': { z: 2, out: 2, in: 0.0001 },
};
export const PUMP = { run: 8, na: 3, k: 2, atp: 1, share: "alrededor de 30%" };
export const pumpCycles = c => Math.floor(c / PUMP.run);
const STEPS = ["3 Na⁺ se unen desde el interior", "el ATP fosforila la bomba", "se abre hacia afuera: salen 3 Na⁺", "se unen 2 K⁺ desde el exterior", "el fosfato se desprende", "se abre hacia adentro: entran 2 K⁺"];
export const pumpStage = c => Math.min(5, Math.floor(phase(c, PUMP.run) * 6));
export const pumpStep = c => STEPS[pumpStage(c)];
export const NET_CHARGE = PUMP.na - PUMP.k;                       // +1 out per cycle: the pump is electrogenic

// ---------- 2.4 the Nernst potential ----------
export const R = 8.314462618, F = 96485.33212, T = 310.15;        // body temperature
export const SLOPE = 1000 * R * T * Math.LN10 / F;                // 61.5 mV per tenfold, for z = 1
export const nernst = (out, inn, z = 1) => SLOPE / z * Math.log10(out / inn);
export const E = Object.fromEntries(Object.entries(IONS).map(([k, v]) => [k, nernst(v.out, v.in, v.z)]));
export const EK = E['K⁺'], ENA = E['Na⁺'];
// how few ions it takes: charge on a 10 µm-radius cell's membrane (1 µF/cm²) at −70 mV, against the K⁺ it holds
export const CAP = 1e-6, CELL_R = 10e-4, NA_AV = 6.02214076e23;   // F/cm², cm
export const AREA = 4 * Math.PI * CELL_R ** 2, VOL_L = 4 / 3 * Math.PI * CELL_R ** 3 / 1000;
export const IONS_MOVED = CAP * AREA * 0.07 / F * NA_AV;          // ≈ 5.5 million
export const K_HELD = IONS['K⁺'].in / 1000 * VOL_L * NA_AV;       // ≈ 3.5 × 10¹¹
export const NERN = { run: 14 };
// the K⁺ ratio out:in swept from 1:1 to 1:100 and back on a log scale, and the potential that balances it
export const ratioAt = c => 10 ** (-2 * (1 - Math.cos(2 * Math.PI * phase(c, NERN.run))) / 2);

// ---------- 2.5 the resting potential: Goldman–Hodgkin–Katz ----------
export const P = { K: 1, Na: 0.04, Cl: 0.45 };
export const ghk = (pNa, p = P, I = IONS) => {
  const K = I['K⁺'], N = I['Na⁺'], C = I['Cl⁻'];
  return SLOPE * Math.log10((p.K * K.out + pNa * N.out + p.Cl * C.in) / (p.K * K.in + pNa * N.in + p.Cl * C.out));
};
export const VREST = ghk(P.Na);                                   // ≈ −67 mV
export const VPEAK = ghk(20);                                     // PNa 20 × PK, as at an action potential's peak
export const GHK = { run: 16 };
// PNa/PK on a log scale, 0.01 → 100 and back
export const pNaAt = c => 10 ** (-2 + 4 * (1 - Math.cos(2 * Math.PI * phase(c, GHK.run))) / 2);

// ---------- 2.6 a channel: one channel's current ----------
export const CH = { run: 12, g: 20e-12, V: -0.04, e: 1.602176634e-19 }; // 20 pS, held at −40 mV
export const DRIVE = CH.V - EK / 1000;                            // V − E_K
export const I1 = CH.g * DRIVE;                                   // ≈ 1 pA
export const PER_S = I1 / CH.e;                                   // ≈ 6 million ions a second
// the hypothetical record: open intervals within each run (fractions of the run)
export const OPEN = [[0.08, 0.19], [0.27, 0.3], [0.42, 0.63], [0.75, 0.79], [0.84, 0.95]];
export const isOpen = u => OPEN.some(([a, b]) => u >= a && u < b);
export const P_OPEN = OPEN.reduce((s, [a, b]) => s + b - a, 0);
