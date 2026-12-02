// Biodiversity model (AP Environmental Science, Unit 2): every number the pages quote and the figure draws. Pure
// functions; each scene of the figure reads one clock (seconds) through the loop helpers below. Numbers marked
// hypothetical are teaching models; real data carry their source and year.
const TAU = 2 * Math.PI;

// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// where clock c is within a loop of `run` seconds, 0 … 1
export const frac = (c, run) => ((c % run) + run) % run / run;
// 0 before a, 1 after b, eased in between
export const smooth = (a, b, u) => { const t = Math.min(1, Math.max(0, (u - a) / (b - a))); return t * t * (3 - 2 * t); };
const sum = xs => xs.reduce((a, b) => a + b, 0);

// ---------- 2.1 species diversity: three plots of 20 plants (hypothetical counts) ----------
// A and B hold the same four species (same richness); A's are even, B is dominated by one. C is even but has two.
export const PLOTS = { run: 14, count: 0.7, list: [
  { key: 'plotA', name: "Parcela A", counts: [5, 5, 5, 5] },
  { key: 'plotB', name: "Parcela B", counts: [17, 1, 1, 1] },
  { key: 'plotC', name: "Parcela C", counts: [10, 10, 0, 0] },
] };
export const richness = ns => ns.filter(n => n > 0).length;
export const simpson = ns => { const N = sum(ns); return 1 - sum(ns.map(n => (n / N) ** 2)); };
// the order a student walks the plot in: species of plant 0 … 19 (A and C mixed through; B's three rare plants scattered)
export const plotOrder = ns => {
  const sp = []; ns.forEach((n, k) => { for (let j = 0; j < n; j++) sp.push(k); });
  if (ns[0] === 17) return sp.map((_, i) => [3, 11, 17].includes(i) ? [1, 2, 3][[3, 11, 17].indexOf(i)] : 0);
  return sp.map((_, i) => sp[(i * 7) % 20]);
};
// how many plants have been counted at clock c (all three plots counted together), and the tally so far
export const counted = c => Math.min(20, Math.floor(20 * frac(c, PLOTS.run) / PLOTS.count));
export const tally = (ns, n) => { const t = [0, 0, 0, 0]; plotOrder(ns).slice(0, n).forEach(k => t[k]++); return t; };

// ---------- 2.1 genetic diversity: a bottleneck (hypothetical population) ----------
// 40 individuals carry 5 alleles of one gene; a disaster leaves 4, whose alleles are all the regrown 40 can inherit.
export const BOT = { run: 15, counts: [12, 10, 8, 6, 4], keep: [0, 0, 1, 3] };
export const BOT_N = sum(BOT.counts);
export const POP = (() => { const a = []; BOT.counts.forEach((n, k) => { for (let j = 0; j < n; j++) a.push(k); }); return a.map((_, i) => a[(i * 17) % BOT_N]); })();
// the survivors: the first individuals carrying each kept allele, in order
export const SURV = (() => { const used = new Set(); return BOT.keep.map(k => { const i = POP.findIndex((x, j) => x === k && !used.has(j)); used.add(i); return i; }); })();
export const OFFSPRING = Array.from({ length: BOT_N }, (_, j) => POP[SURV[j % SURV.length]]);
export const ALLELES_BEFORE = new Set(POP).size, ALLELES_AFTER = new Set(OFFSPRING).size;    // 5, 3
export const shareAfter = k => OFFSPRING.filter(x => x === k).length / BOT_N;
// stages within one loop: wander, the disaster, survivors cross, the population regrows, hold, fade
export const BOT_ST = { hit: [0.16, 0.3], cross: [0.32, 0.48], grow: [0.5, 0.8], fade: [0.9, 0.99] };
export const botStage = c => { const u = frac(c, BOT.run), S = BOT_ST;
  return { u, hit: smooth(...S.hit, u), cross: smooth(...S.cross, u), grow: smooth(...S.grow, u), fade: smooth(...S.fade, u), back: smooth(0, 0.06, u) }; };
export const botAlive = c => { const s = botStage(c); return s.hit < 1 ? BOT_N : s.grow > 0 ? SURV.length + Math.round(s.grow * (BOT_N - SURV.length)) : SURV.length; };
// Northern elephant seals: hunted to perhaps 20 by the 1890s (Hoelzel et al. 1993, J. Evol. Biol.), about 210,000–239,000
// in 2010 (Lowry et al. 2014, Aquatic Mammals); they have very little genetic variation left.
export const SEALS = { low: 20, lowYear: '1890s', now: 210000 };

// ---------- 2.2 ecosystem services: rain on a forested and a cleared slope (hypothetical shares) ----------
export const RAIN = { drops: 20, run: 6, runoff: { forest: 0.1, cleared: 0.6 } };
// drop i on a slope runs off (rather than soaking in) when its rank is below the slope's runoff share
export const runsOff = (i, share) => (i * 7) % RAIN.drops < share * RAIN.drops;
// New York City's Catskill/Delaware watershed: protecting the land cost about $1.5 billion against $6–8 billion to build
// a filtration plant (Chichilnisky and Heal 1998, Nature 391; NRC 2000). Billions of US dollars.
export const CATSKILL = { protect: 1.5, plant: [6, 8] };

// ---------- 2.3 island biogeography: the MacArthur–Wilson equilibrium (hypothetical rates) ----------
// a mainland pool of P species; immigration falls as the island fills, extinction rises with the species on it.
// Rates in species per century: I(S) = a(1 − S/P), with a set by distance; E(S) = bS, with b set by area.
export const ISL = { P: 40, a: { near: 12, far: 4 }, b: { large: 0.1, small: 0.3 }, run: 60, century: 6 };
export const imm = (a, S) => a * (1 - S / ISL.P);
export const ext = (b, S) => b * S;
export const eqS = (a, b) => a * ISL.P / (a + b * ISL.P);
export const ISLANDS = [
  { key: 'nearIsl', name: "Isla cercana y grande", a: 'near', b: 'large', r: 1.7, d: 3.4 },
  { key: 'farIsl', name: "Isla lejana y pequeña", a: 'far', b: 'small', r: 0.8, d: 9.2 },
].map(I => ({ ...I, S: eqS(ISL.a[I.a], ISL.b[I.b]) }));
export const turnover = I => imm(ISL.a[I.a], I.S);                       // arrivals (= extinctions) per century
// each species slot on an island turns over (arrives, stays, dies out) once every S/turnover centuries
export const slotPeriod = I => I.S / turnover(I) * ISL.century;          // seconds: 60 near, 20 far
export const FLY = 0.9, DIE = 1.0;                                         // seconds: a crossing, a dying out
export const slotPhase = (I, k, c) => frac(c / slotPeriod(I) + k / I.S, 1);
export const resident = (I, k, c) => { const v = slotPhase(I, k, c) * slotPeriod(I); return v > FLY && v < slotPeriod(I) - DIE; };
export const onIsland = (I, c) => { let n = 0; for (let k = 0; k < I.S; k++) n += resident(I, k, c); return n; };
// species–area: S = cA^z; with z about 0.3, ten times the area holds about twice the species
export const SAR = { z: 0.3 };
export const areaFactor = f => f ** SAR.z;

// ---------- 2.4 ecological tolerance: a hypothetical stream fish against water temperature (°C) ----------
export const TOL = { lo: 4, s1: 12, s2: 20, hi: 28, max: 32, run: 16, fish: 36 };
export const perf = T => smooth(TOL.lo, TOL.s1, T) * (1 - smooth(TOL.s2, TOL.hi, T));   // relative abundance, 0 … 1
export const zone = T => T <= TOL.lo || T >= TOL.hi ? "zona de intolerancia" : T < TOL.s1 || T > TOL.s2 ? "zona de estrés fisiológico" : "rango óptimo";
export const probeT = c => sweep(c, 0, TOL.max, TOL.run);
// where the fish are: at quantiles of the abundance curve (more where conditions suit them best)
export const FISH_T = (() => {
  const n = 3200, xs = [], cdf = []; let s = 0;
  for (let i = 0; i <= n; i++) { const T = TOL.max * i / n; s += perf(T); xs.push(T); cdf.push(s); }
  return Array.from({ length: TOL.fish }, (_, j) => { const q = (j + 0.5) / TOL.fish * s; return xs[cdf.findIndex(v => v >= q)]; });
})();

// ---------- 2.5 natural disruptions: a glacial cycle and the Bering land bridge ----------
// At the Last Glacial Maximum, about 21,000 years ago, sea level was about 120 m lower than today (Clark et al. 2009,
// Science 325); the Bering Strait is about 50 m deep at most (NOAA), so its floor was dry land, Beringia.
export const SEA = { low: -120, sill: -50, run: 18, mPerUnit: 40, cycle: 100000, lgm: 21000 };
export const seaLevel = c => sweep(c, 0, SEA.low, SEA.run);              // m relative to today
export const iceShare = c => seaLevel(c) / SEA.low;                       // 0 … 1 of the glacial ice
export const bridgeOpen = c => seaLevel(c) < SEA.sill;
// the part of each loop the bridge is dry: where (1 − cos 2πu)/2 > sill/low
export const OPEN = (() => { const u = Math.acos(1 - 2 * SEA.sill / SEA.low) / TAU; return [u, 1 - u]; })();
export const ANIMALS = 5;

// ---------- 2.6 adaptations: selection on beak depth (hypothetical finches, after the Grants' Daphne Major work) ----------
// A drought leaves only large, hard seeds; birds with beaks shallower than a threshold starve. Survivors breed, and the
// offspring's mean moves by the heritable part of the difference (R = h²S).
export const SEL = { mu0: 9.0, sd: 1.0, h2: 0.6, N: 200, gens: 4, gen: 6, cut: -0.5, bin: 0.5 };
export const SEL_RUN = SEL.gens * SEL.gen;
const erf = x => { const s = Math.sign(x), t = 1 / (1 + 0.3275911 * Math.abs(x)); return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); };
export const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
const phi = z => Math.exp(-z * z / 2) / Math.sqrt(TAU);
export const SURVIVE = 1 - Phi(SEL.cut);                                  // share that lives, 0.69
export const S_DIFF = SEL.sd * phi(SEL.cut) / SURVIVE;                   // survivors' mean − population mean, mm
export const RESP = SEL.h2 * S_DIFF;                                      // offspring mean − population mean, mm
export const meanAt = g => SEL.mu0 + g * RESP;
// bins of width 0.5 sd, aligned to the generation's mean: [lo, hi, count], from −3 sd to +3 sd
export const BINS = Array.from({ length: 12 }, (_, j) => { const a = -3 + j * SEL.bin, b = a + SEL.bin; return [a, b, SEL.N * (Phi(b) - Phi(a))]; });
export const selStage = c => { const v = (((c % SEL_RUN) + SEL_RUN) % SEL_RUN) / SEL.gen, g = Math.floor(v), u = v - g;
  return { g, u, die: smooth(0.22, 0.42, u), born: smooth(0.5, 0.78, u), swap: smooth(0.88, 1, u), fade: g === SEL.gens - 1 ? smooth(0.88, 1, u) : 0, back: g === 0 ? smooth(0, 0.08, u) : 1 }; };

// ---------- 2.7 ecological succession (a typical sequence; times are orders of magnitude) ----------
// abundance of each group over succession time t (0 … 1): rises over [r0, r1], falls over [f0, f1] to `left`
export const GROUPS = [
  { key: 'pioneers', name: "Líquenes y musgos", r: [0, 0.08], f: [0.3, 0.45], left: 0, mass: 0.02 },
  { key: 'grasses', name: "Pastos y hierbas", r: [0.1, 0.25], f: [0.55, 0.72], left: 0.15, mass: 0.06 },
  { key: 'shrubs', name: "Arbustos", r: [0.28, 0.45], f: [0.7, 0.85], left: 0.2, mass: 0.2 },
  { key: 'pines', name: "Árboles amantes del sol", r: [0.42, 0.6], f: [0.82, 0.98], left: 0.25, mass: 0.6 },
  { key: 'hardwoods', name: "Árboles tolerantes a la sombra", r: [0.62, 0.95], f: [2, 3], left: 1, mass: 1 },
];
export const SUCC = { run: 22, grow: 0.8, primaryYears: 1000, secondaryYears: 150, soil: 0.55, secStart: 0.1, now: 0 };   // now: the scene's setting, 1 for secondary (set by world.js)
export const abund = (G, t) => smooth(G.r[0], G.r[1], t) * (1 - (1 - G.left) * smooth(G.f[0], G.f[1], t));
// succession time at clock c; a secondary succession starts with soil and skips the pioneer stage
export const succU = c => frac(c, SUCC.run);
export const succT = (c, sec = 0) => { const p = Math.min(1, succU(c) / SUCC.grow); return sec ? SUCC.secStart + (1 - SUCC.secStart) * p : p; };
export const groupOn = (G, t, sec) => (sec && G.key === 'pioneers' ? 0 : abund(G, t));
export const biomass = (t, sec = 0) => sum(GROUPS.map(G => groupOn(G, t, sec) * G.mass)) / sum(GROUPS.map(G => G.mass * G.left));
export const variety = (t, sec = 0) => sum(GROUPS.map(G => groupOn(G, t, sec)));                // groups present, 0 … 5
export const soilDepth = (t, sec = 0) => SUCC.soil * (sec ? 1 : smooth(0.02, 0.7, t));
export const years = (c, sec = 0) => Math.min(1, succU(c) / SUCC.grow) * (sec ? SUCC.secondaryYears : SUCC.primaryYears);
export const stageName = (t, sec = 0) => { let best = GROUPS[0], b = -1; for (const G of GROUPS) { const a = groupOn(G, t, sec) * (1 + G.mass); if (a > b) { b = a; best = G; } } return t < 0.01 && !sec ? "Roca desnuda" : best.name; };
// the richest moment: where the most groups overlap
export const PEAK_T = (() => { let at = 0, best = 0; for (let i = 0; i <= 1000; i++) { const v = variety(i / 1000); if (v > best) { best = v; at = i / 1000; } } return at; })();
