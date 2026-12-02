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
function network(parent, G, ox, { k = 1, oz = 0, name = id => `राउटर ${id}`, pal = 'dark' } = {}) {
  const at = (id, h = 0) => V(ox + G.at[id][0] * k, h, oz - G.at[id][1] * k);
  const links = {}, nodes = {};
  for (const [a, b] of G.links) { const m = rod(parent, { r: 0.045, pal, tone: 'mid', name: `लिंक ${a}–${b}` }); setRod(m, at(a, LIFT), at(b, LIFT)); links[M.ekey(a, b)] = m; m.userData.ends = [a, b]; }
  for (const id in G.at) nodes[id] = device(parent, (G.kind && G.kind[id]) || 'router', at(id), name(id));
  return { at, links, nodes };
}
// a packet: a small block that update() moves
function packet(parent, name, pal = 'red', [w, h, d] = [0.62, 0.42, 0.34]) {
  const m = part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name }); m.userData.home = null; return m;
}
// the links a packet has crossed, lit behind it as it goes
function trail(parent, n, pal = 'red', name = "लिया गया रास्ता") {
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
    const ng = asm('net0', root, { title: "दुकान और इंटरनेट", sub: "उसका नेटवर्क, एक गेटवे के ज़रिए ISP राउटरों से जुड़ा" });
    const net = network(ng, G, ox, { k, name: id => ({ P1: "चेकआउट टर्मिनल", P2: "चेकआउट टर्मिनल", S: "इन्वेंटरी सर्वर", G: "गेटवे राउटर", X: "भुगतान सर्वर" })[id] || "ISP राउटर" });
    part(ng, cyl(3.3, 0.05, 48), { pal: 'base', tone: 'faint', name: "दुकान का नेटवर्क", pos: [ox - 6.5 * k, 0.01, -0.8 * k], mat: shadeMat('base', { opacity: 0.7 }) });
    const pg = asm('pay0', root, { title: "एक कार्ड भुगतान", sub: "भुगतान सर्वर तक बाहर, और उत्तर वापस" });
    const back = [...M.ROUTE0].reverse(), tr = trail(pg, 5), tb = trail(pg, 5, 'blue', "स्वीकृति का रास्ता");
    const pk = packet(pg, "भुगतान अनुरोध"), ans = packet(pg, "स्वीकृति", 'blue');
    let st = M.openAt(0);
    labels.push(mark("दुकान का नेटवर्क", () => net.at('P1').add(V(0.6, 0, 2.6))), mark("इंटरनेट: ISP राउटर", () => net.at('I1', 1.6).add(V(1.4, 0, 0))),
      mark("भुगतान सर्वर", () => net.at('X', 2.0)), mark('gateway', () => net.at('G').add(V(0, -0.3, 1.2))),
      live(() => pk.visible ? pk.position.clone().add(V(0, 0.55, 0)) : null, () => "भुगतान अनुरोध", "vec red"),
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
    const rg = asm('triad', root, { title: "CIA त्रिकोण", sub: "सुरक्षित और भरोसेमंद नेटवर्क संचार का आधार" });
    const roof = part(rg, box(10.2, 0.5, 2.8, 0.04), { pal: 'paper', tone: 'mid', name: "सुरक्षित और भरोसेमंद नेटवर्क संचार" }); roof.userData.home = null;
    let st = M.ciaAt(0);
    const h = i => H * (1 - 0.28 * st.broken[i]);
    labels.push(...M.CIA.map((c, i) => mark(c.k, () => V(ox + xs[i], 0.3 + h(i) / 2, 0.95), 'board')),
      ...M.CIA.map((c, i) => mark(c.name.toLowerCase(), () => V(ox + xs[i], -0.1, 1.6))),
      mark("सुरक्षित, भरोसेमंद संचार", () => V(ox, 0.3 + H + 1.0, 0.4), 'board'),
      live(() => st.on > 0.5 ? V(ox, 0.3 + H + 1.9, 0.4) : null, () => st.k === 3 ? "तीनों एक साथ: सबसे बड़ा असर" : `${M.CIA[st.k].name.toLowerCase()} broken: ${M.CIA[st.k].signs[0]}`, "vec red"));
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
    const bg = asm('txbars', root, { title: "एक शनिवार के कार्ड भुगतान", sub: "एक काल्पनिक दुकान पर प्रति घंटे भुगतान" });
    const bars = Hs.tx.map((n, i) => { const m = part(bg, unitBox, { pal: 'base', tone: 'mid', name: `${M.clock(h0 + i)}–${M.clock(h0 + i + 1)}: ${n} भुगतान` }); m.scale.set(ux * 0.78, n * uy, 0.3); m.position.copy(B.P(h0 + i + 0.5, n / 2, 0.15)); return m; });
    const wg = asm('outwin', root, { title: "दो घंटे का आउटेज", sub: "उसमें हर भुगतान छूट जाता है" });
    const win = part(wg, unitBox, { pal: 'red', tone: 'lo', name: "आउटेज", mat: shadeMat('red', { opacity: 0.14 }) }); win.userData.home = null;
    let st = M.outageAt(0);
    labels.push(...B.tickLabels({ xName: 'hour', yName: "प्रति घंटे भुगतान" }),
      live(() => st.on > 0.3 ? B.P(h0 + 3, 185, 0.2) : null, () => `आउटेज ${M.clock(st.start)}–${M.clock(st.start + M.OUT.len)}${st.k ? ", शांत घंटे" : ", चरम घंटे"}: ${M.missed(st.start)} भुगतान छूटे`, "vec red"));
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
    const ng = asm('lan1', root, { title: "एक स्थानीय नेटवर्क और इंटरनेट", sub: "जुड़ता हुआ एक लैपटॉप, उसका गेटवे और एक DNS सर्वर" });
    const net = network(ng, G, ox, { k, name: id => ({ L: "लैपटॉप", L2: "लैपटॉप", L3: "फ़ोन", G: "गेटवे राउटर (और DHCP सर्वर)", I: "ISP राउटर", D: "DNS सर्वर" })[id] });
    const ag = asm('asks', root, { title: "प्रोटोकॉल संदेश", sub: "एक प्रश्न (लाल) और उसका उत्तर (नीला)" });
    const asks = [0, 1, 2].map(() => packet(ag, "प्रश्न")), ans = packet(ag, "उत्तर", 'blue');
    // each step's question paths and the answer's path
    const STEPS = [[[['L', 'G']], ['G', 'L']], [[['L', 'G', 'I', 'D']], ['D', 'I', 'G', 'L']], [[['L', 'G'], ['L', 'G', 'L2'], ['L', 'G', 'L3']], ['G', 'L']]];
    const ASK = ["DHCP: एक पता मिलेगा?", `DNS: ${M.DNS.name} कहाँ है?`, `ARP: ${M.DHCP.gw} किसके पास है?`];
    const ANS = [`DHCP: ${M.DHCP.ip} इस्तेमाल करो`, `DNS: ${M.DNS.ip}`, `ARP: ${M.MAC.gw}`];
    const cg = asm('card', root, { title: "लैपटॉप को क्या पता है", sub: "DHCP, DNS और ARP द्वारा भरा गया" });
    const c0 = V(ox - 7.4, 4.6, -5.4);
    board(cg, c0.clone().add(V(2.2, -0.9, -0.06)), 5.6, 2.6, "लैपटॉप को क्या पता है");
    let st = M.addressAt(0);
    const known = j => j < st.k || (j === st.k && st.ans > 0.95);
    const rows = () => [`IP address   ${known(0) ? M.DHCP.ip : '—'}`, `subnet mask  ${known(0) ? M.DHCP.mask : '—'}`, `gateway      ${known(0) ? M.DHCP.gw : '—'}`, `DNS server   ${known(0) ? M.DHCP.dns : '—'}`, `${M.DNS.name.padEnd(12)} ${known(1) ? M.DNS.ip : '—'}`, `gateway MAC  ${known(2) ? M.MAC.gw : '—'}`];
    labels.push(...rowsAt(6, c0, 0.36, rows), mark("own MAC " + M.MAC.laptop, () => net.at('L').add(V(0, -0.4, 1.3)), 'tick'),
      ...Object.entries({ L: 'laptop', G: "गेटवे · DHCP", I: "ISP राउटर", D: "DNS सर्वर" }).map(([id, nm]) => mark(nm, () => net.at(id, (net.nodes[id].userData.top || 1) + 0.4))),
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
    const lg = asm('lanes2', root, { title: "भेजने वाला और पाने वाला", sub: "डेटा के वही पाँच टुकड़े, दो बार" });
    zs.forEach(z => {
      device(lg, 'laptop', V(xa - 0.9, 0, z), "भेजने वाला"); device(lg, 'server', V(xb + 0.9, 0, z - 0.6), "पाने वाला");
      setRod(rod(lg, { r: 0.045, pal: 'dark', tone: 'mid', name: "कड़ी" }), V(xa - 0.3, LIFT, z), V(xb + 0.3, LIFT, z));
    });
    const tg = asm('tcp', root, { title: "TCP", sub: "कनेक्शन-उन्मुख: पावती मिलती है, और छूटने पर दोबारा भेजा जाता है" });
    const ug = asm('udp', root, { title: "UDP", sub: "कनेक्शन-रहित: तेज़, कुछ दोबारा नहीं भेजा जाता" });
    const pk = [0, 1].map(j => Array.from({ length: n }, (_, i) => packet(j ? ug : tg, `${j ? "UDP डेटाग्राम" : "TCP सेगमेंट"} ${i + 1}`)));
    const acks = Array.from({ length: n + 1 }, (_, i) => packet(tg, "पावती", 'blue', [0.4, 0.28, 0.28]));
    const re = packet(tg, `TCP सेगमेंट ${U.lost + 1}, दोबारा भेजा गया`);
    let t = 0;
    const fly = (t0, x0, x1, z, h = 0.5) => { const f = (t - t0) / U.trip; return f >= 0 && f <= 1 ? V(x0 + (x1 - x0) * f, h, z) : null; };
    const got = j => Array.from({ length: n }, (_, i) => i !== U.lost && t >= M.TU_SENT[i] + U.trip).filter(Boolean).length + (j === 0 && t >= M.TCP_DONE ? 1 : 0);
    labels.push(mark('TCP', () => V(xa - 0.9, 1.5, zs[0]), 'board'), mark('UDP', () => V(xa - 0.9, 1.5, zs[1]), 'board'),
      ...[0, 1].flatMap(j => pk[j].map((m, i) => live(() => m.visible ? m.position.clone().add(V(0, 0.48, 0)) : null, () => `${i + 1}`, 'val'))),
      live(() => re.visible ? re.position.clone().add(V(0, 0.48, 0)) : null, () => `${U.lost + 1}`, 'val'),
      ...[0, 1].map(j => live(() => V(xb + 2.4, 1.6, zs[j] - 0.6), () => `${n} में से ${got(j)} मिले`, j ? "vec grey" : "vec red")),
      live(() => t > M.TU_SENT[U.lost] + U.trip * U.lostAt && t < M.TU_SENT[U.lost] + U.trip * U.lostAt + 1.6 ? V(xa + (xb - xa) * U.lostAt, 1.3, 0.1) : null, () => "दोनों में खोया", "vec grey"),
      live(() => t > M.TU_SENT[U.lost] + U.timeout - 0.2 && t < M.TCP_RESEND + 0.8 ? V(xa, 1.3, zs[0] - 0.9) : null, () => `${U.lost + 1} की पावती नहीं: दोबारा भेजें`, "vec blue"));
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
    const og = asm('osi', root, { title: "OSI मॉडल", sub: "कार्य के आधार पर सात परतें" });
    const slabs = M.OSI.map(([n, nm]) => part(og, box(3.6, 0.5, 2.2, 0.03), { pal: 'paper', tone: 'mid', name: `परत ${n}: ${nm}`, pos: [xl, yOf(n), 0] }));
    const tg = asm('tcpip', root, { title: "TCP/IP मॉडल", sub: "चार परतें, OSI की सात से मेल खाती हुई" });
    M.TCPIP.forEach(([nm, ns]) => { const a = yOf(ns[0]), b = yOf(ns[ns.length - 1]); part(tg, box(3.2, b - a + 0.5, 2.2, 0.03), { pal: 'base', tone: 'mid', name: `${nm} परत`, pos: [xr, (a + b) / 2, 0] }); });
    const pg = asm('pdu', root, { title: "प्रोटोकॉल डेटा यूनिट", sub: "डेटा, हर परत पर और सूचना के साथ लपेटा हुआ" });
    const data = packet(pg, "डेटा", 'red', [0.9, 0.36, 0.36]);
    const heads = [4, 3, 2].map(n => packet(pg, `परत ${n} हेडर`, 'blue', [0.26, 0.36, 0.36])), trailer = packet(pg, "फ़्रेम ट्रेलर", 'blue', [0.18, 0.36, 0.36]);
    const bits = Array.from({ length: 16 }, (_, i) => packet(pg, "बिट", [1, 0, 1, 1, 0, 0, 1, 0][i % 8] ? 'ink' : 'paper', [0.14, 0.14, 0.14]));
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
    const sg = asm('tstack', root, { title: "जाँची जाने वाली परतें", sub: "हर परत पर क्या है" });
    M.TLAYERS.forEach(([nm, has], i) => part(sg, box(5.6, 0.6, 2.2, 0.03), { pal: i === M.FAULT ? 'base' : 'paper', tone: 'mid', name: `${nm}: ${has}`, pos: [ox, yOf(i), 0] }));
    part(sg, box(0.9, 0.5, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "फ़ायरवॉल", pos: [ox + 2.2, yOf(M.FAULT), 1.25] });
    const cg = asm('checker', root, { title: "जाँच", sub: "एक बार में एक परत, तरीके के क्रम में" });
    const ptr = part(cg, box(1.0, 0.5, 0.5, 0.08), { pal: 'red', tone: 'hi', name: "इस परत की जाँच" }); ptr.userData.home = null;
    let st = M.troubleAt(0);
    labels.push(...M.TLAYERS.map(([nm, has], i) => mark(`<b>${nm}</b> · ${has}`, () => V(ox - 0.2, yOf(i), 1.2))),
      ...M.TLAYERS.map((_, i) => live(() => { const j = st.seen.indexOf(i); return j >= 0 && (j < st.i || (j === st.i && st.found)) && st.fade > 0.5 ? V(ox + 4.8, yOf(i), 0.6) : null; }, () => i === M.FAULT ? "✕ खराबी: एक फ़ायरवॉल नियम" : "✓ ठीक", i === M.FAULT ? "vec red" : "vec grey")),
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
    const fg = asm('fs', root, { title: "फ़ाइल सिस्टम", sub: "रूट डायरेक्टरी, /, में नेस्टेड डायरेक्टरियाँ" });
    part(fg, box(10.6, 5.8, 0.08, 0.02), { pal: 'board', tone: 'faint', name: "फ़ाइल सिस्टम", pos: [tx + 1.1, ty + 0.8, -0.2] });
    for (const p in POS) {
      const dir = M.isDir(p), hidden = p.split('/').pop().startsWith('.');
      part(fg, box(dir ? 1.8 : 1.6, 0.5, 0.2, 0.04), { pal: dir ? 'paper' : 'base', tone: hidden ? 'faint' : 'mid', name: dir ? `डायरेक्टरी ${p}` : `फ़ाइल ${p}${hidden ? ' (hidden)' : ''}`, pos: at(p).toArray(), mat: hidden ? shadeMat('base', { opacity: 0.5 }) : undefined });
      if (p !== '/') { const up = p.slice(0, p.lastIndexOf('/')) || '/'; setRod(rod(fg, { r: 0.025, pal: 'ink', tone: 'lo', name: "इसमें है" }), at(up).add(V(0, -0.25, -0.05)), at(p).add(V(0, 0.25, -0.05))); }
    }
    const wg = asm('cwd', root, { title: "कार्यशील डायरेक्टरी", sub: "CLI अभी जहाँ है" });
    const here = part(wg, box(2.1, 0.74, 0.1, 0.04), { pal: 'red', tone: 'hi', name: "कार्यशील डायरेक्टरी" }); here.userData.home = null;
    const kg = asm('term', root, { title: "टर्मिनल", sub: "प्रॉम्प्ट, कमांड, आउटपुट" });
    const c0 = V(ox + 2.4, 3.5, 0.06);
    board(kg, V(ox + 5.6, 2.3, -0.02), 7.2, 3.4, "एक Linux टर्मिनल");
    let st = M.cliAt(0);
    const rows = () => M.transcript(st.k, st.done).map(r => r.o != null ? esc(r.o) : `<span class="c">${esc(r.p)}</span> ${esc(r.now ? r.c.slice(0, Math.ceil(st.typed * r.c.length)) : r.c)}`);
    labels.push(...Object.keys(POS).map(p => mark(p === '/' ? '/' : p.split('/').pop(), () => at(p).add(V(0, 0, 0.16)), 'val')), ...rowsAt(7, c0, 0.4, rows),
      live(() => V(tx + 1.1, ty + 4.2, 0), () => { const s = M.SESSION[st.k], p = st.move > 0.5 ? s.after : s.before; return `कार्यशील डायरेक्टरी ${p}`; }, 'board'));
    ups.push(s => {
      st = M.cliAt(M.T(s, 'cli'));
      const S = M.SESSION[st.k];
      here.position.copy(at(S.before).lerp(at(S.after), st.move)).add(V(0, 0, -0.1));
    });
  }

  // ---------- 4.3 SSH and SFTP: an encrypted session, then a file down (get) and a file up (put) ----------
  {
    const ox = ST.sftp, xa = ox - 5, xb = ox + 5, y = 0.75;
    const dg = asm('ends', root, { title: "स्थानीय और दूरस्थ", sub: `आपका कंप्यूटर, और ${M.SFTP.user}@${M.SFTP.host}` });
    device(dg, 'laptop', V(xa - 0.4, 0, 0.3), "स्थानीय डिवाइस"); device(dg, 'server', V(xb + 0.4, 0, 0), `दूरस्थ होस्ट ${M.SFTP.host}`);
    setRod(rod(dg, { r: 0.04, pal: 'dark', tone: 'mid', name: "नेटवर्क लिंक" }), V(xa + 0.3, y, 0), V(xb - 0.3, y, 0));
    const ng = asm('tunnel', root, { title: "एक SSH कनेक्शन", sub: `भीतर सब कुछ एन्क्रिप्टेड, पोर्ट ${M.SFTP.port}` });
    const tube = part(ng, cyl(0.42, 1, 36), { pal: 'blue', tone: 'lo', name: "SSH: एन्क्रिप्टेड", mat: shadeMat('blue', { opacity: 0.22 }), rot: [0, 0, Math.PI / 2] }); tube.userData.home = null;
    const fg2 = asm('files', root, { title: "get और put से स्थानांतरित फ़ाइलें", sub: "get से डाउनलोड, put से अपलोड" });
    const fGet = packet(fg2, M.SFTP.get, 'red', [0.5, 0.36, 0.06]), fPut = packet(fg2, M.SFTP.put, 'red', [0.5, 0.36, 0.06]);
    const tg = asm('term2', root, { title: "SFTP सत्र", sub: "स्थानीय CLI में टाइप किए गए कमांड" });
    board(tg, V(ox, 3.6, -2.4), 9.6, 4.2, "SFTP सत्र");
    let st = M.sftpAt(0);
    const rows = () => M.SFTP_LINES.slice(0, st.lines).map(([who, l]) => who === 'you' ? `<span class="r">${esc(l)}</span>` : esc(l));
    labels.push(...rowsAt(M.SFTP_LINES.length, V(ox - 4.5, 5.45, -2.32), 0.34, rows),
      mark("स्थानीय डिवाइस", () => V(xa - 0.4, -0.2, 1.4)), mark(`दूरस्थ होस्ट ${M.SFTP.host}`, () => V(xb + 0.4, -0.2, 1.2)),
      live(() => st.tunnel > 0.5 ? V(ox, y + 0.8, 0) : null, () => `SSH: एन्क्रिप्टेड · पोर्ट ${M.SFTP.port}`, "vec blue"),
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
    const ng = asm('lan2', root, { title: "एक घरेलू नेटवर्क और इंटरनेट", sub: `अंदर निजी पते, बाहर एक सार्वजनिक पता` });
    const net = network(ng, G, ox, { k, name: id => ({ H: `लैपटॉप ${N.priv}`, H2: `लैपटॉप ${N.peer}`, H3: "फ़ोन", G: "डिफ़ॉल्ट गेटवे (NAT)", W: `वेब सर्वर ${N.server}` })[id] || "ISP राउटर" });
    part(ng, cyl(3.0, 0.05, 48), { pal: 'base', tone: 'faint', name: "स्थानीय नेटवर्क 192.168.1.0/24", pos: [ox - 5.4 * k, 0.01, -1.1 * k], mat: shadeMat('base', { opacity: 0.7 }) });
    const pg = asm('natpk', root, { title: "एक पैकेट और उसका उत्तर", sub: "गेटवे पता बदल देता है" });
    const back = [...M.ROUTE_NAT].reverse(), pk = packet(pg, "बाहर जाता पैकेट"), rp = packet(pg, "उत्तर", 'blue');
    const tr = trail(pg, 4), tb = trail(pg, 4, 'blue', "उत्तर का रास्ता");
    const L = M.pathLen(G, M.ROUTE_NAT), dG = M.pathLen(G, M.ROUTE_NAT.slice(0, 2));
    let st = M.natAt(0);
    labels.push(mark(N.priv, () => net.at('H').add(V(1.0, -0.3, 1.0)), 'tick'), mark(N.peer, () => net.at('H2').add(V(0, -0.3, 1.2)), 'tick'),
      mark(`गेटवे: भीतर ${N.gw} · बाहर ${N.pub}`, () => net.at('G', 2.2).add(V(0.6, 0, -0.8))), mark(`वेब सर्वर ${N.server}`, () => net.at('W', 2.0)),
      mark("स्थानीय नेटवर्क 192.168.1.0/24", () => net.at('H').add(V(0.4, -0.3, 2.4))),
      live(() => pk.visible ? pk.position.clone().add(V(0, 1.0, 0)) : null, () => `${st.out < dG ? N.priv : N.pub} से ${N.server} तक`, "vec red"),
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
    const ng = asm('rnet', root, { title: "राउटर और लिंक मेट्रिक", sub: "हर लिंक की लागत; कम बेहतर है" });
    const net = network(ng, G, ox, { k, name: id => id === 'D' ? `गंतव्य नेटवर्क ${M.DEST.net}` : `राउटर ${id}` });
    const pg = asm('rpath', root, { title: "चुना गया रूट", sub: "सबसे कम कुल मेट्रिक" });
    const tr = trail(pg, 4), tb = trail(pg, 4, 'blue', "भीड़ के बाद का रूट"), pk = packet(pg, "पैकेट");
    const tg = asm('rtab', root, { title: "R1 की रूटिंग टेबल", sub: "गंतव्य, मास्क, अगला हॉप, इंटरफ़ेस, मेट्रिक" });
    const c0 = V(ox - 6.4, 4.6, -3.6);
    board(tg, V(ox - 0.1, 4.0, -3.7), 14.6, 2.0, "R1 की रूटिंग टेबल");
    let st = M.rtableAt(0);
    const cost = () => st.jam ? M.COST_JAM : M.COST;
    const rows = () => {
      const best = (st.jam ? M.BEST_JAM : M.BEST).p[1];
      return ["destination  mask         next hop    interface  metric", ...['R2', 'R3'].map(nh => { const l = `${M.DEST.net.padEnd(12)} ${M.DEST.mask.padEnd(12)} ${M.HOP[nh][0].padEnd(11)} ${M.HOP[nh][1].padEnd(10)} ${M.metricVia(nh, cost())}`; return nh === best ? `<span class="r">${l}  ◂ lowest</span>` : l; })];
    };
    labels.push(...rowsAt(3, c0, 0.42, rows),
      ...G.links.filter(([a, b]) => b !== 'D').map(([a, b]) => live(() => net.at(a, 0.5).lerp(net.at(b, 0.5), 0.5).add(V(0, 0.35, 0)), () => `${cost()[M.ekey(a, b)]}`, M.ekey(a, b) === M.JAM.link && st.jam ? "val लाल" : 'val')),
      ...['R1', 'R2', 'R3', 'R4', 'R5'].map(id => mark(id, () => net.at(id).add(V(0, -0.3, 1.0)), 'vec')),
      live(() => st.jam ? net.at('R3').lerp(net.at('R5'), 0.5).add(V(0, -0.3, 1.1)) : null, () => 'congestion', "vec red"),
      mark(`गंतव्य ${M.DEST.net}/${M.prefix(M.DEST.mask)}`, () => net.at('D', 2.0)));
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
    const hg = asm('hops', root, { title: "रास्ता, हॉप-दर-हॉप", sub: "आपका गेटवे, ISP राउटर, गंतव्य" });
    const P = i => i < 0 ? V(ox - 7.6, 0, 1.2) : V(xs(i), 0, zs(i));
    device(hg, 'laptop', P(-1), "आपका कंप्यूटर");
    M.HOPS.forEach(([ip], i) => device(hg, i === n - 1 ? 'server' : 'router', P(i), `हॉप ${i + 1}: ${ip}`));
    const lk = Array.from({ length: n }, (_, i) => { const m = rod(hg, { r: 0.045, pal: 'dark', tone: 'mid', name: `हॉप ${i + 1} तक लिंक` }); setRod(m, P(i - 1).setY(LIFT), P(i).setY(LIFT)); return m; });
    const xg = asm('tfail', root, { title: "विफलता का एक बिंदु", sub: `हॉप ${M.TRACE.fail} के बाद कोई उत्तर नहीं देता` });
    const cross = crossOf(xg, "विफल लिंक");
    const og = asm('tout', root, { title: "traceroute आउटपुट", sub: "हर हॉप की एक पंक्ति: उसका पता और तीन प्रतिक्रिया समय" });
    board(og, V(ox, 4.4, -3.2), 12.4, 3.6, "traceroute आउटपुट");
    const pr = packet(og, "परीक्षण यंत्र", 'red', [0.36, 0.26, 0.26]);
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
    const fg = asm('flat', root, { title: "एक फ़्लैट नेटवर्क", sub: "हर डिवाइस हर दूसरे से पहुँच-योग्य" });
    const cF = V(ox - 5.4, 0, 0.4); device(fg, 'switch', cF, "स्विच");
    const devF = ring(cF, L.n, 2.9).map((p, i) => { setRod(rod(fg, { r: 0.035, pal: 'dark', tone: 'lo', name: "तार" }), p.clone().setY(LIFT), cF.clone().setY(LIFT)); return device(fg, 'laptop', p, `कंप्यूटर ${i + 1}`); });
    const sg = asm('segd', root, { title: "एक सेगमेंटेड नेटवर्क", sub: "दो सेगमेंट, उनके बीच एक फ़ायरवॉल" });
    const cA = V(ox + 2.6, 0, 0.4), cB = V(ox + 8.0, 0, 0.4); device(sg, 'switch', cA, "स्विच, सेगमेंट 1"); device(sg, 'switch', cB, "स्विच, सेगमेंट 2");
    const devS = [...ring(cA, L.seg, 1.9), ...ring(cB, L.seg, 1.9)].map((p, i) => { setRod(rod(sg, { r: 0.035, pal: 'dark', tone: 'lo', name: "तार" }), p.clone().setY(LIFT), (i < L.seg ? cA : cB).clone().setY(LIFT)); return device(sg, 'laptop', p, `कंप्यूटर ${i + 1}`); });
    const wg = asm('fw', root, { title: "फ़ायरवॉल", sub: "एक एक्सेस कंट्रोल सीमा जो पार्श्व गमन को सीमित करती है" });
    const wx = (cA.x + cB.x) / 2;
    part(wg, box(0.4, 1.3, 1.8, 0.03), { pal: 'dark', tone: 'mid', name: "फ़ायरवॉल", pos: [wx, 0.65, 0.4] });
    [cA, cB].forEach(c => setRod(rod(wg, { r: 0.04, pal: 'dark', tone: 'mid', name: "कड़ी" }), c.clone().setY(LIFT), V(wx, LIFT, 0.4)));
    const bounce = packet(wg, "रोका गया ट्रैफ़िक", 'red', [0.36, 0.26, 0.26]);
    const paintDev = (g, on) => g.traverse(o => { if (o.isMesh) o.material = on ? MAT.red : MAT.paper; });
    let st = M.threatAt(0);
    labels.push(live(() => V(cF.x, 2.0, -2.6), () => `फ़्लैट: ${L.n} में से ${M.infected(st.t, false)} पर समझौता`, 'board'),
      live(() => V(wx, 2.4, -2.6), () => `सेगमेंटेड: ${L.n} में से ${M.infected(st.t, true)} पर समझौता`, 'board'), mark('firewall', () => V(wx, 1.7, 0.4), 'vec'));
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
    const lg = asm('line', root, { title: "ट्रैफ़िक", sub: "इंटरनेट से नेटवर्क के भीतर" });
    device(lg, 'router', V(xa, 0, z), "इंटरनेट राउटर"); device(lg, 'switch', V(xb, 0, z), "नेटवर्क स्विच");
    setRod(rod(lg, { r: 0.045, pal: 'dark', tone: 'mid', name: "कड़ी" }), V(xa + 0.4, LIFT, z), V(xb - 0.8, LIFT, z));
    const dg = asm('idsbox', root, { title: "IDS: घुसपैठ पहचान प्रणाली", sub: "ट्रैफ़िक की एक प्रति पर नज़र रखता है और अलर्ट देता है" });
    device(dg, 'server', V(xt, 0, z + 2.6), 'IDS');
    setRod(rod(dg, { r: 0.03, pal: 'dark', tone: 'lo', name: "ट्रैफ़िक की प्रति" }), V(xt, LIFT, z), V(xt, LIFT, z + 2.2));
    const ig = asm('ipswall', root, { title: "IPS: घुसपैठ रोकथाम प्रणाली", sub: "ट्रैफ़िक की जाँच करता है और जो संदिग्ध है उसे रोकता है" });
    part(ig, box(0.5, 1.5, 2.0, 0.04), { pal: 'paper', tone: 'mid', name: "IPS", pos: [xi, 0.75, z] });
    const pg = asm('stream', root, { title: "पैकेट", sub: "सामान्य (कागज़ी) और दुर्भावनापूर्ण (लाल)" });
    const pks = Array.from({ length: S.n }, (_, i) => packet(pg, S.bad.includes(i) ? "दुर्भावनापूर्ण पैकेट" : "पैकेट", S.bad.includes(i) ? 'red' : 'paper', [0.46, 0.32, 0.3]));
    const copies = Array.from({ length: S.n }, (_, i) => packet(dg, "IDS के लिए प्रति", S.bad.includes(i) ? 'red' : 'paper', [0.24, 0.18, 0.18]));
    const kg = asm('log', root, { title: "IDS/IPS लॉग", sub: "ख़तरे के संकेतक (लाल), प्रदर्शन के संकेतक (नीला)" });
    board(kg, V(ox, 4.0, -2.6), 13, 2.9, "IDS/IPS लॉग");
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
    const NAME = ["कार्य कंप्यूटर", "प्रिंटर", "थर्मोस्टैट", "कैमरा", "गेम सिस्टम", "मीडिया सर्वर", "लैपटॉप", "पट्टिका", "फ़ोन", "लैपटॉप"];
    const swg = asm('switch', root, { title: "स्विच", sub: `${M.PORTS} पोर्ट, हर एक VLAN ID के साथ कॉन्फ़िगर किया हुआ` });
    part(swg, box(13, 0.7, 1.4, 0.04), { pal: 'paper', tone: 'mid', name: "स्विच", pos: [ox, sy, sz] });
    for (let p = 1; p <= M.PORTS; p++) part(swg, box(0.5, 0.34, 0.06, 0.02), { pal: PAL[M.vlanOf(p)], tone: 'mid', name: `पोर्ट ${p}: VLAN ${M.vlanOf(p)}`, pos: [px(p), sy, sz + 0.71] });
    const dvg = asm('vdevs', root, { title: "डिवाइस", sub: "कार्य के आधार पर VLAN में समूहीकृत" });
    for (let p = 1; p <= M.PORTS; p++) { device(dvg, KIND[p - 1], V(px(p), 0, dz), `${NAME[p - 1]} (VLAN ${M.vlanOf(p)})`, PAL[M.vlanOf(p)]); setRod(rod(dvg, { r: 0.03, pal: 'dark', tone: 'lo', name: "तार" }), V(px(p), LIFT, dz - 0.4), V(px(p), sy - 0.2, sz + 0.72)); }
    const bg = asm('bcast', root, { title: "एक ब्रॉडकास्ट", sub: "केवल भेजने वाले के VLAN के पोर्टों तक पहुँचता है" });
    const copies = Array.from({ length: M.PORTS }, () => packet(bg, "ब्रॉडकास्ट फ़्रेम", 'red', [0.34, 0.26, 0.26]));
    const kg = asm('vbrief', root, { title: "show vlan brief", sub: "VLAN और उनके पोर्टों की पुष्टि करता है" });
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
    const hg = asm('hextets', root, { title: "एक IPv6 पता", sub: `${M.V6.per} बिट के ${M.V6.hextets} हेक्सटेट: ${M.V6.bits} बिट` });
    part(hg, box(17.6, 4.6, 0.08, 0.02), { pal: 'board', tone: 'faint', name: "एक IPv6 पता", pos: [ox, 1.6, -0.3] });
    const blocks = Array.from({ length: M.V6.hextets }, (_, i) => { const m = part(hg, unitBox, { pal: 'paper', tone: 'mid', name: `हेक्सटेट ${i + 1}: ${M.V6.per} बिट` }); m.userData.home = null; return m; });
    const zg = asm('zrun', root, { title: "शून्य हेक्सटेटों की सबसे लंबी शृंखला", sub: "एक बार :: के रूप में लिखी गई" });
    const zmark = part(zg, box(0.5, 0.7, 0.24, 0.04), { pal: 'red', tone: 'hi', name: '::' }); zmark.userData.home = null;
    let st = M.ipv6At(0), xs = [], ws = [];
    const parts = () => { const full = M.V6EX[st.k].split(':'), strip = full.map(h => h.replace(/^0+(?=.)/, '')); let i0 = -1, n = 0; for (let i = 0; i < strip.length;) { if (strip[i] !== '0') { i++; continue; } let j = i; while (j < strip.length && strip[j] === '0') j++; if (j - i > n) { i0 = i; n = j - i; } i = j; } return { full, strip, i0, n: n >= 2 ? n : 0 }; };
    const form = () => st.run > 0.5 ? M.compress(M.V6EX[st.k]) : st.lead > 0.5 ? parts().strip.join(':') : M.V6EX[st.k];
    labels.push(...blocks.map((m, i) => live(() => m.visible && m.scale.x > 0.3 ? m.position.clone().add(V(0, 0, 0.2)) : null, () => { const P = parts(); return st.lead > 0.5 ? P.strip[i] : P.full[i]; }, 'val')),
      ...blocks.slice(1).map((_, i) => live(() => { const P = parts(); const inRun = P.n && st.run > 0.5 && i + 1 >= P.i0 && i + 1 <= P.i0 + P.n; return !inRun && xs.length ? V((xs[i] + ws[i] / 2 + xs[i + 1] - ws[i + 1] / 2) / 2, y, 0.1) : null; }, () => ':', 'val')),
      live(() => zmark.visible ? zmark.position.clone().add(V(0, 0, 0.2)) : null, () => '::', 'val'),
      live(() => V(ox - 3.2, y + 1.6, 0), () => form(), 'board'),
      mark(`${M.V6.hextets} हेक्सटेट × ${M.V6.per} बिट = ${M.V6.bits} बिट`, () => V(ox, y - 1.0, 0), 'mark'));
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
    const ng = asm('rnet2', root, { title: "रिडंडेंसी वाला नेटवर्क", sub: "दो राउटर, बाहर जाने के दो रास्ते, बैकअप बिजली" });
    const net = network(ng, G, ox, { k, name: id => ({ S: "नेटवर्क स्विच", R1: "प्राथमिक राउटर", R2: "द्वितीयक राउटर", I: 'ISP', M: "मोबाइल या सैटेलाइट लिंक", X: "इंटरनेट पर सर्वर" })[id] });
    const ug = asm('ups', root, { title: "UPS", sub: "अबाधित विद्युत आपूर्ति: एक बैटरी जो बिजली जाने पर कार्यभार सँभालती है" });
    const ups0 = net.at('S').add(V(-0.4, 0, 2.6));
    part(ug, box(1.0, 0.8, 0.7, 0.05), { pal: 'paper', tone: 'mid', name: "UPS", pos: ups0.clone().setY(0.4).toArray() });
    setRod(rod(ug, { r: 0.03, pal: 'dark', tone: 'lo', name: "स्विच और राउटरों को बिजली" }), ups0.clone().setY(LIFT), net.at('S', LIFT));
    const mains = rod(ug, { r: 0.03, pal: 'dark', tone: 'mid', name: "मुख्य बिजली" }); setRod(mains, ups0.clone().add(V(-2.4, LIFT, 0)), ups0.clone().setY(LIFT));
    const ucell = part(ug, box(0.6, 0.2, 0.06, 0.02), { pal: 'dark', tone: 'mid', name: "UPS बैटरी" }); ucell.userData.home = null; ucell.position.copy(ups0).add(V(0, 0.45, 0.36));
    const fg = asm('failpt', root, { title: "क्या विफल हुआ", sub: "और किसने कार्यभार सँभाला" });
    const cross = crossOf(fg, "विफल");
    const pg = asm('flow', root, { title: "ट्रैफ़िक", sub: "सामान्य रास्ते पर लाल, बैकअप पर नीला" });
    const pool = Array.from({ length: 6 }, () => packet(pg, "पैकेट", 'red', [0.42, 0.3, 0.28]));
    let st = M.redundAt(0);
    labels.push(...Object.entries({ S: 'switch', R1: "प्राथमिक राउटर", R2: "द्वितीयक राउटर", I: 'ISP', M: "मोबाइल / सैटेलाइट", X: "इंटरनेट" }).map(([id, nm]) => mark(nm, () => net.at(id, (net.nodes[id].userData.top || 1) + 0.45))),
      mark('UPS', () => ups0.clone().add(V(0, 1.3, 0))),
      live(() => V(ox, 3.6, -3.0), () => `${M.FAILS[st.k][0]}: ${M.FAILS[st.k][1]}`, 'board'),
      live(() => st.k > 0 && st.on > 0.5 ? V(ox - 3.6, 2.6, -2.4) : null, () => `मॉनिटरिंग अलर्ट: ${M.FAILS[st.k][0]}`, "vec red"));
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
