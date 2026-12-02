// Chapter 4: the Aeneid, Books 1 and 2, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'voyage': { const p = M.voyageU(M.U(s, 'voyage')); return `從特洛伊到台伯河：${M.STOPS.length} 站
${p.go < 0.75 ? "第 2 和 3 卷：埃涅阿斯的故事" : "第 1、6 和 7 卷"}`; }
      case 'proem': return "《埃涅阿斯紀》1.1–11\n主題 · 呼求 · 問句";
      case 'meter': { const p = M.meterU(M.U(s, 'meter')), k = M.ROWS[Math.min(Math.floor(p.beat * 3), 2)].k; return `${k}：${M.PATTERN[k]} + ¯ ×
${12 + M.nDactyls(k)} 個音節，${M.nDactyls(k)} 個長短短格`; }
      case 'order': return "1.4：A B A B\n交錯詞序（synchysis）";
      case 'storm': return "1.105: praeruptus aquae mons\n詩行以單音節詞結尾";
      case 'simile': return "qualis … Diana\ntalis erat Dido";
      case 'horse': return "2.49: timeo Danaos\net dona ferentis";
      case 'walls': { const h = M.horseAt(M.wallsU(M.U(s, 'walls')).roll); return h.halt >= 0 && h.halt < M.HALTS ? `第 ${h.halt + 1} 次停頓，共 ${M.HALTS} 次
arma dedere sonitum` : `在城門停了 ${M.HALTS} 次
quater … substitit`; }
    }
    return '';
  },
});
