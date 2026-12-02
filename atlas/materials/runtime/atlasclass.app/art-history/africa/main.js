// Unit 6 of AP Art History: Africa, 1100–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${y} CE\n${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} of ${M.UNIT.works} works`; }
      case 'djenne': return `${M.monthOf(u)}\nplatform ${M.DJENNE.plat} m above the market`;
      case 'benin': return `chief ${Math.round(M.RANKS[0].h * 100)}%, warriors ${Math.round(M.RANKS[1].h * 100)}%\nattendants ${Math.round(M.RANKS[2].h * 100)}% of the height`;
      case 'stool': return `${M.tipU(u) > 0.5 ? 'on its side, on its own stool' : 'down from the sky'}\nnever sat on, never on the ground`;
      case 'ndop': return `${M.NDOP.cm} cm\nhead about a third of the figure`;
      case 'nkisi': return `a nail for each oath\n${M.NKISI.cm} cm`;
      case 'pwo': return 'a woman’s face\ndanced by a man';
      case 'ikenga': return 'horns: drive\nknife: the right hand';
      case 'aka': return 'beads: wealth\nelephant and leopard: the king';
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return 'mask and sitter\na portrait in performance';
      case 'sowei': return 'worn by women\nSande initiation';
      case 'lukasa': return `bead ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} of ${M.LUKASA.stops}\nread aloud, never the same twice`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `wall ${M.ZIMB.h} m high, ${M.ZIMB.len} m long\ntower ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
