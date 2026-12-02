// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A SOHO network stands
// on the table: paper devices (gateway, switch, computers, printer, NAS, phones, IoT things) joined by ink cables
// (solid) and wireless links (dashed), with packets as small blocks moving along them. Command-line output is set on
// paper boards in a mono face (labels, class cli).
// Color code: red is what the page is about (the fault, the reply, the bits being read, the host ID, the attack, the
// rule that matched); blue the second thing (a green indicator light, the request, the OUI, the network ID, the
// leases, the segment walls). Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { soho: 0, lights: 40, ping: 80, ipcfg: 120, mac: 160, cam: 200, ipv4: 240, mask: 280, kinds: 320, arp: 360, endpoints: 400, media: 440, dhcp: 480, ai: 520, server: 560, lateral: 600, firewall: 640, zones: 680 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const LIFT = 0.12;                                       // cables run just above the table; packets ride higher
const TAU = Math.PI * 2;
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const MAT = { red: shadeMat('red'), blue: shadeMat('blue'), paper: shadeMat('paper'), dark: shadeMat('dark'), base: shadeMat('base'), ink: shadeMat('ink') };

// a device standing on the table at pos (its foot). Kinds: laptop desktop phone tablet server nas printer router switch
// ap tv camera thermostat speaker console voip pos watch handheld isp modem cloud
function device(parent, kind, pos, name, pal = 'paper') {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  const D = (geo, o) => part(g, geo, { pal: 'dark', tone: 'lo', name, ...o });
  let top = 0.8;
  switch (kind) {
    case 'laptop': P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); top = 0.9; break;
    case 'desktop': P(box(1.1, 0.72, 0.06, 0.02), { pos: [0, 0.62, 0] }); P(box(0.1, 0.26, 0.1), { pos: [0, 0.13, 0] }); P(box(0.5, 0.03, 0.34), { pos: [0, 0.015, 0] }); P(box(0.34, 0.8, 0.7, 0.02), { pos: [0.85, 0.4, -0.05] }); top = 1.1; break;
    case 'phone': P(box(0.44, 0.8, 0.07, 0.04), { pos: [0, 0.42, 0], rot: [-0.2, 0, 0] }); top = 0.9; break;
    case 'tablet': P(box(0.74, 1.0, 0.07, 0.04), { pos: [0, 0.52, 0], rot: [-0.25, 0, 0] }); top = 1.15; break;
    case 'server': P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) D(box(0.56, 0.05, 0.02, 0.01), { pos: [0, 0.38 + 0.32 * i, 0.37] }); top = 1.5; break;
    case 'nas': P(box(0.72, 0.84, 0.8, 0.04), { pos: [0, 0.42, 0] }); for (let i = 0; i < 2; i++) D(box(0.26, 0.6, 0.02, 0.01), { pos: [-0.16 + 0.32 * i, 0.44, 0.41] }); top = 1.0; break;
    case 'printer': P(box(1.0, 0.42, 0.72, 0.04), { pos: [0, 0.21, 0] }); P(box(0.62, 0.03, 0.34), { pal: 'board', pos: [0, 0.44, -0.12], rot: [0.5, 0, 0] }); D(box(0.6, 0.04, 0.03), { pos: [0, 0.3, 0.37] }); top = 0.75; break;
    case 'router': P(box(1.0, 0.2, 0.66, 0.04), { pos: [0, 0.1, 0] }); [-0.34, 0.34].forEach(x => P(cyl(0.03, 0.6, 8), { pos: [x, 0.5, -0.28] })); top = 0.95; break;
    case 'switch': P(box(1.7, 0.22, 0.64, 0.03), { pos: [0, 0.11, 0] }); for (let i = 0; i < 4; i++) D(box(0.2, 0.12, 0.02, 0.01), { pos: [-0.6 + 0.4 * i, 0.1, 0.33] }); top = 0.5; break;
    case 'ap': P(cyl(0.46, 0.1, 40), { pos: [0, 0.6, 0] }); P(cyl(0.05, 0.55, 10), { pos: [0, 0.28, 0] }); P(cyl(0.22, 0.04, 24), { pos: [0, 0.02, 0] }); top = 0.95; break;
    case 'tv': P(box(1.7, 1.0, 0.06, 0.02), { pos: [0, 0.75, 0] }); P(box(0.12, 0.25, 0.08), { pos: [0, 0.13, 0] }); P(box(0.7, 0.03, 0.3), { pos: [0, 0.015, 0] }); top = 1.4; break;
    case 'camera': P(cyl(0.2, 0.1, 20), { pos: [0, 0.05, 0] }); P(cyl(0.04, 0.4, 8), { pos: [0, 0.3, 0] }); P(box(0.32, 0.3, 0.62, 0.08), { pos: [0, 0.62, 0.08] }); D(cyl(0.1, 0.04, 16), { pos: [0, 0.62, 0.4], rot: [Math.PI / 2, 0, 0] }); top = 1.0; break;
    case 'thermostat': P(cyl(0.12, 0.1, 16), { pos: [0, 0.05, 0] }); P(cyl(0.34, 0.12, 36), { pos: [0, 0.5, 0], rot: [Math.PI / 2, 0, 0] }); P(cyl(0.04, 0.28, 8), { pos: [0, 0.2, 0] }); top = 0.95; break;
    case 'speaker': P(cyl(0.26, 0.62, 32), { pos: [0, 0.31, 0] }); D(cyl(0.2, 0.02, 24), { pos: [0, 0.63, 0] }); top = 0.85; break;
    case 'console': P(box(0.9, 0.18, 0.62, 0.04), { pos: [0, 0.09, 0] }); P(box(0.5, 0.1, 0.3, 0.05), { pos: [0.1, 0.05, 0.62] }); top = 0.5; break;
    case 'voip': P(box(0.64, 0.14, 0.52, 0.04), { pos: [0, 0.1, 0], rot: [0.25, 0, 0] }); P(box(0.18, 0.13, 0.6, 0.05), { pos: [-0.2, 0.26, 0], rot: [0.25, 0, 0] }); top = 0.6; break;
    case 'pos': P(box(0.56, 0.22, 0.6, 0.04), { pos: [0, 0.11, 0] }); P(box(0.56, 0.44, 0.05, 0.02), { pos: [0, 0.5, -0.1], rot: [-0.3, 0, 0] }); top = 0.9; break;
    case 'watch': P(new THREE.TorusGeometry(0.22, 0.05, 10, 28), { pos: [0, 0.27, 0] }); P(box(0.3, 0.3, 0.1, 0.05), { pos: [0, 0.27, 0.2] }); top = 0.65; break;
    case 'handheld': P(box(0.86, 0.38, 0.07, 0.06), { pos: [0, 0.24, 0], rot: [-0.35, 0, 0] }); D(box(0.42, 0.26, 0.02), { pos: [0, 0.25, 0.05], rot: [-0.35, 0, 0] }); top = 0.6; break;
    case 'isp': P(box(1.0, 1.7, 1.0, 0.03), { pal: 'base', pos: [0, 0.85, 0] }); for (let i = 0; i < 3; i++) D(box(0.6, 0.12, 0.02), { pos: [0, 0.5 + 0.4 * i, 0.51] }); top = 2.0; break;
    case 'modem': P(box(0.3, 0.8, 0.7, 0.03), { pos: [0, 0.4, 0] }); top = 1.0; break;
    case 'cloud': [[0, 0.5, 0, 0.62], [-0.62, 0.36, 0.1, 0.44], [0.64, 0.36, 0, 0.48], [0.1, 0.32, 0.4, 0.4]].forEach(([x, y, z, r]) => P(new THREE.SphereGeometry(r, 24, 16), { pal: 'base', tone: 'lo', pos: [x, y, z] })); top = 1.3; break;
  }
  g.userData.top = top;
  return g;
}
// a packet: a small block that update() moves
function packet(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) {
  const m = part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name }); m.userData.home = null; return m;
}
// a cable: an ink rod just above the table
const cable = (parent, a, b, name, { r = 0.045, pal = 'dark', tone = 'mid' } = {}) => { const m = rod(parent, { r, pal, tone, name }); setRod(m, a.clone().setY(LIFT), b.clone().setY(LIFT)); return m; };
// a wireless link: a dashed line (the diagram convention), dashes of length 0.32 with gaps of 0.22
function dashed(parent, a, b, name, { pal = 'dark', h = 0.5 } = {}) {
  const A = a.clone().setY(h), B = b.clone().setY(h), L = A.distanceTo(B), n = Math.max(2, Math.floor(L / 0.54)), out = [];
  for (let i = 0; i < n; i++) { const m = rod(parent, { r: 0.03, pal, tone: 'mid', name }); setRod(m, A.clone().lerp(B, i / n), A.clone().lerp(B, Math.min(1, (i + 0.6) / n))); out.push(m); }
  return out;
}
// expanding signal rings around an antenna: update with ring(t) (period p seconds)
function rings(parent, at, name, { n = 3, r = 1.6, p = 2, pal = 'blue' } = {}) {
  const rs = Array.from({ length: n }, () => { const m = part(parent, new THREE.TorusGeometry(1, 0.025, 6, 48), { pal, tone: 'faint', name, rot: [Math.PI / 2, 0, 0], mat: shadeMat(pal, { opacity: 0.6 }) }); m.userData.home = null; m.position.copy(at); return m; });
  return t => rs.forEach((m, i) => { const u = M.frac(t / p + i / n); m.scale.setScalar(0.2 + u * r); m.material.uniforms.uOpacity.value = 0.65 * (1 - u); });
}
// a board standing on the table facing the camera, for command-line output: left-top corner at (x, y, z)
const board = (parent, [x, y, z], w, h, name) => part(parent, box(w, h, 0.06, 0.02), { pal: 'board', tone: 'lo', name, pos: [x + w / 2, y - h / 2, z] });
// n mono lines on a board, line i from text(i) (HTML), null leaves it out
const cliLines = (n, [x, y, z], text, lh = 0.36) => Array.from({ length: n }, (_, i) => ({ cls: 'cli', html: '', at: () => (text(i) == null ? null : V(x + 0.22, y - 0.3 - i * lh, z + 0.06)), text: () => text(i) ?? '' }));
// a point along a polyline of points, u in 0..1 of its length
function alongPts(pts, u, out = V()) {
  const L = pts.slice(1).reduce((s, p, i) => s + p.distanceTo(pts[i]), 0);
  let d = Math.min(Math.max(u, 0), 1) * L;
  for (let i = 0; i < pts.length - 1; i++) { const l = pts[i].distanceTo(pts[i + 1]); if (d <= l || i === pts.length - 2) return out.lerpVectors(pts[i], pts[i + 1], l ? Math.min(d / l, 1) : 0); d -= l; }
  return out.copy(pts[0]);
}
const arc = (out, a, b, u, h) => out.lerpVectors(a, b, u).setY(out.y + Math.sin(Math.PI * u) * h);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the opener and 2.2.D: a SOHO network; the diagram look adds every address ----------
  {
    const ox = ST.soho, at = d => V(ox + d.at[0], 0, d.at[1]);
    const ng = asm('net', root, { title: "SOHO 網路", sub: "一個區域網路、少數使用者、通往 ISP 的一條連線" });
    const gg = asm('gateway', root, { title: "無線閘道器", sub: "數據機、路由器、交換器和存取點合一" });
    const nodes = {};
    for (const d of M.SOHO) if (d.id !== 'gw') nodes[d.id] = device(ng, d.kind === 'isp' ? 'isp' : d.kind, at(d), d.name);
    // the gateway, built of its four parts so that it breaks down into them
    const G = at(M.sohoById('gw'));
    const gw = new THREE.Group(); gw.position.copy(G); gg.add(gw);
    part(gw, box(1.3, 0.24, 0.8, 0.04), { name: "數據機:連接到 ISP", pos: [0, 0.12, 0], ex: [0, 0, 1.6] });
    part(gw, box(1.3, 0.2, 0.8, 0.04), { name: "路由器:在網路之間導引資料", pos: [0, 0.36, 0], ex: [-1.8, 0.4, 0] });
    part(gw, box(1.3, 0.18, 0.8, 0.04), { name: "交換器:連接有線裝置", pos: [0, 0.56, 0], ex: [1.8, 0.4, 0] });
    for (let i = 0; i < 4; i++) part(gw, box(0.16, 0.08, 0.02), { pal: 'dark', tone: 'lo', name: "交換器:連接有線裝置", pos: [-0.42 + 0.28 * i, 0.56, 0.41], ex: [1.8, 0.4, 0] });
    [-0.4, 0, 0.4].forEach(x => part(gw, cyl(0.035, 0.7, 8), { name: "無線存取點", pos: [x, 1.0, -0.3], ex: [0, 1.4, -0.6] }));
    const ring = rings(gg, G.clone().setY(1.3), "無線訊號", { r: 1.5 });
    // the links: coax from the ISP, solid cables, dashed wireless
    const lg = ng, P = id => (id === 'gw' ? G : at(M.sohoById(id)));
    const paths = {};
    for (const [a, b, kind] of M.SOHO_LINKS) {
      if (kind === 'wireless') dashed(lg, P(a), P(b), `無線連結:${M.sohoById(b).name}`);
      else cable(lg, P(a), P(b), kind === 'coax' ? "來自 ISP 的同軸電纜" : `乙太網路線:${M.sohoById(b).name}`, kind === 'coax' ? { r: 0.07, pal: 'ink' } : {});
      paths[`${a}-${b}`] = kind;
    }
    // packets along the three flows; wireless hops ride at the dashes' height
    const fg = asm('flows', root, { title: "共用的流量", sub: "同一個網路上的三段對話" });
    const pks = M.FLOWS.map((f, i) => packet(fg, `封包:${M.sohoById(f[0]).name} 到 ${M.sohoById(f[f.length - 1]).name}`));
    const pts = M.FLOWS.map(f => f.map(id => P(id).clone().setY(0.42)));
    let t = 0, doc = 0;
    const lbl = d => d.id === 'isp' ? 'ISP' : d.name;
    labels.push(...M.SOHO.map(d => mark(lbl(d), () => P(d.id).clone().add(V(0, (d.id === 'gw' ? 1.6 : nodes[d.id]?.userData.top ?? 1) + 0.3, 0)))),
      ...M.SOHO.filter(d => d.mac).map(d => live(() => doc > 0.5 ? P(d.id).clone().add(V(0.7, 0.1, 0.75)) : null, () => `${d.ip ? `${d.ip}<br>` : ''}${d.mac}`, 'cli')),
      live(() => doc > 0.5 ? V(ox - 7.6, 0.4, 4.6) : null, () => "—— 有線    - - - 無線    ━━ 同軸", 'cli'),
      live(() => doc > 0.5 ? null : V(ox - 7.6, 0.4, 4.6), () => "小型辦公室/家用辦公室(SOHO)網路", 'board'));
    ups.push((s, look) => {
      t = M.T(s, 'soho'); doc = look.doc || 0;
      ring(t);
      M.FLOWS.forEach((f, i) => { const u = M.frac(t / M.FLOW_EVERY + i / 3), m = pks[i]; m.visible = u < 0.82 && doc < 0.5; if (m.visible) alongPts(pts[i], u / 0.82, m.position); });
    });
  }

  // ---------- 2.1 indicator lights: a damaged cable replaced, a loose one reseated ----------
  {
    const ox = ST.lights, n = M.LIGHTS.ports, sx = i => ox - 1.5 + i, swZ = -1.2;
    const sg = asm('sw4', root, { title: "交換器", sub: `${n} 個連接埠,每個上方有一個燈` });
    part(sg, box(4.6, 0.6, 1.2, 0.05), { name: "開關", pos: [ox, 0.3, swZ] });
    for (let i = 0; i < n; i++) part(sg, box(0.46, 0.3, 0.04, 0.02), { pal: 'dark', tone: 'lo', name: `連接埠 ${i + 1}`, pos: [sx(i), 0.24, swZ + 0.6] });
    const lg = asm('leds', root, { title: "指示燈", sub: "綠燈正常 · 紅燈或橘燈故障 · 熄滅沒有連線" });
    const leds = Array.from({ length: n }, (_, i) => part(lg, box(0.2, 0.1, 0.06, 0.02), { pal: 'blue', tone: 'hi', name: `燈號,連接埠 ${i + 1}`, pos: [sx(i), 0.5, swZ + 0.62] }));
    const cg = asm('cables', root, { title: "乙太網路線", sub: "每台電腦各一條" });
    const pcs = Array.from({ length: n }, (_, i) => device(cg, 'desktop', V(ox - 4.5 + 3 * i, 0, 2.6), `電腦 ${i + 1}`));
    const plug = i => V(sx(i), LIFT, swZ + 0.7), far = i => V(ox - 4.5 + 3 * i + 0.85, LIFT, 2.6);
    const cs = Array.from({ length: n }, (_, i) => rod(cg, { r: 0.05, pal: 'dark', tone: 'mid', name: `乙太網路線 ${i + 1}` }));
    const plugs = Array.from({ length: n }, (_, i) => { const m = part(cg, box(0.3, 0.2, 0.36, 0.03), { name: `接頭 ${i + 1}` }); m.userData.home = null; return m; });
    const cut = part(cg, box(0.14, 0.14, 0.14, 0.03), { pal: 'red', tone: 'hi', name: "受損的部分" }); cut.userData.home = null;
    let t = 0;
    const word = { steady: 'steady', flash: 'flashing', red: 'red', off: 'unlit' }, hue = { steady: 'blue', flash: 'blue', red: 'red', off: 'grey' };
    labels.push(...Array.from({ length: n }, (_, i) => mark(`${i + 1}`, () => V(sx(i), 0.82, swZ + 0.62), 'tick')),
      // one label per port and colour; only the one matching the light's state shows
      ...Array.from({ length: n }, (_, i) => ['blue', 'red', 'grey'].map(h => live(() => (hue[M.ledAt(i, t)] === h ? V(sx(i) + 0.05, 1.45, swZ + 0.6) : null), () => word[M.ledAt(i, t)], `vec ${h}`))).flat(),
      live(() => V(ox - 5, 2.4, swZ - 0.4), () => { const e = M.LIGHTS.events.find(x => t >= x.fail - 0.2 && t < x.fix + 1.6); return e ? (t < e.fix ? `連接埠 ${e.port + 1}:${M.LED_MEANS[e.state]}` : `連接埠 ${e.port + 1}:用 ${e.fixWith} 修好`) : "所有連接埠:運作正常"; }, 'board'));
    ups.push(s => {
      t = M.T(s, 'lights');
      for (let i = 0; i < n; i++) {
        const st = M.ledAt(i, t);
        leds[i].material = st === 'red' ? MAT.red : st === 'off' ? MAT.base : st === 'flash' && M.frac(t * M.LIGHTS.flashHz) > 0.5 ? MAT.paper : MAT.blue;
        // the loose cable slides out of its port, then is reseated
        const e = M.LIGHTS.events.find(x => x.port === i), out = e && e.state === 'off' ? M.gb(t, e.fail - 0.4, e.fail, e.fix - 0.6, e.fix) : 0;
        const A = plug(i).add(V(0, 0, out * 0.7));
        plugs[i].position.copy(A).add(V(0, 0.06, 0.05));
        setRod(cs[i], A, far(i));
        if (e && e.state === 'red') { const bad = t >= e.fail && t < e.fix; cs[i].material = bad ? MAT.red : MAT.dark; cut.visible = bad; cut.position.copy(A.clone().lerp(far(i), 0.5)); }
      }
    });
  }

  // ---------- 2.1 ping 8.8.8.8: wireless far from the access point, then wired ----------
  {
    const ox = ST.ping, z = 0.8;
    const pg = asm('pinger', root, { title: "通往網際網路的路徑", sub: "筆電、存取點、閘道器、ISP" });
    const lap = device(pg, 'laptop', V(ox - 6.4, 0, z), "筆電");
    part(pg, box(0.18, 1.6, 2.6, 0.02), { pal: 'base', tone: 'lo', name: "房間之間的牆", pos: [ox - 4.6, 0.8, z - 0.2] });
    const apP = V(ox - 3.2, 0, z), gwP = V(ox - 0.6, 0, z), cloudP = V(ox + 2.2, 0, z), srv = V(ox + 5, 0, z);
    device(pg, 'ap', apP, "無線存取點"); device(pg, 'router', gwP, "閘道器"); device(pg, 'cloud', cloudP, "網際網路");
    device(pg, 'server', srv, `Google 公用伺服器 ${M.PING.host}`);
    const ring = rings(pg, apP.clone().setY(0.62), "無線訊號", { r: 1.5 });
    cable(pg, apP, gwP, "纜線"); cable(pg, gwP, cloudP, "通往 ISP"); cable(pg, cloudP, srv, "網際網路層");
    const lapCable = rod(pg, { r: 0.045, pal: 'dark', tone: 'mid', name: "乙太網路線" });
    const eg = asm('echo', root, { title: "回應請求與回應", sub: "每次往返都計時" });
    const req = packet(eg, "回應請求", 'blue'), rep = packet(eg, "回應", 'red');
    const cg = asm('pingcli', root, { title: "命令提示字元", sub: `ping ${M.PING.host}` });
    const B0 = [ox - 6.2, 4.4, -2.6];
    board(cg, B0, 10.6, 3.4, "命令提示字元");
    let p = M.pingAt(0), dock = 0;
    const st = () => M.PING_STATS[p.r], ms = () => M.PING.runs[p.r].ms;
    labels.push(...cliLines(8, B0, i => {
      if (i === 0) return `C:\\&gt; ping ${M.PING.host}`;
      if (i === 1) return `Pinging ${M.PING.host} with ${M.PING.bytes} bytes of data:`;
      if (i < 6) { const k = i - 2; if (k >= p.shown) return null; const m = ms()[k], line = esc(M.replyLine(m)); return m === null || m > M.PING.slow ? `<span class="r">${line}</span>` : line; }
      if (!p.done) return null;
      const S = st();
      return i === 6 ? `Packets: Sent = ${S.sent}, Received = ${S.received}, Lost = ${S.lost} (${S.loss}% loss),` : `Minimum = ${S.min}ms, Maximum = ${S.max}ms, Average = ${S.avg}ms`;
    }),
      mark('8.8.8.8', () => srv.clone().setY(2.0), 'cli'),
      live(() => lap.position.clone().add(V(0, 1.4, 0.2)), () => (p.r ? 'wired' : "Wi-Fi,隔了兩個房間"), "vec grey"));
    const lapAt = [V(ox - 6.4, 0, z), V(ox - 1.2, 0, z + 2.4)];
    ups.push(s => {
      const t = M.T(s, 'ping'); p = M.pingAt(t); ring(t);
      dock = p.r ? M.gb(p.w, 0.1, 1.0, M.RUN.ping / 2 - 0.9, M.RUN.ping / 2 - 0.05) : 0;
      lap.position.lerpVectors(lapAt[0], lapAt[1], dock);
      setRod(lapCable, lap.position.clone().setY(LIFT), gwP.clone().setY(LIFT)); lapCable.visible = dock > 0.98;
      const L = lap.position.clone().setY(0.5), pts = (p.r ? [L, gwP, cloudP, srv] : [L, apP, gwP, cloudP, srv]).map(q => q.clone().setY(0.55));
      req.visible = rep.visible = false;
      for (const e of p.echoes) {
        if (e.u < 0 || e.u >= 1) continue;
        if (e.lost) { const u = e.u * 2.2 / 1.2; if (u < 1) { req.visible = true; alongPts(pts, u * 0.45, req.position); req.scale.setScalar(Math.max(0.01, 1 - u)); } continue; }
        req.scale.setScalar(1);
        if (e.u < 0.5) { req.visible = true; alongPts(pts, e.u * 2, req.position); } else { rep.visible = true; alongPts(pts, 2 - e.u * 2, rep.position); }
      }
    });
  }

  // ---------- 2.1 ipconfig: an APIPA address, released and renewed; then a ping to verify ----------
  {
    const ox = ST.ipcfg, z = 1.0, L = V(ox - 4.4, 0, z), R = V(ox + 4.4, 0, z);
    const lg = asm('ipclaptop', root, { title: "筆電", sub: "沒有從 DHCP 取得位址" });
    device(lg, 'laptop', L, "筆電");
    const rg = asm('dhcpsrv', root, { title: "路由器的 DHCP 伺服器", sub: "自動指派 IP" });
    device(rg, 'router', R, "附有 DHCP 伺服器的路由器");
    dashed(rg, L, R, "無線連結");
    const kg = asm('lease', root, { title: "DHCP 交換過程", sub: "一個請求,然後得到一個位址" });
    const ask = packet(kg, "DHCP 請求", 'blue'), give = packet(kg, `DHCP: ${M.IPC.ip}`, 'red');
    const cg = asm('ipccli', root, { title: "ipconfig", sub: "IP 設定" });
    const B0 = [ox - 5.6, 4.2, -2.6];
    board(cg, B0, 11.6, 3.0, "命令提示字元");
    let c = M.ipcAt(0);
    const conf = (a, b, c3) => [`   ${a}`, `   Subnet Mask . . . . . . . . . . . : ${b}`, `   Default Gateway . . . . . . . . . : ${c3}`];
    const screenA = [`C:\\&gt; ipconfig`, "Wireless LAN adapter Wi-Fi:", ...conf(`<span class="r">Autoconfiguration IPv4 Address. . : ${M.IPC.apipa}</span>`, M.IPC.apipaMask, ''), "C:\\&gt; ipconfig /release", "C:\\&gt; ipconfig /renew"];
    const screenB = [`C:\\&gt; ipconfig`, "Wireless LAN adapter Wi-Fi:", ...conf(`IPv4 Address. . . . . . . . . . . : <span class="r">${M.IPC.ip}</span>`, M.IPC.mask, M.IPC.gw), `C:\\&gt; ping ${M.PING.host}`, esc(M.replyLine(M.PING.runs[1].ms[0]))];
    labels.push(...cliLines(7, B0, i => {
      if (c.k < 3) return i < 5 || i - 4 <= c.k ? screenA[i] : null;
      return i < 5 || (c.k === 4 && (i === 5 || c.w > 1.4)) ? screenB[i] : null;
    }),
      live(() => L.clone().add(V(0, 1.3, 0.3)), () => (c.k >= 3 ? M.IPC.ip : c.k >= 1 ? "沒有位址" : M.IPC.apipa), 'cli'),
      mark("DHCP 伺服器", () => R.clone().add(V(0, 1.3, 0.3))));
    ups.push(s => {
      c = M.ipcAt(M.T(s, 'ipcfg'));
      const a = M.ss(0, 0.45, c.dhcp), b = M.ss(0.55, 1, c.dhcp), A = L.clone().setY(0.6), Bp = R.clone().setY(0.6);
      ask.visible = c.k === 2 && a > 0 && a < 1; if (ask.visible) ask.position.lerpVectors(A, Bp, a);
      give.visible = c.k === 2 && b > 0 && b < 1; if (give.visible) give.position.lerpVectors(Bp, A, b);
    });
  }

  // ---------- 2.2.A a NIC and its MAC address: the OUI and the device part, a byte at a time ----------
  {
    const ox = ST.mac;
    const ng = asm('nic', root, { title: "網路介面卡", sub: "它的 MAC 位址被固化在其中" });
    part(ng, box(5.0, 0.08, 2.2, 0.02), { name: "電路板", pos: [ox, 0.3, 1.2] });
    part(ng, box(1.0, 0.16, 1.0, 0.02), { pal: 'dark', tone: 'lo', name: "網路控制晶片", pos: [ox - 0.6, 0.42, 1.1] });
    part(ng, box(0.5, 0.12, 0.5, 0.02), { pal: 'dark', tone: 'lo', name: "記憶體晶片", pos: [ox + 0.8, 0.4, 1.3] });
    part(ng, box(0.9, 0.7, 0.9, 0.03), { pal: 'base', name: "乙太網路埠", pos: [ox + 2.3, 0.68, 1.2] });
    part(ng, box(3.6, 0.12, 0.3, 0.01), { pal: 'base', tone: 'lo', name: "邊緣連接器", pos: [ox - 0.4, 0.2, 2.45] });
    part(ng, box(1.4, 0.03, 0.5, 0.01), { pal: 'board', tone: 'lo', name: `MAC 位址標籤:${M.MAC}`, pos: [ox - 1.7, 0.36, 1.7] });
    const og = asm('oui', root, { title: "OUI", sub: "前半段:製造商" });
    const dg = asm('devid', root, { title: "裝置部分", sub: "後半段:這張 NIC" });
    const tx = i => ox - 3.3 + i * 1.3 + (i > 2 ? 0.2 : 0), Y = 2.6, Z = -0.6;
    const tiles = M.MAC_BYTES.map((b, i) => { const m = part(i < 3 ? og : dg, box(1.0, 0.7, 0.14, 0.04), { pal: i < 3 ? 'blue' : 'red', tone: 'mid', name: `位元組 ${i + 1}:${b}` }); m.userData.home = null; return m; });
    const bits = Array.from({ length: 8 }, (_, j) => { const m = part(dg, box(0.26, 0.26, 0.08, 0.02), { name: "鑽頭" }); m.userData.home = null; return m; });
    let m = M.macAt(0);
    const sep = () => ['', ':', '-'][m.fmt];
    labels.push(...M.MAC_BYTES.map((b, i) => ({ cls: 'cli', html: b, at: () => tiles[i].position.clone().add(V(-0.17, 0, 0.1)) })),
      ...[0, 1, 2, 3, 4].map(i => live(() => (sep() ? V((tx(i) + tx(i + 1)) / 2 - 0.05, Y, Z + 0.1) : null), () => sep(), 'cli')),
      mark("OUI:製造商", () => V(tx(0) - 0.5, Y + 0.9, Z), 'board'), mark("裝置", () => V(tx(3) - 0.5, Y + 0.9, Z), 'board'),
      live(() => V(ox - 3.8, Y - 1.25, Z), () => { const v = parseInt(M.MAC_BYTES[m.k], 16); return `${M.MAC_BYTES[m.k]} = ${M.MAC_BYTES[m.k][0]}×16 + ${parseInt(M.MAC_BYTES[m.k][1], 16)} = ${v} = ${M.toBits(v).slice(0, 4)} ${M.toBits(v).slice(4)}`; }, 'cli'),
      live(() => V(ox - 1.4, Y + 1.6, Z), () => `${["無分隔符號", 'colons', 'hyphens'][m.fmt]}: ${M.MAC_FORMATS[m.fmt]}`, 'cli'),
      ...bits.map((b, j) => live(() => (b.visible ? b.position.clone().add(V(-0.06, 0, 0.08)) : null), () => M.toBits(parseInt(M.MAC_BYTES[m.k], 16))[j], 'cli')));
    ups.push(s => {
      m = M.macAt(M.T(s, 'mac'));
      tiles.forEach((o, i) => o.position.set(tx(i), Y + (i === m.k ? 0.25 * Math.sin(Math.PI * Math.min(m.w * 1.25, 1)) : 0), Z));
      const v = M.toBits(parseInt(M.MAC_BYTES[m.k], 16)), g = M.gb(m.w, 0.08, 0.3, 0.85, 0.98);
      bits.forEach((b, j) => { b.visible = g > 0.02; b.position.set(tx(m.k) - 1.05 + j * 0.3 + (j > 3 ? 0.1 : 0), Y - 0.78, Z); b.scale.setScalar(Math.max(g, 0.01)); b.material = v[j] === '1' ? MAT.red : MAT.paper; });
    });
  }

  // ---------- 2.2.A.5 a switch and its CAM table: A to B, then C to A ----------
  {
    const ox = ST.cam, swP = V(ox, 0, -0.6), px = i => ox - 1.2 + 0.8 * i;
    const sg = asm('camsw', root, { title: "交換器", sub: "依 MAC 位址轉送" });
    part(sg, box(3.6, 0.5, 1.1, 0.05), { name: "開關", pos: [ox, 0.25, -0.6] });
    for (let i = 0; i < 4; i++) part(sg, box(0.4, 0.26, 0.04, 0.02), { pal: 'dark', tone: 'lo', name: `連接埠 ${i + 1}`, pos: [px(i), 0.22, -0.04] });
    const hg = asm('camhosts', root, { title: "裝置 A、B 和 C", sub: "每個連接埠一台" });
    const hp = [V(ox - 4.4, 0, 2.6), V(ox - 0.4, 0, 3.0), V(ox + 3.6, 0, 2.6)];
    M.CAM.forEach(([d], i) => { device(hg, 'desktop', hp[i], `裝置 ${d}`); cable(hg, V(px(i), 0, 0.0), hp[i].clone().add(V(0.85, 0, 0)), `接到連接埠 ${i + 1} 的網路線`); });
    const fg = asm('frame', root, { title: "資料", sub: "以 MAC 位址為目的地" });
    const fr = packet(fg, "資料");
    const tg = asm('camtable', root, { title: "CAM 表", sub: "MAC 位址 → 連接埠" });
    const B0 = [ox - 3.2, 4.0, -2.4];
    board(tg, B0, 6.4, 1.9, "CAM 表");
    let c = M.camAt(0);
    labels.push(...cliLines(4, B0, i => i === 0 ? "裝置  MAC 位址         連接埠" : (() => { const [d, mac, p] = M.CAM[i - 1], line = `${d}       ${mac}   ${p}`; return d === c.to && c.out > 0 ? `<span class="r">${line}</span>` : line; })(), 0.4),
      ...M.CAM.map(([d], i) => mark(`${d}`, () => hp[i].clone().add(V(0, 1.5, 0)), 'vec')),
      ...[0, 1, 2, 3].map(i => mark(`${i + 1}`, () => V(px(i), 0.66, 0), 'tick')),
      live(() => V(ox - 4.8, 0.3, 4.4), () => `${c.from} 傳給 ${c.to}:只送到連接埠 ${M.CAM.find(r => r[0] === c.to)[2]}`, 'board'));
    ups.push(s => {
      c = M.camAt(M.T(s, 'cam'));
      const a = hp[M.CAM.findIndex(r => r[0] === c.from)], b = hp[M.CAM.findIndex(r => r[0] === c.to)], S = V(swP.x, 0.5, swP.z + 0.7);
      fr.visible = c.fade > 0.02; fr.scale.setScalar(Math.max(c.fade, 0.01));
      fr.position.copy(c.out > 0 ? S.clone().lerp(b.clone().setY(0.5), c.out) : a.clone().setY(0.5).lerp(S, c.inn));
    });
  }

  // ---------- 2.2.B IPv4: the 32 bits, octet by octet, to dotted decimal ----------
  {
    const ox = ST.ipv4, Y = 1.4, Z = 0, w = 0.34, bx = (o, j) => ox - 6.0 + o * 3.1 + j * w;
    const bg = asm('bits', root, { title: "這 32 位元", sub: "四個八位元組,每個 8 位元" });
    const og = asm('octetbox', root, { title: "八位元組", sub: "各為十進位的 0 到 255" });
    const oct = M.IPV4_BITS.split('.');
    oct.forEach((_, o) => part(og, box(8 * w + 0.2, 0.12, 0.7, 0.03), { pal: 'base', tone: 'lo', name: `八位元組 ${o + 1}`, pos: [bx(o, 3.5), Y - 0.42, Z] }));
    const tiles = oct.flatMap((b, o) => [...b].map((d, j) => { const m = part(bg, box(w - 0.04, 0.5, 0.3, 0.03), { name: `八位元組 ${o + 1},位元 ${j + 1}:${d}` }); m.userData.home = null; m.position.set(bx(o, j), Y, Z); return m; }));
    let q = M.ipv4At(0);
    labels.push(...oct.flatMap((b, o) => [...b].map((d, j) => ({ cls: 'cli', html: d, at: () => V(bx(o, j) - 0.06, Y + 0.02, Z + 0.2) }))),
      ...M.PLACE.map((v, j) => live(() => V(bx(q.k, j) - 0.1, Y + 0.62, Z), () => `${v}`, 'tick')),
      ...oct.map((b, o) => live(() => (o < q.k || (o === q.k && q.sum > 0.5) ? V(bx(o, 3.5) - 0.2, Y - 0.95, Z + 0.3) : null), () => `${M.fromBits(b)}`, "vec red")),
      ...[0, 1, 2].map(o => live(() => (o < q.k ? V(bx(o, 7) + 0.42, Y - 0.95, Z + 0.3) : null), () => '.', 'vec')),
      live(() => V(ox - 6.2, Y + 1.6, Z), () => (q.k === 3 && q.sum > 0.5 ? `${M.IPV4_BITS} = ${M.IPV4}` : `八位元組 ${q.k + 1}:${[...oct[q.k]].map((d, j) => (d === '1' ? M.PLACE[j] : null)).filter(Boolean).join(' + ')} = ${M.fromBits(oct[q.k])}`), 'board'));
    ups.push(s => {
      q = M.ipv4At(M.T(s, 'ipv4'));
      tiles.forEach((m, i) => { const o = Math.floor(i / 8), j = i % 8, one = oct[o][j] === '1'; m.material = o === q.k && one ? MAT.red : one && o < q.k ? MAT.base : MAT.paper; m.position.y = Y + (o === q.k && one ? 0.14 * Math.sin(Math.PI * Math.min(1, q.w * 1.6)) : 0); });
    });
  }

  // ---------- 2.2.B an address over its subnet mask: class A, B, C in turn ----------
  {
    const ox = ST.mask, ow = 2.0, xo = o => ox - 3.3 + o * 2.2, Ya = 2.2, Ym = 0.9;
    const ag = asm('ipblocks', root, { title: "IP 位址", sub: "四個八位元組" });
    const mg = asm('maskblocks', root, { title: "子網路遮罩", sub: "255 標出網路 ID" });
    const A = [0, 1, 2, 3].map(o => { const m = part(ag, box(ow, 0.7, 0.3, 0.04), { name: `位址八位元組 ${o + 1}` }); m.userData.home = null; m.position.set(xo(o), Ya, 0); return m; });
    const Mk = [0, 1, 2, 3].map(o => { const m = part(mg, box(ow, 0.7, 0.3, 0.04), { name: `遮罩八位元組 ${o + 1}` }); m.userData.home = null; m.position.set(xo(o), Ym, 0); return m; });
    const div = rod(mg, { r: 0.03, pal: 'ink', tone: 'hi', name: "網路位元與主機位元之間" });
    let q = M.maskAt(0);
    const cur = () => M.MASKED[q.k], cls = () => M.CLASSES.find(c => c.mask === cur()[1]);
    labels.push(...[0, 1, 2, 3].map(o => live(() => V(xo(o) - 0.3, Ya, 0.2), () => `${M.octets(cur()[0])[o]}`, 'cli')),
      ...[0, 1, 2, 3].map(o => live(() => V(xo(o) - 0.3, Ym, 0.2), () => `${M.octets(cur()[1])[o]}`, 'cli')),
      mark('address', () => V(xo(0) - 1.3, Ya, 0), 'axis'), mark('mask', () => V(xo(0) - 1.3, Ym, 0), 'axis'),
      live(() => (q.split > 0.5 ? V((xo(0) + xo(cls().net - 1)) / 2 - 0.6, Ya + 0.75, 0) : null), () => "網路 ID", "vec blue"),
      live(() => (q.split > 0.5 ? V((xo(cls().net) + xo(3)) / 2 - 0.4, Ya + 0.75, 0) : null), () => "主機 ID", "vec red"),
      live(() => V(ox - 4.4, -0.3, 0.8), () => `${cls().cls} 類:網路 ${M.networkId(...cur())},${cls().hostBits} 個主機位元,2<sup>${cls().hostBits}</sup> − 2 = ${M.comma(cls().hosts)} 台主機`, 'board'));
    ups.push(s => {
      q = M.maskAt(M.T(s, 'mask'));
      const n = cls().net;
      [A, Mk].forEach(row => row.forEach((m, o) => { m.material = q.split > 0.5 ? (o < n ? MAT.blue : MAT.red) : MAT.paper; m.scale.setScalar(Math.max(q.fade, 0.01)); }));
      const x = (xo(n - 1) + xo(n)) / 2; setRod(div, V(x, Ym - 0.6, 0.2), V(x, Ya + 0.55, 0.2)); div.visible = q.split > 0.3 && q.fade > 0.5;
    });
  }

  // ---------- 2.2.C private inside, public outside; a private destination dropped; the loopback ----------
  {
    const ox = ST.kinds, lapP = V(ox - 4.6, 0, 0.8), phP = V(ox - 3.6, 0, -1.4), rP = V(ox - 1.2, 0, 0), iP = V(ox + 1.9, 0, 0), wP = V(ox + 5, 0, -0.8), oP = V(ox + 4.6, 0, 2.2);
    const lg = asm('lanpad', root, { title: "區域網路", sub: "私有位址" });
    part(lg, cyl(3.0, 0.05, 48), { pal: 'base', tone: 'faint', name: "區域網路", pos: [ox - 3.6, 0.02, 0] });
    device(lg, 'laptop', lapP, "筆電"); device(lg, 'phone', phP, "手機");
    cable(lg, lapP, rP, "乙太網路線"); dashed(lg, phP, rP, "無線連結");
    const eg = asm('edge', root, { title: "路由器", sub: `公有位址 ${M.KINDS.pub}` });
    device(eg, 'router', rP, "路由器");
    const ig = asm('inet', root, { title: "網際網路", sub: "會丟棄私有目的地的路由器" });
    device(ig, 'cloud', iP, "網際網路"); device(ig, 'server', wP, "網頁伺服器"); device(ig, 'laptop', oP, "別處的一台電腦");
    cable(ig, rP, iP, "通往 ISP", { r: 0.07, pal: 'ink' }); cable(ig, iP, wP, "網際網路層"); cable(ig, iP, oP, "網際網路層");
    const kg = asm('kpk', root, { title: "三趟旅程", sub: "出去、進來,以及到自己" });
    const pk = packet(kg, "封包");
    let q = M.kindsAt(0);
    const trips = [[lapP, rP, iP, wP], [oP, iP], []].map(p => p.map(v => v.clone().setY(0.5)));
    labels.push(mark(`${M.KINDS.lan}`, () => lapP.clone().add(V(-0.2, -0.3, 1.1)), 'cli'), mark('192.168.1.102', () => phP.clone().add(V(-0.6, 1.25, 0)), 'cli'),
      mark(`${M.KINDS.pub}`, () => rP.clone().add(V(-0.6, 1.25, 0)), 'cli'), mark(`${M.KINDS.web}`, () => wP.clone().add(V(-0.8, 1.9, 0)), 'cli'),
      mark('private', () => V(ox - 6.4, 0.2, 2.6), 'board'), mark('public', () => V(ox + 0.6, 0.2, 2.6), 'board'),
      live(() => (pk.visible ? pk.position.clone().add(V(0, 0.5, 0)) : null), () => ['to ' + M.KINDS.web, 'to ' + M.KINDS.stray, 'to ' + M.LOOPBACK][q.k], 'cli'),
      live(() => (q.k === 1 && q.go > 0.99 ? iP.clone().add(V(0, 1.7, 0)) : null), () => "已丟棄:私有位址", "vec red"),
      live(() => (q.k === 2 && q.go > 0.1 ? lapP.clone().add(V(-0.9, 1.9, 0)) : null), () => "迴路:回到自己", "vec red"));
    ups.push(s => {
      q = M.kindsAt(M.T(s, 'kinds'));
      pk.visible = q.fade > 0.02; pk.scale.setScalar(Math.max(q.fade, 0.01)); pk.material = MAT.red;
      if (q.k === 2) { const a = q.go * TAU; pk.position.set(lapP.x + Math.sin(a) * 0.9, 0.9 + (1 - Math.cos(a)) * 0.45, lapP.z); }
      else if (q.k === 1 && q.go >= 0.99) { const g = Math.min(1, (q.w - 0.7) * 4); pk.position.copy(iP).setY(0.5 - g * 0.45); pk.material = MAT.dark; }
      else alongPts(trips[q.k], q.go, pk.position);
    });
  }

  // ---------- 2.2.B.6 ARP: a broadcast request, one reply ----------
  {
    const ox = ST.arp, sP = V(ox, 0, -0.4), lapP = V(ox - 4.6, 0, 1.6);
    const hp = [V(ox + 3.8, 0, 1.4), V(ox - 1.2, 0, 3.0), V(ox + 1.8, 0, -2.8)];
    const lg = asm('arplan', root, { title: "一個區域網路", sub: "一台交換器和四台裝置" });
    device(lg, 'switch', sP, "開關"); device(lg, 'laptop', lapP, "筆電");
    M.ARP.hosts.forEach(([n], i) => device(lg, ['printer', 'desktop', 'nas'][i], hp[i], n));
    [lapP, ...hp].forEach(p => cable(lg, sP, p, "乙太網路線"));
    const rq = asm('arpreq', root, { title: "ARP 請求", sub: `誰有 ${M.ARP.target[1]}?` });
    const reqs = [0, 1, 2, 3].map(i => packet(rq, "ARP 請求(送給所有裝置)", 'blue'));
    const rp = asm('arprep', root, { title: "ARP 回應", sub: `${M.ARP.target[1]} 位於 ${M.ARP.target[2]}` });
    const rep = packet(rp, "ARP 回應");
    let q = M.arpAt(0);
    const S = sP.clone().setY(0.5), at5 = p => p.clone().setY(0.5);
    labels.push(mark(`${M.ARP.from[1]}`, () => lapP.clone().add(V(0, 1.2, 0.3)), 'cli'),
      ...M.ARP.hosts.map(([, ip, mac], i) => mark(`${ip}<br>${mac}`, () => hp[i].clone().add(V(0, 1.6, 0.3)), 'cli')),
      live(() => (q.req > 0 && q.req < 1 ? S.clone().add(V(-1.4, 1.3, 0)) : null), () => `誰有 ${M.ARP.target[1]}?告訴 ${M.ARP.from[1]}`, "vec blue"),
      live(() => (q.rep > 0 && q.rep < 1 ? S.clone().add(V(0.6, 1.9, 0)) : null), () => `${M.ARP.target[1]} 位於 ${M.ARP.target[2]}`, "vec red"),
      live(() => (q.known ? lapP.clone().add(V(-0.8, 1.9, 0)) : null), () => `已知:${M.ARP.target[1]} → ${M.ARP.target[2]}`, 'cli'));
    ups.push(s => {
      q = M.arpAt(M.T(s, 'arp'));
      const u = q.req;
      reqs.forEach((m, i) => {
        m.visible = u > 0 && u < 1;
        if (!m.visible) return;
        if (u < 0.5) { m.visible = i === 0; m.position.lerpVectors(at5(lapP), S, u * 2); } else m.position.lerpVectors(S, at5(hp[i] || hp[0]), (u - 0.5) * 2), m.visible = i < 3;
      });
      rep.visible = q.rep > 0 && q.rep < 1;
      if (rep.visible) alongPts([at5(hp[0]), S, at5(lapP)], q.rep, rep.position);
    });
  }

  // ---------- 2.3.A endpoints by what each is good for ----------
  {
    const ox = ST.endpoints, pads = [[-3.4, -1.8], [3.4, -1.8], [-3.4, 2.2], [3.4, 2.2]];
    const gs = M.ENDPOINTS.map((g, i) => {
      const a = asm(`ep${i}`, root, { title: g.group[0].toUpperCase() + g.group.slice(1), sub: `最適合 ${g.ideal}` });
      const [x, z] = pads[i];
      part(a, box(5.8, 0.06, 3.0, 0.03), { pal: 'base', tone: 'faint', name: g.group, pos: [ox + x, 0.03, z] });
      const ds = g.kinds.map(([k, n], j) => { const d = device(a, k, V(ox + x - (g.kinds.length - 1) * 0.8 + j * 1.6, 0.06, z), n); d.userData.x0 = d.position.clone(); return d; });
      return ds;
    });
    let q = M.epAt(0);
    labels.push(...M.ENDPOINTS.map((g, i) => mark(g.group, () => V(ox + pads[i][0] - 2.7, 0.2, pads[i][1] + 1.9), 'board')),
      live(() => V(ox, 3.2, -3.4), () => `${M.ENDPOINTS[q.k].group}: ${M.ENDPOINTS[q.k].ideal}`, "vec red"));
    ups.push(s => {
      q = M.epAt(M.T(s, 'endpoints'));
      gs.forEach((ds, i) => ds.forEach((d, j) => { d.position.copy(d.userData.x0); if (i === q.k) d.position.y += 0.3 * Math.sin(Math.PI * M.ss(0.05, 0.5, q.w)) * (1 - M.ss(0.6, 1, q.w)) + 0.0; }));
    });
  }

  // ---------- 2.3.B five media past a fluorescent light ----------
  {
    const ox = ST.media, x0 = ox - 5, x1 = ox + 5, zs = [-3.2, -1.6, 0, 1.6, 3.2], hY = 0.3;
    const lanes = M.MEDIA.map((m, i) => {
      const g = asm(m.id, root, { title: m.name, sub: m.speed });
      const z = zs[i], A = V(x0, hY, z), B = V(x1, hY, z);
      if (m.id === 'utp' || m.id === 'stp') {
        // a twisted pair: two strands round each other
        for (const ph of [0, Math.PI]) part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 81 }, (_, k) => { const x = x0 + (x1 - x0) * k / 80, a = k / 80 * TAU * 14 + ph; return V(x, hY + Math.sin(a) * 0.08, z + Math.cos(a) * 0.08); })), 240, 0.04, 6), { pal: ph ? 'paper' : 'dark', tone: 'mid', name: "絞合的銅線對" });
        if (m.id === 'stp') part(g, cyl(0.2, x1 - x0 - 1.2, 24).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "鋁箔遮蔽層", pos: [ox + 0.6, hY, z], mat: shadeMat('dark', { opacity: 0.35 }) });
      } else if (m.id === 'coax') {
        // cut back in steps at the left end: jacket, shield, insulation, copper core
        [[0.22, 0, 'paper', "外護套"], [0.18, 0.5, 'dark', "編織遮蔽層"], [0.12, 0.9, 'board', "隔熱材料"], [0.05, 1.2, 'ink', "銅芯"]].forEach(([r, cutx, pal, nm]) => part(g, cyl(r, x1 - x0 - cutx, 24).rotateZ(Math.PI / 2), { pal, tone: 'mid', name: nm, pos: [ox + cutx / 2, hY, z] }));
      } else if (m.id === 'fiber') {
        part(g, cyl(0.16, x1 - x0, 24).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "包層與護套", mat: shadeMat('paper', { opacity: 0.5 }), pos: [ox, hY, z] });
        part(g, cyl(0.05, x1 - x0, 12).rotateZ(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "玻璃纖芯", pos: [ox, hY, z] });
      } else {
        device(g, 'ap', V(x0 - 0.2, 0, z), "存取點"); device(g, 'laptop', V(x1 + 0.4, 0, z), "筆電");
        dashed(g, V(x0 + 0.4, 0, z), V(x1 - 0.2, 0, z), "無線連結", { h: hY });
      }
      const pk = packet(g, `${m.name} 上的訊號`, 'blue', [0.4, 0.26, 0.26]);
      return { pk, z, m };
    });
    const eg = asm('emi', root, { title: "一支日光燈", sub: "EMI 干擾源" });
    part(eg, cyl(0.12, 3.6, 20).rotateX(Math.PI / 2), { name: "日光燈管", pos: [ox, 2.2, 0] });
    [-1, 1].forEach(e => part(eg, cyl(0.15, 0.2, 20).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "燈管端", pos: [ox, 2.2, e * 1.9] }));
    let t = 0;
    labels.push(...lanes.map(({ z, m }) => mark(m.name, () => V(x0 - 0.4, hY + 0.6, z - 0.2), 'board')),
      mark('EMI', () => V(ox + 0.4, 2.7, -1.8), "vec red"));
    ups.push(s => {
      t = M.T(s, 'media');
      lanes.forEach(({ pk, z, m }, i) => {
        const u = M.frac(t / M.PULSE.every + i * 0.13), x = x0 + u * (x1 - x0), inZ = Math.max(0, 1 - Math.abs(x - ox) / 2.2);
        const jig = m.noise * inZ * 0.22 * Math.sin(TAU * 18 * t / M.RUN.media * 6);
        pk.position.set(x, hY + 0.05 + jig, z + jig * 0.6);
        pk.visible = u < 0.98;
        pk.material = m.noise * inZ > 0.4 ? MAT.red : MAT.blue;
      });
    });
  }

  // ---------- 2.3.C a DHCP pool; devices come and go; three static addresses ----------
  {
    const ox = ST.dhcp, rP = V(ox - 0.4, 0, -2.2);
    const sg = asm('dhcpsrv2', root, { title: "路由器的 DHCP 伺服器", sub: `位址池 ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}` });
    device(sg, 'router', rP, "附有 DHCP 伺服器的路由器");
    const stg = asm('static', root, { title: "靜態位址", sub: "手動設定,永不改變" });
    const sp = [V(ox + 3.0, 0, -2.8), V(ox + 4.8, 0, -1.0), V(ox + 3.6, 0, 0.9)];
    M.STATIC.forEach(([n], i) => { device(stg, ['printer', 'camera', 'nas'][i], sp[i], n); cable(stg, rP, sp[i], "乙太網路線"); });
    const dg = asm('dyn', root, { title: "動態位址", sub: "連線期間由 DHCP 租出" });
    const vp = [V(ox - 5.2, 0, 0.8), V(ox - 3.0, 0, 2.6), V(ox - 0.4, 0, 3.0), V(ox + 1.6, 0, 1.6)];
    const vis = M.VISITS.map(([n], i) => { const d = device(dg, ['laptop', 'phone', 'tablet', 'phone'][i], vp[i], n); return d; });
    const links = M.VISITS.map((_, i) => dashed(dg, vp[i], rP, "無線連結"));
    const lease = packet(dg, "DHCP 租用", 'blue');
    let t = 0, held = new Map();
    const here = ([, a, b]) => M.ss(a - 0.6, a, t) - M.ss(b - 0.6, b, t);
    labels.push(...M.STATIC.map(([, ip], i) => mark(ip, () => sp[i].clone().add(V(0.2, 1.4, 0.3)), 'cli')),
      ...M.VISITS.map((v, i) => live(() => (here(v) > 0.5 && held.has(v[0]) ? vp[i].clone().add(V(0, 1.4, 0.3)) : null), () => `${M.POOL.net}.${held.get(v[0])}`, 'cli')),
      live(() => rP.clone().add(V(-2.6, 1.6, 0)), () => `位址池:已租出 ${held.size} / ${M.POOL.size}`, 'board'),
      mark('static', () => V(ox + 2.8, 0.2, 2.4), 'board'), mark('dynamic', () => V(ox - 6.2, 0.2, 3.6), 'board'));
    ups.push(s => {
      t = M.T(s, 'dhcp'); held = M.leasesAt(t);
      vis.forEach((d, i) => { const h = here(M.VISITS[i]); scaleIn(d, h); links[i].forEach(m => { m.visible = h > 0.98; }); });
      const j = M.VISITS.findIndex(([, a]) => t >= a && t < a + 0.9);
      lease.visible = j >= 0; if (j >= 0) lease.position.lerpVectors(rP.clone().setY(0.6), vp[j].clone().setY(0.6), (t - M.VISITS[j][1]) / 0.9);
    });
  }

  // ---------- 2.4.A an AI's suggestion against the needs ----------
  {
    const ox = ST.ai, A = M.AI;
    const pg = asm('aiprompt', root, { title: "題目", sub: "使用者、裝置、用途、預算" });
    const B0 = [ox - 6.4, 4.6, -2.8];
    board(pg, B0, 7.6, 1.9, "提示");
    labels.push(...cliLines(4, B0, i => [`為我的辦公室設計一個網路:`, `${A.prompt.users} users: ${A.prompt.devices}`, `use: ${A.prompt.use}`, `預算:$${A.prompt.budget}`][i], 0.4));
    const sg = asm('aisug', root, { title: "AI 的建議", sub: `$${M.comma(A.costS)},位址使用 ${A.badNet}` });
    const sx = ox - 3.0;
    part(sg, box(5.4, 0.06, 3.6, 0.03), { pal: 'base', tone: 'faint', name: "建議的設計", pos: [sx, 0.03, 0.6] });
    part(sg, box(3.0, 0.3, 0.8, 0.03), { name: "可管理的核心交換器,48 個連接埠", pos: [sx - 0.8, 0.2, -0.5] });
    for (let i = 0; i < 12; i++) part(sg, box(0.14, 0.08, 0.02), { pal: 'dark', tone: 'lo', name: "可管理的核心交換器,48 個連接埠", pos: [sx - 2.0 + i * 0.22, 0.2, -0.09] });
    [-1.8, -0.2, 1.4].forEach(x => device(sg, 'ap', V(sx + x, 0.06, 1.3), "天花板存取點"));
    part(sg, box(1.0, 0.5, 0.7, 0.03), { pal: 'dark', tone: 'mid', name: "硬體防火牆設備", pos: [sx + 1.6, 0.3, -0.5] });
    device(sg, 'server', V(sx + 2.0, 0.06, 2.0), "機架式伺服器");
    const fg = asm('aifit', root, { title: "合適的方案", sub: `$${A.costF}:一台閘道器和一台交換器` });
    const fx = ox + 3.6;
    part(fg, box(3.2, 0.06, 3.6, 0.03), { pal: 'base', tone: 'faint', name: "規模適中的設計", pos: [fx, 0.03, 0.6] });
    device(fg, 'router', V(fx - 0.6, 0.06, 0.2), "無線閘道器"); device(fg, 'switch', V(fx + 0.4, 0.06, 1.6), "8 埠交換器");
    const ring = rings(fg, V(fx - 0.6, 0.9, 0.2), "無線涵蓋範圍", { r: 1.2 });
    let q = M.aiAt(0);
    labels.push(mark(`建議:$${M.comma(A.costS)}`, () => V(sx - 2.6, 0.2, 2.9), 'board'), mark(`合適方案:$${A.costF}`, () => V(fx - 1.5, 0.2, 2.9), 'board'),
      mark(`網路 ${A.badNet}:不是私有位址`, () => V(sx, 1.5, -1.4), "vec red"),
      ...A.criteria.map((c, i) => live(() => (i < q.k ? V(ox + 1.6, 4.3 - i * 0.48, -2.8) : null), () => `${c.padEnd(19)} ${A.verdict[i][0] ? '✓' : '✗'}   ${A.verdict[i][1] ? '✓' : '✗'}`, 'cli')),
      live(() => (q.k > 0 ? V(ox + 1.6, 4.8, -2.8) : null), () => `${'need'.padEnd(19)} AI  合用`, 'cli'));
    ups.push(s => { const t = M.T(s, 'ai'); q = M.aiAt(t); ring(t); });
  }

  // ---------- 2.4.B a NAS as a media server: set up step by step, then streaming ----------
  {
    const ox = ST.server, nP = V(ox, 0, -0.6), gP = V(ox - 1.8, 0, -2.8);
    const ng = asm('nasbox', root, { title: "媒體伺服器", sub: `位於 ${M.SERVER.ip} 的 NAS` });
    const nas = device(ng, 'nas', nP, "NAS(主機裝置)"); nas.scale.setScalar(1.3);
    M.SERVER.folders.forEach((f, i) => part(ng, box(0.9, 0.06, 0.6, 0.02), { pal: 'board', tone: 'lo', name: `共用資料夾:${f}`, pos: [ox + 2.4 + (i % 2) * 1.3, 0.04, -1.4 + Math.floor(i / 2) * 0.9] }));
    device(ng, 'router', gP, "無線閘道器"); cable(ng, gP, nP, "乙太網路線(有線,速度快又可靠)");
    const cg = asm('clients', root, { title: "其他裝置", sub: "連到共用資料夾" });
    const cp = [V(ox - 4.8, 0, 1.2), V(ox - 1.0, 0, 3.0), V(ox + 3.6, 0, 2.6)];
    ['tv', 'laptop', 'console'].forEach((k, i) => device(cg, k, cp[i], M.SERVER.clients[i][0]));
    dashed(cg, gP, cp[0], "無線連結"); dashed(cg, gP, cp[1], "無線連結"); cable(cg, gP, cp[2], "乙太網路線");
    const sg = asm('streams', root, { title: "串流", sub: "媒體、檔案與一場遊戲" });
    const pks = M.SERVER.clients.map(([c, f]) => packet(sg, `${f} 到 ${c.toLowerCase()}`));
    let q = M.serverAt(0);
    labels.push(...M.SERVER.steps.map((st, i) => live(() => (i < q.k ? V(ox - 6.6, 4.2 - i * 0.45, -2.6) : null), () => (i === q.k - 1 && q.flow < 0 ? `<span class="r">${i + 1}. ${st}</span>` : `${i + 1}. ${st}`), 'cli')),
      live(() => (q.k >= 4 ? nP.clone().add(V(0, 2.0, 0)) : null), () => `${M.SERVER.ip} · ${M.SERVER.name}`, 'cli'),
      ...M.SERVER.folders.map((f, i) => live(() => (q.k >= 3 ? V(ox + 2.0 + (i % 2) * 1.3, 0.35, -1.2 + Math.floor(i / 2) * 0.9) : null), () => f, 'cli')),
      ...M.SERVER.clients.map(([c], i) => mark(c, () => cp[i].clone().add(V(0, [1.8, 1.2, 0.9][i], 0)))));
    ups.push(s => {
      q = M.serverAt(M.T(s, 'server'));
      pks.forEach((m, i) => { m.visible = q.flow >= 0; if (m.visible) alongPts([nP.clone().setY(0.6), gP.clone().setY(0.6), cp[i].clone().setY(0.6)], M.frac(q.flow * 3 + i / 3), m.position); });
    });
  }

  // ---------- 2.5 lateral movement through a camera; with the controls, stopped at the segment's edge ----------
  {
    const ox = ST.lateral, iP = V(ox - 6.2, 0, -1.2), rP = V(ox - 3.0, 0, 0), P = { cam: V(ox + 0.2, 0, -2.6), th: V(ox + 2.0, 0, -2.6), lap: V(ox + 0.8, 0, 1.6), nas: V(ox + 4.0, 0, 1.2), gst: V(ox - 2.0, 0, 3.2) };
    const ng = asm('latnet', root, { title: "一個家用網路", sub: "路由器、筆電、NAS、IoT 與一位訪客" });
    device(ng, 'cloud', iP, "網際網路"); device(ng, 'router', rP, "路由器");
    const devs = { cam: device(ng, 'camera', P.cam, "智慧攝影機"), th: device(ng, 'thermostat', P.th, "恆溫器"), lap: device(ng, 'laptop', P.lap, "筆電"), nas: device(ng, 'nas', P.nas, 'NAS'), gst: device(ng, 'phone', P.gst, "訪客手機") };
    cable(ng, iP, rP, "通往 ISP", { r: 0.07, pal: 'ink' }); cable(ng, rP, P.nas, "乙太網路線");
    for (const k of ['cam', 'th', 'lap', 'gst']) dashed(ng, rP, P[k], "無線連結");
    const ag = asm('attack', root, { title: "敵對者的路徑", sub: "從攝影機進入,再橫向移動" });
    const segs = [0, 1, 2].map(() => rod(ag, { r: 0.07, pal: 'red', tone: 'hi', name: "橫向移動" }));
    const head = packet(ag, "敵對者", 'red', [0.36, 0.36, 0.36]);
    const wg = asm('segwall', root, { title: "控制措施", sub: "區段、訪客網路、新的憑證" });
    const walls = [[ox + 1.1, -2.6, 3.4, 1.8, "IoT 區段"], [ox - 2.0, 3.2, 1.8, 1.6, "訪客網路"]].map(([x, z, w, d, n]) => { const m = part(wg, box(w, 0.9, d, 0.04), { pal: 'blue', tone: 'lo', name: n, pos: [x, 0.45, z], mat: shadeMat('blue', { opacity: 0.16 }) }); m.userData.home = null; return m; });
    const lock = part(wg, box(0.36, 0.3, 0.2, 0.05), { pal: 'blue', tone: 'hi', name: "新的憑證、WPA3、WPS 關閉", pos: [rP.x, 1.25, rP.z] }); lock.userData.home = null;
    const hops = [[iP, P.cam], [P.cam, P.lap], [P.lap, P.nas]].map(([a, b]) => [a.clone().setY(0.7), b.clone().setY(0.7)]);
    let q = M.latAt(0), ctl = 0;
    const stopAt = 1.3;   // with the controls, the path ends here: at the IoT segment's edge
    labels.push(mark("網際網路層", () => iP.clone().add(V(0, 1.6, 0))), mark("路由器", () => rP.clone().add(V(0.5, 1.2, 0))),
      ...[['cam', "智慧攝影機"], ['th', "恆溫器"], ['lap', "筆電"], ['nas', 'NAS'], ['gst', "訪客手機"]].map(([k, n]) => mark(n, () => P[k].clone().add(V(0, 1.45, 0.3)))),
      live(() => (ctl < 0.5 && q.d > 0.05 ? P.cam.clone().add(V(-1.6, 2.1, 0)) : null), () => M.LATERAL.weak, "vec red"),
      live(() => (ctl > 0.5 ? V(ox + 1.1, 1.2, -1.4) : null), () => "IoT 區段", "vec blue"), live(() => (ctl > 0.5 ? V(ox - 2.0, 1.2, 4.2) : null), () => "訪客網路", "vec blue"),
      live(() => (ctl > 0.5 && q.d >= stopAt ? hops[1][0].clone().lerp(hops[1][1], 0.3).add(V(0.3, 0.5, 0)) : null), () => "✕ 在區段處被擋下", "vec red"));
    ups.push((s, look) => {
      q = M.latAt(M.T(s, 'lateral')); ctl = look.ctl || 0;
      const d = ctl > 0.5 ? Math.min(q.d, stopAt) : q.d;
      segs.forEach((m, i) => { const f = Math.min(Math.max(d - i, 0), 1) * (i === 1 && ctl > 0.5 ? 0.3 : 1); m.visible = f > 0.01 && q.fade > 0.02; if (m.visible) setRod(m, hops[i][0], hops[i][0].clone().lerp(hops[i][1], f)); });
      const i = Math.min(2, Math.floor(d)), f = (d - i) * (i === 1 && ctl > 0.5 ? 0.3 : 1);
      head.visible = q.fade > 0.02; head.position.copy(hops[i][0]).lerp(hops[i][1], Math.min(f, 1)).add(V(0, 0.15, 0));
      const hit = { cam: d >= 1, lap: ctl < 0.5 && d >= 2, nas: ctl < 0.5 && d >= 2.99 };
      for (const k of ['cam', 'lap', 'nas']) devs[k].traverse(o => { if (o.isMesh) o.material = hit[k] && q.fade > 0.5 ? MAT.red : MAT.paper; });
      walls.forEach(m => scaleIn(m, ctl)); scaleIn(lock, ctl);
    });
  }

  // ---------- 2.6.A a firewall applying its rules, first match wins ----------
  {
    const ox = ST.firewall, W = ox + 0.4, lan = [V(ox - 5.0, 0, 1.4), V(ox - 4.4, 0, -1.2)], wan = [V(ox + 5.0, 0, -1.0), V(ox + 4.4, 0, 1.6)];
    const fg = asm('fwall', root, { title: "防火牆", sub: "位於區域網路與網際網路之間" });
    part(fg, box(0.5, 2.0, 5.2, 0.04), { pal: 'base', name: "防火牆", pos: [W, 1.0, 0.2] });
    for (let r = 0; r < 4; r++) part(fg, box(0.52, 0.04, 5.22, 0.01), { pal: 'dark', tone: 'lo', name: "防火牆", pos: [W, 0.4 + r * 0.45, 0.2] });
    device(fg, 'laptop', lan[0], "筆電"); device(fg, 'desktop', lan[1], "桌上型電腦"); device(fg, 'server', wan[0], "網際網路上的伺服器"); device(fg, 'cloud', wan[1], "網際網路");
    lan.forEach(p => cable(fg, p, V(W, 0, 0.2), "乙太網路線")); wan.forEach(p => cable(fg, p, V(W, 0, 0.2), "網際網路層"));
    const rg = asm('fwrules', root, { title: "規則", sub: "從最上面開始檢查;第一條符合的就決定結果" });
    const B0 = [ox - 5.4, 5.0, -2.8];
    board(rg, B0, 10.4, 2.2, "防火牆規則");
    const pg = asm('fwpk', root, { title: "封包", sub: "方向、協定、連接埠" });
    const pk = packet(pg, "封包", 'paper', [0.6, 0.4, 0.36]);
    let q = M.fwAt(0);
    const row = r => `${r + 1}  ${M.RULES[r][0].padEnd(6)} ${M.RULES[r][1].padEnd(4)} ${String(M.RULES[r][2]).padEnd(4)} ${String(M.RULES[r][3]).padEnd(5)} ${M.RULES[r][4]}`;
    labels.push(...cliLines(5, B0, i => i === 0 ? '#  action dir  prot port  for' : (q.on > 0.1 && q.rule === i - 1 ? `<span class="r">${esc(row(i - 1))}</span>` : esc(row(i - 1))), 0.4),
      live(() => (pk.visible ? pk.position.clone().add(V(0, 0.55, 0)) : null), () => `${q.p[0]} ${q.p[1]} ${q.p[2]}`, 'cli'),
      live(() => (q.on > 0.3 ? V(W - 0.6, 2.6, 0.2) : null), () => `規則 ${q.rule + 1}:${M.RULES[q.rule][0]}`, M.RULES[q.rule][0] === 'allow' ? "vec blue" : "vec red"),
      mark('LAN', () => V(ox - 6.2, 0.2, 3.0), 'board'), mark('internet', () => V(ox + 3.6, 0.2, 3.0), 'board'));
    ups.push(s => {
      q = M.fwAt(M.T(s, 'firewall'));
      const out = q.p[0] === 'out', from = (out ? lan : wan)[q.k % 2].clone().setY(0.6), wallP = V(W + (out ? -0.55 : 0.55), 0.6, 0.2), to = (out ? wan : lan)[q.k % 2].clone().setY(0.6), ok = M.RULES[q.rule][0] === 'allow';
      pk.visible = q.fade > 0.02; pk.scale.setScalar(Math.max(q.fade, 0.01));
      if (q.on <= 0) { pk.position.lerpVectors(from, wallP, q.go); pk.material = MAT.paper; }
      else if (ok) { pk.position.lerpVectors(wallP, to, q.on); pk.material = MAT.blue; }
      else { pk.position.copy(wallP).add(V(0, -0.4 * q.on, 0)); pk.material = MAT.red; }
    });
  }

  // ---------- 2.6.B the same devices grouped by role, by risk, by performance ----------
  {
    const ox = ST.zones, pads = [[-4.6, -1.6], [0, -1.6], [4.6, -1.6], [0, 2.6]];
    const pg = asm('zpads', root, { title: "區域", sub: "分組在一起的裝置區段" });
    pads.forEach(([x, z], i) => part(pg, box(i === 3 ? 8.6 : 4.2, 0.06, i === 3 ? 2.6 : 3.4, 0.03), { pal: i === 3 ? 'base' : 'blue', tone: 'faint', name: i === 3 ? "其餘所有" : `區域 ${i + 1}`, pos: [ox + x, 0.03, z], mat: i === 3 ? undefined : shadeMat('blue', { opacity: 0.22 }) }));
    const dg = asm('zdevs', root, { title: "裝置", sub: `其中 ${M.ZDEV.length} 台` });
    const kinds = { Camera: 'camera', 'Doorbell camera': 'camera', 'Game console': 'console', 'Media server': 'nas', 'Smart TV': 'tv', Laptop: 'laptop', Tablet: 'tablet', Phone: 'phone', 'Office PC': 'desktop', 'Office server': 'server', Thermostat: 'thermostat', 'Smart speaker': 'speaker', 'Guest phone': 'phone' };
    const ds = M.ZDEV.map(n => { const d = device(dg, kinds[n], V(ox, 0.06, 0), n); d.scale.setScalar(0.7); return d; });
    // slot of device d under grouping g: its order among the devices in the same zone
    const slot = (g, d) => { const z = M.zoneOf(g, d), mates = M.ZDEV.filter(x => M.zoneOf(g, x) === z), j = mates.indexOf(d), [x, zz] = pads[z], cols = z === 3 ? 6 : 3; return V(ox + x + ((j % cols) - (Math.min(mates.length, cols) - 1) / 2) * (z === 3 ? 1.35 : 1.25), 0.06, zz + (Math.floor(j / cols) - (Math.ceil(mates.length / cols) - 1) / 2) * 1.3); };
    let q = M.zonesAt(0);
    labels.push(...[0, 1, 2].map(i => live(() => V(ox + pads[i][0], 0.2, pads[i][1] - 2.1), () => M.GROUPINGS[q.k].zones[i][0], "vec blue")),
      mark("其他所有流量", () => V(ox - 4.2, 0.2, 4.2), 'board'),
      live(() => V(ox - 6.6, 2.6, -3.6), () => `依 ${M.GROUPINGS[q.k].by} 分組`, 'board'));
    ups.push(s => {
      q = M.zonesAt(M.T(s, 'zones'));
      ds.forEach((d, i) => { const a = slot(q.prev, M.ZDEV[i]), b = slot(q.k, M.ZDEV[i]); arc(d.position, a, b, q.move, a.distanceTo(b) > 0.1 ? 1.0 : 0); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
