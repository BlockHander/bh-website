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
export const ABILITIES = ["Penyelarasan", "Neraca", "Masa tindak balas", "Kuasa", "Laju", "Fleksibiliti", "Kemahiran tangan", "Kekuatan"];
export const SKILLS = [
  { name: "Servis tenis", uses: [0, 1, 3, 5] },
  { name: "Berdiri tangan", uses: [1, 5, 7] },
  { name: "Permulaan pecutan", uses: [2, 3, 4] },
  { name: "Panahan", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "Persekitaran", ends: ['open', 'closed'], is: "sejauh mana persekitaran berubah semasa kemahiran dilakukan" },
  { key: 'org', name: "Keselanjutan", ends: ['discrete', 'continuous'], mid: 'serial', is: "permulaan dan pengakhiran yang jelas, satu rantaian, atau tiada permulaan dan pengakhiran yang jelas" },
  { key: 'mus', name: "Otot", ends: ['gross', 'fine'], is: "kumpulan otot besar, atau gerakan kecil yang tepat" },
  { key: 'pace', name: "Rentak", ends: ["direntakkan secara luaran", 'self-paced'], is: "siapa yang mengawal masa: persekitaran atau pelaku" },
];
export const CSKILLS = [
  { name: "Pukulan rali tenis", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "Pukulan golf", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "Lompat kijang", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "Renang gaya bebas", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "Menggelecek melepasi pemain pertahanan", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "Lontaran dart", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "Input", is: "deria menerima paparan: penglihatan, pendengaran, sentuhan, proprioseptsi" },
  { key: 'perception', name: "Persepsi", is: "perhatian terpilih menapis apa yang penting; ia dikenali berbanding memori" },
  { key: 'decision', name: "Membuat keputusan", is: "satu tindak balas dipilih dan program motornya diperoleh semula" },
  { key: 'output', name: "Output", is: "program dihantar kepada otot: gerakan itu" },
  { key: 'feedback', name: "Maklum balas", is: "maklumat tentang gerakan kembali ke input" },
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
  { key: 'sensory', name: "Stor deria", holds: "semua yang diterima oleh deria", lasts: "kurang daripada satu saat" },
  { key: 'stm', name: "Memori jangka pendek", holds: "kira-kira 7 ± 2 item", lasts: "kira-kira 20–30 saat kecuali diulang" },
  { key: 'ltm', name: "Memori jangka panjang", holds: "hampir tidak terhad", lasts: "seumur hidup: atur cara motor yang dipelajari dengan baik" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "Kognitif", sd: 6.0, is: "memikirkan apa yang perlu dilakukan: banyak kesilapan, tersentak-sentak, memerlukan demonstrasi dan banyak maklum balas" },
  { key: 'associative', name: "Bersekutu", sd: 3.0, is: "berlatih: kesilapan lebih sedikit dan lebih kecil; mula menggunakan maklum balas intrinsik" },
  { key: 'autonomous', name: "Autonomi", sd: 1.2, is: "automatik: konsisten, lancar, perhatian bebas untuk taktik" },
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
  { name: "Berkumpul", is: "latihan panjang dengan sedikit atau tanpa rehat", when: "kemahiran diskret yang mudah; pelaku yang cergas, bermotivasi dan berpengalaman" },
  { name: "Teragih", is: "latihan yang dipecahkan oleh rehat atau aktiviti lain", when: "kemahiran selanjar, kompleks atau meletihkan; pemula" },
  { name: "Tetap (latih tubi)", is: "gerakan yang sama diulang dalam persekitaran yang stabil", when: "kemahiran tertutup: balingan percuma, hayunan golf" },
  { name: "Boleh ubah", is: "kemahiran dilatih dalam keadaan yang berubah-ubah", when: "kemahiran terbuka: menghantar bola dalam situasi perlawanan; membina skema" },
  { name: "Keseluruhan", is: "kemahiran dilatih sekali gus", when: "kemahiran selanjar dan pantas yang tidak boleh dipecahkan: guling sisi" },
  { name: "Bahagian (dan keseluruhan–bahagian–keseluruhan)", is: "subrutin dilatih secara berasingan, kemudian disatukan semula", when: "kemahiran bersiri kompleks dengan bahagian yang boleh dipisahkan: servis tenis, lompat tiga kali" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "Positif", shift: 0.22, is: "mempelajari satu kemahiran membantu yang lain: gerak kaki badminton ke skuasy" },
  { key: 'zero', name: "Sifar", shift: 0, is: "tiada kesan: renang dan panahan" },
  { key: 'neg', name: "Negatif", shift: -0.15, is: "mempelajari satu kemahiran menghalang yang lain: sentapan pergelangan tangan skuasy dalam pukulan depan tenis" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "Intrinsik", is: "daripada deria pelaku sendiri, cth. rasa pemukul putt (kinestesia)" },
  { name: "Ekstrinsik (tambahan)", is: "dari luar: jurulatih, video, papan markah" },
  { name: "Pengetahuan tentang keputusan", is: "tentang hasilnya: \"kurang 18 cm\"" },
  { name: "Pengetahuan tentang prestasi", is: "tentang gerakan: \"muka kayu pemukul terbuka semasa hentaman\"" },
  { name: "Serentak / akhir", is: "semasa pergerakan / selepasnya" },
  { name: "Positif / negatif", is: "apa yang dilakukan dengan baik / apa yang perlu dibetulkan" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "Linear", fn: t => t, is: "peningkatan yang berterusan: jarang berlaku dalam amalan" },
  { key: 'neg', name: "Dipecut secara negatif", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "peningkatan pantas pada awalnya yang kemudian mendatar: kemahiran mudah, pelajar pantas" },
  { key: 'pos', name: "Dipecut secara positif", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "perlahan pada mulanya, kemudian pantas: kemahiran kompleks" },
  { key: 's', name: "Berbentuk S", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "perlahan, pantas, kemudian mendatar" },
  { key: 'plateau', name: "Dataran tinggi", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "bahagian mendatar tanpa peningkatan, kemudian kemajuan disambung semula" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "bola", on: true }, { name: "raket pemain servis", on: true }, { name: "lambungan pemain servis", on: true },
  { name: "bunyi penonton", on: false }, { name: "kilat kamera", on: false }, { name: "papan skor", on: false }, { name: "burung di atas kepala", on: false }, { name: "pengadil", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "Luaran luas", width: 'broad', dir: 'external', ex: "pengawal utama yang membaca seluruh gelanggang semasa peralihan" },
  { key: 'bi', name: "Dalaman luas", width: 'broad', dir: 'internal', ex: "jurulatih atau kapten yang merancang taktik pada waktu rehat separuh masa" },
  { key: 'ni', name: "Dalaman sempit", width: 'narrow', dir: 'internal', ex: "pelompat tinggi yang membuat latihan larian awal dan menenangkan gelisah" },
  { key: 'ne', name: "Luaran sempit", width: 'narrow', dir: 'external', ex: "pemukul menjejak bola sehingga mengenai kayu pemukul" },
];
