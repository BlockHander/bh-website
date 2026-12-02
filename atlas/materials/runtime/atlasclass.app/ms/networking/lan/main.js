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
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "Reka bentuk AI: pemain, kakitangan\nsegmen tetamu: tiada"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} segmen, ${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
alamat statik dilabel`; const l = M.lanAt(t(s, 'lan')); return l.k ? "telefon tetamu → internet\nmelalui WAP tetamu dan penghala" : "PC pemain → PC penstriman\nmelalui penghala, antara segmen"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `telefon ${c.phones} daripada ${M.EVENT.phones}: ${M.WAPS_GUEST} WAP pada ${M.WAP.mobileLo}
port ${c.ports} daripada ${M.PORTS}: ${M.SWITCHES} suis daripada ${M.SW.ports}`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "rangkaian yang sama: melalui suis" : `rangkaian yang berbeza: ke get laluan ${M.TR.gw}`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}: ${v.name}
VLAN lain: tidak dicapai`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `bintang ${M.STAR_LINKS} kabel: ${p.hub > 0.5 ? `${M.TOPO_N} nod terputus` : p.cut > 0.5 ? "1 nod terputus" : "semuanya bersambung"}
jejaring ${M.MESH_LINKS} kabel: semuanya bersambung`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `dipajak ${d.got} daripada ${M.POOL.size}: ${M.POOL.first} – ${M.POOL.last}
pajakan ${M.POOL.lease} j · statik ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `langkah ${b.step + 1} daripada ${M.STEPS.length}
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "ke pelayan dalaman: disekat" : "ke internet: dibenarkan"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "kawalan dihidupkan: port dimatikan, tolak secara lalai\npencetakan dibenarkan merentasi" : "peranti tidak dikenali pada port yang tidak digunakan\npergerakan sisi melalui peraturan yang lemah"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}: ${M.usable(M.SUB_A.n)} boleh guna · B /${M.SUB_B.p}: ${M.usable(M.SUB_B.n)} boleh guna
untuk ${M.SUB_A.h} dan ${M.SUB_B.h} hos`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `jadual CAM ${M.camRows(m).length} daripada ${M.CAM.size}
${m.sec > 0.5 ? "port 4: penapisan MAC dihidupkan" : m.flood > 0.99 ? "penuh: gagal-buka" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "tembok pemisah berasaskan hos: disekat" : f.b > 0.01 ? "DMZ → LAN dalaman: ditolak" : "internet → pelayan web DMZ: dibenarkan"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}: ${pr} ${p}
padanan pertama: peraturan ${r[0]}, ${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`kolam DHCP penuh
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `isyarat ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAP dialihkan" : `di bawah ${M.neg(M.SIGNAL.limit)} dBm`}`, `${M.POWER.dips} jatuh di bawah ${M.POWER.lo} V
${ok ? "UPS dipasang" : "terputus seketika"}`][f.k]; }
    }
    return '';
  },
});
