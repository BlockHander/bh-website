// Color: every number the pages quote and the figure draws. The wheel is the painter's twelve-hue wheel (primaries
// red, yellow, blue); the mixing rules are the physics of light and ink (RGB adds toward white, CMY subtracts toward
// black). Josef Albers, Interaction of Color, 1963. Every hue is drawn in its own color (engine/colors.js HUES: this
// chapter's subject is colour), and lights and inks really add and multiply. Lightness (L*, 0 black to 100 white,
// CIELAB) is computed here from the palette's own shades as they face the reader, so "red and blue have the same
// value" is a measurement of this figure, not a claim about every red. Everything else (the palettes, the gamut
// outlines) is a made-up illustration, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
import { PALETTE } from '../engine/parts.js';
import '../engine/colors.js';                           // adds the wheel's hues (HUES) to PALETTE

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const sweep = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);
export const RUN = { dims: 24, wheel: 18, far: 18, near: 12, tts: 15, mix: 16, temp: 12, albers: 12, grey: 16, emph: 18, gamut: 16 };
export const STILL = { dims: 4.8, wheel: 8, far: 3, near: 3, tts: 3, mix: 6, temp: 4.8, albers: 6, grey: 4, emph: 3, gamut: 1.6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- lightness: the palette's shades as a face turned to the reader shows them ----------
// parts.js shades a face by how it faces a light at (−0.55, 0, 0.83): a face square to the reader sits 0.917 of the
// way from its dark shade to its light one. Films (transparent tiles) blend over what is under them.
const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
export const SIDE = 0.917;
export const face = pal => { const [, l, d] = PALETTE[pal].map(hex); return d.map((x, i) => x + (l[i] - x) * SIDE); };
export const lin = c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
export const Lstar = rgb => { const Y = 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]); return Y > 216 / 24389 ? 116 * Math.cbrt(Y) - 16 : Y * 24389 / 27; };
// layers: [[pal, opacity], …], the first opaque, each later one a film over the ones before
// (the renderer blends in linear light, so films mix there; Lstar takes sRGB, hence the round trip)
const enc = c => c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
export const mixL = layers => Lstar(layers.slice(1).reduce((c, [p, o]) => { const f = face(p).map(lin); return c.map((x, i) => x + (f[i] - x) * o); }, face(layers[0][0]).map(lin)).map(enc));
// the ink film over white paper that gives lightness L: the grey a greyscale photo of it would show
export const inkFor = L => { let a = 0, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (mixL([['paper', 1], ['ink', m]]) > L) a = m; else b = m; } return (a + b) / 2; };

// ---------- 3.1 the value scale: nine steps, an ink film over white, from near-black (1) to white (9) ----------
// the steps are even in lightness: step k is the ink film that gives its share of the way from ink to white
export const STEPS = 9;
const L_INK = mixL([['ink', 1]]), L_WHITE = mixL([['paper', 1]]);
const STEP_INK = Array.from({ length: STEPS }, (_, i) => inkFor(L_INK + (L_WHITE - L_INK) * i / (STEPS - 1)));
export const stepInk = k => STEP_INK[k - 1];
export const STEP_L = STEP_INK.map(o => mixL([['paper', 1], ['ink', o]]));
// where a lightness falls on the scale, as a fractional step
export const stepAt = L => { for (let i = 1; i < STEPS; i++) if (L <= STEP_L[i]) return i + (L - STEP_L[i - 1]) / (STEP_L[i] - STEP_L[i - 1]); return STEPS; };
export const L = { red: mixL([['red', 1]]), blue: mixL([['blue', 1]]), grey: mixL([['dark', 1]]), violet: mixL([['violet', 1]]), paper: mixL([['paper', 1]]), ink: mixL([['ink', 1]]) };

// ---------- the painter's wheel: twelve hues, yellow at the top, clockwise ----------
export const HUES = [
  { name: 'yellow', order: 0 }, { name: "amarelo-alaranjado", order: 2 }, { name: "laranja", order: 1 }, { name: "vermelho-alaranjado", order: 2 },
  { name: 'red', order: 0 }, { name: "vermelho-violeta", order: 2 }, { name: "violeta", order: 1 }, { name: "azul-violeta", order: 2 },
  { name: 'blue', order: 0 }, { name: "azul-esverdeado", order: 2 }, { name: "verde", order: 1 }, { name: "amarelo-esverdeado", order: 2 },
];
export const N = HUES.length, RED = 4, BLUE = 8;
export const ORDERS = ['primary', 'secondary', 'tertiary'];
export const angleOf = i => Math.PI / 2 - i * 2 * Math.PI / N;
export const at = i => ((i % N) + N) % N;
export const hue = i => HUES[at(i)].name;
// what each hue is mixed from: a secondary from the primaries two steps either side; a tertiary from its neighbors
export const parents = i => HUES[at(i)].order === 1 ? [at(i - 2), at(i + 2)] : HUES[at(i)].order === 2 ? [at(i - 1), at(i + 1)] : [];
export const complement = i => at(i + N / 2);
export const ofOrder = o => HUES.flatMap((h, i) => h.order === o ? [i] : []);
export const wheelU = u => smooth(0.02, 0.2, u) * (1 - smooth(0.82, 0.98, u));   // how far the order's segments lift

// ---------- 3.3 relationships: positions on the wheel, all keyed on red ----------
export const SCHEMES = [
  { key: 'comp', name: "Complementar", at: [RED, complement(RED)], text: "opostos um ao outro: o contraste de matiz mais forte" },
  { key: 'split', name: "Complementar dividido", at: [RED, at(complement(RED) - 1), at(complement(RED) + 1)], text: "um matiz e os dois vizinhos do seu complementar" },
  { key: 'triad', name: "Triádico", at: [RED, at(RED + N / 3), at(RED - N / 3)], text: "três matizes igualmente espaçados, a 120° um do outro" },
  { key: 'analog', name: "Análogo", at: [at(RED - 1), RED, at(RED + 1)], text: "vizinhos no círculo: próximos e calmos" },
  { key: 'mono', name: "Monocromático", at: [RED], text: "um matiz, com seus tons claros, tons escuros e tons acinzentados" },
];
export const FAR = [0, 1, 2], NEAR = [3, 4];
export const steps = (a, b) => Math.min(at(a - b), at(b - a));      // steps apart around the wheel
export const DEG = 360 / N;
export const schemeOf = (s, near) => { const list = near ? NEAR : FAR, c = cycle(s, near ? 'near' : 'far', list.length); return { ...SCHEMES[list[c.k]], u: c.u }; };
// the monochromatic ladder: red with white, then pure, then grey and black films
export const MONO = [['paper', 0.55, 'tint'], ['paper', 0.3, 'tint'], ['red', 0, 'pure'], ['dark', 0.45, 'tone'], ['ink', 0.35, 'shade'], ['ink', 0.6, 'shade']];

// ---------- 3.4 tints, shades and tones: red with white, black or grey added in steps ----------
export const MIXES = [
  { key: 'tints', name: "Tons claros", film: 'paper', adds: 'white', does: "mais claros e suaves: valor sobe, intensidade cai" },
  { key: 'shades', name: "Tons escuros", film: 'ink', adds: 'black', does: "mais escuros: valor cai" },
  { key: 'tones', name: "Tons acinzentados", film: 'dark', adds: 'grey', does: "mais opacos: intensidade cai, valor quase o mesmo" },
];
export const AMOUNTS = [0, 0.2, 0.4, 0.6, 0.8];
export const MIX_L = MIXES.map(m => AMOUNTS.map(a => mixL([['red', 1], [m.film, a]])));
export const ttsAt = s => { const c = cycle(s, 'tts', MIXES.length); return { row: c.k, j: Math.min(Math.floor(smooth(0.05, 0.85, c.u) * AMOUNTS.length), AMOUNTS.length - 1), u: c.u }; };

// ---------- 3.1 the three dimensions, changed one at a time ----------
// hue: red → blue around the wheel and back; saturation: blue → grey → blue; value: red lighter, darker, back
export const DIMS = { film: 0.6 };
// the swatch's hue films, red round to blue; at position pos two neighbors crossfade, film k under film k + 1, with
// opacities chosen so the tile is exactly sat × (the two hues blended) + (1 − sat) × its grey
export const DIM_HUES = Array.from({ length: BLUE - RED + 1 }, (_, j) => hue(RED + j));
export const hueFilms = (pos, sat) => {
  const k = Math.min(Math.floor(pos - RED), DIM_HUES.length - 2), t = pos - RED - k, a1 = t * sat, a0 = a1 < 1 ? sat * (1 - t) / (1 - a1) : 0;
  return DIM_HUES.map((_, j) => j === k ? a0 : j === k + 1 ? a1 : 0);
};
export const dimsAt = u => {
  const h = smooth(0.04, 0.18, u) - smooth(0.56, 0.7, u), sat = 1 - smooth(0.24, 0.34, u) + smooth(0.42, 0.52, u);
  const val = smooth(0.74, 0.79, u) - 2 * smooth(0.82, 0.88, u) + smooth(0.91, 0.96, u);
  const tint = Math.max(val, 0) * DIMS.film, shade = Math.max(-val, 0) * DIMS.film;
  const pos = RED + (BLUE - RED) * h, films = hueFilms(pos, sat);
  const Lv = mixL([['dark', 1], ...DIM_HUES.map((n, j) => [n, films[j]]), ['paper', tint], ['ink', shade]]);
  // the saturation strip: the current pure hue, and the grey (an ink film over white) of the same lightness
  const hueL = mixL([['dark', 1], ...DIM_HUES.map((n, j) => [n, hueFilms(pos, 1)[j]])]), greyInk = inkFor(hueL);
  return { h, sat, val, films, hueL, greyInk, tint, shade, L: Lv, step: stepAt(Lv), pos, name: hue(Math.round(pos)), phase: dimsPhase(u) };
};
export const dimsPhase = u => u < 0.21 ? 'hue' : u < 0.54 ? 'saturation' : u < 0.72 ? 'hue' : 'value';

// ---------- 3.5 mixing: three lights on black, three inks on white ----------
export const MIX = { r: 1.55, far: 2.6, near: 1.1 };
export const mixD = u => lerp(MIX.far, MIX.near, smooth(0.08, 0.38, u) * (1 - smooth(0.68, 0.94, u)));
// pal: the hue each light or ink is drawn in; pairs: what (0,1) (1,2) (2,0) make where they overlap
export const ADD = { names: ['red', 'green', 'blue'], pal: ['screen-red', 'screen-green', 'screen-blue'], pairs: ['yellow', 'cyan', 'magenta'], all: 'white' };
export const SUB = { names: ['cyan', 'magenta', 'yellow'], pal: ['cyan', 'magenta', 'yellow'], pairs: ['blue', 'red', 'green'], all: 'black' };
// overlaps: two discs of radius r at distance d·√3 overlap when it is under 2r; all three when the center is in each
export const pairOn = d => d * Math.sqrt(3) < 2 * MIX.r, allOn = d => d < MIX.r;

// ---------- 3.6 temperature: warm hues seem to come forward, cool ones to fall back ----------
export const TEMP = { depth: 1.8 };
export const tempU = u => smooth(0.1, 0.4, u) * (1 - smooth(0.65, 0.95, u));
export const WARM = ['yellow', 'yellow-orange', 'orange', 'red-orange', 'red'], COOL = ['violet', 'blue-violet', 'blue', 'blue-green', 'green'];

// ---------- 3.7 simultaneous contrast: one grey on a black ground and on a white one ----------
// lightness of the small squares: one grey, or two greys either side of it
export const ALB = { L: 55, delta: 5 };
ALB.same = inkFor(ALB.L);
export const albInk = two => two ? [inkFor(ALB.L - ALB.delta), inkFor(ALB.L + ALB.delta)] : [ALB.same, ALB.same];   // [on black, on white]
export const ALB_L = [albInk(false), albInk(true)].map(p => p.map(o => mixL([['paper', 1], ['ink', o]])));
export const bridgeU = u => smooth(0.3, 0.45, u) * (1 - smooth(0.75, 0.9, u));

// ---------- 3.8 value in color: a palette checked in greyscale (hypothetical palettes) ----------
export const BEFORE = [{ name: 'red', layers: [['red', 1]] }, { name: 'blue', layers: [['blue', 1]] }, { name: 'grey', layers: [['dark', 1]] }];
export const AFTER = [{ name: 'red', layers: [['red', 1]] }, { name: "azul profundo", layers: [['blue', 1], ['ink', 0.55]] }, { name: "azul pálido", layers: [['blue', 1], ['paper', 0.65]] }];
for (const p of [...BEFORE, ...AFTER]) { p.L = mixL(p.layers); p.ink = inkFor(p.L); p.step = stepAt(p.L); }
export const spread = pal => Math.max(...pal.map(p => p.L)) - Math.min(...pal.map(p => p.L));
export const scanU = u => smooth(0.06, 0.4, u) - smooth(0.6, 0.94, u);

// ---------- 3.9 emphasis, unity and mood: nine shapes on a page, one accent ----------
// shapes: [column, row, kind]; the accent visits three of them, one per third of the run
export const SHAPES = [[0, 0, 'sq'], [1, 0, 'disc'], [2, 0, 'bar'], [0, 1, 'disc'], [1, 1, 'sq'], [2, 1, 'disc'], [0, 2, 'bar'], [1, 2, 'disc'], [2, 2, 'sq']];
export const ACCENT = [4, 2, 6];
export const UNITY = [0.85, 0.45, 0.65, 0.3, 0.75, 0.5, 0.6, 0.35, 0.8];   // blue films: one hue, many values

// ---------- 3.10 screen and print: gamuts (schematic, not measured) ----------
// a screen pixel: red, green and blue each set 0–255 (8 bits a channel)
export const LEVELS = 256, COMBOS = LEVELS ** 3;
// in a unit square; RGB a triangle, CMYK a smaller hexagon inside it, the visible colors a horseshoe around both
export const VISIBLE = [[0.17, 0.0], [0.08, 0.12], [0.03, 0.32], [0.02, 0.52], [0.07, 0.72], [0.17, 0.84], [0.29, 0.8], [0.45, 0.64], [0.62, 0.46], [0.78, 0.3], [0.86, 0.22]];
export const RGB = [[0.66, 0.31], [0.29, 0.62], [0.15, 0.07]];
export const CMYK = [[0.44, 0.34], [0.38, 0.42], [0.28, 0.44], [0.23, 0.33], [0.25, 0.22], [0.36, 0.24]];
export const inside = (poly, [x, y]) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
export const nearest = (poly, p) => {
  if (inside(poly, p)) return p;
  let best = null, bd = Infinity;
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.min(Math.max(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy), 0), 1), q = [a[0] + t * dx, a[1] + t * dy], d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d < bd) { bd = d; best = q; } });
  return best;
};
// a screen color wandering on a closed loop inside the RGB triangle, now inside print's range, now beyond it
export const GC = { x: 0.367, y: 0.333, rx: 0.12, ry: 0.07 };
export const gamutDot = u => [GC.x + GC.rx * Math.cos(2 * Math.PI * u), GC.y + GC.ry * Math.sin(2 * Math.PI * u)];
