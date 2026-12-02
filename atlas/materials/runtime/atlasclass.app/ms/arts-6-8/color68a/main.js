// Chapter 2 of Art and Music 6–8: color theory, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const k = M.cycle(s, 'open', M.N).k; return `${M.HUES[k]}\n${M.kind(k)} · ${M.temp(k)}`; }
      case 'mix': { const [a, b, c] = M.MIXES[M.mixAt(s).k]; return `${M.HUES[a]} + ${M.HUES[b]}\n= ${M.HUES[c]}`; }
      case 'value': { const [k, add] = M.VALUE_KINDS[M.valueAt(s).k]; return `${k}
merah + ${add}`; }
      case 'schemes': { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return `${n}\n${f(M.BASE).map(i => M.HUES[i]).join(', ')}`; }
      case 'temp': return `panas: ke hadapan
sejuk: ke belakang`;
    }
    return '';
  },
});
