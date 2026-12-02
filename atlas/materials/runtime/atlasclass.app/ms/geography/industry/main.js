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
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}   HDI dunia ${M.f3(M.at(M.WORLD_HDI, y))}
sangat tinggi ${M.tierCount(y, 'vhigh')} · rendah ${M.tierCount(y, 'low')} negara`; }
      case 'ir': { const y = M.irYear(c), t = M.TAKEOFF.filter(r => r.a <= y).pop(); return `${Y(y)}${t ? `   lepas landas terkini: ${t.name}` : ''}
pembuatan dunia: Britain ${p1(M.at(M.MFG.uk, y))} · India ${p1(M.at(M.MFG.india, y))}`; }
      case 'sectors': { const w = M.weberAt(c); return `${w.ind.name}: ${+w.wA.toFixed(2)} t + ${+w.wB.toFixed(2)} t masuk, ${+w.wC.toFixed(2)} t keluar
tapak ${Math.round(M.dKm(w.p, M.WEBER.C))} km dari pasaran · $${w.cost.toFixed(0)} setan`; }
      case 'measures': { const k = Math.floor(M.measureU(c) * M.HDI8.length) % M.HDI8.length, r = M.HDI8[k], [h, e, i] = M.parts(r); return `${r.name}: HDI ${M.f3(M.hdiOf(r))} = ∛(H × E × I)
H ${M.f3(h)} · E ${M.f3(e)} · I ${M.f3(i)}`; }
      case 'women': { const k = Math.floor(M.womenU(c) * M.WOMEN.length) % M.WOMEN.length, r = M.WOMEN[k]; return `${r.name}: wanita ${p1(r.f)} · lelaki ${p1(r.m)}
dalam tenaga buruh · GII ${M.f3(r.gii)} (kedudukan ${r.rank})`; }
      case 'theory': { const k = Math.round(M.climbAt(c)); return `Rostow, peringkat ${k + 1}: ${M.STAGES[k].name}
teras ${M.CORE.length} · separa pinggir ${M.SEMI.length} negara`; }
      case 'trade': { const b = M.BLOCS[M.blocShown(c)]; return `${b.name}, ${b.y}
${b.members.length} ahli`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   bahagian pekerjaan industri
UK ${p1(M.at(M.UKIND, y))} · China ${p1(M.at(M.CNIND, y))}`; }
      case 'sdg': { const y = M.sdgYear(c), k = M.sdgLit(c); return `${Y(y)}   kemiskinan tegar ${p1(M.at(M.POVERTY, y))} daripada dunia
Matlamat ${k + 1}: ${M.SDGS[k]}`; }
      default: return '';
    }
  },
});
