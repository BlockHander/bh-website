// Kidneys and fluid balance: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 25–26): GFR about 125 mL/min in men (105 in women), about 180 L of filtrate
// a day in men, 99% of it reabsorbed; urine 1–2 L a day (at least about 500 mL to clear wastes); glucose almost 100%
// reabsorbed in the proximal convoluted tubule; urine pH 4.5–8.0; bicarbonate and carbonic acid 20 to 1 in blood at
// normal pH. The normal arterial pH, 7.35–7.45, and carbonic acid's pKa of 6.1 are the standard clinical values. Each
// scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { organs: 16, nephron: 18, filter: 6, reabs: 8, adh: 12, raas: 24, ph: 12 };
export const STILL = { organs: 2, nephron: 1, filter: 3, reabs: 4.5, adh: 3, raas: 13, ph: 1 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the urinary organs ----------
export const ORGANS = [
  { key: 'kidneys', name: "Rins", does: "filtram o sangue e produzem urina" }, { key: 'ureters', name: "Ureteres", does: "levam a urina até a bexiga por peristaltismo" },
  { key: 'bladder', name: "Bexiga urinária", does: "armazena a urina" }, { key: 'urethra', name: "Uretra", does: "leva a urina para fora do corpo" },
];
export const JOBS = ["removem resíduos como ureia, creatinina e ácido úrico", "regulam o volume e o teor de sais do sangue, e com isso a pressão arterial", "ajudam a manter o pH do sangue na faixa normal", "produzem hormônios: eritropoetina (hemácias), renina (pressão arterial), e ativam a vitamina D"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "Glomérulo", does: "um novelo de capilares: o sangue é filtrado aqui" },
  { key: 'capsule', name: "Cápsula glomerular (de Bowman)", does: "recolhe o filtrado" },
  { key: 'pct', name: "Túbulo contorcido proximal", does: "reabsorve a maior parte da água e do sal, e quase toda a glicose e os aminoácidos" },
  { key: 'loop', name: "Alça do néfron (de Henle)", does: "mergulha na medula: deixa a medula salgada para que a água possa ser retirada" },
  { key: 'dct', name: "Túbulo contorcido distal", does: "faz o ajuste fino de Na⁺, K⁺, Ca²⁺ e pH, sob ação de hormônios" },
  { key: 'duct', name: "Ducto coletor", does: "reabsorção final de água, regulada pelo ADH" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["Água, íons, glicose, aminoácidos, ureia", "sim: pequenos o bastante"], ["Proteínas do plasma (albumina)", "quase nenhuma: grandes demais"], ["Células do sangue", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["depois do túbulo proximal", 0.35], ["depois da alça", 0.2], ["depois do túbulo distal", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "A pressão ou o volume do sangue cai", say: "percebido pelas células justaglomerulares do rim" },
  { key: 'renin', name: "Renina (do rim)", say: "transforma o angiotensinogênio (do fígado) em angiotensina I" },
  { key: 'ace', name: "ACE (principalmente nos pulmões)", say: "transforma a angiotensina I em angiotensina II" },
  { key: 'ang2', name: "Angiotensina II", say: "contrai os vasos sanguíneos; desencadeia a aldosterona, o ADH e a sede" },
  { key: 'aldo', name: "Aldosterona (córtex da suprarrenal)", say: "os rins retêm Na⁺, e a água acompanha" },
  { key: 'upbp', name: "A pressão e o volume do sangue sobem", say: "retroalimentação negativa: a liberação de renina diminui" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "normal: 20 de bicarbonato para cada ácido carbônico" : u < 0.45 ? "ácido adicionado (como no exercício intenso): o bicarbonato absorve H⁺, e a razão diminui" : u < 0.85 ? "os pulmões eliminam CO₂ em minutos; os rins excretam H⁺ e produzem bicarbonato ao longo de horas a dias" : "de volta à faixa normal";
