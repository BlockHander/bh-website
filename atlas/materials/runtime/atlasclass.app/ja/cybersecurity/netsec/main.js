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
ファイアウォール${k.fw}、ルール${k.rule + 1}で${k.verdict}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `汚染済み:保持されたコピー${M.arpCopied(c)}` : "テーブルは正しい"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `MACテーブル ${M.FLOOD.cap}件中${m.rows.length}件、うち偽${m.rows.filter(r => r.fake).length}件
${m.shut ? `ポート${M.FLOOD.port}を閉鎖` : m.full ? "満杯:フレームがあふれる" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "汚染されたレコード" : "正しいレコード"}`; }
      case 'smurf': return `${M.SMURF.bcast}へのリクエスト
被害者への応答:${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `到達距離${M.wifiReach(sec).toFixed(1)} m、部外者は${M.WIFI_DOUT.toFixed(1)} m先
${M.hearsOutside(sec > 0.5) ? "電波が外へ漏れる" : "電波は中にとどまる"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `VPNゲートウェイ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "スプリットトンネリング:一部の通信はトンネルの外" : "すべての通信がトンネル内"}`;
      case 'seg': { const c = t(s, 'seg'); return `フラット:${M.SEG.n}台中${M.infectedAt(c, false)}台が感染
セグメント化:${M.SEG.n}台中${M.infectedAt(c, true)}台`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `ルール ${a.hit + 1}：${M.ACL[a.hit].act}` : "ルールを順に確認中"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
CEDの順序 ${M.decide(M.ORDER[0], p)} · 逆順 ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS:警告、攻撃は通過
NIPS:警告、攻撃を遮断`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `しきい値${Math.round(th)}%:警告${k.alerts}件
誤り${k.falseAlerts}件、見逃した攻撃${k.missed}件`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `シグネチャ:${k[1]}${M.SIG.db.includes(k[0]) ? "、検知" : k[0] === 'new' ? "、見逃し" : ''}
異常:基準の範囲外が${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length}時間`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
