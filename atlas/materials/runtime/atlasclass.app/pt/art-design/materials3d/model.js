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
  materials: "Materials are physical substances that artists and designers use to make works of art and design.",
  processes: "Processes are physical and conceptual activities including applications involved with making works of art and design.",
  ideas: "Ideas are concepts used to make works of art and design.",
};
// the four families of process the opener sets side by side
export const FAMILIES = [
  { key: 'add', name: "Modelagem", verb: 'adds', what: "o material é acrescentado" },
  { key: 'carve', name: "Entalhe", verb: 'removes', what: "o material é retirado" },
  { key: 'cast', name: "Conversão de tipo (casting)", verb: 'replaces', what: "o oco de um molde é preenchido" },
  { key: 'joints', name: "Construção", verb: 'joins', what: "partes separadas são montadas" },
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
  { at: 0, text: "o original: um positivo, modelado em argila" },
  { at: 0.12, text: "as metades do molde se formam em volta dele: o negativo" },
  { at: 0.26, text: "o molde se abre; o original sai" },
  { at: 0.42, text: "o molde se fecha sobre o seu oco vazio" },
  { at: 0.5, text: "vazamento: o material líquido preenche o oco" },
  { at: 0.64, text: "ele endurece; o molde se abre" },
  { at: 0.72, text: "a peça fundida: uma cópia do positivo em outro material" },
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
  { key: 'slot', name: "Fenda", holds: "a forma das próprias partes: duas fendas se encaixam", apart: true },
  { key: 'tab', name: "Lingueta", holds: "uma língua passada por uma fenda e dobrada", apart: true },
  { key: 'lap', name: "Sobreposição", holds: "uma sobreposição, fixada com cola, pinos ou parafusos", apart: null },
  { key: 'pin', name: "Pino", holds: "um cavilha ou rebite atravessando as duas partes", apart: true },
  { key: 'glue', name: "Cola", holds: "uma camada de adesivo entre as faces", apart: false },
  { key: 'weld', name: "Solda", holds: "o próprio metal, derretido e fundido na junção", apart: false },
];
export const jointW = u => smooth(0.08, 0.42, u) * (1 - smooth(0.84, 0.98, u));   // 0 apart → 1 joined

// ---------- armature: a wire skeleton, then clay over it ----------
export const ARM = { lumps: 60 };
// the wire stays up all loop; the clay never drops below a third, so any moment shows the armature carrying mass
export const armU = u => ({ wire: 1, clay: 0.3 + 0.7 * smooth(0.06, 0.66, u) * (1 - smooth(0.84, 1, u)), out: 0 });
export const armStep = u => armU(u).clay > 0.97 ? "a massa que o arame sustenta" : "argila pressionada sobre a armação de arame";

// ---------- ceramics: a coil pot, smoothed ----------
export const COIL = { n: 9, r: [1.5, 1.85, 2.1, 2.2, 2.1, 1.9, 1.65, 1.5, 1.55], t: 0.28 };   // each coil's radius (figure units) and thickness
export const coilCount = u => u > 0.95 ? 0 : Math.min(COIL.n, Math.floor(smooth(0.04, 0.6, u) * (COIL.n + 0.999)));
export const coilSmooth = u => smooth(0.64, 0.8, u);                   // the coils blend into one wall
export const coilOut = u => smooth(0.88, 0.95, u);
export const HAND = [
  { key: 'pinch', name: "Beliscado", how: "uma bola de argila aberta e afinada entre o polegar e os dedos" },
  { key: 'coil', name: "Acordelado", how: "cordões de argila empilhados e unidos numa parede" },
  { key: 'slab', name: "Placa", how: "argila aberta em placa, cortada e unida pelas bordas" },
  { key: 'wheel', name: "Roda", how: "argila centralizada e modelada num torno giratório" },
];

// ---------- ceramics: drying and firing, and shrinkage ----------
// SHRINK: total linear shrinkage from wet clay to the final firing. A typical value for a stoneware body; clay suppliers
// list each body's own figure, and it varies with the clay and how hot it is fired.
export const SHRINK = 0.12;
export const FIRE_STAGES = [
  { key: 'wet', name: "Argila úmida", what: "recém-feita: macia, trabalhável, tamanho total" },
  { key: 'green', name: "Cru", what: "seco, sem queima: frágil; a retração da secagem já terminou" },
  { key: 'bisque', name: "Biscoito", what: "primeira queima: duro, permanente, ainda poroso para o esmalte" },
  { key: 'glaze', name: "Queima de esmalte", what: "o esmalte derrete numa camada vítrea; a argila chega ao tamanho final" },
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
  { key: 'crate', name: "Uma ripa de caixote" }, { key: 'can', name: "Uma lata" }, { key: 'ring', name: "Um anel de borracha" },
  { key: 'funnel', name: "Um funil" }, { key: 'ball', name: "Uma bola" }, { key: 'plate', name: "Uma tampa plana" }, { key: 'pipe', name: "Um pedaço de cano" },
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
export const attrPlace = u => attrW(u) > 0.5 ? "num pedestal, com uma etiqueta" : "numa pilha de madeira";

// ---------- 2.C.1 unrelated, related, synthesized ----------
export const SYN = [
  { key: 'unrelated', name: "Sem relação", text: "visualmente sem relação ou desconectado numa obra" },
  { key: 'related', name: "Com relação", text: "relacionado ou conectado" },
  { key: 'synth', name: "Sintetizado", text: "evidência visual de integração ou fusão" },
];
export const synU = u => ({ link: smooth(0.28, 0.4, u) * (1 - smooth(0.88, 0.96, u)), merge: smooth(0.56, 0.72, u) * (1 - smooth(0.84, 0.94, u)) });
export const synStage = u => { const p = synU(u); return p.merge > 0.5 ? 2 : p.link > 0.5 ? 1 : 0; };
// Selected Works rubric, criterion C, at each score point
export const RUBRIC_C = ["Pouca ou nenhuma", "Pouca ou nenhuma", "Evidente, mas pouco clara ou demonstrada de modo irregular", "Evidente", "Evidente e demonstra síntese"];

// ---------- the written fields (characters, including spaces) ----------
export const SW = { ideas: 250, materials: 150, processes: 250, digital: 200, citation: 200 };
export const SI = { materials: 150, processes: 350, digital: 200, citation: 200 };
export { pc };
