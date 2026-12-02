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
      case 'sc_disk': { const d = M.diskAt(t(s, 'k_disk')); return `${d.ph === 3 ? "読み出し完了" : d.phase}
ランダム読み出し1回 ≈ ${M.RAND.toFixed(1)} ms`; }
      case 'sc_path': { const k = M.pathAt(t(s, 'k_path')).k; return `ディスク読み出し：${k} 回中 ${M.READS.length} 回
/home/ana/notes.txt`; }
      case 'sc_inode': { const i = M.inodeAt(t(s, 'k_inode')).i, l = M.LOCS[i]; return `バイト ${M.OFFS[i].toLocaleString('en-US')}：${l.label}
ディスク読み取り回数：${l.reads}`; }
      case 'sc_layout': { const k = M.layoutAt(t(s, 'k_layout')).k; return `4 KB のブロック ${M.NBLK} 個
追記：${k} 回中 ${M.APPEND.length} 回の書き込み`; }
      case 'sc_journal': return `journaling\n${M.journalAt(t(s, 'k_journal')).step}`;
      case 'sc_raid': { const r = M.raidAt(t(s, 'k_raid')); return `RAID 5、ディスク ${M.NDISK} 台
${r.fail > 0.5 ? (r.rebuild >= M.STRIPES - 0.01 ? "ディスク 1 を再構築済み" : "ディスク 1 が故障：再構築中") : "全ディスク稼働中"}`; }
    }
    return '';
  },
});
