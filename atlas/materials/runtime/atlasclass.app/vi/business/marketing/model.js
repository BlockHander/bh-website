// Marketing (AP Business with Personal Finance, Unit 2): every number, list and name the pages, plates, readouts and figure
// use, and each scene's clock. The businesses and their data are hypothetical, made up to teach with, and the pages say so;
// the one real case (New Coke, 1985) is stated only as far as it is well documented. The lists (sources of customer data,
// influences, Cialdini's principles, research methods, the six stages, the promotional mix) follow the CED's own wording.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);
export const usd = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US')}`;
export const pct = (v, n = 1) => `${(100 * v).toFixed(n)}%`;

// ---------- the opener: the marketing mix around one target customer ----------
export const MIX = [
  { k: 'product', topic: '2.4', what: "cái được bán: tính năng, chất lượng và thương hiệu của nó" },
  { k: 'price', topic: '2.5', what: "số tiền khách hàng trả, và chiến lược đằng sau" },
  { k: 'place', topic: '2.6', what: "nơi và cách khách hàng có thể nhận được nó" },
  { k: 'promotion', topic: '2.7', what: "cách doanh nghiệp cho khách hàng biết về nó" },
];
export const mixNow = c => turn(c, MIX.length);

// ---------- 2.1 customer data: where it comes from, what it describes, and the risk of holding it ----------
export const SOURCES = [
  { k: "danh sách người đăng ký", kind: 'digital' }, { k: "tài khoản trực tuyến", kind: 'digital' }, { k: "phần mềm theo dõi nhấp chuột", kind: 'digital' },
  { k: "ứng dụng theo dõi", kind: 'digital' }, { k: "giám sát mạng xã hội", kind: 'digital' }, { k: 'surveys', kind: 'traditional' },
  { k: 'interviews', kind: 'traditional' }, { k: "dữ liệu mua từ các doanh nghiệp khác", kind: 'bought' },
];
export const DEMO = ['age', 'sex', 'race', 'ethnicity', 'income', 'location'];
export const PSYCHO = ['interests', 'activities', 'values', 'lifestyles'];
export const SENSITIVE = ["các lượt tìm kiếm trực tuyến", 'purchases', "số thẻ tín dụng", "bài đăng mạng xã hội", "vị trí địa lý"];
// the run: records flow in until BREACH, then some leak out of an unsecured store
export const BREACH = [0.62, 0.9];
export const dataNow = c => { const u = runU(c); return { u, src: SOURCES[Math.floor(clamp(u / BREACH[0], 0, 0.999) * SOURCES.length)], leak: smooth(BREACH[0], BREACH[1], u) * (1 - smooth(0.93, 0.99, u)) }; };

// ---------- 2.1 segmentation: a hypothetical bike shop's 24 surveyed shoppers, sorted on two characteristics ----------
// age is demographic, why they ride is psychographic; the shop targets the young commuters
export const SEG_AGE = ["dưới 30", "30 trở lên"], SEG_RIDE = ["đạp xe đi làm", "đạp xe thể thao"];
export const SEGS = [
  { age: 0, ride: 0, n: 8 }, { age: 0, ride: 1, n: 4 },
  { age: 1, ride: 0, n: 5 }, { age: 1, ride: 1, n: 7 },
];
export const SEG_N = SEGS.reduce((a, s) => a + s.n, 0);                     // 24
export const TARGET = 0;                                                   // under 30, commuters: 8 of 24
export const PROFILE = { name: "Maya", age: 24, lines: ["thuê một căn hộ ở trung tâm; không có xe hơi", "đạp 4 dặm đến chỗ làm, quanh năm", "lo bị mất trộm và thủng lốp", "so sánh giá trên điện thoại"] };
export const segNow = c => { const u = runU(c); return { u, sort: smooth(0.08, 0.38, u) * (1 - smooth(0.9, 0.99, u)), pick: smooth(0.45, 0.6, u) * (1 - smooth(0.86, 0.95, u)) }; };

// ---------- 2.1 relationships: a hypothetical coffee roaster's customer acquisition cost and lifetime value ----------
export const ACQ = { ads: 6000, marketing: 2500, sales: 1500, customers: 400, referred: 100 };
export const ACQ_COST = ACQ.ads + ACQ.marketing + ACQ.sales;               // $10,000
export const CAC = ACQ_COST / ACQ.customers;                               // $25
export const CAC_REF = ACQ_COST / (ACQ.customers + ACQ.referred);          // $20: referred customers cost nothing extra
// a bag a month at $8: $96 a year; a loyal customer stays 4 years, a one-time customer 1
export const LTV = { bag: 8, perYear: 12, loyal: 4, once: 1 };
export const YEAR_SPEND = LTV.bag * LTV.perYear;                           // $96
export const LTV_LOYAL = YEAR_SPEND * LTV.loyal, LTV_ONCE = YEAR_SPEND * LTV.once;   // $384, $96
export const spendAt = (t, years) => YEAR_SPEND * Math.min(Math.max(t, 0), years);   // cumulative, spent evenly through the year
export const ltvT = c => 5 * smooth(0.04, 0.78, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));   // years 0 → 5 and back

// ---------- 2.2 buying decisions: the rational process, the habit, and four kinds of influence ----------
export const RATIONAL = ["nhận ra một nhu cầu", "thu thập thông tin", "đánh giá các phương án", "quyết định và mua"];
export const RIVAL_BY = ['price', "các tính năng khác biệt", 'availability', 'advertising'];
export const INFLUENCES = [
  { k: 'personal', eg: "tuổi, giới tính, học vấn, thu nhập, ngân sách, nghề nghiệp, lối sống", how: "điều người mua cần, muốn và có khả năng chi trả" },
  { k: 'psychological', eg: "giá trị và niềm tin, nhận thức, học hỏi, động cơ", how: "thái độ với một sản phẩm và sự sẵn lòng mua" },
  { k: "xã hội và văn hóa", eg: "bạn bè đồng trang lứa, gia đình, địa vị xã hội, chuẩn mực văn hóa, truyền thông", how: "điều gì được chấp nhận, đáng mong muốn hoặc phù hợp để mua" },
  { k: 'situational', eg: "thiết kế cửa hàng (tiếng ồn, ánh sáng, cách bố trí), thời điểm, mức độ sẵn có", how: "các điều kiện tạm thời khuyến khích hoặc cản trở việc mua" },
];
export const decideNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, v: frac(u * 2), inf: turn(c, INFLUENCES.length) }; };

// ---------- 2.2 a purchasing pattern: one hypothetical household's 12 weeks of buying one product ----------
// weeks 1–4 a pack a week at a store; a delivery app (technology): 2 packs every other week online; a new law restricts
// the product: a substitute, a pack a week. The same 8 packs a stretch, at a different time, frequency and quantity.
export const ROWS = ["sản phẩm, ở cửa hàng", "sản phẩm, trực tuyến", "một sản phẩm thay thế"];
export const BUYS = [[1, 0, 1], [2, 0, 1], [3, 0, 1], [4, 0, 1], [6, 1, 2], [8, 1, 2], [9, 2, 1], [10, 2, 1], [11, 2, 1], [12, 2, 1]];   // [week, row, packs]
export const EVENTS = [[4.5, "một ứng dụng giao hàng khiến việc đặt hàng trực tuyến dễ dàng", 'technology', "một ứng dụng giao hàng"], [8.5, "một đạo luật mới hạn chế nơi sản phẩm được bán", 'legal', "một đạo luật mới"]];
export const WEEKS = 12;
export const weekAt = c => 0.5 + (WEEKS + 0.2) * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const stretch = w => w < EVENTS[0][0] ? 0 : w < EVENTS[1][0] ? 1 : 2;

// ---------- 2.2 Cialdini's principles of influence (CED 2.2.C), each with a marketer's tactic ----------
export const CIALDINI = [
  { k: 'scarcity', rule: "một món đồ càng có vẻ hiếm thì càng nhiều người muốn", tactic: "“Ưu đãi có thời hạn” hoặc “chỉ còn một chiếc với giá này”" },
  { k: 'authority', rule: "con người có xu hướng nghe theo những người có thẩm quyền", tactic: "một bác sĩ chứng thực sản phẩm; bằng cấp của nhà cung cấp được trưng ra" },
  { k: 'consensus', rule: "con người có xu hướng theo chuẩn mực của nhóm xã hội", tactic: "xếp hạng sao và đánh giá cho thấy đa số người mua thích nó" },
  { k: 'liking', rule: "con người bị thuyết phục bởi những người họ yêu thích hoặc đồng cảm", tactic: "quảng cáo có những người trông và hành xử giống khách hàng mục tiêu" },
  { k: 'reciprocity', rule: "con người cảm thấy có nghĩa vụ đáp lại một ân huệ", tactic: "một mẫu thử miễn phí, một bản dùng thử miễn phí hoặc một món quà" },
  { k: 'consistency', rule: "con người lặp lại hành vi phù hợp với hình ảnh bản thân", tactic: "“những gì người mua sắm quan tâm sức khỏe chọn mua”" },
  { k: 'unity', rule: "con người bị thuyết phục bởi một nhóm mà họ thuộc về", tactic: "một cộng đồng trực tuyến độc quyền; khách hàng cùng sáng tạo sản phẩm" },
];
export const cialNow = c => turn(c, CIALDINI.length);

// ---------- 2.3 why research: quantitative and qualitative data; desirable, feasible, viable ----------
export const DFV = [
  { k: 'desirable', test: "tạo ra giá trị cho khách hàng: sự phù hợp giữa vấn đề và giải pháp" },
  { k: 'feasible', test: "doanh nghiệp có thể làm ra và cung cấp nó với nguồn lực, công nghệ, chuyên môn và thời gian mình có" },
  { k: 'viable', test: "nó có thể sinh lợi nhuận trên thị trường" },
];
// a hypothetical bottle maker's survey: one quantitative finding and one qualitative answer
export const QUANT = { share: 0.62, quote: "nó trượt lung tung trong túi tôi và bị rò rỉ." };
export const dfvNow = c => turn(c, DFV.length + 1);   // each circle in turn, then the overlap

// ---------- 2.3 testing a hypothesis: the methods, and a hypothetical A/B test of a store's checkout page ----------
// across: what the data are about (opinions → behavior); deep: how many people (few, in depth → many)
export const METHODS = [
  { k: 'surveys', x: 0, z: 1, data: "ý kiến định lượng từ nhiều người" },
  { k: "nhóm tập trung", x: 0, z: 0, data: "ý kiến định tính, chuyên sâu từ một vài người, kèm câu hỏi tiếp theo" },
  { k: 'interviews', x: 0.35, z: 0, data: "định tính, trực tiếp một-một, kèm câu hỏi tiếp theo" },
  { k: 'experiments', x: 1, z: 0.5, data: "hành vi trong môi trường được kiểm soát" },
  { k: 'observations', x: 0.7, z: 0, data: "hành vi trong môi trường tự nhiên" },
  { k: "Thử nghiệm A/B", x: 1, z: 1, data: "phản ứng thật với hai phương án khả thi" },
];
export const methNow = c => turn(c, METHODS.length);
export const AB = { visitors: 2000, A: 84, B: 118, a: "mở đầu bằng “giảm 10%”", b: "mở đầu bằng “giao hàng miễn phí”" };
export const AB_RATE = { A: AB.A / AB.visitors, B: AB.B / AB.visitors };      // 4.2%, 5.9%
export const abG = c => smooth(0.05, 0.6, runU(c)) * (1 - smooth(0.9, 0.99, runU(c)));

// ---------- 2.3 skewed data: a hypothetical town of 60 customers in three segments, and two samples of 10 ----------
export const POP = [{ k: 'students', n: 30 }, { k: "người lớn đang đi làm", n: 18 }, { k: 'retirees', n: 12 }];
export const POP_N = POP.reduce((a, p) => a + p.n, 0);                        // 60
export const SAMPLE = 10;
export const SKEWED = [9, 1, 0];                                               // surveyed at a campus café
export const FAIR = POP.map(p => SAMPLE * p.n / POP_N);                        // 5, 3, 2: in proportion
export const LEADING = { bad: "Bạn có đồng ý hương vị mới của chúng tôi rất ngon không?", good: "Bạn đánh giá vị của hương vị mới của chúng tôi thế nào, từ 1 đến 5?" };
export const sampNow = c => { const u = runU(c); return { u, half: u < 0.5 ? 0 : 1, g: smooth(0.1, 0.35, frac(u * 2)) * (1 - smooth(0.85, 0.98, frac(u * 2))) }; };
// New Coke (Coca-Cola's own history and contemporary press): the formula changed in April 1985 after blind taste tests
// favored a sweeter cola; after a public backlash the original returned as Coca-Cola Classic in July 1985
export const NEWCOKE = { year: 1985 };   // the original came back as Coca-Cola Classic in July 1985 (written into the page text, so it translates)

// ---------- 2.3 data visualizations: one hypothetical juice market, four ways ----------
export const RIVALS = [["Citrus Co.", 420], ["Pressed (của chúng ta)", 330], ["Green Cup", 270], ["Daily Juice", 180]];   // revenue, $ thousand, last year
export const RIVAL_TOT = RIVALS.reduce((a, r) => a + r[1], 0);                 // 1,200
export const SHARE = RIVALS.map(([k, v]) => [k, v / RIVAL_TOT]);              // 35%, 27.5%, 22.5%, 15%
export const YEARS = [2022, 2023, 2024, 2025];
export const LINES = [['juice', [150, 160, 170, 180]], ['smoothies', [40, 70, 90, 110]], ['snacks', [20, 30, 30, 40]]];   // our sales, $ thousand
export const LINE_TOT = YEARS.map((_, i) => LINES.reduce((a, [, v]) => a + v[i], 0));   // 210, 260, 290, 330
export const CUSTOMERS = [1800, 2600, 3300, 4100];
export const VIZ = [
  { k: "biểu đồ cột", shows: "so sánh giữa các điểm dữ liệu riêng lẻ", what: "doanh thu năm ngoái của bốn doanh nghiệp nước ép" },
  { k: "biểu đồ cột xếp chồng", shows: "so sánh giữa dữ liệu và các tiểu danh mục của nó", what: "doanh số của chúng ta mỗi năm, chia theo dòng sản phẩm" },
  { k: "đồ thị đường", shows: "xu hướng theo thời gian", what: "số khách hàng của chúng ta mỗi năm" },
  { k: "biểu đồ tròn", shows: "quan hệ bộ phận với tổng thể", what: "thị phần của mỗi doanh nghiệp, theo doanh thu" },
];
export const vizNow = c => turn(c, VIZ.length);

// ---------- 2.4 product development: the six stages ----------
export const STAGES = [
  { k: 'ideation', focus: "tạo ý tưởng: nghiên cứu thị trường, R&D, động não" },
  { k: 'validation', focus: "thử nghiệm ý tưởng với khách hàng: một MVP, để đạt sự phù hợp sản phẩm-thị trường" },
  { k: 'design', focus: "tìm nguồn vật liệu, chế tạo nguyên mẫu, ước tính chi phí; phản hồi về tính năng" },
  { k: 'messaging', focus: "đề xuất giá trị và định vị sản phẩm" },
  { k: 'production', focus: "chế tạo nó; thiết lập quy trình và chuỗi cung ứng; khớp với nhu cầu" },
  { k: 'launch', focus: "nhận đơn hàng, phân phối, tiếp thị đến phân khúc mục tiêu" },
];
export const devNow = c => turn(c, STAGES.length);

// ---------- 2.4 branding, and the product life cycle (a hypothetical product's sales, thousand units a year) ----------
export const BRAND = { brand: 4.49, generic: 2.99 };
export const SAVE = +(BRAND.brand - BRAND.generic).toFixed(2);                 // $1.50
export const PLC = { years: 10, top: 100 };
const rise = t => 1 / (1 + Math.exp(-(t - 3) / 0.6));
export const sales = t => PLC.top * rise(t) * (1 - 0.75 * smooth(6.5, 10, t)) - PLC.top * rise(0);   // starts at 0
export const PHASES = [
  { k: 'introduction', from: 0, to: 2, sales: 'low', focus: "nâng cao nhận biết thương hiệu để tạo nhu cầu đầu tiên" },
  { k: 'growth', from: 2, to: 4.4, sales: "tăng nhanh", focus: "tạo khác biệt so với đối thủ mới, cải thiện chất lượng, xúc tiến và quảng cáo" },
  { k: 'maturity', from: 4.4, to: 7, sales: 'flat', focus: "giữ thị phần: lòng trung thành thương hiệu, tạo khác biệt, giảm giá, đổi mới" },
  { k: 'decline', from: 7, to: 10, sales: 'falling', focus: "cắt giảm chi phí hoặc thiết kế lại; có thể ngừng sản xuất" },
];
export const plcT = c => PLC.years * smooth(0.03, 0.85, runU(c)) * (1 - smooth(0.92, 0.99, runU(c)));
export const phaseAt = t => PHASES.find(p => t < p.to) || PHASES.at(-1);

// ---------- 2.5 pricing strategies: one hypothetical water bottle, $12 a unit to make and deliver ----------
export const UNIT = 12;
export const MARKUP = 0.5, RIVAL = 20, VALUE = 28, PEN = { now: 10, later: 20 };
export const STRATS = [
  { k: 'cost-based', price: UNIT * (1 + MARKUP), why: `chi phí trên mỗi đơn vị cộng lợi nhuận mong muốn (ở đây là ${MARKUP * 100}%)` },
  { k: 'competitive', price: RIVAL, why: "khớp với giá của đối thủ" },
  { k: 'value-based', price: VALUE, why: "điều khách hàng nghĩ nó đáng giá" },
  { k: 'penetration', price: PEN.now, why: `thấp để giành thị phần nhanh; sau đó tăng lên ${usd(PEN.later)}` },
];
export const priceNow = c => turn(c, STRATS.length);

// ---------- 2.5 pricing power: the same 10% price rise to two hypothetical sellers' customers ----------
export const POW = { P0: 20, P1: 22, Q0: 1000, elastic: 750, inelastic: 960 };
export const REV = { before: POW.P0 * POW.Q0, elastic: POW.P1 * POW.elastic, inelastic: POW.P1 * POW.inelastic };   // 20,000, 16,500, 21,120
export const powG = c => smooth(0.12, 0.42, runU(c)) * (1 - smooth(0.86, 0.97, runU(c)));
export const LAWS = [
  { k: 'collusion', what: "thỏa thuận với đối thủ về một mức giá", when: "bất hợp pháp ở nhiều quốc gia, kể cả Hoa Kỳ" },
  { k: "ép giá thời khủng hoảng", what: "tăng giá một sản phẩm đang có nhu cầu cao vì một cuộc khủng hoảng", when: "bất hợp pháp ở nhiều tiểu bang của Hoa Kỳ và nhiều quốc gia" },
  { k: "phân biệt giá", what: "tính các phân khúc khác nhau những mức giá khác nhau cho cùng một sản phẩm", when: "bất hợp pháp nếu dựa trên chủng tộc, quốc tịch, giới tính hoặc một tình trạng được bảo vệ khác" },
];

// ---------- 2.6 channels: a hypothetical maker of a $30 backpack, direct or through a wholesaler and retailers ----------
export const MAKE = 8;                                                          // cost to make one
export const CHAIN = [['maker', 14], ['wholesaler', 18], ['retailer', 30]];     // the price each sells at
export const DIRECT = { price: 30, cost: 9, units: 2000 };                      // own website: shipping, payments, service
export const INDIRECT = { units: 9000 };
export const DIRECT_KEEP = DIRECT.price - DIRECT.cost;                          // $21 a unit
export const DIRECT_PROFIT = (DIRECT_KEEP - MAKE) * DIRECT.units;               // $26,000
export const INDIRECT_PROFIT = (CHAIN[0][1] - MAKE) * INDIRECT.units;           // $54,000
export const placeNow = c => runU(c);

// ---------- 2.7 the promotional mix, and digital marketing ----------
export const TOOLS = [
  { k: "quảng cáo trên phương tiện truyền thông", eg: "TV, đài phát thanh, báo, bảng quảng cáo", when: "một thông điệp đến nhiều người cùng lúc" },
  { k: "bán hàng cá nhân", eg: "một bài chào hàng, một buổi trình diễn", when: "chi tiết và trình diễn cho một khách hàng" },
  { k: "khuyến mại", eg: "giảm giá và phiếu giảm giá", when: "quyết định nhanh hơn; xả hàng tồn kho chưa bán" },
  { k: "tiếp thị trực tiếp", eg: "tờ rơi và tập gấp", when: "một thông điệp nhắm mục tiêu đến nhiều khách hàng tiềm năng" },
  { k: "quan hệ công chúng", eg: "thông cáo báo chí, phỏng vấn truyền thông", when: "một hình ảnh công chúng tích cực, không phải một đợt bán hàng cụ thể" },
];
export const toolNow = c => turn(c, TOOLS.length);
// a hypothetical email campaign: what the business learns back from each stage
export const EMAIL = { sent: 5000, opened: 1100, clicked: 150, bought: 30 };
export const DIGITAL = ['websites', 'email', "mạng xã hội", "ứng dụng di động"];
