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
      case 'ramp': return `${M.HIGH[0]} cm से छोड़ा: कप ${M.HIGH[1]} cm खिसका
${M.LOW[0]} cm से छोड़ा: कप ${M.LOW[1]} cm खिसका`;
      case 'crash': { const [a, b, l] = M.bars2(c); return `लुढ़कना ${a} · टक्कर ${b} · ध्वनि और ऊष्मा ${l}
कुल ${a + b + l} (काल्पनिक इकाइयाँ)`; }
      case 'circuit': return M.isOn(c) ? "स्विच बंद: घेरा पूरा है\nबल्ब जलता है" : "स्विच खुला: घेरा टूटा है\nबल्ब बुझा है";
      case 'device': return `प्रकाश → विद्युत → गति
डिज़ाइन ${M.BEST}: प्रति मिनट ${best[2]} चक्कर, $${best[3]}`;
      case 'sources': return `अमेरिका की ऊर्जा का ${M.FOSSIL}% जीवाश्म ईंधन
नवीकरणीय ${M.SOURCES.at(-1).pct}% (2023)`;
    }
    return '';
  },
});
