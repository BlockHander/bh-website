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
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `diketik “${x.p}”
hash ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= tersimpan: terbuka" : "≠ tersimpan: terkunci") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} jenis perangkat komputasi
embedded: lebih lambat, lebih murah, penyimpanan minimal`;
      case 'malware': { const c = t(s, 'malware'); return `worm: ${M.infected(M.WORM_AT, c)} dari ${M.NPC} terinfeksi, tanpa klik
virus: ${M.infected(M.VIRUS_AT, c)} dari ${M.NPC}, hanya yang berkasnya dibuka`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `memindai port ${M.PORTS[w.k][0]}` : w.run ? "autorun: malware berjalan" : 'waiting'}
port terbuka: ${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `${M.INPUTS5[k].length} karakter masuk, 64 digit heksadesimal keluar
${M.DIFF5[k].length} digit berbeda dari “${M.INPUTS5[0]}”`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${n} dari ${M.WORDS6.length} kata, ${M.TOY_OUT} keluaran
${n > M.FIRST6 ? `tabrakan pada kata ke-${M.FIRST6 + 1}` : "belum ada tabrakan"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}: keduanya memakai “${M.PW7}”
hash tersimpan ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `daring: ${M.triedOnline(c)} dicoba${M.triedOnline(c) >= M.LOCK ? ", terkunci" : ''}
luring: ${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `terpecahkan pada tebakan ${M.HIT8 + 1}` : "meng-hash tebakan"}`; }
      case 'spray': return `spraying: 1 kata sandi, ${M.SPRAY.users.length} akun
stuffing: ${M.STUFF.pairs.length} pasangan bawaan, 1 router`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "hash bersalt"}: ${b && M.look10(b.h) ? `ditemukan “${M.look10(b.h)}”` : "tidak ada di tabel"}
ditemukan ${M.FOUND10.length} dari ${M.BREACH10.length} tanpa salt`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `faktor diberikan ${(f.one > 0.5) + (f.two > 0.5)} dari 2
${f.open > 0.5 ? "MFA lolos: terbuka" : "pintu tertutup"}`; }
      case 'settings': return `${M.LEN12} karakter, semua ${M.SETS[3][1]}: ${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
hanya huruf kecil: ${M.human(M.secs(M.SETS[0][1] ** M.LEN12))} (pada 10^${Math.log10(M.RATE12)}/s)`;
      case 'policy': return `Kebijakan ${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]}
sebuah kontrol manajerial`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `dipindai ${Math.max(0, k)} dari ${M.FILES14.length}, dikarantina ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}, v${M.PATCH.fixed} ditambal`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `aturan ${r + 1}: ${M.RULES15[r][0]}` : "memeriksa aturan secara berurutan"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]} indikator
ditemukan di ${M.IOCS[k][2]}`; }
      case 'choose': return `alat membutuhkan: signature ${M.TOOLS17.signature}, anomali ${M.TOOLS17.anomaly}
tersisa: ${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `baris ${n} dari ${M.LOG18.length}
${M.kindOf(e)}`; }
    }
    return '';
  },
});
