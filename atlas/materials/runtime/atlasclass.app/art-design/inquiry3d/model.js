// Inquiry and investigation: every number the pages quote and the figure draws. The rules and definitions are the
// College Board's (AP Art and Design Course and Exam Description, effective Fall 2026: Big Idea 1, LO 2.A, the
// Sustained Investigation rubric); the student, works, questions, ratings and viewers are invented, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 24, doc: 24, theme: 16, rank: 20, cycle: 25, context: 16, trad: 20, select: 24, evaluate: 20 };
export const STILL = { path: 21, doc: 1.2, theme: 13, rank: 15, cycle: 8.5, context: 4, trad: 2.5, select: 8.5, evaluate: 13.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the Sustained Investigation's writing (CED p. 40) ----------
export const SI = { images: 15, prompt: 850, materials: 150, processes: 350, tools: 200, citation: 200 };
export const PROMPT1 = 'Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes.';
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: 'the intentional process of questioning to guide exploration and discovery over time',
  theme: 'the subject of a body of work',
  guides: 'the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change',
  exploration: 'a journey of experimentation and discovery directed by inquiry',
};
export const NOT_INQUIRY = 'A question or a statement that merely identifies a theme or a topic is not an inquiry.';

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: 'What if a solid block were opened?' },
  { v: 0.3, q: 'How wide can the opening grow before the block reads as a frame?' },
  { v: 0.45, q: 'What if the opening went all the way through?' },
  { v: 0.6, q: 'Why does the empty center seem heavier than the walls around it?' },
  { v: 0.72, q: 'What if the void were the subject and the block only its frame?' },
  { v: 0.84, q: 'How thin can the frame become and still hold the void?' },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = 'a stone worn through by water, found on a walk (a hypothetical experience)';
export const FORMATS = ['drawing', 'photo', 'material sample', 'model', 'written description', 'sound recording'];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: 'balance', works: ['a sphere', 'a cone', 'a ring', 'a block'] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: 'How little of its base can a form stand on?', contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: 'what if', q: 'What if a shelter could fold flat and still stand?', short: 'fold flat and still stand?', r: [4, 5, 4] },
  { stem: 'what if', q: 'What if a roof were woven instead of built?', short: 'a woven roof?', r: [3, 3, 3] },
  { stem: 'how', q: 'How little material can enclose a space a person could sit in?', short: 'how little material?', r: [5, 5, 4] },
  { stem: 'how', q: 'How do I make cardboard look like stone?', short: 'cardboard as stone?', r: [2, 2, 2] },
  { stem: 'why', q: 'Why do enclosed spaces feel safe?', short: 'why enclosed feels safe', r: [4, 3, 4] },
  { stem: 'why', q: 'Why are most houses rectangles?', short: 'why rectangles?', r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ['what if', 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? 'six questions, as they came' : u < 0.42 ? 'grouped by how they open' : u < 0.7 ? 'ranked by potential for discovery' : u < 0.9 ? 'the top one guides the investigation' : 'and the list is kept';

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: 'on a plinth in a school gallery', scale: 1, reads: ['a study of a curve', 'a handle'] },
  { key: 'park', where: 'outdoors in a park, at the height of a doorway', scale: 3, reads: ['a gateway', 'something to walk through'] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', 'by whom'];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: 'stacked stone', how: 'built up course by course', rel: 'aligns', why: 'it is also built up, one course at a time' },
  { key: 'coil', name: 'coil-built vessel', how: 'ropes of clay joined ring on ring', rel: 'aligns', why: 'its rings are coils, joined the same way' },
  { key: 'carve', name: 'carving', how: 'material taken away from a block', rel: 'challenges', why: 'nothing is removed: every part is added' },
  { key: 'open', name: 'open construction', how: 'rods and sheets joined around space', rel: 'aligns', why: 'its gaps let the space inside count' },
];

// ---------- 1.F: selecting materials, processes and ideas (hypothetical studio choices) ----------
export const SEL = {
  materials: ['wire', 'paper', 'clay', 'wood'],
  processes: ['bend', 'fold', 'model', 'carve'],
  ideas: ['tension', 'shelter', 'growth', 'memory'],
};
export const COMBOS = SEL.materials.length * SEL.processes.length * SEL.ideas.length;   // 64
// two picks per run: a material first, which raises questions about a process and an idea (EK 1.F.3)
export const PICKS = [
  { m: 0, p: 0, i: 0, inherent: 'thin; bends; holds a line', interpreted: 'fences, nerves, drawing in air' },
  { m: 1, p: 1, i: 1, inherent: 'light; folds; tears', interpreted: 'letters, records, fragility' },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ['identify each component', 'look at their connections', 'feedback from the group', 'revise the weak connection', 'look again'];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
