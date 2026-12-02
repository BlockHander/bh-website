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
  { key: 'supinf', pair: ["Superior", "Inferior"], is: "em direção à cabeça / em direção aos pés", ex: "a cabeça é superior ao tórax" },
  { key: 'antpost', pair: ["Anterior", "Posterior"], is: "em direção à frente / em direção às costas", ex: "o esterno é anterior à coluna" },
  { key: 'medlat', pair: ["Medial", "Lateral"], is: "em direção à linha média / afastando-se da linha média", ex: "o dedão do pé é medial em relação ao dedinho" },
  { key: 'proxdist', pair: ["Proximal", "Distal"], is: "mais perto / mais longe da inserção do membro no tronco", ex: "o cotovelo é proximal ao punho" },
];
export const MORE_DIRS = [["Superficial / profundo", "mais perto / mais longe da superfície do corpo"], ["Dorsal / ventral", "as costas / a frente (da mão: dorso; do pé: o peito do pé)"], ["Plantar / palmar", "a planta do pé / a palma da mão"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "Plano sagital", divides: "esquerda e direita", axis: "eixo mediolateral (frontal)", moves: "flexão e extensão, dorsiflexão e flexão plantar", ex: "correr, uma rolagem para a frente, uma rosca bíceps" },
  { key: 'frontal', name: "Plano frontal (coronal)", divides: "frente e trás", axis: "eixo anteroposterior (sagital)", moves: "abdução e adução, flexão lateral, inversão e eversão", ex: "uma estrela, um polichinelo" },
  { key: 'transverse', name: "Plano transverso (horizontal)", divides: "superior e inferior", axis: "eixo longitudinal (vertical)", moves: "rotação, pronação e supinação, abdução e adução horizontais", ex: "um giro de lançamento de disco, uma tacada de golfe, uma pirueta" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "Flexão e extensão do ombro", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "Flexão e extensão do cotovelo", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "Flexão e extensão do joelho", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "Dorsiflexão e flexão plantar", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "Flexão", is: "diminuir o ângulo em uma articulação (dobrar), no plano sagital" },
  { name: "Extensão", is: "aumentar o ângulo em uma articulação (esticar); a hiperextensão vai além da posição anatômica" },
  { name: "Abdução", is: "afastar um membro da linha média, no plano frontal" },
  { name: "Adução", is: "mover um membro em direção à linha média" },
  { name: "Rotação", is: "girar em torno do eixo longo de um segmento: medial (para dentro) ou lateral (para fora)" },
  { name: "Circundução", is: "mover a ponta de um membro em um círculo, combinando flexão, abdução, extensão e adução; o membro desenha um cone" },
  { name: "Dorsiflexão", is: "levar o peito do pé em direção à canela" },
  { name: "Flexão plantar", is: "apontar o pé para longe da canela, como ao ficar na ponta dos pés" },
];
export const FRONTAL = [
  { key: 'armab', name: "Abdução e adução do ombro", range: [0, 160] },
  { key: 'legab', name: "Abdução e adução do quadril", range: [0, 45] },
  { key: 'neckrot', name: "Rotação da cabeça (no pescoço)", range: [-70, 70] },
  { key: 'circum', name: "Circundução do ombro", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "Pronação e supinação", is: "girar o antebraço para que a palma fique para baixo (pronação) ou para cima (supinação); o rádio cruza sobre a ulna", range: [0, 180] },
  { key: 'inv', name: "Inversão e eversão", is: "virar a planta do pé para dentro (inversão) ou para fora (eversão)", range: [-25, 15] },
  { key: 'elev', name: "Elevação e depressão", is: "elevar (um encolher de ombros) e abaixar a cintura escapular", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "flexão plantar" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "rotação para a esquerda" : "rotação para a direita" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["Flexão lateral", "inclinar o tronco ou o pescoço para o lado"], ["Abdução / adução horizontal", "mover o braço elevado para trás / para a frente no plano transverso"], ["Protração / retração", "mover a cintura escapular para a frente / para trás"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "Quadril", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "glúteo máximo, isquiotibiais (excêntrico na descida, concêntrico na subida)" },
  { joint: "Joelho", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "quadríceps (excêntrico na descida, concêntrico na subida)" },
  { joint: "Tornozelo", down: 'dorsiflexion', up: "flexão plantar", plane: 'sagittal', agonist: "gastrocnêmio e sóleo (excêntrico na descida, concêntrico na subida)" },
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
  { key: 'first', name: "Primeira classe", order: "ponto de apoio entre o esforço e a carga", body: "acenar com a cabeça na articulação atlantoccipital; o tríceps estendendo o cotovelo", other: "uma gangorra, uma tesoura" },
  { key: 'second', name: "Segunda classe", order: "carga entre o ponto de apoio e o esforço", body: "subir na ponta dos pés (flexão plantar)", other: "um carrinho de mão, um quebra-nozes" },
  { key: 'third', name: "Terceira classe", order: "esforço entre o ponto de apoio e a carga", body: "o bíceps flexionando o cotovelo; a maioria das articulações do corpo", other: "uma vara de pescar, um taco de hóquei" },
];
export const MNEMONIC = "FLE 123: o Fulcro, a carga (Load) ou o Esforço (Effort) no meio faz uma alavanca de primeira, segunda ou terceira classe";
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
