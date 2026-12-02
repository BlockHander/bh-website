// Chapter 6 of Art and Music K–5: pitch and melody, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const sh = n => M.T.show(n, false);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': { const k = M.at(M.TWINKLE, c); return k >= 0 ? `“${M.TWINKLE_WORDS[k].replace(/[-,]/g, '')}”: ${sh(M.TWINKLE[k].n)}
not ${k + 1} daripada ${M.TWINKLE.length}` : ''; }
      case 'high': { const n = M.STRIKES[M.strikeAt(c)]; return `${sh(n)}\n${M.strikeAt(c) < 8 ? "menaik" : "runtuh"}`; }
      case 'contour': { const k = M.at(M.MARY, c); return k > 0 ? `${sh(M.MARY[k - 1].n)} → ${sh(M.MARY[k].n)}\n${M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n))}` : `${sh(M.MARY[0].n)}
permulaan`; }
      case 'staff': { const n = M.WALK[M.walkAt(c)]; return `${sh(n)}\n${M.LINES.includes(n) ? "pada satu garis" : "dalam satu ruang"}`; }
      case 'steps': { const [k, a, b] = M.MOVES[M.moveAt(c).k]; return `${sh(a)} → ${sh(b)}
satu ${k}`; }
      case 'scale': { const k = M.climbAt(c); return `${M.SOLFA[k]}: ${sh(M.SCALE[k])}
langkah ${k + 1} daripada ${M.SCALE.length}`; }
    }
    return '';
  },
});
