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
      case 'ramp': return `let go from ${M.HIGH[0]} cm: cup slides ${M.HIGH[1]} cm\nlet go from ${M.LOW[0]} cm: cup slides ${M.LOW[1]} cm`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `rolling ${a} · hit ${b} · sound and heat ${l}\ntotal ${a + b + l} (made-up units)`; }
      case 'circuit': return M.isOn(c) ? 'switch closed: the loop is whole\nthe bulb lights' : 'switch open: the loop is broken\nthe bulb is dark';
      case 'device': return `light → electrical → motion\ndesign ${M.BEST}: ${best[2]} turns a minute, $${best[3]}`;
      case 'sources': return `fossil fuels ${M.FOSSIL}% of U.S. energy\nrenewable ${M.SOURCES.at(-1).pct}% (2023)`;
    }
    return '';
  },
});
