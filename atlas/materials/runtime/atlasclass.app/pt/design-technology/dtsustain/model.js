// Sustainability and evaluation: every number the pages quote and the figure draws. One product runs through the
// chapter's life-cycle pages, a 500 mL drinks bottle, single-use PET against reusable stainless steel. All product data
// here are hypothetical or rough typical values, stated as such on the pages; worked results are computed from them.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const r0 = x => Math.round(x).toString();

export const RUN = { life: 20, obsolete: 20, repair: 16, pillars: 12, energy: 16, flow: 20, butterfly: 20, disasm: 24, analysis: 16, stages: 20, compare: 20, eco: 20 };
export const STILL = { life: 7, obsolete: 17, repair: 6, pillars: 6, energy: 9, flow: 12, butterfly: 7, disasm: 15, analysis: 10, stages: 16, compare: 12, eco: 12 };
export const T = (s, k) => (s.reduced ? STILL[k] : frac(s.c / RUN[k]) * RUN[k]);
export const U = (s, k) => T(s, k) / RUN[k];
export const cycle = (s, k, n) => { const x = U(s, k) * n; return { k: Math.min(Math.floor(x), n - 1), u: frac(x) }; };

// ---------- the life cycle: five stages ----------
export const STAGES = ["matérias-primas", 'manufacture', 'distribution', 'use', "fim da vida útil"];

// ---------- C1.1 planned obsolescence: two phones over ten years (hypothetical) ----------
export const OBS = { years: 10, short: 2.5, long: 5, co2: 70 };            // years, years, years, kg CO₂e to make one phone
OBS.nShort = Math.ceil(OBS.years / OBS.short); OBS.nLong = Math.ceil(OBS.years / OBS.long);
OBS.cShort = OBS.nShort * OBS.co2; OBS.cLong = OBS.nLong * OBS.co2;

// ---------- C1.1 a repairability index: five criteria scored out of 10, equally weighted (hypothetical phones) ----------
export const RCRIT = ['documentation', "facilidade de desmontagem", "disponibilidade de peças de reposição", "preço das peças de reposição", 'product-specific'];
export const RSCORE = { A: [8, 7, 9, 6, 7], B: [3, 2, 4, 3, 5] };
export const rindex = sc => sc.reduce((a, b) => a + b, 0) / sc.length;
export const RIX = { A: rindex(RSCORE.A), B: rindex(RSCORE.B) };

// ---------- C2.1 energy in use: a kettle filled full or for one mug ----------
export const KET = { c: 4186, t0: 20, t1: 100, full: 1.7, cup: 0.3, P: 3000, boils: 4 };   // J/kg K, °C, °C, kg, kg, W, per day
KET.dT = KET.t1 - KET.t0;
KET.Qfull = KET.full * KET.c * KET.dT; KET.Qcup = KET.cup * KET.c * KET.dT;             // J
KET.tFull = KET.Qfull / KET.P; KET.tCup = KET.Qcup / KET.P;                              // s
KET.save = (KET.Qfull - KET.Qcup) / 3.6e6;                                               // kWh per boil
KET.year = KET.save * KET.boils * 365;                                                   // kWh a year
// dematerialization: aluminum drinks cans per pound, early 1970s and now (rounded industry figures)
export const CAN = { lb: 453.6, then: 22, now: 34, y0: 1972 };
CAN.m0 = CAN.lb / CAN.then; CAN.m1 = CAN.lb / CAN.now; CAN.cut = (1 - CAN.m1 / CAN.m0) * 100;

// ---------- C2.2 linear against circular: virgin material for ten products in turn ----------
export const FLOW = { n: 10, r: 0.75 };                                   // products, fraction recovered each time
FLOW.virgin = 1 + (FLOW.n - 1) * (1 - FLOW.r);                            // product-loads of new material
// the butterfly diagram's loops, innermost first
export const TECH = ["manter, consertar", "reutilizar, redistribuir", "recondicionar, remanufaturar", 'recycle'];
export const BIO = ['cascade', "extrair substâncias bioquímicas", "compostar, digerir"];

// ---------- C2.2 design for disassembly: time to take out the battery (hypothetical) ----------
export const FAST = { screw: 8, snap: 3, glue: 45, plug: 2 };             // s per fastener
export const DIS = { A: { screw: 6, snap: 2, plug: 1 }, B: { screw: 4, glue: 2, plug: 1 } };
export const disTime = d => Object.entries(d).reduce((a, [k, n]) => a + FAST[k] * n, 0);
DIS.tA = disTime(DIS.A); DIS.tB = disTime(DIS.B);
// the order design A comes apart in the figure: [fastener, count]
export const SEQ = Object.entries(DIS.A).flatMap(([k, n]) => Array(n).fill(k));
export const SEQT = SEQ.reduce((a, k) => [...a, a[a.length - 1] + FAST[k]], [0]);    // elapsed time after each step

// ---------- C3.1 product analysis: two hypothetical water bottles scored 1–5 by a panel of five users ----------
export const ACRIT = ['function', 'ergonomics', 'aesthetics', 'durability', 'cost', 'sustainability'];
export const PANEL = {
  X: [[4, 5, 4, 4, 5], [3, 4, 3, 3, 4], [5, 4, 5, 4, 4], [2, 3, 2, 2, 3], [3, 3, 4, 3, 3], [2, 2, 3, 2, 2]],
  Y: [[4, 4, 3, 4, 4], [4, 4, 5, 4, 4], [3, 3, 4, 3, 3], [4, 5, 4, 4, 4], [3, 2, 3, 3, 2], [4, 4, 4, 5, 4]],
};
export const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
export const MEANS = { X: PANEL.X.map(mean), Y: PANEL.Y.map(mean) };
export const OVERALL = { X: mean(MEANS.X), Y: mean(MEANS.Y) };

// ---------- C3.2 LCA (HL): energy per stage, MJ (rough, typical values) ----------
// PET: a 10 g bottle at about 84 MJ/kg; steel: a 250 g stainless bottle at about 56 MJ/kg, washed once per use
export const PET = { m: 0.010, ee: 84 }, STEEL = { m: 0.25, ee: 56 };
export const LCA = {
  pet: [PET.m * PET.ee, 0.12, 0.18, 0, 0.02],
  steel: [STEEL.m * STEEL.ee, 3.0, 0.6, 0.15, 0.1],                       // its 'use' figure is per use
};
export const SUM = a => a.reduce((s, x) => s + x, 0);
LCA.petEach = SUM(LCA.pet);                                                 // per use: a new bottle every time
LCA.steelFixed = SUM(LCA.steel) - LCA.steel[3]; LCA.steelUse = LCA.steel[3];
export const petE = n => n * LCA.petEach, steelE = n => LCA.steelFixed + n * LCA.steelUse;
LCA.even = LCA.steelFixed / (LCA.petEach - LCA.steelUse);                  // uses to break even
LCA.N = 40;                                                                 // uses on the graph

// ---------- C3.2 eco-indicators: millipoints (illustrative values in the style of Eco-indicator 99) ----------
export const EI = { pet: 380, steel: 910 };                                // mPt per kg of material
export const ECO = {
  pet: [PET.m * EI.pet, 0.6, 0.3, 0, 0.2],
  steel: [STEEL.m * EI.steel, 10, 1.0, 0.9, 1.0],                          // 'use' per use: washing
};
ECO.petEach = SUM(ECO.pet); ECO.steelFixed = SUM(ECO.steel) - ECO.steel[3]; ECO.steelUse = ECO.steel[3];
export const petP = n => n * ECO.petEach, steelP = n => ECO.steelFixed + n * ECO.steelUse;
ECO.even = ECO.steelFixed / (ECO.petEach - ECO.steelUse);
ECO.N = 120;
