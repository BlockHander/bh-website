// Securing applications and data: every number the pages quote and the figure draws. Queries are evaluated, paths
// resolved, permissions computed from their bits, hashes computed (SHA-256, below) and log lines scanned here, never
// typed. Every user, file, organization, address and log line is hypothetical and says so. Each scene reads one clock
// (seconds) through T(s, key), its time within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
// how much of a string has been typed between u = a and u = b
export const typed = (s, a, b, u) => s.slice(0, Math.round(s.length * Math.min(Math.max((u - a) / (b - a), 0), 1)));

export const RUN = { sqli: 22, files: 16, xss: 22, buf: 16, trav: 16, cia: 15, states: 14, labels: 16, models: 24, blp: 20, perms: 20, aes: 18, pair: 20, keys: 24, san: 18, honey: 20, hash: 18, logs: 16 };
export const STILL = { sqli: 18.6, files: 12.4, xss: 18.4, buf: 13.2, trav: 12.6, cia: 11, states: 10.6, labels: 14.2, models: 15.4, blp: 3.2, perms: 4.4, aes: 5.6, pair: 12.6, keys: 20.5, san: 14.8, honey: 17.6, hash: 15.6, logs: 14 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

// ---------- 5.1 SQL injection: a query built from input, and a tiny evaluator for its WHERE clause ----------
// a hypothetical users table
export const USERS = [['alice', "Alice Ng"], ['ben', "Ben Ortiz"], ['chen', "Chen Li"], ['dana', "Dana Park"], ['eli', "Eli Brooks"], ['maria', "Maria Diaz"]]
  .map(([name, full], i) => ({ id: i + 1, name, full, email: `${name}@example.org` }));
export const SQL_OK = 'maria', SQL_BAD = "' OR '1'='1';--";
export const SQL_HEAD = "SELECT * FROM users", SQL_PRE = "WHERE name = '", SQL_POST = "'";
export const query = input => `${SQL_HEAD} ${SQL_PRE}${input}${SQL_POST}`;
// the statement the database runs: up to a ; or -- outside quotes (the rest is a second statement or a comment)
export function statement(q) {
  let inQ = false;
  for (let i = 0; i < q.length; i++) {
    if (q[i] === "'") inQ = !inQ;
    else if (!inQ && (q[i] === ';' || q.startsWith('--', i))) return q.slice(0, i).trim();
  }
  return inQ ? null : q.trim();   // an unclosed quote: a syntax error, no rows
}
// rows matching the WHERE clause: comparisons (column or 'literal' = column or 'literal') joined by AND and OR
export function matches(q, rows = USERS) {
  const st = statement(q);
  if (st === null) return [];
  const w = st.slice(st.indexOf('WHERE') + 5);
  const tok = [...w.matchAll(/'([^']*)'|([A-Za-z_]\w*)|(=)|(\d+)/g)].map(m => m[1] !== undefined ? { lit: m[1] } : m[3] ? '=' : m[4] ? { lit: m[4] } : m[2].toUpperCase() === 'OR' || m[2].toUpperCase() === 'AND' ? m[2].toUpperCase() : { col: m[2] });
  return rows.filter(r => {
    let i = 0;
    const val = t => (t.col !== undefined ? String(r[t.col]) : t.lit);
    const cmp = () => { const a = tok[i++]; i++; const b = tok[i++]; return val(a) === val(b); };
    const and = () => { let v = cmp(); while (tok[i] === 'AND') { i++; v = cmp() && v; } return v; };
    let v = and(); while (tok[i] === 'OR') { i++; v = and() || v; }
    return v;
  });
}
export const SQL_ROWS_OK = matches(query(SQL_OK)), SQL_ROWS_BAD = matches(query(SQL_BAD));
export const sqliAt = t => {
  const u = t / RUN.sqli, bad = u >= 0.5, v = bad ? (u - 0.5) * 2 : u * 2;
  const input = bad ? SQL_BAD : SQL_OK, shown = typed(input, 0.06, 0.36, v);
  return { bad, v, input, shown, done: shown === input, run: ss(0.42, 0.56, v), out: ss(0.58, 0.8, v), fade: gb(v, 0, 0.04, 0.94, 1), rows: bad ? SQL_ROWS_BAD : SQL_ROWS_OK };
};

// ---------- 5.1 files on a drive, a standard account and an administrative one (hypothetical) ----------
export const FILES = [['sam', 'notes.docx'], ['sam', 'budget.xlsx'], ['hr', 'salaries.xlsx'], ['hr', 'reviews.docx'], ['it', 'settings.cfg'], ['lee', 'designs.cad']];
// what an account can reach: a standard user its own files; an administrative user every file and the settings
export const reach = admin => FILES.map(([o]) => admin || o === 'sam');
export const filesAt = t => {
  const u = t / RUN.files, admin = u >= 0.5, v = admin ? (u - 0.5) * 2 : u * 2;
  return { admin, v, take: ss(0.08, 0.26, v), reach: ss(0.3, 0.62, v), fade: gb(v, 0, 0.04, 0.94, 1) };
};

// ---------- 5.1 cross site scripting: reflected (one victim, by a link) and stored (every visitor) ----------
export const XSS = { visitors: 3, script: "<script>steal()</script>" };
export const xssAt = t => {
  const u = t / RUN.xss, stored = u >= 0.5, v = stored ? (u - 0.5) * 2 : u * 2;
  return stored
    ? { stored, v, post: ss(0.06, 0.24, v), kept: ss(0.24, 0.3, v), load: [0, 1, 2].map(i => ss(0.34 + i * 0.08, 0.5 + i * 0.08, v)), run: [0, 1, 2].map(i => ss(0.5 + i * 0.08, 0.56 + i * 0.08, v)), steal: [0, 1, 2].map(i => ss(0.58 + i * 0.08, 0.76 + i * 0.08, v)), fade: gb(v, 0, 0.03, 0.95, 1) }
    : { stored, v, link: ss(0.06, 0.22, v), click: ss(0.26, 0.42, v), back: ss(0.44, 0.58, v), run: [ss(0.58, 0.64, v), 0, 0], steal: [ss(0.66, 0.84, v), 0, 0], load: [0, 0, 0], fade: gb(v, 0, 0.03, 0.95, 1) };
};
export const XSS_VICTIMS = { reflected: 1, stored: XSS.visitors };

// ---------- 5.1 a buffer overflow: an 8-byte buffer, and the memory right after it ----------
export const BUF = { size: 8, next: 4, ok: 'MARIA', bad: 'AAAAAAAACODE' };
BUF.over = BUF.bad.length - BUF.size;
export const bufAt = t => {
  const u = t / RUN.buf, bad = u >= 0.5, v = bad ? (u - 0.5) * 2 : u * 2, input = bad ? BUF.bad : BUF.ok;
  return { bad, v, input, shown: typed(input, 0.1, 0.6, v), fade: gb(v, 0, 0.04, 0.94, 1) };
};
// what is in memory cell i (0 … size + next − 1) once `shown` has been written into the buffer
export const cell = (shown, i) => shown[i] || '';

// ---------- 5.1 directory traversal: a request resolved from the folder of a web server's images ----------
export const BASE = '/var/www/images';
export const REQ_OK = 'cat.png', REQ_BAD = '../../../etc/passwd';
// each directory the path passes through, from the base: '..' climbs one level, a name goes down one
export function walk(base, rel) {
  const p = base.split('/').filter(Boolean), out = ['/' + p.join('/')];
  for (const seg of rel.split('/')) { if (seg === '..') p.pop(); else if (seg && seg !== '.') p.push(seg); out.push('/' + p.join('/')); }
  return out;
}
export const WALK_OK = walk(BASE, REQ_OK), WALK_BAD = walk(BASE, REQ_BAD);
export const UPS = REQ_BAD.split('/').filter(s => s === '..').length, DEPTH = BASE.split('/').filter(Boolean).length;
// the tree drawn: path → [x, y] (y up)
export const TREE = { '/': [0, 4.2], '/etc': [-3.6, 2], '/var': [2.4, 2], '/etc/passwd': [-3.6, -0.2], '/var/www': [2.4, -0.2], '/var/www/images': [2.4, -2.4], '/var/www/images/cat.png': [2.4, -4.6] };
export const travAt = t => {
  const u = t / RUN.trav, bad = u >= 0.5, v = bad ? (u - 0.5) * 2 : u * 2, path = bad ? WALK_BAD : WALK_OK;
  return { bad, v, path, d: ss(0.16, 0.8, v) * (path.length - 1), fade: gb(v, 0, 0.04, 0.94, 1) };
};
export const GET = rel => `GET /img?file=${rel} HTTP/1.1`;

// ---------- 5.1 confidentiality, integrity, availability: three files, three kinds of harm ----------
export const CIA = [['confidentiality', "lido por alguém não autorizado", 'payroll.xlsx'], ['integrity', "alterado em relação ao estado original", 'grades.csv'], ['availability', "destruído ou criptografado para que outros não possam usá-lo", 'orders.db']];
export const ciaAt = t => { const u = t / RUN.cia; return { k: [0, 1, 2].map(i => gb(u, 0.1 + i * 0.22, 0.24 + i * 0.22, 0.9, 0.98)) }; };
// the CED's three illustrative examples of risk levels from data vulnerabilities
export const RISKS = [
  ['high', "Especificações técnicas do próximo motor a jato da Força Aérea armazenadas em um disco sem criptografia", "dados altamente sensíveis, exploração muito provável"],
  ['moderate', "PII de clientes em uma planilha criptografada com uma chave pequena", "dados sensíveis, criptografia não forte o bastante"],
  ['low', "Memorandos privados de um CEO para sua equipe executiva em um drive compartilhado da empresa, sem criptografia e sem controles de acesso", "informação menos sensível, proteção fraca"]];

// ---------- 5.2 data at rest, in transit and in use ----------
export const STATES = [["em repouso", "armazenado em um disco", "proteger o disco; criptografar"], ["em trânsito", "enviado de um dispositivo para outro", "proteger o meio; criptografar"], ["em uso", "sendo processado por um software ou por uma pessoa", "controles de acesso; precisa estar sem criptografia"]];
export const statesAt = t => { const u = t / RUN.states; return { show: ss(0.02, 0.08, u), go1: ss(0.16, 0.4, u), go2: ss(0.44, 0.62, u), open: ss(0.62, 0.68, u), gate: ss(0.72, 0.8, u), fade: gb(u, 0, 0.03, 0.94, 1) }; };

// ---------- 5.2 regulated data: one record's fields, sorted by the rules that cover them ----------
export const FIELDS = [['name', 'PII'], ["data de nascimento", 'PII'], ["número do Social Security", 'PII'], ["endereço de e-mail", 'PII'], ["resultado de exame", 'PHI'], ["prontuário de tratamento", 'PHI'], ["número da conta do cartão", 'PCI'], ["data de validade", 'PCI'], ["código CVV", 'PCI']];
export const LAWS = { PII: ["informações de identificação pessoal", "Privacy Act of 1974; COPPA (1998), menores de 13 anos"], PHI: ["informações de saúde protegidas", "HIPAA (1996)"], PCI: ["informações de cartão de pagamento", 'PCI-DSS'] };
export const KINDS = Object.keys(LAWS);
export const labelsAt = t => { const u = t / RUN.labels; return { f: FIELDS.map((_, i) => ss(0.06 + i * 0.075, 0.13 + i * 0.075, u)), stamp: ss(0.8, 0.86, u), fade: gb(u, 0, 0.02, 0.95, 1) }; };

// ---------- 5.2 role-based access with a rule on top: payroll only for accountants, only in working hours ----------
export const PEOPLE = [["Ana", 'accountant'], ["Raj", 'accountant'], ["Kim", 'engineer'], ["Tom", 'engineer']];
export const ROLES = ['accountant', 'engineer'];
export const OBJECTS = [["software de folha de pagamento", 'accountant'], ["arquivos de projeto", 'engineer']];
export const HOURS = [8, 18];                               // the rule: payroll only from 08:00 to 18:00 local time
export const inHours = h => h >= HOURS[0] && h < HOURS[1];
export const rbac = (person, obj) => PEOPLE[person][1] === OBJECTS[obj][1];
// the rule applies to the payroll software only
export const allowed = (person, obj, h) => rbac(person, obj) && (obj !== 0 || inHours(h));
// six requests through the day, one every 4 hours, each decided at its window's middle hour: [person, object]
export const REQS = [[2, 1], [0, 0], [1, 0], [2, 0], [3, 1], [1, 0]];
export const REQ_HOUR = j => 24 / REQS.length * (j + 0.5);
// why a request is refused: its role has no access, or the rule (working hours) says no; null if allowed
export const refusal = ([p, o], h) => (!rbac(p, o) ? 'role' : !allowed(p, o, h) ? 'rule' : null);
export const REQ_OUT = REQS.map((r, j) => refusal(r, REQ_HOUR(j)));
export const modelsAt = t => { const u = t / RUN.models, h = 24 * u, x = u * REQS.length, j = Math.min(REQS.length - 1, Math.floor(x)), w = x - j; return { h, j, w, go: ss(0.08, 0.6, w), fade: gb(w, 0, 0.06, 0.88, 0.98) }; };
export const clock = h => `${String(Math.floor(h) % 24).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;
// the CED's DAC example: Bob owns a file and sets the others' access
export const DAC = [["Esfera", "proprietário: define o acesso de todos"], ["Alice", 'edit'], ["Frank", "somente visualização"], ["todos os outros", "sem acesso"]];

// ---------- 5.2 Bell-LaPadula: read down, write up ----------
export const LEVELS = ["Não classificado", "Confidencial", "Secreto", "Ultrassecreto"];
export const SUBJ = 2;                                      // a subject cleared to Secret
// the Simple Security Property (no read up) and the * property (no write down)
export const blp = (op, s, o) => (op === 'read' ? o <= s : o >= s);
export const BLP_OPS = [['read', 1], ['read', 3], ['write', 3], ['write', 1], ['read', 2], ['write', 2]];
export const blpAt = t => { const n = BLP_OPS.length, x = t / RUN.blp * n, k = Math.min(n - 1, Math.floor(x)), w = x - k; return { k, op: BLP_OPS[k], ok: blp(BLP_OPS[k][0], SUBJ, BLP_OPS[k][1]), go: ss(0.1, 0.5, w), fade: gb(w, 0, 0.08, 0.9, 1) }; };

// ---------- 5.2 Linux permissions: nine bits, three digits ----------
export const BITS = [['owner', 'r', 4], ['owner', 'w', 2], ['owner', 'x', 1], ['group', 'r', 4], ['group', 'w', 2], ['group', 'x', 1], ['other', 'r', 4], ['other', 'w', 2], ['other', 'x', 1]];
export const bit = (mode, i) => (mode >> (8 - i)) & 1;
export const rwx = mode => BITS.map(([, c], i) => (bit(mode, i) ? c : '-')).join('');
export const octal = mode => [6, 3, 0].map(s => (mode >> s) & 7).join('');
export const fromOctal = s => parseInt(s, 8);
export const digit = (mode, who) => (mode >> (6 - 3 * who)) & 7;
// chmod's symbolic method: entities u g o a, + or −, permissions r w x
export function chmodSym(mode, cmd) {
  const m = cmd.match(/^([ugoa]+)([+−-])([rwx]+)$/);
  const who = new Set([...m[1]].flatMap(c => (c === 'a' ? [0, 1, 2] : ['u', 'g', 'o'].indexOf(c)))), add = m[2] === '+';
  for (const e of who) for (const p of m[3]) { const b = 1 << (8 - (3 * e + 'rwx'.indexOf(p))); mode = add ? mode | b : mode & ~b; }
  return mode;
}
export const PFILE = { name: "formula.txt", owner: 'maria', group: 'rnd', size: 2048, date: "Nov  3 09:14" };
export const lsLine = mode => `-${rwx(mode)} 1 ${PFILE.owner} ${PFILE.group} ${PFILE.size} ${PFILE.date} ${PFILE.name}`;
export const NUM_SEQ = ['750', '543', '777', '640'];
export const SYM_START = fromOctal('640'), SYM_SEQ = ['ug+rx', 'o+rx', 'go-rx', 'g+r', 'u-x'];
// the modes each sequence steps through (the symbolic one returns to its start, so the loop closes)
export const NUM_MODES = NUM_SEQ.map(fromOctal);
export const SYM_MODES = SYM_SEQ.reduce((a, c) => [...a, chmodSym(a[a.length - 1], c)], [SYM_START]).slice(1);
export const permsAt = (t, sym) => {
  const cmds = sym ? SYM_SEQ : NUM_SEQ, modes = sym ? SYM_MODES : NUM_MODES, n = cmds.length;
  const x = t / RUN.perms * n, k = Math.min(n - 1, Math.floor(x)), w = x - k;
  return { k, cmd: `chmod ${cmds[k]} ${PFILE.name}`, mode: modes[k], prev: modes[(k + n - 1) % n], flip: ss(0.12, 0.34, w), w };
};

// ---------- 5.3 symmetric encryption: AES, 16-byte blocks, one key ----------
export const AES = { block: 16, bits: 128, keys: [128, 192, 256], msg: "Strype lote 7: misturar a 40 C, 2 horas" };
AES.len = AES.msg.length;
AES.blocks = Math.floor(AES.len / AES.block) + 1;           // padded up to whole blocks (a full block of padding if it fits exactly)
AES.pad = AES.blocks * AES.block - AES.len;
AES.chunks = Array.from({ length: AES.blocks }, (_, i) => AES.msg.slice(i * AES.block, (i + 1) * AES.block));
export const OSSL_ENC = "openssl enc -aes-128-cbc -e -in test -k password -out test.enc";
export const OSSL_DEC = "openssl enc -aes-128-cbc -d -in test.enc -k password -out test";
export const aesAt = t => { const u = t / RUN.aes; return { enc: [0, 1, 2].map(i => ss(0.08 + i * 0.1, 0.2 + i * 0.1, u)), dec: [0, 1, 2].map(i => ss(0.56 + i * 0.08, 0.66 + i * 0.08, u)), stream: ss(0.08, 0.48, u), unstream: ss(0.56, 0.88, u), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 5.4 a key pair: the receiver's public key locks, only the private key opens ----------
export const pairAt = t => { const u = t / RUN.pair; return { gen: ss(0.03, 0.14, u), pub: ss(0.16, 0.28, u), lock: ss(0.3, 0.4, u), send: ss(0.42, 0.66, u), eve: gb(u, 0.46, 0.5, 0.6, 0.64), open: ss(0.7, 0.8, u), fade: gb(u, 0, 0.02, 0.94, 0.99) }; };
export const OSSL_RSA = ["openssl genrsa -out rsa.pem 2048", "openssl rsa -pubout -in rsa.pem -outform PEM -out public.pem", "openssl pkeyutl -encrypt -pubin -inkey public.pem -in test -out test.enc", "openssl pkeyutl -decrypt -inkey rsa.pem -in test.enc -out test"];

// ---------- 5.4 key length: an n-bit key has 2^n possible keys; a random search takes 2^(n−1) guesses on average ----------
export const KS = { max: 8 };
export const keyspace = n => 2 ** n, avgGuess = n => 2 ** (n - 1);
// 2^n cubes as a block whose sides double in turn: x, then y, then z
export const dims = n => [2 ** Math.ceil(n / 3), 2 ** Math.ceil((n - 1) / 3), 2 ** Math.ceil((n - 2) / 3)].map(v => Math.max(1, v));
export const keysAt = t => { const x = t / RUN.keys * KS.max, k = Math.min(KS.max - 1, Math.floor(x)), w = x - k; return { n: k + 1, grow: ss(0, 0.3, w), search: ss(0.35, 0.85, w), fade: k === KS.max - 1 ? 1 - ss(0.9, 1, w) : 1 }; };
export const sci = (x, d = 1) => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(d)} × 10<sup>${e}</sup>`; };

// ---------- 5.5 input sanitization: control characters removed before the input is used ----------
export const CONTROL = ["'", '"', ';'];
export const TAGS = ['<', '>'];
export const sanitize = s => [...s].filter(c => !CONTROL.includes(c) && !TAGS.includes(c)).join('');
export const SAN_IN = ['maria', SQL_BAD, XSS.script];
export const SAN_OUT = SAN_IN.map(sanitize);
export const SAN_ROWS = SAN_IN.map(s => matches(query(sanitize(s))).length);
export const sanAt = t => { const n = SAN_IN.length, x = t / RUN.san * n, k = Math.min(n - 1, Math.floor(x)), w = x - k; return { k, w, inn: ss(0.04, 0.34, w), strip: ss(0.38, 0.52, w), out: ss(0.56, 0.86, w), fade: gb(w, 0, 0.05, 0.93, 1) }; };

// ---------- 5.6 accounting and a honeypot: a file share's access log (hypothetical) ----------
export const HONEY = 'passwords_backup.xlsx';
export const SHARE = ['sales_q3.xlsx', 'roadmap.docx', 'salaries.xlsx', HONEY, 'handbook.pdf', 'logo.png'];
export const ACCESS = [['09:02:11', 'jlee', 'OPEN', 'sales_q3.xlsx'], ['09:15:40', 'mpatel', 'OPEN', 'roadmap.docx'], ['10:41:03', 'jlee', 'WRITE', 'sales_q3.xlsx'],
  ['23:58:19', 'mpatel', 'OPEN', 'salaries.xlsx'], ['23:59:02', 'mpatel', 'OPEN', HONEY], ['23:59:30', 'mpatel', 'COPY', 'salaries.xlsx']];
export const accessLine = ([t, u, a, f]) => `${t} ${u.padEnd(6)} ${a.padEnd(5)} /share/${f}`;
export const ALERT_AT = ACCESS.findIndex(r => r[3] === HONEY);
export const honeyAt = t => { const u = t / RUN.honey; return { shown: ACCESS.map((_, i) => ss(0.06 + i * 0.12, 0.1 + i * 0.12, u)), alarm: gb(u, 0.06 + ALERT_AT * 0.12 + 0.04, 0.12 + ALERT_AT * 0.12 + 0.04, 0.92, 0.98), fade: gb(u, 0, 0.02, 0.95, 1) }; };

// ---------- 5.6 a cryptographic hash: SHA-256, computed here (FIPS 180-4) ----------
export function sha256(s) {
  const P = [], K = [];
  for (let n = 2; P.length < 64; n++) if (P.every(p => n % p)) P.push(n);
  P.forEach((p, i) => { K[i] = (Math.cbrt(p) % 1) * 2 ** 32 | 0; });
  let H = P.slice(0, 8).map(p => (Math.sqrt(p) % 1) * 2 ** 32 | 0);
  const b = [...new TextEncoder().encode(s)], l = b.length * 8;
  b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  for (let i = 7; i >= 0; i--) b.push(Math.floor(l / 2 ** (8 * i)) & 255);
  const r = (x, n) => x >>> n | x << (32 - n);
  for (let o = 0; o < b.length; o += 64) {
    const w = [];
    for (let i = 0; i < 64; i++) {
      if (i < 16) w[i] = b[o + 4 * i] << 24 | b[o + 4 * i + 1] << 16 | b[o + 4 * i + 2] << 8 | b[o + 4 * i + 3];
      else { const x = w[i - 15], y = w[i - 2]; w[i] = w[i - 16] + (r(x, 7) ^ r(x, 18) ^ x >>> 3) + w[i - 7] + (r(y, 17) ^ r(y, 19) ^ y >>> 10) | 0; }
    }
    let [a, c, d, e, f, g, h, k] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = k + (r(f, 6) ^ r(f, 11) ^ r(f, 25)) + (f & g ^ ~f & h) + K[i] + w[i] | 0, t2 = (r(a, 2) ^ r(a, 13) ^ r(a, 22)) + (a & c ^ a & d ^ c & d) | 0;
      k = h; h = g; g = f; f = e + t1 | 0; e = d; d = c; c = a; a = t1 + t2 | 0;
    }
    H = [a, c, d, e, f, g, h, k].map((x, i) => H[i] + x | 0);
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
export const HFILE = { name: "invoice.txt", before: "Total a pagar: $1,200 para a conta 4417", after: "Total a pagar: $9,200 para a conta 4417" };
HFILE.at = [...HFILE.before].findIndex((c, i) => c !== HFILE.after[i]);
export const H_BEFORE = sha256(HFILE.before), H_AFTER = sha256(HFILE.after);
export const H_SAME = [...H_BEFORE].filter((c, i) => c === H_AFTER[i]).length;   // hex digits that happen to match in place
export const HASH_CMDS = [["Windows PowerShell", "Get-FileHash testfile -Algorithm SHA256"], ['bash', "sha256sum testfile"], ["zsh (Apple)", "shasum -a 256 testfile"]];
export const hashAt = t => { const u = t / RUN.hash; return { h1: ss(0.06, 0.22, u), rec: ss(0.24, 0.32, u), edit: ss(0.4, 0.46, u), h2: ss(0.5, 0.66, u), cmp: ss(0.7, 0.76, u), fade: gb(u, 0, 0.02, 0.95, 1) }; };

// ---------- 5.6 a web server's access log, scanned for each attack's indicators (hypothetical) ----------
export const LONG = 2048;                                   // the overflow line's query string, in bytes
export const URL_MAX = 512;                                 // a request field longer than this is flagged
export const LOG = [
  ['203.0.113.5', "GET /index.html", 200],
  ['198.51.100.23', "GET /search?q=' OR 1=1--", 200],
  ['203.0.113.5', "GET /about.html", 200],
  ['198.51.100.23', `POST /comment?text=${XSS.script}`, 201],
  ['192.0.2.77', "GET /img?file=../../../etc/passwd", 403],
  ['192.0.2.77', `GET /login?user=${'A'.repeat(LONG)}`, 500],
  ['203.0.113.8', "GET /contact.html", 200]];
// the indicator each attack leaves, as the CED lists them; the first that matches names the line
export const INDICATORS = [
  ["estouro de buffer", r => r.length > URL_MAX, "uma URL ou string de consulta muito longa"],
  ['XSS', r => /<script>/i.test(r), "uma tag <script> na entrada"],
  ["travessia de diretório (directory traversal)", r => r.includes('../'), "um caminho com sequências ../"],
  ["injeção de SQL", r => /['"]|--|\bOR\s+\S+=\S+|\b(WHERE|FROM|IN)\b/.test(r), "aspas, OR 1=1, --, palavras do SQL"]];
export const detect = req => (INDICATORS.find(([, f]) => f(req)) || [null])[0];
export const LOG_TAGS = LOG.map(([, r]) => detect(r));
// a line as it is shown: the long field cut short, its length given
export const shortReq = r => (r.length > URL_MAX ? `${r.slice(0, r.indexOf('=') + 5)}…(${LONG} bytes)` : r);
export const logLine = ([ip, r, code], i) => `${i + 1}  ${ip.padEnd(13)} "${shortReq(r)}" ${code}`;
export const logsAt = t => { const u = t / RUN.logs; return { scan: ss(0.06, 0.8, u) * LOG.length, fade: gb(u, 0, 0.03, 0.94, 1) }; };
