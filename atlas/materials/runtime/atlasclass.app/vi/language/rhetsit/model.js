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
  { key: 'exigence', name: "Exigence", q: "Điều gì thúc người viết viết?", text: "phần của tình huống khơi gợi, kích thích, thúc đẩy hoặc thúc giục người viết" },
  { key: 'writer', name: "Người viết", q: "Ai đang viết, và từ vị thế nào?", text: "người (hoặc nhóm) tạo ra văn bản, có một vai trò, một lịch sử và một lợi ích" },
  { key: 'message', name: "Thông điệp", q: "Văn bản đang nói gì?", text: "ý chính mà văn bản truyền tải" },
  { key: 'purpose', name: "Mục đích", q: "Người viết hy vọng đạt được điều gì?", text: "điều người viết hy vọng đạt được bằng văn bản; có thể có nhiều hơn một" },
  { key: 'audience', name: "Khán giả", q: "Nó dành cho ai, và họ tin, coi trọng và cần điều gì?", text: "người đọc hoặc người nghe, với những niềm tin, giá trị, nhu cầu và hoàn cảnh vừa chung vừa riêng" },
  { key: 'context', name: "Bối cảnh", q: "Khi nào, ở đâu và nhân dịp nào?", text: "thời gian, địa điểm và dịp mà văn bản được tạo ra" },
];
// the opener's loop: the spark, the writing, the sheet's flight, the audience turning, the reset
export const stageU = u => ({ spark: smooth(0.0, 0.1, u), write: smooth(0.1, 0.26, u), fly: smooth(0.26, 0.6, u), turn: smooth(0.58, 0.74, u), out: smooth(0.88, 1, u) });
export const stageStep = u => u < 0.1 ? "exigence: có điều gì đó xảy ra" : u < 0.26 ? "người viết, được thúc đẩy, viết" : u < 0.6 ? "thông điệp đi về phía thính giả của nó" : u < 0.88 ? "thính giả tiếp nhận nó, trong bối cảnh của nó" : "và tình huống tiếp theo bắt đầu";
export const AUD_N = 12;                                          // the opener's audience

// ---------- exigence: an event sends out rings; the one that reaches the writer starts a text ----------
export const RING_P = 4;                                          // seconds per ring; divides RUN.spark
export const RING_R = 7.5;                                          // a ring's last radius
export const WRITER_D = 5;                                        // the spark's distance from the writer's desk

// ---------- purpose: one message, three possible aims, and a text may hit more than one ----------
export const AIMS = [
  { key: 'inform', name: "để thông tin", verb: "giải thích điều đã xảy ra và vì sao" },
  { key: 'persuade', name: "để thuyết phục", verb: "thay đổi điều thính giả tin" },
  { key: 'act', name: "để thúc đẩy hành động", verb: "khiến thính giả làm điều gì đó" },
];

// ---------- audience: pawns in three groups, each with a value badge ----------
// value 0 is the one the message appeals to (blue); 1 and 2 are other values (grey)
export const GROUPS = [
  { name: "một nhóm", n: 6, vals: [0, 0, 0, 1, 0, 2] },
  { name: "một nhóm thứ hai", n: 6, vals: [0, 1, 1, 0, 0, 1] },
  { name: "một nhóm thứ ba", n: 6, vals: [2, 0, 2, 0, 2, 0] },
];
export const CROWD_N = GROUPS.reduce((a, g) => a + g.n, 0);
export const SHARE = GROUPS.reduce((a, g) => a + g.vals.filter(v => v === 0).length, 0);   // pawns that hold the appealed value
export const crowdU = u => ({ pass: smooth(0.12, 0.62, u), turn: smooth(0.3, 0.5, u) * (1 - smooth(0.82, 0.96, u)) });

// ---------- context: the same kind of message, set in three situations ----------
// each: time, place, occasion; the sheet is reshaped by the situation it enters (w × h in figure units)
export const CONTEXTS = [
  { key: 'inaug', time: "ngày 4 tháng 3 năm 1933", place: "Capitol, Washington", occasion: "một lễ nhậm chức", who: "Franklin Roosevelt", form: "một bài diễn văn trang trọng", w: 1.3, h: 1.9 },
  { key: 'radio', time: "ngày 12 tháng 3 năm 1933", place: "phòng khách, qua radio", occasion: "một buổi nói chuyện về khủng hoảng ngân hàng", who: "Franklin Roosevelt", form: "một lời giải thích giản dị", w: 1.5, h: 1.1 },
  { key: 'letter', time: "ngày 22 tháng 8 năm 1862", place: "trên báo", occasion: "một lời đáp công khai cho một người phê bình", who: "Abraham Lincoln", form: "một bức thư ngắn", w: 1.0, h: 1.4 },
];
export const ctxAt = s => turn(s, 'context', CONTEXTS.length);

// ---------- the writer: a standing built from blocks; a loaded word knocks the top one ----------
export const STANDING = ['experience', "vai trò hoặc chức vụ", "một lợi ích chung với thính giả"];
export const writerU = u => ({ build: smooth(0.04, 0.42, u), word: smooth(0.5, 0.6, u), tip: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const writerStep = u => u < 0.46 ? "uy tín được xây từ kinh nghiệm, vai trò và một lợi ích chung" : u < 0.6 ? "một từ mang định kiến để lộ thiên kiến" : u < 0.9 ? "uy tín với thính giả này sụt giảm" : "và phải giành lại lần nữa";

// ---------- comparisons: a bridge needs a pier on the audience's side ----------
export const BRIDGES = [
  { key: 'private', name: "một phép so sánh thính giả không chia sẻ", holds: false },
  { key: 'shared', name: "một phép so sánh thính giả biết", holds: true },
];
export const bridgeAt = s => turn(s, 'bridge', BRIDGES.length);

// ---------- one message, two audiences ----------
export const AUDS = [
  { key: 'board', name: "hội đồng nhà trường", wants: "chi phí, lịch trình, dẫn chứng", register: 'formal' },
  { key: 'students', name: 'students', wants: "điều gì thay đổi với họ, và vì sao", register: 'direct' },
];
export const twoU = u => ({ drop: smooth(0.04, 0.2, u), split: smooth(0.24, 0.42, u), wrap: smooth(0.42, 0.56, u), go: smooth(0.58, 0.8, u), out: smooth(0.9, 1, u) });

// ---------- introduction and conclusion: the reader's path through an argument ----------
export const INTRO = ['orient', 'engage', 'focus'];
export const BODY_N = 3;                                          // body paragraphs in the figure
export const frameU = u => ({ walk: smooth(0.06, 0.7, u), link: smooth(0.72, 0.84, u), out: smooth(0.92, 1, u) });
export const frameStep = u => { const w = frameU(u).walk; return w < 0.2 ? "mở bài: định hướng, thu hút, tập trung" : w < 0.8 ? "thân bài: mạch lập luận" : u < 0.92 ? "kết bài: một kết thúc thống nhất, nối lại với phần đầu" : ''; };

// ---------- 2.B: an objection, answered ----------
export const OBJ = { n: 3 };                                      // objections the loop raises, one at a time
export const objAt = s => turn(s, 'objection', OBJ.n);
export const OBJECTIONS = ["It costs too much.", "It has been tried and failed.", "Students will not use it."];
export const ANSWERS = ["một chi phí được đáp lại bằng con số", "một sự nhượng bộ, rồi một điểm khác biệt", "dẫn chứng từ chính học sinh"];

// ---------- writing questions: four candidate sentences try one gap ----------
export const CANDS = ['A', 'B', 'C', 'D'];
export const FIT_KEY = 2;                                          // the candidate that fits (C)
export const fitAt = s => turn(s, 'fit', CANDS.length);
