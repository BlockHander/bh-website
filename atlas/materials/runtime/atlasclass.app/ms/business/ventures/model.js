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
export const CANVAS = ["Organisasi", "Operasi", "Pelanggan", "Hasil", "Pasaran", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "masalah pelanggan yang disahkan", topic: '1.1, 1.4' },
  { on: 3, k: "idea produk", topic: '1.4' },
  { on: 0, k: "pernyataan visi", topic: '1.5' },
  { on: 0, k: "pernyataan misi", topic: '1.5' },
  { on: 1, k: "pelan rantaian bekalan", topic: '1.8' },
  { on: 4, k: "pelan kelebihan daya saing", topic: '1.2' },
  { on: 4, k: "analisis PESTEL", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "pelajar yang membawa botol dalam beg galas", short: 'students', need: "botol bocor ke atas buku", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "botol terlalu berat untuk dibawa", n: 5, served: false },
  { k: "pekerja pejabat", short: "pekerja pejabat", need: "minuman menjadi suam menjelang tengah hari", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "seorang ibu bapa", consumer: "anak ibu bapa itu" };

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
  { k: "komoditi", eg: "ladang gandum", rivals: 9, how: "produk yang serupa: menang dengan mengeluarkan pada kos terendah", entry: "masuk dengan mudah" },
  { k: "pesaing berbeza", eg: "kedai kopi", rivals: 6, how: "menang dengan menunjukkan produk lebih baik: kualiti, ciri, perkhidmatan, harga, pemasaran", entry: "masuk dengan produk yang berbeza" },
  { k: "halangan kemasukan", eg: "ubat berpaten", rivals: 3, how: "paten, peraturan, pembekal yang terhad, kos permulaan yang tinggi, skala", entry: "ditahan oleh halangan" },
  { k: "monopoli", eg: "utiliti air sesebuah bandar", rivals: 1, how: "seorang penjual produk unik, menjaga halangannya", entry: "tidak dapat masuk" },
];
export const BARRIERS = ["harta intelek (paten)", "peraturan yang menghadkan pesaing", "akses terhad kepada pembekal", "kos permulaan yang tinggi", "harga rendah hasil skala besar"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "Politik", ex: "bandar melarang botol plastik pakai buang di sekolah", s: 1 },
  { f: "Ekonomi", ex: "inflasi menaikkan harga keluli tahan karat", s: -1 },
  { f: "Sosial", ex: "pelajar membawa botol sepanjang hari sebagai trend gaya hidup", s: 1 },
  { f: "Teknologi", ex: "kedai dalam talian menjangkau pelajar di mana-mana", s: 1 },
  { f: "Alam sekitar", ex: "pelanggan mahukan produk yang boleh diguna semula dan dikitar semula", s: 1 },
  { f: "Undang-undang", ex: "peraturan keselamatan sentuhan makanan memerlukan ujian ke atas setiap penutup baharu", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["Millbrook", "Eastport"];
export const SCORES = [
  { f: "Politik", a: 1, b: 0, why: ["geran negeri untuk membeli daripada ladang tempatan", "tiada program sama ada"] },
  { f: "Ekonomi", a: -1, b: 2, why: ["pendapatan isi rumah lebih rendah", "pendapatan tinggi, pengangguran rendah"] },
  { f: "Sosial", a: 2, b: -1, why: ["pengunjung yang menghargai makanan yang ditanam secara tempatan", "budaya makanan segera"] },
  { f: "Teknologi", a: 0, b: 1, why: ["internet dan aplikasi penghantaran purata", "internet pantas, setiap aplikasi penghantaran"] },
  { f: "Alam sekitar", a: 2, b: -1, why: ["ladang dalam jarak sepuluh batu, musim tanaman yang panjang", "tanah ladang dua jam jauhnya"] },
  { f: "Undang-undang", a: -1, b: 0, why: ["permit restoran yang perlahan", "permit biasa"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "acuan dan perkakasan", v: 6000 },
  { k: 'human', what: "kerja reka bentuk dan pengambilan", v: 3000 },
  { k: 'financial', what: "faedah dan yuran pinjaman permulaan", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "tahun pertama yang baik", units: 900 }, { k: "tahun pertama yang perlahan", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["keuntungan pada masa depan", "kepuasan menyelesaikan masalah", "peluang mengejar minat"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["perhati, temu bual, tinjau", "tentukan masalah", "sumbang saran, lakar, buat prototaip", "tunjukkan MVP", "kumpul maklum balas"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "lakaran dan model penutup cetakan 3D" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "perkhidmatan pelanggan", 'communication', "tingkah laku beretika", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "penutup kalis bocor yang muat pada botol jenama lain", uses: 0 },
  { k: "membuka kafe", uses: -1 },
  { k: "pesanan pukal botol pasukan untuk sekolah", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "Dunia di mana setiap pelajar boleh membawa air ke mana-mana tanpa berfikir dua kali.";
export const MISSION = "Kestrel mereka bentuk botol berpenebat yang kalis bocor untuk pelajar, menjualnya dalam talian dan di kedai kampus, dan membina setiap satu supaya tahan bertahun-tahun.";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "pemiliknya" },
  { k: "perusahaan sosial", who: "kafe yang melatih dan mengambil bekerja anak muda yang meninggalkan jagaan angkat", rev: 300000, cost: 270000, to: "pemiliknya, dengan matlamat sosialnya dicapai melalui pengambilan pekerja" },
  { k: 'nonprofit', who: "bank makanan", rev: 250000, cost: 235000, to: "dilaburkan semula dalam bank makanan, mengikut undang-undang" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["yuran program", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "agensi kerajaan", in: false }, { k: "ahli komuniti", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "tarik balik dan gantikan penutup, dan jelaskan sebabnya", v: [-2, -1, 0, 3, 1, 1] },
  { k: "jual kelompok itu dan tangani aduan apabila timbul", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "pemilikan tunggal", short: "pemilikan tunggal", owners: 1, shield: false, control: "pemilik", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "para rakan kongsi", funding: 1.5 },
  { k: "syarikat liabiliti terhad (LLC)", short: 'LLC', owners: 3, shield: true, control: "pemilik (ahli)", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "pemegang saham, melalui lembaga yang dipilih", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "pembangun produk", "pengurus kewangan", "pengurus operasi"];
export const DEPTS = [
  { k: "jualan dan pemasaran", does: "penyelidikan pasaran, strategi jualan, jenama, hubungan pelanggan" },
  { k: "penyelidikan dan pembangunan", does: "barangan, perkhidmatan dan proses yang baharu dan lebih baik" },
  { k: 'operations', does: "membuat barangan atau menyampaikan perkhidmatan" },
  { k: 'accounting', does: "menjejaki perbelanjaan dan pendapatan; penyata kewangan" },
  { k: 'finance', does: "mendapatkan dan menguruskan dana; strategi daripada data kewangan" },
  { k: "sumber manusia", does: "mengambil, melatih dan menilai pekerja" },
];
export const OUTSOURCE = "penghantaran dan pergudangan, kepada sebuah syarikat pemenuhan pesanan";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "digilap tangan, diukir tangan", per: 15, cost: 26, workers: 1 },
  { k: "pengeluaran besar-besaran", how: "barisan automatik", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["bahan mentah", 'components', 'factory', 'warehouse', "pusat pengedaran", "kedai runcit", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "taufan menutup pelabuhan pembekal keluli" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "Pembekal A (luar negara)", cost: 3.1, defect: 0.5, lead: 21, risk: "ribut dan kelewatan pelabuhan" },
  { k: "Pembekal B (dalam negeri)", cost: 3.8, defect: 0.2, lead: 5, risk: "satu kilang, kapasiti lebihan yang sedikit" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
