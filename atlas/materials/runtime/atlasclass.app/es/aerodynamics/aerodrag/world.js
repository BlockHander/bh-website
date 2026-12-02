// The figure: six scenes along x. A square plate face-on and edge-on in the same wind, their drag as red arrows; the
// boundary layer along a plate (drawn 40 times thicker), velocity profiles and a probe sliding down it; friction
// coefficient against Reynolds number; a cylinder in ideal flow and in real, separated flow with its pressure arrows;
// a streamlined strut beside a wire with about the same drag; the drag crisis of a sphere.
// Red: drag, and the thing the page is about. Blue: the air and its velocity. Metres, y up; numbers from model.js.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, lines, V } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, putAt } from '../kit.js';
import { airfoilSolid, airStream, dots } from '../aero.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { kinds: 0, layer: 22, cf: 44, separation: 66, streamline: 88, crisis: 110 };
const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const L10 = Math.log10;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = 0;
  const label = (cls, html, at, text) => labels.push({ cls, html, at, text });
  const red = (parent, name, s = 1) => arrow(parent, 'red', { r: 0.026 * s, head: 0.14 * s, headR: 0.06 * s, name });
  const blueA = (parent, name = "Velocidad", s = 1) => arrow(parent, 'blue', { r: 0.012 * s, head: 0.07 * s, headR: 0.03 * s, name });
  // straight rows of air dots moving at v (world m/s), wrapping every `span`; rows: [y, z]
  function rows(parent, x0, span, rowsYZ, v, gap = 0.3, skip) {
    const D = dots(parent, rowsYZ.length * Math.ceil(span / gap) + 4, { r: 0.025 }), n = Math.ceil(span / gap);
    return c => { D.begin(); for (const [y, z] of rowsYZ) for (let i = 0; i < n; i++) { const x = x0 + ((i * gap + v * c) % (n * gap)); if (!skip?.(x, y)) D.put(x, y, z); } D.end(); };
  }

  // =====================================================================================
  // 0 · one square plate face-on, one edge-on, in the same 5 m/s wind
  { const X = ST.kinds, P = M.PLATE, kD = 0.08;   // drag arrows: 8 cm per newton
    const g = asm('kinds', root, { title: "Resistencia de presión y fricción", sub: "la misma placa, dos formas de rodearla" });
    part(g, box(0.02, 1, 1, 0.006), { tone: 'hi', pos: [X - 1.4, 1.5, 0], name: "Placa de frente" });
    part(g, box(1, 0.02, 1, 0.006), { tone: 'hi', pos: [X + 2.0, 1.5, 0], name: "Placa de canto" });
    setArrow(red(g, "Resistencia de presión"), V(X - 1.38, 1.5, 0), V(P.Dn * kD, 0, 0));
    setArrow(red(g, "Resistencia de fricción", 0.6), V(X + 2.5, 1.5, 0), V(Math.max(P.Df * kD * 10, 0.08), 0, 0));
    label("vec red", `resistencia de presión ${f(P.Dn, 1)} N`, () => V(X - 0.3, 1.8, 0));
    label("vec red", `fricción ${f(P.Df, 3)} N`, () => V(X + 2.9, 1.75, 0));
    // wake: a pale region of slow, tumbling air behind the face-on plate
    const wake = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 1.0), shadeMat('dark', { opacity: 0.12 })); wake.position.set(X - 0.65, 1.5, 0); wake.userData = { noEdge: true }; g.add(wake);
    label('mark', 'wake', () => V(X - 0.65, 2.2, 0.5));
    const R = rows(root, X - 4, 8.5, [0.3, 0.6, 2.4, 2.7, 1.5].flatMap(y => [[y, 0.55], [y, -0.55]]), 0.6, 0.3, (x, y) => Math.abs(y - 1.5) < 0.6 && x > X - 1.45 && x < X - 0.05);
    updates.push(c => R(c));
  }

  // =====================================================================================
  // 1 · the boundary layer on the edge-on plate, 1 m long at 5 m/s, drawn 40 times thicker
  { const X = ST.layer, x0 = X - 2.2, Lw = 4.4, k = M.LAYER.stretch, Y = 0.6;   // the plate's 1 m is drawn 4.4 m long
    const wx = x => x0 + x * Lw, wy = y => Y + y * k;
    const g = asm('layer', root, { title: "La capa límite", sub: "sin deslizamiento en la pared; delgada, y crece como √x" });
    part(g, box(Lw, 0.03, 1.0, 0.006), { tone: 'hi', pos: [X, Y - 0.015, 0], name: "Placa" });
    const pts = []; for (let i = 0; i <= 120; i++) { const x = 0.002 + i / 120 * 0.998; pts.push(V(wx(x), wy(M.deltaLam(x)), 0.5)); }
    part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.014, 8), { pal: 'red', tone: 'hi', name: "Borde de la capa límite, δ(x)" });
    // fixed profiles at 0.25, 0.5, 0.75 and 1 m: arrows u(y)
    for (const x of [0.33, 0.67, 1.0]) {
      const d = M.deltaLam(x);
      for (let j = 1; j <= 8; j++) { const y = d * 1.4 * j / 8, u = M.uLam(y / d); setArrow(blueA(g, "Perfil de velocidad"), V(wx(x) - 0.6, wy(y), 0.5), V(0.6 * u, 0, 0)); }
      label('tick', `${x} m`, () => V(wx(x), Y - 0.15, 0.5));
    }
    // a probe sliding down the plate: its profile, live
    const probe = Array.from({ length: 10 }, () => blueA(g, "Perfil de la sonda", 1.3)), bar = rod(g, { r: 0.01, pal: 'red', tone: 'hi', name: "Sonda" });
    updates.push(c => { const x = M.probeX(c), d = M.deltaLam(x);
      probe.forEach((a, j) => { const y = d * 1.5 * (j + 0.5) / 10; setArrow(a, V(wx(x) - 0.7, wy(y), -0.3), V(0.7 * M.uLam(y / d), 0, 0)); });
      setRod(bar, V(wx(x), Y, -0.3), V(wx(x), wy(d), -0.3)); });
    label("vec red", '', () => V(wx(M.probeX(now)) + 0.15, wy(M.deltaLam(M.probeX(now))) + 0.15, -0.3), () => `δ = ${f(M.deltaLam(M.probeX(now)) * 1000, 1)} mm`);
    label("vec blue", "<i>U</i> = 5 m/s afuera", () => V(X - 1.5, Y + 0.65, 0.5));
    label('mark', "alturas × 40", () => V(X + 2.3, Y + 0.65, 0.5));
  }

  // =====================================================================================
  // 2 · friction coefficient against Reynolds number (log scale), laminar, turbulent and a real plate
  { const X = ST.cf;
    const B = graphBoard(root, { at: [X - 1.8 - 4.5 * 1.2, 0.4, 0], x: [4.5, 7.5], y: [0, 8], unit: [1.2, 0.45], grid: [0.5, 0.5], ticks: [1, 2] });   // y: C_f × 1000
    labels.push(...B.tickLabels({ xName: "log<sub>10</sub> <i>Re<sub>L</sub></i>", yName: "<i>C<sub>f</sub></i> × 10³" }));
    const g = asm('cf', root, { title: "Fricción laminar y turbulenta", sub: "la turbulencia roza más fuerte" });
    curve(B, g, L => 1000 * M.cfLam(10 ** L), 4.5, 7.5, { r: 0.025, pal: 'blue', name: "Laminar, 1.328/√Re" });
    curve(B, g, L => 1000 * M.cfTurb(10 ** L), 5.0, 7.5, { r: 0.025, name: "Turbulento, 0.074/Re^0.2" });
    const tr = rod(g, { r: 0.008, pal: 'dark', tone: 'mid', name: "Transición, Re = 5 × 10⁵" }); setRod(tr, B.P(L10(M.RE_CRIT), 0, 0.02), B.P(L10(M.RE_CRIT), 8, 0.02));
    const d = dot(g, { pal: 'red', r: 0.08, name: "Una placa lisa" });
    label("vec blue", 'laminar', () => B.P(4.7, 1000 * M.cfLam(10 ** 4.7) + 0.6));
    label('vec', 'turbulent', () => B.P(6.6, 1000 * M.cfTurb(10 ** 6.6) + 0.7));
    label('mark', 'transition', () => B.P(L10(M.RE_CRIT) + 0.05, 7.5));
    // the two profiles side by side, to the right: the turbulent one fuller near the wall
    const px = X + 3.3, py = 0.7, h = 2.4;
    part(g, box(1.6, 0.02, 0.6, 0.004), { tone: 'mid', pos: [px + 0.5, py - 0.01, 0], name: "Pared" });
    for (const [fn, x, pal, nm] of [[M.uLam, px, 'blue', "Perfil laminar"], [M.uTurb, px + 1.0, 'ink', "Perfil turbulento"]]) {
      for (let j = 0; j < 9; j++) { const e = (j + 0.5) / 9; setArrow(arrow(g, pal, { r: 0.01, head: 0.06, headR: 0.026, name: nm }), V(x - 0.3, py + e * h, 0), V(0.75 * fn(e), 0, 0)); }
    }
    label('mark', 'laminar', () => V(px, py + h + 0.25, 0)); label('mark', 'turbulent', () => V(px + 1.0, py + h + 0.25, 0));
    updates.push(c => { const Re = M.cfRe(c); putAt(B, d, L10(Re), 1000 * M.cfPlate(Re)); });
  }

  // =====================================================================================
  // 3 · a cylinder: ideal flow (left) and real, separated flow with a wake (right)
  { const X = ST.separation, R = 0.8, Y = 1.6, k = 0.28;
    const g = asm('separation', root, { title: "Separación", sub: "la presión no se recupera detrás: resistencia" });
    const F = M.cylFlow(), st = airStream(root, F, Array.from({ length: 10 }, (_, i) => [-8, -2.2 + 0.49 * i]), { T: 16, per: 16, s: R, at: [X - 2.4, Y, 0], zs: [0.55], window: [-4.5, 3.2] });
    updates.push(c => st.set(c));
    for (const [cx, cpFn, nm] of [[X - 2.4, M.cpIdeal, "Flujo ideal"], [X + 2.4, M.cpReal, "Flujo real"]]) {
      part(g, cyl(R, 1.0, 64).rotateX(Math.PI / 2), { tone: 'hi', pos: [cx, Y, 0], name: `Cilindro: ${nm.toLowerCase()}` });
      for (let i = 0; i < 36; i++) { const th = Math.PI * (i + 0.5) / 18 - Math.PI, cp = cpFn(th), n = V(-Math.cos(th), Math.sin(th), 0), P = V(cx, Y, 0.52).addScaledVector(n, R), len = Math.abs(cp) * k;
        const a = arrow(g, cp < 0 ? 'red' : 'ink', { r: 0.009, head: 0.06, headR: 0.026, name: cp < 0 ? "Succión" : "Presión" });
        if (cp < 0) setArrow(a, P, n.clone().multiplyScalar(len)); else setArrow(a, P.clone().addScaledVector(n, len), n.clone().multiplyScalar(-len)); }
    }
    const wk = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.1, R * 0.95, 2.2, 32, 1, true).rotateZ(Math.PI / 2), shadeMat('dark', { opacity: 0.12 })); wk.position.set(X + 2.4 + R + 1.0, Y, 0); wk.userData = { noEdge: true }; g.add(wk);
    setArrow(red(g, "Resistencia del aire"), V(X + 2.4, Y, 0.6), V(1.2, 0, 0));
    label('mark', `ideal: <i>c<sub>d</sub></i> = 0`, () => V(X - 2.4, Y + 1.5, 0.5));
    label('mark', `separado: <i>c<sub>d</sub></i> ≈ ${f(M.CD_REAL, 1)}`, () => V(X + 2.4, Y + 1.5, 0.5));
    label('mark', 'wake', () => V(X + 4.1, Y + 0.95, 0.5));
  }

  // =====================================================================================
  // 4 · a streamlined strut and a round wire about a tenth its thickness: about the same drag
  { const X = ST.streamline, F = M.strutFlow(), s = 0.55, Y = 1.6;
    const out = F.surface(160).map(p => [p.z[0], p.z[1]]), th = (Math.max(...out.map(p => p[1])) - Math.min(...out.map(p => p[1]))) * s;
    const g = asm('streamline', root, { title: "Forma aerodinámica", sub: "un soporte grueso resiste como un alambre delgado" });
    airfoilSolid(g, out, { s, span: 1.0, at: [X - 1.2, Y, 0], pivot: [0, 0], name: "Soporte aerodinámico" });
    const st = airStream(root, F, Array.from({ length: 11 }, (_, i) => [-8, -1.9 + 0.38 * i]), { T: 14, per: 14, s, at: [X - 1.2, Y, 0], zs: [0.55, -0.55], window: [-5.5, 5] });
    updates.push(c => st.set(c));
    const dw = th / M.STRUT.ratio;
    part(g, cyl(dw / 2, 1.0, 24).rotateX(Math.PI / 2), { tone: 'hi', pal: 'ink', pos: [X + 2.6, Y, 0], name: "Alambre redondo" });
    setArrow(red(g, "Resistencia del aire"), V(X - 1.2 + 2.3, Y, 0.6), V(0.7, 0, 0)); setArrow(red(g, "Resistencia del aire"), V(X + 2.6, Y, 0.6), V(0.7, 0, 0));
    label('mark', "un soporte aerodinámico", () => V(X - 1.2, Y + 0.95, 0.5));
    label('mark', "un alambre una décima parte de grueso", () => V(X + 2.6, Y + 0.6, 0.5));
  }

  // =====================================================================================
  // 5 · the drag crisis: C_D of a sphere against Re, smooth and dimpled, and its wake narrowing
  { const X = ST.crisis;
    const B = graphBoard(root, { at: [X - 3.4 - 4.0 * 1.6, 0.4, 0], x: [4, 6.5], y: [0, 0.6], unit: [1.6, 6], grid: [0.25, 0.05], ticks: [0.5, 0.1] });
    labels.push(...B.tickLabels({ xName: "log<sub>10</sub> <i>Re</i>", yName: "<i>C<sub>D</sub></i>" }));
    const g = asm('crisis', root, { title: "La crisis de resistencia", sub: "una capa límite turbulenta se pega por más tiempo" });
    curve(B, g, L => M.cdSmooth(10 ** L), 4, 6.5, { r: 0.03, name: "Esfera lisa (bosquejo de mediciones)" });
    curve(B, g, L => M.cdDimpled(10 ** L), 4, 6.5, { r: 0.022, pal: 'blue', name: "Pelota con hoyuelos (bosquejo)" });
    const d = dot(g, { pal: 'red', r: 0.08, name: "Este número de Reynolds" });
    const gr = rod(g, { r: 0.01, pal: 'dark', tone: 'mid', name: "Una pelota de golf lanzada" }); setRod(gr, B.P(L10(M.GOLF.Re), 0, 0.02), B.P(L10(M.GOLF.Re), 0.6, 0.02));
    label('mark', "tiro de golf", () => B.P(L10(M.GOLF.Re) + 0.05, 0.57));
    label('vec', 'smooth', () => B.P(5.0, 0.51)); label("vec blue", 'dimpled', () => B.P(5.0, 0.27));
    const sx = X + 2.6, Y = 2.0, r = 0.6;
    part(g, new THREE.SphereGeometry(r, 48, 32), { tone: 'hi', pos: [sx, Y, 0], name: "Esfera lisa" });
    const wake = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 32, 1, true).rotateZ(Math.PI / 2).translate(0.5, 0, 0), shadeMat('dark', { opacity: 0.14 })); wake.position.set(sx, Y, 0); wake.userData = { noEdge: true, home: null }; g.add(wake);
    const dr = red(g, "Resistencia del aire");
    updates.push(c => { const Re = M.crisisRe(c), cd = M.cdSmooth(Re); putAt(B, d, L10(Re), cd);
      const w = 0.35 + 0.65 * (cd - 0.1) / 0.37; wake.scale.set(1.8, r * w, r * w); setArrow(dr, V(sx, Y, 0), V(cd * 3, 0, 0)); });
    label("vec red", '', () => V(sx, Y + 0.85, 0), () => `<i>C<sub>D</sub></i> = ${f(M.cdSmooth(M.crisisRe(now)), 2)}`);
  }

  return { labels, update(s) { now = s.c; for (const u of updates) u(s.c); } };
}
