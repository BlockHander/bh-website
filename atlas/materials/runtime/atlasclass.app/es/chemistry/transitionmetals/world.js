// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Electrons are arrows in orbital boxes (ink; red for the one the page is about); graphs are the kit's graph paper.
// Color code: red for what the page is about (the dips in ionization energy, the element now, coordination bonds, the
// splitting, the north pole); blue for a second actor (the south pole). The color wheel and the solution use the
// spectral hues, since color is the subject there.
import * as THREE from 'three';
import { graphBoard, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, arrow, setArrow, liveTube, shadeMat } from '../engine/parts.js';
import { ELEMENTS } from '../molecules.js';
import '../engine/colors.js';                       // the spectral hues, and shadeMat('glow')
import * as M from './model.js';

// where each scene sits along x
export const ST = { ie: 0, dblock: 28, ox: 56, cplx: 84, split: 112, magnet: 142 };
const TAU = Math.PI * 2;
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const unit = new THREE.SphereGeometry(1, 28, 18);
const ball = (parent, pal, r, name, tone = 'mid') => { const m = part(parent, unit, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
const atomBall = (parent, el, name, k = 0.7) => { const [pal, r] = ELEMENTS[el] ?? ELEMENTS.X; return ball(parent, pal, r * k, name); };

// a row of orbital boxes, each with an up and a down electron; set(fill, hot) shows fill[k] = [up, down] and draws the
// electron hot = [box, down?] in red instead of ink
function orbitals(E, parent, n, x0, y, { w = 0.6, name = "Orbital" } = {}) {
  const slots = [], up = V(0, 0.38, 0), dn = V(0, -0.38, 0);
  for (let k = 0; k < n; k++) {
    const cx = x0 + k * w;
    part(parent, box(w - 0.04, 0.62, 0.08, 0.02), { pal: 'paper', tone: 'mid', name, pos: [cx, y, 0] });
    slots.push({ cx, a: [arrow(parent, 'ink', { r: 0.03, head: 0.13, headR: 0.07, name: "Electrón (espín hacia arriba)" }), arrow(parent, 'ink', { r: 0.03, head: 0.13, headR: 0.07, name: "Electrón (espín hacia abajo)" })] });
  }
  const red = arrow(parent, 'red', { r: 0.035, head: 0.14, headR: 0.08, name: "Este electrón" });
  const from = (cx, d) => V(cx + (d ? 0.11 : -0.11), y + (d ? 0.19 : -0.19), 0.08);
  return {
    set(fill, hot = null) {
      slots.forEach(({ cx, a }, k) => a.forEach((ar, d) => setArrow(ar, from(cx, d), d ? dn : up, fill[k][d] && !(hot && hot[0] === k && !!hot[1] === !!d) ? 1 : 0)));
      if (hot) setArrow(red, from(slots[hot[0]].cx, hot[1]), hot[1] ? dn : up, 1); else setArrow(red, V(), up, 0);
    },
  };
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  const tmp = V(), tmp2 = V();

  // ---------- 3.1 first ionization energies across period 3: two dips ----------
  {
    const X = ST.ie, ux = 1.05, uy = 0.0028;
    const B = graphBoard(root, { at: [X - 4.2 - 0.5 * ux, -2.7, 0], x: [0.5, 8.5], y: [0, 1600], unit: [ux, uy], grid: [0.5, 100], ticks: [1, 400] });
    const gg = asm('ieGraph', root, { title: "Primera energía de ionización", sub: "del sodio al argón: sube, con dos descensos" });
    M.P3.forEach((p, k) => putAt(B, dot(gg, { r: 0.1, pal: 'ink', name: `${p.el}: ${p.ie} kJ/mol` }), k + 1, p.ie, 0.08));
    const dg = asm('dips', root, { title: "Los dos descensos", sub: "Mg → Al y P → S: evidencia de los subniveles" });
    M.P3.slice(1).forEach((p, k) => { const dip = p.el === 'Al' || p.el === 'S'; setRod(rod(dip ? dg : gg, { r: dip ? 0.04 : 0.025, pal: dip ? 'red' : 'ink', tone: 'mid', name: dip ? `Caída a ${p.el}` : "Tendencia" }), B.P(k + 1, M.P3[k].ie, 0.05), B.P(k + 2, p.ie, 0.05)); });
    const kg = asm('ieMarker', root, { title: "El elemento ahora", sub: "y el electrón que extrae su primera ionización" });
    const mk = dot(kg, { r: 0.17, pal: 'red', name: "Este elemento" });
    const og = asm('ieBoxes', root, { title: "orbitales 3s y 3p", sub: "cajas llenadas según la regla de Hund; rojo: el electrón extraído" });
    const ob = orbitals(E, og, 4, X - 1.2, 2.75);
    labels.push(...B.tickLabels({ xName: '', yName: "primera EI (kJ mol<sup>−1</sup>)", xTicks: false }),
      ...M.P3.map((p, k) => mark(p.el, () => B.P(k + 1, 0).add(V(0, -0.32, 0)), 'tick')),
      mark('3s', () => V(X - 1.2, 2.0, 0), 'tick'), mark('3p', () => V(X + 0.6, 2.0, 0), 'tick'),
      live(() => { const k = M.ieNow(t(cur, 'ie')); return B.P(k + 1, M.P3[k].ie).add(V(0, 0.55, 0)); }, () => { const p = M.P3[M.ieNow(t(cur, 'ie'))]; return `${p.el}  ${p.ie}`; }, "vec red"));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'ie'), { i, j, u } = M.ieAt(c), a = M.P3[i], b = M.P3[j];
      putAt(B, mk, i + 1 + (j - i) * u, a.ie + (b.ie - a.ie) * u, 0.14);
      const p = M.P3[M.ieNow(c)];
      ob.set(M.boxes(p.s, p.p), M.lastIn(p.s, p.p));
    });
  }

  // ---------- 3.1 the first row of the d-block: 4s and 3d, element by element ----------
  {
    const X = ST.dblock, w = 0.86;
    const tg = asm('tiles', root, { title: "Del escandio al zinc", sub: "la primera fila del bloque d" });
    M.DROW.forEach((D, k) => part(tg, box(w - 0.08, w - 0.08, 0.18, 0.04), { pal: D.el === 'Zn' ? 'base' : 'paper', tone: 'mid', name: `${D.el}, Z = ${D.Z}`, pos: [X + (k - 4.5) * w, -2.1, 0] }));
    const kg = asm('dMarker', root, { title: "El elemento ahora", sub: "los electrones 4s y 3d de su átomo" });
    const fr = part(kg, box(w, w, 0.12, 0.04), { pal: 'red', tone: 'mid', name: "Este elemento" }); fr.userData.home = null;
    const bg = asm('dBoxes', root, { title: "orbitales 4s y 3d", sub: "El Cr y el Cu pasan un electrón 4s a 3d" });
    const s4 = orbitals(E, bg, 1, X - 2.6, 0.5), d3 = orbitals(E, bg, 5, X - 1.3, 0.5);
    const zg = asm('zinc', root, { title: "Zinc", sub: "un subnivel 3d lleno en el átomo y en el Zn²⁺: no es un elemento de transición" });
    part(zg, box(w - 0.02, 0.08, 0.2, 0.02), { pal: 'dark', tone: 'mid', name: "No es un elemento de transición", pos: [X + 4.5 * w, -2.6, 0] });
    labels.push(...M.DROW.map((D, k) => mark(D.el, () => V(X + (k - 4.5) * w, -2.1, 0.3), 'board')),
      mark('4s', () => V(X - 2.6, -0.2, 0), 'tick'), mark('3d', () => V(X - 0.1, -0.2, 0), 'tick'), mark("no es un elemento de transición", () => V(X + 3.4, -3.05, 0.3), 'tick'),
      live(() => V(X, 1.75, 0), () => { const D = M.DROW[M.dNow(t(cur, 'dblock'))]; return `${D.el}: ${M.config(D)}`; }, 'board'));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'dblock'), { i, j, u } = M.dAt(c), D = M.DROW[M.dNow(c)];
      const x = i + (j === 0 ? -i : 1) * u;
      fr.position.set(X + (x - 4.5) * w, -2.1, -0.12);
      s4.set([[D.s > 0, D.s > 1]]); d3.set(M.dBoxes(D.d), D.s === 1 ? [4, D.d === 10] : null);   // Cr and Cu: the electron that came from 4s
    });
  }

  // ---------- 3.1 variable oxidation states: Sc to Zn ----------
  {
    const X = ST.ox, ux = 0.85, uy = 0.55;
    const B = graphBoard(root, { at: [X - 4.25 - 0.5 * ux, -2.4, 0], x: [0.5, 10.5], y: [0, 8], unit: [ux, uy], grid: [0.5, 1], ticks: [1, 1] });
    const sg = asm('oxStates', root, { title: "Estados de oxidación comunes", sub: "estados positivos de cada elemento" });
    M.DROW.forEach((D, k) => M.OX[D.el].forEach(o => putAt(B, dot(sg, { r: 0.11, pal: 'ink', name: `${D.el} +${o}` }), k + 1, o, 0.07)));
    const mg = asm('oxMax', root, { title: "El estado más alto", sub: "hasta el Mn: todos los electrones 4s y 3d; luego baja" });
    M.DROW.slice(1).forEach((D, k) => setRod(rod(mg, { r: 0.025, pal: 'dark', tone: 'mid', name: "Estado de oxidación más alto" }), B.P(k + 1, Math.max(...M.OX[M.DROW[k].el]), 0.04), B.P(k + 2, Math.max(...M.OX[D.el]), 0.04)));
    const kg = asm('oxMarker', root, { title: "El elemento ahora", sub: "sus estados de oxidación en rojo" });
    const reds = Array.from({ length: 5 }, () => dot(kg, { r: 0.16, pal: 'red', name: "Un estado de oxidación de este elemento" }));
    const col = rod(kg, { r: 0.015, pal: 'red', tone: 'mid', name: "Este elemento" });
    labels.push(...B.tickLabels({ xName: '', yName: "estado de oxidación", xTicks: false, skipY: [0] }),
      ...M.DROW.map((D, k) => mark(D.el, () => B.P(k + 1, 0).add(V(0, -0.32, 0)), 'tick')),
      live(() => B.P(M.dNow(t(cur, 'ox')) + 1, 8).add(V(0, 0.45, 0)), () => { const D = M.DROW[M.dNow(t(cur, 'ox'))]; return `${D.el}: ${M.OX[D.el].map(o => `+${o}`).join(', ')}`; }, "vec red"));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const k = M.dNow(t(s, 'ox')), os = M.OX[M.DROW[k].el];
      reds.forEach((d, q) => { d.visible = q < os.length; if (d.visible) putAt(B, d, k + 1, os[q], 0.12); });
      setRod(col, B.P(k + 1, 0, 0.03), B.P(k + 1, 8, 0.03));
    });
  }

  // ---------- 3.1 complex ions: ligands come in along the bonds of three shapes ----------
  {
    const X = ST.cplx, O = V(X, 0.2, 0), din = 1.45, dout = 4.6;
    const s3 = 1 / Math.sqrt(3);
    const DIRS = { oct: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], tet: [[s3, s3, s3], [-s3, -s3, s3], [-s3, s3, -s3], [s3, -s3, -s3]], lin: [[1, 0, 0], [-1, 0, 0]] };
    const mg = asm('metalIon', root, { title: "El ion metálico central", sub: "acepta pares libres en orbitales vacíos" });
    const metal = ball(mg, 'dark', 0.42, "Ion metálico", 'mid');
    const bg = asm('coordBonds', root, { title: "Enlaces de coordinación", sub: "cada ligando cede un par libre al ion metálico" });
    const sets = M.CPLX.map(C => {
      const g = asm(`lig_${C.key}`, root, { title: C.plain, sub: `${C.shape}: número de coordinación ${C.n}` });
      return { C, ligs: DIRS[C.key].map(d => {
        const dir = V(...d).normalize(), u = V().crossVectors(dir, Math.abs(dir.z) > 0.9 ? V(1, 0, 0) : V(0, 0, 1)).normalize(), w2 = V().crossVectors(dir, u);
        const donor = atomBall(g, C.lig === 'H2O' ? 'O' : C.lig === 'Cl' ? 'Cl' : 'N', C.lig === 'Cl' ? "Ligando cloruro" : C.lig === 'H2O' ? "Oxígeno del agua (donador)" : "Nitrógeno del amoniaco (donador)", 0.75);
        const hs = C.lig === 'H2O' ? [u.clone().multiplyScalar(0.5), u.clone().multiplyScalar(-0.5)] : C.lig === 'NH3' ? [0, 1, 2].map(q => u.clone().multiplyScalar(0.5 * Math.cos(q * TAU / 3)).add(w2.clone().multiplyScalar(0.5 * Math.sin(q * TAU / 3)))) : [];
        const H = hs.map(o => [atomBall(g, 'H', "Hidrógeno", 0.75), o]);
        const bnd = arrow(bg, 'red', { r: 0.04, head: 0.2, headR: 0.1, name: "Enlace de coordinación" });
        return { dir, donor, H, bnd };
      }) };
    });
    labels.push(live(() => V(X, 2.5, 0), () => M.CPLX[M.cxNow(t(cur, 'cplx'))].html, 'board'),
      live(() => V(X, -2.2, 0), () => { const C = M.CPLX[M.cxNow(t(cur, 'cplx'))]; return `${C.shape} · número de coordinación ${C.n}`; }, 'tick'),
      live(() => O.clone().add(V(0, 0, 0.6)), () => M.CPLX[M.cxNow(t(cur, 'cplx'))].metal, 'tick'));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'cplx'), { i, j, u } = M.cxAt(c);
      const C = M.CPLX[M.cxNow(c)];
      metal.position.copy(O); metal.scale.setScalar(C.metal === 'Ag' ? 0.5 : 0.42);
      sets.forEach(({ ligs }, g) => {
        const inF = g === i ? 1 - u : g === j ? u : 0;           // 1 bonded … 0 far away
        const r = din + (dout - din) * (1 - inF) ** 2;
        for (const { dir, donor, H, bnd } of ligs) {
          const show = inF > 0.02;
          donor.visible = show; donor.position.copy(O).addScaledVector(dir, r);
          for (const [h, o] of H) { h.visible = show; h.position.copy(donor.position).addScaledVector(dir, 0.32).add(o); }
          const b = smooth((inF - 0.85) / 0.15);
          setArrow(bnd, tmp.copy(donor.position).addScaledVector(dir, -0.28), tmp2.copy(dir).multiplyScalar(-(r - 0.28 - 0.48)), b);
        }
      });
    });
  }

  // ---------- 3.1 d-orbital splitting and color: chromium(III) with four ligands ----------
  {
    const X = ST.split, y0 = -0.3, k = 1.6e-4, bw = 0.38, bx = 0.44;
    const HUE = M.WHEEL.map(b => shadeMat(b.hue)), HUE_T = M.WHEEL.map(b => shadeMat(b.hue, { opacity: 0.85 }));
    const fg = asm('freeIon', root, { title: "Ion libre: cinco orbitales d", sub: "todos con la misma energía" });
    for (let q = 0; q < 5; q++) part(fg, box(bw, 0.06, 0.12, 0.01), { pal: 'ink', tone: 'mid', name: "orbital d (ion libre)", pos: [X - 6.0 + q * bx, y0, 0] });
    const lg = asm('levels', root, { title: "t₂g y e_g", sub: "en un campo octaédrico: tres inferiores, dos superiores" });
    const t2 = [0, 1, 2].map(q => { const m = part(lg, box(bw, 0.06, 0.12, 0.01), { pal: 'ink', tone: 'mid', name: "orbital t₂g" }); m.userData.home = null; return [m, X - 3.4 + q * bx]; });
    const eg = [0, 1].map(q => { const m = part(lg, box(bw, 0.06, 0.12, 0.01), { pal: 'ink', tone: 'mid', name: "orbital e_g" }); m.userData.home = null; return [m, X - 3.18 + q * bx]; });
    const links = [0, 1].map(() => rod(lg, { r: 0.012, pal: 'dark', tone: 'lo', name: "Desdoblamiento" }));
    const dgp = asm('gap', root, { title: "El desdoblamiento, Δo", sub: "crece a lo largo de la serie espectroquímica" });
    const gapA = arrow(dgp, 'red', { r: 0.035, head: 0.18, headR: 0.09, name: "Δo" });
    const elg = asm('dElectrons', root, { title: "Tres electrones d", sub: "el Cr³⁺ es d³; uno es promovido cuando se absorbe luz" });
    const els = [0, 1, 2].map(() => arrow(elg, 'ink', { r: 0.03, head: 0.13, headR: 0.07, name: "electrón d" }));
    const pg = asm('photon', root, { title: "La luz absorbida", sub: "la energía de su fotón es igual a Δo" });
    const N = 90, wave = liveTube(N, 0.035, 6), ph = part(pg, wave, { pal: 'red', tone: 'mid', name: "Fotón absorbido" }), pts = Array.from({ length: N + 1 }, () => V());
    ph.userData.home = null;
    // the wheel: six sectors, red at the top going clockwise; the absorbed and seen sectors lift out
    const W0 = V(X + 3.2, 0.9, 0), WR = 1.55;
    const wg = asm('wheel', root, { title: "El círculo cromático", sub: "los colores complementarios están opuestos entre sí" });
    const aOf = q => TAU / 4 - q * TAU / 6;
    const sectors = M.WHEEL.map((b, q) => { const m = part(wg, new THREE.CircleGeometry(WR, 24, aOf(q) - TAU / 12, TAU / 6), { name: `${b.hue}, ${b.lo}–${b.hi} nm`, mat: HUE[q] }); m.userData.home = null; return m; });
    const cg = asm('solution', root, { title: "La solución", sub: "su color: la luz que queda tras la absorción" });
    const tube = part(cg, box(0.8, 1.3, 0.6, 0.06), { name: "Solución", mat: HUE_T[0] }); tube.position.set(X + 3.2, -2.35, 0); tube.userData.home = null;
    const sectorMid = q => W0.clone().add(V(Math.cos(aOf(q)) * WR * 0.62, Math.sin(aOf(q)) * WR * 0.62, 0));
    const now = () => M.CR[M.spNow(t(cur, 'split'))];
    labels.push(mark("ion libre", () => V(X - 5.1, y0 - 0.4, 0), 'tick'),
      live(() => V(X - 2.95, y0 - 0.4 * now().wn * k - 0.4, 0), () => "t<sub>2g</sub>", 'tick'), live(() => V(X - 2.95, y0 + 0.6 * now().wn * k + 0.4, 0), () => "e<sub>g</sub>", 'tick'),
      live(() => V(X - 1.45, y0 + 0.1 * now().wn * k, 0), () => `Δ<sub>o</sub> ${M.kJ(now().nm).toFixed(0)} kJ mol<sup>−1</sup>`, "vec red"),
      live(() => V(X - 3.4, 3.0, 0), () => `${now().html}: ${now().lig}`, 'board'),
      live(() => V(X - 2.2, -3.0, 0.3), () => `${now().nm.toFixed(0)} nm`, 'tick'),
      ...M.WHEEL.map((b, q) => mark(b.hue, () => sectorMid(q).add(V(0, 0, 0.3)), 'tick')),
      live(() => sectorMid(M.band(now().nm)).add(V(0, -0.35, 0.4)), () => 'absorbed', "vec red"),
      live(() => sectorMid(M.opposite(M.band(now().nm))).add(V(0, -0.35, 0.4)), () => 'seen', 'board'));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'split'), { i, j, u } = M.spAt(c), A = M.CR[i], Bc = M.CR[j];
      const D = (A.wn + (Bc.wn - A.wn) * u) * k, yt = y0 - 0.4 * D, ye = y0 + 0.6 * D, jmp = M.jumpU(c);
      t2.forEach(([m, x]) => m.position.set(x, yt, 0)); eg.forEach(([m, x]) => m.position.set(x, ye, 0));
      setRod(links[0], V(X - 6.0 + 4 * bx + bw / 2, y0, 0), V(X - 3.4 - bw / 2, yt, 0)); setRod(links[1], V(X - 6.0 + 4 * bx + bw / 2, y0, 0), V(X - 3.18 - bw / 2, ye, 0));
      setArrow(gapA, tmp.set(X - 2.1, yt, 0.05), tmp2.set(0, D, 0));
      const up = V(0, 0.36, 0);
      els.forEach((a, q) => { const x0 = X - 3.4 + q * bx, ylo = yt - 0.18; if (q === 0) setArrow(a, tmp.set(x0 + (X - 3.18 - x0) * jmp, ylo + (ye - yt) * jmp, 0.08), up); else setArrow(a, tmp.set(x0, ylo, 0.08), up); });
      // the photon: a wave of the absorbed wavelength running in from the left, there only while the electron rises
      const R = M.CR[M.spNow(c)], bandK = M.band(R.nm), lam = R.nm * 0.0011, show = jmp > 0.03;
      ph.visible = show; ph.material = HUE[bandK];
      if (show) { const ya = -3.4, yb = yt - 0.3; for (let q = 0; q <= N; q++) { const y = ya + (yb - ya) * q / N; pts[q].set(X - 2.95 + 0.16 * jmp * Math.sin(TAU * y / lam - c * 8), y, 0.1); } wave.update(pts); }
      const seen = M.opposite(bandK);
      sectors.forEach((m, q) => { const on = q === bandK || q === seen; m.position.set(W0.x, W0.y, on ? 0.35 : 0); m.scale.setScalar(on ? 1.08 : 1); });
      tube.material = HUE_T[seen];
    });
  }

  // ---------- 3.1 magnetism: a sample pulled into a magnet's field by its unpaired electrons ----------
  {
    const X = ST.magnet, piv = V(X + 0.2, 2.9, 0), L = 3.0;
    const mgn = asm('magnetPoles', root, { title: "Un imán", sub: "el campo más intenso está entre sus polos" });
    part(mgn, box(1.9, 0.6, 0.8, 0.06), { pal: 'red', tone: 'mid', name: "Polo norte", pos: [X + 2.75, 0.85, 0] });
    part(mgn, box(1.9, 0.6, 0.8, 0.06), { pal: 'blue', tone: 'mid', name: "Polo sur", pos: [X + 2.75, -0.85, 0] });
    part(mgn, box(0.6, 2.3, 0.8, 0.06), { pal: 'dark', tone: 'mid', name: "Imán", pos: [X + 3.95, 0, 0] });
    const sg = asm('sample', root, { title: "La muestra", sub: "un compuesto del ion, colgado de un hilo" });
    part(sg, cyl(0.1, 0.2), { pal: 'dark', tone: 'mid', name: "Pivote", pos: [piv.x, piv.y, 0] });
    const thread = rod(sg, { r: 0.012, pal: 'dark', tone: 'lo', name: "Hilo" });
    const samp = part(sg, cyl(0.22, 0.6), { pal: 'paper', tone: 'mid', name: "Muestra" }); samp.userData.home = null;
    const bg = asm('magBoxes', root, { title: "Los electrones 3d del ion", sub: "se llenan primero de uno en uno: los electrones desapareados la hacen paramagnética" });
    const ob = orbitals(E, bg, 5, X - 4.6, 1.7);
    const ion = () => M.IONS[M.mgNow(t(cur, 'magnet'))];
    labels.push(mark('N', () => V(X + 3.2, 0.85, 0.5), 'board'), mark('S', () => V(X + 3.2, -0.85, 0.5), 'board'), mark('3d', () => V(X - 3.4, 0.95, 0), 'tick'),
      live(() => V(X - 3.4, 2.75, 0), () => { const I = ion(); return `${I.html}: d<sup>${I.d}</sup>, ${M.unpaired(I.d)} desapareados`; }, 'board'),
      live(() => V(X - 3.4, 0.4, 0), () => M.unpaired(ion().d) ? "paramagnético: es atraído" : "diamagnético: es repelido ligeramente", "vec red"));
    let cur = { c: 0 };
    ups.push(s => {
      cur = s;
      const c = t(s, 'magnet'), { i, j, u } = M.mgAt(c);
      const n0 = M.unpaired(M.IONS[i].d), n1 = M.unpaired(M.IONS[j].d), th = n => n ? M.MG.tilt * n : -0.03;
      const a = th(n0) + (th(n1) - th(n0)) * u;
      const end = piv.clone().add(V(Math.sin(a) * L, -Math.cos(a) * L, 0));
      setRod(thread, piv, end); samp.position.copy(end).add(V(Math.sin(a) * 0.3, -Math.cos(a) * 0.3, 0)); samp.rotation.z = a;
      ob.set(M.dBoxes(M.IONS[M.mgNow(c)].d));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
