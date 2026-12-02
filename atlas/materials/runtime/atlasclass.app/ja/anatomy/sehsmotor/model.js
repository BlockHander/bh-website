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
export const ABILITIES = ["Coordination(等位)", "天秤", "反応時間", "電力", "速さ", "柔軟性", "巧緻性", "筋力"];
export const SKILLS = [
  { name: "テニスのサーブ", uses: [0, 1, 3, 5] },
  { name: "逆立ち", uses: [1, 5, 7] },
  { name: "スプリントのスタート", uses: [2, 3, 4] },
  { name: "アーチェリーの射", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "環境", ends: ['open', 'closed'], is: "技能を行う間に、周りの状況がどれだけ変わるか" },
  { key: 'org', name: "連続の式", ends: ['discrete', 'continuous'], mid: 'serial', is: "はっきりした始まりと終わりがある、連なっている、またはどちらもはっきりしない" },
  { key: 'mus', name: "筋", ends: ['gross', 'fine'], is: "大きな筋群を使う、または小さく精密な動き" },
  { key: 'pace', name: "ペース", ends: ["外的にペースが決まる", 'self-paced'], is: "タイミングを誰が決めるか：環境か、実施者か" },
];
export const CSKILLS = [
  { name: "テニスのラリーのストローク", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "ゴルフのパット", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "三段跳び", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "クロールの泳ぎ", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "ディフェンダーをかわすドリブル", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "ダーツの投てき", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "入力", is: "感覚が表示を拾う：視覚、聴覚、触覚、固有受容感覚" },
  { key: 'perception', name: "知覚", is: "選択的注意が重要なものを選び出し、記憶と照らして認識される" },
  { key: 'decision', name: "意思決定", is: "反応が選ばれ、その運動プログラムが呼び出される" },
  { key: 'output', name: "出力", is: "プログラムが筋に送られる：動き" },
  { key: 'feedback', name: "フィードバック", is: "動きについての情報が入力に戻る" },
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
  { key: 'sensory', name: "感覚貯蔵", holds: "感覚が取り入れるすべて", lasts: "1秒未満" },
  { key: 'stm', name: "短期記憶", holds: "約 7 ± 2 項目", lasts: "復唱しなければ約 20–30 秒" },
  { key: 'ltm', name: "長期記憶", holds: "事実上無制限", lasts: "一生：よく学習された運動プログラム" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "認知", sd: 6.0, is: "何をすべきか考える段階：誤りが多く、ぎこちなく、手本と多くのフィードバックが必要" },
  { key: 'associative', name: "連合段階", sd: 3.0, is: "練習する段階：誤りが少なく小さくなり、内在的フィードバックを使い始める" },
  { key: 'autonomous', name: "自動化段階", sd: 1.2, is: "自動化した段階：安定して流れるようで、注意を戦術に向けられる" },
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
  { name: "集中練習", is: "ほとんど、またはまったく休まない長い練習", when: "離散的で単純な技能。体力があり、意欲的で、経験のある実施者" },
  { name: "分散練習", is: "休みやほかの活動で区切られる練習", when: "連続的、複雑、またはきつい技能。初心者" },
  { name: "固定練習（ドリル）", is: "安定した環境で同じ動きをくり返す", when: "クローズドスキル：フリースロー、ゴルフのスイング" },
  { name: "可変", is: "変化する状況で練習される技能", when: "オープンスキル：試合場面でのパス。スキーマが築かれる" },
  { name: "全体", is: "技能を一度にまとめて練習する", when: "連続的で速く、区切れない技能：側転" },
  { name: "部分練習（と全体–部分–全体）", is: "サブルーチンを別々に練習し、それから組み合わせる", when: "部分に分けられる複雑な連続技能：テニスのサーブ、三段跳び" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "陽性", shift: 0.22, is: "ある技能の学習が別の技能を助ける：バドミントンのフットワークからスカッシュへ" },
  { key: 'zero', name: "ゼロ", shift: 0, is: "効果なし：水泳とアーチェリー" },
  { key: 'neg', name: "陰性", shift: -0.15, is: "ある技能の学習が別の技能のじゃまをする：スカッシュの手首のはね上げが、テニスのフォアハンドで" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "内在的", is: "実施者自身の感覚から。例：パターの感触（運動感覚）" },
  { name: "外在的（付加的）", is: "外から：コーチ、ビデオ、スコアボード" },
  { name: "結果の知識", is: "結果について：「18 cm 足りない」" },
  { name: "パフォーマンスの知識", is: "動きについて：「インパクトでフェースが開いていた」" },
  { name: "同時 / 終末", is: "動作中 / 動作後" },
  { name: "肯定的 / 否定的", is: "うまくできたこと / 直すべきこと" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "線状", fn: t => t, is: "着実な向上：実際にはまれ" },
  { key: 'neg', name: "負の加速", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "初めに速く上達して横ばいになる：単純な技能、飲み込みの速い学習者" },
  { key: 'pos', name: "正の加速", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "初めはゆっくり、それから急に伸びる：複雑な技能" },
  { key: 's', name: "S字形", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "ゆっくり、急速に、そして頭打ちに" },
  { key: 'plateau', name: "プラトー", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "上達しない平らな区間があり、そのあと再び進む" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "ボール", on: true }, { name: "サーバーのラケット", on: true }, { name: "サーバーのトス", on: true },
  { name: "観客の声", on: false }, { name: "カメラのフラッシュ", on: false }, { name: "スコアボード", on: false }, { name: "頭上の鳥", on: false }, { name: "審判", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "広い外的注意", width: 'broad', dir: 'external', ex: "切り替えの場面でコート全体を読むポイントガード" },
  { key: 'bi', name: "広い内的注意", width: 'broad', dir: 'internal', ex: "ハーフタイムに戦術を立てるコーチやキャプテン" },
  { key: 'ni', name: "狭い内的注意", width: 'narrow', dir: 'internal', ex: "助走を頭の中で練習し、緊張を静める走り高跳びの選手" },
  { key: 'ne', name: "狭い外的注意", width: 'narrow', dir: 'external', ex: "ボールがバットに当たるまで目で追う打者" },
];
