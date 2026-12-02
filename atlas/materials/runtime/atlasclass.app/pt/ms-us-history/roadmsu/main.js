// US History and Civics, chapter 2: the road to revolution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['proc'],
  buildWorld,
  // reduced motion: each scene's still is the same moment of its clock (the treaty signed, most acts up, chests flying)
  state: (clock, reduced) => ({ c: reduced ? 37.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'na': { const y = M.warYear(c); return `${Math.floor(y)}${y >= M.WAR.y1 - 0.01 ? " · o Tratado de Paris" : ''}`; }
      case 'acts': { const a = M.lastAct(c); return `${Math.floor(M.tlYear(c))}${a ? ` · ${a[1]}` : ''}
${M.count(c, 'act')} leis · ${M.count(c, 'answer')} respostas`; }
      case 'tea': return `${M.TEA.date}
${M.dumped(c)} de ${M.TEA.chests} caixas jogadas ao mar`;
      case 'road': return `${M.ROAD.date}\n${M.roadStep(c)}`;
      default: return '';
    }
  },
});
