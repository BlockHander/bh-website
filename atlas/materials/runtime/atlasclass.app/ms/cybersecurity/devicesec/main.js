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
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `menaip “${x.p}”
cincangan ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= tersimpan: dibuka" : "≠ tersimpan: terkunci") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} jenis peranti pengkomputeran
terbenam: lebih perlahan, lebih murah, storan minimum`;
      case 'malware': { const c = t(s, 'malware'); return `cecacing: ${M.infected(M.WORM_AT, c)} daripada ${M.NPC} dijangkiti, tanpa klik
virus: ${M.infected(M.VIRUS_AT, c)} daripada ${M.NPC}, hanya di tempat fail dibuka`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `menyiasat port ${M.PORTS[w.k][0]}` : w.run ? "autorun: perisian hasad berjalan" : 'waiting'}
port terbuka: ${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `${M.INPUTS5[k].length} aksara masuk, 64 digit perenambelasan keluar
${M.DIFF5[k].length} digit berbeza daripada “${M.INPUTS5[0]}”`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${n} daripada ${M.WORDS6.length} perkataan, ${M.TOY_OUT} output
${n > M.FIRST6 ? `perlanggaran pada perkataan ${M.FIRST6 + 1}` : "belum ada perlanggaran"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}: kedua-duanya menggunakan “${M.PW7}”
cincangan tersimpan ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `dalam talian: ${M.triedOnline(c)} dicuba${M.triedOnline(c) >= M.LOCK ? ", dikunci" : ''}
luar talian: ${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `dipecahkan pada tekaan ${M.HIT8 + 1}` : "mencincang tekaan"}`; }
      case 'spray': return `semburan: 1 kata laluan, ${M.SPRAY.users.length} akaun
stuffing: ${M.STUFF.pairs.length} pasangan lalai, 1 penghala`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "cincangan ber-salt"}: ${b && M.look10(b.h) ? `menemui “${M.look10(b.h)}”` : "tiada dalam jadual"}
ditemui ${M.FOUND10.length} daripada ${M.BREACH10.length} tanpa salt`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `faktor diberi ${(f.one > 0.5) + (f.two > 0.5)} daripada 2
${f.open > 0.5 ? "MFA lulus: terbuka" : "pintu tertutup"}`; }
      case 'settings': return `${M.LEN12} aksara, semua ${M.SETS[3][1]}: ${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
huruf kecil sahaja: ${M.human(M.secs(M.SETS[0][1] ** M.LEN12))} (pada 10^${Math.log10(M.RATE12)}/s)`;
      case 'policy': return `Dasar ${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]}
kawalan pengurusan`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `diimbas ${Math.max(0, k)} daripada ${M.FILES14.length}, dikuarantin ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}, v${M.PATCH.fixed} ditampal`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `peraturan ${r + 1}: ${M.RULES15[r][0]}` : "menyemak peraturan mengikut susunan"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]} penunjuk
ditemui dalam ${M.IOCS[k][2]}`; }
      case 'choose': return `alat memerlukan: tandatangan ${M.TOOLS17.signature}, anomali ${M.TOOLS17.anomaly}
peruntukan: ${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `baris ${n} daripada ${M.LOG18.length}
${M.kindOf(e)}`; }
    }
    return '';
  },
});
