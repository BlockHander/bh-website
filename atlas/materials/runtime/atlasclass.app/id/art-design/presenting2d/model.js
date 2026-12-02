// Selected works and presenting: every number the pages quote and the figure draws. Portfolio rules, field limits,
// weights and the rubric's levels are the College Board's (AP Art and Design Course and Exam Description, Fall 2026;
// 2026 Scoring Guidelines); the 2025 score distribution is the College Board's published one. The student, her works,
// her written entries, the rubric cases, the candidate works and the studio set-up (lamps, distances) are made up, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 20, synth: 15, rubric: 25, fields: 16, source: 12, critique: 16, photo: 20, score: 15, choose: 15 };
export const STILL = { wall: 9, synth: 11.5, rubric: 7, fields: 14, source: 8.5, critique: 10, photo: 17, score: 12, choose: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the portfolio (CED, Portfolio Exam Structure) ----------
export const SW = { works: 5, weight: 40 };                  // Selected Works: five works, 40% of the score
export const SI = { images: 15, weight: 60, prompt: 850 };    // Sustained Investigation: 15 images, 60%; two prompts of 850 characters
// the four SI criteria and their weights within the section (CED p. 33); their share of the whole score follows
export const SI_ROWS = [
  { key: 'A', name: "Inkuiri", skills: "2.A dan 3.A", w: 20 },
  { key: 'B', name: "Latihan, eksperimen, dan revisi", skills: "2.B dan 3.B", w: 30 },
  { key: 'C', name: "Bahan, proses, dan gagasan", skills: '2.C', w: 30 },
  { key: 'D', name: "Keterampilan 2-D", skills: '2.D', w: 20 },
];
export const ofTotal = w => SI.weight * w / 100;              // 30% of the 60% = 18% of the whole
export const READERS = 4;                                     // each section is read by at least four readers
export const DEADLINE = "7 Mei 2027, 11:59 malam ET";

// ---------- the written fields for each work, with their limits in characters, spaces included (CED p. 35) ----------
export const SW_FIELDS = [
  { key: 'ideas', name: "Gagasan terlihat secara visual", max: 250 },
  { key: 'materials', name: "Bahan yang dipakai", max: 150 },
  { key: 'processes', name: "Proses yang dipakai", max: 250 },
  { key: 'digital', name: "Alat digital", max: 200 },
  { key: 'citation', name: "Sitasi gambar", max: 200 },
];
export const SI_FIELDS = [
  { key: 'materials', name: "Bahan yang dipakai", max: 150 },
  { key: 'processes', name: "Proses yang dipakai", max: 350 },
  { key: 'digital', name: "Alat digital", max: 200 },
  { key: 'size', name: "Ukuran (tinggi × lebar × kedalaman, dalam inci)", max: null },
  { key: 'citation', name: "Sitasi gambar", max: 200 },
];
export const limit = (key, section = 'SW') => (section === 'SW' ? SW_FIELDS : SI_FIELDS).find(f => f.key === key).max;
export const LEN = s => s.length;                             // a field counts every character, spaces too

// one hypothetical work, a cut-paper collage of people waiting at a bus stop at night: a weak set of entries, and a strong one
export const WORK = "kolase kertas potong tentang orang-orang asing yang menunggu di halte bus malam";
export const WEAK = {
  ideas: "Sebuah halte bus.",
  materials: "Kertas dan cat.",
  processes: 'Collage.',
  digital: 'None.',
  citation: 'None.',
};
export const STRONG = {
  ideas: "Menunggu sebagai ritual sunyi yang dibagi orang-orang asing: tiap sosok berdiri dalam kolam cahayanya sendiri, dan rute bus yang membelah setiap tubuh menyatukan mereka menjadi satu kota.",
  materials: "Peta transit dari kertas potong, kartu bus kedaluwarsa, gouache yang diencerkan, dan grafit di atas mat board hitam.",
  processes: "Memotong tiap sosok dari peta rute sehingga rute melintasi tubuhnya; melapisi kartu untuk halte; menyapukan kolam cahaya dengan gouache encer; menggambar kisi halte dengan grafit.",
  digital: "Kamera ponsel untuk memotret karya jadi; level disesuaikan agar cocok dengan aslinya. Tanpa alat generatif.",
  citation: "Peta rute: peta transit umum cetak, dipotong dan dirakit ulang. Semua sosok digambar dan dipotong oleh senimannya.",
};
export const fieldsAt = u => { const strong = u >= 0.5, v = (u - 0.5 * strong) * 2; return { strong, v, type: smooth(0.05, 0.75, v) }; };

// ---------- 7.2 three components, unrelated → related → synthesized (CED 2.C.1) ----------
export const MPI = [
  { key: 'materials', name: "Bahan", def: "zat fisik yang dipakai untuk membuat karya seni dan desain" },
  { key: 'processes', name: "Proses", def: "kegiatan fisik dan konseptual termasuk penerapan yang terlibat dalam membuat karya seni dan desain" },
  { key: 'ideas', name: "Gagasan", def: "konsep yang dipakai untuk membuat karya seni dan desain (terlihat secara visual atau dalam tulisan)" },
];
export const STAGES = ['unrelated', 'related', 'synthesized'];
export const synthU = u => ({ join: smooth(0.1, 0.32, u), merge: smooth(0.45, 0.68, u), out: smooth(0.9, 1, u) });
export const synthStage = u => { const p = synthU(u); return p.out > 0.5 || p.join < 0.5 ? 0 : p.merge < 0.5 ? 1 : 2; };

// ---------- 7.3 the Selected Works rubric: one holistic score, 1–5, over three criteria ----------
export const LEVELS = [1, 2, 3, 4, 5];
export const RUB_A = ['', "mungkin mengidentifikasi", "mungkin mengidentifikasi", 'identifies', 'identifies', 'identifies'];
export const RUB_B = ['', "sedikit atau tidak ada", 'rudimentary', 'moderate', 'good', 'advanced'];               // visual evidence of 2-D skills
export const SKILL_LVL = ['', "tidak ada atau tidak jelas", "baru muncul dan belum berkembang", 'adequate', 'proficient', "sangat berkembang"];
export const RUB_C = ['', "sedikit atau tidak ada bukti", "sedikit atau tidak ada bukti", "terlihat, tetapi mungkin tidak jelas atau tidak konsisten ditunjukkan", 'evident', "terlihat dan menunjukkan sintesis"];
export const RUB_C_SHORT = ['', "sedikit atau tidak ada", "sedikit atau tidak ada", 'unclear', 'evident', 'synthesis'];
export const MPI_LVL = ['', "sedikit atau tidak ada", "sedikit atau tidak ada", "terlihat, tetapi tidak jelas atau tidak konsisten ditunjukkan", 'evident', "terlihat dan menunjukkan sintesis"];
// the decision rule: writing that does not identify materials, processes and ideas leaves only 1 and 2; writing
// completely unrelated to the works caps the score at 2. `level` is where the visual evidence (B and C together) sits.
export const swScore = (written, level) => written === 'identifies' ? level : Math.min(level, 2);
export const CASES = [
  { written: 'identifies', level: 4, text: "tulisan mengidentifikasi ketiganya; keterampilan baik; hubungan terlihat" },
  { written: 'missing', level: 4, text: "kolom gagasan hanya berisi judul; keterampilan baik; hubungan terlihat" },
  { written: 'identifies', level: 5, text: "tulisan mengidentifikasi ketiganya; keterampilan tingkat lanjut; sintesis" },
  { written: 'unrelated', level: 3, text: "tulisan menjelaskan karya lain; keterampilan menengah" },
  { written: 'identifies', level: 3, text: "tulisan mengidentifikasi ketiganya; keterampilan menengah; hubungan tidak jelas" },
];
export const caseAt = s => { const c = cycle(s, 'rubric', CASES.length), k = CASES[c.k]; return { ...c, ...k, score: swScore(k.written, k.level), capped: swScore(k.written, k.level) < k.level }; };
export const WRITTEN_SHORT = { identifies: "mengidentifikasi ketiganya", missing: "gagasan hilang", unrelated: 'unrelated' };
export const WRITTEN = { identifies: "mengidentifikasi bahan, proses, dan gagasan", missing: "tidak mengidentifikasi ketiganya", unrelated: "sama sekali tak berkaitan dengan karya" };

// ---------- 7.5 critique: four ways of looking (CED 1.A.4, 1.E.1, 3.B.1) ----------
export const STEPS = [
  { key: 'describe', name: "Deskripsikan", text: "sebutkan apa yang ada: komponen, ditunjuk dan didaftar" },
  { key: 'analyze', name: "Analisis", text: "bagaimana komponen berinteraksi: apa terhubung dengan apa" },
  { key: 'interpret', name: "Tafsirkan", text: "pemahaman berdasarkan pengalaman dan sudut pandang pribadi" },
  { key: 'evaluate', name: "Evaluasi", text: "memakai bukti untuk membandingkan karya dengan kriteria tertentu" },
];
export const CONTEXT = ['when', 'where', 'how', 'why', "oleh siapa"];    // a work was made, and viewed (CED 1.C.4)

// ---------- 7.6 photographing the work (studio set-up hypothetical; the light law is the inverse square with the cosine) ----------
// a work W inches wide; lamps L inches from its centre, at ANG degrees to its surface. Light on a point x along the
// work from a lamp at (lx, lz): E = I · lz / r³ (inverse square times the cosine of the angle of incidence).
export const PHOTO = { W: 24, H: 18, L: 48, ANG: 45, cam: 60, tilt: 20 };
const rad = d => d * Math.PI / 180;
export const lampPos = side => [side * PHOTO.L * Math.cos(rad(PHOTO.ANG)), PHOTO.L * Math.sin(rad(PHOTO.ANG))];
export const lux = (x, lamps) => lamps.reduce((a, side) => { const [lx, lz] = lampPos(side), r = Math.hypot(x - lx, lz); return a + lz / r ** 3; }, 0);
// one lamp on the left: the far edge's light as a share of the near edge's; two lamps: the edge against the centre
export const ONE_LAMP = lux(PHOTO.W / 2, [-1]) / lux(-PHOTO.W / 2, [-1]);
export const TWO_LAMP = lux(PHOTO.W / 2, [-1, 1]) / lux(0, [-1, 1]);
// keystone: a work tilted by `tilt` degrees to the lens shows its far edge narrower: far ÷ near widths on the photo
export const keystone = (tilt, d = PHOTO.cam, h = PHOTO.H) => { const z = h / 2 * Math.sin(rad(tilt)); return (d - z) / (d + z); };
export const KEY = keystone(PHOTO.tilt);
export const photoU = u => ({ two: smooth(0.22, 0.3, u) * (1 - smooth(0.94, 1, u)), tilt: smooth(0.4, 0.48, u) * (1 - smooth(0.6, 0.68, u)), crop: smooth(0.72, 0.84, u) * (1 - smooth(0.94, 1, u)) });
export const photoStep = u => u < 0.26 ? "satu lampu: sisi yang jauh menjadi gelap" : u < 0.4 ? "dua lampu pada 45°: cahaya merata" : u < 0.64 ? `dimiringkan ${PHOTO.tilt}°: tepi jauh menyusut (keystone)` : u < 0.74 ? "lurus kembali terhadap lensa" : "dipotong sampai tepi karya";
// what ced.txt lists as images that do not support success
export const BAD_IMAGES = ['unclear', "tidak fokus", "kurang kontras dan detail", 'distorted', "terlalu terang atau gelap", 'incomplete', 'ambiguous', "latar yang mengganggu"];

// ---------- 7.7 the 2025 AP 2-D Art and Design scores (College Board, 48,798 students) ----------
export const DIST = [{ s: 5, p: 11.8 }, { s: 4, p: 29.3 }, { s: 3, p: 41.9 }, { s: 2, p: 13.6 }, { s: 1, p: 3.3 }];
export const N2025 = 48798;
export const PASS = Math.round(10 * DIST.filter(d => d.s >= 3).reduce((a, d) => a + d.p, 0)) / 10;   // 3 or higher
export const scoreU = u => smooth(0.04, 0.5, u) * (1 - smooth(0.9, 1, u));

// ---------- 7.8 choosing the five: ten candidate works, rated on the rubric's two visual criteria (hypothetical) ----------
// skill and mpi on the 1–5 levels; idea: is the written idea visually evident in the work?
export const POOL = [
  { skill: 4, mpi: 4, idea: true }, { skill: 3, mpi: 2, idea: false }, { skill: 5, mpi: 5, idea: true }, { skill: 4, mpi: 3, idea: true },
  { skill: 2, mpi: 2, idea: false }, { skill: 5, mpi: 4, idea: true }, { skill: 3, mpi: 3, idea: true }, { skill: 4, mpi: 5, idea: true },
  { skill: 5, mpi: 3, idea: false }, { skill: 4, mpi: 4, idea: true },
];
export const rank = w => w.skill + w.mpi + (w.idea ? 1 : 0);
export const CHOSEN = POOL.map((w, i) => i).sort((a, b) => rank(POOL[b]) - rank(POOL[a]) || a - b).slice(0, SW.works);
export const chooseU = u => ({ rise: smooth(0.2, 0.5, u) * (1 - smooth(0.88, 0.98, u)) });
