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
  ["지구의 탄생", 4.54],
  ["바다가 생겨남", 4.4],
  ["생명의 가장 오래된 화학적 흔적", 3.7],
  ["가장 오래된 스트로마톨라이트", 3.48],
  ["대기 중에 산소가 쌓임", 2.4],
  ["최초의 진핵생물", 1.8],
  ["최초의 동물", 0.6],
  ["Homo sapiens", 0.0003],
];
export const clockOf = t => (EARTH - t) / EARTH * 24;               // hours after midnight
export const hhmm = h => { const m = Math.floor(h * 60 + 1e-9), H = Math.floor(m / 60), Mi = m % 60; return `${String(H).padStart(2, '0')}:${String(Mi).padStart(2, '0')}`; };
export const DAY = { run: 16 };
export const ageAt = c => EARTH * (1 - frac(c / DAY.run));         // billion years ago, sweeping from 4.54 to 0
export const LAST_SECONDS = 0.0003 / EARTH * 24 * 3600;             // our species' share of the day, in seconds

// ---------- A2.1 Miller and Urey ----------
export const MU = { run: 16, days: 7, gases: ['methane', 'ammonia', 'hydrogen', "수증기"], spark: 4 };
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
export const SIZES = [['adenovirus', 90], ['influenza', 100], ['HIV', 120], ["T4 파지(꼬리 포함)", 200], ["담배 모자이크 바이러스(길이)", 300], ["미미바이러스(섬유 포함)", 750]];
export const ECOLI = 2000;                                           // nm, length of a typical E. coli cell
export const DIVERSITY = [
  ["담배 모자이크 바이러스", "단일 가닥 RNA", "나선형 막대", 'no', 'plants'],
  ['adenovirus', "이중 가닥 DNA", 'icosahedral', 'no', 'humans'],
  ["T4 파지", "이중 가닥 DNA", "머리와 꼬리", 'no', "E. coli"],
  ['influenza', "단일 가닥 RNA, 8조각", "나선형, 안쪽", 'yes', "조류와 포유류"],
  ['HIV', "단일 가닥 RNA(레트로바이러스)", 'cone-shaped', 'yes', 'humans'],
];

// ---------- A2.3 the lytic cycle ----------
export const LYTIC = { run: 14, burst: 100, minutes: 25, shown: 8 };
export const LYTIC_STEPS = [
  [0.00, "부착: 파지가 세포벽에 결합합니다"],
  [0.15, "주입: 파지 DNA가 세포로 들어갑니다"],
  [0.30, "합성: 숙주가 파지 DNA와 단백질을 만듭니다"],
  [0.55, "조립: 새 파지가 만들어집니다"],
  [0.78, "용균: 세포가 터지며 파지가 나옵니다"],
];
export const lyticStep = c => stepOf(LYTIC_STEPS, frac(c / LYTIC.run));

// ---------- A2.3 the lysogenic cycle ----------
export const LYSO = { run: 14 };
export const LYSO_STEPS = [
  [0.00, "주입: 파지 DNA가 들어갑니다"],
  [0.18, "통합: 프로파지로서 숙주 염색체에 들어갑니다"],
  [0.42, "세포가 분열합니다: 두 딸세포 모두 프로파지를 가집니다"],
  [0.85, "스트레스가 용균 주기를 일으킬 때까지"],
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
