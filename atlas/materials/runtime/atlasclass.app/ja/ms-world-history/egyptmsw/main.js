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
        if (page.look.kush > 0.5) return `クシュがエジプトを征服：約${M.bce(M.KUSH.piye)}
第25王朝`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `約${M.bce(M.UNITE)}
上エジプトと下エジプトの統一` : "上エジプトと下エジプト\n2つの王国";
        return `ナイル川：約${M.k(M.NILE_KM)}km
北へ流れる`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? "心臓の計量\n心臓と羽根" : `描かれた段${M.BUILD.courses}のうち${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)}段目
実物：高さ約${M.KHUFU.h}m`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : "王国と王国のあいだ"}`; }
      default: return '';
    }
  },
});
