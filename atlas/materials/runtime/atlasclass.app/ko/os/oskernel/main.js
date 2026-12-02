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
      case 'sc_share': return `실행 중: ${M.PROGS[M.shareAt(t(s, 'k_share')).run]}
슬라이스 ${M.SLICE} s (그림 속 시간)`;
      case 'sc_modes': { const m = M.modesAt(t(s, 'k_modes')); return m.half ? "시스템 호출: 허용됨\n커널이 작업을 수행함" : `특권 명령어
${m.hit > 0.5 ? "트랩됨: 프로그램 중단" : "사용자 모드에서…"}`; }
      case 'sc_syscall': { const c = M.syscallAt(t(s, 'k_syscall')); return `${c.where}
rax = ${M.READ_NO} (read)`; }
      case 'sc_timer': { const m = M.timerAt(t(s, 'k_timer')); return `t = ${m.ms.toFixed(1)} ms
실행 중: ${m.run ? 'B' : 'A'} · ${M.TICK_MS} ms마다 틱`; }
      case 'sc_boot': return `stage: ${M.BOOT[M.bootAt(t(s, 'k_boot')).k][0]}`;
      case 'sc_designs': return `파일 읽기 한 번
경계 넘기 ${M.CROSS_MONO}회 대 ${M.CROSS_MICRO}회`;
    }
    return '';
  },
});
