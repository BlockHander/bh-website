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
  { key: 'exigence', name: 'Exigence', q: 'What prompted the writer to write?', text: 'the part of the situation that inspires, stimulates, provokes or prompts the writer' },
  { key: 'writer', name: 'Writer', q: 'Who is writing, and from what position?', text: 'the person (or group) who creates the text, with a role, a history and a stake' },
  { key: 'message', name: 'Message', q: 'What is the text saying?', text: 'the main idea the text conveys' },
  { key: 'purpose', name: 'Purpose', q: 'What does the writer hope to accomplish?', text: 'what the writer hopes to accomplish with the text; there may be more than one' },
  { key: 'audience', name: 'Audience', q: 'Who is it for, and what do they believe, value and need?', text: 'the readers or listeners, with shared and individual beliefs, values, needs and backgrounds' },
  { key: 'context', name: 'Context', q: 'When, where and on what occasion?', text: 'the time, place and occasion the text is created within' },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? 'exigence: something happens' : u < 0.26 ? 'the writer, prompted, writes' : u < 0.6 ? 'the message travels toward its audience' : u < 0.88 ? 'the audience receives it, in its context' : 'and the next situation begins';
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: 'to inform', verb: 'explain what happened and why' },
  { key: 'persuade', name: 'to persuade', verb: 'change what the audience believes' },
  { key: 'act', name: 'to move to action', verb: 'get the audience to do something' },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: 'one group', n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: 'a second group', n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: 'a third group', n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: 'March 4, 1933', place: 'the Capitol, Washington', occasion: 'an inauguration', who: 'Franklin Roosevelt', form: 'a formal address', w: 1.3, h: 1.9 },
  { key: 'radio', time: 'March 12, 1933', place: 'living rooms, by radio', occasion: 'a talk on the banking crisis', who: 'Franklin Roosevelt', form: 'a plain explanation', w: 1.5, h: 1.1 },
  { key: 'letter', time: 'August 22, 1862', place: 'in the newspapers', occasion: 'a public reply to a critic', who: 'Abraham Lincoln', form: 'a short letter', w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', 'role or office', 'a stake shared with the audience'];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? 'standing built from experience, role and a shared stake' : u < 0.6 ? 'a loaded word reveals a bias' : u < 0.9 ? 'credibility with this audience drops' : 'and must be earned again';

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: 'a comparison the audience does not share', holds: false },
  { key: 'shared', name: 'a comparison the audience knows', holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: 'the school board', wants: 'cost, schedules, evidence', register: 'formal' },
  { key: 'students', name: 'students', wants: 'what changes for them, and why', register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? 'the introduction: orient, engage, focus' : w < 0.8 ? 'the body: the line of reasoning' : u < 0.92 ? 'the conclusion: a unified end, tied back to the start' : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ['It costs too much.', 'It has been tried and failed.', 'Students will not use it.'];
export const ANSWERS = ['a cost answered with numbers', 'a concession, then a difference', 'evidence from students themselves'];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
