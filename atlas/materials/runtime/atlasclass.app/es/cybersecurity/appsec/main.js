// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? "1 fila" : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `entrada “${q.input}”
${q.out > 0.5 ? `${rowsN(q.rows.length)} de ${M.USERS.length} devueltas` : "consulta en ejecución"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam es ${f.admin ? "administrador" : "usuario estándar"}
accesible: ${M.reach(f.admin).filter(Boolean).length} de ${M.FILES.length} archivos`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "almacenado (Tipo II)" : "reflejado (Tipo I)"}
navegadores que ejecutaron el script: ${x.run.filter(r => r > 0.5).length} de ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `búfer de ${M.BUF.size} bytes, entrada de ${b.shown.length}
${b.shown.length > M.BUF.size ? `desbordamiento: ${b.shown.length - M.BUF.size} bytes más allá del final` : "dentro de los límites"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `solicitud: ${v.bad ? M.REQ_BAD : M.REQ_OK}
se resuelve en ${v.path[v.path.length - 1]}`; }
      case 'cia': return "confidencialidad · integridad · disponibilidad\nlo que puede costar un ataque a los datos";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\nlos datos deben estar sin cifrar para usarse";
      case 'labels': return `${M.FIELDS.length} campos: ${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
cada uno cubierto por su propia ley o norma`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `denegado por ${w}` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `sujeto: ${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}: ${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES: bloques de ${M.AES.block} bytes (${M.AES.block * 8} bits)
${M.AES.len} bytes → ${M.AES.blocks} bloques, ${M.AES.pad} de relleno`;
      case 'pair': return "cifrar: clave pública del receptor\ndescifrar: clave privada del receptor";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `clave de ${n} bits: ${M.keyspace(n)} claves
intentos promedio ${M.avgGuess(n)}`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”
${M.SAN_IN[k].length - M.SAN_OUT[k].length} caracteres eliminados`; }
      case 'honey': return `${M.ACCESS.length} accesos registrados
alerta en la línea ${M.ALERT_AT + 1}: el honeypot`;
      case 'hash': return `registrado ${M.H_BEFORE.slice(0, 10)}…
ahora      ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `${n} de ${M.LOG.length} líneas revisadas
${M.LOG_TAGS.slice(0, n).filter(Boolean).length} marcadas`; }
    }
    return '';
  },
});
