// Chapter 3 of AP African American Studies: the practice of freedom, 1865–1940s, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['unia'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),   // every run is 30 s: three quarters through, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'amend': { const y = M.amYear(c), a = M.amNow(y), s = M.sitting(y); return `${Math.floor(y)}${a ? ` · 第 ${a.n} 修正案(${a.y}):${a.short}` : ''}
在国会中(其中):${s.length ? s.map(l => l.name).join(', ') : 'none'}`; }
      case 'labor': return `假设的一年:${M.CROP.bales} 包 × $${M.CROP.price} = $${M.cropValue};一半归地主
$${M.cropperGets} 对 $${M.CROP.bill} 的账单 · 所欠:$${M.debtNow(c)}`;
      case 'nadir': { const s = M.shown(c); return `路易斯安那州,登记的黑人选民
${s.map(([y, v]) => `${y}: ${n(v)}`).join(' · ')}`; }
      case 'color': { const s = M.sideNow(c); return `${s.who} (${s.where})\n${s.how}`; }
      case 'inst': { const y = M.inYear(c), e = M.instNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'harlem': { const f = M.formNow(c); return `${f.name}: ${f.who}\n${f.what}`; }
      case 'school': { const y = M.shYear(c), e = M.shelfNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'migr': { const y = M.mgYear(c); return `${Math.floor(y)}:${M.southShare(y).toFixed(1)}% 的美国黑人住在南方
${M.CITIES.map(k => `${k.name} ${n(M.cityPop(k, Math.min(y, 1930)))}`).join(' · ')}${y > 1930 ? ' (1930)' : ''}`; }
      case 'unia': return `UNIA:金斯敦 ${M.UNIA.founded},纽约 ${M.UNIA.ny}
黑星航运公司 ${M.UNIA.blackStar};Negro World 读者遍及 ${M.UNIA.countries} 多个国家`;
      default: return '';
    }
  },
});
