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
  { key: 'chem', name: "Kimiawi", ex: "atom dan molekul: air, protein" },
  { key: 'cell', name: "Sel", ex: "sel otot jantung" },
  { key: 'tissue', name: "Jaringan", ex: "jaringan otot jantung: sel-sel sejenis yang bekerja bersama" },
  { key: 'organ', name: "Organ", ex: "jantung: beberapa jaringan, satu tugas" },
  { key: 'system', name: "Sistem organ", ex: "sistem kardiovaskular: jantung dan pembuluh darah" },
  { key: 'organism', name: "Organisme", ex: "seluruh tubuh manusia" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "Superior", b: "Inferior", say: "ke arah kepala / ke arah kaki", ex: "kepala berada superior terhadap leher" },
  { a: "Anterior (ventral)", b: "Posterior (dorsal)", say: "ke arah depan / ke arah belakang", ex: "tulang dada berada anterior terhadap jantung" },
  { a: "Medial", b: "Lateral", say: "ke arah garis tengah / menjauhi garis tengah", ex: "hidung berada medial terhadap mata" },
  { a: "Proksimal", b: "Distal", say: "lebih dekat / lebih jauh dari tempat anggota gerak menempel", ex: "siku berada proksimal terhadap pergelangan tangan" },
  { a: "Superfisial", b: "Profunda", say: "ke arah permukaan / menjauhi permukaan", ex: "kulit berada superfisial terhadap otot" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "Bidang sagital", cuts: "bagian kanan dan kiri (midsagital: dua bagian sama besar)" },
  { key: 'frontal', name: "Bidang frontal (koronal)", cuts: "bagian depan (anterior) dan belakang (posterior)" },
  { key: 'transverse', name: "Bidang transversal", cuts: "bagian atas (superior) dan bawah (inferior): sebuah irisan melintang" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "Rongga kranial", side: 'dorsal', holds: "otak" },
  { key: 'vertebral', name: "Kanal vertebra", side: 'dorsal', holds: "sumsum tulang belakang" },
  { key: 'thoracic', name: "Rongga toraks", side: 'ventral', holds: "paru-paru (rongga pleura) dan jantung (rongga perikardium)" },
  { key: 'abdominal', name: "Rongga abdomen", side: 'ventral', holds: "lambung, usus, hati, limpa, ginjal" },
  { key: 'pelvic', name: "Rongga pelvis", side: 'ventral', holds: "kandung kemih, rektum, organ reproduksi" },
];
export const QUADRANTS = ["kanan atas", "kiri atas", "kanan bawah", "kiri bawah"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "Epitel", does: "menutupi permukaan dan melapisi rongga; membentuk kelenjar", ex: "epidermis, lapisan saluran cerna" },
  { key: 'conn', name: "Ikat", does: "menopang dan mengikat; sel tersebar dalam matriks serabut dan substansi dasar", ex: "tulang, tulang rawan, lemak, darah" },
  { key: 'mus', name: "Otot", does: "berkontraksi untuk menggerakkan", ex: "otot rangka, otot jantung, dan otot polos" },
  { key: 'nerv', name: "Saraf", does: "membawa sinyal listrik", ex: "neuron dan sel glia yang menopangnya" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "berkeringat; pembuluh darah kulit melebar" : t < SET - 0.1 ? "menggigil; pembuluh darah kulit menyempit" : "pada titik setel"; };
export const LOOP = ["Stimulus", "Reseptor", "Pusat kendali", "Efektor", "Respons"];
export const LOOP_SAY = ["suhu tubuh naik", "termoreseptor di kulit dan otak", "hipotalamus membandingkan dengan 37 °C", "kelenjar keringat; pembuluh darah kulit", "kalor terbuang: suhu turun kembali"];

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
export const laborStep = u => u > 0.86 ? "kelahiran: regangan berhenti, lingkar berakhir" : `kontraksi ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}: oksitosin naik, kontraksi makin kuat`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "Integumen", organs: "kulit, rambut, kuku", does: "melindungi; mengatur suhu" },
  { key: 'skel', name: "Rangka", organs: "tulang, tulang rawan, ligamen", does: "menopang; melindungi; menyimpan kalsium; membuat sel darah" },
  { key: 'musc', name: "Otot", organs: "otot rangka, tendon", does: "menggerakkan tubuh; menghasilkan kalor" },
  { key: 'nerv', name: "Saraf", organs: "otak, sumsum tulang belakang, saraf", does: "kendali cepat lewat sinyal listrik" },
  { key: 'endo', name: "Endokrin", organs: "hipofisis, tiroid, adrenal, pankreas", does: "kendali lambat lewat hormon" },
  { key: 'cardio', name: "Kardiovaskular", organs: "jantung, pembuluh darah, darah", does: "membawa oksigen, nutrisi, dan zat sisa" },
  { key: 'lymph', name: "Limfatik dan imun", organs: "kelenjar dan pembuluh limfe, limpa, timus", does: "mengembalikan cairan; bertahan melawan penyakit" },
  { key: 'resp', name: "Pernapasan", organs: "saluran napas, paru-paru", does: "memasukkan oksigen; membuang karbon dioksida" },
  { key: 'dig', name: "Pencernaan", organs: "mulut sampai anus; hati, pankreas", does: "memecah makanan dan menyerapnya" },
  { key: 'urin', name: "Kemih", organs: "ginjal, ureter, kandung kemih, uretra", does: "menyaring darah; menyeimbangkan air, garam, pH" },
  { key: 'repro', name: "Reproduksi", organs: "ovarium atau testis, dan salurannya", does: "menghasilkan keturunan" },
];
