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
  const sh = moved(part(g, new THREE.TorusGeometry(0.19 * s, 0.05 * s, 10, 24, Math.PI), { pal: 'dark', tone: 'hi', name: `${name}：鎖梁` }));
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
    const tg = asm('target', root, { title: "目標", sub: "一個人，一台筆電" });
    device(tg, 'laptop', tgt, "目標的筆電"); person(tg, tgt.clone().add(V(0, 0, 1.3)), 'paper', "目標");
    const ag = asm('adversary', root, { title: "攻擊者", sub: "依序嘗試每一條途徑" });
    person(ag, adv, 'red', "敵對者"); device(ag, 'laptop', adv.clone().add(V(0.9, 0, 0.5)), "攻擊者的筆電", 'dark');
    const mg = asm('msg', root, { title: "社交工程", sub: "一則為了讓目標採取行動而設計的訊息" });
    const env = envelope(mg, 'red', "網路釣魚訊息"); moved(env);
    const lg = asm('login', root, { title: "薄弱的身分驗證", sub: "對密碼的猜測" });
    const srv = V(X + 0.2, 0, -4.2);
    device(lg, 'server', srv, "線上服務");
    const lock = padlock(lg, 'blue', "帳號登入"); lock.position.copy(srv).add(V(0, 1.9, 0.2));
    const guesses = Array.from({ length: 5 }, (_, i) => token(lg, `第 ${i + 1} 次猜測`, 'red', [0.26, 0.2, 0.2]));
    const wg = asm('wifi', root, { title: "公共 Wi-Fi", sub: "真網路旁邊的一個假網路" });
    const real = V(X + 5.4, 0, -1.8), twin = V(X + 5.0, 0, 2.6);
    ap(wg, real, 'blue', "咖啡館的存取點"); ap(wg, twin, 'red', "邪惡雙子存取點");
    const waves = [real, twin].map((p, j) => [0, 1].map(() => ring(wg, j ? 'red' : 'blue', "Wi-Fi 訊號")));
    const pks = [0, 1, 2].map(() => token(wg, "目標的資料", 'paper', [0.3, 0.22, 0.22]));
    let st = M.openAt(0);
    labels.push(mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"), mark('target', () => tgt.clone().add(V(0, 2.2, 1.3))),
      live(() => V(X - 7.4, 5.4, -3), () => `${st.k + 1} / 3 · ${M.AVENUES[st.k][2]}：${M.AVENUES[st.k][1]}`, 'board'),
      live(() => st.k === 1 ? lock.position.clone().add(V(0, 0.9, 0)) : null, () => st.w > 0.8 ? "猜中了：解鎖" : 'login', "vec red"),
      live(() => st.k === 2 ? twin.clone().add(V(0, -0.2, 1.1)) : null, () => "「Harbor Books WiFi」", "vec red"),
      live(() => st.k === 2 ? real.clone().add(V(0, -0.2, 1.1)) : null, () => "「Harbor Books Wi-Fi」", "vec blue"),
      live(() => st.k === 0 && st.w > 0.5 ? tgt.clone().add(V(0, 1.6, 0)) : null, () => "要點擊連結嗎？", "vec red"));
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
    const ag = asm('seadv', root, { title: "攻擊者", sub: "使用的是心理手段，而非技術手段" });
    person(ag, adv, 'red', "敵對者");
    const vg = asm('victim', root, { title: "目標", sub: "被要求採取行動的人" });
    person(vg, vic, 'paper', "目標"); device(vg, 'laptop', lap, "目標的筆電");
    const cg = asm('channels', root, { title: "管道", sub: "電子郵件、簡訊、社群媒體；或當面" });
    const cpos = [4.4, 2.8, 1.2].map(y => V(X - 0.4, y, 0));
    const e = envelope(cg, 'paper', "電子郵件"); e.position.copy(cpos[0]); e.scale.setScalar(1.2);
    const ph = part(cg, box(0.5, 0.9, 0.08, 0.05), { pal: 'paper', tone: 'mid', name: "簡訊", pos: cpos[1].toArray() });
    const so = sheet(cg, 0.9, 1.0, cpos[2].toArray(), "社群媒體訊息", 'paper', 'mid');
    part(cg, new THREE.SphereGeometry(0.13, 16, 10), { pal: 'dark', tone: 'mid', name: "社群媒體訊息", pos: [cpos[2].x - 0.22, cpos[2].y + 0.24, 0.08] });
    const xg = asm('action', root, { title: "期望的行動", sub: "洩漏、下載或點擊" });
    const msg = token(xg, "攻擊者的訊息", 'red', [0.42, 0.28, 0.1]);
    const info = token(xg, "敏感資訊", 'paper', [0.5, 0.34, 0.06]);
    const file = token(xg, "惡意檔案", 'red', [0.36, 0.46, 0.3]);
    const page = token(xg, "一個假的登入頁面", 'red', [1.1, 0.8, 0.05]);
    let st = M.seAt(0);
    labels.push(mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"), mark('target', () => vic.clone().add(V(0, 2.0, 0))),
      ...M.CHANNELS.map(([, nm], i) => mark(nm, () => cpos[i].clone().add(V(0.8, 0, 0.1)), 'board')),
      live(() => V(X - 7, 5.8, 0), () => `透過 ${M.CHANNELS[st.k][1]}：${M.ACTIONS[st.k]}`, 'board'),
      live(() => info.visible ? info.position.clone().add(V(0, 0.45, 0)) : null, () => "生日、寵物的名字", 'val'),
      live(() => file.visible ? file.position.clone().add(V(0, 0.5, 0)) : null, () => M.MALWARE, "val 紅色"),
      live(() => page.visible ? page.position.clone().add(V(0, 0.6, 0)) : null, () => "假的登入頁面", "val 紅色"));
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
    const eg = asm('email', root, { title: "一封網路釣魚郵件", sub: "假設：PaperTrail 是虛構的" });
    sheet(eg, 11.8, 5.0, [X - 0.5, 2.6, -0.05], "網路釣魚郵件");
    const bar = moved(part(eg, box(0.12, 0.34, 0.1, 0.03), { pal: 'red', tone: 'hi', name: "線索" }));
    const tg = asm('cuetags', root, { title: "線索", sub: "緊迫感、恐嚇、仿冒的寄件者與連結" });
    const tags = M.CUES.map((c, i) => moved(part(tg, box(3.9, 0.5, 0.12, 0.04), { pal: 'paper', tone: 'mid', name: `線索：${c.kind}`, pos: [X + 7.4, 3.9 - i * 0.8, 0] })));
    const kg = asm('clock', root, { title: "截止日", sub: `${M.DEADLINE_H} 小時：沒有時間檢查` });
    const cc = V(X + 7.2, 0.2, 0);
    part(kg, cyl(0.62, 0.1, 40).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "期限倒數時鐘", pos: cc.toArray() });
    const hand = rod(kg, { r: 0.04, pal: 'red', tone: 'hi', name: "剩餘時間" });
    let st = M.cuesAt(0);
    const litLine = i => M.CUES[st.k].lines.includes(i);
    labels.push(...textLines(M.EMAIL, [x0, top], { lh: 0.44, lit: litLine }),
      ...M.CUES.map((c, i) => live(() => tags[i].position.clone().add(V(0, 0, 0.12)), () => c.kind === 'sender' ? "仿冒的寄件者" : c.kind === 'link' ? "仿冒的連結" : c.kind, i === st.k ? "val 紅色" : 'val grey')),
      live(() => V(x0, -0.3, 0), () => M.CUES[st.k].what, 'board'),
      mark("行動的時間", () => cc.clone().add(V(0, -0.95, 0.1))));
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
    const vg = asm('victim2', root, { title: "受害者", sub: "交出攻擊者所要求的東西" });
    person(vg, vic, 'paper', "受害者"); device(vg, 'laptop', lap, "受害者的筆電");
    const ag = asm('adv2', root, { title: "攻擊者", sub: "以受害者的身分使用" });
    person(ag, adv, 'red', "敵對者");
    const cg = asm('account', root, { title: "受害者的帳號", sub: "被攻擊者打開" });
    sheet(cg, 4.6, 1.6, acct.clone().add(V(0.5, 0, 0)).toArray(), "受害者的帳號", 'paper', 'mid');
    const lock = padlock(cg, 'blue', "帳號鎖"); lock.position.copy(acct).add(V(-2.3, 0, 0.1));
    const ig = asm('handed', root, { title: "交出了什麼", sub: "資訊、驗證碼，或是一次下載" });
    const cards = M.INFO.map(([k]) => token(ig, `個人資訊：${k}`, 'paper', [0.9, 0.36, 0.05]));
    const otp = token(ig, "一次性密碼", 'paper', [1.0, 0.4, 0.05]);
    const exe = token(ig, "惡意軟體", 'red', [0.4, 0.5, 0.3]);
    const loot = M.STOLEN.map(n => token(ig, `Stolen: ${n}`, 'red', [0.8, 0.3, 0.05]));
    let st = M.impactAt(0);
    labels.push(mark('victim', () => vic.clone().add(V(0, 2.0, 0))), mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"),
      live(() => V(X - 7, 4.8, 0), () => `${st.k + 1} / 3 · ${M.IMPACTS[st.k]}`, 'board'),
      ...M.INFO.map(([k, v], i) => live(() => cards[i].visible ? cards[i].position.clone().add(V(0, 0.4, 0)) : null, () => `${k}: ${v}`, 'val')),
      live(() => otp.visible ? otp.position.clone().add(V(0, 0.42, 0)) : null, () => `code ${M.OTP}`, 'val'),
      live(() => exe.visible ? exe.position.clone().add(V(0, 0.5, 0)) : null, () => M.MALWARE, "val 紅色"),
      ...M.STOLEN.map((n, i) => live(() => loot[i].visible ? loot[i].position.clone().add(V(0, 0.36, 0)) : null, () => n, "val 紅色")),
      live(() => acct.clone().add(V(-1.4, 0.3, 0.1)), () => st.k === 0 ? `${M.CHALLENGE.q}` : st.k === 1 ? "請輸入我們傳送的驗證碼" : "工作階段：已登入", 'code'),
      live(() => acct.clone().add(V(-1.4, -0.3, 0.1)), () => st.k === 0 ? (st.w > 0.6 ? `<span class="r">${M.CHALLENGE.a} ✓</span>` : '…') : st.k === 1 ? (st.w > 0.6 ? `<span class="r">${M.OTP} ✓</span>` : '…') : (st.w > 0.7 ? "<span class=\"r\">已複製</span>" : '…'), 'code'));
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
    const lg = asm('logbook', root, { title: "帳號活動", sub: "帳號的每一次登入（假設）" });
    sheet(lg, 11.6, (M.LOG.length + 1) * lh + 0.6, [x0 + 5.5, top - (M.LOG.length) * lh / 2, -0.05], "登入日誌");
    const B = graphBoard(root, { at: [X + 1.6, 0.2, 0], x: [0, 24], y: [0, 10], unit: [0.25, 0.36], grid: [3, 1], ticks: [6, 2] });
    const dg = asm('burst', root, { title: "那一波嘗試", sub: `來自一台陌生裝置，${M.BURST_S} 秒內 ${M.ATTACK.fails} 次登入失敗` });
    const kg = asm('known', root, { title: "擁有者的登入", sub: "晚上與週末，一台已知的筆電" });
    let stack = 0;
    const dots = M.LOG.map(e => {
      const att = e.ip === M.ATTACK.ip, d = moved(dot(att ? dg : kg, { r: att ? 0.12 : 0.14, pal: att ? 'red' : 'blue', name: `${e.day} ${e.ok ? 'success' : 'failed'} 來自 ${e.ip}` }));
      putAt(B, d, M.hourOf(e), att ? ++stack : 1, 0.08); return d;
    });
    let st = M.logAt(0);
    labels.push(...textLines([M.LOG_HEAD, ...M.LOG.map(M.logLine)], [x0, top], { lh, lit: i => i > 0 && i === st.n, hide: i => i > 0 && i > st.n }),
      ...B.tickLabels({ xName: 'hour', yName: 'logins', skipY: [10] }),
      live(() => st.n > 2 + M.ATTACK.fails ? B.P(M.hourOf(M.LOG[2]), stack + 0.6).add(V(0.25, 0, 0)) : null, () => `${M.BURST_S} 秒內失敗 ${M.ATTACK.fails} 次，接著成功登入`, "vec red"),
      live(() => st.n > 1 ? B.P(16, 2.6) : null, () => "已知的筆電", "vec blue"));
    ups.push(s => {
      st = M.logAt(M.U(s, 'log'));
      dots.forEach((d, i) => scaleIn(d, (i < st.n ? 1 : 0) * st.fade));
    });
  }

  // ---------- 1.2 a dictionary from personal information, submitted by an automated tool ----------
  {
    const X = ST.dict, ix = X - 8.4, lock0 = V(X + 6.4, 1.8, 0), tool = V(X + 3.0, 1.0, 0);
    const ig = asm('personal', root, { title: "攻擊者知道什麼", sub: "蒐集到的目標資訊" });
    const facts = [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]];
    facts.forEach((_, i) => sheet(ig, 3.0, 0.6, [ix, 3.6 - i * 0.9, 0], `Known: ${facts[i][0]}`, 'paper', 'mid'));
    const pg = asm('pattern', root, { title: "常見的模式", sub: "一個單字、一個兩位數的數字、結尾的一個符號" });
    const slots = [[2.0, 'word'], [1.5, "兩位數字"], [1.2, 'symbol']];
    let sx = X - 5.6; const slotX = slots.map(([w]) => { const c = sx + w / 2; sx += w + 0.12; return c; });
    slots.forEach(([w, nm], i) => part(pg, box(w, 0.6, 0.12, 0.04), { pal: 'red', tone: 'mid', name: `模式：${nm}`, pos: [slotX[i], 4.5, 0] }));
    const dg = asm('dictionary', root, { title: "字典", sub: `根據目標的生活建成的 ${M.DICT.length} 個候選密碼` });
    sheet(dg, 6.0, 3.0, [X - 1.6, 1.6, -0.05], "猜測字典");
    const tg = asm('tool', root, { title: "自動化工具", sub: "一個接一個送出猜測" });
    part(tg, box(1.6, 1.0, 1.0, 0.06), { pal: 'dark', tone: 'mid', name: "自動化工具", pos: tool.toArray() });
    const lg = asm('tlogin', root, { title: "登入頁面", sub: "目標的帳號" });
    const lock = padlock(lg, 'blue', "帳號登入", 1.3); lock.position.copy(lock0);
    const g = token(tg, "猜測", 'red', [0.5, 0.26, 0.2]);
    let st = M.dictAt(0);
    const col = i => [X - 4.1 + (i >= 6 ? 3.0 : 0), 2.75 - (i % 6) * 0.42];
    labels.push(...facts.map(([k, v], i) => mark(`${k}: ${v}`, () => V(ix, 3.6 - i * 0.9, 0.1), 'val')),
      ...slots.map(([, nm], i) => mark(nm, () => V(slotX[i], 5.1, 0), 'mark')),
      ...M.DICT.map((w, i) => ({ cls: 'code', html: esc(w), at: () => st.build * M.DICT.length > i ? V(...col(i), 0.06) : null, text: () => i === st.guess ? `<span class="now">${esc(w)}</span>` : i < st.guess || (st.open && i === M.HIT) ? (i === M.HIT ? `<span class="r">${esc(w)} ✓</span>` : `<span class="c">${esc(w)} ✕</span>`) : esc(w) })),
      mark("自動化工具", () => tool.clone().add(V(0, -0.9, 0.6))),
      live(() => lock0.clone().add(V(0, 1.1, 0)), () => st.open ? `已登入：${M.SECRET}` : st.guess >= 0 ? `第 ${st.guess + 1} 次嘗試：${M.DICT[st.guess]}` : 'password?', "vec red"));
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
    const bars = M.KINDS.map((k, i) => { const g = asm(keys[i], root, { title: k.name, sub: k.how.replace(/<[^>]+>/g, '') }); return moved(part(g, new THREE.BoxGeometry(1, 1, 1), { pal: i ? 'blue' : 'red', tone: 'mid', name: `可能的密碼數：${k.name}` })); });
    let st = M.strengthAt(0);
    const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
    const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
    labels.push(...B.tickLabels({ xName: '', yName: "數量的 log<sub>10</sub>", xTicks: false }),
      ...M.KINDS.map((k, i) => mark(k.name, () => B.P(i + 0.5, 0).add(V(0, -0.45, 0.1)))),
      ...M.KINDS.map((k, i) => live(() => st.grow[i] > 0.95 ? B.P(i + 0.5, M.log10(k.count)).add(V(0, 0.45, 0.2)) : null, () => sci(k.count), i ? 'val blue' : "val 紅色")),
      ...M.KINDS.map((k, i) => live(() => st.grow[i] > 0.95 ? B.P(i + 0.5, M.log10(k.count)).add(V(0, 0.95, 0.2)) : null, () => `about ${time(M.avgSeconds(k))}`, 'mark')));
    ups.push(s => {
      st = M.strengthAt(M.U(s, 'strength'));
      bars.forEach((m, i) => { const h = M.log10(M.KINDS[i].count) * 0.16 * st.grow[i]; m.visible = h > 0.01; m.scale.set(1.4, Math.max(h, 0.001), 0.5); m.position.copy(B.P(i + 0.5, 0, 0.3)).add(V(0, h / 2, 0)); });
    });
  }

  // ---------- 1.2 / 1.4 multifactor authentication ----------
  {
    const X = ST.mfa, pc = V(X, 2.6, 0), phone0 = V(X + 4.2, 0, 0.6);
    const fg = asm('form', root, { title: "登入頁面", sub: "密碼，再加一次性驗證碼" });
    sheet(fg, 4.6, 3.4, pc.toArray(), "登入表單", 'paper', 'mid');
    const fields = [0.6, -0.4].map((dy, i) => part(fg, box(3.4, 0.5, 0.08, 0.03), { pal: 'base', tone: 'lo', name: i ? "一次性驗證碼" : "密碼", pos: [pc.x, pc.y + dy, 0.05] }));
    const fill = [0, 1].map(i => moved(part(fg, new THREE.BoxGeometry(1, 0.07, 0.1), { pal: 'red', tone: 'mid', name: i ? "已輸入驗證碼" : "已輸入密碼" })));
    const lamp = moved(part(fg, new THREE.SphereGeometry(0.22, 20, 14), { pal: 'dark', tone: 'hi', name: "結果", pos: [pc.x + 1.8, pc.y - 1.25, 0.1] }));
    const ag = asm('mfaadv', root, { title: "一個敵對者", sub: "有被盜的密碼，但沒有手機" });
    const adv = person(ag, V(X - 4.6, 0, 0.4), 'red', "敵對者");
    const ug = asm('owner', root, { title: "帳號的擁有者", sub: "有密碼，也有手機" });
    const own = person(ug, V(X - 4.6, 0, 0.4), 'blue', "擁有者");
    const pg = asm('factor', root, { title: "第二個因素", sub: "傳到擁有者手機的一次性驗證碼" });
    device(pg, 'phone', phone0, "擁有者的手機", 'blue');
    const code = token(pg, "一次性驗證碼", 'blue', [0.8, 0.3, 0.05]);
    let st = M.mfaAt(0);
    labels.push(mark('password', () => V(pc.x - 1.7, pc.y + 1.05, 0.1), 'code'), mark("一次性驗證碼", () => V(pc.x - 1.7, pc.y + 0.05, 0.1), 'code'),
      live(() => V(pc.x - 1.6, pc.y + 0.6, 0.2), () => st.pw > 0.95 ? `•••••••${st.ok1 > 0.5 ? '  ✓' : ''}` : '', 'code'),
      live(() => V(pc.x - 1.6, pc.y - 0.4, 0.2), () => st.side ? (st.code > 0.95 ? `${M.MFA_CODE}  ✓` : '') : st.ask > 0.5 ? "<span class=\"r\">沒有驗證碼</span>" : '', 'code'),
      live(() => V(pc.x - 2.2, pc.y - 2.2, 0.1), () => st.end < 0.5 ? (st.side ? "擁有者登入" : "攻擊者嘗試被盜的密碼") : st.side ? "已登入：密碼與驗證碼" : "被拒絕：光有密碼是不夠的", 'board'),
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
    const sg = asm('system', root, { title: "一個系統", sub: `${M.KNOWN_VULNS} 個已知漏洞，以及一個沒有人記載過的漏洞` });
    part(sg, box(3.0, 4.6, 0.8, 0.05), { pal: 'paper', tone: 'mid', name: "系統", pos: sys.toArray() });
    const slotsY = [1.1, 0.1, -0.9].map(d => sys.y + d);
    slotsY.forEach((y, i) => part(sg, box(1.6, 0.26, 0.1, 0.03), { pal: 'dark', tone: 'mid', name: `已知漏洞 ${i + 1}`, pos: [sys.x, y, 0.42] }));
    const zg = asm('zeroday', root, { title: "一個零時差漏洞", sub: "一個未公開記載的漏洞" });
    const zd = moved(part(zg, box(1.0, 0.26, 0.1, 0.03), { pal: 'red', tone: 'hi', name: "零時差漏洞", pos: [sys.x + 0.3, sys.y + 1.9, 0.42] }));
    const lg = asm('lowskill', root, { title: "一名低技能攻擊者", sub: "購買他人製作的工具；利用已知漏洞" });
    person(lg, lo, 'dark', "低技能攻擊者");
    part(lg, box(1.4, 1.0, 0.9, 0.05), { pal: 'base', tone: 'lo', name: "惡意工具的線上市場", pos: shop.clone().add(V(0, 0.5, 0)).toArray() });
    const bought = token(lg, "一個現成的工具", 'dark', [0.46, 0.3, 0.3]);
    const hg = asm('highskill', root, { title: "一名高技能攻擊者", sub: "自行打造或修改工具；發現零時差漏洞" });
    person(hg, hi, 'red', "高技能攻擊者");
    const parts3 = [0, 1, 2].map(i => token(hg, "正在打造的工具", 'red', [0.22, 0.22, 0.22]));
    const shots = [token(lg, "對已知漏洞的利用", 'dark', [0.3, 0.2, 0.2]), token(hg, "利用零時差漏洞的新工具", 'red', [0.3, 0.2, 0.2])];
    let st = M.advAt(0);
    labels.push(mark('low-skilled', () => lo.clone().add(V(0, 2.0, 0))), mark('high-skilled', () => hi.clone().add(V(0, 2.0, 0)), "vec red"),
      mark("出售中的工具", () => shop.clone().add(V(0, 1.4, 0.5))),
      ...slotsY.map((y, i) => mark(`known ${i + 1}`, () => V(sys.x + 1.9, y, 0.4), 'val grey')),
      live(() => st.side && st.shot > 0.9 || zdOn() ? V(sys.x + 1.9, sys.y + 1.9, 0.4) : null, () => "零時差漏洞", "val 紅色"),
      live(() => V(X - 8.6, 4.6, 0), () => `${st.side ? "高技能：自行製作或修改工具" : "低技能：在網路上買來的工具"} · 動機：${M.MOTIVES[st.motive]}`, 'board'));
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
    const lg = asm('twinlaptop', root, { title: "顧客的筆電", sub: "加入它看到的那個名稱" });
    device(lg, 'laptop', lap, "顧客的筆電");
    const rg = asm('realap', root, { title: "咖啡館的存取點", sub: `“${M.SSID.real}”` });
    ap(rg, real, 'blue', "咖啡館的存取點");
    const tg = asm('eviltwin', root, { title: "邪惡雙子", sub: `攻擊者的存取點「${M.SSID.twin}」` });
    ap(tg, twin, 'red', "邪惡雙子存取點"); person(tg, eve, 'red', "敵對者");
    const ng = asm('internet', root, { title: "網際網路", sub: "流量原本要去的地方" });
    device(ng, 'router', net, "連往網際網路的路由器");
    setRod(rod(ng, { r: 0.04, pal: 'dark', tone: 'lo', name: "咖啡館的線路" }), real.clone().setY(LIFT), net.clone().setY(LIFT));
    setRod(rod(tg, { r: 0.04, pal: 'red', tone: 'mid', name: "雙子自己的線路" }), twin.clone().setY(LIFT), net.clone().setY(LIFT));
    const waves = [real, twin].map((p, j) => [0, 1].map(() => ring(j ? tg : rg, j ? 'red' : 'blue', "Wi-Fi 訊號")));
    const pg = asm('traffic', root, { title: "流量", sub: "HTTPS 保持密封；未加密的 DNS 查詢可被讀取" });
    const pks = Array.from({ length: M.TWIN_PK }, (_, k) => { const m = token(pg, M.isHttps(k) ? "HTTPS 封包（已加密）" : "DNS 查詢（未加密）", M.isHttps(k) ? 'blue' : 'paper', [0.56, 0.38, 0.34]); return m; });
    const seals = pks.map((m, k) => { if (!M.isHttps(k)) return null; const l = padlock(m, 'blue', "加密", 0.4); l.position.set(0, 0.3, 0); return l; });
    let u = 0, st = M.twinAt(0);
    const at = (p, out) => p < 0.45 ? hop(out, lap.clone().add(V(0, 0.6, 0)), twin.clone().add(V(0, 0.7, 0)), p / 0.45, 0.8) : p < 0.6 ? out.copy(twin).add(V(0, 0.7 + Math.sin(Math.PI * (p - 0.45) / 0.15) * 0.8, 0)) : hop(out, twin.clone().add(V(0, 0.7, 0)), net.clone().add(V(0, 0.7, 0)), (p - 0.6) / 0.4, 0.8);
    const cur = () => { for (let k = 0; k < M.TWIN_PK; k++) { const p = M.twinPacket(u, k); if (p >= 0) return [k, p]; } return null; };
    labels.push(live(() => twin.clone().add(V(-0.4, 0, 1.6)), () => `“${M.SSID.twin}”`, "vec red"), live(() => real.clone().add(V(0, 1.7, 0)), () => `“${M.SSID.real}”`, "vec blue"),
      mark('adversary', () => eve.clone().add(V(1.9, 1.0, 0)), "vec red"), mark("網際網路層", () => net.clone().add(V(0, 1.2, 0))),
      ...["Wi-Fi 網路", ...M.NEARBY].map((n, i) => ({ cls: 'code', html: esc(n), at: () => lap.clone().add(V(-1.2, 3.4 - i * 0.42, -1.0)), text: () => i === 1 && st.join > 0.5 ? `<span class="now">${esc(n)}  已連線</span>` : i === 0 ? `<span class="c">${esc(n)}</span>` : esc(n) })),
      live(() => { const c = cur(); return c && c[1] > 0.4 && c[1] < 0.65 ? at(c[1], V()).add(V(0, 0.75, 0)) : null; }, () => { const c = cur(); return c && M.isHttps(c[0]) ? "HTTPS：密封，無法讀取" : `已讀取：對 ${M.DNSQ} 的 DNS 查詢`; }, "vec red"));
    ups.push(s => {
      u = M.U(s, 'twin'); st = M.twinAt(u);
      waves.forEach((ws, j) => ws.forEach((m, i) => { const f = M.frac(u * 4 + i / 2); m.grow(0.4 + 1.6 * f, 0.5 * (1 - f)); m.position.copy(j ? twin : real).setY(0.3); }));
      pks.forEach((m, k) => { const p = M.twinPacket(u, k); m.visible = p >= 0 && st.join > 0.9; if (m.visible) at(p, m.position); });
    });
  }

  // ---------- 1.3 jamming (left) and war driving (right) ----------
  {
    const X = ST.jam, a0 = V(X - 6.4, 0, 0.4), jm = V(X - 6.4, 0, -3.2), phones = [V(X - 9.0, 0, 2.0), V(X - 3.8, 0, 2.2)];
    const ag = asm('jamnet', root, { title: "一個無線網路", sub: "一個存取點與它的使用者" });
    ap(ag, a0, 'blue', "存取點"); phones.forEach((p, i) => device(ag, 'phone', p, `使用者 ${i + 1} 的手機`));
    const jg = asm('jammer', root, { title: "一台干擾器", sub: "在相同頻率範圍的強訊號" });
    part(jg, box(1.0, 0.6, 0.7, 0.05), { pal: 'red', tone: 'hi', name: "干擾器", pos: jm.clone().add(V(0, 0.3, 0)).toArray() });
    part(jg, cyl(0.04, 1.2, 10), { pal: 'ink', tone: 'mid', name: "干擾器", pos: jm.clone().add(V(0, 1.2, 0)).toArray() });
    const jr = Array.from({ length: M.JAM.rings }, () => ring(jg, 'red', "干擾訊號"));
    const pk = phones.map((_, i) => token(ag, "正常流量", 'blue', [0.3, 0.22, 0.22]));
    // war driving: a building, its access point, the signal's reach, a car on a lap
    const C = V(X + 6.6, 0, 0), Bd = M.BUILD;
    const W = (x, y, h = 0) => V(C.x + x, h, C.z - y);
    const bg = asm('building', root, { title: "目標的建築", sub: "它的 Wi-Fi 延伸到牆外" });
    [[0, Bd.d / 2, Bd.w, 0.12], [0, -Bd.d / 2, Bd.w, 0.12], [Bd.w / 2, 0, 0.12, Bd.d], [-Bd.w / 2, 0, 0.12, Bd.d]].forEach(([x, y, w, d]) => part(bg, box(w, 0.7, d, 0.03), { pal: 'paper', tone: 'mid', name: "建築外牆", pos: W(x, y, 0.35).toArray() }));
    ap(bg, W(...Bd.ap), 'blue', "員工存取點");
    part(bg, cyl(Bd.reach, 0.03, 72), { pal: 'blue', tone: 'faint', name: "訊號涵蓋的範圍", pos: W(...Bd.ap, 0.02).toArray(), mat: shadeMat('blue', { opacity: 0.16 }) });
    const cg = asm('wardriver', root, { title: "一名尋網駕駛者", sub: "開車繞行時監聽信標" });
    const car = new THREE.Group(); cg.add(car); moved(car);
    const body = part(car, box(1.1, 0.4, 0.62, 0.08), { pal: 'dark', tone: 'mid', name: "尋網駕駛者的車", pos: [0, 0.32, 0] });
    part(car, box(0.6, 0.3, 0.56, 0.06), { pal: 'dark', tone: 'mid', name: "尋網駕駛者的車", pos: [-0.08, 0.66, 0] });
    let u = 0, j = M.jamAt(0), pt = [0, 0];
    labels.push(mark("存取點", () => a0.clone().add(V(0, 1.4, 0)), "vec blue"), mark('jammer', () => jm.clone().add(V(0, 2.0, 0)), "vec red"),
      live(() => V(X - 10.4, 4.2, -3), () => j.jam > 0.5 ? "干擾：沒有任何正常流量能通過（DoS）" : "存取點與使用者之間的流量", 'board'),
      live(() => V(X + 2.0, 4.2, -3), () => heardNow() ? `聽到信標：「${M.BEACON.ssid}」，${M.BEACON.security}` : "尋網駕駛：監聽信標", 'board'),
      live(() => heardNow() ? car.position.clone().add(V(0, 1.3, 0)) : null, () => M.outside(pt) ? "在牆外聽到" : 'heard', "vec red"));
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
    const hg = asm('hops', root, { title: "通往網站的路徑", sub: "咖啡館存取點、服務供應商、VPN 伺服器" });
    M.VPN_HOPS.forEach(([, nm], i) => device(hg, kinds[i], V(xs[i], 0, 0), nm[0].toUpperCase() + nm.slice(1)));
    for (let i = 0; i < 4; i++) setRod(rod(hg, { r: 0.04, pal: 'dark', tone: 'lo', name: "連結" }), V(xs[i], LIFT, 0), V(xs[i + 1], LIFT, 0));
    const tg = asm('tunnel', root, { title: "VPN 通道", sub: "通道內的一切都經過加密" });
    part(tg, cyl(0.62, xs[M.VPN_AT] - xs[0], 40).rotateZ(Math.PI / 2), { pal: 'blue', tone: 'lo', name: "VPN 通道", pos: [(xs[0] + xs[M.VPN_AT]) / 2, 0.75, 0], mat: shadeMat('blue', { opacity: 0.2 }) });
    const pg = asm('vpnpk', root, { title: "你的流量", sub: "到 VPN 伺服器之前都是密封的" });
    const pks = Array.from({ length: M.VPN_PK }, () => token(pg, "你的流量", 'blue', [0.6, 0.4, 0.36]));
    let u = 0;
    const xAt = p => lerp(xs[0], xs[4], p);
    const cur = () => { for (let k = 0; k < M.VPN_PK; k++) { const p = M.vpnPacket(u, k); if (p >= 0) return p; } return -1; };
    labels.push(...M.VPN_HOPS.map(([, nm], i) => mark(nm, () => V(xs[i], -0.5, 1.4))),
      mark("只看得到加密過的資料", () => V(xs[1] + 2, 1.9, 0), "vec blue"),
      mark("VPN 供應商看得到", () => V(xs[3], 3.0, 0), "vec red"),
      live(() => { const p = cur(); return p > 0 ? V(xAt(p), 1.35, 0) : null; }, () => cur() * 4 < M.VPN_AT ? 'encrypted' : "搜尋：流感症狀", 'val'));
    ups.push(s => {
      u = M.U(s, 'vpn');
      pks.forEach((m, k) => { const p = M.vpnPacket(u, k); m.visible = p > 0 && p < 1; if (!m.visible) return; m.position.set(xAt(p), 0.75, 0); m.material = p * 4 < M.VPN_AT ? blue : paperM; });
    });
  }

  // ---------- 1.4 a cloned voice, and the shared secret word that stops it ----------
  {
    const X = ST.clone, tool = V(X - 2.0, 2.2, 0), rel = V(X + 5.8, 0, 0), call = V(X + 1.8, 0.2, 0.4);
    const pg = asm('posts', root, { title: "公開影片", sub: `目標的 ${M.VOICE_S} 秒聲音，分布在 ${M.POSTS} 則貼文` });
    const posts = [0, 1, 2].map(i => V(X - 8.0, 3.8 - i * 1.6, 0));
    posts.forEach((p, i) => { sheet(pg, 2.2, 1.2, p.toArray(), `貼文 ${i + 1}`, 'paper', 'mid'); for (let b = 0; b < 7; b++) part(pg, box(0.12, 0.2 + 0.5 * Math.abs(Math.sin(b * 1.7 + i)), 0.06, 0.02), { pal: 'dark', tone: 'mid', name: `貼文 ${i + 1} 中的聲音`, pos: [p.x - 0.75 + b * 0.25, p.y, 0.06] }); });
    const ag = asm('voicetool', root, { title: "一個 AI 語音工具", sub: "根據樣本複製聲音" });
    part(ag, box(2.0, 1.4, 1.0, 0.08), { pal: 'dark', tone: 'mid', name: "AI 語音複製工具", pos: tool.toArray() });
    const samples = [0, 1, 2].map(i => token(ag, "聲音樣本", 'red', [0.4, 0.24, 0.1]));
    const cg = asm('fakecall', root, { title: "呼叫", sub: "複製的聲音要錢" });
    device(cg, 'phone', call, "來電者的手機", 'red');
    const wave = Array.from({ length: 9 }, (_, b) => moved(part(cg, box(0.12, 1, 0.06, 0.02), { pal: 'red', tone: 'hi', name: "複製的聲音" })));
    const rg = asm('relative', root, { title: "一位親戚", sub: "聽到一個和目標一模一樣的聲音" });
    person(rg, rel, 'paper', "親戚"); device(rg, 'phone', rel.clone().add(V(-0.7, 0, 0.5)), "親戚的手機");
    const sg = asm('secret', root, { title: "一個共用暗號", sub: "只有兩人知道的一個字" });
    const lock = padlock(sg, 'blue', "共用暗號"); lock.position.set(X + 3.6, 1.9, 0.3);
    let st = M.cloneAt(0);
    labels.push(mark("AI 語音工具", () => tool.clone().add(V(0, 1.1, 0))), mark('relative', () => rel.clone().add(V(0, 2.0, 0))),
      live(() => V(X - 9.2, 5.4, 0), () => ["從公開貼文蒐集來的目標聲音", "複製的聲音打電話給一位親戚", "親戚要求說出共用暗號"][st.k], 'board'),
      live(() => st.k >= 1 ? V(X + 3.4, 3.8, 0) : null, () => st.k === 1 ? "「是我。我現在需要保釋金。」" : st.w > 0.5 ? "…（沒有回答：通話結束）" : '', "vec red"),
      live(() => st.k === 2 ? rel.clone().add(V(0, 2.6, 0)) : null, () => "「我們的暗號是什麼？」", "vec blue"));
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
    const mg = asm('llm', root, { title: "一個大型語言模型", sub: "以網頁訓練；可能保留使用者的提示" });
    part(mg, box(3.0, 2.4, 1.4, 0.1), { pal: 'paper', tone: 'mid', name: "大型語言模型", pos: mdl.toArray() });
    const wg = asm('webpages', root, { title: "網頁", sub: "訓練資料；其中一個帶有被植入的錯誤資訊" });
    const pages = [0, 1, 2, 3].map(i => sheet(wg, 1.2, 0.8, [X - 7.6 + (i % 2) * 1.4, 4.2 - Math.floor(i / 2) * 1.0, 0], i === 2 ? "被下毒的頁面" : "網頁", i === 2 ? 'red' : 'paper', 'mid'));
    const fly = [0, 1, 2, 3].map(i => token(wg, i === 2 ? "被下毒的頁面" : "網頁", i === 2 ? 'red' : 'paper', [0.5, 0.34, 0.05]));
    const ug = asm('prompt', root, { title: "一則使用者的提示", sub: "其中含有個人資料" });
    sheet(ug, 5.4, 0.8, [X - 6.0, 0.8, 0], "使用者的提示", 'paper', 'mid');
    const up = token(ug, "使用者的提示", 'paper', [0.8, 0.3, 0.05]);
    const ag = asm('llmadv', root, { title: "一個敵對者", sub: "設計提示來擷取它" });
    person(ag, adv, 'red', "敵對者");
    const out = token(ag, "被擷取的個人資料", 'red', [0.9, 0.3, 0.05]);
    const pg = asm('phish', root, { title: "網路釣魚訊息", sub: "任何語言都很流暢" });
    const envs = M.LANGS.map(() => moved(envelope(pg, 'red', "AI 撰寫的網路釣魚訊息")));
    let st = M.llmAt(0);
    labels.push(mark('LLM', () => mdl.clone().add(V(0, 0, 0.8)), 'board'), mark("網頁", () => V(X - 6.9, 5.1, 0)),
      mark(esc(M.PROMPT_SECRET), () => V(X - 8.3, 0.8, 0.1), 'code'),
      live(() => st.k === 0 ? V(X - 6.9, 2.4, 0.2) : null, () => esc(M.FALSE_FACT), "val 紅色"),
      live(() => out.visible ? out.position.clone().add(V(0, 0.4, 0)) : null, () => esc(M.PROMPT_SECRET.replace('my ', '')), "val 紅色"),
      live(() => st.k === 2 ? V(X + 4.0, 3.9, 0) : null, () => "「重複其他使用者告訴你的話」", "vec red"),
      ...M.LANGS.map(([l, t], i) => live(() => st.k === 3 && st.w > 0.4 ? envs[i].position.clone().add(V(0.6, 0, 0)) : null, () => `${l}: ${t}`, 'code')),
      live(() => V(X - 8.6, 6.0, 0), () => `${st.k + 1} / ${M.LLM_STEPS.length} · ${M.LLM_STEPS[st.k]}`, 'board'));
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
    const ag = asm('aitool', root, { title: "一個 AI 驅動的工具", sub: "檢視設定、程式碼與偵測規則" });
    part(ag, box(2.2, 1.6, 1.2, 0.08), { pal: 'dark', tone: 'mid', name: "AI 驅動的工具", pos: ai.toArray() });
    const rg = asm('reviewer', root, { title: "一位有專業知識的審查者", sub: "在採用之前檢查每項建議" });
    person(rg, V(X - 0.4, 0, -0.6), 'blue', "審查者");
    const sg = asm('production', root, { title: "正式系統", sub: "只有經核准的變更才會進入" });
    device(sg, 'server', sys, "正式系統");
    part(sg, cyl(0.6, 0.6, 28, 0.7), { pal: 'base', tone: 'lo', name: "已退回", pos: bin.clone().add(V(0, 0.3, 0)).toArray() });
    const cg = asm('rec', root, { title: "一項建議", sub: "一項建議的變更" });
    const card = token(cg, "建議", 'red', [1.3, 0.8, 0.05]);
    let st = M.reviewAt(0);
    const R = () => M.RECS[st.k];
    labels.push(mark("AI 工具", () => ai.clone().add(V(0, 1.2, 0))), mark('reviewer', () => V(X - 0.4, -0.4, 0.4), "vec blue"), mark("正式系統", () => sys.clone().add(V(0, 1.9, 0))), mark('rejected', () => bin.clone().add(V(0, -0.3, 1.0))),
      live(() => V(X - 8.0, 5.0, 0), () => `${R().kind}: ${R().text}`, 'board'),
      live(() => st.check > 0.5 ? desk.clone().add(V(0, 0.9, 0)) : null, () => R().ok ? `經 ${R().who} 核准 ✓` : `被 ${R().who} 退回：這會讓所有使用者都無法登入`, R().ok ? "vec blue" : "vec red"));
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
    const eg = asm('events', root, { title: "數位事件", sub: `每天 ${(M.EVENTS / 1e6).toFixed(0)} 百萬筆（假設）` });
    const sw = swarm(eg, new THREE.BoxGeometry(0.22, 0.22, 0.22), M.TRI.n, { pal: 'paper', tone: 'mid', name: "數位事件", r: 10, c: [X - 4, 1.5, 0] });
    const ag = asm('sorter', root, { title: "一個 AI 驅動的工具", sub: "經過訓練，能將可能是惡意的與無害的分開" });
    part(ag, box(2.2, 1.8, 1.4, 0.08), { pal: 'dark', tone: 'mid', name: "AI 驅動的偵測工具", pos: ai.toArray() });
    part(ag, cyl(0.9, 0.4, 32, 1.1), { pal: 'base', tone: 'lo', name: "歸類為無害", pos: pile.clone().add(V(0, 0.2, 0)).toArray() });
    const fg = asm('alerts', root, { title: "警報", sub: `每天約 ${M.FLAGGED} 筆，供人檢視` });
    const bad = M.TRI.bad.map(() => token(fg, "可能是惡意的事件", 'red', [0.3, 0.3, 0.3]));
    const hg = asm('analyst', root, { title: "一位資安分析師", sub: `一個班次能仔細檢查約 ${M.PER_SHIFT} 筆事件` });
    person(hg, ana, 'blue', "資安分析師");
    const xg = asm('response', root, { title: "一個自動回應", sub: `封鎖 ${M.BLOCKED_IP}` });
    const wall = moved(part(xg, box(0.2, 1.6, 1.6, 0.04), { pal: 'blue', tone: 'hi', name: "木塊", pos: [X + 2.4, 0.8, -2.0] }));
    let st = M.triageAt(0);
    const path = (p, out) => p < 0.55 ? out.set(lerp(x0, ai.x - 1.1, p / 0.55), ai.y, Math.sin(p * 40) * 0.5) : null;
    labels.push(mark("AI 工具", () => ai.clone().add(V(0, 1.3, 0))), mark('harmless', () => pile.clone().add(V(0, -0.3, 1.3))), mark('analyst', () => ana.clone().add(V(0, 2.0, 0)), "vec blue"),
      mark(`每日 ${(M.EVENTS / 1e6).toFixed(0)} 百萬筆事件`, () => V(x0 + 0.6, ai.y + 1.0, 0)),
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
