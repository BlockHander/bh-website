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
  { key: 'mouth', name: "Mulut", does: "mengunyah; air liur mula mencerna kanji", tract: true },
  { key: 'esophagus', name: "Esofagus", does: "tiub berotot: peristalsis membawa makanan ke perut", tract: true },
  { key: 'stomach', name: "Perut", does: "mengisar makanan dengan asid dan pepsin menjadi kim", tract: true },
  { key: 'liver', name: "Hati dan pundi hempedu", does: "hati menghasilkan hempedu; pundi hempedu menyimpannya", tract: false },
  { key: 'pancreas', name: "Pankreas", does: "jus pankreas: enzim untuk setiap nutrien, dan bikarbonat", tract: false },
  { key: 'small', name: "Usus kecil", does: "kebanyakan pencernaan dan hampir semua penyerapan", tract: true },
  { key: 'large', name: "Usus besar", does: "menyerap air; bakteria menghasilkan vitamin; membentuk najis", tract: true },
  { key: 'rectum', name: "Rektum dan dubur", does: "menyimpan dan menyingkirkan najis", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "Kanji", into: 'glucose', enzyme: "amilase air liur dan pankreas; enzim sempadan berus melengkapkannya", where: "mulut, usus kecil" },
  { key: 'prot', name: "Protein", into: "asid amino", enzyme: "pepsin (perut); tripsin dan lain-lain (pankreas); peptidase sempadan berus", where: "perut, usus kecil" },
  { key: 'fat', name: "Lemak (trigliserida)", into: "asid lemak dan monogliserida", enzyme: "lipase pankreas, selepas hempedu mengemulsikan lemak", where: "usus kecil" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "Hempedu", from: "hati, disimpan dalam pundi hempedu", does: "garam hempedu mengemulsikan lemak menjadi titisan kecil (tiada enzim)" },
  { key: 'juice', name: "Jus pankreas", from: 'pancreas', does: "amilase, tripsin, lipase; bikarbonat meneutralkan asid perut" },
  { key: 'cck', name: "Pencetus", from: "kim berlemak dan berasid memasuki duodenum", does: "hormon (CCK, sekretin) membebaskan hempedu dan jus pankreas" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "Glikolisis", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "Kitar asid sitrik (Krebs)", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "Rantai pengangkutan elektron", where: "mitokondria (membran dalam)", n: 32, o2: "ya: O₂ mengambil elektron, menghasilkan air" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
