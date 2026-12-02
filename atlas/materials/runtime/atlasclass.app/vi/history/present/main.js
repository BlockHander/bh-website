// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["Thg 1", "Thg 2", "Thg 3", "Thg 4", "Tháng 5", "Thg 6", "Thg 7", "Thg 8", "Thg 9", "Thg 10", "Thg 11", "Thg 12"][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
Khối Xô viết: ${M.leftBy(y)} trong ${M.leftBy(3000)} quốc gia đã tách ra`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   thuế suất cao nhất ${M.topRate(y)}%   nợ liên bang $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)} nghìn tỉ
Bầu cử ${e.year}: ${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]} phiếu đại cử tri`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   đã tách ra: ${M.leftBy(y)} trong ${M.leftBy(3000)}${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   sản xuất ${M.lerpSeries(M.MFG, y).toFixed(1)}% việc làm   đoàn viên công đoàn ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
việc làm: sản xuất ${M.lerpSeries(M.MFG_N, y).toFixed(1)} triệu, dịch vụ ${M.lerpSeries(M.SERV_N, y).toFixed(1)} triệu`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `sau cuộc tổng điều tra ${y}: ${M.movedBy(k)} ghế Hạ viện đã chuyển từ năm 1980
người sinh ở nước ngoài ${fb[2]}% dân Mỹ (${fb[0]})`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   thất nghiệp ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   mới nhất: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
