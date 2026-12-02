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
      case 'soho': return (page.look.doc || 0) > 0.5 ? `${wired} वायर्ड · ${wless} वायरलेस · 1 कोएक्सियल
${M.ENDPOINTS0.length} एंडपॉइंट` : `${M.ENDPOINTS0.length} एंडपॉइंट, एक साथ ${M.FLOWS.length} प्रवाह
ISP से एक कनेक्शन`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `पोर्ट ${bad[0][1] + 1}: ${bad[0][0] === 'red' ? 'red' : 'unlit'}
${M.LED_MEANS[bad[0][0]]}` : "हर बत्ती हरी\nसामान्य संचालन"; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `${S.sent} में से ${S.received} उत्तर, ${S.loss}% हानि, औसत ${S.avg} ms` : `उत्तर ${p.echoes.length} में से ${p.echoes.filter(e => !e.lost && e.u >= 1).length}`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip} (DHCP से)` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}
बाइट ${m.k + 1}: ${b} = ${parseInt(b, 16)} (${m.k < 3 ? 'OUI' : 'device'})`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}: ${r[1]}
केवल पोर्ट ${r[2]} पर फ़ॉरवर्ड किया गया`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `ऑक्टेट ${q.k + 1}: ${b} = ${M.fromBits(b)}
${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`${M.KINDS.web} तक: सार्वजनिक
${M.KINDS.pub} से बाहर गया`, `${M.KINDS.stray} तक: निजी
इंटरनेट पर गिरा दिया गया`, `${M.LOOPBACK} तक: लूपबैक
लैपटॉप से कभी बाहर नहीं जाता`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `ARP उत्तर: ${M.ARP.target[1]}
${M.ARP.target[2]} पर है` : `ARP अनुरोध, सभी को
${M.ARP.target[1]} किसके पास है?`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `फ़ाइबर ${M.MEDIA_GBPS.fiberLo}–${M.MEDIA_GBPS.fiberHi} Gbps · ट्विस्टेड पेयर ${M.MEDIA_GBPS.utp} Gbps
कोएक्स ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps–${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `${M.POOL.size} में से ${M.leasesAt(t(s, 'dhcp')).size} पट्टे पर
स्थिर ${M.STATIC.length}, पूल के बाहर`;
      case 'ai': return `सुझाया $${M.comma(M.AI.costS)} · $${M.AI.costF} में सही बैठता है
बजट $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `सत्यापित: ${M.SERVER.clients.length} डिवाइस ${M.SERVER.ip} तक पहुँचते हैं` : `चरण ${M.SERVER.steps.length} में से ${Math.max(1, q.k)}
${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? "खंडित: IoT और अतिथि अलग\nपार्श्व गति रुकी" : `पहुँचा: ${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}
एक सपाट नेटवर्क`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}
नियम ${f.rule + 1}: ${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `${g.by} के अनुसार समूहित
${g.zones.length} ज़ोन और बाकी`; }
    }
    return '';
  },
});
