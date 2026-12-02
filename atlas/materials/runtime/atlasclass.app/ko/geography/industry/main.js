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
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}   세계 HDI ${M.f3(M.at(M.WORLD_HDI, y))}
매우 높음 ${M.tierCount(y, 'vhigh')} · 낮음 ${M.tierCount(y, 'low')}개국`; }
      case 'ir': { const y = M.irYear(c), t = M.TAKEOFF.filter(r => r.a <= y).pop(); return `${Y(y)}${t ? `   가장 늦은 도약: ${t.name}` : ''}
세계 제조업: 영국 ${p1(M.at(M.MFG.uk, y))} · 인도 ${p1(M.at(M.MFG.india, y))}`; }
      case 'sectors': { const w = M.weberAt(c); return `${w.ind.name}: 투입 ${+w.wA.toFixed(2)} t + ${+w.wB.toFixed(2)} t, 산출 ${+w.wC.toFixed(2)} t
입지는 시장에서 ${Math.round(M.dKm(w.p, M.WEBER.C))}km · 톤당 $${w.cost.toFixed(0)}`; }
      case 'measures': { const k = Math.floor(M.measureU(c) * M.HDI8.length) % M.HDI8.length, r = M.HDI8[k], [h, e, i] = M.parts(r); return `${r.name}: HDI ${M.f3(M.hdiOf(r))} = ∛(H × E × I)
H ${M.f3(h)} · E ${M.f3(e)} · I ${M.f3(i)}`; }
      case 'women': { const k = Math.floor(M.womenU(c) * M.WOMEN.length) % M.WOMEN.length, r = M.WOMEN[k]; return `${r.name}: 여성 ${p1(r.f)} · 남성 ${p1(r.m)}
경제활동 참가 · GII ${M.f3(r.gii)} (${r.rank}위)`; }
      case 'theory': { const k = Math.round(M.climbAt(c)); return `로스토, ${k + 1}단계: ${M.STAGES[k].name}
핵심부 ${M.CORE.length} · 반주변부 ${M.SEMI.length}개국`; }
      case 'trade': { const b = M.BLOCS[M.blocShown(c)]; return `${b.name}, ${b.y}
회원 ${b.members.length}`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   일자리 중 산업의 비율
영국 ${p1(M.at(M.UKIND, y))} · 중국 ${p1(M.at(M.CNIND, y))}`; }
      case 'sdg': { const y = M.sdgYear(c), k = M.sdgLit(c); return `${Y(y)}   극빈 상태는 세계 인구의 ${p1(M.at(M.POVERTY, y))}
목표 ${k + 1}: ${M.SDGS[k]}`; }
      default: return '';
    }
  },
});
