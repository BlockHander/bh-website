// Chapter 7: searching, sorting and efficiency, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { memReadout } from '../run.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    if (page.scene === 'binary') { const { P, i } = M.binAt(u); return `pengecekan ${i + 1}: lo ${P.lo}, mid ${P.mid}, hi ${P.hi}
nums[${P.mid}] = ${P.v}, mencari ${M.TARGET}`; }
    if (M.SORTED.includes(page.scene)) { const st = M.SORTS[page.scene], { k } = M.seqAt(u, st.length); return `${k === 0 ? "sebelum diurutkan" : page.scene === 'merge' ? `penggabungan ${k} dari ${st.length - 1}` : `lintasan ${k} dari ${st.length - 1}`}\n[${st[k].xs.join(', ')}]`; }
    if (page.scene === 'grow') { const { n } = M.growAt(u); return `n = ${n.toFixed(1)}
${M.CURVES.map(C => `${C.name} ${C.f(n).toFixed(1)}`).join(' · ')}`; }
    return memReadout(M.T[page.scene], u);
  },
});
