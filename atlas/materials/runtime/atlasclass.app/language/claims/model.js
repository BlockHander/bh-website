// Claims and evidence: everything the pages quote and the figure draws. The CED's terms are its own (CLE-1.A to
// CLE-1.AF, effective Fall 2024); the running argument about school start times, its numbers and its sources are
// written for Atlas and hypothetical, and the text says so. Each scene reads one clock (seconds); with reduced motion
// each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { arch: 16, pillar: 14, kinds: 36, sag: 16, preview: 15, defend: 24, para: 15, sources: 18, choose: 18, qualify: 16, counter: 18, revise: 20 };
export const STILL = { arch: 11, pillar: 9, kinds: 10.5, sag: 7.5, preview: 11.5, defend: 21, para: 9.5, sources: 14, choose: 16, qualify: 11, counter: 11.5, revise: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the running argument (written for Atlas) ----------
export const TOPIC = 'Our high school should start classes later in the morning.';
export const PROMPT = 'Should high schools start later in the morning?';
// a hypothetical survey, for the page on specific evidence
export const SURVEY = { n: 1200, under7: 0.68 };
// the exam (CED, effective Fall 2024): the claims-and-evidence share of the multiple-choice section, and the essay rubric
export const WEIGHT = { read: '13–16%', write: '11–14%' };
export const RUBRIC = { rowB: 4, total: 6, general: 1, specific: 3 };

// ---------- CLE-1.C the kinds of evidence, in the CED's order; use: what each is most often chosen to do (CLE-1.F) ----------
// shape: how the figure draws it. eg: one piece of each kind for the running argument (hypothetical)
export const EVIDENCE = [
  { key: 'fact', name: 'Fact', shape: 'cube', def: 'a statement anyone can check and find true', use: 'clarify', eg: 'The first bell at our school rings at 7:25 a.m.' },
  { key: 'anecdote', name: 'Anecdote', shape: 'scroll', def: 'a brief story about one event', use: 'illustrate, set a mood', eg: 'Last winter a senior fell asleep at the wheel on the way to a 7:25 class and hit a mailbox.' },
  { key: 'analogy', name: 'Analogy', shape: 'pair', def: 'a comparison to something more familiar', use: 'clarify, associate', eg: 'Asking a teenager to think hard at 7:25 is like asking an adult to do algebra at 4:30 in the morning.' },
  { key: 'statistic', name: 'Statistics', shape: 'bars', def: 'numbers that measure how much or how often', use: 'amplify, show scale', eg: `In a survey of our ${SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * SURVEY.under7)}% said they sleep less than seven hours on school nights.` },
  { key: 'example', name: 'Example', shape: 'step', def: 'one case of the general point', use: 'exemplify', eg: 'A nearby district moved its first bell to 8:30 three years ago.' },
  { key: 'detail', name: 'Details', shape: 'cubes', def: 'small particulars that make a point concrete', use: 'illustrate, set a mood', eg: 'At 7:10 the parking lot is still dark, and the buses run with their headlights on.' },
  { key: 'illustration', name: 'Illustration', shape: 'panel', def: 'an extended example or a picture, chart or scene that shows the point', use: 'illustrate, clarify', eg: 'A chart of one student’s week: up at 5:50, asleep after 11:00, five days running.' },
  { key: 'expert', name: 'Expert opinion', shape: 'plinth', def: 'the judgment of someone with training in the field', use: 'build credibility', eg: 'A sleep researcher explains that the body clock shifts later during the teenage years.' },
  { key: 'observation', name: 'Personal observation', shape: 'eye', def: 'what the writer has seen', use: 'illustrate', eg: 'In my first-period class, a third of the room has their heads down by 7:40.' },
  { key: 'experience', name: 'Personal experience', shape: 'pawn', def: 'what has happened to the writer', use: 'associate, relate to the audience', eg: 'The year my first class started at 9:00, my grade in it rose by a letter.' },
  { key: 'testimony', name: 'Testimony', shape: 'witness', def: 'a witness’s account of what they saw or know', use: 'build credibility', eg: 'The school nurse told the board that morning visits for headaches peak in first period.' },
  { key: 'experiment', name: 'Experiment', shape: 'beaker', def: 'a controlled test and its results', use: 'amplify, prove cause', eg: 'Two homerooms started an hour later for a semester; their attendance rose while the others’ did not.' },
];
export const EV = Object.fromEntries(EVIDENCE.map(e => [e.key, e]));
// CLE-1.F: the purposes the CED lists
export const PURPOSES = ['illustrate', 'clarify', 'set a mood', 'exemplify', 'associate', 'amplify'];

// ---------- the opener: an argument built from the ground up ----------
// three claim pillars, each on two kinds of evidence, under one thesis
export const ARCH = [['fact', 'statistic'], ['anecdote', 'expert'], ['example', 'testimony']];
export const archU = u => ({ drop: smooth(0.03, 0.3, u), rise: smooth(0.3, 0.48, u), top: smooth(0.5, 0.62, u), back: smooth(0.9, 1, u) });
export const archStep = u => u < 0.3 ? 'evidence goes down first' : u < 0.5 ? 'each claim stands on its evidence' : u < 0.9 ? 'the thesis rests on the claims' : '';

// ---------- 3.A a claim, alone and then supported ----------
export const pillarU = u => ({ in: smooth(0.28, 0.5, u), down: smooth(0.5, 0.62, u), out: smooth(0.88, 0.98, u) });
export const pillarStep = u => u < 0.28 || u > 0.92 ? 'a claim alone: an opinion with nothing under it' : u < 0.62 ? 'evidence slides under it' : 'a claim defended: it stands';

// ---------- 4.A sufficient and relevant: one block of three is off the claim ----------
export const SAG = { blocks: 3, drop: 0.45, weak: 'The district would save money on electricity.', claim: 'Later start times would make the roads safer for teen drivers.' };
export const sagU = u => ({ out: smooth(0.14, 0.32, u), sag: smooth(0.3, 0.44, u), in: smooth(0.58, 0.74, u), swap: smooth(0.9, 1, u) });
export const sagStep = u => { const p = sagU(u); return p.out < 0.5 ? 'three blocks: two relevant, one not' : p.in < 0.5 ? 'a reader discounts the irrelevant one: the claim sags' : 'a relevant, specific block: the claim stands'; };

// ---------- 3.B the thesis previews the order of the claims ----------
export const previewU = u => [0, 1, 2].map(i => smooth(0.12 + 0.2 * i, 0.3 + 0.2 * i, u) * (1 - smooth(0.9, 0.99, u)));
export const PREVIEW = ['first', 'then', 'finally'];

// ---------- 4.B four would-be theses for one prompt ----------
// kind: what Row A of the rubric says about it; up: whether it is held up by claims
export const THESES = [
  { key: 'fact', text: 'Many American high schools start before 8:00 a.m.', kind: 'a fact: true, so there is nothing to defend', pose: 'ground' },
  { key: 'restate', text: 'This essay will discuss whether high schools should start later.', kind: 'restates the prompt: no position', pose: 'prompt' },
  { key: 'both', text: 'Later start times have both advantages and disadvantages.', kind: 'pros and cons: no position taken', pose: 'split' },
  { key: 'defensible', text: 'Our district should move its high school start time to 8:30, because rested students learn more and drive more safely.', kind: 'defensible: a position that requires proof', pose: 'up' },
];

// ---------- 4.A a body paragraph: claim, evidence, commentary ----------
export const paraU = u => ({ ties: smooth(0.2, 0.44, u), set: smooth(0.44, 0.56, u), back: smooth(0.88, 0.99, u) });
export const PARA = {
  claim: 'Later start times would make the roads safer for teen drivers.',
  evidence: 'After one district moved its first bell from 7:35 to 8:30, crashes involving drivers aged 16 to 18 fell over the next two years.',
  commentary: 'Drowsy driving is a reaction-time problem, and the hour of sleep students gained is the hour when most of them drive to school; the drop happened on exactly the trips the change affected.',
};
export const paraStep = u => { const p = paraU(u); return p.ties < 0.1 || p.back > 0.5 ? 'evidence under a claim, with nothing joining them' : p.set < 0.9 ? 'commentary: why this evidence proves this claim' : 'the paragraph holds'; };

// ---------- 4.A sources: embedded, attributed (a hypothetical set) ----------
export const SOURCES = [
  { key: 'A', name: 'Source A', what: 'a study of crash records in one state', mode: 'quoted', perspective: 'a traffic-safety researcher' },
  { key: 'B', name: 'Source B', what: 'a newspaper editorial', mode: 'paraphrased', perspective: 'a parent who drives a school bus' },
  { key: 'C', name: 'Source C', what: 'a district’s budget memo', mode: 'summarized', perspective: 'the district’s finance office' },
];
export const srcU = u => ({ n: smooth(0.04, 0.24, u) + smooth(0.3, 0.5, u) + smooth(0.56, 0.76, u), back: smooth(0.9, 1, u) });

// ---------- writing questions: which evidence best fits the gap under a claim ----------
export const CHOICES = [
  { key: 'general', name: 'Too general', text: 'Many students say they feel tired in the morning.', rise: 0.45, reach: 1 },
  { key: 'offtopic', name: 'Off the claim', text: 'The district would also save money on electricity.', rise: 0, reach: 0.55 },
  { key: 'fit', name: 'Specific and relevant', text: 'Crashes involving drivers aged 16 to 18 fell after one district moved its first bell to 8:30.', rise: 1, reach: 1 },
];
export const chooseU = u => ({ go: smooth(0.04, 0.3, u), lift: smooth(0.3, 0.45, u), ret: smooth(0.8, 0.97, u) });

// ---------- 3.C qualifying: modifiers trim the claim to what the evidence can bear ----------
export const QUALIFY = { absolute: 'All teenagers are harmed by early start times.', qualified: 'For most teenagers, an early start time likely costs sleep they need.' };
export const MODIFIERS = {
  words: ['most', 'many', 'some', 'often', 'usually', 'likely', 'may', 'can', 'tends to'],
  phrases: ['in most cases', 'for many students', 'at least in part', 'on school nights'],
  clauses: ['although some families rely on early schedules', 'unless the buses cannot be rescheduled', 'if the district can afford it'],
};
export const qualU = u => ({ droop: smooth(0.08, 0.26, u), trim: smooth(0.4, 0.6, u), back: smooth(0.9, 1, u) });

// ---------- 3.C counterargument, concession, rebuttal ----------
export const counterU = u => ({ push: smooth(0.06, 0.2, u), tilt: smooth(0.12, 0.28, u), concede: smooth(0.34, 0.48, u), brace: smooth(0.52, 0.68, u), right: smooth(0.66, 0.78, u), off: smooth(0.78, 0.88, u), back: smooth(0.9, 1, u) });
export const counterStep = u => u < 0.06 || u > 0.92 ? 'the argument stands' : u < 0.32 ? 'a counterargument pushes on it' : u < 0.5 ? 'concede what is true in it' : u < 0.8 ? 'rebut the rest: brace against it' : 'the argument stands, stronger for it';

// ---------- 3.C new evidence: supports, complements, or contradicts (CLE-1.Z), and the thesis is revised (CLE-1.U) ----------
export const NEWEV = [
  { key: 'support', name: 'Supports', text: 'a second district’s crash records show the same drop' },
  { key: 'complement', name: 'Complements', text: 'students in the later schools also report fewer missed breakfasts' },
  { key: 'contradict', name: 'Contradicts', text: 'in a rural district with long bus routes, later bells pushed practices past dark' },
];
export const reviseU = u => ({ a: smooth(0.04, 0.2, u), b: smooth(0.24, 0.4, u), c: smooth(0.44, 0.58, u), tilt: smooth(0.54, 0.62, u), fix: smooth(0.66, 0.8, u), back: smooth(0.9, 1, u) });
export const REVISED = { before: 'Every high school should start at 8:30.', after: 'Most high schools should start at 8:30, where bus routes allow it.' };
