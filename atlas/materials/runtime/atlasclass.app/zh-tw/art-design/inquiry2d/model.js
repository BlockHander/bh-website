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
export const DEADLINE = "May 7, 2027，晚上 11:59（美東時間）";
export const OPENS = "八月";                                                // the AP Digital Portfolio opens each August

// the four requirements of the 15 images (CED, AP 2-D requirements and prompts)
export const NEEDS = ["透過練習、實驗與修改的持續探究", "對媒材、過程與想法的持續探究", "媒材、過程與想法的綜合", "2-D 技巧"];
// the canonical 2-D skills (rubric terminology): elements; principles
export const ELEMENTS = ['point', 'line', 'shape', 'plane', 'layer', 'form', 'space', 'texture', 'color', 'value', 'opacity', 'transparency', 'time'];
export const PRINCIPLES = ['unity', 'variety', 'rhythm', 'movement', 'proportion', 'scale', 'balance', 'emphasis', 'contrast', 'repetition', "圖地關係", 'connection', 'juxtaposition', 'hierarchy'];

// ---------- the writing: two prompts, quoted exactly, 850 characters each including spaces ----------
export const PROMPTS = [
  "說明引導你的持續探究的探究問題。解釋你如何運用工具、研究與實驗（包括數位或 AI 輔助的發想，若有的話）來發展並精煉這個探究。如果使用了 AI 工具，請描述它們如何拓展你的提問、反思或概念理解，而不是它們如何產生成果。",
  "描述你的持續探究如何透過練習、實驗與修改而發展。請說明你可能如何使用數位工具或 AI 來發想、研究、實驗或修改，以支持你的創作過程。描述你的反思與決策如何引導這些工具，並強調作者身分與倫理使用。",
];
// what is identified for each of the 15 images: characters maximum, including spaces (size has no character limit)
export const FIELDS = [
  { key: 'mat', name: "使用的媒材", max: 150 },
  { key: 'proc', name: "使用的過程", max: 350 },
  { key: 'dig', name: "數位工具", max: 200 },
  { key: 'size', name: "尺寸（高 × 寬 × 深，單位為英寸）", max: null },
  { key: 'cite', name: "影像出處", max: 200 },
];
export const SW_PROC = 250;                                                   // Selected Works allows 250 for processes, against 350 here
export const field = k => FIELDS.find(f => f.key === k);

// a hypothetical response to prompt 1, in the student's own words; its length is counted, not typed
export const SAMPLE1 = "我問的是：把同一個街角在不同時刻製作的半透明版畫疊在一起，如何能呈現一個地方在改變卻又保持不變？早期在描圖紙上的試驗，超過三層就變得混濁，所以我問自己：最少用幾層，才能讓每個時刻都看得清楚。我研究了做套印的版畫家，也和一位研究光線的朋友談過；他們的問題帶我去測試透明度、明度和層次的順序。我只用 AI 聊天來列出關於記憶與地方的問題，然後由我自己選擇並測試。";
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
  { text: "我的持續探究是關於我的祖母。", inquiry: false, why: "只說出一個題材：主題" },
  { text: "把同一條街在不同時刻製作的半透明版畫疊在一起，如何能呈現一個地方在改變卻又保持不變？", inquiry: true, why: "一個過程（疊層）在一個想法（改變）上接受測試，保持開放以便發現" },
  { text: "什麼是身分認同？", inquiry: false, why: "是個問題，但只說出一個主題" },
  { text: "我測試一個重複的圖案，在放大、套印與裁切到什麼程度之前，觀者還會把它讀成圖案。", inquiry: true, why: "一個說明將要測試與發現什麼的陳述" },
  { text: "氣候變遷及其對世界的影響。", inquiry: false, why: "題材" },
  { text: "當我把一張擁擠的城市地圖簡化成線條、形狀與層次，一次一條交通路線，會發生什麼事？", inquiry: true, why: "對媒材、過程與想法的「假如」" },
];

// ---------- 6.2 questions refined by what the making discovered (hypothetical) ----------
export const QUESTS = [
  { q: "疊加透明影像如何呈現記憶？", when: "九月", found: "描圖紙超過三層就變得混濁" },
  { q: "要用幾層半透明的層次，才能讓同一條街的每個時刻都看得清楚？", when: "十二月", found: "觀者先讀最上面一層，最底下一層當作背景" },
  { q: "層次的順序如何決定觀者最先記住哪個時刻？", when: "三月", found: '' },
];

// ---------- 6.3 generating possibilities: nine thumbnails, three ranked, one pursued (hypothetical) ----------
export const THUMBS = 9, RANKED = [1, 4, 6], PURSUED = 4;
export const DOC_FORMATS = ['drawings', 'photos', 'diagrams', 'videos', "媒材樣本", 'models', "文字描述", 'sound'];

// ---------- 6.3 research and selection: one material leads to questions of process and idea (CED 1.F.3) ----------
export const MATERIAL = { name: "描圖紙", inherent: ['translucent', 'thin', "弄濕時會起皺"], interpreted: ['fragile', 'ghostly', "某樣東西的複製品"] };
export const SOURCES = [
  { name: "間接研究", text: "版畫家如何套印各層" },
  { name: "直接研究", text: "給研究光線的人的問題" },
  { name: "一種傳統", text: "與疊紙的傳統相比較" },
];
export const ASKS = [{ to: "過程", q: "這種媒材可以怎麼使用？" }, { to: "想法", q: "它帶有哪些概念與涵義？" }];

// ---------- 6.4 practice, experimentation, revision (rubric terminology, quoted) ----------
export const TERMS = {
  practice: "重複使用媒材、過程和／或想法",
  experimentation: "測試媒材、過程和／或想法",
  revision: "修改、釐清或重新構想作品與想法",
  inquiry: "有意識的提問過程，用來引導長時間的探索與發現",
  theme: "一組作品的主題",
  synthesis: "把媒材、過程與想法，透過學生有意識的決定與操作，整合成一個統一的結果",
  development: "推進或深化持續探究中的探究問題（透過對媒材、過程與想法的深入探索）",
  guides: "探究問題透過有方向的實驗、構圖選擇、媒材決定或概念深化，引導藝術與設計作品的創作過程，並產生可見的改變",
  processDoc: "用來證明作者身分的發展證據。可能包含附有出處的參考資料或想法發展的佐證，但不代表最終作品。",
  automated: "主要由軟體或工具功能產生、使用者幾乎沒有操作的視覺內容，例如濾鏡、生成式 AI 或一步完成的效果。",
  preponderance: "超過一半",
};
// practice: one line study repeated, its wobble falling; experimentation: one motif, one variable changed per tile
export const PRACTICE_N = 5, wobble = i => 0.32 * (1 - i / (PRACTICE_N - 1)) + 0.03;
export const TRIALS = [{ v: "原樣" }, { v: "不透明度減半" }, { v: "尺寸加倍" }, { v: "明度變暗" }, { v: "圖層順序對調" }];
export const perPhase = u => u < 1 / 3 ? 'practice' : u < 2 / 3 ? 'experimentation' : 'revision';

// ---------- 6.4 process documentation: four stages to a finished work (hypothetical, size in inches) ----------
export const STAGES = ["縮圖草稿", "明度習作", "試印", "完成作品"];
export const FINAL_SIZE = [18, 24];                                           // height × width, inches

// ---------- 6.5 materials, processes, ideas: apart, related, synthesized (row C's three score points) ----------
export const MPI = [
  { key: 'materials', name: "媒材", def: "學生直接使用的實體或數位的物質、工具或媒介" },
  { key: 'processes', name: "過程", def: "用來發展並創作作品的行動與決定" },
  { key: 'ideas', name: "想法", def: "用來創作作品的概念（在視覺上或文字中看得出來）" },
];
export const MPI_STATES = ["幾乎沒有視覺關聯", "看得出視覺關聯", "看得出來，並且顯示出綜合"];
export const mpiAt = u => { const k = Math.min(Math.floor(u * 3), 2), v = u * 3 - k; return { k, v, spread: [1, 0.45, 0][k], blend: smooth(0, 0.25, v) }; };

// ---------- 6.6 the Sustained Investigation rubric: decision rules, row by row ----------
// steps: the questions in order, from score point 1; the first "no" awards that step's score; all "yes" awards `yes`.
export const RULES = {
  A: { name: "探究問題", weight: 20, steps: [
    { q: "書面證據是否透過描述發現與探索，來說明一個探究問題？", short: "書面證據說明了探究問題？", no: 1 },
    { q: "視覺證據是否顯示了對探究問題的探索？", short: "視覺證據顯示了探索？", no: 1 },
    { q: "探究問題是否引導了持續探究的發展？", short: "探究問題引導了發展？", no: 2 }], yes: 3 },
  B: { name: 'Practice, Experimentation, and Revision', weight: 30, steps: [
    { q: "是否有練習、實驗與修改的視覺證據？而且，這些視覺證據是否與持續探究相關？", short: "有視覺證據，而且相關？", no: 1 },
    { q: "練習、實驗與修改的書面證據是否與持續探究相關？", short: "書面證據相關？", no: 1 },
    { q: "練習、實驗與修改的視覺證據是否顯示持續探究的發展？而且，書面證據是否描述持續探究如何透過練習、實驗與修改而發展？", short: "視覺顯示發展，書面描述發展？", no: 2 }], yes: 3 },
  C: { name: "媒材、過程與想法", weight: 30, steps: [
    { q: "媒材、過程與想法之間是否有視覺關聯的證據？", short: "有視覺關聯？", no: 1 },
    { q: "媒材、過程與想法之間的視覺關聯是否顯示出綜合？", short: "顯示出綜合？", no: 2 }], yes: 3 },
  D: { name: "2-D 技巧", weight: 20, steps: [
    { q: "視覺證據中是否有一些作品具備良好（熟練）的技巧？", short: "有些作品良好？", no: 1 },
    { q: "視覺證據中是否有一些作品具備高階（高度發展）的技巧？", short: "有些作品高階？", no: 2 },
    { q: "所有作品的視覺證據是否涵蓋從良好到高階的一系列技巧？", short: "所有作品都從良好到高階？", no: 2 }], yes: 3 },
};
// the score a row's rules award for a list of answers (true = yes); and how far down the ladder they get
export const score = (row, ans) => { const r = RULES[row]; for (let i = 0; i < r.steps.length; i++) if (!ans[i]) return r.steps[i].no; return r.yes; };
export const stopAt = ans => { const i = ans.findIndex(a => !a); return i < 0 ? ans.length : i; };
// the score descriptors, quoted
export const DESC = {
  A: ["書面證據沒有說明探究問題。", "書面證據說明了探究問題，而且視覺證據顯示了對探究問題的探索。", "書面證據說明了探究問題，而且視覺證據顯示了探究問題，而且探究問題引導了持續探究的發展。"],
  B: ["練習、實驗與修改的視覺證據與持續探究無關。", "練習、實驗與修改的視覺與書面證據都與持續探究相關。", "練習、實驗與修改的視覺證據顯示持續探究的發展，而且書面證據描述持續探究如何透過練習、實驗與修改而發展。"],
  C: ["媒材、過程與想法之間幾乎沒有視覺關聯的證據。", "媒材、過程與想法之間的視覺關聯很明顯。", "媒材、過程與想法之間的視覺關聯很明顯，並顯示出綜合。"],
  D: ["視覺證據顯示初階與中等的2-D 技巧。", "視覺證據顯示中等與良好的2-D 技巧。", "視覺證據顯示良好與高階的2-D 技巧。"],
};
export const LEVELS = { rudimentary: "剛起步或未發展", moderate: 'adequate', good: 'proficient', advanced: "高度發展" };
// three hypothetical portfolios walked down each row's rules
export const CASES = {
  A: [{ who: "寫下「我的探究是關於海洋」", ans: [false, false, false] }, { who: "提出一個探究問題；作品探索了它，但到第 5 張影像就不再變化", ans: [true, true, false] }, { who: "提出一個探究問題；作品中的每一個改變都在回應它", ans: [true, true, true] }],
  B: [{ who: "作品在不相關的題材之間跳來跳去；沒有任何東西把它們繫在同一個探究上", ans: [false, false, false] }, { who: "測試與探究問題相關；文字只列出步驟，沒有說明改變", ans: [true, true, false] }, { who: "測試明顯推動了作品；文字說明了如何推動", ans: [true, true, true] }],
  C: [{ who: "媒材隨意挑選；沒有任何東西把它們和想法連起來", ans: [false, false] }, { who: "層次適合想法，但有些作品感覺像是拼湊的", ans: [true, false] }, { who: "疊層就是想法：每張版畫就是一個時刻", ans: [true, true] }],
  D: [{ who: "形狀猶豫不決，明度從頭到尾都很平", ans: [false, false, false] }, { who: "多數作品良好，一件高階，幾件薄弱", ans: [true, true, false] }, { who: "十五張全都從良好到高階", ans: [true, true, true] }],
};
export const ROWS = ['A', 'B', 'C', 'D'];
export const RULE_RUN = (row, n = CASES[row].length) => RUN[`row${row}`] / n;

// ---------- 6.6 how the rows add up: independent rows, the section's weighting (CED) ----------
export const WEIGHT = Object.fromEntries(ROWS.map(r => [r, RULES[r].weight]));   // % of the section
export const PORTFOLIOS = [{ name: "作品集 1", s: { A: 3, B: 2, C: 2, D: 3 } }, { name: "作品集 2", s: { A: 1, B: 3, C: 3, D: 2 } }, { name: "作品集 3", s: { A: 2, B: 2, C: 3, D: 1 } }];
// the weighted share of the rubric's top marks: a picture of the weighting, not the College Board's conversion
export const weighted = s => ROWS.reduce((a, r) => a + WEIGHT[r] * s[r] / SI.top, 0);
export const PREP = { of: SI.images, k: 9 };                                  // a hypothetical row: 9 of 15 images show the criterion

// ---------- 6.8 artistic integrity and AI (CED, Artistic Integrity Agreement and the 2026-27 scoring guidelines) ----------
export const AFFIRM = "我在此確認，這份作品集中所有作品都是我自己完成的，這些影像準確呈現了我的實際作品。";
export const PREEXISTING = ["對任何既有作品都要充分註明出處。", "要超越單純的複製，透過練習、實驗與修改，展現你對媒材、過程與想法可觀察到的轉化。最終作品必須以新的或出乎意料的方式，對既有作品提出可證明的、全新的觀點與詮釋。"];
export const AI_ALLOWED = ["生成式 AI 可以用在藝術過程的早期階段（例如研究、發想、練習、實驗與修改）。", "非生成式 AI 可以在藝術過程的所有階段用來編修學生自己創作的影像。"];
export const AI_NOT = ["禁止使用生成式 AI 工具來創作最終繳交的作品。", "禁止在最終繳交的作品中使用內建於數位編輯工具的生成式 AI 功能。任何會產生或插入新內容的 AI 功能，即使是透過原本允許使用的軟體取用，也視為生成式。"];
export const AI_SCORING = "如果最終繳交的作品中有生成式 AI 影像（也就是不是過程紀錄），不要把它當作證據，只對影像中學生自己創作的部分評分。";
export const AI_NOT_MATERIAL = "AI 工具可以輔助發想或研究，但在評分上不視為媒材或過程。";
// the process timeline the figure walks, and what each stage allows
export const PHASES = ['research', 'ideation', 'practice', 'experimentation', 'revision', "最終繳交的作品"];
export const genAllowed = i => i < PHASES.length - 1;                         // generative AI: early stages only
export const editAllowed = () => true;                                        // non-generative AI editing of student-authored images: every stage

// ---------- 6.9 planning the year (a hypothetical plan; the dates are the College Board's) ----------
export const MONTHS = ["8 月", "9 月", "10 月", "11 月", "12 月", "1 月", "2 月", "3 月", "4 月", "五月"];
export const PLAN = [
  { m: "8 月", add: 0, task: "產生各種可能；記錄經驗" },
  { m: "9 月", add: 1, task: "擬出探究問題；初步測試" },
  { m: "10 月", add: 2, task: "練習與實驗" },
  { m: "11 月", add: 2, task: "實驗；第一次討論評析" },
  { m: "12 月", add: 2, task: "根據發現修改探究問題" },
  { m: "1 月", add: 2, task: "創作、記錄、評估" },
  { m: "2 月", add: 2, task: "修改作品；第二次討論評析" },
  { m: "3 月", add: 2, task: "創作；每個階段都拍照" },
  { m: "4 月", add: 2, task: "挑選 15 張影像並排序；擬出文字稿" },
  { m: "五月", add: 0, task: `${DEADLINE} 前繳交` },
];
export const PLAN_CUM = PLAN.reduce((a, p) => [...a, (a.at(-1) || 0) + p.add], []);
export const yearMonth = u => Math.min(Math.floor(smooth(0.02, 0.85, u) * PLAN.length), PLAN.length - 1);
