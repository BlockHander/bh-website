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
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}${y > 2018 ? ' (projected)' : ''}   世界都市人口 ${Math.round(M.at(M.WORLD, y))}%
(聯合國世界城市化展望 2018)`; }
      case 'hearth': { const y = M.hearthYear(c), h = M.HEARTHS.filter(q => q.y <= y).pop(); return `${M.bce(y)}${h ? `
最新的發源地:${h.name},${h.city}` : ''}`; }
      case 'urban': { const y = M.urbanYear(c), t = M.MEGA[0], d = M.MEGA[1]; return `${Y(y)}${y > 2018.5 ? ' (projected)' : ''}   東京 ${M.megaAt(t, y).toFixed(1)} 百萬 · 德里 ${M.megaAt(d, y).toFixed(1)} 百萬
超大城市:2018 年有 ${M.MEGACITIES[2018]} 座,2030 年將有 ${M.MEGACITIES[2030]} 座`; }
      case 'global': return `GaWC ${M.GAWC.year}:Alpha++ ${M.tierOf('Alpha++').join(' and ')}
Alpha+ ${M.tierOf('Alpha+').length} · Alpha ${M.tierOf('Alpha').length}`;
      case 'size': { const k = Math.min(Math.floor(M.rankYear(c) * 10), 9), [nm, p] = M.MSA[k]; return `第 ${k + 1} 名:${nm} ${p.toFixed(2)} 百萬
位序—規模法則預測 ${M.rankSize(k + 1).toFixed(2)} 百萬`; }
      case 'models': { const md = M.MODELS[M.modelAt(c).k]; return `${md.name}\n${md.who}`; }
      case 'density': { const d = M.probeD(c), u = M.BID.find(r => r.key === M.useAt(d)); return `距市中心 ${d.toFixed(1)} 公里:${u.name}
最高出價 ${M.topBid(d).toFixed(0)}(假設)`; }
      case 'infra': return `${M.INFRA.stations} 個車站 · ${M.INFRA.trains} 列火車
街道下的自來水與下水道`;
      case 'sustain': { const k = M.HH * M.builtU(c); return `${Math.round(k)} 戶家庭
蔓延式 ${(k * M.LOT.sprawl).toFixed(1)} 公頃 · 緊密式 ${(k * M.LOT.compact).toFixed(2)} 公頃`; }
      case 'data': { const y = M.dataYear(c); return `${Y(y)}   底特律 ${(M.at(M.DETROIT, y) / 1e6).toFixed(2)} 百萬
休士頓 ${(M.at(M.HOUSTON, y) / 1e6).toFixed(2)} 百萬`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   租金指數 ${Math.round(M.at(M.RENT, y))}
${M.phaseAt(c).name}`; }
      case 'brown': return M.brownAt(c).name;
      default: return '';
    }
  },
});
