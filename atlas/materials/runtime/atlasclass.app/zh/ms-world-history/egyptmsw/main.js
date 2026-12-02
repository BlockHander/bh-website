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
        if (page.look.kush > 0.5) return `库施征服埃及：约 ${M.bce(M.KUSH.piye)}
第 25 王朝`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `约 ${M.bce(M.UNITE)}
上埃及和下埃及统一` : "上埃及和下埃及\n两个王国";
        return `尼罗河：约 ${M.k(M.NILE_KM)} 千米
向北流`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? "称量心脏\n用心脏对比羽毛" : `第 ${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)} 层，共 ${M.BUILD.courses} 层（图中所画）
真实的金字塔：约 ${M.KHUFU.h} 米高`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : "各王国之间"}`; }
      default: return '';
    }
  },
});
