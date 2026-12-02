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
      case 'four': return "pemodelan menambah · ukiran membuang\ntuangan menggantikan · pembinaan menyambung";
      case 'add': return `pemodelan: ${M.addCount(M.U(s, 'add'))} daripada ${M.ADD.n} gumpalan ditekan`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `ukiran: ${n} daripada ${M.BLOCK_N} kubus dibuang (${M.pc(n / M.BLOCK_N)})
form mengekalkan ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "bersambung: lurah, lidah, tindih, pin, gam, kimpalan" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `gelung ${M.coilCount(M.U(s, 'coil'))} daripada ${M.COIL.n}`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
${M.POT.h} semasa dibuat → ${M.POT_FIRED.toFixed(1)} semasa dibakar (${M.pc(M.SHRINK)}, lazimnya)`;
      case 'fiber': return `baris pakan ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} daripada ${M.WEAVE.rows} · ${M.WEAVE.warp} benang loseng`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} objek terjumpa, dipasang` : `${M.FOUND.length} objek terjumpa`;
      case 'print': return `lapisan ${M.printLayer(M.U(s, 'print'))} daripada ${M.LAYERS}
lapisan ${M.PRINT.layer} mm, tinggi ${M.PRINT.h} mm`;
      case 'attr': return `sedia ada: sama · ditafsirkan: ${M.attrW(M.U(s, 'attr')) > 0.5 ? "sebuah arca" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
