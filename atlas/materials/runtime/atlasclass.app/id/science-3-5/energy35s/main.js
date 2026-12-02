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
      case 'ramp': return `dilepas dari ${M.HIGH[0]} cm: gelas bergeser ${M.HIGH[1]} cm
dilepas dari ${M.LOW[0]} cm: gelas bergeser ${M.LOW[1]} cm`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `menggelinding ${a} · tabrakan ${b} · bunyi dan panas ${l}
total ${a + b + l} (satuan rekaan)`; }
      case 'circuit': return M.isOn(c) ? "saklar tertutup: rangkaian utuh\nlampu menyala" : "saklar terbuka: rangkaian terputus\nlampu mati";
      case 'device': return `cahaya → listrik → gerak
rancangan ${M.BEST}: ${best[2]} putaran per menit, $${best[3]}`;
      case 'sources': return `bahan bakar fosil ${M.FOSSIL}% energi AS
terbarukan ${M.SOURCES.at(-1).pct}% (2023)`;
    }
    return '';
  },
});
