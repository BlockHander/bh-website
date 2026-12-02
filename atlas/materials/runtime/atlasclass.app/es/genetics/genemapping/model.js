// Linkage and mapping model: every number the pages quote and the figure draws. Pure data and functions; each scene
// reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const FADE = 0.92;
export const loopScale = u => u < FADE ? 1 : u < (1 + FADE) / 2 ? 1 - ease((u - FADE) / ((1 - FADE) / 2)) : ease((u - (1 + FADE) / 2) / ((1 - FADE) / 2));
export const resetting = u => u >= (1 + FADE) / 2;
export const filled = (u, tm, n) => { const pu = resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };

// ---------- 2.1 X linkage: Morgan's white-eyed flies, a white-eyed female × a red-eyed male ----------
export const XL = { run: 10, start: 0.06, step: 0.13, dur: 0.12 };
export const XL_EGGS = ['w', 'w'];                 // Xʷ Xʷ: both eggs carry Xʷ
export const XL_SPERM = ['+', 'Y'];                // X⁺ or Y
// each offspring: its sex chromosomes and eye color
export const xlKid = (e, s) => s === 'Y' ? { sex: 'son', red: e === '+', g: `X<sup>${e}</sup>Y` } : { sex: 'daughter', red: e === '+' || s === '+', g: `X<sup>${s}</sup>X<sup>${e}</sup>` };
export const XL_GRID = XL_EGGS.map(e => XL_SPERM.map(s => xlKid(e, s)));
export const MORGAN = { year: 1910 };

// ---------- 2.2 linkage: a testcross of a fly that got A B from one parent and a b from the other ----------
// the figure: one crossover per meiosis, along a chromosome from −3 to 3; genes A and B, recombinant if it falls between
export const LINK = { run: 14.4, events: 12, x0: -3, x1: 3, A: -1.5, B: -0.48 };
export const XO = [-2.4, 1.1, -0.9, 2.6, 0.3, -2.0, 1.8, -1.2, 0.7, 2.2, -0.2, 1.5];
export const between = x => x > LINK.A && x < LINK.B;
export const linkEvent = c => { const t = phase(c, LINK.run) * LINK.events; return [Math.floor(t), t % 1]; };
export const tally = c => { const [ev, t] = linkEvent(c), done = XO.slice(0, ev + (t > 0.6 ? 1 : 0)); return [done.filter(x => !between(x)).length, done.filter(between).length]; };
// a hypothetical testcross: A B / a b × a b / a b
export const TC = [["<i>A B</i>", 965, 'parental'], ["<i>a b</i>", 944, 'parental'], ["<i>A b</i>", 206, 'recombinant'], ["<i>a B</i>", 185, 'recombinant']];
export const TC_N = TC.reduce((s, r) => s + r[1], 0);                                      // 2300
export const TC_REC = TC.filter(r => r[2] === 'recombinant').reduce((s, r) => s + r[1], 0);  // 391
export const RF = TC_REC / TC_N;                                                             // 0.17: 17 cM

// ---------- 2.3 a three-point testcross: the heterozygote got A C B from one parent and a c b from the other ----------
// written gene by gene in the order a, b, c (as a lab would list them); the true order on the chromosome is A–C–B
export const THREE = { run: 16, order: ['A', 'C', 'B'] };
export const TP = [
  { g: "A B C", n: 405, k: 'parental' }, { g: "a b c", n: 395, k: 'parental' },
  { g: "a B C", n: 52, k: "entrecruzamiento sencillo, A–C" }, { g: "A b c", n: 48, k: "entrecruzamiento sencillo, A–C" },
  { g: "A b C", n: 46, k: "entrecruzamiento sencillo, C–B" }, { g: "a B c", n: 44, k: "entrecruzamiento sencillo, C–B" },
  { g: "A B c", n: 6, k: "doble entrecruzamiento" }, { g: "a b C", n: 4, k: "doble entrecruzamiento" },
];
export const TP_N = TP.reduce((s, r) => s + r.n, 0);                                            // 1000
const sum = k => TP.filter(r => r.k === k).reduce((s, r) => s + r.n, 0);
export const SCO1 = sum("entrecruzamiento sencillo, A–C"), SCO2 = sum("entrecruzamiento sencillo, C–B"), DCO = sum("doble entrecruzamiento");
export const D_AC = 100 * (SCO1 + DCO) / TP_N, D_CB = 100 * (SCO2 + DCO) / TP_N;                // 11, 10 cM
export const D_AB = D_AC + D_CB;                                                                 // 21 cM
export const RF_AB = 100 * (SCO1 + SCO2) / TP_N;                                                 // 19%: the double crossovers hide
export const EXP_DCO = (D_AC / 100) * (D_CB / 100) * TP_N;                                       // 11
export const COC = DCO / EXP_DCO, INTERF = 1 - COC;                                              // 0.909, 0.091
// which class the figure is showing: the loop walks through the four kinds of meiosis
export const KINDS = ['parental', "entrecruzamiento sencillo, A–C", "entrecruzamiento sencillo, C–B", "doble entrecruzamiento"];
export const kindAt = c => Math.floor(phase(c, THREE.run) * KINDS.length);
// where a meiosis of each kind crosses over, along the chromosome (A at −2, C at 0.2, B at 2.4)
export const LOCI = { A: -2, C: 0.2, B: 2.4 };
export const CUTS = [[], [-0.9], [1.3], [-0.9, 1.3]];

// ---------- 2.4 the 50% ceiling: Haldane's mapping function ----------
export const HAL = { run: 14, dmax: 1.5 };
export const rOfD = d => 0.5 * (1 - Math.exp(-2 * d));          // d in Morgans → recombination frequency
export const dOfR = r => -0.5 * Math.log(1 - 2 * r);
export const HAL_R = 0.3, HAL_D = dOfR(HAL_R);                  // 30% recombination → 45.8 cM
export const halD = c => HAL.dmax * (1 - Math.cos(2 * Math.PI * phase(c, HAL.run))) / 2;

// ---------- 2.5 LOD scores ----------
export const LOD = { run: 12, n: 10, k: 1, theta: 0.1, sig: 3 };
export const lod = (th, n = LOD.n, k = LOD.k) => th <= 0 ? (k ? -Infinity : n * Math.log10(2)) : Math.log10(th ** k * (1 - th) ** (n - k) / 0.5 ** n);
export const LOD_MAX = lod(LOD.theta);                          // 1.60
export const lodTh = c => 0.01 + 0.48 * (1 - Math.cos(2 * Math.PI * phase(c, LOD.run))) / 2;
