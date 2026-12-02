// Management and strategy (AP Business with Personal Finance, Unit 4): every number the pages, plates, readouts and
// figure use, and each scene's clock. One business runs through the chapter: Juniper Coffee, a hypothetical regional
// coffee roaster with eight cafés and an office-delivery line, made up to teach with. Its pay, benefits, KPIs, decision
// and analyses are all hypothetical and computed here from named constants. Real facts (the federal minimum wage,
// Porter's 1979 article) are sourced beside them.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn in full
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);

export const usd = v => `$${Math.round(v).toLocaleString('en-US')}`;
export const usd2 = v => `$${v.toFixed(2)}`;
export const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
export const BIZ = "Juniper Coffee", CAFES = 8;

// ---------- cover and 4.1: the four functions of management, round the business's three kinds of resource ----------
export const FUNCS = [
  { k: 'planning', what: "đặt mục tiêu và chọn cách đạt được chúng", eg: "mục tiêu mở quán cà phê thứ chín trong vòng hai năm" },
  { k: 'organizing', what: "sắp xếp con người, tiền bạc và thiết bị để thực hiện kế hoạch", eg: "giao cho cơ sở mới một quản lý, một ngân sách và một ca rang" },
  { k: 'leading', what: "chỉ đạo và thúc đẩy mọi người hướng tới mục tiêu", eg: "giải thích kế hoạch cho nhân viên và huấn luyện đội ngũ mới" },
  { k: 'evaluating', what: "đo kết quả so với mục tiêu và điều chỉnh hướng đi", eg: "so sánh doanh số hằng tháng của các quán với mục tiêu" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "Tổng giám đốc điều hành",
  depts: [
    { k: "Vận hành", head: "quản lý vận hành", sup: ["giám sát xưởng rang", "giám sát ca quán cà phê"] },
    { k: "Marketing", head: "quản lý marketing", sup: ["phụ trách mạng xã hội", "nhân viên bán hàng"] },
    { k: "Tài chính", head: "quản lý tài chính", sup: ["giám sát kế toán"] },
    { k: "Nhân sự", head: "quản lý nhân sự", sup: ['recruiter'] },
  ],
  mission: "cà phê ngon, rang ngay gần nhà",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "công chúng"];
export const LEAD_SKILLS = ["diễn đạt tầm nhìn và sứ mệnh", "xây dựng các đội nhóm hiệu quả", "giải quyết xung đột", "tạo động lực cho mọi người"];
export const TALK_SKILLS = ["diễn đạt ý tưởng rõ ràng", "giao tiếp thuyết phục", "lắng nghe đồng cảm", "tiếp nhận và phản hồi các ý kiến góp ý"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "rang cà phê", who: 'roasters', comp: "nghề rang và kiểm soát chất lượng", out: false },
  { k: "phục vụ khách hàng", who: 'baristas', comp: "pha chế đồ uống và dịch vụ khách hàng", out: false },
  { k: 'marketing', who: "đội marketing", comp: "quảng bá và mạng xã hội", out: false },
  { k: "bán hàng cho văn phòng", who: "nhân viên bán hàng", comp: "đàm phán và quản lý khách hàng", out: false },
  { k: "quản lý tài chính", who: "đội tài chính", comp: "ghi sổ và lập ngân sách", out: false },
  { k: 'payroll', who: "một công ty tính lương bên ngoài", comp: "không phải năng lực cốt lõi: thuê ngoài", out: true },
  { k: "lái xe giao hàng", who: "một công ty chuyển phát", comp: "không phải năng lực cốt lõi: thuê ngoài", out: true },
];
export const TRAINING = ["giáo dục sau trung học", 'apprenticeships', "đào tạo tại chỗ", "đào tạo trực tuyến", "giáo dục thường xuyên"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["toàn thời gian", "bán thời gian", 'temporary', 'contract'];
// $20 an hour for 40 hours; a salary of $46,800 a year ($900 a week); $10 a unit (piece rate); $320 base + $6 a unit
// (commission); with these, hourly, piece rate and commission all pay $800 at 80 units a week
export const PAY = { wage: 20, hours: 40, salary: 46800, weeks: 52, piece: 10, base: 320, comm: 6, qmax: 120 };
export const payHourly = () => PAY.wage * PAY.hours;                                   // 800
export const paySalary = () => PAY.salary / PAY.weeks;                                 // 900
export const payPiece = q => PAY.piece * q;
export const payComm = q => PAY.base + PAY.comm * q;
export const CROSS = payHourly() / PAY.piece;                                          // 80 units: piece rate = hourly
export const COMM_CROSS = (payHourly() - PAY.base) / PAY.comm;                         // 80 units: commission = hourly
// profit sharing: a pool of 5% of operating profit split over the staff (FIN below), shown on the page
export const SHARE = { pct: 0.05, staff: 60 };
// the federal minimum wage, $7.25 an hour since 24 July 2009 (Fair Labor Standards Act; U.S. Department of Labor)
export const MIN_WAGE = 7.25;
// the output the figure sweeps through, out and back once a run
export const payQ = c => sweep(c, 20, 110, RUN);

// ---------- 4.1 benefits and retention: one store manager's total compensation, and the cost of replacing one ----------
export const COMP = [
  { k: 'salary', v: 50000 },
  { k: "bảo hiểm y tế", v: 7000 },
  { k: "đóng góp tương ứng cho hưu trí", v: 2000 },
  { k: "tài khoản tiết kiệm y tế", v: 1000 },
  { k: "bảo hiểm thương tật", v: 500 },
  { k: "hoàn trả học phí", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "mất năng suất", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "tăng lương (5%)", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "giờ giấc hoặc địa điểm linh hoạt", "ghi nhận và khen thưởng", "lịch làm việc linh hoạt", "văn hóa nơi làm việc tích cực"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "điểm hài lòng", v: 4.4, target: 4.5, max: 5, fmt: v => `${v.toFixed(1)} trên 5` },
  { k: 'market', kpi: "thị phần", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "giao hàng đúng hạn", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "biên lợi nhuận gộp", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "năm ngoái", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
  { yr: "năm nay", rev: 2400000, cogs: 840000, opex: 1320000, cash: -60000 },
].map(y => ({ ...y, gp: y.rev - y.cogs, op: y.rev - y.cogs - y.opex, gpm: (y.rev - y.cogs) / y.rev, opm: (y.rev - y.cogs - y.opex) / y.rev }));
export const ROASTER = 380000;                                                         // the roaster, paid in cash
export const finNow = c => turn(c, FIN.length);

// ---------- 4.2 customer, market and operations KPIs, this year ----------
export const CUST = { spend: 48000, newCust: 4000, order: 6, visits: 30, years: 3, start: 1000, kept: 720, sat: 4.4 };
export const CAC = CUST.spend / CUST.newCust;                                           // $12
export const CLV = CUST.order * CUST.visits * CUST.years;                               // $540
export const RETAIN = CUST.kept / CUST.start;                                           // 72%
export const MKT = { size: 20000000 };                                                  // local coffee-shop sales, a year
export const SHARE_MKT = FIN[1].rev / MKT.size;                                         // 12%
export const OPS = { cups: 400000, orders: 5000, right: 4850, deliveries: 2000, onTime: 1880, delivCost: 7000 };
export const UNIT_COST = FIN[1].cogs / OPS.cups;                                        // $2.10 a cup
export const ACCURACY = OPS.right / OPS.orders;                                         // 97%
export const ON_TIME = OPS.onTime / OPS.deliveries;                                     // 94%
export const DELIV_EACH = OPS.delivCost / OPS.deliveries;                               // $3.50 a delivery
// the figure's grid of 50 deliveries, as many late as the rate says
export const GRID = 50, LATE = Math.round(GRID * (1 - ON_TIME));                        // 3

// ---------- 4.2 benchmarks: this year against last year (internal) and the industry (external) ----------
// up: true if higher is better
export const BENCH = [
  { k: "biên lợi nhuận gộp", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "giao hàng đúng hạn", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "giữ chân khách hàng", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "chi phí thu hút khách hàng", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "tăng doanh số cà phê hạt nguyên cho văn phòng, vốn có biên lợi nhuận cao hơn đồ uống ở quán";
export const TACTICS = ["tuyển một đại diện bán hàng thứ hai", "đề nghị các văn phòng một gói đăng ký hằng tháng", "cho dùng thử cà phê tại các ngày mở cửa văn phòng", "giao hàng hai lần một tuần theo một tuyến cố định"];
export const DATA = ["kết quả tài chính", 'customers', 'competitors', "xu hướng thị trường"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "Vấn đề", what: "Hàng chờ buổi sáng ở các quán dài đến mức khách bỏ đi mà không mua." },
  { k: "Các phương án", what: "A: mở quán cà phê thứ chín gần đó. B: ra mắt ứng dụng đặt trước kèm giao hàng." },
  { k: "Tiêu chí", what: "tỷ suất hoàn vốn đầu tư, thương hiệu và sứ mệnh, rủi ro vận hành, tác động lên nhân viên" },
  { k: "Đánh giá", what: "Chấm điểm từng phương án theo từng tiêu chí, kèm bằng chứng." },
  { k: "Quyết định", what: "Chọn một phương án và nêu lý do; sau đó theo dõi bằng các KPI." },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "quán cà phê thứ chín", cost: 400000, profit: 80000 },
  { k: 'B', name: "đặt hàng và giao hàng qua ứng dụng", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "tỷ suất hoàn vốn đầu tư, chi phí, lợi nhuận, tổng doanh số"],
  ['market', "khả năng cạnh tranh: có giành được khách hàng từ đối thủ không?"],
  ['operational', "rủi ro chuỗi cung ứng, công suất, giao hàng"],
  ['organizational', "tác động lên nhân viên"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["tỷ suất hoàn vốn đầu tư", "thương hiệu và sứ mệnh", "rủi ro vận hành thấp", "tác động lên nhân viên"];
export const SCORE = { A: [3, 5, 2, 4], B: [4, 3, 4, 3] };
export const W0 = [0.4, 0.2, 0.2, 0.2], W1 = [0.2, 0.4, 0.2, 0.2];
export const wAt = t => W0.map((w, i) => w + (W1[i] - w) * t);
export const total = (k, w) => SCORE[k].reduce((s, v, i) => s + v * w[i], 0);
export const TOT0 = { A: total('A', W0), B: total('B', W0) };                           // 3.4, 3.6
export const TOT1 = { A: total('A', W1), B: total('B', W1) };                           // 3.8, 3.4
export const FLIP = (TOT0.B - TOT0.A) / ((TOT0.B - TOT0.A) - (TOT1.B - TOT1.A));        // 1/3 of the way across
export const weighT = c => smooth(0.08, 0.42, runU(c)) * (1 - smooth(0.58, 0.92, runU(c)));

// ---------- 4.4 Porter's five forces on Juniper's local coffee market, each rated 1 (weak) to 5 (strong) ----------
// Michael E. Porter, “How Competitive Forces Shape Strategy,” Harvard Business Review, March–April 1979
export const FORCES = [
  { k: "cạnh tranh giữa các đối thủ", short: 'rivalry', v: 5, why: "hàng chục quán bán những đồ uống gần giống nhau; ít sức mạnh định giá",
    strong: "nhiều đối thủ trực tiếp, sản phẩm tương đương, ít sức mạnh định giá", weak: "ít đối thủ, sản phẩm khác biệt, có sức mạnh định giá" },
  { k: "mối đe dọa từ người mới gia nhập", short: "người mới gia nhập", v: 4, why: "một quán cà phê chỉ cần hợp đồng thuê mặt bằng và một máy pha espresso: rào cản gia nhập thấp",
    strong: "rào cản gia nhập thấp: người mới dễ vào và giành thị phần", weak: "rào cản cao: chi phí khởi sự lớn, giấy phép, thương hiệu có khách hàng trung thành" },
  { k: "mối đe dọa từ sản phẩm thay thế", short: 'substitutes', v: 4, why: "pha cà phê tại nhà, nước tăng lực và cà phê ở trạm xăng đáp ứng cùng nhu cầu",
    strong: "nhiều lựa chọn thay thế, rẻ hơn, dễ mua hơn hoặc tốt hơn", weak: "ít lựa chọn thay thế đáp ứng nhu cầu tốt bằng" },
  { k: "quyền lực của khách hàng", short: 'customers', v: 2, why: "hàng nghìn người mua nhỏ, không ai chiếm phần lớn doanh số, dù việc chuyển đổi rất dễ",
    strong: "ít khách hàng, mỗi người chiếm một phần lớn doanh số; chi phí thu hút khách hàng cao; chi phí chuyển đổi thấp", weak: "nhiều khách hàng nhỏ; chi phí thu hút khách hàng thấp; chi phí chuyển đổi cao" },
  { k: "quyền lực của nhà cung cấp", short: 'suppliers', v: 3, why: "nhiều nhà nhập khẩu cà phê nhân xanh, nhưng các lô đặc sản và phụ tùng máy rang chỉ đến từ ít nơi",
    strong: "ít bên cung ứng nguồn lực; chuyển đổi tốn kém", weak: "nhiều bên cung ứng; chuyển đổi rẻ" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "xưởng rang riêng: hạt cà phê tươi, một năng lực cốt lõi" },
  { q: 1, k: "chỉ có một máy rang: máy hỏng là nguồn cung dừng" },
  { q: 2, k: "các văn phòng mở cửa trở lại và mua dịch vụ cà phê" },
  { q: 3, k: "giá cà phê nhân xanh tăng sau các vụ mùa kém" },
  { q: 0, k: "một thương hiệu địa phương được yêu mến và nổi tiếng" },
  { q: 1, k: "nguồn vốn hạn chế sau khi mua máy rang thứ hai" },
  { q: 2, k: "một chuỗi quán cà phê đối thủ đóng hai cửa hàng" },
  { q: 3, k: "một chuỗi quốc gia đang định vào thị trấn" },
];
export const QUAD = [
  { k: "Điểm mạnh", side: 'internal', help: true, act: "phát huy" },
  { k: "Điểm yếu", side: 'internal', help: false, act: 'address' },
  { k: "Cơ hội", side: 'external', help: true, act: "tận dụng" },
  { k: "Các mối đe dọa", side: 'external', help: false, act: "ứng phó" },
];
export const ACTIONS = [
  "quảng bá độ tươi của xưởng rang tới các văn phòng",
  "thuê bảo trì một máy rang dự phòng theo hợp đồng",
  "chào bán gói đăng ký cho văn phòng gần các cửa hàng đã đóng",
  "chốt giá hạt cà phê bằng hợp đồng cung ứng một năm",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
