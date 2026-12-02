// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Devices stand on the
// table as paper solids (laptops, phones, a console, access points with their signal rings); readings stand behind
// them as meters and mono text panels, the way a task manager or a settings screen shows them.
// Color code: red is what the page is about (the reading out of range, the case being worked, the attacker's reach,
// the password being measured, readable captured data); blue the second quantity (the wireless signal, the user's own
// data, the fix that holds, controls that stop an attack). Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { graphBoard, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { device: 0, process: 40, ai: 80, taskmgr: 120, meters: 160, join: 200, share: 240, attack: 280, controls: 320, pw: 360, lock: 400, reuse: 440, wpa: 480 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const LIFT = 0.14;
const r0 = Math.round;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };

// a computing device standing on the table at pos (its foot): laptop, tablet, phone, console, server, router (an
// access point: a puck with two antennas)
function device(parent, kind, pos, name, { pal = 'paper', s = 1 } = {}) {
  const g = new THREE.Group(); g.position.copy(pos); g.scale.setScalar(s); parent.add(g);
  const P = (geo, o) => part(g, geo, { pal, tone: 'mid', name, ...o });
  if (kind === 'laptop') { P(box(1.1, 0.07, 0.72, 0.02), { pos: [0, 0.035, 0.12] }); P(box(1.1, 0.74, 0.05, 0.02), { pos: [0, 0.4, -0.26], rot: [-0.2, 0, 0] }); }
  else if (kind === 'tablet') P(box(0.74, 1.0, 0.07, 0.04), { pos: [0, 0.52, 0], rot: [-0.25, 0, 0] });
  else if (kind === 'phone') P(box(0.44, 0.8, 0.07, 0.04), { pos: [0, 0.42, 0], rot: [-0.2, 0, 0] });
  else if (kind === 'console') { P(box(1.0, 0.24, 0.8, 0.04), { pos: [0, 0.12, 0] }); P(box(0.3, 0.03, 0.02, 0.01), { pal: 'dark', pos: [-0.25, 0.14, 0.41] }); }
  else if (kind === 'server') { P(box(0.8, 1.4, 0.72, 0.03), { pos: [0, 0.7, 0] }); for (let i = 0; i < 3; i++) P(box(0.56, 0.05, 0.02, 0.01), { pal: 'dark', pos: [0, 0.38 + 0.32 * i, 0.37] }); }
  else { P(cyl(0.4, 0.26, 32), { pos: [0, 0.13, 0] }); P(cyl(0.025, 0.42, 8), { pos: [-0.2, 0.46, -0.16] }); P(cyl(0.025, 0.42, 8), { pos: [0.2, 0.46, -0.16] }); }
  g.userData.top = ({ laptop: 0.9, tablet: 1.15, phone: 0.9, console: 0.4, server: 1.5, router: 0.75 }[kind] || 0.8) * s;
  return g;
}
// a small block that update() moves: a packet, a guess, a copy of some data
function block(parent, name, pal = 'red', [w, h, d] = [0.5, 0.34, 0.3]) {
  const m = part(parent, box(w, h, d, 0.04), { pal, tone: 'hi', name }); m.userData.home = null; return m;
}
// an upright panel facing the camera (+z), centred at c; text lines go on it through line(i)
function panel(parent, c, w, h, name, pal = 'board') {
  part(parent, box(w, h, 0.08, 0.03), { pal, tone: 'lo', name, pos: c });
  return { line: (i, lh = 0.4, dx = 0) => V(c[0] - w / 2 + 0.3 + dx, c[1] + h / 2 - 0.4 - i * lh, c[2] + 0.08), c: V(...c), w, h };
}
// a vertical meter standing on the table: a ghost of its full height and a fill set from 0..100
function meter(parent, x, z, { h = 3, w = 0.7, name, y0 = 0 }) {
  part(parent, box(w, h, w * 0.7, 0.02), { pal: 'base', tone: 'faint', name, pos: [x, y0 + h / 2, z], mat: shadeMat('base', { opacity: 0.45 }) });
  const fill = part(parent, unitBox, { pal: 'dark', tone: 'mid', name }); fill.userData.home = null;
  return {
    set(v, pal) { const hh = Math.max(0.002, h * Math.min(v, 100) / 100); fill.scale.set(w * 0.8, hh, w * 0.56); fill.position.set(x, y0 + hh / 2, z); fill.material = shadeMat(pal); },
    at: v => V(x, y0 + h * v / 100, z), x, z, h, w, y0,
  };
}
// a line across a meter at value v (a threshold)
function level(parent, m, v, pal = 'red', name = "Umbral") {
  const r = rod(parent, { r: 0.025, pal, tone: 'mid', name }); setRod(r, m.at(v).add(V(-m.w / 2 - 0.25, 0, 0.3)), m.at(v).add(V(m.w / 2 + 0.25, 0, 0.3))); return r;
}
// the Wi-Fi icon: four bars of rising height, the first n filled
function barsIcon(parent, c, name, s = 1) {
  const bs = [0, 1, 2, 3].map(i => { const h = (0.18 + 0.16 * i) * s, m = part(parent, box(0.16 * s, h, 0.12 * s, 0.02), { pal: 'base', tone: 'mid', name }); m.userData.home = null; m.userData.h = h; m.userData.dx = (i - 1.5) * 0.24 * s; return m; });
  return (n, pal = 'blue', at = c) => bs.forEach((m, i) => { m.position.set(at.x + m.userData.dx, at.y + m.userData.h / 2, at.z); m.material = shadeMat(i < n ? pal : 'base'); });
}
// signal rings spreading from an access point, flat on the table; period seconds per ring (divides the scene's run)
function rings(parent, pos, { n = 3, R = 4, period = 2, name = "Señal inalámbrica" } = {}) {
  const mat = shadeMat('blue', { opacity: 0.4 });
  const rs = Array.from({ length: n }, () => { const m = part(parent, new THREE.TorusGeometry(1, 0.03, 6, 72), { pal: 'blue', tone: 'lo', name, mat }); m.rotation.x = Math.PI / 2; m.userData.home = null; return m; });
  return (t, on = 1) => rs.forEach((m, i) => { const f = M.frac(t / period + i / n), r = 0.5 + f * R; m.position.set(pos.x, pos.y + 0.55, pos.z); m.scale.set(r, r, 1); m.visible = on > 0.5 && f < 0.97; });
}
const arc = (out, a, b, u, h) => out.lerpVectors(a, b, u).setY(out.y + Math.sin(Math.PI * u) * h);
const scaleIn = (o, s) => { o.visible = s > 0.01; o.scale.setScalar(Math.max(s, 0.001)); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: a sluggish laptop, its four readings checked one by one ----------
  {
    const ox = ST.device, G = M.G0;
    const lg = asm('laptop0', root, { title: "Una laptop lenta", sub: "apps lentas, video entrecortado" });
    const lap = device(lg, 'laptop', V(ox - 4.0, 0, 1.0), "Laptop", { s: 2.0 });
    const spin = part(lap, new THREE.TorusGeometry(0.12, 0.022, 8, 40, Math.PI * 1.5), { pal: 'red', tone: 'hi', name: "Entrecortándose", pos: [0, 0.42, -0.22], rot: [-0.2, 0, 0] });
    spin.userData.home = null;
    const ag = asm('ap0', root, { title: "El punto de acceso inalámbrico", sub: "la conexión de la laptop a la red" });
    const apPos = V(ox - 6.4, 0, -3.2);
    device(ag, 'router', apPos, "Punto de acceso inalámbrico", { s: 1.4 });
    const rg = rings(ag, apPos, { period: M.RUN.device / 8 });
    const gg = asm('gauges0', root, { title: "Lecturas de diagnóstico", sub: "CPU, RAM, almacenamiento libre, señal Wi-Fi" });
    part(gg, box(8.4, 0.06, 3.2, 0.02), { pal: 'board', tone: 'faint', name: "Lecturas de diagnóstico", pos: [ox + 3.4, 0.03, -0.2] });
    const ms = [0, 1, 2].map(i => meter(gg, ox + 0.6 + i * 1.9, -0.2, { h: 3.2, name: M.GAUGES0[i] }));
    const wifi = barsIcon(gg, V(ox + 6.3, 0, -0.2), "Señal Wi-Fi", 2.2);
    level(gg, ms[0], M.HIGH[0], 'red', "línea del 80%"); level(gg, ms[1], M.HIGH[0], 'red', "línea del 80%"); level(gg, ms[2], M.LOW_STORE, 'red', "línea del 10%");
    const ptr = part(gg, new THREE.ConeGeometry(0.22, 0.45, 20), { pal: 'ink', tone: 'hi', name: "En revisión", rot: [Math.PI, 0, 0] }); ptr.userData.home = null;
    let st = M.deviceAt(0), ram = G.ram;
    const gx = i => i < 3 ? ms[i].x : ox + 6.3;
    labels.push(...M.GAUGES0.map((g, i) => mark(g, () => V(gx(i) - 0.5, -0.1, 1.6))),
      live(() => ms[0].at(G.cpu).add(V(0.5, 0.25, 0)), () => `${G.cpu}%`, 'val'),
      live(() => ms[1].at(ram).add(V(0.5, 0.25, 0)), () => `${r0(ram)}%`, ram > M.HIGH[0] ? "val en rojo" : 'val'),
      live(() => ms[2].at(G.free).add(V(0.5, 0.25, 0)), () => `${G.free}%`, 'val'),
      mark(`${G.bars} de 4 barras`, () => V(ox + 6.3 - 0.4, 2.2, -0.2), 'val'),
      live(() => lap.position.clone().add(V(-1.4, 3.0, 0)), () => st.spin ? "apps lentas, video entrecortado" : "funcionando con fluidez otra vez", 'board'),
      live(() => st.fix > 0.5 ? ms[1].at(100).add(V(-0.8, 0.9, 0)) : null, () => "se cerraron las apps innecesarias", "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'device'); st = M.deviceAt(t); ram = G.ram + (G.ramFixed - G.ram) * st.fix;
      ms[0].set(G.cpu, 'dark'); ms[1].set(ram, ram > M.HIGH[0] ? 'red' : 'blue'); ms[2].set(G.free, 'dark'); wifi(G.bars, 'dark');
      ptr.visible = st.checking; ptr.position.set(gx(st.look), 4.0 + 0.12 * Math.sin(t * Math.PI * 2 / (M.RUN.device / 8)), -0.2);
      spin.visible = st.spin; spin.rotation.z = -t * Math.PI * 2 / (M.RUN.device / 16);
      rg(t);
    });
  }

  // ---------- 1.1 the troubleshooting process, worked on one case ----------
  {
    const ox = ST.process, n = M.STEPS.length, sx = i => ox - 7.5 + i * 3;
    const sg = asm('steps', root, { title: "El proceso de diagnóstico", sub: "primero las soluciones rápidas, luego los pasos en orden" });
    M.STEPS.forEach((nm, i) => part(sg, box(2.3, 0.4, 1.5, 0.05), { pal: i === 0 ? 'base' : 'paper', tone: 'mid', name: nm[0].toUpperCase() + nm.slice(1), pos: [sx(i), 0.2, 0] }));
    for (let i = 0; i < n - 1; i++) setRod(rod(sg, { r: 0.03, pal: 'ink', tone: 'mid', name: "Siguiente paso" }), V(sx(i) + 1.15, 0.2, 0), V(sx(i + 1) - 1.15, 0.2, 0));
    const bg = asm('loopback', root, { title: "No se resolvió: volver a aplicar", sub: "probar la siguiente solución, documentarla, verificar de nuevo" });
    const a = V(sx(5), 0.5, 0.5), b = V(sx(4), 0.5, 0.5);
    const back = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(V(0, 0, 2.4)), b);
    part(bg, new THREE.TubeGeometry(back, 40, 0.05, 8), { pal: 'blue', tone: 'mid', name: "Volver a aplicar" });
    const cg = asm('case', root, { title: "El caso", sub: "un video que no deja de entrecortarse" });
    const tok = block(cg, "El caso: video entrecortado", 'red', [0.6, 0.45, 0.45]);
    const ng = asm('notes', root, { title: "Documentación", sub: "cada paso dado y su resultado" });
    const pn = panel(ng, [ox - 0.2, 3.6, -2.2], 9.6, 3.7, "Notas del diagnóstico");
    const tmp = V();
    let st = M.processAt(0);
    const stop = i => V(sx(i), 0.65, 0);
    labels.push(...M.STEPS.map((nm, i) => mark(i ? `${i}. ${nm}` : nm, () => V(sx(i) - 1.1, -0.2, 1.4))),
      ...M.NOTES.map((nt, i) => live(() => st.notes > i ? pn.line(i, 0.42) : null, () => esc(`${i + 1}  ${nt}`), 'code')),
      mark('notes', () => pn.c.clone().add(V(-4.6, 2.2, 0)), 'board'),
      live(() => st.k === 5 && st.move > 0.99 ? stop(5).add(V(-0.4, 1.0, 0)) : null, () => "✕ no resuelto", "vec red"),
      live(() => st.k === 7 && st.move > 0.99 ? stop(5).add(V(-0.4, 1.0, 0)) : null, () => "✓ resuelto", "vec blue"),
      mark("¿más de un problema?", () => a.clone().lerp(b, 0.5).add(V(-1.2, -0.3, 2.3)), "vec blue"));
    ups.push(s => {
      st = M.processAt(M.T(s, 'process'));
      const back2 = st.at === 4 && st.from === 5;
      if (back2) tok.position.copy(back.getPoint(st.move)).setY(0.65 + Math.sin(Math.PI * st.move) * 0.5);
      else tok.position.copy(arc(tmp, stop(st.from), stop(st.at), st.move, 1.0));
      scaleIn(tok, st.fade);
    });
  }

  // ---------- 1.1 AI in troubleshooting: diagnostics in, a suggestion out, checked by a person ----------
  {
    const ox = ST.ai, y = 2.2, w = 5.2, h = 2.6;
    const lg = asm('log', root, { title: "Datos de diagnóstico", sub: "mensajes de error y lecturas" });
    const pl = panel(lg, [ox - 6, y, 0], w, h, "Mensajes de error y lecturas");
    const ag = asm('aitool', root, { title: "Una herramienta de IA", sub: "sugiere una causa probable y una solución" });
    part(ag, box(w + 0.3, h + 0.3, 0.04, 0.03), { pal: 'blue', tone: 'lo', name: "Herramienta de IA", pos: [ox, y, -0.08], mat: shadeMat('blue', { opacity: 0.35 }) });
    const pa = panel(ag, [ox, y, 0], w, h, "Sugerencia de la IA");
    const hg = asm('human', root, { title: "Criterio humano", sub: "la solución aplicada y verificada a mano" });
    const ph = panel(hg, [ox + 6, y, 0], w, h, "Verificación manual");
    const lap = device(hg, 'laptop', V(ox + 6, 0, 2.2), "Laptop", { s: 1.6 });
    const tok = block(ag, "Datos de diagnóstico", 'red', [0.5, 0.36, 0.3]);
    const tmp = V();
    let st = M.aiAt(0);
    const P = (p, i) => p.line(i, 0.5);
    labels.push(...M.LOG.map((l, i) => live(() => st.log > 0.5 ? P(pl, i) : null, () => esc(l), 'code')),
      ...M.AI_SAYS.map((l, i) => live(() => st.ai > 0.5 ? P(pa, i) : null, () => esc(l), 'code')),
      ...M.HUMAN.map((l, i) => live(() => st.human > 0.5 && (i < 2 || st.ok > 0.5) ? P(ph, i) : null, () => esc(l), 'code')),
      mark("datos de diagnóstico", () => V(ox - 8.4, y + h / 2 + 0.5, 0), 'board'), mark("Herramienta de IA", () => V(ox - 2.4, y + h / 2 + 0.5, 0), 'board'), mark("una persona comprueba", () => V(ox + 3.6, y + h / 2 + 0.5, 0), 'board'),
      live(() => st.ok > 0.5 ? lap.position.clone().add(V(0.9, 1.6, 0)) : null, () => "funcionalidad restablecida", "vec blue"));
    ups.push(s => {
      st = M.aiAt(M.T(s, 'ai'));
      const A = V(ox - 6, y - h / 2 - 0.4, 0.6), B = V(ox, y - h / 2 - 0.4, 0.6), C = V(ox + 6, y - h / 2 - 0.4, 0.6);
      if (st.go2 > 0) arc(tmp, B, C, st.go2, 1.4); else arc(tmp, A, B, st.go1, 1.4);
      tok.position.copy(tmp); tok.visible = st.go1 > 0 && st.go2 < 1;
    });
  }

  // ---------- 1.1 a task manager: the frozen editor pushes CPU and RAM past 80–90%; ending it brings them down ----------
  {
    const ox = ST.taskmgr, w = 7.6, h = 3.4;
    const pg = asm('procs', root, { title: "Administrador de tareas", sub: "cada proceso en ejecución y la CPU y la RAM que usa" });
    const pp = panel(pg, [ox - 2.6, 2.3, 0], w, h, "Lista de procesos");
    const sel = part(pg, box(w - 0.3, 0.42, 0.04, 0.02), { pal: 'red', tone: 'lo', name: "Seleccionado: Finalizar tarea", mat: shadeMat('red', { opacity: 0.25 }) }); sel.userData.home = null;
    const cg = asm('cpu', root, { title: "Uso de CPU", sub: `sostenido por encima de ${M.HIGH[0]}–${M.HIGH[1]}%: sobrecargado` });
    const mc = meter(cg, ox + 3.2, 0, { h: 4.2, name: "Uso de CPU" });
    const rg = asm('ram', root, { title: "Uso de RAM", sub: `sostenido por encima de ${M.HIGH[0]}–${M.HIGH[1]}%: queda poca memoria a corto plazo` });
    const mr = meter(rg, ox + 5.2, 0, { h: 4.2, name: "Uso de RAM" });
    [[cg, mc], [rg, mr]].forEach(([g, m]) => { const b = part(g, box(m.w + 0.5, m.h * (M.HIGH[1] - M.HIGH[0]) / 100, 0.05, 0.01), { pal: 'red', tone: 'faint', name: `banda de ${M.HIGH[0]}–${M.HIGH[1]}%`, mat: shadeMat('red', { opacity: 0.22 }), pos: [m.x, m.h * (M.HIGH[0] + M.HIGH[1]) / 200, m.z + 0.45] }); });
    let st = M.taskAt(0);
    const row = (i, lh = 0.44) => pp.line(i + 1.2, lh);
    const fmtRow = (nm, c, r) => `${nm.padEnd(27)}${String(c).padStart(4)}%  ${r.toFixed(1).padStart(4)} GB`;
    labels.push(mark(esc(`${'process'.padEnd(27)}${'CPU'.padStart(5)}  ${'RAM'.padStart(7)}`), pp.line(0, 0.44), 'code'),
      live(() => row(0), () => st.on > 0.02 ? esc(fmtRow(M.PROCS[0][0], r0(M.PROCS[0][1] * st.on), M.PROCS[0][2] * st.on)) : esc(`${M.PROCS[0][0].split(' ')[0]}: tarea finalizada`), 'code'),
      ...M.ENDED.map((p, i) => mark(esc(fmtRow(...p)), row(i + 1), 'code')),
      live(() => st.select > 0.5 ? row(0).add(V(w - 1.4, 0.55, 0)) : null, () => "Finalizar tarea", "vec red"),
      mark('CPU', () => V(mc.x - 0.3, -0.25, 1.2)), mark('RAM', () => V(mr.x - 0.3, -0.25, 1.2)),
      live(() => mc.at(st.cpu).add(V(0.55, 0.2, 0)), () => `${r0(st.cpu)}%`, M.high(st.cpu) ? "val en rojo" : 'val'),
      live(() => mr.at(st.ram).add(V(0.55, 0.2, 0)), () => `${r0(st.ram)}%`, M.high(st.ram) ? "val en rojo" : 'val'),
      mark(`${M.HIGH[0]}–${M.HIGH[1]}%`, () => mr.at(M.HIGH[1]).add(V(0.7, 0.1, 0.4)), 'tick'),
      mark(`RAM: ${M.RAM_GB} GB`, () => V(mr.x - 0.6, mr.h + 0.6, 0), 'mark'));
    ups.push(s => {
      st = M.taskAt(M.T(s, 'taskmgr'));
      mc.set(st.cpu, M.high(st.cpu) ? 'red' : 'blue'); mr.set(st.ram, M.high(st.ram) ? 'red' : 'blue');
      sel.visible = st.select > 0.01; sel.position.copy(row(0)).add(V(w / 2 - 0.3, 0, -0.04));
    });
  }

  // ---------- 1.1 storage, signal and heat ----------
  {
    const ox = ST.meters;
    // storage: a drive and its free-space meter, with the 10% line
    const sg = asm('storage', root, { title: "Almacenamiento libre", sub: `por debajo de ${M.LOW_STORE}%: puede que no funcione de forma confiable` });
    part(sg, box(1.8, 0.35, 1.3, 0.04), { pal: 'dark', tone: 'mid', name: `Disco: ${M.STORE.size} GB`, pos: [ox - 7.6, 0.18, 0.6] });
    const ms = meter(sg, ox - 5.6, 0.6, { h: 4, name: "Almacenamiento libre" });
    level(sg, ms, M.LOW_STORE, 'red', `línea del ${M.LOW_STORE}%`);
    // signal: a laptop walks away from the access point and back; its Wi-Fi bars follow
    const wg = asm('signal', root, { title: "Señal inalámbrica", sub: "más débil con la distancia y las paredes" });
    const apPos = V(ox - 3.2, 0, 0.6);
    device(wg, 'router', apPos, "Punto de acceso inalámbrico", { s: 1.3 });
    const rg = rings(wg, apPos, { R: 5.6, period: M.RUN.meters / 9 });
    const lap = device(wg, 'laptop', V(), "Laptop", { s: 1.5 }); lap.userData.home = null;
    const wifi = barsIcon(wg, V(), "Barras de Wi-Fi", 1.4);
    // heat: a laptop whose vent is blocked, and its temperature
    const hg = asm('heat', root, { title: "Temperatura", sub: "mala ventilación, sobrecarga prolongada, lugares calurosos o soleados" });
    device(hg, 'laptop', V(ox + 6.0, 0, 0.6), "Laptop", { s: 1.5 });
    const vent = part(hg, box(1.6, 0.9, 0.3, 0.05), { pal: 'dark', tone: 'mid', name: "Rejilla bloqueada (un cojín)" }); vent.userData.home = null;
    part(hg, cyl(0.22, 3.4, 24), { pal: 'base', tone: 'mid', name: "Temperatura", pos: [ox + 8.2, 1.7, 0.6], mat: shadeMat('base', { opacity: 0.5 }) });
    const merc = part(hg, cyl(0.15, 1, 20), { pal: 'red', tone: 'hi', name: "Temperatura" }); merc.userData.home = null;
    part(hg, new THREE.SphereGeometry(0.34, 20, 14), { pal: 'red', tone: 'hi', name: "Temperatura", pos: [ox + 8.2, 0.2, 0.6] });
    let st = M.metersAt(0);
    const lx = d => apPos.x + d * 0.7;
    labels.push(live(() => ms.at(st.free).add(V(0.6, 0.2, 0)), () => `${r0(st.free)}% libre`, st.free < M.LOW_STORE ? "val en rojo" : 'val'),
      mark(`${M.LOW_STORE}%`, () => ms.at(M.LOW_STORE).add(V(-0.75, 0, 0.4)), 'tick'),
      live(() => st.free > M.LOW_STORE + 5 ? ms.at(100).add(V(-1.6, 0.6, 0)) : null, () => "archivos temporales borrados, fotos en la nube", "vec blue"),
      mark("almacenamiento libre", () => V(ox - 8.2, -0.2, 2.0)), mark('signal', () => V(ox - 3.6, -0.2, 2.6)), mark('heat', () => V(ox + 5.6, -0.2, 2.6)),
      live(() => V(lx(st.d) - 0.8, 3.5, 0.6), () => `${M.bars(st.d)} de 4 barras · ${st.d.toFixed(1)} m`, st.bars <= 1 ? "val en rojo" : 'val'),
      live(() => st.hot > 0.7 ? V(ox + 4.6, 2.9, 0.6) : null, () => "sobrecalentándose: se vuelve lento para enfriarse", "vec red"),
      live(() => st.vent > 0.5 ? V(ox + 4.8, -0.2, 3.2) : null, () => "rejilla despejada", "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'meters'); st = M.metersAt(t);
      ms.set(st.free, st.free < M.LOW_STORE ? 'red' : 'blue');
      lap.position.set(lx(st.d), 0, 0.6);
      wifi(st.bars, st.bars <= 1 ? 'red' : 'blue', V(lx(st.d), 1.75, 0.6));
      rg(t);
      vent.position.set(ox + 6.0 + 2.2 * st.vent, 0.45, 1.9 + 1.2 * st.vent);
      const th = 0.6 + 2.6 * st.hot; merc.scale.set(1, th, 1); merc.position.set(ox + 8.2, 0.2 + th / 2, 0.6);
    });
  }

  // ---------- 1.2 joining a wireless network: Wi-Fi on, pick the SSID, the password (case-sensitive), verify ----------
  {
    const ox = ST.join;
    const ag = asm('ap', root, { title: "El punto de acceso", sub: "transmite el nombre de la red, el SSID" });
    const apPos = V(ox + 4.6, 0, -0.6);
    device(ag, 'router', apPos, "Punto de acceso inalámbrico: HomeNet", { s: 1.5 });
    const rg = rings(ag, apPos, { R: 4.6, period: M.RUN.join / 9 });
    const sg = asm('ssids', root, { title: "Redes disponibles", sub: "en la configuración de red del dispositivo" });
    const pn = panel(sg, [ox - 3.4, 3.2, -1.4], 6.2, 3.2, "Configuración de red");
    const sel = part(sg, box(5.8, 0.4, 0.04, 0.02), { pal: 'red', tone: 'lo', name: "Red seleccionada", mat: shadeMat('red', { opacity: 0.25 }) }); sel.userData.home = null;
    const jg = asm('joiner', root, { title: "Tu laptop", sub: "adaptador inalámbrico encendido y luego conectado" });
    const lap = device(jg, 'laptop', V(ox - 2.2, 0, 1.6), "Laptop", { s: 1.8 });
    const link = rod(jg, { r: 0.05, pal: 'blue', tone: 'hi', name: "Conexión inalámbrica" });
    const pks = [0, 1, 2].map(() => block(jg, "Datos", 'blue', [0.28, 0.2, 0.2]));
    let st = M.joinAt(0);
    const typed = () => st.typed2 > 0 ? M.PASS.slice(0, Math.round(M.PASS.length * st.typed2)) : M.WRONG.slice(0, Math.round(M.WRONG.length * st.typed1));
    const L = i => pn.line(i, 0.44);
    labels.push(live(() => L(0), () => st.on > 0.5 ? "Wi-Fi: activado" : "Wi-Fi: desactivado", 'code'),
      ...M.SSIDS.map(([nm, sec, b], i) => live(() => st.list > 0.5 ? L(i + 1) : null, () => esc(`${nm.padEnd(16)}${(sec ? 'secured' : 'open').padEnd(9)}${b} bars`), 'code')),
      live(() => st.pick > 0.5 ? L(4.4) : null, () => esc(`password: ${typed()}`), 'code'),
      live(() => st.wrong > 0.5 ? L(5.4) : null, () => "contraseña incorrecta: las contraseñas distinguen mayúsculas y minúsculas", "vec red"),
      live(() => st.verify > 0.5 ? L(5.4) : null, () => "conectado · sin errores · internet OK", "vec blue"),
      live(() => st.list > 0.5 ? L(3).add(V(6.3, 0, 0)) : null, () => "desconocida y abierta: evitar", "vec grey"),
      mark("SSID: HomeNet", () => apPos.clone().add(V(-0.6, 1.8, 0)), "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'join'); st = M.joinAt(t);
      rg(t);
      sel.visible = st.pick > 0.01; sel.position.copy(L(1)).add(V(2.6, 0, -0.04));
      const A = lap.position.clone().add(V(0, 1.4, 0)), B = apPos.clone().add(V(0, 0.8, 0));
      link.visible = st.link > 0.01; if (link.visible) setRod(link, A, A.clone().lerp(B, st.link));
      pks.forEach((m, i) => { const f = M.frac(t / (M.RUN.join / 18) + i / 3); m.visible = st.verify > 0.5; m.position.lerpVectors(i % 2 ? A : B, i % 2 ? B : A, f); });
    });
  }

  // ---------- 1.2 sharing bandwidth: four devices on one connection; pause the update, drop the phone ----------
  {
    const ox = ST.share, B = M.LINK, n = M.SHARE_DEV.length, zs = [-3.3, -1.1, 1.1, 3.3];
    const rg = asm('router1', root, { title: "El enrutador doméstico", sub: `una conexión de ${B} Mbps (hipotética)` });
    const rp = V(ox - 3.6, 0, 0);
    device(rg, 'router', rp, "Enrutador", { s: 1.6 });
    setRod(rod(rg, { r: 0.22, pal: 'dark', tone: 'mid', name: `Conexión a internet: ${B} Mbps` }), V(ox - 9.4, LIFT + 0.1, 0), rp.clone().setY(LIFT + 0.1));
    const lg = asm('lanes', root, { title: "Ancho de banda compartido", sub: "cada dispositivo activo toma una parte" });
    const hg = asm('hogs', root, { title: "Otras demandas", sub: "una actualización grande y un dispositivo que no se necesita" });
    const devs = M.SHARE_DEV.map(([k, nm], j) => device(M.DROP.includes(j) ? hg : lg, k, V(ox + 4.4, 0, zs[j]), nm[0].toUpperCase() + nm.slice(1), { s: 1.3 }));
    const lanes = zs.map((z, j) => rod(lg, { r: 0.1, pal: j ? 'dark' : 'red', tone: 'mid', name: `Parte del ancho de banda: ${M.SHARE_DEV[j][1]}` }));
    const pk = zs.map((_, j) => Array.from({ length: 4 }, () => block(lg, "Datos", j ? 'dark' : 'red', [0.3, 0.2, 0.2])));
    let st = M.shareAt(0);
    const sh = j => M.DROP.includes(j) ? M.SHARE_ALL * (1 - st.off) : B / st.n;
    labels.push(...M.SHARE_DEV.map(([, nm], j) => live(() => V(ox + 5.6, 0.4, zs[j]), () => `${nm}: ${r0(sh(j))} Mbps`, j ? 'mark' : "vec red")),
      mark(`${B} Mbps de entrada`, () => V(ox - 9.0, 1.0, 0), 'val'),
      live(() => st.off > 0.5 ? V(ox + 0.4, 2.4, -4.2) : null, () => "actualización en pausa · teléfono desconectado", "vec blue"));
    ups.push(s => {
      const t = M.T(s, 'share'); st = M.shareAt(t);
      zs.forEach((z, j) => {
        const v = sh(j), A = rp.clone().setY(LIFT + 0.1), D = V(ox + 3.6, LIFT + 0.1, z);
        lanes[j].visible = v > 0.5; if (v > 0.5) { setRod(lanes[j], A, D); lanes[j].scale.x = lanes[j].scale.z = 0.25 + v / B * 3; }
        // more bandwidth, more data at once: packets spaced by share
        const k = Math.round(v / (B / 8));
        pk[j].forEach((m, i) => { m.visible = i < k; m.position.lerpVectors(A, D, M.frac(t / (M.RUN.share / 8) + i / Math.max(k, 1))).setY(0.45); });
      });
    });
  }

  // ---------- 1.3 what an attack costs: data copied out and sold; malware in, spreading ----------
  {
    const ox = ST.attack;
    const vg = asm('victim', root, { title: "Tu laptop", sub: "cuentas, archivos y datos personales" });
    const vp = V(ox + 1.6, 0, 0);
    const vic = device(vg, 'laptop', vp, "Tu laptop", { s: 2.0 });
    const tint = part(vic, box(1.0, 0.64, 0.02, 0.01), { pal: 'red', tone: 'hi', name: "Malware en ejecución", pos: [0, 0.4, -0.22], rot: [-0.2, 0, 0], mat: shadeMat('red', { opacity: 0.6 }) }); tint.userData.home = null;
    const data = M.DATA.map((d, i) => part(vg, box(0.9, 0.4, 0.7, 0.04), { pal: 'blue', tone: 'mid', name: d[0].toUpperCase() + d.slice(1), pos: [ox + 0.6 + i * 1.1, 0.2, 2.4] }));
    const ag = asm('attacker', root, { title: "Un adversario", sub: "acceso no autorizado, digital o físico" });
    const ap = V(ox - 6.6, 0, 0);
    device(ag, 'laptop', ap, "Adversario", { pal: 'dark', s: 1.8 });
    const reach = rod(ag, { r: 0.07, pal: 'red', tone: 'hi', name: "Acceso no autorizado" });
    const pile = V(ox - 6.6, 0.2, 3.4);
    part(ag, box(2.4, 0.08, 1.4, 0.03), { pal: 'base', tone: 'lo', name: "Filtrados o vendidos", pos: [pile.x, 0.04, pile.z] });
    const sg = asm('stolen', root, { title: "Datos expuestos", sub: "filtrados o vendidos; usados para fraude" });
    const copies = M.DATA.map((d, i) => block(sg, `Copia de ${d}`, 'red', [0.9, 0.4, 0.7]));
    const mg = asm('malware', root, { title: "Malware", sub: "ralentiza, falla, espía, se propaga" });
    const mal = block(mg, "Malware", 'red', [0.5, 0.5, 0.5]);
    const nbrs = [['tablet', V(ox + 6.6, 0, -2.6)], ['server', V(ox + 6.6, 0, 2.4)]].map(([k, p]) => { const d = device(vg, k, p, k === 'tablet' ? "Otro dispositivo" : "Un servidor compartido", { s: 1.3 }); setRod(rod(vg, { r: 0.04, pal: 'dark', tone: 'mid', name: "Enlace de red" }), vp.clone().setY(LIFT), p.clone().setY(LIFT)); return p; });
    const sp = nbrs.map(() => block(mg, "Malware, propagándose", 'red', [0.36, 0.36, 0.36]));
    const ring = nbrs.map(p => { const m = part(mg, new THREE.TorusGeometry(0.9, 0.05, 8, 48), { pal: 'red', tone: 'hi', name: "Infectado", pos: [p.x, 0.05, p.z], rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; return m; });
    const tmp = V();
    let st = M.attackAt(0);
    labels.push(...M.DATA.map((d, i) => mark(d, () => V(ox + 0.6 + i * 1.1 - 0.4, -0.2, 3.3 + 0.45 * i))),
      mark('adversary', () => ap.clone().add(V(-0.8, -0.3, 1.8))), mark("filtrados o vendidos", () => pile.clone().add(V(-1.1, -0.4, 1.0))),
      live(() => st.sell > 0.9 ? pile.clone().add(V(-1.4, 1.6, 0)) : null, () => "fraudes, compras y préstamos a tu nombre", "vec red"),
      live(() => st.mal > 0.9 ? vp.clone().add(V(-0.6, 2.6, 0)) : null, () => "lento, fallando, vigilado", "vec red"),
      live(() => st.spread > 0.9 ? nbrs[0].clone().add(V(-0.4, 2.0, 0)) : null, () => "se propaga a otros sistemas", "vec red"));
    ups.push(s => {
      st = M.attackAt(M.T(s, 'attack'));
      const A = ap.clone().setY(1.0), B = vp.clone().setY(1.0);
      reach.visible = st.link > 0.01; if (reach.visible) setRod(reach, A, A.clone().lerp(B, st.link));
      copies.forEach((m, i) => {
        const home = data[i].position, w = M.smooth(st.take * 1.6 - i * 0.3);
        if (st.sell > 0) m.position.copy(arc(tmp, A.clone().add(V(0, 0.4, 0)), pile.clone().add(V((i - 1) * 0.6, 0.3 + i * 0.1, 0)), st.sell, 1.0));
        else m.position.copy(arc(tmp, home, A.clone().add(V(0, 0.4 + i * 0.45, 0)), w, 2.0));
        m.visible = w > 0.01 && st.fade > 0.01;
      });
      mal.position.copy(arc(tmp, A, B.clone().add(V(0, 0.4, 0)), st.mal, 1.6)); mal.visible = st.mal > 0.01 && st.mal < 0.99 && st.fade > 0.01;
      tint.visible = st.mal > 0.99 && st.fade > 0.01;
      vic.position.x = vp.x + (st.mal > 0.99 && st.fade > 0.5 ? 0.04 * Math.sin(s.c * 40) * (s.reduced ? 0 : 1) : 0);
      sp.forEach((m, i) => { m.position.copy(arc(tmp, B, nbrs[i].clone().setY(0.8), st.spread, 1.0)); m.visible = st.spread > 0.01 && st.spread < 0.99; });
      ring.forEach(m => { m.visible = st.spread > 0.99 && st.fade > 0.01; });
    });
  }

  // ---------- 1.3 security controls: four threats come at a device; with the controls in place they stop ----------
  {
    const ox = ST.controls, zs = [-3.3, -1.1, 1.1, 3.3], x0 = ox - 7.4, xw = ox + 0.6, xd = ox + 5.2;
    const tg = asm('threats', root, { title: "Amenazas", sub: "autenticación débil, phishing, shoulder surfing, malware" });
    const th = zs.map((z, j) => Array.from({ length: 2 }, () => block(tg, M.THREATS[j][0][0].toUpperCase() + M.THREATS[j][0].slice(1), 'red', [0.5, 0.36, 0.36])));
    zs.forEach(z => setRod(rod(tg, { r: 0.02, pal: 'dark', tone: 'faint', name: "Vía de entrada" }), V(x0, LIFT, z), V(xd - 1.2, LIFT, z * 0.3)));
    const wg = asm('walls', root, { title: "Controles de seguridad", sub: "uno elegido para cada vulnerabilidad" });
    const walls = zs.map((z, j) => { const m = part(wg, box(0.3, 1.6, 1.7, 0.05), { pal: 'blue', tone: 'mid', name: M.THREATS[j][1][0].toUpperCase() + M.THREATS[j][1].slice(1) }); m.userData.home = null; return m; });
    const pg = asm('protected', root, { title: "El dispositivo", sub: "sus cuentas y sus datos" });
    const dev = device(pg, 'laptop', V(xd, 0, 0), "Laptop", { s: 2.0 });
    const hit = part(pg, new THREE.TorusGeometry(1.5, 0.06, 8, 56), { pal: 'red', tone: 'hi', name: "Comprometido", pos: [xd, 0.06, 0], rot: [Math.PI / 2, 0, 0] }); hit.userData.home = null;
    let st = M.controlsAt(0), reached = false;
    labels.push(...M.THREATS.map(([a], j) => mark(a, () => V(x0 - 0.4, 0.5, zs[j] + 0.6))),
      ...M.THREATS.map(([, c], j) => live(() => st.walls > 0.5 ? V(xw - 0.8, 2.0, zs[j]) : null, () => c, "vec blue")),
      live(() => V(xd - 3.2, 3.0, 0), () => st.walls > 0.5 ? "controles aplicados: ataques detenidos" : reached ? "sin controles: los ataques pasan" : "sin controles", 'board'));
    ups.push(s => {
      st = M.controlsAt(M.T(s, 'controls'));
      reached = false;
      walls.forEach((m, j) => { m.visible = st.walls > 0.01; m.scale.set(1, Math.max(st.walls, 0.01), 1); m.position.set(xw, 0.8 * st.walls, zs[j]); });
      th.forEach((bs, j) => bs.forEach((m, i) => {
        const f = M.frac(st.wave + i / 2), A = V(x0, 0.45, zs[j]), D = V(xd - 1.2, 0.45, zs[j] * 0.3);
        const stopAt = (xw - 0.3 - x0) / (D.x - x0), blocked = st.walls > 0.5 && f > stopAt;
        m.position.lerpVectors(A, D, blocked ? stopAt : f);
        if (blocked) m.position.y = 0.45 - Math.min(0.3, (f - stopAt) * 2);
        m.visible = f < 0.96 && !(blocked && f > stopAt + 0.15);
        if (!st.walls && f > 0.8) reached = true;
      }));
      hit.visible = st.walls < 0.5 && reached;
    });
  }

  // ---------- 1.4 password strength: the number of combinations for each password, on a power-of-ten scale ----------
  {
    const ox = ST.pw, P = M.PWS, uy = 0.62, ux = 0.2, x0 = ox - 4.2, top = 4.4;
    const cg = asm('charsets', root, { title: "Los cuatro conjuntos de caracteres", sub: "mayúsculas, minúsculas, dígitos, caracteres especiales" });
    const keys = Object.keys(M.SETS);
    const sb = keys.map((k, i) => part(cg, box(1.2, 0.5, 0.3, 0.04), { pal: 'base', tone: 'mid', name: `${M.SET_NAMES[k]}: ${M.SETS[k].length}`, pos: [ox - 7.4, top - 0.2 - i * 0.8, 0] }));
    const B = graphBoard(root, { at: [x0, top - P.length * uy - 0.2, 0], x: [0, 40], y: [0, P.length * uy / uy], unit: [ux, uy], grid: [10, 0], ticks: [10, 1], axes: false });
    const bg = asm('pwbars', root, { title: "Combinaciones", sub: "tamaño del conjunto elevado a la longitud" });
    const bars = P.map((pw, i) => { const m = part(bg, unitBox, { pal: 'red', tone: 'mid', name: `“${pw}”: ${sci(M.combos(pw))} combinaciones` }); m.userData.home = null; return m; });
    let st = M.pwAt(0);
    const y = i => top - 0.5 - i * uy, len = (pw, g) => Math.log10(M.combos(pw)) * ux * g;
    labels.push(...keys.map((k, i) => live(() => V(ox - 7.4 - 0.5, top - 0.2 - i * 0.8, 0.3), () => `${esc(M.SETS[k].length === 32 ? '!@#…' : M.SETS[k][0] + '–' + M.SETS[k].slice(-1))} ${M.SETS[k].length}`, 'val')),
      ...[0, 10, 20, 30, 40].map(e => mark(`10${sup(e)}`, () => V(x0 + e * ux + 0.2, top - P.length * uy - 0.5, 0), 'tick')),
      mark('combinations', () => V(x0 + 40 * ux + 1.6, top - P.length * uy - 0.5, 0), 'axis'),
      ...P.map((pw, i) => live(() => i <= st.k ? V(x0 - 0.2, y(i), 0.1) : null, () => esc(pw), 'code')),
      ...P.map((pw, i) => live(() => i <= st.k ? V(x0 + len(pw, i < st.k ? 1 : st.grow) + 1.7, y(i) - 0.3, 0.1) : null, () => `${M.poolOf(pw)}${sup(pw.length)} ≈ ${sci(M.combos(pw))}`, i === st.k ? "val en rojo" : 'val')));
    ups.push(s => {
      st = M.pwAt(M.T(s, 'pw'));
      bars.forEach((m, i) => { const l = i < st.k ? len(P[i], 1) : i === st.k ? len(P[i], st.grow) : 0; m.visible = l > 0.01 && st.fade > 0.01; m.scale.set(Math.max(l, 0.001), uy * 0.55, 0.3); m.position.set(x0 + l / 2, y(i) - 0.3, 0.1); m.material = shadeMat(i === st.k ? 'red' : 'dark'); });
      const used = M.setsIn(P[st.k]);
      sb.forEach((m, i) => { m.material = shadeMat(used.includes(keys[i]) ? 'blue' : 'base'); });
    });
  }

  // ---------- 1.4 lockout: automated guesses at a login; after five misses the account locks ----------
  {
    const ox = ST.lock, L = M.LOCK, GUESSES = ['123456', 'password', 'jordan', 'qwerty', 'jordan2009', 'letmein', 'Jordan!', 'iloveyou', 'abc123', 'jordan1', 'sunshine', 'football'];
    const ag = asm('guesses', root, { title: "Intentos automáticos", sub: "primero palabras comunes y datos personales" });
    const src = V(ox - 6.4, 0, 0.4);
    device(ag, 'laptop', src, "Herramienta de intentos", { pal: 'dark', s: 1.8 });
    const gs = GUESSES.map(g => block(ag, `Guess: ${g}`, 'red', [0.46, 0.32, 0.32]));
    const lg = asm('login', root, { title: "El inicio de sesión", sub: `se bloquea tras ${L.after} intentos no válidos` });
    const pn = panel(lg, [ox + 2.6, 2.4, 0], 5.6, 3.2, "Inicio de sesión");
    const tal = Array.from({ length: L.after }, (_, i) => { const m = part(lg, box(0.5, 0.5, 0.12, 0.04), { pal: 'base', tone: 'mid', name: `Intento ${i + 1}`, pos: [ox + 0.6 + i * 0.75, 1.3, 0.12] }); m.userData.home = null; return m; });
    const kg = asm('padlock', root, { title: "Bloqueo", sub: `aquí ${L.minutes} minutos (hipotético)` });
    const body = part(kg, box(1.1, 0.9, 0.5, 0.08), { pal: 'dark', tone: 'mid', name: "Bloqueo", pos: [ox + 6.6, 1.6, 0] });
    const shackle = part(kg, new THREE.TorusGeometry(0.34, 0.08, 10, 32, Math.PI), { pal: 'dark', tone: 'mid', name: "Bloqueo" }); shackle.userData.home = null;
    const tgt = V(ox - 0.5, 2.4, 0.5);
    let st = M.lockAt(0), t = 0;
    labels.push(mark("usuario: jordan", pn.line(0, 0.5), 'code'),
      live(() => pn.line(1, 0.5), () => `intentos no válidos: ${st.tried} de ${L.after}`, 'code'),
      live(() => st.locked ? pn.line(2.4, 0.5, 1.4) : null, () => `cuenta bloqueada por ${L.minutes} min`, "vec red"),
      ...GUESSES.map((g, i) => live(() => gs[i].visible ? gs[i].position.clone().add(V(-0.3, 0.45, 0)) : null, () => esc(g), 'val')),
      mark("herramienta de intentos", () => src.clone().add(V(-1.0, -0.3, 1.8))));
    ups.push(s => {
      t = M.T(s, 'lock'); st = M.lockAt(t);
      gs.forEach((m, i) => {
        const f = (t - M.G0T - i * M.GUESS) / M.GUESS, A = src.clone().setY(1.2);
        m.visible = f > 0 && f < 1.2 && st.fade > 0.01;
        if (f <= M.HIT) m.position.lerpVectors(A, tgt, f / M.HIT);
        else { const g = (f - M.HIT) / (1.2 - M.HIT); m.position.copy(tgt).add(V(-g * 1.2, -g * g * 2.4, 0.4)); }
        m.material = shadeMat(f > M.HIT && i >= L.after ? 'dark' : 'red');
      });
      tal.forEach((m, i) => { m.material = shadeMat(i < st.tried ? 'red' : 'base'); });
      const lift = st.locked ? 0 : 0.3;
      shackle.position.set(ox + 6.6, 2.05 + lift, 0); body.material = shackle.material = shadeMat(st.locked ? 'red' : 'dark');
    });
  }

  // ---------- 1.4 credential reuse: one site is breached; the same password opens the others, a unique one does not ----------
  {
    const ox = ST.reuse, ax = i => ox - 2.6 + i * 3.8;
    const cg = asm('accounts', root, { title: "Tres cuentas", sub: "la misma contraseña en cada una, o una única" });
    const locks = M.ACCOUNTS.map((a, i) => {
      panel(cg, [ax(i), 2.0, 0], 3.0, 2.4, `${a[0].toUpperCase() + a.slice(1)} account`);
      const b = part(cg, box(0.8, 0.66, 0.4, 0.06), { pal: 'dark', tone: 'mid', name: "Bloqueo", pos: [ax(i), 1.6, 0.3] });
      const sh = part(cg, new THREE.TorusGeometry(0.25, 0.06, 10, 32, Math.PI), { pal: 'dark', tone: 'mid', name: "Bloqueo" }); sh.userData.home = null;
      return { b, sh };
    });
    const kg = asm('leak', root, { title: "La contraseña filtrada", sub: "del sitio vulnerado, probada en todas partes" });
    const adv = V(ox - 7.2, 0, 2.4);
    device(kg, 'laptop', adv, "Adversario", { pal: 'dark', s: 1.6 });
    const key = block(kg, "Contraseña filtrada", 'red', [0.7, 0.24, 0.24]);
    const tmp = V();
    let st = M.reuseAt(0);
    const opened = i => i === M.BREACHED || !st.unique;
    const kpos = () => { const k = st.key * M.ACCOUNTS.length; return Math.min(M.ACCOUNTS.length - 1, Math.floor(k)); };
    labels.push(...M.ACCOUNTS.map((a, i) => mark(a, () => V(ax(i) - 1.2, 2.8, 0.1), 'board')),
      ...M.ACCOUNTS.map((a, i) => live(() => st.key * M.ACCOUNTS.length > i + 0.5 ? V(ax(i) - 1.2, 0.95, 0.4) : null, () => opened(i) ? 'opened' : "contraseña incorrecta", opened(i) ? "vec red" : "vec blue")),
      live(() => V(ox - 2.6 - 1.4, 4.3, 0), () => st.unique ? "una contraseña única para cada cuenta" : "la misma contraseña en las tres", 'board'),
      live(() => st.leak > 0.5 ? V(ax(0) - 1.4, 3.6, 0.2) : null, () => "vulnerado: contraseñas filtradas", "vec red"));
    ups.push(s => {
      st = M.reuseAt(M.T(s, 'reuse'));
      const k = st.key * M.ACCOUNTS.length, i = kpos(), w = k - i;
      if (st.key <= 0) key.position.copy(arc(tmp, V(ax(0), 2.0, 0.6), adv.clone().setY(1.6), st.leak, 1.6));
      else key.position.copy(arc(tmp, i ? V(ax(i - 1), 1.6, 0.8) : adv.clone().setY(1.6), V(ax(i), 1.6, 0.8), Math.min(1, w * 1.6), 1.0));
      key.visible = st.leak > 0.01 && st.fade > 0.01 && st.key < 0.99;
      locks.forEach(({ b, sh }, j) => { const open = k > j + 0.5 && opened(j); sh.position.set(ax(j), 1.93 + (open ? 0.35 : 0), 0.3); b.material = sh.material = shadeMat(open ? 'red' : k > j + 0.5 ? 'blue' : 'dark'); });
    });
  }

  // ---------- 1.4 wireless encryption: the same traffic captured under each security mode ----------
  {
    const ox = ST.wpa, apPos = V(ox - 5.4, 0, -0.6), lp = V(ox + 4.6, 0, -0.6), sp = V(ox - 0.4, 0, 3.6);
    const ag = asm('air', root, { title: "Tráfico inalámbrico", sub: "enviado por el aire, donde cualquiera cercano puede capturarlo" });
    device(ag, 'router', apPos, "Punto de acceso inalámbrico", { s: 1.5 });
    const rg = rings(ag, apPos, { R: 5, period: M.RUN.wpa / 10 });
    device(ag, 'laptop', lp, "Tu laptop", { s: 1.7 });
    const pks = [0, 1, 2].map(() => block(ag, "Datos en el aire", 'blue', [0.4, 0.28, 0.28]));
    const ng = asm('snoop', root, { title: "Un espía", sub: "captura una copia de cada paquete" });
    device(ng, 'laptop', sp, "Espía", { pal: 'dark', s: 1.6 });
    const cp = block(ng, "Copia capturada", 'red', [0.4, 0.28, 0.28]);
    const wg = asm('wpaset', root, { title: "Configuración de seguridad inalámbrica", sub: "en el enrutador o el punto de acceso" });
    const pn = panel(wg, [ox - 1.0, 4.4, -3.2], 6.4, 2.6, "Configuración del enrutador");
    // what a captured packet shows when it is encrypted: noise, fixed at build
    let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const NOISE = Array.from({ length: 10 }, () => Math.floor(rand() * 256).toString(16).padStart(2, '0')).join(' ');
    const tmp = V();
    let st = M.wpaAt(0);
    const mode = () => M.MODES[st.k];
    labels.push(live(() => pn.line(0, 0.5), () => esc(`modo de seguridad: ${mode()[0]}`), 'code'), mark("WPS: desactivado", pn.line(1, 0.5), 'code'),
      mark("SSID: único · contraseña: larga y compleja", pn.line(2, 0.5), 'code'),
      live(() => pn.line(3.5, 0.5), () => M.MODE_NOTE[st.k], mode()[1] ? "vec blue" : "vec red"),
      live(() => st.w > 0.35 ? sp.clone().add(V(-1.6, 2.0, 0)) : null, () => mode()[1] ? `captured: ${NOISE}` : esc(`${st.k ? 'cracked' : 'captured'}: ${M.PLAIN}`), mode()[1] ? 'val' : "val en rojo"),
      mark('eavesdropper', () => sp.clone().add(V(-0.9, -0.3, 1.6))));
    ups.push(s => {
      const t = M.T(s, 'wpa'); st = M.wpaAt(t);
      rg(t);
      const A = apPos.clone().setY(1.0), B = lp.clone().setY(1.0);
      pks.forEach((m, i) => { const f = M.frac(t / (M.RUN.wpa / 20) + i / 3); m.position.copy(arc(tmp, A, B, f, 1.2)); m.visible = st.fade > 0.01; });
      const g = Math.min(1, st.w / 0.35);
      cp.position.copy(arc(tmp, A.clone().lerp(B, 0.5).setY(2.2), sp.clone().setY(1.4), g, 0.4)); cp.visible = st.fade > 0.01;
      cp.material = shadeMat(mode()[1] ? 'dark' : 'red');
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
