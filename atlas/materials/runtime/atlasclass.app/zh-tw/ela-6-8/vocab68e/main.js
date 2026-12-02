// English 6–8, chapter 9: vocabulary, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; each scene loops on its own M.RUN and holds M.STILL with reduced motion
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'context': return M.meaningU(M.U(s, 'context')) > 0.5 ? `arid = ${M.CONTEXT.meaning}` : "arid = ?";
      case 'build': { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return `${b.parts.map(p => p[0]).join(' + ')} = ${b.word}\n${b.meaning}`; }
      case 'tree': { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return `${f.word}: ${f.gloss}`; }
      case 'scale': return `word: ${M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]}`;
      case 'analogy': { const a = M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))]; return `${a.a.join(' : ')} :: ${a.b.join(' : ')}\n${a.rel}`; }
    }
    return '';
  },
});
