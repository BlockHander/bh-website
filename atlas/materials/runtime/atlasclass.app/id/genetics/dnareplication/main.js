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
      case 'helix': return `${M.HELIX.turn} bp per putaran   ${M.HELIX.rise} nm per bp
diputar ${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}°`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? "menyuntikkan DNA" : "diblender: selubung terlepas"}
³²P di dalam · ³⁵S di luar`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `generasi ${n} dalam ¹⁴N
berat ${pct(r.heavy)}   hibrid ${pct(r.hybrid)}   ringan ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `Fragmen Okazaki dimulai ${M.FRAGS.filter(x => u > x[2]).length} dari ${M.FRAGS.length}
tersambung ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `lingkaran tersalin ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%
E. coli ≈ ${Math.round(M.ECOLI_S / 60)} menit dengan 2 garpu`;
      case 'telo': return `pengulangan ditambahkan ${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))} dari ${M.TELO.adds}
5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
