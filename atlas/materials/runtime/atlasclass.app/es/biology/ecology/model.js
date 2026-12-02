// Ecology model: every number the pages quote and the figure draws. Pure functions; each scene of the figure reads
// one clock (seconds) through the loop helpers below.
const TAU = 2 * Math.PI;

// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run from 0 to 1 over `run` seconds that holds `rest` seconds at 1, then starts again
export const ramp = (c, run, rest) => Math.min((c % (run + rest)) / run, 1);
const smooth = u => u * u * (3 - 2 * u);

// ---------- 8.1 responses to the environment: isopods in a choice chamber ----------
// Kinesis: a bug walks fast and straight in the dry half and slow, turning often, in the moist half, so it spends
// most of its time there. Each bug runs a closed loop whose phase advances as θ + k sin θ: slow where cos θ = −1.
export const CHAMBER = { n: 20, half: 2.6, depth: 1.5, k: 0.8, run: 16 };
// what one class counted after 10 minutes, and the chi-square test of "no preference"
export const COUNT = { moist: 15, dry: 5 };
export const EXPECTED = (COUNT.moist + COUNT.dry) / 2;
export const CHI2 = [COUNT.moist, COUNT.dry].reduce((s, o) => s + (o - EXPECTED) ** 2 / EXPECTED, 0);   // 5.0
export const CRIT = { df1: 3.84 };          // p = 0.05, one degree of freedom
// bug i at clock c: its angle around its loop (the loop's x is cos of it; negative x is the moist half)
export const bugAngle = (i, c) => { const th = TAU * (c / CHAMBER.run + i * 0.618); return th + CHAMBER.k * Math.sin(th); };
export const bugX = (i, c) => Math.cos(bugAngle(i, c));   // −1 … 1: moist where < 0 (the slow phase, θ = π, sits at −1)
export const onMoist = c => { let n = 0; for (let i = 0; i < CHAMBER.n; i++) if (bugX(i, c) < 0) n++; return n; };
// the fraction of a loop spent in the moist half: where cos(θ + k sin θ) < 0, found by sampling
export const MOIST_FRACTION = (() => { let n = 0; const N = 100000; for (let j = 0; j < N; j++) { const th = TAU * j / N; if (Math.cos(th + CHAMBER.k * Math.sin(th)) < 0) n++; } return n / N; })();

// ---------- 8.2 energy budgets: mass-specific metabolic rate of mammals (Kleiber) ----------
export const KLEIBER = { a: 3.4, b: 0.75, run: 12 };        // whole-body basal rate ≈ 3.4 M^0.75 W, M in kg
export const bmr = M => KLEIBER.a * M ** KLEIBER.b;           // W
export const perKg = M => KLEIBER.a * M ** (KLEIBER.b - 1);   // W/kg
export const ANIMALS = [['mouse', 0.02], ['rabbit', 2], ['human', 70], ['horse', 500], ['elephant', 4000]];
export const metaLog = c => sweep(c, -1.7, 3.6, KLEIBER.run);   // log10 of the body mass on show

// ---------- 8.2 energy through trophic levels ----------
export const LEVELS = [
  { key: 'prod', name: "Productores", eg: "pastos, algas" },
  { key: 'prim', name: "Consumidores primarios", eg: 'herbivores' },
  { key: 'sec', name: "Consumidores secundarios", eg: 'carnivores' },
  { key: 'tert', name: "Consumidores terciarios", eg: "carnívoros superiores" },
];
export const NPP = 20000;              // kcal per m² per year stored by the producers
export const EFF = 0.10;               // the share of a level's energy that reaches the next
export const levelEnergy = i => NPP * EFF ** i;
export const PYR = { run: 6 };
// the light-and-dark-bottle measurement of productivity, dissolved O2 in mg/L
export const BOTTLE = { initial: 8.0, light: 9.5, dark: 6.8 };
export const NET_P = BOTTLE.light - BOTTLE.initial;          // 1.5
export const RESP = BOTTLE.initial - BOTTLE.dark;            // 1.2
export const GROSS_P = BOTTLE.light - BOTTLE.dark;           // 2.7

// ---------- 8.2 the carbon cycle ----------
export const CYCLE = { run: 9 };

// ---------- 8.3 exponential growth ----------
export const EXPO = { N0: 20, r: 0.4, tMax: 10, run: 9, rest: 2.5 };
export const expN = t => EXPO.N0 * Math.exp(EXPO.r * t);
export const expT = c => EXPO.tMax * ramp(c, EXPO.run, EXPO.rest);
export const EXPO_EX = { N: 500, r: 0.4 };                  // the worked example: dN/dt = rN = 200 per year

// ---------- 8.4 logistic growth ----------
export const LOGI = { N0: 20, r: 0.4, K: 800, tMax: 22, run: 10, rest: 2.5 };
export const logN = t => LOGI.K / (1 + (LOGI.K / LOGI.N0 - 1) * Math.exp(-LOGI.r * t));
export const logRate = N => LOGI.r * N * (LOGI.K - N) / LOGI.K;
export const logT = c => LOGI.tMax * ramp(c, LOGI.run, LOGI.rest);
export const MAX_RATE = LOGI.r * LOGI.K / 4;                // at N = K/2: 80 per year
export const LOGI_EX = [200, 400, 600, 800].map(N => [N, logRate(N)]);

// ---------- 8.5 predator and prey ----------
// The small-swing solution of the Lotka–Volterra model: both populations cycle with one period, the predators a
// quarter cycle behind the prey.
export const PP = { H0: 60, h: 30, P0: 15, p: 8, period: 10, years: 30, run: 15 };
export const prey = t => PP.H0 + PP.h * Math.sin(TAU * t / PP.period);
export const pred = t => PP.P0 + PP.p * Math.sin(TAU * t / PP.period - Math.PI / 2);
export const ppT = c => (c % PP.run) / PP.run * PP.years;
export const INTERACTIONS = [
  ["Competencia", '−', '−', "dos especies de plantas que aprovechan la misma agua del suelo"],
  ["Depredación", '+', '−', "un lince comiéndose una liebre"],
  ["Herbivoría", '+', '−', "un venado ramoneando arbustos"],
  ["Parasitismo", '+', '−', "una tenia en el intestino de un hospedero"],
  ["Mutualismo", '+', '+', "una abeja que poliniza una flor de la que se alimenta"],
  ["Comensalismo", '+', '0', "un percebe sobre una ballena"],
];

// ---------- 8.6 biodiversity: two quadrats of 20 plants, four species each ----------
export const QUADS = { even: [5, 5, 5, 5], uneven: [17, 1, 1, 1], run: 8 };
export const simpson = ns => { const N = ns.reduce((a, b) => a + b, 0); return 1 - ns.reduce((s, n) => s + (n / N) ** 2, 0); };
export const SDI_EVEN = simpson(QUADS.even), SDI_UNEVEN = simpson(QUADS.uneven);   // 0.75, 0.27
// a blight strikes species 0 (red) in both plots, then they regrow: 0 healthy … 1 wilted
export const blight = c => smooth(Math.min(1, Math.max(0, 1.6 * Math.sin(Math.PI * (c % QUADS.run) / QUADS.run) - 0.3)));
export const standing = (ns, b) => 1 - ns[0] / ns.reduce((a, x) => a + x, 0) * b;

// ---------- 8.7 an invasive species in a lake food web ----------
// s: how far the invasion has gone, 0 … 1; each population's size relative to before the invasion
export const WEB = { run: 7, rest: 3.5, back: 1.2 };
export const invasion = c => { const T = WEB.run + WEB.rest + WEB.back, u = c % T; return u < WEB.run ? smooth(u / WEB.run) : u < WEB.run + WEB.rest ? 1 : 1 - smooth((u - WEB.run - WEB.rest) / WEB.back); };
export const NODES = [
  { key: 'phyto', name: "Fitoplancton", at: [0, 0], drop: 0.6 },
  { key: 'zoo', name: "Zooplancton", at: [-2.6, 2.2], drop: 0.5 },
  { key: 'native', name: "Mejillones nativos", at: [0.4, 2.2], drop: 0.8 },
  { key: 'zebra', name: "Mejillones cebra", at: [2.9, 2.2], drop: -1 },
  { key: 'smallfish', name: "Peces pequeños", at: [-2.0, 4.4], drop: 0.35 },
  { key: 'bigfish', name: "Lucioperca", at: [-0.4, 6.4], drop: 0.2 },
];
export const LINKS = [['phyto', 'zoo'], ['phyto', 'native'], ['phyto', 'zebra'], ['zoo', 'smallfish'], ['smallfish', 'bigfish']];
export const size = (node, s) => node.drop < 0 ? s : 1 - node.drop * s;
