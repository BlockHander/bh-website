// Fatigue and recovery (HL): every number the pages quote and the figure draws. The mechanisms are the standard
// exercise-physiology account (central and peripheral fatigue; phosphocreatine, glycogen, H⁺, dehydration and heat);
// recovery guidance follows the sports-nutrition position stand (Thomas, Erdman and Burke 2016) and sleep guidance the
// American Academy of Sleep Medicine. The sprint test, pH values, traces and recovery curves are hypothetical or
// illustrative of the textbook pattern, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { sprints: 15, chain: 12, pcr: 16, glycogen: 14, acid: 14, heat: 14, epoc: 14, resynth: 14, lactate: 14, cold: 12, over: 15 };
export const STILL = { sprints: 12.5, chain: 2, pcr: 9, glycogen: 12, acid: 11, heat: 12, epoc: 11, resynth: 12, lactate: 11, cold: 6, over: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- repeated sprints: peak power falls sprint by sprint (hypothetical) ----------
export const SPR = { n: 10, work: 6, rest: 30 };
export const POWER = Array.from({ length: SPR.n }, (_, i) => Math.round(1000 * (0.68 + 0.32 * Math.exp(-i / 3))));
export const P_PEAK = Math.max(...POWER), P_LOW = Math.min(...POWER);
export const FI = 100 * (P_PEAK - P_LOW) / P_PEAK;                      // fatigue index, %

// ---------- central and peripheral fatigue: the chain from brain to muscle ----------
export const CHAIN = [
  { key: 'brain', name: "Corteza motora", side: 'central', is: "decide y dirige el movimiento; aquí actúan la motivación y el esfuerzo percibido" },
  { key: 'cord', name: "Médula espinal", side: 'central', is: "transmite el impulso a las neuronas motoras; aquí actúa la inhibición refleja del músculo cansado" },
  { key: 'neuron', name: "Neurona motora", side: 'central', is: "transmite potenciales de acción al músculo; su frecuencia de disparo baja con la fatiga" },
  { key: 'nmj', name: "Unión neuromuscular", side: 'peripheral', is: "la acetilcolina transmite la señal a la fibra" },
  { key: 'fiber', name: "Fibra muscular", side: 'peripheral', is: "excitación, liberación de calcio y puentes cruzados: donde actúan los metabolitos" },
];
export const CENTRAL = ["cambios de serotonina y dopamina en el cerebro", "temperatura cerebral alta", "glucosa sanguínea baja", "retroalimentación de los músculos cansados", "motivación y esfuerzo percibido"];
export const PERIPHERAL = ["agotamiento de la fosfocreatina", "agotamiento del glucógeno", "acumulación de H⁺ y fosfato inorgánico", "liberación y recaptación de calcio deficientes", "pérdida de K⁺ de la fibra, que debilita su potencial de acción"];

// ---------- PCr: depleted in a 10 s sprint, rebuilt with a 30 s half-time (illustrative) ----------
export const PCR = { sprint: 10, floor: 30, tau: 6, half: 30, span: 190 };
export const pcrEnd = PCR.floor + (100 - PCR.floor) * Math.exp(-PCR.sprint / PCR.tau);
export const pcrAt = t => t <= PCR.sprint ? PCR.floor + (100 - PCR.floor) * Math.exp(-t / PCR.tau) : pcrEnd + (100 - pcrEnd) * (1 - 0.5 ** ((t - PCR.sprint) / PCR.half));
export const restored = s => 100 * (1 - 0.5 ** (s / PCR.half));         // % of the used PCr rebuilt after s seconds of rest
export const REST_TIMES = [30, 60, 90, 180];

// ---------- glycogen during a long ride, with and without carbohydrate (illustrative) ----------
export const GLY = { start: 120, wall: 25, without: 150, with: 215, span: 180 };   // mmol/kg wet muscle; minutes
export const glyAt = (t, T) => GLY.start * Math.max(1 - t / T, 0) ** 1.3;
export const wallAt = T => T * (1 - (GLY.wall / GLY.start) ** (1 / 1.3));
export const CARB_H = 60;                                               // g/h taken in the "with" ride

// ---------- H⁺: muscle pH in a hard minute (hypothetical values in the usual range) ----------
export const PH = { rest: 7.0, end: 6.6 };
export const hplus = pH => 10 ** (9 - pH);                              // nmol/L
export const H_RATIO = hplus(PH.end) / hplus(PH.rest);
export const phAt = u => PH.rest - (PH.rest - PH.end) * smooth(0.05, 0.75, u) * (1 - smooth(0.88, 0.98, u));

// ---------- heat and dehydration: core temperature on a 60 min run in the heat (illustrative) ----------
export const HEAT = { start: 37.0, fluids: 39.0, dry: 40.3, tau: 20, span: 60, critical: 40 };
export const coreAt = (t, top) => HEAT.start + (top - HEAT.start) * (1 - Math.exp(-t / HEAT.tau));
export const critAt = (() => { const top = HEAT.dry; return -HEAT.tau * Math.log(1 - (HEAT.critical - HEAT.start) / (top - HEAT.start)); })();

// ---------- recovery oxygen: EPOC's fast and slow components (hypothetical) ----------
export const EP = { rest: 0.3, gap: 2.2, fast: 0.8, tauF: 0.6, tauS: 8, span: 30 };
export const epFast = t => EP.gap * EP.fast * Math.exp(-t / EP.tauF), epSlow = t => EP.gap * (1 - EP.fast) * Math.exp(-t / EP.tauS);
export const vo2At = t => EP.rest + epFast(t) + epSlow(t);
const integ = (g, a, b, n = 3000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += g(a + (i + 0.5) * h) * h; return s; };
export const EP_FAST = integ(epFast, 0, EP.span), EP_SLOW = integ(epSlow, 0, EP.span);
export const EPOC_PHASES = [
  { key: 'fast', name: "Componente rápido (aláctico)", when: "primeros 2 a 3 minutos", does: "resíntesis de ATP y PCr; mioglobina recargada con O₂" },
  { key: 'slow', name: "Componente lento (láctico)", when: "de minutos a horas", does: "lactato oxidado o convertido en glucosa; temperatura, frecuencia cardiaca, respiración y hormonas elevadas" },
];

// ---------- glycogen resynthesis after exhausting exercise (illustrative rates) ----------
export const RS = { from: 30, full: 120, span: 48 };                     // mmol/kg; hours
export const RS_PLANS = [
  { key: 'early', name: "Mucho carbohidrato, de inmediato", rate: 5, delay: 0 },
  { key: 'late', name: "Mucho carbohidrato, 2 h después", rate: 5, delay: 2 },
  { key: 'low', name: "Dieta baja en carbohidratos", rate: 1.5, delay: 0 },
];
export const RECOVER = { g: [1.0, 1.2], h: 4 };                       // g/kg/h of carbohydrate for the first 4 h
export const rsAt = (p, t) => Math.min(RS.full, RS.from + (t < p.delay ? 0.4 * p.rate * t : 0.4 * p.rate * p.delay + p.rate * (t - p.delay)));
export const rsHours = p => p.delay + (RS.full - RS.from - 0.4 * p.rate * p.delay) / p.rate;

// ---------- active against passive recovery: blood lactate (illustrative time constants) ----------
export const LR = { start: 12, base: 1, tauPassive: 20, tauActive: 10, span: 60, at: 20 };
export const lacAt = (t, tau) => LR.base + (LR.start - LR.base) * Math.exp(-t / tau);
export const SLEEP = { adult: [7, 9], teen: [8, 10] };

// ---------- cold-water immersion: a typical protocol ----------
export const CWI = { temp: 12, min: 10, range: [10, 15], dur: [10, 15] };

// ---------- overtraining: three outcomes of a hard block of training (illustrative) ----------
export const OVER = [
  { key: 'for', name: "Sobrealcance funcional", back: "de días a 2 semanas", f: w => 1 - 0.05 * Math.sin(Math.PI * Math.min(w / 3, 1)) + 0.03 * smooth(2, 4, w) },
  { key: 'nfor', name: "Sobrealcance no funcional", back: "de semanas a meses", f: w => 1 - 0.09 * smooth(0, 2, w) + 0.09 * smooth(4, 10, w) },
  { key: 'ots', name: "Síndrome de sobreentrenamiento", back: "meses o más", f: w => 1 - 0.16 * smooth(0, 4, w) + 0.02 * smooth(8, 12, w) },
];
export const OWEEKS = 12;
