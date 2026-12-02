// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Files, drives,
// servers and laptops are paper solids; queries, logs, paths and permissions are mono text on standing boards
// (../code.css), one label per line so a line can light; keys, padlocks and hash machines as in csp/impact.
// Color code: red is what the page is about (the attacker's input and what it reaches, an overwritten byte, a refused
// request, ciphertext, a changed digest digit, an attack's log line); blue the second quantity (the legitimate input,
// the control: a length check, the web root, an allowed request, a key, the sanitizer, a honeypot).
// Every moving thing runs on its scene's loop (model.js RUN), so the motion never jumps. Every user, file, address and
// log line is hypothetical.
import * as THREE from 'three';
import { rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat, TONE } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { sqli: 0, files: 40, xss: 80, buf: 120, trav: 160, cia: 200, states: 240, labels: 280, models: 320, blp: 360, perms: 400, aes: 440, pair: 480, keys: 520, san: 560, honey: 600, hash: 640, logs: 680 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const R = s => `<span class="r">${s}</span>`, B = s => `<span class="b">${s}</span>`, G = s => `<span class="c">${s}</span>`;
const RED = () => shadeMat('red'), BLUE = () => shadeMat('blue'), PAPER = () => shadeMat('paper'), DARK = () => shadeMat('dark');
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };
const arc = (out, a, b, u, h) => out.lerpVectors(a, b, u).setY(out.y + Math.sin(Math.PI * u) * h);
const moved = m => { m.userData.home = null; return m; };
const mid = (u, a = 0.01, b = 0.99) => u > a && u < b;

// a computing device standing on the table at pos (its foot); g.screen is the part recolored when it is compromised
function device(parent, kind, pos, name, pal = 'paper', s = 1) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); g.screen = P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'desktop') { g.screen = P(box(1.2, 0.82, 0.08, 0.03), { pos: [0, 0.78, 0] }); P(box(0.12, 0.34, 0.12, 0.02), { pal: 'base', pos: [0, 0.2, 0] }); P(box(0.62, 0.04, 0.4, 0.02), { pal: 'base', pos: [0, 0.02, 0] }); }
  else if (kind === 'server') { g.screen = P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  return g;
}
const paint = (g, mat) => { if (g.screen) g.screen.material = mat; };
// a small block that update() moves
const packet = (parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) => moved(part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name }));
// a standing board for text, its face toward the camera (+z)
const board = (parent, cx, cy, z, w, h, name) => part(parent, box(w, h, 0.08, 0.03), { pal: 'board', tone: 'lo', name, pos: [cx, cy, z] });
// mono text lines down a board from (x, y): html(i) gives line i (null leaves it out)
const rows = (n, x, y, z, lh, html) => Array.from({ length: n }, (_, i) => ({ cls: 'code', html: '', at: () => (html(i) === null ? null : V(x, y - i * lh, z + 0.08)), text: () => html(i) ?? '' }));
// a person: a body and a head
function person(parent, pos, name, pal = 'paper', s = 1) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  g.body = part(g, cyl(0.3, 1.0, 24, 0.22), { pal, tone: 'mid', name, pos: [0, 0.5, 0] });
  part(g, new THREE.SphereGeometry(0.24, 20, 14), { pal, tone: 'mid', name, pos: [0, 1.28, 0] });
  return g;
}
// a machine: a paper block with an intake on the left and an outlet on the right
function machine(parent, pos, name, pal = 'paper', [w, h, d] = [2.0, 1.5, 1.4]) {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  part(g, box(w, h, d, 0.08), { pal, tone: 'mid', name, pos: [0, h / 2, 0] });
  part(g, box(0.1, h * 0.34, d * 0.64, 0.02), { pal: 'dark', tone: 'mid', name: `${name}: entrada`, pos: [-w / 2, h * 0.55, 0] });
  part(g, box(0.1, h * 0.2, d * 0.64, 0.02), { pal: 'dark', tone: 'mid', name: `${name}: salida`, pos: [w / 2, h * 0.55, 0] });
  return g;
}
// a padlock: body and shackle, .shut(0..1)
function padlock(parent, pal, name, s = 1) {
  const g = new THREE.Group(); g.scale.setScalar(s); parent.add(g);
  g.body = part(g, box(0.62, 0.5, 0.24, 0.05), { pal, tone: 'hi', name });
  const sh = moved(part(g, new THREE.TorusGeometry(0.19, 0.05, 10, 24, Math.PI), { pal: 'dark', tone: 'hi', name: `${name}: arco` }));
  g.shut = a => { sh.position.set(0, 0.25 + 0.24 * (1 - a), 0); };
  g.shut(1);
  return g;
}
// a key: bow, shaft and bit
function keyShape(parent, pal, name, s = 1) {
  const g = new THREE.Group(); g.scale.setScalar(s); parent.add(g);
  part(g, new THREE.TorusGeometry(0.17, 0.06, 10, 24), { pal, tone: 'hi', name, pos: [-0.42, 0, 0] });
  part(g, box(0.62, 0.08, 0.08, 0.02), { pal, tone: 'hi', name, pos: [0.04, 0, 0] });
  part(g, box(0.08, 0.2, 0.08, 0.02), { pal, tone: 'hi', name, pos: [0.26, -0.1, 0] });
  part(g, box(0.08, 0.14, 0.08, 0.02), { pal, tone: 'hi', name, pos: [0.12, -0.07, 0] });
  return g;
}
// a file standing on its edge
const fileSheet = (parent, name, pal = 'paper', pos = [0, 0, 0], [w, h] = [0.8, 1.0]) => part(parent, box(w, h, 0.08, 0.02), { pal, tone: 'mid', name, pos });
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

  // ---------- opener and 5.1: a login form's input pasted into a query; the rows it returns ----------
  {
    const ox = ST.sqli, fx = ox - 7.6, qx = ox - 3.6, tx = ox + 4.2, n = M.USERS.length;
    const fg = asm('form', root, { title: "El formulario de inicio de sesión", sub: "un campo de entrada abierto" });
    board(fg, fx, 2.2, -1.2, 4.6, 1.8, "Formulario de inicio de sesión");
    part(fg, box(3.6, 0.42, 0.06, 0.02), { pal: 'paper', tone: 'mid', name: "Campo de nombre de usuario", pos: [fx, 2.0, -1.1] });
    const qg = asm('query', root, { title: "La consulta", sub: "la entrada pegada entre comillas" });
    board(qg, ox + 1.1, 5.0, -1.6, 10.8, 1.0, "Consulta SQL");
    const tg = asm('users', root, { title: "La tabla users", sub: `${n} filas (hipotéticas)` });
    part(tg, box(5.4, 0.2, 1.4, 0.03), { pal: 'base', tone: 'lo', name: "Base de datos", pos: [tx + 0.6, 0.1, -0.6] });
    const slab = M.USERS.map((u, i) => moved(part(tg, box(0.9, 0.36, 0.9, 0.03), { pal: 'paper', tone: 'mid', name: `Fila ${u.id}: ${u.name}` })));
    const pk = packet(qg, "La consulta, enviada a la base de datos", 'blue', [0.7, 0.4, 0.4]);
    let st = M.sqliAt(0);
    const tint = s => (st.bad ? R(s) : B(s)), hit = i => st.rows.some(r => r.id === M.USERS[i].id);
    labels.push(mark('username', () => V(fx - 1.8, 2.75, -1.1), 'board'), mark('users', () => V(tx - 1.7, 0.1, 1.0), 'board'),
      live(() => V(fx - 1.7, 2.0, -1.0), () => tint(esc(st.shown)) + (st.done ? '' : '▏'), 'code'),
      live(() => V(ox - 4.3, 5.0, -1.5), () => `${M.SQL_HEAD} ${esc(M.SQL_PRE)}${tint(esc(st.shown))}${esc(M.SQL_POST)}`, 'code'),
      ...M.USERS.map((u, i) => live(() => slab[i].position.clone().add(V(0.6, 0, 0)), () => { const s = `${u.id} ${u.name.padEnd(5)} ${u.email}`; return st.out > 0.5 && hit(i) ? tint(s) : s; }, 'code')),
      live(() => (st.out > 0.5 ? V(tx - 1.3, 4.0, 0.6) : null), () => tint(st.rows.length === 1 ? "1 fila devuelta" : `${st.rows.length} filas devueltas`), 'val'));
    ups.push(s => {
      st = M.sqliAt(M.T(s, 'sqli'));
      slab.forEach((m, i) => { const on = hit(i) && st.out > 0; m.position.set(tx - 1.4, 0.48 + 0.48 * i, -0.6 + (on ? 1.0 * st.out : 0)); m.material = on && st.out > 0.5 ? (st.bad ? RED() : BLUE()) : PAPER(); });
      pk.material = st.bad ? RED() : BLUE();
      pk.visible = mid(st.run) && st.fade > 0.05;
      arc(pk.position, V(qx, 4.3, -1.0), V(tx + 0.6, 3.6, -0.4), st.run, 0.6);
    });
  }

  // ---------- 5.1 files on a drive; a compromised standard account, then an administrative one ----------
  {
    const ox = ST.files, n = M.FILES.length, fx = i => ox - 1.8 + 1.9 * i, card = V(ox - 5.0, 1.5, 0.6);
    const dg = asm('drive6', root, { title: "La unidad", sub: `${n} archivos, sin cifrar (hipotéticos)` });
    part(dg, box(11.0, 0.5, 2.0, 0.05), { pal: 'base', tone: 'mid', name: "Unidad", pos: [ox + 2.95, 0.25, 0] });
    const files = M.FILES.map(([o, f], i) => moved(fileSheet(dg, `${o}/${f}`)));
    const ag = asm('acct', root, { title: "La cuenta", sub: "estándar y luego administrativa" });
    const cd = part(ag, box(1.6, 1.0, 0.1, 0.04), { pal: 'paper', tone: 'mid', name: "Cuenta de usuario sam", pos: card.toArray() });
    const adv = person(ag, V(ox - 7.8, 0, 1.4), "Adversario", 'dark', 1.1);
    const links = M.FILES.map((f, i) => rod(dg, { r: 0.035, pal: 'red', tone: 'hi', name: `Acceso a ${f[1]}` }));
    let st = M.filesAt(0);
    labels.push(...M.FILES.map(([o, f], i) => live(() => V(fx(i) + 0.5, i % 2 ? 2.6 : 2.1, 0.1), () => esc(`${o}/${f}`), 'tick')),
      live(() => card.clone().add(V(-0.8, -0.9, 0.3)), () => `sam: ${st.admin ? R('administrator') : B("usuario estándar")}`, 'val'),
      live(() => (st.take > 0.5 ? V(ox - 6.8, -0.6, 1.4) : null), () => R("cuenta comprometida"), 'val'),
      live(() => (st.reach > 0.5 ? V(ox + 2.9, -0.7, 1.4) : null), () => (st.admin ? R(`el adversario llega a los ${n} archivos y a la configuración`) : B(`el adversario llega solo a los ${M.reach(false).filter(Boolean).length} archivos de sam`)), 'mark'));
    ups.push(s => {
      st = M.filesAt(M.T(s, 'files'));
      const r = M.reach(st.admin);
      cd.material = st.take > 0.5 ? RED() : PAPER();
      files.forEach((m, i) => { const on = r[i] ? st.reach : 0; m.position.set(fx(i), 1.0 + 0.5 * on, 0); m.material = on > 0.5 ? (st.admin ? RED() : BLUE()) : PAPER(); });
      links.forEach((l, i) => { const on = r[i] && st.reach > i / (n + 1) && st.fade > 0.05; l.visible = on; if (on) setRod(l, card.clone().add(V(0.8, 0, 0)), files[i].position.clone().add(V(0, 0, 0.05))); l.material = st.admin ? RED() : BLUE(); });
      adv.position.x = ox - 7.8 + 1.0 * st.take;
    });
  }

  // ---------- 5.1 cross site scripting: reflected by a link, stored in a comment ----------
  {
    const ox = ST.xss, A = V(ox - 7.6, 1.2, 1.0), S = V(ox - 1.0, 1.8, -0.4), vz = i => -2.4 + 2.4 * i, Vp = i => V(ox + 5.6, 1.0, vz(i));
    const sg = asm('site5', root, { title: "El sitio web", sub: "una aplicación web en un servidor (hipotética)" });
    device(sg, 'server', V(ox - 1.0, 0, -1.2), "Servidor web", 'paper', 1.6);
    board(sg, ox - 1.0, 4.6, -1.8, 5.6, 1.8, "Comentarios");
    const ag = asm('adv5', root, { title: "El adversario", sub: "crea el script" });
    device(ag, 'laptop', V(ox - 7.6, 0, 1.0), "Laptop del adversario", 'dark', 1.5);
    const vg = asm('visitors', root, { title: "Navegadores de los visitantes", sub: `${M.XSS.visitors} usuarios del sitio` });
    const vis = [0, 1, 2].map(i => device(vg, 'laptop', V(ox + 5.6, 0, vz(i)), `Navegador del visitante ${i + 1}`, 'paper', 1.3));
    const carrier = packet(ag, "El script, en un enlace o en un comentario", 'red', [0.5, 0.34, 0.3]);
    const load = [0, 1, 2].map(i => packet(sg, "La página, con el script almacenado", 'red', [0.42, 0.3, 0.3]));
    const steal = [0, 1, 2].map(i => packet(vg, "Datos enviados al adversario", 'red', [0.3, 0.22, 0.22]));
    let st = M.xssAt(0);
    labels.push(mark('comments', () => V(ox - 3.6, 5.8, -1.7), 'board'),
      ...rows(2, ox - 3.6, 5.0, -1.8, 0.5, i => (i === 0 ? "¡Excelente artículo, gracias!" : st.stored && st.kept > 0.5 ? R(esc(M.XSS.script)) : "Qué bonitas fotos.")),
      live(() => V(ox - 9.0, -0.5, 1.6), () => (st.stored ? "almacenado (Tipo II): un comentario" : "reflejado (Tipo I): un enlace"), 'board'),
      live(() => (!st.stored && mid(st.link, 0.05, 0.98) ? carrier.position.clone().add(V(0, 0.5, 0)) : null), () => R(esc(`?q=${M.XSS.script}`)), 'val'),
      ...[0, 1, 2].map(i => live(() => (st.run[i] > 0.5 ? Vp(i).clone().add(V(2.2, 0, 0)) : null), () => R("el script se ejecutó"), 'val')),
      live(() => V(ox + 4.6, -0.6, 3.6), () => `victims: ${st.run.filter(r => r > 0.5).length}`, 'mark'));
    ups.push(s => {
      st = M.xssAt(M.T(s, 'xss'));
      const on = st.fade > 0.05;
      if (st.stored) { carrier.visible = on && mid(st.post); arc(carrier.position, A, S, st.post, 1.4); }
      else {
        carrier.visible = on && st.link > 0.01 && st.run[0] < 0.5 && !(st.link >= 0.99 && st.click <= 0.01);
        if (st.back > 0.01) arc(carrier.position, S, Vp(0), st.back, 1.0); else if (st.click > 0.01) arc(carrier.position, Vp(0), S, st.click, 1.0); else arc(carrier.position, A, Vp(0), st.link, 1.6);
      }
      load.forEach((m, i) => { m.visible = on && mid(st.load[i]); arc(m.position, S, Vp(i), st.load[i], 1.0); });
      steal.forEach((m, i) => { m.visible = on && mid(st.steal[i]); arc(m.position, Vp(i), A, st.steal[i], 2.2); });
      vis.forEach((g, i) => paint(g, st.run[i] > 0.5 ? RED() : PAPER()));
    });
  }

  // ---------- 5.1 a buffer overflow: input written into an 8-byte buffer and past its end ----------
  {
    const ox = ST.buf, n = M.BUF.size + M.BUF.next, cx = i => ox - 5.5 + 1.0 * i + (i >= M.BUF.size ? 0.12 : 0);
    const bg = asm('buffer', root, { title: "El amortiguador", sub: `${M.BUF.size} bytes de memoria, un tamaño fijo` });
    const ag = asm('adjacent', root, { title: "Memoria contigua", sub: "otros datos de los que depende el programa" });
    const cells = Array.from({ length: n }, (_, i) => moved(part(i < M.BUF.size ? bg : ag, box(0.9, 0.9, 0.9, 0.05), { pal: i < M.BUF.size ? 'paper' : 'blue', tone: 'mid', name: i < M.BUF.size ? `Byte ${i} del búfer` : `Byte ${i - M.BUF.size} de la memoria contigua`, pos: [cx(i), 0.55, 0] })));
    const ig = asm('bufin', root, { title: "La entrada", sub: "lo que escribió el usuario" });
    board(ig, ox - 1.0, 3.4, -1.4, 7.6, 1.0, "Campo de entrada");
    let st = M.bufAt(0);
    labels.push(mark(`búfer: ${M.BUF.size} bytes`, () => V(cx(0) - 0.4, -0.4, 0.8), 'board'), mark("memoria contigua", () => V(cx(M.BUF.size) - 0.4, -0.4, 0.8), 'board'),
      live(() => V(ox - 4.6, 3.4, -1.3), () => `user = "${[...st.shown].map((c, i) => (i >= M.BUF.size ? R(esc(c)) : esc(c))).join('')}"`, 'code'),
      ...Array.from({ length: n }, (_, i) => live(() => V(cx(i) - 0.12, 1.4, 0.5), () => { const c = M.cell(st.shown, i); return c ? (i >= M.BUF.size ? R(esc(c)) : esc(c)) : ''; }, 'val')),
      live(() => (st.bad && st.v > 0.62 ? V(ox + 0.4, 2.2, 0.6) : null), () => R(`${M.BUF.bad.length} bytes en ${M.BUF.size}: ${M.BUF.over} sobrescriben la memoria siguiente`), 'mark'),
      live(() => (st.bad && st.v > 0.72 ? V(ox + 0.4, -1.2, 1.2) : null), () => B(`una verificación de longitud la rechazaría: ${M.BUF.bad.length} > ${M.BUF.size}`), 'mark'));
    ups.push(s => {
      st = M.bufAt(M.T(s, 'buf'));
      cells.forEach((m, i) => { const over = i >= M.BUF.size && M.cell(st.shown, i); m.material = over ? RED() : i < M.BUF.size ? PAPER() : BLUE(); m.position.y = 0.55 + (over ? 0.12 : 0); });
    });
  }

  // ---------- 5.1 directory traversal: a requested path resolved one segment at a time ----------
  {
    const ox = ST.trav, P = p => V(ox + M.TREE[p][0] * 1.3, 4.0 + M.TREE[p][1] * 0.78, -0.6);
    const tg = asm('tree', root, { title: "El sistema de archivos del servidor", sub: "directorios desde la raíz (hipotéticos)" });
    const isFile = p => /\.\w+$|passwd$/.test(p);
    const node = {};
    for (const p of Object.keys(M.TREE)) node[p] = moved(part(tg, isFile(p) ? box(0.6, 0.76, 0.1, 0.02) : box(1.1, 0.62, 0.42, 0.04), { pal: 'paper', tone: 'mid', name: p, pos: P(p).toArray() }));
    for (const p of Object.keys(M.TREE)) if (p !== '/') { const par = p.slice(0, p.lastIndexOf('/')) || '/'; setRod(rod(tg, { r: 0.03, pal: 'dark', tone: 'lo', name: "Enlace de directorio" }), P(par), P(p)); }
    const wg = asm('webroot', root, { title: "La raíz web", sub: `${M.BASE.split('/').slice(0, 3).join('/')}: lo que el sitio puede servir` });
    part(wg, box(3.0, 5.0, 0.06, 0.03), { pal: 'blue', tone: 'lo', name: "Raíz web", pos: [P('/var/www').x, (P('/var/www').y + P('/var/www/images/cat.png').y) / 2, -1.0], mat: shadeMat('blue', { opacity: 0.22 }) });
    const rg = asm('req', root, { title: "La solicitud", sub: "GET, con una ruta desde la carpeta de imágenes" });
    const tok = packet(rg, "La ruta solicitada", 'red', [0.46, 0.46, 0.46]);
    let st = M.travAt(0);
    const at = () => st.path[Math.min(st.path.length - 1, Math.floor(st.d))];
    labels.push(...Object.keys(M.TREE).map(p => mark(p === '/' ? '/ (root)' : p.slice(p.lastIndexOf('/') + 1), () => P(p).add(V(-0.7, 0, 0.3)), 'tick')),
      live(() => V(ox - 5.6, 8.2, -0.6), () => { const g = M.GET(st.bad ? M.REQ_BAD : M.REQ_OK); return st.bad ? esc(g).replace(/\.\.\//g, R('../')) : B(esc(g)); }, 'code'),
      mark("raíz web", () => V(P('/var/www').x + 0.4, P('/var/www').y + 0.7, -1.0), 'board'),
      live(() => V(ox - 5.6, 7.5, -0.6), () => `ahora en: ${st.bad ? R(at()) : B(at())}`, 'code'),
      live(() => (st.bad && st.d >= st.path.length - 1.01 ? V(ox - 5.6, -0.6, 0.4) : null), () => B(`la ruta canónica ${M.WALK_BAD.at(-1)} está fuera de la raíz web: rechazar`), 'mark'));
    ups.push(s => {
      st = M.travAt(M.T(s, 'trav'));
      const k = Math.min(st.path.length - 2, Math.floor(st.d)), u = M.smooth(Math.min(1, st.d - k));
      tok.position.lerpVectors(P(st.path[k]), P(st.path[k + 1]), u).add(V(0, 0, 0.5));
      tok.material = st.bad ? RED() : BLUE(); tok.visible = st.fade > 0.05;
      for (const p of Object.keys(M.TREE)) node[p].material = st.bad && p === M.WALK_BAD.at(-1) && st.d >= st.path.length - 1.01 ? RED() : PAPER();
    });
  }

  // ---------- 5.1 confidentiality, integrity, availability: three files, three harms ----------
  {
    const ox = ST.cia, xs = [-5.4, 0, 5.4], keys = ['conf', 'integ', 'avail'];
    const gs = M.CIA.map(([nm, how], i) => asm(keys[i], root, { title: nm[0].toUpperCase() + nm.slice(1), sub: how }));
    const fl = M.CIA.map(([, , f], i) => moved(fileSheet(gs[i], f, 'paper', [ox + xs[i], 1.1, 0], [1.6, 2.0])));
    const copy = moved(fileSheet(gs[0], "Una copia, en manos de un lector no autorizado", 'red', [0, 0, 0], [1.6, 2.0]));
    const edit = moved(part(gs[1], box(1.2, 0.24, 0.04, 0.01), { pal: 'red', tone: 'hi', name: "Una línea alterada" }));
    const lock = padlock(gs[2], 'red', "Cifrado por el adversario", 1.3); lock.userData.home = null;
    let st = M.ciaAt(0);
    labels.push(...M.CIA.map(([nm, how, f], i) => mark(nm, () => V(ox + xs[i] - 1.0, -0.4, 1.2), 'board')),
      ...M.CIA.map(([, , f], i) => mark(esc(f), () => V(ox + xs[i] - 0.8, 2.6, 0.2), 'tick')),
      ...M.CIA.map(([, how], i) => live(() => (st.k[i] > 0.5 ? V(ox + xs[i], -1.1, 1.2) : null), () => R(how), 'mark')));
    ups.push(s => {
      st = M.ciaAt(M.T(s, 'cia'));
      copy.visible = st.k[0] > 0.01; copy.position.set(ox + xs[0] + 1.6 * st.k[0], 1.1 + 1.2 * st.k[0], 0.4 + 0.6 * st.k[0]);
      edit.visible = st.k[1] > 0.01; edit.scale.set(Math.max(st.k[1], 0.01), 1, 1); edit.position.set(ox + xs[1] - 0.6 * (1 - st.k[1]), 1.3, 0.07);
      fl[2].position.set(ox + xs[2], 1.1, 0); scaleIn(lock, st.k[2] * 1.3); lock.position.set(ox + xs[2], 1.1, 0.4);
    });
  }

  // ---------- 5.2 data at rest, in transit, in use ----------
  {
    const ox = ST.states, dr = V(ox - 6.2, 0, 0), lp = V(ox + 6.0, 0, 0), y = 0.9;
    const rg = asm('rest', root, { title: "Datos en reposo", sub: M.STATES[0][1] });
    part(rg, box(2.4, 0.7, 1.6, 0.06), { pal: 'base', tone: 'mid', name: "Unidad", pos: [dr.x, 0.35, 0] });
    const tg = asm('transit', root, { title: "Datos en tránsito", sub: M.STATES[1][1] });
    setRod(rod(tg, { r: 0.07, pal: 'dark', tone: 'mid', name: "Cable" }), V(dr.x + 1.2, 0.3, 0), V(lp.x - 0.9, 0.3, 0));
    const ug = asm('use', root, { title: "Datos en uso", sub: M.STATES[2][1] });
    device(ug, 'laptop', lp, "Laptop", 'paper', 1.8);
    const gate = part(ug, box(0.12, 2.0, 2.4, 0.03), { pal: 'blue', tone: 'mid', name: "Controles de acceso", pos: [lp.x - 1.7, 1.0, 0], mat: shadeMat('blue', { opacity: 0.3 }) });
    const dg = asm('data', root, { title: "Los datos", sub: "el mismo archivo en cada estado" });
    const dat = packet(dg, "Los datos", 'red', [0.8, 0.5, 0.5]);
    const lk = padlock(dg, 'blue', "Cifrado", 0.8); lk.userData.home = null;
    let st = M.statesAt(0);
    labels.push(...M.STATES.map(([nm], i) => mark(nm, () => V([dr.x, ox, lp.x][i] - 0.5, -0.5, 1.4), 'board')),
      ...M.STATES.map(([, , ctl], i) => mark(B(ctl), () => V([dr.x, ox, lp.x][i], -1.1 - 0.5 * (i % 2), 1.4), 'mark')),
      live(() => (st.open > 0.5 ? dat.position.clone().add(V(0, 0.7, 0)) : null), () => R("descifrado para poder usarse"), 'val'));
    ups.push(s => {
      st = M.statesAt(M.T(s, 'states'));
      const a = V(dr.x, y, 0), b = V(dr.x + 1.4, y, 0), c = V(lp.x - 0.4, 1.4, 0.3);
      if (st.go2 > 0) dat.position.lerpVectors(b, c, st.go2); else dat.position.lerpVectors(a, b, st.go1);
      dat.visible = st.fade > 0.05; dat.scale.setScalar(Math.max(st.show, 0.01));
      lk.position.copy(dat.position).add(V(0, 0.55, 0.3)); scaleIn(lk, 0.8 * (1 - st.open) * st.show * (st.fade > 0.05 ? 1 : 0));
      gate.scale.set(1, Math.max(st.gate, 0.01), 1); gate.position.y = st.gate; gate.visible = st.gate > 0.01;
    });
  }

  // ---------- 5.2 regulated data: one record's fields sorted into PII, PHI and PCI ----------
  {
    const ox = ST.labels, rx = ox - 6.0, ry = 4.6, lh = 0.5, bx = k => ox + 0.6 + 3.2 * k;
    const rg = asm('recordbox', root, { title: "Un registro de cliente", sub: `${M.FIELDS.length} campos (hipotéticos)` });
    board(rg, rx + 1.3, ry - 2.0, -1.4, 5.4, 5.2, "Registro de cliente");
    const bins = M.KINDS.map((k, j) => { const g = asm(`bin${k}`, root, { title: k, sub: M.LAWS[k][0] }); part(g, box(2.6, 0.3, 2.0, 0.04), { pal: 'base', tone: 'mid', name: `${k} (${M.LAWS[k][0]})`, pos: [bx(j), 0.15, 0] }); return g; });
    const chips = M.FIELDS.map(([f, k]) => packet(bins[M.KINDS.indexOf(k)], f, 'red', [0.9, 0.24, 0.5]));
    const slot = M.FIELDS.map(([, k], i) => M.FIELDS.slice(0, i).filter(r => r[1] === k).length);
    let st = M.labelsAt(0);
    labels.push(mark('record', () => V(rx - 1.2, ry + 0.75, -1.3), 'board'),
      ...rows(M.FIELDS.length, rx - 1.2, ry, -1.4, lh, i => (st.f[i] > 0.5 ? G(esc(M.FIELDS[i][0])) : esc(M.FIELDS[i][0]))),
      ...M.KINDS.map((k, j) => mark(k, () => V(bx(j) - 0.4, -0.4, 1.3), 'board')),
      ...M.KINDS.map((k, j) => live(() => (st.stamp > 0.5 ? V(bx(j), -1.0 - 0.5 * j, 1.3) : null), () => B(M.LAWS[k][1]), 'mark')));
    ups.push(s => {
      st = M.labelsAt(M.T(s, 'labels'));
      chips.forEach((m, i) => { const j = M.KINDS.indexOf(M.FIELDS[i][1]); m.visible = st.fade > 0.05; arc(m.position, V(rx + 3.0, ry - i * lh, -1.0), V(bx(j), 0.42 + 0.26 * slot[i], 0), st.f[i], 1.4); });
    });
  }

  // ---------- 5.2 role-based access, with a working-hours rule layered on the payroll software ----------
  {
    const ox = ST.models, px = ox - 6.4, pz = i => -3.0 + 2.0 * i, gx = ox - 2.6, rx = ox + 1.4, obj = [V(ox + 5.2, 0, -1.6), V(ox + 5.2, 0, 1.8)];
    const pg = asm('people', root, { title: "Materias", sub: "cada uno con un rol asignado" });
    M.PEOPLE.forEach(([nm, role], i) => person(pg, V(px, 0, pz(i)), `${nm} (${role})`, 'paper', 1.0));
    const bg = asm('rbac', root, { title: "Verificación de rol (RBAC)", sub: "qué roles pueden usar qué objetos" });
    part(bg, box(0.14, 2.2, 7.0, 0.03), { pal: 'dark', tone: 'mid', name: "Verificación de rol", pos: [gx, 1.1, 0], mat: shadeMat('dark', { opacity: 0.35 }) });
    const ug = asm('rubac', root, { title: "Verificación de regla (RuBAC)", sub: `nómina solo ${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}` });
    part(ug, box(0.14, 2.2, 2.6, 0.03), { pal: 'blue', tone: 'mid', name: "Regla de horario laboral", pos: [rx, 1.1, obj[0].z], mat: shadeMat('blue', { opacity: 0.3 }) });
    const og = asm('objs', root, { title: "Objetos", sub: "software de nómina y archivos de diseño" });
    device(og, 'desktop', obj[0], "Software de nómina", 'paper', 1.5); device(og, 'desktop', obj[1], "Archivos de diseño", 'paper', 1.5);
    const tok = packet(og, "Una solicitud de acceso", 'blue', [0.5, 0.34, 0.34]);
    let st = M.modelsAt(0);
    const req = () => M.REQS[st.j], why = () => M.REQ_OUT[st.j];
    labels.push(...M.PEOPLE.map(([nm, role], i) => mark(`${nm} · ${role}`, () => V(px - 0.5, 0.6, pz(i)), 'tick')),
      ...M.OBJECTS.map(([nm, role], j) => mark(`${nm} (${role}s)`, () => obj[j].clone().add(V(0, -0.5, 1.0)), 'mark')),
      mark('role', () => V(gx - 0.3, 2.6, 0), 'board'), mark('rule', () => V(rx - 0.3, 2.6, obj[0].z), 'board'),
      live(() => V(ox - 1.4, 5.0, -1.6), () => `hora local ${M.clock(st.h)} · regla ${M.inHours(st.h) ? B('open') : R('closed')}`, 'val'),
      live(() => V(ox - 1.4, 4.3, -1.6), () => { const [p, o] = req(), w = why(); return `${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}: ${st.go > 0.95 ? (w === 'role' ? R("denegado por el rol") : w === 'rule' ? R("denegado por la regla") : B('allowed')) : '…'}`; }, 'val'));
    ups.push(s => {
      st = M.modelsAt(M.T(s, 'models'));
      const [p, o] = req(), w = why(), a = V(px + 0.6, 0.9, pz(p)), b = obj[o].clone().add(V(-0.9, 0.9, 0));
      const stop = w === 'role' ? (gx - 0.3 - a.x) / (b.x - a.x) : w === 'rule' ? (rx - 0.3 - a.x) / (b.x - a.x) : 1;
      tok.position.lerpVectors(a, b, Math.min(st.go, stop));
      tok.material = w && st.go >= stop ? RED() : BLUE(); tok.visible = st.fade > 0.05;
    });
  }

  // ---------- 5.2 Bell-LaPadula: a Secret subject reads down and writes up ----------
  {
    const ox = ST.blp, ly = i => 0.4 + 1.5 * i, sx = ox - 4.4, dx = ox + 2.6;
    const lg = asm('levels', root, { title: "Niveles de clasificación", sub: "objetos etiquetados por un administrador" });
    M.LEVELS.forEach((nm, i) => { part(lg, box(6.0, 0.16, 1.8, 0.03), { pal: 'base', tone: 'lo', name: `estante ${nm}`, pos: [ox + 1.6, ly(i), 0] }); fileSheet(lg, `${nm} document`, 'paper', [dx, ly(i) + 0.55, 0], [0.7, 0.9]); });
    const sg = asm('subject', root, { title: "El sujeto", sub: `autorizado para ${M.LEVELS[M.SUBJ]}` });
    part(sg, box(1.6, 0.16, 1.6, 0.03), { pal: 'base', tone: 'lo', name: "Nivel del sujeto", pos: [sx, ly(M.SUBJ), 0] });
    person(sg, V(sx, ly(M.SUBJ) + 0.08, 0), `Sujeto autorizado para ${M.LEVELS[M.SUBJ]}`, 'blue', 0.9);
    const og = asm('op', root, { title: "La operación", sub: "leer o escribir, permitido o rechazado" });
    const tok = packet(og, "Información que mueve la operación", 'blue', [0.5, 0.36, 0.3]);
    let st = M.blpAt(0);
    labels.push(...M.LEVELS.map((nm, i) => mark(nm, () => V(ox + 4.9, ly(i) + 0.2, 0.6), 'board')),
      live(() => V(ox - 0.6, 6.8, 0), () => { const [op, o] = st.op; return `${op} ${M.LEVELS[o]}: ${st.go > 0.95 ? (st.ok ? B('allowed') : R(op === 'read' ? "rechazado: no se lee hacia arriba" : "rechazado: no se escribe hacia abajo")) : '…'}`; }, 'val'));
    ups.push(s => {
      st = M.blpAt(M.T(s, 'blp'));
      const [op, o] = st.op, S = V(sx + 0.6, ly(M.SUBJ) + 0.7, 0.4), O = V(dx, ly(o) + 0.55, 0.4);
      const [a, b] = op === 'read' ? [O, S] : [S, O], u = st.ok ? st.go : Math.min(st.go, 0.5);
      tok.position.lerpVectors(a, b, u); tok.material = !st.ok && st.go >= 0.5 ? RED() : BLUE(); tok.visible = st.fade > 0.05;
    });
  }

  // ---------- 5.2 Linux permissions: nine bits flipped by chmod, read as three octal digits ----------
  {
    const ox = ST.perms, tx = i => ox - 5.0 + 1.06 * i + 0.5 * Math.floor(i / 3), y = 1.6;
    const bg = asm('bits9', root, { title: "Los nueve bits de permisos", sub: "propietario, grupo, otros; r w x en cada uno" });
    const tiles = M.BITS.map(([who, c], i) => moved(part(bg, box(0.92, 0.92, 0.22, 0.05), { pal: 'paper', tone: 'mid', name: `${who} ${c}`, pos: [tx(i), y, 0] })));
    const kg = asm('term', root, { title: "La terminal", sub: "chmod y luego ls -l" });
    board(kg, ox, 4.8, -1.4, 11.0, 1.7, "Terminal");
    let sym = false, p = M.permsAt(0, false);
    labels.push(...['owner', 'group', 'other'].map((w, g) => mark(w, () => V(tx(3 * g) - 0.3, -0.2, 0.4), 'board')),
      ...M.BITS.map(([, , wt], i) => mark(String(wt), () => V(tx(i) - 0.06, 0.8, 0.3), 'tick')),
      ...M.BITS.map((b, i) => live(() => V(tx(i) - 0.1, y, 0.3), () => { const on = M.bit(p.mode, i), ch = on !== M.bit(p.prev, i) && p.flip < 1; const t = on ? b[1] : '-'; return ch ? R(t) : t; }, 'val')),
      ...[0, 1, 2].map(g => live(() => V(tx(3 * g + 1) - 0.1, 2.75, 0.2), () => String(M.digit(p.mode, g)), 'val')),
      ...rows(3, ox - 5.2, 5.3, -1.4, 0.5, i => (i === 0 ? `$ ${R(esc(p.cmd))}` : i === 1 ? "$ ls -l" : M.lsLine(p.mode))));
    ups.push((s, look) => {
      sym = (look.sym ?? 0) > 0.5; p = M.permsAt(M.T(s, 'perms'), sym);
      tiles.forEach((m, i) => { const on = M.bit(p.mode, i), ch = on !== M.bit(p.prev, i); m.rotation.x = ch ? Math.PI * 2 * p.flip : 0; m.material = ch && p.flip < 1 ? RED() : on ? BLUE() : PAPER(); });
    });
  }

  // ---------- 5.3 AES: three 16-byte blocks encrypted with one key, then decrypted with the same key ----------
  {
    const ox = ST.aes, ex = ox - 3.4, dx = ox + 3.4, by = i => 2.9 - 1.1 * i, n = M.AES.blocks;
    const pg = asm('plain', root, { title: "El texto plano", sub: `${M.AES.len} bytes en ${n} bloques de ${M.AES.block}` });
    const blocks = M.AES.chunks.map((c, i) => packet(pg, `Bloque ${i + 1}`, 'paper', [1.8, 0.6, 0.5]));
    const eg = asm('aesenc', root, { title: "AES-128, cifrado", sub: `entran bloques de ${M.AES.block} bytes, sale texto cifrado` });
    machine(eg, V(ex, 0, 0), "Cifrado AES", 'paper', [1.8, 3.4, 1.4]);
    const dg = asm('aesdec', root, { title: "AES-128, descifrado", sub: "el mismo algoritmo, al revés" });
    machine(dg, V(dx, 0, 0), "Descifrado AES", 'paper', [1.8, 3.4, 1.4]);
    const kg = asm('aeskey', root, { title: "La clave", sub: `una clave de ${M.AES.bits} bits para ambos sentidos` });
    [ex, dx].forEach(x => { const k = keyShape(kg, 'blue', "La clave compartida", 1.4); k.position.set(x, 3.9, 0.3); });
    let st = M.aesAt(0);
    const where = i => (st.dec[i] > 0.01 ? 2 + st.dec[i] : st.enc[i]);
    const txt = i => (i === n - 1 ? `${esc(M.AES.chunks[i])}${'·'.repeat(M.AES.pad)}` : esc(M.AES.chunks[i]));
    labels.push(mark('plaintext', () => V(ox - 7.8, 4.0, 0), 'board'), mark('ciphertext', () => V(ox - 0.8, 4.0, 0), 'board'), mark('plaintext', () => V(ox + 6.0, 4.0, 0), 'board'),
      mark("misma clave", () => V(ox, 4.9, 0.3), "vec blue"),
      ...M.AES.chunks.map((c, i) => live(() => { const w = where(i); return (w > 0.3 && w < 0.7) || (w > 2.3 && w < 2.7) ? null : blocks[i].position.clone().add(V(-0.9, 0.48, 0.3)); }, () => { const w = where(i); return w > 0.5 && w < 2.5 ? R(`ciphertext ${i + 1}`) : txt(i); }, 'code')));
    ups.push(s => {
      st = M.aesAt(M.T(s, 'aes'));
      blocks.forEach((m, i) => {
        const w = where(i), p = w <= 1 ? V(ox - 7.0 + 7.0 * w, by(i), 0) : V(ox + 7.0 * (w - 2), by(i), 0);
        m.position.copy(p); m.material = w > 0.5 && w < 2.5 ? RED() : PAPER(); m.visible = st.fade > 0.05;
      });
    });
  }

  // ---------- 5.4 a key pair: the receiver's public key locks, only the private key opens ----------
  {
    const ox = ST.pair, sx = ox - 6.6, rx = ox + 6.0, y = 1.1;
    const sg = asm('sender', root, { title: "El emisor", sub: "cifra con la clave pública del receptor" });
    person(sg, V(sx - 1.2, 0, 0), "Emisor", 'paper', 1.2);
    const rg = asm('receiver', root, { title: "El receptor", sub: "genera el par de claves" });
    person(rg, V(rx + 1.2, 0, 0), "Receptor", 'paper', 1.2);
    const eg = asm('eve', root, { title: "Un espía", sub: "tiene la clave pública, no la privada" });
    person(eg, V(ox, 0, 3.0), "Espía", 'dark', 1.0);
    const ug = asm('pubkey', root, { title: "La clave pública", sub: "publicada para que cualquiera la use" });
    const pub = keyShape(ug, 'blue', "Clave pública", 1.4); pub.userData.home = null;
    const pub2 = keyShape(ug, 'blue', "Una copia de la clave pública", 1.4); pub2.userData.home = null;
    const vg = asm('privkey', root, { title: "La clave privada", sub: "la mantiene en secreto el receptor" });
    const prv = keyShape(vg, 'red', "Clave privada", 1.4); prv.userData.home = null;
    const mg = asm('msg5', root, { title: "El mensaje", sub: "texto cifrado una vez bloqueado" });
    const msg = packet(mg, "El mensaje", 'paper', [1.0, 0.7, 0.6]);
    const lk = padlock(mg, 'blue', "Bloqueado con la clave pública", 1.0); lk.userData.home = null;
    let st = M.pairAt(0);
    labels.push(mark('sender', () => V(sx - 1.8, -0.4, 0.6), 'board'), mark('receiver', () => V(rx + 0.6, -0.4, 0.6), 'board'),
      live(() => (st.gen > 0.5 ? V(rx + 0.2, 4.0, 0) : null), () => `${B('public')} + ${R('private')}: un par de claves`, 'val'),
      live(() => (st.eve > 0.3 ? V(ox - 1.6, 2.6, 3.0) : null), () => R("la clave pública no puede descifrarlo"), 'mark'),
      live(() => (st.open > 0.5 ? V(rx - 1.6, 2.7, 0.4) : null), () => B("descifrado con la clave privada"), 'mark'));
    ups.push(s => {
      st = M.pairAt(M.T(s, 'pair'));
      const on = st.fade > 0.05;
      pub.position.set(rx + 0.4, 3.2, 0); scaleIn(pub, st.gen * 1.4 * (on ? 1 : 0));
      prv.position.set(rx + 1.8, 3.2, 0); scaleIn(prv, st.gen * 1.4 * (on ? 1 : 0)); if (st.open > 0) prv.position.lerp(V(rx - 0.4, y + 0.9, 0.6), st.open);
      arc(pub2.position, V(rx + 0.4, 3.2, 0), V(sx, 2.4, 0), st.pub, 1.6); scaleIn(pub2, (st.pub > 0.01 ? 1.4 : 0) * (1 - st.send) * (on ? 1 : 0));
      msg.position.lerpVectors(V(sx, y, 0), V(rx - 0.4, y, 0), st.send); msg.visible = on;
      msg.material = st.lock > 0.5 && st.open < 0.5 ? RED() : PAPER();
      lk.position.copy(msg.position).add(V(0, 0.65, 0.35)); scaleIn(lk, st.lock * (1 - st.open) * (on ? 1 : 0)); lk.shut(1);
    });
  }

  // ---------- 5.4 key length: 2^n keys as cubes, and a random search's average 2^(n−1) guesses ----------
  {
    const ox = ST.keys, sz = 0.46, gap = 0.6, N = M.keyspace(M.KS.max);
    const kg = asm('space', root, { title: "El espacio de claves", sub: "todas las claves posibles, un cubo por cada una" });
    const geo = box(sz, sz, sz, 0.04);
    const untried = swarm(kg, geo, N, { pal: 'paper', name: "Una clave sin probar", c: [ox, 2, 0], r: 8 });
    const tried = swarm(kg, geo, N, { pal: 'blue', name: "Una clave ya probada", c: [ox, 2, 0], r: 8 });
    const right = swarm(kg, geo, 1, { pal: 'red', tone: 'hi', name: "La clave correcta", c: [ox, 2, 0], r: 8 });
    let st = M.keysAt(0);
    labels.push(live(() => V(ox - 1.6, 6.2, 0), () => (st.n > 1 ? `n = ${st.n} bits: 2<sup>${st.n}</sup> = ${M.keyspace(st.n)} claves` : `n = ${st.n} bit: 2<sup>${st.n}</sup> = ${M.keyspace(st.n)} claves`), 'val'),
      live(() => V(ox - 1.6, 5.5, 0), () => `intentos promedio 2<sup>${st.n - 1}</sup> = ${B(M.avgGuess(st.n))}`, 'val'),
      ...M.AES.keys.map((b, i) => mark(`AES-${b}: 2<sup>${b}</sup> ≈ ${M.sci(M.keyspace(b))} claves`, () => V(ox + 5.6, 3.6 - 0.7 * i, 0), 'mark')));
    ups.push(s => {
      st = M.keysAt(M.T(s, 'keys'));
      const n = M.keyspace(st.n), half = n / 2, [dx, dy, dz] = M.dims(st.n), avg = M.avgGuess(st.n), seen = Math.floor(st.search * avg);
      [untried, tried, right].forEach(m => m.begin());
      for (let i = 0; i < n; i++) {
        const x = i % dx, yy = Math.floor(i / dx) % dy, z = Math.floor(i / (dx * dy));
        const sc = (i >= half && st.n > 1 ? st.grow : 1) * st.fade;
        const P = [ox - 1.6 + (x - (dx - 1) / 2) * gap, 0.4 + yy * gap, ((dz - 1) / 2 - z) * gap];
        (i === avg - 1 && seen >= avg ? right : i < seen ? tried : untried).put(...P, sc);
      }
      [untried, tried, right].forEach(m => m.end());
    });
  }

  // ---------- 5.5 input sanitization: control characters removed before the input is used ----------
  {
    const ox = ST.san, ix = ox - 6.0, mx = ox - 0.8, qx = ox + 4.6, y = 2.0;
    const ig = asm('sanin', root, { title: "La entrada", sub: "tal como lo escribió el usuario" });
    const chipI = packet(ig, "Entrada sin procesar", 'red', [1.4, 0.5, 0.5]);
    const mg = asm('sanitizer', root, { title: "El sanitizador", sub: `elimina ${M.CONTROL.join(' ')} ${M.TAGS.join(' ')}` });
    machine(mg, V(mx, 0, 0), "Sanitizador de entradas", 'blue', [2.0, 3.0, 1.6]);
    part(mg, box(2.4, 0.16, 1.8, 0.03), { pal: 'base', tone: 'lo', name: "Caracteres eliminados", pos: [mx, 0.08, 2.0] });
    const og = asm('sanout', root, { title: "La entrada sanitizada", sub: "lo que usa la aplicación" });
    const chipO = packet(og, "Entrada sanitizada", 'paper', [1.4, 0.5, 0.5]);
    const drops = Array.from({ length: 8 }, () => packet(mg, "Un carácter de control eliminado", 'red', [0.2, 0.2, 0.2]));
    let st = M.sanAt(0);
    const IN = () => M.SAN_IN[st.k], OUT = () => M.SAN_OUT[st.k], gone = () => IN().length - OUT().length;
    const hi = s => [...s].map(c => (M.CONTROL.includes(c) || M.TAGS.includes(c) ? R(esc(c)) : esc(c))).join('');
    const result = k => (k === 2 ? "se muestra como texto plano: no se ejecuta ningún script" : (M.SAN_ROWS[k] === 1 ? "1 fila devuelta" : `${M.SAN_ROWS[k]} filas devueltas`));
    labels.push(mark('input', () => V(ix - 1.0, 4.0, 0), 'board'), mark('sanitized', () => V(qx - 0.8, 4.0, 0), 'board'),
      live(() => V(ix - 1.0, 3.3, 0), () => hi(IN()), 'code'),
      live(() => (st.out > 0.5 ? V(qx - 0.8, 3.3, 0) : null), () => B(esc(OUT())), 'code'),
      live(() => (st.out > 0.9 ? V(qx - 0.8, 2.7, 0) : null), () => result(st.k), 'mark'),
      live(() => (st.strip > 0.5 ? V(mx - 1.2, -0.5, 2.6) : null), () => `removed: ${gone() ? R(gone()) : '0'}`, 'mark'));
    ups.push(s => {
      st = M.sanAt(M.T(s, 'san'));
      const on = st.fade > 0.05;
      chipI.position.lerpVectors(V(ix, y, 0), V(mx - 1.0, 1.6, 0), st.inn); chipI.visible = on && st.inn < 0.99;
      chipO.position.lerpVectors(V(mx + 1.0, 1.6, 0), V(qx, y, 0), st.out); chipO.visible = on && st.out > 0.01;
      chipO.material = PAPER(); chipI.material = gone() ? RED() : PAPER();
      drops.forEach((m, i) => { m.visible = on && i < gone() && st.strip > 0.01; m.position.set(mx - 0.8 + 0.24 * i, 1.6 - 1.3 * st.strip, 0.8 + 1.2 * st.strip); });
    });
  }

  // ---------- 5.6 accounting and a honeypot: a share's access log, and an alert on the fake file ----------
  {
    const ox = ST.honey, lx = ox - 9.6, ly = 4.6, lh = 0.48, fx = i => ox + 1.6 + 1.5 * i, hp = M.SHARE.indexOf(M.HONEY);
    const lg = asm('acclog', root, { title: "El registro de accesos", sub: "contabilidad: quién tocó qué archivo y cuándo" });
    board(lg, lx + 3.9, ly - 1.3, -1.4, 8.6, 3.8, "Registro de accesos del recurso compartido");
    const sg = asm('share', root, { title: "El recurso compartido de archivos", sub: `${M.SHARE.length} archivos (hipotéticos)` });
    part(sg, box(9.4, 0.3, 1.6, 0.04), { pal: 'base', tone: 'lo', name: "Recurso compartido de archivos", pos: [fx(2.5), 0.15, 0] });
    const files = M.SHARE.map((f, i) => (i === hp ? null : moved(fileSheet(sg, f, 'paper', [fx(i), 0.8, 0]))));
    const hg = asm('honeyfile', root, { title: "El honeypot", sub: "parece valioso; sus datos son falsos" });
    const honey = moved(fileSheet(hg, M.HONEY, 'blue', [fx(hp), 0.8, 0]));
    let st = M.honeyAt(0);
    const night = r => r[0] >= '20';
    labels.push(mark('access.log', () => V(lx, ly + 0.6, -1.3), 'board'),
      ...rows(M.ACCESS.length, lx, ly, -1.4, lh, i => (st.shown[i] < 0.5 ? null : night(M.ACCESS[i]) ? R(esc(M.accessLine(M.ACCESS[i]))) : esc(M.accessLine(M.ACCESS[i])))),
      ...M.SHARE.map((f, i) => mark(esc(f), () => V(fx(i) + 0.4, -0.4 - 0.45 * (i % 3), 0.9), 'tick')),
      live(() => (st.alarm > 0.5 ? V(fx(hp), 2.4, 0.4) : null), () => R(`ALERTA: honeypot abierto por ${M.ACCESS[M.ALERT_AT][1]}`), 'val'));
    ups.push(s => {
      st = M.honeyAt(M.T(s, 'honey'));
      const lift = f => Math.max(0, ...M.ACCESS.map((r, i) => (r[3] === f ? st.shown[i] * (1 - M.smooth((M.T(s, 'honey') / M.RUN.honey - (0.1 + i * 0.12)) * 10)) : 0)));
      files.forEach((m, i) => { if (m) m.position.y = 0.8 + 0.4 * lift(M.SHARE[i]); });
      honey.material = st.alarm > 0.5 ? RED() : BLUE(); honey.position.y = 0.8 + 0.4 * st.alarm;
    });
  }

  // ---------- 5.6 a hash recorded, the file changed by one character, hashed again and compared ----------
  {
    const ox = ST.hash, fxp = ox - 6.0, mx = ox - 1.8, dx = ox + 1.0, dy = 4.4;
    const fg = asm('hfile', root, { title: M.HFILE.name, sub: "un archivo cuya integridad se verifica" });
    board(fg, fxp + 0.6, 2.4, -1.4, 4.4, 1.6, M.HFILE.name);
    const hg = asm('hasher5', root, { title: "SHA-256", sub: "la misma entrada siempre da el mismo resumen" });
    machine(hg, V(mx, 0, 0), "Función hash (SHA-256)", 'paper', [1.8, 1.6, 1.4]);
    const dg = asm('digests', root, { title: "Resúmenes registrado y nuevo", sub: "64 dígitos hexadecimales cada uno" });
    board(dg, dx + 3.0, dy - 1.0, -1.4, 7.4, 3.6, "Resúmenes");
    const chip = packet(fg, "El archivo, leído para calcular su hash", 'paper', [0.8, 0.5, 0.4]);
    let st = M.hashAt(0);
    const now = () => (st.edit > 0.5 ? M.HFILE.after : M.HFILE.before);
    const body = () => { const t = now(), a = M.HFILE.at; return st.edit > 0.5 ? esc(t.slice(0, a)) + R(esc(t[a])) + esc(t.slice(a + 1)) : esc(t); };
    const dig = (h, half, cmp) => [...h.slice(32 * half, 32 * half + 32)].map((c, j) => (cmp && c !== M.H_BEFORE[32 * half + j] ? R(c) : c)).join('');
    labels.push(mark(M.HFILE.name, () => V(fxp - 1.5, 3.5, -1.3), 'board'),
      live(() => V(fxp - 1.5, 2.4, -1.3), () => body().replace('Total due: ', 'Total due:<br>'), 'code'),
      ...rows(7, dx, dy, -1.4, 0.42, i => {
        if (i === 0) return st.rec > 0.5 ? 'recorded:' : null;
        if (i < 3) return st.rec > 0.5 ? B(dig(M.H_BEFORE, i - 1, false)) : null;
        if (i === 3) return st.h2 > 0.5 ? 'now:' : null;
        if (i < 6) return st.h2 > 0.5 ? dig(M.H_AFTER, i - 4, st.cmp > 0.5) : null;
        return st.cmp > 0.5 ? R(`distintos: ${M.HFILE.name} fue alterado`) : null;
      }));
    ups.push(s => {
      st = M.hashAt(M.T(s, 'hash'));
      const go = st.h2 > 0.01 ? st.h2 : st.h1;
      chip.position.lerpVectors(V(fxp + 1.4, 1.2, 0), V(mx - 1.0, 0.9, 0), go); chip.visible = mid(go) && st.fade > 0.05;
      chip.material = st.edit > 0.5 ? RED() : PAPER();
    });
  }

  // ---------- 5.6 a web server's access log, scanned line by line for each attack's indicator ----------
  {
    const ox = ST.logs, lx = ox - 8.6, ly = 4.2, lh = 0.56, n = M.LOG.length;
    const lg = asm('weblog', root, { title: "access.log", sub: `${n} solicitudes a un servidor web (hipotéticas)` });
    board(lg, lx + 7.0, ly - 1.7, -1.4, 15.0, 4.8, "Registro de accesos del servidor web");
    const sg = asm('scanner', root, { title: "La revisión del registro", sub: "cada línea se prueba con el indicador de cada ataque" });
    const bar = moved(part(sg, box(14.6, 0.46, 0.06, 0.02), { pal: 'blue', tone: 'lo', name: "Línea que se revisa", mat: shadeMat('blue', { opacity: 0.25 }) }));
    let st = M.logsAt(0);
    const done = i => st.scan > i + 0.6;
    labels.push(mark('access.log', () => V(lx, ly + 0.65, -1.3), 'board'),
      ...rows(n, lx, ly, -1.4, lh, i => { const l = esc(M.logLine(M.LOG[i], i)); return done(i) && M.LOG_TAGS[i] ? R(l) : l; }),
      ...M.LOG.map((r, i) => live(() => (done(i) && M.LOG_TAGS[i] ? V(lx + 12.0, ly - i * lh, -1.3) : null), () => R(M.LOG_TAGS[i]), 'val')),
      live(() => V(lx, ly - n * lh - 0.3, -1.3), () => `${M.LOG_TAGS.filter((t, i) => t && done(i)).length} de ${n} marcadas`, 'board'));
    ups.push(s => { st = M.logsAt(M.T(s, 'logs')); const k = Math.min(n - 1, Math.floor(st.scan)); bar.position.set(lx + 7.0, ly - k * lh, -1.32); bar.visible = st.fade > 0.05 && st.scan < n; });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
