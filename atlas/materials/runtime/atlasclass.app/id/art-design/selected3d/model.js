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
  { key: 'related', name: "kelompok karya yang berkaitan", fam: [1, 1, 1, 1, 1], si: [0, 2, 4] },
  { key: 'unrelated', name: "karya yang tak berkaitan", fam: [0, 0, 0, 0, 0], si: [] },
  { key: 'both', name: "karya yang berkaitan dan tak berkaitan", fam: [1, 1, 1, 0, 0], si: [1] },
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
export const photoStep = u => u < 0.32 ? "latar polos: tak ada yang di belakang karya bersaing dengannya" : u < 0.6 ? "penuhi bingkai: seluruh karya, dari tepi ke tepi" : u < 0.9 ? "periksa pencahayaan, fokus, dan kejelasan keseluruhan" : "karya berikutnya";

// ---------- the written fields for each work, with their limits (characters, including spaces) ----------
export const FIELDS = [
  { key: 'ideas', name: "Gagasan terlihat secara visual", max: 250 },
  { key: 'materials', name: "Bahan yang dipakai", max: 150 },
  { key: 'processes', name: "Proses yang dipakai", max: 250 },
  { key: 'tools', name: "Digital Tools", max: 200 },
  { key: 'citation', name: "Image Citation", max: 200 },
];
export const SI_PROCESSES = 350;                                   // the Sustained Investigation's processes field, for contrast
export const PER_WORK = FIELDS.reduce((a, f) => a + f.max, 0);     // 1050
export const ALL_WORKS = PER_WORK * SW.works;                      // 5250
// one hypothetical student's fields for one hypothetical work: a folded cardboard shelter
export const EXAMPLE = {
  ideas: "Shelter that is never finished: every fold is a wall someone could add, and the open side lets the viewer in.",
  materials: "Corrugated cardboard cut from used moving boxes, hot glue, graphite",
  processes: "Scoring and folding cardboard planes, slotting them together without glue where possible, testing balance on a sloped base, cutting back two walls after critique to open the inside",
  tools: "Vector drawing software to plan the fold lines; a laser cutter to score them",
  citation: "No preexisting images or works were used.",
};
export const LEN = Object.fromEntries(FIELDS.map(f => [f.key, EXAMPLE[f.key].length]));
export const FIELD_RUN = RUN.fields / (FIELDS.length + 1);        // one beat per field, and one to hold
export const fieldAt = s => { const c = clk(s, 'fields') % RUN.fields, k = Math.floor(c / FIELD_RUN); return { k, u: (c - k * FIELD_RUN) / FIELD_RUN }; };
export const typed = (s, i) => { const { k, u } = fieldAt(s); return k > FIELDS.length - 1 ? 1 - smooth(0.6, 1, u) : i < k ? 1 : i > k ? 0 : smooth(0.05, 0.8, u); };

// ---------- EK 3.A.3: the CED's burned twig ----------
export const TWIG = {
  plain: { materials: "arang di atas kertas", processes: 'drawing' },
  specific: { materials: "ranting terbakar di atas kertas temuan", processes: "mencari, membakar, mendaur ulang, dan menggambar observasi" },
};
export const twigU = u => ({ draw: smooth(0.04, 0.4, u), swap: smooth(0.46, 0.56, u), out: smooth(0.9, 1, u) });

// ---------- EK 2.C.1: unrelated, related, synthesized ----------
export const SYN = [
  { key: 'unrelated', name: 'unrelated', c: "Sedikit atau tidak ada", pts: '1–2' },
  { key: 'related', name: 'related', c: "Terlihat", pts: '3–4' },
  { key: 'synth', name: "tersintesis", c: "Terlihat dan menunjukkan sintesis", pts: '5' },
];
export const synthU = u => ({ relate: smooth(0.22, 0.36, u), fuse: smooth(0.56, 0.7, u), out: smooth(0.9, 1, u) });
export const synStage = u => { const p = synthU(u); return p.out > 0.5 || p.relate < 0.5 ? 0 : p.fuse < 0.5 ? 1 : 2; };

// ---------- the Selected Works rubric (scored holistically, 1–5) ----------
export const RUBRIC = [
  { pt: 1, A: "Written evidence may identify materials, processes, and ideas.", B: "Little to no visual evidence of 2-D/3-D/Drawing skills.", C: "Sedikit atau tidak ada bukti hubungan visual di antara bahan, proses, dan gagasan.", skill: "Not present or unclear", rel: "Sedikit atau tidak ada" },
  { pt: 2, A: "Written evidence may identify materials, processes, and ideas.", B: "Visual evidence of rudimentary 2-D/3-D/Drawing skills.", C: "Sedikit atau tidak ada bukti hubungan visual di antara bahan, proses, dan gagasan.", skill: "Emerging and undeveloped", rel: "Sedikit atau tidak ada" },
  { pt: 3, A: "Written evidence identifies materials, processes, and ideas.", B: "Visual evidence of moderate 2-D/3-D/Drawing skills.", C: "Visual relationships among materials, processes, and ideas are evident but may be unclear or inconsistently demonstrated.", skill: "Adequate", rel: "Terlihat, tetapi tidak jelas atau tidak konsisten ditunjukkan" },
  { pt: 4, A: "Written evidence identifies materials, processes, and ideas.", B: "Visual evidence of good 2-D/3-D/Drawing skills.", C: "Hubungan visual di antara bahan, proses, dan gagasan terlihat jelas.", skill: "Proficient", rel: "Terlihat" },
  { pt: 5, A: "Written evidence identifies materials, processes, and ideas.", B: "Visual evidence of advanced 2-D/3-D/Drawing skills.", C: "Hubungan visual di antara bahan, proses, dan gagasan terlihat jelas dan menunjukkan sintesis.", skill: "Highly Developed", rel: "Terlihat dan menunjukkan sintesis" },
];
export const CAP = 2;                                              // both decision rules: at most score point 2
// three hypothetical portfolios: the column their visual evidence matches, and what their writing does
export const CASES = [
  { name: "tulisan mengenali ketiganya; keterampilan dan hubungan sesuai kolom 4", level: 4, identifies: true, related: true },
  { name: "karya tingkat lanjut, tetapi tulisan tidak mengenali bahan, proses, dan gagasan", level: 5, identifies: false, related: true },
  { name: "karya yang baik, tetapi tulisan sama sekali tak berkaitan dengan karya", level: 4, identifies: true, related: false },
];
export const capped = c => !c.identifies || !c.related;
export const best = c => capped(c) ? Math.min(c.level, CAP) : c.level;   // the highest score point the case can reach
export const CASE_RUN = RUN.rubric / CASES.length;
export const caseAt = s => { const c = clk(s, 'rubric') % RUN.rubric, k = Math.floor(c / CASE_RUN); return { k, u: (c - k * CASE_RUN) / CASE_RUN }; };
export const climb = u => smooth(0.12, 0.62, u) * (1 - smooth(0.88, 1, u));   // 0 → 1: the marker climbing toward its level

// ---------- artistic integrity ----------
export const ATTEST = "Dengan ini saya menyatakan bahwa semua karya dalam portofolio ini saya kerjakan sendiri dan bahwa gambar-gambar ini secara akurat mewakili karya saya yang sebenarnya.";
export const LAYERS = 9, LAYERS0 = 3;                              // the transformed form, built up slice by slice from three
export const integU = u => ({ cite: smooth(0.04, 0.16, u), rise: (LAYERS0 + (LAYERS - LAYERS0) * smooth(0.2, 0.7, u) * (1 - smooth(0.9, 1, u))) / LAYERS, out: smooth(0.9, 1, u) });

// ---------- submitting ----------
export const SUBMIT = { site: 'digitalportfolio.collegeboard.org', opens: "Agustus", due: "May 7, 2027", time: "11:59 PM ET" };
export const uploaded = u => Math.min(IMAGES, Math.floor(smooth(0.05, 0.8, u) * IMAGES + 1e-9)) * (u < 0.94);
