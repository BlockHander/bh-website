// Chapter 7 of Reading and Writing K–2: grammar and words, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': { const n = M.b0(c); return n ? M.SENT0.slice(0, n).map(w => w[0]).join(' ').replace(' .', '.') : ''; }
      case 'sort': { const n = M.sort1(c); return n ? `${M.WORDS1[n - 1][0]} → ${M.WORDS1[n - 1][1]}` : ''; }
      case 'plural': { const n = M.p2(c); if (!n) return ''; const [w, e] = M.PL2[n - 1]; return `${w} + ${e} → ${w}${e}`; }
      case 'caps': { const n = M.f3(c); return !n ? '' : n > M.CAPS3.length ? `pontuação final: ${M.END3}` : `${M.FIXED3[M.CAPS3[n - 1]].replace(',', '')}: ${M.WHY3[M.CAPS3[n - 1]]}`; }
      case 'sentences': { const n = M.s4(c); return n ? `${M.SENT4[n - 1][0]} + ${M.SENT4[n - 1][1]}` : ''; }
      case 'wordparts': { const n = M.w5(c); if (!n) return ''; const [p, w, m] = M.PARTS5[n - 1]; return `${p} + ${w} = ${p}${w}\n${m}`; }
    }
    return '';
  },
});
