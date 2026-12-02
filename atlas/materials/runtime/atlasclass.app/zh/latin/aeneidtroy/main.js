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
      case 'voyage': { const p = M.voyageU(M.U(s, 'voyage')); return `从特洛伊到台伯河:${M.STOPS.length}站
${p.go < 0.75 ? "第2和第3卷:埃涅阿斯的叙述" : "第1、6和7卷"}`; }
      case 'proem': return "《埃涅阿斯纪》1.1–11\n主题 · 呼告 · 提问";
      case 'meter': { const p = M.meterU(M.U(s, 'meter')), k = M.ROWS[Math.min(Math.floor(p.beat * 3), 2)].k; return `${k}:${M.PATTERN[k]} + ¯ ×
${12 + M.nDactyls(k)}个音节,${M.nDactyls(k)}个扬抑抑格`; }
      case 'order': return "1.4:A B A B\nsynchysis(交错语序)";
      case 'storm': return "1.105:praeruptus aquae mons\n这一行以单音节词结尾";
      case 'simile': return "qualis … Diana\ntalis erat Dido";
      case 'horse': return "2.49:timeo Danaos\net dona ferentis";
      case 'walls': { const h = M.horseAt(M.wallsU(M.U(s, 'walls')).roll); return h.halt >= 0 && h.halt < M.HALTS ? `第${h.halt + 1}次停顿,共${M.HALTS}次
arma dedere sonitum` : `城门口停${M.HALTS}次
quater … substitit`; }
    }
    return '';
  },
});
