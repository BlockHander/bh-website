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
      case 'sc_disk': { const d = M.diskAt(t(s, 'k_disk')); return `${d.ph === 3 ? "रीड पूरा" : d.phase}
एक रैंडम रीड ≈ ${M.RAND.toFixed(1)} ms`; }
      case 'sc_path': { const k = M.pathAt(t(s, 'k_path')).k; return `डिस्क रीड: ${M.READS.length} में से ${k}
/home/ana/notes.txt`; }
      case 'sc_inode': { const i = M.inodeAt(t(s, 'k_inode')).i, l = M.LOCS[i]; return `बाइट ${M.OFFS[i].toLocaleString('en-US')}: ${l.label}
डिस्क रीड: ${l.reads}`; }
      case 'sc_layout': { const k = M.layoutAt(t(s, 'k_layout')).k; return `4 KB के ${M.NBLK} ब्लॉक
अपेंड: ${M.APPEND.length} में से ${k} राइट`; }
      case 'sc_journal': return `journaling\n${M.journalAt(t(s, 'k_journal')).step}`;
      case 'sc_raid': { const r = M.raidAt(t(s, 'k_raid')); return `RAID 5, ${M.NDISK} डिस्क
${r.fail > 0.5 ? (r.rebuild >= M.STRIPES - 0.01 ? "डिस्क 1 फिर से बन गई" : "डिस्क 1 खराब: दोबारा बन रही है") : "सभी डिस्क चालू"}`; }
    }
    return '';
  },
});
