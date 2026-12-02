// Cognition: every number the pages quote and the figure draws. Published results are the published figures
// (Miller 1956; Ebbinghaus 1885, his savings table; Loftus & Palmer 1974, experiment 2); every other table and curve
// is a made-up illustration of a pattern (serial position, rehearsal blocked, context, the stores' traffic), and the
// text says so wherever it appears.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { stores: 18, gestalt: 24, attend: 18, depth: 16, proto: 18, search: 24, coins: 18, wm: 16, chunk: 16, serial: 15, decay: 14, context: 16, forget: 16, interfere: 16, loftus: 14, g: 16, normal: 18, target: 18 };
export const STILL = { stores: 9.2, gestalt: 15, attend: 9.6, depth: 4, proto: 9, search: 9.5, coins: 14, wm: 4, chunk: 9, serial: 8, decay: 8, context: 9, forget: 12, interfere: 5.5, loftus: 9, g: 10, normal: 14, target: 16 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal parts: which part, and how far through it
export const part = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- 2.3 the multi-store model: twelve stimuli each loop (an illustration) ----------
// fate: 0 never attended, gone from sensory memory; 1 attended, held in short-term memory, then lost; 2 encoded into
// long-term memory
export const STORE = { n: 12, fate: [2, 0, 1, 0, 2, 0, 0, 1, 2, 0, 1, 0] };
export const STORE_ATT = STORE.fate.filter(f => f > 0).length, STORE_LTM = STORE.fate.filter(f => f === 2).length;
// durations and capacity, as AP texts give them
export const SENSE = { iconic: "beberapa persepuluh detik", echoic: [3, 4] };
export const MILLER = { span: 7, pm: 2, year: 1956 };
export const STM_S = 20;          // seconds: short-term memory without rehearsal fades within about this
export const COWAN = 4;           // later estimate of working memory, in chunks (Cowan, 2001)

// ---------- 2.1 Gestalt grouping: one grid of identical discs, regrouped ----------
export const GESTALT = [
  { key: 'none', name: "Tanpa petunjuk pengelompokan", text: "kisi yang rata: tidak ada baris atau kolom yang menonjol" },
  { key: 'proximity', name: "Kedekatan", text: "benda yang dekat dikelompokkan: kamu melihat tiga pasang kolom" },
  { key: 'similarity', name: "Kemiripan", text: "benda yang serupa dikelompokkan: kamu melihat baris" },
  { key: 'closure', name: "Penutupan", text: "celah diisi: kamu melihat satu lingkaran" },
];
export const GRID = 6;

// ---------- 2.1 inattentional blindness (Simons & Chabris, 1999) ----------
export const PASSES = 9;                       // passes per loop: the ball is back with the first player when it wraps
export const GORILLA = [0.32, 0.72];           // part of the loop the gorilla is on stage
export const gorillaU = u => smooth(GORILLA[0], GORILLA[1], u);
export const passCount = u => Math.floor(u * PASSES + 1e-9);

// ---------- 2.1 convergence: two eyes on an object that comes near and goes far ----------
export const EYE = 1;                            // half the distance between the eyes, in the figure's units
export const DEPTH = [3, 14];                    // the object's nearest and farthest distance
export const depthD = u => lerp(DEPTH[0], DEPTH[1], (1 + Math.cos(2 * Math.PI * u)) / 2);   // far at the loop's ends, near halfway
export const convergence = d => 2 * Math.atan(EYE / d) * 180 / Math.PI;

// ---------- 2.2 a concept and its prototype: bird (typicality as distance, an illustration after Rosch) ----------
export const BIRDS = [
  { name: "robin", r: 0, a: 0 }, { name: "burung gereja", r: 1.3, a: 0.6 }, { name: "blue jay", r: 1.5, a: 2.4 },
  { name: "burung hantu", r: 2.5, a: 4.1 }, { name: "ayam", r: 3.2, a: 1.4 }, { name: "burung unta", r: 3.8, a: 3.3 }, { name: "pinguin", r: 4.2, a: 5.3 },
];
export const RIM = 4.8;                           // the edge of the concept
export const PROBES = [{ name: "burung gereja", r: 1.3, a: 0.6, yes: true, speed: 'fast' }, { name: "pinguin", r: 4.2, a: 5.3, yes: true, speed: 'slow' }, { name: "kelelawar", r: 6.0, a: 2.0, yes: false, speed: "tidak: bukan burung" }];

// ---------- 2.2 algorithm against heuristic: sixteen places the answer might be ----------
export const SEARCH = { n: 16, target: 11, likely: [9, 11, 14] };   // the heuristic tries the likely places in turn
export const ALG_CHECKS = SEARCH.target + 1;
export const HEU_CHECKS = SEARCH.likely.indexOf(SEARCH.target) + 1;
export const searchOpen = (k, u) => { const n = k === 0 ? ALG_CHECKS : HEU_CHECKS; return Math.floor(smooth(0.06, 0.72, u) * n + 1e-9); };
export const searchOrder = k => k === 0 ? Array.from({ length: ALG_CHECKS }, (_, i) => i) : SEARCH.likely.slice(0, HEU_CHECKS);

// ---------- 2.2 the gambler's fallacy: eight fair flips ----------
export const FLIPS = 'HHHHHTHT';
export const P_HEADS = 0.5;
export const flipsLanded = u => Math.floor(smooth(0.04, 0.86, u) * FLIPS.length + 1e-9);
export const runOf = k => { if (!k) return 0; let n = 1; while (n < k && FLIPS[k - 1 - n] === FLIPS[k - 1]) n++; return n; };
export const RUN5 = P_HEADS ** 5;                // five heads in a row, before any is flipped

// ---------- 2.3 working memory (Baddeley & Hitch, 1974; the episodic buffer added in 2000) ----------
export const WM = [
  { key: 'loop', name: "Lingkar fonologis", text: "menyimpan bunyi ujaran dengan mengulanginya" },
  { key: 'pad', name: "Papan sketsa visuospasial", text: "menyimpan gambar dan letak benda" },
];

// ---------- 2.4 chunking: twelve letters, four chunks ----------
export const LETTERS = 'FBICIAUSANBA';
export const CHUNKS = ['FBI', 'CIA', 'USA', 'NBA'];
export const chunkW = u => smooth(0.25, 0.45, u) * (1 - smooth(0.86, 0.98, u));

// ---------- 2.4 the serial position effect (hypothetical data, % of people recalling each word of a 15-word list) ----------
export const SERIAL = {
  now: [78, 64, 54, 46, 41, 38, 36, 35, 36, 38, 44, 54, 66, 80, 90],     // recalled at once
  late: [80, 66, 55, 46, 41, 38, 36, 35, 35, 36, 37, 37, 38, 39, 40],    // recalled after 30 s of counting backward
};
export const serialU = u => ({ grow: smooth(0.04, 0.45, u), late: smooth(0.55, 0.7, u) * (1 - smooth(0.9, 0.99, u)) });

// ---------- 2.5 short-term memory with rehearsal blocked (an illustration of the shape Peterson & Peterson, 1959, found) ----------
export const DECAY = { max: 18, floor: 8, tau: 5 };
export const recallAt = t => DECAY.floor + (100 - DECAY.floor) * Math.exp(-t / DECAY.tau);
export const decayT = u => DECAY.max * smooth(0.05, 0.85, u);

// ---------- 2.6 context-dependent memory (hypothetical counts, the pattern of Godden & Baddeley, 1975) ----------
export const CTX = [
  { learn: 'land', test: 'land', words: 13 }, { learn: 'land', test: 'underwater', words: 9 },
  { learn: 'underwater', test: 'land', words: 8 }, { learn: 'underwater', test: 'underwater', words: 12 },
];
export const ctxGrow = u => smooth(0.05, 0.6, u) * (1 - smooth(0.9, 0.99, u));

// ---------- 2.7 Ebbinghaus (1885): savings on relearning lists of nonsense syllables ----------
// [hours after learning, % savings]; his table, the intervals 20 minutes, 1 hour, 8.8 hours, 1, 2, 6 and 31 days
export const EBB = [[1 / 3, 58.2], [1, 44.2], [8.8, 35.8], [24, 33.7], [48, 27.8], [144, 25.4], [744, 21.1]];
export const EBB_T = ["20 menit", "1 jam", "9 jam", "1 hari", "2 hari", "6 hari", "31 hari"];
export const savings = (orig, re) => (orig - re) / orig;
export const ebbShown = u => Math.floor(smooth(0.05, 0.75, u) * EBB.length + 1e-9);

// ---------- 2.7 interference: two lists learned one after the other ----------
export const INTERFERE = [
  { key: 'pro', name: "Interferensi proaktif", text: "daftar lama mengganggu ingatan akan daftar baru", test: 'B' },
  { key: 'retro', name: "Interferensi retroaktif", text: "daftar baru mengganggu ingatan akan daftar lama", test: 'A' },
];
export const LIST = 6;

// ---------- 2.7 the misinformation effect: Loftus & Palmer (1974), experiment 2 ----------
// a week after a film of a car crash: 'Did you see any broken glass?' (there was none). 50 people per group.
export const GLASS = [{ verb: 'smashed', yes: 16, n: 50 }, { verb: 'hit', yes: 7, n: 50 }, { verb: 'no speed question', yes: 6, n: 50 }];
export const SPEED = { smashed: 41, contacted: 32 };   // experiment 1, mean mph estimates, rounded
export const LOST_MALL = { yes: 6, n: 24 };             // Loftus & Pickrell (1995): a false childhood memory

// ---------- 2.8 general intelligence: each score a shared g plus a specific s (an illustration) ----------
export const ABIL = [{ name: "kosakata", s: 1.6 }, { name: "aritmetika", s: 1.0 }, { name: "spasial", s: 2.1 }, { name: "memori", s: 1.3 }];
export const G_H = 3;
export const gU = u => ({ g: smooth(0.05, 0.35, u), s: smooth(0.4, 0.7, u), out: smooth(0.9, 0.99, u) });

// ---------- 2.8 the normal curve of scores: mean 100, standard deviation 15 ----------
export const IQ = { mean: 100, sd: 15 };
export const BANDS = [{ k: 1, pct: 68 }, { k: 2, pct: 95 }, { k: 3, pct: 99.7 }];
export const pdf = x => Math.exp(-0.5 * ((x - IQ.mean) / IQ.sd) ** 2) / (IQ.sd * Math.sqrt(2 * Math.PI));
// the ratio IQ of Terman's Stanford-Binet: mental age over chronological age, times 100
export const ratioIQ = (ma, ca) => 100 * ma / ca;
export const RATIO_EX = { ma: 10, ca: 8 };        // an example child
export const FLYNN = 3;                           // points per decade, roughly

// ---------- 2.8 reliability and validity: darts at three targets ----------
export const TARGETS = [
  { key: 'both', name: "Reliabel dan valid", c: [0, 0], sp: 0.32 },
  { key: 'rel', name: "Reliabel, tidak valid", c: [1.25, 0.95], sp: 0.32 },
  { key: 'neither', name: "Tidak keduanya", c: [0.2, -0.3], sp: 1.6 },
];
export const DARTS = 6;
