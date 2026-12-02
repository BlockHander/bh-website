// Reading to learn model: the chapter's short fact texts (original, written for this book; the frog facts are the
// common life cycle: egg, tadpole with gills and a tail, back legs, then front legs, then the tail shrinks), and every
// stage and count the figure shows. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 11.5;                        // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);

// ---------- opener: books that teach ----------
export const BOOKS0 = ["Frogs", "Bees", "Biji"];
export const pick0 = c => smooth(0.1, 0.3, U(c)) * (1 - smooth(0.85, 0.95, U(c)));

// ---------- the frog text ----------
export const HEADING = "How Frogs Grow";
export const TEXT = [
  "Many frogs lay their eggs in ponds.",
  "A tadpole hatches from each egg.",
  "A tadpole lives in the water. It breathes with gills and swims with its tail.",
  "Soon it grows back legs. Then it grows front legs.",
  "Its tail gets shorter and shorter.",
  "Now it is a frog! A frog can hop on land and swim in water.",
];

// ---------- RI.K.1, RI.1.1, RI.2.1 asking and answering questions about one sentence ----------
export const SENT1 = ["Masuk", 'spring,', 'many', 'frogs', 'lay', 'eggs', 'in', 'ponds.'];
// each question and the words (by index) that answer it
export const ASK1 = [['When?', [0, 1]], ['Who?', [2, 3]], ["What do they do?", [4, 5]], ['Where?', [6, 7]]];
export const q1 = c => stepsDone(U(c), ASK1.length, 0.04, 0.88);
export const answer1 = ([, idx]) => idx.map(i => SENT1[i]).join(' ').replace(/[,.]$/, '');

// ---------- RI.K.2, RI.1.2 the main topic and key details ----------
export const TOPIC2 = "Frogs";
export const DETAILS2 = ["Frogs start life as eggs.", "Frogs have strong back legs for jumping.", "Frogs can live on land and in water."];
export const d2 = c => stepsDone(U(c), DETAILS2.length, 0.1, 0.7);

// ---------- RI.1.5, RI.2.5 text features ----------
export const FEATURES3 = [['heading', "memberi tahu halaman ini tentang apa"], ['picture', "menunjukkan apa yang dikatakan kata-kata"], ['caption', "menceritakan tentang gambar"], ["kata tebal (bold word)", "kata yang penting; cari di daftar istilah"]];
export const CAPTION3 = "A tadpole has a tail.";
export const BOLD3 = 'tadpole';
export const f3 = c => stepsDone(U(c), FEATURES3.length, 0.04, 0.88);

// ---------- RI.1.7, RI.2.7 a diagram: the frog's life cycle ----------
export const CYCLE4 = [['egg', "eggs in the pond"], ['tadpole', "gills and a tail"], ['froglet', "legs grow, the tail shrinks"], ['frog', "lives on land and in water"]];
export const s4 = c => stepsDone(U(c), CYCLE4.length, 0.04, 0.88);

// ---------- RI.2.3 steps in order: planting a seed ----------
export const STEPS5 = [["Pertama", "Dig a small hole."], ["Berikutnya", "Put the seed in."], ["Then", "Cover it with soil."], ["Last", "Water it."]];
export const s5 = c => stepsDone(U(c), STEPS5.length, 0.04, 0.88);
