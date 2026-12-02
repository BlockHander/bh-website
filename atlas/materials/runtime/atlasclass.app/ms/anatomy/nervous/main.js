// Chapter 4: the nervous system and senses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'divisions': return `SSP: otak dan saraf tunjang
SSPT: ${M.NERVES.cranial} pasang saraf kranium dan ${M.NERVES.spinal} pasang saraf spina`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
elektrik → kimia → elektrik`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "parasimpatetik: saraf vagus, asetilkolina\njantung diperlahankan (kadar ilustrasi)" : "simpatetik: ganglion rantai, norepinefrina\njantung dilajukan (kadar ilustrasi)";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "objek dekat\notot silia mengecut, kanta membulat: akomodasi" : "objek jauh\notot silia mengendur, kanta menjadi leper";
    }
    return '';
  },
});
