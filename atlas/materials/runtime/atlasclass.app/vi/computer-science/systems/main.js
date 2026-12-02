// Chapter 4: computer systems and networks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['grow'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `đã gửi ${M.SENT.filter(x => x <= c).length} trên ${M.CHUNKS.length}
đã đến ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "một mạng: một loại hệ thống tính toán" : d.links > 0.5 ? `${M.DEVICES.length} thiết bị, ${M.DEV_LINKS.length} liên kết` : `${M.DEVICES.length} thiết bị tính toán`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `đường ${r.k + 1} trên ${M.PATHS1.length}: ${M.pathText(r.p)}
${r.p.length - 1} chặng`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps: ${M.received(M.BW.wide, c)} trên ${M.BW.file} Mb   ${M.BW.narrow} Mbps: ${M.received(M.BW.narrow, c)} trên ${M.BW.file} Mb
thời gian ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} thiết bị
điện thoại tới ${g ? "cảm biến của mạng mới" : "máy chủ của trường"}: ${r.length - 1} chặng`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `đã tạo ${Math.min(p.k, M.CHUNKS.length)} trên ${M.CHUNKS.length} gói tin
tiêu đề: đến, từ, số thứ tự`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP: ${c >= M.TCP_DONE ? `cả ${M.TU.n} gói đúng thứ tự lúc ${f(M.TCP_DONE)} s` : "đợi đủ mọi gói tin"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} trên ${M.TU.n} lúc ${f(M.UDP_DONE)} s` : "chuyển tiếp ngay khi nhận được"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "Phản hồi HTTP đã đến: trang 2" : w.res > 0 ? "Phản hồi HTTP: trang web" : w.req > 0 ? "Yêu cầu HTTP cho trang 2" : "đang xem trang 1"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `liên kết ${M.FAIL.link.replace('-', '–')} bị hỏng` : "mọi liên kết đều hoạt động"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} liên kết: ${r.link.replace('-', '–')} hỏng
A tới B ${M.connected(G, 'A', 'B', [r.link]) ? "vẫn còn kết nối" : "bị cắt đứt"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `thời gian ${Math.round(x)} s
tuần tự ${M.SEQ_TIME} s   song song ${M.PAR3} s   độ tăng tốc ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `độ tăng tốc ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} bộ xử lý: ${M.spTime(k)} s
${sp}` : `1 bộ xử lý: ${M.spTime(k)} s
${sp}`; }
      case 'dist': return `một máy tính ${M.DIST.one} giờ
${M.DIST.parts} máy tính ${M.DIST.each} giờ + ${M.DIST.combine} giờ gộp kết quả = ${M.DIST.total} giờ`;
    }
    return '';
  },
});
export const PRACTICE = {};
