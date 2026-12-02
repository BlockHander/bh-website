// Hormones and reproduction: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 17, 27 and 28): the glands and their hormones; a 28-day ovarian and uterine
// cycle with ovulation about day 14; 23 chromosomes in each gamete, 46 in the zygote. The glucose and cycle curves are
// illustrations of the textbook shapes (relative levels, not measurements), and the text says so. Each scene reads one
// clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
export const RUN = { glands: 27, receptors: 8, pituitary: 8, thyroid: 8, glucose: 12, adrenal: 12, cycle: 14, fert: 12 };
export const STILL = { glands: 22, receptors: 2.4, pituitary: 2.4, thyroid: 2.2, glucose: 4, adrenal: 4.5, cycle: 6.6, fert: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the glands, lit in turn (at: where on the see-through body, as [x, y, z]) ----------
export const GLANDS = [
  { key: 'hypothalamusE', name: 'Hypothalamus', makes: 'releasing and inhibiting hormones; ADH and oxytocin', does: 'links the nervous system to the endocrine system', at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: 'Pituitary gland', makes: 'growth hormone, TSH, ACTH, FSH, LH, prolactin; stores and releases ADH and oxytocin', does: 'controls many other glands', at: [0, 8.05, 0.2] },
  { key: 'pineal', name: 'Pineal gland', makes: 'melatonin', does: 'the sleep–wake rhythm', at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: 'Thyroid gland', makes: 'T₃ and T₄ (thyroid hormone); calcitonin', does: 'sets the metabolic rate', at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: 'Parathyroid glands', makes: 'parathyroid hormone (PTH)', does: 'raises blood calcium', at: [0, 7.45, 0.05] },
  { key: 'thymus', name: 'Thymus', makes: 'thymosins', does: 'T cells mature here (most active in childhood)', at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: 'Adrenal glands', makes: 'cortisol, aldosterone; epinephrine and norepinephrine', does: 'stress, salt balance, fight or flight', at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: 'Pancreas (islets)', makes: 'insulin and glucagon', does: 'keeps blood glucose in range', at: [0.15, 5.3, 0] },
  { key: 'gonads', name: 'Gonads', makes: 'ovaries: estrogen and progesterone; testes: testosterone', does: 'sex characteristics; eggs and sperm', at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? 'a water-soluble hormone (a peptide) binds a receptor on the cell surface' : 'inside, a second messenger (cAMP) carries the signal on')
  : (u < 0.75 ? 'a lipid-soluble hormone (a steroid) slips through the membrane' : 'it binds a receptor inside the cell and changes which genes are read');

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ['Growth hormone (GH)', 'most body cells', 'growth; protein building, fat use'], ['Thyroid-stimulating hormone (TSH)', 'thyroid', 'release of T₃ and T₄'],
  ['Adrenocorticotropic hormone (ACTH)', 'adrenal cortex', 'release of cortisol'], ['FSH and LH', 'ovaries and testes', 'gamete production; sex hormones'],
  ['Prolactin', 'mammary glands', 'milk production'],
];
export const POSTERIOR = [['Antidiuretic hormone (ADH)', 'kidneys', 'water reabsorption'], ['Oxytocin', 'uterus; mammary glands', 'labor contractions; milk ejection']];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ['Hypothalamus', 'Pituitary', 'Thyroid', 'Body cells'];
export const AXIS_H = ['TRH', 'TSH', 'T₃ and T₄'];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? 'fasting: glucose steady' : insulinAt(t) > 0.05 ? 'after a meal: glucose rises; beta cells release insulin; cells take glucose up, the liver stores glycogen'
  : glucagonAt(t) > 0.05 ? 'hours later: glucose dips; alpha cells release glucagon; the liver breaks down glycogen' : 'back in range';

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: 'Zona glomerulosa (cortex)', makes: 'aldosterone (a mineralocorticoid)', does: 'kidneys keep Na⁺ and water, lose K⁺' },
  { key: 'fasc', name: 'Zona fasciculata (cortex)', makes: 'cortisol (a glucocorticoid)', does: 'long-term stress: raises blood glucose, damps inflammation' },
  { key: 'retic', name: 'Zona reticularis (cortex)', makes: 'androgens', does: 'small amounts of sex hormones' },
  { key: 'medulla', name: 'Adrenal medulla', makes: 'epinephrine and norepinephrine', does: 'short-term stress: fight or flight, seconds after a sympathetic signal' },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? 'days 1–5: menses; the lining is shed' : d < OVULATE - 0.6 ? 'follicular phase: a follicle grows, estrogen rises, the lining rebuilds'
  : d < OVULATE + 0.8 ? 'the LH surge: ovulation, about day 14' : 'luteal phase: the corpus luteum makes progesterone; the lining is ready';

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ['sperm reach the egg in the uterine tube', 'one sperm fuses with the egg: a zygote', 'cleavage: 2 cells', 'cleavage: 4 cells', 'cleavage: 8 cells, then a ball of cells (morula)'];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
