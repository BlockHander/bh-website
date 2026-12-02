// The figure: one scene per idea, spread along +x. Specimens are paper solids; graphs are graph paper from ../kit.js.
// Colour code: red for what the page is about (the curve being traced, the yield point, the area that is the
// property, the dent), blue for a second actor (forces, a comparison curve, the working stress).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, arrow, setArrow } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const SC = { tensile: 0, loads: 30, elastic: 60, poisson: 90, curve: 120, areas: 150, true: 180, hardness: 210, design: 240 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const TAU = Math.PI * 2;

// a round bar whose radius may vary along it: set(len, r(t)) with t from −½ to ½ along the axis (y)
function bar(parent, { r = 0.5, seg = 48, pal = 'paper', tone = 'mid', name = "Probeta" } = {}) {
  const geo = new THREE.CylinderGeometry(1, 1, 1, 40, seg, false), base = geo.attributes.position.array.slice();
  const m = part(parent, geo, { pal, tone, name }); m.userData.home = null;
  m.set = (len, rad) => {
    const p = geo.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) { const t = base[i + 1], k = rad(t); p[i] = base[i] * k; p[i + 1] = t * len; p[i + 2] = base[i + 2] * k; }
    geo.attributes.position.needsUpdate = true; geo.computeBoundingSphere();
  };
  m.set(1, () => r);
  return m;
}
// a standard stress–strain board: ε on x (0..xMax), σ in MPa on y (0..yMax)
const ssBoard = (root, at, xMax, yMax, ux, uy, grid, ticks) => graphBoard(root, { at, x: [0, xMax], y: [0, yMax], unit: [ux, uy], grid, ticks });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the tensile test, the specimen stretching and necking, the curve traced beside it ----------
  {
    const x0 = SC.tensile - 4.5, L0 = 4, r0 = 0.45, k = 1.0;   // the gauge drawn at true scale: ε up to 0.40
    const sg = asm('specimen', root, { title: "La probeta de tracción", sub: "una barra redonda, sujeta por ambos extremos y jalada" });
    const gauge = bar(sg, { r: r0, name: "Sección calibrada" }), upper = bar(sg, { r: r0, name: "Sección calibrada (mitad superior)" });
    const gripA = part(sg, cyl(0.85, 1.4, 40), { pal: 'base', tone: 'lo', name: "Mordaza" }), gripB = part(sg, cyl(0.85, 1.4, 40), { pal: 'base', tone: 'lo', name: "Mordaza" });
    gripA.userData.home = gripB.userData.home = null;
    const fg = asm('pull', root, { title: "El jalón", sub: "fuerza F, medida por la celda de carga" });
    const fa = arrow(fg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Fuerza" }), fb = arrow(fg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Fuerza" });
    const B = ssBoard(root, [SC.tensile + 0.8, -3.2, 0], 0.4, 400, 13, 0.016, [0.05, 50], [0.1, 100]);
    const cg = asm('sscurve', root, { title: "La curva esfuerzo–deformación", sub: "σ = F/A₀ contra ε = Δl/l₀" });
    curve(B, cg, M.sigmaEng, 0, M.ST.ef, { r: 0.02, pal: 'ink', tone: 'lo', name: "La curva completa" });
    const trace = liveCurve(B, cg, { pal: 'red', r: 0.045, name: "Trazada hasta ahora" }), now = dot(cg, { r: 0.12, pal: 'red', name: "Ahora" }); now.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'ε', yName: "σ (MPa)" }));
    ups.push(s => {
      const u = M.U(s, 'tensile'), e = M.tensE(u), brk = M.broken(u), L = L0 * (1 + k * e);
      const ru = r0 / Math.sqrt(1 + e), neck = e > M.EU ? 0.42 * ((e - M.EU) / (M.ST.ef - M.EU)) ** 0.8 : 0;
      const rad = t => ru * (1 - neck * Math.exp(-(((t * L) / 0.55) ** 2)));
      const gap = brk ? 0.5 * M.ss(0.78, 0.82, u) : 0;
      if (!brk) { gauge.set(L, rad); gauge.position.set(x0, 0, 0); upper.visible = false; }
      else {   // broken at the neck: two halves, each with its own cup and cone
        upper.visible = true;
        gauge.set(L / 2, t => rad(t / 2 - 0.25)); gauge.position.set(x0, -L / 4 - gap / 2, 0);
        upper.set(L / 2, t => rad(t / 2 + 0.25)); upper.position.set(x0, L / 4 + gap / 2, 0);
      }
      gripA.position.set(x0, L / 2 + 0.7 + gap / 2, 0); gripB.position.set(x0, -L / 2 - 0.7 - gap / 2, 0);
      const F = brk ? 0 : M.sigmaEng(e) / 400 * 1.6;
      setArrow(fa, V(x0, L / 2 + 1.4 + gap / 2, 0), V(0, F, 0)); setArrow(fb, V(x0, -L / 2 - 1.4 - gap / 2, 0), V(0, -F, 0));
      trace.visible = e > 1e-3; if (trace.visible) trace.set(M.sigmaEng, 0, e);
      putAt(B, now, e, brk ? M.ST.sf : M.sigmaEng(e), 0.08);
    });
  }

  // ---------- 3.1 tension, compression and shear on three cubes ----------
  {
    const a = 2, gap = 4.6, x0 = SC.loads - gap;
    const kinds = [['tension', "Tensión", "σ = F/A₀, el cubo se estira a lo largo de la tracción"], ['compression', "Compresión", "lo mismo con la fuerza invertida: σ < 0"], ['shear', "Cortante", "τ = F/A₀, fuerzas paralelas a las caras; γ = tan θ"]];
    const cubes = kinds.map(([k, t, sub], i) => {
      const g = asm(k, root, { title: t, sub });
      const m = part(g, box(a, a, a, 0.04), { pal: i === 2 ? 'red' : 'paper', tone: 'mid', name: t });
      m.userData.home = null; m.matrixAutoUpdate = false;
      lines(g, [x0 + i * gap - a / 2 - 0.2, -a / 2, a / 2, x0 + i * gap + a / 2 + 0.2, -a / 2, a / 2], COLOR.lo);
      const arrs = [0, 1].map(() => arrow(g, 'blue', { r: 0.06, head: 0.32, headR: 0.15, name: "Fuerza" }));
      labels.push(mark(t.toLowerCase(), () => V(x0 + i * gap, a + 1.6, 0), 'board'));
      return { m, arrs, x: x0 + i * gap };
    });
    const mat = new THREE.Matrix4(), sh = new THREE.Matrix4(), sc = new THREE.Matrix4();
    ups.push(s => {
      const k = M.sweep(M.U(s, 'loads'), 0, 1);
      cubes.forEach(({ m, arrs, x }, i) => {
        if (i < 2) {
          const sy = 1 + (i ? -0.22 : 0.25) * k, sxz = 1 / Math.sqrt(sy);
          mat.makeTranslation(x, (sy - 1) * a / 2, 0).multiply(sc.makeScale(sxz, sy, sxz)); m.matrix.copy(mat);
          const top = a / 2 + (sy - 1) * a, d = i ? -1 : 1, L = 0.6 + 0.8 * k;
          setArrow(arrs[0], V(x, top + (d > 0 ? 0.15 : 0.15 + L), 0), V(0, d * L, 0));
          setArrow(arrs[1], V(x, -a / 2 - (d > 0 ? 0.15 : 0.15 + L), 0), V(0, -d * L, 0));
        } else {
          const g = 0.45 * k;   // tan θ
          mat.makeTranslation(x, 0, 0).multiply(sh.makeShear(g, 0, 0, 0, 0, 0)); m.matrix.copy(mat);
          setArrow(arrs[0], V(x - 0.8 + g * a / 2, a / 2 + 0.25, 0), V(1.6, 0, 0)); setArrow(arrs[1], V(x + 0.8 - g * a / 2, -a / 2 - 0.25, 0), V(-1.6, 0, 0));
        }
      });
    });
  }

  // ---------- 3.2 one stress, three moduli: three bars stretch by different amounts; their elastic lines ----------
  {
    const B = ssBoard(root, [SC.elastic + 0.6, -3, 0], 3, 600, 2.2, 0.009, [0.5, 100], [1, 200]);   // ε in units of 10⁻³
    const PAL = ['red', 'blue', 'ink'], x0 = SC.elastic - 6, L0 = 5, X = 200;   // stretches drawn 200× real
    const bars = M.ELAST.metals.map((name, i) => {
      const [, E] = M.mod(name), g = asm('e_' + name, root, { title: `${name[0].toUpperCase() + name.slice(1)}, E = ${E} GPa`, sub: `deformación ${(M.elastStrain(name) * 1000).toFixed(2)} × 10⁻³ con ${M.ELAST.sigma} MPa` });
      curve(B, g, e => E * e, 0, 3, { r: 0.035, pal: PAL[i], name: `Línea ${name}` });
      const b = bar(g, { r: 0.3, pal: PAL[i] === 'ink' ? 'dark' : PAL[i], name: `barra de ${name}` });
      part(g, box(0.9, 0.18, 0.9, 0.03), { pal: 'base', tone: 'lo', pos: [x0 + i * 1.5, L0 / 2 + 0.09, 0], name: "Apoyo" });
      labels.push(mark(name, () => V(x0 + i * 1.5, L0 / 2 + 0.7, 0)), mark(`<i>E</i> = ${E} GPa`, () => B.P(Math.min(2.8, 590 / E), Math.min(590, E * 2.8)).add(V(0.7, 0, 0))));
      return [b, name, i];
    });
    const now = rod(root, { r: 0.012, pal: 'ink', name: "Este esfuerzo" });
    labels.push(...B.tickLabels({ xName: "ε (10<sup>−3</sup>)", yName: "σ (MPa)" }), mark("alargamiento dibujado 200 veces más grande", () => V(x0 + 1.5, -L0 / 2 - 1.6, 0)));
    ups.push(s => {
      const k = M.sweep(M.U(s, 'elastic'), 0, 1), sig = M.ELAST.sigma * k;
      for (const [b, name] of bars) { const e = sig / (M.mod(name)[1] * 1000), L = L0 * (1 + X * e); b.set(L, () => 0.3); b.position.set(x0 + bars.find(q => q[0] === b)[2] * 1.5, L0 / 2 - L / 2, 0); }
      setRod(now, B.P(0, sig, 0.03), B.P(3, sig, 0.03));
    });
  }

  // ---------- 3.3 Poisson: the cylinder lengthens and narrows ----------
  {
    const x0 = SC.poisson, L0 = 4, r0 = 1.1, X = 200;     // the brass of the example, strains drawn 200× real (ε_z up to 0.00074 × 200 ≈ 0.15)
    const g = asm('cylinder', root, { title: "Un cilindro de latón en tracción", sub: `ν = ${M.EX2.nu}: se estrecha al alargarse` });
    const b = bar(g, { r: r0, name: "Cilindro de latón" });
    const ghost = part(g, cyl(r0, L0, 48), { pal: 'paper', tone: 'faint', name: "Forma original", mat: shadeMat('paper', { opacity: 0.25 }) }); ghost.position.set(x0, 0, 0);
    const fg = asm('axial', root, { title: "Deformación axial ε_z", sub: "positiva: más largo" }), lg = asm('lateral', root, { title: "Deformación lateral ε_x", sub: "negativa: más delgado, ε_x = −ν ε_z" });
    const fa = arrow(fg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Atracción" }), fb = arrow(fg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Atracción" });
    const la = arrow(lg, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "Estrechamiento" }), lb = arrow(lg, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "Estrechamiento" });
    ups.push(s => {
      const k = M.sweep(M.U(s, 'poisson'), 0, 1), ez = M.EX2.ez * k * X, ex = -M.EX2.nu * ez, L = L0 * (1 + ez), r = r0 * (1 + ex);
      b.set(L, () => r); b.position.set(x0, 0, 0);
      setArrow(fa, V(x0, L / 2 + 0.2, 0), V(0, 0.5 + 1.2 * k, 0)); setArrow(fb, V(x0, -L / 2 - 0.2, 0), V(0, -0.5 - 1.2 * k, 0));
      setArrow(la, V(x0 + r0 + 1.2, 0, 0), V(-0.4 - 0.8 * k, 0, 0)); setArrow(lb, V(x0 - r0 - 1.2, 0, 0), V(0.4 + 0.8 * k, 0, 0));
    });
    labels.push(mark("deformaciones dibujadas 200 veces más grandes", () => V(x0, -L0 / 2 - 1.6, 0)));
  }

  // ---------- 3.4 the curve read: elastic line, 0.2% offset, yield, tensile strength, fracture ----------
  {
    const B = ssBoard(root, [SC.curve - 5, -3, 0], 0.4, 400, 25, 0.016, [0.05, 50], [0.1, 100]);
    const cg = asm('fullcurve', root, { title: "La curva esfuerzo–deformación ingenieril", sub: "acero de bajo carbono recocido hipotético" });
    curve(B, cg, M.sigmaEng, 0, M.ST.ef, { r: 0.04 });
    // an inset of the first 1% of strain, where the yield is read
    const I = ssBoard(root, [SC.curve + 6.6, -1.5, 0], 0.01, 250, 300, 0.012, [0.001, 25], [0.005, 100]);
    const yg = asm('yield', root, { title: "El esfuerzo de fluencia", sub: "desplazamiento de 0.2%: donde una recta de pendiente E desde ε = 0.002 se une con la curva" });
    curve(I, yg, M.sigmaEng, 0, 0.01, { r: 0.03, name: "Curva, primer 1%" });
    curve(I, yg, e => M.ST.E * (e - M.OFFSET), M.OFFSET, M.OFFSET + 240 / M.ST.E, { r: 0.02, pal: 'blue', name: "Recta de desplazamiento de 0.2%" });
    putAt(I, dot(yg, { r: 0.1, pal: 'red', name: "Esfuerzo de fluencia" }), M.EY, M.SY);
    const ug = asm('uts', root, { title: "La resistencia a la tracción", sub: "la cima de la curva: aquí empieza el cuello" });
    putAt(B, dot(ug, { r: 0.13, pal: 'red', name: "Resistencia a la tracción" }), M.EU, M.SU);
    const xg = asm('fracture', root, { title: "Fractura", sub: "el cuello se rompe" });
    putAt(B, dot(xg, { r: 0.11, pal: 'ink', name: "Fractura" }), M.ST.ef, M.ST.sf);
    const now = dot(cg, { r: 0.1, pal: 'red', name: "Ahora" }); now.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'ε', yName: "σ (MPa)" }), ...I.tickLabels({ xName: 'ε', yName: '' }).filter(l => l.html !== '<i></i>'),
      mark(`σ<sub>y</sub> = ${M.SY.toFixed(0)} MPa`, () => I.P(M.EY, M.SY).add(V(0.4, 0.35, 0))), mark(`TS = ${M.SU.toFixed(0)} MPa`, () => B.P(M.EU, M.SU).add(V(0, 0.55, 0))),
      mark('fracture', () => B.P(M.ST.ef, M.ST.sf).add(V(0.2, -0.45, 0))), mark("primer 1% de deformación", () => I.P(0.005, 250).add(V(0, 0.55, 0))));
    ups.push(s => { const e = M.ST.ef * M.sweep(M.U(s, 'curve'), 0.002, 1); putAt(B, now, e, M.sigmaEng(e), 0.09); });
  }

  // ---------- 3.5 areas: resilience (to yield) and toughness (to fracture); a brittle material beside ----------
  {
    const B = ssBoard(root, [SC.areas - 5, -3, 0], 0.4, 400, 25, 0.016, [0.05, 50], [0.1, 100]);
    const tg = asm('tough', root, { title: "Tenacidad", sub: "el área completa bajo la curva: energía hasta la fractura" });
    const tr = region(B, tg, { pal: 'blue', opacity: 0.22, name: "Tenacidad" });
    curve(B, tg, M.sigmaEng, 0, M.ST.ef, { r: 0.04 });
    const rg = asm('resil', root, { title: "Resiliencia", sub: "el área bajo la parte elástica: σ_y²/2E" });
    // the elastic part is too narrow to see at this scale: an inset of the first 1% of strain
    const I = ssBoard(root, [SC.areas + 6.6, -1.5, 0], 0.01, 250, 300, 0.012, [0.001, 25], [0.005, 100]);
    curve(I, rg, M.sigmaEng, 0, 0.01, { r: 0.03, name: "Curva, primer 1%" });
    region(I, rg, { pal: 'red', opacity: 0.5, name: "Resiliencia" }).set(() => 0, e => Math.min(M.ST.E * e, M.SY), 0, M.SY / M.ST.E);
    labels.push(mark("primer 1% de deformación", () => I.P(0.005, 250).add(V(0, 0.55, 0))), mark('resilience', () => I.P(0.0004, 60).add(V(0.9, 0, 0))));
    const bg = asm('brittle', root, { title: "Un material frágil", sub: "cerámica hipotética: elástica hasta la fractura, casi sin área" });
    curve(B, bg, e => M.BRITTLE.E * e, 0, M.BRITTLE.sf / M.BRITTLE.E, { r: 0.035, pal: 'ink', tone: 'mid' });
    putAt(B, dot(bg, { r: 0.1, pal: 'ink', name: "Fractura frágil" }), M.BRITTLE.sf / M.BRITTLE.E, M.BRITTLE.sf);
    labels.push(...B.tickLabels({ xName: 'ε', yName: "σ (MPa)" }), mark('brittle', () => B.P(0.01, M.BRITTLE.sf).add(V(0.7, 0.3, 0))), mark('ductile', () => B.P(0.3, M.sigmaEng(0.3)).add(V(0, 0.45, 0))));
    ups.push(s => { const e = M.ST.ef * M.ss(0.05, 0.55, M.U(s, 'areas')); tr.set(() => 0, M.sigmaEng, 0, Math.max(e, 1e-4)); });
  }

  // ---------- 3.6 true stress and strain: the true curve keeps rising to fracture ----------
  {
    const B = ssBoard(root, [SC.true - 5, -3.4, 0], 0.4, 700, 25, 0.0105, [0.05, 50], [0.1, 100]);
    const eg = asm('eng', root, { title: "Esfuerzo ingenieril", sub: "F entre el área original: baja cuando se forma el cuello" });
    curve(B, eg, M.sigmaEng, 0, M.ST.ef, { r: 0.035, pal: 'ink', tone: 'mid' });
    const tg = asm('truecurve', root, { title: "Esfuerzo real", sub: "F entre el área real: sigue subiendo hasta la fractura" });
    const pts = Array.from({ length: 200 }, (_, i) => { const e = M.EU * i / 199; return [M.trueE(e), M.trueS(e)]; });
    curve(B, tg, x => { if (x > pts[199][0]) return NaN; let k = pts.findIndex(p => p[0] >= x); if (k <= 0) return pts[0][1]; const [a, b] = [pts[k - 1], pts[k]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }, 0, M.trueE(M.EU), { r: 0.045, pal: 'red' });
    // past the neck the true stress is drawn as the Hollomon law continued: a ponytail, since the neck's true strain needs the area measured
    curve(B, tg, x => M.ST.K * x ** M.ST.n, M.trueE(M.EU), 0.62, { r: 0.03, pal: 'red', tone: 'mid', name: "Esfuerzo real en el cuello (Hollomon, prolongado)" });
    const now = dot(tg, { r: 0.12, pal: 'red', name: "Ahora" }), now2 = dot(eg, { r: 0.1, pal: 'ink', name: "Ahora" }); now.userData.home = now2.userData.home = null;
    labels.push(...B.tickLabels({ xName: 'ε', yName: "σ (MPa)" }), mark('true', () => B.P(0.5, M.ST.K * 0.5 ** M.ST.n).add(V(0, 0.5, 0))), mark('engineering', () => B.P(0.3, M.sigmaEng(0.3)).add(V(0, -0.5, 0))));
    ups.push(s => { const e = M.EU * M.sweep(M.U(s, 'true'), 0.002, 1); putAt(B, now, M.trueE(e), M.trueS(e), 0.09); putAt(B, now2, e, M.sigmaEng(e), 0.09); });
  }

  // ---------- 3.7 Brinell hardness: a ball pressed in, the dent measured ----------
  {
    const x0 = SC.hardness, D = 2.4, dd = D * M.HB.d / M.HB.D;            // the ball drawn 2.4 world m for 10 mm
    const bg = asm('block', root, { title: "La pieza de ensayo", sub: "una superficie plana y pulida" });
    part(bg, box(8, 2.4, 5, 0.05), { pal: 'paper', tone: 'lo', pos: [x0, -1.2, 0], name: "Pieza de ensayo" });
    const ig = asm('indenter', root, { title: "El indentador", sub: `una bola endurecida de ${M.HB.D} mm con ${M.HB.P} kg` });
    const ball = part(ig, new THREE.SphereGeometry(D / 2, 40, 24), { pal: 'dark', tone: 'mid', name: "Pelota" }); ball.userData.home = null;
    const rodM = part(ig, cyl(0.25, 3, 24), { pal: 'base', tone: 'lo', name: "Varilla de carga" }); rodM.userData.home = null;
    const dg = asm('dent', root, { title: "La huella", sub: `diámetro d = ${M.HB.d} mm: huella más pequeña, metal más duro` });
    const dent = part(dg, new THREE.CylinderGeometry(dd / 2, dd / 2, 0.02, 48), { pal: 'red', tone: 'hi', name: "Huella" }); dent.userData.home = null;
    const ruler = rod(dg, { r: 0.03, pal: 'blue', name: "Diámetro medido" });
    labels.push(mark(`<i>d</i> = ${M.HB.d} mm`, () => V(x0, 0.1, dd / 2 + 1.2)));
    const cap = D / 2 - Math.sqrt((D / 2) ** 2 - (dd / 2) ** 2);           // the depth at which the ball's rim is d wide
    ups.push(s => {
      const h = M.hardAt(M.U(s, 'hardness'));
      const y = D / 2 + 2.2 * (1 - h.down) - cap * h.down;
      ball.position.set(x0, y, 0); rodM.position.set(x0, y + D / 2 + 1.5, 0);
      dent.position.set(x0, 0.012, 0); dent.scale.set(h.dent + 1e-3, 1, h.dent + 1e-3); dent.visible = h.dent > 0.01;
      ruler.visible = h.measure > 0.01; setRod(ruler, V(x0 - dd / 2, 0.06, 0), V(x0 - dd / 2 + dd * h.measure, 0.06, 0));
    });
  }

  // ---------- 3.8 design: scattered test results, their mean, and the working stress below ----------
  {
    const B = graphBoard(root, { at: [SC.design - 7 - 260 * 0.09, -3, 0], x: [260, 360], y: [0, 6], unit: [0.09, 0.8], grid: [10, 1], ticks: [20, 2] });
    const tg = asm('tests', root, { title: "Veinte ensayos de fluencia", sub: "un acero, resultados hipotéticos: se dispersan" });
    const bins = new Map(); M.TESTS.forEach(v => { const b = Math.floor(v / 10) * 10; bins.set(b, (bins.get(b) || 0) + 1); });
    for (const [b, n] of bins) for (let k = 0; k < n; k++) putAt(B, dot(tg, { r: 0.13, pal: 'paper', tone: 'mid', name: "Un resultado de ensayo" }), b + 5, k + 0.5, 0.1);
    const mg = asm('mean', root, { title: "El esfuerzo de fluencia que se usa", sub: `${M.DES.sy} MPa` });
    setRod(rod(mg, { r: 0.03, pal: 'ink', name: "Esfuerzo de fluencia" }), B.P(M.DES.sy, 0, 0.04), B.P(M.DES.sy, 6, 0.04));
    const rg = asm('rod', root, { title: "La barra", sub: `${M.DES.F / 1000} kN en tracción, d = ${M.DES.d.toFixed(1)} mm` });
    part(rg, cyl(0.6, 4.4, 40), { pal: 'paper', tone: 'mid', pos: [SC.design + 4.6, 0, 0], name: "Varilla" });
    const fa = arrow(rg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Carga" }), fb = arrow(rg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "Carga" });
    const wg = asm('working', root, { title: "El esfuerzo de trabajo", sub: `σ_w = σ_y/N = ${M.DES.sy}/${M.DES.N} = ${M.DES.sw} MPa` });
    labels.push(...B.tickLabels({ xName: "σ<sub>y</sub> (MPa)", yName: 'tests' }), mark("σ<sub>y</sub>", () => B.P(M.DES.sy, 6).add(V(0, 0.35, 0))),
      mark(`σ<sub>w</sub> = ${M.DES.sw} MPa, muy por debajo`, () => B.P(262, 5).add(V(1.6, 0.8, 0))));
    ups.push(s => {
      const k = 0.4 + 0.6 * M.sweep(M.U(s, 'design'), 0, 1);
      setArrow(fa, V(SC.design + 4.6, 2.4, 0), V(0, 1.4 * k, 0)); setArrow(fb, V(SC.design + 4.6, -2.4, 0), V(0, -1.4 * k, 0));
    });
    // σ_w = 62 MPa is far off this scale: an arrow pointing off its left edge
    const off = arrow(wg, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "Esfuerzo de trabajo, fuera de la escala hacia la izquierda" });
    setArrow(off, B.P(272, 5.2, 0.05), V(-1.4, 0, 0));
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
