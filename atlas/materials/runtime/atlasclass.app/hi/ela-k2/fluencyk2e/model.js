// Sight words and fluency model: every word, sentence and count the chapter shows comes from here. Pure functions.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 11.5;                        // the moment a reader with reduced motion sees (most steps done)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const stepPart = (u, n, a, b) => (u >= b ? 1 : clamp(frac((u - a) / ((b - a) / n)), 0, 1));   // the last step stays done
export const bare = w => w.toLowerCase().replace(/[^a-z']/g, '');   // a word without its capital or end mark

// ---------- opener: a stack of word cards, read one at a time ----------
export const CARDS0 = ['the', 'a', 'is', 'you', 'said', 'to', 'was', 'of'];
export const card0 = c => stepsDone(U(c), CARDS0.length, 0.04, 0.88);

// ---------- RF.K.3c sight words: find every "the" in a sentence ----------
export const LINES1 = [["The", 'dog', 'and', 'the', 'cat'], ['sat', 'in', 'the', 'sun.']];
export const WORDS1 = LINES1.flat();
export const TARGET1 = 'the';
export const COUNT1 = WORDS1.filter(w => bare(w) === TARGET1).length;
export const scan1 = c => stepsDone(U(c), WORDS1.length, 0.04, 0.84);
export const found1 = c => WORDS1.slice(0, scan1(c)).filter(w => bare(w) === TARGET1).length;

// ---------- RF.1.3g, RF.2.3f tricky words: one part does not say what you expect ----------
export const HEART2 = [{ w: 'said', pieces: ['s', 'ai', 'd'], odd: 1, says: 'e' }, { w: 'was', pieces: ['w', 'a', 's'], odd: 1, says: 'u' }, { w: 'to', pieces: ['t', 'o'], odd: 1, says: 'oo' }];
export const h2 = c => stepsDone(U(c), HEART2.length, 0.06, 0.8);

// ---------- RF.1.4b, RF.2.4b reading smoothly: words in phrases ----------
export const PHR3 = [["The", 'little', 'bird'], ['sang', 'a', 'song'], ['in', 'the', 'tree.']];
export const group3 = c => smooth(0.12, 0.3, U(c)) * (1 - smooth(0.93, 0.99, U(c)));   // 0 word by word, 1 in phrases
export const p3 = c => stepsDone(U(c), PHR3.length, 0.32, 0.88);

// ---------- RF.1.4b, RF.2.4b reading with expression: the end mark tells the voice ----------
export const SENT4 = [{ words: ["The", 'cat', 'is', 'here'], end: '.', voice: "नीचे जाती है और रुकती है" }, { words: ["Is", 'the', 'cat', 'here'], end: '?', voice: "ऊपर जाती है" }, { words: ["The", 'cat', 'is', 'here'], end: '!', voice: "ज़ोरदार होती है" }];
export const s4 = c => stepsDone(U(c), SENT4.length, 0.04, 0.88);
export const along4 = c => stepPart(U(c), SENT4.length, 0.04, 0.88);

// ---------- RF.1.4c, RF.2.4c check and fix: does it make sense? ----------
export const SENT5 = ['I', 'ride', 'my', 'bike', 'to', 'school.'];
export const AT5 = 3, MISS5 = 'bake', RIGHT5 = 'bike';
// the reading, in stages: read up to the word, misread it, stop, go back and reread, read on
export const read5 = c => { const u = U(c); return u < 0.4 ? stepsDone(u, AT5 + 1, 0.04, 0.4) : u < 0.68 ? AT5 + 1 : stepsDone(u, SENT5.length - AT5 - 1, 0.68, 0.9) + AT5 + 1; };
export const stage5 = c => { const u = U(c); return u < 0.04 + 0.36 * AT5 / (AT5 + 1) ? 'reading' : u < 0.48 ? 'misread' : u < 0.58 ? 'check' : u < 0.68 ? 'fixed' : 'on'; };
