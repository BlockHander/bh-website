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
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}   全球 HDI ${M.f3(M.at(M.WORLD_HDI, y))}
极高 ${M.tierCount(y, 'vhigh')} · 低 ${M.tierCount(y, 'low')} 个国家`; }
      case 'ir': { const y = M.irYear(c), t = M.TAKEOFF.filter(r => r.a <= y).pop(); return `${Y(y)}${t ? `   最近起飞:${t.name}` : ''}
世界制造业:英国 ${p1(M.at(M.MFG.uk, y))} · 印度 ${p1(M.at(M.MFG.india, y))}`; }
      case 'sectors': { const w = M.weberAt(c); return `${w.ind.name}:投入 ${+w.wA.toFixed(2)} t + ${+w.wB.toFixed(2)} t,产出 ${+w.wC.toFixed(2)} t
厂址距市场 ${Math.round(M.dKm(w.p, M.WEBER.C))} km · 每吨 $${w.cost.toFixed(0)}`; }
      case 'measures': { const k = Math.floor(M.measureU(c) * M.HDI8.length) % M.HDI8.length, r = M.HDI8[k], [h, e, i] = M.parts(r); return `${r.name}:HDI ${M.f3(M.hdiOf(r))} = ∛(H × E × I)
H ${M.f3(h)} · E ${M.f3(e)} · I ${M.f3(i)}`; }
      case 'women': { const k = Math.floor(M.womenU(c) * M.WOMEN.length) % M.WOMEN.length, r = M.WOMEN[k]; return `${r.name}:女性 ${p1(r.f)} · 男性 ${p1(r.m)}
劳动力参与率 · GII ${M.f3(r.gii)}(排名 ${r.rank})`; }
      case 'theory': { const k = Math.round(M.climbAt(c)); return `罗斯托,第 ${k + 1} 阶段:${M.STAGES[k].name}
核心 ${M.CORE.length} · 半边缘 ${M.SEMI.length} 个国家`; }
      case 'trade': { const b = M.BLOCS[M.blocShown(c)]; return `${b.name},${b.y}
${b.members.length} 个成员`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   工业占就业的份额
英国 ${p1(M.at(M.UKIND, y))} · 中国 ${p1(M.at(M.CNIND, y))}`; }
      case 'sdg': { const y = M.sdgYear(c), k = M.sdgLit(c); return `${Y(y)}   极端贫困占世界 ${p1(M.at(M.POVERTY, y))}
目标 ${k + 1}:${M.SDGS[k]}`; }
      default: return '';
    }
  },
});
