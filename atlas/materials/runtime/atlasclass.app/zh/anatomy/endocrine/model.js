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
  { key: 'hypothalamusE', name: "下丘脑", makes: "释放激素和抑制激素;ADH 和催产素", does: "把神经系统与内分泌系统联系起来", at: [0, 8.3, 0] },
  { key: 'pituitaryE', name: "垂体", makes: "生长激素、TSH、ACTH、FSH、LH、催乳素;储存并释放 ADH 和催产素", does: "控制许多其他腺体", at: [0, 8.05, 0.2] },
  { key: 'pineal', name: "松果体", makes: 'melatonin', does: "睡眠与觉醒的节律", at: [0, 8.4, -0.3] },
  { key: 'thyroidE', name: "甲状腺", makes: "T₃ 和 T₄(甲状腺激素);降钙素", does: "设定代谢率", at: [0, 7.45, 0.22] },
  { key: 'parathyroid', name: "甲状旁腺", makes: "甲状旁腺激素(PTH)", does: "使血钙升高", at: [0, 7.45, 0.05] },
  { key: 'thymus', name: "胸腺", makes: 'thymosins', does: "T 细胞在此成熟(在儿童期最活跃)", at: [0, 6.8, 0.35] },
  { key: 'adrenalE', name: "肾上腺", makes: "皮质醇、醛固酮;肾上腺素和去甲肾上腺素", does: "应激、盐平衡、战斗或逃跑", at: [0.45, 5.6, -0.2] },
  { key: 'pancreasE', name: "胰(胰岛)", makes: "胰岛素和胰高血糖素", does: "使血糖保持在正常范围内", at: [0.15, 5.3, 0] },
  { key: 'gonads', name: "性腺", makes: "卵巢:雌激素和孕激素;睾丸:睾酮", does: "性征;卵子和精子", at: [0.55, 4.3, 0.1] },
];

// ---------- 5.1 how hormones act ----------
export const recStep = u => u < 0.5
  ? (u < 0.25 ? "水溶性激素(肽类)与细胞表面的受体结合" : "在细胞内,第二信使(cAMP)继续传递信号")
  : (u < 0.75 ? "脂溶性激素(类固醇)穿过细胞膜" : "它与细胞内的受体结合,改变哪些基因被读取");

// ---------- 5.2 the pituitary ----------
export const ANTERIOR = [
  ["生长激素(GH)", "大多数体细胞", "生长;合成蛋白质,利用脂肪"], ["促甲状腺激素(TSH)", 'thyroid', "T₃ 和 T₄ 的释放"],
  ["促肾上腺皮质激素(ACTH)", "肾上腺皮质", "皮质醇的释放"], ["FSH 和 LH", "卵巢和睾丸", "配子的生成;性激素"],
  ["催乳素", "乳腺", "产生乳汁"],
];
export const POSTERIOR = [["抗利尿激素(ADH)", 'kidneys', "水的重吸收"], ["催产素", "子宫;乳腺", "分娩时的宫缩;乳汁排出"]];

// ---------- 5.3 negative feedback: the thyroid axis (level relative, 0 to 1) ----------
export const AXIS = ["下丘脑", "垂体", "甲状腺", "体细胞"];
export const AXIS_H = ['TRH', 'TSH', "T₃ 和 T₄"];
export const levelAt = u => 0.5 - 0.32 * Math.cos(2 * Math.PI * u);     // thyroid hormone in the blood, relative
export const driveAt = u => 1 - levelAt(u);                              // release down the axis: high when the level is low

// ---------- 5.4 blood glucose after a meal (illustrative: mg/dL against hours) ----------
export const GLU = { fast: 90, meal: 0.5, rise: 50, dip: 15, span: 5, normal: [70, 100], diabetes: 126 };
export const gluAt = t => GLU.fast + GLU.rise * smooth(GLU.meal, 1.25, t) * (1 - smooth(1.25, 3, t)) - GLU.dip * smooth(3, 3.8, t) * (1 - smooth(3.8, 5, t));
export const insulinAt = t => Math.max(0, gluAt(t) - GLU.fast) / GLU.rise;       // relative
export const glucagonAt = t => Math.max(0, GLU.fast - gluAt(t)) / GLU.dip;       // relative
export const tGlu = u => lerp(0, GLU.span, u);
export const gluSay = t => t < GLU.meal ? "空腹:血糖稳定" : insulinAt(t) > 0.05 ? "饭后:血糖升高;β 细胞释放胰岛素;细胞摄取葡萄糖,肝储存糖原"
  : glucagonAt(t) > 0.05 ? "数小时后:血糖下降;α 细胞释放胰高血糖素;肝分解糖原" : "回到正常范围";

// ---------- 5.5 the adrenal gland, outside in ----------
export const ZONES = [
  { key: 'glom', name: "球状带(皮质)", makes: "醛固酮(一种盐皮质激素)", does: "肾保留 Na⁺ 和水,排出 K⁺" },
  { key: 'fasc', name: "束状带(皮质)", makes: "皮质醇(一种糖皮质激素)", does: "长期应激:使血糖升高,抑制炎症" },
  { key: 'retic', name: "网状带(皮质)", makes: 'androgens', does: "少量性激素" },
  { key: 'medulla', name: "肾上腺髓质", makes: "肾上腺素和去甲肾上腺素", does: "短期应激:战斗或逃跑,在交感神经信号之后几秒内起作用" },
];

// ---------- 5.6 the 28-day cycle (illustrative relative levels) ----------
export const DAYS = 28, OVULATE = 14, MENSES = 5;
export const LH = d => 0.1 + 0.85 * bump(d, 13.6, 0.9);
export const FSH = d => 0.18 + 0.14 * bump(d, 3, 3) + 0.3 * bump(d, 13.6, 1);
export const EST = d => 0.12 + 0.55 * bump(d, 12.3, 2) + 0.28 * bump(d, 21, 3);
export const PROG = d => 0.05 + 0.65 * bump(d, 21, 3.3);
export const lining = d => d < MENSES ? lerp(0.7, 0.2, d / MENSES) : 0.2 + 0.8 * smooth(MENSES, 21, d) - 0.3 * smooth(25, 28, d);
export const dayAt = u => lerp(0, DAYS, u);
export const phase = d => d < MENSES ? "第 1–5 天:月经;子宫内膜脱落" : d < OVULATE - 0.6 ? "卵泡期:一个卵泡生长,雌激素上升,子宫内膜重建"
  : d < OVULATE + 0.8 ? "LH 峰:排卵,约在第 14 天" : "黄体期:黄体分泌孕激素;子宫内膜准备就绪";

// ---------- 5.7 fertilization and the first week ----------
export const CHROMO = { gamete: 23, zygote: 46 };
export const FERT = ["精子在输卵管中到达卵子", "一个精子与卵子融合:形成受精卵", "卵裂:2 个细胞", "卵裂:4 个细胞", "卵裂:8 个细胞,然后成为一团细胞(桑椹胚)"];
export const fertAt = u => Math.min(Math.floor(u * FERT.length), FERT.length - 1);
export const WEEKS = 38;    // from fertilization (about 40 from the last menstrual period)
