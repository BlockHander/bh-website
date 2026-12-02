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
      case 'soho': return (page.look.doc || 0) > 0.5 ? `有線 ${wired} · 無線 ${wless} · 同軸ケーブル 1
エンドポイント ${M.ENDPOINTS0.length} 台` : `エンドポイント ${M.ENDPOINTS0.length} 台、同時に ${M.FLOWS.length} 本の通信
ISPへの接続は1本`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `ポート ${bad[0][1] + 1}：${bad[0][0] === 'red' ? 'red' : 'unlit'}
${M.LED_MEANS[bad[0][0]]}` : "すべてのランプが緑\n正常に動作中"; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `${S.sent} 件中 ${S.received} 件の応答、損失 ${S.loss}%、平均 ${S.avg} ms` : `応答 ${p.echoes.filter(e => !e.lost && e.u >= 1).length} / ${p.echoes.length}`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip}（DHCPから）` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}
バイト ${m.k + 1}：${b} = ${parseInt(b, 16)}（${m.k < 3 ? 'OUI' : 'device'}）`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}：${r[1]}
ポート ${r[2]} だけに転送`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `オクテット ${q.k + 1}：${b} = ${M.fromBits(b)}
${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`${M.KINDS.web} 宛：パブリック
${M.KINDS.pub} を通って外へ`, `${M.KINDS.stray} 宛：プライベート
インターネット上で破棄される`, `${M.LOOPBACK} 宛：ループバック
ノートパソコンの外には出ない`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `ARP応答：${M.ARP.target[1]}
の MAC は ${M.ARP.target[2]}` : `ARPリクエスト、全員宛て
${M.ARP.target[1]} は誰？`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `光ファイバー ${M.MEDIA_GBPS.fiberLo}～${M.MEDIA_GBPS.fiberHi} Gbps · ツイストペア ${M.MEDIA_GBPS.utp} Gbps
同軸 ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps～${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `${M.POOL.size} 件中 ${M.leasesAt(t(s, 'dhcp')).size} 件を貸し出し中
固定は ${M.STATIC.length}、プールの外`;
      case 'ai': return `提案 $${M.comma(M.AI.costS)} · 収まるのは $${M.AI.costF}
予算 $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `確認済み：${M.SERVER.clients.length} 台が ${M.SERVER.ip} に届く` : `手順 ${M.SERVER.steps.length} 中 ${Math.max(1, q.k)}
${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? "分割済み：IoTとゲストは別\n横方向の移動を阻止" : `到達：${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}
フラットな1つのネットワーク`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}
ルール ${f.rule + 1}：${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `${g.by} で分類
${g.zones.length} 個のゾーンと、その他`; }
    }
    return '';
  },
});
