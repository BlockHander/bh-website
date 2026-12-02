// Injury: every number the pages quote and the figure draws. Injury types, healing phases and the stages of
// rehabilitation are the textbook account; return-to-sport after concussion follows the graded strategy of the
// Concussion in Sport Group (Amsterdam consensus, 2022); the acute:chronic workload ratio and its zones follow
// Gabbett (Br J Sports Med 2016). The tissue-load traces, stress–strain curves and the training diary are illustrative
// or hypothetical, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { risk: 24, overuse: 16, soft: 12, bone: 21, knee: 8, concussion: 6, warm: 12, acwr: 20, healing: 16, rehab: 15 };
export const STILL = { risk: 1, overuse: 13, soft: 9, bone: 7.5, knee: 4.5, concussion: 2.2, warm: 9, acwr: 15.4, healing: 6, rehab: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- risk factors ----------
export const RISKS = [
  { key: 'previous', kind: 'intrinsic', name: "Lesión previa", why: "el mejor predictor individual: tejido cicatricial, debilidad, movimiento alterado" },
  { key: 'age', kind: 'intrinsic', name: "Edad y crecimiento", why: "cartílagos de crecimiento en los jóvenes; reparación más lenta y tejido menos elástico con la edad" },
  { key: 'imbalance', kind: 'intrinsic', name: "Desequilibrio muscular", why: "p. ej., isquiotibiales débiles frente a cuádriceps fuertes" },
  { key: 'flex', kind: 'intrinsic', name: "Flexibilidad", why: "muy poca (músculos tensos) o demasiada (articulaciones laxas)" },
  { key: 'fitness', kind: 'intrinsic', name: "Condición física y fatiga", why: "los músculos cansados protegen menos las articulaciones y la técnica empeora" },
  { key: 'align', kind: 'intrinsic', name: "Alineación", why: "p. ej., pie plano, rodillas en valgo, diferencia en la longitud de las piernas" },
  { key: 'load', kind: 'extrinsic', name: "Errores de entrenamiento", why: "demasiado, demasiado pronto: aumentos bruscos de la carga" },
  { key: 'surface', kind: 'extrinsic', name: "Superficie", why: "superficie dura, irregular o resbalosa" },
  { key: 'equip', kind: 'extrinsic', name: "Equipo", why: "zapatos gastados, equipo de protección mal ajustado" },
  { key: 'weather', kind: 'extrinsic', name: "Entorno", why: "calor, frío, lluvia, poca luz" },
  { key: 'contact', kind: 'extrinsic', name: "Otros jugadores", why: "choques, juego sucio, rivales desiguales" },
  { key: 'coach', kind: 'extrinsic', name: "Entrenamiento y reglas", why: "mala técnica enseñada, reglas que no se hacen cumplir" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "Tendinopatía", ex: "tendón de Aquiles o rotuliano en corredores y saltadores" },
  { name: "Fractura por estrés", ex: "tibia o metatarsianos tras un aumento repentino del kilometraje" },
  { name: "Síndrome de estrés tibial medial", ex: "\"canillera\"" },
  { name: "Epicondilalgia lateral", ex: "\"codo de tenista\"" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "Esguince", tissue: "ligamento (de hueso a hueso)", ex: "un tobillo en inversión que estira el ligamento talofibular anterior" },
  { key: 'strain', name: "Distensión", tissue: "músculo o tendón", ex: "un isquiotibial distendido al correr a toda velocidad" },
  { key: 'contusion', name: "Contusión", tissue: "del músculo, por un golpe directo", ex: "una \"pierna muerta\": un rodillazo en el muslo" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "estiramiento, desgarros microscópicos; dolor leve, articulación estable" },
  { g: 'II', torn: 0.5, is: "desgarro parcial; hinchazón, moretón, cierta pérdida de función" },
  { g: 'III', torn: 1, is: "rotura completa; a menudo con menos dolor que el grado II, pero sin estabilidad ni función" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "Transversal", is: "recta a través del hueso; un golpe directo" },
  { key: 'oblique', name: "Oblicua", is: "en ángulo a través de la diáfisis" },
  { key: 'spiral', name: "Espiral", is: "se enrolla alrededor de la diáfisis; una fuerza de torsión (un pie plantado, una fijación de esquí)" },
  { key: 'comminuted', name: "Conminuta", is: "tres o más fragmentos; un impacto de alta energía" },
  { key: 'greenstick', name: "En tallo verde", is: "se dobla y se rompe por un lado; hueso joven y flexible" },
  { key: 'avulsion', name: "Por avulsión", is: "un tendón o ligamento arranca un fragmento de hueso" },
  { key: 'stress', name: "Estrés", is: "una fisura muy fina por cargas repetidas; una lesión por sobreuso" },
];
export const OPEN_CLOSED = { closed: "la piel no se rompe", open: "el hueso atraviesa la piel: riesgo de infección" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["aterrizar con la rodilla casi recta", "la rodilla que se colapsa hacia adentro (valgo)", "cambiar de dirección o girar con el pie apoyado", "desaceleración repentina"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "Actividad limitada por los síntomas", is: "actividades diarias que no empeoran los síntomas" },
  { step: 2, name: "Ejercicio aeróbico", is: "ligera y luego moderada: caminar, bicicleta fija" },
  { step: 3, name: "Ejercicio individual específico del deporte", is: "carrera o patinaje lejos del equipo, sin impactos en la cabeza" },
  { step: 4, name: "Ejercicios de entrenamiento sin contacto", is: "ejercicios más intensos, pases; se puede añadir entrenamiento de resistencia" },
  { step: 5, name: "Práctica con contacto total", is: "tras el alta médica" },
  { step: 6, name: "Regreso al deporte", is: "juego normal" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["dolor de cabeza o \"presión en la cabeza\"", "mareo, problemas de equilibrio", "confusión, sensación de estar \"en la niebla\"", 'nausea', "visión borrosa, sensibilidad a la luz", "pérdida del conocimiento (en una minoría de casos)"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "Activación cardiovascular", is: "5–10 min de trabajo aeróbico ligero: suben la frecuencia cardiaca, el flujo sanguíneo y la temperatura muscular" },
  { name: "Movilidad", is: "estiramientos dinámicos en los rangos de movimiento que usa el deporte" },
  { name: "Específico del deporte", is: "ejercicios y aceleraciones cortas con intensidad creciente" },
];

// ---------- load management: the acute:chronic workload ratio (hypothetical diary) ----------
export const SESSION = { rpe: 7, min: 90 }, SESSION_AU = SESSION.rpe * SESSION.min;   // session-RPE load, arbitrary units
export const WEEKS = [1700, 1800, 1900, 1850, 2000, 2050, 1950, 3800, 2200, 2100];       // weekly load (AU)
export const chronicAt = i => { const w = WEEKS.slice(Math.max(0, i - 3), i + 1); return w.reduce((a, b) => a + b, 0) / w.length; };
export const acwrAt = i => WEEKS[i] / chronicAt(i);
export const ZONE = { lo: 0.8, hi: 1.3, danger: 1.5 };
export const SPIKE_WEEK = WEEKS.indexOf(Math.max(...WEEKS));
export const SPIKE_ACWR = acwrAt(SPIKE_WEEK), SPIKE_CHRONIC = chronicAt(SPIKE_WEEK);
export const weekAt = u => Math.min(Math.floor(WEEKS.length * smooth(0.02, 0.9, u) * 0.9999), WEEKS.length - 1);
export const zoneOf = r => r > ZONE.danger ? "zona de peligro: el riesgo de lesión es mucho mayor" : r > ZONE.hi ? "por encima del punto óptimo" : r >= ZONE.lo ? "punto óptimo" : "poco preparado: muy poca carga";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "Protección"], ['R', "Resto"], ['I', "Hielo"], ['C', "Compresión"], ['E', "Elevación"]];
export const POLICE = [['P', "Protección"], ['OL', "Carga óptima"], ['I', "Hielo"], ['C', "Compresión"], ['E', "Elevación"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "Inflamación", from: 0, peak: 1.5, to: 6, is: "la hemorragia se detiene, hay hinchazón y dolor; los glóbulos blancos limpian los restos" },
  { key: 'prolif', name: "Reparación (proliferación)", from: 2, peak: 12, to: 42, is: "nuevos vasos sanguíneos; los fibroblastos depositan colágeno como cicatriz" },
  { key: 'remodel', name: "Remodelación", from: 21, peak: 120, to: 365, is: "el colágeno se realinea siguiendo las líneas de esfuerzo conforme vuelve la carga" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "Proteger", is: "controlar el dolor y la hinchazón; proteger el tejido que está cicatrizando" },
  { name: "Movilidad", is: "recuperar la amplitud de movimiento" },
  { name: "Fuerza", is: "recuperar fuerza, resistencia y propiocepción (tablas de equilibrio)" },
  { name: "Función", is: "correr, cambiar de dirección, saltar: ejercicios propios del deporte" },
  { name: "Regreso al juego", is: "entrenamiento completo y luego competencia, una vez cumplidos los criterios" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
