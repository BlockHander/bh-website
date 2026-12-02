// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Networks stand on the
// table: paper devices (computers, routers, servers) joined by ink links, with packets as small blocks moving along them.
// Color code: red is what the page is about (the packets of the message, the path taken, the link that fails, the
// parallel solution); blue the second quantity (packet headers, the new route, acknowledgments, the sequential solution).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, dot, rod, setRod, putAt, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { packets: 0, devices: 40, routing: 80, bw: 120, internet: 160, packet: 200, tcp: 240, web: 280, fault: 320, redund: 360, par: 400, speed: 440, dist: 480 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const vis = s => s.replace(/ /g, '␣');                    // a space inside a chunk of data, made visible
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const paint = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); });
const LIFT = 0.14;                                       // links run just above the table; packets ride higher

// a computing device standing on the table at pos (its foot): laptop, tablet, phone, server, router, smart sensor
function device(parent, kind, pos, name, pal = 'paper') {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'tablet') P(box(0.74, 1.0, 0.07, 0.04), { pos: [0, 0.52, 0], rot: [-0.25, 0, 0] });
  else if (kind === 'phone') P(box(0.44, 0.8, 0.07, 0.04), { pos: [0, 0.42, 0], rot: [-0.2, 0, 0] });
  else if (kind === 'server') { P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else if (kind === 'sensor') { P(cyl(0.28, 0.08, 28), { pos: [0, 0.04, 0] }); P(cyl(0.04, 0.5, 10), { pos: [0, 0.32, 0] }); P(new THREE.SphereGeometry(0.22, 20, 14), { pos: [0, 0.7, 0] }); }
  else { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); }
  g.userData.top = { laptop: 0.9, tablet: 1.15, phone: 0.9, server: 1.5, sensor: 1.0, router: 0.75 }[kind] || 0.8;
  return g;
}
// a network on the table: G.at [x, y] → world (ox + kx, 0, oz − ky). Links are ink rods, devices from G.kind (else routers)
function network(parent, G, ox, { k = 1, oz = 0, name = id => `Roteador ${id}`, pal = 'dark' } = {}) {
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
// the links a packet has crossed, lit behind it as it goes (the route is found hop by hop, not drawn in advance)
function trail(parent, n, pal = 'red', name = "Rota seguida") {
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
// a point on a network's path, raised to packet height
const onPath = (net, G, p, d, h = 0.5) => { const q = M.along(G, p, d), a = net.at(p[q.hop]), b = net.at(p[q.hop + 1] || p[q.hop]); return V(a.x + (b.x - a.x) * q.t, h, a.z + (b.z - a.z) * q.t); };
// an arc from a to b, u in 0..1, lifted by h at the middle
const arc = (out, a, b, u, h) => out.lerpVectors(a, b, u).setY(out.y + Math.sin(Math.PI * u) * h);
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a message in six packets, each finding its own way, put back in order at the end ----------
  {
    const G = M.NET0, ox = ST.packets, k = 0.72, n = M.CHUNKS.length;
    const ng = asm('net0', root, { title: "Uma rede", sub: "roteadores unidos por enlaces" });
    const net = network(ng, G, ox, { k, name: id => id === 'S' ? "Remetente" : id === 'D' ? "Destinatário" : `Roteador ${id}` });
    const pg = asm('pk0', root, { title: "Pacotes", sub: `a mensagem em ${n} blocos, um em cada pacote` });
    const pks = M.CHUNKS.map((c, i) => packet(pg, `Pacote ${i + 1}: “${c}”`));
    const tg = asm('tray', root, { title: "Remontagem", sub: "pacotes recolocados em ordem pelos números" });
    const slot = i => V(ox + 2.0 + i * 0.9, 0.3, 3.3);
    part(tg, box(n * 0.9 + 0.4, 0.1, 0.9, 0.03), { pal: 'base', tone: 'lo', name: "Bandeja de remontagem", pos: [ox + 2.0 + (n - 1) * 0.45, 0.05, 3.3] });
    const pos = M.CHUNKS.map(() => V()), tmp = V(), tmp2 = V();
    let t = 0;
    const where = i => {
      const s = M.SENT[i], a = M.ARRIVE[i], land = a + 0.5, sortEnd = M.T_SORT + 1.2;
      if (t < s - 0.4 || t > M.RUN.packets - 0.5) return null;
      if (t < s) return net.at('S', 1.2 + 0.5 * (s - t));
      if (t < a) return onPath(net, G, M.ROUTES0[i], (t - s) * M.PK.v, 0.55);
      if (t < land) return arc(tmp, net.at('D', 0.55), slot(M.RANK[i]), (t - a) / 0.5, 0.8).clone();
      if (t < M.T_SORT) return slot(M.RANK[i]);
      if (t < sortEnd) return arc(tmp2, slot(M.RANK[i]), slot(i), M.smooth((t - M.T_SORT) / 1.2), 1.1).clone();
      return slot(i);
    };
    labels.push(mark('sender', () => net.at('S').add(V(0, -0.45, 0.8))), mark('receiver', () => net.at('D', 2.0)),
      mark(`“${M.MSG}”`, () => net.at('S', 1.7).add(V(-0.6, 0, 0.6)), 'board'),
      ...M.CHUNKS.map((c, i) => live(() => pos[i] && pks[i].visible ? pos[i].clone().add(V(0, 0.48, 0)) : null, () => `${i + 1}·${vis(c)}`, 'val')),
      live(() => t > M.T_SORT + 1.2 && t < M.RUN.packets - 0.5 ? slot(0).add(V(-0.4, -0.3, 0.9)) : null, () => `“${M.MSG}”: de volta à ordem`, 'board'),
      live(() => t > M.ARRIVE[M.ORDER[0]] && t < M.T_SORT ? slot(0).add(V(-0.4, -0.3, 0.9)) : null, () => "na ordem em que chegaram", 'board'));
    ups.push(s => {
      t = M.T(s, 'packets');
      pks.forEach((m, i) => { const p = where(i); m.visible = !!p; if (p) { m.position.copy(p); pos[i].copy(p); } });
    });
  }

  // ---------- 4.1 computing devices, joined into a network, working as a system ----------
  {
    const ox = ST.devices, spots = [[-4.4, 1.2], [-2.4, -1.6], [0.8, -2.2], [0, 0.8], [3.8, 0.2]];
    const dg = asm('devs', root, { title: "Dispositivos computacionais", sub: "cada um é uma coisa física que pode executar um programa" });
    const devs = M.DEVICES.map(([kind, nm], i) => device(dg, kind, V(ox + spots[i][0], 0, spots[i][1]), nm[0].toUpperCase() + nm.slice(1)));
    const lg = asm('devlinks', root, { title: "A rede", sub: "dispositivos conectados, enviando e recebendo dados" });
    const lk = M.DEV_LINKS.map(([a, b]) => rod(lg, { r: 0.045, pal: 'dark', tone: 'mid', name: `Enlace: ${M.DEVICES[a][1]}–${M.DEVICES[b][1]}` }));
    const bits = M.DEV_LINKS.map(() => packet(lg, "Dados", 'red', [0.3, 0.22, 0.22]));
    const sg = asm('devsys', root, { title: "Um sistema computacional", sub: "dispositivos e programas com um propósito comum" });
    const plate = part(sg, box(11, 0.08, 6.4, 0.04), { pal: 'blue', tone: 'lo', name: "Um sistema computacional", pos: [ox - 0.2, -0.05, -0.4], mat: shadeMat('blue', { opacity: 0.18 }) });
    plate.userData.home = null;
    const P = i => V(ox + spots[i][0], LIFT, spots[i][1]);
    let st = M.devicesAt(0);
    labels.push(...M.DEVICES.map(([, nm], i) => live(() => st.show[i] > 0.5 ? P(i).setY(devs[i].userData.top + 0.35).add(V(M.DEVICES[i][0] === 'router' ? 0.9 : 0, 0, 0)) : null, () => nm)),
      live(() => V(ox - 5.2, 3.0, -2), () => st.plate > 0.5 ? "um sistema computacional: dispositivos e programas trabalhando juntos" : st.links > 0.5 ? "uma rede de computadores: dispositivos que enviam e recebem dados" : "dispositivos computacionais: cada um pode executar um programa", 'board'));
    ups.push(s => {
      st = M.devicesAt(M.T(s, 'devices'));
      devs.forEach((g, i) => scaleIn(g, st.show[i]));
      M.DEV_LINKS.forEach(([a, b], j) => {
        const A = P(a), B = P(b); setRod(lk[j], A, A.clone().lerp(B, st.links)); lk[j].visible = st.links > 0.01;
        const f = st.flow < 0 ? -1 : M.frac(st.flow * 3 + j * 0.37), back = Math.floor(st.flow * 3 + j * 0.37) % 2;
        bits[j].visible = f >= 0 && st.links > 0.99;
        if (f >= 0) bits[j].position.lerpVectors(back ? B : A, back ? A : B, f).setY(0.4);
      });
      plate.visible = st.plate > 0.01; plate.scale.set(st.plate, 1, st.plate);
    });
  }

  // ---------- 4.1 paths and routing: each path from A to B in turn ----------
  {
    const G = M.NET1, ox = ST.routing, k = 0.85;
    const ng = asm('net1', root, { title: "Uma rede pequena", sub: "seis dispositivos, sete enlaces" });
    const net = network(ng, G, ox, { k, name: id => id === 'A' ? "Remetente A" : id === 'B' ? "Destinatário B" : `Roteador ${id}` });
    const pg = asm('path1', root, { title: "Um caminho", sub: "dispositivos diretamente conectados do remetente ao destinatário" });
    const tr = trail(pg, 5), pk = packet(pg, "Pacote");
    let st = M.routingAt(0);
    labels.push(...Object.keys(G.at).map(id => mark(id, () => net.at(id).add(V(['A', 'B'].includes(id) ? 0 : 0.75, ['A', 'B'].includes(id) ? -0.45 : 0.2, ['A', 'B'].includes(id) ? 0.85 : 0)), 'vec')),
      live(() => net.at('A').add(V(0, 2.6, -1)), () => `caminho ${st.k + 1} de ${M.PATHS1.length}: ${M.pathText(st.p)}`, 'board'));
    ups.push(s => {
      st = M.routingAt(M.T(s, 'routing'));
      tr(net, G, st.p, st.d);
      pk.position.copy(onPath(net, G, st.p, st.d)); scaleIn(pk, st.fade);
    });
  }

  // ---------- 4.1 bandwidth: the same file over a 4 Mbps link and a 1 Mbps link ----------
  {
    const B = M.BW, ox = ST.bw, xa = ox - 3.2, xb = ox + 3.2, tw = 0.4, cell = 0.52;
    const lanesOf = [B.wide, B.narrow], zs = [-1.9, 1.9];
    const pipes = asm('pipes', root, { title: "Dois enlaces", sub: `${B.wide} Mbps e ${B.narrow} Mbps` });
    const tg = asm('bits', root, { title: "O arquivo", sub: `${B.file} megabits, um bloco cada` });
    const tiles = lanesOf.map((lanes, j) => {
      const w = lanes * tw + 0.1;
      part(pipes, box(xb - xa, 0.06, w, 0.02), { pal: 'base', tone: 'lo', name: `Enlace de ${lanes} Mbps`, pos: [ox, 0.03, zs[j]] });
      [-1, 1].forEach(e => setRod(rod(pipes, { r: 0.035, pal: 'ink', tone: 'mid', name: `Enlace de ${lanes} Mbps` }), V(xa, 0.1, zs[j] + e * w / 2), V(xb, 0.1, zs[j] + e * w / 2)));
      device(pipes, 'server', V(xa - 2.7, 0, zs[j] - 0.9), "Remetente"); device(pipes, 'laptop', V(xb + 2.9, 0, zs[j] + 0.9), "Destinatário");
      return Array.from({ length: B.file }, (_, i) => packet(tg, `Megabit ${i + 1}`, 'red', [0.42, 0.26, 0.3]));
    });
    // waiting at the sender, and received, both as 4 × 4 grids
    const grid = (j, i, side) => V(side < 0 ? xa - 0.45 - (i % 4) * cell : xb + 0.45 + (i % 4) * cell, 0.15, zs[j] + (Math.floor(i / 4) - 1.5) * cell * 0.9);
    let t = 0;
    labels.push(...lanesOf.map((l, j) => live(() => V(ox, 0.9, zs[j] - 0.3), () => `${l} Mbps: ${M.received(l, t)} de ${B.file} Mb${M.received(l, t) === B.file ? `, enviado em ${f1(M.sendTime(B.file, l))} s` : ''}`, "vec red")));
    ups.push(s => {
      t = M.T(s, 'bw');
      const fade = M.gb(t / M.RUN.bw, 0, 0.03, 0.95, 0.99);
      lanesOf.forEach((lanes, j) => tiles[j].forEach((m, i) => {
        const q = M.tileAt(i, lanes, t);
        if (q.p < 0) m.position.copy(grid(j, i, -1));
        else if (q.p >= 1) m.position.copy(grid(j, i, 1));
        else m.position.set(xa + (xb - xa) * q.p, 0.2, zs[j] + (q.lane - (lanes - 1) / 2) * tw);
        scaleIn(m, fade);
      }));
    });
  }

  // ---------- 4.1 the Internet: local networks joined through routers; a phone joins; later a whole network ----------
  {
    const G = M.NET2, ox = ST.internet, k = 0.72;
    const ng = asm('inet', root, { title: "A Internet", sub: "uma rede de redes, com protocolos abertos" });
    const net = network(ng, G, ox, { k, name: id => ({ X: "Roteador", Y: "Roteador", Z: "Roteador", W: "Roteador", h: "Roteador doméstico", s: "Roteador da escola", b: "Roteador da empresa", n: "Roteador da nova rede", ph: "Celular" })[id] || "Dispositivo" });
    const pads = M.LOCAL.map(([id, nm]) => { const m = part(ng, cyl(1.65, 0.05, 48), { pal: 'base', tone: 'faint', name: nm, pos: net.at(id).add(V(0, 0.01, 1.2 * k)).toArray(), mat: shadeMat('base', { opacity: 0.7 }) }); m.userData.home = null; return m; });
    const pg = asm('inetpk', root, { title: "Um pacote entre redes", sub: "rota encontrada salto a salto" });
    const tr = trail(pg, 7), pk = packet(pg, "Pacote");
    const phone = net.nodes.ph, phLink = net.links[M.ekey('ph', 'h')], home = net.at('ph');
    let st = M.internetAt(0), grow = 0, r = M.ROUTE2;
    labels.push(...M.LOCAL.map(([id, nm]) => live(() => !M.isNew(id) || grow > 0.5 ? net.at(id).add(V(0, -0.3, 1.2 * k + 2.1)) : null, () => nm)),
      mark("roteadores unindo redes", () => net.at('Y').add(V(0.4, 1.3, -0.3))),
      live(() => st.join > 0.5 ? net.at('ph').add(V(0.6, 1.3, 0.2)) : net.at('ph').add(V(0.3, -0.3, 2.9)), () => st.join > 0.5 ? 'connected' : "um celular se conecta", "vec red"));
    ups.push((s, look) => {
      st = M.internetAt(M.T(s, 'internet')); grow = look.grow || 0;
      for (const id of M.NEW_NODES) scaleIn(net.nodes[id], grow);
      for (const [key, m] of Object.entries(net.links)) if (m.userData.ends.some(M.isNew)) m.visible = grow > 0.5;
      pads[3].visible = grow > 0.5;
      // the phone walks in and plugs into the home router
      phone.position.copy(home).add(V(0.3 * (1 - st.join), 0, 2.4 * (1 - st.join)));
      setRod(phLink, phone.position.clone().setY(LIFT), net.at('h', LIFT)); phLink.visible = st.join > 0.98;
      r = grow > 0.5 ? M.ROUTE2N : M.ROUTE2;
      const L = M.pathLen(G, r), d = Math.min(st.d / k, L);
      tr(net, G, st.join > 0.98 ? r : null, d);
      pk.position.copy(onPath(net, G, r, d)); scaleIn(pk, st.join > 0.98 && st.d > 0 ? st.fade : 0);
    });
  }

  // ---------- 4.1 a packet: a chunk of the data stream, wrapped with its metadata ----------
  {
    const ox = ST.packet, n = M.CHUNKS.length, cw = 0.72, x0 = ox - 4.6, wrapX = ox - 0.2, qx = ox + 1.6, sp = 1.25;
    const sg = asm('stream', root, { title: "O fluxo de dados", sub: `“${M.MSG}”, em blocos de ${M.CHUNK} caracteres` });
    const chunks = M.CHUNKS.map((c, i) => packet(sg, `Bloco ${i + 1}: “${c}”`, 'paper', [cw - 0.08, 0.42, 0.5]));
    const hg = asm('header', root, { title: "Metadados", sub: "para onde vai, de onde vem e seu número" });
    const heads = M.CHUNKS.map((c, i) => packet(hg, `Cabeçalho do pacote ${i + 1}`, 'blue', [0.42, 0.42, 0.5]));
    let st = M.packetAt(0), cc = 0;
    const at = i => {   // where chunk i (and its header, beside it on the left) is now
      if (i > st.k) return { c: V(x0 + i * cw, 0.21, 0), h: null, red: false };
      if (i < st.k) return { c: V(qx + (st.k - 1 - i + cc) * sp, 0.21, 0), h: true, red: true };
      const w = st.w, a = M.smooth(w / 0.3), b = M.smooth((w - 0.3) / 0.3), c = M.smooth((w - 0.65) / 0.35);
      const p = V(x0 + i * cw, 0.21, 0).lerp(V(wrapX, 0.21, 1.4), a).lerp(V(qx, 0.21, 0), c);
      p.y += Math.sin(Math.PI * a) * 0.6 * (1 - c);
      return { c: p, h: b, red: b > 0.5 };
    };
    const cur = () => (st.k < n ? at(st.k).c : null);
    labels.push(...M.CHUNKS.map((c, i) => live(() => chunks[i].visible ? chunks[i].position.clone().add(V(0, 0.48, 0)) : null, () => vis(c), 'val')),
      ...M.CHUNKS.map((c, i) => live(() => heads[i].visible && i < st.k ? heads[i].position.clone().add(V(0, 0.48, 0)) : null, () => `${i + 1}`, 'val blue')),
      mark("fluxo de dados", () => V(x0 + 1.8, -0.25, 1.2)), mark("pacotes, repassados", () => V(qx + 1.8, -0.25, 1.2)),
      live(() => cur() && st.w > 0.5 ? cur().add(V(-1.0, 1.6, 0)) : null, () => `para: D · de: S · pacote ${st.k + 1} de ${n}`, "vec blue"),
      live(() => cur() && st.w > 0.5 ? cur().add(V(0.4, -0.55, 0.4)) : null, () => `dados: “${vis(M.CHUNKS[Math.min(st.k, n - 1)])}”`, "vec red"));
    ups.push(s => {
      st = M.packetAt(M.T(s, 'packet')); cc = st.k < n ? M.smooth((st.w - 0.65) / 0.35) : 0;
      M.CHUNKS.forEach((_, i) => {
        const a = at(i);
        chunks[i].position.copy(a.c); chunks[i].material = shadeMat(a.red ? 'red' : 'paper'); scaleIn(chunks[i], st.fade);
        const hh = a.h === true ? 1 : a.h || 0;
        heads[i].visible = hh > 0.01 && st.fade > 0.01;
        heads[i].position.copy(a.c).add(V(-(cw + 0.34) / 2, 1.4 * (1 - hh), 0));
      });
    });
  }

  // ---------- 4.1 TCP and UDP: five packets each; packet 3 is lost; 4 overtakes 2 ----------
  {
    const U = M.TU, ox = ST.tcp, xa = ox - 5, xb = ox + 3, zs = [-1.9, 2.1], n = U.n;
    const lg = asm('lanes', root, { title: "A Internet entre eles", sub: "os pacotes podem atrasar, mudar de ordem ou se perder" });
    zs.forEach((z, j) => {
      device(lg, 'laptop', V(xa - 0.9, 0, z), "Remetente"); device(lg, 'server', V(xb + 0.9, 0, z - 0.6), "Destinatário");
      setRod(rod(lg, { r: 0.045, pal: 'dark', tone: 'mid', name: "Elo" }), V(xa - 0.3, LIFT, z), V(xb + 0.3, LIFT, z));
      [-2.4, 0.4].forEach(dx => device(lg, 'router', V(ox + dx, 0, z), "Roteador"));
    });
    const tg = asm('tcp', root, { title: "TCP", sub: "confiável: pacotes perdidos são reenviados, dados repassados em ordem" });
    const ug = asm('udp', root, { title: "UDP", sub: "sem garantias: mais rápido, mas o que se perde fica perdido" });
    const pk = [0, 1].map(j => Array.from({ length: n }, (_, i) => packet(j ? ug : tg, `${j ? 'UDP' : 'TCP'} packet ${i + 1}`)));
    const resend = packet(tg, "Pacote 3 do TCP, reenviado"), ack = packet(tg, "Confirmação", 'blue', [0.5, 0.34, 0.34]);
    const slot = (j, i) => V(xb + 1.7 + i * 0.72, 0.3, zs[j] + 0.9);
    [0, 1].forEach(j => part(j ? ug : tg, box(n * 0.72 + 0.3, 0.08, 0.7, 0.03), { pal: 'base', tone: 'lo', name: j ? "Repassados à medida que chegam" : "Repassados em ordem", pos: [xb + 1.7 + (n - 1) * 0.36, 0.04, zs[j] + 0.9] }));
    const fly = (i, t) => (t - M.TU_SENT[i]) / U.trip[i];
    let t = 0;
    const pos = [[], []];
    labels.push(mark('TCP', () => V(xa - 0.9, 1.5, zs[0]), 'board'), mark('UDP', () => V(xa - 0.9, 1.5, zs[1]), 'board'),
      ...[0, 1].flatMap(j => Array.from({ length: n }, (_, i) => live(() => pk[j][i].visible ? pk[j][i].position.clone().add(V(0, 0.48, 0)) : null, () => `${i + 1}`, 'val'))),
      live(() => resend.visible ? resend.position.clone().add(V(0, 0.48, 0)) : null, () => `${U.lost + 1}`, 'val'),
      live(() => ack.visible ? ack.position.clone().add(V(0, 0.5, 0)) : null, () => `recebeu ${[0, 1, 2, 3, 4].filter(i => i !== U.lost).map(i => i + 1).join(', ')}: reenvie ${U.lost + 1}`, "vec blue"),
      live(() => t > M.TCP_DONE + 0.2 ? slot(0, 2).add(V(0, 1.0, -0.2)) : null, () => `todos os ${n}, em ordem`, "vec red"),
      live(() => t > M.UDP_DONE + 0.2 ? slot(1, 2).add(V(0.4, 1.0, -0.2)) : null, () => `${n - 1} de ${n}, na ordem em que vieram`, "vec red"),
      live(() => t > M.TU_SENT[U.lost] + U.trip[U.lost] * U.lostAt && t < M.TU_SENT[U.lost] + U.trip[U.lost] * U.lostAt + 2 ? V(xa + (xb - xa) * U.lostAt, 1.2, zs[1] - 0.5) : null, () => 'lost', "vec grey"));
    ups.push(s => {
      t = M.T(s, 'tcp');
      const end = t > M.RUN.tcp - 0.6;
      [0, 1].forEach(j => pk[j].forEach((m, i) => {
        const f = fly(i, t), z = zs[j];
        let p = null;
        if (f >= 0 && !end) {
          if (i === U.lost && f >= U.lostAt) { const g = (f - U.lostAt) * U.trip[i]; p = g < 0.8 ? V(xa + (xb - xa) * U.lostAt, 0.5 - g * 0.6, z) : null; }
          else if (f < 1) p = V(xa + (xb - xa) * f, 0.5, z);
          else p = slot(j, j ? M.TU_ORDER.indexOf(i) : i);
        }
        m.visible = !!p; if (p) m.position.copy(p);
        if (p && i === U.lost && f >= U.lostAt) m.scale.setScalar(Math.max(0.01, 1 - (f - U.lostAt) * U.trip[i] / 0.8)); else m.scale.setScalar(1);
      }));
      // the acknowledgment travels back; the sender resends the missing packet
      const a = (t - M.TCP_ACK) / U.back, r = (t - M.TCP_RESEND) / U.trip[U.lost];
      ack.visible = a >= 0 && a < 1; if (ack.visible) ack.position.set(xb + (xa - xb) * a, 0.5, zs[0] - 0.55);
      resend.visible = r >= 0 && !end; if (resend.visible) resend.position.copy(r < 1 ? V(xa + (xb - xa) * r, 0.5, zs[0]) : slot(0, U.lost));
    });
  }

  // ---------- 4.1 the Web runs on the Internet: a click, an HTTP request, the page coming back ----------
  {
    const G = M.NET3, ox = ST.web, k = 0.75;
    const ng = asm('webnet', root, { title: "A Internet", sub: "a rede em que a Web funciona" });
    const net = network(ng, G, ox, { k, name: id => id === 'L' ? "Seu computador" : id[0] === 's' ? "Servidor web" : "Roteador" });
    const wg = asm('www', root, { title: "A World Wide Web", sub: "páginas, programas e arquivos ligados entre si" });
    const pageAt = id => net.at(id, 3.4).add(V(0, 0, 0.2));
    const pages = ['s1', 's2'].map((id, i) => {
      const g = new THREE.Group(); g.position.copy(pageAt(id)); wg.add(g);
      part(g, box(1.6, 2.0, 0.05, 0.02), { pal: 'paper', tone: 'mid', name: `Página web ${i + 1}` });
      for (let j = 0; j < 5; j++) part(g, box(j === 0 ? 1.0 : 1.2, 0.06, 0.02, 0.01), { pal: j === 3 ? 'red' : 'dark', tone: 'lo', name: j === 3 ? "Um link" : "Texto", pos: [j === 0 ? -0.1 : 0, 0.7 - j * 0.3, 0.04] });
      setRod(rod(wg, { r: 0.015, pal: 'dark', tone: 'lo', name: "Armazenada no servidor dela" }), net.at(id, 1.6), net.at(id, 2.4).add(V(0, 0, 0.2)));
      return g;
    });
    // the hyperlink from page 1 to page 2, an arc over the network
    const a = pageAt('s1').add(V(0.4, -0.2, 0.1)), b = pageAt('s2').add(V(-0.6, 0.3, 0.1));
    const hl = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(V(0, 1.8, 0)), b);
    part(wg, new THREE.TubeGeometry(hl, 40, 0.035, 8), { pal: 'red', tone: 'hi', name: "Hiperlink para a página 2" });
    const hg = asm('http', root, { title: "HTTP", sub: "o protocolo que a Web usa: requisições e respostas" });
    const req = packet(hg, "Requisição HTTP", 'blue'), res = packet(hg, "Resposta HTTP: página 2");
    const back = [...M.REQ].reverse();
    let st = M.webAt(0);
    labels.push(mark("a World Wide Web", () => pageAt('s1').add(V(-2.6, 1.3, 0)), 'board'), mark("a Internet", () => net.at('L').add(V(-0.6, 0, 2.2)), 'board'),
      mark("página 1", () => pageAt('s1').add(V(-1.4, -0.7, 0.1))), mark("página 2", () => pageAt('s2').add(V(1.4, -0.7, 0.1))), mark('link', () => hl.getPoint(0.5).add(V(0, 0.35, 0)), "vec red"),
      live(() => net.at('L', 1.4).add(V(0, 0, 0.3)), () => `você vê: página ${st.page2 > 0.5 ? 2 : 1}`, "vec grey"),
      live(() => req.visible ? req.position.clone().add(V(0, 0.5, 0)) : null, () => "Requisição HTTP", "vec blue"),
      live(() => res.visible ? res.position.clone().add(V(0, 0.5, 0)) : null, () => "Resposta HTTP", "vec red"));
    const L = M.pathLen(G, M.REQ);
    ups.push(s => {
      st = M.webAt(M.T(s, 'web'));
      req.visible = st.req > 0 && st.req < L - 1e-3; if (req.visible) req.position.copy(onPath(net, G, M.REQ, st.req / 1));
      res.visible = st.res > 0 && st.res < L - 1e-3; if (res.visible) res.position.copy(onPath(net, G, back, st.res));
      pages[1].scale.setScalar(1 + 0.08 * Math.sin(Math.PI * st.page2));
    });
  }

  // ---------- 4.2 fault tolerance: a link fails; later packets take another route ----------
  {
    const G = M.NET4, ox = ST.fault, k = 0.8, F = M.FAIL;
    const ng = asm('net4', root, { title: "Uma rede com redundância", sub: "mais de um caminho de A até B" });
    const net = network(ng, G, ox, { k, name: id => id === 'A' ? "Remetente A" : id === 'B' ? "Destinatário B" : `Roteador ${id}` });
    const fg = asm('broken', root, { title: "O enlace com falha", sub: "ele falha em um momento inesperado" });
    const [fa, fb] = F.link.split('-'), bad = net.links[F.link];
    const stubs = [0, 1].map(() => rod(fg, { r: 0.06, pal: 'red', tone: 'hi', name: `Enlace com falha ${fa}–${fb}` }));
    const rg = asm('reroute', root, { title: "Rotas", sub: "a rota em uso e a que vale depois da falha" });
    const r0 = trail(rg, 5, 'red', "Rota antes da falha"), r1 = trail(rg, 6, 'blue', "Rota depois da falha");
    const pool = Array.from({ length: 24 }, (_, j) => packet(rg, "Pacote", 'red', [0.46, 0.32, 0.28]));
    const blue = shadeMat('blue'), red = shadeMat('red'), grey = shadeMat('dark');
    let t = 0;
    labels.push(...Object.keys(G.at).map(id => mark(id, () => net.at(id).add(V(['A', 'B'].includes(id) ? 0 : 0.5, ['A', 'B'].includes(id) ? -0.45 : 1.05, ['A', 'B'].includes(id) ? 0.85 : 0)), 'vec')),
      live(() => M.failed(t) ? net.at(fa).lerp(net.at(fb), 0.5).add(V(0, 0.8, 0)) : null, () => "✕ com falha", "vec red"),
      live(() => net.at('A').add(V(0.4, 2.4, -1.4)), () => M.failed(t) ? `enlace ${fa}–${fb} fora do ar: redirecionado por ${M.pathText(M.ROUTE4F)}` : `route ${M.pathText(M.ROUTE4)}`, 'board'));
    ups.push(s => {
      t = M.T(s, 'fault');
      const down = M.failed(t);
      bad.visible = !down;
      const A = net.at(fa, LIFT), B = net.at(fb, LIFT), gap = down ? Math.min(1, (t - F.at) * 3) * 0.18 : 0;
      setRod(stubs[0], A, A.clone().lerp(B, 0.5 - gap)); setRod(stubs[1], A.clone().lerp(B, 0.5 + gap), B);
      stubs.forEach(m => { m.visible = down; });
      r0(net, G, down ? null : M.ROUTE4, 0, true); r1(net, G, down ? M.ROUTE4F : null, 0, true);
      const ps = M.faultPackets(t);
      pool.forEach((m, j) => {
        const p = ps[j]; m.visible = !!p; if (!p) return;
        m.position.copy(onPath(net, G, p.r, p.d, 0.45));
        if (p.lost) { const g = t - F.at; m.position.y -= g * 0.6; m.material = grey; } else m.material = p.rerouted ? blue : red;
      });
    });
  }

  // ---------- 4.2 redundancy: the same six devices with fewer links and with more; each link fails in turn ----------
  {
    const ox = ST.redund, k = 0.82, nets = [M.NETL, M.NETR], dx = [-3.7, 3.7];
    const keys = ['fewlinks', 'morelinks'];
    const ns = nets.map((G, j) => {
      const g = asm(keys[j], root, { title: j ? "Mais enlaces" : "Menos enlaces", sub: j ? `${M.RED[1].links} enlaces: nenhuma falha isolada separa A de B` : `${M.RED[0].links} enlaces: ${M.RED[0].critical.length} pontos únicos de falha` });
      const net = network(g, G, ox + dx[j], { k, name: id => id === 'A' ? 'A' : id === 'B' ? 'B' : `Roteador ${id}` });
      // links whose failure alone cuts A from B, in red
      for (const key of M.RED[j].critical) net.links[key].material = shadeMat('red');
      return net;
    });
    const cg = asm('cutmark', root, { title: "O enlace que está falhando", sub: "um de cada vez" });
    const cross = [0, 1].map(() => part(cg, box(0.5, 0.12, 0.12, 0.03), { pal: 'ink', tone: 'hi', name: "Enlace com falha" }));
    cross.forEach(m => { m.userData.home = null; });
    let st = M.redundAt(0);
    const ok = () => M.connected(nets[st.side], 'A', 'B', [st.link]);
    labels.push(...[0, 1].flatMap(j => Object.keys(M.NETL.at).map(id => mark(id, () => ns[j].at(id).add(V(['A', 'B'].includes(id) ? 0 : 0.6, ['A', 'B'].includes(id) ? -0.45 : 0.3, ['A', 'B'].includes(id) ? 0.85 : 0)), 'vec'))),
      ...[0, 1].map(j => mark(M.RED[j].paths === 1 ? `${M.RED[j].links} links · 1 caminho de A até B` : `${M.RED[j].links} links · ${M.RED[j].paths} caminhos de A até B`, () => ns[j].at('P').add(V(-1.5, 1.6, -1.2)), 'board')),
      live(() => st.on > 0.5 ? ns[st.side].at(st.link.split('-')[0]).lerp(ns[st.side].at(st.link.split('-')[1]), 0.5).add(V(0, 0.8, 0)) : null, () => ok() ? "ainda conectados" : "A isolado de B", "vec red"));
    ups.push(s => {
      st = M.redundAt(M.T(s, 'redund'));
      ns.forEach((net, j) => { for (const [key, m] of Object.entries(net.links)) m.visible = !(j === st.side && key === st.link && st.on > 0.5); });
      cross.forEach((m, i) => {
        const [a, b] = st.link.split('-'), net = ns[st.side], c = net.at(a, LIFT).lerp(net.at(b, LIFT), 0.5);
        m.visible = st.on > 0.01; m.position.copy(c); m.rotation.set(0, Math.PI / 4 + i * Math.PI / 2, 0); m.scale.setScalar(Math.max(st.on, 0.01));
      });
    });
  }

  // ---------- 4.3 sequential and parallel: the same three tasks and a combining step ----------
  {
    const ox = ST.par, u = 0.052, x0 = ox - 4.4, rows = [2.9, 1.3, 0.5, -0.3], H = 0.62, D = 0.4;
    graphBoard(root, { at: [x0, -1.0, -0.5], x: [0, 150], y: [0, 5], unit: [u, 1], grid: [10, 0], ticks: [50, 10], axes: false });
    const sg = asm('seqrow', root, { title: "Sequencial", sub: `um processador, uma etapa de cada vez: ${M.SEQ_TIME} s` });
    const pg = asm('parrows', root, { title: "Paralelo", sub: `três processadores ao mesmo tempo, depois a combinação: ${M.PAR3} s` });
    const mk = (g, [proc, start, len, name], row, pal) => {
      const ghost = part(g, unitBox, { pal, tone: 'faint', name, mat: shadeMat(pal, { opacity: 0.2 }) }), fill = part(g, unitBox, { pal, tone: 'mid', name });
      ghost.userData.home = fill.userData.home = null;
      const y = rows[row];
      ghost.scale.set(len * u - 0.04, H, D); ghost.position.set(x0 + (start + len / 2) * u, y, -0.2);
      return { fill, start, len, y, name };
    };
    const sb = M.SEQ_BARS.map(b => mk(sg, b, 0, b[3] === 'combine' ? 'dark' : 'blue'));
    const pb = M.PAR_BARS.map(b => mk(pg, b, 1 + b[0], b[3] === 'combine' ? 'dark' : 'red'));
    const cur = rod(root, { r: 0.025, pal: 'ink', tone: 'hi', name: "Agora" });
    let st = M.parAt(0);
    const bl = (b, cls) => mark(b.name === 'combine' ? 'combine' : `${b.name} ${b.len} s`, () => V(x0 + (b.start + b.len / 2) * u, b.y, 0.1), cls);
    labels.push(...[50, 100, 150].map(x => ({ cls: 'tick', html: `${x}`, at: () => V(x0 + x * u + 0.1, -1.25, -0.4) })), { cls: 'tick', html: '0', at: () => V(x0 + 0.1, -1.25, -0.4) },
      mark("tempo (s)", () => V(x0 + 150 * u + 0.9, -1.25, -0.4), 'axis'),
      mark("um processador", () => V(x0, rows[0] + 0.7, -0.2), 'board'), mark("três processadores", () => V(x0, rows[1] + 0.7, -0.2), 'board'),
      ...sb.map(b => bl(b, 'val')), ...pb.map(b => bl(b, 'val')),
      live(() => st.x >= M.SEQ_TIME ? V(x0 + M.SEQ_TIME * u + 0.25, sb[0].y, 0) : null, () => `${M.SEQ_TIME} s`, "vec blue"),
      live(() => st.x >= M.PAR3 ? V(x0 + M.PAR3 * u + 0.25, pb[0].y, 0) : null, () => `${M.PAR3} s`, "vec red"));
    ups.push(s => {
      st = M.parAt(M.T(s, 'par'));
      for (const b of [...sb, ...pb]) {
        const w = Math.min(Math.max(st.x - b.start, 0), b.len) * st.fade;
        b.fill.visible = w > 0.3; b.fill.scale.set(Math.max(w * u - 0.04, 0.001), H, D); b.fill.position.set(x0 + (b.start + w / 2) * u, b.y, -0.2);
      }
      const x = Math.min(st.x, 150);
      setRod(cur, V(x0 + x * u, -1.0, 0), V(x0 + x * u, 3.7, 0)); cur.visible = st.fade > 0.5 && st.x <= M.SEQ_TIME;
    });
  }

  // ---------- 4.3 speedup levels off: 12 equal tasks over 1, 2, 3, 4, 6, 12 processors ----------
  {
    const S = M.SP, ox = ST.speed, u = 0.042, x0 = ox - 7.4, rh = 0.42;
    const gg = asm('gantt', root, { title: "O cronograma", sub: `${S.tasks} tarefas de ${S.each} s, entre ${S.before} s antes e ${S.after} s depois` });
    // the sequential steps on processor 1; one bar per task, dealt round the processors
    const seqB = [0, 1].map(i => part(gg, unitBox, { pal: 'dark', tone: 'mid', name: i ? "Combinar (sequencial)" : "Dividir (sequencial)" }));
    const taskB = Array.from({ length: S.tasks }, (_, i) => part(gg, unitBox, { pal: 'red', tone: 'mid', name: `Tarefa ${i + 1}` }));
    [...seqB, ...taskB].forEach(m => { m.userData.home = null; });
    const top = 2.6, ay = top - 12 * rh;
    setRod(rod(gg, { r: 0.02, pal: 'ink', tone: 'mid', name: "Eixo do tempo" }), V(x0, ay, 0), V(x0 + M.SP_ONE * u, ay, 0));
    const bar = (m, row, a, len, g) => { m.visible = g > 0.01; m.scale.set(Math.max(len * u - 0.03, 0.001), rh * 0.8, 0.3 * Math.max(g, 0.01)); m.position.set(x0 + (a + len / 2) * u, top - row * rh, 0); };
    const Bd = graphBoard(root, { at: [ox + 0.9, -2.0, 0], x: [0, 12], y: [0, 8], unit: [0.42, 0.56], grid: [1, 1], ticks: [2, 1] });
    const cg = asm('spcurve', root, { title: "Speedup", sub: `tempo sequencial ÷ tempo paralelo; nunca acima de ${M.SP_CAP}` });
    const dots = S.ns.map(n => { const d = dot(cg, { r: 0.12, pal: 'red', name: `Speedup com ${n}` }); d.userData.home = null; putAt(Bd, d, n, M.SP_ONE / M.spTime(n), 0.08); return d; });
    const cap = rod(cg, { r: 0.022, pal: 'blue', tone: 'mid', name: "O limite: total ÷ parte sequencial" }); setRod(cap, Bd.P(0, M.SP_CAP, 0.04), Bd.P(12, M.SP_CAP, 0.04));
    let st = M.spAt(0);
    labels.push(...Bd.tickLabels({ xName: 'processors', yName: 'speedup', skipX: [12], skipY: [8] }), { cls: 'tick', html: '12', at: () => Bd.P(12, 0).add(V(0.12, -0.2, 0)) },
      mark(`limite ${M.SP_CAP}: ${M.SP_ONE} ÷ ${S.seq}`, () => Bd.P(6, M.SP_CAP).add(V(0, 0.3, 0)), "vec blue"),
      live(() => Bd.P(st.n, M.SP_ONE / M.spTime(st.n)).add(V(0.15, 0.42, 0)), () => (M.SP_ONE / M.spTime(st.n)).toFixed(2), "vec red"),
      live(() => V(x0, top + 0.75, 0), () => st.n > 1 ? `${st.n} processadores: ${M.spTime(st.n)} s` : `1 processador: ${M.spTime(1)} s`, 'board'),
      ...[0, M.SP_ONE / 2, M.SP_ONE].map(x => ({ cls: 'tick', html: `${x}`, at: () => V(x0 + x * u + 0.12, ay - 0.25, 0) })), mark("tempo (s)", () => V(x0 + M.SP_ONE * u + 1.4, ay - 0.25, 0), 'axis'));
    ups.push(s => {
      st = M.spAt(M.T(s, 'speed'));
      const g = st.grow * st.fade, per = Math.ceil(S.tasks / st.n) * S.each;
      bar(seqB[0], 0, 0, S.before, g); bar(seqB[1], 0, S.before + per, S.after, g);
      taskB.forEach((m, i) => bar(m, i % st.n, S.before + Math.floor(i / st.n) * S.each, S.each, g));
      dots.forEach((d, i) => { d.visible = i <= st.k; d.material = shadeMat(i === st.k ? 'red' : 'dark'); });
    });
  }

  // ---------- 4.3 distributed computing: one job, split across eight computers, results combined ----------
  {
    const D = M.DIST, ox = ST.dist, n = D.parts, c = V(ox, 0, 2.2);
    const ws = Array.from({ length: n }, (_, i) => { const a = Math.PI * (0.12 + 0.76 * i / (n - 1)); return V(ox - Math.cos(a) * 6.2, 0, 2.2 - Math.sin(a) * 4.6); });
    const wg = asm('workers', root, { title: "Oito computadores", sub: "cada um executa uma parte do programa sobre uma parte dos dados" });
    ws.forEach((p, i) => { device(wg, 'server', p, `Computador ${i + 1}`); setRod(rod(wg, { r: 0.04, pal: 'dark', tone: 'mid', name: "Enlace de rede" }), p.clone().setY(LIFT), c.clone().setY(LIFT)); });
    const hg = asm('coord', root, { title: "O coordenador", sub: "divide o trabalho e depois combina os resultados" });
    device(hg, 'laptop', c.clone().add(V(0, 0, 0.6)), "Coordenador");
    const jg = asm('job', root, { title: "O trabalho", sub: `${D.hours} horas de trabalho em um computador` });
    const slabs = Array.from({ length: n }, (_, i) => packet(jg, `Parte ${i + 1} dos dados`, 'red', [0.9, 0.2, 0.6]));
    const res = Array.from({ length: n }, (_, i) => packet(jg, `Resultado ${i + 1}`, 'blue', [0.32, 0.32, 0.32]));
    const stack = i => c.clone().add(V(-1.6, 0.12 + i * 0.22, 0.4)), pile = i => c.clone().add(V(1.5 + (i % 4) * 0.36, 0.18 + Math.floor(i / 4) * 0.34, 0.4));
    const tmp = V();
    let st = M.distAt(0);
    labels.push(live(() => V(ox - 5.4, -0.2, 4.6), () => st.done > 0.5 ? `concluído: ${D.each} h de trabalho cada um, ao mesmo tempo, + ${D.combine} h combinando = ${D.total} h` : st.work > 0 ? `cada computador trabalha na sua parte: ${D.each} h` : `um trabalho: ${D.hours} h em um único computador`, 'board'),
      mark('coordinator', () => c.clone().add(V(0, -0.4, 1.6))));
    ups.push(s => {
      st = M.distAt(M.T(s, 'dist'));
      slabs.forEach((m, i) => {
        const o = M.smooth(st.out * 1.4 - i * 0.05), w = st.work;
        m.position.copy(arc(tmp, stack(i), ws[i].clone().setY(1.65), o, 1.2));
        m.visible = w < 0.99; m.scale.set(1 - w * 0.9, 1, 1 - w * 0.9); if (st.fade < 1) m.scale.multiplyScalar(Math.max(st.fade, 0.01));
      });
      res.forEach((m, i) => {
        const b = M.smooth(st.back * 1.4 - i * 0.05);
        m.visible = st.work > 0.98 && st.fade > 0.01;
        m.position.copy(arc(tmp, ws[i].clone().setY(1.7), pile(i), b, 1.2));
      });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
const f1 = v => (Number.isInteger(v) ? v : v.toFixed(1));
