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
      case 'motion': return 'linear · rotary\nreciprocating · oscillating';
      case 'lever': return `MA = ${M.LEVER.load} ÷ ${f(M.LEVER.effort, 0)} = ${f(M.LEVER.MA, 0)}\nVR = ${M.LEVER.a} ÷ ${M.LEVER.b} = ${f(M.LEVER.MA, 0)}`;
      case 'link': return `${M.BELL.F} N × ${M.BELL.x} mm in\n${f(M.BELL.Fout, 0)} N × ${f(M.BELL.xout, 0)} mm out`;
      case 'gears': return `${M.SPUR.n1} → ${r0(M.SPUR.n2)} rpm\nVR = ${M.SPUR.z2}/${M.SPUR.z1} = ${f(M.SPUR.VR, 0)}`;
      case 'compound': return `VR = ${f(M.COMP.VR1, 0)} × ${f(M.COMP.VR2, 0)} = ${f(M.COMP.VR, 0)}\n${M.COMP.n} → ${r0(M.COMP.nD)} rpm`;
      case 'special': return `worm VR ${M.WORM.VR}\nrack ${f(M.RACK.travel, 1)} mm per turn`;
      case 'belt': return `VR = ${M.BELT.d2}/${M.BELT.d1} = ${f(M.BELT.VR, 0)}\n${M.BELT.n1} → ${r0(M.BELT.n2)} rpm`;
      case 'cam': { const a = 360 * M.U(s, 'cam'); return `cam ${r0(a)}°\nlift ${f(M.camTop(a * Math.PI / 180), 1)} mm`; }
      case 'eff': { const T = M.TACKLE, w = M.hoistAt(M.U(s, 'eff')); return `in ${r0(T.win * w)} J · out ${r0(T.wout * w)} J\nη = ${r0(T.eff * 100)}%`; }
      case 'choose': return `${M.CAR.motor} → ${M.CAR.wheel} rpm\nVR ${M.CAR.VR1} × ${M.CAR.VR2} = ${f(M.CAR.VR, 0)}`;
    }
    return '';
  },
});
