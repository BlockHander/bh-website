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
      case 'trade': { const r = M.crossNow(c); return `${r.name}：合衆国への到着者の${r.share}%
${r.portName}から出航`; }
      case 'ship': return `${M.journeyNow(c).name}
描かれた人数：${M.BROOKS.drawn}人中${M.shipFill(c)}人`;
      case 'dom': { const y = M.domYear(c); return `${Math.round(y)}
合衆国で奴隷にされた人々：${n(M.lerpSeries(M.CENSUS, y, 2))}`; }
      case 'eco': { const y = M.ecoYear(c); return `${Math.round(y)}   奴隷にされた人々 ${n(M.lerpSeries(M.CENSUS, y, 2))}
綿花 ${y < 1800 ? '—' : `${n(M.lerpSeries(M.COTTON, Math.min(y, 1850)) * 1000)} bales${y > 1850 ? ' (1850)' : ''}`}`; }
      case 'law': { const y = M.lawYear(c), e = M.lawAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.short}` : ''}`; }
      case 'cult': { const o = M.objNow(c); return `${o.name}\n${o.note}`; }
      case 'revolt': { const y = M.revYear(c), e = M.revAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'maroon': { const m = M.maroonNow(c); return `${m.name}\n${m.note}`; }
      case 'emig': { const e = M.emigNow(c); return `${e.y}：${e.name}へ
${e.who}`; }
      case 'ugrr': return `自由に達した人々：推定${n(M.UGRR.reached)}
逃亡奴隷法 ${M.UGRR.fsa.join(' and ')}`;
      case 'shelf': { const b = M.bookNow(c); return `${b.y}: ${b.title}\n${b.who}`; }
      case 'war': return `兵士：${n(M.USCT.total)}人中${n(M.soldiersIn(c))}人
給与：$${M.USCT.payBlack} 対 $${M.USCT.payWhite}（${M.USCT.equalPay}まで）`;
      case 'days': { const e = M.dayNow(c); return e ? `${e.name}\n${e.what}, ${e.y}` : "1月1日"; }
      default: return '';
    }
  },
});
