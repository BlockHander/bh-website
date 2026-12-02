// The figure: one scene per idea, spread along +x. Each device sits inside a dashed control surface; the fluid flowing
// through it is a stream of beads, spaced by how fast it moves (equal mass between beads, so faster flow spreads
// them apart). Colour code: blue is the working fluid and work (W, a turning shaft); red is heat, the hot stream and
// the state being followed; paper beads are vapor where liquid and vapor flow together.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, cyl, xAxis, arrow, setArrow, shadeMat, glassMat, dashedBox, energyBars, thermometer, pipe, stream, mark, live, ends, V } from '../thermo.js';
import * as M from './model.js';

export const ST = { turbine: 0, mass: 32, flow: 58, nozzle: 84, valve: 112, mixer: 140 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

// beads along a path made of stretches [length, speed]: bead i's place (a length fraction) at clock c, so every bead
// takes the same time to pass, and equal mass sits between neighbours
function timed(segs) {
  const T = segs.map(([L, v]) => L / v), TT = T.reduce((a, b) => a + b, 0), LL = segs.reduce((a, s) => a + s[0], 0);
  return tau => { let t = tau * TT, x = 0; for (let i = 0; i < segs.length; i++) { if (t <= T[i]) return (x + t * segs[i][1]) / LL; t -= T[i]; x += segs[i][0]; } return 1; };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 4.0 / 4.4 a steam turbine in its control surface ----------
  {
    const X = ST.turbine, cx = X - 4.0, y0 = 0, L = 5.0;
    const tg = asm('turbine', root, { title: "Una turbina de vapor", sub: "el vapor se expande a través de ella y hace girar la flecha" });
    part(tg, xAxis(cyl(1.75, L, 40, 0.9)), { tone: 'lo', name: "Carcasa", mat: glassMat(0.16), pos: [cx, y0, 0] });
    const rotor = new THREE.Group(); rotor.position.set(cx, y0, 0); tg.add(rotor);
    for (let i = 0; i < 5; i++) {
      const r = 0.75 + i * 0.2, x = -L / 2 + 0.6 + i * 0.95;
      part(rotor, xAxis(cyl(r, 0.08, 40)), { pal: 'base', tone: 'mid', name: `Etapa del rotor ${i + 1}`, pos: [x, 0, 0] });
      for (let k = 0; k < 6; k++) { const b = part(rotor, box(0.08, r * 0.9, 0.22, 0.02), { pal: 'paper', tone: 'mid', name: "Aspa" }); b.position.set(x, r * 0.45 * Math.cos(k * Math.PI / 3), r * 0.45 * Math.sin(k * Math.PI / 3)); b.rotation.x = -k * Math.PI / 3; b.rotation.y = 0.5; }
    }
    rotor.children.forEach(m => { m.userData.home = null; });
    const sg = asm('shaft', root, { title: "El fuste", sub: `${f(M.POWER, 1)} MW de trabajo de salida, hacia un generador` });
    part(sg, xAxis(cyl(0.14, 3.6, 16)), { pal: 'dark', tone: 'mid', name: "Eje", pos: [cx + L / 2 + 1.0, y0, 0] });
    part(sg, box(1.4, 1.4, 1.4, 0.08), { pal: 'base', tone: 'mid', name: "Generador", pos: [cx + L / 2 + 3.2, y0, 0] });
    const wa = arrow(sg, 'blue', { r: 0.055, head: 0.26, headR: 0.14, name: "Trabajo de salida" });
    setArrow(wa, V(cx + L / 2 + 0.6, y0 + 1.0, 0), V(1.6, 0, 0));
    const fg = asm('steam', root, { title: "El vapor", sub: `${M.TURB.m} kg/s que entran y salen` });
    pipe(fg, V(cx - L / 2 + 0.4, y0 + 3.6, 0), V(cx - L / 2 + 0.4, y0 + 0.8, 0), 0.32, "Tubería de entrada");
    pipe(fg, V(cx + L / 2 - 0.6, y0 - 1.4, 0), V(cx + L / 2 - 0.6, y0 - 4.0, 0), 0.6, "Tubo de escape");
    const path = [V(cx - L / 2 + 0.4, y0 + 3.6, 0), V(cx - L / 2 + 0.4, y0, 0), V(cx + L / 2 - 0.6, y0, 0), V(cx + L / 2 - 0.6, y0 - 4.0, 0)];
    const st = stream(fg, path, 40, { name: "Vapor" });
    const place = timed([[3.6, 1], [L - 1.0, 2], [4.0, 4]]);
    const cs = asm('cs', root, { title: "La superficie de control", sub: "dibujada alrededor de la turbina, cortando los tubos en 1 y 2" });
    dashedBox(cs, [cx - L / 2 - 0.6, y0 - 2.9], [cx + L / 2 + 0.4, y0 + 2.6], 1.9);
    const bg = asm('hbars', root, { title: "Por kilogramo de vapor", sub: "h₁ entra, h₂ sale, la diferencia es el trabajo" });
    const bx = [X + 3.4, X + 4.6, X + 5.8], K = 0.0011;
    energyBars(bg, bx, -2.4, { k: K, pals: ['red', 'dark', 'blue'], names: ["h₁, entalpía de entrada", "h₂, entalpía de salida", "w, trabajo de salida"] })([M.H1, M.H2, M.W_T]);
    labels.push(mark(`1 · ${M.TURB.P1 / 1000} MPa, ${M.TURB.T1} °C`, () => V(cx - L / 2 - 1.4, y0 + 3.3, 0)), mark(`2 · ${M.TURB.P2} kPa, <i>x</i> = ${M.TURB.x2}`, () => V(cx + L / 2 + 1.3, y0 - 3.4, 0)),
      mark("<i>Ẇ</i><sub>sal</sub>", () => V(cx + L / 2 + 1.5, y0 + 1.45, 0), "vec blue"), mark("superficie de control", () => V(cx, y0 + 2.9, 1.9)),
      ...[[`<i>h</i><sub>1</sub><br>${f(M.H1, 1)}`, M.H1], [`<i>h</i><sub>2</sub><br>${f(M.H2, 1)}`, M.H2], [`<i>w</i><br>${f(M.W_T, 1)}`, M.W_T]].map(([h, v], i) => mark(h, () => V(bx[i], -2.4 + v * K + 0.5, 0.5), 'tick')),
      mark('kJ/kg', () => V(bx[1], -2.85, 0.5), 'tick'));
    ups.push(s => {
      rotor.rotation.x = M.turbSpin(s.c);
      st.set(i => [place((i / 40 + 2 * s.c / M.TURB.run) % 1), 1]);
    });
  }

  // ---------- 4.1 conservation of mass: water through a pipe that narrows ----------
  {
    const X = ST.mass, y0 = -0.4, r1 = 0.7, r2 = 0.35;
    const pg = asm('pipe', root, { title: "Una tubería que se estrecha", sub: `de ${M.PIPE.d1 * 100} cm a ${M.PIPE.d2 * 100} cm de diámetro` });
    pipe(pg, V(X - 7, y0, 0), V(X - 1.5, y0, 0), r1, "Tubo ancho");
    part(pg, xAxis(cyl(r1, 1.0, 32, r2)), { tone: 'lo', name: "Reductor", mat: glassMat(0.2), pos: [X - 1.0, y0, 0] });
    pipe(pg, V(X - 0.5, y0, 0), V(X + 6, y0, 0), r2, "Tubo angosto");
    const fg = asm('water', root, { title: "Agua", sub: "los mismos kilogramos por segundo en cada sección transversal" });
    const rows = [-0.35, 0, 0.35].map(dy => stream(fg, [V(X - 7, y0 + dy, 0), V(X - 1.5, y0 + dy, 0), V(X - 0.5, y0 + dy / 2.2, 0), V(X + 6, y0 + dy / 2.2, 0)], 26, { name: "Agua", r: 0.08 }));
    const place = timed([[5.5, 1], [1.0, 2], [6.5, 4]]);
    const cs = asm('sections', root, { title: "Dos secciones transversales", sub: "ṁ = ρVA es igual en ambas" });
    for (const [x, r] of [[X - 4, r1], [X + 3, r2]]) part(cs, xAxis(cyl(r + 0.04, 0.03, 32)), { pal: 'red', tone: 'mid', name: "Sección transversal", mat: shadeMat('red', { opacity: 0.35 }), pos: [x, y0, 0] });
    labels.push(mark(`<i>V</i><sub>1</sub> = ${f(M.PIPE.V1, 1)} m/s`, () => V(X - 4, y0 + 1.25, 0), "vec blue"), mark(`<i>V</i><sub>2</sub> = ${f(M.V2, 1)} m/s`, () => V(X + 3, y0 + 0.9, 0), "vec blue"),
      mark(`<i>ṁ</i> = ${f(M.MDOT, 3)} kg/s`, () => V(X - 0.5, y0 - 1.3, 0)));
    ups.push(s => rows.forEach((st, k) => st.set(i => [place((i / 26 + k / 78 + s.c / M.PIPE.run) % 1), 1])));
  }

  // ---------- 4.2 flow work: a plug of fluid pushed across the control surface ----------
  {
    const X = ST.flow, y0 = -0.4, R = 0.8;
    const pg = asm('inlet', root, { title: "El tubo de entrada", sub: "el fluido de aguas arriba empuja cada porción hacia adentro" });
    pipe(pg, V(X - 7, y0, 0), V(X, y0, 0), R, "Tubería de entrada");
    const cv = asm('cvbox', root, { title: "El volumen de control", sub: "cualquier dispositivo al que entra el fluido" });
    part(cv, box(4.0, 3.4, 2.4, 0.06), { tone: 'lo', name: "Volumen de control", mat: glassMat(0.12), pos: [X + 2.0, y0, 0] });
    dashedBox(cv, [X, y0 - 1.9], [X + 4.0, y0 + 1.9], 1.3);
    const qg = asm('plug', root, { title: "Una porción de fluido", sub: "masa m, volumen V = mv" });
    const plug = part(qg, xAxis(cyl(R - 0.06, 1.4, 32)), { tone: 'mid', name: "Porción de fluido", mat: shadeMat('blue', { opacity: 0.5 }) }); plug.userData.home = null;
    const ig = asm('imagpiston', root, { title: "El pistón imaginario", sub: "el fluido de atrás, que empuja con fuerza PA" });
    const ip = part(ig, xAxis(cyl(R - 0.04, 0.2, 32)), { pal: 'base', tone: 'mid', name: "Pistón imaginario", mat: shadeMat('base', { opacity: 0.7 }) }); ip.userData.home = null;
    const fa = arrow(ig, 'blue', { r: 0.05, head: 0.24, headR: 0.13, name: "Fuerza PA" });
    labels.push(mark("<i>F</i> = <i>PA</i>", () => V(ip.position.x - 1.0, y0 + 1.2, 0), "vec blue"), mark("superficie de control", () => V(X, y0 + 2.2, 1.3)),
      mark(`<i>w</i><sub>flujo</sub> = <i>Pv</i> = <i>RT</i> = ${f(M.FLOWWORK, 1)} kJ/kg para aire a ${M.FW.T} K`, () => V(X - 3.0, y0 - 1.6, 0)));
    ups.push(s => {
      const u = M.fwU(s.c), a = ends(u, 0.08), x = X - 5.2 + 5.9 * Math.min(u / 0.85, 1);
      plug.position.set(x, y0, 0); plug.material.uniforms.uOpacity.value = 0.5 * a;
      ip.position.set(x - 0.8, y0, 0); ip.material.uniforms.uOpacity.value = 0.7 * a;
      setArrow(fa, tmp.set(x - 2.1, y0, 0), tmp2.set(1.0, 0, 0), a);
    });
  }

  // ---------- 4.3 a nozzle: the air speeds up, and its temperature pays for it ----------
  {
    const X = ST.nozzle, y0 = -1.8, L = 6.0, x0 = X - 5.5;
    const ng = asm('nozzle', root, { title: "Una tobera adiabática", sub: "entalpía convertida en energía cinética" });
    part(ng, xAxis(cyl(0.9, L, 36, 0.32)), { tone: 'lo', name: "Tobera", mat: glassMat(0.18), pos: [x0 + L / 2, y0, 0] });
    const fg = asm('jet', root, { title: "El aire", sub: `${M.NOZ.V1} m/s a la entrada, ${M.NOZ.V2} m/s a la salida` });
    const st = stream(fg, [V(x0, y0, 0), V(x0 + L, y0, 0)], 30, { name: "Aire" });
    // the bead's place along the nozzle from its time in it: dx/dt = V(u), integrated once at build
    const n = 400, tcum = [0]; for (let i = 1; i <= n; i++) tcum.push(tcum[i - 1] + 1 / M.nozV((i - 0.5) / n));
    const place = tau => { const t = tau * tcum[n]; let i = 0; while (i < n && tcum[i + 1] < t) i++; return (i + (t - tcum[i]) / (tcum[i + 1] - tcum[i] || 1)) / n; };
    const B1 = graphBoard(root, { at: [x0, 0.4, 0], x: [0, 1], y: [0, 320], unit: [L, 0.0085], grid: [0.1, 40], ticks: [1, 100] });
    const vg = asm('vcurve', root, { title: "Rapidez a lo largo de la tobera", sub: "aumenta al estrecharse el conducto" });
    curve(B1, vg, M.nozV, 0, 1, { r: 0.035, pal: 'blue', name: "Rapidez" });
    const tg = asm('tcurve', root, { title: "Temperatura a lo largo de la tobera", sub: "baja: h₁ − h₂ = (V₂² − V₁²)/2" });
    curve(B1, tg, u => (M.nozT(u) - 300) * 3.0, 0, 1, { r: 0.035, pal: 'red', name: "Temperatura" });
    const sd = dot(vg, { r: 0.1, pal: 'blue', name: "La rapidez de una porción" }), td = dot(tg, { r: 0.1, pal: 'red', name: "Su temperatura" });
    labels.push(mark("<i>V</i>", () => B1.P(0, M.NOZ.V1).add(V(-0.3, 0.6, 0)), "vec blue"), mark("<i>T</i>", () => B1.P(0, (M.NOZ.T1 - 300) * 3).add(V(-0.3, 0.2, 0)), "vec red"),
      mark(`${M.NOZ.T1} K`, () => B1.P(0, (M.NOZ.T1 - 300) * 3).add(V(0.9, 0.45, 0)), 'tick'), mark(`${f(M.NOZ_T2, 1)} K`, () => B1.P(1, (M.NOZ_T2 - 300) * 3).add(V(0.6, 0, 0)), 'tick'),
      mark(`${M.NOZ.V2} m/s`, () => B1.P(1, M.NOZ.V2).add(V(0.6, 0, 0)), 'tick'), mark(`${M.NOZ.V1} m/s`, () => B1.P(0, M.NOZ.V1).add(V(-0.6, 0.1, 0)), 'tick'));
    ups.push(s => {
      st.set(i => [place((i / 30 + s.c / M.NOZ.run) % 1), 1]);
      const u = place((s.c / M.NOZ.run) % 1);
      putAt(B1, sd, u, M.nozV(u), 0.08); putAt(B1, td, u, (M.nozT(u) - 300) * 3, 0.08);
    });
  }

  // ---------- 4.5 a throttling valve: R-134a flashes as its pressure drops ----------
  {
    const X = ST.valve, y0 = -0.6, R = 0.5;
    const pg = asm('valve', root, { title: "Una válvula de estrangulamiento", sub: "una restricción: gran caída de presión, sin trabajo, sin calor" });
    pipe(pg, V(X - 7, y0, 0), V(X + 6, y0, 0), R, "Tubería");
    part(pg, box(0.16, 0.75, 1.0, 0.03), { pal: 'dark', tone: 'mid', name: "Placa de la válvula", pos: [X - 0.5, y0 + 0.2, 0] });
    part(pg, box(0.5, 0.3, 0.5, 0.03), { pal: 'dark', tone: 'mid', name: "Vástago de la válvula", pos: [X - 0.5, y0 + 0.85, 0] });
    const fg = asm('r134a', root, { title: "R-134a", sub: "entra líquido saturado; sale una mezcla fría de líquido y vapor" });
    const liq = stream(fg, [V(X - 7, y0 - 0.05, 0), V(X - 0.5, y0 - 0.2, 0), V(X + 6, y0 - 0.12, 0)], 46, { name: "R-134a líquido", r: 0.08 });
    const vap = stream(fg, [V(X - 0.5, y0 - 0.25, 0.15), V(X + 6, y0 + 0.2, 0.15)], 18, { pal: 'paper', name: "R-134a vapor", r: 0.12 });
    const p1 = timed([[6.5, 1], [6.5, 2.5]]);
    const th = asm('temps', root, { title: "La caída de temperatura", sub: `de ${f(M.THR_T1, 1)} °C a ${f(M.THR_T2, 1)} °C, con la misma entalpía` });
    const s1 = thermometer(th, X - 4.5, y0 + 1.0, 0, 2.6), s2 = thermometer(th, X + 3.5, y0 + 1.0, 0, 2.6);
    labels.push(mark(`1 · ${M.THR.P1} kPa, ${f(M.THR_T1, 1)} °C`, () => V(X - 4.5, y0 + 4.0, 0)), mark(`2 · ${M.THR.P2} kPa, ${f(M.THR_T2, 1)} °C`, () => V(X + 3.5, y0 + 4.0, 0)),
      mark(`<i>h</i><sub>1</sub> = <i>h</i><sub>2</sub> = ${M.THR_H} kJ/kg`, () => V(X - 0.5, y0 - 1.3, 0)), mark(`<i>x</i><sub>2</sub> = ${f(M.THR_X, 3)}`, () => V(X + 3.5, y0 - 1.0, 0), "vec grey"));
    ups.push(s => {
      liq.set(i => [p1((i / 46 + s.c / M.THR.run) % 1), 1]);
      vap.set(i => { const u = (i / 18 + 2 * s.c / M.THR.run) % 1; return [u, Math.min(u * 6, 1)]; });
      // thermometer columns: height per °C from −40 °C
      s1(0.06 + (M.THR_T1 + 40) * 0.028); s2(0.06 + (M.THR_T2 + 40) * 0.028);
    });
  }

  // ---------- 4.6 a mixing chamber: hot and cold water into one stream ----------
  {
    const X = ST.mixer, y0 = -0.6, R = 0.4;
    const cg = asm('chamber', root, { title: "Una cámara de mezclado", sub: "entran dos corrientes, sale una; aislada" });
    part(cg, box(2.0, 1.8, 1.6, 0.1), { tone: 'lo', name: "Cámara", mat: glassMat(0.18), pos: [X - 1.0, y0, 0] });
    pipe(cg, V(X - 7, y0, 0), V(X - 2.0, y0, 0), R, "Entrada fría");
    pipe(cg, V(X - 1.0, y0 + 5, 0), V(X - 1.0, y0 + 0.9, 0), R, "Entrada caliente");
    pipe(cg, V(X, y0, 0), V(X + 5.5, y0, 0), R * 1.25, "Salida");
    const cold = asm('cold', root, { title: `Agua fría, ${M.MIX.Tc} °C`, sub: `${M.MIX.mc} kg/s` }), hot = asm('hot', root, { title: `Agua caliente, ${M.MIX.Th} °C`, sub: `${f(M.MIX_MH, 2)} kg/s, la incógnita` }), out = asm('mixed', root, { title: `Mezcla, ${M.MIX.T3} °C`, sub: `${f(M.MIX_M3, 2)} kg/s` });
    const sc = stream(cold, [V(X - 7, y0, 0), V(X - 1.0, y0, 0)], 18, { name: "Agua fría" });
    const sh = stream(hot, [V(X - 1.0, y0 + 5, 0), V(X - 1.0, y0, 0)], 15, { pal: 'red', name: "Agua caliente" });
    const so = stream(out, [V(X - 1.0, y0, 0), V(X + 5.5, y0, 0)], 30, { pal: 'paper', name: "Agua mezclada" });
    const bg = asm('mbars', root, { title: "Masa que entra = masa que sale", sub: "kg/s" });
    const bx = [X + 1.4, X + 2.6, X + 3.8], K = 4.0;
    energyBars(bg, bx, y0 + 1.6, { k: K, pals: ['blue', 'red', 'dark'], names: ["Fría", "Caliente", "Salida"] })([M.MIX.mc, M.MIX_MH, M.MIX_M3]);
    labels.push(...[M.MIX.mc, M.MIX_MH, M.MIX_M3].map((v, i) => mark(f(v, 2), () => V(bx[i], y0 + 1.6 + v * K + 0.35, 0.5), 'tick')),
      mark(`${M.MIX.Tc} °C`, () => V(X - 5, y0 + 0.9, 0), "vec blue"), mark(`${M.MIX.Th} °C`, () => V(X - 0.1, y0 + 3.8, 0), "vec red"), mark(`${M.MIX.T3} °C`, () => V(X + 3.0, y0 - 0.95, 0)));
    ups.push(s => {
      const u = s.c / M.MIX.run;
      sc.set(i => [(i / 18 + u * 2) % 1, 1]); sh.set(i => [(i / 15 + u * 2) % 1, 1]); so.set(i => [(i / 30 + u * 2) % 1, 1]);
    });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
