// Chapter 9: frequency response, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const lp = c => { const u = M.ux(c); return `ω ${f(u * M.WC / 1000)} krad/s = ${f(u)}ω_c\n|H| ${f(M.lpMag(u), 3)} = ${f(M.dB(M.lpMag(u)), 1)} dB   ${f(M.lpPh(u), 1)}°`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': case 'transfer': case 'bode': return lp(c);
      case 'highpass': { const u = M.ux(c); return `ω ${f(u)}ω_c\n|H| ${f(M.dB(M.hpMag(u)), 1)} dB   ${f(M.hpPh(u), 1)}°`; }
      case 'resonance': { const u = M.ur(c); return `ω ${f(u)}ω₀   |Z| ${f(M.zMag(M.RLC.R, u), 1)} Ω\nI ${f(M.iPk(M.RLC.R, u), 3)} A peak`; }
      case 'quality': { const u = M.ur(c); return `ω ${f(u)}ω₀\n|H| ${f(M.bpMag(M.RLC.R, u), 3)} (Q ${f(M.Q, 0)})   ${f(M.bpMag(M.RLC.R2, u), 3)} (Q ${f(M.Q2, 0)})`; }
      case 'bandstop': { const u = M.ur(c); return `ω ${f(u)}ω₀\n|H| ${f(M.bsMag(M.RLC.R, u), 3)}`; }
    }
    return '';
  },
});
