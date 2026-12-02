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
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}   IDH mundial ${M.f3(M.at(M.WORLD_HDI, y))}
muy alto ${M.tierCount(y, 'vhigh')} · bajo ${M.tierCount(y, 'low')} países`; }
      case 'ir': { const y = M.irYear(c), t = M.TAKEOFF.filter(r => r.a <= y).pop(); return `${Y(y)}${t ? `   último despegue: ${t.name}` : ''}
manufactura mundial: Gran Bretaña ${p1(M.at(M.MFG.uk, y))} · India ${p1(M.at(M.MFG.india, y))}`; }
      case 'sectors': { const w = M.weberAt(c); return `${w.ind.name}: ${+w.wA.toFixed(2)} t + ${+w.wB.toFixed(2)} t de entrada, ${+w.wC.toFixed(2)} t de salida
sitio a ${Math.round(M.dKm(w.p, M.WEBER.C))} km del mercado · $${w.cost.toFixed(0)} la tonelada`; }
      case 'measures': { const k = Math.floor(M.measureU(c) * M.HDI8.length) % M.HDI8.length, r = M.HDI8[k], [h, e, i] = M.parts(r); return `${r.name}: IDH ${M.f3(M.hdiOf(r))} = ∛(H × E × I)
H ${M.f3(h)} · E ${M.f3(e)} · I ${M.f3(i)}`; }
      case 'women': { const k = Math.floor(M.womenU(c) * M.WOMEN.length) % M.WOMEN.length, r = M.WOMEN[k]; return `${r.name}: mujeres ${p1(r.f)} · hombres ${p1(r.m)}
en la fuerza laboral · IDG ${M.f3(r.gii)} (lugar ${r.rank})`; }
      case 'theory': { const k = Math.round(M.climbAt(c)); return `Rostow, etapa ${k + 1}: ${M.STAGES[k].name}
centro ${M.CORE.length} · semiperiferia ${M.SEMI.length} estados`; }
      case 'trade': { const b = M.BLOCS[M.blocShown(c)]; return `${b.name}, ${b.y}
${b.members.length} miembros`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   proporción de la industria en el empleo
Reino Unido ${p1(M.at(M.UKIND, y))} · China ${p1(M.at(M.CNIND, y))}`; }
      case 'sdg': { const y = M.sdgYear(c), k = M.sdgLit(c); return `${Y(y)}   pobreza extrema ${p1(M.at(M.POVERTY, y))} del mundo
Objetivo ${k + 1}: ${M.SDGS[k]}`; }
      default: return '';
    }
  },
});
