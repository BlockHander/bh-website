// Chapter 2: El siglo XVI, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')), e = M.EVENTS.filter(x => x.y <= p.year).at(-1); return `${Math.floor(p.year)}\n${e ? e.what : "1492 年格拉納達陷落"}`; }
      case 'frame': { const p = M.frameU(M.U(s, 'frame')), m = M.MASTERS[Math.min(Math.floor(p.walk), 6)]; return p.letter > 0.5 ? "Lázaro → Vuestra Merced\n“relate el caso”" : `Tratado ${m.t}: ${m.who}
${m.where}`; }
      case 'bull': { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return `${b.key}:${b.who} → ${b.to}⏎第 ${M.BLOWS.indexOf(b) + 1} 擊,共 ${M.BLOWS.length} 擊`; }
      case 'hunger': return M.hungerU(M.U(s, 'hunger')).cape > 0.5 ? `侍從:${M.SQUIRE_DAYS} 天沒吃東西⏎parecer ≠ ser` : `神父:一顆洋蔥⏎每 ${M.ONION_DAYS} 天`;
      case 'summit': return "紅色:他自述的命運⏎藍色:我們評斷的名譽";
      case 'lake': { const k = Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length); return `廣場:${M.CITY.salamancas} × 薩拉曼卡⏎列出的貨物:${k} / ${M.GOODS.length}`; }
      case 'omens': { const p = M.omensU(M.U(s, 'omens')); return p.fall > 0.5 ? "Se ha perdido el pueblo mexica\n1521" : `presagio ${Math.max(1, Math.min(Math.floor(p.lit + 0.5), 8))} / ${M.OMENS.length}`; }
      case 'sonnet': { const p = M.sonnetU(M.U(s, 'sonnet')); return `第 ${Math.min(Math.round(p.count), M.SONNET.syl)} 個,共 ${M.SONNET.syl} 個音節⏎ABBA ABBA CDE DCE`; }
      case 'venus': return `Botticelli, ${M.VENUS.year}
Garcilaso, Soneto XXIII`;
    }
    return '';
  },
});
