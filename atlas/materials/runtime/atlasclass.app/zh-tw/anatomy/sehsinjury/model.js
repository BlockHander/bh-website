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
  { key: 'previous', kind: 'intrinsic', name: "既往損傷", why: "最強的單一預測因素：疤痕組織、力量不足、動作改變" },
  { key: 'age', kind: 'intrinsic', name: "年齡與生長", why: "青少年的骨骺生長板；隨年齡增長，修復變慢，組織彈性變差" },
  { key: 'imbalance', kind: 'intrinsic', name: "肌肉失衡", why: "例如膕繩肌力量弱而股四頭肌強壯" },
  { key: 'flex', kind: 'intrinsic', name: "柔韌性", why: "太小（肌肉緊張）或太大（關節鬆弛）" },
  { key: 'fitness', kind: 'intrinsic', name: "體能與疲勞", why: "疲勞的肌肉對關節的保護減弱，技術動作變形" },
  { key: 'align', kind: 'intrinsic', name: "對位", why: "例如扁平足、膝外翻、雙腿長度不等" },
  { key: 'load', kind: 'extrinsic', name: "訓練失誤", why: "太多、太快：負荷突然增加" },
  { key: 'surface', kind: 'extrinsic', name: "表面", why: "堅硬、不平或濕滑的地面" },
  { key: 'equip', kind: 'extrinsic', name: "器材", why: "磨損的鞋子、不合身的護具" },
  { key: 'weather', kind: 'extrinsic', name: "環境", why: "炎熱、寒冷、下雨、光線差" },
  { key: 'contact', kind: 'extrinsic', name: "其他球員", why: "碰撞、犯規動作、實力懸殊的對手" },
  { key: 'coach', kind: 'extrinsic', name: "教練與規則", why: "教授了錯誤的技術，規則沒有執行" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "肌腱病", ex: "跑步和跳躍運動員的跟腱或髕腱" },
  { name: "應力性骨折", ex: "跑量突然增加後出現的脛骨或蹠骨" },
  { name: "脛骨內側應力綜合群", ex: "“脛骨疼痛”" },
  { name: "肱骨外上髁痛", ex: "“網球肘”" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "扭傷", tissue: "韌帶（骨與骨之間）", ex: "踝關節內翻，拉伸了距腓前韌帶" },
  { key: 'strain', name: "拉傷", tissue: "肌肉或肌腱", ex: "衝刺時拉傷的膕繩肌" },
  { key: 'contusion', name: "挫傷", tissue: "肌肉，被直接撞擊", ex: "“死腿”：膝蓋頂到大腿" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "拉伸，出現微小撕裂；輕度疼痛，關節穩定" },
  { g: 'II', torn: 0.5, is: "部分撕裂；腫脹、瘀傷，功能有所喪失" },
  { g: 'III', torn: 1, is: "完全斷裂；疼痛往往比 II 級輕，但關節不穩定，功能喪失" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "橫斷", is: "直接橫穿骨頭；直接撞擊" },
  { key: 'oblique', name: "斜形", is: "斜著穿過骨幹" },
  { key: 'spiral', name: "螺旋", is: "繞著骨幹盤旋；由扭轉力造成（腳固定在地上、滑雪固定器）" },
  { key: 'comminuted', name: "粉碎性", is: "三塊或更多碎片；高能量撞擊" },
  { key: 'greenstick', name: "青枝", is: "一側彎曲並裂開；見於年輕、有彈性的骨" },
  { key: 'avulsion', name: "撕脫", is: "肌腱或韌帶把一小塊骨頭拉掉" },
  { key: 'stress', name: "壓力", is: "反覆負荷造成的髮絲樣裂紋；過度使用損傷" },
];
export const OPEN_CLOSED = { closed: "皮膚沒有破損", open: "骨頭刺穿皮膚：有感染風險" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["落地時膝蓋幾乎伸直", "膝蓋向內塌陷（外翻）", "腳著地固定時變向或轉身", "突然減速"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "症狀限制下的活動", is: "不會加重症狀的日常活動" },
  { step: 2, name: "有氧運動", is: "先輕度，再中度：步行、固定腳踏車" },
  { step: 3, name: "個人專項運動練習", is: "離開球隊，進行跑步或滑冰訓練，頭部不受撞擊" },
  { step: 4, name: "無接觸訓練練習", is: "強度更大的訓練、傳球；可以加入阻力訓練" },
  { step: 5, name: "完全接觸練習", is: "經醫學許可後" },
  { step: 6, name: "重返運動", is: "正常比賽" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["頭痛或“頭部有壓迫感”", "頭暈、平衡問題", "意識混亂，感覺“像在霧裡”", 'nausea', "視力模糊、對光敏感", "意識喪失（少數情況）"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "心率提升", is: "5–10 min 的輕度有氧運動：心率、血流量與肌肉溫度上升" },
  { name: "靈活性", is: "動態拉伸，覆蓋該運動用到的各個活動範圍" },
  { name: "專項", is: "強度逐步提高的練習與短距離加速" },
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
export const zoneOf = r => r > ZONE.danger ? "危險區：受傷風險急劇升高" : r > ZONE.hi ? "高於最佳點" : r >= ZONE.lo ? "最佳點" : "準備不足：負荷太小";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "保護"], ['R', "剩下的部分"], ['I', "冰"], ['C', "壓縮量"], ['E', "抬高"]];
export const POLICE = [['P', "保護"], ['OL', "最佳負荷"], ['I', "冰"], ['C', "壓縮量"], ['E', "抬高"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "發炎", from: 0, peak: 1.5, to: 6, is: "出血停止，腫脹，疼痛；白血球清除碎片" },
  { key: 'prolif', name: "修復（增殖）", from: 2, peak: 12, to: 42, is: "長出新血管；成纖維細胞沉積膠原蛋白，形成疤痕" },
  { key: 'remodel', name: "重塑", from: 21, peak: 120, to: 365, is: "隨著負荷恢復，膠原蛋白沿應力方向重新排列" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "保護", is: "控制疼痛與腫脹；保護正在癒合的組織" },
  { name: "靈活性", is: "恢復活動範圍" },
  { name: "力量", is: "重建力量、耐力與本體感覺（平衡板）" },
  { name: "功能", is: "跑步、變向、跳躍：針對該運動的專項練習" },
  { name: "重返賽場", is: "達到標準後，先恢復完整訓練，再回到比賽" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
