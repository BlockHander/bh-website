// Managing many connections: every number the pages quote and the figure draws. The event network (the framework's
// Game Day scenario) is hypothetical and says so; its device counts, segments, addresses, pools, rules and readings are
// set here once and everything else (WAPs, ports, switches, subnet sizes, masks, matches) is computed from them.
// IPv4 addresses are numbers (0 … 2³² − 1) inside the arithmetic and dotted strings outside it. Each scene reads one
// clock (seconds) through T(s, key), its time within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { lan: 16, roles: 15, count: 18, travel: 16, seg: 12, topo: 18, dhcp: 16, mask: 18, build: 21, guest: 14, threat: 18, subnet: 18, mac: 20, fw: 15, acl: 20, fix: 24 };
export const STILL = { lan: 5.2, roles: 12.5, count: 15, travel: 11.5, seg: 4.4, topo: 8, dhcp: 13, mask: 4.8, build: 18.5, guest: 9.6, threat: 7.2, subnet: 15.5, mac: 11.5, fw: 6.4, acl: 9.4, fix: 6.4 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- IPv4 arithmetic ----------
export const ip = s => s.split('.').reduce((a, o) => a * 256 + Number(o), 0);
export const dotted = n => [24, 16, 8, 0].map(k => Math.floor(n / 2 ** k) % 256).join('.');
export const maskNum = p => 2 ** 32 - 2 ** (32 - p);                 // p ones, then 32 − p zeros
export const mask = p => dotted(maskNum(p));
export const prefixOf = m => [...bits32(ip(m))].filter(b => b === '1').length;
export const bits32 = n => n.toString(2).padStart(32, '0');
export const octBits = o => Number(o).toString(2).padStart(8, '0');
export const netNum = (a, p) => Math.floor(ip(a) / 2 ** (32 - p)) * 2 ** (32 - p);
export const network = (a, p) => dotted(netNum(a, p));
export const broadcast = (a, p) => dotted(netNum(a, p) + 2 ** (32 - p) - 1);
export const sameNet = (a, b, p) => netNum(a, p) === netNum(b, p);
export const block = n => 2 ** n;                                     // addresses with n host bits
export const usable = n => 2 ** n - 2;                                // less the network and broadcast addresses
// the smallest block for h hosts: h + 2 addresses rounded up to a power of 2
export const hostBitsFor = h => { let n = 0; while (2 ** n < h + 2) n++; return n; };
export const add = (a, k) => dotted(ip(a) + k);

// ---------- graphs (as in CSP's systems chapter): named devices at [x, y], links as pairs ----------
const len2 = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
export const pathLen = (G, p) => p.slice(1).reduce((s, n, i) => s + len2(G.at[p[i]], G.at[n]), 0);
export function along(G, p, d) {
  let i = 0;
  for (; i < p.length - 1; i++) { const l = len2(G.at[p[i]], G.at[p[i + 1]]); if (d <= l || i === p.length - 2) { const t = Math.min(Math.max(d / l, 0), 1), A = G.at[p[i]], B = G.at[p[i + 1]]; return { x: A[0] + (B[0] - A[0]) * t, y: A[1] + (B[1] - A[1]) * t, hop: i, t }; } d -= l; }
  return { x: G.at[p[0]][0], y: G.at[p[0]][1], hop: 0, t: 0 };
}

// ---------- the event network (Scenario 3A: a school's gaming tournament; hypothetical) ----------
// three segments: the players' internal user network, the staff network (management, server, livestream), and guests
export const SEGS = [
  { key: 'players', name: "Jugadores", vlan: 10, net: '192.168.10.0', p: 24, pal: 'red' },
  { key: 'staff', name: "Pentagrama", vlan: 20, net: '192.168.20.0', p: 24, pal: 'blue' },
  { key: 'guest', name: "Invitados", vlan: 30, net: '192.168.30.0', p: 24, pal: 'dark' },
];
SEGS.forEach(s => { s.gw = add(s.net, 1); s.mask = mask(s.p); });
export const LAN = {
  at: { I: [0.6, 6.4], R: [0.6, 3.6], S1: [-6.6, 0.8], S2: [1.6, 0.8], g1: [-9.6, -2.6], g2: [-7.6, -2.6], g3: [-5.6, -2.6], g4: [-3.6, -2.6],
    sv: [-0.6, -2.6], st: [1.6, -2.6], mg: [3.8, -2.6], Ws: [5.8, -0.4], l1: [5.2, -3.4], t1: [6.8, -3.4], Wg: [10.4, 0.4], p1: [9.4, -2.8], p2: [10.6, -3], p3: [11.8, -2.6] },
  links: [['I', 'R'], ['R', 'S1'], ['R', 'S2'], ['S1', 'g1'], ['S1', 'g2'], ['S1', 'g3'], ['S1', 'g4'], ['S2', 'sv'], ['S2', 'st'], ['S2', 'mg'], ['S2', "Ws"], ['S2', "Wg"]],
  air: [["Ws", 'l1'], ["Ws", 't1'], ["Wg", 'p1'], ["Wg", 'p2'], ["Wg", 'p3']],     // wireless: no cable
  kind: { I: 'cloud', R: 'router', S1: 'switch', S2: 'switch', g1: 'gaming', g2: 'gaming', g3: 'gaming', g4: 'gaming', sv: 'server', st: 'desktop', mg: 'desktop', Ws: 'wap', Wg: 'wap', l1: 'laptop', t1: 'tablet', p1: 'phone', p2: 'phone', p3: 'phone' },
  seg: { g1: 0, g2: 0, g3: 0, g4: 0, S1: 0, sv: 1, st: 1, mg: 1, Ws: 1, l1: 1, t1: 1, Wg: 2, p1: 2, p2: 2, p3: 2 },
};
// the documentation page's labels: a consistent name and role, and every static address (DHCP for the rest)
export const DOC = {
  R: ['RTR-CORE', "puerta de enlace .1 en cada segmento"], I: ['ISP', "internet"],
  S1: ['SW1-PLAYERS', `${add(SEGS[0].net, 2)} static`], S2: ['SW2-STAFF', `${add(SEGS[1].net, 2)} static`],
  sv: ['SRV-FILES', `${add(SEGS[1].net, 10)} static`], st: ['PC-STREAM', `${add(SEGS[1].net, 11)} static`], mg: ['PC-ADMIN', `${add(SEGS[1].net, 12)} static`],
  Ws: ['WAP-STAFF', `${add(SEGS[1].net, 3)} static`], Wg: ['WAP-GUEST', `${add(SEGS[2].net, 3)} static`],
  g1: ['PC-PLAYER-01', 'DHCP'], l1: ['LT-COACH-01', 'DHCP'], p1: ["teléfono de invitado", 'DHCP'],
};
// the opener's packets: a player's PC to the stream PC (two segments, through the router), a guest phone to the internet
export const LAN_FLOWS = [['g2', 'S1', 'R', 'S2', 'st'], ['p2', "Wg", 'S2', 'R', 'I']];
export const lanAt = t => { const u = t / RUN.lan; return { k: u < 0.5 ? 0 : 1, w: frac(u * 2), fade: gb(frac(u * 2), 0, 0.05, 0.9, 0.98) }; };

// ---------- 3.1 devices by role ----------
// [role, device, why (the framework's reason), performance needed 1 … 3, kind drawn, wired?]
export const ROLES = [
  ["Entrenadores y personal", 'laptops', "muchas plataformas basadas en el navegador, escritura frecuente, multitarea", 2, 'laptop', false],
  ["Jueces", 'tablets', "acceso móvil rápido a formularios y paneles", 1, 'tablet', false],
  ["Espectadores", 'smartphones', "solo acceso básico a internet", 1, 'phone', false],
  ["Jugadores", "computadoras de escritorio para juegos", "altas tasas de cuadros y baja latencia de entrada", 3, 'gaming', true],
  ["Gestión del evento", "computadora de escritorio con cable y servidor local", "acceso confiable y constante al alojamiento de archivos y al streaming", 3, 'server', true],
];
export const rolesAt = t => { const u = t / RUN.roles; return { show: ROLES.map((_, i) => gb(u, 0.04 + i * 0.13, 0.12 + i * 0.13, 0.93, 0.99)), now: Math.min(ROLES.length - 1, Math.floor(Math.max(0, u - 0.04) / 0.13)) }; };

// ---------- 3.1 counting WAPs, ports and switches (hypothetical event counts) ----------
export const EVENT = { gaming: 16, server: 1, stream: 3, mgmt: 2, laptops: 12, tablets: 8, phones: 120 };
export const WAP = { mobileLo: 30, mobileHi: 50, computers: 20 };     // the framework's typical capacity of one WAP
export const SW = { ports: 24, uplink: 1 };                           // a 24-port switch; one port goes up to the router
export const WIRED = EVENT.gaming + EVENT.server + EVENT.stream + EVENT.mgmt;
// planned at the low end of 30–50, so a crowd of phones still fits
export const WAPS_GUEST = Math.ceil(EVENT.phones / WAP.mobileLo), WAPS_GUEST_HI = Math.ceil(EVENT.phones / WAP.mobileHi);
export const WAPS_STAFF = Math.ceil(EVENT.laptops / WAP.computers) + Math.ceil(EVENT.tablets / WAP.mobileLo);
export const WAPS = WAPS_GUEST + WAPS_STAFF;
export const PORTS = WIRED + WAPS;                                    // every WAP takes a switch port too
export const SW_FREE = SW.ports - SW.uplink;
export const SWITCHES = Math.ceil(PORTS / SW_FREE);
export const countAt = t => { const u = t / RUN.count; return { phones: Math.round(EVENT.phones * ss(0.04, 0.42, u)), ports: Math.round(PORTS * ss(0.46, 0.8, u)), up: ss(0.82, 0.88, u), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 3.2 how data travel: same segment through the switch, other segment through the gateway ----------
export const TR = { src: '192.168.10.21', near: '192.168.10.35', far: '192.168.20.10', p: 24 };
TR.gw = add(network(TR.src, TR.p), 1);
// the router's table: a destination network, and where to send packets for it (0.0.0.0/0: everything else)
export const RTABLE = [['192.168.10.0/24', "puerto 1: jugadores"], ['192.168.20.0/24', "puerto 2: personal"], ['0.0.0.0/0', 'internet']];
export const lookup = dst => RTABLE.findIndex(([cidr]) => { const [n, p] = cidr.split('/'); return Number(p) === 0 || sameNet(dst, n, Number(p)); });
export const TRG = {
  at: { A: [-5.6, -1.6], B: [-3, -2.6], SA: [-4, 0.6], R: [0, 2.2], SB: [4, 0.6], C: [4.6, -2.2] },
  kind: { A: 'laptop', B: 'desktop', SA: 'switch', R: 'router', SB: 'switch', C: 'server' },
  links: [['A', 'SA'], ['B', 'SA'], ['SA', 'R'], ['R', 'SB'], ['SB', 'C']],
};
export const TR_PATHS = [['A', 'SA', 'B'], ['A', 'SA', 'R', 'SB', 'C']];
export const travelAt = t => { const u = t / RUN.travel, k = u < 0.42 ? 0 : 1, w = k ? (u - 0.42) / 0.58 : u / 0.42; return { k, w, think: ss(0.04, 0.2, w), d: ss(0.24, 0.92, w), fade: gb(w, 0, 0.04, 0.94, 1) }; };

// ---------- 3.2 segmenting: VLANs on one managed switch; a physically separate lab ----------
// the framework's example office: computers, VoIP phones and printers on one switch, each group its own VLAN
export const VLANS = [{ id: 10, name: "datos de empleados", pal: 'red' }, { id: 20, name: "voz", pal: 'blue' }, { id: 30, name: "impresión", pal: 'dark' }];
export const VPORTS = [[0, 'desktop'], [0, 'desktop'], [0, 'laptop'], [1, 'voip'], [1, 'voip'], [2, 'printer'], [2, 'printer']];   // [VLAN index, device] per port
export const segAt = t => { const u = t / RUN.seg; return { v: Math.floor(u * 3) % 3, w: frac(u * 3) }; };

// ---------- 3.2 topologies: six nodes as a star and as a full mesh ----------
export const TOPO_N = 6;
export const STAR_LINKS = TOPO_N, MESH_LINKS = TOPO_N * (TOPO_N - 1) / 2;
export const topoAt = t => { const u = t / RUN.topo; return { cut: ss(0.3, 0.34, u) - ss(0.95, 0.99, u), hub: ss(0.62, 0.66, u) - ss(0.95, 0.99, u), u }; };
export const STAR_CUT = 2, MESH_CUT = [[0, 3], [1, 4]];              // the spoke that fails; the mesh links that fail

// ---------- 3.3 addressing: a DHCP pool and its leases; one static server ----------
export const POOL = { net: '192.168.10.0', p: 24, first: '192.168.10.100', size: 8, lease: 8, static: '192.168.10.10' };
POOL.gw = add(POOL.net, 1); POOL.mask = mask(POOL.p); POOL.last = add(POOL.first, POOL.size - 1);
export const POOL_ADDR = Array.from({ length: POOL.size }, (_, i) => add(POOL.first, i));
export const DHCP_HOSTS = 6;
export const MAC1 = '3C-52-82-1A-4F-07';
export const dhcpAt = t => { const u = t / RUN.dhcp, per = 0.8 / DHCP_HOSTS; return { got: Math.min(DHCP_HOSTS, Math.floor(Math.max(0, u - 0.06) / per)), w: frac(Math.max(0, u - 0.06) / per), u, fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 3.3 same network? the framework's three addresses under /24, /16 and /26 ----------
export const CMP = ['192.168.1.10', '192.168.1.20', '192.168.2.30'];
export const PREFIXES = [24, 16, 26];
export const maskAt = t => { const u = t / RUN.mask, k = Math.min(2, Math.floor(u * 3)), w = frac(u * 3); return { k, p: PREFIXES[k], w, scan: ss(0.1, 0.6, w), show: ss(0.62, 0.7, w) }; };

// ---------- 3.3 connecting and configuring a LAN (hypothetical switch address; a Cisco-style CLI) ----------
export const SW_IP = add(SEGS[1].net, 2), WAP_IP = add(SEGS[1].net, 3), GW1 = SEGS[1].gw;
export const CLI = ["Switch> enable", "Switch# configure terminal", "Switch(config)# enable secret ••••••••", "Switch(config)# interface vlan 1",
  `Switch(config-if)# ip address ${SW_IP} ${mask(24)}`, "Switch(config-if)# no shutdown"];
export const PING = [`C:\\> ping ${GW1}`, `Reply from ${GW1}: bytes=32 time=1ms TTL=255`, `Reply from ${GW1}: bytes=32 time=1ms TTL=255`];
export const STEPS = ["diseñar primero la red", "cablear los dispositivos", "consola: contraseña del switch, IP, máscara", "enrutador: IP y máscara como puerta de enlace", "WAP: SSID, seguridad, IP, máscara", "dispositivos finales: estáticas o DHCP", "verificar: ping"];
export const buildAt = t => { const u = t / RUN.build; return { step: Math.min(STEPS.length - 1, Math.floor(u * STEPS.length / 0.92)), w: frac(u * STEPS.length / 0.92), u }; };

// ---------- 3.3 an internal and a guest wireless network on one WAP (hypothetical settings) ----------
export const SSIDS = [
  { name: "GameDay-Staff", sec: 'WPA3', role: 'internal' },
  { name: "GameDay-Guest", sec: 'WPA2', role: 'guest' },
];
export const GUEST = { devices: 150, hours: '8:00–20:00', portal: true };
export const guestAt = t => { const u = t / RUN.guest; return { a: ss(0.06, 0.42, u), b: ss(0.5, 0.78, u), bounce: ss(0.78, 0.9, u), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 3.4 threats, then the controls that stop them ----------
export const threatAt = t => { const u = t / RUN.threat; return { plug: ss(0.04, 0.12, u), move: ss(0.14, 0.42, u), ctl: ss(0.5, 0.58, u), print: ss(0.62, 0.86, u), fade: gb(u, 0, 0.02, 0.95, 0.99) }; };

// ---------- 3.4 subnetting: 192.168.1.0/24 in two, then sized for 27 and 12 hosts ----------
export const SUB = { net: '192.168.1.0', p: 24, half: 25, A: 27, B: 12 };
SUB.bits = 32 - SUB.p; SUB.total = block(SUB.bits); SUB.usable = usable(SUB.bits);
export const SUB_HALVES = [0, 1].map(i => { const a = add(SUB.net, i * block(32 - SUB.half)); return { net: a, bc: broadcast(a, SUB.half) }; });
export const SUB_A = { h: SUB.A, n: hostBitsFor(SUB.A) }, SUB_B = { h: SUB.B, n: hostBitsFor(SUB.B) };
SUB_A.size = block(SUB_A.n); SUB_A.p = 32 - SUB_A.n; SUB_A.net = SUB.net; SUB_A.bc = broadcast(SUB_A.net, SUB_A.p);
SUB_B.size = block(SUB_B.n); SUB_B.p = 32 - SUB_B.n; SUB_B.net = add(SUB.net, SUB_A.size); SUB_B.bc = broadcast(SUB_B.net, SUB_B.p);
export const subnetAt = t => { const u = t / RUN.subnet; return { k: u < 0.32 ? 0 : u < 0.62 ? 1 : 2, a: ss(0.32, 0.4, u), b: ss(0.62, 0.7, u), fill: ss(0.72, 0.9, u), fade: gb(u, 0, 0.02, 0.96, 0.995) }; };

// ---------- 3.5 MAC filtering and MAC flooding (a toy CAM table of 8 entries; real ones hold thousands) ----------
export const CAM = { size: 8, legit: [['1', 'A4-C3-F0-11-2B-01'], ['2', 'A4-C3-F0-11-2B-02'], ['3', 'A4-C3-F0-11-2B-03']], attacker: '4' };
export const macAt = t => { const u = t / RUN.mac; return { frame: u < 0.18 ? u / 0.18 : -1, flood: ss(0.2, 0.42, u), open: u > 0.44 && u < 0.66 ? (u - 0.44) / 0.22 : -1, sec: ss(0.68, 0.72, u), drop: u > 0.72 && u < 0.97 ? frac((u - 0.72) / 0.0625) : -1, u, fade: gb(u, 0, 0.02, 0.97, 0.995) }; };
const hx = n => (n & 255).toString(16).toUpperCase().padStart(2, '0');
// the attacker's made-up source addresses, a new one every frame it sends
export const FAKE = Array.from({ length: CAM.size }, (_, i) => [CAM.attacker, [i * 41 + 7, i * 97 + 33, i * 13 + 90, i * 59 + 5, i * 23 + 140, i * 71 + 200].map(hx).join('-')]);
export const camRows = m => m.sec > 0.5 ? CAM.legit : [...CAM.legit, ...FAKE.slice(0, Math.round((CAM.size - CAM.legit.length) * m.flood))];

// ---------- 3.5 firewalls by level of filtering and by what they protect ----------
export const FW_LEVEL = [['stateless', "reglas fijas: direcciones IP, puertos, protocolos; sin seguimiento de conexiones ni registro", "segmentos sencillos o de bajo riesgo"],
  ['stateful', "da seguimiento a las conexiones activas; puede rastrear y registrar el tráfico sospechoso", "zonas que necesitan conocer las conexiones y llevar registro"],
  ["de última generación (NGFW)", "agrega prevención de intrusiones y filtrado basado en aplicaciones", "zonas de alto riesgo; inspección detallada del tráfico"]];
export const FW_PLACE = [['perimeter', "el límite entre la red interna e internet: la primera línea de defensa"],
  ['internal', "dentro de la red: aísla dispositivos o departamentos sensibles, evita el movimiento lateral, crea una subred protegida (DMZ)"],
  ['host-based', "software en un solo dispositivo: dispositivos que se mueven entre redes o necesitan configuraciones a la medida"]];
export const fwAt = t => { const u = t / RUN.fw; return { a: ss(0.04, 0.34, u), b: ss(0.38, 0.62, u), c: ss(0.66, 0.9, u), fade: gb(u, 0, 0.03, 0.95, 0.99) }; };

// ---------- 3.5 ACLs: the framework's five rules, read top to bottom, first match wins ----------
export const ACL = [[101, 'ALLOW', 'TCP', 443], [102, 'ALLOW', 'TCP', 22], [103, 'DENY', 'TCP', 80], [104, 'DENY', 'TCP', 23], [105, 'ALLOW', 'UDP', 53]];
export const aclText = ([n, a, pr, port]) => `${n} ${a} inbound ${pr} port ${port} from ALL`;
export const firstMatch = (rules, proto, port) => rules.findIndex(([, , pr, p]) => pr === proto && (p === 'ALL' || p === port));
export const ACL_PK = [['TCP', 443, 'HTTPS'], ['TCP', 23, "Telnet"], ['UDP', 53, 'DNS'], ['TCP', 80, 'HTTP'], ['TCP', 22, 'SSH']];
// the framework's order example: SSH allowed above a broad deny; reversed, SSH is denied too
export const ORDER = [[101, 'ALLOW', 'TCP', 22], [102, 'DENY', 'TCP', 'ALL']];
export const ORDER_REV = [[101, 'DENY', 'TCP', 'ALL'], [102, 'ALLOW', 'TCP', 22]];
export const PORTS_OK = [['HTTPS', 443, "tráfico web seguro"], ['DNS', 53, "resolución de nombres de dominio"], ['SSH', 22, "acceso remoto seguro por CLI"], ['SFTP', 22, "transferencia segura de archivos mediante SSH"]];
export const PORTS_BAD = [['HTTP', 80, "tráfico web sin cifrar"], ["Telnet", 23, "acceso remoto por CLI sin cifrar"], ['FTP', 21, "transferencia de archivos sin cifrar"]];
export const aclAt = t => { const per = RUN.acl / ACL_PK.length, k = Math.min(ACL_PK.length - 1, Math.floor(t / per)), w = (t - k * per) / per; return { k, w, x: ss(0.05, 0.4, w), check: ss(0.4, 0.5, w), go: ss(0.52, 0.9, w), fade: gb(w, 0, 0.04, 0.94, 1) }; };

// ---------- 3.6 diagnosing and fixing: three faults, each found and fixed (hypothetical readings) ----------
export const APIPA = '169.254.37.112';                                // 169.254.0.0/16: the address a host gives itself
export const FIX_POOL = { size: POOL.size, grow: 4 };
export const SIGNAL = { limit: -70, far: -78, moved: -54 };            // dBm: below −70 is weak
export const neg = v => String(v).replace('-', '−');                  // a real minus sign, for the text
export const POWER = { nominal: 120, lo: 110, hi: 125, log: [119, 120, 104, 118, 120, 119, 101, 120, 121, 107, 119, 120] };   // volts, one a second
POWER.dips = POWER.log.filter(v => v < POWER.lo || v > POWER.hi).length;
export const fixAt = t => { const u = t / RUN.fix, k = Math.min(2, Math.floor(u * 3)), w = frac(u * 3); return { k, w, bad: ss(0.04, 0.3, w), fix: ss(0.5, 0.62, w), fade: gb(w, 0, 0.03, 0.95, 1) }; };
