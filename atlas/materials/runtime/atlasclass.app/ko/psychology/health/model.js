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
  { key: 'alarm', name: "경고 반응", from: GAS.on, to: GAS.alarm, text: "교감 신경계가 동원된다. 저항은 떨어졌다가 급상승한다" },
  { key: 'resist', name: "저항", from: GAS.alarm, to: GAS.resist, text: "스트레스 호르몬이 높게 유지된다. 몸은 정상 수준보다 높은 상태로 버틴다" },
  { key: 'exhaust', name: "소진", from: GAS.resist, to: GAS.T, text: "비축분이 바닥나고 질병에 대한 취약성이 높아진다" },
];
export const phaseAt = t => t < GAS.on ? null : PHASES.find(p => t < p.to) || PHASES[2];

// ---------- 5.1 stressors: a catastrophe, life changes (Holmes & Rahe, 1967: life-change units), daily hassles ----------
// the scale's 43 events run from 100 (death of a spouse) down to 11 (minor violations of the law)
export const SRRS = [
  { ev: "배우자의 죽음", lcu: 100 },
  { ev: "이혼", lcu: 73 },
  { ev: "결혼", lcu: 50, good: true },
  { ev: "뛰어난 개인적 성취", lcu: 28, good: true },
  { ev: "거주지 변경", lcu: 20 },
  { ev: "휴가", lcu: 13, good: true },
];
export const SRRS_N = 43;
export const LIFE = [0, 2, 4];                          // the three life changes the figure stacks (indices in SRRS)
export const HASSLES = ['traffic', "잃어버린 휴대폰", "긴 줄", 'noise', "늦게 오는 버스", 'chores', "말다툼", "마감 기한", "느린 컴퓨터", 'bills', "감기", "붐비는 방"];
export const strU = u => ({ cat: smooth(0.04, 0.2, u), life: LIFE.map((_, i) => smooth(0.22 + 0.1 * i, 0.3 + 0.1 * i, u)), hass: HASSLES.map((_, i) => smooth(0.52 + 0.025 * i, 0.56 + 0.025 * i, u)), out: smooth(0.9, 1, u) });

// ---------- 5.1 coping: three responses to the same stressor ----------
export const COPE = [
  { key: 'problem', name: "문제 중심 대처", act: "스트레스 요인 자체를 바꾼다", ex: "시험 공부 계획을 세운다" },
  { key: 'emotion', name: "정서 중심 대처", act: "그에 대한 반응을 바꾼다", ex: "운동하고, 재평가하고, 산책한다" },
  { key: 'tend', name: "돌봄과 어울림", act: "다른 사람에게 지지를 구한다", ex: "친구에게 전화하고 다른 사람을 돌본다" },
];
// hit: the stressor arrives and distress rises; act: the coping works; out: everything resets
export const copeU = u => ({ hit: smooth(0.04, 0.22, u), act: smooth(0.32, 0.62, u), out: smooth(0.88, 1, u) });
export const DISTRESS = { peak: 1, after: 0.35 };       // gauge heights, illustrative
export const distress = u => { const p = copeU(u); return (DISTRESS.peak * p.hit - (DISTRESS.peak - DISTRESS.after) * p.act) * (1 - p.out); };

// ---------- 5.2 the VIA classification: 6 virtues, 24 character strengths (Peterson & Seligman, 2004) ----------
export const VIRTUES = [
  { name: "지혜", strengths: ['creativity', 'curiosity', 'judgment', "배움에 대한 사랑", 'perspective'] },
  { name: "용기", strengths: ['bravery', 'perseverance', 'honesty', 'zest'] },
  { name: "인간애", strengths: ['love', 'kindness', "사회적 지능"] },
  { name: "정의", strengths: ['teamwork', 'fairness', 'leadership'] },
  { name: "절제", strengths: ['forgiveness', 'humility', 'prudence', 'self-regulation'] },
  { name: "초월", strengths: ["아름다움에 대한 감상", 'gratitude', 'hope', 'humor', 'spirituality'] },
];
export const N_STRENGTHS = VIRTUES.reduce((a, v) => a + v.strengths.length, 0);   // 24
export const STRENGTH_LIST = VIRTUES.flatMap((v, i) => v.strengths.map((s, j) => ({ s, v: i, j })));
// strengths drop in one by one over most of the run, then the stacks hold and clear
export const strengthCount = u => (1 - smooth(0.92, 1, u)) * N_STRENGTHS * smooth(0.02, 0.8, u);

// ---------- 5.2 after adversity: three illustrative trajectories of everyday functioning ----------
export const BOUNCE = { T: 10, event: 1, base: 3.5 };
export const TRAJ = [
  { key: 'resilience', name: "회복탄력성", fn: t => BOUNCE.base - 0.6 * bump(BOUNCE.event, 1.4, 1.6, 3, t) },
  { key: 'recovery', name: "회복", fn: t => BOUNCE.base - 2.3 * bump(BOUNCE.event, 1.8, 2.5, 8, t) },
  { key: 'growth', name: "외상 후 성장", fn: t => BOUNCE.base - 1.5 * bump(BOUNCE.event, 1.6, 2.2, 5.5, t) + 1.2 * smooth(4.5, 8.5, t) },
];
export const bounceT = u => BOUNCE.T * smooth(0.04, 0.84, u);

// ---------- 5.3, 5.4 the DSM-5-TR chapters this unit covers, in the manual's order ----------
export const CATS = [
  { key: 'neuro', short: 'neurodevelopmental', name: "신경발달 장애", ex: "ADHD, 자폐 스펙트럼 장애" },
  { key: 'schizo', short: "조현병 스펙트럼", name: "조현병 스펙트럼 및 기타 정신병적 장애", ex: 'schizophrenia' },
  { key: 'bipolar', short: 'bipolar', name: "양극성 및 관련 장애", ex: "양극성 장애 I형, 양극성 장애 II형" },
  { key: 'dep', short: 'depressive', name: "우울 장애", ex: "주요 우울 장애, 지속성 우울 장애" },
  { key: 'anx', short: 'anxiety', name: "불안 장애", ex: "특정 공포증, 사회 불안, 공황 장애, 광장 공포증, 범불안 장애" },
  { key: 'ocd', short: 'obsessive-compulsive', name: "강박 및 관련 장애", ex: "강박 장애, 수집광 장애" },
  { key: 'trauma', short: "외상 및 스트레스 요인", name: "외상 및 스트레스 관련 장애", ex: 'PTSD' },
  { key: 'dissoc', short: 'dissociative', name: "해리 장애", ex: "해리성 기억상실, 해리성 정체성 장애" },
  { key: 'eat', short: "급식 및 섭식", name: "급식 및 섭식 장애", ex: "신경성 식욕부진증, 신경성 폭식증, 폭식 장애" },
  { key: 'pers', short: 'personality', name: "성격 장애", ex: "열 가지, A·B·C 군집" },
];
export const CAT_RUN = RUN.shelf / CATS.length;
export const catAt = s => { const c = clk(s, 'shelf') % RUN.shelf, k = Math.floor(c / CAT_RUN); return { k, u: (c - k * CAT_RUN) / CAT_RUN }; };
export const DSM = { ed: 'DSM-5-TR', year: 2022, by: "미국 정신의학회", icd: 'ICD-11', icdBy: "세계보건기구" };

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
  { key: 'A', name: "A군", kind: 'odd or eccentric', pds: [["편집성", "다른 사람에 대한 만연한 불신과 의심"], ["분열성", "관계로부터의 이탈, 제한된 감정 표현"], ["분열형", "기이한 믿음과 행동, 가까운 관계에서의 불편감"]] },
  { key: 'B', name: "B군", kind: 'dramatic, emotional or erratic', pds: [["반사회성", "타인의 권리를 무시하고 침해함"], ["경계성", "불안정한 대인 관계, 자아상, 감정과 충동성"], ["연극성", "과도한 감정 표현과 관심 끌기"], ["자기애성", "과대성, 찬사에 대한 욕구, 공감 부족"]] },
  { key: 'C', name: "C군", kind: 'anxious or fearful', pds: [["회피성", "사회적 억제, 부적절감, 비판에 대한 두려움"], ["의존성", "돌봄을 받고자 하는 과도한 욕구"], ['Obsessive-compulsive', "질서, 완벽주의, 통제에 대한 몰두"]] },
];
export const PDS = CLUSTERS.flatMap((c, i) => c.pds.map(([name, text]) => ({ name, text, c: i })));   // 10
export const PD_RUN = RUN.clusters / PDS.length;
export const pdAt = s => { const c = clk(s, 'clusters') % RUN.clusters, k = Math.floor(c / PD_RUN); return { k, u: (c - k * PD_RUN) / PD_RUN }; };

// ---------- 5.5 a person-centered exchange: the client speaks, the therapist reflects it back ----------
export const TALK = { n: 6 };                            // words in flight each way
export const talkStep = u => u < 0.45 ? "내담자가 말한다" : u < 0.9 ? "상담자가 되돌려 준다" : "내담자가 그것을 듣고 수용받는다";

// ---------- 5.5 Ellis's ABC, disputed (an illustrative example) ----------
export const ABC = {
  A: "퀴즈에서 떨어진다",
  B0: "나는 모든 일을 잘해야 해, 아니면 실패자야",
  B1: "잘하고 싶지만, 퀴즈 하나로 내가 실패자가 되는 건 아니야",
  C0: "절망하고 공부를 그만둔다",
  C1: "실망하지만 공부 방식을 바꾼다",
};
export const abcU = u => ({ a: smooth(0.02, 0.1, u), b: smooth(0.1, 0.2, u), c: smooth(0.2, 0.32, u), d: smooth(0.42, 0.58, u), e: smooth(0.6, 0.72, u), out: smooth(0.92, 1, u) });

// ---------- 5.5 does therapy work? Smith & Glass (1977), 375 controlled studies ----------
export const SG = { d: 0.68, studies: 375, year: 1977 };
export const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
// the standard normal CDF (Abramowitz & Stegun 7.1.26 for erf, error under 1.5e-7)
export const cdf = x => { const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * z), y = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); return 0.5 * (1 + Math.sign(x) * y); };
export const SG_PCT = Math.round(100 * cdf(SG.d));     // 75: the average treated client beats this share of the untreated
export const shiftAt = u => SG.d * smooth(0.08, 0.5, u) * (1 - smooth(0.88, 1, u));
