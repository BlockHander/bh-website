// Principles of 2-D design: every number the pages quote and the figure draws. The principles and their kinds are the
// standard design-course ones, named as the CED names them (Skill 2.D.1); the rubric rule is row D of the 2026
// Sustained Investigation scoring guidelines, and the image fields (size in inches) are the CED's. The figure's
// layouts, weights, sizes and portfolios are made-up illustrations, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const RUN = { open: 16, unity: 20, sym: 16, beam: 20, emph: 16, contrast: 16, pattern: 16, rhythm: 8, move: 12, scale: 18, fg: 12, juxt: 16, hier: 16, group: 16, closure: 12, rowd: 16 };
export const STILL = { open: 8, unity: 6, sym: 2, beam: 7, emph: 2, contrast: 2.4, pattern: 11.5, rhythm: 1.4, move: 4.6, scale: 2, fg: 2, juxt: 8, hier: 9, group: 2.4, closure: 4, rowd: 14 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
// a seeded PRNG for the made-up layouts (the same every load)
let seed = 1963;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---------- opener: the same six shapes, scattered and then arranged (frame 8 × 10, origin at its centre) ----------
export const FRAME_O = { w: 8, h: 10 };
// kind, palette, size; where it lies scattered; where it lies arranged; [x, y, turn in degrees]
export const SHAPES_O = [
  { key: 'focal', kind: 'disc', pal: 'red', r: 1.1, scat: [-2.3, -3.6, 0], comp: [1.3, 1.5, 0] },
  { key: 'big', kind: 'tile', pal: 'dark', w: 3.6, h: 2.2, scat: [1.6, 3.2, 24], comp: [-1.4, -2.6, 0] },
  { key: 'mid', kind: 'tile', pal: 'base', w: 2.0, h: 1.3, scat: [-2.0, 1.2, -38], comp: [2.3, -2.2, 0] },
  { key: 's1', kind: 'tile', pal: 'ink', w: 0.7, h: 0.7, scat: [2.6, -1.4, 50], comp: [-2.9, 3.6, 0] },
  { key: 's2', kind: 'tile', pal: 'ink', w: 0.7, h: 0.7, scat: [0.2, -0.6, -15], comp: [-1.9, 3.6, 0] },
  { key: 's3', kind: 'tile', pal: 'ink', w: 0.7, h: 0.7, scat: [-0.6, 4.0, 70], comp: [-0.9, 3.6, 0] },
];
export const openW = u => smooth(0.1, 0.38, u) * (1 - smooth(0.82, 0.98, u));

// ---------- 2.1 unity and variety: a grid of like tiles, some varied (hypothetical thresholds) ----------
export const UNI = { cols: 5, rows: 4, pitch: 1.5, size: 1 };
export const UNI_N = UNI.cols * UNI.rows;
// each tile's variant: a size factor, a turn, a nudge, a value; rank says when it starts to vary
export const UNI_VAR = Array.from({ length: UNI_N }, (_, i) => ({ s: 0.45 + 0.9 * rand(), rot: (rand() - 0.5) * 70, dx: (rand() - 0.5) * 0.8, dy: (rand() - 0.5) * 0.8, dark: i % 3 === 0, rank: 0 }));
{ const order = Array.from({ length: UNI_N }, (_, i) => i).sort((a, b) => UNI_VAR[a].s - UNI_VAR[b].s || a - b); [7, 13, 2, 16, 10].forEach((t, r) => { order.splice(order.indexOf(t), 1); order.splice(r, 0, t); }); order.forEach((t, r) => { UNI_VAR[t].rank = r; }); }
// how far variety has gone: holds at none, at a few, at all, at a few, at none
export const UNI_FEW = 5;
export const uniV = u => (UNI_FEW / UNI_N) * smooth(0.04, 0.16, u) + (1 - UNI_FEW / UNI_N) * smooth(0.4, 0.54, u) - (1 - UNI_FEW / UNI_N) * smooth(0.66, 0.78, u) - (UNI_FEW / UNI_N) * smooth(0.88, 0.98, u);
export const uniA = (u, i) => clamp01(UNI_N * uniV(u) - UNI_VAR[i].rank);
export const uniK = u => UNI_VAR.filter((_, i) => uniA(u, i) > 0.5).length;
export const uniZone = k => k === 0 ? "kesatuan sahaja: kebosanan" : k <= UNI_FEW + 1 ? "kesatuan dengan kepelbagaian" : k < UNI_N - 5 ? "kepelbagaian mengambil alih" : "kepelbagaian sahaja: kekacauan";

// ---------- 2.2 symmetrical and radial balance ----------
export const RADIAL = { n: 8 };                 // repeats around the centre
export const RAD_STEP = 360 / RADIAL.n;          // degrees between repeats; the figure turns one step per run

// ---------- 2.2 asymmetrical balance: visual weight as moments on a beam (weight counted by area alone) ----------
// the big grey block sits left of centre; the small red square slides right; the beam tips until area × distance match
export const BAL = { bw: 1.5, bh: 2, bd: 1, ss: 1, d0: 0.8, d1: 3.6, maxTilt: 8 };
export const BAL_BIG = BAL.bw * BAL.bh, BAL_SMALL = BAL.ss * BAL.ss;
export const BAL_ML = BAL_BIG * BAL.bd;                       // the left moment
export const BAL_D = BAL_ML / BAL_SMALL;                      // where the small square balances it
export const balD = u => lerp(BAL.d0, BAL_D, smooth(0.04, 0.26, u)) + (BAL.d1 - BAL_D) * smooth(0.42, 0.54, u) * (1 - smooth(0.66, 0.76, u)) - (BAL_D - BAL.d0) * smooth(0.86, 0.98, u);
export const balMR = d => BAL_SMALL * d;
export const balTilt = d => BAL.maxTilt * Math.tanh((balMR(d) - BAL_ML) / 1.5);   // degrees, + tips right side down
export const balSay = d => Math.abs(balMR(d) - BAL_ML) < 0.05 ? 'balanced' : balMR(d) > BAL_ML ? "condong ke kanan" : "condong ke kiri";

// ---------- 2.3 emphasis: one dot in a field, made the focal point four ways ----------
export const EMPH = { cols: 7, rows: 5, pitch: 1.2, r: 0.36, focal: 19, grow: 2.2, iso: 3.2 };
export const METHODS = [
  { key: 'color', name: "kontras warna", how: "satu-satunya merah di antara kelabu" },
  { key: 'size', name: "kontras saiz", how: `${EMPH.grow} kali saiz yang lain` },
  { key: 'isolation', name: 'isolation', how: "diasingkan daripada kumpulan" },
  { key: 'convergence', name: 'convergence', how: "garisan menuju kepadanya" },
];

// ---------- 2.4 contrast: one pair of tiles, four kinds of difference ----------
export const CONTRASTS = [
  { key: 'value', name: 'value', low: "dua kelabu cerah", high: "cerah berbanding hampir hitam" },
  { key: 'size', name: 'size', low: "saiz sama", high: "besar berbanding kecil" },
  { key: 'shape', name: 'shape', low: "segi empat sama dan segi empat sama", high: "segi empat sama berbanding bulatan" },
  { key: 'hue', name: 'hue', low: "kelabu dan kelabu", high: "merah berbanding biru" },
];
export const contrastK = cu => smooth(0.15, 0.45, cu) * (1 - smooth(0.8, 0.98, cu));
export const SMALL_C = 0.4;     // the small tile's size, as a share of the large

// ---------- 2.5 repetition and pattern: one motif, a row of it, a grid, a break ----------
export const PAT = { cols: 6, rows: 4, pitch: 1.3, brk: [3, 1] };
export const PAT_N = PAT.cols * PAT.rows;
export const patStage = u => ({ row: 1 + (PAT.cols - 1) * smooth(0.1, 0.32, u), grid: 1 + (PAT.rows - 1) * smooth(0.38, 0.56, u), brk: smooth(0.62, 0.7, u), out: smooth(0.9, 0.99, u) });
export const patSay = u => u < 0.1 ? "satu motif" : u < 0.36 ? `pengulangan: motif berulang-ulang (${PAT.cols} berturut-turut)` : u < 0.62 ? `corak: diulang dalam satu sistem, ${PAT.cols} × ${PAT.rows} = ${PAT_N} unit` : u < 0.9 ? "satu unit diputar: pemecahan corak" : "satu motif";

// ---------- 2.5 rhythm: three rows of bars, a beat running along them ----------
export const RHY = { n: 8, pitch: 1.1, reg: 1.4, alt: [1.9, 0.7], p0: 0.4, dp: 0.25, w: 0.42 };
export const rhyH = (row, i) => row === 0 ? RHY.reg : row === 1 ? RHY.alt[i % 2] : RHY.p0 + RHY.dp * i;
export const RHYTHMS = [
  { key: 'regular', name: 'regular', how: "palang yang sama pada sela yang sama" },
  { key: 'alternating', name: 'alternating', how: "dua palang bergilir: tinggi, rendah, tinggi, rendah" },
  { key: 'progressive', name: 'progressive', how: `setiap palang ${RHY.dp} lebih tinggi daripada yang sebelumnya` },
];
export const BEATS = 2;          // the beat crosses the rows twice per run

// ---------- 2.6 movement: the eye's path through a layout (frame 8 × 10) ----------
export const MOVE = { w: 8, h: 10 };
export const STOPS = [
  { at: [-3.2, -4.2], say: "masuk di bahagian kiri bawah" },
  { at: [-0.6, -1.4], say: "menyusuri pepenjuru" },
  { at: [1.6, 1.4], say: "mendarat pada titik fokus" },
  { at: [-2.2, 3.2], say: "bergerak ke rupa kedua" },
  { at: [2.6, -2.4], say: "jatuh ke rupa ketiga" },
  { at: [1.6, 1.4], say: "dan dibawa kembali ke titik fokus" },
];
export const moveLeg = u => Math.min(Math.floor(u * (STOPS.length - 1)), STOPS.length - 2);

// ---------- 2.7 proportion (heads tall) and scale (size against a viewer, in inches) ----------
export const PROP = { adult: 7.5, child: 4, tall: 4.2 };            // drawing convention: an adult about 7½ heads, a toddler about 4
export const headsAt = u => lerp(PROP.adult, PROP.child, smooth(0.08, 0.3, u) * (1 - smooth(0.42, 0.64, u)));
export const VIEWER = 66;                                            // inches: a 5 ft 6 in viewer
export const FORMATS = [
  { key: 'postcard', name: 'postcard', h: 4, w: 6 },
  { key: 'poster', name: 'poster', h: 36, w: 24 },
  { key: 'mural', name: 'mural', h: 96, w: 144 },
];
export const IN_PER_UNIT = 18;                                       // the figure's scale: 18 in to one unit
export const scaleOf = f => (f.w / VIEWER).toFixed(f.w < VIEWER ? 2 : 1);

// ---------- 2.8 figure/ground: stable, reversible, ambiguous ----------
export const FG = { side: 4, teeth: 4, amp: 0.55 };
export const FG_KINDS = [
  { key: 'stable', name: 'stable', how: "rupa gelap kecil pada latar cerah yang besar: tidak ragu mana satu figura" },
  { key: 'reversible', name: 'reversible', how: "dua separuh berluas sama: salah satunya boleh dibaca sebagai figura, bergilir-gilir" },
  { key: 'ambiguous', name: 'ambiguous', how: "rupa cerah pada gelap dan gelap pada cerah: figura dan latar berkongsinya" },
];
export const fgSide = u => u < 0.5 ? 'dark' : 'light';       // which half of the reversible square reads as figure

// ---------- 2.9 connection and juxtaposition: two works side by side ----------
export const JUX = { n: 4, pitch: 0.9, s: 0.55 };
export const JUX_SCAT = Array.from({ length: JUX.n * JUX.n }, () => ({ dx: (rand() - 0.5) * 1.6, dy: (rand() - 0.5) * 1.6, rot: (rand() - 0.5) * 120 }));
export const juxW = u => smooth(0.12, 0.4, u) * (1 - smooth(0.78, 0.96, u));

// ---------- 2.10 hierarchy: nine blocks, equal, then ranked (frame 6 × 8) ----------
export const LEVELS = [
  { name: "utama", by: "terbesar, tergelap, di atas" },
  { name: "kedua", by: "bersaiz sederhana, kelabu sederhana" },
  { name: "ketiga", by: "kecil, cerah, dalam satu blok" },
  { name: "terakhir", by: "terkecil, di bawah" },
];
// each block: its level; flat [x, y, w, h]; ranked [x, y, w, h]
export const BLOCKS = [
  { lv: 0, flat: [-1.8, 2.4, 1.5, 1.5], rank: [0, 2.6, 5, 1.8] },
  { lv: 1, flat: [0, 2.4, 1.5, 1.5], rank: [-1.3, 0.85, 2.4, 0.8] },
  { lv: 1, flat: [1.8, 2.4, 1.5, 1.5], rank: [1.3, 0.85, 2.4, 0.8] },
  { lv: 2, flat: [-1.8, 0, 1.5, 1.5], rank: [-1.3, -0.4, 2.4, 0.3] },
  { lv: 2, flat: [0, 0, 1.5, 1.5], rank: [-1.3, -0.95, 2.4, 0.3] },
  { lv: 2, flat: [1.8, 0, 1.5, 1.5], rank: [1.3, -0.4, 2.4, 0.3] },
  { lv: 2, flat: [-1.8, -2.4, 1.5, 1.5], rank: [1.3, -0.95, 2.4, 0.3] },
  { lv: 2, flat: [0, -2.4, 1.5, 1.5], rank: [-1.3, -1.5, 2.4, 0.3] },
  { lv: 3, flat: [1.8, -2.4, 1.5, 1.5], rank: [1.6, -3.3, 1.8, 0.22] },
];
export const hierW = u => smooth(0.12, 0.3, u) * (1 - smooth(0.88, 0.98, u));
// which level is being read, once ranked: the eye takes them in order
export const hierLevel = u => u < 0.34 || u > 0.86 ? -1 : Math.min(Math.floor((u - 0.34) / 0.13), LEVELS.length - 1);

// ---------- 2.11 Gestalt grouping: a 6 × 6 field of dots, grouped by proximity, then by similarity ----------
export const GRP = { n: 6, pitch: 1.1, pull: 0.32 };
export const grpPhase = u => u < 0.5 ? 'proximity' : 'similarity';
export const grpW = u => u < 0.5 ? smooth(0.06, 0.18, u) * (1 - smooth(0.36, 0.46, u)) : smooth(0.56, 0.68, u) * (1 - smooth(0.86, 0.96, u));
export const GRP_SAY = { proximity: `lajur ditarik berpasangan: dibaca sebagai ${GRP.n / 2} lajur berganda`, similarity: "setiap baris selang-seli merah: dibaca sebagai baris" };

// ---------- 2.11 closure and continuation ----------
export const CLO = { n: 16, R: 2.2, min: 0.35 };          // a circle of 16 dashes; at the least each covers 35% of its arc
export const cloCover = u => lerp(1, CLO.min, smooth(0.1, 0.4, u) * (1 - smooth(0.6, 0.9, u)));
export const CONT = { slide: 1.6 };                       // how far the covering block slides each way

// ---------- 2.12 Sustained Investigation row D (2-D skills): the scoring guidelines' decision rules ----------
// skill levels per work: 1 rudimentary, 2 moderate, 3 good (proficient), 4 advanced (highly developed)
export const SKILL = ['', 'rudimentary', 'moderate', 'good', 'advanced'];
export function rowD(levels) {
  if (!levels.some(l => l >= 3)) return 1;          // no works with good skills
  if (!levels.some(l => l >= 4)) return 2;          // good, but none advanced
  return levels.every(l => l >= 3) ? 3 : 2;         // advanced: a range of good to advanced across all works?
}
// four hypothetical portfolios of 15 images
export const PORTS = [
  { key: 'A', levels: [1, 2, 2, 1, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1] },
  { key: 'B', levels: [2, 3, 2, 3, 3, 2, 2, 3, 2, 3, 3, 2, 3, 2, 3] },
  { key: 'C', levels: [3, 4, 2, 3, 4, 3, 2, 4, 3, 3, 2, 4, 3, 3, 4] },
  { key: 'D', levels: [3, 4, 3, 3, 4, 4, 3, 4, 3, 3, 4, 4, 3, 4, 4] },
];
export const count = (levels, l) => levels.filter(x => x === l).length;
export const SI_WEIGHT = { A: 20, B: 30, C: 30, D: 20 };   // percent of the Sustained Investigation score, by row
export const SI_SHARE = 60, SW_SHARE = 40;                 // percent of the portfolio score, by section
export const SI_IMAGES = 15;
export const FIELDS = { processesSW: 250, processesSI: 350 };   // characters, including spaces (the CED's limits)
