// Grammar and words model: every word, sentence and count the chapter shows comes from here. Pure functions.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 11.5;                        // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const stepsDone = (u, n, a, b) => clamp(Math.floor((u - a) / ((b - a) / n)) + 1, 0, n);
export const stepPart = (u, n, a, b) => (u >= b ? 1 : clamp(frac((u - a) / ((b - a) / n)), 0, 1));   // the last step stays done

// ---------- opener: a sentence built from blocks ----------
export const SENT0 = [["The", ''], ['frog', 'noun'], ['jumps', 'verb'], ['.', '']];
export const b0 = c => stepsDone(U(c), SENT0.length, 0.06, 0.6);

// ---------- L.K.1b, L.1.1b nouns and verbs ----------
export const WORDS1 = [['dog', 'noun'], ['run', 'verb'], ['park', 'noun'], ['jump', 'verb'], ['mom', 'noun'], ['eat', 'verb']];
export const sort1 = c => stepsDone(U(c), WORDS1.length, 0.06, 0.84);
export const move1 = c => smooth(0, 0.5, stepPart(U(c), WORDS1.length, 0.06, 0.84));

// ---------- L.K.1c, L.1.1c one and more than one: add -s, or -es after s, x, ch, sh ----------
export const ending = w => (/(s|x|ch|sh)$/.test(w) ? 'es' : 's');
export const PL2 = ['cat', 'dog', 'box', 'bus'].map(w => [w, ending(w)]);
export const p2 = c => stepsDone(U(c), PL2.length, 0.06, 0.82);
export const drop2 = c => smooth(0, 0.4, stepPart(U(c), PL2.length, 0.06, 0.82));

// ---------- L.K.2a–b, L.1.2a–b capitals and end marks ----------
export const RAW3 = ['on', 'monday,', 'sam', 'and', 'i', 'went', 'to', 'the', 'zoo'];
export const FIXED3 = ["On", 'Monday,', "Sam", 'and', 'I', 'went', 'to', 'the', 'zoo'];
export const END3 = '.';
export const WHY3 = { 0: "perkataan pertama dalam ayat", 1: "hari dalam seminggu", 2: "satu nama", 4: "perkataan I" };
export const CAPS3 = Object.keys(WHY3).map(Number);
export const f3 = c => stepsDone(U(c), CAPS3.length + 1, 0.06, 0.82);   // capitals one by one, then the end mark

// ---------- L.1.1j, L.2.1f complete sentences: a naming part and a telling part ----------
export const SENT4 = [["The bird", 'sings.'], ["My sister", "reads a book."], ["The big dog", "runs fast."]];
export const s4 = c => stepsDone(U(c), SENT4.length, 0.06, 0.8);
export const join4 = c => smooth(0, 0.4, stepPart(U(c), SENT4.length, 0.06, 0.8));

// ---------- L.1.4b, L.2.4b–d word parts: prefixes and compound words ----------
export const PARTS5 = [['un', 'happy', "tidak gembira"], ['re', 'tell', "memberitahu semula"], ['sun', 'flower', "bunga besar yang kelihatan seperti matahari"], ['bird', 'house', "rumah kecil untuk burung"]];
export const PREFIX5 = ['un', 're'];
export const w5 = c => stepsDone(U(c), PARTS5.length, 0.06, 0.82);
export const join5 = c => smooth(0, 0.4, stepPart(U(c), PARTS5.length, 0.06, 0.82));
