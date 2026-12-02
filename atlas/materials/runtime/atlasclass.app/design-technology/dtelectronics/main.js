// Chapter 7 of Design Technology: electronic systems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 7, PAGES, PLATES, equations: false, clock0: 3,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ipo': return M.U(s, 'ipo') < 0.5 ? 'open loop\ninput → process → output' : 'closed loop\noutput fed back to input';
      case 'divider': { const r2 = M.r2At(M.U(s, 'divider')); return `R2 = ${f(r2, 1)} kΩ\nV_out = ${f(M.vdiv(M.DIV.vin, M.DIV.r1, r2), 2)} V`; }
      case 'sensors': { const R = M.ldrR(M.lightAt(M.U(s, 'sensors'))); return `LDR ${f(R, 1)} kΩ\nV_out = ${f(M.vdiv(M.LDR.vin, M.LDR.rf, R), 2)} V`; }
      case 'transistor': { const v = M.vinAt(M.U(s, 'transistor')), t = M.trAt(v); return `V_in ${f(v, 2)} V · I_B ${f(t.ib, 3)} mA\nI_C ${f(t.ic, 1)} mA`; }
      case 'logic': { const [a, b] = M.logicAt(M.U(s, 'logic')); return `A = ${a}, B = ${b}\nAND ${M.GATES.AND(a, b)} · OR ${M.GATES.OR(a, b)} · NOT A ${M.GATES.NOT(a)}`; }
      case 'micro': { const d = M.dutyAt(M.U(s, 'micro')); return `duty ${r0(100 * d)}%\naverage ${f(M.PWM.v * d, 2)} V`; }
      case 'actuators': { const ms = M.pulseAt(M.U(s, 'actuators')); return `LED ${f(M.LED.i2, 1)} mA through ${M.LED.e12} Ω\nservo ${f(ms, 2)} ms → ${r0(M.servoDeg(ms))}°`; }
      case 'power': { const n = M.cellsAt(M.U(s, 'power')); return `${n} cells: ${f(n * M.PACK.v, 1)} V\n${M.PACK.mah} mAh ÷ ${M.PACK.i} mA = ${M.PACK.hours} h`; }
      case 'choose': { const u = M.U(s, 'choose'); return `${f(M.tempAt(u), 1)} °C\nfan ${M.fanOn(u) ? 'on' : 'off'}`; }
    }
    return '';
  },
});
