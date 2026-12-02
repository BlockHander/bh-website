// Injury: every number the pages quote and the figure draws. Injury types, healing phases and the stages of
// rehabilitation are the textbook account; return-to-sport after concussion follows the graded strategy of the
// Concussion in Sport Group (Amsterdam consensus, 2022); the acute:chronic workload ratio and its zones follow
// Gabbett (Br J Sports Med 2016). The tissue-load traces, stress–strain curves and the training diary are illustrative
// or hypothetical, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { risk: 24, overuse: 16, soft: 12, bone: 21, knee: 8, concussion: 6, warm: 12, acwr: 20, healing: 16, rehab: 15 };
export const STILL = { risk: 1, overuse: 13, soft: 9, bone: 7.5, knee: 4.5, concussion: 2.2, warm: 9, acwr: 15.4, healing: 6, rehab: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- risk factors ----------
export const RISKS = [
  { key: 'previous', kind: 'intrinsic', name: "이전 부상", why: "가장 강한 단일 예측 요인: 흉터 조직, 약화, 달라진 움직임" },
  { key: 'age', kind: 'intrinsic', name: "나이와 성장", why: "어린 선수는 성장판, 나이가 들면 느려지는 회복과 줄어드는 조직 탄성" },
  { key: 'imbalance', kind: 'intrinsic', name: "근육 불균형", why: "예: 약한 햄스트링과 강한 대퇴사두근" },
  { key: 'flex', kind: 'intrinsic', name: "유연성", why: "너무 적음(근육이 뻣뻣함) 또는 너무 많음(관절이 느슨함)" },
  { key: 'fitness', kind: 'intrinsic', name: "체력과 피로", why: "지친 근육은 관절을 덜 보호하고 기술이 흐트러짐" },
  { key: 'align', kind: 'intrinsic', name: "정렬", why: "예: 편평발, 무릎 외반, 다리 길이 차이" },
  { key: 'load', kind: 'extrinsic', name: "훈련 오류", why: "너무 많이, 너무 빨리: 부하가 갑자기 늘어남" },
  { key: 'surface', kind: 'extrinsic', name: "표면", why: "딱딱하거나 고르지 않거나 미끄러운 지면" },
  { key: 'equip', kind: 'extrinsic', name: "장비", why: "닳은 신발, 몸에 맞지 않는 보호 장비" },
  { key: 'weather', kind: 'extrinsic', name: "환경", why: "더위, 추위, 비, 부족한 조명" },
  { key: 'contact', kind: 'extrinsic', name: "다른 선수", why: "충돌, 반칙, 체급이나 수준이 맞지 않는 상대" },
  { key: 'coach', kind: 'extrinsic', name: "지도와 규칙", why: "잘못 가르친 기술, 지켜지지 않는 규칙" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "건병증", ex: "달리기와 점프 선수의 아킬레스건 또는 슬개건" },
  { name: "피로 골절", ex: "달리는 거리를 갑자기 늘린 뒤의 경골 또는 중족골" },
  { name: "내측 경골 스트레스 증후군", ex: "\"정강이 통증\"" },
  { name: "외측 상과통", ex: "\"테니스 엘보\"" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "염좌", tissue: "인대(뼈와 뼈를 잇는 조직)", ex: "발목이 안쪽으로 꺾여 전거비인대가 늘어남" },
  { key: 'strain', name: "근육 손상", tissue: "근육 또는 힘줄", ex: "전력 질주 중 당겨진 햄스트링" },
  { key: 'contusion', name: "타박상", tissue: "직접 맞은 충격으로 인한 근육 손상", ex: "\"다리 마비\": 허벅지에 무릎을 맞음" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "늘어남, 미세한 찢김: 통증이 약하고 관절은 안정적임" },
  { g: 'II', torn: 0.5, is: "부분 파열: 부기, 멍, 약간의 기능 상실" },
  { g: 'III', torn: 1, is: "완전 파열: 2도보다 통증이 적은 경우가 많지만 안정성과 기능이 없음" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "가로 골절", is: "뼈를 가로질러 곧게, 직접 충격" },
  { key: 'oblique', name: "사선 골절", is: "뼈 몸통을 비스듬히 가로지름" },
  { key: 'spiral', name: "나선", is: "뼈의 몸통을 감아 도는 골절: 비트는 힘(디딘 발, 스키 바인딩)" },
  { key: 'comminuted', name: "분쇄 골절", is: "조각이 셋 이상: 큰 에너지의 충격" },
  { key: 'greenstick', name: "생목 골절", is: "한쪽이 휘면서 갈라짐: 어리고 유연한 뼈" },
  { key: 'avulsion', name: "견열 골절", is: "힘줄이나 인대가 뼛조각을 떼어 냄" },
  { key: 'stress', name: "스트레스", is: "반복된 부하로 생긴 머리카락 같은 금: 과사용 부상" },
];
export const OPEN_CLOSED = { closed: "피부가 찢어지지 않음", open: "뼈가 피부를 뚫고 나옴: 감염 위험" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["무릎을 거의 편 채로 착지", "무릎이 안쪽으로 무너짐(외반)", "발을 딛고 방향을 틀거나 회전", "갑작스러운 감속"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "증상 한도 내 활동", is: "증상을 악화시키지 않는 일상 활동" },
  { step: 2, name: "유산소 운동", is: "가벼운 운동에서 중간 운동으로: 걷기, 고정식 자전거 타기" },
  { step: 3, name: "개인별 종목 특화 운동", is: "팀과 떨어져 하는 달리기나 스케이팅 훈련, 머리 충돌 없음" },
  { step: 4, name: "비접촉 훈련 드릴", is: "더 힘든 훈련, 패스 연습: 저항 운동을 더할 수 있음" },
  { step: 5, name: "완전 접촉 연습", is: "의학적 허가 후" },
  { step: 6, name: "운동 복귀", is: "정상적인 경기 참여" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["두통 또는 \"머리가 눌리는 느낌\"", "어지럼증, 균형 문제", "혼란, \"안개 낀\" 느낌", 'nausea', "흐릿한 시야, 빛에 대한 민감성", "의식 상실(소수의 경우)"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "맥박 올리기", is: "가벼운 유산소 운동 5–10분: 심박수, 혈류, 근육 온도가 올라감" },
  { name: "가동성", is: "그 종목이 쓰는 가동 범위를 지나는 동적 스트레칭" },
  { name: "종목 특화", is: "강도를 높여 가는 연습 동작과 짧은 가속" },
];

// ---------- load management: the acute:chronic workload ratio (hypothetical diary) ----------
export const SESSION = { rpe: 7, min: 90 }, SESSION_AU = SESSION.rpe * SESSION.min;   // session-RPE load, arbitrary units
export const WEEKS = [1700, 1800, 1900, 1850, 2000, 2050, 1950, 3800, 2200, 2100];       // weekly load (AU)
export const chronicAt = i => { const w = WEEKS.slice(Math.max(0, i - 3), i + 1); return w.reduce((a, b) => a + b, 0) / w.length; };
export const acwrAt = i => WEEKS[i] / chronicAt(i);
export const ZONE = { lo: 0.8, hi: 1.3, danger: 1.5 };
export const SPIKE_WEEK = WEEKS.indexOf(Math.max(...WEEKS));
export const SPIKE_ACWR = acwrAt(SPIKE_WEEK), SPIKE_CHRONIC = chronicAt(SPIKE_WEEK);
export const weekAt = u => Math.min(Math.floor(WEEKS.length * smooth(0.02, 0.9, u) * 0.9999), WEEKS.length - 1);
export const zoneOf = r => r > ZONE.danger ? "위험 구간: 부상 위험이 크게 높아집니다" : r > ZONE.hi ? "적정 구간 위" : r >= ZONE.lo ? "적정 구간" : "준비 부족: 부하가 너무 적음";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "보호"], ['R', "나머지"], ['I', "얼음"], ['C', "압축"], ['E', "거상"]];
export const POLICE = [['P', "보호"], ['OL', "적정 부하"], ['I', "얼음"], ['C', "압축"], ['E', "거상"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "염증", from: 0, peak: 1.5, to: 6, is: "출혈이 멎고, 부기와 통증이 생기며, 백혈구가 잔해를 치움" },
  { key: 'prolif', name: "회복(증식)", from: 2, peak: 12, to: 42, is: "새 혈관이 생기고, 섬유모세포가 콜라겐을 쌓아 흉터를 만듦" },
  { key: 'remodel', name: "재형성", from: 21, peak: 120, to: 365, is: "부하가 돌아오면서 콜라겐이 힘이 걸리는 방향으로 다시 정렬됨" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "보호", is: "통증과 부기를 조절하고 치유 중인 조직을 보호함" },
  { name: "가동성", is: "관절 가동 범위 회복" },
  { name: "근력", is: "근력, 지구력, 고유수용성 감각을 되찾음(균형판)" },
  { name: "기능", is: "달리기, 방향 전환, 점프: 종목별 훈련" },
  { name: "경기 복귀", is: "기준을 충족하면 완전한 훈련, 그다음 경기" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
