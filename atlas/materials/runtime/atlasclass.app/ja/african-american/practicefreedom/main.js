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
      case 'amend': { const y = M.amYear(c), a = M.amNow(y), s = M.sitting(y); return `${Math.floor(y)}${a ? ` · 修正${a.n}(${a.y}年):${a.short}` : ''}
連邦議会(そのうち):${s.length ? s.map(l => l.name).join(', ') : 'none'}`; }
      case 'labor': return `仮想の年:${M.CROP.bales}俵 × $${M.CROP.price} = $${M.cropValue};半分は地主へ
請求書$${M.CROP.bill}に対して$${M.cropperGets} · 借金:$${M.debtNow(c)}`;
      case 'nadir': { const s = M.shown(c); return `ルイジアナ、登録された黒人有権者
${s.map(([y, v]) => `${y}: ${n(v)}`).join(' · ')}`; }
      case 'color': { const s = M.sideNow(c); return `${s.who} (${s.where})\n${s.how}`; }
      case 'inst': { const y = M.inYear(c), e = M.instNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'harlem': { const f = M.formNow(c); return `${f.name}: ${f.who}\n${f.what}`; }
      case 'school': { const y = M.shYear(c), e = M.shelfNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'migr': { const y = M.mgYear(c); return `${Math.floor(y)}年:南部に住む黒人のアメリカ人の${M.southShare(y).toFixed(1)}%
${M.CITIES.map(k => `${k.name} ${n(M.cityPop(k, Math.min(y, 1930)))}`).join(' · ')}${y > 1930 ? ' (1930)' : ''}`; }
      case 'unia': return `UNIA:キングストン${M.UNIA.founded}年、ニューヨーク${M.UNIA.ny}年
ブラック・スター・ライン${M.UNIA.blackStar}年;Negro Worldは${M.UNIA.countries}を超える国で`;
      default: return '';
    }
  },
});
