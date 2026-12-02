// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Airways, alveoli and the chest as paper solids (../body.js); the spirogram and the oxygen–hemoglobin curve on graph
// paper (the calculus kit). Colour code: red is what the page is about (the part lit, oxygen, blood rich in O₂, the
// trace); blue the second thing (carbon dioxide, blood low in O₂, the shifted curve). Every moving thing runs on loops
// whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, swarm, along, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { airway: 0, alveolus: 36, boyle: 70, spiro: 106, gas: 146, curve: 184, control: 222 };

const T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const still = m => { m.userData.home = null; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: the airway from the nose to the alveoli, lit in turn ----------
  {
    const X = ST.airway, by = {};
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.AIRWAY.find(a => a.key === k).name, sub: M.AIRWAY.find(a => a.key === k).does }));
    const hd = asm('headB', root, { title: "Cabeza y tórax", sub: "dibujados transparentes" });
    ball(hd, 1.3, [X, 9.4, -0.3], { name: "Cabeza", s: [0.9, 1.1, 0.9], mat: fader('paper', 0.2) });
    for (const s of [-1, 1]) ball(hd, 2.0, [X + 1.9 * s, 3.9, -0.3], { name: s < 0 ? "Pulmón derecho" : "Pulmón izquierdo", s: [0.75, 1.3, 0.6], mat: fader('paper', 0.22) });
    stick(g('nose'), V(X, 9.5, 0.9), V(X, 9.4, -0.1), 0.32, { name: "Cavidad nasal" });
    stick(g('pharynx'), V(X, 9.3, -0.3), V(X, 7.9, -0.3), 0.26, { name: "Faringe" });
    ball(g('larynx'), 0.36, [X, 7.55, -0.2], { name: "Laringe", s: [1, 1.1, 1] });
    stick(g('trachea'), V(X, 7.2, -0.2), V(X, 5.6, -0.2), 0.24, { name: "Tráquea" });
    for (const s of [-1, 1]) stick(g('bronchi'), V(X, 5.6, -0.2), V(X + 1.3 * s, 4.7, -0.2), 0.17, { name: s < 0 ? "Bronquio principal derecho" : "Bronquio principal izquierdo" });
    const ends_ = [];
    const branch = (A, dir, len, r, d) => { const B = A.clone().addScaledVector(dir, len); stick(g('bronchioles'), A, B, r, { r2: r * 0.8, name: "Bronquiolo" });
      if (d === 0) { ends_.push(B); return; } for (const a of [-0.5, 0.5]) branch(B, dir.clone().applyAxisAngle(V(0, 0, 1), a).normalize(), len * 0.75, r * 0.7, d - 1); };
    for (const s of [-1, 1]) { branch(V(X + 1.3 * s, 4.7, -0.2), V(0.5 * s, -1, 0).normalize(), 1.0, 0.11, 2); branch(V(X + 1.3 * s, 4.7, -0.2), V(1 * s, 0.1, 0).normalize(), 0.8, 0.1, 1); }
    for (const e of ends_) for (let j = 0; j < 4; j++) ball(g('alveoli'), 0.13, [e.x + 0.16 * Math.cos(j * 1.6), e.y + 0.16 * Math.sin(j * 1.6), e.z + 0.08 * (j % 2)], { name: "Alvéolo" });
    const light = lighter(M.AIRWAY.map(a => meshes(by[a.key])), RED);
    const air = swarm(g('trachea'), TOKEN, 6, { pal: 'blue', tone: 'hi', name: "Aire", o: [X, 6, 0], r: 6 });
    const AIR = [V(X, 9.5, 1.1), V(X, 9.4, 0.2), V(X, 8.4, 0.1), V(X, 7.0, 0.1), V(X, 5.7, 0.1), V(X + 1.3, 4.7, 0.1), V(X + 1.9, 3.6, 0.1)];
    let k = 0;
    labels.push(live(() => [V(X + 1.0, 9.7, 0.9), V(X + 1.0, 8.6, 0), V(X + 1.0, 7.6, 0), V(X + 0.9, 6.5, 0), V(X + 1.9, 5.4, 0), V(X + 3.4, 4.3, 0), V(X + 3.4, 2.4, 0)][k], () => M.AIRWAY[k].name.toLowerCase(), "vec red"),
      live(() => V(X - 3.8, 11.2, 0), () => `${M.AIRWAY[k].zone} zone: ${M.AIRWAY[k].does}`, 'board'));
    ups.push(s => { k = M.cycle(s, 'airway', M.AIRWAY.length).k; light(k); const t = M.clk(s, 'airway'); air.begin();
      for (let j = 0; j < 6; j++) { const f = frac(t / 3 + j / 6); along(AIR, f, T1); air.put(T1.x, T1.y, T1.z + 0.3, 1.2 * ends(f, 0.1)); } air.end(); });
  }

  // ---------- 7.1 one alveolus and its capillary ----------
  {
    const X = ST.alveolus, C = V(X, 5, 0), R = 3;
    const al = asm('alveolusA', root, { title: "Un alvéolo", sub: "un diminuto saco de aire; su pared y la del capilar juntas forman la membrana respiratoria" });
    ball(al, R, C.toArray(), { name: "Alvéolo", mat: fader('paper', 0.25) });
    const ce = asm('alvCells', root, { title: "Las células de la pared alveolar", sub: "tipo I (pared delgada), tipo II (surfactante), macrófagos" });
    ball(ce, 0.4, [C.x - 2.2, C.y + 1.9, 0.6], { pal: 'dark', name: "Célula alveolar tipo II" });
    ball(ce, 0.5, [C.x + 0.4, C.y - 1.2, 0.3], { pal: 'base', name: "Macrófago alveolar", s: [1.3, 0.8, 0.8] });
    const cp = asm('capA', root, { title: "Un capilar pulmonar", sub: "rodea el alvéolo: la sangre llega pobre en O₂ (azul) y sale rica (roja)" });
    const CAP = Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (1.15 - 1.3 * i / 16); return V(C.x + (R + 0.25) * Math.cos(a), C.y + (R + 0.25) * Math.sin(a), 0.3 * Math.sin(i)); });
    tube(cp, CAP.slice(0, 9), 0.3, { pal: 'blue', name: "Capilar (de llegada)" }); tube(cp, CAP.slice(8), 0.3, { pal: 'red', name: "Capilar (de salida)" });
    const gs = asm('gasesA', root, { title: "Gases que cruzan la membrana", sub: "O₂ (rojo) hacia la sangre; CO₂ (azul) hacia el aire" });
    const o2 = swarm(gs, TOKEN, 6, { pal: 'red', tone: 'hi', name: "O₂", o: C.toArray(), r: 5 }), co2 = swarm(gs, TOKEN, 6, { pal: 'blue', tone: 'hi', name: "CO₂", o: C.toArray(), r: 5 });
    labels.push(mark('alveolus', () => V(C.x - 1, C.y + 0.4, 0), 'tick'), mark('capillary', () => V(C.x + R + 0.8, C.y + 1.4, 0), "vec red"), mark("célula tipo II", () => V(C.x - 4.6, C.y + 2.6, 0), 'tick'),
      mark('macrophage', () => V(C.x + 1.2, C.y - 1.6, 0.4), 'tick'), mark("entra O₂", () => V(C.x - 0.4, C.y + R + 1.2, 0), "vec red"), mark("sale CO₂", () => V(C.x + 1.6, C.y + R + 1.2, 0), "vec blue"));
    ups.push(s => { const t = M.clk(s, 'alveolus'); o2.begin(); co2.begin();
      for (let j = 0; j < 6; j++) { const a = Math.PI * (0.95 - 0.9 * j / 5), f = frac(t / 2 + j / 6);
        o2.put(C.x + lerp(R - 1.6, R + 0.2, f) * Math.cos(a), C.y + lerp(R - 1.6, R + 0.2, f) * Math.sin(a), 0.5, 1.2 * ends(f, 0.15));
        co2.put(C.x + lerp(R + 0.2, R - 1.6, f) * Math.cos(a + 0.12), C.y + lerp(R + 0.2, R - 1.6, f) * Math.sin(a + 0.12), 0.6, 1.2 * ends(f, 0.15)); }
      o2.end(); co2.end(); });
  }

  // ---------- 7.2 Boyle's law: the diaphragm, the lungs and the air ----------
  {
    const X = ST.boyle, Y = 4.4;
    const ch = asm('chest', root, { title: "La cavidad torácica", sub: "las costillas y los músculos a su alrededor; el diafragma debajo" });
    stick(ch, V(X, Y - 3, 0), V(X, Y + 3.2, 0), 3.4, { name: "Pared torácica", mat: fader('paper', 0.16) });
    stick(ch, V(X, Y + 3.2, 0), V(X, Y + 5.2, 0), 0.25, { name: "Tráquea" });
    const lu = asm('lungsB', root, { title: "Los pulmones", sub: "siguen la pared torácica, a la que los sujeta el líquido pleural" });
    const L = [-1, 1].map(s => still(ball(lu, 1.5, [X + 1.6 * s, Y + 0.6, 0], { name: s < 0 ? "Pulmón derecho" : "Pulmón izquierdo", s: [0.9, 1.6, 0.8] })));
    const di = asm('diaphragm', root, { title: "El diafragma", sub: "se contrae y se aplana para inspirar; se relaja y se abomba hacia arriba para espirar" });
    const dm = still(ball(di, 3.3, [X, Y - 3, 0], { pal: 'red', name: "Diafragma", s: [1, 0.35, 0.95] }));
    const fl = asm('airB', root, { title: "Aire", sub: "fluye de la presión alta a la baja" });
    const ar = arrow(fl, 'blue', { name: "Flujo de aire", r: 0.08, head: 0.5, headR: 0.25 });
    let u = 0;
    labels.push(mark('diaphragm', () => V(X + 3.9, Y - 2.6, 0), "vec red"), mark('lungs', () => V(X + 3.6, Y + 1.8, 0), 'tick'),
      live(() => V(X - 3.4, Y + 7.2, 0), () => { const v = M.BOY.v0 + M.BOY.dv * M.breathAt(u), p = M.pressNow(u); return `volumen pulmonar ${v.toFixed(2)} L · presión interior ${p.toFixed(1)} mm Hg`; }, 'board'));
    ups.push(s => {
      u = M.U(s, 'boyle'); const b = M.breathAt(u), fl_ = Math.sin(2 * Math.PI * u);
      L.forEach((m, i) => m.scale.set(1.5 * 0.9 * (1 + 0.12 * b), 1.5 * 1.6 * (1 + 0.1 * b), 1.5 * 0.8 * (1 + 0.1 * b)));
      dm.position.y = Y - 3 - 0.7 * b; dm.scale.y = 3.3 * lerp(0.35, 0.18, b);
      const vin = fl_ > 0; setArrow(ar, V(X + 0.8, vin ? Y + 7.0 : Y + 4.2, 0), V(0, vin ? -2.4 * fl_ : 2.4 * -fl_, 0), Math.abs(fl_) > 0.1 ? 1 : 0);
    });
    labels.push(live(() => V(X + 1.2, Y + 6.2, 0), () => Math.sin(2 * Math.PI * u) > 0 ? "entra aire" : "sale aire", "vec blue"));
  }

  // ---------- 7.3 the spirogram and the lung volumes ----------
  {
    const X = ST.spiro, uy = 0.0013, B = graphBoard(root, { at: [X - 7, 0, 0], x: [0, M.SP.span], y: [0, 6500], unit: [0.45, uy], grid: [4, 1000], ticks: [4, 2000], axes: false });
    const sp = asm('spiro', root, { title: "Un espirograma", sub: "el volumen de aire en los pulmones durante 24 segundos (tiempos ilustrativos)" });
    const cv = liveCurve(B, sp, { pal: 'red', r: 0.05, name: "Volumen pulmonar" });
    const hd = still(dot(sp, { r: 0.14, pal: 'red', name: "Ahora" }));
    const vb = asm('volBars', root, { title: "Los volúmenes pulmonares", sub: "apilados desde abajo: residual, reserva espiratoria, corriente, reserva inspiratoria" });
    let y = 0; const BX = X + 4.8, parts = [['rv', 'dark'], ['erv', 'blue'], ['tv', 'red'], ['irv', 'paper']], mid = {};
    for (const [k, pal] of parts) { const h = M.VOL[k] * uy; slab(vb, 1.2, h - 0.04, 0.4, [BX, y + h / 2, 0], { pal, name: k }); mid[k] = y + h / 2; y += h; }
    labels.push(...[0, 8, 16, 24].map(x => mark(`${x}`, () => B.P(x, 0).add(V(0, -0.3, 0)), 'tick')), mark('s', () => B.P(M.SP.span, 0).add(V(0.4, -0.3, 0)), 'axis'),
      ...[0, 2000, 4000, 6000].map(v => mark(`${v}`, () => B.P(0, v).add(V(-0.7, 0, 0)), 'tick')), mark('mL', () => B.P(0, 6500).add(V(-0.3, 0.4, 0)), 'axis'),
      mark(`residual ${M.VOL.rv}`, () => V(BX + 2.6, mid.rv, 0), 'tick'), mark(`reserva espiratoria ${M.VOL.erv}`, () => V(BX + 3.8, mid.erv, 0), "vec blue"),
      mark(`tidal ${M.VOL.tv}`, () => V(BX + 2.4, mid.tv + 0.1, 0), "vec red"), mark(`reserva inspiratoria ${M.VOL.irv}`, () => V(BX + 3.8, mid.irv, 0), 'tick'),
      mark(`total ${M.TLC}`, () => V(BX - 0.6, M.TLC * uy + 0.5, 0), 'axis'));
    let t = 0;
    labels.push(live(() => V(X - 7, 10.0, 0), () => M.spSay(t), 'board'));
    ups.push(s => { t = M.U(s, 'spiro') * M.SP.span; cv.visible = t > 0.1; if (cv.visible) cv.set(M.spAt, 0, t); putAt(B, hd, t, M.spAt(t), 0.08); });
  }

  // ---------- 7.4 gas exchange in the lungs: partial pressures along a capillary ----------
  {
    const X = ST.gas, Y = 3.2, x0 = X - 6, x1 = X + 6;
    const av = asm('alvAir', root, { title: "Aire alveolar", sub: `PO₂ ${M.PP.alv.o2}, PCO₂ ${M.PP.alv.co2} mm Hg` });
    slab(av, 12, 2.4, 2, [X, Y + 2.4, 0], { name: "Aire alveolar", mat: fader('paper', 0.35) });
    const cp = asm('capG', root, { title: "Un capilar pulmonar", sub: "la sangre fluye de izquierda a derecha, capta O₂ y libera CO₂" });
    stick(cp, V(x0, Y, 0), V(x1, Y, 0), 0.5, { name: "Capilar", mat: fader('paper', 0.35) });
    const bl = swarm(cp, TOKEN, 10, { pal: 'blue', tone: 'hi', name: "Sangre pobre en O₂", o: [X, Y, 0], r: 8 }), rd = swarm(cp, TOKEN, 10, { pal: 'red', tone: 'hi', name: "Sangre rica en O₂", o: [X, Y, 0], r: 8 });
    const gs = asm('gasesG', root, { title: "Difusión", sub: "cada gas se mueve a favor de su propio gradiente de presión parcial" });
    const o2 = swarm(gs, TOKEN, 5, { pal: 'red', tone: 'hi', name: "O₂", o: [X, Y, 0], r: 8 }), co2 = swarm(gs, TOKEN, 5, { pal: 'blue', tone: 'hi', name: "CO₂", o: [X, Y, 0], r: 8 });
    const pb = asm('ppBars', root, { title: "Presiones parciales", sub: "mm Hg: O₂ (rojo), CO₂ (azul)" });
    const bar = (x, v, pal) => slab(pb, 0.5, v * 0.03, 0.3, [x, -2.6 + v * 0.015, 0], { pal, name: `${v} mm Hg` });
    const COLS = [[x0 + 1.2, M.PP.venous, "sangre que llega"], [X, M.PP.alv, "aire alveolar"], [x1 - 1.2, M.PP.arterial, "sangre que sale"]];
    for (const [x, p] of COLS) { bar(x - 0.35, p.o2, 'red'); bar(x + 0.35, p.co2, 'blue'); }
    let k = 0;
    labels.push(mark("aire alveolar", () => V(x0, Y + 4.0, 0), 'tick'), mark('capillary', () => V(x0 - 1.6, Y, 0), 'tick'),
      ...COLS.flatMap(([x, p, n]) => [mark(n, () => V(x - 0.8, -3.2, 0), 'tick'), mark(`${p.o2}`, () => V(x - 0.55, -2.4 + p.o2 * 0.03, 0), "vec red"), mark(`${p.co2}`, () => V(x + 0.2, -2.4 + p.co2 * 0.03, 0), "vec blue")]),
      live(() => V(x0, 8.2, 0), () => M.GAS_STEPS[k], 'board'));
    ups.push(s => { const u = M.U(s, 'gas'), t = M.clk(s, 'gas'); k = M.gasAt(u); bl.begin(); rd.begin(); o2.begin(); co2.begin();
      for (let j = 0; j < 10; j++) { const f = frac(t / 6 + j / 10), x = lerp(x0, x1, f); (f < 0.45 ? bl : rd).put(x, Y, 0.1, 1.4 * ends(f, 0.05)); }
      for (let j = 0; j < 5; j++) { const f = frac(t / 2 + j / 5), x = lerp(x0 + 1, X + 1, j / 4); o2.put(x, lerp(Y + 1.6, Y + 0.2, f), 0.6, 1.2 * ends(f, 0.15)); co2.put(x + 0.5, lerp(Y + 0.2, Y + 1.6, f), 0.7, 1.2 * ends(f, 0.15)); }
      bl.end(); rd.end(); o2.end(); co2.end(); });
  }

  // ---------- 7.5 the oxygen–hemoglobin dissociation curve ----------
  {
    const X = ST.curve, B = graphBoard(root, { at: [X - 5.5, 0, 0], x: [0, 100], y: [0, 100], unit: [0.11, 0.08], grid: [10, 10], ticks: [20, 20], axes: false });
    const cv = asm('ohCurve', root, { title: "La curva de disociación oxígeno-hemoglobina", sub: "porcentaje de hemoglobina que transporta O₂ a cada PO₂" });
    curve(B, cv, p => M.satAt(p), 0.5, 100, { pal: 'red', r: 0.05, name: "Saturación" });
    const sh = asm('shifted', root, { title: "Un desplazamiento a la derecha (ilustrativo)", sub: "más CO₂, más ácido, más calor, como en un músculo que trabaja: la hemoglobina suelta más O₂" });
    const sc = liveCurve(B, sh, { pal: 'blue', r: 0.04, name: "Curva desplazada" });
    const pts = asm('ohPoints', root, { title: "Pulmones y tejidos en reposo", sub: `PO₂ ${M.PP.arterial.o2}: cerca de ${Math.round(M.satAt(M.PP.arterial.o2))}% saturada; PO₂ ${M.PP.venous.o2}: cerca de ${Math.round(M.satAt(M.PP.venous.o2))}%` });
    for (const p of [M.PP.arterial.o2, M.PP.venous.o2]) { const d = dot(pts, { r: 0.16, pal: 'dark', name: `PO₂ ${p}` }); putAt(B, d, p, M.satAt(p), 0.08); setRod(rod(pts, { pal: 'dark', r: 0.015, name: "Guía" }), B.P(p, 0, 0.02), B.P(p, M.satAt(p), 0.02)); }
    let f = 0;
    labels.push(...[0, 20, 40, 60, 80, 100].map(x => mark(`${x}`, () => B.P(x, 0).add(V(0, -0.3, 0)), 'tick')), mark("PO₂ (mm Hg)", () => B.P(100, 0).add(V(1.4, -0.3, 0)), 'axis'),
      ...[0, 50, 100].map(y => mark(`${y}`, () => B.P(0, y).add(V(-0.5, 0, 0)), 'tick')), mark("% de saturación", () => B.P(0, 100).add(V(0.4, 0.6, 0)), 'axis'),
      mark(`pulmones ${Math.round(M.satAt(100))}%`, () => B.P(88, 104), 'tick'), mark(`tejidos ${Math.round(M.satAt(40))}%`, () => B.P(43, 64), 'tick'),
      live(() => V(X - 5.5, 10.4, 0), () => f > 0.5 ? "desplazamiento a la derecha: con la misma PO₂, la hemoglobina retiene menos O₂, así que se entrega más" : "curva normal: empinada en el rango de los tejidos, plana cerca del de los pulmones", 'board'));
    ups.push(s => { f = M.shiftAt(M.U(s, 'curve')); const p50 = lerp(M.HILL.p50, M.SHIFT, f); sc.visible = f > 0.02; if (sc.visible) sc.set(p => M.satAt(p, p50), 0.5, 100); });
  }

  // ---------- 7.6 control: the brainstem, CO₂ and the breathing rate ----------
  {
    const X = ST.control, Y = 4;
    const bs = asm('medullaB', root, { title: "Los centros respiratorios", sub: "en el bulbo raquídeo y el puente: marcan el ritmo y la profundidad de la respiración" });
    ball(bs, 1.2, [X - 4, Y + 4.5, 0], { name: "Tallo cerebral", s: [0.7, 1.4, 0.7] });
    const ck = asm('chemo', root, { title: "Quimiorreceptores", sub: "en el bulbo raquídeo y en la aorta y las arterias carótidas: detectan el CO₂ (como ácido) y el O₂" });
    ball(ck, 0.3, [X - 3.3, Y + 3.6, 0.6], { pal: 'blue', name: "Quimiorreceptor central" }); ball(ck, 0.25, [X - 1.4, Y + 1.6, 0.4], { pal: 'blue', name: "Cuerpo carotídeo" });
    const lu = asm('lungsC', root, { title: "Los pulmones", sub: "respirar más rápido y más profundo expulsa CO₂" });
    const L = [-1, 1].map(s => still(ball(lu, 1.3, [X + 2.4 + 1.5 * s, Y, 0], { name: "Pulmón", s: [0.9, 1.5, 0.8] })));
    stick(lu, V(X - 4, Y + 3.1, 0), V(X + 1, Y + 1.4, 0), 0.08, { pal: 'dark', name: "Nervio frénico (hacia el diafragma)" });
    const mt = asm('co2Meter', root, { title: "CO₂ en la sangre", sub: "PCO₂ en la sangre arterial, mm Hg (normal cerca de 40)" });
    slab(mt, 0.9, 5, 0.3, [X + 6.4, Y + 2, -0.1], { pal: 'board', name: "Balanza" });
    const bar = still(slab(mt, 0.7, 1, 0.4, [X + 6.4, Y, 0], { pal: 'blue', name: "PCO₂" }));
    let c = M.ctlAt(0);
    labels.push(mark("bulbo raquídeo y puente", () => V(X - 6.6, Y + 6.4, 0), 'tick'), mark('chemoreceptors', () => V(X - 1.2, Y + 2.0, 0.4), "vec blue"), mark('lungs', () => V(X + 4.0, Y + 2.6, 0), 'tick'),
      mark("CO₂ en la sangre", () => V(X + 5.8, Y + 5.0, 0), 'tick'),
      live(() => V(X + 5.8, Y - 1.2, 0), () => `${c.co2.toFixed(0)} mm Hg`, "vec blue"), live(() => V(X + 1.0, Y - 2.6, 0), () => c.rate ? `${Math.round(c.rate)} breaths/min` : "sin respiraciones", 'tick'),
      live(() => V(X - 6.6, Y + 8.4, 0), () => c.say, 'board'));
    ups.push(s => { c = M.ctlAt(M.U(s, 'control')); const t = M.clk(s, 'control'), amp = c.rate / 28, b = amp * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / 2));
      L.forEach(m => m.scale.set(1.3 * 0.9 * (1 + 0.15 * b), 1.3 * 1.5 * (1 + 0.12 * b), 1.3 * 0.8 * (1 + 0.12 * b)));
      const h = (c.co2 - 30) * 0.25; bar.scale.y = h; bar.position.y = Y - 0.5 + h / 2; });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
