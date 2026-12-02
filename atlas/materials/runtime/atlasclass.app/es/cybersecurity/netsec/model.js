// Securing networks: every number the pages quote and the figure draws. ARP and MAC tables, the DNS record, the smurf
// fan-out, segments, firewall decisions (an ACL evaluated top-down here, never typed), AI scores and log lines are all
// computed or listed once, here. Every organization, address, name and log is hypothetical: addresses come from the
// documentation ranges (192.0.2.x, 198.51.100.x, 203.0.113.x) and private ranges (10.x, 192.168.x), and MACs are made up.
// Each scene reads one clock (seconds) through T(s, key), its time within its own loop; with reduced motion each holds
// its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const sweep = (u, lo, hi) => lo + (hi - lo) * (0.5 - 0.5 * Math.cos(2 * Math.PI * u));

export const RUN = { risk: 15, net: 18, arp: 20, flood: 18, dns: 20, smurf: 16, wifi: 12, vpn: 14, seg: 16, fw: 18, acl: 24, order: 16, ids: 16, ai: 20, sig: 18, log: 20 };
export const STILL = { risk: 2.5, net: 8.6, arp: 13, flood: 13.4, dns: 15.2, smurf: 9.6, wifi: 4.2, vpn: 10.6, seg: 11, fw: 13.5, acl: 9.4, order: 5.2, ids: 9.4, ai: 6.3, sig: 7.2, log: 6 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const U = (s, key) => T(s, key) / RUN[key];

// ---------- addresses and the ACL evaluator (the firewall pages and the opener) ----------
export const ipNum = ip => ip.split('.').reduce((n, x) => n * 256 + Number(x), 0);
// is ip inside net ('ALL', a single address, or a CIDR block like 192.168.1.0/24)?
export const inNet = (ip, net) => {
  if (net === 'ALL') return true;
  const [base, bits = '32'] = net.split('/'), size = 2 ** (32 - Number(bits));
  return Math.floor(ipNum(ip) / size) === Math.floor(ipNum(base) / size);
};
// a rule: { act: 'ALLOW' | 'DENY', proto: 'TCP' | 'UDP' | 'ICMP' | 'ALL', port: n | 'ALL', from: net }; a packet: { proto, port, from }
export const matches = (r, p) => (r.proto === 'ALL' || r.proto === p.proto) && (r.port === 'ALL' || r.port === p.port) && inNet(p.from, r.from);
// rules are checked in order and the first that matches decides; -1 when none does
export const firstMatch = (rules, p) => rules.findIndex(r => matches(r, p));
export const decide = (rules, p) => { const i = firstMatch(rules, p); return i < 0 ? 'DENY' : rules[i].act; };
export const ruleText = r => `${r.act} inbound ${r.proto}${r.port === 'ALL' ? ' ALL' : ` port ${r.port}`} from ${r.from}`;
export const pkText = p => `${p.proto}${p.port ? ` port ${p.port}` : ''} from ${p.from}`;

// ---------- the opener and 3.3: a screened subnet between two firewalls (hypothetical) ----------
export const NET = {
  customer: '198.51.100.23', attacker: '203.0.113.66', web: '192.0.2.10', lan: '10.0.2.0/24', file: '10.0.2.20',
};
// Firewall A (internet → screened subnet): only web traffic to the web server. Firewall B (into the LAN): nothing that
// starts outside the LAN, from the internet or from the screened subnet.
export const FW_A = [{ act: 'ALLOW', proto: 'TCP', port: 443, from: 'ALL' }, { act: 'DENY', proto: 'ALL', port: 'ALL', from: 'ALL' }];
export const FW_B = [{ act: 'ALLOW', proto: 'TCP', port: 445, from: '10.0.2.0/24' }, { act: 'DENY', proto: 'ALL', port: 'ALL', from: 'ALL' }];
// the three packets of the loop: [what, from, to, packet, the firewall that decides last, how far it gets]
export const NET_PK = [
  { name: "la solicitud HTTPS de un cliente", from: 'customer', to: 'web', p: { proto: 'TCP', port: 443, from: NET.customer }, fw: 'A' },
  { name: "el sondeo del atacante al servidor de archivos", from: 'attacker', to: 'file', p: { proto: 'TCP', port: 445, from: NET.attacker }, fw: 'A' },
  { name: "un servidor web comprometido que intenta llegar a la LAN", from: 'web', to: 'file', p: { proto: 'TCP', port: 445, from: NET.web }, fw: 'B' },
];
NET_PK.forEach(k => { k.verdict = decide(k.fw === 'A' ? FW_A : FW_B, k.p); k.rule = firstMatch(k.fw === 'A' ? FW_A : FW_B, k.p); });
export const netAt = t => { const per = RUN.net / NET_PK.length, k = Math.min(NET_PK.length - 1, Math.floor(t / per)), w = (t - k * per) / per; return { k, w, go: ss(0.08, 0.7, w), fade: gb(w, 0, 0.06, 0.88, 0.98) }; };

// ---------- 3.1 ARP poisoning: the gateway's table rewritten, traffic detoured through the attacker ----------
export const ARP = {
  gw: { ip: '192.168.1.1', mac: 'aa:bb:cc:00:00:01' },
  target: { ip: '192.168.1.20', mac: 'aa:bb:cc:00:00:20' },
  attacker: { ip: '192.168.1.66', mac: 'aa:bb:cc:00:00:66' },
  forged: 3,                 // falsified ARP replies sent in the loop
};
// phases (fractions of the loop): normal traffic, the forged replies, the detour, then the real laptop's reply restores the row
export const ARP_PH = { forge: [0.2, 0.34], detour: [0.38, 0.84], restore: [0.88, 0.94] };
export const arpAt = t => {
  const u = t / RUN.arp, poisoned = u >= ARP_PH.forge[1] && u < ARP_PH.restore[0] + 0.03;
  return { u, poisoned, forge: (u - ARP_PH.forge[0]) / (ARP_PH.forge[1] - ARP_PH.forge[0]), restore: (u - ARP_PH.restore[0]) / (ARP_PH.restore[1] - ARP_PH.restore[0]) };
};
// the MAC the gateway's table pairs with the target's IP now
export const arpMac = t => (arpAt(t).poisoned ? ARP.attacker.mac : ARP.target.mac);
// frames from the gateway to the target, one every gap seconds: each goes where the table says when it leaves
export const ARP_FR = { gap: 1.4, trip: 1.6 };
export const ARP_FRAMES = Array.from({ length: Math.floor((RUN.arp - 1) / ARP_FR.gap) }, (_, i) => 0.5 + i * ARP_FR.gap);
export const arpCopied = t => ARP_FRAMES.filter(s => s + ARP_FR.trip <= t && arpAt(s).poisoned).length;   // a detoured frame reaches the attacker at its halfway point

// ---------- 3.1 MAC flooding, and 3.3 port security on the same switch ----------
// the figure's switch holds CAP addresses (real ones hold thousands); the attacker's port is port 4
export const FLOOD = { cap: 8, legit: [["PC 1", 'aa:bb:cc:10:00:01', 1], ["PC 2", 'aa:bb:cc:10:00:02', 2], ['PC 3', 'aa:bb:cc:10:00:03', 3]], port: 4, fakes: 12, start: 0.12, every: 0.42, maxPerPort: 2 };
export const FAKE_MACS = Array.from({ length: FLOOD.fakes }, (_, i) => `0e:${((17 + i * 23) % 256).toString(16).padStart(2, '0')}:${(91 + i * 37 % 160).toString(16).padStart(2, '0')}:4f:${(i * 29 % 256).toString(16).padStart(2, '0')}:${(200 - i * 11).toString(16).padStart(2, '0')}`);
// how many fake frames have arrived by time t
export const fakesSent = t => Math.max(0, Math.min(FLOOD.fakes, Math.floor((t / RUN.flood - FLOOD.start) * RUN.flood / FLOOD.every) + 1));
// the table at time t: without port security every new address is learned and, once full, the oldest entries are pushed
// out; with port security the port learns at most maxPerPort addresses and then shuts
export function macTable(t, ps) {
  const sent = t / RUN.flood > 0.9 ? 0 : fakesSent(t);
  let rows = FLOOD.legit.map(([nm, mac, port]) => ({ nm, mac, port, fake: false }));
  const learned = ps ? Math.min(sent, FLOOD.maxPerPort) : sent;
  for (let i = 0; i < learned; i++) { rows.push({ nm: 'fake', mac: FAKE_MACS[i], port: FLOOD.port, fake: true }); if (rows.length > FLOOD.cap) rows.shift(); }
  return { rows, sent, full: rows.length >= FLOOD.cap && !ps, shut: ps && sent > FLOOD.maxPerPort };
}
// the frame PC 1 sends to PC 3 near the end of the loop: delivered to PC 3 alone if the switch knows where PC 3 is, else out of every port
export const FLOOD_FRAME = { at: 0.74, trip: 0.12 };
export const pc3Known = (t, ps) => macTable(t, ps).rows.some(r => r.nm === 'PC 3');
// the time (in the loop) the table first fills, and the fake frame that does it
export const FULL_AT = FLOOD.cap - FLOOD.legit.length;   // fake frames that fill it

// ---------- 3.1 DNS poisoning: a planted record sends the browser to a look-alike site ----------
export const DNS = { name: "bank.example", real: '198.51.100.10', fake: '203.0.113.66', ttl: 3600 };
export const DNS_PH = { look1: [0.04, 0.16], visit1: [0.16, 0.3], plant: [0.34, 0.46], look2: [0.5, 0.6], visit2: [0.6, 0.74], creds: [0.74, 0.86], fix: [0.9, 0.96] };
export const dnsAt = t => { const u = t / RUN.dns, ph = k => (u - DNS_PH[k][0]) / (DNS_PH[k][1] - DNS_PH[k][0]); return { u, ph, poisoned: u >= DNS_PH.plant[1] && u < DNS_PH.fix[0] + 0.03 }; };

// ---------- 3.1 smurf attack: one spoofed ICMP request to the broadcast address, a reply from every device ----------
export const SMURF = { net: '192.168.5.0/24', bcast: '192.168.5.255', victim: '198.51.100.40', hosts: 8, sent: 3, gap: 4.2, t0: 0.6 };
export const SMURF_REPLIES = SMURF.hosts * SMURF.sent;
export const smurfAt = t => {
  const k = Math.min(SMURF.sent - 1, Math.max(0, Math.floor((t - SMURF.t0) / SMURF.gap))), w = (t - SMURF.t0 - k * SMURF.gap) / SMURF.gap;
  const done = t < SMURF.t0 ? 0 : k + (w > 0.75 ? 1 : 0);
  return { k, w: t < SMURF.t0 ? -1 : w, replies: done * SMURF.hosts, fade: gb(t / RUN.smurf, 0, 0.03, 0.95, 0.99) };
};

// ---------- 3.1 risk: the CED's three examples, on plinths as high as their risk ----------
// [level, the example, plinth height, the device on top, why]
export const RISKS = [
  ["Alto", "una sola red interna sin segmentar, accesible por Wi-Fi con cifrado débil, con el servidor de la aplicación web propietaria en ella", 3, 'server', "fácil de explotar, impacto significativo"],
  ["Moderado", "el cortafuegos externo no está configurado para bloquear el tráfico ICMP externo", 2, 'firewall', "da información sobre la red"],
  ["Bajo", "los puntos de acceso difunden tramas beacon con el SSID y los protocolos de cifrado", 1, 'wap', "difícil de explotar, impacto mínimo"],
];
export const riskAt = t => { const per = RUN.risk / RISKS.length; return { k: Math.min(RISKS.length - 1, Math.floor(t / per)), w: frac(t / per) }; };

// ---------- 3.1 and 3.2 wireless: a building, its access point, an outsider, an open port ----------
export const WIFI = { ssid: 'Harbor-Staff', enc: 'WPA2', strong: 'WPA3', reach: 7.6, cut: 3.2, wall: 5, beacon: 3, ap: [1.5, -1], out: [7.2, 1.5], jack: [-5, 2], inside: [-1.6, 1.4] };
// the figure's room is 2·wall across (walls at ±wall); the access point's reach before (reach) and after (cut) its power is turned down
export const WIFI_DOUT = Math.hypot(WIFI.out[0] - WIFI.ap[0], WIFI.out[1] - WIFI.ap[1]);
export const WIFI_WALL = Math.min(WIFI.wall - WIFI.ap[0], WIFI.wall + WIFI.ap[0], WIFI.wall - WIFI.ap[1], WIFI.wall + WIFI.ap[1]);   // the nearest wall
export const wifiReach = secure => WIFI.reach + (WIFI.cut - WIFI.reach) * secure;
export const hearsOutside = secure => WIFI_DOUT <= wifiReach(secure);
export const wifiAt = t => { const u = t / RUN.wifi; return { u, ring: frac(u * WIFI.beacon) }; };

// ---------- 3.2 a VPN and split tunneling ----------
export const VPN = { office: '10.8.0.1', every: 1.1 };
export const vpnAt = t => { const u = t / RUN.vpn; return { u, split: gb(u, 0.48, 0.54, 0.94, 0.99) }; };

// ---------- 3.3 segmentation: one flat network, and the same devices in two segments ----------
export const SEG = { n: 8, per: 4, start: 0, step: 1.1, t0: 1.2 };
// devices 0..7; segmented, 0..3 are one subnet (10.0.1.0/24) and 4..7 the other (10.0.2.0/24)
export const segOf = i => Math.floor(i / SEG.per);
export const exposed = seg => (seg ? SEG.per : SEG.n);
// infection spreads one device per step from device 0, within what it can reach
export const infectedAt = (t, seg) => (t / RUN.seg > 0.9 ? 0 : Math.min(exposed(seg), Math.max(0, Math.floor((t - SEG.t0) / SEG.step) + 1)));
export const SUBNETS = ['10.0.1.0/24', '10.0.2.0/24'];

// ---------- 3.4 three kinds of firewall, the same three packets ----------
export const FW_TYPES = [['stateless', "solo encabezados"], ['stateful', "encabezados y estado de la conexión"], ['NGFW', "encabezados, estado y contenido"]];
// each packet: is its header allowed by the rules, is it part of a connection in the state table, is its content clean
export const FW_PKS = [
  { name: "respuesta a una página que pidió la laptop", header: true, state: true, clean: true },
  { name: "“respuesta” falsificada que nadie pidió", header: true, state: false, clean: true },
  { name: "exploit dentro de una sesión HTTPS permitida", header: true, state: true, clean: false },
];
export const fwPass = (type, p) => p.header && (type < 1 || p.state) && (type < 2 || p.clean);
export const fwAt = t => { const per = RUN.fw / FW_PKS.length, k = Math.min(FW_PKS.length - 1, Math.floor(t / per)), w = (t - k * per) / per; return { k, w, x: ss(0.06, 0.8, w), fade: gb(w, 0, 0.05, 0.88, 0.97) }; };
export const FW_GATE = 0.45;   // where along the lane the firewall stands (fraction)

// ---------- 3.4 an ACL, first match wins (hypothetical firewall for a web server at 192.0.2.10) ----------
export const ACL = [
  { act: 'DENY', proto: 'ALL', port: 'ALL', from: '203.0.113.0/24' },
  { act: 'ALLOW', proto: 'TCP', port: 443, from: 'ALL' },
  { act: 'ALLOW', proto: 'TCP', port: 22, from: '198.51.100.0/24' },
  { act: 'DENY', proto: 'TCP', port: 22, from: 'ALL' },
  { act: 'ALLOW', proto: 'TCP', port: 80, from: 'ALL' },
  { act: 'DENY', proto: 'ALL', port: 'ALL', from: 'ALL' },
];
export const ACL_PK = [
  { proto: 'TCP', port: 443, from: '198.51.100.7' },
  { proto: 'TCP', port: 443, from: '203.0.113.5' },
  { proto: 'TCP', port: 22, from: '198.51.100.40' },
  { proto: 'TCP', port: 3389, from: '192.168.4.12' },
];
export const ACL_HIT = ACL_PK.map(p => firstMatch(ACL, p));
export const ACL_STEP = 0.55, ACL_IN = 0.9;
export const aclAt = t => {
  const per = RUN.acl / ACL_PK.length, k = Math.min(ACL_PK.length - 1, Math.floor(t / per)), w = t - k * per, hit = ACL_HIT[k];
  const row = Math.min(hit, Math.floor((w - ACL_IN) / ACL_STEP)), at = ACL_IN + (hit + 1) * ACL_STEP;   // the row being checked; when the match is found
  return { k, w, per, hit, row: w < ACL_IN ? -1 : row, found: w >= at, out: Math.min(1, Math.max(0, (w - at - 0.2) / 1.6)), at, fade: gb(w / per, 0, 0.05, 0.9, 0.98) };
};

// ---------- 3.4 rule order: the CED's pair of rules, and the same two rules reversed ----------
export const ORDER = [
  [{ act: 'ALLOW', proto: 'TCP', port: 22, from: 'ALL' }, { act: 'DENY', proto: 'TCP', port: 'ALL', from: 'ALL' }],
];
ORDER.push([ORDER[0][1], ORDER[0][0]]);
export const ORDER_PK = [{ proto: 'TCP', port: 22, from: '198.51.100.9' }, { proto: 'TCP', port: 80, from: '198.51.100.9' }];
export const orderAt = t => { const per = RUN.order / ORDER_PK.length, k = Math.min(ORDER_PK.length - 1, Math.floor(t / per)), w = (t - k * per) / per; return { k, w, x: ss(0.06, 0.4, w), out: ss(0.5, 0.8, w), fade: gb(w, 0, 0.05, 0.9, 0.98) }; };

// ---------- 3.5 NIDS, NIPS and a SIEM ----------
export const IDS = { pks: 6, bad: 3, gap: 2.4, trip: 2.0, t0: 0.6 };
export const idsAt = t => Array.from({ length: IDS.pks }, (_, i) => (t - IDS.t0 - i * IDS.gap) / IDS.trip);
export const IDS_GATE = 0.5;
export const LOG_SOURCES = ['firewall', 'NIDS', "servidor web", 'switch'];

// ---------- 3.5 an AI model's scores and the alert threshold (hypothetical: 30 events, 6 of them attacks) ----------
export const AI = {
  benign: [3, 6, 8, 11, 12, 15, 17, 19, 22, 24, 26, 28, 31, 33, 36, 38, 41, 44, 47, 52, 55, 58, 63, 71],
  bad: [49, 66, 74, 83, 91, 96],
  lo: 30, hi: 90,
};
export const aiThreshold = t => sweep(t / RUN.ai, AI.lo, AI.hi);
export const aiCounts = th => ({ alerts: [...AI.benign, ...AI.bad].filter(x => x >= th).length, falseAlerts: AI.benign.filter(x => x >= th).length, missed: AI.bad.filter(x => x < th).length, caught: AI.bad.filter(x => x >= th).length });

// ---------- 3.5 signature-based and anomaly-based detection ----------
// signature: packets checked against known signatures; the novel one passes
export const SIG = { db: ["firma 1041", "firma 2210", "firma 3307"], pks: [[null, 'normal'], ["firma 2210", "ataque conocido"], [null, 'normal'], ['new', "ataque nuevo"]], gap: 4.5 };
export const sigAt = t => { const k = Math.min(SIG.pks.length - 1, Math.floor(t / SIG.gap)), w = (t - k * SIG.gap) / SIG.gap; return { k, w }; };
// anomaly: traffic each hour against a baseline recorded on clean days, with a tolerance band (hypothetical)
export const ANOM = { base: [42, 40, 44, 41, 43, 45, 42, 40, 41, 44, 43, 42], tol: 0.25, today: [41, 43, 40, 44, 42, 78, 43, 41, 64, 42, 44, 43] };
export const ANOM_OUT = ANOM.today.map((v, i) => Math.abs(v - ANOM.base[i]) > ANOM.base[i] * ANOM.tol);
export const anomAt = t => Math.min(ANOM.today.length, Math.floor(t / RUN.sig * (ANOM.today.length + 2)));

// ---------- 3.5 reading a log: the network indicators ----------
export const LOG = [
  ['09:12:01', "ALLOW TCP 198.51.100.7:51544 -> 192.0.2.10:443"],
  ['09:12:03', "DENY  TCP 203.0.113.5:40001 -> 192.0.2.10:21"],
  ['09:12:03', "DENY  TCP 203.0.113.5:40002 -> 192.0.2.10:22"],
  ['09:12:03', "DENY  TCP 203.0.113.5:40003 -> 192.0.2.10:23"],
  ['09:12:04', "DENY  TCP 203.0.113.5:40004 -> 192.0.2.10:25"],
  ['09:13:10', "ARP   192.168.1.66 is-at aa:bb:cc:00:00:66"],
  ['09:13:12', "ARP   192.168.1.20 is-at aa:bb:cc:00:00:66"],
  ['09:14:00', "ICMP  echo-request 198.51.100.40 -> 192.168.5.255"],
  ['09:14:00', "ICMP  echo-request 198.51.100.40 -> 192.168.5.255"],
  ['09:15:30', "ALLOW TCP 10.0.2.31:50112 -> 198.51.100.200:53 (HTTP)"],
];
// the indicators the loop lights in turn: [lines, what they show]
export const IOC = [[[1, 2, 3, 4], "un escaneo no autorizado: un mismo origen prueba puerto tras puerto en segundos"], [[5, 6], "envenenamiento ARP: dos direcciones IP reclaman una misma dirección MAC"],
  [[7, 8], "un ataque smurf: solicitudes ICMP a la dirección de difusión, desde la dirección de la víctima"], [[9], "puerto y aplicación que no coinciden: tráfico web en el puerto DNS"]];
export const logAt = t => { const per = RUN.log / IOC.length, k = Math.min(IOC.length - 1, Math.floor(t / per)), w = (t - k * per) / per; return { k, on: gb(w, 0.05, 0.2, 0.85, 0.98) }; };
export const SCAN_PORTS = IOC[0][0].map(i => +LOG[i][1].split(':').pop());
