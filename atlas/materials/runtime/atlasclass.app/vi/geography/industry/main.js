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
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}   HDI thế giới ${M.f3(M.at(M.WORLD_HDI, y))}
rất cao ${M.tierCount(y, 'vhigh')} · thấp ${M.tierCount(y, 'low')} nước`; }
      case 'ir': { const y = M.irYear(c), t = M.TAKEOFF.filter(r => r.a <= y).pop(); return `${Y(y)}${t ? `   mốc cất cánh muộn nhất: ${t.name}` : ''}
sản xuất chế tạo thế giới: Anh ${p1(M.at(M.MFG.uk, y))} · Ấn Độ ${p1(M.at(M.MFG.india, y))}`; }
      case 'sectors': { const w = M.weberAt(c); return `${w.ind.name}: ${+w.wA.toFixed(2)} tấn + ${+w.wB.toFixed(2)} tấn vào, ${+w.wC.toFixed(2)} tấn ra
địa điểm cách thị trường ${Math.round(M.dKm(w.p, M.WEBER.C))} km · ${w.cost.toFixed(0)} USD mỗi tấn`; }
      case 'measures': { const k = Math.floor(M.measureU(c) * M.HDI8.length) % M.HDI8.length, r = M.HDI8[k], [h, e, i] = M.parts(r); return `${r.name}: HDI ${M.f3(M.hdiOf(r))} = ∛(H × E × I)
H ${M.f3(h)} · E ${M.f3(e)} · I ${M.f3(i)}`; }
      case 'women': { const k = Math.floor(M.womenU(c) * M.WOMEN.length) % M.WOMEN.length, r = M.WOMEN[k]; return `${r.name}: nữ ${p1(r.f)} · nam ${p1(r.m)}
trong lực lượng lao động · GII ${M.f3(r.gii)} (hạng ${r.rank})`; }
      case 'theory': { const k = Math.round(M.climbAt(c)); return `Rostow, giai đoạn ${k + 1}: ${M.STAGES[k].name}
lõi ${M.CORE.length} · bán ngoại vi ${M.SEMI.length} nước`; }
      case 'trade': { const b = M.BLOCS[M.blocShown(c)]; return `${b.name}, ${b.y}
${b.members.length} thành viên`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   tỉ trọng việc làm công nghiệp
Anh ${p1(M.at(M.UKIND, y))} · Trung Quốc ${p1(M.at(M.CNIND, y))}`; }
      case 'sdg': { const y = M.sdgYear(c), k = M.sdgLit(c); return `${Y(y)}   nghèo cùng cực ${p1(M.at(M.POVERTY, y))} thế giới
Mục tiêu ${k + 1}: ${M.SDGS[k]}`; }
      default: return '';
    }
  },
});
