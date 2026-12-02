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
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `已送出 ${M.SENT.filter(x => x <= c).length} / ${M.CHUNKS.length}
已抵達 ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "網路：一種運算系統" : d.links > 0.5 ? `${M.DEVICES.length} 個裝置，${M.DEV_LINKS.length} 條連結` : `${M.DEVICES.length} 個運算裝置`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `第 ${r.k + 1} 條路徑，共 ${M.PATHS1.length} 條：${M.pathText(r.p)}
${r.p.length - 1} 躍點`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps：${M.received(M.BW.wide, c)} / ${M.BW.file} Mb   ${M.BW.narrow} Mbps：${M.received(M.BW.narrow, c)} / ${M.BW.file} Mb
時間 ${f(c)} 秒`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} 個裝置
手機到${g ? "新網路的感測器" : "學校伺服器"}：${r.length - 1} 躍點`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `封包已產生 ${Math.min(p.k, M.CHUNKS.length)} / ${M.CHUNKS.length}
標頭：收件者、寄件者、編號`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP：${c >= M.TCP_DONE ? `全部 ${M.TU.n} 個依序抵達，時間 ${f(M.TCP_DONE)} 秒` : "等待每個封包"}
UDP：${c >= M.UDP_DONE ? `${f(M.UDP_DONE)} 秒時 ${M.TU.n - 1} / ${M.TU.n}` : "一到就轉交"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "HTTP 回應已抵達：第 2 頁" : w.res > 0 ? "HTTP 回應：網頁" : w.req > 0 ? "對第 2 頁的 HTTP 請求" : "正在檢視第 1 頁"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `連結 ${M.FAIL.link.replace('-', '–')} 故障` : "所有連結運作正常"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} 條連結：${r.link.replace('-', '–')} 條中斷
A 到 B ${M.connected(G, 'A', 'B', [r.link]) ? "仍然連通" : "被切斷"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `時間 ${Math.round(x)} 秒
循序 ${M.SEQ_TIME} 秒   平行 ${M.PAR3} 秒   加速比 ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `加速比 ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} 個處理器: ${M.spTime(k)} 秒
${sp}` : `1 個處理器: ${M.spTime(k)} 秒
${sp}`; }
      case 'dist': return `一台電腦 ${M.DIST.one} 小時
${M.DIST.parts} 台電腦 ${M.DIST.each} 小時 + 合併 ${M.DIST.combine} 小時 = ${M.DIST.total} 小時`;
    }
    return '';
  },
});
export const PRACTICE = {};
