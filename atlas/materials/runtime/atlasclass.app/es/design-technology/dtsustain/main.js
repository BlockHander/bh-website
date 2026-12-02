// Chapter 4 of Design Technology: sustainability, the circular economy and evaluation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'life': return `${M.STAGES[M.cycle(s, 'life', 5).k]}
etapa ${M.cycle(s, 'life', 5).k + 1} de 5`;
      case 'obsolete': return `año ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)}
${M.OBS.cShort} frente a ${M.OBS.cLong} kg de CO₂e en ${M.OBS.years} años`;
      case 'repair': return `reparabilidad A ${f(M.RIX.A, 1)}, B ${f(M.RIX.B, 1)}
de 10`;
      case 'pillars': return "ambiental, social, económica\nsostenible donde las tres coinciden";
      case 'energy': return `llena ${r0(M.KET.Qfull / 1000)} kJ, una taza ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `material nuevo para ${M.FLOW.n} productos
lineal ${M.FLOW.n}, circular ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "ciclo técnico, ciclo biológico\nlos ciclos internos conservan más valor";
      case 'disasm': return `sin batería: A ${M.DIS.tA} s, B ${M.DIS.tB} s
tornillos, encajes a presión, un conector`;
      case 'analysis': return `total X ${f(M.OVERALL.X, 2)}, Y ${f(M.OVERALL.Y, 2)}
puntuaciones medias del panel, 1–5`;
      case 'stages': return `botella de PET: ${f(M.LCA.petEach, 2)} MJ
de la cuna a la tumba`;
      case 'compare': return `punto de equilibrio en ${f(M.LCA.even, 1)} usos
energía, MJ`;
      case 'eco': return `punto de equilibrio en ${f(M.ECO.even, 1)} usos
eco-indicador, mPt`;
    }
    return '';
  },
});
