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
  { name: "胆汁質", at: [1, 1], is: "外向的で不安定：興奮しやすく、衝動的" },
  { name: "多血質", at: [1, -1], is: "外向的で安定：社交的、のんき" },
  { name: "粘液質", at: [-1, -1], is: "内向的で安定：穏やか、自制的" },
  { name: "憂うつ質", at: [-1, 1], is: "内向的で不安定：不安が強く、控えめ" },
];
export const TRAIT = [0.45, -0.4];                                // a hypothetical rugby player’s trait position
export const SITUATIONS = [
  { name: "トレーニング", d: [0, 0] },
  { name: "カップ戦の決勝", d: [-0.25, 0.75] },
  { name: "チームの社会的環境", d: [0.4, -0.2] },
];
export const behaviorAt = k => [TRAIT[0] + SITUATIONS[k].d[0], TRAIT[1] + SITUATIONS[k].d[1]];

// ---------- C.1.1 HL social learning: a model's shot, and an observer's attempts closing in ----------
export const BANDURA = [
  { key: 'att', name: "注意", is: "観察者が手本に注目する。地位が高く、自分に似た手本が最もよく注意を引く" },
  { key: 'ret', name: "保持", is: "動作が、イメージや言葉として記憶に保存される" },
  { key: 'rep', name: "運動再生", is: "観察者がそれを行う能力をもち、やってみる" },
  { key: 'mot', name: "動機づけ", is: "観察者または手本への強化が、くり返すことに価値を与える" },
];
export const MISS0 = 3.5, MISS_R = 0.45;                         // the first attempt lands 3.5 units short; each attempt keeps 45% of the error
export const miss = k => MISS0 * MISS_R ** k;

// ---------- C.1.2 mental toughness: the 4Cs, and performance as pressure rises (illustrative) ----------
export const FOURC = [
  { name: "統制群", is: "自分の人生と感情を自分で動かしていると感じること" },
  { name: "コミットメント", is: "挫折があっても目標をやり抜く" },
  { name: "挑戦", is: "プレッシャーを脅威ではなく、成長の機会と見ること" },
  { name: "自信", is: "自分の能力と、他者に対処する力への信頼" },
];
export const TOUGH = { hi: 0.15, lo: 0.6, top: 0.9 };            // performance = top − k × pressure²
export const toughPerf = (k, x) => TOUGH.top - k * x * x;

// ---------- C.1.2 HL the self-fulfilling prophecy: a loop, and two athletes drifting apart (illustrative) ----------
export const PROPHECY = [
  { key: 'expect', name: "期待", is: "コーチが選手に対する期待をもつ" },
  { key: 'treat', name: "扱い", is: "コーチはそれに応じて選手に接する：時間、称賛、フィードバックを多く、または少なく" },
  { key: 'perform', name: "性能", is: "選手の努力、自信、パフォーマンスが、その扱いに従う" },
  { key: 'confirm', name: "承認", is: "パフォーマンスが期待を裏づけるように見える" },
];
export const PROPH = { start: 60, up: 6, down: 4, laps: 4 };      // a score out of 100; per lap of the loop
export const prophHi = n => PROPH.start + PROPH.up * n, prophLo = n => PROPH.start - PROPH.down * n;

// ---------- C.1.2 HL attribution: Weiner's four causes ----------
export const CAUSES = [
  { key: 'ability', name: "能力", locus: 'internal', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'effort', name: "力（筋力）", locus: 'internal', stab: 'unstable', ctrl: 'controllable' },
  { key: 'task', name: "課題の難しさ", locus: 'external', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'luck', name: "運", locus: 'external', stab: 'unstable', ctrl: 'uncontrollable' },
];
export const EVENTS = [
  { said: "「自分はこれが得意だから勝った」", win: true, cause: 0 },
  { said: "「負けたのは向かい風だったからだ」", win: false, cause: 3 },
  { said: "「負けたのは、相手がリーグで最強だから」", win: false, cause: 2 },
  { said: "「勝ったのはより一生懸命練習したからだ」", win: true, cause: 1 },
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
  { name: "無動機", is: "行動する意図がない：「意味がわからない」", type: 'none' },
  { name: "外的", is: "報酬のため、または罰を避けるため", type: 'extrinsic' },
  { name: "取り入れ的", is: "罪悪感を避けるため、または自分に価値を感じるため", type: 'extrinsic' },
  { name: "同一視的", is: "結果に価値を感じるため", type: 'extrinsic' },
  { name: "統合的", is: "自分らしさに合っているため", type: 'extrinsic' },
  { name: "内在的", is: "活動そのものの楽しさのために", type: 'intrinsic' },
];
export const NEEDS = ["自律性", "有能感", "関係性"];
// the three needs filling over a season, each with its own timing; the regulation follows their mean
export const needs = u => [smooth(0.05, 0.6, u), smooth(0.15, 0.75, u), smooth(0.25, 0.85, u)].map(x => 0.12 + 0.86 * x);
export const regAt = u => { const n = needs(u); return (n[0] + n[1] + n[2]) / 3; };
export const regIdx = r => Math.min(Math.floor(r * SDT.length), SDT.length - 1);

// ---------- C.3.2 HL cognitive evaluation theory: a reward, felt as controlling or informational (illustrative) ----------
export const MINI = [
  { name: "認知的評価理論", is: "報酬とフィードバックが、内発的動機づけをどう高め、低めるか" },
  { name: "有機的統合理論", is: "外発的な動機が、連続体に沿ってどう内在化されるか" },
  { name: "因果律志向性理論", is: "人が長く持ち続ける傾向：自律性、統制、非人格的な志向" },
  { name: "基本的心理欲求理論", is: "ウェルビーイングは、自律性、有能感、関係性が満たされるかどうかで決まる" },
  { name: "目標内容理論", is: "内発的な目標（成長、人間関係）は、外発的な目標（お金、イメージ）よりウェルビーイングに役立つ" },
  { name: "関係性動機づけ理論", is: "自律性を支える親しい関係が、関係性の欲求を満たす" },
];
export const CET = { weeks: 12, reward: 4, start: 60, ctrl: 40, info: 78, tau: 1.6 };   // a 0–100 interest score
export const cet = (end, w) => w <= CET.reward ? CET.start : end + (CET.start - end) * Math.exp(-(w - CET.reward) / CET.tau);

// ---------- C.3.3 motivational climate: mastery (1) to performance (0); outcomes on a 0–100 scale (illustrative) ----------
export const OUTCOMES = [
  { name: "楽しさ", lo: 40, hi: 85 }, { name: "力（筋力）", lo: 45, hi: 85 },
  { name: "不安", lo: 75, hi: 30 }, { name: "やめる意図", lo: 60, hi: 20 },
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
  { name: "ダーツの投てき", opt: 0.3, w: 0.26, is: "細かく複雑：最適水準は低い" },
  { name: "バスケットボールのジャンプシュート", opt: 0.5, w: 0.3, is: "中間：最適水準は中くらい" },
  { name: "ラグビーのタックル", opt: 0.75, w: 0.34, is: "大まかで単純：最適水準は高い" },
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
  { name: "アーチャー", zone: [24, 32] },
  { name: "スプリンター", zone: [40, 48] },
  { name: "レスラー", zone: [56, 66] },
];
export const anxAt = u => IZ.lo + 4 + (IZ.hi - IZ.lo - 8) * pingpong(u);
export const inZone = (a, x) => x >= a.zone[0] && x <= a.zone[1];
export const IZ_EX = 45;

// ---------- C.4.2 coping: perceived demands against perceived resources ----------
export const DEMANDS = ["好調なライバル", "20 000 人の観客", "選考枠がかかっている"];
export const RESOURCES = ["適応度", "練習済みの作戦", "コーチの支え"];
export const COPE = [
  { name: "問題焦点型", ex: "苦手な技能の追加練習、戦術の計画、時間の管理", acts: "ストレッサーそのものに向ける" },
  { name: "情動焦点型", ex: "リラクセーション、呼吸、肯定的な自己対話、再評価、他者の支え", acts: "それが引き起こす感情に向ける" },
  { name: "回避", ex: "注意をそらす：気晴らし、休憩", acts: "しばらくその場を離れることで" },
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
  { name: "弱い2本目のサーブ", ctrl: true },
  { name: "審判の判定", ctrl: false },
  { name: "相手の戦術を知らないこと", ctrl: true },
  { name: "試合当日の雨", ctrl: false },
];
export const fits = (s, problem) => s.ctrl === problem;          // the goodness-of-fit hypothesis

// ---------- C.5.1 goal setting: a 5000 m runner's goals ----------
export const RUN5K = { d: 5000, lap: 400, goal: 930 };            // goal time 15:30 (930 s)
export const LAPS = RUN5K.d / RUN5K.lap;                          // 12.5 laps
export const LAP_T = RUN5K.goal / LAPS;                           // 74.4 s a lap
export const KM_T = RUN5K.goal / (RUN5K.d / 1000);                // 186 s a kilometer
export const SPLITS = [74.0, 74.9, 74.6, 74.1, 74.8, 74.2, 74.5, 74.3, 74.9, 74.0, 74.4, 74.6];   // first 12 laps (hypothetical)
export const LEVELS = [
  { name: "結果目標", ex: "地区決勝で勝つ", is: "他者と比べた結果" },
  { name: "パフォーマンス目標", ex: `5000 m を ${mmss(RUN5K.goal)} で走る`, is: "自分自身に対して設定した基準" },
  { name: "プロセス目標", ex: "肩の力を抜く、ラップ 74–75 秒", is: "実行中にすべきこと" },
];
export const SMART = [['S', "具体的"], ['M', "測定可能"], ['A', "達成可能"], ['R', "現実的"], ['T', 'Time-bound']];

// ---------- C.5.1 HL the goal-setting paradox: harder goals help until commitment collapses (illustrative) ----------
export const GOAL = { knee: 0.7 };
export const commit = d => d <= GOAL.knee ? 1 : Math.max(1 - (d - GOAL.knee) / (1 - GOAL.knee) * 0.8, 0.2);
export const goalPerf = d => (0.3 + 0.6 * d) * commit(d);
export const diffAt = u => 0.05 + 0.9 * pingpong(u);

// ---------- C.5.2 HL imagery: PETTLEP, and the two perspectives ----------
export const PETTLEP = [
  ["物理", "実際の技能の構えとウェアで思い描く"], ["環境", "本物の会場を思い浮かべるか、そこにいるように想像する"],
  ["課題", "自分のレベルで、実際の技能を思い描く"], ["タイミング", "実際と同じ速さで思い描く"],
  ["学習", "技能が上達するにつれてイメージを更新する"], ["感情", "本番の感情を感じる"],
  ["視点", "内的（自分の目を通して）または外的（観客として）"],
];
export const SHOT = { real: 4.2 };                                // a free-throw routine, seconds (hypothetical)
export const VIEWS = [{ name: "内的", is: "自分の目を通して：自分が見て感じるであろうもの" }, { name: "外的", is: "ビデオのように、自分を見る観客として" }];
