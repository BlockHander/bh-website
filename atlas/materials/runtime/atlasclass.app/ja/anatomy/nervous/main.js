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
      case 'divisions': return `中枢神経系：脳と脊髄
末梢神経系：脳神経 ${M.NERVES.cranial} 対、脊髄神経 ${M.NERVES.spinal} 対`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
電気 → 化学 → 電気`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "副交感神経：迷走神経、アセチルコリン\n心拍が遅くなる（目安の心拍数）" : "交感神経：交感神経幹の神経節、ノルアドレナリン\n心拍が速くなる（目安の心拍数）";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "近くの物\n毛様体筋が収縮し、水晶体が厚くなる：遠近調節" : "遠くの物\n毛様体筋がゆるみ、水晶体が薄くなる";
    }
    return '';
  },
});
