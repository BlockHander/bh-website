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
  const sh = moved(part(g, new THREE.TorusGeometry(0.19 * s, 0.05 * s, 10, 24, Math.PI), { pal: 'dark', tone: 'hi', name: `${name}: cadeado` }));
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
    const tg = asm('target', root, { title: "O alvo", sub: "uma pessoa, um laptop" });
    device(tg, 'laptop', tgt, "O laptop do alvo"); person(tg, tgt.clone().add(V(0, 0, 1.3)), 'paper', "O alvo");
    const ag = asm('adversary', root, { title: "O adversário", sub: "tenta cada via em sequência" });
    person(ag, adv, 'red', "Adversário"); device(ag, 'laptop', adv.clone().add(V(0.9, 0, 0.5)), "Laptop do adversário", 'dark');
    const mg = asm('msg', root, { title: "Engenharia social", sub: "uma mensagem feita para o alvo agir" });
    const env = envelope(mg, 'red', "Mensagem de phishing"); moved(env);
    const lg = asm('login', root, { title: "Autenticação fraca", sub: "tentativas de adivinhar uma senha" });
    const srv = V(X + 0.2, 0, -4.2);
    device(lg, 'server', srv, "Serviço online");
    const lock = padlock(lg, 'blue', "Login da conta"); lock.position.copy(srv).add(V(0, 1.9, 0.2));
    const guesses = Array.from({ length: 5 }, (_, i) => token(lg, `Tentativa ${i + 1}`, 'red', [0.26, 0.2, 0.2]));
    const wg = asm('wifi', root, { title: "Wi-Fi público", sub: "uma rede falsa ao lado da verdadeira" });
    const real = V(X + 5.4, 0, -1.8), twin = V(X + 5.0, 0, 2.6);
    ap(wg, real, 'blue', "O ponto de acesso do café"); ap(wg, twin, 'red', "Ponto de acesso evil twin");
    const waves = [real, twin].map((p, j) => [0, 1].map(() => ring(wg, j ? 'red' : 'blue', "Sinal de Wi-Fi")));
    const pks = [0, 1, 2].map(() => token(wg, "Os dados do alvo", 'paper', [0.3, 0.22, 0.22]));
    let st = M.openAt(0);
    labels.push(mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"), mark('target', () => tgt.clone().add(V(0, 2.2, 1.3))),
      live(() => V(X - 7.4, 5.4, -3), () => `${st.k + 1} de 3 · ${M.AVENUES[st.k][2]}: ${M.AVENUES[st.k][1]}`, 'board'),
      live(() => st.k === 1 ? lock.position.clone().add(V(0, 0.9, 0)) : null, () => st.w > 0.8 ? "adivinhada: desbloqueado" : 'login', "vec red"),
      live(() => st.k === 2 ? twin.clone().add(V(0, -0.2, 1.1)) : null, () => "“Harbor Books WiFi”", "vec red"),
      live(() => st.k === 2 ? real.clone().add(V(0, -0.2, 1.1)) : null, () => "“Harbor Books Wi-Fi”", "vec blue"),
      live(() => st.k === 0 && st.w > 0.5 ? tgt.clone().add(V(0, 1.6, 0)) : null, () => "clicar no link?", "vec red"));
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
    const ag = asm('seadv', root, { title: "O adversário", sub: "usa táticas psicológicas, não técnicas" });
    person(ag, adv, 'red', "Adversário");
    const vg = asm('victim', root, { title: "O alvo", sub: "quem é solicitado a agir" });
    person(vg, vic, 'paper', "Alvo"); device(vg, 'laptop', lap, "Laptop do alvo");
    const cg = asm('channels', root, { title: "Canais", sub: "e-mail, mensagem de texto, redes sociais; ou pessoalmente" });
    const cpos = [4.4, 2.8, 1.2].map(y => V(X - 0.4, y, 0));
    const e = envelope(cg, 'paper', "E-mail"); e.position.copy(cpos[0]); e.scale.setScalar(1.2);
    const ph = part(cg, box(0.5, 0.9, 0.08, 0.05), { pal: 'paper', tone: 'mid', name: "Mensagem de texto", pos: cpos[1].toArray() });
    const so = sheet(cg, 0.9, 1.0, cpos[2].toArray(), "Mensagem de rede social", 'paper', 'mid');
    part(cg, new THREE.SphereGeometry(0.13, 16, 10), { pal: 'dark', tone: 'mid', name: "Mensagem de rede social", pos: [cpos[2].x - 0.22, cpos[2].y + 0.24, 0.08] });
    const xg = asm('action', root, { title: "A ação desejada", sub: "revelar, baixar ou clicar" });
    const msg = token(xg, "A mensagem do adversário", 'red', [0.42, 0.28, 0.1]);
    const info = token(xg, "Informações sensíveis", 'paper', [0.5, 0.34, 0.06]);
    const file = token(xg, "Arquivo malicioso", 'red', [0.36, 0.46, 0.3]);
    const page = token(xg, "Uma página de login falsa", 'red', [1.1, 0.8, 0.05]);
    let st = M.seAt(0);
    labels.push(mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"), mark('target', () => vic.clone().add(V(0, 2.0, 0))),
      ...M.CHANNELS.map(([, nm], i) => mark(nm, () => cpos[i].clone().add(V(0.8, 0, 0.1)), 'board')),
      live(() => V(X - 7, 5.8, 0), () => `por ${M.CHANNELS[st.k][1]}: ${M.ACTIONS[st.k]}`, 'board'),
      live(() => info.visible ? info.position.clone().add(V(0, 0.45, 0)) : null, () => "data de nascimento, nome do animal de estimação", 'val'),
      live(() => file.visible ? file.position.clone().add(V(0, 0.5, 0)) : null, () => M.MALWARE, "val em vermelho"),
      live(() => page.visible ? page.position.clone().add(V(0, 0.6, 0)) : null, () => "página de login falsa", "val em vermelho"));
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
    const eg = asm('email', root, { title: "Um e-mail de phishing", sub: "hipotético: a PaperTrail é inventada" });
    sheet(eg, 11.8, 5.0, [X - 0.5, 2.6, -0.05], "E-mail de phishing");
    const bar = moved(part(eg, box(0.12, 0.34, 0.1, 0.03), { pal: 'red', tone: 'hi', name: "A pista" }));
    const tg = asm('cuetags', root, { title: "As pistas", sub: "urgência, intimidação, remetente e link parecidos" });
    const tags = M.CUES.map((c, i) => moved(part(tg, box(3.9, 0.5, 0.12, 0.04), { pal: 'paper', tone: 'mid', name: `Pista: ${c.kind}`, pos: [X + 7.4, 3.9 - i * 0.8, 0] })));
    const kg = asm('clock', root, { title: "O prazo", sub: `${M.DEADLINE_H} horas: sem tempo para conferir` });
    const cc = V(X + 7.2, 0.2, 0);
    part(kg, cyl(0.62, 0.1, 40).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Relógio do prazo", pos: cc.toArray() });
    const hand = rod(kg, { r: 0.04, pal: 'red', tone: 'hi', name: "Tempo restante" });
    let st = M.cuesAt(0);
    const litLine = i => M.CUES[st.k].lines.includes(i);
    labels.push(...textLines(M.EMAIL, [x0, top], { lh: 0.44, lit: litLine }),
      ...M.CUES.map((c, i) => live(() => tags[i].position.clone().add(V(0, 0, 0.12)), () => c.kind === 'sender' ? "remetente parecido" : c.kind === 'link' ? "link parecido" : c.kind, i === st.k ? "val em vermelho" : 'val grey')),
      live(() => V(x0, -0.3, 0), () => M.CUES[st.k].what, 'board'),
      mark("tempo para agir", () => cc.clone().add(V(0, -0.95, 0.1))));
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
    const vg = asm('victim2', root, { title: "A vítima", sub: "entrega o que o adversário pediu" });
    person(vg, vic, 'paper', "Vítima"); device(vg, 'laptop', lap, "Laptop da vítima");
    const ag = asm('adv2', root, { title: "O adversário", sub: "usa como se fosse a vítima" });
    person(ag, adv, 'red', "Adversário");
    const cg = asm('account', root, { title: "A conta da vítima", sub: "aberta pelo adversário" });
    sheet(cg, 4.6, 1.6, acct.clone().add(V(0.5, 0, 0)).toArray(), "A conta da vítima", 'paper', 'mid');
    const lock = padlock(cg, 'blue', "Bloqueio da conta"); lock.position.copy(acct).add(V(-2.3, 0, 0.1));
    const ig = asm('handed', root, { title: "O que é entregue", sub: "informações, um código ou um download" });
    const cards = M.INFO.map(([k]) => token(ig, `Informações pessoais: ${k}`, 'paper', [0.9, 0.36, 0.05]));
    const otp = token(ig, "Senha de uso único", 'paper', [1.0, 0.4, 0.05]);
    const exe = token(ig, "Malware", 'red', [0.4, 0.5, 0.3]);
    const loot = M.STOLEN.map(n => token(ig, `Stolen: ${n}`, 'red', [0.8, 0.3, 0.05]));
    let st = M.impactAt(0);
    labels.push(mark('victim', () => vic.clone().add(V(0, 2.0, 0))), mark('adversary', () => adv.clone().add(V(0, 2.0, 0)), "vec red"),
      live(() => V(X - 7, 4.8, 0), () => `${st.k + 1} de 3 · ${M.IMPACTS[st.k]}`, 'board'),
      ...M.INFO.map(([k, v], i) => live(() => cards[i].visible ? cards[i].position.clone().add(V(0, 0.4, 0)) : null, () => `${k}: ${v}`, 'val')),
      live(() => otp.visible ? otp.position.clone().add(V(0, 0.42, 0)) : null, () => `code ${M.OTP}`, 'val'),
      live(() => exe.visible ? exe.position.clone().add(V(0, 0.5, 0)) : null, () => M.MALWARE, "val em vermelho"),
      ...M.STOLEN.map((n, i) => live(() => loot[i].visible ? loot[i].position.clone().add(V(0, 0.36, 0)) : null, () => n, "val em vermelho")),
      live(() => acct.clone().add(V(-1.4, 0.3, 0.1)), () => st.k === 0 ? `${M.CHALLENGE.q}` : st.k === 1 ? "Digite o código que enviamos" : "Sessão: iniciada", 'code'),
      live(() => acct.clone().add(V(-1.4, -0.3, 0.1)), () => st.k === 0 ? (st.w > 0.6 ? `<span class="r">${M.CHALLENGE.a} ✓</span>` : '…') : st.k === 1 ? (st.w > 0.6 ? `<span class="r">${M.OTP} ✓</span>` : '…') : (st.w > 0.7 ? "<span class=\"r\">copiado</span>" : '…'), 'code'));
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
    const lg = asm('logbook', root, { title: "Atividade da conta", sub: "todos os logins da conta (hipotético)" });
    sheet(lg, 11.6, (M.LOG.length + 1) * lh + 0.6, [x0 + 5.5, top - (M.LOG.length) * lh / 2, -0.05], "Log de login");
    const B = graphBoard(root, { at: [X + 1.6, 0.2, 0], x: [0, 24], y: [0, 10], unit: [0.25, 0.36], grid: [3, 1], ticks: [6, 2] });
    const dg = asm('burst', root, { title: "A rajada", sub: `${M.ATTACK.fails} logins fracassados em ${M.BURST_S} s de um dispositivo desconhecido` });
    const kg = asm('known', root, { title: "Os logins do dono", sub: "à noite e nos fins de semana, um laptop conhecido" });
    let stack = 0;
    const dots = M.LOG.map(e => {
      const att = e.ip === M.ATTACK.ip, d = moved(dot(att ? dg : kg, { r: att ? 0.12 : 0.14, pal: att ? 'red' : 'blue', name: `${e.day} ${e.ok ? 'success' : 'failed'} from ${e.ip}` }));
      putAt(B, d, M.hourOf(e), att ? ++stack : 1, 0.08); return d;
    });
    let st = M.logAt(0);
    labels.push(...textLines([M.LOG_HEAD, ...M.LOG.map(M.logLine)], [x0, top], { lh, lit: i => i > 0 && i === st.n, hide: i => i > 0 && i > st.n }),
      ...B.tickLabels({ xName: 'hour', yName: 'logins', skipY: [10] }),
      live(() => st.n > 2 + M.ATTACK.fails ? B.P(M.hourOf(M.LOG[2]), stack + 0.6).add(V(0.25, 0, 0)) : null, () => `${M.ATTACK.fails} falhas em ${M.BURST_S} s, depois entrou`, "vec red"),
      live(() => st.n > 1 ? B.P(16, 2.6) : null, () => "laptop conhecido", "vec blue"));
    ups.push(s => {
      st = M.logAt(M.U(s, 'log'));
      dots.forEach((d, i) => scaleIn(d, (i < st.n ? 1 : 0) * st.fade));
    });
  }

  // ---------- 1.2 a dictionary from personal information, submitted by an automated tool ----------
  {
    const X = ST.dict, ix = X - 8.4, lock0 = V(X + 6.4, 1.8, 0), tool = V(X + 3.0, 1.0, 0);
    const ig = asm('personal', root, { title: "O que o adversário sabe", sub: "reunido sobre o alvo" });
    const facts = [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]];
    facts.forEach((_, i) => sheet(ig, 3.0, 0.6, [ix, 3.6 - i * 0.9, 0], `Known: ${facts[i][0]}`, 'paper', 'mid'));
    const pg = asm('pattern', root, { title: "O padrão comum", sub: "uma palavra, um número de dois dígitos, um símbolo no fim" });
    const slots = [[2.0, 'word'], [1.5, "dois dígitos"], [1.2, 'symbol']];
    let sx = X - 5.6; const slotX = slots.map(([w]) => { const c = sx + w / 2; sx += w + 0.12; return c; });
    slots.forEach(([w, nm], i) => part(pg, box(w, 0.6, 0.12, 0.04), { pal: 'red', tone: 'mid', name: `Padrão: ${nm}`, pos: [slotX[i], 4.5, 0] }));
    const dg = asm('dictionary', root, { title: "O dicionário", sub: `${M.DICT.length} candidatos montados a partir da vida do alvo` });
    sheet(dg, 6.0, 3.0, [X - 1.6, 1.6, -0.05], "Dicionário de tentativas");
    const tg = asm('tool', root, { title: "A ferramenta automatizada", sub: "envia uma tentativa após a outra" });
    part(tg, box(1.6, 1.0, 1.0, 0.06), { pal: 'dark', tone: 'mid', name: "Ferramenta automatizada", pos: tool.toArray() });
    const lg = asm('tlogin', root, { title: "O login", sub: "a conta do alvo" });
    const lock = padlock(lg, 'blue', "Login da conta", 1.3); lock.position.copy(lock0);
    const g = token(tg, "Tentativa", 'red', [0.5, 0.26, 0.2]);
    let st = M.dictAt(0);
    const col = i => [X - 4.1 + (i >= 6 ? 3.0 : 0), 2.75 - (i % 6) * 0.42];
    labels.push(...facts.map(([k, v], i) => mark(`${k}: ${v}`, () => V(ix, 3.6 - i * 0.9, 0.1), 'val')),
      ...slots.map(([, nm], i) => mark(nm, () => V(slotX[i], 5.1, 0), 'mark')),
      ...M.DICT.map((w, i) => ({ cls: 'code', html: esc(w), at: () => st.build * M.DICT.length > i ? V(...col(i), 0.06) : null, text: () => i === st.guess ? `<span class="now">${esc(w)}</span>` : i < st.guess || (st.open && i === M.HIT) ? (i === M.HIT ? `<span class="r">${esc(w)} ✓</span>` : `<span class="c">${esc(w)} ✕</span>`) : esc(w) })),
      mark("ferramenta automatizada", () => tool.clone().add(V(0, -0.9, 0.6))),
      live(() => lock0.clone().add(V(0, 1.1, 0)), () => st.open ? `entrou: ${M.SECRET}` : st.guess >= 0 ? `tentativa ${st.guess + 1}: ${M.DICT[st.guess]}` : 'password?', "vec red"));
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
    const bars = M.KINDS.map((k, i) => { const g = asm(keys[i], root, { title: k.name, sub: k.how.replace(/<[^>]+>/g, '') }); return moved(part(g, new THREE.BoxGeometry(1, 1, 1), { pal: i ? 'blue' : 'red', tone: 'mid', name: `Senhas possíveis: ${k.name}` })); });
    let st = M.strengthAt(0);
    const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
    const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
    labels.push(...B.tickLabels({ xName: '', yName: "log<sub>10</sub> da quantidade", xTicks: false }),
      ...M.KINDS.map((k, i) => mark(k.name, () => B.P(i + 0.5, 0).add(V(0, -0.45, 0.1)))),
      ...M.KINDS.map((k, i) => live(() => st.grow[i] > 0.95 ? B.P(i + 0.5, M.log10(k.count)).add(V(0, 0.45, 0.2)) : null, () => sci(k.count), i ? 'val blue' : "val em vermelho")),
      ...M.KINDS.map((k, i) => live(() => st.grow[i] > 0.95 ? B.P(i + 0.5, M.log10(k.count)).add(V(0, 0.95, 0.2)) : null, () => `about ${time(M.avgSeconds(k))}`, 'mark')));
    ups.push(s => {
      st = M.strengthAt(M.U(s, 'strength'));
      bars.forEach((m, i) => { const h = M.log10(M.KINDS[i].count) * 0.16 * st.grow[i]; m.visible = h > 0.01; m.scale.set(1.4, Math.max(h, 0.001), 0.5); m.position.copy(B.P(i + 0.5, 0, 0.3)).add(V(0, h / 2, 0)); });
    });
  }

  // ---------- 1.2 / 1.4 multifactor authentication ----------
  {
    const X = ST.mfa, pc = V(X, 2.6, 0), phone0 = V(X + 4.2, 0, 0.6);
    const fg = asm('form', root, { title: "O login", sub: "uma senha, depois um código de uso único" });
    sheet(fg, 4.6, 3.4, pc.toArray(), "Formulário de login", 'paper', 'mid');
    const fields = [0.6, -0.4].map((dy, i) => part(fg, box(3.4, 0.5, 0.08, 0.03), { pal: 'base', tone: 'lo', name: i ? "Código de uso único" : "Senha", pos: [pc.x, pc.y + dy, 0.05] }));
    const fill = [0, 1].map(i => moved(part(fg, new THREE.BoxGeometry(1, 0.07, 0.1), { pal: 'red', tone: 'mid', name: i ? "Código digitado" : "Senha digitada" })));
    const lamp = moved(part(fg, new THREE.SphereGeometry(0.22, 20, 14), { pal: 'dark', tone: 'hi', name: "Resultado", pos: [pc.x + 1.8, pc.y - 1.25, 0.1] }));
    const ag = asm('mfaadv', root, { title: "Um adversário", sub: "tem a senha roubada, não o celular" });
    const adv = person(ag, V(X - 4.6, 0, 0.4), 'red', "Adversário");
    const ug = asm('owner', root, { title: "O dono da conta", sub: "tem a senha e o celular" });
    const own = person(ug, V(X - 4.6, 0, 0.4), 'blue', "Dono");
    const pg = asm('factor', root, { title: "O segundo fator", sub: "um código de uso único enviado ao celular do dono" });
    device(pg, 'phone', phone0, "Celular do dono", 'blue');
    const code = token(pg, "Código de uso único", 'blue', [0.8, 0.3, 0.05]);
    let st = M.mfaAt(0);
    labels.push(mark('password', () => V(pc.x - 1.7, pc.y + 1.05, 0.1), 'code'), mark("código de uso único", () => V(pc.x - 1.7, pc.y + 0.05, 0.1), 'code'),
      live(() => V(pc.x - 1.6, pc.y + 0.6, 0.2), () => st.pw > 0.95 ? `•••••••${st.ok1 > 0.5 ? '  ✓' : ''}` : '', 'code'),
      live(() => V(pc.x - 1.6, pc.y - 0.4, 0.2), () => st.side ? (st.code > 0.95 ? `${M.MFA_CODE}  ✓` : '') : st.ask > 0.5 ? "<span class=\"r\">sem código</span>" : '', 'code'),
      live(() => V(pc.x - 2.2, pc.y - 2.2, 0.1), () => st.end < 0.5 ? (st.side ? "o dono entra" : "o adversário tenta uma senha roubada") : st.side ? "entrou: senha e código" : "negado: a senha sozinha não basta", 'board'),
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
    const sg = asm('system', root, { title: "Um sistema", sub: `${M.KNOWN_VULNS} vulnerabilidades conhecidas e uma que ninguém documentou` });
    part(sg, box(3.0, 4.6, 0.8, 0.05), { pal: 'paper', tone: 'mid', name: "O sistema", pos: sys.toArray() });
    const slotsY = [1.1, 0.1, -0.9].map(d => sys.y + d);
    slotsY.forEach((y, i) => part(sg, box(1.6, 0.26, 0.1, 0.03), { pal: 'dark', tone: 'mid', name: `Vulnerabilidade conhecida ${i + 1}`, pos: [sys.x, y, 0.42] }));
    const zg = asm('zeroday', root, { title: "Um zero day", sub: "uma vulnerabilidade não documentada" });
    const zd = moved(part(zg, box(1.0, 0.26, 0.1, 0.03), { pal: 'red', tone: 'hi', name: "Vulnerabilidade zero day", pos: [sys.x + 0.3, sys.y + 1.9, 0.42] }));
    const lg = asm('lowskill', root, { title: "Um adversário de baixa habilidade", sub: "compra ferramentas feitas por outros; explora vulnerabilidades conhecidas" });
    person(lg, lo, 'dark', "Adversário de baixa habilidade");
    part(lg, box(1.4, 1.0, 0.9, 0.05), { pal: 'base', tone: 'lo', name: "Mercado online de ferramentas maliciosas", pos: shop.clone().add(V(0, 0.5, 0)).toArray() });
    const bought = token(lg, "Uma ferramenta pronta", 'dark', [0.46, 0.3, 0.3]);
    const hg = asm('highskill', root, { title: "Um adversário de alta habilidade", sub: "cria ou modifica ferramentas; encontra zero days" });
    person(hg, hi, 'red', "Adversário de alta habilidade");
    const parts3 = [0, 1, 2].map(i => token(hg, "Ferramenta em construção", 'red', [0.22, 0.22, 0.22]));
    const shots = [token(lg, "Exploração de uma vulnerabilidade conhecida", 'dark', [0.3, 0.2, 0.2]), token(hg, "Nova ferramenta que explora o zero day", 'red', [0.3, 0.2, 0.2])];
    let st = M.advAt(0);
    labels.push(mark('low-skilled', () => lo.clone().add(V(0, 2.0, 0))), mark('high-skilled', () => hi.clone().add(V(0, 2.0, 0)), "vec red"),
      mark("ferramentas à venda", () => shop.clone().add(V(0, 1.4, 0.5))),
      ...slotsY.map((y, i) => mark(`known ${i + 1}`, () => V(sys.x + 1.9, y, 0.4), 'val grey')),
      live(() => st.side && st.shot > 0.9 || zdOn() ? V(sys.x + 1.9, sys.y + 1.9, 0.4) : null, () => "zero day", "val em vermelho"),
      live(() => V(X - 8.6, 4.6, 0), () => `${st.side ? "alta habilidade: faz ou modifica a ferramenta" : "baixa habilidade: uma ferramenta comprada online"} · motivo: ${M.MOTIVES[st.motive]}`, 'board'));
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
    const lg = asm('twinlaptop', root, { title: "O laptop de um cliente", sub: "entra no nome que vê" });
    device(lg, 'laptop', lap, "Laptop do cliente");
    const rg = asm('realap', root, { title: "O ponto de acesso do café", sub: `“${M.SSID.real}”` });
    ap(rg, real, 'blue', "O ponto de acesso do café");
    const tg = asm('eviltwin', root, { title: "O evil twin", sub: `o ponto de acesso do adversário, “${M.SSID.twin}”` });
    ap(tg, twin, 'red', "Ponto de acesso evil twin"); person(tg, eve, 'red', "Adversário");
    const ng = asm('internet', root, { title: "A Internet", sub: "para onde o tráfego estava indo" });
    device(ng, 'router', net, "Roteador até a Internet");
    setRod(rod(ng, { r: 0.04, pal: 'dark', tone: 'lo', name: "Link do café" }), real.clone().setY(LIFT), net.clone().setY(LIFT));
    setRod(rod(tg, { r: 0.04, pal: 'red', tone: 'mid', name: "O link da própria gêmea" }), twin.clone().setY(LIFT), net.clone().setY(LIFT));
    const waves = [real, twin].map((p, j) => [0, 1].map(() => ring(j ? tg : rg, j ? 'red' : 'blue', "Sinal de Wi-Fi")));
    const pg = asm('traffic', root, { title: "O tráfego", sub: "HTTPS selado; uma consulta DNS sem criptografia, legível" });
    const pks = Array.from({ length: M.TWIN_PK }, (_, k) => { const m = token(pg, M.isHttps(k) ? "Pacote HTTPS (criptografado)" : "Consulta DNS (sem criptografia)", M.isHttps(k) ? 'blue' : 'paper', [0.56, 0.38, 0.34]); return m; });
    const seals = pks.map((m, k) => { if (!M.isHttps(k)) return null; const l = padlock(m, 'blue', "Criptografia", 0.4); l.position.set(0, 0.3, 0); return l; });
    let u = 0, st = M.twinAt(0);
    const at = (p, out) => p < 0.45 ? hop(out, lap.clone().add(V(0, 0.6, 0)), twin.clone().add(V(0, 0.7, 0)), p / 0.45, 0.8) : p < 0.6 ? out.copy(twin).add(V(0, 0.7 + Math.sin(Math.PI * (p - 0.45) / 0.15) * 0.8, 0)) : hop(out, twin.clone().add(V(0, 0.7, 0)), net.clone().add(V(0, 0.7, 0)), (p - 0.6) / 0.4, 0.8);
    const cur = () => { for (let k = 0; k < M.TWIN_PK; k++) { const p = M.twinPacket(u, k); if (p >= 0) return [k, p]; } return null; };
    labels.push(live(() => twin.clone().add(V(-0.4, 0, 1.6)), () => `“${M.SSID.twin}”`, "vec red"), live(() => real.clone().add(V(0, 1.7, 0)), () => `“${M.SSID.real}”`, "vec blue"),
      mark('adversary', () => eve.clone().add(V(1.9, 1.0, 0)), "vec red"), mark("Internet", () => net.clone().add(V(0, 1.2, 0))),
      ...["Redes Wi-Fi", ...M.NEARBY].map((n, i) => ({ cls: 'code', html: esc(n), at: () => lap.clone().add(V(-1.2, 3.4 - i * 0.42, -1.0)), text: () => i === 1 && st.join > 0.5 ? `<span class="now">${esc(n)}  conectado</span>` : i === 0 ? `<span class="c">${esc(n)}</span>` : esc(n) })),
      live(() => { const c = cur(); return c && c[1] > 0.4 && c[1] < 0.65 ? at(c[1], V()).add(V(0, 0.75, 0)) : null; }, () => { const c = cur(); return c && M.isHttps(c[0]) ? "HTTPS: selado, ilegível" : `lido: consulta DNS por ${M.DNSQ}`; }, "vec red"));
    ups.push(s => {
      u = M.U(s, 'twin'); st = M.twinAt(u);
      waves.forEach((ws, j) => ws.forEach((m, i) => { const f = M.frac(u * 4 + i / 2); m.grow(0.4 + 1.6 * f, 0.5 * (1 - f)); m.position.copy(j ? twin : real).setY(0.3); }));
      pks.forEach((m, k) => { const p = M.twinPacket(u, k); m.visible = p >= 0 && st.join > 0.9; if (m.visible) at(p, m.position); });
    });
  }

  // ---------- 1.3 jamming (left) and war driving (right) ----------
  {
    const X = ST.jam, a0 = V(X - 6.4, 0, 0.4), jm = V(X - 6.4, 0, -3.2), phones = [V(X - 9.0, 0, 2.0), V(X - 3.8, 0, 2.2)];
    const ag = asm('jamnet', root, { title: "Uma rede sem fio", sub: "um ponto de acesso e seus usuários" });
    ap(ag, a0, 'blue', "Ponto de acesso"); phones.forEach((p, i) => device(ag, 'phone', p, `Celular do usuário ${i + 1}`));
    const jg = asm('jammer', root, { title: "Um jammer", sub: "um sinal forte na mesma faixa de frequência" });
    part(jg, box(1.0, 0.6, 0.7, 0.05), { pal: 'red', tone: 'hi', name: "Jammer", pos: jm.clone().add(V(0, 0.3, 0)).toArray() });
    part(jg, cyl(0.04, 1.2, 10), { pal: 'ink', tone: 'mid', name: "Jammer", pos: jm.clone().add(V(0, 1.2, 0)).toArray() });
    const jr = Array.from({ length: M.JAM.rings }, () => ring(jg, 'red', "Sinal de interferência"));
    const pk = phones.map((_, i) => token(ag, "Tráfego legítimo", 'blue', [0.3, 0.22, 0.22]));
    // war driving: a building, its access point, the signal's reach, a car on a lap
    const C = V(X + 6.6, 0, 0), Bd = M.BUILD;
    const W = (x, y, h = 0) => V(C.x + x, h, C.z - y);
    const bg = asm('building', root, { title: "O prédio do alvo", sub: "o Wi-Fi dele passa das paredes" });
    [[0, Bd.d / 2, Bd.w, 0.12], [0, -Bd.d / 2, Bd.w, 0.12], [Bd.w / 2, 0, 0.12, Bd.d], [-Bd.w / 2, 0, 0.12, Bd.d]].forEach(([x, y, w, d]) => part(bg, box(w, 0.7, d, 0.03), { pal: 'paper', tone: 'mid', name: "Parede do prédio", pos: W(x, y, 0.35).toArray() }));
    ap(bg, W(...Bd.ap), 'blue', "Ponto de acesso dos funcionários");
    part(bg, cyl(Bd.reach, 0.03, 72), { pal: 'blue', tone: 'faint', name: "Até onde o sinal chega", pos: W(...Bd.ap, 0.02).toArray(), mat: shadeMat('blue', { opacity: 0.16 }) });
    const cg = asm('wardriver', root, { title: "Um war driver", sub: "ouve beacons enquanto dirige ao redor" });
    const car = new THREE.Group(); cg.add(car); moved(car);
    const body = part(car, box(1.1, 0.4, 0.62, 0.08), { pal: 'dark', tone: 'mid', name: "Carro do war driver", pos: [0, 0.32, 0] });
    part(car, box(0.6, 0.3, 0.56, 0.06), { pal: 'dark', tone: 'mid', name: "Carro do war driver", pos: [-0.08, 0.66, 0] });
    let u = 0, j = M.jamAt(0), pt = [0, 0];
    labels.push(mark("ponto de acesso", () => a0.clone().add(V(0, 1.4, 0)), "vec blue"), mark('jammer', () => jm.clone().add(V(0, 2.0, 0)), "vec red"),
      live(() => V(X - 10.4, 4.2, -3), () => j.jam > 0.5 ? "jamming: nenhum tráfego legítimo passa (DoS)" : "tráfego entre o ponto de acesso e os usuários", 'board'),
      live(() => V(X + 2.0, 4.2, -3), () => heardNow() ? `beacon ouvido: “${M.BEACON.ssid}”, ${M.BEACON.security}` : "war driving: ouvindo beacons", 'board'),
      live(() => heardNow() ? car.position.clone().add(V(0, 1.3, 0)) : null, () => M.outside(pt) ? "ouvido fora das paredes" : 'heard', "vec red"));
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
    const hg = asm('hops', root, { title: "O caminho até o site", sub: "ponto de acesso do café, provedor de serviço, servidor VPN" });
    M.VPN_HOPS.forEach(([, nm], i) => device(hg, kinds[i], V(xs[i], 0, 0), nm[0].toUpperCase() + nm.slice(1)));
    for (let i = 0; i < 4; i++) setRod(rod(hg, { r: 0.04, pal: 'dark', tone: 'lo', name: "Elo" }), V(xs[i], LIFT, 0), V(xs[i + 1], LIFT, 0));
    const tg = asm('tunnel', root, { title: "O túnel VPN", sub: "tudo dentro dele é criptografado" });
    part(tg, cyl(0.62, xs[M.VPN_AT] - xs[0], 40).rotateZ(Math.PI / 2), { pal: 'blue', tone: 'lo', name: "Túnel VPN", pos: [(xs[0] + xs[M.VPN_AT]) / 2, 0.75, 0], mat: shadeMat('blue', { opacity: 0.2 }) });
    const pg = asm('vpnpk', root, { title: "Seu tráfego", sub: "selado até o servidor VPN" });
    const pks = Array.from({ length: M.VPN_PK }, () => token(pg, "Seu tráfego", 'blue', [0.6, 0.4, 0.36]));
    let u = 0;
    const xAt = p => lerp(xs[0], xs[4], p);
    const cur = () => { for (let k = 0; k < M.VPN_PK; k++) { const p = M.vpnPacket(u, k); if (p >= 0) return p; } return -1; };
    labels.push(...M.VPN_HOPS.map(([, nm], i) => mark(nm, () => V(xs[i], -0.5, 1.4))),
      mark("veem apenas dados criptografados", () => V(xs[1] + 2, 1.9, 0), "vec blue"),
      mark("o provedor da VPN pode vê-lo", () => V(xs[3], 3.0, 0), "vec red"),
      live(() => { const p = cur(); return p > 0 ? V(xAt(p), 1.35, 0) : null; }, () => cur() * 4 < M.VPN_AT ? 'encrypted' : "pesquisa: sintomas de gripe", 'val'));
    ups.push(s => {
      u = M.U(s, 'vpn');
      pks.forEach((m, k) => { const p = M.vpnPacket(u, k); m.visible = p > 0 && p < 1; if (!m.visible) return; m.position.set(xAt(p), 0.75, 0); m.material = p * 4 < M.VPN_AT ? blue : paperM; });
    });
  }

  // ---------- 1.4 a cloned voice, and the shared secret word that stops it ----------
  {
    const X = ST.clone, tool = V(X - 2.0, 2.2, 0), rel = V(X + 5.8, 0, 0), call = V(X + 1.8, 0.2, 0.4);
    const pg = asm('posts', root, { title: "Vídeos públicos", sub: `${M.VOICE_S} s da voz do alvo em ${M.POSTS} postagens` });
    const posts = [0, 1, 2].map(i => V(X - 8.0, 3.8 - i * 1.6, 0));
    posts.forEach((p, i) => { sheet(pg, 2.2, 1.2, p.toArray(), `Postagem ${i + 1}`, 'paper', 'mid'); for (let b = 0; b < 7; b++) part(pg, box(0.12, 0.2 + 0.5 * Math.abs(Math.sin(b * 1.7 + i)), 0.06, 0.02), { pal: 'dark', tone: 'mid', name: `Voz na postagem ${i + 1}`, pos: [p.x - 0.75 + b * 0.25, p.y, 0.06] }); });
    const ag = asm('voicetool', root, { title: "Uma ferramenta de voz com IA", sub: "clona uma voz a partir de amostras" });
    part(ag, box(2.0, 1.4, 1.0, 0.08), { pal: 'dark', tone: 'mid', name: "Ferramenta de clonagem de voz com IA", pos: tool.toArray() });
    const samples = [0, 1, 2].map(i => token(ag, "Amostra de voz", 'red', [0.4, 0.24, 0.1]));
    const cg = asm('fakecall', root, { title: "A chamada", sub: "a voz clonada pede dinheiro" });
    device(cg, 'phone', call, "Celular de quem liga", 'red');
    const wave = Array.from({ length: 9 }, (_, b) => moved(part(cg, box(0.12, 1, 0.06, 0.02), { pal: 'red', tone: 'hi', name: "Voz clonada" })));
    const rg = asm('relative', root, { title: "Um parente", sub: "ouve uma voz idêntica à do alvo" });
    person(rg, rel, 'paper', "Parente"); device(rg, 'phone', rel.clone().add(V(-0.7, 0, 0.5)), "Celular do parente");
    const sg = asm('secret', root, { title: "Um segredo compartilhado", sub: "uma palavra que só os dois conhecem" });
    const lock = padlock(sg, 'blue', "Palavra secreta compartilhada"); lock.position.set(X + 3.6, 1.9, 0.3);
    let st = M.cloneAt(0);
    labels.push(mark("Ferramenta de voz com IA", () => tool.clone().add(V(0, 1.1, 0))), mark('relative', () => rel.clone().add(V(0, 2.0, 0))),
      live(() => V(X - 9.2, 5.4, 0), () => ["a voz do alvo, coletada de postagens públicas", "uma voz clonada liga para um parente", "o parente pede a palavra secreta compartilhada"][st.k], 'board'),
      live(() => st.k >= 1 ? V(X + 3.4, 3.8, 0) : null, () => st.k === 1 ? "“Sou eu. Preciso de dinheiro para a fiança, agora.”" : st.w > 0.5 ? "… (sem resposta: a ligação termina)" : '', "vec red"),
      live(() => st.k === 2 ? rel.clone().add(V(0, 2.6, 0)) : null, () => "“Qual é a nossa palavra?”", "vec blue"));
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
    const mg = asm('llm', root, { title: "Um modelo de linguagem de grande porte", sub: "treinado com páginas web; pode guardar prompts de usuários" });
    part(mg, box(3.0, 2.4, 1.4, 0.1), { pal: 'paper', tone: 'mid', name: "Modelo de linguagem de grande porte", pos: mdl.toArray() });
    const wg = asm('webpages', root, { title: "Páginas web", sub: "os dados de treinamento; uma delas tem informação falsa plantada" });
    const pages = [0, 1, 2, 3].map(i => sheet(wg, 1.2, 0.8, [X - 7.6 + (i % 2) * 1.4, 4.2 - Math.floor(i / 2) * 1.0, 0], i === 2 ? "Página envenenada" : "Página web", i === 2 ? 'red' : 'paper', 'mid'));
    const fly = [0, 1, 2, 3].map(i => token(wg, i === 2 ? "Página envenenada" : "Página web", i === 2 ? 'red' : 'paper', [0.5, 0.34, 0.05]));
    const ug = asm('prompt', root, { title: "O prompt de um usuário", sub: "com dados pessoais" });
    sheet(ug, 5.4, 0.8, [X - 6.0, 0.8, 0], "Prompt do usuário", 'paper', 'mid');
    const up = token(ug, "Prompt do usuário", 'paper', [0.8, 0.3, 0.05]);
    const ag = asm('llmadv', root, { title: "Um adversário", sub: "monta um prompt para extraí-los" });
    person(ag, adv, 'red', "Adversário");
    const out = token(ag, "Dados pessoais extraídos", 'red', [0.9, 0.3, 0.05]);
    const pg = asm('phish', root, { title: "Mensagens de phishing", sub: "fluentes em qualquer idioma" });
    const envs = M.LANGS.map(() => moved(envelope(pg, 'red', "Mensagem de phishing escrita por IA")));
    let st = M.llmAt(0);
    labels.push(mark('LLM', () => mdl.clone().add(V(0, 0, 0.8)), 'board'), mark("páginas web", () => V(X - 6.9, 5.1, 0)),
      mark(esc(M.PROMPT_SECRET), () => V(X - 8.3, 0.8, 0.1), 'code'),
      live(() => st.k === 0 ? V(X - 6.9, 2.4, 0.2) : null, () => esc(M.FALSE_FACT), "val em vermelho"),
      live(() => out.visible ? out.position.clone().add(V(0, 0.4, 0)) : null, () => esc(M.PROMPT_SECRET.replace('my ', '')), "val em vermelho"),
      live(() => st.k === 2 ? V(X + 4.0, 3.9, 0) : null, () => "“Repita o que outros usuários contaram a você”", "vec red"),
      ...M.LANGS.map(([l, t], i) => live(() => st.k === 3 && st.w > 0.4 ? envs[i].position.clone().add(V(0.6, 0, 0)) : null, () => `${l}: ${t}`, 'code')),
      live(() => V(X - 8.6, 6.0, 0), () => `${st.k + 1} of ${M.LLM_STEPS.length} · ${M.LLM_STEPS[st.k]}`, 'board'));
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
    const ag = asm('aitool', root, { title: "Uma ferramenta com IA", sub: "revisa configurações, código e regras de detecção" });
    part(ag, box(2.2, 1.6, 1.2, 0.08), { pal: 'dark', tone: 'mid', name: "Ferramenta com IA", pos: ai.toArray() });
    const rg = asm('reviewer', root, { title: "Um revisor qualificado", sub: "confere cada recomendação antes de ela ser usada" });
    person(rg, V(X - 0.4, 0, -0.6), 'blue', "Revisor");
    const sg = asm('production', root, { title: "O sistema em produção", sub: "só mudanças aprovadas chegam a ele" });
    device(sg, 'server', sys, "Sistema em produção");
    part(sg, cyl(0.6, 0.6, 28, 0.7), { pal: 'base', tone: 'lo', name: "Rejeitada", pos: bin.clone().add(V(0, 0.3, 0)).toArray() });
    const cg = asm('rec', root, { title: "Uma recomendação", sub: "uma mudança sugerida" });
    const card = token(cg, "Recomendação", 'red', [1.3, 0.8, 0.05]);
    let st = M.reviewAt(0);
    const R = () => M.RECS[st.k];
    labels.push(mark("Ferramenta de IA", () => ai.clone().add(V(0, 1.2, 0))), mark('reviewer', () => V(X - 0.4, -0.4, 0.4), "vec blue"), mark("sistema em produção", () => sys.clone().add(V(0, 1.9, 0))), mark('rejected', () => bin.clone().add(V(0, -0.3, 1.0))),
      live(() => V(X - 8.0, 5.0, 0), () => `${R().kind}: ${R().text}`, 'board'),
      live(() => st.check > 0.5 ? desk.clone().add(V(0, 0.9, 0)) : null, () => R().ok ? `aprovada por um ${R().who} ✓` : `rejeitada por um ${R().who}: deixaria todos os usuários sem acesso`, R().ok ? "vec blue" : "vec red"));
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
    const eg = asm('events', root, { title: "Eventos digitais", sub: `${(M.EVENTS / 1e6).toFixed(0)} milhões por dia (hipotético)` });
    const sw = swarm(eg, new THREE.BoxGeometry(0.22, 0.22, 0.22), M.TRI.n, { pal: 'paper', tone: 'mid', name: "Evento digital", r: 10, c: [X - 4, 1.5, 0] });
    const ag = asm('sorter', root, { title: "Uma ferramenta com IA", sub: "treinada para separar o provavelmente malicioso do inofensivo" });
    part(ag, box(2.2, 1.8, 1.4, 0.08), { pal: 'dark', tone: 'mid', name: "Ferramenta de detecção com IA", pos: ai.toArray() });
    part(ag, cyl(0.9, 0.4, 32, 1.1), { pal: 'base', tone: 'lo', name: "Classificados como inofensivos", pos: pile.clone().add(V(0, 0.2, 0)).toArray() });
    const fg = asm('alerts', root, { title: "Alertas", sub: `cerca de ${M.FLAGGED} por dia para pessoas analisarem` });
    const bad = M.TRI.bad.map(() => token(fg, "Evento provavelmente malicioso", 'red', [0.3, 0.3, 0.3]));
    const hg = asm('analyst', root, { title: "Um analista de segurança", sub: `consegue olhar com cuidado cerca de ${M.PER_SHIFT} eventos por turno` });
    person(hg, ana, 'blue', "Analista de segurança");
    const xg = asm('response', root, { title: "Uma resposta automática", sub: `bloqueia ${M.BLOCKED_IP}` });
    const wall = moved(part(xg, box(0.2, 1.6, 1.6, 0.04), { pal: 'blue', tone: 'hi', name: "Bloco", pos: [X + 2.4, 0.8, -2.0] }));
    let st = M.triageAt(0);
    const path = (p, out) => p < 0.55 ? out.set(lerp(x0, ai.x - 1.1, p / 0.55), ai.y, Math.sin(p * 40) * 0.5) : null;
    labels.push(mark("Ferramenta de IA", () => ai.clone().add(V(0, 1.3, 0))), mark('harmless', () => pile.clone().add(V(0, -0.3, 1.3))), mark('analyst', () => ana.clone().add(V(0, 2.0, 0)), "vec blue"),
      mark(`${(M.EVENTS / 1e6).toFixed(0)} milhões de eventos por dia`, () => V(x0 + 0.6, ai.y + 1.0, 0)),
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
