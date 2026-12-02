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
      case 'map': return `비티니아-폰투스
총독 플리니우스, 기원후 ${M.GOVERNOR[0]}–${M.GOVERNOR[1]}년`;
      case 'africa': { const p = M.africaU(M.U(s, 'africa')), k = p.told.filter(t => t > 0.5).length; return `예언된 것: ${M.PROPHECY.length}개 중 ${k}개
Facta sunt omnia`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return p.dig > 0.5 ? "ossa inserta catenis\ncollecta publice sepeliuntur" : p.walk > 0.05 ? "ibat illa lento gradu\nquasi gravis vinculis" : "concuti ferrum\nvincula moveri"; }
      case 'hair': return "capilli iacentes\nreperiuntur";
      case 'aqueduct': return `니코메디아: ${n0(M.NICO_TOTAL)}세스테르티우스 낭비
시노페: ${M.SINOPE_MILES}번째 이정표에서 끌어온 물`;
      case 'ladder': return "peregrinus → 알렉산드리아 시민\n→ 로마 시민";
      case 'letters': return `하루 최대 ${M.PER_DAY}통
singulis vel etiam binis`;
    }
    return '';
  },
});
