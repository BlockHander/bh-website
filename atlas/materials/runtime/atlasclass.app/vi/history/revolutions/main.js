// Chapter 5 of AP World History: Revolutions, c. 1750–1900, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${x.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['rev', 'net'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'atl': { const y = M.atlYear(c), e = M.eventAt(y, ['rev']); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'revs': { const y = M.atlYear(c), r = M.revAt(y); return `${Math.round(y)}${r ? `\n${r.name}, ${r.y}: ${r.text}` : ''}`; }
      case 'books': { const y = M.bookYear(c), b = M.bookNow(y); return `${Math.round(y)}${b ? `\n${b.who}, ${b.title} (${b.y})\n${b.idea}` : ''}`; }
      case 'engine': { const r = M.coalShown(c); return `${M.ENGINE.strokes / M.RUN * 60} nhịp mỗi phút (đang hiển thị)
${r ? `Than của Anh, ${r[0]}: khoảng ${r[1]} triệu tấn` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}: tỉ trọng sản xuất công nghiệp thế giới
Anh ${pc(M.shareAt('uk', y))} · Hoa Kỳ ${pc(M.shareAt('usa', y))}
Trung Quốc ${pc(M.shareAt('china', y))} · Ấn Độ ${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? "Ai Cập: các nhà máy nhà nước của Muhammad Ali" : y >= M.MEIJI.y ? "Nhật Bản: nhà nước Minh Trị công nghiệp hoá" : ' '}${y >= M.WITTE.transsib ? `
Đường sắt xuyên Siberia: đã xây ${Math.round(100 * M.transsibU(y))}%` : ''}`; }
      case 'capital': return "vốn: cổ đông → sở giao dịch → công ty\nlợi nhuận: cổ tức quay về tay các cổ đông";
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}: tuần làm việc hợp pháp cho lứa tuổi 13–18, ${h ? `${h} hours` : "không giới hạn"}
${M.strikeOut(c) > 0.5 ? "công nhân đang bãi công" : "nhà máy đang chạy"}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}: Manchester, khoảng ${Math.round(M.manchAt(y))}.000 người`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
