// Evaluating arguments (English 6–8, chapter 5): the argument the chapter weighs, its parts, and the clock of every
// scene. The argument is an original letter written for this book. Its two facts are real: teenagers 13 to 18 need 8
// to 10 hours of sleep a night (American Academy of Sleep Medicine consensus statement, 2016), and the American
// Academy of Pediatrics recommended in 2014 that middle and high schools start at 8:30 a.m. or later. Each scene reads
// one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { build: 16, relevant: 18, factop: 18, bias: 16, fallacy: 20 };
export const STILL = { build: 12, relevant: 15, factop: 14, bias: 9, fallacy: 6 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- 5.1 the argument: a claim, reasons, and the evidence under each ----------
export const CLAIM = "Our middle school should start at 8:30 a.m., not 7:30.";
export const SLEEP = { lo: 8, hi: 10, ages: "13 से 18", src: 'American Academy of Sleep Medicine, 2016' };
export const AAP = { year: 2014, start: "8:30 a.m.", src: 'American Academy of Pediatrics' };
export const REASONS = [
  { reason: "Students need more sleep than they get", evidence: `teens ${SLEEP.ages} need ${SLEEP.lo} to ${SLEEP.hi} hours a night (${SLEEP.src})` },
  { reason: "Doctors recommend a later start", evidence: `the ${AAP.src} recommended a start of ${AAP.start} or later in ${AAP.year}` },
  { reason: "Everyone hates getting up early", evidence: null },
];
export const buildU = u => ({ ev: smooth(0.06, 0.3, u), pil: smooth(0.3, 0.55, u), top: smooth(0.55, 0.72, u), lean: smooth(0.72, 0.85, u), out: 1 - smooth(0.92, 0.99, u) });

// ---------- 5.2 relevant and sufficient: evidence offered for the sleep reason, in turn ----------
export const OFFERED = [
  { text: `teens need ${SLEEP.lo}–${SLEEP.hi} hours of sleep`, relevant: true },
  { text: "the cafeteria serves pancakes on Fridays", relevant: false },
  { text: "a survey: most students here sleep under 8 hours (hypothetical)", relevant: true },
];
export const offerAt = u => Math.min(2, Math.floor(u * 3));
export const offerU = (u, i) => smooth(0.08, 0.5, u * 3 - i);
// the pillar's height: how much of the gap to the claim the relevant evidence so far fills (2 relevant pieces fill it)
export const filled = u => OFFERED.filter((o, i) => o.relevant && offerU(u, i) > 0.99).length / 2;

// ---------- 5.3 fact or opinion ----------
export const STATEMENTS = [
  { text: "The school day starts at 7:30 a.m.", fact: true },
  { text: "Early mornings are the worst part of school.", fact: false },
  { text: `The ${AAP.src} recommends 8:30 a.m. or later.`, fact: true },
  { text: "Students should be allowed to sleep in.", fact: false },
  { text: "The first bus leaves at 6:50 a.m. (hypothetical)", fact: true },
  { text: "A later start would be amazing.", fact: false },
];
export const sortAt = u => Math.min(STATEMENTS.length - 1, Math.floor(smooth(0.04, 0.9, u) * STATEMENTS.length));
export const sortU = (u, i) => smooth(0.04 + 0.86 * i / STATEMENTS.length, 0.04 + 0.86 * (i + 0.85) / STATEMENTS.length, u) * (1 - smooth(0.93, 0.99, u));

// ---------- 5.4 bias: evidence on both sides, and one side left out ----------
export const FOR = ["teens need more sleep", "doctors recommend it"];
export const AGAINST = ["later sports practice ends after dark", "buses would need new routes"];
export const LOADED = [{ plain: "early start", loaded: "brutal, sleep-stealing start" }, { plain: "स्कूल बोर्ड", loaded: "out-of-touch officials" }];
// the beam's tilt (radians): level with both sides, tipped once the author leaves the other side out
export const omitU = u => smooth(0.3, 0.5, u) * (1 - smooth(0.85, 0.97, u));
export const TIP = 0.28;

// ---------- 5.5 fallacies: reasoning that looks like support but does not hold ----------
export const FALLACIES = [
  { name: "भेड़चाल (bandwagon)", example: "Everyone wants a later start, so it must be right.", flaw: "लोकप्रिय होना प्रमाण नहीं है" },
  { name: "व्यक्ति पर हमला करना", example: "The principal is too old to understand teenagers.", flaw: "यह विचार पर नहीं, बोलने वाले पर हमला करता है" },
  { name: "जल्दबाज़ी का सामान्यीकरण (hasty generalization)", example: "My cousin’s school starts late, and they all love it.", flaw: "एक उदाहरण बहुत कम है" },
  { name: "झूठा कारण (false cause)", example: "Grades fell the year the clocks changed, so the clocks caused it.", flaw: "एक चीज़ का दूसरी के बाद होना कारण का प्रमाण नहीं है" },
  { name: "या-तो-या (either-or)", example: "Either we start at 8:30 or students will fail.", flaw: "यह दूसरे विकल्पों को अनदेखा करता है" },
];
export const fallAt = u => Math.min(4, Math.floor(u * 5));
export const crumble = u => { const f = u * 5 - Math.floor(u * 5); return smooth(0.25, 0.55, f) * (1 - smooth(0.85, 0.98, f)); };
