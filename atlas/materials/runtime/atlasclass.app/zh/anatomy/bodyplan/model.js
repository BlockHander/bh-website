// The body's plan: every number the pages quote and the figure draws. The levels, terms, planes, cavities, tissues and
// organ systems are the textbook ones (OpenStax Anatomy and Physiology 2e, ch. 1 and 4). Body temperature's set point
// (37 °C) is the textbook figure; the temperature trace and the contraction trace are made-up illustrations of the
// pattern, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { levels: 24, terms: 24, planes: 18, cavities: 20, tissues: 16, negative: 20, positive: 16, systems: 33 };
export const STILL = { levels: 10, terms: 2, planes: 8, cavities: 4, tissues: 3, negative: 6, positive: 13, systems: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the levels of organization, smallest to largest (one example climbed: the heart) ----------
export const LEVELS = [
  { key: 'chem', name: "化学水平", ex: "原子和分子:水、蛋白质" },
  { key: 'cell', name: "细胞水平", ex: "一个心肌细胞" },
  { key: 'tissue', name: "组织水平", ex: "心肌组织:相似的细胞协同工作" },
  { key: 'organ', name: "管风琴", ex: "心脏:由几种组织构成,完成一项功能" },
  { key: 'system', name: "器官系统水平", ex: "心血管系统:心脏和血管" },
  { key: 'organism', name: "个体水平", ex: "完整的人" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "上", b: "下", say: "朝向头部 / 朝向足部", ex: "头在颈的上方" },
  { a: "前(腹侧)", b: "后(背侧)", say: "朝向前面 / 朝向后面", ex: "胸骨在心脏的前方" },
  { a: "内侧", b: "外侧", say: "靠近正中线 / 远离正中线", ex: "鼻在眼的内侧" },
  { a: "近端", b: "远端", say: "离肢体与躯干连接处较近 / 较远", ex: "肘在腕的近端" },
  { a: "浅", b: "深", say: "靠近体表 / 远离体表", ex: "皮肤在肌肉的浅面" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "矢状面", cuts: "分为左右两部分(正中矢状面:左右两半相等)" },
  { key: 'frontal', name: "冠状面(额状面)", cuts: "分为前(腹侧)后(背侧)两部分" },
  { key: 'transverse', name: "横断面(水平面)", cuts: "分为上、下两部分:即横截面" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "颅腔", side: 'dorsal', holds: "大脑" },
  { key: 'vertebral', name: "椎管", side: 'dorsal', holds: "容纳脊髓" },
  { key: 'thoracic', name: "胸腔", side: 'ventral', holds: "肺(在胸膜腔内)和心脏(在心包腔内)" },
  { key: 'abdominal', name: "腹腔", side: 'ventral', holds: "胃、肠、肝、脾、肾" },
  { key: 'pelvic', name: "盆腔", side: 'ventral', holds: "膀胱、直肠、生殖器官" },
];
export const QUADRANTS = ["右上", "左上", "右下", "左下"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "上皮组织", does: "覆盖体表、衬于腔道内面;形成腺体", ex: "表皮、消化道的内壁" },
  { key: 'conn', name: "结缔组织", does: "起支持和连接作用;细胞散布在由纤维和基质构成的细胞外基质中", ex: "骨、软骨、脂肪、血液" },
  { key: 'mus', name: "肌肉", does: "收缩以产生运动", ex: "骨骼肌、心肌和平滑肌" },
  { key: 'nerv', name: "神经组织", does: "传导电信号", ex: "神经元和支持它们的神经胶质细胞" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "出汗;皮肤血管扩张" : t < SET - 0.1 ? "寒战;皮肤血管收缩" : "在设定点上"; };
export const LOOP = ["刺激", "受体", "控制中枢", "效应器", "反应"];
export const LOOP_SAY = ["体温升高", "皮肤和脑中的温度感受器", "下丘脑把体温与 37 °C 比较", "汗腺;皮肤血管", "热量散失:体温回落"];

// ---------- positive feedback: contractions in labor, each stronger than the last (illustrative) ----------
// the head presses the cervix → stretch receptors → hypothalamus → posterior pituitary releases oxytocin → stronger
// contractions → more pressure. Ends with the birth.
export const LABOR = { n: 6, grow: 1.35 };
export const PEAKS = Array.from({ length: LABOR.n }, (_, i) => LABOR.grow ** i);
export const laborAt = u => {   // contraction strength over one run: n contractions, each stronger, then the birth
  if (u > 0.86) return 0;
  const x = u / 0.86 * LABOR.n, i = Math.floor(x), f = x - i;
  return PEAKS[Math.min(i, LABOR.n - 1)] * Math.sin(Math.PI * f) ** 2;
};
export const laborStep = u => u > 0.86 ? "分娩:牵张消失,回路结束" : `第 ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)} 次宫缩:催产素增多,宫缩增强`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "皮肤系统", organs: "皮肤、毛发、指甲", does: "保护身体;调节体温" },
  { key: 'skel', name: "骨骼系统", organs: "骨、软骨、韧带", does: "支持和保护身体;储存钙;生成血细胞" },
  { key: 'musc', name: "肌肉系统", organs: "骨骼肌、肌腱", does: "使身体运动;产生热量" },
  { key: 'nerv', name: "神经组织", organs: "脑、脊髓、神经", does: "通过电信号进行快速调控" },
  { key: 'endo', name: "内分泌系统", organs: "垂体、甲状腺、肾上腺、胰腺", does: "通过激素进行缓慢调控" },
  { key: 'cardio', name: "心血管系统", organs: "心脏、血管、血液", does: "运输氧、营养物质和废物" },
  { key: 'lymph', name: "淋巴与免疫系统", organs: "淋巴结和淋巴管、脾、胸腺", does: "回收组织液;抵御病原体" },
  { key: 'resp', name: "呼吸系统", organs: "气道、肺", does: "吸入氧;排出二氧化碳" },
  { key: 'dig', name: "消化系统", organs: "从口到肛门;肝、胰", does: "分解食物并吸收养分" },
  { key: 'urin', name: "泌尿系统", organs: "肾、输尿管、膀胱、尿道", does: "过滤血液;调节水、盐和 pH" },
  { key: 'repro', name: "生殖系统", organs: "卵巢或睾丸,以及它们的导管", does: "繁衍后代" },
];
