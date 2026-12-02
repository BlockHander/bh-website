// Motor learning: every number the pages quote and the figure draws. The theory is the textbook's (skill and ability,
// classification continua, the information processing model, Hick's law, the multi-store model of memory, Fitts and
// Posner's stages, practice, transfer, feedback, learning curves, Nideffer's attentional styles). Hick's constants,
// scatter sizes, practice plans and curves are hypothetical or illustrative, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { ability: 16, classify: 24, ipm: 8, hick: 16, memory: 12, stages: 18, practice: 16, transfer: 12, feedback: 8, curves: 20, selective: 8, nideffer: 16 };
export const STILL = { ability: 1, classify: 2.6, ipm: 3, hick: 13, memory: 5, stages: 9, practice: 9, transfer: 9, feedback: 6, curves: 3, selective: 4, nideffer: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- skill and ability ----------
export const ABILITIES = ['Coordination', 'Balance', 'Reaction time', 'Power', 'Speed', 'Flexibility', 'Manual dexterity', 'Strength'];
export const SKILLS = [
  { name: 'Tennis serve', uses: [0, 1, 3, 5] },
  { name: 'Handstand', uses: [1, 5, 7] },
  { name: 'Sprint start', uses: [2, 3, 4] },
  { name: 'Archery shot', uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: 'Environment', ends: ['open', 'closed'], is: 'how much the surroundings change while the skill is done' },
  { key: 'org', name: 'Continuity', ends: ['discrete', 'continuous'], mid: 'serial', is: 'clear start and end, a chain, or no clear start and end' },
  { key: 'mus', name: 'Muscles', ends: ['gross', 'fine'], is: 'large muscle groups, or small precise movements' },
  { key: 'pace', name: 'Pacing', ends: ['externally paced', 'self-paced'], is: 'who controls the timing: the environment or the performer' },
];
export const CSKILLS = [
  { name: 'Tennis rally stroke', at: [0.15, 0.15, 0.3, 0.15] },
  { name: 'Golf putt', at: [0.9, 0.05, 0.8, 0.95] },
  { name: 'Triple jump', at: [0.85, 0.5, 0.12, 0.85] },
  { name: 'Front-crawl swim', at: [0.75, 0.95, 0.1, 0.7] },
  { name: 'Dribbling past a defender', at: [0.05, 0.75, 0.3, 0.2] },
  { name: 'Darts throw', at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: 'Input', is: 'the senses pick up the display: vision, hearing, touch, proprioception' },
  { key: 'perception', name: 'Perception', is: 'selective attention filters what matters; it is recognized against memory' },
  { key: 'decision', name: 'Decision making', is: 'a response is chosen and its motor program retrieved' },
  { key: 'output', name: 'Output', is: 'the program is sent to the muscles: the movement' },
  { key: 'feedback', name: 'Feedback', is: 'information about the movement returns to the input' },
];

// ---------- reaction time and Hick's law: RT = a + b log2 N (hypothetical constants) ----------
export const HICK = { a: 0.18, b: 0.15 };                         // s, and s per bit
export const rt = N => HICK.a + HICK.b * Math.log2(N);
export const NS = [1, 2, 4, 8];
export const MOVE = 0.12;                                        // movement time in the example (s)
export const RULER = { d: 0.20, g: 9.81 }, RULER_T = Math.sqrt(2 * RULER.d / RULER.g);   // a ruler-drop test
export const NMAX = 8;
export const hickN = u => 1 + (NMAX - 1) * smooth(0.05, 0.85, u);   // the number of choices sweeps 1 → 8

// ---------- memory: the multi-store model ----------
export const STORES = [
  { key: 'sensory', name: 'Sensory store', holds: 'everything the senses take in', lasts: 'under a second' },
  { key: 'stm', name: 'Short-term memory', holds: 'about 7 ± 2 items', lasts: 'about 20–30 seconds unless rehearsed' },
  { key: 'ltm', name: 'Long-term memory', holds: 'practically unlimited', lasts: 'a lifetime: well-learned motor programs' },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: 'Cognitive', sd: 6.0, is: 'working out what to do: many errors, jerky, needs demonstrations and lots of feedback' },
  { key: 'associative', name: 'Associative', sd: 3.0, is: 'practicing: fewer, smaller errors; starts to use intrinsic feedback' },
  { key: 'autonomous', name: 'Autonomous', sd: 1.2, is: 'automatic: consistent, fluent, attention free for tactics' },
];
export const DARTS = 12;
export const perfAt = n => 1 - Math.exp(-n / 25);                 // proportion of maximum performance after n sessions
export const SESSIONS = 100;
export const stageOf = n => n < 20 ? 0 : n < 60 ? 1 : 2;

// ---------- practice: massed against distributed (minutes) ----------
export const MASSED = { blocks: 1, work: 48, rest: 0 }, DIST = { blocks: 4, work: 12, rest: 4 };
export const total = p => p.blocks * p.work + (p.blocks - 1) * p.rest;
export const WORK_REST = DIST.work / DIST.rest;
export const PRACTICE = [
  { name: 'Massed', is: 'long practice with little or no rest', when: 'discrete, simple skills; fit, motivated, experienced performers' },
  { name: 'Distributed', is: 'practice broken up by rest or other activity', when: 'continuous, complex or tiring skills; beginners' },
  { name: 'Fixed (drill)', is: 'the same movement repeated in a stable setting', when: 'closed skills: a free throw, a golf swing' },
  { name: 'Variable', is: 'the skill practiced in changing conditions', when: 'open skills: passing in a game situation; builds schemas' },
  { name: 'Whole', is: 'the skill practiced all at once', when: 'continuous, fast skills that cannot be broken up: a cartwheel' },
  { name: 'Part (and whole–part–whole)', is: 'sub-routines practiced separately, then put back together', when: 'complex serial skills with separable parts: a tennis serve, a triple jump' },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: 'Positive', shift: 0.22, is: 'learning one skill helps another: badminton footwork to squash' },
  { key: 'zero', name: 'Zero', shift: 0, is: 'no effect: swimming and archery' },
  { key: 'neg', name: 'Negative', shift: -0.15, is: 'learning one skill hinders another: a squash wrist flick in a tennis forehand' },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: 'Intrinsic', is: 'from the performer’s own senses, e.g. the feel of the putter (kinesthesis)' },
  { name: 'Extrinsic (augmented)', is: 'from outside: a coach, a video, a scoreboard' },
  { name: 'Knowledge of results', is: 'about the outcome: "18 cm short"' },
  { name: 'Knowledge of performance', is: 'about the movement: "the face was open at impact"' },
  { name: 'Concurrent / terminal', is: 'during the movement / after it' },
  { name: 'Positive / negative', is: 'what was done well / what to correct' },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: 'Linear', fn: t => t, is: 'steady improvement: rare in practice' },
  { key: 'neg', name: 'Negatively accelerated', fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: 'fast early gains that level off: simple skills, fast learners' },
  { key: 'pos', name: 'Positively accelerated', fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: 'slow at first, then rapid: complex skills' },
  { key: 's', name: 'S-shaped', fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: 'slow, rapid, then levelling off' },
  { key: 'plateau', name: 'Plateau', fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: 'a flat stretch with no improvement, then progress resumes' },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: 'the ball', on: true }, { name: 'the server’s racket', on: true }, { name: 'the server’s toss', on: true },
  { name: 'crowd noise', on: false }, { name: 'a camera flash', on: false }, { name: 'the scoreboard', on: false }, { name: 'a bird overhead', on: false }, { name: 'the umpire', on: false },
];
export const NIDEFFER = [
  { key: 'be', name: 'Broad external', width: 'broad', dir: 'external', ex: 'a point guard reading the whole court in transition' },
  { key: 'bi', name: 'Broad internal', width: 'broad', dir: 'internal', ex: 'a coach or captain planning tactics at half-time' },
  { key: 'ni', name: 'Narrow internal', width: 'narrow', dir: 'internal', ex: 'a high jumper rehearsing the run-up and calming nerves' },
  { key: 'ne', name: 'Narrow external', width: 'narrow', dir: 'external', ex: 'a batter tracking the ball onto the bat' },
];
