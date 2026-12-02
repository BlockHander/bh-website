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
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}${y > 2018 ? ' (projected)' : ''}   世界の都市人口の割合 ${Math.round(M.at(M.WORLD, y))}%
(UN WUP 2018)`; }
      case 'hearth': { const y = M.hearthYear(c), h = M.HEARTHS.filter(q => q.y <= y).pop(); return `${M.bce(y)}${h ? `
最新の発祥地：${h.name}、${h.city}` : ''}`; }
      case 'urban': { const y = M.urbanYear(c), t = M.MEGA[0], d = M.MEGA[1]; return `${Y(y)}${y > 2018.5 ? ' (projected)' : ''}   東京 ${M.megaAt(t, y).toFixed(1)} M · デリー ${M.megaAt(d, y).toFixed(1)} M
メガシティ：2018年に${M.MEGACITIES[2018]}、2030年までに${M.MEGACITIES[2030]}`; }
      case 'global': return `GaWC ${M.GAWC.year}：Alpha++ ${M.tierOf('Alpha++').join(' and ')}
Alpha+ ${M.tierOf('Alpha+').length} · Alpha ${M.tierOf('Alpha').length}`;
      case 'size': { const k = Math.min(Math.floor(M.rankYear(c) * 10), 9), [nm, p] = M.MSA[k]; return `順位 ${k + 1}：${nm} ${p.toFixed(2)} M
順位規模法則の予測 ${M.rankSize(k + 1).toFixed(2)} M`; }
      case 'models': { const md = M.MODELS[M.modelAt(c).k]; return `${md.name}\n${md.who}`; }
      case 'density': { const d = M.probeD(c), u = M.BID.find(r => r.key === M.useAt(d)); return `中心から${d.toFixed(1)} km：${u.name}
最高の付け値 ${M.topBid(d).toFixed(0)}（仮のもの）`; }
      case 'infra': return `駅${M.INFRA.stations} · 列車${M.INFRA.trains}
街路の下の上下水道`;
      case 'sustain': { const k = M.HH * M.builtU(c); return `${Math.round(k)}世帯
スプロール ${(k * M.LOT.sprawl).toFixed(1)} ha · コンパクト ${(k * M.LOT.compact).toFixed(2)} ha`; }
      case 'data': { const y = M.dataYear(c); return `${Y(y)}   デトロイト ${(M.at(M.DETROIT, y) / 1e6).toFixed(2)} M
ヒューストン ${(M.at(M.HOUSTON, y) / 1e6).toFixed(2)} M`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   賃料指数 ${Math.round(M.at(M.RENT, y))}
${M.phaseAt(c).name}`; }
      case 'brown': return M.brownAt(c).name;
      default: return '';
    }
  },
});
