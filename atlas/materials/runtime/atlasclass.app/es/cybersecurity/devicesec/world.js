// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Devices stand on the
// table as paper solids (servers, laptops, phones, a thermostat with its embedded chip); hash functions are a paper
// machine; logs, tables and rules are mono text on standing boards (../code.css), one label per line so a line can light.
// Color code: red is what the page is about (the attacker's guess or packet, the malware, a changed digest digit, a
// collision, the matching rule, an attack's log lines); blue the second quantity (the legitimate user, the defense:
// salt, a patch, an allowed packet, the second factor).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps.
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { login: 0, devices: 40, malware: 80, weak: 120, risk: 160, hash: 200, collide: 240, salt: 280, onoff: 320, spray: 360, crack: 400, factors: 440, settings: 480, policy: 520, antimal: 560, fw: 600, ioc: 640, choose: 680, authlog: 720 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const R = s => `<span class="r">${s}</span>`, B = s => `<span class="b">${s}</span>`;
const LIFT = 0.14;
const RED = () => shadeMat('red'), BLUE = () => shadeMat('blue'), PAPER = () => shadeMat('paper'), DARK = () => shadeMat('dark');
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
const arc = (out, a, b, u, h) => out.lerpVectors(a, b, u).setY(out.y + Math.sin(Math.PI * u) * h);
const moved = m => { m.userData.home = null; return m; };

// a computing device standing on the table at pos (its foot). g.screen is the part recolored when it is compromised
function device(parent, kind, pos, name, pal = 'paper', s = 1) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop' || kind === 'personal') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); g.screen = P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'desktop') { g.screen = P(box(1.2, 0.82, 0.08, 0.03), { pos: [0, 0.78, 0] }); P(box(0.12, 0.34, 0.12, 0.02), { pal: 'base', pos: [0, 0.2, 0] }); P(box(0.62, 0.04, 0.4, 0.02), { pal: 'base', pos: [0, 0.02, 0] }); }
  else if (kind === 'phone' || kind === 'handheld') g.screen = P(box(0.44, 0.8, 0.07, 0.04), { pos: [0, 0.42, 0], rot: [-0.2, 0, 0] });
  else if (kind === 'watch') { g.screen = P(box(0.3, 0.34, 0.08, 0.05), { pos: [0, 0.3, 0] }); P(box(0.16, 0.6, 0.04, 0.02), { pal: 'dark', pos: [0, 0.3, -0.05] }); }
  else if (kind === 'server') { g.screen = P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else if (kind === 'embedded' || kind === 'thermostat') { g.screen = P(cyl(0.5, 0.16, 40), { pos: [0, 0.62, 0], rot: [Math.PI / 2, 0, 0] }); P(box(0.12, 0.46, 0.12, 0.02), { pal: 'base', pos: [0, 0.23, 0] }); }
  else if (kind === 'router') { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); g.screen = g.children[0]; }
  g.userData.top = s * ({ laptop: 0.9, personal: 0.9, desktop: 1.25, phone: 0.9, handheld: 0.9, watch: 0.7, server: 1.5, embedded: 1.15, thermostat: 1.15, router: 0.75 }[kind] || 0.8);
  return g;
}
const paint = (g, mat) => { if (g.screen) g.screen.material = mat; };
// a small block that update() moves
function packet(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) { return moved(part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name })); }
// a standing board for text, its face toward the camera (+z)
const board = (parent, cx, cy, z, w, h, name) => part(parent, box(w, h, 0.08, 0.03), { pal: 'board', tone: 'lo', name, pos: [cx, cy, z] });
// mono text lines down a board from (x, y): html(i) gives line i (null leaves it out)
const rows = (n, x, y, z, lh, html) => Array.from({ length: n }, (_, i) => ({ cls: 'code', html: '', at: () => (html(i) === null ? null : V(x, y - i * lh, z + 0.08)), text: () => html(i) ?? '' }));
// a hash machine: a paper block with an intake slot on the left and an outlet on the right
function hasher(parent, pos, name, s = 1) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  part(g, box(2.0, 1.5, 1.4, 0.08), { pal: 'paper', tone: 'mid', name, pos: [0, 0.75, 0] });
  part(g, box(0.1, 0.5, 0.9, 0.02), { pal: 'dark', tone: 'mid', name: `${name}: entrada`, pos: [-1.0, 0.8, 0] });
  part(g, box(0.1, 0.3, 0.9, 0.02), { pal: 'dark', tone: 'mid', name: `${name}: salida del resumen`, pos: [1.0, 0.8, 0] });
  return g;
}
// a padlock: body and shackle, .shut(0..1)
function padlock(parent, pal, name, s = 1) {
  const g = new THREE.Group(); g.scale.setScalar(s); parent.add(g);
  part(g, box(0.62, 0.5, 0.24, 0.05), { pal, tone: 'hi', name });
  const sh = moved(part(g, new THREE.TorusGeometry(0.19, 0.05, 10, 24, Math.PI), { pal: 'dark', tone: 'hi', name: `${name}: arco` }));
  g.shut = a => { sh.position.set(0, 0.25 + 0.24 * (1 - a), 0); };
  g.shut(1);
  return g;
}
// a sheet of paper lying flat (a stolen file, an email attachment)
const sheet = (parent, name, pal = 'paper', [w, d] = [0.7, 0.9]) => moved(part(parent, box(w, 0.04, d, 0.01), { pal, tone: 'mid', name }));

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a password hashed and compared with the stored hash ----------
  {
    const ox = ST.login, lap = V(ox - 5.4, 0, 0.6), mach = V(ox - 1.2, 0, 0.6), bx = ox + 4.4, by = 2.6, bz = -1.2;
    const pg = asm('portal0', root, { title: "El inicio de sesión", sub: "un nombre de usuario y la contraseña escrita para él" });
    device(pg, 'laptop', lap, "Laptop", 'paper', 1.8);
    const chip = packet(pg, "La contraseña escrita", 'blue', [0.9, 0.3, 0.4]);
    const hg = asm('hasher0', root, { title: "La función hash", sub: "SHA-256: entra la contraseña, sale el resumen" });
    hasher(hg, mach, "Función hash (SHA-256)", 1.4);
    const strip = packet(hg, "El resumen", 'blue', [2.6, 0.2, 0.5]);
    const tg = asm('table0', root, { title: "Hashes almacenados", sub: "uno por usuario, nunca la contraseña" });
    board(tg, bx, by, bz, 5.8, 2.4, "Directorio usuario:hash");
    const lg = asm('lock0', root, { title: "El dispositivo", sub: "se desbloquea solo si hay coincidencia exacta" });
    const lock = padlock(lg, 'paper', "Bloqueo del dispositivo", 1.4); lock.position.set(bx + 2.2, 0.55, 1.0); lock.userData.home = null;
    let st = M.loginAt(0);
    const tr = () => M.TRY0[st.k], tint = s => (tr().ok ? B(s) : R(s));
    const from = lap.clone().add(V(0, 1.9, 0.2)), into = mach.clone().add(V(-2.2, 1.1, 0)), out0 = mach.clone().add(V(2.8, 1.1, 0)), cmp = V(bx - 0.8, 0.5, 0.9);
    labels.push(mark('SHA-256', () => mach.clone().add(V(-0.7, 2.6, 0)), 'board'),
      mark("almacenado para cada usuario", () => V(bx - 2.8, by + 1.6, bz), 'board'),
      ...rows(M.STORED0.length, bx - 2.6, by + 0.65, bz, 0.62, i => { const [u, h] = M.STORED0[i], s = `${u.padEnd(6)} ${M.short(h, 20)}`; return i === 0 && st.cmp > 0.5 ? tint(s) : s; }),
      live(() => (st.type > 0.02 ? lap.clone().add(V(0.9, 2.5, 0)) : null), () => `${esc(tr().u)} · ${esc(tr().p.slice(0, Math.ceil(st.type * tr().p.length)))}`, 'val'),
      live(() => (chip.visible ? chip.position.clone().add(V(0, 0.45, 0)) : null), () => esc(tr().p), 'val'),
      live(() => (strip.visible ? strip.position.clone().add(V(0, 0.4, 0)) : null), () => tint(M.short(tr().h, 20)), 'val'),
      live(() => (st.res > 0.5 ? lock.position.clone().add(V(0, -0.9, 0.8)) : null), () => (tr().ok ? B("coincide: desbloqueado") : R("no coincide: bloqueado")), 'vec'));
    ups.push(s => {
      st = M.loginAt(M.T(s, 'login'));
      const mat = tr().ok ? BLUE() : RED();
      chip.material = strip.material = mat;
      chip.visible = st.type > 0.98 && st.go < 0.99 && st.fade > 0.01; chip.position.lerpVectors(from, into, st.go);
      strip.visible = st.out > 0.01 && st.fade > 0.01; strip.position.copy(out0).lerp(cmp, st.cmp);
      lock.shut(tr().ok ? 1 - st.res : 1);
    });
  }

  // ---------- 4.1 four kinds of device; requests flow to the server; the thermostat's chip lifts out ----------
  {
    const ox = ST.devices, xs = [-6, -2, 2, 6.2];
    const keys = ['kserver', 'kpersonal', 'khandheld', 'kembedded'];
    const g = M.KINDS.map(([k, nm, sub], i) => asm(keys[i], root, { title: nm, sub }));
    const sv = device(g[0], 'server', V(ox + xs[0], 0, 0), "Servidor", 'paper', 1.5);
    device(g[1], 'desktop', V(ox + xs[1] - 0.6, 0, -0.4), "Computadora de escritorio", 'paper', 1.3); device(g[1], 'laptop', V(ox + xs[1] + 0.8, 0, 0.6), "Laptop", 'paper', 1.2);
    device(g[2], 'phone', V(ox + xs[2] - 0.4, 0, 0.2), "Smartphone", 'paper', 1.4); device(g[2], 'watch', V(ox + xs[2] + 0.6, 0, 0.4), "Reloj inteligente", 'paper', 1.3);
    device(g[3], 'thermostat', V(ox + xs[3], 0, 0), "Termostato", 'paper', 1.5);
    const chip = moved(part(g[3], box(0.34, 0.06, 0.34, 0.01), { pal: 'red', tone: 'hi', name: "Computadora integrada (chip)" }));
    const base = V(ox + xs[3], 0.93, 0.05);
    const pk = [1, 2, 3].map(i => packet(root, "Una solicitud de un servicio", 'blue', [0.3, 0.22, 0.22]));
    const src = [V(ox + xs[1] + 0.8, 0.5, 0.6), V(ox + xs[2] - 0.4, 0.5, 0.2), V(ox + xs[3], 0.5, 0)], dst = V(ox + xs[0] + 0.6, 0.6, 0);
    let st = M.devicesAt(0);
    labels.push(...M.KINDS.map(([, nm], i) => mark(nm, () => V(ox + xs[i] - 1.1, -0.3, 2.0), 'board')),
      mark("DNS · DHCP · FTP", () => sv.position.clone().add(V(0, sv.userData.top + 0.5, 0)), 'mark'),
      live(() => (st.lift > 0.5 ? base.clone().add(V(0, 1.4, 0.4)) : null), () => R("computadora integrada"), 'vec'));
    ups.push(s => {
      st = M.devicesAt(M.T(s, 'devices'));
      chip.position.copy(base).add(V(0, st.lift * 1.1, 0.4 * st.lift));
      pk.forEach((m, i) => { const u = M.frac(st.req + i / 3); m.position.lerpVectors(src[i], dst, u).setY(0.5 + Math.sin(Math.PI * u) * 1.2); });
    });
  }

  // ---------- 4.1 malware: a worm hops by itself; a virus needs a user to open the file ----------
  {
    const ox = ST.malware, n = M.NPC, xs = Array.from({ length: n }, (_, i) => ox - 6 + 3 * i), zw = -2.0, zv = 2.4;
    const wg = asm('worm', root, { title: "Un gusano", sub: "se propaga sin interacción humana" });
    const vg = asm('virus', root, { title: "Un virus", sub: "se ejecuta solo cuando un usuario abre el archivo" });
    const W = xs.map((x, i) => device(wg, 'desktop', V(x, 0, zw), `Computadora ${i + 1}`));
    const Vv = xs.map((x, i) => device(vg, 'desktop', V(x, 0, zv), `Computadora ${i + 1}`));
    xs.slice(1).forEach((x, i) => setRod(rod(wg, { r: 0.04, pal: 'dark', tone: 'mid', name: "Enlace de red" }), V(xs[i], LIFT, zw), V(x, LIFT, zw)));
    xs.slice(1).forEach((x, i) => setRod(rod(vg, { r: 0.04, pal: 'dark', tone: 'mid', name: "Enlace de red" }), V(xs[i], LIFT, zv), V(x, LIFT, zv)));
    const blob = packet(wg, "El gusano", 'red', [0.36, 0.36, 0.36]);
    const mail = xs.map((x, i) => sheet(vg, `Archivo adjunto a la computadora ${i + 1}`, 'paper', [0.6, 0.44]));
    const tmp = V();
    let t = 0;
    labels.push(mark('worm', () => V(xs[0] - 1.8, 1.0, zw), 'board'), mark('virus', () => V(xs[0] - 1.8, 1.0, zv), 'board'),
      ...xs.map((x, i) => live(() => (M.VIRUS_AT[i] <= t ? V(x, 1.7, zv + 0.4) : null), () => R('opened'), 'vec')),
      live(() => V(xs[n - 1] + 1.6, 1.2, zw), () => `${M.infected(M.WORM_AT, t)} de ${n}, sin clics`, 'mark'),
      live(() => V(xs[n - 1] + 1.6, 1.2, zv), () => `${M.infected(M.VIRUS_AT, t)} of ${n}`, 'mark'));
    ups.push(s => {
      t = M.T(s, 'malware');
      const end = t > M.RUN.malware - 0.5;
      W.forEach((d, i) => paint(d, M.WORM_AT[i] <= t && !end ? RED() : PAPER()));
      Vv.forEach((d, i) => paint(d, M.VIRUS_AT[i] <= t && !end ? RED() : PAPER()));
      // the worm: from the computer it is on to the next, an arc just before each infection
      const k = M.WORM_AT.findIndex(a => a > t);
      if (k > 0 && t > M.WORM_AT[k] - 0.9) { blob.visible = true; arc(tmp, V(xs[k - 1], 1.4, zw), V(xs[k], 1.4, zw), (t - M.WORM_AT[k] + 0.9) / 0.9, 0.8); blob.position.copy(tmp); }
      else blob.visible = false;
      mail.forEach((m, i) => {
        const a = M.smooth((t - M.VIRUS.sent + 0.8) / 0.8);
        m.visible = a > 0.01 && !end; m.position.set(xs[i] + 0.7, 0.05 + 2.0 * (1 - a), zv + 0.6);
        m.material = M.VIRUS_AT[i] <= t ? RED() : PAPER();
      });
    });
  }

  // ---------- 4.1 vulnerabilities: probes at five ports, one open; then an autorun drive ----------
  {
    const ox = ST.weak, wallX = ox - 1.2, lapP = V(ox + 3.4, 0, 0.2), atk = V(ox - 7.4, 0, 0.2);
    const lg = asm('laptop3', root, { title: "La laptop objetivo", sub: "sin contraseña de BIOS/UEFI, autorun activado" });
    const lap = device(lg, 'laptop', lapP, "Laptop objetivo", 'paper', 2.0);
    const pg = asm('ports', root, { title: "Puertos", sub: `${M.PORTS.length} puertos: ${M.OPEN_PORTS.length} abiertos` });
    const ys = M.PORTS.map((_, i) => 0.5 + i * 0.62);
    part(pg, box(0.3, 3.5, 2.0, 0.03), { pal: 'base', tone: 'lo', name: "La interfaz de red de la laptop", pos: [wallX, 1.75, 0.2], mat: shadeMat('base', { opacity: 0.35 }) });
    M.PORTS.forEach(([p, nm, open], i) => { if (!open) part(pg, box(0.42, 0.44, 0.7, 0.03), { pal: 'dark', tone: 'mid', name: `Puerto ${p} (${nm}): cerrado`, pos: [wallX, ys[i], 0.2] }); else part(pg, new THREE.TorusGeometry(0.26, 0.05, 8, 24), { pal: 'red', tone: 'hi', name: `Puerto ${p} (${nm}): abierto`, pos: [wallX, ys[i], 0.2], rot: [0, Math.PI / 2, 0] }); });
    const ag = asm('probe', root, { title: "Los sondeos", sub: "el adversario prueba cada puerto" });
    device(ag, 'laptop', atk, "Laptop del adversario", 'dark', 1.4);
    const pr = packet(ag, "Sonda", 'red', [0.4, 0.3, 0.3]);
    const ug = asm('usb', root, { title: "Una unidad externa", sub: "el malware que contiene se ejecuta al insertarla si el autorun está activado" });
    const usb = moved(part(ug, box(0.7, 0.16, 0.3, 0.04), { pal: 'red', tone: 'hi', name: "Unidad externa con malware" }));
    let st = M.weakAt(0), t = 0;
    const open = i => M.PORTS[i] && M.PORTS[i][2];
    labels.push(...M.PORTS.map(([p, nm], i) => mark(`${p} ${nm}`, () => V(wallX - 0.3, ys[i], -0.9), 'tick')),
      live(() => (st.k >= 0 && st.k < M.PORTS.length && st.w > 0.55 ? V(wallX, 4.0, 0.2) : null), () => (open(st.k) ? R("abierto: conectado") : 'closed'), 'vec'),
      live(() => (st.usb > 0.5 ? lapP.clone().add(V(0.4, 2.5, 0)) : null), () => (st.run ? R("autorun: malware en ejecución") : "unidad insertada"), 'vec'));
    ups.push(s => {
      t = M.T(s, 'weak'); st = M.weakAt(t);
      const on = st.k >= 0 && st.k < M.PORTS.length;
      pr.visible = on;
      if (on) {
        const a = atk.clone().setY(1.0), w = V(wallX - 0.3, ys[st.k], 0.2), u = st.w;
        if (open(st.k)) pr.position.copy(u < 0.6 ? a.lerp(w, u / 0.6) : w.lerp(lapP.clone().setY(0.9), (u - 0.6) / 0.4));
        else pr.position.copy(u < 0.6 ? a.clone().lerp(w, u / 0.6) : w.clone().lerp(a, (u - 0.6) / 0.4 * 0.5));
      }
      const hacked = (st.k === M.PORTS.findIndex(p => p[2]) && st.w > 0.95) || st.k > M.PORTS.findIndex(p => p[2]) && st.k < M.PORTS.length;
      paint(lap, hacked || st.run ? RED() : PAPER());
      usb.position.copy(lapP).add(V(1.6 + 1.6 * (1 - st.usb), 0.12, 0.4)); usb.visible = t > M.USB.in - 1.4 && t < M.RUN.weak - 0.4;
    });
  }

  // ---------- 4.1 risk: the CED's three examples, on plinths as high as their risk ----------
  {
    const ox = ST.risk, xs = [-5, 0, 5], keys = ['riskhigh', 'riskmod', 'risklow'];
    const plinths = M.RISKS.map(([lvl, , kind, h], i) => {
      const g = asm(keys[i], root, { title: `Riesgo: ${lvl}`, sub: M.RISKS[i][1] });
      const p = moved(part(g, box(2.4, h, 2.0, 0.04), { pal: 'paper', tone: 'mid', name: `Riesgo: ${lvl}`, pos: [ox + xs[i], h / 2, 0] }));
      device(g, kind === 'embedded' ? 'thermostat' : kind, V(ox + xs[i], h, 0), M.RISKS[i][1], 'paper', 1.3);
      return p;
    });
    let st = M.riskAt(0);
    labels.push(...M.RISKS.map(([lvl, , , h], i) => live(() => V(ox + xs[i] - 0.9, -0.4, 1.4), () => (st.k === i ? R(lvl) : lvl), 'board')),
      ...M.RISKS.map(([, , kind, h], i) => mark(M.RISKS[i][4], () => V(ox + xs[i], h + 2.4, 0), 'mark')));
    ups.push(s => { st = M.riskAt(M.T(s, 'risk')); plinths.forEach((p, i) => { p.material = i === st.k ? RED() : PAPER(); }); });
  }

  // ---------- 4.2 a hash function: inputs of any length, a 64-digit digest; changed digits in red ----------
  {
    const ox = ST.hash, mach = V(ox - 1.6, 0, 0.4), gx = ox + 1.8, gy = 2.6, cw = 0.36;
    const ig = asm('inputs5', root, { title: "La entrada", sub: "cualquier longitud" });
    const inp = packet(ig, "Entrada", 'paper', [1, 0.4, 0.5]);
    const hg = asm('hasher5', root, { title: 'SHA-256', sub: `un resumen de ${M.HASH_BITS['SHA-256']} bits, entre lo que entre` });
    hasher(hg, mach, "Función hash (SHA-256)", 1.3);
    const dg = asm('digest5', root, { title: "El resumen", sub: "64 dígitos hexadecimales, de 4 bits cada uno" });
    board(dg, gx + 2.7, gy - 1.25, -0.5, 6.6, 3.5, "Resumen");
    const cells = Array.from({ length: 64 }, (_, i) => moved(part(dg, box(cw - 0.05, cw - 0.05, 0.08, 0.02), { pal: 'paper', tone: 'lo', name: `Dígito ${i + 1} del resumen`, pos: [gx + (i % 16) * cw, gy - Math.floor(i / 16) * cw, -0.4] })));
    let st = M.hashAt(0);
    const w0 = k => Math.min(4.6, 0.6 + M.INPUTS5[k].length * 0.07);
    const p0 = V(ox - 7.4, 0.6, 0.4), p1 = mach.clone().add(V(-1.4, 1.0, 0));
    labels.push(mark('SHA-256', () => mach.clone().add(V(0, 2.4, 0)), 'board'),
      live(() => (inp.visible ? inp.position.clone().add(V(0, 0.5, 0.3)) : null), () => esc(M.INPUTS5[st.k].length > 22 ? `${M.INPUTS5[st.k].slice(0, 22)}…` : M.INPUTS5[st.k]), 'val'),
      ...[0, 1, 2, 3].map(r => live(() => (st.out > 0.5 ? V(gx - 0.1, gy - 1.5 - r * 0.38, -0.3) : null), () => [...M.DIG5[st.k].slice(r * 16, r * 16 + 16)].map((ch, j) => (M.DIFF5[st.k].includes(r * 16 + j) ? R(ch) : ch)).join(''), 'code')),
      live(() => V(gx - 0.5, gy + 0.95, -0.3), () => `${M.INPUTS5[st.k].length} caracteres entran → salen 64 dígitos${st.k ? `, ${M.DIFF5[st.k].length} cambiaron` : ''}`, 'board'));
    ups.push(s => {
      st = M.hashAt(M.T(s, 'hash'));
      inp.scale.set(w0(st.k), 1, 1); inp.position.lerpVectors(p0, p1, st.go); inp.visible = st.go < 0.98 && st.fade > 0.01;
      cells.forEach((m, i) => { m.material = st.out > 0.5 && M.DIFF5[st.k].includes(i) ? RED() : PAPER(); m.scale.set(1, 1, 0.3 + 0.7 * st.out * st.fade); });
    });
  }

  // ---------- 4.2 collisions: 17 words into a 4-bit hash's 16 outputs ----------
  {
    const ox = ST.collide, bw = 0.8, x0 = ox - 6, n = M.TOY_OUT;
    const bg = asm('bins6', root, { title: `${n} salidas`, sub: `un hash de juguete de ${M.TOY_BITS} bits` });
    for (let b = 0; b < n; b++) { const x = x0 + b * bw; part(bg, box(bw - 0.08, 0.06, 0.8, 0.02), { pal: 'base', tone: 'lo', name: `Salida ${b.toString(16)}`, pos: [x, 0.03, 0] }); [-1, 1].forEach(e => part(bg, box(0.04, 1.6, 0.8, 0.01), { pal: 'base', tone: 'faint', name: `Salida ${b.toString(16)}`, pos: [x + e * (bw / 2 - 0.02), 0.8, 0] })); }
    const kg = asm('balls6', root, { title: "Palabras", sub: "cada una cae en la salida que indica su hash" });
    const balls = M.WORDS6.map((w, i) => moved(part(kg, new THREE.SphereGeometry(0.26, 20, 14), { pal: 'paper', tone: 'mid', name: `“${w}” → salida ${M.BIN6[i].toString(16)}` })));
    const level = M.BIN6.map((b, i) => M.BIN6.slice(0, i).filter(x => x === b).length);
    let t = 0, nIn = 0;
    labels.push(...Array.from({ length: n }, (_, b) => mark(b.toString(16), () => V(x0 + b * bw, -0.35, 0.6), 'tick')),
      live(() => { const i = nIn - 1; return i >= 0 ? V(x0 + M.BIN6[i] * bw, 0.3 + level[i] * 0.52 + 0.6, 0.3) : null; }, () => esc(M.WORDS6[Math.max(0, nIn - 1)]), 'val'),
      live(() => V(x0 - 0.3, 3.2, 0), () => (nIn > M.FIRST6 ? `${R(`colisión: “${M.WORDS6[M.FIRST6]}” y “${M.WORDS6[M.PARTNER6]}” tienen el mismo hash ${M.BIN6[M.FIRST6].toString(16)}`)}` : `${nIn} de ${M.WORDS6.length} palabras introducidas`), 'board'));
    ups.push(s => {
      t = M.T(s, 'collide'); nIn = M.collideAt(t);
      balls.forEach((m, i) => {
        const t0 = M.DROP6.t0 + i * M.DROP6.gap, u = M.smooth((t - t0) / (M.DROP6.gap * 0.8)), y = 0.3 + level[i] * 0.52;
        m.visible = t >= t0 && t < M.RUN.collide - 0.4;
        m.position.set(x0 + M.BIN6[i] * bw, y + (1 - u) * 3.4, 0);
        const shared = M.BIN6.some((b, j) => j !== i && b === M.BIN6[i] && M.DROP6.t0 + j * M.DROP6.gap <= t);
        m.material = shared && u > 0.95 ? RED() : PAPER();
      });
    });
  }

  // ---------- 4.2 storing passwords: two users, one password; unsalted hashes match, salted ones don't ----------
  {
    const ox = ST.salt, mach = V(ox - 1.4, 0, 0.4), zs = [-0.5, 1.3], bx = ox + 5.4, by = 2.3, bz = -1.4;
    const sg = asm('salt7', root, { title: "Sal", sub: "bits aleatorios, únicos para cada usuario" });
    const pw = zs.map((z, i) => packet(sg, `contraseña de ${M.USERS7[i][0]}`, 'paper', [1.2, 0.3, 0.4]));
    const sl = zs.map((z, i) => packet(sg, `sal de ${M.USERS7[i][0]}`, 'blue', [0.7, 0.3, 0.4]));
    hasher(sg, mach, "Función hash (SHA-256)", 1.3);
    const tg = asm('table7', root, { title: "El directorio almacenado", sub: "usuario, sal, hash" });
    board(tg, bx, by, bz, 6.8, 2.2, "Directorio usuario:contraseña");
    const outs = zs.map((z, i) => packet(tg, `hash almacenado de ${M.USERS7[i][0]}`, 'red', [2.2, 0.16, 0.4]));
    let st = M.saltAt(0);
    const dig = i => (st.salted ? M.SALTED7[i] : M.PLAIN7[i]);
    labels.push(...zs.map((z, i) => mark(M.USERS7[i][0], () => V(ox - 9.2, 0.6, z + 0.2), 'board')),
      ...zs.map((z, i) => live(() => (pw[i].visible ? pw[i].position.clone().add(V(0, 0.4, 0)) : null), () => M.PW7, 'val')),
      ...zs.map((z, i) => live(() => (sl[i].visible ? sl[i].position.clone().add(V(0, 0.4, 0)) : null), () => B(M.USERS7[i][1]), 'val')),
      live(() => V(bx - 3.2, by + 0.6, bz), () => (st.salted ? "SHA-256(sal + contraseña)" : 'SHA-256(password)'), 'board'),
      ...rows(2, bx - 3.1, by - 0.1, bz, 0.6, i => (st.out > 0.5 ? `${M.USERS7[i][0].padEnd(5)} ${st.salted ? M.USERS7[i][1] : '—'.padEnd(8)} ${st.salted ? B(M.short(dig(i), 14)) : R(M.short(dig(i), 14))}` : `${M.USERS7[i][0]}`)),
      live(() => V(bx - 3.1, by + 1.55, bz + 0.1), () => (st.out > 0.5 ? (st.salted ? B("hashes distintos") : R("hashes idénticos")) : ''), 'vec'));
    ups.push(s => {
      st = M.saltAt(M.T(s, 'salt'));
      zs.forEach((z, i) => {
        const a = V(ox - 7.6, 0.4, z), b = mach.clone().add(V(-1.6, 1.0, z - 0.4));
        pw[i].position.lerpVectors(a, b, st.go); pw[i].visible = st.go < 0.98 && st.fade > 0.01;
        sl[i].position.lerpVectors(a.clone().add(V(1.1, 0, 0)), b, st.go); sl[i].visible = st.salted && st.go < 0.98 && st.fade > 0.01;
        outs[i].visible = st.out > 0.01 && st.fade > 0.01; outs[i].material = st.salted ? BLUE() : RED();
        outs[i].position.lerpVectors(mach.clone().add(V(2.0, 1.0, z - 0.4)), V(bx - 1.0, 0.3 + i * 0.7, 0.9), st.out);
      });
    });
  }

  // ---------- 4.2 online vs offline: the same guesses at a portal that locks, and at a stolen hash ----------
  {
    const ox = ST.onoff, aOn = V(ox - 8, 0, 0.4), portal = V(ox - 2.6, 0, 0.4), aOff = V(ox + 3, 0, 0.4), mini = V(ox + 6.6, 0, 0.4);
    const og = asm('portal8', root, { title: "Un ataque en línea", sub: `un portal activo: se bloquea tras ${M.LOCK} intentos no válidos` });
    device(og, 'laptop', aOn, "Laptop del adversario", 'dark', 1.4); device(og, 'server', portal, "Portal de inicio de sesión", 'paper', 1.3);
    const lock = padlock(og, 'red', "Bloqueo de cuenta", 1.1); lock.position.copy(portal).add(V(0, 2.5, 0.2)); lock.userData.home = null;
    const gOn = packet(og, "Intento", 'red', [0.4, 0.3, 0.3]);
    const fg = asm('offline8', root, { title: "Un ataque sin conexión", sub: "un hash robado, descifrado en la computadora del adversario" });
    device(fg, 'laptop', aOff, "Laptop del adversario", 'dark', 1.4);
    hasher(fg, mini, "Herramienta para descifrar hashes", 0.8);
    const file = sheet(fg, "Archivo de hashes robado", 'paper', [1.2, 0.9]); file.position.copy(mini).add(V(0, 0.05, 2.2));
    const gOff = packet(fg, "Intento", 'red', [0.32, 0.24, 0.24]);
    let t = 0, st = M.onoffAt(0);
    const tried = () => M.triedOnline(t), off = () => Math.min(M.HIT8, st.off), found = () => st.off > M.HIT8 || (st.off === M.HIT8 && st.offW > 0.7);
    labels.push(mark('online', () => aOn.clone().add(V(-0.6, 2.4, 0)), 'board'), mark('offline', () => aOff.clone().add(V(-0.6, 2.4, 0)), 'board'),
      live(() => portal.clone().add(V(0, -0.4, 1.9)), () => (tried() >= M.LOCK ? R(`bloqueada tras ${M.LOCK} intentos no válidos`) : `intentos no válidos: ${tried()} de ${M.LOCK}`), 'mark'),
      live(() => (gOn.visible ? gOn.position.clone().add(V(0, 0.42, 0)) : null), () => esc(M.GUESS8[Math.max(0, Math.min(st.on, M.GUESS8.length - 1))]), 'val'),
      live(() => (gOff.visible ? gOff.position.clone().add(V(0, 0.42, 0)) : null), () => esc(M.GUESS8[Math.max(0, off())]), 'val'),
      live(() => mini.clone().add(V(0, -0.4, 3.4)), () => (found() ? R(`coincide: “${M.GUESS8[M.HIT8]}”, intento ${M.HIT8 + 1}`) : `hash robado ${M.short(M.HASH8, 10)}`), 'mark'),
      live(() => aOff.clone().add(V(0, -0.4, 1.9)), () => `intentos probados: ${Math.max(0, Math.min(M.HIT8 + 1, st.off + (st.offW > 0.7 ? 1 : 0)))}, sin bloqueo`, 'mark'));
    ups.push(s => {
      t = M.T(s, 'onoff'); st = M.onoffAt(t);
      const k = st.on, u = st.onW, locked = tried() >= M.LOCK;
      lock.shut(locked ? 1 : 0); lock.visible = t > M.ON8.t0;
      gOn.visible = k >= 0 && k < M.GUESS8.length;
      if (gOn.visible) { const a = aOn.clone().setY(0.9), b = portal.clone().add(V(-0.6, 0.9, 0)); gOn.position.copy(k >= M.LOCK ? (u < 0.5 ? a.clone().lerp(b, u * 1.6) : b.clone().lerp(a, (u - 0.5) * 2 * 0.6)) : a.lerp(b, Math.min(1, u / 0.7))); }
      const j = st.off;
      gOff.visible = j >= 0 && j <= M.HIT8;
      if (gOff.visible) gOff.position.lerpVectors(aOff.clone().add(V(0.6, 0.9, 0)), mini.clone().add(V(-0.9, 0.7, 0)), j === M.HIT8 ? Math.min(1, st.offW / 0.7) : Math.min(1, st.offW / 0.7));
      file.material = found() ? RED() : PAPER();
    });
  }

  // ---------- 4.2 spraying (one password, many accounts) and credential stuffing (many pairs, one router) ----------
  {
    const ox = ST.spray, atk = V(ox - 9, 0, 0.4), n = M.SPRAY.users.length, acc = M.SPRAY.users.map((u, i) => V(ox - 5.8 + (i % 3) * 2.2, 0, i < 3 ? -1.2 : 1.4)), rt = V(ox + 7.6, 0, 0.4);
    const sg = asm('spray9', root, { title: "Password spraying", sub: `“${M.SPRAY.pw}” contra ${n} cuentas` });
    device(sg, 'laptop', atk, "Laptop del adversario", 'dark', 1.4);
    const pads = acc.map((p, i) => moved(part(sg, box(1.3, 0.2, 0.7, 0.03), { pal: 'paper', tone: 'mid', name: `Cuenta ${M.SPRAY.users[i]}`, pos: p.clone().setY(0.1).toArray() })));
    const g1 = packet(sg, `Intento de inicio de sesión: “${M.SPRAY.pw}”`, 'red', [0.36, 0.26, 0.26]);
    const cg = asm('stuff9', root, { title: "Credential stuffing", sub: "pares usuario:contraseña predeterminados en un dispositivo" });
    const R9 = device(cg, 'router', rt, "Enrutador", 'paper', 1.8);
    board(cg, ox + 2.4, 1.6, -1.2, 3.6, 3.0, "Lista de credenciales predeterminadas");
    const g2 = packet(cg, "Intento de inicio de sesión", 'red', [0.36, 0.26, 0.26]);
    let t = 0, a = M.sprayAt(0), k2 = -1, w2 = 0;
    const per2 = (M.RUN.spray - 2) / M.STUFF.pairs.length, hit = i => M.SPRAY.users[i] === M.SPRAY.weak;
    labels.push(...acc.map((p, i) => live(() => p.clone().add(V(0, 0.6, 0)), () => (a.k > i || (a.k === i && a.w > 0.6) ? (hit(i) ? R(`${M.SPRAY.users[i]}: entrada`) : `${M.SPRAY.users[i]} ✕`) : M.SPRAY.users[i]), 'val')),
      mark(`“${M.SPRAY.pw}”`, () => atk.clone().add(V(0, 2.0, 0)), 'board'),
      ...rows(M.STUFF.pairs.length, ox + 0.9, 2.6, -1.2, 0.5, i => { const s = M.STUFF.pairs[i].join(':'); return i === k2 ? (i === M.STUFF.works && w2 > 0.6 ? R(`${s}  ✓`) : R(s)) : i < k2 ? `${s}  ✕` : s; }),
      live(() => rt.clone().add(V(0, 2.0, 0)), () => (k2 > M.STUFF.works || (k2 === M.STUFF.works && w2 > 0.6) ? R(`router: funciona ${M.STUFF.pairs[M.STUFF.works].join(':')}`) : 'router'), 'mark'));
    ups.push(s => {
      t = M.T(s, 'spray'); a = M.sprayAt(t);
      k2 = Math.min(M.STUFF.works, Math.floor((t - 0.6) / per2)); w2 = M.frac((t - 0.6) / per2);
      if (k2 === M.STUFF.works && Math.floor((t - 0.6) / per2) > M.STUFF.works) w2 = 1;
      g1.visible = a.k >= 0 && a.k < n; if (g1.visible) g1.position.lerpVectors(atk.clone().add(V(0.6, 0.9, 0)), acc[a.k].clone().add(V(-0.7, 0.4, 0)), Math.min(1, a.w / 0.6));
      pads.forEach((m, i) => { m.material = hit(i) && (a.k > i || (a.k === i && a.w > 0.6)) ? RED() : PAPER(); });
      g2.visible = k2 >= 0; if (g2.visible) g2.position.lerpVectors(V(ox + 4.4, 2.6 - k2 * 0.5, -1.0), rt.clone().add(V(-0.6, 0.6, 0)), Math.min(1, w2 / 0.6));
      paint(R9, k2 === M.STUFF.works && w2 > 0.6 ? RED() : PAPER());
    });
  }

  // ---------- 4.2 a rainbow table: captured hashes looked up in a table sorted by hash; a salted one is not there ----------
  {
    const ox = ST.crack, tx = ox + 0.6, ty = 3.6, tz = -1.0, lh = 0.48, cx = ox - 7.4, cy = 2.4;
    const rg = asm('rainbow', root, { title: "Una tabla arcoíris", sub: `${M.DICT10.length} contraseñas comunes, ordenadas por hash` });
    board(rg, tx + 3.0, ty - 1.7, tz, 7.4, 4.6, "Tabla arcoíris");
    const cg = asm('captured', root, { title: "Hashes capturados", sub: "de una base de datos vulnerada (y uno con sal)" });
    board(cg, cx + 2.2, cy - 0.6, tz, 5.2, 2.8, "Hashes capturados");
    const caps = [...M.BREACH10.map(b => [b.u, b.h]), ["ana (con sal)", M.SALTED10]];
    let st = M.crackAt(0);
    const hitRow = k => M.RAINBOW.findIndex(r => r[0] === caps[k][1]);
    // the cursor walks the sorted table down to where the hash is (or would be)
    const stopRow = k => { const h = caps[k][1], i = M.RAINBOW.findIndex(r => r[0] >= h); return i < 0 ? M.RAINBOW.length - 1 : i; };
    labels.push(mark("hash (ordenado) → contraseña", () => V(tx, ty + 0.55, tz), 'board'), mark('captured', () => V(cx, cy + 0.6, tz), 'board'),
      ...rows(M.RAINBOW.length, tx, ty, tz, lh, i => { const s = `${M.short(M.RAINBOW[i][0], 14)}  ${M.RAINBOW[i][1]}`; return (st.scan > 0.98 ? hitRow(st.k) === i : Math.floor(stopRow(st.k) * st.scan) === i && st.scan > 0.02) ? R(s) : s; }),
      ...rows(caps.length, cx, cy, tz, 0.55, i => { const s = `${caps[i][0].padEnd(13)} ${M.short(caps[i][1], 10)}`; return i === st.k ? R(s) : s; }),
      live(() => V(tx, ty - M.RAINBOW.length * lh - 0.75, tz + 0.1), () => (st.scan > 0.98 ? (hitRow(st.k) >= 0 ? R(`encontrado: ${caps[st.k][0]} → “${M.RAINBOW[hitRow(st.k)][1]}”`) : `no está en la tabla${st.k === caps.length - 1 ? ": la sal cambió el hash" : ''}`) : 'searching…'), 'vec'));
    ups.push(s => {
      st = M.crackAt(M.T(s, 'crack'));
    });
  }

  // ---------- 4.2 the four kinds of factor, and a door that needs two ----------
  {
    const ox = ST.factors, xs = [-6.4, -3.4, -0.4, 2.6], door = V(ox + 6.6, 0, -0.4);
    const keys = ['f_knowledge', 'f_possession', 'f_biometric', 'f_location'];
    const FACTOR_TITLE = { knowledge: "Factor de conocimiento", possession: "Factor de posesión", biometric: "Factor biométrico", location: "Factor de ubicación" };
    const g = M.FACTORS.map(([k, w], i) => asm(keys[i], root, { title: FACTOR_TITLE[k], sub: w }));
    const pl = xs.map((x, i) => moved(part(g[i], box(2.2, 0.3, 1.8, 0.04), { pal: 'paper', tone: 'mid', name: `factor ${M.FACTORS[i][0]}`, pos: [ox + x, 0.15, 0] })));
    // knowledge: a keypad; possession: a phone; biometric: a fingerprint; location: a map pin
    for (let r = 0; r < 3; r++) for (let c2 = 0; c2 < 3; c2++) part(g[0], box(0.3, 0.12, 0.3, 0.03), { pal: 'base', tone: 'mid', name: "Teclado numérico (PIN)", pos: [ox + xs[0] - 0.4 + c2 * 0.4, 0.36, -0.4 + r * 0.4] });
    device(g[1], 'phone', V(ox + xs[1], 0.3, 0), "Teléfono (posesión)", 'paper', 1.3);
    [0.14, 0.26, 0.38, 0.5].forEach(rr => part(g[2], new THREE.TorusGeometry(rr, 0.03, 8, 40, Math.PI * 1.6), { pal: 'dark', tone: 'mid', name: "Huella dactilar (biométrico)", pos: [ox + xs[2], 0.9, 0], rot: [0, 0, 0.5] }));
    part(g[3], new THREE.ConeGeometry(0.28, 0.8, 24), { pal: 'dark', tone: 'mid', name: "Indicador de ubicación", pos: [ox + xs[3], 0.75, 0], rot: [Math.PI, 0, 0] });
    part(g[3], new THREE.SphereGeometry(0.34, 20, 14), { pal: 'dark', tone: 'mid', name: "Indicador de ubicación", pos: [ox + xs[3], 1.25, 0] });
    const mg = asm('mfa', root, { title: "Autenticación multifactor", sub: "dos factores distintos antes de que se abra la puerta" });
    part(mg, box(0.2, 3.2, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Marco de la puerta", pos: [door.x - 1.0, 1.6, door.z] });
    part(mg, box(0.2, 3.2, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Marco de la puerta", pos: [door.x + 1.0, 1.6, door.z] });
    part(mg, box(2.2, 0.2, 0.3, 0.02), { pal: 'dark', tone: 'mid', name: "Marco de la puerta", pos: [door.x, 3.3, door.z] });
    const hinge = new THREE.Group(); hinge.position.set(door.x - 0.9, 0, door.z); mg.add(hinge);
    part(hinge, box(1.8, 3.0, 0.1, 0.02), { pal: 'paper', tone: 'mid', name: "Puerta", pos: [0.9, 1.5, 0] });
    const locks = [0, 1].map(i => { const l = padlock(mg, i ? 'blue' : 'red', i ? "Segundo factor: código del teléfono" : "Primer factor: contraseña", 0.9); l.position.set(door.x + 0.3, 2.0 - i * 0.9, door.z + 0.3); l.userData.home = null; return l; });
    let st = M.factorsAt(0);
    labels.push(...M.FACTORS.map(([k, w], i) => live(() => V(ox + xs[i], -0.3, 1.5), () => (st.lit === i && st.one < 0.5 ? R(k) : k), 'board')),
      live(() => door.clone().add(V(0, 3.9, 0)), () => (st.open > 0.5 ? B("dos factores: abierta") : `factores dados: ${(st.one > 0.5) + (st.two > 0.5)} de 2`), 'vec'));
    ups.push(s => {
      st = M.factorsAt(M.T(s, 'factors'));
      pl.forEach((m, i) => { m.material = st.one < 0.5 && st.lit === i && st.fade > 0.5 ? RED() : (st.one > 0.5 && i === M.MFA[0]) || (st.two > 0.5 && i === M.MFA[1]) ? BLUE() : PAPER(); });
      locks[0].shut(1 - st.one); locks[1].shut(1 - st.two);
      hinge.rotation.y = st.open * 1.2 * st.fade;
      locks.forEach(l => { l.visible = st.open < 0.5; });
    });
  }

  // ---------- 4.2 login settings: possible passwords as sets are added, and as length grows (log scale) ----------
  {
    const ox = ST.settings, Bd = graphBoard(root, { at: [ox - 6.4, -0.6, -0.6], x: [0, 10], y: [0, 24], unit: [1.3, 0.2], grid: [0, 4], ticks: [10, 4], axes: true });
    const bg = asm('bars12', root, { title: `Contraseñas de ${M.LEN12} caracteres`, sub: "a medida que se exigen más conjuntos de caracteres" });
    const lg = asm('lens12', root, { title: "Contraseñas más largas", sub: "los 94 caracteres" });
    const mk = (g, x, v, pal, name) => ({ m: moved(part(g, box(0.9, 1, 0.5, 0.03), { pal, tone: 'mid', name })), x, h: Math.log10(v) });
    const bars = [...M.SETS.map(([nm, n], i) => mk(bg, 0.8 + i * 1.1, n ** M.LEN12, 'red', `${nm}: ${n} caracteres`)), ...M.LENS12.map((L, i) => mk(lg, 5.9 + i * 1.1, 94 ** L, 'blue', `${L} characters`))];
    let st = M.settingsAt(0);
    labels.push(...[0, 4, 8, 12, 16, 20, 24].map(k => ({ cls: 'tick', html: `10<sup>${k}</sup>`, at: () => Bd.P(0, k).add(V(-0.1, 0, 0)) })),
      mark("contraseñas posibles", () => Bd.P(0, 24).add(V(-0.4, 0.75, 0)), 'board'),
      ...M.SETS.map(([nm, n], i) => mark(`${['a–z', '+A–Z', '+0–9', '+!@#'][i]}<br>${n}`, () => Bd.P(bars[i].x, 0).add(V(0, -0.55, 0.3)), 'tick')),
      ...M.LENS12.map((L, i) => mark(`${L} chars`, () => Bd.P(bars[4 + i].x, 0).add(V(0.3, -0.45, 0.3)), 'tick')),
      mark(`${M.LEN12} caracteres, conjuntos agregados`, () => Bd.P(0.4, 22.5), 'board'), mark("94 caracteres, más largas", () => Bd.P(5.5, 26.2), 'board'),
      ...bars.map(b => live(() => (st.grow > 0.95 ? Bd.P(b.x, b.h, 0.3).add(V(0, 0.35, 0)) : null), () => M.human(M.secs(10 ** b.h)), 'val')));
    ups.push(s => {
      st = M.settingsAt(M.T(s, 'settings'));
      bars.forEach((b, i) => { const g = M.smooth(st.grow * 1.6 - i * 0.08) * st.fade, h = Math.max(b.h * g, 0.01); b.m.scale.set(1, h * Bd.uy, 1); b.m.position.copy(Bd.P(b.x, h / 2, 0.3)); b.m.visible = g > 0.01; });
    });
  }

  // ---------- 4.3 three policies, each a standing document ----------
  {
    const ox = ST.policy, xs = [-6.8, 0, 6.8], keys = ['pol0', 'pol1', 'pol2'];
    const docs = M.POLICIES.map(([nm, rs], i) => { const g = asm(keys[i], root, { title: `Política: ${nm}`, sub: `${rs.length} reglas (hipotéticas)` }); return moved(part(g, box(6.4, 4.2, 0.1, 0.03), { pal: 'board', tone: 'lo', name: `Política: ${nm}`, pos: [ox + xs[i], 2.1, -0.6] })); });
    let st = M.policyAt(0);
    labels.push(...M.POLICIES.map(([nm], i) => live(() => V(ox + xs[i] - 2.9, 3.85, -0.4), () => (st.k === i ? R(`${nm} policy`) : `${nm} policy`), 'board')),
      ...M.POLICIES.flatMap(([, rs], i) => rows(rs.length, ox + xs[i] - 2.9, 3.1, -0.6, 0.5, j => (st.k === i && st.w * rs.length * 1.4 > j ? R(`· ${esc(rs[j])}`) : `· ${esc(rs[j])}`))));
    ups.push(s => { st = M.policyAt(M.T(s, 'policy')); docs.forEach((d, i) => { d.position.z = -0.6 + (i === st.k ? 0.5 * M.smooth(st.w * 6) * (1 - M.smooth((st.w - 0.9) * 10)) : 0); }); });
  }

  // ---------- 4.3 anti-malware: a signature scan into quarantine; and the same exploit against unpatched and patched ----------
  {
    const ox = ST.antimal, fx = i => ox - 10 + i * 1.5, fz = 1.0, qx = ox - 1.0;
    const sg = asm('scanner', root, { title: "El análisis", sub: "el hash de cada archivo contra las firmas" });
    const files = M.FILES14.map(([nm], i) => moved(part(sg, box(0.8, 1.0, 0.12, 0.03), { pal: 'paper', tone: 'mid', name: nm, pos: [fx(i), 0.5, fz] })));
    const bar = moved(part(sg, box(0.1, 1.5, 0.9, 0.02), { pal: 'red', tone: 'hi', name: "Scanner" }));
    const dg = asm('sigdb', root, { title: "Base de datos de firmas", sub: "hashes de malware conocido" });
    board(dg, ox - 6.6, 3.0, -1.4, 5.4, 1.9, "Base de datos de firmas");
    const qg = asm('quar', root, { title: "Cuarentena", sub: "las coincidencias se aíslan y luego se eliminan" });
    part(qg, box(2.2, 0.14, 1.8, 0.03), { pal: 'base', tone: 'lo', name: "Cuarentena", pos: [qx, 0.07, fz] });
    const pg = asm('patch', root, { title: "Aplicación de parches", sub: `versión ${M.PATCH.old} y ${M.PATCH.fixed}` });
    const L1 = device(pg, 'laptop', V(ox + 3.4, 0, 0.6), `Laptop, versión ${M.PATCH.old}`, 'paper', 1.6), L2 = device(pg, 'laptop', V(ox + 7.4, 0, 0.6), `Laptop, versión ${M.PATCH.fixed}`, 'paper', 1.6);
    const shield = part(pg, box(1.9, 1.6, 0.08, 0.03), { pal: 'blue', tone: 'mid', name: "Con parche", pos: [ox + 7.4, 0.8, 1.6], mat: shadeMat('blue', { opacity: 0.3 }) });
    const ex = [0, 1].map(i => packet(pg, "Exploit de una vulnerabilidad conocida", 'red', [0.4, 0.3, 0.3]));
    let st = M.antimalAt(0), t = 0;
    const qPos = (n) => V(qx - 0.6 + n * 1.0, 0.64, fz);
    labels.push(mark('signatures', () => V(ox - 9.1, 4.25, -1.2), 'board'), live(() => V(qx, -0.3, fz + 1.4), () => { const q = M.FILES14.filter((f, i) => M.BAD14[i] && (st.k > i || (st.k === i && st.w > 0.6))).map(f => esc(f[0])); return q.length ? `quarantine: ${R(q.join(', '))}` : 'quarantine'; }, 'mark'),
      ...rows(M.SIG14.length, ox - 9.0, 3.6, -1.4, 0.5, i => (st.k >= 0 && st.k < M.FILES14.length && M.FHASH14[st.k] === M.SIG14[i] && st.w > 0.5 ? R(M.short(M.SIG14[i], 22)) : M.short(M.SIG14[i], 22))),
      ...M.FILES14.map(([nm], i) => live(() => (M.BAD14[i] && (st.k > i || (st.k === i && st.w > 0.6)) ? null : files[i].position.clone().add(V(0.4, i % 2 ? 1.15 : 0.75, 0.1))), () => esc(nm), 'tick')),
      live(() => (st.k >= 0 && st.k < M.FILES14.length ? V(fx(0) - 0.4, -0.5, fz + 1.4) : null), () => `${esc(M.FILES14[st.k][0])}: ${M.short(M.FHASH14[st.k], 10)} ${st.w > 0.5 ? (M.BAD14[st.k] ? R('match') : "sin coincidencia") : ''}`, 'board'),
      mark(`v${M.PATCH.old}`, () => V(ox + 3.4, 2.2, 0.6), 'board'), mark(`v${M.PATCH.fixed}`, () => V(ox + 7.4, 2.2, 0.6), 'board'),
      live(() => (st.hit ? V(ox + 3.4, -0.4, 2.2) : null), () => R('exploited'), 'vec'), live(() => (st.hit ? V(ox + 7.4, -0.4, 2.2) : null), () => B("con parche: sin efecto"), 'vec'));
    const order = M.BAD14.map((b, i) => (b ? M.BAD14.slice(0, i).filter(Boolean).length : -1));
    ups.push(s => {
      t = M.T(s, 'antimal'); st = M.antimalAt(t);
      const on = st.k >= 0 && st.k < M.FILES14.length;
      bar.visible = on; if (on) bar.position.set(fx(st.k) - 0.5 + st.w, 0.75, fz);
      files.forEach((m, i) => {
        const done = st.k > i || (st.k === i && st.w > 0.5), go = M.BAD14[i] ? M.smooth(st.k > i ? 1 : st.k === i ? (st.w - 0.55) / 0.4 : 0) : 0;
        m.material = M.BAD14[i] && done ? RED() : PAPER();
        arc(m.position, V(fx(i), 0.5, fz), qPos(order[i]), go, 1.2);
        m.visible = t < M.RUN.antimal - 0.4;
      });
      ex.forEach((m, i) => {
        const tgt = V(ox + 3.4 + 4 * i, 0.9, i ? 1.6 : 0.6), a = V(ox + 3.4 + 4 * i, 3.4, 2.4);
        m.visible = st.ex > 0.01 && t < M.RUN.antimal - 0.4;
        m.position.lerpVectors(a, tgt, st.ex);
        if (i && st.hit) m.position.add(V(0, Math.min(1.2, (t - M.PATCH.hit) * 1.5), 0.4));
      });
      paint(L1, st.hit ? RED() : PAPER()); shield.visible = true;
    });
  }

  // ---------- 4.3 a host firewall: each packet checked against the ACL from the top; the first match decides ----------
  {
    const ox = ST.fw, lap = V(ox + 6.4, 0, 0.6), wall = ox + 3.8, ax = ox - 7.6, ay = 3.6, lh = 0.56;
    const hg = asm('hostfw', root, { title: "Firewall basado en el host", sub: `software en ${M.HOST15}` });
    device(hg, 'laptop', lap, `Laptop ${M.HOST15}`, 'paper', 1.8);
    part(hg, box(0.24, 2.6, 2.6, 0.03), { pal: 'dark', tone: 'mid', name: "Cortafuegos de host", pos: [wall, 1.3, 0.6], mat: shadeMat('dark', { opacity: 0.45 }) });
    const ag = asm('acl', root, { title: "La ACL", sub: "reglas en orden; se aplica la primera coincidencia" });
    board(ag, ax + 4.3, ay - 1.15, -1.4, 9.2, 3.6, "Reglas del firewall");
    const kg = asm('pkts15', root, { title: "Paquetes", sub: "de entrada y de salida de la laptop" });
    const p = packet(kg, "Paquete", 'red', [0.6, 0.4, 0.4]);
    let st = M.fwAt(0);
    const P = () => M.PKTS15[st.k], m = () => M.FW15[st.k], allow = () => M.RULES15[m()][0] === 'ALLOW';
    const row = i => { const r = M.RULES15[i]; return `${i + 1} ${r[0].padEnd(5)} ${r[1].padEnd(3)} ${String(r[2]).padEnd(3)} ${String(r[3]).padEnd(3)} ${r[4]}`; };
    const scanRow = () => Math.min(m(), st.scan * (m() + 1));
    labels.push(mark('#  action dir proto port remote', () => V(ax, ay + 0.6, -1.3), 'code'),
      ...rows(M.RULES15.length, ax, ay, -1.4, lh, i => (st.scan >= 1 ? (i === m() ? (allow() ? B(row(i)) : R(row(i))) : row(i)) : st.go > 0.9 && i === Math.floor(scanRow()) ? R(row(i)) : row(i))),
      live(() => (p.visible ? p.position.clone().add(V(0, 1.4, 0)) : null), () => `${P()[0]} ${P()[1]} ${P()[2]} ${P()[0] === 'IN' ? 'from' : 'to'} ${P()[3]}`, 'val'),
      live(() => V(ax, ay - M.RULES15.length * lh - 0.35, -1.3), () => (st.scan >= 1 ? `primera coincidencia: regla ${m() + 1}, ${allow() ? B('ALLOW') : R('DENY')}` : `revisando la regla ${Math.floor(scanRow()) + 1}`), 'board'));
    ups.push(s => {
      st = M.fwAt(M.T(s, 'fw'));
      const out = P()[0] === 'OUT', far = V(ox - 1.4, 0.9, 1.6), atWall = V(wall + (out ? 0.5 : -0.5), 0.9, 0.9), near = lap.clone().add(V(0, 1.0, 0.4));
      const a = out ? near : far, b = out ? far : near;
      p.material = st.scan >= 1 ? (allow() ? BLUE() : RED()) : PAPER();
      p.visible = st.fade > 0.05;
      if (st.pass <= 0) p.position.lerpVectors(a, atWall, st.go);
      else p.position.copy(allow() ? atWall.clone().lerp(b, st.pass) : atWall.clone().add(V(0, -0.6 * st.pass, 0)));
    });
  }

  // ---------- 4.4 indicators of compromise: one board each for host, file and behavior ----------
  {
    const ox = ST.ioc, xs = [-6.9, 0, 6.9], keys = ['ioc_host', 'ioc_file', 'ioc_behavior'];
    const gs = M.IOCS.map(([, nm, where], i) => asm(keys[i], root, { title: `IoC de ${nm}`, sub: `hallado en ${where}` }));
    const bs = M.IOCS.map(([, nm], i) => moved(part(gs[i], box(6.6, 3.0, 0.1, 0.03), { pal: 'board', tone: 'lo', name: `indicadores de ${nm}`, pos: [ox + xs[i], 1.8, -0.6] })));
    // the file-based board also shows the file itself
    const file = moved(part(gs[1], box(0.8, 1.0, 0.12, 0.03), { pal: 'red', tone: 'mid', name: M.IOC_FILE.name, pos: [ox + xs[1], 0.5, 1.2] }));
    let st = M.iocAt(0);
    labels.push(...M.IOCS.map(([, nm], i) => live(() => V(ox + xs[i] - 3.1, 3.6, -0.4), () => (st.k === i ? R(nm) : nm), 'board')),
      ...M.IOCS.flatMap(([, , , ls], i) => rows(ls.length, ox + xs[i] - 3.1, 2.8, -0.6, 0.6, j => (st.k === i && st.w * 4 > j ? R(esc(ls[j])) : esc(ls[j])))),
      mark(M.IOC_FILE.name, () => file.position.clone().add(V(0, 0.8, 0)), 'tick'));
    ups.push(s => { st = M.iocAt(M.T(s, 'ioc')); bs.forEach((b, i) => { b.position.z = -0.6 + (i === st.k ? 0.4 * M.smooth(st.w * 6) * (1 - M.smooth((st.w - 0.9) * 10)) : 0); }); file.material = st.k === 1 && st.w > 0.4 ? RED() : PAPER(); });
  }

  // ---------- 4.4 choosing detection: each device beside a bar of what it can spare, and what each tool needs ----------
  {
    const ox = ST.choose, xs = [-6, -2, 2, 6], sc = 0.06, cap = M.DEV17.map(d => d[2]);
    const dg = asm('dev17', root, { title: "Cuatro dispositivos", sub: "capacidad disponible para una herramienta de detección (hipotética)" });
    M.DEV17.forEach(([kind, nm], i) => device(dg, kind === 'embedded' ? 'thermostat' : kind, V(ox + xs[i] - 0.9, 0, 0.4), nm, 'paper', 1.2));
    const ghosts = cap.map((c, i) => moved(part(dg, box(1.3, 1, 0.5, 0.02), { pal: 'base', tone: 'lo', name: `${M.DEV17[i][1]}: capacidad disponible ${c}`, mat: shadeMat('base', { opacity: 0.45 }) })));
    const sgp = asm('sig17', root, { title: "Herramienta basada en firmas", sub: `${M.TOOLS17.signature} unidades` });
    const agp = asm('ano17', root, { title: "Herramienta basada en anomalías", sub: `${M.TOOLS17.anomaly} unidades` });
    const sb = cap.map((c, i) => moved(part(sgp, box(0.5, 1, 0.4, 0.02), { pal: 'blue', tone: 'mid', name: `Herramienta de firmas en ${M.DEV17[i][1]}` })));
    const ab = cap.map((c, i) => moved(part(agp, box(0.5, 1, 0.4, 0.02), { pal: 'red', tone: 'mid', name: `Herramienta de anomalías en ${M.DEV17[i][1]}` })));
    const NOFIT = shadeMat('dark', { opacity: 0.35 });
    const H = c => Math.min(c, 60) * sc;        // the server's 100 is drawn cut at 60, to keep it on the page
    let st = M.chooseAt(0);
    labels.push(...M.DEV17.map(([, nm, c, crit], i) => mark(`${nm}: ${c}${crit ? " · crítico" : ''}`, () => V(ox + xs[i], -0.4, 1.6), 'board')),
      ...M.DEV17.map(([, , c], i) => live(() => (st.grow > 0.9 ? V(ox + xs[i] + 0.5, Math.max(H(c), H(c) + 0.15 + M.TOOLS17.anomaly * sc) + 0.6, 0) : null), () => { const f = M.fits17(c); return f.length === 2 ? (M.DEV17[i][3] ? B("ambos: híbrido") : 'either') : f.length ? B("solo firmas") : R('neither'); }, 'val')));
    ups.push(s => {
      st = M.chooseAt(M.T(s, 'choose'));
      const g = st.grow * st.fade;
      cap.forEach((c, i) => {
        const x = ox + xs[i] + 0.5;
        ghosts[i].scale.set(1, Math.max(H(c) * g, 0.01), 1); ghosts[i].position.set(x, H(c) * g / 2, -0.2); ghosts[i].visible = g > 0.01;
        [[sb[i], M.TOOLS17.signature, -0.3], [ab[i], M.TOOLS17.anomaly, 0.3]].forEach(([m, need, dx]) => {
          const ok = need <= c, h = need * sc * g;
          m.scale.set(1, Math.max(h, 0.01), 1); m.position.set(x + dx, (ok ? 0 : H(c) * g + 0.15) + h / 2, 0.15); m.visible = g > 0.01;
          m.material = ok ? (dx < 0 ? BLUE() : RED()) : NOFIT;
        });
      });
    });
  }

  // ---------- 4.4 an auth log, line by line; each attack's lines in red, tallied by source IP ----------
  {
    const ox = ST.authlog, lx = ox - 8.4, ly = 4.4, lz = -1.4, lh = 0.4, n = M.LOG18.length;
    const lg = asm('log18', root, { title: "auth.log", sub: `${n} líneas, host plant-hmi (hipotético)` });
    board(lg, lx + 6.4, ly - 3.3, lz, 13.4, 7.6, "Registro de autenticación");
    const tg = asm('tally', root, { title: "Por IP de origen", sub: "fallos, cuentas, patrón" });
    const ips = M.IP18.filter(r => r.kind !== 'normal');
    board(tg, ox + 10.4, 2.2, lz + 0.4, 6.6, 4.4, "Recuento por IP de origen");
    let st = M.authAt(0);
    const short = e => M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi sshd:', '').replace(' password for', '');
    const seen = r => M.LOG18.slice(0, st.n).filter(e => e.ip === r.ip), done = r => seen(r).length === r.fails + r.oks;
    labels.push(mark('auth.log', () => V(lx, ly + 0.55, lz), 'board'), mark("por IP de origen", () => V(ox + 7.4, 4.95, lz + 0.4), 'board'),
      ...rows(n, lx, ly, lz, lh, i => (i >= st.n ? null : M.kindOf(M.LOG18[i]) === 'normal' ? esc(`${String(i + 1).padStart(2)} ${short(M.LOG18[i])}`) : R(esc(`${String(i + 1).padStart(2)} ${short(M.LOG18[i])}`)))),
      ...rows(ips.length * 2, ox + 7.4, 4.0, lz + 0.4, 0.46, j => { const r = ips[j >> 1], e = seen(r); if (j % 2) return e.length && done(r) ? R(r.kind.split(' (')[0]) : ''; return e.length ? `${r.ip.padEnd(14)} ${e.filter(x => !x.ok).length}✕ ${new Set(e.map(x => x.user)).size} cta.` : r.ip; }));
    ups.push(s => { st = M.authAt(M.T(s, 'authlog')); });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
