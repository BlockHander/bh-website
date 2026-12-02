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
      case 'four': return "el modelado agrega · el tallado quita\nel vaciado reemplaza · la construcción une";
      case 'add': return `modelado: ${M.addCount(M.U(s, 'add'))} de ${M.ADD.n} trozos presionados`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `tallado: ${n} de ${M.BLOCK_N} cubos quitados (${M.pc(n / M.BLOCK_N)})
la forma conserva ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "unido: ranura, lengüeta, traslape, clavija, pegamento, soldadura" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `rollo ${M.coilCount(M.U(s, 'coil'))} de ${M.COIL.n}`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
${M.POT.h} al hacerla → ${M.POT_FIRED.toFixed(1)} ya quemada (${M.pc(M.SHRINK)}, típico)`;
      case 'fiber': return `fila de trama ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} de ${M.WEAVE.rows} · ${M.WEAVE.warp} hilos de urdimbre`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} objetos encontrados, ensamblados` : `${M.FOUND.length} objetos encontrados`;
      case 'print': return `capa ${M.printLayer(M.U(s, 'print'))} de ${M.LAYERS}
capas de ${M.PRINT.layer} mm, ${M.PRINT.h} mm de alto`;
      case 'attr': return `inherente: el mismo · interpretado: ${M.attrW(M.U(s, 'attr')) > 0.5 ? "una escultura" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
