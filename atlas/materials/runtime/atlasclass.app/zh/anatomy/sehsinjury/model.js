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
  { key: 'previous', kind: 'intrinsic', name: "既往损伤", why: "最强的单一预测因素：瘢痕组织、力量不足、动作改变" },
  { key: 'age', kind: 'intrinsic', name: "年龄与生长", why: "青少年的骨骺生长板；随年龄增长，修复变慢，组织弹性变差" },
  { key: 'imbalance', kind: 'intrinsic', name: "肌肉失衡", why: "例如腘绳肌力量弱而股四头肌强壮" },
  { key: 'flex', kind: 'intrinsic', name: "柔韧性", why: "太小（肌肉紧张）或太大（关节松弛）" },
  { key: 'fitness', kind: 'intrinsic', name: "体能与疲劳", why: "疲劳的肌肉对关节的保护减弱，技术动作变形" },
  { key: 'align', kind: 'intrinsic', name: "对齐", why: "例如扁平足、膝外翻、双腿长度不等" },
  { key: 'load', kind: 'extrinsic', name: "训练失误", why: "太多、太快：负荷突然增加" },
  { key: 'surface', kind: 'extrinsic', name: "表面", why: "坚硬、不平或湿滑的地面" },
  { key: 'equip', kind: 'extrinsic', name: "器材", why: "磨损的鞋子、不合身的护具" },
  { key: 'weather', kind: 'extrinsic', name: "环境", why: "炎热、寒冷、下雨、光线差" },
  { key: 'contact', kind: 'extrinsic', name: "其他球员", why: "碰撞、犯规动作、实力悬殊的对手" },
  { key: 'coach', kind: 'extrinsic', name: "教练与规则", why: "教授了错误的技术，规则没有执行" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "肌腱病", ex: "跑步和跳跃运动员的跟腱或髌腱" },
  { name: "应力性骨折", ex: "跑量突然增加后出现的胫骨或跖骨" },
  { name: "胫骨内侧应力综合征", ex: "“胫骨疼痛”" },
  { name: "肱骨外上髁痛", ex: "“网球肘”" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "扭伤", tissue: "韧带(骨与骨之间)", ex: "踝关节内翻，拉伸了距腓前韧带" },
  { key: 'strain', name: "拉伤", tissue: "肌肉或肌腱", ex: "冲刺时拉伤的腘绳肌" },
  { key: 'contusion', name: "挫伤", tissue: "肌肉，被直接撞击", ex: "“死腿”:膝盖顶到大腿" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "拉伸，出现微小撕裂；轻度疼痛，关节稳定" },
  { g: 'II', torn: 0.5, is: "部分撕裂；肿胀、瘀伤，功能有所丧失" },
  { g: 'III', torn: 1, is: "完全断裂；疼痛往往比 II 级轻，但关节不稳定，功能丧失" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "横断", is: "直接横穿骨头；直接撞击" },
  { key: 'oblique', name: "斜形", is: "斜着穿过骨干" },
  { key: 'spiral', name: "螺旋线", is: "绕着骨干盘旋；由扭转力造成（脚固定在地上、滑雪固定器）" },
  { key: 'comminuted', name: "粉碎性", is: "三块或更多碎片；高能量撞击" },
  { key: 'greenstick', name: "青枝", is: "一侧弯曲并裂开；见于年轻、有弹性的骨" },
  { key: 'avulsion', name: "撕脱", is: "肌腱或韧带把一小块骨头拉掉" },
  { key: 'stress', name: "压力", is: "反复负荷造成的发丝样裂纹；过度使用损伤" },
];
export const OPEN_CLOSED = { closed: "皮肤没有破损", open: "骨头刺穿皮肤：有感染风险" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["落地时膝盖几乎伸直", "膝盖向内塌陷(外翻)", "脚着地固定时变向或转身", "突然减速"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "症状限制下的活动", is: "不会加重症状的日常活动" },
  { step: 2, name: "有氧运动", is: "先轻度，再中度：步行、固定自行车" },
  { step: 3, name: "个人专项运动练习", is: "离开球队，进行跑步或滑冰训练，头部不受撞击" },
  { step: 4, name: "无接触训练练习", is: "强度更大的训练、传球；可以加入阻力训练" },
  { step: 5, name: "完全接触练习", is: "经医学许可后" },
  { step: 6, name: "重返运动", is: "正常比赛" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["头痛或“头部有压迫感”", "头晕、平衡问题", "意识混乱，感觉“像在雾里”", 'nausea', "视力模糊、对光敏感", "意识丧失（少数情况）"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "心率提升", is: "5–10 min 的轻度有氧运动：心率、血流量和肌肉温度上升" },
  { name: "灵活性", is: "动态拉伸，覆盖该运动用到的各个活动范围" },
  { name: "专项", is: "强度逐步提高的练习和短距离加速" },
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
export const zoneOf = r => r > ZONE.danger ? "危险区：受伤风险急剧升高" : r > ZONE.hi ? "高于最佳点" : r >= ZONE.lo ? "最佳点" : "准备不足：负荷太小";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "保护"], ['R', "其余部分"], ['I', "冰"], ['C', "压缩量"], ['E', "抬高"]];
export const POLICE = [['P', "保护"], ['OL', "最佳负荷"], ['I', "冰"], ['C', "压缩量"], ['E', "抬高"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "炎症", from: 0, peak: 1.5, to: 6, is: "出血停止，肿胀，疼痛；白细胞清除碎片" },
  { key: 'prolif', name: "修复(增殖)", from: 2, peak: 12, to: 42, is: "长出新血管；成纤维细胞沉积胶原蛋白，形成瘢痕" },
  { key: 'remodel', name: "重塑", from: 21, peak: 120, to: 365, is: "随着负荷恢复，胶原蛋白沿应力方向重新排列" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "保护", is: "控制疼痛和肿胀；保护正在愈合的组织" },
  { name: "灵活性", is: "恢复活动范围" },
  { name: "力量", is: "重建力量、耐力和本体感觉（平衡板）" },
  { name: "功能", is: "跑步、变向、跳跃：针对该运动的专项练习" },
  { name: "重返赛场", is: "达到标准后，先恢复完整训练，再回到比赛" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
