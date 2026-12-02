// Chapter 3: DNA and its replication, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: phage DNA inside, the second generation's bands, the fork half made
  state: (clock, reduced) => ({ c: reduced ? 6.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'helix': return `${M.HELIX.turn} pb por volta   ${M.HELIX.rise} nm por pb
girou ${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}°`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? "injetando DNA" : "agitado no liquidificador: capsídeos soltos"}
³²P dentro · ³⁵S fora`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `geração ${n} em ¹⁴N
pesado ${pct(r.heavy)}   híbrido ${pct(r.hybrid)}   leve ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `fragmentos de Okazaki iniciados ${M.FRAGS.filter(x => u > x[2]).length} de ${M.FRAGS.length}
selados ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `círculo copiado ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%
E. coli ≈ ${Math.round(M.ECOLI_S / 60)} min com 2 forquilhas`;
      case 'telo': return `repetições adicionadas ${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))} de ${M.TELO.adds}
5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
