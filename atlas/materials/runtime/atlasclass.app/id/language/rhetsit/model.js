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
  { key: 'exigence', name: "Eksigensi", q: "Apa yang mendorong penulis menulis?", text: "bagian situasi yang mengilhami, merangsang, memancing, atau mendorong penulis" },
  { key: 'writer', name: "Penulis", q: "Siapa yang menulis, dan dari posisi apa?", text: "orang (atau kelompok) yang membuat teks, dengan peran, riwayat, dan kepentingan" },
  { key: 'message', name: "Pesan", q: "Apa yang dikatakan teks?", text: "gagasan utama yang disampaikan teks" },
  { key: 'purpose', name: "Tujuan", q: "Apa yang ingin dicapai penulis?", text: "apa yang diharapkan penulis dicapai lewat teks; bisa lebih dari satu" },
  { key: 'audience', name: "Penonton", q: "Untuk siapa, dan apa yang mereka yakini, hargai, dan butuhkan?", text: "para pembaca atau pendengar, dengan keyakinan, nilai, kebutuhan, dan latar belakang yang dimiliki bersama maupun perseorangan" },
  { key: 'context', name: "Konteks", q: "Kapan, di mana, dan pada kesempatan apa?", text: "waktu, tempat, dan kesempatan tempat teks dibuat" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "eksigensi: sesuatu terjadi" : u < 0.26 ? "penulis, terdorong, menulis" : u < 0.6 ? "pesan bergerak menuju audiensnya" : u < 0.88 ? "audiens menerimanya, dalam konteksnya" : "dan situasi berikutnya dimulai";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "untuk menginformasikan", verb: "jelaskan apa yang terjadi dan mengapa" },
  { key: 'persuade', name: "untuk membujuk", verb: "ubah apa yang diyakini audiens" },
  { key: 'act', name: "untuk menggerakkan ke tindakan", verb: "buat audiens melakukan sesuatu" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "satu kelompok", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "kelompok kedua", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "kelompok ketiga", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "4 Maret 1933", place: "Capitol, Washington", occasion: "sebuah pelantikan", who: "Franklin Roosevelt", form: "sebuah pidato resmi", w: 1.3, h: 1.9 },
  { key: 'radio', time: "12 Maret 1933", place: "ruang keluarga, lewat radio", occasion: "sebuah pembicaraan tentang krisis perbankan", who: "Franklin Roosevelt", form: "penjelasan yang lugas", w: 1.5, h: 1.1 },
  { key: 'letter', time: "22 Agustus 1862", place: "di surat kabar", occasion: "balasan terbuka kepada seorang pengkritik", who: "Abraham Lincoln", form: "sebuah surat singkat", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "peran atau jabatan", "kepentingan yang sama dengan audiens"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "kedudukan yang dibangun dari pengalaman, peran, dan kepentingan bersama" : u < 0.6 ? "sebuah kata bermuatan mengungkap bias" : u < 0.9 ? "kredibilitas di mata audiens ini merosot" : "dan harus diraih kembali";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "perbandingan yang tidak dimiliki bersama oleh audiens", holds: false },
  { key: 'shared', name: "perbandingan yang dikenal audiens", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "dewan sekolah", wants: "biaya, jadwal, bukti", register: 'formal' },
  { key: 'students', name: 'students', wants: "apa yang berubah bagi mereka, dan mengapa", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "pendahuluan: mengarahkan, menarik, memfokuskan" : w < 0.8 ? "isi: alur penalaran" : u < 0.92 ? "kesimpulan: akhir yang utuh, dikaitkan kembali ke awal" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["biaya yang dijawab dengan angka", "sebuah konsesi, lalu sebuah perbedaan", "bukti dari para siswa sendiri"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
