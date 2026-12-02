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
      case 'sc_share': return `実行中：${M.PROGS[M.shareAt(t(s, 'k_share')).run]}
スライス ${M.SLICE} s（図の時間）`;
      case 'sc_modes': { const m = M.modesAt(t(s, 'k_modes')); return m.half ? "システムコール：許可\nカーネルが処理する" : `特権命令
${m.hit > 0.5 ? "トラップ：プログラムは停止" : "ユーザモードでは…"}`; }
      case 'sc_syscall': { const c = M.syscallAt(t(s, 'k_syscall')); return `${c.where}
rax = ${M.READ_NO}（read）`; }
      case 'sc_timer': { const m = M.timerAt(t(s, 'k_timer')); return `t = ${m.ms.toFixed(1)} ms
実行中：${m.run ? 'B' : 'A'} · ${M.TICK_MS} ms ごとにティック`; }
      case 'sc_boot': return `stage: ${M.BOOT[M.bootAt(t(s, 'k_boot')).k][0]}`;
      case 'sc_designs': return `ファイル読み出し1回
境界越え ${M.CROSS_MONO} 回と ${M.CROSS_MICRO} 回`;
    }
    return '';
  },
});
