// Chapter 6 of Art and Music 6–8: scales, intervals and chords, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T, sh } = M;
const climbing = (s, key, sc, name) => { const c = M.climb(s, key, sc); return c.done ? `${name}\n${M.steps(sc).join(' ')}` : `${T.show(sc[c.k])}
${name}의 ${c.k + 1}번째 음`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'scale': return climbing(s, 'scale', M.C_MAJ, "C 장조");
      case 'gmaj': return climbing(s, 'gmaj', M.G_MAJ, "G 장조");
      case 'minor': return climbing(s, 'minor', M.A_MIN, "A단조");
      case 'ivl': { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return `C에서 ${sh(n)}까지
${M.NUMBER[i.size]}, 반음 ${i.semis}개`; }
      case 'triad': { const t = M.TRIADS[M.triadAt(s).k]; return `${M.triadName(t)}\n${t.notes.map(sh).join(' ')} · ${M.thirds(t).join(' + ')}`; }
      case 'prim': { const c = M.PRIMARY[M.PROG[M.progAt(s).k]]; return `C장조의 ${c.num}
${c.notes.map(sh).join(' ')}`; }
    }
    return '';
  },
});
