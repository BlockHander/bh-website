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
Firewall ${k.fw} पर ${k.verdict}, नियम ${k.rule + 1}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `विषाक्त: रखी गई प्रतियाँ ${M.arpCopied(c)}` : "तालिका सही"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `MAC तालिका ${M.FLOOD.cap} में से ${m.rows.length}, ${m.rows.filter(r => r.fake).length} नकली
${m.shut ? `पोर्ट ${M.FLOOD.port} बंद` : m.full ? "भरी हुई: फ़्रेम बाढ़ की तरह फैले" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "विषाक्त रिकॉर्ड" : "सही रिकॉर्ड"}`; }
      case 'smurf': return `${M.SMURF.bcast} को अनुरोध
पीड़ित पर उत्तर: ${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `पहुँच ${M.wifiReach(sec).toFixed(1)} m, बाहरी व्यक्ति ${M.WIFI_DOUT.toFixed(1)} m पर
${M.hearsOutside(sec > 0.5) ? "संकेत बाहर रिसता है" : "संकेत भीतर रहता है"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `VPN गेटवे ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "स्प्लिट टनलिंग: कुछ ट्रैफ़िक बाहर" : "सारा ट्रैफ़िक सुरंग में"}`;
      case 'seg': { const c = t(s, 'seg'); return `समतल: ${M.SEG.n} में से ${M.infectedAt(c, false)} संक्रमित
विभाजित: ${M.SEG.n} में से ${M.infectedAt(c, true)}`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `नियम ${a.hit + 1}: ${M.ACL[a.hit].act}` : "नियम क्रम से जाँचे जा रहे हैं"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
CED क्रम ${M.decide(M.ORDER[0], p)} · उलटा ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS: अलर्ट, हमला गुज़र जाता है
NIPS: अलर्ट, हमला ब्लॉक`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `सीमा ${Math.round(th)}%: ${k.alerts} अलर्ट
${k.falseAlerts} झूठे, ${k.missed} हमले चूके`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `सिग्नेचर: ${k[1]}${M.SIG.db.includes(k[0]) ? ", पकड़ा गया" : k[0] === 'new' ? ", चूक गया" : ''}
विसंगति: बैंड के बाहर ${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length} घंटे`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
