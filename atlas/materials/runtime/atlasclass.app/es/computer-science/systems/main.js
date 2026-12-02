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
llegaron ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "una red: un tipo de sistema de cómputo" : d.links > 0.5 ? `${M.DEVICES.length} dispositivos, ${M.DEV_LINKS.length} enlaces` : `${M.DEVICES.length} dispositivos de cómputo`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `ruta ${r.k + 1} de ${M.PATHS1.length}: ${M.pathText(r.p)}
${r.p.length - 1} saltos`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps: ${M.received(M.BW.wide, c)} de ${M.BW.file} Mb   ${M.BW.narrow} Mbps: ${M.received(M.BW.narrow, c)} de ${M.BW.file} Mb
tiempo ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} dispositivos
teléfono a ${g ? "el sensor de la red nueva" : "el servidor de la escuela"}: ${r.length - 1} saltos`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `paquetes creados ${Math.min(p.k, M.CHUNKS.length)} de ${M.CHUNKS.length}
encabezado: para, de, número`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP: ${c >= M.TCP_DONE ? `los ${M.TU.n} en orden a los ${f(M.TCP_DONE)} s` : "esperando todos los paquetes"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} de ${M.TU.n} a los ${f(M.UDP_DONE)} s` : "entrega conforme llegan"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "Llegó la respuesta HTTP: página 2" : w.res > 0 ? "Respuesta HTTP: la página" : w.req > 0 ? "Solicitud HTTP de la página 2" : "viendo la página 1"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `falló el enlace ${M.FAIL.link.replace('-', '–')}` : "todos los enlaces funcionan"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} enlaces: ${r.link.replace('-', '–')} caídos
A a B ${M.connected(G, 'A', 'B', [r.link]) ? "sigue conectado" : "aislado"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `tiempo ${Math.round(x)} s
secuencial ${M.SEQ_TIME} s   paralelo ${M.PAR3} s   aceleración ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `aceleración ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} procesadores: ${M.spTime(k)} s
${sp}` : `1 procesador: ${M.spTime(k)} s
${sp}`; }
      case 'dist': return `una computadora ${M.DIST.one} h
${M.DIST.parts} computadoras ${M.DIST.each} h + ${M.DIST.combine} h de combinación = ${M.DIST.total} h`;
    }
    return '';
  },
});
export const PRACTICE = {};
