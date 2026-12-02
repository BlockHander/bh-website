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
export const OPENS = "Ogos";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["Penyiasatan berterusan melalui latihan, eksperimen dan semakan semula", "Penyiasatan berterusan terhadap bahan, proses dan idea", "Sintesis bahan, proses dan idea", "Kemahiran 2-D"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "hubungan figura/latar", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "Kenal pasti inkuiri yang membimbing penyiasatan berterusan anda. Terangkan bagaimana anda menggunakan alat, penyelidikan dan eksperimen (termasuk idea digital atau dibantu AI, jika berkaitan) untuk membangunkan dan memperhalusi inkuiri ini. Jika alat AI digunakan, huraikan bagaimana ia meluaskan persoalan, refleksi atau kefahaman konseptual anda, bukan bagaimana ia menjana hasil.",
  "Huraikan cara penyiasatan berterusan anda berkembang melalui latihan, eksperimen dan semakan semula. Sertakan bagaimana anda mungkin menggunakan alat digital atau AI untuk menjana idea, penyelidikan, eksperimen atau semakan semula bagi menyokong proses kreatif anda. Huraikan bagaimana refleksi dan pembuatan keputusan anda membimbing alat-alat ini, dengan menekankan kepengarangan dan penggunaan yang beretika.",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "Bahan yang digunakan", max: 150 },
  { key: 'proc', name: "Proses yang digunakan", max: 350 },
  { key: 'dig', name: "Alat digital", max: 200 },
  { key: 'size', name: "Saiz (tinggi × lebar × kedalaman, dalam inci)", max: null },
  { key: 'cite', name: "Petikan imej", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "Saya bertanya bagaimana pelapisan cetakan lutsinar satu sudut jalan, yang dibuat pada waktu berbeza, dapat menunjukkan sesebuah tempat berubah sambil kekal sama. Ujian awal pada kertas surih menjadi keruh selepas tiga lapisan, jadi saya bertanya berapa sedikit lapisan yang masih memastikan setiap waktu dapat dibaca. Saya mengkaji pembuat cetakan yang mencetak bertindih dan berbincang dengan seorang rakan yang mengkaji cahaya; soalan mereka membawa saya menguji kelutsinaran, nilai tona dan susunan lapisan. Saya menggunakan sembang AI hanya untuk menyenaraikan soalan tentang ingatan dan tempat, kemudian saya sendiri memilih dan menguji soalan saya.";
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
  { text: "Penyiasatan berterusan saya ialah tentang nenek saya.", inquiry: false, why: "menamakan satu subjek: satu tema" },
  { text: "Bagaimanakah pelapisan cetakan lutsinar sebatang jalan, yang dibuat pada waktu berbeza, dapat menunjukkan sesebuah tempat berubah sambil kekal sama?", inquiry: true, why: "satu proses (pelapisan) diuji pada satu idea (perubahan), terbuka kepada penemuan" },
  { text: "Apakah identiti?", inquiry: false, why: "satu soalan, tetapi ia hanya menamakan satu tema" },
  { text: "Saya menguji sejauh mana corak berulang boleh diperbesar, dicetak bertindih dan dipangkas sebelum penonton berhenti membacanya sebagai corak.", inquiry: true, why: "satu pernyataan yang menyatakan apa yang akan diuji dan ditemui" },
  { text: "Perubahan iklim dan kesannya terhadap dunia.", inquiry: false, why: "satu topik" },
  { text: "Apakah yang berlaku kepada peta bandar yang sesak apabila saya meringkaskannya kepada garisan, rupa dan lapisan, satu laluan transit pada satu masa?", inquiry: true, why: "satu andaian \"bagaimana jika\" tentang bahan, proses dan idea" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "Bagaimanakah pelapisan imej lutsinar dapat menunjukkan ingatan?", when: "September", found: "kertas surih menjadi keruh selepas tiga lapisan" },
  { q: "Berapa banyak lapisan lutsinar yang memastikan setiap waktu satu jalan dapat dibaca?", when: "Disember", found: "penonton membaca lapisan atas dahulu, lapisan bawah sebagai latar" },
  { q: "Bagaimanakah susunan lapisan dapat menentukan waktu mana yang diingati penonton dahulu?", when: "Mac", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "sampel bahan", 'models', "huraian lisan", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "kertas surih", inherent: ['translucent', 'thin', "berkedut apabila basah"], interpreted: ['fragile', 'ghostly', "salinan sesuatu"] };
export const SOURCES = [
  { name: "Penyelidikan tidak langsung", text: "bagaimana pembuat cetakan mencetak lapisan secara bertindih" },
  { name: "Penyelidikan langsung", text: "soalan untuk seseorang yang mengkaji cahaya" },
  { name: "Satu tradisi", text: "dibandingkan dengan tradisi kertas berlapis" },
];
export const ASKS = [{ to: "Proses", q: "bagaimana bahan itu boleh digunakan?" }, { to: "Idea", q: "apakah konsep dan konotasi yang berkaitan dengannya?" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "penggunaan berulang bahan, proses dan/atau idea",
  experimentation: "menguji bahan, proses dan/atau idea",
  revision: "untuk mengubah suai, menjelaskan atau membayangkan semula karya dan idea",
  inquiry: "proses bertanya yang disengajakan untuk membimbing penerokaan dan penemuan dari semasa ke semasa",
  theme: "subjek sesuatu himpunan karya",
  synthesis: "penyepaduan bahan, proses dan idea seperti yang ditunjukkan melalui keputusan dan olahan pelajar yang disengajakan menjadi satu hasil yang padu",
  development: "memajukan atau mengembangkan inkuiri dalam penyiasatan berterusan (melalui penerokaan mendalam terhadap bahan, proses dan idea)",
  guides: "inkuiri memimpin proses menghasilkan karya seni dan reka bentuk melalui eksperimen terarah, pilihan komposisi, keputusan bahan atau pendalaman konsep yang menghasilkan perubahan yang boleh dilihat",
  processDoc: "bukti perkembangan yang digunakan untuk menunjukkan kepengarangan. Ia mungkin termasuk bukti sokongan rujukan atau perkembangan idea yang dipetik tetapi tidak mewakili karya akhir.",
  automated: "Kandungan visual yang dihasilkan terutamanya oleh perisian atau ciri berasaskan alat dengan olahan terarah pengguna yang minimum, seperti penapis, AI generatif atau kesan satu langkah.",
  preponderance: "lebih separuh",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "seperti dibuat" }, { v: "kelegapan dibahagi dua" }, { v: "skala digandakan" }, { v: "nilai tona digelapkan" }, { v: "susunan lapisan ditukar" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["lakaran kecil", "kajian nilai tona", "cetakan ujian", "karya siap"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "Bahan", def: "bahan, alat atau media fizikal atau digital yang digunakan secara langsung oleh pelajar" },
  { key: 'processes', name: "Proses", def: "tindakan dan keputusan yang digunakan untuk membangunkan dan menghasilkan karya" },
  { key: 'ideas', name: "Idea", def: "konsep yang digunakan untuk menghasilkan karya (jelas secara visual atau dalam tulisan)" },
];
export const MPI_STATES = ["sedikit atau tiada hubungan visual", "hubungan visual jelas", "jelas, dan menunjukkan sintesis"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "Inkuiri", weight: 20, steps: [
    { q: "Adakah bukti bertulis mengenal pasti inkuiri dengan menghuraikan penemuan dan penerokaan?", short: "bukti bertulis mengenal pasti inkuiri?", no: 1 },
    { q: "Adakah bukti visual menunjukkan penerokaan inkuiri itu?", short: "bukti visual menunjukkan penerokaannya?", no: 1 },
    { q: "Adakah inkuiri membimbing perkembangan penyiasatan berterusan?", short: "inkuiri membimbing perkembangan?", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "Adakah terdapat bukti visual tentang latihan, eksperimen dan semakan semula? DAN Adakah bukti visual tentang latihan, eksperimen dan semakan semula berkaitan dengan penyiasatan berterusan?", short: "bukti visual ada dan berkaitan?", no: 1 },
    { q: "Adakah bukti bertulis tentang latihan, eksperimen dan semakan semula berkaitan dengan penyiasatan berterusan?", short: "bukti bertulis berkaitan?", no: 1 },
    { q: "Adakah bukti visual tentang latihan, eksperimen dan semakan semula menunjukkan perkembangan penyiasatan berterusan? DAN Adakah bukti bertulis menghuraikan cara penyiasatan berterusan berkembang melalui latihan, eksperimen dan semakan semula?", short: "visual menunjukkan perkembangan dan tulisan menghuraikannya?", no: 2 }], yes: 3 },
  C: { name: "Bahan, Proses dan Idea", weight: 30, steps: [
    { q: "Adakah terdapat bukti hubungan visual antara bahan, proses dan idea?", short: "hubungan visual?", no: 1 },
    { q: "Adakah hubungan visual antara bahan, proses dan idea menunjukkan sintesis?", short: "menunjukkan sintesis?", no: 2 }], yes: 3 },
  D: { name: "Kemahiran 2-D", weight: 20, steps: [
    { q: "Adakah bukti visual termasuk beberapa karya dengan kemahiran yang baik (mahir)?", short: "beberapa karya baik?", no: 1 },
    { q: "Adakah bukti visual termasuk beberapa karya dengan kemahiran yang maju (sangat berkembang)?", short: "beberapa karya maju?", no: 2 },
    { q: "Adakah bukti visual merentasi semua karya merangkumi julat kemahiran yang baik hingga maju?", short: "baik hingga maju merentasi semua karya?", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["Bukti bertulis tidak mengenal pasti inkuiri.", "Bukti bertulis mengenal pasti inkuiri DAN bukti visual menunjukkan penerokaan inkuiri itu.", "Bukti bertulis mengenal pasti inkuiri, DAN bukti visual menunjukkan inkuiri itu, DAN inkuiri membimbing perkembangan penyiasatan berterusan."],
  B: ["Bukti visual tentang latihan, eksperimen dan semakan semula tidak berkaitan dengan penyiasatan berterusan.", "Bukti visual dan bertulis tentang latihan, eksperimen dan semakan semula berkaitan dengan penyiasatan berterusan.", "Bukti visual tentang latihan, eksperimen dan semakan semula menunjukkan perkembangan penyiasatan berterusan. DAN Bukti bertulis menghuraikan cara penyiasatan berterusan berkembang melalui latihan, eksperimen dan semakan semula."],
  C: ["Sedikit atau tiada bukti hubungan visual antara bahan, proses dan idea.", "Hubungan visual antara bahan, proses dan idea jelas kelihatan.", "Hubungan visual antara bahan, proses dan idea jelas kelihatan dan menunjukkan sintesis."],
  D: ["Bukti visual kemahiran 2-D yang asas dan sederhana.", "Bukti visual kemahiran 2-D yang sederhana dan baik.", "Bukti visual kemahiran 2-D yang baik dan maju."],
};
export const LEVELS = { rudimentary: "baru muncul atau belum berkembang", moderate: 'adequate', good: 'proficient', advanced: "sangat berkembang" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "Menulis \"penyiasatan saya tentang lautan\"", ans: [false, false, false] }, { who: "Menyatakan inkuiri; karya meneroka inkuiri itu tetapi berhenti berubah menjelang imej 5", ans: [true, true, false] }, { who: "Menyatakan inkuiri; setiap perubahan dalam karya menjawabnya", ans: [true, true, true] }],
  B: [{ who: "Karya melompat antara subjek yang tidak berkaitan; tiada apa-apa yang mengikatnya kepada satu penyiasatan", ans: [false, false, false] }, { who: "Ujian berkaitan dengan inkuiri; tulisan menyenaraikan langkah, bukan perubahan", ans: [true, true, false] }, { who: "Ujian jelas menggerakkan karya; tulisan menerangkan caranya", ans: [true, true, true] }],
  C: [{ who: "Bahan dipilih secara rawak; tiada apa-apa yang mengikatnya kepada idea", ans: [false, false] }, { who: "Lapisan sesuai dengan idea, tetapi sesetengah karya terasa dicantum", ans: [true, false] }, { who: "Pelapisan itulah idea: setiap cetakan ialah satu waktu", ans: [true, true] }],
  D: [{ who: "Rupa teragak-agak, nilai tona rata sepanjang karya", ans: [false, false, false] }, { who: "Kebanyakan karya baik, satu maju, beberapa lemah", ans: [true, true, false] }, { who: "Baik hingga maju dalam kesemua lima belas", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "Portfolio 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "Portfolio 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "Portfolio 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "Dengan ini saya mengesahkan bahawa semua karya dalam portfolio ini dihasilkan oleh saya dan imej-imej ini mewakili karya sebenar saya dengan tepat.";
export const PREEXISTING = ["Berikan kredit penuh kepada mana-mana karya yang sedia ada.", "Melangkaui sekadar penyalinan dan tunjukkan transformasi bahan, proses dan idea anda yang boleh diperhatikan melalui latihan, eksperimen dan semakan semula. Karya akhir mestilah menawarkan perspektif dan tafsiran yang segar dan boleh ditunjukkan terhadap karya sedia ada dengan cara yang baharu atau tidak dijangka."];
export const AI_ALLOWED = ["AI generatif boleh digunakan pada peringkat awal proses artistik (contohnya, penyelidikan, penjanaan idea, latihan, eksperimen dan semakan semula).", "AI bukan generatif boleh digunakan untuk menyunting imej karya pelajar pada semua peringkat proses artistik."];
export const AI_NOT = ["Penggunaan alat AI generatif untuk menghasilkan karya akhir yang dihantar adalah dilarang.", "Penggunaan ciri AI generatif yang tertanam dalam alat penyuntingan digital adalah dilarang dalam karya akhir yang dihantar. Mana-mana ciri AI yang menjana atau menyisipkan kandungan baharu, walaupun diakses melalui perisian yang dibenarkan, dianggap sebagai generatif."];
export const AI_SCORING = "Jika imejan AI generatif terdapat dalam karya akhir yang dihantar (iaitu, bukan dokumentasi proses), jangan kreditkannya sebagai bukti dan skorkan hanya bahagian imej yang dihasilkan oleh pelajar.";
export const AI_NOT_MATERIAL = "Alat AI boleh menyokong penjanaan idea atau penyelidikan, tetapi tidak dianggap sebagai bahan atau proses untuk tujuan pemberian skor.";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "karya akhir yang dihantar"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["Ogo", "Sep", "Okt", "Nov", "Dis", "Jan", "Feb", "Mac", "Apr", "Mei"];
export const PLAN = [
  { m: "Ogo", add: 0, task: "jana kemungkinan; dokumenkan pengalaman" },
  { m: "Sep", add: 1, task: "draf inkuiri; ujian pertama" },
  { m: "Okt", add: 2, task: "berlatih dan bereksperimen" },
  { m: "Nov", add: 2, task: "bereksperimen; kritikan pertama" },
  { m: "Dis", add: 2, task: "semak semula inkuiri berdasarkan apa yang ditemui" },
  { m: "Jan", add: 2, task: "buat, dokumenkan, nilai" },
  { m: "Feb", add: 2, task: "semak semula karya; kritikan kedua" },
  { m: "Mac", add: 2, task: "buat; ambil foto setiap peringkat" },
  { m: "Apr", add: 2, task: "pilih dan susun 15 imej; draf tulisan" },
  { m: "Mei", add: 0, task: `hantar menjelang ${DEADLINE}` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
