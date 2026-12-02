// Law, economics and ethics: every number the pages quote and the figure draws. Pure functions; each scene reads one
// clock through U(s, key), a 0 … 1 phase that closes on the scene's run. Worked examples are hypothetical unless a
// source is named, and the pages say so.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => { const t = Math.abs(x).toFixed(n); return (x < 0 && +t !== 0 ? '−' : '') + t; };
export const r0 = x => Math.round(x).toString();
export const k = x => Math.round(x).toLocaleString('en-US');

export const RUN = { treaties: 15, enforce: 12, extern: 12, commons: 16, tax: 12, value: 15, cba: 16, intrinsic: 12, frames: 12, justice: 12, future: 16 };
export const STILL = { treaties: 6, enforce: 4, extern: 6, commons: 4, tax: 3, value: 13, cba: 4, intrinsic: 4, frames: 2, justice: 8, future: 4 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

// ---------- HL.a international agreements ----------
export const TREATIES = [
  { key: 'cites', name: "CITES", year: 1973, what: "perdagangan haiwan dan tumbuhan liar terancam, disenaraikan dalam tiga lampiran mengikut tahap ancamannya" },
  { key: 'montreal', name: "Protokol Montreal", year: 1987, what: "menghapuskan secara berperingkat bahan kimia yang memusnahkan ozon stratosfera, seperti CFC" },
  { key: 'paris', name: "Perjanjian Paris", year: 2015, what: "mengekalkan pemanasan jauh di bawah 2 °C dan mengusahakan 1.5 °C, melalui ikrar setiap negara sendiri" },
];
export const treatyAt = u => Math.min(2, Math.floor(u * 3));
// ozone-depleting substances consumed worldwide, as an index (1987 = 100), drawn schematically: rising to the treaty,
// then cut by about 99% by 2010
export const odsIndex = y => (y <= 1987 ? 100 * Math.exp((y - 1987) / 9) : Math.max(1, 100 * Math.exp(-(y - 1987) / 4.9)));
export const yearAt = u => 1970 + 50 * smooth(0.05, 0.9, u);

// ---------- HL.a enforcement: deterrence ----------
export const DETER = { gain: 60000, p: 0.25 };            // $ saved by dumping; chance of being caught
DETER.fmin = DETER.gain / DETER.p;
export const fineAt = u => sweep(u, 40000, 400000);

// ---------- HL.b externalities: a polluting market ($ and thousand units) ----------
export const MKT = { a: 100, c: 20, e: 20 };              // demand P = a − Q; private cost P = c + Q; external cost e a unit
MKT.q = (MKT.a - MKT.c) / 2; MKT.p = MKT.a - MKT.q;     // market
MKT.qs = (MKT.a - MKT.c - MKT.e) / 2; MKT.ps = MKT.a - MKT.qs;   // social optimum
MKT.dwl = 0.5 * (MKT.q - MKT.qs) * MKT.e;
export const qWithTax = t => (MKT.a - MKT.c - t) / 2;
export const taxAt = u => MKT.e * smooth(0.1, 0.55, u) * (1 - smooth(0.8, 0.95, u));

// ---------- HL.b the commons: an open-access fishery (Gordon–Schaefer, hypothetical, $ thousand a year) ----------
export const FISH = { a: 10, b: 0.1, c: 4, emax: 70 };  // revenue a·E − b·E² for E boats; cost c a boat
export const revenue = E => FISH.a * E - FISH.b * E * E;
export const cost = E => FISH.c * E;
FISH.msy = FISH.a / (2 * FISH.b); FISH.best = (FISH.a - FISH.c) / (2 * FISH.b); FISH.open = (FISH.a - FISH.c) / FISH.b;
FISH.rent = revenue(FISH.best) - cost(FISH.best);
export const boatsAt = u => FISH.emax * smooth(0.05, 0.8, u);

// ---------- HL.b carbon tax against cap-and-trade: two firms ----------
// marginal abatement cost ($ a tonne) = slope × tonnes abated (thousand); the target cut is the same either way
export const FIRMS = { sa: 1, sb: 2, cut: 60 };
FIRMS.tax = FIRMS.cut / (1 / FIRMS.sa + 1 / FIRMS.sb);   // the price at which the two cuts add to the target
FIRMS.qa = FIRMS.tax / FIRMS.sa; FIRMS.qb = FIRMS.tax / FIRMS.sb;
FIRMS.cost = 0.5 * FIRMS.sa * FIRMS.qa ** 2 + 0.5 * FIRMS.sb * FIRMS.qb ** 2;            // $ thousand
FIRMS.even = 0.5 * FIRMS.sa * (FIRMS.cut / 2) ** 2 + 0.5 * FIRMS.sb * (FIRMS.cut / 2) ** 2;   // each cuts half
FIRMS.emit = 80;                                          // thousand tonnes each emits before any cut
export const priceAt = u => FIRMS.tax * smooth(0.08, 0.5, u) * (1 - smooth(0.82, 0.96, u));

// ---------- HL.b valuing a wetland: total economic value (hypothetical, $ million a year) ----------
export const TEV = [
  { key: 'direct', name: "Penggunaan langsung", eg: "ikan, buluh, rekreasi", v: 5, how: "harga pasaran, kos perjalanan" },
  { key: 'indirect', name: "Penggunaan tidak langsung", eg: "kawalan banjir, pembersihan air", v: 9, how: "kos penggantian" },
  { key: 'option', name: "Nilai pilihan", eg: "mengekalkan pilihan untuk menggunakannya kemudian", v: 2, how: 'surveys' },
  { key: 'existence', name: "Nilai kewujudan", eg: "mengetahui bahawa ia dan bangau-bangaunya wujud", v: 16, how: "penilaian kontingen" },
  { key: 'bequest', name: "Nilai warisan", eg: "mewariskannya kepada generasi akan datang", v: 8, how: "penilaian kontingen" },
];
export const WTP = { mean: 12, households: 2 };           // $ a household a year; million households
WTP.total = WTP.mean * WTP.households;                    // $ million a year: existence + bequest from the survey
TEV.total = TEV.reduce((a, t) => a + t.v, 0);
export const tevAt = u => TEV.length * smooth(0.05, 0.75, u);

// ---------- HL.b cost–benefit analysis and discounting ----------
export const CBA = { cost: 1.5, b: 0.1, n: 30, lo: 0.03, hi: 0.07 };   // $ million now; $ million a year for n years
export const annuity = (r, n) => (1 - (1 + r) ** -n) / r;
export const npv = r => CBA.b * annuity(r, CBA.n) - CBA.cost;
CBA.at3 = npv(CBA.lo); CBA.at7 = npv(CBA.hi);
{ let a = 0.001, b = 0.2; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (npv(m) > 0) a = m; else b = m; } CBA.irr = (a + b) / 2; }
export const pv = (x, r, t) => x / (1 + r) ** t;
CBA.far = pv(1, CBA.lo, 50);                              // $1 in 50 years at 3%
export const rateAt = u => sweep(u, 0.01, 0.08);

// ---------- HL.c intrinsic and instrumental value ----------
export const INSTR = [['timber', 3], ["air bersih", 4], ['tourism', 2]];
export const tiltAt = u => sweep(u, -1, 1);

// ---------- HL.c three ethical frameworks on one dam (hypothetical) ----------
export const DAM = { gainers: 1000000, gain: 2, losers: 5000, loss: 100 };   // people; welfare units each
DAM.net = DAM.gainers * DAM.gain - DAM.losers * DAM.loss;
export const FRAMES = [
  { key: 'util', name: "Utilitarian", q: "pilihan manakah yang memberi jumlah kebaikan terbesar?", verdict: true },
  { key: 'rights', name: "Berasaskan hak", q: "adakah ia menghormati hak semua orang, walau apa pun jumlahnya?", verdict: false },
  { key: 'virtue', name: "Etika kebajikan", q: "apakah yang akan dilakukan oleh orang yang adil, prihatin dan berhemat?", verdict: null },
];
export const frameAt = u => Math.min(2, Math.floor(u * 3));

// ---------- HL.c environmental justice: who emits (schematic, after Oxfam, 2015) ----------
// shares of consumption emissions by income tenth of the world's people, poorest first (%): the richest tenth about
// half, the poorest half about a tenth
export const DECILES = [1, 1.5, 2, 2.5, 3, 6, 8, 11, 15, 50];
export const POOR_HALF = DECILES.slice(0, 5).reduce((a, b) => a + b, 0), RICH_TENTH = DECILES[9];
export const decileAt = u => Math.min(9, Math.floor(u * 10));

// ---------- HL.c intergenerational equity: damage in a century, discounted ----------
export const FUT = { damage: 1000, years: 100, stern: 0.014, nordhaus: 0.045 };   // $ billion
FUT.atStern = pv(FUT.damage, FUT.stern, FUT.years); FUT.atNord = pv(FUT.damage, FUT.nordhaus, FUT.years);
// the Ramsey rule: r = δ + η·g (pure time preference, how fast extra consumption loses value, growth)
export const RAMSEY = { delta: 0.001, eta: 1, g: 0.013 };
RAMSEY.r = RAMSEY.delta + RAMSEY.eta * RAMSEY.g;
export const futRateAt = u => sweep(u, 0.005, 0.05);
