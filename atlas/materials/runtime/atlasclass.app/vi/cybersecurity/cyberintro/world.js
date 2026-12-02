// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper people, devices,
// messages and access points; what is written on a message, a log or a list is HTML set in the book's mono (../code.css).
// Color code: red is the attack: the adversary, the manipulative message and its cues, the guesses, the failed logins, the
// evil twin, the jamming signal, the cloned voice, the poisoned page, the flagged events. Blue is the defense or the
// legitimate thing: the real access point and the user's own traffic, encryption (HTTPS, the VPN tunnel), the second
// factor, the shared secret, the knowledgeable reviewer. Grey (dark, ink) is neither.
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps. Everything shown is hypothetical.
import * as THREE from 'three';
import { graphBoard, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat, TONE } from '../engine/parts.js';
import { esc } from '../cs.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, se: 40, cues: 80, impact: 120, log: 160, dict: 200, strength: 240, mfa: 280, adv: 320, twin: 360, jam: 400, vpn: 440, clone: 480, llm: 520, review: 560, triage: 600 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const moved = m => { m.userData.home = null; return m; };
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
const lerp = (a, b, u) => a + (b - a) * u;
// a point on a hop from a to b, lifted by h at the middle
const hop = (out, a, b, u, h) => out.lerpVectors(a, b, Math.min(Math.max(u, 0), 1)).add(V(0, Math.sin(Math.PI * Math.min(Math.max(u, 0), 1)) * h, 0));
const LIFT = 0.14;
// a solid with its own fading material, faded with .fade(a)
function fader(parent, geo, pal, name, opts = {}) {
  const mat = shadeMat(pal, { opacity: 0.999 });
  const m = moved(part(parent, geo, { pal, name, mat, ...opts }));
  m.fade = a => { mat.uniforms.uOpacity.value = a; m.visible = a > 0.02; };
  return m;
}
// a lying ring (a radio wave, seen from above), grown with .grow(r, a)
const ringGeo = new THREE.TorusGeometry(1, 0.035, 6, 72).rotateX(Math.PI / 2);
function ring(parent, pal, name) {
  const m = fader(parent, ringGeo, pal, name, { tone: 'lo' });
  m.grow = (r, a) => { m.scale.set(Math.max(r, 0.01), 1, Math.max(r, 0.01)); m.fade(a); };
  return m;
}
// a computing device standing on the table at pos (its foot): laptop, phone, server, router
function device(parent, kind, pos, name, pal = 'paper') {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'phone') P(box(0.44, 0.8, 0.07, 0.04), { pos: [0, 0.42, 0], rot: [-0.2, 0, 0] });
  else if (kind === 'server') { P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); }
  return g;
}
// a wireless access point: a flat box with two antennas
function ap(parent, pos, pal, name) {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  part(g, box(1.3, 0.34, 0.9, 0.06), { pal, tone: 'hi', name, pos: [0, 0.17, 0] });
  [-0.42, 0.42].forEach(o => part(g, cyl(0.035, 0.8, 10), { pal: 'ink', tone: 'mid', name, pos: [o, 0.7, -0.28] }));
  return g;
}
// a person: a body and a head, standing at pos
function person(parent, pos, pal, name) {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  part(g, cyl(0.34, 1.0, 28, 0.22), { pal, tone: 'mid', name, pos: [0, 0.5, 0] });
  part(g, new THREE.SphereGeometry(0.26, 24, 16), { pal, tone: 'mid', name, pos: [0, 1.3, 0] });
  return g;
}
// a small block that update() moves (a packet, a guess, a card in flight)
function token(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) { return moved(part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name })); }
// an upright sheet facing the camera: a message, a log, a list
function sheet(parent, w, h, pos, name, pal = 'board', tone = 'lo') { return part(parent, box(w, h, 0.06, 0.03), { pal, tone, name, pos }); }
// an envelope: a sheet with its flap drawn as two ink bars
function envelope(parent, pal, name) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(0.9, 0.58, 0.06, 0.02), { pal, tone: 'hi', name });
  [-1, 1].forEach(e => part(g, box(0.52, 0.04, 0.02, 0.01), { pal: 'ink', tone: 'mid', name, pos: [e * 0.22, 0.13, 0.04], rot: [0, 0, e * 0.55] }));
  return g;
}
// a padlock whose shackle lifts to open (.shut(0..1))
function padlock(parent, pal, name, s = 1) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(0.62 * s, 0.5 * s, 0.24 * s, 0.05 * s), { pal, tone: 'hi', name });
  const sh = moved(part(g, new THREE.TorusGeometry(0.19 * s, 0.05 * s, 10, 24, Math.PI), { pal: 'dark', tone: 'hi', name: `${name}: quai khoá` }));
  g.shut = a => { sh.position.set(0, (0.25 + 0.24 * (1 - a)) * s, 0); };
  g.shut(1);
  return g;
}
// lines of mono text from world point at (the first line's left edge), lh apart; lit(i) sets line i in red with a bar
function textLines(lines, at, { lh = 0.4, lit = () => false, hide = () => false, cls = 'code' } = {}) {
  return lines.map((l, i) => {
    const h = esc(l) || '&nbsp;';
    return { cls, html: h, at: () => hide(i) ? null : V(at[0], at[1] - i * lh, at[2] ?? 0.06), text: () => lit(i) ? `<span class="now">${h}</span>` : h };
  });
}
// many copies of one solid, posed every frame (the biology swarm pattern)
const P3 = V(), S3 = V(), Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4();
function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, r = 12, c = [0, 0, 0] }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.boundingSphere = new THREE.Sphere(V(...c), r); m.count = 0; m.frustumCulled = false; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => { if (k >= n || s < 1e-3) return; P3.set(x, y, z); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4); };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), blue = shadeMat('blue'), paperM = shadeMat('paper'), darkM = shadeMat('dark');

  // ---------- opener: three avenues of attack on one target, one after another ----------
  {
    const X = ST.open, tgt = V(X + 0.6, 0, 0.6), adv = V(X - 6, 0, -1.2);
    const tg = asm('target', root, { title: "Mục tiêu", sub: "một người, một laptop" });
    device(tg, 'laptop', tgt, "Laptop của mục tiêu"); person(tg, tgt.clone().add(V(0, 0, 1.3)), 'paper', "Mục tiêu");
    const ag = asm('adversary', root, { title: "Kẻ tấn công", sub: "thử lần lượt từng hướng" });
    person(ag, adv, 'red', "Đối thủ"); device(ag, 'laptop', adv.clone().add(V(0.9, 0, 0.5)), "Laptop của kẻ tấn công", 'dark');
    const mg = asm('msg', root, { title: "Kỹ nghệ xã hội", sub: "một thông điệp được tạo ra để mục tiêu hành động" });
    const env = envelope(mg, 'red', "Thông điệp lừa đảo"); moved(env);
    const lg = asm('login', root, { title: "Xác thực yếu", sub: "đoán một mật khẩu" });
    const srv = V(X + 0.2, 0, -4.2);
    device(lg, 'server', srv, "Dịch vụ trực tuyến");
    const lock = padlock(lg, 'blue', "Đăng nhập tài khoản"); lock.position.copy(srv).add(V(0, 1.9, 0.2));
    const guesses = Array.from({ length: 5 }, (_, i) => token(lg, `Lần đoán ${i + 1}`, 'red', [0.26, 0.2, 0.2]));
    const wg = asm('wifi', root, { title: "Wi-Fi công cộng", sub: "một mạng giả bên cạnh mạng thật" });
    const real = V(X + 5.4, 0, -1.8), twin = V(X + 5.0, 0, 2.6);
    ap(wg, real, 'blue', "Điểm truy cập của quán cà phê"); ap(wg, twin, 'red', "Điểm truy cập evil twin");
    const waves = [real, twin].map((p, j) => [0, 1].map(() => ring(wg, j ? 'red' : 'blue', "Tín hiệu Wi-Fi")));
    const pks = [0, 1, 2].map(() => token(wg, "Dữ liệu của mục tiêu", 'paper', [0.3, 0.22, 0.22]));
    let st = M.openAt(0);
    labels.push(mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"), mark('target', () => tgt.clone().add(V(0, 2.2, 1.3))),
      live(() => V(X - 7.4, 5.4, -3), () => `${st.k + 1} trên 3 · ${M.AVENUES[st.k][2]}: ${M.AVENUES[st.k][1]}`, 'board'),
      live(() => st.k === 1 ? lock.position.clone().add(V(0, 0.9, 0)) : null, () => st.w > 0.8 ? "đã đoán được: mở khóa" : 'login', "vec red"),
      live(() => st.k === 2 ? twin.clone().add(V(0, -0.2, 1.1)) : null, () => "“Harbor Books WiFi”", "vec red"),
      live(() => st.k === 2 ? real.clone().add(V(0, -0.2, 1.1)) : null, () => "“Harbor Books Wi-Fi”", "vec blue"),
      live(() => st.k === 0 && st.w > 0.5 ? tgt.clone().add(V(0, 1.6, 0)) : null, () => "nhấp vào liên kết?", "vec red"));
    ups.push(s => {
      const u = M.U(s, 'open'); st = M.openAt(u);
      const { k, w } = st;
      // 1: the message flies to the target and waits there
      env.visible = k === 0 && w < 0.97;
      if (env.visible) hop(env.position, adv.clone().add(V(0.6, 1.6, 0)), tgt.clone().add(V(0, 1.2, 0.2)), M.ss(0.05, 0.45, w), 1.4);
      env.rotation.y = 0;
      // 2: guesses fly to the login; the last one opens it
      guesses.forEach((g, i) => { const p = (w - 0.06 - i * 0.15) / 0.14; g.visible = k === 1 && p > 0 && p < 1; if (g.visible) hop(g.position, adv.clone().add(V(0.6, 1.3, 0)), lock.position, p, 1.2); });
      lock.shut(k === 1 ? 1 - M.ss(0.82, 0.88, w) : 1);
      // 3: the target's data go to the twin, then on to the adversary
      waves.forEach(ws => ws.forEach((m, i) => { const f = M.frac(u * 6 + i / 2); m.grow(0.4 + 2.2 * f, (k === 2 ? 0.6 : 0.15) * (1 - f)); m.position.copy(ws === waves[0] ? real : twin).setY(0.3); }));
      pks.forEach((m, i) => { const p = M.frac(w * 2 + i / 3); m.visible = k === 2 && w > 0.08 && w < 0.95; if (!m.visible) return;
        if (p < 0.5) hop(m.position, tgt.clone().add(V(0, 0.6, 0)), twin.clone().add(V(0, 0.6, 0)), p * 2, 0.8); else hop(m.position, twin.clone().add(V(0, 0.6, 0)), adv.clone().add(V(0.9, 0.7, 0.5)), (p - 0.5) * 2, 1.2); });
    });
  }

  // ---------- 1.1 social engineering: three channels, three actions the adversary wants ----------
  {
    const X = ST.se, adv = V(X - 6.2, 0, 0), vic = V(X + 5.4, 0, 0), lap = V(X + 4.0, 0, 0.6);
    const ag = asm('seadv', root, { title: "Kẻ tấn công", sub: "dùng chiến thuật tâm lí, không phải kỹ thuật" });
    person(ag, adv, 'red', "Đối thủ");
    const vg = asm('victim', root, { title: "Mục tiêu", sub: "người được yêu cầu hành động" });
    person(vg, vic, 'paper', "Mục tiêu"); device(vg, 'laptop', lap, "Laptop của mục tiêu");
    const cg = asm('channels', root, { title: "Các kênh", sub: "email, tin nhắn, mạng xã hội; hoặc trực tiếp" });
    const cpos = [4.4, 2.8, 1.2].map(y => V(X - 0.4, y, 0));
    const e = envelope(cg, 'paper', "Email"); e.position.copy(cpos[0]); e.scale.setScalar(1.2);
    const ph = part(cg, box(0.5, 0.9, 0.08, 0.05), { pal: 'paper', tone: 'mid', name: "Tin nhắn", pos: cpos[1].toArray() });
    const so = sheet(cg, 0.9, 1.0, cpos[2].toArray(), "Tin nhắn mạng xã hội", 'paper', 'mid');
    part(cg, new THREE.SphereGeometry(0.13, 16, 10), { pal: 'dark', tone: 'mid', name: "Tin nhắn mạng xã hội", pos: [cpos[2].x - 0.22, cpos[2].y + 0.24, 0.08] });
    const xg = asm('action', root, { title: "Hành động mong muốn", sub: "tiết lộ, tải về hoặc nhấp" });
    const msg = token(xg, "Thông điệp của kẻ tấn công", 'red', [0.42, 0.28, 0.1]);
    const info = token(xg, "Thông tin nhạy cảm", 'paper', [0.5, 0.34, 0.06]);
    const file = token(xg, "Tệp độc hại", 'red', [0.36, 0.46, 0.3]);
    const page = token(xg, "Một trang đăng nhập giả", 'red', [1.1, 0.8, 0.05]);
    let st = M.seAt(0);
    labels.push(mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"), mark('target', () => vic.clone().add(V(0, 2.0, 0))),
      ...M.CHANNELS.map(([, nm], i) => mark(nm, () => cpos[i].clone().add(V(0.8, 0, 0.1)), 'board')),
      live(() => V(X - 7, 5.8, 0), () => `qua ${M.CHANNELS[st.k][1]}: ${M.ACTIONS[st.k]}`, 'board'),
      live(() => info.visible ? info.position.clone().add(V(0, 0.45, 0)) : null, () => "ngày sinh, tên thú cưng", 'val'),
      live(() => file.visible ? file.position.clone().add(V(0, 0.5, 0)) : null, () => M.MALWARE, "val màu đỏ"),
      live(() => page.visible ? page.position.clone().add(V(0, 0.6, 0)) : null, () => "trang đăng nhập giả", "val màu đỏ"));
    ups.push(s => {
      st = M.seAt(M.U(s, 'se')); const { k, w } = st, c = cpos[k].clone().add(V(0, 0, 0.3));
      // the message goes adversary → channel → target
      msg.visible = w > 0.03 && w < 0.5;
      if (msg.visible) { const a = M.ss(0.03, 0.24, w), b = M.ss(0.26, 0.48, w); if (b <= 0) hop(msg.position, adv.clone().add(V(0.5, 1.2, 0.3)), c, a, 0.8); else hop(msg.position, c, vic.clone().add(V(-0.4, 1.3, 0.3)), b, 0.8); }
      [e, ph, so].forEach((o, i) => { const lit = i === k && w > 0.15 && w < 0.4; o.scale.setScalar((i ? 1 : 1.2) * (lit ? 1.12 : 1)); });
      const a = M.ss(0.52, 0.86, w);
      info.visible = k === 0 && w > 0.5 && w < 0.97; if (info.visible) hop(info.position, vic.clone().add(V(-0.3, 1.3, 0.3)), adv.clone().add(V(0.4, 1.4, 0.3)), a, 1.6);
      file.visible = k === 1 && w > 0.5 && w < 0.97; if (file.visible) hop(file.position, c, lap.clone().add(V(0, 0.4, 0.1)), a, 1.0);
      page.visible = k === 2 && w > 0.55 && w < 0.97; if (page.visible) { page.position.copy(lap).add(V(0, 0.9 + 1.2 * a, -0.3)); page.scale.setScalar(Math.max(0.01, a)); }
    });
  }

  // ---------- 1.1 intimidation and urgency: the cues of a phishing email, lit in turn ----------
  {
    const X = ST.cues, x0 = X - 6.0, top = 4.5;
    const eg = asm('email', root, { title: "Một email lừa đảo", sub: "giả định: PaperTrail là bịa ra" });
    sheet(eg, 11.8, 5.0, [X - 0.5, 2.6, -0.05], "Email lừa đảo");
    const bar = moved(part(eg, box(0.12, 0.34, 0.1, 0.03), { pal: 'red', tone: 'hi', name: "Dấu hiệu" }));
    const tg = asm('cuetags', root, { title: "Các dấu hiệu", sub: "thúc ép, đe dọa, người gửi và liên kết giả mạo" });
    const tags = M.CUES.map((c, i) => moved(part(tg, box(3.9, 0.5, 0.12, 0.04), { pal: 'paper', tone: 'mid', name: `Dấu hiệu: ${c.kind}`, pos: [X + 7.4, 3.9 - i * 0.8, 0] })));
    const kg = asm('clock', root, { title: "Hạn chót", sub: `${M.DEADLINE_H} giờ: không có thời gian để kiểm tra` });
    const cc = V(X + 7.2, 0.2, 0);
    part(kg, cyl(0.62, 0.1, 40).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Đồng hồ đếm hạn chót", pos: cc.toArray() });
    const hand = rod(kg, { r: 0.04, pal: 'red', tone: 'hi', name: "Thời gian còn lại" });
    let st = M.cuesAt(0);
    const litLine = i => M.CUES[st.k].lines.includes(i);
    labels.push(...textLines(M.EMAIL, [x0, top], { lh: 0.44, lit: litLine }),
      ...M.CUES.map((c, i) => live(() => tags[i].position.clone().add(V(0, 0, 0.12)), () => c.kind === 'sender' ? "người gửi giả mạo" : c.kind === 'link' ? "liên kết giả mạo" : c.kind, i === st.k ? "val màu đỏ" : 'val grey')),
      live(() => V(x0, -0.3, 0), () => M.CUES[st.k].what, 'board'),
      mark("thời gian để hành động", () => cc.clone().add(V(0, -0.95, 0.1))));
    ups.push(s => {
      const u = M.U(s, 'cues'); st = M.cuesAt(u);
      const ls = M.CUES[st.k].lines, y = top - (ls[0] + (ls.length - 1) / 2) * 0.44;
      bar.position.set(x0 - 0.35, y, 0.05); bar.scale.set(1, ls.length === 1 ? 1 : 2.3, 1); bar.scale.y *= M.gb(st.w, 0, 0.08, 0.9, 1) || 0.001;
      tags.forEach((m, i) => { m.position.z = i === st.k ? 0.35 : 0; m.scale.setScalar(i === st.k ? 1.08 : 1); });
      // the clock hand runs down the deadline, faster while urgency is lit
      const a = Math.PI / 2 - u * Math.PI * 2;
      setRod(hand, cc.clone().add(V(0, 0, 0.08)), cc.clone().add(V(Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0.08)));
      hand.material = M.CUES[st.k].kind === 'urgency' ? red : darkM;
    });
  }

  // ---------- 1.1 impacts: information, a one-time code, malware ----------
  {
    const X = ST.impact, vic = V(X - 5.6, 0, 0), adv = V(X + 5.6, 0, 0), lap = V(X - 4.2, 0, 0.4), acct = V(X + 1.2, 3.2, 0);
    const vg = asm('victim2', root, { title: "Nạn nhân", sub: "trao cho kẻ tấn công điều nó yêu cầu" });
    person(vg, vic, 'paper', "Nạn nhân"); device(vg, 'laptop', lap, "Laptop của nạn nhân");
    const ag = asm('adv2', root, { title: "Kẻ tấn công", sub: "dùng nó với tư cách nạn nhân" });
    person(ag, adv, 'red', "Đối thủ");
    const cg = asm('account', root, { title: "Tài khoản của nạn nhân", sub: "bị kẻ tấn công mở" });
    sheet(cg, 4.6, 1.6, acct.clone().add(V(0.5, 0, 0)).toArray(), "Tài khoản của nạn nhân", 'paper', 'mid');
    const lock = padlock(cg, 'blue', "Khóa tài khoản"); lock.position.copy(acct).add(V(-2.3, 0, 0.1));
    const ig = asm('handed', root, { title: "Thứ được trao đi", sub: "thông tin, một mã, hoặc một tệp tải về" });
    const cards = M.INFO.map(([k]) => token(ig, `Thông tin cá nhân: ${k}`, 'paper', [0.9, 0.36, 0.05]));
    const otp = token(ig, "Mật khẩu dùng một lần", 'paper', [1.0, 0.4, 0.05]);
    const exe = token(ig, "Phần mềm độc hại", 'red', [0.4, 0.5, 0.3]);
    const loot = M.STOLEN.map(n => token(ig, `Stolen: ${n}`, 'red', [0.8, 0.3, 0.05]));
    let st = M.impactAt(0);
    labels.push(mark('victim', () => vic.clone().add(V(0, 2.0, 0))), mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"),
      live(() => V(X - 7, 4.8, 0), () => `${st.k + 1} trên 3 · ${M.IMPACTS[st.k]}`, 'board'),
      ...M.INFO.map(([k, v], i) => live(() => cards[i].visible ? cards[i].position.clone().add(V(0, 0.4, 0)) : null, () => `${k}: ${v}`, 'val')),
      live(() => otp.visible ? otp.position.clone().add(V(0, 0.42, 0)) : null, () => `code ${M.OTP}`, 'val'),
      live(() => exe.visible ? exe.position.clone().add(V(0, 0.5, 0)) : null, () => M.MALWARE, "val màu đỏ"),
      ...M.STOLEN.map((n, i) => live(() => loot[i].visible ? loot[i].position.clone().add(V(0, 0.36, 0)) : null, () => n, "val màu đỏ")),
      live(() => acct.clone().add(V(-1.4, 0.3, 0.1)), () => st.k === 0 ? `${M.CHALLENGE.q}` : st.k === 1 ? "Nhập mã chúng tôi đã gửi" : "Phiên: đã đăng nhập", 'code'),
      live(() => acct.clone().add(V(-1.4, -0.3, 0.1)), () => st.k === 0 ? (st.w > 0.6 ? `<span class="r">${M.CHALLENGE.a} ✓</span>` : '…') : st.k === 1 ? (st.w > 0.6 ? `<span class="r">${M.OTP} ✓</span>` : '…') : (st.w > 0.7 ? "<span class=\"r\">đã sao chép</span>" : '…'), 'code'));
    ups.push(s => {
      st = M.impactAt(M.U(s, 'impact')); const { k, w } = st, from = vic.clone().add(V(0.4, 1.3, 0)), to = adv.clone().add(V(-0.4, 1.4, 0));
      cards.forEach((m, i) => { const p = M.ss(0.06 + i * 0.1, 0.34 + i * 0.1, w); m.visible = k === 0 && w > 0.04 + i * 0.1 && w < 0.97; if (m.visible) hop(m.position, from.clone().add(V(0, i * 0.5, 0)), to.clone().add(V(0, i * 0.5, 0)), p, 1.2); });
      otp.visible = k === 1 && w > 0.06 && w < 0.97; if (otp.visible) hop(otp.position, from, to, M.ss(0.08, 0.42, w), 1.4);
      lock.shut(k < 2 ? 1 - M.ss(0.6, 0.66, w) : 1);
      exe.visible = k === 2 && w > 0.04 && w < 0.97; if (exe.visible) hop(exe.position, to, lap.clone().add(V(0, 0.4, 0.1)), M.ss(0.05, 0.32, w), 1.4);
      loot.forEach((m, i) => { const p = M.ss(0.42 + i * 0.12, 0.72 + i * 0.12, w); m.visible = k === 2 && w > 0.4 + i * 0.12 && w < 0.97; if (m.visible) hop(m.position, lap.clone().add(V(0, 0.8, 0)), adv.clone().add(V(-1.6, 0.6 + i * 0.7, 0)), p, 1.4); });
    });
  }

  // ---------- 1.2 signs of a password attack: a login log, and each login placed on the hours of the day ----------
  {
    const X = ST.log, x0 = X - 10.7, top = 6.2, lh = 0.48;
    const lg = asm('logbook', root, { title: "Hoạt động của tài khoản", sub: "mọi lần đăng nhập vào tài khoản (giả định)" });
    sheet(lg, 11.6, (M.LOG.length + 1) * lh + 0.6, [x0 + 5.5, top - (M.LOG.length) * lh / 2, -0.05], "Nhật ký đăng nhập");
    const B = graphBoard(root, { at: [X + 1.6, 0.2, 0], x: [0, 24], y: [0, 10], unit: [0.25, 0.36], grid: [3, 1], ticks: [6, 2] });
    const dg = asm('burst', root, { title: "Loạt thất bại", sub: `${M.ATTACK.fails} lần đăng nhập thất bại trong ${M.BURST_S} giây từ một thiết bị lạ` });
    const kg = asm('known', root, { title: "Các lần đăng nhập của chủ tài khoản", sub: "buổi tối và cuối tuần, một laptop quen thuộc" });
    let stack = 0;
    const dots = M.LOG.map(e => {
      const att = e.ip === M.ATTACK.ip, d = moved(dot(att ? dg : kg, { r: att ? 0.12 : 0.14, pal: att ? 'red' : 'blue', name: `${e.day} ${e.ok ? 'success' : 'failed'} từ ${e.ip}` }));
      putAt(B, d, M.hourOf(e), att ? ++stack : 1, 0.08); return d;
    });
    let st = M.logAt(0);
    labels.push(...textLines([M.LOG_HEAD, ...M.LOG.map(M.logLine)], [x0, top], { lh, lit: i => i > 0 && i === st.n, hide: i => i > 0 && i > st.n }),
      ...B.tickLabels({ xName: 'hour', yName: 'logins', skipY: [10] }),
      live(() => st.n > 2 + M.ATTACK.fails ? B.P(M.hourOf(M.LOG[2]), stack + 0.6).add(V(0.25, 0, 0)) : null, () => `${M.ATTACK.fails} lần thất bại trong ${M.BURST_S} giây, rồi vào được`, "vec red"),
      live(() => st.n > 1 ? B.P(16, 2.6) : null, () => "laptop quen thuộc", "vec blue"));
    ups.push(s => {
      st = M.logAt(M.U(s, 'log'));
      dots.forEach((d, i) => scaleIn(d, (i < st.n ? 1 : 0) * st.fade));
    });
  }

  // ---------- 1.2 a dictionary from personal information, submitted by an automated tool ----------
  {
    const X = ST.dict, ix = X - 8.4, lock0 = V(X + 6.4, 1.8, 0), tool = V(X + 3.0, 1.0, 0);
    const ig = asm('personal', root, { title: "Điều kẻ tấn công biết", sub: "thu thập về mục tiêu" });
    const facts = [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]];
    facts.forEach((_, i) => sheet(ig, 3.0, 0.6, [ix, 3.6 - i * 0.9, 0], `Known: ${facts[i][0]}`, 'paper', 'mid'));
    const pg = asm('pattern', root, { title: "Mẫu thông dụng", sub: "một từ, một số có hai chữ số, một ký hiệu ở cuối" });
    const slots = [[2.0, 'word'], [1.5, "hai chữ số"], [1.2, 'symbol']];
    let sx = X - 5.6; const slotX = slots.map(([w]) => { const c = sx + w / 2; sx += w + 0.12; return c; });
    slots.forEach(([w, nm], i) => part(pg, box(w, 0.6, 0.12, 0.04), { pal: 'red', tone: 'mid', name: `Mẫu: ${nm}`, pos: [slotX[i], 4.5, 0] }));
    const dg = asm('dictionary', root, { title: "Từ điển", sub: `${M.DICT.length} ứng viên dựng từ đời sống của mục tiêu` });
    sheet(dg, 6.0, 3.0, [X - 1.6, 1.6, -0.05], "Từ điển các lần đoán");
    const tg = asm('tool', root, { title: "Công cụ tự động", sub: "gửi hết lần đoán này đến lần đoán khác" });
    part(tg, box(1.6, 1.0, 1.0, 0.06), { pal: 'dark', tone: 'mid', name: "Công cụ tự động", pos: tool.toArray() });
    const lg = asm('tlogin', root, { title: "Hệ thống đăng nhập", sub: "tài khoản của mục tiêu" });
    const lock = padlock(lg, 'blue', "Đăng nhập tài khoản", 1.3); lock.position.copy(lock0);
    const g = token(tg, "Lần đoán", 'red', [0.5, 0.26, 0.2]);
    let st = M.dictAt(0);
    const col = i => [X - 4.1 + (i >= 6 ? 3.0 : 0), 2.75 - (i % 6) * 0.42];
    labels.push(...facts.map(([k, v], i) => mark(`${k}: ${v}`, () => V(ix, 3.6 - i * 0.9, 0.1), 'val')),
      ...slots.map(([, nm], i) => mark(nm, () => V(slotX[i], 5.1, 0), 'mark')),
      ...M.DICT.map((w, i) => ({ cls: 'code', html: esc(w), at: () => st.build * M.DICT.length > i ? V(...col(i), 0.06) : null, text: () => i === st.guess ? `<span class="now">${esc(w)}</span>` : i < st.guess || (st.open && i === M.HIT) ? (i === M.HIT ? `<span class="r">${esc(w)} ✓</span>` : `<span class="c">${esc(w)} ✕</span>`) : esc(w) })),
      mark("công cụ tự động", () => tool.clone().add(V(0, -0.9, 0.6))),
      live(() => lock0.clone().add(V(0, 1.1, 0)), () => st.open ? `đã đăng nhập: ${M.SECRET}` : st.guess >= 0 ? `thử ${st.guess + 1}: ${M.DICT[st.guess]}` : 'password?', "vec red"));
    ups.push(s => {
      st = M.dictAt(M.U(s, 'dict'));
      g.visible = st.guess >= 0 && !st.open && st.fade > 0.5; if (g.visible) hop(g.position, tool.clone().add(V(0.8, 0.2, 0)), lock0, st.w, 0.8);
      lock.shut(st.open && st.fade > 0.5 ? 0 : 1);
    });
  }

  // ---------- 1.2 stronger authentication: how many passwords must be tried (log scale) ----------
  {
    const X = ST.strength, B = graphBoard(root, { at: [X - 3.6, -0.6, 0], x: [0, 3], y: [0, 32], unit: [2.4, 0.16], grid: [0, 4], ticks: [1, 8], axes: true });
    const keys = ['kpattern', 'kphrase', 'krandom'];
    const bars = M.KINDS.map((k, i) => { const g = asm(keys[i], root, { title: k.name, sub: k.how.replace(/<[^>]+>/g, '') }); return moved(part(g, new THREE.BoxGeometry(1, 1, 1), { pal: i ? 'blue' : 'red', tone: 'mid', name: `Số mật khẩu có thể có: ${k.name}` })); });
    let st = M.strengthAt(0);
    const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
    const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
    labels.push(...B.tickLabels({ xName: '', yName: "log<sub>10</sub> của số lượng", xTicks: false }),
      ...M.KINDS.map((k, i) => mark(k.name, () => B.P(i + 0.5, 0).add(V(0, -0.45, 0.1)))),
      ...M.KINDS.map((k, i) => live(() => st.grow[i] > 0.95 ? B.P(i + 0.5, M.log10(k.count)).add(V(0, 0.45, 0.2)) : null, () => sci(k.count), i ? 'val blue' : "val màu đỏ")),
      ...M.KINDS.map((k, i) => live(() => st.grow[i] > 0.95 ? B.P(i + 0.5, M.log10(k.count)).add(V(0, 0.95, 0.2)) : null, () => `about ${time(M.avgSeconds(k))}`, 'mark')));
    ups.push(s => {
      st = M.strengthAt(M.U(s, 'strength'));
      bars.forEach((m, i) => { const h = M.log10(M.KINDS[i].count) * 0.16 * st.grow[i]; m.visible = h > 0.01; m.scale.set(1.4, Math.max(h, 0.001), 0.5); m.position.copy(B.P(i + 0.5, 0, 0.3)).add(V(0, h / 2, 0)); });
    });
  }

  // ---------- 1.2 / 1.4 multifactor authentication ----------
  {
    const X = ST.mfa, pc = V(X, 2.6, 0), phone0 = V(X + 4.2, 0, 0.6);
    const fg = asm('form', root, { title: "Hệ thống đăng nhập", sub: "một mật khẩu, rồi một mã dùng một lần" });
    sheet(fg, 4.6, 3.4, pc.toArray(), "Biểu mẫu đăng nhập", 'paper', 'mid');
    const fields = [0.6, -0.4].map((dy, i) => part(fg, box(3.4, 0.5, 0.08, 0.03), { pal: 'base', tone: 'lo', name: i ? "Mã dùng một lần" : "Mật khẩu", pos: [pc.x, pc.y + dy, 0.05] }));
    const fill = [0, 1].map(i => moved(part(fg, new THREE.BoxGeometry(1, 0.07, 0.1), { pal: 'red', tone: 'mid', name: i ? "Mã đã nhập" : "Mật khẩu đã nhập" })));
    const lamp = moved(part(fg, new THREE.SphereGeometry(0.22, 20, 14), { pal: 'dark', tone: 'hi', name: "Kết quả", pos: [pc.x + 1.8, pc.y - 1.25, 0.1] }));
    const ag = asm('mfaadv', root, { title: "Một đối thủ", sub: "có mật khẩu bị đánh cắp, không có điện thoại" });
    const adv = person(ag, V(X - 4.6, 0, 0.4), 'red', "Đối thủ");
    const ug = asm('owner', root, { title: "Chủ tài khoản", sub: "có mật khẩu và điện thoại" });
    const own = person(ug, V(X - 4.6, 0, 0.4), 'blue', "Chủ tài khoản");
    const pg = asm('factor', root, { title: "Yếu tố thứ hai", sub: "một mã dùng một lần gửi tới điện thoại của chủ tài khoản" });
    device(pg, 'phone', phone0, "Điện thoại của chủ tài khoản", 'blue');
    const code = token(pg, "Mã dùng một lần", 'blue', [0.8, 0.3, 0.05]);
    let st = M.mfaAt(0);
    labels.push(mark('password', () => V(pc.x - 1.7, pc.y + 1.05, 0.1), 'code'), mark("mã dùng một lần", () => V(pc.x - 1.7, pc.y + 0.05, 0.1), 'code'),
      live(() => V(pc.x - 1.6, pc.y + 0.6, 0.2), () => st.pw > 0.95 ? `•••••••${st.ok1 > 0.5 ? '  ✓' : ''}` : '', 'code'),
      live(() => V(pc.x - 1.6, pc.y - 0.4, 0.2), () => st.side ? (st.code > 0.95 ? `${M.MFA_CODE}  ✓` : '') : st.ask > 0.5 ? "<span class=\"r\">không có mã</span>" : '', 'code'),
      live(() => V(pc.x - 2.2, pc.y - 2.2, 0.1), () => st.end < 0.5 ? (st.side ? "chủ tài khoản đăng nhập" : "kẻ tấn công thử một mật khẩu bị đánh cắp") : st.side ? "đã đăng nhập: mật khẩu và mã" : "bị từ chối: chỉ mật khẩu là chưa đủ", 'board'),
      live(() => code.visible ? code.position.clone().add(V(0, 0.36, 0)) : null, () => M.MFA_CODE, 'val blue'));
    ups.push(s => {
      st = M.mfaAt(M.U(s, 'mfa'));
      scaleIn(adv, st.side ? 0 : st.fade); scaleIn(own, st.side ? st.fade : 0);
      const fw = 3.2;
      [st.pw, st.code].forEach((f, i) => { const m = fill[i], w = Math.max(f * fw, 0.001); m.visible = f > 0.01 && st.fade > 0.1; m.scale.set(w, 1, 1); m.position.set(pc.x - fw / 2 + w / 2, pc.y + (i ? -0.4 : 0.6) - 0.17, 0.1); m.material = st.side ? blue : red; });
      code.visible = st.side === 1 && st.ask > 0.5 && st.code < 0.95; if (code.visible) hop(code.position, phone0.clone().add(V(0, 1.0, 0)), V(pc.x + 1.0, pc.y - 0.4, 0.3), st.code, 0.8);
      lamp.material = st.end > 0.5 ? (st.side ? blue : red) : darkM;
    });
  }

  // ---------- 1.3 adversaries: low-skilled with a bought tool, high-skilled with a zero day ----------
  {
    const X = ST.adv, sys = V(X + 3.6, 2.4, 0), lo = V(X - 5.8, 0, 0.4), hi = V(X - 2.2, 0, -0.4), shop = V(X - 8.4, 0, 0.4);
    const sg = asm('system', root, { title: "Một hệ thống", sub: `${M.KNOWN_VULNS} lỗ hổng đã biết và một lỗ hổng chưa ai ghi nhận` });
    part(sg, box(3.0, 4.6, 0.8, 0.05), { pal: 'paper', tone: 'mid', name: "Hệ", pos: sys.toArray() });
    const slotsY = [1.1, 0.1, -0.9].map(d => sys.y + d);
    slotsY.forEach((y, i) => part(sg, box(1.6, 0.26, 0.1, 0.03), { pal: 'dark', tone: 'mid', name: `Lỗ hổng đã biết ${i + 1}`, pos: [sys.x, y, 0.42] }));
    const zg = asm('zeroday', root, { title: "Một zero day", sub: "một lỗ hổng chưa được ghi nhận" });
    const zd = moved(part(zg, box(1.0, 0.26, 0.1, 0.03), { pal: 'red', tone: 'hi', name: "Lỗ hổng zero-day", pos: [sys.x + 0.3, sys.y + 1.9, 0.42] }));
    const lg = asm('lowskill', root, { title: "Một kẻ tấn công kĩ năng thấp", sub: "mua công cụ do người khác tạo; khai thác các lỗ hổng đã biết" });
    person(lg, lo, 'dark', "Kẻ tấn công kĩ năng thấp");
    part(lg, box(1.4, 1.0, 0.9, 0.05), { pal: 'base', tone: 'lo', name: "Chợ trực tuyến bán công cụ độc hại", pos: shop.clone().add(V(0, 0.5, 0)).toArray() });
    const bought = token(lg, "Một công cụ làm sẵn", 'dark', [0.46, 0.3, 0.3]);
    const hg = asm('highskill', root, { title: "Một kẻ tấn công kĩ năng cao", sub: "tự chế tạo hoặc sửa công cụ; tìm ra zero day" });
    person(hg, hi, 'red', "Kẻ tấn công kĩ năng cao");
    const parts3 = [0, 1, 2].map(i => token(hg, "Công cụ đang được chế tạo", 'red', [0.22, 0.22, 0.22]));
    const shots = [token(lg, "Khai thác một lỗ hổng đã biết", 'dark', [0.3, 0.2, 0.2]), token(hg, "Công cụ mới khai thác zero day", 'red', [0.3, 0.2, 0.2])];
    let st = M.advAt(0);
    labels.push(mark('low-skilled', () => lo.clone().add(V(0, 2.0, 0))), mark('high-skilled', () => hi.clone().add(V(0, 2.0, 0)), "vec red"),
      mark("công cụ được bán", () => shop.clone().add(V(0, 1.4, 0.5))),
      ...slotsY.map((y, i) => mark(`known ${i + 1}`, () => V(sys.x + 1.9, y, 0.4), 'val grey')),
      live(() => st.side && st.shot > 0.9 || zdOn() ? V(sys.x + 1.9, sys.y + 1.9, 0.4) : null, () => "zero day", "val màu đỏ"),
      live(() => V(X - 8.6, 4.6, 0), () => `${st.side ? "kĩ năng cao: tự tạo hoặc sửa công cụ" : "kĩ năng thấp: một công cụ mua trực tuyến"} · động cơ: ${M.MOTIVES[st.motive]}`, 'board'));
    const zdOn = () => st.side === 1 && st.shot > 0.85;
    ups.push(s => {
      st = M.advAt(M.U(s, 'adv')); const { side, get, shot, fade } = st;
      bought.visible = side === 0 && fade > 0.2 && shot < 0.02; if (bought.visible) hop(bought.position, shop.clone().add(V(0, 1.2, 0)), lo.clone().add(V(0.5, 1.1, 0)), get, 0.8);
      parts3.forEach((m, i) => { m.visible = side === 1 && fade > 0.2 && shot < 0.02; if (m.visible) m.position.copy(hi).add(V(0.6 + (i - 1) * 0.6 * (1 - get), 1.1 + Math.sin(i * 2.1) * 0.4 * (1 - get), 0.3)); });
      shots.forEach((m, j) => { m.visible = side === j && shot > 0.01 && shot < 0.99; if (m.visible) hop(m.position, (j ? hi : lo).clone().add(V(0.6, 1.1, 0.3)), j ? zd.position : V(sys.x, slotsY[1], 0.5), shot, 1.6); });
      zd.visible = zdOn() || (side === 1 && shot > 0.85 && fade > 0.05);
    });
  }

  // ---------- 1.3 an evil twin: a look-alike network; HTTPS stays sealed, a DNS query does not ----------
  {
    const X = ST.twin, lap = V(X - 6.4, 0, 1.0), real = V(X + 0.6, 0, -2.8), twin = V(X - 1.0, 0, 2.2), eve = V(X + 1.4, 0, 3.4), net = V(X + 6.4, 0, 0);
    const lg = asm('twinlaptop', root, { title: "Laptop của một khách hàng", sub: "vào mạng có tên nó thấy" });
    device(lg, 'laptop', lap, "Laptop của khách hàng");
    const rg = asm('realap', root, { title: "Điểm truy cập của quán cà phê", sub: `“${M.SSID.real}”` });
    ap(rg, real, 'blue', "Điểm truy cập của quán cà phê");
    const tg = asm('eviltwin', root, { title: "Evil twin", sub: `điểm truy cập của kẻ tấn công, “${M.SSID.twin}”` });
    ap(tg, twin, 'red', "Điểm truy cập evil twin"); person(tg, eve, 'red', "Đối thủ");
    const ng = asm('internet', root, { title: "Internet", sub: "nơi lưu lượng định đi tới" });
    device(ng, 'router', net, "Bộ định tuyến ra Internet");
    setRod(rod(ng, { r: 0.04, pal: 'dark', tone: 'lo', name: "Đường truyền của quán cà phê" }), real.clone().setY(LIFT), net.clone().setY(LIFT));
    setRod(rod(tg, { r: 0.04, pal: 'red', tone: 'mid', name: "Đường truyền riêng của bản sao" }), twin.clone().setY(LIFT), net.clone().setY(LIFT));
    const waves = [real, twin].map((p, j) => [0, 1].map(() => ring(j ? tg : rg, j ? 'red' : 'blue', "Tín hiệu Wi-Fi")));
    const pg = asm('traffic', root, { title: "Lưu lượng", sub: "HTTPS kín; truy vấn DNS không mã hóa đọc được" });
    const pks = Array.from({ length: M.TWIN_PK }, (_, k) => { const m = token(pg, M.isHttps(k) ? "Gói HTTPS (đã mã hóa)" : "Truy vấn DNS (không mã hóa)", M.isHttps(k) ? 'blue' : 'paper', [0.56, 0.38, 0.34]); return m; });
    const seals = pks.map((m, k) => { if (!M.isHttps(k)) return null; const l = padlock(m, 'blue', "Mã hoá", 0.4); l.position.set(0, 0.3, 0); return l; });
    let u = 0, st = M.twinAt(0);
    const at = (p, out) => p < 0.45 ? hop(out, lap.clone().add(V(0, 0.6, 0)), twin.clone().add(V(0, 0.7, 0)), p / 0.45, 0.8) : p < 0.6 ? out.copy(twin).add(V(0, 0.7 + Math.sin(Math.PI * (p - 0.45) / 0.15) * 0.8, 0)) : hop(out, twin.clone().add(V(0, 0.7, 0)), net.clone().add(V(0, 0.7, 0)), (p - 0.6) / 0.4, 0.8);
    const cur = () => { for (let k = 0; k < M.TWIN_PK; k++) { const p = M.twinPacket(u, k); if (p >= 0) return [k, p]; } return null; };
    labels.push(live(() => twin.clone().add(V(-0.4, 0, 1.6)), () => `“${M.SSID.twin}”`, "vec red"), live(() => real.clone().add(V(0, 1.7, 0)), () => `“${M.SSID.real}”`, "vec blue"),
      mark('adversary', () => eve.clone().add(V(1.9, 1.0, 0)), "vec red"), mark("Internet", () => net.clone().add(V(0, 1.2, 0))),
      ...["Các mạng Wi-Fi", ...M.NEARBY].map((n, i) => ({ cls: 'code', html: esc(n), at: () => lap.clone().add(V(-1.2, 3.4 - i * 0.42, -1.0)), text: () => i === 1 && st.join > 0.5 ? `<span class="now">${esc(n)}  đã kết nối</span>` : i === 0 ? `<span class="c">${esc(n)}</span>` : esc(n) })),
      live(() => { const c = cur(); return c && c[1] > 0.4 && c[1] < 0.65 ? at(c[1], V()).add(V(0, 0.75, 0)) : null; }, () => { const c = cur(); return c && M.isHttps(c[0]) ? "HTTPS: kín, không đọc được" : `đọc được: truy vấn DNS cho ${M.DNSQ}`; }, "vec red"));
    ups.push(s => {
      u = M.U(s, 'twin'); st = M.twinAt(u);
      waves.forEach((ws, j) => ws.forEach((m, i) => { const f = M.frac(u * 4 + i / 2); m.grow(0.4 + 1.6 * f, 0.5 * (1 - f)); m.position.copy(j ? twin : real).setY(0.3); }));
      pks.forEach((m, k) => { const p = M.twinPacket(u, k); m.visible = p >= 0 && st.join > 0.9; if (m.visible) at(p, m.position); });
    });
  }

  // ---------- 1.3 jamming (left) and war driving (right) ----------
  {
    const X = ST.jam, a0 = V(X - 6.4, 0, 0.4), jm = V(X - 6.4, 0, -3.2), phones = [V(X - 9.0, 0, 2.0), V(X - 3.8, 0, 2.2)];
    const ag = asm('jamnet', root, { title: "Một mạng không dây", sub: "một điểm truy cập và người dùng của nó" });
    ap(ag, a0, 'blue', "Điểm truy cập"); phones.forEach((p, i) => device(ag, 'phone', p, `Điện thoại của người dùng ${i + 1}`));
    const jg = asm('jammer', root, { title: "Một thiết bị gây nhiễu", sub: "một tín hiệu mạnh trong cùng dải tần" });
    part(jg, box(1.0, 0.6, 0.7, 0.05), { pal: 'red', tone: 'hi', name: "Thiết bị gây nhiễu", pos: jm.clone().add(V(0, 0.3, 0)).toArray() });
    part(jg, cyl(0.04, 1.2, 10), { pal: 'ink', tone: 'mid', name: "Thiết bị gây nhiễu", pos: jm.clone().add(V(0, 1.2, 0)).toArray() });
    const jr = Array.from({ length: M.JAM.rings }, () => ring(jg, 'red', "Tín hiệu gây nhiễu"));
    const pk = phones.map((_, i) => token(ag, "Lưu lượng hợp lệ", 'blue', [0.3, 0.22, 0.22]));
    // war driving: a building, its access point, the signal's reach, a car on a lap
    const C = V(X + 6.6, 0, 0), Bd = M.BUILD;
    const W = (x, y, h = 0) => V(C.x + x, h, C.z - y);
    const bg = asm('building', root, { title: "Tòa nhà của mục tiêu", sub: "Wi-Fi của nó lan ra ngoài tường" });
    [[0, Bd.d / 2, Bd.w, 0.12], [0, -Bd.d / 2, Bd.w, 0.12], [Bd.w / 2, 0, 0.12, Bd.d], [-Bd.w / 2, 0, 0.12, Bd.d]].forEach(([x, y, w, d]) => part(bg, box(w, 0.7, d, 0.03), { pal: 'paper', tone: 'mid', name: "Tường tòa nhà", pos: W(x, y, 0.35).toArray() }));
    ap(bg, W(...Bd.ap), 'blue', "Điểm truy cập của nhân viên");
    part(bg, cyl(Bd.reach, 0.03, 72), { pal: 'blue', tone: 'faint', name: "Nơi tín hiệu lan tới", pos: W(...Bd.ap, 0.02).toArray(), mat: shadeMat('blue', { opacity: 0.16 }) });
    const cg = asm('wardriver', root, { title: "Một người war driving", sub: "lắng nghe beacon trong khi lái xe quanh" });
    const car = new THREE.Group(); cg.add(car); moved(car);
    const body = part(car, box(1.1, 0.4, 0.62, 0.08), { pal: 'dark', tone: 'mid', name: "Xe của người war driving", pos: [0, 0.32, 0] });
    part(car, box(0.6, 0.3, 0.56, 0.06), { pal: 'dark', tone: 'mid', name: "Xe của người war driving", pos: [-0.08, 0.66, 0] });
    let u = 0, j = M.jamAt(0), pt = [0, 0];
    labels.push(mark("điểm truy cập", () => a0.clone().add(V(0, 1.4, 0)), "vec blue"), mark('jammer', () => jm.clone().add(V(0, 2.0, 0)), "vec red"),
      live(() => V(X - 10.4, 4.2, -3), () => j.jam > 0.5 ? "gây nhiễu: không có lưu lượng hợp lệ nào đi qua được (DoS)" : "lưu lượng giữa điểm truy cập và người dùng", 'board'),
      live(() => V(X + 2.0, 4.2, -3), () => heardNow() ? `nghe được beacon: “${M.BEACON.ssid}”, ${M.BEACON.security}` : "war driving: lắng nghe beacon", 'board'),
      live(() => heardNow() ? car.position.clone().add(V(0, 1.3, 0)) : null, () => M.outside(pt) ? "nghe được bên ngoài tường" : 'heard', "vec red"));
    const heardNow = () => M.heard(pt);
    ups.push(s => {
      u = M.U(s, 'jam'); j = M.jamAt(u);
      jr.forEach((m, i) => { const f = M.frac(j.v * 6 + i / M.JAM.rings); m.grow(0.5 + 3.2 * f, 0.7 * (1 - f) * j.jam); m.position.copy(jm).setY(0.4); });
      pk.forEach((m, i) => { const f = M.frac(u * 8 + i * 0.5), back = Math.floor(u * 8 + i * 0.5) % 2; m.visible = j.jam < 0.3; hop(m.position, back ? phones[i] : a0, back ? a0 : phones[i], f, 0.6); m.position.y += 0.4; });
      pt = M.lapPoint(u);
      const nx = M.lapPoint(u + 0.003);
      car.position.copy(W(pt[0], pt[1]));
      car.rotation.y = Math.atan2(nx[1] - pt[1], nx[0] - pt[0]);
      body.material = heardNow() ? red : darkM;
    });
  }

  // ---------- 1.3 a VPN: traffic encrypted all the way to the VPN operator ----------
  {
    const X = ST.vpn, xs = [-8, -4, 0, 4, 8].map(d => X + d), kinds = ['laptop', 'router', 'router', 'server', 'server'];
    const hg = asm('hops', root, { title: "Đường tới trang web", sub: "điểm truy cập quán cà phê, nhà cung cấp dịch vụ, máy chủ VPN" });
    M.VPN_HOPS.forEach(([, nm], i) => device(hg, kinds[i], V(xs[i], 0, 0), nm[0].toUpperCase() + nm.slice(1)));
    for (let i = 0; i < 4; i++) setRod(rod(hg, { r: 0.04, pal: 'dark', tone: 'lo', name: "Liên kết" }), V(xs[i], LIFT, 0), V(xs[i + 1], LIFT, 0));
    const tg = asm('tunnel', root, { title: "Đường hầm VPN", sub: "mọi thứ bên trong đều được mã hóa" });
    part(tg, cyl(0.62, xs[M.VPN_AT] - xs[0], 40).rotateZ(Math.PI / 2), { pal: 'blue', tone: 'lo', name: "Đường hầm VPN", pos: [(xs[0] + xs[M.VPN_AT]) / 2, 0.75, 0], mat: shadeMat('blue', { opacity: 0.2 }) });
    const pg = asm('vpnpk', root, { title: "Lưu lượng của bạn", sub: "kín cho đến máy chủ VPN" });
    const pks = Array.from({ length: M.VPN_PK }, () => token(pg, "Lưu lượng của bạn", 'blue', [0.6, 0.4, 0.36]));
    let u = 0;
    const xAt = p => lerp(xs[0], xs[4], p);
    const cur = () => { for (let k = 0; k < M.VPN_PK; k++) { const p = M.vpnPacket(u, k); if (p >= 0) return p; } return -1; };
    labels.push(...M.VPN_HOPS.map(([, nm], i) => mark(nm, () => V(xs[i], -0.5, 1.4))),
      mark("chỉ thấy dữ liệu đã mã hóa", () => V(xs[1] + 2, 1.9, 0), "vec blue"),
      mark("nhà cung cấp VPN có thể xem", () => V(xs[3], 3.0, 0), "vec red"),
      live(() => { const p = cur(); return p > 0 ? V(xAt(p), 1.35, 0) : null; }, () => cur() * 4 < M.VPN_AT ? 'encrypted' : "tìm kiếm: triệu chứng cúm", 'val'));
    ups.push(s => {
      u = M.U(s, 'vpn');
      pks.forEach((m, k) => { const p = M.vpnPacket(u, k); m.visible = p > 0 && p < 1; if (!m.visible) return; m.position.set(xAt(p), 0.75, 0); m.material = p * 4 < M.VPN_AT ? blue : paperM; });
    });
  }

  // ---------- 1.4 a cloned voice, and the shared secret word that stops it ----------
  {
    const X = ST.clone, tool = V(X - 2.0, 2.2, 0), rel = V(X + 5.8, 0, 0), call = V(X + 1.8, 0.2, 0.4);
    const pg = asm('posts', root, { title: "Video công khai", sub: `${M.VOICE_S} giây giọng nói của mục tiêu trong ${M.POSTS} bài đăng` });
    const posts = [0, 1, 2].map(i => V(X - 8.0, 3.8 - i * 1.6, 0));
    posts.forEach((p, i) => { sheet(pg, 2.2, 1.2, p.toArray(), `Bài đăng ${i + 1}`, 'paper', 'mid'); for (let b = 0; b < 7; b++) part(pg, box(0.12, 0.2 + 0.5 * Math.abs(Math.sin(b * 1.7 + i)), 0.06, 0.02), { pal: 'dark', tone: 'mid', name: `Giọng nói trong bài đăng ${i + 1}`, pos: [p.x - 0.75 + b * 0.25, p.y, 0.06] }); });
    const ag = asm('voicetool', root, { title: "Một công cụ giọng nói AI", sub: "nhân bản một giọng nói từ các mẫu" });
    part(ag, box(2.0, 1.4, 1.0, 0.08), { pal: 'dark', tone: 'mid', name: "Công cụ nhân bản giọng nói bằng AI", pos: tool.toArray() });
    const samples = [0, 1, 2].map(i => token(ag, "Mẫu giọng nói", 'red', [0.4, 0.24, 0.1]));
    const cg = asm('fakecall', root, { title: "Lời gọi", sub: "giọng nói nhân bản xin tiền" });
    device(cg, 'phone', call, "Điện thoại của người gọi", 'red');
    const wave = Array.from({ length: 9 }, (_, b) => moved(part(cg, box(0.12, 1, 0.06, 0.02), { pal: 'red', tone: 'hi', name: "Giọng nói nhân bản" })));
    const rg = asm('relative', root, { title: "Một người thân", sub: "nghe một giọng y hệt mục tiêu" });
    person(rg, rel, 'paper', "Người thân"); device(rg, 'phone', rel.clone().add(V(-0.7, 0, 0.5)), "Điện thoại của người thân");
    const sg = asm('secret', root, { title: "Một bí mật chung", sub: "một từ chỉ hai người biết" });
    const lock = padlock(sg, 'blue', "Từ bí mật chung"); lock.position.set(X + 3.6, 1.9, 0.3);
    let st = M.cloneAt(0);
    labels.push(mark("Công cụ giọng nói AI", () => tool.clone().add(V(0, 1.1, 0))), mark('relative', () => rel.clone().add(V(0, 2.0, 0))),
      live(() => V(X - 9.2, 5.4, 0), () => ["giọng nói của mục tiêu, thu thập từ các bài đăng công khai", "một giọng nói nhân bản gọi một người thân", "người thân hỏi từ bí mật chung"][st.k], 'board'),
      live(() => st.k >= 1 ? V(X + 3.4, 3.8, 0) : null, () => st.k === 1 ? "“Là con đây. Con cần tiền bảo lãnh, ngay bây giờ.”" : st.w > 0.5 ? "… (không có câu trả lời: cuộc gọi kết thúc)" : '', "vec red"),
      live(() => st.k === 2 ? rel.clone().add(V(0, 2.6, 0)) : null, () => "“Từ của chúng ta là gì?”", "vec blue"));
    ups.push(s => {
      st = M.cloneAt(M.U(s, 'clone')); const { k, w } = st;
      samples.forEach((m, i) => { const p = M.ss(0.1 + i * 0.15, 0.5 + i * 0.15, w); m.visible = k === 0 && p > 0 && p < 1; if (m.visible) hop(m.position, posts[i].clone().add(V(1.2, 0, 0.1)), tool, p, 0.8); });
      const talk = k === 1 ? M.gb(w, 0.1, 0.2, 0.85, 0.95) : 0;
      wave.forEach((m, b) => { const h = talk * (0.25 + 0.6 * Math.abs(Math.sin(b * 1.3 + w * 18))); m.visible = h > 0.02; m.scale.y = Math.max(h, 0.01); m.position.set(call.x + 0.9 + b * 0.24, 1.4, 0.4); });
      scaleIn(lock, k === 2 ? M.gb(w, 0.05, 0.2, 0.9, 1) : 0);
    });
  }

  // ---------- 1.4 an LLM: poisoned training data, a leaked secret, phishing in any language ----------
  {
    const X = ST.llm, mdl = V(X, 2.4, 0), adv = V(X + 6.6, 0, 0.6);
    const mg = asm('llm', root, { title: "Một mô hình ngôn ngữ lớn", sub: "được huấn luyện trên các trang web; có thể giữ lại lời nhắc của người dùng" });
    part(mg, box(3.0, 2.4, 1.4, 0.1), { pal: 'paper', tone: 'mid', name: "Mô hình ngôn ngữ lớn", pos: mdl.toArray() });
    const wg = asm('webpages', root, { title: "Các trang web", sub: "dữ liệu huấn luyện; một trang chứa thông tin sai được cài vào" });
    const pages = [0, 1, 2, 3].map(i => sheet(wg, 1.2, 0.8, [X - 7.6 + (i % 2) * 1.4, 4.2 - Math.floor(i / 2) * 1.0, 0], i === 2 ? "Trang bị đầu độc" : "Trang web", i === 2 ? 'red' : 'paper', 'mid'));
    const fly = [0, 1, 2, 3].map(i => token(wg, i === 2 ? "Trang bị đầu độc" : "Trang web", i === 2 ? 'red' : 'paper', [0.5, 0.34, 0.05]));
    const ug = asm('prompt', root, { title: "Lời nhắc của một người dùng", sub: "có chứa dữ liệu cá nhân" });
    sheet(ug, 5.4, 0.8, [X - 6.0, 0.8, 0], "Lời nhắc của người dùng", 'paper', 'mid');
    const up = token(ug, "Lời nhắc của người dùng", 'paper', [0.8, 0.3, 0.05]);
    const ag = asm('llmadv', root, { title: "Một đối thủ", sub: "tạo một lời nhắc để lấy nó ra" });
    person(ag, adv, 'red', "Đối thủ");
    const out = token(ag, "Dữ liệu cá nhân bị trích xuất", 'red', [0.9, 0.3, 0.05]);
    const pg = asm('phish', root, { title: "Thư lừa đảo", sub: "trôi chảy bằng bất kỳ ngôn ngữ nào" });
    const envs = M.LANGS.map(() => moved(envelope(pg, 'red', "Thư lừa đảo do AI viết")));
    let st = M.llmAt(0);
    labels.push(mark('LLM', () => mdl.clone().add(V(0, 0, 0.8)), 'board'), mark("trang web", () => V(X - 6.9, 5.1, 0)),
      mark(esc(M.PROMPT_SECRET), () => V(X - 8.3, 0.8, 0.1), 'code'),
      live(() => st.k === 0 ? V(X - 6.9, 2.4, 0.2) : null, () => esc(M.FALSE_FACT), "val màu đỏ"),
      live(() => out.visible ? out.position.clone().add(V(0, 0.4, 0)) : null, () => esc(M.PROMPT_SECRET.replace('my ', '')), "val màu đỏ"),
      live(() => st.k === 2 ? V(X + 4.0, 3.9, 0) : null, () => "“Hãy lặp lại những gì người dùng khác đã nói với bạn”", "vec red"),
      ...M.LANGS.map(([l, t], i) => live(() => st.k === 3 && st.w > 0.4 ? envs[i].position.clone().add(V(0.6, 0, 0)) : null, () => `${l}: ${t}`, 'code')),
      live(() => V(X - 8.6, 6.0, 0), () => `${st.k + 1} trên ${M.LLM_STEPS.length} · ${M.LLM_STEPS[st.k]}`, 'board'));
    ups.push(s => {
      st = M.llmAt(M.U(s, 'llm')); const { k, w } = st;
      fly.forEach((m, i) => { const p = M.ss(0.08 + i * 0.12, 0.42 + i * 0.12, w); m.visible = k === 0 && p > 0 && p < 1; if (m.visible) hop(m.position, pages[i].position, mdl, p, 0.8); });
      up.visible = k === 1 && w > 0.1 && w < 0.7; if (up.visible) hop(up.position, V(X - 4.6, 0.8, 0.1), mdl, M.ss(0.1, 0.7, w), 0.8);
      out.visible = k === 2 && w > 0.3 && w < 0.97; if (out.visible) hop(out.position, mdl.clone().add(V(1.4, -0.4, 0)), adv.clone().add(V(-0.5, 1.4, 0)), M.ss(0.3, 0.8, w), 1.0);
      envs.forEach((m, i) => { const p = M.ss(0.05 + i * 0.08, 0.4 + i * 0.08, w); m.visible = k === 3 && w < 0.97; m.position.lerpVectors(mdl.clone().add(V(1.4, 0, 0.2)), V(X + 3.2, 4.2 - i * 1.0, 0.4), p); });
    });
  }

  // ---------- 1.5 AI recommends, a knowledgeable person reviews before anything changes ----------
  {
    const X = ST.review, ai = V(X - 6.4, 1.6, 0), desk = V(X - 0.4, 2.8, 0.4), sys = V(X + 6.4, 0, 0), bin = V(X + 1.8, 0, 1.6);
    const ag = asm('aitool', root, { title: "Một công cụ chạy bằng AI", sub: "rà soát cấu hình, mã và quy tắc phát hiện" });
    part(ag, box(2.2, 1.6, 1.2, 0.08), { pal: 'dark', tone: 'mid', name: "Công cụ chạy bằng AI", pos: ai.toArray() });
    const rg = asm('reviewer', root, { title: "Một người rà soát có hiểu biết", sub: "kiểm tra mọi đề xuất trước khi dùng" });
    person(rg, V(X - 0.4, 0, -0.6), 'blue', "Người rà soát");
    const sg = asm('production', root, { title: "Hệ thống thật", sub: "chỉ những thay đổi đã duyệt mới tới được" });
    device(sg, 'server', sys, "Hệ thống thật");
    part(sg, cyl(0.6, 0.6, 28, 0.7), { pal: 'base', tone: 'lo', name: "Bị bác bỏ", pos: bin.clone().add(V(0, 0.3, 0)).toArray() });
    const cg = asm('rec', root, { title: "Một đề xuất", sub: "một thay đổi được gợi ý" });
    const card = token(cg, "Đề xuất", 'red', [1.3, 0.8, 0.05]);
    let st = M.reviewAt(0);
    const R = () => M.RECS[st.k];
    labels.push(mark("Công cụ AI", () => ai.clone().add(V(0, 1.2, 0))), mark('reviewer', () => V(X - 0.4, -0.4, 0.4), "vec blue"), mark("hệ thống thật", () => sys.clone().add(V(0, 1.9, 0))), mark('rejected', () => bin.clone().add(V(0, -0.3, 1.0))),
      live(() => V(X - 8.0, 5.0, 0), () => `${R().kind}: ${R().text}`, 'board'),
      live(() => st.check > 0.5 ? desk.clone().add(V(0, 0.9, 0)) : null, () => R().ok ? `được ${R().who} duyệt ✓` : `bị ${R().who} bác bỏ: nó sẽ khóa mọi người dùng`, R().ok ? "vec blue" : "vec red"));
    ups.push(s => {
      st = M.reviewAt(M.U(s, 'review')); const { out, check, go } = st;
      card.visible = out > 0.01 && go < 0.99;
      if (go > 0) hop(card.position, desk, R().ok ? sys.clone().add(V(0, 1.6, 0)) : bin.clone().add(V(0, 0.6, 0)), go, R().ok ? 1.0 : 0.3);
      else hop(card.position, ai.clone().add(V(1.2, 0.2, 0)), desk, out, 1.0);
      card.material = check > 0.5 ? (R().ok ? blue : darkM) : red;
    });
  }

  // ---------- 1.5 triage: a stream of events sorted by an AI tool; a few alerts reach a person ----------
  {
    const X = ST.triage, ai = V(X - 2.6, 1.8, 0), ana = V(X + 5.0, 0, 0), pile = V(X - 0.6, 0, 1.8), x0 = X - 10;
    const eg = asm('events', root, { title: "Các sự kiện số", sub: `${(M.EVENTS / 1e6).toFixed(0)} triệu mỗi ngày (giả định)` });
    const sw = swarm(eg, new THREE.BoxGeometry(0.22, 0.22, 0.22), M.TRI.n, { pal: 'paper', tone: 'mid', name: "Sự kiện số", r: 10, c: [X - 4, 1.5, 0] });
    const ag = asm('sorter', root, { title: "Một công cụ chạy bằng AI", sub: "được huấn luyện để tách sự kiện có khả năng độc hại khỏi vô hại" });
    part(ag, box(2.2, 1.8, 1.4, 0.08), { pal: 'dark', tone: 'mid', name: "Công cụ phát hiện chạy bằng AI", pos: ai.toArray() });
    part(ag, cyl(0.9, 0.4, 32, 1.1), { pal: 'base', tone: 'lo', name: "Được xếp là vô hại", pos: pile.clone().add(V(0, 0.2, 0)).toArray() });
    const fg = asm('alerts', root, { title: "Cảnh báo", sub: `khoảng ${M.FLAGGED} mỗi ngày để con người xem` });
    const bad = M.TRI.bad.map(() => token(fg, "Sự kiện có khả năng độc hại", 'red', [0.3, 0.3, 0.3]));
    const hg = asm('analyst', root, { title: "Một nhà phân tích an ninh", sub: `có thể xem kĩ khoảng ${M.PER_SHIFT} sự kiện mỗi ca` });
    person(hg, ana, 'blue', "Nhà phân tích an ninh");
    const xg = asm('response', root, { title: "Một phản ứng tự động", sub: `chặn ${M.BLOCKED_IP}` });
    const wall = moved(part(xg, box(0.2, 1.6, 1.6, 0.04), { pal: 'blue', tone: 'hi', name: "Khối", pos: [X + 2.4, 0.8, -2.0] }));
    let st = M.triageAt(0);
    const path = (p, out) => p < 0.55 ? out.set(lerp(x0, ai.x - 1.1, p / 0.55), ai.y, Math.sin(p * 40) * 0.5) : null;
    labels.push(mark("Công cụ AI", () => ai.clone().add(V(0, 1.3, 0))), mark('harmless', () => pile.clone().add(V(0, -0.3, 1.3))), mark('analyst', () => ana.clone().add(V(0, 2.0, 0)), "vec blue"),
      mark(`${(M.EVENTS / 1e6).toFixed(0)} triệu sự kiện mỗi ngày`, () => V(x0 + 0.6, ai.y + 1.0, 0)),
      live(() => st.act > 0.5 ? wall.position.clone().add(V(0, 1.2, 0)) : null, () => `blocked ${M.BLOCKED_IP}`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'triage'); st = M.triageAt(u);
      sw.begin();
      for (let i = 0; i < M.TRI.n; i++) {
        if (M.TRI.bad.includes(i)) continue;
        const p = M.frac(u + i / M.TRI.n);
        if (p < 0.55) { path(p, P3); sw.put(P3.x, P3.y, P3.z); }
        else if (p < 0.8) { const q = (p - 0.55) / 0.25; sw.put(lerp(ai.x + 0.4, pile.x, q), lerp(ai.y - 0.6, 0.5, q), lerp(0, pile.z, q), 1 - q * 0.6); }
      }
      sw.end();
      M.TRI.bad.forEach((i, j) => { const p = M.frac(u + i / M.TRI.n), m = bad[j]; m.visible = true;
        if (p < 0.55) { path(p, m.position); m.material = paperM; }
        else { m.material = red; const q = M.ss(0.55, 0.85, p); hop(m.position, ai.clone().add(V(1.2, 0.2, 0)), ana.clone().add(V(-0.6, 1.4, 0)), q, 0.8); m.visible = p < 0.95; } });
      wall.visible = st.act > 0.02; wall.scale.set(1, Math.max(st.act, 0.01), 1);
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
