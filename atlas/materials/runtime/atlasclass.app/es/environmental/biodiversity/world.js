// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Graph paper from the calculus kit for the island equilibrium, the tolerance curve, the beak-depth histograms and the
// succession curves; paper solids for the plots, the bottleneck trays, the rained-on slopes, the islands, the stream,
// the land bridge and the ground that succession builds.
// Colour code: red for what the page is about (the lost individuals, eroded soil, extinction, the tested condition,
// the migrants, the starved birds, the pioneers and the burn), blue for a second actor (tallies, the regrown
// population, water, immigration, the optimal range, the offspring, species richness).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, bars, region, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { island: 0, plots: 30, bottle: 56, services: 82, tol: 108, sea: 134, select: 160, succ: 186 };
const TAU = 2 * Math.PI;

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
// a mesh placed every frame (never by the explode springs)
const mover = (parent, geo, opts) => { const m = part(parent, geo, opts); m.userData.home = null; return m; };
const fade = (pal, op) => shadeMat(pal, { opacity: op });
// a thin dashed line between two world points, moved with .set(a, b)
function guide(parent, color = COLOR.axis) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.1, gapSize: 0.07 }));
  l.userData = { noEdge: true }; l.frustumCulled = false; parent.add(l);
  l.set = (a, b) => { pos.set([a.x, a.y, a.z, b.x, b.y, b.z]); geo.attributes.position.needsUpdate = true; l.computeLineDistances(); };
  return l;
}
// a shaded area that can be lit and picked like a part
function area(B, parent, opts) {
  const m = region(B, parent, opts), set = m.set;
  m.userData.part = opts.name; m.userData.tone = m.userData.baseTone = 0.4;
  m.set = (...a) => { set(...a); m.geometry.boundingBox = null; m.geometry.computeBoundingSphere(); };
  return m;
}
const ends = (u, e = 0.06) => M.smooth(0, e, u) * (1 - M.smooth(1 - e, 1, u));

// five small shapes, one per species or allele, so they read without a hue
const SHAPES = [
  new THREE.ConeGeometry(0.15, 0.42, 14).translate(0, 0.21, 0),
  new THREE.SphereGeometry(0.15, 16, 10).translate(0, 0.15, 0),
  new THREE.BoxGeometry(0.24, 0.24, 0.24).translate(0, 0.12, 0),
  new THREE.CylinderGeometry(0.12, 0.12, 0.34, 14).translate(0, 0.17, 0),
  new THREE.OctahedronGeometry(0.17).translate(0, 0.17, 0),
];

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state, look) => void

  // ---------- 2.3 island biogeography: a mainland, a near large island and a far small one, and the equilibrium graph ----------
  {
    const x0 = ST.island, edge = x0 - 5.6, P = M.ISL.P;
    const sea = asm('sea', root, { title: "El mar", sub: "la barrera que las especies deben cruzar" });
    part(sea, box(19, 0.06, 7.4, 0.02), { mat: fade('blue', 0.22), pal: 'blue', tone: 'faint', pos: [x0 + 1.2, -0.05, 0.6], name: "Mar" });
    const ml = asm('mainland', root, { title: "El continente", sub: `una reserva de ${P} especies` });
    part(ml, box(2.6, 0.5, 7.4, 0.05), { pal: 'base', tone: 'mid', pos: [edge - 1.3, 0.2, 0.6], name: "Continente" });
    const pool = [];
    for (let k = 0; k < P; k++) pool.push(part(ml, SHAPES[k % 5], { pal: 'paper', tone: 'lo', pos: [edge - 2.2 + (k % 4) * 0.6, 0.45, -2.6 + Math.floor(k / 4) * 0.7], name: "Especies del continente" }));
    const ig = asm('immig', root, { title: "Inmigración", sub: "llegada de especies nuevas: más rápida a una isla cercana" });
    const xg = asm('extinct', root, { title: "Extinción", sub: "especies que se extinguen: más rápida en una isla pequeña" });
    const geo = new THREE.SphereGeometry(0.1, 12, 8), from = V(edge, 0.6, 0.6);
    const isl = M.ISLANDS.map((I, j) => {
      const g = asm(I.key, root, { title: I.name, sub: `equilibrio ${I.S} especies` });
      const c = V(edge + I.d, 0, j ? -1.4 : 1.6);
      part(g, cyl(I.r, 0.32, 40), { pal: 'base', tone: 'mid', pos: [c.x, 0.1, c.z], name: I.name });
      const slots = Array.from({ length: I.S }, (_, k) => {
        const rr = I.r * 0.85 * Math.sqrt((k + 0.5) / I.S), th = k * 2.39996;
        const at = V(c.x + rr * Math.cos(th), 0.36, c.z + rr * Math.sin(th));
        return { at, home: mover(g, geo, { pal: 'ink', tone: 'mid', name: "Especies residentes" }), fly: mover(ig, geo, { pal: 'blue', tone: 'hi', name: "Especies que llegan" }), die: mover(xg, geo, { pal: 'red', tone: 'hi', name: "Especies que se extinguen" }) };
      });
      labels.push(mark(`${I.name}`, () => c.clone().add(V(0, 0.2, I.r + 0.55)), 'board'));
      return { I, slots, c };
    });
    const p = V();
    ups.push(s => isl.forEach(({ I, slots }) => slots.forEach((S, k) => {
      const T = M.slotPeriod(I), v = M.slotPhase(I, k, s.c) * T;
      const flying = v < M.FLY, dying = v > T - M.DIE;
      S.home.visible = !flying && !dying; S.home.position.copy(S.at);
      S.fly.visible = flying;
      if (flying) { const u = v / M.FLY; p.copy(from).lerp(S.at, u); p.y += Math.sin(Math.PI * u) * 1.2; S.fly.position.copy(p); }
      S.die.visible = dying;
      if (dying) { const u = (v - T + M.DIE) / M.DIE; S.die.position.copy(S.at); S.die.scale.setScalar(1 - u); }
    })));
    labels.push(mark('mainland', () => V(edge - 1.3, 0.6, 4.6), 'board'));
    // the equilibrium graph, standing behind
    const B = graphBoard(root, { at: [x0 - 3.2, 0.9, -4.6], x: [0, P], y: [0, 12], unit: [0.22, 0.36], grid: [5, 1], ticks: [10, 4] });
    const lineOf = (g, fn, pal, r, name) => curve(B, g, fn, 0, P, { pal, r, name });
    lineOf(ig, S => M.imm(M.ISL.a.near, S), 'blue', 0.045, "Inmigración, isla cercana");
    lineOf(ig, S => M.imm(M.ISL.a.far, S), 'blue', 0.028, "Inmigración, isla lejana");
    lineOf(xg, S => M.ext(M.ISL.b.small, S), 'red', 0.045, "Extinción, isla pequeña");
    lineOf(xg, S => M.ext(M.ISL.b.large, S), 'red', 0.028, "Extinción, isla grande");
    const eq = asm('equil', root, { title: "Equilibrio", sub: "inmigración = extinción: el número de especies se mantiene estable" });
    for (const [a, b] of [['near', 'large'], ['far', 'small'], ['near', 'small'], ['far', 'large']]) {
      const S = M.eqS(M.ISL.a[a], M.ISL.b[b]), main = (a === 'near') === (b === 'large');
      putAt(B, dot(eq, { r: main ? 0.11 : 0.07, pal: main ? 'ink' : 'dark', name: `Equilibrio, ${a} ${b}` }), S, M.ext(M.ISL.b[b], S), 0.08);
      if (main) { const gl = guide(eq); gl.set(B.P(S, 0, 0.02), B.P(S, M.ext(M.ISL.b[b], S), 0.02)); }
    }
    labels.push(...B.tickLabels({ xName: "especies en la isla, <i>S</i>", yName: "especies por siglo" }),
      mark("inmigración, cercana", () => B.P(5, M.imm(M.ISL.a.near, 5)).add(V(0.4, 0.3, 0))), mark("inmigración, lejana", () => B.P(3, M.imm(M.ISL.a.far, 3)).add(V(0.9, 0.3, 0))),
      mark("extinción, pequeña", () => B.P(35, M.ext(M.ISL.b.small, 35)).add(V(-1.3, 0.2, 0))), mark("extinción, grande", () => B.P(36, M.ext(M.ISL.b.large, 36)).add(V(0.2, 0.32, 0))),
      ...M.ISLANDS.map(I => mark(`<i>Ŝ</i> = ${I.S}`, () => B.P(I.S, 0).add(V(0.15, 0.45, 0.05)), 'tick')));
  }

  // ---------- 2.1 species diversity: three plots counted plant by plant, a tally rising beside each ----------
  {
    const x0 = ST.plots, cube = new THREE.BoxGeometry(0.16, 0.16, 0.16), ring = new THREE.TorusGeometry(0.26, 0.035, 8, 28).rotateX(Math.PI / 2);
    const cg = asm('counter', root, { title: "El conteo", sub: "un estudiante recorre cada parcela y registra cada planta" });
    const tg = asm('tally', root, { title: "El conteo", sub: "cuántos de cada especie: riqueza y equidad" });
    const plots = M.PLOTS.list.map((L, j) => {
      const cx = x0 + (j - 1) * 5.4, g = asm(L.key, root, { title: L.name, sub: `${M.richness(L.counts)} especies; índice de Simpson ${M.simpson(L.counts).toFixed(2)}` });
      part(g, box(3.4, 0.2, 2.8, 0.04), { pal: 'base', tone: 'lo', pos: [cx, -0.1, 0.4], name: "Suelo" });
      const spots = M.plotOrder(L.counts).map((k, i) => {
        const x = cx - 1.3 + (i % 5) * 0.65 + ((i * 0.31) % 1 - 0.5) * 0.18, z = -0.55 + Math.floor(i / 5) * 0.63 + ((i * 0.57) % 1 - 0.5) * 0.18;
        part(g, SHAPES[k], { pal: k % 2 ? 'dark' : 'paper', tone: 'mid', pos: [x, 0, z], name: `Especie ${k + 1}` });
        return V(x, 0.03, z);
      });
      const rg = mover(cg, ring, { pal: 'red', tone: 'hi', name: "Planta que se cuenta" });
      // the tally: a column of cubes per species, behind the plot
      const cols = L.counts.map((n, k) => Array.from({ length: n }, (_, h) => mover(tg, cube, { pal: 'blue', tone: 'mid', name: `Especie ${k + 1} contada` }))
        .map((m, h) => { m.position.set(cx - 0.9 + k * 0.6, 0.1 + h * 0.18, -1.6); return m; }));
      for (let k = 0; k < 4; k++) part(g, SHAPES[k], { pal: k % 2 ? 'dark' : 'paper', tone: 'lo', pos: [cx - 0.9 + k * 0.6, -0.02, -1.15], name: `Especie ${k + 1}` });
      labels.push(mark(`${L.name}<br>${M.richness(L.counts)} especies · Simpson ${M.simpson(L.counts).toFixed(2)}`, () => V(cx - 1.6, -0.25, 2.2), 'board'));
      return { L, spots, rg, cols };
    });
    ups.push(s => {
      const n = M.counted(s.c), u = M.frac(s.c, M.PLOTS.run), on = ends(u, 0.04);
      plots.forEach(({ L, spots, rg, cols }) => {
        rg.visible = n < 20; if (n < 20) rg.position.copy(spots[n]);
        const t = M.tally(L.counts, n);
        cols.forEach((col, k) => col.forEach((m, h) => { m.visible = h < t[k]; m.scale.setScalar(on); }));
      });
    });
  }

  // ---------- 2.1 genetic diversity: a population squeezed through a bottleneck ----------
  {
    const x0 = ST.bottle, N = M.BOT_N;
    const tr = asm('trays', root, { title: "Antes y después", sub: "una población, antes del desastre (izquierda) y después (derecha)" });
    part(tr, box(4.4, 0.16, 3.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0 - 3.6, -0.08, 0], name: "Antes" });
    part(tr, box(4.4, 0.16, 3.4, 0.04), { pal: 'base', tone: 'lo', pos: [x0 + 3.6, -0.08, 0], name: "Después" });
    part(tr, box(2.8, 0.16, 0.6, 0.04), { pal: 'base', tone: 'lo', pos: [x0, -0.08, 0], name: "El cuello de botella" });
    for (const z of [-0.36, 0.36]) part(tr, box(2.8, 0.4, 0.08, 0.02), { pal: 'paper', tone: 'mid', pos: [x0, 0.2, z], name: "Pared del cuello" });
    const home = i => V(x0 - 5.4 + (i % 8) * 0.52, 0, -1.25 + Math.floor(i / 8) * 0.62);
    const after = j => V(x0 + 1.8 + (j % 8) * 0.52, 0, -1.25 + Math.floor(j / 8) * 0.62);
    const pg = asm('pop', root, { title: "La población", sub: `${N} individuos, ${M.ALLELES_BEFORE} alelos de un gen (una forma cada uno)` });
    const lg = asm('lost', root, { title: "El desastre", sub: `mata a todos menos ${M.SURV.length}, al azar` });
    const yg = asm('young', root, { title: "La población recuperada", sub: `${N} otra vez, pero solo ${M.ALLELES_AFTER} alelos` });
    const ind = M.POP.map((k, i) => ({ k, i, keep: M.SURV.includes(i), m: mover(pg, SHAPES[k], { pal: 'paper', tone: 'mid', name: `Alelo ${'ABCDE'[k]}` }), r: mover(lg, SHAPES[k], { pal: 'red', tone: 'hi', name: "Muertos" }) }));
    const young = M.OFFSPRING.map((k, j) => ({ k, j, m: mover(yg, SHAPES[k], { pal: 'blue', tone: 'mid', name: `Alelo ${'ABCDE'[k]}` }) }));
    // each survivor's place among the regrown: one whose offspring carries the survivor's own allele
    const SPOT = M.SURV.map((_, j) => { let p = j * 10; while (p % M.SURV.length !== j) p++; return p; });
    const p = V(), q = V();
    labels.push(mark('before', () => V(x0 - 3.6, 0.5, -2.1), 'board'), mark('after', () => V(x0 + 3.6, 0.5, -2.1), 'board'),
      mark(`alelos A–E: ${M.BOT.counts.join(', ')}`, () => V(x0 - 3.6, -0.3, 2.3), 'tick'),
      mark(`después: ${[0, 1, 2, 3, 4].filter(k => M.shareAfter(k) > 0).map(k => `${'ABCDE'[k]} ${Math.round(M.shareAfter(k) * N)}`).join(', ')}; ${[0, 1, 2, 3, 4].filter(k => !M.shareAfter(k)).map(k => 'ABCDE'[k]).join(', ')} perdidos`, () => V(x0 + 3.6, -0.3, 2.3), 'tick'));
    ups.push(st => {
      const s = M.botStage(st.c), w = 0.06;
      ind.forEach(I => {
        p.copy(home(I.i)); p.x += w * Math.sin(TAU * 2 * st.c / M.BOT.run + I.i); p.z += w * Math.cos(TAU * 3 * st.c / M.BOT.run + I.i * 1.7);
        if (I.keep) {
          const end = after(SPOT[M.SURV.indexOf(I.i)]);
          // through the neck: to its mouth, along it, out to its place
          const u = s.cross, a = V(x0 - 1.4, 0, 0), b = V(x0 + 1.4, 0, 0);
          if (u > 0) { if (u < 0.3) p.lerp(a, u / 0.3); else if (u < 0.7) p.copy(a).lerp(b, (u - 0.3) / 0.4); else p.copy(b).lerp(end, (u - 0.7) / 0.3); }
          I.m.visible = true; I.m.position.copy(p); I.m.scale.setScalar(s.back * (1 - s.fade)); I.r.visible = false;
        } else {
          I.m.visible = s.hit === 0; I.m.position.copy(p); I.m.scale.setScalar(s.back);
          I.r.visible = s.hit > 0 && s.hit < 1; I.r.position.copy(p); I.r.scale.setScalar(1 - s.hit);
        }
      });
      young.forEach(Y => {
        if (SPOT.includes(Y.j)) { Y.m.visible = false; return; }        // the survivors themselves stand in these places
        const born = M.smooth(Y.j / N, Y.j / N + 0.06, s.grow);
        Y.m.visible = born > 0.01; q.copy(after(Y.j)); Y.m.position.copy(q); Y.m.scale.setScalar(born * (1 - s.fade));
      });
    });
  }

  // ---------- 2.2 ecosystem services: rain on a forested slope soaks in; on a cleared slope it runs off with soil ----------
  {
    const x0 = ST.services, th = 0.32, L = 6.2, H = 0.7, cx = x0 - 0.4, cy = 1.0;
    const dir = V(Math.cos(th), -Math.sin(th), 0), nrm = V(Math.sin(th), Math.cos(th), 0);
    const surf = (s, z, out = V()) => out.set(cx, cy, z).addScaledVector(dir, s).addScaledVector(nrm, H / 2);
    const slopes = [['forest', "La ladera boscosa", "los árboles, las raíces y la hojarasca retienen la lluvia", -2, M.RAIN.runoff.forest], ['cleared', "La ladera despejada", "suelo desnudo después de talar los árboles", 2, M.RAIN.runoff.cleared]].map(([key, title, sub, z, share]) => {
      const g = asm(key, root, { title, sub });
      part(g, box(L, H, 3.2, 0.05), { pal: 'base', tone: 'mid', pos: [cx, cy, z], rot: [0, 0, -th], name: "Suelo" });
      return { key, g, z, share };
    });
    const [F, C] = slopes;
    for (let i = 0; i < 9; i++) {
      const s = -2.6 + (i % 3) * 2.2 + (i * 0.37 % 1) * 0.5, z = F.z - 1 + Math.floor(i / 3) * 1.0, b = surf(s, z), h = 0.7 + (i * 0.61 % 1) * 0.4;
      part(F.g, cyl(0.07, h, 10), { pal: 'dark', tone: 'mid', pos: [b.x, b.y + h / 2, b.z], name: "Tronco" });
      part(F.g, new THREE.ConeGeometry(0.5, 1.2, 18), { pal: 'paper', tone: 'mid', pos: [b.x, b.y + h + 0.5, b.z], name: "Copa" });
    }
    for (let i = 0; i < 7; i++) {
      const s = -2.5 + (i % 4) * 1.6 + (i * 0.43 % 1) * 0.4, z = C.z - 0.8 + Math.floor(i / 4) * 1.4, b = surf(s, z);
      part(C.g, cyl(0.1, 0.18, 12), { pal: 'dark', tone: 'mid', pos: [b.x, b.y + 0.09, b.z], name: "Tocón" });
    }
    const sg = asm('stream', root, { title: "El arroyo", sub: "donde terminan el escurrimiento y el suelo que arrastra" });
    const foot = surf(L / 2, 0);
    part(sg, box(1.2, 0.3, 8, 0.04), { mat: fade('blue', 0.5), pal: 'blue', tone: 'lo', pos: [foot.x + 0.7, foot.y - 0.25, 0], name: "Arroyo" });
    const ig = asm('infil', root, { title: "Infiltración", sub: "lluvia que se filtra en el suelo: control de inundaciones y agua limpia" });
    const rg = asm('runoff', root, { title: "Escurrimiento y erosión", sub: "lluvia que corre por la superficie y arrastra suelo" });
    const drop = new THREE.SphereGeometry(0.07, 10, 8), grain = new THREE.BoxGeometry(0.1, 0.1, 0.1);
    const drops = [];
    for (const S of slopes) for (let i = 0; i < M.RAIN.drops; i++) {
      const off = M.runsOff(i, S.share);
      drops.push({ S, i, off, s: -2.7 + 5.0 * ((i * 0.618) % 1), z: S.z + ((i * 0.377) % 1 - 0.5) * 2.4,
        m: mover(off ? rg : ig, drop, { pal: 'blue', tone: 'hi', name: off ? "Escurrimiento" : "Filtrándose" }),
        g: off && S.key === 'cleared' ? mover(rg, grain, { pal: 'red', tone: 'hi', name: "Suelo erosionado" }) : null });
    }
    const p = V();
    labels.push(mark('forest', () => surf(-2.8, F.z - 1.8).add(V(0, 1.9, 0)), 'board'), mark('cleared', () => surf(-2.8, C.z + 1.6).add(V(0, 0.9, 0)), 'board'),
      mark('stream', () => V(foot.x + 0.7, foot.y + 0.2, 4.3)));
    ups.push(st => drops.forEach(D => {
      const v = M.frac(st.c / M.RAIN.run + D.i / M.RAIN.drops, 1), top = surf(D.s, D.z);
      let sc = 1;
      if (v < 0.3) { p.copy(top); p.y += 4.2 * (1 - v / 0.3); }
      else if (D.off) {
        const u = (v - 0.3) / 0.55;
        if (u < 1) surf(D.s + (L / 2 - D.s) * u, D.z, p); else { surf(L / 2, D.z, p); p.x += 0.6 * (u - 1) / 0.27; p.y -= 0.3 * (u - 1) / 0.27; sc = 1 - (u - 1) / 0.27; }
      } else { const u = Math.min(1, (v - 0.3) / 0.4); p.copy(top).addScaledVector(nrm, -0.5 * u); sc = 1 - M.smooth(0.7, 0.95, v); }
      D.m.position.copy(p); D.m.scale.setScalar(Math.max(sc, 0) * Math.min(1, v * 20));
      if (D.g) { D.g.visible = v > 0.3; D.g.position.copy(p).add(V(0.08, 0.02, 0.05)); D.g.scale.setScalar(Math.max(sc, 0)); }
    }));
  }

  // ---------- 2.4 ecological tolerance: abundance against temperature, the zones, and fish along a warming stream ----------
  {
    const x0 = ST.tol, T = M.TOL;
    const B = graphBoard(root, { at: [x0 - 4.8, -0.4, 0], x: [0, T.max], y: [0, 1], unit: [0.3, 3.6], grid: [2, 0.25], ticks: [4, 0.5] });
    const og = asm('optimal', root, { title: "Intervalo óptimo", sub: `${T.s1}–${T.s2} °C: crecimiento y reproducción en su mejor momento` });
    const sg = asm('stress', root, { title: "Zonas de estrés fisiológico", sub: `${T.lo}–${T.s1} y ${T.s2}–${T.hi} °C: vivos, pero menos y más débiles` });
    const xg = asm('intol', root, { title: "Zonas de intolerancia", sub: `por debajo de ${T.lo} y por encima de ${T.hi} °C: ninguno sobrevive` });
    const band = (g, pal, op, a, b, name) => area(B, g, { pal, opacity: op, name }).set(() => 0, () => 1, a, b);
    band(og, 'blue', 0.2, T.s1, T.s2, "Intervalo óptimo");
    band(sg, 'dark', 0.12, T.lo, T.s1, "Estrés, frío"); band(sg, 'dark', 0.12, T.s2, T.hi, "Estrés, calor");
    band(xg, 'red', 0.16, 0, T.lo, "Intolerancia, frío"); band(xg, 'red', 0.16, T.hi, T.max, "Intolerancia, calor");
    const cg = asm('tcurve', root, { title: "La curva de tolerancia", sub: "cuántos prosperan a cada temperatura" });
    curve(B, cg, M.perf, 0, T.max, { r: 0.045, name: "Abundancia relativa" });
    const pr = asm('probe', root, { title: "La temperatura del agua", sub: "barrida del frío al calor y de vuelta" });
    const pd = mover(pr, new THREE.SphereGeometry(0.12, 20, 14), { pal: 'red', tone: 'hi', name: "Lectura" });
    const gl = guide(pr, COLOR.red);
    // the stream below the graph: its water warms from left to right along the same temperature axis
    const fg = asm('fish', root, { title: "El pez", sub: `${T.fish} individuos: la mayoría donde las condiciones les convienen` });
    const y0 = -1.5;
    part(fg, box(T.max * B.ux + 0.4, 0.12, 1.6, 0.03), { mat: fade('blue', 0.3), pal: 'blue', tone: 'faint', pos: [B.P(T.max / 2, 0).x, y0 - 0.2, 0.4], name: "Arroyo" });
    const body = new THREE.SphereGeometry(1, 14, 10), tail = new THREE.ConeGeometry(0.06, 0.12, 8).rotateZ(Math.PI / 2);
    const fish = M.FISH_T.map((t, j) => {
      const g = new THREE.Group(); fg.add(g);
      const b = part(g, body, { pal: 'paper', tone: 'mid', name: "Peces" }); b.scale.set(0.16, 0.07, 0.06);
      part(g, tail, { pal: 'paper', tone: 'mid', pos: [-0.19, 0, 0], name: "Cola" });
      return { g, t, j };
    });
    labels.push(...B.tickLabels({ xName: "temperatura del agua (°C)", yName: "abundancia relativa" }),
      mark('intolerance', () => B.P(T.lo / 2, 1.08)), mark('stress', () => B.P((T.lo + T.s1) / 2, 1.08)), mark("rango óptimo", () => B.P((T.s1 + T.s2) / 2, 1.08)),
      mark('stress', () => B.P((T.s2 + T.hi) / 2, 1.08)), mark('intolerance', () => B.P((T.hi + T.max) / 2, 1.08)),
      mark('cold', () => V(B.P(0, 0).x - 0.6, y0, 0.4), 'tick'), mark('warm', () => V(B.P(T.max, 0).x + 1.0, y0, 0.4), 'tick'));
    const p = V();
    ups.push(s => {
      const t = M.probeT(s.c);
      putAt(B, pd, t, M.perf(t), 0.09); gl.set(B.P(t, 0, 0.03), B.P(t, 1, 0.03));
      fish.forEach(F => {
        // each fish wanders about its own temperature, slower where it is stressed; integer harmonics close the loop
        const ph = TAU * s.c / T.run, a = 0.7 * Math.sin((1 + F.j % 3) * ph + F.j * 2.1), da = Math.cos((1 + F.j % 3) * ph + F.j * 2.1);
        p.copy(B.P(F.t + a, 0)); p.y = y0 + 0.1 * Math.sin(2 * ph + F.j); p.z = 0.4 + 0.55 * Math.sin(ph * (1 + F.j % 2) + F.j * 1.3);
        F.g.position.copy(p); F.g.rotation.y = Math.PI * (1 - M.smooth(-0.3, 0.3, da));
      });
    });
  }

  // ---------- 2.5 natural disruptions: ice grows, the sea falls, the Bering land bridge opens and animals cross ----------
  {
    const x0 = ST.sea, u = M.SEA.mPerUnit, top = 40 / u, sill = M.SEA.sill / u, floor = -4.2, basin = -4;
    // the ground profile (west to east): Asia, the slope down to the strait's floor, the floor, the slope up to Alaska
    const prof = [[-7.5, top], [-3.6, top], [-2.2, sill], [2.2, sill], [3.6, top], [7.5, top]];
    const hAt = x => { for (let i = 1; i < prof.length; i++) if (x <= prof[i][0]) { const [a, ya] = prof[i - 1], [b, yb] = prof[i]; return ya + (yb - ya) * (x - a) / (b - a); } return top; };
    const sh = new THREE.Shape(); sh.moveTo(-7.5, floor); prof.forEach(([x, y]) => sh.lineTo(x, y)); sh.lineTo(7.5, floor); sh.lineTo(-7.5, floor);
    const lg = asm('land', root, { title: "Asia, el estrecho y Alaska", sub: `el fondo del estrecho está a unos ${-M.SEA.sill} m de profundidad` });
    part(lg, new THREE.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false }).translate(0, 0, -1.5), { pal: 'base', tone: 'mid', pos: [x0, 0, 0], name: "Tierra y fondo marino" });
    part(lg, box(15, 0.3, 2.6, 0.03), { pal: 'base', tone: 'lo', pos: [x0, basin - 0.15, -2.8], name: "Fondo del mar de Chukotka" });
    const wg = asm('ocean', root, { title: "El océano", sub: "su nivel baja a medida que el agua queda atrapada en el hielo" });
    const shelfW = mover(wg, new THREE.BoxGeometry(1, 1, 2.9), { mat: fade('blue', 0.4), pal: 'blue', tone: 'lo', name: "Agua sobre el estrecho" });
    const seaW = mover(wg, new THREE.BoxGeometry(15, 1, 2.6), { mat: fade('blue', 0.4), pal: 'blue', tone: 'lo', name: "Mar de Chukotka" });
    const ig = asm('ice', root, { title: "Capas de hielo", sub: "nieve que se acumula en tierra durante un periodo glacial" });
    const ice = mover(ig, new THREE.SphereGeometry(1, 32, 16, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Capa de hielo" });
    const ag = asm('animals', root, { title: "Animales migratorios", sub: "cruzan mientras el puente está seco" });
    const ab = new THREE.BoxGeometry(0.34, 0.18, 0.14), herd = Array.from({ length: M.ANIMALS }, (_, k) => ({ k, m: mover(ag, ab, { pal: 'red', tone: 'hi', name: "Animal" }) }));
    // a gauge of sea level at the left
    const gx = x0 - 8.2;
    lines(root, [gx, 0, 1.5, gx, M.SEA.low / u, 1.5, ...[0, -50, -100].flatMap(m => [gx - 0.12, m / u, 1.5, gx + 0.12, m / u, 1.5])], COLOR.axis);
    const lvl = mover(wg, new THREE.ConeGeometry(0.14, 0.3, 12).rotateZ(-Math.PI / 2), { pal: 'blue', tone: 'hi', name: "Nivel del mar" });
    labels.push(...[0, -50, -100].map(m => mark(`${m === 0 ? '0' : '−' + -m} m`, () => V(gx - 0.25, m / u, 1.5), 'tick')),
      mark("Asia", () => V(x0 - 5.6, top + 0.5, 0), 'board'), mark("Alaska", () => V(x0 + 4.4, top + 0.5, 0), 'board'),
      mark("Puente terrestre de Bering", () => V(x0, sill + 0.45, 0.6), 'mark'), mark("nivel del mar", () => V(gx - 0.2, 0.55, 1.5), 'axis'));
    ups.push(s => {
      const L = M.seaLevel(s.c) / u, i = M.iceShare(s.c), f = M.frac(s.c, M.SEA.run);
      seaW.scale.set(1, L - basin, 1); seaW.position.set(x0, (L + basin) / 2, -2.8);
      shelfW.visible = L > sill + 0.01;
      if (shelfW.visible) { const w = L >= top ? 15 : 4.4 + 2.8 * (L - sill) / (top - sill); shelfW.scale.set(w, L - sill + 0.02, 1); shelfW.position.set(x0, (L + sill) / 2 - 0.01, 0); }
      ice.scale.set(1.6 + 1.2 * i, 0.08 + 2.4 * i, 1.2); ice.position.set(x0 + 5.8, top, 0);
      lvl.position.set(gx - 0.3, L, 1.5);
      herd.forEach(A => {
        // each animal crosses within the dry window, then fades on the far side and reappears in Asia
        const [o1, o2] = M.OPEN, a = o1 + 0.04 + A.k * 0.04, b = o2 - 0.2 + A.k * 0.04, w = M.smooth(a, b, f);
        const x = -6.5 + 12.5 * w;
        A.m.position.set(x0 + x, hAt(x) + 0.12, -0.8 + A.k * 0.4);
        const sc = Math.min(1 - M.smooth(0.86, 0.95, f), M.smooth(0, 0.05, f));
        A.m.scale.setScalar(sc); A.m.visible = sc > 0.01;
      });
    });
  }

  // ---------- 2.6 adaptations: a drought starves shallow beaks; the survivors' offspring are shifted ----------
  {
    const x0 = ST.select, S = M.SEL;
    const B = graphBoard(root, { at: [x0 - 4.4 - 6 * 0.85, -2.4, 0], x: [6, 14], y: [0, 40], unit: [0.85, 0.11], grid: [1, 10], ticks: [1, 10] });
    const pg = asm('gen', root, { title: "Esta generación", sub: `${S.N} pinzones agrupados por profundidad del pico` });
    const dg = asm('starve', root, { title: "Selección", sub: `el ${Math.round(100 * (1 - M.SURVIVE))}% de picos menos profundos no puede romper las semillas duras` });
    const kg = asm('kids', root, { title: "La descendencia", sub: `su media se desplaza h² × S = ${M.RESP.toFixed(2)} mm` });
    const cur = bars(B, pg, 12, { pal: 'paper', tone: 'mid', name: "Pinzones", opacity: 1 });
    const nxt = bars(B, pg, 12, { pal: 'paper', tone: 'mid', name: "Pinzones", opacity: 1 });
    const red = bars(B, dg, 12, { pal: 'red', tone: 'hi', name: "Muriendo de hambre", opacity: 1 });
    const kid = bars(B, kg, 12, { pal: 'blue', tone: 'mid', name: "Descendencia", depth: 0.2, opacity: 0.85 });
    const cut = guide(dg, COLOR.red), mu = rod(pg, { r: 0.025, pal: 'ink', name: "Media" }), muK = rod(kg, { r: 0.025, pal: 'blue', name: "Media de la descendencia" });
    // a beak beside the graph, as deep as this generation's mean
    const bk = asm('beak', root, { title: "Un pico", sub: "los picos más profundos rompen semillas más duras" });
    part(bk, new THREE.SphereGeometry(0.7, 28, 18), { pal: 'paper', tone: 'mid', pos: [x0 + 4.1, 1.2, 0], name: "Cabeza" });
    const beak = mover(bk, new THREE.ConeGeometry(1, 1.3, 24).rotateZ(-Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Pico" });
    part(bk, new THREE.SphereGeometry(0.28, 16, 12), { pal: 'base', tone: 'mid', pos: [x0 + 4.1, -0.9, 0.2], name: "Semilla dura" });
    labels.push(...B.tickLabels({ xName: "profundidad del pico (mm)", yName: 'birds' }), mark("una semilla dura", () => V(x0 + 4.1, -1.45, 0.2), 'tick'));
    const at = (m, j) => [m + BIN(j)[0], m + BIN(j)[1]];
    const BIN = j => [M.BINS[j][0] * S.sd, M.BINS[j][1] * S.sd];
    const dead = j => M.BINS[j][1] <= S.cut + 1e-9;
    let shown = { g: 0, m: S.mu0 };
    labels.push({ cls: 'mark', html: '', at: () => B.P(13.2, 37), text: () => `generación ${shown.g}<br>media ${shown.m.toFixed(2)} mm` });
    ups.push(st => {
      const s = M.selStage(st.c), m0 = M.meanAt(s.g), m1 = M.meanAt(s.g + 1), keep = (1 - s.swap) * s.back;
      cur.set(M.BINS.map((b, j) => dead(j) && s.u > 0.15 ? null : [...at(m0, j), b[2] * keep]));
      red.set(M.BINS.map((b, j) => dead(j) && s.u > 0.15 ? [...at(m0, j), b[2] * (1 - s.die) * keep] : null));
      kid.set(M.BINS.map((b, j) => [...at(m1, j), b[2] * s.born * (1 - s.swap)]));
      nxt.set(M.BINS.map((b, j) => [...at(m1, j), b[2] * s.swap * (1 - s.fade)]));
      cut.visible = s.u > 0.15 && s.u < 0.9; cut.set(B.P(m0 + S.cut * S.sd, 0, 0.25), B.P(m0 + S.cut * S.sd, 40, 0.25));
      setRod(mu, B.P(m0, 0, 0.26), B.P(m0, 40, 0.26)); mu.visible = keep > 0.05;
      setRod(muK, B.P(m1, 0, 0.26), B.P(m1, 40, 0.26)); muK.visible = s.born > 0.05 && s.swap < 0.95;
      const m = m0 + (m1 - m0) * s.swap, d = 0.32 + 0.12 * (m - S.mu0);
      beak.scale.set(1, d, d * 0.8); beak.position.set(x0 + 4.1 + 0.62 + 0.65, 1.1, 0);
      shown = { g: s.swap > 0.5 ? s.g + 1 : s.g, m };
    });
  }

  // ---------- 2.7 ecological succession: bare rock to forest, the soil thickening under it ----------
  {
    const x0 = ST.succ, W = 10, D = 3;
    const rk = asm('rock', root, { title: "Roca madre", sub: "roca desnuda, como la que deja un glaciar en retirada o un flujo de lava" });
    part(rk, box(W, 0.8, D, 0.04), { pal: 'dark', tone: 'mid', pos: [x0, -0.4, 0], name: "Roca madre" });
    const sl = asm('soil', root, { title: "Suelo", sub: "formado por la meteorización y los restos de cada etapa" });
    const soil = mover(sl, new THREE.BoxGeometry(W - 0.02, 1, D - 0.02), { pal: 'base', tone: 'mid', name: "Suelo" });
    const geos = {
      pioneers: new THREE.CylinderGeometry(0.22, 0.24, 0.05, 14).translate(0, 0.025, 0),
      grasses: new THREE.ConeGeometry(0.07, 0.4, 8).translate(0, 0.2, 0),
      shrubs: new THREE.SphereGeometry(0.32, 16, 10).translate(0, 0.3, 0),
      pines: new THREE.ConeGeometry(0.45, 1.8, 18).translate(0, 1.4, 0),
      hardwoods: new THREE.SphereGeometry(0.75, 22, 14).translate(0, 2.2, 0),
    };
    const trunk = new THREE.CylinderGeometry(0.07, 0.09, 1, 10).translate(0, 0.5, 0);
    const NUM = { pioneers: 36, grasses: 40, shrubs: 14, pines: 9, hardwoods: 8 };
    const PAL = { pioneers: 'red', grasses: 'paper', shrubs: 'paper', pines: 'dark', hardwoods: 'paper' };
    const plants = M.GROUPS.map((G, gi) => {
      const g = asm(G.key, root, { title: G.name, sub: G.key === 'pioneers' ? "las especies pioneras: inician el suelo sobre la roca desnuda" : `etapa ${gi + 1} de la sucesión` });
      const n = NUM[G.key];
      return { G, list: Array.from({ length: n }, (_, k) => {
        const x = x0 - W / 2 + 0.5 + ((k * 0.7549 + gi * 0.21) % 1) * (W - 1), z = -D / 2 + 0.4 + ((k * 0.5698 + gi * 0.37) % 1) * (D - 0.8);   // an R2 sequence: spread in both directions
        const tr = G.key === 'pines' || G.key === 'hardwoods' ? mover(g, trunk, { pal: 'dark', tone: 'mid', name: "Tronco" }) : null;
        return { x, z, k, m: mover(g, geos[G.key], { pal: PAL[G.key], tone: 'mid', name: G.name }), tr };
      }) };
    });
    // the burn that starts a secondary succession: charred stumps
    const bg = asm('burn', root, { title: "Un incendio", sub: "mata las plantas pero deja el suelo y sus semillas" });
    const stumps = Array.from({ length: 10 }, (_, k) => mover(bg, cyl(0.14, 0.5, 10), { pal: 'red', tone: 'hi', name: "Tocón quemado" }));
    // the graph behind: biomass and the number of groups present over succession time
    const B = graphBoard(root, { at: [x0 - 4.2, 3.6, -3.4], x: [0, 1], y: [0, 1.1], unit: [8.4, 2.6], grid: [0.1, 0.25], ticks: [2, 2] });
    const cg = asm('curves', root, { title: "Biomasa y riqueza de especies", sub: "la biomasa aumenta; la riqueza alcanza su máximo donde se traslapan las etapas" });
    const bm = liveCurve(B, cg, { pal: 'ink', r: 0.035, name: "Biomasa total" });
    const vr = liveCurve(B, cg, { pal: 'blue', r: 0.035, name: "Riqueza de especies" });
    const now = mover(cg, new THREE.SphereGeometry(0.09, 16, 10), { pal: 'ink', tone: 'hi', name: "Ahora" });
    labels.push({ cls: 'axis', html: "<i>tiempo →</i>", at: () => B.P(1, 0).add(V(0.4, 0.2, 0)) }, { cls: 'axis', html: "<i>cantidad relativa</i>", at: () => B.P(0, 1.1).add(V(0.9, 0.15, 0)) },
      mark('biomass', () => B.P(0.93, M.biomass(0.93)).add(V(0.1, 0.32, 0))), mark("riqueza de especies", () => B.P(M.PEAK_T, M.variety(M.PEAK_T) / 3).add(V(0, 0.35, 0))));
    const vScale = 3;
    ups.push((s, look) => {
      const sec = M.SUCC.now = (look.sec || 0) >= 0.5 ? 1 : 0, t = M.succT(s.c, sec), u = M.succU(s.c), on = ends(u, 0.05);
      const d = M.soilDepth(t, sec) + 0.002;
      soil.scale.set(1, d, 1); soil.position.set(x0, d / 2, 0);
      for (const { G, list } of plants) {
        const a = M.groupOn(G, t, sec) * list.length;
        for (const P of list) {
          const sc = Math.min(1, Math.max(0, a - P.k)) * on;
          P.m.visible = sc > 0.01; P.m.position.set(P.x, d, P.z); P.m.scale.set(sc, sc, sc);
          if (P.tr) { P.tr.visible = P.m.visible; P.tr.position.set(P.x, d, P.z); P.tr.scale.set(sc, sc * (G.key === 'pines' ? 0.6 : 1.5), sc); }
        }
      }
      stumps.forEach((m, k) => { const v = sec ? (1 - M.smooth(0.02, 0.3, u)) * on : 0; m.visible = v > 0.01; m.position.set(x0 - 4 + k * 0.9, d + 0.25 * v, -0.9 + (k % 3) * 0.9); m.scale.set(1, v, 1); });
      const t0 = sec ? M.SUCC.secStart : 0;
      bm.set(x => M.biomass(x, sec), t0, Math.max(t, t0 + 0.002)); vr.set(x => M.variety(x, sec) / vScale, t0, Math.max(t, t0 + 0.002));
      bm.visible = vr.visible = on > 0.02; putAt(B, now, t, M.biomass(t, sec), 0.06);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
