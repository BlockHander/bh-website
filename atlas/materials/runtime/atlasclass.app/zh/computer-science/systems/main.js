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
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `已发送 ${M.SENT.filter(x => x <= c).length} / ${M.CHUNKS.length}
已到达 ${got.length ? got.join(' ') : '—'}`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "网络：一种计算系统" : d.links > 0.5 ? `${M.DEVICES.length} 台设备，${M.DEV_LINKS.length} 条链路` : `${M.DEVICES.length} 台计算设备`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `第 ${r.k + 1} / ${M.PATHS1.length} 条路径：${M.pathText(r.p)}
${r.p.length - 1} 跳`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps：${M.received(M.BW.wide, c)} / ${M.BW.file} Mb   ${M.BW.narrow} Mbps：${M.received(M.BW.narrow, c)} / ${M.BW.file} Mb
用时 ${f(c)} s`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)} 台设备
手机到${g ? "新网络的传感器" : "学校服务器"}：${r.length - 1} 跳`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `已生成数据包 ${Math.min(p.k, M.CHUNKS.length)} / ${M.CHUNKS.length}
包头：目的地、来源、编号`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP：${c >= M.TCP_DONE ? `全部 ${M.TU.n} 个按顺序在 ${f(M.TCP_DONE)} s 时到达` : "等待每一个数据包"}
UDP：${c >= M.UDP_DONE ? `${M.TU.n} 个中的 ${M.TU.n - 1} 个在 ${f(M.UDP_DONE)} s 时` : "来一个交一个"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "HTTP 响应已到达：第 2 页" : w.res > 0 ? "HTTP 响应：页面" : w.req > 0 ? "对第 2 页的 HTTP 请求" : "正在查看第 1 页"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `链路 ${M.FAIL.link.replace('-', '–')} 已失效` : "所有链路正常"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `${r.side ? 'more' : 'fewer'} 条链路：${r.link.replace('-', '–')} 条中断
A 到 B ${M.connected(G, 'A', 'B', [r.link]) ? "仍然连通" : "被隔断"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `用时 ${Math.round(x)} s
顺序 ${M.SEQ_TIME} s   并行 ${M.PAR3} s   加速比 ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `加速比 ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k} 个处理器: ${M.spTime(k)} 秒
${sp}` : `1 个处理器: ${M.spTime(k)} 秒
${sp}`; }
      case 'dist': return `一台计算机 ${M.DIST.one} h
${M.DIST.parts} 台计算机 ${M.DIST.each} h + 合并 ${M.DIST.combine} h = ${M.DIST.total} h`;
    }
    return '';
  },
});
export const PRACTICE = {};
