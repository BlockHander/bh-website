// Poetry and figurative language (English 6–8, chapter 3): every poem the pages quote and the figure draws, and the
// clock of every scene. The poems are public domain, copied as English Literature copies them (literature/figurative and
// literature/structure, each from the Project Gutenberg text named beside it). The sentence on the tone dial is
// original. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { compare: 18, hope: 18, sound: 16, tone: 15, form: 16 };
export const STILL = { compare: 14, hope: 15, sound: 13, tone: 12.5, form: 12 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- the poems ('' is a stanza break) ----------
// https://www.gutenberg.org/ebooks/1279 (Poems and Songs of Robert Burns; the song 1794), lines 1–4
export const BURNS = ["O my Luve’s like a red, red rose,", "That’s newly sprung in June:", "O my Luve’s like the melodie,", "That’s sweetly play’d in tune."];
// https://www.gutenberg.org/ebooks/12242 (Poems, Second Series, 1891)
export const HOPE = ["Hope is the thing with feathers", "That perches in the soul,", "And sings the tune without the words,", "And never stops at all,", '',
  "And sweetest in the gale is heard;", "And sore must be the storm", "That could abash the little bird", "That kept so many warm."];
// https://www.gutenberg.org/ebooks/58611 (New Hampshire, 1923)
export const FROST = ["Nature's first green is gold,", "Her hardest hue to hold.", "Her early leaf's a flower;", "But only so an hour.", "Then leaf subsides to leaf.", "So Eden sank to grief,", "So dawn goes down to day.", "Nothing gold can stay."];

// ---------- 3.1 two comparisons: a simile (with "like") and a metaphor (without) ----------
export const COMPARE = [
  { kind: 'simile', main: "my Luve", comp: "a red, red rose", word: 'like', traits: ['beautiful', "fresco, “newly sprung”"], src: 'Burns' },
  { kind: 'metaphor', main: 'hope', comp: "un pájaro", word: 'is', traits: ['“feathers”', "canta sin parar", "da calor a los demás"], src: 'Dickinson' },
];
export const traitU = (u, k) => smooth(0.1 + 0.16 * k, 0.26 + 0.16 * k, u) * (1 - smooth(0.9, 0.99, u));

// ---------- 3.2 the extended metaphor: every line that keeps the bird going (line numbers from 0; 4 is the break) ----------
export const BIRD_LINES = [0, 1, 2, 3, 5, 7, 8];
export const BIRD_WORDS = ['feathers', 'perches', "sings the tune", "never stops", "in the gale is heard", "the little bird", "kept so many warm"];
export const birdAt = u => u > 0.95 ? 0 : Math.min(BIRD_LINES.length, Math.floor(smooth(0.04, 0.82, u) * (BIRD_LINES.length + 0.999)));
// personification in Frost: Nature is "Her"
export const PERSON = { line: 1, word: "Her", what: "la naturaleza, con el pronombre de una mujer" };

// ---------- 3.3 sound: end rhyme in couplets, and alliteration ----------
// the sound each line ends on, by its last word: the rhyme scheme counts each new sound as the next letter
export const END = ['gold', 'hold', 'flower', 'hour', 'leaf', 'grief', 'day', 'stay'];
export const RHYME_SOUND = { gold: 'old', hold: 'old', flower: 'ower', hour: 'our', leaf: 'eaf', grief: 'ief', day: 'ay', stay: 'ay' };
export const SCHEME = 'aabbccdd';
export const ALLIT = [{ line: 1, sound: 'h', words: ["Her", 'hardest', 'hue', 'hold'] }, { line: 6, sound: 'd', words: ['dawn', 'down', 'day'] }];
export const pairAt = u => Math.min(3, Math.floor(smooth(0.04, 0.86, u) * 3.999));

// ---------- 3.4 connotation: one sentence, three verbs, three tones ----------
export const TONE = { frame: ["El viento", "through the empty house."], words: [
  { w: 'whispered', feel: "tranquilo, incluso suave", dial: -0.8 },
  { w: 'blew', feel: "neutral: solo el hecho", dial: 0 },
  { w: 'howled', feel: "salvaje y amenazante", dial: 0.8 },
] };
export const toneAt = u => Math.min(2, Math.floor(u * 3));
export const dialAt = u => { const k = u * 3, i = Math.min(2, Math.floor(k)), f = k - i, a = TONE.words[i].dial, b = TONE.words[(i + 1) % 3].dial; return a + (b - a) * smooth(0.8, 1, f); };

// ---------- 3.5 form: four couplets, each one a step down from something golden ----------
export const STEPS = [
  { lines: [0, 1], fall: "first green is gold, the hardest hue to hold" },
  { lines: [2, 3], fall: "the first leaf is a flower, for only an hour" },
  { lines: [4, 5], fall: "leaf subsides to leaf; Eden sank to grief" },
  { lines: [6, 7], fall: "dawn goes down to day: nothing gold can stay" },
];
export const stepAt = u => 4 * smooth(0.05, 0.85, u);
