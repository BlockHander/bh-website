// Motor learning: every number the pages quote and the figure draws. The theory is the textbook's (skill and ability,
// classification continua, the information processing model, Hick's law, the multi-store model of memory, Fitts and
// Posner's stages, practice, transfer, feedback, learning curves, Nideffer's attentional styles). Hick's constants,
// scatter sizes, practice plans and curves are hypothetical or illustrative, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { ability: 16, classify: 24, ipm: 8, hick: 16, memory: 12, stages: 18, practice: 16, transfer: 12, feedback: 8, curves: 20, selective: 8, nideffer: 16 };
export const STILL = { ability: 1, classify: 2.6, ipm: 3, hick: 13, memory: 5, stages: 9, practice: 9, transfer: 9, feedback: 6, curves: 3, selective: 4, nideffer: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- skill and ability ----------
export const ABILITIES = ["Coordinación", "Balanza", "Tiempo de reacción", "Potencia", "Rapidez", "Flexibilidad", "Destreza manual", "Fuerza"];
export const SKILLS = [
  { name: "Saque de tenis", uses: [0, 1, 3, 5] },
  { name: "Parada de manos", uses: [1, 5, 7] },
  { name: "Salida de velocidad", uses: [2, 3, 4] },
  { name: "Tiro con arco", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "Entorno", ends: ['open', 'closed'], is: "cuánto cambia el entorno mientras se realiza la destreza" },
  { key: 'org', name: "Continuidad", ends: ['discrete', 'continuous'], mid: 'serial', is: "con inicio y final claros, una cadena, o sin inicio ni final claros" },
  { key: 'mus', name: "Músculos", ends: ['gross', 'fine'], is: "grandes grupos musculares, o movimientos pequeños y precisos" },
  { key: 'pace', name: "Ritmo", ends: ["de ritmo externo", 'self-paced'], is: "quién controla el ritmo: el entorno o el ejecutante" },
];
export const CSKILLS = [
  { name: "Golpe en un intercambio de tenis", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "Putt de golf", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "Triple salto", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "Nado de crol", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "Regatear a un defensa", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "Lanzamiento de dardos", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "Entrada", is: "los sentidos captan la información: vista, oído, tacto, propiocepción" },
  { key: 'perception', name: "Percepción", is: "la atención selectiva filtra lo que importa; se reconoce comparándolo con la memoria" },
  { key: 'decision', name: "Toma de decisiones", is: "se elige una respuesta y se recupera su programa motor" },
  { key: 'output', name: "Salida", is: "el programa se envía a los músculos: el movimiento" },
  { key: 'feedback', name: "Retroalimentación", is: "la información sobre el movimiento regresa a la entrada" },
];

// ---------- reaction time and Hick's law: RT = a + b log2 N (hypothetical constants) ----------
export const HICK = { a: 0.18, b: 0.15 };                         // s, and s per bit
export const rt = N => HICK.a + HICK.b * Math.log2(N);
export const NS = [1, 2, 4, 8];
export const MOVE = 0.12;                                        // movement time in the example (s)
export const RULER = { d: 0.20, g: 9.81 }, RULER_T = Math.sqrt(2 * RULER.d / RULER.g);   // a ruler-drop test
export const NMAX = 8;
export const hickN = u => 1 + (NMAX - 1) * smooth(0.05, 0.85, u);   // the number of choices sweeps 1 → 8

// ---------- memory: the multi-store model ----------
export const STORES = [
  { key: 'sensory', name: "Almacén sensorial", holds: "todo lo que captan los sentidos", lasts: "menos de un segundo" },
  { key: 'stm', name: "Memoria a corto plazo", holds: "unos 7 ± 2 elementos", lasts: "unos 20–30 segundos si no se repasa" },
  { key: 'ltm', name: "Memoria a largo plazo", holds: "prácticamente ilimitada", lasts: "toda la vida: programas motores bien aprendidos" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "Cognitiva", sd: 6.0, is: "descubrir qué hacer: muchos errores, movimientos bruscos, necesita demostraciones y mucha retroalimentación" },
  { key: 'associative', name: "Asociativa", sd: 3.0, is: "practicar: menos errores y más pequeños; empieza a usar la retroalimentación intrínseca" },
  { key: 'autonomous', name: "Autónoma", sd: 1.2, is: "automática: consistente, fluida, con la atención libre para la táctica" },
];
export const DARTS = 12;
export const perfAt = n => 1 - Math.exp(-n / 25);                 // proportion of maximum performance after n sessions
export const SESSIONS = 100;
export const stageOf = n => n < 20 ? 0 : n < 60 ? 1 : 2;

// ---------- practice: massed against distributed (minutes) ----------
export const MASSED = { blocks: 1, work: 48, rest: 0 }, DIST = { blocks: 4, work: 12, rest: 4 };
export const total = p => p.blocks * p.work + (p.blocks - 1) * p.rest;
export const WORK_REST = DIST.work / DIST.rest;
export const PRACTICE = [
  { name: "Masiva", is: "práctica larga con poco o ningún descanso", when: "destrezas discretas y sencillas; ejecutantes en forma, motivados y con experiencia" },
  { name: "Distribuida", is: "práctica interrumpida por descansos u otra actividad", when: "destrezas continuas, complejas o agotadoras; principiantes" },
  { name: "Fija (ejercicio repetitivo)", is: "el mismo movimiento repetido en un entorno estable", when: "destrezas cerradas: un tiro libre, un swing de golf" },
  { name: "Variable", is: "la destreza practicada en condiciones cambiantes", when: "destrezas abiertas: pasar en una situación de juego; construye esquemas" },
  { name: "Todo", is: "la habilidad se practica toda de una vez", when: "destrezas continuas y rápidas que no se pueden dividir: una rueda de carro" },
  { name: "Por partes (y todo–parte–todo)", is: "subrutinas practicadas por separado y luego reunidas de nuevo", when: "destrezas seriales complejas con partes separables: un saque de tenis, un triple salto" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "Positivo", shift: 0.22, is: "aprender una destreza ayuda a otra: el juego de pies del bádminton al squash" },
  { key: 'zero', name: "Cero", shift: 0, is: "sin efecto: natación y tiro con arco" },
  { key: 'neg', name: "Negativo", shift: -0.15, is: "aprender una destreza estorba a otra: un golpe de muñeca de squash en una derecha de tenis" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "Intrínseca", is: "de los sentidos del propio ejecutante, p. ej., la sensación del putter (cinestesia)" },
  { name: "Extrínseca (aumentada)", is: "desde fuera: un entrenador, un video, un marcador" },
  { name: "Conocimiento de los resultados", is: "sobre el resultado: \"18 cm corto\"" },
  { name: "Conocimiento de la ejecución", is: "sobre el movimiento: «la cara estaba abierta en el impacto»" },
  { name: "Simultánea / final", is: "durante el movimiento / después de él" },
  { name: "Positiva / negativa", is: "lo que se hizo bien / lo que hay que corregir" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "Lineal", fn: t => t, is: "mejora constante: poco común en la práctica" },
  { key: 'neg', name: "Con aceleración negativa", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "mejoras rápidas al principio que luego se estabilizan: destrezas sencillas, aprendices rápidos" },
  { key: 'pos', name: "Con aceleración positiva", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "lenta al principio y luego rápida: destrezas complejas" },
  { key: 's', name: "En forma de S", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "lenta, rápida y luego se estabiliza" },
  { key: 'plateau', name: "Meseta", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "un tramo plano sin mejora, y luego se reanuda el progreso" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "la pelota", on: true }, { name: "la raqueta del sacador", on: true }, { name: "el lanzamiento de la pelota del sacador", on: true },
  { name: "el ruido del público", on: false }, { name: "el flash de una cámara", on: false }, { name: "el marcador", on: false }, { name: "un pájaro que pasa por encima", on: false }, { name: "el árbitro", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "Amplia externa", width: 'broad', dir: 'external', ex: "un base que lee toda la cancha en una transición" },
  { key: 'bi', name: "Amplia interna", width: 'broad', dir: 'internal', ex: "un entrenador o capitán que planea la táctica en el medio tiempo" },
  { key: 'ni', name: "Estrecha interna", width: 'narrow', dir: 'internal', ex: "un saltador de altura que ensaya la carrera de impulso y calma los nervios" },
  { key: 'ne', name: "Estrecha externa", width: 'narrow', dir: 'external', ex: "un bateador que sigue la pelota hasta el bate" },
];
