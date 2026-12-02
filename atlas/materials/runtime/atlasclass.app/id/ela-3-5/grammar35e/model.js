// Grammar and conventions model: the sentences the chapter takes apart, and the clock. Pure functions, no three.js.
// Every sentence is written for Atlas; the rules are the Common Core Language standards' (L.3.1–L.5.2).

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 7.2;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 7.1 parts of speech ----------
export const SENT = [["The", 'article'], ['small', 'adjective'], ['dog', 'noun'], ['quickly', 'adverb'], ['chased', 'verb'], ['a', 'article'], ['red', 'adjective'], ['ball', 'noun'], ['across', 'preposition'], ['the', 'article'], ['yard.', 'noun']];
export const POS = [
  ['noun', "menyebut orang, tempat, benda, atau gagasan", "dog, yard, kindness"],
  ['verb', "menunjukkan tindakan atau keadaan", "chased, is, think"],
  ['adjective', "menerangkan kata benda", "small, red, three"],
  ['adverb', "menjelaskan bagaimana, kapan, atau di mana", "quickly, soon, outside"],
  ['preposition', "menghubungkan kata benda dengan bagian kalimat lainnya", "across, under, after"],
  ['pronoun', "menggantikan kata benda", "she, it, they"],
  ['conjunction', "menggabungkan kata atau kalimat", "and, but, so"],
];
export const SHOWN = ['noun', 'verb', 'adjective', 'adverb', 'preposition'];
export const pos1 = c => SHOWN[Math.min(SHOWN.length - 1, Math.floor(U(c) * SHOWN.length))];

// ---------- 7.2 verb tenses ----------
export const TENSES = [
  ['simple', 'walked', 'walk', "will walk"],
  ['progressive', "was walking", "is walking", "will be walking"],
  ['perfect', "had walked", "has walked", "will have walked"],
];
export const TIMES = ['past', 'present', 'future'];
export const IRREG = [['run', 'ran'], ['eat', 'ate'], ['go', 'went'], ['see', 'saw'], ['bring', 'brought']];
export const tense2 = c => { const k = Math.min(8, Math.floor(U(c) * 9)); return [Math.floor(k / 3), k % 3]; };   // [row, time]

// ---------- 7.3 agreement ----------
export const AGREE = [["The dog", 'runs', 'one'], ["The dogs", 'run', "lebih dari satu"]];
export const PRONOUN = ["Maya lost her mitten.", "The kids grabbed their coats."];
export const agree3 = c => Math.floor(U(c) * 2);   // which pair is shown: half a run each
export const flip3 = c => { const u = frac(U(c) * 2); return smooth(0.1, 0.3, u) * (1 - smooth(0.8, 0.95, u)); };

// ---------- 7.4 compound sentences ----------
export const A4 = "I wanted to swim", B4 = "the pool was closed", JOIN4 = ", but";
export const FANBOYS = ['for', 'and', 'nor', 'but', 'or', 'yet', 'so'];
export const COMPLEX = "Because the pool was closed, we went to the park.";
export const RUNON = "I wanted to swim the pool was closed.";
export const FRAG = "Because the pool was closed.";
export const join4 = c => hold(U(c), 0.15, 0.4, 0.8, 0.95);

// ---------- 7.5 commas ----------
export const LIST5 = ["Kami", 'packed', 'apples', ',', 'grapes', ',', 'and', 'cheese.'];
export const COMMAS = [
  ["dalam sebuah daftar", "We packed apples, grapes, and cheese."],
  ["dalam sebuah alamat", "She lives in Austin, Texas."],
  ["dalam sebuah tanggal", "He was born on May 2, 2016."],
  ["sebelum and, but, so dalam kalimat majemuk", "I wanted to swim, but the pool was closed."],
  ["setelah kata atau frasa pembuka", "After lunch, we read."],
  ["dengan yes, no, dan nama orang yang diajak bicara", "Yes, Sam, you may go."],
];
export const drop5 = (c, i) => smooth(0.2 + 0.25 * i, 0.32 + 0.25 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 7.6 quotation marks ----------
export const SPOKEN = ['Let’s', 'build', 'a', 'fort,'];
export const SAID = "said Kai.";
export const QUOTES = [['before', "“Let’s build a fort,” said Kai."], ['after', "Kai said, “Let’s build a fort.”"], ["sebuah pertanyaan", "“Can I help?” asked Lena."], ["sebuah judul", "We sang “America the Beautiful.”"]];
export const wrap6 = c => hold(U(c), 0.15, 0.4, 0.82, 0.95);

// ---------- 7.7 words that are easy to mix up ----------
export const MIXED = [
  ['there', "sebuah tempat", "Put the box over there."],
  ['their', "milik mereka", "The kids packed their lunches."],
  ['they’re', "yaitu", "They’re going to the park."],
];
export const MORE_MIXED = [["to, too, two", "go to school; me too; two cats"], ["its, it’s", "the dog wagged its tail; it’s raining"], ["your, you’re", "your hat; you’re late"]];
export const fit7 = (c, i) => smooth(0.1 + 0.22 * i, 0.26 + 0.22 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
