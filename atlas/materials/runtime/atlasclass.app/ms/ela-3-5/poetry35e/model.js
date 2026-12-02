// Poetry, drama and figurative language model: the texts the chapter reads, and the clock. Pure functions, no three.js.
// “My Shadow” is Robert Louis Stevenson’s, from A Child’s Garden of Verses (1885), public domain, copied from
// https://en.wikisource.org/wiki/A_Child%27s_Garden_of_Verses/My_Shadow (first two stanzas). Everything else is written for Atlas.

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 6.6;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 3.1 the poem: lines, stanzas, rhyme ('' is the break between stanzas) ----------
export const SHADOW = [
  "I have a little shadow that goes in and out with me,",
  "And what can be the use of him is more than I can see.",
  "He is very, very like me from the heels up to the head;",
  "And I see him jump before me, when I jump into my bed.",
  '',
  "The funniest thing about him is the way he likes to grow—",
  "Not at all like proper children, which is always very slow;",
  "For he sometimes shoots up taller like an india-rubber ball,",
  "And he sometimes gets so little that there’s none of him at all.",
];
export const SRC = "Robert Louis Stevenson, “My Shadow” (1885), stanzas 1–2";
// rhyming pairs: [line, line, the rhyme]
export const RHYMES = [[0, 1, "me / see"], [2, 3, "head / bed"], [5, 6, "grow / slow"], [7, 8, "ball / all"]];
export const LINES = SHADOW.filter(Boolean).length, STANZAS = 2;
export const rhymeK = (c, i) => smooth(0.05 + 0.2 * i, 0.17 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 3.2 simile and metaphor: traits travel from what the thing is compared to ----------
export const SIMILE = {
  line: "For he sometimes shoots up taller like an india-rubber ball,",
  main: "the shadow", comp: "a rubber ball",
  traits: [["melonjak naik dengan pantas", true], ["melantun turun semula", true], ["berbentuk bulat", false], ["diperbuat daripada getah", false]],
};
export const METAPHOR = { line: "After the bell, the hallway was a river of backpacks.", main: "the hallway", comp: "a river", carries: "penuh dan mengalir, semuanya bergerak ke satu arah" };
export const traitK = (c, i) => smooth(0.08 + 0.16 * i, 0.22 + 0.16 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 3.3 personification and hyperbole ----------
export const PERS = { line: "The old car coughed, groaned, and refused to climb the hill.", thing: "the car", human: ['coughed', 'groaned', 'refused'] };
export const HYPER = { line: "This backpack weighs a ton!", means: "beg sekolah itu sangat berat" };
export const pers3 = c => smooth(0.15, 0.4, U(c)) * (1 - smooth(0.82, 0.95, U(c)));

// ---------- 3.4 idioms, adages and proverbs ----------
export const IDIOMS = [
  { say: "It’s raining cats and dogs.", literal: "haiwan jatuh dari langit", means: "hujan turun dengan sangat lebat", kind: 'idiom' },
  { say: "Don’t judge a book by its cover.", literal: "lihat isi sebuah buku sebelum anda membuat keputusan", means: "jangan menilai seseorang daripada rupanya", kind: 'proverb' },
  { say: "Break a leg!", literal: "mencederakan diri sendiri", means: "semoga berjaya", kind: 'idiom' },
  { say: "The early bird catches the worm.", literal: "burung yang bangun awal dapat makan", means: "memulakan awal membantu anda berjaya", kind: 'adage' },
];
export const swing4 = c => hold(U(c), 0.3, 0.45, 0.85, 0.97);   // 0: the literal picture; 1: the meaning

// ---------- 3.5 drama: a script, line by line ----------
export const SCRIPT = [
  ['title', "THE LOST MITTEN"],
  ['cast', "CHARACTERS: MIA, a girl of nine; JUNE, her friend"],
  ['setting', "SETTING: A snowy playground, after school."],
  ['direction', "(MIA kneels and digs in the snow.)"],
  ['dialogue', "JUNE: What are you looking for?"],
  ['dialogue', "MIA: (sadly) My red mitten. Grandma knitted it."],
  ['dialogue', "JUNE: (pointing at the slide) Is that it, on the slide?"],
];
export const line5 = c => Math.min(SCRIPT.length - 1, Math.floor(U(c) * SCRIPT.length));
export const kneel5 = c => { const k = line5(c); return k >= 3 && k <= 5 ? 1 : 0; };

// ---------- 3.6 sound and sense ----------
export const SOUNDS = ['crash', 'buzz', 'sizzle', 'pop'];
export const ALLIT = "Six slippery snails slid slowly south.";
export const IMAGERY = [['sight', "the gray sky sagged low"], ['sound', "thunder grumbled"], ['smell', "the air smelled like wet pennies"], ['touch', "cold drops stung my cheeks"]];
export const ring6 = (c, i) => frac(U(c) * 3 - i / 3);   // three ripples a run, each 0 → 1 as it spreads
export const word6 = c => SOUNDS[Math.min(SOUNDS.length - 1, Math.floor(U(c) * SOUNDS.length))];
