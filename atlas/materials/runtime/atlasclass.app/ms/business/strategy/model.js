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
  { k: 'planning', what: "menetapkan matlamat dan memilih cara mencapainya", eg: "sasaran untuk membuka kafe kesembilan dalam masa dua tahun" },
  { k: 'organizing', what: "mengatur orang, wang dan peralatan untuk melaksanakan rancangan", eg: "menugaskan seorang pengurus, bajet dan syif pemanggang kepada tapak baharu" },
  { k: 'leading', what: "mengarah dan memotivasikan orang ke arah matlamat", eg: "menerangkan rancangan kepada kakitangan dan melatih pasukan baharu" },
  { k: 'evaluating', what: "mengukur hasil berbanding matlamat dan membetulkan haluan", eg: "membandingkan jualan bulanan kafe dengan sasarannya" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "Ketua eksekutif",
  depts: [
    { k: "Operasi", head: "pengurus operasi", sup: ["penyelia kilang pemanggang", "penyelia syif kafe"] },
    { k: "Pemasaran", head: "pengurus pemasaran", sup: ["ketua media sosial", "wakil jualan"] },
    { k: "Kewangan", head: "pengurus kewangan", sup: ["penyelia akaun"] },
    { k: "Sumber manusia", head: "pengurus HR", sup: ['recruiter'] },
  ],
  mission: "kopi yang hebat, dipanggang berdekatan rumah",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "orang ramai"];
export const LEAD_SKILLS = ["menghuraikan visi dan misi", "membina pasukan yang produktif", "merundingkan konflik", "memotivasikan orang"];
export const TALK_SKILLS = ["menyatakan idea dengan jelas", "berkomunikasi secara meyakinkan", "mendengar dengan empati", "mentafsir dan bertindak balas terhadap maklum balas"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "memanggang kopi", who: 'roasters', comp: "kemahiran memanggang dan kawalan kualiti", out: false },
  { k: "melayan pelanggan", who: 'baristas', comp: "membuat minuman dan perkhidmatan pelanggan", out: false },
  { k: 'marketing', who: "pasukan pemasaran", comp: "promosi dan media sosial", out: false },
  { k: "menjual kepada pejabat", who: "wakil jualan", comp: "rundingan dan pengurusan akaun", out: false },
  { k: "menguruskan kewangan", who: "pasukan kewangan", comp: "pengekalan buku dan penyediaan bajet", out: false },
  { k: 'payroll', who: "firma gaji luar", comp: "bukan kecekapan teras: dialih daya", out: true },
  { k: "pemanduan penghantaran", who: "syarikat kurier", comp: "bukan kecekapan teras: dialih daya", out: true },
];
export const TRAINING = ["pendidikan pascamenengah", 'apprenticeships', "latihan di tempat kerja", "latihan dalam talian", "pendidikan berterusan"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["sepenuh masa", "separuh masa", 'temporary', 'contract'];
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
  { k: "insurans kesihatan", v: 7000 },
  { k: "sepadanan persaraan", v: 2000 },
  { k: "akaun simpanan kesihatan", v: 1000 },
  { k: "insurans hilang upaya", v: 500 },
  { k: "bayaran balik yuran pengajian", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "produktiviti yang hilang", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "kenaikan gaji (5%)", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "waktu atau lokasi yang fleksibel", "pengiktirafan dan ganjaran", "jadual yang fleksibel", "budaya tempat kerja yang positif"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "penilaian kepuasan", v: 4.4, target: 4.5, max: 5, fmt: v => `${v.toFixed(1)} daripada 5` },
  { k: 'market', kpi: "bahagian pasaran", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "penghantaran tepat pada masanya", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "margin untung kasar", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "tahun lepas", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
  { yr: "tahun ini", rev: 2400000, cogs: 840000, opex: 1320000, cash: -60000 },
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
  { k: "margin untung kasar", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "penghantaran tepat pada masanya", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "pengekalan pelanggan", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "kos pemerolehan pelanggan", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "meningkatkan jualan kopi biji penuh di pejabat, yang memberikan margin lebih tinggi daripada minuman kafe";
export const TACTICS = ["mengambil wakil jualan kedua", "menawarkan langganan bulanan kepada pejabat", "memberi sampel kopi pada hari terbuka pejabat", "menghantar dua kali seminggu pada laluan tetap"];
export const DATA = ["prestasi kewangan", 'customers', 'competitors', "trend pasaran"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "Masalah", what: "Barisan pagi di kafe begitu panjang sehingga pelanggan pergi tanpa membeli." },
  { k: "Alternatif", what: "A: buka kafe kesembilan berdekatan. B: lancarkan pesanan awal melalui aplikasi dengan penghantaran." },
  { k: "Kriteria", what: "pulangan atas pelaburan, jenama dan misi, risiko operasi, kesan terhadap kakitangan" },
  { k: "Penilaian", what: "Nilaikan setiap alternatif mengikut setiap kriteria, dengan bukti." },
  { k: "Keputusan", what: "Pilih satu dan nyatakan sebabnya; kemudian jejakinya dengan KPI." },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "kafe kesembilan", cost: 400000, profit: 80000 },
  { k: 'B', name: "pesanan dan penghantaran melalui aplikasi", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "pulangan atas pelaburan, kos, keuntungan, jumlah jualan"],
  ['market', "daya saing: adakah ia merebut pelanggan daripada pesaing?"],
  ['operational', "risiko rantaian bekalan, kapasiti, penghantaran"],
  ['organizational', "kesan terhadap pekerja"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["pulangan atas pelaburan", "jenama dan misi", "risiko operasi rendah", "kesan terhadap kakitangan"];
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
  { k: "persaingan antara pesaing", short: 'rivalry', v: 5, why: "berpuluh-puluh kafe menjual minuman yang hampir sama; kuasa penetapan harga yang kecil",
    strong: "ramai pesaing langsung, produk setara, kuasa penetapan harga yang kecil", weak: "pesaing yang sedikit, produk yang berbeza, kuasa penetapan harga" },
  { k: "ancaman pemain baharu", short: "pemain baharu", v: 4, why: "sebuah kafe hanya memerlukan pajakan dan mesin espreso: halangan kemasukan rendah",
    strong: "halangan kemasukan rendah: pendatang baharu masuk dengan mudah dan merebut bahagian pasaran", weak: "halangan tinggi: kos permulaan besar, lesen, jenama yang setia" },
  { k: "ancaman produk pengganti", short: 'substitutes', v: 4, why: "membancuh di rumah, minuman tenaga dan kopi stesen minyak memenuhi keperluan yang sama",
    strong: "banyak alternatif, lebih murah, lebih mudah diperoleh atau lebih baik", weak: "hanya sedikit alternatif yang memenuhi keperluan sebaik itu" },
  { k: "kuasa pelanggan", short: 'customers', v: 2, why: "beribu-ribu pembeli kecil, tiada seorang pun mewakili bahagian jualan yang besar, walaupun menukar itu murah",
    strong: "pelanggan yang sedikit, masing-masing sebahagian besar jualan; kos pemerolehan tinggi; kos penukaran rendah", weak: "ramai pelanggan kecil; kos pemerolehan rendah; kos penukaran tinggi" },
  { k: "kuasa pembekal", short: 'suppliers', v: 3, why: "ramai pengimport kopi mentah, tetapi lot istimewa dan bahagian pemanggang datang daripada segelintir pembekal",
    strong: "penyedia sumber yang sedikit; mahal untuk bertukar", weak: "ramai penyedia; murah untuk bertukar" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "kilang pemanggangnya sendiri: biji segar, satu kecekapan teras" },
  { q: 1, k: "satu pemanggang: kerosakan menghentikan bekalan" },
  { q: 2, k: "pejabat dibuka semula dan membeli perkhidmatan kopi" },
  { q: 3, k: "harga kopi mentah naik selepas tuaian yang buruk" },
  { q: 0, k: "jenama tempatan yang setia dan terkenal" },
  { q: 1, k: "dana terhad selepas membeli pemanggang kedua" },
  { q: 2, k: "rangkaian kafe pesaing menutup dua kedai" },
  { q: 3, k: "rangkaian nasional merancang memasuki bandar" },
];
export const QUAD = [
  { k: "Kekuatan", side: 'internal', help: true, act: "membina atas" },
  { k: "Kelemahan", side: 'internal', help: false, act: 'address' },
  { k: "Peluang", side: 'external', help: true, act: "memanfaatkan" },
  { k: "Ancaman", side: 'external', help: false, act: "bertindak balas terhadap" },
];
export const ACTIONS = [
  "pasarkan kesegaran kilang pemanggang kepada pejabat",
  "servis pemanggang sandaran melalui kontrak",
  "tawarkan langganan pejabat berhampiran kedai yang ditutup",
  "kunci harga biji dengan kontrak bekalan setahun",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
