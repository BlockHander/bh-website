// Managing our global connections: every number, address and line of output the pages quote and the figure draws.
// Networks are graphs (named devices at [x, y], links as pairs); routes, hop counts, metrics, address checks, IPv6
// compression and CLI output are computed here, never typed twice. Every store, network, address and log is
// hypothetical (addresses from the documentation ranges 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24, 2001:DB8::/32,
// and private ranges) unless the course framework gives it. Each scene reads one clock (seconds) through T(s, key).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { open: 14, cia: 16, outage: 16, address: 18, proto: 18, osi: 16, trouble: 18, cli: 24, sftp: 18, nat: 14, rtable: 20, trace: 24, threat: 16, ids: 18, vlan: 16, ipv6: 18, redund: 24 };
export const STILL = { open: 5.2, cia: 2.4, outage: 4.6, address: 8.4, proto: 9.2, osi: 9.6, trouble: 4.8, cli: 10.6, sftp: 12.2, nat: 4.4, rtable: 6, trace: 10, threat: 9, ids: 6.8, vlan: 2.4, ipv6: 4.6, redund: 9 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
// which of n equal stages of a run the time t is in, and how far through it (0..1)
export const stage = (t, run, n) => { const per = run / n, k = Math.min(n - 1, Math.floor(t / per)); return { k, w: (t - k * per) / per }; };

// ---------- graphs ----------
export const ekey = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`;
const adj = (G, down = []) => {
  const out = Object.fromEntries(Object.keys(G.at).map(k => [k, []])), off = new Set(down);
  for (const [a, b] of G.links) if (!off.has(ekey(a, b)) && !off.has(a) && !off.has(b)) { out[a].push(b); out[b].push(a); }
  return out;
};
// fewest hops (breadth first); null if none
export function route(G, a, b, down = []) {
  const A = adj(G, down), prev = { [a]: null }, q = [a];
  while (q.length) { const n = q.shift(); if (n === b) break; for (const m of A[n]) if (!(m in prev)) { prev[m] = n; q.push(m); } }
  if (!(b in prev)) return null;
  const p = []; for (let n = b; n !== null; n = prev[n]) p.unshift(n);
  return p;
}
// lowest total metric (Dijkstra), with link costs cost[ekey]
export function cheapest(G, a, b, cost) {
  const d = { [a]: 0 }, prev = { [a]: null }, done = new Set(), A = adj(G);
  for (;;) {
    let n = null; for (const k in d) if (!done.has(k) && (n === null || d[k] < d[n])) n = k;
    if (n === null || n === b) break; done.add(n);
    for (const m of A[n]) { const v = d[n] + cost[ekey(n, m)]; if (!(m in d) || v < d[m]) { d[m] = v; prev[m] = n; } }
  }
  const p = []; for (let n = b; n !== null; n = prev[n]) p.unshift(n);
  return { p, cost: d[b] };
}
const len2 = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
export const pathLen = (G, p) => p.slice(1).reduce((s, n, i) => s + len2(G.at[p[i]], G.at[n]), 0);
export function along(G, p, d) {
  let i = 0;
  for (; i < p.length - 1; i++) { const l = len2(G.at[p[i]], G.at[p[i + 1]]); if (d <= l || i === p.length - 2) { const t = Math.min(Math.max(d / l, 0), 1), A = G.at[p[i]], B = G.at[p[i + 1]]; return { x: A[0] + (B[0] - A[0]) * t, y: A[1] + (B[1] - A[1]) * t, hop: i, t }; } d -= l; }
  return { x: G.at[p[0]][0], y: G.at[p[0]][1], hop: 0, t: 0 };
}

// ---------- IPv4: dotted decimal, masks, the same-network test ----------
export const ip2n = s => s.split('.').reduce((n, o) => n * 256 + Number(o), 0);
export const n2ip = n => [24, 16, 8, 0].map(k => Math.floor(n / 2 ** k) % 256).join('.');
const and = (a, b) => [24, 16, 8, 0].reduce((s, k) => s + ((Math.floor(a / 2 ** k) % 256) & (Math.floor(b / 2 ** k) % 256)) * 2 ** k, 0);
export const netOf = (ip, mask) => n2ip(and(ip2n(ip), ip2n(mask)));
export const sameNet = (a, b, mask) => netOf(a, mask) === netOf(b, mask);
export const prefix = mask => ip2n(mask).toString(2).replace(/0+$/, '').length;

// ---------- the opener: a store's payment leaves its network, crosses the Internet, and the answer comes back ----------
export const NET0 = {
  at: { P1: [-8, -1.6], P2: [-8, 1.6], S: [-5.6, 3.2], G: [-4.2, 0], I1: [-0.6, 1.8], I2: [-0.4, -2.0], I3: [3.4, 0.4], I4: [3.2, -3.2], X: [7.4, 0.6] },
  links: [['P1', 'G'], ['P2', 'G'], ['S', 'G'], ['G', 'I1'], ['G', 'I2'], ['I1', 'I3'], ['I2', 'I3'], ['I2', 'I4'], ['I4', 'X'], ['I3', 'X']],
  kind: { P1: 'laptop', P2: 'laptop', S: 'server', X: 'server' },
};
export const ROUTE0 = route(NET0, 'P1', 'X');
export const openAt = t => { const u = t / RUN.open, L = pathLen(NET0, ROUTE0); return { out: ss(0.06, 0.44, u) * L, back: ss(0.52, 0.9, u) * L, fade: gb(u, 0, 0.04, 0.95, 1) }; };

// ---------- 4.1 the CIA triad ----------
export const CIA = [
  { k: 'C', name: "Confidencialidad", means: "solo personas, sistemas o procesos autorizados acceden a los datos",
    signs: ["acceso no autorizado", "tráfico de red que muestra la exfiltración de datos sensibles", "credenciales expuestas", "actividad inusual sobre datos sensibles"] },
  { k: 'I', name: "Integridad", means: "los datos son exactos, confiables y no han sido alterados",
    signs: ["cambios no autorizados en los datos", "inconsistencias en los registros", "instalaciones de software no autorizadas", "corrupción de datos"] },
  { k: 'A', name: "Disponibilidad", means: "los datos y servicios están disponibles para las entidades autorizadas",
    signs: ["imposibilidad de acceder a sistemas, redes o recursos", "conexiones lentas o interrumpidas", "volumen de tráfico de red inesperadamente alto", "mensajes de error frecuentes"] },
];
export const INVESTIGATE = ["registros de acceso", "alertas de firewalls o de herramientas de monitoreo de red", "informes de errores", "archivos faltantes o dañados", "caídas o lentitud de la red"];
// the grocery store scenario (4A), hypothetical: one symptom for each part of the triad
export const STORE = [["los precios de los artículos son incorrectos", 1], ["el sistema de inventario muestra como agotados artículos que sí hay en existencia", 1], ["el procesamiento de pagos no es confiable", 2], ["números de tarjeta de clientes que salen de la red", 0]];
// the loop: each pillar fails in turn, then all three together
export const ciaAt = t => { const { k, w } = stage(t, RUN.cia, 4); const on = gb(w, 0.1, 0.25, 0.8, 0.95); return { k, on, broken: [0, 1, 2].map(i => (k === 3 || k === i) ? on : 0) }; };

// ---------- 4.1 unreliable connectivity: the same outage at a peak hour and a quiet one (hypothetical store) ----------
export const HOURS = { from: 8, tx: [40, 75, 120, 150, 145, 130, 110, 95, 100, 115, 90, 60, 35] };   // card payments per hour, 8:00–21:00
export const OUT = { len: 2, peak: 11, low: 19 };
export const missed = (start, len = OUT.len) => HOURS.tx.slice(start - HOURS.from, start - HOURS.from + len).reduce((a, b) => a + b, 0);
export const MISS_PEAK = missed(OUT.peak), MISS_LOW = missed(OUT.low);
export const TX_DAY = HOURS.tx.reduce((a, b) => a + b, 0);
export const outageAt = t => { const { k, w } = stage(t, RUN.outage, 2); return { k, start: k ? OUT.low : OUT.peak, on: gb(w, 0.12, 0.3, 0.82, 0.96) }; };
export const clock = h => `${h}:00`;

// ---------- 4.2 protocols that identify devices: DHCP, DNS, ARP ----------
export const DHCP = { ip: '192.168.1.42', mask: '255.255.255.0', gw: '192.168.1.1', dns: '198.51.100.53' };
export const DNS = { name: "google.com", ip: '172.253.63.100' };     // the framework's own example
export const MAC = { laptop: '3C:22:FB:8A:10:5E', gw: '00:1A:2B:3C:4D:5E' };
export const ADDR_STEPS = [['DHCP', "pide una dirección; el servidor DHCP le asigna una"], ['DNS', `pide ${DNS.name}; el servidor DNS responde ${DNS.ip}`], ['ARP', `pregunta quién tiene ${DHCP.gw}; la puerta de enlace responde con su dirección MAC`]];
export const addressAt = t => { const { k, w } = stage(t, RUN.address, 3); return { k, ask: ss(0.08, 0.42, w), ans: ss(0.5, 0.84, w), fade: gb(w, 0, 0.05, 0.93, 1) }; };

// ---------- 4.2 protocols that package and verify: TCP tracks and resends, UDP does not ----------
export const TU = { n: 5, t0: 0.6, gap: 1.0, trip: 2.2, lost: 2, lostAt: 0.55, timeout: 5.2 };
export const TU_SENT = Array.from({ length: TU.n }, (_, i) => TU.t0 + TU.gap * i);
export const TCP_RESEND = TU_SENT[TU.lost] + TU.timeout, TCP_DONE = TCP_RESEND + TU.trip;
export const UDP_DONE = TU_SENT[TU.n - 1] + TU.trip;
// ports: SSH and SFTP on 22 from the framework; the rest the standard well-known ports
export const SERVICES = [['FTP', "transferir archivos", '20, 21'], ['SFTP', "transferir archivos de forma segura, mediante SSH", '22'], ['HTTP', "cargar páginas web", '80'], ['HTTPS', "cargar páginas web de forma segura", '443'], ['SMTP', "enviar correo", '25'], ['POP3', "descargar correo", '110'], ['IMAP', "leer el correo guardado en el servidor", '143']];

// ---------- 4.2 the OSI and TCP/IP models ----------
export const OSI = [[1, "Física", 'bits', "bits y medios físicos de transmisión"], [2, "Enlace de datos", 'frames', "Ethernet, direcciones MAC"], [3, "Red", 'packets', "direcciones IP, ICMP"], [4, "Transporte", 'segments', "TCP, UDP"],
  [5, "Sesión", 'data', "protocolos de la capa de aplicación como DNS y HTTPS"], [6, "Presentación", 'data', "protocolos de la capa de aplicación como DNS y HTTPS"], [7, "Aplicación", 'data', "protocolos de la capa de aplicación como DNS y HTTPS"]];
export const TCPIP = [["Acceso a la red", [1, 2], "bits y tramas"], ["Internet", [3], 'packets'], ["Transporte", [4], 'segments'], ["Aplicación", [5, 6, 7], 'data']];
export const tcpipOf = n => TCPIP.find(r => r[1].includes(n))[0];
// the loop: data go down the sender's stack, wrapped at layers 4, 3 and 2, and leave as bits
export const osiAt = t => { const u = t / RUN.osi, y = 7 - 6 * ss(0.08, 0.78, u); return { y, layer: Math.max(1, Math.min(7, Math.round(y))), bits: ss(0.8, 0.88, u), fade: gb(u, 0, 0.04, 0.95, 1) }; };

// ---------- 4.2 troubleshooting by layers: the fault is a firewall rule (the transport layer) ----------
export const TLAYERS = [["Física", "cables, conectores, transmisores inalámbricos"], ["Enlace de datos", "NIC, direcciones MAC, switches de capa 2"], ["Red", "enrutadores, direcciones IP, switches con capacidad de capa 3"], ["Transporte", "puertas de enlace, firewalls"], ["Capas superiores", "software, sistemas operativos, dispositivos finales"]];
export const FAULT = 3;
export const APPROACH = [['bottom-up', "comienza con revisiones de la conexión física", [0, 1, 2, 3, 4]], ['top-down', "comienza con las aplicaciones", [4, 3, 2, 1, 0]], ['middle-out', "comienza con la configuración de red y sube o baja desde ahí", [2, 3, 4, 1, 0]]];
export const checksTo = order => order.indexOf(FAULT) + 1;
export const troubleAt = t => { const { k, w } = stage(t, RUN.trouble, 3), seen = APPROACH[k][2].slice(0, checksTo(APPROACH[k][2])); const per = 0.8 / seen.length; const i = Math.min(seen.length - 1, Math.floor(Math.max(0, w - 0.06) / per)); return { k, seen, i, found: w > 0.06 + per * (seen.length - 0.4), fade: gb(w, 0, 0.05, 0.93, 1) }; };

// ---------- 4.3 the command line: a Linux file system and a session in it ----------
export const TREE = { '/': ['etc', 'home'], '/etc': [], '/home': ['user', 'user1'], '/home/user': ['.bashrc', "Escritorio", "Documentos"], '/home/user/Desktop': [], '/home/user/Documents': [], '/home/user1': ['.profile', 'notes.txt'] };
export const HOME = '/home/user';
const join = (a, b) => a === '/' ? `/${b}` : `${a}/${b}`;
export const isDir = p => p in TREE;
export function cd(cwd, arg) {
  if (arg === undefined || arg === '~') return HOME;
  if (arg === '/') return '/';
  if (arg === '..') return cwd === '/' ? '/' : cwd.slice(0, cwd.lastIndexOf('/')) || '/';
  const p = arg.startsWith('/') ? arg : join(cwd, arg);
  if (!isDir(p)) throw new Error(`cd: no existe el directorio ${p}`);
  return p;
}
// ls [-a] [dir]: hidden names (starting with .) only with -a, which also shows . and ..
export function ls(cwd, args = []) {
  const a = args.includes('-a'), dir = args.find(x => !x.startsWith('-')), p = dir ? (dir.startsWith('/') ? dir : join(cwd, dir)) : cwd;
  return [...(a ? ['.', '..'] : []), ...TREE[p].filter(n => a || !n.startsWith('.'))];
}
export const prompt = cwd => `user@hostname ${cwd === HOME ? '~' : cwd} $`;
export const SESSION = (() => {
  const cmds = ['pwd', 'ls', "ls -a", "cd Desktop", "cd ..", "cd ..", "ls -a user1", "cd /", "cd ~"];
  let cwd = HOME;
  return cmds.map(c => {
    const [cmd, ...args] = c.split(' '), before = cwd;
    let out = '';
    if (cmd === 'pwd') out = cwd; else if (cmd === 'ls') out = ls(cwd, args).join('  '); else cwd = cd(cwd, args[0]);
    return { c, before, after: cwd, out };
  });
})();
export const CLI_STEP = RUN.cli / SESSION.length;
export const cliAt = t => { const k = Math.min(SESSION.length - 1, Math.floor(t / CLI_STEP)), w = (t - k * CLI_STEP) / CLI_STEP; return { k, typed: ss(0.05, 0.4, w), done: w > 0.48, move: ss(0.5, 0.8, w) }; };
// the last few lines of the session up to step k: prompt + command, then any output
export function transcript(k, done, keep = 7) {
  const out = [];
  for (let i = 0; i <= k; i++) { const s = SESSION[i]; out.push({ p: prompt(s.before), c: s.c, now: i === k }); if (s.out && (i < k || done)) out.push({ o: s.out }); }
  if (done) out.push({ p: prompt(SESSION[k].after), c: '', now: false });
  return out.slice(-keep);
}
export const WIN = { path: 'C:\\Users\\username\\Desktop', prompt: "C:\\Users\\user\\Desktop>" };

// ---------- 4.3 SSH and SFTP (the framework's example: user panda at 192.168.1.15) ----------
export const SFTP = { user: 'panda', host: '192.168.1.15', port: 22, home: '/home/panda', get: 'report.csv', put: 'notes.txt' };
export const SFTP_LINES = [
  ['you', `$ sftp ${SFTP.user}@${SFTP.host}`], ['out', `${SFTP.user}@${SFTP.host}'s password:`], ['out', `Connected to ${SFTP.host}.`],
  ['you', "sftp> pwd"], ['out', `Remote working directory: ${SFTP.home}`], ['you', "sftp> ls"], ['out', `${SFTP.get}  photos`],
  ['you', `sftp> get ${SFTP.get}`], ['out', `Fetching ${SFTP.home}/${SFTP.get} to ${SFTP.get}`], ['you', `sftp> put ${SFTP.put}`], ['out', `Uploading ${SFTP.put} to ${SFTP.home}/${SFTP.put}`]];
export const sftpAt = t => { const u = t / RUN.sftp; return { lines: Math.min(SFTP_LINES.length, Math.floor(ss(0.02, 0.86, u) * SFTP_LINES.length + 0.5)), tunnel: ss(0.06, 0.16, u), get: ss(0.48, 0.62, u), put: ss(0.72, 0.86, u), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 4.4 leaving the local network: the same-network test, the gateway and NAT ----------
export const NAT = { priv: '192.168.1.25', pub: '203.0.113.10', mask: '255.255.255.0', gw: '192.168.1.1', server: '198.51.100.20', peer: '192.168.1.30' };
export const NAT_LOCAL = sameNet(NAT.priv, NAT.server, NAT.mask);       // false: the server is on another network
export const NET_NAT = {
  at: { H: [-6.4, -1.4], H2: [-6.6, 1.8], H3: [-4.2, 3.4], G: [-2.4, 0.2], I1: [1.4, 1.2], I2: [4.2, -0.6], W: [7.2, 0.4] },
  links: [['H', 'G'], ['H2', 'G'], ['H3', 'G'], ['G', 'I1'], ['I1', 'I2'], ['I2', 'W']],
  kind: { H: 'laptop', H2: 'laptop', H3: 'phone', W: 'server' },
};
export const ROUTE_NAT = route(NET_NAT, 'H', 'W');
export const natAt = t => { const u = t / RUN.nat, L = pathLen(NET_NAT, ROUTE_NAT); return { out: ss(0.06, 0.44, u) * L, back: ss(0.52, 0.9, u) * L, fade: gb(u, 0, 0.04, 0.95, 1) }; };

// ---------- 4.4 a routing table and metrics: the lowest metric wins, and metrics change ----------
export const NET_R = {
  at: { R1: [-6, 0], R2: [-1, 3], R3: [-2.6, -2.8], R5: [2.4, -2.8], R4: [5, 0.4], D: [8.2, 0.4] },
  links: [['R1', 'R2'], ['R2', 'R4'], ['R1', 'R3'], ['R3', 'R5'], ['R5', 'R4'], ['R4', 'D']],
  kind: { D: 'server' },
};
export const COST = { [ekey('R1', 'R2')]: 10, [ekey('R2', 'R4')]: 10, [ekey('R1', 'R3')]: 5, [ekey('R3', 'R5')]: 5, [ekey('R5', 'R4')]: 5, [ekey('R4', 'D')]: 1 };
export const JAM = { link: ekey('R3', 'R5'), cost: 25 };                 // congestion on R3–R5 raises its metric
export const COST_JAM = { ...COST, [JAM.link]: JAM.cost };
export const DEST = { net: '10.4.0.0', mask: '255.255.0.0' };
export const HOP = { R2: ['10.0.12.2', 'G0/0'], R3: ['10.0.13.3', 'G0/1'] };
export const BEST = cheapest(NET_R, 'R1', 'R4', COST), BEST_JAM = cheapest(NET_R, 'R1', 'R4', COST_JAM);
export const FEWEST = route(NET_R, 'R1', 'R4');                            // what RIP's hop count picks
export const metricVia = (nh, cost) => cost[ekey('R1', nh)] + cheapest({ ...NET_R, links: NET_R.links.filter(l => !l.includes('R1')) }, nh, 'R4', cost).cost;
export const rtableAt = t => { const { k, w } = stage(t, RUN.rtable, 2), u = t / RUN.rtable; return { jam: k === 1, w, d: ss(0.1, 0.7, w), fade: gb(u, 0, 0.03, 0.96, 1) }; };

// ---------- 4.4 traceroute: each hop and its response times; then a link fails after hop 4 ----------
export const TRACE = { dest: '192.0.2.80', fail: 4, probes: [0, 0.3, -0.2] };
export const HOPS = [['192.168.1.1', 1.2], ['10.20.0.1', 8.4], ['198.51.100.1', 11.9], ['198.51.100.9', 13.6], ['203.0.113.5', 61.3], ['203.0.113.77', 62.8], [TRACE.dest, 63.5]];
export const BIG_JUMP = HOPS.slice(1).map((h, i) => [i + 2, h[1] - HOPS[i][1]]).sort((a, b) => b[1] - a[1])[0];   // [hop, ms added]
export const ms = x => `${x.toFixed(1)} ms`;
export const traceLine = (i, failed) => failed && i >= TRACE.fail ? `${String(i + 1).padStart(2)}  * * *` : `${String(i + 1).padStart(2)}  ${HOPS[i][0].padEnd(13)} ${TRACE.probes.map(p => ms(HOPS[i][1] + p)).join('  ')}`;
export const traceAt = t => { const { k, w } = stage(t, RUN.trace, 2), shown = Math.min(HOPS.length, Math.floor(ss(0.04, 0.84, w) * HOPS.length + 0.5)); return { failed: k === 1, shown, w, fade: gb(w, 0, 0.03, 0.95, 1) }; };

// ---------- 4.5 lateral movement: one infected device on a flat network, and on a segmented one ----------
export const LAT = { n: 8, seg: 4, step: 1.1, t0: 1.4 };
export const infected = (t, segmented) => Math.max(0, Math.min(segmented ? LAT.seg : LAT.n, 1 + Math.floor((t - LAT.t0) / LAT.step)));
export const threatAt = t => ({ t, fade: gb(t / RUN.threat, 0, 0.04, 0.94, 1) });
export const POLICIES = [["política de uso aceptable (AUP)", "cómo pueden usarse los recursos de la red"], ["política de contraseñas y control de acceso", "autenticación robusta y niveles de permisos de usuario"], ["lineamientos para el manejo de datos", "almacenamiento, transmisión y eliminación de datos sensibles"]];

// ---------- 4.5 IDS and IPS: a stream of traffic, watched and filtered (hypothetical log) ----------
export const STREAM = { n: 8, bad: [2, 5], gap: 1.2, v: 2.2, t0: 0.4 };
export const LOG = [
  ['02:14:07', 'ALERT', `5 inicios de sesión fallidos de admin desde 203.0.113.50`, 'threat'],
  ['02:15:30', 'ALERT', "conexión a una IP maliciosa conocida 198.51.100.66", 'threat'],
  ['02:16:02', 'BLOCK', "escaneo de puertos desde 203.0.113.50: 200 puertos en 10 s", 'threat'],
  ['03:41:19', 'ALERT', "firma de malware en el archivo invoice.exe", 'threat'],
  ['09:05:44', 'WARN', "pérdida de paquetes del 18% en el enlace al switch 2", 'performance'],
  ['09:06:10', 'WARN', "tiempos de espera agotados repetidos al conectar con el servidor de impresión", 'performance'],
];
export const idsAt = t => ({ t, lines: Math.min(LOG.length, Math.floor(ss(0.04, 0.9, t / RUN.ids) * LOG.length + 0.5)), fade: gb(t / RUN.ids, 0, 0.03, 0.95, 1) });

// ---------- 4.5 VLANs (the framework's home example: four VLANs on ports 1–10) ----------
export const VLANS = [[10, 'OFFICE', [1, 2], "dispositivos de la oficina en casa"], [20, 'IOT', [3, 4], "dispositivos inteligentes e IoT"], [30, 'MEDIA', [5, 6], "dispositivos multimedia"], [40, 'FAMILY', [7, 8, 9, 10], "dispositivos de la familia"]];
export const PORTS = 10;
export const vlanOf = port => VLANS.find(v => v[2].includes(port))[0];
export const VLAN_BRIEF = [
  "VLAN Name     Status  Ports",
  '---- -------- ------- ----------------------',
  "1    default  active",
  ...VLANS.map(([id, nm, ps]) => `${String(id).padEnd(4)} ${nm.padEnd(8)} active  ${ps.map(p => `Gi0/${p}`).join(', ')}`)];
export const vlanAt = t => { const { k, w } = stage(t, RUN.vlan, VLANS.length); return { k, from: VLANS[k][2][0], go: ss(0.1, 0.55, w), fade: gb(w, 0.04, 0.12, 0.86, 0.96) }; };

// ---------- 4.6 IPv6: 128 bits, eight hextets, and the compressed form ----------
export const V6 = { bits: 128, hextets: 8, per: 16 };
export const SPACE6 = 2n ** 128n, SPACE4 = 2n ** 32n;
export const sci = big => { const s = big.toString(); return `${s[0]}.${s[1]} × 10<sup>${s.length - 1}</sup>`; };
// drop leading zeros in each hextet, then the longest run of two or more all-zero hextets (the first, if tied) becomes ::
export function compress(full) {
  const h = full.split(':').map(x => x.replace(/^0+(?=.)/, ''));
  let best = [-1, 0];
  for (let i = 0; i < h.length;) { if (h[i] !== '0') { i++; continue; } let j = i; while (j < h.length && h[j] === '0') j++; if (j - i > best[1]) best = [i, j - i]; i = j; }
  if (best[1] < 2) return h.join(':');
  return `${h.slice(0, best[0]).join(':')}::${h.slice(best[0] + best[1]).join(':')}`;
}
export const V6EX = ['2001:0DB8:0000:0000:0000:0000:0000:1234', '2003:AB00:CDEF:000A:0000:0000:0000:0001', 'FE80:0000:0000:0000:01FF:FE23:4567:890A'];
export const ipv6At = t => { const { k, w } = stage(t, RUN.ipv6, V6EX.length); return { k, lead: ss(0.25, 0.42, w), run: ss(0.55, 0.72, w), fade: gb(w, 0, 0.06, 0.92, 1) }; };

// ---------- 4.6 redundancy: a second router, a backup link, backup power ----------
export const FAILS = [["todo funciona", "enrutador principal, enlace del ISP, energía de la red eléctrica"], ["falla el enrutador principal", "el enrutador secundario toma el relevo"], ["caída del ISP", "un enlace móvil o satelital toma el relevo"], ["corte de luz", "el UPS mantiene en marcha el equipo"]];
export const NET_RED = {
  at: { S: [-6.4, 0], R1: [-2.4, 2], R2: [-2.4, -2], I: [2.6, 1.6], M: [2.6, -2.6], X: [7, 0] },
  links: [['S', 'R1'], ['S', 'R2'], ['R1', 'I'], ['R2', 'I'], ['R2', 'M'], ['I', 'X'], ['M', 'X']],
  kind: { S: 'switch', M: 'antenna', X: 'server' },
};
export const RED_DOWN = [[], ['R1'], ['I'], []];                          // what each stage of the loop takes out
export const RED_ROUTES = RED_DOWN.map(d => route(NET_RED, 'S', 'X', d));
export const redundAt = t => { const { k, w } = stage(t, RUN.redund, FAILS.length); return { k, w, on: gb(w, 0.1, 0.22, 0.86, 0.97), flow: w }; };
