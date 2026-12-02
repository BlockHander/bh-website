// Motor learning: every number the pages quote and the figure draws. The theory is the textbook's (skill and ability,
// classification continua, the information processing model, Hick's law, the multi-store model of memory, Fitts and
// Posner's stages, practice, transfer, feedback, learning curves, Nideffer's attentional styles). Hick's constants,
// scatter sizes, practice plans and curves are hypothetical or illustrative, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { ability: 16, classify: 24, ipm: 8, hick: 16, memory: 12, stages: 18, practice: 16, transfer: 12, feedback: 8, curves: 20, selective: 8, nideffer: 16 };
export const STILL = { ability: 1, classify: 2.6, ipm: 3, hick: 13, memory: 5, stages: 9, practice: 9, transfer: 9, feedback: 6, curves: 3, selective: 4, nideffer: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- skill and ability ----------
export const ABILITIES = ["并列", "天平", "反应时间", "功率", "速度", "柔韧性", "手部灵巧性", "力量"];
export const SKILLS = [
  { name: "网球发球", uses: [0, 1, 3, 5] },
  { name: "倒立", uses: [1, 5, 7] },
  { name: "起跑", uses: [2, 3, 4] },
  { name: "射箭", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "环境", ends: ['open', 'closed'], is: "做技能动作时周围环境变化的程度" },
  { key: 'org', name: "连续性", ends: ['discrete', 'continuous'], mid: 'serial', is: "有明确的开始和结束，是一串连续动作，或没有明确的开始和结束" },
  { key: 'mus', name: "肌肉", ends: ['gross', 'fine'], is: "大肌群的动作，或小而精确的动作" },
  { key: 'pace', name: "节奏控制", ends: ["外部控制节奏", 'self-paced'], is: "谁来控制时机：环境还是运动员" },
];
export const CSKILLS = [
  { name: "网球对拉击球", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "高尔夫推杆", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "三级跳远", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "自由泳", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "带球过人", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "飞镖投掷", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "输入", is: "感官接收显示信息：视觉、听觉、触觉、本体感觉" },
  { key: 'perception', name: "知觉", is: "选择性注意过滤出重要的信息；再与记忆对照而被识别" },
  { key: 'decision', name: "决策", is: "选定一个反应，并调出它的运动程序" },
  { key: 'output', name: "输出", is: "程序被发送到肌肉：产生动作" },
  { key: 'feedback', name: "反馈", is: "关于动作的信息回到输入端" },
];

// ---------- reaction time and Hick's law: RT = a + b log2 N (hypothetical constants) ----------
export const HICK = { a: 0.18, b: 0.15 };                         // s, and s per bit
export const rt = N => HICK.a + HICK.b * Math.log2(N);
export const NS = [1, 2, 4, 8];
export const MOVE = 0.12;                                        // movement time in the example (s)
export const RULER = { d: 0.20, g: 9.81 }, RULER_T = Math.sqrt(2 * RULER.d / RULER.g);   // a ruler-drop test
export const NMAX = 8;
export const hickN = u => 1 + (NMAX - 1) * smooth(0.05, 0.85, u);   // the number of choices sweeps 1 → 8

// ---------- memory: the multi-store model ----------
export const STORES = [
  { key: 'sensory', name: "感觉储存", holds: "感官接收的一切", lasts: "不到一秒" },
  { key: 'stm', name: "短时记忆", holds: "约 7 ± 2 项", lasts: "除非复述，约 20–30 秒" },
  { key: 'ltm', name: "长时记忆", holds: "几乎无限", lasts: "终身：学得很好的运动程序" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "认知取向", sd: 6.0, is: "弄清楚该做什么：错误多、动作生硬，需要示范和大量反馈" },
  { key: 'associative', name: "联系阶段", sd: 3.0, is: "练习中：错误更少、更小；开始利用内在反馈" },
  { key: 'autonomous', name: "自动化阶段", sd: 1.2, is: "自动化：稳定、流畅，注意力可以用于战术" },
];
export const DARTS = 12;
export const perfAt = n => 1 - Math.exp(-n / 25);                 // proportion of maximum performance after n sessions
export const SESSIONS = 100;
export const stageOf = n => n < 20 ? 0 : n < 60 ? 1 : 2;

// ---------- practice: massed against distributed (minutes) ----------
export const MASSED = { blocks: 1, work: 48, rest: 0 }, DIST = { blocks: 4, work: 12, rest: 4 };
export const total = p => p.blocks * p.work + (p.blocks - 1) * p.rest;
export const WORK_REST = DIST.work / DIST.rest;
export const PRACTICE = [
  { name: "集中练习", is: "长时间练习，几乎不休息", when: "离散的简单技能；体能好、有动力、有经验的运动员" },
  { name: "分散练习", is: "练习被休息或其他活动打断", when: "连续的、复杂的或消耗体力的技能；初学者" },
  { name: "固定(练习式)", is: "在稳定的环境中重复同一个动作", when: "封闭技能：罚球、高尔夫挥杆" },
  { name: "可变", is: "在不断变化的条件下练习技能", when: "开放技能：比赛情境中的传球；有助于建立图式" },
  { name: "整体", is: "技能一次性练完", when: "无法分割的连续快速技能：侧手翻" },
  { name: "分解(以及整体–分解–整体)", is: "子程序分开练习，然后再组合起来", when: "有可分离部分的复杂连续技能：网球发球、三级跳远" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "阳性", shift: 0.22, is: "学会一项技能有助于另一项：羽毛球步法对壁球" },
  { key: 'zero', name: "零", shift: 0, is: "没有影响：游泳和射箭" },
  { key: 'neg', name: "阴性", shift: -0.15, is: "学会一项技能妨碍另一项：壁球的手腕抖动用在网球正手上" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "内在", is: "来自运动员自己的感觉，例如握推杆的感觉（动觉）" },
  { name: "外在(增强)", is: "来自外部：教练、视频、记分牌" },
  { name: "结果反馈", is: "关于结果：“差 18 cm”" },
  { name: "表现反馈", is: "关于动作本身：“击球时拍面是开的”" },
  { name: "同步 / 终结", is: "在动作中 / 动作之后" },
  { name: "正面 / 负面", is: "哪里做得好 / 哪里需要纠正" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "线形", fn: t => t, is: "稳定提高：实践中很少见" },
  { key: 'neg', name: "负加速", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "早期进步很快，然后趋于平缓：简单的技能，学得快的人" },
  { key: 'pos', name: "正加速", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "起初很慢，然后很快：复杂的技能" },
  { key: 's', name: "S 形", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "缓慢，迅速，然后趋于平缓" },
  { key: 'plateau', name: "平台期", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "一段没有进步的平坦阶段，之后又重新进步" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "球", on: true }, { name: "发球者的球拍", on: true }, { name: "发球者的抛球", on: true },
  { name: "观众的噪声", on: false }, { name: "相机闪光", on: false }, { name: "记分牌", on: false }, { name: "头顶的一只鸟", on: false }, { name: "裁判", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "宽广外部", width: 'broad', dir: 'external', ex: "一名控球后卫在攻防转换中观察整个球场" },
  { key: 'bi', name: "宽广内部", width: 'broad', dir: 'internal', ex: "教练或队长在半场休息时制定战术" },
  { key: 'ni', name: "狭窄内部", width: 'narrow', dir: 'internal', ex: "一名跳高运动员预演助跑并平复紧张" },
  { key: 'ne', name: "狭窄外部", width: 'narrow', dir: 'external', ex: "击球手追踪来球直到击中球棒" },
];
