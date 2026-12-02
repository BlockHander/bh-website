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
      case 'sc_threads': return "satu proses, dua bebenang\nheap dikongsi, tindanan sendiri";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `langkah ${k} daripada ${M.ORDER.length}
counter = ${k ? M.STEPS[k - 1].mem : M.START} (mahu ${M.WANT})`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `kunci dipegang oleh: ${M.holder(l) ?? 'nobody'}
${l.bSpin > 0.5 ? "B berputar" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `kiraan ${Math.round(c.n)} daripada ${M.SLOTS}
${c.full ? "penghasil tidur" : c.empty ? "pengguna tidur" : "kedua-duanya berjalan"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `langkah ${b.toFixed(1)}
semafor = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "satu susunan kunci\ntiada kebuntuan" : `susunan bertentangan
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
