// The argument essay (AP English Language, free-response question 3): every number and every short text the pages
// quote and the figure draws. Exam facts are the CED's (effective Fall 2024, pp. 107–111) and the scoring rubric's
// (effective Fall 2019); prompts, theses and drafts are written for Atlas and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { building: 16, prompt: 18, terms: 14, roofs: 20, sources: 20, footing: 12, plan: 20, column: 12, trim: 14, bands: 20, context: 14, essay: 14, score: 14 };
export const STILL = { building: 6, prompt: 3, terms: 7, roofs: 18, sources: 13, footing: 7.5, plan: 6, column: 9.5, trim: 4.4, bands: 18, context: 10, essay: 10, score: 11.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a scene that shows n things in turn: which one (k) and how far through it (u)
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam ----------
// Section II: three essays in 2 h 15 min, a 15-minute reading period included; about 40 minutes each; 55% of the score
export const EXAM = { essays: 3, minutes: 135, reading: 15, per: 40, share: 55, points: 6 };
export const ROWS = [
  { key: 'A', name: "Thesis", max: 1, skills: '4.B' },
  { key: 'B', name: "근거와 commentary", max: 4, skills: "2.A 4.A 6.A 6.B 6.C" },
  { key: 'C', name: "Sophistication", max: 1, skills: "2.A 4.C 6.B 8.A 8.B 8.C" },
];
export const MAX = ROWS.reduce((a, r) => a + r.max, 0);   // 6
// the CED's stable wording for question 3: the bracketed part changes, the sentence does not
export const STABLE = "Write an essay that argues your position on";

// ---------- the prompt scene: one fixed sentence, a subject that changes ----------
export const PROMPTS = [
  { kind: 'a quotation', subject: "the value of simplifying one’s life" },
  { kind: 'a concept', subject: "whether failure teaches more than success" },
  { kind: 'background on an issue', subject: "the obligations of a bystander" },
];

// ---------- reading the prompt: the subject's key terms, each opened into the questions it raises ----------
export const WORDS = ['the', 'value', 'of', 'simplifying', "one’s life"];
export const OPEN = { value: ["누구에게?", "어떤 대가를 치르고?"], simplifying: ["선택에 의해서?", "무엇을 덜어 내는가?"] };
export const termsU = u => ({ lift: smooth(0.06, 0.24, u), open: smooth(0.26, 0.46, u), shut: smooth(0.8, 0.94, u) });

// ---------- Row A: four candidate theses on the Thoreau prompt, dropped onto the columns one at a time ----------
export const THESES = [
  { key: 'restate', verdict: "과제문을 되풀이함: 0", text: "Thoreau writes about the value of simplifying one’s life." },
  { key: 'both', verdict: "양쪽을 말할 뿐 입장이 없음: 0", text: "Simplifying has advantages and disadvantages." },
  { key: 'fact', verdict: "누구나 아는 사실: 0", text: "Phones give people more things to keep track of." },
  { key: 'pos', verdict: "옹호할 만한 입장: 1", text: "Simplifying is worth it only when it frees attention for something that matters more." },
];

// ---------- evidence: where it comes from (CLE-1.C), one example of each for the Thoreau prompt ----------
export const SOURCES = [
  { key: 'reading', name: 'reading', ex: "프랭클린의 Autobiography: 덕목마다 한 쪽씩, 열세 가지 덕목" },
  { key: 'history', name: 'history', ex: "월든의 소로: 2년 2개월을 보낸 뒤 마을로 돌아옴" },
  { key: 'current', name: "시사 문제", ex: "교실에 휴대전화를 들이지 못하게 하는 주 법률" },
  { key: 'obs', name: "관찰", ex: "숙제를 시작하기 전에 단체 채팅 메시지 마흔 개에 답하는 친구" },
  { key: 'exp', name: "개인 경험", ex: "다른 팀에서 대표팀에 들려고 한 팀을 그만둔 시즌" },
];

// ---------- specific beats general: two footings under the same load ----------
export const SPEC = {
  specific: "소로는 “buys and sells men, women, and children”라고 쓴 주에 세금 내기를 거부해 투옥되었다",
  general: "역사 속의 많은 사람이 소박하게 살면서 더 행복했다",
};
export const footU = u => ({ load: smooth(0.08, 0.26, u), crack: smooth(0.32, 0.5, u), back: smooth(0.86, 0.98, u) });

// ---------- planning: about 40 minutes for the essay ----------
export const PLAN = [{ key: 'plan', name: 'plan', min: 5 }, { key: 'write', name: 'write', min: 30 }, { key: 'reread', name: 'reread', min: 5 }];
export const PLAN_MIN = PLAN.reduce((a, p) => a + p.min, 0);   // 40
// planning gets most of the loop, so its steps can be read; then the minutes run at the writing pace
export const planMin = u => u < 0.5 ? PLAN[0].min * smooth(0.04, 0.5, u) : u < 0.84 ? PLAN[0].min + PLAN[1].min * (u - 0.5) / 0.34 : PLAN_MIN - PLAN[2].min * (1 - smooth(0.84, 0.94, u));
export const planStep = m => m < 1 ? "과제문을 읽고 핵심어에 표시한다" : m < 2 ? "입장을 정한다: 논지" : m < 4 ? "쌓아 올리는 순서로 주장 세 개" : m < 5 ? "주장마다 구체적인 근거 하나" : m < PLAN_MIN - PLAN[2].min ? "쓴다: 서론, 본론 문단 셋, 결론" : "다시 읽는다: 독자를 막는 부분을 고친다";

// ---------- the body paragraph: evidence, claim, and the commentary that joins them ----------
export const colU = u => ({ foot: smooth(0.04, 0.18, u), cap: smooth(0.2, 0.32, u), shaft: smooth(0.38, 0.7, u), load: smooth(0.74, 0.84, u), out: smooth(0.92, 1, u) });
export const colStep = u => u < 0.2 ? "구체적인 근거" : u < 0.36 ? "아직 연결되지 않은 주장" : u < 0.72 ? "해설: 근거가 어떻게, 왜 주장을 증명하는가" : "이제 문단이 논지의 몫을 해냄";

// ---------- a qualified thesis: the absolute roof sags past its columns, and is trimmed to fit ----------
export const QUAL = {
  absolute: "Simplifying always makes everyone’s life better.",
  qualified: "For most students, simplifying a schedule is worth it when what is cut was chosen out of habit, not need.",
};
export const trimU = u => ({ wide: smooth(0.05, 0.25, u) * (1 - smooth(0.55, 0.75, u)), sag: smooth(0.27, 0.45, u) * (1 - smooth(0.55, 0.7, u)) });

// ---------- Row B: the five bands, as five buildings ----------
// solid: is each claim's evidence specific; shaft: how much of each claim's commentary is there (1 = all)
export const BANDS = [
  { pts: 0, evidence: "없거나 논지를 되풀이할 뿐", commentary: 'none', solid: [0, 0, 0], shaft: [0, 0, 0], foot: false },
  { pts: 1, evidence: "대체로 일반적임", commentary: "근거를 요약함", solid: [0, 0, 0], shaft: [0.2, 0.2, 0.2], foot: true },
  { pts: 2, evidence: "구체적이고 관련 있는 근거가 일부 있음", commentary: "일부는 설명하지만 추론의 흐름이 없음", solid: [1, 0, 0], shaft: [1, 0.2, 0.45], foot: true },
  { pts: 3, evidence: "모든 주장에 구체적인 근거가 있음", commentary: "일부를 설명함", solid: [1, 1, 1], shaft: [1, 1, 0.65], foot: true },
  { pts: 4, evidence: "모든 주장에 구체적인 근거가 있음", commentary: "일관되게 설명함", solid: [1, 1, 1], shaft: [1, 1, 1], foot: true },
];

// ---------- Row C: the argument set in a wider context, with other positions and a tension held ----------
export const ctxU = u => ({ grow: smooth(0.06, 0.32, u), others: smooth(0.28, 0.5, u), pull: smooth(0.54, 0.7, u), out: smooth(0.9, 1, u) });
export const ROUTES = [
  "미묘한 논증: 복잡한 면이나 긴장을 글 전체에서 탐구함",
  "함의나 한계를 더 넓은 맥락 속에 놓음",
  "글 전체에서 논증을 강화하는 수사적 선택",
  "일관되게 생생하고 설득력 있는 문체",
];

// ---------- the essay's shape: introduction, three body paragraphs, conclusion ----------
export const PARTS = [
  { key: 'intro', name: "서론", h: 2.4 },
  { key: 'body', name: "본론 1", h: 4.2 }, { key: 'body', name: "본론 2", h: 4.2 }, { key: 'body', name: "본론 3", h: 4.2 },
  { key: 'conclusion', name: 'conclusion', h: 2.4 },
];
export const essayU = u => ({ rise: smooth(0.04, 0.48, u), link: smooth(0.5, 0.64, u), out: smooth(0.66, 0.8, u), fade: smooth(0.92, 1, u) });

// ---------- the sample essay's score, row by row ----------
export const SAMPLE = { A: 1, B: 4, C: 1 };
export const SAMPLE_TOTAL = SAMPLE.A + SAMPLE.B + SAMPLE.C;
// how many points are showing at u: A first, then B's four, then C
export const scoreN = u => Math.floor(smooth(0.04, 0.78, u) * SAMPLE_TOTAL + 1e-9) * (u < 0.94 ? 1 : 0);
export const scoreRow = n => n < 1 ? 'A' : n <= SAMPLE.A + SAMPLE.B ? 'B' : 'C';

// ---------- the opener: wind against the building, and the buttress that answers it ----------
export const windU = u => ({ blow: smooth(0.06, 0.24, u) * (1 - smooth(0.74, 0.9, u)), lean: smooth(0.14, 0.32, u) * (1 - smooth(0.5, 0.64, u)), brace: smooth(0.38, 0.58, u) * (1 - smooth(0.9, 1, u)) });
export const windStep = u => u < 0.36 ? "반론이 논지를 밀어붙임" : u < 0.66 ? "재반박이 이를 받쳐 줌" : "논지는 시험을 거쳐 더 단단히 서 있음";
