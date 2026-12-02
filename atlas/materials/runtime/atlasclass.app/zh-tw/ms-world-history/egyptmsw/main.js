// World History 6–7, chapter 3: ancient Egypt and Kush, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['unite', 'kush'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 14 : clock }),   // 14 s: the crops up, the pyramid half built, Egypt united, Kush's army in Egypt
  readout({ c }, page) {
    switch (page.scene) {
      case 'map':
        if (page.look.kush > 0.5) return `庫施征服埃及:約 ${M.bce(M.KUSH.piye)}
第 25 王朝`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `約 ${M.bce(M.UNITE)}
上埃及與下埃及統一` : "上埃及與下埃及\n兩個王國";
        return `尼羅河:約 ${M.k(M.NILE_KM)} 公里
向北流`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? "稱量心臟\n心臟對羽毛" : `第 ${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)} 層,共 ${M.BUILD.courses} 層(圖中)
真實的高約 ${M.KHUFU.h} 公尺`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : "王國之間"}`; }
      default: return '';
    }
  },
});
