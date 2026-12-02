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
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   dân số thế giới ${M.at(M.POP, y).toFixed(2)} tỷ${l ? `
mối liên kết mới nhất: ${l.name}, ${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `vượt Đại Tây Dương: ${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}
năng suất ngũ cốc ${Y(y)}: ${M.at(M.YIELD, y).toFixed(2)} tấn mỗi hecta`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   tuổi thọ ${M.at(M.LIFE, y).toFixed(1)} năm
trẻ em chết trước năm tuổi: ${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   CO₂ thải ra ${M.at(M.CO2, y).toFixed(1)} tỷ tấn mỗi năm
trong không khí ${Math.round(M.at(M.PPM, y))} ppm (khoảng ${M.PREIND} trước thời công nghiệp)`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   thương mại ${M.at(M.TRADE, y).toFixed(0)}% sản lượng thế giới${l ? `
quay sang thị trường: ${l.country === 'USA' ? "Hoa Kỳ" : l.country}, ${l.y} (${l.who})` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   quyền bầu cử phổ thông: ${M.sufCount(y)} trên ${M.sufLands} quốc gia và vùng lãnh thổ trên bản đồ`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   World Cup ${k[0]}: ${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   thành viên Liên Hợp Quốc: ${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
