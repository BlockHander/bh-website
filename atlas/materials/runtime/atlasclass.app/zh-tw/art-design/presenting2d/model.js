// Selected works and presenting: every number the pages quote and the figure draws. Portfolio rules, field limits,
// weights and the rubric's levels are the College Board's (AP Art and Design Course and Exam Description, Fall 2026;
// 2026 Scoring Guidelines); the 2025 score distribution is the College Board's published one. The student, her works,
// her written entries, the rubric cases, the candidate works and the studio set-up (lamps, distances) are made up, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 20, synth: 15, rubric: 25, fields: 16, source: 12, critique: 16, photo: 20, score: 15, choose: 15 };
export const STILL = { wall: 9, synth: 11.5, rubric: 7, fields: 14, source: 8.5, critique: 10, photo: 17, score: 12, choose: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the portfolio (CED, Portfolio Exam Structure) ----------
export const SW = { works: 5, weight: 40 };                  // Selected Works: five works, 40% of the score
export const SI = { images: 15, weight: 60, prompt: 850 };    // Sustained Investigation: 15 images, 60%; two prompts of 850 characters
// the four SI criteria and their weights within the section (CED p. 33); their share of the whole score follows
export const SI_ROWS = [
  { key: 'A', name: "探究問題", skills: "2.A 與 3.A", w: 20 },
  { key: 'B', name: "練習、實驗與修改", skills: "2.B 與 3.B", w: 30 },
  { key: 'C', name: "媒材、過程與想法", skills: '2.C', w: 30 },
  { key: 'D', name: "2-D 技巧", skills: '2.D', w: 20 },
];
export const ofTotal = w => SI.weight * w / 100;              // 30% of the 60% = 18% of the whole
export const READERS = 4;                                     // each section is read by at least four readers
export const DEADLINE = "May 7, 2027，晚上 11:59（美東時間）";

// ---------- the written fields for each work, with their limits in characters, spaces included (CED p. 35) ----------
export const SW_FIELDS = [
  { key: 'ideas', name: "想法在視覺上很明顯", max: 250 },
  { key: 'materials', name: "使用的媒材", max: 150 },
  { key: 'processes', name: "使用的過程", max: 250 },
  { key: 'digital', name: "數位工具", max: 200 },
  { key: 'citation', name: "影像出處", max: 200 },
];
export const SI_FIELDS = [
  { key: 'materials', name: "使用的媒材", max: 150 },
  { key: 'processes', name: "使用的過程", max: 350 },
  { key: 'digital', name: "數位工具", max: 200 },
  { key: 'size', name: "尺寸（高 × 寬 × 深，單位為英寸）", max: null },
  { key: 'citation', name: "影像出處", max: 200 },
];
export const limit = (key, section = 'SW') => (section === 'SW' ? SW_FIELDS : SI_FIELDS).find(f => f.key === key).max;
export const LEN = s => s.length;                             // a field counts every character, spaces too

// one hypothetical work, a cut-paper collage of people waiting at a bus stop at night: a weak set of entries, and a strong one
export const WORK = "一幅剪紙拼貼，畫的是夜間公車站牌下等車的陌生人";
export const WEAK = {
  ideas: "一個公車站牌。",
  materials: "紙與顏料。",
  processes: 'Collage.',
  digital: 'None.',
  citation: 'None.',
};
export const STRONG = {
  ideas: "等待是陌生人共有的安靜儀式：每個人物站在自己的一圈光裡，而貫穿每個人身體的公車路線，把他們連成一座城市。",
  materials: "剪下的紙本交通地圖、過期的公車票卡、稀釋的不透明水彩，以及黑色襯板上的石墨。",
  processes: "把每個人物從路線圖上剪下，讓路線穿過它的身體；疊上票卡做成候車亭；用稀釋的不透明水彩刷出光圈；用石墨畫出候車亭的格線。",
  digital: "用手機相機拍攝完成的作品；調整色階以符合原作。沒有使用生成式工具。",
  citation: "路線圖：印刷的公共交通地圖，剪開後重新組合。所有人物都由藝術家繪製並剪出。",
};
export const fieldsAt = u => { const strong = u >= 0.5, v = (u - 0.5 * strong) * 2; return { strong, v, type: smooth(0.05, 0.75, v) }; };

// ---------- 7.2 three components, unrelated → related → synthesized (CED 2.C.1) ----------
export const MPI = [
  { key: 'materials', name: "媒材", def: "用來創作藝術與設計作品的實體物質" },
  { key: 'processes', name: "過程", def: "與創作藝術與設計作品有關的實體與概念活動，包括各種應用" },
  { key: 'ideas', name: "想法", def: "用來創作藝術與設計作品的概念（在視覺上或文字中看得出來）" },
];
export const STAGES = ['unrelated', 'related', 'synthesized'];
export const synthU = u => ({ join: smooth(0.1, 0.32, u), merge: smooth(0.45, 0.68, u), out: smooth(0.9, 1, u) });
export const synthStage = u => { const p = synthU(u); return p.out > 0.5 || p.join < 0.5 ? 0 : p.merge < 0.5 ? 1 : 2; };

// ---------- 7.3 the Selected Works rubric: one holistic score, 1–5, over three criteria ----------
export const LEVELS = [1, 2, 3, 4, 5];
export const RUB_A = ['', "可能說出", "可能說出", 'identifies', 'identifies', 'identifies'];
export const RUB_B = ['', "幾乎沒有", 'rudimentary', 'moderate', 'good', 'advanced'];               // visual evidence of 2-D skills
export const SKILL_LVL = ['', "不存在或不清楚", "剛萌芽、尚未發展", 'adequate', 'proficient', "高度發展"];
export const RUB_C = ['', "幾乎沒有證據", "幾乎沒有證據", "看得出來，但可能不清楚，或展現得不一致", 'evident', "看得出來，並顯示出綜合"];
export const RUB_C_SHORT = ['', "幾乎沒有", "幾乎沒有", 'unclear', 'evident', 'synthesis'];
export const MPI_LVL = ['', "幾乎沒有", "幾乎沒有", "看得出來，但不清楚，或展現得不一致", 'evident', "看得出來，並顯示出綜合"];
// the decision rule: writing that does not identify materials, processes and ideas leaves only 1 and 2; writing
// completely unrelated to the works caps the score at 2. `level` is where the visual evidence (B and C together) sits.
export const swScore = (written, level) => written === 'identifies' ? level : Math.min(level, 2);
export const CASES = [
  { written: 'identifies', level: 4, text: "文字說明了三者；技巧良好；關聯很明顯" },
  { written: 'missing', level: 4, text: "想法欄位只留下標題；技巧良好；關聯很明顯" },
  { written: 'identifies', level: 5, text: "文字說明了三者；技巧高階；有綜合" },
  { written: 'unrelated', level: 3, text: "文字描述的是其他作品；技巧中等" },
  { written: 'identifies', level: 3, text: "文字說明了三者；技巧中等；關聯不清楚" },
];
export const caseAt = s => { const c = cycle(s, 'rubric', CASES.length), k = CASES[c.k]; return { ...c, ...k, score: swScore(k.written, k.level), capped: swScore(k.written, k.level) < k.level }; };
export const WRITTEN_SHORT = { identifies: "說明了三者", missing: "缺少想法", unrelated: 'unrelated' };
export const WRITTEN = { identifies: "說明了媒材、過程與想法", missing: "沒有說明三者", unrelated: "與作品完全無關" };

// ---------- 7.5 critique: four ways of looking (CED 1.A.4, 1.E.1, 3.B.1) ----------
export const STEPS = [
  { key: 'describe', name: "描述", text: "說出有什麼：把組成要素指出來並列出" },
  { key: 'analyze', name: "分析", text: "組成要素如何互動：什麼和什麼相連" },
  { key: 'interpret', name: "詮釋", text: "根據個人經驗與觀點的理解" },
  { key: 'evaluate', name: "評估", text: "用證據把作品與具體準則比較" },
];
export const CONTEXT = ['when', 'where', 'how', 'why', "由誰"];    // a work was made, and viewed (CED 1.C.4)

// ---------- 7.6 photographing the work (studio set-up hypothetical; the light law is the inverse square with the cosine) ----------
// a work W inches wide; lamps L inches from its centre, at ANG degrees to its surface. Light on a point x along the
// work from a lamp at (lx, lz): E = I · lz / r³ (inverse square times the cosine of the angle of incidence).
export const PHOTO = { W: 24, H: 18, L: 48, ANG: 45, cam: 60, tilt: 20 };
const rad = d => d * Math.PI / 180;
export const lampPos = side => [side * PHOTO.L * Math.cos(rad(PHOTO.ANG)), PHOTO.L * Math.sin(rad(PHOTO.ANG))];
export const lux = (x, lamps) => lamps.reduce((a, side) => { const [lx, lz] = lampPos(side), r = Math.hypot(x - lx, lz); return a + lz / r ** 3; }, 0);
// one lamp on the left: the far edge's light as a share of the near edge's; two lamps: the edge against the centre
export const ONE_LAMP = lux(PHOTO.W / 2, [-1]) / lux(-PHOTO.W / 2, [-1]);
export const TWO_LAMP = lux(PHOTO.W / 2, [-1, 1]) / lux(0, [-1, 1]);
// keystone: a work tilted by `tilt` degrees to the lens shows its far edge narrower: far ÷ near widths on the photo
export const keystone = (tilt, d = PHOTO.cam, h = PHOTO.H) => { const z = h / 2 * Math.sin(rad(tilt)); return (d - z) / (d + z); };
export const KEY = keystone(PHOTO.tilt);
export const photoU = u => ({ two: smooth(0.22, 0.3, u) * (1 - smooth(0.94, 1, u)), tilt: smooth(0.4, 0.48, u) * (1 - smooth(0.6, 0.68, u)), crop: smooth(0.72, 0.84, u) * (1 - smooth(0.94, 1, u)) });
export const photoStep = u => u < 0.26 ? "一盞燈：遠的一側變暗" : u < 0.4 ? "兩盞燈成 45°：光線均勻" : u < 0.64 ? `傾斜 ${PHOTO.tilt}°：遠邊縮小（梯形變形）` : u < 0.74 ? "重新對正鏡頭" : "裁切到作品的邊緣";
// what ced.txt lists as images that do not support success
export const BAD_IMAGES = ['unclear', "失焦", "缺乏對比與細節", 'distorted', "太亮或太暗", 'incomplete', 'ambiguous', "背景會分散注意力"];

// ---------- 7.7 the 2025 AP 2-D Art and Design scores (College Board, 48,798 students) ----------
export const DIST = [{ s: 5, p: 11.8 }, { s: 4, p: 29.3 }, { s: 3, p: 41.9 }, { s: 2, p: 13.6 }, { s: 1, p: 3.3 }];
export const N2025 = 48798;
export const PASS = Math.round(10 * DIST.filter(d => d.s >= 3).reduce((a, d) => a + d.p, 0)) / 10;   // 3 or higher
export const scoreU = u => smooth(0.04, 0.5, u) * (1 - smooth(0.9, 1, u));

// ---------- 7.8 choosing the five: ten candidate works, rated on the rubric's two visual criteria (hypothetical) ----------
// skill and mpi on the 1–5 levels; idea: is the written idea visually evident in the work?
export const POOL = [
  { skill: 4, mpi: 4, idea: true }, { skill: 3, mpi: 2, idea: false }, { skill: 5, mpi: 5, idea: true }, { skill: 4, mpi: 3, idea: true },
  { skill: 2, mpi: 2, idea: false }, { skill: 5, mpi: 4, idea: true }, { skill: 3, mpi: 3, idea: true }, { skill: 4, mpi: 5, idea: true },
  { skill: 5, mpi: 3, idea: false }, { skill: 4, mpi: 4, idea: true },
];
export const rank = w => w.skill + w.mpi + (w.idea ? 1 : 0);
export const CHOSEN = POOL.map((w, i) => i).sort((a, b) => rank(POOL[b]) - rank(POOL[a]) || a - b).slice(0, SW.works);
export const chooseU = u => ({ rise: smooth(0.2, 0.5, u) * (1 - smooth(0.88, 0.98, u)) });
