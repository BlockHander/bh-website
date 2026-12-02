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
massa em energia: ${F(M.LOSS / 1e9, 2)} bilhões de kg/s`;
      case 'flux': return `a 1 AU: ${k(M.SOLAR)} W/m²
a 2 AU: ${k(M.flux(2))} W/m²   a 3 AU: ${k(M.flux(3))} W/m²`;
      case 'life': { const t = M.lifeT(c); return `${F(t)} bilhões de anos
${M.stageAt(t).name.split(':')[0]}`; }
      case 'hr': { const m = M.hrM(c); return `massa ${F(m, 2)} Sóis   luminosidade ${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} Sóis
vida na sequência principal ${M.msLife(m) < 1 ? `${k(M.msLife(m) * 1000)} million` : `${F(M.msLife(m))} billion`} anos`; }
      case 'nucleo': return `3 ⁴He → ¹²C + ${F(M.E3_MEV, 2)} MeV
ferro: ${M.BIND.Fe56} MeV por núcleon, o fim da fusão`;
    }
    return '';
  },
});
