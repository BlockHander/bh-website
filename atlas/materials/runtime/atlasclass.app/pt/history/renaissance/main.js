// Chapter 1 of AP European History: Renaissance and exploration, c. 1450–1648, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['north', 'mon', 'ex', 'sl'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 33.5 : clock }),   // every run is 40 s (the press and ship 10 s and 20 s): most of each is drawn by 33.5
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': case 'mon': { const y = M.coverYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'ctx': { const y = M.ctxYear(c), on = M.ctxNow(y); return `${Math.round(y)}${on.length ? `\n${on.map(e => e.name).join(' · ')}` : ''}`; }
      case 'persp': { const d = M.perspD(c), [, y] = M.project(M.PERSP.cols / 2, d); return `um canto do piso a ${d.toFixed(1)} ladrilhos de distância
é desenhado ${y.toFixed(2)} acima na janela (horizonte em ${M.PERSP.eye})`; }
      case 'north': { const v = M.travelNow(c); return `${v.who}\n${v.text}`; }
      case 'press': return `${M.pressPhase(M.pressU(c))}
folhas impressas: ${M.pressCount(c)}`;
      case 'ship': return `${M.tack(c) > 0 ? 'starboard' : 'port'} de bordo, bolinando contra o vento`;
      case 'riv': { const y = M.rivYear(c), v = M.voyNow(y); return `${Math.round(y)}${v ? `
última viagem: ${v.who.split(' and ')[0]}, ${v.years}` : ''}`; }
      case 'ex': { const e = M.exNow(c); return e ? `${e.to === 'eu' ? "para a Europa" : "para as Américas"}: ${e.name}` : ' '; }
      case 'sl': { const y = M.slYear(c), r = M.embarkedIn(y); return `${Math.round(y)}${r ? `
embarcados ${r[0]}–${r[1]}: ${n(r[2])}` : ''}`; }
      case 'field': return M.enclosed(c) > 0.5 ? "cercamento: as faixas cercadas por sebes, ovelhas na terra" : `ano ${M.rotYear(c) + 1} da rotação: campo A ${M.cropOf(0, M.rotYear(c)).split(' (')[0]}`;
      case 'cause': { const l = M.linkNow(c); return l ? `${M.card(l[0]).name}\n→ ${M.card(l[1]).name}` : ' '; }
      default: return '';
    }
  },
});
