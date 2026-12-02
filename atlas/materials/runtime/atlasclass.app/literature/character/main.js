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
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `evidence: ${k} of ${M.EVIDENCE.length} details\n${k ? `${M.EVIDENCE[k - 1].kind}, from ${M.EVIDENCE[k - 1].who}` : 'description · dialogue · behavior'}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `perspective ${t.k + 1} of ${M.VIEWS.length}: ${v.who}\nshaped by ${v.shaped}`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `he says: ${w.said}\nit shows: ${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? 'line 16: the expectation breaks' : `expectation: ${p.build.filter(b => b > 0.5).length} of ${M.CORY.length} blocks\nbuilt by “we people on the pavement”`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}\naction or inaction: both are evidence`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `Stave ${Math.min(Math.floor(x), M.STAVES)} of ${M.STAVES}\nScrooge changes; Fred does not`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? 'the epiphany: one sentence\n“driven and derided by vanity”' : 'the quest brightens\ngradually, page by page';
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `shared: ${M.SHARED.join('; ')}\nLaertes ${M.FOILS.laertes.trait}; Hamlet ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? 'what she does: holds the railing' : 'what she thinks: escape';
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `\n${M.EXAM.points} points in all`;
    }
    return '';
  },
});
