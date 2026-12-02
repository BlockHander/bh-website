// Training: every number the pages quote and the figure draws. Training science is the standard textbook account
// (components of fitness, principles of training, FITT, methods, periodization); the resistance-training ranges are
// the NSCA's (Essentials of Strength Training and Conditioning, 4th ed.); activity guidelines are the WHO's (2020).
// The athlete profile, the fitness response, the plans, the heart-rate traces and the season are hypothetical or
// illustrative, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { components: 22, overload: 16, fitt: 16, zones: 16, methods: 15, circuit: 16, period: 16, warm: 16, benefits: 14, heart: 12, groups: 15 };
export const STILL = { components: 1, overload: 13.5, fitt: 12, zones: 12, methods: 6, circuit: 3, period: 9, warm: 9, benefits: 12, heart: 3, groups: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- components of fitness; score: a hypothetical soccer midfielder's profile out of 10 ----------
export const COMPONENTS = [
  { key: 'cardio', name: "심폐 지구력", kind: 'health', is: "오랜 시간 일하는 근육에 산소를 공급함", test: "다단계 체력 검사", score: 9 },
  { key: 'strength', name: "근력", kind: 'health', is: "근육이 한 번에 낼 수 있는 가장 큰 힘", test: "1회 최대 반복(1RM)", score: 6 },
  { key: 'mendure', name: "근지구력", kind: 'health', is: "지치지 않고 수축을 반복하기", test: "60 s 동안 하는 푸시업 또는 윗몸 일으키기", score: 8 },
  { key: 'flex', name: "유연성", kind: 'health', is: "관절의 가동 범위", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "신체 조성", kind: 'health', is: "지방과 제지방의 비율", test: "피부 두겹 두께 또는 생체 전기 임피던스", score: 7 },
  { key: 'agility', name: "민첩성", kind: 'skill', is: "통제된 상태에서 방향을 빠르게 바꿈", test: "일리노이 민첩성 달리기", score: 8 },
  { key: 'balance', name: "저울", kind: 'skill', is: "질량 중심을 지지 기저면 위에 유지함", test: "외발 서기 검사", score: 6 },
  { key: 'coord', name: "대등 관계", kind: 'skill', is: "몸의 여러 부분을 부드럽게 함께 움직이기", test: "번갈아 손으로 하는 벽 던지기", score: 7 },
  { key: 'power', name: "전력", kind: 'skill', is: "빠르게 내는 힘(힘 × 속력)", test: "수직 점프", score: 6 },
  { key: 'reaction', name: "반응 시간", kind: 'skill', is: "자극에서 반응이 시작될 때까지의 시간", test: "자 떨어뜨리기", score: 7 },
  { key: 'speed', name: "속력", kind: 'skill', is: "몸이나 신체 일부를 빠르게 움직이기", test: "30 m 달리기", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "특이성", is: "적응은 훈련에 맞춰 일어남: 쓰인 에너지 시스템, 근육, 움직임" },
  { key: 'prog', name: "진행", is: "몸이 적응함에 따라 부하를 서서히 늘림" },
  { key: 'over', name: "과부하", is: "빈도, 강도, 시간을 늘려 몸이 익숙한 것보다 더 힘들게 함" },
  { key: 'rev', name: "가역성", is: "훈련을 멈추면 적응이 사라짐(탈훈련)" },
  { key: 'var', name: "다양성", is: "동기를 유지하고 과사용을 피하도록 세션을 바꿈" },
  { key: 'rec', name: "회복", is: "적응은 세션 사이의 휴식 동안 일어남" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "시작할 때", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "여덟 주 뒤", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "매우 가벼움: 회복" }, { p: [0.6, 0.7], name: "가벼움: 유산소 기초" }, { p: [0.7, 0.8], name: "보통: 유산소 체력" },
  { p: [0.8, 0.9], name: "힘듦: 젖산 역치 근처" }, { p: [0.9, 1.0], name: "최대: 무산소, 짧은 노력" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "지속 훈련", is: "20분 이상 꾸준하고 중간 강도로 하는 운동", f: () => 65 },
  { key: 'interval', name: "구간", is: "힘든 운동 구간과 계획된 휴식: 여기서는 3분 운동, 2분 휴식", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "파틀렉", is: "“스피드 플레이”: 다양한 지형에서 계획 없이 속도를 바꿈", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "근력", reps: "6 이하", load: "1RM의 85% 이상", sets: '2–6', rest: "2–5 min" },
  { goal: "근비대", reps: '6–12', load: "1RM의 67–85%", sets: '3–6', rest: "30–90 s" },
  { goal: "근지구력", reps: "12 이상", load: "1RM의 67% 이하", sets: '2–3', rest: "30 s 이하" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["스쿼트", 'Push-ups', 'Step-ups', "판자", "버피", "런지", 'Sit-ups', "줄넘기"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "일반 준비기", from: 0, to: 14, does: "훈련량은 많고 강도는 낮음: 유산소 기반과 일반 근력을 쌓음" },
  { key: 'specp', name: "특수 준비기", from: 14, to: 26, does: "종목에 더 맞춘 훈련: 훈련량이 줄기 시작하면서 강도가 오름" },
  { key: 'comp', name: "경쟁", from: 26, to: 46, does: "높은 강도와 낮은 훈련량: 주요 경기 전에 줄여 나감(테이퍼링)" },
  { key: 'trans', name: "전환기", from: 46, to: 52, does: "적극적 휴식: 신체적, 정신적으로 회복함" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "준비 운동", from: 0, to: 12 }, { key: 'main', name: "주 운동", from: 12, to: 48 }, { key: 'cd', name: "정리 운동", from: 48, to: 60 }];
export const sessHr = t => t < 12 ? 75 + 65 * smooth(0, 12, t) : t < 48 ? 150 + 18 * Math.sin(2 * Math.PI * (t - 12) / 12) ** 2 : 150 - 60 * smooth(48, 60, t);

// ---------- benefits: WHO (2020) guidelines and a hypothetical week of moderate activity ----------
export const WHO = {
  adults: { moderate: [150, 300], vigorous: [75, 150], strength: 2 },
  youth: { daily: 60, vigorousDays: 3 },
  older: { balanceDays: 3 },
};
export const ACTIVE = [30, 0, 30, 30, 0, 30, 30];                         // minutes of moderate activity each day
export const ACTIVE_TOT = ACTIVE.reduce((a, b) => a + b, 0);
export const cumAt = d => { let s = 0; for (let i = 0; i < ACTIVE.length; i++) s += ACTIVE[i] * Math.min(Math.max(d - i, 0), 1); return s; };

// ---------- the trained heart: the same cardiac output from fewer, bigger beats (hypothetical values) ----------
export const HEARTS = [
  { key: 'untrained', name: "훈련하지 않은 사람", hr: 70, sv: 72 },
  { key: 'trained', name: "지구력 훈련을 한 사람", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "어린이와 청소년(5–17)", scale: 0.72, rx: `중간에서 높은 강도 활동을 하루 평균 ${WHO.youth.daily}분, 고강도 활동과 근력 및 뼈 강화 활동을 주 ${WHO.youth.vigorousDays}일 이상` },
  { key: 'older', name: "노년층(65+)", scale: 0.96, rx: `성인과 같고, 낙상 예방을 위해 균형 운동과 근력 운동을 주 ${WHO.older.balanceDays}일 이상 더함` },
  { key: 'chronic', name: "만성 질환이 있는 성인", scale: 1, rx: "먼저 선별 검사를 하고, 낮게 시작해 천천히 올림: 약물이 심박수를 바꾸면 RPE나 말하기 검사로 강도를 정함" },
];
export const BORG = [6, 20];
