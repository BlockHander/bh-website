// Chapter 3: managing many connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: ['ai', 'doc'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "AIの設計：選手、スタッフ\nゲストセグメント：なし"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} セグメント、${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
静的アドレスを表示`; const l = M.lanAt(t(s, 'lan')); return l.k ? "ゲストのスマートフォン → インターネット\nゲスト用WAPとルーターを通る" : "選手のPC → 配信用PC\nルーターを通り、セグメント間を移動"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `スマートフォン ${M.EVENT.phones} 台中 ${c.phones} 台：${M.WAP.mobileLo} のWAP ${M.WAPS_GUEST} 台
ポート ${M.PORTS} 個中 ${c.ports} 個：スイッチ ${M.SW.ports} 台中 ${M.SWITCHES} 台`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "同じネットワーク：スイッチを通る" : `別のネットワーク：ゲートウェイ ${M.TR.gw} へ`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}：${v.name}
他のVLAN：届かない`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `スター型 ケーブル ${M.STAR_LINKS} 本：${p.hub > 0.5 ? `${M.TOPO_N} 個のノードが切り離された` : p.cut > 0.5 ? "1個のノードが切り離された" : "すべて接続"}
メッシュ型 ケーブル ${M.MESH_LINKS} 本：すべて接続`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `${M.POOL.size} 個中 ${d.got} 個を貸し出し：${M.POOL.first} – ${M.POOL.last}
リース ${M.POOL.lease} 時間 · 静的 ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `手順 ${M.STEPS.length} 中 ${b.step + 1}
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "内部サーバーへ：ブロック" : "インターネットへ：許可"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "対策を有効化：ポートを閉じ、デフォルトで拒否\n印刷だけは通す" : "未使用のポートにつながれた未知の機器\n弱いルールを通る横方向の移動"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}：使用可能 ${M.usable(M.SUB_A.n)} · B /${M.SUB_B.p}：使用可能 ${M.usable(M.SUB_B.n)}
ホスト ${M.SUB_A.h} 台と ${M.SUB_B.h} 台のため`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `CAMテーブル ${M.CAM.size} 件中 ${M.camRows(m).length} 件
${m.sec > 0.5 ? "ポート 4：MACフィルタリング有効" : m.flood > 0.99 ? "満杯：フェイルオープン" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "ホストベースのファイアウォール：ブロック" : f.b > 0.01 ? "DMZ → 内部LAN：拒否" : "インターネット → DMZのウェブサーバー：許可"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}：${pr} ${p}
最初に一致：ルール ${r[0]}、${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`DHCPプールが満杯
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `電波 ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAPを移動した" : `${M.neg(M.SIGNAL.limit)} dBm を下回る`}`, `${M.POWER.dips} が ${M.POWER.lo} V を下回る
${ok ? "UPSを設置した" : "短い瞬断"}`][f.k]; }
    }
    return '';
  },
});
