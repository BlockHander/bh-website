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
  { key: 'read', name: "閱讀並註記各來源", min: EXAM.readingMin, when: "閱讀時間" },
  { key: 'thesis', name: "立場、論旨與大綱", min: 5, when: 'Q1' },
  { key: 'write', name: "寫作本論段落", min: 30, when: 'Q1' },
  { key: 'check', name: "重讀:引用、評析", min: 5, when: 'Q1' },
];
export const PLAN_Q1 = PLAN.filter(p => p.when === 'Q1').reduce((a, p) => a + p.min, 0);   // 40
// the section as one ribbon: the reading period, then three essays
export const SEGS = [
  { key: 'reading', name: "閱讀時間", min: EXAM.readingMin },
  { key: 'q1', name: "第 1 題 整合寫作", min: EXAM.perEssay },
  { key: 'q2', name: "第 2 題 修辭分析", min: EXAM.perEssay },
  { key: 'q3', name: "第 3 題 論證", min: EXAM.perEssay },
];
export const segStart = i => SEGS.slice(0, i).reduce((a, s) => a + s.min, 0);
export const timeMin = u => EXAM.sectionMin * smooth(0.04, 0.92, u);
export const segAt = m => { let i = 0; while (i < SEGS.length - 1 && m >= segStart(i + 1)) i++; return i; };
// what the plan says to be doing at minute m of the section
export const planAt = m => {
  if (m < EXAM.readingMin) return PLAN[0].name;
  if (m >= EXAM.readingMin + EXAM.perEssay) return "另外兩篇文章";
  const t = m - EXAM.readingMin; return t < PLAN[1].min ? PLAN[1].name : t < PLAN[1].min + PLAN[2].min ? PLAN[2].name : PLAN[3].name;
};

// ---------- the stable prompt wording (CED p.110), and three subjects that fill its slots ----------
export const STABLE = ["Carefully read the following six sources, including the introductory information for each source.",
  "Write an essay that synthesizes material from at least three of the sources and develops your position on"];
export const TOPICS = [
  { intro: "Eminent domain is the power governments have to acquire property …", subject: "the notion that eminent domain is productive and beneficial", from: "CED sample question" },
  { intro: "As the Internet age changes what and how people read …", subject: "the role, if any, that public libraries should serve in the future", from: "CED sample question" },
  { intro: "Many towns have tried closing their main streets to cars …", subject: "whether towns should close their main streets to cars", from: "Atlas’s sample prompt" },
];

// ---------- Atlas's sample prompt: six hypothetical sources about a car-free Main Street ----------
// stance toward closing the street: for, against, or complicates (agrees in part, or adds a condition)
export const SOURCES = [
  { key: 'A', kind: 'text', short: "Okafor op-ed", who: "Dana Okafor, owner of a hardware store on Main Street", where: "an op-ed in the Millbrook Courier, the town newspaper", stance: 'against', gist: "購買重物的顧客會開車、停車、裝貨;封街會把他們送去購物中心" },
  { key: 'B', kind: 'chart', short: "Planning Office chart", who: "the Millbrook Office of Planning, which ran the pilot", where: "a chart in its report on the summer pilot closure", stance: 'for', gist: "封街期間,平日與週末的平均每日訪客都增加了" },
  { key: 'C', kind: 'text', short: "Lin article", who: "Priya Lin, a transportation planner", where: "an article in a magazine for city planners", stance: 'complicates', gist: "其他城鎮的無車街道提高了餐廳與咖啡館的銷售,而販售大件商品的商店則損失了一些" },
  { key: 'D', kind: 'text', short: "Hale statement", who: "Marcus Hale, for the regional delivery drivers’ association", where: "a statement to the town council", stance: 'complicates', gist: "如果 10 a.m. 以前允許裝卸貨,並保留側街的區域,司機就能配合封街" },
  { key: 'E', kind: 'image', short: "tourism photo", who: "the Millbrook tourism office", where: "a photograph on its website", stance: 'for', gist: "街上的桌子、步行的人潮、一座自行車架、轉角的裝卸貨區標誌" },
  { key: 'F', kind: 'text', short: "Abernathy letter", who: "Ruth Abernathy, a retired teacher who uses a wheelchair", where: "a letter to the editor of the Millbrook Courier", stance: 'against', gist: "最近的停車位移到三個街區外;她要求設置無障礙下車處和接駁車" },
];
export const STANCE = { for: "支持封街", complicates: 'complicates', against: "挑戰封街" };
// Source B: average daily visitors on Main Street (hypothetical, from the hypothetical report)
export const CHART = { title: "Average daily visitors on Main Street", cats: ['weekdays', 'weekends'], before: [2400, 3800], during: [3100, 5200], max: 6000 };
export const CH_DIFF = CHART.cats.map((_, i) => CHART.during[i] - CHART.before[i]);                   // 700, 1400
export const CH_PCT = CHART.cats.map((_, i) => CH_DIFF[i] / CHART.before[i]);                          // 0.29, 0.37
export const pct = x => `${Math.round(100 * x)}%`;
export const n0 = n => n.toLocaleString('en-US');

// ---------- Row A: three intended theses, one point or none ----------
export const THESES = [
  { key: 'restate', name: "重述題目", text: "Towns closing their main streets to cars is a debate with many sides.", pts: 0 },
  { key: 'some', name: "有些人說,有些人說", text: "Some people say closing Main Street helps the town, and others say it hurts businesses.", pts: 0 },
  { key: 'defend', name: "一個站得住腳的立場", text: "Towns should close their main streets to cars, but only once deliveries and drivers with disabilities have a guaranteed way in.", pts: 1 },
];

// ---------- the line of reasoning: three claims, each held by sources (the sample essay's plan) ----------
export const CLAIMS = [
  { name: "more people come on foot", src: ['B', 'E'] },
  { name: "the gain is uneven, so plan for it", src: ['C', 'A'] },
  { name: "access must be built in", src: ['D', 'F'] },
];
export const CLAIM_SRC = [...new Set(CLAIMS.flatMap(c => c.src))];
// the line scene: threads appear one at a time; distinct sources used so far
export const LINE_N = CLAIMS.reduce((a, c) => a + c.src.length, 0);   // 6 threads
export const lineShown = u => Math.floor(smooth(0.05, 0.7, u) * LINE_N + 1e-9) * (u < 0.94 ? 1 : 0);
export const lineSources = u => new Set(CLAIMS.flatMap(c => c.src).slice(0, lineShown(u))).size;

// ---------- Row B: the five bands, from the rubric ----------
export const ROWB = [
  { pts: 0, evid: "少於兩個來源", comm: "重述論旨或重複來源的內容" },
  { pts: 1, evid: "至少兩個來源", comm: "摘要證據;沒有解釋" },
  { pts: 2, evid: "至少三個來源", comm: "解釋了部分證據;沒有推理脈絡,或推理脈絡有缺陷" },
  { pts: 3, evid: "每項主張都有具體證據,來自三個或更多來源", comm: "解釋部分證據如何支持推理脈絡" },
  { pts: 4, evid: "每項主張都有具體證據,來自三個或更多來源", comm: "始終解釋證據如何支持推理脈絡" },
];
export const stairAt = s => stepAt(s, 'stair', ROWB.length);
// Row C: the four routes to the point (rubric, Q1 decision rules)
export const ROWC = [
  "始終探討各來源之間的複雜性或張力",
  "在更廣的脈絡中闡明論證的含意或限制",
  "做出始終強化論證的修辭選擇",
  "始終生動而有說服力的風格",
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
  { key: 'quote', name: "直接引文", tag: "(Source C)", ex: "Lin found that restaurants “gained the most” when cars left (Source C)." },
  { key: 'para', name: "轉述", tag: "(Lin article)", ex: "In the towns Lin studied, cafés and restaurants did better than any other shops (Lin article)." },
  { key: 'sum', name: 'summary', tag: "(Source C)", ex: "Lin argues that car-free streets help some businesses and hurt others (Source C)." },
];
export const citeAt = s => stepAt(s, 'cite', CITE.length);
// chart: the bars rise, then the differences are measured
export const chartU = u => ({ before: smooth(0.04, 0.24, u), during: smooth(0.26, 0.46, u), diff: smooth(0.52, 0.66, u), out: smooth(0.9, 1, u) });
// counter: the opposing source pushes, the claim concedes and rebuts
export const counterU = u => ({ push: smooth(0.06, 0.24, u), concede: smooth(0.3, 0.46, u), rebut: smooth(0.52, 0.7, u), out: smooth(0.9, 1, u) });
export const counterStep = u => u < 0.28 ? "來源 A 提出反駁" : u < 0.5 ? "讓步:對多數商店而言" : u < 0.88 ? "以來源 C 反駁" : "限定後的主張成立";
// context: the ring of the broader context widens; the tension between two sources pulls taut
export const contextU = u => ({ ring: smooth(0.08, 0.45, u), taut: smooth(0.4, 0.66, u), out: smooth(0.9, 1, u) });
