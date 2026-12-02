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
      case 'amend': { const y = M.amYear(c), a = M.amNow(y), s = M.sitting(y); return `${Math.floor(y)}${a ? ` · ${a.n} 수정 조항(${a.y}): ${a.short}` : ''}
연방 의회에서(이 가운데): ${s.length ? s.map(l => l.name).join(', ') : 'none'}`; }
      case 'labor': return `가상의 한 해: ${M.CROP.bales}포대 × $${M.CROP.price} = $${M.cropValue}, 절반은 지주에게
청구액 $${M.CROP.bill}에 맞서 $${M.cropperGets} · 빚: $${M.debtNow(c)}`;
      case 'nadir': { const s = M.shown(c); return `루이지애나, 등록한 흑인 유권자
${s.map(([y, v]) => `${y}: ${n(v)}`).join(' · ')}`; }
      case 'color': { const s = M.sideNow(c); return `${s.who} (${s.where})\n${s.how}`; }
      case 'inst': { const y = M.inYear(c), e = M.instNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'harlem': { const f = M.formNow(c); return `${f.name}: ${f.who}\n${f.what}`; }
      case 'school': { const y = M.shYear(c), e = M.shelfNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'migr': { const y = M.mgYear(c); return `${Math.floor(y)}: 남부에 사는 흑인 미국인의 ${M.southShare(y).toFixed(1)}%
${M.CITIES.map(k => `${k.name} ${n(M.cityPop(k, Math.min(y, 1930)))}`).join(' · ')}${y > 1930 ? ' (1930)' : ''}`; }
      case 'unia': return `UNIA: 킹스턴 ${M.UNIA.founded}, 뉴욕 ${M.UNIA.ny}
블랙 스타 라인 ${M.UNIA.blackStar}, Negro World는 ${M.UNIA.countries}개국이 넘는 곳에서`;
      default: return '';
    }
  },
});
