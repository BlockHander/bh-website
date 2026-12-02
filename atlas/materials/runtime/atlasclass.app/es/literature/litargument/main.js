// Chapter 6: literary argument, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arch': return page.lit === 'bare' ? "la evidencia sin comentario\nno sostiene una afirmación" : "tesis ← afirmaciones ← evidencia\nel comentario une cada una con la siguiente";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "resumen: cuenta de nuevo, verso tras verso" : `afirmación: construida con ${M.CHARIOT_EV.length} detalles, en combinación`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `oración ${n + 1} de ${M.PARA.length}: ${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "el texto se resiste a la lectura" : "evidencia → una primera lectura → de vuelta al texto") : "lectura revisada; la evidencia encaja"; }
      case 'thesis': return "izquierda: nombra recursos\nderecha: una afirmación cuyas partes se encadenan";
      case 'path': return `${M.PATH.length} afirmaciones en orden → la tesis`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `la evidencia puede ${u.key}:
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but: iguales · although, because: desiguales";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `minuto ${Math.floor(m)} de ${M.CLOCK_MIN}
${c.name} (${c.min} min)`; }
      case 'prompt': return `pasaje en prosa: ${M.LEN.prose[0]}–${M.LEN.prose[1]} palabras
rojo: lo que cambia cada año`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "un resumen: and then … and then …" : `${M.WHOLE.length} momentos → una interpretación del todo`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}: ${M.total(e)} de ${M.MAX}
tesis ${e.s[0]} · evidencia y comentario ${e.s[1]} · sofisticación ${e.s[2]}`; }
    }
    return '';
  },
});
