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
      case 'sc_threads': return "一個行程，兩個執行緒\n共用堆積，各自的堆疊";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `第 ${k} / ${M.ORDER.length} 步
counter = ${k ? M.STEPS[k - 1].mem : M.START}（應為 ${M.WANT}）`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `持有鎖者：${M.holder(l) ?? 'nobody'}
${l.bSpin > 0.5 ? "B 自旋中" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `計數 ${Math.round(c.n)} / ${M.SLOTS}
${c.full ? "生產者睡眠中" : c.empty ? "消費者睡眠中" : "兩者都在執行"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `第 ${b.toFixed(1)} 步
號誌 = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "一致的上鎖順序\n沒有死結" : `相反的順序
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
