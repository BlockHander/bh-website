// Chapter 11: enols and enolates, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'taut': return `CH₃COCH₃ ⇌ CH₂=C(OH)CH₃
${M.TA.states[M.taAt(t) < 0.5 ? 0 : 1]}`;
      case 'acid': { const { i, j, u } = M.pkAt(t), p = M.PKA[u < 0.5 ? i : j]; return `${p.name}
H en α, pKa ${p.pKa}`; }
      case 'aldol': { const { i, j, u } = M.alAt(t); return `2 CH₃CHO → CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO
${M.AL.states[u < 0.5 ? i : j]}`; }
      case 'claisen': return `2 CH₃CO₂Et → CH₃COCH₂CO₂Et + EtOH
H en α, pKa ${M.PKA[1].pKa}`;
    }
    return '';
  },
});
