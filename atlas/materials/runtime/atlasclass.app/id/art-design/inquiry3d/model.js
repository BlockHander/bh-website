// Inquiry and investigation: every number the pages quote and the figure draws. The rules and definitions are the
// College Board's (AP Art and Design Course and Exam Description, effective Fall 2026: Big Idea 1, LO 2.A, the
// Sustained Investigation rubric); the student, works, questions, ratings and viewers are invented, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 24, doc: 24, theme: 16, rank: 20, cycle: 25, context: 16, trad: 20, select: 24, evaluate: 20 };
export const STILL = { path: 21, doc: 1.2, theme: 13, rank: 15, cycle: 8.5, context: 4, trad: 2.5, select: 8.5, evaluate: 13.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the Sustained Investigation's writing (CED p. 40) ----------
export const SI = { images: 15, prompt: 850, materials: 150, processes: 350, tools: 200, citation: 200 };
export const PROMPT1 = "Identifikasi inkuiri yang memandu Sustained Investigation-mu. Jelaskan bagaimana kamu memakai alat, riset, dan eksperimen (termasuk ideasi digital atau berbantuan AI, jika ada) untuk mengembangkan dan menyempurnakan inkuiri ini. Jika alat AI dipakai, jelaskan bagaimana alat itu memperluas pertanyaan, refleksi, atau pemahaman konseptualmu, bukan bagaimana alat itu menghasilkan karya.";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "proses bertanya yang disengaja untuk memandu eksplorasi dan penemuan seiring waktu",
  theme: "subjek dari sekumpulan karya",
  guides: "inkuiri memimpin proses membuat karya seni dan desain melalui eksperimen terarah, pilihan komposisi, keputusan bahan, atau pendalaman konseptual yang menghasilkan perubahan yang terlihat",
  exploration: "perjalanan eksperimen dan penemuan yang diarahkan oleh inkuiri",
};
export const NOT_INQUIRY = "Pertanyaan atau pernyataan yang hanya mengidentifikasi tema atau topik bukanlah inkuiri.";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "Bagaimana jika sebuah balok padat dibuka?" },
  { v: 0.3, q: "Seberapa lebar bukaan boleh membesar sebelum balok terbaca sebagai rangka?" },
  { v: 0.45, q: "Bagaimana jika bukaan itu menembus seluruhnya?" },
  { v: 0.6, q: "Mengapa pusat yang kosong terasa lebih berat daripada dinding di sekelilingnya?" },
  { v: 0.72, q: "Bagaimana jika rongga menjadi pokok karya dan balok hanya bingkainya?" },
  { v: 0.84, q: "Seberapa tipis rangka boleh menjadi dan masih menopang rongga?" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "batu yang terkikis air, ditemukan saat berjalan-jalan (pengalaman rekaan)";
export const FORMATS = ['drawing', 'photo', "sampel bahan", 'model', "deskripsi tertulis", "rekaman suara"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "keseimbangan", works: ["sebuah bola", "sebuah kerucut", "sebuah cincin", "sebuah balok"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "Seberapa kecil bagian dasarnya yang bisa menjadi tumpuan sebuah wujud?", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "bagaimana jika", q: "Bagaimana jika sebuah tempat berlindung bisa dilipat datar dan tetap berdiri?", short: "dilipat datar dan tetap berdiri?", r: [4, 5, 4] },
  { stem: "bagaimana jika", q: "Bagaimana jika atap dianyam, bukan dibangun?", short: "atap anyaman?", r: [3, 3, 3] },
  { stem: 'how', q: "Seberapa sedikit bahan yang bisa mengurung ruang untuk diduduki seseorang?", short: "seberapa sedikit bahan?", r: [5, 5, 4] },
  { stem: 'how', q: "Bagaimana cara membuat karton tampak seperti batu?", short: "karton sebagai batu?", r: [2, 2, 2] },
  { stem: 'why', q: "Mengapa ruang tertutup terasa aman?", short: "mengapa ruang tertutup terasa aman", r: [4, 3, 4] },
  { stem: 'why', q: "Mengapa kebanyakan rumah berbentuk persegi panjang?", short: "mengapa persegi panjang?", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["bagaimana jika", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "enam pertanyaan, sesuai urutan munculnya" : u < 0.42 ? "dikelompokkan menurut cara memulainya" : u < 0.7 ? "diurutkan menurut potensi penemuan" : u < 0.9 ? "yang teratas memandu penyelidikan" : "dan daftarnya disimpan";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "di atas alas di galeri sekolah", scale: 1, reads: ["studi sebuah lengkung", "sebuah gagang"] },
  { key: 'park', where: "di luar ruangan di taman, setinggi ambang pintu", scale: 3, reads: ["sebuah gerbang", "sesuatu untuk dilewati"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "oleh siapa"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "batu bertumpuk", how: "dibangun lapis demi lapis", rel: 'aligns', why: "ia juga dibangun bertahap, satu lapis demi satu lapis" },
  { key: 'coil', name: "bejana lilit", how: "tali tanah liat yang disambung cincin demi cincin", rel: 'aligns', why: "cincin-cincinnya adalah lilitan, disambung dengan cara yang sama" },
  { key: 'carve', name: "pemahatan", how: "bahan dibuang dari sebuah balok", rel: 'challenges', why: "tidak ada yang dibuang: setiap bagian ditambahkan" },
  { key: 'open', name: "konstruksi terbuka", how: "batang dan lembaran yang disambung mengelilingi ruang", rel: 'aligns', why: "celahnya membuat ruang di dalam ikut diperhitungkan" },
];

// ---------- 1.F: selecting materials, processes and ideas (hypothetical studio choices) ----------
export const SEL = {
  materials: ['wire', 'paper', 'clay', 'wood'],
  processes: ['bend', 'fold', 'model', 'carve'],
  ideas: ['tension', 'shelter', 'growth', 'memory'],
};
export const COMBOS = SEL.materials.length * SEL.processes.length * SEL.ideas.length;   // 64
// two picks per run: a material first, which raises questions about a process and an idea (EK 1.F.3)
export const PICKS = [
  { m: 0, p: 0, i: 0, inherent: "tipis; melengkung; menahan garis", interpreted: "pagar, saraf, menggambar di udara" },
  { m: 1, p: 1, i: 1, inherent: "ringan; terlipat; sobek", interpreted: "surat, catatan, kerapuhan" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["kenali setiap komponen", "lihat hubungan di antaranya", "umpan balik dari kelompok", "revisi hubungan yang lemah", "lihat lagi"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
