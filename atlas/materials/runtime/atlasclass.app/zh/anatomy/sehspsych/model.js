// Sports psychology: every number the pages quote and the figure draws. The theories are the textbook's (Eysenck's
// trait dimensions and the interactionist view, Bandura's social learning, the 4Cs of mental toughness, the
// self-fulfilling prophecy, Weiner's attributions, Atkinson's achievement motivation, task and ego orientation,
// self-determination theory, motivational climate, drive theory, the inverted-U, catastrophe theory, IZOF,
// multidimensional anxiety, coping, goal setting, PETTLEP imagery). The curves, scores and athletes are hypothetical or
// illustrative and the text says so; the arithmetic in the worked examples is exact.
export const frac = x => x - Math.floor(x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 && +Math.abs(x).toFixed(n) !== 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { traits: 15, social: 16, tough: 12, prophecy: 16, attrib: 16, achieve: 12, orient: 16, sdt: 16, mini: 12, climate: 12, anxiety: 14, arousal: 18, catastrophe: 16, izof: 14, coping: 16, match: 16, goals: 16, paradox: 12, imagery: 16 };
export const STILL = { traits: 8, social: 13, tough: 8, prophecy: 15, attrib: 1, achieve: 2.4, orient: 15, sdt: 11, mini: 11, climate: 2, anxiety: 11.5, arousal: 4, catastrophe: 6.5, izof: 4.6, coping: 7, match: 1, goals: 12, paradox: 4, imagery: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const pingpong = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 → 1 → 0 over one loop

// ---------- C.1.1 personality: Eysenck's two dimensions; behavior = trait + situation (interactionist) ----------
// x: introvert (−1) to extrovert (+1); y: stable (−1) to neurotic (+1)
export const QUADS = [
  { name: "胆汁质", at: [1, 1], is: "外向、不稳定：易兴奋、冲动" },
  { name: "多血质", at: [1, -1], is: "外向、稳定：善于交际、无忧无虑" },
  { name: "黏液质", at: [-1, -1], is: "内向、稳定：平静、自控" },
  { name: "抑郁质", at: [-1, 1], is: "内向、不稳定：焦虑、拘谨" },
];
export const TRAIT = [0.45, -0.4];                                // a hypothetical rugby player’s trait position
export const SITUATIONS = [
  { name: "训练", d: [0, 0] },
  { name: "一场杯赛决赛", d: [-0.25, 0.75] },
  { name: "团队社交", d: [0.4, -0.2] },
];
export const behaviorAt = k => [TRAIT[0] + SITUATIONS[k].d[0], TRAIT[1] + SITUATIONS[k].d[1]];

// ---------- C.1.1 HL social learning: a model's shot, and an observer's attempts closing in ----------
export const BANDURA = [
  { key: 'att', name: "注意", is: "观察者注意到示范者；地位高、与自己相似的示范者最能吸引注意" },
  { key: 'ret', name: "保持", is: "动作以图像或词语的形式储存在记忆中" },
  { key: 'rep', name: "动作再现", is: "观察者有能力做出这个动作，并且去尝试" },
  { key: 'mot', name: "动机", is: "对观察者或示范者的强化，使重复这个动作值得" },
];
export const MISS0 = 3.5, MISS_R = 0.45;                         // the first attempt lands 3.5 units short; each attempt keeps 45% of the error
export const miss = k => MISS0 * MISS_R ** k;

// ---------- C.1.2 mental toughness: the 4Cs, and performance as pressure rises (illustrative) ----------
export const FOURC = [
  { name: "对照组", is: "觉得自己能掌控生活和情绪" },
  { name: "投入", is: "不顾挫折，坚持目标" },
  { name: "挑战", is: "把压力看作成长的机会，而不是威胁" },
  { name: "信心", is: "相信自己的能力，也相信自己能应对他人" },
];
export const TOUGH = { hi: 0.15, lo: 0.6, top: 0.9 };            // performance = top − k × pressure²
export const toughPerf = (k, x) => TOUGH.top - k * x * x;

// ---------- C.1.2 HL the self-fulfilling prophecy: a loop, and two athletes drifting apart (illustrative) ----------
export const PROPHECY = [
  { key: 'expect', name: "期望", is: "教练对运动员形成一种预期" },
  { key: 'treat', name: "对待", is: "教练据此对待运动员：更多的时间、表扬和反馈，或者更少" },
  { key: 'perform', name: "性能", is: "运动员的努力、信心和表现随这种对待而变化" },
  { key: 'confirm', name: "确认任命", is: "表现似乎证实了这个预期" },
];
export const PROPH = { start: 60, up: 6, down: 4, laps: 4 };      // a score out of 100; per lap of the loop
export const prophHi = n => PROPH.start + PROPH.up * n, prophLo = n => PROPH.start - PROPH.down * n;

// ---------- C.1.2 HL attribution: Weiner's four causes ----------
export const CAUSES = [
  { key: 'ability', name: "能力", locus: 'internal', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'effort', name: "用力", locus: 'internal', stab: 'unstable', ctrl: 'controllable' },
  { key: 'task', name: "任务难度", locus: 'external', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'luck', name: "运气", locus: 'external', stab: 'unstable', ctrl: 'uncontrollable' },
];
export const EVENTS = [
  { said: "“我赢了，因为我擅长这个”", win: true, cause: 0 },
  { said: "“我输了：风向对我不利”", win: false, cause: 3 },
  { said: "“我输了：对手是联赛里最强的”", win: false, cause: 2 },
  { said: "“我赢了，因为我训练得更刻苦”", win: true, cause: 1 },
];

// ---------- C.3.1 achievement motivation (Atkinson): T = (Ms − Maf) × Ps × (1 − Ps) ----------
export const NACH = { ms: 0.9, maf: 0.2 }, NAF = { ms: 0.2, maf: 0.9 };   // two hypothetical athletes
export const tend = (p, P) => (p.ms - p.maf) * P * (1 - P);
export const PS_EX = 0.3;                                         // the worked example: a 30% chance of success
export const psAt = u => 0.04 + 0.92 * smooth(0, 1, u);           // the task's chance of success swept easy ↔ hard

// ---------- C.3.1 HL task and ego orientation: a 5000 m runner's season (hypothetical) ----------
export const RACES = [
  { t: 960, place: 3 }, { t: 952, place: 5 }, { t: 945, place: 2 }, { t: 941, place: 6 },
  { t: 936, place: 4 }, { t: 933, place: 7 }, { t: 929, place: 5 }, { t: 926, place: 8 },
];
export const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
export const GAIN = RACES[0].t - RACES[RACES.length - 1].t;       // seconds improved over the season

// ---------- C.3.2 self-determination: the continuum and the three needs ----------
export const SDT = [
  { name: "无动机", is: "没有行动的意图：“我看不出有什么意义”", type: 'none' },
  { name: "外部", is: "为了奖励或避免惩罚", type: 'extrinsic' },
  { name: "内摄", is: "为了避免内疚或觉得自己有价值", type: 'extrinsic' },
  { name: "认同", is: "因为看重结果", type: 'extrinsic' },
  { name: "整合", is: "因为这符合我是谁", type: 'extrinsic' },
  { name: "内在", is: "为了活动本身带来的乐趣", type: 'intrinsic' },
];
export const NEEDS = ["自主", "胜任", "归属"];
// the three needs filling over a season, each with its own timing; the regulation follows their mean
export const needs = u => [smooth(0.05, 0.6, u), smooth(0.15, 0.75, u), smooth(0.25, 0.85, u)].map(x => 0.12 + 0.86 * x);
export const regAt = u => { const n = needs(u); return (n[0] + n[1] + n[2]) / 3; };
export const regIdx = r => Math.min(Math.floor(r * SDT.length), SDT.length - 1);

// ---------- C.3.2 HL cognitive evaluation theory: a reward, felt as controlling or informational (illustrative) ----------
export const MINI = [
  { name: "认知评价理论", is: "奖励和反馈如何提高或降低内在动机" },
  { name: "有机整合理论", is: "外在动机如何沿着连续谱被内化" },
  { name: "因果定向理论", is: "人们持久的倾向：自主取向、控制取向或非个人取向" },
  { name: "基本心理需要理论", is: "幸福感取决于自主、胜任和归属这几种需要是否得到满足" },
  { name: "目标内容理论", is: "内在目标（成长、人际关系）比外在目标（金钱、形象）更有益于幸福感" },
  { name: "关系动机理论", is: "支持自主的亲密关系满足了归属的需要" },
];
export const CET = { weeks: 12, reward: 4, start: 60, ctrl: 40, info: 78, tau: 1.6 };   // a 0–100 interest score
export const cet = (end, w) => w <= CET.reward ? CET.start : end + (CET.start - end) * Math.exp(-(w - CET.reward) / CET.tau);

// ---------- C.3.3 motivational climate: mastery (1) to performance (0); outcomes on a 0–100 scale (illustrative) ----------
export const OUTCOMES = [
  { name: "愉悦", lo: 40, hi: 85 }, { name: "用力", lo: 45, hi: 85 },
  { name: "焦虑", lo: 75, hi: 30 }, { name: "退出意向", lo: 60, hi: 20 },
];
export const outcome = (o, m) => lerp(o.lo, o.hi, m);
export const climateAt = u => pingpong(u);

// ---------- C.4.1 multidimensional anxiety: the week before a match (illustrative, 0–1) ----------
export const AX = { t0: -7, t1: 1 };                              // days from the start of the match
export const cogA = t => t <= 0 ? 0.5 + 0.04 * (t - AX.t0) : 0.78 - 0.18 * Math.min(t, 1);
export const somA = t => t <= 0 ? 0.15 + 0.65 * Math.exp(t / 0.6) : 0.25 + 0.55 * Math.exp(-t / 0.12);
export const confA = t => 0.62;
export const dayAt = u => AX.t0 + (AX.t1 - AX.t0) * smooth(0.02, 0.92, u);

// ---------- C.4.1 drive theory P = H × D, and the inverted-U ----------
export const DRIVE = { expert: 0.85, novice: 0.25 };             // habit strength of the correct response (illustrative)
export const drive = (h, d) => h > 0.5 ? h * d : 0.55 - 0.45 * d;  // a novice’s dominant response is the wrong one
export const DRIVE_EX = { h: 0.8, d: 0.9 };                       // worked example
export const TASKS = [
  { name: "飞镖投掷", opt: 0.3, w: 0.26, is: "精细而复杂：最佳水平较低" },
  { name: "篮球跳投", opt: 0.5, w: 0.3, is: "混合：最佳水平居中" },
  { name: "橄榄球擒抱", opt: 0.75, w: 0.34, is: "粗大而简单：最佳水平较高" },
];
export const invU = (t, a) => Math.exp(-(((a - t.opt) / t.w) ** 2));
export const arousalAt = u => 0.04 + 0.92 * pingpong(u);
export const ZONES = [[0, 'under-aroused'], [1, 'optimal'], [2, 'over-aroused']];

// ---------- C.4.1 catastrophe theory (Hardy and Fazey): performance against physiological arousal ----------
export const CAT = { peak: 0.68, drop: 0.12, back: 0.36, lowA: 0.5 };
export const calm = a => 0.12 + 0.68 * Math.exp(-(((a - CAT.lowA) / 0.32) ** 2));   // low cognitive anxiety: an inverted-U
export const upper = a => 0.1 + 0.9 * (a / CAT.peak) ** 1.5;      // high cognitive anxiety, arousal rising
export const lower = a => CAT.drop + 0.08 * a;                    // after the catastrophe
// one loop: arousal up the upper branch, the fall, on past it, then back down the lower branch until the recovery point
export function catPath(u) {
  const legs = [[0, 0.4], [0.4, 0.46], [0.46, 0.58], [0.58, 0.88], [0.88, 0.93], [0.93, 1]];
  const k = legs.findIndex(([a, b]) => u >= a && u < b), [a, b] = legs[Math.max(k, 0)], t = smooth(0, 1, (u - a) / (b - a));
  switch (k) {
    case 0: { const x = lerp(0.1, CAT.peak, t); return { a: x, p: upper(x), fall: false, leg: 'up' }; }
    case 1: return { a: CAT.peak, p: lerp(upper(CAT.peak), lower(CAT.peak), t * t), fall: true, leg: 'fall' };
    case 2: { const x = lerp(CAT.peak, 0.9, t); return { a: x, p: lower(x), fall: false, leg: 'past' }; }
    case 3: { const x = lerp(0.9, CAT.back, t); return { a: x, p: lower(x), fall: false, leg: 'down' }; }
    case 4: return { a: CAT.back, p: lerp(lower(CAT.back), upper(CAT.back), t), fall: false, leg: 'recover' };
    default: { const x = lerp(CAT.back, 0.1, t); return { a: x, p: upper(x), fall: false, leg: 'reset' }; }
  }
}

// ---------- C.4.1 IZOF (Hanin): each athlete's own zone on a 20–80 anxiety scale (hypothetical) ----------
export const IZ = { lo: 20, hi: 80 };
export const ATHLETES = [
  { name: "射箭运动员", zone: [24, 32] },
  { name: "短跑运动员", zone: [40, 48] },
  { name: "摔跤运动员", zone: [56, 66] },
];
export const anxAt = u => IZ.lo + 4 + (IZ.hi - IZ.lo - 8) * pingpong(u);
export const inZone = (a, x) => x >= a.zone[0] && x <= a.zone[1];
export const IZ_EX = 45;

// ---------- C.4.2 coping: perceived demands against perceived resources ----------
export const DEMANDS = ["一位状态正佳的对手", "20 000 人的观众", "一个入选名额悬而未决"];
export const RESOURCES = ["适合度", "一套排练过的比赛计划", "教练的支持"];
export const COPE = [
  { name: "以问题为中心", ex: "对薄弱技能加练、制定战术计划、时间管理", acts: "针对压力源本身" },
  { name: "以情绪为中心", ex: "放松、呼吸、积极的自我对话、重新评价、他人的支持", acts: "针对它引起的感受" },
  { name: "回避", ex: "把注意力转移开：分散注意、休息一下", acts: "暂时走开" },
];
// the seesaw loop: three demands drop on, the beam tips to stress, a resource and coping bring it back level
export const SEESAW = { k: 0.1 };   // radians of tilt per unit of imbalance
export function balance(u) {
  const d = [0.08, 0.2, 0.32].map(t => smooth(t, t + 0.06, u)), r = [0.5, 0.62, 0.74].map(t => smooth(t, t + 0.06, u));
  const out = smooth(0.94, 1, u);
  return { d: d.map(x => x * (1 - out)), r: r.map(x => x * (1 - out)), tilt: d.reduce((a, b) => a + b, 0) - r.reduce((a, b) => a + b, 0) };
}

// ---------- C.4.2 HL matching coping to control ----------
export const STRESSORS = [
  { name: "一次很弱的二发", ctrl: true },
  { name: "裁判的判罚", ctrl: false },
  { name: "不了解对手的战术", ctrl: true },
  { name: "比赛日下雨", ctrl: false },
];
export const fits = (s, problem) => s.ctrl === problem;          // the goodness-of-fit hypothesis

// ---------- C.5.1 goal setting: a 5000 m runner's goals ----------
export const RUN5K = { d: 5000, lap: 400, goal: 930 };            // goal time 15:30 (930 s)
export const LAPS = RUN5K.d / RUN5K.lap;                          // 12.5 laps
export const LAP_T = RUN5K.goal / LAPS;                           // 74.4 s a lap
export const KM_T = RUN5K.goal / (RUN5K.d / 1000);                // 186 s a kilometer
export const SPLITS = [74.0, 74.9, 74.6, 74.1, 74.8, 74.2, 74.5, 74.3, 74.9, 74.0, 74.4, 74.6];   // first 12 laps (hypothetical)
export const LEVELS = [
  { name: "结果目标", ex: "赢得地区决赛", is: "结果，与他人相比" },
  { name: "表现目标", ex: `5000 m 跑出 ${mmss(RUN5K.goal)}`, is: "与自己比较设定的标准" },
  { name: "过程目标", ex: "肩膀放松，每圈 74–75 s", is: "表现时要做什么" },
];
export const SMART = [['S', "具体"], ['M', "可衡量"], ['A', "可达成"], ['R', "现实"], ['T', 'Time-bound']];

// ---------- C.5.1 HL the goal-setting paradox: harder goals help until commitment collapses (illustrative) ----------
export const GOAL = { knee: 0.7 };
export const commit = d => d <= GOAL.knee ? 1 : Math.max(1 - (d - GOAL.knee) / (1 - GOAL.knee) * 0.8, 0.2);
export const goalPerf = d => (0.3 + 0.6 * d) * commit(d);
export const diffAt = u => 0.05 + 0.9 * pingpong(u);

// ---------- C.5.2 HL imagery: PETTLEP, and the two perspectives ----------
export const PETTLEP = [
  ["物理层", "以真实技能的姿势和装备来想象"], ["环境", "想象真实的场馆，或在那里做想象"],
  ["任务", "按自己的水平想象实际的技能"], ["时机", "以与真实动作相同的速度来想象"],
  ["学习", "随着技能进步更新想象"], ["情绪", "感受真实比赛中的情绪"],
  ["视角", "内部（通过自己的眼睛）或外部（作为观看者）"],
];
export const SHOT = { real: 4.2 };                                // a free-throw routine, seconds (hypothetical)
export const VIEWS = [{ name: "内部", is: "通过自己的眼睛：看到和感觉到的" }, { name: "外部", is: "作为观看者看着自己，像看视频一样" }];
