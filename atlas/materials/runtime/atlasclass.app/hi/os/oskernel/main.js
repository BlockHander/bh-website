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
      case 'sc_share': return `चल रहा है: ${M.PROGS[M.shareAt(t(s, 'k_share')).run]}
स्लाइस ${M.SLICE} s (आकृति का समय)`;
      case 'sc_modes': { const m = M.modesAt(t(s, 'k_modes')); return m.half ? "सिस्टम कॉल: अनुमति है\nकर्नेल काम करता है" : `प्रिविलेज्ड इंस्ट्रक्शन
${m.hit > 0.5 ? "ट्रैप हुआ: प्रोग्राम रोका गया" : "यूज़र मोड में…"}`; }
      case 'sc_syscall': { const c = M.syscallAt(t(s, 'k_syscall')); return `${c.where}
rax = ${M.READ_NO} (read)`; }
      case 'sc_timer': { const m = M.timerAt(t(s, 'k_timer')); return `t = ${m.ms.toFixed(1)} ms
चल रहा है: ${m.run ? 'B' : 'A'} · हर ${M.TICK_MS} ms पर टिक`; }
      case 'sc_boot': return `stage: ${M.BOOT[M.bootAt(t(s, 'k_boot')).k][0]}`;
      case 'sc_designs': return `एक फ़ाइल रीड
क्रॉसिंग ${M.CROSS_MONO} बनाम ${M.CROSS_MICRO}`;
    }
    return '';
  },
});
