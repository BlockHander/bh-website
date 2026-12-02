// Muscles and movement: every number the pages quote and the figure draws. Structure and mechanism are the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 10–11): the three muscle tissues, the muscle-to-sarcomere hierarchy, the
// sliding filament and cross-bridge cycle, twitch, summation and tetanus, the energy systems and the three lever
// classes. The twitch and tension traces and the energy curves are illustrations of the textbook pattern, and the
// text says so; the forearm lever's lengths and load are hypothetical. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { types: 12, hierarchy: 20, sarcomere: 8, crossbridge: 10, twitch: 16, energy: 16, lever: 8 };
export const STILL = { types: 1, hierarchy: 14, sarcomere: 4, crossbridge: 4, twitch: 15, energy: 12, lever: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the three muscle tissues; each squeezes on its own period (seconds), dividing RUN.types ----------
export const TYPES = [
  { key: 'skeletal', name: "Esquelético", cells: "largo, cilíndrico, con muchos núcleos, estriado", control: 'voluntary', where: "unido a los huesos", p: 2 },
  { key: 'cardiac', name: "Cardiaco", cells: "corto, ramificado, con un núcleo, estriado, unido por discos intercalares", control: 'involuntary', where: "la pared del corazón", p: 1 },
  { key: 'smooth', name: "Liso", cells: "en forma de huso, con un núcleo, no estriado", control: 'involuntary', where: "paredes de los órganos huecos y de los vasos", p: 6 },
];
export const MUSCLES = 600;                              // the body has over 600 skeletal muscles

// ---------- from the muscle to the sarcomere ----------
export const LEVELS = [
  { key: 'muscle', name: "Músculo", is: "el órgano, envuelto en epimisio, que se adelgaza hacia los tendones" },
  { key: 'fascicle', name: "Fascículo", is: "un haz de fibras envuelto en perimisio" },
  { key: 'fiber', name: "Fibra muscular", is: "una célula, envuelta en endomisio: larga, con muchos núcleos" },
  { key: 'myofibril', name: "Miofibrilla", is: "una cadena de sarcómeros; cientos o miles llenan cada fibra" },
  { key: 'sarcomere', name: "Sarcómero", is: "la unidad de contracción, de un disco Z al siguiente" },
];

// ---------- the sliding filament: positions in the figure's units (half-sarcomere geometry) ----------
// thick filaments (myosin) fixed in the center; thin filaments (actin) anchored on the Z discs slide toward the center
export const SARC = { thick: 1.6, thin: 1.0, rest: 2.4, short: 1.8 };   // illustrative lengths, in the figure's units
export const lenAt = u => SARC.rest - (SARC.rest - SARC.short) * Math.sin(Math.PI * u) ** 2;
export const bands = L => ({ A: SARC.thick, I: Math.max(L - SARC.thick, 0), H: Math.max(L - 2 * SARC.thin, 0) });

// ---------- the cross-bridge cycle, in order ----------
export const STEPS = [
  { key: 'calcium', say: "el Ca²⁺ se une a la troponina; la tropomiosina deja libres los sitios de unión en la actina" },
  { key: 'attach', say: "la cabeza de miosina energizada se une a la actina: un puente cruzado" },
  { key: 'stroke', say: "golpe de fuerza: la cabeza gira y tira de la actina hacia el centro; salen el ADP y el fosfato" },
  { key: 'detach', say: "el ATP se une a la cabeza y esta suelta la actina" },
  { key: 'cock', say: "el ATP se divide en ADP y fosfato: la cabeza se arma de nuevo para el siguiente golpe" },
];
export const STEP = 1 / STEPS.length;
export const stepAt = u => Math.min(Math.floor(u / STEP), STEPS.length - 1);

// ---------- twitch, summation, tetanus (an illustrative trace over 1 s) ----------
// one twitch: latent period, contraction, relaxation. Tension saturates as twitches overlap.
export const TW = { latent: 0.01, tau: 0.04 };
export const twitch = t => { const x = (t - TW.latent) / TW.tau; return x > 0 ? x * Math.exp(1 - x) : 0; };
export const STIM = [0.05, 0.27, 0.46, 0.52, 0.58, ...Array.from({ length: 14 }, (_, i) => 0.7 + 0.018 * i)];
const sat = S => 1.6 * S / (S + 0.6);
export const tensionAt = t => sat(STIM.reduce((a, s) => a + twitch(t - s), 0)) / sat(1);
export const phaseAt = t => t < 0.42 ? "sacudidas sencillas: cada una se relaja antes de la siguiente" : t < 0.66 ? "sumación de ondas: un estímulo antes de que termine la relajación se suma" : "tétanos: estímulos tan rápidos que la tensión se mantiene constante";

// ---------- energy for contraction: which source supplies ATP over two minutes of hard work (illustrative) ----------
export const SPAN = 120;                                 // seconds on the graph
export const SOURCES = [
  { key: 'atp', name: "ATP almacenado", lasts: "unos segundos", f: t => Math.exp(-t / 2) },
  { key: 'cp', name: "Fosfato de creatina", lasts: "cerca de 10 a 15 segundos", f: t => (t / 4) * Math.exp(1 - t / 4) },
  { key: 'glyco', name: "Glucólisis anaerobia", lasts: "hasta uno o dos minutos; produce lactato", f: t => (t / 30) ** 2 * Math.exp(2 * (1 - t / 30)) * 0.85 },
  { key: 'aero', name: "Respiración aerobia", lasts: "mientras duren el oxígeno y el combustible", f: t => 1 / (1 + Math.exp(-(t - 70) / 12)) },
];
export const ATP_PER_GLUCOSE = { anaerobic: 2, aerobic: "30 a 32" };

// ---------- the forearm as a lever (third class): hypothetical lengths and load ----------
export const ARM = { effort: 4, load: 32, kg: 5, g: 9.8 };   // cm from the elbow; kilograms in the hand
export const LOAD_N = ARM.kg * ARM.g;
export const EFFORT_N = LOAD_N * ARM.load / ARM.effort;
export const MA = ARM.effort / ARM.load;
export const LEVERS = [
  { cls: 'First class', order: "el punto de apoyo entre el esfuerzo y la carga", ex: "la cabeza que asiente sobre el atlas" },
  { cls: 'Second class', order: "la carga entre el punto de apoyo y el esfuerzo", ex: "ponerse de puntas: la parte delantera del pie es el punto de apoyo" },
  { cls: 'Third class', order: "el esfuerzo entre el punto de apoyo y la carga", ex: "el bíceps que flexiona el codo; la más común en el cuerpo" },
];
export const ANGLE = [10, 110];                         // degrees of elbow flexion the forearm swings through
export const angleAt = u => ANGLE[0] + (ANGLE[1] - ANGLE[0]) * Math.sin(Math.PI * u) ** 2;
