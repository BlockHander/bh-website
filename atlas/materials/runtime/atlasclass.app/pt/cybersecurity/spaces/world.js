// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Spaces are floor plans
// on the table: paper walls, doors that swing on their hinges, people as paper pawns; networks are CSP's devices and
// links; ratings and logs stand on graph paper.
// Color code: red is what the page is about: the adversary and the attack (the tailgater, the lit tactic, the attacker's
// packets and stolen data, the risk and its rating, the broken principle, the long door opening). Blue is the defense
// and the legitimate: the employee, the lock, the control, the insurer, the cameras and sensors, the guards, the normal
// door openings. Grey (dark) is neither.
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { codeLabels } from '../cs.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { plan: 0, pressure: 50, foes: 90, phases: 130, triple: 170, matrix: 210, respond: 250, cia: 290, grid: 330, rings: 370, door: 410, snoop: 450, ports: 490, desk: 530, site: 570, doorlog: 610 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
const moved = m => { m.userData.home = null; return m; };
const LIFT = 0.14;
const deg = Math.PI / 180;
const paintAll = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); });
// a solid with its own fading material, faded with .fade(a)
function fader(parent, geo, pal, name, opts = {}) {
  const mat = shadeMat(pal, { opacity: 0.999 });
  const m = moved(part(parent, geo, { pal, name, mat, ...opts }));
  m.fade = a => { mat.uniforms.uOpacity.value = a; m.visible = a > 0.02; };
  return m;
}

// a person: a paper pawn standing at its foot. .paint(pal) recolours it
function person(parent, pal, name, s = 1) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.3 * s, 0.8 * s, 24, 0.19 * s), { pal, tone: 'hi', name, pos: [0, 0.4 * s, 0] });
  part(g, new THREE.SphereGeometry(0.19 * s, 20, 14), { pal, tone: 'hi', name, pos: [0, 1.04 * s, 0] });
  g.paint = p => paintAll(g, p);
  return g;
}
// a computing device standing on the table at pos (its foot): laptop, server, router (CSP's)
function device(parent, kind, pos, name, pal = 'paper') {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'server') { P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); }
  g.userData.top = { laptop: 0.9, server: 1.5, router: 0.75 }[kind] || 0.8;
  g.paint = p => paintAll(g, p);
  return g;
}
// a network on the table: G.at [x, y] → world (ox + kx, 0, −ky)
function network(parent, G, ox, { k = 1, name = id => `Roteador ${id}` } = {}) {
  const at = (id, h = 0) => V(ox + G.at[id][0] * k, h, -G.at[id][1] * k);
  const links = {}, nodes = {};
  for (const [a, b] of G.links) { const m = rod(parent, { r: 0.045, pal: 'dark', tone: 'mid', name: `Enlace ${a}–${b}` }); setRod(m, at(a, LIFT), at(b, LIFT)); links[`${a}-${b}`] = m; }
  for (const id in G.at) nodes[id] = device(parent, (G.kind && G.kind[id]) || 'router', at(id), name(id));
  return { at, links, nodes };
}
// a packet: a small block that update() moves
function packet(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) { return moved(part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name })); }
// a point along a list of world points, u in 0..1 by length
function alongPts(pts, u) {
  const L = pts.slice(1).reduce((s, p, i) => s + p.distanceTo(pts[i]), 0);
  let d = Math.min(Math.max(u, 0), 1) * L;
  for (let i = 1; i < pts.length; i++) { const l = pts[i].distanceTo(pts[i - 1]); if (d <= l || i === pts.length - 1) return pts[i - 1].clone().lerp(pts[i], l ? Math.min(d / l, 1) : 0); d -= l; }
  return pts[0].clone();
}
// a wall from plan point a to b (plan → world by P), h tall
function wall(parent, P, a, b, { h = 0.8, t = 0.16, pal = 'paper', tone = 'mid', name = "Parede" } = {}) {
  const A = P(a[0], a[1]), B = P(b[0], b[1]), L = A.distanceTo(B);
  const m = part(parent, box(L + t, h, t, 0.02), { pal, tone, name, pos: [(A.x + B.x) / 2, h / 2, (A.z + B.z) / 2] });
  m.rotation.y = -Math.atan2(B.z - A.z, B.x - A.x);
  return m;
}
// a door leaf swinging on its hinge: .swing(angle) sets the rotation about y (0 points the leaf along +x)
function leaf(parent, hinge, len, name, { h = 0.8, pal = 'paper' } = {}) {
  const g = new THREE.Group(); g.position.copy(hinge); parent.add(g);
  part(g, box(len, h * 0.96, 0.08, 0.02), { pal, tone: 'hi', name, pos: [len / 2, h * 0.48, 0] });
  g.swing = a => { g.rotation.y = a; };
  return g;
}
// a padlock: body and a shackle (CSP's)
function padlock(parent, pal, name, s = 1) {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(0.62 * s, 0.5 * s, 0.24 * s, 0.05 * s), { pal, tone: 'hi', name });
  part(g, new THREE.TorusGeometry(0.19 * s, 0.05 * s, 10, 24, Math.PI), { pal: 'dark', tone: 'hi', name: `${name}: cadeado`, pos: [0, 0.25 * s, 0] });
  return g;
}
// a flat sector on the floor (a camera's field of view): centre, aim and half-angle in degrees, radius
function sector(parent, c, aimDeg, halfDeg, r, pal, name) {
  const g = new THREE.CircleGeometry(r, 28, (aimDeg - halfDeg) * deg, 2 * halfDeg * deg).rotateX(-Math.PI / 2);
  const mat = shadeMat(pal, { opacity: 0.999 });
  const m = moved(part(parent, g, { pal, tone: 'faint', name, pos: [c.x, 0.06, c.z], mat }));
  m.fade = a => { mat.uniforms.uOpacity.value = a; m.visible = a > 0.02; };
  m.tint = p => { const [top, light, dark] = { red: [COLOR.redLo, COLOR.red, COLOR.redDark], blue: [COLOR.blueLo, COLOR.blueMid, COLOR.blue] }[p]; mat.uniforms.uTop.value.set(top); mat.uniforms.uLight.value.set(light); mat.uniforms.uDark.value.set(dark); };
  return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- the office floor plan: the opener (tailgating), 2.2 physical risk, 2.4 detection ----------
  {
    const ox = ST.plan, P = (x, y, h = 0) => V(ox + x, h, -y), Pa = (p, h = 0) => P(p[0], p[1], h);
    const og = asm('office', root, { title: "O escritório", sub: "um saguão, um escritório aberto, um corredor e uma sala de servidores (hipotético)" });
    part(og, box(18.4, 0.06, 11.4, 0.02), { pal: 'base', tone: 'faint', name: "Chão", pos: [ox, -0.03, 0] });
    for (const [a, b] of M.WALLS) wall(og, P, a, b);
    for (const [x, y] of M.DESKS) { part(og, box(1.7, 0.5, 0.8, 0.03), { pal: 'paper', tone: 'lo', name: "Carteira", pos: [ox + x, 0.25, -y] }); device(og, 'laptop', P(x, y + 0.05, 0.5), "Laptop").scale.setScalar(0.6); }
    part(og, box(2.2, 0.6, 0.9, 0.03), { pal: 'paper', tone: 'lo', name: "Balcão da recepção", pos: Pa(M.RECEPTION, 0.3).toArray() });
    const recPC = device(og, 'laptop', Pa(M.RECEPTION, 0.6), "Computador da recepcionista"); recPC.scale.setScalar(0.6);
    part(og, box(1.6, 0.9, 0.7, 0.03), { pal: 'paper', tone: 'lo', name: "Arquivo", pos: [ox + 7.6, 0.45, 3.6] });
    part(og, box(2.0, 0.5, 1.2, 0.03), { pal: 'paper', tone: 'lo', name: "Mesa", pos: [ox - 6.5, 0.25, -3.0] });
    const sg = asm('serverroom', root, { title: "A sala de servidores", sub: "dados de clientes; sem tranca na porta" });
    for (const r of M.RACKS) device(sg, 'server', Pa(r), "Rack de servidores");
    const d2 = leaf(sg, Pa(M.D2.hinge), M.D2.len, "Porta da sala de servidores (sem tranca)");
    const bg = asm('badgedoor', root, { title: "A porta com crachá", sub: "um crachá a abre para quem vem logo atrás" });
    const d1 = leaf(bg, Pa(M.D1.hinge), M.D1.len, "Porta com crachá");
    part(bg, box(0.16, 0.3, 0.06, 0.02), { pal: 'dark', tone: 'hi', name: "Leitor de cartão", pos: Pa(M.READER, 0.6).toArray() });
    const pg = asm('people', root, { title: "Duas pessoas", sub: "um funcionário e um adversário logo atrás" });
    const emp = person(pg, 'blue', "Funcionário", 0.85), adv = person(pg, 'red', "Adversário", 0.85);
    // 2.2: the risk zones (look.risk)
    const rz = asm('riskzones', root, { title: "Riscos físicos", sub: "alto, moderado e baixo, neste escritório" });
    const zones = [[[4.1, 1.1], [8.9, 5.4], 'red', 0.4], [[-8.9, -2.6], [-4.1, 0.4], 'red', 0.2], [[-3.9, -5.4], [3.9, 5.4], 'dark', 0.16]].map(([a, b, pal, op]) => {
      const m = fader(rz, box(b[0] - a[0], 0.04, b[1] - a[1], 0.01), pal, "Zona de risco", { tone: 'faint', pos: [ox + (a[0] + b[0]) / 2, 0.03, -(a[1] + b[1]) / 2] }); m.op = op; return m; });
    // 2.4: cameras with their fields of view, the motion sensor, a stationary and a patrolling guard (look.detect)
    const cg = asm('cameras', root, { title: "Câmeras", sub: "nos pontos de entrada e de saída e na sala de servidores" });
    const cams = M.CAMS.map(c => { const at = P(c[1], c[2]); const body = moved(part(cg, box(0.4, 0.26, 0.26, 0.04), { pal: 'blue', tone: 'hi', name: cap(c[0]), pos: [at.x, 1.0, at.z] })); body.rotation.y = c[3] * deg; return { c, body, cone: sector(cg, at, c[3], c[4], c[5], 'blue', `${cap(c[0])}: campo de visão`) }; });
    const mg = asm('motion', root, { title: "Sensor de movimento", sub: "na sala de servidores, onde ninguém deveria se mover" });
    const ms = moved(part(mg, new THREE.SphereGeometry(0.26, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'blue', tone: 'hi', name: "Sensor de movimento", pos: Pa(M.MOTION, 0.9).toArray() }));
    const gg = asm('guards', root, { title: "Seguranças", sub: "um fixo no saguão, um em ronda do lado de fora" });
    const g1 = person(gg, 'blue', "Segurança fixo", 0.85), g2 = person(gg, 'blue', "Segurança em ronda", 0.85);
    g1.position.copy(Pa(M.GUARD));
    let t = 0, look = {}, seen = [];
    const det = () => (look.detect || 0) > 0.5, risk = () => (look.risk || 0) > 0.5, opener = () => !det() && !risk();
    const pplOn = () => !risk() && t > M.PLAN_FADE[0] && t < M.PLAN_FADE[1];
    labels.push(...M.ROOMS.map(([n, x, y]) => mark(n, () => P(x, y, 0.1))),
      live(() => pplOn() && !det() ? emp.position.clone().add(V(0, 1.55, 0)) : null, () => det() ? 'employee' : t > 5.5 && t < 7.4 ? "funcionário: sem perceber" : 'employee', "vec blue"),
      live(() => pplOn() ? adv.position.clone().add(V(0, 1.55, 0)) : null, () => 'adversary', "vec red"),
      live(() => opener() ? P(-5.3, -3.9, 0.3) : null, () => "porta com crachá", 'mark'),
      live(() => opener() && t > 13 ? Pa(M.D2.hinge, 1.5).add(V(0.5, 0, 0)) : null, () => "sem tranca", "vec red"),
      live(() => risk() ? P(6.5, 3.0, 0.2) : null, () => "risco alto", "vec red"), live(() => risk() ? P(-6.5, -0.6, 1.6) : null, () => "risco moderado", "vec red"), live(() => risk() ? P(0, 1.3, 0.2) : null, () => "risco baixo", "vec grey"),
      live(() => risk() ? P(6.5, 1.0, 1.4) : null, () => "sem tranca", 'mark'), live(() => risk() ? P(6.5, -0.15, 0.2) : null, () => "corredor sem monitoramento", 'mark'),
      live(() => risk() ? Pa(M.RECEPTION, 1.25).add(V(0.9, 0, 0)) : null, () => "portas USB, Wi-Fi", 'mark'), live(() => risk() ? P(-0.7, -1.9, 0.6) : null, () => "sem cabos de segurança", 'mark'),
      ...M.CAMS.flatMap((c, i) => [
        live(() => det() && !seen[i] ? P(c[1], c[2], 1.5) : null, () => c[0], 'mark'),
        live(() => det() && seen[i] ? P(c[1], c[2], 1.5) : null, () => "vê o adversário", "vec red")]),
      live(() => det() ? P(4.5, 5.9, 1.4) : null, () => t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "sensor de movimento: alarme" : "sensor de movimento", "vec blue"),
      live(() => det() ? g1.position.clone().add(V(0, 1.55, 0)) : null, () => "segurança fixo", "vec blue"),
      live(() => det() ? g2.position.clone().add(V(0, 1.55, 0)) : null, () => "segurança em ronda", "vec blue"));
    ups.push((s, lk) => {
      look = lk; t = det() ? M.T(s, 'plandetect') : M.T(s, 'plan');
      const on = pplOn();
      emp.visible = adv.visible = on;
      if (on) { emp.position.copy(Pa(M.kf(M.EMP, t))); adv.position.copy(Pa(M.kf(M.ADV, t))); }
      d1.swing(Math.PI / 2 * (1 - M.kf(M.D1_OPEN, t)[0]));
      d2.swing(risk() ? 0 : Math.PI / 2 * M.kf(M.D2_OPEN, t)[0]);
      const r = look.risk || 0, d = look.detect || 0;
      zones.forEach(z => z.fade(r * z.op));
      const p = M.kf(M.ADV, t);
      seen = cams.map(({ c }) => on && M.inCam(c, p));
      cams.forEach(({ body, cone }, i) => { body.visible = d > 0.02; cone.fade(d * (seen[i] ? 0.42 : 0.2)); cone.tint(seen[i] ? 'red' : 'blue'); });
      ms.visible = d > 0.02; ms.material = shadeMat(on && t >= M.T_MOTION ? 'red' : 'blue');
      g1.visible = g2.visible = d > 0.5; g2.position.copy(Pa(M.patrolAt(t)));
    });
  }

  // ---------- 2.1 social engineering: one message, its tactics lit line by line ----------
  {
    const ox = ST.pressure, x0 = ox - 4.6, y0 = 3.7, lh = 0.6;
    const mg = asm('message', root, { title: "A mensagem", sub: "hipotético, de “Dana, suporte de TI”" });
    part(mg, box(11.4, 6.2, 0.1, 0.03), { pal: 'board', tone: 'lo', name: "Mensagem", pos: [ox + 1.0, 1.7, -0.1] });
    part(mg, box(11.4, 0.04, 0.02, 0.01), { pal: 'dark', tone: 'lo', name: "Mensagem", pos: [ox + 1.0, y0 + 0.32, 0] });
    const cg = asm('cue', root, { title: "A tática", sub: "a linha acesa agora" });
    const bar = fader(cg, unitBox, 'red', "A linha acesa", { tone: 'faint' });
    let st = M.pressureAt(0);
    labels.push(mark("De: Dana, suporte de TI     Assunto: Migração de caixa de e-mail", () => V(x0, y0 + 0.62, 0.05), 'code'),
      ...codeLabels(M.PRESSURE.map(p => p[1]), [x0, y0 - 0.1, 0.05], { lh, now: () => (st.on > 0.3 ? st.line : -1) }),
      live(() => st.on > 0.3 ? V(x0 + 9.0, y0 - 0.1 - st.line * lh, 0.05) : null, () => M.PRESSURE[st.line][0], "vec red"),
      live(() => st.on > 0.3 ? V(ox + 1.0, -1.85, 0.05) : null, () => M.PRESSURE[st.line][2], 'board'));
    ups.push(s => {
      st = M.pressureAt(M.T(s, 'pressure'));
      bar.scale.set(8.9, 0.46, 0.04); bar.position.set(x0 + 4.35, y0 - 0.1 - st.line * lh, 0.0); bar.fade(st.on * 0.28);
    });
  }

  // ---------- 2.1 five adversaries, each with its motive; the insider inside the organization's wall ----------
  {
    const ox = ST.foes, xs = [-6.8, -3.4, 0, 3.4, 6.8].map(x => ox + x);
    const og = asm('org', root, { title: "A organização", sub: "alcançada por dentro só com credenciais" });
    const W = [[[-1.7, -1.7], [1.7, -1.7]], [[1.7, -1.7], [1.7, 1.7]], [[1.7, 1.7], [-1.7, 1.7]], [[-1.7, 1.7], [-1.7, -1.7]]];
    for (const [a, b] of W) wall(og, (x, y) => V(xs[2] + x, 0, -y), a, b, { h: 0.6, pal: 'blue', tone: 'lo', name: "O muro da organização" });
    const fg = asm('foes', root, { title: "Adversários", sub: "cinco tipos, cinco motivos" });
    const pawns = xs.map((x, i) => { const p = person(fg, 'dark', cap(M.FOES[i][0])); p.position.set(x, 0, 0.2); return p; });
    // what each goes after or uses
    const tool = device(fg, 'laptop', V(xs[0] + 1.0, 0, 0.9), "Ferramenta de ataque baixada"); tool.scale.setScalar(0.7);
    part(fg, cyl(0.04, 1.6, 8), { pal: 'dark', tone: 'mid', name: "Cartaz de protesto", pos: [xs[1] + 0.9, 0.8, 0.6] });
    part(fg, box(1.1, 0.7, 0.06, 0.02), { pal: 'paper', tone: 'mid', name: "Cartaz de protesto", pos: [xs[1] + 0.9, 1.6, 0.6] });
    part(fg, box(0.36, 0.5, 0.04, 0.02), { pal: 'paper', tone: 'hi', name: "Crachá legítimo", pos: [xs[2] + 0.42, 0.62, 0.55] });
    part(fg, cyl(0.55, 0.7, 28), { pal: 'paper', tone: 'mid', name: "Caixa d’água", pos: [xs[3] + 1.1, 1.6, -0.2] });
    for (const [dx, dz] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) part(fg, cyl(0.04, 1.25, 8), { pal: 'dark', tone: 'mid', name: "Caixa d’água", pos: [xs[3] + 1.1 + dx, 0.62, -0.2 + dz] });
    part(fg, box(0.8, 1.0, 0.1, 0.02), { pal: 'paper', tone: 'mid', name: "Arquivos criptografados (ransomware)", pos: [xs[4] + 1.0, 0.5, 0.4] });
    padlock(fg, 'dark', "Cadeado do resgate", 0.6).position.set(xs[4] + 1.0, 0.55, 0.5);
    let st = M.foesAt(0);
    labels.push(...M.FOES.map(([n], i) => mark(n, () => V(xs[i], -0.2, 2.4))),
      live(() => st.on > 0.4 ? V(xs[st.k], -0.2, 3.3) : null, () => M.FOES[st.k][1], "vec red"),
      live(() => st.on > 0.4 ? V(ox, 3.6, -1.5) : null, () => M.FOES[st.k][2], 'mark'));
    ups.push(s => { st = M.foesAt(M.T(s, 'foes')); pawns.forEach((p, i) => p.paint(i === st.k && st.on > 0.4 ? 'red' : 'dark')); });
  }

  // ---------- 2.1 the phases of an attack on a small network ----------
  {
    const G = M.NETP, ox = ST.phases, k = 0.9;
    const ng = asm('netp', root, { title: "Uma rede pequena", sub: "hipotético: estações de trabalho e servidores atrás de um roteador" });
    part(ng, box(12.4, 0.04, 7.4, 0.02), { pal: 'base', tone: 'faint', name: "A rede da organização", pos: [ox + 1.6 * k, 0.0, 0] });
    const net = network(ng, G, ox, { k, name: id => M.NAMES_P[id] });
    const ig = asm('intrusion', root, { title: "A intrusão", sub: "uma fase por vez" });
    const pk = packet(ig, "Pacote do adversário");
    const sheets = [0, 1, 2].map(i => packet(ig, ["Página de funcionários", "Postagem em rede social", "Anúncio de vaga"][i], 'paper', [0.5, 0.06, 0.66]));
    const c2 = rod(ig, { r: 0.07, pal: 'red', tone: 'hi', name: "Canal de comando e controle (C2)" }); c2.userData.home = null;
    const loot = [0, 1, 2].map(i => packet(ig, "Dados exfiltrados", 'red', [0.36, 0.36, 0.36]));
    const lg = asm('logs', root, { title: "Os logs", sub: "o que aconteceu, até serem editados" });
    let st = M.phasesAt(0), t = 0;
    const route = ids => ids.map(id => net.at(id, 0.55));
    const R1 = route(['X', 'F', 'W']), R3 = route(['W', 'A']), R4 = route(['D', 'A', 'W', 'F', 'X']), RC = route(['W', 'F', 'X']);
    const logAt = V(ox + 1.4, 0, 4.3);
    const shown = i => st.k >= i + 1 && !(st.k === 5 && st.w > 0.2 + i * 0.16);
    labels.push(...Object.keys(G.at).map(id => mark(M.NAMES_P[id].toLowerCase(), () => net.at(id).add(V(0, -0.4, 1.0)))),
      ...M.LOGS.map((l, i) => live(() => shown(i) ? V(logAt.x - 2.6, 0.1, logAt.z + 0.42 * i) : null, () => l, 'code')),
      mark("o servidor de logs registra", () => V(logAt.x - 2.6, 0.1, logAt.z - 0.5), 'mark'),
      live(() => V(ox - 7.4, 3.4, -3.5), () => `${st.k + 1}. ${M.PHASES[st.k][0]}`, 'board'),
      live(() => V(ox - 4.2, 2.75, -3.5), () => M.PHASES[st.k][1], 'mark'),
      live(() => st.k === 2 ? RC[1].clone().add(V(0, 0.6, -0.6)) : null, () => 'C2', "vec red"),
      live(() => st.k >= 3 && st.k <= 4 ? net.at('A', 2.0) : null, () => "privilégios de administrador", "vec red"),
      live(() => st.k === 0 ? net.at('X', 1.7) : null, () => 'OSINT', "vec red"));
    ups.push(s => {
      t = M.T(s, 'phases'); st = M.phasesAt(t);
      const { k: ph, w } = st, on = st.on;
      net.nodes.W.paint(ph >= 1 && (ph > 1 || w > 0.6) ? 'red' : 'paper');
      net.nodes.A.paint(ph >= 3 && (ph > 3 || w > 0.6) ? 'red' : 'paper');
      sheets.forEach((m, i) => { const u = M.smooth((w - 0.15 - i * 0.12) / 0.4); m.visible = ph === 0 && on > 0.05; m.position.copy(net.at(['F', 'W', 'A'][i], 1.0).lerp(net.at('X', 1.1 + i * 0.12), u)); });
      pk.visible = (ph === 1 || ph === 3) && on > 0.05 && w < 0.7;
      if (pk.visible) pk.position.copy(alongPts(ph === 1 ? R1 : R3, w / 0.6));
      c2.visible = ph === 2 && on > 0.05; if (c2.visible) { const a = net.at('W', 0.9), b = net.at('X', 0.9); setRod(c2, a, a.clone().lerp(b, Math.min(1, w / 0.3))); }
      loot.forEach((m, i) => { const u = (w - 0.12 - i * 0.18) / 0.5; m.visible = ph === 4 && u > 0 && u < 1 && on > 0.05; if (m.visible) m.position.copy(alongPts(R4, u)); });
    });
  }

  // ---------- 2.1 a threat, a vulnerability, an asset: no lock, then a lock ----------
  {
    const ox = ST.triple, R = M.ROOM, P = (x, y, h = 0) => V(ox + x, h, -y);
    const vg = asm('vuln', root, { title: "A vulnerabilidade", sub: "uma porta sem tranca" });
    const ag = asm('asset', root, { title: "O ativo", sub: "um servidor com dados de clientes" });
    for (const [a, b] of [[[R.x0, R.y0], [R.x1, R.y0]], [[R.x1, R.y0], [R.x1, R.y1]], [[R.x1, R.y1], [R.x0, R.y1]], [[R.x0, R.y1], [R.x0, R.hinge + R.door]], [[R.x0, R.hinge], [R.x0, R.y0]]]) wall(ag, P, a, b);
    const srv = device(ag, 'server', P(...M.SERVER), "Servidor: dados de clientes");
    const door = leaf(vg, P(R.x0, R.hinge + R.door), R.door, "Porta");
    const tg = asm('threat', root, { title: "A ameaça", sub: "um adversário que quer os dados" });
    const adv = person(tg, 'red', "Adversário");
    const kg = asm('lock', root, { title: "Uma tranca", sub: "elimina a vulnerabilidade" });
    const lock = padlock(kg, 'blue', "Bloqueio", 0.8); lock.position.copy(P(R.x0 - 0.16, R.hinge + 0.3, 0.7));
    let st = M.tripleAt(0);
    labels.push(mark('asset', () => P(...M.SERVER, 2.0)), live(() => st.fade > 0.5 ? adv.position.clone().add(V(0, 1.7, 0)) : null, () => 'threat', "vec red"),
      live(() => st.open ? P(R.x0 - 0.5, R.hinge - 0.9, 1.4) : null, () => "vulnerabilidade: sem tranca", "vec red"),
      live(() => !st.open ? P(R.x0 - 0.5, R.hinge - 0.9, 1.4) : null, () => 'locked', "vec blue"),
      live(() => st.hit ? P(...M.SERVER, 2.6) : null, () => "risco: o ativo é comprometido", "vec red"),
      live(() => !st.open && st.fade > 0.5 && st.pos[0] > -2 ? adv.position.clone().add(V(-0.4, 2.3, 0)) : null, () => "barrado na porta", "vec grey"));
    ups.push(s => {
      st = M.tripleAt(M.T(s, 'triple'));
      adv.position.copy(P(...st.pos)); scaleIn(adv, st.fade);
      door.swing(Math.PI / 2 * (1 - st.door));
      lock.visible = st.lock > 0.02; lock.scale.setScalar(Math.max(st.lock, 0.01));
      srv.paint(st.hit ? 'red' : 'paper');
    });
  }

  // ---------- 2.1 likelihood × severity: a qualitative matrix; then the same risks as dollar columns (look.quant) ----------
  {
    const ox = ST.matrix, c = 2.3, cx = l => ox + (l - 1) * c, cy = s => 1.1 + s * c;
    const mg = asm('matrix', root, { title: "Uma matriz de risco", sub: "probabilidade na horizontal, gravidade na vertical" });
    part(mg, box(3 * c + 0.6, 3 * c + 0.6, 0.08, 0.02), { pal: 'board', tone: 'faint', name: "Matriz de risco", pos: [ox, cy(1), -0.2] });
    const op = [0.1, 0.24, 0.42, 0.66];
    const cells = [];
    for (let l = 0; l < 3; l++) for (let s = 0; s < 3; s++) { const m = fader(mg, box(c - 0.12, c - 0.12, 0.06, 0.03), 'red', `Célula: ${M.LIKE[l]}, gravidade ${M.SEV[s]}: ${M.rating(l, s)}`, { tone: 'lo', pos: [cx(l), cy(s), -0.12] }); m.op = op[M.RATINGS.indexOf(M.rating(l, s))]; cells.push(m); }
    const rg = asm('risks', root, { title: "Os riscos", sub: "uma clínica veterinária (hipotética)" });
    const toks = M.RISKS.map(r => packet(rg, `Risco ${r.n}: ${r.name}`, 'paper', [0.7, 0.7, 0.3]));
    const lg = asm('losses', root, { title: "Classificações quantitativas", sub: "perda anual estimada (hipotética)" });
    const H = 4.8, bx = i => ox + (i - 2) * 1.5, by = 0;
    const cols = M.RISKS_BY_LOSS.map(r => packet(lg, `Risco ${r.n}: $${r.loss.toLocaleString('en-US')} por ano`, 'red', [1, 1, 1]));
    let st = M.matrixAt(0), q = 0;
    labels.push(...[0, 1, 2].map(l => live(() => q < 0.5 ? V(cx(l), cy(0) - c / 2 - 0.35, 0) : null, () => M.LIKE[l], 'tick')),
      ...[0, 1, 2].map(s => live(() => q < 0.5 ? V(cx(0) - c / 2 - 0.2, cy(s), 0) : null, () => M.SEV[s], 'tick')),
      live(() => q < 0.5 ? V(ox + 0.4, cy(0) - c / 2 - 0.8, 0) : null, () => "probabilidade →", 'axis'), live(() => q < 0.5 ? V(cx(0) - c / 2 - 0.2, cy(2) + c / 2 + 0.3, 0) : null, () => "gravidade ↑", 'axis'),
      ...[0, 1, 2].flatMap(l => [0, 1, 2].map(s => live(() => q < 0.5 ? V(cx(l) - c / 2 + 0.15, cy(s) + c / 2 - 0.3, 0) : null, () => M.rating(l, s), 'mark'))),
      ...M.RISKS.map((r, i) => live(() => toks[i].visible ? toks[i].position.clone().add(V(0, 0, 0.3)) : null, () => `${r.n}`, 'val')),
      ...M.RISKS_BY_LOSS.map((r, i) => live(() => q > 0.5 ? V(bx(i), by + H * r.loss / M.LOSS_MAX + 0.35, 0.1) : null, () => `$${(r.loss / 1000)}k`, "vec red")),
      ...M.RISKS_BY_LOSS.map((r, i) => live(() => q > 0.5 ? V(bx(i), by - 0.35, 0.1) : null, () => `${r.n}`, 'val')),
      live(() => q > 0.5 ? V(ox, by - 0.95, 0.1) : null, () => "perda anual estimada, da maior para a menor", 'mark'));
    ups.push((s, look) => {
      st = M.matrixAt(M.T(s, 'matrix')); q = look.quant || 0;
      cells.forEach(m => m.fade(m.op * (1 - 0.85 * q)));
      M.RISKS.forEach((r, i) => {
        const m = toks[i], a = st.show[i] * (1 - q);
        m.visible = a > 0.02; m.scale.setScalar(Math.max(a, 0.01)); m.position.set(cx(r.l), cy(r.s), 0.1);
        m.material = shadeMat(i === st.lit && q < 0.5 ? 'red' : 'paper');
      });
      M.RISKS_BY_LOSS.forEach((r, i) => { const h = H * r.loss / M.LOSS_MAX * q; cols[i].visible = q > 0.02; cols[i].scale.set(1.0, Math.max(h, 0.01), 0.8); cols[i].position.set(bx(i), by + h / 2, 0.1); });
    });
  }

  // ---------- 2.1 one risk through avoid, transfer, mitigate and accept ----------
  {
    const ox = ST.respond, R = M.RESP, H = 4.4, hOf = v => H * v / R.start, xs = [-6.3, -2.1, 2.1, 6.3].map(x => ox + x);
    const sg = asm('stations', root, { title: "Quatro respostas", sub: M.RESPONSES.join(', ') });
    xs.forEach((x, i) => part(sg, box(3.2, 0.08, 2.4, 0.03), { pal: 'base', tone: 'lo', name: cap(M.RESPONSES[i]), pos: [x, 0.04, 0] }));
    // avoid: a gate the column would have to stop at, crossed out because the laptops are critical
    const gate = [[-1.1, 0], [1.1, 0]].map(([dx]) => part(sg, box(0.12, 2.2, 0.12, 0.02), { pal: 'dark', tone: 'mid', name: "Evitar: interromper a atividade", pos: [xs[0] + dx, 1.1, -1.0] }));
    part(sg, box(2.34, 0.12, 0.12, 0.02), { pal: 'dark', tone: 'mid', name: "Evitar: interromper a atividade", pos: [xs[0], 2.2, -1.0] });
    const cg = asm('riskcol', root, { title: "O risco", sub: `uma estimativa de $${R.start.toLocaleString('en-US')} por ano (hipotético)` });
    const col = packet(cg, "O risco", 'red', [1, 1, 1]), ghost = fader(cg, unitBox, 'red', "O risco no início", { tone: 'faint' });
    const ig = asm('insurer', root, { title: "A seguradora", sub: "assume parte do fardo" });
    part(ig, box(1.4, 1.0, 1.2, 0.03), { pal: 'blue', tone: 'mid', name: "Seguradora", pos: [xs[1] + 0.4, 0.5, -2.8] });
    const slice = packet(ig, "Risco transferido", 'red', [1, 1, 1]);
    const kg = asm('control', root, { title: "Os controles", sub: "criptografia e cabos de segurança" });
    const plate = packet(kg, "Controles de segurança", 'blue', [1.7, 0.16, 1.5]);
    let st = M.respondAt(0);
    const cx = () => xs[0] + (xs[1] - xs[0]) * st.x, top = () => hOf(st.left);
    labels.push(...M.RESPONSES.map((r, i) => mark(r, () => V(xs[i], -0.3, 1.9), 'board')),
      live(() => st.avoid > 0.5 ? V(xs[0], 2.8, -1.0) : null, () => "não é possível: os laptops são críticos", "vec grey"),
      live(() => st.fade > 0.5 ? V(cx() + 0.9, top() + 0.3, 0) : null, () => `$${(Math.round(st.left / 1000))}k`, "vec red"),
      live(() => st.tr > 0.98 ? V(xs[1] + 0.4, 1.0 + hOf(R.transfer) + 0.4, -2.8) : null, () => `seguradora: $${R.transfer / 1000}k`, "vec blue"),
      live(() => st.mi > 0.5 ? V(cx() - 1.1, top() + 0.55, 0) : null, () => `controles: −$${R.mitigate / 1000}k, custo $${R.control / 1000}k`, "vec blue"),
      live(() => st.accept > 0.5 ? V(xs[3], top() + 1.1, 0) : null, () => "risco residual: aceito", "vec red"));
    ups.push(s => {
      st = M.respondAt(M.T(s, 'respond'));
      const x = cx(), h = top(), f = st.fade;
      col.visible = f > 0.02; col.scale.set(1.2, Math.max(h, 0.01), 1.2 * Math.max(f, 0.01)); col.position.set(x, h / 2, 0);
      ghost.scale.set(1.24, H, 1.24); ghost.position.set(x, H / 2, 0); ghost.fade(0.14 * f);
      // the transferred slice lifts off the top and settles on the insurer
      const sh = hOf(R.transfer), u = st.tr;
      slice.visible = u > 0.01 && f > 0.02; slice.scale.set(1.2, sh, 1.2);
      slice.position.copy(V(x, H - sh / 2, 0).lerp(V(xs[1] + 0.4, 1.0 + sh / 2, -2.8), M.smooth(u))).add(V(0, Math.sin(Math.PI * u) * 1.2, 0));
      plate.visible = st.mi > 0.01 && f > 0.02; plate.position.set(x, h + 0.08, 0);
    });
  }

  // ---------- 2.1 the CIA triad: a record, and each principle broken in turn ----------
  {
    const ox = ST.cia, rr = 3.4, ang = [90, 210, 330].map(a => a * deg), vtx = i => V(ox + Math.cos(ang[i]) * rr, 0, -Math.sin(ang[i]) * rr);
    const rg = asm('record', root, { title: "Um registro de cliente", sub: "hipotético" });
    part(rg, cyl(1.0, 0.3, 40), { pal: 'base', tone: 'lo', name: "Pedestal", pos: [ox, 0.15, 0] });
    const rec = fader(rg, box(1.4, 1.8, 0.1, 0.02), 'paper', "Registro de cliente", { tone: 'hi', pos: [ox, 1.25, 0] });
    const cg = asm('cia', root, { title: "A tríade CIA", sub: "confidencialidade, integridade, disponibilidade" });
    const vs = [0, 1, 2].map(i => part(cg, cyl(0.7, 0.3, 32), { pal: 'paper', tone: 'mid', name: cap(M.CIA[i][0]), pos: vtx(i).add(V(0, 0.15, 0)).toArray() }));
    for (let i = 0; i < 3; i++) setRod(rod(cg, { r: 0.04, pal: 'dark', tone: 'lo', name: "A tríade" }), vtx(i).setY(0.16), vtx((i + 1) % 3).setY(0.16));
    const copy = packet(cg, "Uma cópia roubada", 'red', [1.4, 1.8, 0.1]);
    const thief = person(cg, 'red', "Pessoa não autorizada"); thief.position.copy(vtx(0).add(V(-2.4, 0, -0.2)));
    const user = person(cg, 'blue', "Usuário autorizado"); user.position.copy(vtx(2).add(V(1.4, 0, 0.4)));
    const reach = rod(cg, { r: 0.05, pal: 'blue', tone: 'hi', name: "Acesso" }); reach.userData.home = null;
    let st = M.ciaAt(0);
    labels.push(...M.CIA.map(([n], i) => mark(n, () => V(ox + Math.cos(ang[i]) * (rr + 1.5), 0.2, -Math.sin(ang[i]) * (rr + 1.2)), 'board')),
      live(() => V(ox - 0.5, 1.7, 0.1), () => `balance ${st.k === 1 && st.on > 0.5 ? M.CIA_VAL[1] : M.CIA_VAL[0]}`, 'val'),
      live(() => st.on > 0.5 ? V(ox, 3.6, 0) : null, () => `sem ${M.CIA[st.k][0]}: ${M.CIA[st.k][2]}`, "vec red"),
      live(() => st.k === 1 && st.on > 0.5 ? V(ox + 1.3, 1.7, 0.1) : null, () => 'changed', "vec red"),
      live(() => st.k === 2 && st.on > 0.5 ? user.position.clone().add(V(0, 1.8, 0)) : null, () => "não consegue alcançá-lo", "vec red"));
    ups.push(s => {
      st = M.ciaAt(M.T(s, 'cia'));
      vs.forEach((m, i) => { m.material = shadeMat(i === st.k && st.on > 0.3 ? 'red' : 'paper'); });
      thief.visible = st.k === 0;
      copy.visible = st.k === 0 && st.on > 0.02; copy.position.copy(V(ox, 1.25, 0.15).lerp(thief.position.clone().add(V(0.5, 1.3, 0.3)), st.on));
      rec.fade(st.k === 2 ? 1 - 0.75 * st.on : 1);
      const a = user.position.clone().add(V(-0.3, 0.9, 0)), b = V(ox + 0.7, 1.2, 0);
      setRod(reach, a, a.clone().lerp(b, st.k === 2 ? 1 - 0.6 * st.on : 1)); reach.material = shadeMat(st.k === 2 && st.on > 0.5 ? 'red' : 'blue');
    });
  }

  // ---------- 2.1 controls by type (rows) and function (columns) ----------
  {
    const ox = ST.grid, cw = 3.9, ch = 1.5, cx = f => ox + (f - 1) * cw + 0.8, cy = t => 3.2 - t * ch;
    const gg = asm('ctlgrid', root, { title: "Tipo e função", sub: "todo controle tem um de cada" });
    part(gg, box(3 * cw + 0.4, 3 * ch + 0.4, 0.08, 0.02), { pal: 'board', tone: 'faint', name: "Grade", pos: [ox + 0.8, cy(1), -0.2] });
    const kg = asm('ctl', root, { title: "Controles", sub: "um exemplo em cada célula" });
    const tiles = M.CONTROLS.map(([ty, fn, n]) => { const m = packet(kg, cap(n), 'paper', [cw - 0.2, ch - 0.2, 0.12]); m.position.set(cx(fn), cy(ty), -0.1); return m; });
    let st = M.gridAt(0);
    labels.push(...M.TYPES.map((ty, i) => live(() => V(cx(0) - cw / 2 - 0.25, cy(i), 0), () => ty, 'tick')),
      ...M.FUNCS.map((fn, i) => live(() => V(cx(i) - cw / 2 + 0.1, cy(0) + ch / 2 + 0.35, 0), () => fn, 'board')),
      ...M.CONTROLS.map(([ty, fn, n]) => mark(n, () => V(cx(fn), cy(ty), 0.1), 'val')));
    ups.push(s => {
      st = M.gridAt(M.T(s, 'grid'));
      tiles.forEach((m, i) => { const on = i === st.k; m.material = shadeMat(on ? 'red' : 'paper'); m.position.z = -0.1 + (on ? 0.25 * M.smooth(st.w / 0.15) * (1 - M.smooth((st.w - 0.85) / 0.15)) : 0); });
    });
  }

  // ---------- 2.1 defense in depth: six rings around the data; stopped at the device layer ----------
  {
    const ox = ST.rings, ang = -62 * deg, dir = V(Math.cos(ang), 0, -Math.sin(ang));
    const rg = asm('rings', root, { title: "Defesa em profundidade", sub: M.LAYERS.join(', ') });
    const rings = M.RING_R.map((R, i) => moved(part(rg, new THREE.TorusGeometry(R, 0.1, 10, 120).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: `Camada de ${cap(M.LAYERS[i])}`, pos: [ox, 0.1, 0] })));
    M.RING_R.forEach((R, i) => { if (i % 2 === 0) part(rg, new THREE.RingGeometry(R - 1, R, 120).rotateX(-Math.PI / 2), { pal: 'base', tone: 'faint', name: `Camada de ${cap(M.LAYERS[i])}`, pos: [ox, 0.01, 0] }); });
    part(rg, cyl(0.6, 0.9, 32), { pal: 'paper', tone: 'hi', name: "Os dados", pos: [ox, 0.45, 0] });
    const ig = asm('intruder', root, { title: "O adversário", sub: "avança para dentro, camada por camada" });
    const adv = person(ig, 'red', "Adversário", 0.8);
    let st = M.ringsAt(0);
    const at = (R, h = 0, i = 0) => { const a = (112 + i * 17) * deg; return V(ox + Math.cos(a) * (R - 0.5), h, -Math.sin(a) * (R - 0.5)); };
    labels.push(...M.LAYERS.map((l, i) => mark(l, () => at(M.RING_R[i], 0.2, i))),
      mark('data', () => V(ox, 1.3, 0.8), 'board'),
      live(() => st.fade > 0.5 && !st.halted && st.crossed > 0 && st.crossed <= M.STOP ? adv.position.clone().add(V(0, 1.5, 0)) : null, () => M.PASS[Math.min(st.crossed, M.STOP) - 1], "vec red"),
      live(() => st.halted ? adv.position.clone().add(V(0, 1.5, 0)) : null, () => `stopped: ${M.STOPPED_BY}`, "vec blue"));
    ups.push(s => {
      st = M.ringsAt(M.T(s, 'rings'));
      adv.position.copy(V(ox, 0, 0).addScaledVector(dir, st.r)); scaleIn(adv, st.fade);
      rings.forEach((m, i) => { m.material = shadeMat(i === M.STOP && st.halted ? 'blue' : i < st.crossed && i < M.STOP && st.back < 0.5 ? 'red' : 'paper'); });
    });
  }

  // ---------- 2.2 tailgating and piggybacking at a badge door ----------
  {
    const ox = ST.door, P = (x, y, h = 0) => V(ox + x, h, -y);
    const dg = asm('door1', root, { title: "Uma porta com crachá", sub: "para uma área restrita" });
    wall(dg, P, [0, -3.6], [0, -0.8]); wall(dg, P, [0, 0.8], [0, 3.6]);
    part(dg, box(4.0, 0.05, 7.2, 0.02), { pal: 'base', tone: 'faint', name: "Área restrita", pos: [ox + 2.1, 0.0, 0] });
    const lf = leaf(dg, P(0, 0.8), 1.6, "Porta");
    const reader = moved(part(dg, box(0.08, 0.34, 0.24, 0.02), { pal: 'dark', tone: 'hi', name: "Leitor de cartão", pos: P(-0.14, -1.2, 0.62).toArray() }));
    const pg = asm('pawns', root, { title: "Duas pessoas", sub: "um funcionário e um adversário" });
    const emp = person(pg, 'blue', "Funcionário"), adv = person(pg, 'red', "Adversário");
    const carton = packet(pg, "Uma caixa grande, carregada", 'paper', [0.9, 0.7, 0.8]);
    let st = M.doorAt(0);
    labels.push(mark('restricted', () => P(1.4, 2.9, 0.1), 'board'), mark("leitor de cartão", () => P(-0.4, -1.9, 0.9)),
      live(() => V(ox - 4.6, 3.0, -3), () => st.piggy ? "piggybacking: o funcionário é convencido a deixá-lo entrar" : "tailgating: o funcionário nunca percebe", 'board'),
      live(() => st.fade > 0.5 ? emp.position.clone().add(V(0, 1.7, 0)) : null, () => st.piggy ? (st.door > 0.5 ? "segura a porta" : 'employee') : (st.emp[0] > -0.9 && st.emp[0] < 4 ? 'unaware' : 'employee'), "vec blue"),
      live(() => st.fade > 0.5 ? adv.position.clone().add(V(0, 1.7, 0)) : null, () => 'adversary', "vec red"));
    ups.push(s => {
      st = M.doorAt(M.T(s, 'door'));
      emp.position.copy(P(...st.emp)); adv.position.copy(P(...st.adv)); scaleIn(emp, st.fade); scaleIn(adv, st.fade);
      lf.swing(-Math.PI / 2 * (1 - st.door));
      reader.material = shadeMat(st.badge > 0.5 ? 'blue' : 'dark');
      carton.visible = st.piggy && st.fade > 0.05; carton.position.copy(adv.position).add(V(0.35, 0.75, 0));
    });
  }

  // ---------- 2.2 shoulder surfing, dumpster diving, card cloning ----------
  {
    const ox = ST.snoop, xs = [-4.8, 0, 4.8].map(x => ox + x);
    const sg = asm('surf', root, { title: "Shoulder surfing", sub: "observar o que o usuário digita" });
    part(sg, box(2.4, 0.7, 1.1, 0.03), { pal: 'paper', tone: 'lo', name: "Carteira", pos: [xs[0], 0.35, 0] });
    part(sg, box(1.3, 0.85, 0.08, 0.02), { pal: 'paper', tone: 'mid', name: "Tela", pos: [xs[0], 1.25, -0.3] });
    const scr = moved(part(sg, box(1.12, 0.66, 0.02, 0.01), { pal: 'dark', tone: 'lo', name: "Tela: digitação do PIN", pos: [xs[0], 1.25, -0.25] }));
    const usr = person(sg, 'blue', "Usuário"); usr.position.set(xs[0], 0, 1.1);
    const peep = person(sg, 'red', "Adversário"); peep.position.set(xs[0] + 1.5, 0, 2.2);
    const sight = rod(sg, { r: 0.03, pal: 'red', tone: 'hi', name: "Linha de visada" }); sight.userData.home = null;
    const dg = asm('dumpster', root, { title: "Dumpster diving", sub: "revirar o lixo" });
    part(dg, box(1.8, 1.1, 1.2, 0.04), { pal: 'dark', tone: 'mid', name: "Caçamba de lixo", pos: [xs[1], 0.55, -0.2] });
    const diver = person(dg, 'red', "Adversário"); diver.position.set(xs[1] + 1.5, 0, 0.6);
    const note = packet(dg, "Post-it com uma senha", 'red', [0.5, 0.04, 0.5]);
    const kg = asm('clone', root, { title: "Clonagem de cartão", sub: "ler um cartão e gravar uma cópia" });
    const card = packet(kg, "Cartão de acesso do funcionário", 'blue', [0.86, 0.56, 0.05]);
    const reader = part(kg, box(0.9, 0.5, 0.5, 0.04), { pal: 'dark', tone: 'mid', name: "Leitor-gravador de cartões", pos: [xs[2] + 0.6, 0.25, 0.2] });
    const blank = packet(kg, "Cartão clonado", 'paper', [0.86, 0.56, 0.05]);
    let st = M.snoopAt(0);
    const on = k => st.k === k ? st.on : 0;
    labels.push(...M.SNOOP.map(([n], i) => mark(n, () => V(xs[i], -0.2, 3.0), 'board')),
      live(() => on(0) > 0.3 ? V(xs[0], 1.25, -0.2) : null, () => `PIN ${M.PIN.slice(0, Math.min(M.PIN.length, Math.round(on(0) * M.PIN.length)))}`, 'val'),
      live(() => on(1) > 0.5 ? note.position.clone().add(V(0, 0.4, 0)) : null, () => "senha da VPN", "vec red"),
      live(() => on(2) > 0.2 ? card.position.clone().add(V(0, 0.55, 0)) : null, () => M.BADGE_ID, 'val blue'),
      live(() => on(2) > 0.7 ? blank.position.clone().add(V(0, 0.55, 0)) : null, () => M.BADGE_ID, "val em vermelho"),
      live(() => st.on > 0.4 ? V(ox, 3.4, -2) : null, () => M.SNOOP[st.k][1], 'mark'));
    ups.push(s => {
      st = M.snoopAt(M.T(s, 'snoop'));
      scr.material = shadeMat(on(0) > 0.3 ? 'paper' : 'dark');
      const eye = peep.position.clone().add(V(0, 1.05, 0)), sc = V(xs[0], 1.25, -0.25);
      sight.visible = on(0) > 0.05; setRod(sight, eye, eye.clone().lerp(sc, on(0)));
      note.position.set(xs[1] + 0.2, 1.15 + 1.0 * on(1), -0.1); note.visible = on(1) > 0.05;
      card.position.set(xs[2] - 0.9 + 1.3 * on(2), 0.8, 0.3); card.visible = st.k === 2;
      blank.position.set(xs[2] + 1.4, 0.06, 1.0); blank.material = shadeMat(on(2) > 0.7 ? 'red' : 'paper'); blank.visible = st.k === 2;
    });
  }

  // ---------- 2.2 ports, power and disasters ----------
  {
    const ox = ST.ports;
    const wg = asm('workstation', root, { title: "Uma estação de trabalho", sub: "com portas USB expostas" });
    part(wg, box(3.0, 0.7, 1.3, 0.03), { pal: 'paper', tone: 'lo', name: "Carteira", pos: [ox - 5, 0.35, 0] });
    part(wg, box(0.6, 1.2, 1.1, 0.03), { pal: 'paper', tone: 'mid', name: "Computador", pos: [ox - 3.1, 0.6, 0] });
    for (let i = 0; i < 2; i++) part(wg, box(0.02, 0.07, 0.2, 0.01), { pal: 'dark', tone: 'hi', name: "Porta USB", pos: [ox - 2.79, 0.95 - i * 0.14, 0.3] });
    part(wg, box(1.3, 0.85, 0.08, 0.02), { pal: 'paper', tone: 'mid', name: "Tela", pos: [ox - 5, 1.2, -0.3] });
    part(wg, box(1.2, 0.05, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "Teclado", pos: [ox - 5, 0.73, 0.25] });
    const usb = packet(wg, "Pen drive USB com malware", 'red', [0.3, 0.1, 0.16]);
    const pg = asm('power', root, { title: "A fonte de energia", sub: "uma caixa elétrica que alimenta um servidor" });
    part(pg, box(1.0, 1.4, 0.3, 0.03), { pal: 'paper', tone: 'mid', name: "Caixa elétrica", pos: [ox, 1.0, -0.6] });
    const brk = [0, 1, 2].map(i => moved(part(pg, box(0.16, 0.26, 0.08, 0.02), { pal: 'dark', tone: 'hi', name: "Disjuntor", pos: [ox - 0.3 + i * 0.3, 1.1, -0.42] })));
    const srv = device(pg, 'server', V(ox + 3.2, 0, 0), "Servidor");
    setRod(rod(pg, { r: 0.04, pal: 'ink', tone: 'mid', name: "Cabo de energia" }), V(ox, 0.3, -0.6), V(ox + 3.2, 0.3, -0.2));
    const lights = [0, 1, 2].map(i => moved(part(pg, box(0.1, 0.1, 0.03, 0.01), { pal: 'blue', tone: 'hi', name: "Luz de status", pos: [ox + 3.45, 0.38 + 0.32 * i, 0.38] })));
    const fg = asm('flood', root, { title: "Uma inundação", sub: "um desastre natural" });
    const water = fader(fg, box(12, 1, 3.6, 0.04), 'dark', "Água de inundação", { tone: 'faint' });
    let st = M.portsAt(0);
    const on = k => st.k === k ? st.on : 0;
    labels.push(mark("portas USB", () => V(ox - 2.4, 1.3, 0.6)), mark("caixa elétrica", () => V(ox, 2.0, -0.6)), mark('server', () => V(ox + 3.2, 1.9, 0)),
      live(() => on(0) > 0.5 ? V(ox - 2.2, 0.2, 1.6) : null, () => "malware carregado", "vec red"),
      live(() => on(1) > 0.5 ? V(ox + 3.2, 2.4, 0) : null, () => 'unavailable', "vec red"),
      live(() => on(2) > 0.5 ? V(ox + 4.6, 0.9, 1.6) : null, () => 'flood', "vec red"),
      live(() => st.on > 0.3 ? V(ox - 1, 3.2, -1.6) : null, () => M.PORTS[st.k][1], 'mark'));
    ups.push(s => {
      st = M.portsAt(M.T(s, 'ports'));
      usb.visible = st.k === 0; usb.position.set(ox - 2.79 + 0.15 + 0.9 * (1 - on(0)), 0.95, 0.3 + 0.6 * (1 - on(0)));
      brk[1].rotation.x = on(1) * 1.0;
      const dark = (on(1) > 0.5) || (on(2) > 0.6);
      lights.forEach(m => { m.material = shadeMat(dark ? 'dark' : 'blue'); });
      srv.paint(dark ? 'base' : 'paper');
      const h = 0.9 * on(2); water.scale.set(1, Math.max(h, 0.01), 1); water.position.set(ox - 0.8, h / 2, 0); water.fade(st.k === 2 ? 0.34 : 0);
    });
  }

  // ---------- 2.3 a workstation, before and after the policy ----------
  {
    const ox = ST.desk;
    const dg = asm('desk', root, { title: "Uma mesa", sub: "no escritório aberto" });
    part(dg, box(3.6, 0.08, 1.6, 0.02), { pal: 'paper', tone: 'mid', name: "Carteira", pos: [ox, 0.76, 0] });
    for (const dx of [-1.6, 1.6]) part(dg, box(0.1, 0.76, 1.4, 0.02), { pal: 'paper', tone: 'lo', name: "Carteira", pos: [ox + dx, 0.38, 0] });
    part(dg, box(1.0, 0.5, 1.3, 0.02), { pal: 'paper', tone: 'lo', name: "Gaveta", pos: [ox + 1.0, 0.45, 0] });
    part(dg, box(1.6, 1.0, 0.08, 0.02), { pal: 'paper', tone: 'mid', name: "Monitor", pos: [ox - 0.4, 1.45, -0.45] });
    part(dg, box(0.12, 0.4, 0.12, 0.02), { pal: 'paper', tone: 'lo', name: "Suporte do monitor", pos: [ox - 0.4, 0.98, -0.5] });
    part(dg, box(1.2, 0.04, 0.4, 0.02), { pal: 'paper', tone: 'mid', name: "Teclado", pos: [ox - 0.4, 0.82, 0.2] });
    part(dg, box(0.5, 0.7, 0.1, 0.02), { pal: 'paper', tone: 'mid', name: "Tomada de parede", pos: [ox + 3.0, 0.5, -1.4] });
    const pg = asm('policy', root, { title: "A política de estações de trabalho", sub: M.POLICY.map(p => p[0]).join('; ') });
    const screen = moved(part(pg, box(1.44, 0.84, 0.02, 0.01), { pal: 'red', tone: 'lo', name: "Tela", pos: [ox - 0.4, 1.45, -0.4] }));
    const lock = padlock(pg, 'blue', "Bloquear a tela", 0.5); lock.position.set(ox - 0.4, 1.4, -0.36);
    const papers = [0, 1, 2].map(i => packet(pg, "Documento sensível", 'red', [0.6, 0.02, 0.8]));
    const filter = fader(pg, box(1.7, 1.1, 0.04, 0.01), 'blue', "Película de privacidade", { tone: 'lo' });
    const ups1 = moved(part(pg, box(0.6, 0.5, 0.8, 0.04), { pal: 'blue', tone: 'mid', name: "Nobreak (fonte de alimentação ininterrupta, UPS)", pos: [ox + 2.6, 0.25, -0.6] }));
    const cord = rod(pg, { r: 0.03, pal: 'ink', tone: 'mid', name: "Cabo de energia" }); cord.userData.home = null;
    let st = M.deskAt(0);
    labels.push(...M.POLICY.flatMap(([r], i) => [live(() => st.fix[i] > 0.5 ? V(ox + 0.2, 3.5 - i * 0.42, -1.2) : null, () => `✓ ${r}`, "vec blue"), live(() => st.fix[i] <= 0.5 ? V(ox + 0.2, 3.5 - i * 0.42, -1.2) : null, () => `✗ ${r}`, "vec red")]),
      live(() => st.fix[0] < 0.5 ? V(ox - 0.4, 1.45, -0.3) : null, () => "lista de clientes", 'val'));
    ups.push(s => {
      st = M.deskAt(M.T(s, 'desk'));
      const [a, b, c, d] = st.fix;
      screen.material = shadeMat(a > 0.5 ? 'dark' : 'red'); lock.visible = a > 0.5;
      papers.forEach((m, i) => { m.position.set(ox - 1.4 + i * 0.5 + (ox + 1.0 - (ox - 1.4 + i * 0.5)) * b, 0.81 - 0.3 * b, 0.3 - 0.1 * i); m.rotation.y = 0.3 * i - 0.3; m.visible = b < 0.98; });
      filter.position.set(ox - 0.4, 1.45 + 1.2 * (1 - c), -0.36); filter.fade(c > 0.01 ? 0.55 : 0);
      ups1.visible = d > 0.01; ups1.scale.setScalar(Math.max(d, 0.01));
      setRod(cord, V(ox - 0.4, 0.9, -0.6), d > 0.5 ? V(ox + 2.6, 0.5, -0.6) : V(ox + 3.0, 0.5, -1.35));
    });
  }

  // ---------- 2.3 the site: fence, bollards, and an access control vestibule ----------
  {
    const ox = ST.site, P = (x, y, h = 0) => V(ox + x, h, -y), O = M.VEST.outer, I = M.VEST.inner;
    const pg = asm('perimeter', root, { title: "O perímetro", sub: "uma cerca, um portão e bolardos" });
    part(pg, box(4.0, 0.05, 9, 0.02), { pal: 'base', tone: 'faint', name: "Dentro do prédio", pos: [ox + I + 2.0, 0, 0] });
    for (let y = -5.6; y <= 5.61; y += 0.8) if (Math.abs(y) > 1.3) part(pg, cyl(0.05, 1.3, 8), { pal: 'dark', tone: 'mid', name: "Cerca", pos: P(-7.4, y, 0.65).toArray() });
    for (const [a, b] of [[-5.6, -1.3], [1.3, 5.6]]) for (const h of [0.5, 1.2]) setRod(rod(pg, { r: 0.03, pal: 'dark', tone: 'mid', name: "Cerca" }), P(-7.4, a, h), P(-7.4, b, h));
    for (const y of [-3.8, -2.6, -1.4, 1.4, 2.6, 3.8]) part(pg, cyl(0.2, 0.9, 20), { pal: 'paper', tone: 'mid', name: "Bolardo", pos: P(-3.6, y, 0.45).toArray() });
    const vg = asm('vestibule', root, { title: "Um vestíbulo de controle de acesso", sub: "duas portas, só uma aberta por vez" });
    for (const [a, b] of [[[I, -4.5], [I, -0.7]], [[I, 0.7], [I, 4.5]], [[O, -1.2], [O, -0.7]], [[O, 0.7], [O, 1.2]], [[O, 1.2], [I, 1.2]], [[O, -1.2], [I, -1.2]]]) wall(vg, P, a, b, { h: 1.2 });
    const outer = leaf(vg, P(O, 0.7), 1.4, "Porta externa", { h: 1.2 }), inner = leaf(vg, P(I, 0.7), 1.4, "Porta interna", { h: 1.2 });
    const reader = moved(part(vg, box(0.08, 0.34, 0.24, 0.02), { pal: 'dark', tone: 'hi', name: "Leitor de cartão", pos: P(O - 0.14, -1.0, 0.7).toArray() }));
    const eg = asm('vestpeople', root, { title: "Duas pessoas", sub: "um crachá entre os dois" });
    const emp = person(eg, 'blue', "Funcionário", 0.8), adv = person(eg, 'red', "Adversário", 0.8);
    let st = M.vestAt(0);
    labels.push(mark("cerca e portão", () => P(-7.4, 3.6, 1.7)), mark('bollards', () => P(-3.6, 4.6, 1.1)), mark('building', () => P(2.4, 3.8, 0.1), 'board'), mark('vestibule', () => P(0, 1.9, 1.5)),
      live(() => st.two ? P(0, -2.2, 2.0) : null, () => "dois dentro: a porta interna continua trancada", "vec red"),
      live(() => st.fade > 0.5 ? emp.position.clone().add(V(0, 1.5, 0)) : null, () => 'employee', "vec blue"),
      live(() => st.fade > 0.5 ? adv.position.clone().add(V(0, 1.5, 0)) : null, () => 'adversary', "vec red"));
    ups.push(s => {
      const t = M.T(s, 'site'); st = M.vestAt(t);
      emp.position.copy(P(...st.emp)); adv.position.copy(P(...st.adv)); scaleIn(emp, st.fade); scaleIn(adv, st.fade);
      outer.swing(-Math.PI / 2 - Math.PI / 2 * st.out); inner.swing(-Math.PI / 2 * (1 - st.inn));
      reader.material = shadeMat((t > 3 && t < 3.8) || (t > 15.6 && t < 16.2) ? 'blue' : 'dark');
    });
  }

  // ---------- 2.4 the server room door's open times, from its badge log ----------
  {
    const ox = ST.doorlog, n = M.DOORLOG.length;
    const B = graphBoard(root, { at: [ox - 4.6, 0, 0], x: [0, n + 1], y: [0, 14], unit: [1.0, 0.32], grid: [0, 2], ticks: [1, 2] });
    const bg = asm('logbars', root, { title: "Tempos de porta aberta", sub: "uma barra por uso de crachá (hipotético)" });
    const bars = M.DOORLOG.map(([tm, b, sec], i) => packet(bg, `${tm}, crachá ${b}: aberta ${sec} s`, M.FLAGGED.includes(i) ? 'red' : 'blue', [1, 1, 1]));
    const lg = asm('limit', root, { title: "O limite de revisão", sub: `${M.OPEN_LIMIT} s` });
    setRod(rod(lg, { r: 0.035, pal: 'ink', tone: 'hi', name: `Limite de revisão: ${M.OPEN_LIMIT} s` }), B.P(0, M.OPEN_LIMIT, 0.1), B.P(n + 1, M.OPEN_LIMIT, 0.1));
    let st = M.doorlogAt(0);
    labels.push(...B.tickLabels({ xName: "uso do crachá", yName: "segundos aberta", xTicks: false }),
      ...M.DOORLOG.map(([tm], i) => mark(tm.slice(0, 5), () => B.P(i + 1, 0).add(V(0.0, -0.3, 0.1)), 'tick')),
      ...M.DOORLOG.map(([, b, sec], i) => live(() => st.grow[i] > 0.9 ? B.P(i + 1, sec).add(V(0, 0.3, 0.2)) : null, () => `${sec.toFixed(1)}`, M.FLAGGED.includes(i) ? "val em vermelho" : 'val')),
      mark(`limite ${M.OPEN_LIMIT} s`, () => B.P(n + 0.6, M.OPEN_LIMIT).add(V(0, 0.3, 0.1)), 'vec'),
      live(() => st.n > M.FLAGGED[M.FLAGGED.length - 1] ? B.P(0.4, 15.4).add(V(0, 0, 0.1)) : null, () => `crachá ${M.DOORLOG[M.FLAGGED[0]][1]}: aberta por tempo demais ${M.FLAGGED.length} vezes`, 'board'));
    ups.push(s => {
      st = M.doorlogAt(M.T(s, 'doorlog'));
      M.DOORLOG.forEach(([, , sec], i) => { const h = sec * B.uy * st.grow[i]; bars[i].visible = h > 0.01; bars[i].scale.set(0.62, Math.max(h, 0.01), 0.3); bars[i].position.copy(B.P(i + 1, 0, 0.12)).add(V(0, h / 2, 0)); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
const cap = s => s[0].toUpperCase() + s.slice(1);
