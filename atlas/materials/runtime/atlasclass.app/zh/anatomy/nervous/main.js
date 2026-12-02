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
      case 'divisions': return `CNS:脑和脊髓
PNS:${M.NERVES.cranial} 对脑神经和 ${M.NERVES.spinal} 对脊神经`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
电 → 化学 → 电`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "副交感神经:迷走神经,乙酰胆碱\n心跳变慢(示意的心率)" : "交感神经:交感神经节链,去甲肾上腺素\n心跳加快(示意的心率)";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "近处的物体\n睫状肌收缩,晶状体变圆:调节" : "远处的物体\n睫状肌舒张,晶状体变扁";
    }
    return '';
  },
});
