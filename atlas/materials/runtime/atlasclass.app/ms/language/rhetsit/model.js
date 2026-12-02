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
  { key: 'exigence', name: "Exigence", q: "Apakah yang mendorong penulis menulis?", text: "bahagian situasi yang mengilhamkan, merangsang, mencetuskan atau mendorong penulis" },
  { key: 'writer', name: "Penulis", q: "Siapa yang menulis, dan dari kedudukan apa?", text: "orang (atau kumpulan) yang mencipta teks, dengan peranan, sejarah dan kepentingan" },
  { key: 'message', name: "Mesej", q: "Apakah yang dikatakan teks itu?", text: "idea utama yang disampaikan teks" },
  { key: 'purpose', name: "Tujuan", q: "Apakah yang penulis harap capai?", text: "apa yang penulis harap capai dengan teks itu; mungkin lebih daripada satu" },
  { key: 'audience', name: "Penonton", q: "Untuk siapa, dan apa yang mereka percaya, hargai dan perlukan?", text: "pembaca atau pendengar, dengan kepercayaan, nilai, keperluan dan latar belakang yang dikongsi dan yang peribadi" },
  { key: 'context', name: "Konteks", q: "Bila, di mana dan pada majlis apa?", text: "masa, tempat dan majlis tempat teks itu dicipta" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "exigence: sesuatu berlaku" : u < 0.26 ? "penulis, terdorong, menulis" : u < 0.6 ? "mesej itu bergerak ke arah khalayaknya" : u < 0.88 ? "khalayak menerimanya, dalam konteksnya" : "dan situasi seterusnya bermula";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "untuk memaklumkan", verb: "menerangkan apa yang berlaku dan mengapa" },
  { key: 'persuade', name: "untuk memujuk", verb: "mengubah apa yang dipercayai khalayak" },
  { key: 'act', name: "untuk menggerakkan tindakan", verb: "membuat khalayak melakukan sesuatu" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "satu kumpulan", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "kumpulan kedua", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "kumpulan ketiga", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "4 Mac 1933", place: "Capitol, Washington", occasion: "satu upacara perasmian", who: "Franklin Roosevelt", form: "ucapan rasmi", w: 1.3, h: 1.9 },
  { key: 'radio', time: "12 Mac 1933", place: "ruang tamu, melalui radio", occasion: "ceramah tentang krisis perbankan", who: "Franklin Roosevelt", form: "penjelasan yang mudah", w: 1.5, h: 1.1 },
  { key: 'letter', time: "22 Ogos 1862", place: "dalam akhbar", occasion: "balasan awam kepada seorang pengkritik", who: "Abraham Lincoln", form: "sepucuk surat pendek", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "peranan atau jawatan", "kepentingan yang dikongsi dengan khalayak"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "kedudukan yang dibina daripada pengalaman, peranan dan kepentingan bersama" : u < 0.6 ? "perkataan yang sarat bias mendedahkan prasangka" : u < 0.9 ? "kredibiliti dengan khalayak ini jatuh" : "dan mesti diperoleh semula";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "perbandingan yang tidak dikongsi khalayak", holds: false },
  { key: 'shared', name: "perbandingan yang diketahui khalayak", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "lembaga sekolah", wants: "kos, jadual, bukti", register: 'formal' },
  { key: 'students', name: 'students', wants: "apa yang berubah bagi mereka, dan mengapa", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "pengenalan: mengorientasikan, melibatkan, menumpukan" : w < 0.8 ? "isi: rangkaian penaakulan" : u < 0.92 ? "kesimpulan: penutup yang padu, dikaitkan kembali dengan permulaan" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["kos dijawab dengan angka", "satu konsesi, kemudian satu perbezaan", "bukti daripada pelajar sendiri"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
