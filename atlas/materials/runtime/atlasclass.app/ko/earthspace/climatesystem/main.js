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
      case 'budget': return `입사 ${k(M.INCOMING)} W/m²   반사 ${k(M.INCOMING - M.ABSORBED)}   흡수 ${k(M.ABSORBED)}
대기가 없다면: ${k(M.T_BARE)} K   실제: ${M.T_REAL} K   온실 효과 +${k(M.GREENHOUSE)} °C`;
      case 'carbon': return `2023년에 ${F(M.EMITTED)} GtC 배출
대기 ${M.SINKS.air}   해양 ${M.SINKS.ocean}   육지 ${M.SINKS.land}`;
      case 'milank': return `기울기 ${M.tiltAt(c).toFixed(1)}° (범위 ${M.TILT.lo}–${M.TILT.hi}°)
주기 100,000년, 41,000년, 26,000년`;
      case 'keeling': { const t = M.keelT(c); return `${Math.floor(t)}: ${M.co2(t).toFixed(1)} ppm
산업화 이전: ${M.PRE} ppm`; }
      case 'forecast': { const t = M.foreT(c); return t <= 2016 ? `${Math.floor(t)}: 1850–1900년보다 ${F(M.observed(t), 2)} °C 높음` : `${Math.floor(t)}: ${M.SSP.map(s => `${s.name} ${F(M.projected(s, t))} °C`).join('   ')}`; }
    }
    return '';
  },
});
