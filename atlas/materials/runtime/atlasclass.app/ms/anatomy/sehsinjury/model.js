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
  { key: 'previous', kind: 'intrinsic', name: "Kecederaan terdahulu", why: "peramal tunggal yang paling kuat: tisu parut, kelemahan, gerakan yang berubah" },
  { key: 'age', kind: 'intrinsic', name: "Umur dan pertumbuhan", why: "plat pertumbuhan pada orang muda; pembaikan lebih perlahan dan tisu kurang kenyal apabila meningkat usia" },
  { key: 'imbalance', kind: 'intrinsic', name: "Ketidakseimbangan otot", why: "cth. otot hamstring yang lemah berbanding otot kuadrisep yang kuat" },
  { key: 'flex', kind: 'intrinsic', name: "Fleksibiliti", why: "terlalu sedikit (otot tegang) atau terlalu banyak (sendi longgar)" },
  { key: 'fitness', kind: 'intrinsic', name: "Kecergasan dan keletihan", why: "otot yang letih kurang melindungi sendi dan teknik merosot" },
  { key: 'align', kind: 'intrinsic', name: "Penjajaran", why: "cth. tapak kaki rata, lutut valgus, perbezaan panjang kaki" },
  { key: 'load', kind: 'extrinsic', name: "Kesilapan latihan", why: "terlalu banyak, terlalu cepat: peningkatan beban secara mendadak" },
  { key: 'surface', kind: 'extrinsic', name: "Permukaan", why: "permukaan yang keras, tidak rata atau licin" },
  { key: 'equip', kind: 'extrinsic', name: "Peralatan", why: "kasut yang haus, alat pelindung yang tidak sesuai" },
  { key: 'weather', kind: 'extrinsic', name: "Persekitaran", why: "panas, sejuk, hujan, cahaya malap" },
  { key: 'contact', kind: 'extrinsic', name: "Pemain lain", why: "perlanggaran, permainan kasar, lawan yang tidak setanding" },
  { key: 'coach', kind: 'extrinsic', name: "Kejurulatihan dan peraturan", why: "teknik yang diajar tidak betul, peraturan tidak dikuatkuasakan" },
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
  { name: "Patah tulang tekanan", ex: "tibia atau tulang metatarsal selepas jarak larian meningkat secara mendadak" },
  { name: "Sindrom tekanan tibia medial", ex: "\"shin splints\"" },
  { name: "Epikondilalgia lateral", ex: "\"siku tenis\"" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "Terseliuh (sprain)", tissue: "ligamen (tulang ke tulang)", ex: "buku lali yang terpusing ke dalam meregangkan ligamen talofibular anterior" },
  { key: 'strain', name: "Tertarik (strain)", tissue: "otot atau tendon", ex: "otot hamstring tertarik semasa memecut" },
  { key: 'contusion', name: "Lebam (kontusio)", tissue: "otot, akibat hentaman langsung", ex: "\"kaki mati\": lutut terkena paha" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "terenggang, koyakan mikroskopik; sakit ringan, sendi stabil" },
  { g: 'II', torn: 0.5, is: "koyakan separa; bengkak, lebam, sedikit kehilangan fungsi" },
  { g: 'III', torn: 1, is: "putus sepenuhnya; selalunya kurang sakit berbanding gred II, tetapi tiada kestabilan atau fungsi" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "Melintang", is: "lurus melintangi tulang; hentaman langsung" },
  { key: 'oblique', name: "Serong", is: "pada sudut merentasi batang tulang" },
  { key: 'spiral', name: "Lingkaran", is: "melilit pada batang tulang; daya memulas (kaki yang tertanam, pengikat ski)" },
  { key: 'comminuted', name: "Remuk", is: "tiga serpihan atau lebih; hentaman bertenaga tinggi" },
  { key: 'greenstick', name: "Greenstick", is: "membengkok dan retak pada satu sisi; tulang muda yang fleksibel" },
  { key: 'avulsion', name: "Avulsi", is: "tendon atau ligamen menarik sekeping tulang" },
  { key: 'stress', name: "Tekanan", is: "retakan halus akibat beban berulang; kecederaan guna lebih" },
];
export const OPEN_CLOSED = { closed: "kulit tidak terkoyak", open: "tulang patah menembusi kulit: risiko jangkitan" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["mendarat dengan lutut hampir lurus", "lutut runtuh ke dalam (valgus)", "memintas atau berputar pada kaki yang tertanam", "nyahpecutan secara mendadak"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "Aktiviti terhad gejala", is: "aktiviti harian yang tidak memburukkan gejala" },
  { step: 2, name: "Senaman aerobik", is: "ringan, kemudian sederhana: berjalan, berbasikal statik" },
  { step: 3, name: "Senaman khusus sukan individu", is: "latihan berlari atau meluncur di luar pasukan, tiada hentaman pada kepala" },
  { step: 4, name: "Latihan tanpa sentuhan", is: "latihan yang lebih sukar, hantaran; boleh menambah latihan rintangan" },
  { step: 5, name: "Latihan sentuhan penuh", is: "selepas pelepasan perubatan" },
  { step: 6, name: "Kembali kepada sukan", is: "permainan biasa" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["sakit kepala atau \"tekanan di kepala\"", "pening, masalah keseimbangan", "keliru, berasa \"berkabus\"", 'nausea', "penglihatan kabur, sensitif terhadap cahaya", "kehilangan kesedaran (dalam minoriti kes)"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "Peningkat nadi", is: "5–10 min kerja aerobik ringan: kadar denyutan jantung, aliran darah dan suhu otot meningkat" },
  { name: "Mobiliti", is: "regangan dinamik merentasi julat gerakan yang digunakan dalam sukan itu" },
  { name: "Khusus sukan", is: "latihan dan pecutan pendek pada keamatan yang meningkat" },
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
export const zoneOf = r => r > ZONE.danger ? "zon bahaya: risiko kecederaan jauh lebih tinggi" : r > ZONE.hi ? "di atas titik optimum" : r >= ZONE.lo ? "titik optimum" : "kurang bersedia: beban terlalu sedikit";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "Perlindungan"], ['R', "Baki"], ['I', "Ais"], ['C', "Mampatan"], ['E', "Ketinggian"]];
export const POLICE = [['P', "Perlindungan"], ['OL', "Pembebanan optimum"], ['I', "Ais"], ['C', "Mampatan"], ['E', "Ketinggian"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "Keradangan", from: 0, peak: 1.5, to: 6, is: "pendarahan berhenti, bengkak, sakit; sel darah putih membersihkan serpihan" },
  { key: 'prolif', name: "Pembaikan (percambahan)", from: 2, peak: 12, to: 42, is: "saluran darah baharu; fibroblas membentuk kolagen sebagai parut" },
  { key: 'remodel', name: "Pemodelan semula", from: 21, peak: 120, to: 365, is: "kolagen disusun semula mengikut garis tegasan apabila beban kembali" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "Lindungi", is: "mengawal sakit dan bengkak; melindungi tisu yang sedang sembuh" },
  { name: "Mobiliti", is: "pulihkan julat gerakan" },
  { name: "Kekuatan", is: "membina semula kekuatan, daya tahan dan proprioseptsi (papan keseimbangan)" },
  { name: "Fungsi", is: "berlari, mengelak, melompat: latihan khusus sukan" },
  { name: "Kembali bermain", is: "latihan penuh, kemudian pertandingan, setelah kriteria dipenuhi" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
