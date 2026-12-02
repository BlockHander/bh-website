// Chapter 4: chemical reactions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    const again = M.replaying(c) ? '   (replaying)' : '';
    switch (page.scene) {
      case 'evid': { const p = M.evid(c); return `녹은 얼음 ${pc(p)}   여전히 H₂O
Mg 반응량 ${pc(p)}   H₂ ${(1000 * M.GAS_nH2 * p).toFixed(1)} mmol${again}`; }
      case 'ionic': return `생성된 AgCl ${M.paired(c)} / ${M.IONIC.pairs}
Na⁺ ${M.IONIC.pairs}, NO₃⁻ ${M.IONIC.pairs}: 변화 없음${again}`;
      case 'mix': return `생성된 CO₂ ${M.formed(c, M.MIX_CO2)} / ${M.MIX_CO2}
C 원자 ${M.MIX.co}   O 원자 ${M.MIX.co + 2 * M.MIX.o2}, 처음부터 끝까지${again}`;
      case 'phase': return `끓음: 증기 속 H₂O ${M.formed(c, M.PHASE.boil)} / ${M.PHASE.boil}
분해: H₂와 O₂ 6개 중 ${M.formed(c, 6)}개 생성${again}`;
      case 'limit': { const k = M.formed(c, M.LIMIT_NH3); return `NH₃ ${k}   N₂ ${M.LIMIT.n2 - Math.ceil(k / 2)}   H₂ ${M.LIMIT.h2 - 3 * Math.ceil(k / 2)}
한계 반응물 H₂ · 과량 N₂${again}`; }
      case 'titr': { const v = M.titrV(c); return `NaOH ${v.toFixed(2)} mL   OH⁻ ${(M.TITR.cB * v).toFixed(3)} mmol
남은 H⁺ ${M.acidLeft(v).toFixed(3)} mmol${v >= M.TITR.Veq ? '   pink' : ''}${again}`; }
      case 'types': return `생성물 ${M.formed(c, M.TYPES_N)} / ${M.TYPES_N}
C −4 → +4   O 0 → −2${again}`;
      case 'proton': return M.hop(c) < 0.5 ? "물에서의 H⁺\n산 H₂O · 염기 NH₃" : "질소에 결합한 H⁺\n짝산 NH₄⁺ · 짝염기 OH⁻";
      case 'redox': { const n = M.redoxDone(c); return `이동한 전자 ${2 * n}
생성된 Zn²⁺ ${n}   석출된 Cu ${n}${again}`; }
    }
    return '';
  },
});
