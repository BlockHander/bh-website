// Chapter 4: computer systems and networks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['grow'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `enviados ${M.SENT.filter(x => x <= c).length} de ${M.CHUNKS.length}
chegaram ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "uma rede: um tipo de sistema computacional" : d.links > 0.5 ? `${M.DEVICES.length} dispositivos, ${M.DEV_LINKS.length} enlaces` : `${M.DEVICES.length} dispositivos computacionais`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `caminho ${r.k + 1} de ${M.PATHS1.length}: ${M.pathText(r.p)}
${r.p.length - 1} saltos`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps: ${M.received(M.BW.wide, c)} de ${M.BW.file} Mb   ${M.BW.narrow} Mbps: ${M.received(M.BW.narrow, c)} de ${M.BW.file} Mb
tempo ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} dispositivos
celular até ${g ? "o sensor da nova rede" : "o servidor da escola"}: ${r.length - 1} saltos`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `pacotes feitos ${Math.min(p.k, M.CHUNKS.length)} de ${M.CHUNKS.length}
cabeçalho: para, de, número`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP: ${c >= M.TCP_DONE ? `todos os ${M.TU.n} em ordem aos ${f(M.TCP_DONE)} s` : "esperando todos os pacotes"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} de ${M.TU.n} aos ${f(M.UDP_DONE)} s` : "repassando à medida que chegam"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "Resposta HTTP chegou: página 2" : w.res > 0 ? "Resposta HTTP: a página" : w.req > 0 ? "Requisição HTTP da página 2" : "vendo a página 1"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `enlace ${M.FAIL.link.replace('-', '–')} falhou` : "todos os enlaces funcionando"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} enlaces: ${r.link.replace('-', '–')} fora do ar
A até B ${M.connected(G, 'A', 'B', [r.link]) ? "ainda conectados" : "isolados"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `tempo ${Math.round(x)} s
sequencial ${M.SEQ_TIME} s   paralelo ${M.PAR3} s   speedup ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `speedup ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} processadores: ${M.spTime(k)} s
${sp}` : `1 processador: ${M.spTime(k)} s
${sp}`; }
      case 'dist': return `um computador ${M.DIST.one} h
${M.DIST.parts} computadores ${M.DIST.each} h + ${M.DIST.combine} h combinando = ${M.DIST.total} h`;
    }
    return '';
  },
});
export const PRACTICE = {};
