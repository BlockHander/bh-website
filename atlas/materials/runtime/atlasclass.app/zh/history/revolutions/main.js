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
      case 'engine': { const r = M.coalShown(c); return `每分钟${M.ENGINE.strokes / M.RUN * 60}冲程（示意）
${r ? `英国煤产量，${r[0]}：约${r[1]}百万吨` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}：占世界制造业份额
英国${pc(M.shareAt('uk', y))} · 美国${pc(M.shareAt('usa', y))}
中国${pc(M.shareAt('china', y))} · 印度${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? "埃及：穆罕默德·阿里的国营工厂" : y >= M.MEIJI.y ? "日本：明治政府推进工业化" : ' '}${y >= M.WITTE.transsib ? `
西伯利亚大铁路：已建成${Math.round(100 * M.transsibU(y))}%` : ''}`; }
      case 'capital': return "资本：股东 → 交易所 → 公司\n回报：红利回到股东手中";
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}：13至18岁者的法定每周工时，${h ? `${h} hours` : "无上限"}
${M.strikeOut(c) > 0.5 ? "工人们正在罢工" : "工厂正在开工"}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}：曼彻斯特，约${Math.round(M.manchAt(y))},000人`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
