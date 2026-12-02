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
      case 'persp': { const d = M.perspD(c), [, y] = M.project(M.PERSP.cols / 2, d); return `una esquina del piso a ${d.toFixed(1)} losetas de fondo
se dibuja a ${y.toFixed(2)} de altura en la ventana (horizonte en ${M.PERSP.eye})`; }
      case 'north': { const v = M.travelNow(c); return `${v.who}\n${v.text}`; }
      case 'press': return `${M.pressPhase(M.pressU(c))}
pliegos impresos: ${M.pressCount(c)}`;
      case 'ship': return `amura de ${M.tack(c) > 0 ? 'starboard' : 'port'}, navegando contra el viento`;
      case 'riv': { const y = M.rivYear(c), v = M.voyNow(y); return `${Math.round(y)}${v ? `
último viaje: ${v.who.split(' and ')[0]}, ${v.years}` : ''}`; }
      case 'ex': { const e = M.exNow(c); return e ? `${e.to === 'eu' ? "a Europa" : "a las Américas"}: ${e.name}` : ' '; }
      case 'sl': { const y = M.slYear(c), r = M.embarkedIn(y); return `${Math.round(y)}${r ? `
embarcados ${r[0]}–${r[1]}: ${n(r[2])}` : ''}`; }
      case 'field': return M.enclosed(c) > 0.5 ? "cercamiento: las franjas con setos, ovejas en la tierra" : `año ${M.rotYear(c) + 1} de la rotación: campo A ${M.cropOf(0, M.rotYear(c)).split(' (')[0]}`;
      case 'cause': { const l = M.linkNow(c); return l ? `${M.card(l[0]).name}\n→ ${M.card(l[1]).name}` : ' '; }
      default: return '';
    }
  },
});
