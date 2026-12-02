// Chapter 9 of AP World History: globalization, c. 1900–present (Unit 9), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y);
const last = (list, y) => { let k = null; for (const r of list) if (r.y <= y) k = r; return k; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25 : clock }),   // every run is 30 s; at 25 every scene holds at its last year
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   세계 인구 ${M.at(M.POP, y).toFixed(2)}십억${l ? `
최근의 연결: ${l.name}, ${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `대서양 횡단: ${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}
곡물 수확량 ${Y(y)}: 헥타르당 ${M.at(M.YIELD, y).toFixed(2)} t`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   기대 수명 ${M.at(M.LIFE, y).toFixed(1)}세
다섯 살 전에 사망하는 아동: ${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   CO₂ 배출량 연간 ${M.at(M.CO2, y).toFixed(1)}십억 t
대기 중 ${Math.round(M.at(M.PPM, y))} ppm (산업화 이전에는 약 ${M.PREIND})`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   무역 ${M.at(M.TRADE, y).toFixed(0)}% (세계 생산량 대비)${l ? `
시장으로 돌아선 나라: ${l.country === 'USA' ? "미국" : l.country}, ${l.y} (${l.who})` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   보통 선거권: 지도 위 ${M.sufLands}개 국가·지역 중 ${M.sufCount(y)}곳`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   월드컵 ${k[0]}: ${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   국제 연합 회원국: ${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
