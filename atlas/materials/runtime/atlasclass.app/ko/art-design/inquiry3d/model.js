// Inquiry and investigation: every number the pages quote and the figure draws. The rules and definitions are the
// College Board's (AP Art and Design Course and Exam Description, effective Fall 2026: Big Idea 1, LO 2.A, the
// Sustained Investigation rubric); the student, works, questions, ratings and viewers are invented, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { path: 24, doc: 24, theme: 16, rank: 20, cycle: 25, context: 16, trad: 20, select: 24, evaluate: 20 };
export const STILL = { path: 21, doc: 1.2, theme: 13, rank: 15, cycle: 8.5, context: 4, trad: 2.5, select: 8.5, evaluate: 13.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run split into n equal turns: which turn, and how far through it
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the Sustained Investigation's writing (CED p. 40) ----------
export const SI = { images: 15, prompt: 850, materials: 150, processes: 350, tools: 200, citation: 200 };
export const PROMPT1 = "Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes.";
// rubric terms (CED pp. 47–48)
export const TERMS = {
  inquiry: "시간이 지나면서 탐색과 발견을 이끌려고 의도적으로 질문하는 과정",
  theme: "한 묶음의 작품이 다루는 대상",
  guides: "탐구가 목적 있는 실험, 구도 선택, 재료 결정, 개념의 심화를 통해 작품 제작을 이끌고, 눈에 보이는 변화를 낳는 것",
  exploration: "탐구가 이끄는 실험과 발견의 여정",
};
export const NOT_INQUIRY = "A question or a statement that merely identifies a theme or a topic is not an inquiry.";

// ---------- the opener and 2.A.3: one line of inquiry through six works (a hypothetical student) ----------
// each work is a block of side 1 with a square opening of side v through it; the material removed is v².
export const PATH = [
  { v: 0, q: "속이 꽉 찬 덩어리를 열면 어떻게 될까?" },
  { v: 0.3, q: "덩어리가 틀로 읽히기 전까지 열린 부분은 얼마나 넓어질 수 있을까?" },
  { v: 0.45, q: "열린 부분이 끝까지 관통하면 어떻게 될까?" },
  { v: 0.6, q: "왜 텅 빈 가운데가 둘레의 벽보다 더 무거워 보일까?" },
  { v: 0.72, q: "빈 공간이 주제이고 덩어리는 그저 그 틀이라면 어떨까?" },
  { v: 0.84, q: "틀은 얼마나 얇아져도 빈 공간을 붙들 수 있을까?" },
];
export const removed = v => v * v;
// the thread reaches each work in turn over the first 80% of the run, then holds and draws back
export const pathAt = u => Math.min(1 + smooth(0.02, 0.8, u) * (PATH.length - 1), PATH.length - 1e-6);   // the first two works are always there
export const pathK = u => Math.floor(pathAt(u));

// ---------- 1.A: an experience, and six ways to document it (EK 1.A.2's formats) ----------
export const EXPERIENCE = "산책길에서 발견한, 물에 닳은 돌(가상의 경험)";
export const FORMATS = ['drawing', 'photo', "재료 표본", 'model', "글 묘사", "녹음"];
// the run opens with all six records out; they gather into one stack (a resource) and are put away; then the
// experience is documented again, one record at a time, until all six are out as at the start
export const docAt = u => u < 0.34 ? { n: FORMATS.length, gather: smooth(0.1, 0.22, u), out: smooth(0.26, 0.34, u) } : { n: smooth(0.34, 0.95, u) * FORMATS.length, gather: 0, out: 0 };

// ---------- SI row A: a theme against an inquiry (hypothetical) ----------
export const THEME = { name: "균형", works: ["구", "원뿔", "고리", "덩어리"] };
// the inquiry: 'How little of its base can a form stand on?' Each work stands on a smaller share of its width
export const INQ = { q: "형태는 받침의 얼마나 적은 부분으로 설 수 있을까?", contact: [1, 0.6, 0.35, 0.15] };

// ---------- 2.A.2: six questions, grouped by how they open, ranked by potential for discovery (hypothetical) ----------
// pot: the sum of three classmates' ratings, 1–5 each, of the question's potential to inspire in-depth investigation
export const QS = [
  { stem: "만약", q: "피난처를 납작하게 접어도 서 있을 수 있다면 어떨까?", short: "납작하게 접어도 서 있을까?", r: [4, 5, 4] },
  { stem: "만약", q: "지붕을 짓는 대신 엮는다면 어떨까?", short: "엮은 지붕?", r: [3, 3, 3] },
  { stem: 'how', q: "사람이 앉을 수 있는 공간을 얼마나 적은 재료로 둘러쌀 수 있을까?", short: "얼마나 적은 재료로?", r: [5, 5, 4] },
  { stem: 'how', q: "판지를 어떻게 돌처럼 보이게 만들까?", short: "돌 같은 판지?", r: [2, 2, 2] },
  { stem: 'why', q: "왜 둘러싸인 공간은 안전하게 느껴질까?", short: "왜 둘러싸이면 안전한가", r: [4, 3, 4] },
  { stem: 'why', q: "왜 대부분의 집은 직사각형일까?", short: "왜 직사각형?", r: [3, 2, 2] },
].map(x => ({ ...x, pot: x.r.reduce((a, b) => a + b) }));
export const STEMS = ["만약", 'how', 'why'];
export const ORDER = QS.map((_, i) => i).sort((a, b) => QS[b].pot - QS[a].pot || a - b);   // best first
export const TOP = ORDER[0];
export const rankAt = u => ({ group: smooth(0.16, 0.34, u), rank: smooth(0.46, 0.66, u), pick: smooth(0.7, 0.76, u), out: smooth(0.9, 1, u) });
export const rankStep = u => u < 0.16 ? "떠오른 순서대로 질문 여섯 개" : u < 0.42 ? "여는 방식에 따라 묶음" : u < 0.7 ? "발견 가능성에 따라 순위를 매김" : u < 0.9 ? "맨 위의 질문이 탐구를 이끈다" : "그리고 목록은 보관된다";

// ---------- 1.B: inquiry guiding investigation, lap after lap ----------
// EK 1.C.2: questions, investigative processes (practice, experimentation, revision), outcomes (learning, more questions)
export const STATIONS = ['question', 'practice', 'experiment', 'revise', 'learn'];
export const LAPS = 5;   // per run; the work on the center grows a course each lap
export const cycleAt = s => { const c = clk(s, 'cycle') % RUN.cycle, d = RUN.cycle / LAPS, lap = Math.floor(c / d), x = (c - lap * d) / d * STATIONS.length; return { lap, x, k: Math.min(Math.floor(x), STATIONS.length - 1) }; };

// ---------- 1.C.4: one work, two contexts (hypothetical) ----------
export const CTX = [
  { key: 'gallery', where: "학교 갤러리의 좌대 위에서", scale: 1, reads: ["곡선 습작", "손잡이"] },
  { key: 'park', where: "공원 야외, 문 높이로", scale: 3, reads: ["출입구", "통과해 지나가는 것"] },
];
export const CONTEXT_Q = ['when', 'where', 'how', 'why', "누구에 의해"];   // EK 1.C.4
export const ctxW = u => smooth(0.3, 0.45, u) * (1 - smooth(0.8, 0.95, u));   // 0 gallery → 1 park

// ---------- 1.D: relating a work to traditions (generic forms; the student's work is hypothetical) ----------
export const TRAD = [
  { key: 'stack', name: "쌓은 돌", how: "켜켜이 쌓아 올림", rel: 'aligns', why: "이것도 한 켜씩 쌓아 올린다" },
  { key: 'coil', name: "코일로 빚은 그릇", how: "흙 끈을 고리마다 이어 붙임", rel: 'aligns', why: "고리가 코일이고, 같은 방식으로 이어 붙인다" },
  { key: 'carve', name: "조각(깎기)", how: "덩어리에서 재료를 덜어 냄", rel: 'challenges', why: "덜어 내는 것은 없다. 모든 부분을 덧붙인다" },
  { key: 'open', name: "열린 구성", how: "막대와 판을 공간 둘레에 이어 붙임", rel: 'aligns', why: "틈 덕분에 안쪽의 공간도 작품의 일부가 된다" },
];

// ---------- 1.F: selecting materials, processes and ideas (hypothetical studio choices) ----------
export const SEL = {
  materials: ['wire', 'paper', 'clay', 'wood'],
  processes: ['bend', 'fold', 'model', 'carve'],
  ideas: ['tension', 'shelter', 'growth', 'memory'],
};
export const COMBOS = SEL.materials.length * SEL.processes.length * SEL.ideas.length;   // 64
// two picks per run: a material first, which raises questions about a process and an idea (EK 1.F.3)
export const PICKS = [
  { m: 0, p: 0, i: 0, inherent: "가늘다. 휜다. 선을 지킨다", interpreted: "울타리, 신경, 허공에 그린 드로잉" },
  { m: 1, p: 1, i: 1, inherent: "가볍다. 접힌다. 찢어진다", interpreted: "편지, 기록, 연약함" },
];
export const pickAt = u => ({ m: smooth(0.06, 0.2, u), ask: smooth(0.24, 0.42, u), pi: smooth(0.5, 0.66, u), out: smooth(0.86, 1, u) });

// ---------- 1.E: evaluating relationships, with feedback (a hypothetical critique) ----------
export const COMP = ['material', 'process', 'idea'];
export const LINKS = COMP.length * (COMP.length - 1) / 2;   // 3 pairs to look at
export const VIEWERS = 5;
export const EVAL = ["구성 요소를 하나씩 찾아낸다", "그 연결을 살펴본다", "모둠의 피드백", "약한 연결을 고친다", "다시 살펴본다"];
export const evalAt = u => ({ id: smooth(0.02, 0.2, u), link: smooth(0.22, 0.38, u), fb: smooth(0.42, 0.58, u), rev: smooth(0.6, 0.76, u), out: smooth(0.92, 1, u) });
export const evalStep = u => EVAL[u < 0.21 ? 0 : u < 0.4 ? 1 : u < 0.59 ? 2 : u < 0.78 ? 3 : 4];
