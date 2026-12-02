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
  { key: 'cardio', name: "心肺耐力", kind: 'health', is: "長時間向工作的肌肉供氧", test: "多級體能測試", score: 9 },
  { key: 'strength', name: "肌肉力量", kind: 'health', is: "肌肉一次所能發出的最大力", test: "一次重複最大值(1RM)", score: 6 },
  { key: 'mendure', name: "肌肉耐力", kind: 'health', is: "重複收縮而不疲勞", test: "60 s 內的俯臥撐或仰臥起坐", score: 8 },
  { key: 'flex', name: "柔韌性", kind: 'health', is: "關節的活動範圍", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "身體成分", kind: 'health', is: "脂肪與瘦體重所佔的比例", test: "皮褶厚度或生物電阻抗", score: 7 },
  { key: 'agility', name: "靈敏性", kind: 'skill', is: "在控制下快速改變方向", test: "伊利諾伊靈敏性跑", score: 8 },
  { key: 'balance', name: "天平", kind: 'skill', is: "使質心保持在支撐面之上", test: "鶴立平衡測試", score: 6 },
  { key: 'coord', name: "對等結構（coordination）", kind: 'skill', is: "讓身體各部分順暢地協同運動", test: "交替手牆壁拋接球", score: 7 },
  { key: 'power', name: "功率", kind: 'skill', is: "快速發出的力量（力 × 速度）", test: "垂直跳", score: 6 },
  { key: 'reaction', name: "反應時間", kind: 'skill', is: "從受到刺激到開始反應的時間", test: "直尺下落測試", score: 7 },
  { key: 'speed', name: "速度", kind: 'skill', is: "快速移動身體或身體的一部分", test: "30 m 衝刺", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "專項性", is: "適應與訓練相匹配：所用的能量系統、肌肉與動作" },
  { key: 'prog', name: "和聲進行", is: "隨著身體適應，逐漸增加負荷" },
  { key: 'over', name: "超負荷", is: "比身體習慣的更努力地練習，通過頻率、強度或時間" },
  { key: 'rev', name: "可逆性", is: "停止訓練，適應就會喪失（停訓）" },
  { key: 'var', name: "多樣性", is: "變換訓練課，以保持動力並避免過度使用" },
  { key: 'rec', name: "復甦", is: "適應發生在兩次訓練之間的休息中" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "剛開始時", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "八週後", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "非常輕：恢復" }, { p: [0.6, 0.7], name: "輕：有氧基礎" }, { p: [0.7, 0.8], name: "中等：有氧體能" },
  { p: [0.8, 0.9], name: "高：接近乳酸閾" }, { p: [0.9, 1.0], name: "最大：無氧，短時用力" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "持續訓練", is: "穩定的中等強度練習，持續 20 分鐘或更久", f: () => 65 },
  { key: 'interval', name: "區間", is: "高強度練習段加上計畫好的休息：這裡是練 3 min、休 2 min", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "法特萊克訓練", is: "“速度遊戲”：在多變的地形上無計畫地改變速度", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "力量", reps: "6 次或更少", load: "85% 1RM 或更高", sets: '2–6', rest: "2–5 min" },
  { goal: "肌肥大", reps: '6–12', load: "67–85% 1RM", sets: '3–6', rest: "30–90 s" },
  { goal: "肌肉耐力", reps: "12 次或更多", load: "67% 1RM 或更低", sets: '2–3', rest: "30 s 或更短" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["深蹲", 'Push-ups', 'Step-ups', "木板", "波比跳", "弓步", 'Sit-ups', "跳繩"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "一般準備期", from: 0, to: 14, does: "訓練量大、強度較低：打下有氧基礎與一般力量基礎" },
  { key: 'specp', name: "專項準備期", from: 14, to: 26, does: "更多專項訓練；訓練量開始下降時，強度上升" },
  { key: 'comp', name: "競爭", from: 26, to: 46, does: "強度高、訓練量較低；在主要比賽前減量" },
  { key: 'trans', name: "過渡期", from: 46, to: 52, does: "積極性休息：身體與精神上的恢復" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "熱身", from: 0, to: 12 }, { key: 'main', name: "主體部分", from: 12, to: 48 }, { key: 'cd', name: "整理活動", from: 48, to: 60 }];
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
  { key: 'untrained', name: "未訓練者", hr: 70, sv: 72 },
  { key: 'trained', name: "耐力訓練者", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "兒童與青少年（5–17 歲）", scale: 0.72, rx: `平均每天 ${WHO.youth.daily} min 的中等到高強度活動；每週至少 ${WHO.youth.vigorousDays} 天進行高強度活動以及增強肌肉與骨骼的活動` },
  { key: 'older', name: "老年人（65 歲以上）", scale: 0.96, rx: `與成年人相同，再加上每週至少 ${WHO.older.balanceDays} 天的平衡與力量練習，以預防跌倒` },
  { key: 'chronic', name: "患有慢性病的成年人", scale: 1, rx: "先做篩查；從低強度開始，緩慢遞進；如果藥物改變心率，則用 RPE 或談話測試來判斷強度" },
];
export const BORG = [6, 20];
