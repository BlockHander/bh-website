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
  { key: 'exigence', name: "缘起", q: "是什么促使作者写作?", text: "情境中激励、刺激、引发或促使作者写作的那一部分" },
  { key: 'writer', name: "作者", q: "谁在写,处在什么位置?", text: "创作文本的人(或群体),有角色、经历和利害关系" },
  { key: 'message', name: "消息", q: "文本在说什么?", text: "文本传达的主旨" },
  { key: 'purpose', name: "目的", q: "作者希望达成什么?", text: "作者希望通过文本达成的事;可以不止一个" },
  { key: 'audience', name: "观众", q: "它写给谁,他们相信、看重和需要什么?", text: "读者或听众,有共同的和各自的信念、价值观、需要和背景" },
  { key: 'context', name: "语境", q: "何时、何地、在什么场合?", text: "文本产生时所处的时间、地点和场合" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "缘起:发生了某事" : u < 0.26 ? "作者受到促动,提笔写作" : u < 0.6 ? "信息飞向它的受众" : u < 0.88 ? "受众在其背景环境中接收到它" : "下一个情境开始了";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "告知", verb: "解释发生了什么以及为什么" },
  { key: 'persuade', name: "说服", verb: "改变受众的信念" },
  { key: 'act', name: "促使行动", verb: "让受众去做某事" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "第一组", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "第二组", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "第三组", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "1933 年 3 月 4 日", place: "国会大厦,华盛顿", occasion: "一次就职典礼", who: "富兰克林·罗斯福", form: "一次正式演说", w: 1.3, h: 1.9 },
  { key: 'radio', time: "1933 年 3 月 12 日", place: "客厅里,通过收音机", occasion: "一场关于银行危机的谈话", who: "富兰克林·罗斯福", form: "一番平实的说明", w: 1.5, h: 1.1 },
  { key: 'letter', time: "1862 年 8 月 22 日", place: "在报纸上", occasion: "对一位批评者的公开回复", who: "亚伯拉罕·林肯", form: "一封短信", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "职务或职位", "与受众共有的利害关系"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "由经历、职位和共同利害关系建立的信誉" : u < 0.6 ? "一个带倾向的词暴露了偏见" : u < 0.9 ? "在这个受众面前的可信度下降" : "必须重新赢得";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "受众不熟悉的比较", holds: false },
  { key: 'shared', name: "受众熟悉的比较", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "学校董事会", wants: "费用、日程、论据", register: 'formal' },
  { key: 'students', name: 'students', wants: "对他们有什么变化,以及为什么", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "引言:引导、吸引、聚焦" : w < 0.8 ? "正文:推理思路" : u < 0.92 ? "结论:一个统一的结尾,回扣开头" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["用数字回应费用问题", "先让步,再指出差别", "来自学生自己的论据"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
