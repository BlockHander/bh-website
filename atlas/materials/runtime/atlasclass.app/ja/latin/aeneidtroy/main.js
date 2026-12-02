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
      case 'voyage': { const p = M.voyageU(M.U(s, 'voyage')); return `トロイアからテヴェレ川へ:${M.STOPS.length}か所
${p.go < 0.75 ? "第2巻と第3巻:アエネーアースの物語" : "第1巻、第6巻、第7巻"}`; }
      case 'proem': return "アエネーイス 1.1–11\n主題 · 呼びかけ · 問い";
      case 'meter': { const p = M.meterU(M.U(s, 'meter')), k = M.ROWS[Math.min(Math.floor(p.beat * 3), 2)].k; return `${k}:${M.PATTERN[k]} + ¯ ×
${12 + M.nDactyls(k)}音節、ダクテュルス${M.nDactyls(k)}個`; }
      case 'order': return "1.4:A B A B\nシュンキュシス";
      case 'storm': return "1.105: praeruptus aquae mons\n行は1音節で終わる";
      case 'simile': return "qualis … Diana\ntalis erat Dido";
      case 'horse': return "2.49: timeo Danaos\net dona ferentis";
      case 'walls': { const h = M.horseAt(M.wallsU(M.U(s, 'walls')).roll); return h.halt >= 0 && h.halt < M.HALTS ? `${M.HALTS}回中${h.halt + 1}回目の停止
arma dedere sonitum` : `門で${M.HALTS}回の停止
quater … substitit`; }
    }
    return '';
  },
});
