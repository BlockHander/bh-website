// Chapter 6 of Art and Music 6–8: scales, intervals and chords, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T, sh } = M;
const climbing = (s, key, sc, name) => { const c = M.climb(s, key, sc); return c.done ? `${name}\n${M.steps(sc).join(' ')}` : `${T.show(sc[c.k])}
${name} का स्वर ${c.k + 1}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'scale': return climbing(s, 'scale', M.C_MAJ, "C मेजर");
      case 'gmaj': return climbing(s, 'gmaj', M.G_MAJ, "G मेजर");
      case 'minor': return climbing(s, 'minor', M.A_MIN, "A माइनर");
      case 'ivl': { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return `C से ऊपर ${sh(n)} तक
एक ${M.NUMBER[i.size]}, ${i.semis} अर्ध सोपान`; }
      case 'triad': { const t = M.TRIADS[M.triadAt(s).k]; return `${M.triadName(t)}\n${t.notes.map(sh).join(' ')} · ${M.thirds(t).join(' + ')}`; }
      case 'prim': { const c = M.PRIMARY[M.PROG[M.progAt(s).k]]; return `C मेजर में ${c.num}
${c.notes.map(sh).join(' ')}`; }
    }
    return '';
  },
});
