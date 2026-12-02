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
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "persetujuan kembali" : o.out > 0 ? "permintaan pembayaran keluar" : "di kasir"}
${M.ROUTE0.length - 1} hop setiap arah`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C, I, dan A semuanya terganggu" : `${M.CIA[c.k].name} compromised`) : "C, I, dan A utuh"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `gangguan ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
${M.missed(o.start)} dari ${M.TX_DAY} pembayaran terlewat`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP: ${c >= M.TCP_DONE ? `semua ${M.TU.n} terkirim` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "mengirim, melacak acknowledgement"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} dari ${M.TU.n} terkirim` : "mengirim, tanpa acknowledgement"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `Lapisan OSI ${o.layer} · ${M.OSI[o.layer - 1][1]}: ${M.OSI[o.layer - 1][2]}
TCP/IP: ${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}: memeriksa ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()}
${r.found ? `kerusakan ditemukan setelah ${r.seen.length} pemeriksaan` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
working directory ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `SSH ke ${M.SFTP.host}, port ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}: unggah` : f.get > 0 ? `get ${M.SFTP.get}: unduh` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `balasan ke ${M.NAT.pub}
diterjemahkan ke ${M.NAT.priv}` : `dari ${M.NAT.priv}
ditulis ulang menjadi ${M.NAT.pub}`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 macet" : "semua tautan lancar"}
rute ${b.p.join(' → ')}, metrik ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `tautan putus setelah hop ${M.TRACE.fail}` : "semua tautan aktif"}
hop terdaftar ${r.shown} dari ${M.HOPS.length}`; }
      case 'threat': { const c = t(s, 'threat'); return `datar: ${M.infected(c, false)} dari ${M.LAT.n} terkompromi
tersegmentasi: ${M.infected(c, true)} dari ${M.LAT.n}`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `baris log ${d.lines} dari ${M.LOG.length}
Peringatan IDS · Blokir IPS`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `siaran dari port ${v.from}, VLAN ${id}
menjangkau port ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} hekstet × ${M.V6.per} bit = ${M.V6.bits} bit
${v.run > 0.5 ? "rangkaian nol ditulis ::" : v.lead > 0.5 ? "nol di depan dihilangkan" : "ditulis lengkap"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
