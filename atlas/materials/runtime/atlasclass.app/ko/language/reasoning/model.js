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
  { key: 'clause', name: "한 문장 안에서", text: "한 절의 생각이 다음 절로 이어짐" },
  { key: 'sentence', name: "한 문단 안에서", text: "한 문장의 생각이 다음 문장으로 이어짐" },
  { key: 'para', name: "한 글 안에서", text: "한 문단의 생각이 다음 문단으로 이어짐" },
];
export const PARAS = [3, 4, 3];                   // sentences in each paragraph
export const STRAY = { para: 1, sent: 2 };         // the off-topic sentence: paragraph 2, sentence 3

// ---------- repetition and parallel structure: the four freedoms (FDR, January 6, 1941) ----------
export const FREEDOMS = [
  { ord: "The first", name: "freedom of speech and expression", end: "everywhere in the world" },
  { ord: "The second", name: "freedom of every person to worship God in his own way", end: "everywhere in the world" },
  { ord: "The third", name: "freedom from want", end: "everywhere in the world" },
  { ord: "The fourth", name: "freedom from fear", end: "anywhere in the world" },
];
export const rowIn = (u, i) => smooth(0.04 + i * 0.13, 0.16 + i * 0.13, u) * (1 - smooth(0.92, 1, u));
export const threadIn = u => smooth(0.6, 0.78, u) * (1 - smooth(0.92, 1, u));

// ---------- transitions: each a bridge whose shape shows the relationship ----------
export const TRANS = [
  { key: 'addition', name: "첨가", words: ['also', 'furthermore', 'moreover', "in addition"], shape: "곧게 나란히", rel: "다음 생각이 같은 편에서 이 생각에 더해짐" },
  { key: 'similar', name: "비교", words: ['similarly', 'likewise', "in the same way"], shape: "나란한 두 개의 선로", rel: "다음 생각이 이 생각과 비슷함" },
  { key: 'contrast', name: "대조", words: ['however', 'but', 'yet', "by contrast", "on the other hand"], shape: "방향 전환", rel: "다음 생각이 이 생각에 맞섬" },
  { key: 'cause', name: "원인과 결과", words: ['therefore', 'so', "as a result", 'consequently', 'because'], shape: "상승", rel: "다음 생각이 이 생각에서 따라 나옴" },
  { key: 'example', name: "예시", words: ["예를 들면", "for instance", 'specifically'], shape: "한 계단 내려감", rel: "다음 생각이 이 생각의 한 사례임" },
  { key: 'concession', name: "인정", words: ['granted', 'admittedly', 'although', "of course", "while it is true"], shape: "상대편 쪽으로 나갔다가 돌아옴", rel: "필자가 상대편에 한 점을 인정한 다음 계속함" },
  { key: 'conclusion', name: "결론", words: ["in short", 'thus', "최종", 'ultimately'], shape: "넓은 층계참", rel: "다음 생각이 앞에서 나온 것을 요약함" },
];
export const transAt = s => part(s, 'bridges', TRANS.length);

// ---------- methods of development, on one shelf ----------
// core: named in REO-1.H ('some typical methods'); the others the CED's own examples use (classification) or every
// textbook does (exemplification)
export const METHODS = [
  { key: 'narr', name: "서술", core: true, text: "실제 경험에 대한 세부와 그 의미에 대한 성찰" },
  { key: 'desc', name: "묘사", core: true, text: "사물이나 생각의 특징 또는 감각적 세부" },
  { key: 'defn', name: "정의", core: true, text: "사물을 그것이게 하고 다른 것과 구별하는 특징" },
  { key: 'comp', name: "비교와 대조", core: true, text: "같은 범주 안에서의 닮은 점과 다른 점" },
  { key: 'cause', name: "인과", core: true, text: "원인과 그 결과, 또는 여러 원인과 하나의 결과" },
  { key: 'class', name: "분류", core: false, text: "하나의 원리로 사물을 종류별로 나누기" },
  { key: 'exem', name: "예시", core: false, text: "일반적인 주장을 사례로 보여 주기" },
];
export const DOMINOES = 6;
export const NARR = 4;                             // the events on the narration strip
export const COMP = ["해넘이란 무엇인가", "통나무", "비스듬한 자국", "종기", "죽은 나무"];   // Twain's like categories
export const CLASS_N = 9;                          // items sorted into three bins

// ---------- induction and deduction (Huxley's apples, 1863) ----------
export const APPLES = { tried: 2, law: "all hard and green apples are sour", verdict: "I will not have that apple" };
export const indU = u => ({ a1: smooth(0.03, 0.12, u), a2: smooth(0.14, 0.23, u), up: smooth(0.25, 0.42, u), law: smooth(0.36, 0.46, u), a3: smooth(0.5, 0.58, u), down: smooth(0.6, 0.74, u), verdict: smooth(0.74, 0.8, u), out: smooth(0.92, 1, u) });

// ---------- arranging an argument: the same four paragraphs in two orders (a made-up flood-wall argument) ----------
// year: when it happened; weight: how strongly it supports the claim (1–4)
export const FLOOD = [
  { name: "1927년 홍수", year: 1927, weight: 2 },
  { name: "1965년 홍수", year: 1965, weight: 1 },
  { name: "1993년 홍수", year: 1993, weight: 4 },
  { name: "2019년 아슬아슬하게 넘긴 일", year: 2019, weight: 3 },
];
export const ORDERS = [
  { key: 'chron', name: "시간순", by: f => f.year },
  { key: 'import', name: "중요도 순서", by: f => f.weight },
];
export const slotOf = (k, i) => FLOOD.map((f, j) => j).sort((a, b) => ORDERS[k].by(FLOOD[a]) - ORDERS[k].by(FLOOD[b])).indexOf(i);
// hold chronological, shuffle into importance, hold, shuffle back
export const arrW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));

// ---------- the writing question: where should the new sentence go? ----------
export const DRAFT = { n: 7, wrong: 2, right: 5 };   // tried after sentence 2, fits after sentence 5
export const insU = u => ({ hover: smooth(0.03, 0.12, u), try1: smooth(0.14, 0.26, u) * (1 - smooth(0.32, 0.42, u)), move: smooth(0.42, 0.52, u), try2: smooth(0.52, 0.66, u), out: smooth(0.92, 1, u) });
