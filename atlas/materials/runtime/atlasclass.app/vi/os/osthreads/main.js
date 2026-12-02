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
      case 'sc_threads': return "một tiến trình, hai luồng\nheap dùng chung, stack riêng";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `bước ${k} trên ${M.ORDER.length}
counter = ${k ? M.STEPS[k - 1].mem : M.START} (cần ${M.WANT})`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `khóa do: ${M.holder(l) ?? 'nobody'} giữ
${l.bSpin > 0.5 ? "B đang quay vòng chờ" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `số đếm ${Math.round(c.n)} trên ${M.SLOTS}
${c.full ? "bên sản xuất đang ngủ" : c.empty ? "bên tiêu thụ đang ngủ" : "cả hai đang chạy"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `bước ${b.toFixed(1)}
semaphore = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "một thứ tự khóa\nkhông bế tắc" : `thứ tự ngược nhau
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
