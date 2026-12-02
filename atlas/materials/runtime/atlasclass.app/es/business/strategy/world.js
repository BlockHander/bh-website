// The figure for Management and strategy: one scene per idea along +x, the camera flying between them. One hypothetical
// business, Juniper Coffee, runs through it. Colour code: red what the page is about (the function, department, task,
// KPI or force of the moment; a missed target; the choice that wins), blue the second thing (feedback coming back, a
// target met, benefits on top of pay, the industry benchmark), dark a third (costs), paper and base the rest.
//   cycle    the four functions of management as stations round the business's resources; red the function at work
//   org      an organization chart standing up: chief executive, department managers, supervisors, staff; a directive
//            (red) runs down the lit department and a report (blue) back up
//   talk     a manager among the stakeholders: a message out (red), feedback back (blue)
//   skills   the business's floor and walls: the work done inside by employees with the competency, payroll and delivery
//            outsourced over the wall; red the task of the moment
//   pay      graph paper: weekly pay against output for hourly, salary, piece-rate (red) and commission (blue) pay
//   benefits a manager's total compensation as a stack (salary paper, benefits blue), beside the cost of replacing a
//            manager (red) and of keeping one (dark)
//   dash     a KPI dashboard on paper: one gauge per kind of goal, blue if the target is met, red if missed
//   fin      graph paper: two years as stacks of COGS (dark), operating expenses (paper) and operating profit (red),
//            and each year's cash flow (blue)
//   cust     a customer's acquisition cost (red) against their lifetime value (blue); fifty deliveries, the late ones red
//   bench    graph paper: four KPIs against last year (ink tick) and the industry (blue tick); red where below the industry
//   strat    a goal (red flag) on its strategy (blue) on four tactics; data running back up to steer the strategy
//   paced    five stations, P A C E D, and the decision moving through them; the alternatives fork at A
//   roi      graph paper: each alternative's cost (dark) and added profit (blue), and its ROI (red)
//   matrix   a weighted decision matrix: scores as blocks, the weights (red) shifting, the totals and the winner (red)
//   forces   Porter's five forces round a market of cafés: four arrows in and a ring of rivalry, red the force of the turn;
//            the paper block in the middle the profit left to be made
//   swot     a two-by-two board: strengths, weaknesses, opportunities, threats; red the factor being sorted; action
//            plates for what to do with each
// Every loop closes on M.RUN (24 s): turns divide it, sweeps go out and back.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod } from '../kit.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { cycle: 0, org: 50, talk: 100, skills: 145, pay: 190, benefits: 235, dash: 280, fin: 325, cust: 370, bench: 415, strat: 460, paced: 505, roi: 550, matrix: 595, forces: 645, swot: 700 };
const { smooth } = M;
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const cap = s => s[0].toUpperCase() + s.slice(1);
const env = u => smooth(0, 0.15, u) * (1 - smooth(0.85, 1, u));   // a turn's rise and fall, so the next turn starts from rest
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const unitBox = box(1, 1, 1, 0.06);
// a box moved and sized every frame (bars, stacks, gauges)
function block(parent, pal, name, { tone = 'mid' } = {}) { const m = part(parent, unitBox, { pal, tone, name }); m.userData.home = null; return m; }
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
const floor = (parent, x, y, w, d, name = "Piso", z = 0) => part(parent, box(w, 0.08, d, 0.02), { pal: 'board', tone: 'faint', name, pos: [x, y - 0.04, z] });
// a person, as a game piece: a body and a head
function pawn(parent, { pal = 'paper', name = "Persona", s = 1, tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  part(g, cyl(0.09 * s, 0.26 * s, 20, 0.05 * s), { pal, tone, name, pos: [0, 0.13 * s, 0] });
  part(g, new THREE.SphereGeometry(0.07 * s, 16, 12), { pal, tone, name, pos: [0, 0.33 * s, 0] });
  return g;
}
const tint = (g, pal) => g.traverse(o => { if (o.isMesh) o.material = shadeMat(pal); });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- cover, 4.1: the four functions of management round the business's resources ----------
  {
    const X = ST.cycle, R = 6.2, n = M.FUNCS.length, ang = i => Math.PI / 2 + TAU * i / n;   // planning at the back, going round
    const at = i => V(X + R * Math.cos(ang(i)), 0, -R * Math.sin(ang(i)) * 0.8);
    const fn = asm('functions', root, { title: "Las funciones de la administración", sub: "planear, organizar, dirigir, evaluar" });
    floor(fn, X, 0, 18, 13, "Piso");
    const ring = part(fn, new THREE.TorusGeometry(1, 0.05, 10, 96).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "El ciclo", pos: [X, 0.1, 0] });
    ring.scale.set(R, 1, R * 0.8);
    const st = M.FUNCS.map((f, i) => { const m = part(fn, box(2.6, 0.5, 2.0, 0.06), { pal: 'paper', name: cap(f.k), pos: [at(i).x, 0.25, at(i).z] }); m.userData.home = null; return m; });
    const rs = asm('resources', root, { title: "Los recursos del negocio", sub: "humanos, financieros y físicos" });
    part(rs, cyl(2.4, 0.4, 48), { pal: 'base', name: "La empresa", pos: [X, 0.2, 0] });
    for (let i = 0; i < 5; i++) pawn(rs, { pal: 'paper', name: "Recursos humanos: empleados", s: 3 }).position.set(X - 1.3 + 0.35 * (i % 3), 0.4, -0.5 + 0.55 * Math.floor(i / 3));
    for (let i = 0; i < 6; i++) part(rs, cyl(0.42, 0.12, 28), { pal: 'blue', name: "Recursos financieros: dinero", pos: [X + 1.1, 0.46 + 0.13 * i, -0.4] });
    part(rs, box(0.9, 0.9, 0.9, 0.05), { pal: 'dark', name: "Recursos físicos: la tostadora y los cafés", pos: [X + 0.4, 0.85, 0.9] });
    const cy = asm('work', root, { title: "La administración en acción", sub: "recorriendo el ciclo: planear, organizar, dirigir, evaluar y volver a planear" });
    const tok = part(cy, new THREE.SphereGeometry(0.34, 20, 14), { pal: 'red', tone: 'hi', name: "El trabajo de la administración, en ciclo" }); tok.userData.home = null;
    let t = M.funcNow(0);
    labels.push(...M.FUNCS.map((f, i) => mark(`<b>${f.k}</b>`, () => at(i).add(V(0, st[i].position.y + 0.9, 0.2)))),
      mark('human', () => V(X - 1.0, 1.7, -0.3), 'tick'), mark('financial', () => V(X + 1.1, 1.6, -0.4), 'tick'), mark('physical', () => V(X + 0.4, 1.6, 1.0), 'tick'),
      live(() => V(X - 8.5, 0, 6.8), () => `<b>${cap(M.FUNCS[t.k].k)}</b>: ${M.FUNCS[t.k].what}`, 'board'));
    ups.push(s => {
      const c = M.clk(s); t = M.funcNow(c);
      const g = M.runU(c) * n, a = ang(Math.floor(g)) + (TAU / n) * smooth(0.55, 1, g - Math.floor(g));
      tok.position.set(X + R * Math.cos(a), 0.55, -R * Math.sin(a) * 0.8);
      st.forEach((m, i) => { const on = i === t.k; m.material = shadeMat(on ? 'red' : 'paper'); m.position.y = 0.25 + (on ? 0.4 * env(t.u) : 0); });
    });
  }

  // ---------- 4.1 managers at every level: an organization chart ----------
  {
    const X = ST.org, D = M.ORG.depts, dx = i => X - 7.5 + i * 5;
    const ceo = asm('ceo', root, { title: "El director ejecutivo", sub: "el nivel más alto: fija el rumbo de todo el negocio" });
    part(ceo, box(3.2, 1.0, 0.6, 0.06), { pal: 'paper', name: "Director ejecutivo", pos: [X, 7.2, 0] });
    const mi = asm('mission', root, { title: "Visión y misión", sub: `“${M.ORG.mission}”` });
    part(mi, box(9, 0.5, 0.4, 0.04), { pal: 'blue', name: "Misión", pos: [X, 8.6, -0.2] });
    const hd = asm('heads', root, { title: "Gerentes de departamento", sub: "cada uno dirige un departamento especializado" });
    const heads = D.map((d, i) => { const m = part(hd, box(3.4, 0.9, 0.6, 0.06), { pal: 'paper', name: `${d.k}: ${d.head}`, pos: [dx(i), 4.6, 0] }); m.userData.home = null; return m; });
    const sp = asm('supervisors', root, { title: "Supervisores y personal", sub: "la primera línea: dirigen el trabajo diario" });
    const sups = D.map((d, i) => d.sup.map((s, j) => { const x = dx(i) + (d.sup.length > 1 ? (j - 0.5) * 2.3 : 0); part(sp, box(1.7, 0.7, 0.5, 0.05), { pal: 'base', name: cap(s), pos: [x, 2.2, 0] }); for (let k = 0; k < 2; k++) pawn(sp, { pal: 'paper', name: "Empleado", s: 2.4 }).position.set(x - 0.4 + 0.8 * k, 0, 0.6); return x; }));
    const lk = asm('links', root, { title: "Líneas de mando", sub: "quién reporta a quién" });
    D.forEach((d, i) => { setRod(rod(lk, { r: 0.03, pal: 'dark', tone: 'lo', name: "Reporta a" }), V(X, 6.7, 0), V(dx(i), 5.05, 0)); sups[i].forEach(x => setRod(rod(lk, { r: 0.03, pal: 'dark', tone: 'lo', name: "Reporta a" }), V(dx(i), 4.15, 0), V(x, 2.55, 0))); });
    const fl = asm('flow', root, { title: "Instrucciones y retroalimentación", sub: "una instrucción baja por la línea (rojo), un informe vuelve a subir (azul)" });
    const down = dot(fl, { r: 0.24, pal: 'red', name: "Una instrucción" }), up = dot(fl, { r: 0.24, pal: 'blue', name: "Un reporte" }); down.userData.home = up.userData.home = null;
    let t = M.deptNow(0);
    labels.push(mark("<b>director ejecutivo</b>", () => V(X, 7.2, 0.5)), mark(`misión: “${M.ORG.mission}”`, () => V(X, 9.4, 0.3), 'vec blue'),
      ...D.map((d, i) => mark(`<b>${d.k}</b>`, () => V(dx(i), 4.6, 0.5))),
      ...D.flatMap((d, i) => d.sup.map((s, j) => mark(s, () => V(sups[i][j], j ? 1.25 : 3.0, 0.45), 'tick'))),
      mark('executive', () => V(X - 10.6, 7.2, 0), 'axis'), mark('middle', () => V(X - 10.6, 4.6, 0), 'axis'), mark("primera línea", () => V(X - 10.6, 2.2, 0), 'axis'));
    ups.push(s => {
      const c = M.clk(s); t = M.deptNow(c); const u = t.u;
      heads.forEach((m, i) => { m.material = shadeMat(i === t.k ? 'red' : 'paper'); });
      const x = dx(t.k), a = smooth(0.05, 0.45, u), b = smooth(0.5, 0.9, u), sx = sups[t.k][0];
      const pd = a < 0.5 ? V(X, 7.2, 0.4).lerp(V(x, 4.6, 0.4), a * 2) : V(x, 4.6, 0.4).lerp(V(sx, 2.2, 0.4), a * 2 - 1);
      down.position.copy(pd); sc(down, a > 0.01 && a < 0.99 ? 1 : 0.001);
      const pu = b < 0.5 ? V(sx, 2.2, 0.4).lerp(V(x, 4.6, 0.4), b * 2) : V(x, 4.6, 0.4).lerp(V(X, 7.2, 0.4), b * 2 - 1);
      up.position.copy(pu); sc(up, b > 0.01 && b < 0.99 ? 1 : 0.001);
    });
  }

  // ---------- 4.1 leadership and communication: a manager among the stakeholders ----------
  {
    const X = ST.talk, n = M.STAKE.length, R = 5.2, at = i => V(X + R * Math.cos(Math.PI / 2 + TAU * i / n), 0, -R * 0.8 * Math.sin(Math.PI / 2 + TAU * i / n));
    floor(root, X, 0, 14, 11);
    const mg = asm('manager', root, { title: "Un líder", sub: "comunicándose con todas las partes interesadas" });
    pawn(mg, { pal: 'red', name: "El gerente", s: 6 }).position.set(X, 0, 0);
    const sk = asm('stakeholders', root, { title: "Partes interesadas", sub: M.STAKE.join(', ') });
    const ps = M.STAKE.map((k, i) => { const g = new THREE.Group(); sk.add(g); part(g, cyl(0.7, 0.3, 32), { pal: 'base', name: cap(k), pos: [0, 0.15, 0] }); pawn(g, { pal: 'paper', name: cap(k), s: 4 }).position.y = 0.3; g.position.copy(at(i)); return g; });
    const ms = asm('messages', root, { title: "Mensajes y retroalimentación", sub: "decirlo con claridad; escuchar; responder" });
    const out = dot(ms, { r: 0.2, pal: 'red', name: "Un mensaje" }), back = dot(ms, { r: 0.2, pal: 'blue', name: "Retroalimentación" }); out.userData.home = back.userData.home = null;
    let t = M.stakeNow(0);
    labels.push(...M.STAKE.map((k, i) => mark(k, () => at(i).add(V(0, 2.4 + ps[i].position.y, 0)))), mark("<b>gerente</b>", () => V(X, 2.6, 0)));
    ups.push(s => {
      t = M.stakeNow(M.clk(s)); const a = smooth(0.08, 0.42, t.u), b = smooth(0.55, 0.9, t.u), p = at(t.k);
      ps.forEach((g, i) => { g.position.y = i === t.k ? 0.35 * env(t.u) : 0; });
      out.position.copy(V(X, 1.5, 0).lerp(p.clone().setY(1.2), a)).add(V(0, Math.sin(Math.PI * a) * 0.8, 0)); sc(out, a > 0.01 && a < 0.99 ? 1 : 0.001);
      back.position.copy(p.clone().setY(1.2).lerp(V(X, 1.5, 0), b)).add(V(0, Math.sin(Math.PI * b) * 0.8, 0)); sc(back, b > 0.01 && b < 0.99 ? 1 : 0.001);
    });
  }

  // ---------- 4.1 core competencies: the work inside the walls, two tasks outsourced over them ----------
  {
    const X = ST.skills, ins = M.TASKS.filter(t => !t.out), outs = M.TASKS.filter(t => t.out);
    const pos = M.TASKS.map(t => t.out ? V(X + 8.2, 0, -2 + 3.6 * outs.indexOf(t)) : V(X - 5.5 + 2.6 * ins.indexOf(t), 0, ins.indexOf(t) % 2 ? 1.4 : -1.4));
    const fm = asm('firm', root, { title: "La empresa", sub: "sus competencias centrales son el trabajo que mejor hace por sí misma" });
    floor(fm, X - 0.3, 0, 14.4, 7, "El piso del negocio");
    part(fm, box(14.4, 0.8, 0.2, 0.03), { pal: 'base', name: "Pared", pos: [X - 0.3, 0.4, -3.5] });
    part(fm, box(14.4, 0.8, 0.2, 0.03), { pal: 'base', name: "Pared", pos: [X - 0.3, 0.4, 3.5] });
    part(fm, box(0.2, 0.8, 7.2, 0.03), { pal: 'base', name: "Pared", pos: [X - 7.5, 0.4, 0] });
    part(fm, box(0.2, 0.8, 7.2, 0.03), { pal: 'base', name: "Pared", pos: [X + 6.9, 0.4, 0] });
    const tk = asm('tasks', root, { title: "El trabajo del negocio", sub: "cada tarea requiere empleados con la competencia para ella" });
    const st = M.TASKS.map((t, i) => { const m = part(tk, box(1.6, 0.6, 1.4, 0.05), { pal: t.out ? 'base' : 'paper', name: cap(t.k), pos: [pos[i].x, 0.3, pos[i].z] }); m.userData.home = null; return m; });
    const em = asm('staff', root, { title: "Empleados", sub: "contratados o capacitados en la competencia" });
    M.TASKS.forEach((t, i) => pawn(t.out ? tk : em, { pal: t.out ? 'dark' : 'paper', name: cap(t.who), s: 3 }).position.set(pos[i].x + 0.5, 0.6, pos[i].z));
    const ou = asm('outsourced', root, { title: "Trabajo subcontratado", sub: "fuera de las competencias centrales: lo hacen otras empresas" });
    part(ou, box(4.2, 0.08, 7, 0.02), { pal: 'board', tone: 'faint', name: "Otras empresas", pos: [X + 8.2, -0.04, -0.2] });
    let t = M.taskNow(0);
    labels.push(...M.TASKS.map((x, i) => mark(x.k, () => V(pos[i].x, 1.9 + st[i].position.y, pos[i].z))),
      mark("el negocio", () => V(X - 6.4, 1.1, -3.6), 'board'), mark('outsourced', () => V(X + 7.2, 1.1, -3.6), 'board'),
      live(() => V(X - 6.8, 0, 5.2), () => `<b>${cap(M.TASKS[t.k].k)}</b>: ${M.TASKS[t.k].who}; ${M.TASKS[t.k].comp}`, 'board'));
    ups.push(s => {
      t = M.taskNow(M.clk(s));
      st.forEach((m, i) => { const on = i === t.k; m.material = shadeMat(on ? 'red' : M.TASKS[i].out ? 'base' : 'paper'); m.position.y = 0.3 + (on ? 0.35 * env(t.u) : 0); });
    });
  }

  // ---------- 4.1 pay: weekly pay against output ----------
  {
    const X = ST.pay, B = graphBoard(root, { at: [X - 9, -3.5, 0], x: [0, M.PAY.qmax], y: [0, 1400], unit: [0.15, 0.0055], grid: [10, 100], ticks: [20, 200] });
    const lines = asm('paylines', root, { title: "Cuatro formas de pagar", sub: "el pago por hora y el salario no cambian con la producción; el pago por pieza y la comisión sí" });
    curve(B, lines, () => M.payHourly(), 0, M.PAY.qmax, { pal: 'ink', name: `Por hora: $${M.PAY.wage} × ${M.PAY.hours} horas` });
    curve(B, lines, () => M.paySalary(), 0, M.PAY.qmax, { pal: 'dark', name: `Salario: ${M.usd(M.PAY.salary)} al año` });
    curve(B, lines, M.payComm, 0, M.PAY.qmax, { pal: 'blue', name: `Comisión: $${M.PAY.base} + $${M.PAY.comm} por unidad` });
    const pr = asm('piece', root, { title: "Pago por pieza", sub: `$${M.PAY.piece} por cada unidad producida` });
    curve(B, pr, M.payPiece, 0, M.PAY.qmax, { pal: 'red', name: `Pago por pieza: $${M.PAY.piece} por unidad` });
    const cu = asm('week', root, { title: "La producción de esta semana", sub: "pasando de una semana lenta a una muy activa" });
    const bar = rod(cu, { r: 0.025, pal: 'ink', tone: 'mid', name: "Producción de esta semana" });
    const ds = [M.payHourly, M.paySalary, M.payComm, M.payPiece].map((f, i) => { const d = dot(cu, { r: 0.16, pal: ['ink', 'dark', 'blue', 'red'][i], name: "Pago de esta semana" }); d.userData.home = null; return [d, f]; });
    let q = 60;
    labels.push(...B.tickLabels({ xName: "unidades producidas o vendidas por semana", yName: "pago semanal ($)" }),
      mark('hourly', () => B.P(14, M.payHourly() - 70, 0.1), "vec grey"), mark('salary', () => B.P(14, M.paySalary() + 60, 0.1), "vec grey"),
      mark('commission', () => B.P(112, M.payComm(112) - 90, 0.1), 'vec blue'), mark("pago por pieza", () => B.P(104, M.payPiece(104) + 70, 0.1), "vec red"),
      live(() => B.P(q, 1330, 0.2), () => `${Math.round(q)} units`, 'tick'));
    ups.push(s => {
      q = M.payQ(M.clk(s));
      setRod(bar, B.P(q, 0, 0.06), B.P(q, 1300, 0.06));
      for (const [d, f] of ds) d.position.copy(B.P(q, f(q), 0.12));
    });
  }

  // ---------- 4.1 benefits and retention: total compensation; replacing a manager against keeping one ----------
  {
    const X = ST.benefits, k = 1e-4;   // world units per dollar: $10,000 is a unit high
    floor(root, X, 0, 16, 6);
    const pay = asm('comp', root, { title: "Compensación total", sub: `un gerente de tienda: ${M.usd(M.COMP_TOTAL)} al año, ${M.usd(M.BENEFITS)} de eso en prestaciones` });
    let y0 = 0;
    const layers = M.COMP.map((c, i) => { const b = block(pay, i ? 'blue' : 'paper', `${cap(c.k)}: ${M.usd(c.v)}`, { tone: i ? 'hi' : 'mid' }); const lo = y0; y0 += c.v * k; return { b, lo, hi: y0 }; });
    const rp = asm('replace', root, { title: "Reemplazar a un gerente", sub: `${M.usd(M.REPLACE_TOTAL)}: reclutamiento, capacitación, producción perdida` });
    const kp = asm('keep', root, { title: "Conservar a un gerente", sub: `${M.usd(M.KEEP_TOTAL)}: un aumento y un bono` });
    const rb = block(rp, 'red', "Costo de reemplazar"), kb = block(kp, 'dark', "Costo de conservar");
    let n = 0;
    // the benefit layers are thin, so their names stand in a column beside the stack, each shown once its layer is in
    labels.push(mark(`salary ${M.usd(M.COMP[0].v)}`, () => V(X - 5, 2.5, 1.3)),
      ...layers.slice(1).map((L, j) => ({ cls: 'vec blue', html: `${M.COMP[j + 1].k} ${M.usd(M.COMP[j + 1].v)}`, at: () => (j + 1 < n ? V(X - 1.2, M.COMP[0].v * k - 1.2 + 0.62 * j, 0) : null) })),
      mark(`total ${M.usd(M.COMP_TOTAL)}`, () => V(X - 6, M.COMP_TOTAL * k + 0.5, 0), 'board'),
      mark(`replace: ${M.usd(M.REPLACE_TOTAL)}`, () => V(X + 3, M.REPLACE_TOTAL * k + 0.5, 0), "vec red"), mark(`keep: ${M.usd(M.KEEP_TOTAL)}`, () => V(X + 6.2, M.KEEP_TOTAL * k + 0.5, 0), "vec grey"));
    ups.push(s => {
      const u = M.runU(M.clk(s)), out = smooth(0.9, 0.99, u);
      n = 1 + Math.floor(clampN(u / 0.6) * (M.COMP.length - 1) + 1e-6);
      layers.forEach((L, i) => { const g = i === 0 ? 1 : smooth(0, 1, (u / 0.6) * (M.COMP.length - 1) - (i - 1)) * (1 - out), drop = (1 - g) * 2.5; place(L.b, X - 6, X - 4, L.lo + drop, L.hi + drop, -1, 1); L.b.visible = g > 0.01; });
      const r = smooth(0.62, 0.8, u) * (1 - out);
      place(rb, X + 2, X + 4, 0, Math.max(M.REPLACE_TOTAL * k * r, 1e-3), -1, 1); place(kb, X + 5.2, X + 7.2, 0, Math.max(M.KEEP_TOTAL * k * r, 1e-3), -1, 1);
      rb.visible = kb.visible = r > 0.01;
    });
  }
  function clampN(v) { return Math.min(Math.max(v, 0), 1); }

  // ---------- 4.2 the KPI dashboard: four gauges, one per kind of goal ----------
  {
    const X = ST.dash, L = 7.2, gx = i => X - 7.8 + (i % 2) * 9.4, gy = i => 4.4 - Math.floor(i / 2) * 3.6;
    const bd = asm('dashboard', root, { title: "Un tablero de KPI", sub: "un indicador clave de desempeño para cada tipo de meta" });
    part(bd, box(19.6, 8.6, 0.2, 0.04), { pal: 'board', tone: 'faint', name: "Tablero", pos: [X, 2.6, -0.3] });
    const gs = M.DASH.map((d, i) => {
      const g = asm(`g-${d.k}`, root, { title: `Meta de ${cap(d.k)}`, sub: `${d.kpi}: ${d.fmt(d.v)} frente a un objetivo de ${d.fmt(d.target)}` });
      part(g, box(L, 0.5, 0.3, 0.04), { pal: 'base', name: "Medidor", pos: [gx(i) + L / 2, gy(i), 0] });
      part(g, box(0.08, 0.95, 0.42, 0.01), { pal: 'ink', tone: 'hi', name: `Objetivo: ${d.fmt(d.target)}`, pos: [gx(i) + L * d.target / d.max, gy(i), 0.05] });
      return block(g, M.met(d) ? 'blue' : 'red', `${cap(d.kpi)}: ${d.fmt(d.v)}`, { tone: 'hi' });
    });
    let t = M.dashNow(0);
    labels.push(...M.DASH.map((d, i) => mark(`<b>${d.k}</b> · ${d.kpi}`, () => V(gx(i) + 1.4, gy(i) + 1.0, 0.2))),
      ...M.DASH.map((d, i) => mark(`target ${d.fmt(d.target)}`, () => V(gx(i) + L * d.target / d.max, gy(i) - 0.85, 0.2), 'tick')),
      ...M.DASH.map((d, i) => mark(d.fmt(d.v), () => V(gx(i) + L - 0.2, gy(i) + 1.0, 0.2), M.met(d) ? 'vec blue' : "vec red")));
    ups.push(s => {
      const c = M.clk(s); t = M.dashNow(c);
      // the gauge of the turn empties and fills again, standing a little proud while it does
      M.DASH.forEach((d, i) => { const on = i === t.k, f = on ? 0.15 + 0.85 * smooth(0.05, 0.5, t.u) : 1; place(gs[i], gx(i), gx(i) + L * d.v / d.max * f, gy(i) - 0.3, gy(i) + 0.3, -0.05, 0.25 + (on ? 0.15 * env(t.u) : 0)); });
    });
  }

  // ---------- 4.2 financial KPIs: two years as stacks; each year's cash flow ----------
  {
    const X = ST.fin, B = graphBoard(root, { at: [X - 7, -3.2, 0], x: [0, 4], y: [-0.4, 2.6], unit: [3.2, 3.0], grid: [0, 0.2], ticks: [1, 0.4], axes: true });
    const st = asm('stacks', root, { title: "Ingresos, desglosados", sub: "COGS (oscuro) + gastos operativos (papel) + utilidad operativa (rojo) = ingresos" });
    const op = asm('opprofit', root, { title: "Utilidad operativa", sub: M.FIN.map(y => `${y.yr}: ${M.usd(y.op)} (${M.pc(y.opm)})`).join('; ') });
    const cf = asm('cash', root, { title: "Flujo de efectivo", sub: `el de este año es negativo: ${M.usd(M.ROASTER)} pagó una segunda tostadora` });
    const bars = M.FIN.map((y, i) => ({ cogs: block(st, 'dark', `COGS: ${M.usd(y.cogs)}`), opex: block(st, 'paper', `Gastos operativos: ${M.usd(y.opex)}`), op: block(op, 'red', `Utilidad operativa: ${M.usd(y.op)}`, { tone: 'hi' }), cash: block(cf, 'blue', `Flujo de efectivo: ${y.cash < 0 ? '−' : ''}${M.usd(Math.abs(y.cash))}`) }));
    const m = v => v / 1e6;
    labels.push(...B.tickLabels({ xName: '', yName: "$ millones", skipY: [], xTicks: false }),
      ...M.FIN.map((y, i) => mark(`<b>${y.yr}</b>`, () => B.P(0.6 + 2 * i, -0.4, 0.2).add(V(0, -0.45, 0)))),
      ...M.FIN.map((y, i) => mark(`ingresos ${M.usd(y.rev)}<br>margen bruto ${M.pc(y.gpm)} · margen operativo ${M.pc(y.opm)}`, () => B.P(0.6 + 2 * i, m(y.rev) + 0.22, 0.2))),
      ...M.FIN.map((y, i) => mark(`cash ${y.cash < 0 ? '−' : '+'}${M.usd(Math.abs(y.cash))}`, () => B.P(1.6 + 2 * i, m(Math.max(y.cash, 0)) + 0.12, 0.2), 'vec blue')));
    ups.push(s => {
      const u = M.runU(M.clk(s)), out = 1 - smooth(0.9, 0.99, u);
      M.FIN.forEach((y, i) => {
        const g = [0, 1, 2, 3].map(k => smooth(0.05 + 0.1 * k + 0.4 * i, 0.15 + 0.1 * k + 0.4 * i, u) * out), x0 = B.P(0.15 + 2 * i, 0).x, x1 = B.P(1.05 + 2 * i, 0).x, Y = v => B.P(0, m(v)).y;
        place(bars[i].cogs, x0, x1, Y(0), Y(y.cogs * g[0]), 0.02, 0.6);
        place(bars[i].opex, x0, x1, Y(y.cogs), Y(y.cogs + y.opex * g[1]), 0.02, 0.6);
        place(bars[i].op, x0, x1, Y(y.cogs + y.opex), Y(y.cogs + y.opex + y.op * g[2]), 0.02, 0.6);
        const c0 = Y(0), c1 = Y(y.cash * g[3]); place(bars[i].cash, B.P(1.25 + 2 * i, 0).x, B.P(1.6 + 2 * i, 0).x, Math.min(c0, c1), Math.max(c0, c1), 0.02, 0.4);
        bars[i].cogs.visible = g[0] > 0.01; bars[i].opex.visible = g[1] > 0.01; bars[i].op.visible = g[2] > 0.01; bars[i].cash.visible = g[3] > 0.01;
      });
    });
  }

  // ---------- 4.2 customer and operations KPIs: acquisition cost against lifetime value; fifty deliveries ----------
  {
    const X = ST.cust, k = 0.01;   // world units per dollar of a customer's value
    floor(root, X, 0, 18, 7);
    const ac = asm('cac', root, { title: "Costo de adquisición de clientes", sub: `${M.usd(M.CUST.spend)} de mercadotecnia ÷ ${M.CUST.newCust.toLocaleString('en-US')} clientes nuevos = ${M.usd(M.CAC)}` });
    const lv = asm('clv', root, { title: "Valor de vida del cliente", sub: `$${M.CUST.order} por pedido × ${M.CUST.visits} al año × ${M.CUST.years} años = ${M.usd(M.CLV)}` });
    const cac = block(ac, 'red', `Costo de adquisición: ${M.usd(M.CAC)}`, { tone: 'hi' });
    const yrs = Array.from({ length: M.CUST.years }, (_, i) => block(lv, 'blue', `Año ${i + 1}: ${M.usd(M.CLV / M.CUST.years)}`));
    const dv = asm('deliveries', root, { title: "Entregas a tiempo", sub: `${M.OPS.onTime.toLocaleString('en-US')} de ${M.OPS.deliveries.toLocaleString('en-US')}: ${M.pc(M.ON_TIME)}` });
    const late = new Set(Array.from({ length: M.LATE }, (_, i) => (i * 17 + 11) % M.GRID));   // scattered through the grid
    const bx = Array.from({ length: M.GRID }, (_, i) => { const m = part(dv, box(0.5, 0.4, 0.5, 0.04), { pal: late.has(i) ? 'red' : 'paper', name: late.has(i) ? "Una entrega tardía" : "Una entrega a tiempo", pos: [X + 1 + (i % 10) * 0.7, 0.2, -1.6 + Math.floor(i / 10) * 0.8] }); m.userData.home = null; return m; });
    let yr = 0;
    labels.push(mark(`CAC ${M.usd(M.CAC)}`, () => V(X - 7, 1.0, 0), "vec red"), live(() => V(X - 4.4, Math.max(yr, 0) * M.CLV / M.CUST.years * k + 0.5, 0), () => `CLV hasta ahora ${M.usd(M.CLV / M.CUST.years * Math.min(Math.ceil(yr - 1e-6), M.CUST.years))}`, 'vec blue'),
      mark(`${M.LATE} de ${M.GRID} tarde: ${M.pc(1 - M.ON_TIME)}`, () => V(X + 4, 0.2, 2.6), 'board'));
    ups.push(s => {
      const u = M.runU(M.clk(s)), out = 1 - smooth(0.9, 0.99, u); yr = 3 * smooth(0.05, 0.7, u) * out;
      place(cac, X - 7.6, X - 6.4, 0, M.CAC * k, -0.6, 0.6);
      yrs.forEach((b, i) => { const g = clampN(yr - i), h = M.CLV / M.CUST.years * k; place(b, X - 5, X - 3.8, i * h, i * h + h * Math.max(g, 0.001), -0.6, 0.6); b.visible = g > 0.01; });
      bx.forEach((m, i) => { const g = smooth(0, 1, u * 60 - i * 0.8) * out; sc(m, g); m.position.y = 0.2 * g; });
    });
  }

  // ---------- 4.2 benchmarks: four KPIs against last year and the industry ----------
  {
    const X = ST.bench, B = graphBoard(root, { at: [X - 8, -3, 0], x: [0, 8], y: [0, 1], unit: [2.0, 6.0], grid: [0, 0.1], ticks: [2, 0.2], axes: true });
    const fr = b => v => v / (b.max || 1);
    const kb = asm('kpis', root, { title: "Los KPI de este año", sub: "en rojo donde son peores que el punto de referencia de la industria" });
    const bars = M.BENCH.map(b => block(kb, M.beats(b, b.ind) ? 'paper' : 'red', `${cap(b.k)}: ${b.fmt(b.v)}`, { tone: 'hi' }));
    const ib = asm('internal', root, { title: "Punto de referencia interno", sub: "el valor del año pasado" });
    const eb = asm('external', root, { title: "Punto de referencia externo", sub: "el estándar de la industria" });
    M.BENCH.forEach((b, i) => {
      part(ib, box(1.7, 0.07, 0.5, 0.01), { pal: 'ink', tone: 'hi', name: `Año pasado: ${b.fmt(b.last)}`, pos: [B.P(2 * i + 1, 0).x, B.P(0, fr(b)(b.last)).y, 0.35] });
      part(eb, box(1.7, 0.07, 0.5, 0.01), { pal: 'blue', tone: 'hi', name: `Industria: ${b.fmt(b.ind)}`, pos: [B.P(2 * i + 1, 0).x, B.P(0, fr(b)(b.ind)).y, 0.45] });
    });
    let t = M.benchNow(0);
    labels.push(...M.BENCH.map((b, i) => ({ cls: 'mark', html: `${b.k}${b.up ? '' : "<br>(menos es mejor)"}`, at: () => B.P(2 * i + 1, 0).add(V(0, -0.6, 0.2)) })),
      ...M.BENCH.map((b, i) => mark(b.fmt(b.v), () => B.P(2 * i + 1, fr(b)(b.v)).add(V(-0.55, 0.3, 0.6)), M.beats(b, b.ind) ? 'tick' : "vec red")),
      mark(`marca de tinta: año pasado · <span style="color:${COLOR.blue}">marca azul: industria</span>`, () => B.P(4, 1).add(V(0, 0.5, 0)), 'tick'),
      mark("cada barra en su propia escala: 0–100%, o $0–$20 para el CAC", () => B.P(4, 0).add(V(0, -1.5, 0)), 'tick'));
    ups.push(s => {
      t = M.benchNow(M.clk(s));
      M.BENCH.forEach((b, i) => { const p = B.P(2 * i + 0.3, 0), q = B.P(2 * i + 1.7, fr(b)(b.v)); place(bars[i], p.x, q.x, p.y, q.y, 0.02, 0.3 + (i === t.k ? 0.5 * env(t.u) : 0)); });
    });
  }

  // ---------- 4.3 strategy: goal, strategy, tactics, and the data that steer them ----------
  {
    const X = ST.strat, tx = i => X - 6 + i * 4;
    floor(root, X, 0, 18, 8);
    const gl = asm('goalflag', root, { title: "La meta", sub: `margen operativo de ${M.pc(M.GOAL.from)} a ${M.pc(M.GOAL.to)} en ${M.GOAL.years} años` });
    part(gl, cyl(0.06, 3, 12), { pal: 'dark', name: "Asta de bandera", pos: [X, 6.8, 0] });
    const flag = part(gl, box(1.8, 1.0, 0.06, 0.02), { pal: 'red', tone: 'hi', name: "La meta", pos: [X + 0.95, 7.7, 0] });
    const sg = asm('strategy', root, { title: "La estrategia", sub: M.STRAT });
    part(sg, box(12, 0.8, 1.6, 0.05), { pal: 'blue', name: "Estrategia", pos: [X, 4.9, 0] });
    const tc = asm('tactics', root, { title: "Tácticas", sub: "acciones que hacen avanzar la estrategia" });
    const tb = M.TACTICS.map((k, i) => { const m = part(tc, box(3.2, 1.0, 1.6, 0.05), { pal: 'paper', name: cap(k), pos: [tx(i), 0.5, 0] }); m.userData.home = null; return m; });
    M.TACTICS.forEach((_, i) => setRod(rod(tc, { r: 0.04, pal: 'dark', tone: 'lo', name: "Apoya" }), V(tx(i), 1.0, 0), V(tx(i), 4.5, 0)));
    const dt = asm('data', root, { title: "Datos", sub: `se les da seguimiento para definir, evaluar y modificar la estrategia: ${M.DATA.join(', ')}` });
    part(dt, box(2.2, 2.2, 2.2, 0.06), { pal: 'dark', name: "Datos", pos: [X + 8.4, 1.1, 0] });
    const pk = dot(dt, { r: 0.22, pal: 'blue', name: "Resultados, de regreso" }); pk.userData.home = null;
    let t = M.tacNow(0);
    labels.push(mark(`<b>meta</b>: margen operativo ${M.pc(M.GOAL.from)} → ${M.pc(M.GOAL.to)}`, () => V(X + 2.2, 8.5, 0), "vec red"),
      mark("<b>estrategia</b>: aumentar las ventas de café en grano a oficinas", () => V(X - 0.6, 5.85, 0.9), 'vec blue'), ...M.TACTICS.map((k, i) => mark(k, () => V(tx(i), (i % 2 ? 2.3 : 1.45) + tb[i].position.y - 0.5, 0.9))),
      mark("<b>datos</b>", () => V(X + 8.4, 2.7, 0)));
    ups.push(s => {
      const c = M.clk(s); t = M.tacNow(c);
      tb.forEach((m, i) => { const on = i === t.k; m.material = shadeMat(on ? 'red' : 'paper'); m.position.y = 0.5 + (on ? 0.4 * env(t.u) : 0); });
      flag.rotation.y = 0.15 * Math.sin(TAU * M.runU(c) * 4);
      // a packet of results: from the tactic to the data, then up to the strategy
      const a = smooth(0.1, 0.5, t.u), b = smooth(0.5, 0.9, t.u), p0 = V(tx(t.k), 1.4, 0.6), p1 = V(X + 8.4, 2.4, 0), p2 = V(X + 6, 5.4, 0.6);
      pk.position.copy(b > 0 ? p1.clone().lerp(p2, b) : p0.clone().lerp(p1, a)); pk.position.y += Math.sin(Math.PI * (b > 0 ? b : a)) * 0.6; sc(pk, a > 0.01 && b < 0.99 ? 1 : 0.001);
    });
  }

  // ---------- 4.3 the PACED model: five stations; the alternatives fork at A ----------
  {
    const X = ST.paced, px = i => X - 10 + i * 5;
    floor(root, X, 0, 26, 8);
    const pc = asm('paced', root, { title: "El modelo PACED", sub: "problema, alternativas, criterios, evaluación, decisión" });
    const sts = M.PACED.map((p, i) => { const m = part(pc, box(3.2, 0.5, 2.6, 0.06), { pal: 'paper', name: p.k, pos: [px(i), 0.25, 0] }); m.userData.home = null; return m; });
    const al = asm('alts', root, { title: "Dos alternativas", sub: M.ALT.map(a => `${a.k}: ${a.name}`).join('; ') });
    const fork = M.ALT.map((a, i) => { const m = part(al, box(1.2, 0.8, 1.0, 0.05), { pal: i ? 'blue' : 'dark', name: `Alternativa ${a.k}: ${a.name}`, pos: [px(1) + 1.6, 0.9, i ? 1.0 : -1.0] }); m.userData.home = null; return m; });
    const dc = asm('choice', root, { title: "La decisión", sub: "una alternativa, elegida con razones" });
    const tk = part(dc, new THREE.SphereGeometry(0.38, 20, 14), { pal: 'red', tone: 'hi', name: "La decisión en curso" }); tk.userData.home = null;
    let k = 0;
    labels.push(...M.PACED.map((p, i) => mark(`<b>${p.k[0]}</b> · ${p.k}`, () => V(px(i), 0.9 + sts[i].position.y, 1.6))),
      live(() => V(X - 12, 0, 5), () => { const i = Math.min(Math.floor(k), 4); return `<b>${M.PACED[i].k}</b>: ${M.PACED[i].what}`; }, 'board'),
      ...M.ALT.map((a, i) => mark(a.k, () => V(px(1) + 1.6, 1.9, i ? 1.0 : -1.0), i ? 'vec blue' : "vec grey")));
    ups.push(s => {
      k = M.pacedAt(M.clk(s)); const i = Math.min(Math.floor(k), 4), f = k - Math.floor(k);
      sts.forEach((m, j) => { m.material = shadeMat(j === i ? 'red' : j < k ? 'base' : 'paper'); m.position.y = 0.25 + (j === i ? 0.3 : 0); });
      const x = k >= 4 ? px(4) : px(i) + 5 * smooth(0.5, 1, f);
      tk.position.set(x, 1.2 + Math.sin(Math.PI * smooth(0.5, 1, f)) * 0.8 * (k < 4 ? 1 : 0), 0);
      // past E the losing alternative sinks away
      fork.forEach((m, j) => { const keep = j === 1; m.position.y = 0.9 - (keep ? 0 : 0.9 * smooth(3.6, 4.4, k)); m.visible = k > 0.8; });
    });
  }

  // ---------- 4.3 criteria and ROI: cost, added profit, and their ratio ----------
  {
    const X = ST.roi, B = graphBoard(root, { at: [X - 10, -3, 0], x: [0, 5], y: [0, 450], unit: [1.6, 0.016], grid: [0, 50], ticks: [1, 100], axes: true });
    const R = graphBoard(root, { at: [X + 1.5, -3, 0], x: [0, 3], y: [0, 30], unit: [2.2, 0.24], grid: [0, 5], ticks: [1, 10], axes: true });
    const cs = asm('costs', root, { title: "Costo de cada inversión", sub: M.ALT.map(a => `${a.k}: ${M.usd(a.cost)}`).join('; ') });
    const pf = asm('profits', root, { title: "Utilidad adicional al año", sub: M.ALT.map(a => `${a.k}: ${M.usd(a.profit)}`).join('; ') });
    const ro = asm('roi', root, { title: "Retorno sobre la inversión", sub: "utilidad adicional ÷ costo de la inversión" });
    const bars = M.ALT.map(a => ({ c: block(cs, 'dark', `${a.k}: costo ${M.usd(a.cost)}`), p: block(pf, 'blue', `${a.k}: utilidad adicional ${M.usd(a.profit)}`), r: block(ro, 'red', `${a.k}: ROI ${M.pc(a.roi)}`, { tone: 'hi' }) }));
    labels.push(...B.tickLabels({ xName: '', yName: "miles de $", xTicks: false }), ...R.tickLabels({ xName: '', yName: "ROI (%)", xTicks: false }),
      ...M.ALT.map((a, i) => mark(`<b>${a.k}</b>: ${a.name}`, () => B.P(1 + 2.5 * i, 0).add(V(0.4, -0.55, 0.2)))),
      ...M.ALT.map((a, i) => mark(`<b>${a.k}</b>`, () => R.P(0.75 + 1.4 * i, 0).add(V(0, -0.45, 0.2)))),
      ...M.ALT.map((a, i) => mark(`${M.pc(a.roi)}`, () => R.P(0.75 + 1.4 * i, 100 * a.roi).add(V(0, 0.35, 0.4)), "vec red")),
      ...M.ALT.map((a, i) => mark(`${M.usd(a.cost)}`, () => B.P(0.6 + 2.5 * i, a.cost / 1000).add(V(0, 0.3, 0.4)), 'tick')),
      ...M.ALT.map((a, i) => mark(`${M.usd(a.profit)}`, () => B.P(1.4 + 2.5 * i, a.profit / 1000).add(V(0, 0.3, 0.4)), 'vec blue')));
    ups.push(s => {
      const u = M.runU(M.clk(s)), out = 1 - smooth(0.9, 0.99, u), g1 = smooth(0.05, 0.3, u) * out, g2 = smooth(0.3, 0.5, u) * out, g3 = smooth(0.55, 0.75, u) * out;
      M.ALT.forEach((a, i) => {
        const p0 = B.P(0.3 + 2.5 * i, 0), p1 = B.P(0.95 + 2.5 * i, a.cost / 1000 * g1); place(bars[i].c, p0.x, p1.x, p0.y, p1.y, 0.02, 0.5);
        const q0 = B.P(1.05 + 2.5 * i, 0), q1 = B.P(1.7 + 2.5 * i, a.profit / 1000 * g2); place(bars[i].p, q0.x, q1.x, q0.y, q1.y, 0.02, 0.5);
        const r0 = R.P(0.35 + 1.4 * i, 0), r1 = R.P(1.15 + 1.4 * i, 100 * a.roi * g3); place(bars[i].r, r0.x, r1.x, r0.y, r1.y, 0.02, 0.5);
        bars[i].c.visible = g1 > 0.01; bars[i].p.visible = g2 > 0.01; bars[i].r.visible = g3 > 0.01;
      });
    });
  }

  // ---------- 4.3 weighing: a weighted decision matrix whose weights shift ----------
  {
    const X = ST.matrix, cx = j => X - 2 + j * 3, ry = i => 5.4 - i * 1.6, H = 0.3;   // H: height per score point
    const bd = asm('grid', root, { title: "La matriz de decisión", sub: "calificaciones de 1 a 5 en cada criterio (5 es lo mejor)" });
    part(bd, box(17.5, 7.6, 0.2, 0.04), { pal: 'board', tone: 'faint', name: "Matriz", pos: [X + 0.6, 2.9, -0.4] });
    const cells = M.CRIT.map((_, i) => ['A', 'B'].map((k, j) => { const m = part(bd, box(2.2, 1.2, 0.3, 0.04), { pal: j ? 'blue' : 'dark', name: `${k}: ${M.SCORE[k][i]} de 5`, pos: [cx(j), ry(i), 0] }); m.scale.x = M.SCORE[k][i] / 5; m.position.x = cx(j) - 1.1 + 1.1 * M.SCORE[k][i] / 5; return m; }));
    const wt = asm('weights', root, { title: "Los pesos", sub: "cuánto vale cada criterio; suman 1" });
    const ws = M.CRIT.map(c => block(wt, 'red', `Peso de ${c}`, { tone: 'hi' }));
    const tt = asm('totals', root, { title: "Totales ponderados", sub: "cada calificación × su peso, sumadas; gana el total más alto" });
    const tb = ['A', 'B'].map(k => block(tt, 'paper', `Total de ${k}`, { tone: 'hi' }));
    let w = M.W0, T = M.TOT0;
    labels.push(...M.CRIT.map((c, i) => mark(c, () => V(X - 7.6, ry(i), 0.3))), mark("café <b>A</b>", () => V(cx(0), 6.7, 0.3), "vec grey"), mark("app <b>B</b>", () => V(cx(1), 6.7, 0.3), 'vec blue'),
      mark('weight', () => V(X - 4.4, 6.7, 0.3), "vec red"), mark('total', () => V(X + 6.4, 6.7, 0.3)),
      ...M.CRIT.map((c, i) => ['A', 'B'].map((k, j) => mark(`${M.SCORE[k][i]}`, () => V(cx(j) + 1.4, ry(i), 0.4), 'tick'))).flat(),
      ...M.CRIT.map((_, i) => live(() => V(X - 3.6, ry(i), 0.5), () => w[i].toFixed(2), "vec red")),
      live(() => V(X + 7.4, 1.2 + T.A * 0.8, 0.5), () => `A ${T.A.toFixed(2)}`, 'mark'), live(() => V(X + 8.8, 1.2 + T.B * 0.8, 0.5), () => `B ${T.B.toFixed(2)}`, 'mark'));
    ups.push(s => {
      const g = M.weighT(M.clk(s)); w = M.wAt(g); T = { A: M.total('A', w), B: M.total('B', w) };
      ws.forEach((m, i) => place(m, X - 5.2, X - 5.2 + 3.5 * w[i], ry(i) - 0.4, ry(i) + 0.4, -0.05, 0.25));
      ['A', 'B'].forEach((k, j) => { const x = X + 6.9 + 1.4 * j; place(tb[j], x, x + 1.0, 0.2, 0.2 + T[k] * 0.8 + 0.6, -0.05, 0.35); tb[j].material = shadeMat(T[k] > T[k === 'A' ? 'B' : 'A'] + 1e-9 ? 'red' : 'paper'); });
    });
  }

  // ---------- 4.4 Porter's five forces round a market of cafés ----------
  {
    const X = ST.forces, R = 7.5;
    // Porter's layout: new entrants at the top (back), substitutes at the bottom (front), suppliers left, customers right
    const dirs = { 1: V(0, 0, -1), 2: V(0, 0, 1), 4: V(-1, 0, 0), 3: V(1, 0, 0) };
    floor(root, X, 0, 22, 18);
    const mk = asm('market', root, { title: "El mercado", sub: "Juniper (azul) entre sus rivales" });
    const cafes = [];
    for (let i = 0; i < 9; i++) { const a = TAU * i / 9 + 0.35, r = 1.75; const m = part(mk, box(0.8, 0.7, 0.8, 0.05), { pal: i ? 'paper' : 'blue', name: i ? "Un café rival" : "Juniper Coffee", pos: [X + r * Math.cos(a), 0.35, r * Math.sin(a)] }); cafes.push(m); }
    const pp = asm('potential', root, { title: "Potencial de utilidad", sub: "lo que dejan las cinco fuerzas: mientras más intensas, menos" });
    const pot = block(pp, 'base', "Potencial de utilidad");
    const rv = asm('f-0', root, { title: cap(M.FORCES[0].k), sub: M.FORCES[0].why });
    const ring = part(rv, new THREE.TorusGeometry(2.9, 0.12, 12, 96).rotateX(Math.PI / 2), { pal: 'dark', tone: 'hi', name: "Rivalidad competitiva", pos: [X, 0.2, 0] }); ring.userData.home = null;
    const ar = {}, src = {};
    for (const i of [1, 2, 3, 4]) {
      const f = M.FORCES[i], g = asm(`f-${i}`, root, { title: cap(f.k), sub: f.why }), d = dirs[i];
      const p = V(X, 0, 0).addScaledVector(d, R);
      src[i] = part(g, box(2.6, 0.9, 2.0, 0.05), { pal: 'paper', name: cap(f.short), pos: [p.x, 0.45, p.z] }); src[i].userData.home = null;
      ar[i] = { dark: arrow(g, 'dark', { r: 0.12, head: 0.7, headR: 0.32, name: cap(f.k) }), red: arrow(g, 'red', { r: 0.12, head: 0.7, headR: 0.32, name: cap(f.k) }), d, p };
    }
    let t = M.forceNow(0), v = M.FORCES.map(f => f.v), read = 0;
    const strength = i => v[i];
    labels.push(...[1, 2, 3, 4].map(i => mark(`<b>${M.FORCES[i].short}</b>`, () => ar[i].p.clone().add(V(0, 1.6, 0)))),
      mark("<b>rivalidad</b>", () => V(X + 2.4, 0.8, 2.6), 'mark'),
      ...M.FORCES.map((f, i) => live(() => (i ? ar[i].p.clone().add(V(0, 1.05, 0)) : V(X - 2.6, 0.8, 2.6)), () => `${Math.round(strength(i))} de 5`, 'tick')),
      live(() => V(X - 10.5, 0, 9.6), () => { const f = M.FORCES[t.k]; return read > 0.5 ? `<b>${cap(f.k)}</b> es ${v[t.k] > 3 ? 'strong' : 'weak'} cuando: ${v[t.k] > 3 ? f.strong : f.weak}` : `<b>${cap(f.k)}</b>: ${f.why}`; }, 'board'),
      live(() => V(X, 1.2 + pot.scale.y, 0), () => `fuerzas: ${Math.round(v.reduce((a, b) => a + b, 0))} de ${5 * M.FORCES.length}`, 'tick'));
    ups.push((s, look) => {
      const c = M.clk(s); t = M.forceNow(c); read = look.read || 0;
      // reading a force: on the second page the force of the turn sweeps from weak (1) to strong (5) and back
      v = M.FORCES.map((f, i) => (i === t.k ? f.v + read * (1 + 4 * Math.sin(Math.PI * smooth(0.05, 0.95, t.u)) - f.v) : f.v));
      for (const i of [1, 2, 3, 4]) {
        const on = i === t.k, L = 0.4 + 0.9 * v[i], from = ar[i].p.clone().addScaledVector(ar[i].d, -1.4).setY(0.6);
        setArrow(on ? ar[i].red : ar[i].dark, from, ar[i].d.clone().multiplyScalar(-L)); (on ? ar[i].dark : ar[i].red).visible = false;
        src[i].material = shadeMat(on ? 'red' : 'paper'); src[i].position.y = 0.45 + (on ? 0.3 * env(t.u) : 0);
      }
      ring.material = shadeMat(t.k === 0 ? 'red' : 'dark'); ring.scale.set(1, 0.6 + 0.35 * v[0], 1);
      cafes.forEach((m, i) => { if (i) m.position.y = 0.35 + (t.k === 0 ? 0.12 * Math.sin(TAU * (t.u * 4 + i / 9)) : 0); });
      const left = 5 * M.FORCES.length - v.reduce((a, b) => a + b, 0);   // 0 … 20
      place(pot, X - 0.45, X + 0.45, 0.7, 0.7 + 0.12 * Math.max(left, 0.05), -0.45, 0.45);
    });
  }

  // ---------- 4.4 SWOT: a two-by-two board; factors sorted into it; actions for each ----------
  {
    const X = ST.swot, qx = q => X - 3.4 + (q % 2) * 6.8, qz = q => -2.6 + Math.floor(q / 2) * 5.2;
    const bd = asm('swotboard', root, { title: "Análisis FODA (SWOT)", sub: "fortalezas y debilidades internas; oportunidades y amenazas externas" });
    const tiles = M.QUAD.map((Q, q) => part(bd, box(6.4, 0.3, 4.8, 0.04), { pal: Q.help ? 'paper' : 'base', name: Q.k, pos: [qx(q), 0.15, qz(q)] }));
    const it = asm('factors', root, { title: "Los factores de Juniper", sub: "cada uno clasificado en su cuadrante" });
    const slot = M.SWOT.map((f, i) => { const j = M.SWOT.slice(0, i).filter(g => g.q === f.q).length; return V(qx(f.q) - 1.5 + 3.0 * j, 0.55, qz(f.q) + 0.6); });
    const toks = M.SWOT.map(f => { const m = part(it, box(2.4, 0.5, 1.2, 0.05), { pal: 'paper', name: cap(f.k) }); m.userData.home = null; return m; });
    const ac = asm('actions', root, { title: "Actuar según el FODA (SWOT)", sub: "aprovechar las fortalezas, atender las debilidades, capitalizar las oportunidades, responder a las amenazas" });
    const ox = q => qx(q) + (q % 2 ? 7.2 : -7.2);   // the action plates stand out beside the grid
    const plates = M.QUAD.map((Q, q) => { const m = part(ac, box(4.4, 0.25, 1.4, 0.04), { pal: 'blue', name: `${cap(Q.act)}: ${M.ACTIONS[q]}`, pos: [ox(q), 0.12, qz(q)] }); m.userData.home = null; return m; });
    const arw = M.QUAD.map((Q, q) => arrow(ac, 'blue', { r: 0.07, head: 0.4, headR: 0.18, name: cap(Q.act) }));
    let t = M.swotNow(0), act = 0;
    labels.push(...M.QUAD.map((Q, q) => mark(`<b>${Q.k}</b>`, () => V(qx(q) - 1.9, 0.4, qz(q) - 1.9), 'board')),
      mark('internal', () => V(X - 7.6, 0.3, qz(0)), 'axis'), mark('external', () => V(X - 7.6, 0.3, qz(2)), 'axis'),
      mark('helpful', () => V(qx(0), 0.3, -5.6), 'axis'), mark('harmful', () => V(qx(1), 0.3, -5.6), 'axis'),
      live(() => V(X - 7, 0, 6.2), () => `<b>${M.QUAD[M.SWOT[t.k].q].k}</b>: ${M.SWOT[t.k].k}`, 'board'),
      ...M.QUAD.map((Q, q) => ({ cls: 'mark', html: `<b>${Q.act}</b>`, at: () => (act > 0.5 ? V(ox(q), 0.8, qz(q) + 1.6) : null) })));
    ups.push((s, look) => {
      const c = M.clk(s), u = M.runU(c); t = M.swotNow(c); act = look.act || 0;
      const out = smooth(0.94, 0.995, u);
      toks.forEach((m, i) => {
        // waiting in a pile in front, then carried to its slot in its turn, staying there until the run ends
        const g = i < t.k ? 1 : i === t.k ? smooth(0.1, 0.7, t.u) : 0, p = V(X, 0.3, 7.4).lerp(slot[i], g);
        p.y += Math.sin(Math.PI * g) * 1.4; m.position.copy(p); m.material = shadeMat(i === t.k ? 'red' : 'paper');
        sc(m, i <= t.k ? 1 - out : 0);
      });
      plates.forEach((m, q) => { m.position.y = 0.12; sc(m, act); });
      arw.forEach((a, q) => { const from = V(qx(q) + (q % 2 ? 3.3 : -3.3), 0.4, qz(q)); setArrow(a, from, V(q % 2 ? 1.6 : -1.6, 0, 0).multiplyScalar(act), act); });
      tiles.forEach((m, q) => { m.material = shadeMat(q === M.SWOT[t.k].q && act < 0.5 ? 'board' : M.QUAD[q].help ? 'paper' : 'base'); });
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
