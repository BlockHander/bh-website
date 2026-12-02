// Chapter 3: forces on surfaces, buoyancy and rigid-body motion, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'prism': { const h = M.wallLevel(u); return `profundidade ${f(h, 2)} m
F_R ${kN(M.wallF(h))} a ${f(h / 3, 2)} m de altura`; }
      case 'plane': { const q = M.gateAt(u); return `h_c ${f(M.gateHc(q), 3)} m
F_R = γh_cA = ${kN(M.gateF(q), 2)}`; }
      case 'cop': { const d = M.copTop(u); return `y_c ${f(M.copYc(d), 3)} m   y_R ${f(M.copYR(d), 3)} m
F_R ${kN(M.copF(d), 2)}`; }
      case 'curved': return `F_H ${kN(M.arcFH(), 2)}   F_V ${kN(M.arcFV(), 2)}
F_R ${kN(M.arcF(), 2)} a ${f(M.arcAngle() * 180 / Math.PI, 1)}°`;
      case 'buoy': { const sk = M.sunk(u); return `W ${f(M.ballW(), 0)} N   F_B ${f(M.buoyF(sk), 0)} N
T ${f(M.tension(sk), 0)} N`; }
      case 'stability': { const t = M.rollDeg(u) * Math.PI / 180; return `inclinação ${f(t * 180 / Math.PI, 1)}°   GM ${f(M.GM(), 3)} m
GZ ${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`; }
      case 'accel': { const a = M.accelAt(u); return `a ${f(a, 2)} m/s²
superfície ${f(M.surfDeg(a), 1)}°   elevação ${f(M.rearRise(a) * 100, 1)} cm`; }
      case 'spin': { const w = M.omegaAt(u); return `ω ${f(w, 2)} rad/s   ${f(M.rpm(w), 0)} rpm
parede − centro ${f(M.paraRise(w) * 100, 1)} cm`; }
    }
    return '';
  },
});
