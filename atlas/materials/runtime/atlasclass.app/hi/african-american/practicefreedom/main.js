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
      case 'amend': { const y = M.amYear(c), a = M.amNow(y), s = M.sitting(y); return `${Math.floor(y)}${a ? ` · ${a.n} संशोधन (${a.y}): ${a.short}` : ''}
कांग्रेस में (इनमें से): ${s.length ? s.map(l => l.name).join(', ') : 'none'}`; }
      case 'labor': return `एक काल्पनिक वर्ष: ${M.CROP.bales} गठरियाँ × $${M.CROP.price} = $${M.cropValue}; आधा मालिक को
$${M.cropperGets} बनाम $${M.CROP.bill} का बिल · बकाया: $${M.debtNow(c)}`;
      case 'nadir': { const s = M.shown(c); return `Louisiana, पंजीकृत अश्वेत मतदाता
${s.map(([y, v]) => `${y}: ${n(v)}`).join(' · ')}`; }
      case 'color': { const s = M.sideNow(c); return `${s.who} (${s.where})\n${s.how}`; }
      case 'inst': { const y = M.inYear(c), e = M.instNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'harlem': { const f = M.formNow(c); return `${f.name}: ${f.who}\n${f.what}`; }
      case 'school': { const y = M.shYear(c), e = M.shelfNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'migr': { const y = M.mgYear(c); return `${Math.floor(y)}: दक्षिण में रहने वाले अश्वेत अमेरिकियों का ${M.southShare(y).toFixed(1)}%
${M.CITIES.map(k => `${k.name} ${n(M.cityPop(k, Math.min(y, 1930)))}`).join(' · ')}${y > 1930 ? ' (1930)' : ''}`; }
      case 'unia': return `UNIA: Kingston ${M.UNIA.founded}, New York ${M.UNIA.ny}
Black Star Line ${M.UNIA.blackStar}; ${M.UNIA.countries} से अधिक देशों में Negro World`;
      default: return '';
    }
  },
});
