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
      case 'sc_disk': { const d = M.diskAt(t(s, 'k_disk')); return `${d.ph === 3 ? "bacaan selesai" : d.phase}
satu bacaan rawak ≈ ${M.RAND.toFixed(1)} ms`; }
      case 'sc_path': { const k = M.pathAt(t(s, 'k_path')).k; return `bacaan cakera: ${k} daripada ${M.READS.length}
/home/ana/notes.txt`; }
      case 'sc_inode': { const i = M.inodeAt(t(s, 'k_inode')).i, l = M.LOCS[i]; return `bait ${M.OFFS[i].toLocaleString('en-US')}: ${l.label}
bacaan cakera: ${l.reads}`; }
      case 'sc_layout': { const k = M.layoutAt(t(s, 'k_layout')).k; return `${M.NBLK} blok 4 KB
penambahan: ${k} daripada ${M.APPEND.length} penulisan`; }
      case 'sc_journal': return `journaling\n${M.journalAt(t(s, 'k_journal')).step}`;
      case 'sc_raid': { const r = M.raidAt(t(s, 'k_raid')); return `RAID 5, ${M.NDISK} cakera
${r.fail > 0.5 ? (r.rebuild >= M.STRIPES - 0.01 ? "cakera 1 dibina semula" : "cakera 1 gagal: sedang dibina semula") : "semua cakera berfungsi"}`; }
    }
    return '';
  },
});
