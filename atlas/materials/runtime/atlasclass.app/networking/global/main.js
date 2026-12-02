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
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? 'approval coming back' : o.out > 0 ? 'payment request going out' : 'at the checkout'}\n${M.ROUTE0.length - 1} hops each way`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? 'C, I and A all compromised' : `${M.CIA[c.k].name} compromised`) : 'C, I and A intact'; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `outage ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}\n${M.missed(o.start)} of ${M.TX_DAY} payments missed`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP: ${c >= M.TCP_DONE ? `all ${M.TU.n} delivered` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : 'sending, tracking acknowledgements'}\nUDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} of ${M.TU.n} delivered` : 'sending, no acknowledgements'}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `OSI layer ${o.layer} · ${M.OSI[o.layer - 1][1]}: ${M.OSI[o.layer - 1][2]}\nTCP/IP: ${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}: checking ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()}\n${r.found ? `fault found after ${r.seen.length} checks` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}\nworking directory ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `SSH to ${M.SFTP.host}, port ${M.SFTP.port}\n${f.put > 0 ? `put ${M.SFTP.put}: upload` : f.get > 0 ? `get ${M.SFTP.get}: download` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `reply to ${M.NAT.pub}\ntranslated to ${M.NAT.priv}` : `from ${M.NAT.priv}\nrewritten to ${M.NAT.pub}`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? 'R3–R5 congested' : 'all links clear'}\nroute ${b.p.join(' → ')}, metric ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `link down after hop ${M.TRACE.fail}` : 'all links up'}\nhops listed ${r.shown} of ${M.HOPS.length}`; }
      case 'threat': { const c = t(s, 'threat'); return `flat: ${M.infected(c, false)} of ${M.LAT.n} compromised\nsegmented: ${M.infected(c, true)} of ${M.LAT.n}`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `log lines ${d.lines} of ${M.LOG.length}\nIDS alerts · IPS blocks`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `broadcast from port ${v.from}, VLAN ${id}\nreaches ports ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} hextets × ${M.V6.per} bits = ${M.V6.bits} bits\n${v.run > 0.5 ? 'zero run written ::' : v.lead > 0.5 ? 'leading zeros dropped' : 'written in full'}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
