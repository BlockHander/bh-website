// Chapter 1 of Operating Systems: what an operating system does, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 4.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_share': return `執行中：${M.PROGS[M.shareAt(t(s, 'k_share')).run]}
時間片 ${M.SLICE} s（圖中時間）`;
      case 'sc_modes': { const m = M.modesAt(t(s, 'k_modes')); return m.half ? "系統呼叫：允許\n核心來做這件事" : `特權指令
${m.hit > 0.5 ? "已陷入：程式被停止" : "在使用者模式中……"}`; }
      case 'sc_syscall': { const c = M.syscallAt(t(s, 'k_syscall')); return `${c.where}
rax = ${M.READ_NO}（read）`; }
      case 'sc_timer': { const m = M.timerAt(t(s, 'k_timer')); return `t = ${m.ms.toFixed(1)} ms
執行中：${m.run ? 'B' : 'A'} · 每 ${M.TICK_MS} ms 一次滴答`; }
      case 'sc_boot': return `stage: ${M.BOOT[M.bootAt(t(s, 'k_boot')).k][0]}`;
      case 'sc_designs': return `一次檔案讀取
跨越次數 ${M.CROSS_MONO} 對 ${M.CROSS_MICRO}`;
    }
    return '';
  },
});
