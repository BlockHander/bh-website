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
  { k: 'planning', what: "menetapkan tujuan dan memilih cara mencapainya", eg: "target membuka kafe kesembilan dalam dua tahun" },
  { k: 'organizing', what: "mengatur orang, uang, dan peralatan untuk menjalankan rencana", eg: "menugaskan seorang manajer, anggaran, dan shift penyangrai untuk lokasi baru" },
  { k: 'leading', what: "mengarahkan dan memotivasi orang menuju tujuan", eg: "menjelaskan rencana kepada staf dan membimbing tim baru" },
  { k: 'evaluating', what: "mengukur hasil terhadap tujuan dan mengoreksi arah", eg: "membandingkan penjualan bulanan kafe dengan targetnya" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "Direktur utama",
  depts: [
    { k: "Operasional", head: "manajer operasional", sup: ["supervisor roastery", "supervisor shift kafe"] },
    { k: "Pemasaran", head: "manajer pemasaran", sup: ["pemimpin media sosial", "tenaga penjualan"] },
    { k: "Keuangan", head: "manajer keuangan", sup: ["supervisor akuntansi"] },
    { k: "Sumber daya manusia", head: "manajer SDM", sup: ['recruiter'] },
  ],
  mission: "kopi yang nikmat, disangrai dekat dari rumah",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "publik"];
export const LEAD_SKILLS = ["menyampaikan visi dan misi dengan jelas", "membangun tim yang produktif", "menegosiasikan konflik", "memotivasi orang"];
export const TALK_SKILLS = ["mengungkapkan gagasan dengan jelas", "berkomunikasi secara persuasif", "mendengarkan dengan empati", "menafsirkan dan menanggapi umpan balik"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "menyangrai kopi", who: 'roasters', comp: "keahlian menyangrai dan pengendalian mutu", out: false },
  { k: "melayani pelanggan", who: 'baristas', comp: "membuat minuman dan layanan pelanggan", out: false },
  { k: 'marketing', who: "tim pemasaran", comp: "promosi dan media sosial", out: false },
  { k: "menjual ke kantor-kantor", who: "tenaga penjualan", comp: "negosiasi dan manajemen akun", out: false },
  { k: "mengelola keuangan", who: "tim keuangan", comp: "pembukuan dan penganggaran", out: false },
  { k: 'payroll', who: "sebuah perusahaan penggajian dari luar", comp: "bukan kompetensi inti: dialihdayakan", out: true },
  { k: "pengantaran", who: "sebuah perusahaan kurir", comp: "bukan kompetensi inti: dialihdayakan", out: true },
];
export const TRAINING = ["pendidikan pascamenengah", 'apprenticeships', "pelatihan di tempat kerja", "pelatihan daring", "pendidikan berkelanjutan"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["penuh waktu", "paruh waktu", 'temporary', 'contract'];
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
  { k: "asuransi kesehatan", v: 7000 },
  { k: "iuran pendamping pensiun", v: 2000 },
  { k: "rekening tabungan kesehatan", v: 1000 },
  { k: "asuransi disabilitas", v: 500 },
  { k: "penggantian uang kuliah", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "produktivitas yang hilang", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "kenaikan gaji (5%)", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "jam atau lokasi kerja yang fleksibel", "pengakuan dan penghargaan", "jadwal yang fleksibel", "budaya kerja yang positif"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "peringkat kepuasan", v: 4.4, target: 4.5, max: 5, fmt: v => `${v.toFixed(1)} dari 5` },
  { k: 'market', kpi: "pangsa pasar", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "pengantaran tepat waktu", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "margin laba kotor", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "tahun lalu", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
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
  { k: "margin laba kotor", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "pengantaran tepat waktu", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "retensi pelanggan", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "biaya akuisisi pelanggan", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "menumbuhkan penjualan kopi biji utuh ke kantor, yang margin-nya lebih tinggi daripada minuman kafe";
export const TACTICS = ["merekrut perwakilan penjualan kedua", "menawarkan langganan bulanan kepada kantor-kantor", "mencicipkan kopi pada hari terbuka kantor", "mengantar dua kali seminggu pada rute tetap"];
export const DATA = ["kinerja keuangan", 'customers', 'competitors', "tren pasar"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "Masalah", what: "Antrean pagi di kafe-kafe begitu panjang sehingga pelanggan pergi tanpa membeli." },
  { k: "Alternatif", what: "A: buka kafe kesembilan di dekat situ. B: luncurkan pemesanan lewat aplikasi dengan pengantaran." },
  { k: "Kriteria", what: "laba atas investasi, merek dan misi, risiko operasional, dampak pada staf" },
  { k: "Evaluasi", what: "Beri skor setiap alternatif pada setiap kriteria, lengkap dengan buktinya." },
  { k: "Keputusan", what: "Pilih satu dan jelaskan alasannya; lalu pantau dengan KPI." },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "kafe kesembilan", cost: 400000, profit: 80000 },
  { k: 'B', name: "pemesanan lewat aplikasi dan pengantaran", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "laba atas investasi, biaya, laba, total penjualan"],
  ['market', "daya saing: apakah opsi ini merebut pelanggan dari pesaing?"],
  ['operational', "risiko rantai pasok, kapasitas, pengiriman"],
  ['organizational', "dampak pada karyawan"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["laba atas investasi", "merek dan misi", "risiko operasional rendah", "dampak pada staf"];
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
  { k: "persaingan antarpesaing", short: 'rivalry', v: 5, why: "puluhan kafe menjual minuman yang hampir sama; kekuatan penetapan harga kecil",
    strong: "banyak pesaing langsung, produk setara, kekuatan penetapan harga kecil", weak: "sedikit pesaing, produk berbeda, ada kekuatan penetapan harga" },
  { k: "ancaman pendatang baru", short: "pendatang baru", v: 4, why: "sebuah kafe hanya butuh sewa tempat dan mesin espresso: hambatan masuk rendah",
    strong: "hambatan masuk rendah: pendatang baru masuk dengan mudah dan merebut pangsa", weak: "hambatan tinggi: biaya awal besar, izin usaha, merek dengan pelanggan setia" },
  { k: "ancaman produk pengganti", short: 'substitutes', v: 4, why: "menyeduh di rumah, minuman energi, dan kopi SPBU memenuhi kebutuhan yang sama",
    strong: "banyak alternatif, lebih murah, lebih mudah didapat atau lebih baik", weak: "hanya sedikit alternatif yang memenuhi kebutuhan sebaik itu" },
  { k: "kekuatan pelanggan", short: 'customers', v: 2, why: "ribuan pembeli kecil, tak ada yang menyumbang pangsa penjualan besar, meski beralih itu murah",
    strong: "sedikit pelanggan, masing-masing menyumbang pangsa penjualan yang besar; biaya akuisisi tinggi; biaya peralihan rendah", weak: "banyak pelanggan kecil; biaya akuisisi rendah; biaya peralihan tinggi" },
  { k: "kekuatan pemasok", short: 'suppliers', v: 3, why: "banyak importir kopi hijau, tetapi lot spesial dan suku cadang mesin sangrai berasal dari segelintir pemasok",
    strong: "sedikit penyedia sumber daya; beralih itu mahal", weak: "banyak penyedia; beralih itu murah" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "roastery sendiri: biji kopi segar, kompetensi inti" },
  { q: 1, k: "satu mesin sangrai: kerusakan menghentikan pasokan" },
  { q: 2, k: "kantor-kantor kembali buka dan membeli layanan kopi" },
  { q: 3, k: "harga kopi hijau naik setelah panen buruk" },
  { q: 0, k: "merek lokal yang terkenal dan punya pelanggan setia" },
  { q: 1, k: "dana terbatas setelah membeli mesin sangrai kedua" },
  { q: 2, k: "jaringan kafe pesaing menutup dua gerai" },
  { q: 3, k: "jaringan nasional berencana masuk ke kota ini" },
];
export const QUAD = [
  { k: "Kekuatan", side: 'internal', help: true, act: "membangun di atas" },
  { k: "Kelemahan", side: 'internal', help: false, act: 'address' },
  { k: "Peluang", side: 'external', help: true, act: "memanfaatkan" },
  { k: "Ancaman", side: 'external', help: false, act: "menanggapi" },
];
export const ACTIONS = [
  "pasarkan kesegaran roastery kepada kantor-kantor",
  "sewa mesin sangrai cadangan lewat kontrak",
  "tawarkan langganan kantor di dekat gerai yang tutup",
  "kunci harga biji kopi dengan kontrak pasokan satu tahun",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
