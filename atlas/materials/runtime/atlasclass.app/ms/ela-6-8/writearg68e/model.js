// Writing arguments (English 6–8, chapter 6): the essay the chapter builds, its parts, and the clock of every scene.
// The essay and its examples are original, written for this book; the one outside fact (the 2014 American Academy of
// Pediatrics start-time recommendation) is the one chapter 5 cites. Each scene reads one clock (seconds); with reduced
// motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { funnel: 16, body: 18, counter: 16, transitions: 18, style: 15 };
export const STILL = { funnel: 12, body: 14, counter: 9, transitions: 14, style: 12 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- 6.1 from a topic to a claim: each step narrower ----------
export const FUNNEL = ['school', "the school day", "when school starts", "Our school should start at 8:30 a.m., because students learn better when they have slept."];
export const CLAIM = FUNNEL.at(-1);
export const TESTS = [
  { not: "School starts at 7:30 a.m.", why: "satu fakta: tiada sesiapa boleh menghujahkannya" },
  { not: "School times are interesting.", why: "terlalu kabur untuk dibuktikan atau disangkal" },
  { not: "I like sleeping in.", why: "satu pilihan peribadi, bukan dakwaan tentang apa yang sepatutnya" },
];
export const funnelAt = u => 4 * smooth(0.05, 0.8, u) * (1 - smooth(0.92, 0.99, u));

// ---------- 6.2 a body paragraph: a point, evidence, and an explanation that links them ----------
export const BODY = [
  { part: 'point', text: "Students need more sleep than a 7:30 start allows." },
  { part: 'evidence', text: "The American Academy of Pediatrics recommended in 2014 that middle and high schools start at 8:30 a.m. or later." },
  { part: 'explanation', text: "Doctors who study young people agree with our claim, so a later start is backed by experts, not just by tired students." },
];
export const bodyAt = u => 3 * smooth(0.05, 0.75, u) * (1 - smooth(0.92, 0.99, u));

// ---------- 6.3 counterclaim and rebuttal ----------
export const COUNTER = "Some people argue that a later start would make sports practice end after dark.";
export const REBUT = "However, practices could move to the morning, as some schools already do for swim teams.";
// the push: the counterclaim gains ground, then the rebuttal drives it back
export const push = u => 1.6 * smooth(0.08, 0.35, u) - 2.4 * smooth(0.45, 0.7, u) + 0.8 * smooth(0.85, 0.98, u);

// ---------- 6.4 transitions join the essay's parts ----------
export const PARTS = ["pengenalan dan dakwaan", "sebab pertama", "sebab kedua", 'counterclaim', 'rebuttal', 'conclusion'];
export const JOINS = ['First,', "In addition,", "Some people argue", 'However,', "In conclusion,"];
export const JOIN_KIND = ['order', "menambah satu isi", "beralih kepada pihak lain", 'contrast', 'closing'];
export const joinAt = u => 5 * smooth(0.05, 0.85, u) * (1 - smooth(0.92, 0.99, u));

// ---------- 6.5 formal style: the same idea, from casual to formal ----------
export const STYLES = [
  { level: 'casual', text: "Honestly, 7:30 is way too early and kids are super tired." },
  { level: 'better', text: "7:30 is too early, and a lot of students are tired." },
  { level: 'formal', text: "A 7:30 start leaves many students without enough sleep." },
];
export const climb = u => 2 * smooth(0.08, 0.75, u) * (1 - smooth(0.88, 0.98, u));
