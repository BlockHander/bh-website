// Chapter 1: the Sun and the stars, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: protons closing in, the Sun as it is today on its timeline
  state: (clock, reduced) => ({ c: reduced ? 3.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'core': return `4 ¹H → ⁴He + ${F(M.E_MEV)} MeV
質量轉成能量：${F(M.LOSS / 1e9, 2)} 十億 kg/s`;
      case 'flux': return `在 1 AU 處：${k(M.SOLAR)} W/m²
在 2 AU 處：${k(M.flux(2))} W/m²   在 3 AU 處：${k(M.flux(3))} W/m²`;
      case 'life': { const t = M.lifeT(c); return `${F(t)} 十億年
${M.stageAt(t).name.split(':')[0]}`; }
      case 'hr': { const m = M.hrM(c); return `質量 ${F(m, 2)} 個太陽   光度 ${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} 個太陽
主序階段壽命 ${M.msLife(m) < 1 ? `${k(M.msLife(m) * 1000)} million` : `${F(M.msLife(m))} billion`} 年`; }
      case 'nucleo': return `3 ⁴He → ¹²C + ${F(M.E3_MEV, 2)} MeV
鐵：每核子 ${M.BIND.Fe56} MeV，融合的終點`;
    }
    return '';
  },
});
