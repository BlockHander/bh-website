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
      case 'map': return `比提尼亞-本都
普林尼任總督，西元 ${M.GOVERNOR[0]}–${M.GOVERNOR[1]} 年`;
      case 'africa': { const p = M.africaU(M.U(s, 'africa')), k = p.told.filter(t => t > 0.5).length; return `已預言：${M.PROPHECY.length} 件中的 ${k} 件
Facta sunt omnia`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return p.dig > 0.5 ? "ossa inserta catenis\ncollecta publice sepeliuntur" : p.walk > 0.05 ? "ibat illa lento gradu\nquasi gravis vinculis" : "concuti ferrum\nvincula moveri"; }
      case 'hair': return "capilli iacentes\nreperiuntur";
      case 'aqueduct': return `尼科米底亞：浪費了 ${n0(M.NICO_TOTAL)} 塞斯特提烏斯
錫諾普：水來自第 ${M.SINOPE_MILES} 個里程碑`;
      case 'ladder': return "peregrinus → 亞歷山大城公民\n→ 羅馬公民";
      case 'letters': return `每天最多 ${M.PER_DAY} 封信
singulis vel etiam binis`;
    }
    return '';
  },
});
