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
  { key: 'chem', name: "화학적", ex: "원자와 분자: 물, 단백질" },
  { key: 'cell', name: "세포", ex: "심장 근육 세포" },
  { key: 'tissue', name: "조직", ex: "심장 근육 조직: 같은 세포들이 함께 일합니다" },
  { key: 'organ', name: "오르간", ex: "심장: 여러 조직이 하나의 일을 합니다" },
  { key: 'system', name: "기관계", ex: "순환계: 심장과 혈관" },
  { key: 'organism', name: "개체", ex: "사람 전체" },
];

// ---------- directional terms, in pairs, each shown on the figure in turn ----------
export const TERMS = [
  { a: "위쪽(상)", b: "아래쪽(하)", say: "머리 쪽 / 발 쪽", ex: "머리는 목보다 위쪽에 있습니다" },
  { a: "앞쪽(배쪽)", b: "뒤쪽(등쪽)", say: "몸의 앞쪽 / 뒤쪽", ex: "가슴뼈는 심장보다 앞쪽에 있습니다" },
  { a: "안쪽(내측)", b: "바깥쪽(외측)", say: "정중선 쪽 / 정중선에서 먼 쪽", ex: "코는 눈보다 안쪽에 있습니다" },
  { a: "몸쪽(근위)", b: "먼쪽(원위)", say: "팔다리가 몸에 붙는 곳에 가까운 쪽 / 먼 쪽", ex: "팔꿈치는 손목보다 몸쪽에 있습니다" },
  { a: "얕은쪽(표층)", b: "깊은쪽(심층)", say: "몸 표면 쪽 / 표면에서 먼 쪽", ex: "피부는 근육보다 얕은 쪽에 있습니다" },
];

// ---------- the three planes ----------
export const PLANES = [
  { key: 'sagittal', name: "시상면", cuts: "오른쪽 부분과 왼쪽 부분 (정중시상면: 똑같은 두 부분)" },
  { key: 'frontal', name: "관상면(이마면)", cuts: "앞쪽 부분과 뒤쪽 부분" },
  { key: 'transverse', name: "수평면(가로면)", cuts: "위쪽 부분과 아래쪽 부분: 가로 단면" },
];

// ---------- body cavities ----------
export const CAVITIES = [
  { key: 'cranial', name: "머리뼈안(두개강)", side: 'dorsal', holds: "뇌" },
  { key: 'vertebral', name: "척추관", side: 'dorsal', holds: "척수" },
  { key: 'thoracic', name: "가슴안(흉강)", side: 'ventral', holds: "폐(가슴막강)와 심장(심장막강)" },
  { key: 'abdominal', name: "배안(복강)", side: 'ventral', holds: "위, 창자, 간, 지라, 콩팥" },
  { key: 'pelvic', name: "골반안(골반강)", side: 'ventral', holds: "방광, 곧창자, 생식 기관" },
];
export const QUADRANTS = ["오른쪽 위", "왼쪽 위", "오른쪽 아래", "왼쪽 아래"];
export const REGIONS = 9;

// ---------- the four tissue types ----------
export const TISSUES = [
  { key: 'epi', name: "상피", does: "표면을 덮고 체강 안쪽을 이루며 분비샘을 만듭니다", ex: "표피, 창자의 안쪽 면" },
  { key: 'conn', name: "결합", does: "지지하고 연결합니다. 세포가 섬유와 기질 속에 흩어져 있습니다", ex: "뼈, 연골, 지방, 혈액" },
  { key: 'mus', name: "근육", does: "수축하여 움직입니다", ex: "골격근, 심장근, 민무늬근" },
  { key: 'nerv', name: "신경", does: "전기 신호를 전달합니다", ex: "뉴런과 이를 지지하는 신경아교세포" },
];

// ---------- negative feedback: body temperature around its set point (an illustrative trace) ----------
export const SET = 37;                                   // °C, the hypothalamus's set point
export const TEMP = { span: 60, hot: 38.0, cold: 36.0 }; // the trace spans TEMP.span minutes; a hot spell, then a cold one
// two disturbances, each corrected: the trace swings toward the extreme and is pulled back to the set point
const bump = (u, a, b) => smooth(a, a + 0.08, u) * (1 - smooth(b - 0.1, b, u));
export const tempAt = u => SET + (TEMP.hot - SET) * 0.6 * bump(u, 0.08, 0.42) + (TEMP.cold - SET) * 0.6 * bump(u, 0.55, 0.9);
export const effectorAt = u => { const t = tempAt(u); return t > SET + 0.1 ? "땀이 나고 피부 혈관이 확장됩니다" : t < SET - 0.1 ? "몸이 떨리고 피부 혈관이 수축합니다" : "설정점에서"; };
export const LOOP = ["자극", "수용체", "조절 중추", "효과기", "반응"];
export const LOOP_SAY = ["체온이 올라갑니다", "피부와 뇌의 온도 수용기", "시상하부가 37 °C와 비교합니다", "땀샘, 피부 혈관", "열이 빠져나가 체온이 다시 내려갑니다"];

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
export const laborStep = u => u > 0.86 ? "출산: 자극이 멈추고 회로가 끝납니다" : `진통 ${Math.min(Math.floor(u / 0.86 * LABOR.n) + 1, LABOR.n)}: 옥시토신 증가, 수축이 더 강해집니다`;

// ---------- the eleven organ systems ----------
export const SYSTEMS = [
  { key: 'integ', name: "피부", organs: "피부, 털, 손발톱", does: "보호하고 체온을 조절합니다" },
  { key: 'skel', name: "골격", organs: "뼈, 연골, 인대", does: "몸을 지탱하고 보호하며 칼슘을 저장하고 혈액 세포를 만듭니다" },
  { key: 'musc', name: "근육", organs: "골격근, 힘줄", does: "몸을 움직이고 열을 만듭니다" },
  { key: 'nerv', name: "신경", organs: "뇌, 척수, 신경", does: "전기 신호로 빠르게 조절합니다" },
  { key: 'endo', name: "내분비", organs: "뇌하수체, 갑상샘, 부신, 이자", does: "호르몬으로 느리게 조절합니다" },
  { key: 'cardio', name: "순환", organs: "심장, 혈관, 혈액", does: "산소, 영양소, 노폐물을 운반합니다" },
  { key: 'lymph', name: "림프와 면역", organs: "림프절과 림프관, 지라, 가슴샘", does: "체액을 되돌리고 몸을 방어합니다" },
  { key: 'resp', name: "호흡", organs: "기도, 폐", does: "산소를 들이고 이산화 탄소를 내보냅니다" },
  { key: 'dig', name: "소화", organs: "입에서 항문까지, 간, 이자", does: "음식물을 분해하고 흡수합니다" },
  { key: 'urin', name: "비뇨", organs: "콩팥, 요관, 방광, 요도", does: "혈액을 거르고 물, 염분, pH의 균형을 맞춥니다" },
  { key: 'repro', name: "생식", organs: "난소 또는 정소와 그 관", does: "자손을 만듭니다" },
];
