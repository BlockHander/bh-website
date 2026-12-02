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
      case 'open': return "sebuah protosel membesar dan membahagi";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} bilion tahun lalu = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `hari ${f(M.muDay(c), 1)} daripada ${M.MU.days}`;
      case 'rna': return `${M.copied(c)} daripada ${M.RNA.seq.length} nukleotida disalin`;
      case 'proto': return "asid lemak berhimpun menjadi membran";
      case 'luca': return "LUCA → bakteria, archaea, eukariot";
      case 'strom': return `kira-kira ${M.STROM.mm} mm setahun`;
      case 'vstruct': return "kapsid, genom, dan kadangkala sampul";
      case 'vdiv': return "heliks · ikosahedron · kepala dan ekor";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "terlepas · pengurangan · virus dahulu";
      case 'drift': { const g = M.driftGen(c); return `generasi ${f(g, 1)}   varian baharu ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
