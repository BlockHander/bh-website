// Phonics model: every letter, word and count the chapter shows comes from here. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 11.5;                        // the moment a reader with reduced motion sees (most steps done)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const stepPart = (u, n, a, b) => (u >= b ? 1 : clamp(frac((u - a) / ((b - a) / n)), 0, 1));   // the last step stays done
export const VOWELS = ['a', 'e', 'i', 'o', 'u'];
export const isVowel = ch => VOWELS.includes(ch);

// ---------- opener: blend three sounds into a word ----------
export const BLEND0 = ['c', 'a', 't'];
export const said0 = c => stepsDone(U(c), BLEND0.length, 0.06, 0.5);    // sounds said one at a time
export const join0 = c => smooth(0.56, 0.7, U(c)) * (1 - smooth(0.92, 0.98, U(c)));   // 0 apart, 1 blended

// ---------- RF.K.3a–b short vowels: one frame, five vowels ----------
export const FRAME1 = ['b', 'g'];
export const WORDS1 = VOWELS.map(v => FRAME1[0] + v + FRAME1[1]);      // bag, beg, big, bog, bug
export const v1 = c => stepsDone(U(c), VOWELS.length, 0.04, 0.84);

// ---------- RF.1.3a digraphs: two letters, one sound ----------
export const DIG2 = [{ w: 'ship', pieces: ['sh', 'i', 'p'] }, { w: 'chin', pieces: ['ch', 'i', 'n'] }, { w: 'duck', pieces: ['d', 'u', 'ck'] }];
export const CHIPS2 = DIG2.reduce((s, x) => s + x.pieces.length, 0);
export const push2 = c => stepsDone(U(c), CHIPS2, 0.04, 0.84);
export const which2 = n => { let k = n - 1; for (let w = 0; w < DIG2.length; w++) { if (k < DIG2[w].pieces.length) return [w, k]; k -= DIG2[w].pieces.length; } return [DIG2.length - 1, 0]; };

// ---------- RF.1.3c final -e: the vowel says its name ----------
export const PAIRS3 = [['cap', 'cape'], ['kit', 'kite'], ['hop', 'hope'], ['cub', 'cube']];
export const e3 = c => stepsDone(U(c), PAIRS3.length, 0.06, 0.82);
export const drop3 = c => stepPart(U(c), PAIRS3.length, 0.06, 0.82);

// ---------- RF.1.3c, RF.2.3b vowel teams: two vowels, one long sound ----------
export const TEAMS4 = [{ w: 'rain', team: 'ai', says: 'a' }, { w: 'feet', team: 'ee', says: 'e' }, { w: 'boat', team: 'oa', says: 'o' }];
export const pieces4 = ({ w, team }) => { const i = w.indexOf(team); return [...w.slice(0, i).split(''), team, ...w.slice(i + 2).split('')].filter(Boolean); };
export const t4 = c => stepsDone(U(c), TEAMS4.length, 0.06, 0.8);
export const join4 = c => smooth(0, 0.4, stepPart(U(c), TEAMS4.length, 0.06, 0.8));

// ---------- RF.1.3d–e, RF.2.3c long words in parts: split between two consonants, one vowel in each part ----------
export const WORDS5 = [['sun', 'set'], ['nap', 'kin'], ['muf', 'fin']];
export const s5 = c => stepsDone(U(c), WORDS5.length, 0.06, 0.8);
export const split5 = c => smooth(0, 0.35, stepPart(U(c), WORDS5.length, 0.06, 0.8));
export const vowelsIn = w => w.split('').filter(isVowel).length;
