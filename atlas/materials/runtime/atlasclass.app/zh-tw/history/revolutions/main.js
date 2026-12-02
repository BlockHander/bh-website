// Chapter 5 of AP World History: Revolutions, c. 1750–1900, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${x.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['rev', 'net'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'atl': { const y = M.atlYear(c), e = M.eventAt(y, ['rev']); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'revs': { const y = M.atlYear(c), r = M.revAt(y); return `${Math.round(y)}${r ? `\n${r.name}, ${r.y}: ${r.text}` : ''}`; }
      case 'books': { const y = M.bookYear(c), b = M.bookNow(y); return `${Math.round(y)}${b ? `\n${b.who}, ${b.title} (${b.y})\n${b.idea}` : ''}`; }
      case 'engine': { const r = M.coalShown(c); return `每分鐘 ${M.ENGINE.strokes / M.RUN * 60} 次衝程(示意)
${r ? `英國煤產量,${r[0]}:約 ${r[1]} 百萬噸` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}:占世界製造業的比重
英國 ${pc(M.shareAt('uk', y))} · 美國 ${pc(M.shareAt('usa', y))}
中國 ${pc(M.shareAt('china', y))} · 印度 ${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? "埃及:穆罕默德·阿里的國營工廠" : y >= M.MEIJI.y ? "日本:明治政府推動工業化" : ' '}${y >= M.WITTE.transsib ? `
西伯利亞大鐵路:已完成 ${Math.round(100 * M.transsibU(y))}%` : ''}`; }
      case 'capital': return "資本:股東 → 交易所 → 公司\n報酬:股息回到股東手中";
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}:13–18 歲的法定工時,${h ? `${h} hours` : "無上限"}
${M.strikeOut(c) > 0.5 ? "工人罷工中" : "工廠運轉中"}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}:曼徹斯特,約 ${Math.round(M.manchAt(y))},000 人`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
