// Cell communication and the cell cycle model: every number the pages quote and the figure draws. Pure functions;
// each scene of the figure reads one clock (seconds) through its own loop, and a reader with reduced motion sees
// each scene's chosen still moment instead.
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));                    // 0 before a, 1 after b, linear between
export const smooth = (t, a, b) => { const u = ramp(t, a, b); return u * u * (3 - 2 * u); };
// a scene's local time: the clock modulo its loop, or its still moment
export const local = (s, S) => s.reduced ? S.still : ((s.c % S.run) + S.run) % S.run;

// ---------- 4.1 three distances: contact, local, long-distance ----------
export const COMM = { run: 6, still: 3.2 };

// ---------- 4.2 reception: a ligand meets its receptor ----------
// membrane receptor (water-soluble ligand) and intracellular receptor (a steroid that crosses the membrane)
export const RECV = { run: 9, still: 4.2, bind: [1.2, 2.2], leave: [6.8, 7.8] };
export const recvBound = t => smooth(t, ...RECV.bind) * (1 - smooth(t, ...RECV.leave));

// ---------- 4.3 the cascade: GPCR → G protein → adenylyl cyclase → cAMP → kinases → targets ----------
export const PATH = {
  run: 11, still: 8.4,
  bind: [0.4, 1.4],          // the ligand docks
  gprot: [1.4, 2.4],         // the G protein swaps GDP for GTP and slides to adenylyl cyclase
  camp: [2.4, 3.6],          // cAMP pours out
  tiers: [[3.6, 4.4], [4.4, 5.2], [5.2, 6.0], [6.0, 6.8]],   // kinase 1, kinases 2, kinases 3, targets: phosphorylated in turn
  off: [8.8, 10.4],          // the ligand leaves, phosphatases strip the phosphates, cAMP is broken down
  branch: 3,                 // each kinase in the figure activates three of the next
};
export const TIER_N = [1, 3, 9, 27];                                           // proteins per tier in the figure
export const pathOn = t => 1 - smooth(t, ...PATH.off);
export const tierOn = (t, k) => smooth(t, ...PATH.tiers[k]) * pathOn(t);
export const campOn = t => smooth(t, ...PATH.camp) * pathOn(t);
// a worked amplification: one epinephrine-bound receptor, and how many of each molecule each step makes
export const AMP = { gPerR: 10, campPerAC: 100, pkaPerCamp: 0.5, phkPerPKA: 10, phPerPhk: 10, g1pPerPh: 100 };
export const AMP_STEPS = (() => {
  const g = AMP.gPerR, camp = g * AMP.campPerAC, pka = camp * AMP.pkaPerCamp, phk = pka * AMP.phkPerPKA, ph = phk * AMP.phPerPhk, g1p = ph * AMP.g1pPerPh;
  return [["thụ thể gắn epinephrine", 1], ["các protein G hoạt động, mỗi protein bật một adenylyl cyclase", g], ['cAMP', camp], ["protein kinase A hoạt động", pka], ["phosphorylase kinase hoạt động", phk], ["glycogen phosphorylase hoạt động", ph], ["glucose 1-phosphate được cắt ra từ glycogen", g1p]];
})();
export const AMP_TOTAL = AMP_STEPS[AMP_STEPS.length - 1][1];

// ---------- 4.3 changed pathways: normal, receptor blocked, relay stuck on ----------
export const CHANGE = { run: 8, still: 2.6, on: [0.8, 1.3], off: [4.2, 4.8] };
export const ligandIn = t => smooth(t, ...CHANGE.on) * (1 - smooth(t, ...CHANGE.off));
export const CASES = [
  { key: 'normal', name: 'normal', relay: t => ligandIn(t) },
  { key: 'blocked', name: "thụ thể bị chặn", relay: () => 0 },
  { key: 'stuck', name: "chuỗi truyền tin bị kẹt ở trạng thái bật", relay: () => 1 },
];
// the response (say, a gene's product) follows the relay with a lag: dr/dt = (relay − r)/τ, solved over one loop
export const RESP_TAU = 0.9;
export function response(relay, t, dt = 0.02) {
  let r = relay(0) > 0.5 ? 1 : 0;                       // start at the case's own steady state
  for (let u = 0; u < t; u += dt) r += (relay(u) - r) * dt / RESP_TAU;
  return r;
}

// ---------- 4.4 negative feedback: blood glucose after a meal (mg/dL), insulin (µU/mL), minutes ----------
export const GLU = { set: 90, lo: 70, hi: 110, A: 170, t1: 45, t2: 20, ins0: 8, B: 240, i1: 50, i2: 25, end: 180, ts: [0, 30, 60, 90, 120, 180], run: 12, still: 0.32 };
export const glucose = t => GLU.set + GLU.A * (Math.exp(-t / GLU.t1) - Math.exp(-t / GLU.t2));
export const insulin = t => GLU.ins0 + GLU.B * (Math.exp(-t / GLU.i1) - Math.exp(-t / GLU.i2));
// without insulin (type 1 diabetes): starts high, rises higher, falls only slowly through the kidneys
export const DIAB = { base: 140, A: 140, t1: 160, t2: 30 };
export const diabetic = t => DIAB.base + DIAB.A * (Math.exp(-t / DIAB.t1) - Math.exp(-t / DIAB.t2));
export const GLU_PEAK_T = Math.log(GLU.t1 / GLU.t2) * GLU.t1 * GLU.t2 / (GLU.t1 - GLU.t2);
export const GLU_ROWS = GLU.ts.map(t => [t, Math.round(glucose(t)), Math.round(insulin(t))]);
export const gluT = s => s.reduced ? GLU.still * GLU.end : GLU.end * Math.min((s.c % GLU.run) / (GLU.run - 1.5), 1);

// ---------- 4.4 positive feedback: labour, stretch → oxytocin → stronger contraction ----------
export const POS = { gain: 1.45, n: 5, per: 1.6, rest: 2, a0: 0.55, o0: 0.35, still: 6.2 };
POS.run = POS.n * POS.per + POS.rest;
export const posT = s => s.reduced ? POS.still : s.c % POS.run;
const birth = POS.n * POS.per;                                                 // the last contraction ends: birth
export const oxy = t => t < birth ? POS.o0 * POS.gain ** (t / POS.per) : POS.o0 * POS.gain ** POS.n * Math.exp(-(t - birth) / 0.5);
export const contraction = t => {
  if (t >= birth) return 0;
  const k = Math.floor(t / POS.per), u = (t - k * POS.per) / POS.per;
  return POS.a0 * POS.gain ** k * Math.sin(Math.PI * Math.min(u / 0.6, 1)) ** 2;
};
export const pulseNo = t => Math.min(Math.floor(t / POS.per) + 1, POS.n);

// ---------- 4.5 the cell cycle: a human cell in culture, hours ----------
export const PHASES = [
  { key: 'g1', name: "G<sub>1</sub>", plain: 'G1', h: 11, what: "sinh trưởng; tế bào tạo protein và bào quan" },
  { key: 's', name: 'S', plain: 'S', h: 8, what: "tổng hợp DNA: mọi nhiễm sắc thể được nhân đôi" },
  { key: 'g2', name: "G<sub>2</sub>", plain: 'G2', h: 4, what: "tiếp tục sinh trưởng; tế bào chuẩn bị phân chia" },
  { key: 'm', name: 'M', plain: 'M', h: 1, what: "nguyên phân, rồi phân chia tế bào chất" },
];
export const CYCLE_H = PHASES.reduce((s, p) => s + p.h, 0);                    // 24 h
export const START = PHASES.map((p, i) => PHASES.slice(0, i).reduce((s, q) => s + q.h, 0));   // 0, 11, 19, 23
export const CYC = { run: 16, still: 15.5, cycles: 2 };                        // two cycles drawn on the graph
export const cycleH = s => s.reduced ? CYC.still : (s.c % CYC.run) / CYC.run * CYC.cycles * CYCLE_H;
export const phaseAt = h => { const x = ((h % CYCLE_H) + CYCLE_H) % CYCLE_H; let i = PHASES.length - 1; while (START[i] > x) i--; return i; };
// DNA per cell in units of C (one unreplicated set of chromosomes per 2C cell): 2C in G1, doubling through S,
// 4C in G2 and M, back to 2C in each daughter at the end of M
export const dnaC = h => { const x = ((h % CYCLE_H) + CYCLE_H) % CYCLE_H; return 2 + 2 * ramp(x, START[1], START[2]); };
export const HUMAN = { n2: 46 };

// ---------- 4.5 mitosis: 2n = 4 (two homologous pairs), one loop ----------
export const MIT = {
  run: 16, still: 7.2,
  stages: [                // [name, from, to] seconds of the loop
    ["kì trung gian (G<sub>2</sub>)", 0, 2], ['prophase', 2, 5], ['metaphase', 5, 8.2], ['anaphase', 8.2, 10.4], ["kì cuối và phân chia tế bào chất", 10.4, 13.6], ["hai tế bào con (G<sub>1</sub>)", 13.6, 16],
  ],
  n2: 4,
};
export const mitT = s => local(s, MIT);
export const stageAt = t => MIT.stages.findIndex(([, a, b]) => t >= a && t < b);
export const condense = t => smooth(t, 2, 4.4) * (1 - smooth(t, 11.4, 13.6));  // 0 loose chromatin, 1 compact
export const align = t => smooth(t, 3.6, 6.2);                                  // chromosomes move to the plate
export const separate = t => smooth(t, 8.2, 10.6);                              // sisters pulled to the poles
export const cleave = t => smooth(t, 10.6, 13.4);                               // the furrow pinches the cell in two
// what is counted on the readout: chromosomes (each centromere is one) and DNA molecules (chromatids) in the cell
export const counts = t => {
  const i = stageAt(t);
  if (i >= 3 && i <= 4) return { cells: i === 4 && cleave(t) > 0.99 ? 2 : 1, chromosomes: 2 * MIT.n2, chromatids: 2 * MIT.n2 };
  if (i === 5) return { cells: 2, chromosomes: MIT.n2, chromatids: MIT.n2 };
  return { cells: 1, chromosomes: MIT.n2, chromatids: 2 * MIT.n2 };
};
// the mitotic index: in a sample, the fraction of cells in mitosis is the fraction of the cycle spent there
export const MI = { cells: 480 };
MI.inM = Math.round(MI.cells * PHASES[3].h / CYCLE_H);                       // 20 of 480: 1 h of 24

// ---------- 4.6 cyclins and CDKs: over two cycles ----------
export const REG = { run: 14, still: 22.6 / 48 * 14, cdk: 0.55 };
export const regH = s => (s.reduced ? REG.still : s.c % REG.run) / REG.run * 2 * CYCLE_H;
// cyclin builds steadily through interphase, is destroyed in mitosis (anaphase)
export const cyclin = h => {
  const x = ((h % CYCLE_H) + CYCLE_H) % CYCLE_H, M0 = START[3];
  return x < M0 ? 0.08 + 0.87 * x / M0 : 0.95 * (1 - smooth(x, M0 + 0.3, CYCLE_H)) + 0.08 * smooth(x, M0 + 0.3, CYCLE_H);
};
// the cyclin–CDK complex (MPF) becomes active only when cyclin passes a threshold near G2/M
export const MPF_T = 0.82;
export const mpf = h => { const c = cyclin(h); return clamp01((c - MPF_T) / (0.95 - MPF_T)) ** 1.5; };
export const CHECKS = [
  { key: 'g1check', name: "điểm kiểm soát G<sub>1</sub>", at: START[1] - 0.4, asks: "Tế bào đã đủ lớn chưa, có đủ chất dinh dưỡng và yếu tố sinh trưởng không, DNA có nguyên vẹn không?" },
  { key: 'g2check', name: "điểm kiểm soát G<sub>2</sub>", at: START[3] - 0.3, asks: "DNA đã được nhân đôi hoàn toàn chưa, và có nguyên vẹn không?" },
  { key: 'mcheck', name: "điểm kiểm soát M", at: START[3] + 0.6, asks: "Mỗi nhiễm sắc thể đã gắn vào sợi thoi vô sắc từ cả hai cực chưa?" },
];

// ---------- 4.6 cancer and apoptosis: a tissue sheet ----------
export const TIS = { run: 14, still: 7.2, cols: 7, rows: 5, gens: 4, per: 2.6 };
export const cloneT = s => local(s, TIS);
export const cloneSize = t => Math.min(2 ** Math.floor(t / TIS.per), 2 ** TIS.gens);   // 1, 2, 4, 8, 16
export const APOP = { shrink: [2.5, 4.5], bleb: [4.5, 6.5], gone: [7.5, 10] };
// doubling: counts of a culture, normal (contact-inhibited at the monolayer) and cancerous (doubling every TD hours)
export const GROW = { n0: 1000, td: 24, hours: [0, 24, 48, 72, 96] };
export const cancerCount = h => GROW.n0 * 2 ** (h / GROW.td);
