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
  { key: 'hypothalamusE', name: "Hipotálamo", makes: "hormonas liberadoras e inhibidoras; ADH y oxitocina", does: "une el sistema nervioso con el sistema endocrino", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "Glándula hipófisis", makes: "hormona del crecimiento, TSH, ACTH, FSH, LH, prolactina; almacena y libera ADH y oxitocina", does: "controla muchas otras glándulas", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "Glándula pineal", makes: 'melatonin', does: "el ritmo de sueño y vigilia", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "Glándula tiroides", makes: "T₃ y T₄ (hormona tiroidea); calcitonina", does: "fija la tasa metabólica", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "Glándulas paratiroides", makes: "hormona paratiroidea (PTH)", does: "sube el calcio en la sangre", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "Timo", makes: 'thymosins', does: "aquí maduran los linfocitos T (más activo en la infancia)", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "Glándulas suprarrenales", makes: "cortisol, aldosterona; epinefrina y norepinefrina", does: "estrés, equilibrio de sales, lucha o huida", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "Páncreas (islotes)", makes: "insulina y glucagón", does: "mantiene la glucosa en sangre dentro del rango", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "Gónadas", makes: "ovarios: estrógeno y progesterona; testículos: testosterona", does: "características sexuales; óvulos y espermatozoides", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "una hormona hidrosoluble (un péptido) se une a un receptor en la superficie de la célula" : "adentro, un segundo mensajero (AMPc) lleva la señal")
  : (u < 0.75 ? "una hormona liposoluble (un esteroide) atraviesa la membrana" : "se une a un receptor dentro de la célula y cambia qué genes se leen");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["Hormona del crecimiento (GH)", "casi todas las células del cuerpo", "crecimiento; formación de proteínas, uso de grasa"], ["Hormona estimulante de la tiroides (TSH)", 'thyroid', "liberación de T₃ y T₄"],
  ["Hormona adrenocorticotrópica (ACTH)", "corteza suprarrenal", "liberación de cortisol"], ["FSH y LH", "ovarios y testículos", "producción de gametos; hormonas sexuales"],
  ["Prolactina", "glándulas mamarias", "producción de leche"],
];
export const POSTERIOR = [["Hormona antidiurética (ADH)", 'kidneys', "reabsorción de agua"], ["Oxitocina", "útero; glándulas mamarias", "contracciones del parto; salida de la leche"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["Hipotálamo", "Hipófisis", "Tiroides", "Células del cuerpo"];
export const AXIS_H = ['TRH', 'TSH', "T₃ y T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "en ayunas: la glucosa se mantiene estable" : insulinAt(t) > 0.05 ? "después de comer: la glucosa sube; las células beta liberan insulina; las células captan glucosa y el hígado almacena glucógeno"
  : glucagonAt(t) > 0.05 ? "horas después: la glucosa baja; las células alfa liberan glucagón; el hígado descompone glucógeno" : "de nuevo en el rango";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "Zona glomerulosa (corteza)", makes: "aldosterona (un mineralocorticoide)", does: "los riñones retienen Na⁺ y agua, y pierden K⁺" },
  { key: 'fasc', name: "Zona fasciculada (corteza)", makes: "cortisol (un glucocorticoide)", does: "estrés de largo plazo: sube la glucosa en sangre, reduce la inflamación" },
  { key: 'retic', name: "Zona reticular (corteza)", makes: 'androgens', does: "pequeñas cantidades de hormonas sexuales" },
  { key: 'medulla', name: "Médula suprarrenal", makes: "epinefrina y norepinefrina", does: "estrés de corto plazo: lucha o huida, segundos después de una señal simpática" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "días 1–5: menstruación; se desprende el endometrio" : d < OVULATE - 0.6 ? "fase folicular: crece un folículo, sube el estrógeno, el endometrio se reconstruye"
  : d < OVULATE + 0.8 ? "el pico de LH: ovulación, cerca del día 14" : "fase lútea: el cuerpo lúteo produce progesterona; el endometrio está listo";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["los espermatozoides llegan al óvulo en la trompa uterina", "un espermatozoide se fusiona con el óvulo: un cigoto", "segmentación: 2 células", "segmentación: 4 células", "segmentación: 8 células, luego una bola de células (mórula)"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
