// Training: every number the pages quote and the figure draws. Training science is the standard textbook account
// (components of fitness, principles of training, FITT, methods, periodization); the resistance-training ranges are
// the NSCA's (Essentials of Strength Training and Conditioning, 4th ed.); activity guidelines are the WHO's (2020).
// The athlete profile, the fitness response, the plans, the heart-rate traces and the season are hypothetical or
// illustrative, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { components: 22, overload: 16, fitt: 16, zones: 16, methods: 15, circuit: 16, period: 16, warm: 16, benefits: 14, heart: 12, groups: 15 };
export const STILL = { components: 1, overload: 13.5, fitt: 12, zones: 12, methods: 6, circuit: 3, period: 9, warm: 9, benefits: 12, heart: 3, groups: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- components of fitness; score: a hypothetical soccer midfielder's profile out of 10 ----------
export const COMPONENTS = [
  { key: 'cardio', name: "Daya tahan kardiorespirasi", kind: 'health', is: "memasok oksigen ke otot yang bekerja dalam waktu lama", test: "tes kebugaran bertahap", score: 9 },
  { key: 'strength', name: "Kekuatan otot", kind: 'health', is: "gaya terbesar yang dapat dikerahkan otot sekali", test: "satu repetisi maksimum (1RM)", score: 6 },
  { key: 'mendure', name: "Daya tahan otot", kind: 'health', is: "mengulang kontraksi tanpa lelah", test: "push-up atau sit-up dalam 60 s", score: 8 },
  { key: 'flex', name: "Kelenturan", kind: 'health', is: "rentang gerak pada sebuah sendi", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "Komposisi tubuh", kind: 'health', is: "bagian lemak dan massa tanpa lemak", test: "lipatan kulit atau impedansi bioelektrik", score: 7 },
  { key: 'agility', name: "Kelincahan", kind: 'skill', is: "mengubah arah dengan cepat secara terkendali", test: "lari kelincahan Illinois", score: 8 },
  { key: 'balance', name: "Neraca", kind: 'skill', is: "menjaga pusat massa tetap di atas bidang tumpu", test: "tes berdiri bangau", score: 6 },
  { key: 'coord', name: "Koordinasi", kind: 'skill', is: "menggerakkan bagian tubuh secara mulus bersama-sama", test: "lempar tangkap dinding bergantian tangan", score: 7 },
  { key: 'power', name: "Daya", kind: 'skill', is: "kekuatan yang dikerahkan dengan cepat (gaya × kecepatan)", test: "lompat vertikal", score: 6 },
  { key: 'reaction', name: "Waktu reaksi", kind: 'skill', is: "waktu dari rangsangan sampai mulainya respons", test: "tes jatuhan penggaris", score: 7 },
  { key: 'speed', name: "Laju", kind: 'skill', is: "menggerakkan tubuh atau bagiannya dengan cepat", test: "sprint 30 m", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "Kekhususan", is: "adaptasi sesuai dengan latihannya: sistem energi, otot, dan gerakan yang dipakai" },
  { key: 'prog', name: "Progresi", is: "naikkan beban secara bertahap seiring tubuh beradaptasi" },
  { key: 'over', name: "Beban lebih", is: "bekerja lebih keras daripada yang biasa dialami tubuh, melalui frekuensi, intensitas, atau waktu" },
  { key: 'rev', name: "Reversibilitas", is: "berhenti berlatih dan adaptasi hilang (detraining)" },
  { key: 'var', name: "Variasi", is: "ubah sesi agar motivasi terjaga dan menghindari pemakaian berlebih" },
  { key: 'rec', name: "Pemulihan", is: "adaptasi terjadi pada istirahat di antara sesi" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "baru mulai", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "delapan minggu kemudian", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "sangat ringan: pemulihan" }, { p: [0.6, 0.7], name: "ringan: dasar aerobik" }, { p: [0.7, 0.8], name: "sedang: kebugaran aerobik" },
  { p: [0.8, 0.9], name: "berat: sekitar ambang laktat" }, { p: [0.9, 1.0], name: "maksimal: anaerobik, usaha singkat" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "Kontinu", is: "kerja stabil dan sedang selama 20 menit atau lebih", f: () => 65 },
  { key: 'interval', name: "Interval", is: "rangkaian kerja berat dengan istirahat terencana: di sini 3 menit bekerja, 2 menit istirahat", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "Fartlek", is: "“permainan kecepatan”: perubahan kecepatan yang tidak direncanakan pada medan yang bervariasi", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "Kekuatan", reps: "6 atau kurang", load: "85% dari 1RM atau lebih", sets: '2–6', rest: "2–5 menit" },
  { goal: "Hipertrofi", reps: '6–12', load: "67–85% dari 1RM", sets: '3–6', rest: "30–90 s" },
  { goal: "Daya tahan otot", reps: "12 atau lebih", load: "67% dari 1RM atau kurang", sets: '2–3', rest: "30 s atau kurang" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["Squat", 'Push-ups', 'Step-ups', "Papan", "Burpee", "Lunge", 'Sit-ups', "Lompat tali"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "Persiapan umum", from: 0, to: 14, does: "volume tinggi, intensitas lebih rendah: membangun dasar aerobik dan kekuatan umum" },
  { key: 'specp', name: "Persiapan khusus", from: 14, to: 26, does: "lebih banyak kerja khusus cabang olahraga; intensitas naik saat volume mulai turun" },
  { key: 'comp', name: "Kompetisi", from: 26, to: 46, does: "intensitas tinggi, volume lebih rendah; tapering sebelum pertandingan utama" },
  { key: 'trans', name: "Transisi", from: 46, to: 52, does: "istirahat aktif: pulih secara fisik dan mental" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "Pemanasan", from: 0, to: 12 }, { key: 'main', name: "Sesi utama", from: 12, to: 48 }, { key: 'cd', name: "Pendinginan", from: 48, to: 60 }];
export const sessHr = t => t < 12 ? 75 + 65 * smooth(0, 12, t) : t < 48 ? 150 + 18 * Math.sin(2 * Math.PI * (t - 12) / 12) ** 2 : 150 - 60 * smooth(48, 60, t);

// ---------- benefits: WHO (2020) guidelines and a hypothetical week of moderate activity ----------
export const WHO = {
  adults: { moderate: [150, 300], vigorous: [75, 150], strength: 2 },
  youth: { daily: 60, vigorousDays: 3 },
  older: { balanceDays: 3 },
};
export const ACTIVE = [30, 0, 30, 30, 0, 30, 30];                         // minutes of moderate activity each day
export const ACTIVE_TOT = ACTIVE.reduce((a, b) => a + b, 0);
export const cumAt = d => { let s = 0; for (let i = 0; i < ACTIVE.length; i++) s += ACTIVE[i] * Math.min(Math.max(d - i, 0), 1); return s; };

// ---------- the trained heart: the same cardiac output from fewer, bigger beats (hypothetical values) ----------
export const HEARTS = [
  { key: 'untrained', name: "Tidak terlatih", hr: 70, sv: 72 },
  { key: 'trained', name: "Terlatih ketahanan", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "Anak dan remaja (5–17)", scale: 0.72, rx: `rata-rata ${WHO.youth.daily} menit sehari aktivitas sedang sampai berat; aktivitas berat serta penguat otot dan tulang pada sedikitnya ${WHO.youth.vigorousDays} hari seminggu` },
  { key: 'older', name: "Lansia (65+)", scale: 0.96, rx: `seperti orang dewasa, ditambah latihan keseimbangan dan kekuatan pada sedikitnya ${WHO.older.balanceDays} hari seminggu untuk mencegah jatuh` },
  { key: 'chronic', name: "Orang dewasa dengan kondisi kronis", scale: 1, rx: "disaring dahulu; mulai rendah dan maju perlahan; intensitas menurut RPE atau uji bicara jika obat mengubah denyut jantung" },
];
export const BORG = [6, 20];
