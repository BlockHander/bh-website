// The synthesis essay: every number the pages quote and the figure draws. Exam facts are the CED's (Fall 2024, pp.107–111)
// and the Question 1 rubric's (effective Fall 2019). The six sources, their chart, the sample prompt and every sample
// sentence are written for Atlas: a hypothetical town (Millbrook), hypothetical people, invented numbers, and the pages
// say so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { table: 24, prompt: 18, timing: 20, sources: 24, sort: 16, pin: 18, threads: 14, cite: 18, line: 20, chart: 16, counter: 16, stair: 20, context: 16 };
export const STILL = { table: 15, prompt: 4, timing: 7, sources: 9, sort: 9, pin: 15, threads: 10.5, cite: 4, line: 16, chart: 11, counter: 13, stair: 18, context: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a scene that steps through n items, one per equal slice of its run: { k, u } (u is 0..1 within the slice)
export const stepAt = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam (CED pp.107–109) ----------
export const EXAM = { sectionMin: 135, readingMin: 15, essays: 3, perEssay: 40, points: 6, weight: 0.55, minSources: 3, sources: 6, visual: 2, words: 500 };
// an Atlas plan for the synthesis essay's time, in minutes (the CED only recommends about 40 per essay)
export const PLAN = [
  { key: 'read', name: "đọc và chú thích các nguồn", min: EXAM.readingMin, when: "thời gian đọc" },
  { key: 'thesis', name: "quan điểm, luận đề và dàn ý", min: 5, when: 'Q1' },
  { key: 'write', name: "viết các đoạn thân bài", min: 30, when: 'Q1' },
  { key: 'check', name: "đọc lại: trích dẫn, bình luận", min: 5, when: 'Q1' },
];
export const PLAN_Q1 = PLAN.filter(p => p.when === 'Q1').reduce((a, p) => a + p.min, 0);   // 40
// the section as one ribbon: the reading period, then three essays
export const SEGS = [
  { key: 'reading', name: "thời gian đọc", min: EXAM.readingMin },
  { key: 'q1', name: "Q1 tổng hợp", min: EXAM.perEssay },
  { key: 'q2', name: "Q2 phân tích tu từ", min: EXAM.perEssay },
  { key: 'q3', name: "Q3 lập luận", min: EXAM.perEssay },
];
export const segStart = i => SEGS.slice(0, i).reduce((a, s) => a + s.min, 0);
export const timeMin = u => EXAM.sectionMin * smooth(0.04, 0.92, u);
export const segAt = m => { let i = 0; while (i < SEGS.length - 1 && m >= segStart(i + 1)) i++; return i; };
// what the plan says to be doing at minute m of the section
export const planAt = m => {
  if (m < EXAM.readingMin) return PLAN[0].name;
  if (m >= EXAM.readingMin + EXAM.perEssay) return "hai bài luận còn lại";
  const t = m - EXAM.readingMin; return t < PLAN[1].min ? PLAN[1].name : t < PLAN[1].min + PLAN[2].min ? PLAN[2].name : PLAN[3].name;
};

// ---------- the stable prompt wording (CED p.110), and three subjects that fill its slots ----------
export const STABLE = ["Carefully read the following six sources, including the introductory information for each source.",
  "Write an essay that synthesizes material from at least three of the sources and develops your position on"];
export const TOPICS = [
  { intro: "Eminent domain is the power governments have to acquire property …", subject: "the notion that eminent domain is productive and beneficial", from: "Câu hỏi mẫu của CED" },
  { intro: "As the Internet age changes what and how people read …", subject: "the role, if any, that public libraries should serve in the future", from: "Câu hỏi mẫu của CED" },
  { intro: "Many towns have tried closing their main streets to cars …", subject: "whether towns should close their main streets to cars", from: "Đề mẫu của Atlas" },
];

// ---------- Atlas's sample prompt: six hypothetical sources about a car-free Main Street ----------
// stance toward closing the street: for, against, or complicates (agrees in part, or adds a condition)
export const SOURCES = [
  { key: 'A', kind: 'text', short: "Okafor op-ed", who: "Dana Okafor, chủ một cửa hàng đồ sắt trên Main Street", where: "một bài ý kiến trên Millbrook Courier, tờ báo của thị trấn", stance: 'against', gist: "khách mua hàng nặng phải lái xe, đỗ xe và chất hàng; con đường bị đóng sẽ đẩy họ ra trung tâm thương mại" },
  { key: 'B', kind: 'chart', short: "Planning Office chart", who: "Văn phòng Quy hoạch Millbrook, đơn vị chạy thử nghiệm", where: "một biểu đồ trong báo cáo về đợt đóng đường thử nghiệm mùa hè", stance: 'for', gist: "lượng khách trung bình mỗi ngày tăng vào cả ngày thường và cuối tuần trong thời gian đóng đường" },
  { key: 'C', kind: 'text', short: "Lin article", who: "Priya Lin, một nhà quy hoạch giao thông", where: "một bài báo trên tạp chí dành cho các nhà quy hoạch đô thị", stance: 'complicates', gist: "những con đường không xe ở các thị trấn khác làm tăng doanh thu nhà hàng và quán cà phê, trong khi các cửa hàng bán hàng cồng kềnh mất một phần" },
  { key: 'D', kind: 'text', short: "Hale statement", who: "Marcus Hale, đại diện hiệp hội tài xế giao hàng khu vực", where: "một tuyên bố gửi hội đồng thị trấn", stance: 'complicates', gist: "tài xế có thể làm việc với một con đường bị đóng nếu được phép chất dỡ hàng trước 10 giờ sáng và giữ các khu vực ở đường phụ" },
  { key: 'E', kind: 'image', short: "tourism photo", who: "văn phòng du lịch Millbrook", where: "một bức ảnh trên trang web của họ", stance: 'for', gist: "bàn ghế giữa lòng đường, đám đông đi bộ, một giá để xe đạp, một biển báo khu bốc dỡ hàng ở góc phố" },
  { key: 'F', kind: 'text', short: "Abernathy letter", who: "Ruth Abernathy, một giáo viên đã nghỉ hưu đi xe lăn", where: "một lá thư gửi biên tập viên của Millbrook Courier", stance: 'against', gist: "chỗ đỗ xe gần nhất đã dời ra xa ba dãy nhà; bà đề nghị có điểm đón trả khách dành cho người khuyết tật và một xe đưa đón" },
];
export const STANCE = { for: "ủng hộ việc đóng đường", complicates: 'complicates', against: "phản đối việc đóng đường" };
// Source B: average daily visitors on Main Street (hypothetical, from the hypothetical report)
export const CHART = { title: "Lượng khách trung bình mỗi ngày trên Main Street", cats: ['weekdays', 'weekends'], before: [2400, 3800], during: [3100, 5200], max: 6000 };
export const CH_DIFF = CHART.cats.map((_, i) => CHART.during[i] - CHART.before[i]);                   // 700, 1400
export const CH_PCT = CHART.cats.map((_, i) => CH_DIFF[i] / CHART.before[i]);                          // 0.29, 0.37
export const pct = x => `${Math.round(100 * x)}%`;
export const n0 = n => n.toLocaleString('en-US');

// ---------- Row A: three intended theses, one point or none ----------
export const THESES = [
  { key: 'restate', name: "nhắc lại đề bài", text: "Towns closing their main streets to cars is a debate with many sides.", pts: 0 },
  { key: 'some', name: "có người nói, người khác nói", text: "Some people say closing Main Street helps the town, and others say it hurts businesses.", pts: 0 },
  { key: 'defend', name: "một quan điểm có thể bảo vệ", text: "Towns should close their main streets to cars, but only once deliveries and drivers with disabilities have a guaranteed way in.", pts: 1 },
];

// ---------- the line of reasoning: three claims, each held by sources (the sample essay's plan) ----------
export const CLAIMS = [
  { name: "more people come on foot", src: ['B', 'E'] },
  { name: "the gain is uneven, so plan for it", src: ['C', 'A'] },
  { name: "access must be built in", src: ['D', 'F'] },
];
export const CLAIM_SRC = [...new Set(CLAIMS.flatMap(c => c.src))];
// the line scene: threads appear one at a time; distinct sources used so far
export const LINE_N = CLAIMS.reduce((a, c) => a + c.src.length, 0);   // 6 threads
export const lineShown = u => Math.floor(smooth(0.05, 0.7, u) * LINE_N + 1e-9) * (u < 0.94 ? 1 : 0);
export const lineSources = u => new Set(CLAIMS.flatMap(c => c.src).slice(0, lineShown(u))).size;

// ---------- Row B: the five bands, from the rubric ----------
export const ROWB = [
  { pts: 0, evid: "ít hơn hai nguồn", comm: "nhắc lại luận đề hoặc lặp lại các nguồn" },
  { pts: 1, evid: "ít nhất hai nguồn", comm: "tóm tắt dẫn chứng; không giải thích" },
  { pts: 2, evid: "ít nhất ba nguồn", comm: "giải thích một số dẫn chứng; không có mạch lập luận, hoặc mạch lập luận sai" },
  { pts: 3, evid: "dẫn chứng cụ thể, từ ba nguồn trở lên, cho mọi luận điểm", comm: "giải thích dẫn chứng nào đó ủng hộ mạch lập luận ra sao" },
  { pts: 4, evid: "dẫn chứng cụ thể, từ ba nguồn trở lên, cho mọi luận điểm", comm: "luôn giải thích dẫn chứng ủng hộ mạch lập luận ra sao" },
];
export const stairAt = s => stepAt(s, 'stair', ROWB.length);
// Row C: the four routes to the point (rubric, Q1 decision rules)
export const ROWC = [
  "khám phá các điểm phức tạp hay căng thẳng giữa các nguồn, nhất quán",
  "nêu ra hệ quả hoặc hạn chế của một lập luận trong bối cảnh rộng hơn",
  "đưa ra các lựa chọn tu từ luôn củng cố lập luận",
  "một văn phong nhất quán sinh động và thuyết phục",
];

// ---------- scene timings ----------
// table: a thread from each source to the position, drawn one after another, then held
export const tableU = u => ({ grow: smooth(0.06, 0.62, u), out: smooth(0.9, 1, u) });
export const tableN = u => Math.floor(smooth(0.06, 0.62, u) * SOURCES.length + 1e-9) * (u < 0.9 ? 1 : 0);
// prompt: the slots empty and refill with the next subject, once per topic
export const promptAt = s => stepAt(s, 'prompt', TOPICS.length);
// sources: each card in turn lifts and shows its introductory line
export const srcAt = s => stepAt(s, 'sources', SOURCES.length);
// sort: cards slide into three trays, hold, and come back
export const sortW = u => smooth(0.1, 0.5, u) * (1 - smooth(0.82, 0.98, u));
// pin: the three theses in turn
export const pinAt = s => stepAt(s, 'pin', THESES.length);
// threads: the summary hangs loose, then commentary ties it
export const threadsU = u => ({ hang: smooth(0.02, 0.2, u), tie: smooth(0.42, 0.62, u), out: smooth(0.9, 1, u) });
// cite: quotation, paraphrase, summary, each tagged in turn
export const CITE = [
  { key: 'quote', name: "trích dẫn trực tiếp", tag: "(Source C)", ex: "Lin found that restaurants “gained the most” when cars left (Source C)." },
  { key: 'para', name: "diễn giải lại (paraphrase)", tag: "(Lin article)", ex: "In the towns Lin studied, cafés and restaurants did better than any other shops (Lin article)." },
  { key: 'sum', name: 'summary', tag: "(Source C)", ex: "Lin argues that car-free streets help some businesses and hurt others (Source C)." },
];
export const citeAt = s => stepAt(s, 'cite', CITE.length);
// chart: the bars rise, then the differences are measured
export const chartU = u => ({ before: smooth(0.04, 0.24, u), during: smooth(0.26, 0.46, u), diff: smooth(0.52, 0.66, u), out: smooth(0.9, 1, u) });
// counter: the opposing source pushes, the claim concedes and rebuts
export const counterU = u => ({ push: smooth(0.06, 0.24, u), concede: smooth(0.3, 0.46, u), rebut: smooth(0.52, 0.7, u), out: smooth(0.9, 1, u) });
export const counterStep = u => u < 0.28 ? "Source A đẩy ngược lại" : u < 0.5 ? "nhượng bộ: với phần lớn cửa hàng" : u < 0.88 ? "bác lại bằng Source C" : "luận điểm đã giới hạn vẫn đứng vững";
// context: the ring of the broader context widens; the tension between two sources pulls taut
export const contextU = u => ({ ring: smooth(0.08, 0.45, u), taut: smooth(0.4, 0.66, u), out: smooth(0.9, 1, u) });
