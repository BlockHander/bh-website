// Inquiry and investigation: every number the pages quote and the figure draws. The rules and definitions are the
// College Board's (AP Art and Design Course and Exam Description, effective Fall 2026: Big Idea 1, LO 2.A, the
// Sustained Investigation rubric); the student, works, questions, ratings and viewers are invented, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 24, doc: 24, theme: 16, rank: 20, cycle: 25, context: 16, trad: 20, select: 24, evaluate: 20 };
export const STILL = { path: 21, doc: 1.2, theme: 13, rank: 15, cycle: 8.5, context: 4, trad: 2.5, select: 8.5, evaluate: 13.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the Sustained Investigation's writing (CED p. 40) ----------
export const SI = { images: 15, prompt: 850, materials: 150, processes: 350, tools: 200, citation: 200 };
export const PROMPT1 = "指出引导你持续探究的那个探究问题。说明你如何使用工具、研究和实验（包括数字化或 AI 辅助的构思，如适用）来发展和完善这个探究。如果使用了 AI 工具，请描述它们如何拓展了你的提问、反思或概念理解，而不是它们如何生成结果。";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "有意识的提问过程，用来引导长时间的探索与发现",
  theme: "一组作品的主题",
  guides: "探究问题引领艺术与设计作品的创作过程，通过有方向的实验、构图选择、材料决定或概念深化，产生可见的变化",
  exploration: "由探究引导的、实验与发现的旅程",
};
export const NOT_INQUIRY = "只是指出主题或题材的问题或陈述，不是探究。";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "如果把一个实心方块打开会怎样？" },
  { v: 0.3, q: "开口能扩大到多大，方块才会被读成框架？" },
  { v: 0.45, q: "如果开口一直穿透到底会怎样？" },
  { v: 0.6, q: "为什么空空的中心看上去比周围的壁更重？" },
  { v: 0.72, q: "如果空洞是主体，方块只是它的框会怎样？" },
  { v: 0.84, q: "框架能薄到什么程度，还撑得住空洞？" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "散步时捡到的一块被水冲磨穿的石头（假设的体验）";
export const FORMATS = ['drawing', 'photo', "材料样本", 'model', "文字描述", "声音录音"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "平衡", works: ["一个球", "一个圆锥", "一个环", "一个方块"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "一个形体能用多小的底面站住？", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "如果", q: "如果一个遮蔽所能折平又仍然立得住会怎样？", short: "折平又仍然立得住？", r: [4, 5, 4] },
  { stem: "如果", q: "如果屋顶是编出来而不是造出来的会怎样？", short: "编织的屋顶？", r: [3, 3, 3] },
  { stem: 'how', q: "用多少材料才能围出一个人能坐进去的空间？", short: "用多少材料？", r: [5, 5, 4] },
  { stem: 'how', q: "怎样让纸板看上去像石头？", short: "纸板当石头？", r: [2, 2, 2] },
  { stem: 'why', q: "为什么封闭的空间让人感到安全？", short: "为什么封闭让人感到安全", r: [4, 3, 4] },
  { stem: 'why', q: "为什么大多数房子是长方形？", short: "为什么是长方形？", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["如果", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "六个问题，按提出的顺序" : u < 0.42 ? "按开头方式分组" : u < 0.7 ? "按发现的潜力排序" : u < 0.9 ? "排第一的问题引导探究" : "清单也保留下来";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "在学校画廊的底座上", scale: 1, reads: ["一个曲线的研究", "一个把手"] },
  { key: 'park', where: "在公园的户外，与门同高", scale: 3, reads: ["一道门洞", "可以穿行的东西"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "由谁"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "叠石", how: "一层一层垒起来", rel: 'aligns', why: "它也是一层一层垒起来的" },
  { key: 'coil', name: "盘筑容器", how: "泥条一圈压一圈接合", rel: 'aligns', why: "它的圈就是泥条，接合方式相同" },
  { key: 'carve', name: "雕刻", how: "从块料上去掉材料", rel: 'challenges', why: "没有去掉任何东西：每一部分都是加上去的" },
  { key: 'open', name: "开放构造", how: "杆和板围着空间接合", rel: 'aligns', why: "它的缝隙让内部空间也算数" },
];

// ---------- 1.F: selecting materials, processes and ideas (hypothetical studio choices) ----------
export const SEL = {
  materials: ['wire', 'paper', 'clay', 'wood'],
  processes: ['bend', 'fold', 'model', 'carve'],
  ideas: ['tension', 'shelter', 'growth', 'memory'],
};
export const COMBOS = SEL.materials.length * SEL.processes.length * SEL.ideas.length;   // 64
// two picks per run: a material first, which raises questions about a process and an idea (EK 1.F.3)
export const PICKS = [
  { m: 0, p: 0, i: 0, inherent: "细；能弯；保持一条线", interpreted: "围栏、神经、空中的绘画" },
  { m: 1, p: 1, i: 1, inherent: "轻；能折；能撕", interpreted: "信件、记录、脆弱" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["识别每个组成部分", "看它们之间的联系", "来自小组的反馈", "修改薄弱的联系", "再看一次"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
