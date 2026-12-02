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
  { key: 'diaphysis', name: "뼈몸통", does: "골수강을 둘러싼 치밀뼈의 관 모양 부분" },
  { key: 'epiphysis', name: "뼈끝", does: "양 끝: 얇은 치밀뼈 껍질 속의 해면뼈" },
  { key: 'plate', name: "골단판(성장판)", does: "뼈가 길이 방향으로 자라는 유리 연골이며, 성장이 멈추면 선으로 남습니다" },
  { key: 'cavity', name: "골수강", does: "뼈몸통의 빈 곳이며, 성인에서는 황색(지방) 골수로 차 있습니다" },
  { key: 'cartilage', name: "관절 연골", does: "다른 뼈와 만나는 끝을 덮는 유리 연골" },
  { key: 'periosteum', name: "골막", does: "혈관과 신경이 있는, 바깥쪽을 덮는 질긴 막" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "각질층", is: "케라틴으로 가득한 죽은 납작한 세포이며 표면에서 떨어져 나갑니다" },
  { key: 'lucidum', name: "투명층", is: "투명한 층이며 손바닥과 발바닥의 두꺼운 피부에만 있습니다" },
  { key: 'granulosum', name: "과립층", is: "세포가 납작해지고 케라틴으로 차며, 여기서 죽습니다" },
  { key: 'spinosum', name: "가시층", is: "세포가 데스모솜으로 연결되어 있고(“가시” 모양), 면역을 위한 수지상 세포가 있습니다" },
  { key: 'basale', name: "기저층", is: "분열하는 줄기세포 한 줄이며, 멜라닌 세포와 메르켈 세포가 함께 있습니다" },
];
export const LAYERS = [
  { key: 'epidermis', name: "표피", is: "각질화된 중층 편평 상피이며 혈관이 없습니다" },
  { key: 'dermis', name: "진피", is: "결합 조직: 콜라겐과 탄력 섬유, 혈관, 신경, 샘, 모낭" },
  { key: 'hypodermis', name: "피하 조직", is: "피부 본체 아래: 지방과 느슨한 결합 조직이며 피부를 고정합니다" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "머리와 목", pc: 9 },
  { key: 'armR', name: "오른팔", pc: 9 },
  { key: 'armL', name: "왼팔", pc: 9 },
  { key: 'front', name: "몸통 앞면", pc: 18 },
  { key: 'back', name: "몸통 뒷면", pc: 18 },
  { key: 'legR', name: "오른다리", pc: 18 },
  { key: 'legL', name: "왼다리", pc: 18 },
  { key: 'perineum', name: "회음부", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "1도 화상(표재성)", reaches: "표피만 손상: 붉고 아프며 물집이 없습니다(햇볕 화상)" },
  { name: "2도 화상(부분층)", reaches: "표피와 진피 일부: 물집이 생기고 매우 아픕니다" },
  { name: "3도 화상(전층)", reaches: "진피를 뚫음: 하얗거나 까맣게 탔으며 통증이 적습니다(신경 말단이 파괴됨)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "조골세포", does: "뼈를 만듭니다: 기질을 쌓고, 이것이 곧 석회화됩니다" },
  { key: 'osteocyte', name: "골세포", does: "뼈 소강에 있는 성숙한 뼈세포이며 기질을 유지하고 힘을 감지합니다" },
  { key: 'osteoclast', name: "파골세포", does: "크고 핵이 여러 개이며 뼈를 녹입니다(흡수)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "쉬고 있는 뼈 표면" : u < 0.45 ? "파골세포가 뼈를 흡수합니다: 칼슘이 혈액으로 나옵니다" : u < 0.5 ? "파골세포가 떠납니다" : u < 0.95 ? "조골세포가 새 기질을 쌓습니다" : "구덩이가 다시 채워집니다";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["청소골", 6], ['hyoid', 1], ["척추", 26], ["흉곽(갈비뼈와 복장뼈)", 25]];
export const APPEND = [["팔이음뼈", 4], ["상지", 60], ["골반(뼈반)", 2], ["하지", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "섬유성", bound: "치밀 결합 조직이며 공간이 없습니다", moves: "대부분 움직이지 않음(부동 관절)", ex: "두개골의 봉합" },
  { name: "연골성", bound: "연골이며 공간이 없습니다", moves: "약간 움직임(반관절)", ex: "척추뼈 사이 원반, 두덩결합" },
  { name: "윤활성", bound: "관절낭 안의 액체로 찬 관절강", moves: "자유롭게 움직임(가동 관절)", ex: "무릎, 어깨, 팔꿈치" },
];
export const SYNOVIAL = [['hinge', "축 하나", "팔꿈치, 무릎"], ['pivot', "한 축을 중심으로 한 회전", "고리뼈가 중쇠뼈 위에서 움직임(고개를 가로젓는 동작)"], ['ball-and-socket', "모든 축", "어깨, 엉덩이"],
  ['condyloid', "축 두 개", "손목(요골 손목 관절)"], ['saddle', "축 두 개", "엄지손가락 밑부분"], ['plane', 'gliding', "손목뼈 사이"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
