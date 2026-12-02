// Chapter 5 of Art and Music 6–8: reading music, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const a = M.openAt(s); return a.k >= 0 ? `${T.show(M.C_SCALE[a.k])}
C मेजर स्केल का स्वर ${a.k + 1}` : "C मेजर, C4 से C5"; }
      case 'staff': { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return `${M.letter(n)}
${c} क्लेफ़, एक ${kind}`; }
      case 'values': { const v = M.VALUES[M.valueAt(s).k]; return `${M.count(v)} ${v.name}${M.count(v) > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}
हर एक ${v.beats} बीट${v.beats === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; }
      case 'meter': { const b = M.beatAt(s).b; return M.METERS.map(m => `${m.ts}: बीट ${b % m.beats + 1}`).join('\n'); }
      case 'acc': { const [n, d] = M.ACC[M.accAt(s).k]; return `${T.show(n)}\n${d}`; }
      case 'expr': { const k = Math.min(M.SWELL.length - 1, Math.floor(M.U(s, 'expr') * M.SWELL.length)); return `${M.TEMPOS.map(t => t[0]).join(' · ')}
स्वर ${k + 1}: ${M.dynWord(M.SWELL[k])}`; }
    }
    return '';
  },
});
