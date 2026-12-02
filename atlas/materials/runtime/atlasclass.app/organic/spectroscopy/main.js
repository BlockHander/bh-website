// Chapter 7: spectroscopy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'ms': { const x = M.MS[M.msAt(t).i]; return `${x.name}\nM : M+2 = ${M.cluster(x.X).map(c => c[1].toFixed(0)).join(' : ')}`; }
      case 'ir': { const b = M.IR[M.irAt(t).i]; return `${b.name} stretch\n${b.lo}–${b.hi} cm⁻¹`; }
      case 'nmr': { const x = M.SIGNALS[M.nmrAt(t).i]; return `${x.name}: δ ${x.d}, ${x.n}H\n${M.MULT[x.nb]}`; }
      case 'split': return `CH₂: quartet  CH₃: triplet\nJ = ${M.J} Hz`;
      case 'c13': { const l = M.C13[M.c13At(t).i]; return `${l.name}\nδ ${l.d} ppm`; }
    }
    return '';
  },
});
