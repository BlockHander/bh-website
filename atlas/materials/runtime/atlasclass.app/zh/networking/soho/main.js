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
      case 'soho': return (page.look.doc || 0) > 0.5 ? `${wired} 条有线 · ${wless} 条无线 · 1 条同轴
${M.ENDPOINTS0.length} 台终端设备` : `${M.ENDPOINTS0.length} 台终端设备,同时有 ${M.FLOWS.length} 条数据流
一条通往 ISP 的连接`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `端口 ${bad[0][1] + 1}:${bad[0][0] === 'red' ? 'red' : 'unlit'}
${M.LED_MEANS[bad[0][0]]}` : "所有指示灯为绿色\n运行正常"; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `收到 ${S.received} / ${S.sent} 个回复,丢包率 ${S.loss}%,平均 ${S.avg} ms` : `回复 ${p.echoes.filter(e => !e.lost && e.u >= 1).length} / ${p.echoes.length}`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip}(来自 DHCP)` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}
字节 ${m.k + 1}:${b} = ${parseInt(b, 16)}(${m.k < 3 ? 'OUI' : 'device'})`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}:${r[1]}
仅转发到端口 ${r[2]}`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `八位组 ${q.k + 1}:${b} = ${M.fromBits(b)}
${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`发往 ${M.KINDS.web}:公有
从 ${M.KINDS.pub} 出去`, `发往 ${M.KINDS.stray}:私有
在互联网上被丢弃`, `发往 ${M.LOOPBACK}:环回
永远不会离开这台笔记本电脑`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `ARP 回复:${M.ARP.target[1]}
位于 ${M.ARP.target[2]}` : `ARP 请求,发给所有设备
谁有 ${M.ARP.target[1]}?`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `光纤 ${M.MEDIA_GBPS.fiberLo}–${M.MEDIA_GBPS.fiberHi} Gbps · 双绞线 ${M.MEDIA_GBPS.utp} Gbps
同轴 ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps–${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `已租出 ${M.leasesAt(t(s, 'dhcp')).size} / ${M.POOL.size}
静态地址 ${M.STATIC.length},在地址池之外`;
      case 'ai': return `建议 $${M.comma(M.AI.costS)} · 合适 $${M.AI.costF}
预算 $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `已验证:${M.SERVER.clients.length} 台设备可访问 ${M.SERVER.ip}` : `第 ${Math.max(1, q.k)} 步，共 ${M.SERVER.steps.length} 步
${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? "已分段:IoT 设备和访客相互隔开\n横向移动被拦下" : `已到达:${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}
一个扁平网络`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}
规则 ${f.rule + 1}:${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `按 ${g.by} 分组
${g.zones.length} 个区域,其余设备另算`; }
    }
    return '';
  },
});
