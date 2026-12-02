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
  { key: 'mouth', name: "Boca", does: "mastigação; a saliva começa a digerir o amido", tract: true },
  { key: 'esophagus', name: "Esôfago", does: "um tubo muscular: o peristaltismo leva o alimento ao estômago", tract: true },
  { key: 'stomach', name: "Estômago", does: "revolve o alimento com ácido e pepsina até formar o quimo", tract: true },
  { key: 'liver', name: "Fígado e vesícula biliar", does: "o fígado produz a bile; a vesícula biliar a armazena", tract: false },
  { key: 'pancreas', name: "Pâncreas", does: "suco pancreático: enzimas para todos os nutrientes e bicarbonato", tract: false },
  { key: 'small', name: "Intestino delgado", does: "a maior parte da digestão e quase toda a absorção", tract: true },
  { key: 'large', name: "Intestino grosso", does: "absorve água; as bactérias produzem vitaminas; forma as fezes", tract: true },
  { key: 'rectum', name: "Reto e ânus", does: "armazenam e eliminam as fezes", tract: true },
];
export const SI = { m: 3.05, ft: 10, area: 200, fold: 600 };
export const PH = [1.5, 3.5];

// ---------- 8.1 peristalsis ----------
export const waveAt = u => u;    // the squeeze travels down the whole esophagus once per run

// ---------- 8.2 chemical digestion: three polymers taken apart ----------
export const SPLIT = [
  { key: 'carb', name: "Amido", into: 'glucose', enzyme: "amilase salivar e pancreática; as enzimas da borda em escova completam", where: "boca, intestino delgado" },
  { key: 'prot', name: "Proteína", into: "aminoácidos", enzyme: "pepsina (estômago); tripsina e outras (pâncreas); peptidases da borda em escova", where: "estômago, intestino delgado" },
  { key: 'fat', name: "Gordura (triglicerídeo)", into: "ácidos graxos e monoglicerídeos", enzyme: "lipase pancreática, depois que a bile emulsifica a gordura", where: "intestino delgado" },
];
export const cutAt = u => smooth(0.25, 0.75, u);

// ---------- 8.3 villi: absorption (relative timing) ----------
export const absorbAt = u => smooth(0.1, 0.8, u);

// ---------- 8.4 the ducts into the duodenum ----------
export const DUCTS = [
  { key: 'bile', name: "Bile", from: "fígado, armazenada na vesícula biliar", does: "os sais biliares emulsificam a gordura em gotículas pequenas (sem enzimas)" },
  { key: 'juice', name: "Suco pancreático", from: 'pancreas', does: "amilase, tripsina, lipase; o bicarbonato neutraliza o ácido do estômago" },
  { key: 'cck', name: "O gatilho", from: "quimo gorduroso e ácido entrando no duodeno", does: "hormônios (CCK, secretina) liberam bile e suco pancreático" },
];

// ---------- 8.5 ATP from one glucose ----------
export const ATP = [{ key: 'glyc', name: "Glicólise", where: 'cytoplasm', n: 2, o2: 'no' }, { key: 'krebs', name: "Ciclo do ácido cítrico (de Krebs)", where: 'mitochondria', n: 2, o2: 'yes' }, { key: 'etc', name: "Cadeia transportadora de elétrons", where: "mitocôndrias (membrana interna)", n: 32, o2: "sim: o O₂ recebe os elétrons, formando água" }];
export const ATP_TOTAL = ATP.reduce((a, s) => a + s.n, 0);    // 36
export const atpAt = u => { const c = u * ATP_TOTAL * 1.25; return Math.min(c, ATP_TOTAL); };

// ---------- 8.6 food energy ----------
export const KCAL = { carb: 4, prot: 4, fat: 9 };
export const MEAL = { carb: 45, prot: 20, fat: 15 };     // grams: an example meal (hypothetical)
export const mealKcal = m => m.carb * KCAL.carb + m.prot * KCAL.prot + m.fat * KCAL.fat;
