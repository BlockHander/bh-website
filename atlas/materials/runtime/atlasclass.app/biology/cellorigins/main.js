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
      case 'open': return 'a protocell grows and divides';
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} billion years ago = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `day ${f(M.muDay(c), 1)} of ${M.MU.days}`;
      case 'rna': return `copied ${M.copied(c)} of ${M.RNA.seq.length} nucleotides`;
      case 'proto': return 'fatty acids assemble into membranes';
      case 'luca': return 'LUCA → bacteria, archaea, eukaryotes';
      case 'strom': return `about ${M.STROM.mm} mm a year`;
      case 'vstruct': return 'capsid, genome, and sometimes an envelope';
      case 'vdiv': return 'helical · icosahedral · head and tail';
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return 'escape · reduction · virus-first';
      case 'drift': { const g = M.driftGen(c); return `generation ${f(g, 1)}   new variant ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
