// The sustained investigation: every number and rule the pages quote and the figure draws. Requirements, weights,
// character limits, the writing prompts, the rubric's decision rules and the AI policy are the College Board's (AP Art
// and Design Course and Exam Description, Fall 2026, with its 2026-27 scoring guidelines and rubric terminology),
// quoted where the text says so. The student portfolio, its inquiry, its drafts and its year plan are hypothetical
// illustrations, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const RUN = { wall: 30, sort: 36, qtree: 24, thumbs: 18, select: 24, per: 24, doc: 16, mpi: 18, rowA: 27, rowB: 27, rowC: 18, rowD: 27, weights: 18, write: 20, ai: 24, year: 20 };
export const STILL = { wall: 26, sort: 22.6, qtree: 21, thumbs: 15, select: 10, per: 22, doc: 14, mpi: 15, rowA: 23, rowB: 14, rowC: 14, rowD: 23, weights: 4, write: 17, ai: 19, year: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam: two sections, no written exam (CED, Portfolio Exam Information) ----------
export const SI = { share: 60, images: 15, prompt: 850, rows: 4, top: 3 };   // Sustained Investigation: % of the score, images, characters per prompt
export const SW = { share: 40, works: 5 };                                   // Selected Works (Chapter 7)
export const READERS = 4;                                                     // each section is read by at least four readers
export const DEADLINE = "7 Mei 2027, 11:59 malam ET";
export const OPENS = "Agustus";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["Sustained Investigation melalui latihan, eksperimen, dan revisi", "Sustained Investigation terhadap bahan, proses, dan gagasan", "Sintesis bahan, proses, dan gagasan", "Keterampilan 2-D"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "hubungan figur/latar", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "Identifikasi inkuiri yang memandu Sustained Investigation-mu. Jelaskan bagaimana kamu memakai alat, riset, dan eksperimen (termasuk ideasi digital atau berbantuan AI, jika ada) untuk mengembangkan dan menyempurnakan inkuiri ini. Jika alat AI dipakai, jelaskan bagaimana alat itu memperluas pertanyaan, refleksi, atau pemahaman konseptualmu, bukan bagaimana alat itu menghasilkan karya.",
  "Jelaskan cara Sustained Investigation-mu berkembang lewat latihan, eksperimen, dan revisi. Sertakan bagaimana kamu mungkin memakai alat digital atau AI untuk ideasi, riset, eksperimen, atau revisi guna mendukung proses kreatifmu. Jelaskan bagaimana refleksi dan pengambilan keputusanmu memandu alat-alat ini, dengan menekankan kepenulisan karya sendiri dan penggunaan yang etis.",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "Bahan yang dipakai", max: 150 },
  { key: 'proc', name: "Proses yang dipakai", max: 350 },
  { key: 'dig', name: "Alat digital", max: 200 },
  { key: 'size', name: "Ukuran (tinggi × lebar × kedalaman, dalam inci)", max: null },
  { key: 'cite', name: "Sitasi gambar", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "Aku bertanya bagaimana melapisi cetakan tembus cahaya dari satu sudut jalan, yang dibuat pada jam yang berbeda, bisa menunjukkan tempat yang berubah namun tetap sama. Uji coba awal di kertas kalkir menjadi keruh setelah tiga lapisan, jadi aku bertanya berapa lapisan paling sedikit yang membuat tiap jam tetap terbaca. Aku meneliti pembuat cetakan yang melakukan overprint dan berbincang dengan temanku yang mempelajari cahaya; pertanyaan mereka membuatku menguji transparansi, nilai, dan urutan lapisan. Aku memakai AI chat hanya untuk mendaftar pertanyaan tentang ingatan dan tempat, lalu memilih dan menguji sendiri.";
export const SAMPLE1_LEN = SAMPLE1.length;

// ---------- the hypothetical running example: one student's fifteen images ----------
// kind: a finished work, a process image (a study, a test), or a detail (a close-up of a work). h: the hour the print
// was made (its red disc sits high at noon, low at dawn and dusk); n: how many translucent layers it carries.
export const WALL = [
  { kind: 'work', h: 7, n: 1 }, { kind: 'work', h: 9, n: 1 }, { kind: 'process', h: 12, n: 3 }, { kind: 'work', h: 12, n: 2 }, { kind: 'work', h: 15, n: 2 },
  { kind: 'work', h: 17, n: 3 }, { kind: 'process', h: 19, n: 4 }, { kind: 'work', h: 7, n: 3 }, { kind: 'detail', h: 7, n: 3 }, { kind: 'work', h: 10, n: 3 },
  { kind: 'process', h: 14, n: 2 }, { kind: 'work', h: 14, n: 3 }, { kind: 'work', h: 18, n: 3 }, { kind: 'work', h: 20, n: 2 }, { kind: 'work', h: 12, n: 3 },
];
export const KIND_N = k => WALL.filter(w => w.kind === k).length;
export const WALL_COLS = 5;
export const wallShown = u => Math.min(SI.images, Math.floor(smooth(0.03, 0.8, u) * SI.images + 1e-9) + 1) * (u < 0.94 ? 1 : 0);

// ---------- 6.2 inquiry or theme? (the rubric's decision rule for row A, applied to hypothetical statements) ----------
// inquiry: the statement describes discovery and exploration; a question or a statement that merely identifies a
// theme or a topic is not an inquiry.
export const STATEMENTS = [
  { text: "Investigasiku adalah tentang nenekku.", inquiry: false, why: "menyebut sebuah subjek: sebuah tema" },
  { text: "Bagaimana melapisi cetakan tembus cahaya dari satu jalan, yang dibuat pada jam yang berbeda, bisa menunjukkan tempat yang berubah sementara tetap sama?", inquiry: true, why: "sebuah proses (pelapisan) yang diuji pada sebuah gagasan (perubahan), terbuka terhadap penemuan" },
  { text: "Apa itu identitas?", inquiry: false, why: "sebuah pertanyaan, tetapi hanya menyebut tema" },
  { text: "Aku menguji sejauh mana pola berulang bisa diperbesar, di-overprint, dan dipotong sebelum penonton berhenti membacanya sebagai pola.", inquiry: true, why: "sebuah pernyataan yang menguraikan apa yang akan diuji dan ditemukan" },
  { text: "Perubahan iklim dan dampaknya bagi dunia.", inquiry: false, why: "sebuah topik" },
  { text: "Apa yang terjadi pada peta kota yang padat bila kusederhanakan menjadi garis, bentuk, dan lapisan, satu rute transportasi dalam satu waktu?", inquiry: true, why: "sebuah bagaimana-jika tentang bahan, proses, dan gagasan" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "Bagaimana melapisi gambar transparan bisa menunjukkan ingatan?", when: "September", found: "kertas kalkir menjadi keruh setelah tiga lapisan" },
  { q: "Berapa lapisan tembus cahaya yang membuat tiap jam dari satu jalan tetap terbaca?", when: "Desember", found: "penonton membaca lapisan atas lebih dulu, lapisan bawah sebagai latar" },
  { q: "Bagaimana urutan lapisan bisa menentukan jam mana yang diingat penonton lebih dulu?", when: "Maret", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "sampel bahan", 'models', "deskripsi verbal", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "kertas kalkir", inherent: ['translucent', 'thin', "berkerut saat basah"], interpreted: ['fragile', 'ghostly', "salinan dari sesuatu"] };
export const SOURCES = [
  { name: "Riset tidak langsung", text: "bagaimana pembuat cetakan melakukan overprint lapisan" },
  { name: "Riset langsung", text: "pertanyaan untuk orang yang mempelajari cahaya" },
  { name: "Sebuah tradisi", text: "dibandingkan dengan tradisi kertas berlapis" },
];
export const ASKS = [{ to: "Proses", q: "bagaimana bahan itu bisa dipakai?" }, { to: "Gagasan", q: "konsep dan konotasi apa yang menyertainya?" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "penggunaan berulang bahan, proses, dan/atau gagasan",
  experimentation: "menguji bahan, proses, dan/atau gagasan",
  revision: "mengubah, memperjelas, atau membayangkan ulang karya dan gagasan",
  inquiry: "proses bertanya yang disengaja untuk memandu eksplorasi dan penemuan seiring waktu",
  theme: "subjek dari sekumpulan karya",
  synthesis: "perpaduan bahan, proses, dan gagasan sebagaimana ditunjukkan lewat keputusan dan manipulasi yang disengaja oleh siswa menjadi satu hasil yang utuh",
  development: "memperdalam atau memajukan sebuah inkuiri dalam sustained investigation (melalui eksplorasi mendalam atas bahan, proses, dan gagasan)",
  guides: "inkuiri memimpin proses membuat karya seni dan desain melalui eksperimen terarah, pilihan komposisi, keputusan bahan, atau pendalaman konseptual yang menghasilkan perubahan yang terlihat",
  processDoc: "bukti perkembangan yang dipakai untuk menunjukkan kepenulisan karya sendiri. Dapat mencakup bukti pendukung acuan atau pengembangan gagasan yang disitasi, tetapi bukan karya akhir.",
  automated: "Konten visual yang dihasilkan terutama oleh perangkat lunak atau fitur berbasis alat dengan manipulasi terarah pengguna yang minimal, seperti filter, AI generatif, atau efek satu langkah.",
  preponderance: "lebih dari separuh",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "seperti dibuat" }, { v: "opasitas dibagi dua" }, { v: "skala digandakan" }, { v: "nilai digelapkan" }, { v: "urutan lapisan ditukar" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["sketsa thumbnail", "studi nilai", "cetakan uji", "karya jadi"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "Bahan", def: "zat, alat, atau media fisik maupun digital yang dipakai langsung oleh siswa" },
  { key: 'processes', name: "Proses", def: "tindakan dan keputusan yang dipakai untuk mengembangkan dan membuat karya" },
  { key: 'ideas', name: "Gagasan", def: "konsep yang dipakai untuk membuat karya (tampak secara visual atau dalam tulisan)" },
];
export const MPI_STATES = ["hubungan visual sedikit atau tidak ada", "hubungan visual terlihat jelas", "terlihat jelas, dan menunjukkan sintesis"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "Inkuiri", weight: 20, steps: [
    { q: "Apakah bukti tertulis mengidentifikasi sebuah inkuiri dengan menjelaskan penemuan dan eksplorasi?", short: "bukti tertulis mengidentifikasi inkuiri?", no: 1 },
    { q: "Apakah bukti visual menunjukkan eksplorasi atas inkuiri itu?", short: "bukti visual menunjukkan eksplorasinya?", no: 1 },
    { q: "Apakah inkuiri memandu perkembangan sustained investigation?", short: "inkuiri memandu perkembangannya?", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "Apakah ada bukti visual berupa latihan, eksperimen, dan revisi? DAN Apakah bukti visual latihan, eksperimen, dan revisi itu berhubungan dengan sebuah sustained investigation?", short: "bukti visual ada dan berhubungan?", no: 1 },
    { q: "Apakah bukti tertulis tentang latihan, eksperimen, dan revisi berhubungan dengan sebuah sustained investigation?", short: "bukti tertulis berhubungan?", no: 1 },
    { q: "Apakah bukti visual latihan, eksperimen, dan revisi menunjukkan perkembangan sustained investigation? DAN Apakah bukti tertulis menjelaskan cara sustained investigation berkembang lewat latihan, eksperimen, dan revisi?", short: "visual menunjukkan perkembangan dan tulisan menjelaskannya?", no: 2 }], yes: 3 },
  C: { name: "Bahan, Proses, dan Gagasan", weight: 30, steps: [
    { q: "Apakah ada bukti hubungan visual di antara bahan, proses, dan gagasan?", short: "ada hubungan visual?", no: 1 },
    { q: "Apakah hubungan visual di antara bahan, proses, dan gagasan menunjukkan sintesis?", short: "menunjukkan sintesis?", no: 2 }], yes: 3 },
  D: { name: "Keterampilan 2-D", weight: 20, steps: [
    { q: "Apakah bukti visual mencakup beberapa karya dengan keterampilan yang baik (mahir)?", short: "beberapa karya baik?", no: 1 },
    { q: "Apakah bukti visual mencakup beberapa karya dengan keterampilan tingkat lanjut (sangat terasah)?", short: "beberapa karya tingkat lanjut?", no: 2 },
    { q: "Apakah bukti visual di seluruh karya mencakup rentang keterampilan dari baik hingga tingkat lanjut?", short: "baik hingga tingkat lanjut di seluruh karya?", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["Bukti tertulis tidak mengidentifikasi sebuah inkuiri.", "Bukti tertulis mengidentifikasi sebuah inkuiri DAN bukti visual menunjukkan eksplorasi atas inkuiri itu.", "Bukti tertulis mengidentifikasi sebuah inkuiri, DAN bukti visual menunjukkan inkuiri itu, DAN inkuiri memandu perkembangan sustained investigation."],
  B: ["Bukti visual latihan, eksperimen, dan revisi tidak berhubungan dengan sebuah sustained investigation.", "Bukti visual dan tertulis tentang latihan, eksperimen, dan revisi berhubungan dengan sebuah sustained investigation.", "Bukti visual latihan, eksperimen, dan revisi menunjukkan perkembangan sustained investigation. DAN Bukti tertulis menjelaskan cara sustained investigation berkembang lewat latihan, eksperimen, dan revisi."],
  C: ["Sedikit atau tidak ada bukti hubungan visual di antara bahan, proses, dan gagasan.", "Hubungan visual di antara bahan, proses, dan gagasan terlihat jelas.", "Hubungan visual di antara bahan, proses, dan gagasan terlihat jelas dan menunjukkan sintesis."],
  D: ["Bukti visual keterampilan 2-D tingkat dasar dan menengah.", "Bukti visual keterampilan 2-D tingkat menengah dan baik.", "Bukti visual keterampilan 2-D tingkat baik dan lanjut."],
};
export const LEVELS = { rudimentary: "baru tumbuh atau belum berkembang", moderate: 'adequate', good: 'proficient', advanced: "sangat berkembang" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "Menulis “investigasiku tentang laut”", ans: [false, false, false] }, { who: "Menyatakan sebuah inkuiri; karya-karyanya mengeksplorasinya tetapi berhenti berubah pada gambar 5", ans: [true, true, false] }, { who: "Menyatakan sebuah inkuiri; setiap perubahan pada karya menjawabnya", ans: [true, true, true] }],
  B: [{ who: "Karya melompat antar subjek yang tidak berkaitan; tak ada yang mengikatnya pada satu investigasi", ans: [false, false, false] }, { who: "Uji coba berkaitan dengan inkuiri; tulisan mendaftar langkah, bukan perubahan", ans: [true, true, false] }, { who: "Uji coba jelas menggerakkan karya; tulisan menjelaskan caranya", ans: [true, true, true] }],
  C: [{ who: "Bahan dipilih sembarangan; tak ada yang mengikatnya pada gagasan", ans: [false, false] }, { who: "Lapisan cocok dengan gagasan, tetapi beberapa karya terasa dirakit", ans: [true, false] }, { who: "Pelapisan itulah gagasannya: setiap cetakan adalah satu jam", ans: [true, true] }],
  D: [{ who: "Bentuk ragu-ragu, nilai datar sepanjang karya", ans: [false, false, false] }, { who: "Sebagian besar karya baik, satu tingkat lanjut, beberapa lemah", ans: [true, true, false] }, { who: "Baik hingga tingkat lanjut di kelima belas karya", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "Portofolio 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "Portofolio 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "Portofolio 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "Dengan ini saya menyatakan bahwa semua karya dalam portofolio ini saya kerjakan sendiri dan bahwa gambar-gambar ini secara akurat mewakili karya saya yang sebenarnya.";
export const PREEXISTING = ["Berikan kredit penuh untuk setiap karya yang sudah ada sebelumnya.", "Melampaui sekadar duplikasi dan tunjukkan transformasimu yang dapat diamati atas bahan, proses, dan gagasan lewat latihan, eksperimen, dan revisi. Karya akhir harus menawarkan sudut pandang dan tafsiran yang segar dan dapat ditunjukkan atas karya yang sudah ada, dengan cara yang baru atau tak terduga."];
export const AI_ALLOWED = ["AI generatif boleh dipakai pada tahap awal proses artistik (misalnya riset, ideasi, latihan, eksperimen, dan revisi).", "AI non-generatif boleh dipakai untuk menyunting gambar karya siswa sendiri pada semua tahap proses artistik."];
export const AI_NOT = ["Penggunaan alat AI generatif untuk membuat karya akhir yang dikumpulkan dilarang.", "Penggunaan fitur AI generatif yang tertanam dalam alat penyuntingan digital dilarang pada karya akhir yang dikumpulkan. Setiap fitur AI yang menghasilkan atau menyisipkan konten baru, bahkan bila diakses lewat perangkat lunak yang diizinkan, diperlakukan sebagai generatif."];
export const AI_SCORING = "Jika citra AI generatif ada dalam karya akhir yang dikumpulkan (bukan dokumentasi proses), jangan kreditkan itu sebagai bukti dan nilai hanya bagian gambar yang dibuat siswa.";
export const AI_NOT_MATERIAL = "Alat AI boleh mendukung ideasi atau riset, tetapi tidak dianggap sebagai bahan atau proses untuk keperluan penilaian.";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "karya akhir yang dikumpulkan"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["Agu", "Sep", "Okt", "Nov", "Des", "Jan", "Feb", "Mar", "Apr", "Mei"];
export const PLAN = [
  { m: "Agu", add: 0, task: "hasilkan kemungkinan; dokumentasikan pengalaman" },
  { m: "Sep", add: 1, task: "susun draf inkuiri; uji coba pertama" },
  { m: "Okt", add: 2, task: "latihan dan eksperimen" },
  { m: "Nov", add: 2, task: "eksperimen; kritik pertama" },
  { m: "Des", add: 2, task: "revisi inkuiri dari apa yang ditemukan" },
  { m: "Jan", add: 2, task: "buat, dokumentasikan, evaluasi" },
  { m: "Feb", add: 2, task: "revisi karya; kritik kedua" },
  { m: "Mar", add: 2, task: "buat; foto setiap tahap" },
  { m: "Apr", add: 2, task: "pilih dan urutkan 15 gambar; susun draf tulisan" },
  { m: "Mei", add: 0, task: `kumpulkan paling lambat ${DEADLINE}` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
