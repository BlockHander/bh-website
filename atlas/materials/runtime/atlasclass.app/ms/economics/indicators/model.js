// Economic indicators: every number the pages quote and the figure draws. All the economies, baskets and people here
// are hypothetical, made up to teach the method (the pages say so); real-world facts are in the text, with sources
// checked. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { flow: 16, three: 16, limits: 16, labor: 18, types: 16, cpi: 14, costs: 14, real: 14, cycle: 16 };
export const STILL = { flow: 2.6, three: 13.2, limits: 8.6, labor: 12.5, types: 6.2, cpi: 10, costs: 10.5, real: 12, cycle: 7.4 };
// where the scene's loop is now, 0 → 1; each loop starts at its still, so the first frame (and the cover) shows the idea
export const U = (s, key) => frac(((s.reduced ? 0 : s.c) + STILL[key]) / RUN[key]);
const sum = a => a.reduce((x, y) => x + y, 0);

// ---------- the opener and 2.1: a hypothetical economy, in billions of dollars a year ----------
export const SPEND = [['C', 'consumption', 650], ['I', 'investment', 170], ['G', "perbelanjaan kerajaan", 140], ['X', 'exports', 150], ['M', 'imports', 110]];
export const EX = Object.fromEntries(SPEND.map(([k, , v]) => [k, v]));
export const XN = EX.X - EX.M;                                  // net exports
export const GDP = EX.C + EX.I + EX.G + XN;                     // 1000
export const INCOME = [['wages', "saraan pekerja", 560], ['rent', 'rent', 30], ['interest', "faedah bersih", 50], ['profit', 'profits', 200], ['other', "susut nilai dan cukai ke atas pengeluaran", 160]];
export const INC_SUM = sum(INCOME.map(r => r[2]));
export const TAX = 120, TRANSFER = 60;                          // the government's taxes and transfer payments

// ---------- 2.1 value added along a chain: a day of bread, from field to shop ----------
export const CHAIN = [['farmer', 'wheat', 40], ['miller', 'flour', 100], ['baker', 'bread', 250]];   // what each sells it for
export const VA = CHAIN.map((c, i) => c[2] - (i ? CHAIN[i - 1][2] : 0));                         // 40, 60, 150
export const ALL_SALES = sum(CHAIN.map(c => c[2]));                                                  // counts the wheat three times

// ---------- 2.2 what GDP counts, and what it leaves out ----------
export const ITEMS = [
  ["Sebuah keluarga membeli sebuku roti baharu", true, "C: barang akhir"],
  ["Tukang roti membeli tepung", false, "perantaraan: sudah termasuk dalam harga roti"],
  ["Sebuah firma membeli ketuhar baharu", true, "I: modal baharu"],
  ["Anda membeli kereta terpakai", false, "terpakai: dikira pada tahun ia dibuat"],
  ["Bandar membina sekolah baharu", true, "G: perbelanjaan kerajaan"],
  ["Cek Keselamatan Sosial seorang pesara", false, "bayaran pindahan: tiada apa dikeluarkan"],
  ["Anda membeli saham", false, "transaksi kewangan: pertukaran aset"],
  ["Sebuah jet buatan AS yang dijual kepada syarikat penerbangan di luar negara", true, "X: eksport"],
  ["Seorang ibu atau bapa memasak makan malam di rumah", false, "bukan pasaran: tiada jualan direkodkan"],
  ["Sebuah kereta Itali baharu dibeli di AS", false, "import: dalam C, dikeluarkan semula dalam M"],
];

// ---------- 2.3 a hypothetical country's adults, each figure 2 million people ----------
export const PEOPLE = { per: 2, pop: 100, nilf: 38, emp: 57, unemp: 5, gaveUp: 2 };
const lab = (u, e) => ({ lf: u + e, rate: u / (u + e), lfpr: (u + e) / PEOPLE.pop });
export const BEFORE = lab(PEOPLE.unemp, PEOPLE.emp);                      // 5 of 62: 8.1%
export const AFTER = lab(PEOPLE.unemp - PEOPLE.gaveUp, PEOPLE.emp);       // 3 of 60: 5.0%
// the phases of the loop: sort into groups; some give up looking; walk back
export const LAB = { sort: [0.04, 0.34], quit: [0.5, 0.64], back: [0.84, 0.98] };

// ---------- 2.3 kinds of unemployment over one cycle (percent of the labor force) ----------
export const KIND = { fric: 1.6, struct: 2.4 };
export const NATURAL = KIND.fric + KIND.struct;                           // 4.0
export const TY = { years: 8, amp: 2.0 };
// cyclical unemployment in year t: up in the recession, below zero in the boom
export const cyc = t => TY.amp * Math.sin(2 * Math.PI * t / TY.years);
export const urate = t => NATURAL + cyc(t);
export const tyT = u => TY.years * smooth(0.02, 0.9, u);

// ---------- 2.4 a market basket priced in three years (base year 1) ----------
export const BASKET = [['rent', [1200, 1260, 1320]], ['groceries', [500, 540, 560]], ['gasoline', [140, 160, 150]], ["telefon dan internet", [160, 160, 170]]];
export const COST = [0, 1, 2].map(y => sum(BASKET.map(b => b[1][y])));   // 2000, 2120, 2200
export const CPI = COST.map(c => 100 * c / COST[0]);                     // 100, 106, 110
export const INFL = [null, CPI[1] / CPI[0] - 1, CPI[2] / CPI[1] - 1];    // 6%, 3.77%
export const WAGE = { y1: 40000, y3: 43000 };                             // a worker's pay, years 1 and 3
export const REAL_WAGE = 100 * WAGE.y3 / CPI[2];                          // in year-1 dollars

// ---------- 2.5 a loan, and inflation that turns out different from what was expected ----------
export const LOAN = { amt: 1000, i: 6, pe: 2, lo: 0, hi: 8 };             // nominal rate and expected inflation, %
export const EXP_REAL = LOAN.i - LOAN.pe;                                  // 4%
export const realRate = pi => LOAN.i - pi;
// actual inflation at loop point u: sweeps 0 → 8 → 0, resting at the ends
export const piAt = u => LOAN.lo + (LOAN.hi - LOAN.lo) * smooth(0.06, 0.44, u) * (1 - smooth(0.56, 0.94, u));
export const repaidReal = pi => LOAN.amt * (1 + LOAN.i / 100) / (1 + pi / 100);   // what the repayment buys, in today’s dollars

// ---------- 2.6 nominal and real GDP of a hypothetical economy (base year 2) ----------
export const YEARS = [1, 2, 3, 4, 5];
export const REAL = [820, 850, 880, 870, 900];                            // billions of base-year dollars
export const DEFL = [97, 100, 104, 107, 111];                             // GDP deflator, base year 2 = 100
export const NOM = REAL.map((r, i) => r * DEFL[i] / 100);
export const BASE = 1;                                                    // index of the base year
export const POPN = [40, 40.5, 41, 41.5, 42];                             // population, millions
export const growth = (a, i) => a[i] / a[i - 1] - 1;
// which year is being built at loop point u, and how far
export const realAt = u => { const n = YEARS.length, t = smooth(0.02, 0.86, u) * n; return t >= n ? { k: n - 1, v: 1, all: true } : { k: Math.floor(t), v: t - Math.floor(t), all: false }; };

// ---------- 2.7 the business cycle around potential output ----------
export const CY = { years: 12, y0: 100, trend: 2, amp: 5, per: 6 };
export const potential = t => CY.y0 + CY.trend * t;
export const actual = t => potential(t) + CY.amp * Math.sin(2 * Math.PI * t / CY.per);
export const gapPct = t => 100 * (actual(t) - potential(t)) / potential(t);
export const OKUN = 2;                                                    // each point of unemployment ≈ 2% of output
export const ucyc = t => NATURAL - gapPct(t) / OKUN;
// the turning points: where actual output stops rising (peak) or stops falling (trough)
export const TURNS = (() => {
  const out = [], d = t => actual(t + 1e-4) - actual(t - 1e-4), n = 2400;
  for (let i = 1; i < n; i++) { const a = (i - 1) / n * CY.years, b = i / n * CY.years; if (d(a) > 0 !== d(b) > 0) out.push({ t: (a + b) / 2, kind: d(a) > 0 ? 'peak' : 'trough' }); }
  return out;
})();
export const PEAK = TURNS.find(x => x.kind === 'peak'), TROUGH = TURNS.find(x => x.kind === 'trough');
export const phaseAt = t => { const d = actual(t + 1e-3) - actual(t - 1e-3); return d > 0 ? 'expansion' : "kemelesetan (pengecutan)"; };
export const cyT = u => CY.years * smooth(0.02, 0.92, u);
