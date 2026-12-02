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
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "AI 的設計:選手、工作人員\n訪客區段:缺少"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} 個區段,${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
已標示靜態位址`; const l = M.lanAt(t(s, 'lan')); return l.k ? "訪客手機 → 網際網路\n經由訪客存取點和路由器" : "選手電腦 → 直播電腦\n經由路由器,跨越區段"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `手機 ${c.phones} / ${M.EVENT.phones}:${M.WAPS_GUEST} 個存取點,各 ${M.WAP.mobileLo}
連接埠 ${c.ports} / ${M.PORTS}:${M.SWITCHES} 台交換器,各 ${M.SW.ports} 埠`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "同一個網路:經由交換器" : `不同的網路:送到閘道器 ${M.TR.gw}`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}:${v.name}
其他 VLAN:到不了`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `星狀 ${M.STAR_LINKS} 條纜線:${p.hub > 0.5 ? `${M.TOPO_N} 個節點被切斷` : p.cut > 0.5 ? "1 個節點被切斷" : "全部相連"}
網狀 ${M.MESH_LINKS} 條纜線:全部相連`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `已租出 ${M.POOL.size} 個中的 ${d.got} 個:${M.POOL.first} – ${M.POOL.last}
租期 ${M.POOL.lease} h · 靜態 ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `第 ${b.step + 1} 步,共 ${M.STEPS.length} 步
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "到內部伺服器:被封鎖" : "到網際網路:允許"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "控制已啟用:連接埠關閉、預設拒絕\n列印可以通過" : "未使用的連接埠上有不明裝置\n經由寬鬆規則橫向移動"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}:${M.usable(M.SUB_A.n)} 個可用 · B /${M.SUB_B.p}:${M.usable(M.SUB_B.n)} 個可用
供 ${M.SUB_A.h} 和 ${M.SUB_B.h} 台主機使用`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `CAM 表 ${M.CAM.size} 中的 ${M.camRows(m).length}
${m.sec > 0.5 ? "連接埠 4:已啟用 MAC 過濾" : m.flood > 0.99 ? "已滿:fail-open" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "主機型防火牆:已封鎖" : f.b > 0.01 ? "DMZ → 內部區域網路:拒絕" : "網際網路 → DMZ 網頁伺服器:允許"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}:${pr} ${p}
第一個符合的:規則 ${r[0]},${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`DHCP 位址池已滿
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `訊號 ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "存取點已移動" : `低於 ${M.neg(M.SIGNAL.limit)} dBm`}`, `${M.POWER.dips} 降到 ${M.POWER.lo} V 以下
${ok ? "已安裝 UPS" : "短暫斷電"}`][f.k]; }
    }
    return '';
  },
});
