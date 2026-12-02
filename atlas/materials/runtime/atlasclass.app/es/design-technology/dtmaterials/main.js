// Chapter 3 of Design Technology: materials, their properties and their selection, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'classes': { const [n, , ex] = M.CLASSES[M.cycle(s, 'classes', 7).k]; return `${n}\n${ex}`; }
      case 'plastics': return `${r0(M.tempAt(M.U(s, 'plastics')))} °C
el termoplástico se ablanda; el termoestable no`;
      case 'sma': { const h = M.smaAt(M.U(s, 'sma')).heat; return `${r0(M.TEMP.room + (M.SMA.af + 20 - M.TEMP.room) * h)} °C
${h > 0.5 ? 'above' : 'below'} A_f = ${M.SMA.af} °C`; }
      case 'strength': { const F = M.CONC.Fc * M.loadAt(M.U(s, 'strength')); return `F = ${r0(F)} kN sobre ${r0(M.CONC.A)} mm²
σ = ${f(F * 1000 / M.CONC.A, 1)} MPa`; }
      case 'stiff': { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return `σ = ${r0(sg)} MPa
ε = σ/E`; }
      case 'tough': return `tenacidad ${r0(M.TOUGH_D)} frente a ${f(M.TOUGH_B, 2)} MJ/m³
dúctil frente a frágil`;
      case 'conduct': return `t = ${r0(M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')))} s
alcance ≈ 2√(αt)`;
      case 'ashby': { const c = M.guideAt(M.U(s, 'ashby')); return `E/ρ = ${f(c, 0)}
${M.ASHBY.filter(r => M.specific(r) > c).length} familias por encima de la línea`; }
      case 'tubes': return M.TUBES.map(T => `${T.n} ${f(T.m * 1000, 0)} g`).join('   ') + "\nrigidez equivalente";
      case 'impact': return M.TUBES.map(T => `${T.n} ${f(T.energy, 0)} MJ`).join('   ') + "\nenergía incorporada por tubo";
    }
    return '';
  },
});
