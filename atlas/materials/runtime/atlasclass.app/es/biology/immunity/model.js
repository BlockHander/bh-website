// Defense against disease model: every number the pages quote and the figure draws. Pure functions; each scene of the
// figure reads one clock (seconds) through the helpers below, and every loop closes on itself.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };

// ---------- the opener: antibodies find a cluster of bacteria ----------
export const OPEN = { run: 12, ab: 12 };
export const openU = c => frac(c / OPEN.run);

// ---------- C3.2 pathogens ----------
export const PATHOGENS = [
  ['virus', "20–300 nm", "influenza, sarampión, VIH, SARS-CoV-2", "no son células: genes dentro de una cubierta de proteína, que se replican solo dentro de una célula huésped"],
  ['bacterium', "1–5 µm", "Mycobacterium tuberculosis, Salmonella, cólera (Vibrio)", "células procariontes; la mayoría son inofensivas o útiles"],
  ['fungus', "levaduras de 3–5 µm; hifas de pocos µm de ancho", "Candida (candidiasis oral), pie de atleta", "eucariontes con paredes de quitina"],
  ['protist', "2–100 µm", "Plasmodium (paludismo)", "eucariontes unicelulares; Plasmodium vive en los glóbulos rojos"],
];
export const PATH_RUN = 12;                                         // one bacterial division per loop in the figure
export const FISSION = { minutes: 20, hours: 8 };                   // E. coli in ideal conditions
export const FISSION_N = FISSION.hours * 60 / FISSION.minutes;      // divisions
export const FISSION_CELLS = 2 ** FISSION_N;

// ---------- C3.2 barriers ----------
export const BAR = { run: 8, cilia: 18, beat: 2 };                  // the cilia beat twice a loop; mucus moves one cell a loop
export const STOMACH_PH = 2;

// ---------- C3.2 clotting ----------
export const CLOT = { run: 14 };
export const CLOT_STEPS = [
  [0.00, "se corta un vaso sanguíneo"],
  [0.12, "las plaquetas se pegan al colágeno expuesto"],
  [0.32, "se liberan los factores de coagulación: se produce trombina"],
  [0.48, "la trombina convierte el fibrinógeno en fibrina"],
  [0.66, "los hilos de fibrina atrapan células sanguíneas: un coágulo"],
];
export const clotU = c => frac(c / CLOT.run);
export const clotStep = c => stepOf(CLOT_STEPS, clotU(c));
export const PLATELETS = [150000, 400000];                          // per µL of blood, typical

// ---------- C3.2 white blood cells ----------
export const WBC = { run: 16 };
export const WBC_TYPES = [
  ['neutrophil', 'phagocyte', 'innate', "el glóbulo blanco más común: alrededor del 50–70 % de ellos"],
  ['macrophage', 'phagocyte', 'innate', "grandes y de larga vida; también presentan antígenos a los linfocitos T colaboradores"],
  ["linfocito B", 'lymphocyte', 'adaptive', "produce un anticuerpo específico"],
  ["linfocito T colaborador", 'lymphocyte', 'adaptive', "activa a los linfocitos B que coinciden con un antígeno"],
];

// ---------- C3.2 phagocytosis ----------
export const PHAGO = { run: 14 };
export const PHAGO_STEPS = [
  [0.00, "el fagocito encuentra una bacteria"],
  [0.15, "los seudópodos la rodean"],
  [0.35, "queda englobada en una vesícula (fagosoma)"],
  [0.52, "los lisosomas se fusionan: las enzimas la digieren"],
  [0.80, "se liberan o se presentan fragmentos"],
];
export const phagoU = c => frac(c / PHAGO.run);
export const phagoStep = c => stepOf(PHAGO_STEPS, phagoU(c));

// ---------- C3.2 antibodies ----------
export const AB = { run: 10, chains: 4, heavy: 2, light: 2, sites: 2 };
export const abU = c => frac(c / AB.run);

// ---------- C3.2 clonal selection ----------
export const CLONE = { run: 16, gens: 4, hours: 12 };               // hypothetical: one division every 12 h
export const cloneGen = c => Math.min(CLONE.gens, Math.floor(frac(c / CLONE.run) * (CLONE.gens + 2)));
export const cellsAfter = n => 2 ** n;
export const CLONE_DAYS = 5, CLONE_N = CLONE_DAYS * 24 / CLONE.hours, CLONE_CELLS = cellsAfter(CLONE_N);

// ---------- C3.2 memory: primary and secondary responses (illustrative, arbitrary units) ----------
export const MEM = { run: 16, days: 60, second: 30, p1: [0, 12, 30], p2: [30, 36, 800], base: 1 };
const bump = (t, [t0, tp, A]) => { if (t <= t0) return 0; const x = (t - t0) / (tp - t0); return A * x * x * Math.exp(2 * (1 - x)); };
export const level = t => MEM.base + bump(t, MEM.p1) + bump(t, MEM.p2);
export const memDay = c => frac(c / MEM.run) * MEM.days;
export const PEAK_RATIO = (level(MEM.p2[1]) - MEM.base) / (level(MEM.p1[1]) - MEM.base);
export const LAG1 = MEM.p1[1] - MEM.p1[0], LAG2 = MEM.p2[1] - MEM.p2[0];

// ---------- C3.2 HIV: helper T cell count over the years (illustrative) ----------
export const HIV = { run: 16, years: 12, normal: [500, 1500], aids: 200 };
export const cd4 = y => y < 0.15 ? 1000 - 2700 * y : y < 0.6 ? 595 + 405 * smooth(0.15, 0.6, y) * 0.5 : Math.max(60, 797.5 - 60 * (y - 0.6));
export const CD4_RATE = 60;                                          // cells per mm³ per year, the slow decline
export const hivYear = c => frac(c / HIV.run) * HIV.years;
export const AIDS_YEAR = 0.6 + (797.5 - HIV.aids) / CD4_RATE;
export const BUD = { run: 8, n: 6 };

// ---------- C3.2 antibiotics and resistance (hypothetical population) ----------
export const RES = { run: 16, n: 120, resistant: 5 };
export const RES_PHASES = [
  [0.00, "una población mezclada"],
  [0.22, "se agrega un antibiótico"],
  [0.30, "las células sensibles mueren"],
  [0.50, "los sobrevivientes resistentes se multiplican"],
];
export const resU = c => frac(c / RES.run);
export const resStep = c => stepOf(RES_PHASES, resU(c));
export const SURV = { start: 100, minutes: 30, hours: 5 };            // worked example: survivors doubling every 30 min
export const SURV_N = SURV.hours * 60 / SURV.minutes, SURV_CELLS = SURV.start * 2 ** SURV_N;

// ---------- C3.2 vaccination and herd immunity ----------
export const herd = R0 => 1 - 1 / R0;
export const R0S = [['measles', 15], ['polio', 6], ["COVID-19 (primeras variantes)", 3]];
export const effR = (R0, p) => R0 * (1 - p);
// the figure: two towns of 14 × 9 people, one with 30% vaccinated, one with 85%; one case starts in each
export const TOWN = { cols: 14, rows: 9, cover: [0.3, 0.85], run: 16, steps: 14 };
function town(cover, seed) {
  let s = seed; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const n = TOWN.cols * TOWN.rows, vac = Array.from({ length: n }, () => rnd() < cover);
  const start = Math.floor(TOWN.rows / 2) * TOWN.cols + Math.floor(TOWN.cols / 2); vac[start] = false;
  const when = Array(n).fill(-1); when[start] = 0;
  // each step an infected person infects each unvaccinated neighbor (up, down, left, right) with probability 0.9
  let front = [start];
  for (let t = 1; t <= TOWN.steps && front.length; t++) {
    const next = [];
    for (const i of front) {
      const r = Math.floor(i / TOWN.cols), q = i % TOWN.cols;
      for (const [dr, dq] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const rr = r + dr, qq = q + dq, j = rr * TOWN.cols + qq;
        if (rr < 0 || qq < 0 || rr >= TOWN.rows || qq >= TOWN.cols || vac[j] || when[j] >= 0) continue;
        if (rnd() < 0.9) { when[j] = t; next.push(j); }
      }
    }
    front = next;
  }
  return { vac, when, infected: when.filter(w => w >= 0).length, vaccinated: vac.filter(Boolean).length, n };
}
export const TOWNS = TOWN.cover.map((p, k) => town(p, 1111 + 97 * k));
export const townStep = c => Math.min(TOWN.steps, Math.floor(frac(c / TOWN.run) * (TOWN.steps + 4)));
export const infectedBy = (T, step) => T.when.filter(w => w >= 0 && w <= step).length;

// ---------- C3.2 an epidemic curve: a simple SIR model, one step a day ----------
export const SIR = { N: 1000000, I0: 10, R0: 2.5, days: 7, span: 160, run: 16 };
export const GAMMA = 1 / SIR.days, BETA = SIR.R0 * GAMMA;
export const EPI = (() => {
  let S = SIR.N - SIR.I0, I = SIR.I0, R = 0; const daily = [0], cum = [SIR.I0];
  for (let d = 1; d <= SIR.span; d++) { const inf = BETA * S * I / SIR.N, rec = GAMMA * I; S -= inf; I += inf - rec; R += rec; daily.push(inf); cum.push(cum[d - 1] + inf); }
  return { daily, cum };
})();
export const PEAK_DAY = EPI.daily.indexOf(Math.max(...EPI.daily));
export const PEAK_CASES = EPI.daily[PEAK_DAY];
export const ATTACK = EPI.cum[SIR.span] / SIR.N;                     // share ever infected
export const DOUBLING = Math.log(2) / (BETA - GAMMA);                 // days, early on
export const epiDay = c => frac(c / SIR.run) * SIR.span;
export const epiAt = d => { const i = Math.min(Math.floor(d), SIR.span - 1), t = d - i; return EPI.daily[i] + (EPI.daily[i + 1] - EPI.daily[i]) * t; };
// a worked case fatality rate (hypothetical figures)
export const CFR = { deaths: 1240, cases: 62000 };
export const CFR_PCT = CFR.deaths / CFR.cases * 100;
export const ZOONOSES = [["tuberculosis (bovina)", 'cattle'], ['rabies', "perros, murciélagos"], ["encefalitis japonesa", "cerdos y aves, por medio de mosquitos"], ['COVID-19', "probablemente murciélagos, quizá a través de otro animal"]];
