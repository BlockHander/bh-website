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
  { key: 'exigence', name: "急迫情境（exigence）", q: "是什麼促使作者寫作？", text: "情境中激發、刺激、挑起或促成作者寫作的部分" },
  { key: 'writer', name: "作者", q: "誰在寫作，站在什麼位置？", text: "創作文本的人（或團體），有角色、有經歷、有利害關係" },
  { key: 'message', name: "訊息", q: "文本在說什麼？", text: "文本傳達的主旨" },
  { key: 'purpose', name: "目的", q: "作者希望達成什麼？", text: "作者希望藉文本達成的事；可以不只一個" },
  { key: 'audience', name: "觀眾", q: "它是寫給誰的？他們相信什麼、重視什麼、需要什麼？", text: "讀者或聽眾，有共同與個別的信念、價值觀、需求和背景" },
  { key: 'context', name: "脈絡", q: "在何時、何地、什麼場合？", text: "文本寫成時所處的時間、地點與場合" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "急迫情境：有事發生" : u < 0.26 ? "受到促發，作者提筆寫作" : u < 0.6 ? "訊息朝著受眾前進" : u < 0.88 ? "受眾在自己的時空背景中接收到它" : "下一個情境隨即展開";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "告知", verb: "說明發生了什麼事，以及為什麼" },
  { key: 'persuade', name: "說服", verb: "改變受眾的信念" },
  { key: 'act', name: "促使行動", verb: "讓受眾去做某件事" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "一個群體", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "第二個群體", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "第三個群體", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "1933 年 3 月 4 日", place: "華盛頓的國會山莊", occasion: "一場就職典禮", who: "富蘭克林·羅斯福", form: "一場正式演說", w: 1.3, h: 1.9 },
  { key: 'radio', time: "1933 年 3 月 12 日", place: "客廳裡，透過收音機", occasion: "一場關於銀行危機的談話", who: "富蘭克林·羅斯福", form: "一段淺顯的說明", w: 1.5, h: 1.1 },
  { key: 'letter', time: "1862 年 8 月 22 日", place: "在報紙上", occasion: "對一位批評者的公開回覆", who: "亞伯拉罕·林肯", form: "一封短信", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "職務或官職", "與受眾共有的利害關係"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "由經歷、職務和共同利害關係所建立的信譽" : u < 0.6 ? "一個帶偏見的詞洩漏了立場" : u < 0.9 ? "在這群受眾面前的可信度下降" : "必須重新贏回";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "受眾不認同的比較", holds: false },
  { key: 'shared', name: "受眾熟悉的比較", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "學校董事會", wants: "成本、時程、證據", register: 'formal' },
  { key: 'students', name: 'students', wants: "對他們有什麼改變，以及為什麼", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "引言：引導方向、吸引注意、聚焦" : w < 0.8 ? "主體：推理脈絡" : u < 0.92 ? "結論：統一的結尾，回扣開頭" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["以數字回應成本問題", "先讓步，再指出差異", "來自學生本身的證據"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
