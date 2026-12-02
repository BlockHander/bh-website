// Chapter 6 of AP European History: industrialization and its effects, c. 1815–1914, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');
const yr = y => Math.floor(y + 1e-6);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['coal', 'rev'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'ind': { const y = M.indYear(c), r = M.railYearNow(y);
        return `${Math.round(y)}${r ? ` · se abren ferrocarriles, ${r}: Gran Bretaña ${n(M.railAt('gb', r))} km
Alemania ${n(M.railAt('de', r))} km, Francia ${n(M.railAt('fr', r))} km` : `\n${M.districtNow(y)?.name || ''}`}`; }
      case 'coal': { const y = M.indYear(c, 1), k = M.coalPeriod(y);
        return k < 0 ? `${Math.round(y)}` : `carbón, ${M.COAL_PERIODS[k]}, millones de toneladas al año
${M.COAL.filter(r => r.mt[k] != null).sort((a, b) => b.mt[k] - a.mt[k]).slice(0, 3).map(r => `${r.name === 'United Kingdom' ? 'UK' : r.name} ${r.mt[k]}`).join(', ')}`; }
      case 'engine': return `${M.strokeUp(c) ? "carrera ascendente: vapor debajo del pistón" : "carrera descendente: vapor encima del pistón"}
el vapor gastado va al condensador · ${M.ENGINE.turns} da una vuelta`;
      case 'steel': return `${M.steelPhase(c)}
Bessemer ${M.STEEL.bessemer} · Thomas ${M.STEEL.thomas}`;
      case 'town': { const h = M.hourOf(c), at = h >= M.SHIFT.in && h < M.SHIFT.out; return `${at ? "la fábrica en marcha" : h < M.SHIFT.in ? "antes de la campana" : "después del turno"}: de ${M.SHIFT.in} a. m. a ${M.SHIFT.out - 12} p. m.
Ley de 1833: ${M.FACTORY_ACT.under18} horas al día de los 13 a los 18 años, ${M.FACTORY_ACT.under13} de los 9 a los 13`; }
      case 'concert': { const y = M.concertYear(c), e = M.concertEvent(y); return `${yr(y)}${e ? `\n${e.text}` : ''}`; }
      case 'rev': { const y = M.revYear(c), r = M.revNow(y); return `${yr(y)}${r ? `  ${r.name}${r.won && y >= r.won ? `\n${r.by}` : r.end && y >= r.end ? `\ncrushed: ${r.by}` : ''}` : ''}`; }
      case 'ideas': { const m = M.ideaNow(c); return `${m.name}\n${m.who}`; }
      case 'spd': { const k = M.spdNow(c); return k < 0 ? "Elecciones al Reichstag, 1877–1912" : `${M.SPD[k][0]}: SPD ${M.SPD[k][1]}% de los votos${M.SPD[k][0] > M.ANTISOC.from && M.SPD[k][0] <= M.ANTISOC.to ? "\nbajo las Leyes Antisocialistas" : ''}`; }
      case 'city': return `${M.cityPhase(c)}
La París de Haussmann, ${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}`;
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   más reciente: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
