// Chapter 8 of AP World History: Cold War and decolonization, c. 1900–present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x * 1000).toLocaleString('en-US');

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 13,   // open mid-run: Asia and most of Africa independent, Portugal's colonies not yet
  lookKeys: ['emp', 'bloc', 'end', 'salt'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),   // every run is 30 s; at 22 s each scene's clock is near its end, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'world': { const y = M.coverYear(c); return `${Math.floor(y)} · ${M.latest(M.MILESTONES, y)}
estados de este mapa independientes desde 1945: ${NOW.free}`; }
      case 'emp': return `1945 · los imperios en su mayor extensión, con sus gobernantes agotados por la guerra
miembros fundadores de la ONU: ${M.WW2.unFounding}`;
      case 'bloc': { const y = M.blocYear(c); return `${Math.floor(y)} · ${M.blocNote(y)}`; }
      case 'arms': { const y = M.armsYear(c); return `${Math.floor(y)} · ojivas nucleares (estimaciones): EE. UU. ${k(M.interp(M.WARHEADS.us, y))} · URSS ${k(M.interp(M.WARHEADS.su, y))}
${M.latest(M.FIRSTS, y)}`; }
      case 'china': { const y = M.chinaYear(c); return `${M.monthOf(y)} · ${M.latest(M.CHINA_NOTES, y)}`; }
      case 'africa': { const y = M.afYear(c), e = M.afNow(y); return `${Math.floor(y)} · estados africanos independientes: ${M.afStates(y)}${e ? ` (más reciente: ${e.c}, ${e.y})` : ''}
miembros de la ONU: ${M.unAt(y)}`; }
      case 'part': { const y = M.partYear(c); return `${M.monthOf(y)} · ${M.latest(M.PART_NOTES, y)}`; }
      case 'salt': { const d = M.saltDay(c); return `${M.dateOf(Math.min(d, M.SALT.salt))} · ${d < M.SALT.arrive ? `la marcha, día ${Math.floor((d - M.SALT.start) * 365.25) + 1} de 24` : "Gandhi recoge sal en Dandi"}
${Math.round(M.SALT.km * M.saltU(d))} de ${M.SALT.km} km`; }
      case 'end': { const y = M.endYear(c); return `${M.monthOf(y)} · ${M.latest(M.END_NOTES, y)}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
