// Chapter 2 of AP African American Studies: Freedom, Enslavement, and Resistance, 16th century–1865, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = M.n;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['trade', 'dom', 'revolt', 'maroon', 'emig', 'ugrr'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'trade': { const r = M.crossNow(c); return `${r.name}: 미국 도착자의 ${r.share}%
${r.portName}에서 선적`; }
      case 'ship': return `${M.journeyNow(c).name}
그려진 사람: ${M.BROOKS.drawn}명 중 ${M.shipFill(c)}명`;
      case 'dom': { const y = M.domYear(c); return `${Math.round(y)}
미국의 노예: ${n(M.lerpSeries(M.CENSUS, y, 2))}`; }
      case 'eco': { const y = M.ecoYear(c); return `${Math.round(y)}   노예 ${n(M.lerpSeries(M.CENSUS, y, 2))}
면화 ${y < 1800 ? '—' : `${n(M.lerpSeries(M.COTTON, Math.min(y, 1850)) * 1000)} bales${y > 1850 ? ' (1850)' : ''}`}`; }
      case 'law': { const y = M.lawYear(c), e = M.lawAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.short}` : ''}`; }
      case 'cult': { const o = M.objNow(c); return `${o.name}\n${o.note}`; }
      case 'revolt': { const y = M.revYear(c), e = M.revAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'maroon': { const m = M.maroonNow(c); return `${m.name}\n${m.note}`; }
      case 'emig': { const e = M.emigNow(c); return `${e.y}: ${e.name}행
${e.who}`; }
      case 'ugrr': return `자유에 이름: 추정 ${n(M.UGRR.reached)}
도망노예법 ${M.UGRR.fsa.join(' and ')}`;
      case 'shelf': { const b = M.bookNow(c); return `${b.y}: ${b.title}\n${b.who}`; }
      case 'war': return `병사: ${n(M.USCT.total)} 중 ${n(M.soldiersIn(c))}
급여: $${M.USCT.payBlack} 대 $${M.USCT.payWhite}, ${M.USCT.equalPay}까지`;
      case 'days': { const e = M.dayNow(c); return e ? `${e.name}\n${e.what}, ${e.y}` : "1월 1일"; }
      default: return '';
    }
  },
});
