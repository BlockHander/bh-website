// Chapter 6 of Design Technology: mechanisms, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'motion': return "lineal · rotatorio\nalternativo · oscilante";
      case 'lever': return `VM = ${M.LEVER.load} ÷ ${f(M.LEVER.effort, 0)} = ${f(M.LEVER.MA, 0)}
RV = ${M.LEVER.a} ÷ ${M.LEVER.b} = ${f(M.LEVER.MA, 0)}`;
      case 'link': return `${M.BELL.F} N × ${M.BELL.x} mm de entrada
${f(M.BELL.Fout, 0)} N × ${f(M.BELL.xout, 0)} mm de salida`;
      case 'gears': return `${M.SPUR.n1} → ${r0(M.SPUR.n2)} rpm
RV = ${M.SPUR.z2}/${M.SPUR.z1} = ${f(M.SPUR.VR, 0)}`;
      case 'compound': return `RV = ${f(M.COMP.VR1, 0)} × ${f(M.COMP.VR2, 0)} = ${f(M.COMP.VR, 0)}
${M.COMP.n} → ${r0(M.COMP.nD)} rpm`;
      case 'special': return `RV del tornillo sin fin ${M.WORM.VR}
cremallera ${f(M.RACK.travel, 1)} mm por vuelta`;
      case 'belt': return `RV = ${M.BELT.d2}/${M.BELT.d1} = ${f(M.BELT.VR, 0)}
${M.BELT.n1} → ${r0(M.BELT.n2)} rpm`;
      case 'cam': { const a = 360 * M.U(s, 'cam'); return `leva ${r0(a)}°
elevación ${f(M.camTop(a * Math.PI / 180), 1)} mm`; }
      case 'eff': { const T = M.TACKLE, w = M.hoistAt(M.U(s, 'eff')); return `entrada ${r0(T.win * w)} J · salida ${r0(T.wout * w)} J
η = ${r0(T.eff * 100)}%`; }
      case 'choose': return `${M.CAR.motor} → ${M.CAR.wheel} rpm
RV ${M.CAR.VR1} × ${M.CAR.VR2} = ${f(M.CAR.VR, 0)}`;
    }
    return '';
  },
});
