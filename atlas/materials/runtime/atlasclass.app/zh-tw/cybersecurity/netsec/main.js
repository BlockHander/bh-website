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
${k.verdict}，防火牆 ${k.fw}，規則 ${k.rule + 1}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `已被污染：保留 ${M.arpCopied(c)} 份副本` : "表格正確"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `MAC 表 ${m.rows.length} / ${M.FLOOD.cap}，${m.rows.filter(r => r.fake).length} 筆是假的
${m.shut ? `連接埠 ${M.FLOOD.port} 已關閉` : m.full ? "已滿：訊框被灌向所有連接埠" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "被污染的記錄" : "正確的記錄"}`; }
      case 'smurf': return `對 ${M.SMURF.bcast} 的請求
受害者收到的回覆：${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `涵蓋範圍 ${M.wifiReach(sec).toFixed(1)} m，外人在 ${M.WIFI_DOUT.toFixed(1)} m 處
${M.hearsOutside(sec > 0.5) ? "訊號洩漏到外面" : "訊號留在裡面"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `VPN 閘道器 ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "分割通道：部分流量在外面" : "所有流量都在通道內"}`;
      case 'seg': { const c = t(s, 'seg'); return `扁平：${M.SEG.n} 台中有 ${M.infectedAt(c, false)} 台被感染
分段：${M.SEG.n} 台中有 ${M.infectedAt(c, true)} 台`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `規則 ${a.hit + 1}:${M.ACL[a.hit].act}` : "依序檢查規則"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
CED 順序 ${M.decide(M.ORDER[0], p)} · 反向 ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS：警報，攻擊通過
NIPS：警報，攻擊被阻擋`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `門檻 ${Math.round(th)}%：${k.alerts} 則警報
${k.falseAlerts} 則誤報，漏掉 ${k.missed} 次攻擊`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `簽章：${k[1]}${M.SIG.db.includes(k[0]) ? "，已抓到" : k[0] === 'new' ? "，已漏掉" : ''}
異常：${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length} 小時超出範圍`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
