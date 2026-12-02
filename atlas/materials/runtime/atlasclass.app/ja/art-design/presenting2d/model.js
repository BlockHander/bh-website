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
  { key: 'A', name: "問い", skills: "2.A と 3.A", w: 20 },
  { key: 'B', name: "練習、実験、見直し", skills: "2.B と 3.B", w: 30 },
  { key: 'C', name: "素材、プロセス、アイデア", skills: '2.C', w: 30 },
  { key: 'D', name: "2次元のスキル", skills: '2.D', w: 20 },
];
export const ofTotal = w => SI.weight * w / 100;              // 30% of the 60% = 18% of the whole
export const READERS = 4;                                     // each section is read by at least four readers
export const DEADLINE = "2027年5月7日 午後11:59（米国東部時間）";

// ---------- the written fields for each work, with their limits in characters, spaces included (CED p. 35) ----------
export const SW_FIELDS = [
  { key: 'ideas', name: "アイデアが視覚的に明らか", max: 250 },
  { key: 'materials', name: "使用した素材", max: 150 },
  { key: 'processes', name: "使用したプロセス", max: 250 },
  { key: 'digital', name: "デジタルツール", max: 200 },
  { key: 'citation', name: "画像の出典表記", max: 200 },
];
export const SI_FIELDS = [
  { key: 'materials', name: "使用した素材", max: 150 },
  { key: 'processes', name: "使用したプロセス", max: 350 },
  { key: 'digital', name: "デジタルツール", max: 200 },
  { key: 'size', name: "サイズ（高さ × 幅 × 奥行き、インチ）", max: null },
  { key: 'citation', name: "画像の出典表記", max: 200 },
];
export const limit = (key, section = 'SW') => (section === 'SW' ? SW_FIELDS : SI_FIELDS).find(f => f.key === key).max;
export const LEN = s => s.length;                             // a field counts every character, spaces too

// one hypothetical work, a cut-paper collage of people waiting at a bus stop at night: a weak set of entries, and a strong one
export const WORK = "夜のバス停で待つ見知らぬ人々の切り紙コラージュ";
export const WEAK = {
  ideas: "バス停。",
  materials: "紙と絵の具。",
  processes: 'Collage.',
  digital: 'None.',
  citation: 'None.',
};
export const STRONG = {
  ideas: "待つことは、見知らぬ人どうしが共有する静かな儀式：それぞれの人物は自分だけの光のたまりに立ち、すべての体を通り抜けるバス路線が、それらを一つの街につなげている。",
  materials: "切り抜いた交通路線図、期限切れのバスの乗車券、薄めたガッシュ、黒いマットボードに鉛筆。",
  processes: "それぞれの人物を路線図から切り抜き、路線が体を通るようにした。乗車券を重ねて屋根つきの待合所をつくった。薄めたガッシュで光のたまりを筆で描いた。待合所のグリッドを鉛筆で描いた。",
  digital: "完成作品の撮影にスマートフォンのカメラを使用。元の作品に合わせてレベルを補正。生成ツールは不使用。",
  citation: "路線図：印刷された公共交通の路線図を切って組み直した。すべての人物は作者が描いて切った。",
};
export const fieldsAt = u => { const strong = u >= 0.5, v = (u - 0.5 * strong) * 2; return { strong, v, type: smooth(0.05, 0.75, v) }; };

// ---------- 7.2 three components, unrelated → related → synthesized (CED 2.C.1) ----------
export const MPI = [
  { key: 'materials', name: "素材", def: "アートとデザインの作品をつくるために使う、物質" },
  { key: 'processes', name: "プロセス", def: "アートとデザインの作品づくりに関わる、応用を含む物質的・概念的な活動" },
  { key: 'ideas', name: "アイデア", def: "アートとデザインの作品をつくるために使う概念（視覚的または文章で明らかなもの）" },
];
export const STAGES = ['unrelated', 'related', 'synthesized'];
export const synthU = u => ({ join: smooth(0.1, 0.32, u), merge: smooth(0.45, 0.68, u), out: smooth(0.9, 1, u) });
export const synthStage = u => { const p = synthU(u); return p.out > 0.5 || p.join < 0.5 ? 0 : p.merge < 0.5 ? 1 : 2; };

// ---------- 7.3 the Selected Works rubric: one holistic score, 1–5, over three criteria ----------
export const LEVELS = [1, 2, 3, 4, 5];
export const RUB_A = ['', "示している場合がある", "示している場合がある", 'identifies', 'identifies', 'identifies'];
export const RUB_B = ['', "ほとんど、またはまったくない", 'rudimentary', 'moderate', 'good', 'advanced'];               // visual evidence of 2-D skills
export const SKILL_LVL = ['', "存在しない、または不明確", "芽生えの段階で、発展していない", 'adequate', 'proficient', "高度に発達している"];
export const RUB_C = ['', "証拠がほとんど、またはまったくない", "証拠がほとんど、またはまったくない", "明らかだが、不明確、または一貫して示されていない場合がある", 'evident', "明らかで、統合を示している"];
export const RUB_C_SHORT = ['', "ほとんど、またはまったくない", "ほとんど、またはまったくない", 'unclear', 'evident', 'synthesis'];
export const MPI_LVL = ['', "ほとんど、またはまったくない", "ほとんど、またはまったくない", "明らかだが、不明確、または一貫して示されていない", 'evident', "明らかで、統合を示している"];
// the decision rule: writing that does not identify materials, processes and ideas leaves only 1 and 2; writing
// completely unrelated to the works caps the score at 2. `level` is where the visual evidence (B and C together) sits.
export const swScore = (written, level) => written === 'identifies' ? level : Math.min(level, 2);
export const CASES = [
  { written: 'identifies', level: 4, text: "文章が3つすべてを明らかにしている。よいスキル。関係が明らか" },
  { written: 'missing', level: 4, text: "アイデアの欄がタイトルだけ。よいスキル。関係が明らか" },
  { written: 'identifies', level: 5, text: "文章が3つすべてを明らかにしている。高度なスキル。統合" },
  { written: 'unrelated', level: 3, text: "文章がほかの作品を述べている。中程度のスキル" },
  { written: 'identifies', level: 3, text: "文章が3つすべてを明らかにしている。中程度のスキル。関係が不明確" },
];
export const caseAt = s => { const c = cycle(s, 'rubric', CASES.length), k = CASES[c.k]; return { ...c, ...k, score: swScore(k.written, k.level), capped: swScore(k.written, k.level) < k.level }; };
export const WRITTEN_SHORT = { identifies: "3つすべてを明らかにしている", missing: "アイデアが欠けている", unrelated: 'unrelated' };
export const WRITTEN = { identifies: "素材、プロセス、アイデアを明らかにしている", missing: "3つすべてを明らかにしていない", unrelated: "作品とまったく関係がない" };

// ---------- 7.5 critique: four ways of looking (CED 1.A.4, 1.E.1, 3.B.1) ----------
export const STEPS = [
  { key: 'describe', name: "記述する", text: "そこにあるものを言う：構成要素を指し示し、並べる" },
  { key: 'analyze', name: "分析する", text: "構成要素がどう作用し合うか：何が何とつながっているか" },
  { key: 'interpret', name: "解釈する", text: "個人の経験と視点にもとづく理解" },
  { key: 'evaluate', name: "評価する", text: "証拠を使って、作品を特定の基準と比べる" },
];
export const CONTEXT = ['when', 'where', 'how', 'why', "誰によって"];    // a work was made, and viewed (CED 1.C.4)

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
export const photoStep = u => u < 0.26 ? "1つのランプ：遠い側が暗くなる" : u < 0.4 ? "45°の2つのランプ：均一な光" : u < 0.64 ? `${PHOTO.tilt}°傾けた：遠い縁が縮む（台形ゆがみ）` : u < 0.74 ? "再びレンズに対して正対" : "作品の縁に合わせてトリミング";
// what ced.txt lists as images that do not support success
export const BAD_IMAGES = ['unclear', "ピントが合っていない", "コントラストとディテールが不足している", 'distorted', "明るすぎる、または暗すぎる", 'incomplete', 'ambiguous', "気を散らす背景"];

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
