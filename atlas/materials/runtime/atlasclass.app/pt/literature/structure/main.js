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
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `cena ${k} de ${M.OED.length}: ${M.OED[k - 1].name}
${k > M.CLIMAX ? "depois do clímax: a tensão cai" : "tensão crescendo"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `evento ${k + 1} de ${M.NECK.length}: ${M.NECK[k].name}
cada um causado pelo anterior`; }
      case 'expo': return `${M.HOUR.paras.length} parágrafos
plantado no 1, resolvido no ${M.HOUR.end + 1}`;
      case 'conflict': return "externo: os homens contra as mulheres\ninterno: a lei contra a compaixão";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "ordem na página: I, II, III\na Parte II é um flashback" : "ordem na história: II, I, III\no III acontece num instante";
      case 'pace': return `${n0(M.OWL[2].words)} de ${n0(M.OWL_WORDS)} palavras
para o instante da queda`;
      case 'doors': return "duas portas; uma se abre\no conto termina antes de vermos";
      case 'fold': return "versos 1–8: desespero\nverso 9, “Yet”: versos 9–14, alegria";
      case 'contrast': return `antítese: ${M.TWO.length} pares equilibrados
paradoxo: “${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `${M.S130.length} comparações que ela perde
depois “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `verso ${r.line + 1}: termina em “${M.stopOf(M.FROST[r.line])}”
${M.FROST.filter(M.FULL).length} pontos finais em ${M.FROST.length} versos`; }
      case 'sonnet': return `fechado: ${M.SON73.length} versos, 4 + 4 + 4 + 2
aberto: ${M.WHIT.length} versos, sem padrão fixo`;
    }
    return '';
  },
});
