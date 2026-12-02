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
      case 'voyage': { const p = M.voyageU(M.U(s, 'voyage')); return `트로이에서 티베리스강까지: 기착지 ${M.STOPS.length}곳
${p.go < 0.75 ? "2–3권: 아이네아스의 이야기" : "1, 6, 7권"}`; }
      case 'proem': return "아이네이스 1.1–11\n주제 · 기원 · 물음";
      case 'meter': { const p = M.meterU(M.U(s, 'meter')), k = M.ROWS[Math.min(Math.floor(p.beat * 3), 2)].k; return `${k}: ${M.PATTERN[k]} + ¯ ×
${12 + M.nDactyls(k)}음절, 장단단격 ${M.nDactyls(k)}개`; }
      case 'order': return "1.4: A B A B\nsynchysis";
      case 'storm': return "1.105: praeruptus aquae mons\n행이 한 음절로 끝난다";
      case 'simile': return "qualis … Diana\ntalis erat Dido";
      case 'horse': return "2.49: timeo Danaos\net dona ferentis";
      case 'walls': { const h = M.horseAt(M.wallsU(M.U(s, 'walls')).roll); return h.halt >= 0 && h.halt < M.HALTS ? `멈춤 ${h.halt + 1}/${M.HALTS}
arma dedere sonitum` : `성문에서 ${M.HALTS}번 멈춤
quater … substitit`; }
    }
    return '';
  },
});
