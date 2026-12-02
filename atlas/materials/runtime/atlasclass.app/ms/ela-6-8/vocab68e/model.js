// Vocabulary (English 6–8, chapter 9): every word, root and example sentence the pages quote and the figure builds,
// and the clock of every scene. The roots and their meanings are the standard Greek and Latin ones (any dictionary's
// etymology: Latin videre "to see", portare "to carry"; Greek tele "far", phone "sound", bios "life", -logia "study").
// The example sentences are original. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { context: 16, build: 18, tree: 15, scale: 14, analogy: 18 };
export const STILL = { context: 12, build: 4, tree: 4, scale: 10, analogy: 4 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- 9.1 context clues: the unknown word, and the words around it that explain it ----------
export const CONTEXT = { words: ["The", 'desert', 'was', 'so', 'arid', 'that', 'no', 'rain', 'had', 'fallen', 'for', 'a', 'year.'], target: 4, clues: [6, 7, 9], meaning: "sangat kering" };
export const CLUE_KINDS = [
  { kind: 'definition', ex: "The <b>nocturnal</b> owl, an animal active at night, slept all day." },
  { kind: 'synonym', ex: "The puppy was <b>timid</b>, or shy, around strangers." },
  { kind: 'antonym', ex: "Unlike his <b>boisterous</b> brother, Sam was quiet." },
  { kind: 'example', ex: "She loves <b>citrus</b> fruits, such as lemons and oranges." },
];
export const clueU = (u, i) => smooth(0.1 + 0.15 * i, 0.3 + 0.15 * i, u) * (1 - smooth(0.88, 0.97, u));
export const meaningU = u => smooth(0.68, 0.76, u) * (1 - smooth(0.88, 0.97, u));

// ---------- 9.2 a word built from parts: prefix, root, suffix ----------
export const BUILDS = [
  { word: 'invisible', parts: [['in', 'not', 'prefix'], ['vis', 'see', "akar (Latin)"], ['ible', "boleh di-", 'suffix']], meaning: "tidak dapat dilihat" },
  { word: 'telephone', parts: [['tele', 'far', "akar (Yunani)"], ['phone', 'sound', "akar (Yunani)"]], meaning: "alat yang membawa bunyi jauh" },
  { word: 'biology', parts: [['bio', 'life', "akar (Yunani)"], ['logy', "kajian tentang", "akhiran (Yunani)"]], meaning: "kajian tentang hidupan" },
];
export const buildAt = u => Math.min(2, Math.floor(u * 3));
export const snap = u => { const f = u * 3 - Math.floor(u * 3); return smooth(0.15, 0.45, f) * (1 - smooth(0.85, 0.98, f)); };

// ---------- 9.3 one root, many words ----------
export const ROOT = { root: 'port', means: 'carry' };
export const FAMILY = [
  { word: 'transport', gloss: "membawa merentasi" },
  { word: 'portable', gloss: "boleh dibawa" },
  { word: 'export', gloss: "membawa keluar dari sesebuah negara" },
  { word: 'import', gloss: "membawa masuk ke sesebuah negara" },
  { word: 'porter', gloss: "orang yang membawa beg" },
];
export const famAt = u => Math.min(FAMILY.length - 1, Math.floor(u * FAMILY.length));

// ---------- 9.4 shades of meaning: words for the same feeling, weakest to strongest ----------
export const SHADES = ['content', 'happy', 'delighted', 'ecstatic'];
export const shadeAt = u => 3 * smooth(0.05, 0.6, u) * (1 - smooth(0.75, 0.95, u));

// ---------- 9.5 analogies: two pairs, one relationship ----------
export const ANALOGIES = [
  { a: ['bird', 'nest'], b: ['bee', 'hive'], rel: "seekor haiwan dan rumahnya" },
  { a: ['petal', 'flower'], b: ['page', 'book'], rel: "satu bahagian dan keseluruhannya" },
  { a: ['hot', 'cold'], b: ['tall', 'short'], rel: 'opposites' },
];
export const anaAt = u => Math.min(2, Math.floor(u * 3));
export const anaU = u => { const f = u * 3 - Math.floor(u * 3); return { first: smooth(0.1, 0.35, f) * (1 - smooth(0.88, 0.98, f)), second: smooth(0.45, 0.7, f) * (1 - smooth(0.88, 0.98, f)) }; };
