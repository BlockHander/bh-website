// The cytoskeleton model: every number the pages quote and the figure draws. Pure data and functions; each scene reads
// one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// ---------- 5.1 three filaments ----------
export const FIL = { run: 12 };
export const FILAMENTS = [
  { name: "filamento de actina", d: 7, sub: "actina, 42 kDa (unida a ATP)", polar: "sí (+ extremo con púas, − extremo puntiagudo)", motor: 'myosins' },
  { name: "filamento intermedio", d: 10, sub: "queratinas, vimentina, laminas …", polar: 'no', motor: 'none' },
  { name: "microtúbulo", d: 25, sub: "dímero de αβ-tubulina, 100 kDa (unido a GTP)", polar: "sí (+ y −)", motor: "cinesinas, dineínas" },
];
export const ACTIN_RISE = 2.75;                                     // nm per subunit along the filament (two strands)
export const ACTIN_PER_UM = 1000 / ACTIN_RISE;                      // ≈ 364
export const MT = { pf: 13, dimer: 8 };                             // protofilaments; nm per dimer
export const MT_PER_UM = MT.pf * 1000 / MT.dimer;                   // 1,625 dimers per µm

// ---------- 5.2 actin: critical concentrations and treadmilling (ATP-actin, Pollard 1986) ----------
export const ENDS = { plus: { kon: 11.6, koff: 1.4 }, minus: { kon: 1.3, koff: 0.8 } };   // µM⁻¹ s⁻¹, s⁻¹
export const rate = (end, c) => ENDS[end].kon * c - ENDS[end].koff;                     // subunits per second
export const cc = end => ENDS[end].koff / ENDS[end].kon;
export const CC_PLUS = cc('plus'), CC_MINUS = cc('minus');          // 0.12, 0.62 µM
// treadmilling: the plus end gains exactly what the minus end loses
export const C_TREAD = (ENDS.plus.koff + ENDS.minus.koff) / (ENDS.plus.kon + ENDS.minus.kon);   // ≈ 0.17 µM
export const FLUX = rate('plus', C_TREAD);                          // ≈ 0.58 subunits/s
export const TREAD = { run: 16, n: 22 };

// ---------- 5.3 microtubule dynamic instability (illustrative interphase rates) ----------
export const DYN = { run: 30, grow: 12, shrink: 20 };       // µm/min; µm
// a length record of one microtubule over a run: grow, catastrophe, shrink, rescue, grow, catastrophe, shrink to nothing
// lengths derived from the rates: growth for a fraction df of the run adds grow × df × run/60 µm
export const lengthAt = u => {
  const g = DYN.grow / 60 * DYN.run, s = DYN.shrink / 60 * DYN.run;   // µm per whole run
  const phases = [[0.3, g], [0.08, -s], [0.24, g], [0.26, -s], [0.12, 0]];
  let L = 0, t = 0;
  for (const [d, v] of phases) { if (u <= t + d) return Math.max(0, L + v * (u - t)); L = Math.max(0, L + v * d); t += d; }
  return Math.max(0, L);
};
export const growing = u => u < 0.3 || (u >= 0.38 && u < 0.62);
export const DIMERS_S = DYN.grow * 1000 / 60 / MT.dimer * MT.pf;    // dimers added per second while growing
export const DRUGS = [
  ["taxol (paclitaxel)", "se une a los microtúbulos e impide que se acorten", "cáncer de mama y de ovario"],
  ["colchicina, nocodazol", "se unen a la tubulina libre e impiden que se añada", "gota (colchicina); investigación"],
  ["vinblastina, vincristina", "detienen la polimerización", "leucemias, linfomas"],
  ['cytochalasin', "tapa los extremos más de la actina", 'research'],
  ['phalloidin', "se une a los filamentos de actina e impide que se acorten", "una toxina de la amanita mortal; un colorante"],
];

// ---------- 5.4 motor proteins ----------
export const KIN = { run: 8, step: 8, speed: 0.8, atpPerStep: 1 };   // nm, µm/s
export const STEPS_S = KIN.speed * 1000 / KIN.step;                 // 100 steps/s
export const AXON = { length: 1000, fast: 400, slow: 1 };            // mm; fast and slow axonal transport, mm/day
export const FAST_DAYS = AXON.length / AXON.fast;                   // 2.5 days
export const SLOW_YEARS = AXON.length / AXON.slow / 365;            // ≈ 2.7 years
export const kinStepAt = c => Math.floor(c / (KIN.run / 8));

// ---------- 5.5 cilia ----------
export const CIL = { run: 6, doublets: 9, central: 2, beat: 15 };    // beats per second, a typical airway cilium
export const CILIA_PER_CELL = 200;                                  // on an airway epithelial cell
