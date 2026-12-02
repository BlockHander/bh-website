// English 6–8, chapter 6: writing arguments, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'funnel': { const k = Math.min(3, Math.floor(M.funnelAt(M.U(s, 'funnel')))); return k < 3 ? `topic: ${M.FUNNEL[k]}` : "uma afirmação"; }
      case 'body': return `escrevendo: ${M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part}`;
      case 'counter': { const p = M.push(M.U(s, 'counter')); return p >= 0 ? "o contra-argumento empurra" : "a refutação responde a ele"; }
      case 'transitions': { const f = M.joinAt(M.U(s, 'transitions')), k = Math.min(4, Math.floor(f)); return f < 0.5 ? '' : `“${M.JOINS[k]}”: ${M.JOIN_KIND[k]}`; }
      case 'style': return `style: ${M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level}`;
    }
    return '';
  },
});
