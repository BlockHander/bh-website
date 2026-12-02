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
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `terkirim ${M.SENT.filter(x => x <= c).length} dari ${M.CHUNKS.length}
tiba ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "jaringan: salah satu jenis sistem komputasi" : d.links > 0.5 ? `${M.DEVICES.length} perangkat, ${M.DEV_LINKS.length} tautan` : `${M.DEVICES.length} perangkat komputasi`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `jalur ${r.k + 1} dari ${M.PATHS1.length}: ${M.pathText(r.p)}
${r.p.length - 1} lompatan`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps: ${M.received(M.BW.wide, c)} dari ${M.BW.file} Mb   ${M.BW.narrow} Mbps: ${M.received(M.BW.narrow, c)} dari ${M.BW.file} Mb
waktu ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} perangkat
ponsel ke ${g ? "sensor jaringan baru" : "server sekolah"}: ${r.length - 1} lompatan`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `paket dibuat ${Math.min(p.k, M.CHUNKS.length)} dari ${M.CHUNKS.length}
header: tujuan, asal, nomor`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP: ${c >= M.TCP_DONE ? `semua ${M.TU.n} berurutan pada ${f(M.TCP_DONE)} s` : "menunggu setiap paket"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n - 1} dari ${M.TU.n} pada ${f(M.UDP_DONE)} s` : "meneruskan begitu datang"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "respons HTTP tiba: halaman 2" : w.res > 0 ? "Respons HTTP: halamannya" : w.req > 0 ? "Permintaan HTTP untuk halaman 2" : "melihat halaman 1"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `tautan ${M.FAIL.link.replace('-', '–')} gagal` : "semua tautan berfungsi"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} tautan: ${r.link.replace('-', '–')} putus
A ke B ${M.connected(G, 'A', 'B', [r.link]) ? "masih terhubung" : "terputus"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `waktu ${Math.round(x)} s
sekuensial ${M.SEQ_TIME} s   paralel ${M.PAR3} s   percepatan ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `percepatan ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} prosesor: ${M.spTime(k)} s
${sp}` : `1 prosesor: ${M.spTime(k)} s
${sp}`; }
      case 'dist': return `satu komputer ${M.DIST.one} jam
${M.DIST.parts} komputer ${M.DIST.each} jam + ${M.DIST.combine} jam penggabungan = ${M.DIST.total} jam`;
    }
    return '';
  },
});
export const PRACTICE = {};
