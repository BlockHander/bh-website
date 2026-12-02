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
      case 'budget': return `em ${k(M.INCOMING)} W/m²   refletido ${k(M.INCOMING - M.ABSORBED)}   absorvido ${k(M.ABSORBED)}
sem ar: ${k(M.T_BARE)} K   real: ${M.T_REAL} K   efeito estufa +${k(M.GREENHOUSE)} °C`;
      case 'carbon': return `liberados ${F(M.EMITTED)} GtC em 2023
ar ${M.SINKS.air}   oceano ${M.SINKS.ocean}   terra ${M.SINKS.land}`;
      case 'milank': return `inclinação ${M.tiltAt(c).toFixed(1)}° (variação ${M.TILT.lo}–${M.TILT.hi}°)
ciclos de 100,000, 41,000 e 26,000 anos`;
      case 'keeling': { const t = M.keelT(c); return `${Math.floor(t)}: ${M.co2(t).toFixed(1)} ppm
antes da indústria: ${M.PRE} ppm`; }
      case 'forecast': { const t = M.foreT(c); return t <= 2016 ? `${Math.floor(t)}: ${F(M.observed(t), 2)} °C acima de 1850–1900` : `${Math.floor(t)}: ${M.SSP.map(s => `${s.name} ${F(M.projected(s, t))} °C`).join('   ')}`; }
    }
    return '';
  },
});
