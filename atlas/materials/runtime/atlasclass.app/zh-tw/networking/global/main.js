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
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "核准回傳中" : o.out > 0 ? "付款請求送出中" : "在結帳櫃檯"}
每趟 ${M.ROUTE0.length - 1} 個躍點`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C、I、A 全部受損" : `${M.CIA[c.k].name} compromised`) : "C、I、A 完好"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `中斷 ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
${M.TX_DAY} 筆中漏掉 ${M.missed(o.start)} 筆付款`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP：${c >= M.TCP_DONE ? `全部 ${M.TU.n} 筆都已送達` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "傳送中,追蹤確認回應"}
UDP：${c >= M.UDP_DONE ? `${M.TU.n} 筆中已送達 ${M.TU.n - 1} 筆` : "傳送中,沒有確認回應"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `OSI 第 ${o.layer} 層 · ${M.OSI[o.layer - 1][1]}:${M.OSI[o.layer - 1][2]}
TCP/IP:${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}:檢查 ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()}
${r.found ? `檢查 ${r.seen.length} 次後找到故障` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
工作目錄 ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `SSH 連到 ${M.SFTP.host},連接埠 ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}:上傳` : f.get > 0 ? `get ${M.SFTP.get}:下載` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `回覆 ${M.NAT.pub}
轉譯為 ${M.NAT.priv}` : `來自 ${M.NAT.priv}
改寫為 ${M.NAT.pub}`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 壅塞" : "所有連結暢通"}
路由 ${b.p.join(' → ')},度量值 ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `第 ${M.TRACE.fail} 躍點之後連結中斷` : "所有連結正常"}
已列出 ${r.shown} / ${M.HOPS.length} 個躍點`; }
      case 'threat': { const c = t(s, 'threat'); return `扁平:${M.LAT.n} 中有 ${M.infected(c, false)} 受感染
分段:${M.LAT.n} 中有 ${M.infected(c, true)}`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `日誌 ${d.lines} / ${M.LOG.length} 行
IDS 警示 · IPS 封鎖`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `從連接埠 ${v.from}、VLAN ${id} 廣播
抵達連接埠 ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} 個十六位元組 × ${M.V6.per} 位元 = ${M.V6.bits} 位元
${v.run > 0.5 ? "連續的零寫成 ::" : v.lead > 0.5 ? "省略前導零" : "完整寫出"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
