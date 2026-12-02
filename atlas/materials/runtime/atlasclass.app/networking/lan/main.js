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
      case 'lan': { if ((page.look.ai || 0) > 0.5) return 'AI design: players, staff\nguest segment: missing'; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} segments, ${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}\nstatic addresses labeled`; const l = M.lanAt(t(s, 'lan')); return l.k ? 'guest phone → internet\nthrough the guest WAP and router' : 'player PC → stream PC\nthrough the router, between segments'; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `phones ${c.phones} of ${M.EVENT.phones}: ${M.WAPS_GUEST} WAPs at ${M.WAP.mobileLo}\nports ${c.ports} of ${M.PORTS}: ${M.SWITCHES} switches of ${M.SW.ports}`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? 'same network: through the switch' : `different network: to the gateway ${M.TR.gw}`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}: ${v.name}\nother VLANs: not reached`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `star ${M.STAR_LINKS} cables: ${p.hub > 0.5 ? `${M.TOPO_N} nodes cut off` : p.cut > 0.5 ? '1 node cut off' : 'all connected'}\nmesh ${M.MESH_LINKS} cables: all connected`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `leased ${d.got} of ${M.POOL.size}: ${M.POOL.first} – ${M.POOL.last}\nlease ${M.POOL.lease} h · static ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `step ${b.step + 1} of ${M.STEPS.length}\n${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? 'to the internal server: blocked' : 'to the internet: allowed'}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? 'controls on: port down, deny by default\nprinting allowed across' : 'unknown device on an unused port\nlateral movement through a weak rule'; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}: ${M.usable(M.SUB_A.n)} usable · B /${M.SUB_B.p}: ${M.usable(M.SUB_B.n)} usable\nfor ${M.SUB_A.h} and ${M.SUB_B.h} hosts`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `CAM table ${M.camRows(m).length} of ${M.CAM.size}\n${m.sec > 0.5 ? 'port 4: MAC filtering on' : m.flood > 0.99 ? 'full: fail-open' : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? 'host-based firewall: blocked' : f.b > 0.01 ? 'DMZ → internal LAN: denied' : 'internet → DMZ web server: allowed'; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}: ${pr} ${p}\nfirst match: rule ${r[0]}, ${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`DHCP pool full\n${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `signal ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm\n${ok ? 'WAP moved' : `below ${M.neg(M.SIGNAL.limit)} dBm`}`, `${M.POWER.dips} dips below ${M.POWER.lo} V\n${ok ? 'UPS installed' : 'brief dropouts'}`][f.k]; }
    }
    return '';
  },
});
