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
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "aprovação voltando" : o.out > 0 ? "pedido de pagamento saindo" : "no caixa"}
${M.ROUTE0.length - 1} saltos em cada sentido`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C, I e A todos comprometidos" : `${M.CIA[c.k].name} compromised`) : "C, I e A intactos"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `queda ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
${M.missed(o.start)} de ${M.TX_DAY} pagamentos perdidos`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP: ${c >= M.TCP_DONE ? `todos os ${M.TU.n} entregues` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "enviando, acompanhando as confirmações"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} de ${M.TU.n} entregues` : "enviando, sem confirmações"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `Camada OSI ${o.layer} · ${M.OSI[o.layer - 1][1]}: ${M.OSI[o.layer - 1][2]}
TCP/IP: ${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}: verificando ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()}
${r.found ? `falha encontrada após ${r.seen.length} verificações` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
diretório de trabalho ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `SSH para ${M.SFTP.host}, porta ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}: envio` : f.get > 0 ? `get ${M.SFTP.get}: download` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `resposta para ${M.NAT.pub}
traduzida para ${M.NAT.priv}` : `de ${M.NAT.priv}
reescrito para ${M.NAT.pub}`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 congestionado" : "todos os enlaces livres"}
rota ${b.p.join(' → ')}, métrica ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `enlace fora do ar após o salto ${M.TRACE.fail}` : "todos os enlaces ativos"}
saltos listados ${r.shown} de ${M.HOPS.length}`; }
      case 'threat': { const c = t(s, 'threat'); return `plana: ${M.infected(c, false)} de ${M.LAT.n} comprometidos
segmentada: ${M.infected(c, true)} de ${M.LAT.n}`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `linhas do registro ${d.lines} de ${M.LOG.length}
alertas do IDS · bloqueios do IPS`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `broadcast da porta ${v.from}, VLAN ${id}
alcança as portas ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} hextetos × ${M.V6.per} bits = ${M.V6.bits} bits
${v.run > 0.5 ? "sequência de zeros escrita ::" : v.lead > 0.5 ? "zeros à esquerda omitidos" : "escrito por extenso"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
