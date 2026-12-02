// Word study model: every word the figure builds and the text quotes. Pure functions of the clock, no three.js.
// The examples are the Common Core's own where it gives them (heat/preheat, care/careless, agreeable/disagreeable,
// telegraph/photograph/autograph, knew/believed/suspected/heard/wondered); the sentences are written for Atlas.

// ---------- the clock: every scene loops on one run ----------
export const RUN = 12;
export const STILL = 7.2;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// out and back within a run: 0 until a, up to 1 by b, held, back to 0 from c to d
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
// row i of n joins in its turn, all stay joined, and all come apart at the end of the run
export const joinK = (u, i, n) => hold(u, 0.06 + 0.12 * i, 0.14 + 0.12 * i, 0.86, 0.96) * (n > i ? 1 : 0);
export const active = (u, n) => u > 0.86 ? -1 : Math.min(n - 1, Math.floor((u - 0.06) / 0.12));

// ---------- opener: un + kind + ness ----------
export const BUILD = { pre: 'un', root: 'kind', suf: 'ness', word: 'unkindness', means: "친절하지 않은 상태" };

// ---------- 1.1 prefixes: a prefix goes before a base word and changes its meaning ----------
export const PREFIX = [
  { pre: 'un', base: 'lock', means: "아님, 또는 반대", word: 'unlock' },
  { pre: 're', base: 'fill', means: 'again', word: 'refill' },
  { pre: 'pre', base: 'heat', means: 'before', word: 'preheat' },
  { pre: 'dis', base: 'agree', means: "아님, 또는 반대", word: 'disagree' },
  { pre: 'mis', base: 'spell', means: 'wrongly', word: 'misspell' },
];

// ---------- 1.2 suffixes: a suffix goes after a base word; it changes the meaning and often the kind of word ----------
export const SUFFIX = [
  { base: 'care', suf: 'ful', means: "~로 가득한", word: 'careful', kind: 'adjective' },
  { base: 'care', suf: 'less', means: 'without', word: 'careless', kind: 'adjective' },
  { base: 'teach', suf: 'er', means: "~하는 사람", word: 'teacher', kind: 'noun' },
  { base: 'quick', suf: 'ly', means: "~한 방식으로", word: 'quickly', kind: 'adverb' },
  { base: 'agree', suf: 'able', means: "~할 수 있는, 또는 쉽게 ~하는", word: 'agreeable', kind: 'adjective' },
];

// ---------- 1.3 Greek and Latin roots: one root, many words ----------
export const ROOT = { root: 'graph', means: "쓰거나 그리다", from: "그리스어" };
export const GRAPH = [
  { word: 'autograph', part: 'auto', partMeans: 'self', means: "사람이 직접 쓴 이름" },
  { word: 'telegraph', part: 'tele', partMeans: 'far', means: "글을 멀리 보내는 기계" },
  { word: 'photograph', part: 'photo', partMeans: 'light', means: "빛으로 그린 그림" },
  { word: 'paragraph', part: 'para', partMeans: 'beside', means: "옆에 쓴 표시로 처음 표시했던 문장 묶음" },
];
export const MORE_ROOTS = [['port', 'carry', "transport, portable"], ["scrib, script", 'write', "scribble, script"], ['aud', 'hear', "audio, audience"], ['spect', 'look', "inspect, spectator"], ['bio', 'life', "biology, biography"]];
export const spoke = c => Math.min(GRAPH.length - 1, Math.floor(U(c) * GRAPH.length));   // which word is lit

// ---------- 1.4 syllables: every syllable has one vowel sound ----------
export const SYLL = [['fan', 'tas', 'tic'], ['rab', 'bit'], ['ro', 'bot'], ['un', 'der', 'stand']];
export const split4 = c => hold(U(c), 0.15, 0.35, 0.8, 0.95);
// closed: ends in a consonant, short vowel (rab); open: ends in the vowel, long vowel (ro)
export const TYPES4 = { closed: ['rab', 'fan'], open: ['ro', 'ba'] };

// ---------- 1.5 context clues ----------
export const CTX = {
  words: ["The", 'trail', 'was', 'treacherous,', 'full', 'of', 'loose', 'rocks', 'and', 'slippery', 'ice.'],
  unknown: 3, clues: [6, 7, 9, 10], means: 'dangerous',
};
// each clue reaches the unknown word in turn
export const clue5 = (c, i) => smooth(0.08 + 0.15 * i, 0.2 + 0.15 * i, U(c)) * (1 - smooth(0.88, 0.97, U(c)));
export const CTX_KINDS = [
  ["정의", "A <i>glacier</i>, a huge, slow river of ice, filled the valley."],
  ["예", "Kim loves <i>legumes</i>, such as peas, beans and lentils."],
  ["반대말", "Unlike his <i>timid</i> sister, Leo was brave around big dogs."],
];

// ---------- 1.6 shades of meaning: how sure is the speaker? ----------
export const SURE = ['wondered', 'suspected', 'believed', 'knew'];
export const step6 = c => { const u = U(c); return u > 0.9 ? 0 : Math.min(SURE.length - 1, Math.floor(u / 0.2)); };
export const SIZE6 = ['small', 'tiny'];
