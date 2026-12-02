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
      case 'four': return "modelar acrescenta · entalhar retira\nfundir replica · construir une";
      case 'add': return `modelagem: ${M.addCount(M.U(s, 'add'))} de ${M.ADD.n} pedaços pressionados`;
      case 'carve': { const n = M.carvedNow(M.U(s, 'carve')); return `entalhe: ${n} de ${M.BLOCK_N} cubos retirados (${M.pc(n / M.BLOCK_N)})
a forma fica com ${M.KEPT}`; }
      case 'cast': return M.castStep(M.U(s, 'cast'));
      case 'joints': return M.jointW(M.U(s, 'joints')) > 0.5 ? "unido: encaixe de fenda, lingueta, sobreposição, pino, cola, solda" : 'apart';
      case 'armature': return M.armStep(M.U(s, 'armature'));
      case 'coil': return `cordão ${M.coilCount(M.U(s, 'coil'))} de ${M.COIL.n}`;
      case 'fire': return `${M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))].name}
${M.POT.h} ao ser feito → ${M.POT_FIRED.toFixed(1)} depois de queimado (${M.pc(M.SHRINK)}, típico)`;
      case 'fiber': return `fio da trama ${Math.min(M.rowsNow(M.U(s, 'fiber')) + 1, M.WEAVE.rows)} de ${M.WEAVE.rows} · ${M.WEAVE.warp} fios da urdidura`;
      case 'found': return M.foundW(M.U(s, 'found')) > 0.9 ? `${M.FOUND.length} objetos encontrados, montados` : `${M.FOUND.length} objetos encontrados`;
      case 'print': return `camada ${M.printLayer(M.U(s, 'print'))} de ${M.LAYERS}
camadas de ${M.PRINT.layer} mm, ${M.PRINT.h} mm de altura`;
      case 'attr': return `inerente: o mesmo · interpretado: ${M.attrW(M.U(s, 'attr')) > 0.5 ? "uma escultura" : 'lumber'}`;
      case 'synth': return M.SYN[M.synStage(M.U(s, 'synth'))].name.toLowerCase();
    }
    return '';
  },
});
