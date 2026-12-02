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
  { key: 'chem', name: "Kimia", ex: "atom dan molekul: air, protein" },
  { key: 'cell', name: "Sel", ex: "sel otot jantung" },
  { key: 'tissue', name: "Tisu", ex: "tisu otot jantung: sel serupa yang bekerja bersama" },
  { key: 'organ', name: "Organ", ex: "jantung: beberapa tisu, satu tugas" },
  { key: 'system', name: "Sistem organ", ex: "sistem kardiovaskular: jantung dan salur darah" },
  { key: 'organism', name: "Organisma", ex: "seluruh tubuh manusia" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "Superior", b: "Inferior", say: "ke arah kepala / ke arah kaki", ex: "kepala adalah superior kepada leher" },
  { a: "Anterior (ventral)", b: "Posterior (dorsal)", say: "ke arah depan / ke arah belakang", ex: "sternum adalah anterior kepada jantung" },
  { a: "Medial", b: "Lateral", say: "ke arah garis tengah / menjauhinya", ex: "hidung adalah medial kepada mata" },
  { a: "Proksimal", b: "Distal", say: "lebih dekat / lebih jauh daripada tempat anggota badan bercantum", ex: "siku adalah proksimal kepada pergelangan tangan" },
  { a: "Superfisial", b: "Dalam", say: "ke arah permukaan / menjauhi permukaan", ex: "kulit adalah superfisial kepada otot" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "Satah sagital", cuts: "bahagian kanan dan kiri (midsagital: dua bahagian sama besar)" },
  { key: 'frontal', name: "Satah frontal (koronal)", cuts: "bahagian depan (anterior) dan belakang (posterior)" },
  { key: 'transverse', name: "Satah transversal", cuts: "bahagian atas (superior) dan bawah (inferior): keratan rentas" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "Rongga kranium", side: 'dorsal', holds: "otak" },
  { key: 'vertebral', name: "Saluran vertebra", side: 'dorsal', holds: "saraf tunjang" },
  { key: 'thoracic', name: "Rongga toraks", side: 'ventral', holds: "peparu (rongga pleura) dan jantung (rongga perikardium)" },
  { key: 'abdominal', name: "Rongga abdomen", side: 'ventral', holds: "perut, usus, hati, limpa, buah pinggang" },
  { key: 'pelvic', name: "Rongga pelvis", side: 'ventral', holds: "pundi kencing, rektum, organ pembiakan" },
];
export const QUADRANTS = ["kanan atas", "kiri atas", "kanan bawah", "kiri bawah"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "Epitelium", does: "menutup permukaan dan melapik rongga; membentuk kelenjar", ex: "epidermis, lapisan usus" },
  { key: 'conn', name: "Penghubung", does: "menyokong dan mengikat; sel bertaburan dalam matriks gentian dan bahan asas", ex: "tulang, kartilaj, lemak, darah" },
  { key: 'mus', name: "Otot", does: "mengecut untuk bergerak", ex: "otot rangka, otot jantung dan otot licin" },
  { key: 'nerv', name: "Saraf", does: "membawa isyarat elektrik", ex: "neuron dan glia yang menyokongnya" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "berpeluh; salur darah kulit mengembang" : t < SET - 0.1 ? "menggigil; salur darah kulit mengecut" : "pada titik set"; };
export const LOOP = ["Rangsangan", "Reseptor", "Pusat kawalan", "Efektor", "Gerak balas"];
export const LOOP_SAY = ["suhu badan meningkat", "termoreseptor dalam kulit dan otak", "hipotalamus membandingkan dengan 37 °C", "kelenjar peluh; salur darah kulit", "haba hilang: suhu turun semula"];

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
export const laborStep = u => u > 0.86 ? "kelahiran: regangan berhenti, gelung tamat" : `kontraksi ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}: oksitosin meningkat, kontraksi bertambah kuat`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "Integumen", organs: "kulit, rambut, kuku", does: "melindungi; mengawal suhu" },
  { key: 'skel', name: "Rangka", organs: "tulang, kartilaj, ligamen", does: "menyokong; melindungi; menyimpan kalsium; menghasilkan sel darah" },
  { key: 'musc', name: "Otot", organs: "otot rangka, tendon", does: "menggerakkan badan; menghasilkan haba" },
  { key: 'nerv', name: "Saraf", organs: "otak, saraf tunjang, saraf", does: "kawalan pantas melalui isyarat elektrik" },
  { key: 'endo', name: "Endokrin", organs: "pituitari, tiroid, adrenal, pankreas", does: "kawalan perlahan melalui hormon" },
  { key: 'cardio', name: "Kardiovaskular", organs: "jantung, salur darah, darah", does: "membawa oksigen, nutrien, bahan buangan" },
  { key: 'lymph', name: "Limfa dan imun", organs: "nodus dan salur limfa, limpa, timus", does: "mengembalikan bendalir; mempertahankan badan" },
  { key: 'resp', name: "Respirasi", organs: "saluran udara, peparu", does: "membawa masuk oksigen; menyingkirkan karbon dioksida" },
  { key: 'dig', name: "Pencernaan", organs: "mulut hingga dubur; hati, pankreas", does: "menguraikan makanan dan menyerapnya" },
  { key: 'urin', name: "Kumuh", organs: "buah pinggang, ureter, pundi kencing, uretra", does: "menapis darah; mengimbangi air, garam, pH" },
  { key: 'repro', name: "Pembiakan", organs: "ovari atau testis, dan salurnya", does: "menghasilkan zuriat" },
];
