// Chapter 3: securing networks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 8.6,
  lookKeys: ['ps', 'secure'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'net': { const k = M.NET_PK[M.netAt(t(s, 'net')).k]; return `${M.pkText(k.p)}
${k.verdict}于防火墙 ${k.fw}，规则 ${k.rule + 1}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `已被投毒：保留的副本 ${M.arpCopied(c)} 份` : "表是正确的"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `MAC 表 ${m.rows.length} / ${M.FLOOD.cap}，其中 ${m.rows.filter(r => r.fake).length} 条是假的
${m.shut ? `端口 ${M.FLOOD.port} 已关闭` : m.full ? "已满：数据帧泛洪" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "被投毒的记录" : "正确的记录"}`; }
      case 'smurf': return `发往 ${M.SMURF.bcast} 的请求
受害者收到的回复：${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `覆盖范围 ${M.wifiReach(sec).toFixed(1)} 米，外人位于 ${M.WIFI_DOUT.toFixed(1)} 米处
${M.hearsOutside(sec > 0.5) ? "信号泄漏到外面" : "信号留在室内"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `VPN 网关 ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "分流隧道：部分流量在隧道之外" : "所有流量都在隧道内"}`;
      case 'seg': { const c = t(s, 'seg'); return `扁平网络：${M.infectedAt(c, false)} / ${M.SEG.n} 被感染
分段网络：${M.infectedAt(c, true)} / ${M.SEG.n}`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `规则 ${a.hit + 1}：${M.ACL[a.hit].act}` : "按顺序检查规则"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
CED 顺序 ${M.decide(M.ORDER[0], p)} · 颠倒后 ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS：发出警报，攻击通过
NIPS：发出警报，攻击被阻断`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `阈值 ${Math.round(th)}%：${k.alerts} 条警报
${k.falseAlerts} 条误报，漏掉 ${k.missed} 次攻击`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `签名：${k[1]}${M.SIG.db.includes(k[0]) ? "，已捕获" : k[0] === 'new' ? "，漏报" : ''}
异常：${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length} 小时超出基线范围`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
