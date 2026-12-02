// Style: every number the pages quote and every word the figure draws. Passages are quoted verbatim from public-domain
// texts fetched for this chapter (the URL beside each); the example sentences without a URL were written for Atlas, and
// the pages say so. Connotation positions and tone weights are a reader's judgment, an illustration of the order, not a
// measurement. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { row: 18, scale: 20, precise: 15, tone: 16, shift: 16, compare: 18, parallel: 16, clauses: 14, balance: 18, order: 16, joints: 20, paren: 18, modifier: 14, slot: 16 };
export const STILL = { row: 7.5, scale: 13, precise: 13, tone: 13, shift: 13.5, compare: 2.5, parallel: 11.5, clauses: 6.3, balance: 7.5, order: 4, joints: 7, paren: 10, modifier: 11, slot: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const words = t => t.split(/\s+/).filter(Boolean).length;

// ---------- the exam (CED, effective Fall 2024, pp. 107–111) ----------
export const EXAM = { mcq: 45, minutes: 60, weight: 45, reading: '23–25', writing: '20–22', stlRead: '11–14%', stlWrite: '11–14%' };

// ---------- opener: one sentence (written for Atlas), changed three ways ----------
// dep: the dependent clause; main: the independent clause; swap: the word choice that changes the tone
export const ROW = { dep: ['after', 'the', 'debate', 'ended'], main: ['the', 'council', 'approved', 'the', 'park'], at: 2, swap: "forced through" };
export const rowU = u => ({ flip: smooth(0.06, 0.16, u) * (1 - smooth(0.3, 0.38, u)), move: smooth(0.44, 0.58, u) * (1 - smooth(0.74, 0.86, u)), comma: 1 - smooth(0.44, 0.5, u) * (1 - smooth(0.82, 0.88, u)) });
export const rowStep = u => u < 0.4 ? "pilihan kata: satu perkataan mengubah nada" : u < 0.8 ? "sintaks: klausa yang sama, dalam susunan lain" : "konvensyen: koma menandakan tempat klausa berakhir";

// ---------- 7.A connotation: one denotation, five words (positions are a reader’s judgment) ----------
export const DENOTE = "berhati-hati dalam membelanjakan wang";
export const SCALE = [
  { w: 'stingy', c: -0.85 }, { w: 'cheap', c: -0.55 }, { w: 'economical', c: 0.05 }, { w: 'frugal', c: 0.35 }, { w: 'thrifty', c: 0.65 },
];
export const feel = c => c < -0.3 ? 'negative' : c > 0.2 ? 'positive' : 'neutral';

// ---------- 7.A precise words: the same sentence (written for Atlas), three verbs, fewer readings each time ----------
export const PRECISE = { before: "The school", after: "phones in class.", readings: ["tightened its rule on", "loosened its rule on", "replaced its rule on", "dropped its rule on", 'banned'],
  verbs: [{ w: 'changed', n: [0, 1, 2, 3, 4] }, { w: 'limited', n: [0, 4] }, { w: 'banned', n: [4] }] };

// ---------- 7.A tone: Franklin Roosevelt, first inaugural, March 4, 1933 ----------
// https://www.presidency.ucsb.edu/documents/inaugural-address-8 — w: weight a reader might give each word or phrase
export const FDR33 = "This is preeminently the time to speak the truth, the whole truth, frankly and boldly. Nor need we shrink from honestly facing conditions in our country today. This great Nation will endure as it has endured, will revive and will prosper. So, first of all, let me assert my firm belief that the only thing we have to fear is fear itself—nameless, unreasoning, unjustified terror which paralyzes needed efforts to convert retreat into advance.";
export const TONE_W = [
  { w: "the whole truth", v: 1 }, { w: "frankly and boldly", v: 1 }, { w: 'shrink', v: -1 }, { w: 'endure', v: 1 },
  { w: 'revive', v: 1 }, { w: 'prosper', v: 1 }, { w: "firm belief", v: 1 }, { w: "unjustified terror", v: -1 }, { w: 'paralyzes', v: -1 },
];
export const TONE_POS = TONE_W.filter(t => t.v > 0).length, TONE_NEG = TONE_W.length - TONE_POS;
export const toneN = u => Math.floor(Math.min(smooth(0.04, 0.78, u) * TONE_W.length, TONE_W.length) + 1e-9);   // words dropped so far
export const toneNet = n => TONE_W.slice(0, n).reduce((a, t) => a + t.v, 0);

// ---------- 7.A a shift in tone: Frederick Douglass, Narrative (1845), chapter VI ----------
// https://www.gutenberg.org/cache/epub/23/pg23.txt — tone: a reader's judgment from +1 (warm) to −1 (dark)
export const SHIFT = [
  { t: "I was utterly astonished at her goodness.", tone: 0.6 },
  { t: "She was entirely unlike any other white woman I had ever seen.", tone: 0.5 },
  { t: "The meanest slave was put fully at ease in her presence, and none left without feeling better for having seen her.", tone: 0.75 },
  { t: "Her face was made of heavenly smiles, and her voice of tranquil music.", tone: 0.9 },
  { t: "But, alas! this kind heart had but a short time to remain such.", tone: 0.0, hinge: true },
  { t: "The fatal poison of irresponsible power was already in her hands, and soon commenced its infernal work.", tone: -0.8 },
  { t: "That cheerful eye, under the influence of slavery, soon became red with rage; that voice, made all of sweet accord, changed to one of harsh and horrid discord; and that angelic face gave place to that of a demon.", tone: -0.95 },
];
export const HINGE = SHIFT.findIndex(s => s.hinge);
export const shiftU = u => smooth(0.04, 0.8, u) * (1 - smooth(0.92, 1, u));   // how far the reader has read, 0..1

// ---------- 7.A comparisons, one at a time ----------
export const COMPARE = [
  { key: 'simile', name: "Simile", a: 'tyranny', b: 'hell', text: "Tyranny, like hell, is not easily conquered", who: "Thomas Paine, The American Crisis, 1776", how: "mengatakan satu perkara seperti perkara lain, dengan like atau as" },
  { key: 'metaphor', name: "Metafora", a: 'society', b: "a joint-stock company", text: "Society is a joint-stock company", who: "Ralph Waldo Emerson, “Self-Reliance,” 1841", how: "mengatakan satu perkara ialah perkara lain" },
  { key: 'analogy', name: "Analogi", a: "our life", b: "a German Confederacy", text: "Our life is like a German Confederacy, made up of petty states, with its boundary forever fluctuating", who: "Henry David Thoreau, Walden, 1854", how: "membawa satu hubungan merentas: hidup bagi butirannya seperti Konfederasi bagi negeri-negeri kecilnya" },
];

// ---------- 7.A parallelism and chiasmus: John F. Kennedy, inaugural address, January 20, 1961 ----------
// https://www.presidency.ucsb.edu/documents/inaugural-address-2
export const PAR = [['pay', 'any', 'price'], ['bear', 'any', 'burden'], ['meet', 'any', 'hardship'], ['support', 'any', 'friend'], ['oppose', 'any', 'foe']];
export const CHI = { a: ["ask not", 'what', 'your country', "can do for", 'you'], b: ['ask', 'what', 'you', "can do for", 'your country'] };
export const parU = u => ({ drop: smooth(0.03, 0.42, u), chi: smooth(0.48, 0.6, u), cross: smooth(0.62, 0.76, u), out: smooth(0.92, 1, u) });

// ---------- 7.B an independent clause stands; a dependent one hangs from it: Douglass, chapter VI ----------
export const CLAUSE = { dep: ['whilst', 'I', "was saddened"], main: ['I', "was gladdened"], full: "Whilst I was saddened by the thought of losing the aid of my kind mistress, I was gladdened by the invaluable instruction which, by the merest accident, I had gained from my master." };
export const clauseU = u => ({ drop: smooth(0.18, 0.32, u), tip: smooth(0.32, 0.42, u), back: smooth(0.7, 0.9, u) });

// ---------- 7.B coordination and subordination (written for Atlas) ----------
export const BAL = { a: "the bridge is old", b: "it is safe", and: 'but', sub: "although" };
export const BAL_STATES = [
  { k: 'coord', hA: 1, hB: 1, text: "The bridge is old, but it is safe.", main: "both, equally" },
  { k: 'subB', hA: 0.45, hB: 1.6, text: "Although the bridge is old, it is safe.", main: "it is safe" },
  { k: 'subA', hA: 1.6, hB: 0.45, text: "Although it is safe, the bridge is old.", main: "the bridge is old" },
];

// ---------- 7.B periodic and cumulative (written for Atlas): the same pieces, two orders ----------
export const ORDER = { main: "the dam held", mods: ["through three days of rain", "against every forecast", "while the town slept"] };
export const orderW = u => smooth(0.4, 0.55, u) * (1 - smooth(0.88, 1, u));   // 0 periodic → 1 cumulative

// ---------- 7.C four joints between two clauses ----------
// Paine: https://www.gutenberg.org/cache/epub/3741/pg3741.txt · Roosevelt: https://www.presidency.ucsb.edu/documents/inaugural-address-8
export const JOINTS = [
  { key: 'semi', mark: 'semicolon', sign: ';', a: "Tyranny, like hell, is not easily conquered", b: "yet we have this consolation with us", who: "Paine", job: "menyambung dua klausa bebas yang sama berat dan rapat kaitannya" },
  { key: 'colon', mark: 'colon', sign: ':', a: "What we obtain too cheap, we esteem too lightly", b: "it is dearness only that gives every thing its value", who: "Paine", job: "apa yang menyusul menerangkan, mengilustrasi atau melengkapkan apa yang mendahului" },
  { key: 'dash', mark: 'dash', sign: '—', a: "the only thing we have to fear is fear itself", b: "nameless, unreasoning, unjustified terror", who: "Franklin Roosevelt", job: "pemutusan tajam yang memberi berat pada apa yang menyusul" },
  { key: 'comma', mark: "koma dan kata hubung", sign: ", but", a: "Plenty is at our doorstep", b: "a generous use of it languishes in the very sight of the supply", who: "Franklin Roosevelt", job: "menyambung dua klausa bebas; kata hubung menamakan hubungannya" },
];

// ---------- 7.C an interrupter, set off three ways (written for Atlas) ----------
export const PAREN = { before: ['the', 'new', 'law'], aside: ['passed', 'without', 'a', 'hearing'], after: ['takes', 'effect', 'today'],
  marks: [{ key: 'commas', name: 'commas', open: ',', close: ',', loud: "paling ringan: sebahagian aliran ayat" }, { key: 'parens', name: "tanda kurung", open: '(', close: ')', loud: "lebih senyap: sampingan, diasingkan" }, { key: 'dashes', name: 'dashes', open: '—', close: '—', loud: "paling lantang: gangguan yang menarik perhatian kepada dirinya" }] };
export const parenU = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, lift: smooth(0.1, 0.3, v) * (1 - smooth(0.55, 0.75, v)), marks: smooth(0.7, 0.85, v) * (1 - smooth(0.93, 1, v)) }; };

// ---------- 8.C a dangling modifier (written for Atlas), and the fix ----------
export const MOD = { mod: "rushing to class", bad: ["my phone", "fell out of", "my bag"], good: ['I', 'dropped', "my phone"] };
export const modU = u => ({ fix: smooth(0.42, 0.58, u) * (1 - smooth(0.88, 1, u)) });

// ---------- 8.A–8.C the writing question: which version fits the slot (written for Atlas) ----------
export const SLOT = { n: 4, key: 2, widths: [1.5, 3.4, 2.4, 1.9] };   // only the key is as wide as the slot
export const slotAt = s => cycle(s, 'slot', SLOT.n);
