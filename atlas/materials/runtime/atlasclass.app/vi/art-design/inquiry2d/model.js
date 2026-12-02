// The sustained investigation: every number and rule the pages quote and the figure draws. Requirements, weights,
// character limits, the writing prompts, the rubric's decision rules and the AI policy are the College Board's (AP Art
// and Design Course and Exam Description, Fall 2026, with its 2026-27 scoring guidelines and rubric terminology),
// quoted where the text says so. The student portfolio, its inquiry, its drafts and its year plan are hypothetical
// illustrations, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const RUN = { wall: 30, sort: 36, qtree: 24, thumbs: 18, select: 24, per: 24, doc: 16, mpi: 18, rowA: 27, rowB: 27, rowC: 18, rowD: 27, weights: 18, write: 20, ai: 24, year: 20 };
export const STILL = { wall: 26, sort: 22.6, qtree: 21, thumbs: 15, select: 10, per: 22, doc: 14, mpi: 15, rowA: 23, rowB: 14, rowC: 14, rowD: 23, weights: 4, write: 17, ai: 19, year: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam: two sections, no written exam (CED, Portfolio Exam Information) ----------
export const SI = { share: 60, images: 15, prompt: 850, rows: 4, top: 3 };   // Sustained Investigation: % of the score, images, characters per prompt
export const SW = { share: 40, works: 5 };                                   // Selected Works (Chapter 7)
export const READERS = 4;                                                     // each section is read by at least four readers
export const DEADLINE = "7 tháng 5 năm 2027, 11:59 tối (ET)";
export const OPENS = "Tháng 8";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["Sustained investigation qua thực hành, thử nghiệm và chỉnh sửa", "Sustained investigation về chất liệu, quy trình và ý tưởng", "Tổng hợp chất liệu, quy trình và ý tưởng", "Kỹ năng 2-D"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "quan hệ giữa hình và nền", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "Hãy nêu cuộc tìm tòi đã dẫn dắt sustained investigation của bạn. Giải thích bạn đã dùng công cụ, nghiên cứu và thử nghiệm (kể cả hình thành ý tưởng bằng công cụ số hoặc có AI hỗ trợ, nếu có) như thế nào để phát triển và làm rõ cuộc tìm tòi này. Nếu có dùng công cụ AI, hãy mô tả chúng đã mở rộng việc đặt câu hỏi, suy ngẫm hay hiểu biết khái niệm của bạn ra sao, chứ không phải chúng đã tạo ra kết quả như thế nào.",
  "Hãy mô tả những cách sustained investigation của bạn phát triển qua thực hành, thử nghiệm và chỉnh sửa. Nêu bạn có thể đã dùng công cụ số hoặc AI cho việc hình thành ý tưởng, nghiên cứu, thử nghiệm hay chỉnh sửa để hỗ trợ quá trình sáng tạo như thế nào. Mô tả việc suy ngẫm và ra quyết định của bạn đã dẫn dắt các công cụ này ra sao, nhấn mạnh quyền tác giả và việc sử dụng có đạo đức.",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "Chất liệu đã dùng", max: 150 },
  { key: 'proc', name: "Quy trình đã dùng", max: 350 },
  { key: 'dig', name: "Công cụ số", max: 200 },
  { key: 'size', name: "Kích thước (cao × rộng × sâu, tính bằng inch)", max: null },
  { key: 'cite', name: "Trích nguồn hình ảnh", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "Tôi hỏi liệu việc xếp lớp các bản in bán trong suốt của cùng một góc phố, làm vào những giờ khác nhau, có thể cho thấy một nơi thay đổi mà vẫn là chính nó hay không. Những thử nghiệm đầu trên giấy can bị lem khi quá ba lớp, nên tôi hỏi cần ít lớp nhất là bao nhiêu để mỗi giờ vẫn đọc rõ. Tôi tìm hiểu các nghệ sĩ in ấn chồng bản in và trò chuyện với một người bạn nghiên cứu về ánh sáng; những câu hỏi của họ dẫn tôi đến việc thử độ trong suốt, sắc độ và thứ tự các lớp. Tôi chỉ dùng một cuộc trò chuyện với AI để liệt kê các câu hỏi về ký ức và nơi chốn, rồi tự chọn và tự thử những câu hỏi của mình.";
export const SAMPLE1_LEN = SAMPLE1.length;

// ---------- the hypothetical running example: one student's fifteen images ----------
// kind: a finished work, a process image (a study, a test), or a detail (a close-up of a work). h: the hour the print
// was made (its red disc sits high at noon, low at dawn and dusk); n: how many translucent layers it carries.
export const WALL = [
  { kind: 'work', h: 7, n: 1 }, { kind: 'work', h: 9, n: 1 }, { kind: 'process', h: 12, n: 3 }, { kind: 'work', h: 12, n: 2 }, { kind: 'work', h: 15, n: 2 },
  { kind: 'work', h: 17, n: 3 }, { kind: 'process', h: 19, n: 4 }, { kind: 'work', h: 7, n: 3 }, { kind: 'detail', h: 7, n: 3 }, { kind: 'work', h: 10, n: 3 },
  { kind: 'process', h: 14, n: 2 }, { kind: 'work', h: 14, n: 3 }, { kind: 'work', h: 18, n: 3 }, { kind: 'work', h: 20, n: 2 }, { kind: 'work', h: 12, n: 3 },
];
export const KIND_N = k => WALL.filter(w => w.kind === k).length;
export const WALL_COLS = 5;
export const wallShown = u => Math.min(SI.images, Math.floor(smooth(0.03, 0.8, u) * SI.images + 1e-9) + 1) * (u < 0.94 ? 1 : 0);

// ---------- 6.2 inquiry or theme? (the rubric's decision rule for row A, applied to hypothetical statements) ----------
// inquiry: the statement describes discovery and exploration; a question or a statement that merely identifies a
// theme or a topic is not an inquiry.
export const STATEMENTS = [
  { text: "Sustained investigation của tôi nói về bà tôi.", inquiry: false, why: "nêu một đối tượng: một chủ đề" },
  { text: "Việc xếp lớp các bản in bán trong suốt của cùng một con phố, làm vào những giờ khác nhau, có thể cho thấy một nơi thay đổi mà vẫn là chính nó như thế nào?", inquiry: true, why: "một quy trình (xếp lớp) được thử trên một ý tưởng (sự thay đổi), mở ra cho khám phá" },
  { text: "Bản sắc là gì?", inquiry: false, why: "một câu hỏi, nhưng chỉ nêu một chủ đề" },
  { text: "Tôi thử xem một họa tiết lặp lại có thể được phóng to, in chồng và cắt xén đến mức nào trước khi người xem không còn đọc nó như một họa tiết.", inquiry: true, why: "một phát biểu nêu rõ điều sẽ được thử và khám phá" },
  { text: "Biến đổi khí hậu và những ảnh hưởng của nó lên thế giới.", inquiry: false, why: "một đề tài" },
  { text: "Điều gì xảy ra với một bản đồ thành phố đông đúc khi tôi giản lược nó thành đường nét, hình khối và lớp, mỗi lần một tuyến giao thông?", inquiry: true, why: "một câu hỏi \"điều gì sẽ xảy ra nếu\" về chất liệu, quy trình và ý tưởng" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "Việc xếp lớp các hình ảnh trong suốt có thể thể hiện ký ức như thế nào?", when: "Tháng 9", found: "giấy can bị lem khi quá ba lớp" },
  { q: "Cần bao nhiêu lớp bán trong suốt để mỗi giờ của một con phố vẫn đọc rõ?", when: "Tháng 12", found: "người xem đọc lớp trên cùng trước, lớp dưới cùng là nền" },
  { q: "Thứ tự các lớp có thể quyết định người xem nhớ giờ nào trước như thế nào?", when: "Tháng 3", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "mẫu thử chất liệu", 'models', "mô tả bằng lời", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "giấy can", inherent: ['translucent', 'thin', "nhăn khi bị ướt"], interpreted: ['fragile', 'ghostly', "một bản sao của thứ gì đó"] };
export const SOURCES = [
  { name: "Nghiên cứu gián tiếp", text: "cách các nghệ sĩ in ấn chồng các lớp" },
  { name: "Nghiên cứu trực tiếp", text: "câu hỏi dành cho người nghiên cứu về ánh sáng" },
  { name: "Một truyền thống", text: "so sánh với các truyền thống giấy xếp lớp" },
];
export const ASKS = [{ to: "Quy trình", q: "chất liệu có thể được dùng như thế nào?" }, { to: "Ý tưởng", q: "những khái niệm và hàm ý nào đi cùng nó?" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "việc dùng lặp đi lặp lại chất liệu, quy trình và/hoặc ý tưởng",
  experimentation: "việc thử nghiệm chất liệu, quy trình và/hoặc ý tưởng",
  revision: "để sửa đổi, làm rõ hoặc tái hình dung tác phẩm và ý tưởng",
  inquiry: "quá trình đặt câu hỏi có chủ đích để dẫn dắt sự khám phá theo thời gian",
  theme: "chủ đề của một loạt tác phẩm",
  synthesis: "sự tích hợp chất liệu, quy trình và ý tưởng, thể hiện qua các quyết định và thao tác có chủ đích của học sinh, thành một kết quả thống nhất",
  development: "việc phát triển hoặc đẩy một cuộc tìm tòi tiến lên trong sustained investigation (qua khám phá sâu chất liệu, quy trình và ý tưởng)",
  guides: "cuộc tìm tòi dẫn dắt quá trình làm tác phẩm nghệ thuật và thiết kế thông qua thử nghiệm có định hướng, lựa chọn bố cục, quyết định về chất liệu hoặc đào sâu khái niệm, tạo ra sự thay đổi nhìn thấy được",
  processDoc: "bằng chứng về sự phát triển, dùng để chứng minh quyền tác giả. Có thể gồm bằng chứng hỗ trợ có trích nguồn về tư liệu tham khảo hoặc sự phát triển ý tưởng, nhưng không phải là tác phẩm cuối.",
  automated: "Nội dung thị giác được tạo ra chủ yếu bởi phần mềm hoặc các tính năng dựa trên công cụ với rất ít sự điều khiển của người dùng, như bộ lọc, AI tạo sinh hoặc hiệu ứng một bước.",
  preponderance: "hơn một nửa",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "như đã làm" }, { v: "độ đục giảm một nửa" }, { v: "tỉ lệ tăng gấp đôi" }, { v: "sắc độ tối đi" }, { v: "đổi thứ tự lớp" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["bản phác nhỏ", "bài nghiên cứu sắc độ", "bản in thử", "tác phẩm hoàn chỉnh"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "Chất liệu", def: "các chất, công cụ hoặc phương tiện vật lý hay số mà học sinh trực tiếp sử dụng" },
  { key: 'processes', name: "Quy trình", def: "những hành động và quyết định dùng để phát triển và tạo ra tác phẩm" },
  { key: 'ideas', name: "Ý tưởng", def: "các khái niệm dùng để làm tác phẩm (thể hiện qua hình ảnh hoặc văn bản)" },
];
export const MPI_STATES = ["gần như không có quan hệ thị giác", "có quan hệ thị giác rõ ràng", "rõ ràng, và thể hiện sự tổng hợp"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "Cuộc tìm tòi", weight: 20, steps: [
    { q: "Bằng chứng bằng văn bản có nêu ra một cuộc tìm tòi bằng cách mô tả sự khám phá và tìm hiểu không?", short: "văn bản nêu ra một cuộc tìm tòi?", no: 1 },
    { q: "Bằng chứng thị giác có cho thấy sự tìm hiểu cuộc tìm tòi đó không?", short: "hình ảnh cho thấy sự tìm hiểu nó?", no: 1 },
    { q: "Cuộc tìm tòi có dẫn dắt sự phát triển của sustained investigation không?", short: "cuộc tìm tòi dẫn dắt sự phát triển?", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "Có bằng chứng thị giác về thực hành, thử nghiệm và chỉnh sửa không? VÀ bằng chứng thị giác về thực hành, thử nghiệm và chỉnh sửa có liên quan đến một sustained investigation không?", short: "có bằng chứng thị giác và có liên quan?", no: 1 },
    { q: "Bằng chứng bằng văn bản về thực hành, thử nghiệm và chỉnh sửa có liên quan đến một sustained investigation không?", short: "văn bản có liên quan?", no: 1 },
    { q: "Bằng chứng thị giác về thực hành, thử nghiệm và chỉnh sửa có cho thấy sự phát triển của sustained investigation không? VÀ bằng chứng bằng văn bản có mô tả những cách sustained investigation phát triển qua thực hành, thử nghiệm và chỉnh sửa không?", short: "hình ảnh cho thấy sự phát triển và văn bản mô tả nó?", no: 2 }], yes: 3 },
  C: { name: "Chất liệu, quy trình và ý tưởng", weight: 30, steps: [
    { q: "Có bằng chứng về các quan hệ thị giác giữa chất liệu, quy trình và ý tưởng không?", short: "quan hệ thị giác?", no: 1 },
    { q: "Các quan hệ thị giác giữa chất liệu, quy trình và ý tưởng có thể hiện sự tổng hợp không?", short: "chúng thể hiện sự tổng hợp?", no: 2 }], yes: 3 },
  D: { name: "Kỹ năng 2-D", weight: 20, steps: [
    { q: "Bằng chứng thị giác có gồm một số tác phẩm với kỹ năng tốt (thành thạo) không?", short: "một số tác phẩm tốt?", no: 1 },
    { q: "Bằng chứng thị giác có gồm một số tác phẩm với kỹ năng nâng cao (phát triển cao) không?", short: "một số tác phẩm nâng cao?", no: 2 },
    { q: "Bằng chứng thị giác trên tất cả các tác phẩm có gồm dải kỹ năng từ tốt đến nâng cao không?", short: "từ tốt đến nâng cao ở mọi tác phẩm?", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["Bằng chứng bằng văn bản không nêu ra một cuộc tìm tòi.", "Bằng chứng bằng văn bản nêu ra một cuộc tìm tòi VÀ bằng chứng thị giác cho thấy sự tìm hiểu cuộc tìm tòi đó.", "Bằng chứng bằng văn bản nêu ra một cuộc tìm tòi, VÀ bằng chứng thị giác thể hiện cuộc tìm tòi, VÀ cuộc tìm tòi dẫn dắt sự phát triển của sustained investigation."],
  B: ["Bằng chứng thị giác về thực hành, thử nghiệm và chỉnh sửa không liên quan đến một sustained investigation.", "Bằng chứng thị giác và bằng văn bản về thực hành, thử nghiệm và chỉnh sửa liên quan đến một sustained investigation.", "Bằng chứng thị giác về thực hành, thử nghiệm và chỉnh sửa cho thấy sự phát triển của sustained investigation VÀ bằng chứng bằng văn bản mô tả những cách sustained investigation phát triển qua thực hành, thử nghiệm và chỉnh sửa."],
  C: ["Gần như không có bằng chứng về quan hệ thị giác giữa chất liệu, quy trình và ý tưởng.", "Quan hệ thị giác giữa chất liệu, quy trình và ý tưởng là rõ ràng.", "Quan hệ thị giác giữa chất liệu, quy trình và ý tưởng là rõ ràng và thể hiện sự tổng hợp."],
  D: ["Bằng chứng thị giác về kỹ năng 2-D sơ đẳng và trung bình.", "Bằng chứng thị giác về kỹ năng 2-D trung bình và tốt.", "Bằng chứng thị giác về kỹ năng 2-D tốt và nâng cao."],
};
export const LEVELS = { rudimentary: "mới hình thành hoặc chưa phát triển", moderate: 'adequate', good: 'proficient', advanced: "phát triển cao" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "Viết “cuộc tìm tòi của tôi nói về đại dương”", ans: [false, false, false] }, { who: "Nêu một cuộc tìm tòi; các tác phẩm tìm hiểu nó nhưng ngừng thay đổi từ hình ảnh 5", ans: [true, true, false] }, { who: "Nêu một cuộc tìm tòi; mỗi thay đổi trong tác phẩm đều trả lời nó", ans: [true, true, true] }],
  B: [{ who: "Các tác phẩm nhảy giữa những đề tài không liên quan; không gì gắn chúng với một cuộc tìm tòi", ans: [false, false, false] }, { who: "Các thử nghiệm liên quan đến cuộc tìm tòi; văn bản liệt kê các bước chứ không nói về sự thay đổi", ans: [true, true, false] }, { who: "Các thử nghiệm làm tác phẩm thay đổi thấy rõ; văn bản giải thích như thế nào", ans: [true, true, true] }],
  C: [{ who: "Chất liệu chọn tùy tiện; không gì gắn chúng với ý tưởng", ans: [false, false] }, { who: "Các lớp hợp với ý tưởng, nhưng một số tác phẩm có cảm giác ghép lại", ans: [true, false] }, { who: "Việc xếp lớp chính là ý tưởng: mỗi bản in là một giờ", ans: [true, true] }],
  D: [{ who: "Hình còn rụt rè, sắc độ phẳng suốt", ans: [false, false, false] }, { who: "Hầu hết tác phẩm tốt, một tác phẩm nâng cao, vài tác phẩm yếu", ans: [true, true, false] }, { who: "Từ tốt đến nâng cao ở cả mười lăm tác phẩm", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "Hồ sơ 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "Hồ sơ 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "Hồ sơ 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "Tôi xin xác nhận rằng tất cả các tác phẩm trong hồ sơ này do chính tôi thực hiện và những hình ảnh này phản ánh đúng tác phẩm thực tế của tôi.";
export const PREEXISTING = ["Ghi nhận đầy đủ nguồn của mọi tác phẩm có sẵn.", "Vượt ra ngoài việc sao chép đơn thuần và thể hiện sự biến đổi có thể quan sát được của chất liệu, quy trình và ý tưởng qua thực hành, thử nghiệm và chỉnh sửa. Tác phẩm cuối phải đưa ra một góc nhìn và cách diễn giải mới mẻ, có thể chứng minh được về tác phẩm có sẵn theo những cách mới hoặc bất ngờ."];
export const AI_ALLOWED = ["AI tạo sinh có thể được dùng ở các giai đoạn đầu của quá trình sáng tác (ví dụ: nghiên cứu, hình thành ý tưởng, thực hành, thử nghiệm và chỉnh sửa).", "AI không tạo sinh có thể được dùng để chỉnh sửa hình ảnh do học sinh tự làm ở mọi giai đoạn của quá trình sáng tác."];
export const AI_NOT = ["Cấm dùng công cụ AI tạo sinh để tạo tác phẩm cuối được nộp.", "Cấm dùng các tính năng AI tạo sinh tích hợp trong công cụ chỉnh sửa số ở tác phẩm cuối được nộp. Mọi tính năng AI tạo hoặc chèn nội dung mới, kể cả khi truy cập qua phần mềm vốn được phép, đều bị coi là AI tạo sinh."];
export const AI_SCORING = "Nếu hình ảnh do AI tạo sinh xuất hiện trong tác phẩm cuối được nộp (tức không phải tư liệu quá trình), đừng tính nó làm bằng chứng và chỉ chấm các phần do học sinh tự làm của hình ảnh.";
export const AI_NOT_MATERIAL = "Công cụ AI có thể hỗ trợ việc hình thành ý tưởng hoặc nghiên cứu, nhưng không được coi là chất liệu hay quy trình khi chấm điểm.";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "tác phẩm cuối được nộp"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["Thg 8", "Thg 9", "Thg 10", "Thg 11", "Thg 12", "Thg 1", "Thg 2", "Thg 3", "Thg 4", "Tháng 5"];
export const PLAN = [
  { m: "Thg 8", add: 0, task: "tạo ra các khả năng; ghi lại trải nghiệm" },
  { m: "Thg 9", add: 1, task: "phác thảo cuộc tìm tòi; những thử nghiệm đầu tiên" },
  { m: "Thg 10", add: 2, task: "thực hành và thử nghiệm" },
  { m: "Thg 11", add: 2, task: "thử nghiệm; buổi phê bình đầu tiên" },
  { m: "Thg 12", add: 2, task: "chỉnh lại cuộc tìm tòi từ những gì đã phát hiện" },
  { m: "Thg 1", add: 2, task: "làm, ghi lại, đánh giá" },
  { m: "Thg 2", add: 2, task: "chỉnh sửa tác phẩm; buổi phê bình thứ hai" },
  { m: "Thg 3", add: 2, task: "làm; chụp ảnh mọi giai đoạn" },
  { m: "Thg 4", add: 2, task: "chọn và sắp xếp 15 hình ảnh; viết bản nháp phần văn bản" },
  { m: "Tháng 5", add: 0, task: `nộp trước ${DEADLINE}` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
