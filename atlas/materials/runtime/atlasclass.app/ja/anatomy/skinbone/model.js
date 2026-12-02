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
  { key: 'diaphysis', name: "骨幹", does: "骨の軸の部分：髄腔を囲む緻密骨の管" },
  { key: 'epiphysis', name: "骨端", does: "両端：薄い緻密骨の殻の内側に海綿骨がある" },
  { key: 'plate', name: "骨端板", does: "骨が長さ方向に成長する場所にある硝子軟骨。成長が止まると線になる" },
  { key: 'cavity', name: "髄腔", does: "骨幹の空洞。成人では黄色（脂肪）骨髄で満たされている" },
  { key: 'cartilage', name: "関節軟骨", does: "ほかの骨と接する両端をおおう硝子軟骨" },
  { key: 'periosteum', name: "骨膜", does: "外側をおおう丈夫な膜。血管と神経がある" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "角質層", is: "ケラチンでいっぱいの、死んだ平たい細胞。表面からはがれ落ちる" },
  { key: 'lucidum', name: "透明層", is: "透明な層。手のひらと足の裏の厚い皮膚だけにある" },
  { key: 'granulosum', name: "顆粒層", is: "細胞が平たくなり、ケラチンで満たされる。ここで死ぬ" },
  { key: 'spinosum', name: "有棘層", is: "細胞がデスモソームで結合している（「とげ状」）。免疫にはたらく樹状細胞" },
  { key: 'basale', name: "基底層", is: "分裂する幹細胞の1列。メラノサイトとメルケル細胞もある" },
];
export const LAYERS = [
  { key: 'epidermis', name: "表皮", is: "角化した重層扁平上皮。血管はない" },
  { key: 'dermis', name: "真皮", is: "結合組織：コラーゲン線維と弾性線維、血管、神経、腺、毛包" },
  { key: 'hypodermis', name: "皮下組織", is: "皮膚そのものの下：脂肪と疎性結合組織で、皮膚を固定する" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "頭部と頸部", pc: 9 },
  { key: 'armR', name: "右腕", pc: 9 },
  { key: 'armL', name: "左腕", pc: 9 },
  { key: 'front', name: "体幹の前面", pc: 18 },
  { key: 'back', name: "体幹の背面", pc: 18 },
  { key: 'legR', name: "右脚", pc: 18 },
  { key: 'legL', name: "左脚", pc: 18 },
  { key: 'perineum', name: "会陰部", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "I 度（表在性）", reaches: "表皮だけ：赤くなり、痛みがあるが、水ぶくれはない（日焼け）" },
  { name: "II 度（部分層）", reaches: "表皮と真皮の一部：水ぶくれができ、とても痛い" },
  { name: "III 度（全層）", reaches: "真皮を貫く：白くなるか黒く焦げ、痛みはほとんどない（神経終末が壊れている）" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "骨芽細胞", does: "骨をつくる：基質をつくり、それがのちに石灰化する" },
  { key: 'osteocyte', name: "骨細胞", does: "骨小腔にある成熟した骨の細胞：基質を保ち、ひずみを感じ取る" },
  { key: 'osteoclast', name: "破骨細胞", does: "大きく、多核。骨を溶かす（骨吸収）" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "休止中の骨の表面" : u < 0.45 ? "破骨細胞が骨を吸収する：カルシウムが血液に放出される" : u < 0.5 ? "破骨細胞が去る" : u < 0.95 ? "骨芽細胞が新しい基質をつくる" : "穴が埋め直される";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["耳小骨", 6], ['hyoid', 1], ["脊柱", 26], ["胸郭（肋骨と胸骨）", 25]];
export const APPEND = [["上肢帯", 4], ["上肢", 60], ["下肢帯（骨盤）", 2], ["下肢", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "線維性", bound: "密な結合組織で、腔がない", moves: "ほとんど動かない（不動関節）", ex: "頭蓋骨の縫合" },
  { name: "軟骨性", bound: "軟骨で、腔がない", moves: "わずかに動く（半関節）", ex: "椎間板、恥骨結合" },
  { name: "滑膜性", bound: "関節包の内側に、液体で満たされた関節腔がある", moves: "自由に動く（可動関節）", ex: "膝、肩、肘" },
];
export const SYNOVIAL = [['hinge', "1軸", "肘、膝"], ['pivot', "1つの軸を中心とする回転", "軸椎の上の環椎（首を横に振る動き）"], ['ball-and-socket', "すべての軸", "肩、股関節"],
  ['condyloid', "2軸", "手首（橈骨手根関節）"], ['saddle', "2軸", "親指の付け根"], ['plane', 'gliding', "手根骨のあいだ"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
