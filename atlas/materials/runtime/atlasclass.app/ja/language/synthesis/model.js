// The synthesis essay: every number the pages quote and the figure draws. Exam facts are the CED's (Fall 2024, pp.107–111)
// and the Question 1 rubric's (effective Fall 2019). The six sources, their chart, the sample prompt and every sample
// sentence are written for Atlas: a hypothetical town (Millbrook), hypothetical people, invented numbers, and the pages
// say so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { table: 24, prompt: 18, timing: 20, sources: 24, sort: 16, pin: 18, threads: 14, cite: 18, line: 20, chart: 16, counter: 16, stair: 20, context: 16 };
export const STILL = { table: 15, prompt: 4, timing: 7, sources: 9, sort: 9, pin: 15, threads: 10.5, cite: 4, line: 16, chart: 11, counter: 13, stair: 18, context: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a scene that steps through n items, one per equal slice of its run: { k, u } (u is 0..1 within the slice)
export const stepAt = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the exam (CED pp.107–109) ----------
export const EXAM = { sectionMin: 135, readingMin: 15, essays: 3, perEssay: 40, points: 6, weight: 0.55, minSources: 3, sources: 6, visual: 2, words: 500 };
// an Atlas plan for the synthesis essay's time, in minutes (the CED only recommends about 40 per essay)
export const PLAN = [
  { key: 'read', name: "資料を読み、注釈をつける", min: EXAM.readingMin, when: "読む時間" },
  { key: 'thesis', name: "立場、論旨、アウトライン", min: 5, when: 'Q1' },
  { key: 'write', name: "本論の段落を書く", min: 30, when: 'Q1' },
  { key: 'check', name: "読み直し：引用、解説", min: 5, when: 'Q1' },
];
export const PLAN_Q1 = PLAN.filter(p => p.when === 'Q1').reduce((a, p) => a + p.min, 0);   // 40
// the section as one ribbon: the reading period, then three essays
export const SEGS = [
  { key: 'reading', name: "読む時間", min: EXAM.readingMin },
  { key: 'q1', name: "Q1 統合", min: EXAM.perEssay },
  { key: 'q2', name: "Q2 修辞分析", min: EXAM.perEssay },
  { key: 'q3', name: "Q3 論証", min: EXAM.perEssay },
];
export const segStart = i => SEGS.slice(0, i).reduce((a, s) => a + s.min, 0);
export const timeMin = u => EXAM.sectionMin * smooth(0.04, 0.92, u);
export const segAt = m => { let i = 0; while (i < SEGS.length - 1 && m >= segStart(i + 1)) i++; return i; };
// what the plan says to be doing at minute m of the section
export const planAt = m => {
  if (m < EXAM.readingMin) return PLAN[0].name;
  if (m >= EXAM.readingMin + EXAM.perEssay) return "ほかの2つのエッセイ";
  const t = m - EXAM.readingMin; return t < PLAN[1].min ? PLAN[1].name : t < PLAN[1].min + PLAN[2].min ? PLAN[2].name : PLAN[3].name;
};

// ---------- the stable prompt wording (CED p.110), and three subjects that fill its slots ----------
export const STABLE = ["Carefully read the following six sources, including the introductory information for each source.",
  "Write an essay that synthesizes material from at least three of the sources and develops your position on"];
export const TOPICS = [
  { intro: "Eminent domain is the power governments have to acquire property …", subject: "the notion that eminent domain is productive and beneficial", from: "CED のサンプル問題" },
  { intro: "As the Internet age changes what and how people read …", subject: "the role, if any, that public libraries should serve in the future", from: "CED のサンプル問題" },
  { intro: "Many towns have tried closing their main streets to cars …", subject: "whether towns should close their main streets to cars", from: "Atlas のサンプル問題" },
];

// ---------- Atlas's sample prompt: six hypothetical sources about a car-free Main Street ----------
// stance toward closing the street: for, against, or complicates (agrees in part, or adds a condition)
export const SOURCES = [
  { key: 'A', kind: 'text', short: "Okafor op-ed", who: "Dana Okafor, owner of a hardware store on Main Street", where: "an op-ed in the Millbrook Courier, the town newspaper", stance: 'against', gist: "重い品物を買う客は、車で来て、駐車し、積み込む。閉鎖された通りは、その客をショッピングモールへ向かわせる" },
  { key: 'B', kind: 'chart', short: "Planning Office chart", who: "the Millbrook Office of Planning, which ran the pilot", where: "a chart in its report on the summer pilot closure", stance: 'for', gist: "閉鎖期間中、平日も週末も1日の平均来訪者数が増えた" },
  { key: 'C', kind: 'text', short: "Lin article", who: "Priya Lin, a transportation planner", where: "an article in a magazine for city planners", stance: 'complicates', gist: "他の町の歩行者専用の通りでは、レストランやカフェの売上が上がった一方、かさばる品物を売る店はいくらか売上を落とした" },
  { key: 'D', kind: 'text', short: "Hale statement", who: "Marcus Hale, for the regional delivery drivers’ association", where: "a statement to the town council", stance: 'complicates', gist: "午前10時前の荷下ろしが認められ、脇道の荷下ろし区画が維持されるなら、運転手は閉鎖された通りでも働ける" },
  { key: 'E', kind: 'image', short: "tourism photo", who: "the Millbrook tourism office", where: "a photograph on its website", stance: 'for', gist: "通りにテーブル、歩く人の群れ、自転車置き場、角の荷下ろし区画の標識" },
  { key: 'F', kind: 'text', short: "Abernathy letter", who: "Ruth Abernathy, a retired teacher who uses a wheelchair", where: "a letter to the editor of the Millbrook Courier", stance: 'against', gist: "いちばん近い駐車場所が3ブロック先に移った。彼女はバリアフリーの乗降場所とシャトルを求めている" },
];
export const STANCE = { for: "閉鎖を支持", complicates: 'complicates', against: "閉鎖に異議" };
// Source B: average daily visitors on Main Street (hypothetical, from the hypothetical report)
export const CHART = { title: "Average daily visitors on Main Street", cats: ['weekdays', 'weekends'], before: [2400, 3800], during: [3100, 5200], max: 6000 };
export const CH_DIFF = CHART.cats.map((_, i) => CHART.during[i] - CHART.before[i]);                   // 700, 1400
export const CH_PCT = CHART.cats.map((_, i) => CH_DIFF[i] / CHART.before[i]);                          // 0.29, 0.37
export const pct = x => `${Math.round(100 * x)}%`;
export const n0 = n => n.toLocaleString('en-US');

// ---------- Row A: three intended theses, one point or none ----------
export const THESES = [
  { key: 'restate', name: "設問を言い直す", text: "Towns closing their main streets to cars is a debate with many sides.", pts: 0 },
  { key: 'some', name: "ある人はこう言い、別の人はこう言う", text: "Some people say closing Main Street helps the town, and others say it hurts businesses.", pts: 0 },
  { key: 'defend', name: "擁護可能な立場", text: "Towns should close their main streets to cars, but only once deliveries and drivers with disabilities have a guaranteed way in.", pts: 1 },
];

// ---------- the line of reasoning: three claims, each held by sources (the sample essay's plan) ----------
export const CLAIMS = [
  { name: "より多くの人が歩いて来る", src: ['B', 'E'] },
  { name: "利益は均等ではないので、備える", src: ['C', 'A'] },
  { name: "バリアフリーを組み込まなければならない", src: ['D', 'F'] },
];
export const CLAIM_SRC = [...new Set(CLAIMS.flatMap(c => c.src))];
// the line scene: threads appear one at a time; distinct sources used so far
export const LINE_N = CLAIMS.reduce((a, c) => a + c.src.length, 0);   // 6 threads
export const lineShown = u => Math.floor(smooth(0.05, 0.7, u) * LINE_N + 1e-9) * (u < 0.94 ? 1 : 0);
export const lineSources = u => new Set(CLAIMS.flatMap(c => c.src).slice(0, lineShown(u))).size;

// ---------- Row B: the five bands, from the rubric ----------
export const ROWB = [
  { pts: 0, evid: "2つ未満の資料", comm: "論旨を言い直す、または資料を繰り返す" },
  { pts: 1, evid: "少なくとも2つの資料", comm: "根拠を要約する。説明はない" },
  { pts: 2, evid: "少なくとも3つの資料", comm: "一部の根拠を説明する。論の筋道がない、または欠陥がある" },
  { pts: 3, evid: "すべての主張に対し、具体的な根拠、3つ以上の資料", comm: "一部の根拠が論の筋道をどう支えるかを説明する" },
  { pts: 4, evid: "すべての主張に対し、具体的な根拠、3つ以上の資料", comm: "根拠が論の筋道をどう支えるかを一貫して説明する" },
];
export const stairAt = s => stepAt(s, 'stair', ROWB.length);
// Row C: the four routes to the point (rubric, Q1 decision rules)
export const ROWC = [
  "資料間の複雑さや緊張関係を一貫して探る",
  "議論の含意や限界を、より広い文脈の中で明確にする",
  "議論を一貫して強める修辞上の選択をする",
  "一貫して鮮やかで説得力のある文体",
];

// ---------- scene timings ----------
// table: a thread from each source to the position, drawn one after another, then held
export const tableU = u => ({ grow: smooth(0.06, 0.62, u), out: smooth(0.9, 1, u) });
export const tableN = u => Math.floor(smooth(0.06, 0.62, u) * SOURCES.length + 1e-9) * (u < 0.9 ? 1 : 0);
// prompt: the slots empty and refill with the next subject, once per topic
export const promptAt = s => stepAt(s, 'prompt', TOPICS.length);
// sources: each card in turn lifts and shows its introductory line
export const srcAt = s => stepAt(s, 'sources', SOURCES.length);
// sort: cards slide into three trays, hold, and come back
export const sortW = u => smooth(0.1, 0.5, u) * (1 - smooth(0.82, 0.98, u));
// pin: the three theses in turn
export const pinAt = s => stepAt(s, 'pin', THESES.length);
// threads: the summary hangs loose, then commentary ties it
export const threadsU = u => ({ hang: smooth(0.02, 0.2, u), tie: smooth(0.42, 0.62, u), out: smooth(0.9, 1, u) });
// cite: quotation, paraphrase, summary, each tagged in turn
export const CITE = [
  { key: 'quote', name: "直接引用", tag: "(Source C)", ex: "Lin found that restaurants “gained the most” when cars left (Source C)." },
  { key: 'para', name: "言い換え", tag: "(Lin article)", ex: "In the towns Lin studied, cafés and restaurants did better than any other shops (Lin article)." },
  { key: 'sum', name: 'summary', tag: "(Source C)", ex: "Lin argues that car-free streets help some businesses and hurt others (Source C)." },
];
export const citeAt = s => stepAt(s, 'cite', CITE.length);
// chart: the bars rise, then the differences are measured
export const chartU = u => ({ before: smooth(0.04, 0.24, u), during: smooth(0.26, 0.46, u), diff: smooth(0.52, 0.66, u), out: smooth(0.9, 1, u) });
// counter: the opposing source pushes, the claim concedes and rebuts
export const counterU = u => ({ push: smooth(0.06, 0.24, u), concede: smooth(0.3, 0.46, u), rebut: smooth(0.52, 0.7, u), out: smooth(0.9, 1, u) });
export const counterStep = u => u < 0.28 ? "Source A が押し返す" : u < 0.5 ? "譲歩：ほとんどの店について" : u < 0.88 ? "Source C で反駁" : "限定をつけた主張が成り立つ";
// context: the ring of the broader context widens; the tension between two sources pulls taut
export const contextU = u => ({ ring: smooth(0.08, 0.45, u), taut: smooth(0.4, 0.66, u), out: smooth(0.9, 1, u) });
