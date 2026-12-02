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
        return `${Math.round(y)}${r ? ` · railways open, ${r}: Britain ${n(M.railAt('gb', r))} km\nGermany ${n(M.railAt('de', r))} km, France ${n(M.railAt('fr', r))} km` : `\n${M.districtNow(y)?.name || ''}`}`; }
      case 'coal': { const y = M.indYear(c, 1), k = M.coalPeriod(y);
        return k < 0 ? `${Math.round(y)}` : `coal, ${M.COAL_PERIODS[k]}, million tons a year\n${M.COAL.filter(r => r.mt[k] != null).sort((a, b) => b.mt[k] - a.mt[k]).slice(0, 3).map(r => `${r.name === 'United Kingdom' ? 'UK' : r.name} ${r.mt[k]}`).join(', ')}`; }
      case 'engine': return `${M.strokeUp(c) ? 'up-stroke: steam below the piston' : 'down-stroke: steam above the piston'}\nspent steam to the condenser · ${M.ENGINE.turns} turns a loop`;
      case 'steel': return `${M.steelPhase(c)}\nBessemer ${M.STEEL.bessemer} · Thomas ${M.STEEL.thomas}`;
      case 'town': { const h = M.hourOf(c), at = h >= M.SHIFT.in && h < M.SHIFT.out; return `${at ? 'the mill at work' : h < M.SHIFT.in ? 'before the bell' : 'after the shift'}: ${M.SHIFT.in} a.m. to ${M.SHIFT.out - 12} p.m.\n1833 Act: ${M.FACTORY_ACT.under18} hours a day at 13–18, ${M.FACTORY_ACT.under13} at 9–13`; }
      case 'concert': { const y = M.concertYear(c), e = M.concertEvent(y); return `${yr(y)}${e ? `\n${e.text}` : ''}`; }
      case 'rev': { const y = M.revYear(c), r = M.revNow(y); return `${yr(y)}${r ? `  ${r.name}${r.won && y >= r.won ? `\n${r.by}` : r.end && y >= r.end ? `\ncrushed: ${r.by}` : ''}` : ''}`; }
      case 'ideas': { const m = M.ideaNow(c); return `${m.name}\n${m.who}`; }
      case 'spd': { const k = M.spdNow(c); return k < 0 ? 'Reichstag elections, 1877–1912' : `${M.SPD[k][0]}: SPD ${M.SPD[k][1]}% of the vote${M.SPD[k][0] > M.ANTISOC.from && M.SPD[k][0] <= M.ANTISOC.to ? '\nunder the Anti-Socialist Laws' : ''}`; }
      case 'city': return `${M.cityPhase(c)}\nHaussmann’s Paris, ${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}`;
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   latest: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
