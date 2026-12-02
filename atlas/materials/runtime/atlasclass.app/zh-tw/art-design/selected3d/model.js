// Selected Works and presenting: every number the pages quote and the figure draws. Requirements, character limits,
// rubric wording and the attestation are the College Board's own (AP Art and Design Course and Exam Description,
// effective Fall 2026, pp. 31–47 and the scoring guidelines); the deadline is the AP calendar's for 2027. The example
// work, its written fields and the rubric cases are hypothetical, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (0.5 - 0.5 * Math.cos(2 * Math.PI * c / p));
export const RUN = { shelf: 33, choose: 24, views: 16, photo: 16, fields: 20, twig: 16, synth: 15, rubric: 24, integrity: 16, submit: 20 };
export const STILL = { shelf: 29, choose: 19, views: 7, photo: 12, fields: 17.5, twig: 11, synth: 12, rubric: 13, integrity: 11, submit: 16.5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
const DEG = Math.PI / 180;

// ---------- the section: five works, two views each ----------
export const SW = { works: 5, views: 2, weight: 0.4 };
export const SI = { images: 15, weight: 0.6 };
export const IMAGES = SW.works * SW.views;                         // 10
export const pc = x => `${Math.round(100 * x)}%`;

// ---------- the opener: a camera takes each work's two views in turn ----------
// view 1 at a three-quarter angle, view 2 a quarter turn round: 90° apart
export const SHOT = { step: 5.5, a1: -35, a2: 55 };
export const SHOT_END = SHOT.step * SW.works;                      // 27.5 s, then all ten images hold
export const shotAt = s => {
  const c = clk(s, 'shelf') % RUN.shelf, k = Math.min(Math.floor(c / SHOT.step), SW.works), u = k < SW.works ? (c - k * SHOT.step) / SHOT.step : 0;
  // images taken so far: view 1 at 30% of a work's step, view 2 at 72%
  const taken = k * 2 + (k < SW.works ? (u >= 0.3) + (u >= 0.72) : 0);
  return { c, k, u, taken, out: smooth(RUN.shelf - 1.6, RUN.shelf, c) };
};
export const shotAz = u => SHOT.a1 + (SHOT.a2 - SHOT.a1) * smooth(0.36, 0.66, u);   // degrees, while on a work

// ---------- choosing the five: related, unrelated, or both ----------
// fam: 1 where the slot holds a work from one family (the same form, varied); si: slots also in the Sustained Investigation
export const SETS = [
  { key: 'related', name: "一組相關的作品", fam: [1, 1, 1, 1, 1], si: [0, 2, 4] },
  { key: 'unrelated', name: "無關的作品", fam: [0, 0, 0, 0, 0], si: [] },
  { key: 'both', name: "相關與無關的作品", fam: [1, 1, 1, 0, 0], si: [1] },
];
export const SET_RUN = RUN.choose / SETS.length;
export const setAt = s => { const c = clk(s, 'choose') % RUN.choose, k = Math.floor(c / SET_RUN); return { k, u: (c - k * SET_RUN) / SET_RUN }; };

// ---------- two views: how much of the side a second view shows ----------
// a face turned by d from the camera shows sin(d) of its true width (projection); view 1 square to the front
export const VIEW = { near: 15, far: 90 };
export const view2 = u => VIEW.near + (VIEW.far - VIEW.near) * smooth(0.2, 0.42, u) * (1 - smooth(0.7, 0.92, u));   // degrees
export const sideShare = d => Math.sin(d * DEG);

// ---------- photographing: background, framing, then the checks ----------
export const PHOTO = { work: 2.4, wide: 8, tight: 3.2 };            // the work's width and the frame's, in figure units
export const photoU = u => ({ clear: smooth(0.08, 0.3, u), frame: smooth(0.36, 0.58, u), check: smooth(0.62, 0.7, u), reset: smooth(0.9, 1, u) });
export const frameW = u => { const p = photoU(u); return PHOTO.wide + (PHOTO.tight - PHOTO.wide) * p.frame * (1 - p.reset); };
export const fill = u => PHOTO.work / frameW(u);
export const photoStep = u => u < 0.32 ? "素色背景：作品後面沒有任何東西與它競爭" : u < 0.6 ? "填滿取景框：整件作品，從邊到邊" : u < 0.9 ? "檢查光線、對焦與整體清晰度" : "下一件作品";

// ---------- the written fields for each work, with their limits (characters, including spaces) ----------
export const FIELDS = [
  { key: 'ideas', name: "想法在視覺上很明顯", max: 250 },
  { key: 'materials', name: "使用的媒材", max: 150 },
  { key: 'processes', name: "使用的過程", max: 250 },
  { key: 'tools', name: "Digital Tools", max: 200 },
  { key: 'citation', name: "Image Citation", max: 200 },
];
export const SI_PROCESSES = 350;                                   // the Sustained Investigation's processes field, for contrast
export const PER_WORK = FIELDS.reduce((a, f) => a + f.max, 0);     // 1050
export const ALL_WORKS = PER_WORK * SW.works;                      // 5250
// one hypothetical student's fields for one hypothetical work: a folded cardboard shelter
export const EXAMPLE = {
  ideas: "永遠做不完的庇護所：每一道摺都是別人可以加上去的一面牆，開放的一側讓觀者走進來。",
  materials: "用舊搬家紙箱裁下的瓦楞紙板、熱熔膠、石墨",
  processes: "劃線並摺疊紙板平面、盡可能不用膠水把它們嵌合在一起、在斜面底座上測試平衡、評圖後削去兩面牆以打開內部",
  tools: "向量繪圖軟體，用來規劃摺線；雷射切割機，用來劃出摺線",
  citation: "沒有使用任何既有的圖像或作品。",
};
export const LEN = Object.fromEntries(FIELDS.map(f => [f.key, EXAMPLE[f.key].length]));
export const FIELD_RUN = RUN.fields / (FIELDS.length + 1);        // one beat per field, and one to hold
export const fieldAt = s => { const c = clk(s, 'fields') % RUN.fields, k = Math.floor(c / FIELD_RUN); return { k, u: (c - k * FIELD_RUN) / FIELD_RUN }; };
export const typed = (s, i) => { const { k, u } = fieldAt(s); return k > FIELDS.length - 1 ? 1 - smooth(0.6, 1, u) : i < k ? 1 : i > k ? 0 : smooth(0.05, 0.8, u); };

// ---------- EK 3.A.3: the CED's burned twig ----------
export const TWIG = {
  plain: { materials: "紙上炭筆", processes: 'drawing' },
  specific: { materials: "撿來的紙上燒焦的小樹枝", processes: "採集、燒製、回收與寫生" },
};
export const twigU = u => ({ draw: smooth(0.04, 0.4, u), swap: smooth(0.46, 0.56, u), out: smooth(0.9, 1, u) });

// ---------- EK 2.C.1: unrelated, related, synthesized ----------
export const SYN = [
  { key: 'unrelated', name: 'unrelated', c: "很少或沒有", pts: '1–2' },
  { key: 'related', name: 'related', c: "明顯", pts: '3–4' },
  { key: 'synth', name: "已綜合", c: "明顯且展現綜合", pts: '5' },
];
export const synthU = u => ({ relate: smooth(0.22, 0.36, u), fuse: smooth(0.56, 0.7, u), out: smooth(0.9, 1, u) });
export const synStage = u => { const p = synthU(u); return p.out > 0.5 || p.relate < 0.5 ? 0 : p.fuse < 0.5 ? 1 : 2; };

// ---------- the Selected Works rubric (scored holistically, 1–5) ----------
export const RUBRIC = [
  { pt: 1, A: "書面佐證可能指認出材料、過程與想法。", B: "幾乎沒有或完全沒有 2-D/3-D/Drawing 技能的視覺佐證。", C: "媒材、過程與想法之間幾乎沒有視覺關聯的證據。", skill: "不存在或不清楚", rel: "很少或沒有" },
  { pt: 2, A: "書面佐證可能指認出材料、過程與想法。", B: "有 2-D/3-D/Drawing 基本技能的視覺佐證。", C: "媒材、過程與想法之間幾乎沒有視覺關聯的證據。", skill: "剛起步、未發展", rel: "很少或沒有" },
  { pt: 3, A: "書面佐證指認出材料、過程與想法。", B: "有 2-D/3-D/Drawing 中等技能的視覺佐證。", C: "材料、過程與想法之間的視覺關係明顯，但可能不清楚或呈現不一致。", skill: "足夠", rel: "明顯，但不清楚或呈現不一致" },
  { pt: 4, A: "書面佐證指認出材料、過程與想法。", B: "有 2-D/3-D/Drawing 良好技能的視覺佐證。", C: "媒材、過程與想法之間的視覺關聯很明顯。", skill: "熟練", rel: "明顯" },
  { pt: 5, A: "書面佐證指認出材料、過程與想法。", B: "有 2-D/3-D/Drawing 進階技能的視覺佐證。", C: "媒材、過程與想法之間的視覺關聯很明顯，並顯示出綜合。", skill: "高度發展", rel: "明顯且展現綜合" },
];
export const CAP = 2;                                              // both decision rules: at most score point 2
// three hypothetical portfolios: the column their visual evidence matches, and what their writing does
export const CASES = [
  { name: "文字指認出三者；技能與關係符合第 4 欄", level: 4, identifies: true, related: true },
  { name: "作品進階，但文字沒有指認出材料、過程與想法", level: 5, identifies: false, related: true },
  { name: "作品良好，但文字與作品完全無關", level: 4, identifies: true, related: false },
];
export const capped = c => !c.identifies || !c.related;
export const best = c => capped(c) ? Math.min(c.level, CAP) : c.level;   // the highest score point the case can reach
export const CASE_RUN = RUN.rubric / CASES.length;
export const caseAt = s => { const c = clk(s, 'rubric') % RUN.rubric, k = Math.floor(c / CASE_RUN); return { k, u: (c - k * CASE_RUN) / CASE_RUN }; };
export const climb = u => smooth(0.12, 0.62, u) * (1 - smooth(0.88, 1, u));   // 0 → 1: the marker climbing toward its level

// ---------- artistic integrity ----------
export const ATTEST = "我在此確認，這份作品集中所有作品都是我自己完成的，這些影像準確呈現了我的實際作品。";
export const LAYERS = 9, LAYERS0 = 3;                              // the transformed form, built up slice by slice from three
export const integU = u => ({ cite: smooth(0.04, 0.16, u), rise: (LAYERS0 + (LAYERS - LAYERS0) * smooth(0.2, 0.7, u) * (1 - smooth(0.9, 1, u))) / LAYERS, out: smooth(0.9, 1, u) });

// ---------- submitting ----------
export const SUBMIT = { site: 'digitalportfolio.collegeboard.org', opens: "八月", due: "2027 年 5 月 7 日", time: "ET 晚上 11:59" };
export const uploaded = u => Math.min(IMAGES, Math.floor(smooth(0.05, 0.8, u) * IMAGES + 1e-9)) * (u < 0.94);
