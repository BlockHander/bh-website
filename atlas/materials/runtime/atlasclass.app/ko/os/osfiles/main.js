// Chapter 6 of Operating Systems: file systems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_disk': { const d = M.diskAt(t(s, 'k_disk')); return `${d.ph === 3 ? "읽기 완료" : d.phase}
랜덤 읽기 1회 ≈ ${M.RAND.toFixed(1)} ms`; }
      case 'sc_path': { const k = M.pathAt(t(s, 'k_path')).k; return `디스크 읽기: ${M.READS.length}회 중 ${k}회
/home/ana/notes.txt`; }
      case 'sc_inode': { const i = M.inodeAt(t(s, 'k_inode')).i, l = M.LOCS[i]; return `바이트 ${M.OFFS[i].toLocaleString('en-US')}：${l.label}
디스크 읽기 횟수：${l.reads}`; }
      case 'sc_layout': { const k = M.layoutAt(t(s, 'k_layout')).k; return `4 KB 블록 ${M.NBLK}개
덧붙이기: 쓰기 ${M.APPEND.length}회 중 ${k}회`; }
      case 'sc_journal': return `journaling\n${M.journalAt(t(s, 'k_journal')).step}`;
      case 'sc_raid': { const r = M.raidAt(t(s, 'k_raid')); return `RAID 5, 디스크 ${M.NDISK}개
${r.fail > 0.5 ? (r.rebuild >= M.STRIPES - 0.01 ? "디스크 1 재구성 완료" : "디스크 1 고장: 재구성 중") : "모든 디스크 정상"}`; }
    }
    return '';
  },
});
