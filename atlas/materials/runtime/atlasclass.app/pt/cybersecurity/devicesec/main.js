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
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `digitado “${x.p}”
hash ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= armazenado: desbloqueado" : "≠ armazenado: bloqueado") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} tipos de dispositivo de computação
embarcado: mais lento, mais barato, armazenamento mínimo`;
      case 'malware': { const c = t(s, 'malware'); return `worm: ${M.infected(M.WORM_AT, c)} de ${M.NPC} infectados, sem cliques
vírus: ${M.infected(M.VIRUS_AT, c)} de ${M.NPC}, só onde um arquivo foi aberto`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `sondando a porta ${M.PORTS[w.k][0]}` : w.run ? "autorun: malware em execução" : 'waiting'}
portas abertas: ${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `${M.INPUTS5[k].length} caracteres entram, 64 dígitos hex saem
${M.DIFF5[k].length} dígitos diferem de “${M.INPUTS5[0]}”`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${n} de ${M.WORDS6.length} palavras, ${M.TOY_OUT} saídas
${n > M.FIRST6 ? `colisão na palavra ${M.FIRST6 + 1}` : "ainda sem colisão"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}: ambos usam “${M.PW7}”
hashes armazenados ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `online: ${M.triedOnline(c)} tentadas${M.triedOnline(c) >= M.LOCK ? ", bloqueado" : ''}
offline: ${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `quebrada na tentativa ${M.HIT8 + 1}` : "calculando o hash das tentativas"}`; }
      case 'spray': return `spraying: 1 senha, ${M.SPRAY.users.length} contas
stuffing: ${M.STUFF.pairs.length} pares padrão, 1 roteador`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "hash com salt"}: ${b && M.look10(b.h) ? `encontrado “${M.look10(b.h)}”` : "não está na tabela"}
encontradas ${M.FOUND10.length} de ${M.BREACH10.length} sem salt`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `fatores apresentados ${(f.one > 0.5) + (f.two > 0.5)} de 2
${f.open > 0.5 ? "MFA aprovada: abre" : "porta fechada"}`; }
      case 'settings': return `${M.LEN12} caracteres, todos ${M.SETS[3][1]}: ${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
só minúsculas: ${M.human(M.secs(M.SETS[0][1] ** M.LEN12))} (a 10^${Math.log10(M.RATE12)}/s)`;
      case 'policy': return `política de ${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]}
um controle gerencial`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `verificados ${Math.max(0, k)} de ${M.FILES14.length}, em quarentena ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}, v${M.PATCH.fixed} corrigida`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `regra ${r + 1}: ${M.RULES15[r][0]}` : "verificando as regras em ordem"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]} indicadores
encontrados em ${M.IOCS[k][2]}`; }
      case 'choose': return `as ferramentas precisam: assinatura ${M.TOOLS17.signature}, anomalia ${M.TOOLS17.anomaly}
sobra: ${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `linha ${n} de ${M.LOG18.length}
${M.kindOf(e)}`; }
    }
    return '';
  },
});
