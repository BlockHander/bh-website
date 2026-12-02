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
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "diseño de IA: jugadores, personal\nsegmento de invitados: falta"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} segmentos, ${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
direcciones estáticas rotuladas`; const l = M.lanAt(t(s, 'lan')); return l.k ? "teléfono de invitado → internet\npor el WAP de invitados y el enrutador" : "PC de jugador → PC de transmisión\npor el enrutador, entre segmentos"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `teléfonos ${c.phones} de ${M.EVENT.phones}: ${M.WAPS_GUEST} WAP a ${M.WAP.mobileLo}
puertos ${c.ports} de ${M.PORTS}: ${M.SWITCHES} switches de ${M.SW.ports}`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "misma red: por el switch" : `red distinta: a la puerta de enlace ${M.TR.gw}`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}: ${v.name}
otras VLAN: no llega`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `estrella ${M.STAR_LINKS} cables: ${p.hub > 0.5 ? `${M.TOPO_N} nodos aislados` : p.cut > 0.5 ? "1 nodo aislado" : "todos conectados"}
malla ${M.MESH_LINKS} cables: todos conectados`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `arrendadas ${d.got} de ${M.POOL.size}: ${M.POOL.first} – ${M.POOL.last}
concesión ${M.POOL.lease} h · estáticas ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `paso ${b.step + 1} de ${M.STEPS.length}
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "al servidor interno: bloqueado" : "a internet: permitido"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "controles activados: puerto desactivado, denegar por defecto\nimpresión permitida a través" : "dispositivo desconocido en un puerto sin uso\nmovimiento lateral por una regla débil"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}: ${M.usable(M.SUB_A.n)} utilizables · B /${M.SUB_B.p}: ${M.usable(M.SUB_B.n)} utilizables
para ${M.SUB_A.h} y ${M.SUB_B.h} hosts`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `tabla CAM ${M.camRows(m).length} de ${M.CAM.size}
${m.sec > 0.5 ? "puerto 4: filtrado por MAC activado" : m.flood > 0.99 ? "llena: falla abierta" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "firewall del host: bloqueado" : f.b > 0.01 ? "DMZ → LAN interna: denegado" : "internet → servidor web de la DMZ: permitido"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}: ${pr} ${p}
primera coincidencia: regla ${r[0]}, ${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`grupo de DHCP lleno
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `señal ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAP reubicado" : `por debajo de ${M.neg(M.SIGNAL.limit)} dBm`}`, `${M.POWER.dips} baja de ${M.POWER.lo} V
${ok ? "UPS instalado" : "cortes breves"}`][f.k]; }
    }
    return '';
  },
});
