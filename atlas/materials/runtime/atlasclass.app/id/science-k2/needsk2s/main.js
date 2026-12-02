// Chapter 3 of Science K–2: what living things need, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return M.drink0(c) > 0.9 ? "kelinci: minum" : "kelinci: pergi mencari air";
      case 'plants': return `hari ke-${M.day1(c)}
disiram ${M.wet1(c)} cm   kering ${M.dry1(c)} cm`;
      case 'animals': return `rabbit: ${M.where2(c)}`;
      case 'change': return M.lift3(c) > 0.5 ? "trotoar terangkat\nlubang tergali" : "akar tumbuh\nmenggali";
      case 'system': { const [a, b, w] = M.LINKS4[M.link4(c)]; return `${w}\n${a} → ${b}`; }
      case 'help': return `${M.inBin5(c)} di tempat sampah
${M.TREES5} pohon ditanam`;
    }
    return '';
  },
});
