// Chapter 3: securing networks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 8.6,
  lookKeys: ['ps', 'secure'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'net': { const k = M.NET_PK[M.netAt(t(s, 'net')).k]; return `${M.pkText(k.p)}
${k.verdict} tại Tường lửa ${k.fw}, quy tắc ${k.rule + 1}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `bị đầu độc: giữ ${M.arpCopied(c)} bản sao` : "bảng đúng"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `Bảng MAC ${m.rows.length} trên ${M.FLOOD.cap}, ${m.rows.filter(r => r.fake).length} giả
${m.shut ? `cổng ${M.FLOOD.port} đã đóng` : m.full ? "đầy: khung bị tràn ra mọi cổng" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "bản ghi bị đầu độc" : "bản ghi đúng"}`; }
      case 'smurf': return `yêu cầu tới ${M.SMURF.bcast}
phản hồi tại nạn nhân: ${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `tầm phát ${M.wifiReach(sec).toFixed(1)} m, người ngoài ở ${M.WIFI_DOUT.toFixed(1)} m
${M.hearsOutside(sec > 0.5) ? "tín hiệu rò ra ngoài" : "tín hiệu ở trong"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `cổng VPN ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "đường hầm tách: một phần lưu lượng đi ngoài" : "toàn bộ lưu lượng trong đường hầm"}`;
      case 'seg': { const c = t(s, 'seg'); return `phẳng: ${M.infectedAt(c, false)} trên ${M.SEG.n} bị nhiễm
phân đoạn: ${M.infectedAt(c, true)} trên ${M.SEG.n}`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `quy tắc ${a.hit + 1}: ${M.ACL[a.hit].act}` : "kiểm tra các quy tắc theo thứ tự"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
thứ tự theo CED ${M.decide(M.ORDER[0], p)} · đảo ngược ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS: cảnh báo, cuộc tấn công lọt qua
NIPS: cảnh báo, cuộc tấn công bị chặn`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `ngưỡng ${Math.round(th)}%: ${k.alerts} cảnh báo
${k.falseAlerts} sai, bỏ sót ${k.missed} cuộc tấn công`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `chữ ký: ${k[1]}${M.SIG.db.includes(k[0]) ? ", bắt được" : k[0] === 'new' ? ", bỏ sót" : ''}
bất thường: ${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length} giờ ngoài dải`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
