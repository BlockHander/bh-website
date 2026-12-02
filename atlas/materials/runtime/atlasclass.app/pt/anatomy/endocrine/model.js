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
  { key: 'hypothalamusE', name: "Hipotálamo", makes: "hormônios liberadores e inibidores; ADH e ocitocina", does: "liga o sistema nervoso ao sistema endócrino", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "Hipófise", makes: "hormônio do crescimento, TSH, ACTH, FSH, LH, prolactina; armazena e libera ADH e ocitocina", does: "controla muitas outras glândulas", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "Glândula pineal", makes: 'melatonin', does: "o ritmo de sono e vigília", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "Glândula tireoide", makes: "T₃ e T₄ (hormônios da tireoide); calcitonina", does: "define a taxa metabólica", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "Glândulas paratireoides", makes: "paratormônio (PTH)", does: "aumenta o cálcio no sangue", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "Timo", makes: 'thymosins', does: "os linfócitos T amadurecem aqui (mais ativo na infância)", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "Glândulas suprarrenais", makes: "cortisol, aldosterona; adrenalina e noradrenalina", does: "estresse, equilíbrio de sais, luta ou fuga", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "Pâncreas (ilhotas)", makes: "insulina e glucagon", does: "mantém a glicose do sangue na faixa normal", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "Gônadas", makes: "ovários: estrogênio e progesterona; testículos: testosterona", does: "características sexuais; óvulos e espermatozoides", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "um hormônio hidrossolúvel (um peptídeo) se liga a um receptor na superfície da célula" : "por dentro, um segundo mensageiro (AMPc) leva o sinal adiante")
  : (u < 0.75 ? "um hormônio lipossolúvel (um esteroide) atravessa a membrana" : "ele se liga a um receptor dentro da célula e muda quais genes são lidos");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["Hormônio do crescimento (GH)", "a maioria das células do corpo", "crescimento; construção de proteínas, uso de gordura"], ["Hormônio estimulante da tireoide (TSH)", 'thyroid', "liberação de T₃ e T₄"],
  ["Hormônio adrenocorticotrófico (ACTH)", "córtex da suprarrenal", "liberação de cortisol"], ["FSH e LH", "ovários e testículos", "produção de gametas; hormônios sexuais"],
  ["Prolactina", "glândulas mamárias", "produção de leite"],
];
export const POSTERIOR = [["Hormônio antidiurético (ADH)", 'kidneys', "reabsorção de água"], ["Ocitocina", "útero; glândulas mamárias", "contrações do parto; ejeção do leite"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["Hipotálamo", "Hipófise", "Tireoide", "Células do corpo"];
export const AXIS_H = ['TRH', 'TSH', "T₃ e T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "jejum: glicose estável" : insulinAt(t) > 0.05 ? "depois de uma refeição: a glicose sobe; as células beta liberam insulina; as células captam a glicose, o fígado armazena glicogênio"
  : glucagonAt(t) > 0.05 ? "horas depois: a glicose cai; as células alfa liberam glucagon; o fígado quebra o glicogênio" : "de volta à faixa normal";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "Zona glomerulosa (córtex)", makes: "aldosterona (um mineralocorticoide)", does: "os rins retêm Na⁺ e água e eliminam K⁺" },
  { key: 'fasc', name: "Zona fasciculada (córtex)", makes: "cortisol (um glicocorticoide)", does: "estresse prolongado: aumenta a glicose do sangue, reduz a inflamação" },
  { key: 'retic', name: "Zona reticular (córtex)", makes: 'androgens', does: "pequenas quantidades de hormônios sexuais" },
  { key: 'medulla', name: "Medula da suprarrenal", makes: "adrenalina e noradrenalina", does: "estresse de curta duração: luta ou fuga, segundos após um sinal simpático" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "dias 1–5: menstruação; o revestimento é eliminado" : d < OVULATE - 0.6 ? "fase folicular: um folículo cresce, o estrogênio sobe, o revestimento se refaz"
  : d < OVULATE + 0.8 ? "o pico de LH: ovulação, por volta do dia 14" : "fase lútea: o corpo lúteo produz progesterona; o revestimento está pronto";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["os espermatozoides chegam ao óvulo na tuba uterina", "um espermatozoide se funde com o óvulo: um zigoto", "clivagem: 2 células", "clivagem: 4 células", "clivagem: 8 células, depois uma bola de células (mórula)"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
