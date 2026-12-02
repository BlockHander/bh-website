// Training: every number the pages quote and the figure draws. Training science is the standard textbook account
// (components of fitness, principles of training, FITT, methods, periodization); the resistance-training ranges are
// the NSCA's (Essentials of Strength Training and Conditioning, 4th ed.); activity guidelines are the WHO's (2020).
// The athlete profile, the fitness response, the plans, the heart-rate traces and the season are hypothetical or
// illustrative, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { components: 22, overload: 16, fitt: 16, zones: 16, methods: 15, circuit: 16, period: 16, warm: 16, benefits: 14, heart: 12, groups: 15 };
export const STILL = { components: 1, overload: 13.5, fitt: 12, zones: 12, methods: 6, circuit: 3, period: 9, warm: 9, benefits: 12, heart: 3, groups: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- components of fitness; score: a hypothetical soccer midfielder's profile out of 10 ----------
export const COMPONENTS = [
  { key: 'cardio', name: "Resistencia cardiorrespiratoria", kind: 'health', is: "suministrar oxígeno a los músculos que trabajan durante mucho tiempo", test: "prueba de aptitud multietapa", score: 9 },
  { key: 'strength', name: "Fuerza muscular", kind: 'health', is: "la mayor fuerza que un músculo puede ejercer una sola vez", test: "una repetición máxima (1RM)", score: 6 },
  { key: 'mendure', name: "Resistencia muscular", kind: 'health', is: "repetir contracciones sin cansarse", test: "flexiones o abdominales en 60 s", score: 8 },
  { key: 'flex', name: "Flexibilidad", kind: 'health', is: "el rango de movimiento de una articulación", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "Composición corporal", kind: 'health', is: "la proporción de grasa y masa magra", test: "pliegues cutáneos o impedancia bioeléctrica", score: 7 },
  { key: 'agility', name: "Agilidad", kind: 'skill', is: "cambiar de dirección con rapidez y control", test: "carrera de agilidad de Illinois", score: 8 },
  { key: 'balance', name: "Balanza", kind: 'skill', is: "mantener el centro de masa sobre la base de apoyo", test: "prueba de la cigüeña", score: 6 },
  { key: 'coord', name: "Coordinación", kind: 'skill', is: "mover partes del cuerpo de forma fluida y conjunta", test: "lanzamiento a la pared alternando manos", score: 7 },
  { key: 'power', name: "Potencia", kind: 'skill', is: "fuerza ejercida con rapidez (fuerza × velocidad)", test: "salto vertical", score: 6 },
  { key: 'reaction', name: "Tiempo de reacción", kind: 'skill', is: "el tiempo desde un estímulo hasta el inicio de una respuesta", test: "caída de la regla", score: 7 },
  { key: 'speed', name: "Rapidez", kind: 'skill', is: "mover el cuerpo o una parte con rapidez", test: "sprint de 30 m", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "Especificidad", is: "las adaptaciones corresponden al entrenamiento: el sistema de energía, los músculos y los movimientos usados" },
  { key: 'prog', name: "Progresión", is: "aumentar la carga poco a poco a medida que el cuerpo se adapta" },
  { key: 'over', name: "Sobrecarga", is: "trabajar más duro de lo que el cuerpo está acostumbrado, en frecuencia, intensidad o tiempo" },
  { key: 'rev', name: "Reversibilidad", is: "si se deja de entrenar, se pierden las adaptaciones (desentrenamiento)" },
  { key: 'var', name: "Variedad", is: "cambiar las sesiones para mantener la motivación y evitar el sobreuso" },
  { key: 'rec', name: "Recuperación", is: "la adaptación ocurre en el descanso entre sesiones" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "al empezar", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "ocho semanas después", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "muy ligera: recuperación" }, { p: [0.6, 0.7], name: "ligera: base aeróbica" }, { p: [0.7, 0.8], name: "moderada: condición aeróbica" },
  { p: [0.8, 0.9], name: "intensa: cerca del umbral del lactato" }, { p: [0.9, 1.0], name: "máxima: anaeróbica, esfuerzos cortos" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "Continuo", is: "trabajo constante y moderado durante 20 minutos o más", f: () => 65 },
  { key: 'interval', name: "Intervalo", is: "periodos de trabajo intenso con descansos planeados: aquí 3 min de trabajo, 2 min de descanso", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "Fartlek", is: "«juego de velocidad»: cambios de ritmo no planeados sobre terreno variado", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "Fuerza", reps: "6 o menos", load: "85 % de la 1RM o más", sets: '2–6', rest: "2–5 min" },
  { goal: "Hipertrofia", reps: '6–12', load: "67–85 % de la 1RM", sets: '3–6', rest: "30–90 s" },
  { goal: "Resistencia muscular", reps: "12 o más", load: "67 % de la 1RM o menos", sets: '2–3', rest: "30 s o menos" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["Sentadillas", 'Push-ups', 'Step-ups', "Tabla", "Burpees", "Zancadas", 'Sit-ups', "Saltos de cuerda"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "Preparación general", from: 0, to: 14, does: "mucho volumen y menos intensidad: construir la base aeróbica y la fuerza general" },
  { key: 'specp', name: "Preparación específica", from: 14, to: 26, does: "más trabajo específico del deporte; la intensidad sube al empezar a bajar el volumen" },
  { key: 'comp', name: "Competencia", from: 26, to: 46, does: "alta intensidad y menos volumen; reducción gradual antes de la competencia principal" },
  { key: 'trans', name: "Transición", from: 46, to: 52, does: "descanso activo: recuperarse física y mentalmente" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "Calentamiento", from: 0, to: 12 }, { key: 'main', name: "Parte principal", from: 12, to: 48 }, { key: 'cd', name: "Enfriamiento", from: 48, to: 60 }];
export const sessHr = t => t < 12 ? 75 + 65 * smooth(0, 12, t) : t < 48 ? 150 + 18 * Math.sin(2 * Math.PI * (t - 12) / 12) ** 2 : 150 - 60 * smooth(48, 60, t);

// ---------- benefits: WHO (2020) guidelines and a hypothetical week of moderate activity ----------
export const WHO = {
  adults: { moderate: [150, 300], vigorous: [75, 150], strength: 2 },
  youth: { daily: 60, vigorousDays: 3 },
  older: { balanceDays: 3 },
};
export const ACTIVE = [30, 0, 30, 30, 0, 30, 30];                         // minutes of moderate activity each day
export const ACTIVE_TOT = ACTIVE.reduce((a, b) => a + b, 0);
export const cumAt = d => { let s = 0; for (let i = 0; i < ACTIVE.length; i++) s += ACTIVE[i] * Math.min(Math.max(d - i, 0), 1); return s; };

// ---------- the trained heart: the same cardiac output from fewer, bigger beats (hypothetical values) ----------
export const HEARTS = [
  { key: 'untrained', name: "Sin entrenar", hr: 70, sv: 72 },
  { key: 'trained', name: "Entrenado en resistencia", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "Niños y adolescentes (5–17)", scale: 0.72, rx: `un promedio de ${WHO.youth.daily} min al día de actividad de moderada a vigorosa; actividad vigorosa y de fortalecimiento muscular y óseo al menos ${WHO.youth.vigorousDays} días a la semana` },
  { key: 'older', name: "Adultos mayores (65+)", scale: 0.96, rx: `igual que para los adultos, más trabajo de equilibrio y fuerza al menos ${WHO.older.balanceDays} días a la semana para prevenir caídas` },
  { key: 'chronic', name: "Adultos con una enfermedad crónica", scale: 1, rx: "evaluación previa; empezar con poco y avanzar despacio; intensidad según el RPE o la prueba del habla si los medicamentos alteran la frecuencia cardiaca" },
];
export const BORG = [6, 20];
