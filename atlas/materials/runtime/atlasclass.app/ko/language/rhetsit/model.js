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
  { key: 'exigence', name: "Exigence(계기)", q: "무엇이 글쓴이를 글쓰기로 이끌었는가?", text: "글쓴이에게 영감을 주고, 자극하고, 일으키거나 쓰도록 이끄는 상황의 일부" },
  { key: 'writer', name: "글쓴이", q: "누가, 어떤 입장에서 쓰는가?", text: "역할, 이력, 이해관계를 지니고 텍스트를 만드는 사람(또는 집단)" },
  { key: 'message', name: "메시지", q: "텍스트는 무엇을 말하는가?", text: "텍스트가 전달하는 중심 생각" },
  { key: 'purpose', name: "목적", q: "글쓴이는 무엇을 이루고자 하는가?", text: "글쓴이가 텍스트로 이루고자 하는 바. 하나 이상일 수 있다" },
  { key: 'audience', name: "방청객", q: "누구를 위한 글이며, 그들은 무엇을 믿고, 중시하고, 필요로 하는가?", text: "공유하는 믿음, 가치, 필요, 배경과 개인적인 믿음, 가치, 필요, 배경을 지닌 독자나 청취자" },
  { key: 'context', name: "맥락", q: "언제, 어디서, 어떤 자리에서?", text: "텍스트가 만들어지는 시간, 장소, 때와 상황" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "exigence: 무슨 일이 일어난다" : u < 0.26 ? "글쓴이가 자극을 받아 쓴다" : u < 0.6 ? "메시지가 청중을 향해 나아간다" : u < 0.88 ? "청중이 맥락 속에서 메시지를 받는다" : "그리고 다음 상황이 시작된다";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "알리기 위해", verb: "무슨 일이 일어났고 왜 일어났는지 설명한다" },
  { key: 'persuade', name: "설득하기 위해", verb: "청중이 믿는 바를 바꾼다" },
  { key: 'act', name: "행동하게 하기 위해", verb: "청중이 무언가를 하게 만든다" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "한 집단", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "두 번째 집단", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "세 번째 집단", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "1933년 3월 4일", place: "워싱턴의 국회의사당", occasion: "취임식", who: "프랭클린 루스벨트", form: "공식 연설", w: 1.3, h: 1.9 },
  { key: 'radio', time: "1933년 3월 12일", place: "라디오로 듣는 거실", occasion: "은행 위기에 관한 담화", who: "프랭클린 루스벨트", form: "쉬운 설명", w: 1.5, h: 1.1 },
  { key: 'letter', time: "1862년 8월 22일", place: "신문 지면에서", occasion: "비판자에게 보내는 공개 답신", who: "에이브러햄 링컨", form: "짧은 편지", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "역할 또는 직위", "청중과 공유하는 이해관계"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "경험, 역할, 공유하는 이해관계로 쌓은 신뢰" : u < 0.6 ? "편향된 낱말이 편견을 드러낸다" : u < 0.9 ? "이 청중에게서 신뢰도가 떨어진다" : "그리고 다시 얻어야 한다";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "청중이 공유하지 않는 비교", holds: false },
  { key: 'shared', name: "청중이 아는 비교", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "교육위원회", wants: "비용, 일정, 근거", register: 'formal' },
  { key: 'students', name: 'students', wants: "그들에게 무엇이 달라지고, 왜 그런가", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "서론: 방향을 잡고, 끌어들이고, 초점을 맞춘다" : w < 0.8 ? "본론: 추론의 흐름" : u < 0.92 ? "결론: 통일된 마무리, 처음과 이어진다" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["숫자로 답한 비용 문제", "양보한 다음 차이를 짚음", "학생들 자신에게서 나온 근거"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
