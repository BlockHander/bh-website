// Chapter 1 of AP Networking: managing my connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const r0 = Math.round;

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 6.4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `đang kiểm tra: ${d.checking ? M.GAUGES0[d.look] : '—'}
RAM ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `bước: ${M.STEPS[p.at]}
ghi chú ${Math.min(p.notes, M.NOTES.length)} trên ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `dung lượng trống ${r0(M.AFTER_PCT)}%
đã kiểm chứng thủ công` : `dung lượng trống ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "gợi ý của AI về" : "đang đọc dữ liệu chẩn đoán"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%
cao hơn mức ${M.HIGH[0]}–${M.HIGH[1]}%`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `dung lượng trống ${r0(m.free)}%
Wi-Fi ${m.bars} trên 4 vạch ở khoảng cách ${m.d.toFixed(1)} m`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "đã kết nối với HomeNet: đã xác minh" : j.wrong > 0.5 ? "sai mật khẩu" : j.pick > 0.5 ? "đang nhập mật khẩu" : "chưa kết nối"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `${r0(n)} thiết bị đang hoạt động
máy tính của bạn ≈ ${r0(M.LINK / n)} Mbps trên ${M.LINK}`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "dữ liệu bị sao chép ra ngoài" : a.link > 0.5 ? "truy cập trái phép" : "thiết bị an toàn"}\n${a.spread > 0.99 ? "phần mềm độc hại lây sang 2 thiết bị" : a.mal > 0.99 ? "phần mềm độc hại đang chạy" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "các biện pháp kiểm soát đã áp dụng\ncác mối đe dọa bị chặn" : "không có biện pháp kiểm soát\ncác mối đe dọa tới được thiết bị";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} ký tự, độ dài ${p.length}
trường hợp xấu nhất ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `số lần thử không hợp lệ ${l.tried} trên ${M.LOCK.after}
${l.locked ? `bị khóa ${M.LOCK.minutes} phút` : "mở cho các lần thử"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "mật khẩu riêng biệt\nvụ xâm phạm dừng lại ở một tài khoản" : "một mật khẩu cho mọi nơi\nvụ xâm phạm mở được cả ba tài khoản";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `chế độ bảo mật: ${M.MODES[k][0]}
dữ liệu bị bắt giữ ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
