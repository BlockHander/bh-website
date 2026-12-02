// Data (AP CSP Big Idea 2): every number the pages quote and the figure draws. Every data set here is hypothetical and
// says so; the programs are in the exam reference sheet's pseudocode, held as lines of text beside a JS function that
// computes what they do (pages quote both). Each scene reads one clock (seconds) through U(s, key), its place in its own
// loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { count: 16, abstr: 12, b2d: 14, d2b: 14, double: 16, limits: 12, sample: 16, rle: 14, lossy: 12, corr: 14, meta: 12, clean: 14, bias: 14, filter: 14, chart: 18 };
export const STILL = { count: 11.1, abstr: 5.6, b2d: 10.5, d2b: 10.5, double: 13.6, limits: 11.7, sample: 13, rle: 6.6, lossy: 8.4, corr: 11.5, meta: 7.6, clean: 11, bias: 10.6, filter: 10.6, chart: 15.6 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

export const bit = (v, j) => (v >> j) & 1;                         // bit j of v, j = 0 the rightmost
export const toBin = (v, n) => v.toString(2).padStart(n, '0');
export const fromBin = s => [...s].reduce((a, c) => a * 2 + +c, 0);
export const PV = n => Array.from({ length: n }, (_, i) => 2 ** (n - 1 - i));   // place values, leftmost first

// a program's run as timed steps [{ line, dur, … }]: at(t) → the step running, its index and how far through it is
export function stepper(steps) {
  let t0 = 0; const at0 = steps.map(s => (t0 += s.dur) - s.dur), total = t0;
  return { steps, total, at(t) { let k = steps.length - 1; while (k > 0 && at0[k] > t) k--; return { k, step: steps[k], p: Math.min(1, (t - at0[k]) / steps[k].dur) }; } };
}

// ---------- opener: a byte counting up, the carry rippling right to left ----------
export const COUNT = { bits: 8, top: 19, step: RUN.count / 20, delay: 0.12, dur: 0.28 };
// the value now, the one before, and each tile's flip (0 shows 0, 1 shows 1, between: turning over)
export function countAt(u) {
  const t = u * RUN.count, k = Math.min(COUNT.top, Math.floor(t / COUNT.step)), tt = t - k * COUNT.step;
  const v = k, prev = k ? k - 1 : COUNT.top;
  const flip = Array.from({ length: COUNT.bits }, (_, j) => bit(prev, j) + (bit(v, j) - bit(prev, j)) * smooth((tt - j * COUNT.delay) / COUNT.dur));
  return { v, prev, flip };
}

// ---------- 2.1 one byte, three readings ----------
export const BYTE = { v: 65 };
BYTE.bits = toBin(BYTE.v, 8);
BYTE.char = String.fromCharCode(BYTE.v);                          // ASCII / Unicode 65 is 'A'
export const READS = ['number', 'character', 'colour'];
// which reading is up (0, 1, 2), and how far it has risen
export const abstrAt = u => { const k = Math.min(2, Math.floor(u * 3)), w = u * 3 - k; return { k, up: gb(w, 0.05, 0.25, 0.8, 0.98) }; };

// ---------- 2.1 binary to decimal: each 1 adds its place value ----------
export const B2D = { bits: '10110101' };
B2D.v = fromBin(B2D.bits);
B2D.terms = PV(8).filter((p, i) => B2D.bits[i] === '1');
// scanning left to right: position i (0..7) being read, how far, and the sum so far
const SCAN = [0.08, 0.72];
export function scanAt(u) {
  const x = (u - SCAN[0]) / (SCAN[1] - SCAN[0]) * 8, i = Math.max(-1, Math.min(8, Math.floor(x)));
  return { i, p: i >= 0 && i < 8 ? x - i : 0, show: gb(u, 0, 0.04, 0.92, 0.99) };
}
export const b2dSum = (i, p) => PV(8).reduce((a, pv, j) => a + (B2D.bits[j] === '1' && (j < i || (j === i && p > 0.6)) ? pv : 0), 0);

// ---------- 2.1 decimal to binary: take the largest place value that fits ----------
export const D2B = { v: 100 };
D2B.steps = PV(8).reduce((acc, pv) => { const rem = acc.length ? acc.at(-1).after : D2B.v, fits = pv <= rem; acc.push({ pv, rem, fits, after: fits ? rem - pv : rem }); return acc; }, []);
D2B.bits = D2B.steps.map(s => +s.fits).join('');
D2B.div = (() => { const out = []; for (let n = D2B.v; n > 0; n = Math.floor(n / 2)) out.push({ n, q: Math.floor(n / 2), r: n % 2 }); return out; })();
export const d2bRem = (i, p) => i < 0 ? D2B.v : i >= 8 ? 0 : (p > 0.6 ? D2B.steps[i].after : D2B.steps[i].rem);

// ---------- 2.1 n bits: 2ⁿ patterns, each extra bit doubling the shelf ----------
export const DOUBLE = { n: 4 };
export const patterns = n => Array.from({ length: 2 ** n }, (_, i) => toBin(i, n));
// column n (1..4): built over [a, b]; it is two copies of column n − 1 with a 0, then a 1, in front
export const DBL_T = [[0.03, 0.12], [0.16, 0.32], [0.36, 0.54], [0.58, 0.78]];
export const doubleAt = (u, n) => ({ g: ss(...DBL_T[n - 1], u), out: ss(0.9, 0.99, u) });
export const VALUES = n => 2 ** n;

// ---------- 2.1 the limits of fixed bits: a 4-bit counter overflows; a 3-bit fraction rounds ----------
export const REG = { bits: 4, step: RUN.limits / 16 };
REG.max = 2 ** REG.bits - 1;
// counting 0..15 and back to 0: the wrap is the overflow, so the loop closes on it
export const regAt = u => { const t = u * RUN.limits, k = Math.min(REG.max, Math.floor(t / REG.step)), p = t / REG.step - k; return { v: k, p, wrap: k === REG.max ? p : 0 }; };
export const FRAC = { bits: 3 };
FRAC.q = 1 / 2 ** FRAC.bits;
export const stored = x => Math.round(x / FRAC.q) * FRAC.q;
export const fracX = u => 0.04 + 0.92 * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const TENTH = { x: 0.1 }; TENTH.st = stored(TENTH.x); TENTH.err = TENTH.st - TENTH.x;
export const POINT3 = String(0.1 + 0.2);                          // what IEEE double arithmetic gives: 0.30000000000000004

// ---------- 2.1 analog to digital: sampling a smooth signal ----------
export const wave = t => 0.6 * Math.sin(2 * Math.PI * t) + 0.3 * Math.sin(4 * Math.PI * t + 1);   // −1..1 over t ∈ [0, 1]
export const PASSES = [{ n: 8, b: 2 }, { n: 16, b: 3 }];
// the stored level for sample i of a pass: the nearest of 2^b evenly spaced levels from −1 to 1
export const level = (y, b) => { const L = 2 ** b - 1; return Math.round((y + 1) / 2 * L) / L * 2 - 1; };
export const sampleT = (i, n) => (i + 0.5) / n;
PASSES.forEach(P => { P.levels = 2 ** P.b; P.total = P.n * P.b;
  let e = 0; const m = 2000; for (let k = 0; k < m; k++) { const t = (k + 0.5) / m; e += Math.abs(wave(t) - level(wave(sampleT(Math.min(P.n - 1, Math.floor(t * P.n)), P.n)), P.b)); } P.err = e / m; });
// which pass, how far the scanner has gone (0..1) and how shown
export const sampleAt = u => { const k = u < 0.5 ? 0 : 1, w = (u - k / 2) * 2; return { k, scan: ss(0.06, 0.62, w), show: gb(w, 0, 0.04, 0.9, 0.99) }; };

// ---------- 2.2 lossless: run-length encoding a row of pixels (hypothetical, one byte per pixel) ----------
export const RLE = { row: 'WWWWWWWRRRRWWWWWWBBB' };
export const runs = row => row.replace(/(.)\1*/g, m => m.length + m[0] + ' ').trim().split(' ').map(r => ({ n: +r.slice(0, -1), c: r.slice(-1) }));
export const unrun = rs => rs.map(r => r.c.repeat(r.n)).join('');
RLE.runs = runs(RLE.row); RLE.before = RLE.row.length; RLE.after = 2 * RLE.runs.length;
RLE.code = RLE.runs.map(r => `${r.n}${r.c}`).join(' ');
RLE.alt = 'WRWRWRWRWRWRWRWRWRWR'; RLE.altAfter = 2 * runs(RLE.alt).length;   // no runs: bigger, not smaller
export const COLOUR = { W: 'white', R: 'red', B: 'blue' };
// grouped into runs, collapsed to (count, colour) pairs, expanded back
export const rleAt = u => ({ group: gb(u, 0.1, 0.24, 0.72, 0.84), pack: gb(u, 0.28, 0.44, 0.6, 0.72), show: gb(u, 0, 0.04, 0.95, 1) });

// ---------- 2.2 lossy: keep the average of each pair of pixels (hypothetical brightness 0–255) ----------
export const LOSSY = { v: [200, 180, 60, 80, 120, 124, 30, 50, 210, 230, 90, 70, 150, 150, 40, 20] };
LOSSY.kept = LOSSY.v.filter((_, i) => i % 2 === 0).map((a, k) => (a + LOSSY.v[2 * k + 1]) / 2);
LOSSY.back = LOSSY.v.map((_, i) => LOSSY.kept[i >> 1]);
LOSSY.err = LOSSY.v.map((a, i) => Math.abs(a - LOSSY.back[i]));
LOSSY.maxErr = Math.max(...LOSSY.err); LOSSY.changed = LOSSY.err.filter(e => e > 0).length;
// the pairs merge into their averages, then the averages are spread back to two pixels each
export const lossyAt = u => ({ merge: ss(0.12, 0.34, u), spread: ss(0.5, 0.7, u), show: gb(u, 0, 0.05, 0.92, 0.99) });

// ---------- 2.3 correlation is not causation (hypothetical beach town, 24 days) ----------
let seed = 20261102; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const CORR = { n: 24, hot: 27 };
CORR.days = Array.from({ length: CORR.n }, () => { const T = Math.round(14 + 20 * rand());
  return { T, sales: Math.round(30 + 9 * (T - 14) + (rand() - 0.5) * 50), burns: Math.max(0, Math.round(1 + 0.55 * (T - 14) + (rand() - 0.5) * 5)) }; });
{ const d = CORR.days, n = d.length, mx = d.reduce((a, p) => a + p.sales, 0) / n, my = d.reduce((a, p) => a + p.burns, 0) / n;
  let sxy = 0, sxx = 0, syy = 0; for (const p of d) { sxy += (p.sales - mx) * (p.burns - my); sxx += (p.sales - mx) ** 2; syy += (p.burns - my) ** 2; }
  Object.assign(CORR, { mx, my, slope: sxy / sxx, r: sxy / Math.sqrt(sxx * syy), hotN: d.filter(p => p.T >= CORR.hot).length }); }
CORR.line = x => CORR.my + CORR.slope * (x - CORR.mx);
// how many days are plotted, the trend line's growth
export const corrAt = u => ({ k: Math.min(CORR.n, Math.floor(ss(0.04, 0.55, u) * CORR.n + 1e-9)), line: ss(0.6, 0.74, u), show: gb(u, 0, 0.03, 0.93, 1) });

// ---------- 2.3 metadata: data about data (a hypothetical photo) ----------
export const IMG = ['........', '..RRRR..', '.RRRRRR.', '.RRRRRR.', '..RRRR..', 'BBBBBBBB', 'B.BB.B.B', 'BBBBBBBB'];
export const META = { w: 8, h: 8, bpp: 3, file: 'beach.png', date: "14 Juni", tags0: "pantai, matahari terbenam", tags1: 'beach' };
META.bytes = META.w * META.h * META.bpp;
// the tag line is edited (struck, then rewritten); the pixels are never touched
export const metaAt = u => ({ edit: gb(u, 0.25, 0.4, 0.86, 0.98) });

// ---------- 2.3 cleaning: an open-field sign-up form (hypothetical) ----------
export const CLEAN = { rows: [["Boston", '16'], ['boston', '17'], ['NYC', '15'], ["New York", '16'], ["new york", ''], ['BOSTON', '−4'], ['NY', '17'], ["Boston", '16']] };
export const CANON = c => /^(new york|nyc|ny)$/i.test(c) ? "New York" : /^boston$/i.test(c) ? "Boston" : c;
CLEAN.flag = ([, a]) => a === '' ? 'missing' : !/^\d+$/.test(a) ? 'invalid' : '';
CLEAN.before = new Set(CLEAN.rows.map(r => r[0])).size; CLEAN.after = new Set(CLEAN.rows.map(r => CANON(r[0]))).size;
CLEAN.changed = CLEAN.rows.filter(r => CANON(r[0]) !== r[0]).length; CLEAN.flagged = CLEAN.rows.filter(r => CLEAN.flag(r)).length;
// the cleaning sweep: rows done so far (fractional)
export const cleanAt = u => ({ done: ss(0.08, 0.66, u) * CLEAN.rows.length, show: gb(u, 0, 0.03, 0.94, 1) });

// ---------- 2.3 bias: a poll that only reaches part of the population (hypothetical) ----------
export const BIAS = { cols: 20, rows: 10, reach: 8, max: 60 };
{ let s2 = 7; const r2 = () => (s2 = s2 * 16807 % 2147483647) / 2147483647;
  BIAS.dots = []; for (let r = 0; r < BIAS.rows; r++) for (let c = 0; c < BIAS.cols; c++) BIAS.dots.push({ c, r, red: r2() < (c < BIAS.reach ? 0.85 : 0.22) });
  const reach = BIAS.dots.map((d, i) => i).filter(i => BIAS.dots[i].c < BIAS.reach);
  for (let i = reach.length - 1; i > 0; i--) { const j = Math.floor(r2() * (i + 1)); [reach[i], reach[j]] = [reach[j], reach[i]]; }
  BIAS.order = reach.slice(0, BIAS.max); }
BIAS.pop = BIAS.dots.filter(d => d.red).length / BIAS.dots.length;
export const biasShare = n => n ? BIAS.order.slice(0, n).filter(i => BIAS.dots[i].red).length / n : 0;
export const biasAt = u => ({ n: Math.min(BIAS.max, Math.floor(ss(0.05, 0.72, u) * BIAS.max + 1e-9)), show: gb(u, 0, 0.03, 0.93, 1) });

// ---------- 2.4 a program that filters: keep the positive numbers ----------
export const FILTER = { data: [4, -2, 7, 0, -5, 3] };
export const FILTER_CODE = [
  `data ← [${FILTER.data.join(', ')}]`,
  "positives ← []",
  "FOR EACH n IN data",
  '{',
  '   IF(n > 0)',
  '   {',
  '      APPEND(positives, n)',
  '   }',
  '}',
];
export const filterRun = data => data.filter(n => n > 0);
FILTER.out = filterRun(FILTER.data);
export const DOUBLE_CODE = ["FOR EACH n IN data", '{', '   APPEND(doubled, 2 * n)', '}'];
FILTER.doubled = FILTER.data.map(n => 2 * n);
// the run, step by step: which line, which item (index into data), and whether this step appends
{ const S = [{ line: 0, dur: 0.8, i: -1 }, { line: 1, dur: 0.8, i: -1 },
    ...FILTER.data.flatMap((n, i) => [{ line: 2, dur: 0.6, i }, { line: 4, dur: 0.7, i }, ...(n > 0 ? [{ line: 6, dur: 0.9, i, app: true }] : [])])];
  S.push({ line: -1, dur: RUN.filter - S.reduce((a, s) => a + s.dur, 0), i: -1 });
  FILTER.run = stepper(S); }
export function filterAt(u) {
  const { k, step, p } = FILTER.run.at(u * RUN.filter), S = FILTER.run.steps;
  const n = S.slice(0, k).filter(s => s.app).length + (step.app && p > 0.85 ? 1 : 0);
  return { line: step.line, i: step.i, p, app: !!step.app, n, fade: ss(0.94, 0.995, u) };
}

// ---------- 2.4 a program that combines: total and most, while the chart forms (hypothetical club sign-ups) ----------
export const CHART = { weeks: [12, 18, 9, 22, 15, 20] };
export const CHART_CODE = [
  "total ← 0",
  "most ← signups[1]",
  "FOR EACH n IN signups",
  '{',
  "   total ← total + n",
  '   IF(n > most)',
  '   {',
  "      most ← n",
  '   }',
  '}',
  'DISPLAY(total)',
  'DISPLAY(most)',
];
export const chartRun = w => { let total = 0, most = w[0]; for (const n of w) { total += n; if (n > most) most = n; } return { total, most }; };
Object.assign(CHART, chartRun(CHART.weeks));
CHART.mean = CHART.total / CHART.weeks.length;
{ const S = [{ line: 0, dur: 0.7, i: -1 }, { line: 1, dur: 0.7, i: -1 }];
  CHART.weeks.reduce((most, n, i) => { S.push({ line: 2, dur: 0.5, i }, { line: 4, dur: 0.8, i, add: true }, { line: 5, dur: 0.6, i }); if (n > most) { S.push({ line: 7, dur: 0.7, i, best: true }); return n; } return most; }, CHART.weeks[0]);
  S.push({ line: 10, dur: 0.8, i: -1 }, { line: 11, dur: 0.8, i: -1 });
  const used = S.reduce((a, s) => a + s.dur, 0); S.push({ line: -1, dur: RUN.chart - used, i: -1 });
  CHART.run = stepper(S); }
// bars grown so far (fractional for the one rising), the running total, the index of the most so far
export function chartAt(u) {
  const { k, step, p } = CHART.run.at(u * RUN.chart), S = CHART.run.steps;
  let added = 0, total = 0, best = 0;
  for (let j = 0; j < k; j++) { if (S[j].add) { added++; total += CHART.weeks[S[j].i]; } if (S[j].best) best = S[j].i; }
  const grow = step.add ? smooth(p / 0.8) : 0;
  if (step.add && p > 0.8) total += CHART.weeks[step.i];
  if (step.best && p > 0.6) best = step.i;
  return { line: step.line, i: step.i, bars: added + grow, total, best, shown: k >= S.length - 3, fade: ss(0.95, 0.995, u) };
}

// ---------- helpers the pages and questions share ----------
export const bitsFor = N => Math.ceil(Math.log2(N));             // the fewest bits giving N things a pattern each
export const CMP = { a: '01101100', b: '01011111' };             // two bytes to compare
CMP.at = [...CMP.a].findIndex((c, i) => c !== CMP.b[i]);
