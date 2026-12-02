// Creative development: every program, value and count the pages quote and the figure draws. Each program is held twice:
// as its text (an array of lines, the exam reference sheet's pseudocode) and as a JS function that does what it does,
// step by step, so the lit line, the memory cells and the output all come from one trace. Apps, teams and test data are
// hypothetical and say so. Each scene reads one clock (seconds) through U(s, key), its place in its own loop.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { loop: 24, persp: 16, pair: 16, prog: 20, io: 16, events: 18, process: 16, design: 16, docs: 16, errors: 16, overflow: 12, testing: 18, debug: 24, create: 14 };
export const STILL = { loop: 21, persp: 13, pair: 6, prog: 9, io: 2.6, events: 12.4, process: 13, design: 13, docs: 13, errors: 13, overflow: 10.6, testing: 14.5, debug: 9.8, create: 10.5 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
// within [a, b] of the loop, which of n steps is running (−1 before a, n − 1 after b) and how far into it
export function stepAt(n, u, a, b) {
  if (u < a) return { k: -1, p: 0 };
  const x = Math.min((u - a) / (b - a), 0.99999) * n;
  return { k: Math.min(n - 1, Math.floor(x)), p: u > b ? 1 : frac(x) };
}

// ---------- the exam ----------
export const EXAM = { weight: '10–13%', mcq: 70, mcqMin: 120, mcqShare: '70%', ptShare: '30%', ptHours: 9, wrMin: 60, wrQs: 2 };

// ---------- opener: the development process, a loop of four phases (CRD-2.E.2); the program grows a layer a lap ----------
export const PHASES = ["investigar y reflexionar", 'designing', 'prototyping', 'testing'];
export const LAPS = 3;
// lap (0..LAPS−1), phase (0..3), progress around the ring (0..1 per lap), how built the program is (0..LAPS)
export function loopAt(u) {
  const x = Math.min(u / 0.9, 0.99999) * LAPS, lap = Math.floor(x), q = frac(x);
  return { lap, phase: Math.floor(q * 4), q, built: u < 0.9 ? lap + ss(0.5, 0.75, q) : LAPS, fade: ss(0.93, 1, u) };
}

// ---------- 1.1 perspectives: what each person thinks of, combined (hypothetical team of three, and its users) ----------
export const CASES = 12;
export const PEOPLE = [
  { name: "Desarrollador A", sees: [0, 1, 2, 3, 5] },
  { name: "Desarrollador B", sees: [2, 4, 6, 7] },
  { name: "Desarrollador C", sees: [6, 8, 9] },
  { name: "Usuarios, consultados", sees: [3, 10, 11] },
];
// cases covered by the first k contributors
export const covered = k => new Set(PEOPLE.slice(0, k).flatMap(p => p.sees));
export const ALONE = PEOPLE[0].sees.length, TEAM = covered(3).size, ALL = covered(4).size;
// how many contributors have reported so far (fractional), and the reset
export const perspAt = u => ({ k: [0.08, 0.26, 0.44, 0.62].reduce((n, a) => n + ss(a, a + 0.1, u), 0), fade: ss(0.9, 0.98, u) });

// ---------- 1.1 pair programming: one writes (driver), one reviews (navigator); they swap halfway ----------
export const PAIR_LINES = ["total ← 0", "REPEAT 3 TIMES", '{', "   n ← INPUT()", "   total ← total + n", '}', 'DISPLAY(total / 3)'];
export const pairAt = u => ({ lines: Math.min(PAIR_LINES.length, Math.floor(ss(0.04, 0.82, u) * (PAIR_LINES.length + 0.999))), swap: ss(0.42, 0.56, u), fade: ss(0.9, 0.98, u) });

// ---------- 1.2 a program: the average of three numbers the user types ----------
export const AVG = PAIR_LINES;
export const AVG_SETS = [[4, 8, 9], [-2, 0, 5]];
// the trace: one entry per statement run, with the variables after it and what has been displayed
export function avgTrace(ins) {
  const st = [], v = { total: null, n: null, out: null };
  const push = line => st.push({ line, ...v });
  v.total = 0; push(0);
  push(1);
  for (const x of ins) { v.n = x; push(3); v.total += x; push(4); }
  v.out = v.total / 3; push(6);
  return st;
}
export const AVG_OUT = AVG_SETS.map(s => avgTrace(s).at(-1).out);
export const AVG_SEG = [1, 5];   // lines of the code segment marked on the figure: the loop
// which run (0 or 1) and which step of it
export function progAt(u) {
  const run = u < 0.5 ? 0 : 1, tr = avgTrace(AVG_SETS[run]), r = stepAt(tr.length + 1, frac(u * 2), 0.02, 0.9);
  return { run, tr, k: Math.min(r.k, tr.length - 1), p: r.p, done: r.k >= tr.length - 1 };
}

// ---------- 1.2 inputs and outputs, in their forms (CRD-2.C.1, CRD-2.D.1) ----------
export const INS = [['tactile', "un toque en la pantalla"], ['audio', "una palabra hablada"], ['visual', "una imagen de la cámara"], ['text', "texto escrito"]];
export const OUTS = [['visual', "la pantalla"], ['audio', "un sonido"], ['tactile', "una vibración"], ['text', "un mensaje a otro programa"]];
// one input a quarter of the loop: in (0 → 0.4 of its quarter), the stored count goes up, out (0.5 → 0.9)
export function ioAt(u) { const k = Math.floor(u * 4), q = frac(u * 4); return { k, inp: ss(0.04, 0.4, q), out: ss(0.5, 0.88, q), count: k + (q > 0.42 ? 1 : 0) }; }

// ---------- 1.2 events: each event runs its own procedure (a hypothetical event-driven environment) ----------
export const EV_LINES = [
  "PROCEDURE onStart()", '{', "   count ← 0", '   DISPLAY(count)', '}', '',
  "PROCEDURE onClick()", '{', "   count ← count + 1", '   DISPLAY(count)', '}', '',
  "PROCEDURE onKeyPress()", '{', "   count ← count - 1", '   DISPLAY(count)', '}'];
export const HANDLERS = { start: { at: 0, does: c => 0 }, click: { at: 6, does: c => c + 1 }, key: { at: 12, does: c => c - 1 } };
export const EVENTS = ['start', 'click', 'click', 'click', 'key', 'click'];
export const EV_NAME = { start: "el programa se inicia", click: "un clic con el mouse en el botón", key: 'a key is pressed' };
// count and output after each event
export const EV_TRACE = EVENTS.reduce((a, e) => { const c = HANDLERS[e].does(a.length ? a.at(-1).count : 0); return [...a, { e, count: c, out: [...(a.length ? a.at(-1).out : []), c] }]; }, []);
// which event (k), how far the token has flown (fly), which handler line is running (−1 none); count is set on the
// handler's first line (cnt), the value displayed on its second (set)
export function eventsAt(u) {
  const r = stepAt(EVENTS.length, u, 0.02, 0.92), e = EVENTS[Math.max(r.k, 0)], h = HANDLERS[e].at;
  const line = r.k < 0 || r.p < 0.35 ? -1 : r.p < 0.6 ? h + 2 : h + 3;
  return { k: r.k, e, fly: ss(0, 0.32, r.p), line, cnt: r.k >= 0 && r.p >= 0.35 ? r.k : r.k - 1, set: r.k >= 0 && r.p >= 0.6 ? r.k : r.k - 1, fade: ss(0.94, 1, u) };
}

// ---------- 1.3 development processes: incremental (a piece at a time, each tested) and iterative (the whole, revised) ----------
export const MODULES = ['input', 'storage', 'calculation', 'display'];
export function processAt(u) {
  const r = stepAt(4, u, 0.04, 0.84), fade = ss(0.9, 0.98, u);
  // incremental: piece k is built (0 → 0.5), tested (0.5 → 0.75), joined to the whole (0.75 → 1)
  const inc = MODULES.map((_, j) => j < r.k ? { build: 1, test: 1, join: 1 } : j > r.k ? { build: 0, test: 0, join: 0 } : { build: ss(0, 0.5, r.p), test: ss(0.5, 0.62, r.p), join: ss(0.75, 1, r.p) });
  // iterative: every piece, rough at first; each pass refines them all (to (pass + 1)/4), after feedback
  const it = Math.max(0, r.k) + (r.k < 0 ? 0 : ss(0.3, 0.8, r.p));
  return { k: r.k, p: r.p, inc, it, fade, feedback: r.k >= 0 && r.p > 0.05 && r.p < 0.35 };
}

// ---------- 1.3 investigation and design (a hypothetical app for booking a library study room) ----------
export const INVESTIGATE = ['surveys', "pruebas con usuarios", 'interviews', "observación directa"];
export const REQS = ["El usuario elige una fecha.", "El usuario ve las salas libres ese día.", "El usuario reserva una y recibe un código."];
export const SCREENS = ["Elegir una fecha", "Salas libres", "Reservado: tu código"];
export const REQ_SHORT = ["R1  elegir una fecha", "R2  ver las salas libres", "R3  reservar; recibir un código"];
export const MODS = ["selector de fecha", "búsqueda de salas", 'booking'];
export const DESIGN = ['brainstorming', "planeación y storyboard", "organización en módulos y componentes funcionales", "diagramas de la disposición de la interfaz de usuario", "una estrategia de pruebas"];
export const designAt = u => ({ inv: ss(0.02, 0.2, u), spec: ss(0.2, 0.36, u), board: ss(0.36, 0.52, u), tap: stepAt(3, u, 0.54, 0.86), mods: ss(0.44, 0.56, u), fade: ss(0.9, 0.98, u) });

// ---------- 1.3 documentation, written as the program is, and code from another source acknowledged ----------
export const DOC_LINES = ["PROCEDURE average(numList)", '{', "   total ← 0", "   FOR EACH num IN numList", '   {', "      total ← total + num", '   }', '   RETURN(total / LENGTH(numList))', '}', '',
  "PROCEDURE isEven(n)", '{', '   RETURN(n MOD 2 = 0)', '}'];
export const DOC_OWN = [0, 9], DOC_ACK = [10, 13];
export const DOCS = ["average(numList): devuelve el promedio de los números de numList. Escrito por nuestro equipo.", "isEven(n): true si n es par. Adaptado de un tutorial; aquí se nombran el autor original y la fuente."];
export const docsAt = u => ({ lines: Math.floor(ss(0.04, 0.5, u) * (DOC_OWN[1] + 0.999)), doc: ss(0.12, 0.3, u), ack: ss(0.56, 0.72, u), ackDoc: ss(0.72, 0.82, u), fade: ss(0.9, 0.98, u) });
export function average(list) { let t = 0; for (const x of list) t += x; return t / list.length; }
export const DOC_EX = [6, 9, 3, 10];   // average(DOC_EX) is quoted on the page

// ---------- 1.4 three programs meant to display every score: a syntax, a run-time and a logic error ----------
const SC = '[90, 75, 82]';
export const SCORES = [90, 75, 82];
export const LANES = [
  { kind: 'syntax error', bad: 4, lines: [`scores ← ${SC}`, "i ← 1", "REPEAT LENGTH(scores) TIMES", '{', '   DISPLAY(scores[i]', "   i ← i + 1", '}'] },
  { kind: 'run-time error', bad: 5, lines: [`scores ← ${SC}`, "i ← 1", "REPEAT LENGTH(scores) TIMES", '{', "   i ← i + 1", '   DISPLAY(scores[i])', '}'] },
  { kind: 'logic error', bad: 2, lines: [`scores ← ${SC}`, "i ← 1", "REPEAT LENGTH(scores) - 1 TIMES", '{', '   DISPLAY(scores[i])', "   i ← i + 1", '}'] },
];
// each lane's run: the lines run, what is displayed, and how it ends
export function laneTrace(j) {
  const st = [], out = [], s = SCORES;
  if (j === 0) return { st, out, end: "no se ejecuta: las reglas del lenguaje se rompen en la línea 5" };
  st.push({ line: 0, out: [] }, { line: 1, out: [] }, { line: 2, out: [] });
  let i = 1;
  const reps = j === 1 ? s.length : s.length - 1;
  for (let r = 0; r < reps; r++) {
    if (j === 1) { i++; st.push({ line: 4, out: [...out] }); if (i > s.length) { st.push({ line: 5, out: [...out], err: true }); return { st, out, end: `se detuvo: el índice ${i} está más allá de los ${s.length} elementos de la lista` }; } out.push(s[i - 1]); st.push({ line: 5, out: [...out] }); }
    else { out.push(s[i - 1]); st.push({ line: 4, out: [...out] }); i++; st.push({ line: 5, out: [...out] }); }
  }
  return { st, out, end: `llegó hasta el final; mostró ${out.length} de ${s.length} calificaciones` };
}
export const LANE_TR = LANES.map((_, j) => laneTrace(j));
export const errorsAt = u => ({ scan: ss(0.03, 0.2, u), r: stepAt(10, u, 0.06, 0.78), fade: ss(0.93, 1, u) });

// ---------- 1.4 overflow: a hypothetical language that stores whole numbers in 4 bits ----------
export const BITS = 4, BIG = 2 ** BITS - 1, OV_FROM = 12;
export const bits = v => v.toString(2).padStart(BITS, '0');
// the value being stored: counting up one at a time, then the one that does not fit
export function overflowAt(u) { const r = stepAt(BIG - OV_FROM + 2, u, 0.04, 0.78); return { v: OV_FROM + Math.max(r.k, 0), p: r.p, over: OV_FROM + r.k > BIG, pop: ss(0.8, 0.9, u) * (OV_FROM + r.k > BIG ? 1 : 0), fade: ss(0.92, 1, u) }; }

// ---------- 1.4 testing: a ticket-price procedure (hypothetical theater) on defined inputs ----------
// requirement: under 13, $8; 65 and over, $8; everyone else, $12. The code below has a logic error at the boundary.
export const TICKET = { child: 13, senior: 65, low: 8, full: 12 };
export const PRICE_LINES = ["PROCEDURE price(age)", '{', '   IF(age < 13 OR age ≥ 64)', '   {', '      RETURN(8)', '   }', '   RETURN(12)', '}'];
export const PRICE_BAD = 2, PRICE_FIX = '   IF(age < 13 OR age ≥ 65)';
export const expected = a => a < TICKET.child || a >= TICKET.senior ? TICKET.low : TICKET.full;
export const actual = a => a < 13 || a >= 64 ? 8 : 12;      // what the listing does
export const TESTS = [0, 12, 13, 40, 64, 65];
export const TEST_ROWS = TESTS.map(a => ({ age: a, want: expected(a), got: actual(a), ok: expected(a) === actual(a) }));
export const FAILS = TEST_ROWS.filter(r => !r.ok).map(r => r.age);
export const testingAt = u => { const r = stepAt(TESTS.length, u, 0.04, 0.8); return { k: r.k, p: r.p, fade: ss(0.92, 1, u) }; };

// ---------- 1.4 finding and fixing: findMax, traced with an extra DISPLAY, then fixed ----------
export const MAX_LINES = ["PROCEDURE findMax(numList)", '{', "   max ← 0", "   FOR EACH num IN numList", '   {', '      IF(num > max)', '      {', "         max ← num", '      }', '      DISPLAY(max)', '   }', '   RETURN(max)', '}'];
export const MAX_BAD = 2, MAX_FIX = "   max ← numList[1]", MAX_DEBUG = 9;
export const MAX_IN = [-3, -7, -2];
export function maxTrace(list, fixed) {
  const st = [], out = [];
  let max = fixed ? list[0] : 0, num = null;
  st.push({ line: 2, num, max, out: [...out] });
  for (const x of list) {
    num = x; st.push({ line: 3, num, max, out: [...out] });
    st.push({ line: 5, num, max, out: [...out], test: x > max });
    if (x > max) { max = x; st.push({ line: 7, num, max, out: [...out] }); }
    out.push(max); st.push({ line: 9, num, max, out: [...out] });
  }
  st.push({ line: 11, num, max, out: [...out], ret: max });
  return st;
}
export const MAX_TR = [maxTrace(MAX_IN, false), maxTrace(MAX_IN, true)];
export const MAX_RET = MAX_TR.map(t => t.at(-1).ret), MAX_WANT = Math.max(...MAX_IN);
export function debugAt(u) {
  const run = u < 0.5 ? 0 : 1, tr = MAX_TR[run], q = frac(u * 2), r = stepAt(tr.length, q, 0.12, 0.86);
  return { run, tr, k: r.k, fix: run === 1 ? 1 : 0, swap: ss(0.02, 0.1, q) * run, fade: ss(0.94, 1, q) };
}

// ---------- the Create performance task: three parts submitted; the PPR returns for the written response ----------
export const CREATE_PARTS = ["código del programa", "video del programa en ejecución", "Referencia Personalizada del Proyecto"];
export const WR = ["WR 1: diseño, función y propósito del programa", "WR 2(a): desarrollo del algoritmo", "WR 2(b): errores y pruebas", "WR 2(c): abstracción de datos y procedimental"];
export const createAt = u => ({ sub: [0, 1, 2].map(j => ss(0.06 + j * 0.12, 0.16 + j * 0.12, u)), back: ss(0.56, 0.7, u), wr: ss(0.66, 0.78, u), fade: ss(0.92, 1, u) });
