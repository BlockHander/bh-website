// Chapter 5: impact of computing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['sym', 'ca'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pk': { const p = M.pkAt(M.U(s, 'pk')), locked = p.shut > 0.5 && p.reveal < 0.5;
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "một khoá dùng chung, hoặc một cặp khoá" : page.look.ca ? "khoá công khai được một tổ chức chứng nhận" : "khoá: khoá công khai   mở khoá: khoá riêng"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `tác động đã lan tới ${shown.length} trên ${M.EFFECTS.length}
có lợi ${shown.filter(e => e.kind === 'good').length}   có hại ${shown.filter(e => e.kind === 'bad').length}   cả hai ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `người dùng ${M.sharedAt(M.U(s, 'spread'))} trên ${M.USERS}
mỗi người chia sẻ cho ${M.SHARE.fan}`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\nnhà có mạng"; }
      case 'bias': return `dữ liệu huấn luyện: ${M.TRAIN.a} A, ${M.TRAIN.b} B
đúng: A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `báo cáo ${M.crowdCount(M.U(s, 'crowd'))} trên ${M.CROWD_TOTAL}
${M.CROWD.devices} tình nguyện viên × ${M.CROWD.each}`;
      case 'ip': return `bản sao ${M.COPIES}   có trích dẫn ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `bản sao ${M.PLAGIARIZED + 1}: đạo văn` : "tất cả đều có trích dẫn"}`;
      case 'lic': return `được dùng làm nền tảng ${M.licAt(M.U(s, 'lic')).build} lần
chia sẻ · sửa đổi · đọc tự do`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `số đo ${t}
${M.PER_HOUR.toLocaleString('en-US')} mỗi giờ`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `mẩu dữ liệu ${c} trên ${M.CLUES.length}
số người khớp ${M.LEFT[c]} trên ${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `chủ sở hữu: qua ${Math.min(M.LAYERS.length, Math.floor(a.own))} trên ${M.LAYERS.length} lớp` : `kẻ tấn công: qua ${a.att >= 1 ? 1 : 0} trên ${M.LAYERS.length} lớp
chỉ có mật khẩu bị đánh cắp`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `chương trình bị nhiễm ${n} trên ${M.PROGS.length}`; }
      case 'net': return `điểm truy cập “${M.NET.name}”: giả mạo
gói tin bị đọc và bị sửa`;
    }
    return '';
  },
});
export const PRACTICE = {};
