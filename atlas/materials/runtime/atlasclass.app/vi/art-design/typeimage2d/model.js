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
  { key: 'base', name: "Đường cơ sở", y: 0, text: "đường mà các chữ đứng trên đó; nét thòng xuống treo bên dưới nó" },
  { key: 'xh', name: "Chiều cao chữ thường", y: MET.xh, text: "chiều cao của chữ x thường: thân của các chữ thường" },
  { key: 'cap', name: "Chiều cao chữ hoa", y: MET.cap, text: "chiều cao của chữ hoa đỉnh phẳng, như H" },
  { key: 'asc', name: "Nét vươn lên", y: MET.asc, text: "nét của b, d, h, k, l nhô lên trên chiều cao chữ thường, thường vượt chiều cao chữ hoa" },
  { key: 'desc', name: "Nét thòng xuống", y: MET.desc, text: "nét của g, j, p, q, y rơi xuống dưới đường cơ sở" },
  { key: 'counter', name: "Lòng chữ", y: null, text: "khoảng trống bị một chữ bao kín toàn phần hoặc một phần: bên trong o, d, p" },
  { key: 'serif', name: "Chân chữ", y: null, text: "nét ngắn kết thúc đầu một nét chính" },
];
export const GUIDES = ANAT.filter(a => a.y !== null);

// ---------- 5.1 stroke contrast and stress: one o, thick against thin ----------
export const STAGES = [
  { key: 'mono', name: "Nét đều", ratio: 1, stress: 0, serif: 0, eg: "một kiểu không chân như Helvetica (1957)" },
  { key: 'old', name: "Kiểu cổ điển", ratio: 2.5, stress: 20, serif: 1, eg: "Garamond: trục nghiêng chéo, tương phản vừa phải" },
  { key: 'trans', name: "Chuyển tiếp", ratio: 3.5, stress: 8, serif: 1, eg: "Baskerville (thập niên 1750): trục gần như thẳng đứng" },
  { key: 'modern', name: "Hiện đại (Didone)", ratio: 6, stress: 0, serif: 1, eg: "Bodoni: trục thẳng đứng, nét mảnh như sợi tóc" },
];
export const O = { rx: 3.6, ry: 4.0, thick: 1.1 };      // the figure's o: outer half-width and half-height, its thick stroke
export const contrastAt = u => { const { k, t, next } = stepper(u, STAGES.length), a = STAGES[k], b = STAGES[next];
  return { k: t < 0.5 ? k : next, ratio: logLerp(a.ratio, b.ratio, t), stress: lerp(a.stress, b.stress, t), serif: lerp(a.serif, b.serif, t) }; };

// ---------- 5.2 classifications ----------
export const CLASSES = [
  { key: 'serif', name: "Chân chữ", text: "nét kết thúc ở đầu các nét chính, thường có tương phản giữa nét dày và mảnh", eg: "Garamond, Baskerville, Times New Roman", use: "đọc dài trên giấy in: sách, báo" },
  { key: 'sans', name: "Không chân", text: "không có chân, ít hoặc không có tương phản", eg: "Helvetica, Futura (1927)", use: "màn hình, biển báo, nhãn, giao diện" },
  { key: 'slab', name: "Chân phẳng", text: "chân vuông, dày gần bằng nét chính, tương phản thấp", eg: "Rockwell", use: "áp phích, tiêu đề, một giọng chắc khỏe" },
  { key: 'script', name: "Viết tay", text: "nét nối hoặc uốn lượn mô phỏng chữ viết tay hay thư pháp", eg: "chữ thư pháp trang trọng và chữ cọ thoải mái", use: "thiệp mời, logo, dòng chữ trang trí ngắn" },
  { key: 'display', name: "Màn hình", text: "sinh ra để nhìn ở cỡ lớn: độ đậm, tương phản hay trang trí phóng đại", eg: "kiểu chữ béo, chữ khuôn rỗng, chữ trang trí", use: "tiêu đề và áp phích, không bao giờ dùng cho văn bản dài" },
];
export const WEIGHTS = [["Ánh sáng", 300], ["Thường", 400], ["Đậm", 700]];   // the CSS and OpenType weight numbers

// ---------- 5.3 size, weight and hierarchy (a made-up page) ----------
export const PT_IN = 72, PT_PICA = 12;
export const LEVELS = [
  { key: 'head', name: "Tiêu đề", pt: 48, wt: 700, words: [5, 3, 6], lines: 1 },
  { key: 'sub', name: "Tiêu đề phụ", pt: 24, wt: 400, words: [4, 6, 3, 5, 4], lines: 1 },
  { key: 'body', name: "Văn bản chính", pt: 12, wt: 400, lines: 14 },
  { key: 'cap', name: "Chú thích", pt: 9, wt: 400, lines: 2 },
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
  { key: 'left', name: "Canh lề trái, lề phải so le", text: "khoảng cách giữa các từ đều, lề trái đều để mắt quay về: mặc định để đọc" },
  { key: 'center', name: "Canh giữa", text: "đối xứng và trang trọng; khó đọc nếu dài hơn vài dòng" },
  { key: 'right', name: "Canh lề phải, lề trái so le", text: "dùng cho đoạn ngắn: chú thích cạnh hình ảnh, một cột số" },
  { key: 'just', name: "Canh đều hai bên", text: "hai lề đều, nhưng khoảng cách giữa các từ bị kéo giãn, và có thể xuất hiện “dòng sông” trắng" },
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
  { key: 'caption', name: "Chú thích", text: "chữ nằm cạnh hình ảnh, tách khỏi nó: lời chữ neo giữ ý nghĩa của bức hình" },
  { key: 'overlay', name: "Phủ chữ", text: "chữ đặt trên hình ảnh: cần tương phản sáng tối với nền bên dưới" },
  { key: 'wrap', name: "Chữ bao quanh", text: "chữ chảy quanh hình ảnh: cả hai tạo thành một hình" },
  { key: 'type', name: "Chữ làm hình", text: "chính các mặt chữ là hình thức thị giác chủ đạo; bức ảnh đóng vai phụ" },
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
  { key: 'typeL', name: "Lớp chữ", text: "tiêu đề, ở trên cùng" },
  { key: 'photoL', name: "Lớp ảnh", text: "có mặt nạ lớp: trắng làm lộ, đen che đi, xám che một phần" },
  { key: 'bgL', name: "Nền", text: "đáy của chồng lớp" },
];
export const STRIPS = 16;
export const spreadAt = u => smooth(0.02, 0.16, u) * (1 - smooth(0.84, 0.98, u));
export const edgeAt = u => lerp(1.25, 0.35, smooth(0.22, 0.45, u) * (1 - smooth(0.6, 0.8, u)));
export const FEATHER = 0.12;
export const maskAt = (x, e) => 1 - smooth(e - FEATHER, e + FEATHER, x);   // x 0..1 across the layer: 1 reveals

// ---------- 5.10 printmaking and collage ----------
export const PROC = [
  { key: 'relief', name: "Cứu trợ", ex: "tranh khắc gỗ, tranh khắc lino", ink: "trên bề mặt nổi; phần bị khoét đi in ra màu trắng", mirror: true },
  { key: 'intaglio', name: "In lõm", ex: "khắc kim loại, ăn mòn bằng axit, khắc mũi khô", ink: "bằng các nét khắc hoặc ăn mòn vào bản; bề mặt được lau sạch", mirror: true },
  { key: 'screen', name: "In lụa", ex: 'serigraphy', ink: "mực bị gạt qua lưới hở bằng dao gạt; khuôn chắn phần còn lại", mirror: false },
  { key: 'collage', name: "Cắt dán", ex: "papier collé, ghép ảnh", ink: "không mực: vật liệu cắt hay xé được dán lên một nền", mirror: false },
];
export const PATTERN = [[0.08, 0.2], [0.34, 0.42], [0.58, 0.92]];   // across a block, 0..1: the image; wider on the right
export const printU = u => ({ ink: smooth(0.04, 0.32, u), down: smooth(0.38, 0.5, u) * (1 - smooth(0.54, 0.66, u)), show: smooth(0.58, 0.68, u), out: smooth(0.88, 0.98, u) });
export const printStep = u => u < 0.36 ? "phủ mực lên bản in" : u < 0.52 ? "ép giấy lên bản" : u < 0.66 ? "bóc giấy ra" : "bản in";
// the o's strokes as drawn: thick measured across the side, thin along the stress axis (outer edge less inner)
const rOut = a => 1 / Math.hypot(Math.cos(a) / O.rx, Math.sin(a) / O.ry);
export const strokes = (ratio, stress) => { const t = O.thick / ratio, p = stress * Math.PI / 180; return { thin: rOut(Math.PI / 2 + p) - (O.ry - t), thick: rOut(p) - (O.rx - O.thick) }; };

// ---------- the CED's per-image fields for the portfolio (characters, spaces included) ----------
export const FIELDS = { ideas: 250, materials: 150, processesSW: 250, processesSI: 350, digital: 200, citation: 200 };
