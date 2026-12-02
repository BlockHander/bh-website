// Chapter 3: Pliny's letters on ghosts, to Trajan and to Calpurnia, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return `Bithynia-Pontus\nPliny governor, ${M.GOVERNOR[0]}–${M.GOVERNOR[1]} CE`;
      case 'africa': { const p = M.africaU(M.U(s, 'africa')), k = p.told.filter(t => t > 0.5).length; return `foretold: ${k} of ${M.PROPHECY.length}\nFacta sunt omnia`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return p.dig > 0.5 ? 'ossa inserta catenis\ncollecta publice sepeliuntur' : p.walk > 0.05 ? 'ibat illa lento gradu\nquasi gravis vinculis' : 'concuti ferrum\nvincula moveri'; }
      case 'hair': return 'capilli iacentes\nreperiuntur';
      case 'aqueduct': return `Nicomedia: ${n0(M.NICO_TOTAL)} sesterces wasted\nSinope: water from the ${M.SINOPE_MILES}th milestone`;
      case 'ladder': return 'peregrinus → Alexandrian\n→ Roman citizen';
      case 'letters': return `up to ${M.PER_DAY} letters a day\nsingulis vel etiam binis`;
    }
    return '';
  },
});
