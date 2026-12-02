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
    const ng = asm('net', root, { title: "Mạng SOHO", sub: "một mạng LAN, vài người dùng, một kết nối tới ISP" });
    const gg = asm('gateway', root, { title: "Cổng không dây", sub: "modem, bộ định tuyến, bộ chuyển mạch và điểm truy cập trong một" });
    const nodes = {};
    for (const d of M.SOHO) if (d.id !== 'gw') nodes[d.id] = device(ng, d.kind === 'isp' ? 'isp' : d.kind, at(d), d.name);
    // the gateway, built of its four parts so that it breaks down into them
    const G = at(M.sohoById('gw'));
    const gw = new THREE.Group(); gw.position.copy(G); gg.add(gw);
    part(gw, box(1.3, 0.24, 0.8, 0.04), { name: "Modem: kết nối với ISP", pos: [0, 0.12, 0], ex: [0, 0, 1.6] });
    part(gw, box(1.3, 0.2, 0.8, 0.04), { name: "Bộ định tuyến: định hướng dữ liệu giữa các mạng", pos: [0, 0.36, 0], ex: [-1.8, 0.4, 0] });
    part(gw, box(1.3, 0.18, 0.8, 0.04), { name: "Bộ chuyển mạch: kết nối các thiết bị có dây", pos: [0, 0.56, 0], ex: [1.8, 0.4, 0] });
    for (let i = 0; i < 4; i++) part(gw, box(0.16, 0.08, 0.02), { pal: 'dark', tone: 'lo', name: "Bộ chuyển mạch: kết nối các thiết bị có dây", pos: [-0.42 + 0.28 * i, 0.56, 0.41], ex: [1.8, 0.4, 0] });
    [-0.4, 0, 0.4].forEach(x => part(gw, cyl(0.035, 0.7, 8), { name: "Điểm truy cập không dây", pos: [x, 1.0, -0.3], ex: [0, 1.4, -0.6] }));
    const ring = rings(gg, G.clone().setY(1.3), "Tín hiệu không dây", { r: 1.5 });
    // the links: coax from the ISP, solid cables, dashed wireless
    const lg = ng, P = id => (id === 'gw' ? G : at(M.sohoById(id)));
    const paths = {};
    for (const [a, b, kind] of M.SOHO_LINKS) {
      if (kind === 'wireless') dashed(lg, P(a), P(b), `Liên kết không dây: ${M.sohoById(b).name}`);
      else cable(lg, P(a), P(b), kind === 'coax' ? "Cáp đồng trục từ ISP" : `Cáp Ethernet: ${M.sohoById(b).name}`, kind === 'coax' ? { r: 0.07, pal: 'ink' } : {});
      paths[`${a}-${b}`] = kind;
    }
    // packets along the three flows; wireless hops ride at the dashes' height
    const fg = asm('flows', root, { title: "Lưu lượng dùng chung", sub: "ba cuộc trao đổi trên một mạng" });
    const pks = M.FLOWS.map((f, i) => packet(fg, `Gói tin: ${M.sohoById(f[0]).name} tới ${M.sohoById(f[f.length - 1]).name}`));
    const pts = M.FLOWS.map(f => f.map(id => P(id).clone().setY(0.42)));
    let t = 0, doc = 0;
    const lbl = d => d.id === 'isp' ? 'ISP' : d.name;
    labels.push(...M.SOHO.map(d => mark(lbl(d), () => P(d.id).clone().add(V(0, (d.id === 'gw' ? 1.6 : nodes[d.id]?.userData.top ?? 1) + 0.3, 0)))),
      ...M.SOHO.filter(d => d.mac).map(d => live(() => doc > 0.5 ? P(d.id).clone().add(V(0.7, 0.1, 0.75)) : null, () => `${d.ip ? `${d.ip}<br>` : ''}${d.mac}`, 'cli')),
      live(() => doc > 0.5 ? V(ox - 7.6, 0.4, 4.6) : null, () => "—— có dây    - - - không dây    ━━ đồng trục", 'cli'),
      live(() => doc > 0.5 ? null : V(ox - 7.6, 0.4, 4.6), () => "một mạng văn phòng nhỏ/tại nhà (SOHO)", 'board'));
    ups.push((s, look) => {
      t = M.T(s, 'soho'); doc = look.doc || 0;
      ring(t);
      M.FLOWS.forEach((f, i) => { const u = M.frac(t / M.FLOW_EVERY + i / 3), m = pks[i]; m.visible = u < 0.82 && doc < 0.5; if (m.visible) alongPts(pts[i], u / 0.82, m.position); });
    });
  }

  // ---------- 2.1 indicator lights: a damaged cable replaced, a loose one reseated ----------
  {
    const ox = ST.lights, n = M.LIGHTS.ports, sx = i => ox - 1.5 + i, swZ = -1.2;
    const sg = asm('sw4', root, { title: "Bộ chuyển mạch", sub: `${n} cổng, một đèn phía trên mỗi cổng` });
    part(sg, box(4.6, 0.6, 1.2, 0.05), { name: "Khóa", pos: [ox, 0.3, swZ] });
    for (let i = 0; i < n; i++) part(sg, box(0.46, 0.3, 0.04, 0.02), { pal: 'dark', tone: 'lo', name: `Cổng ${i + 1}`, pos: [sx(i), 0.24, swZ + 0.6] });
    const lg = asm('leds', root, { title: "Đèn báo", sub: "xanh lá bình thường · đỏ hoặc cam có lỗi · tắt không có liên kết" });
    const leds = Array.from({ length: n }, (_, i) => part(lg, box(0.2, 0.1, 0.06, 0.02), { pal: 'blue', tone: 'hi', name: `Đèn, cổng ${i + 1}`, pos: [sx(i), 0.5, swZ + 0.62] }));
    const cg = asm('cables', root, { title: "Cáp Ethernet", sub: "một sợi tới mỗi máy tính" });
    const pcs = Array.from({ length: n }, (_, i) => device(cg, 'desktop', V(ox - 4.5 + 3 * i, 0, 2.6), `Máy tính ${i + 1}`));
    const plug = i => V(sx(i), LIFT, swZ + 0.7), far = i => V(ox - 4.5 + 3 * i + 0.85, LIFT, 2.6);
    const cs = Array.from({ length: n }, (_, i) => rod(cg, { r: 0.05, pal: 'dark', tone: 'mid', name: `Cáp Ethernet ${i + 1}` }));
    const plugs = Array.from({ length: n }, (_, i) => { const m = part(cg, box(0.3, 0.2, 0.36, 0.03), { name: `Đầu nối ${i + 1}` }); m.userData.home = null; return m; });
    const cut = part(cg, box(0.14, 0.14, 0.14, 0.03), { pal: 'red', tone: 'hi', name: "Đoạn bị hỏng" }); cut.userData.home = null;
    let t = 0;
    const word = { steady: 'steady', flash: 'flashing', red: 'red', off: 'unlit' }, hue = { steady: 'blue', flash: 'blue', red: 'red', off: 'grey' };
    labels.push(...Array.from({ length: n }, (_, i) => mark(`${i + 1}`, () => V(sx(i), 0.82, swZ + 0.62), 'tick')),
      // one label per port and colour; only the one matching the light's state shows
      ...Array.from({ length: n }, (_, i) => ['blue', 'red', 'grey'].map(h => live(() => (hue[M.ledAt(i, t)] === h ? V(sx(i) + 0.05, 1.45, swZ + 0.6) : null), () => word[M.ledAt(i, t)], `vec ${h}`))).flat(),
      live(() => V(ox - 5, 2.4, swZ - 0.4), () => { const e = M.LIGHTS.events.find(x => t >= x.fail - 0.2 && t < x.fix + 1.6); return e ? (t < e.fix ? `cổng ${e.port + 1}: ${M.LED_MEANS[e.state]}` : `cổng ${e.port + 1}: đã sửa bằng ${e.fixWith}`) : "mọi cổng: hoạt động bình thường"; }, 'board'));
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
    const pg = asm('pinger', root, { title: "Đường tới Internet", sub: "máy tính xách tay, điểm truy cập, cổng, ISP" });
    const lap = device(pg, 'laptop', V(ox - 6.4, 0, z), "Máy tính xách tay");
    part(pg, box(0.18, 1.6, 2.6, 0.02), { pal: 'base', tone: 'lo', name: "Các bức tường giữa các phòng", pos: [ox - 4.6, 0.8, z - 0.2] });
    const apP = V(ox - 3.2, 0, z), gwP = V(ox - 0.6, 0, z), cloudP = V(ox + 2.2, 0, z), srv = V(ox + 5, 0, z);
    device(pg, 'ap', apP, "Điểm truy cập không dây"); device(pg, 'router', gwP, "Cổng"); device(pg, 'cloud', cloudP, "Internet");
    device(pg, 'server', srv, `Máy chủ công cộng của Google ${M.PING.host}`);
    const ring = rings(pg, apP.clone().setY(0.62), "Tín hiệu không dây", { r: 1.5 });
    cable(pg, apP, gwP, "Dây cáp"); cable(pg, gwP, cloudP, "Tới ISP"); cable(pg, cloudP, srv, "Internet");
    const lapCable = rod(pg, { r: 0.045, pal: 'dark', tone: 'mid', name: "Cáp Ethernet" });
    const eg = asm('echo', root, { title: "Yêu cầu và phản hồi echo", sub: "mỗi chuyến đi về được đo thời gian" });
    const req = packet(eg, "Yêu cầu echo", 'blue'), rep = packet(eg, "Phản hồi echo", 'red');
    const cg = asm('pingcli', root, { title: "Dấu nhắc lệnh", sub: `ping ${M.PING.host}` });
    const B0 = [ox - 6.2, 4.4, -2.6];
    board(cg, B0, 10.6, 3.4, "Dấu nhắc lệnh");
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
      live(() => lap.position.clone().add(V(0, 1.4, 0.2)), () => (p.r ? 'wired' : "Wi-Fi, cách hai phòng"), "vec grey"));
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
    const lg = asm('ipclaptop', root, { title: "Máy tính xách tay", sub: "không có địa chỉ từ DHCP" });
    device(lg, 'laptop', L, "Máy tính xách tay");
    const rg = asm('dhcpsrv', root, { title: "Máy chủ DHCP của bộ định tuyến", sub: "tự động hóa việc gán IP" });
    device(rg, 'router', R, "Bộ định tuyến có máy chủ DHCP");
    dashed(rg, L, R, "Liên kết không dây");
    const kg = asm('lease', root, { title: "Trao đổi DHCP", sub: "một yêu cầu, rồi một địa chỉ" });
    const ask = packet(kg, "Yêu cầu DHCP", 'blue'), give = packet(kg, `DHCP: ${M.IPC.ip}`, 'red');
    const cg = asm('ipccli', root, { title: "ipconfig", sub: "cấu hình IP" });
    const B0 = [ox - 5.6, 4.2, -2.6];
    board(cg, B0, 11.6, 3.0, "Dấu nhắc lệnh");
    let c = M.ipcAt(0);
    const conf = (a, b, c3) => [`   ${a}`, `   Subnet Mask . . . . . . . . . . . : ${b}`, `   Default Gateway . . . . . . . . . : ${c3}`];
    const screenA = [`C:\\&gt; ipconfig`, "Wireless LAN adapter Wi-Fi:", ...conf(`<span class="r">Autoconfiguration IPv4 Address. . : ${M.IPC.apipa}</span>`, M.IPC.apipaMask, ''), "C:\\&gt; ipconfig /release", "C:\\&gt; ipconfig /renew"];
    const screenB = [`C:\\&gt; ipconfig`, "Wireless LAN adapter Wi-Fi:", ...conf(`IPv4 Address. . . . . . . . . . . : <span class="r">${M.IPC.ip}</span>`, M.IPC.mask, M.IPC.gw), `C:\\&gt; ping ${M.PING.host}`, esc(M.replyLine(M.PING.runs[1].ms[0]))];
    labels.push(...cliLines(7, B0, i => {
      if (c.k < 3) return i < 5 || i - 4 <= c.k ? screenA[i] : null;
      return i < 5 || (c.k === 4 && (i === 5 || c.w > 1.4)) ? screenB[i] : null;
    }),
      live(() => L.clone().add(V(0, 1.3, 0.3)), () => (c.k >= 3 ? M.IPC.ip : c.k >= 1 ? "chưa có địa chỉ" : M.IPC.apipa), 'cli'),
      mark("Máy chủ DHCP", () => R.clone().add(V(0, 1.3, 0.3))));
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
    const ng = asm('nic', root, { title: "Một card giao tiếp mạng", sub: "địa chỉ MAC của nó được ghi cứng vào trong" });
    part(ng, box(5.0, 0.08, 2.2, 0.02), { name: "Bo mạch", pos: [ox, 0.3, 1.2] });
    part(ng, box(1.0, 0.16, 1.0, 0.02), { pal: 'dark', tone: 'lo', name: "Chip điều khiển mạng", pos: [ox - 0.6, 0.42, 1.1] });
    part(ng, box(0.5, 0.12, 0.5, 0.02), { pal: 'dark', tone: 'lo', name: "Chip nhớ", pos: [ox + 0.8, 0.4, 1.3] });
    part(ng, box(0.9, 0.7, 0.9, 0.03), { pal: 'base', name: "Cổng Ethernet", pos: [ox + 2.3, 0.68, 1.2] });
    part(ng, box(3.6, 0.12, 0.3, 0.01), { pal: 'base', tone: 'lo', name: "Đầu nối cạnh", pos: [ox - 0.4, 0.2, 2.45] });
    part(ng, box(1.4, 0.03, 0.5, 0.01), { pal: 'board', tone: 'lo', name: `Nhãn địa chỉ MAC: ${M.MAC}`, pos: [ox - 1.7, 0.36, 1.7] });
    const og = asm('oui', root, { title: "OUI", sub: "nửa đầu: nhà sản xuất" });
    const dg = asm('devid', root, { title: "Phần thiết bị", sub: "nửa sau: NIC này" });
    const tx = i => ox - 3.3 + i * 1.3 + (i > 2 ? 0.2 : 0), Y = 2.6, Z = -0.6;
    const tiles = M.MAC_BYTES.map((b, i) => { const m = part(i < 3 ? og : dg, box(1.0, 0.7, 0.14, 0.04), { pal: i < 3 ? 'blue' : 'red', tone: 'mid', name: `Byte ${i + 1}: ${b}` }); m.userData.home = null; return m; });
    const bits = Array.from({ length: 8 }, (_, j) => { const m = part(dg, box(0.26, 0.26, 0.08, 0.02), { name: "Mũi khoan" }); m.userData.home = null; return m; });
    let m = M.macAt(0);
    const sep = () => ['', ':', '-'][m.fmt];
    labels.push(...M.MAC_BYTES.map((b, i) => ({ cls: 'cli', html: b, at: () => tiles[i].position.clone().add(V(-0.17, 0, 0.1)) })),
      ...[0, 1, 2, 3, 4].map(i => live(() => (sep() ? V((tx(i) + tx(i + 1)) / 2 - 0.05, Y, Z + 0.1) : null), () => sep(), 'cli')),
      mark("OUI: nhà sản xuất", () => V(tx(0) - 0.5, Y + 0.9, Z), 'board'), mark("thiết bị", () => V(tx(3) - 0.5, Y + 0.9, Z), 'board'),
      live(() => V(ox - 3.8, Y - 1.25, Z), () => { const v = parseInt(M.MAC_BYTES[m.k], 16); return `${M.MAC_BYTES[m.k]} = ${M.MAC_BYTES[m.k][0]}×16 + ${parseInt(M.MAC_BYTES[m.k][1], 16)} = ${v} = ${M.toBits(v).slice(0, 4)} ${M.toBits(v).slice(4)}`; }, 'cli'),
      live(() => V(ox - 1.4, Y + 1.6, Z), () => `${["không có dấu phân cách", 'colons', 'hyphens'][m.fmt]}: ${M.MAC_FORMATS[m.fmt]}`, 'cli'),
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
    const sg = asm('camsw', root, { title: "Bộ chuyển mạch", sub: "chuyển tiếp theo địa chỉ MAC" });
    part(sg, box(3.6, 0.5, 1.1, 0.05), { name: "Khóa", pos: [ox, 0.25, -0.6] });
    for (let i = 0; i < 4; i++) part(sg, box(0.4, 0.26, 0.04, 0.02), { pal: 'dark', tone: 'lo', name: `Cổng ${i + 1}`, pos: [px(i), 0.22, -0.04] });
    const hg = asm('camhosts', root, { title: "Thiết bị A, B và C", sub: "mỗi cổng một thiết bị" });
    const hp = [V(ox - 4.4, 0, 2.6), V(ox - 0.4, 0, 3.0), V(ox + 3.6, 0, 2.6)];
    M.CAM.forEach(([d], i) => { device(hg, 'desktop', hp[i], `Thiết bị ${d}`); cable(hg, V(px(i), 0, 0.0), hp[i].clone().add(V(0.85, 0, 0)), `Cáp tới cổng ${i + 1}`); });
    const fg = asm('frame', root, { title: "Dữ liệu", sub: "gửi tới một địa chỉ MAC" });
    const fr = packet(fg, "Dữ liệu");
    const tg = asm('camtable', root, { title: "Bảng CAM", sub: "Địa chỉ MAC → cổng" });
    const B0 = [ox - 3.2, 4.0, -2.4];
    board(tg, B0, 6.4, 1.9, "Bảng CAM");
    let c = M.camAt(0);
    labels.push(...cliLines(4, B0, i => i === 0 ? "thiết bị  địa chỉ MAC         cổng" : (() => { const [d, mac, p] = M.CAM[i - 1], line = `${d}       ${mac}   ${p}`; return d === c.to && c.out > 0 ? `<span class="r">${line}</span>` : line; })(), 0.4),
      ...M.CAM.map(([d], i) => mark(`${d}`, () => hp[i].clone().add(V(0, 1.5, 0)), 'vec')),
      ...[0, 1, 2, 3].map(i => mark(`${i + 1}`, () => V(px(i), 0.66, 0), 'tick')),
      live(() => V(ox - 4.8, 0.3, 4.4), () => `${c.from} gửi cho ${c.to}: chỉ cổng ${M.CAM.find(r => r[0] === c.to)[2]}`, 'board'));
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
    const bg = asm('bits', root, { title: "32 bit", sub: "bốn octet, mỗi octet tám bit" });
    const og = asm('octetbox', root, { title: "Các octet", sub: "mỗi octet từ 0 đến 255 ở dạng thập phân" });
    const oct = M.IPV4_BITS.split('.');
    oct.forEach((_, o) => part(og, box(8 * w + 0.2, 0.12, 0.7, 0.03), { pal: 'base', tone: 'lo', name: `Octet ${o + 1}`, pos: [bx(o, 3.5), Y - 0.42, Z] }));
    const tiles = oct.flatMap((b, o) => [...b].map((d, j) => { const m = part(bg, box(w - 0.04, 0.5, 0.3, 0.03), { name: `Octet ${o + 1}, bit ${j + 1}: ${d}` }); m.userData.home = null; m.position.set(bx(o, j), Y, Z); return m; }));
    let q = M.ipv4At(0);
    labels.push(...oct.flatMap((b, o) => [...b].map((d, j) => ({ cls: 'cli', html: d, at: () => V(bx(o, j) - 0.06, Y + 0.02, Z + 0.2) }))),
      ...M.PLACE.map((v, j) => live(() => V(bx(q.k, j) - 0.1, Y + 0.62, Z), () => `${v}`, 'tick')),
      ...oct.map((b, o) => live(() => (o < q.k || (o === q.k && q.sum > 0.5) ? V(bx(o, 3.5) - 0.2, Y - 0.95, Z + 0.3) : null), () => `${M.fromBits(b)}`, "vec red")),
      ...[0, 1, 2].map(o => live(() => (o < q.k ? V(bx(o, 7) + 0.42, Y - 0.95, Z + 0.3) : null), () => '.', 'vec')),
      live(() => V(ox - 6.2, Y + 1.6, Z), () => (q.k === 3 && q.sum > 0.5 ? `${M.IPV4_BITS} = ${M.IPV4}` : `octet ${q.k + 1}: ${[...oct[q.k]].map((d, j) => (d === '1' ? M.PLACE[j] : null)).filter(Boolean).join(' + ')} = ${M.fromBits(oct[q.k])}`), 'board'));
    ups.push(s => {
      q = M.ipv4At(M.T(s, 'ipv4'));
      tiles.forEach((m, i) => { const o = Math.floor(i / 8), j = i % 8, one = oct[o][j] === '1'; m.material = o === q.k && one ? MAT.red : one && o < q.k ? MAT.base : MAT.paper; m.position.y = Y + (o === q.k && one ? 0.14 * Math.sin(Math.PI * Math.min(1, q.w * 1.6)) : 0); });
    });
  }

  // ---------- 2.2.B an address over its subnet mask: class A, B, C in turn ----------
  {
    const ox = ST.mask, ow = 2.0, xo = o => ox - 3.3 + o * 2.2, Ya = 2.2, Ym = 0.9;
    const ag = asm('ipblocks', root, { title: "Địa chỉ IP", sub: "bốn octet" });
    const mg = asm('maskblocks', root, { title: "Mặt nạ mạng con", sub: "các octet 255 đánh dấu ID mạng" });
    const A = [0, 1, 2, 3].map(o => { const m = part(ag, box(ow, 0.7, 0.3, 0.04), { name: `Octet ${o + 1} của địa chỉ` }); m.userData.home = null; m.position.set(xo(o), Ya, 0); return m; });
    const Mk = [0, 1, 2, 3].map(o => { const m = part(mg, box(ow, 0.7, 0.3, 0.04), { name: `Octet ${o + 1} của mặt nạ` }); m.userData.home = null; m.position.set(xo(o), Ym, 0); return m; });
    const div = rod(mg, { r: 0.03, pal: 'ink', tone: 'hi', name: "Giữa bit mạng và bit máy chủ" });
    let q = M.maskAt(0);
    const cur = () => M.MASKED[q.k], cls = () => M.CLASSES.find(c => c.mask === cur()[1]);
    labels.push(...[0, 1, 2, 3].map(o => live(() => V(xo(o) - 0.3, Ya, 0.2), () => `${M.octets(cur()[0])[o]}`, 'cli')),
      ...[0, 1, 2, 3].map(o => live(() => V(xo(o) - 0.3, Ym, 0.2), () => `${M.octets(cur()[1])[o]}`, 'cli')),
      mark('address', () => V(xo(0) - 1.3, Ya, 0), 'axis'), mark('mask', () => V(xo(0) - 1.3, Ym, 0), 'axis'),
      live(() => (q.split > 0.5 ? V((xo(0) + xo(cls().net - 1)) / 2 - 0.6, Ya + 0.75, 0) : null), () => "ID mạng", "vec blue"),
      live(() => (q.split > 0.5 ? V((xo(cls().net) + xo(3)) / 2 - 0.4, Ya + 0.75, 0) : null), () => "ID máy chủ", "vec red"),
      live(() => V(ox - 4.4, -0.3, 0.8), () => `lớp ${cls().cls}: mạng ${M.networkId(...cur())}, ${cls().hostBits} bit máy chủ, 2<sup>${cls().hostBits}</sup> − 2 = ${M.comma(cls().hosts)} host`, 'board'));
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
    const lg = asm('lanpad', root, { title: "Mạng LAN", sub: "địa chỉ riêng" });
    part(lg, cyl(3.0, 0.05, 48), { pal: 'base', tone: 'faint', name: "Mạng LAN", pos: [ox - 3.6, 0.02, 0] });
    device(lg, 'laptop', lapP, "Máy tính xách tay"); device(lg, 'phone', phP, "Điện thoại");
    cable(lg, lapP, rP, "Cáp Ethernet"); dashed(lg, phP, rP, "Liên kết không dây");
    const eg = asm('edge', root, { title: "Bộ định tuyến", sub: `địa chỉ công cộng ${M.KINDS.pub}` });
    device(eg, 'router', rP, "Bộ định tuyến");
    const ig = asm('inet', root, { title: "Internet", sub: "các bộ định tuyến loại bỏ đích là địa chỉ riêng" });
    device(ig, 'cloud', iP, "Internet"); device(ig, 'server', wP, "Máy chủ web"); device(ig, 'laptop', oP, "Một máy tính ở nơi khác");
    cable(ig, rP, iP, "Tới ISP", { r: 0.07, pal: 'ink' }); cable(ig, iP, wP, "Internet"); cable(ig, iP, oP, "Internet");
    const kg = asm('kpk', root, { title: "Ba chuyến đi", sub: "ra ngoài, vào trong, và tới chính nó" });
    const pk = packet(kg, "Gói tin");
    let q = M.kindsAt(0);
    const trips = [[lapP, rP, iP, wP], [oP, iP], []].map(p => p.map(v => v.clone().setY(0.5)));
    labels.push(mark(`${M.KINDS.lan}`, () => lapP.clone().add(V(-0.2, -0.3, 1.1)), 'cli'), mark('192.168.1.102', () => phP.clone().add(V(-0.6, 1.25, 0)), 'cli'),
      mark(`${M.KINDS.pub}`, () => rP.clone().add(V(-0.6, 1.25, 0)), 'cli'), mark(`${M.KINDS.web}`, () => wP.clone().add(V(-0.8, 1.9, 0)), 'cli'),
      mark('private', () => V(ox - 6.4, 0.2, 2.6), 'board'), mark('public', () => V(ox + 0.6, 0.2, 2.6), 'board'),
      live(() => (pk.visible ? pk.position.clone().add(V(0, 0.5, 0)) : null), () => ['to ' + M.KINDS.web, 'to ' + M.KINDS.stray, 'to ' + M.LOOPBACK][q.k], 'cli'),
      live(() => (q.k === 1 && q.go > 0.99 ? iP.clone().add(V(0, 1.7, 0)) : null), () => "bị loại bỏ: một địa chỉ riêng", "vec red"),
      live(() => (q.k === 2 && q.go > 0.1 ? lapP.clone().add(V(-0.9, 1.9, 0)) : null), () => "loopback: quay lại chính nó", "vec red"));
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
    const lg = asm('arplan', root, { title: "Một mạng cục bộ", sub: "một bộ chuyển mạch và bốn thiết bị" });
    device(lg, 'switch', sP, "Khóa"); device(lg, 'laptop', lapP, "Máy tính xách tay");
    M.ARP.hosts.forEach(([n], i) => device(lg, ['printer', 'desktop', 'nas'][i], hp[i], n));
    [lapP, ...hp].forEach(p => cable(lg, sP, p, "Cáp Ethernet"));
    const rq = asm('arpreq', root, { title: "Yêu cầu ARP", sub: `ai có ${M.ARP.target[1]}?` });
    const reqs = [0, 1, 2, 3].map(i => packet(rq, "Yêu cầu ARP (gửi tới tất cả)", 'blue'));
    const rp = asm('arprep', root, { title: "Phản hồi ARP", sub: `${M.ARP.target[1]} nằm ở ${M.ARP.target[2]}` });
    const rep = packet(rp, "Phản hồi ARP");
    let q = M.arpAt(0);
    const S = sP.clone().setY(0.5), at5 = p => p.clone().setY(0.5);
    labels.push(mark(`${M.ARP.from[1]}`, () => lapP.clone().add(V(0, 1.2, 0.3)), 'cli'),
      ...M.ARP.hosts.map(([, ip, mac], i) => mark(`${ip}<br>${mac}`, () => hp[i].clone().add(V(0, 1.6, 0.3)), 'cli')),
      live(() => (q.req > 0 && q.req < 1 ? S.clone().add(V(-1.4, 1.3, 0)) : null), () => `ai có ${M.ARP.target[1]}? hãy báo cho ${M.ARP.from[1]}`, "vec blue"),
      live(() => (q.rep > 0 && q.rep < 1 ? S.clone().add(V(0.6, 1.9, 0)) : null), () => `${M.ARP.target[1]} nằm ở ${M.ARP.target[2]}`, "vec red"),
      live(() => (q.known ? lapP.clone().add(V(-0.8, 1.9, 0)) : null), () => `đã biết: ${M.ARP.target[1]} → ${M.ARP.target[2]}`, 'cli'));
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
      const a = asm(`ep${i}`, root, { title: g.group[0].toUpperCase() + g.group.slice(1), sub: `lý tưởng cho ${g.ideal}` });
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
        for (const ph of [0, Math.PI]) part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 81 }, (_, k) => { const x = x0 + (x1 - x0) * k / 80, a = k / 80 * TAU * 14 + ph; return V(x, hY + Math.sin(a) * 0.08, z + Math.cos(a) * 0.08); })), 240, 0.04, 6), { pal: ph ? 'paper' : 'dark', tone: 'mid', name: "Cặp dây đồng xoắn" });
        if (m.id === 'stp') part(g, cyl(0.2, x1 - x0 - 1.2, 24).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Lớp lá kim loại chắn", pos: [ox + 0.6, hY, z], mat: shadeMat('dark', { opacity: 0.35 }) });
      } else if (m.id === 'coax') {
        // cut back in steps at the left end: jacket, shield, insulation, copper core
        [[0.22, 0, 'paper', "Vỏ ngoài"], [0.18, 0.5, 'dark', "Lớp lưới bện chắn"], [0.12, 0.9, 'board', "Vật liệu cách nhiệt"], [0.05, 1.2, 'ink', "Lõi đồng"]].forEach(([r, cutx, pal, nm]) => part(g, cyl(r, x1 - x0 - cutx, 24).rotateZ(Math.PI / 2), { pal, tone: 'mid', name: nm, pos: [ox + cutx / 2, hY, z] }));
      } else if (m.id === 'fiber') {
        part(g, cyl(0.16, x1 - x0, 24).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Lớp bọc và vỏ ngoài", mat: shadeMat('paper', { opacity: 0.5 }), pos: [ox, hY, z] });
        part(g, cyl(0.05, x1 - x0, 12).rotateZ(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "Lõi thủy tinh", pos: [ox, hY, z] });
      } else {
        device(g, 'ap', V(x0 - 0.2, 0, z), "Điểm truy cập"); device(g, 'laptop', V(x1 + 0.4, 0, z), "Máy tính xách tay");
        dashed(g, V(x0 + 0.4, 0, z), V(x1 - 0.2, 0, z), "Liên kết không dây", { h: hY });
      }
      const pk = packet(g, `Tín hiệu trên ${m.name}`, 'blue', [0.4, 0.26, 0.26]);
      return { pk, z, m };
    });
    const eg = asm('emi', root, { title: "Một đèn huỳnh quang", sub: "một nguồn gây EMI" });
    part(eg, cyl(0.12, 3.6, 20).rotateX(Math.PI / 2), { name: "Ống đèn huỳnh quang", pos: [ox, 2.2, 0] });
    [-1, 1].forEach(e => part(eg, cyl(0.15, 0.2, 20).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "Đầu đèn", pos: [ox, 2.2, e * 1.9] }));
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
    const sg = asm('dhcpsrv2', root, { title: "Máy chủ DHCP của bộ định tuyến", sub: `dải cấp phát ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}` });
    device(sg, 'router', rP, "Bộ định tuyến có máy chủ DHCP");
    const stg = asm('static', root, { title: "Địa chỉ tĩnh", sub: "đặt thủ công, không bao giờ thay đổi" });
    const sp = [V(ox + 3.0, 0, -2.8), V(ox + 4.8, 0, -1.0), V(ox + 3.6, 0, 0.9)];
    M.STATIC.forEach(([n], i) => { device(stg, ['printer', 'camera', 'nas'][i], sp[i], n); cable(stg, rP, sp[i], "Cáp Ethernet"); });
    const dg = asm('dyn', root, { title: "Địa chỉ động", sub: "được DHCP cấp trong khi đang kết nối" });
    const vp = [V(ox - 5.2, 0, 0.8), V(ox - 3.0, 0, 2.6), V(ox - 0.4, 0, 3.0), V(ox + 1.6, 0, 1.6)];
    const vis = M.VISITS.map(([n], i) => { const d = device(dg, ['laptop', 'phone', 'tablet', 'phone'][i], vp[i], n); return d; });
    const links = M.VISITS.map((_, i) => dashed(dg, vp[i], rP, "Liên kết không dây"));
    const lease = packet(dg, "Thuê địa chỉ DHCP", 'blue');
    let t = 0, held = new Map();
    const here = ([, a, b]) => M.ss(a - 0.6, a, t) - M.ss(b - 0.6, b, t);
    labels.push(...M.STATIC.map(([, ip], i) => mark(ip, () => sp[i].clone().add(V(0.2, 1.4, 0.3)), 'cli')),
      ...M.VISITS.map((v, i) => live(() => (here(v) > 0.5 && held.has(v[0]) ? vp[i].clone().add(V(0, 1.4, 0.3)) : null), () => `${M.POOL.net}.${held.get(v[0])}`, 'cli')),
      live(() => rP.clone().add(V(-2.6, 1.6, 0)), () => `dải cấp phát: đã cấp ${held.size} trên ${M.POOL.size}`, 'board'),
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
    const pg = asm('aiprompt', root, { title: "Đề bài", sub: "người dùng, thiết bị, cách dùng, ngân sách" });
    const B0 = [ox - 6.4, 4.6, -2.8];
    board(pg, B0, 7.6, 1.9, "Câu lệnh");
    labels.push(...cliLines(4, B0, i => [`Hãy thiết kế một mạng cho văn phòng của tôi:`, `${A.prompt.users} users: ${A.prompt.devices}`, `use: ${A.prompt.use}`, `ngân sách: $${A.prompt.budget}`][i], 0.4));
    const sg = asm('aisug', root, { title: "Gợi ý của AI", sub: `$${M.comma(A.costS)}, trên ${A.badNet}` });
    const sx = ox - 3.0;
    part(sg, box(5.4, 0.06, 3.6, 0.03), { pal: 'base', tone: 'faint', name: "Thiết kế được gợi ý", pos: [sx, 0.03, 0.6] });
    part(sg, box(3.0, 0.3, 0.8, 0.03), { name: "Bộ chuyển mạch lõi có quản lý, 48 cổng", pos: [sx - 0.8, 0.2, -0.5] });
    for (let i = 0; i < 12; i++) part(sg, box(0.14, 0.08, 0.02), { pal: 'dark', tone: 'lo', name: "Bộ chuyển mạch lõi có quản lý, 48 cổng", pos: [sx - 2.0 + i * 0.22, 0.2, -0.09] });
    [-1.8, -0.2, 1.4].forEach(x => device(sg, 'ap', V(sx + x, 0.06, 1.3), "Điểm truy cập gắn trần"));
    part(sg, box(1.0, 0.5, 0.7, 0.03), { pal: 'dark', tone: 'mid', name: "Thiết bị tường lửa phần cứng", pos: [sx + 1.6, 0.3, -0.5] });
    device(sg, 'server', V(sx + 2.0, 0.06, 2.0), "Máy chủ giá rack");
    const fg = asm('aifit', root, { title: "Cái phù hợp", sub: `$${A.costF}: một cổng và một bộ chuyển mạch` });
    const fx = ox + 3.6;
    part(fg, box(3.2, 0.06, 3.6, 0.03), { pal: 'base', tone: 'faint', name: "Thiết kế đúng cỡ", pos: [fx, 0.03, 0.6] });
    device(fg, 'router', V(fx - 0.6, 0.06, 0.2), "Cổng không dây"); device(fg, 'switch', V(fx + 0.4, 0.06, 1.6), "bộ chuyển mạch 8 cổng");
    const ring = rings(fg, V(fx - 0.6, 0.9, 0.2), "Vùng phủ sóng không dây", { r: 1.2 });
    let q = M.aiAt(0);
    labels.push(mark(`được gợi ý: $${M.comma(A.costS)}`, () => V(sx - 2.6, 0.2, 2.9), 'board'), mark(`phù hợp: $${A.costF}`, () => V(fx - 1.5, 0.2, 2.9), 'board'),
      mark(`mạng ${A.badNet}: không phải địa chỉ riêng`, () => V(sx, 1.5, -1.4), "vec red"),
      ...A.criteria.map((c, i) => live(() => (i < q.k ? V(ox + 1.6, 4.3 - i * 0.48, -2.8) : null), () => `${c.padEnd(19)} ${A.verdict[i][0] ? '✓' : '✗'}   ${A.verdict[i][1] ? '✓' : '✗'}`, 'cli')),
      live(() => (q.k > 0 ? V(ox + 1.6, 4.8, -2.8) : null), () => `${'need'.padEnd(19)} AI  vừa`, 'cli'));
    ups.push(s => { const t = M.T(s, 'ai'); q = M.aiAt(t); ring(t); });
  }

  // ---------- 2.4.B a NAS as a media server: set up step by step, then streaming ----------
  {
    const ox = ST.server, nP = V(ox, 0, -0.6), gP = V(ox - 1.8, 0, -2.8);
    const ng = asm('nasbox', root, { title: "Máy chủ đa phương tiện", sub: `một NAS tại ${M.SERVER.ip}` });
    const nas = device(ng, 'nas', nP, "NAS (thiết bị làm máy chủ)"); nas.scale.setScalar(1.3);
    M.SERVER.folders.forEach((f, i) => part(ng, box(0.9, 0.06, 0.6, 0.02), { pal: 'board', tone: 'lo', name: `Thư mục dùng chung: ${f}`, pos: [ox + 2.4 + (i % 2) * 1.3, 0.04, -1.4 + Math.floor(i / 2) * 0.9] }));
    device(ng, 'router', gP, "Cổng không dây"); cable(ng, gP, nP, "Cáp Ethernet (có dây, để nhanh và ổn định)");
    const cg = asm('clients', root, { title: "Các thiết bị khác", sub: "truy cập các thư mục dùng chung" });
    const cp = [V(ox - 4.8, 0, 1.2), V(ox - 1.0, 0, 3.0), V(ox + 3.6, 0, 2.6)];
    ['tv', 'laptop', 'console'].forEach((k, i) => device(cg, k, cp[i], M.SERVER.clients[i][0]));
    dashed(cg, gP, cp[0], "Liên kết không dây"); dashed(cg, gP, cp[1], "Liên kết không dây"); cable(cg, gP, cp[2], "Cáp Ethernet");
    const sg = asm('streams', root, { title: "Phát trực tuyến", sub: "phương tiện, tệp và một trò chơi" });
    const pks = M.SERVER.clients.map(([c, f]) => packet(sg, `${f} tới ${c.toLowerCase()}`));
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
    const ng = asm('latnet', root, { title: "Một mạng gia đình", sub: "bộ định tuyến, máy tính xách tay, NAS, IoT và một vị khách" });
    device(ng, 'cloud', iP, "Internet"); device(ng, 'router', rP, "Bộ định tuyến");
    const devs = { cam: device(ng, 'camera', P.cam, "Camera thông minh"), th: device(ng, 'thermostat', P.th, "Bộ điều nhiệt"), lap: device(ng, 'laptop', P.lap, "Máy tính xách tay"), nas: device(ng, 'nas', P.nas, 'NAS'), gst: device(ng, 'phone', P.gst, "Điện thoại của khách") };
    cable(ng, iP, rP, "Tới ISP", { r: 0.07, pal: 'ink' }); cable(ng, rP, P.nas, "Cáp Ethernet");
    for (const k of ['cam', 'th', 'lap', 'gst']) dashed(ng, rP, P[k], "Liên kết không dây");
    const ag = asm('attack', root, { title: "Đường đi của đối thủ", sub: "vào qua camera, rồi di chuyển ngang" });
    const segs = [0, 1, 2].map(() => rod(ag, { r: 0.07, pal: 'red', tone: 'hi', name: "Di chuyển ngang" }));
    const head = packet(ag, "Đối thủ", 'red', [0.36, 0.36, 0.36]);
    const wg = asm('segwall', root, { title: "Các biện pháp kiểm soát", sub: "các phân đoạn, một mạng khách, thông tin đăng nhập mới" });
    const walls = [[ox + 1.1, -2.6, 3.4, 1.8, "phân đoạn IoT"], [ox - 2.0, 3.2, 1.8, 1.6, "Mạng khách"]].map(([x, z, w, d, n]) => { const m = part(wg, box(w, 0.9, d, 0.04), { pal: 'blue', tone: 'lo', name: n, pos: [x, 0.45, z], mat: shadeMat('blue', { opacity: 0.16 }) }); m.userData.home = null; return m; });
    const lock = part(wg, box(0.36, 0.3, 0.2, 0.05), { pal: 'blue', tone: 'hi', name: "Thông tin đăng nhập mới, WPA3, tắt WPS", pos: [rP.x, 1.25, rP.z] }); lock.userData.home = null;
    const hops = [[iP, P.cam], [P.cam, P.lap], [P.lap, P.nas]].map(([a, b]) => [a.clone().setY(0.7), b.clone().setY(0.7)]);
    let q = M.latAt(0), ctl = 0;
    const stopAt = 1.3;   // with the controls, the path ends here: at the IoT segment's edge
    labels.push(mark("Internet", () => iP.clone().add(V(0, 1.6, 0))), mark("Bộ định tuyến", () => rP.clone().add(V(0.5, 1.2, 0))),
      ...[['cam', "Camera thông minh"], ['th', "Bộ điều nhiệt"], ['lap', "Máy tính xách tay"], ['nas', 'NAS'], ['gst', "Điện thoại của khách"]].map(([k, n]) => mark(n, () => P[k].clone().add(V(0, 1.45, 0.3)))),
      live(() => (ctl < 0.5 && q.d > 0.05 ? P.cam.clone().add(V(-1.6, 2.1, 0)) : null), () => M.LATERAL.weak, "vec red"),
      live(() => (ctl > 0.5 ? V(ox + 1.1, 1.2, -1.4) : null), () => "phân đoạn IoT", "vec blue"), live(() => (ctl > 0.5 ? V(ox - 2.0, 1.2, 4.2) : null), () => "mạng khách", "vec blue"),
      live(() => (ctl > 0.5 && q.d >= stopAt ? hops[1][0].clone().lerp(hops[1][1], 0.3).add(V(0.3, 0.5, 0)) : null), () => "✕ bị chặn ở phân đoạn", "vec red"));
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
    const fg = asm('fwall', root, { title: "Tường lửa", sub: "giữa mạng LAN và Internet" });
    part(fg, box(0.5, 2.0, 5.2, 0.04), { pal: 'base', name: "Bức tường ngăn cách", pos: [W, 1.0, 0.2] });
    for (let r = 0; r < 4; r++) part(fg, box(0.52, 0.04, 5.22, 0.01), { pal: 'dark', tone: 'lo', name: "Bức tường ngăn cách", pos: [W, 0.4 + r * 0.45, 0.2] });
    device(fg, 'laptop', lan[0], "Máy tính xách tay"); device(fg, 'desktop', lan[1], "Máy tính để bàn"); device(fg, 'server', wan[0], "Máy chủ trên Internet"); device(fg, 'cloud', wan[1], "Internet");
    lan.forEach(p => cable(fg, p, V(W, 0, 0.2), "Cáp Ethernet")); wan.forEach(p => cable(fg, p, V(W, 0, 0.2), "Internet"));
    const rg = asm('fwrules', root, { title: "Các quy tắc", sub: "kiểm tra từ trên xuống; quy tắc khớp đầu tiên quyết định" });
    const B0 = [ox - 5.4, 5.0, -2.8];
    board(rg, B0, 10.4, 2.2, "Quy tắc tường lửa");
    const pg = asm('fwpk', root, { title: "Gói tin", sub: "hướng, giao thức, cổng" });
    const pk = packet(pg, "Gói tin", 'paper', [0.6, 0.4, 0.36]);
    let q = M.fwAt(0);
    const row = r => `${r + 1}  ${M.RULES[r][0].padEnd(6)} ${M.RULES[r][1].padEnd(4)} ${String(M.RULES[r][2]).padEnd(4)} ${String(M.RULES[r][3]).padEnd(5)} ${M.RULES[r][4]}`;
    labels.push(...cliLines(5, B0, i => i === 0 ? '#  action dir  prot port  for' : (q.on > 0.1 && q.rule === i - 1 ? `<span class="r">${esc(row(i - 1))}</span>` : esc(row(i - 1))), 0.4),
      live(() => (pk.visible ? pk.position.clone().add(V(0, 0.55, 0)) : null), () => `${q.p[0]} ${q.p[1]} ${q.p[2]}`, 'cli'),
      live(() => (q.on > 0.3 ? V(W - 0.6, 2.6, 0.2) : null), () => `quy tắc ${q.rule + 1}: ${M.RULES[q.rule][0]}`, M.RULES[q.rule][0] === 'allow' ? "vec blue" : "vec red"),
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
    const pg = asm('zpads', root, { title: "Các vùng", sub: "các phân đoạn gồm những thiết bị được nhóm lại" });
    pads.forEach(([x, z], i) => part(pg, box(i === 3 ? 8.6 : 4.2, 0.06, i === 3 ? 2.6 : 3.4, 0.03), { pal: i === 3 ? 'base' : 'blue', tone: 'faint', name: i === 3 ? "Mọi thứ khác" : `Vùng ${i + 1}`, pos: [ox + x, 0.03, z], mat: i === 3 ? undefined : shadeMat('blue', { opacity: 0.22 }) }));
    const dg = asm('zdevs', root, { title: "Các thiết bị", sub: `${M.ZDEV.length} thiết bị` });
    const kinds = { Camera: 'camera', 'Doorbell camera': 'camera', 'Game console': 'console', 'Media server': 'nas', 'Smart TV': 'tv', Laptop: 'laptop', Tablet: 'tablet', Phone: 'phone', 'Office PC': 'desktop', 'Office server': 'server', Thermostat: 'thermostat', 'Smart speaker': 'speaker', 'Guest phone': 'phone' };
    const ds = M.ZDEV.map(n => { const d = device(dg, kinds[n], V(ox, 0.06, 0), n); d.scale.setScalar(0.7); return d; });
    // slot of device d under grouping g: its order among the devices in the same zone
    const slot = (g, d) => { const z = M.zoneOf(g, d), mates = M.ZDEV.filter(x => M.zoneOf(g, x) === z), j = mates.indexOf(d), [x, zz] = pads[z], cols = z === 3 ? 6 : 3; return V(ox + x + ((j % cols) - (Math.min(mates.length, cols) - 1) / 2) * (z === 3 ? 1.35 : 1.25), 0.06, zz + (Math.floor(j / cols) - (Math.ceil(mates.length / cols) - 1) / 2) * 1.3); };
    let q = M.zonesAt(0);
    labels.push(...[0, 1, 2].map(i => live(() => V(ox + pads[i][0], 0.2, pads[i][1] - 2.1), () => M.GROUPINGS[q.k].zones[i][0], "vec blue")),
      mark("mọi thứ khác", () => V(ox - 4.2, 0.2, 4.2), 'board'),
      live(() => V(ox - 6.6, 2.6, -3.6), () => `nhóm theo ${M.GROUPINGS[q.k].by}`, 'board'));
    ups.push(s => {
      q = M.zonesAt(M.T(s, 'zones'));
      ds.forEach((d, i) => { const a = slot(q.prev, M.ZDEV[i]), b = slot(q.k, M.ZDEV[i]); arc(d.position, a, b, q.move, a.distanceTo(b) > 0.1 ? 1.0 : 0); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
