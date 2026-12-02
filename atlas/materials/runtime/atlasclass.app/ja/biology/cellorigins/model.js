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
  ["地球の誕生", 4.54],
  ["海が形成される", 4.4],
  ["生命の最も古い化学的痕跡", 3.7],
  ["最古のストロマトライト", 3.48],
  ["大気中に酸素がたまる", 2.4],
  ["最初の真核生物", 1.8],
  ["最初の動物", 0.6],
  ["Homo sapiens", 0.0003],
];
export const clockOf = t => (EARTH - t) / EARTH * 24;               // hours after midnight
export const hhmm = h => { const m = Math.floor(h * 60 + 1e-9), H = Math.floor(m / 60), Mi = m % 60; return `${String(H).padStart(2, '0')}:${String(Mi).padStart(2, '0')}`; };
export const DAY = { run: 16 };
export const ageAt = c => EARTH * (1 - frac(c / DAY.run));         // billion years ago, sweeping from 4.54 to 0
export const LAST_SECONDS = 0.0003 / EARTH * 24 * 3600;             // our species' share of the day, in seconds

// ---------- A2.1 Miller and Urey ----------
export const MU = { run: 16, days: 7, gases: ['methane', 'ammonia', 'hydrogen', "水蒸気"], spark: 4 };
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
export const SIZES = [['adenovirus', 90], ['influenza', 100], ['HIV', 120], ["T4ファージ（尾部あり）", 200], ["タバコモザイクウイルス（長さ）", 300], ["ミミウイルス（繊維あり）", 750]];
export const ECOLI = 2000;                                           // nm, length of a typical E. coli cell
export const DIVERSITY = [
  ["タバコモザイクウイルス", "1本鎖RNA", "らせん状の棒", 'no', 'plants'],
  ['adenovirus', "2本鎖DNA", 'icosahedral', 'no', 'humans'],
  ["T4ファージ", "2本鎖DNA", "頭部と尾部", 'no', "大腸菌"],
  ['influenza', "1本鎖RNA、8分節", "らせん状、内部", 'yes', "鳥類と哺乳類"],
  ['HIV', "1本鎖RNA（レトロウイルス）", 'cone-shaped', 'yes', 'humans'],
];

// ---------- A2.3 the lytic cycle ----------
export const LYTIC = { run: 14, burst: 100, minutes: 25, shown: 8 };
export const LYTIC_STEPS = [
  [0.00, "付着：ファージが細胞壁に結合する"],
  [0.15, "注入：ファージのDNAが細胞に入る"],
  [0.30, "合成：宿主がファージのDNAとタンパク質をつくる"],
  [0.55, "組み立て：新しいファージがつくられる"],
  [0.78, "溶菌：細胞が破裂し、ファージが放出される"],
];
export const lyticStep = c => stepOf(LYTIC_STEPS, frac(c / LYTIC.run));

// ---------- A2.3 the lysogenic cycle ----------
export const LYSO = { run: 14 };
export const LYSO_STEPS = [
  [0.00, "注入：ファージのDNAが入る"],
  [0.18, "組み込み：プロファージとして宿主の染色体に加わる"],
  [0.42, "細胞が分裂する：両方の娘細胞がプロファージをもつ"],
  [0.85, "ストレスが溶菌サイクルを引き起こすまで"],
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
