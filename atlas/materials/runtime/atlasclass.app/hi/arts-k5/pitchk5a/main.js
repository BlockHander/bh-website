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
${M.TWINKLE.length} में से नोट ${k + 1}` : ''; }
      case 'high': { const n = M.STRIKES[M.strikeAt(c)]; return `${sh(n)}\n${M.strikeAt(c) < 8 ? "ऊपर जाते हुए" : "नीचे उतरता हुआ"}`; }
      case 'contour': { const k = M.at(M.MARY, c); return k > 0 ? `${sh(M.MARY[k - 1].n)} → ${sh(M.MARY[k].n)}\n${M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n))}` : `${sh(M.MARY[0].n)}
शुरुआत`; }
      case 'staff': { const n = M.WALK[M.walkAt(c)]; return `${sh(n)}\n${M.LINES.includes(n) ? "रेखा पर" : "स्पेस में"}`; }
      case 'steps': { const [k, a, b] = M.MOVES[M.moveAt(c).k]; return `${sh(a)} → ${sh(b)}
एक ${k}`; }
      case 'scale': { const k = M.climbAt(c); return `${M.SOLFA[k]}: ${sh(M.SCALE[k])}
${M.SCALE.length} में से कदम ${k + 1}`; }
    }
    return '';
  },
});
