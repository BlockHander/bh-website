// Social psychology and personality: every number the pages quote and the figure draws. Classic results are the
// published ones: Asch (1956) on conformity; Milgram (1963, Table 2) on obedience; Festinger & Carlsmith (1959, Table 1)
// on dissonance; Darley & Latané (1968) on bystanders; Sherif's Robbers Cave (1954). Everything else (the line card's
// lengths, the profiles, the payoffs, the curves) is a made-up illustration and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
// smooth back-and-forth between 0 and 1 over p seconds, holding at each end
export const sweep = (c, p) => { const u = frac(c / p); return smooth(0.08, 0.42, u) * (1 - smooth(0.58, 0.92, u)); };
export const RUN = { asch: 20, attrib: 20, locus: 16, compare: 16, groups: 14, dissonance: 14, elm: 20, milgram: 24, bystander: 15, polar: 16, matrix: 18, iceberg: 20, pyramid: 20, triad: 12, big5: 16, yd: 16, lewin: 24, emotion: 24 };
export const STILL = { asch: 17, attrib: 6, locus: 5.5, compare: 11.5, groups: 6, dissonance: 10, elm: 8.6, milgram: 18, bystander: 11, polar: 6.5, matrix: 15, iceberg: 6, pyramid: 15, triad: 1.4, big5: 4.5, yd: 4, lewin: 21, emotion: 4.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- 4.3 Asch: one critical trial (the card's lengths are an illustration) ----------
// seven at the table; the real participant answers sixth, after five of the six confederates
export const ASCH = { n: 7, subject: 5, standard: 3.0, lines: [['A', 2.2], ['B', 3.0], ['C', 3.8]], right: 'B', wrong: 'A',
  critical: 12, trials: 18, conform: 0.368, once: 0.75, never: 0.25, alone: 0.01 };   // Asch 1956: 36.8% of critical answers; ~3/4 at least once; <1% errors alone
// when each person answers in the trial (fraction of the run); the participant hesitates first
export const aschAt = i => 0.1 + i * 0.09 + (i >= ASCH.subject ? 0.08 : 0);
export const aschSays = (i, u) => u >= aschAt(i) && u < 0.94;

// ---------- 4.1 attribution: the observer weighs the person, the actor the situation ----------
export const ATTR = [
  { who: 'observer', says: "dia tersandung: dia ceroboh", side: 'person' },
  { who: 'actor', says: "saya tersandung: lantai basah", side: 'situation' },
];
// blocks on each pan, 0..3 each, as the run goes: the observer's case first, then the actor's
export const attrU = u => ({ person: smooth(0.06, 0.3, u) * (1 - smooth(0.42, 0.5, u)), situation: smooth(0.56, 0.8, u) * (1 - smooth(0.92, 1, u)) });

// ---------- 4.1 explanatory style: the three dimensions of an explanation for a bad event ----------
export const STYLE = [
  { key: 'personal', bad: "dalaman: saya puncanya", good: "luaran: situasi puncanya" },
  { key: 'permanent', bad: "stabil: akan sentiasa begini", good: "tidak stabil: kali ini sahaja" },
  { key: 'pervasive', bad: "global: merosakkan segala-galanya", good: "khusus: hanya perkara ini" },
];
export const styleW = c => sweep(c, RUN.locus);   // 0 pessimistic … 1 optimistic

// ---------- 4.1 social comparison: the same pay against two comparison groups (an illustration) ----------
export const COMP = { you: 50, down: [32, 36, 40, 34, 38, 42], up: [64, 70, 76, 68, 72, 80] };   // thousand dollars a year
export const compW = c => sweep(c, RUN.compare);   // 0 downward … 1 upward
export const mean = a => a.reduce((x, y) => x + y, 0) / a.length;

// ---------- 4.2 in-group and out-group ----------
export const GROUP = { n: 9 };
export const groupW = c => sweep(c, RUN.groups);   // 0 as they are … 1 as the out-group is perceived

// ---------- 4.2 Festinger & Carlsmith (1959): how enjoyable were the tasks? (−5 to +5) ----------
export const FC = { scale: [-5, 5], rows: [{ key: 'control', name: "Kawalan", paid: 0, rating: -0.45 }, { key: 'one', name: '$1', paid: 1, rating: 1.35 }, { key: 'twenty', name: '$20', paid: 20, rating: -0.05 }], n: 20 };
export const fcU = u => FC.rows.map((_, i) => smooth(0.02 + i * 0.1, 0.14 + i * 0.1, u) * (1 - smooth(0.9, 1, u)));

// ---------- 4.2 the elaboration likelihood model: two routes ----------
export const ELM = { central: ["bermotivasi untuk berfikir?", "mampu berfikir?", "hujah yang kukuh"], peripheral: ["penutur yang menarik", "seorang selebriti", "banyak hujah"] };
export const elmU = u => ({ c: smooth(0.04, 0.34, u), cRise: smooth(0.34, 0.44, u), p: smooth(0.5, 0.66, u), pRise: smooth(0.66, 0.72, u), pFade: smooth(0.76, 0.9, u), out: smooth(0.92, 1, u) });

// ---------- 4.3 Milgram (1963): 40 men; where the 14 who defied the experimenter stopped (Table 2) ----------
export const MIL = { n: 40, step: 15, max: 450, stops: [[300, 5], [315, 4], [330, 2], [345, 1], [360, 1], [375, 1]],
  bands: ["Kejutan Ringan", "Kejutan Sederhana", "Kejutan Kuat", "Kejutan Sangat Kuat", "Kejutan Sengit", "Kejutan Keamatan Melampau", "Bahaya: Kejutan Teruk", 'XXX'] };
export const MIL_SW = MIL.max / MIL.step;                                                     // 30 switches
export const MIL_DEFY = MIL.stops.reduce((a, s) => a + s[1], 0);                              // 14
export const MIL_FULL = MIL.n - MIL_DEFY;                                                     // 26
export const milLeft = v => MIL.n - MIL.stops.filter(([at]) => at <= v).reduce((a, s) => a + s[1], 0);   // still obeying after refusing at v
export const milV = u => MIL.max * smooth(0.04, 0.86, u);
// a band's switches: four each, the last ('XXX') two
export const milBand = sw => Math.min(Math.floor(sw / 4), MIL.bands.length - 1);

// ---------- 4.3 Darley & Latané (1968): helped before the end of the seizure ----------
export const BYS = [{ others: 0, size: 2, helped: 0.85 }, { others: 1, size: 3, helped: 0.62 }, { others: 4, size: 6, helped: 0.31 }];
export const bysU = u => BYS.map((_, i) => smooth(0.02 + i * 0.12, 0.14 + i * 0.12, u) * (1 - smooth(0.9, 1, u)));

// ---------- 4.3 group polarization (an illustration on a −3 … +3 attitude scale) ----------
export const POL = { pro: [0.4, 0.8, 1.0, 1.2, 1.4, 1.6], con: [-0.4, -0.8, -1.0, -1.2, -1.4, -1.6], shift: 0.9 };
export const polW = c => sweep(c, RUN.polar);   // 0 before discussion … 1 after
export const polAt = (x, w) => x + Math.sign(x) * POL.shift * w;

// ---------- 4.3 a social trap: the prisoner's dilemma (made-up years in prison: you, the other) ----------
export const PD = { cc: [1, 1], cd: [10, 0], dc: [0, 10], dd: [5, 5] };   // first letter yours: c stays silent, d confesses
export const PD_PATH = [['cc', "kedua-duanya berdiam diri: 1 tahun setiap seorang"], ['dc', "anda mengaku, mereka tidak: anda bebas"], ['dd', "mereka berfikir dengan cara yang sama: 5 tahun setiap seorang"]];
export const pdAt = s => turn(s, 'matrix', PD_PATH.length);

// ---------- 4.4 the psychodynamic mind: an impulse rises; a defense turns it ----------
export const DEF = [
  { key: 'repression', name: "Pemendaman", text: "ditolak keluar daripada kesedaran" },
  { key: 'sublimation', name: "Sublimasi", text: "dialihkan kepada saluran yang diterima masyarakat" },
];
export const defAt = s => turn(s, 'iceberg', DEF.length);

// ---------- 4.4 Maslow's hierarchy, bottom to top ----------
export const MASLOW = ['physiological', 'safety', "rasa dimiliki dan kasih sayang", 'esteem', 'self-actualization'];
export const maslowFill = u => 5 * smooth(0.04, 0.8, u) * (1 - smooth(0.9, 1, u));   // tiers met, 0..5

// ---------- 4.5 reciprocal determinism ----------
export const TRIAD = ['person', 'behavior', 'environment'];
export const TRIAD_P = 4;   // seconds for a token to run one side; a lap (3 sides) is RUN.triad

// ---------- 4.5 the Big Five: two made-up profiles, in percentiles ----------
export const BIG5 = ["Keterbukaan", "Kesungguhan", "Ekstraversi", "Kebolehsetujuan", "Neurotisisme"];
export const PROF = [{ name: "Orang 1", p: [80, 35, 85, 60, 30] }, { name: "Orang 2", p: [45, 85, 20, 70, 65] }];
export const big5W = c => sweep(c, RUN.big5);

// ---------- 4.6 the Yerkes–Dodson law (schematic curves: arousal 0–10, performance 0–1) ----------
export const YD = { easy: 6.5, hard: 3.5, width: 2.6 };
export const ydPerf = (x, peak) => Math.exp(-((x - peak) ** 2) / (2 * YD.width ** 2));
export const ydX = c => 10 * (0.04 + 0.92 * sweep(c, RUN.yd));

// ---------- 4.6 Lewin's motivational conflicts ----------
export const LEWIN = [
  { key: 'aa', name: "Hampiran–hampiran", goals: ['+', '+'], text: "dua matlamat yang menarik; memilih satu bermakna melepaskan yang lain" },
  { key: 'vv', name: "Elakan–elakan", goals: ['−', '−'], text: "dua pilihan yang tidak menarik; salah satu mesti dipilih" },
  { key: 'av', name: "Hampiran–elakan", goals: ['±'], text: "satu matlamat dengan ciri baik dan buruk" },
];
export const lewinAt = s => turn(s, 'lewin', LEWIN.length);

// ---------- 4.7 theories of emotion: the order of the steps ----------
// stations: stim, arousal, cognition, emotion; each step a set of links that happen together
export const EMO = [
  { key: 'jl', name: "James–Lange", steps: [[['stim', 'arousal']], [['arousal', 'emotion']]], text: "pembangkitan dahulu; emosi ialah kesedaran tentangnya" },
  { key: 'cb', name: "Cannon–Bard", steps: [[['stim', 'arousal'], ['stim', 'emotion']]], text: "pembangkitan dan emosi serentak, masing-masing dicetuskan secara berasingan" },
  { key: 'ss', name: "Schachter–Singer", steps: [[['stim', 'arousal']], [['arousal', 'cognition']], [['cognition', 'emotion']]], text: "pembangkitan ditambah label kognitif menghasilkan emosi" },
  { key: 'lz', name: "Lazarus", steps: [[['stim', 'cognition']], [['cognition', 'arousal'], ['cognition', 'emotion']]], text: "penilaian dahulu, kemudian pembangkitan dan emosi" },
];
export const emoAt = s => turn(s, 'emotion', EMO.length);
// how far link j of step k has grown at u in the theory's turn
export const emoGrow = (th, k, u) => { const n = th.steps.length, a = 0.08 + 0.62 * k / n, b = 0.08 + 0.62 * (k + 1) / n; return smooth(a, b, u) * (1 - smooth(0.9, 1, u)); };
