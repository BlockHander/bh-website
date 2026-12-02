// Chapter 7 of AP World History: global conflict, c. 1900–present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');
// readout lines wrapped short, so a long event never runs under the hint at the figure's foot
const wrap = (s, w = 44) => s.split('\n').map(line => line.split(' ').reduce((out, word) => { const l = out[out.length - 1]; if (l && (l + ' ' + word).length <= w) out[out.length - 1] = `${l} ${word}`; else out.push(word); return out; }, []).join('\n')).join('\n');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['pre', 'war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout: (s, page) => wrap(text(s, page)),
});

function text({ c }, page) {
  switch (page.scene) {
    case 'fall': { const y = M.fallYear(c), e = M.fallEvent(y); return `${Math.floor(y)}${e ? `\n${e.text}` : ''}`; }
    case 'july': { const t = M.julyDate(c), e = M.julyEvent(t); return `${M.dayText(t)}\n${e ? e.text : ''}`; }
    case 'ww1': { const t = M.ww1Date(c), e = M.ww1Event(t); return `${M.monthText(t)}\n${e ? e.text : ''}`; }
    case 'spiral': { const y = M.spiralYear(c); return `${M.monthText(y)}: importações de 75 países, US$ ${n(M.tradeAt(y))} milhões
janeiro de 1929 → janeiro de 1933: −${Math.round(M.TRADE_FALL * 100)}%`; }
    case 'peace': { const y = M.peaceYear(c), e = M.peaceEvent(y); return `${M.monthText(y)}\n${e ? e.text : ''}`; }
    case 'axis': { const t = M.axisDate(c, page.look), e = M.axisEvent(t); return `${M.monthText(t)}\n${e && e.t >= M.axisWindow(page.look)[0] - 0.5 ? e.text : ''}`; }
    case 'atro': { const y = M.atroYear(c), a = M.atroNow(y); return `${Math.floor(y)}\n${a ? `${a.name}, ${M.yearsOf(a)}: estimativas de ${a.lo}–${a.hi} milhões` : ' '}`; }
    case 'cause': { const k = M.linkNow(c); return k >= 0 ? `${M.nodeOf(M.LINKS[k][0]).name} → ${M.nodeOf(M.LINKS[k][1]).name}` : ' '; }
    default: return '';
  }
}
