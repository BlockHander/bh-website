// Chapter 5: control volumes, momentum and energy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'rtt': return `hệ trong hộp ${f(M.rttInside(u) * 100, 0)}%
dịch chuyển ${f(M.rttShift(u), 2)} m `;
      case 'tank': return `t ${f(M.tankT(u), 0)} s   h ${f(M.tankH(u), 2)} m
dh/dt ${f(M.dhdt() * 100, 1)} cm/s `;
      case 'plate': { const V = M.plateV(u); return `V ${f(V, 1)} m/s
F = ρAV² ${f(M.plateF(V), 0)} N `; }
      case 'vane': { const t = M.vaneTheta(u); return `θ ${f(t, 0)}°
F_x ${f(M.vaneFx(t), 0)} N   F_y ${f(M.vaneFy(t), 0)} N `; }
      case 'moving': return `U ${f(M.MOV_U, 2)} m/s   F ${f(M.movF(M.MOV_U), 0)} N
P ${f(M.movP(M.MOV_U), 0)} W trên ${f(M.jetPower(), 0)} W `;
      case 'nozzle': return `p₁ ${f(M.nozP1() / 1000, 2)} kPa
lên vòi phun ${f(M.nozBolts(), 1)} N về phía hạ lưu `;
      case 'pump': return `h_p ${M.pumpHead()} m   ${f(M.pumpPower() / 1000, 2)} kW cho nước
trục ${f(M.pumpShaft() / 1000, 2)} kW `;
      case 'turbine': return `h_T ${M.turbHead()} m   ${f(M.turbPower() / 1000, 0)} kW
trục ${f(M.turbShaft() / 1000, 0)} kW `;
    }
    return '';
  },
});
