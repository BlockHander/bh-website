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
      case 'divisions': return `CNS: não và tủy sống
PNS: ${M.NERVES.cranial} đôi dây thần kinh sọ và ${M.NERVES.spinal} đôi dây thần kinh tủy`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
điện → hóa học → điện`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "đối giao cảm: dây thần kinh phế vị, acetylcholine\ntim đập chậm lại (nhịp minh họa)" : "giao cảm: hạch chuỗi, norepinephrine\ntim đập nhanh lên (nhịp minh họa)";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "vật ở gần\ncơ thể mi co, thể thủy tinh phồng lên: điều tiết" : "vật ở xa\ncơ thể mi giãn, thể thủy tinh dẹt lại";
    }
    return '';
  },
});
