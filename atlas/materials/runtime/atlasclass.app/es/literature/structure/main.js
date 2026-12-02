// Chapter 3: plot and structure, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['reveal', 'irony'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `escena ${k} de ${M.OED.length}: ${M.OED[k - 1].name}
${k > M.CLIMAX ? "después del clímax: la tensión cae" : "la tensión sube"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `suceso ${k + 1} de ${M.NECK.length}: ${M.NECK[k].name}
cada uno causado por el anterior`; }
      case 'expo': return `${M.HOUR.paras.length} párrafos
sembrado en 1, cobrado en ${M.HOUR.end + 1}`;
      case 'conflict': return "externo: los hombres contra las mujeres\ninterno: la ley contra la compasión";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "orden en la página: I, II, III\nla Parte II es un flashback" : "orden en la historia: II, I, III\nIII ocurre en un instante";
      case 'pace': return `${n0(M.OWL[2].words)} de ${n0(M.OWL_WORDS)} palabras
para el instante de la caída`;
      case 'doors': return "dos puertas; una se abre\nel cuento termina antes de que veamos";
      case 'fold': return "versos 1–8: desesperación\nverso 9, “Yet”: versos 9–14, alegría";
      case 'contrast': return `antítesis: ${M.TWO.length} pares equilibrados
paradoja: “${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `${M.S130.length} comparaciones que pierde
luego “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `verso ${r.line + 1}: termina en “${M.stopOf(M.FROST[r.line])}”
${M.FROST.filter(M.FULL).length} puntos finales en ${M.FROST.length} versos`; }
      case 'sonnet': return `cerrado: ${M.SON73.length} versos, 4 + 4 + 4 + 2
abierto: ${M.WHIT.length} versos, sin patrón fijo`;
    }
    return '';
  },
});
