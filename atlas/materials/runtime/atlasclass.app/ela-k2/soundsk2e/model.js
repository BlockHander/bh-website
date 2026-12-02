// Letters and sounds model: every letter, word and count the chapter shows comes from here. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 11.5;                        // the moment a reader with reduced motion sees (most steps done)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// how many of n steps, spread evenly over [a, b] of the run, have happened by u
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
// how far (0..1) the step now under way has got
export const stepPart = (u, n, a, b) => (u >= b ? 1 : clamp(frac((u - a) / ((b - a) / n)), 0, 1));   // the last step stays done

// ---------- opener: the alphabet, said one letter at a time ----------
export const ABC = 'abcdefghijklmnopqrstuvwxyz'.split('');
export const said0 = c => stepsDone(U(c), ABC.length, 0.02, 0.88);

// ---------- RF.K.1a–c how print works: left to right, top to bottom, spaces between words ----------
export const LINES1 = [['Sam', 'has', 'a', 'red', 'hat.'], ['The', 'hat', 'is', 'big.'], ['Sam', 'can', 'run.']];
export const WORDS1 = LINES1.flat().length;
export const read1 = c => stepsDone(U(c), WORDS1, 0.04, 0.88);        // words read so far; the last is the one now read
// which line and which word in it the n-th word read (1-based) is
export const where1 = n => { let k = n - 1; for (let l = 0; l < LINES1.length; l++) { if (k < LINES1[l].length) return [l, k]; k -= LINES1[l].length; } return [LINES1.length - 1, LINES1.at(-1).length - 1]; };

// ---------- RF.K.1d capital and small letters ----------
export const PAIRS2 = [['A', 'a'], ['B', 'b'], ['D', 'd'], ['E', 'e'], ['G', 'g'], ['R', 'r']];
export const matched2 = c => stepsDone(U(c), PAIRS2.length, 0.06, 0.84);
export const move2 = c => stepPart(U(c), PAIRS2.length, 0.06, 0.84);

// ---------- RF.K.2a rhyming words: the same ending, a new first sound ----------
export const RIME3 = ['a', 't'];
export const ONSETS3 = ['c', 'h', 'b', 's', 'm'];
export const RHYMES3 = ONSETS3.map(o => o + RIME3.join(''));
export const on3 = c => stepsDone(U(c), ONSETS3.length, 0.04, 0.84);  // how many words made so far

// ---------- RF.K.2b syllables: one clap for each part ----------
export const WORDS4 = [['dog'], ['rab', 'bit'], ['pic', 'nic'], ['but', 'ter', 'fly']];
export const CLAPS4 = WORDS4.flat().length;
export const clap4 = c => stepsDone(U(c), CLAPS4, 0.04, 0.84);
// the word (index) and the part in it of the n-th clap (1-based)
export const which4 = n => { let k = n - 1; for (let w = 0; w < WORDS4.length; w++) { if (k < WORDS4[w].length) return [w, k]; k -= WORDS4[w].length; } return [WORDS4.length - 1, WORDS4.at(-1).length - 1]; };

// ---------- RF.K.2d, RF.1.2d the sounds in a word: one chip in a box for each sound ----------
export const WORDS5 = [{ w: 'sun', sounds: ['s', 'u', 'n'] }, { w: 'stop', sounds: ['s', 't', 'o', 'p'] }];
export const CHIPS5 = WORDS5.reduce((s, x) => s + x.sounds.length, 0);
export const push5 = c => stepsDone(U(c), CHIPS5, 0.04, 0.84);
export const slide5 = c => stepPart(U(c), CHIPS5, 0.04, 0.84);
export const which5 = n => n <= WORDS5[0].sounds.length ? [0, n - 1] : [1, n - 1 - WORDS5[0].sounds.length];
