// Securing devices: every number the pages quote and the figure draws. Hash digests are real SHA-256, computed here by
// a small pure-JS SHA-256 (the browser has no node:crypto; problems/devicesec.check.mjs compares it with node's).
// Every person, password, device, IP address (documentation ranges 192.0.2.x, 198.51.100.x, 203.0.113.x and private
// 10.x), log and rate is hypothetical and says so. Each scene reads one clock (seconds) through T(s, key), its time
// within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

// ---------- SHA-256 (FIPS 180-4), on the UTF-8 bytes of a string; returns 64 hex digits ----------
// the round constants are the first 32 bits of the fractional parts of the cube roots of the first 64 primes, the
// initial hash those of the square roots of the first 8: computed, not typed
const PRIMES = (() => { const p = []; for (let k = 2; p.length < 64; k++) if (p.every(q => k % q)) p.push(k); return p; })();
const fr32 = x => ((x - Math.floor(x)) * 2 ** 32) >>> 0;
const K = PRIMES.map(p => fr32(Math.cbrt(p))), H0 = PRIMES.slice(0, 8).map(p => fr32(Math.sqrt(p)));
export function sha256(str) {
  const b = new TextEncoder().encode(str), L = b.length, n = (L + 9 + 63) >> 6 << 6, m = new Uint8Array(n), dv = new DataView(m.buffer);
  m.set(b); m[L] = 0x80; dv.setUint32(n - 8, Math.floor(L / 2 ** 29)); dv.setUint32(n - 4, L * 8 >>> 0);
  const h = H0.slice(), w = new Uint32Array(64), r = (x, k) => x >>> k | x << 32 - k;
  for (let o = 0; o < n; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + 4 * i);
    for (let i = 16; i < 64; i++) { const a = w[i - 15], c = w[i - 2]; w[i] = w[i - 16] + (r(a, 7) ^ r(a, 18) ^ a >>> 3) + w[i - 7] + (r(c, 17) ^ r(c, 19) ^ c >>> 10); }
    let [A, B, C, D, E, F, G, X] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = X + (r(E, 6) ^ r(E, 11) ^ r(E, 25)) + (E & F ^ ~E & G) + K[i] + w[i] | 0, t2 = (r(A, 2) ^ r(A, 13) ^ r(A, 22)) + (A & B ^ A & C ^ B & C) | 0;
      X = G; G = F; F = E; E = D + t1 | 0; D = C; C = B; B = A; A = t1 + t2 | 0;
    }
    [A, B, C, D, E, F, G, X].forEach((v, i) => { h[i] = h[i] + v >>> 0; });
  }
  return h.map(x => x.toString(16).padStart(8, '0')).join('');
}
export const short = (hex, k = 12) => `${hex.slice(0, k)}…`;
// the hex positions where two digests differ
export const diffAt = (a, b) => [...a].map((c, i) => c !== b[i] ? i : -1).filter(i => i >= 0);
export const HASH_BITS = { MD5: 128, 'SHA-1': 160, 'SHA-256': 256, 'SHA-512': 512, NTHash: 128, 'RIPEMD-160': 160 };
export const DEPRECATED = ['MD5', 'SHA-1'];
export const hexLen = bits => bits / 4;

export const RUN = { login: 16, devices: 12, malware: 16, weak: 16, risk: 15, hash: 20, collide: 20, salt: 16, onoff: 18, spray: 16, crack: 18, factors: 15, settings: 16, policy: 15, antimal: 16, fw: 15, ioc: 15, choose: 12, authlog: 24 };
export const STILL = { login: 14.2, devices: 8.4, malware: 9.6, weak: 6.5, risk: 2.5, hash: 8, collide: 18.5, salt: 14, onoff: 12, spray: 11, crack: 3.6, factors: 13.4, settings: 15, policy: 2.5, antimal: 13, fw: 2.2, ioc: 2.5, choose: 8, authlog: 22 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- the opener: a login checked by comparing hashes (hypothetical users) ----------
export const USERS0 = [['maria', 'tulip-Harbor-42'], ['devon', 'Gr8-lakes-run'], ['kai', 'm0ss&Lantern']];
export const STORED0 = USERS0.map(([u, p]) => [u, sha256(p)]);
// two attempts at maria's account: hers, then a guess one letter off
export const TRIES0 = [['maria', 'tulip-Harbor-42'], ['maria', 'tulip-harbor-42']];
export const TRY0 = TRIES0.map(([u, p]) => ({ u, p, h: sha256(p), ok: sha256(p) === STORED0.find(r => r[0] === u)[1] }));
export const loginAt = t => { const per = RUN.login / TRIES0.length, k = Math.min(TRIES0.length - 1, Math.floor(t / per)), u = (t - k * per) / per;
  return { k, type: ss(0.04, 0.2, u), go: ss(0.22, 0.38, u), out: ss(0.4, 0.52, u), cmp: ss(0.54, 0.66, u), res: ss(0.68, 0.74, u), fade: gb(u, 0, 0.03, 0.94, 1) }; };

// ---------- 4.1 kinds of computing devices ----------
export const KINDS = [
  ['server', "Servidor", "ofrece servicios (DNS, DHCP, FTP) a otras computadoras"],
  ['personal', "Computadora personal", "el equipo de escritorio, la laptop o la notebook de una persona"],
  ['handheld', "Dispositivo portátil", "funciona con batería: tabletas, teléfonos inteligentes, relojes inteligentes"],
  ['embedded', "Computadora integrada", "parte de una máquina: aquí, un termostato"],
];
export const devicesAt = t => { const u = t / RUN.devices; return { req: frac(u * 3), lift: gb(u, 0.5, 0.62, 0.86, 0.96) }; };

// ---------- 4.1 malware: a worm spreads alone; a virus waits for a user to open a file ----------
export const NPC = 5;
export const WORM = { t0: 1.4, gap: 1.6 };
export const WORM_AT = Array.from({ length: NPC }, (_, i) => WORM.t0 + WORM.gap * i);
export const VIRUS = { sent: 1.4, opened: { 1: 4.2, 3: 7.6 } };     // computer → when its user opens the attachment
export const VIRUS_AT = Array.from({ length: NPC }, (_, i) => VIRUS.opened[i] ?? Infinity);
export const infected = (at, t) => at.filter(x => x <= t).length;

// ---------- 4.1 exploitable weaknesses: probing a laptop's ports, then an autorun drive ----------
export const PORTS = [[21, 'FTP', false], [22, 'SSH', false], [23, "Telnet", true], [80, 'HTTP', false], [443, 'HTTPS', false]];
export const PROBE = { t0: 0.6, gap: 1.5, trip: 1.1 };
export const OPEN_PORTS = PORTS.filter(p => p[2]).map(p => p[0]);
export const USB = { in: 9.8, run: 11.4 };
export const weakAt = t => ({ k: Math.floor((t - PROBE.t0) / PROBE.gap), w: frac((t - PROBE.t0) / PROBE.gap), usb: ss(USB.in - 1.2, USB.in, t), run: t >= USB.run && t < RUN.weak - 0.6 });

// ---------- 4.1 assessing risk: the CED's three examples ----------
export const RISKS = [
  ["Alto", "Un servidor de correo sin la actualización que corrige una vulnerabilidad crítica conocida", 'server', 3, "servidor de correo, sin parchear"],
  ["Moderado", "Bombas de una planta potabilizadora (integradas) accesibles de forma remota con nombre de usuario y contraseña, sin MFA", 'embedded', 2, "bombas de planta de agua, sin MFA"],
  ["Bajo", "La laptop de un empleado con el puerto 23 de telnet abierto", 'personal', 1, "laptop, telnet abierto"],
];
export const riskAt = t => { const per = RUN.risk / RISKS.length; return { k: Math.min(RISKS.length - 1, Math.floor(t / per)), w: frac(t / per) }; };

// ---------- 4.2 a hash function: any length in, a fixed length out; one letter changes everything ----------
export const INPUTS5 = ['apple', "Manzana", 'apple', "Una manzana al día mantiene alejado al médico, o eso dice el refrán."];
export const DIG5 = INPUTS5.map(sha256);
export const DIFF5 = DIG5.map(d => diffAt(d, DIG5[0]));
export const hashAt = t => { const per = RUN.hash / INPUTS5.length, k = Math.min(INPUTS5.length - 1, Math.floor(t / per)), u = (t - k * per) / per; return { k, go: ss(0.08, 0.3, u), out: ss(0.34, 0.5, u), fade: gb(u, 0, 0.04, 0.95, 1) }; };

// ---------- 4.2 collisions: a toy 4-bit hash (SHA-256's first hex digit) has only 2^4 = 16 outputs ----------
export const TOY_BITS = 4, TOY_OUT = 2 ** TOY_BITS;
export const WORDS6 = ['cat', 'dog', 'owl', 'fox', 'elk', 'yak', 'emu', 'ant', 'bee', 'cod', 'eel', 'gnu', 'hen', 'jay', 'koi', 'ram', 'asp'];
export const toy = w => parseInt(sha256(w)[0], 16);
export const BIN6 = WORDS6.map(toy);
export const FIRST6 = BIN6.findIndex((b, i) => BIN6.slice(0, i).includes(b));          // the first word to land on a taken output
export const PARTNER6 = BIN6.indexOf(BIN6[FIRST6]);
export const DROP6 = { t0: 0.8, gap: (RUN.collide - 2.4) / WORDS6.length };
export const collideAt = t => Math.max(0, Math.min(WORDS6.length, Math.floor((t - DROP6.t0) / DROP6.gap) + 1));

// ---------- 4.2 storing passwords: hashed, then salted (hypothetical users, the same password) ----------
export const PW7 = 'sunflower7';
export const USERS7 = [['lena', '5f2a91c4'], ['omar', 'b07e3d18']];       // [user, salt]
export const PLAIN7 = USERS7.map(() => sha256(PW7));
export const SALTED7 = USERS7.map(([, s]) => sha256(s + PW7));
export const saltAt = t => { const u = t / RUN.salt; return { salted: u >= 0.5, w: frac(u * 2), go: ss(0.1, 0.4, frac(u * 2)), out: ss(0.45, 0.6, frac(u * 2)), fade: gb(frac(u * 2), 0, 0.04, 0.94, 1) }; };

// ---------- 4.2 online and offline: the same guesses at a login portal and at a stolen hash ----------
export const LOCK = 5;                                                     // invalid attempts before lockout
export const GUESS8 = ['123456', 'password', 'qwerty', 'letmein', 'sunshine', 'sunshine1'];
export const SECRET8 = 'sunshine1', HASH8 = sha256(SECRET8);
export const HIT8 = GUESS8.findIndex(g => sha256(g) === HASH8);
export const ON8 = { t0: 0.8, gap: 1.6 }, OFF8 = { t0: 0.8, gap: 0.55 };
export const onoffAt = t => ({ on: Math.floor((t - ON8.t0) / ON8.gap), onW: frac((t - ON8.t0) / ON8.gap), off: Math.floor((t - OFF8.t0) / OFF8.gap), offW: frac((t - OFF8.t0) / OFF8.gap) });
export const triedOnline = t => Math.max(0, Math.min(LOCK, onoffAt(t).on + (onoffAt(t).onW > 0.7 ? 1 : 0)));

// ---------- 4.2 spraying and credential stuffing ----------
export const SPRAY = { pw: 'Spring2027!', users: ['ana', 'ben', 'cruz', 'dee', 'eli', 'fay'], weak: 'dee' };
export const STUFF = { device: 'router', pairs: [['admin', 'admin'], ['admin', 'password'], ['root', 'root'], ['admin', '1234'], ['user', 'user']], works: 3 };
export const sprayAt = t => { const n = SPRAY.users.length, per = (RUN.spray - 2) / n; return { k: Math.floor((t - 0.6) / per), w: frac((t - 0.6) / per) }; };

// ---------- 4.2 brute force, dictionary and rainbow tables ----------
export const DICT10 = ['123456', 'password', 'qwerty', 'letmein', 'dragon', 'monkey', 'sunshine', 'iloveyou'];
export const RAINBOW = DICT10.map(p => [sha256(p), p]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
export const BREACH10 = [['ana', 'monkey'], ['ben', 'Tq7#vLm2pX'], ['cruz', 'letmein']].map(([u, p]) => ({ u, h: sha256(p) }));
export const look10 = h => RAINBOW.find(r => r[0] === h)?.[1] ?? null;
export const FOUND10 = BREACH10.filter(b => look10(b.h));
export const SALT10 = '9c3e5a07';
export const SALTED10 = sha256(SALT10 + 'monkey');
export const crackAt = t => { const per = RUN.crack / (BREACH10.length + 1), k = Math.min(BREACH10.length, Math.floor(t / per)), u = (t - k * per) / per; return { k, scan: ss(0.12, 0.62, u), fade: gb(u, 0, 0.05, 0.94, 1) }; };
// brute force over a keyspace: every possibility, half on average
export const PIN = { digits: 4, base: 10 };
export const keyspace = (chars, len) => chars ** len;
export const PIN_ALL = keyspace(PIN.base, PIN.digits), PIN_AVG = PIN_ALL / 2;

// ---------- 4.2 the four kinds of factor, and MFA ----------
export const FACTORS = [
  ['knowledge', "algo que el usuario sabe", "una contraseña, un PIN, una respuesta de seguridad"],
  ['possession', "algo que el usuario tiene", "una tarjeta de acceso, un teléfono, un token"],
  ['biometric', "algo que el usuario es", "una huella dactilar, un rostro, un iris, una voz"],
  ['location', "un lugar donde está el usuario", "GPS, Wi-Fi, zona horaria, dirección IP"],
];
export const MFA = [0, 1];                       // the login in the figure: a password, then a code on the user's phone
export const factorsAt = t => { const u = t / RUN.factors; return { lit: Math.min(3, Math.floor(u * 4 / 0.6)), one: ss(0.62, 0.7, u), two: ss(0.74, 0.82, u), open: ss(0.84, 0.9, u), fade: gb(u, 0, 0.02, 0.96, 1) }; };

// ---------- 4.2 login settings: how complexity and length grow the number of possible passwords ----------
export const SETS = [['lowercase', 26], ["+ mayúsculas", 52], ["+ dígitos", 62], ["+ especiales", 94]];
// the CED's special characters, !"#$%&'()*+,-./:;<=>?@[\]^_`{|}~: 32 of them
export const SPECIAL = '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~';
export const LEN12 = 8, LENS12 = [6, 8, 10, 12];
export const RATE12 = 1e10;                      // guesses per second for an offline tool (hypothetical)
export const LOCKOUT = { after: [3, 5], history: [5, 10], age: [90, 120] };
export const secs = n => n / RATE12;
export const human = s => s < 120 ? `${Math.round(s)} s` : s < 7200 ? `${Math.round(s / 60)} min` : s < 172800 ? `${Math.round(s / 3600)} h` : s < 63072000 ? `${Math.round(s / 86400)} days` : s < 3.15576e12 ? `${Math.round(s / 31557600).toLocaleString('en-US')} years` : `${(s / 3.15576e13).toPrecision(2)} millones de años`;
export const sci = n => { const e = Math.floor(Math.log10(n)), m = n / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
export const settingsAt = t => { const u = t / RUN.settings; return { grow: ss(0.04, 0.5, u), fade: gb(u, 0, 0.02, 0.97, 1) }; };

// ---------- 4.3 policies ----------
export const POLICIES = [
  ["Uso aceptable", ["Sin redes sociales ni videojuegos", "Mantener el software actualizado", "Periféricos permitidos", "Sin unidades externas"]],
  ["Contraseña", ["Al menos 14 caracteres", "Cambiar tras una vulneración", "No reutilizar las últimas 10", "Sin palabras de diccionario", "Usar un administrador de contraseñas"]],
  ["Instalación de software", ["Los usuarios no pueden instalar", "Solicitar lo que necesita un rol", "Aprobado: ofimática, navegador"]],
];
export const policyAt = t => { const per = RUN.policy / POLICIES.length; return { k: Math.min(POLICIES.length - 1, Math.floor(t / per)), w: frac(t / per) }; };

// ---------- 4.3 anti-malware (signatures) and patching ----------
// each file is named by what it holds; a signature here is the SHA-256 of a known malicious file
export const FILES14 = [['report.docx', "Informe de ventas del 3T, borrador 2"], ['setup.exe', "keylogger compilación 7"], ['photo.jpg', "picnic del equipo, junio"], ['invoice.pdf.exe', "dropper de ransomware v3"], ['notes.txt', "notas de la reunión"]];
export const SIG14 = [sha256("keylogger compilación 7"), sha256("dropper de ransomware v3"), sha256("carga útil de gusano 12")];
export const FHASH14 = FILES14.map(([, c]) => sha256(c));
export const BAD14 = FHASH14.map(h => SIG14.includes(h));
export const SCAN14 = { t0: 0.8, gap: 1.4 };
export const PATCH = { old: '4.1.0', fixed: '4.1.1', hit: 12.2 };
export const antimalAt = t => ({ k: Math.floor((t - SCAN14.t0) / SCAN14.gap), w: frac((t - SCAN14.t0) / SCAN14.gap), ex: ss(PATCH.hit - 2.4, PATCH.hit, t), hit: t >= PATCH.hit && t < RUN.antimal - 0.4 });

// ---------- 4.3 a host-based firewall: rules in order, the first match applies ----------
export const HOST15 = '10.0.4.15';
// [action, direction, protocol, port, remote ('any' or a /24 prefix), note]
export const RULES15 = [
  ['DENY', 'OUT', 'TCP', 21, 'any', "FTP saliente: sin exfiltración de archivos"],
  ['ALLOW', 'IN', 'TCP', 22, '10.0.4.0/24', "SSH solo desde la LAN de la oficina"],
  ['ALLOW', 'OUT', 'TCP', 443, 'any', "HTTPS saliente"],
  ['ALLOW', 'OUT', 'UDP', 53, 'any', "DNS saliente"],
  ['DENY', 'ANY', 'ANY', 'any', 'any', "predeterminado: denegar todo lo demás"],
];
export const PKTS15 = [['OUT', 'TCP', 21, '203.0.113.9'], ['IN', 'TCP', 22, '10.0.4.7'], ['IN', 'TCP', 22, '198.51.100.4'], ['OUT', 'TCP', 443, '198.51.100.20'], ['IN', 'TCP', 23, '203.0.113.50']];
const inNet = (ip, net) => net === 'any' || ip.split('.').slice(0, 3).join('.') === net.split('/')[0].split('.').slice(0, 3).join('.');
export const matches = ([, dir, proto, port, net], [pd, pp, pport, ip]) => (dir === 'ANY' || dir === pd) && (proto === 'ANY' || proto === pp) && (port === 'any' || port === pport) && inNet(ip, net);
export const firstMatch = (rules, p) => rules.findIndex(r => matches(r, p));
export const FW15 = PKTS15.map(p => firstMatch(RULES15, p));
export const fwAt = t => { const per = RUN.fw / PKTS15.length, k = Math.min(PKTS15.length - 1, Math.floor(t / per)), u = (t - k * per) / per; return { k, go: ss(0.05, 0.3, u), scan: Math.min(1, Math.max(0, (u - 0.3) / 0.35)), pass: ss(0.68, 0.92, u), fade: gb(u, 0, 0.04, 0.95, 1) }; };

// ---------- 4.4 indicators of compromise: host-, file- and behavior-based ----------
export const IOC_FILE = { name: "svch0st.exe", path: 'C:\\Users\\Public\\svch0st.exe', content: "troyano de acceso remoto 2.4" };
IOC_FILE.hash = sha256(IOC_FILE.content);
export const KNOWN16 = [sha256("troyano de acceso remoto 2.4"), sha256("dropper de ransomware v3"), sha256("keylogger compilación 7")];
export const IOCS = [
  ['host', 'Host-based', "registros y ajustes de configuración", ["configuración: autorun establecido en 1", "servicio nuevo: updsvc, 02:41", "instalado: rdpwrap"]],
  ['file', 'File-based', "archivos del dispositivo, a menudo ejecutables", [`file: …\\Public\\${IOC_FILE.name}`, `sha256: ${short(IOC_FILE.hash, 16)}`, "coincide con un RAT conocido"]],
  ['behavior', 'Behavior-based', "registros de autenticación y de acceso", ["6 inicios de sesión fallidos: devon", "kai: inicio de sesión a las 03:12", "intento de privilegio: guest"]],
];
export const iocAt = t => { const per = RUN.ioc / IOCS.length; return { k: Math.min(IOCS.length - 1, Math.floor(t / per)), w: frac(t / per) }; };

// ---------- 4.4 choosing a detection method: what each device can spare (hypothetical units) ----------
export const TOOLS17 = { signature: 5, anomaly: 20 };
export const DEV17 = [['server', "Servidor", 100, true], ['personal', "Laptop", 40, false], ['handheld', "Teléfono", 12, false], ['embedded', "Termostato", 3, false]];   // [kind, name, spare capacity, critical]
export const fits17 = cap => Object.entries(TOOLS17).filter(([, c]) => c <= cap).map(([k]) => k);
export const chooseAt = t => { const u = t / RUN.choose; return { grow: ss(0.06, 0.4, u), fade: gb(u, 0, 0.03, 0.96, 1) }; };

// ---------- 4.4 an auth log with each password attack in it (hypothetical host plant-hmi) ----------
const L = (time, ok, user, ip, port) => ({ time, ok, user, ip, port });
export const LOG18 = [
  L('08:02:11', true, 'maria', '10.0.4.21', 50112),
  L('02:10:01', false, 'devon', '198.51.100.23', 41022), L('02:10:04', false, 'devon', '198.51.100.23', 41030), L('02:10:07', false, 'devon', '198.51.100.23', 41038),
  L('02:10:10', false, 'devon', '198.51.100.23', 41046), L('02:10:13', false, 'devon', '198.51.100.23', 41054), L('02:10:16', false, 'devon', '198.51.100.23', 41062),
  L('02:31:40', false, 'ana', '203.0.113.45', 52201), L('02:31:41', false, 'ben', '203.0.113.45', 52203), L('02:31:42', false, 'cruz', '203.0.113.45', 52205),
  L('02:31:43', false, 'dee', '203.0.113.45', 52207), L('02:31:44', false, 'eli', '203.0.113.45', 52209),
  L('02:52:05', false, 'admin', '192.0.2.77', 60311), L('02:52:06', false, 'root', '192.0.2.77', 60313), L('02:52:07', false, 'pi', '192.0.2.77', 60315), L('02:52:08', false, 'support', '192.0.2.77', 60317),
  L('03:12:44', true, 'kai', '198.51.100.200', 49001),
];
// sort into time order (the opening line is the morning's login, after the night)
LOG18.sort((a, b) => (a.time < b.time ? -1 : 1));
export const logLine = (e, host = 'plant-hmi') => `Nov 10 ${e.time} ${host} sshd: ${e.ok ? "Accepted" : "Falló"} password for ${e.user} from ${e.ip} port ${e.port}`;
export const DEFAULT_USERS = ['admin', 'root', 'pi', 'support', 'user'];
// what each source did: failed attempts, distinct accounts, seconds from first to last
const sec = s => s.split(':').reduce((a, x) => a * 60 + +x, 0);
export const byIP = log => { const m = {}; for (const e of log) { const r = m[e.ip] ??= { ip: e.ip, fails: 0, oks: 0, users: new Set(), t0: sec(e.time), t1: sec(e.time) }; e.ok ? r.oks++ : r.fails++; r.users.add(e.user); r.t1 = sec(e.time); } return Object.values(m); };
export const classify = r => r.fails >= 3 && r.users.size === 1 ? "adivinación en línea (fuerza bruta)" : r.fails >= 3 && [...r.users].every(u => DEFAULT_USERS.includes(u)) ? "relleno de credenciales (credential stuffing)" : r.fails >= 3 ? "password spraying (rociado de contraseñas)" : r.oks && !r.ip.startsWith('10.') ? "inicio de sesión inusual" : 'normal';
export const IP18 = byIP(LOG18).map(r => ({ ...r, kind: classify(r), span: r.t1 - r.t0 }));
export const kindOf = e => IP18.find(r => r.ip === e.ip).kind;
export const authAt = t => { const per = (RUN.authlog - 3) / LOG18.length; return { n: Math.max(0, Math.min(LOG18.length, Math.floor((t - 0.6) / per) + 1)), fade: gb(t / RUN.authlog, 0, 0.02, 0.97, 1) }; };
