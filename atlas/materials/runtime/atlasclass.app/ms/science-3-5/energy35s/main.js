// Chapter 4: energy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: both cups pushed, the hit ball rolling, the bulb lit
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'ramp': return `dilepaskan dari ${M.HIGH[0]} cm: cawan menggelongsor ${M.HIGH[1]} cm
dilepaskan dari ${M.LOW[0]} cm: cawan menggelongsor ${M.LOW[1]} cm`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `bergolek ${a} · terlanggar ${b} · bunyi dan haba ${l}
jumlah ${a + b + l} (unit rekaan)`; }
      case 'circuit': return M.isOn(c) ? "suis ditutup: gelung lengkap\nmentol menyala" : "suis dibuka: gelung terputus\nmentol gelap";
      case 'device': return `cahaya → elektrik → gerakan
reka bentuk ${M.BEST}: ${best[2]} putaran seminit, $${best[3]}`;
      case 'sources': return `bahan api fosil ${M.FOSSIL}% daripada tenaga AS
boleh diperbaharui ${M.SOURCES.at(-1).pct}% (2023)`;
    }
    return '';
  },
});
