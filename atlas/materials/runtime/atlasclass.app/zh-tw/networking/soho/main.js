// Chapter 2: managing my shared connections (a SOHO network), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: ['doc', 'ctl'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'soho': return (page.look.doc || 0) > 0.5 ? `${wired} 條有線 · ${wless} 條無線 · 1 條同軸
${M.ENDPOINTS0.length} 台終端裝置'` : `${M.ENDPOINTS0.length} 台終端裝置,同時 ${M.FLOWS.length} 條流量
與 ISP 之間只有一條連線'`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `連接埠 ${bad[0][1] + 1}:${bad[0][0] === 'red' ? 'red' : 'unlit'}
${M.LED_MEANS[bad[0][0]]}'` : "所有燈號皆為綠色\n正常運作'"; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `收到 ${S.sent} 個回應中的 ${S.received} 個,封包遺失 ${S.loss}%,平均 ${S.avg} ms'` : `回應 ${p.echoes.filter(e => !e.lost && e.u >= 1).length} / ${p.echoes.length}`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip}(來自 DHCP)` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}
位元組 ${m.k + 1}:${b} = ${parseInt(b, 16)}(${m.k < 3 ? 'OUI' : 'device'})`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}:${r[1]}
只轉送到連接埠 ${r[2]}`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `八位元組 ${q.k + 1}:${b} = ${M.fromBits(b)}
${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`送往 ${M.KINDS.web}:公有
經由 ${M.KINDS.pub} 送出`, `送往 ${M.KINDS.stray}:私有
在網際網路上被丟棄`, `送往 ${M.LOOPBACK}:迴路
永遠不會離開筆電`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `ARP 回應:${M.ARP.target[1]}
位於 ${M.ARP.target[2]}` : `ARP 請求,廣播給所有裝置
誰有 ${M.ARP.target[1]}?`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `光纖 ${M.MEDIA_GBPS.fiberLo}–${M.MEDIA_GBPS.fiberHi} Gbps · 雙絞線 ${M.MEDIA_GBPS.utp} Gbps
同軸 ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps–${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `已租出 ${M.leasesAt(t(s, 'dhcp')).size} / ${M.POOL.size}
靜態位址 ${M.STATIC.length},位於位址池之外`;
      case 'ai': return `建議 $${M.comma(M.AI.costS)} · 合用 $${M.AI.costF}
預算 $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `已驗證:${M.SERVER.clients.length} 台裝置可連到 ${M.SERVER.ip}` : `第 ${Math.max(1, q.k)} 步,共 ${M.SERVER.steps.length} 步
${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? "已分段:IoT 與訪客分開\n橫向移動被擋下" : `已觸及:${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}
單一扁平網路`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}
規則 ${f.rule + 1}:${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `依 ${g.by} 分組
${g.zones.length} 個區域與其餘部分`; }
    }
    return '';
  },
});
