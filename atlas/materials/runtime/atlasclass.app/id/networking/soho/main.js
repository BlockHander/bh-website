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
      case 'soho': return (page.look.doc || 0) > 0.5 ? `${wired} berkabel · ${wless} nirkabel · 1 koaksial
${M.ENDPOINTS0.length} perangkat ujung` : `${M.ENDPOINTS0.length} perangkat ujung, ${M.FLOWS.length} aliran sekaligus
satu koneksi ke ISP`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `port ${bad[0][1] + 1}: ${bad[0][0] === 'red' ? 'red' : 'unlit'}
${M.LED_MEANS[bad[0][0]]}` : "semua lampu hijau\nberoperasi normal"; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `${S.received} dari ${S.sent} balasan, kehilangan ${S.loss}%, rata-rata ${S.avg} ms` : `balasan ${p.echoes.filter(e => !e.lost && e.u >= 1).length} dari ${p.echoes.length}`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip} (dari DHCP)` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}
byte ${m.k + 1}: ${b} = ${parseInt(b, 16)} (${m.k < 3 ? 'OUI' : 'device'})`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}: ${r[1]}
hanya diteruskan ke port ${r[2]}`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `oktet ${q.k + 1}: ${b} = ${M.fromBits(b)}
${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`ke ${M.KINDS.web}: publik
keluar melalui ${M.KINDS.pub}`, `ke ${M.KINDS.stray}: privat
dibuang di internet`, `ke ${M.LOOPBACK}: loopback
tidak pernah meninggalkan laptop`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `Balasan ARP: ${M.ARP.target[1]}
ada di ${M.ARP.target[2]}` : `Permintaan ARP, ke semua
siapa yang punya ${M.ARP.target[1]}?`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `serat optik ${M.MEDIA_GBPS.fiberLo}–${M.MEDIA_GBPS.fiberHi} Gbps · twisted pair ${M.MEDIA_GBPS.utp} Gbps
koaksial ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps–${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `disewakan ${M.leasesAt(t(s, 'dhcp')).size} dari ${M.POOL.size}
statis ${M.STATIC.length}, di luar kumpulan`;
      case 'ai': return `disarankan $${M.comma(M.AI.costS)} · pas $${M.AI.costF}
anggaran $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `terverifikasi: ${M.SERVER.clients.length} perangkat menjangkau ${M.SERVER.ip}` : `langkah ${Math.max(1, q.k)} dari ${M.SERVER.steps.length}
${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? "tersegmentasi: IoT dan tamu dipisah\npergerakan lateral dihentikan" : `terjangkau: ${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}
satu jaringan datar`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}
aturan ${f.rule + 1}: ${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `dikelompokkan menurut ${g.by}
${g.zones.length} zona dan sisanya`; }
    }
    return '';
  },
});
