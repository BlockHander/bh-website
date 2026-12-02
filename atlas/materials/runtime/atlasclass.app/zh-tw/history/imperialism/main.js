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
      case 'res': { const y = M.afrYear(c, 1), r = M.resistNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : "\n1850 年代起的抵抗"}`; }
      case 'why': { const m = M.motiveNow(c); return `${m.name}：${m.what}
歐洲占土地比例：${M.LANDSHARE.map(([y, p]) => `${p}% ${y}`).join(', ')}`; }
      case 'asia': { const y = M.asiaYear(c), e = M.asiaEvent(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'econ': { const e = M.exportNow(c); return e ? `${e.name}\nfrom ${e.where}` : "製成品運回\n布料、鐵軌、機器、槍砲"; }
      case 'china': { const y = M.chinaYear(c), e = M.chinaEvent(y), o = M.opiumAt(y); return `${Math.round(y)}${o ? `   鴉片：每年約 ${n(Math.round(o / 500) * 500)} 箱` : ''}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'mig': { const i = [0, 1, 2].find(k => M.migU(c, k) < 0.99) ?? 3, cc = M.CIRCUITS[i]; return cc ? `${cc.short || cc.name}：${cc.lo}–${cc.hi} 百萬
（麥基翁，${M.MCKEOWN.from}–${M.MCKEOWN.to}）` : `被束縛的勞力：約 ${M.INDIAN_INDENTURED} 百萬名印度人簽約為契約工
約 ${n(M.CONVICTS)} 名罪犯被送往澳洲`; }
      case 'eff': { const y = M.effYear(c), all = [...M.ENCLAVES, ...M.LIMITS].filter(p => p.y <= y).sort((a, b) => a.y - b.y), p = all[all.length - 1]; return `${Math.round(y)}${p ? `\n${p.y}: ${p.name}` : ''}`; }
      case 'cause': { const y = M.causeYear(c), last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   最新：${last.name}（${last.y}）` : ''}`; }
      default: return '';
    }
  },
});
