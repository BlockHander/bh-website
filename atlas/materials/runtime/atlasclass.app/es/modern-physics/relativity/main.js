// Chapter 1 of Modern Physics: time and length, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the moving clock partway across with its zigzag drawn, muons partway down, the train's flashes out
  state: (clock, reduced) => ({ c: reduced ? 6.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'clock': { const t = M.phase(c, M.LC.run); return `en reposo: ${M.restTicks(t)} tics
a 0.6c: ${M.moveTicks(t)} tics   γ ${M.LC_G.toFixed(2)}`; }
      case 'mm': return `giró ${M.mmAngle(c).toFixed(0)}°
esperado ${M.mmExpected(M.mmAngle(c)).toFixed(2)}   observado 0.00`;
      case 'muon': { const t = M.muT(c); return `reloj en tierra ${(t * 1e6).toFixed(1)} μs   reloj del muón ${(t / M.MU_G * 1e6).toFixed(2)} μs
quedan: ${M.muLeft(t, false)} sin dilatación, ${M.muLeft(t, true)} con ella`; }
      case 'rod': { const b = M.lenBeta(c); return `v ${b.toFixed(2)}c   γ ${M.gamma(b).toFixed(3)}
L ${M.lenL(b).toFixed(1)} m de ${M.LEN.L0}`; }
      case 'train': { const w = M.phase(c, M.TR.run) - M.TR.strike; return w < 0 ? "antes de los rayos" : `después de los rayos ${w.toFixed(1)} s
${w > M.TR_BACK ? "pasajero: ya llegaron ambos destellos" : w > M.TR_FRONT ? "pasajero: ya llegó el destello delantero" : "pasajero: aún ninguno"}`; }
      default: return '';
    }
  },
});
