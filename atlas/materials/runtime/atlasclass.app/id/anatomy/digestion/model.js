// Digestion and metabolism: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 23–24): stomach contents at pH 1.5–3.5; a living small intestine about 3.05 m
// (10 ft) long, with an absorptive surface of about 200 m², its folds, villi and microvilli raising it more than
// 600-fold; aerobic respiration nets about 36 ATP per glucose, glycolysis alone 2. Food energy: 4 kcal per gram of
// carbohydrate or protein, 9 per gram of fat (the standard Atwater factors used on US food labels). Each scene reads one
// clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { tract: 27, esoph: 4, enzymes: 15, villi: 6, ducts: 12, atp: 12, kcal: 9 };
export const STILL = { tract: 10, esoph: 1.6, enzymes: 3.5, villi: 3, ducts: 1.5, atp: 11, kcal: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the tract and its helpers, lit in turn ----------
export const ORGANS = [
  { key: 'mouth', name: "Mulut", does: "mengunyah; air liur mulai mencerna pati", tract: true },
  { key: 'esophagus', name: "Kerongkongan", does: "tabung berotot: peristalsis membawa makanan ke lambung", tract: true },
  { key: 'stomach', name: "Lambung", does: "mengaduk makanan dengan asam dan pepsin menjadi kimus", tract: true },
  { key: 'liver', name: "Hati dan kantong empedu", does: "hati membuat empedu; kantong empedu menyimpannya", tract: false },
  { key: 'pancreas', name: "Pankreas", does: "getah pankreas: enzim untuk setiap nutrisi, dan bikarbonat", tract: false },
  { key: 'small', name: "Usus halus", does: "sebagian besar pencernaan dan hampir seluruh penyerapan", tract: true },
  { key: 'large', name: "Usus besar", does: "menyerap air; bakteri membuat vitamin; membentuk tinja", tract: true },
  { key: 'rectum', name: "Rektum dan anus", does: "menyimpan dan mengeluarkan tinja", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "Pati", into: 'glucose', enzyme: "amilase ludah dan pankreas; enzim tepi sikat menyelesaikannya", where: "mulut, usus halus" },
  { key: 'prot', name: "Protein", into: "asam amino", enzyme: "pepsin (lambung); tripsin dan lainnya (pankreas); peptidase tepi sikat", where: "lambung, usus halus" },
  { key: 'fat', name: "Lemak (trigliserida)", into: "asam lemak dan monogliserida", enzyme: "lipase pankreas, setelah empedu mengemulsikan lemak", where: "usus halus" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "Empedu", from: "hati, disimpan di kantong empedu", does: "garam empedu mengemulsikan lemak menjadi tetesan kecil (tanpa enzim)" },
  { key: 'juice', name: "Getah pankreas", from: 'pancreas', does: "amilase, tripsin, lipase; bikarbonat menetralkan asam lambung" },
  { key: 'cck', name: "Pemicunya", from: "kimus berlemak dan asam yang masuk ke duodenum", does: "hormon (CCK, sekretin) melepaskan empedu dan getah pankreas" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "Glikolisis", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "Siklus asam sitrat (Krebs)", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "Rantai transpor elektron", where: "mitokondria (membran dalam)", n: 32, o2: "ya: O₂ mengambil elektron, membentuk air" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
