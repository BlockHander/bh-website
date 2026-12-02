// Selected works and presenting: every number the pages quote and the figure draws. Portfolio rules, field limits,
// weights and the rubric's levels are the College Board's (AP Art and Design Course and Exam Description, Fall 2026;
// 2026 Scoring Guidelines); the 2025 score distribution is the College Board's published one. The student, her works,
// her written entries, the rubric cases, the candidate works and the studio set-up (lamps, distances) are made up, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 20, synth: 15, rubric: 25, fields: 16, source: 12, critique: 16, photo: 20, score: 15, choose: 15 };
export const STILL = { wall: 9, synth: 11.5, rubric: 7, fields: 14, source: 8.5, critique: 10, photo: 17, score: 12, choose: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the portfolio (CED, Portfolio Exam Structure) ----------
export const SW = { works: 5, weight: 40 };                  // Selected Works: five works, 40% of the score
export const SI = { images: 15, weight: 60, prompt: 850 };    // Sustained Investigation: 15 images, 60%; two prompts of 850 characters
// the four SI criteria and their weights within the section (CED p. 33); their share of the whole score follows
export const SI_ROWS = [
  { key: 'A', name: "探究", skills: "2.A 和 3.A", w: 20 },
  { key: 'B', name: "练习、实验和修改", skills: "2.B 和 3.B", w: 30 },
  { key: 'C', name: "材料、过程和想法", skills: '2.C', w: 30 },
  { key: 'D', name: "2-D 技能", skills: '2.D', w: 20 },
];
export const ofTotal = w => SI.weight * w / 100;              // 30% of the 60% = 18% of the whole
export const READERS = 4;                                     // each section is read by at least four readers
export const DEADLINE = "2027 年 5 月 7 日，美东时间晚上 11:59";

// ---------- the written fields for each work, with their limits in characters, spaces included (CED p. 35) ----------
export const SW_FIELDS = [
  { key: 'ideas', name: "想法在视觉上清晰可见", max: 250 },
  { key: 'materials', name: "使用的材料", max: 150 },
  { key: 'processes', name: "使用的过程", max: 250 },
  { key: 'digital', name: "数字工具", max: 200 },
  { key: 'citation', name: "图像出处", max: 200 },
];
export const SI_FIELDS = [
  { key: 'materials', name: "使用的材料", max: 150 },
  { key: 'processes', name: "使用的过程", max: 350 },
  { key: 'digital', name: "数字工具", max: 200 },
  { key: 'size', name: "尺寸（高 × 宽 × 深，单位英寸）", max: null },
  { key: 'citation', name: "图像出处", max: 200 },
];
export const limit = (key, section = 'SW') => (section === 'SW' ? SW_FIELDS : SI_FIELDS).find(f => f.key === key).max;
export const LEN = s => s.length;                             // a field counts every character, spaces too

// one hypothetical work, a cut-paper collage of people waiting at a bus stop at night: a weak set of entries, and a strong one
export const WORK = "一幅剪纸拼贴，画的是夜晚公交站台上等车的陌生人";
export const WEAK = {
  ideas: "一个公交站。",
  materials: "纸和颜料。",
  processes: 'Collage.',
  digital: 'None.',
  citation: 'None.',
};
export const STRONG = {
  ideas: "等待是陌生人共有的一种安静的仪式：每个人物站在自己的一圈光里，而穿过每个人身体的公交线路，把他们连成了一座城市。",
  materials: "剪纸的交通线路图、过期的公交卡、稀释的水粉和石墨，画在黑色衬板上。",
  processes: "把每个人物从线路图上剪下来，让线路穿过他的身体；用叠起来的公交卡做站台棚；用稀释的水粉刷出光圈；用石墨画站台的格子。",
  digital: "用手机相机拍摄成品；调整色阶以匹配原作。没有使用生成式工具。",
  citation: "线路图：印刷的公共交通线路图，经过剪切和重新拼合。所有人物均由艺术家绘制和剪切。",
};
export const fieldsAt = u => { const strong = u >= 0.5, v = (u - 0.5 * strong) * 2; return { strong, v, type: smooth(0.05, 0.75, v) }; };

// ---------- 7.2 three components, unrelated → related → synthesized (CED 2.C.1) ----------
export const MPI = [
  { key: 'materials', name: "材料", def: "用来创作艺术与设计作品的实体物质" },
  { key: 'processes', name: "过程", def: "包括与创作艺术与设计作品有关的应用在内的实体和概念性活动" },
  { key: 'ideas', name: "想法", def: "用来创作艺术与设计作品的概念（在视觉上或文字中可见）" },
];
export const STAGES = ['unrelated', 'related', 'synthesized'];
export const synthU = u => ({ join: smooth(0.1, 0.32, u), merge: smooth(0.45, 0.68, u), out: smooth(0.9, 1, u) });
export const synthStage = u => { const p = synthU(u); return p.out > 0.5 || p.join < 0.5 ? 0 : p.merge < 0.5 ? 1 : 2; };

// ---------- 7.3 the Selected Works rubric: one holistic score, 1–5, over three criteria ----------
export const LEVELS = [1, 2, 3, 4, 5];
export const RUB_A = ['', "可能指出", "可能指出", 'identifies', 'identifies', 'identifies'];
export const RUB_B = ['', "几乎没有", 'rudimentary', 'moderate', 'good', 'advanced'];               // visual evidence of 2-D skills
export const SKILL_LVL = ['', "不存在或不清楚", "初现端倪，尚未发展", 'adequate', 'proficient', "高度发展"];
export const RUB_C = ['', "几乎没有证据", "几乎没有证据", "明显，但可能不清楚，或体现得不一致", 'evident', "明显，并且体现出综合"];
export const RUB_C_SHORT = ['', "几乎没有", "几乎没有", 'unclear', 'evident', 'synthesis'];
export const MPI_LVL = ['', "几乎没有", "几乎没有", "明显，但不清楚或体现得不一致", 'evident', "明显，并且体现出综合"];
// the decision rule: writing that does not identify materials, processes and ideas leaves only 1 and 2; writing
// completely unrelated to the works caps the score at 2. `level` is where the visual evidence (B and C together) sits.
export const swScore = (written, level) => written === 'identifies' ? level : Math.min(level, 2);
export const CASES = [
  { written: 'identifies', level: 4, text: "文字指出了三者；技能良好；关联明显" },
  { written: 'missing', level: 4, text: "想法字段只写了标题；技能良好；关联明显" },
  { written: 'identifies', level: 5, text: "文字指出了三者；技能高级；有综合" },
  { written: 'unrelated', level: 3, text: "文字描述的是其他作品；技能中等" },
  { written: 'identifies', level: 3, text: "文字指出了三者；技能中等；关联不清楚" },
];
export const caseAt = s => { const c = cycle(s, 'rubric', CASES.length), k = CASES[c.k]; return { ...c, ...k, score: swScore(k.written, k.level), capped: swScore(k.written, k.level) < k.level }; };
export const WRITTEN_SHORT = { identifies: "指出了三者", missing: "缺少想法", unrelated: 'unrelated' };
export const WRITTEN = { identifies: "指出了材料、过程和想法", missing: "没有指出全部三者", unrelated: "与作品完全无关" };

// ---------- 7.5 critique: four ways of looking (CED 1.A.4, 1.E.1, 3.B.1) ----------
export const STEPS = [
  { key: 'describe', name: "描述", text: "说出那里有什么：把各个组成部分指出来并列出" },
  { key: 'analyze', name: "分析", text: "各个组成部分如何相互作用：什么与什么相连" },
  { key: 'interpret', name: "诠释", text: "基于个人经历和视角的理解" },
  { key: 'evaluate', name: "评价", text: "用证据把作品与具体标准作比较" },
];
export const CONTEXT = ['when', 'where', 'how', 'why', "由谁"];    // a work was made, and viewed (CED 1.C.4)

// ---------- 7.6 photographing the work (studio set-up hypothetical; the light law is the inverse square with the cosine) ----------
// a work W inches wide; lamps L inches from its centre, at ANG degrees to its surface. Light on a point x along the
// work from a lamp at (lx, lz): E = I · lz / r³ (inverse square times the cosine of the angle of incidence).
export const PHOTO = { W: 24, H: 18, L: 48, ANG: 45, cam: 60, tilt: 20 };
const rad = d => d * Math.PI / 180;
export const lampPos = side => [side * PHOTO.L * Math.cos(rad(PHOTO.ANG)), PHOTO.L * Math.sin(rad(PHOTO.ANG))];
export const lux = (x, lamps) => lamps.reduce((a, side) => { const [lx, lz] = lampPos(side), r = Math.hypot(x - lx, lz); return a + lz / r ** 3; }, 0);
// one lamp on the left: the far edge's light as a share of the near edge's; two lamps: the edge against the centre
export const ONE_LAMP = lux(PHOTO.W / 2, [-1]) / lux(-PHOTO.W / 2, [-1]);
export const TWO_LAMP = lux(PHOTO.W / 2, [-1, 1]) / lux(0, [-1, 1]);
// keystone: a work tilted by `tilt` degrees to the lens shows its far edge narrower: far ÷ near widths on the photo
export const keystone = (tilt, d = PHOTO.cam, h = PHOTO.H) => { const z = h / 2 * Math.sin(rad(tilt)); return (d - z) / (d + z); };
export const KEY = keystone(PHOTO.tilt);
export const photoU = u => ({ two: smooth(0.22, 0.3, u) * (1 - smooth(0.94, 1, u)), tilt: smooth(0.4, 0.48, u) * (1 - smooth(0.6, 0.68, u)), crop: smooth(0.72, 0.84, u) * (1 - smooth(0.94, 1, u)) });
export const photoStep = u => u < 0.26 ? "一盏灯：远的一侧暗下去" : u < 0.4 ? "两盏灯成 45°：光线均匀" : u < 0.64 ? `倾斜 ${PHOTO.tilt}°：远边缩短（梯形变形）` : u < 0.74 ? "重新与镜头垂直" : "裁切到作品的边缘";
// what ced.txt lists as images that do not support success
export const BAD_IMAGES = ['unclear', "失焦", "缺乏对比和细节", 'distorted', "过亮或过暗", 'incomplete', 'ambiguous', "背景干扰"];

// ---------- 7.7 the 2025 AP 2-D Art and Design scores (College Board, 48,798 students) ----------
export const DIST = [{ s: 5, p: 11.8 }, { s: 4, p: 29.3 }, { s: 3, p: 41.9 }, { s: 2, p: 13.6 }, { s: 1, p: 3.3 }];
export const N2025 = 48798;
export const PASS = Math.round(10 * DIST.filter(d => d.s >= 3).reduce((a, d) => a + d.p, 0)) / 10;   // 3 or higher
export const scoreU = u => smooth(0.04, 0.5, u) * (1 - smooth(0.9, 1, u));

// ---------- 7.8 choosing the five: ten candidate works, rated on the rubric's two visual criteria (hypothetical) ----------
// skill and mpi on the 1–5 levels; idea: is the written idea visually evident in the work?
export const POOL = [
  { skill: 4, mpi: 4, idea: true }, { skill: 3, mpi: 2, idea: false }, { skill: 5, mpi: 5, idea: true }, { skill: 4, mpi: 3, idea: true },
  { skill: 2, mpi: 2, idea: false }, { skill: 5, mpi: 4, idea: true }, { skill: 3, mpi: 3, idea: true }, { skill: 4, mpi: 5, idea: true },
  { skill: 5, mpi: 3, idea: false }, { skill: 4, mpi: 4, idea: true },
];
export const rank = w => w.skill + w.mpi + (w.idea ? 1 : 0);
export const CHOSEN = POOL.map((w, i) => i).sort((a, b) => rank(POOL[b]) - rank(POOL[a]) || a - b).slice(0, SW.works);
export const chooseU = u => ({ rise: smooth(0.2, 0.5, u) * (1 - smooth(0.88, 0.98, u)) });
