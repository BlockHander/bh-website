// Movement and levers: every number the pages quote and the figure draws. Anatomical terms are the standard ones
// (OpenStax Anatomy and Physiology 2e, ch. 1 and 9); levers are moments about a fulcrum. The stature distribution, the
// limb lengths and loads of the neck, calf-raise and biceps-curl levers are hypothetical, and the text says so; the
// saddle-height rule (0.883 × inseam) is a coaching rule of thumb. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { position: 16, planes: 15, flex: 16, abduct: 16, other: 15, squat: 8, anthro: 12, classes: 15, ma: 12, neck: 8, calf: 8, curl: 8 };
export const STILL = { position: 2, planes: 2, flex: 2, abduct: 2, other: 2.5, squat: 4, anthro: 3, classes: 1, ma: 3, neck: 2, calf: 2, curl: 2.6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const swing = u => Math.sin(Math.PI * u) ** 2;                     // 0 → 1 → 0 over one stretch: out and back
export const G = 9.8;
export const rad = d => d * Math.PI / 180;
const wave = (u, [lo, hi]) => { const v = Math.sin(2 * Math.PI * u); return v > 0 ? hi * v : -lo * v; };   // 0 → hi → 0 → lo → 0

// ---------- anatomical position and directional terms ----------
export const DIRS = [
  { key: 'supinf', pair: ["위쪽(상)", "아래쪽(하)"], is: "머리 쪽 / 발 쪽", ex: "머리는 가슴보다 위쪽에 있습니다" },
  { key: 'antpost', pair: ["앞쪽", "뒤쪽"], is: "몸의 앞쪽 / 뒤쪽", ex: "복장뼈는 척추보다 앞쪽에 있습니다" },
  { key: 'medlat', pair: ["안쪽(내측)", "바깥쪽(외측)"], is: "정중선 쪽으로 / 정중선에서 멀어지는 쪽으로", ex: "엄지발가락은 새끼발가락보다 안쪽에 있습니다" },
  { key: 'proxdist', pair: ["몸쪽(근위)", "먼쪽(원위)"], is: "팔다리가 몸통에 붙은 곳에 더 가까이 / 더 멀리", ex: "팔꿈치는 손목보다 몸쪽에 있습니다" },
];
export const MORE_DIRS = [["표층 / 심층", "몸 표면에 더 가까이 / 더 멀리"], ["등쪽 / 배쪽", "등 쪽 / 앞쪽 (손은 손등, 발은 발등)"], ["발바닥쪽 / 손바닥쪽", "발바닥 / 손바닥"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "시상면", divides: "왼쪽과 오른쪽", axis: "좌우(관상) 축", moves: "굴곡과 신전, 배측 굴곡과 저측 굴곡", ex: "달리기, 앞구르기, 바이셉스 컬" },
  { key: 'frontal', name: "관상면(이마면)", divides: "앞과 뒤", axis: "앞뒤(시상) 축", moves: "외전과 내전, 측굴, 내번과 외번", ex: "옆돌기, 팔벌려뛰기" },
  { key: 'transverse', name: "가로(수평)면", divides: "위와 아래", axis: "세로(수직) 축", moves: "회전, 회내와 회외, 수평 외전과 수평 내전", ex: "원반던지기 턴, 골프 스윙, 피루엣" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "어깨 관절의 굽힘과 폄", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "팔꿈치 관절의 굽힘과 폄", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "무릎 관절의 굽힘과 폄", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "발등굽힘과 발바닥굽힘", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "굽힘", is: "시상면에서 관절의 각도가 줄어드는 것(굽힘)" },
  { name: "확장", is: "관절의 각도가 늘어나는 것(펴짐), 과신전은 해부학적 자세를 넘어섬" },
  { name: "벌림", is: "관상면에서 팔다리를 정중선에서 멀어지게 움직이는 것" },
  { name: "모음", is: "팔다리를 몸의 중심선 쪽으로 움직이기" },
  { name: "회전", is: "분절의 긴 축을 중심으로 도는 것: 내측(안쪽) 또는 외측(바깥쪽)" },
  { name: "휘돌림", is: "굴곡, 외전, 신전, 내전을 합쳐 팔다리 끝을 원으로 움직이는 것으로, 팔다리가 원뿔을 그림" },
  { name: "발등굽힘", is: "발등을 정강이 쪽으로 가져오는 것" },
  { name: "발바닥굽힘", is: "발끝을 정강이에서 멀어지게 펴는 것으로, 까치발로 설 때처럼" },
];
export const FRONTAL = [
  { key: 'armab', name: "어깨 관절의 벌림과 모음", range: [0, 160] },
  { key: 'legab', name: "엉덩 관절의 벌림과 모음", range: [0, 45] },
  { key: 'neckrot', name: "머리(목에서)의 회전", range: [-70, 70] },
  { key: 'circum', name: "어깨의 휘돌림", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "엎침과 뒤침", is: "손바닥이 아래(회내) 또는 위(회외)를 향하도록 아래팔을 돌리는 것으로, 요골이 척골 위로 교차함", range: [0, 180] },
  { key: 'inv', name: "안쪽 번짐과 가쪽 번짐", is: "발바닥을 안쪽(내번) 또는 바깥쪽(외번)으로 돌리는 것", range: [-25, 15] },
  { key: 'elev', name: "올림과 내림", is: "어깨 이음뼈를 올리고(으쓱) 내리는 것", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "발바닥굽힘" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "왼쪽으로 회전" : "오른쪽으로 회전" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["가쪽 굽힘", "몸통이나 목을 옆으로 굽히기"], ["수평 벌림 / 수평 모음", "수평면에서 든 팔을 뒤로 / 앞으로 움직이는 것"], ["내밂 / 들임", "어깨 이음뼈를 앞으로 / 뒤로 움직이는 것"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "엉덩 관절", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "큰볼기근, 햄스트링(내려갈 때 신장성, 올라올 때 단축성)" },
  { joint: "무릎", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "대퇴사두근(내려갈 때 신장성, 올라올 때 단축성)" },
  { joint: "발목 관절", down: 'dorsiflexion', up: "발바닥굽힘", plane: 'sagittal', agonist: "비복근과 가자미근(내려갈 때 신장성, 올라올 때 단축성)" },
];

// ---------- HL: anthropometry (a hypothetical stature distribution) ----------
export const STAT = { mean: 170, sd: 9 };                                 // cm
export const Z = { 5: -1.645, 25: -0.674, 50: 0, 75: 0.674, 95: 1.645 };
export const PCTS = [5, 25, 50, 75, 95];
export const statureAt = p => STAT.mean + Z[p] * STAT.sd;
export const SEAT = { inseam: 80, k: 0.883 };
export const SEAT_CM = SEAT.inseam * SEAT.k;

// ---------- levers ----------
export const CLASSES = [
  { key: 'first', name: "1종", order: "힘점과 작용점 사이에 받침점이 있음", body: "고리뒤통수관절에서 머리를 끄덕임, 삼두근이 팔꿈치를 폄", other: "시소, 가위" },
  { key: 'second', name: "2종", order: "받침점과 힘점 사이에 작용점이 있음", body: "까치발 들기(발바닥굽힘)", other: "외바퀴 수레, 호두까기" },
  { key: 'third', name: "3종", order: "받침점과 작용점 사이에 힘점이 있음", body: "이두근이 팔꿈치를 굽힘, 몸의 대부분의 관절", other: "낚싯대, 하키 스틱" },
];
export const MNEMONIC = "FLE 123: 받침점(Fulcrum), 하중(Load), 힘(Effort) 중 가운데에 있는 것이 1종, 2종, 3종 지레를 만듭니다";
// the sliding-fulcrum beam: load at one end, effort at the other
export const BEAM = { len: 12, load: 100, cm: 10 };                       // figure units; N; cm per unit
export const maAt = fx => (BEAM.len - fx) / fx;                           // effort arm / load arm
export const effortAt = fx => BEAM.load / maAt(fx);
export const fulcrumAt = u => 2 + 8 * swing(u);
// first class: the head on the neck (hypothetical)
export const NECK = { kg: 5, load: 2, effort: 4 };                         // kg; cm from the joint
export const NECK_W = NECK.kg * G, NECK_E = NECK_W * NECK.load / NECK.effort, NECK_MA = NECK.effort / NECK.load;
// second class: a calf raise on one foot (hypothetical)
export const CALF = { kg: 70, load: 12, effort: 17 };                      // cm from the ball of the foot
export const CALF_W = CALF.kg * G, CALF_E = CALF_W * CALF.load / CALF.effort, CALF_MA = CALF.effort / CALF.load;
// third class: a biceps curl (hypothetical)
export const CURL = { kg: 8, load: 35, effort: 4 };                        // cm from the elbow
export const CURL_W = CURL.kg * G, CURL_E = CURL_W * CURL.load / CURL.effort, CURL_MA = CURL.effort / CURL.load, CURL_SPEED = CURL.load / CURL.effort;
export const CURL_ANG = [10, 120];
export const curlAt = u => CURL_ANG[0] + (CURL_ANG[1] - CURL_ANG[0]) * swing(u);
