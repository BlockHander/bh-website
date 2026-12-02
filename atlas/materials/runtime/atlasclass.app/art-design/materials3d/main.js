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
      case 'four': return 'modeling adds · carving removes\ncasting replaces · construction joins';
      case 'add': return `modeling: ${M.addCount(M.U(s, 'add'))} of ${M.ADD.n} lumps pressed on`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `carving: ${n} of ${M.BLOCK_N} cubes removed (${M.pc(n / M.BLOCK_N)})\nthe form keeps ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? 'joined: slot, tab, lap, pin, glue, weld' : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `coil ${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}\n${M.POT.h} in made → ${M.POT_FIRED.toFixed(1)} in fired (${M.pc(M.SHRINK)}, typical)`;
      case 'fiber': return `weft row ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} of ${M.WEAVE.rows} · ${M.WEAVE.warp} warp threads`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} found objects, assembled` : `${M.FOUND.length} found objects`;
      case 'print': return `layer ${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}\n${M.PRINT.layer} mm layers, ${M.PRINT.h} mm tall`;
      case 'attr': return `inherent: the same · interpreted: ${M.attrW(M.U(s, 'attr')) > 0.5 ? 'a sculpture' : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
