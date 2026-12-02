// Sports psychology: every number the pages quote and the figure draws. The theories are the textbook's (Eysenck's
// trait dimensions and the interactionist view, Bandura's social learning, the 4Cs of mental toughness, the
// self-fulfilling prophecy, Weiner's attributions, Atkinson's achievement motivation, task and ego orientation,
// self-determination theory, motivational climate, drive theory, the inverted-U, catastrophe theory, IZOF,
// multidimensional anxiety, coping, goal setting, PETTLEP imagery). The curves, scores and athletes are hypothetical or
// illustrative and the text says so; the arithmetic in the worked examples is exact.
export const frac = x => x - Math.floor(x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 && +Math.abs(x).toFixed(n) !== 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { traits: 15, social: 16, tough: 12, prophecy: 16, attrib: 16, achieve: 12, orient: 16, sdt: 16, mini: 12, climate: 12, anxiety: 14, arousal: 18, catastrophe: 16, izof: 14, coping: 16, match: 16, goals: 16, paradox: 12, imagery: 16 };
export const STILL = { traits: 8, social: 13, tough: 8, prophecy: 15, attrib: 1, achieve: 2.4, orient: 15, sdt: 11, mini: 11, climate: 2, anxiety: 11.5, arousal: 4, catastrophe: 6.5, izof: 4.6, coping: 7, match: 1, goals: 12, paradox: 4, imagery: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const pingpong = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 → 1 → 0 over one loop

// ---------- C.1.1 personality: Eysenck's two dimensions; behavior = trait + situation (interactionist) ----------
// x: introvert (−1) to extrovert (+1); y: stable (−1) to neurotic (+1)
export const QUADS = [
  { name: "Koleris", at: [1, 1], is: "ekstrovert, tidak stabil: mudah teruja, impulsif" },
  { name: "Sanguin", at: [1, -1], is: "ekstrovert, stabil: mesra, tidak risau" },
  { name: "Flegmatik", at: [-1, -1], is: "introvert, stabil: tenang, terkawal" },
  { name: "Melankolik", at: [-1, 1], is: "introvert, tidak stabil: cemas, pendiam" },
];
export const TRAIT = [0.45, -0.4];                                // a hypothetical rugby player’s trait position
export const SITUATIONS = [
  { name: "Latihan", d: [0, 0] },
  { name: "Satu perlawanan akhir piala", d: [-0.25, 0.75] },
  { name: "Acara sosial pasukan", d: [0.4, -0.2] },
];
export const behaviorAt = k => [TRAIT[0] + SITUATIONS[k].d[0], TRAIT[1] + SITUATIONS[k].d[1]];

// ---------- C.1.1 HL social learning: a model's shot, and an observer's attempts closing in ----------
export const BANDURA = [
  { key: 'att', name: "Perhatian", is: "pemerhati memberi perhatian kepada model; model yang berstatus tinggi dan serupa paling menarik perhatian" },
  { key: 'ret', name: "Pengekalan", is: "tindakan itu disimpan dalam memori sebagai imej atau perkataan" },
  { key: 'rep', name: "Pengeluaran semula motor", is: "pemerhati mempunyai keupayaan untuk melakukannya dan mencubanya" },
  { key: 'mot', name: "Motivasi", is: "peneguhan, kepada pemerhati atau model, menjadikan pengulangannya berbaloi" },
];
export const MISS0 = 3.5, MISS_R = 0.45;                         // the first attempt lands 3.5 units short; each attempt keeps 45% of the error
export const miss = k => MISS0 * MISS_R ** k;

// ---------- C.1.2 mental toughness: the 4Cs, and performance as pressure rises (illustrative) ----------
export const FOURC = [
  { name: "Kawalan", is: "berasa mengawal kehidupan dan emosi sendiri" },
  { name: "Komitmen", is: "kekal dengan matlamat walaupun menghadapi kemunduran" },
  { name: "Cabaran", is: "melihat tekanan sebagai peluang untuk berkembang, bukan ancaman" },
  { name: "Keyakinan", is: "keyakinan terhadap keupayaan sendiri dan dalam berurusan dengan orang lain" },
];
export const TOUGH = { hi: 0.15, lo: 0.6, top: 0.9 };            // performance = top − k × pressure²
export const toughPerf = (k, x) => TOUGH.top - k * x * x;

// ---------- C.1.2 HL the self-fulfilling prophecy: a loop, and two athletes drifting apart (illustrative) ----------
export const PROPHECY = [
  { key: 'expect', name: "Jangkaan", is: "jurulatih membentuk jangkaan terhadap atlet" },
  { key: 'treat', name: "Layanan", is: "jurulatih melayan atlet sewajarnya: lebih banyak masa, pujian, maklum balas, atau kurang" },
  { key: 'perform', name: "Prestasi", is: "usaha, keyakinan dan prestasi atlet mengikut layanan itu" },
  { key: 'confirm', name: "Pengesahan", is: "prestasi itu seolah-olah mengesahkan jangkaan" },
];
export const PROPH = { start: 60, up: 6, down: 4, laps: 4 };      // a score out of 100; per lap of the loop
export const prophHi = n => PROPH.start + PROPH.up * n, prophLo = n => PROPH.start - PROPH.down * n;

// ---------- C.1.2 HL attribution: Weiner's four causes ----------
export const CAUSES = [
  { key: 'ability', name: "Keupayaan", locus: 'internal', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'effort', name: "Usaha", locus: 'internal', stab: 'unstable', ctrl: 'controllable' },
  { key: 'task', name: "Kesukaran tugasan", locus: 'external', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'luck', name: "Nasib", locus: 'external', stab: 'unstable', ctrl: 'uncontrollable' },
];
export const EVENTS = [
  { said: "“Saya menang kerana saya pandai dalam hal ini”", win: true, cause: 0 },
  { said: "“Saya kalah: angin menentang saya”", win: false, cause: 3 },
  { said: "“Saya kalah: lawan ialah yang terbaik dalam liga”", win: false, cause: 2 },
  { said: "“Saya menang kerana saya berlatih lebih keras”", win: true, cause: 1 },
];

// ---------- C.3.1 achievement motivation (Atkinson): T = (Ms − Maf) × Ps × (1 − Ps) ----------
export const NACH = { ms: 0.9, maf: 0.2 }, NAF = { ms: 0.2, maf: 0.9 };   // two hypothetical athletes
export const tend = (p, P) => (p.ms - p.maf) * P * (1 - P);
export const PS_EX = 0.3;                                         // the worked example: a 30% chance of success
export const psAt = u => 0.04 + 0.92 * smooth(0, 1, u);           // the task's chance of success swept easy ↔ hard

// ---------- C.3.1 HL task and ego orientation: a 5000 m runner's season (hypothetical) ----------
export const RACES = [
  { t: 960, place: 3 }, { t: 952, place: 5 }, { t: 945, place: 2 }, { t: 941, place: 6 },
  { t: 936, place: 4 }, { t: 933, place: 7 }, { t: 929, place: 5 }, { t: 926, place: 8 },
];
export const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
export const GAIN = RACES[0].t - RACES[RACES.length - 1].t;       // seconds improved over the season

// ---------- C.3.2 self-determination: the continuum and the three needs ----------
export const SDT = [
  { name: "Tanpa motivasi", is: "tiada niat untuk bertindak: “Saya tidak nampak apa gunanya”", type: 'none' },
  { name: "Luaran", is: "untuk ganjaran atau untuk mengelakkan hukuman", type: 'extrinsic' },
  { name: "Terintrojeksi", is: "untuk mengelakkan rasa bersalah atau untuk berasa bermakna", type: 'extrinsic' },
  { name: "Dikenal pasti", is: "kerana hasilnya dihargai", type: 'extrinsic' },
  { name: "Bersepadu", is: "kerana ia sesuai dengan diri saya", type: 'extrinsic' },
  { name: "Intrinsik", is: "demi keseronokan aktiviti itu sendiri", type: 'intrinsic' },
];
export const NEEDS = ["Autonomi", "Kecekapan", "Perkaitan"];
// the three needs filling over a season, each with its own timing; the regulation follows their mean
export const needs = u => [smooth(0.05, 0.6, u), smooth(0.15, 0.75, u), smooth(0.25, 0.85, u)].map(x => 0.12 + 0.86 * x);
export const regAt = u => { const n = needs(u); return (n[0] + n[1] + n[2]) / 3; };
export const regIdx = r => Math.min(Math.floor(r * SDT.length), SDT.length - 1);

// ---------- C.3.2 HL cognitive evaluation theory: a reward, felt as controlling or informational (illustrative) ----------
export const MINI = [
  { name: "Teori penilaian kognitif", is: "bagaimana ganjaran dan maklum balas menaikkan atau menurunkan motivasi intrinsik" },
  { name: "Teori integrasi organisma", is: "bagaimana motif ekstrinsik diinternalisasi di sepanjang kontinum" },
  { name: "Teori orientasi kausaliti", is: "kecenderungan tetap seseorang: orientasi autonomi, kawalan atau tidak peribadi" },
  { name: "Teori keperluan psikologi asas", is: "kesejahteraan bergantung pada pemenuhan autonomi, kecekapan dan perhubungan" },
  { name: "Teori kandungan matlamat", is: "matlamat intrinsik (pertumbuhan, hubungan) lebih baik untuk kesejahteraan berbanding matlamat ekstrinsik (wang, imej)" },
  { name: "Teori motivasi perhubungan", is: "hubungan rapat yang menyokong autonomi memenuhi keperluan perhubungan" },
];
export const CET = { weeks: 12, reward: 4, start: 60, ctrl: 40, info: 78, tau: 1.6 };   // a 0–100 interest score
export const cet = (end, w) => w <= CET.reward ? CET.start : end + (CET.start - end) * Math.exp(-(w - CET.reward) / CET.tau);

// ---------- C.3.3 motivational climate: mastery (1) to performance (0); outcomes on a 0–100 scale (illustrative) ----------
export const OUTCOMES = [
  { name: "Keseronokan", lo: 40, hi: 85 }, { name: "Usaha", lo: 45, hi: 85 },
  { name: "Kebimbangan", lo: 75, hi: 30 }, { name: "Niat untuk berhenti", lo: 60, hi: 20 },
];
export const outcome = (o, m) => lerp(o.lo, o.hi, m);
export const climateAt = u => pingpong(u);

// ---------- C.4.1 multidimensional anxiety: the week before a match (illustrative, 0–1) ----------
export const AX = { t0: -7, t1: 1 };                              // days from the start of the match
export const cogA = t => t <= 0 ? 0.5 + 0.04 * (t - AX.t0) : 0.78 - 0.18 * Math.min(t, 1);
export const somA = t => t <= 0 ? 0.15 + 0.65 * Math.exp(t / 0.6) : 0.25 + 0.55 * Math.exp(-t / 0.12);
export const confA = t => 0.62;
export const dayAt = u => AX.t0 + (AX.t1 - AX.t0) * smooth(0.02, 0.92, u);

// ---------- C.4.1 drive theory P = H × D, and the inverted-U ----------
export const DRIVE = { expert: 0.85, novice: 0.25 };             // habit strength of the correct response (illustrative)
export const drive = (h, d) => h > 0.5 ? h * d : 0.55 - 0.45 * d;  // a novice’s dominant response is the wrong one
export const DRIVE_EX = { h: 0.8, d: 0.9 };                       // worked example
export const TASKS = [
  { name: "Lontaran dart", opt: 0.3, w: 0.26, is: "halus dan kompleks: optimum yang rendah" },
  { name: "Lontaran lompat bola keranjang", opt: 0.5, w: 0.3, is: "campuran: optimum yang sederhana" },
  { name: "Terjahan ragbi", opt: 0.75, w: 0.34, is: "kasar dan mudah: optimum yang tinggi" },
];
export const invU = (t, a) => Math.exp(-(((a - t.opt) / t.w) ** 2));
export const arousalAt = u => 0.04 + 0.92 * pingpong(u);
export const ZONES = [[0, 'under-aroused'], [1, 'optimal'], [2, 'over-aroused']];

// ---------- C.4.1 catastrophe theory (Hardy and Fazey): performance against physiological arousal ----------
export const CAT = { peak: 0.68, drop: 0.12, back: 0.36, lowA: 0.5 };
export const calm = a => 0.12 + 0.68 * Math.exp(-(((a - CAT.lowA) / 0.32) ** 2));   // low cognitive anxiety: an inverted-U
export const upper = a => 0.1 + 0.9 * (a / CAT.peak) ** 1.5;      // high cognitive anxiety, arousal rising
export const lower = a => CAT.drop + 0.08 * a;                    // after the catastrophe
// one loop: arousal up the upper branch, the fall, on past it, then back down the lower branch until the recovery point
export function catPath(u) {
  const legs = [[0, 0.4], [0.4, 0.46], [0.46, 0.58], [0.58, 0.88], [0.88, 0.93], [0.93, 1]];
  const k = legs.findIndex(([a, b]) => u >= a && u < b), [a, b] = legs[Math.max(k, 0)], t = smooth(0, 1, (u - a) / (b - a));
  switch (k) {
    case 0: { const x = lerp(0.1, CAT.peak, t); return { a: x, p: upper(x), fall: false, leg: 'up' }; }
    case 1: return { a: CAT.peak, p: lerp(upper(CAT.peak), lower(CAT.peak), t * t), fall: true, leg: 'fall' };
    case 2: { const x = lerp(CAT.peak, 0.9, t); return { a: x, p: lower(x), fall: false, leg: 'past' }; }
    case 3: { const x = lerp(0.9, CAT.back, t); return { a: x, p: lower(x), fall: false, leg: 'down' }; }
    case 4: return { a: CAT.back, p: lerp(lower(CAT.back), upper(CAT.back), t), fall: false, leg: 'recover' };
    default: { const x = lerp(CAT.back, 0.1, t); return { a: x, p: upper(x), fall: false, leg: 'reset' }; }
  }
}

// ---------- C.4.1 IZOF (Hanin): each athlete's own zone on a 20–80 anxiety scale (hypothetical) ----------
export const IZ = { lo: 20, hi: 80 };
export const ATHLETES = [
  { name: "Pemanah", zone: [24, 32] },
  { name: "Pelari pecut", zone: [40, 48] },
  { name: "Ahli gusti", zone: [56, 66] },
];
export const anxAt = u => IZ.lo + 4 + (IZ.hi - IZ.lo - 8) * pingpong(u);
export const inZone = (a, x) => x >= a.zone[0] && x <= a.zone[1];
export const IZ_EX = 45;

// ---------- C.4.2 coping: perceived demands against perceived resources ----------
export const DEMANDS = ["Pesaing yang sedang dalam prestasi terbaik", "Penonton seramai 20 000", "Satu tempat pemilihan dipertaruhkan"];
export const RESOURCES = ["Kecergasan", "Pelan permainan yang telah dilatih", "Sokongan daripada jurulatih"];
export const COPE = [
  { name: "Berfokuskan masalah", ex: "latihan tambahan bagi kemahiran yang lemah, pelan taktikal, pengurusan masa", acts: "pada punca tekanan itu sendiri" },
  { name: "Berfokuskan emosi", ex: "relaksasi, pernafasan, cakap kendiri positif, penilaian semula, sokongan daripada orang lain", acts: "pada perasaan yang ditimbulkannya" },
  { name: "Elakan", ex: "mengalihkan perhatian: gangguan, rehat", acts: "dengan menjauhkan diri seketika" },
];
// the seesaw loop: three demands drop on, the beam tips to stress, a resource and coping bring it back level
export const SEESAW = { k: 0.1 };   // radians of tilt per unit of imbalance
export function balance(u) {
  const d = [0.08, 0.2, 0.32].map(t => smooth(t, t + 0.06, u)), r = [0.5, 0.62, 0.74].map(t => smooth(t, t + 0.06, u));
  const out = smooth(0.94, 1, u);
  return { d: d.map(x => x * (1 - out)), r: r.map(x => x * (1 - out)), tilt: d.reduce((a, b) => a + b, 0) - r.reduce((a, b) => a + b, 0) };
}

// ---------- C.4.2 HL matching coping to control ----------
export const STRESSORS = [
  { name: "Servis kedua yang lemah", ctrl: true },
  { name: "Keputusan pengadil", ctrl: false },
  { name: "Tidak mengetahui taktik lawan", ctrl: true },
  { name: "Hujan pada hari perlawanan", ctrl: false },
];
export const fits = (s, problem) => s.ctrl === problem;          // the goodness-of-fit hypothesis

// ---------- C.5.1 goal setting: a 5000 m runner's goals ----------
export const RUN5K = { d: 5000, lap: 400, goal: 930 };            // goal time 15:30 (930 s)
export const LAPS = RUN5K.d / RUN5K.lap;                          // 12.5 laps
export const LAP_T = RUN5K.goal / LAPS;                           // 74.4 s a lap
export const KM_T = RUN5K.goal / (RUN5K.d / 1000);                // 186 s a kilometer
export const SPLITS = [74.0, 74.9, 74.6, 74.1, 74.8, 74.2, 74.5, 74.3, 74.9, 74.0, 74.4, 74.6];   // first 12 laps (hypothetical)
export const LEVELS = [
  { name: "Matlamat hasil", ex: "memenangi perlawanan akhir wilayah", is: "keputusan, berbanding orang lain" },
  { name: "Matlamat prestasi", ex: `berlari 5000 m dalam ${mmss(RUN5K.goal)}`, is: "piawaian yang ditetapkan terhadap diri sendiri" },
  { name: "Matlamat proses", ex: "bahu santai, pusingan 74–75 s", is: "apa yang perlu dilakukan semasa beraksi" },
];
export const SMART = [['S', "Spesifik"], ['M', "Boleh diukur"], ['A', "Boleh dicapai"], ['R', "Realistik"], ['T', 'Time-bound']];

// ---------- C.5.1 HL the goal-setting paradox: harder goals help until commitment collapses (illustrative) ----------
export const GOAL = { knee: 0.7 };
export const commit = d => d <= GOAL.knee ? 1 : Math.max(1 - (d - GOAL.knee) / (1 - GOAL.knee) * 0.8, 0.2);
export const goalPerf = d => (0.3 + 0.6 * d) * commit(d);
export const diffAt = u => 0.05 + 0.9 * pingpong(u);

// ---------- C.5.2 HL imagery: PETTLEP, and the two perspectives ----------
export const PETTLEP = [
  ["Fizikal", "bayangkan dalam kedudukan dan pakaian kemahiran sebenar"], ["Persekitaran", "bayangkan lokasi sebenar, atau berimej di sana"],
  ["Tugasan", "bayangkan kemahiran sebenar pada tahap sendiri"], ["Masa", "bayangkan pada kelajuan yang sama dengan yang sebenar"],
  ["Pembelajaran", "kemas kini imej apabila kemahiran bertambah baik"], ["Emosi", "rasakan emosi acara sebenar"],
  ["Perspektif", "dalaman (melalui mata sendiri) atau luaran (sebagai penonton)"],
];
export const SHOT = { real: 4.2 };                                // a free-throw routine, seconds (hypothetical)
export const VIEWS = [{ name: "Dalaman", is: "melalui mata sendiri: apa yang akan dilihat dan dirasai" }, { name: "Luaran", is: "sebagai penonton yang menonton diri sendiri, seperti video" }];
