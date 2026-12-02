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
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "Rancangan AI: pemain, staf\nsegmen tamu: tidak ada"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} segmen, ${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
alamat statis diberi label`; const l = M.lanAt(t(s, 'lan')); return l.k ? "ponsel tamu → internet\nlewat WAP tamu dan router" : "PC pemain → PC streaming\nlewat router, antarsegmen"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `ponsel ${c.phones} dari ${M.EVENT.phones}: ${M.WAPS_GUEST} WAP pada ${M.WAP.mobileLo}
port ${c.ports} dari ${M.PORTS}: ${M.SWITCHES} switch dari ${M.SW.ports}`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "jaringan sama: lewat switch" : `jaringan berbeda: ke gateway ${M.TR.gw}`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}: ${v.name}
VLAN lain: tidak terjangkau`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `star ${M.STAR_LINKS} kabel: ${p.hub > 0.5 ? `${M.TOPO_N} node terputus` : p.cut > 0.5 ? "1 node terputus" : "semua terhubung"}
mesh ${M.MESH_LINKS} kabel: semua terhubung`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `disewa ${d.got} dari ${M.POOL.size}: ${M.POOL.first} – ${M.POOL.last}
sewa ${M.POOL.lease} jam · statis ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `langkah ${b.step + 1} dari ${M.STEPS.length}
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "ke server internal: diblokir" : "ke internet: diizinkan"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "kontrol aktif: port mati, tolak secara bawaan\npencetakan diizinkan melintas" : "perangkat tak dikenal di port yang tidak dipakai\npergerakan lateral lewat aturan yang lemah"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}: ${M.usable(M.SUB_A.n)} dapat dipakai · B /${M.SUB_B.p}: ${M.usable(M.SUB_B.n)} dapat dipakai
untuk ${M.SUB_A.h} dan ${M.SUB_B.h} host`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `Tabel CAM ${M.camRows(m).length} dari ${M.CAM.size}
${m.sec > 0.5 ? "port 4: pemfilteran MAC aktif" : m.flood > 0.99 ? "penuh: fail-open" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "firewall berbasis host: diblokir" : f.b > 0.01 ? "DMZ → LAN internal: ditolak" : "internet → server web DMZ: diizinkan"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}: ${pr} ${p}
kecocokan pertama: aturan ${r[0]}, ${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`Kolam DHCP penuh
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `sinyal ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAP dipindahkan" : `di bawah ${M.neg(M.SIGNAL.limit)} dBm`}`, `${M.POWER.dips} turun di bawah ${M.POWER.lo} V
${ok ? "UPS dipasang" : "putus sebentar-sebentar"}`][f.k]; }
    }
    return '';
  },
});
