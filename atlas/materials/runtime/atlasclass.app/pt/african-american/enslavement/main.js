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
      case 'trade': { const r = M.crossNow(c); return `${r.name}: ${r.share}% das chegadas aos EUA
embarcados de ${r.portName}`; }
      case 'ship': return `${M.journeyNow(c).name}
desenhadas: ${M.shipFill(c)} de ${M.BROOKS.drawn} pessoas`;
      case 'dom': { const y = M.domYear(c); return `${Math.round(y)}
escravizados nos EUA: ${n(M.lerpSeries(M.CENSUS, y, 2))}`; }
      case 'eco': { const y = M.ecoYear(c); return `${Math.round(y)}   escravizados ${n(M.lerpSeries(M.CENSUS, y, 2))}
algodão ${y < 1800 ? '—' : `${n(M.lerpSeries(M.COTTON, Math.min(y, 1850)) * 1000)} bales${y > 1850 ? ' (1850)' : ''}`}`; }
      case 'law': { const y = M.lawYear(c), e = M.lawAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.short}` : ''}`; }
      case 'cult': { const o = M.objNow(c); return `${o.name}\n${o.note}`; }
      case 'revolt': { const y = M.revYear(c), e = M.revAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'maroon': { const m = M.maroonNow(c); return `${m.name}\n${m.note}`; }
      case 'emig': { const e = M.emigNow(c); return `${e.y}: para ${e.name}
${e.who}`; }
      case 'ugrr': return `chegaram à liberdade: cerca de ${n(M.UGRR.reached)}
Leis do Escravo Fugitivo ${M.UGRR.fsa.join(' and ')}`;
      case 'shelf': { const b = M.bookNow(c); return `${b.y}: ${b.title}\n${b.who}`; }
      case 'war': return `soldados: ${n(M.soldiersIn(c))} de ${n(M.USCT.total)}
soldo: $${M.USCT.payBlack} contra $${M.USCT.payWhite} até ${M.USCT.equalPay}`;
      case 'days': { const e = M.dayNow(c); return e ? `${e.name}\n${e.what}, ${e.y}` : "1 de janeiro"; }
      default: return '';
    }
  },
});
