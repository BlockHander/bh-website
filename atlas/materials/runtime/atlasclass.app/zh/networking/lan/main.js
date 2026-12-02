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
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "AI 设计：选手、工作人员\n访客网段：缺失"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} 个网段，${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
已标注静态地址`; const l = M.lanAt(t(s, 'lan')); return l.k ? "访客手机 → 互联网\n经过访客 WAP 和路由器" : "选手 PC → 直播 PC\n经过路由器，在网段之间"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `手机 ${c.phones}/${M.EVENT.phones}：${M.WAPS_GUEST} 个 WAP，每个 ${M.WAP.mobileLo}
端口 ${c.ports}/${M.PORTS}：${M.SW.ports} 台交换机中的 ${M.SWITCHES} 台`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "同一网络：经过交换机" : `不同网络：发往网关 ${M.TR.gw}`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}：${v.name}
其他 VLAN：无法到达`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `星形 ${M.STAR_LINKS} 根线缆：${p.hub > 0.5 ? `${M.TOPO_N} 个节点被切断` : p.cut > 0.5 ? "1 个节点被切断" : "全部连通"}
网状 ${M.MESH_LINKS} 根线缆：全部连通`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `已出租 ${d.got}/${M.POOL.size}：${M.POOL.first} – ${M.POOL.last}
租期 ${M.POOL.lease} h · 静态 ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `第 ${b.step + 1} 步，共 ${M.STEPS.length} 步
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "到内部服务器：被拦截" : "到互联网：允许"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "控制措施已启用：端口关闭，默认拒绝\n允许跨网段打印" : "未使用的端口上有未知设备\n通过一条宽松的规则横向移动"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}：${M.usable(M.SUB_A.n)} 个可用 · B /${M.SUB_B.p}：${M.usable(M.SUB_B.n)} 个可用
可容纳 ${M.SUB_A.h} 和 ${M.SUB_B.h} 台主机`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `CAM 表 ${M.camRows(m).length}/${M.CAM.size}
${m.sec > 0.5 ? "端口 4：已启用 MAC 过滤" : m.flood > 0.99 ? "已满：故障开放" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "基于主机的防火墙：被拦截" : f.b > 0.01 ? "DMZ → 内部局域网：拒绝" : "互联网 → DMZ 网络服务器：允许"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}：${pr} ${p}
首个匹配：规则 ${r[0]}，${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`DHCP 地址池已满
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `信号 ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAP 已移动" : `低于 ${M.neg(M.SIGNAL.limit)} dBm`}`, `${M.POWER.dips} 降到 ${M.POWER.lo} V 以下
${ok ? "已安装 UPS" : "短暂掉线"}`][f.k]; }
    }
    return '';
  },
});
