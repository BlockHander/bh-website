// Reasoning and organization: every list, count and timing the pages quote and the figure draws. The CED codes and
// wording are the AP English Language and Composition CED (effective Fall 2024); the exam weights are its p.107–111.
// The made-up drafts the figure stands for (the flood-wall argument, the seven-sentence draft) are illustrations, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 16, twoways: 16, commentary: 16, gap: 18, levels: 18, threads: 16, bridges: 28, shelf: 24, induct: 18, arrange: 18, insert: 16 };
export const STILL = { path: 9.5, twoways: 9, commentary: 11, gap: 7.2, levels: 8, threads: 13, bridges: 9, shelf: 10, induct: 13.5, arrange: 14, insert: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal turns: which turn, and how far through it
export const part = (s, key, n) => { const v = U(s, key) * n, k = Math.min(Math.floor(v), n - 1); return { k, u: v - k }; };

// ---------- the exam ----------
export const EXAM = { mcq: 45, minutes: 60, read: '13–16%', write: '11–14%', rowB: 4, essays: 3, points: 6 };

// ---------- the line of reasoning: a path of stones from evidence through claims to the thesis ----------
// kinds in order: e evidence, c claim (a body paragraph's point), t the thesis
export const PATH = ['e', 'e', 'c', 'e', 'e', 'c', 'e', 'e', 'c', 't'];
export const CLAIMS = PATH.filter(k => k === 'c').length;   // 3
export const STEPS = PATH.length;
// the walker: crosses in the first 80% of the run, waits at the thesis, fades out and starts again
export const walkAt = (u, n = STEPS) => (n - 1) * smooth(0.04, 0.8, u);
// the two ways a line of reasoning can run (REO-1.B thesis first; REO-1.A thesis last)
export const TWO = { first: ['t', 'c', 'e', 'c', 'e', 'c', 'e'], last: ['e', 'c', 'e', 'c', 'e', 'c', 't'] };

// ---------- commentary: a ramp from evidence up to the claim, built plank by plank; summary circles back ----------
export const PLANKS = 7;
export const comU = u => ({ build: smooth(0.04, 0.42, u), climb: smooth(0.46, 0.78, u), out: smooth(0.9, 1, u) });
export const SUMMARY_LAPS = 2;                     // the summary walker's laps per run: it ends where it began

// ---------- a gap in the reasoning (Paine's opponents: it flourished before, so it must stay) ----------
export const GAP = { stones: 5, missing: 2 };      // the stone that is not there
export const gapU = u => ({ walk: smooth(0.03, 0.3, u), stuck: u > 0.3 && u < 0.56, fill: smooth(0.56, 0.66, u), on: smooth(0.68, 0.88, u), out: smooth(0.92, 1, u) });

// ---------- coherence at three levels (REO-1.N), and one stray sentence (unity) ----------
export const LEVELS = [
  { key: 'clause', name: "在一個句子裡", text: "一個子句中的想法連到下一個子句" },
  { key: 'sentence', name: "在一個段落裡", text: "一個句子中的想法連到下一個句子" },
  { key: 'para', name: "在一篇文章裡", text: "一個段落中的想法連到下一個段落" },
];
export const PARAS = [3, 4, 3];                   // sentences in each paragraph
export const STRAY = { para: 1, sent: 2 };         // the off-topic sentence: paragraph 2, sentence 3

// ---------- repetition and parallel structure: the four freedoms (FDR, January 6, 1941) ----------
export const FREEDOMS = [
  { ord: "第一", name: "freedom of speech and expression", end: "everywhere in the world" },
  { ord: "第二", name: "freedom of every person to worship God in his own way", end: "everywhere in the world" },
  { ord: "第三", name: "freedom from want", end: "everywhere in the world" },
  { ord: "第四", name: "freedom from fear", end: "anywhere in the world" },
];
export const rowIn = (u, i) => smooth(0.04 + i * 0.13, 0.16 + i * 0.13, u) * (1 - smooth(0.92, 1, u));
export const threadIn = u => smooth(0.6, 0.78, u) * (1 - smooth(0.92, 1, u));

// ---------- transitions: each a bridge whose shape shows the relationship ----------
export const TRANS = [
  { key: 'addition', name: "附加", words: ['also', 'furthermore', 'moreover', "in addition"], shape: "一直向前，保持水平", rel: "下一個想法在同一側，補充這一個" },
  { key: 'similar', name: "比較", words: ['similarly', 'likewise', "in the same way"], shape: "兩條並排的軌道", rel: "下一個想法與這一個相似" },
  { key: 'contrast', name: "對比", words: ['however', 'but', 'yet', "by contrast", "on the other hand"], shape: "一個轉彎", rel: "下一個想法與這一個相反" },
  { key: 'cause', name: "因與果", words: ['therefore', 'so', "as a result", 'consequently', 'because'], shape: "向上升", rel: "下一個想法由這一個推得" },
  { key: 'example', name: "例子", words: ["例如", "for instance", 'specifically'], shape: "向下一階", rel: "下一個想法是這一個的一個個案" },
  { key: 'concession', name: "讓步", words: ['granted', 'admittedly', 'although', "of course", "while it is true"], shape: "伸向另一方，再折回來", rel: "作者先承認對方的一點，然後繼續" },
  { key: 'conclusion', name: "結論", words: ["in short", 'thus', "最終", 'ultimately'], shape: "寬闊的落點", rel: "下一個想法總結先前所說的" },
];
export const transAt = s => part(s, 'bridges', TRANS.length);

// ---------- methods of development, on one shelf ----------
// core: named in REO-1.H ('some typical methods'); the others the CED's own examples use (classification) or every
// textbook does (exemplification)
export const METHODS = [
  { key: 'narr', name: "敘事", core: true, text: "真實經驗的細節，並反思它們的意義" },
  { key: 'desc', name: "描寫", core: true, text: "事物或概念的特徵或感官細節" },
  { key: 'defn', name: "定義", core: true, text: "使一個事物成為它自己、並與其他事物區分開來的特徵" },
  { key: 'comp', name: "比較與對照", core: true, text: "同類之中的相同與相異之處" },
  { key: 'cause', name: "因果", core: true, text: "一個原因及其多個結果，或多個原因及其結果" },
  { key: 'class', name: "分類", core: false, text: "依單一原則把事物分成幾類" },
  { key: 'exem', name: "舉例", core: false, text: "以例子來展示一個一般的主張" },
];
export const DOMINOES = 6;
export const NARR = 4;                             // the events on the narration strip
export const COMP = ["日落是什麼", "原木", "斜斜的痕跡", "膿瘡", "枯樹"];   // Twain's like categories
export const CLASS_N = 9;                          // items sorted into three bins

// ---------- induction and deduction (Huxley's apples, 1863) ----------
export const APPLES = { tried: 2, law: "all hard and green apples are sour", verdict: "I will not have that apple" };
export const indU = u => ({ a1: smooth(0.03, 0.12, u), a2: smooth(0.14, 0.23, u), up: smooth(0.25, 0.42, u), law: smooth(0.36, 0.46, u), a3: smooth(0.5, 0.58, u), down: smooth(0.6, 0.74, u), verdict: smooth(0.74, 0.8, u), out: smooth(0.92, 1, u) });

// ---------- arranging an argument: the same four paragraphs in two orders (a made-up flood-wall argument) ----------
// year: when it happened; weight: how strongly it supports the claim (1–4)
export const FLOOD = [
  { name: "1927 年的洪水", year: 1927, weight: 2 },
  { name: "1965 年的洪水", year: 1965, weight: 1 },
  { name: "1993 年的洪水", year: 1993, weight: 4 },
  { name: "2019 年的險情", year: 2019, weight: 3 },
];
export const ORDERS = [
  { key: 'chron', name: "時間順序", by: f => f.year },
  { key: 'import', name: "重要性順序", by: f => f.weight },
];
export const slotOf = (k, i) => FLOOD.map((f, j) => j).sort((a, b) => ORDERS[k].by(FLOOD[a]) - ORDERS[k].by(FLOOD[b])).indexOf(i);
// hold chronological, shuffle into importance, hold, shuffle back
export const arrW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));

// ---------- the writing question: where should the new sentence go? ----------
export const DRAFT = { n: 7, wrong: 2, right: 5 };   // tried after sentence 2, fits after sentence 5
export const insU = u => ({ hover: smooth(0.03, 0.12, u), try1: smooth(0.14, 0.26, u) * (1 - smooth(0.32, 0.42, u)), move: smooth(0.42, 0.52, u), try2: smooth(0.52, 0.66, u), out: smooth(0.92, 1, u) });
