// The nervous system and senses: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 12–17): resting potential −70 mV, threshold −55 mV, peak +30 mV (12.4);
// the sodium–potassium pump's 3 Na⁺ out for 2 K⁺ in; 12 pairs of cranial and 31 pairs of spinal nerves; about 86
// billion neurons in the brain (Azevedo et al., 2009). The action-potential trace's timing is an illustration of the
// textbook shape, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { divisions: 8, neuron: 20, ap: 10, synapse: 8, brain: 30, reflex: 6, ans: 12, eye: 12 };
export const STILL = { divisions: 3, neuron: 9, ap: 3.6, synapse: 3.6, brain: 1, reflex: 2.6, ans: 3, eye: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the divisions ----------
export const NERVES = { cranial: 12, spinal: 31 };       // pairs
export const NEURONS = 86;                                // billion, in the brain

// ---------- the neuron's parts, lit in turn ----------
export const PARTS = [
  { key: 'dendrites', name: "수상돌기", does: "다른 뉴런에서 신호를 받습니다" },
  { key: 'soma', name: "세포체(소마)", does: "핵이 있고, 들어오는 신호를 합산합니다" },
  { key: 'hillock', name: "축삭 둔덕", does: "역치에 도달하면 활동 전위가 시작되는 곳" },
  { key: 'axon', name: "축삭", does: "활동전위를 세포체에서 멀리 나른다" },
  { key: 'myelin', name: "수초", does: "신경교 세포가 만든 절연체. 신호가 결절에서 결절로 건너뜁니다" },
  { key: 'terminals', name: "축삭말단", does: "시냅스에서 신경 전달 물질을 내보냅니다" },
];
export const GLIA = [
  ["별아교세포", 'CNS', "뉴런을 지지하고 혈뇌 장벽을 이루는 데 도움을 줍니다"],
  ["희소돌기아교세포", 'CNS', "각각 여러 축삭에 수초를 만듭니다"],
  ["미세아교세포", 'CNS', "뇌의 면역 세포: 찌꺼기와 미생물을 삼킵니다"],
  ["뇌실막세포", 'CNS', "뇌실을 덮고 뇌척수액을 만듭니다"],
  ["슈반 세포", 'PNS', "각각 축삭 하나의 한 구간에 수초를 만듭니다"],
  ["위성 세포", 'PNS', "신경절에서 세포체를 지지합니다"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "안정 상태: Na⁺/K⁺ 펌프가 안쪽을 음전하로 유지합니다" : t < T.cross ? "자극이 막을 역치 쪽으로 탈분극시킵니다"
  : t < T.peak ? "탈분극: 전압 개폐성 Na⁺ 통로가 열리고 Na⁺이 밀려 들어옵니다" : t < T.low ? "재분극: Na⁺ 통로가 닫히고 K⁺ 통로가 열리며 K⁺이 흘러나갑니다"
  : t < T.rest ? "과분극: K⁺ 통로가 천천히 닫힘, 불응기" : "다시 안정 상태";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "활동 전위가 축삭 말단에 도달합니다" : u < 0.3 ? "전압 개폐성 Ca²⁺ 통로가 열리고 Ca²⁺이 들어옵니다"
  : u < 0.45 ? "소포가 융합하여 신경 전달 물질을 내보냅니다(세포외 배출)" : u < 0.7 ? "신경 전달 물질이 틈을 건너 수용체에 결합하고 이온 통로가 열립니다"
  : "신경 전달 물질이 분해되거나 다시 흡수되고 신호가 끝납니다";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "전두엽", does: "계획, 판단, 수의 운동(1차 운동 피질), 말하기(브로카 영역)" },
  { key: 'parietal', name: "두정엽", does: "촉각, 온도, 몸의 위치(1차 체성 감각 피질)" },
  { key: 'temporal', name: "측두엽", does: "청각, 후각, 기억, 언어 이해(베르니케 영역)" },
  { key: 'occipital', name: "후두엽", does: 'vision' },
  { key: 'cerebellum', name: "소뇌", does: "운동의 협응, 균형, 타이밍" },
  { key: 'thalamus', name: "시상", does: "감각 신호를 피질로 중계합니다(간뇌)" },
  { key: 'hypothalamus', name: "시상하부", does: "체온, 배고픔, 갈증, 뇌하수체를 조절합니다(간뇌)" },
  { key: 'midbrain', name: "중뇌", does: "시각 반사와 청각 반사(뇌줄기)" },
  { key: 'pons', name: "뇌교", does: "대뇌와 소뇌 사이를 중계하고 호흡 리듬을 정하는 데 도움을 줍니다(뇌줄기)" },
  { key: 'medulla', name: "숨뇌", does: "심장 박동수, 혈압, 호흡(뇌줄기)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["수용체", "감각 뉴런", "통합 중추(척수)", "운동 뉴런", "효과기(근육)"];
export const ARC_SAY = ["신장 수용기가 두드림을 감지합니다", "신호가 척수 쪽으로 들어갑니다", "척수에서 운동 뉴런으로 시냅스가 이어집니다", "신호가 근육으로 나갑니다", "넙다리네갈래근이 수축하여 다리가 올라갑니다"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "교감", "부교감"],
  ["CNS에서 나가는 곳", "흉수와 요수(척수의 가슴과 허리 부분)", "뇌줄기와 천수(척수의 엉치 부분)"],
  ['ganglia', "척수에 가까움(신경절 사슬)", "표적 기관 안이나 가까이"],
  ["신경절 이전 섬유", "짧음, 아세틸콜린을 내보냄", "긺, 아세틸콜린을 내보냄"],
  ["신경절 이후 섬유", "긺, 노르에피네프린을 내보냄(대부분)", "짧음, 아세틸콜린을 내보냄"],
  ["심박수", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "빨라짐"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["각막", "투명한 앞부분, 빛을 굴절시키는 일의 대부분을 합니다"], ["홍채와 동공", "홍채 근육이 동공의 크기를 정합니다"], ["렌즈", "모양을 바꾸어 초점을 미세하게 맞춥니다"],
  ["망막", "막대세포(어두운 빛)와 원뿔세포(색, 세부), 중심와는 모두 원뿔세포"], ["시신경", "신호를 뇌로 전달하며, 눈을 나가는 곳에 맹점이 생깁니다"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["시각", "눈: 망막의 막대세포와 원뿔세포", 'light'], ["청각", "달팽이관: 유모세포", "음파"], ["평형", "안뜰과 반고리관: 유모세포", "머리의 위치와 회전"],
  ["미각", "맛봉오리: 맛세포", "음식 속의 화학 물질"], ["후각", "후각 상피: 후각 뉴런", "공기 속의 화학 물질"]];
