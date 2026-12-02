// Chapter 2: managing my shared connections (a SOHO network), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: ['doc', 'ctl'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'soho': return (page.look.doc || 0) > 0.5 ? `${wired} có dây · ${wless} không dây · 1 đồng trục
${M.ENDPOINTS0.length} thiết bị đầu cuối` : `${M.ENDPOINTS0.length} thiết bị đầu cuối, ${M.FLOWS.length} luồng cùng lúc
một kết nối tới ISP`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `cổng ${bad[0][1] + 1}: ${bad[0][0] === 'red' ? 'red' : 'unlit'}
${M.LED_MEANS[bad[0][0]]}` : "mọi đèn xanh\nhoạt động bình thường"; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `${S.received} trên ${S.sent} phản hồi, mất ${S.loss}%, trung bình ${S.avg} ms` : `phản hồi ${p.echoes.filter(e => !e.lost && e.u >= 1).length} trên ${p.echoes.length}`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip} (từ DHCP)` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}
byte ${m.k + 1}: ${b} = ${parseInt(b, 16)} (${m.k < 3 ? 'OUI' : 'device'})`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}: ${r[1]}
chỉ chuyển tiếp tới cổng ${r[2]}`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `octet ${q.k + 1}: ${b} = ${M.fromBits(b)}
${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`tới ${M.KINDS.web}: công cộng
đi ra qua ${M.KINDS.pub}`, `tới ${M.KINDS.stray}: riêng
bị loại bỏ trên Internet`, `tới ${M.LOOPBACK}: loopback
không bao giờ rời khỏi máy tính xách tay`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `phản hồi ARP: ${M.ARP.target[1]}
nằm ở ${M.ARP.target[2]}` : `yêu cầu ARP, gửi tới tất cả
ai có ${M.ARP.target[1]}?`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `cáp quang ${M.MEDIA_GBPS.fiberLo}–${M.MEDIA_GBPS.fiberHi} Gbps · cáp xoắn đôi ${M.MEDIA_GBPS.utp} Gbps
cáp đồng trục ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps–${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `đã cấp ${M.leasesAt(t(s, 'dhcp')).size} trên ${M.POOL.size}
tĩnh ${M.STATIC.length}, nằm ngoài dải`;
      case 'ai': return `đề xuất $${M.comma(M.AI.costS)} · vừa với $${M.AI.costF}
ngân sách $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `đã xác minh: ${M.SERVER.clients.length} thiết bị truy cập được ${M.SERVER.ip}` : `bước ${Math.max(1, q.k)} trên ${M.SERVER.steps.length}
${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? "đã phân đoạn: IoT và khách tách riêng\ndi chuyển ngang bị chặn" : `đã tới: ${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}
một mạng phẳng`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}
quy tắc ${f.rule + 1}: ${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `nhóm theo ${g.by}
${g.zones.length} vùng và phần còn lại`; }
    }
    return '';
  },
});
