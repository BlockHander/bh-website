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
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "la aprobación de regreso" : o.out > 0 ? "la solicitud de pago de ida" : "en la caja"}
${M.ROUTE0.length - 1} saltos de ida`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C, I y A comprometidas" : `${M.CIA[c.k].name} compromised`) : "C, I y A intactas"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `interrupción ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
${M.missed(o.start)} de ${M.TX_DAY} pagos perdidos`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP: ${c >= M.TCP_DONE ? `todos los ${M.TU.n} entregados` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "enviando, con seguimiento de acuses de recibo"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} de ${M.TU.n} entregados` : "enviando, sin acuses de recibo"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `Capa OSI ${o.layer} · ${M.OSI[o.layer - 1][1]}: ${M.OSI[o.layer - 1][2]}
TCP/IP: ${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}: revisando ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()}
${r.found ? `falla encontrada tras ${r.seen.length} revisiones` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
directorio de trabajo ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `SSH a ${M.SFTP.host}, puerto ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}: subir` : f.get > 0 ? `get ${M.SFTP.get}: descargar` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `respuesta a ${M.NAT.pub}
traducida a ${M.NAT.priv}` : `desde ${M.NAT.priv}
reescrita como ${M.NAT.pub}`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 congestionado" : "todos los enlaces libres"}
ruta ${b.p.join(' → ')}, métrica ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `enlace caído después del salto ${M.TRACE.fail}` : "todos los enlaces activos"}
saltos listados ${r.shown} de ${M.HOPS.length}`; }
      case 'threat': { const c = t(s, 'threat'); return `plana: ${M.infected(c, false)} de ${M.LAT.n} comprometidos
segmentada: ${M.infected(c, true)} de ${M.LAT.n}`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `líneas del registro ${d.lines} de ${M.LOG.length}
alertas del IDS · bloqueos del IPS`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `difusión desde el puerto ${v.from}, VLAN ${id}
llega a los puertos ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} hextetos × ${M.V6.per} bits = ${M.V6.bits} bits
${v.run > 0.5 ? "serie de ceros escrita ::" : v.lead > 0.5 ? "ceros iniciales omitidos" : "escrita completa"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
