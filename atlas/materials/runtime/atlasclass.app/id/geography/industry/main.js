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
      case 'ir': { const y = M.irYear(c), t = M.TAKEOFF.filter(r => r.a <= y).pop(); return `${Y(y)}${t ? `   lepas landas terakhir: ${t.name}` : ''}
manufaktur dunia: Britania ${p1(M.at(M.MFG.uk, y))} · India ${p1(M.at(M.MFG.india, y))}`; }
      case 'sectors': { const w = M.weberAt(c); return `${w.ind.name}: ${+w.wA.toFixed(2)} t + ${+w.wB.toFixed(2)} t masuk, ${+w.wC.toFixed(2)} t keluar
lokasi ${Math.round(M.dKm(w.p, M.WEBER.C))} km dari pasar · $${w.cost.toFixed(0)} per ton`; }
      case 'measures': { const k = Math.floor(M.measureU(c) * M.HDI8.length) % M.HDI8.length, r = M.HDI8[k], [h, e, i] = M.parts(r); return `${r.name}: HDI ${M.f3(M.hdiOf(r))} = ∛(H × E × I)
H ${M.f3(h)} · E ${M.f3(e)} · I ${M.f3(i)}`; }
      case 'women': { const k = Math.floor(M.womenU(c) * M.WOMEN.length) % M.WOMEN.length, r = M.WOMEN[k]; return `${r.name}: perempuan ${p1(r.f)} · laki-laki ${p1(r.m)}
dalam angkatan kerja · GII ${M.f3(r.gii)} (peringkat ${r.rank})`; }
      case 'theory': { const k = Math.round(M.climbAt(c)); return `Rostow, tahap ${k + 1}: ${M.STAGES[k].name}
inti ${M.CORE.length} · semi-pinggiran ${M.SEMI.length} negara`; }
      case 'trade': { const b = M.BLOCS[M.blocShown(c)]; return `${b.name}, ${b.y}
${b.members.length} anggota`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   porsi industri dalam lapangan kerja
Inggris ${p1(M.at(M.UKIND, y))} · Tiongkok ${p1(M.at(M.CNIND, y))}`; }
      case 'sdg': { const y = M.sdgYear(c), k = M.sdgLit(c); return `${Y(y)}   kemiskinan ekstrem ${p1(M.at(M.POVERTY, y))} dari dunia
Tujuan ${k + 1}: ${M.SDGS[k]}`; }
      default: return '';
    }
  },
});
