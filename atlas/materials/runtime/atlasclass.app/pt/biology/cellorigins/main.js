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
      case 'open': return "uma protocélula cresce e se divide";
      case 'earth': { const t = M.ageAt(c); return `${f(t, 2)} bilhões de anos atrás = ${M.hhmm(M.clockOf(t))}`; }
      case 'mu': return `dia ${f(M.muDay(c), 1)} de ${M.MU.days}`;
      case 'rna': return `${M.copied(c)} de ${M.RNA.seq.length} nucleotídeos copiados`;
      case 'proto': return "ácidos graxos se organizam em membranas";
      case 'luca': return "LUCA → bactérias, arqueias, eucariontes";
      case 'strom': return `cerca de ${M.STROM.mm} mm por ano`;
      case 'vstruct': return "capsídeo, genoma e, às vezes, um envelope";
      case 'vdiv': return "helicoidal · icosaédrico · cabeça e cauda";
      case 'lytic': return M.lyticStep(c);
      case 'lyso': return M.lysoStep(c);
      case 'vorig': return "fuga · redução · vírus primeiro";
      case 'drift': { const g = M.driftGen(c); return `geração ${f(g, 1)}   nova variante ${Math.round(M.share(g) * 100)}%`; }
      default: return '';
    }
  },
});
