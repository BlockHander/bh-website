// Chapter 2 of Operating Systems: processes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 7.6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_space': { const p = M.spaceAt(t(s, 'k_space')); return `힙 꼭대기 ${p.heap.toFixed(1)} KB
스택 꼭대기 ${p.stack.toFixed(1)} KB`; }
      case 'sc_states': { const p = M.statesAt(t(s, 'k_states')); return `state: ${p.at}\n${M.TOUR[p.k][2]}`; }
      case 'sc_ctx': { const c = M.ctxAt(t(s, 'k_ctx')); const r = (c.half === 0) === (c.load < 0.5) ? 'A' : 'B'; return `running: ${r}\n${c.save > 0.05 && c.load < 0.95 ? "컨텍스트 스위치" : ''}`; }
      case 'sc_fork': { const f = M.forkAt(t(s, 'k_fork')); return f.copy > 0.5 ? `프로세스: 2개
자식 x = ${f.child > 0.5 ? M.X0 + 1 : M.X0}, 부모 x = ${M.X0}` : "프로세스: 1개"; }
      case 'sc_exec': return M.EXEC_STEPS[M.execAt(t(s, 'k_exec')).k];
      case 'sc_pipe': { const p = M.pipeAt(t(s, 'k_pipe')); return `파이프 슬롯 ${M.SLOTS}개 중 ${Math.round(p.fill)}개
${p.full ? "ls 대기" : p.empty ? "wc 대기" : "둘 다 실행 중"}`; }
    }
    return '';
  },
});
