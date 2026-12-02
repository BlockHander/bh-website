// The body's plan: every number the pages quote and the figure draws. The levels, terms, planes, cavities, tissues and
// organ systems are the textbook ones (OpenStax Anatomy and Physiology 2e, ch. 1 and 4). Body temperature's set point
// (37 °C) is the textbook figure; the temperature trace and the contraction trace are made-up illustrations of the
// pattern, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { levels: 24, terms: 24, planes: 18, cavities: 20, tissues: 16, negative: 20, positive: 16, systems: 33 };
export const STILL = { levels: 10, terms: 2, planes: 8, cavities: 4, tissues: 3, negative: 6, positive: 13, systems: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the levels of organization, smallest to largest (one example climbed: the heart) ----------
export const LEVELS = [
  { key: 'chem', name: 'Chemical', ex: 'atoms and molecules: water, proteins' },
  { key: 'cell', name: 'Cellular', ex: 'a cardiac muscle cell' },
  { key: 'tissue', name: 'Tissue', ex: 'cardiac muscle tissue: like cells working together' },
  { key: 'organ', name: 'Organ', ex: 'the heart: several tissues, one job' },
  { key: 'system', name: 'Organ system', ex: 'the cardiovascular system: heart and vessels' },
  { key: 'organism', name: 'Organism', ex: 'the whole person' },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: 'Superior', b: 'Inferior', say: 'toward the head / toward the feet', ex: 'the head is superior to the neck' },
  { a: 'Anterior (ventral)', b: 'Posterior (dorsal)', say: 'toward the front / toward the back', ex: 'the sternum is anterior to the heart' },
  { a: 'Medial', b: 'Lateral', say: 'toward the midline / away from it', ex: 'the nose is medial to the eyes' },
  { a: 'Proximal', b: 'Distal', say: 'nearer to / farther from where a limb attaches', ex: 'the elbow is proximal to the wrist' },
  { a: 'Superficial', b: 'Deep', say: 'toward the surface / away from it', ex: 'the skin is superficial to the muscles' },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: 'Sagittal plane', cuts: 'right and left parts (midsagittal: equal halves)' },
  { key: 'frontal', name: 'Frontal (coronal) plane', cuts: 'front (anterior) and back (posterior) parts' },
  { key: 'transverse', name: 'Transverse plane', cuts: 'upper (superior) and lower (inferior) parts: a cross section' },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: 'Cranial cavity', side: 'dorsal', holds: 'the brain' },
  { key: 'vertebral', name: 'Vertebral canal', side: 'dorsal', holds: 'the spinal cord' },
  { key: 'thoracic', name: 'Thoracic cavity', side: 'ventral', holds: 'the lungs (pleural cavities) and heart (pericardial cavity)' },
  { key: 'abdominal', name: 'Abdominal cavity', side: 'ventral', holds: 'stomach, intestines, liver, spleen, kidneys' },
  { key: 'pelvic', name: 'Pelvic cavity', side: 'ventral', holds: 'bladder, rectum, reproductive organs' },
];
export const QUADRANTS = ['right upper', 'left upper', 'right lower', 'left lower'];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: 'Epithelial', does: 'covers surfaces and lines cavities; forms glands', ex: 'the epidermis, the lining of the gut' },
  { key: 'conn', name: 'Connective', does: 'supports and binds; cells scattered in a matrix of fibers and ground substance', ex: 'bone, cartilage, fat, blood' },
  { key: 'mus', name: 'Muscle', does: 'contracts to move', ex: 'skeletal, cardiac and smooth muscle' },
  { key: 'nerv', name: 'Nervous', does: 'carries electrical signals', ex: 'neurons and the glia that support them' },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? 'sweating; skin vessels dilate' : t < SET - 0.1 ? 'shivering; skin vessels constrict' : 'at the set point'; };
export const LOOP = ['Stimulus', 'Receptor', 'Control center', 'Effector', 'Response'];
export const LOOP_SAY = ['body temperature rises', 'thermoreceptors in the skin and brain', 'the hypothalamus compares with 37 °C', 'sweat glands; skin blood vessels', 'heat lost: temperature falls back'];

// ---------- positive feedback: contractions in labor, each stronger than the last (illustrative) ----------
// the head presses the cervix → stretch receptors → hypothalamus → posterior pituitary releases oxytocin → stronger
// contractions → more pressure. Ends with the birth.
export const LABOR = { n: 6, grow: 1.35 };
export const PEAKS = Array.from({ length: LABOR.n }, (_, i) => LABOR.grow ** i);
export const laborAt = u => {   // contraction strength over one run: n contractions, each stronger, then the birth
  if (u > 0.86) return 0;
  const x = u / 0.86 * LABOR.n, i = Math.floor(x), f = x - i;
  return PEAKS[Math.min(i, LABOR.n - 1)] * Math.sin(Math.PI * f) ** 2;
};
export const laborStep = u => u > 0.86 ? 'birth: the stretch stops, the loop ends' : `contraction ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}: oxytocin up, contractions stronger`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: 'Integumentary', organs: 'skin, hair, nails', does: 'protects; regulates temperature' },
  { key: 'skel', name: 'Skeletal', organs: 'bones, cartilage, ligaments', does: 'supports; protects; stores calcium; makes blood cells' },
  { key: 'musc', name: 'Muscular', organs: 'skeletal muscles, tendons', does: 'moves the body; makes heat' },
  { key: 'nerv', name: 'Nervous', organs: 'brain, spinal cord, nerves', does: 'fast control by electrical signals' },
  { key: 'endo', name: 'Endocrine', organs: 'pituitary, thyroid, adrenals, pancreas', does: 'slow control by hormones' },
  { key: 'cardio', name: 'Cardiovascular', organs: 'heart, blood vessels, blood', does: 'carries oxygen, nutrients, wastes' },
  { key: 'lymph', name: 'Lymphatic and immune', organs: 'lymph nodes and vessels, spleen, thymus', does: 'returns fluid; defends' },
  { key: 'resp', name: 'Respiratory', organs: 'airways, lungs', does: 'brings in oxygen; removes carbon dioxide' },
  { key: 'dig', name: 'Digestive', organs: 'mouth to anus; liver, pancreas', does: 'breaks food down and absorbs it' },
  { key: 'urin', name: 'Urinary', organs: 'kidneys, ureters, bladder, urethra', does: 'filters blood; balances water, salts, pH' },
  { key: 'repro', name: 'Reproductive', organs: 'ovaries or testes, and their ducts', does: 'makes offspring' },
];
