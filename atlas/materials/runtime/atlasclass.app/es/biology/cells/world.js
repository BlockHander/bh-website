// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Cells and organelles are paper solids (cut away to show inside); membranes seen edge-on are rows of phospholipids,
// outside the cell above, cytoplasm below. Colour code: mitochondria (and the bacterium they came from) red,
// chloroplasts blue; on the transport pages red is Na⁺ and the diffusing solute, blue K⁺ and the pumped solute.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, liveTube, shadeMat, TONE, V } from '../engine/parts.js';
import { graphBoard, curve, dot, putAt } from '../kit.js';
import { molecule } from '../molecules.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { cell: 0, plant: 26, size: 52, fluid: 80, perm: 106, trans: 132, facil: 160, tonic: 186, pump: 212, comp: 238, endo: 264 };
export const CELL_R = 4, CELL_SY = 0.78;            // the animal cell: radius, and how much it is squashed in y
export const SIZE_U = 0.75;                         // world metres per µm of the growing cube

const TAU = 2 * Math.PI;
const { frac, smooth } = M;
let seed = 20250;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V(), T1 = V(), T2 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });

// many copies of one small solid (lipid heads, ions, ribosomes): put(x, y, z, s) between begin() and end().
// The mesh sits at `o` so its picking box is where its copies are.
function swarm(parent, geo, n, { pal = 'paper', tone = 'lo', name, o = [0, 0, 0], r = 6 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1, q = Q0, sy = s) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, sy, s); M4.compose(P3, q, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// a gentle wander in [−1, 1]: two sines with integer harmonics of the loop, so it closes on itself
const wob = (t, a, b, k1, k2) => 0.62 * Math.sin(TAU * k1 * t + a) + 0.38 * Math.sin(TAU * k2 * t + b);
// n particles wandering about homes inside the box [x0, x1] × [y0, y1] × [z0, z1]
function crowd(n, [x0, x1], [y0, y1], [z0, z1], amp = 0.35) {
  return Array.from({ length: n }, () => {
    const hx = (x1 - x0) / 2, hy = (y1 - y0) / 2, hz = (z1 - z0) / 2;
    return { h: [x0 + hx + (rand() * 2 - 1) * hx * (1 - amp), y0 + hy + (rand() * 2 - 1) * hy * (1 - amp), z0 + hz + (rand() * 2 - 1) * hz * (1 - amp)],
      a: [hx * amp, hy * amp, hz * amp], ph: Array.from({ length: 6 }, () => rand() * TAU), k: [1 + (rand() * 2 | 0), 2 + (rand() * 3 | 0), 1 + (rand() * 2 | 0)] };
  });
}
const at = (p, t, out = T1) => out.set(p.h[0] + p.a[0] * wob(t, p.ph[0], p.ph[1], p.k[0], p.k[1]), p.h[1] + p.a[1] * wob(t, p.ph[2], p.ph[3], p.k[2], p.k[1]), p.h[2] + p.a[2] * wob(t, p.ph[4], p.ph[5], p.k[0], p.k[2]));
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp3 = (a, b, u, out) => out.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u);
// a material of its own that can fade
const fadeMat = (pal, op = 1) => { const m = shadeMat(pal, { opacity: 0.999 }); m.uniforms.uOpacity.value = op; return m; };
const dbl = pal => { const m = shadeMat(pal).clone(); m.side = THREE.DoubleSide; return m; };

const headGeo = new THREE.SphereGeometry(0.13, 12, 8), tailGeo = cyl(0.032, 0.4, 6);
const ionGeo = new THREE.SphereGeometry(0.17, 16, 10), smallGeo = new THREE.SphereGeometry(0.13, 14, 9);

// a phospholipid bilayer lying in the xz plane at height y: heads (hydrophilic) on both faces, two tails each
// (hydrophobic) pointing in. holes: [[x, z, r]] left empty for proteins (a function, when they move). jiggle: amplitude.
function bilayer(parent, { o, w, d, sp = 0.3, holes = [], name = "Bicapa de fosfolípidos", jiggle = 0, chol = 0 }) {
  const nx = Math.round(w / sp), nz = Math.round(d / sp), n = nx * nz * 2;
  const r = Math.hypot(w, d) / 2 + 1;
  const heads = swarm(parent, headGeo, n, { pal: 'paper', tone: 'lo', name, o, r });
  const tails = swarm(parent, tailGeo, n * 2, { pal: 'dark', tone: 'faint', name, o, r });
  const ch = chol ? swarm(parent, new THREE.CapsuleGeometry(0.06, 0.22, 4, 8), chol * 2, { pal: 'ink', tone: 'lo', name: "Colesterol", o, r }) : null;
  const L = [];
  for (let s of [1, -1]) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++)
    L.push({ s, x: o[0] - w / 2 + (i + 0.5 + (j % 2) * 0.5) * sp - sp / 4, z: o[2] - d / 2 + (j + 0.5) * sp, ph: rand() * TAU, ph2: rand() * TAU, k: 1 + (rand() * 3 | 0), chol: false });
  for (let k = 0; k < chol * 2; k++) L[(rand() * L.length) | 0].chol = true;
  const set = (t = 0) => {
    const H = typeof holes === 'function' ? holes(t) : holes;
    heads.begin(); tails.begin(); ch?.begin();
    for (const l of L) {
      const x = l.x + jiggle * Math.sin(TAU * l.k * t + l.ph), z = l.z + jiggle * Math.cos(TAU * l.k * t + l.ph2);
      let hidden = false;
      for (const [hx, hz, hr] of H) if ((x - hx) ** 2 + (z - hz) ** 2 < hr * hr) { hidden = true; break; }
      if (hidden) continue;
      const y = o[1] + l.s * 0.5;
      if (l.chol) { ch.put(x, o[1] + l.s * 0.26, z); continue; }
      heads.put(x, y, z);
      tails.put(x - 0.045, o[1] + l.s * 0.27, z); tails.put(x + 0.045, o[1] + l.s * 0.27, z);
    }
    heads.end(); tails.end(); ch?.end();
  };
  set(0);
  return { heads, tails, set };
}

// a ring of cylinders through the membrane: a channel (r: ring radius)
function barrel(parent, { at: [x, y, z], n = 6, r = 0.42, rod = 0.17, h = 1.9, pal = 'paper', name }) {
  for (let k = 0; k < n; k++) { const a = TAU * k / n; part(parent, cyl(rod, h, 20), { pal, tone: 'mid', name, pos: [x + r * Math.cos(a), y, z + r * Math.sin(a)] }); }
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- opener and 2.1: an animal cell, cut away; vesicles carry a protein ER → Golgi → membrane ----------
  {
    const X = ST.cell, wedge = [THREE.MathUtils.degToRad(55), THREE.MathUtils.degToRad(165)];   // the open wedge, in phi: it faces the camera
    const shell = (r, pal, name, g, sy = 1) => { const geo = new THREE.SphereGeometry(r, 72, 48, wedge[1], TAU - (wedge[1] - wedge[0])); const m = part(g, geo, { pal, tone: 'mid', name, mat: dbl(pal) }); m.scale.y = sy; return m; };
    const mg = asm('membrane', root, { title: "Membrana plasmática", sub: "el límite de toda célula" });
    shell(CELL_R, 'paper', "Membrana plasmática", mg, CELL_SY).position.set(X, 0, 0);
    const N = V(X - 0.9, 0.1, -0.6);
    const ng = asm('nucleus', root, { title: "Núcleo", sub: "el ADN, dentro de una doble membrana" });
    shell(1.25, 'base', "Envoltura nuclear, membrana externa", ng).position.copy(N);
    shell(1.13, 'base', "Envoltura nuclear, membrana interna", ng).position.copy(N);
    part(ng, new THREE.SphereGeometry(0.45, 32, 20), { pal: 'ink', tone: 'mid', name: "Nucléolo", pos: [N.x + 0.15, N.y + 0.15, N.z + 0.1] });
    // rough ER: three curved sheets wrapped round the nucleus, studded with ribosomes
    const rg = asm('rer', root, { title: "Retículo endoplasmático rugoso", sub: "membranas cubiertas de ribosomas" });
    const rib = swarm(rg, new THREE.SphereGeometry(0.055, 8, 6), 600, { pal: 'ink', tone: 'lo', name: "Ribosomas unidos a membrana", o: N.toArray(), r: 3 });
    const dir = (ph, th) => V(-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th));
    const p0 = THREE.MathUtils.degToRad(-30), pl = THREE.MathUtils.degToRad(105), t0 = THREE.MathUtils.degToRad(48), tl = THREE.MathUtils.degToRad(84);
    rib.begin();
    for (const r of [1.6, 1.95, 2.3]) {
      part(rg, new THREE.SphereGeometry(r, 48, 24, p0, pl, t0, tl), { pal: 'base', tone: 'mid', name: "Membrana del RE", mat: dbl('base'), pos: N.toArray() });
      for (let i = 0; i < 16; i++) for (let j = 0; j < 9; j++) { const d = dir(p0 + pl * (i + 0.5) / 16, t0 + tl * (j + 0.5) / 9); rib.put(N.x + d.x * (r + 0.07), N.y + d.y * (r + 0.07), N.z + d.z * (r + 0.07)); }
    }
    rib.end();
    // smooth ER: tubes, below the nucleus
    const sg = asm('ser', root, { title: "Retículo endoplasmático liso", sub: "túbulos sin ribosomas: lípidos, desintoxicación" });
    for (let k = 0; k < 4; k++) {
      const pts = Array.from({ length: 9 }, (_, i) => V(X - 2.4 + i * 0.4, -1.35 - 0.2 * Math.sin(i * 1.3 + k) - k * 0.2, 0.2 + k * 0.45 + 0.25 * Math.cos(i * 0.9 + k)));
      part(sg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.085, 10), { pal: 'base', tone: 'mid', name: "RE liso" });
    }
    // Golgi: a stack of flattened sacs, cis face toward the ER
    const G = V(X + 1.9, 0.35, 0.3);
    const gg = asm('golgi', root, { title: "Complejo de Golgi", sub: "modifica, clasifica y empaqueta proteínas" });
    [0.85, 0.95, 1.0, 0.95, 0.8].forEach((rr, k) => {
      const m = part(gg, cyl(rr, 0.1, 40), { pal: 'base', tone: 'mid', name: k === 0 ? "Cara cis" : k === 4 ? "Cara trans" : "Cisterna", pos: [G.x + (k - 2) * 0.24, G.y, G.z], rot: [0, 0, Math.PI / 2] });
      m.scale.set(1, 1, 0.6);
    });
    // vesicles on the route
    const vg = asm('vesicles', root, { title: "Vesículas de transporte", sub: "llevan proteínas del retículo al Golgi y a la membrana" });
    const ves = Array.from({ length: M.VES.n }, () => part(vg, new THREE.SphereGeometry(0.19, 20, 14), { pal: 'blue', tone: 'hi', name: "Vesícula" }));
    ves.forEach(v => { v.userData.home = null; });
    const A = V(N.x + 1.5, N.y + 0.7, N.z + 1.6), B = V(G.x - 0.75, G.y + 0.1, G.z + 0.15), C = V(G.x + 0.75, G.y, G.z + 0.1);
    const Dd = V(0.93, 0.3, -0.2).normalize(), D = V(X + Dd.x * CELL_R * 0.97, Dd.y * CELL_R * CELL_SY * 0.97, Dd.z * CELL_R * 0.97);
    // mitochondria, lysosomes and free ribosomes in the cytoplasm
    const mt = asm('mito', root, { title: "Mitocondrias", sub: "doble membrana; respiración celular" });
    const mitos = [[X + 0.7, -1.7, 1.6, 0.4], [X - 2.6, -0.6, 1.9, 1.3], [X + 2.2, -1.4, -1.3, 2.2], [X + 0.3, 1.9, -1.2, 0.8]].map(([x, y, z, a]) => {
      const m = part(mt, new THREE.CapsuleGeometry(0.3, 0.75, 8, 20), { pal: 'red', tone: 'mid', name: "Mitocondria", pos: [x, y, z], rot: [0.3, a, Math.PI / 2] });
      m.userData.home = null; return { m, x, y, z, a };
    });
    const ly = asm('lyso', root, { title: "Lisosomas", sub: "sacos de enzimas hidrolíticas" });
    const lysos = [[X + 2.8, 1.0, 0.9], [X + 0.9, -0.6, 2.4], [X - 0.2, 2.0, 1.4]].map(([x, y, z]) => {
      const m = part(ly, new THREE.SphereGeometry(0.3, 24, 16), { pal: 'dark', tone: 'mid', name: "Lisosoma", pos: [x, y, z] }); m.userData.home = null; return { m, x, y, z, ph: rand() * TAU };
    });
    const fr = asm('ribo', root, { title: "Ribosomas libres", sub: "fabrican proteínas para el citosol" });
    const free = swarm(fr, new THREE.SphereGeometry(0.06, 8, 6), 70, { pal: 'ink', tone: 'lo', name: "Ribosoma libre", o: [X, 0, 0], r: 4 });
    const fpts = [];
    while (fpts.length < 70) {
      const p = V((rand() * 2 - 1) * 3.4, (rand() * 2 - 1) * 2.5, (rand() * 2 - 1) * 3.4);
      if ((p.x / 3.5) ** 2 + (p.y / 2.6) ** 2 + (p.z / 3.5) ** 2 < 1 && p.distanceTo(V(N.x - X, N.y, N.z)) > 2.6 && p.z > -0.5) fpts.push({ p, ph: rand() * TAU });
    }
    labels.push(
      mark('nucleus', () => V(N.x + 0.3, N.y - 1.0, N.z + 1.5)), mark("RE rugoso", () => V(N.x - 1.2, N.y + 2.0, N.z + 1.8)),
      mark("Golgi", () => V(G.x + 0.2, G.y + 1.2, G.z)), mark("RE liso", () => V(X - 2.2, -2.5, 1.6)),
      mark('mitochondrion', () => V(X + 0.7, -2.25, 1.6)), mark('lysosome', () => V(X + 0.9, -1.05, 2.5)),
      mark("membrana plasmática", () => V(X + 3.1, 2.9, -0.6)));
    ups.push(s => {
      const c = s.c;
      ves.forEach((v, k) => {
        const u = M.vesU(c, k);
        if (u < 0.35) { const w = smooth(0, 0.35, u); lerp3(A.toArray(), B.toArray(), w, v.position); v.position.y += 0.5 * Math.sin(Math.PI * w); }
        else if (u < 0.55) lerp3(B.toArray(), C.toArray(), smooth(0.35, 0.55, u), v.position);
        else { const w = smooth(0.55, 0.95, u); lerp3(C.toArray(), D.toArray(), w, v.position); v.position.y += 0.4 * Math.sin(Math.PI * w); }
        v.scale.setScalar(Math.max(smooth(0, 0.05, u) * (1 - smooth(0.93, 1, u)), 1e-3));
      });
      const t = c / 18;
      for (const q of mitos) { q.m.position.set(q.x + 0.12 * Math.sin(TAU * t + q.a), q.y + 0.1 * Math.cos(TAU * 2 * t + q.a), q.z); q.m.rotation.y = q.a + 0.25 * Math.sin(TAU * t + q.a); }
      for (const q of lysos) q.m.position.set(q.x + 0.15 * Math.sin(TAU * t + q.ph), q.y + 0.12 * Math.sin(TAU * 2 * t + q.ph), q.z + 0.1 * Math.cos(TAU * t + q.ph));
      free.begin(); for (const { p, ph } of fpts) free.put(X + p.x + 0.06 * Math.sin(TAU * 3 * t + ph), p.y + 0.06 * Math.cos(TAU * 2 * t + ph), p.z); free.end();
    });
  }

  // ---------- 2.1 a plant cell: wall, central vacuole, chloroplasts streaming round it ----------
  {
    const X = ST.plant, [W, H, D] = M.PLANT.wall, th = 0.22;
    const wg = asm('wall', root, { title: "Pared celular", sub: "celulosa, fuera de la membrana plasmática" });
    part(wg, box(W, H, th), { pal: 'base', tone: 'mid', name: "Pared celular", pos: [X, 0, -D / 2] });
    for (const sx of [-1, 1]) part(wg, box(th, H, D), { pal: 'base', tone: 'mid', name: "Pared celular", pos: [X + sx * W / 2, 0, 0] });
    for (const sy of [-1, 1]) part(wg, box(W, th, D), { pal: 'base', tone: 'mid', name: "Pared celular", pos: [X, sy * H / 2, 0] });
    const vg = asm('vacuole', root, { title: "Vacuola central", sub: "agua, iones y reservas, dentro del tonoplasto" });
    const [vw, vh, vd] = M.PLANT.vac;
    part(vg, box(vw, vh, vd, 1.0), { pal: 'paper', tone: 'mid', name: "Vacuola central", pos: [X, 0, -0.55] });
    const pn = asm('pnucleus', root, { title: "Núcleo", sub: "empujado a un lado por la vacuola" });
    part(pn, new THREE.SphereGeometry(0.62, 32, 20), { pal: 'base', tone: 'mid', name: "Núcleo", pos: [X + 0.9, -0.5, 1.15] });
    part(pn, new THREE.SphereGeometry(0.24, 20, 14), { pal: 'ink', tone: 'mid', name: "Nucléolo", pos: [X + 0.95, -0.45, 1.7] });
    const cg = asm('chloro', root, { title: "Cloroplastos", sub: "doble membrana; fotosíntesis" });
    const lens = new THREE.SphereGeometry(0.42, 28, 16); lens.scale(1, 0.48, 0.7);
    const caps = new THREE.CapsuleGeometry(0.15, 0.36, 6, 14);
    const pmg = asm('pmito', root, { title: "Mitocondrias", sub: "las células vegetales también los tienen" });
    // a loop round the vacuole in the gap inside the wall, and a second across its front face
    const sp = (v, e = 0.4) => Math.sign(v) * Math.abs(v) ** e;   // a rounded rectangle (superellipse)
    const loop = u => { const a = TAU * u; return [X + 3.05 * sp(Math.cos(a)), 2.1 * sp(Math.sin(a)), 0.35 + 0.25 * Math.sin(2 * a)]; };
    const items = [];
    for (let k = 0; k < 16; k++) items.push({ m: part(cg, lens, { pal: 'blue', tone: 'mid', name: "Cloroplasto" }), off: k / 16, spin: rand() * TAU });
    for (let k = 0; k < 4; k++) items.push({ m: part(pmg, caps, { pal: 'red', tone: 'mid', name: "Mitocondria" }), off: (k + 0.5) / 4 + 0.03, spin: rand() * TAU });
    items.forEach(it => { it.m.userData.home = null; });
    labels.push(mark("pared celular", () => V(X - W / 2 + 0.2, H / 2 + 0.45, 0.8)), mark("vacuola central", () => V(X - 0.9, 0.1, 0.9)),
      mark('chloroplast', () => { const p = loop(frac(0.25)); return V(p[0] - 1.2, p[1] + 0.5, p[2]); }), mark('nucleus', () => V(X + 0.9, -1.35, 1.3)));
    ups.push(s => {
      const t = s.c / M.PLANT.stream;
      for (const it of items) {
        const p = loop(frac(it.off + t)), q = loop(frac(it.off + t + 0.004));
        it.m.position.set(...p);
        it.m.rotation.set(it.spin, 0, Math.atan2(q[1] - p[1], q[0] - p[0]));
      }
    });
  }

  // ---------- 2.2 cell size: a cube growing, and its SA:V on graph paper ----------
  {
    const X = ST.size, O = V(X - 4.6, -1.6, 0);      // the cube's lower front-left corner sits at O − (0, 0, side)
    const cg = asm('cube', root, { title: "Una célula cúbica", sub: "lado s: superficie 6s², volumen s³" });
    const unit = new THREE.BoxGeometry(1, 1, 1);
    const cube = part(cg, unit, { pal: 'paper', tone: 'hi', name: "Cubo" }); cube.userData.home = null;
    const grid = lines(cg, [], COLOR.mid);          // the 1 µm squares on its faces
    const gpos = new Float32Array(3 * 2 * 3 * 2 * 6); grid.geometry.setAttribute('position', new THREE.BufferAttribute(gpos, 3)); grid.frustumCulled = false;
    part(root, box(5, 0.05, 5, 0.01), { pal: 'board', tone: 'faint', pos: [O.x + 1.6, O.y - 0.04, -1.6] });
    const B = graphBoard(root, { at: [X + 0.6, -2.2, 0], x: [0, 4.5], y: [0, 6.5], unit: 0.8, grid: [0.5, 0.5], ticks: [1, 1] });
    const rg = asm('ratio', root, { title: "relación superficie/volumen según el lado", sub: "6/s: si el lado se reduce a la mitad, la relación se duplica" });
    curve(B, rg, M.ratio, 0.92, 4.5, { r: 0.035 });
    for (const sd of M.SIZE.sides) putAt(B, dot(rg, { r: 0.07, pal: 'ink', name: `s = ${sd}` }), sd, M.ratio(sd), 0.05);
    const pt = dot(rg, { pal: 'red', r: 0.11, name: "Este cubo" }); pt.userData.home = null;
    let side = 1;
    labels.push(...B.tickLabels({ xName: "s (µm)", yName: "SA:V (µm<sup>−1</sup>)" }),
      { ...mark('', () => V(O.x + side * SIZE_U / 2, O.y - 0.35, 0.25)), text: () => `<i>s</i> = ${side.toFixed(2)} µm` });
    ups.push(st => {
      side = M.sizeS(st.c);
      const w = side * SIZE_U;
      cube.scale.set(w, w, w); cube.position.set(O.x + w / 2, O.y + w / 2, -w / 2);
      // a square grid of 1 µm on the three faces the camera sees; drawn as the segments it needs
      let k = 0; const segs = [];
      for (let i = 1; i < side - 1e-6 && i < 4; i++) segs.push(i);
      const arr = [];
      for (const i of segs) {
        const d = i * SIZE_U;
        arr.push(O.x + d, O.y, 0.005, O.x + d, O.y + w, 0.005,  O.x, O.y + d, 0.005, O.x + w, O.y + d, 0.005);            // front face
        arr.push(O.x + d, O.y + w + 0.005, 0, O.x + d, O.y + w + 0.005, -w,  O.x, O.y + w + 0.005, -d, O.x + w, O.y + w + 0.005, -d);   // top
        arr.push(O.x + w + 0.005, O.y + d, 0, O.x + w + 0.005, O.y + d, -w,  O.x + w + 0.005, O.y, -d, O.x + w + 0.005, O.y + w, -d);   // right
      }
      gpos.fill(0); gpos.set(arr.slice(0, gpos.length)); k = arr.length / 3;
      grid.geometry.setDrawRange(0, k); grid.geometry.attributes.position.needsUpdate = true;
      putAt(B, pt, side, M.ratio(side), 0.09);
    });
  }

  // ---------- 2.3 the fluid mosaic: a patch of bilayer, its proteins drifting through it ----------
  {
    const X = ST.fluid, o = [X, 0, 0], w = 10, d = 6;
    const PR = [   // integral proteins: x, z (home), radius, drift amplitudes, harmonics, height above/below, glyco?
      { h: [-3, 0.6], r: 0.55, a: [0.9, 0.5], k: [1, 2], glyco: true },
      { h: [-0.6, -1.2], r: 0.7, a: [0.8, 0.6], k: [2, 1], glyco: false },
      { h: [1.9, 0.9], r: 0.5, a: [1.0, 0.5], k: [1, 3], glyco: true },
      { h: [3.6, -1.3], r: 0.45, a: [0.6, 0.5], k: [3, 1], glyco: false },
    ].map(p => ({ ...p, ph: [rand() * TAU, rand() * TAU] }));
    const pos = (p, t) => [X + p.h[0] + p.a[0] * Math.sin(TAU * p.k[0] * t + p.ph[0]), p.h[1] + p.a[1] * Math.sin(TAU * p.k[1] * t + p.ph[1])];
    const lg = asm('lipids', root, { title: "Bicapa de fosfolípidos", sub: "cabezas hidrofílicas hacia afuera, colas hidrofóbicas hacia adentro" });
    const bl = bilayer(lg, { o, w, d, sp: 0.32, jiggle: 0.04, chol: 46, holes: t => PR.map(p => [...pos(p, t), p.r + 0.05]) });
    const pg = asm('proteins', root, { title: "Proteínas integrales", sub: "las zonas hidrofóbicas centrales atraviesan la bicapa" });
    const gg = asm('glyco', root, { title: "Glucoproteínas", sub: "cadenas de carbohidratos, solo en el exterior" });
    const pp = asm('peripheral', root, { title: "Proteínas periféricas", sub: "unidas a la superficie, no dentro de la bicapa" });
    const bead = new THREE.SphereGeometry(0.1, 12, 8);
    PR.forEach(p => {
      p.g = new THREE.Group(); pg.add(p.g);
      // a bundle of helices: three cylinders, the protein's hydrophobic band in the bilayer
      for (let k = 0; k < 3; k++) { const a = TAU * k / 3; const m = part(p.g, cyl(p.r * 0.55, 1.7, 24), { pal: 'blue', tone: 'mid', name: "Proteína integral", pos: [p.r * 0.45 * Math.cos(a), 0, p.r * 0.45 * Math.sin(a)] }); m.userData.home = null; }
      if (p.glyco) {
        p.c = new THREE.Group(); gg.add(p.c);
        [[0, 0.95, 0], [0.12, 1.15, 0.05], [0.05, 1.35, 0.1], [0.25, 1.5, 0.05], [-0.15, 1.5, 0.15], [-0.25, 1.68, 0.2]].forEach(q => { const m = part(p.c, bead, { pal: 'ink', tone: 'mid', name: "Cadena de carbohidratos", pos: q }); m.userData.home = null; });
      }
    });
    const per = [{ h: [-1.8, 1.4], a: [0.7, 0.4] }, { h: [2.8, -0.2], a: [0.5, 0.5] }].map(p => ({ ...p, k: [1, 2], ph: [rand() * TAU, rand() * TAU], m: part(pp, box(0.9, 0.35, 0.6, 0.15), { pal: 'dark', tone: 'mid', name: "Proteína periférica" }) }));
    per.forEach(p => { p.m.userData.home = null; });
    labels.push(mark("fuera de la célula", () => V(X - w / 2 + 0.6, 1.9, -d / 2)), mark('cytoplasm', () => V(X - w / 2 + 0.4, -1.3, d / 2)),
      mark('glycoprotein', () => { const [x, z] = pos(PR[0], last); return V(x, 2.0, z); }), mark('cholesterol', () => V(X + w / 2 + 0.3, 0.1, d / 2 - 0.3)));
    let last = 0;
    ups.push(s => {
      const t = s.c / M.FLUID.run; last = t;
      bl.set(t);
      PR.forEach(p => { const [x, z] = pos(p, t); p.g.position.set(x, 0, z); p.g.rotation.y = TAU * t * p.k[0]; if (p.c) { p.c.position.set(x, 0, z); p.c.rotation.y = TAU * t * p.k[0]; } });
      per.forEach(p => p.m.position.set(X + p.h[0] + p.a[0] * Math.sin(TAU * p.k[0] * t + p.ph[0]), -0.75, p.h[1] + p.a[1] * Math.sin(TAU * p.k[1] * t + p.ph[1])));
    });
  }

  // ---------- 2.4 permeability: five kinds of molecule meet a bare bilayer ----------
  {
    const X = ST.perm, w = 11, d = 2.4;
    const bg = asm('pbilayer', root, { title: "El núcleo hidrofóbico de la bicapa", sub: "la barrera: lo polar y lo cargado es rechazado" });
    bilayer(bg, { o: [X, 0, 0], w, d });
    const unitA = 0.42;
    const kinds = {
      o2: { asm: ['nonpolar', "Moléculas pequeñas no polares", "El O₂ y el CO₂ se disuelven a través del núcleo"], make: g => molecule(g, { atoms: [['O', -0.6, 0], ['O', 0.6, 0]], bonds: [[0, 1, 2]], unit: unitA, stick: true, name: "O₂" }) },
      co2: { asm: ['nonpolar'], make: g => molecule(g, { atoms: [['O', -1.16, 0], ['C', 0, 0], ['O', 1.16, 0]], bonds: [[0, 1, 2], [1, 2, 2]], unit: unitA, stick: true, name: "CO₂" }) },
      h2o: { asm: ['water', "Agua", "pequeña pero polar: un goteo a través de la bicapa"], make: g => molecule(g, { atoms: [['O', 0, 0], ['H', 0.76, 0.59], ['H', -0.76, 0.59]], bonds: [[0, 1], [0, 2]], unit: unitA, stick: true, name: "H₂O" }) },
      glu: { asm: ['polar', "Glucosa", "grande y polar: rechazada"], make: g => molecule(g, { atoms: [0, 1, 2, 3, 4, 5].map(k => [k === 0 ? 'O' : 'C', 1.4 * Math.cos(TAU * k / 6), 1.4 * Math.sin(TAU * k / 6)]).concat([['O', 2.5, 1.2], ['O', -2.5, 1.0], ['O', 0.2, -2.6]]), bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [4, 7], [2, 8]], unit: 0.22, stick: true, name: "Glucosa" }) },
      na: { asm: ['ions', "Iones", "Na⁺, K⁺, Cl⁻: con carga, rechazados"], make: g => { const gg = new THREE.Group(); g.add(gg); part(gg, new THREE.SphereGeometry(0.28, 24, 16), { pal: 'red', tone: 'mid', name: "Na⁺" }); return { group: gg }; } },
    };
    const groups = {};
    for (const [k, v] of Object.entries(kinds)) if (v.asm[1]) groups[v.asm[0]] = asm(v.asm[0], root, { title: v.asm[1], sub: v.asm[2] });
    const lanes = [['o2', -4.2, [1, 1, 1]], ['co2', -2.1, [1, 1, 1]], ['h2o', 0, [1, 0, 0]], ['glu', 2.1, [0, 0, 0]], ['na', 4.2, [0, 0, 0]]];
    const mols = [];
    for (const [k, x, cross] of lanes) cross.forEach((cr, j) => {
      const m = kinds[k].make(groups[kinds[k].asm[0]]).group;
      mols.push({ g: m, x: X + x, cross: cr, off: j / 3, ph: rand() * TAU, spin: [1 + (rand() * 2 | 0), 1 + (rand() * 2 | 0)] });
    });
    labels.push(...[["O<sub>2</sub>", -4.2], ["CO<sub>2</sub>", -2.1], ["H<sub>2</sub>O", 0], ['glucose', 2.1], ["Na<sup>+</sup>", 4.2]].map(([h, x]) => mark(h, () => V(X + x, 3.35, 0))),
      mark('outside', () => V(X - w / 2 + 0.7, 1.15, 1.2), 'axis'), mark('cytoplasm', () => V(X - w / 2 + 0.8, -1.15, 1.2), 'axis'));
    ups.push(s => {
      for (const q of mols) {
        const u = frac(s.c / M.PERM_RUN + q.off);
        const y = q.cross ? 2.9 - 5.8 * u : 0.95 + 1.95 * Math.abs(Math.cos(Math.PI * u));
        q.g.position.set(q.x + 0.25 * Math.sin(TAU * u + q.ph), y, 0.3 * Math.cos(TAU * u + q.ph));
        q.g.rotation.set(TAU * q.spin[0] * u, TAU * q.spin[1] * u, 0);
        q.g.scale.setScalar(Math.max(ends(u), 1e-3));
      }
    });
  }

  // ---------- 2.5 transport: diffusion down a gradient, a pump up one, and vesicles ----------
  {
    const X = ST.trans, w = 15, d = 2.4, PX = X + 0.4;
    bilayer(root, { o: [X, 0, 0], w, d, holes: [[PX, 0, 0.9]] });
    const dg = asm('diffuse', root, { title: "Transporte pasivo", sub: "movimiento neto de mayor a menor concentración" });
    const red = swarm(dg, smallGeo, 40, { pal: 'red', tone: 'mid', name: "Soluto (difundiéndose)", o: [X - 4.5, 0, 0], r: 4 });
    const top = crowd(M.TRANS.top, [X - 6.8, X - 2.2], [0.95, 3.1], [-1, 1]), bot = crowd(M.TRANS.bottom, [X - 6.8, X - 2.2], [-3.1, -0.95], [-1, 1]);
    const xing = [0, 1, 2, 3].map(k => ({ x: X - 6.2 + k * 1.2, off: k / 4, up: k === 2 }));
    const ag = asm('active', root, { title: "Transporte activo", sub: "contra el gradiente, con gasto de ATP" });
    const blue = swarm(ag, smallGeo, 30, { pal: 'blue', tone: 'mid', name: "Soluto (bombeado)", o: [PX, 0, 0], r: 4 });
    const btop = crowd(M.TRANS.pumpedTop, [PX - 1.7, PX + 1.9], [0.95, 3.1], [-1, 1]), bbot = crowd(M.TRANS.pumpedBottom, [PX - 1.7, PX + 1.9], [-3.1, -0.95], [-1, 1]);
    const halves = [-1, 1].map(sx => { const m = part(ag, box(0.75, 2.0, 1.3, 0.25), { pal: 'paper', tone: 'mid', name: "Proteína bomba" }); m.userData.home = null; return { m, sx }; });
    const atp = part(ag, new THREE.SphereGeometry(0.2, 20, 14), { pal: 'ink', tone: 'mid', name: "ATP" }); atp.userData.home = null;
    const xg = asm('exocyt', root, { title: "Exocitosis", sub: "una vesícula se fusiona con la membrana y se vacía al exterior" });
    const ng = asm('endocyt', root, { title: "Endocitosis", sub: "la membrana se pliega alrededor del material y se estrangula" });
    const vgeo = new THREE.SphereGeometry(0.62, 32, 20);
    const exV = part(xg, vgeo, { pal: 'paper', tone: 'mid', name: "Vesícula", mat: fadeMat('paper', 0.55) }), enV = part(ng, vgeo, { pal: 'paper', tone: 'mid', name: "Vesícula", mat: fadeMat('paper', 0.55) });
    exV.userData.home = enV.userData.home = null;
    const cargo = (g, name) => [0, 1, 2, 3].map(() => { const m = part(g, new THREE.SphereGeometry(0.14, 14, 10), { pal: 'ink', tone: 'mid', name }); m.userData.home = null; return m; });
    const exC = cargo(xg, "Carga"), enC = cargo(ng, "Carga");
    const EX = X + 4.4, EN = X + 6.4, cof = [[-0.2, 0.15], [0.2, 0.1], [0, -0.2], [0.05, 0.3]];
    labels.push(mark('high', () => V(X - 4.5, 3.5, 0), 'axis'), mark('low', () => V(X - 4.5, -3.5, 0), 'axis'),
      mark('ATP', () => atp.visible && atp.scale.x > 0.3 ? atp.position.clone().add(V(-0.45, 0, 0)) : null), mark('pump', () => V(PX, 1.5, 0.8)),
      mark('exocytosis', () => V(EX, 3.4, 0)), mark('endocytosis', () => V(EN, -3.4, 0)));
    ups.push(s => {
      const t = s.c / M.TRANS.run, u = frac(t);
      red.begin();
      for (const p of top) { const q = at(p, t); red.put(q.x, q.y, q.z); }
      for (const p of bot) { const q = at(p, t); red.put(q.x, q.y, q.z); }
      for (const q of xing) { const v = frac(t + q.off), y = q.up ? -3.0 + 6 * v : 3.0 - 6 * v; red.put(q.x + 0.3 * Math.sin(TAU * v), y, 0.4 * Math.cos(TAU * v), ends(v, 0.12)); }
      red.end();
      // the pump: open below (0–0.45), closed and turning (0.45–0.55), open above (0.55–0.95)
      const open = Math.cos(TAU * u);   // +1 open to the cytoplasm, −1 open outside
      halves.forEach(({ m, sx }) => { m.position.set(PX + sx * 0.42, 0, 0); m.rotation.z = -sx * 0.22 * open; });
      blue.begin();
      for (const p of btop) { const q = at(p, t); blue.put(q.x, q.y, q.z); }
      for (const p of bbot) { const q = at(p, t); blue.put(q.x, q.y, q.z); }
      const y = u < 0.3 ? -2.6 + 2.6 * smooth(0, 0.3, u) : u < 0.6 ? 0 : 2.6 * smooth(0.6, 0.9, u);
      blue.put(PX, y, 0, ends(u, 0.06)); blue.end();
      atp.position.set(PX - 1.4 + 1.0 * smooth(0, 0.3, u), -1.6 + 0.3 * smooth(0, 0.3, u), 0.3); atp.scale.setScalar(Math.max(smooth(0, 0.08, u) * (1 - smooth(0.3, 0.42, u)), 1e-3));
      // exocytosis: rise (0–0.5), fuse (0.5–0.65), cargo out (0.65–1)
      const ve = u < 0.5 ? smooth(0, 0.5, u) : 1, f = smooth(0.5, 0.65, u);
      exV.position.set(EX, -3.0 + 2.5 * ve, 0); exV.scale.set(1 + 0.6 * f, Math.max(1 - f, 1e-3), 1 + 0.6 * f); exV.visible = u < 0.66;
      exV.material.uniforms.uOpacity.value = 0.55 * smooth(0, 0.08, u);
      exC.forEach((m, k) => { const out = smooth(0.55, 1, u); m.position.set(EX + cof[k][0] * (1 + 4 * out), exV.position.y * (1 - out) + (0.4 + 2.4 * out) + cof[k][1] - (u < 0.55 ? 0.4 : 0), cof[k][1]); m.scale.setScalar(Math.max(smooth(0, 0.08, u) * (1 - smooth(0.9, 1, u)), 1e-3)); });
      // endocytosis: cargo arrives (0–0.3), the membrane wraps it (0.3–0.5), the vesicle sinks (0.5–1)
      const g2 = smooth(0.3, 0.5, u), sink = smooth(0.5, 0.95, u);
      enV.visible = u > 0.3; enV.position.set(EN, 0.3 - 3.0 * sink, 0); enV.scale.set(1.6 - 0.6 * g2, Math.max(g2, 1e-3), 1.6 - 0.6 * g2);
      enV.material.uniforms.uOpacity.value = 0.55 * (1 - smooth(0.9, 1, u));
      enC.forEach((m, k) => { const ar = smooth(0, 0.3, u); m.position.set(EN + cof[k][0], 3.0 - 2.7 * ar - 3.0 * sink + cof[k][1], cof[k][1]); m.scale.setScalar(Math.max(ends(u, 0.08), 1e-3)); });
    });
  }

  // ---------- 2.6 facilitated diffusion: K⁺ single file through a channel, water through an aquaporin ----------
  {
    const X = ST.facil, w = 11, d = 2.4, CX = X - 2.3, AX = X + 2.4;
    bilayer(root, { o: [X, 0, 0], w, d, holes: [[CX, 0, 0.75], [AX, 0, 0.65]] });
    const chg = asm('channel', root, { title: "Proteína de canal", sub: "un poro lleno de agua que deja pasar un solo tipo de ion" });
    barrel(chg, { at: [CX, 0, 0], n: 6, r: 0.42, rod: 0.17, h: 2.3, pal: 'dark', name: "Proteína de canal" });
    const aq = asm('aqua', root, { title: "Acuaporina", sub: "un canal para el agua, en fila india" });
    barrel(aq, { at: [AX, 0, 0], n: 5, r: 0.36, rod: 0.15, h: 2.3, pal: 'dark', name: "Acuaporina" });
    const kg = asm('kions', root, { title: "Iones K⁺", sub: "abundantes dentro: salen, a favor de su gradiente" });
    const kIons = swarm(kg, ionGeo, 30, { pal: 'blue', tone: 'mid', name: "K⁺", o: [CX, 0, 0], r: 4 });
    const kin = crowd(14, [X - 5.2, X - 0.4], [-3.0, -0.95], [-1, 1]), kout = crowd(3, [X - 5.2, X - 0.4], [0.95, 3.0], [-1, 1]);
    const nag = asm('naions', root, { title: "Iones Na⁺", sub: "capa de agua demasiado grande para este canal" });
    const naIons = swarm(nag, ionGeo, 20, { pal: 'red', tone: 'mid', name: "Na⁺", o: [CX, 0, 0], r: 4 });
    const nout = crowd(11, [X - 5.2, X - 0.4], [0.95, 3.0], [-1, 1]), nin = crowd(3, [X - 5.2, X - 0.4], [-3.0, -0.95], [-1, 1]);
    const H2O = { atoms: [['O', 0, 0], ['H', 0.76, 0.59], ['H', -0.76, 0.59]], bonds: [[0, 1], [0, 2]], unit: 0.38, stick: true, name: "H₂O" };
    const wg = asm('wfile', root, { title: "Moléculas de agua", sub: "entra: la célula está en una solución hipotónica" });
    const wx = Array.from({ length: M.FACIL.wPer }, (_, k) => ({ g: molecule(wg, H2O).group, off: k / M.FACIL.wPer, ph: rand() * TAU }));
    const wbg = [...crowd(6, [AX - 1.8, AX + 2.6], [1.0, 3.0], [-1, 1]), ...crowd(5, [AX - 1.8, AX + 2.6], [-3.0, -1.0], [-1, 1])].map(p => ({ p, g: molecule(wg, H2O).group }));
    labels.push(mark("canal de K<sup>+</sup>", () => V(CX, 1.45, 0.7)), mark('aquaporin', () => V(AX, 1.45, 0.7)),
      mark('outside', () => V(X + 0.2, 3.3, 0), 'axis'), mark('cytoplasm', () => V(X + 0.2, -3.3, 0), 'axis'));
    // a path through a pore at x0: in from (xs, ys), single file through (0.35–0.65), out to (xe, ye)
    const pore = (u, x0, xs, ys, xe, ye, out) => {
      if (u < 0.35) { const v = smooth(0, 0.35, u); return out.set(xs + (x0 - xs) * v, ys + (Math.sign(ys) * 1.1 - ys) * v, 0); }
      if (u < 0.65) { const v = (u - 0.35) / 0.3; return out.set(x0, Math.sign(ys) * 1.1 * (1 - 2 * v), 0); }
      const v = smooth(0.65, 1, u); return out.set(x0 + (xe - x0) * v, -Math.sign(ys) * 1.1 + (ye + Math.sign(ys) * 1.1) * v, 0);
    };
    ups.push(s => {
      const t = s.c / M.FACIL.run;
      kIons.begin();
      for (const p of kin) { const q = at(p, t); kIons.put(q.x, q.y, q.z); }
      for (const p of kout) { const q = at(p, t); kIons.put(q.x, q.y, q.z); }
      for (let k = 0; k < M.FACIL.kPer; k++) { const u = frac(t * 1 + k / M.FACIL.kPer); const q = pore(u, CX, CX - 1.6 + k * 0.8, -2.8, CX + 1.6 - k * 0.8, 2.8, T2); kIons.put(q.x, q.y, q.z, ends(u, 0.1)); }
      kIons.end();
      naIons.begin();
      for (const p of nout) { const q = at(p, t); naIons.put(q.x, q.y, q.z); }
      for (const p of nin) { const q = at(p, t); naIons.put(q.x, q.y, q.z); }
      naIons.end();
      for (const q of wx) {
        const u = frac(t + q.off), p = pore(u, AX, AX - 1.2 + q.off * 2.4, 2.8, AX + 1.2 - q.off * 2.4, -2.8, T2);
        q.g.position.copy(p); q.g.rotation.set(TAU * u, q.ph, 0); q.g.scale.setScalar(Math.max(ends(u, 0.1), 1e-3));
      }
      for (const { p, g } of wbg) { g.position.copy(at(p, t)); g.rotation.set(TAU * t + p.ph[0], TAU * t + p.ph[1], 0); }
    });
  }

  // ---------- 2.7 tonicity: an animal cell and a plant cell in a bath whose concentration swings ----------
  {
    const X = ST.tonic, BW = 11, BH = 5.4, BD = 4.2;
    const bg = asm('bath', root, { title: "La solución", sub: "su concentración de solutos oscila de 0.15 M a 0.60 M" });
    const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(BW, BH, BD)); const el = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: COLOR.mid })); el.userData = { noEdge: true }; el.position.set(X, 0, 0); bg.add(el);
    part(bg, box(BW, 0.08, BD, 0.02), { pal: 'board', tone: 'faint', name: "Baño", pos: [X, -BH / 2 - 0.04, 0] });
    const AC = V(X - 2.6, 0, 0), PC = V(X + 2.6, 0, 0), R0 = 1.25, PW = 2.5;
    const sol = swarm(bg, smallGeo, 80, { pal: 'dark', tone: 'mid', name: "Soluto", o: [X, 0, 0], r: 7 });
    const spots = [];
    while (spots.length < 80) {
      const p = V(X + (rand() - 0.5) * (BW - 0.5), (rand() - 0.5) * (BH - 0.5), (rand() - 0.5) * (BD - 0.5));
      if (p.distanceTo(AC) > R0 * 1.3 + 0.2 && (Math.abs(p.x - PC.x) > PW / 2 + 0.25 || Math.abs(p.y) > PW / 2 + 0.25 || Math.abs(p.z) > 1.15)) spots.push({ p, ph: rand() * TAU });
    }
    const ag = asm('acell', root, { title: "Célula animal", sub: "sin pared: se hincha o se encoge con el agua" });
    const cellM = part(ag, new THREE.SphereGeometry(1, 48, 32), { pal: 'paper', tone: 'mid', name: "Célula animal", mat: fadeMat('paper', 0.5) }); cellM.userData.home = null; cellM.position.copy(AC);
    const inside = swarm(ag, smallGeo, 12, { pal: 'dark', tone: 'mid', name: "Soluto en el interior", o: AC.toArray(), r: 2 });
    const ins = Array.from({ length: 12 }, () => { const v = V(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1); return v.normalize().multiplyScalar(0.25 + 0.5 * rand()); });
    const arrows = Array.from({ length: 6 }, (_, k) => ({ a: arrow(ag, 'blue', { r: 0.035, head: 0.18, headR: 0.09, name: "Agua" }), d: V(Math.cos(TAU * k / 6), Math.sin(TAU * k / 6), 0.35).normalize() }));
    const pg = asm('pcell', root, { title: "Célula vegetal", sub: "su pared convierte el hinchamiento en presión" });
    const wallE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(PW, PW, 2.1)), new THREE.LineBasicMaterial({ color: COLOR.ink })); wallE.userData = { noEdge: true }; wallE.position.copy(PC); pg.add(wallE);
    part(pg, box(PW + 0.16, PW + 0.16, 0.12), { pal: 'base', tone: 'mid', name: "Pared celular", pos: [PC.x, 0, -1.08] });
    const proto = part(pg, box(1, 1, 1, 0.25), { pal: 'paper', tone: 'mid', name: "Protoplasto", mat: fadeMat('paper', 0.55) }); proto.userData.home = null; proto.position.copy(PC);
    const vac = part(pg, box(1, 1, 1, 0.25), { pal: 'base', tone: 'mid', name: "Vacuola central" }); vac.userData.home = null; vac.position.copy(PC);
    let C = M.TON.C0, Ci = M.TON.C0;
    labels.push({ ...mark('', () => V(X, BH / 2 + 0.45, 0), 'board'), text: () => `baño ${C.toFixed(2)} M · ${M.tonicity(C, Ci)} para la célula animal` },
      mark("célula animal", () => V(AC.x, -1.95, 1.2)), mark("célula vegetal", () => V(PC.x, -1.95, 1.2)));
    ups.push(s => {
      C = M.cOut(s.c); Ci = M.cIn(s.c);
      const t = s.c / M.TON.run, n = Math.round(80 * C / M.TON.hi);
      sol.begin(); for (let k = 0; k < n; k++) { const { p, ph } = spots[k]; sol.put(p.x + 0.12 * Math.sin(TAU * 2 * t + ph), p.y + 0.12 * Math.cos(TAU * 3 * t + ph), p.z); } sol.end();
      const r = R0 * Math.cbrt(M.volFactor(s.c));
      cellM.scale.setScalar(r);
      inside.begin(); for (const v of ins) inside.put(AC.x + v.x * r, AC.y + v.y * r, AC.z + v.z * r); inside.end();
      const dPsi = M.psiOut(s.c) - M.psiCell(s.c);      // > 0: water moves in
      for (const { a, d } of arrows) {
        const len = Math.min(Math.abs(dPsi) * 0.35, 0.9);
        if (dPsi > 0) setArrow(a, T1.copy(AC).addScaledVector(d, r + 0.15 + len), T2.copy(d).multiplyScalar(-len));
        else setArrow(a, T1.copy(AC).addScaledVector(d, r + 0.1), T2.copy(d).multiplyScalar(len));
      }
      const f = Math.cbrt(M.plantVol(s.c)), sz = (PW - 0.12) * f;
      proto.scale.set(sz, sz, 1.95 * f); vac.scale.set(sz * 0.72, sz * 0.72, 1.95 * f * 0.72);
    });
  }

  // ---------- 2.8 the sodium–potassium pump: 3 Na⁺ out, 2 K⁺ in, per ATP ----------
  {
    const X = ST.pump, w = 10, d = 2.4;
    bilayer(root, { o: [X, 0, 0], w, d, holes: [[X, 0, 1.0]] });
    const pg = asm('pump', root, { title: "Bomba Na⁺/K⁺", sub: "una ATPasa: cambia de forma para mover iones contra sus gradientes" });
    const halves = [-1, 1].map(sx => { const m = part(pg, box(0.85, 2.3, 1.5, 0.3), { pal: 'base', tone: 'mid', name: "Proteína bomba", mat: fadeMat('base', 0.6) }); m.userData.home = null; return { m, sx }; });
    const ng = asm('na', root, { title: "Na⁺", sub: "bombeado hacia fuera: alto afuera, bajo adentro" });
    const kg = asm('k', root, { title: "K⁺", sub: "bombeado hacia dentro: alto adentro, bajo afuera" });
    const nas = swarm(ng, ionGeo, 24, { pal: 'red', tone: 'mid', name: "Na⁺", o: [X, 0, 0], r: 5 }), ks = swarm(kg, ionGeo, 24, { pal: 'blue', tone: 'mid', name: "K⁺", o: [X, 0, 0], r: 5 });
    const naOut = crowd(14, [X - 4.6, X + 4.6], [1.1, 3.1], [-1, 1]), naIn = crowd(3, [X - 4.6, X + 4.6], [-3.1, -1.1], [-1, 1]);
    const kIn = crowd(14, [X - 4.6, X + 4.6], [-3.1, -1.1], [-1, 1]), kOut = crowd(3, [X - 4.6, X + 4.6], [1.1, 3.1], [-1, 1]);
    const ag = asm('atp', root, { title: "ATP", sub: "su último fosfato impulsa el cambio de forma" });
    const ado = part(ag, new THREE.SphereGeometry(0.24, 20, 14), { pal: 'ink', tone: 'mid', name: "ADP" });
    const phos = [0, 1, 2].map(() => part(ag, new THREE.SphereGeometry(0.12, 14, 10), { pal: 'dark', tone: 'mid', name: "Fosfato" }));
    [ado, ...phos].forEach(m => { m.userData.home = null; });
    const naSite = [[-0.12, -0.45], [0.14, -0.1], [-0.1, 0.25]], kSite = [[0.1, -0.25], [-0.1, 0.15]];
    const naFrom = [[X - 1.7, -2.6], [X + 1.2, -2.8], [X - 0.4, -3.0]], naTo = [[X - 1.8, 2.7], [X + 1.6, 2.9], [X + 0.2, 3.1]];
    const kFrom = [[X + 1.6, 2.7], [X - 1.3, 2.9]], kTo = [[X + 1.4, -2.8], [X - 1.7, -2.6]];
    const mv = (a, b, u, s, out) => out.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, s);
    labels.push(mark("+ + + exterior + + +", () => V(X - 2.9, 3.6, 0), 'axis'), mark("− − − citoplasma − − −", () => V(X - 2.9, -3.6, 0), 'axis'),
      mark("bomba Na<sup>+</sup>/K<sup>+</sup>", () => V(X + 1.0, 1.55, 0.8)), mark('ATP', () => ado.visible && ado.scale.x > 0.3 ? ado.position.clone().add(V(-0.5, 0, 0)) : null));
    ups.push(s => {
      const u = M.pumpU(s.c), t = s.c / M.PUMP.run;
      // open to the cytoplasm until 0.30, turning to 0.42, open outside to 0.75, turning back to 0.87
      const open = 1 - 2 * smooth(0.3, 0.42, u) + 2 * smooth(0.75, 0.87, u);
      halves.forEach(({ m, sx }) => { m.position.set(X + sx * 0.46, 0, 0); m.rotation.z = -sx * 0.2 * open; });
      nas.begin();
      for (const p of naOut) { const q = at(p, t); nas.put(q.x, q.y, q.z); }
      for (const p of naIn) { const q = at(p, t); nas.put(q.x, q.y, q.z); }
      naSite.forEach((st, k) => {
        const site = [X + st[0], st[1]];
        if (u < 0.2) { mv(naFrom[k], site, smooth(0.02 * k, 0.16 + 0.015 * k, u), 0, T1); nas.put(T1.x, T1.y, 0, smooth(0, 0.05, u)); }
        else if (u < 0.42) nas.put(site[0], site[1], 0);
        else if (u < 0.55) { mv(site, naTo[k], smooth(0.42, 0.55, u), 0, T1); nas.put(T1.x, T1.y, 0, 1 - smooth(0.5, 0.55, u)); }
      });
      nas.end();
      ks.begin();
      for (const p of kIn) { const q = at(p, t); ks.put(q.x, q.y, q.z); }
      for (const p of kOut) { const q = at(p, t); ks.put(q.x, q.y, q.z); }
      kSite.forEach((st, k) => {
        const site = [X + st[0], st[1]];
        if (u < 0.55) return;
        if (u < 0.68) { mv(kFrom[k], site, smooth(0.55, 0.67, u), 0, T1); ks.put(T1.x, T1.y, 0, smooth(0.55, 0.6, u)); }
        else if (u < 0.87) ks.put(site[0], site[1], 0);
        else { mv(site, kTo[k], smooth(0.87, 1, u), 0, T1); ks.put(T1.x, T1.y, 0, 1 - smooth(0.95, 1, u)); }
      });
      ks.end();
      // ATP: arrives (0.05–0.2), gives its last phosphate to the pump (0.2–0.3); ADP leaves; the phosphate leaves at 0.68
      const arr = smooth(0.05, 0.2, u), gone = smooth(0.25, 0.42, u);
      ado.position.set(X - 2.2 + 1.5 * arr - 1.2 * gone, -2.3 + 0.8 * arr - 0.6 * gone, 0.5);
      ado.scale.setScalar(Math.max(smooth(0.02, 0.08, u) * (1 - smooth(0.35, 0.42, u)), 1e-3));
      phos.forEach((m, k) => {
        T1.copy(ado.position).add(V(0.3 + k * 0.22, 0.08 * (k % 2), 0));
        if (k === 2) {
          const tr = smooth(0.2, 0.3, u), lv = smooth(0.68, 0.8, u);
          T2.set(X + 0.42, -1.2, 0.5);
          if (u >= 0.2) T1.lerp(T2, tr);
          if (u >= 0.68) T1.copy(T2).add(V(0.5 * lv, -1.4 * lv, 0));
          m.position.copy(T1); m.scale.setScalar(Math.max(smooth(0.02, 0.08, u) * (1 - smooth(0.75, 0.8, u)), 1e-3));
        } else { m.position.copy(T1); m.scale.copy(ado.scale); }
      });
    });
  }

  // ---------- 2.9 compartments: a mitochondrion's folded inner membrane; a lysosome digesting what it is sent ----------
  {
    const X = ST.comp, MC = V(X - 2.5, 0.2, 0), { r, L, n, h } = M.MITO;
    const half = (rad, len) => {   // a capsule's back half, axis along x
      const pts = [];
      for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + Math.PI / 2 * i / 12; pts.push(new THREE.Vector2(rad * Math.cos(a), -len / 2 + rad * Math.sin(a))); }
      for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 * i / 12; pts.push(new THREE.Vector2(rad * Math.cos(a), len / 2 + rad * Math.sin(a))); }
      const g = new THREE.LatheGeometry(pts, 40, Math.PI / 2, Math.PI); g.rotateZ(Math.PI / 2); return g;
    };
    const mg = asm('mitoc', root, { title: "Mitocondria", sub: "dos membranas, dos compartimentos" });
    part(mg, half(r, L), { pal: 'red', tone: 'mid', name: "Membrana externa", mat: dbl('red'), pos: MC.toArray() });
    part(mg, half(0.9 * r, L), { pal: 'paper', tone: 'mid', name: "Membrana interna", mat: dbl('paper'), pos: MC.toArray() });
    part(mg, new THREE.TorusGeometry(0.22, 0.03, 8, 32), { pal: 'ink', tone: 'mid', name: "ADN mitocondrial (circular)", pos: [MC.x + 1.6, MC.y - 0.35, MC.z - 0.25] });
    const cr = asm('cristae', root, { title: "Crestas", sub: "pliegues de la membrana interna: más superficie" });
    const plates = [];
    for (let k = 0; k < n; k++) {
      const x = -L / 2 + 0.1 + (L - 0.2) * k / (n - 1), sy = k % 2 ? 1 : -1;
      const m = part(cr, box(0.1, h, 0.62, 0.04), { pal: 'paper', tone: 'mid', name: "Cresta", pos: [MC.x + x, MC.y + sy * (0.72 - h / 2), MC.z - 0.33] });
      plates.push([MC.x + x, MC.y + sy * (0.72 - h / 2), sy]);
    }
    const enz = swarm(cr, new THREE.SphereGeometry(0.07, 10, 7), plates.length * 3, { pal: 'red', tone: 'lo', name: "Enzimas en los pliegues", o: MC.toArray(), r: 3 });
    const LC = V(X + 2.6, 0, 0), LR = 1.35;
    const lg = asm('lysoc', root, { title: "Lisosoma", sub: `ácido por dentro (pH ${M.LYSO.pH}); las hidrolasas se mantienen lejos del citosol` });
    part(lg, new THREE.SphereGeometry(LR, 48, 32, 0, Math.PI), { pal: 'dark', tone: 'mid', name: "Membrana del lisosoma", mat: dbl('dark'), pos: LC.toArray(), rot: [0, Math.PI, 0] });
    const hyd = swarm(lg, new THREE.SphereGeometry(0.1, 12, 8), 12, { pal: 'red', tone: 'mid', name: "Enzimas hidrolíticas", o: LC.toArray(), r: 2 });
    const hp = crowd(12, [LC.x - 0.8, LC.x + 0.8], [-0.8, 0.8], [-0.8, 0.1], 0.4);
    const cg = asm('cargo', root, { title: "Vacuola alimenticia", sub: "un polímero, enviado para ser degradado" });
    const fv = part(cg, new THREE.SphereGeometry(0.55, 32, 20), { pal: 'paper', tone: 'mid', name: "Vesícula", mat: fadeMat('paper', 0.5) }); fv.userData.home = null;
    const beads = Array.from({ length: 6 }, (_, k) => { const m = part(cg, new THREE.SphereGeometry(0.11, 14, 10), { pal: 'ink', tone: 'mid', name: "Monómero" }); m.userData.home = null; return { m, d: V(rand() - 0.5, rand() - 0.5, rand() * 0.5 - 0.6).normalize().multiplyScalar(0.55 + 0.3 * rand()), k }; });
    labels.push(mark("membrana externa", () => V(MC.x - 1.2, MC.y + 1.45, 0)), mark('cristae', () => V(MC.x + 0.4, MC.y - 1.5, 0.3)),
      mark(`lisosoma, pH ${M.LYSO.pH}`, () => V(LC.x, LC.y + 1.7, 0)), mark(`citosol, pH ${M.LYSO.cyto}`, () => V(X, -2.2, 0.5), 'axis'));
    ups.push(s => {
      const t = s.c / M.LYSO.run, u = frac(t);
      enz.begin();
      plates.forEach(([x, y, sy], k) => { for (let j = 0; j < 3; j++) enz.put(x + (j % 2 ? 0.09 : -0.09), y + sy * 0.0 + (h / 2 - 0.15) * Math.sin(TAU * (t * (1 + j)) + k + j * 2), MC.z - 0.33 + 0.2 * Math.cos(TAU * t + k * 1.7 + j)); });
      enz.end();
      hyd.begin(); for (const p of hp) { const q = at(p, t); hyd.put(q.x, q.y, q.z); } hyd.end();
      // the vacuole comes in (0–0.3), fuses (0.3–0.42); the chain falls apart (0.42–0.8); all fades (0.85–1)
      const come = smooth(0, 0.3, u), fuse = smooth(0.3, 0.42, u), split = smooth(0.42, 0.8, u), fade = 1 - smooth(0.86, 1, u), inn = smooth(0, 0.08, u);
      T1.set(LC.x + 3.4 - 2.2 * come - 1.1 * fuse, LC.y + 1.2 - 1.0 * come - 0.2 * fuse, 0.2 - 0.5 * fuse);
      fv.position.copy(T1); fv.scale.setScalar(Math.max((1 - fuse) * inn, 1e-3)); fv.visible = u < 0.42;
      beads.forEach(({ m, d, k }) => {
        T2.set(T1.x + (k - 2.5) * 0.15, T1.y + 0.08 * Math.sin(k * 2), T1.z);
        m.position.copy(T2).lerp(T1.clone().add(d), split);
        m.scale.setScalar(Math.max(inn * fade, 1e-3));
      });
    });
  }

  // ---------- 2.10 endosymbiosis: a host cell engulfs an aerobic bacterium, which then divides inside it ----------
  {
    const X = ST.endo, HC = V(X - 0.6, 0, 0), HR = 3.0;
    const hg = asm('host', root, { title: "Célula hospedera", sub: "una célula ancestral que englobó bacterias" });
    const wedge = [THREE.MathUtils.degToRad(170), THREE.MathUtils.degToRad(170)];
    part(hg, new THREE.SphereGeometry(HR, 64, 40, wedge[0], TAU - wedge[1]), { pal: 'paper', tone: 'mid', name: "Membrana plasmática del hospedero", mat: dbl('paper'), pos: HC.toArray() });
    part(hg, new THREE.SphereGeometry(0.85, 32, 20), { pal: 'base', tone: 'mid', name: "Núcleo del hospedero", pos: [HC.x - 1.3, 0.5, -0.9] });
    const og = asm('mitos', root, { title: "Mitocondrias", sub: "los descendientes de las bacterias: doble membrana, ADN propio" });
    [[HC.x - 1.0, -1.3, 0.2, 0.5], [HC.x + 0.4, 1.4, -0.7, 2.0], [HC.x - 1.8, 0.3, 0.9, 1.2]].forEach(([x, y, z, a]) => {
      part(og, new THREE.CapsuleGeometry(0.3, 0.6, 8, 18), { pal: 'red', tone: 'mid', name: "Mitocondria", pos: [x, y, z], rot: [0.4, a, Math.PI / 2] });
      part(og, new THREE.SphereGeometry(1, 24, 16), { pal: 'paper', tone: 'faint', name: "Membrana externa", mat: fadeMat('paper', 0.3), pos: [x, y, z], rot: [0.4, a, Math.PI / 2] }).scale.set(0.42, 0.75, 0.42);
    });
    const bg = asm('bact', root, { title: "Bacteria aerobia", sub: "englobada, no digerida" });
    const capG = new THREE.CapsuleGeometry(0.34, 0.62, 8, 20); capG.rotateZ(Math.PI / 2);
    const mk = () => { const m = part(bg, capG, { pal: 'red', tone: 'mid', name: "Bacteria (con su propia membrana)", mat: fadeMat('red', 1) }); m.userData.home = null; return m; };
    const bact = [mk(), mk()];
    const shellG = new THREE.SphereGeometry(1, 32, 20);
    const shells = [0, 1].map(() => { const m = part(bg, shellG, { pal: 'paper', tone: 'faint', name: "Membrana externa derivada del hospedero", mat: fadeMat('paper', 0.35) }); m.userData.home = null; return m; });
    const dna = [0, 1].map(() => { const m = part(bg, new THREE.TorusGeometry(0.14, 0.025, 6, 24), { pal: 'ink', tone: 'mid', name: "ADN circular", mat: fadeMat('ink', 1) }); m.userData.home = null; return m; });
    // the host's arms reach round it: two arcs of membrane, as live tubes
    const NA = 40, armGeo = [liveTube(NA, 0.07, 8), liveTube(NA, 0.07, 8)];
    const arms = armGeo.map(g => { const m = part(bg, g, { pal: 'paper', tone: 'mid', name: "Membrana del hospedero, envolviendo" }); m.userData.home = null; return m; });
    const apts = Array.from({ length: NA + 1 }, () => V());
    const nrm = V(1, 0.2, 0.35).normalize(), contact = HC.clone().addScaledVector(nrm, HR);
    const far = V(X + 5.4, 1.2, 1.4), Bin = HC.clone().add(V(0.9, -0.2, 1.0));
    const up = V(0, 1, 0).addScaledVector(nrm, -nrm.y).normalize();
    labels.push(mark("célula hospedera", () => V(HC.x - 1.6, HR + 0.3, 0)), mark("bacteria aerobia", () => endoUc < 0.2 ? bact[0].position.clone().add(V(0, 0.7, 0)) : null),
      mark('mitochondria', () => V(HC.x - 1.0, -1.85, 0.4)));
    let endoUc = 0;
    ups.push(s => {
      const u = M.endoU(s.c); endoUc = u;
      const app = smooth(0.0, 0.18, u), wrap = smooth(0.18, 0.36, u), sink = smooth(0.38, 0.6, u), div = smooth(0.62, 0.86, u);
      const alpha = smooth(0, 0.05, u) * (1 - smooth(0.9, 1, u));
      const Bc = T1.copy(far).lerp(contact.clone().addScaledVector(nrm, 0.45), app);
      if (u >= 0.38) Bc.copy(contact).addScaledVector(nrm, 0.45).lerp(Bin, sink);
      // the arms: arcs about the bacterium, from the host's side round toward each other
      const ang = 0.3 + wrap * (Math.PI - 0.35);
      arms.forEach((m, j) => {
        m.visible = u > 0.16 && u < 0.4;
        if (!m.visible) return;
        const sgn = j ? 1 : -1;
        for (let i = 0; i <= NA; i++) { const a = sgn * (0.25 + (ang - 0.25) * i / NA); apts[i].copy(Bc).addScaledVector(nrm, -0.62 * Math.cos(a)).addScaledVector(up, 0.62 * Math.sin(a)); }
        armGeo[j].update(apts);
      });
      const inside = u >= 0.36;
      bact.forEach((b, j) => {
        const sep = (j ? 1 : -1) * 0.48 * div;
        b.position.copy(Bc).add(V(sep, 0, 0)); b.visible = j === 0 || u >= 0.62;
        b.scale.setScalar(1 - 0.18 * div);
        b.material.uniforms.uOpacity.value = alpha;
        dna[j].position.copy(b.position).add(V(0, 0, 0.3)); dna[j].visible = b.visible; dna[j].material.uniforms.uOpacity.value = alpha;
        shells[j].visible = inside && b.visible; shells[j].position.copy(b.position); shells[j].scale.set(0.78 - 0.12 * div, 0.5, 0.5);
        shells[j].material.uniforms.uOpacity.value = 0.35 * alpha * smooth(0.34, 0.4, u);
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
