// Materials and processes: every number the pages quote and the figure draws. The CED's definitions and field limits
// are quoted from the AP Art and Design CED (effective Fall 2026). The forms (the carved block, the modeled mound, the
// pot, the print) are invented; ceramic shrinkage and print layer height are typical values, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { add: 16, carve: 18, cast: 20, joints: 12, armature: 16, coil: 18, fire: 16, fiber: 20, found: 16, print: 20, attr: 16, synth: 18 };
export const STILL = { add: 11, carve: 12.6, cast: 13.6, joints: 6, armature: 12, coil: 11.5, fire: 13.5, fiber: 15, found: 11, print: 15, attr: 6, synth: 15 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
const pc = x => `${Math.round(100 * x)}%`;

// ---------- 3.A.1 the three components ----------
export const EK = {
  materials: "素材とは、芸術作品やデザイン作品をつくるために芸術家やデザイナーが使う物質のことです。",
  processes: "工程とは、芸術作品やデザイン作品をつくる際の、手法を含む実際の活動と概念的な活動のことです。",
  ideas: "アイデアとは、芸術作品やデザイン作品をつくるために使う概念のことです。",
};
// the four families of process the opener sets side by side
export const FAMILIES = [
  { key: 'add', name: "塑造", verb: 'adds', what: "素材を盛り上げる" },
  { key: 'carve', name: "カービング", verb: 'removes', what: "素材を取り除く" },
  { key: 'cast', name: "キャスト", verb: 'replaces', what: "型のくぼみを満たす" },
  { key: 'joints', name: "構成", verb: 'joins', what: "別々の部品を組み立てる" },
];

// ---------- additive: lumps pressed on one at a time ----------
export const ADD = { n: 26, base: 9 };   // the first ring of 9 stays down all loop
export const addCount = u => u > 0.95 ? ADD.base : Math.min(ADD.n, ADD.base + Math.floor(smooth(0.04, 0.8, u) * (ADD.n - ADD.base + 0.999)));
export const addOut = u => 1 - smooth(0.86, 0.94, u);

// ---------- subtractive: a block of 6 × 8 × 6 cubes; the form is what is kept ----------
// each layer keeps the cubes within a radius of the vertical axis: 0.8 keeps 4, 1.6 keeps 12, 2.2 keeps 16, 2.6 keeps 24
export const CARVE = { nx: 6, ny: 8, nz: 6, keepR: [2.2, 1.6, 2.2, 2.6, 2.2, 0.8, 1.6, 0.8] };
export const CELLS = (() => {
  const out = [];
  for (let j = 0; j < CARVE.ny; j++) for (let i = 0; i < CARVE.nx; i++) for (let k = 0; k < CARVE.nz; k++) {
    const x = i - (CARVE.nx - 1) / 2, z = k - (CARVE.nz - 1) / 2, d = Math.hypot(x, z) - CARVE.keepR[j];
    out.push({ x, y: j + 0.5, z, keep: d <= 0, d });
  }
  // the carver works from the outside in: the cubes farthest outside the form go first
  const gone = out.filter(c => !c.keep).sort((a, b) => b.d - a.d || b.y - a.y);
  gone.forEach((c, r) => { c.rank = r; });
  return out;
})();
export const BLOCK_N = CARVE.nx * CARVE.ny * CARVE.nz;                  // 288
export const KEPT = CELLS.filter(c => c.keep).length;                     // 104
export const REMOVED = BLOCK_N - KEPT;                                    // 184
export const REMOVED_SHARE = REMOVED / BLOCK_N;
export const carveP = u => smooth(0.05, 0.72, u);                       // 0 → 1: share of the removals made
export const carveBack = u => smooth(0.88, 0.98, u);                    // a new block for the next loop
export const carvedNow = u => u > 0.88 ? 0 : Math.min(REMOVED, Math.floor(carveP(u) * REMOVED));

// ---------- casting: a positive, a two-part mold (the negative), a pour, a cast ----------
export const CAST_STEPS = [
  { at: 0, text: "原型: 粘土で塑造した陽型" },
  { at: 0.12, text: "型の両半分が原型を囲んでできる: 陰型" },
  { at: 0.26, text: "型が開き、原型が取り出される" },
  { at: 0.42, text: "型が空のくぼみを閉じる" },
  { at: 0.5, text: "流し込み: 液状の素材がくぼみを満たす" },
  { at: 0.64, text: "固まったら型を開く" },
  { at: 0.72, text: "鋳造した像: 新しい素材でできた陽型の複製" },
];
export const castStep = u => CAST_STEPS.filter(s => u >= s.at).pop().text;
export const castU = u => ({
  orig: smooth(0, 0.08, u) * (1 - smooth(0.9, 1, u)), lift: smooth(0.32, 0.42, u),
  close: smooth(0.12, 0.22, u) * (1 - smooth(0.26, 0.32, u)) + smooth(0.42, 0.48, u) * (1 - smooth(0.64, 0.72, u)),
  pour: smooth(0.5, 0.62, u), slide: smooth(0.74, 0.84, u), out: smooth(0.9, 1, u),
});

// ---------- construction: six ways to join two parts ----------
// holds: what keeps it together; apart: can it be taken apart without breaking (null: depends on how the lap is fixed)
export const JOINTS = [
  { key: 'slot', name: "投票口", holds: "部品自身の形: 2つの切れ込みがかみ合う", apart: true },
  { key: 'tab', name: "ツメ", holds: "切れ込みに通して折り返した舌状の部分", apart: true },
  { key: 'lap', name: "重ね", holds: "重ねて、接着剤・ピン・ネジで留める", apart: null },
  { key: 'pin', name: "ピン", holds: "両方の部品を貫く丸棒やリベット", apart: true },
  { key: 'glue', name: "接着", holds: "面と面の間の接着剤の層", apart: false },
  { key: 'weld', name: "溶接", holds: "金属そのものを溶かして継ぎ目で融合させる", apart: false },
];
export const jointW = u => smooth(0.08, 0.42, u) * (1 - smooth(0.84, 0.98, u));   // 0 apart → 1 joined

// ---------- armature: a wire skeleton, then clay over it ----------
export const ARM = { lumps: 60 };
// the wire stays up all loop; the clay never drops below a third, so any moment shows the armature carrying mass
export const armU = u => ({ wire: 1, clay: 0.3 + 0.7 * smooth(0.06, 0.66, u) * (1 - smooth(0.84, 1, u)), out: 0 });
export const armStep = u => armU(u).clay > 0.97 ? "針金が支える量塊" : "針金の芯材に押し付けた粘土";

// ---------- ceramics: a coil pot, smoothed ----------
export const COIL = { n: 9, r: [1.5, 1.85, 2.1, 2.2, 2.1, 1.9, 1.65, 1.5, 1.55], t: 0.28 };   // each coil's radius (figure units) and thickness
export const coilCount = u => u > 0.95 ? 0 : Math.min(COIL.n, Math.floor(smooth(0.04, 0.6, u) * (COIL.n + 0.999)));
export const coilSmooth = u => smooth(0.64, 0.8, u);                   // the coils blend into one wall
export const coilOut = u => smooth(0.88, 0.95, u);
export const HAND = [
  { key: 'pinch', name: "つまみ", how: "粘土の玉を親指と指先で開いて薄くのばす" },
  { key: 'coil', name: "紐づくり", how: "粘土のひもを積んでつなぎ、壁にする" },
  { key: 'slab', name: "板", how: "粘土を平らにのばし、切って縁でつなぐ" },
  { key: 'wheel', name: "車輪", how: "粘土を中心に据え、回転するろくろで挽く" },
];

// ---------- ceramics: drying and firing, and shrinkage ----------
// SHRINK: total linear shrinkage from wet clay to the final firing. A typical value for a stoneware body; clay suppliers
// list each body's own figure, and it varies with the clay and how hot it is fired.
export const SHRINK = 0.12;
export const FIRE_STAGES = [
  { key: 'wet', name: "湿った粘土", what: "できたて: やわらかく、扱いやすく、元の大きさ" },
  { key: 'green', name: "生地(グリーンウェア)", what: "乾燥し未焼成: もろい。乾燥による収縮は終わっている" },
  { key: 'bisque', name: "素焼き", what: "最初の焼成: 硬く、変わらず、釉薬をかけられるよう多孔質のまま" },
  { key: 'glaze', name: "釉薬焼成", what: "釉薬が溶けてガラス質の層になり、粘土は最終的な大きさになる" },
];
export const POT = { h: 10 };                                  // inches, as made
export const LIN = 1 - SHRINK;                                 // 0.88: every length after firing
export const POT_FIRED = POT.h * LIN;                          // 8.8 in
export const VOL = LIN ** 3;                                   // 0.681: volume scales as the cube
export const VOL_LOSS = 1 - VOL;                               // 31.9%
export const TARGET = 9;                                       // inches wanted after firing
export const MAKE_AT = TARGET / LIN;                           // 10.23 in, made wet
// one pot through the four stages; its scale eases from 1 to LIN (drying first, then firing)
export const fireStage = u => Math.min(3, Math.floor(smooth(0.04, 0.84, u) * 4));
export const fireScale = u => 1 - SHRINK * (0.6 * smooth(0.12, 0.3, u) + 0.4 * smooth(0.42, 0.78, u)) * (1 - smooth(0.9, 1, u));

// ---------- fiber: weaving, weft over and under the warp ----------
export const WEAVE = { warp: 9, rows: 10 };
export const rowsNow = u => u > 0.95 ? 0 : Math.min(WEAVE.rows, Math.floor(smooth(0.04, 0.78, u) * (WEAVE.rows + 0.999)));
export const weaveOut = u => smooth(0.86, 0.94, u);
export const rowP = u => frac(smooth(0.04, 0.78, u) * (WEAVE.rows + 0.999));   // how far the current row has gone across

// ---------- found objects and assemblage ----------
export const FOUND = [
  { key: 'crate', name: "木箱の板" }, { key: 'can', name: "ブリキ缶" }, { key: 'ring', name: "ゴムの輪" },
  { key: 'funnel', name: "漏斗" }, { key: 'ball', name: "ボール" }, { key: 'plate', name: "平らなふた" }, { key: 'pipe', name: "パイプの切れ端" },
];
export const foundW = u => smooth(0.06, 0.66, u) * (1 - smooth(0.86, 0.98, u));

// ---------- digital fabrication: a 3-D print, layer by layer ----------
export const PRINT = { h: 60, layer: 0.2, fine: 0.1, drawn: 30, base: 6 };   // base: drawn slices already printed when the loop starts   // mm; 0.2 mm is a common default layer height
export const LAYERS = Math.round(PRINT.h / PRINT.layer);           // 300
export const LAYERS_FINE = Math.round(PRINT.h / PRINT.fine);       // 600
export const PER_DRAWN = LAYERS / PRINT.drawn;                     // each drawn slice stands for 10 layers
export const printP = u => (PRINT.base + (PRINT.drawn - PRINT.base) * smooth(0.03, 0.82, u)) / PRINT.drawn;
export const printOut = u => smooth(0.88, 0.97, u);
export const printLayer = u => Math.min(LAYERS, Math.floor(printP(u) * LAYERS));

// ---------- 1.F.1 inherent and interpreted ----------
export const INHERENT = ['weight', 'hardness', 'grain', 'color', 'weathering'];
export const attrW = u => smooth(0.1, 0.4, u) * (1 - smooth(0.6, 0.9, u));      // 0 on the pile → 1 on the plinth
export const attrPlace = u => attrW(u) > 0.5 ? "台座の上に、ラベルカードつき" : "積まれた角材の中";

// ---------- 2.C.1 unrelated, related, synthesized ----------
export const SYN = [
  { key: 'unrelated', name: "関連なし", text: "作品の中で視覚的に関連がない、またはつながっていない" },
  { key: 'related', name: "関連あり", text: "関連している、またはつながっている" },
  { key: 'synth', name: "統合されている", text: "一体化や融合の視覚的な証拠がある" },
];
export const synU = u => ({ link: smooth(0.28, 0.4, u) * (1 - smooth(0.88, 0.96, u)), merge: smooth(0.56, 0.72, u) * (1 - smooth(0.84, 0.94, u)) });
export const synStage = u => { const p = synU(u); return p.merge > 0.5 ? 2 : p.link > 0.5 ? 1 : 0; };
// Selected Works rubric, criterion C, at each score point
export const RUBRIC_C = ["ほとんど、またはまったくない", "ほとんど、またはまったくない", "見られるが、不明確、または一貫して示されていない", "見られる", "見られ、統合を示している"];

// ---------- the written fields (characters, including spaces) ----------
export const SW = { ideas: 250, materials: 150, processes: 250, digital: 200, citation: 200 };
export const SI = { materials: 150, processes: 350, digital: 200, citation: 200 };
export { pc };
