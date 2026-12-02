// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? '1 row' : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `input “${q.input}”\n${q.out > 0.5 ? `${rowsN(q.rows.length)} of ${M.USERS.length} returned` : 'query running'}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam is ${f.admin ? 'an administrator' : 'a standard user'}\nreachable: ${M.reach(f.admin).filter(Boolean).length} of ${M.FILES.length} files`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? 'stored (Type II)' : 'reflected (Type I)'}\nbrowsers that ran the script: ${x.run.filter(r => r > 0.5).length} of ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `buffer ${M.BUF.size} bytes, input ${b.shown.length}\n${b.shown.length > M.BUF.size ? `overflow: ${b.shown.length - M.BUF.size} bytes past the end` : 'within bounds'}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `request: ${v.bad ? M.REQ_BAD : M.REQ_OK}\nresolves to ${v.path[v.path.length - 1]}`; }
      case 'cia': return 'confidentiality · integrity · availability\nwhat a data attack can cost';
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + '\ndata must be unencrypted to be used';
      case 'labels': return `${M.FIELDS.length} fields: ${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}\neach covered by its own law or standard`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `denied by the ${w}` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `subject: ${M.LEVELS[M.SUBJ]}\n${b.op[0]} ${M.LEVELS[b.op[1]]}: ${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES: ${M.AES.block}-byte (${M.AES.block * 8}-bit) blocks\n${M.AES.len} bytes → ${M.AES.blocks} blocks, ${M.AES.pad} padding`;
      case 'pair': return 'encrypt: receiver’s public key\ndecrypt: receiver’s private key';
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `${n}-bit key: ${M.keyspace(n)} keys\naverage guesses ${M.avgGuess(n)}`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”\n${M.SAN_IN[k].length - M.SAN_OUT[k].length} characters removed`; }
      case 'honey': return `${M.ACCESS.length} accesses logged\nalert on line ${M.ALERT_AT + 1}: the honeypot`;
      case 'hash': return `recorded ${M.H_BEFORE.slice(0, 10)}…\nnow      ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `checked ${n} of ${M.LOG.length} lines\nflagged ${M.LOG_TAGS.slice(0, n).filter(Boolean).length}`; }
    }
    return '';
  },
});
