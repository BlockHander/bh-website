// Chapter 4 of AP European History: scientific, philosophical and political developments, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),   // every run is 30 s; 24 s is late in each period, all drawn, Mars mid-loop
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.yearOf(c), a = M.ACADEMIES.filter(v => v.y <= y).pop(); return `${Math.round(y)}
Đã thành lập ${M.academiesBy(y)} trên ${M.ACADEMIES.length} viện hàn lâm${a ? `
mới nhất: ${a.name}, ${a.city} (${a.y})` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `Năm thứ ${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)} trên ${M.RUN / M.SKY.earth} của Trái Đất
Sao Hỏa, nhìn từ Trái Đất: ${M.retrograde(c) ? "đang lùi lại (nghịch hành)" : "đang di chuyển về phía đông giữa các vì sao"}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `Bách khoa toàn thư, ${Math.round(y)}
${e.text} trên ${M.ENCY.textVols} tập văn bản · ${e.plates} trên ${M.ENCY.plateVols} tập hình minh họa`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `năm thứ ${f.k + 1} trên 4: ${f.crops.map(k => M.CROPS[k].key).join(' · ')}
${e ? `Anh, ${e[0]}: ${e[1]} triệu` : ''}`; }
      case 'arts': return `Pháp, người biết ký tên (${M.LITERACY.periods.join(' → ')})
nam ${M.LITERACY.men.join('% → ')}% · nữ ${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ["những thay đổi trước đó → Cách mạng Khoa học", "Cách mạng Khoa học → Khai sáng", "Khai sáng → những tác động của nó"][k]; }
      default: return '';
    }
  },
});
