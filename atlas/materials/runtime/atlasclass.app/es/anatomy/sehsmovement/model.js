// Movement and levers: every number the pages quote and the figure draws. Anatomical terms are the standard ones
// (OpenStax Anatomy and Physiology 2e, ch. 1 and 9); levers are moments about a fulcrum. The stature distribution, the
// limb lengths and loads of the neck, calf-raise and biceps-curl levers are hypothetical, and the text says so; the
// saddle-height rule (0.883 × inseam) is a coaching rule of thumb. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { position: 16, planes: 15, flex: 16, abduct: 16, other: 15, squat: 8, anthro: 12, classes: 15, ma: 12, neck: 8, calf: 8, curl: 8 };
export const STILL = { position: 2, planes: 2, flex: 2, abduct: 2, other: 2.5, squat: 4, anthro: 3, classes: 1, ma: 3, neck: 2, calf: 2, curl: 2.6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const swing = u => Math.sin(Math.PI * u) ** 2;                     // 0 → 1 → 0 over one stretch: out and back
export const G = 9.8;
export const rad = d => d * Math.PI / 180;
const wave = (u, [lo, hi]) => { const v = Math.sin(2 * Math.PI * u); return v > 0 ? hi * v : -lo * v; };   // 0 → hi → 0 → lo → 0

// ---------- anatomical position and directional terms ----------
export const DIRS = [
  { key: 'supinf', pair: ["Superior", "Inferior"], is: "hacia la cabeza / hacia los pies", ex: "la cabeza es superior respecto al pecho" },
  { key: 'antpost', pair: ["Anterior", "Posterior"], is: "hacia el frente / hacia la espalda", ex: "el esternón es anterior a la columna" },
  { key: 'medlat', pair: ["Medial", "Lateral"], is: "hacia la línea media / lejos de la línea media", ex: "el dedo gordo del pie es medial respecto al dedo pequeño" },
  { key: 'proxdist', pair: ["Proximal", "Distal"], is: "más cerca de / más lejos de la unión de la extremidad con el tronco", ex: "el codo es proximal a la muñeca" },
];
export const MORE_DIRS = [["Superficial / profundo", "más cerca de / más lejos de la superficie del cuerpo"], ["Dorsal / ventral", "la espalda / el frente (de la mano: dorso; del pie: el empeine)"], ["Plantar / palmar", "la planta del pie / la palma de la mano"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "Plano sagital", divides: "izquierda y derecha", axis: "eje mediolateral (frontal)", moves: "flexión y extensión, dorsiflexión y flexión plantar", ex: "correr, una voltereta hacia adelante, un curl de bíceps" },
  { key: 'frontal', name: "Plano frontal (coronal)", divides: "frente y atrás", axis: "eje anteroposterior (sagital)", moves: "abducción y aducción, flexión lateral, inversión y eversión", ex: "una rueda de carro, un salto de tijera" },
  { key: 'transverse', name: "Plano transversal (horizontal)", divides: "superior e inferior", axis: "eje longitudinal (vertical)", moves: "rotación, pronación y supinación, abducción y aducción horizontales", ex: "un giro de disco, un swing de golf, una pirueta" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "Flexión y extensión del hombro", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "Flexión y extensión del codo", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "Flexión y extensión de la rodilla", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "Dorsiflexión y flexión plantar", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "Flexión", is: "disminuir el ángulo de una articulación (doblar), en el plano sagital" },
  { name: "Extensión", is: "aumentar el ángulo de una articulación (enderezar); la hiperextensión va más allá de la posición anatómica" },
  { name: "Abducción", is: "alejar una extremidad de la línea media, en el plano frontal" },
  { name: "Aducción", is: "mover una extremidad hacia la línea media" },
  { name: "Rotación", is: "girar sobre el eje longitudinal de un segmento: medial (hacia adentro) o lateral (hacia afuera)" },
  { name: "Circunducción", is: "mover el extremo de una extremidad en círculo, combinando flexión, abducción, extensión y aducción; la extremidad traza un cono" },
  { name: "Dorsiflexión", is: "acercar el empeine a la espinilla" },
  { name: "Flexión plantar", is: "apuntar el pie lejos de la espinilla, como al ponerse de puntas" },
];
export const FRONTAL = [
  { key: 'armab', name: "Abducción y aducción del hombro", range: [0, 160] },
  { key: 'legab', name: "Abducción y aducción de la cadera", range: [0, 45] },
  { key: 'neckrot', name: "Rotación de la cabeza (en el cuello)", range: [-70, 70] },
  { key: 'circum', name: "Circunducción del hombro", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "Pronación y supinación", is: "girar el antebrazo para que la palma mire hacia abajo (pronación) o hacia arriba (supinación); el radio se cruza sobre el cúbito", range: [0, 180] },
  { key: 'inv', name: "Inversión y eversión", is: "girar la planta del pie hacia adentro (inversión) o hacia afuera (eversión)", range: [-25, 15] },
  { key: 'elev', name: "Elevación y depresión", is: "subir (encoger los hombros) y bajar el cinturón escapular", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "flexión plantar" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "rotación a la izquierda" : "rotación a la derecha" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["Flexión lateral", "inclinar el tronco o el cuello hacia un lado"], ["Abducción / aducción horizontal", "mover el brazo levantado hacia atrás / hacia adelante en el plano transversal"], ["Protracción / retracción", "mover el cinturón escapular hacia adelante / hacia atrás"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "Cadera", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "glúteo mayor, isquiotibiales (excéntrico al bajar, concéntrico al subir)" },
  { joint: "Rodilla", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "cuádriceps (excéntrico al bajar, concéntrico al subir)" },
  { joint: "Tobillo", down: 'dorsiflexion', up: "flexión plantar", plane: 'sagittal', agonist: "gastrocnemio y sóleo (excéntrico al bajar, concéntrico al subir)" },
];

// ---------- HL: anthropometry (a hypothetical stature distribution) ----------
export const STAT = { mean: 170, sd: 9 };                                 // cm
export const Z = { 5: -1.645, 25: -0.674, 50: 0, 75: 0.674, 95: 1.645 };
export const PCTS = [5, 25, 50, 75, 95];
export const statureAt = p => STAT.mean + Z[p] * STAT.sd;
export const SEAT = { inseam: 80, k: 0.883 };
export const SEAT_CM = SEAT.inseam * SEAT.k;

// ---------- levers ----------
export const CLASSES = [
  { key: 'first', name: "De primer grado", order: "el punto de apoyo entre el esfuerzo y la carga", body: "cabecear en la articulación atlantooccipital; el tríceps extendiendo el codo", other: "un subibaja, unas tijeras" },
  { key: 'second', name: "De segundo grado", order: "la carga entre el punto de apoyo y el esfuerzo", body: "ponerse de puntillas (flexión plantar)", other: "una carretilla, un cascanueces" },
  { key: 'third', name: "De tercer grado", order: "el esfuerzo entre el punto de apoyo y la carga", body: "el bíceps flexionando el codo; la mayoría de las articulaciones del cuerpo", other: "una caña de pescar, un palo de hockey" },
];
export const MNEMONIC = "FRE 123: el Fulcro (punto de apoyo), la Resistencia o el Esfuerzo en medio dan una palanca de primer, segundo o tercer género";
// the sliding-fulcrum beam: load at one end, effort at the other
export const BEAM = { len: 12, load: 100, cm: 10 };                       // figure units; N; cm per unit
export const maAt = fx => (BEAM.len - fx) / fx;                           // effort arm / load arm
export const effortAt = fx => BEAM.load / maAt(fx);
export const fulcrumAt = u => 2 + 8 * swing(u);
// first class: the head on the neck (hypothetical)
export const NECK = { kg: 5, load: 2, effort: 4 };                         // kg; cm from the joint
export const NECK_W = NECK.kg * G, NECK_E = NECK_W * NECK.load / NECK.effort, NECK_MA = NECK.effort / NECK.load;
// second class: a calf raise on one foot (hypothetical)
export const CALF = { kg: 70, load: 12, effort: 17 };                      // cm from the ball of the foot
export const CALF_W = CALF.kg * G, CALF_E = CALF_W * CALF.load / CALF.effort, CALF_MA = CALF.effort / CALF.load;
// third class: a biceps curl (hypothetical)
export const CURL = { kg: 8, load: 35, effort: 4 };                        // cm from the elbow
export const CURL_W = CURL.kg * G, CURL_E = CURL_W * CURL.load / CURL.effort, CURL_MA = CURL.effort / CURL.load, CURL_SPEED = CURL.load / CURL.effort;
export const CURL_ANG = [10, 120];
export const curlAt = u => CURL_ANG[0] + (CURL_ANG[1] - CURL_ANG[0]) * swing(u);
