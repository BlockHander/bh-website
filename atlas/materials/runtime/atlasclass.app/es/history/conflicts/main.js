// Chapter 8 of AP European History: 20th-century global conflicts, c. 1914–present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

// readout lines wrapped short, so a long event never runs under the hint at the figure's foot
const wrap = (s, w = 44) => s.split('\n').map(line => line.split(' ').reduce((out, word) => { const l = out[out.length - 1]; if (l && (l + ' ' + word).length <= w) out[out.length - 1] = `${l} ${word}`; else out.push(word); return out; }, []).join('\n')).join('\n');

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: ['pre', 'war', 'peak'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout: (s, page) => wrap(text(s, page)),
});

function text({ c }, page) {
  switch (page.scene) {
    case 'front': { const t = M.frontDate(c), e = M.frontEvent(t); return `${t < M.FRONTCLOCK.a1 ? M.dayText(t) : M.monthText(t)}\n${e ? e.text : ''}`; }
    case 'trench': return M.trenchPhase(c).text;
    case 'russia': { const y = M.russiaYear(c), e = M.russiaEvent(y); return `${M.monthText(y)}\n${e ? e.text : ''}`; }
    case 'peace': { const y = M.peaceYear(c), e = M.peaceEvent(y); return `${M.monthText(y)}\n${e ? e.text : ''}`; }
    case 'slump': { const y = Math.min(Math.floor(M.slumpYear(c)), 1933), i = y - 1929; return `${y}: ${M.UNEMP.series.map(s => `${s.name} ${s.v[i]}%`).join(' · ')}\n${M.SLUMP_EVENTS[i].text}`; }
    case 'dict': { const y = M.dictYear(c), d = M.dictNow(y); return `${Math.floor(y)}\n${d ? `${d.name}, ${M.monthText(d.t)}: ${d.who}` : "parlamentos casi en todas partes"}`; }
    case 'axis': { const t = M.axisDate(c, page.look), e = M.axisEvent(t); return `${M.monthText(t)}\n${e && e.t >= M.axisWindow(page.look)[0] - 0.5 ? e.text : ''}`; }
    case 'holo': { const y = M.holoYear(c), e = M.holoEvent(y); return `${M.monthText(y)}\n${e ? e.text : ''}`; }
    case 'time': { const y = M.tlYear(c), e = [0, 1, 2].map(r => M.cultureNow(y, r)).filter(Boolean).sort((a, b) => b.y - a.y)[0]; return `${Math.floor(y)}\n${e ? `${e.y}: ${e.name}` : ''}`; }
    case 'cause': { const k = M.linkNow(c); return k >= 0 ? `${M.nodeOf(M.LINKS[k][0]).name} → ${M.nodeOf(M.LINKS[k][1]).name}` : ' '; }
    default: return '';
  }
}
