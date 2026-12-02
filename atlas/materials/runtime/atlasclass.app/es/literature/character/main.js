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
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `evidencia: ${k} de ${M.EVIDENCE.length} detalles
${k ? `${M.EVIDENCE[k - 1].kind}, desde ${M.EVIDENCE[k - 1].who}` : "descripción · diálogo · conducta"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `perspectiva ${t.k + 1} de ${M.VIEWS.length}: ${v.who}
moldeada por ${v.shaped}`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `dice: ${w.said}
muestra: ${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "verso 16: la expectativa se rompe" : `expectativa: ${p.build.filter(b => b > 0.5).length} de ${M.CORY.length} bloques
construida por “we people on the pavement”`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
acción o inacción: ambas son evidencia`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `Estrofa ${Math.min(Math.floor(x), M.STAVES)} de ${M.STAVES}
Scrooge cambia; Fred no`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "la epifanía: una oración\n“driven and derided by vanity”" : "la búsqueda se ilumina\npoco a poco, página por página";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `en común: ${M.SHARED.join('; ')}
Laertes ${M.FOILS.laertes.trait}; Hamlet ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "lo que hace: se agarra a la barandilla" : "lo que piensa: escapar";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
${M.EXAM.points} puntos en total`;
    }
    return '';
  },
});
