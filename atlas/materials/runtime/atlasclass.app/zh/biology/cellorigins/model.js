// Origins of cells and viruses model: every number the pages quote and the figure draws. Pure functions; each scene of
// the figure reads one clock (seconds) through the helpers below, and every loop closes on itself.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };

// ---------- the opener: a protocell grows and divides ----------
export const OPEN = { run: 12, rna: 5 };
export const GROW = 2 ** (1 / 3);                                    // radius gain when the volume doubles

// ---------- A2.1 the early Earth: 4.54 billion years as one day ----------
export const EARTH = 4.54;                                           // billion years ago
export const EVENTS = [
  ["地球形成", 4.54],
  ["海洋形成", 4.4],
  ["最早的生命化学迹象", 3.7],
  ["最古老的叠层石", 3.48],
  ["大气中氧气积累", 2.4],
  ["最早的真核生物", 1.8],
  ["最早的动物", 0.6],
  ["Homo sapiens", 0.0003],
];
export const clockOf = t => (EARTH - t) / EARTH * 24;               // hours after midnight
export const hhmm = h => { const m = Math.floor(h * 60 + 1e-9), H = Math.floor(m / 60), Mi = m % 60; return `${String(H).padStart(2, '0')}:${String(Mi).padStart(2, '0')}`; };
export const DAY = { run: 16 };
export const ageAt = c => EARTH * (1 - frac(c / DAY.run));         // billion years ago, sweeping from 4.54 to 0
export const LAST_SECONDS = 0.0003 / EARTH * 24 * 3600;             // our species' share of the day, in seconds

// ---------- A2.1 Miller and Urey ----------
export const MU = { run: 16, days: 7, gases: ['methane', 'ammonia', 'hydrogen', "水蒸气"], spark: 4 };
export const muDay = c => frac(c / MU.run) * MU.days;
export const MU_AMINO = 20;                                          // amino acids found in a 2008 re-analysis of stored samples, at least

// ---------- A2.1 the RNA world: a template copied one nucleotide at a time ----------
export const RNA = { run: 12, seq: 'AUGGCUACGUCA' };
export const PAIR = { A: 'U', U: 'A', G: 'C', C: 'G' };
export const COPY = [...RNA.seq].map(b => PAIR[b]).join('');
export const copied = c => Math.min(RNA.seq.length, Math.floor(frac(c / RNA.run) * (RNA.seq.length + 4)));
export const FID = { err: 0.01, length: 200 };                       // an imagined early replicator
export const P_PERFECT = (1 - FID.err) ** FID.length;

// ---------- A2.1 protocells: fatty acids assemble into micelles and vesicles ----------
export const PROTO = { run: 12, join: 18 };
export const AREA_GAIN = 2 ** (1 / 3);                               // two daughters with the parent's volume need this much more membrane

// ---------- A2.1 LUCA ----------
export const TREE = { run: 12 };
export const LUCA = { families: 355, age: [3.8, 4.2] };             // protein families traced to LUCA in one 2016 study; billion years ago

// ---------- A2.1 evidence: stromatolites ----------
export const STROM = { run: 12, layers: 9, mm: 0.4 };                // modern stromatolites grow about 0.4 mm a year
export const YEARS_PER_M = 1000 / STROM.mm;

// ---------- A2.3 virus structure and sizes ----------
export const VIR = { run: 16 };
export const SIZES = [['adenovirus', 90], ['influenza', 100], ['HIV', 120], ["T4 噬菌体(带尾部)", 200], ["烟草花叶病毒(长度)", 300], ["拟菌病毒(带纤维)", 750]];
export const ECOLI = 2000;                                           // nm, length of a typical E. coli cell
export const DIVERSITY = [
  ["烟草花叶病毒", "单链 RNA", "螺旋杆状", 'no', 'plants'],
  ['adenovirus', "双链 DNA", 'icosahedral', 'no', 'humans'],
  ["T4 噬菌体", "双链 DNA", "头部和尾部", 'no', "大肠杆菌(E. coli)"],
  ['influenza', "单链 RNA,8 个片段", "螺旋形，在内部", 'yes', "鸟类和哺乳动物"],
  ['HIV', "单链 RNA(逆转录病毒)", 'cone-shaped', 'yes', 'humans'],
];

// ---------- A2.3 the lytic cycle ----------
export const LYTIC = { run: 14, burst: 100, minutes: 25, shown: 8 };
export const LYTIC_STEPS = [
  [0.00, "附着：噬菌体与细胞壁结合"],
  [0.15, "注入：噬菌体 DNA 进入细胞"],
  [0.30, "合成：宿主合成噬菌体的 DNA 和蛋白质"],
  [0.55, "装配：新的噬菌体被组装起来"],
  [0.78, "裂解：细胞破裂，释放出它们"],
];
export const lyticStep = c => stepOf(LYTIC_STEPS, frac(c / LYTIC.run));

// ---------- A2.3 the lysogenic cycle ----------
export const LYSO = { run: 14 };
export const LYSO_STEPS = [
  [0.00, "注入：噬菌体 DNA 进入"],
  [0.18, "整合：它作为原噬菌体并入宿主染色体"],
  [0.42, "细胞分裂：两个子细胞都带有原噬菌体"],
  [0.85, "直到压力触发裂解周期"],
];
export const lysoStep = c => stepOf(LYSO_STEPS, frac(c / LYSO.run));

// ---------- A2.3 origins of viruses ----------
export const ORIG = { run: 12 };
export const MIMI = { nm: 750, genes: 1000 };                        // giant mimivirus: about 1000 genes

// ---------- A2.3 rapid evolution: a new antigen variant spreads (illustrative) ----------
export const DRIFT = { run: 16, gens: 12, p0: 0.02, s: 0.7, n: 48 };
export const share = g => 1 / (1 + (1 / DRIFT.p0 - 1) * Math.exp(-DRIFT.s * g));
export const driftGen = c => frac(c / DRIFT.run) * DRIFT.gens;
export const HIVR = { genome: 9700, rate: 3e-5, perDay: 1e10 };       // nucleotides; errors per nucleotide per copy; virions a day, untreated
export const HIV_MUT = HIVR.genome * HIVR.rate;                      // new mutations per copied genome
export const PER_SITE = HIVR.perDay * HIVR.rate;                      // copies a day with a mutation at any one site
