// The sustained investigation: every number and rule the pages quote and the figure draws. Requirements, weights,
// character limits, the writing prompts, the rubric's decision rules and the AI policy are the College Board's (AP Art
// and Design Course and Exam Description, Fall 2026, with its 2026-27 scoring guidelines and rubric terminology),
// quoted where the text says so. The student portfolio, its inquiry, its drafts and its year plan are hypothetical
// illustrations, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const RUN = { wall: 30, sort: 36, qtree: 24, thumbs: 18, select: 24, per: 24, doc: 16, mpi: 18, rowA: 27, rowB: 27, rowC: 18, rowD: 27, weights: 18, write: 20, ai: 24, year: 20 };
export const STILL = { wall: 26, sort: 22.6, qtree: 21, thumbs: 15, select: 10, per: 22, doc: 14, mpi: 15, rowA: 23, rowB: 14, rowC: 14, rowD: 23, weights: 4, write: 17, ai: 19, year: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam: two sections, no written exam (CED, Portfolio Exam Information) ----------
export const SI = { share: 60, images: 15, prompt: 850, rows: 4, top: 3 };   // Sustained Investigation: % of the score, images, characters per prompt
export const SW = { share: 40, works: 5 };                                   // Selected Works (Chapter 7)
export const READERS = 4;                                                     // each section is read by at least four readers
export const DEADLINE = "2027 年 5 月 7 日，美东时间晚上 11:59";
export const OPENS = "8月";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["通过练习、实验和修改进行持续探究", "对材料、过程和想法的持续探究", "材料、过程和想法的综合", "2-D 技能"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "图底关系", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "指出引导你持续探究的那个探究问题。说明你如何使用工具、研究和实验（包括数字化或 AI 辅助的构思，如适用）来发展和完善这个探究。如果使用了 AI 工具，请描述它们如何拓展了你的提问、反思或概念理解，而不是它们如何生成结果。",
  "描述你的持续探究如何通过练习、实验和修改发展起来。请说明你可能如何使用数字工具或 AI 进行构思、研究、实验或修改，以支持你的创作过程。描述你的反思和决策如何引导这些工具，强调作者身份和合乎伦理的使用。",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "使用的材料", max: 150 },
  { key: 'proc', name: "使用的过程", max: 350 },
  { key: 'dig', name: "数字工具", max: 200 },
  { key: 'size', name: "尺寸（高 × 宽 × 深，单位英寸）", max: null },
  { key: 'cite', name: "图像出处", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "我想知道，把同一个街角在不同时间印出的半透明版画叠起来，怎样才能表现一个地方在变化，却又保持不变。早期在拷贝纸上的试验，超过三层就发灰，所以我问自己：最少用几层，才能让每个时刻都看得清。我研究了套印版画家，也和一位研究光的朋友交谈；他们的问题引导我去试验透明度、明度和图层的顺序。我只用 AI 聊天列出关于记忆和地点的问题，然后选出并测试我自己的问题。";
export const SAMPLE1_LEN = SAMPLE1.length;

// ---------- the hypothetical running example: one student's fifteen images ----------
// kind: a finished work, a process image (a study, a test), or a detail (a close-up of a work). h: the hour the print
// was made (its red disc sits high at noon, low at dawn and dusk); n: how many translucent layers it carries.
export const WALL = [
  { kind: 'work', h: 7, n: 1 }, { kind: 'work', h: 9, n: 1 }, { kind: 'process', h: 12, n: 3 }, { kind: 'work', h: 12, n: 2 }, { kind: 'work', h: 15, n: 2 },
  { kind: 'work', h: 17, n: 3 }, { kind: 'process', h: 19, n: 4 }, { kind: 'work', h: 7, n: 3 }, { kind: 'detail', h: 7, n: 3 }, { kind: 'work', h: 10, n: 3 },
  { kind: 'process', h: 14, n: 2 }, { kind: 'work', h: 14, n: 3 }, { kind: 'work', h: 18, n: 3 }, { kind: 'work', h: 20, n: 2 }, { kind: 'work', h: 12, n: 3 },
];
export const KIND_N = k => WALL.filter(w => w.kind === k).length;
export const WALL_COLS = 5;
export const wallShown = u => Math.min(SI.images, Math.floor(smooth(0.03, 0.8, u) * SI.images + 1e-9) + 1) * (u < 0.94 ? 1 : 0);

// ---------- 6.2 inquiry or theme? (the rubric's decision rule for row A, applied to hypothetical statements) ----------
// inquiry: the statement describes discovery and exploration; a question or a statement that merely identifies a
// theme or a topic is not an inquiry.
export const STATEMENTS = [
  { text: "我的持续探究是关于我的祖母。", inquiry: false, why: "指出了一个对象：一个主题" },
  { text: "把同一条街在不同时间印出的半透明版画叠起来，怎样才能表现一个地方在变化，同时又保持不变？", inquiry: true, why: "在一个想法（变化）上试验一种过程（叠层），对发现保持开放" },
  { text: "什么是身份？", inquiry: false, why: "是个问题，但只指出了一个主题" },
  { text: "我要测试，一个重复的图案可以被放大、套印和裁切到什么程度，观者才不再把它看作图案。", inquiry: true, why: "一句陈述，说明将要测试和发现什么" },
  { text: "气候变化及其对世界的影响。", inquiry: false, why: "一个题材" },
  { text: "如果我把一张拥挤的城市地图简化成线、形和层，一次只处理一条交通线路，会发生什么？", inquiry: true, why: "关于材料、过程和想法的“如果……会怎样”" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "叠加透明图像怎样才能表现记忆？", when: "9月", found: "拷贝纸超过三层就发灰" },
  { q: "用多少层半透明层，才能让一条街的每个时刻都看得清？", when: "12月", found: "观者先读最上面一层，把最下面一层当作背景" },
  { q: "图层的顺序怎样才能决定观者最先记住哪个时刻？", when: "3月", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "材料样本", 'models', "文字描述", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "拷贝纸", inherent: ['translucent', 'thin', "湿了会起皱"], interpreted: ['fragile', 'ghostly', "某样东西的复制品"] };
export const SOURCES = [
  { name: "间接研究", text: "版画家如何套印多个图层" },
  { name: "直接研究", text: "向研究光的人提出的问题" },
  { name: "一种传统", text: "与叠层纸艺的传统作比较" },
];
export const ASKS = [{ to: "过程", q: "这种材料可以怎样使用？" }, { to: "想法", q: "它带有哪些概念和内涵？" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "对材料、过程和/或想法的反复使用",
  experimentation: "对材料、过程和/或想法的试验",
  revision: "修改、澄清或重新构想作品和想法",
  inquiry: "有意识的提问过程，用来引导长时间的探索与发现",
  theme: "一组作品的主题",
  synthesis: "通过学生有意识的决定和操作，把材料、过程和想法整合成一个统一的结果",
  development: "在持续探究中推进或深化一个探究问题（通过对材料、过程和想法的深入探索）",
  guides: "探究问题引领艺术与设计作品的创作过程，通过有方向的实验、构图选择、材料决定或概念深化，产生可见的变化",
  processDoc: "发展过程的证据，用来证明作者身份。它可以包括被引用的、支持参考或想法发展的证据，但不代表最终作品。",
  automated: "主要由软件或工具的功能产生、用户只做极少的主动操作的视觉内容，例如滤镜、生成式 AI 或一步完成的效果。",
  preponderance: "超过一半",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "原样" }, { v: "不透明度减半" }, { v: "比例加倍" }, { v: "明度变深" }, { v: "图层顺序对调" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["缩略图草稿", "明度习作", "试印", "成品"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "材料", def: "学生直接使用的实体或数字的物质、工具或媒介" },
  { key: 'processes', name: "过程", def: "用来发展和创作作品的行动与决定" },
  { key: 'ideas', name: "想法", def: "用来创作作品的概念（在视觉上或文字中可见）" },
];
export const MPI_STATES = ["几乎没有视觉关联", "视觉关联明显", "明显，并且体现出综合"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "探究", weight: 20, steps: [
    { q: "书面证据是否通过描述发现与探索来指出一个探究问题？", short: "书面证据指出了探究问题？", no: 1 },
    { q: "视觉证据是否体现了对探究问题的探索？", short: "视觉证据显示了探索？", no: 1 },
    { q: "探究问题是否引导了持续探究的发展？", short: "探究问题引导了发展？", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "是否有练习、实验和修改的视觉证据？并且 练习、实验和修改的视觉证据是否与持续探究相关？", short: "有视觉证据且相关？", no: 1 },
    { q: "练习、实验和修改的书面证据是否与持续探究相关？", short: "书面证据相关？", no: 1 },
    { q: "练习、实验和修改的视觉证据是否体现了持续探究的发展？并且 书面证据是否描述了持续探究如何通过练习、实验和修改发展起来？", short: "视觉证据显示发展，书面证据描述发展？", no: 2 }], yes: 3 },
  C: { name: "材料、过程和想法", weight: 30, steps: [
    { q: "材料、过程和想法之间是否有视觉关联的证据？", short: "有视觉关联？", no: 1 },
    { q: "材料、过程和想法之间的视觉关联是否体现了综合？", short: "体现了综合？", no: 2 }], yes: 3 },
  D: { name: "2-D 技能", weight: 20, steps: [
    { q: "视觉证据中是否有一些作品具备良好（熟练）的技能？", short: "有些作品良好？", no: 1 },
    { q: "视觉证据中是否有一些作品具备高级（高度发展）的技能？", short: "有些作品高级？", no: 2 },
    { q: "所有作品的视觉证据是否涵盖从良好到高级的一系列技能？", short: "所有作品从良好到高级？", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["书面证据没有指出探究问题。", "书面证据指出了探究问题，并且视觉证据体现了对探究问题的探索。", "书面证据指出了探究问题，并且视觉证据体现了探究问题，并且探究问题引导了持续探究的发展。"],
  B: ["练习、实验和修改的视觉证据与持续探究无关。", "练习、实验和修改的视觉证据和书面证据与持续探究相关。", "练习、实验和修改的视觉证据体现了持续探究的发展，并且书面证据描述了持续探究如何通过练习、实验和修改发展起来。"],
  C: ["几乎没有材料、过程和想法之间视觉关联的证据。", "材料、过程和想法之间的视觉关联明显。", "材料、过程和想法之间的视觉关联明显，并体现出综合。"],
  D: ["视觉证据显示出初级和中等的2-D 技能。", "视觉证据显示出中等和良好的2-D 技能。", "视觉证据显示出良好和高级的2-D 技能。"],
};
export const LEVELS = { rudimentary: "刚刚出现或尚未发展", moderate: 'adequate', good: 'proficient', advanced: "高度发展" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "写下“我的探究是关于海洋的”", ans: [false, false, false] }, { who: "陈述了一个探究问题；作品探索了它，但到第 5 张图像就不再变化", ans: [true, true, false] }, { who: "陈述了一个探究问题；作品中的每一次变化都在回应它", ans: [true, true, true] }],
  B: [{ who: "作品在互不相关的题材之间跳来跳去；没有什么把它们联系到同一项探究上", ans: [false, false, false] }, { who: "测试与探究问题相关；文字只列出步骤，没有写变化", ans: [true, true, false] }, { who: "测试明显推动了作品；文字解释了如何推动", ans: [true, true, true] }],
  C: [{ who: "材料是随意选的；没有什么把它们与想法联系起来", ans: [false, false] }, { who: "图层适合想法，但有些作品感觉是拼凑的", ans: [true, false] }, { who: "叠层本身就是想法：每张版画就是一个时刻", ans: [true, true] }],
  D: [{ who: "形状犹豫不决，明度始终是平的", ans: [false, false, false] }, { who: "多数作品良好，一件高级，几件较弱", ans: [true, true, false] }, { who: "十五件全部从良好到高级", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "作品集 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "作品集 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "作品集 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "我在此声明，这份作品集中的所有作品都是我自己完成的，这些图像如实反映了我的实际作品。";
export const PREEXISTING = ["对任何已有作品给予充分的署名。", "要超越单纯的复制，通过练习、实验和修改，展示你对材料、过程和想法可观察的转化。最终作品必须以新的或出人意料的方式，对已有作品提供可证明的、新鲜的视角和诠释。"];
export const AI_ALLOWED = ["生成式 AI 可以用于艺术创作过程的早期阶段（例如研究、构思、练习、实验和修改）。", "非生成式 AI 可以在艺术创作过程的所有阶段用来编辑学生自己创作的图像。"];
export const AI_NOT = ["禁止使用生成式 AI 工具创作最终提交的作品。", "禁止在最终提交的作品中使用数字编辑工具内嵌的生成式 AI 功能。任何生成或插入新内容的 AI 功能，即使是通过本来允许使用的软件调用的，也算作生成式。"];
export const AI_SCORING = "如果最终提交的作品（即不是过程记录）中含有生成式 AI 图像，不要把它作为证据计分，只对图像中由学生自己创作的部分评分。";
export const AI_NOT_MATERIAL = "AI 工具可以辅助构思或研究，但在评分时不算作材料或过程。";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "最终提交的作品"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["8 月", "9 月", "10 月", "11 月", "12 月", "1 月", "2 月", "3 月", "4 月", "5月"];
export const PLAN = [
  { m: "8 月", add: 0, task: "产生各种可能；记录经历" },
  { m: "9 月", add: 1, task: "起草探究问题；最初的测试" },
  { m: "10 月", add: 2, task: "练习和实验" },
  { m: "11 月", add: 2, task: "实验；第一次评议" },
  { m: "12 月", add: 2, task: "根据发现修改探究问题" },
  { m: "1 月", add: 2, task: "创作、记录、评价" },
  { m: "2 月", add: 2, task: "修改作品；第二次评议" },
  { m: "3 月", add: 2, task: "创作；拍下每个阶段" },
  { m: "4 月", add: 2, task: "挑选并排序 15 张图像；起草文字" },
  { m: "5月", add: 0, task: `在 ${DEADLINE} 前提交` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
