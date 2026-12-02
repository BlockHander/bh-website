// The sustained investigation: every number and rule the pages quote and the figure draws. Requirements, weights,
// character limits, the writing prompts, the rubric's decision rules and the AI policy are the College Board's (AP Art
// and Design Course and Exam Description, Fall 2026, with its 2026-27 scoring guidelines and rubric terminology),
// quoted where the text says so. The student portfolio, its inquiry, its drafts and its year plan are hypothetical
// illustrations, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const RUN = { wall: 30, sort: 36, qtree: 24, thumbs: 18, select: 24, per: 24, doc: 16, mpi: 18, rowA: 27, rowB: 27, rowC: 18, rowD: 27, weights: 18, write: 20, ai: 24, year: 20 };
export const STILL = { wall: 26, sort: 22.6, qtree: 21, thumbs: 15, select: 10, per: 22, doc: 14, mpi: 15, rowA: 23, rowB: 14, rowC: 14, rowD: 23, weights: 4, write: 17, ai: 19, year: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam: two sections, no written exam (CED, Portfolio Exam Information) ----------
export const SI = { share: 60, images: 15, prompt: 850, rows: 4, top: 3 };   // Sustained Investigation: % of the score, images, characters per prompt
export const SW = { share: 40, works: 5 };                                   // Selected Works (Chapter 7)
export const READERS = 4;                                                     // each section is read by at least four readers
export const DEADLINE = 'May 7, 2027, 11:59 p.m. ET';
export const OPENS = 'August';                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ['Sustained investigation through practice, experimentation, and revision', 'Sustained investigation of materials, processes, and ideas', 'Synthesis of materials, processes, and ideas', '2-D skills'];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', 'figure/ground relationship', 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  'Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes.',
  'Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use.',
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: 'Materials used', max: 150 },
  { key: 'proc', name: 'Processes used', max: 350 },
  { key: 'dig', name: 'Digital tools', max: 200 },
  { key: 'size', name: 'Size (height × width × depth, in inches)', max: null },
  { key: 'cite', name: 'Image citation', max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = 'I asked how layering translucent prints of one street corner, made at different hours, could show a place changing while staying the same. Early tests on tracing paper went muddy past three layers, so I asked how few layers keep each hour readable. I researched printmakers who overprint and talked with a friend who studies light; their questions led me to test transparency, value and the order of layers. I used an AI chat only to list questions about memory and place, then chose and tested my own.';
export const SAMPLE1_LEN = SAMPLE1.length;

// ---------- the hypothetical running example: one student's fifteen images ----------
// kind: a finished work, a process image (a study, a test), or a detail (a close-up of a work). h: the hour the print
// was made (its red disc sits high at noon, low at dawn and dusk); n: how many translucent layers it carries.
export const WALL = [
  { kind: 'work', h: 7, n: 1 }, { kind: 'work', h: 9, n: 1 }, { kind: 'process', h: 12, n: 3 }, { kind: 'work', h: 12, n: 2 }, { kind: 'work', h: 15, n: 2 },
  { kind: 'work', h: 17, n: 3 }, { kind: 'process', h: 19, n: 4 }, { kind: 'work', h: 7, n: 3 }, { kind: 'detail', h: 7, n: 3 }, { kind: 'work', h: 10, n: 3 },
  { kind: 'process', h: 14, n: 2 }, { kind: 'work', h: 14, n: 3 }, { kind: 'work', h: 18, n: 3 }, { kind: 'work', h: 20, n: 2 }, { kind: 'work', h: 12, n: 3 },
];
export const KIND_N = k => WALL.filter(w => w.kind === k).length;
export const WALL_COLS = 5;
export const wallShown = u => Math.min(SI.images, Math.floor(smooth(0.03, 0.8, u) * SI.images + 1e-9) + 1) * (u < 0.94 ? 1 : 0);

// ---------- 6.2 inquiry or theme? (the rubric's decision rule for row A, applied to hypothetical statements) ----------
// inquiry: the statement describes discovery and exploration; a question or a statement that merely identifies a
// theme or a topic is not an inquiry.
export const STATEMENTS = [
  { text: 'My sustained investigation is about my grandmother.', inquiry: false, why: 'names a subject: a theme' },
  { text: 'How can layering translucent prints of one street, made at different hours, show a place changing while it stays the same?', inquiry: true, why: 'a process (layering) tested on an idea (change), open to discovery' },
  { text: 'What is identity?', inquiry: false, why: 'a question, but it only names a theme' },
  { text: 'I test how far a repeated pattern can be enlarged, overprinted and cropped before viewers stop reading it as a pattern.', inquiry: true, why: 'a statement that sets out what will be tested and discovered' },
  { text: 'Climate change and its effects on the world.', inquiry: false, why: 'a topic' },
  { text: 'What happens to a crowded city map when I reduce it to line, shape and layer, one transit route at a time?', inquiry: true, why: 'a what-if of materials, processes and ideas' },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: 'How can layering transparent images show memory?', when: 'September', found: 'tracing paper went muddy past three layers' },
  { q: 'How many translucent layers keep each hour of one street readable?', when: 'December', found: 'viewers read the top layer first, the bottom as background' },
  { q: 'How can the order of layers decide which hour a viewer remembers first?', when: 'March', found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', 'samples of materials', 'models', 'verbal description', 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: 'tracing paper', inherent: ['translucent', 'thin', 'wrinkles when wet'], interpreted: ['fragile', 'ghostly', 'a copy of something'] };
export const SOURCES = [
  { name: 'Indirect research', text: 'how printmakers overprint layers' },
  { name: 'Direct research', text: 'questions for someone who studies light' },
  { name: 'A tradition', text: 'compared with traditions of layered paper' },
];
export const ASKS = [{ to: 'Process', q: 'how can the material be used?' }, { to: 'Idea', q: 'what concepts and connotations go with it?' }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: 'the repeated use of materials, processes, and/or ideas',
  experimentation: 'testing materials, processes, and/or ideas',
  revision: 'to modify, clarify, or reimagine works and ideas',
  inquiry: 'the intentional process of questioning to guide exploration and discovery over time',
  theme: 'the subject of a body of work',
  synthesis: 'the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result',
  development: 'the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)',
  guides: 'the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change',
  processDoc: 'evidence of development used to demonstrate authorship. It may include cited supporting evidence of reference or idea development but does not represent final work.',
  automated: 'Visual content produced primarily by software or tool-based features with minimal user-directed manipulation, such as filters, generative AI, or one-step effects.',
  preponderance: 'more than half',
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: 'as made' }, { v: 'opacity halved' }, { v: 'scale doubled' }, { v: 'value darkened' }, { v: 'layer order swapped' }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ['thumbnail sketch', 'value study', 'test print', 'finished work'];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: 'Materials', def: 'physical or digital substances, tools, or media that the student directly uses' },
  { key: 'processes', name: 'Processes', def: 'the actions and decisions used to develop and create works' },
  { key: 'ideas', name: 'Ideas', def: 'concepts used to make works (evident visually or in writing)' },
];
export const MPI_STATES = ['little to no visual relationship', 'visual relationships evident', 'evident, and they demonstrate synthesis'];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: 'Inquiry', weight: 20, steps: [
    { q: 'Does the written evidence identify an inquiry by describing discovery and exploration?', short: 'written evidence identifies an inquiry?', no: 1 },
    { q: 'Does the visual evidence demonstrate the exploration of the inquiry?', short: 'visual evidence shows its exploration?', no: 1 },
    { q: 'Does the inquiry guide the development of the sustained investigation?', short: 'the inquiry guides the development?', no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: 'Is there visual evidence of practice, experimentation, and revision? AND Does the visual evidence of practice, experimentation, and revision relate to a sustained investigation?', short: 'visual evidence present and related?', no: 1 },
    { q: 'Does the written evidence of practice, experimentation, and revision relate to a sustained investigation?', short: 'written evidence related?', no: 1 },
    { q: 'Does the visual evidence of practice, experimentation, and revision demonstrate development of the sustained investigation? AND Does the written evidence describe ways the sustained investigation developed through practice, experimentation, and revision?', short: 'visual shows development and written describes it?', no: 2 }], yes: 3 },
  C: { name: 'Materials, Processes, and Ideas', weight: 30, steps: [
    { q: 'Is there evidence of visual relationships among materials, processes, and ideas?', short: 'visual relationships?', no: 1 },
    { q: 'Do the visual relationships among materials, processes, and ideas demonstrate synthesis?', short: 'they demonstrate synthesis?', no: 2 }], yes: 3 },
  D: { name: '2-D Skills', weight: 20, steps: [
    { q: 'Does the visual evidence include some works with good (proficient) skills?', short: 'some works good?', no: 1 },
    { q: 'Does the visual evidence include some works with advanced (highly developed) skills?', short: 'some works advanced?', no: 2 },
    { q: 'Does the visual evidence across all works include a range of good to advanced skills?', short: 'good to advanced across all works?', no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ['Written evidence does not identify an inquiry.', 'Written evidence identifies an inquiry AND visual evidence demonstrates exploration of the inquiry.', 'Written evidence identifies an inquiry, AND visual evidence demonstrates the inquiry, AND the inquiry guides the development of the sustained investigation.'],
  B: ['Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.', 'Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.', 'Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.'],
  C: ['Little to no evidence of visual relationships among materials, processes, and ideas.', 'Visual relationships among materials, processes, and ideas are evident.', 'Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.'],
  D: ['Visual evidence of rudimentary and moderate 2-D skills.', 'Visual evidence of moderate and good 2-D skills.', 'Visual evidence of good and advanced 2-D skills.'],
};
export const LEVELS = { rudimentary: 'emerging or undeveloped', moderate: 'adequate', good: 'proficient', advanced: 'highly developed' };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: 'Writes “my investigation is about the ocean”', ans: [false, false, false] }, { who: 'States an inquiry; works explore it but stop changing by image 5', ans: [true, true, false] }, { who: 'States an inquiry; each change in the work answers it', ans: [true, true, true] }],
  B: [{ who: 'Works jump between unrelated subjects; nothing ties them to one investigation', ans: [false, false, false] }, { who: 'Tests relate to the inquiry; writing lists steps, not change', ans: [true, true, false] }, { who: 'Tests visibly move the work; writing explains how', ans: [true, true, true] }],
  C: [{ who: 'Materials chosen at random; nothing ties them to the idea', ans: [false, false] }, { who: 'Layers suit the idea, but some works feel assembled', ans: [true, false] }, { who: 'The layering is the idea: each print is the hour', ans: [true, true] }],
  D: [{ who: 'Shapes tentative, value flat throughout', ans: [false, false, false] }, { who: 'Most works good, one advanced, several weak', ans: [true, true, false] }, { who: 'Good to advanced in all fifteen', ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: 'Portfolio 1', s: { A: 3, B: 2, C: 2, D: 3 } }, { name: 'Portfolio 2', s: { A: 1, B: 3, C: 3, D: 2 } }, { name: 'Portfolio 3', s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = 'I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.';
export const PREEXISTING = ['Give full credit to any preexisting work.', 'Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision. The final piece must offer a demonstrable, fresh perspective and interpretation of the preexisting work in new or unexpected ways.'];
export const AI_ALLOWED = ['Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).', 'Non-generative AI may be used to edit student-authored images in all stages of the artistic process.'];
export const AI_NOT = ['Use of generative AI tools to create final submitted artwork is prohibited.', 'Use of generative AI features embedded in digital editing tools is prohibited in final submitted artwork. Any AI feature that generates or inserts new content, even when accessed through otherwise permitted software, is treated as generative.'];
export const AI_SCORING = 'If generative AI imagery is present in final submitted artwork (i.e., not process documentation), do not credit it as evidence and score only the student-authored portions of the images.';
export const AI_NOT_MATERIAL = 'AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.';
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', 'final submitted artwork'];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
export const PLAN = [
  { m: 'Aug', add: 0, task: 'generate possibilities; document experiences' },
  { m: 'Sep', add: 1, task: 'draft the inquiry; first tests' },
  { m: 'Oct', add: 2, task: 'practice and experiment' },
  { m: 'Nov', add: 2, task: 'experiment; first critique' },
  { m: 'Dec', add: 2, task: 'revise the inquiry from what was found' },
  { m: 'Jan', add: 2, task: 'make, document, evaluate' },
  { m: 'Feb', add: 2, task: 'revise works; second critique' },
  { m: 'Mar', add: 2, task: 'make; photograph every stage' },
  { m: 'Apr', add: 2, task: 'select and sequence 15 images; draft the writing' },
  { m: 'May', add: 0, task: `submit by ${DEADLINE}` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
