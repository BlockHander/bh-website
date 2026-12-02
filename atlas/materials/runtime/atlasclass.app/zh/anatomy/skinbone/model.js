// Skin, bones and joints: every number the pages quote and the figure draws. Anatomy is the textbook's (OpenStax
// Anatomy and Physiology 2e, ch. 5–9): the layers of the skin, 206 bones (80 axial, 126 appendicular), the joint
// classes, the rule of nines. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { longbone: 20, skin: 16, burns: 24, osteon: 12, remodel: 16, skeleton: 12, joints: 8 };
export const STILL = { longbone: 3, skin: 6, burns: 9, osteon: 4, remodel: 5, skeleton: 2, joints: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- a long bone, its parts lit one by one ----------
export const BONE = [
  { key: 'diaphysis', name: "骨干", does: "骨的中段:围绕骨髓腔的一根密质骨管" },
  { key: 'epiphysis', name: "骨骺", does: "两端:外面是薄薄一层密质骨,里面是松质骨" },
  { key: 'plate', name: "骺板", does: "骨在这里长长的透明软骨;停止生长后变成一条线" },
  { key: 'cavity', name: "骨髓腔", does: "骨干的中空部分,成人的骨髓腔里充满黄(脂肪)骨髓" },
  { key: 'cartilage', name: "关节软骨", does: "覆盖在骨端与其他骨相接处的透明软骨" },
  { key: 'periosteum', name: "骨膜", does: "包在外面的坚韧膜,含有血管和神经" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "角质层", is: "充满角蛋白的死亡扁平细胞,从表面脱落" },
  { key: 'lucidum', name: "透明层", is: "一层透明的细胞,只存在于手掌和脚掌的厚皮肤中" },
  { key: 'granulosum', name: "颗粒层", is: "细胞变扁并充满角蛋白;它们在这里死亡" },
  { key: 'spinosum', name: "棘层", is: "细胞由桥粒相连(“带刺”);树突状细胞负责免疫" },
  { key: 'basale', name: "基底层", is: "一排正在分裂的干细胞,还有黑色素细胞和默克尔细胞" },
];
export const LAYERS = [
  { key: 'epidermis', name: "表皮", is: "角化的复层扁平上皮,没有血管" },
  { key: 'dermis', name: "真皮", is: "结缔组织:胶原纤维和弹性纤维、血管、神经、腺体、毛囊" },
  { key: 'hypodermis', name: "皮下组织", is: "在皮肤本体之下:脂肪和疏松结缔组织,把皮肤固定住" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "头颈部", pc: 9 },
  { key: 'armR', name: "右臂", pc: 9 },
  { key: 'armL', name: "左臂", pc: 9 },
  { key: 'front', name: "躯干前面", pc: 18 },
  { key: 'back', name: "躯干后面", pc: 18 },
  { key: 'legR', name: "右腿", pc: 18 },
  { key: 'legL', name: "左腿", pc: 18 },
  { key: 'perineum', name: "会阴", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "一度(浅层)", reaches: "仅表皮受累:发红、疼痛,没有水疱(晒伤)" },
  { name: "二度(部分厚度)", reaches: "表皮和一部分真皮受累:有水疱,非常疼痛" },
  { name: "三度(全层)", reaches: "穿透真皮:发白或焦黑,疼痛很轻(神经末梢被破坏)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "成骨细胞", does: "造骨:分泌基质,基质随后钙化" },
  { key: 'osteocyte', name: "骨细胞", does: "位于骨陷窝中的成熟骨细胞;维持基质并感受应力" },
  { key: 'osteoclast', name: "破骨细胞", does: "大型多核细胞;溶解骨(骨吸收)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "静止的骨表面" : u < 0.45 ? "破骨细胞吸收骨:钙被释放到血液中" : u < 0.5 ? "破骨细胞离开" : u < 0.95 ? "成骨细胞分泌新的基质" : "小坑被重新填满";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["听小骨", 6], ['hyoid', 1], ["脊柱", 26], ["胸廓(肋骨和胸骨)", 25]];
export const APPEND = [["上肢带骨", 4], ["上肢骨", 60], ["下肢带骨(骨盆带)", 2], ["下肢骨", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "纤维性", bound: "致密结缔组织,没有关节腔", moves: "大多不能活动(不动关节)", ex: "颅骨的缝" },
  { name: "软骨性", bound: "软骨,没有关节腔", moves: "稍能活动(微动关节)", ex: "椎间盘、耻骨联合" },
  { name: "滑膜性", bound: "关节囊内有充满液体的关节腔", moves: "可自由活动(动关节)", ex: "膝、肩、肘" },
];
export const SYNOVIAL = [['hinge', "一个轴", "肘、膝"], ['pivot', "绕一个轴转动", "寰椎在枢椎上转动(摇头说“不”)"], ['ball-and-socket', "所有的轴", "肩、髋"],
  ['condyloid', "两个轴", "腕(桡腕关节)"], ['saddle', "两个轴", "拇指根部"], ['plane', 'gliding', "腕骨之间"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
