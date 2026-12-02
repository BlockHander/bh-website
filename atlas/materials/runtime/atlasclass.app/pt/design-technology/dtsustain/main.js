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
      case 'obsolete': return `ano ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)}
${M.OBS.cShort} contra ${M.OBS.cLong} kg de CO₂e em ${M.OBS.years} anos`;
      case 'repair': return `reparabilidade A ${f(M.RIX.A, 1)}, B ${f(M.RIX.B, 1)}
de 10`;
      case 'pillars': return "ambiental, social, econômica\nsustentável onde as três se encontram";
      case 'energy': return `cheia ${r0(M.KET.Qfull / 1000)} kJ, uma caneca ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `material novo para ${M.FLOW.n} produtos
linear ${M.FLOW.n}, circular ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "ciclo técnico, ciclo biológico\nos circuitos internos preservam mais valor";
      case 'disasm': return `bateria removida: A ${M.DIS.tA} s, B ${M.DIS.tB} s
parafusos, encaixes por pressão, um conector`;
      case 'analysis': return `geral X ${f(M.OVERALL.X, 2)}, Y ${f(M.OVERALL.Y, 2)}
notas médias do painel, 1–5`;
      case 'stages': return `garrafa PET: ${f(M.LCA.petEach, 2)} MJ
do berço ao túmulo`;
      case 'compare': return `equilíbrio em ${f(M.LCA.even, 1)} usos
energia, MJ`;
      case 'eco': return `equilíbrio em ${f(M.ECO.even, 1)} usos
eco-indicador, mPt`;
    }
    return '';
  },
});
