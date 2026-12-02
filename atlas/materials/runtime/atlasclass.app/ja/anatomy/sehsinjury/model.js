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
  { key: 'previous', kind: 'intrinsic', name: "過去のけが", why: "単独で最も強い予測因子：瘢痕組織、筋力低下、動きの変化" },
  { key: 'age', kind: 'intrinsic', name: "年齢と成長", why: "若い人では成長板、加齢とともに修復が遅くなり組織の弾力が低下" },
  { key: 'imbalance', kind: 'intrinsic', name: "筋のアンバランス", why: "例：強い大腿四頭筋に対して弱いハムストリングス" },
  { key: 'flex', kind: 'intrinsic', name: "柔軟性", why: "少なすぎる（筋が硬い）、または多すぎる（関節がゆるい）" },
  { key: 'fitness', kind: 'intrinsic', name: "体力と疲労", why: "疲れた筋は関節を守る力が弱まり、技術が乱れる" },
  { key: 'align', kind: 'intrinsic', name: "整列（アライメント）", why: "例：扁平足、膝の外反（X脚）、脚長差" },
  { key: 'load', kind: 'extrinsic', name: "トレーニングの誤り", why: "急ぎすぎ、増やしすぎ：負荷の急な上昇" },
  { key: 'surface', kind: 'extrinsic', name: "面", why: "かたい、でこぼこした、またはすべりやすい地面" },
  { key: 'equip', kind: 'extrinsic', name: "用具", why: "すり減った靴、合っていない防具" },
  { key: 'weather', kind: 'extrinsic', name: "環境", why: "暑さ、寒さ、雨、暗さ" },
  { key: 'contact', kind: 'extrinsic', name: "ほかの選手", why: "衝突、反則、実力の違う相手" },
  { key: 'coach', kind: 'extrinsic', name: "指導とルール", why: "誤った技術の指導、守られないルール" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "腱障害", ex: "ランナーやジャンパーのアキレス腱や膝蓋腱" },
  { name: "疲労骨折", ex: "走行距離を急に増やしたあとの脛骨や中足骨" },
  { name: "脛骨内側ストレス症候群", ex: "「シンスプリント」" },
  { name: "外側上顆痛", ex: "「テニス肘」" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "捻挫", tissue: "靭帯（骨と骨をつなぐ）", ex: "内がえしした足首が前距腓靱帯を引き伸ばす" },
  { key: 'strain', name: "肉ばなれ", tissue: "筋または腱", ex: "スプリント中に痛めたハムストリング" },
  { key: 'contusion', name: "打撲", tissue: "直接の打撃による筋の損傷", ex: "「ももかん」：ももへの膝打ち" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "伸びて、微小な断裂がある。軽い痛みで、関節は安定" },
  { g: 'II', torn: 0.5, is: "部分断裂。腫れ、内出血、いくらかの機能低下" },
  { g: 'III', torn: 1, is: "完全断裂。グレードIIより痛みが少ないことが多いが、安定性も機能もない" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "横骨折", is: "骨をまっすぐ横切る。直接の打撃" },
  { key: 'oblique', name: "斜骨折", is: "骨幹を斜めに横切る" },
  { key: 'spiral', name: "渦巻き", is: "骨の軸にらせん状に巻きつく。ねじる力（足を踏ん張った、スキーのビンディング）" },
  { key: 'comminuted', name: "粉砕骨折", is: "3つ以上の破片。強い衝撃" },
  { key: 'greenstick', name: "若木骨折", is: "片側が曲がってひびが入る。若く柔軟な骨" },
  { key: 'avulsion', name: "剥離骨折", is: "腱や靱帯が骨のかけらを引き離す" },
  { key: 'stress', name: "ストレス", is: "くり返しの負荷によるごく細いひび。使い過ぎ障害" },
];
export const OPEN_CLOSED = { closed: "皮膚は破れていない", open: "骨が皮膚を突き破る：感染の危険" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["膝がほぼ伸びたまま着地する", "膝が内側に崩れる（外反）", "踏み込んだ足で切り返しやピボットをする", "急な減速"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "症状が出ない範囲の活動", is: "症状を悪化させない日常生活動作" },
  { step: 2, name: "有酸素運動", is: "軽い運動、次に中程度の運動：ウォーキング、固定式自転車" },
  { step: 3, name: "競技別の個人トレーニング", is: "チームから離れてのランニングやスケーティングの練習、頭への衝撃なし" },
  { step: 4, name: "非接触の練習ドリル", is: "より激しい練習、パス。レジスタンストレーニングを加えてもよい" },
  { step: 5, name: "フルコンタクトの練習", is: "医師の許可のあと" },
  { step: 6, name: "競技復帰", is: "通常の試合" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["頭痛、または「頭が圧迫される感じ」", "めまい、バランスの問題", "混乱、「もやがかかった」感じ", 'nausea', "かすみ目、光に対する過敏", "意識の消失（少数の例で）"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "心拍数を上げる運動", is: "5〜10 分の軽い有酸素運動：心拍数、血流、筋温が上がる" },
  { name: "可動性", is: "その競技で使う可動域での動的ストレッチ" },
  { name: "競技に特化した運動", is: "強度を上げながらのドリルと短い加速" },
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
export const zoneOf = r => r > ZONE.danger ? "危険域：けがのリスクが急に高まる" : r > ZONE.hi ? "最適域より上" : r >= ZONE.lo ? "最適域" : "準備不足：負荷が少なすぎる";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "保護"], ['R', "残り"], ['I', "氷"], ['C', "縮み"], ['E', "挙上"]];
export const POLICE = [['P', "保護"], ['OL', "最適な負荷"], ['I', "氷"], ['C', "縮み"], ['E', "挙上"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "炎症", from: 0, peak: 1.5, to: 6, is: "出血が止まる、腫れ、痛み。白血球が破片を片づける" },
  { key: 'prolif', name: "修復（増殖）", from: 2, peak: 12, to: 42, is: "新しい血管。線維芽細胞がコラーゲンを瘢痕として敷き詰める" },
  { key: 'remodel', name: "リモデリング", from: 21, peak: 120, to: 365, is: "負荷が戻るにつれて、コラーゲンが応力の方向にそろう" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "保護", is: "痛みと腫れを抑える。治りつつある組織を守る" },
  { name: "可動性", is: "可動域を回復する" },
  { name: "筋力", is: "筋力、持久力、固有受容感覚（バランスボード）を立て直す" },
  { name: "はたらき", is: "走る、切り返す、跳ぶ：競技に特化した練習" },
  { name: "競技復帰", is: "基準を満たしたら、通常のトレーニング、そして試合へ" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
