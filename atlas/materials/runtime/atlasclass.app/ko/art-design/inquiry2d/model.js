// The sustained investigation: every number and rule the pages quote and the figure draws. Requirements, weights,
// character limits, the writing prompts, the rubric's decision rules and the AI policy are the College Board's (AP Art
// and Design Course and Exam Description, Fall 2026, with its 2026-27 scoring guidelines and rubric terminology),
// quoted where the text says so. The student portfolio, its inquiry, its drafts and its year plan are hypothetical
// illustrations, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own
// still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const RUN = { wall: 30, sort: 36, qtree: 24, thumbs: 18, select: 24, per: 24, doc: 16, mpi: 18, rowA: 27, rowB: 27, rowC: 18, rowD: 27, weights: 18, write: 20, ai: 24, year: 20 };
export const STILL = { wall: 26, sort: 22.6, qtree: 21, thumbs: 15, select: 10, per: 22, doc: 14, mpi: 15, rowA: 23, rowB: 14, rowC: 14, rowD: 23, weights: 4, write: 17, ai: 19, year: 17 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam: two sections, no written exam (CED, Portfolio Exam Information) ----------
export const SI = { share: 60, images: 15, prompt: 850, rows: 4, top: 3 };   // Sustained Investigation: % of the score, images, characters per prompt
export const SW = { share: 40, works: 5 };                                   // Selected Works (Chapter 7)
export const READERS = 4;                                                     // each section is read by at least four readers
export const DEADLINE = "2027년 5월 7일 오후 11시 59분(미 동부 시간)";
export const OPENS = "8월";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["Sustained investigation through practice, experimentation, and revision", "Sustained investigation of materials, processes, and ideas", "Synthesis of materials, processes, and ideas", "2-D skills"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "figure/ground relationship", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes.",
  "Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use.",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "사용한 재료", max: 150 },
  { key: 'proc', name: "사용한 과정", max: 350 },
  { key: 'dig', name: "디지털 도구", max: 200 },
  { key: 'size', name: "크기(높이 × 너비 × 깊이, 인치)", max: null },
  { key: 'cite', name: "이미지 출처 표기", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "저는 같은 길모퉁이를 서로 다른 시각에 찍어 만든 반투명 판화를 겹치면 장소가 변하면서도 그대로임을 보여 줄 수 있을지 물었습니다. 트레이싱지로 한 초기 실험은 세 겹을 넘으면 탁해졌고, 그래서 각 시각이 읽히려면 최소 몇 겹이 필요한지 물었습니다. 판 위에 다시 찍는 판화가들을 조사하고 빛을 연구하는 친구와 이야기했는데, 그들의 질문 덕분에 투명도, 명도, 겹의 순서를 실험하게 되었습니다. AI 채팅은 기억과 장소에 관한 질문을 나열하는 데만 쓰고, 그중에서 제 질문을 고르고 실험했습니다.";
export const SAMPLE1_LEN = SAMPLE1.length;

// ---------- the hypothetical running example: one student's fifteen images ----------
// kind: a finished work, a process image (a study, a test), or a detail (a close-up of a work). h: the hour the print
// was made (its red disc sits high at noon, low at dawn and dusk); n: how many translucent layers it carries.
export const WALL = [
  { kind: 'work', h: 7, n: 1 }, { kind: 'work', h: 9, n: 1 }, { kind: 'process', h: 12, n: 3 }, { kind: 'work', h: 12, n: 2 }, { kind: 'work', h: 15, n: 2 },
  { kind: 'work', h: 17, n: 3 }, { kind: 'process', h: 19, n: 4 }, { kind: 'work', h: 7, n: 3 }, { kind: 'detail', h: 7, n: 3 }, { kind: 'work', h: 10, n: 3 },
  { kind: 'process', h: 14, n: 2 }, { kind: 'work', h: 14, n: 3 }, { kind: 'work', h: 18, n: 3 }, { kind: 'work', h: 20, n: 2 }, { kind: 'work', h: 12, n: 3 },
];
export const KIND_N = k => WALL.filter(w => w.kind === k).length;
export const WALL_COLS = 5;
export const wallShown = u => Math.min(SI.images, Math.floor(smooth(0.03, 0.8, u) * SI.images + 1e-9) + 1) * (u < 0.94 ? 1 : 0);

// ---------- 6.2 inquiry or theme? (the rubric's decision rule for row A, applied to hypothetical statements) ----------
// inquiry: the statement describes discovery and exploration; a question or a statement that merely identifies a
// theme or a topic is not an inquiry.
export const STATEMENTS = [
  { text: "제 Sustained Investigation은 우리 할머니에 관한 것입니다.", inquiry: false, why: "하나의 소재를 말함: 주제" },
  { text: "서로 다른 시각에 찍은 한 거리의 반투명 판화를 겹치면, 장소가 변하면서도 그대로임을 어떻게 보여 줄 수 있을까?", inquiry: true, why: "시험해 볼 과정(겹치기)과 아이디어(변화)가 있고, 발견의 여지가 열려 있음" },
  { text: "정체성이란 무엇인가?", inquiry: false, why: "질문이긴 하지만 주제를 말할 뿐" },
  { text: "반복되는 패턴을 얼마나 확대하고, 덧찍고, 잘라 내야 보는 사람이 더 이상 패턴으로 읽지 않는지 실험합니다.", inquiry: true, why: "무엇을 시험하고 발견할지 밝히는 서술" },
  { text: "기후 변화와 그것이 세계에 미치는 영향.", inquiry: false, why: "소재" },
  { text: "붐비는 도시 지도를 선, 형태, 층으로 줄이면, 환승 노선을 하나씩 더할 때 무슨 일이 일어날까?", inquiry: true, why: "재료, 과정, 아이디어에 관한 \"만약에\"" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "투명한 이미지를 겹치면 기억을 어떻게 보여 줄 수 있을까?", when: "9월", found: "트레이싱지는 세 겹을 넘으면 탁해졌음" },
  { q: "한 거리의 각 시각이 읽히려면 반투명 층이 몇 겹이어야 할까?", when: "12월", found: "보는 사람은 맨 위 층을 먼저 읽고, 맨 아래는 배경으로 읽었음" },
  { q: "층의 순서가 보는 사람이 어느 시각을 먼저 기억할지를 어떻게 정할 수 있을까?", when: "3월", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "재료 샘플", 'models', "말로 한 설명", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "트레이싱지", inherent: ['translucent', 'thin', "젖으면 구겨짐"], interpreted: ['fragile', 'ghostly', "무언가를 베낀 것"] };
export const SOURCES = [
  { name: "간접 조사", text: "판화가들이 층을 덧찍는 방법" },
  { name: "직접 조사", text: "빛을 연구하는 사람에게 할 질문" },
  { name: "전통", text: "겹쳐 만든 종이 작업의 전통과 비교" },
];
export const ASKS = [{ to: "과정", q: "재료를 어떻게 쓸 수 있는가?" }, { to: "아이디어", q: "어떤 개념과 함축된 의미가 따라오는가?" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "재료, 과정, 아이디어를 되풀이해서 쓰는 것",
  experimentation: "재료, 과정, 아이디어를 시험해 보는 것",
  revision: "작품과 아이디어를 고치고, 분명하게 하고, 새롭게 다시 생각하는 것",
  inquiry: "시간이 지나면서 탐색과 발견을 이끌려고 의도적으로 질문하는 과정",
  theme: "한 묶음의 작품이 다루는 대상",
  synthesis: "학생의 의도적인 결정과 조작을 통해 재료, 과정, 아이디어를 통합하여 하나의 일관된 결과로 만들어 내는 것",
  development: "Sustained Investigation에서 탐구를 더 깊이 진전시키는 것(재료, 과정, 아이디어를 깊이 탐색함으로써)",
  guides: "탐구가 목적 있는 실험, 구도 선택, 재료 결정, 개념의 심화를 통해 작품 제작을 이끌고, 눈에 보이는 변화를 낳는 것",
  processDoc: "작가 자신이 만들었음을 보여 주는 발전의 증거. 참고 자료나 아이디어 발전을 뒷받침하는 출처 표기된 증거를 포함할 수 있지만 최종 작품은 아닙니다.",
  automated: "필터, 생성형 AI, 한 단계 효과처럼 소프트웨어나 도구 기반 기능이 주로 만들어 내고, 사용자가 직접 조작한 부분은 거의 없는 시각적 내용.",
  preponderance: "절반 넘게",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "만든 그대로" }, { v: "불투명도를 절반으로" }, { v: "크기를 두 배로" }, { v: "명도를 어둡게" }, { v: "층의 순서를 바꿈" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["썸네일 스케치", "명도 습작", "시험 인쇄", "완성 작품"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "재료", def: "학생이 직접 쓰는 물리적 또는 디지털 물질, 도구, 매체" },
  { key: 'processes', name: "과정", def: "작품을 발전시키고 만드는 데 쓰는 행동과 결정" },
  { key: 'ideas', name: "아이디어", def: "작품을 만드는 데 쓰는 개념(시각적으로 또는 글로 드러남)" },
];
export const MPI_STATES = ["시각적 관계가 거의 또는 전혀 없음", "시각적 관계가 드러남", "드러나며, 통합을 보여 줌"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "탐구", weight: 20, steps: [
    { q: "글로 쓴 증거가 발견과 탐색을 설명하여 탐구를 밝히고 있는가?", short: "글로 쓴 증거가 탐구를 밝히는가?", no: 1 },
    { q: "시각적 증거가 탐구의 탐색을 보여 주는가?", short: "시각적 증거가 탐색을 보여 주는가?", no: 1 },
    { q: "탐구가 Sustained Investigation의 발전을 이끄는가?", short: "탐구가 발전을 이끄는가?", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "연습, 실험, 수정의 시각적 증거가 있는가? 그리고 그 시각적 증거가 Sustained Investigation과 관련이 있는가?", short: "시각적 증거가 있고 관련이 있는가?", no: 1 },
    { q: "연습, 실험, 수정에 관한 글로 쓴 증거가 Sustained Investigation과 관련이 있는가?", short: "글로 쓴 증거가 관련이 있는가?", no: 1 },
    { q: "연습, 실험, 수정의 시각적 증거가 Sustained Investigation의 발전을 보여 주는가? 그리고 글로 쓴 증거가 Sustained Investigation이 연습, 실험, 수정을 거쳐 어떻게 발전했는지 설명하는가?", short: "시각적 증거가 발전을 보여 주고 글이 그것을 설명하는가?", no: 2 }], yes: 3 },
  C: { name: "재료, 과정, 아이디어", weight: 30, steps: [
    { q: "재료, 과정, 아이디어 사이에 시각적 관계의 증거가 있는가?", short: "시각적 관계가 있는가?", no: 1 },
    { q: "재료, 과정, 아이디어 사이의 시각적 관계가 통합을 보여 주는가?", short: "통합을 보여 주는가?", no: 2 }], yes: 3 },
  D: { name: "2차원 기능", weight: 20, steps: [
    { q: "시각적 증거에 좋은(능숙한) 기능을 보여 주는 작품이 일부 있는가?", short: "일부 작품이 좋은가?", no: 1 },
    { q: "시각적 증거에 뛰어난(고도로 발달한) 기능을 보여 주는 작품이 일부 있는가?", short: "일부 작품이 뛰어난가?", no: 2 },
    { q: "모든 작품에 걸쳐 시각적 증거가 좋은 수준에서 뛰어난 수준까지의 폭넓은 기능을 보여 주는가?", short: "모든 작품에서 좋은 수준에서 뛰어난 수준까지인가?", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["Written evidence does not identify an inquiry.", "Written evidence identifies an inquiry AND visual evidence demonstrates exploration of the inquiry.", "Written evidence identifies an inquiry, AND visual evidence demonstrates the inquiry, AND the inquiry guides the development of the sustained investigation."],
  B: ["Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.", "Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.", "Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision."],
  C: ["Little to no evidence of visual relationships among materials, processes, and ideas.", "Visual relationships among materials, processes, and ideas are evident.", "Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis."],
  D: ["Visual evidence of rudimentary and moderate 2-D skills.", "Visual evidence of moderate and good 2-D skills.", "Visual evidence of good and advanced 2-D skills."],
};
export const LEVELS = { rudimentary: "막 나타나거나 덜 발달함", moderate: 'adequate', good: 'proficient', advanced: "매우 잘 발달함" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "\"my investigation is about the ocean\"라고 씀", ans: [false, false, false] }, { who: "탐구를 밝혔고 작품이 이를 탐색하지만 5번째 이미지에서 변화가 멈춤", ans: [true, true, false] }, { who: "탐구를 밝혔고 작품의 모든 변화가 그에 대한 답이 됨", ans: [true, true, true] }],
  B: [{ who: "작품이 서로 관계없는 소재 사이를 오가고, 하나의 탐구로 묶어 주는 것이 없음", ans: [false, false, false] }, { who: "실험이 탐구와 관련되지만 글이 변화가 아닌 단계만 나열함", ans: [true, true, false] }, { who: "실험이 작품을 눈에 띄게 움직이고, 글이 그 방식을 설명함", ans: [true, true, true] }],
  C: [{ who: "재료를 무작위로 골랐고 아이디어와 이어지는 것이 없음", ans: [false, false] }, { who: "층이 아이디어에 어울리지만 일부 작품은 짜깁기처럼 느껴짐", ans: [true, false] }, { who: "겹침 자체가 아이디어임: 판화 한 장 한 장이 곧 한 시각임", ans: [true, true] }],
  D: [{ who: "형태가 머뭇거리고 명도가 전체적으로 평평함", ans: [false, false, false] }, { who: "대부분 좋고, 하나는 뛰어나고, 여러 개는 약함", ans: [true, true, false] }, { who: "열다섯 장 모두 좋은 수준에서 뛰어난 수준", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "포트폴리오 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "포트폴리오 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "포트폴리오 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.";
export const PREEXISTING = ["Give full credit to any preexisting work.", "Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision. The final piece must offer a demonstrable, fresh perspective and interpretation of the preexisting work in new or unexpected ways."];
export const AI_ALLOWED = ["Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).", "Non-generative AI may be used to edit student-authored images in all stages of the artistic process."];
export const AI_NOT = ["Use of generative AI tools to create final submitted artwork is prohibited.", "Use of generative AI features embedded in digital editing tools is prohibited in final submitted artwork. Any AI feature that generates or inserts new content, even when accessed through otherwise permitted software, is treated as generative."];
export const AI_SCORING = "If generative AI imagery is present in final submitted artwork (i.e., not process documentation), do not credit it as evidence and score only the student-authored portions of the images.";
export const AI_NOT_MATERIAL = "AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "최종 제출 작품"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["8월", "9월", "10월", "11월", "12월", "1월", "2월", "3월", "4월", "5월"];
export const PLAN = [
  { m: "8월", add: 0, task: "가능성을 만들어 내고, 경험을 기록한다" },
  { m: "9월", add: 1, task: "탐구를 초안으로 쓰고, 첫 실험을 한다" },
  { m: "10월", add: 2, task: "연습하고 실험한다" },
  { m: "11월", add: 2, task: "실험하고, 첫 번째 합평을 한다" },
  { m: "12월", add: 2, task: "발견한 것을 바탕으로 탐구를 고친다" },
  { m: "1월", add: 2, task: "만들고, 기록하고, 평가한다" },
  { m: "2월", add: 2, task: "작품을 수정하고, 두 번째 합평을 한다" },
  { m: "3월", add: 2, task: "만들고, 모든 단계를 사진으로 찍는다" },
  { m: "4월", add: 2, task: "이미지 15장을 골라 순서를 정하고, 글을 초안으로 쓴다" },
  { m: "5월", add: 0, task: `${DEADLINE}까지 제출` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
