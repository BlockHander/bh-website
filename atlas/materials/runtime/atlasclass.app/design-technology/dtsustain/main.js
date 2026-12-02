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
      case 'life': return `${M.STAGES[M.cycle(s, 'life', 5).k]}\nstage ${M.cycle(s, 'life', 5).k + 1} of 5`;
      case 'obsolete': return `year ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)}\n${M.OBS.cShort} vs ${M.OBS.cLong} kg CO₂e over ${M.OBS.years} years`;
      case 'repair': return `repairability A ${f(M.RIX.A, 1)}, B ${f(M.RIX.B, 1)}\nout of 10`;
      case 'pillars': return 'environmental, social, economic\nsustainable where all three meet';
      case 'energy': return `full ${r0(M.KET.Qfull / 1000)} kJ, one mug ${r0(M.KET.Qcup / 1000)} kJ\nQ = mcΔT`;
      case 'flow': return `new material for ${M.FLOW.n} products\nlinear ${M.FLOW.n}, circular ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return 'technical cycle, biological cycle\ninner loops keep more value';
      case 'disasm': return `battery out: A ${M.DIS.tA} s, B ${M.DIS.tB} s\nscrews, snap-fits, a connector`;
      case 'analysis': return `overall X ${f(M.OVERALL.X, 2)}, Y ${f(M.OVERALL.Y, 2)}\nmean panel scores, 1–5`;
      case 'stages': return `PET bottle: ${f(M.LCA.petEach, 2)} MJ\ncradle to grave`;
      case 'compare': return `break-even at ${f(M.LCA.even, 1)} uses\nenergy, MJ`;
      case 'eco': return `break-even at ${f(M.ECO.even, 1)} uses\neco-indicator, mPt`;
    }
    return '';
  },
});
