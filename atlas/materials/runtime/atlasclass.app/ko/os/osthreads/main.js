// Chapter 5 of Operating Systems: concurrency, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_threads': return "프로세스 하나, 스레드 둘\n힙 공유, 스택은 각자";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `단계 ${M.ORDER.length} 중 ${k}
counter = ${k ? M.STEPS[k - 1].mem : M.START} (목표 ${M.WANT})`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `락을 쥔 쪽: ${M.holder(l) ?? 'nobody'}
${l.bSpin > 0.5 ? "B 스핀 중" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `개수 ${M.SLOTS} 중 ${Math.round(c.n)}
${c.full ? "생산자 잠듦" : c.empty ? "소비자 잠듦" : "둘 다 실행 중"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `단계 ${b.toFixed(1)}
세마포어 = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "락 순서 하나\n교착 상태 없음" : `서로 반대 순서
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
