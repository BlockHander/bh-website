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
      case 'budget': return `入射 ${k(M.INCOMING)} W/m²   反射 ${k(M.INCOMING - M.ABSORBED)}   吸收 ${k(M.ABSORBED)}
無大氣：${k(M.T_BARE)} K   實際：${M.T_REAL} K   溫室效應 +${k(M.GREENHOUSE)} °C`;
      case 'carbon': return `2023 年釋放 ${F(M.EMITTED)} GtC
空氣 ${M.SINKS.air}   海洋 ${M.SINKS.ocean}   陸地 ${M.SINKS.land}`;
      case 'milank': return `傾角 ${M.tiltAt(c).toFixed(1)}°（範圍 ${M.TILT.lo}–${M.TILT.hi}°）
週期為 100,000、41,000 與 26,000 年`;
      case 'keeling': { const t = M.keelT(c); return `${Math.floor(t)}：${M.co2(t).toFixed(1)} ppm
工業化之前：${M.PRE} ppm`; }
      case 'forecast': { const t = M.foreT(c); return t <= 2016 ? `${Math.floor(t)}：比 1850–1900 年高 ${F(M.observed(t), 2)} °C` : `${Math.floor(t)}: ${M.SSP.map(s => `${s.name} ${F(M.projected(s, t))} °C`).join('   ')}`; }
    }
    return '';
  },
});
