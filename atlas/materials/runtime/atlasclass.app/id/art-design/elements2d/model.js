// Elements of 2-D design: every number the pages quote and the figure draws. The element and principle lists, the skill
// levels and their meanings are the College Board's (AP Art and Design CED, 2.D.1, and the 2026 rubric terminology). The
// value scale is the usual nine steps, white to black; the tones of the modeled sphere, the pressure of a stroke, the
// layers' opacity and the rest are the figure's own illustrations, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);           // 0 → 1 → 0 over one run, smoothly
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { intro: 12, vocab: 26, point: 12, lines: 16, weight: 12, shape: 12, posneg: 12, layers: 12, form: 12, value: 18, key: 18, texture: 12, space: 12, trans: 12, time: 10 };
export const STILL = { intro: 8.6, vocab: 1, point: 7.5, lines: 7, weight: 4.2, shape: 4.5, posneg: 5.5, layers: 3, form: 1.2, value: 2.4, key: 3, texture: 3.2, space: 3, trans: 3, time: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- 1.1 the vocabulary: the CED's 2-D skills (2.D.1), elements then principles ----------
export const ELEMENTS = [
  { name: 'point', is: "satu posisi tunggal; goresan terkecil" },
  { name: "garis", is: "titik yang bergerak: sebuah jalur, tepi, arah" },
  { name: 'shape', is: "area datar yang berbatas" },
  { name: "bidang", is: "permukaan datar; bidang gambar adalah permukaan karya itu sendiri" },
  { name: "lapisan", is: "bidang-bidang yang ditumpuk satu di atas yang lain" },
  { name: 'form', is: "volume, tersirat pada permukaan datar" },
  { name: 'space', is: "area di sekitar dan di antara benda; kedalaman, nyata atau tersirat" },
  { name: 'texture', is: "kualitas permukaan, dirasakan atau dilihat" },
  { name: "warna", is: "rona, nilai, dan saturasi (Bab 3)" },
  { name: 'value', is: "keterangan atau kegelapan" },
  { name: "opasitas", is: "seberapa banyak sebuah bidang menyembunyikan apa yang ada di belakangnya" },
  { name: "transparansi", is: "seberapa banyak sebuah bidang membiarkan apa yang ada di belakangnya terlihat" },
  { name: 'time', is: "urutan, gerak, dan perubahan" },
];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', 'figure/ground', 'connection', 'juxtaposition', 'hierarchy'];
// the rubric's levels of skill, and what its terminology says each means
export const LEVELS = [
  { name: "rudimenter", means: "baru tumbuh atau belum berkembang" },
  { name: "moderat", means: 'adequate' },
  { name: "baik", means: 'proficient' },
  { name: "mahir", means: "sangat berkembang" },
];
export const PORTFOLIO = { si: 0.6, sw: 0.4, siImages: 15, swWorks: 5 };

// ---------- the opener: a point moves and becomes a line; the line closes into a shape; the shape takes a value ----------
export const INTRO = { point: [0, 0.12], line: [0.12, 0.5], shape: [0.5, 0.62], value: [0.62, 0.78], out: [0.9, 1], valueStep: 6 };
export const introStage = u => u < INTRO.line[0] ? "sebuah titik: satu posisi" : u < INTRO.shape[0] ? "titik bergerak: sebuah garis" : u < INTRO.value[0] ? "garis menutup: sebuah bentuk" : "bentuk mendapat nilai gelap-terang";

// ---------- 1.2 point: alone, in a row, massed ----------
export const ROW_N = 9;                         // points in the row that implies a line
export const STIP = { n: 360, seed: 1963 };     // dots in the stippled square, denser to the right
export const stipShown = u => Math.round(STIP.n * smooth(0.05, 0.75, u) * (1 - smooth(0.92, 1, u)));
export const rowShown = u => Math.round(ROW_N * smooth(0.05, 0.6, u) * (1 - smooth(0.92, 1, u)));
// the lone point's path round its frame (a figure eight that closes on the run), and how close it is to the centre
export const pointAt = u => [1.4 * Math.sin(2 * Math.PI * u), 1.0 * Math.sin(4 * Math.PI * u)];

// ---------- 1.3 kinds of line, drawn one at a time ----------
export const LINES = [
  { key: 'actual', name: "garis nyata", is: "goresan menerus, benar-benar digambar" },
  { key: 'implied', name: "garis tersirat", is: "celah yang ditutup mata: garis putus-putus, tepi yang sejajar, tatapan" },
  { key: 'contour', name: "garis kontur", is: "tepi sebuah bentuk, diikuti perlahan" },
  { key: 'gesture', name: "garis gestur", is: "garis cepat untuk gerak dan pose" },
];

// ---------- 1.3 line weight from pressure (the figure's own numbers), and direction ----------
export const W = { min: 0.04, max: 0.34 };      // half-widths of the stroke, light to full pressure (figure units)
export const pressure = x => 0.15 + 0.85 * Math.sin(Math.PI * x) ** 2 * (0.6 + 0.4 * Math.sin(3 * Math.PI * x) ** 2);
export const weightAt = x => W.min + (W.max - W.min) * pressure(x);
export const penAt = u => smooth(0.05, 0.75, u);                          // how far along the stroke the pen is
export const angleAt = u => 180 * u;                                        // the direction line turns half a turn per run, which closes it
export const dirOf = a => { a = ((a % 180) + 180) % 180; return a < 15 || a > 165 ? 'horizontal' : a > 75 && a < 105 ? 'vertical' : 'diagonal'; };
export const DIR = { horizontal: "tenang, diam", vertical: "tegak, stabil, menjulang", diagonal: "gerak, energi, ketidakstabilan" };
export const QUALITY = ['smooth', 'jagged', 'broken'];

// ---------- 1.4 shape: geometric ↔ organic ----------
export const organicAt = u => sweep(u);                                     // 0 geometric (a square) → 1 organic → 0
export const blob = t => 1 + 0.2 * Math.sin(3 * t + 1) + 0.1 * Math.sin(5 * t + 0.3) + 0.06 * Math.sin(2 * t + 2);
export const square = t => 1 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)));
export const outline = (t, m) => lerp(0.82 * square(t), blob(t), m);

// ---------- 1.4 positive and negative: the positive shape lifts out of its format ----------
export const liftAt = u => smooth(0.12, 0.38, u) * (1 - smooth(0.66, 0.9, u));
export const FORMAT = { w: 9, h: 6 };

// ---------- 1.5 plane and layer: three planes pulled apart, then pressed flat ----------
export const LAYERS = ["bidang belakang", "bidang tengah", "bidang depan"];
export const spreadAt = u => smooth(0.1, 0.4, u) * (1 - smooth(0.6, 0.9, u));

// ---------- 1.6, 1.7 value: nine steps, 1 white to 9 black ----------
export const STEPS = 9;
export const valueOf = step => (step - 1) / (STEPS - 1);                   // 0 white … 1 black
export const stepOf = v => 1 + v * (STEPS - 1);
// the modeled sphere's tones, as steps (an illustration of the usual pattern: the core shadow darker than the reflected light)
export const PARTS = ['highlight', 'light', 'halftone', 'core shadow', 'reflected light', 'cast shadow'];
export const SPHERE = { highlight: 1, light: 2, halftone: 4, 'core shadow': 7, 'reflected light': 5, 'cast shadow': 8 };
export const lightAt = u => 90 + 40 * Math.sin(2 * Math.PI * u);           // degrees: where the light comes from, swinging over the top
// value contrast: a figure of one fixed step on a ground that sweeps the scale
export const CONTRAST = { fig: 5 };
export const groundAt = u => 1 + (STEPS - 1) * sweep(u);                    // a step, 1 → 9 → 1, continuous
// keys: the same sphere and ground in three ranges of value (steps)
export const KEYS = [
  { key: 'high', name: "high key", tones: { ground: 2, highlight: 1, light: 1, halftone: 2, 'core shadow': 4, 'reflected light': 3, 'cast shadow': 4 } },
  { key: 'low', name: "low key", tones: { ground: 8, highlight: 6, light: 7, halftone: 8, 'core shadow': 9, 'reflected light': 8, 'cast shadow': 9 } },
  { key: 'chiaro', name: "chiaroscuro", tones: { ground: 9, highlight: 1, light: 2, halftone: 5, 'core shadow': 9, 'reflected light': 8, 'cast shadow': 9 } },
];
export const rangeOf = k => { const v = Object.values(KEYS[k].tones); return [Math.min(...v), Math.max(...v)]; };
// between keys, the tones blend in the last part of each key's slot
export const keyBlend = u => smooth(0.78, 1, u);

// ---------- 1.8 texture: a fingertip runs across actual, simulated and invented texture ----------
export const TEXTURE = [
  { key: 'actual', name: "tekstur nyata", felt: true, is: "permukaan sungguhan: naik turun di bawah ujung jari" },
  { key: 'simulated', name: "tekstur simulasi", felt: false, is: "digambar agar tampak seperti serat kayu; datar saat diraba" },
  { key: 'invented', name: "tekstur rekaan", felt: false, is: "pola goresan yang meniru apa pun; datar" },
];
export const RIDGES = 9;                        // ridges across the actual texture
export const tipAt = u => sweep(u);              // 0 the left edge of the first panel → 1 the right edge of the last

// ---------- 1.9 space: shallow ↔ deep, with the same three shapes ----------
export const deepAt = u => smooth(0.1, 0.4, u) * (1 - smooth(0.6, 0.9, u));
// shallow: one size, one baseline, one value; deep: smaller, higher, lighter as they recede, the nearest overlapping
export const SPACE = [
  { name: "bentuk dekat", flat: [-3.6, 2.4, 1, 6], deep: [-2.6, 1.7, 1.25, 7] },
  { name: "bentuk tengah", flat: [0, 2.4, 1, 6], deep: [-1.0, 3.0, 0.7, 5] },
  { name: "bentuk jauh", flat: [3.6, 2.4, 1, 6], deep: [1.0, 4.2, 0.4, 3] },
];
export const CUES = ['overlap', 'size', 'placement', 'value'];

// ---------- 1.10 opacity and transparency ----------
export const OP = { max: 1, min: 0.35 };
export const opAt = u => lerp(OP.max, OP.min, smooth(0.1, 0.4, u) * (1 - smooth(0.6, 0.9, u)));
// sheets of the same tinted film, each letting through (1 − a) of what is behind: k overlapping sheets cover 1 − (1 − a)^k
export const FILM = { a: 0.4, n: 3 };
export const cover = k => 1 - (1 - FILM.a) ** k;

// ---------- 1.11 time: a sequence of frames, and implied motion in one ----------
export const FRAMES = 5, GHOSTS = 4, GHOST_DT = 0.06;
export const arcAt = t => [t, 4 * t * (1 - t)];                            // the ball's path in a frame, x 0 → 1, height 0 → 1 → 0
export const MUYBRIDGE = 1878, DUCHAMP = 1912;
