// Injury: every number the pages quote and the figure draws. Injury types, healing phases and the stages of
// rehabilitation are the textbook account; return-to-sport after concussion follows the graded strategy of the
// Concussion in Sport Group (Amsterdam consensus, 2022); the acute:chronic workload ratio and its zones follow
// Gabbett (Br J Sports Med 2016). The tissue-load traces, stress–strain curves and the training diary are illustrative
// or hypothetical, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { risk: 24, overuse: 16, soft: 12, bone: 21, knee: 8, concussion: 6, warm: 12, acwr: 20, healing: 16, rehab: 15 };
export const STILL = { risk: 1, overuse: 13, soft: 9, bone: 7.5, knee: 4.5, concussion: 2.2, warm: 9, acwr: 15.4, healing: 6, rehab: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- risk factors ----------
export const RISKS = [
  { key: 'previous', kind: 'intrinsic', name: "Cedera sebelumnya", why: "prediktor tunggal terkuat: jaringan parut, kelemahan, gerakan yang berubah" },
  { key: 'age', kind: 'intrinsic', name: "Usia dan pertumbuhan", why: "lempeng pertumbuhan pada usia muda; perbaikan yang lebih lambat dan jaringan yang kurang elastis pada usia lanjut" },
  { key: 'imbalance', kind: 'intrinsic', name: "Ketidakseimbangan otot", why: "mis. otot hamstring yang lemah dibandingkan kuadrisep yang kuat" },
  { key: 'flex', kind: 'intrinsic', name: "Kelenturan", why: "terlalu sedikit (otot kaku) atau terlalu banyak (sendi longgar)" },
  { key: 'fitness', kind: 'intrinsic', name: "Kebugaran dan kelelahan", why: "otot yang lelah kurang melindungi sendi dan teknik menurun" },
  { key: 'align', kind: 'intrinsic', name: "Keselarasan", why: "mis. telapak kaki datar, lutut valgus, perbedaan panjang tungkai" },
  { key: 'load', kind: 'extrinsic', name: "Kesalahan latihan", why: "terlalu banyak, terlalu cepat: beban naik mendadak" },
  { key: 'surface', kind: 'extrinsic', name: "Permukaan", why: "tanah keras, tidak rata, atau licin" },
  { key: 'equip', kind: 'extrinsic', name: "Peralatan", why: "sepatu aus, alat pelindung yang tidak pas" },
  { key: 'weather', kind: 'extrinsic', name: "Lingkungan", why: "panas, dingin, hujan, penerangan buruk" },
  { key: 'contact', kind: 'extrinsic', name: "Pemain lain", why: "tabrakan, permainan kasar, lawan yang tidak sebanding" },
  { key: 'coach', kind: 'extrinsic', name: "Kepelatihan dan peraturan", why: "teknik yang salah diajarkan, aturan tidak ditegakkan" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "Tendinopati", ex: "tendon Achilles atau tendon patela pada pelari dan pelompat" },
  { name: "Fraktur stres", ex: "tibia atau tulang metatarsal setelah jarak lari naik mendadak" },
  { name: "Sindrom stres tibia medial", ex: "\"shin splints\"" },
  { name: "Epikondilalgia lateral", ex: "\"tennis elbow\"" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "Keseleo", tissue: "ligamen (tulang ke tulang)", ex: "pergelangan kaki yang terbalik meregangkan ligamen talofibular anterior" },
  { key: 'strain', name: "Regangan otot", tissue: "otot atau tendon", ex: "otot hamstring tertarik saat sprint" },
  { key: 'contusion', name: "Memar", tissue: "otot, akibat benturan langsung", ex: "\"dead leg\": lutut menghantam paha" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "teregang, robekan mikroskopis; nyeri ringan, sendi stabil" },
  { g: 'II', torn: 0.5, is: "robekan sebagian; bengkak, memar, sebagian fungsi hilang" },
  { g: 'III', torn: 1, is: "putus total; sering kurang nyeri dibandingkan derajat II, tetapi tanpa stabilitas dan fungsi" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "Transversal", is: "lurus melintang tulang; benturan langsung" },
  { key: 'oblique', name: "Oblik", is: "miring melintasi batang tulang" },
  { key: 'spiral', name: "Spiral", is: "melilit batang tulang; gaya memutar (kaki yang tertanam, pengikat ski)" },
  { key: 'comminuted', name: "Kominutif", is: "tiga pecahan atau lebih; benturan berenergi tinggi" },
  { key: 'greenstick', name: "Greenstick", is: "menekuk dan retak di satu sisi; tulang muda yang lentur" },
  { key: 'avulsion', name: "Avulsi", is: "tendon atau ligamen menarik lepas serpihan tulang" },
  { key: 'stress', name: "Stres", is: "retakan halus akibat pembebanan berulang; cedera akibat pemakaian berlebih" },
];
export const OPEN_CLOSED = { closed: "kulit tidak robek", open: "tulang menembus kulit: risiko infeksi" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["mendarat dengan lutut hampir lurus", "lutut runtuh ke dalam (valgus)", "berbelok atau berputar dengan kaki yang menapak", "perlambatan mendadak"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "Aktivitas yang dibatasi gejala", is: "aktivitas harian yang tidak memperburuk gejala" },
  { step: 2, name: "Olahraga aerobik", is: "ringan, lalu sedang: berjalan, bersepeda statis" },
  { step: 3, name: "Latihan individual khusus cabang olahraga", is: "latihan lari atau skating terpisah dari tim, tanpa benturan kepala" },
  { step: 4, name: "Latihan tanpa kontak", is: "latihan yang lebih berat, mengumpan; boleh ditambah latihan beban" },
  { step: 5, name: "Latihan dengan kontak penuh", is: "setelah izin medis" },
  { step: 6, name: "Kembali berolahraga", is: "bermain pertandingan normal" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["sakit kepala atau \"tekanan di kepala\"", "pusing, gangguan keseimbangan", "bingung, merasa \"berkabut\"", 'nausea', "penglihatan kabur, peka terhadap cahaya", "kehilangan kesadaran (pada sebagian kecil kasus)"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "Peningkat denyut", is: "5–10 menit kerja aerobik ringan: denyut jantung, aliran darah, dan suhu otot naik" },
  { name: "Mobilitas", is: "peregangan dinamis pada rentang gerak yang dipakai cabang olahraga itu" },
  { name: "Khusus cabang olahraga", is: "latihan dan akselerasi singkat dengan intensitas meningkat" },
];

// ---------- load management: the acute:chronic workload ratio (hypothetical diary) ----------
export const SESSION = { rpe: 7, min: 90 }, SESSION_AU = SESSION.rpe * SESSION.min;   // session-RPE load, arbitrary units
export const WEEKS = [1700, 1800, 1900, 1850, 2000, 2050, 1950, 3800, 2200, 2100];       // weekly load (AU)
export const chronicAt = i => { const w = WEEKS.slice(Math.max(0, i - 3), i + 1); return w.reduce((a, b) => a + b, 0) / w.length; };
export const acwrAt = i => WEEKS[i] / chronicAt(i);
export const ZONE = { lo: 0.8, hi: 1.3, danger: 1.5 };
export const SPIKE_WEEK = WEEKS.indexOf(Math.max(...WEEKS));
export const SPIKE_ACWR = acwrAt(SPIKE_WEEK), SPIKE_CHRONIC = chronicAt(SPIKE_WEEK);
export const weekAt = u => Math.min(Math.floor(WEEKS.length * smooth(0.02, 0.9, u) * 0.9999), WEEKS.length - 1);
export const zoneOf = r => r > ZONE.danger ? "zona bahaya: risiko cedera jauh lebih tinggi" : r > ZONE.hi ? "di atas titik optimal" : r >= ZONE.lo ? "titik optimal" : "kurang siap: beban terlalu sedikit";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "Perlindungan"], ['R', "Sisa"], ['I', "Es"], ['C', "Tekanan"], ['E', "Elevasi"]];
export const POLICE = [['P', "Perlindungan"], ['OL', "Pembebanan optimal"], ['I', "Es"], ['C', "Tekanan"], ['E', "Elevasi"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "Peradangan", from: 0, peak: 1.5, to: 6, is: "perdarahan berhenti, bengkak, nyeri; sel darah putih membersihkan serpihan" },
  { key: 'prolif', name: "Perbaikan (proliferasi)", from: 2, peak: 12, to: 42, is: "pembuluh darah baru; fibroblas membentuk kolagen sebagai jaringan parut" },
  { key: 'remodel', name: "Remodeling", from: 21, peak: 120, to: 365, is: "kolagen disusun ulang searah garis tegangan saat beban kembali" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "Lindungi", is: "mengendalikan nyeri dan bengkak; melindungi jaringan yang sedang sembuh" },
  { name: "Mobilitas", is: "memulihkan rentang gerak" },
  { name: "Kekuatan", is: "membangun kembali kekuatan, daya tahan, dan propriosepsi (papan keseimbangan)" },
  { name: "Fungsi", is: "berlari, berbelok, melompat: latihan khusus cabang olahraga" },
  { name: "Kembali bermain", is: "latihan penuh, lalu pertandingan, setelah kriterianya terpenuhi" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
