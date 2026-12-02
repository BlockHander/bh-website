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
export const DEADLINE = "2027年5月7日 午後11:59（米国東部時間）";
export const OPENS = "8月";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["練習、実験、見直しを通した持続的探究", "素材、プロセス、アイデアの持続的探究", "素材、プロセス、アイデアの統合", "2次元のスキル"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "図と地の関係", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "あなたの持続的探究を導いた問いを明らかにしましょう。この問いを発展させ、磨き上げるために、道具、リサーチ、実験（該当する場合は、デジタルやAIを使ったアイデア出しも含む）をどのように使ったかを説明してください。AIツールを使った場合は、AIがどのように問い、振り返り、概念の理解を広げたかを書き、AIが結果をどう生み出したかは書かないでください。",
  "あなたの持続的探究が、練習、実験、見直しを通してどのように発展したかを説明してください。創作の過程を支えるために、アイデア出し、リサーチ、実験、見直しでデジタルツールやAIをどう使ったかも含めてください。あなたの振り返りと判断がこれらのツールをどう導いたかを書き、作者としての主体性と倫理的な使い方を強調してください。",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "使用した素材", max: 150 },
  { key: 'proc', name: "使用したプロセス", max: 350 },
  { key: 'dig', name: "デジタルツール", max: 200 },
  { key: 'size', name: "サイズ（高さ × 幅 × 奥行き、インチ）", max: null },
  { key: 'cite', name: "画像の出典表記", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "同じ街角を異なる時間に作った半透明の版画を重ねると、場所が変化しながら変わらないことを表せるか、と問いました。トレーシングペーパーでの初期のテストは、3層を超えると濁ったので、各時間が読み取れる最小の層の数を問いました。重ね刷りをする版画家を調べ、光を研究している友人と話しました。その問いかけから、透明度、明度、層の順番をテストしました。AIチャットは、記憶と場所についての問いを挙げるためだけに使い、選んでテストしたのは自分です。";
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
  { text: "私の持続的探究は祖母についてです。", inquiry: false, why: "主題を挙げているだけ：テーマ" },
  { text: "異なる時間に作った1本の通りの半透明の版画を重ねると、場所が変わりながら変わらないことを、どう表せるだろうか。", inquiry: true, why: "アイデア（変化）に試すプロセス（重ね）、発見に開かれている" },
  { text: "アイデンティティとは何か。", inquiry: false, why: "問いではあるが、テーマを挙げているだけ" },
  { text: "繰り返しのパターンを、見る人がパターンと読まなくなるまでに、どこまで拡大し、重ね刷りし、トリミングできるかを試します。", inquiry: true, why: "何を試し、何を発見するかを示す文" },
  { text: "気候変動と、それが世界に与える影響。", inquiry: false, why: "トピック" },
  { text: "混み合った都市の地図を、線、形、層に減らしていくと、1つずつの交通路線ごとに何が起こるか。", inquiry: true, why: "素材、プロセス、アイデアの「もしも」" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "透明な画像を重ねると、記憶をどう表せるか。", when: "9月", found: "トレーシングペーパーは3層を超えると濁った" },
  { q: "半透明の層を何枚まで重ねると、1本の通りの各時間が読み取れるか。", when: "12月", found: "見る人は上の層を先に読み、下の層は背景として読む" },
  { q: "層の順番は、見る人がどの時間を先に思い出すかをどう決めるか。", when: "3月", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "素材のサンプル", 'models', "言葉による説明", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "トレーシングペーパー", inherent: ['translucent', 'thin', "濡れるとしわになる"], interpreted: ['fragile', 'ghostly', "何かの複製"] };
export const SOURCES = [
  { name: "間接的なリサーチ", text: "版画家が層を重ね刷りする方法" },
  { name: "直接的なリサーチ", text: "光を研究している人への質問" },
  { name: "伝統", text: "紙を重ねる伝統と比較する" },
];
export const ASKS = [{ to: "プロセス", q: "その素材はどう使えるか。" }, { to: "アイデア", q: "どんな概念や含意が結びつくか。" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "素材、プロセス、アイデアのくり返しの使用",
  experimentation: "素材、プロセス、アイデアを試すこと",
  revision: "作品やアイデアを修正し、明確にし、とらえ直すこと",
  inquiry: "時間をかけて探索と発見を導く、問いかけの意図的なプロセス",
  theme: "一連の作品の主題",
  synthesis: "生徒の意図的な判断と操作によって、素材、プロセス、アイデアを統合し、一つのまとまった結果にすること",
  development: "持続的探究のなかで、問いを深め、前進させること（素材、プロセス、アイデアの徹底した探索を通して）",
  guides: "問いが、方向づけられた実験、構図の選択、素材の判断、概念の深まりを通して、アートとデザインの作品づくりを導き、目に見える変化をもたらすこと",
  processDoc: "作者であることを示すための、発展の証拠。参照元やアイデアの発展を裏づける出典つきの証拠を含んでもよいが、最終作品ではない。",
  automated: "フィルター、生成AI、1ステップの効果など、ユーザーがほとんど操作せず、主にソフトウェアやツールの機能で作られた視覚的な内容。",
  preponderance: "半分より多い",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "そのまま" }, { v: "不透明度を半分に" }, { v: "大きさを2倍に" }, { v: "明度を暗く" }, { v: "層の順番を入れ替え" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["サムネイルスケッチ", "明度のスタディ", "試し刷り", "完成作品"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "素材", def: "生徒が直接使う、物質的またはデジタルの物質、道具、メディア" },
  { key: 'processes', name: "プロセス", def: "作品を発展させ、つくるために使う行動と判断" },
  { key: 'ideas', name: "アイデア", def: "作品をつくるために使う概念（視覚的または文章で明らかなもの）" },
];
export const MPI_STATES = ["視覚的な関係がほとんど、またはまったくない", "視覚的な関係が明らか", "明らかで、統合を示している"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "問い", weight: 20, steps: [
    { q: "文章による証拠は、発見と探索を述べて問いを明らかにしていますか。", short: "文章が問いを明らかにしている？", no: 1 },
    { q: "視覚的な証拠は、問いの探索を示していますか。", short: "視覚的な証拠が探索を示している？", no: 1 },
    { q: "問いは、持続的探究の発展を導いていますか。", short: "問いが発展を導いている？", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "練習、実験、見直しの視覚的な証拠はありますか。そして、練習、実験、見直しの視覚的な証拠は持続的探究と関係していますか。", short: "視覚的な証拠があり、関係している？", no: 1 },
    { q: "練習、実験、見直しの文章による証拠は、持続的探究と関係していますか。", short: "文章による証拠が関係している？", no: 1 },
    { q: "練習、実験、見直しの視覚的な証拠は、持続的探究の発展を示していますか。そして、文章による証拠は、持続的探究が練習、実験、見直しを通してどのように発展したかを述べていますか。", short: "視覚が発展を示し、文章がそれを述べている？", no: 2 }], yes: 3 },
  C: { name: "素材、プロセス、アイデア", weight: 30, steps: [
    { q: "素材、プロセス、アイデアの間の視覚的な関係の証拠はありますか。", short: "視覚的な関係がある？", no: 1 },
    { q: "素材、プロセス、アイデアの間の視覚的な関係は、統合を示していますか。", short: "統合を示している？", no: 2 }], yes: 3 },
  D: { name: "2次元のスキル", weight: 20, steps: [
    { q: "視覚的な証拠に、よい（熟達した）スキルの作品がいくつか含まれていますか。", short: "いくつかの作品がよい？", no: 1 },
    { q: "視覚的な証拠に、高度な（十分に発達した）スキルの作品がいくつか含まれていますか。", short: "いくつかの作品が高度？", no: 2 },
    { q: "すべての作品を通して、視覚的な証拠によい水準から高度な水準までの幅のスキルが含まれていますか。", short: "すべての作品がよい水準から高度？", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["文章による証拠が、問いを明らかにしていない。", "文章による証拠が問いを明らかにしており、かつ視覚的な証拠が問いの探索を示している。", "文章による証拠が問いを明らかにしており、かつ視覚的な証拠が問いを示しており、かつ問いが持続的探究の発展を導いている。"],
  B: ["練習、実験、見直しの視覚的な証拠が、持続的探究と関係していない。", "練習、実験、見直しの視覚的・文章による証拠が、持続的探究と関係している。", "練習、実験、見直しの視覚的な証拠が、持続的探究の発展を示している。かつ、文章による証拠が、持続的探究が練習、実験、見直しを通してどのように発展したかを述べている。"],
  C: ["素材、プロセス、アイデアの間の視覚的な関係の証拠がほとんど、またはまったくない。", "素材、プロセス、アイデアの間の視覚的な関係が明らかである。", "素材、プロセス、アイデアの間の視覚的な関係が明らかで、統合を示している。"],
  D: ["初歩的から中程度の2次元スキルの視覚的な証拠。", "中程度からよい水準の2次元スキルの視覚的な証拠。", "よい水準から高度な2次元スキルの視覚的な証拠。"],
};
export const LEVELS = { rudimentary: "発展途上、または未発達", moderate: 'adequate', good: 'proficient', advanced: "高度に発達している" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "「私の探究は海についてです」と書いている", ans: [false, false, false] }, { who: "問いを述べている。作品はそれを探索しているが、5枚目の画像で変化が止まる", ans: [true, true, false] }, { who: "問いを述べている。作品の変化の一つひとつが、その問いに答えている", ans: [true, true, true] }],
  B: [{ who: "作品が無関係な主題の間を飛び移り、一つの探究に結びつくものがない", ans: [false, false, false] }, { who: "テストは問いと関係している。文章は変化ではなく手順を並べている", ans: [true, true, false] }, { who: "テストが作品を目に見えて前へ進めている。文章がそのしくみを説明している", ans: [true, true, true] }],
  C: [{ who: "素材が行き当たりばったりに選ばれ、アイデアに結びつくものがない", ans: [false, false] }, { who: "層はアイデアに合っているが、組み立てたように感じる作品もある", ans: [true, false] }, { who: "重ねることがアイデアそのもの：一枚一枚の版画がその時間になっている", ans: [true, true] }],
  D: [{ who: "形はおずおずとしていて、明度はずっと平ら", ans: [false, false, false] }, { who: "ほとんどの作品はよい水準、1枚は高度、いくつかは弱い", ans: [true, true, false] }, { who: "15枚すべてがよい水準から高度", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "ポートフォリオ 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "ポートフォリオ 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "ポートフォリオ 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "私は、このポートフォリオのすべての作品が自分で制作したものであり、これらの画像が実際の作品を正確に表していることを、ここに宣言します。";
export const PREEXISTING = ["既存の作品には、十分なクレジットを示すこと。", "単なる複製にとどまらず、練習、実験、見直しを通して、素材、プロセス、アイデアを自分が変化させたことが見てわかるようにすること。最終作品は、既存の作品について、新しい、または意外な方法で、実証できる新鮮な視点と解釈を示さなければならない。"];
export const AI_ALLOWED = ["生成AIは、制作過程の初期の段階（例：リサーチ、アイデア出し、練習、実験、見直し）で使ってもよい。", "生成を伴わないAIは、制作過程のすべての段階で、生徒自身が作った画像の編集に使ってもよい。"];
export const AI_NOT = ["提出する最終作品をつくるために生成AIツールを使うことは禁止されている。", "デジタル編集ツールに組み込まれた生成AI機能を、提出する最終作品に使うことは禁止されている。他の点では許可されているソフトウェアを通して使う場合でも、新しい内容を生成したり挿入したりするAI機能はすべて、生成AIとみなす。"];
export const AI_SCORING = "生成AIによる画像が提出する最終作品（制作過程の記録でないもの）に含まれる場合は、それを証拠として評価せず、画像のうち生徒自身が作った部分だけを採点する。";
export const AI_NOT_MATERIAL = "AIツールはアイデア出しやリサーチを支えてもよいが、採点上は素材やプロセスとはみなさない。";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "提出する最終作品"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["8月", "9月", "10月", "11月", "12月", "1月", "2月", "3月", "4月", "5月"];
export const PLAN = [
  { m: "8月", add: 0, task: "可能性を生み出す。経験を記録する" },
  { m: "9月", add: 1, task: "問いの下書き。最初のテスト" },
  { m: "10月", add: 2, task: "練習と実験" },
  { m: "11月", add: 2, task: "実験。最初の講評" },
  { m: "12月", add: 2, task: "見つけたことから問いを見直す" },
  { m: "1月", add: 2, task: "制作し、記録し、評価する" },
  { m: "2月", add: 2, task: "作品を見直す。2回目の講評" },
  { m: "3月", add: 2, task: "制作する。すべての段階を撮影する" },
  { m: "4月", add: 2, task: "15枚の画像を選んで並べる。文章の下書きを書く" },
  { m: "5月", add: 0, task: `${DEADLINE}までに提出` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
