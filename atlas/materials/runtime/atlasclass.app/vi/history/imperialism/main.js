// Chapter 6 of AP World History: consequences of industrialization (imperialism, economic imperialism, migration),
// c. 1750–1900, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['res', 'eff'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'afr': { const y = M.afrYear(c), e = M.afrEvent(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'res': { const y = M.afrYear(c, 1), r = M.resistNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : "\nkháng cự từ thập niên 1850"}`; }
      case 'why': { const m = M.motiveNow(c); return `${m.name}: ${m.what}
Tỉ lệ đất đai của châu Âu: ${M.LANDSHARE.map(([y, p]) => `${p}% ${y}`).join(', ')}`; }
      case 'asia': { const y = M.asiaYear(c), e = M.asiaEvent(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'econ': { const e = M.exportNow(c); return e ? `${e.name}\nfrom ${e.where}` : "hàng thành phẩm quay về\nvải, đường ray, máy móc, súng"; }
      case 'china': { const y = M.chinaYear(c), e = M.chinaEvent(y), o = M.opiumAt(y); return `${Math.round(y)}${o ? `   thuốc phiện: khoảng ${n(Math.round(o / 500) * 500)} thùng mỗi năm` : ''}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'mig': { const i = [0, 1, 2].find(k => M.migU(c, k) < 0.99) ?? 3, cc = M.CIRCUITS[i]; return cc ? `${cc.short || cc.name}: ${cc.lo}–${cc.hi} triệu
(McKeown, ${M.MCKEOWN.from}–${M.MCKEOWN.to})` : `lao động ràng buộc: khoảng ${M.INDIAN_INDENTURED} triệu người Ấn Độ lao động theo hợp đồng
khoảng ${n(M.CONVICTS)} tù nhân bị đày sang Úc`; }
      case 'eff': { const y = M.effYear(c), all = [...M.ENCLAVES, ...M.LIMITS].filter(p => p.y <= y).sort((a, b) => a.y - b.y), p = all[all.length - 1]; return `${Math.round(y)}${p ? `\n${p.y}: ${p.name}` : ''}`; }
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   mới nhất: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
