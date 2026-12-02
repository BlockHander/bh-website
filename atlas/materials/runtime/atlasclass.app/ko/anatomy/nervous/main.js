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
      case 'divisions': return `CNS: 뇌와 척수
PNS: 뇌신경 ${M.NERVES.cranial}쌍, 척수 신경 ${M.NERVES.spinal}쌍`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
전기 → 화학 → 전기`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "부교감 신경: 미주 신경, 아세틸콜린\n심장이 느려짐(예시 속도)" : "교감 신경: 신경절 사슬, 노르에피네프린\n심장이 빨라짐(예시 속도)";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "가까운 물체\n섬모체근이 수축하고 수정체가 둥글어짐: 원근 조절" : "먼 물체\n섬모체근이 이완하고 수정체가 납작해짐";
    }
    return '';
  },
});
