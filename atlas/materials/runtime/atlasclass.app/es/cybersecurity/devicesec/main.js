// Chapter 4: securing devices, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 14.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `se escribió “${x.p}”
hash ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= almacenado: desbloqueado" : "≠ almacenado: bloqueado") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} tipos de dispositivo de cómputo
integrado: más lento, más barato, almacenamiento mínimo`;
      case 'malware': { const c = t(s, 'malware'); return `gusano: ${M.infected(M.WORM_AT, c)} de ${M.NPC} infectadas, sin clics
virus: ${M.infected(M.VIRUS_AT, c)} de ${M.NPC}, solo donde se abrió un archivo`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `sondeando el puerto ${M.PORTS[w.k][0]}` : w.run ? "autorun: malware en ejecución" : 'waiting'}
puertos abiertos: ${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `${M.INPUTS5[k].length} caracteres entran, 64 dígitos hexadecimales salen
${M.DIFF5[k].length} dígitos difieren de “${M.INPUTS5[0]}”`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${n} de ${M.WORDS6.length} palabras, ${M.TOY_OUT} salidas
${n > M.FIRST6 ? `colisión en la palabra ${M.FIRST6 + 1}` : "aún sin colisión"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}: ambos usan “${M.PW7}”
hashes almacenados ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `en línea: ${M.triedOnline(c)} probadas${M.triedOnline(c) >= M.LOCK ? ", bloqueado" : ''}
sin conexión: ${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `descifrada en el intento ${M.HIT8 + 1}` : "calculando el hash de los intentos"}`; }
      case 'spray': return `password spraying: 1 contraseña, ${M.SPRAY.users.length} cuentas
credenciales predeterminadas: ${M.STUFF.pairs.length} pares, 1 router`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "hash con sal"}: ${b && M.look10(b.h) ? `encontrado “${M.look10(b.h)}”` : "no está en la tabla"}
encontradas ${M.FOUND10.length} de ${M.BREACH10.length} sin sal`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `factores dados ${(f.one > 0.5) + (f.two > 0.5)} de 2
${f.open > 0.5 ? "MFA superada: abierta" : "puerta cerrada"}`; }
      case 'settings': return `${M.LEN12} caracteres, con ${M.SETS[3][1]} opciones por carácter: ${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
solo minúsculas: ${M.human(M.secs(M.SETS[0][1] ** M.LEN12))} (a 10^${Math.log10(M.RATE12)}/s)`;
      case 'policy': return `Política: ${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]}
un control administrativo`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `analizados ${Math.max(0, k)} de ${M.FILES14.length}, en cuarentena ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}, v${M.PATCH.fixed} parcheada`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `regla ${r + 1}: ${M.RULES15[r][0]}` : "revisando las reglas en orden"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `indicadores de ${M.IOCS[k][1]}
hallados en ${M.IOCS[k][2]}`; }
      case 'choose': return `las herramientas necesitan: firmas ${M.TOOLS17.signature}, anomalías ${M.TOOLS17.anomaly}
disponible: ${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `línea ${n} de ${M.LOG18.length}
${M.kindOf(e)}`; }
    }
    return '';
  },
});
