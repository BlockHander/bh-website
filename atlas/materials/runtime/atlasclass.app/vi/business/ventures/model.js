// Businesses, competition, and new ideas (AP Business with Personal Finance, Unit 1): every number the pages, plates,
// readouts and figure use, and each scene's clock. The running example, Kestrel Bottles (a leak-proof insulated water
// bottle for students), and every other business, market, survey and score here are hypothetical, made up to teach with;
// the pages say so. The course facts (the six canvas components, the Unit 1 deliverables, the department list) are the
// CED's (AP Business with Personal Finance Course and Exam Description, effective Fall 2026).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn in full
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);
const sum = a => a.reduce((s, x) => s + x, 0);
export const usd = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const CO = "Kestrel Bottles";   // the running example (hypothetical)

// ---------- the opener: the Business Canvas, its six components, and the seven Unit 1 deliverables ----------
export const CANVAS = ["Tổ chức", "Vận hành", "Khách hàng", "Sản phẩm", "Thị trường", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "vấn đề khách hàng đã được kiểm chứng", topic: '1.1, 1.4' },
  { on: 3, k: "ý tưởng sản phẩm", topic: '1.4' },
  { on: 0, k: "tuyên bố tầm nhìn", topic: '1.5' },
  { on: 0, k: "tuyên bố sứ mệnh", topic: '1.5' },
  { on: 1, k: "kế hoạch chuỗi cung ứng", topic: '1.8' },
  { on: 4, k: "kế hoạch lợi thế cạnh tranh", topic: '1.2' },
  { on: 4, k: "phân tích PESTEL", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "học sinh mang bình trong ba lô", short: 'students', need: "bình rò rỉ ra sách vở", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "bình quá nặng để mang", n: 5, served: false },
  { k: "nhân viên văn phòng", short: "nhân viên văn phòng", need: "đồ uống nguội đi trước buổi trưa", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "một phụ huynh", consumer: "con của phụ huynh" };

// ---------- 1.1 value: what a bottle is worth to a customer, its price, and what it costs to make ----------
export const VAL = { worth: 30, price: 24, cost: 9 };
export const CAPTURE = VAL.price - VAL.cost;     // $15 a bottle kept by the business
export const KEEP = VAL.worth - VAL.price;       // $6 of worth the customer gets above the price
// the column builds over a run: cost, then the captured margin, then the customer's share; then empties
export const valG = c => { const u = runU(c); return { cost: smooth(0.04, 0.2, u), cap: smooth(0.24, 0.42, u), keep: smooth(0.46, 0.64, u), out: smooth(0.9, 0.99, u) }; };

// ---------- 1.2 a market: sellers ask high, buyers offer low, and a prevailing price emerges ----------
// a pint of strawberries at a farmers' market (hypothetical): each seller's opening ask and each buyer's opening offer
export const ASKS = [6.0, 5.5, 5.0, 4.75], OFFERS = [2.0, 2.5, 3.0, 3.5];
export const PRICE = 4.0;   // where they meet
export const PRICE_AXIS = [1, 7];
// over a run every ask and offer moves to the market price, trades happen, then they return to the opening quotes
export const mktG = c => { const u = runU(c); return smooth(0.06, 0.5, u) * (1 - smooth(0.82, 0.97, u)); };
export const quote = (open, c) => open + (PRICE - open) * mktG(c);

// ---------- 1.2 competitiveness: four markets from most to least competitive, and a would-be entrant ----------
export const MARKETS = [
  { k: "hàng hóa cơ bản", eg: "các trang trại lúa mì", rivals: 9, how: "sản phẩm giống hệt: thắng bằng cách sản xuất với chi phí thấp nhất", entry: "vào dễ dàng" },
  { k: "đối thủ khác biệt hóa", eg: "các quán cà phê", rivals: 6, how: "thắng bằng cách cho thấy sản phẩm tốt hơn: chất lượng, tính năng, dịch vụ, giá, marketing", entry: "vào bằng một sản phẩm khác" },
  { k: "rào cản gia nhập", eg: "thuốc có bằng sáng chế", rivals: 3, how: "bằng sáng chế, quy định, nhà cung cấp khan hiếm, chi phí khởi sự cao, quy mô", entry: "bị rào cản chặn lại" },
  { k: "một nhà độc quyền", eg: "công ty cấp nước của một thị trấn", rivals: 1, how: "một người bán một sản phẩm độc nhất, bảo vệ các rào cản của mình", entry: "không vào được" },
];
export const BARRIERS = ["sở hữu trí tuệ (bằng sáng chế)", "các quy định hạn chế đối thủ", "khả năng tiếp cận nhà cung cấp bị hạn chế", "chi phí khởi sự cao", "giá thấp nhờ quy mô lớn"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "Chính trị", ex: "thành phố cấm chai nhựa dùng một lần trong trường học", s: 1 },
  { f: "Kinh tế", ex: "lạm phát làm tăng giá thép không gỉ", s: -1 },
  { f: "Xã hội", ex: "học sinh mang bình cả ngày như một xu hướng lối sống", s: 1 },
  { f: "Công nghệ", ex: "các cửa hàng trực tuyến tiếp cận học sinh ở bất cứ đâu", s: 1 },
  { f: "Môi trường", ex: "khách hàng muốn sản phẩm dùng lại được, tái chế được", s: 1 },
  { f: "Pháp lý", ex: "các quy tắc an toàn tiếp xúc thực phẩm đòi hỏi kiểm nghiệm mọi chiếc nắp mới", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["Millbrook", "Eastport"];
export const SCORES = [
  { f: "Chính trị", a: 1, b: 0, why: ["một khoản hỗ trợ của tiểu bang cho việc mua từ các trang trại địa phương", "không có chương trình nào theo hướng nào"] },
  { f: "Kinh tế", a: -1, b: 2, why: ["thu nhập hộ gia đình thấp hơn", "thu nhập cao, thất nghiệp thấp"] },
  { f: "Xã hội", a: 2, b: -1, why: ["thực khách coi trọng thực phẩm trồng tại địa phương", "một nền văn hóa đồ ăn nhanh"] },
  { f: "Công nghệ", a: 0, b: 1, why: ["internet và ứng dụng giao hàng ở mức trung bình", "internet nhanh, đủ mọi ứng dụng giao hàng"] },
  { f: "Môi trường", a: 2, b: -1, why: ["các trang trại trong vòng mười dặm, một mùa trồng trọt dài", "đất canh tác cách hai giờ đường"] },
  { f: "Pháp lý", a: -1, b: 0, why: ["giấy phép nhà hàng chậm", "giấy phép bình thường"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "khuôn và dụng cụ", v: 6000 },
  { k: 'human', what: "công việc thiết kế và tuyển dụng", v: 3000 },
  { k: 'financial', what: "lãi và phí của một khoản vay khởi sự", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "một năm đầu tốt", units: 900 }, { k: "một năm đầu ế ẩm", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["lợi nhuận trong tương lai", "niềm thỏa mãn khi giải quyết một vấn đề", "cơ hội theo đuổi một đam mê"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["quan sát, phỏng vấn, khảo sát", "xác định vấn đề", "động não, phác thảo, làm nguyên mẫu", "cho xem một MVP", "thu thập phản hồi"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "một bản phác thảo và một mô hình nắp in 3D" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "dịch vụ khách hàng", 'communication', "hành vi đạo đức", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "một chiếc nắp chống rò rỉ vừa với bình của các hãng khác", uses: 0 },
  { k: "mở một quán cà phê", uses: -1 },
  { k: "đơn hàng số lượng lớn bình cho đội nhóm của các trường học", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "Một thế giới nơi mọi học sinh có thể mang nước đi bất cứ đâu mà không phải nghĩ ngợi.";
export const MISSION = "Kestrel thiết kế những chiếc bình cách nhiệt, không rò rỉ cho học sinh, bán chúng trực tuyến và tại các cửa hàng trong khuôn viên trường, và làm mỗi chiếc bền nhiều năm.";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "các chủ sở hữu của nó" },
  { k: "doanh nghiệp xã hội", who: "một quán cà phê đào tạo và thuê thanh niên rời khỏi hệ thống nuôi dưỡng thay thế", rev: 300000, cost: 270000, to: "các chủ sở hữu của nó, với mục tiêu xã hội được đáp ứng qua việc tuyển dụng" },
  { k: 'nonprofit', who: "một ngân hàng thực phẩm", rev: 250000, cost: 235000, to: "được tái đầu tư vào ngân hàng thực phẩm, theo luật" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["phí chương trình", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "cơ quan chính phủ", in: false }, { k: "thành viên cộng đồng", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "thu hồi và thay các chiếc nắp, và nói rõ lý do", v: [-2, -1, 0, 3, 1, 1] },
  { k: "bán cả lô và xử lý khiếu nại khi chúng đến", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "doanh nghiệp tư nhân", short: "doanh nghiệp tư nhân", owners: 1, shield: false, control: "chủ sở hữu", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "các thành viên hợp danh", funding: 1.5 },
  { k: "công ty trách nhiệm hữu hạn (LLC)", short: 'LLC', owners: 3, shield: true, control: "các chủ sở hữu (thành viên)", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "các cổ đông, thông qua một hội đồng quản trị được bầu", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "nhà phát triển sản phẩm", "quản lý tài chính", "quản lý vận hành"];
export const DEPTS = [
  { k: "bán hàng và marketing", does: "nghiên cứu thị trường, chiến lược bán hàng, thương hiệu, quan hệ khách hàng" },
  { k: "nghiên cứu và phát triển", does: "hàng hóa, dịch vụ và quy trình mới và tốt hơn" },
  { k: 'operations', does: "làm ra hàng hóa hoặc cung cấp dịch vụ" },
  { k: 'accounting', does: "theo dõi chi tiêu và thu nhập; báo cáo tài chính" },
  { k: 'finance', does: "đảm bảo và quản lý nguồn vốn; các chiến lược từ dữ liệu tài chính" },
  { k: "nhân sự", does: "tuyển dụng, đào tạo và đánh giá nhân viên" },
];
export const OUTSOURCE = "vận chuyển và lưu kho, cho một công ty hoàn tất đơn hàng";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "đánh bóng và khắc bằng tay", per: 15, cost: 26, workers: 1 },
  { k: "sản xuất hàng loạt", how: "một dây chuyền tự động", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["nguyên liệu thô", 'components', 'factory', 'warehouse', "trung tâm phân phối", "cửa hàng bán lẻ", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "một cơn bão nhiệt đới đóng cảng của nhà cung cấp thép" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "Nhà cung cấp A (nước ngoài)", cost: 3.1, defect: 0.5, lead: 21, risk: "bão và chậm trễ ở cảng" },
  { k: "Nhà cung cấp B (trong tiểu bang)", cost: 3.8, defect: 0.2, lead: 5, risk: "một nhà máy, ít công suất dự phòng" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
