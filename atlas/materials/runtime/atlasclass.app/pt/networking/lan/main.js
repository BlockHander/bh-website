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
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "projeto da IA: jogadores, equipe\nsegmento de visitantes: ausente"; if ((page.look.doc || 0) > 0.5) return `${M.SEGS.length} segmentos, ${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
endereços estáticos identificados`; const l = M.lanAt(t(s, 'lan')); return l.k ? "celular de visitante → internet\npelo WAP de visitantes e pelo roteador" : "PC de jogador → PC de streaming\npelo roteador, entre segmentos"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `celulares ${c.phones} de ${M.EVENT.phones}: ${M.WAPS_GUEST} WAPs a ${M.WAP.mobileLo}
portas ${c.ports} de ${M.PORTS}: ${M.SWITCHES} switches de ${M.SW.ports}`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "mesma rede: pelo switch" : `rede diferente: para o gateway ${M.TR.gw}`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}: ${v.name}
outras VLANs: não alcançadas`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `estrela ${M.STAR_LINKS} cabos: ${p.hub > 0.5 ? `${M.TOPO_N} nós isolados` : p.cut > 0.5 ? "1 nó isolado" : "todos conectados"}
malha ${M.MESH_LINKS} cabos: todos conectados`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `concedidos ${d.got} de ${M.POOL.size}: ${M.POOL.first} – ${M.POOL.last}
concessão ${M.POOL.lease} h · estáticos ${M.POOL.static}`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `etapa ${b.step + 1} de ${M.STEPS.length}
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "para o servidor interno: bloqueado" : "para a internet: permitido"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "controles ativados: porta desligada, negar por padrão\nimpressão permitida entre eles" : "dispositivo desconhecido em uma porta sem uso\nmovimento lateral por uma regra fraca"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}: ${M.usable(M.SUB_A.n)} utilizáveis · B /${M.SUB_B.p}: ${M.usable(M.SUB_B.n)} utilizáveis
para ${M.SUB_A.h} e ${M.SUB_B.h} hosts`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `tabela CAM ${M.camRows(m).length} de ${M.CAM.size}
${m.sec > 0.5 ? "porta 4: filtragem por MAC ativada" : m.flood > 0.99 ? "cheia: fail-open" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "firewall baseado em host: bloqueado" : f.b > 0.01 ? "DMZ → LAN interna: negado" : "internet → servidor web da DMZ: permitido"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}: ${pr} ${p}
primeira correspondência: regra ${r[0]}, ${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`pool de DHCP cheio
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `sinal ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAP movido" : `abaixo de ${M.neg(M.SIGNAL.limit)} dBm`}`, `${M.POWER.dips} cai abaixo de ${M.POWER.lo} V
${ok ? "nobreak instalado" : "quedas breves"}`][f.k]; }
    }
    return '';
  },
});
