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
  { key: 'kidneys', name: "Riñones", does: "filtran la sangre y producen orina" }, { key: 'ureters', name: "Uréteres", does: "llevan la orina a la vejiga por peristaltismo" },
  { key: 'bladder', name: "Vejiga urinaria", does: "almacena la orina" }, { key: 'urethra', name: "Uretra", does: "saca la orina del cuerpo" },
];
export const JOBS = ["eliminan desechos como la urea, la creatinina y el ácido úrico", "regulan el volumen y el contenido de sal de la sangre y, con ello, la presión arterial", "ayudan a mantener el pH de la sangre en su intervalo", "producen hormonas: eritropoyetina (glóbulos rojos), renina (presión arterial), y activan la vitamina D"];

// ---------- 9.1 the nephron, lit in order ----------
export const PARTS = [
  { key: 'glom', name: "Glomérulo", does: "un ovillo de capilares: aquí se filtra la sangre" },
  { key: 'capsule', name: "Cápsula glomerular (de Bowman)", does: "recoge el filtrado" },
  { key: 'pct', name: "Túbulo contorneado proximal", does: "reabsorbe la mayor parte del agua y la sal, y casi toda la glucosa y los aminoácidos" },
  { key: 'loop', name: "Asa de la nefrona (de Henle)", does: "se hunde en la médula: la vuelve salada para que se pueda extraer agua" },
  { key: 'dct', name: "Túbulo contorneado distal", does: "ajusta con precisión el Na⁺, el K⁺, el Ca²⁺ y el pH, bajo control hormonal" },
  { key: 'duct', name: "Conducto colector", does: "reabsorción final de agua, regulada por la ADH" },
];

// ---------- 9.2 filtration ----------
export const GFR = { men: 125, women: 105 };          // mL/min
export const MIN_DAY = 24 * 60;
export const FILT_L = GFR.men * MIN_DAY / 1000;        // 180 L/day
export const REABS = 99;                              // percent
export const URINE = [1, 2];                          // L/day
export const FILTERED = [["Agua, iones, glucosa, aminoácidos, urea", "sí: son lo bastante pequeños"], ["Proteínas del plasma (albúmina)", "casi ninguna: son demasiado grandes"], ["Células sanguíneas", 'no']];

// ---------- 9.3 reabsorption: the volume left along the tubule (illustrative fractions of the filtrate) ----------
export const SEGS = [['filtrate', 1], ["después del túbulo proximal", 0.35], ["después del asa", 0.2], ["después del túbulo distal", 0.1], ['urine', 0.01]];

// ---------- 9.4 ADH and the collecting duct ----------
export const adhAt = u => smooth(0.05, 0.25, u) * (1 - smooth(0.5, 0.7, u));    // 1 = ADH high (dehydrated)

// ---------- 9.5 the renin–angiotensin–aldosterone system ----------
export const RAAS = [
  { key: 'lowbp', name: "Baja la presión o el volumen de la sangre", say: "lo detectan las células yuxtaglomerulares del riñón" },
  { key: 'renin', name: "Renina (del riñón)", say: "convierte el angiotensinógeno (del hígado) en angiotensina I" },
  { key: 'ace', name: "ECA (sobre todo en los pulmones)", say: "convierte la angiotensina I en angiotensina II" },
  { key: 'ang2', name: "Angiotensina II", say: "contrae los vasos sanguíneos; activa la aldosterona, la ADH y la sed" },
  { key: 'aldo', name: "Aldosterona (corteza suprarrenal)", say: "los riñones retienen Na⁺, y el agua lo sigue" },
  { key: 'upbp', name: "Suben la presión y el volumen de la sangre", say: "retroalimentación negativa: baja la liberación de renina" },
];

// ---------- 9.6 acid–base: the bicarbonate buffer ----------
export const PKA = 6.1, RATIO = 20, PH_RANGE = [7.35, 7.45];
export const phOf = r => PKA + Math.log10(r);          // r = HCO₃⁻ : H₂CO₃
export const ratioAt = u => RATIO * (1 - 0.45 * smooth(0.1, 0.35, u) * (1 - smooth(0.5, 0.85, u)));
export const phSay = u => u < 0.1 ? "normal: 20 de bicarbonato por cada ácido carbónico" : u < 0.45 ? "se agrega ácido (como en el ejercicio intenso): el bicarbonato absorbe H⁺ y la proporción baja" : u < 0.85 ? "los pulmones eliminan CO₂ al respirar en minutos; los riñones excretan H⁺ y producen bicarbonato en horas o días" : "de nuevo en el rango";
