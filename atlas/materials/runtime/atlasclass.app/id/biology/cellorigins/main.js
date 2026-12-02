// Chapter 9: origins of cells and viruses (HL), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "protosel tumbuh dan membelah";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} miliar tahun lalu = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `hari ${f(M.muDay(c), 1)} dari ${M.MU.days}`;
      case 'rna': return `tersalin ${M.copied(c)} dari ${M.RNA.seq.length} nukleotida`;
      case 'proto': return "asam lemak membentuk membran";
      case 'luca': return "LUCA → bakteri, arkea, eukariota";
      case 'strom': return `sekitar ${M.STROM.mm} mm per tahun`;
      case 'vstruct': return "kapsid, genom, dan kadang-kadang selubung";
      case 'vdiv': return "heliks · ikosahedral · kepala dan ekor";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "lolos · reduksi · virus lebih dahulu";
      case 'drift': { const g = M.driftGen(c); return `generasi ${f(g, 1)}   varian baru ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
