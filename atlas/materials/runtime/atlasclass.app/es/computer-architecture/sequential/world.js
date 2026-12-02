// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Feedback is drawn
// as wires that loop from a gate's output back to an input; waveforms are step traces on a strip of graph paper with
// a cursor sweeping across; a register is a block of bit cells; a state machine is a ring of state discs.
// Color code: red is what the page is about (a 1 being held, the stored bit, the clock edge, the current state, the
// value written); blue the second quantity (the inverse Q̄, a value read out, the logic delay, the selected row's data).
// Every moving thing runs on its scene's loop (model.js RUN).
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { gate, wire, unit, mover, bitRow, elbow, bitsOf } from '../arch.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { loop: 0, sr: 40, dlatch: 80, dff: 120, regfile: 160, counter: 200, fsm: 240, timing: 280, sram: 320 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at: typeof at === 'function' ? at : () => at.clone() });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const pad = (g, p, name) => mover(g, box(0.55, 0.55, 0.4, 0.06), { pal: 'paper', tone: 'mid', name, pos: [p.x, p.y, p.z] });
const lightPad = (m, on, pal = 'red') => { m.material = shadeMat(on ? pal : 'paper'); };

// a step trace of values (0/1) from x0, dx per step, between y and y + h, as one wire; returns the wire
const trace = (g, vals, x0, y, dx, h, name, pal = 'ink') => {
  const pts = [V(x0, y + vals[0] * h, 0)];
  vals.forEach((v, i) => { if (i && v !== vals[i - 1]) pts.push(V(x0 + i * dx, y + vals[i - 1] * h, 0), V(x0 + i * dx, y + v * h, 0)); });
  pts.push(V(x0 + vals.length * dx, y + vals.at(-1) * h, 0));
  const w = wire(g, pts, { name, r: 0.05, off: pal }); w.set(0); return w;
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: two inverters in a ring ----------
  {
    const X = ST.loop;
    const g = asm('ring', root, { title: "Dos inversores en anillo", sub: "cada uno mantiene al otro en su lugar" });
    const top = gate(g, 'not', V(X, 1.6, 0), { s: 1.3, name: "Inversor 1" }), bot = gate(g, 'not', V(X, -1.6, 0), { s: 1.3, name: "Inversor 2" }); bot.g.rotation.z = Math.PI;
    const tOut = V(X + 1.15, 1.6, 0), tIn = V(X - 0.91, 1.6, 0), bOut = V(X - 1.15, -1.6, 0), bIn = V(X + 0.91, -1.6, 0);
    const wq = wire(g, [tOut, V(X + 3.4, 1.6, 0), V(X + 3.4, -1.6, 0), bIn], { name: 'Q' });
    const wqb = wire(g, [bOut, V(X - 3.4, -1.6, 0), V(X - 3.4, 1.6, 0), tIn], { name: "Q̄" });
    const pg = asm('write0', root, { title: "Una escritura", sub: "que fuerza el anillo hacia el otro lado" });
    const push = mover(pg, new THREE.ConeGeometry(0.3, 0.7, 16), { pal: 'red', name: "Una escritura que fuerza Q", rot: [0, 0, Math.PI / 2] });
    let st = M.loopAt(0);
    labels.push(live(() => V(X + 3.9, 0, 0), () => `Q = ${st.q}`, 'val'), live(() => V(X - 5.2, 0, 0), () => `Q̄ = ${1 - st.q}`, 'val'),
      mark("estable: se queda así sin ninguna entrada", V(X - 4.2, 4.0, 0), 'board'));
    ups.push(s => { st = M.loopAt(M.T(s, 'loop')); wq.set(st.q ? 'red' : 'dark'); wqb.set(st.q ? 'dark' : 'blue'); push.visible = st.push > 0.05; push.position.set(X + 5.0 - st.push * 1.0, 0, 0.3); });
  }

  // ---------- 3.1 the SR latch ----------
  {
    const X = ST.sr;
    const g = asm('srl', root, { title: "El latch SR", sub: "dos NOR, cada una alimentando a la otra" });
    const n1 = gate(g, 'nor', V(X, 1.6, 0), { s: 1.2, name: "NOR 1 (salida Q)" }), n2 = gate(g, 'nor', V(X, -1.6, 0), { s: 1.2, name: "NOR 2 (salida Q̄)" });
    const iR = pad(g, V(X - 4.4, 2.14, 0), "R (reset)"), iS = pad(g, V(X - 4.4, -2.14, 0), "S (set)");
    const wR = wire(g, elbow(V(X - 4.1, 2.14, 0), n1.in(0)), { name: 'R' }), wS = wire(g, elbow(V(X - 4.1, -2.14, 0), n2.in(1)), { name: 'S' });
    const q = n1.out(), qb = n2.out();
    const wQ = wire(g, [q, V(X + 2.4, q.y, 0), V(X + 2.4, 0.4, 0), V(X - 2.0, -0.2, 0), V(X - 2.0, n2.in(0).y, 0), n2.in(0)], { name: "Q, realimentada" });
    const wQb = wire(g, [qb, V(X + 2.9, qb.y, 0), V(X + 2.9, -0.4, 0), V(X - 2.4, 0.2, 0), V(X - 2.4, n1.in(1).y, 0), n1.in(1)], { name: "Q̄, realimentada" });
    const oQ = pad(g, V(X + 4.4, q.y, 0), 'Q'), oQb = pad(g, V(X + 4.4, qb.y, 0), 'Q̄');
    wire(g, [V(X + 2.4, q.y, 0), V(X + 4.1, q.y, 0)], { name: "Salida Q" }); wire(g, [V(X + 2.9, qb.y, 0), V(X + 4.1, qb.y, 0)], { name: "Salida Q̄" });
    let st = M.srAt(0);
    labels.push(mark('R', V(X - 5.2, 2.14, 0)), mark('S', V(X - 5.2, -2.14, 0)), mark('Q', V(X + 4.9, q.y, 0)), mark('Q̄', V(X + 4.9, qb.y, 0)),
      live(() => V(X - 4.4, 2.14, 0.3), () => String(st.r), 'val'), live(() => V(X - 4.4, -2.14, 0.3), () => String(st.s), 'val'),
      live(() => V(X + 4.4, q.y, 0.3), () => String(st.q), 'val'), live(() => V(X + 4.4, qb.y, 0.3), () => String(st.qb), 'val'),
      live(() => V(X - 1.2, 4.2, 0), () => `S = ${st.s}, R = ${st.r}: ${M.SR_SEQ[st.k][2]}`, 'board'));
    ups.push(s => {
      st = M.srAt(M.T(s, 'sr'));
      wR.set(st.r); wS.set(st.s); wQ.set(st.q ? 'red' : 'dark'); wQb.set(st.qb ? 'blue' : 'dark');
      lightPad(iR, st.r); lightPad(iS, st.s); lightPad(oQ, st.q); lightPad(oQb, st.qb, 'blue');
    });
  }

  // ---------- 3.2 and 3.3: waveforms ----------
  const waves = (key, ff) => {
    const X = ST[key], dx = 0.42, x0 = X - 6.7, h = 0.9;
    const sg = asm(ff ? 'ffsym' : 'latchsym', root, ff ? { title: "Un flip-flop D", sub: "copia D en el flanco de subida del reloj" } : { title: "Un latch D", sub: "sigue a D mientras el reloj vale 1" });
    unit(sg, V(X - 10.4, 0.6, 0), [2.4, 3.2], ff ? "Flip-flop D" : "Latch D");
    if (ff) part(sg, new THREE.ConeGeometry(0.3, 0.5, 3), { pal: 'ink', tone: 'mid', name: "La entrada de reloj activada por flanco", pos: [X - 11.4, -0.4, 0.32], rot: [0, 0, -Math.PI / 2] });
    const wg = asm(ff ? 'ffwave' : 'latchwave', root, { title: "Las formas de onda", sub: ff ? "Q cambia solo en los flancos de subida" : "Q sigue a D siempre que CLK vale 1" });
    const rowsY = { clk: 3.2, d: 1.2, q: -0.8, other: -2.8 };
    trace(wg, M.CLK, x0, rowsY.clk, dx, h, 'CLK');
    trace(wg, M.DIN, x0, rowsY.d, dx, h, 'D');
    const qw = trace(wg, ff ? M.QF : M.QL, x0, rowsY.q, dx, h, ff ? "Q (flip-flop)" : "Q (latch)"); qw.set('red');
    if (ff) trace(wg, M.QL, x0, rowsY.other, dx, h, "Q de un latch, para comparar", 'dark');
    // the clock's high half-periods (latch) or its rising edges (flip-flop), shaded
    for (let c = 0; c < M.STEPS / M.CYC; c++) {
      if (ff) { const e = M.EDGES[c]; part(wg, box(0.08, 7.4, 0.05, 0.01), { pal: 'red', tone: 'faint', name: "Flanco de subida", mat: shadeMat('red', { opacity: 0.4 }), pos: [x0 + e * dx, 0.2, -0.2] }); }
      else part(wg, box(M.CYC / 2 * dx, 7.4, 0.05, 0.01), { pal: 'red', tone: 'faint', name: "Reloj en alto: transparente", mat: shadeMat('red', { opacity: 0.12 }), pos: [x0 + (c * M.CYC + M.CYC * 0.75) * dx, 0.2, -0.2] });
    }
    const cur = rod(wg, { r: 0.04, pal: 'blue', name: "Ahora" });
    let i = 0;
    labels.push(mark('CLK', V(x0 - 1.4, rowsY.clk + 0.45, 0)), mark('D', V(x0 - 1.0, rowsY.d + 0.45, 0)), mark(ff ? 'Q' : 'Q', V(x0 - 1.0, rowsY.q + 0.45, 0), "vec red"),
      ...(ff ? [mark("Q del latch", V(x0 - 1.9, rowsY.other + 0.45, 0), 'tick')] : []),
      mark('D', V(X - 11.4, 1.6, 0.35), 'tick'), mark('CLK', V(X - 11.4, -0.4 + (ff ? 0.4 : 0), 0.35), 'tick'), mark('Q', V(X - 9.6, 1.6, 0.35), 'tick'),
      live(() => V(X - 10.6, -1.6, 0.35), () => `Q = ${(ff ? M.QF : M.QL)[i]}`, "val en rojo"));
    ups.push(s => { i = M.waveAt(M.T(s, key), key).i; setRod(cur, V(x0 + (i + 0.5) * dx, -3.6, 0.1), V(x0 + (i + 0.5) * dx, 4.6, 0.1)); });
  };
  waves('dlatch', false); waves('dff', true);

  // ---------- 3.4 the register file ----------
  {
    const X = ST.regfile, ry = r => 3.6 - r * 0.95;
    const g = asm('regs', root, { title: "El banco de registros", sub: `Aquí ${M.NREG} registros; RISC-V tiene 32` });
    const regs = Array.from({ length: M.NREG }, (_, r) => mover(g, box(3.2, 0.75, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `Registro x${r}`, pos: [X, ry(r), 0] }));
    const wg = asm('wport', root, { title: "El puerto de escritura", sub: "un decodificador elige el registro; el flanco del reloj lo escribe" });
    const wd = wire(wg, [V(X - 7, ry(M.WRITE.reg), 0), V(X - 1.6, ry(M.WRITE.reg), 0)], { name: "Dato de escritura" });
    const clk = pad(wg, V(X - 7.4, -4.4, 0), "Reloj");
    const rg = asm('rports', root, { title: "Dos puertos de lectura", sub: "dos registros leídos a la vez" });
    const rw = M.READ.map((r, k) => wire(rg, elbow(V(X + 1.6, ry(r), 0), V(X + 6.4, k ? 0.2 : 1.6, 0), X + 3.2 + k * 0.6), { name: `Puerto de lectura ${k + 1}` }));
    let st = M.regAt(0);
    const val = r => r === M.WRITE.reg && st.edge ? M.WRITE.value : M.REGS0[r];
    labels.push(...regs.map((m, r) => mark(`x${r}`, V(X - 2.4, ry(r), 0), 'tick')),
      ...regs.map((m, r) => live(() => V(X, ry(r), 0.25), () => r === M.WRITE.reg && st.edge ? `<span class="r">${val(r)}</span>` : String(val(r)), 'val')),
      mark(`escribir ${M.WRITE.value} en x${M.WRITE.reg}`, V(X - 7.6, ry(M.WRITE.reg) + 0.5, 0), 'tick'), mark('clock', V(X - 8.6, -4.4, 0)),
      ...M.READ.map((r, k) => live(() => V(X + 6.8, k ? 0.2 : 1.6, 0), () => `RD${k + 1} = x${r} = ${val(r)}`, 'val blue')));
    ups.push(s => {
      st = M.regAt(M.T(s, 'regfile'));
      regs.forEach((m, r) => { m.material = shadeMat(r === M.WRITE.reg ? (st.pulse > 0.05 ? 'red' : 'base') : M.READ.includes(r) ? 'base' : 'paper'); });
      wd.set(st.edge ? 'dark' : 'red'); lightPad(clk, st.pulse > 0.05); rw.forEach(w => w.set('blue'));
    });
  }

  // ---------- 3.5 the counter ----------
  {
    const X = ST.counter;
    const rg = asm('creg', root, { title: "El registro", sub: `${M.CB} flip-flops` });
    const row = bitRow(rg, M.CB, V(X - 2.6, 1.0, 0), { w: 1.0, h: 1.0, name: "Bit del contador" });
    part(rg, box(4.0, 1.8, 0.2, 0.08), { pal: 'board', tone: 'lo', name: "Registro", pos: [X - 2.6, 1.0, -0.4] });
    const ag = asm('inc', root, { title: "El sumador", sub: "suma 1" });
    unit(ag, V(X + 3.4, 1.0, 0), [2.0, 1.8], "Sumador: +1");
    const fw = wire(ag, [V(X - 0.6, 1.0, 0), V(X + 2.4, 1.0, 0)], { name: "Cuenta, hacia el sumador" });
    const bw = wire(ag, [V(X + 4.4, 1.0, 0), V(X + 5.6, 1.0, 0), V(X + 5.6, -1.6, 0), V(X - 5.4, -1.6, 0), V(X - 5.4, 1.0, 0), V(X - 4.6, 1.0, 0)], { name: "Cuenta + 1, de regreso al registro" });
    const cg = asm('cclk', root, { title: "El reloj", sub: "cada flanco de subida carga cuenta + 1" });
    const ck = pad(cg, V(X - 2.6, -3.2, 0), "Reloj");
    const cw = wire(cg, [V(X - 2.6, -2.9, 0), V(X - 2.6, 0.1, 0)], { name: "Reloj" });
    let st = M.counterAt(0);
    labels.push(...row.cells.map((m, i) => live(() => V(m.position.x, 1.0, m.position.z + 0.3), () => String(bitsOf(st.n, M.CB)[i]), 'val')),
      live(() => V(X - 3.0, 2.6, 0), () => `${st.n}`, "val en rojo"), live(() => V(X + 1.0, -1.1, 0), () => `next: ${st.next}`, 'val blue'), mark('clock', V(X - 3.8, -3.2, 0)));
    ups.push(s => { st = M.counterAt(M.T(s, 'counter')); row.set(bitsOf(st.n, M.CB), 'red'); fw.set('red'); bw.set('blue'); lightPad(ck, st.tick > 0.05); cw.set(st.tick > 0.05); });
  }

  // ---------- 3.6 the traffic light FSM ----------
  {
    const X = ST.fsm, R = 3.2, c = V(X - 3.6, 0.6, 0), sp = k => V(c.x + R * Math.cos(Math.PI * 3 / 4 - k * Math.PI / 2), c.y + R * Math.sin(Math.PI * 3 / 4 - k * Math.PI / 2), 0);
    const g = asm('states', root, { title: "El diagrama de estados", sub: "cuatro estados, dos flip-flops" });
    const discs = M.STATES.map((st, k) => { const m = mover(g, new THREE.CylinderGeometry(0.9, 0.9, 0.3, 40), { pal: 'paper', tone: 'mid', name: `Estado ${st[0]}`, rot: [Math.PI / 2, 0, 0] }); m.position.copy(sp(k)); return m; });
    const arcs = M.STATES.map((_, k) => { const a = sp(k), b = sp((k + 1) % 4), mid = a.clone().add(b).multiplyScalar(0.5), out = mid.clone().sub(c).setLength(1.1); const cv = new THREE.QuadraticBezierCurve3(a.clone().lerp(b, 0.22), mid.add(out), a.clone().lerp(b, 0.78)); return part(g, new THREE.TubeGeometry(cv, 24, 0.05, 6), { pal: 'dark', tone: 'mid', name: "Una transición" }); });
    [0, 2].forEach(k => { const p = sp(k).clone().sub(c).setLength(R + 1.2).add(c); const m = part(g, new THREE.TorusGeometry(0.45, 0.05, 6, 32), { pal: 'dark', tone: 'mid', name: k ? "Permanece mientras TB" : "Permanece mientras TA" }); m.position.copy(p); });
    const lg = asm('lights', root, { title: "Las dos luces", sub: "las salidas, solo a partir del estado (Moore)" });
    const lamps = [0, 1].map(j => { part(lg, box(1.2, 3.4, 0.5, 0.15), { pal: 'dark', tone: 'mid', name: `Luz ${'AB'[j]}`, pos: [X + 4.2 + j * 2.6, 0.8, 0] });
      return ['red', 'yellow', 'green'].map((col, i) => mover(lg, new THREE.CylinderGeometry(0.38, 0.38, 0.2, 24), { pal: 'paper', name: `Lámpara ${col}`, pos: [X + 4.2 + j * 2.6, 1.9 - i * 1.1, 0.3], rot: [Math.PI / 2, 0, 0] })); });
    let st = M.fsmAt(0);
    labels.push(...M.STATES.map((s, k) => mark(s[0], sp(k).add(V(-0.25, 0, 0.3)), 'val')),
      mark('TA', sp(0).clone().sub(c).setLength(R + 1.9).add(c).add(V(-0.3, 0, 0)), 'tick'), mark('TB', sp(2).clone().sub(c).setLength(R + 1.9).add(c).add(V(-0.2, 0, 0)), 'tick'),
      mark("no TA", sp(0).lerp(sp(1), 0.5).add(V(0.6, 0.8, 0)), 'tick'), mark("no TB", sp(2).lerp(sp(3), 0.5).add(V(-1.5, -0.8, 0)), 'tick'),
      mark('A', V(X + 4.0, 3.0, 0)), mark('B', V(X + 6.6, 3.0, 0)),
      live(() => V(X + 3.4, -1.9, 0), () => `TA = ${st.ta}, TB = ${st.tb}`, 'val'),
      live(() => V(X + 3.4, -2.7, 0), () => `A ${M.STATES[st.s][1]}, B ${M.STATES[st.s][2]}`, "val en rojo"));
    const COL = { red: 0, yellow: 1, green: 2 };
    ups.push(s => {
      st = M.fsmAt(M.T(s, 'fsm'));
      discs.forEach((m, k) => { m.material = shadeMat(k === st.s ? 'red' : 'paper'); m.position.z = k === st.s ? 0.25 : 0; });
      lamps.forEach((ls, j) => ls.forEach((m, i) => { m.material = shadeMat(i === COL[M.STATES[st.s][j + 1]] ? 'ink' : 'paper'); }));
    });
  }

  // ---------- 3.7 timing ----------
  {
    const X = ST.timing, sc = 12 / M.TC, x0 = X - 6;
    const g = asm('path', root, { title: "De registro a registro", sub: "lanzar, lógica, capturar" });
    unit(g, V(X - 7.2, 2.0, 0), [1.6, 2.4], "Registro 1 (lanza)"); unit(g, V(X + 7.2, 2.0, 0), [1.6, 2.4], "Registro 2 (captura)");
    unit(g, V(X, 2.0, 0), [8.0, 2.4], "Lógica combinacional", { pal: 'base' });
    wire(g, [V(X - 6.4, 2.0, 0), V(X - 4.0, 2.0, 0)], { name: "Datos que salen del registro 1" }).set('dark'); wire(g, [V(X + 4.0, 2.0, 0), V(X + 6.4, 2.0, 0)], { name: "Datos que entran al registro 2" }).set('dark');
    const tok = mover(g, box(0.5, 0.5, 0.5, 0.06), { pal: 'red', name: "Un valor nuevo" });
    const bg = asm('budget', root, { title: "El presupuesto de tiempo", sub: "Tc ≥ tpcq + tpd + tsetup" });
    const seg = (a, b, pal, nm) => part(bg, box(b * sc - 0.06, 0.8, 0.4, 0.04), { pal, tone: 'mid', name: nm, pos: [x0 + (a + b / 2) * sc, -1.6, 0] });
    seg(0, M.TM.pcq, 'red', `Del reloj a Q: ${M.TM.pcq} ps`); seg(M.TM.pcq, M.TM.pd, 'blue', `Lógica: ${M.TM.pd} ps`); seg(M.TM.pcq + M.TM.pd, M.TM.setup, 'dark', `Preparación: ${M.TM.setup} ps`);
    const cur = rod(bg, { r: 0.04, pal: 'ink', name: "Ahora" });
    let st = M.timingAt(0);
    labels.push(mark(`t<sub>pcq</sub> ${M.TM.pcq}`, V(x0 - 0.3, -2.5, 0), 'tick'), mark(`t<sub>pd</sub> ${M.TM.pd} ps`, V(x0 + (M.TM.pcq + M.TM.pd / 2) * sc - 0.8, -2.5, 0), 'tick'),
      mark(`t<sub>setup</sub> ${M.TM.setup}`, V(x0 + (M.TM.pcq + M.TM.pd) * sc - 0.2, -2.5, 0), 'tick'),
      mark(`T<sub>c</sub> ≥ ${M.TC} ps → como máximo ${M.FMAX.toFixed(2)} GHz`, V(X - 4, -3.6, 0), "val en rojo"),
      mark("flanco de reloj", V(X - 7.8, 3.8, 0), 'tick'), mark("siguiente flanco", V(X + 6.6, 3.8, 0), 'tick'));
    ups.push(s => {
      st = M.timingAt(M.T(s, 'timing'));
      const u = Math.min(1, Math.max(0, (st.u - 0.05) / 0.8));
      tok.position.set(X - 6.4 + 12.8 * u, 2.0, 0.6); tok.visible = st.u > 0.05 && st.u < 0.95;
      const x = x0 + 12 * u; setRod(cur, V(x, -2.1, 0.3), V(x, -1.1, 0.3));
    });
  }

  // ---------- 3.8 memory arrays ----------
  {
    const X = ST.sram, cx = j => X - 1.5 + j * 1.6, ry = i => 3.0 - i * 1.5;
    const g = asm('array', root, { title: "Un arreglo de memoria", sub: `${M.ROWS} filas (palabras) × ${M.COLS} columnas (bits)` });
    const cells = M.ARR.map((r, i) => r.map((b, j) => mover(g, box(1.1, 1.0, 0.4, 0.06), { pal: 'paper', tone: 'mid', name: `Celda de bit, fila ${i}, columna ${j}`, pos: [cx(j), ry(i), 0] })));
    const dg = asm('decoder', root, { title: "El decodificador de direcciones", sub: "activa una línea de palabra" });
    unit(dg, V(X - 5.0, 0.75, 0), [1.6, 6.0], "Decodificador");
    const wl = M.ARR.map((_, i) => wire(dg, [V(X - 4.2, ry(i) + 0.62, 0.25), V(cx(M.COLS - 1) + 0.6, ry(i) + 0.62, 0.25)], { name: `Línea de palabra ${i}`, r: 0.035 }));
    const bg = asm('bitlines', root, { title: "Líneas de bit y amplificadores de sentido", sub: "se leen los bits de la fila seleccionada" });
    const bl = M.ARR[0].map((_, j) => wire(bg, [V(cx(j) + 0.62, ry(0) + 0.6, 0.25), V(cx(j) + 0.62, -3.6, 0.25)], { name: `Línea de bit ${j}`, r: 0.035 }));
    const sa = M.ARR[0].map((_, j) => mover(bg, box(0.8, 0.6, 0.4, 0.06), { pal: 'paper', name: `Amplificador de sentido ${j}`, pos: [cx(j), -3.8, 0] }));
    let st = M.sramAt(0);
    labels.push(...M.ARR.flatMap((r, i) => r.map((b, j) => mark(String(b), V(cx(j), ry(i), 0.25), 'val'))),
      live(() => V(X - 6.2, 4.6, 0), () => `dirección ${st.k} (${st.k.toString(2).padStart(2, '0')})`, "val en rojo"),
      ...M.ARR[0].map((_, j) => live(() => V(cx(j), -3.8, 0.3), () => String(M.ARR[st.k][j]), 'val blue')));
    ups.push(s => {
      st = M.sramAt(M.T(s, 'sram'));
      cells.forEach((r, i) => r.forEach((m, j) => { m.material = shadeMat(i === st.k ? (M.ARR[i][j] ? 'red' : 'base') : 'paper'); }));
      wl.forEach((w, i) => w.set(i === st.k ? 'red' : 'dark')); bl.forEach((w, j) => w.set(M.ARR[st.k][j] ? 'blue' : 'dark'));
      sa.forEach((m, j) => { m.material = shadeMat(M.ARR[st.k][j] ? 'blue' : 'paper'); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
