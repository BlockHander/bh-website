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
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "thiết kế của AI: người chơi, nhân viên\nphân đoạn cho khách: bị thiếu"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} phân đoạn, ${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
đã ghi nhãn các địa chỉ tĩnh`; const l = M.lanAt(t(s, 'lan')); return l.k ? "điện thoại của khách → Internet\nqua WAP của khách và bộ định tuyến" : "máy của người chơi → máy phát trực tuyến\nqua bộ định tuyến, giữa các phân đoạn"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `điện thoại ${c.phones} trên ${M.EVENT.phones}: ${M.WAPS_GUEST} WAP ở ${M.WAP.mobileLo}
cổng ${c.ports} trên ${M.PORTS}: ${M.SWITCHES} trên ${M.SW.ports} bộ chuyển mạch`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "cùng một mạng: qua bộ chuyển mạch" : `khác mạng: đến cổng kết nối ${M.TR.gw}`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}: ${v.name}
các VLAN khác: không tới được`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `hình sao ${M.STAR_LINKS} cáp: ${p.hub > 0.5 ? `${M.TOPO_N} nút bị cắt đứt` : p.cut > 0.5 ? "1 nút bị cắt đứt" : "tất cả vẫn kết nối"}
hình lưới ${M.MESH_LINKS} cáp: tất cả vẫn kết nối`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `đã cho thuê ${d.got} trên ${M.POOL.size}: ${M.POOL.first} – ${M.POOL.last}
thời hạn thuê ${M.POOL.lease} giờ · tĩnh ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `bước ${b.step + 1} trên ${M.STEPS.length}
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "đến máy chủ nội bộ: bị chặn" : "đến Internet: được phép"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "đã bật kiểm soát: cổng tắt, từ chối theo mặc định\nvẫn cho phép in qua lại" : "thiết bị lạ trên một cổng không dùng\ndi chuyển ngang qua một quy tắc yếu"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}: ${M.usable(M.SUB_A.n)} dùng được · B /${M.SUB_B.p}: ${M.usable(M.SUB_B.n)} dùng được
cho ${M.SUB_A.h} và ${M.SUB_B.h} host`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `bảng CAM ${M.camRows(m).length} trên ${M.CAM.size}
${m.sec > 0.5 ? "cổng 4: đã bật lọc MAC" : m.flood > 0.99 ? "đầy: hoạt động ở chế độ mở (fail-open)" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "tường lửa trên máy (host-based): bị chặn" : f.b > 0.01 ? "DMZ → mạng LAN nội bộ: bị từ chối" : "Internet → máy chủ web DMZ: được phép"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}: ${pr} ${p}
khớp đầu tiên: quy tắc ${r[0]}, ${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`dải DHCP đã đầy
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `tín hiệu ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAP đã được dời chỗ" : `dưới ${M.neg(M.SIGNAL.limit)} dBm`}`, `${M.POWER.dips} tụt xuống dưới ${M.POWER.lo} V
${ok ? "đã lắp UPS" : "thỉnh thoảng bị rớt mạng chốc lát"}`][f.k]; }
    }
    return '';
  },
});
