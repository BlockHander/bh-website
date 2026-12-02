// Art across cultures and time: every fact, date and number the pages quote and the figure draws. The standards are
// the National Core Arts Standards (2014), visual arts: VA:Re7 (perceive and analyze), VA:Re8 (interpret intent and
// meaning, sorting relevant from non-relevant context), VA:Re9 (apply criteria to evaluate) and VA:Cn11 (relate art to
// its society, culture and history). The four steps are Edmund Burke Feldman's method of art criticism (Art as Image
// and Idea, 1967). The worked example is Katsushika Hokusai, Under the Wave off Kanagawa (The Great Wave), from the
// series Thirty-six Views of Mount Fuji, about 1830–32, a woodblock print in ink and color on paper, 25.7 × 37.9 cm (the
// Metropolitan Museum of Art's impression, JP1847). Hokusai was born in 1760. Timeline dates are the usual textbook
// ones (Lascaux about 17,000 years old; the Great Pyramid finished about 2560 BCE; the Parthenon built 447–432 BCE; the
// Taj Mahal 1632–1653; The Starry Night painted in June 1889). The figure's model of the print is a simplified paper
// version of its composition, not a copy. The ratings on page 4.4 are one viewer's example, and the page says so.
export { frac, smooth, lerp } from '../arts.js';
import { frac } from '../arts.js';

export const RUN = { steps: 16, wave: 20, path: 12, context: 24, judge: 16, time: 24 };
export const STILL = { steps: 9, wave: 6, path: 9, context: 23, judge: 13, time: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the four steps ----------
export const STEPS = [
  ['describe', "Apa yang kulihat?", "catat hanya fakta: subjek, benda, warna, bahan, ukuran"],
  ['analyze', "Bagaimana karya ini tersusun?", "sebutkan unsur dan prinsip yang bekerja"],
  ['interpret', "Apa maknanya?", "suasana, pesan, dan konteks yang menjelaskannya"],
  ['judge', "Apakah karya ini berhasil?", "berikan penilaian dengan memakai kriteria dan bukti"],
];
export const stepAt = s => cycle(s, 'steps', STEPS.length);

// ---------- the worked example ----------
export const WORK = { artist: "Katsushika Hokusai", title: "Di Bawah Gelombang di Lepas Kanagawa", nick: "Ombak Besar", series: "Tiga Puluh Enam Pemandangan Gunung Fuji",
  date: "sekitar 1830–32", medium: "cetakan balok kayu, tinta dan warna di atas kertas", cm: [25.7, 37.9], born: 1760, place: "Edo (sekarang Tokyo), Jepang" };
export const AGE = [1830 - WORK.born, 1832 - WORK.born];                // about 70 when he made it
export const BOATS = 3;
export const SEE = [["ombak yang sangat besar", "melengkung, ujungnya pecah menjadi buih seperti cakar"], [`${BOATS} perahu panjang`, "para pendayung membungkuk rendah di dalamnya"],
  ["Gunung Fuji", "kecil, berpuncak salju, jauh di kejauhan"], ["warna", "kebanyakan biru, dengan buih putih dan langit pucat"],
  ["objek", `sebuah ${WORK.medium}, ${WORK.cm[0]} × ${WORK.cm[1]} cm`]];
export const seeAt = s => cycle(s, 'wave', SEE.length);

// ---------- analyze: the eye's path ----------
export const PATH_N = 40;                                              // points along the path the eye follows
export const pathAt = s => { const u = U(s, 'path'); return Math.min(1, u / 0.7); };   // draws over 70% of the run, then holds

// ---------- interpret: sorting context ----------
export const CONTEXT = [
  ["Fuji adalah gunung tertinggi di Jepang, dan gunung yang dianggap suci", true],
  ["karya ini bagian dari serial berjudul Tiga Puluh Enam Pemandangan Gunung Fuji", true],
  ["biru Prusia, pigmen impor baru, menghasilkan warna biru yang pekat", true],
  ["salinannya dijual sebagai casing ponsel pada masa kini", false],
  ["museum yang memilikinya punya toko suvenir", false],
  ["sepupuku tidak suka perahu", false],
];
export const contextAt = s => cycle(s, 'context', CONTEXT.length);

// ---------- judge: criteria ----------
export const CRITERIA = [['composition', 4], ['craftsmanship', 4], ['expression', 3], ['originality', 4]];   // one viewer's ratings, out of 4
export const MAXR = 4;
export const judgeAt = s => Math.min(1, U(s, 'judge') / 0.5);

// ---------- across cultures and time ----------
// year (negative: BCE), name, place; Lascaux is dated in years ago, set here as about 15,000 BCE
export const TIMELINE = [
  [-15000, "Lukisan gua Lascaux", "Prancis", "sekitar 17,000 tahun lalu"],
  [-2560, "Piramida Agung Giza", "Mesir", "sekitar 2560 SM"],
  [-440, "Parthenon", "Yunani", "447–432 SM"],
  [1643, "Taj Mahal", "India", '1632–1653'],
  [1831, "Ombak Besar", "Jepang", "sekitar 1830–32"],
  [1889, "Malam Berbintang", "seorang seniman Belanda, di Prancis", '1889'],
];
export const timeAt = s => cycle(s, 'time', TIMELINE.length);
