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
      case 'divisions': return `CNS:腦與脊髓
PNS:${M.NERVES.cranial} 對腦神經與 ${M.NERVES.spinal} 對脊神經`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
電 → 化學 → 電`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "副交感:迷走神經,乙醯膽鹼\n心跳變慢(示意心率)" : "交感:神經節鏈,正腎上腺素\n心跳變快(示意心率)";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "近物\n睫狀肌收縮,水晶體變圓:調節作用" : "遠物\n睫狀肌放鬆,水晶體變扁";
    }
    return '';
  },
});
