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
      case 'map': { const p = M.mapU(M.U(s, 'map')), e = M.EVENTS.filter(x => x.y <= p.year).at(-1); return `${Math.floor(p.year)}\n${e ? e.what : "グラナダ陥落、1492年"}`; }
      case 'frame': { const p = M.frameU(M.U(s, 'frame')), m = M.MASTERS[Math.min(Math.floor(p.walk), 6)]; return p.letter > 0.5 ? "Lázaro → Vuestra Merced\n“relate el caso”" : `Tratado ${m.t}: ${m.who}
${m.where}`; }
      case 'bull': { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return `${b.key}：${b.who} → ${b.to}
${M.BLOWS.length}のうち${M.BLOWS.indexOf(b) + 1}番目の打撃`; }
      case 'hunger': return M.hungerU(M.U(s, 'hunger')).cape > 0.5 ? `従士：${M.SQUIRE_DAYS}日間食べていない
parecer ≠ ser` : `司祭：玉ねぎ1個
${M.ONION_DAYS}日ごとに`;
      case 'summit': return "赤：彼が語るとおりの幸運\n青：私たちが判断する名誉";
      case 'lake': { const k = Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length); return `広場：サラマンカの${M.CITY.salamancas}倍
挙げた品：${M.GOODS.length}のうち${k}`; }
      case 'omens': { const p = M.omensU(M.U(s, 'omens')); return p.fall > 0.5 ? "Se ha perdido el pueblo mexica\n1521" : `${M.OMENS.length}のうち${Math.max(1, Math.min(Math.floor(p.lit + 0.5), 8))}番目の presagio`; }
      case 'sonnet': { const p = M.sonnetU(M.U(s, 'sonnet')); return `${M.SONNET.syl}音節のうち${Math.min(Math.round(p.count), M.SONNET.syl)}
ABBA ABBA CDE DCE`; }
      case 'venus': return `Botticelli, ${M.VENUS.year}
Garcilaso, Soneto XXIII`;
    }
    return '';
  },
});
