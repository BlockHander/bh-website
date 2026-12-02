// Chapter 4: cell communication and the cell cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const on = x => x > 0.5 ? 'on' : 'off';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'recv': { const t = M.local(s, M.RECV); return `막 수용체 ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}
스테로이드 ${t < 2.6 ? "막을 통과하는 중" : t < 5.2 ? "수용체에 결합한 상태" : t < 7.3 ? "DNA에서: 유전자 켜짐" : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `cAMP 최댓값의 ${Math.round(100 * M.campOn(t))}%
활성  ${n[0]} → ${n[1]} → ${n[2]} 인산화효소 → ${n[3]} 효소`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `리간드 ${on(M.ligandIn(t))}
신호 전달: 정상 ${on(M.ligandIn(t))} · 차단됨 · 계속 켜짐`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} min   혈당 ${Math.round(M.glucose(t))} mg/dL
인슐린 ${Math.round(M.insulin(t))} µU/mL   인슐린 없을 때 ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `수축 ${M.POS.n}회 중 ${M.pulseNo(t)}번째
세기 첫 수축의 ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} ×` : "출산: 신장이 끝나고 반복이 멈춘다"; }
      case 'cycle': { const h = M.cycleH(s); return `${M.CYCLE_H}시간 중 ${f(h % M.CYCLE_H)}시간째   시기 ${M.PHASES[M.phaseAt(h)].plain}
DNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}
세포 ${c.cells}   염색체 ${c.chromosomes}   염색분체 ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `${f(h % M.CYCLE_H)}시간째   시기 ${M.PHASES[M.phaseAt(h)].plain}
사이클린 ${f(M.cyclin(h), 2)}   MPF 활성 ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `종양 속 세포 ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
