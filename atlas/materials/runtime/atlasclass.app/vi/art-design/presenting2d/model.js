// Selected works and presenting: every number the pages quote and the figure draws. Portfolio rules, field limits,
// weights and the rubric's levels are the College Board's (AP Art and Design Course and Exam Description, Fall 2026;
// 2026 Scoring Guidelines); the 2025 score distribution is the College Board's published one. The student, her works,
// her written entries, the rubric cases, the candidate works and the studio set-up (lamps, distances) are made up, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 20, synth: 15, rubric: 25, fields: 16, source: 12, critique: 16, photo: 20, score: 15, choose: 15 };
export const STILL = { wall: 9, synth: 11.5, rubric: 7, fields: 14, source: 8.5, critique: 10, photo: 17, score: 12, choose: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the portfolio (CED, Portfolio Exam Structure) ----------
export const SW = { works: 5, weight: 40 };                  // Selected Works: five works, 40% of the score
export const SI = { images: 15, weight: 60, prompt: 850 };    // Sustained Investigation: 15 images, 60%; two prompts of 850 characters
// the four SI criteria and their weights within the section (CED p. 33); their share of the whole score follows
export const SI_ROWS = [
  { key: 'A', name: "Cuộc tìm tòi", skills: "2.A và 3.A", w: 20 },
  { key: 'B', name: "Thực hành, thử nghiệm và chỉnh sửa", skills: "2.B và 3.B", w: 30 },
  { key: 'C', name: "Chất liệu, quy trình và ý tưởng", skills: '2.C', w: 30 },
  { key: 'D', name: "Kỹ năng 2-D", skills: '2.D', w: 20 },
];
export const ofTotal = w => SI.weight * w / 100;              // 30% of the 60% = 18% of the whole
export const READERS = 4;                                     // each section is read by at least four readers
export const DEADLINE = "7 tháng 5 năm 2027, 11:59 tối (ET)";

// ---------- the written fields for each work, with their limits in characters, spaces included (CED p. 35) ----------
export const SW_FIELDS = [
  { key: 'ideas', name: "Ý tưởng thể hiện rõ về mặt thị giác", max: 250 },
  { key: 'materials', name: "Chất liệu đã dùng", max: 150 },
  { key: 'processes', name: "Quy trình đã dùng", max: 250 },
  { key: 'digital', name: "Công cụ số", max: 200 },
  { key: 'citation', name: "Trích nguồn hình ảnh", max: 200 },
];
export const SI_FIELDS = [
  { key: 'materials', name: "Chất liệu đã dùng", max: 150 },
  { key: 'processes', name: "Quy trình đã dùng", max: 350 },
  { key: 'digital', name: "Công cụ số", max: 200 },
  { key: 'size', name: "Kích thước (cao × rộng × sâu, tính bằng inch)", max: null },
  { key: 'citation', name: "Trích nguồn hình ảnh", max: 200 },
];
export const limit = (key, section = 'SW') => (section === 'SW' ? SW_FIELDS : SI_FIELDS).find(f => f.key === key).max;
export const LEN = s => s.length;                             // a field counts every character, spaces too

// one hypothetical work, a cut-paper collage of people waiting at a bus stop at night: a weak set of entries, and a strong one
export const WORK = "một tranh cắt dán giấy về những người lạ đang chờ ở trạm xe buýt ban đêm";
export const WEAK = {
  ideas: "Một trạm xe buýt.",
  materials: "Giấy và màu.",
  processes: 'Collage.',
  digital: 'None.',
  citation: 'None.',
};
export const STRONG = {
  ideas: "Chờ đợi như một nghi thức lặng lẽ mà những người lạ cùng chia sẻ: mỗi dáng người đứng trong vũng sáng của riêng mình, và các tuyến xe buýt cắt qua mỗi cơ thể nối họ thành một thành phố.",
  materials: "Bản đồ giao thông cắt giấy, vé xe buýt hết hạn, màu gouache pha loãng và than chì trên bìa các-tông đen.",
  processes: "Cắt mỗi dáng người từ một bản đồ tuyến sao cho các tuyến chạy xuyên cơ thể; xếp lớp vé cho mái trạm; quét các vũng sáng bằng gouache pha loãng; vẽ lưới mái trạm bằng than chì.",
  digital: "Camera điện thoại để chụp tác phẩm hoàn chỉnh; chỉnh mức sáng tối cho khớp bản gốc. Không dùng công cụ tạo sinh.",
  citation: "Bản đồ tuyến: bản đồ giao thông công cộng được in, cắt và ghép lại. Mọi dáng người do nghệ sĩ tự vẽ và cắt.",
};
export const fieldsAt = u => { const strong = u >= 0.5, v = (u - 0.5 * strong) * 2; return { strong, v, type: smooth(0.05, 0.75, v) }; };

// ---------- 7.2 three components, unrelated → related → synthesized (CED 2.C.1) ----------
export const MPI = [
  { key: 'materials', name: "Chất liệu", def: "các chất vật lý dùng để làm tác phẩm nghệ thuật và thiết kế" },
  { key: 'processes', name: "Quy trình", def: "các hoạt động vật lý và khái niệm, kể cả các ứng dụng, liên quan đến việc làm tác phẩm nghệ thuật và thiết kế" },
  { key: 'ideas', name: "Ý tưởng", def: "các khái niệm dùng để làm tác phẩm nghệ thuật và thiết kế (thể hiện qua hình ảnh hoặc văn bản)" },
];
export const STAGES = ['unrelated', 'related', 'synthesized'];
export const synthU = u => ({ join: smooth(0.1, 0.32, u), merge: smooth(0.45, 0.68, u), out: smooth(0.9, 1, u) });
export const synthStage = u => { const p = synthU(u); return p.out > 0.5 || p.join < 0.5 ? 0 : p.merge < 0.5 ? 1 : 2; };

// ---------- 7.3 the Selected Works rubric: one holistic score, 1–5, over three criteria ----------
export const LEVELS = [1, 2, 3, 4, 5];
export const RUB_A = ['', "có thể nêu", "có thể nêu", 'identifies', 'identifies', 'identifies'];
export const RUB_B = ['', "gần như không", 'rudimentary', 'moderate', 'good', 'advanced'];               // visual evidence of 2-D skills
export const SKILL_LVL = ['', "không có hoặc không rõ", "mới hình thành và chưa phát triển", 'adequate', 'proficient', "phát triển cao"];
export const RUB_C = ['', "gần như không có bằng chứng", "gần như không có bằng chứng", "rõ ràng, nhưng có thể chưa rõ hoặc thể hiện không nhất quán", 'evident', "rõ ràng và thể hiện sự tổng hợp"];
export const RUB_C_SHORT = ['', "gần như không có", "gần như không có", 'unclear', 'evident', 'synthesis'];
export const MPI_LVL = ['', "gần như không có", "gần như không có", "rõ ràng, nhưng chưa rõ hoặc thể hiện không nhất quán", 'evident', "rõ ràng và thể hiện sự tổng hợp"];
// the decision rule: writing that does not identify materials, processes and ideas leaves only 1 and 2; writing
// completely unrelated to the works caps the score at 2. `level` is where the visual evidence (B and C together) sits.
export const swScore = (written, level) => written === 'identifies' ? level : Math.min(level, 2);
export const CASES = [
  { written: 'identifies', level: 4, text: "phần viết nêu cả ba; kỹ năng tốt; quan hệ rõ ràng" },
  { written: 'missing', level: 4, text: "trường ý tưởng chỉ để tên tác phẩm; kỹ năng tốt; quan hệ rõ ràng" },
  { written: 'identifies', level: 5, text: "phần viết nêu cả ba; kỹ năng nâng cao; tổng hợp" },
  { written: 'unrelated', level: 3, text: "phần viết mô tả các tác phẩm khác; kỹ năng trung bình" },
  { written: 'identifies', level: 3, text: "phần viết nêu cả ba; kỹ năng trung bình; quan hệ chưa rõ" },
];
export const caseAt = s => { const c = cycle(s, 'rubric', CASES.length), k = CASES[c.k]; return { ...c, ...k, score: swScore(k.written, k.level), capped: swScore(k.written, k.level) < k.level }; };
export const WRITTEN_SHORT = { identifies: "nêu cả ba", missing: "thiếu ý tưởng", unrelated: 'unrelated' };
export const WRITTEN = { identifies: "nêu chất liệu, quy trình và ý tưởng", missing: "không nêu đủ cả ba", unrelated: "hoàn toàn không liên quan đến các tác phẩm" };

// ---------- 7.5 critique: four ways of looking (CED 1.A.4, 1.E.1, 3.B.1) ----------
export const STEPS = [
  { key: 'describe', name: "Mô tả", text: "gọi tên những gì có đó: các thành phần, được chỉ ra và liệt kê" },
  { key: 'analyze', name: "Phân tích", text: "các thành phần tương tác ra sao: cái nào nối với cái nào" },
  { key: 'interpret', name: "Diễn giải", text: "sự hiểu dựa trên trải nghiệm và quan điểm cá nhân" },
  { key: 'evaluate', name: "Đánh giá", text: "dùng bằng chứng để so sánh tác phẩm với các tiêu chí cụ thể" },
];
export const CONTEXT = ['when', 'where', 'how', 'why', "bởi ai"];    // a work was made, and viewed (CED 1.C.4)

// ---------- 7.6 photographing the work (studio set-up hypothetical; the light law is the inverse square with the cosine) ----------
// a work W inches wide; lamps L inches from its centre, at ANG degrees to its surface. Light on a point x along the
// work from a lamp at (lx, lz): E = I · lz / r³ (inverse square times the cosine of the angle of incidence).
export const PHOTO = { W: 24, H: 18, L: 48, ANG: 45, cam: 60, tilt: 20 };
const rad = d => d * Math.PI / 180;
export const lampPos = side => [side * PHOTO.L * Math.cos(rad(PHOTO.ANG)), PHOTO.L * Math.sin(rad(PHOTO.ANG))];
export const lux = (x, lamps) => lamps.reduce((a, side) => { const [lx, lz] = lampPos(side), r = Math.hypot(x - lx, lz); return a + lz / r ** 3; }, 0);
// one lamp on the left: the far edge's light as a share of the near edge's; two lamps: the edge against the centre
export const ONE_LAMP = lux(PHOTO.W / 2, [-1]) / lux(-PHOTO.W / 2, [-1]);
export const TWO_LAMP = lux(PHOTO.W / 2, [-1, 1]) / lux(0, [-1, 1]);
// keystone: a work tilted by `tilt` degrees to the lens shows its far edge narrower: far ÷ near widths on the photo
export const keystone = (tilt, d = PHOTO.cam, h = PHOTO.H) => { const z = h / 2 * Math.sin(rad(tilt)); return (d - z) / (d + z); };
export const KEY = keystone(PHOTO.tilt);
export const photoU = u => ({ two: smooth(0.22, 0.3, u) * (1 - smooth(0.94, 1, u)), tilt: smooth(0.4, 0.48, u) * (1 - smooth(0.6, 0.68, u)), crop: smooth(0.72, 0.84, u) * (1 - smooth(0.94, 1, u)) });
export const photoStep = u => u < 0.26 ? "một đèn: phía xa tối đi" : u < 0.4 ? "hai đèn ở 45°: ánh sáng đều" : u < 0.64 ? `nghiêng ${PHOTO.tilt}°: mép xa co lại (méo hình thang)` : u < 0.74 ? "lại vuông góc với ống kính" : "cắt sát các mép của tác phẩm";
// what ced.txt lists as images that do not support success
export const BAD_IMAGES = ['unclear', "mất nét", "thiếu tương phản và chi tiết", 'distorted', "quá sáng hoặc quá tối", 'incomplete', 'ambiguous', "nền gây xao nhãng"];

// ---------- 7.7 the 2025 AP 2-D Art and Design scores (College Board, 48,798 students) ----------
export const DIST = [{ s: 5, p: 11.8 }, { s: 4, p: 29.3 }, { s: 3, p: 41.9 }, { s: 2, p: 13.6 }, { s: 1, p: 3.3 }];
export const N2025 = 48798;
export const PASS = Math.round(10 * DIST.filter(d => d.s >= 3).reduce((a, d) => a + d.p, 0)) / 10;   // 3 or higher
export const scoreU = u => smooth(0.04, 0.5, u) * (1 - smooth(0.9, 1, u));

// ---------- 7.8 choosing the five: ten candidate works, rated on the rubric's two visual criteria (hypothetical) ----------
// skill and mpi on the 1–5 levels; idea: is the written idea visually evident in the work?
export const POOL = [
  { skill: 4, mpi: 4, idea: true }, { skill: 3, mpi: 2, idea: false }, { skill: 5, mpi: 5, idea: true }, { skill: 4, mpi: 3, idea: true },
  { skill: 2, mpi: 2, idea: false }, { skill: 5, mpi: 4, idea: true }, { skill: 3, mpi: 3, idea: true }, { skill: 4, mpi: 5, idea: true },
  { skill: 5, mpi: 3, idea: false }, { skill: 4, mpi: 4, idea: true },
];
export const rank = w => w.skill + w.mpi + (w.idea ? 1 : 0);
export const CHOSEN = POOL.map((w, i) => i).sort((a, b) => rank(POOL[b]) - rank(POOL[a]) || a - b).slice(0, SW.works);
export const chooseU = u => ({ rise: smooth(0.2, 0.5, u) * (1 - smooth(0.88, 0.98, u)) });
