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
      case 'open': return "una protocélula crece y se divide";
      case 'earth': { const t = M.ageAt(c); return `hace ${f(t, 2)} mil millones de años = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `día ${f(M.muDay(c), 1)} de ${M.MU.days}`;
      case 'rna': return `${M.copied(c)} de ${M.RNA.seq.length} nucleótidos copiados`;
      case 'proto': return "los ácidos grasos se ensamblan en membranas";
      case 'luca': return "LUCA → bacterias, arqueas, eucariontes";
      case 'strom': return `unos ${M.STROM.mm} mm al año`;
      case 'vstruct': return "cápside, genoma y, a veces, una envoltura";
      case 'vdiv': return "helicoidal · icosaédrico · cabeza y cola";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "escape · reducción · virus primero";
      case 'drift': { const g = M.driftGen(c); return `generación ${f(g, 1)}   variante nueva ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
