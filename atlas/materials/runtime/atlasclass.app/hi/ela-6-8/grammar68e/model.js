// Grammar and sentences (English 6–8, chapter 8): every example sentence the pages quote and the figure builds, split
// into its words and parts, and the clock of every scene. The sentences are original. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { clause: 16, types: 20, verbals: 18, voice: 16, modifier: 16 };
export const STILL = { clause: 12, types: 13, verbals: 9, voice: 9, modifier: 9 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- 8.1 phrases and clauses: one sentence, its two clauses, each subject joined to its verb ----------
// the words, in order; c: which clause (0 dependent, 1 independent); role: subject, verb, or ''
export const WORDS = [
  { w: "कब", c: 0, role: '' }, { w: 'the', c: 0, role: '' }, { w: 'bell', c: 0, role: 'subject' }, { w: 'rang,', c: 0, role: 'verb' },
  { w: 'the', c: 1, role: '' }, { w: 'students', c: 1, role: 'subject' }, { w: 'left', c: 1, role: 'verb' }, { w: 'the', c: 1, role: '' }, { w: 'room.', c: 1, role: '' },
];
export const SENTENCE = WORDS.map(x => x.w).join(' ');
export const CLAUSES = [{ name: "आश्रित उपवाक्य (dependent clause)", text: "When the bell rang", why: "इसमें कर्ता और क्रिया है पर यह अकेला नहीं खड़ा हो सकता" }, { name: "स्वतंत्र उपवाक्य (independent clause)", text: "the students left the room", why: "एक पूरा विचार: यह अकेला खड़ा हो सकता है" }];
export const PHRASES = ["सभा-कक्ष", "after the game", "in the hallway"];
export const clauseU = u => ({ split: smooth(0.15, 0.35, u) * (1 - smooth(0.88, 0.98, u)), join: smooth(0.4, 0.6, u) * (1 - smooth(0.88, 0.98, u)) });

// ---------- 8.2 the four sentence types, by their clauses (I independent, D dependent) ----------
export const TYPES = [
  { name: 'simple', parts: ['I'], ex: "The students left the room." },
  { name: 'compound', parts: ['I', 'I'], ex: "The bell rang, and the students left the room." },
  { name: "मिश्र वाक्य (complex)", parts: ['D', 'I'], ex: "When the bell rang, the students left the room." },
  { name: "मिश्र-संयुक्त वाक्य (compound-complex)", parts: ['D', 'I', 'I'], ex: "When the bell rang, the students left, but the teacher stayed." },
];
export const typeAt = u => Math.min(3, Math.floor(u * 4));
export const FANBOYS = ['for', 'and', 'nor', 'but', 'or', 'yet', 'so'];

// ---------- 8.3 verbals: one verb, three jobs ----------
export const VERB = 'swim';
export const VERBALS = [
  { name: "क्रियार्थक संज्ञा (gerund)", form: 'swimming', job: "एक संज्ञा", ex: "Swimming is my favorite sport." },
  { name: "कृदंत (participle)", form: 'swimming', job: "एक विशेषण", ex: "The swimming dog reached the dock." },
  { name: "क्रिया का मूल रूप", form: "to swim", job: "एक संज्ञा, विशेषण या क्रिया-विशेषण", ex: "I want to swim before dinner." },
];
export const verbalAt = u => Math.min(2, Math.floor(u * 3));

// ---------- 8.4 active and passive voice: the same event, the words reordered ----------
export const ACTIVE = ["The dog", 'chased', "the ball."];
export const PASSIVE = ["गेंद", "was chased", "by the dog."];
export const voiceU = u => smooth(0.2, 0.45, u) * (1 - smooth(0.7, 0.95, u));

// ---------- 8.5 a misplaced modifier, moved next to the word it describes ----------
export const WRONG = ['I', 'saw', "a deer", "driving to school."];
export const RIGHT = ["Driving to school,", 'I', 'saw', "a deer."];
export const fixU = u => smooth(0.3, 0.55, u) * (1 - smooth(0.82, 0.97, u));
