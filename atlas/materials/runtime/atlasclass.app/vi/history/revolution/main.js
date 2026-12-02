// Chapter 3 of US history: Revolution and the Constitution, 1754–1800, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const last = (list, y) => (M.at(list, y) || list[0]);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['syw', 'west', 'war', 'abol', 'ratify'],
  buildWorld,
  // reduced motion: each scene's still is the same moment of its clock, chosen to show the idea (the snake joined,
  // Saratoga, the Tea Party, the Constitution in force…)
  state: (clock, reduced) => ({ c: reduced ? 24 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'snake': { const j = M.snakeJoin(c); return `“Join, or Die”: ${M.SNAKE.paper}, ${M.SNAKE.date}
${j > 0.97 ? "tám mảnh ghép lại" : j < 0.03 ? "tám mảnh, tách rời" : 'joining'}`; }
      case 'syw': { const y = M.sywYear(c), e = last(M.SYW_EVENTS, y); return `${M.monthOf(y)}\n${e[1]}`; }
      case 'tax': { const y = M.taxYear(c), a = M.ACTS.filter(x => y >= x.y).pop(); return `${Math.floor(y)}${a ? ` · ${a.name}` : ''}`; }
      case 'press': return `Common Sense, ${M.PRESS.cs.date} · ${M.PRESS.cs.pages} trang
tờ ${M.pulls(c) % M.PRESS.pulls + 1} trên ${M.PRESS.pulls} trên máy in`;
      case 'war': { const y = M.warYear(c), n = last(M.WAR_NOTES, y); return `${M.monthOf(y)}\n${n[1]}`; }
      case 'abol': { const y = M.abolYear(c), n = M.ABOLITION.filter(r => y >= r[1]).length; return `${Math.floor(y)} · ${n} trên ${M.ABOLITION.length} bang miền Bắc xóa bỏ chế độ nô lệ`; }
      case 'art': { const v = M.artVote(c); return `${v.half ? 'amendment' : "biện pháp lớn"}: ${v.yes} trên ${v.need} cần có${v.done ? (v.passed ? " · thông qua" : " · thất bại") : ''}`; }
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · ${n} trên 13 bang phê chuẩn (cần ${M.RAT.needed})${n >= M.RAT.needed ? "\nHiến pháp có hiệu lực giữa các bang đó" : ''}`; }
      case 'con': return `${M.CHECKS[M.checkAt(c)][1]}
Hạ viện ${M.HOUSE_1792} ghế (${M.EXTRA_ALL} từ cách tính ba phần năm) · Thượng viện ${M.SENATE_1792}`;
      case 'debt': return `nợ cần hợp nhất: khoảng $${M.DEBT_ALL} triệu
nợ bang được đảm nhận: tới $${M.DEBT.assumed} triệu`;
      case 'ident': return (M.at(M.BUILD, M.identU(c)) || M.BUILD[0])[1];
      case 'west': { const y = M.westYear(c), n = 13 + M.ADMITTED.filter(r => y >= r[1]).length, e = M.WEST_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · ${n} bang${y >= 1790 ? ` · điều tra dân số ${y >= 1800 ? 1800 : 1790}: ${M.fmt(M.POP[y >= 1800 ? 1800 : 1790])}` : ''}${e ? `\n${e[1]}` : ''}`; }
      case 'syn': { const y = M.synYear(c), e = M.SYN_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · khoảng ${M.popAt(y).toFixed(2)} triệu người${e ? `\n${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
