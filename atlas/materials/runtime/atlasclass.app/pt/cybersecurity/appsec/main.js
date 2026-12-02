// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? "1 linha" : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `entrada “${q.input}”
${q.out > 0.5 ? `${rowsN(q.rows.length)} de ${M.USERS.length} retornadas` : "executando a consulta"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam é ${f.admin ? "um administrador" : "um usuário comum"}
acessíveis: ${M.reach(f.admin).filter(Boolean).length} de ${M.FILES.length} arquivos`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "armazenado (Tipo II)" : "refletido (Tipo I)"}
navegadores que executaram o script: ${x.run.filter(r => r > 0.5).length} de ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `buffer de ${M.BUF.size} bytes, entrada de ${b.shown.length}
${b.shown.length > M.BUF.size ? `estouro: ${b.shown.length - M.BUF.size} bytes além do fim` : "dentro dos limites"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `requisição: ${v.bad ? M.REQ_BAD : M.REQ_OK}
resolve para ${v.path[v.path.length - 1]}`; }
      case 'cia': return "confidencialidade · integridade · disponibilidade\no que um ataque a dados pode custar";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\nos dados precisam estar sem criptografia para serem usados";
      case 'labels': return `${M.FIELDS.length} campos: ${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
cada um coberto por sua própria lei ou norma`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `negado por: ${w}` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `sujeito: ${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}: ${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES: blocos de ${M.AES.block} bytes (${M.AES.block * 8} bits)
${M.AES.len} bytes → ${M.AES.blocks} blocos, preenchimento: ${M.AES.pad}`;
      case 'pair': return "criptografar: chave pública do destinatário\ndescriptografar: chave privada do destinatário";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `chave de ${n} bits: ${M.keyspace(n)} chaves
média de tentativas: ${M.avgGuess(n)}`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”
${M.SAN_IN[k].length - M.SAN_OUT[k].length} caracteres removidos`; }
      case 'honey': return `${M.ACCESS.length} acessos registrados
alerta na linha ${M.ALERT_AT + 1}: o honeypot`;
      case 'hash': return `registrado ${M.H_BEFORE.slice(0, 10)}…
agora      ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `verificadas ${n} de ${M.LOG.length} linhas
sinalizadas ${M.LOG_TAGS.slice(0, n).filter(Boolean).length}`; }
    }
    return '';
  },
});
