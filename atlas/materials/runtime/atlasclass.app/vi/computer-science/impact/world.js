// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Computing's effects made physical: a locked box crossing a network, effects spreading out from an app, a program
// passed from user to user, homes on and off the network, a model trained on a skewed sample, a crowd's reports, copies
// of a work, licences, data that piles up, clues that narrow a town to one person, layers of authentication, a virus,
// and a rogue access point.
// Color code: red is what the page is about: the private key, the harmful effect, the unintended use, the new line out to
// the valley, the wrong output, the report in flight, the plagiarized copy, the change, the one person identified, the
// attacker, the virus, the rogue access point. Blue is the second thing: the public key, the beneficial effect, the
// intended use, homes online, right outputs, the tally, the creator's name, the owner, the scanner and the patch, the
// real access point. Grey (dark, ink) is neither: the shared symmetric key, the eavesdropper, people filtered out.
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat, TONE } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { pk: 0, fx: 36, spread: 70, divide: 104, bias: 138, crowd: 172, ip: 206, lic: 238, mon: 270, pii: 302, auth: 336, mal: 370, net: 404 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const TAU = Math.PI * 2;
// a block moved and sized every frame
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const moved = m => { m.userData.home = null; return m; };
const hide = (m, on) => { m.visible = on; return m; };
// a solid with its own fading material (a clone of the palette's), faded with .fade(a)
function fader(parent, geo, pal, name, opts = {}) {
  const mat = shadeMat(pal, { opacity: 0.999 });   // never cached below opacity 1: this part's own
  const m = moved(part(parent, geo, { pal, name, mat, ...opts }));
  m.fade = a => { mat.uniforms.uOpacity.value = a; m.visible = a > 0.02; };
  return m;
}
// many copies of one solid, posed every frame (the biology swarm pattern)
const P3 = V(), S3 = V(), Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4();
function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, r = 12, c = [0, 0, 0] }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.boundingSphere = new THREE.Sphere(V(...c), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, sy = s) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, sy, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
const lerp = (a, b, u) => a + (b - a) * u;
// a point along a hop from a to b, lifted by h at the middle
const hop = (out, a, b, u, h) => out.lerpVectors(a, b, u).add(V(0, Math.sin(Math.PI * u) * h, 0));

// a padlock: body and a shackle that lifts to open (set with .shut(0..1)); a key: bow, shaft and bit
function padlock(parent, pal, name) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(0.62, 0.5, 0.24, 0.05), { pal, tone: 'hi', name });
  const sh = part(g, new THREE.TorusGeometry(0.19, 0.05, 10, 24, Math.PI), { pal: 'dark', tone: 'hi', name: `${name}: quai khoá` });
  sh.userData.home = null;
  g.shut = a => { sh.position.set(0, 0.25 + 0.24 * (1 - a), 0); };
  g.shut(1);
  return g;
}
function keyShape(parent, pal, name) {
  const g = new THREE.Group(); parent.add(g);
  part(g, new THREE.TorusGeometry(0.17, 0.06, 10, 24), { pal, tone: 'hi', name, pos: [-0.42, 0, 0] });
  part(g, box(0.62, 0.08, 0.08, 0.02), { pal, tone: 'hi', name, pos: [0.04, 0, 0] });
  part(g, box(0.08, 0.2, 0.08, 0.02), { pal, tone: 'hi', name, pos: [0.26, -0.1, 0] });
  part(g, box(0.08, 0.14, 0.08, 0.02), { pal, tone: 'hi', name, pos: [0.12, -0.07, 0] });
  return g;
}
// a desktop computer: screen on a stand
function computer(parent, x, y, name) {
  part(parent, box(1.7, 1.15, 0.12, 0.04), { pal: 'paper', tone: 'mid', name, pos: [x, y + 0.95, 0] });
  part(parent, box(0.16, 0.42, 0.16, 0.03), { pal: 'base', tone: 'lo', name, pos: [x, y + 0.2, 0] });
  part(parent, box(0.9, 0.06, 0.6, 0.02), { pal: 'base', tone: 'lo', name, pos: [x, y, 0] });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener, 5.6: public key encryption (and, below it, symmetric; above it, the certificate authority) ----------
  {
    const X = ST.pk, xs = X - 4.4, xr = X + 4.4, yl = 0.6, ys = -3.6, wire = -0.15;
    const net = asm('wire', root, { title: "Mạng", sub: "bất kỳ ai trên đường đi đều thấy được những gì đi qua" });
    setRod(rod(net, { r: 0.03, pal: 'ink', tone: 'lo', name: "Liên kết mạng" }), V(xs - 1, yl + wire - 0.45, 0), V(xr + 1, yl + wire - 0.45, 0));
    const ends = asm('ends', root, { title: "Bên gửi và bên nhận", sub: "hai máy tính, một thông điệp" });
    computer(ends, xs - 2.1, yl - 0.6, "Máy tính của bên gửi"); computer(ends, xr + 2.1, yl - 0.6, "Máy tính của bên nhận");
    // the message box, the receiver's public key (an open padlock) and private key
    const mb = asm('message', root, { title: "Thông điệp", sub: "chỉ đọc được sau khi được giải mã" });
    const msg = moved(part(mb, box(1.2, 0.9, 0.9, 0.05), { pal: 'paper', tone: 'mid', name: "Thông điệp" }));
    const pub = asm('pubkey', root, { title: "Khoá công khai", sub: "một ổ khoá đang mở: ai cũng có thể bấm khoá lại" });
    const lock = padlock(pub, 'blue', "Khoá công khai của bên nhận"); lock.userData.home = null;
    const spare = padlock(pub, 'blue', "Khoá công khai: bản sao cho mọi người"); spare.position.set(xr + 2.1, yl + 1.75, 0); spare.shut(0);
    const prv = asm('prvkey', root, { title: "Khoá riêng", sub: "do bên nhận giữ; là khoá duy nhất mở được ổ khoá" });
    const key = keyShape(prv, 'red', "Khoá riêng của bên nhận"); key.userData.home = null;
    const eve = asm('eve', root, { title: "Kẻ nghe lén", sub: "thấy chiếc hộp đi qua, nhưng không mở được" });
    part(eve, box(1.1, 0.8, 0.1, 0.03), { pal: 'dark', tone: 'mid', name: "Kẻ nghe lén", pos: [X, yl - 2.0, 0] });
    part(eve, box(0.12, 0.6, 0.12, 0.03), { pal: 'dark', tone: 'lo', name: "Kẻ nghe lén", pos: [X, yl - 1.3, 0] });
    // the certificate authority (look.ca): a seal flies to the public key and rides with it
    const caA = asm('ca', root, { title: "Một tổ chức cấp chứng chỉ", sub: "xác nhận rằng khoá công khai này là của bên nhận" });
    part(caA, box(2.2, 0.9, 0.7, 0.05), { pal: 'base', tone: 'mid', name: "Tổ chức cấp chứng chỉ", pos: [X, yl + 3.6, 0] });
    const cert = moved(part(caA, box(0.5, 0.36, 0.04, 0.01), { pal: 'paper', tone: 'hi', name: "Chứng chỉ số" }));
    const seal = moved(part(caA, cyl(0.1, 0.05, 20).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "Con dấu của tổ chức cấp chứng chỉ" }));
    // symmetric (look.sym): one shared key, a copy at each end, and a padlock that only that key works
    const sym = asm('symmetric', root, { title: "Mã hoá khoá đối xứng", sub: "một khoá dùng để khoá và mở" });
    setRod(rod(sym, { r: 0.03, pal: 'ink', tone: 'lo', name: "Liên kết mạng" }), V(xs - 1, ys + wire - 0.45, 0), V(xr + 1, ys + wire - 0.45, 0));
    computer(sym, xs - 2.1, ys - 0.6, "Máy tính của bên gửi"); computer(sym, xr + 2.1, ys - 0.6, "Máy tính của bên nhận");
    const smsg = moved(part(sym, box(1.2, 0.9, 0.9, 0.05), { pal: 'paper', tone: 'mid', name: "Thông điệp" }));
    const slock = padlock(sym, 'dark', "Ổ khoá"); slock.userData.home = null;
    const k1 = keyShape(sym, 'ink', "Khoá dùng chung (bản của bên gửi)"), k2 = keyShape(sym, 'ink', "Khoá dùng chung (bản của bên nhận)"); k1.userData.home = k2.userData.home = null;
    let st = M.pkAt(0), sy = 0, ca = 0;
    const box0 = V(xs, yl, 0), tmp = V(), keyHome = V(xr + 2.1, yl - 0.95, 0.5);
    const k1Home = V(xs - 2.1, ys - 0.95, 0.5), k2Home = V(xr + 2.1, ys - 0.95, 0.5), k2Lock = V(xr - 0.55, ys - 0.12, 0.85);
    const carry = (b0, y) => V(lerp(b0, xr, st.send), y, 0);
    labels.push(
      mark('sender', () => V(xs - 2.1, yl + 1.85, 0)), mark('receiver', () => V(xr + 2.1, yl + 3.45, 0)),
      live(() => sy > 0.5 ? V(xs - 2.1, ys + 1.85, 0) : null, () => 'sender'), live(() => sy > 0.5 ? V(xr + 2.1, ys + 1.85, 0) : null, () => 'receiver'),
      live(() => st.show > 0.3 ? carry(xs, yl).add(V(0, 0.8, 0)) : null, () => st.shut > 0.5 && st.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain, 'val'),
      live(() => st.show > 0.3 ? carry(xs, yl).add(V(0, 1.2, 0)) : null, () => st.shut > 0.5 && st.reveal < 0.5 ? 'encrypted' : st.reveal >= 0.5 ? 'decrypted' : 'plaintext', 'mark'),
      live(() => V(xr + 2.1, yl + 2.95, 0), () => "khoá công khai", "vec blue"),
      live(() => st.show > 0.3 && st.key < 0.05 || st.reveal > 0.95 ? keyHome.clone().add(V(0, -0.5, 0)) : null, () => "khoá riêng", "vec red"),
      mark('eavesdropper', () => V(X, yl - 2.5, 0.3)),
      live(() => st.send > 0.2 && st.send < 0.85 ? V(X, yl - 2.85, 0.3) : null, () => `chỉ thấy ${M.MSG.cipher}`, 'mark'),
      live(() => ca > 0.5 ? V(X, yl + 4.35, 0) : null, () => "tổ chức cấp chứng chỉ", 'board'),
      live(() => sy > 0.5 ? V(xs - 3, ys + 2.4, 0) : null, () => "khoá đối xứng: một khoá dùng chung", 'board'),
      live(() => sy > 0.5 ? V(xs - 3, yl + 3.2, 0) : null, () => "khoá công khai: một cặp khoá", 'board'),
      live(() => sy > 0.5 && st.show > 0.3 ? V(lerp(xs, xr, st.send), ys + 0.8, 0) : null, () => st.shut > 0.5 && st.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain, 'val'));
    ups.push((s, look) => {
      st = M.pkAt(M.U(s, 'pk')); sy = look.sym || 0; ca = look.ca || 0;
      const vis = st.show > 0.02;
      // the box, carried across
      msg.position.copy(carry(xs, yl)); msg.visible = vis;
      // the padlock: from the receiver to the box's front, then with it
      const front = carry(xs, yl).add(V(0, -0.05, 0.6));
      if (st.pub < 1) hop(lock.position, V(xr + 2.1, yl + 1.75, 0), box0.clone().add(V(0, -0.05, 0.6)), st.pub, 1.6); else lock.position.copy(front);
      lock.visible = vis; lock.shut(st.shut * (1 - st.open));
      // the private key: from its place by the receiver into the lock, and back out at the end
      const inLock = V(xr, yl - 0.12, 0.85).add(V(-0.55, 0, 0));
      if (st.reveal > 0) key.position.lerpVectors(inLock, keyHome, st.reveal); else key.position.lerpVectors(keyHome, inLock, st.key);
      key.visible = vis;
      // the certificate rides on the travelling padlock
      caA.visible = ca > 0.5; cert.visible = seal.visible = vis; sym.visible = sy > 0.5;
      if (ca > 0.5) { hop(tmp, V(X, yl + 3.1, 0.4), lock.position.clone().add(V(0, 0.75, 0)), st.cert, 0.4); cert.position.copy(tmp); seal.position.copy(tmp).add(V(0.12, -0.05, 0.04)); }
      // the symmetric lane, on the same clock: the sender's key locks it, the receiver's identical copy opens it
      const so = sy > 0.5 && vis;
      [smsg, slock, k1, k2].forEach(m => { m.visible = so; });
      if (so) {
        smsg.position.set(lerp(xs, xr, st.send), ys, 0);
        slock.position.set(lerp(xs, xr, st.send), ys - 0.05, 0.6); slock.shut(st.shut * (1 - st.open));
        // the sender's copy goes into the lock to shut it and comes back out; the receiver's copy opens it
        k1.position.lerpVectors(k1Home, V(xs - 0.55, ys - 0.12, 0.85), M.gb(M.U(s, 'pk'), 0.16, 0.2, 0.26, 0.3));
        if (st.reveal > 0) k2.position.lerpVectors(k2Lock, k2Home, st.reveal); else k2.position.lerpVectors(k2Home, k2Lock, st.key);
      }
    });
  }

  // ---------- 5.1 a hypothetical app's effects, spreading outward in rings ----------
  {
    const X = ST.fx, y0 = -1.6;
    const fl = asm('fxfloor', root, { title: "Nó tới được ai", sub: "mục đích, thay đổi cách làm việc, điều không lường trước" });
    part(fl, cyl(8.4, 0.08, 64), { pal: 'board', tone: 'faint', name: "Sàn", pos: [X, y0 - 0.04, 0] });
    M.RINGS.forEach((r, i) => part(fl, new THREE.TorusGeometry(r, 0.025, 6, 96).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: ["Mục đích mà nó được tạo ra", "Cách mọi người làm việc", "Những tác động không ai lường trước"][i], pos: [X, y0 + 0.01, 0] }));
    const app = asm('app', root, { title: "Sự đổi mới", sub: "một ứng dụng dẫn đường giả định" });
    part(app, box(0.9, 1.6, 0.14, 0.08), { pal: 'ink', tone: 'hi', name: "Ứng dụng dẫn đường", pos: [X, y0 + 0.8, 0] });
    part(app, box(0.7, 1.2, 0.02, 0.02), { pal: 'paper', tone: 'mid', name: "Màn hình", pos: [X, y0 + 0.85, 0.08] });
    const wave = fader(app, new THREE.TorusGeometry(1, 0.05, 8, 96).rotateX(Math.PI / 2), 'red', "Làn sóng tác động");
    const ef = asm('effects', root, { title: "Các tác động của nó", sub: "xanh có lợi, đỏ có hại, cả hai: được nhìn theo cả hai cách" });
    const tiles = M.EFFECTS.map(e => {
      const r = M.RINGS[e.ring], a = e.ang * Math.PI / 180, p = V(X + r * Math.cos(a), y0, -r * Math.sin(a));
      const g = new THREE.Group(); g.position.copy(p); ef.add(g);
      if (e.kind === 'both') { part(g, box(0.5, 0.9, 0.12, 0.03), { pal: 'blue', name: e.text, pos: [-0.25, 0.45, 0] }); part(g, box(0.5, 0.9, 0.12, 0.03), { pal: 'red', name: e.text, pos: [0.25, 0.45, 0] }); }
      else part(g, box(1, 0.9, 0.12, 0.03), { pal: e.kind === 'good' ? 'blue' : 'red', name: e.text, pos: [0, 0.45, 0] });
      return { g, e, p };
    });
    let u = 0;
    labels.push(...tiles.map(({ e, p }) => live(() => M.fxAt(u, e.ring) > 0.5 ? p.clone().add(V(0, 1.3, 0)) : null, () => e.text, e.kind === 'both' ? 'mark' : `vec ${e.kind === 'good' ? 'blue' : 'red'}`)),
      ...['purpose', "cách làm việc thay đổi", "không được lường trước"].map((t, i) => mark(t, () => V(X - M.RINGS[i] + 0.1, y0 + 0.05, 0.3), 'mark')));
    ups.push(s => {
      u = M.U(s, 'fx');
      const r = lerp(0.4, M.RINGS[2] + 0.6, M.ss(0.04, 0.54, u));
      wave.scale.set(r, 1, r); wave.position.set(X, y0 + 0.03, 0); wave.fade(0.9 * M.gb(u, 0.03, 0.06, 0.48, 0.56));
      tiles.forEach(({ g, e }) => { const a = M.fxAt(u, e.ring); g.scale.set(1, Math.max(a, 1e-3), 1); g.visible = a > 0.01; });
    });
  }

  // ---------- 5.1 a program shared rapidly: each user passes it to two more ----------
  {
    const X = ST.spread, x0 = X - 6.5, dx = 2.6, H = 9.6, Sh = M.SHARE;
    const pos = (k, j) => V(x0 + k * dx, ((j + 0.5) / M.genSize(k) - 0.5) * -H, 0);
    const fo = asm('foreseen', root, { title: "Điều lập trình viên đã thấy trước", sub: `${Sh.foreseen + 1} vòng chia sẻ đầu tiên` });
    part(fo, box(dx * Sh.foreseen + 1.4, H + 0.6, 0.04, 0.02), { pal: 'base', tone: 'faint', name: "Những cách dùng mà lập trình viên đã cân nhắc", pos: [x0 + dx * Sh.foreseen / 2, 0, -0.3] });
    const tr = asm('users', root, { title: "Người dùng", sub: `mỗi người chuyển cho thêm ${Sh.fan} người` });
    const nodeGeo = cyl(0.17, 0.12, 20).rotateX(Math.PI / 2), edges = [], nodes = [];
    for (let k = 0; k < Sh.gens; k++) for (let j = 0; j < M.genSize(k); j++) {
      const bad = M.unintended(k, j), n = moved(part(tr, nodeGeo, { pal: bad ? 'red' : 'blue', tone: 'hi', name: bad ? "Một cách dùng không ai dự định" : "Một cách dùng có dự định", pos: pos(k, j).toArray() }));
      nodes.push({ n, k });
      if (k) { const e = rod(tr, { r: 0.018, pal: 'dark', tone: 'lo', name: "Chia sẻ với" }); setRod(e, pos(k - 1, j >> 1), pos(k, j)); e.userData.home = null; edges.push({ e, k }); }
    }
    let u = 0;
    labels.push(...Array.from({ length: Sh.gens }, (_, k) => mark(`${M.genSize(k)}`, () => pos(k, 0).add(V(0, 0.55, 0)), 'tick')),
      mark("người dùng mới mỗi vòng", () => V(x0 + dx * 2.5, H / 2 + 1.1, 0), 'mark'),
      live(() => V(X - 1, -H / 2 - 0.9, 0), () => `${M.sharedAt(u)} người dùng cho đến nay`, 'board'),
      mark("góc nhìn của lập trình viên", () => V(x0 + dx * Sh.foreseen / 2, -H / 2 - 0.15, 0), 'mark'));
    ups.push(s => {
      u = M.U(s, 'spread');
      nodes.forEach(({ n, k }) => { const a = M.genAt(u, k); n.scale.setScalar(Math.max(a, 1e-3)); n.visible = a > 0.01; });
      edges.forEach(({ e, k }) => { e.visible = M.genAt(u, k) > 0.3; });
    });
  }

  // ---------- 5.2 the digital divide: homes on and off the network, and a new line out to the valley ----------
  {
    const X = ST.divide, y0 = -1.5, zb = -2.6, cx = [-5.2, 0, 5.2].map(c => X + c), hx = 1.05;
    const gr = asm('ground', root, { title: "Ba nơi", sub: "giả định: một thành phố, một thị trấn nhỏ, một thung lũng nông thôn" });
    part(gr, box(16.4, 0.12, 6.4, 0.03), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, y0 - 0.06, -0.4] });
    const bb = asm('backbone', root, { title: "Mạng", sub: "đường mà các hộ kết nối vào" });
    setRod(rod(bb, { r: 0.07, pal: 'ink', tone: 'hi', name: "Đường mạng" }), V(cx[0] - 2.2, y0 + 0.15, zb), V(cx[2] - 0.4 * hx, y0 + 0.15, zb));
    const nl = asm('newline', root, { title: "Một đường mới", sub: "do chính phủ hoặc một tổ chức xây dựng" });
    const ext = rod(nl, { r: 0.07, pal: 'red', tone: 'hi', name: "Đường mới tới thung lũng" }); ext.userData.home = null;
    const hm = asm('homes', root, { title: "Các hộ gia đình", sub: "xanh: đã trực tuyến" });
    const roofGeo = new THREE.ConeGeometry(0.5, 0.36, 4).rotateY(Math.PI / 4), houses = [];
    M.PLACES.forEach((p, pi) => { for (let h = 0; h < p.homes; h++) {
      const x = cx[pi] + (h % 4 - 1.5) * hx, z = h < 4 ? -0.6 : 1.2;
      const on = shadeMat('blue'), off = shadeMat('paper');
      const body = part(hm, box(0.62, 0.5, 0.62, 0.03), { pal: 'paper', name: `Một hộ ở ${p.name}`, pos: [x, y0 + 0.25, z] });
      part(hm, roofGeo, { pal: 'base', tone: 'mid', name: `Một hộ ở ${p.name}`, pos: [x, y0 + 0.68, z] });
      const drop = rod(hm, { r: 0.02, pal: 'blue', tone: 'mid', name: "Kết nối" }); setRod(drop, V(x, y0 + 0.1, z - 0.32), V(x, y0 + 0.1, zb)); drop.userData.home = null;
      houses.push({ body, drop, pi, h, on, off });
    } });
    let d = M.divideAt(0);
    const onNow = pi => pi === 2 ? d.valleyOn : M.PLACES[pi].on;
    labels.push(...M.PLACES.map((p, pi) => live(() => V(cx[pi], y0 - 0.2, 2.8), () => `${p.name}: ${onNow(pi)} trên ${p.homes} hộ đã trực tuyến`, pi === 2 ? "vec red" : "vec blue")),
      live(() => d.build > 0.5 ? V(cx[2], y0 + 0.65, zb - 0.2) : null, () => "đường mới", "vec red"));
    ups.push(s => {
      d = M.divideAt(M.U(s, 'divide'));
      const a = V(cx[2] - 0.4 * hx, y0 + 0.15, zb), b = V(cx[2] + 2.2, y0 + 0.15, zb);
      ext.visible = d.build > 0.01; if (ext.visible) setRod(ext, a, a.clone().lerp(b, d.build));
      // a home is online if it is among the first `on` of its place; in the valley, only where the new line has reached
      houses.forEach(o => { const on = o.h < onNow(o.pi); o.body.material = on ? o.on : o.off; o.drop.visible = on; });
    });
  }

  // ---------- 5.3 computing bias: a skewed sample trains a model; its outputs are skewed ----------
  {
    const X = ST.bias, y0 = -1.4, B = M.BIAS;
    const aGeo = cyl(0.22, 0.5, 20), bGeo = box(0.42, 0.5, 0.42, 0.03);
    const shape = g => g === 'a' ? aGeo : bGeo;
    // the population: alternating A and B on a 5 × 4 grid
    const popA = asm('population', root, { title: "Quần thể", sub: `${M.POP.a} người nhóm A (hình tròn), ${M.POP.b} người nhóm B (hình vuông)` });
    part(popA, box(4.2, 0.08, 3.4, 0.02), { pal: 'board', tone: 'faint', name: "Quần thể", pos: [X - 6.6, y0 - 0.04, 0] });
    const trayA = asm('training', root, { title: "Dữ liệu huấn luyện", sub: `${M.TRAIN.a} của A, chỉ ${M.TRAIN.b} của B` });
    part(trayA, box(4.2, 0.08, 1.8, 0.02), { pal: 'red', tone: 'mid', name: "Khay dữ liệu huấn luyện", pos: [X - 2.2, y0 - 0.04, 0] });
    const toks = [];
    let na = 0, nb = 0, ta = 0, tb = 0;
    for (let i = 0; i < M.POP.a + M.POP.b; i++) {
      const g = (i + Math.floor(i / 5)) % 2 ? 'b' : 'a', home = V(X - 8.2 + (i % 5) * 0.8, y0 + 0.25, -1.2 + Math.floor(i / 5) * 0.8);
      const picked = g === 'a' ? na++ < M.TRAIN.a : nb++ < M.TRAIN.b;
      const slot = picked ? (g === 'a' ? ta++ : M.TRAIN.a + tb++) : -1;
      const to = slot >= 0 ? V(X - 3.8 + (slot % 5) * 0.8, y0 + 0.25, -0.4 + Math.floor(slot / 5) * 0.8) : null;
      toks.push({ m: moved(part(popA, shape(g), { pal: 'paper', tone: 'mid', name: `Một người thuộc nhóm ${g.toUpperCase()}`, pos: home.toArray() })), home, to, slot });
    }
    const mdl = asm('model', root, { title: "Mô hình", sub: "chỉ học từ những gì nó được cho xem" });
    part(mdl, box(1.6, 1.6, 1.6, 0.08), { pal: 'ink', tone: 'hi', name: "Mô hình", pos: [X + 1.4, y0 + 0.8, 0] });
    const out = asm('outputs', root, { title: "Kết quả của nó", sub: "xanh đúng, đỏ sai" });
    const res = ['a', 'b'].map((g, r) => Array.from({ length: M.TEST.n }, (_, j) => {
      const m = moved(part(out, shape(g), { pal: M.testRight(g, j) ? 'blue' : 'red', tone: 'mid', name: M.testRight(g, j) ? `Nhóm ${g.toUpperCase()}: đúng` : `Nhóm ${g.toUpperCase()}: sai`, pos: [X + 3.4 + j * 0.56, y0 + 0.25, -0.6 + r * 1.4] }));
      m.scale.setScalar(0.8); return m;
    }));
    let st = M.biasAt(0);
    const rightSoFar = g => Math.min(M.TEST[g], Math.floor(st.test * M.TEST.n + 1e-6));
    labels.push(mark(`dân số: ${M.POP.a} A, ${M.POP.b} B`, () => V(X - 6.6, y0 - 0.3, 2.2)),
      mark(`dữ liệu huấn luyện: ${M.TRAIN.a} A, ${M.TRAIN.b} B`, () => V(X - 2.2, y0 - 0.3, 1.5), "vec red"), mark('model', () => V(X + 1.4, y0 + 2.3, 0), 'mark'),
      live(() => st.test > 0.05 && st.show > 0.5 ? V(X + 5.9, y0 + 0.95, -0.6) : null, () => `nhóm A: đúng ${rightSoFar('a')} trên ${Math.min(M.TEST.n, Math.ceil(st.test * M.TEST.n))}`, "vec blue"),
      live(() => st.test > 0.05 && st.show > 0.5 ? V(X + 5.9, y0 - 0.35, 1.8) : null, () => `nhóm B: đúng ${rightSoFar('b')} trên ${Math.min(M.TEST.n, Math.ceil(st.test * M.TEST.n))}`, "vec red"));
    const tmp = V(), mc = V(X + 1.4, y0 + 0.8, 0);
    ups.push(s => {
      st = M.biasAt(M.U(s, 'bias'));
      toks.forEach(t => {
        if (!t.to) { t.m.position.copy(t.home); return; }
        // picked tokens hop to the tray in turn, then are drawn into the model
        const p = M.ss(t.slot / 10 * 0.8, t.slot / 10 * 0.8 + 0.2, st.pick);
        hop(tmp, t.home, t.to, p, 1.2);
        if (st.learn > 0) tmp.lerp(mc, st.learn);
        t.m.position.copy(tmp); const sc = 1 - st.learn; t.m.scale.setScalar(Math.max(sc, 1e-3)); t.m.visible = sc > 0.02;
      });
      // the picked come back to the population when the loop closes
      if (st.show < 1) toks.forEach(t => { if (t.to) { t.m.position.copy(t.home); t.m.scale.setScalar(Math.max(1 - st.show, 1e-3)); t.m.visible = st.show < 0.98; } });
      res.forEach(row => row.forEach((m, j) => { const a = M.ss(j / M.TEST.n, (j + 0.6) / M.TEST.n, st.test) * st.show; m.scale.setScalar(Math.max(0.8 * a, 1e-3)); m.visible = a > 0.01; }));
    });
  }

  // ---------- 5.4 crowdsourcing: reports from many phones add up at the project ----------
  {
    const X = ST.crowd, y0 = -1.6, R = 6.2, C = M.CROWD;
    const fl = asm('crowdfloor', root, { title: "Đám đông", sub: `${C.devices} tình nguyện viên, mỗi người một điện thoại` });
    part(fl, cyl(R + 0.9, 0.08, 64), { pal: 'board', tone: 'faint', name: "Mặt đất", pos: [X, y0 - 0.04, 0] });
    const ph = Array.from({ length: C.devices }, (_, d) => { const a = TAU * d / C.devices; return V(X + R * Math.cos(a), y0 + 0.35, -R * Math.sin(a)); });
    ph.forEach(p => part(fl, box(0.36, 0.66, 0.06, 0.03), { pal: 'paper', tone: 'mid', name: "Điện thoại của một tình nguyện viên", pos: p.toArray() }));
    const pj = asm('project', root, { title: "Dự án", sub: "một cuộc đếm chim giả định" });
    part(pj, box(2.2, 0.12, 2.2, 0.03), { pal: 'base', tone: 'mid', name: "Máy chủ của dự án", pos: [X, y0 + 0.06, 0] });
    const tally = block(pj, 'blue', "Báo cáo đã nhận");
    const rp = asm('reports', root, { title: "Báo cáo", sub: "mỗi báo cáo một lần nhìn thấy, gửi qua Internet" });
    const dots = ph.map(() => moved(part(rp, new THREE.SphereGeometry(0.14, 14, 10), { pal: 'red', tone: 'hi', name: "Một báo cáo" })));
    let u = 0, n = 0;
    const tmp = V(), hub = V(X, y0 + 0.4, 0), H = 3.6;
    labels.push(live(() => V(X, y0 + 0.4 + H * n / M.CROWD_TOTAL + 0.5, 0), () => `${n}`, "vec blue"),
      mark(`${C.devices} điện thoại × ${C.each} báo cáo = ${M.CROWD_TOTAL}`, () => V(X, y0 - 0.3, R + 1.4), 'board'));
    ups.push(s => {
      u = M.U(s, 'crowd'); n = M.crowdCount(u);
      const a = 1 - M.ss(0.93, 0.99, u), h = Math.max(H * n / M.CROWD_TOTAL * a, 1e-3);
      tally.scale.set(1.2, h, 1.2); tally.position.set(X, y0 + 0.12 + h / 2, 0); tally.visible = h > 0.01;
      dots.forEach((m, d) => {
        let p = -1;
        for (let k = 0; k < C.each; k++) { const q = (u - M.sentAt(d, k)) / M.FLIGHT; if (q >= 0 && q < 1) p = q; }
        m.visible = p >= 0; if (p >= 0) { hop(tmp, ph[d], hub, p, 1.6); m.position.copy(tmp); }
      });
    });
  }

  // ---------- 5.5 intellectual property: perfect copies, credit kept or stripped ----------
  {
    const X = ST.ip, y0 = 0, xo = X - 6;
    const sheet = (g, name) => {
      part(g, box(1.6, 2.1, 0.1, 0.03), { pal: 'paper', tone: 'mid', name });
      for (let l = 0; l < 5; l++) part(g, box(l === 4 ? 0.7 : 1.15, 0.08, 0.02, 0.01), { pal: 'dark', tone: 'lo', name, pos: [l === 4 ? -0.22 : 0, 0.7 - l * 0.24, 0.06] });
    };
    const og = asm('original', root, { title: "Tác phẩm gốc", sub: "quyền sở hữu trí tuệ của người tạo ra" });
    const o = new THREE.Group(); o.position.set(xo, y0, 0); og.add(o); sheet(o, "Tác phẩm gốc");
    part(o, box(1.2, 0.26, 0.06, 0.02), { pal: 'blue', tone: 'hi', name: "Tên người tạo ra", pos: [0, -0.72, 0.08] });
    const cp = asm('copies', root, { title: "Bản sao số", sub: "mỗi bản giống hệt bản gốc" });
    const copies = Array.from({ length: M.COPIES }, (_, k) => {
      const g = new THREE.Group(); cp.add(g); sheet(g, `Bản sao ${k + 1}`);
      const tag = moved(part(g, box(1.2, 0.26, 0.06, 0.02), { pal: 'blue', tone: 'hi', name: "Tên người tạo ra: được trích dẫn" }));
      const fake = k === M.PLAGIARIZED ? moved(part(g, box(1.2, 0.26, 0.06, 0.02), { pal: 'red', tone: 'hi', name: "Tên của người khác" })) : null;
      return { g, tag, fake, to: V(X - 2.6 + k * 2.4, y0, 0) };
    });
    let u = 0;
    labels.push(mark('original', () => V(xo, y0 + 1.5, 0), 'board'),
      ...copies.map((c, k) => live(() => M.copyAt(u, k) > 0.9 ? c.to.clone().add(V(0, -1.45, 0)) : null, () => k === M.PLAGIARIZED && M.stripAt(u) > 0.5 ? "nhận là của mình: đạo văn" : "bản sao, có trích dẫn người tạo ra", k === M.PLAGIARIZED && M.stripAt(u) > 0.5 ? "vec red" : 'mark')));
    const tmp = V();
    ups.push(s => {
      u = M.U(s, 'ip');
      copies.forEach((c, k) => {
        const a = M.copyAt(u, k), fly = M.ss(0.08 + 0.13 * k, 0.18 + 0.13 * k, u);
        hop(tmp, V(xo, y0, 0.15), c.to, fly, 1.4); c.g.position.copy(tmp); c.g.visible = a > 0.01;
        // the plagiarist pulls the creator's name off and puts their own on
        const st = c.fake ? M.stripAt(u) : 0;
        c.tag.position.set(0, -0.72 - st * 1.6, 0.08 + st * 0.6); c.tag.visible = st < 0.95;
        if (c.fake) { c.fake.position.set(0, -0.72 + (1 - st) * 1.6, 0.08 + (1 - st) * 0.6); c.fake.visible = st > 0.05; }
      });
    });
  }

  // ---------- 5.5 Creative Commons, open source, open access ----------
  {
    const X = ST.lic, y0 = -1.6, cx = [-5.4, 0, 5.4].map(c => X + c);
    const ped = asm('pedestals', root, { title: "Ba cách chia sẻ", sub: "các cách hợp pháp để dùng thứ người khác làm ra" });
    cx.forEach(x => part(ped, box(3.8, 0.2, 2.4, 0.04), { pal: 'base', tone: 'lo', name: "Bệ đỡ", pos: [x, y0 - 0.1, 0] }));
    // Creative Commons: a work, and works built upon it, stacking up
    const cc = asm('cc', root, { title: "Creative Commons", sub: "người tạo ra cho phép người khác chia sẻ, sử dụng và phát triển tiếp" });
    part(cc, box(2.2, 0.6, 1.4, 0.04), { pal: 'blue', tone: 'mid', name: "Tác phẩm được cấp phép", pos: [cx[0], y0 + 0.3, 0] });
    const builds = Array.from({ length: M.LIC.builds }, (_, k) => moved(part(cc, box(2.2 - 0.4 * (k + 1), 0.5, 1.2, 0.04), { pal: 'red', tone: 'mid', name: `Một tác phẩm mới phát triển từ nó (${k + 1})`, pos: [cx[0], y0 + 0.85 + k * 0.5, 0] })));
    // open source: the program, a copy redistributed, one line modified
    const os = asm('opensource', root, { title: "Mã nguồn mở", sub: "tự do sử dụng, chỉnh sửa và phân phối lại" });
    const prog = (g, name) => { part(g, box(1.3, 1.7, 0.12, 0.03), { pal: 'paper', tone: 'mid', name }); return [0, 1, 2, 3].map(l => part(g, box([0.9, 0.7, 0.8, 0.5][l], 0.09, 0.02, 0.01), { pal: 'dark', tone: 'lo', name, pos: [([0.9, 0.7, 0.8, 0.5][l] - 0.9) / 2, 0.5 - l * 0.32, 0.07] })); };
    const p0 = new THREE.Group(); p0.position.set(cx[1] - 0.8, y0 + 0.85, 0); os.add(p0); prog(p0, "Chương trình");
    const p1 = new THREE.Group(); os.add(p1); const lines1 = prog(p1, "Một bản sao đã chỉnh sửa");
    const editMat = shadeMat('red'), lineMat = lines1[2].material;
    // open access: a research paper anyone may read; readers stream to it
    const oa = asm('openaccess', root, { title: "Truy cập mở", sub: "nghiên cứu đọc tự do, ít bị hạn chế sử dụng" });
    const paper = new THREE.Group(); paper.position.set(cx[2], y0 + 0.9, 0); oa.add(paper);
    part(paper, box(1.3, 1.7, 0.1, 0.03), { pal: 'paper', tone: 'mid', name: "Bài báo nghiên cứu" });
    for (let l = 0; l < 4; l++) part(paper, box(0.9, 0.08, 0.02, 0.01), { pal: 'blue', tone: 'lo', name: "Bài báo nghiên cứu", pos: [0, 0.5 - l * 0.3, 0.06] });
    const rd = Array.from({ length: M.LIC.readers }, () => moved(part(oa, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'blue', tone: 'hi', name: "Một người đọc" })));
    let st = M.licAt(0);
    labels.push(mark("Creative Commons", () => V(cx[0], y0 - 0.55, 1.4), 'board'), mark("mã nguồn mở", () => V(cx[1], y0 - 0.55, 1.4), 'board'), mark("truy cập mở", () => V(cx[2], y0 - 0.55, 1.4), 'board'),
      live(() => st.build > 0 ? V(cx[0], y0 + 1.25 + st.build * 0.5, 0) : null, () => `được phát triển tiếp ${st.build}×`, "vec red"),
      live(() => st.edit > 0.5 ? V(cx[1] + 0.8, y0 + 2.2, 0) : null, () => "đã chỉnh sửa, đã phân phối lại", "vec red"));
    const tmp = V();
    ups.push(s => {
      st = M.licAt(M.U(s, 'lic'));
      builds.forEach((b, k) => { b.visible = k < st.build; });
      hop(tmp, V(cx[1] - 0.8, y0 + 0.85, 0), V(cx[1] + 0.8, y0 + 0.85, 0.3), st.fork, 0.9); p1.position.copy(tmp); p1.visible = st.fork > 0.02;
      lines1[2].material = st.edit > 0.5 ? editMat : lineMat;
      rd.forEach((m, k) => { const a = TAU * k / M.LIC.readers, p = M.frac(st.read + k / M.LIC.readers);
        m.position.set(cx[2] + Math.cos(a) * 2.2 * (1 - p) , y0 + 0.9 + Math.sin(a) * 1.4 * (1 - p), 0.6 + 1.2 * (1 - p)); m.visible = p < 0.92; });
    });
  }

  // ---------- 5.5 a device that monitors continuously: a reading a second leaves the home for a server ----------
  {
    const X = ST.mon, y0 = -1.2, n = M.MON.shown, xh = X - 4, xs = X + 3.6, top = y0 + 1.3;
    const hm = asm('house', root, { title: "Một ngôi nhà", sub: "những người mà thiết bị theo dõi" });
    part(hm, box(4, 0.1, 3, 0.03), { pal: 'board', tone: 'faint', name: "Nhà", pos: [xh, y0 - 0.05, 0] });
    part(hm, box(3.8, 2.4, 2.8, 0.05), { pal: 'paper', tone: 'lo', name: "Nhà", pos: [xh, y0 + 1.2, 0], mat: shadeMat('paper', { opacity: 0.18 }) });
    part(hm, new THREE.ConeGeometry(2.9, 1.3, 4).rotateY(Math.PI / 4).scale(1, 1, 0.74), { pal: 'base', tone: 'lo', name: "Nhà", pos: [xh, y0 + 3.05, 0], mat: shadeMat('base', { opacity: 0.18 }) });
    const dv = asm('device', root, { title: "Một thiết bị giám sát", sub: "giả định: một cảm biến gia đình, luôn bật" });
    part(dv, cyl(0.55, 0.36, 32), { pal: 'paper', tone: 'mid', name: "Cảm biến", pos: [xh, y0 + 0.18, 0] });
    part(dv, cyl(0.18, 0.1, 20), { pal: 'blue', tone: 'hi', name: "Đèn cảm biến", pos: [xh, y0 + 0.41, 0] });
    const sv = asm('server', root, { title: "Máy chủ của một công ty", sub: "nơi các số đọc được lưu giữ" });
    part(sv, box(2.4, 1.3, 1.6, 0.05), { pal: 'base', tone: 'mid', name: "Máy chủ", pos: [xs, y0 + 0.65, 0] });
    const lg = asm('log', root, { title: "Các số đọc", sub: `cứ ${M.MON.every} giây một lần, tất cả đều được lưu` });
    const tiles = Array.from({ length: n }, (_, k) => moved(part(lg, box(0.48, 0.24, 0.42, 0.03), { pal: 'red', tone: 'mid', name: `Số đọc ${k + 1}` })));
    const slot = k => V(xs - 0.81 + (k % 4) * 0.54, top + 0.13 + Math.floor(k / 4) * 0.26, 0);
    let t = 0;
    labels.push(mark('home', () => V(xh, y0 - 0.35, 1.8)), mark("máy chủ công ty", () => V(xs, y0 - 0.35, 1.1)),
      live(() => V(xs, top + 1.4, 0), () => `đã lưu ${Math.min(n, Math.floor(t))} số đọc`, "vec red"),
      mark(`một giờ: ${M.PER_HOUR.toLocaleString('en-US')} · một ngày: ${M.PER_DAY.toLocaleString('en-US')}`, () => V(X, y0 - 1.1, 1.4), 'board'));
    const tmp = V(), from = V(xh, y0 + 0.5, 0);
    ups.push(s => {
      const u = M.U(s, 'mon'); t = u * M.RUN.mon / M.MON.every;
      // reading k leaves the sensor at second k and lands on the stack 0.7 s later; all are cleared as the loop closes
      tiles.forEach((m, k) => { hop(tmp, from, slot(k), M.smooth((t - k) / 0.7), 1.6); m.position.copy(tmp); m.visible = t >= k && u < 0.96; });
    });
  }

  // ---------- 5.6 personal data aggregated: a town of 256 narrowed to one person ----------
  {
    const X = ST.pii, y0 = -1.4, N = M.TOWN, side = 16, g = 0.5;
    // a seeded shuffle, so the people who match are scattered across the town
    let seed = 20261102; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const spot = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [spot[i], spot[j]] = [spot[j], spot[i]]; }
    const at = i => V(X - 1 + (spot[i] % side - 7.5) * g, y0, (Math.floor(spot[i] / side) - 7.5) * g);
    const tw = asm('town', root, { title: "Một thị trấn", sub: `${N} người giả định` });
    part(tw, box(side * g + 0.4, 0.08, side * g + 0.4, 0.02), { pal: 'board', tone: 'faint', name: "Thị trấn", pos: [X - 1, y0 - 0.04, 0] });
    const body = cyl(0.13, 0.42, 12);
    const standing = swarm(tw, body, N, { pal: 'paper', tone: 'mid', name: "Một người vẫn còn khớp", c: [X, y0, 0] });
    const out = swarm(tw, body, N, { pal: 'base', tone: 'faint', name: "Đã bị loại", c: [X, y0, 0] });
    const one = asm('identified', root, { title: "Một người", sub: "được xác định từ những dữ liệu mà mỗi mẩu chỉ nói được rất ít" });
    const me = moved(part(one, body, { pal: 'red', tone: 'hi', name: "Người được xác định" }));
    const cl = asm('clues', root, { title: "Các mẩu dữ liệu", sub: "riêng từng mẩu khớp với nhiều người" });
    const cards = M.CLUES.map(c => moved(part(cl, box(0.5, 0.5, 0.1, 0.03), { pal: 'blue', tone: 'mid', name: c.what })));
    const target = (() => { for (let i = 0; i < N; i++) if (M.matches(i, M.CLUES.length - 1)) return i; })();
    let u = 0, c = 0;
    const cardTo = j => V(X + 4.6, y0 + 2.6 - j * 1.1, 0), cardFrom = j => V(X + 11, y0 + 2.6 - j * 1.1, 0);
    labels.push(...M.CLUES.map((cl, j) => live(() => M.clueAt(u, j) > 0.95 ? cardTo(j).add(V(0.45, 0, 0)) : null, () => `${cl.what}<br><small>${cl.says} → còn ${M.LEFT[j + 1]}</small>`, 'board')),
      live(() => V(X - 1, y0 + 0.2, side * g / 2 + 0.9), () => `${M.LEFT[c]} ${M.LEFT[c] === 1 ? "người khớp" : "người khớp"}`, c === M.CLUES.length ? "vec red" : 'board'));
    const tmp = V();
    ups.push(s => {
      u = M.U(s, 'pii'); c = M.clueCount(u);
      cards.forEach((m, j) => { const a = M.clueAt(u, j), fly = M.ss(M.PII.t[j], M.PII.t[j] + M.PII.fly, u); tmp.lerpVectors(cardFrom(j), cardTo(j), fly); m.position.copy(tmp); m.visible = a > 0.02; });
      standing.begin(); out.begin();
      for (let i = 0; i < N; i++) {
        const p = at(i), keep = c === 0 || M.matches(i, c - 1);
        if (c === M.CLUES.length && i === target) continue;
        if (keep) standing.put(p.x, p.y + 0.21, p.z); else out.put(p.x, p.y + 0.03, p.z, 1, 0.12);
      }
      standing.end(); out.end();
      const p = at(target), last = c === M.CLUES.length;
      me.position.set(p.x, p.y + 0.21 + (last ? 0.25 : 0), p.z); me.scale.set(last ? 1.5 : 1, last ? 1.6 : 1, last ? 1.5 : 1); me.visible = last;
    });
  }

  // ---------- 5.6 authentication: three layers; the owner passes, an attacker with a stolen password does not ----------
  {
    const X = ST.auth, y0 = -1.2, xA = X - 7.5, step = 3.6, L = M.LAYERS.length;
    const xAt = p => xA + p * step;
    const pa = asm('path', root, { title: "Đường vào", sub: "tới một tài khoản được bảo vệ" });
    part(pa, box(L * step + 2 * step, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "Lộ trình", pos: [xAt((L + 1) / 2), y0 - 0.05, 0] });
    const vault = asm('account', root, { title: "Tài khoản", sub: "chỉ mở khoá sau khi qua mọi lớp" });
    part(vault, box(1.8, 2.2, 1.6, 0.06), { pal: 'paper', tone: 'mid', name: "Tài khoản", pos: [xAt(L + 1) + 0.4, y0 + 1.1, 0] });
    part(vault, box(0.9, 1.3, 0.06, 0.03), { pal: 'blue', tone: 'mid', name: "Cửa tài khoản", pos: [xAt(L + 1) + 0.4, y0 + 1.0, 0.82] });
    const ly = asm('layers', root, { title: "Xác thực đa yếu tố", sub: "mỗi lớp phải bị phá riêng" });
    const gates = M.LAYERS.map((l, i) => {
      const x = xAt(i + 1);
      part(ly, box(0.3, 2.6, 0.3, 0.04), { pal: 'base', tone: 'mid', name: l.what, pos: [x, y0 + 1.3, -1.0] });
      part(ly, box(0.3, 2.6, 0.3, 0.04), { pal: 'base', tone: 'mid', name: l.what, pos: [x, y0 + 1.3, 1.0] });
      part(ly, box(0.3, 0.3, 2.3, 0.04), { pal: 'base', tone: 'mid', name: l.what, pos: [x, y0 + 2.75, 0] });
      return moved(part(ly, box(0.16, 1.7, 1.7, 0.03), { pal: 'dark', tone: 'mid', name: `${l.what}: ${l.eg}`, pos: [x, y0 + 0.85, 0] }));
    });
    const pawn = (pal, name) => { const g = new THREE.Group(); part(g, cyl(0.28, 0.7, 24, 0.18), { pal, tone: 'hi', name, pos: [0, 0.35, 0] }); part(g, new THREE.SphereGeometry(0.22, 18, 12), { pal, tone: 'hi', name, pos: [0, 0.9, 0] }); return g; };
    const ow = asm('owner', root, { title: "Chủ tài khoản", sub: "biết mật khẩu, có điện thoại, chính là vân tay" });
    const own = pawn('blue', "Chủ tài khoản"); ow.add(own);
    const at = asm('attacker', root, { title: "Kẻ tấn công", sub: "có mật khẩu bị đánh cắp và không có gì khác" });
    const att = pawn('red', "Kẻ tấn công"); at.add(att);
    let st = M.authAt(0);
    labels.push(...M.LAYERS.map((l, i) => mark(`${l.what}<br><small>${l.eg}</small>`, () => V(xAt(i + 1), y0 + 3.75, 0), 'mark')),
      live(() => st.attOn && st.att > 0.6 && st.att < 1.9 ? att.position.clone().add(V(0, -0.6, 1.4)) : null, () => st.att > 1.4 ? "bị chặn: không có điện thoại" : "có mật khẩu", "vec red"),
      live(() => st.ownOn && st.own > 3.9 ? V(xAt(L + 1) + 0.4, y0 + 2.6, 0) : null, () => 'unlocked', "vec blue"));
    ups.push(s => {
      st = M.authAt(M.U(s, 'auth'));
      own.position.set(xAt(st.own), y0, 0.25); own.visible = st.ownOn;
      att.position.set(xAt(st.att), y0, -0.25); att.visible = st.attOn;
      // a gate lifts as an authorized traveller reaches it: every gate for the owner, only the first for the attacker
      gates.forEach((gm, i) => {
        const near = p => Math.max(0, 1 - Math.abs(p - (i + 1)) / 0.55);
        const lift = Math.max(st.ownOn ? M.smooth(near(st.own) * 1.6) : 0, st.attOn && i === 0 ? M.smooth(near(st.att) * 1.6) : 0);
        gm.position.y = y0 + 0.85 + lift * 1.75;
      });
    });
  }

  // ---------- 5.6 a virus: in by a free download, copies itself; a scan removes it; an update closes the flaw ----------
  {
    const X = ST.mal, y0 = -1, dx = 2.9, x0 = X - 2 * dx, T = M.MAL;
    const sh = asm('shelf', root, { title: "Các chương trình của một máy tính", sub: "năm chương trình hợp pháp" });
    part(sh, box(5 * dx + 0.6, 0.12, 2, 0.03), { pal: 'board', tone: 'faint', name: "Máy tính", pos: [X, y0 - 0.06, 0] });
    const pg = M.PROGS.map((p, i) => part(sh, box(1.9, 1.3, 1.1, 0.05), { pal: 'paper', tone: 'mid', name: `Chương trình: ${p}`, pos: [x0 + i * dx, y0 + 0.65, 0] }));
    const fl = asm('flaws', root, { title: "Lỗ hổng", sub: "hệ thống thực tế nào cũng có; các bản cập nhật sửa chúng" });
    const flaws = pg.map((_, i) => part(fl, box(0.5, 0.18, 0.04, 0.01), { pal: 'ink', tone: 'mid', name: "Một lỗ hổng có thể bị khai thác", pos: [x0 + i * dx + 0.45, y0 + 0.35, 0.57] }));
    const patches = pg.map((_, i) => moved(part(fl, box(0.62, 0.28, 0.05, 0.01), { pal: 'blue', tone: 'hi', name: "Bản cập nhật: lỗ hổng đã được sửa" })));
    const vr = asm('virus', root, { title: "Một vi-rút", sub: "bám vào các chương trình hợp pháp và tự sao chép" });
    const vgeo = new THREE.IcosahedronGeometry(0.3, 0);
    const copies = M.PROGS.map(() => moved(part(vr, vgeo, { pal: 'red', tone: 'hi', name: "Vi-rút" })));
    const fly = moved(part(vr, vgeo, { pal: 'red', tone: 'hi', name: "Vi-rút đang tới" }));
    const dl = asm('download', root, { title: "Một bản tải xuống miễn phí không đáng tin", sub: "nơi vi-rút xuất phát" });
    part(dl, box(1.2, 0.8, 0.8, 0.04), { pal: 'dark', tone: 'mid', name: "Bản tải xuống miễn phí", pos: [x0 - 2.6, y0 + 2.6, 0] });
    const sc = asm('scanner', root, { title: "Phần mềm quét phần mềm độc hại", sub: "tìm ra và loại bỏ các ổ nhiễm" });
    const plane = fader(sc, box(0.12, 2.6, 2.2, 0.02), 'blue', "Scanner");
    let u = 0, inf = M.infectedAt(0);
    const top = i => V(x0 + i * dx, y0 + 1.6, 0), tmp = V();
    labels.push(...M.PROGS.map((p, i) => mark(p, () => V(x0 + i * dx, y0 - 0.35, 1.2))),
      mark("bản tải xuống miễn phí", () => V(x0 - 2.6, y0 + 3.35, 0)),
      live(() => V(X, y0 + 3.4, 0), () => u >= T.patch[0] && u < T.drop[0] ? "đã cập nhật: lỗ hổng được sửa" : u >= T.scan[0] && u < T.scan[1] ? 'scanning' : `${inf.filter(Boolean).length} infected`, 'board'));
    ups.push(s => {
      u = M.U(s, 'mal'); inf = M.infectedAt(u);
      const end = 1 - M.ss(T.drop[0], T.drop[1], u);
      copies.forEach((m, i) => { m.position.copy(top(i)); m.rotation.y = u * TAU * 2; m.visible = inf[i]; });
      // the virus arrives from the download; each copy flies from the program before
      const p0 = M.ss(T.in[0], T.in[1], u);
      let shown = false;
      if (p0 > 0 && p0 < 1) { hop(tmp, V(x0 - 2.6, y0 + 2.6, 0), top(1), p0, 1); shown = true; }
      T.copy.forEach((t, j) => { const p = M.ss(t - 0.06, t, u); if (p > 0 && p < 1) { hop(tmp, top(j + 1), top(j + 2), p, 1); shown = true; } });
      fly.position.copy(tmp); fly.visible = shown;
      const sw = M.ss(T.scan[0], T.scan[1], u);
      plane.position.set(lerp(x0 - 1.6, x0 + 4 * dx + 1.6, sw), y0 + 1.3, 0); plane.fade(0.45 * M.gb(u, T.scan[0], T.scan[0] + 0.02, T.scan[1] - 0.02, T.scan[1]));
      const pt = M.ss(T.patch[0], T.patch[1], u) * end;
      patches.forEach((m, i) => { m.position.set(x0 + i * dx + 0.45, y0 + 0.35 + (1 - pt) * 1.2, 0.6); m.visible = pt > 0.02; });
    });
  }

  // ---------- 5.6 a rogue access point: packets intercepted, read and changed ----------
  {
    const X = ST.net, y0 = -1.2, xl = X - 7, xr0 = X - 1.2, xa = X + 6;
    const lp = asm('laptop', root, { title: "Một máy tính xách tay", sub: "tham gia vào mạng có vẻ là của quán cà phê" });
    part(lp, box(1.8, 0.1, 1.2, 0.03), { pal: 'paper', tone: 'mid', name: "Máy tính xách tay", pos: [xl, y0 + 0.05, 0] });
    part(lp, box(1.8, 1.15, 0.08, 0.03), { pal: 'paper', tone: 'mid', name: "Máy tính xách tay", pos: [xl, y0 + 0.62, -0.58] });
    const ap = (g, x, pal, name) => {
      part(g, box(1.5, 0.45, 1.0, 0.06), { pal, tone: 'hi', name, pos: [x, y0 + 0.22, 0] });
      [-0.5, 0.5].forEach(o => part(g, cyl(0.04, 1.0, 10), { pal: 'ink', tone: 'mid', name, pos: [x + o, y0 + 0.95, -0.3] }));
    };
    const rg = asm('rogue', root, { title: "Một điểm truy cập giả mạo", sub: "trái phép, giả danh điểm truy cập thật" }); ap(rg, xr0, 'red', "Điểm truy cập giả mạo");
    const re = asm('realap', root, { title: "Điểm truy cập của quán cà phê", sub: "điểm mà máy tính xách tay định dùng" }); ap(re, xa, 'blue', "Điểm truy cập của quán cà phê");
    const pk = asm('packets', root, { title: "Dữ liệu đang truyền", sub: "qua mạng công cộng: có thể bị đọc và sửa đổi" });
    const env = Array.from({ length: M.NET.packets }, () => moved(part(pk, box(0.62, 0.4, 0.05, 0.01), { pal: 'paper', tone: 'hi', name: "Gói tin" })));
    const red = shadeMat('red'), white = shadeMat('paper');
    let u = 0;
    const pAt = (p, out) => p < 0.4 ? hop(out, V(xl, y0 + 1.5, 0.4), V(xr0, y0 + 1.4, 0.4), p / 0.4, 0.7)
      : p < 0.6 ? out.set(xr0, y0 + 1.4 + Math.sin(Math.PI * (p - 0.4) / 0.2) * 0.7, 0.4)
      : hop(out, V(xr0, y0 + 1.4, 0.4), V(xa, y0 + 1.4, 0.4), (p - 0.6) / 0.4, 0.7);
    const shownP = () => { for (let k = 0; k < M.NET.packets; k++) { const p = M.packetAt(u, k); if (p >= 0) return p; } return -1; };
    labels.push(live(() => V(xr0, y0 - 0.4, 0.9), () => `“${M.NET.name}” (giả mạo)`, "vec red"), live(() => V(xa, y0 - 0.4, 0.9), () => `“${M.NET.name}”`, "vec blue"),
      mark('laptop', () => V(xl, y0 - 0.4, 0.9)),
      live(() => { const p = shownP(); return p >= 0 ? pAt(p, V()).add(V(0, 0.55, 0)) : null; }, () => { const p = shownP(); return p < 0.4 ? "trả $20 cho A" : p < 0.5 ? "đã đọc: trả $20 cho A" : "đã sửa: trả $200 cho X"; }, 'val'));
    ups.push(s => {
      u = M.U(s, 'net');
      env.forEach((m, k) => { const p = M.packetAt(u, k); m.visible = p >= 0; if (p >= 0) { pAt(p, m.position); m.material = p > 0.5 ? red : white; m.rotation.y = p > 0.4 && p < 0.6 ? Math.sin(Math.PI * (p - 0.4) / 0.2) * 0.6 : 0; } });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
