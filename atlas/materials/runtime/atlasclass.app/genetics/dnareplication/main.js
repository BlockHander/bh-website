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
      case 'helix': return `${M.HELIX.turn} bp per turn   ${M.HELIX.rise} nm per bp\nturned ${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}°`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? 'injecting DNA' : 'blended: coats off'}\n³²P inside · ³⁵S outside`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `generation ${n} in ¹⁴N\nheavy ${pct(r.heavy)}   hybrid ${pct(r.hybrid)}   light ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `Okazaki fragments started ${M.FRAGS.filter(x => u > x[2]).length} of ${M.FRAGS.length}\nsealed ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `circle copied ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%\nE. coli ≈ ${Math.round(M.ECOLI_S / 60)} min with 2 forks`;
      case 'telo': return `repeats added ${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))} of ${M.TELO.adds}\n5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
