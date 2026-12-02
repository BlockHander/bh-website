// Mental and physical health: every number the pages quote and the figure draws. Diagnostic rules are DSM-5-TR's
// (American Psychiatric Association, 2022); life-change units are Holmes and Rahe's Social Readjustment Rating Scale
// (1967); the 24 strengths are Peterson and Seligman's VIA classification (2004); the effect size is Smith and Glass's
// meta-analysis (1977). Curves of resistance, mood, anxiety and recovery are illustrative shapes, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const bump = (a, b, c, d, t) => smooth(a, b, t) * (1 - smooth(c, d, t));   // up over a→b, down over c→d
export const RUN = { gas: 20, stressors: 18, coping: 18, strengths: 24, bounce: 20, shelf: 30, ds: 18, synapse: 12, mood: 20, anxiety: 20, clusters: 30, talk: 12, abc: 20, outcome: 14 };
export const STILL = { gas: 13, stressors: 13, coping: 12, strengths: 18, bounce: 16, shelf: 13.5, ds: 12, synapse: 3.5, mood: 16, anxiety: 16, clusters: 13.5, talk: 4, abc: 15, outcome: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- 5.1 general adaptation syndrome (Selye): an illustrative shape ----------
// resistance to stress against time: normal before the stressor; it drops in the alarm reaction, rises above normal
// in resistance, and falls below normal in exhaustion if the stressor goes on.
export const GAS = { T: 10, on: 1, alarm: 3, resist: 7, normal: 3, low: 2.2, high: 4.5, end: 1 };
export const gasR = t => GAS.normal - (GAS.normal - GAS.low) * smooth(GAS.on, 1.6, t) * (1 - smooth(1.6, GAS.alarm, t))
  + (GAS.high - GAS.normal) * smooth(1.6, GAS.alarm, t) - (GAS.high - GAS.end) * smooth(GAS.resist, 9.5, t);
export const gasT = u => GAS.T * smooth(0.04, 0.84, u);
export const PHASES = [
  { key: 'alarm', name: "Reacción de alarma", from: GAS.on, to: GAS.alarm, text: "el sistema nervioso simpático se moviliza; la resistencia baja y luego se dispara" },
  { key: 'resist', name: "Resistencia", from: GAS.alarm, to: GAS.resist, text: "las hormonas del estrés siguen altas; el cuerpo se defiende por encima de su nivel normal" },
  { key: 'exhaust', name: "Agotamiento", from: GAS.resist, to: GAS.T, text: "las reservas se agotan; aumenta la vulnerabilidad a enfermar" },
];
export const phaseAt = t => t < GAS.on ? null : PHASES.find(p => t < p.to) || PHASES[2];

// ---------- 5.1 stressors: a catastrophe, life changes (Holmes & Rahe, 1967: life-change units), daily hassles ----------
// the scale's 43 events run from 100 (death of a spouse) down to 11 (minor violations of the law)
export const SRRS = [
  { ev: "Muerte del cónyuge", lcu: 100 },
  { ev: "Divorcio", lcu: 73 },
  { ev: "Matrimonio", lcu: 50, good: true },
  { ev: "Logro personal destacado", lcu: 28, good: true },
  { ev: "Cambio de residencia", lcu: 20 },
  { ev: "Vacaciones", lcu: 13, good: true },
];
export const SRRS_N = 43;
export const LIFE = [0, 2, 4];                          // the three life changes the figure stacks (indices in SRRS)
export const HASSLES = ['traffic', "un teléfono perdido", "una fila larga", 'noise', "un camión que se retrasa", 'chores', "una discusión", "una fecha límite", "una computadora lenta", 'bills', "un resfriado", "un lugar muy lleno"];
export const strU = u => ({ cat: smooth(0.04, 0.2, u), life: LIFE.map((_, i) => smooth(0.22 + 0.1 * i, 0.3 + 0.1 * i, u)), hass: HASSLES.map((_, i) => smooth(0.52 + 0.025 * i, 0.56 + 0.025 * i, u)), out: smooth(0.9, 1, u) });

// ---------- 5.1 coping: three responses to the same stressor ----------
export const COPE = [
  { key: 'problem', name: "Afrontamiento centrado en el problema", act: "cambia el estresor mismo", ex: "hace un plan de estudio para el examen" },
  { key: 'emotion', name: "Afrontamiento centrado en la emoción", act: "cambia la reacción ante él", ex: "hace ejercicio, reevalúa, sale a caminar" },
  { key: 'tend', name: "Cuidar y hacer amistades", act: "recurre a otros en busca de apoyo", ex: "llama a sus amigos, cuida a otros" },
];
// hit: the stressor arrives and distress rises; act: the coping works; out: everything resets
export const copeU = u => ({ hit: smooth(0.04, 0.22, u), act: smooth(0.32, 0.62, u), out: smooth(0.88, 1, u) });
export const DISTRESS = { peak: 1, after: 0.35 };       // gauge heights, illustrative
export const distress = u => { const p = copeU(u); return (DISTRESS.peak * p.hit - (DISTRESS.peak - DISTRESS.after) * p.act) * (1 - p.out); };

// ---------- 5.2 the VIA classification: 6 virtues, 24 character strengths (Peterson & Seligman, 2004) ----------
export const VIRTUES = [
  { name: "Sabiduría", strengths: ['creativity', 'curiosity', 'judgment', "amor por el aprendizaje", 'perspective'] },
  { name: "Coraje", strengths: ['bravery', 'perseverance', 'honesty', 'zest'] },
  { name: "Humanidad", strengths: ['love', 'kindness', "inteligencia social"] },
  { name: "Justicia", strengths: ['teamwork', 'fairness', 'leadership'] },
  { name: "Templanza", strengths: ['forgiveness', 'humility', 'prudence', 'self-regulation'] },
  { name: "Trascendencia", strengths: ["apreciación de la belleza", 'gratitude', 'hope', 'humor', 'spirituality'] },
];
export const N_STRENGTHS = VIRTUES.reduce((a, v) => a + v.strengths.length, 0);   // 24
export const STRENGTH_LIST = VIRTUES.flatMap((v, i) => v.strengths.map((s, j) => ({ s, v: i, j })));
// strengths drop in one by one over most of the run, then the stacks hold and clear
export const strengthCount = u => (1 - smooth(0.92, 1, u)) * N_STRENGTHS * smooth(0.02, 0.8, u);

// ---------- 5.2 after adversity: three illustrative trajectories of everyday functioning ----------
export const BOUNCE = { T: 10, event: 1, base: 3.5 };
export const TRAJ = [
  { key: 'resilience', name: "Resiliencia", fn: t => BOUNCE.base - 0.6 * bump(BOUNCE.event, 1.4, 1.6, 3, t) },
  { key: 'recovery', name: "Recuperación", fn: t => BOUNCE.base - 2.3 * bump(BOUNCE.event, 1.8, 2.5, 8, t) },
  { key: 'growth', name: "Crecimiento postraumático", fn: t => BOUNCE.base - 1.5 * bump(BOUNCE.event, 1.6, 2.2, 5.5, t) + 1.2 * smooth(4.5, 8.5, t) },
];
export const bounceT = u => BOUNCE.T * smooth(0.04, 0.84, u);

// ---------- 5.3, 5.4 the DSM-5-TR chapters this unit covers, in the manual's order ----------
export const CATS = [
  { key: 'neuro', short: 'neurodevelopmental', name: "Trastornos del neurodesarrollo", ex: "TDAH, trastorno del espectro autista" },
  { key: 'schizo', short: "espectro de la esquizofrenia", name: "Espectro de la esquizofrenia y otros trastornos psicóticos", ex: 'schizophrenia' },
  { key: 'bipolar', short: 'bipolar', name: "Trastornos bipolares y relacionados", ex: "bipolar I, bipolar II" },
  { key: 'dep', short: 'depressive', name: "Trastornos depresivos", ex: "trastorno depresivo mayor, trastorno depresivo persistente" },
  { key: 'anx', short: 'anxiety', name: "Trastornos de ansiedad", ex: "fobia específica, ansiedad social, trastorno de pánico, agorafobia, TAG" },
  { key: 'ocd', short: 'obsessive-compulsive', name: "Trastornos obsesivo-compulsivos y relacionados", ex: "TOC, trastorno de acumulación" },
  { key: 'trauma', short: "trauma y estresores", name: "Trastornos relacionados con traumas y factores de estrés", ex: 'PTSD' },
  { key: 'dissoc', short: 'dissociative', name: "Trastornos disociativos", ex: "amnesia disociativa, trastorno de identidad disociativo" },
  { key: 'eat', short: "alimentación y conducta alimentaria", name: "Trastornos de la conducta alimentaria y de la ingesta de alimentos", ex: "anorexia nerviosa, bulimia nerviosa, trastorno por atracón" },
  { key: 'pers', short: 'personality', name: "Trastornos de la personalidad", ex: "diez, en los grupos A, B y C" },
];
export const CAT_RUN = RUN.shelf / CATS.length;
export const catAt = s => { const c = clk(s, 'shelf') % RUN.shelf, k = Math.floor(c / CAT_RUN); return { k, u: (c - k * CAT_RUN) / CAT_RUN }; };
export const DSM = { ed: 'DSM-5-TR', year: 2022, by: "Asociación Estadounidense de Psiquiatría", icd: 'ICD-11', icdBy: "Organización Mundial de la Salud" };

// ---------- 5.3 diathesis–stress: four people, one rising stress (hypothetical units) ----------
export const DIATH = [1, 2, 3, 4];                       // each person's vulnerability
export const THRESH = 5;                                 // where a disorder appears
export const STRESS_MAX = 3.5;
export const stressAt = u => STRESS_MAX * smooth(0.05, 0.7, u) * (1 - smooth(0.88, 1, u));
export const crossed = st => DIATH.filter(d => d + st >= THRESH).length;

// ---------- 5.4, 5.5 a synapse: release, binding, reuptake (and an SSRI blocking reuptake) ----------
export const SYN = { n: 10, receptors: 5, transporters: 2 };
// one molecule's trip, as a fraction of the run: falls to a receptor, binds, leaves, is taken back up
export const synPhase = (c, i) => frac(c / RUN.synapse + i / SYN.n);

// ---------- 5.4 mood over two years: illustrative courses ----------
export const MOOD = { T: 24, band: 1 };
export const mdd = t => -2.6 * bump(3, 5, 8, 10, t) - 2.3 * bump(15, 16.5, 19, 21, t) + 0.25 * Math.sin(t * 1.3);
export const bip = t => 2.6 * bump(3, 4, 6, 7, t) - 2.5 * bump(11, 12.5, 16, 18, t) + 0.25 * Math.sin(t * 1.1);
export const moodT = u => MOOD.T * smooth(0.04, 0.84, u);

// ---------- 5.4, 5.5 anxiety over an hour: escape versus staying (hypothetical ratings, 0–100) ----------
export const ANX = { T: 60, start: 10, escAt: 6, peak: 75 };
export const escape = t => ANX.start + (ANX.peak - ANX.start) * smooth(0, ANX.escAt, t) - (ANX.peak - 5) * smooth(ANX.escAt, ANX.escAt + 3, t);
export const SESSIONS = [80, 60, 42];                    // peak rating in exposure sessions 1, 2, 3
export const expose = (t, k = 0) => ANX.start + (SESSIONS[k] - ANX.start) * smooth(0, 9, t) - (SESSIONS[k] - 20) * smooth(12, 50, t);
export const anxT = u => ANX.T * smooth(0.04, 0.84, u);

// ---------- 5.4 the ten personality disorders, in three clusters ----------
export const CLUSTERS = [
  { key: 'A', name: "Grupo A", kind: 'odd or eccentric', pds: [["Paranoide", "desconfianza y suspicacia generalizadas hacia los demás"], ["Esquizoide", "desapego de las relaciones, emoción restringida"], ["Esquizotípica", "creencias y conducta extrañas, malestar en las relaciones cercanas"]] },
  { key: 'B', name: "Grupo B", kind: 'dramatic, emotional or erratic', pds: [["Antisocial", "desprecio y violación de los derechos de los demás"], ["Límite", "relaciones, imagen de sí mismo y emociones inestables; impulsividad"], ["Histriónica", "emoción excesiva y búsqueda de atención"], ["Narcisista", "grandiosidad, necesidad de admiración, falta de empatía"]] },
  { key: 'C', name: "Grupo C", kind: 'anxious or fearful', pds: [["Evitativa", "inhibición social, sentimientos de ineptitud, miedo a la crítica"], ["Dependiente", "una necesidad excesiva de que lo cuiden"], ['Obsessive-compulsive', "preocupación por el orden, el perfeccionismo y el control"]] },
];
export const PDS = CLUSTERS.flatMap((c, i) => c.pds.map(([name, text]) => ({ name, text, c: i })));   // 10
export const PD_RUN = RUN.clusters / PDS.length;
export const pdAt = s => { const c = clk(s, 'clusters') % RUN.clusters, k = Math.floor(c / PD_RUN); return { k, u: (c - k * PD_RUN) / PD_RUN }; };

// ---------- 5.5 a person-centered exchange: the client speaks, the therapist reflects it back ----------
export const TALK = { n: 6 };                            // words in flight each way
export const talkStep = u => u < 0.45 ? "el cliente habla" : u < 0.9 ? "el terapeuta se lo refleja" : "el cliente lo escucha, aceptado";

// ---------- 5.5 Ellis's ABC, disputed (an illustrative example) ----------
export const ABC = {
  A: "reprueba un examen corto",
  B0: "Debo hacer bien todo, o soy un fracaso",
  B1: "Me gustaría que me fuera bien; un examen corto no me hace un fracaso",
  C0: "desesperanzada; deja de estudiar",
  C1: "decepcionada; cambia su forma de estudiar",
};
export const abcU = u => ({ a: smooth(0.02, 0.1, u), b: smooth(0.1, 0.2, u), c: smooth(0.2, 0.32, u), d: smooth(0.42, 0.58, u), e: smooth(0.6, 0.72, u), out: smooth(0.92, 1, u) });

// ---------- 5.5 does therapy work? Smith & Glass (1977), 375 controlled studies ----------
export const SG = { d: 0.68, studies: 375, year: 1977 };
export const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
// the standard normal CDF (Abramowitz & Stegun 7.1.26 for erf, error under 1.5e-7)
export const cdf = x => { const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * z), y = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); return 0.5 * (1 + Math.sign(x) * y); };
export const SG_PCT = Math.round(100 * cdf(SG.d));     // 75: the average treated client beats this share of the untreated
export const shiftAt = u => SG.d * smooth(0.08, 0.5, u) * (1 - smooth(0.88, 1, u));
