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
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "स्वीकृति लौट रही है" : o.out > 0 ? "भुगतान अनुरोध जा रहा है" : "चेकआउट पर"}
हर दिशा में ${M.ROUTE0.length - 1} हॉप`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C, I और A तीनों से समझौता हुआ" : `${M.CIA[c.k].name} compromised`) : "C, I और A सुरक्षित"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `आउटेज ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
${M.TX_DAY} में से ${M.missed(o.start)} भुगतान छूटे`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP: ${c >= M.TCP_DONE ? `सभी ${M.TU.n} पहुँचे` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "भेज रहा है, पावती (acknowledgement) ट्रैक कर रहा है"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n} में से ${M.TU.n - 1} पहुँचे` : "भेज रहा है, कोई पावती नहीं"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `OSI परत ${o.layer} · ${M.OSI[o.layer - 1][1]}: ${M.OSI[o.layer - 1][2]}
TCP/IP: ${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}: ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()} की जाँच
${r.found ? `${r.seen.length} जाँचों के बाद खराबी मिली` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
कार्यशील डायरेक्टरी ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `${M.SFTP.host} पर SSH, पोर्ट ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}: अपलोड` : f.get > 0 ? `get ${M.SFTP.get}: डाउनलोड` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `${M.NAT.pub} को उत्तर
${M.NAT.priv} में अनुवादित` : `${M.NAT.priv} से
${M.NAT.pub} में बदला गया`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 में भीड़" : "सभी लिंक साफ़"}
रूट ${b.p.join(' → ')}, मेट्रिक ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `हॉप ${M.TRACE.fail} के बाद लिंक डाउन` : "सभी लिंक चालू"}
${M.HOPS.length} में से ${r.shown} हॉप सूचीबद्ध`; }
      case 'threat': { const c = t(s, 'threat'); return `फ़्लैट: ${M.LAT.n} में से ${M.infected(c, false)} पर समझौता
सेगमेंटेड: ${M.LAT.n} में से ${M.infected(c, true)}`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `लॉग की ${M.LOG.length} में से ${d.lines} पंक्तियाँ
IDS अलर्ट · IPS ब्लॉक`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `पोर्ट ${v.from} से ब्रॉडकास्ट, VLAN ${id}
पोर्ट ${M.VLANS.find(x => x[0] === id)[2].join(', ')} तक पहुँचता है`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} हेक्सटेट × ${M.V6.per} बिट = ${M.V6.bits} बिट
${v.run > 0.5 ? "शून्यों की शृंखला :: से लिखी गई" : v.lead > 0.5 ? "आगे के शून्य हटाए गए" : "पूरा लिखा गया"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
