// Chapter 7 of AP Human Geography: industrial and economic development, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y), p1 = x => `${x.toFixed(1)}%`;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25 : clock }),   // every run is 30 s; at 25 every scene holds its fullest moment
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}   world HDI ${M.f3(M.at(M.WORLD_HDI, y))}\nvery high ${M.tierCount(y, 'vhigh')} · low ${M.tierCount(y, 'low')} countries`; }
      case 'ir': { const y = M.irYear(c), t = M.TAKEOFF.filter(r => r.a <= y).pop(); return `${Y(y)}${t ? `   latest take-off: ${t.name}` : ''}\nworld manufacturing: Britain ${p1(M.at(M.MFG.uk, y))} · India ${p1(M.at(M.MFG.india, y))}`; }
      case 'sectors': { const w = M.weberAt(c); return `${w.ind.name}: ${+w.wA.toFixed(2)} t + ${+w.wB.toFixed(2)} t in, ${+w.wC.toFixed(2)} t out\nsite ${Math.round(M.dKm(w.p, M.WEBER.C))} km from market · $${w.cost.toFixed(0)} a tonne`; }
      case 'measures': { const k = Math.floor(M.measureU(c) * M.HDI8.length) % M.HDI8.length, r = M.HDI8[k], [h, e, i] = M.parts(r); return `${r.name}: HDI ${M.f3(M.hdiOf(r))} = ∛(H × E × I)\nH ${M.f3(h)} · E ${M.f3(e)} · I ${M.f3(i)}`; }
      case 'women': { const k = Math.floor(M.womenU(c) * M.WOMEN.length) % M.WOMEN.length, r = M.WOMEN[k]; return `${r.name}: women ${p1(r.f)} · men ${p1(r.m)}\nin the labor force · GII ${M.f3(r.gii)} (rank ${r.rank})`; }
      case 'theory': { const k = Math.round(M.climbAt(c)); return `Rostow, stage ${k + 1}: ${M.STAGES[k].name}\ncore ${M.CORE.length} · semi-periphery ${M.SEMI.length} states`; }
      case 'trade': { const b = M.BLOCS[M.blocShown(c)]; return `${b.name}, ${b.y}\n${b.members.length} members`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   industry’s share of jobs\nUK ${p1(M.at(M.UKIND, y))} · China ${p1(M.at(M.CNIND, y))}`; }
      case 'sdg': { const y = M.sdgYear(c), k = M.sdgLit(c); return `${Y(y)}   extreme poverty ${p1(M.at(M.POVERTY, y))} of the world\nGoal ${k + 1}: ${M.SDGS[k]}`; }
      default: return '';
    }
  },
});
