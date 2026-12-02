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
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `भेजे ${M.CHUNKS.length} में से ${M.SENT.filter(x => x <= c).length}
पहुँचे ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "एक नेटवर्क: कंप्यूटिंग सिस्टम का एक प्रकार" : d.links > 0.5 ? `${M.DEVICES.length} डिवाइस, ${M.DEV_LINKS.length} लिंक` : `${M.DEVICES.length} कंप्यूटिंग डिवाइस`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `पथ ${r.k + 1} / ${M.PATHS1.length}: ${M.pathText(r.p)}
${r.p.length - 1} हॉप`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps: ${M.BW.file} Mb में से ${M.received(M.BW.wide, c)} Mb   ${M.BW.narrow} Mbps: ${M.BW.file} Mb में से ${M.received(M.BW.narrow, c)} Mb
समय ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} डिवाइस
फ़ोन से ${g ? "नए नेटवर्क का सेंसर" : "स्कूल का सर्वर"} तक: ${r.length - 1} हॉप`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `${M.CHUNKS.length} में से ${Math.min(p.k, M.CHUNKS.length)} पैकेट बने
हेडर: किसको, किसने, क्रमांक`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP: ${c >= M.TCP_DONE ? `सभी ${M.TU.n} क्रम से ${f(M.TCP_DONE)} s पर` : "हर पैकेट की प्रतीक्षा"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n} में से ${M.TU.n - 1}, ${f(M.UDP_DONE)} s पर` : "जैसे-जैसे आते हैं, आगे बढ़ाता जाता है"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "HTTP प्रतिक्रिया पहुँची: पृष्ठ 2" : w.res > 0 ? "HTTP प्रतिक्रिया: पृष्ठ" : w.req > 0 ? "पृष्ठ 2 के लिए HTTP अनुरोध" : "पृष्ठ 1 देखा जा रहा है"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `लिंक ${M.FAIL.link.replace('-', '–')} विफल` : "सभी लिंक चालू"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} लिंक: ${r.link.replace('-', '–')} बंद
A से B ${M.connected(G, 'A', 'B', [r.link]) ? "अब भी जुड़ा है" : "कट गया"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `समय ${Math.round(x)} s
अनुक्रमिक ${M.SEQ_TIME} s   समानांतर ${M.PAR3} s   स्पीडअप ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `स्पीडअप ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} प्रोसेसर: ${M.spTime(k)} से.
${sp}` : `1 प्रोसेसर: ${M.spTime(k)} से.
${sp}`; }
      case 'dist': return `एक कंप्यूटर ${M.DIST.one} घंटे
${M.DIST.parts} कंप्यूटर ${M.DIST.each} घंटे + ${M.DIST.combine} घंटे जोड़ने के = ${M.DIST.total} घंटे`;
    }
    return '';
  },
});
export const PRACTICE = {};
