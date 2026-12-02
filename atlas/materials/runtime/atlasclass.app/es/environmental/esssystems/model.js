// Systems and sustainability: every number the pages quote and the figure draws. Pure functions; each scene reads one
// clock through U(s, key), a 0 … 1 phase that closes on the scene's run, so every motion loops without a jump.
// Worked examples are hypothetical unless a source is named, and the pages say so.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => { const t = Math.abs(x).toFixed(n); return (x < 0 && +t !== 0 ? '−' : '') + t; };
export const r0 = x => Math.round(x).toString();
export const k = x => Math.round(x).toLocaleString('en-US');

export const RUN = { evs: 16, kinds: 12, flows: 12, feedback: 12, tip: 20, models: 16, capital: 16, pillars: 17, footprint: 12, bounds: 18, doughnut: 21 };
export const STILL = { evs: 3, kinds: 3, flows: 4, feedback: 2, tip: 7, models: 12, capital: 12, pillars: 7.5, footprint: 10, bounds: 15, doughnut: 6 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

// ---------- 1.1 perspectives: environmental value systems on one spectrum ----------
// pos: where each sits from ecocentric (0) to technocentric (1)
export const EVS = [
  { key: 'deep', name: "Ecologistas profundos", pos: 0.08, view: "la naturaleza tiene valor en sí misma; los humanos no tienen derecho a reducir su riqueza" },
  { key: 'soft', name: "Ecologistas blandos de autosuficiencia", pos: 0.32, view: "comunidades pequeñas, locales y sostenibles, cercanas a la tierra" },
  { key: 'managers', name: "Gestores ambientales", pos: 0.66, view: "el crecimiento puede continuar si el ambiente se gestiona con leyes y políticas" },
  { key: 'cornucopians', name: "Cornucopianos", pos: 0.92, view: "el ingenio humano y los mercados siempre encontrarán nuevos recursos" },
];
export const BANDS = [['ecocentric', 0, 0.42], ['anthropocentric', 0.42, 0.78], ['technocentric', 0.78, 1]];
export const evsAt = u => sweep(u, 0.04, 0.96);
export const nearestEvs = p => EVS.reduce((a, b) => (Math.abs(b.pos - p) < Math.abs(a.pos - p) ? b : a));
export const bandAt = p => BANDS.find(([, a, b]) => p >= a && p <= b)[0];

// ---------- 1.2 kinds of system ----------
export const KINDS = [
  { key: 'open', name: "Sistema abierto", energy: true, matter: true, eg: "un lago, un bosque, una ciudad" },
  { key: 'closed', name: "Sistema cerrado", energy: true, matter: false, eg: "la Tierra, casi; un terrario sellado" },
  { key: 'isolated', name: "Sistema aislado", energy: false, matter: false, eg: "ninguno en la naturaleza; el universo en su conjunto" },
];

// ---------- 1.2 storages and flows: a lake's water budget (hypothetical), thousand m³ a day ----------
export const LAKE = { V: 2000, river: 12, rain: 3, outflow: 10, evap: 5, amp: 2.5 };
LAKE.inputs = LAKE.river + LAKE.rain; LAKE.outputs = LAKE.outflow + LAKE.evap;
LAKE.residence = LAKE.V / LAKE.outputs;                                    // days
export const DRY = { rain: 1, days: 30 };
DRY.net = LAKE.river + DRY.rain - LAKE.outputs; DRY.change = DRY.net * DRY.days;
// rain rises and falls through the year about its mean, so the stock swings about a steady state
export const rainAt = u => LAKE.rain + LAKE.amp * Math.sin(2 * Math.PI * u);
export const netAt = u => rainAt(u) + LAKE.river - LAKE.outputs;
// the stock: the integral of the net flow over the year (365 days a run), in thousand m³
LAKE.swing = LAKE.amp * 365 / (2 * Math.PI);
export const storeAt = u => LAKE.V - LAKE.swing * Math.cos(2 * Math.PI * u);

// ---------- 1.2 feedback: a change fed back round a loop, n times ----------
export const LOOP = { d0: 8, neg: -0.5, pos: 1.5, n: 5 };
export const loopSeries = g => Array.from({ length: LOOP.n + 1 }, (_, i) => LOOP.d0 * g ** i);
// the ball in a bowl (negative) and on a hill (positive), as a fraction of the run
export const bowlX = u => 1.6 * Math.exp(-4.2 * u) * Math.cos(2 * Math.PI * 3 * u);
export const hillX = u => 0.1 * Math.exp(3 * smooth(0.05, 0.8, u));
export const loopAt = u => Math.min(LOOP.n, Math.floor(u * (LOOP.n + 1)));

// ---------- 1.2 tipping points: a lake with two stable states ----------
// a landscape V(x) = x⁴/4 − x²/2 − p·x; x < 0 the clear state, x > 0 the turbid one. p is the push of the nutrient
// load. Each valley vanishes when |p| passes P_C = 2/(3√3): the tipping point.
export const P_C = 2 / (3 * Math.sqrt(3));
export const TIP = { pmax: 0.6, L0: 50, Lk: 75 };                          // load = L0 + Lk·p (arbitrary units)
export const loadOf = p => TIP.L0 + TIP.Lk * p;
TIP.up = loadOf(P_C); TIP.down = loadOf(-P_C);
export const pAt = u => TIP.pmax * Math.sin(2 * Math.PI * u);
export const land = (x, p) => x ** 4 / 4 - x ** 2 / 2 - p * x;
// the valley's floor: Newton on x³ − x − p = 0 from the side the ball is on
export const valley = (p, side) => { let x = side; for (let i = 0; i < 40; i++) x -= (x ** 3 - x - p) / (3 * x * x - 1); return x; };
const U1 = Math.asin(P_C / TIP.pmax) / (2 * Math.PI), U2 = 0.5 + U1;
export const TIP_U = [U1, U2];
const ROLL = 0.035;   // how long the jump from one valley to the other takes, as a fraction of the run
export const ballAt = u => {
  const p = pAt(u);
  if (u >= U1 && u < U1 + ROLL) { const t = smooth(0, 1, (u - U1) / ROLL); return { x: (1 - t) * (1 / Math.sqrt(3)) * -1 + t * valley(p, 1), turbid: t > 0.5, p }; }
  if (u >= U2 && u < U2 + ROLL) { const t = smooth(0, 1, (u - U2) / ROLL); return { x: (1 - t) / Math.sqrt(3) + t * valley(p, -1), turbid: t < 0.5, p }; }
  const turbid = u >= U1 && u < U2;
  return { x: valley(p, turbid ? 1 : -1), turbid, p };
};

// ---------- 1.2 models: a logistic model of deer on an island against counts (hypothetical) ----------
export const DEER = { K: 500, N0: 20, r: 0.5, years: 16 };
export const logistic = t => DEER.K / (1 + (DEER.K - DEER.N0) / DEER.N0 * Math.exp(-DEER.r * t));
// the counts: the model times a fixed scatter, then rounded (a real count never sits on the curve)
const SCATTER = [0, 0.12, -0.08, 0.15, -0.1, 0.06, 0.09, -0.07, 0.04, -0.05, 0.03, 0.05, -0.04, 0.02, -0.03, 0.04, -0.02];
export const COUNTS = SCATTER.map((e, t) => [t, Math.round(logistic(t) * (1 + e))]);
export const yearAt = u => DEER.years * smooth(0.04, 0.9, u);
DEER.t6 = logistic(6); DEER.half = Math.log((DEER.K - DEER.N0) / DEER.N0) / DEER.r;   // year the model reaches K/2

// ---------- 1.3 natural capital and natural income: a managed forest (hypothetical) ----------
export const FOREST = { S0: 10000, g: 0.03, years: 20, low: 300, high: 450, per: 250 };   // m³, per year, years, m³/yr, m³ a tree drawn
FOREST.income = FOREST.S0 * FOREST.g;
export const stockAfter = (h, n) => { let s = FOREST.S0; for (let i = 0; i < n; i++) s = Math.max(s * (1 + FOREST.g) - h, 0); return s; };
export const stockAt = (h, t) => FOREST.S0 * (1 + FOREST.g) ** t - h * ((1 + FOREST.g) ** t - 1) / FOREST.g;   // the same, in closed form
FOREST.end = stockAt(FOREST.high, FOREST.years);
export const forestYear = u => FOREST.years * smooth(0.05, 0.85, u);

// ---------- 1.3 three pillars, and the 17 Sustainable Development Goals (UN, 2015, for 2030) ----------
export const PILLARS = [['environmental', "ecosistemas que se mantienen sanos, recursos usados dentro de su ritmo de renovación"], ['social', "necesidades de las personas satisfechas con justicia: salud, educación, voz"], ['economic', "medios de vida y prosperidad que perduran"]];
export const SDGS = ["Fin de la pobreza", "Hambre cero", "Salud y bienestar", "Educación de calidad", "Igualdad de género", "Agua limpia y saneamiento", "Energía asequible y no contaminante", "Trabajo decente y crecimiento económico", "Industria, innovación e infraestructura", "Reducción de las desigualdades", "Ciudades y comunidades sostenibles", "Producción y consumo responsables", "Acción por el clima", "Vida submarina", "Vida de ecosistemas terrestres", "Paz, justicia e instituciones sólidas", "Alianzas para lograr los objetivos"];
export const sdgAt = u => Math.min(16, Math.floor(u * 17));
export const pillarAt = u => sweep(u, 1, 0.35);    // the environmental pillar's height, as a fraction

// ---------- 1.3 ecological footprint against biocapacity, gha a person ----------
// The world (Global Footprint Network, rounded): footprint about 2.6 gha a person against a biocapacity of 1.5.
export const WORLD = { per: 2.6, bio: 1.5 };
WORLD.earths = WORLD.per / WORLD.bio;
// a hypothetical country
export const LAND = { pop: 10, bio: 2.0, parts: [['carbon', 3.0], ['cropland', 1.2], ["productos forestales", 0.4], ['grazing', 0.2], ['fishing', 0.1], ["suelo urbanizado", 0.1]] };   // million people; gha a person
LAND.per = LAND.parts.reduce((a, [, v]) => a + v, 0);
LAND.deficit = LAND.per - LAND.bio; LAND.total = LAND.deficit * LAND.pop; LAND.earths = LAND.per / WORLD.bio;
export const stackAt = u => LAND.parts.length * smooth(0.05, 0.7, u);

// ---------- 1.3 planetary boundaries (Richardson et al., 2023), drawn schematically ----------
// v: the control variable's distance from its boundary, as a multiple of it (1 = at the boundary); rough, for drawing
export const BOUNDS = [
  ["Cambio climático", 1.6], ["Integridad de la biosfera", 2.6], ["Cambio en el uso del suelo", 1.5], ["Cambio en el agua dulce", 1.5],
  ["Flujos biogeoquímicos (N, P)", 2.6], ["Acidificación del océano", 0.96], ["Carga de aerosoles atmosféricos", 0.7], ["Agotamiento del ozono estratosférico", 0.4], ["Nuevas entidades", 2.6],
];
export const CROSSED = BOUNDS.filter(([, v]) => v > 1).length;
export const boundAt = u => Math.min(BOUNDS.length - 1, Math.floor(u * BOUNDS.length));

// ---------- 1.3 doughnut economics (Raworth, 2017), drawn schematically ----------
export const SOCIAL = ['food', 'health', 'education', "ingresos y trabajo", "paz y justicia", "voz política", "equidad social", "igualdad de género", 'housing', 'networks', 'energy', 'water'];
export const ECOLOGICAL = ["cambio climático", "acidificación de los océanos", "contaminación química", "carga de nitrógeno y fósforo", "extracciones de agua dulce", "conversión de suelo", "pérdida de biodiversidad", "contaminación del aire", "disminución de la capa de ozono"];
// how far short (0 … 1 of the way to the center) or over (as a multiple of the ring's width) each is, schematic
export const SHORT = [0.25, 0.3, 0.2, 0.45, 0.35, 0.5, 0.3, 0.4, 0.3, 0.35, 0.2, 0.15];
export const OVER = [1.0, 0.1, 0.9, 1.0, 0.3, 0.5, 1.0, 0.2, 0];
export const growAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.88, 0.98, u));
export const ringAt = u => Math.min(20, Math.floor(u * 21));          // which of the 21 dimensions is lit
