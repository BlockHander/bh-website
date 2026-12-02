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
  { name: "담즙질", at: [1, 1], is: "외향적이고 불안정함: 흥분하기 쉽고 충동적" },
  { name: "다혈질", at: [1, -1], is: "외향적, 안정적: 사교적이고 걱정이 없음" },
  { name: "점액질", at: [-1, -1], is: "내향적, 안정적: 침착하고 절제됨" },
  { name: "우울질", at: [-1, 1], is: "내향적, 불안정적: 불안해하고 내성적임" },
];
export const TRAIT = [0.45, -0.4];                                // a hypothetical rugby player’s trait position
export const SITUATIONS = [
  { name: "훈련", d: [0, 0] },
  { name: "컵 결승전", d: [-0.25, 0.75] },
  { name: "팀의 사회적 요인", d: [0.4, -0.2] },
];
export const behaviorAt = k => [TRAIT[0] + SITUATIONS[k].d[0], TRAIT[1] + SITUATIONS[k].d[1]];

// ---------- C.1.1 HL social learning: a model's shot, and an observer's attempts closing in ----------
export const BANDURA = [
  { key: 'att', name: "주의", is: "관찰자가 모델에 주목함. 지위가 높고 닮은 모델이 주의를 가장 잘 붙듦" },
  { key: 'ret', name: "파지", is: "행동이 이미지나 말로 기억에 저장됨" },
  { key: 'rep', name: "운동 재생", is: "관찰자가 그것을 해낼 능력이 있고 시도해 봄" },
  { key: 'mot', name: "동기", is: "관찰자나 모델에 대한 강화가 되풀이할 가치를 만듦" },
];
export const MISS0 = 3.5, MISS_R = 0.45;                         // the first attempt lands 3.5 units short; each attempt keeps 45% of the error
export const miss = k => MISS0 * MISS_R ** k;

// ---------- C.1.2 mental toughness: the 4Cs, and performance as pressure rises (illustrative) ----------
export const FOURC = [
  { name: "통제 집단", is: "자신의 삶과 감정을 자신이 이끈다고 느낌" },
  { name: "헌신", is: "좌절에도 목표를 지켜 나가기" },
  { name: "도전", is: "압박을 위협이 아니라 성장의 기회로 봄" },
  { name: "확신", is: "자신의 능력과 타인을 대하는 일에 대한 믿음" },
];
export const TOUGH = { hi: 0.15, lo: 0.6, top: 0.9 };            // performance = top − k × pressure²
export const toughPerf = (k, x) => TOUGH.top - k * x * x;

// ---------- C.1.2 HL the self-fulfilling prophecy: a loop, and two athletes drifting apart (illustrative) ----------
export const PROPHECY = [
  { key: 'expect', name: "기대", is: "코치가 선수에 대해 기대를 품음" },
  { key: 'treat', name: "처치", is: "코치가 그에 맞게 선수를 대함: 더 많은 시간, 칭찬, 피드백 또는 그 반대" },
  { key: 'perform', name: "성능", is: "선수의 노력, 자신감, 수행이 그 대우를 따라감" },
  { key: 'confirm', name: "인준", is: "수행이 기대를 확인해 주는 것처럼 보임" },
];
export const PROPH = { start: 60, up: 6, down: 4, laps: 4 };      // a score out of 100; per lap of the loop
export const prophHi = n => PROPH.start + PROPH.up * n, prophLo = n => PROPH.start - PROPH.down * n;

// ---------- C.1.2 HL attribution: Weiner's four causes ----------
export const CAUSES = [
  { key: 'ability', name: "능력", locus: 'internal', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'effort', name: "힘", locus: 'internal', stab: 'unstable', ctrl: 'controllable' },
  { key: 'task', name: "과제 난이도", locus: 'external', stab: 'stable', ctrl: 'uncontrollable' },
  { key: 'luck', name: "운", locus: 'external', stab: 'unstable', ctrl: 'uncontrollable' },
];
export const EVENTS = [
  { said: "“내가 잘해서 이겼다”", win: true, cause: 0 },
  { said: "“바람이 맞바람이라 졌다”", win: false, cause: 3 },
  { said: "“졌어요. 상대는 리그 최고예요”", win: false, cause: 2 },
  { said: "“더 열심히 훈련해서 이겼다”", win: true, cause: 1 },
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
  { name: "무동기", is: "행동할 의도가 없음: “의미를 모르겠어요”", type: 'none' },
  { name: "외적 조절", is: "보상을 위해, 또는 처벌을 피하기 위해", type: 'extrinsic' },
  { name: "내사된 조절", is: "죄책감을 피하거나 가치 있다고 느끼기 위해", type: 'extrinsic' },
  { name: "동일시된 조절", is: "결과를 소중히 여기기 때문에", type: 'extrinsic' },
  { name: "통합된 조절", is: "나라는 사람에게 어울리기 때문에", type: 'extrinsic' },
  { name: "내재적", is: "활동 자체의 즐거움을 위해", type: 'intrinsic' },
];
export const NEEDS = ["자율성", "유능성", "관계성"];
// the three needs filling over a season, each with its own timing; the regulation follows their mean
export const needs = u => [smooth(0.05, 0.6, u), smooth(0.15, 0.75, u), smooth(0.25, 0.85, u)].map(x => 0.12 + 0.86 * x);
export const regAt = u => { const n = needs(u); return (n[0] + n[1] + n[2]) / 3; };
export const regIdx = r => Math.min(Math.floor(r * SDT.length), SDT.length - 1);

// ---------- C.3.2 HL cognitive evaluation theory: a reward, felt as controlling or informational (illustrative) ----------
export const MINI = [
  { name: "인지 평가 이론", is: "보상과 피드백이 내재적 동기를 높이거나 낮추는 방식" },
  { name: "유기체 통합 이론", is: "외재적 동기가 연속선을 따라 내면화되는 방식" },
  { name: "인과 지향 이론", is: "사람의 지속적인 경향: 자율성, 통제, 비인격적 지향" },
  { name: "기본 심리 욕구 이론", is: "안녕감은 자율성, 유능감, 관계성의 충족에 달려 있음" },
  { name: "목표 내용 이론", is: "내재적 목표(성장, 관계)가 외재적 목표(돈, 이미지)보다 안녕감에 더 좋음" },
  { name: "관계 동기 이론", is: "자율성을 지지하는 친밀한 관계가 관계성 욕구를 채움" },
];
export const CET = { weeks: 12, reward: 4, start: 60, ctrl: 40, info: 78, tau: 1.6 };   // a 0–100 interest score
export const cet = (end, w) => w <= CET.reward ? CET.start : end + (CET.start - end) * Math.exp(-(w - CET.reward) / CET.tau);

// ---------- C.3.3 motivational climate: mastery (1) to performance (0); outcomes on a 0–100 scale (illustrative) ----------
export const OUTCOMES = [
  { name: "즐거움", lo: 40, hi: 85 }, { name: "힘", lo: 45, hi: 85 },
  { name: "불안", lo: 75, hi: 30 }, { name: "중도 포기 의도", lo: 60, hi: 20 },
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
  { name: "다트 던지기", opt: 0.3, w: 0.26, is: "섬세하고 복잡한 동작: 낮은 최적 수준" },
  { name: "농구 점프 슛", opt: 0.5, w: 0.3, is: "섞인 동작: 중간 정도의 최적 수준" },
  { name: "럭비 태클", opt: 0.75, w: 0.34, is: "굵고 단순한 동작: 높은 최적 수준" },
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
  { name: "양궁 선수", zone: [24, 32] },
  { name: "단거리 선수", zone: [40, 48] },
  { name: "레슬링 선수", zone: [56, 66] },
];
export const anxAt = u => IZ.lo + 4 + (IZ.hi - IZ.lo - 8) * pingpong(u);
export const inZone = (a, x) => x >= a.zone[0] && x <= a.zone[1];
export const IZ_EX = 45;

// ---------- C.4.2 coping: perceived demands against perceived resources ----------
export const DEMANDS = ["컨디션이 좋은 라이벌", "20 000명의 관중", "걸려 있는 선발 자리"];
export const RESOURCES = ["적응도", "연습한 경기 계획", "코치의 지원"];
export const COPE = [
  { name: "문제 중심", ex: "약한 기능의 추가 연습, 전술 계획, 시간 관리", acts: "스트레스 요인 자체에 대해" },
  { name: "정서 중심", ex: "이완, 호흡, 긍정적인 자기 대화, 재평가, 다른 사람의 지지", acts: "그것이 일으키는 감정에 대해" },
  { name: "회피", ex: "주의를 돌림: 기분 전환, 휴식", acts: "잠시 자리를 떠남으로써" },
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
  { name: "약한 두 번째 서브", ctrl: true },
  { name: "심판의 판정", ctrl: false },
  { name: "상대의 전술을 모르는 것", ctrl: true },
  { name: "경기 날의 비", ctrl: false },
];
export const fits = (s, problem) => s.ctrl === problem;          // the goodness-of-fit hypothesis

// ---------- C.5.1 goal setting: a 5000 m runner's goals ----------
export const RUN5K = { d: 5000, lap: 400, goal: 930 };            // goal time 15:30 (930 s)
export const LAPS = RUN5K.d / RUN5K.lap;                          // 12.5 laps
export const LAP_T = RUN5K.goal / LAPS;                           // 74.4 s a lap
export const KM_T = RUN5K.goal / (RUN5K.d / 1000);                // 186 s a kilometer
export const SPLITS = [74.0, 74.9, 74.6, 74.1, 74.8, 74.2, 74.5, 74.3, 74.9, 74.0, 74.4, 74.6];   // first 12 laps (hypothetical)
export const LEVELS = [
  { name: "결과 목표", ex: "지역 결승에서 이기기", is: "다른 사람과 비교한 결과" },
  { name: "수행 목표", ex: `5000 m를 ${mmss(RUN5K.goal)}에 달리기`, is: "자기 자신을 기준으로 세운 수준" },
  { name: "과정 목표", ex: "어깨의 힘 빼기, 랩 타임 74–75 s", is: "수행하는 동안 무엇을 할지" },
];
export const SMART = [['S', "구체적"], ['M', "측정 가능"], ['A', "달성 가능"], ['R', "현실적"], ['T', 'Time-bound']];

// ---------- C.5.1 HL the goal-setting paradox: harder goals help until commitment collapses (illustrative) ----------
export const GOAL = { knee: 0.7 };
export const commit = d => d <= GOAL.knee ? 1 : Math.max(1 - (d - GOAL.knee) / (1 - GOAL.knee) * 0.8, 0.2);
export const goalPerf = d => (0.3 + 0.6 * d) * commit(d);
export const diffAt = u => 0.05 + 0.9 * pingpong(u);

// ---------- C.5.2 HL imagery: PETTLEP, and the two perspectives ----------
export const PETTLEP = [
  ["물리", "실제 기능의 자세와 복장으로 상상함"], ["환경", "실제 경기장을 떠올리거나 거기에 있다고 상상하기"],
  ["과제", "자신의 수준에서 실제 기능을 상상함"], ["시간", "실제와 같은 속도로 상상함"],
  ["학습", "기술이 늘면 이미지도 갱신하기"], ["정서", "실제 경기에서의 감정을 느끼기"],
  ["관점", "내적(자기 눈으로) 또는 외적(관찰자로서)"],
];
export const SHOT = { real: 4.2 };                                // a free-throw routine, seconds (hypothetical)
export const VIEWS = [{ name: "내부", is: "자기 눈으로: 보고 느끼게 될 것" }, { name: "외적 조절", is: "자신을 지켜보는 관찰자로서, 영상처럼" }];
