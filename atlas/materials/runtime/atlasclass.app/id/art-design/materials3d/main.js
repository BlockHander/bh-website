// Chapter 3: materials and processes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'four': return "memodel menambah · memahat mengurangi\nmengecor menggantikan · merakit menyambung";
      case 'add': return `memodel: ${M.addCount(M.U(s, 'add'))} dari ${M.ADD.n} gumpalan ditekan`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `memahat: ${n} dari ${M.BLOCK_N} kubus dibuang (${M.pc(n / M.BLOCK_N)})
wujud menyisakan ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "disambung: ceruk, lidah, tumpang, pasak, lem, las" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `lilitan ${M.coilCount(M.U(s, 'coil'))} dari ${M.COIL.n}`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
${M.POT.h} saat dibuat → ${M.POT_FIRED.toFixed(1)} setelah dibakar (${M.pc(M.SHRINK)}, umumnya)`;
      case 'fiber': return `baris pakan ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} dari ${M.WEAVE.rows} · ${M.WEAVE.warp} benang lungsin`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} benda temuan, dirangkai` : `${M.FOUND.length} benda temuan`;
      case 'print': return `lapisan ${M.printLayer(M.U(s, 'print'))} dari ${M.LAYERS}
lapisan ${M.PRINT.layer} mm, tinggi ${M.PRINT.h} mm`;
      case 'attr': return `bawaan: sama · tafsiran: ${M.attrW(M.U(s, 'attr')) > 0.5 ? "sebuah patung" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
