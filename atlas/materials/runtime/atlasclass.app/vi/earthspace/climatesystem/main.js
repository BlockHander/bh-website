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
      case 'budget': return `trong ${k(M.INCOMING)} W/m²   phản xạ ${k(M.INCOMING - M.ABSORBED)}   hấp thụ ${k(M.ABSORBED)}
không có khí quyển: ${k(M.T_BARE)} K   thực tế: ${M.T_REAL} K   hiệu ứng nhà kính +${k(M.GREENHOUSE)} °C`;
      case 'carbon': return `đã thải ${F(M.EMITTED)} GtC vào năm 2023
không khí ${M.SINKS.air}   đại dương ${M.SINKS.ocean}   đất liền ${M.SINKS.land}`;
      case 'milank': return `độ nghiêng ${M.tiltAt(c).toFixed(1)}° (khoảng ${M.TILT.lo}–${M.TILT.hi}°)
các chu kỳ 100,000, 41,000 và 26,000 năm`;
      case 'keeling': { const t = M.keelT(c); return `${Math.floor(t)}: ${M.co2(t).toFixed(1)} ppm
trước thời công nghiệp: ${M.PRE} ppm`; }
      case 'forecast': { const t = M.foreT(c); return t <= 2016 ? `${Math.floor(t)}: ${F(M.observed(t), 2)} °C so với 1850–1900` : `${Math.floor(t)}: ${M.SSP.map(s => `${s.name} ${F(M.projected(s, t))} °C`).join('   ')}`; }
    }
    return '';
  },
});
