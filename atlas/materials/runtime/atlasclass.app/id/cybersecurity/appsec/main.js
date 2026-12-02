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
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `masukan “${q.input}”
${q.out > 0.5 ? `${rowsN(q.rows.length)} dari ${M.USERS.length} dikembalikan` : "kueri berjalan"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam adalah ${f.admin ? "seorang administrator" : "pengguna standar"}
dapat dijangkau: ${M.reach(f.admin).filter(Boolean).length} dari ${M.FILES.length} berkas`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "tersimpan (Tipe II)" : "terefleksi (Tipe I)"}
browser yang menjalankan skrip: ${x.run.filter(r => r > 0.5).length} dari ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `buffer ${M.BUF.size} byte, masukan ${b.shown.length}
${b.shown.length > M.BUF.size ? `overflow: ${b.shown.length - M.BUF.size} byte melewati ujung` : "dalam batas"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `permintaan: ${v.bad ? M.REQ_BAD : M.REQ_OK}
menuju ${v.path[v.path.length - 1]}`; }
      case 'cia': return "kerahasiaan · integritas · ketersediaan\nyang bisa hilang akibat serangan data";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\ndata harus tidak terenkripsi agar dapat digunakan";
      case 'labels': return `${M.FIELDS.length} bidang: ${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
masing-masing dilindungi hukum atau standarnya sendiri`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `ditolak oleh ${w}` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `subjek: ${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}: ${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES: blok ${M.AES.block} byte (${M.AES.block * 8} bit)
${M.AES.len} byte → ${M.AES.blocks} blok, ${M.AES.pad} padding`;
      case 'pair': return "enkripsi: kunci publik penerima\ndekripsi: kunci privat penerima";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `kunci ${n} bit: ${M.keyspace(n)} kunci
rata-rata tebakan ${M.avgGuess(n)}`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”
${M.SAN_IN[k].length - M.SAN_OUT[k].length} karakter dihapus`; }
      case 'honey': return `${M.ACCESS.length} akses tercatat
peringatan di baris ${M.ALERT_AT + 1}: honeypot`;
      case 'hash': return `tercatat ${M.H_BEFORE.slice(0, 10)}…
sekarang ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `diperiksa ${n} dari ${M.LOG.length} baris
ditandai ${M.LOG_TAGS.slice(0, n).filter(Boolean).length}`; }
    }
    return '';
  },
});
