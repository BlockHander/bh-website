// Reading informational text (English 6–8, chapter 4): the article the chapter reads, what the figure draws from it,
// and the clock of every scene. "Directions in the Dark" is an original article written for this book. Its facts: the
// waggle run on the upright comb, its angle from straight up matching the food's angle from the sun, a longer run for
// farther food, and Karl von Frisch's share of the 1973 Nobel Prize in Physiology or Medicine (with Konrad Lorenz and
// Nikolaas Tinbergen, nobelprize.org). The 40° is the article's own example. Each scene reads one clock (seconds); with
// reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { dance: 12, central: 16, cite: 18, structures: 20, para: 16 };
export const STILL = { dance: 2.4, central: 13, cite: 14, structures: 9, para: 13 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- the article, paragraph by paragraph (each paragraph a list of its sentences) ----------
export const TITLE = "Directions in the Dark";
export const ARTICLE = [
  ["A honeybee that finds a patch of flowers cannot draw a map or point the way.", "Yet within minutes, other bees from her hive are flying straight to the flowers.", "She has told them where to go with a dance."],
  ["Inside the dark hive, the bee walks in a straight line across the upright wall of honeycomb, shaking her body from side to side.", "This is called the waggle run.", "Then she circles back and does it again, turning left one time and right the next, so her path makes a figure eight."],
  ["The direction of the waggle run carries the first part of the message.", "Straight up the comb stands for the direction of the sun.", "If the flowers lie 40 degrees to the right of the sun, the waggle run points 40 degrees to the right of straight up."],
  ["The length of the waggle run carries the second part.", "The farther away the flowers are, the longer the bee waggles."],
  ["The Austrian scientist Karl von Frisch spent years watching marked bees at feeding dishes that he moved farther and farther from the hive.", "His work decoding the dance helped earn him a share of the 1973 Nobel Prize in Physiology or Medicine."],
];
export const SENTENCES = ARTICLE.flat();
export const NOBEL = { year: 1973, prize: "Physiology or Medicine", with: ["Konrad Lorenz", "Nikolaas Tinbergen"] };
export const ANGLE = 40;   // degrees right of the sun: the article's example

// ---------- 4.5 the dance: a figure eight on the comb, the waggle run tilted ANGLE from straight up ----------
// one loop of the dance: the waggle run (first half of the run), then a turn back to its start (left, then right)
export function bee(u) {
  const h = 2 * frac(u), side = h < 1 ? -1 : 1, v = frac(h);   // two figure-eight halves per run
  if (v < 0.5) { const t = v / 0.5; return { x: 0, y: -1.6 + 3.2 * t, waggle: Math.sin(2 * Math.PI * 9 * t), run: true, side }; }
  const t = (v - 0.5) / 0.5, a = Math.PI * t;   // a half circle back down beside the run
  return { x: side * 1.2 * Math.sin(a), y: 1.6 - 3.2 * t, waggle: 0, run: false, side };
}

// ---------- 4.1 the central idea and its supports ----------
export const CENTRAL = "Honeybees dance to tell one another the direction and distance of food.";
export const DETAILS = [
  { text: "the waggle run traces a figure eight", para: 1 },
  { text: "its direction shows where the food is", para: 2 },
  { text: "its length shows how far away", para: 3 },
  { text: "von Frisch decoded it, and shared a Nobel", para: 4 },
];
export const riseU = (u, i) => smooth(0.06 + 0.16 * i, 0.2 + 0.16 * i, u) * (1 - smooth(0.92, 0.99, u));
export const topU = u => smooth(0.72, 0.82, u) * (1 - smooth(0.92, 0.99, u));

// ---------- 4.2 citing evidence: a claim, and how well each sentence supports it ----------
export const CLAIM = "The dance tells other bees which way to fly.";
// the sentences offered as evidence (indexes into SENTENCES), strongest first: direct, then partial, then off the point
export const EVIDENCE = [
  { s: 8, strength: 'strongest', why: "ia menyatakan dengan tepat bagaimana sudut larian itu memberi arah" },
  { s: 1, strength: 'some', why: "lebah terbang terus ke bunga, tetapi ia tidak menyatakan bagaimana" },
  { s: 10, strength: "tidak berkaitan dengan maksud", why: "ia tentang jarak, bukan arah" },
];
export const citeAt = u => Math.min(2, Math.floor(u * 3));

// ---------- 4.3 five text structures, and their signal words ----------
export const STRUCTURES = [
  { name: "urutan", signal: "first, next, then, finally", key: 'seq' },
  { name: "sebab dan akibat", signal: "because, so, as a result", key: 'cause' },
  { name: "bandingkan dan beza (compare and contrast)", signal: "like, unlike, however, both", key: 'compare' },
  { name: "masalah dan penyelesaian", signal: "the problem, to solve this", key: 'problem' },
  { name: "pemerian", signal: "for example, such as, features", key: 'desc' },
];
export const structAt = u => Math.min(4, Math.floor(u * 5));

// ---------- 4.4 a paragraph builds one idea: the third paragraph, sentence by sentence ----------
export const PARA = 2;
export const ROLES = [{ role: "ayat topik", does: "menamakan idea itu" }, { role: "fakta utama", does: "menyatakan apa yang diwakili oleh “up”" }, { role: 'example', does: "menunjukkan peraturan itu dengan 40 darjah" }];
export const stackAt = u => 3 * smooth(0.05, 0.8, u) * (1 - smooth(0.92, 0.99, u));
