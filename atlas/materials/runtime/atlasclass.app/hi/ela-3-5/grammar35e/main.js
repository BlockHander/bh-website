// Chapter 7: grammar and conventions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'parts': { const p = M.pos1(c); return `${p}s: ${M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')}`; }
      case 'tense': { const [r, k] = M.tense2(c); return `${M.TENSES[r][0]} ${M.TIMES[k]}: ${M.TENSES[r][k + 1]}`; }
      case 'agree': { const [s, v, n] = M.AGREE[M.agree3(c)]; return `${s} ${v}\nsubject: ${n}`; }
      case 'compound': return M.join4(c) > 0.9 ? `${M.A4}${M.JOIN4} ${M.B4}.` : "दो सरल वाक्य";
      case 'commas': return `अल्पविराम लगे: 2 में से ${[0, 1].filter(i => M.drop5(c, i) > 0.95).length}`;
      case 'quotes': return M.wrap6(c) > 0.9 ? M.QUOTES[0][1] : "बोले गए शब्द, अभी चिह्नित नहीं";
      case 'mixed': return `${M.MIXED.length} में से ${M.MIXED.filter((_, i) => M.fit7(c, i) > 0.95).length} लगे`;
    }
    return '';
  },
});
