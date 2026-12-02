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
  { key: 'diaphysis', name: 'Diaphysis', does: 'the shaft: a tube of compact bone around the medullary cavity' },
  { key: 'epiphysis', name: 'Epiphyses', does: 'the two ends: spongy bone inside a thin shell of compact bone' },
  { key: 'plate', name: 'Epiphyseal plates', does: 'hyaline cartilage where the bone grows in length; a line once growth stops' },
  { key: 'cavity', name: 'Medullary cavity', does: 'the hollow of the shaft, filled with yellow (fatty) marrow in adults' },
  { key: 'cartilage', name: 'Articular cartilage', does: 'hyaline cartilage capping the ends where they meet other bones' },
  { key: 'periosteum', name: 'Periosteum', does: 'the tough membrane over the outside, with the vessels and nerves' },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: 'Stratum corneum', is: 'dead, flattened cells full of keratin, shed from the surface' },
  { key: 'lucidum', name: 'Stratum lucidum', is: 'a clear layer, only in the thick skin of palms and soles' },
  { key: 'granulosum', name: 'Stratum granulosum', is: 'cells flattening and filling with keratin; they die here' },
  { key: 'spinosum', name: 'Stratum spinosum', is: 'cells joined by desmosomes (“spiny”); dendritic cells for immunity' },
  { key: 'basale', name: 'Stratum basale', is: 'one row of dividing stem cells, with melanocytes and Merkel cells' },
];
export const LAYERS = [
  { key: 'epidermis', name: 'Epidermis', is: 'keratinized stratified squamous epithelium, no blood vessels' },
  { key: 'dermis', name: 'Dermis', is: 'connective tissue: collagen and elastic fibers, vessels, nerves, glands, follicles' },
  { key: 'hypodermis', name: 'Hypodermis', is: 'below the skin proper: fat and loose connective tissue, anchoring it' },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: 'Head and neck', pc: 9 },
  { key: 'armR', name: 'Right arm', pc: 9 },
  { key: 'armL', name: 'Left arm', pc: 9 },
  { key: 'front', name: 'Front of trunk', pc: 18 },
  { key: 'back', name: 'Back of trunk', pc: 18 },
  { key: 'legR', name: 'Right leg', pc: 18 },
  { key: 'legL', name: 'Left leg', pc: 18 },
  { key: 'perineum', name: 'Perineum', pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: 'First-degree (superficial)', reaches: 'the epidermis only: red, painful, no blisters (a sunburn)' },
  { name: 'Second-degree (partial thickness)', reaches: 'the epidermis and part of the dermis: blisters, very painful' },
  { name: 'Third-degree (full thickness)', reaches: 'through the dermis: white or charred, little pain (nerve endings destroyed)' },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: 'Osteoblasts', does: 'build bone: lay down matrix that then calcifies' },
  { key: 'osteocyte', name: 'Osteocytes', does: 'mature bone cells in lacunae; maintain the matrix and sense strain' },
  { key: 'osteoclast', name: 'Osteoclasts', does: 'large, multinucleated; dissolve bone (resorption)' },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? 'resting bone surface' : u < 0.45 ? 'osteoclast resorbs bone: calcium released to the blood' : u < 0.5 ? 'osteoclast leaves' : u < 0.95 ? 'osteoblasts lay down new matrix' : 'the pit is refilled';
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ['auditory ossicles', 6], ['hyoid', 1], ['vertebral column', 26], ['thoracic cage (ribs and sternum)', 25]];
export const APPEND = [['pectoral girdles', 4], ['upper limbs', 60], ['pelvic girdle', 2], ['lower limbs', 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: 'Fibrous', bound: 'dense connective tissue, no cavity', moves: 'mostly immovable (synarthrosis)', ex: 'sutures of the skull' },
  { name: 'Cartilaginous', bound: 'cartilage, no cavity', moves: 'slightly movable (amphiarthrosis)', ex: 'intervertebral discs, pubic symphysis' },
  { name: 'Synovial', bound: 'a fluid-filled joint cavity inside a capsule', moves: 'freely movable (diarthrosis)', ex: 'knee, shoulder, elbow' },
];
export const SYNOVIAL = [['hinge', 'one axis', 'elbow, knee'], ['pivot', 'rotation about one axis', 'atlas on axis (shaking the head “no”)'], ['ball-and-socket', 'all axes', 'shoulder, hip'],
  ['condyloid', 'two axes', 'wrist (radiocarpal)'], ['saddle', 'two axes', 'base of the thumb'], ['plane', 'gliding', 'between the carpals']];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
