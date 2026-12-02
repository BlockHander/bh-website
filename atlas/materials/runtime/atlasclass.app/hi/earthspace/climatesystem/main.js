// Chapter 7: climate and the carbon cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: heat leaving and coming back, the Keeling curve near today, the futures drawn out
  state: (clock, reduced) => ({ c: reduced ? 7.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'budget': return `अंदर आता ${k(M.INCOMING)} W/m²   परावर्तित ${k(M.INCOMING - M.ABSORBED)}   अवशोषित ${k(M.ABSORBED)}
वायु के बिना: ${k(M.T_BARE)} K   वास्तविक: ${M.T_REAL} K   ग्रीनहाउस +${k(M.GREENHOUSE)} °C`;
      case 'carbon': return `2023 में ${F(M.EMITTED)} GtC निकला
वायु ${M.SINKS.air}   महासागर ${M.SINKS.ocean}   भूमि ${M.SINKS.land}`;
      case 'milank': return `झुकाव ${M.tiltAt(c).toFixed(1)}° (परास ${M.TILT.lo}–${M.TILT.hi}°)
चक्र 100,000, 41,000 और 26,000 वर्ष के`;
      case 'keeling': { const t = M.keelT(c); return `${Math.floor(t)}: ${M.co2(t).toFixed(1)} ppm
उद्योग से पहले: ${M.PRE} ppm`; }
      case 'forecast': { const t = M.foreT(c); return t <= 2016 ? `${Math.floor(t)}: 1850–1900 से ${F(M.observed(t), 2)} °C ऊपर` : `${Math.floor(t)}: ${M.SSP.map(s => `${s.name} ${F(M.projected(s, t))} °C`).join('   ')}`; }
    }
    return '';
  },
});
