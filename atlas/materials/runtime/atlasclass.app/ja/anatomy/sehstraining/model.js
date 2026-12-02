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
  { key: 'cardio', name: "全身持久力", kind: 'health', is: "長い時間にわたって、はたらく筋に酸素を供給すること", test: "多段階フィットネステスト", score: 9 },
  { key: 'strength', name: "筋力", kind: 'health', is: "筋が一度に出せる最大の力", test: "1回最大挙上重量 (1RM)", score: 6 },
  { key: 'mendure', name: "筋持久力", kind: 'health', is: "疲れずに収縮をくり返す", test: "60秒間の腕立て伏せまたは腹筋", score: 8 },
  { key: 'flex', name: "柔軟性", kind: 'health', is: "関節の可動域", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "身体組成", kind: 'health', is: "脂肪と除脂肪量の割合", test: "皮下脂肪厚法または生体電気インピーダンス法", score: 7 },
  { key: 'agility', name: "敏捷性", kind: 'skill', is: "制御しながら、すばやく方向を変えること", test: "イリノイ敏捷性テスト", score: 8 },
  { key: 'balance', name: "天秤", kind: 'skill', is: "重心を支持基底面の上に保つこと", test: "ストークスタンド", score: 6 },
  { key: 'coord', name: "Coordination(等位)", kind: 'skill', is: "体の各部をなめらかに協調させて動かす", test: "交互に手で行う壁へのボール投げ", score: 7 },
  { key: 'power', name: "電力", kind: 'skill', is: "すばやく発揮される筋力（力 × 速さ）", test: "垂直跳び", score: 6 },
  { key: 'reaction', name: "反応時間", kind: 'skill', is: "刺激から反応の開始までの時間", test: "ものさしつかみ", score: 7 },
  { key: 'speed', name: "速さ", kind: 'skill', is: "体または体の一部を素早く動かす", test: "30 m走", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "特異性", is: "適応はトレーニングに合ったものになる：使ったエネルギー系、筋、動き" },
  { key: 'prog', name: "進行", is: "体が適応するにつれて、負荷を少しずつ増やす" },
  { key: 'over', name: "過負荷", is: "頻度、強度、時間のいずれかで、体が慣れているより多く働く" },
  { key: 'rev', name: "可逆性", is: "トレーニングをやめると、適応は失われる（脱トレーニング）" },
  { key: 'var', name: "多様性", is: "意欲を保ち、使い過ぎを避けるために、セッションを変える" },
  { key: 'rec', name: "復興", is: "適応は、セッションの間の休みの中で起こる" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "開始時", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "8週間後", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "非常に軽い：回復" }, { p: [0.6, 0.7], name: "軽い：有酸素の基礎" }, { p: [0.7, 0.8], name: "中程度：有酸素的な体力" },
  { p: [0.8, 0.9], name: "きつい：乳酸閾値付近" }, { p: [0.9, 1.0], name: "最大：無酸素、短い運動" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "持続的", is: "20 分以上の、一定の中程度の運動", f: () => 65 },
  { key: 'interval', name: "区間", is: "計画した休みをはさんだ激しい運動：ここでは 3 分運動、2 分休み", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "ファルトレク", is: "「スピード遊び」：変化のある地形での、計画しないペースの切り替え", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "筋力", reps: "6回以下", load: "1RMの 85% 以上", sets: '2–6', rest: "2–5 分" },
  { goal: "筋肥大", reps: '6–12', load: "1RMの 67–85%", sets: '3–6', rest: "30–90 秒" },
  { goal: "筋持久力", reps: "12回以上", load: "1RMの 67% 以下", sets: '2–3', rest: "30 秒以下" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["スクワット", 'Push-ups', 'Step-ups', "板", "バーピー", "ランジ", 'Sit-ups', "縄跳び"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "一般的準備期", from: 0, to: 14, does: "量が多く強度が低い：有酸素の基盤と全般的な筋力をつくる" },
  { key: 'specp', name: "専門的準備期", from: 14, to: 26, does: "より競技に特化した練習。量が減り始めるにつれて強度が上がる" },
  { key: 'comp', name: "競争", from: 26, to: 46, does: "強度が高く量が少ない。主要な大会の前にテーパリング" },
  { key: 'trans', name: "移行期", from: 46, to: 52, does: "積極的休養：体と心を回復させる" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "ウォームアップ", from: 0, to: 12 }, { key: 'main', name: "メインセッション", from: 12, to: 48 }, { key: 'cd', name: "クールダウン", from: 48, to: 60 }];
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
  { key: 'untrained', name: "トレーニングをしていない人", hr: 70, sv: 72 },
  { key: 'trained', name: "持久力トレーニングをしている人", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "子どもと青少年（5–17）", scale: 0.72, rx: `1日平均 ${WHO.youth.daily} 分の中強度から高強度の活動。高強度の活動と筋・骨を強める活動を、週に少なくとも ${WHO.youth.vigorousDays} 日` },
  { key: 'older', name: "高齢者（65+）", scale: 0.96, rx: `成人と同じ。さらに転倒を防ぐために、バランスと筋力の運動を週に少なくとも ${WHO.older.balanceDays} 日` },
  { key: 'chronic', name: "慢性疾患のある成人", scale: 1, rx: "先にスクリーニングを行う。低い強度から始め、ゆっくり進める。薬で心拍数が変わる場合は、RPEまたは会話テストで強度を決める" },
];
export const BORG = [6, 20];
