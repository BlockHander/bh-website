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
        if (page.look.kush > 0.5) return `쿠시가 이집트를 정복함: 약 ${M.bce(M.KUSH.piye)}
제25왕조`;
        if (page.look.unite > 0.5) return M.united(c) > 0.5 ? `약 ${M.bce(M.UNITE)}
상이집트와 하이집트가 통일됨` : "상이집트와 하이집트\n두 왕국";
        return `나일강: 약 ${M.k(M.NILE_KM)}km
북쪽으로 흐름`;
      case 'nile': return M.season(c);
      case 'pyr': return page.lit === 'heart' ? "심장의 무게 재기\n심장 대 깃털" : `${M.BUILD.courses}층 중 ${Math.min(M.BUILD.courses, Math.floor(M.laid(c)) + 1)}번째 층(그림)
실제 피라미드: 높이 약 ${M.KHUFU.h}m`;
      case 'time': { const y = M.tlYear(c), K = M.kingdomAt(y); return `${M.bce(Math.round(y / 10) * 10)}\n${K ? K.name : "왕국과 왕국 사이"}`; }
      default: return '';
    }
  },
});
