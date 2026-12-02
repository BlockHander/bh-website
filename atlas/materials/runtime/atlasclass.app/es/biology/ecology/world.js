// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for the growth curves and the metabolic curve; paper solids for the choice
// chamber, the energy pyramid, the carbon cycle, the quadrats and the food web.
// Colour code: red for what the page is about (heat lost, the growth rate, the predator, the blight, the invader),
// blue for a second actor (moist paper, energy passed on, the ocean).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, setLineThrough, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { bugs: 0, meta: 24, pyr: 50, carbon: 76, expo: 102, logi: 128, pp: 154, div: 180, web: 204 };
export const PYR_SIDE = M.LEVELS.map((_, i) => 4.6 * (M.levelEnergy(i) / M.NPP) ** (1 / 3));   // volumes to scale
const PYR_Y0 = -4;
export const pyrBase = i => PYR_Y0 + PYR_SIDE.slice(0, i).reduce((a, b) => a + b, 0);
export const WEB_Y = -3.2;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.axis) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.07 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  return l;
}
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
// a dashed horizontal line on board B at height y, from x a to b
const dashH = (B, y, a, b, step = 0.4) => { const s = []; for (let x = a; x < b; x += step) s.push(...B.P(x, y, 0.01).toArray(), ...B.P(Math.min(x + step / 2, b), y, 0.01).toArray()); return s; };
// a field of individuals: up to n small spheres in a grid of `cols` columns from the lower-left corner o, spacing d
function crowd(parent, n, cols, o, d, { pal = 'ink', r = 0.075, name = "Individuos" } = {}) {
  const geo = new THREE.SphereGeometry(r, 12, 8);
  const list = Array.from({ length: n }, (_, k) => {
    const m = mover(parent, geo, { pal, tone: 'mid', name });
    m.position.set(o.x + (k % cols) * d, o.y + Math.floor(k / cols) * d, o.z); m.visible = false; return m;
  });
  return shown => list.forEach((m, k) => { m.visible = k < shown; });
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- 8.1 kinesis: isopods in a choice chamber, moist half on the left ----------
  {
    const { half: Hx, depth: D, n } = M.CHAMBER, x0 = ST.bugs;
    const ch = asm('chamber', root, { title: "La cámara de elección", sub: "dos mitades, abiertas entre sí" });
    part(ch, box(2 * Hx + 0.5, 0.12, 2 * D + 0.5, 0.03), { pal: 'base', tone: 'lo', pos: [x0, -0.08, 0], name: "Bandeja" });
    const wall = (w, d, x, z) => part(ch, box(w, 0.42, d, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + x, 0.19, z], name: "Pared" });
    wall(2 * Hx + 0.5, 0.08, 0, -D - 0.21); wall(2 * Hx + 0.5, 0.08, 0, D + 0.21); wall(0.08, 2 * D + 0.5, -Hx - 0.21, 0); wall(0.08, 2 * D + 0.5, Hx + 0.21, 0);
    part(ch, box(Hx, 0.03, 2 * D, 0.01), { pal: 'paper', tone: 'faint', pos: [x0 + Hx / 2, 0.0, 0], name: "Papel filtro seco" });
    const wet = asm('moist', root, { title: "La mitad húmeda", sub: "papel filtro humedecido con agua" });
    part(wet, box(Hx, 0.03, 2 * D, 0.01), { pal: 'blue', tone: 'faint', pos: [x0 - Hx / 2, 0.0, 0], name: "Papel filtro húmedo" });
    lines(root, [x0, 0.03, -D, x0, 0.03, D], COLOR.axis);
    const bg = asm('bugs', root, { title: "Isópodos", sub: `${n} cochinillas, cada una caminando al azar` });
    const body = new THREE.SphereGeometry(1, 16, 10);
    const bugs = Array.from({ length: n }, (_, i) => {
      const g = new THREE.Group(); bg.add(g);
      const m = part(g, body, { pal: 'ink', tone: 'hi', name: "Cochinilla de la humedad" }); m.scale.set(0.2, 0.08, 0.12); m.position.y = 0.09;
      return { g, zc: ((i * 0.37) % 1 - 0.5) * 1.1, bz: 0.35 + ((i * 0.53) % 1) * 0.25, w: i % 4 };
    });
    const at = (b, psi, out) => out.set(x0 + Hx * 0.86 * Math.cos(psi), 0, b.zc + b.bz * Math.sin(psi) + 0.16 * Math.sin(3 * psi + b.w));
    const p = V(), q = V();
    labels.push(mark('moist', () => V(x0 - Hx / 2, 0.55, -D - 0.2), 'board'), mark('dry', () => V(x0 + Hx / 2, 0.55, -D - 0.2), 'board'));
    ups.push(s => bugs.forEach((b, i) => {
      const psi = M.bugAngle(i, s.c);
      at(b, psi, p); at(b, psi + 0.02, q);
      b.g.position.copy(p); b.g.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x);
    }));
  }

  // ---------- 8.2 energy budgets: mass-specific metabolic rate against body mass ----------
  {
    const B = graphBoard(root, { at: [ST.meta - 3.4, -3.2, 0], x: [-2, 4], y: [0, 12], unit: [1.1, 0.55], grid: [1, 1], ticks: [1, 2] });
    const cg = asm('mcurve', root, { title: "Tasa metabólica por kilogramo", sub: `mamíferos: unos ${M.KLEIBER.a} M^${M.KLEIBER.b} W en total, o sea ${M.KLEIBER.a} M^−0.25 por kg` });
    curve(B, cg, x => M.perKg(10 ** x), B.x0, B.x1, { r: 0.04 });
    for (const [nm, m] of M.ANIMALS) putAt(B, dot(cg, { r: 0.07, pal: 'dark', name: nm }), Math.log10(m), M.perKg(m), 0.05);
    const pt = mover(cg, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'red', tone: 'hi', name: "Este cuerpo" });
    const bd = asm('body', root, { title: "Un cuerpo", sub: "su tamaño crece con su masa" });
    const ball = mover(bd, new THREE.SphereGeometry(1, 32, 20), { pal: 'paper', tone: 'mid', name: "Carrocería" });
    const hg = asm('mheat', root, { title: "Calor de cada kilogramo", sub: "longitud de la flecha ∝ watts por kilogramo" });
    const heat = Array.from({ length: 8 }, () => arrow(hg, 'red', { r: 0.03, head: 0.16, headR: 0.08, name: "Calor" }));
    const C = V(ST.meta + 4.3, 0.4, 0), dir = V();
    let lx = 0;
    labels.push(
      ...[-2, -1, 0, 1, 2, 3, 4].map(x => ({ cls: 'tick', html: x === 4 ? '10⁴' : `${+(10 ** x).toPrecision(1)}`, at: () => B.P(x, 0).add(V(0, -0.25, 0)) })),
      ...[2, 4, 6, 8, 10, 12].map(y => ({ cls: 'tick', html: `${y}`, at: () => B.P(-2, y).add(V(-0.25, 0, 0)) })),
      mark("masa corporal (kg)", () => B.P(1, 0).add(V(0, -0.65, 0)), 'axis'), mark("W por kg", () => B.P(-2, 12).add(V(0.5, 0.35, 0)), 'axis'),
      ...M.ANIMALS.map(([nm, m]) => mark(nm, () => B.P(Math.log10(m), M.perKg(m)).add(V(0.75, 0.35, 0)), 'tick')));
    ups.push(s => {
      lx = M.metaLog(s.c);
      const m = 10 ** lx, q = M.perKg(m), r = 0.3 + 0.2 * (lx + 2);
      putAt(B, pt, lx, q, 0.08);
      ball.scale.setScalar(r); ball.position.copy(C);
      heat.forEach((a, k) => {
        const t = k / 8 * Math.PI * 2 + 0.2; dir.set(Math.cos(t), Math.sin(t), 0);
        setArrow(a, C.clone().addScaledVector(dir, r + 0.08), dir.clone().multiplyScalar(0.13 * q));
      });
    });
  }

  // ---------- 8.2 trophic levels: an energy pyramid, volumes to scale; 10% passed on, 90% lost as heat ----------
  {
    const x0 = ST.pyr;
    M.LEVELS.forEach((L, i) => {
      const s = PYR_SIDE[i], g = asm(L.key, root, { title: L.name, sub: `${M.levelEnergy(i).toLocaleString('en-US')} kcal/m²/año` });
      part(g, box(s, s, s, 0.04), { pal: i ? 'paper' : 'base', tone: 'mid', pos: [x0, pyrBase(i) + s / 2, 0], name: L.name });
      labels.push(mark(`${L.name}<br>${M.levelEnergy(i).toLocaleString('en-US')} kcal/m²/año`, () => V(x0 + PYR_SIDE[0] / 2 + 2.0, pyrBase(i) + s / 2, PYR_SIDE[0] / 2), 'mark'));
    });
    const sun = asm('sun', root, { title: "Luz solar", sub: "la energía que entra como luz" });
    const rays = [-0.9, 0, 0.9].map(() => arrow(sun, 'dark', { r: 0.035, head: 0.25, headR: 0.1, name: "Luz" }));
    const top0 = pyrBase(1);
    rays.forEach((a, k) => setArrow(a, V(x0 - 4.6 + k * 0.6, top0 + 2.6 - k * 0.15, 0.9), V(2.6, -2.45 + k * 0.15, -0.4)));
    labels.push(mark('sunlight', () => V(x0 - 4.4, top0 + 2.9, 0.9), 'board'));
    const hg = asm('heat', root, { title: "Calor", sub: "cerca del 90% de la energía de cada nivel: respiración y desechos" });
    const pg = asm('passed', root, { title: "Energía transferida", sub: "cerca del 10% se convierte en biomasa del siguiente nivel" });
    const geo = new THREE.SphereGeometry(1, 14, 10), packets = [];
    for (let L = 0; L < 3; L++) for (let j = 0; j < 10; j++) {
      const keep = j === 0, m = mover(keep ? pg : hg, geo, { pal: keep ? 'blue' : 'red', tone: 'hi', name: keep ? "Transferida" : "Calor" });
      const s = PYR_SIDE[L], ang = -1.6 + j * 0.36;
      packets.push({ m, L, j, keep, r: [0.2, 0.16, 0.12][L], ang, start: V(x0 + Math.sin(ang * 2.3) * s * 0.3, pyrBase(L + 1), Math.cos(ang * 1.7) * s * 0.3) });
    }
    const p = V(), end = V();
    labels.push(mark('heat', () => V(x0 + 1.6, pyrBase(3) + 1.7, 0.6), 'board'));
    ups.push(st => packets.forEach(P => {
      const u = ((st.c / M.PYR.run) + P.j / 10 + P.L / 3) % 1, grow = Math.min(1, u * 8);
      if (P.keep) {
        const s1 = PYR_SIDE[P.L + 1];
        end.set(x0, pyrBase(P.L + 1) + s1 * 0.5, s1 / 2 + 0.12);
        p.copy(P.start).lerp(end, u); p.y += Math.sin(Math.PI * u) * 0.5;
        P.m.scale.setScalar(P.r * grow * (u > 0.92 ? (1 - u) / 0.08 : 1));
      } else {
        const out = 1.4 + PYR_SIDE[P.L] * 0.4;
        p.copy(P.start); p.x += Math.sin(P.ang) * out * u; p.z += Math.cos(P.ang) * out * u + 0.3 * u; p.y += 0.25 + 1.4 * u;
        P.m.scale.setScalar(P.r * grow * (1 - u));
      }
      P.m.position.copy(p);
    }));
  }

  // ---------- 8.2 the carbon cycle: carbon atoms moving among reservoirs ----------
  {
    const x0 = ST.carbon, y0 = -2.6;
    const W = (x, y, z = 0) => V(x0 + x, y0 + y, z);
    const at = asm('atm', root, { title: "La atmósfera", sub: "carbono como CO₂" });
    part(at, box(11, 0.22, 2.4, 0.06), { pal: 'board', tone: 'lo', pos: W(0, 5.4).toArray(), name: "CO₂ atmosférico" });
    const gr = asm('soil', root, { title: "Suelo y descomponedores", sub: "materia muerta, bacterias y hongos" });
    part(gr, box(8.4, 0.5, 3, 0.04), { pal: 'base', tone: 'lo', pos: W(-1.6, -0.25).toArray(), name: "Suelo" });
    const oc = asm('ocean', root, { title: "El océano", sub: "CO₂ disuelto, carbonato, vida marina" });
    part(oc, box(2.9, 0.42, 3, 0.04), { pal: 'blue', tone: 'lo', pos: W(4.1, -0.29).toArray(), name: "Océano" });
    const fo = asm('fossil', root, { title: "Combustibles fósiles", sub: "carbón, petróleo y gas: carbono enterrado durante millones de años" });
    part(fo, box(3.2, 0.6, 2.4, 0.04), { pal: 'ink', tone: 'mid', pos: W(0.6, -1.4).toArray(), name: "Combustibles fósiles" });
    part(fo, cyl(0.16, 2.4, 20), { pal: 'dark', tone: 'mid', pos: W(1.7, 0.9).toArray(), name: "Chimenea" });
    const pl = asm('plants', root, { title: "Productores", sub: "fijan CO₂ en azúcar mediante la fotosíntesis" });
    for (const [x, z, h] of [[-4.2, -0.5, 1.3], [-3.2, 0.4, 1.6], [-2.4, -0.6, 1.1]]) {
      part(pl, cyl(0.09, h, 12), { pal: 'dark', pos: W(x, h / 2, z).toArray(), name: "Tronco" });
      part(pl, new THREE.ConeGeometry(0.55, 1.3, 20), { pal: 'paper', tone: 'mid', pos: W(x, h + 0.5, z).toArray(), name: "Copa" });
    }
    const an = asm('animals', root, { title: "Consumidores", sub: "incorporan carbono al comer" });
    part(an, box(0.95, 0.5, 0.45, 0.12), { pal: 'paper', pos: W(-0.9, 0.75, 0.2).toArray(), name: "Carrocería" });
    part(an, box(0.32, 0.3, 0.3, 0.08), { pal: 'paper', pos: W(-0.25, 1.1, 0.2).toArray(), name: "Cabeza" });
    for (const dx of [-0.3, 0.3]) for (const dz of [0.05, 0.35]) part(an, cyl(0.05, 0.5, 8), { pal: 'dark', pos: W(-0.9 + dx, 0.25, dz).toArray(), name: "Pata" });
    // routes: [asm, palette, points (scene-local), tokens]
    const R = [
      ['photo', 'ink', [[-3.6, 5.2], [-3.9, 4], [-3.4, 2.7]], 5],
      ['resp', 'ink', [[-2.6, 2.4], [-2.2, 3.8], [-2.0, 5.2]], 3],
      ['photo', 'ink', [[-2.4, 1.7], [-1.6, 1.8], [-1.1, 1.05]], 1],
      ['resp', 'ink', [[-0.6, 1.3], [-0.5, 3.2], [-0.4, 5.2]], 1],
      ['resp', 'ink', [[-3.0, 0.9], [-1.4, 0.35], [0.3, 0.1]], 1],
      ['resp', 'ink', [[0.3, 0.1], [0.5, 2.6], [0.6, 5.2]], 3],
      ['exchange', 'blue', [[3.3, 5.2], [3.1, 2.6], [3.4, 0.0]], 3],
      ['exchange', 'blue', [[4.8, 0.0], [5.1, 2.6], [4.9, 5.2]], 3],
      ['burn', 'red', [[1.3, -1.2], [1.7, 0.3], [1.7, 2.2], [1.9, 3.8], [2.2, 5.2]], 3],
    ];
    const meta = { photo: ["Fotosíntesis y alimentación", "carbono hacia los seres vivos"], resp: ["Respiración y descomposición", "carbono de vuelta al aire como CO₂"],
      exchange: ["Intercambio con el océano", "CO₂ que se disuelve y sale de la disolución"], burn: ["Combustión", "carbono fósil devuelto en décadas, no en millones de años"] };
    const groups = {}, tok = new THREE.SphereGeometry(0.11, 14, 10), cone = new THREE.ConeGeometry(0.08, 0.22, 12), toks = [];
    R.forEach(([k, pal, pts, n], ri) => {
      const g = groups[k] ??= asm(k, root, { title: meta[k][0], sub: meta[k][1] });
      const cv = new THREE.CatmullRomCurve3(pts.map(([x, y]) => W(x, y, 1.0)));
      part(g, new THREE.TubeGeometry(cv, 32, 0.02, 6), { pal: 'dark', tone: 'faint', name: meta[k][0] });
      const tip = part(g, cone, { pal: 'dark', tone: 'lo', name: meta[k][0] });
      tip.position.copy(cv.getPointAt(0.97)); tip.quaternion.setFromUnitVectors(V(0, 1, 0), cv.getTangentAt(0.97));
      for (let j = 0; j < n; j++) toks.push({ cv, j, n, ri, m: mover(g, tok, { pal, tone: 'hi', name: "Carbono" }) });
    });
    labels.push(mark("CO₂ en la atmósfera", () => W(0, 5.85, 1.2), 'board'), mark('producers', () => W(-4.6, 3.3, 0.6)),
      mark('consumers', () => W(-0.6, 1.7, 0.6)), mark("suelo y descomponedores", () => W(-2.2, -0.75, 1.6)), mark('ocean', () => W(4.1, -0.75, 1.6)),
      mark("combustibles fósiles", () => W(0.6, -2.0, 1.3)), mark('photosynthesis', () => W(-4.6, 4.2, 1)), mark('respiration', () => W(-1.1, 4.4, 1)),
      mark('combustion', () => W(2.6, 3.2, 1)));
    ups.push(s => toks.forEach(T => {
      const u = ((s.c / M.CYCLE.run) * (T.ri === 8 ? 0.8 : 1) + T.j / T.n + T.ri * 0.13) % 1;
      T.m.position.copy(T.cv.getPointAt(u)); T.m.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10));
    }));
  }

  // ---------- 8.3 exponential growth: N = N0 e^(rt) drawn as it happens, its slope rN in red ----------
  {
    const B = graphBoard(root, { at: [ST.expo - 4.6, -3.6, 0], x: [0, 10], y: [0, 12], unit: [0.7, 0.6], grid: [1, 1], ticks: [2, 2] });
    const eg = asm('ecurve', root, { title: "Crecimiento exponencial", sub: `N = ${M.EXPO.N0}e^(${M.EXPO.r}t)` });
    const lc = liveCurve(B, eg, { pal: 'ink', r: 0.04, name: 'N(t)' });
    const head = mover(eg, new THREE.SphereGeometry(0.1, 20, 14), { pal: 'ink', tone: 'hi', name: "Ahora" });
    const tg = asm('etan', root, { title: "La tasa de crecimiento", sub: "dN/dt = r_max N: la pendiente" });
    const tl = rod(tg, { r: 0.03, name: "dN/dt" });
    const pg = asm('epop', root, { title: "La población", sub: "cada punto son 10 individuos" });
    const show = crowd(pg, 110, 10, V(ST.expo + 3.4, -3.2, 0), 0.22, { name: "Diez individuos" });
    labels.push(...B.tickLabels({ xName: "t (años)", yName: "N (×100)" }), mark("cada punto: 10 individuos", () => V(ST.expo + 4.4, -0.35, 0), 'tick'));
    ups.push(s => {
      const t = Math.max(M.expT(s.c), 0.02), N = M.expN(t), sl = M.EXPO.r * N / 100;
      lc.set(x => M.expN(x) / 100, 0, t); putAt(B, head, t, N / 100, 0.08);
      const dx = 1.4 / B.ux / Math.hypot(1, sl * B.uy / B.ux);   // about 1.4 m of line either side
      setLineThrough(B, tl, t, N / 100, sl, Math.max(0, t - dx), Math.min(10, t + dx), 0.06);
      show(Math.round(N / 10));
    });
  }

  // ---------- 8.4 logistic growth: the same start, levelling off at K ----------
  {
    const B = graphBoard(root, { at: [ST.logi - 4.6, -3.6, 0], x: [0, 22], y: [0, 10], unit: [0.34, 0.7], grid: [2, 1], ticks: [4, 2] });
    const xg = asm('lexp', root, { title: "Exponencial, para comparar", sub: "la misma r con recursos ilimitados" });
    curve(B, xg, t => M.LOGI.N0 * Math.exp(M.LOGI.r * t) / 100, 0, 22, { r: 0.018, pal: 'dark', tone: 'lo', name: "Exponencial" });
    const kg = asm('lK', root, { title: "Capacidad de carga K", sub: `${M.LOGI.K} individuos: lo que el hábitat puede sostener` });
    lines(kg, dashH(B, M.LOGI.K / 100, 0, 22), COLOR.axis);
    part(kg, new THREE.CylinderGeometry(0.012, 0.012, 22 * 0.34, 6).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'faint', pos: B.P(11, M.LOGI.K / 100, 0.02).toArray(), name: 'K' });
    const lg = asm('lcurve', root, { title: "Crecimiento logístico", sub: "En forma de S: más rápido en N = K/2" });
    const lc = liveCurve(B, lg, { pal: 'ink', r: 0.04, name: 'N(t)' });
    const head = mover(lg, new THREE.SphereGeometry(0.1, 20, 14), { pal: 'ink', tone: 'hi', name: "Ahora" });
    const tg = asm('ltan', root, { title: "La tasa de crecimiento", sub: "dN/dt = r_max N (K − N)/K" });
    const tl = rod(tg, { r: 0.03, name: "dN/dt" });
    const pg = asm('lpop', root, { title: "La población", sub: "cada punto son 10 individuos" });
    const show = crowd(pg, 80, 10, V(ST.logi + 3.9, -3.2, 0), 0.22, { name: "Diez individuos" });
    labels.push(...B.tickLabels({ xName: "t (años)", yName: "N (×100)" }), mark("<i>K</i>", () => B.P(22, M.LOGI.K / 100).add(V(0.3, 0, 0))),
      mark("<i>K</i>/2", () => B.P(22, M.LOGI.K / 200).add(V(0.35, 0, 0))), mark("cada punto: 10 individuos", () => V(ST.logi + 5.2, -1.3, 0), 'tick'));
    lines(root, dashH(B, M.LOGI.K / 200, 0, 22, 0.25), COLOR.faint);
    ups.push(s => {
      const t = Math.max(M.logT(s.c), 0.02), N = M.logN(t), sl = M.logRate(N) / 100;
      lc.set(x => M.logN(x) / 100, 0, t); putAt(B, head, t, N / 100, 0.08);
      const dx = 1.4 / B.ux / Math.hypot(1, sl * B.uy / B.ux);
      setLineThrough(B, tl, t, N / 100, sl, Math.max(0, t - dx), Math.min(22, t + dx), 0.06);
      show(Math.round(N / 10));
    });
  }

  // ---------- 8.5 predator and prey: two cycles, the predators a quarter cycle behind ----------
  {
    const B = graphBoard(root, { at: [ST.pp - 4.8, -3.4, 0], x: [0, 30], y: [0, 100], unit: [0.32, 0.068], grid: [2, 10], ticks: [10, 20] });
    const hg = asm('prey', root, { title: "Presa", sub: "liebres: aumentan cuando hay pocos depredadores" });
    const hc = liveCurve(B, hg, { pal: 'ink', r: 0.04, n: 240, name: "Presa" });
    const hd = mover(hg, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'ink', tone: 'hi', name: "Presa ahora" });
    const pg = asm('pred', root, { title: "Depredadores", sub: "linces: aumentan después de las presas y disminuyen después de que las presas se desploman" });
    const pc = liveCurve(B, pg, { pal: 'red', r: 0.04, n: 240, name: "Depredadores" });
    const pd = mover(pg, new THREE.SphereGeometry(0.11, 20, 14), { pal: 'red', tone: 'hi', name: "Depredadores ahora" });
    const gl = guide(root);
    labels.push(...B.tickLabels({ xName: 'year', yName: 'number' }),
      mark('prey', () => B.P(M.PP.period * 0.25, M.prey(M.PP.period * 0.25)).add(V(0, 0.35, 0))),
      mark('predators', () => B.P(M.PP.period * 0.5, M.pred(M.PP.period * 0.5)).add(V(0, 0.4, 0))));
    ups.push(s => {
      const t = Math.max(M.ppT(s.c), 0.05);
      hc.set(M.prey, 0, t); pc.set(M.pred, 0, t);
      putAt(B, hd, t, M.prey(t), 0.08); putAt(B, pd, t, M.pred(t), 0.08);
      gl.set(B.P(t, 0, 0.02), B.P(t, 100, 0.02));
    });
  }

  // ---------- 8.6 biodiversity: two plots of 20 plants, one even and one dominated; a blight strikes species 0 ----------
  {
    const pals = ['red', 'blue', 'ink', 'dark'], stem = new THREE.ConeGeometry(0.17, 0.75, 14).translate(0, 0.375, 0);
    const plants = [];
    [['quadA', 'even', -2.3, "Parcela A"], ['quadB', 'uneven', 2.3, "Parcela B"]].forEach(([key, kind, dx, nm]) => {
      const ns = M.QUADS[kind], sdi = M.simpson(ns);
      const g = asm(key, root, { title: nm, sub: `${ns.length} especies, conteos ${ns.join(', ')}: índice de Simpson ${sdi.toFixed(2)}` });
      const cx = ST.div + dx;
      part(g, box(3.4, 0.2, 2.8, 0.04), { pal: 'base', tone: 'lo', pos: [cx, -0.1, 0], name: "Suelo" });
      const sp = []; ns.forEach((n, k) => { for (let j = 0; j < n; j++) sp.push(k); });
      // the even plot mixes its species; the uneven one scatters its three rare plants
      const order = kind === 'even' ? sp.map((_, i) => sp[(i * 7) % 20]) : sp.map((_, i) => [3, 11, 17].includes(i) ? [1, 2, 3][[3, 11, 17].indexOf(i)] : 0);
      order.forEach((k, i) => {
        const x = cx - 1.3 + (i % 5) * 0.65 + ((i * 0.31) % 1 - 0.5) * 0.2, z = -0.95 + Math.floor(i / 5) * 0.63 + ((i * 0.57) % 1 - 0.5) * 0.2;
        const m = mover(k === 0 ? (plants.blightG ??= asm('blight', root, { title: "Una plaga", sub: "una enfermedad que mata solo a la especie roja" })) : g, stem, { pal: pals[k], tone: 'mid', name: `Especie ${'ABCD'[k]}` });
        m.position.set(x, 0, z);
        if (k === 0) plants.push(m);
      });
      labels.push(mark(`${nm}<br>Índice de Simpson ${sdi.toFixed(2)}`, () => V(cx, 1.3, -1.2), 'board'));
    });
    ups.push(s => {
      const b = M.blight(s.c);
      plants.forEach((m, i) => { m.scale.set(1, 1 - 0.8 * b, 1); m.rotation.set(0.7 * b * ((i % 2) - 0.5), 0, 0.9 * b * (i % 3 - 1 || 0.5)); });
    });
  }

  // ---------- 8.7 an invader in a lake food web: zebra mussels arrive, the web shrinks around them ----------
  {
    const pos = n => V(ST.web + n.at[0], WEB_Y + n.at[1], 0), node = {};
    const ball = new THREE.SphereGeometry(1, 28, 18);
    for (const n of M.NODES) {
      const g = asm(n.key, root, { title: n.name, sub: n.key === 'zebra' ? "el invasor: aquí no tiene depredadores ni parásitos" : "una población en la red" });
      node[n.key] = { n, m: mover(g, ball, { pal: n.key === 'zebra' ? 'red' : n.key === 'phyto' ? 'base' : 'paper', tone: 'mid', name: n.name }), p: pos(n) };
      labels.push(mark(n.name, () => { const N = node[n.key]; return N.m.visible ? N.p.clone().add(V(0, -N.m.scale.x - 0.3, 0.3)) : null; }, n.key === 'zebra' ? 'mark' : 'tick'));
    }
    const lk = asm('links', root, { title: "Relaciones alimentarias", sub: "la energía fluye del que es comido al que come" });
    const bead = new THREE.SphereGeometry(0.06, 10, 8), flows = [];
    for (const [a, b] of M.LINKS) {
      const A = node[a].p, Bp = node[b].p, inv = b === 'zebra';
      const r = rod(lk, { r: 0.02, pal: inv ? 'red' : 'dark', name: `${node[a].n.name} → ${node[b].n.name}` }); setRod(r, A, Bp);
      const beads = [0, 1, 2].map(() => mover(lk, bead, { pal: inv ? 'red' : 'ink', tone: 'hi', name: "Energía" }));
      flows.push({ A, B: Bp, r, beads, inv });
    }
    ups.push(st => {
      const s = M.invasion(st.c);
      for (const k in node) { const N = node[k], z = M.size(N.n, s); N.m.visible = z > 0.02; N.m.scale.setScalar(0.55 * Math.sqrt(Math.max(z, 0.02))); N.m.position.copy(N.p); }
      flows.forEach((F, i) => {
        F.r.visible = !F.inv || s > 0.05;
        F.beads.forEach((m, j) => {
          const u = (st.c / 2.4 + j / 3 + i * 0.17) % 1;
          m.visible = F.r.visible; m.position.copy(F.A).lerp(F.B, u);
        });
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
