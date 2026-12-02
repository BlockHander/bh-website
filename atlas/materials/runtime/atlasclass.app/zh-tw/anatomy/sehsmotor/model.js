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
export const ABILITIES = ["對等結構（coordination）", "天平", "反應時間", "功率", "速度", "柔韌性", "手部靈巧性", "力量"];
export const SKILLS = [
  { name: "網球發球", uses: [0, 1, 3, 5] },
  { name: "倒立", uses: [1, 5, 7] },
  { name: "起跑", uses: [2, 3, 4] },
  { name: "射箭", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "環境", ends: ['open', 'closed'], is: "做技能動作時周圍環境變化的程度" },
  { key: 'org', name: "連續方程式", ends: ['discrete', 'continuous'], mid: 'serial', is: "有明確的開始與結束，是一串連續動作，或沒有明確的開始與結束" },
  { key: 'mus', name: "肌肉", ends: ['gross', 'fine'], is: "大肌群的動作，或小而精確的動作" },
  { key: 'pace', name: "節奏控制", ends: ["外部控制節奏", 'self-paced'], is: "誰來控制時機：環境還是運動員" },
];
export const CSKILLS = [
  { name: "網球對拉擊球", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "高爾夫推桿", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "三級跳遠", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "自由泳", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "帶球過人", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "飛鏢投擲", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "輸入", is: "感官接收顯示資訊：視覺、聽覺、觸覺、本體感覺" },
  { key: 'perception', name: "知覺", is: "選擇性注意過濾出重要的資訊；再與記憶對照而被識別" },
  { key: 'decision', name: "決策", is: "選定一個反應，並調出它的運動程式" },
  { key: 'output', name: "輸出", is: "程式被傳送到肌肉：產生動作" },
  { key: 'feedback', name: "回饋", is: "關於動作的資訊回到輸入端" },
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
  { key: 'sensory', name: "感覺儲存", holds: "感官接收的一切", lasts: "不到一秒" },
  { key: 'stm', name: "短期記憶", holds: "約 7 ± 2 項", lasts: "除非複述，約 20–30 秒" },
  { key: 'ltm', name: "長期記憶", holds: "幾乎無限", lasts: "終身：學得很好的運動程式" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "認知取向", sd: 6.0, is: "弄清楚該做什麼：錯誤多、動作生硬，需要示範與大量回饋" },
  { key: 'associative', name: "聯繫階段", sd: 3.0, is: "練習中：錯誤更少、更小；開始利用內在回饋" },
  { key: 'autonomous', name: "自動化階段", sd: 1.2, is: "自動化：穩定、流暢，注意力可以用於戰術" },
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
  { name: "集中練習", is: "長時間練習，幾乎不休息", when: "離散的簡單技能；體能好、有動力、有經驗的運動員" },
  { name: "分散練習", is: "練習被休息或其他活動打斷", when: "連續的、複雜的或消耗體力的技能；初學者" },
  { name: "固定（練習式）", is: "在穩定的環境中重複同一個動作", when: "封閉技能：罰球、高爾夫揮桿" },
  { name: "可變", is: "在不斷變化的條件下練習技能", when: "開放技能：比賽情境中的傳球；有助於建立圖式" },
  { name: "整體", is: "技能一次性練完", when: "無法分割的連續快速技能：側手翻" },
  { name: "分解（以及整體–分解–整體）", is: "子程式分開練習，然後再組合起來", when: "有可分離部分的複雜連續技能：網球發球、三級跳遠" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "陽性", shift: 0.22, is: "學會一項技能有助於另一項：羽毛球步法對壁球" },
  { key: 'zero', name: "零", shift: 0, is: "沒有影響：游泳與射箭" },
  { key: 'neg', name: "陰性", shift: -0.15, is: "學會一項技能妨礙另一項：壁球的手腕抖動用在網球正手上" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "內在", is: "來自運動員自己的感覺，例如握推桿的感覺（動覺）" },
  { name: "外在（增強）", is: "來自外部：教練、影片、記分牌" },
  { name: "結果回饋", is: "關於結果：“差 18 cm”" },
  { name: "表現回饋", is: "關於動作本身：“擊球時拍面是開的”" },
  { name: "同步 / 終結", is: "在動作中 / 動作之後" },
  { name: "正面 / 負面", is: "哪裡做得好 / 哪裡需要糾正" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "線型", fn: t => t, is: "穩定提高：實踐中很少見" },
  { key: 'neg', name: "負加速", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "早期進步很快，然後趨於平緩：簡單的技能，學得快的人" },
  { key: 'pos', name: "正加速", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "起初很慢，然後很快：複雜的技能" },
  { key: 's', name: "S 形", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "緩慢，迅速，然後趨於平緩" },
  { key: 'plateau', name: "平臺期", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "一段沒有進步的平坦階段，之後又重新進步" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "球", on: true }, { name: "發球者的球拍", on: true }, { name: "發球者的拋球", on: true },
  { name: "觀眾的噪聲", on: false }, { name: "相機閃光", on: false }, { name: "記分牌", on: false }, { name: "頭頂的一隻鳥", on: false }, { name: "裁判", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "寬廣外部", width: 'broad', dir: 'external', ex: "一名控球後衛在攻防轉換中觀察整個球場" },
  { key: 'bi', name: "寬廣內部", width: 'broad', dir: 'internal', ex: "教練或隊長在半場休息時制定戰術" },
  { key: 'ni', name: "狹窄內部", width: 'narrow', dir: 'internal', ex: "一名跳高運動員預演助跑並平復緊張" },
  { key: 'ne', name: "狹窄外部", width: 'narrow', dir: 'external', ex: "擊球手追蹤來球直到擊中球棒" },
];
