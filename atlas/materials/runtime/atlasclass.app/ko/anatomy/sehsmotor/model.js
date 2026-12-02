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
export const ABILITIES = ["대등 관계", "저울", "반응 시간", "전력", "속력", "유연성", "손의 정교함", "근력"];
export const SKILLS = [
  { name: "테니스 서브", uses: [0, 1, 3, 5] },
  { name: "물구나무서기", uses: [1, 5, 7] },
  { name: "스프린트 출발", uses: [2, 3, 4] },
  { name: "양궁 사격", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "환경", ends: ['open', 'closed'], is: "기능을 하는 동안 주변 환경이 얼마나 변하는가" },
  { key: 'org', name: "연속 방정식", ends: ['discrete', 'continuous'], mid: 'serial', is: "시작과 끝이 분명함, 연쇄, 또는 시작과 끝이 분명하지 않음" },
  { key: 'mus', name: "근육", ends: ['gross', 'fine'], is: "큰 근육군, 또는 작고 정밀한 움직임" },
  { key: 'pace', name: "페이스 조절", ends: ["외부에서 정해지는 속도", 'self-paced'], is: "누가 타이밍을 조절하는가: 환경 또는 수행자" },
];
export const CSKILLS = [
  { name: "테니스 랠리 스트로크", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "골프 퍼팅", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "세단뛰기", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "자유형 수영", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "수비수를 제치는 드리블", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "다트 던지기", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "입력", is: "감각이 표시 정보를 받아들임: 시각, 청각, 촉각, 고유수용성 감각" },
  { key: 'perception', name: "지각", is: "선택적 주의가 중요한 것을 거르고, 기억에 비추어 알아봄" },
  { key: 'decision', name: "의사 결정", is: "반응을 고르고 그에 맞는 운동 프로그램을 불러옴" },
  { key: 'output', name: "출력", is: "프로그램이 근육으로 전달됨: 움직임" },
  { key: 'feedback', name: "피드백", is: "움직임에 대한 정보가 입력으로 돌아옴" },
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
  { key: 'sensory', name: "감각 저장고", holds: "감각이 받아들이는 모든 것", lasts: "1초 미만" },
  { key: 'stm', name: "단기기억", holds: "약 7 ± 2개", lasts: "되뇌지 않으면 약 20–30초" },
  { key: 'ltm', name: "장기기억", holds: "사실상 무제한", lasts: "평생: 잘 학습된 운동 프로그램" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "인지", sd: 6.0, is: "무엇을 할지 알아내는 단계: 실수가 많고 동작이 끊기며, 시범과 많은 피드백이 필요함" },
  { key: 'associative', name: "연합 단계", sd: 3.0, is: "연습하는 단계: 실수가 줄고 작아지며, 내재적 피드백을 쓰기 시작함" },
  { key: 'autonomous', name: "자동화 단계", sd: 1.2, is: "자동화: 일관되고 매끄러우며, 주의를 전술에 쓸 수 있음" },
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
  { name: "집중 연습", is: "휴식이 거의 또는 전혀 없는 긴 연습", when: "단속적이고 단순한 기능, 체력이 좋고 의욕이 있으며 경험 많은 수행자" },
  { name: "분산 연습", is: "휴식이나 다른 활동으로 나누어 하는 연습", when: "연속적이거나 복잡하거나 힘든 기능, 초보자" },
  { name: "고정 연습(드릴)", is: "안정된 환경에서 같은 움직임을 반복함", when: "폐쇄 기능: 자유투, 골프 스윙" },
  { name: "가변", is: "변하는 조건에서 연습하는 기능", when: "개방 기능: 경기 상황에서의 패스, 스키마를 쌓음" },
  { name: "전체", is: "한꺼번에 연습하는 기술", when: "쪼갤 수 없는 연속적이고 빠른 기능: 옆돌기" },
  { name: "부분 연습(그리고 전체–부분–전체)", is: "하위 동작을 따로 연습한 뒤 다시 합침", when: "나눌 수 있는 부분이 있는 복잡한 순차 기능: 테니스 서브, 세단뛰기" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "양성", shift: 0.22, is: "한 기능을 배우면 다른 기능에 도움이 됨: 배드민턴 발놀림에서 스쿼시로" },
  { key: 'zero', name: "0", shift: 0, is: "효과 없음: 수영과 양궁" },
  { key: 'neg', name: "음성", shift: -0.15, is: "한 기능을 배우면 다른 기능에 방해가 됨: 테니스 포핸드에서 스쿼시의 손목 스냅" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "내재적", is: "수행자 자신의 감각에서 옴, 예: 퍼터의 느낌(운동 감각)" },
  { name: "외재적(보강적)", is: "바깥에서 옴: 코치, 영상, 점수판" },
  { name: "결과에 대한 지식", is: "결과에 관하여: \"18 cm 모자람\"" },
  { name: "수행에 대한 지식", is: "움직임에 대한 것: \"임팩트 때 페이스가 열려 있었다\"" },
  { name: "동시 / 종결", is: "움직이는 동안 / 끝난 뒤" },
  { name: "긍정적 / 부정적", is: "잘한 점 / 고쳐야 할 점" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "선형", fn: t => t, is: "꾸준한 향상: 실제로는 드묾" },
  { key: 'neg', name: "감속 곡선", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "초반에 빨리 늘다가 완만해짐: 단순한 기능, 빨리 배우는 사람" },
  { key: 'pos', name: "가속 곡선", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "처음엔 느리다가 빨라짐: 복잡한 기능" },
  { key: 's', name: "S자형", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "느리게, 빠르게, 그다음 완만해짐" },
  { key: 'plateau', name: "정체기", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "향상이 없는 평탄한 구간이 있다가 다시 진전함" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "공", on: true }, { name: "서버의 라켓", on: true }, { name: "서버의 토스", on: true },
  { name: "관중의 소음", on: false }, { name: "카메라 플래시", on: false }, { name: "점수판", on: false }, { name: "머리 위의 새", on: false }, { name: "심판", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "넓은 외부", width: 'broad', dir: 'external', ex: "전환 상황에서 코트 전체를 읽는 포인트 가드" },
  { key: 'bi', name: "넓은 내부", width: 'broad', dir: 'internal', ex: "하프타임에 전술을 짜는 코치나 주장" },
  { key: 'ni', name: "좁은 내부", width: 'narrow', dir: 'internal', ex: "도움닫기를 연습하며 긴장을 가라앉히는 높이뛰기 선수" },
  { key: 'ne', name: "좁은 외부", width: 'narrow', dir: 'external', ex: "공이 배트에 닿을 때까지 공을 따라가는 타자" },
];
