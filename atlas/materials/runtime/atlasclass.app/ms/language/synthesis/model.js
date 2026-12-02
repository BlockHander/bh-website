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
  { key: 'read', name: "baca dan anotasikan sumber", min: EXAM.readingMin, when: "tempoh membaca" },
  { key: 'thesis', name: "pendirian, tesis dan rangka", min: 5, when: 'Q1' },
  { key: 'write', name: "tulis perenggan isi", min: 30, when: 'Q1' },
  { key: 'check', name: "baca semula: petikan, ulasan", min: 5, when: 'Q1' },
];
export const PLAN_Q1 = PLAN.filter(p => p.when === 'Q1').reduce((a, p) => a + p.min, 0);   // 40
// the section as one ribbon: the reading period, then three essays
export const SEGS = [
  { key: 'reading', name: "tempoh membaca", min: EXAM.readingMin },
  { key: 'q1', name: "Q1 sintesis", min: EXAM.perEssay },
  { key: 'q2', name: "Q2 analisis retorik", min: EXAM.perEssay },
  { key: 'q3', name: "Q3 hujah", min: EXAM.perEssay },
];
export const segStart = i => SEGS.slice(0, i).reduce((a, s) => a + s.min, 0);
export const timeMin = u => EXAM.sectionMin * smooth(0.04, 0.92, u);
export const segAt = m => { let i = 0; while (i < SEGS.length - 1 && m >= segStart(i + 1)) i++; return i; };
// what the plan says to be doing at minute m of the section
export const planAt = m => {
  if (m < EXAM.readingMin) return PLAN[0].name;
  if (m >= EXAM.readingMin + EXAM.perEssay) return "dua esei yang lain";
  const t = m - EXAM.readingMin; return t < PLAN[1].min ? PLAN[1].name : t < PLAN[1].min + PLAN[2].min ? PLAN[2].name : PLAN[3].name;
};

// ---------- the stable prompt wording (CED p.110), and three subjects that fill its slots ----------
export const STABLE = ["Carefully read the following six sources, including the introductory information for each source.",
  "Write an essay that synthesizes material from at least three of the sources and develops your position on"];
export const TOPICS = [
  { intro: "Eminent domain is the power governments have to acquire property …", subject: "the notion that eminent domain is productive and beneficial", from: "Contoh soalan CED" },
  { intro: "As the Internet age changes what and how people read …", subject: "the role, if any, that public libraries should serve in the future", from: "Contoh soalan CED" },
  { intro: "Many towns have tried closing their main streets to cars …", subject: "whether towns should close their main streets to cars", from: "Contoh prompt Atlas" },
];

// ---------- Atlas's sample prompt: six hypothetical sources about a car-free Main Street ----------
// stance toward closing the street: for, against, or complicates (agrees in part, or adds a condition)
export const SOURCES = [
  { key: 'A', kind: 'text', short: "Okafor op-ed", who: "Dana Okafor, pemilik kedai perkakasan di Main Street", where: "op-ed dalam Millbrook Courier, akhbar bandar itu", stance: 'against', gist: "pelanggan yang membeli barang berat memandu, meletak kereta dan memuatkan; jalan yang ditutup menghantar mereka ke pusat beli-belah" },
  { key: 'B', kind: 'chart', short: "Planning Office chart", who: "Pejabat Perancangan Millbrook, yang menjalankan projek perintis", where: "carta dalam laporannya tentang penutupan perintis musim panas", stance: 'for', gist: "purata pengunjung harian meningkat pada hari bekerja dan hujung minggu semasa penutupan" },
  { key: 'C', kind: 'text', short: "Lin article", who: "Priya Lin, perancang pengangkutan", where: "artikel dalam majalah untuk perancang bandar", stance: 'complicates', gist: "jalan bebas kereta di bandar lain meningkatkan jualan restoran dan kafe, manakala kedai yang menjual barang besar kehilangan sebahagian" },
  { key: 'D', kind: 'text', short: "Hale statement", who: "Marcus Hale, bagi persatuan pemandu penghantaran serantau", where: "kenyataan kepada majlis bandar", stance: 'complicates', gist: "pemandu boleh bekerja dengan jalan yang ditutup jika pemuatan dibenarkan sebelum 10 a.m. dan zon lorong sisi dikekalkan" },
  { key: 'E', kind: 'image', short: "tourism photo", who: "pejabat pelancongan Millbrook", where: "gambar di laman webnya", stance: 'for', gist: "meja di jalan, orang ramai berjalan kaki, rak basikal, papan tanda zon pemuatan di sudut jalan" },
  { key: 'F', kind: 'text', short: "Abernathy letter", who: "Ruth Abernathy, guru bersara yang menggunakan kerusi roda", where: "surat kepada editor Millbrook Courier", stance: 'against', gist: "tempat letak kereta terdekat dipindahkan tiga blok jauhnya; beliau meminta tempat turun naik yang boleh diakses dan bas ulang-alik" },
];
export const STANCE = { for: "menyokong penutupan", complicates: 'complicates', against: "mencabar penutupan" };
// Source B: average daily visitors on Main Street (hypothetical, from the hypothetical report)
export const CHART = { title: "Purata pengunjung harian di Main Street", cats: ['weekdays', 'weekends'], before: [2400, 3800], during: [3100, 5200], max: 6000 };
export const CH_DIFF = CHART.cats.map((_, i) => CHART.during[i] - CHART.before[i]);                   // 700, 1400
export const CH_PCT = CHART.cats.map((_, i) => CH_DIFF[i] / CHART.before[i]);                          // 0.29, 0.37
export const pct = x => `${Math.round(100 * x)}%`;
export const n0 = n => n.toLocaleString('en-US');

// ---------- Row A: three intended theses, one point or none ----------
export const THESES = [
  { key: 'restate', name: "mengulang gesaan", text: "Towns closing their main streets to cars is a debate with many sides.", pts: 0 },
  { key: 'some', name: "ada yang berkata, yang lain berkata", text: "Some people say closing Main Street helps the town, and others say it hurts businesses.", pts: 0 },
  { key: 'defend', name: "pendirian yang boleh dipertahankan", text: "Towns should close their main streets to cars, but only once deliveries and drivers with disabilities have a guaranteed way in.", pts: 1 },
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
  { pts: 0, evid: "kurang daripada dua sumber", comm: "mengulangi tesis atau mengulangi sumber" },
  { pts: 1, evid: "sekurang-kurangnya dua sumber", comm: "meringkaskan bukti; tiada penjelasan" },
  { pts: 2, evid: "sekurang-kurangnya tiga sumber", comm: "menerangkan sebahagian bukti; tiada aliran penaakulan, atau yang cacat" },
  { pts: 3, evid: "bukti khusus, tiga sumber atau lebih, untuk setiap dakwaan", comm: "menerangkan bagaimana sebahagian bukti menyokong aliran penaakulan" },
  { pts: 4, evid: "bukti khusus, tiga sumber atau lebih, untuk setiap dakwaan", comm: "secara konsisten menerangkan bagaimana bukti menyokong aliran penaakulan" },
];
export const stairAt = s => stepAt(s, 'stair', ROWB.length);
// Row C: the four routes to the point (rubric, Q1 decision rules)
export const ROWC = [
  "meneroka kerumitan atau ketegangan merentas sumber, secara konsisten",
  "menyatakan implikasi atau had sesuatu hujah dalam konteks yang lebih luas",
  "membuat pilihan retorik yang secara konsisten mengukuhkan hujah",
  "gaya yang secara konsisten jelas dan meyakinkan",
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
  { key: 'quote', name: "petikan langsung", tag: "(Source C)", ex: "Lin found that restaurants “gained the most” when cars left (Source C)." },
  { key: 'para', name: "parafrasa", tag: "(Lin article)", ex: "In the towns Lin studied, cafés and restaurants did better than any other shops (Lin article)." },
  { key: 'sum', name: 'summary', tag: "(Source C)", ex: "Lin argues that car-free streets help some businesses and hurt others (Source C)." },
];
export const citeAt = s => stepAt(s, 'cite', CITE.length);
// chart: the bars rise, then the differences are measured
export const chartU = u => ({ before: smooth(0.04, 0.24, u), during: smooth(0.26, 0.46, u), diff: smooth(0.52, 0.66, u), out: smooth(0.9, 1, u) });
// counter: the opposing source pushes, the claim concedes and rebuts
export const counterU = u => ({ push: smooth(0.06, 0.24, u), concede: smooth(0.3, 0.46, u), rebut: smooth(0.52, 0.7, u), out: smooth(0.9, 1, u) });
export const counterStep = u => u < 0.28 ? "Source A menolak" : u < 0.5 ? "konsesi: untuk kebanyakan kedai" : u < 0.88 ? "sangkal dengan Source C" : "dakwaan yang dihadkan (qualified) kekal berdiri";
// context: the ring of the broader context widens; the tension between two sources pulls taut
export const contextU = u => ({ ring: smooth(0.08, 0.45, u), taut: smooth(0.4, 0.66, u), out: smooth(0.9, 1, u) });
