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
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `typed “${x.p}”\nhash ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? '= stored: unlocked' : '≠ stored: locked') : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} kinds of computing device\nembedded: slower, cheaper, minimal storage`;
      case 'malware': { const c = t(s, 'malware'); return `worm: ${M.infected(M.WORM_AT, c)} of ${M.NPC} infected, no clicks\nvirus: ${M.infected(M.VIRUS_AT, c)} of ${M.NPC}, only where a file was opened`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `probing port ${M.PORTS[w.k][0]}` : w.run ? 'autorun: malware running' : 'waiting'}\nopen ports: ${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `${M.INPUTS5[k].length} characters in, 64 hex digits out\n${M.DIFF5[k].length} digits differ from “${M.INPUTS5[0]}”`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${n} of ${M.WORDS6.length} words, ${M.TOY_OUT} outputs\n${n > M.FIRST6 ? `collision at word ${M.FIRST6 + 1}` : 'no collision yet'}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}: both use “${M.PW7}”\nstored hashes ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `online: ${M.triedOnline(c)} tried${M.triedOnline(c) >= M.LOCK ? ', locked' : ''}\noffline: ${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `cracked at guess ${M.HIT8 + 1}` : 'hashing guesses'}`; }
      case 'spray': return `spraying: 1 password, ${M.SPRAY.users.length} accounts\nstuffing: ${M.STUFF.pairs.length} default pairs, 1 router`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : 'salted hash'}: ${b && M.look10(b.h) ? `found “${M.look10(b.h)}”` : 'not in the table'}\nfound ${M.FOUND10.length} of ${M.BREACH10.length} unsalted`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `factors given ${(f.one > 0.5) + (f.two > 0.5)} of 2\n${f.open > 0.5 ? 'MFA passed: open' : 'door shut'}`; }
      case 'settings': return `${M.LEN12} chars, all ${M.SETS[3][1]}: ${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}\nlowercase only: ${M.human(M.secs(M.SETS[0][1] ** M.LEN12))} (at 10^${Math.log10(M.RATE12)}/s)`;
      case 'policy': return `${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]} policy\na managerial control`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `scanned ${Math.max(0, k)} of ${M.FILES14.length}, quarantined ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}\nv${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}, v${M.PATCH.fixed} patched`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `rule ${r + 1}: ${M.RULES15[r][0]}` : 'checking rules in order'}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]} indicators\nfound in ${M.IOCS[k][2]}`; }
      case 'choose': return `tools need: signature ${M.TOOLS17.signature}, anomaly ${M.TOOLS17.anomaly}\nspare: ${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `line ${n} of ${M.LOG18.length}\n${M.kindOf(e)}`; }
    }
    return '';
  },
});
