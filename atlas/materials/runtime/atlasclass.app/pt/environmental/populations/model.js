// Populations model (AP Environmental Science, Unit 3): every number the pages quote and the figure draws. Pure
// functions; each scene reads one clock (seconds) through the loop helpers below. The model species and countries'
// curves are hypothetical unless a comment cites real data.
const TAU = 2 * Math.PI;

// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run from 0 to 1 over `run` seconds that holds `rest` seconds at 1, then starts again
export const ramp = (c, run, rest) => Math.min((c % (run + rest)) / run, 1);
export const smooth = (a, b, u) => { const x = Math.min(1, Math.max(0, (u - a) / (b - a))); return x * x * (3 - 2 * x); };
export const frac = x => x - Math.floor(x);

// ---------- 3.1 generalists and specialists: diets across ten food types, and a die-off of one ----------
// Each species' diet is a bell over the food types; its share of type i is the bell at i, normalised. A die-off kills
// most of the food near the specialist's peak; the food each species can still find is Σ share × availability.
export const NICHE = { types: 10, spec: { mu: 2.5, sd: 0.6 }, gen: { mu: 5.5, sd: 2.6 }, hit: { mu: 2.5, sd: 0.9, depth: 0.9 }, full: 30, run: 14 };
const bell = ({ mu, sd }, x) => Math.exp(-(((x - mu) / sd) ** 2) / 2);
const centres = Array.from({ length: NICHE.types }, (_, i) => i + 0.5);
const diet = sp => { const w = centres.map(x => bell(sp, x)), s = w.reduce((a, b) => a + b, 0); return w.map(v => v / s); };
export const DIET = { spec: diet(NICHE.spec), gen: diet(NICHE.gen) };
// the diet as a smooth curve through those shares (% of the diet per food type)
export const dietCurve = (k, x) => 100 * bell(NICHE[k], x) / centres.reduce((a, c) => a + bell(NICHE[k], c), 0);
// die-off: 0 none … 1 at its worst, then the food grows back
export const dieOff = c => { const u = frac(c / NICHE.run); return smooth(0.15, 0.4, u) * (1 - smooth(0.7, 0.92, u)); };
export const avail = (i, d) => 1 - d * NICHE.hit.depth * bell(NICHE.hit, centres[i]) / bell(NICHE.hit, NICHE.hit.mu);
export const food = (k, d) => DIET[k].reduce((s, w, i) => s + w * avail(i, d), 0);   // share of its usual food still there
export const FOOD_LOW = { spec: food('spec', 1), gen: food('gen', 1) };            // at the worst of the die-off

// ---------- 3.2 r- and K-selected species: one breeding season each (hypothetical species) ----------
// The r-strategist releases many small young and leaves them; most die early. The K-strategist raises a few large
// young with care, and most survive.
export const RK = { r: { young: 30, live: 2 }, K: { young: 2, live: 2 }, run: 12 };
// young j of the r-strategist dies at this point of the season (0 … 1), or never (Infinity) for the survivors
export const rDies = j => j < RK.r.live ? Infinity : 0.25 + 0.45 * frac(j * 0.618);
export const season = c => frac(c / RK.run);
export const rAlive = c => { const u = season(c); let n = 0; for (let j = 0; j < RK.r.young; j++) if (u > 0.12 && u < rDies(j)) n++; return u <= 0.12 ? 0 : n; };

// ---------- 3.3 survivorship curves: 1000 born, plotted on a log scale ----------
// log10(survivors) = 3 − 3 (age/lifespan)^k: k > 1 bows the curve out (Type I), k = 1 is a straight line (Type II,
// a constant death rate), k < 1 bows it in (Type III). All three reach 1 survivor at the maximum lifespan.
export const SURV = { born: 1000, types: [{ key: 'one', name: "Tipo I", k: 6, eg: "seres humanos, elefantes" }, { key: 'two', name: "Tipo II", k: 1, eg: "aves canoras, alguns lagartos" }, { key: 'three', name: "Tipo III", k: 0.25, eg: "ostras, tartarugas-marinhas, a maioria dos peixes" }], run: 10, rest: 2.5 };
export const survivors = (k, age) => 10 ** (3 - 3 * (age / 100) ** k);   // age in % of the maximum lifespan
export const survAge = c => 100 * ramp(c, SURV.run, SURV.rest);
export const HALF = SURV.types.map(t => +survivors(t.k, 10).toFixed(0));       // left at 10% of the lifespan

// ---------- 3.4 carrying capacity: overshoot and dieback (a model population) ----------
// The delayed logistic: dN/dt = rN(1 − N(t − τ)/K). Births respond to crowding some years late (young already
// conceived, food already eaten), so N shoots past K, degrades its food, dies back, and settles around K. Food stock
// F (1 = untouched) regrows at g(1 − F) and is grazed at h(N/K)F.
export const OVER = { N0: 20, r: 0.5, tau: 2.6, K: 1000, g: 0.3, h: 0.3, years: 40, run: 12, rest: 2.5 };
const DT = 0.01;
const OVER_SIM = (() => {
  const { N0, r, tau, K, g, h, years } = OVER, lag = Math.round(tau / DT), N = [N0], F = [1];
  for (let i = 0; i < years / DT; i++) {
    const n = N[i], f = F[i], nd = i >= lag ? N[i - lag] : N0;
    N.push(n + r * n * (1 - nd / K) * DT); F.push(f + (g * (1 - f) - h * (n / K) * f) * DT);
  }
  return { N, F };
})();
const at = (arr, t) => { const x = Math.min(Math.max(t, 0), OVER.years) / DT, i = Math.min(Math.floor(x), arr.length - 2); return arr[i] + (arr[i + 1] - arr[i]) * (x - i); };
export const overN = t => at(OVER_SIM.N, t);
export const overF = t => at(OVER_SIM.F, t);
export const overT = c => OVER.years * ramp(c, OVER.run, OVER.rest);
const iMax = OVER_SIM.N.indexOf(Math.max(...OVER_SIM.N));
const iMin = OVER_SIM.N.slice(iMax).reduce((b, v, j, a) => v < a[b] ? j : b, 0) + iMax;
export const PEAK = { t: iMax * DT, N: OVER_SIM.N[iMax] };                     // about 1,600 at year 11
export const TROUGH = { t: iMin * DT, N: OVER_SIM.N[iMin] };                   // about 620 at year 16
export const FOOD_MIN = Math.min(...OVER_SIM.F);                               // food stock at its lowest
export const FOOD_AT_K = OVER.g / (OVER.g + OVER.h);                           // the stock a population at K leaves
// a real case: reindeer on St. Matthew Island, Alaska (Klein, D. R. 1968, "The introduction, increase, and crash of
// reindeer on St. Matthew Island," J. Wildlife Management 32(2): 350–367): 29 released in 1944, about 1,350 in 1957,
// about 6,000 in 1963, 42 in 1966, after the lichen they ate through winter was overgrazed.
export const MATTHEW = [[1944, 29], [1957, 1350], [1963, 6000], [1966, 42]];

// ---------- 3.5 resources and growth: J-curve and S-curve (a model population) ----------
export const GROW = { N0: 10, r: 0.5, K: 500, years: 20, run: 10, rest: 2.5 };
export const jN = t => GROW.N0 * Math.exp(GROW.r * t);
export const sN = t => GROW.K / (1 + (GROW.K / GROW.N0 - 1) * Math.exp(-GROW.r * t));
export const perCap = N => GROW.r * (1 - N / GROW.K);                   // per capita growth rate, per year
export const growT = c => GROW.years * ramp(c, GROW.run, GROW.rest);
export const GROW_EX = { N: 400, rate: GROW.r * 400 * (1 - 400 / GROW.K) };  // dN/dt at N = 400: 40 per year

// ---------- 3.6 age structure diagrams: three model populations ----------
// 5-year bands from 0–4 to 85–89. With the same survival, a population whose births grow by a factor g every 5 years
// has band widths w(y) = s(y) g^(−y), y the band number. The bars ride up that fixed outline one band per loop, so
// each loop ends exactly where the next begins.
export const AGES = { bands: 18, run: 6, pops: [
  { key: 'rapid', name: "Crescimento rápido", g: 1.16, eg: "Níger, Afeganistão" },
  { key: 'slow', name: "Lento ou estável", g: 1.0, eg: "Estados Unidos, França" },
  { key: 'decline', name: "Em declínio", g: 0.9, eg: "Japão, Itália" }] };
export const survive = y => Math.exp(-(((y * 5 + 2.5) / 82) ** 7));        // share of a cohort alive at band y
export const width = (p, y) => y < 0 ? 0 : survive(y) * p.g ** -y;
export const shift = c => frac(c / AGES.run);
// the share of each population under 15 (bands 0–2) and 65 and over (bands 13+), at the start of a loop
const share = (p, a, b) => { let s = 0, t = 0; for (let y = 0; y < AGES.bands; y++) { t += width(p, y); if (y >= a && y < b) s += width(p, y); } return s / t; };
export const YOUNG = AGES.pops.map(p => share(p, 0, 3)), OLD = AGES.pops.map(p => share(p, 13, AGES.bands));

// ---------- 3.7 total fertility rate: generations of women ----------
// Each woman has TFR children, about half of them girls; at replacement level (2.1 in countries with low child
// mortality) each woman is replaced by one daughter who lives to have children. So each generation is TFR/2.1 times
// the last.
export const REPLACE = 2.1;
export const TFR = { start: 10, gens: 3, run: 12, cases: [{ key: 'low', tfr: 1.2 }, { key: 'rep', tfr: REPLACE }, { key: 'high', tfr: 3.5 }] };
export const women = (tfr, n) => TFR.start * (tfr / REPLACE) ** n;
// how far the generations have appeared: 0 … gens − 1, staged, then a rest
export const genShown = c => { const u = frac(c / TFR.run); return (TFR.gens - 1) * (smooth(0.1, 0.4, u) + smooth(0.45, 0.75, u)) / 2 * (1 - smooth(0.92, 1, u)); };
// real total fertility rates, births per woman: South Korea 0.72 (Statistics Korea, 2023); Japan 1.20 (Ministry of
// Health, Labour and Welfare, 2023); United States 1.6 (CDC NCHS, Births: Final Data for 2023); Niger 6.1 (World Bank
// World Development Indicators, 2023)
export const TFR_REAL = [["Coreia do Sul", 0.72, "Statistics Korea, 2023"], ["Japão", 1.2, 'MHLW, 2023'], ["Estados Unidos", 1.6, "CDC NCHS, 2023"], ["Níger", 6.1, 'World Bank, 2023']];

// ---------- 3.8 human population dynamics: crude rates, rate of natural increase, the rule of 70 ----------
// RNI (%) = (crude birth rate − crude death rate) / 10, the rates per 1,000 people per year; doubling time ≈ 70 / growth %.
export const rni = (cbr, cdr) => (cbr - cdr) / 10;
export const double70 = pct => 70 / pct;
// real crude rates per 1,000 per year, 2023: Niger, World Bank World Development Indicators (CBR 41.9, CDR 8.9);
// United States, CDC NCHS final 2023 counts (3,596,017 births, 3,090,964 deaths) over the Census Bureau's July 2023
// estimate of 334.9 million; Japan, MHLW vital statistics 2023 (birth rate 6.0, death rate 13.0)
export const COUNTRIES = [
  { name: "Níger", cbr: 41.9, cdr: 8.9, src: 'World Bank, 2023' },
  { name: "Estados Unidos", cbr: 10.7, cdr: 9.2, src: 'CDC NCHS and Census Bureau, 2023' },
  { name: "Japão", cbr: 6.0, cdr: 13.0, src: 'MHLW, 2023' },
];
export const US = { births: 3596017, deaths: 3090964, pop: 334.9e6 };
export const NIGER = COUNTRIES[0], NIGER_RNI = rni(NIGER.cbr, NIGER.cdr), NIGER_DBL = double70(NIGER_RNI);   // 3.3%, about 21 years
// the figure: a population growing at Niger's RNI for three doublings, drawn as it happens
export const DBL = { years: 64, run: 12, rest: 2.5, inflow: 10 };
export const dblN = t => Math.exp(NIGER_RNI / 100 * t);                  // as a multiple of the starting population
export const dblT = c => DBL.years * ramp(c, DBL.run, DBL.rest);
export const OUTFLOW = Math.round(DBL.inflow * NIGER.cdr / NIGER.cbr);   // death tokens per 10 birth tokens: 2

// ---------- 3.9 the demographic transition (a model country) ----------
// x: 0 … 4 across the four stages; crude rates per 1,000 per year. The death rate falls first (food, clean water,
// medicine), the birth rate a stage later (cities, schooling, women's work, family planning).
export const DTM = { stages: ['Pre-industrial', "Transicional", "Industrial", 'Post-industrial'], run: 14, rest: 2 };
const step = (hi, lo, mid, w) => x => lo + (hi - lo) / (1 + Math.exp((x - mid) / w));
export const cdr = step(40, 10, 1.4, 0.22);
export const cbr = step(42, 12, 2.5, 0.25);
export const dtmX = c => 4 * ramp(c, DTM.run, DTM.rest);
// population, relative to stage 1: grows at the rate of natural increase, x read as 100 years per stage
export const POP = (() => { const n = 400, out = [1]; for (let i = 0; i < n; i++) { const x = 4 * (i + 0.5) / n; out.push(out[i] * Math.exp(rni(cbr(x), cdr(x)) / 100 * 100 * 4 / n)); } return out; })();
export const dtmPop = x => { const i = Math.min(399, Math.floor(x / 4 * 400)), u = x / 4 * 400 - i; return POP[i] + (POP[i + 1] - POP[i]) * u; };
export const stageOf = x => Math.min(3, Math.floor(x));
export const GAP_MAX = (() => { let best = 0, at = 0; for (let x = 0; x <= 4; x += 0.001) { const g = cbr(x) - cdr(x); if (g > best) { best = g; at = x; } } return { x: at, gap: best }; })();
