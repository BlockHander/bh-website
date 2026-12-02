// Inquiry and investigation: every number the pages quote and the figure draws. The rules and definitions are the
// College Board's (AP Art and Design Course and Exam Description, effective Fall 2026: Big Idea 1, LO 2.A, the
// Sustained Investigation rubric); the student, works, questions, ratings and viewers are invented, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 24, doc: 24, theme: 16, rank: 20, cycle: 25, context: 16, trad: 20, select: 24, evaluate: 20 };
export const STILL = { path: 21, doc: 1.2, theme: 13, rank: 15, cycle: 8.5, context: 4, trad: 2.5, select: 8.5, evaluate: 13.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the Sustained Investigation's writing (CED p. 40) ----------
export const SI = { images: 15, prompt: 850, materials: 150, processes: 350, tools: 200, citation: 200 };
export const PROMPT1 = "Hãy nêu cuộc tìm tòi đã dẫn dắt sustained investigation của bạn. Giải thích bạn đã dùng công cụ, nghiên cứu và thử nghiệm (kể cả hình thành ý tưởng bằng công cụ số hoặc có AI hỗ trợ, nếu có) như thế nào để phát triển và làm rõ cuộc tìm tòi này. Nếu có dùng công cụ AI, hãy mô tả chúng đã mở rộng việc đặt câu hỏi, suy ngẫm hay hiểu biết khái niệm của bạn ra sao, chứ không phải chúng đã tạo ra kết quả như thế nào.";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "quá trình đặt câu hỏi có chủ đích để dẫn dắt sự khám phá theo thời gian",
  theme: "chủ đề của một loạt tác phẩm",
  guides: "cuộc tìm tòi dẫn dắt quá trình làm tác phẩm nghệ thuật và thiết kế thông qua thử nghiệm có định hướng, lựa chọn bố cục, quyết định về chất liệu hoặc đào sâu khái niệm, tạo ra sự thay đổi nhìn thấy được",
  exploration: "một hành trình thử nghiệm và khám phá do cuộc tìm tòi dẫn dắt",
};
export const NOT_INQUIRY = "Một câu hỏi hay một phát biểu chỉ nêu một chủ đề hoặc đề tài thì không phải là cuộc tìm tòi.";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "Nếu một khối đặc được mở ra thì sao?" },
  { v: 0.3, q: "Lỗ hở có thể rộng đến đâu trước khi khối trông như một cái khung?" },
  { v: 0.45, q: "Nếu lỗ hở đi xuyên suốt thì sao?" },
  { v: 0.6, q: "Vì sao phần trống ở giữa lại có vẻ nặng hơn các thành bao quanh?" },
  { v: 0.72, q: "Nếu khoảng rỗng là chủ thể còn khối chỉ là khung của nó thì sao?" },
  { v: 0.84, q: "Khung có thể mỏng đến đâu mà vẫn giữ được khoảng rỗng?" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "một viên đá bị nước bào mòn, nhặt được trong một buổi đi dạo (một trải nghiệm giả định)";
export const FORMATS = ['drawing', 'photo', "mẫu vật liệu", 'model', "mô tả bằng văn bản", "bản ghi âm"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "cân bằng", works: ["một quả cầu", "một hình nón", "một chiếc vòng", "một khối"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "Một khối có thể đứng trên phần đế nhỏ đến mức nào?", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "nếu như", q: "Nếu một mái trú có thể gấp phẳng mà vẫn đứng được thì sao?", short: "gấp phẳng mà vẫn đứng được?", r: [4, 5, 4] },
  { stem: "nếu như", q: "Nếu một mái nhà được đan thay vì dựng thì sao?", short: "một mái nhà đan?", r: [3, 3, 3] },
  { stem: 'how', q: "Cần ít vật liệu đến đâu để bao lấy một không gian đủ cho một người ngồi?", short: "ít vật liệu đến đâu?", r: [5, 5, 4] },
  { stem: 'how', q: "Làm thế nào để bìa các-tông trông như đá?", short: "bìa các-tông như đá?", r: [2, 2, 2] },
  { stem: 'why', q: "Vì sao những không gian khép kín tạo cảm giác an toàn?", short: "vì sao khép kín lại thấy an toàn", r: [4, 3, 4] },
  { stem: 'why', q: "Vì sao phần lớn ngôi nhà là hình chữ nhật?", short: "vì sao hình chữ nhật?", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["nếu như", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "sáu câu hỏi, theo thứ tự xuất hiện" : u < 0.42 ? "xếp nhóm theo cách mở đầu" : u < 0.7 ? "xếp hạng theo tiềm năng khám phá" : u < 0.9 ? "câu đứng đầu dẫn dắt cuộc khảo sát" : "và danh sách được giữ lại";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "trên một bệ trong phòng trưng bày của trường", scale: 1, reads: ["một bài nghiên cứu về đường cong", "một tay nắm"] },
  { key: 'park', where: "ngoài trời trong một công viên, cao bằng khung cửa", scale: 3, reads: ["một cổng vòm", "thứ để đi xuyên qua"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "bởi ai"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "đá xếp chồng", how: "xây lên từng hàng một", rel: 'aligns', why: "nó cũng được xây lên, từng hàng một" },
  { key: 'coil', name: "bình đắp cuộn", how: "những dải đất sét nối vòng này lên vòng kia", rel: 'aligns', why: "các vòng của nó là các cuộn đất, nối theo cách tương tự" },
  { key: 'carve', name: "đẽo gọt", how: "vật liệu được lấy bớt đi từ một khối", rel: 'challenges', why: "không có gì bị lấy đi: mọi phần đều được thêm vào" },
  { key: 'open', name: "kết cấu hở", how: "các thanh và tấm nối quanh không gian", rel: 'aligns', why: "các khe hở của nó cho phép không gian bên trong được tính đến" },
];

// ---------- 1.F: selecting materials, processes and ideas (hypothetical studio choices) ----------
export const SEL = {
  materials: ['wire', 'paper', 'clay', 'wood'],
  processes: ['bend', 'fold', 'model', 'carve'],
  ideas: ['tension', 'shelter', 'growth', 'memory'],
};
export const COMBOS = SEL.materials.length * SEL.processes.length * SEL.ideas.length;   // 64
// two picks per run: a material first, which raises questions about a process and an idea (EK 1.F.3)
export const PICKS = [
  { m: 0, p: 0, i: 0, inherent: "mảnh; uốn được; giữ một nét", interpreted: "hàng rào, dây thần kinh, vẽ trong không khí" },
  { m: 1, p: 1, i: 1, inherent: "nhẹ; gấp được; xé được", interpreted: "thư từ, hồ sơ, sự mong manh" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["xác định từng thành phần", "xem xét các liên kết giữa chúng", "phản hồi từ nhóm", "chỉnh sửa liên kết yếu", "nhìn lại"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
