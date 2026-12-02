// Chapter 4 of AP Networking: managing our global connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "phê duyệt quay về" : o.out > 0 ? "yêu cầu thanh toán đi ra" : "tại quầy thanh toán"}
${M.ROUTE0.length - 1} chặng mỗi chiều`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C, I và A đều bị xâm phạm" : `${M.CIA[c.k].name} compromised`) : "C, I và A còn nguyên vẹn"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `ngừng hoạt động ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
bỏ lỡ ${M.missed(o.start)} trên ${M.TX_DAY} giao dịch thanh toán`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP: ${c >= M.TCP_DONE ? `đã gửi đủ ${M.TU.n}` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "đang gửi, theo dõi các xác nhận"}
UDP: ${c >= M.UDP_DONE ? `đã gửi được ${M.TU.n - 1} trên ${M.TU.n}` : "đang gửi, không có xác nhận"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `Tầng OSI ${o.layer} · ${M.OSI[o.layer - 1][1]}: ${M.OSI[o.layer - 1][2]}
TCP/IP: ${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}: đang kiểm tra ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()}
${r.found ? `tìm ra lỗi sau ${r.seen.length} lần kiểm tra` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
thư mục làm việc ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `SSH đến ${M.SFTP.host}, cổng ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}: tải lên` : f.get > 0 ? `get ${M.SFTP.get}: tải xuống` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `phản hồi gửi đến ${M.NAT.pub}
được dịch thành ${M.NAT.priv}` : `từ ${M.NAT.priv}
được viết lại thành ${M.NAT.pub}`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 bị nghẽn" : "mọi liên kết thông suốt"}
đường đi ${b.p.join(' → ')}, số đo ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `liên kết đứt sau chặng ${M.TRACE.fail}` : "mọi liên kết hoạt động"}
đã liệt kê ${r.shown} trên ${M.HOPS.length} chặng`; }
      case 'threat': { const c = t(s, 'threat'); return `mạng phẳng: ${M.infected(c, false)} trên ${M.LAT.n} bị xâm phạm
đã phân đoạn: ${M.infected(c, true)} trên ${M.LAT.n}`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `dòng nhật ký ${d.lines} trên ${M.LOG.length}
cảnh báo IDS · lượt chặn IPS`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `quảng bá từ cổng ${v.from}, VLAN ${id}
đến các cổng ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} hextet × ${M.V6.per} bit = ${M.V6.bits} bit
${v.run > 0.5 ? "dãy số 0 được viết gọn thành ::" : v.lead > 0.5 ? "đã bỏ các số 0 đứng đầu" : "viết đầy đủ"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
