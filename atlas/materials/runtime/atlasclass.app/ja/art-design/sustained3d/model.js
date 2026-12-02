// The Sustained Investigation: every number the pages quote and the figure draws. Requirements, character limits,
// rubric rows, decision rules and section weights are the College Board's (AP Art and Design Course and Exam
// Description, effective Fall 2026, pp. 32–34, 37, 41–44, 47–48). The investigation in the figure (its 15 images,
// sizes, field entries, drafts, attempts) is a made-up example, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 30, fields: 16, practice: 20, experiment: 18, revise: 16, path: 30, writing: 16, rubric: 24, ai: 20 };
export const STILL = { wall: 26, fields: 11, practice: 17, experiment: 16.5, revise: 13, path: 22, writing: 12, rubric: 22.6, ai: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the portfolio (CED pp. 31–33, 37) ----------
export const SHARE = { si: 0.6, sw: 0.4 };
export const N_IMAGES = 15, SW_WORKS = 5, SW_VIEWS = 2;
export const PROMPT_MAX = 850;
// per-image fields: [name, limit in characters including spaces]; size has no character limit
export const FIELDS = [['Materials used', 150], ["使用したプロセス", 350], ["デジタルツール", 200], ["画像の出典", 200]];
export const SW_PROCESSES = 250;   // the Selected Works processes field, for comparison
export const DEADLINE = "May 7, 2027, 11:59 PM ET";

// ---------- the example investigation (hypothetical): 15 images, in the order submitted ----------
// kind: work (a finished or in-progress work), process (documentation), detail (a close-up); size h × w × d in inches
export const INQUIRY = "1枚の平らな紙を同じ単位に折り重ねると、重そうな柱が浮いて見えるのはなぜか。";
export const PLAN = [
  { kind: 'process', what: "コピー用紙での折りの試作" },
  { kind: 'work', what: "最初に折った柱", size: [12, 4, 4] },
  { kind: 'process', what: "コインでの荷重テスト" },
  { kind: 'work', what: "ブリストルボードの柱、折り目は2倍", size: [18, 5, 5] },
  { kind: 'detail', what: "折り目のクローズアップ" },
  { kind: 'work', what: "ひねった層", size: [20, 6, 6] },
  { kind: 'process', what: "傾く柱のスケッチ" },
  { kind: 'work', what: "針金に立てた傾く柱", size: [22, 9, 7] },
  { kind: 'work', what: "傾きを直して釣り合わせる", size: [24, 9, 7] },
  { kind: 'process', what: "レーザーで罫を入れた試作シート" },
  { kind: 'work', what: "レーザーで罫を入れた柱", size: [26, 8, 8] },
  { kind: 'detail', what: "柱と土台が出会う部分" },
  { kind: 'work', what: "2本の柱、片方は浮いている", size: [28, 16, 8] },
  { kind: 'work', what: "1本の針金から吊るした柱", size: [30, 8, 8] },
  { kind: 'work', what: "最終的なインスタレーション", size: [36, 20, 12] },
];
export const COUNT = { work: PLAN.filter(p => p.kind === 'work').length, process: PLAN.filter(p => p.kind === 'process').length, detail: PLAN.filter(p => p.kind === 'detail').length };
export const sizeStr = p => p.size ? `${p.size.join(' × ')} in` : 'N/A';
// how far along the investigation each image is (0 → 1): the folded form in it grows, twists and lifts
export const stageOf = i => i / (N_IMAGES - 1);
export const formAt = st => ({ layers: Math.round(4 + 8 * st), twist: 60 * st, lift: smooth(0.6, 1, st) });

// the opener and summary: the first WALL0 images are always up; the rest go up one at a time, joined by the inquiry,
// and slip away at the end of the run, so a still from any moment shows the wall partly filled
export const WALL0 = 8;
export const wallG = u => smooth(0.03, 0.7, u) * (N_IMAGES - WALL0 + 0.999);
export const wallCount = u => Math.min(N_IMAGES, WALL0 + Math.floor(wallG(u)));

// ---------- the per-image fields, filled for one image (hypothetical: image 11) ----------
export const EX_I = 10;
export const EXAMPLE = {
  'Materials used': "ブリストルボード、PVA接着剤、鋼の針金、合板の土台",
  'Processes used': "同じ形の部品40個にレーザーで罫を入れ、罫に沿って1つずつ手で折り、10層に接着して、各層を下の層から6°ずつ回転させた。柱を1本の針金で吊るし、土台が台座から1 inあくようにした。",
  'Digital Tools': "折り線に罫を入れるレーザーカッター、部品を描くベクター描画ソフト",
  'Image Citation': "既存の出典資料は使っていない",
};
// keyed by FIELDS' names (in field order), not EXAMPLE's keys: on a translated page the names are translated, the keys are not
export const EX_LEN = Object.fromEntries(FIELDS.map(([n], i) => [n, Object.values(EXAMPLE)[i].length]));
export const fieldsU = u => smooth(0.08, 0.6, u) * (1 - smooth(0.9, 1, u));

// ---------- 2.B.1 practice: the same coil vessel made five times (hypothetical wobble, mm) ----------
export const WOB = [6, 4.5, 3, 2, 1.5];
export const COILS = 8;
export const pracAt = u => { const v = smooth(0.02, 0.88, u) * WOB.length * 0.9999; const k = Math.floor(v); return { k, coils: Math.min(COILS, Math.floor((v - k) * 1.25 * COILS + 1)) }; };

// ---------- 2.B.2 experimentation: three 'what if' tests on one form ----------
export const TESTS = [
  { key: 'layer', q: "もし層に切ったらどうなるか。" },
  { key: 'void', q: "もし空洞が貫通したらどうなるか。" },
  { key: 'twist', q: "もし各層を回したらどうなるか。", deg: 45 },
];
export const TEST_RUN = RUN.experiment / TESTS.length;
export const testAt = s => { const c = clk(s, 'experiment') % RUN.experiment, k = Math.floor(c / TEST_RUN); return { k, u: (c - k * TEST_RUN) / TEST_RUN }; };

// ---------- 2.B.3 revision: three quick changes, a stop to evaluate, then one substantial change ----------
export const QUICK = 0.12;   // each spontaneous change closes this much of the gap (hypothetical)
export const reviseP = u => {
  const q = [0.08, 0.17, 0.26].reduce((a, t) => a + QUICK * smooth(t, t + 0.05, u), 0);
  return { p: q + (1 - 3 * QUICK) * smooth(0.5, 0.74, u), back: smooth(0.88, 1, u) };
};
export const reviseStep = u => u < 0.33 ? "自発的:作業中の素早い変更" : u < 0.5 ? "立ち止まって評価する" : u < 0.76 ? "計画的:大きな変更" : u < 0.88 ? "現状と望ましい状態を一致させる" : "最初からやり直す";
export const gapOf = u => { const r = reviseP(u); return Math.max(0, 1 - r.p * (1 - r.back)); };

// ---------- the 15 images in the studio: a cursor walks the sequence ----------
export const pathAt = u => Math.min(N_IMAGES - 1, Math.floor(smooth(0.02, 0.9, u) * N_IMAGES * 0.9999));

// ---------- the two writing prompts (hypothetical drafts, in characters including spaces) ----------
export const DRAFTS = [{ draft: 912, final: 838 }, { draft: 1004, final: 846 }];
export const CELL = 50;   // one block of the meter = 50 characters; 850 = 17 blocks
export const writeAt = u => ({ fill: smooth(0.05, 0.45, u), cut: smooth(0.55, 0.75, u), out: smooth(0.92, 1, u) });
export const charsAt = (d, u) => { const w = writeAt(u); return Math.round((d.draft * w.fill - (d.draft - d.final) * w.cut) * (1 - w.out)); };

// ---------- the Sustained Investigation rubric (CED pp. 42–44), each row 1–3, with its decision rules ----------
// gates in order: the first 'no' awards that gate's score; through every gate, 3.
export const ROWS = [
  { key: 'A', name: "問い", tag: 'inquiry', weight: 0.2, skills: "2.A と 3.A", gates: [
    { q: "文章による証拠は、発見と探索を述べて問いを明らかにしていますか。", no: 1, short: 'inquiry?' },
    { q: "視覚的な証拠は、問いの探索を示していますか。", no: 1, short: 'explored?' },
    { q: "問いは、持続的探究の発展を導いていますか。", no: 2, short: 'guides?' }] },
  { key: 'B', name: "練習、実験、修正", tag: 'P·E·R', weight: 0.3, skills: "2.B と 3.B", gates: [
    { q: "練習、実験、見直しの視覚的な証拠はありますか。そして、練習、実験、見直しの視覚的な証拠は持続的探究と関係していますか。", no: 1, short: "視覚的に関係している?" },
    { q: "練習、実験、見直しの文章による証拠は、持続的探究と関係していますか。", no: 1, short: "文章で関係している?" },
    { q: "練習、実験、見直しの視覚的な証拠は、持続的探究の発展を示していますか。そして、文章による証拠は、持続的探究が練習、実験、見直しを通してどのように発展したかを述べていますか。", no: 2, short: 'develops?' }] },
  { key: 'C', name: "素材、プロセス、アイデア", tag: 'synthesis', weight: 0.3, skills: '2.C', gates: [
    { q: "素材、プロセス、アイデアの間の視覚的な関係の証拠はありますか。", no: 1, short: 'relationships?' },
    { q: "素材、プロセス、アイデアの間の視覚的な関係は、統合を示していますか。", no: 2, short: 'synthesis?' }] },
  { key: 'D', name: "3-Dの技能", tag: "3-Dの技能", weight: 0.2, skills: '2.D', gates: [
    { q: "視覚的な証拠に、よい（熟達した）スキルの作品がいくつか含まれていますか。", no: 1, short: "優れた作品がある?" },
    { q: "視覚的な証拠に、高度な（十分に発達した）スキルの作品がいくつか含まれていますか。", no: 2, short: "高度な作品がある?" },
    { q: "すべての作品を通して、視覚的な証拠によい水準から高度な水準までの幅のスキルが含まれていますか。", no: 2, short: 'range?' }] },
];
export const score = (row, yes) => { for (let i = 0; i < row.gates.length; i++) if (!yes[i]) return row.gates[i].no; return 3; };
// the figure's three made-up portfolios per row, one ending in each score (true = 'yes' at that gate)
export const CASES = { A: [[false], [true, true, false], [true, true, true]], B: [[true, false], [true, true, false], [true, true, true]], C: [[false], [true, false], [true, true]], D: [[false], [true, true, false], [true, true, true]] };
export const CASE_RUN = RUN.rubric / 3;
export const rubAt = s => { const c = clk(s, 'rubric') % RUN.rubric, k = Math.floor(c / CASE_RUN); return { k, u: (c - k * CASE_RUN) / CASE_RUN }; };
// where the token is in a case: gate index reached (fractional), whether it has dropped, the score
export const tokenAt = (row, k, u) => {
  const yes = CASES[row.key][k], f = yes.indexOf(false), stop = f < 0 ? row.gates.length : f;   // the gate it fails at, or past the last
  return { x: smooth(0.05, 0.5, u) * stop, stop, sc: score(row, yes), drop: smooth(0.62, 0.78, u), out: smooth(0.9, 1, u) };
};

// ---------- authorship and AI (CED pp. 39–41, 48) ----------
export const STAGES = ['research', 'ideation', 'practice', 'experimentation', 'revision'];
export const AI_RUN = RUN.ai / (STAGES.length + 1);   // one visit per stage, then the final work
export const aiAt = s => { const c = clk(s, 'ai') % RUN.ai, k = Math.floor(c / AI_RUN); return { k, u: (c - k * AI_RUN) / AI_RUN }; };
export const PRACTICE = {};   // the paid questions are in problems/sustained3d.mjs
