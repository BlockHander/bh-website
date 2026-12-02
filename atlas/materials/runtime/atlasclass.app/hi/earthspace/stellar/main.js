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
द्रव्यमान से ऊर्जा: ${F(M.LOSS / 1e9, 2)} अरब kg/s`;
      case 'flux': return `1 AU पर: ${k(M.SOLAR)} W/m²
2 AU पर: ${k(M.flux(2))} W/m²   3 AU पर: ${k(M.flux(3))} W/m²`;
      case 'life': { const t = M.lifeT(c); return `${F(t)} अरब वर्ष
${M.stageAt(t).name.split(':')[0]}`; }
      case 'hr': { const m = M.hrM(c); return `द्रव्यमान ${F(m, 2)} सूर्य   द्युति ${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} सूर्य
मुख्य-अनुक्रम जीवन ${M.msLife(m) < 1 ? `${k(M.msLife(m) * 1000)} million` : `${F(M.msLife(m))} billion`} वर्ष`; }
      case 'nucleo': return `3 ⁴He → ¹²C + ${F(M.E3_MEV, 2)} MeV
लोहा: प्रति न्यूक्लिऑन ${M.BIND.Fe56} MeV, संलयन का अंत`;
    }
    return '';
  },
});
