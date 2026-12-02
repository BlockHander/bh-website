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
      case 'divisions': return `SSP: otak dan sumsum tulang belakang
SST: ${M.NERVES.cranial} pasang saraf kranial dan ${M.NERVES.spinal} pasang saraf spinal`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
listrik → kimia → listrik`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "parasimpatis: saraf vagus, asetilkolin\njantung melambat (laju ilustratif)" : "simpatis: ganglion rantai, norepinefrin\njantung bergerak lebih cepat (laju ilustratif)";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "benda dekat\notot siliaris berkontraksi, lensa membulat: akomodasi" : "benda jauh\notot siliaris relaks, lensa memipih";
    }
    return '';
  },
});
