// Chapter 6 of Art and Music 6–8: scales, intervals and chords, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T, sh } = M;
const climbing = (s, key, sc, name) => { const c = M.climb(s, key, sc); return c.done ? `${name}\n${M.steps(sc).join(' ')}` : `${T.show(sc[c.k])}
not ${c.k + 1} daripada ${name}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'scale': return climbing(s, 'scale', M.C_MAJ, "C major");
      case 'gmaj': return climbing(s, 'gmaj', M.G_MAJ, "G major");
      case 'minor': return climbing(s, 'minor', M.A_MIN, "A minor");
      case 'ivl': { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return `C naik ke ${sh(n)}
satu ${M.NUMBER[i.size]}, ${i.semis} separuh langkah`; }
      case 'triad': { const t = M.TRIADS[M.triadAt(s).k]; return `${M.triadName(t)}\n${t.notes.map(sh).join(' ')} · ${M.thirds(t).join(' + ')}`; }
      case 'prim': { const c = M.PRIMARY[M.PROG[M.progAt(s).k]]; return `${c.num} dalam C major
${c.notes.map(sh).join(' ')}`; }
    }
    return '';
  },
});
