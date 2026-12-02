// The figure: one scene per idea, spread along +x. Earth cut open to its layers; seismic rays from one earthquake with
// the shadow zones they leave; a slice of mantle turning over under moving plates; the three kinds of plate boundary;
// and a plate carrying volcanic islands away from a hot spot while erosion wears them down.
// Colour code: red for what the page is about (the core, S waves, rising hot rock, the plates' motion, the hot spot),
// blue for a second quantity (P waves, sinking cold rock, the sea).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, D2R, mark, mover, ends, ring, slab, tube, path } from '../es.js';
import * as M from './model.js';

export const ST = { layers: 0, seismic: 28, convect: 56, bounds: 84, hotspot: 114 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 20, 14);

  // ---------- 5.1 Earth cut open (a wedge removed, radii to scale) ----------
  {
    const x0 = ST.layers, R = 4.5, s = R / M.R_E, pals = { crust: 'dark', mantle: 'base', outer: 'red', inner: 'paper' };
    M.LAYERS.forEach((L, i) => {
      const g = asm(L.key, root, { title: L.name, sub: `de ${L.top.toLocaleString('en-US')} a ${L.bot.toLocaleString('en-US')} km de profundidad: ${L.state}` });
      const r1 = (M.R_E - L.top) * s, r0 = (M.R_E - L.bot) * s;
      // the crust is too thin to see at this scale: drawn 4 times thicker
      const r0d = L.key === 'crust' ? R - 4 * L.bot * s : r0;
      const r1d = L.key === 'mantle' ? R - 4 * M.LAYERS[0].bot * s : r1;
      part(g, ring(Math.max(r0d, 0), r1d, 1.2 + 0.25 * i, 96), { pal: pals[L.key], tone: 'mid', pos: [x0, 0, 0], name: L.name, ex: [0, 0, 0.5 * i] });
      const rm = (Math.max(r0d, 0) + r1d) / 2;
      labels.push(mark(L.name.toLowerCase(), () => V(x0 + rm * Math.cos(0.6), rm * Math.sin(0.6), 0.8 + 0.15 * i), L.key === 'outer' ? 'board' : 'tick'));
    });
    for (const d of [0, 2890, 5150, 6371]) labels.push(mark(`${d.toLocaleString('en-US')} km`, () => V(x0 + (M.R_E - d) * s * Math.cos(Math.PI + 0.25) - 0.1, (M.R_E - d) * s * Math.sin(Math.PI + 0.25) - 0.25, 0.9), 'tick'));
    // the outer core's liquid iron churning (it makes Earth's magnetic field)
    const ch = asm('dynamo', root, { title: "Hierro líquido en agitación", sub: "las corrientes del núcleo externo producen el campo magnético de la Tierra" });
    const flecks = [...Array(14)].map((_, i) => ({ m: mover(ch, ball, { pal: 'red', tone: 'hi', name: "Hierro líquido en movimiento" }), r: (M.CMB_R - 600 + 900 * ((i * 37) % 10) / 10) * s, a: TAU * i / 14 }));
    ups.push(st => { const u = M.frac(st.c / M.LAYER.run); flecks.forEach((F, i) => { const a = F.a + TAU * u * (i % 2 ? 1 : -1); F.m.position.set(x0 + F.r * Math.cos(a), F.r * Math.sin(a), 1.0); F.m.scale.setScalar(0.07); }); });
  }

  // ---------- 5.2 seismic rays and shadow zones (schematic paths) ----------
  {
    const x0 = ST.seismic, R = 4.5, rc = R * M.CMB_R / M.R_E, at = deg => V(x0 + R * Math.sin(deg * D2R), R * Math.cos(deg * D2R), 0);
    const ea = asm('globe', root, { title: "La Tierra en corte transversal", sub: "manto y corteza (pálidos) alrededor del núcleo externo líquido (rojo)" });
    part(ea, ring(rc, R, 0.3, 96), { pal: 'base', tone: 'mid', pos: [x0, 0, -0.2], name: "Manto" });
    part(ea, ring(0, rc, 0.32, 96), { pal: 'red', tone: 'lo', pos: [x0, 0, -0.2], name: "Núcleo", mat: shadeMat('red', { opacity: 0.55 }) });
    const quake = asm('quake', root, { title: "El sismo", sub: "las ondas P y S se propagan desde el foco" });
    part(quake, new THREE.OctahedronGeometry(0.3), { pal: 'ink', tone: 'hi', pos: at(0).toArray(), name: "Foco" });
    // straight-chord rays through the mantle for the stations reached, sagging a little as real rays curve
    const chord = deg => { const a = at(0), b = at(deg), m = a.clone().lerp(b, 0.5), sag = 0.12 * deg / 100; return [a, m.clone().lerp(V(x0, 0, 0), sag), b].map(p => p.setZ(0.25)); };
    const sw = asm('swave', root, { title: "Ondas S", sub: "ondas de corte: no pueden cruzar el núcleo externo líquido" });
    const pw = asm('pwave', root, { title: "Ondas P", sub: "ondas de compresión: pasan por sólidos y líquidos, curvadas por el núcleo" });
    const rays = [];
    M.RAYS_MANTLE.forEach(d => { const pts = chord(d); tube(pw, pts.map(p => p.clone().setZ(0.22)), { r: 0.02, pal: 'blue', tone: 'lo', name: "Trayectoria de la onda P" }); rays.push({ p: path(pts), kind: 'P', m: mover(pw, ball, { pal: 'blue', tone: 'hi', name: "Onda P" }) }, { p: path(pts), kind: 'S', m: mover(sw, ball, { pal: 'red', tone: 'hi', name: "Onda S" }) }); });
    // P rays bent through the core to the far side: in at 0.32 of the way round, out at 0.68 (schematic)
    const pol = (deg, r) => V(x0 + r * Math.sin(deg * D2R), r * Math.cos(deg * D2R), 0.25);
    M.RAYS_CORE.forEach(d => {
      const pts = [pol(0, R), pol(0.32 * d, rc), pol(0.68 * d, rc), pol(d, R)];
      tube(pw, pts.map(p => p.clone().setZ(0.22)), { r: 0.02, pal: 'blue', tone: 'lo', name: "Trayectoria de la onda P por el núcleo" });
      rays.push({ p: path(pts), kind: 'P', m: mover(pw, ball, { pal: 'blue', tone: 'hi', name: "Onda P" }) });
    });
    // shadow zones on the surface: no S beyond 104°, no direct P from 104° to 140° (both sides)
    const sh = asm('shadow', root, { title: "Las zonas de sombra", sub: `ninguna onda S más allá de ${M.SHADOW.s}°; ninguna onda P directa de ${M.SHADOW.p0}° a ${M.SHADOW.p1}°` });
    for (const sd of [1, -1]) { const [a0, a1] = sd > 0 ? [Math.PI / 2 - M.SHADOW.p1 * D2R, Math.PI / 2 - M.SHADOW.p0 * D2R] : [Math.PI / 2 + M.SHADOW.p0 * D2R, Math.PI / 2 + M.SHADOW.p1 * D2R];
      part(sh, ring(R + 0.12, R + 0.32, 0.3, 48, a0, a1), { pal: 'blue', tone: 'mid', pos: [x0, 0, 0], name: "Zona de sombra de las ondas P" }); }
    part(sh, ring(R + 0.36, R + 0.56, 0.3, 64, Math.PI / 2 + M.SHADOW.s * D2R, Math.PI / 2 + (360 - M.SHADOW.s) * D2R), { pal: 'red', tone: 'mid', pos: [x0, 0, 0], name: "Zona de sombra de las ondas S" });
    ups.push(s => { const u = M.waveU(s.c); rays.forEach(Rr => { const v = Rr.kind === 'S' ? u * 0.6 / 0.85 : u / 0.85; Rr.p.at(Math.min(v, 1), Rr.m.position); Rr.m.scale.setScalar(0.13 * ends(u, 0.05) * (v <= 1.02 ? 1 : 0)); }); });
    labels.push(mark('earthquake', () => at(0).add(V(0, 0.6, 0)), 'board'), mark(`${M.SHADOW.s}°`, () => at(M.SHADOW.s).multiplyScalar(1).add(V(0.6, 0, 0)), 'tick'), mark(`${M.SHADOW.p1}°`, () => at(M.SHADOW.p1).add(V(0.6, -0.2, 0)), 'tick'),
      mark("Sombra de las ondas S", () => at(180).add(V(0, -0.85, 0)), 'tick'), mark("sombra P", () => at(-122).add(V(-0.9, 0, 0)), 'tick'));
  }

  // ---------- 5.3 the mantle turning over beneath the plates ----------
  {
    const x0 = ST.convect, W = 12, H = 5, D = 2.4, yb = -3.3;
    const mt = asm('mantle2', root, { title: "El manto", sub: "roca sólida que fluye unos centímetros al año" });
    part(mt, box(W, H, D), { pal: 'base', tone: 'faint', pos: [x0, yb + H / 2, 0], name: "Manto", mat: shadeMat('base', { opacity: 0.5 }) });
    part(mt, box(W, 0.6, D + 0.1), { pal: 'red', tone: 'lo', pos: [x0, yb - 0.3, 0], name: "Núcleo caliente debajo", mat: shadeMat('red', { opacity: 0.35 }) });
    // two rolls: rising in the middle, sinking at the edges
    const loop = (cx, sense) => { const pts = []; for (let i = 0; i < 64; i++) { const t = TAU * i / 64; pts.push(V(cx + 2.5 * Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.6, yb + H / 2 + 1.9 * Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 0.6 * sense, 0)); } return pts; };
    const cv = asm('cells', root, { title: "Convección", sub: "la roca caliente sube, se extiende, se enfría y se hunde" });
    const rolls = [[x0 - 2.8, 1], [x0 + 2.8, -1]].map(([cx, sn]) => { const pts = loop(cx, sn); tube(cv, [...pts, pts[0]].map(p => p.clone().setZ(D / 2 + 0.02)), { r: 0.025, pal: 'dark', tone: 'lo', name: "Flujo" }); return { p: path([...pts, pts[0]]), cx }; });
    const blobs = [];
    rolls.forEach(Rl => { for (let i = 0; i < 8; i++) blobs.push({ Rl, ph: i / 8, m: mover(cv, ball, { pal: 'dark', tone: 'hi', name: "Roca" }) }); });
    // the plates riding on top, carried apart over the rising limb
    const pl = asm('plates2', root, { title: "Placas", sub: "se separan donde sube la roca caliente, son jaladas hacia abajo donde se hunden las placas frías" });
    part(pl, box(W / 2 - 0.15, 0.4, D), { pal: 'dark', tone: 'mid', pos: [x0 - W / 4 - 0.08, yb + H + 0.2, 0], name: "Placa" }); part(pl, box(W / 2 - 0.15, 0.4, D), { pal: 'dark', tone: 'mid', pos: [x0 + W / 4 + 0.08, yb + H + 0.2, 0], name: "Placa" });
    const am = [arrow(pl, 'red', { name: "Movimiento de la placa" }), arrow(pl, 'red', { name: "Movimiento de la placa" })];
    setArrow(am[0], V(x0 - 0.4, yb + H + 0.9, 0), V(-2, 0, 0)); setArrow(am[1], V(x0 + 0.4, yb + H + 0.9, 0), V(2, 0, 0));
    ups.push(s => { const u = M.frac(s.c / M.CONV.run); blobs.forEach(B => { B.Rl.p.at(M.frac(u + B.ph), B.m.position); B.m.position.z = D / 2 + 0.05; B.m.scale.setScalar(0.16); }); });
    // which way the rock goes: up in the middle (hot), down at the edges (cold)
    const fl = asm('flow', root, { title: "Caliente sube, frío baja", sub: "la roca calentada desde abajo es menos densa y sube" });
    setArrow(arrow(fl, 'red', { name: "Roca caliente que sube" }), V(x0, yb + 0.8, D / 2 + 0.3), V(0, 3.2, 0));
    for (const sd of [1, -1]) setArrow(arrow(fl, 'blue', { name: "Roca fría que se hunde" }), V(x0 + sd * 5.5, yb + H - 0.6, D / 2 + 0.3), V(0, -3.2, 0));
    labels.push(mark("la roca caliente sube", () => V(x0, yb + 1.1, D / 2), 'tick'), mark("la roca fría se hunde", () => V(x0 + 5.3, yb + 4.3, D / 2), 'tick'), mark('core', () => V(x0 - 5, yb - 0.3, D / 2), 'tick'), mark('ridge', () => V(x0, yb + H + 1.4, 0), 'board'));
  }

  // ---------- 5.4 the three kinds of plate boundary ----------
  {
    const x0 = ST.bounds, D = 2.4, th = 0.5;
    const mk = (key, title, sub) => asm(key, root, { title, sub });
    // divergent: two plates parting, magma rising between
    const dv = mk('divergent', "Límite divergente", "las placas se separan; el magma llena el hueco: dorsales y valles de rift");
    const d1 = mover(dv, box(2.4, th, D), { pal: 'paper', tone: 'mid', name: "Placa" }), d2 = mover(dv, box(2.4, th, D), { pal: 'paper', tone: 'mid', name: "Placa" });
    const mg = part(dv, box(0.3, th, D - 0.05), { pal: 'red', tone: 'hi', pos: [x0 - 6.5, 0, 0], name: "Magma" });
    // convergent: an oceanic plate diving under a continental one
    const cvg = mk('convergent', "Límite convergente", "las placas chocan; una se hunde (subducción) o ambas se pliegan en montañas");
    part(cvg, slab([[0, 0.25], [2.6, 0.25], [2.6, 1.2], [0.3, 1.2]], D), { pal: 'dark', tone: 'mid', pos: [x0 + 0.1, -0.5, 0], name: "Placa continental" });
    const sub = mover(cvg, box(3.2, th, D - 0.1), { pal: 'paper', tone: 'mid', name: "Placa oceánica" });
    // transform: two plates sliding past along a fault, seen from above
    const tf = mk('transform', "Límite transformante", "las placas se deslizan una junto a otra: fallas y sismos, sin corteza creada ni perdida");
    const t1 = mover(tf, box(2.4, th, D / 2 - 0.05), { pal: 'paper', tone: 'mid', name: "Placa" }), t2 = mover(tf, box(2.4, th, D / 2 - 0.05), { pal: 'base', tone: 'mid', name: "Placa" });
    const strip1 = mover(tf, box(0.12, th + 0.02, D / 2 - 0.05), { pal: 'red', tone: 'hi', name: "Un camino que cruza la falla" }), strip2 = mover(tf, box(0.12, th + 0.02, D / 2 - 0.05), { pal: 'red', tone: 'hi', name: "Un camino que cruza la falla" });
    const arr = [...Array(6)].map(() => arrow(root, 'red', { name: "Movimiento de la placa" }));
    ups.push(s => {
      const u = M.boundU(s.c), g = M.BOUND.slide * u, f = ends(u, 0.06);
      d1.position.set(x0 - 6.5 - 1.35 - g / 2, 0, 0); d2.position.set(x0 - 6.5 + 1.35 + g / 2, 0, 0); mg.scale.set(1 + g / 0.3, 1, 1);
      const a = 0.45, sx = x0 - 1.4 + g * Math.cos(a); sub.position.set(sx, -0.05 - g * Math.sin(a) - 0.05, 0); sub.rotation.z = -a * Math.min(1, 0.4 + g);
      t1.position.set(x0 + 6.5 + g / 2 - 0.4, 0, -D / 4); t2.position.set(x0 + 6.5 - g / 2 + 0.4, 0, D / 4);
      strip1.position.set(x0 + 6.5 + g / 2, 0.02, -D / 4); strip2.position.set(x0 + 6.5 - g / 2, 0.02, D / 4);
      setArrow(arr[0], V(x0 - 7.4, 0.7, 0), V(-1, 0, 0), f); setArrow(arr[1], V(x0 - 5.6, 0.7, 0), V(1, 0, 0), f);
      setArrow(arr[2], V(x0 - 2.6, 0.7, 0), V(1, 0, 0), f); setArrow(arr[3], V(x0 + 2.8, 1.2, 0), V(-0.6, 0, 0), f);
      setArrow(arr[4], V(x0 + 6.0, 0.6, -D / 4), V(1, 0, 0), f); setArrow(arr[5], V(x0 + 7.0, 0.6, D / 4), V(-1, 0, 0), f);
    });
    labels.push(mark('divergent', () => V(x0 - 6.5, 1.6, 0), 'board'), mark('convergent', () => V(x0, 2.1, 0), 'board'), mark('transform', () => V(x0 + 6.5, 1.6, 0), 'board'),
      mark('magma', () => V(x0 - 6.5, -0.7, D / 2), 'tick'), mark('trench', () => V(x0 - 0.1, -0.6, D / 2), 'tick'), mark('fault', () => V(x0 + 6.5, -0.6, D / 2), 'tick'));
  }

  // ---------- 5.5 a plate carrying islands off a hot spot, erosion wearing them down ----------
  {
    const x0 = ST.hotspot, H = M.HOT, D = 3, W = 14, yp = -0.6;
    const pl = asm('plate5', root, { title: "Una placa oceánica", sub: `que se mueve sobre el punto caliente a cerca de ${M.RATE.toFixed(1)} cm al año` });
    part(pl, box(W, 0.6, D), { pal: 'dark', tone: 'mid', pos: [x0, yp, 0], name: "Placa oceánica" });
    const sea = asm('sea5', root, { title: "El mar", sub: "las islas se hunden bajo ella conforme envejecen, se enfrían y se erosionan" });
    part(sea, box(W, 0.05, D, 0.01), { pal: 'blue', tone: 'lo', pos: [x0, yp + 0.95, 0], name: "Superficie del mar", mat: shadeMat('blue', { opacity: 0.35 }) });
    const hs = asm('plume', root, { title: "El punto caliente", sub: "una columna de manto caliente que se queda fija mientras la placa se mueve" });
    part(hs, cyl(0.6, 3.2, 24, 0.9), { pal: 'red', tone: 'mid', pos: [x0 + W / 2 - 2, yp - 1.9, 0], name: "Columna del manto", mat: shadeMat('red', { opacity: 0.6 }) });
    const isl = asm('islands', root, { title: "Islas volcánicas", sub: "construidas sobre el punto caliente, luego arrastradas y desgastadas" });
    const cones = [...Array(H.islands)].map((_, i) => ({ i, m: mover(isl, new THREE.ConeGeometry(1, 1, 32), { pal: 'paper', tone: 'mid', name: "Isla volcánica" }) }));
    ups.push(s => {
      const u = M.frac(s.c / H.run);
      cones.forEach(C => {
        const age = C.i + u, x = x0 + W / 2 - 2 - age * H.spacing, grow = M.smooth(age / 0.5), wear = Math.max(0.15, 1 - 0.2 * age);
        const h = 2.2 * grow * wear, r = 1.0 * grow * (0.8 + 0.08 * age);
        C.m.visible = x > x0 - W / 2 + r && h > 0.02; C.m.scale.set(r, h, r); C.m.position.set(x, yp + 0.3 + h / 2 - 0.12 * age, 0);
      });
    });
    const mv = asm('motion5', root, { title: "Movimiento de la placa", sub: "la cadena señala el rumbo en que se ha movido la placa" });
    setArrow(arrow(mv, 'ink', { name: "Movimiento de la placa" }), V(x0 + 2, yp + 3.2, 0), V(-3, 0, 0));
    labels.push(mark("punto caliente", () => V(x0 + W / 2 - 2, yp - 3.8, 0), 'board'), mark('youngest', () => V(x0 + W / 2 - 2, yp + 2.9, 0), 'tick'), mark("el más antiguo, desgastado", () => V(x0 - W / 2 + 2.2, yp + 1.7, 0), 'tick'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
