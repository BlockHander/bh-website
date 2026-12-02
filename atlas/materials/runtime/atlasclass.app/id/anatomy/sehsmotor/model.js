// Motor learning: every number the pages quote and the figure draws. The theory is the textbook's (skill and ability,
// classification continua, the information processing model, Hick's law, the multi-store model of memory, Fitts and
// Posner's stages, practice, transfer, feedback, learning curves, Nideffer's attentional styles). Hick's constants,
// scatter sizes, practice plans and curves are hypothetical or illustrative, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { ability: 16, classify: 24, ipm: 8, hick: 16, memory: 12, stages: 18, practice: 16, transfer: 12, feedback: 8, curves: 20, selective: 8, nideffer: 16 };
export const STILL = { ability: 1, classify: 2.6, ipm: 3, hick: 13, memory: 5, stages: 9, practice: 9, transfer: 9, feedback: 6, curves: 3, selective: 4, nideffer: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- skill and ability ----------
export const ABILITIES = ["Koordinasi", "Neraca", "Waktu reaksi", "Daya", "Laju", "Kelenturan", "Ketangkasan tangan", "Kekuatan"];
export const SKILLS = [
  { name: "Servis tenis", uses: [0, 1, 3, 5] },
  { name: "Handstand", uses: [1, 5, 7] },
  { name: "Start sprint", uses: [2, 3, 4] },
  { name: "Tembakan panahan", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "Lingkungan", ends: ['open', 'closed'], is: "seberapa banyak lingkungan berubah selama keterampilan dilakukan" },
  { key: 'org', name: "Kontinuitas", ends: ['discrete', 'continuous'], mid: 'serial', is: "awal dan akhir yang jelas, sebuah rantai, atau tanpa awal dan akhir yang jelas" },
  { key: 'mus', name: "Otot", ends: ['gross', 'fine'], is: "kelompok otot besar, atau gerakan kecil yang presisi" },
  { key: 'pace', name: "Irama", ends: ["diatur dari luar", 'self-paced'], is: "siapa yang mengendalikan waktu: lingkungan atau pelaku" },
];
export const CSKILLS = [
  { name: "Pukulan reli tenis", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "Putt golf", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "Lompat tiga kali", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "Renang gaya bebas", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "Menggiring bola melewati pemain bertahan", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "Lemparan dart", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "Masukan", is: "indra menangkap tampilan: penglihatan, pendengaran, sentuhan, propriosepsi" },
  { key: 'perception', name: "Persepsi", is: "perhatian selektif menyaring yang penting; dikenali dengan membandingkannya pada memori" },
  { key: 'decision', name: "Pengambilan keputusan", is: "sebuah respons dipilih dan program geraknya dipanggil" },
  { key: 'output', name: "Keluaran", is: "program dikirim ke otot: gerakannya" },
  { key: 'feedback', name: "Umpan balik", is: "informasi tentang gerakan kembali ke masukan" },
];

// ---------- reaction time and Hick's law: RT = a + b log2 N (hypothetical constants) ----------
export const HICK = { a: 0.18, b: 0.15 };                         // s, and s per bit
export const rt = N => HICK.a + HICK.b * Math.log2(N);
export const NS = [1, 2, 4, 8];
export const MOVE = 0.12;                                        // movement time in the example (s)
export const RULER = { d: 0.20, g: 9.81 }, RULER_T = Math.sqrt(2 * RULER.d / RULER.g);   // a ruler-drop test
export const NMAX = 8;
export const hickN = u => 1 + (NMAX - 1) * smooth(0.05, 0.85, u);   // the number of choices sweeps 1 → 8

// ---------- memory: the multi-store model ----------
export const STORES = [
  { key: 'sensory', name: "Penyimpan sensorik", holds: "semua yang ditangkap indra", lasts: "kurang dari satu detik" },
  { key: 'stm', name: "Memori jangka pendek", holds: "sekitar 7 ± 2 butir", lasts: "sekitar 20–30 detik jika tidak diulang" },
  { key: 'ltm', name: "Memori jangka panjang", holds: "praktis tak terbatas", lasts: "seumur hidup: program motorik yang telah dikuasai" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "Kognitif", sd: 6.0, is: "mencari tahu apa yang harus dilakukan: banyak kesalahan, patah-patah, butuh peragaan dan banyak umpan balik" },
  { key: 'associative', name: "Asosiatif", sd: 3.0, is: "berlatih: kesalahan lebih sedikit dan lebih kecil; mulai memakai umpan balik intrinsik" },
  { key: 'autonomous', name: "Otonom", sd: 1.2, is: "otomatis: konsisten, lancar, perhatian bebas untuk taktik" },
];
export const DARTS = 12;
export const perfAt = n => 1 - Math.exp(-n / 25);                 // proportion of maximum performance after n sessions
export const SESSIONS = 100;
export const stageOf = n => n < 20 ? 0 : n < 60 ? 1 : 2;

// ---------- practice: massed against distributed (minutes) ----------
export const MASSED = { blocks: 1, work: 48, rest: 0 }, DIST = { blocks: 4, work: 12, rest: 4 };
export const total = p => p.blocks * p.work + (p.blocks - 1) * p.rest;
export const WORK_REST = DIST.work / DIST.rest;
export const PRACTICE = [
  { name: "Terpusat", is: "latihan panjang dengan sedikit atau tanpa istirahat", when: "keterampilan diskret yang sederhana; pelaku yang bugar, termotivasi, berpengalaman" },
  { name: "Terdistribusi", is: "latihan yang diselingi istirahat atau kegiatan lain", when: "keterampilan kontinu, kompleks, atau melelahkan; pemula" },
  { name: "Tetap (latihan drill)", is: "gerakan yang sama diulang dalam lingkungan yang stabil", when: "keterampilan tertutup: lemparan bebas, ayunan golf" },
  { name: "Variabel", is: "keterampilan yang dilatih dalam kondisi yang berubah-ubah", when: "keterampilan terbuka: mengumpan dalam situasi pertandingan; membangun skema" },
  { name: "Seluruhnya", is: "keterampilan dilatih sekaligus", when: "keterampilan kontinu dan cepat yang tidak dapat dipecah: guling roda" },
  { name: "Bagian (dan keseluruhan–bagian–keseluruhan)", is: "subrutin yang dilatih terpisah, lalu disatukan kembali", when: "keterampilan serial kompleks dengan bagian yang dapat dipisah: servis tenis, lompat jangkit" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "Positif", shift: 0.22, is: "mempelajari satu keterampilan membantu yang lain: gerak kaki bulu tangkis ke skuas" },
  { key: 'zero', name: "Nol", shift: 0, is: "tanpa pengaruh: renang dan panahan" },
  { key: 'neg', name: "Negatif", shift: -0.15, is: "mempelajari satu keterampilan menghambat yang lain: jentikan pergelangan tangan skuas pada forehand tenis" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "Intrinsik", is: "dari indra pelaku sendiri, mis. rasa pada tongkat putt (kinestesis)" },
  { name: "Ekstrinsik (tambahan)", is: "dari luar: pelatih, video, papan skor" },
  { name: "Pengetahuan tentang hasil", is: "tentang hasilnya: \"kurang 18 cm\"" },
  { name: "Pengetahuan tentang performa", is: "tentang gerakannya: \"muka tongkat terbuka saat kontak\"" },
  { name: "Bersamaan / akhir", is: "selama gerakan / setelahnya" },
  { name: "Positif / negatif", is: "apa yang sudah baik / apa yang perlu dikoreksi" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "Linear", fn: t => t, is: "peningkatan stabil: jarang terjadi dalam praktik" },
  { key: 'neg', name: "Berakselerasi negatif", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "kemajuan cepat di awal yang kemudian melandai: keterampilan sederhana, pembelajar cepat" },
  { key: 'pos', name: "Berakselerasi positif", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "lambat di awal, lalu cepat: keterampilan kompleks" },
  { key: 's', name: "Berbentuk S", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "lambat, cepat, lalu mendatar" },
  { key: 'plateau', name: "Plato", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "bagian datar tanpa peningkatan, lalu kemajuan berlanjut lagi" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "bola", on: true }, { name: "raket pemain yang melakukan servis", on: true }, { name: "lambungan bola oleh pemain servis", on: true },
  { name: "kebisingan penonton", on: false }, { name: "lampu kilat kamera", on: false }, { name: "papan skor", on: false }, { name: "burung di atas kepala", on: false }, { name: "wasit", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "Eksternal luas", width: 'broad', dir: 'external', ex: "seorang point guard membaca seluruh lapangan saat transisi" },
  { key: 'bi', name: "Internal luas", width: 'broad', dir: 'internal', ex: "seorang pelatih atau kapten menyusun taktik saat turun minum" },
  { key: 'ni', name: "Internal sempit", width: 'narrow', dir: 'internal', ex: "seorang pelompat tinggi mengulang awalan dan menenangkan gugup" },
  { key: 'ne', name: "Eksternal sempit", width: 'narrow', dir: 'external', ex: "pemukul yang mengikuti bola hingga mengenai pemukul" },
];
