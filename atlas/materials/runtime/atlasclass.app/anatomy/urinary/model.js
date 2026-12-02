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
  { key: 'kidneys', name: 'Kidneys', does: 'filter the blood and make urine' }, { key: 'ureters', name: 'Ureters', does: 'carry urine to the bladder by peristalsis' },
  { key: 'bladder', name: 'Urinary bladder', does: 'stores urine' }, { key: 'urethra', name: 'Urethra', does: 'carries urine out of the body' },
];
export const JOBS = ['remove wastes such as urea, creatinine and uric acid', 'set the volume and salt content of the blood, and so blood pressure', 'help keep blood pH in range', 'make hormones: erythropoietin (red cells), renin (blood pressure), and activate vitamin D'];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: 'Glomerulus', does: 'a knot of capillaries: blood is filtered here' },
  { key: 'capsule', name: 'Glomerular (Bowman’s) capsule', does: 'catches the filtrate' },
  { key: 'pct', name: 'Proximal convoluted tubule', does: 'reabsorbs most water and salt, and nearly all glucose and amino acids' },
  { key: 'loop', name: 'Nephron loop (of Henle)', does: 'dips into the medulla: makes the medulla salty so water can be drawn out' },
  { key: 'dct', name: 'Distal convoluted tubule', does: 'fine-tunes Na⁺, K⁺, Ca²⁺ and pH, under hormones' },
  { key: 'duct', name: 'Collecting duct', does: 'final water reabsorption, set by ADH' },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [['Water, ions, glucose, amino acids, urea', 'yes: small enough'], ['Plasma proteins (albumin)', 'almost none: too large'], ['Blood cells', 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ['after the proximal tubule', 0.35], ['after the loop', 0.2], ['after the distal tubule', 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: 'Blood pressure or volume falls', say: 'sensed by the kidney’s juxtaglomerular cells' },
  { key: 'renin', name: 'Renin (from the kidney)', say: 'turns angiotensinogen (from the liver) into angiotensin I' },
  { key: 'ace', name: 'ACE (mostly in the lungs)', say: 'turns angiotensin I into angiotensin II' },
  { key: 'ang2', name: 'Angiotensin II', say: 'constricts blood vessels; triggers aldosterone, ADH and thirst' },
  { key: 'aldo', name: 'Aldosterone (adrenal cortex)', say: 'kidneys keep Na⁺, and water follows' },
  { key: 'upbp', name: 'Blood pressure and volume rise', say: 'negative feedback: renin release falls' },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? 'normal: 20 bicarbonate for each carbonic acid' : u < 0.45 ? 'acid added (as in hard exercise): bicarbonate soaks up H⁺, the ratio falls' : u < 0.85 ? 'the lungs breathe off CO₂ in minutes; the kidneys excrete H⁺ and make bicarbonate over hours to days' : 'back in range';
