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
      case 'budget': return `dalam ${k(M.INCOMING)} W/m²   dipantulkan ${k(M.INCOMING - M.ABSORBED)}   diserap ${k(M.ABSORBED)}
tanpa udara: ${k(M.T_BARE)} K   sebenar: ${M.T_REAL} K   rumah hijau +${k(M.GREENHOUSE)} °C`;
      case 'carbon': return `dilepaskan ${F(M.EMITTED)} GtC pada 2023
udara ${M.SINKS.air}   lautan ${M.SINKS.ocean}   daratan ${M.SINKS.land}`;
      case 'milank': return `kecondongan ${M.tiltAt(c).toFixed(1)}° (julat ${M.TILT.lo}–${M.TILT.hi}°)
kitaran 100,000, 41,000 dan 26,000 tahun`;
      case 'keeling': { const t = M.keelT(c); return `${Math.floor(t)}: ${M.co2(t).toFixed(1)} ppm
sebelum perindustrian: ${M.PRE} ppm`; }
      case 'forecast': { const t = M.foreT(c); return t <= 2016 ? `${Math.floor(t)}: ${F(M.observed(t), 2)} °C melebihi 1850–1900` : `${Math.floor(t)}: ${M.SSP.map(s => `${s.name} ${F(M.projected(s, t))} °C`).join('   ')}`; }
    }
    return '';
  },
});
