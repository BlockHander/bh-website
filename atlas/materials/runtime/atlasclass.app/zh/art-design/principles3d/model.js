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
export const CED_LIST = "点、线、形状、面、层、形体、体积、质量感、实空间/虚空间、肌理、色彩、明度、不透明度、透明度、时间；统一、变化、节奏、运动、比例、尺度、平衡、强调、对比、重复、连接、并置、层次";
export const PRINCIPLES = [
  { name: 'unity', gloss: "各部分读起来是一个整体", how: "共同的形体、材料、颜色或间距" },
  { name: "变化", gloss: "让整体保持生气的差异", how: "大小、角度、形体或表面的变化" },
  { name: 'rhythm', gloss: "眼睛在重复的部分间移动时感到的一拍", how: "单元之间的间隔：规则、交替、渐进" },
  { name: 'movement', gloss: "运动，真实的或暗示的", how: "会动的部分（动态），或引导视线的路径" },
  { name: 'proportion', gloss: "各部分之间以及与整体相比的大小", how: "高、宽、深的比值" },
  { name: 'scale', gloss: "相对于别的东西的大小，尤其是相对于人体", how: "手持的物件、房间大小的作品、纪念碑" },
  { name: 'balance', gloss: "视觉和物理上的均衡", how: "对称、不对称、放射；底座上方的重量" },
  { name: 'emphasis', gloss: "眼睛最先去看的焦点", how: "差异最大或位置被安排得居主导的部分" },
  { name: "对比", gloss: "各部分之间强烈的差异", how: "色彩、明度、大小、形体、肌理、材料" },
  { name: "重复", gloss: "同一要素再次使用", how: "重复的单元、模块、材料或痕迹" },
  { name: "连接", gloss: "各部分如何接合或相关", how: "接触、咬合、架桥，或隔着空隙对齐" },
  { name: "并置", gloss: "把不相似的东西并排放在一起", how: "几何形体与有机形体并置、大与小并置、旧与新并置" },
  { name: 'hierarchy', gloss: "各部分之间的重要性次序", how: "主导、次主导、从属：通过大小、位置、色彩" },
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
export const unityStep = u => { const p = unityU(u); return p.chaos > 0.5 ? "有变化而无统一：混乱" : p.vary > 0.5 ? "统一中有变化" : "有统一而无变化：单调"; };

// ---------- rhythm and repetition: twelve fins, three rhythms ----------
export const FINS = 12;
export const RHYTHMS = [
  { key: 'regular', name: "规则节奏", gap: () => 1.0, h: () => 2.4, text: "相等的单元以相等的间隔排列" },
  { key: 'alternating', name: "交替节奏", gap: i => i % 2 ? 1.4 : 0.7, h: i => i % 2 ? 1.2 : 2.8, text: "两种单元，A B A B" },
  { key: 'progressive', name: "渐进节奏", gap: i => r2(0.5 + 0.08 * i), h: i => r2(0.8 + 0.2 * i), text: "每个单元比前一个大一级" },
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
export const RATIOS = [{ r: 1, name: "1 : 1，一个立方体" }, { r: PHI, name: "1.62 : 1，黄金比例" }, { r: 2, name: '2 : 1' }, { r: 3, name: '3 : 1' }];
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
  { key: 'sym', name: "对称平衡", text: "沿中心轴线镜像的两半", at: [[0, 0, 1, 3.2, 1], [-1.8, 0, 0.9, 1.8, 0.9], [1.8, 0, 0.9, 1.8, 0.9], [-3.2, 0, 0.7, 1.1, 0.7], [3.2, 0, 0.7, 1.1, 0.7], [-4.3, 0, 0.5, 0.6, 0.5], [4.3, 0, 0.5, 0.6, 0.5]] },
  { key: 'asym', name: "不对称平衡", text: "各部分不相等，却仍感到均衡", at: [[-0.8, 0, 1.8, 2.6, 1.6], [2.6, 0.6, 0.7, 1.8, 0.7], [3.5, -0.5, 0.6, 1.4, 0.6], [4.3, 0.4, 0.5, 1.0, 0.5], [3.0, -1.4, 0.5, 0.8, 0.5], [4.4, -1.1, 0.4, 0.6, 0.4], [-2.4, -0.9, 0.3, 0.4, 0.3]] },
  { key: 'radial', name: "放射平衡", text: "各部分围绕中心排列", at: [[0, 0, 1, 2.2, 1], ...[0, 1, 2, 3, 4, 5].map(i => [3 * Math.cos(i * Math.PI / 3), 3 * Math.sin(i * Math.PI / 3), 0.8, 1.2, 0.8])] },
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
export const emphStep = u => { const p = emphU(u); return p.form > 0.5 ? "色彩、大小和形体的对比" : p.size > 0.5 ? "色彩和大小的对比" : p.color > 0.5 ? "颜色的对比" : "没有对比：没有焦点"; };
export const SIZE_K = 1.6;

// ---------- connection: two parts, four ways to relate ----------
export const JOINS = [
  { key: 'gap', name: "隔着空隙对齐", text: "没有接触：眼睛通过它们共同的边把它们连起来" },
  { key: 'touch', name: "接触", text: "面对面：一个部分靠在另一个上面或旁边" },
  { key: 'pierce', name: "相互穿插", text: "一个部分穿入另一个" },
  { key: 'bridge', name: "架桥相连", text: "第三个要素横跨在二者之间" },
];
export const JOIN_X = [1.6, 0, -0.9, 2.6];         // the gap between the parts in each state (negative: overlap)
export const joinAt = s => { const { k, u } = stage(s, 'connect', JOINS.length), n = (k + 1) % JOINS.length; return { k, u, gap: lerp(JOIN_X[k], JOIN_X[n], smooth(0.78, 1, u)) }; };

// ---------- juxtaposition: what stands beside what ----------
export const PAIRS = [
  { key: 'like', name: "同类并排", text: "两个立方体：相似，没有并置" },
  { key: 'form', name: "几何形体与有机形体并置", text: "一个棱角分明的立方体旁边是一团柔软、不规则的体块" },
  { key: 'size', name: "小与大并置", text: "立方体在体块旁边显得缩小了" },
];
export const juxAt = s => stage(s, 'juxta', PAIRS.length);

// ---------- hierarchy: three levels rise in the order the eye reads them ----------
export const LEVELS = [
  { key: 'dominant', name: 'dominant', n: 1, text: "最大、最高、居中、红色" },
  { key: 'sub', name: "次主导", n: 2, text: "中等大小，在它旁边，蓝色" },
  { key: 'minor', name: "从属", n: 5, text: "小、低、在边缘、纸白色" },
];
// the dominant form stays up all loop (a capture at any moment shows the idea); the lower levels rise after it and sink
export const hierU = u => LEVELS.map((_, i) => i ? smooth(0.05 + 0.25 * (i - 1), 0.25 + 0.25 * (i - 1), u) * (1 - smooth(0.86, 0.98, u)) : 1);
export const hierStep = u => { const k = hierU(u).filter(v => v > 0.5).length; return k ? LEVELS.slice(0, k).map(l => l.name).join(' → ') : "还没有抬高任何东西"; };
