// The figure: five scenes along x. An airplane sending out sound waves as its Mach number climbs past 1, the waves
// crowding into a Mach cone; the isentropic ratios against Mach number; a normal shock in a duct, the air behind it
// slower and packed closer; a converging–diverging nozzle with its air going supersonic past the throat; a wedge in a
// supersonic stream with its two oblique shocks. Red: shocks, the Mach cone, supersonic air. Blue: subsonic air and
// the sound waves. Metres, y up; air speeds drawn slowed down (stated per scene); numbers from model.js.
import * as THREE from 'three';
import { part, arrow, setArrow, shadeMat, lines, V } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, putAt } from '../kit.js';
import { dots, plane, polyline } from '../aero.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const ST = { cone: 0, isentropic: 24, normal: 46, nozzle: 68, oblique: 92 };
const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = 0;
  const label = (cls, html, at, text) => labels.push({ cls, html, at, text });

  // =====================================================================================
  // 0 · sound waves from an airplane whose Mach number climbs from 0.5 to 2.2 and back (drawn in the airplane's frame)
  { const X = ST.cone, src = V(X + 2.4, 1.8, 0), aW = 0.42, C = M.CONE;   // aW: the speed of sound, drawn (m per s)
    const g = asm('cone', root, { title: "Sonido de un avión en movimiento", sub: "más rápido que su propio sonido: un cono de Mach" });
    const pl = plane(g, { s: 0.9 }); pl.position.copy(src);
    const rings = Array.from({ length: C.n }, () => { const m = lines(root, (() => { const c = []; const n = 120; for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n; c.push(Math.cos(a), Math.sin(a), 0, Math.cos(b), Math.sin(b), 0); } return c; })(), COLOR.blue, 0.999); return m; });
    const coneL = [rod(g, { r: 0.02, pal: 'red', tone: 'hi', name: "Cono de Mach" }), rod(g, { r: 0.02, pal: 'red', tone: 'hi', name: "Cono de Mach" })];
    updates.push(c => {
      const Mn = M.coneM(c), last = Math.floor(c / C.every) * C.every;
      rings.forEach((m, k) => { const t0 = last - k * C.every, age = c - t0, r = aW * age;
        // the air carries each wave back: the airplane's distance flown since the wave left
        const back = aW * (M.sweepInt(c, C.lo, C.hi, C.T) - M.sweepInt(t0, C.lo, C.hi, C.T));
        m.position.set(src.x - back, src.y, 0); m.scale.set(Math.max(r, 1e-3), Math.max(r, 1e-3), 1); m.material.opacity = Math.max(0, 1 - age / (C.n * C.every)); });
      const mu = M.machAngle(Mn), L = 5.5;
      for (const [k, s] of [[0, 1], [1, -1]]) { coneL[k].visible = Mn > 1.0; if (Mn > 1.0) setRod(coneL[k], src, src.clone().add(V(-L * Math.cos(mu), s * L * Math.sin(mu), 0))); }
    });
    label("vec red", '', () => src.clone().add(V(-0.2, 1.0, 0)), () => { const Mn = M.coneM(now); return `<i>M</i> = ${f(Mn, 2)}${Mn > 1 ? ` · μ = ${f(M.machAngle(Mn) / M.DEG, 1)}°` : ''}`; });
  }

  // =====================================================================================
  // 1 · the isentropic ratios: T/T₀, p/p₀, ρ/ρ₀ against M
  { const X = ST.isentropic;
    const B = graphBoard(root, { at: [X - 3, 0.4, 0], x: [0, 3], y: [0, 1], unit: [2.0, 3.6], grid: [0.1, 0.05], ticks: [0.5, 0.25] });
    labels.push(...B.tickLabels({ xName: "<i>M</i>", yName: "estática / estancamiento" }));
    const g = asm('isentropic', root, { title: "Las relaciones isentrópicas", sub: "cuánto se comprime el aire" });
    curve(B, g, m => 1 / M.T0T(m), 0, 3, { r: 0.028, pal: 'red', name: "T/T₀" });
    curve(B, g, m => 1 / M.p0p(m), 0, 3, { r: 0.028, name: "p/p₀" });
    curve(B, g, m => 1 / M.r0r(m), 0, 3, { r: 0.028, pal: 'blue', name: "ρ/ρ₀" });
    const m3 = rod(g, { r: 0.01, pal: 'dark', tone: 'mid', name: "M = 0.3" }); setRod(m3, B.P(0.3, 0, 0.02), B.P(0.3, 1, 0.02));
    label('mark', "<i>M</i> = 0.3", () => B.P(0.33, 1.04));
    label("vec red", "<i>T</i>/<i>T</i><sub>0</sub>", () => B.P(2.4, 1 / M.T0T(2.4) + 0.06));
    label("vec blue", "ρ/ρ<sub>0</sub>", () => B.P(1.25, 1 / M.r0r(1.25) + 0.05));
    label('vec', "<i>p</i>/<i>p</i><sub>0</sub>", () => B.P(0.95, 1 / M.p0p(0.95) - 0.1));
    const ds = [['red', M.T0T], ['ink', M.p0p], ['blue', M.r0r]].map(([pal, fn]) => [dot(g, { pal, r: 0.07, name: "Este número de Mach" }), fn]);
    updates.push(c => { const m = M.isenM(c); for (const [d, fn] of ds) putAt(B, d, m, 1 / fn(m)); });
  }

  // =====================================================================================
  // 2 · a normal shock in a duct at M₁ = 2: the air slows and packs 2.67 times closer
  { const X = ST.normal, N = M.NORMAL, R = 0.55, Y = 1.6, k = N.k, d1 = 0.3, L1 = 3.0;
    const u1 = N.u1 * k, u2 = N.u2 * k, d2 = d1 * N.s.u, n2 = Math.round(3.0 / d2), L2 = n2 * d2;
    const g = asm('normal', root, { title: "Una onda de choque normal", sub: "de supersónico a subsónico en una fracción de micrómetro" });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, L1 + L2, 48, 1, true).rotateZ(Math.PI / 2), shadeMat('paper', { opacity: 0.18 }));
    wall.position.set(X + (L2 - L1) / 2, Y, 0); wall.userData = { noEdge: true }; g.add(wall);
    for (const sg of [1, -1]) polyline(g, [V(X - L1, Y + sg * R, 0), V(X + L2, Y + sg * R, 0)], COLOR.ink);
    part(g, new THREE.CylinderGeometry(R * 0.99, R * 0.99, 0.03, 48).rotateZ(Math.PI / 2), { pal: 'red', tone: 'hi', pos: [X, Y, 0], name: "Choque", mat: shadeMat('red', { opacity: 0.5 }) });
    const D = dots(root, 600, { r: 0.03 }), lanes = [];
    for (let i = 0; i < 9; i++) { const a = 2 * Math.PI * i / 9, r = i % 2 ? 0.25 : 0.4; lanes.push([r * Math.cos(a), r * Math.sin(a)]); } lanes.push([0, 0]);
    updates.push(c => { D.begin();
      lanes.forEach(([y, z], j) => { const ph = j * 0.37 * d1;
        for (let i = 0; i < L1 / d1; i++) D.put(X - L1 + ((u1 * c + ph + i * d1) % L1), Y + y, z);
        for (let i = 0; i < n2; i++) D.put(X + ((u2 * c + ph * N.s.u + i * d2) % L2), Y + y, z); });
      D.end(); });
    setArrow(arrow(g, 'blue', { r: 0.025, head: 0.14, headR: 0.06, name: "Velocidad antes del choque" }), V(X - 2.6, Y + 0.95, 0), V(N.u1 * 0.003, 0, 0));
    setArrow(arrow(g, 'blue', { r: 0.025, head: 0.14, headR: 0.06, name: "Velocidad después del choque" }), V(X + 0.6, Y + 0.95, 0), V(N.u2 * 0.003, 0, 0));
    label("vec blue", `<i>M</i><sub>1</sub> = ${N.M1}, ${f(N.u1, 0)} m/s`, () => V(X - 2.0, Y + 1.3, 0));
    label("vec blue", `<i>M</i><sub>2</sub> = ${f(N.s.M2, 3)}, ${f(N.u2, 0)} m/s`, () => V(X + 1.3, Y + 1.3, 0));
    label("vec red", 'shock', () => V(X, Y - 0.85, 0));
  }

  // =====================================================================================
  // 3 · a converging–diverging nozzle, 1 m of nozzle per unit x, drawn 2.4 m per unit; the air slowed 400 times
  { const X = ST.nozzle, ux = 2.4, rs = 0.45, Y = 1.8, slow = 400, N = M.NOZ;
    const wx = x => X - 1.0 + x * ux, rOf = x => rs * Math.sqrt(M.nozA(x));
    const g = asm('nozzle', root, { title: "Una tobera convergente-divergente", sub: "entra subsónico, sónico en la garganta, sale supersónico" });
    const prof = []; for (let i = 0; i <= 80; i++) { const x = N.x0 + (N.x1 - N.x0) * i / 80; prof.push(new THREE.Vector2(rOf(x), wx(x) - X)); }
    const wall = new THREE.Mesh(new THREE.LatheGeometry(prof, 64).rotateZ(-Math.PI / 2), shadeMat('paper', { opacity: 0.3 }));
    wall.position.set(X, Y, 0); wall.userData = { noEdge: true }; g.add(wall);
    for (const sg of [1, -1]) polyline(g, prof.map(q => V(X + q.y, Y + sg * q.x, 0)), COLOR.ink);
    const throat = rod(g, { r: 0.012, pal: 'ink', tone: 'hi', name: "Garganta, A*" }); setRod(throat, V(wx(0), Y - rs, 0.02), V(wx(0), Y + rs, 0.02));
    const sub = dots(root, 500, { r: 0.026 }), sup = dots(root, 500, { pal: 'red', r: 0.026 }), nT = 36, dT = M.NOZ_TAB.T / nT;
    const lanes = [[0, 0], [0.6, 0], [-0.6, 0], [0, 0.6], [0, -0.6], [0.42, 0.42], [-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42]];
    updates.push(c => { sub.begin(); sup.begin(); const t = c / slow;
      lanes.forEach(([a, b], j) => { for (let i = 0; i < nT; i++) { const x = M.nozX(((t + (i + j * 0.29) * dT) % M.NOZ_TAB.T)); if (x === null) continue;
        const r = rOf(x); (x > 0 ? sup : sub).put(wx(x), Y + a * r, b * r); } });
      sub.end(); sup.end(); });
    label('mark', `<i>M</i> de entrada = ${f(N.Mi, 2)}`, () => V(wx(N.x0), Y + rOf(N.x0) + 0.25, 0));
    label('mark', "<i>M</i> en la garganta = 1", () => V(wx(0), Y + rs + 0.35, 0));
    label("vec red", `<i>M</i> de salida = ${f(N.Me, 2)}`, () => V(wx(N.x1), Y + rOf(N.x1) + 0.25, 0));
    // A/A* against M beside it
    const B = graphBoard(root, { at: [X + 2.5, 0.5, 0], x: [0, 3], y: [0, 4], unit: [1.0, 0.7], grid: [0.25, 0.5], ticks: [1, 1] });
    labels.push(...B.tickLabels({ xName: "<i>M</i>", yName: "<i>A</i>/<i>A</i>*" }));
    curve(B, g, m => M.areaRatio(m), 0.15, 3, { r: 0.025, name: "A/A* contra M" });
    const d = dot(g, { pal: 'red', r: 0.07, name: "Un punto en la tobera" });
    updates.push(c => { const x = N.x0 + (N.x1 - N.x0) * M.sweep(c, 0, 1, 16) ; putAt(B, d, M.nozM(x), M.nozA(x)); });
  }

  // =====================================================================================
  // 4 · a 10° wedge in a supersonic stream: two oblique shocks, the air turned parallel to the faces
  { const X = ST.oblique, apex = V(X - 1.4, 1.6, 0), Lw = 3.2, th = M.WEDGE.theta, u1 = 1.2, dt = 0.25;
    const g = asm('oblique', root, { title: "Ondas de choque oblicuas en una cuña", sub: "el aire se desvía θ en un choque con ángulo β" });
    const sh = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(Lw, Lw * Math.tan(th)), new THREE.Vector2(Lw, -Lw * Math.tan(th))]);
    part(g, new THREE.ExtrudeGeometry(sh, { depth: 1.0, bevelEnabled: false }).translate(0, 0, -0.5), { tone: 'hi', pos: apex.toArray(), name: "cuña de 10°" });
    const shocks = [1, -1].map(() => part(g, new THREE.BoxGeometry(1, 0.025, 1.0), { pal: 'red', tone: 'hi', name: "Onda de choque oblicua", mat: shadeMat('red', { opacity: 0.6 }) }));
    shocks.forEach(s => { s.userData.home = null; });
    const D = dots(root, 900, { r: 0.028 }), Dr = dots(root, 900, { pal: 'red', r: 0.028 }), rowsY = Array.from({ length: 8 }, (_, i) => 0.12 + 0.24 * i), x0 = apex.x - 2.6, x1 = apex.x + Lw + 1.4, n = 40;
    updates.push(c => {
      const Mn = M.wedgeM(c), o = M.oblique(Mn, th), b = o.beta, u2 = u1 * o.M2 / Mn * Math.sqrt(o.T);
      shocks.forEach((s, k) => { const sg = k ? -1 : 1, L = 3.6; s.scale.x = L; s.position.copy(apex).add(V(L / 2 * Math.cos(b), sg * L / 2 * Math.sin(b), 0)); s.rotation.z = sg * b; });
      D.begin(); Dr.begin();
      for (const sg of [1, -1]) for (const y0 of rowsY) { const xs = apex.x + y0 / Math.tan(b), ts = (xs - x0) / u1;
        for (let i = 0; i < n; i++) { const age = ((c + i * dt) % (n * dt)); let x, y;
          if (age < ts) { x = x0 + u1 * age; y = y0; } else { const s = u2 * (age - ts); x = xs + s * Math.cos(th); y = y0 + s * Math.sin(th); }
          if (x > x1) continue; (age < ts ? D : Dr).put(x, apex.y + sg * y, 0.3); } }
      D.end(); Dr.end(); });
    label("vec red", '', () => apex.clone().add(V(2.6, 2.2, 0)), () => { const Mn = M.wedgeM(now), o = M.oblique(Mn, th); return `<i>M</i><sub>1</sub> = ${f(Mn, 2)} · β = ${f(o.beta / M.DEG, 1)}°`; });
    label('mark', `θ = ${f(th / M.DEG, 0)}°`, () => apex.clone().add(V(1.0, 0.0, 0.6)));
  }

  return { labels, update(s) { now = s.c; for (const u of updates) u(s.c); } };
}
