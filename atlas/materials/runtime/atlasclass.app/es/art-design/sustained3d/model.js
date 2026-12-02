// The Sustained Investigation: every number the pages quote and the figure draws. Requirements, character limits,
// rubric rows, decision rules and section weights are the College Board's (AP Art and Design Course and Exam
// Description, effective Fall 2026, pp. 32–34, 37, 41–44, 47–48). The investigation in the figure (its 15 images,
// sizes, field entries, drafts, attempts) is a made-up example, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 30, fields: 16, practice: 20, experiment: 18, revise: 16, path: 30, writing: 16, rubric: 24, ai: 20 };
export const STILL = { wall: 26, fields: 11, practice: 17, experiment: 16.5, revise: 13, path: 22, writing: 12, rubric: 22.6, ai: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the portfolio (CED pp. 31–33, 37) ----------
export const SHARE = { si: 0.6, sw: 0.4 };
export const N_IMAGES = 15, SW_WORKS = 5, SW_VIEWS = 2;
export const PROMPT_MAX = 850;
// per-image fields: [name, limit in characters including spaces]; size has no character limit
export const FIELDS = [['Materials used', 150], ["Procesos usados", 350], ["Digital Tools", 200], ["Image Citation", 200]];
export const SW_PROCESSES = 250;   // the Selected Works processes field, for comparison
export const DEADLINE = "7 de mayo de 2027, 11:59 p. m. ET";

// ---------- the example investigation (hypothetical): 15 images, in the order submitted ----------
// kind: work (a finished or in-progress work), process (documentation), detail (a close-up); size h × w × d in inches
export const INQUIRY = "¿Cómo puede plegar una sola hoja plana en unidades repetidas hacer que una columna de aspecto pesado parezca flotar?";
export const PLAN = [
  { kind: 'process', what: "pruebas de plegado en papel bond" },
  { kind: 'work', what: "primera columna plegada", size: [12, 4, 4] },
  { kind: 'process', what: "una prueba de carga con monedas" },
  { kind: 'work', what: "columna en cartulina ilustración, con el doble de pliegues", size: [18, 5, 5] },
  { kind: 'detail', what: "los pliegues, de cerca" },
  { kind: 'work', what: "las capas giradas", size: [20, 6, 6] },
  { kind: 'process', what: "bocetos para una columna que se inclina" },
  { kind: 'work', what: "una columna inclinada sobre alambre", size: [22, 9, 7] },
  { kind: 'work', what: "la inclinación, reequilibrada", size: [24, 9, 7] },
  { kind: 'process', what: "una hoja de prueba marcada con láser" },
  { kind: 'work', what: "columna marcada con láser", size: [26, 8, 8] },
  { kind: 'detail', what: "donde la columna se une a la base" },
  { kind: 'work', what: "dos columnas, una flotando", size: [28, 16, 8] },
  { kind: 'work', what: "una columna colgada de un solo alambre", size: [30, 8, 8] },
  { kind: 'work', what: "la instalación final", size: [36, 20, 12] },
];
export const COUNT = { work: PLAN.filter(p => p.kind === 'work').length, process: PLAN.filter(p => p.kind === 'process').length, detail: PLAN.filter(p => p.kind === 'detail').length };
export const sizeStr = p => p.size ? `${p.size.join(' × ')} in` : 'N/A';
// how far along the investigation each image is (0 → 1): the folded form in it grows, twists and lifts
export const stageOf = i => i / (N_IMAGES - 1);
export const formAt = st => ({ layers: Math.round(4 + 8 * st), twist: 60 * st, lift: smooth(0.6, 1, st) });

// the opener and summary: the first WALL0 images are always up; the rest go up one at a time, joined by the inquiry,
// and slip away at the end of the run, so a still from any moment shows the wall partly filled
export const WALL0 = 8;
export const wallG = u => smooth(0.03, 0.7, u) * (N_IMAGES - WALL0 + 0.999);
export const wallCount = u => Math.min(N_IMAGES, WALL0 + Math.floor(wallG(u)));

// ---------- the per-image fields, filled for one image (hypothetical: image 11) ----------
export const EX_I = 10;
export const EXAMPLE = {
  'Materials used': "Bristol board, PVA glue, steel wire, plywood base",
  'Processes used': "Laser-scored 40 identical units, folded each by hand along the scores, glued them into 10 layers and rotated each layer 6° from the one below; hung the column from a single wire so its base clears the plinth by 1 in.",
  'Digital Tools': "Laser cutter to score the fold lines; vector drawing software to draw the unit",
  'Image Citation': "No preexisting source material used",
};
// keyed by FIELDS' names (in field order), not EXAMPLE's keys: on a translated page the names are translated, the keys are not
export const EX_LEN = Object.fromEntries(FIELDS.map(([n], i) => [n, Object.values(EXAMPLE)[i].length]));
export const fieldsU = u => smooth(0.08, 0.6, u) * (1 - smooth(0.9, 1, u));

// ---------- 2.B.1 practice: the same coil vessel made five times (hypothetical wobble, mm) ----------
export const WOB = [6, 4.5, 3, 2, 1.5];
export const COILS = 8;
export const pracAt = u => { const v = smooth(0.02, 0.88, u) * WOB.length * 0.9999; const k = Math.floor(v); return { k, coils: Math.min(COILS, Math.floor((v - k) * 1.25 * COILS + 1)) }; };

// ---------- 2.B.2 experimentation: three 'what if' tests on one form ----------
export const TESTS = [
  { key: 'layer', q: "¿Y si se cortara en capas?" },
  { key: 'void', q: "¿Y si se abriera un vacío a través de ella?" },
  { key: 'twist', q: "¿Y si cada capa girara?", deg: 45 },
];
export const TEST_RUN = RUN.experiment / TESTS.length;
export const testAt = s => { const c = clk(s, 'experiment') % RUN.experiment, k = Math.floor(c / TEST_RUN); return { k, u: (c - k * TEST_RUN) / TEST_RUN }; };

// ---------- 2.B.3 revision: three quick changes, a stop to evaluate, then one substantial change ----------
export const QUICK = 0.12;   // each spontaneous change closes this much of the gap (hypothetical)
export const reviseP = u => {
  const q = [0.08, 0.17, 0.26].reduce((a, t) => a + QUICK * smooth(t, t + 0.05, u), 0);
  return { p: q + (1 - 3 * QUICK) * smooth(0.5, 0.74, u), back: smooth(0.88, 1, u) };
};
export const reviseStep = u => u < 0.33 ? "espontáneo: cambios rápidos mientras se trabaja" : u < 0.5 ? "detenerse y evaluar" : u < 0.76 ? "metódico: un cambio sustancial" : u < 0.88 ? "lo real y lo deseado, reunidos" : "empezar de nuevo";
export const gapOf = u => { const r = reviseP(u); return Math.max(0, 1 - r.p * (1 - r.back)); };

// ---------- the 15 images in the studio: a cursor walks the sequence ----------
export const pathAt = u => Math.min(N_IMAGES - 1, Math.floor(smooth(0.02, 0.9, u) * N_IMAGES * 0.9999));

// ---------- the two writing prompts (hypothetical drafts, in characters including spaces) ----------
export const DRAFTS = [{ draft: 912, final: 838 }, { draft: 1004, final: 846 }];
export const CELL = 50;   // one block of the meter = 50 characters; 850 = 17 blocks
export const writeAt = u => ({ fill: smooth(0.05, 0.45, u), cut: smooth(0.55, 0.75, u), out: smooth(0.92, 1, u) });
export const charsAt = (d, u) => { const w = writeAt(u); return Math.round((d.draft * w.fill - (d.draft - d.final) * w.cut) * (1 - w.out)); };

// ---------- the Sustained Investigation rubric (CED pp. 42–44), each row 1–3, with its decision rules ----------
// gates in order: the first 'no' awards that gate's score; through every gate, 3.
export const ROWS = [
  { key: 'A', name: "Indagación", tag: 'inquiry', weight: 0.2, skills: "2.A y 3.A", gates: [
    { q: "¿La evidencia escrita identifica una indagación al describir el descubrimiento y la exploración?", no: 1, short: 'inquiry?' },
    { q: "¿La evidencia visual demuestra la exploración de la indagación?", no: 1, short: 'explored?' },
    { q: "¿La indagación guía el desarrollo de la sustained investigation?", no: 2, short: 'guides?' }] },
  { key: 'B', name: "Practice, Experimentation, and Revision", tag: 'P·E·R', weight: 0.3, skills: "2.B y 3.B", gates: [
    { q: "¿Hay evidencia visual de práctica, experimentación y revisión? Y ¿la evidencia visual de práctica, experimentación y revisión se relaciona con una sustained investigation?", no: 1, short: "¿relación visual?" },
    { q: "¿La evidencia escrita de práctica, experimentación y revisión se relaciona con una sustained investigation?", no: 1, short: "¿relación escrita?" },
    { q: "¿La evidencia visual de práctica, experimentación y revisión demuestra el desarrollo de la sustained investigation? Y ¿la evidencia escrita describe de qué maneras se desarrolló la sustained investigation mediante la práctica, la experimentación y la revisión?", no: 2, short: 'develops?' }] },
  { key: 'C', name: "Materiales, procesos e ideas", tag: 'synthesis', weight: 0.3, skills: '2.C', gates: [
    { q: "¿Hay evidencia de relaciones visuales entre materiales, procesos e ideas?", no: 1, short: 'relationships?' },
    { q: "¿Las relaciones visuales entre materiales, procesos e ideas demuestran síntesis?", no: 2, short: 'synthesis?' }] },
  { key: 'D', name: "3-D Skills", tag: "habilidades 3D", weight: 0.2, skills: '2.D', gates: [
    { q: "¿La evidencia visual incluye algunas obras con habilidades buenas (competentes)?", no: 1, short: "¿algunas buenas?" },
    { q: "¿La evidencia visual incluye algunas obras con habilidades avanzadas (muy desarrolladas)?", no: 2, short: "¿algunas avanzadas?" },
    { q: "¿La evidencia visual de todas las obras incluye una gama de habilidades de buenas a avanzadas?", no: 2, short: 'range?' }] },
];
export const score = (row, yes) => { for (let i = 0; i < row.gates.length; i++) if (!yes[i]) return row.gates[i].no; return 3; };
// the figure's three made-up portfolios per row, one ending in each score (true = 'yes' at that gate)
export const CASES = { A: [[false], [true, true, false], [true, true, true]], B: [[true, false], [true, true, false], [true, true, true]], C: [[false], [true, false], [true, true]], D: [[false], [true, true, false], [true, true, true]] };
export const CASE_RUN = RUN.rubric / 3;
export const rubAt = s => { const c = clk(s, 'rubric') % RUN.rubric, k = Math.floor(c / CASE_RUN); return { k, u: (c - k * CASE_RUN) / CASE_RUN }; };
// where the token is in a case: gate index reached (fractional), whether it has dropped, the score
export const tokenAt = (row, k, u) => {
  const yes = CASES[row.key][k], f = yes.indexOf(false), stop = f < 0 ? row.gates.length : f;   // the gate it fails at, or past the last
  return { x: smooth(0.05, 0.5, u) * stop, stop, sc: score(row, yes), drop: smooth(0.62, 0.78, u), out: smooth(0.9, 1, u) };
};

// ---------- authorship and AI (CED pp. 39–41, 48) ----------
export const STAGES = ['research', 'ideation', 'practice', 'experimentation', 'revision'];
export const AI_RUN = RUN.ai / (STAGES.length + 1);   // one visit per stage, then the final work
export const aiAt = s => { const c = clk(s, 'ai') % RUN.ai, k = Math.floor(c / AI_RUN); return { k, u: (c - k * AI_RUN) / AI_RUN }; };
export const PRACTICE = {};   // the paid questions are in problems/sustained3d.mjs
