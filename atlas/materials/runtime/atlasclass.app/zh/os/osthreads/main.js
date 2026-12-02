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
      case 'sc_threads': return "1 个进程,2 个线程\n共享堆,各有各的栈";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `第 ${k} 步 / 共 ${M.ORDER.length} 步
counter = ${k ? M.STEPS[k - 1].mem : M.START}(应为 ${M.WANT})`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `持有锁的线程:${M.holder(l) ?? 'nobody'}
${l.bSpin > 0.5 ? "B 正在自旋" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `计数 ${Math.round(c.n)} / ${M.SLOTS}
${c.full ? "生产者在睡眠" : c.empty ? "消费者在睡眠" : "两者都在运行"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `第 ${b.toFixed(1)} 步
信号量 = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "同一种加锁顺序\n没有死锁" : `相反的顺序
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
