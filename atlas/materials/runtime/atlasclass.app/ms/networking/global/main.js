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
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "kelulusan kembali" : o.out > 0 ? "permintaan bayaran keluar" : "di kaunter bayaran"}
${M.ROUTE0.length - 1} lompatan setiap hala`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C, I dan A semuanya terjejas" : `${M.CIA[c.k].name} compromised`) : "C, I dan A utuh"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `gangguan ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
${M.missed(o.start)} daripada ${M.TX_DAY} bayaran terlepas`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP: ${c >= M.TCP_DONE ? `kesemua ${M.TU.n} dihantar` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "menghantar, menjejak pengakuan"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} daripada ${M.TU.n} dihantar` : "menghantar, tanpa pengakuan"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `Lapisan OSI ${o.layer} · ${M.OSI[o.layer - 1][1]}: ${M.OSI[o.layer - 1][2]}
TCP/IP: ${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}: memeriksa ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()}
${r.found ? `kerosakan ditemui selepas ${r.seen.length} semakan` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
direktori kerja ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `SSH ke ${M.SFTP.host}, port ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}: muat naik` : f.get > 0 ? `get ${M.SFTP.get}: muat turun` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `balasan kepada ${M.NAT.pub}
diterjemahkan kepada ${M.NAT.priv}` : `daripada ${M.NAT.priv}
ditulis semula kepada ${M.NAT.pub}`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 sesak" : "semua pautan lapang"}
laluan ${b.p.join(' → ')}, metrik ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `pautan terputus selepas lompatan ${M.TRACE.fail}` : "semua pautan berfungsi"}
lompatan disenaraikan ${r.shown} daripada ${M.HOPS.length}`; }
      case 'threat': { const c = t(s, 'threat'); return `rata: ${M.infected(c, false)} daripada ${M.LAT.n} terjejas
bersegmen: ${M.infected(c, true)} daripada ${M.LAT.n}`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `baris log ${d.lines} daripada ${M.LOG.length}
amaran IDS · sekatan IPS`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `siaran dari port ${v.from}, VLAN ${id}
sampai ke port ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} heksatet × ${M.V6.per} bit = ${M.V6.bits} bit
${v.run > 0.5 ? "jujukan sifar ditulis ::" : v.lead > 0.5 ? "sifar di hadapan digugurkan" : "ditulis sepenuhnya"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
