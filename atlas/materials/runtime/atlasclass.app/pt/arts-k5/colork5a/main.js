// Chapter 2 of Art and Music K–5: color, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': { const h = M.WHEEL[M.openAt(c).k]; return `${h}\n${M.PRIMARY.includes(h) ? 'primary' : `secondary: ${M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')}`}`; }
      case 'primary': return `primary: ${M.PRIMARY[M.turn(c, 3).k]}\n${M.PRIMARY.join(', ')}`;
      case 'mix': { const n = M.mixDone(c); if (!n) return ''; const [a, b, s] = M.MIXES[n - 1]; return `${a} + ${b} = ${s}`; }
      case 'temp': return M.coolUp(c) > 0.5 ? `cool: ${M.COOL.join(', ')}` : `warm: ${M.WARM.join(', ')}`;
      case 'value': { const v = M.valueAt(c); return v > 0 ? `tom claro ${v}: vermelho + branco` : v < 0 ? `tom escuro ${-v}: vermelho + preto` : 'red'; }
      case 'comp': return `complements\n${M.PAIRS[M.compAt(c).k].join(' and ')}`;
    }
    return '';
  },
});
