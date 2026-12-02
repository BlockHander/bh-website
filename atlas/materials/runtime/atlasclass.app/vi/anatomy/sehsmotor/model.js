// Motor learning: every number the pages quote and the figure draws. The theory is the textbook's (skill and ability,
// classification continua, the information processing model, Hick's law, the multi-store model of memory, Fitts and
// Posner's stages, practice, transfer, feedback, learning curves, Nideffer's attentional styles). Hick's constants,
// scatter sizes, practice plans and curves are hypothetical or illustrative, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { ability: 16, classify: 24, ipm: 8, hick: 16, memory: 12, stages: 18, practice: 16, transfer: 12, feedback: 8, curves: 20, selective: 8, nideffer: 16 };
export const STILL = { ability: 1, classify: 2.6, ipm: 3, hick: 13, memory: 5, stages: 9, practice: 9, transfer: 9, feedback: 6, curves: 3, selective: 4, nideffer: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- skill and ability ----------
export const ABILITIES = ["Quan hệ ngang hàng", "Cân", "Thời gian phản ứng", "Công suất", "Tốc độ", "Độ linh hoạt", "Sự khéo léo của đôi tay", "Sức mạnh"];
export const SKILLS = [
  { name: "Giao bóng tennis", uses: [0, 1, 3, 5] },
  { name: "Trồng cây chuối", uses: [1, 5, 7] },
  { name: "Xuất phát chạy nước rút", uses: [2, 3, 4] },
  { name: "Phát bắn cung", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "Môi trường", ends: ['open', 'closed'], is: "môi trường xung quanh thay đổi bao nhiêu khi thực hiện kĩ năng" },
  { key: 'org', name: "Phương trình liên tục", ends: ['discrete', 'continuous'], mid: 'serial', is: "có điểm bắt đầu và kết thúc rõ ràng, một chuỗi, hoặc không có điểm bắt đầu và kết thúc rõ ràng" },
  { key: 'mus', name: "Cơ", ends: ['gross', 'fine'], is: "các nhóm cơ lớn, hoặc các động tác nhỏ chính xác" },
  { key: 'pace', name: "Nhịp độ", ends: ["nhịp độ do bên ngoài quy định", 'self-paced'], is: "ai kiểm soát nhịp thời gian: môi trường hay người thực hiện" },
];
export const CSKILLS = [
  { name: "Cú đánh trong một pha trao bóng tennis", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "Cú đánh nhẹ trong golf", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "Nhảy ba bước", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "Bơi sải", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "Rê bóng qua một hậu vệ", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "Cú ném phi tiêu", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "Đầu vào", is: "các giác quan thu nhận thông tin hiển thị: thị giác, thính giác, xúc giác, cảm giác bản thể" },
  { key: 'perception', name: "Tri giác", is: "chú ý chọn lọc lọc ra điều quan trọng; nó được nhận ra bằng cách đối chiếu với bộ nhớ" },
  { key: 'decision', name: "Ra quyết định", is: "một phản ứng được chọn và chương trình vận động của nó được truy xuất" },
  { key: 'output', name: "Đầu ra", is: "chương trình được gửi đến các cơ: chính động tác" },
  { key: 'feedback', name: "Phản hồi", is: "thông tin về động tác quay trở lại đầu vào" },
];

// ---------- reaction time and Hick's law: RT = a + b log2 N (hypothetical constants) ----------
export const HICK = { a: 0.18, b: 0.15 };                         // s, and s per bit
export const rt = N => HICK.a + HICK.b * Math.log2(N);
export const NS = [1, 2, 4, 8];
export const MOVE = 0.12;                                        // movement time in the example (s)
export const RULER = { d: 0.20, g: 9.81 }, RULER_T = Math.sqrt(2 * RULER.d / RULER.g);   // a ruler-drop test
export const NMAX = 8;
export const hickN = u => 1 + (NMAX - 1) * smooth(0.05, 0.85, u);   // the number of choices sweeps 1 → 8

// ---------- memory: the multi-store model ----------
export const STORES = [
  { key: 'sensory', name: "Kho cảm giác", holds: "mọi thứ mà các giác quan tiếp nhận", lasts: "dưới một giây" },
  { key: 'stm', name: "Trí nhớ ngắn hạn", holds: "khoảng 7 ± 2 mục", lasts: "khoảng 20–30 giây nếu không được nhắc lại" },
  { key: 'ltm', name: "Trí nhớ dài hạn", holds: "gần như không giới hạn", lasts: "cả đời: các chương trình vận động đã học kĩ" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "Nhận thức", sd: 6.0, is: "đang tìm ra việc cần làm: nhiều lỗi, giật cục, cần xem làm mẫu và nhiều phản hồi" },
  { key: 'associative', name: "Giai đoạn liên kết", sd: 3.0, is: "đang luyện tập: ít lỗi hơn, lỗi nhỏ hơn; bắt đầu dùng phản hồi nội tại" },
  { key: 'autonomous', name: "Giai đoạn tự động", sd: 1.2, is: "tự động: nhất quán, trôi chảy, chú ý rảnh để dành cho chiến thuật" },
];
export const DARTS = 12;
export const perfAt = n => 1 - Math.exp(-n / 25);                 // proportion of maximum performance after n sessions
export const SESSIONS = 100;
export const stageOf = n => n < 20 ? 0 : n < 60 ? 1 : 2;

// ---------- practice: massed against distributed (minutes) ----------
export const MASSED = { blocks: 1, work: 48, rest: 0 }, DIST = { blocks: 4, work: 12, rest: 4 };
export const total = p => p.blocks * p.work + (p.blocks - 1) * p.rest;
export const WORK_REST = DIST.work / DIST.rest;
export const PRACTICE = [
  { name: "Tập dồn", is: "tập luyện dài với ít hoặc không có nghỉ", when: "kĩ năng rời rạc, đơn giản; người thực hiện khỏe, có động lực, có kinh nghiệm" },
  { name: "Tập phân tán", is: "luyện tập bị ngắt quãng bằng nghỉ ngơi hoặc hoạt động khác", when: "kĩ năng liên tục, phức tạp hoặc gây mệt; người mới học" },
  { name: "Cố định (bài tập lặp)", is: "cùng một động tác lặp lại trong bối cảnh ổn định", when: "kĩ năng đóng: một cú ném phạt, một cú vung gậy golf" },
  { name: "Biến đổi", is: "kĩ năng được luyện trong điều kiện thay đổi", when: "kĩ năng mở: chuyền bóng trong tình huống trận đấu; xây dựng lược đồ" },
  { name: "Toàn bộ", is: "kĩ năng được luyện tập một lèo", when: "kĩ năng liên tục, nhanh, không thể chia nhỏ: một cú lộn bánh xe" },
  { name: "Từng phần (và toàn thể–từng phần–toàn thể)", is: "các thành phần nhỏ được luyện riêng, rồi ghép lại", when: "kĩ năng tuần tự phức tạp có các phần tách được: một cú giao bóng tennis, nhảy ba bước" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "Dương tính", shift: 0.22, is: "học một kĩ năng giúp ích cho kĩ năng khác: bước chân cầu lông sang squash" },
  { key: 'zero', name: "Bằng không", shift: 0, is: "không có tác dụng: bơi lội và bắn cung" },
  { key: 'neg', name: "Âm tính", shift: -0.15, is: "học một kĩ năng cản trở kĩ năng khác: cú hất cổ tay của squash khi đánh thuận tay trong tennis" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "Nội tại", is: "từ chính các giác quan của người thực hiện, ví dụ cảm giác cầm gậy putt (cảm giác vận động)" },
  { name: "Ngoại lai (bổ sung)", is: "từ bên ngoài: huấn luyện viên, video, bảng điểm" },
  { name: "Thông tin về kết quả", is: "về kết quả: \"thiếu 18 cm\"" },
  { name: "Thông tin về cách thực hiện", is: "về động tác: \"mặt gậy mở lúc chạm bóng\"" },
  { name: "Đồng thời / cuối cùng", is: "trong khi chuyển động / sau đó" },
  { name: "Tích cực / tiêu cực", is: "điều đã làm tốt / điều cần sửa" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "Mạch thẳng", fn: t => t, is: "cải thiện đều đặn: hiếm gặp trong thực tế" },
  { key: 'neg', name: "Gia tốc âm", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "tiến bộ nhanh lúc đầu rồi chững lại: kĩ năng đơn giản, người học nhanh" },
  { key: 'pos', name: "Gia tốc dương", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "lúc đầu chậm, sau đó nhanh: kĩ năng phức tạp" },
  { key: 's', name: "Hình chữ S", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "chậm, nhanh, rồi chững lại" },
  { key: 'plateau', name: "Giai đoạn đình trệ", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "một đoạn phẳng không tiến bộ, rồi tiến bộ trở lại" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "quả bóng", on: true }, { name: "cây vợt của người giao bóng", on: true }, { name: "cú tung bóng của người giao bóng", on: true },
  { name: "tiếng ồn của khán giả", on: false }, { name: "ánh đèn flash của máy ảnh", on: false }, { name: "bảng điểm", on: false }, { name: "một con chim bay trên đầu", on: false }, { name: "trọng tài", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "Rộng hướng ngoại", width: 'broad', dir: 'external', ex: "một hậu vệ dẫn bóng đọc toàn bộ sân khi chuyển trạng thái" },
  { key: 'bi', name: "Rộng hướng nội", width: 'broad', dir: 'internal', ex: "một huấn luyện viên hay đội trưởng lập chiến thuật trong giờ nghỉ giữa hiệp" },
  { key: 'ni', name: "Hẹp hướng nội", width: 'narrow', dir: 'internal', ex: "một vận động viên nhảy cao tập lại bước chạy đà và trấn an lo lắng" },
  { key: 'ne', name: "Hẹp hướng ngoại", width: 'narrow', dir: 'external', ex: "một cầu thủ đập bóng theo dõi quả bóng đến chiếc gậy" },
];
