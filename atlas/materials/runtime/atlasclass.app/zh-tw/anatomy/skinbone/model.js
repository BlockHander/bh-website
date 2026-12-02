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
  { key: 'diaphysis', name: "骨幹", does: "長骨的中段:緻密骨圍成的管,包住骨髓腔" },
  { key: 'epiphysis', name: "骨骺", does: "兩端:內部是海綿骨,外面包著薄薄一層緻密骨" },
  { key: 'plate', name: "骨骺板", does: "骨在這裡增長的透明軟骨;生長停止後只剩一條線" },
  { key: 'cavity', name: "骨髓腔", does: "骨幹中空的部分,成人時充滿黃(脂肪)骨髓" },
  { key: 'cartilage', name: "關節軟骨", does: "覆蓋在兩端、與其他骨相接處的透明軟骨" },
  { key: 'periosteum', name: "骨膜", does: "包在外面的堅韌膜,帶有血管與神經" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "角質層", is: "充滿角蛋白的死亡扁平細胞,從表面脫落" },
  { key: 'lucidum', name: "透明層", is: "一層透明的細胞,只出現在手掌與腳底的厚皮膚" },
  { key: 'granulosum', name: "顆粒層", is: "細胞變扁並充滿角蛋白;在這裡死亡" },
  { key: 'spinosum', name: "棘狀層", is: "細胞以橋粒相連(「帶刺」);還有負責免疫的樹突細胞" },
  { key: 'basale', name: "基底層", is: "一排正在分裂的幹細胞,還有黑色素細胞與默克細胞" },
];
export const LAYERS = [
  { key: 'epidermis', name: "表皮", is: "角質化的複層扁平上皮,沒有血管" },
  { key: 'dermis', name: "真皮", is: "結締組織:膠原纖維與彈性纖維、血管、神經、腺體、毛囊" },
  { key: 'hypodermis', name: "皮下組織", is: "在皮膚本身之下:脂肪與疏鬆結締組織,把皮膚固定住" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "頭頸部", pc: 9 },
  { key: 'armR', name: "右臂", pc: 9 },
  { key: 'armL', name: "左臂", pc: 9 },
  { key: 'front', name: "軀幹前面", pc: 18 },
  { key: 'back', name: "軀幹後面", pc: 18 },
  { key: 'legR', name: "右腿", pc: 18 },
  { key: 'legL', name: "左腿", pc: 18 },
  { key: 'perineum', name: "會陰", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "第一度(表淺)", reaches: "只傷到表皮:發紅、疼痛、沒有水泡(曬傷)" },
  { name: "第二度(部分皮層)", reaches: "傷到表皮和部分真皮:水泡、非常痛" },
  { name: "第三度(全層)", reaches: "穿透真皮:發白或焦黑,不太痛(神經末梢已被破壞)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "成骨細胞", does: "造骨:分泌基質,之後鈣化" },
  { key: 'osteocyte', name: "骨細胞", does: "位於骨陷窩中的成熟骨細胞;維持基質並感受應力" },
  { key: 'osteoclast', name: "破骨細胞", does: "體積大、多核;溶解骨(骨質吸收)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "靜止的骨表面" : u < 0.45 ? "破骨細胞吸收骨質:鈣釋放到血液中" : u < 0.5 ? "破骨細胞離開" : u < 0.95 ? "成骨細胞分泌新的基質" : "凹坑被重新填滿";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["聽小骨", 6], ['hyoid', 1], ["脊椎", 26], ["胸廓(肋骨與胸骨)", 25]];
export const APPEND = [["肩帶", 4], ["上肢", 60], ["骨盆帶", 2], ["下肢", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "纖維性", bound: "緻密結締組織,沒有關節腔", moves: "大多不能動(不動關節)", ex: "顱骨的縫合" },
  { name: "軟骨性", bound: "軟骨,沒有關節腔", moves: "稍可活動(微動關節)", ex: "椎間盤、恥骨聯合" },
  { name: "滑液性", bound: "關節囊內有充滿液體的關節腔", moves: "可自由活動(可動關節)", ex: "膝、肩、肘" },
];
export const SYNOVIAL = [['hinge', "1 個軸", "肘、膝"], ['pivot', "繞 1 個軸轉動", "寰椎在樞椎上轉動(搖頭表示「不」)"], ['ball-and-socket', "所有軸", "肩、髖"],
  ['condyloid', "2 個軸", "腕(橈腕關節)"], ['saddle', "2 個軸", "拇指的基部"], ['plane', 'gliding', "腕骨之間"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
