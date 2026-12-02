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
export const PROMPT1 = "あなたの持続的探究を導いた問いを明らかにしましょう。この問いを発展させ、磨き上げるために、道具、リサーチ、実験（該当する場合は、デジタルやAIを使ったアイデア出しも含む）をどのように使ったかを説明してください。AIツールを使った場合は、AIがどのように問い、振り返り、概念の理解を広げたかを書き、AIが結果をどう生み出したかは書かないでください。";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "時間をかけて探索と発見を導く、問いかけの意図的なプロセス",
  theme: "一連の作品の主題",
  guides: "問いが、方向づけられた実験、構図の選択、素材の判断、概念の深まりを通して、アートとデザインの作品づくりを導き、目に見える変化をもたらすこと",
  exploration: "問いに導かれた実験と発見の旅",
};
export const NOT_INQUIRY = "テーマやトピックを挙げているだけの問いや文は、問いではない。";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "もし、ずっしりした塊に開口部をあけたら？" },
  { v: 0.3, q: "開口部をどこまで広げると、塊は枠に見えるだろうか。" },
  { v: 0.45, q: "もし、開口部が向こう側まで貫通したら？" },
  { v: 0.6, q: "なぜ、空っぽの中心のほうが、まわりの壁より重く感じられるのだろう。" },
  { v: 0.72, q: "もし、空洞を主題にして、塊をその枠にしたら？" },
  { v: 0.84, q: "枠をどこまで細くしても、空洞を支えられるだろうか。" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "散歩の途中で見つけた、水に削られて穴のあいた石（仮の体験）";
export const FORMATS = ['drawing', 'photo', "素材見本", 'model', "文章による記述", "録音"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "バランス", works: ["球", "円錐", "輪", "塊"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "立体は、底面のどこまで小さくして立てるだろうか。", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "もし", q: "もし、シェルターが平らにたためて、それでも立てたら？", short: "平らにたたんでも立つ？", r: [4, 5, 4] },
  { stem: "もし", q: "もし、屋根を建てるのではなく編んだら？", short: "編んだ屋根？", r: [3, 3, 3] },
  { stem: 'how', q: "人が座れる空間を囲うのに、どこまで少ない素材ですむだろうか。", short: "どこまで少ない素材で？", r: [5, 5, 4] },
  { stem: 'how', q: "どうすれば、段ボールを石のように見せられるだろう。", short: "石に見える段ボール？", r: [2, 2, 2] },
  { stem: 'why', q: "なぜ、囲まれた空間は安心できるのだろう。", short: "なぜ囲まれると安心？", r: [4, 3, 4] },
  { stem: 'why', q: "なぜ、家の多くは四角いのだろう。", short: "なぜ四角？", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["もし", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "出てきた順に並べた6つの問い" : u < 0.42 ? "問いの始まり方でグループ分け" : u < 0.7 ? "発見の可能性で順位づけ" : u < 0.9 ? "1位の問いが探究を導く" : "リストは残しておく";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "学校のギャラリーの台座の上", scale: 1, reads: ["曲線のスタディ", "持ち手"] },
  { key: 'park', where: "公園の屋外、戸口の高さ", scale: 3, reads: ["門", "くぐり抜けるもの"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "誰によって"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "積み石", how: "一段ずつ積み上げる", rel: 'aligns', why: "これも一段ずつ積み上げて作る" },
  { key: 'coil', name: "ひも作りの器", how: "粘土のひもを輪にして重ねてつなぐ", rel: 'aligns', why: "輪はひもで、同じようにつないである" },
  { key: 'carve', name: "カービング", how: "塊から素材を取り除く", rel: 'challenges', why: "何も取り除かず、すべての部分を足していく" },
  { key: 'open', name: "開いた構成", how: "棒と板を、空間を囲むようにつなぐ", rel: 'aligns', why: "すき間によって内側の空間が作品の一部になる" },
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
  { m: 0, p: 0, i: 0, inherent: "細い、曲がる、線を保つ", interpreted: "柵、神経、空中のドローイング" },
  { m: 1, p: 1, i: 1, inherent: "軽い、折れる、破れる", interpreted: "手紙、記録、もろさ" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["それぞれの構成要素を見きわめる", "つながりを見る", "グループからのフィードバック", "弱いつながりを直す", "もう一度見る"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
