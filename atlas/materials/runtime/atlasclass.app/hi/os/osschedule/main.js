// Chapter 3 of Operating Systems: CPU scheduling, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f1 = x => (Math.round(x * 10) / 10).toString();
const running = (r, now) => r.slices.find(x => now >= x.t0 && now < x.t1)?.job ?? '—';

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 14.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const sw = (k, end) => M.sweep(t(s, k), M.RUN[k], end).now;
    switch (page.scene) {
      case 'sc_metrics': { const n = sw('k_metrics', 120); return `t = ${n.toFixed(0)} ms · चल रहा है ${running(M.FIFO, n)}
औसत टर्नअराउंड ${f1(M.FIFO_T)} ms`; }
      case 'sc_sjf': return `औसत टर्नअराउंड
FIFO ${f1(M.FIFO_T)} · SJF ${f1(M.SJF_T)} ms`;
      case 'sc_stcf': return `औसत टर्नअराउंड
SJF ${f1(M.SJF_LATE_T)} · STCF ${f1(M.STCF_T)} ms`;
      case 'sc_rr': return `रिस्पॉन्स SJF ${f1(M.SJF_EQ_R)} · RR ${f1(M.RR_R)} ms
टर्नअराउंड SJF ${f1(M.SJF_EQ_T)} · RR ${f1(M.RR_T)} ms`;
      case 'sc_mlfq': return `CPU-बाउंड जॉब: Q${M.LEVELS.length - 1 - M.mlfqAt(t(s, 'k_mlfq')).long}
इंटरैक्टिव जॉब: Q${M.LEVELS.length - 1}`;
      case 'sc_share': { const p = M.shareAt(t(s, 'k_share')); return `ड्रॉ ${p.n} · A ${p.a}, B ${p.n - p.a}
अपेक्षित A ${M.TICKETS.A}%`; }
    }
    return '';
  },
});
