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
      case 'map': return `Bitínia e Ponto
Plínio governador, ${M.GOVERNOR[0]}–${M.GOVERNOR[1]} d.C.`;
      case 'africa': { const p = M.africaU(M.U(s, 'africa')), k = p.told.filter(t => t > 0.5).length; return `previu: ${k} de ${M.PROPHECY.length}
Facta sunt omnia`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return p.dig > 0.5 ? "ossa inserta catenis\ncollecta publice sepeliuntur" : p.walk > 0.05 ? "ibat illa lento gradu\nquasi gravis vinculis" : "concuti ferrum\nvincula moveri"; }
      case 'hair': return "capilli iacentes\nreperiuntur";
      case 'aqueduct': return `Nicomédia: ${n0(M.NICO_TOTAL)} sestércios desperdiçados
Sinope: água do ${M.SINOPE_MILES}º marco`;
      case 'ladder': return "peregrinus → alexandrino\n→ cidadão romano";
      case 'letters': return `até ${M.PER_DAY} cartas por dia
singulis vel etiam binis`;
    }
    return '';
  },
});
