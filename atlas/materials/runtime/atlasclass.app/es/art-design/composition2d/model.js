// Composition and space: every number the pages quote and the figure draws. The formats are the standard ones (the 36 × 24 mm
// film frame, the 8 × 10 in print, HD video's 16:9, ISO A paper's 1:√2); the golden ratio is exact, φ = (1 + √5)/2.
// Everything else (the field to crop, the layouts, the visual-weight rule of thumb, the eye path, the depth cues, the
// perspective boxes, the thumbnails) is a made-up illustration of the idea, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
const TAU = 2 * Math.PI;
// smooth back and forth between a and b, once per period p
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(TAU * c / p));
export const RUN = { thirds: 20, format: 20, crop: 16, golden: 16, grid: 18, weight: 12, path: 15, negative: 12, depth: 20, onept: 16, twopt: 16, fore: 12, view: 18, thumbs: 18 };
export const STILL = { thirds: 6, format: 5, crop: 10, golden: 5, grid: 8, weight: 0, path: 1, negative: 6, depth: 15, onept: 10, twopt: 7, fore: 0, view: 8, thumbs: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, how far through it, and the ease into the next (in its last part)
export const cycle = (s, key, n, hold = 0.72) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1), u = (c - k * d) / d; return { k, u, next: (k + 1) % n, go: smooth(hold, 1, u) }; };
export const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- 4.1 the picture plane and its format: five standard shapes, each drawn with the same area ----------
export const FORMATS = [
  { key: 'square', name: "Cuadrado", w: 1, h: 1, where: "un lienzo cuadrado o un cuadrado para redes sociales" },
  { key: 'film', name: "3:2 horizontal", w: 3, h: 2, where: "el cuadro de 36 × 24 mm de la película de 35 mm" },
  { key: 'print', name: "4:5 vertical", w: 4, h: 5, where: "una impresión de 8 × 10 in, puesta de pie" },
  { key: 'video', name: "16:9 panorámico", w: 16, h: 9, where: "video HD y la mayoría de las pantallas" },
  { key: 'iso', name: "1:√2 vertical", w: 1, h: Math.SQRT2, where: "papel ISO A: el A4 mide 210 × 297 mm" },
];
export const ratioOf = F => F.w / F.h;
export const FMT_AREA = 48;                        // the figure's units²: the same area in every format
export const sizeOf = F => ({ w: Math.sqrt(FMT_AREA * ratioOf(F)), h: Math.sqrt(FMT_AREA / ratioOf(F)) });

// ---------- 4.2 cropping: one field, four frames (field units; the field is 16 × 10, centred on 0) ----------
export const FIELD = { w: 16, h: 10 };
export const SUBJ = { x: 2.5, y: 0.8, r: 1.2 };     // the subject, a disc
export const CROPS = [
  { name: "todo el campo", x: 0, y: 0, w: 16, h: 10, note: "todo incluido: el sujeto es una forma entre muchas" },
  { name: "un recorte cerrado", x: 2.5, y: 0.8, w: 4, h: 4, note: "el sujeto llena el cuadro: no hay duda de qué trata" },
  { name: "un recorte 4:5, sujeto sobre un tercio", x: 1.5, y: -0.45, w: 6, h: 7.5, note: "el sujeto queda a dos tercios del ancho y a dos tercios de la altura" },
  { name: "un recorte que atraviesa al sujeto", x: -1.5, y: 0.8, w: 8, h: 5, note: "el borde corta al sujeto por la mitad: tensión, o un error" },
];
// the share of a crop the subject's disc fills (it is either wholly inside, or halved by the right edge)
export const subjShare = C => { const a = Math.PI * SUBJ.r ** 2, cut = Math.abs(C.x + C.w / 2 - SUBJ.x) < 1e-9; return (cut ? a / 2 : a) / (C.w * C.h); };

// ---------- 4.3 the rule of thirds: a 3:2 picture plane, its grid and a focal point visiting places ----------
export const PLANE = { w: 12, h: 8 };
export const FOCAL = [
  { at: [1 / 2, 1 / 2], name: "el centro", note: "quieto y formal; el horizonte parte el plano por la mitad" },
  { at: [1 / 3, 2 / 3], name: "el punto de poder superior izquierdo", note: "descentrado: el espacio a su alrededor empieza a trabajar" },
  { at: [2 / 3, 2 / 3], name: "el punto de poder superior derecho", note: "el horizonte baja al tercio inferior" },
  { at: [2 / 3, 1 / 3], name: "el punto de poder inferior derecho", note: "el horizonte sube al tercio superior: más terreno" },
  { at: [1 / 3, 1 / 3], name: "el punto de poder inferior izquierdo", note: "cualquiera de los cuatro funciona; la elección es del artista" },
];
// the horizon follows the focal point: through the middle with it, else on the third the focal point is not on
export const horizonOf = p => p.at[1] === 1 / 2 ? 1 / 2 : p.at[1] > 1 / 2 ? 1 / 3 : 2 / 3;

// ---------- 4.4 the golden ratio ----------
export const PHI = (1 + Math.sqrt(5)) / 2;          // 1.6180339887…
export const GOLD = { h: 6, n: 8 };                 // the rectangle's short side; how many squares the figure cuts off
// cut a square off one end of a golden rectangle and the piece left is golden again; going round left, top, right, bottom
export const SQUARES = (() => {
  let x = 0, y = 0, w = PHI * GOLD.h, h = GOLD.h; const out = [];
  for (let i = 0; i < GOLD.n; i++) {
    const s = Math.min(w, h), side = i % 4;
    if (side === 0) { out.push({ x, y, s }); x += s; w -= s; }
    else if (side === 1) { out.push({ x, y: y + h - s, s }); h -= s; }
    else if (side === 2) { out.push({ x: x + w - s, y, s }); w -= s; }
    else { out.push({ x, y, s }); y += s; h -= s; }
    out[i].rest = { x, y, w, h };
  }
  return out;
})();
export const FIB = [1, 1, 2, 3, 5, 8, 13, 21];
export const GOLDEN_CUT = 1 / PHI;                  // the golden section: 0.618 of the way across (0.382 from the other end)

// ---------- 4.5 a layout grid: a letter page in inches, four columns and five rows ----------
export const PAGE = { w: 8.5, h: 11, m: 0.75, cols: 4, rows: 5, gut: 0.5 };
export const LIVE = { w: PAGE.w - 2 * PAGE.m, h: PAGE.h - 2 * PAGE.m };
export const COL = (LIVE.w - (PAGE.cols - 1) * PAGE.gut) / PAGE.cols;      // 1.375 in
export const ROW = (LIVE.h - (PAGE.rows - 1) * PAGE.gut) / PAGE.rows;      // 1.5 in
export const spanW = n => n * COL + (n - 1) * PAGE.gut;
export const spanH = n => n * ROW + (n - 1) * PAGE.gut;
// blocks as [first column, columns spanned, first row from the top, rows spanned]
export const BLOCKS = ['head', 'img', 't1', 't2', 't3', 't4'];
export const LAYOUTS = [
  { name: "imagen a todo lo ancho", head: [0, 4, 0, 1], img: [0, 4, 1, 2], t1: [0, 1, 3, 2], t2: [1, 1, 3, 2], t3: [2, 1, 3, 2], t4: [3, 1, 3, 2] },
  { name: "imagen en dos columnas, con el texto al lado", head: [0, 4, 0, 1], img: [0, 2, 1, 3], t1: [2, 1, 1, 4], t2: [3, 1, 1, 4], t3: [0, 1, 4, 1], t4: [1, 1, 4, 1] },
  { name: "imagen en tres columnas, con el título en la primera", head: [0, 1, 0, 2], img: [1, 3, 0, 3], t1: [0, 1, 2, 3], t2: [1, 1, 3, 2], t3: [2, 1, 3, 2], t4: [3, 1, 3, 2] },
];
// a block's rectangle on the page, inches from the page's left and top edges
export const rectOf = ([c, cs, r, rs]) => ({ x: PAGE.m + c * (COL + PAGE.gut), y: PAGE.m + r * (ROW + PAGE.gut), w: spanW(cs), h: spanH(rs) });

// ---------- 4.6 visual weight: a hypothetical rule of thumb, weight = area × value factor, turning about the center ----------
export const VW = { light: 1, dark: 3 };            // value factors: a dark shape counts three times a light one of the same size
export const LEFT = { side: 3, value: VW.light, d: 2.5 }, RIGHT = { side: 1.5, value: VW.dark, d: [1, 5] };
export const weightOf = S => S.side ** 2 * S.value;
export const MOM_L = weightOf(LEFT) * LEFT.d;                      // 22.5
export const D_EVEN = MOM_L / weightOf(RIGHT);                     // 3.33: where the small dark square balances the big light one
export const dAt = c => sweep(c, RIGHT.d[0], RIGHT.d[1], RUN.weight);
export const TILT_MAX = 6;                                          // degrees, the figure's
export const tiltAt = d => TILT_MAX * Math.tanh((weightOf(RIGHT) * d - MOM_L) / 8);
STILL.weight = RUN.weight * Math.acos(1 - 2 * (D_EVEN - RIGHT.d[0]) / (RIGHT.d[1] - RIGHT.d[0])) / TAU;   // the balanced moment

// ---------- 4.7 the eye path: stops in the order a viewer is likely to take them (hypothetical) ----------
export const STOPS = [
  { at: [0.68, 0.62], name: "el punto focal", why: "el contraste más fuerte: la única forma roja, sobre un fondo pálido" },
  { at: [0.32, 0.26], name: "por la diagonal", why: "una línea diagonal se aleja del punto focal y sigue adelante" },
  { at: [0.17, 0.6], name: "por la barra oscura", why: "un borde oscuro y alto cerca del margen devuelve la mirada hacia adentro" },
  { at: [0.44, 0.83], name: "a lo largo de la fila", why: "tres formas repetidas llevan la mirada a lo largo de la parte superior" },
];
export const pathAt = c => { const n = STOPS.length, x = frac(c / RUN.path) * n, k = Math.floor(x), u = x - k; return { k, move: smooth(0.45, 1, u), next: (k + 1) % n }; };

// ---------- 4.8 negative space: four dark squares in the corners of a 10 × 10 plane; the gap between them is a cross ----------
export const NEG = { side: 10, gap: [1.5, 3.5] };
export const gapAt = c => sweep(c, NEG.gap[0], NEG.gap[1], RUN.negative);
export const squareOf = g => (NEG.side - g) / 2;
export const posShare = g => 4 * squareOf(g) ** 2 / NEG.side ** 2;   // the share of the plane the squares cover
export const crossAt = u => smooth(0.4, 0.5, u) * (1 - smooth(0.85, 0.95, u));

// ---------- 4.9–4.10 the depth cues, added one at a time to five identical shapes ----------
export const DEPTH = { n: 5, shrink: 0.72, haze: 0.75 };            // each shape 0.72 the size of the one before; the farthest 75% faded
export const CUES = [
  { key: 'overlap', name: 'overlap', at: [0.12, 0.22] },
  { key: 'size', name: "tamaño relativo", at: [0.3, 0.4] },
  { key: 'place', name: "ubicación vertical", at: [0.48, 0.58] },
  { key: 'air', name: "perspectiva atmosférica", at: [0.66, 0.76] },
];
export const cuesAt = u => Object.fromEntries(CUES.map(q => [q.key, smooth(q.at[0], q.at[1], u) * (1 - smooth(0.9, 0.98, u))]));
export const scaleOf = i => DEPTH.shrink ** i;
export const hazeOf = i => DEPTH.haze * i / (DEPTH.n - 1);

// ---------- 4.11 one-point perspective: a box drawn against one vanishing point on the horizon ----------
export const ONE = { w: 14, h: 9, hz: 5, box: [3, 2], k: 0.55, orbit: [4.2, 2.6] };   // sheet; horizon height; front face; back face scale toward the VP
export const oneAt = c => { const a = TAU * c / RUN.onept; return { x: ONE.orbit[0] * Math.cos(a), y: ONE.hz + ONE.orbit[1] * Math.sin(a) }; };
// what of a box shows, from where its front face sits against the eye level and the vanishing point
export const showsOf = (x, y, w, h, hz, vx = 0) => ({
  top: y + h / 2 < hz, bottom: y - h / 2 > hz, right: x + w / 2 < vx, left: x - w / 2 > vx,
});

// ---------- 4.11 two-point perspective: a box turned to us on a corner, two vanishing points ----------
export const TWO = { w: 16, h: 9, hz: 5, vp: 7.5, edge: 2.6, t: 0.32 };       // horizon height; VPs at ±7.5; the leading edge's height; how far back the sides run
export const twoAt = c => { const a = TAU * c / RUN.twopt; return { x: 3 * Math.sin(a), y: TWO.hz - TWO.edge / 2 + 2.6 * Math.cos(a) }; };

// ---------- 4.12 foreshortening: a card tipped back from the picture plane ----------
export const CARD = { h: 6, w: 3, r: 1.1, tilt: [0, 75] };      // degrees
export const tiltOf = c => sweep(c, CARD.tilt[0], CARD.tilt[1], RUN.fore);
export const shortOf = deg => Math.cos(deg * Math.PI / 180);    // drawn length ÷ true length, in parallel projection
STILL.fore = RUN.fore * Math.acos(1 - 2 * 60 / CARD.tilt[1]) / TAU;   // held at a 60° tilt, drawn half as long

// ---------- 4.13 viewpoint: one block seen from three eye heights (meters) ----------
export const BLOCK = { w: 2, h: 4, d: 2, turn: 30, R: 6 };     // the block; turned 30°; the eye stays 6 m from its center
export const VIEWS = [
  { key: 'worm', name: "vista de gusano", eye: 0.3, note: "desde cerca del suelo: el bloque se alza, el horizonte baja" },
  { key: 'level', name: "a la altura de los ojos", eye: 1.6, note: "el ojo de un adulto de pie: el horizonte cruza el bloque a 1.6 m" },
  { key: 'bird', name: "vista de pájaro", eye: 5.2, note: "desde arriba: se ve la parte superior y el horizonte sube" },
];
export const IMG_F = 6.5;                                        // the drawing's focal length, in figure units
export const viewAt = s => { const q = cycle(s, 'view', VIEWS.length, 0.6); return { ...q, eye: lerp(VIEWS[q.k].eye, VIEWS[q.next].eye, q.go) }; };

// ---------- 4.14 thumbnails: six small plans for one picture (hypothetical) ----------
// in each: the subject disc [x, y] (fractions of a 3:2 frame), the horizon height, and a dark bar's x
export const THUMBS = [
  { name: "centrado, horizonte en medio", disc: [0.5, 0.5], hz: 0.5, bar: 0.18 },
  { name: "sujeto en el tercio derecho, horizonte bajo", disc: [0.67, 0.6], hz: 0.33, bar: 0.2 },
  { name: "sujeto abajo a la izquierda, horizonte alto", disc: [0.3, 0.32], hz: 0.7, bar: 0.82 },
  { name: "cerrado: el sujeto aprieta el cuadro", disc: [0.55, 0.5], hz: 0.4, bar: 0.1, big: true },
  { name: "sujeto pequeño, amplio espacio negativo", disc: [0.78, 0.72], hz: 0.25, bar: 0.12, small: true },
  { name: "barra y sujeto emparejados en los tercios", disc: [0.67, 0.67], hz: 0.33, bar: 0.33 },
];
export const thumbAt = s => cycle(s, 'thumbs', THUMBS.length, 0.7);
