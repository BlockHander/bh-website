// Research and presenting model: the project the chapter follows, and the clock. Pure functions, no three.js.
// The project and every sentence are written for Atlas; its facts are checked (hummingbirds are the only birds that can
// fly backward; their wings beat in a figure-eight pattern; they feed on nectar and small insects).

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 4.2;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 8.1 the research cycle ----------
export const QUESTION = "How can a hummingbird hover in one place?";
export const CYCLE = [
  ['ask', "viết một câu hỏi mà bạn muốn trả lời"],
  ['find', "tìm các nguồn: sách, trang web, chuyên gia"],
  ["ghi chú", "viết ra những sự kiện trả lời câu hỏi"],
  ['share', "trả lời câu hỏi trong một bài báo cáo hoặc bài nói"],
];
export const lap1 = c => U(c) * CYCLE.length;   // position around the ring, in stations

// ---------- 8.2 notes and sources ----------
export const SOURCES = [
  ["một cuốn sách thư viện", "Hummingbirds (a book)"],
  ["một trang web của bảo tàng", "trang web của một bảo tàng chim"],
  ["một chuyên gia", "một cuộc phỏng vấn với một nhân viên kiểm lâm"],
];
export const NOTES = [["wings move in a figure eight", "how they fly"], ["can fly backward", "how they fly"], ["drink nectar", "what they eat"], ["eat small insects", "what they eat"]];
export const CATS = ["how they fly", "what they eat"];
export const note2 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 8.3 paraphrase and quote ----------
export const SOURCE3 = ["Hummingbirds", 'are', 'the', 'only', 'birds', 'that', 'can', 'fly', 'backward.'];
export const PARA3 = ["Không", 'other', 'bird', 'can', 'fly', 'in', 'reverse.'];
export const KEPT = ['can', 'fly'];
export const QUOTE3 = "According to the museum website, “Hummingbirds are the only birds that can fly backward.”";
export const para3 = c => hold(U(c), 0.15, 0.45, 0.82, 0.95);

// ---------- 8.4 discussion ----------
export const RULES4 = ["đến có chuẩn bị, đã đọc tài liệu trước", "lần lượt từng người; mỗi lúc chỉ một người nói", "lắng nghe và nhìn người đang nói", "phát triển ý của người khác: “I agree, and also…”", "đặt câu hỏi: “What did you mean by…?”"];
export const STEMS = ["I agree with ___ because…", "I see it differently because…", "Can you say more about…?", "Building on what ___ said…"];
export const N4 = 5;
export const talk4 = c => Math.min(N4 - 1, Math.floor(U(c) * N4));

// ---------- 8.5 presenting ----------
export const PANELS = ['question', "how they fly", "what they eat", 'answer'];
export const TIPS = [["nói rõ ràng", "đủ to để hàng ghế cuối nghe được"], ["nói với tốc độ đều đặn", "không quá nhanh"], ["nhìn vào khán giả", "không chỉ nhìn vào ghi chú"], ["dùng hình ảnh minh họa", "một tấm áp phích, một sơ đồ, một video ngắn"], ["giữ đúng thứ tự", "mỗi lúc một ý"]];
export const panel5 = c => Math.min(PANELS.length - 1, Math.floor(U(c) * PANELS.length));

// ---------- 8.6 listening for reasons and evidence ----------
// a talk by a student (written for Atlas): two reasons, each with its evidence
export const TALK = [['reason', "Hummingbirds need gardens"], ['evidence', "one bird drinks from hundreds of flowers a day"], ['reason', "Gardens help bees too"], ['evidence', "bees drink nectar from the same flowers"]];
export const fly6 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
