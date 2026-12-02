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
exigence → autor → mensagem → público, no contexto`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "exigence: um acontecimento\nainda sem resposta" : "a exigence chega ao autor\num texto começa";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `propósito ${t.k + 1} de ${M.AIMS.length}: ${M.AIMS[t.k].name}
os propósitos anteriores continuam cumpridos`; }
      case 'crowd': return page.look.appeal ? `${M.SHARE} de ${M.CROWD_N} sustentam o valor invocado
voltam-se para a mensagem` : `${M.CROWD_N} pessoas em ${M.GROUPS.length} grupos
valores compartilhados e individuais`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "sustenta: a mensagem atravessa" : "sem apoio: ela cai"}`; }
      case 'two': return `uma afirmação
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "e de novo";
      case 'objection': { const k = M.objAt(s).k; return `objeção ${k + 1} de ${M.OBJ.n}: “${M.OBJECTIONS[k]}”
resposta: ${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `testando (${M.CANDS[i]})
${i === M.FIT_KEY ? "serve ao propósito e ao público" : "uma boa frase, para a função errada"}`; }
    }
    return '';
  },
});
