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
  { key: 'cardio', name: "心肺耐力", kind: 'health', is: "长时间向工作的肌肉供氧", test: "多级体能测试", score: 9 },
  { key: 'strength', name: "肌肉力量", kind: 'health', is: "肌肉一次所能发出的最大力", test: "一次重复最大值(1RM)", score: 6 },
  { key: 'mendure', name: "肌肉耐力", kind: 'health', is: "重复收缩而不疲劳", test: "60 s 内的俯卧撑或仰卧起坐", score: 8 },
  { key: 'flex', name: "柔韧性", kind: 'health', is: "关节的活动范围", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "身体成分", kind: 'health', is: "脂肪和瘦体重所占的比例", test: "皮褶厚度或生物电阻抗", score: 7 },
  { key: 'agility', name: "灵敏性", kind: 'skill', is: "在控制下快速改变方向", test: "伊利诺伊灵敏性跑", score: 8 },
  { key: 'balance', name: "天平", kind: 'skill', is: "使质心保持在支撑面之上", test: "鹤立平衡测试", score: 6 },
  { key: 'coord', name: "并列", kind: 'skill', is: "让身体各部分顺畅地协同运动", test: "交替手墙壁抛接球", score: 7 },
  { key: 'power', name: "功率", kind: 'skill', is: "快速发出的力量（力 × 速度）", test: "垂直跳", score: 6 },
  { key: 'reaction', name: "反应时间", kind: 'skill', is: "从受到刺激到开始反应的时间", test: "直尺下落测试", score: 7 },
  { key: 'speed', name: "速度", kind: 'skill', is: "快速移动身体或身体的一部分", test: "30 m 冲刺", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "专项性", is: "适应与训练相匹配：所用的能量系统、肌肉和动作" },
  { key: 'prog', name: "和弦进行", is: "随着身体适应，逐渐增加负荷" },
  { key: 'over', name: "超负荷", is: "比身体习惯的更努力地练习，通过频率、强度或时间" },
  { key: 'rev', name: "可逆性", is: "停止训练，适应就会丧失（停训）" },
  { key: 'var', name: "多样性", is: "变换训练课，以保持动力并避免过度使用" },
  { key: 'rec', name: "复苏", is: "适应发生在两次训练之间的休息中" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "刚开始时", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "八周后", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "非常轻：恢复" }, { p: [0.6, 0.7], name: "轻：有氧基础" }, { p: [0.7, 0.8], name: "中等：有氧体能" },
  { p: [0.8, 0.9], name: "高：接近乳酸阈" }, { p: [0.9, 1.0], name: "最大：无氧，短时用力" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "持续训练", is: "稳定的中等强度练习，持续 20 分钟或更久", f: () => 65 },
  { key: 'interval', name: "区间", is: "高强度练习段加上计划好的休息：这里是练 3 min、休 2 min", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "法特莱克训练", is: "“速度游戏”：在多变的地形上无计划地改变速度", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "力量", reps: "6 次或更少", load: "85% 1RM 或更高", sets: '2–6', rest: "2–5 min" },
  { goal: "肌肥大", reps: '6–12', load: "67–85% 1RM", sets: '3–6', rest: "30–90 s" },
  { goal: "肌肉耐力", reps: "12 次或更多", load: "67% 1RM 或更低", sets: '2–3', rest: "30 s 或更短" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["深蹲", 'Push-ups', 'Step-ups', "木板", "波比跳", "弓步", 'Sit-ups', "跳绳"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "一般准备期", from: 0, to: 14, does: "训练量大、强度较低：打下有氧基础和一般力量基础" },
  { key: 'specp', name: "专项准备期", from: 14, to: 26, does: "更多专项训练；训练量开始下降时，强度上升" },
  { key: 'comp', name: "竞争", from: 26, to: 46, does: "强度高、训练量较低；在主要比赛前减量" },
  { key: 'trans', name: "过渡期", from: 46, to: 52, does: "积极性休息：身体和精神上的恢复" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "热身", from: 0, to: 12 }, { key: 'main', name: "主体部分", from: 12, to: 48 }, { key: 'cd', name: "整理活动", from: 48, to: 60 }];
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
  { key: 'untrained', name: "未训练者", hr: 70, sv: 72 },
  { key: 'trained', name: "耐力训练者", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "儿童和青少年(5–17 岁)", scale: 0.72, rx: `平均每天 ${WHO.youth.daily} min 的中等到高强度活动；每周至少 ${WHO.youth.vigorousDays} 天进行高强度活动以及增强肌肉和骨骼的活动` },
  { key: 'older', name: "老年人(65 岁以上)", scale: 0.96, rx: `与成年人相同，再加上每周至少 ${WHO.older.balanceDays} 天的平衡和力量练习，以预防跌倒` },
  { key: 'chronic', name: "患有慢性病的成年人", scale: 1, rx: "先做筛查；从低强度开始，缓慢递进；如果药物改变心率，则用 RPE 或谈话测试来判断强度" },
];
export const BORG = [6, 20];
