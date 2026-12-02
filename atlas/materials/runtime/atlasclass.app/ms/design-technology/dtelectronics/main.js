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
      case 'ipo': return M.U(s, 'ipo') < 0.5 ? "gelung terbuka\ninput → proses → output" : "gelung tertutup\noutput disuap balik ke input";
      case 'divider': { const r2 = M.r2At(M.U(s, 'divider')); return `R2 = ${f(r2, 1)} kΩ
      V_out = ${f(M.vdiv(M.DIV.vin, M.DIV.r1, r2), 2)} V`; }
      case 'sensors': { const R = M.ldrR(M.lightAt(M.U(s, 'sensors'))); return `LDR ${f(R, 1)} kΩ
      V_out = ${f(M.vdiv(M.LDR.vin, M.LDR.rf, R), 2)} V`; }
      case 'transistor': { const v = M.vinAt(M.U(s, 'transistor')), t = M.trAt(v); return `V_in ${f(v, 2)} V · I_B ${f(t.ib, 3)} mA
      I_C ${f(t.ic, 1)} mA`; }
      case 'logic': { const [a, b] = M.logicAt(M.U(s, 'logic')); return `A = ${a}, B = ${b}
      AND ${M.GATES.AND(a, b)} · OR ${M.GATES.OR(a, b)} · NOT A ${M.GATES.NOT(a)}`; }
      case 'micro': { const d = M.dutyAt(M.U(s, 'micro')); return `tugas ${r0(100 * d)}%
      purata ${f(M.PWM.v * d, 2)} V`; }
      case 'actuators': { const ms = M.pulseAt(M.U(s, 'actuators')); return `LED ${f(M.LED.i2, 1)} mA melalui ${M.LED.e12} Ω
      servo ${f(ms, 2)} ms → ${r0(M.servoDeg(ms))}°`; }
      case 'power': { const n = M.cellsAt(M.U(s, 'power')); return `${n} sel: ${f(n * M.PACK.v, 1)} V
      ${M.PACK.mah} mAj ÷ ${M.PACK.i} mA = ${M.PACK.hours} j`; }
      case 'choose': { const u = M.U(s, 'choose'); return `${f(M.tempAt(u), 1)} °C
      kipas ${M.fanOn(u) ? 'on' : 'off'}`; }
    }
    return '';
  },
});
