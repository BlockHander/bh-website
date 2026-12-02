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
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "批准返回" : o.out > 0 ? "支付请求发出" : "在收银台"}
单程 ${M.ROUTE0.length - 1} 跳`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "C、I、A 全部受损" : `${M.CIA[c.k].name} compromised`) : "C、I、A 完好"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `中断 ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
${M.TX_DAY} 笔支付中漏掉 ${M.missed(o.start)} 笔`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP：${c >= M.TCP_DONE ? `全部 ${M.TU.n} 笔已送达` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "发送中，跟踪确认"}
UDP：${c >= M.UDP_DONE ? `${M.TU.n} 个中已送达 ${M.TU.n - 1} 个` : "发送中，没有确认"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `OSI 第 ${o.layer} 层 · ${M.OSI[o.layer - 1][1]}：${M.OSI[o.layer - 1][2]}
TCP/IP：${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}：正在检查 ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()}
${r.found ? `检查 ${r.seen.length} 次后找到故障` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
工作目录 ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `SSH 连接 ${M.SFTP.host}，端口 ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}：上传` : f.get > 0 ? `get ${M.SFTP.get}：下载` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `回复给 ${M.NAT.pub}
转换为 ${M.NAT.priv}` : `来自 ${M.NAT.priv}
改写为 ${M.NAT.pub}`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 拥塞" : "所有链路畅通"}
路由 ${b.p.join(' → ')}，度量值 ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `第 ${M.TRACE.fail} 跳之后链路中断` : "所有链路正常"}
已列出的跳数 ${r.shown}/${M.HOPS.length}`; }
      case 'threat': { const c = t(s, 'threat'); return `扁平：${M.LAT.n} 台中有 ${M.infected(c, false)} 台受损
分段：${M.LAT.n} 台中有 ${M.infected(c, true)} 台`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `日志行 ${d.lines}/${M.LOG.length}
IDS 警报 · IPS 拦截`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `从端口 ${v.from} 广播，VLAN ${id}
到达端口 ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets} 个十六位组 × ${M.V6.per} 位 = ${M.V6.bits} 位
${v.run > 0.5 ? "全零段写作 ::" : v.lead > 0.5 ? "去掉前导零" : "完整写出"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
