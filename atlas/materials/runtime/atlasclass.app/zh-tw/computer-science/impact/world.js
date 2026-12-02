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
  const sh = part(g, new THREE.TorusGeometry(0.19, 0.05, 10, 24, Math.PI), { pal: 'dark', tone: 'hi', name: `${name}：鎖梁` });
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
    const net = asm('wire', root, { title: "網路", sub: "路徑上的任何人都能看到經過的內容" });
    setRod(rod(net, { r: 0.03, pal: 'ink', tone: 'lo', name: "網路連結" }), V(xs - 1, yl + wire - 0.45, 0), V(xr + 1, yl + wire - 0.45, 0));
    const ends = asm('ends', root, { title: "傳送者與接收者", sub: "兩台電腦，一則訊息" });
    computer(ends, xs - 2.1, yl - 0.6, "傳送者的電腦"); computer(ends, xr + 2.1, yl - 0.6, "接收者的電腦");
    // the message box, the receiver's public key (an open padlock) and private key
    const mb = asm('message', root, { title: "訊息", sub: "解密後才能閱讀" });
    const msg = moved(part(mb, box(1.2, 0.9, 0.9, 0.05), { pal: 'paper', tone: 'mid', name: "訊息" }));
    const pub = asm('pubkey', root, { title: "公開金鑰", sub: "一把打開的掛鎖：任何人都可以把它扣上" });
    const lock = padlock(pub, 'blue', "接收者的公開金鑰"); lock.userData.home = null;
    const spare = padlock(pub, 'blue', "公開金鑰：任何人都可以拿到副本"); spare.position.set(xr + 2.1, yl + 1.75, 0); spare.shut(0);
    const prv = asm('prvkey', root, { title: "私密金鑰", sub: "由接收者保管；唯一能打開這把鎖的金鑰" });
    const key = keyShape(prv, 'red', "接收者的私密金鑰"); key.userData.home = null;
    const eve = asm('eve', root, { title: "竊聽者", sub: "看到盒子經過，卻打不開它" });
    part(eve, box(1.1, 0.8, 0.1, 0.03), { pal: 'dark', tone: 'mid', name: "竊聽者", pos: [X, yl - 2.0, 0] });
    part(eve, box(0.12, 0.6, 0.12, 0.03), { pal: 'dark', tone: 'lo', name: "竊聽者", pos: [X, yl - 1.3, 0] });
    // the certificate authority (look.ca): a seal flies to the public key and rides with it
    const caA = asm('ca', root, { title: "憑證授權單位", sub: "擔保這把公開金鑰屬於接收者" });
    part(caA, box(2.2, 0.9, 0.7, 0.05), { pal: 'base', tone: 'mid', name: "憑證授權單位", pos: [X, yl + 3.6, 0] });
    const cert = moved(part(caA, box(0.5, 0.36, 0.04, 0.01), { pal: 'paper', tone: 'hi', name: "數位憑證" }));
    const seal = moved(part(caA, cyl(0.1, 0.05, 20).rotateX(Math.PI / 2), { pal: 'blue', tone: 'hi', name: "授權單位的印章" }));
    // symmetric (look.sym): one shared key, a copy at each end, and a padlock that only that key works
    const sym = asm('symmetric', root, { title: "對稱式金鑰加密", sub: "一把金鑰負責上鎖與開鎖" });
    setRod(rod(sym, { r: 0.03, pal: 'ink', tone: 'lo', name: "網路連結" }), V(xs - 1, ys + wire - 0.45, 0), V(xr + 1, ys + wire - 0.45, 0));
    computer(sym, xs - 2.1, ys - 0.6, "傳送者的電腦"); computer(sym, xr + 2.1, ys - 0.6, "接收者的電腦");
    const smsg = moved(part(sym, box(1.2, 0.9, 0.9, 0.05), { pal: 'paper', tone: 'mid', name: "訊息" }));
    const slock = padlock(sym, 'dark', "掛鎖"); slock.userData.home = null;
    const k1 = keyShape(sym, 'ink', "共用金鑰（傳送者的副本）"), k2 = keyShape(sym, 'ink', "共用金鑰（接收者的副本）"); k1.userData.home = k2.userData.home = null;
    let st = M.pkAt(0), sy = 0, ca = 0;
    const box0 = V(xs, yl, 0), tmp = V(), keyHome = V(xr + 2.1, yl - 0.95, 0.5);
    const k1Home = V(xs - 2.1, ys - 0.95, 0.5), k2Home = V(xr + 2.1, ys - 0.95, 0.5), k2Lock = V(xr - 0.55, ys - 0.12, 0.85);
    const carry = (b0, y) => V(lerp(b0, xr, st.send), y, 0);
    labels.push(
      mark('sender', () => V(xs - 2.1, yl + 1.85, 0)), mark('receiver', () => V(xr + 2.1, yl + 3.45, 0)),
      live(() => sy > 0.5 ? V(xs - 2.1, ys + 1.85, 0) : null, () => 'sender'), live(() => sy > 0.5 ? V(xr + 2.1, ys + 1.85, 0) : null, () => 'receiver'),
      live(() => st.show > 0.3 ? carry(xs, yl).add(V(0, 0.8, 0)) : null, () => st.shut > 0.5 && st.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain, 'val'),
      live(() => st.show > 0.3 ? carry(xs, yl).add(V(0, 1.2, 0)) : null, () => st.shut > 0.5 && st.reveal < 0.5 ? 'encrypted' : st.reveal >= 0.5 ? 'decrypted' : 'plaintext', 'mark'),
      live(() => V(xr + 2.1, yl + 2.95, 0), () => "公開金鑰", "vec blue"),
      live(() => st.show > 0.3 && st.key < 0.05 || st.reveal > 0.95 ? keyHome.clone().add(V(0, -0.5, 0)) : null, () => "私密金鑰", "vec red"),
      mark('eavesdropper', () => V(X, yl - 2.5, 0.3)),
      live(() => st.send > 0.2 && st.send < 0.85 ? V(X, yl - 2.85, 0.3) : null, () => `只看到 ${M.MSG.cipher}`, 'mark'),
      live(() => ca > 0.5 ? V(X, yl + 4.35, 0) : null, () => "憑證授權單位", 'board'),
      live(() => sy > 0.5 ? V(xs - 3, ys + 2.4, 0) : null, () => "對稱式金鑰：一把共用金鑰", 'board'),
      live(() => sy > 0.5 ? V(xs - 3, yl + 3.2, 0) : null, () => "公開金鑰：一組金鑰對", 'board'),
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
    const fl = asm('fxfloor', root, { title: "它觸及的對象", sub: "用途、改變的做事方式、未預料到的影響" });
    part(fl, cyl(8.4, 0.08, 64), { pal: 'board', tone: 'faint', name: "地板", pos: [X, y0 - 0.04, 0] });
    M.RINGS.forEach((r, i) => part(fl, new THREE.TorusGeometry(r, 0.025, 6, 96).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: ["它原本的用途", "人們做事的方式", "沒有人預料到的影響"][i], pos: [X, y0 + 0.01, 0] }));
    const app = asm('app', root, { title: "運算創新", sub: "一款假想的導航應用程式" });
    part(app, box(0.9, 1.6, 0.14, 0.08), { pal: 'ink', tone: 'hi', name: "導航應用程式", pos: [X, y0 + 0.8, 0] });
    part(app, box(0.7, 1.2, 0.02, 0.02), { pal: 'paper', tone: 'mid', name: "螢幕", pos: [X, y0 + 0.85, 0.08] });
    const wave = fader(app, new THREE.TorusGeometry(1, 0.05, 8, 96).rotateX(Math.PI / 2), 'red', "影響的漣漪");
    const ef = asm('effects', root, { title: "它的影響", sub: "藍色為有益，紅色為有害，兩者皆有：從兩面看待" });
    const tiles = M.EFFECTS.map(e => {
      const r = M.RINGS[e.ring], a = e.ang * Math.PI / 180, p = V(X + r * Math.cos(a), y0, -r * Math.sin(a));
      const g = new THREE.Group(); g.position.copy(p); ef.add(g);
      if (e.kind === 'both') { part(g, box(0.5, 0.9, 0.12, 0.03), { pal: 'blue', name: e.text, pos: [-0.25, 0.45, 0] }); part(g, box(0.5, 0.9, 0.12, 0.03), { pal: 'red', name: e.text, pos: [0.25, 0.45, 0] }); }
      else part(g, box(1, 0.9, 0.12, 0.03), { pal: e.kind === 'good' ? 'blue' : 'red', name: e.text, pos: [0, 0.45, 0] });
      return { g, e, p };
    });
    let u = 0;
    labels.push(...tiles.map(({ e, p }) => live(() => M.fxAt(u, e.ring) > 0.5 ? p.clone().add(V(0, 1.3, 0)) : null, () => e.text, e.kind === 'both' ? 'mark' : `vec ${e.kind === 'good' ? 'blue' : 'red'}`)),
      ...['purpose', "做事方式改變", "未預料到"].map((t, i) => mark(t, () => V(X - M.RINGS[i] + 0.1, y0 + 0.05, 0.3), 'mark')));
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
    const fo = asm('foreseen', root, { title: "程式設計者預見的事", sub: `前 ${Sh.foreseen + 1} 輪分享` });
    part(fo, box(dx * Sh.foreseen + 1.4, H + 0.6, 0.04, 0.02), { pal: 'base', tone: 'faint', name: "程式設計者考慮過的用途", pos: [x0 + dx * Sh.foreseen / 2, 0, -0.3] });
    const tr = asm('users', root, { title: "使用者", sub: `每人再傳給 ${Sh.fan} 人` });
    const nodeGeo = cyl(0.17, 0.12, 20).rotateX(Math.PI / 2), edges = [], nodes = [];
    for (let k = 0; k < Sh.gens; k++) for (let j = 0; j < M.genSize(k); j++) {
      const bad = M.unintended(k, j), n = moved(part(tr, nodeGeo, { pal: bad ? 'red' : 'blue', tone: 'hi', name: bad ? "沒有人預期的用途" : "預期中的用途", pos: pos(k, j).toArray() }));
      nodes.push({ n, k });
      if (k) { const e = rod(tr, { r: 0.018, pal: 'dark', tone: 'lo', name: "分享給" }); setRod(e, pos(k - 1, j >> 1), pos(k, j)); e.userData.home = null; edges.push({ e, k }); }
    }
    let u = 0;
    labels.push(...Array.from({ length: Sh.gens }, (_, k) => mark(`${M.genSize(k)}`, () => pos(k, 0).add(V(0, 0.55, 0)), 'tick')),
      mark("每一輪的新使用者", () => V(x0 + dx * 2.5, H / 2 + 1.1, 0), 'mark'),
      live(() => V(X - 1, -H / 2 - 0.9, 0), () => `目前有 ${M.sharedAt(u)} 位使用者`, 'board'),
      mark("程式設計者的視角", () => V(x0 + dx * Sh.foreseen / 2, -H / 2 - 0.15, 0), 'mark'));
    ups.push(s => {
      u = M.U(s, 'spread');
      nodes.forEach(({ n, k }) => { const a = M.genAt(u, k); n.scale.setScalar(Math.max(a, 1e-3)); n.visible = a > 0.01; });
      edges.forEach(({ e, k }) => { e.visible = M.genAt(u, k) > 0.3; });
    });
  }

  // ---------- 5.2 the digital divide: homes on and off the network, and a new line out to the valley ----------
  {
    const X = ST.divide, y0 = -1.5, zb = -2.6, cx = [-5.2, 0, 5.2].map(c => X + c), hx = 1.05;
    const gr = asm('ground', root, { title: "三個地方", sub: "假想的：一座城市、一個小鎮、一處偏遠山谷" });
    part(gr, box(16.4, 0.12, 6.4, 0.03), { pal: 'board', tone: 'faint', name: "地面", pos: [X, y0 - 0.06, -0.4] });
    const bb = asm('backbone', root, { title: "網路", sub: "住宅所連接的線路" });
    setRod(rod(bb, { r: 0.07, pal: 'ink', tone: 'hi', name: "網路線路" }), V(cx[0] - 2.2, y0 + 0.15, zb), V(cx[2] - 0.4 * hx, y0 + 0.15, zb));
    const nl = asm('newline', root, { title: "一條新線路", sub: "由政府或組織興建" });
    const ext = rod(nl, { r: 0.07, pal: 'red', tone: 'hi', name: "通往山谷的新線路" }); ext.userData.home = null;
    const hm = asm('homes', root, { title: "住宅", sub: "藍色：已連上網路" });
    const roofGeo = new THREE.ConeGeometry(0.5, 0.36, 4).rotateY(Math.PI / 4), houses = [];
    M.PLACES.forEach((p, pi) => { for (let h = 0; h < p.homes; h++) {
      const x = cx[pi] + (h % 4 - 1.5) * hx, z = h < 4 ? -0.6 : 1.2;
      const on = shadeMat('blue'), off = shadeMat('paper');
      const body = part(hm, box(0.62, 0.5, 0.62, 0.03), { pal: 'paper', name: `${p.name}的一戶住宅`, pos: [x, y0 + 0.25, z] });
      part(hm, roofGeo, { pal: 'base', tone: 'mid', name: `${p.name}的一戶住宅`, pos: [x, y0 + 0.68, z] });
      const drop = rod(hm, { r: 0.02, pal: 'blue', tone: 'mid', name: "連線" }); setRod(drop, V(x, y0 + 0.1, z - 0.32), V(x, y0 + 0.1, zb)); drop.userData.home = null;
      houses.push({ body, drop, pi, h, on, off });
    } });
    let d = M.divideAt(0);
    const onNow = pi => pi === 2 ? d.valleyOn : M.PLACES[pi].on;
    labels.push(...M.PLACES.map((p, pi) => live(() => V(cx[pi], y0 - 0.2, 2.8), () => `${p.name}：${p.homes} 戶中有 ${onNow(pi)} 戶已連上網路`, pi === 2 ? "vec red" : "vec blue")),
      live(() => d.build > 0.5 ? V(cx[2], y0 + 0.65, zb - 0.2) : null, () => "新線路", "vec red"));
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
    const popA = asm('population', root, { title: "族群", sub: `A 組（圓形）${M.POP.a} 人，B 組（方形）${M.POP.b} 人` });
    part(popA, box(4.2, 0.08, 3.4, 0.02), { pal: 'board', tone: 'faint', name: "族群", pos: [X - 6.6, y0 - 0.04, 0] });
    const trayA = asm('training', root, { title: "訓練資料", sub: `A 組 ${M.TRAIN.a} 人，B 組只有 ${M.TRAIN.b} 人` });
    part(trayA, box(4.2, 0.08, 1.8, 0.02), { pal: 'red', tone: 'mid', name: "訓練資料盤", pos: [X - 2.2, y0 - 0.04, 0] });
    const toks = [];
    let na = 0, nb = 0, ta = 0, tb = 0;
    for (let i = 0; i < M.POP.a + M.POP.b; i++) {
      const g = (i + Math.floor(i / 5)) % 2 ? 'b' : 'a', home = V(X - 8.2 + (i % 5) * 0.8, y0 + 0.25, -1.2 + Math.floor(i / 5) * 0.8);
      const picked = g === 'a' ? na++ < M.TRAIN.a : nb++ < M.TRAIN.b;
      const slot = picked ? (g === 'a' ? ta++ : M.TRAIN.a + tb++) : -1;
      const to = slot >= 0 ? V(X - 3.8 + (slot % 5) * 0.8, y0 + 0.25, -0.4 + Math.floor(slot / 5) * 0.8) : null;
      toks.push({ m: moved(part(popA, shape(g), { pal: 'paper', tone: 'mid', name: `${g.toUpperCase()} 組的一個人`, pos: home.toArray() })), home, to, slot });
    }
    const mdl = asm('model', root, { title: "模型", sub: "只從看到的資料中學習" });
    part(mdl, box(1.6, 1.6, 1.6, 0.08), { pal: 'ink', tone: 'hi', name: "模型", pos: [X + 1.4, y0 + 0.8, 0] });
    const out = asm('outputs', root, { title: "它的輸出", sub: "藍色答對，紅色答錯" });
    const res = ['a', 'b'].map((g, r) => Array.from({ length: M.TEST.n }, (_, j) => {
      const m = moved(part(out, shape(g), { pal: M.testRight(g, j) ? 'blue' : 'red', tone: 'mid', name: M.testRight(g, j) ? `${g.toUpperCase()} 組：答對` : `${g.toUpperCase()} 組：答錯`, pos: [X + 3.4 + j * 0.56, y0 + 0.25, -0.6 + r * 1.4] }));
      m.scale.setScalar(0.8); return m;
    }));
    let st = M.biasAt(0);
    const rightSoFar = g => Math.min(M.TEST[g], Math.floor(st.test * M.TEST.n + 1e-6));
    labels.push(mark(`母體：A 組 ${M.POP.a} 人，B 組 ${M.POP.b} 人`, () => V(X - 6.6, y0 - 0.3, 2.2)),
      mark(`訓練資料：A 組 ${M.TRAIN.a} 人，B 組 ${M.TRAIN.b} 人`, () => V(X - 2.2, y0 - 0.3, 1.5), "vec red"), mark('model', () => V(X + 1.4, y0 + 2.3, 0), 'mark'),
      live(() => st.test > 0.05 && st.show > 0.5 ? V(X + 5.9, y0 + 0.95, -0.6) : null, () => `A 組：${Math.min(M.TEST.n, Math.ceil(st.test * M.TEST.n))} 人中答對 ${rightSoFar('a')} 人`, "vec blue"),
      live(() => st.test > 0.05 && st.show > 0.5 ? V(X + 5.9, y0 - 0.35, 1.8) : null, () => `B 組：${Math.min(M.TEST.n, Math.ceil(st.test * M.TEST.n))} 人中答對 ${rightSoFar('b')} 人`, "vec red"));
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
    const fl = asm('crowdfloor', root, { title: "群眾", sub: `${C.devices} 位志工，每人一支手機` });
    part(fl, cyl(R + 0.9, 0.08, 64), { pal: 'board', tone: 'faint', name: "地面", pos: [X, y0 - 0.04, 0] });
    const ph = Array.from({ length: C.devices }, (_, d) => { const a = TAU * d / C.devices; return V(X + R * Math.cos(a), y0 + 0.35, -R * Math.sin(a)); });
    ph.forEach(p => part(fl, box(0.36, 0.66, 0.06, 0.03), { pal: 'paper', tone: 'mid', name: "志工的手機", pos: p.toArray() }));
    const pj = asm('project', root, { title: "專案", sub: "一個假想的賞鳥計數" });
    part(pj, box(2.2, 0.12, 2.2, 0.03), { pal: 'base', tone: 'mid', name: "專案伺服器", pos: [X, y0 + 0.06, 0] });
    const tally = block(pj, 'blue', "收到的回報");
    const rp = asm('reports', root, { title: "回報", sub: "每份一筆目擊紀錄，透過網際網路送出" });
    const dots = ph.map(() => moved(part(rp, new THREE.SphereGeometry(0.14, 14, 10), { pal: 'red', tone: 'hi', name: "一份回報" })));
    let u = 0, n = 0;
    const tmp = V(), hub = V(X, y0 + 0.4, 0), H = 3.6;
    labels.push(live(() => V(X, y0 + 0.4 + H * n / M.CROWD_TOTAL + 0.5, 0), () => `${n}`, "vec blue"),
      mark(`${C.devices} 支手機 × ${C.each} 份回報 = ${M.CROWD_TOTAL}`, () => V(X, y0 - 0.3, R + 1.4), 'board'));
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
    const og = asm('original', root, { title: "原創作品", sub: "創作者的智慧財產權" });
    const o = new THREE.Group(); o.position.set(xo, y0, 0); og.add(o); sheet(o, "原創作品");
    part(o, box(1.2, 0.26, 0.06, 0.02), { pal: 'blue', tone: 'hi', name: "創作者姓名", pos: [0, -0.72, 0.08] });
    const cp = asm('copies', root, { title: "數位複本", sub: "每一份都與原作完全相同" });
    const copies = Array.from({ length: M.COPIES }, (_, k) => {
      const g = new THREE.Group(); cp.add(g); sheet(g, `複本 ${k + 1}`);
      const tag = moved(part(g, box(1.2, 0.26, 0.06, 0.02), { pal: 'blue', tone: 'hi', name: "創作者的姓名：已標明出處" }));
      const fake = k === M.PLAGIARIZED ? moved(part(g, box(1.2, 0.26, 0.06, 0.02), { pal: 'red', tone: 'hi', name: "別人的姓名" })) : null;
      return { g, tag, fake, to: V(X - 2.6 + k * 2.4, y0, 0) };
    });
    let u = 0;
    labels.push(mark('original', () => V(xo, y0 + 1.5, 0), 'board'),
      ...copies.map((c, k) => live(() => M.copyAt(u, k) > 0.9 ? c.to.clone().add(V(0, -1.45, 0)) : null, () => k === M.PLAGIARIZED && M.stripAt(u) > 0.5 ? "冒充是自己的作品：抄襲" : "複本，已標明創作者", k === M.PLAGIARIZED && M.stripAt(u) > 0.5 ? "vec red" : 'mark')));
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
    const ped = asm('pedestals', root, { title: "三種分享的方式", sub: "使用他人創作內容的合法方式" });
    cx.forEach(x => part(ped, box(3.8, 0.2, 2.4, 0.04), { pal: 'base', tone: 'lo', name: "基座", pos: [x, y0 - 0.1, 0] }));
    // Creative Commons: a work, and works built upon it, stacking up
    const cc = asm('cc', root, { title: "Creative Commons", sub: "創作者讓其他人可以分享、使用並在其基礎上再創作" });
    part(cc, box(2.2, 0.6, 1.4, 0.04), { pal: 'blue', tone: 'mid', name: "已授權的作品", pos: [cx[0], y0 + 0.3, 0] });
    const builds = Array.from({ length: M.LIC.builds }, (_, k) => moved(part(cc, box(2.2 - 0.4 * (k + 1), 0.5, 1.2, 0.04), { pal: 'red', tone: 'mid', name: `在其基礎上創作的新作品（${k + 1}）`, pos: [cx[0], y0 + 0.85 + k * 0.5, 0] })));
    // open source: the program, a copy redistributed, one line modified
    const os = asm('opensource', root, { title: "開放原始碼", sub: "可自由使用、修改與重新散布" });
    const prog = (g, name) => { part(g, box(1.3, 1.7, 0.12, 0.03), { pal: 'paper', tone: 'mid', name }); return [0, 1, 2, 3].map(l => part(g, box([0.9, 0.7, 0.8, 0.5][l], 0.09, 0.02, 0.01), { pal: 'dark', tone: 'lo', name, pos: [([0.9, 0.7, 0.8, 0.5][l] - 0.9) / 2, 0.5 - l * 0.32, 0.07] })); };
    const p0 = new THREE.Group(); p0.position.set(cx[1] - 0.8, y0 + 0.85, 0); os.add(p0); prog(p0, "程式");
    const p1 = new THREE.Group(); os.add(p1); const lines1 = prog(p1, "一份修改過的複本");
    const editMat = shadeMat('red'), lineMat = lines1[2].material;
    // open access: a research paper anyone may read; readers stream to it
    const oa = asm('openaccess', root, { title: "開放取用", sub: "可自由閱讀的研究成果，使用上限制極少" });
    const paper = new THREE.Group(); paper.position.set(cx[2], y0 + 0.9, 0); oa.add(paper);
    part(paper, box(1.3, 1.7, 0.1, 0.03), { pal: 'paper', tone: 'mid', name: "研究論文" });
    for (let l = 0; l < 4; l++) part(paper, box(0.9, 0.08, 0.02, 0.01), { pal: 'blue', tone: 'lo', name: "研究論文", pos: [0, 0.5 - l * 0.3, 0.06] });
    const rd = Array.from({ length: M.LIC.readers }, () => moved(part(oa, new THREE.SphereGeometry(0.12, 12, 8), { pal: 'blue', tone: 'hi', name: "一位讀者" })));
    let st = M.licAt(0);
    labels.push(mark("Creative Commons", () => V(cx[0], y0 - 0.55, 1.4), 'board'), mark("開放原始碼", () => V(cx[1], y0 - 0.55, 1.4), 'board'), mark("開放取用", () => V(cx[2], y0 - 0.55, 1.4), 'board'),
      live(() => st.build > 0 ? V(cx[0], y0 + 1.25 + st.build * 0.5, 0) : null, () => `被再創作 ${st.build} 次`, "vec red"),
      live(() => st.edit > 0.5 ? V(cx[1] + 0.8, y0 + 2.2, 0) : null, () => "被修改、重新散布", "vec red"));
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
    const hm = asm('house', root, { title: "一個家", sub: "裝置所監看的人" });
    part(hm, box(4, 0.1, 3, 0.03), { pal: 'board', tone: 'faint', name: "住家", pos: [xh, y0 - 0.05, 0] });
    part(hm, box(3.8, 2.4, 2.8, 0.05), { pal: 'paper', tone: 'lo', name: "住家", pos: [xh, y0 + 1.2, 0], mat: shadeMat('paper', { opacity: 0.18 }) });
    part(hm, new THREE.ConeGeometry(2.9, 1.3, 4).rotateY(Math.PI / 4).scale(1, 1, 0.74), { pal: 'base', tone: 'lo', name: "住家", pos: [xh, y0 + 3.05, 0], mat: shadeMat('base', { opacity: 0.18 }) });
    const dv = asm('device', root, { title: "一個監測裝置", sub: "假想的：一個持續運作的居家感測器" });
    part(dv, cyl(0.55, 0.36, 32), { pal: 'paper', tone: 'mid', name: "感測器", pos: [xh, y0 + 0.18, 0] });
    part(dv, cyl(0.18, 0.1, 20), { pal: 'blue', tone: 'hi', name: "感測器指示燈", pos: [xh, y0 + 0.41, 0] });
    const sv = asm('server', root, { title: "一家公司的伺服器", sub: "讀數存放的地方" });
    part(sv, box(2.4, 1.3, 1.6, 0.05), { pal: 'base', tone: 'mid', name: "伺服器", pos: [xs, y0 + 0.65, 0] });
    const lg = asm('log', root, { title: "讀數", sub: `每 ${M.MON.every} 秒一筆，全部儲存` });
    const tiles = Array.from({ length: n }, (_, k) => moved(part(lg, box(0.48, 0.24, 0.42, 0.03), { pal: 'red', tone: 'mid', name: `讀數 ${k + 1}` })));
    const slot = k => V(xs - 0.81 + (k % 4) * 0.54, top + 0.13 + Math.floor(k / 4) * 0.26, 0);
    let t = 0;
    labels.push(mark('home', () => V(xh, y0 - 0.35, 1.8)), mark("公司伺服器", () => V(xs, y0 - 0.35, 1.1)),
      live(() => V(xs, top + 1.4, 0), () => `已儲存 ${Math.min(n, Math.floor(t))} 筆讀數`, "vec red"),
      mark(`一小時：${M.PER_HOUR.toLocaleString('en-US')} · 一天：${M.PER_DAY.toLocaleString('en-US')}`, () => V(X, y0 - 1.1, 1.4), 'board'));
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
    const tw = asm('town', root, { title: "一座小鎮", sub: `${N} 位假想的人` });
    part(tw, box(side * g + 0.4, 0.08, side * g + 0.4, 0.02), { pal: 'board', tone: 'faint', name: "小鎮", pos: [X - 1, y0 - 0.04, 0] });
    const body = cyl(0.13, 0.42, 12);
    const standing = swarm(tw, body, N, { pal: 'paper', tone: 'mid', name: "仍然符合的一個人", c: [X, y0, 0] });
    const out = swarm(tw, body, N, { pal: 'base', tone: 'faint', name: "已排除", c: [X, y0, 0] });
    const one = asm('identified', root, { title: "一個人", sub: "從每項都說不了多少的資料中辨識出來" });
    const me = moved(part(one, body, { pal: 'red', tone: 'hi', name: "被辨識出的人" }));
    const cl = asm('clues', root, { title: "這些資料", sub: "單獨一項就符合許多人" });
    const cards = M.CLUES.map(c => moved(part(cl, box(0.5, 0.5, 0.1, 0.03), { pal: 'blue', tone: 'mid', name: c.what })));
    const target = (() => { for (let i = 0; i < N; i++) if (M.matches(i, M.CLUES.length - 1)) return i; })();
    let u = 0, c = 0;
    const cardTo = j => V(X + 4.6, y0 + 2.6 - j * 1.1, 0), cardFrom = j => V(X + 11, y0 + 2.6 - j * 1.1, 0);
    labels.push(...M.CLUES.map((cl, j) => live(() => M.clueAt(u, j) > 0.95 ? cardTo(j).add(V(0.45, 0, 0)) : null, () => `${cl.what}<br><small>${cl.says} → 剩下 ${M.LEFT[j + 1]}</small>`, 'board')),
      live(() => V(X - 1, y0 + 0.2, side * g / 2 + 0.9), () => `${M.LEFT[c]} ${M.LEFT[c] === 1 ? "人符合" : "人符合"}`, c === M.CLUES.length ? "vec red" : 'board'));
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
    const pa = asm('path', root, { title: "入口", sub: "通往受保護的帳號" });
    part(pa, box(L * step + 2 * step, 0.1, 1.6, 0.03), { pal: 'board', tone: 'faint', name: "路徑", pos: [xAt((L + 1) / 2), y0 - 0.05, 0] });
    const vault = asm('account', root, { title: "帳號", sub: "通過每一層之後才會解鎖" });
    part(vault, box(1.8, 2.2, 1.6, 0.06), { pal: 'paper', tone: 'mid', name: "帳號", pos: [xAt(L + 1) + 0.4, y0 + 1.1, 0] });
    part(vault, box(0.9, 1.3, 0.06, 0.03), { pal: 'blue', tone: 'mid', name: "帳號之門", pos: [xAt(L + 1) + 0.4, y0 + 1.0, 0.82] });
    const ly = asm('layers', root, { title: "多重要素驗證", sub: "每一層都必須分別被突破" });
    const gates = M.LAYERS.map((l, i) => {
      const x = xAt(i + 1);
      part(ly, box(0.3, 2.6, 0.3, 0.04), { pal: 'base', tone: 'mid', name: l.what, pos: [x, y0 + 1.3, -1.0] });
      part(ly, box(0.3, 2.6, 0.3, 0.04), { pal: 'base', tone: 'mid', name: l.what, pos: [x, y0 + 1.3, 1.0] });
      part(ly, box(0.3, 0.3, 2.3, 0.04), { pal: 'base', tone: 'mid', name: l.what, pos: [x, y0 + 2.75, 0] });
      return moved(part(ly, box(0.16, 1.7, 1.7, 0.03), { pal: 'dark', tone: 'mid', name: `${l.what}: ${l.eg}`, pos: [x, y0 + 0.85, 0] }));
    });
    const pawn = (pal, name) => { const g = new THREE.Group(); part(g, cyl(0.28, 0.7, 24, 0.18), { pal, tone: 'hi', name, pos: [0, 0.35, 0] }); part(g, new THREE.SphereGeometry(0.22, 18, 12), { pal, tone: 'hi', name, pos: [0, 0.9, 0] }); return g; };
    const ow = asm('owner', root, { title: "擁有者", sub: "知道密碼、持有手機、本人就是指紋" });
    const own = pawn('blue', "帳號擁有者"); ow.add(own);
    const at = asm('attacker', root, { title: "一名攻擊者", sub: "拿到被盜的密碼，其他一無所有" });
    const att = pawn('red', "攻擊者"); at.add(att);
    let st = M.authAt(0);
    labels.push(...M.LAYERS.map((l, i) => mark(`${l.what}<br><small>${l.eg}</small>`, () => V(xAt(i + 1), y0 + 3.75, 0), 'mark')),
      live(() => st.attOn && st.att > 0.6 && st.att < 1.9 ? att.position.clone().add(V(0, -0.6, 1.4)) : null, () => st.att > 1.4 ? "被擋下：沒有手機" : "有密碼", "vec red"),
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
    const sh = asm('shelf', root, { title: "一台電腦的程式", sub: "五個合法程式" });
    part(sh, box(5 * dx + 0.6, 0.12, 2, 0.03), { pal: 'board', tone: 'faint', name: "電腦", pos: [X, y0 - 0.06, 0] });
    const pg = M.PROGS.map((p, i) => part(sh, box(1.9, 1.3, 1.1, 0.05), { pal: 'paper', tone: 'mid', name: `程式：${p}`, pos: [x0 + i * dx, y0 + 0.65, 0] }));
    const fl = asm('flaws', root, { title: "缺陷", sub: "每個真實的系統都有一些；更新可以修補它們" });
    const flaws = pg.map((_, i) => part(fl, box(0.5, 0.18, 0.04, 0.01), { pal: 'ink', tone: 'mid', name: "一個可被利用的缺陷", pos: [x0 + i * dx + 0.45, y0 + 0.35, 0.57] }));
    const patches = pg.map((_, i) => moved(part(fl, box(0.62, 0.28, 0.05, 0.01), { pal: 'blue', tone: 'hi', name: "更新：缺陷已修補" })));
    const vr = asm('virus', root, { title: "病毒", sub: "附著在合法程式上並自我複製" });
    const vgeo = new THREE.IcosahedronGeometry(0.3, 0);
    const copies = M.PROGS.map(() => moved(part(vr, vgeo, { pal: 'red', tone: 'hi', name: "病毒" })));
    const fly = moved(part(vr, vgeo, { pal: 'red', tone: 'hi', name: "病毒，正在入侵" }));
    const dl = asm('download', root, { title: "一個不可信任的免費下載", sub: "病毒的來源" });
    part(dl, box(1.2, 0.8, 0.8, 0.04), { pal: 'dark', tone: 'mid', name: "免費下載", pos: [x0 - 2.6, y0 + 2.6, 0] });
    const sc = asm('scanner', root, { title: "惡意軟體掃描軟體", sub: "找出並移除感染" });
    const plane = fader(sc, box(0.12, 2.6, 2.2, 0.02), 'blue', "Scanner");
    let u = 0, inf = M.infectedAt(0);
    const top = i => V(x0 + i * dx, y0 + 1.6, 0), tmp = V();
    labels.push(...M.PROGS.map((p, i) => mark(p, () => V(x0 + i * dx, y0 - 0.35, 1.2))),
      mark("免費下載", () => V(x0 - 2.6, y0 + 3.35, 0)),
      live(() => V(X, y0 + 3.4, 0), () => u >= T.patch[0] && u < T.drop[0] ? "已更新：缺陷已修補" : u >= T.scan[0] && u < T.scan[1] ? 'scanning' : `${inf.filter(Boolean).length} infected`, 'board'));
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
    const lp = asm('laptop', root, { title: "一台筆電", sub: "連上看起來是咖啡館的網路" });
    part(lp, box(1.8, 0.1, 1.2, 0.03), { pal: 'paper', tone: 'mid', name: "筆電", pos: [xl, y0 + 0.05, 0] });
    part(lp, box(1.8, 1.15, 0.08, 0.03), { pal: 'paper', tone: 'mid', name: "筆電", pos: [xl, y0 + 0.62, -0.58] });
    const ap = (g, x, pal, name) => {
      part(g, box(1.5, 0.45, 1.0, 0.06), { pal, tone: 'hi', name, pos: [x, y0 + 0.22, 0] });
      [-0.5, 0.5].forEach(o => part(g, cyl(0.04, 1.0, 10), { pal: 'ink', tone: 'mid', name, pos: [x + o, y0 + 0.95, -0.3] }));
    };
    const rg = asm('rogue', root, { title: "惡意存取點", sub: "未經授權，冒充真正的存取點" }); ap(rg, xr0, 'red', "惡意存取點");
    const re = asm('realap', root, { title: "咖啡館的存取點", sub: "筆電原本想連的那一個" }); ap(re, xa, 'blue', "咖啡館的存取點");
    const pk = asm('packets', root, { title: "傳輸中的資料", sub: "在公用網路上：可能被讀取和更改" });
    const env = Array.from({ length: M.NET.packets }, () => moved(part(pk, box(0.62, 0.4, 0.05, 0.01), { pal: 'paper', tone: 'hi', name: "封包" })));
    const red = shadeMat('red'), white = shadeMat('paper');
    let u = 0;
    const pAt = (p, out) => p < 0.4 ? hop(out, V(xl, y0 + 1.5, 0.4), V(xr0, y0 + 1.4, 0.4), p / 0.4, 0.7)
      : p < 0.6 ? out.set(xr0, y0 + 1.4 + Math.sin(Math.PI * (p - 0.4) / 0.2) * 0.7, 0.4)
      : hop(out, V(xr0, y0 + 1.4, 0.4), V(xa, y0 + 1.4, 0.4), (p - 0.6) / 0.4, 0.7);
    const shownP = () => { for (let k = 0; k < M.NET.packets; k++) { const p = M.packetAt(u, k); if (p >= 0) return p; } return -1; };
    labels.push(live(() => V(xr0, y0 - 0.4, 0.9), () => `「${M.NET.name}」（惡意）`, "vec red"), live(() => V(xa, y0 - 0.4, 0.9), () => `“${M.NET.name}”`, "vec blue"),
      mark('laptop', () => V(xl, y0 - 0.4, 0.9)),
      live(() => { const p = shownP(); return p >= 0 ? pAt(p, V()).add(V(0, 0.55, 0)) : null; }, () => { const p = shownP(); return p < 0.4 ? "付 $20 給 A" : p < 0.5 ? "讀取：付 $20 給 A" : "已更改：付 $200 給 X"; }, 'val'));
    ups.push(s => {
      u = M.U(s, 'net');
      env.forEach((m, k) => { const p = M.packetAt(u, k); m.visible = p >= 0; if (p >= 0) { pAt(p, m.position); m.material = p > 0.5 ? red : white; m.rotation.y = p > 0.4 && p < 0.6 ? Math.sin(Math.PI * (p - 0.4) / 0.2) * 0.6 : 0; } });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
