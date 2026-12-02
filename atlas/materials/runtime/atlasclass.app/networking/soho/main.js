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
      case 'soho': return (page.look.doc || 0) > 0.5 ? `${wired} wired · ${wless} wireless · 1 coaxial\n${M.ENDPOINTS0.length} endpoints` : `${M.ENDPOINTS0.length} endpoints, ${M.FLOWS.length} flows at once\none connection to the ISP`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `port ${bad[0][1] + 1}: ${bad[0][0] === 'red' ? 'red' : 'unlit'}\n${M.LED_MEANS[bad[0][0]]}` : 'every light green\nnormal operation'; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `${S.received} of ${S.sent} replies, ${S.loss}% loss, average ${S.avg} ms` : `replies ${p.echoes.filter(e => !e.lost && e.u >= 1).length} of ${p.echoes.length}`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', 'ipconfig /release', 'ipconfig /renew', 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip} (from DHCP)` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}\nbyte ${m.k + 1}: ${b} = ${parseInt(b, 16)} (${m.k < 3 ? 'OUI' : 'device'})`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}: ${r[1]}\nforwarded to port ${r[2]} only`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `octet ${q.k + 1}: ${b} = ${M.fromBits(b)}\n${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`to ${M.KINDS.web}: public\nout through ${M.KINDS.pub}`, `to ${M.KINDS.stray}: private\ndropped on the internet`, `to ${M.LOOPBACK}: loopback\nnever leaves the laptop`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `ARP reply: ${M.ARP.target[1]}\nis at ${M.ARP.target[2]}` : `ARP request, to all\nwho has ${M.ARP.target[1]}?`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `fiber ${M.MEDIA_GBPS.fiberLo}–${M.MEDIA_GBPS.fiberHi} Gbps · twisted pair ${M.MEDIA_GBPS.utp} Gbps\ncoax ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps–${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `leased ${M.leasesAt(t(s, 'dhcp')).size} of ${M.POOL.size}\nstatic ${M.STATIC.length}, outside the pool`;
      case 'ai': return `suggested $${M.comma(M.AI.costS)} · fits $${M.AI.costF}\nbudget $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `verified: ${M.SERVER.clients.length} devices reach ${M.SERVER.ip}` : `step ${Math.max(1, q.k)} of ${M.SERVER.steps.length}\n${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? 'segmented: IoT and guests apart\nlateral movement stopped' : `reached: ${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}\none flat network`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}\nrule ${f.rule + 1}: ${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `grouped by ${g.by}\n${g.zones.length} zones and the rest`; }
    }
    return '';
  },
});
