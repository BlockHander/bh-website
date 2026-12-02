// Chapter 1: the rhetorical situation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['appeal'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stage': return `${M.stageStep(M.U(s, 'stage'))}
exigencia → autor → mensaje → audiencia, en contexto`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "exigencia: un suceso\nsin responder todavía" : "la exigencia llega al autor\nun texto comienza";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `propósito ${t.k + 1} de ${M.AIMS.length}: ${M.AIMS[t.k].name}
los propósitos anteriores siguen cumplidos`; }
      case 'crowd': return page.look.appeal ? `${M.SHARE} de ${M.CROWD_N} comparten el valor al que se apela
se vuelven hacia el mensaje` : `${M.CROWD_N} personas en ${M.GROUPS.length} grupos
valores compartidos y otros individuales`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "se sostiene: el mensaje cruza" : "nada en qué apoyarse: cae"}`; }
      case 'two': return `una afirmación
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "y otra vez";
      case 'objection': { const k = M.objAt(s).k; return `objeción ${k + 1} de ${M.OBJ.n}: “${M.OBJECTIONS[k]}”
respuesta: ${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `probando (${M.CANDS[i]})
${i === M.FIT_KEY ? "encaja con el propósito y la audiencia" : "una buena oración, para el trabajo equivocado"}`; }
    }
    return '';
  },
});
