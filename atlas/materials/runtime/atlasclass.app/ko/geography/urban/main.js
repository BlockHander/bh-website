// Chapter 6 of AP Human Geography: cities and urban land use (Unit 6), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => `${Math.floor(y)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // still: every 30 s run at 22 (things built and held); the models' clock at 4, the concentric zones fully up
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}${y > 2018 ? ' (projected)' : ''}   세계 도시 인구 비율 ${Math.round(M.at(M.WORLD, y))}%
(UN WUP 2018)`; }
      case 'hearth': { const y = M.hearthYear(c), h = M.HEARTHS.filter(q => q.y <= y).pop(); return `${M.bce(y)}${h ? `
가장 나중의 발상지: ${h.name}, ${h.city}` : ''}`; }
      case 'urban': { const y = M.urbanYear(c), t = M.MEGA[0], d = M.MEGA[1]; return `${Y(y)}${y > 2018.5 ? ' (projected)' : ''}   도쿄 ${M.megaAt(t, y).toFixed(1)} M · 델리 ${M.megaAt(d, y).toFixed(1)} M
거대 도시: 2018년 ${M.MEGACITIES[2018]}개, 2030년 ${M.MEGACITIES[2030]}개`; }
      case 'global': return `GaWC ${M.GAWC.year}: Alpha++ ${M.tierOf('Alpha++').join(' and ')}
Alpha+ ${M.tierOf('Alpha+').length} · Alpha ${M.tierOf('Alpha').length}`;
      case 'size': { const k = Math.min(Math.floor(M.rankYear(c) * 10), 9), [nm, p] = M.MSA[k]; return `순위 ${k + 1}: ${nm} ${p.toFixed(2)} M
순위–규모 법칙 예측 ${M.rankSize(k + 1).toFixed(2)} M`; }
      case 'models': { const md = M.MODELS[M.modelAt(c).k]; return `${md.name}\n${md.who}`; }
      case 'density': { const d = M.probeD(c), u = M.BID.find(r => r.key === M.useAt(d)); return `중심에서 ${d.toFixed(1)} km: ${u.name}
최고 지대 지불 능력 ${M.topBid(d).toFixed(0)}(가상)`; }
      case 'infra': return `역 ${M.INFRA.stations}개 · 열차 ${M.INFRA.trains}대
거리 아래의 상하수도`;
      case 'sustain': { const k = M.HH * M.builtU(c); return `${Math.round(k)}가구
스프롤 ${(k * M.LOT.sprawl).toFixed(1)} ha · 밀집 ${(k * M.LOT.compact).toFixed(2)} ha`; }
      case 'data': { const y = M.dataYear(c); return `${Y(y)}   디트로이트 ${(M.at(M.DETROIT, y) / 1e6).toFixed(2)} M
휴스턴 ${(M.at(M.HOUSTON, y) / 1e6).toFixed(2)} M`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   임대료 지수 ${Math.round(M.at(M.RENT, y))}
${M.phaseAt(c).name}`; }
      case 'brown': return M.brownAt(c).name;
      default: return '';
    }
  },
});
