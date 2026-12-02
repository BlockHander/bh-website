// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// States are arrows in a space of basis states; operators move arrows. Colour code: red is the state |ψ⟩ (and what an
// operator makes of a vector); blue is what is read off it (components, probabilities, the test vector, the classical ball).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box, arrow, setArrow } from '../engine/parts.js';
import { mark, live, bead, dashes, fx } from '../waves.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { vec: 0, herm: 30, measure: 60, commute: 90, ehren: 120 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });
  const tube = (g, pts, o) => part(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, o.r || 0.02, 8, true), o);

  // ---------- 5.1 a state is a unit vector; its components are amplitudes ----------
  {
    const X = ST.vec, O = V(X - 3.0, -2.4, 0), R = 4.6;
    const bg = asm('basis', root, { title: "La base", sub: "tres estados ortonormales |1⟩, |2⟩, |3⟩" });
    const ax = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)];
    ax.forEach((d, i) => setArrow(arrow(bg, 'ink', { r: 0.03, head: 0.22, headR: 0.1, name: `eje |${i + 1}⟩` }), O, d.clone().multiplyScalar(R + 0.4)));
    const sg = asm('state', root, { title: "El estado |ψ⟩", sub: "un vector de longitud 1" });
    const sv = arrow(sg, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "|ψ⟩" });
    const cg = asm('comps', root, { title: "Sus componentes", sub: "cₙ = ⟨n|ψ⟩: la proyección sobre cada eje" });
    const pr = ax.map((_, i) => rod(cg, { r: 0.022, pal: 'blue', name: `c${'₁₂₃'[i]} = ⟨${i + 1}|ψ⟩` }));
    const ft = ax.map((_, i) => rod(cg, { r: 0.008, pal: 'dark', tone: 'lo', name: "Línea de proyección" }));
    const B = graphBoard(root, { at: [X + 1.6, -2.4, 0], x: [0.4, 3.6], y: [0, 1], unit: [1.0, 3.6], grid: [1, 0.25], ticks: [1, 0.5], axes: false });
    const qg = asm('probs', root, { title: "Las probabilidades", sub: "|cₙ|²: suman 1" });
    const br = bars(B, qg, 3, { pal: 'blue', depth: 0.12 });
    labels.push(...[1, 2, 3].map((n, i) => mark(`|${n}⟩`, () => O.clone().addScaledVector(ax[i], R + 0.85))),
      mark('|ψ⟩', () => O.clone().addScaledVector(tmp2.fromArray(M.vecAt(cur)), R + 0.5)),
      ...[1, 2, 3].map(n => ({ cls: 'tick', html: `|<i>c</i><sub>${n}</sub>|<sup>2</sup>`, at: () => B.P(n, -0.12) })),
      live(() => B.P(2, 1.12), () => `${M.vecAt(cur).map(c => (c * c).toFixed(2)).join(' + ')} = 1`, 'tick'));
    ups.push(s => {
      const v = M.vecAt(s.c), tip = O.clone().add(tmp.fromArray(v).multiplyScalar(R));
      setArrow(sv, O, tmp.fromArray(v).multiplyScalar(R));
      ax.forEach((d, i) => { const foot = O.clone().addScaledVector(d, v[i] * R); setRod(pr[i], O.clone().addScaledVector(d, 0.001), foot); setRod(ft[i], tip, foot); });
      br.set(v.map((c, i) => [i + 0.7, i + 1.3, c * c]));
    });
  }

  // ---------- 5.2 a Hermitian operator: it stretches along its eigenvectors, which it leaves pointing the same way ----------
  {
    const X = ST.herm, U = 1.2, O = V(X, -0.4, 0);
    const P = (x, y, z = 0.04) => V(O.x + x * U, O.y + y * U, z);
    const cg = asm('circle', root, { title: "Todos los vectores unitarios", sub: "el círculo |v| = 1" });
    tube(cg, Array.from({ length: 96 }, (_, i) => P(Math.cos(TAU * i / 96), Math.sin(TAU * i / 96))), { r: 0.016, pal: 'dark', tone: 'lo', name: "Círculo unitario" });
    const eg = asm('ellipse', root, { title: "Lo que A hace con ellos", sub: "el círculo se convierte en una elipse" });
    tube(eg, Array.from({ length: 96 }, (_, i) => { const w = M.apply(M.A, [Math.cos(TAU * i / 96), Math.sin(TAU * i / 96)]); return P(w[0], w[1]); }), { r: 0.02, pal: 'red', tone: 'mid', name: "Imágenes Av" });
    const vg = asm('eigen', root, { title: "Los eigenvectores", sub: "A solo los estira: por 3 y por 1" });
    M.EIG.forEach(e => setRod(rod(vg, { r: 0.02, pal: 'ink', name: `Eigenvector, eigenvalor ${e.val}` }), P(-3.4 * e.vec[0], -3.4 * e.vec[1]), P(3.4 * e.vec[0], 3.4 * e.vec[1])));
    const tg = asm('test', root, { title: "Un vector v y Av", sub: "se alinean solo a lo largo de un eigenvector" });
    const va = arrow(tg, 'blue', { r: 0.04, head: 0.22, headR: 0.1, name: 'v' }), aa = arrow(tg, 'red', { r: 0.045, head: 0.26, headR: 0.12, name: "Av" });
    labels.push(mark("eigenvalor 3", () => P(2.6, 3.0)), mark("eigenvalor 1", () => P(2.6, -2.3)),
      { cls: 'vec blue', html: "<i>v</i>", at: () => { const th = M.hermTh(cur); return P(1.25 * Math.cos(th), 1.25 * Math.sin(th)); } },
      { cls: 'vec red', html: "<i>Av</i>", at: () => { const th = M.hermTh(cur), w = M.apply(M.A, [Math.cos(th), Math.sin(th)]); return P(w[0] * 1.12, w[1] * 1.12 + 0.15); } },
      mark("<i>A</i> = [2 1; 1 2]", () => P(-3.6, 3.2)));
    ups.push(s => {
      const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v);
      setArrow(va, P(0, 0, 0.08), tmp.set(v[0] * U, v[1] * U, 0)); setArrow(aa, P(0, 0, 0.06), tmp.set(w[0] * U, w[1] * U, 0));
    });
  }

  // ---------- 5.3 measurement: the state snaps to one eigenvector, |⟨aₙ|ψ⟩|² of the time ----------
  {
    const X = ST.measure, O = V(X - 4.4, -2.2, 0), R = 4.2, th = M.MS.th * Math.PI / 180;
    const bg = asm('axes', root, { title: "Los eigenvectores de A", sub: "|a₁⟩ (valor 3) y |a₂⟩ (valor 1)" });
    setArrow(arrow(bg, 'ink', { r: 0.03, head: 0.22, headR: 0.1, name: "|a₁⟩" }), O, V(R + 0.4, 0, 0));
    setArrow(arrow(bg, 'ink', { r: 0.03, head: 0.22, headR: 0.1, name: "|a₂⟩" }), O, V(0, R + 0.4, 0));
    const sg = asm('mstate', root, { title: "El estado preparado", sub: "(√3/2)|a₁⟩ + (1/2)|a₂⟩, luego medido" });
    const sv = arrow(sg, 'red', { r: 0.05, head: 0.3, headR: 0.14, name: "|ψ⟩" });
    const ghost = rod(sg, { r: 0.012, pal: 'red', tone: 'lo', name: "Dónde se preparó" });
    setRod(ghost, O, O.clone().add(V(Math.cos(th) * R, Math.sin(th) * R, 0)));
    const B = graphBoard(root, { at: [X + 0.9, -2.2, 0], x: [0.4, 2.6], y: [0, 1], unit: [1.3, 3.6], grid: [1, 0.25], ticks: [1, 0.25], axes: false });
    const cg = asm('counts', root, { title: "Los resultados hasta ahora", sub: "sus proporciones se acercan a 3/4 y 1/4" });
    const br = bars(B, cg, 2, { pal: 'blue', depth: 0.12 });
    const exp = [M.P1, M.P2].map((p, i) => { const r = rod(cg, { r: 0.015, pal: 'ink', name: "Proporción esperada" }); setRod(r, B.P(i + 0.6, p, 0.2), B.P(i + 1.4, p, 0.2)); return r; });
    labels.push(mark("|<i>a</i><sub>1</sub>⟩", () => O.clone().add(V(R + 0.8, 0, 0))), mark("|<i>a</i><sub>2</sub>⟩", () => O.clone().add(V(0, R + 0.8, 0))),
      mark('30°', () => O.clone().add(V(1.5, 0.35, 0)), 'tick'),
      { cls: 'tick', html: '3', at: () => B.P(1, -0.12) }, { cls: 'tick', html: '1', at: () => B.P(2, -0.12) },
      live(() => B.P(1.5, 1.15), () => { const t = M.trialAt(cur); return `${t.n1} de ${t.n} dieron 3`; }, 'tick'),
      live(() => O.clone().add(V(1.6, R * 0.9, 0)), () => { const t = M.trialAt(cur); return t.snap > 0.5 ? `measured: ${t.out ? 1 : 3}` : "al medir <i>A</i>…"; }));
    ups.push(s => {
      const t = M.trialAt(s.c), a = th + ((t.out ? Math.PI / 2 : 0) - th) * t.snap;
      setArrow(sv, O, tmp.set(Math.cos(a) * R, Math.sin(a) * R, 0), 1 - M.smooth(0.85, 0.98, t.u));
      br.set([[0.65, 1.35, t.n ? t.n1 / t.n : 0], [1.65, 2.35, t.n ? (t.n - t.n1) / t.n : 0]]);
    });
  }

  // ---------- 5.4 operators that don't commute: turn a book 90° about x then z, or z then x ----------
  {
    const X = ST.commute;
    const mk = (cx, first, second, key, title) => {
      const g = asm(key, root, { title, sub: "los mismos dos giros, en el otro orden, terminan en otro lugar" });
      const piv = new THREE.Group(); piv.position.set(cx, -0.6, 0); g.add(piv);
      const b = part(piv, box(2.6, 1.7, 0.5, 0.06), { pal: 'paper', tone: 'mid', name: "Un libro" }); b.userData.home = null;
      const sp = part(piv, box(0.16, 1.7, 0.56, 0.03), { pal: 'red', tone: 'mid', name: "Su lomo", pos: [-1.3, 0, 0] }); sp.userData.home = null;
      const tp = part(piv, box(2.4, 0.12, 0.3, 0.03), { pal: 'blue', tone: 'mid', name: "Su borde superior", pos: [0, 0.85, 0] }); tp.userData.home = null;
      const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
      ups.push(s => { const r = M.rotAt(s.c); qa.setFromAxisAngle(first, r.a * Math.PI / 2); qb.setFromAxisAngle(second, r.b * Math.PI / 2); piv.quaternion.copy(qb).multiply(qa); });
      return piv;
    };
    const xA = V(1, 0, 0), zA = V(0, 0, 1);
    mk(X - 3.2, xA, zA, 'xthenz', "Giro alrededor de x y luego de z");
    mk(X + 3.2, zA, xA, 'zthenx', "Giro alrededor de z y luego de x");
    const ag = asm('raxes', root, { title: "Los ejes", sub: "x a la derecha, z hacia ti" });
    for (const cx of [X - 3.2, X + 3.2]) { setArrow(arrow(ag, 'ink', { r: 0.02, head: 0.16, headR: 0.07, name: "eje x" }), V(cx - 2.4, -3.4, 0), V(1.2, 0, 0)); setArrow(arrow(ag, 'ink', { r: 0.02, head: 0.16, headR: 0.07, name: "eje z" }), V(cx - 2.4, -3.4, 0), V(0, 0, 1.2)); }
    labels.push(mark("<i>x</i> y luego <i>z</i>", () => V(X - 3.2, 2.4, 0)), mark("<i>z</i> y luego <i>x</i>", () => V(X + 3.2, 2.4, 0)),
      ...[X - 3.2, X + 3.2].flatMap(cx => [mark("<i>x</i>", () => V(cx - 1.0, -3.4, 0), 'tick'), mark("<i>z</i>", () => V(cx - 2.4, -3.4, 1.5), 'tick')]),
      live(() => V(X, -4.4, 0), () => { const r = M.rotAt(cur); return r.b > 0.99 ? "<i>R<sub>z</sub>R<sub>x</sub></i> ≠ <i>R<sub>x</sub>R<sub>z</sub></i>" : r.a > 0.01 ? 'turning…' : ''; }));
  }

  // ---------- 5.5 Ehrenfest: the packet's center follows the classical ball ----------
  {
    const X = ST.ehren, B = graphBoard(root, { at: [X, -3.0, 0], x: [-4, 4], y: [0, 5], unit: [1.0, 1.1], grid: [0.5, 0.5], ticks: [2, 1], axes: false });
    const pg = asm('well5', root, { title: "El potencial", sub: "un oscilador armónico" });
    curve(B, pg, x => x * x / 2, -3.16, 3.16, { r: 0.03, pal: 'ink', name: 'V(x)' });
    const dg = asm('cohere', root, { title: "Un estado coherente", sub: "una gaussiana que oscila sin ensancharse" });
    const dc = liveCurve(B, dg, { n: 200, r: 0.035, pal: 'red', name: "|ψ(x, t)|²" });
    const mr = rod(dg, { r: 0.02, pal: 'red', name: "⟨x⟩" });
    const cg = asm('classic', root, { title: "La pelota clásica", sub: "x = x₀ cos ωt" });
    const ball = bead(cg, 0.2, 'blue', "Pelota clásica", 'hi');
    labels.push(mark("<i>V</i>(<i>x</i>)", () => B.P(3.4, 5.2)), { cls: 'vec blue', html: 'classical', at: () => B.P(M.ehX(cur), M.ehX(cur) ** 2 / 2 + 0.6) },
      live(() => B.P(-3.6, 4.6), () => `⟨<i>x</i>⟩ = ${M.ehX(cur).toFixed(2)}`));
    ups.push(s => {
      const xc = M.ehX(s.c);
      dc.set(x => 0.2 + 3.2 * M.ehRho(x, s.c), -4, 4);
      setRod(mr, B.P(xc, 0.05, 0.06), B.P(xc, 0.2 + 3.2 / Math.sqrt(Math.PI), 0.06));
      ball.position.copy(B.P(xc, xc * xc / 2 + 0.2, 0.1));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
