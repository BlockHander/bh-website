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
      case 'map': return `Bithynia-Pontus
Pliny menjabat gubernur, ${M.GOVERNOR[0]}–${M.GOVERNOR[1]} M`;
      case 'africa': { const p = M.africaU(M.U(s, 'africa')), k = p.told.filter(t => t > 0.5).length; return `diramalkan: ${k} dari ${M.PROPHECY.length}
Facta sunt omnia`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return p.dig > 0.5 ? "ossa inserta catenis\ncollecta publice sepeliuntur" : p.walk > 0.05 ? "ibat illa lento gradu\nquasi gravis vinculis" : "concuti ferrum\nvincula moveri"; }
      case 'hair': return "capilli iacentes\nreperiuntur";
      case 'aqueduct': return `Nicomedia: ${n0(M.NICO_TOTAL)} sesterces terbuang
Sinope: air dari penanda mil ke-${M.SINOPE_MILES}`;
      case 'ladder': return "peregrinus → warga Alexandria\n→ warga Romawi";
      case 'letters': return `hingga ${M.PER_DAY} surat sehari
singulis vel etiam binis`;
    }
    return '';
  },
});
