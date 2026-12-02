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
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `dihantar ${M.SENT.filter(x => x <= c).length} daripada ${M.CHUNKS.length}
tiba ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "rangkaian: sejenis sistem pengkomputeran" : d.links > 0.5 ? `${M.DEVICES.length} peranti, ${M.DEV_LINKS.length} pautan` : `${M.DEVICES.length} peranti pengkomputeran`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `laluan ${r.k + 1} daripada ${M.PATHS1.length}: ${M.pathText(r.p)}
${r.p.length - 1} lompatan`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps: ${M.received(M.BW.wide, c)} daripada ${M.BW.file} Mb   ${M.BW.narrow} Mbps: ${M.received(M.BW.narrow, c)} daripada ${M.BW.file} Mb
masa ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} peranti
telefon ke ${g ? "penderia rangkaian baharu" : "pelayan sekolah"}: ${r.length - 1} lompatan`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `paket dibuat ${Math.min(p.k, M.CHUNKS.length)} daripada ${M.CHUNKS.length}
pengepala: kepada, daripada, nombor`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP: ${c >= M.TCP_DONE ? `kesemua ${M.TU.n} mengikut tertib pada ${f(M.TCP_DONE)} s` : "menunggu setiap paket"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} daripada ${M.TU.n} pada ${f(M.UDP_DONE)} s` : "diserahkan seperti yang tiba"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "Respons HTTP tiba: halaman 2" : w.res > 0 ? "Respons HTTP: halaman itu" : w.req > 0 ? "Permintaan HTTP untuk halaman 2" : "melihat halaman 1"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `pautan ${M.FAIL.link.replace('-', '–')} gagal` : "semua pautan berfungsi"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} pautan: ${r.link.replace('-', '–')} rosak
A ke B ${M.connected(G, 'A', 'B', [r.link]) ? "masih bersambung" : "terputus"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `masa ${Math.round(x)} s
berjujukan ${M.SEQ_TIME} s   selari ${M.PAR3} s   pecutan ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `pecutan ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} pemproses: ${M.spTime(k)} s
${sp}` : `1 pemproses: ${M.spTime(k)} s
${sp}`; }
      case 'dist': return `satu komputer ${M.DIST.one} j
${M.DIST.parts} komputer ${M.DIST.each} j + ${M.DIST.combine} j penggabungan = ${M.DIST.total} j`;
    }
    return '';
  },
});
export const PRACTICE = {};
