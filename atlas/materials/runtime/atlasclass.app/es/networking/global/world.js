// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Networks stand on the
// table: paper devices (computers, routers, switches, servers) joined by ink links, with packets as small blocks moving
// along them; CLI sessions, logs and tables are mono text on standing boards.
// Color code: red is what the page is about (the request going out, the broken part of the triad, the lost payments,
// the PDU's data, the fault, the working directory, the chosen route, malicious traffic, the zero hextets); blue the
// second quantity (answers and acknowledgments, headers, the route after a change, the backup path, the tunnel).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, cia: 40, outage: 80, address: 120, proto: 160, osi: 200, trouble: 240, cli: 280, sftp: 320, nat: 360, rtable: 400, trace: 440, threat: 480, ids: 520, vlan: 560, ipv6: 600, redund: 640 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const LIFT = 0.14;                                       // links run just above the table; packets ride higher
const MAT = { red: shadeMat('red'), blue: shadeMat('blue'), paper: shadeMat('paper'), dark: shadeMat('dark'), base: shadeMat('base'), ink: shadeMat('ink') };
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };

// a computing device standing on the table at pos (its foot): laptop, tablet, phone, server, router, switch, sensor,
// antenna (a mobile or satellite link), printer, console
function device(parent, kind, pos, name, pal = 'paper') {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'tablet') P(box(0.74, 1.0, 0.07, 0.04), { pos: [0, 0.52, 0], rot: [-0.25, 0, 0] });
  else if (kind === 'phone') P(box(0.44, 0.8, 0.07, 0.04), { pos: [0, 0.42, 0], rot: [-0.2, 0, 0] });
  else if (kind === 'server') { P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else if (kind === 'switch') { P(box(1.7, 0.3, 0.9, 0.03), { pos: [0, 0.15, 0] }); for (let i = 0; i < 6; i++) P(box(0.16, 0.1, 0.02, 0.01), { pal: 'dark', pos: [-0.6 + 0.24 * i, 0.16, 0.46] }); }
  else if (kind === 'sensor') { P(cyl(0.28, 0.08, 28), { pos: [0, 0.04, 0] }); P(cyl(0.04, 0.5, 10), { pos: [0, 0.32, 0] }); P(new THREE.SphereGeometry(0.22, 20, 14), { pos: [0, 0.7, 0] }); }
  else if (kind === 'antenna') { P(cyl(0.3, 0.1, 24), { pos: [0, 0.05, 0] }); P(cyl(0.05, 1.3, 10), { pos: [0, 0.7, 0] }); P(cyl(0.42, 0.06, 28), { pos: [0, 1.3, 0.08], rot: [1.1, 0, 0] }); }
  else if (kind === 'printer') { P(box(0.9, 0.5, 0.7, 0.04), { pos: [0, 0.25, 0] }); P(box(0.6, 0.04, 0.3, 0.01), { pal: 'board', pos: [0, 0.52, -0.1] }); }
  else if (kind === 'console') { P(box(1.0, 0.22, 0.7, 0.05), { pos: [0, 0.11, 0] }); P(box(0.4, 0.03, 0.02, 0.01), { pal: 'dark', pos: [0, 0.13, 0.36] }); }
  else { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); }
  g.userData.top = { laptop: 0.9, tablet: 1.15, phone: 0.9, server: 1.5, switch: 0.4, sensor: 1.0, antenna: 1.6, printer: 0.6, console: 0.3, router: 0.75 }[kind] || 0.8;
  return g;
}
// a network on the table: G.at [x, y] → world (ox + kx, 0, oz − ky). Links are ink rods, devices from G.kind (else routers)
function network(parent, G, ox, { k = 1, oz = 0, name = id => `Enrutador ${id}`, pal = 'dark' } = {}) {
  const at = (id, h = 0) => V(ox + G.at[id][0] * k, h, oz - G.at[id][1] * k);
  const links = {}, nodes = {};
  for (const [a, b] of G.links) { const m = rod(parent, { r: 0.045, pal, tone: 'mid', name: `Enlace ${a}–${b}` }); setRod(m, at(a, LIFT), at(b, LIFT)); links[M.ekey(a, b)] = m; m.userData.ends = [a, b]; }
  for (const id in G.at) nodes[id] = device(parent, (G.kind && G.kind[id]) || 'router', at(id), name(id));
  return { at, links, nodes };
}
// a packet: a small block that update() moves
function packet(parent, name, pal = 'red', [w, h, d] = [0.62, 0.42, 0.34]) {
  const m = part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name }); m.userData.home = null; return m;
}
// the links a packet has crossed, lit behind it as it goes
function trail(parent, n, pal = 'red', name = "Ruta tomada") {
  const rs = Array.from({ length: n }, () => rod(parent, { r: 0.085, pal, tone: 'hi', name }));
  return (net, G, p, d, full = false) => {
    const q = p ? M.along(G, p, d) : null;
    rs.forEach((m, i) => {
      if (!p || i >= p.length - 1 || (!full && i > q.hop)) { m.visible = false; return; }
      const a = net.at(p[i], LIFT), b = net.at(p[i + 1], LIFT);
      setRod(m, a, full || i < q.hop ? b : a.clone().lerp(b, q.t));
    });
  };
}
const onPath = (net, G, p, d, h = 0.5) => { const q = M.along(G, p, d), a = net.at(p[q.hop]), b = net.at(p[q.hop + 1] || p[q.hop]); return V(a.x + (b.x - a.x) * q.t, h, a.z + (b.z - a.z) * q.t); };
// a standing board for text (a terminal, a log, a table): w × h, its centre at c
const board = (g, c, w, h, name) => part(g, box(w, h, 0.08, 0.02), { pal: 'board', tone: 'faint', name, pos: c.toArray() });
// up to n rows of mono text going down from `at` (left edge of the first row); rows() gives each row's html (or null)
const rowsAt = (n, at, lh, rows, cls = 'code') => Array.from({ length: n }, (_, i) => ({ cls, html: '', at: () => rows()[i] != null ? V(at.x, at.y - i * lh, at.z) : null, text: () => rows()[i] ?? '' }));
// an ✕ of two bars over something that has failed
const crossOf = (g, name) => { const c = [0, 1].map(i => { const m = part(g, box(1.0, 0.16, 0.16, 0.03), { pal: 'red', tone: 'hi', name }); m.userData.home = null; return m; }); return (p, s) => c.forEach((m, i) => { m.visible = s > 0.01; m.position.copy(p); m.rotation.set(0, 0, Math.PI / 4 + i * Math.PI / 2); m.scale.setScalar(Math.max(s, 0.01)); }); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a card payment leaves the store, crosses ISP routers and the approval comes back ----------
  {
    const G = M.NET0, ox = ST.open, k = 0.8;
    const ng = asm('net0', root, { title: "La tienda e internet", sub: "su red, unida mediante una puerta de enlace a enrutadores de ISP" });
    const net = network(ng, G, ox, { k, name: id => ({ P1: "Terminal de caja", P2: "Terminal de caja", S: "Servidor de inventario", G: "Enrutador de la puerta de enlace", X: "Servidor de pagos" })[id] || "enrutador del ISP" });
    part(ng, cyl(3.3, 0.05, 48), { pal: 'base', tone: 'faint', name: "La red de la tienda", pos: [ox - 6.5 * k, 0.01, -0.8 * k], mat: shadeMat('base', { opacity: 0.7 }) });
    const pg = asm('pay0', root, { title: "Un pago con tarjeta", sub: "sale hacia el servidor de pagos, y la respuesta regresa" });
    const back = [...M.ROUTE0].reverse(), tr = trail(pg, 5), tb = trail(pg, 5, 'blue', "La ruta de la aprobación");
    const pk = packet(pg, "Solicitud de pago"), ans = packet(pg, "Aprobación", 'blue');
    let st = M.openAt(0);
    labels.push(mark("la red de la tienda", () => net.at('P1').add(V(0.6, 0, 2.6))), mark("internet: enrutadores de ISP", () => net.at('I1', 1.6).add(V(1.4, 0, 0))),
      mark("servidor de pagos", () => net.at('X', 2.0)), mark('gateway', () => net.at('G').add(V(0, -0.3, 1.2))),
      live(() => pk.visible ? pk.position.clone().add(V(0, 0.55, 0)) : null, () => "solicitud de pago", "vec red"),
      live(() => ans.visible ? ans.position.clone().add(V(0, 0.55, 0)) : null, () => 'approved', "vec blue"));
    const L = M.pathLen(G, M.ROUTE0);
    ups.push(s => {
      st = M.openAt(M.T(s, 'open'));
      tr(net, G, st.out > 0 ? M.ROUTE0 : null, st.out); tb(net, G, st.back > 0 ? back : null, st.back);
      pk.visible = st.out > 0 && st.out < L - 1e-3; if (pk.visible) pk.position.copy(onPath(net, G, M.ROUTE0, st.out));
      ans.visible = st.back > 0 && st.back < L - 1e-3; if (ans.visible) ans.position.copy(onPath(net, G, back, st.back));
    });
  }

  // ---------- 4.1 the CIA triad: three pillars under secure, reliable communication; each fails, then all ----------
  {
    const ox = ST.cia, xs = [-3.4, 0, 3.4], H = 3.2, keys = ['conf', 'integ', 'avail'];
    const pil = M.CIA.map((c, i) => {
      const g = asm(keys[i], root, { title: c.name, sub: c.means });
      part(g, box(2.2, 0.3, 2.2, 0.03), { pal: 'base', tone: 'lo', name: c.name, pos: [ox + xs[i], 0.15, 0] });
      const m = part(g, cyl(0.8, 1, 40), { pal: 'paper', tone: 'mid', name: c.name }); m.userData.home = null;
      return m;
    });
    const rg = asm('triad', root, { title: "La tríada CIA", sub: "la base de la comunicación de red segura y confiable" });
    const roof = part(rg, box(10.2, 0.5, 2.8, 0.04), { pal: 'paper', tone: 'mid', name: "Comunicación de red segura y confiable" }); roof.userData.home = null;
    let st = M.ciaAt(0);
    const h = i => H * (1 - 0.28 * st.broken[i]);
    labels.push(...M.CIA.map((c, i) => mark(c.k, () => V(ox + xs[i], 0.3 + h(i) / 2, 0.95), 'board')),
      ...M.CIA.map((c, i) => mark(c.name.toLowerCase(), () => V(ox + xs[i], -0.1, 1.6))),
      mark("comunicación segura y confiable", () => V(ox, 0.3 + H + 1.0, 0.4), 'board'),
      live(() => st.on > 0.5 ? V(ox, 0.3 + H + 1.9, 0.4) : null, () => st.k === 3 ? "las tres a la vez: el mayor impacto" : `${M.CIA[st.k].name.toLowerCase()} broken: ${M.CIA[st.k].signs[0]}`, "vec red"));
    ups.push(s => {
      st = M.ciaAt(M.T(s, 'cia'));
      pil.forEach((m, i) => { m.scale.set(1, h(i), 1); m.position.set(ox + xs[i], 0.3 + h(i) / 2, 0); m.material = st.broken[i] > 0.5 ? MAT.red : MAT.paper; });
      const hl = h(0), hr = h(2), top = Math.max(hl, h(1), hr);
      roof.rotation.set(0, 0, Math.atan2(hr - hl, xs[2] - xs[0]) * 0.6);
      roof.position.set(ox, 0.3 + (hl + hr) / 2 * 0.5 + top * 0.5 + 0.25, 0);
    });
  }

  // ---------- 4.1 unreliable connectivity: the same two-hour outage at the peak and in a quiet hour ----------
  {
    const ox = ST.outage, Hs = M.HOURS, ux = 0.66, uy = 0.028, h0 = Hs.from, h1 = h0 + Hs.tx.length;
    const B = graphBoard(root, { at: [ox - 4.3 - h0 * ux, -1.8, 0], x: [h0, h1], y: [0, 160], unit: [ux, uy], grid: [1, 20], ticks: [2, 40] });
    const bg = asm('txbars', root, { title: "Los pagos con tarjeta de un sábado", sub: "pagos por hora en una tienda hipotética" });
    const bars = Hs.tx.map((n, i) => { const m = part(bg, unitBox, { pal: 'base', tone: 'mid', name: `${M.clock(h0 + i)}–${M.clock(h0 + i + 1)}: ${n} pagos` }); m.scale.set(ux * 0.78, n * uy, 0.3); m.position.copy(B.P(h0 + i + 0.5, n / 2, 0.15)); return m; });
    const wg = asm('outwin', root, { title: "Una interrupción de dos horas", sub: "todos los pagos de ese lapso se pierden" });
    const win = part(wg, unitBox, { pal: 'red', tone: 'lo', name: "La interrupción", mat: shadeMat('red', { opacity: 0.14 }) }); win.userData.home = null;
    let st = M.outageAt(0);
    labels.push(...B.tickLabels({ xName: 'hour', yName: "pagos por hora" }),
      live(() => st.on > 0.3 ? B.P(h0 + 3, 185, 0.2) : null, () => `interrupción ${M.clock(st.start)}–${M.clock(st.start + M.OUT.len)}${st.k ? ", horas tranquilas" : ", horas pico"}: ${M.missed(st.start)} pagos perdidos`, "vec red"));
    ups.push(s => {
      st = M.outageAt(M.T(s, 'outage'));
      bars.forEach((m, i) => { const hr = h0 + i; m.material = st.on > 0.5 && hr >= st.start && hr < st.start + M.OUT.len ? MAT.red : MAT.base; });
      win.visible = st.on > 0.01; win.scale.set(M.OUT.len * ux, 160 * uy * st.on, 0.05); win.position.copy(B.P(st.start + M.OUT.len / 2, 80 * st.on, 0.02));
    });
  }

  // ---------- 4.2 protocols that identify devices: DHCP gives an address, DNS a name's address, ARP a MAC ----------
  {
    const G = { at: { L: [-6, -1.2], L2: [-6.4, 2.4], L3: [-3.4, 3.4], G: [-2, 0.4], I: [2.2, 0.8], D: [6, 0.6] }, links: [['L', 'G'], ['L2', 'G'], ['L3', 'G'], ['G', 'I'], ['I', 'D']], kind: { L: 'laptop', L2: 'laptop', L3: 'phone', D: 'server' } };
    const ox = ST.address, k = 0.85;
    const ng = asm('lan1', root, { title: "Una red local e internet", sub: "una laptop que se une, su puerta de enlace y un servidor DNS" });
    const net = network(ng, G, ox, { k, name: id => ({ L: "Laptop", L2: "Laptop", L3: "Teléfono", G: "Enrutador de la puerta de enlace (y servidor DHCP)", I: "enrutador del ISP", D: "servidor DNS" })[id] });
    const ag = asm('asks', root, { title: "Mensajes del protocolo", sub: "una pregunta (en rojo) y su respuesta (en azul)" });
    const asks = [0, 1, 2].map(() => packet(ag, "Pregunta")), ans = packet(ag, "Respuesta", 'blue');
    // each step's question paths and the answer's path
    const STEPS = [[[['L', 'G']], ['G', 'L']], [[['L', 'G', 'I', 'D']], ['D', 'I', 'G', 'L']], [[['L', 'G'], ['L', 'G', 'L2'], ['L', 'G', 'L3']], ['G', 'L']]];
    const ASK = ["DHCP: ¿una dirección, por favor?", `DNS: ¿dónde está ${M.DNS.name}?`, `ARP: ¿quién tiene ${M.DHCP.gw}?`];
    const ANS = [`DHCP: usa ${M.DHCP.ip}`, `DNS: ${M.DNS.ip}`, `ARP: ${M.MAC.gw}`];
    const cg = asm('card', root, { title: "Lo que sabe la laptop", sub: "completado por DHCP, DNS y ARP" });
    const c0 = V(ox - 7.4, 4.6, -5.4);
    board(cg, c0.clone().add(V(2.2, -0.9, -0.06)), 5.6, 2.6, "Lo que sabe la laptop");
    let st = M.addressAt(0);
    const known = j => j < st.k || (j === st.k && st.ans > 0.95);
    const rows = () => [`IP address   ${known(0) ? M.DHCP.ip : '—'}`, `subnet mask  ${known(0) ? M.DHCP.mask : '—'}`, `gateway      ${known(0) ? M.DHCP.gw : '—'}`, `DNS server   ${known(0) ? M.DHCP.dns : '—'}`, `${M.DNS.name.padEnd(12)} ${known(1) ? M.DNS.ip : '—'}`, `gateway MAC  ${known(2) ? M.MAC.gw : '—'}`];
    labels.push(...rowsAt(6, c0, 0.36, rows), mark("MAC propia " + M.MAC.laptop, () => net.at('L').add(V(0, -0.4, 1.3)), 'tick'),
      ...Object.entries({ L: 'laptop', G: "puerta de enlace · DHCP", I: "enrutador del ISP", D: "servidor DNS" }).map(([id, nm]) => mark(nm, () => net.at(id, (net.nodes[id].userData.top || 1) + 0.4))),
      ...asks.map((m, i) => live(() => m.visible && i === 0 ? m.position.clone().add(V(0, 0.6, 0)) : null, () => ASK[st.k], "vec red")),
      live(() => ans.visible ? ans.position.clone().add(V(0, 0.6, 0)) : null, () => ANS[st.k], "vec blue"));
    ups.push(s => {
      st = M.addressAt(M.T(s, 'address'));
      const [qs, a] = STEPS[st.k];
      asks.forEach((m, i) => { const p = qs[i]; m.visible = !!p && st.ask > 0 && st.ask < 1 && st.fade > 0.5; if (m.visible) m.position.copy(onPath(net, G, p, st.ask * M.pathLen(G, p))); });
      ans.visible = st.ans > 0 && st.ans < 1; if (ans.visible) ans.position.copy(onPath(net, G, a, st.ans * M.pathLen(G, a)));
    });
  }

  // ---------- 4.2 protocols that package and verify: TCP acknowledges and resends; UDP just sends ----------
  {
    const U = M.TU, ox = ST.proto, xa = ox - 5, xb = ox + 4, zs = [-1.9, 2.1], n = U.n;
    const lg = asm('lanes2', root, { title: "Emisor y receptor", sub: "los mismos cinco datos, dos veces" });
    zs.forEach(z => {
      device(lg, 'laptop', V(xa - 0.9, 0, z), "Emisor"); device(lg, 'server', V(xb + 0.9, 0, z - 0.6), "Receptor");
      setRod(rod(lg, { r: 0.045, pal: 'dark', tone: 'mid', name: "Vínculo" }), V(xa - 0.3, LIFT, z), V(xb + 0.3, LIFT, z));
    });
    const tg = asm('tcp', root, { title: "TCP", sub: "orientado a la conexión: con acuse de recibo, y se reenvía si falta" });
    const ug = asm('udp', root, { title: "UDP", sub: "sin conexión: más rápido, no se reenvía nada" });
    const pk = [0, 1].map(j => Array.from({ length: n }, (_, i) => packet(j ? ug : tg, `${j ? "datagrama UDP" : "segmento TCP"} ${i + 1}`)));
    const acks = Array.from({ length: n + 1 }, (_, i) => packet(tg, "Acuse de recibo", 'blue', [0.4, 0.28, 0.28]));
    const re = packet(tg, `segmento TCP ${U.lost + 1}, reenviado`);
    let t = 0;
    const fly = (t0, x0, x1, z, h = 0.5) => { const f = (t - t0) / U.trip; return f >= 0 && f <= 1 ? V(x0 + (x1 - x0) * f, h, z) : null; };
    const got = j => Array.from({ length: n }, (_, i) => i !== U.lost && t >= M.TU_SENT[i] + U.trip).filter(Boolean).length + (j === 0 && t >= M.TCP_DONE ? 1 : 0);
    labels.push(mark('TCP', () => V(xa - 0.9, 1.5, zs[0]), 'board'), mark('UDP', () => V(xa - 0.9, 1.5, zs[1]), 'board'),
      ...[0, 1].flatMap(j => pk[j].map((m, i) => live(() => m.visible ? m.position.clone().add(V(0, 0.48, 0)) : null, () => `${i + 1}`, 'val'))),
      live(() => re.visible ? re.position.clone().add(V(0, 0.48, 0)) : null, () => `${U.lost + 1}`, 'val'),
      ...[0, 1].map(j => live(() => V(xb + 2.4, 1.6, zs[j] - 0.6), () => `recibidos ${got(j)} de ${n}`, j ? "vec grey" : "vec red")),
      live(() => t > M.TU_SENT[U.lost] + U.trip * U.lostAt && t < M.TU_SENT[U.lost] + U.trip * U.lostAt + 1.6 ? V(xa + (xb - xa) * U.lostAt, 1.3, 0.1) : null, () => "perdida en ambos", "vec grey"),
      live(() => t > M.TU_SENT[U.lost] + U.timeout - 0.2 && t < M.TCP_RESEND + 0.8 ? V(xa, 1.3, zs[0] - 0.9) : null, () => `sin acuse de recibo de ${U.lost + 1}: reenviar`, "vec blue"));
    ups.push(s => {
      t = M.T(s, 'proto');
      [0, 1].forEach(j => pk[j].forEach((m, i) => {
        let p = fly(M.TU_SENT[i], xa, xb, zs[j]);
        if (p && i === U.lost && (t - M.TU_SENT[i]) / U.trip > U.lostAt) { const g = (t - M.TU_SENT[i]) / U.trip - U.lostAt; p = g < 0.3 ? V(xa + (xb - xa) * U.lostAt, 0.5 - g * 2, zs[j]) : null; }
        m.visible = !!p; if (p) m.position.copy(p);
      }));
      // one acknowledgment back for each segment that arrives (and for the resent one)
      const arrivals = [...M.TU_SENT.map((s0, i) => i === U.lost ? null : s0 + U.trip), M.TCP_DONE];
      acks.forEach((m, i) => { const a = arrivals[i], p = a === null ? null : fly(a, xb, xa, zs[0] - 0.55, 0.4); m.visible = !!p; if (p) m.position.copy(p); });
      const p = fly(M.TCP_RESEND, xa, xb, zs[0]); re.visible = !!p; if (p) re.position.copy(p);
    });
  }

  // ---------- 4.2 the OSI and TCP/IP models: data go down the stack, wrapped at each layer, and leave as bits ----------
  {
    const ox = ST.osi, xl = ox - 3.4, xr = ox + 2.8, dy = 0.62, y0 = 0.35;
    const yOf = n => y0 + (n - 1) * dy;
    const og = asm('osi', root, { title: "El modelo OSI", sub: "siete capas, por función" });
    const slabs = M.OSI.map(([n, nm]) => part(og, box(3.6, 0.5, 2.2, 0.03), { pal: 'paper', tone: 'mid', name: `Capa ${n}: ${nm}`, pos: [xl, yOf(n), 0] }));
    const tg = asm('tcpip', root, { title: "El modelo TCP/IP", sub: "cuatro capas, que corresponden a las siete de OSI" });
    M.TCPIP.forEach(([nm, ns]) => { const a = yOf(ns[0]), b = yOf(ns[ns.length - 1]); part(tg, box(3.2, b - a + 0.5, 2.2, 0.03), { pal: 'base', tone: 'mid', name: `capa de ${nm}`, pos: [xr, (a + b) / 2, 0] }); });
    const pg = asm('pdu', root, { title: "La unidad de datos de protocolo", sub: "datos, envueltos con más información en cada capa" });
    const data = packet(pg, "Datos", 'red', [0.9, 0.36, 0.36]);
    const heads = [4, 3, 2].map(n => packet(pg, `Encabezado de la capa ${n}`, 'blue', [0.26, 0.36, 0.36])), trailer = packet(pg, "Cola de la trama", 'blue', [0.18, 0.36, 0.36]);
    const bits = Array.from({ length: 16 }, (_, i) => packet(pg, "Cincel", [1, 0, 1, 1, 0, 0, 1, 0][i % 8] ? 'ink' : 'paper', [0.14, 0.14, 0.14]));
    const hi = shadeMat('blue', { opacity: 0.35 });
    let st = M.osiAt(0);
    const px = xl, pz = 1.55;
    labels.push(...M.OSI.map(([n, nm]) => mark(`${n} · ${nm}`, () => V(xl - 3.0, yOf(n), 0))),
      ...M.TCPIP.map(([nm, ns]) => mark(nm, () => V(xr + 2.9, (yOf(ns[0]) + yOf(ns[ns.length - 1])) / 2, 0))),
      mark('OSI', () => V(xl, yOf(7) + 0.75, 0), 'board'), mark('TCP/IP', () => V(xr, yOf(7) + 0.75, 0), 'board'),
      live(() => st.fade > 0.5 ? V(px + 2.2, yOf(st.y) + 0.05, pz) : null, () => `${M.OSI[st.layer - 1][2]}`, "vec red"));
    ups.push(s => {
      st = M.osiAt(M.T(s, 'osi'));
      const y = yOf(st.y), L = st.layer, f = st.fade;
      slabs.forEach((m, i) => { m.material = i + 1 === L && f > 0.5 ? hi : MAT.paper; });
      const show = [L <= 4, L <= 3, L <= 2], w = 1 - st.bits;
      let x = px + 0.45;
      data.position.set(px, y, pz); scaleIn(data, f * w);
      heads.forEach((m, i) => { const on = show[i] && w > 0.01; m.visible = on && f > 0.01; x = px - 0.45 - 0.14 - 0.28 * i; m.position.set(x, y, pz); m.scale.setScalar(Math.max(0.001, f * w)); });
      trailer.visible = show[2] && w > 0.01 && f > 0.01; trailer.position.set(px + 0.45 + 0.11, y, pz); trailer.scale.setScalar(Math.max(0.001, f * w));
      bits.forEach((m, i) => { m.visible = st.bits > 0.01 && f > 0.01; m.position.set(px - 1.6 + i * 0.2 + st.bits * 0, y, pz); m.scale.setScalar(Math.max(0.001, st.bits * f)); });
    });
  }

  // ---------- 4.2 troubleshooting by layers: three approaches, one fault (a firewall rule at the transport layer) ----------
  {
    const ox = ST.trouble, dy = 0.8;
    const yOf = i => 0.4 + i * dy;
    const sg = asm('tstack', root, { title: "Las capas que se revisan", sub: "lo que hay en cada capa" });
    M.TLAYERS.forEach(([nm, has], i) => part(sg, box(5.6, 0.6, 2.2, 0.03), { pal: i === M.FAULT ? 'base' : 'paper', tone: 'mid', name: `${nm}: ${has}`, pos: [ox, yOf(i), 0] }));
    part(sg, box(0.9, 0.5, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Muro de separación", pos: [ox + 2.2, yOf(M.FAULT), 1.25] });
    const cg = asm('checker', root, { title: "La revisión", sub: "una capa a la vez, en el orden del enfoque" });
    const ptr = part(cg, box(1.0, 0.5, 0.5, 0.08), { pal: 'red', tone: 'hi', name: "Revisando esta capa" }); ptr.userData.home = null;
    let st = M.troubleAt(0);
    labels.push(...M.TLAYERS.map(([nm, has], i) => mark(`<b>${nm}</b> · ${has}`, () => V(ox - 0.2, yOf(i), 1.2))),
      ...M.TLAYERS.map((_, i) => live(() => { const j = st.seen.indexOf(i); return j >= 0 && (j < st.i || (j === st.i && st.found)) && st.fade > 0.5 ? V(ox + 4.8, yOf(i), 0.6) : null; }, () => i === M.FAULT ? "✕ falla: una regla del firewall" : "✓ bien", i === M.FAULT ? "vec red" : "vec grey")),
      live(() => V(ox, yOf(4) + 1.1, 0), () => `${M.APPROACH[st.k][0]}: ${M.APPROACH[st.k][1]}`, 'board'));
    ups.push(s => {
      st = M.troubleAt(M.T(s, 'trouble'));
      ptr.position.set(ox - 3.5, yOf(st.seen[st.i]), 0.6); scaleIn(ptr, st.fade);
    });
  }

  // ---------- 4.3 the command line: a Linux file system and a session moving through it ----------
  {
    const ox = ST.cli, tx = ox - 4.6, ty = 1.0;
    const POS = { '/': [0, 3.2], '/etc': [-2.6, 2.0], '/home': [1.4, 2.0], '/home/user': [-0.6, 0.8], '/home/user1': [3.6, 0.8],
      '/home/user/.bashrc': [-2.8, -0.4], '/home/user/Desktop': [-0.6, -0.4], '/home/user/Documents': [1.6, -0.4], '/home/user1/.profile': [3.0, -1.6], '/home/user1/notes.txt': [4.8, -1.6] };
    const at = p => V(tx + POS[p][0], ty + POS[p][1], 0);
    const fg = asm('fs', root, { title: "El sistema de archivos", sub: "directorios anidados en el directorio raíz, /" });
    part(fg, box(10.6, 5.8, 0.08, 0.02), { pal: 'board', tone: 'faint', name: "El sistema de archivos", pos: [tx + 1.1, ty + 0.8, -0.2] });
    for (const p in POS) {
      const dir = M.isDir(p), hidden = p.split('/').pop().startsWith('.');
      part(fg, box(dir ? 1.8 : 1.6, 0.5, 0.2, 0.04), { pal: dir ? 'paper' : 'base', tone: hidden ? 'faint' : 'mid', name: dir ? `Directorio ${p}` : `Archivo ${p}${hidden ? ' (hidden)' : ''}`, pos: at(p).toArray(), mat: hidden ? shadeMat('base', { opacity: 0.5 }) : undefined });
      if (p !== '/') { const up = p.slice(0, p.lastIndexOf('/')) || '/'; setRod(rod(fg, { r: 0.025, pal: 'ink', tone: 'lo', name: "Contiene" }), at(up).add(V(0, -0.25, -0.05)), at(p).add(V(0, 0.25, -0.05))); }
    }
    const wg = asm('cwd', root, { title: "El directorio de trabajo", sub: "dónde está ahora la CLI" });
    const here = part(wg, box(2.1, 0.74, 0.1, 0.04), { pal: 'red', tone: 'hi', name: "El directorio de trabajo" }); here.userData.home = null;
    const kg = asm('term', root, { title: "La terminal", sub: "prompt, comando, salida" });
    const c0 = V(ox + 2.4, 3.5, 0.06);
    board(kg, V(ox + 5.6, 2.3, -0.02), 7.2, 3.4, "Una terminal de Linux");
    let st = M.cliAt(0);
    const rows = () => M.transcript(st.k, st.done).map(r => r.o != null ? esc(r.o) : `<span class="c">${esc(r.p)}</span> ${esc(r.now ? r.c.slice(0, Math.ceil(st.typed * r.c.length)) : r.c)}`);
    labels.push(...Object.keys(POS).map(p => mark(p === '/' ? '/' : p.split('/').pop(), () => at(p).add(V(0, 0, 0.16)), 'val')), ...rowsAt(7, c0, 0.4, rows),
      live(() => V(tx + 1.1, ty + 4.2, 0), () => { const s = M.SESSION[st.k], p = st.move > 0.5 ? s.after : s.before; return `directorio de trabajo ${p}`; }, 'board'));
    ups.push(s => {
      st = M.cliAt(M.T(s, 'cli'));
      const S = M.SESSION[st.k];
      here.position.copy(at(S.before).lerp(at(S.after), st.move)).add(V(0, 0, -0.1));
    });
  }

  // ---------- 4.3 SSH and SFTP: an encrypted session, then a file down (get) and a file up (put) ----------
  {
    const ox = ST.sftp, xa = ox - 5, xb = ox + 5, y = 0.75;
    const dg = asm('ends', root, { title: "Local y remoto", sub: `tu computadora, y ${M.SFTP.user}@${M.SFTP.host}` });
    device(dg, 'laptop', V(xa - 0.4, 0, 0.3), "Dispositivo local"); device(dg, 'server', V(xb + 0.4, 0, 0), `Host remoto ${M.SFTP.host}`);
    setRod(rod(dg, { r: 0.04, pal: 'dark', tone: 'mid', name: "Enlace de red" }), V(xa + 0.3, y, 0), V(xb - 0.3, y, 0));
    const ng = asm('tunnel', root, { title: "Una conexión SSH", sub: `todo lo de adentro va cifrado, puerto ${M.SFTP.port}` });
    const tube = part(ng, cyl(0.42, 1, 36), { pal: 'blue', tone: 'lo', name: "SSH: cifrado", mat: shadeMat('blue', { opacity: 0.22 }), rot: [0, 0, Math.PI / 2] }); tube.userData.home = null;
    const fg2 = asm('files', root, { title: "Archivos movidos con get y put", sub: "descargar con get, subir con put" });
    const fGet = packet(fg2, M.SFTP.get, 'red', [0.5, 0.36, 0.06]), fPut = packet(fg2, M.SFTP.put, 'red', [0.5, 0.36, 0.06]);
    const tg = asm('term2', root, { title: "La sesión SFTP", sub: "los comandos, escritos en la CLI local" });
    board(tg, V(ox, 3.6, -2.4), 9.6, 4.2, "La sesión SFTP");
    let st = M.sftpAt(0);
    const rows = () => M.SFTP_LINES.slice(0, st.lines).map(([who, l]) => who === 'you' ? `<span class="r">${esc(l)}</span>` : esc(l));
    labels.push(...rowsAt(M.SFTP_LINES.length, V(ox - 4.5, 5.45, -2.32), 0.34, rows),
      mark("dispositivo local", () => V(xa - 0.4, -0.2, 1.4)), mark(`host remoto ${M.SFTP.host}`, () => V(xb + 0.4, -0.2, 1.2)),
      live(() => st.tunnel > 0.5 ? V(ox, y + 0.8, 0) : null, () => `SSH: cifrado · puerto ${M.SFTP.port}`, "vec blue"),
      live(() => fGet.visible ? fGet.position.clone().add(V(0, 0.45, 0)) : null, () => `get ${M.SFTP.get}`, "vec red"),
      live(() => fPut.visible ? fPut.position.clone().add(V(0, 0.45, 0)) : null, () => `put ${M.SFTP.put}`, "vec red"));
    ups.push(s => {
      st = M.sftpAt(M.T(s, 'sftp'));
      const L = (xb - xa - 0.6) * st.tunnel;
      tube.visible = st.tunnel > 0.01 && st.fade > 0.01; tube.scale.set(1, Math.max(L, 0.001), 1); tube.position.set(xa + 0.3 + L / 2, y, 0);
      fGet.visible = st.get > 0 && st.get < 1; fGet.position.set(xb - 0.6 + (xa + 0.6 - xb + 0.6) * st.get, y, 0);
      fPut.visible = st.put > 0 && st.put < 1; fPut.position.set(xa + 0.6 + (xb - 0.6 - xa - 0.6) * st.put, y, 0);
    });
  }

  // ---------- 4.4 leaving the local network: to the gateway, through NAT, and the reply translated back ----------
  {
    const G = M.NET_NAT, ox = ST.nat, k = 0.85, N = M.NAT;
    const ng = asm('lan2', root, { title: "Una red doméstica e internet", sub: `direcciones privadas adentro, una dirección pública afuera` });
    const net = network(ng, G, ox, { k, name: id => ({ H: `Laptop ${N.priv}`, H2: `Laptop ${N.peer}`, H3: "Teléfono", G: "Puerta de enlace predeterminada (NAT)", W: `Servidor web ${N.server}` })[id] || "enrutador del ISP" });
    part(ng, cyl(3.0, 0.05, 48), { pal: 'base', tone: 'faint', name: "La red local 192.168.1.0/24", pos: [ox - 5.4 * k, 0.01, -1.1 * k], mat: shadeMat('base', { opacity: 0.7 }) });
    const pg = asm('natpk', root, { title: "Un paquete y su respuesta", sub: "la puerta de enlace reescribe la dirección" });
    const back = [...M.ROUTE_NAT].reverse(), pk = packet(pg, "Paquete saliente"), rp = packet(pg, "Respuesta", 'blue');
    const tr = trail(pg, 4), tb = trail(pg, 4, 'blue', "La ruta de la respuesta");
    const L = M.pathLen(G, M.ROUTE_NAT), dG = M.pathLen(G, M.ROUTE_NAT.slice(0, 2));
    let st = M.natAt(0);
    labels.push(mark(N.priv, () => net.at('H').add(V(1.0, -0.3, 1.0)), 'tick'), mark(N.peer, () => net.at('H2').add(V(0, -0.3, 1.2)), 'tick'),
      mark(`puerta de enlace: interna ${N.gw} · externa ${N.pub}`, () => net.at('G', 2.2).add(V(0.6, 0, -0.8))), mark(`servidor web ${N.server}`, () => net.at('W', 2.0)),
      mark("red local 192.168.1.0/24", () => net.at('H').add(V(0.4, -0.3, 2.4))),
      live(() => pk.visible ? pk.position.clone().add(V(0, 1.0, 0)) : null, () => `de ${st.out < dG ? N.priv : N.pub} a ${N.server}`, "vec red"),
      live(() => rp.visible ? rp.position.clone().add(V(0, 0.6, 0)) : null, () => `to ${st.back < L - dG ? N.pub : N.priv}`, "vec blue"));
    ups.push(s => {
      st = M.natAt(M.T(s, 'nat'));
      tr(net, G, st.out > 0 ? M.ROUTE_NAT : null, st.out); tb(net, G, st.back > 0 ? back : null, st.back);
      pk.visible = st.out > 0 && st.out < L - 1e-3; if (pk.visible) pk.position.copy(onPath(net, G, M.ROUTE_NAT, st.out));
      rp.visible = st.back > 0 && st.back < L - 1e-3; if (rp.visible) rp.position.copy(onPath(net, G, back, st.back));
    });
  }

  // ---------- 4.4 a routing table: the lower metric wins; congestion raises a metric and the route changes ----------
  {
    const G = M.NET_R, ox = ST.rtable, k = 0.8;
    const ng = asm('rnet', root, { title: "Enrutadores y métricas de los enlaces", sub: "el costo de cada enlace; menor es mejor" });
    const net = network(ng, G, ox, { k, name: id => id === 'D' ? `Red de destino ${M.DEST.net}` : `Enrutador ${id}` });
    const pg = asm('rpath', root, { title: "La ruta elegida", sub: "la métrica total más baja" });
    const tr = trail(pg, 4), tb = trail(pg, 4, 'blue', "La ruta tras la congestión"), pk = packet(pg, "Paquete");
    const tg = asm('rtab', root, { title: "La tabla de enrutamiento de R1", sub: "destino, máscara, siguiente salto, interfaz, métrica" });
    const c0 = V(ox - 6.4, 4.6, -3.6);
    board(tg, V(ox - 0.1, 4.0, -3.7), 14.6, 2.0, "La tabla de enrutamiento de R1");
    let st = M.rtableAt(0);
    const cost = () => st.jam ? M.COST_JAM : M.COST;
    const rows = () => {
      const best = (st.jam ? M.BEST_JAM : M.BEST).p[1];
      return ["destination  mask         next hop    interface  metric", ...['R2', 'R3'].map(nh => { const l = `${M.DEST.net.padEnd(12)} ${M.DEST.mask.padEnd(12)} ${M.HOP[nh][0].padEnd(11)} ${M.HOP[nh][1].padEnd(10)} ${M.metricVia(nh, cost())}`; return nh === best ? `<span class="r">${l}  ◂ lowest</span>` : l; })];
    };
    labels.push(...rowsAt(3, c0, 0.42, rows),
      ...G.links.filter(([a, b]) => b !== 'D').map(([a, b]) => live(() => net.at(a, 0.5).lerp(net.at(b, 0.5), 0.5).add(V(0, 0.35, 0)), () => `${cost()[M.ekey(a, b)]}`, M.ekey(a, b) === M.JAM.link && st.jam ? "val en rojo" : 'val')),
      ...['R1', 'R2', 'R3', 'R4', 'R5'].map(id => mark(id, () => net.at(id).add(V(0, -0.3, 1.0)), 'vec')),
      live(() => st.jam ? net.at('R3').lerp(net.at('R5'), 0.5).add(V(0, -0.3, 1.1)) : null, () => 'congestion', "vec red"),
      mark(`destino ${M.DEST.net}/${M.prefix(M.DEST.mask)}`, () => net.at('D', 2.0)));
    ups.push(s => {
      st = M.rtableAt(M.T(s, 'rtable'));
      const p = (st.jam ? M.BEST_JAM : M.BEST).p.concat('D'), L = M.pathLen(G, p), d = st.d * L;
      tr(net, G, st.jam ? null : p, d); tb(net, G, st.jam ? p : null, d);
      pk.material = st.jam ? MAT.blue : MAT.red;
      pk.visible = st.d > 0 && st.d < 1 && st.fade > 0.01; if (pk.visible) pk.position.copy(onPath(net, G, p, d));
    });
  }

  // ---------- 4.4 traceroute: each hop answers in turn; then a failure after hop 4 ----------
  {
    const ox = ST.trace, n = M.HOPS.length, xs = i => ox - 7.6 + (i + 1) * 2.1, zs = i => (i % 2 ? -0.6 : 0.6);
    const hg = asm('hops', root, { title: "El camino, salto a salto", sub: "tu puerta de enlace, los enrutadores del ISP, el destino" });
    const P = i => i < 0 ? V(ox - 7.6, 0, 1.2) : V(xs(i), 0, zs(i));
    device(hg, 'laptop', P(-1), "Tu computadora");
    M.HOPS.forEach(([ip], i) => device(hg, i === n - 1 ? 'server' : 'router', P(i), `Salto ${i + 1}: ${ip}`));
    const lk = Array.from({ length: n }, (_, i) => { const m = rod(hg, { r: 0.045, pal: 'dark', tone: 'mid', name: `Enlace al salto ${i + 1}` }); setRod(m, P(i - 1).setY(LIFT), P(i).setY(LIFT)); return m; });
    const xg = asm('tfail', root, { title: "Un punto de falla", sub: `nada responde después del salto ${M.TRACE.fail}` });
    const cross = crossOf(xg, "Enlace fallido");
    const og = asm('tout', root, { title: "salida de traceroute", sub: "una línea por salto: su dirección y tres tiempos de respuesta" });
    board(og, V(ox, 4.4, -3.2), 12.4, 3.6, "salida de traceroute");
    const pr = packet(og, "Sonda", 'red', [0.36, 0.26, 0.26]);
    let st = M.traceAt(0);
    const rows = () => [`traceroute to ${M.TRACE.dest} (${M.TRACE.dest}), 30 hops max`, ...Array.from({ length: st.shown }, (_, i) => { const l = esc(M.traceLine(i, st.failed)); return (st.failed && i >= M.TRACE.fail) || (!st.failed && i + 1 === M.BIG_JUMP[0]) ? `<span class="r">${l}</span>` : l; })];
    labels.push(...rowsAt(n + 1, V(ox - 5.8, 5.9, -3.12), 0.4, rows),
      ...M.HOPS.map((_, i) => mark(`${i + 1}`, () => P(i).add(V(0, -0.3, 1.0)), 'vec')),
      live(() => !st.failed && st.shown >= M.BIG_JUMP[0] ? P(M.BIG_JUMP[0] - 2).lerp(P(M.BIG_JUMP[0] - 1), 0.5).add(V(0, 0.9, 0)) : null, () => `+${M.BIG_JUMP[1].toFixed(1)} ms`, "vec red"));
    const mid = P(M.TRACE.fail - 1).lerp(P(M.TRACE.fail), 0.5).setY(LIFT + 0.1);
    ups.push(s => {
      st = M.traceAt(M.T(s, 'trace'));
      lk[M.TRACE.fail].visible = !st.failed; cross(mid, st.failed ? st.fade : 0);
      // the probe for the line being written goes out to its hop and back (on a failed pass, only as far as the break)
      const hf = M.ss(0.04, 0.84, st.w) * n, j = Math.min(n - 1, Math.floor(hf)), far = st.failed && j >= M.TRACE.fail ? M.TRACE.fail + 0.5 : j + 1;
      const c = Math.sin(Math.PI * M.frac(hf)) * far - 1, i0 = Math.floor(c);
      pr.visible = st.fade > 0.5 && st.w < 0.84; pr.position.copy(P(i0).lerp(P(Math.min(i0 + 1, n - 1)), c - i0)).setY(0.55);
    });
  }

  // ---------- 4.5 lateral movement: one compromised device spreads on a flat network; segmentation contains it ----------
  {
    const ox = ST.threat, L = M.LAT;
    const ring = (c, n, r) => Array.from({ length: n }, (_, i) => { const a = Math.PI * 2 * i / n + 0.4; return c.clone().add(V(Math.cos(a) * r, 0, Math.sin(a) * r * 0.8)); });
    const fg = asm('flat', root, { title: "Una red plana", sub: "todos los dispositivos alcanzables desde cualquier otro" });
    const cF = V(ox - 5.4, 0, 0.4); device(fg, 'switch', cF, "Interruptor");
    const devF = ring(cF, L.n, 2.9).map((p, i) => { setRod(rod(fg, { r: 0.035, pal: 'dark', tone: 'lo', name: "Cable" }), p.clone().setY(LIFT), cF.clone().setY(LIFT)); return device(fg, 'laptop', p, `Computadora ${i + 1}`); });
    const sg = asm('segd', root, { title: "Una red segmentada", sub: "dos segmentos, con un firewall entre ellos" });
    const cA = V(ox + 2.6, 0, 0.4), cB = V(ox + 8.0, 0, 0.4); device(sg, 'switch', cA, "Switch, segmento 1"); device(sg, 'switch', cB, "Switch, segmento 2");
    const devS = [...ring(cA, L.seg, 1.9), ...ring(cB, L.seg, 1.9)].map((p, i) => { setRod(rod(sg, { r: 0.035, pal: 'dark', tone: 'lo', name: "Cable" }), p.clone().setY(LIFT), (i < L.seg ? cA : cB).clone().setY(LIFT)); return device(sg, 'laptop', p, `Computadora ${i + 1}`); });
    const wg = asm('fw', root, { title: "El firewall", sub: "un límite de control de acceso que limita el movimiento lateral" });
    const wx = (cA.x + cB.x) / 2;
    part(wg, box(0.4, 1.3, 1.8, 0.03), { pal: 'dark', tone: 'mid', name: "Muro de separación", pos: [wx, 0.65, 0.4] });
    [cA, cB].forEach(c => setRod(rod(wg, { r: 0.04, pal: 'dark', tone: 'mid', name: "Vínculo" }), c.clone().setY(LIFT), V(wx, LIFT, 0.4)));
    const bounce = packet(wg, "Tráfico bloqueado", 'red', [0.36, 0.26, 0.26]);
    const paintDev = (g, on) => g.traverse(o => { if (o.isMesh) o.material = on ? MAT.red : MAT.paper; });
    let st = M.threatAt(0);
    labels.push(live(() => V(cF.x, 2.0, -2.6), () => `plana: ${M.infected(st.t, false)} de ${L.n} comprometidos`, 'board'),
      live(() => V(wx, 2.4, -2.6), () => `segmentada: ${M.infected(st.t, true)} de ${L.n} comprometidos`, 'board'), mark('firewall', () => V(wx, 1.7, 0.4), 'vec'));
    ups.push(s => {
      st = M.threatAt(M.T(s, 'threat'));
      const on = st.fade > 0.5;
      devF.forEach((g, i) => paintDev(g, on && i < M.infected(st.t, false)));
      devS.forEach((g, i) => paintDev(g, on && i < M.infected(st.t, true)));
      // after segment 1 is taken, the attacker keeps trying the firewall and is turned back
      const b0 = L.t0 + L.step * L.seg, f = M.frac((st.t - b0) / 1.6);
      bounce.visible = on && st.t > b0; bounce.position.copy(cA.clone().lerp(V(wx - 0.3, 0, 0.4), Math.sin(Math.PI * f))).setY(0.45);
    });
  }

  // ---------- 4.5 IDS and IPS: an IDS watches a copy of the traffic and alerts; an IPS sits in line and blocks ----------
  {
    const ox = ST.ids, S = M.STREAM, xa = ox - 7, xb = ox + 6.4, xt = ox - 3, xi = ox + 1.6, z = 0.4;
    const lg = asm('line', root, { title: "El tráfico", sub: "de internet hacia la red" });
    device(lg, 'router', V(xa, 0, z), "Enrutador de internet"); device(lg, 'switch', V(xb, 0, z), "Switch de red");
    setRod(rod(lg, { r: 0.045, pal: 'dark', tone: 'mid', name: "Vínculo" }), V(xa + 0.4, LIFT, z), V(xb - 0.8, LIFT, z));
    const dg = asm('idsbox', root, { title: "IDS: sistema de detección de intrusiones", sub: "monitorea una copia del tráfico y genera alertas" });
    device(dg, 'server', V(xt, 0, z + 2.6), 'IDS');
    setRod(rod(dg, { r: 0.03, pal: 'dark', tone: 'lo', name: "Copia del tráfico" }), V(xt, LIFT, z), V(xt, LIFT, z + 2.2));
    const ig = asm('ipswall', root, { title: "IPS: sistema de prevención de intrusiones", sub: "inspecciona el tráfico y bloquea lo sospechoso" });
    part(ig, box(0.5, 1.5, 2.0, 0.04), { pal: 'paper', tone: 'mid', name: "IPS", pos: [xi, 0.75, z] });
    const pg = asm('stream', root, { title: "Paquetes", sub: "normales (en papel) y maliciosos (en rojo)" });
    const pks = Array.from({ length: S.n }, (_, i) => packet(pg, S.bad.includes(i) ? "Paquete malicioso" : "Paquete", S.bad.includes(i) ? 'red' : 'paper', [0.46, 0.32, 0.3]));
    const copies = Array.from({ length: S.n }, (_, i) => packet(dg, "Copia para el IDS", S.bad.includes(i) ? 'red' : 'paper', [0.24, 0.18, 0.18]));
    const kg = asm('log', root, { title: "El registro del IDS/IPS", sub: "indicadores de amenazas (en rojo), indicadores de rendimiento (en azul)" });
    board(kg, V(ox, 4.0, -2.6), 13, 2.9, "Registro del IDS/IPS");
    let st = M.idsAt(0);
    const xOf = i => xa + 0.4 + (st.t - S.t0 - i * S.gap) * S.v;
    const rows = () => M.LOG.slice(0, st.lines).map(([tm, lv, msg, kind]) => `<span class="${kind === 'threat' ? 'r' : 'b'}">${tm}  ${lv.padEnd(5)}  ${esc(msg)}</span>`);
    const alerting = () => S.bad.some(i => { const x = xOf(i); return x > xt + 0.4 && x < xt + 0.4 + 2.6 * S.v; });
    labels.push(...rowsAt(M.LOG.length, V(ox - 6.2, 5.1, -2.52), 0.42, rows), mark('IDS', () => V(xt, 1.9, z + 2.6), 'board'), mark('IPS', () => V(xi, 2.0, z), 'board'),
      live(() => alerting() && st.fade > 0.5 ? V(xt + 1.6, 1.4, z + 2.6) : null, () => 'alert!', "vec red"),
      live(() => S.bad.some(i => xOf(i) > xi - 0.5 && xOf(i) < xi + 2) && st.fade > 0.5 ? V(xi - 0.6, 2.4, z) : null, () => 'blocked', "vec red"));
    ups.push(s => {
      st = M.idsAt(M.T(s, 'ids'));
      pks.forEach((m, i) => {
        const bad = S.bad.includes(i); let x = xOf(i), y = 0.5;
        if (bad && x > xi - 0.5) { const g = x - (xi - 0.5); x = xi - 0.5; y = 0.5 - g * 0.25; }
        m.visible = x > xa + 0.4 && x < xb - 0.8 && y > -0.2 && st.fade > 0.01; m.position.set(x, y, z);
        const c = copies[i], f = (x - xt) / 1.6;
        c.visible = m.visible && f > 0 && f < 1 && xOf(i) < xi; c.position.set(xt, 0.4, z + 0.3 + f * 1.8);
      });
    });
  }

  // ---------- 4.5 VLANs: the framework's home example, ten ports in four VLANs; a broadcast stays in its VLAN ----------
  {
    const ox = ST.vlan, px = p => ox - 5.5 + (p - 1) * 1.22, sy = 1.0, sz = -1.0, dz = 2.6;
    const PAL = { 10: 'red', 20: 'blue', 30: 'dark', 40: 'paper' };
    const KIND = ['laptop', 'printer', 'sensor', 'sensor', 'console', 'server', 'laptop', 'tablet', 'phone', 'laptop'];
    const NAME = ["Computadora de trabajo", "Impresora", "Termostato", "Cámara", "Consola de videojuegos", "Servidor multimedia", "Laptop", "Tablilla", "Teléfono", "Laptop"];
    const swg = asm('switch', root, { title: "El switch", sub: `${M.PORTS} puertos, cada uno configurado con un ID de VLAN` });
    part(swg, box(13, 0.7, 1.4, 0.04), { pal: 'paper', tone: 'mid', name: "Interruptor", pos: [ox, sy, sz] });
    for (let p = 1; p <= M.PORTS; p++) part(swg, box(0.5, 0.34, 0.06, 0.02), { pal: PAL[M.vlanOf(p)], tone: 'mid', name: `Puerto ${p}: VLAN ${M.vlanOf(p)}`, pos: [px(p), sy, sz + 0.71] });
    const dvg = asm('vdevs', root, { title: "Los dispositivos", sub: "agrupados por función en VLAN" });
    for (let p = 1; p <= M.PORTS; p++) { device(dvg, KIND[p - 1], V(px(p), 0, dz), `${NAME[p - 1]} (VLAN ${M.vlanOf(p)})`, PAL[M.vlanOf(p)]); setRod(rod(dvg, { r: 0.03, pal: 'dark', tone: 'lo', name: "Cable" }), V(px(p), LIFT, dz - 0.4), V(px(p), sy - 0.2, sz + 0.72)); }
    const bg = asm('bcast', root, { title: "Una difusión", sub: "llega solo a los puertos de la VLAN del emisor" });
    const copies = Array.from({ length: M.PORTS }, () => packet(bg, "Trama de difusión", 'red', [0.34, 0.26, 0.26]));
    const kg = asm('vbrief', root, { title: "show vlan brief", sub: "verifica las VLAN y sus puertos" });
    board(kg, V(ox, 3.9, -2.4), 11.2, 2.8, "show vlan brief");
    let st = M.vlanAt(0);
    labels.push(...rowsAt(M.VLAN_BRIEF.length + 1, V(ox - 5.2, 5.0, -2.32), 0.38, () => ["Switch# show vlan brief", ...M.VLAN_BRIEF].map(esc)),
      ...Array.from({ length: M.PORTS }, (_, i) => mark(`${i + 1}`, () => V(px(i + 1), sy + 0.6, sz + 0.7), 'tick')),
      ...M.VLANS.map(([id, nm, ps]) => mark(`VLAN ${id}`, () => V((px(ps[0]) + px(ps[ps.length - 1])) / 2, -0.3, dz + 1.3), 'vec')));
    ups.push(s => {
      st = M.vlanAt(M.T(s, 'vlan'));
      const id = M.vlanOf(st.from), to = M.VLANS.find(v => v[0] === id)[2], mat = MAT[PAL[id]];
      copies.forEach((m, i) => {
        const p = i + 1, on = to.includes(p) && st.fade > 0.01;
        m.visible = on; if (!on) return; m.material = mat;
        const up = Math.min(st.go * 2, 1), down = Math.max(st.go * 2 - 1, 0);
        const a = V(px(st.from), 0.5, dz - 0.4), sw = V(px(st.from), sy, sz + 0.75), b = V(px(p), 0.5, dz - 0.4), sp = V(px(p), sy, sz + 0.75);
        if (down <= 0) m.position.copy(a.lerp(sw, up)); else m.position.copy(sw.lerp(sp, Math.min(down * 2, 1)).lerp(b, Math.max(down * 2 - 1, 0)));
        if (p === st.from && down > 0) m.visible = false;
        m.scale.setScalar(Math.max(st.fade, 0.01));
      });
    });
  }

  // ---------- 4.6 IPv6: eight hextets; leading zeros dropped, then the run of zero hextets written :: ----------
  {
    const ox = ST.ipv6, y = 1.2, gap = 0.36;
    const hg = asm('hextets', root, { title: "Una dirección IPv6", sub: `${M.V6.hextets} hextetos de ${M.V6.per} bits: ${M.V6.bits} bits` });
    part(hg, box(17.6, 4.6, 0.08, 0.02), { pal: 'board', tone: 'faint', name: "Una dirección IPv6", pos: [ox, 1.6, -0.3] });
    const blocks = Array.from({ length: M.V6.hextets }, (_, i) => { const m = part(hg, unitBox, { pal: 'paper', tone: 'mid', name: `Hexteto ${i + 1}: ${M.V6.per} bits` }); m.userData.home = null; return m; });
    const zg = asm('zrun', root, { title: "La serie más larga de hextetos en cero", sub: "escrita una sola vez como ::" });
    const zmark = part(zg, box(0.5, 0.7, 0.24, 0.04), { pal: 'red', tone: 'hi', name: '::' }); zmark.userData.home = null;
    let st = M.ipv6At(0), xs = [], ws = [];
    const parts = () => { const full = M.V6EX[st.k].split(':'), strip = full.map(h => h.replace(/^0+(?=.)/, '')); let i0 = -1, n = 0; for (let i = 0; i < strip.length;) { if (strip[i] !== '0') { i++; continue; } let j = i; while (j < strip.length && strip[j] === '0') j++; if (j - i > n) { i0 = i; n = j - i; } i = j; } return { full, strip, i0, n: n >= 2 ? n : 0 }; };
    const form = () => st.run > 0.5 ? M.compress(M.V6EX[st.k]) : st.lead > 0.5 ? parts().strip.join(':') : M.V6EX[st.k];
    labels.push(...blocks.map((m, i) => live(() => m.visible && m.scale.x > 0.3 ? m.position.clone().add(V(0, 0, 0.2)) : null, () => { const P = parts(); return st.lead > 0.5 ? P.strip[i] : P.full[i]; }, 'val')),
      ...blocks.slice(1).map((_, i) => live(() => { const P = parts(); const inRun = P.n && st.run > 0.5 && i + 1 >= P.i0 && i + 1 <= P.i0 + P.n; return !inRun && xs.length ? V((xs[i] + ws[i] / 2 + xs[i + 1] - ws[i + 1] / 2) / 2, y, 0.1) : null; }, () => ':', 'val')),
      live(() => zmark.visible ? zmark.position.clone().add(V(0, 0, 0.2)) : null, () => '::', 'val'),
      live(() => V(ox - 3.2, y + 1.6, 0), () => form(), 'board'),
      mark(`${M.V6.hextets} hextetos × ${M.V6.per} bits = ${M.V6.bits} bits`, () => V(ox, y - 1.0, 0), 'mark'));
    ups.push(s => {
      st = M.ipv6At(M.T(s, 'ipv6'));
      const P = parts(), f = st.fade;
      ws = P.full.map((h, i) => { const w = 0.34 + 0.27 * (st.lead > 0.5 ? P.strip[i].length : 4) ; return (P.n && i >= P.i0 && i < P.i0 + P.n) ? w * (1 - st.run) : w; });
      const total = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1) - (P.n ? gap * (P.n - 1) * st.run : 0);
      let x = ox - total / 2; xs = [];
      ws.forEach((w, i) => { const inRun = P.n && i >= P.i0 && i < P.i0 + P.n; xs.push(x + w / 2); x += w + (inRun && i < P.i0 + P.n - 1 ? gap * (1 - st.run) : gap); });
      blocks.forEach((m, i) => { const inRun = P.n && i >= P.i0 && i < P.i0 + P.n; m.material = inRun ? MAT.red : MAT.paper; m.visible = ws[i] > 0.02 && f > 0.01; m.scale.set(Math.max(ws[i], 0.001), 0.62 * f + 0.001, 0.22); m.position.set(xs[i], y, 0); });
      zmark.visible = P.n > 0 && st.run > 0.5 && f > 0.01; zmark.position.set(xs[P.i0] ?? ox, y, 0);
    });
  }

  // ---------- 4.6 reliability: a secondary router, a mobile backup link and a UPS take over in turn ----------
  {
    const G = M.NET_RED, ox = ST.redund, k = 0.85;
    const ng = asm('rnet2', root, { title: "Una red con redundancia", sub: "dos enrutadores, dos salidas, energía de respaldo" });
    const net = network(ng, G, ox, { k, name: id => ({ S: "Switch de red", R1: "Enrutador principal", R2: "Enrutador secundario", I: 'ISP', M: "Enlace móvil o satelital", X: "Servidor en internet" })[id] });
    const ug = asm('ups', root, { title: "UPS", sub: "una fuente de alimentación ininterrumpida: una batería que toma el relevo cuando se va la luz" });
    const ups0 = net.at('S').add(V(-0.4, 0, 2.6));
    part(ug, box(1.0, 0.8, 0.7, 0.05), { pal: 'paper', tone: 'mid', name: "UPS", pos: ups0.clone().setY(0.4).toArray() });
    setRod(rod(ug, { r: 0.03, pal: 'dark', tone: 'lo', name: "Energía para el switch y los enrutadores" }), ups0.clone().setY(LIFT), net.at('S', LIFT));
    const mains = rod(ug, { r: 0.03, pal: 'dark', tone: 'mid', name: "Red eléctrica" }); setRod(mains, ups0.clone().add(V(-2.4, LIFT, 0)), ups0.clone().setY(LIFT));
    const ucell = part(ug, box(0.6, 0.2, 0.06, 0.02), { pal: 'dark', tone: 'mid', name: "Batería del UPS" }); ucell.userData.home = null; ucell.position.copy(ups0).add(V(0, 0.45, 0.36));
    const fg = asm('failpt', root, { title: "Lo que falló", sub: "y lo que tomó el relevo" });
    const cross = crossOf(fg, "Falló");
    const pg = asm('flow', root, { title: "El tráfico", sub: "en rojo por la ruta habitual, en azul por un respaldo" });
    const pool = Array.from({ length: 6 }, () => packet(pg, "Paquete", 'red', [0.42, 0.3, 0.28]));
    let st = M.redundAt(0);
    labels.push(...Object.entries({ S: 'switch', R1: "enrutador principal", R2: "enrutador secundario", I: 'ISP', M: "móvil / satelital", X: "Internet" }).map(([id, nm]) => mark(nm, () => net.at(id, (net.nodes[id].userData.top || 1) + 0.45))),
      mark('UPS', () => ups0.clone().add(V(0, 1.3, 0))),
      live(() => V(ox, 3.6, -3.0), () => `${M.FAILS[st.k][0]}: ${M.FAILS[st.k][1]}`, 'board'),
      live(() => st.k > 0 && st.on > 0.5 ? V(ox - 3.6, 2.6, -2.4) : null, () => `alerta de monitoreo: ${M.FAILS[st.k][0]}`, "vec red"));
    ups.push(s => {
      st = M.redundAt(M.T(s, 'redund'));
      const down = st.on > 0.5 ? M.RED_DOWN[st.k] : [], r = down.length ? M.RED_ROUTES[st.k] : M.RED_ROUTES[0], L = M.pathLen(G, r);
      const where = st.k === 1 ? net.at('R1', 0.5) : st.k === 2 ? net.at('I', 0.5) : ups0.clone().add(V(-1.4, 0.3, 0));
      cross(where, st.k ? st.on : 0);
      mains.visible = !(st.k === 3 && st.on > 0.5); ucell.material = st.k === 3 && st.on > 0.5 ? MAT.red : MAT.dark;
      for (const [key, m] of Object.entries(net.links)) m.visible = !m.userData.ends.some(e => down.includes(e));
      pool.forEach((m, j) => { const d = M.frac(st.flow * 3 + j / pool.length) * L; m.material = down.length && st.k < 3 ? MAT.blue : MAT.red; m.position.copy(onPath(net, G, r, d, 0.45)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
