// Chapter 1: character, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `evidência: ${k} de ${M.EVIDENCE.length} detalhes
${k ? `${M.EVIDENCE[k - 1].kind}, desde ${M.EVIDENCE[k - 1].who}` : "descrição · diálogo · comportamento"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `perspectiva ${t.k + 1} de ${M.VIEWS.length}: ${v.who}
moldada por ${v.shaped}`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `ele diz: ${w.said}
isso mostra: ${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "verso 16: a expectativa se rompe" : `expectativa: ${p.build.filter(b => b > 0.5).length} de ${M.CORY.length} blocos
construída por “we people on the pavement”`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
agir ou não agir: ambos são evidência`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `Stave ${Math.min(Math.floor(x), M.STAVES)} de ${M.STAVES}
Scrooge muda; Fred não`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "a epifania: uma frase\n“driven and derided by vanity”" : "a busca fica mais brilhante\ngradualmente, página a página";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `em comum: ${M.SHARED.join('; ')}
Laertes ${M.FOILS.laertes.trait}; Hamlet ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "o que ela faz: segura o corrimão" : "o que ela pensa: fugir";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
${M.EXAM.points} pontos no total`;
    }
    return '';
  },
});
