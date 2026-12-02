// The figure: graph paper or a corner of space per page, spread along +x. Closest means perpendicular: every
// projection is drawn with its right angle, and the best-fit line with what it misses.
// Color code: red is the thing the page is about (the trial line, v, the projection, the new vector, the image);
// blue is what it is measured against (u, the line or plane projected onto, the best line). Ink is the data and y.
//   open    a line swinging through five points, residuals drawn     inner   u · v as v goes round (6.1)
//   pline   y, its projection on a line, and the right angle (6.2)    pplane  the same onto a plane in R³ (6.3)
//   gram    Gram–Schmidt: x₂ loses its shadow on x₁ (6.4)            lsq     the squares least squares adds up (6.5)
//   svd     the unit circle to an ellipse with axes σ₁u₁, σ₂u₂ (6.6)
import * as THREE from 'three';
import { dot, putAt } from '../kit.js';
import { board, setVec, lineThrough, dashes, quad, loop, space, setVec3, plane3, seg3, rod, setRod, arrow, V } from '../la.js';
import * as M from './model.js';

export const SPOT = { open: [0, 0], inner: [30, 0], pline: [60, 0], pplane: [90, 0], gram: [120, 0], lsq: [150, 0], svd: [180, 0] };
const ARR = { r: 0.026, head: 0.14, headR: 0.065 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  let now = { c: 0, reduced: false };
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  // a small right-angle mark at math point p between unit directions a and b on board S
  const corner = (S, g, name = "Ángulo recto") => { const r1 = rod(g, { r: 0.01, pal: 'dark', tone: 'mid', name }), r2 = rod(g, { r: 0.01, pal: 'dark', tone: 'mid', name });
    return { set(p, a, b, k = 0.22) { r1.visible = r2.visible = k > 0; if (!(k > 0)) return; const A = M.add(p, M.scale(k, a)), B = M.add(p, M.scale(k, b)), C = M.add(A, M.scale(k, b)); setRod(r1, S.P(...A, 0.03), S.P(...C, 0.03)); setRod(r2, S.P(...B, 0.03), S.P(...C, 0.03)); } }; };
  const scatter = (S, g) => M.DATA.forEach(p => putAt(S, dot(g, { pal: 'ink', r: 0.09, name: `Punto de datos (${p[0]}, ${p[1]})` }), ...p, 0.08));

  // ---------- opener: a line swinging through the data, residuals drawn ----------
  {
    const S = board(root, { c: SPOT.open, x: [-0.6, 4.8], y: [-0.6, 6], unit: 0.95, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gd = asm('oData', root, { title: "Cinco puntos de datos", sub: "(0, 1), (1, 3), (2, 2), (3, 5), (4, 4): ninguna recta pasa por todos" });
    scatter(S, gd);
    const gl = asm('oLine', root, { title: "Una recta de prueba", sub: "girando por el centro (2, 3); la mejor, con pendiente 0.8" });
    const ln = lineThrough(S, gl, { pal: 'red', name: "Recta de prueba" });
    const gr = asm('oRes', root, { title: "Los residuos", sub: "los errores verticales yᵢ − ŷᵢ; los mínimos cuadrados hacen mínima la suma de sus cuadrados" });
    const res = M.DATA.map(() => rod(gr, { r: 0.016, pal: 'dark', tone: 'mid', name: "Residuo" }));
    updates.push(s => { const [b0, b1] = M.trial(M.phase('open', s)); ln.set([0, b0], [1, b1]); M.DATA.forEach(([x, y], i) => setRod(res[i], S.P(x, y, 0.05), S.P(x, b0 + b1 * x, 0.05))); });
  }

  // ---------- 6.1 the inner product: u fixed, v turning ----------
  {
    const S = board(root, { c: SPOT.inner, x: [-3, 3.8], y: [-2.6, 2.6], unit: 1, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gp = asm('iPerp', root, { title: "Todo vector ortogonal a u", sub: "la recta u · v = 0, que pasa por ⟨−1, 3⟩" });
    lineThrough(S, gp, { pal: 'dark', tone: 'mid', r: 0.014, name: "Complemento ortogonal de u" }).set([0, 0], [-M.U[1], M.U[0]]);
    const gu = asm('iU', root, { title: "u = ⟨3, 1⟩", sub: "longitud √10 ≈ 3.16" });
    setVec(S, arrow(gu, 'blue', { ...ARR, name: 'u' }), 0, 0, ...M.U, 0.1);
    const gv = asm('iV', root, { title: "v, de longitud 2, dando vueltas", sub: "u · v = ‖u‖‖v‖cos θ: positivo, cero a 90°, negativo más allá" });
    const va = arrow(gv, 'red', { ...ARR, name: 'v' });
    updates.push(s => setVec(S, va, 0, 0, ...M.vAt(M.phase('inner', s)), 0.12));
    mark("<b>u</b>", () => S.P(M.U[0] + 0.25, M.U[1] + 0.15), "vec blue");
    mark("<b>v</b>", () => { const v = M.vAt(M.phase('inner', now)); return S.P(v[0] * 1.18, v[1] * 1.18); }, "vec red");
  }

  // ---------- 6.2 projection onto a line ----------
  {
    const S = board(root, { c: SPOT.pline, x: [-1.6, 3.6], y: [-0.6, 4], unit: 1.05, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('pLine', root, { title: "L = Span{u}, u = ⟨2, 1⟩", sub: "la recta sobre la que se proyecta" });
    lineThrough(S, gl, { pal: 'blue', tone: 'mid', r: 0.016, name: "La recta L" }).set([0, 0], M.PU);
    setVec(S, arrow(gl, 'blue', { ...ARR, name: 'u' }), 0, 0, ...M.PU, 0.06);
    const gy = asm('pY', root, { title: 'y', sub: "el vector que se quiere aproximar" });
    const ya = arrow(gy, 'ink', { ...ARR, name: 'y' });
    const gh = asm('pHat', root, { title: "ŷ = (y · u / u · u) u", sub: "el punto de L más cercano a y" });
    const ha = arrow(gh, 'red', { ...ARR, name: 'ŷ' });
    const gz = asm('pZ', root, { title: "z = y − ŷ", sub: "perpendicular a L: z · u = 0" });
    const dz = dashes(S, gz, { pal: 'dark', name: "z = y − ŷ" }), cn = corner(S, gz);
    updates.push(s => {
      const y = M.yAt(M.phase('pline', s)), h = M.proj(y, M.PU);
      setVec(S, ya, 0, 0, ...y, 0.1); setVec(S, ha, 0, 0, ...h, 0.13); dz.set(h, y);
      const zd = M.sub(y, h); cn.set(h, M.scale(-1, M.unit(M.PU)), M.norm(zd) > 1e-6 ? M.unit(zd) : [0, 1]);
    });
    mark("<b>y</b>", () => { const y = M.yAt(M.phase('pline', now)); return S.P(y[0] - 0.1, y[1] + 0.3); }, 'vec');
    mark("<b>ŷ</b>", () => { const h = M.proj(M.yAt(M.phase('pline', now)), M.PU); return S.P(h[0] + 0.2, h[1] - 0.35); }, "vec red");
  }

  // ---------- 6.3 projection onto a plane in R³ ----------
  {
    const S = space(root, { c: [SPOT.pplane[0], -1, 0], r: 3, unit: 0.85 });
    labels.push(...S.labels);
    const gw = asm('wPlane', root, { title: "W = Span{u₁, u₂}", sub: "u₁ = ⟨2, 5, −1⟩, u₂ = ⟨−2, 1, 1⟩: ortogonales, u₁ · u₂ = 0" });
    plane3(S, gw, { pal: 'blue', opacity: 0.14, name: "El plano W", edge: 'blue', r: 0.012 }).set([0, 0, 0], M.unit(M.W1), M.unit(M.W2), 3, 2.6);
    setVec3(S, arrow(gw, 'blue', { ...ARR, name: "u₁ (escalado)" }), [0, 0, 0], M.scale(1.6, M.unit(M.W1))); setVec3(S, arrow(gw, 'blue', { ...ARR, name: "u₂ (escalado)" }), [0, 0, 0], M.scale(1.6, M.unit(M.W2)));
    const gy = asm('wY', root, { title: 'y', sub: "un vector fuera del plano" });
    const ya = arrow(gy, 'ink', { ...ARR, name: 'y' });
    const gh = asm('wHat', root, { title: "ŷ = proj_W y", sub: "la suma de las proyecciones sobre u₁ y sobre u₂" });
    const ha = arrow(gh, 'red', { ...ARR, name: 'ŷ' });
    const gz = asm('wZ', root, { title: "z = y − ŷ", sub: "perpendicular a todo el plano" });
    const zr = rod(gz, { r: 0.014, pal: 'dark', tone: 'mid', name: "z = y − ŷ" });
    updates.push(s => { const y = M.wyAt(M.phase('pplane', s)), h = M.add(M.proj(y, M.W1), M.proj(y, M.W2)); setVec3(S, ya, [0, 0, 0], y); setVec3(S, ha, [0, 0, 0], h); seg3(S, zr, h, y); });
    mark("<b>y</b>", () => S.P(...M.add(M.wyAt(M.phase('pplane', now)), [0.2, 0, 0.25])), 'vec');
    mark("<b>ŷ</b>", () => S.P(...M.add(M.WYH, [0.3, 0, -0.3])), "vec red");
  }

  // ---------- 6.4 Gram–Schmidt ----------
  {
    const S = board(root, { c: SPOT.gram, x: [-1.6, 3], y: [-0.6, 2.8], unit: 1.25, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gl = asm('gLine', root, { title: "x₁ = ⟨2, 1⟩ y su recta", sub: "v₁ = x₁: el primer vector se conserva tal como está" });
    lineThrough(S, gl, { pal: 'blue', tone: 'lo', r: 0.012, name: "Span{x₁}" }).set([0, 0], M.X1);
    setVec(S, arrow(gl, 'blue', { ...ARR, name: "x₁ = v₁" }), 0, 0, ...M.X1, 0.06);
    const gx = asm('gX2', root, { title: "x₂ = ⟨1, 2⟩", sub: "no es ortogonal a x₁: x₁ · x₂ = 4" });
    setVec(S, arrow(gx, 'dark', { ...ARR, tone: 'mid', name: "x₂" }), 0, 0, ...M.X2, 0.08);
    const gs = asm('gShadow', root, { title: "La sombra de x₂ sobre x₁", sub: "(x₂ · x₁ / x₁ · x₁) x₁ = ⅘x₁ = ⟨1.6, 0.8⟩" });
    const sh = dashes(S, gs, { pal: 'blue', name: "Proyección de x₂ sobre x₁" }); sh.set([0, 0], M.proj(M.X2, M.X1), 0.05);
    const gv = asm('gV2', root, { title: "v₂ = x₂ − su sombra", sub: "⟨−0.6, 1.2⟩: ortogonal a v₁" });
    const va = arrow(gv, 'red', { ...ARR, name: "v₂" }), cn = corner(S, gv);
    updates.push(s => { const v = M.gramAt(M.phase('gram', s)); setVec(S, va, 0, 0, ...v, 0.12); cn.set([0, 0], M.unit(M.X1), M.unit(v), Math.abs(M.dot(v, M.X1)) < 1e-6 ? 0.2 : 0); });
    mark("<b>x</b><sub>1</sub>", () => S.P(2.2, 0.85), "vec blue"); mark("<b>x</b><sub>2</sub>", () => S.P(1.1, 2.25), "vec grey");
    mark("<b>v</b><sub>2</sub>", () => { const v = M.gramAt(M.phase('gram', now)); return S.P(v[0] - 0.25, v[1] + 0.2); }, "vec red");
  }

  // ---------- 6.5 least squares: the squares it adds up ----------
  {
    const S = board(root, { c: SPOT.lsq, x: [-0.6, 5.6], y: [-0.6, 6], unit: 0.9, grid: [0.5, 0.5], ticks: [1, 1] });
    labels.push(...S.labels);
    const gd = asm('lData', root, { title: "Los datos", sub: "los mismos cinco puntos" });
    scatter(S, gd);
    const gb = asm('lBest', root, { title: "La recta de mínimos cuadrados ŷ = 1.4 + 0.8x", sub: "a partir de las ecuaciones normales A<sup>T</sup>Aβ = A<sup>T</sup>y" });
    lineThrough(S, gb, { pal: 'blue', tone: 'mid', r: 0.016, name: "Recta de mínimos cuadrados" }).set([0, M.B0], [1, M.B1]);
    const gl = asm('lTrial', root, { title: "Una recta de prueba", sub: "cualquier otra pendiente por (2, 3)" });
    const ln = lineThrough(S, gl, { pal: 'red', r: 0.02, name: "Recta de prueba" });
    const gq = asm('lSq', root, { title: "Los residuos al cuadrado", sub: "un cuadrado por punto; su área total es lo que los mínimos cuadrados hacen mínima" });
    const sq = M.DATA.map(() => quad(S, gq, { pal: 'red', opacity: 0.16, name: "Residuo al cuadrado", edge: 'red', r: 0.008 }));
    updates.push(s => {
      const [b0, b1] = M.trial(M.phase('lsq', s)); ln.set([0, b0], [1, b1]);
      M.DATA.forEach(([x, y], i) => { const f = b0 + b1 * x, r = Math.abs(y - f); sq[i].set([[x, y], [x, f], [x + r, f], [x + r, y]]); });
    });
  }

  // ---------- 6.6 the SVD: circle to ellipse ----------
  {
    const S = board(root, { c: SPOT.svd, x: [-7, 7], y: [-7, 7], unit: 0.45, grid: [1, 1], ticks: [2, 2] });
    labels.push(...S.labels);
    const gc = asm('vCircle', root, { title: "El círculo unitario y su imagen", sub: "A = [[3, 0], [4, 5]] transforma el círculo en una elipse" });
    loop(S, gc, 96, { r: 0.012, pal: 'dark', tone: 'mid', name: "Círculo unitario" }).set(M.CIRCLE);
    const el = loop(S, gc, 96, { r: 0.016, pal: 'red', tone: 'mid', name: "Su imagen" });
    const gv = asm('vAxes', root, { title: "v₁, v₂ a σ₁u₁, σ₂u₂", sub: "dos vectores unitarios perpendiculares caen sobre los ejes de la elipse: σ₁ = 3√5, σ₂ = √5" });
    const a1 = arrow(gv, 'red', { ...ARR, name: "Av₁ = σ₁u₁" }), a2 = arrow(gv, 'blue', { ...ARR, name: "Av₂ = σ₂u₂" }), cn = corner(S, gv);
    updates.push(s => {
      const B = M.svdAt(M.phase('svd', s)); el.set(M.CIRCLE.map(p => M.app(B, p)));
      const p1 = M.app(B, M.SV[0]), p2 = M.app(B, M.SV[1]); setVec(S, a1, 0, 0, ...p1, 0.1); setVec(S, a2, 0, 0, ...p2, 0.1);
      cn.set([0, 0], M.unit(p1), M.unit(p2), Math.abs(M.dot(M.unit(p1), M.unit(p2))) < 1e-3 ? 0.5 : 0);
    });
  }

  return { labels, update(s) { now = s; for (const u of updates) u(s); } };
}
