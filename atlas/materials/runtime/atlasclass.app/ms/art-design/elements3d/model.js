// Elements of 3-D design: every number the pages quote and the figure draws. The two lists are the CED's own words
// (AP Art and Design Course and Exam Description, effective Fall 2026, EK 2.D.1 and 2.D.2). The sizes are an invented
// studio maquette (a 20 cm block, 2 cm bars, 6 mm board, 5 mm ridges) and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const RUN = { round: 24, line: 16, plane: 18, form: 16, mass: 16, space: 16, layer: 18, texture: 12, value: 24, opacity: 16, time: 24, sampler: 30 };
export const STILL = { round: 3.5, line: 9, plane: 11.5, form: 8, mass: 5, space: 8, layer: 14, texture: 2.6, value: 2, opacity: 6, time: 9, sampler: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
// a loop starts partway in (PHASE seconds), so a page opened at any moment already shows its idea
export const PHASE = { line: 4, plane: 5, form: 5, space: 6, layer: 9 };
export const U = (s, key) => frac((clk(s, key) + (s.reduced ? 0 : PHASE[key] || 0)) / RUN[key]);
export const pc = x => `${Math.round(100 * x)}%`;

// ---------- the CED's lists (EK 2.D.2 for 3-D, EK 2.D.1 for 2-D), elements before the semicolon, principles after ----------
// as arrays, not split from a sentence: a translated sentence no longer splits on ', ' and '; '
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'volume', 'mass', "ruang ditempati/tidak ditempati", 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', 'connection', 'juxtaposition', 'hierarchy'];
const EL_2D = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const CED_3D = `${ELEMENTS.join(', ')}; ${PRINCIPLES.join(', ')}`;   // the CED's sentence, EK 2.D.2, word for word
export const ADDED = ELEMENTS.filter(e => !EL_2D.includes(e));                         // volume, mass, occupied/unoccupied space

// ---------- opener: a viewer walks once round a work in the round; a second paces in front of a relief ----------
export const viewAz = u => 360 * u;                      // degrees round the form

// ---------- point and line: a wire drawn through space, then taken back from its start ----------
export const LINE = { beads: 9 };
export const lineU = u => ({ head: smooth(0.04, 0.5, u), tail: smooth(0.6, 0.94, u) });

// ---------- plane: a sheet folded along a crease; two slotted planes joined ----------
export const FOLD = { max: 90 };
export const foldDeg = u => FOLD.max * smooth(0.06, 0.38, u) * (1 - smooth(0.86, 0.98, u));
export const slotU = u => smooth(0.42, 0.72, u) * (1 - smooth(0.86, 0.98, u));

// ---------- form and volume: a 20 cm cube, closed and open; the volume each encloses ----------
export const FORM = { side: 20 };                                  // cm
export const FORM_VOL = FORM.side ** 3;                            // 8,000 cm³
export const formFill = u => smooth(0.1, 0.5, u) * (1 - smooth(0.8, 0.95, u));

// ---------- mass: the same 20 cm block, solid or a frame of 2 cm square bars, cut through ----------
export const FRAME = { s: 20, t: 2 };                              // cm
const { s: FS, t: FT } = FRAME;
export const FRAME_VOL = 4 * FT * FT * FS + 8 * FT * FT * (FS - 2 * FT);   // 4 full bars + 8 between them: 832 cm³
export const FRAME_SHARE = FRAME_VOL / FS ** 3;                    // 10.4%
// what the cut at depth z (cm from the front) shows of the frame: the face's ring near a face, four bar ends between
export const frameSection = z => (z < FT || z > FS - FT) ? (FS * FS - (FS - 2 * FT) ** 2) / (FS * FS) : 4 * FT * FT / (FS * FS);
export const CUT_MAX = 15;                                         // the cut sweeps 0 → 15 cm and back
export const cutZ = c => sweep(c, 0, CUT_MAX, RUN.mass);

// ---------- occupied and unoccupied space: a square void opening through a 20 cm block ----------
export const SPACE = { side: 20, depth: 8, wMax: 12 };             // cm
export const voidW = u => SPACE.wMax * smooth(0.08, 0.42, u) * (1 - smooth(0.7, 0.94, u));
export const voidShare = w => (w * w) / (SPACE.side * SPACE.side);

// ---------- layer: twelve 6 mm boards stacked into a dome ----------
export const LAYER = { n: 12, th: 6, r0: 6 };                       // boards, mm each, base radius cm
export const LAYER_R = Array.from({ length: LAYER.n }, (_, i) => +(LAYER.r0 * Math.sqrt(1 - (i / LAYER.n) ** 2)).toFixed(1));   // cm
export const LAYER_H = LAYER.n * LAYER.th;                         // 72 mm
const DROP = 0.055;
export const layerG = (u, i) => smooth(0.04 + DROP * i, 0.1 + DROP * i, u);
export const layerOut = u => smooth(0.88, 0.98, u);
export const layersDown = u => Array.from({ length: LAYER.n }, (_, i) => layerG(u, i)).filter(g => g >= 1).length;

// ---------- texture: eight 5 mm ridges (actual) beside the same ridges painted on (implied) ----------
export const TEX = { ridges: 8, r: 5, trace: 4 };                  // mm; the trace is drawn 4× high
export const TEX_W = TEX.ridges * 2 * TEX.r;                       // each surface is 80 mm wide
export const stylusX = c => sweep(c, 0, 2 * TEX_W, RUN.texture);   // mm along both surfaces
export const texH = x => { if (x >= TEX_W) return 0; const d = (x % (2 * TEX.r)) - TEX.r; return Math.sqrt(Math.max(TEX.r * TEX.r - d * d, 0)); };

// ---------- color and value: two cubes turn under a fixed light; a face's value follows its angle ----------
// the light is the book's own: the shading in engine/parts.js lights a side by its facing to (−0.55, 0, 0.83)
export const LIGHT = [-0.55, 0.83];                                // x, z
const LN = Math.hypot(...LIGHT);
export const faceAz = c => 360 * frac(c / RUN.value);             // degrees the cube has turned
// face A starts facing the viewer (+z); turned by a it faces (sin a, 0, cos a)
export const faceCos = a => { const r = a * Math.PI / 180; return (LIGHT[0] * Math.sin(r) + LIGHT[1] * Math.cos(r)) / LN; };
export const faceValue = a => Math.min(Math.max(faceCos(a) * 0.5 + 0.5, 0), 1);   // 0 its darkest shade, 1 its lightest
export const faceOff = a => Math.round(Math.acos(Math.min(Math.max(faceCos(a), -1), 1)) * 180 / Math.PI);   // degrees from the light

// ---------- opacity and transparency: a box's walls go from opaque to nearly clear ----------
export const OPA = { lo: 0.12 };
export const wallOpacity = c => sweep(c, 1, OPA.lo, RUN.opacity);
export const opaWord = o => o > 0.9 ? "legap: bahagian dalam tersembunyi" : o > 0.35 ? "lut cahaya: bahagian dalam kelihatan samar" : "hampir lut sinar: bahagian dalam jelas";

// ---------- time: a vane that turns (kinetic) and a block of ice that melts (ephemeral) ----------
export const TIME = { vane: 12, melt: 0.85 };                      // seconds per turn; share of the ice that melts
export const iceLeft = u => 1 - TIME.melt * smooth(0.05, 0.8, u) * (1 - smooth(0.86, 0.98, u));

// ---------- summary: the fifteen elements, one at a time ----------
export const SAMPLE_T = RUN.sampler / ELEMENTS.length;            // 2 s each
export const sampleAt = s => Math.floor(clk(s, 'sampler') / SAMPLE_T) % ELEMENTS.length;
