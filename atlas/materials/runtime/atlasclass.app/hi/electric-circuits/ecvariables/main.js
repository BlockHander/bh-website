// Chapter 1: circuit variables and elements, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { if (!Number.isFinite(x)) return '∞'; const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return `v ${M.OPEN.V} V   R ${M.OPEN.R} Ω
i ${f(M.OPEN_I)} A   p ${f(M.OPEN_P, 0)} W`;
      case 'current': { const t = M.t1(c); return `t ${f(t, 1)} s   q ${f(M.q1(t))} mC
i = dq/dt ${f(M.i1(t))} mA`; }
      case 'power': return `A: p = vi = +${M.PA} W (अवशोषित करता है)
B: p = −vi = ${f(M.PB, 0)} W (प्रदान करता है)`;
      case 'energy': { const t = M.t3(c); return `t ${f(t)} h   p ${f(M.p3(t), 1)} kW
w ${f(M.w3(t))} kWh`; }
      case 'sources': { const R = M.load4(c); return `भार ${f(R)} Ω
6 V स्रोत: ${f(M.VS4 / R)} A   2 A स्रोत: ${f(M.IS4 * R)} V`; }
      case 'ohm': { const v = M.v5(c); return `v ${f(v)} V
${M.RS5.map(R => `${R} Ω: ${f(v / R)} A`).join('   ')}`; }
      case 'balance': return `स्रोत ${f(M.PS6, 0)} W   ${M.BAL.R1} Ω ${M.P61} W   ${M.BAL.R2} Ω ${M.P62} W
योग 0 W`;
    }
    return '';
  },
});
