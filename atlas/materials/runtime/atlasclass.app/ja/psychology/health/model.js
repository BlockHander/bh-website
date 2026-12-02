// Mental and physical health: every number the pages quote and the figure draws. Diagnostic rules are DSM-5-TR's
// (American Psychiatric Association, 2022); life-change units are Holmes and Rahe's Social Readjustment Rating Scale
// (1967); the 24 strengths are Peterson and Seligman's VIA classification (2004); the effect size is Smith and Glass's
// meta-analysis (1977). Curves of resistance, mood, anxiety and recovery are illustrative shapes, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const bump = (a, b, c, d, t) => smooth(a, b, t) * (1 - smooth(c, d, t));   // up over a→b, down over c→d
export const RUN = { gas: 20, stressors: 18, coping: 18, strengths: 24, bounce: 20, shelf: 30, ds: 18, synapse: 12, mood: 20, anxiety: 20, clusters: 30, talk: 12, abc: 20, outcome: 14 };
export const STILL = { gas: 13, stressors: 13, coping: 12, strengths: 18, bounce: 16, shelf: 13.5, ds: 12, synapse: 3.5, mood: 16, anxiety: 16, clusters: 13.5, talk: 4, abc: 15, outcome: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- 5.1 general adaptation syndrome (Selye): an illustrative shape ----------
// resistance to stress against time: normal before the stressor; it drops in the alarm reaction, rises above normal
// in resistance, and falls below normal in exhaustion if the stressor goes on.
export const GAS = { T: 10, on: 1, alarm: 3, resist: 7, normal: 3, low: 2.2, high: 4.5, end: 1 };
export const gasR = t => GAS.normal - (GAS.normal - GAS.low) * smooth(GAS.on, 1.6, t) * (1 - smooth(1.6, GAS.alarm, t))
  + (GAS.high - GAS.normal) * smooth(1.6, GAS.alarm, t) - (GAS.high - GAS.end) * smooth(GAS.resist, 9.5, t);
export const gasT = u => GAS.T * smooth(0.04, 0.84, u);
export const PHASES = [
  { key: 'alarm', name: "警告反応期", from: GAS.on, to: GAS.alarm, text: "交感神経系が動員される。抵抗力はいったん下がり、その後急上昇する" },
  { key: 'resist', name: "抵抗", from: GAS.alarm, to: GAS.resist, text: "ストレスホルモンは高いまま。体は対処し、正常な水準を上回っている" },
  { key: 'exhaust', name: "疲憊期", from: GAS.resist, to: GAS.T, text: "蓄えが尽きる。病気にかかりやすくなる" },
];
export const phaseAt = t => t < GAS.on ? null : PHASES.find(p => t < p.to) || PHASES[2];

// ---------- 5.1 stressors: a catastrophe, life changes (Holmes & Rahe, 1967: life-change units), daily hassles ----------
// the scale's 43 events run from 100 (death of a spouse) down to 11 (minor violations of the law)
export const SRRS = [
  { ev: "配偶者の死", lcu: 100 },
  { ev: "離婚", lcu: 73 },
  { ev: "結婚", lcu: 50, good: true },
  { ev: "個人としての際立った業績", lcu: 28, good: true },
  { ev: "転居", lcu: 20 },
  { ev: "休暇", lcu: 13, good: true },
];
export const SRRS_N = 43;
export const LIFE = [0, 2, 4];                          // the three life changes the figure stacks (indices in SRRS)
export const HASSLES = ['traffic', "携帯電話をなくす", "長い行列", 'noise', "バスの遅れ", 'chores', "口論", "締め切り", "遅いコンピューター", 'bills', "風邪", "混雑した部屋"];
export const strU = u => ({ cat: smooth(0.04, 0.2, u), life: LIFE.map((_, i) => smooth(0.22 + 0.1 * i, 0.3 + 0.1 * i, u)), hass: HASSLES.map((_, i) => smooth(0.52 + 0.025 * i, 0.56 + 0.025 * i, u)), out: smooth(0.9, 1, u) });

// ---------- 5.1 coping: three responses to the same stressor ----------
export const COPE = [
  { key: 'problem', name: "問題焦点型コーピング", act: "ストレッサーそのものを変える", ex: "試験に向けた学習計画を立てる" },
  { key: 'emotion', name: "情動焦点型コーピング", act: "ストレッサーへの反応を変える", ex: "運動する、捉え直す、散歩に出る" },
  { key: 'tend', name: "世話と友好", act: "他の人に支えを求める", ex: "友人に電話する、他の人を気づかう" },
];
// hit: the stressor arrives and distress rises; act: the coping works; out: everything resets
export const copeU = u => ({ hit: smooth(0.04, 0.22, u), act: smooth(0.32, 0.62, u), out: smooth(0.88, 1, u) });
export const DISTRESS = { peak: 1, after: 0.35 };       // gauge heights, illustrative
export const distress = u => { const p = copeU(u); return (DISTRESS.peak * p.hit - (DISTRESS.peak - DISTRESS.after) * p.act) * (1 - p.out); };

// ---------- 5.2 the VIA classification: 6 virtues, 24 character strengths (Peterson & Seligman, 2004) ----------
export const VIRTUES = [
  { name: "知恵", strengths: ['creativity', 'curiosity', 'judgment', "学ぶことを愛する心", 'perspective'] },
  { name: "勇気", strengths: ['bravery', 'perseverance', 'honesty', 'zest'] },
  { name: "人間性", strengths: ['love', 'kindness', "社会的知能"] },
  { name: "正義", strengths: ['teamwork', 'fairness', 'leadership'] },
  { name: "節度", strengths: ['forgiveness', 'humility', 'prudence', 'self-regulation'] },
  { name: "超越性", strengths: ["美を味わう心", 'gratitude', 'hope', 'humor', 'spirituality'] },
];
export const N_STRENGTHS = VIRTUES.reduce((a, v) => a + v.strengths.length, 0);   // 24
export const STRENGTH_LIST = VIRTUES.flatMap((v, i) => v.strengths.map((s, j) => ({ s, v: i, j })));
// strengths drop in one by one over most of the run, then the stacks hold and clear
export const strengthCount = u => (1 - smooth(0.92, 1, u)) * N_STRENGTHS * smooth(0.02, 0.8, u);

// ---------- 5.2 after adversity: three illustrative trajectories of everyday functioning ----------
export const BOUNCE = { T: 10, event: 1, base: 3.5 };
export const TRAJ = [
  { key: 'resilience', name: "レジリエンス", fn: t => BOUNCE.base - 0.6 * bump(BOUNCE.event, 1.4, 1.6, 3, t) },
  { key: 'recovery', name: "復興", fn: t => BOUNCE.base - 2.3 * bump(BOUNCE.event, 1.8, 2.5, 8, t) },
  { key: 'growth', name: "心的外傷後成長", fn: t => BOUNCE.base - 1.5 * bump(BOUNCE.event, 1.6, 2.2, 5.5, t) + 1.2 * smooth(4.5, 8.5, t) },
];
export const bounceT = u => BOUNCE.T * smooth(0.04, 0.84, u);

// ---------- 5.3, 5.4 the DSM-5-TR chapters this unit covers, in the manual's order ----------
export const CATS = [
  { key: 'neuro', short: 'neurodevelopmental', name: "神経発達症群", ex: "ADHD、自閉スペクトラム症" },
  { key: 'schizo', short: "統合失調症スペクトラム", name: "統合失調症スペクトラム障害および他の精神病性障害群", ex: 'schizophrenia' },
  { key: 'bipolar', short: 'bipolar', name: "双極性障害および関連障害群", ex: "双極I型障害、双極II型障害" },
  { key: 'dep', short: 'depressive', name: "抑うつ障害群", ex: "大うつ病性障害、持続性抑うつ障害" },
  { key: 'anx', short: 'anxiety', name: "不安症群", ex: "限局性恐怖症、社交不安症、パニック症、広場恐怖症、GAD" },
  { key: 'ocd', short: 'obsessive-compulsive', name: "強迫症および関連症群", ex: "強迫症、ためこみ症" },
  { key: 'trauma', short: "心的外傷およびストレス因関連", name: "心的外傷およびストレス因関連障害群", ex: 'PTSD' },
  { key: 'dissoc', short: 'dissociative', name: "解離症群", ex: "解離性健忘、解離性同一症" },
  { key: 'eat', short: "食行動", name: "食行動障害および摂食障害群", ex: "神経性やせ症、神経性過食症、過食性障害" },
  { key: 'pers', short: 'personality', name: "パーソナリティ障害群", ex: "10種、A群・B群・C群" },
];
export const CAT_RUN = RUN.shelf / CATS.length;
export const catAt = s => { const c = clk(s, 'shelf') % RUN.shelf, k = Math.floor(c / CAT_RUN); return { k, u: (c - k * CAT_RUN) / CAT_RUN }; };
export const DSM = { ed: 'DSM-5-TR', year: 2022, by: "アメリカ精神医学会", icd: 'ICD-11', icdBy: "世界保健機関" };

// ---------- 5.3 diathesis–stress: four people, one rising stress (hypothetical units) ----------
export const DIATH = [1, 2, 3, 4];                       // each person's vulnerability
export const THRESH = 5;                                 // where a disorder appears
export const STRESS_MAX = 3.5;
export const stressAt = u => STRESS_MAX * smooth(0.05, 0.7, u) * (1 - smooth(0.88, 1, u));
export const crossed = st => DIATH.filter(d => d + st >= THRESH).length;

// ---------- 5.4, 5.5 a synapse: release, binding, reuptake (and an SSRI blocking reuptake) ----------
export const SYN = { n: 10, receptors: 5, transporters: 2 };
// one molecule's trip, as a fraction of the run: falls to a receptor, binds, leaves, is taken back up
export const synPhase = (c, i) => frac(c / RUN.synapse + i / SYN.n);

// ---------- 5.4 mood over two years: illustrative courses ----------
export const MOOD = { T: 24, band: 1 };
export const mdd = t => -2.6 * bump(3, 5, 8, 10, t) - 2.3 * bump(15, 16.5, 19, 21, t) + 0.25 * Math.sin(t * 1.3);
export const bip = t => 2.6 * bump(3, 4, 6, 7, t) - 2.5 * bump(11, 12.5, 16, 18, t) + 0.25 * Math.sin(t * 1.1);
export const moodT = u => MOOD.T * smooth(0.04, 0.84, u);

// ---------- 5.4, 5.5 anxiety over an hour: escape versus staying (hypothetical ratings, 0–100) ----------
export const ANX = { T: 60, start: 10, escAt: 6, peak: 75 };
export const escape = t => ANX.start + (ANX.peak - ANX.start) * smooth(0, ANX.escAt, t) - (ANX.peak - 5) * smooth(ANX.escAt, ANX.escAt + 3, t);
export const SESSIONS = [80, 60, 42];                    // peak rating in exposure sessions 1, 2, 3
export const expose = (t, k = 0) => ANX.start + (SESSIONS[k] - ANX.start) * smooth(0, 9, t) - (SESSIONS[k] - 20) * smooth(12, 50, t);
export const anxT = u => ANX.T * smooth(0.04, 0.84, u);

// ---------- 5.4 the ten personality disorders, in three clusters ----------
export const CLUSTERS = [
  { key: 'A', name: "A群", kind: 'odd or eccentric', pds: [["猜疑性", "他者に対する広範な不信と疑い"], ["シゾイド", "人間関係からの離脱、感情表現の乏しさ"], ["統合失調型", "奇妙な信念と行動、親密な関係での居心地の悪さ"]] },
  { key: 'B', name: "B群", kind: 'dramatic, emotional or erratic', pds: [["反社会性", "他者の権利の無視と侵害"], ["境界性", "不安定な対人関係・自己像・感情、衝動性"], ["演技性", "過度の感情表出と注目を求める行動"], ["自己愛性", "誇大性、賞賛されたい欲求、共感の欠如"]] },
  { key: 'C', name: "C群", kind: 'anxious or fearful', pds: [["回避性", "社会的抑制、不全感、批判されることへの恐れ"], ["依存性", "世話をされたいという過度の欲求"], ['Obsessive-compulsive', "秩序・完全主義・統制へのとらわれ"]] },
];
export const PDS = CLUSTERS.flatMap((c, i) => c.pds.map(([name, text]) => ({ name, text, c: i })));   // 10
export const PD_RUN = RUN.clusters / PDS.length;
export const pdAt = s => { const c = clk(s, 'clusters') % RUN.clusters, k = Math.floor(c / PD_RUN); return { k, u: (c - k * PD_RUN) / PD_RUN }; };

// ---------- 5.5 a person-centered exchange: the client speaks, the therapist reflects it back ----------
export const TALK = { n: 6 };                            // words in flight each way
export const talkStep = u => u < 0.45 ? "クライエントが話す" : u < 0.9 ? "セラピストが言い返して映す" : "クライエントがそれを聞き、受け入れられる";

// ---------- 5.5 Ellis's ABC, disputed (an illustrative example) ----------
export const ABC = {
  A: "小テストに落ちる",
  B0: "何でもうまくやらなければ、私は失敗者だ",
  B1: "うまくやりたいけれど、1回の小テストで失敗者になるわけではない",
  C0: "絶望的になる。勉強をやめる",
  C1: "がっかりする。勉強の仕方を変える",
};
export const abcU = u => ({ a: smooth(0.02, 0.1, u), b: smooth(0.1, 0.2, u), c: smooth(0.2, 0.32, u), d: smooth(0.42, 0.58, u), e: smooth(0.6, 0.72, u), out: smooth(0.92, 1, u) });

// ---------- 5.5 does therapy work? Smith & Glass (1977), 375 controlled studies ----------
export const SG = { d: 0.68, studies: 375, year: 1977 };
export const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
// the standard normal CDF (Abramowitz & Stegun 7.1.26 for erf, error under 1.5e-7)
export const cdf = x => { const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * z), y = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); return 0.5 * (1 + Math.sign(x) * y); };
export const SG_PCT = Math.round(100 * cdf(SG.d));     // 75: the average treated client beats this share of the untreated
export const shiftAt = u => SG.d * smooth(0.08, 0.5, u) * (1 - smooth(0.88, 1, u));
