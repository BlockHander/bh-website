// Rhetorical situation: every number and step the pages quote and the figure draws. The situation is a paper diorama:
// a writer at a desk, an audience of pawns, the message as a sheet travelling between them, the exigence as a red
// spark, the context as the floor they stand on. Nothing here is data about real texts; the counts (pawns, blocks,
// candidates) are the figure's own. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { stage: 16, spark: 12, aim: 12, crowd: 16, context: 15, writer: 12, bridge: 12, two: 14, frame: 16, objection: 15, fit: 16 };
export const STILL = { stage: 9.6, spark: 2.9, aim: 2.6, crowd: 9.0, context: 2.5, writer: 6.4, bridge: 10.2, two: 9.5, frame: 12.6, objection: 8.4, fit: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.floor(c / d); return { k, u: (c - k * d) / d }; };

// ---------- the six components (RHS-1.A), in the order the loop shows them ----------
export const COMPONENTS = [
  { key: 'exigence', name: "Exigence（切迫した要因）", q: "何が書き手に書かせたか。", text: "書き手、聞き手、目的を促し、刺激し、引き起こす状況の一部" },
  { key: 'writer', name: "書き手", q: "誰が、どんな立場で書いているか。", text: "文章を作る人（または集団）。役割、経歴、利害をもつ" },
  { key: 'message', name: "メッセージ", q: "文章は何を言っているか。", text: "文章が伝える主な考え" },
  { key: 'purpose', name: "目的", q: "書き手は何を達成したいか。", text: "書き手が文章で達成したいこと。複数あることもある" },
  { key: 'audience', name: "聴衆", q: "誰に向けたもので、彼らは何を信じ、重んじ、必要としているか。", text: "読み手または聞き手。共通のまたは個別の信念、価値観、必要、背景をもつ" },
  { key: 'context', name: "コンテクスト", q: "いつ、どこで、どんな機会に。", text: "文章が作られる時、場所、機会" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "exigence：何かが起こる" : u < 0.26 ? "促された書き手が書く" : u < 0.6 ? "メッセージが聞き手に向かって進む" : u < 0.88 ? "聞き手がそれを、その背景の中で受け取る" : "そして次の状況が始まる";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "知らせる", verb: "何が起こったか、なぜかを説明する" },
  { key: 'persuade', name: "説得する", verb: "聞き手の信じることを変える" },
  { key: 'act', name: "行動を促す", verb: "聞き手に何かをさせる" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "1つ目のグループ", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "2つ目のグループ", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "3つ目のグループ", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "1933年3月4日", place: "ワシントンの議事堂", occasion: "就任式", who: "フランクリン・ルーズベルト", form: "正式な演説", w: 1.3, h: 1.9 },
  { key: 'radio', time: "1933年3月12日", place: "ラジオで聞く居間", occasion: "銀行危機についての語りかけ", who: "フランクリン・ルーズベルト", form: "平易な説明", w: 1.5, h: 1.1 },
  { key: 'letter', time: "1862年8月22日", place: "新聞で", occasion: "批判者への公開の返答", who: "エイブラハム・リンカーン", form: "短い手紙", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "役割または職", "聞き手と共有する利害"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "経験、役割、共有する利害から築かれる立場" : u < 0.6 ? "偏った言葉が偏見を表す" : u < 0.9 ? "この聞き手への信頼性が下がる" : "そして、もう一度勝ち取らなければならない";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "聞き手が共有しない比較", holds: false },
  { key: 'shared', name: "聞き手が知っている比較", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "教育委員会", wants: "費用、日程、証拠", register: 'formal' },
  { key: 'students', name: 'students', wants: "彼らに何が変わるか、そしてなぜか", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "導入：方向づけ、引き込み、焦点を定める" : w < 0.8 ? "本論：推論の筋道" : u < 0.92 ? "結び：まとまった終わりを、始まりに結びつける" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["数字で答えた費用の問題", "譲歩し、そして違いを示す", "生徒自身からの証拠"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
