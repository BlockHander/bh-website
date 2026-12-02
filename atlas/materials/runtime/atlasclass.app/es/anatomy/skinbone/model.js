// Skin, bones and joints: every number the pages quote and the figure draws. Anatomy is the textbook's (OpenStax
// Anatomy and Physiology 2e, ch. 5–9): the layers of the skin, 206 bones (80 axial, 126 appendicular), the joint
// classes, the rule of nines. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { longbone: 20, skin: 16, burns: 24, osteon: 12, remodel: 16, skeleton: 12, joints: 8 };
export const STILL = { longbone: 3, skin: 6, burns: 9, osteon: 4, remodel: 5, skeleton: 2, joints: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- a long bone, its parts lit one by one ----------
export const BONE = [
  { key: 'diaphysis', name: "Diáfisis", does: "el cuerpo del hueso: un tubo de hueso compacto alrededor de la cavidad medular" },
  { key: 'epiphysis', name: "Epífisis", does: "los dos extremos: hueso esponjoso dentro de una capa delgada de hueso compacto" },
  { key: 'plate', name: "Cartílagos epifisarios", does: "cartílago hialino donde el hueso crece a lo largo; una línea cuando termina el crecimiento" },
  { key: 'cavity', name: "Cavidad medular", does: "el hueco de la diáfisis, lleno de médula amarilla (grasa) en los adultos" },
  { key: 'cartilage', name: "Cartílago articular", does: "cartílago hialino que cubre los extremos donde se encuentran con otros huesos" },
  { key: 'periosteum', name: "Periostio", does: "la membrana resistente que cubre el exterior, con los vasos y los nervios" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "Estrato córneo", is: "células muertas y aplanadas llenas de queratina, que se desprenden de la superficie" },
  { key: 'lucidum', name: "Estrato lúcido", is: "una capa transparente, solo en la piel gruesa de las palmas y las plantas" },
  { key: 'granulosum', name: "Estrato granuloso", is: "células que se aplanan y se llenan de queratina; mueren aquí" },
  { key: 'spinosum', name: "Estrato espinoso", is: "células unidas por desmosomas (“espinosas”); células dendríticas para la inmunidad" },
  { key: 'basale', name: "Estrato basal", is: "una hilera de células madre en división, con melanocitos y células de Merkel" },
];
export const LAYERS = [
  { key: 'epidermis', name: "Epidermis", is: "epitelio plano estratificado queratinizado, sin vasos sanguíneos" },
  { key: 'dermis', name: "Dermis", is: "tejido conectivo: fibras de colágeno y elásticas, vasos, nervios, glándulas, folículos" },
  { key: 'hypodermis', name: "Hipodermis", is: "debajo de la piel propiamente dicha: grasa y tejido conectivo laxo que la fija" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "Cabeza y cuello", pc: 9 },
  { key: 'armR', name: "Brazo derecho", pc: 9 },
  { key: 'armL', name: "Brazo izquierdo", pc: 9 },
  { key: 'front', name: "Frente del tronco", pc: 18 },
  { key: 'back', name: "Espalda del tronco", pc: 18 },
  { key: 'legR', name: "Pierna derecha", pc: 18 },
  { key: 'legL', name: "Pierna izquierda", pc: 18 },
  { key: 'perineum', name: "Periné", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "De primer grado (superficial)", reaches: "solo la epidermis: roja, dolorosa, sin ampollas (una quemadura de sol)" },
  { name: "De segundo grado (espesor parcial)", reaches: "la epidermis y parte de la dermis: ampollas, muy dolorosa" },
  { name: "De tercer grado (espesor total)", reaches: "atraviesa la dermis: blanca o carbonizada, poco dolor (terminaciones nerviosas destruidas)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "Osteoblastos", does: "forman hueso: depositan la matriz que luego se calcifica" },
  { key: 'osteocyte', name: "Osteocitos", does: "células óseas maduras en lagunas; mantienen la matriz y detectan la tensión" },
  { key: 'osteoclast', name: "Osteoclastos", does: "grandes y multinucleados; disuelven el hueso (resorción)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "superficie ósea en reposo" : u < 0.45 ? "el osteoclasto reabsorbe hueso: se libera calcio a la sangre" : u < 0.5 ? "el osteoclasto se va" : u < 0.95 ? "los osteoblastos depositan matriz nueva" : "el hueco se rellena";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["huesecillos del oído", 6], ['hyoid', 1], ["columna vertebral", 26], ["caja torácica (costillas y esternón)", 25]];
export const APPEND = [["cinturones escapulares", 4], ["miembros superiores", 60], ["cinturón pélvico", 2], ["miembros inferiores", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "Fibrosas", bound: "tejido conectivo denso, sin cavidad", moves: "casi inmóviles (sinartrosis)", ex: "suturas del cráneo" },
  { name: "Cartilaginosas", bound: "cartílago, sin cavidad", moves: "ligeramente móviles (anfiartrosis)", ex: "discos intervertebrales, sínfisis del pubis" },
  { name: "Sinoviales", bound: "una cavidad articular llena de líquido dentro de una cápsula", moves: "de movimiento libre (diartrosis)", ex: "rodilla, hombro, codo" },
];
export const SYNOVIAL = [['hinge', "un eje", "codo, rodilla"], ['pivot', "rotación alrededor de un eje", "atlas sobre axis (negar con la cabeza)"], ['ball-and-socket', "todos los ejes", "hombro, cadera"],
  ['condyloid', "dos ejes", "muñeca (radiocarpiana)"], ['saddle', "dos ejes", "base del pulgar"], ['plane', 'gliding', "entre los huesos del carpo"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
