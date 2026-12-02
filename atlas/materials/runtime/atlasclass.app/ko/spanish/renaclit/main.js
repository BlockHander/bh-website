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
      case 'map': { const p = M.mapU(M.U(s, 'map')), e = M.EVENTS.filter(x => x.y <= p.year).at(-1); return `${Math.floor(p.year)}\n${e ? e.what : "1492년 그라나다 함락"}`; }
      case 'frame': { const p = M.frameU(M.U(s, 'frame')), m = M.MASTERS[Math.min(Math.floor(p.walk), 6)]; return p.letter > 0.5 ? "Lázaro → Vuestra Merced\n“relate el caso”" : `Tratado ${m.t}: ${m.who}
${m.where}`; }
      case 'bull': { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return `${b.key}: ${b.who} → ${b.to}
${M.BLOWS.length}번 중 ${M.BLOWS.indexOf(b) + 1}번째 타격`; }
      case 'hunger': return M.hungerU(M.U(s, 'hunger')).cape > 0.5 ? `종자: ${M.SQUIRE_DAYS}일 굶음
parecer ≠ ser` : `사제: 양파 하나
${M.ONION_DAYS}일마다`;
      case 'summit': return "빨간색: 그가 이야기하는 운수\n파란색: 우리가 판단하는 명예";
      case 'lake': { const k = Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length); return `광장: 살라망카의 ${M.CITY.salamancas}배
나열한 물건: ${M.GOODS.length}개 중 ${k}개`; }
      case 'omens': { const p = M.omensU(M.U(s, 'omens')); return p.fall > 0.5 ? "Se ha perdido el pueblo mexica\n1521" : `presagio ${Math.max(1, Math.min(Math.floor(p.lit + 0.5), 8))} / ${M.OMENS.length}`; }
      case 'sonnet': { const p = M.sonnetU(M.U(s, 'sonnet')); return `${M.SONNET.syl}음절 중 ${Math.min(Math.round(p.count), M.SONNET.syl)}`; }
      case 'venus': return `Botticelli, ${M.VENUS.year}
Garcilaso, Soneto XXIII`;
    }
    return '';
  },
});
