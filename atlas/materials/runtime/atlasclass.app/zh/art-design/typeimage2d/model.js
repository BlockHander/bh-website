// Type and image: every number the pages quote and the figure draws. Typographic units are the standard ones (72
// points to the inch, 12 points to the pica; kerning and tracking in thousandths of an em, as Adobe's layout programs
// count them; auto leading 120% of the type size). The comfortable measure of 45–75 characters, 66 ideal, is Robert
// Bringhurst's (The Elements of Typographic Style, 1992). Photography is the textbook optics: f-number N = focal length
// ÷ aperture diameter, light through the lens ∝ 1/N², the full-stop scales as powers of √2 and 2 (the marked numbers
// are rounded), exposure value EV = log₂(N²/t), thin-lens depth of field with a 0.03 mm circle of confusion on a
// 36 × 24 mm (full-frame) sensor, angle of view 2·atan(36 / 2f). Print size = pixels ÷ pixels per inch.
// The letter metrics, layouts, image sizes and photographs are made-up illustrations, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { poster: 12, anatomy: 21, contrast: 16, classes: 15, hier: 12, spacing: 18, grid: 16, read: 16, textimg: 16, exposure: 20, dof: 24, raster: 12, res: 16, layers: 15, print: 18 };
export const STILL = { poster: 4, anatomy: 4.5, contrast: 5.5, classes: 1.5, hier: 5, spacing: 3, grid: 1.5, read: 5.8, textimg: 5.5, exposure: 5, dof: 1.8, raster: 6, res: 9.5, layers: 7, print: 11 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
// stepping through a list of states: hold each, then ease to the next (the last eases back to the first); k is the
// state being held or left, t how far into the move to the next
export const stepper = (u, n, hold = 0.65) => { const x = u * n, k = Math.floor(x) % n, t = smooth(hold, 1, x - Math.floor(x)); return { k, t, next: (k + 1) % n }; };
const logLerp = (a, b, t) => a * (b / a) ** t;

// ---------- 5.1 the anatomy of a letter: metrics in thousandths of an em (a made-up text face) ----------
export const EM = 1000;
export const MET = { cap: 700, xh: 480, asc: 740, desc: -240, over: 12, stem: 92, thin: 40 };
export const XRATIO = MET.xh / MET.cap;
export const ANAT = [
  { key: 'base', name: "基线", y: 0, text: "字母所在的那条线；下伸部垂在它下面" },
  { key: 'xh', name: "x 高度", y: MET.xh, text: "小写字母 x 的高度：小写字母的主体" },
  { key: 'cap', name: "大写字母高度", y: MET.cap, text: "平顶大写字母（如 H）的高度" },
  { key: 'asc', name: "上伸部", y: MET.asc, text: "b、d、h、k、l 超出 x 高度的笔画，常常高过大写字母高度" },
  { key: 'desc', name: "下伸部", y: MET.desc, text: "g、j、p、q、y 垂到基线以下的笔画" },
  { key: 'counter', name: "字怀", y: null, text: "字母完全或部分围住的空间：o、d、p 的内部" },
  { key: 'serif', name: "衬线", y: null, text: "收在主笔画末端的短笔画" },
];
export const GUIDES = ANAT.filter(a => a.y !== null);

// ---------- 5.1 stroke contrast and stress: one o, thick against thin ----------
export const STAGES = [
  { key: 'mono', name: "等线体", ratio: 1, stress: 0, serif: 0, eg: "无衬线体，如 Helvetica（1957）" },
  { key: 'old', name: "旧式体", ratio: 2.5, stress: 20, serif: 1, eg: "Garamond：倾斜重心，中等对比" },
  { key: 'trans', name: "过渡阶段", ratio: 3.5, stress: 8, serif: 1, eg: "Baskerville（1750 年代）：重心接近垂直" },
  { key: 'modern', name: "现代体（Didone）", ratio: 6, stress: 0, serif: 1, eg: "Bodoni：垂直重心，发丝般的细线" },
];
export const O = { rx: 3.6, ry: 4.0, thick: 1.1 };      // the figure's o: outer half-width and half-height, its thick stroke
export const contrastAt = u => { const { k, t, next } = stepper(u, STAGES.length), a = STAGES[k], b = STAGES[next];
  return { k: t < 0.5 ? k : next, ratio: logLerp(a.ratio, b.ratio, t), stress: lerp(a.stress, b.stress, t), serif: lerp(a.serif, b.serif, t) }; };

// ---------- 5.2 classifications ----------
export const CLASSES = [
  { key: 'serif', name: "衬线", text: "在主笔画末端的收笔，通常有粗细对比", eg: "Garamond、Baskerville、Times New Roman", use: "长篇印刷阅读：书籍、报纸" },
  { key: 'sans', name: "无衬线体", text: "没有衬线，对比很小或没有", eg: "Helvetica、Futura（1927）", use: "屏幕、标识、标签、界面" },
  { key: 'slab', name: "粗衬线体", text: "粗重的方形衬线，与笔画差不多粗，对比低", eg: "Rockwell", use: "海报、标题，声音稳重" },
  { key: 'script', name: "手写体", text: "笔画相连或流畅，模仿手写或书法", eg: "正式的铜版体和随意的毛笔体", use: "请柬、标志、简短的展示行" },
  { key: 'display', name: "显示屏", text: "为大尺寸观看而设计：夸张的粗细、对比或装饰", eg: "粗体展示字、镂空模板字、装饰字体", use: "标题和海报，绝不用于长文" },
];
export const WEIGHTS = [["光", 300], ["常规", 400], ["粗体", 700]];   // the CSS and OpenType weight numbers

// ---------- 5.3 size, weight and hierarchy (a made-up page) ----------
export const PT_IN = 72, PT_PICA = 12;
export const LEVELS = [
  { key: 'head', name: "标题", pt: 48, wt: 700, words: [5, 3, 6], lines: 1 },
  { key: 'sub', name: "副标题", pt: 24, wt: 400, words: [4, 6, 3, 5, 4], lines: 1 },
  { key: 'body', name: "正文", pt: 12, wt: 400, lines: 14 },
  { key: 'cap', name: "图注", pt: 9, wt: 400, lines: 2 },
];
export const FLAT = { pt: 12, wt: 400 };                  // the same page with no hierarchy: every level set alike
export const hierAt = u => smooth(0.12, 0.3, u) * (1 - smooth(0.78, 0.94, u));
export const levelNow = (lv, h) => ({ pt: lerp(FLAT.pt, lv.pt, h), wt: lerp(FLAT.wt, lv.wt, h) });

// ---------- 5.4 kerning, tracking, leading ----------
export const KERN = { pair: 'AV', kern: -80 };          // thousandths of an em
export const TRACK = { lo: -40, hi: 200, word: 'pond' };
export const LEAD = { size: 10, steps: [10, 12, 15], auto: 1.2 };
export const SPU = { kern: [0, 1 / 3], track: [1 / 3, 2 / 3], lead: [2 / 3, 1] };
export const kernAt = u => KERN.kern * smooth(0.04, 0.12, u) * (1 - smooth(0.24, 0.31, u));
export const trackAt = u => { const v = (u - 1 / 3) * 3; return v < 0 || v > 1 ? 0 : TRACK.lo * smooth(0.06, 0.2, v) * (1 - smooth(0.25, 0.38, v)) + TRACK.hi * smooth(0.38, 0.6, v) * (1 - smooth(0.78, 0.94, v)); };
export const leadAt = u => { const v = (u - 2 / 3) * 3; if (v < 0 || v > 1) return LEAD.steps[1];
  const [a, b, c] = LEAD.steps; return v < 0.5 ? lerp(b, a, smooth(0.06, 0.18, v)) + (b - a) * smooth(0.3, 0.42, v) : lerp(b, c, smooth(0.52, 0.64, v) * (1 - smooth(0.8, 0.94, v))); };
export const phaseOf = u => u < SPU.kern[1] ? 'kern' : u < SPU.track[1] ? 'track' : 'lead';

// ---------- 5.5 the layout grid (a US letter page in points) ----------
export const PAGE = { w: 612, h: 792, margin: 54, cols: 6, gutter: 12 };
export const COL = (PAGE.w - 2 * PAGE.margin - (PAGE.cols - 1) * PAGE.gutter) / PAGE.cols;
export const span = n => n * COL + (n - 1) * PAGE.gutter;   // width of n columns and the gutters between them
export const colX = i => PAGE.margin + i * (COL + PAGE.gutter);
export const ALIGN = [
  { key: 'left', name: "左对齐，右侧参差", text: "词间距均匀，左边缘整齐，眼睛可以回到这里：阅读的默认方式" },
  { key: 'center', name: "居中", text: "对称而正式；超过几行就难读" },
  { key: 'right', name: "右对齐，左侧参差", text: "用于短行：图像旁的图注、一列数字" },
  { key: 'just', name: "两端对齐", text: "两侧边缘都整齐，但词间距被拉开，还可能出现白色的“河流”" },
];

// ---------- 5.6 readability: the measure (characters per line) ----------
export const MEASURE = { lo: 45, hi: 75, ideal: 66, min: 25, max: 110 };
export const measureAt = u => Math.round(lerp(MEASURE.min, MEASURE.max, 0.5 - 0.5 * Math.cos(2 * Math.PI * u)));
// a made-up paragraph's word lengths (letters); a space follows each word
let seed = 1992; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const WORDS = Array.from({ length: 64 }, () => 2 + Math.floor(rnd() * 8));
export const flow = m => { const lines = [[]]; let n = 0; for (const w of WORDS) { if (n && n + w > m) { lines.push([]); n = 0; } lines.at(-1).push([n, w]); n += w + 1; } return lines; };
export const inBand = m => m >= MEASURE.lo && m <= MEASURE.hi;

// ---------- 5.7 text and image ----------
export const MODES = [
  { key: 'caption', name: "图注", text: "文字在图像旁边，与图像分开：文字固定了图片的含义" },
  { key: 'overlay', name: "叠加", text: "文字放在图像上：它需要与下面的底有明度对比" },
  { key: 'wrap', name: "绕排", text: "文字绕着图像流动：两者共享同一个形状" },
  { key: 'type', name: "文字作为图像", text: "字形本身就是主要的视觉形式；图片退居其次" },
];

// ---------- 5.8 exposure: aperture, shutter speed, ISO ----------
// full stops: f-number √2^j, marked rounded; shutter 2^−k seconds, marked rounded; light ∝ ISO · t / N²
export const FSTOP = j => Math.SQRT2 ** j;
export const F_MARK = { 1: '1.4', 2: '2', 3: '2.8', 4: '4', 5: '5.6', 6: '8', 7: '11', 8: '16', 9: '22' };
export const T_MARK = { 3: '1/8', 4: '1/15', 5: '1/30', 6: '1/60', 7: '1/125', 8: '1/250', 9: '1/500', 10: '1/1000' };
export const EV = (j, k) => j + k;                       // log₂(N²/t) with N² = 2^j and t = 2^−k
export const evOf = (N, t) => Math.log2(N * N / t);       // from marked values: f/8 at 1/125 s → 12.97
export const EQUIV = [[4, 9, 100], [5, 8, 100], [6, 7, 100], [7, 6, 100], [8, 5, 100]];   // [j, k, ISO]: all EV 13 at ISO 100
export const ISOSEQ = [[6, 7, 100], [6, 8, 200], [6, 9, 400]];
export const EXPSEQ = [...EQUIV, ...ISOSEQ];
export const light = ([j, k, iso]) => iso / 100 * 2 ** -(j + k);
export const expAt = u => { const { k, t, next } = stepper(u, EXPSEQ.length, 0.6), a = EXPSEQ[k], b = EXPSEQ[next];
  return { k: t < 0.5 ? k : next, j: lerp(a[0], b[0], t), sh: lerp(a[1], b[1], t), iso: logLerp(a[2], b[2], t), iso0: a[2] }; };
export const SUNNY = { j: 8, iso: 100 };                   // the sunny 16 rule: f/16 at 1/ISO s in bright sun

// ---------- 5.8 depth of field and focal length (thin lens; mm) ----------
export const LENS = { c: 0.03, s: 3000, frame: [36, 24] };
export const POSTS = [1500, 3000, 6000, 10000];
export const hyper = (f, N) => f * f / (N * LENS.c) + f;
export const dof = (f, N, s = LENS.s) => { const H = hyper(f, N); return { H, near: s * (H - f) / (H + s - 2 * f), far: s < H ? s * (H - f) / (H - s) : Infinity }; };
export const blur = (f, N, d, s = LENS.s) => (f / N) * f * Math.abs(d - s) / (d * (s - f));   // blur circle on the sensor, mm
export const aov = f => 2 * Math.atan(LENS.frame[0] / (2 * f)) * 180 / Math.PI;           // horizontal angle of view, degrees
export const DOFSEQ = [[50, 2], [50, 8], [50, 16], [24, 8], [50, 8], [200, 8]];             // [focal length mm, f-number]
export const dofAt = u => { const { k, t, next } = stepper(u, DOFSEQ.length, 0.6), a = DOFSEQ[k], b = DOFSEQ[next];
  return { k: t < 0.5 ? k : next, f: logLerp(a[0], b[0], t), N: logLerp(a[1], b[1], t) }; };
export const DEPTH = 12000;                                // the figure's depth axis, mm

// ---------- 5.9 raster and vector ----------
export const PX = { n: 12, r: 4.6 };                       // a 12 × 12 raster of a disc; the vector one is one circle
export const ZOOM = 3;
export const zoomAt = u => 1 + (ZOOM - 1) * smooth(0.1, 0.45, u) * (1 - smooth(0.7, 0.95, u));
export const BEZ_K = 4 * (Math.SQRT2 - 1) / 3;              // handle length for a circle from four cubic Béziers (≈ 0.5523)

// ---------- 5.9 resolution: one image, printed at different ppi ----------
export const IMG = { w: 3000, h: 2400 };
export const MP = IMG.w * IMG.h / 1e6;
export const PPI = [300, 200, 150, 100];
export const printIn = ppi => [IMG.w / ppi, IMG.h / ppi];
export const resAt = u => { const { k, t, next } = stepper(u, PPI.length, 0.6); return { k: t < 0.5 ? k : next, ppi: 1 / lerp(1 / PPI[k], 1 / PPI[next], t) }; };
export const CELL = 100;                                     // the figure's grid: one square per 100 × 100 pixels

// ---------- 5.9 layers and a layer mask ----------
export const LAYERS = [
  { key: 'typeL', name: "文字图层", text: "标题，在最上面" },
  { key: 'photoL', name: "照片图层", text: "带有图层蒙版：白色显示，黑色隐藏，灰色部分显示" },
  { key: 'bgL', name: "背景", text: "堆叠的最底层" },
];
export const STRIPS = 16;
export const spreadAt = u => smooth(0.02, 0.16, u) * (1 - smooth(0.84, 0.98, u));
export const edgeAt = u => lerp(1.25, 0.35, smooth(0.22, 0.45, u) * (1 - smooth(0.6, 0.8, u)));
export const FEATHER = 0.12;
export const maskAt = (x, e) => 1 - smooth(e - FEATHER, e + FEATHER, x);   // x 0..1 across the layer: 1 reveals

// ---------- 5.10 printmaking and collage ----------
export const PROC = [
  { key: 'relief', name: "救济", ex: "木刻、麻胶版画", ink: "印在凸起的表面上；被刻掉的部分印出来是白色", mirror: true },
  { key: 'intaglio', name: "凹版", ex: "雕刻、蚀刻、干刻", ink: "印在刻或蚀进版里的线条中；版面被擦干净", mirror: true },
  { key: 'screen', name: "丝网印刷", ex: 'serigraphy', ink: "刮板把油墨推过开放的网眼；模板挡住其余部分", mirror: false },
  { key: 'collage', name: "拼贴", ex: "papier collé（纸拼贴）、照片蒙太奇", ink: "不用油墨：把剪下或撕下的材料粘在底上", mirror: false },
];
export const PATTERN = [[0.08, 0.2], [0.34, 0.42], [0.58, 0.92]];   // across a block, 0..1: the image; wider on the right
export const printU = u => ({ ink: smooth(0.04, 0.32, u), down: smooth(0.38, 0.5, u) * (1 - smooth(0.54, 0.66, u)), show: smooth(0.58, 0.68, u), out: smooth(0.88, 0.98, u) });
export const printStep = u => u < 0.36 ? "给版上墨" : u < 0.52 ? "把纸压在版上" : u < 0.66 ? "把纸揭起" : "印成的版画";
// the o's strokes as drawn: thick measured across the side, thin along the stress axis (outer edge less inner)
const rOut = a => 1 / Math.hypot(Math.cos(a) / O.rx, Math.sin(a) / O.ry);
export const strokes = (ratio, stress) => { const t = O.thick / ratio, p = stress * Math.PI / 180; return { thin: rOut(Math.PI / 2 + p) - (O.ry - t), thick: rOut(p) - (O.rx - O.thick) }; };

// ---------- the CED's per-image fields for the portfolio (characters, spaces included) ----------
export const FIELDS = { ideas: 250, materials: 150, processesSW: 250, processesSI: 350, digital: 200, citation: 200 };
