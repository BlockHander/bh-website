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
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `sent ${M.SENT.filter(x => x <= c).length} of ${M.CHUNKS.length}\narrived ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? 'a network: a type of computing system' : d.links > 0.5 ? `${M.DEVICES.length} devices, ${M.DEV_LINKS.length} links` : `${M.DEVICES.length} computing devices`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `path ${r.k + 1} of ${M.PATHS1.length}: ${M.pathText(r.p)}\n${r.p.length - 1} hops`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps: ${M.received(M.BW.wide, c)} of ${M.BW.file} Mb   ${M.BW.narrow} Mbps: ${M.received(M.BW.narrow, c)} of ${M.BW.file} Mb\ntime ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} devices\nphone to ${g ? 'the new network’s sensor' : 'the school server'}: ${r.length - 1} hops`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `packets made ${Math.min(p.k, M.CHUNKS.length)} of ${M.CHUNKS.length}\nheader: to, from, number`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP: ${c >= M.TCP_DONE ? `all ${M.TU.n} in order at ${f(M.TCP_DONE)} s` : 'waiting for every packet'}\nUDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} of ${M.TU.n} at ${f(M.UDP_DONE)} s` : 'handing on as they come'}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? 'HTTP response arrived: page 2' : w.res > 0 ? 'HTTP response: the page' : w.req > 0 ? 'HTTP request for page 2' : 'viewing page 1'; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `link ${M.FAIL.link.replace('-', '–')} failed` : 'all links working'}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} links: ${r.link.replace('-', '–')} down\nA to B ${M.connected(G, 'A', 'B', [r.link]) ? 'still connected' : 'cut off'}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `time ${Math.round(x)} s\nsequential ${M.SEQ_TIME} s   parallel ${M.PAR3} s   speedup ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `speedup ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} processors: ${M.spTime(k)} s\n${sp}` : `1 processor: ${M.spTime(k)} s\n${sp}`; }
      case 'dist': return `one computer ${M.DIST.one} h\n${M.DIST.parts} computers ${M.DIST.each} h + ${M.DIST.combine} h combining = ${M.DIST.total} h`;
    }
    return '';
  },
});
export const PRACTICE = {};
