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
  { key: 'hypothalamusE', name: "下視丘", makes: "釋放激素與抑制激素;ADH 與催產素", does: "連結神經系統與內分泌系統", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "腦下垂體", makes: "生長激素、TSH、ACTH、FSH、LH、泌乳素;儲存並釋放 ADH 與催產素", does: "控制許多其他腺體", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "松果體", makes: 'melatonin', does: "睡眠與清醒的節律", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "甲狀腺", makes: "T₃ 與 T₄(甲狀腺素);降鈣素", does: "決定代謝率", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "副甲狀腺", makes: "副甲狀腺素(PTH)", does: "提高血鈣", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "胸腺", makes: 'thymosins', does: "T 細胞在此成熟(兒童時期最活躍)", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "腎上腺", makes: "皮質醇、醛固酮;腎上腺素與正腎上腺素", does: "壓力、鹽類平衡、戰或逃反應", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "胰臟(胰島)", makes: "胰島素與升糖素", does: "使血糖維持在正常範圍", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "性腺", makes: "卵巢:雌激素與黃體素;睪丸:睪固酮", does: "性徵;卵子與精子", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "水溶性激素(一種胜肽)結合在細胞表面的受體上" : "在細胞內,第二傳訊者(cAMP)把訊號繼續傳下去")
  : (u < 0.75 ? "脂溶性激素(一種類固醇)穿過細胞膜" : "它與細胞內的受體結合,改變哪些基因被讀取");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["生長激素(GH)", "大部分的身體細胞", "生長;建造蛋白質、利用脂肪"], ["促甲狀腺激素(TSH)", 'thyroid', "釋放 T₃ 與 T₄"],
  ["促腎上腺皮質激素(ACTH)", "腎上腺皮質", "釋放皮質醇"], ["FSH 與 LH", "卵巢與睪丸", "配子的生成;性激素"],
  ["泌乳素", "乳腺", "製造乳汁"],
];
export const POSTERIOR = [["抗利尿激素(ADH)", 'kidneys', "水的再吸收"], ["催產素", "子宮;乳腺", "分娩的宮縮;乳汁排出"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["下視丘", "腦下垂體", "甲狀腺", "身體細胞"];
export const AXIS_H = ['TRH', 'TSH', "T₃ 與 T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "空腹:血糖穩定" : insulinAt(t) > 0.05 ? "餐後:血糖上升;β 細胞釋放胰島素;細胞吸收葡萄糖,肝臟儲存肝醣"
  : glucagonAt(t) > 0.05 ? "幾小時後:血糖下降;α 細胞釋放升糖素;肝臟分解肝醣" : "回到正常範圍";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "絲球帶(皮質)", makes: "醛固酮(一種礦物性皮質素)", does: "腎臟保留 Na⁺ 與水,排出 K⁺" },
  { key: 'fasc', name: "束狀帶(皮質)", makes: "皮質醇(一種糖皮質素)", does: "長期壓力:提高血糖,抑制發炎" },
  { key: 'retic', name: "網狀帶(皮質)", makes: 'androgens', does: "少量的性激素" },
  { key: 'medulla', name: "腎上腺髓質", makes: "腎上腺素與正腎上腺素", does: "短期壓力:戰或逃反應,在交感神經訊號後幾秒內發生" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "第 1–5 天:月經;子宮內膜剝落" : d < OVULATE - 0.6 ? "濾泡期:一個濾泡長大,雌激素上升,子宮內膜重建"
  : d < OVULATE + 0.8 ? "LH 高峰:排卵,約在第 14 天" : "黃體期:黃體製造黃體素;子宮內膜準備就緒";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["精子在輸卵管中到達卵子", "一個精子與卵子融合:形成受精卵", "卵裂:2 個細胞", "卵裂:4 個細胞", "卵裂:8 個細胞,然後形成一團細胞(桑椹胚)"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
