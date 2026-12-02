// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? "1 baris" : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `input “${q.input}”
${q.out > 0.5 ? `${rowsN(q.rows.length)} daripada ${M.USERS.length} dipulangkan` : "pertanyaan sedang dijalankan"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam ialah ${f.admin ? "seorang pentadbir" : "seorang pengguna standard"}
dapat dicapai: ${M.reach(f.admin).filter(Boolean).length} daripada ${M.FILES.length} fail`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "disimpan (Jenis II)" : "dipantulkan (Jenis I)"}
pelayar yang menjalankan skrip: ${x.run.filter(r => r > 0.5).length} daripada ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `penimbal ${M.BUF.size} bait, input ${b.shown.length}
${b.shown.length > M.BUF.size ? `limpahan: ${b.shown.length - M.BUF.size} bait melepasi hujung` : "dalam had"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `permintaan: ${v.bad ? M.REQ_BAD : M.REQ_OK}
menuju ke ${v.path[v.path.length - 1]}`; }
      case 'cia': return "kerahsiaan · integriti · ketersediaan\napa yang boleh dikorbankan oleh serangan data";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\ndata mesti tidak disulitkan untuk digunakan";
      case 'labels': return `${M.FIELDS.length} medan: ${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
setiap satu dilindungi undang-undang atau piawaiannya sendiri`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `dinafikan oleh ${w}` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `subjek: ${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}: ${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES: blok ${M.AES.block}-bait (${M.AES.block * 8}-bit)
${M.AES.len} bait → ${M.AES.blocks} blok, ${M.AES.pad} lapik`;
      case 'pair': return "sulit: kunci awam penerima\nnyahsulit: kunci persendirian penerima";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `kunci ${n}-bit: ${M.keyspace(n)} kunci
purata cubaan meneka ${M.avgGuess(n)}`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”
${M.SAN_IN[k].length - M.SAN_OUT[k].length} aksara dibuang`; }
      case 'honey': return `${M.ACCESS.length} akses direkodkan
amaran pada baris ${M.ALERT_AT + 1}: umpan madu`;
      case 'hash': return `direkodkan ${M.H_BEFORE.slice(0, 10)}…
sekarang   ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `disemak ${n} daripada ${M.LOG.length} baris
dibenderakan ${M.LOG_TAGS.slice(0, n).filter(Boolean).length}`; }
    }
    return '';
  },
});
