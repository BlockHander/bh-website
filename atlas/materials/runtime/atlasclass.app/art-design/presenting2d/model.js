// Selected works and presenting: every number the pages quote and the figure draws. Portfolio rules, field limits,
// weights and the rubric's levels are the College Board's (AP Art and Design Course and Exam Description, Fall 2026;
// 2026 Scoring Guidelines); the 2025 score distribution is the College Board's published one. The student, her works,
// her written entries, the rubric cases, the candidate works and the studio set-up (lamps, distances) are made up, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 20, synth: 15, rubric: 25, fields: 16, source: 12, critique: 16, photo: 20, score: 15, choose: 15 };
export const STILL = { wall: 9, synth: 11.5, rubric: 7, fields: 14, source: 8.5, critique: 10, photo: 17, score: 12, choose: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the portfolio (CED, Portfolio Exam Structure) ----------
export const SW = { works: 5, weight: 40 };                  // Selected Works: five works, 40% of the score
export const SI = { images: 15, weight: 60, prompt: 850 };    // Sustained Investigation: 15 images, 60%; two prompts of 850 characters
// the four SI criteria and their weights within the section (CED p. 33); their share of the whole score follows
export const SI_ROWS = [
  { key: 'A', name: 'Inquiry', skills: '2.A and 3.A', w: 20 },
  { key: 'B', name: 'Practice, experimentation, and revision', skills: '2.B and 3.B', w: 30 },
  { key: 'C', name: 'Materials, processes, and ideas', skills: '2.C', w: 30 },
  { key: 'D', name: '2-D skills', skills: '2.D', w: 20 },
];
export const ofTotal = w => SI.weight * w / 100;              // 30% of the 60% = 18% of the whole
export const READERS = 4;                                     // each section is read by at least four readers
export const DEADLINE = 'May 7, 2027, 11:59 p.m. ET';

// ---------- the written fields for each work, with their limits in characters, spaces included (CED p. 35) ----------
export const SW_FIELDS = [
  { key: 'ideas', name: 'Idea(s) visually evident', max: 250 },
  { key: 'materials', name: 'Materials used', max: 150 },
  { key: 'processes', name: 'Processes used', max: 250 },
  { key: 'digital', name: 'Digital tools', max: 200 },
  { key: 'citation', name: 'Image citation', max: 200 },
];
export const SI_FIELDS = [
  { key: 'materials', name: 'Materials used', max: 150 },
  { key: 'processes', name: 'Processes used', max: 350 },
  { key: 'digital', name: 'Digital tools', max: 200 },
  { key: 'size', name: 'Size (height × width × depth, in inches)', max: null },
  { key: 'citation', name: 'Image citation', max: 200 },
];
export const limit = (key, section = 'SW') => (section === 'SW' ? SW_FIELDS : SI_FIELDS).find(f => f.key === key).max;
export const LEN = s => s.length;                             // a field counts every character, spaces too

// one hypothetical work, a cut-paper collage of people waiting at a bus stop at night: a weak set of entries, and a strong one
export const WORK = 'a cut-paper collage of strangers waiting at a night bus stop';
export const WEAK = {
  ideas: 'A bus stop.',
  materials: 'Paper and paint.',
  processes: 'Collage.',
  digital: 'None.',
  citation: 'None.',
};
export const STRONG = {
  ideas: 'Waiting as a quiet ritual shared by strangers: each figure stands in its own pool of light, and the bus routes cut through every body join them into one city.',
  materials: 'Cut paper transit maps, expired bus passes, thinned gouache and graphite on black mat board.',
  processes: 'Cut each figure from a route map so the routes run through its body; layered passes for the shelter; brushed light pools in thinned gouache; drew the shelter grid in graphite.',
  digital: 'Phone camera to photograph the finished work; levels adjusted to match the original. No generative tools.',
  citation: 'Route maps: printed public transit maps, cut and reassembled. All figures drawn and cut by the artist.',
};
export const fieldsAt = u => { const strong = u >= 0.5, v = (u - 0.5 * strong) * 2; return { strong, v, type: smooth(0.05, 0.75, v) }; };

// ---------- 7.2 three components, unrelated → related → synthesized (CED 2.C.1) ----------
export const MPI = [
  { key: 'materials', name: 'Materials', def: 'physical substances used to make works of art and design' },
  { key: 'processes', name: 'Processes', def: 'physical and conceptual activities including applications involved with making works of art and design' },
  { key: 'ideas', name: 'Ideas', def: 'concepts used to make works of art and design (evident visually or in writing)' },
];
export const STAGES = ['unrelated', 'related', 'synthesized'];
export const synthU = u => ({ join: smooth(0.1, 0.32, u), merge: smooth(0.45, 0.68, u), out: smooth(0.9, 1, u) });
export const synthStage = u => { const p = synthU(u); return p.out > 0.5 || p.join < 0.5 ? 0 : p.merge < 0.5 ? 1 : 2; };

// ---------- 7.3 the Selected Works rubric: one holistic score, 1–5, over three criteria ----------
export const LEVELS = [1, 2, 3, 4, 5];
export const RUB_A = ['', 'may identify', 'may identify', 'identifies', 'identifies', 'identifies'];
export const RUB_B = ['', 'little to no', 'rudimentary', 'moderate', 'good', 'advanced'];               // visual evidence of 2-D skills
export const SKILL_LVL = ['', 'not present or unclear', 'emerging and undeveloped', 'adequate', 'proficient', 'highly developed'];
export const RUB_C = ['', 'little to no evidence', 'little to no evidence', 'evident, but may be unclear or inconsistently demonstrated', 'evident', 'evident and demonstrate synthesis'];
export const RUB_C_SHORT = ['', 'little to none', 'little to none', 'unclear', 'evident', 'synthesis'];
export const MPI_LVL = ['', 'little to none', 'little to none', 'evident, but unclear or inconsistently demonstrated', 'evident', 'evident and demonstrates synthesis'];
// the decision rule: writing that does not identify materials, processes and ideas leaves only 1 and 2; writing
// completely unrelated to the works caps the score at 2. `level` is where the visual evidence (B and C together) sits.
export const swScore = (written, level) => written === 'identifies' ? level : Math.min(level, 2);
export const CASES = [
  { written: 'identifies', level: 4, text: 'writing identifies all three; good skills; relationships evident' },
  { written: 'missing', level: 4, text: 'ideas field left as titles; good skills; relationships evident' },
  { written: 'identifies', level: 5, text: 'writing identifies all three; advanced skills; synthesis' },
  { written: 'unrelated', level: 3, text: 'writing describes other works; moderate skills' },
  { written: 'identifies', level: 3, text: 'writing identifies all three; moderate skills; relationships unclear' },
];
export const caseAt = s => { const c = cycle(s, 'rubric', CASES.length), k = CASES[c.k]; return { ...c, ...k, score: swScore(k.written, k.level), capped: swScore(k.written, k.level) < k.level }; };
export const WRITTEN_SHORT = { identifies: 'identifies all three', missing: 'missing ideas', unrelated: 'unrelated' };
export const WRITTEN = { identifies: 'identifies materials, processes and ideas', missing: 'does not identify all three', unrelated: 'completely unrelated to the works' };

// ---------- 7.5 critique: four ways of looking (CED 1.A.4, 1.E.1, 3.B.1) ----------
export const STEPS = [
  { key: 'describe', name: 'Describe', text: 'name what is there: the components, pointed out and listed' },
  { key: 'analyze', name: 'Analyze', text: 'how the components interact: what connects to what' },
  { key: 'interpret', name: 'Interpret', text: 'understanding based on personal experiences and perspectives' },
  { key: 'evaluate', name: 'Evaluate', text: 'using evidence to compare the work with specific criteria' },
];
export const CONTEXT = ['when', 'where', 'how', 'why', 'by whom'];    // a work was made, and viewed (CED 1.C.4)

// ---------- 7.6 photographing the work (studio set-up hypothetical; the light law is the inverse square with the cosine) ----------
// a work W inches wide; lamps L inches from its centre, at ANG degrees to its surface. Light on a point x along the
// work from a lamp at (lx, lz): E = I · lz / r³ (inverse square times the cosine of the angle of incidence).
export const PHOTO = { W: 24, H: 18, L: 48, ANG: 45, cam: 60, tilt: 20 };
const rad = d => d * Math.PI / 180;
export const lampPos = side => [side * PHOTO.L * Math.cos(rad(PHOTO.ANG)), PHOTO.L * Math.sin(rad(PHOTO.ANG))];
export const lux = (x, lamps) => lamps.reduce((a, side) => { const [lx, lz] = lampPos(side), r = Math.hypot(x - lx, lz); return a + lz / r ** 3; }, 0);
// one lamp on the left: the far edge's light as a share of the near edge's; two lamps: the edge against the centre
export const ONE_LAMP = lux(PHOTO.W / 2, [-1]) / lux(-PHOTO.W / 2, [-1]);
export const TWO_LAMP = lux(PHOTO.W / 2, [-1, 1]) / lux(0, [-1, 1]);
// keystone: a work tilted by `tilt` degrees to the lens shows its far edge narrower: far ÷ near widths on the photo
export const keystone = (tilt, d = PHOTO.cam, h = PHOTO.H) => { const z = h / 2 * Math.sin(rad(tilt)); return (d - z) / (d + z); };
export const KEY = keystone(PHOTO.tilt);
export const photoU = u => ({ two: smooth(0.22, 0.3, u) * (1 - smooth(0.94, 1, u)), tilt: smooth(0.4, 0.48, u) * (1 - smooth(0.6, 0.68, u)), crop: smooth(0.72, 0.84, u) * (1 - smooth(0.94, 1, u)) });
export const photoStep = u => u < 0.26 ? 'one lamp: the far side falls dark' : u < 0.4 ? 'two lamps at 45°: even light' : u < 0.64 ? `tilted ${PHOTO.tilt}°: the far edge shrinks (keystone)` : u < 0.74 ? 'square to the lens again' : 'cropped to the edges of the work';
// what ced.txt lists as images that do not support success
export const BAD_IMAGES = ['unclear', 'out of focus', 'lacking in contrast and detail', 'distorted', 'too light or dark', 'incomplete', 'ambiguous', 'distracting backgrounds'];

// ---------- 7.7 the 2025 AP 2-D Art and Design scores (College Board, 48,798 students) ----------
export const DIST = [{ s: 5, p: 11.8 }, { s: 4, p: 29.3 }, { s: 3, p: 41.9 }, { s: 2, p: 13.6 }, { s: 1, p: 3.3 }];
export const N2025 = 48798;
export const PASS = Math.round(10 * DIST.filter(d => d.s >= 3).reduce((a, d) => a + d.p, 0)) / 10;   // 3 or higher
export const scoreU = u => smooth(0.04, 0.5, u) * (1 - smooth(0.9, 1, u));

// ---------- 7.8 choosing the five: ten candidate works, rated on the rubric's two visual criteria (hypothetical) ----------
// skill and mpi on the 1–5 levels; idea: is the written idea visually evident in the work?
export const POOL = [
  { skill: 4, mpi: 4, idea: true }, { skill: 3, mpi: 2, idea: false }, { skill: 5, mpi: 5, idea: true }, { skill: 4, mpi: 3, idea: true },
  { skill: 2, mpi: 2, idea: false }, { skill: 5, mpi: 4, idea: true }, { skill: 3, mpi: 3, idea: true }, { skill: 4, mpi: 5, idea: true },
  { skill: 5, mpi: 3, idea: false }, { skill: 4, mpi: 4, idea: true },
];
export const rank = w => w.skill + w.mpi + (w.idea ? 1 : 0);
export const CHOSEN = POOL.map((w, i) => i).sort((a, b) => rank(POOL[b]) - rank(POOL[a]) || a - b).slice(0, SW.works);
export const chooseU = u => ({ rise: smooth(0.2, 0.5, u) * (1 - smooth(0.88, 0.98, u)) });
