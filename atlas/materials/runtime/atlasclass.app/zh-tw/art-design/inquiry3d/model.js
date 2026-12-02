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
export const PROMPT1 = "說明引導你的持續探究的探究問題。解釋你如何運用工具、研究與實驗（包括數位或 AI 輔助的發想，若有的話）來發展並精煉這個探究。如果使用了 AI 工具，請描述它們如何拓展你的提問、反思或概念理解，而不是它們如何產生成果。";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "有意識的提問過程，用來引導長時間的探索與發現",
  theme: "一組作品的主題",
  guides: "探究問題透過有方向的實驗、構圖選擇、媒材決定或概念深化，引導藝術與設計作品的創作過程，並產生可見的改變",
  exploration: "由探究問題引導的實驗與發現之旅",
};
export const NOT_INQUIRY = "只是說出主題或題材的問題或陳述，不是探究問題。";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "如果把實心塊打開會怎樣？" },
  { v: 0.3, q: "開口能擴大到多寬，這個塊體才會被看成框架？" },
  { v: 0.45, q: "如果開口一路貫穿到另一邊會怎樣？" },
  { v: 0.6, q: "為什麼空空的中心，看起來比周圍的壁面更重？" },
  { v: 0.72, q: "如果空洞是主題，而塊體只是它的框，會怎樣？" },
  { v: 0.84, q: "框架能薄到什麼程度，還撐得住空洞？" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "在散步時發現、被水磨損的一顆石頭（假設的體驗）";
export const FORMATS = ['drawing', 'photo', "材料樣本", 'model', "文字描述", "錄音"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "平衡", works: ["球體", "圓錐體", "環", "塊體"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "一個形體只靠多小的底面，還能站得住？", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "如果", q: "如果一座庇護所可以摺平，卻還能站起來會怎樣？", short: "摺平還能站起來？", r: [4, 5, 4] },
  { stem: "如果", q: "如果屋頂是編出來的而不是蓋出來的會怎樣？", short: "編織的屋頂？", r: [3, 3, 3] },
  { stem: 'how', q: "要用多少材料，才能圍出一個人可以坐進去的空間？", short: "多少材料？", r: [5, 5, 4] },
  { stem: 'how', q: "我要怎麼讓紙板看起來像石頭？", short: "紙板當石頭？", r: [2, 2, 2] },
  { stem: 'why', q: "為什麼封閉的空間讓人覺得安全？", short: "為什麼封閉讓人覺得安全", r: [4, 3, 4] },
  { stem: 'why', q: "為什麼大多數房子都是長方形？", short: "為什麼是長方形？", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["如果", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "六個問題，依提出順序" : u < 0.42 ? "依開頭方式分組" : u < 0.7 ? "依探索潛力排名" : u < 0.9 ? "排第一的那個引導整個探究" : "而且清單會保留下來";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "在學校畫廊的底座上", scale: 1, reads: ["一件曲線習作", "一個把手"] },
  { key: 'park', where: "在公園戶外，與門口同高", scale: 3, reads: ["一道門道", "可以走過去的東西"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "由誰"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "疊石", how: "一層一層往上堆", rel: 'aligns', why: "它同樣是一次一層往上堆" },
  { key: 'coil', name: "盤築成型的容器", how: "一條條黏土繩一圈壓一圈地接起來", rel: 'aligns', why: "它的圈就是盤條，用同樣的方式接起來" },
  { key: 'carve', name: "雕刻", how: "從一塊材料上去除", rel: 'challenges', why: "沒有任何去除：每個部分都是加上去的" },
  { key: 'open', name: "開放式組構", how: "桿件與板片圍著空間接合", rel: 'aligns', why: "它的縫隙讓內部空間也算數" },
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
  { m: 0, p: 0, i: 0, inherent: "細；會彎；撐得住一條線", interpreted: "圍籬、神經、空中的素描" },
  { m: 1, p: 1, i: 1, inherent: "輕；會摺；會破", interpreted: "信件、紀錄、脆弱" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["逐一指認每個組成部分", "檢視它們之間的連結", "來自小組的回饋", "修改薄弱的連結", "再看一次"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
