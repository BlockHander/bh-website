// Principles of 3-D design: every number the pages quote and the figure draws. The thirteen principles are the CED's
// list (EK 2.D.2, AP Art and Design CED, effective Fall 2026); the maquette, the mobile and the cantilever are invented
// illustrations with round numbers, and the text says so. The square–cube law and the balance of a lever are physics.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { compose: 16, unity: 18, rhythm: 24, movement: 16, proportion: 16, scale: 20, balance: 24, mobile: 16, tip: 16, emphasis: 18, connect: 20, juxta: 18, hierarchy: 16, summary: 26 };
export const STILL = { compose: 7, unity: 7, rhythm: 19, movement: 5, proportion: 6, scale: 9, balance: 12, mobile: 9, tip: 8.4, emphasis: 14, connect: 17, juxta: 9, hierarchy: 11, summary: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal stages: which stage, and how far through it
export const stage = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.floor(c / d); return { k, u: (c - k * d) / d }; };
const r2 = x => Math.round(100 * x) / 100;

// ---------- the CED's thirteen principles (EK 2.D.2), in its order, with the book's one-line gloss ----------
export const CED_LIST = "điểm, nét, hình, mặt phẳng, lớp, khối, thể tích, khối lượng, không gian chiếm chỗ/không chiếm chỗ, chất cảm, màu sắc, sắc độ, độ đục, độ trong, thời gian; thống nhất, đa dạng, nhịp điệu, chuyển động, tỉ lệ, kích cỡ, cân bằng, nhấn mạnh, tương phản, lặp lại, liên kết, đặt cạnh nhau, thứ bậc";
export const PRINCIPLES = [
  { name: 'unity', gloss: "các phần được đọc như một tổng thể", how: "hình, vật liệu, màu sắc hoặc khoảng cách dùng chung" },
  { name: "đa dạng", gloss: "sự khác biệt giữ cho tổng thể sống động", how: "thay đổi về kích cỡ, góc, hình hoặc bề mặt" },
  { name: 'rhythm', gloss: "một nhịp mà mắt cảm nhận khi đi qua các phần lặp lại", how: "các khoảng giữa các đơn vị: đều, xen kẽ, tăng dần" },
  { name: 'movement', gloss: "chuyển động, thật hoặc gợi ra", how: "các phần chuyển động (động học), hoặc một con đường dẫn mắt" },
  { name: 'proportion', gloss: "kích thước của các phần so với nhau và với tổng thể", how: "tỉ lệ giữa chiều cao, chiều rộng và chiều sâu" },
  { name: 'scale', gloss: "kích cỡ so với một thứ khác, nhất là so với cơ thể người", how: "một vật cầm tay, một vật cỡ cả căn phòng, một tượng đài" },
  { name: 'balance', gloss: "sự cân bằng về thị giác và vật lý", how: "đối xứng, bất đối xứng, tỏa tròn; khối lượng trên đế" },
  { name: 'emphasis', gloss: "một tiêu điểm mà mắt nhìn tới đầu tiên", how: "phần khác biệt nhất, hoặc được đặt để chiếm ưu thế" },
  { name: "tương phản", gloss: "sự khác biệt mạnh giữa các phần", how: "màu sắc, sắc độ, kích cỡ, hình, chất cảm, vật liệu" },
  { name: "lặp lại", gloss: "cùng một yếu tố được dùng lại", how: "các đơn vị, mô-đun, vật liệu hoặc dấu vết lặp lại" },
  { name: "liên kết", gloss: "các phần nối hay liên hệ với nhau như thế nào", how: "chạm nhau, cài vào nhau, bắc cầu, hoặc thẳng hàng qua một khoảng hở" },
  { name: "đặt cạnh nhau", gloss: "những thứ khác nhau đặt cạnh nhau", how: "hình học cạnh hữu cơ, lớn cạnh nhỏ, cũ cạnh mới" },
  { name: 'hierarchy', gloss: "một thứ tự quan trọng giữa các phần", how: "chủ đạo, thứ yếu, phụ trợ: theo kích cỡ, vị trí, màu sắc" },
];
export const SUM_STEP = RUN.summary / PRINCIPLES.length;   // 2 s each
export const sumAt = s => { const c = clk(s, 'summary') % RUN.summary, k = Math.floor(c / SUM_STEP); return { k, u: (c - k * SUM_STEP) / SUM_STEP }; };
// the portfolio weight of 3-D skills: Sustained Investigation row D (CED, Portfolio Exam Information)
export const ROW_D = { weight: 0.2, si: 0.6 };

// ---------- opener: scattered elements gathered into a composition ----------
export const composeU = u => smooth(0.08, 0.42, u) * (1 - smooth(0.8, 0.96, u));     // 0 scattered → 1 composed
export const COMPOSE = { parts: 6, cubes: 3 };

// ---------- unity and variety: nine units, monotony → unity with variety → chaos ----------
export const UNITY = { n: 9, base: 1.6, h: [1.6, 2.4, 1.2, 2.0, 3.2, 1.4, 2.2, 1.0, 1.8], twist: [0, 0.3, -0.2, 0.15, 0.5, -0.35, 0.25, -0.1, 0.4] };
export const unityU = u => ({ vary: smooth(0.12, 0.3, u) * (1 - smooth(0.88, 1, u)), chaos: smooth(0.5, 0.62, u) * (1 - smooth(0.74, 0.86, u)) });
export const unityStep = u => { const p = unityU(u); return p.chaos > 0.5 ? "đa dạng mà không thống nhất: hỗn loạn" : p.vary > 0.5 ? "thống nhất có đa dạng" : "thống nhất mà không đa dạng: đơn điệu"; };

// ---------- rhythm and repetition: twelve fins, three rhythms ----------
export const FINS = 12;
export const RHYTHMS = [
  { key: 'regular', name: "nhịp điệu đều", gap: () => 1.0, h: () => 2.4, text: "các đơn vị bằng nhau ở các khoảng bằng nhau" },
  { key: 'alternating', name: "nhịp điệu xen kẽ", gap: i => i % 2 ? 1.4 : 0.7, h: i => i % 2 ? 1.2 : 2.8, text: "hai đơn vị, A B A B" },
  { key: 'progressive', name: "nhịp điệu tăng dần", gap: i => r2(0.5 + 0.08 * i), h: i => r2(0.8 + 0.2 * i), text: "mỗi đơn vị lớn hơn đơn vị trước một bậc" },
];
// the x of each fin (row centred), and its height, for rhythm k
export const finLayout = k => {
  const R = RHYTHMS[k], xs = [0];
  for (let i = 1; i < FINS; i++) xs.push(xs[i - 1] + R.gap(i - 1));
  const mid = xs[FINS - 1] / 2;
  return xs.map((x, i) => ({ x: x - mid, h: R.h(i) }));
};
export const LAYOUTS = RHYTHMS.map((_, k) => finLayout(k));
export const rhythmAt = s => stage(s, 'rhythm', RHYTHMS.length);

// ---------- movement: a vane that turns (actual), a spiral that leads the eye (implied) ----------
export const VANE_T = 8;        // seconds per turn; divides RUN.movement
export const SPIRAL = { turns: 2.5, h: 5.2, r: 1.5 };

// ---------- proportion: one block, its height set to four ratios of its width ----------
export const PHI = (1 + Math.sqrt(5)) / 2;
export const RATIOS = [{ r: 1, name: "1 : 1, một khối lập phương" }, { r: PHI, name: "1.62 : 1, tỉ lệ vàng" }, { r: 2, name: '2 : 1' }, { r: 3, name: '3 : 1' }];
export const PROP_W = 1.6;      // the block's width, world units
export const propAt = s => { const { k, u } = stage(s, 'proportion', RATIOS.length), n = (k + 1) % RATIOS.length; return { k, r: lerp(RATIOS[k].r, RATIOS[n].r, smooth(0.75, 1, u)) }; };

// ---------- scale: a maquette enlarged ×10 (an invented maquette, round numbers) ----------
// a solid block 30 × 15 × 15 cm weighing 2 kg; enlarged k times in the same material
export const MAQ = { h: 0.3, w: 0.15, d: 0.15, kg: 2, k: 10 };
export const MAQ_AREA = 2 * MAQ.w * MAQ.d + 2 * MAQ.h * MAQ.w + 2 * MAQ.h * MAQ.d;   // 0.225 m²
export const MAQ_VOL = MAQ.h * MAQ.w * MAQ.d;                                         // 0.00675 m³
export const HUMAN = 1.7;       // a person, m: the 'human scale' the monument is read against
export const WU = 2;            // world units per metre in the figure
export const scaleK = u => lerp(1, MAQ.k, smooth(0.08, 0.45, u) * (1 - smooth(0.7, 0.95, u)));
export const scaled = k => ({ h: MAQ.h * k, area: MAQ_AREA * k * k, kg: MAQ.kg * k ** 3 });

// ---------- visual balance: seven forms, three arrangements ----------
// [x, z, w, h, d] per form; form 0 is the red one. In the asymmetrical one, volume × distance from the axis is
// roughly equal on both sides (about 6 for the red form, 6.6 for the five small ones), as the eye judges it
export const BAL = [
  { key: 'sym', name: "cân bằng đối xứng", text: "hai nửa phản chiếu nhau qua một trục giữa", at: [[0, 0, 1, 3.2, 1], [-1.8, 0, 0.9, 1.8, 0.9], [1.8, 0, 0.9, 1.8, 0.9], [-3.2, 0, 0.7, 1.1, 0.7], [3.2, 0, 0.7, 1.1, 0.7], [-4.3, 0, 0.5, 0.6, 0.5], [4.3, 0, 0.5, 0.6, 0.5]] },
  { key: 'asym', name: "cân bằng bất đối xứng", text: "các phần không bằng nhau nhưng vẫn cảm thấy cân bằng", at: [[-0.8, 0, 1.8, 2.6, 1.6], [2.6, 0.6, 0.7, 1.8, 0.7], [3.5, -0.5, 0.6, 1.4, 0.6], [4.3, 0.4, 0.5, 1.0, 0.5], [3.0, -1.4, 0.5, 0.8, 0.5], [4.4, -1.1, 0.4, 0.6, 0.4], [-2.4, -0.9, 0.3, 0.4, 0.3]] },
  { key: 'radial', name: "cân bằng tỏa tròn", text: "các phần sắp xếp quanh một tâm", at: [[0, 0, 1, 2.2, 1], ...[0, 1, 2, 3, 4, 5].map(i => [3 * Math.cos(i * Math.PI / 3), 3 * Math.sin(i * Math.PI / 3), 0.8, 1.2, 0.8])] },
];
export const balAt = s => stage(s, 'balance', BAL.length);

// ---------- physical balance: a mobile (invented weights) ----------
// left: 60 g at 10 cm; right: 20 g sliding out to where 20 × d = 60 × 10
export const MOB = { m1: 60, d1: 10, m2: 20, from: 15 };
export const MOB_BAL = MOB.m1 * MOB.d1 / MOB.m2;   // 30 cm
export const mobD = u => lerp(MOB.from, MOB_BAL, smooth(0.1, 0.5, u) * (1 - smooth(0.86, 1, u)));
export const torque = (m, d) => m * d;            // g·cm
// positive tilts the right end up. ponytail: the beam's tilt is drawn proportional to the imbalance, not solved as a hanging rigid body
export const mobTilt = d => Math.max(-0.32, Math.min(0.32, 0.64 * (torque(MOB.m1, MOB.d1) - torque(MOB.m2, d)) / torque(MOB.m1, MOB.d1)));

// ---------- center of mass over the base: an arm growing out of a post (invented masses) ----------
// post 4 kg on the base's centre line; arm 0.1 kg per cm growing to the right; base edge 10 cm from the centre
export const TIP = { post: 4, perCm: 0.1, edge: 10, from: 10, to: 46 };
export const armL = u => lerp(TIP.from, TIP.to, smooth(0.06, 0.6, u) * (1 - smooth(0.84, 0.98, u)));
export const comX = L => (TIP.perCm * L * L / 2) / (TIP.post + TIP.perCm * L);
// solve comX(L) = edge: perCm L²/2 = edge (post + perCm L)
export const TIP_L = (() => { const a = TIP.perCm / 2, b = -TIP.edge * TIP.perCm, c = -TIP.edge * TIP.post; return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a); })();   // 40 cm
export const tipAngle = L => Math.min(0.3, Math.max(0, comX(L) - TIP.edge) * 0.12);

// ---------- emphasis and contrast: one cube in a field of 25 becomes the focal point ----------
export const FIELD = { n: 5, odd: [3, 1] };
export const CONTRASTS = ['color', 'size', 'form'];
export const emphU = u => ({ color: smooth(0.04, 0.12, u), size: smooth(0.3, 0.4, u), form: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const emphStep = u => { const p = emphU(u); return p.form > 0.5 ? "tương phản về màu, kích cỡ và hình" : p.size > 0.5 ? "tương phản về màu và kích cỡ" : p.color > 0.5 ? "tương phản về màu" : "không tương phản: không có tiêu điểm"; };
export const SIZE_K = 1.6;

// ---------- connection: two parts, four ways to relate ----------
export const JOINS = [
  { key: 'gap', name: "thẳng hàng qua một khoảng hở", text: "không tiếp xúc: mắt nối chúng nhờ cạnh chung" },
  { key: 'touch', name: "chạm nhau", text: "mặt chạm mặt: phần này tựa lên hoặc dựa vào phần kia" },
  { key: 'pierce', name: "xuyên vào nhau", text: "một phần đi vào phần kia" },
  { key: 'bridge', name: "bắc cầu", text: "một yếu tố thứ ba bắc ngang giữa chúng" },
];
export const JOIN_X = [1.6, 0, -0.9, 2.6];         // the gap between the parts in each state (negative: overlap)
export const joinAt = s => { const { k, u } = stage(s, 'connect', JOINS.length), n = (k + 1) % JOINS.length; return { k, u, gap: lerp(JOIN_X[k], JOIN_X[n], smooth(0.78, 1, u)) }; };

// ---------- juxtaposition: what stands beside what ----------
export const PAIRS = [
  { key: 'like', name: "giống cạnh giống", text: "hai khối lập phương: tương tự nhau, không có sự đặt cạnh nhau" },
  { key: 'form', name: "hình học cạnh hữu cơ", text: "một khối lập phương cạnh sắc bên cạnh một khối mềm, không đều" },
  { key: 'size', name: "nhỏ cạnh lớn", text: "khối lập phương như co lại bên cạnh khối kia" },
];
export const juxAt = s => stage(s, 'juxta', PAIRS.length);

// ---------- hierarchy: three levels rise in the order the eye reads them ----------
export const LEVELS = [
  { key: 'dominant', name: 'dominant', n: 1, text: "lớn nhất, cao nhất, ở giữa, màu đỏ" },
  { key: 'sub', name: "thứ yếu", n: 2, text: "cỡ vừa, bên cạnh nó, màu xanh" },
  { key: 'minor', name: "phụ trợ", n: 5, text: "nhỏ, thấp, ở rìa, màu trắng giấy" },
];
// the dominant form stays up all loop (a capture at any moment shows the idea); the lower levels rise after it and sink
export const hierU = u => LEVELS.map((_, i) => i ? smooth(0.05 + 0.25 * (i - 1), 0.25 + 0.25 * (i - 1), u) * (1 - smooth(0.86, 0.98, u)) : 1);
export const hierStep = u => { const k = hierU(u).filter(v => v > 0.5).length; return k ? LEVELS.slice(0, k).map(l => l.name).join(' → ') : "chưa có gì được nâng lên"; };
