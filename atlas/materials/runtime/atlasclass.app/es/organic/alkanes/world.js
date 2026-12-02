// The figure: one scene per idea, spread along +x. Molecules are the organic kit's posable models; energies are on
// graph paper. Colour code: red for what the page is about (the parent chain, the back methyl, the axial bonds, the
// lit ring's strain), blue for a second actor (substituents, equatorial bonds, the other bars).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, bars, V } from '../kit.js';
import { part, cyl, shadeMat } from '../engine/parts.js';
import { mol, chairFlip, cloud, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { name: 0, newman: 26, rings: 56, chair: 84, methyl: 108 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "Hidrógeno", C: "Carbono", bond: "Enlace" })[el] ?? el;
const heavyC = (m, k) => { const ids = MOLS[k].atoms.map((a, i) => a[0] === 'H' ? -1 : i).filter(i => i >= 0); return ids.reduce((p, i) => p.add(m.P[i]), V()).multiplyScalar(1 / ids.length); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  let S = { c: 0 };

  // ---------- 3.1 naming: find the longest chain, number it, name the branches ----------
  {
    const X = ST.name, k = 'branched', N = M.NAMED;
    const g = asm('alkane', root, { title: N.name, sub: `${N.formula}: una cadena de hexano con dos ramificaciones` });
    const piv = new THREE.Group(); piv.position.set(X, 0, 0); g.add(piv);
    const m = mol(piv, k, { unit: 1.5, scale: 0.7, name: nm });
    m.group.position.sub(heavyC(m, k));
    const cg = asm('chain', root, { title: "La cadena principal", sub: "la cadena más larga: seis carbonos, hexano" });
    const sg = asm('subs', root, { title: "Los sustituyentes", sub: "metilo en el C2, etilo en el C4" });
    const glow = (grp, ids, pal, name) => ids.map(i => { const q = cloud(grp, { pal, opacity: 0.28, r: 0.55, name }); return { q, i }; });
    const cc = glow(cg, N.chain, 'red', "Cadena principal"), sc = glow(sg, [8, 3, 4], 'blue', "Sustituyente");
    let st = 0;
    labels.push(...N.chain.map((i, n) => live(() => m.at(i).add(V(0, 0.75, 0.3)), () => st >= 2 ? `${n + 1}` : '', 'tick')),
      live(() => V(X, 3.6, 0), () => ["el esqueleto", "cadena más larga: 6 C, hexano", "numera desde el extremo más cercano a una ramificación", '4-ethyl-2-methylhexane'][st], 'board'));
    ups.push(s => {
      S = s; const c = t(s, 'name'); st = M.nameStage(c);
      piv.rotation.y = 0.3 * Math.sin(c * 0.4);
      for (const { q, i } of cc) { q.position.copy(m.at(i)); q.visible = st >= 1; }
      for (const { q, i } of sc) { q.position.copy(m.at(i)); q.visible = st >= 3; }
    });
  }

  // ---------- 3.2 butane down the C2–C3 bond: a Newman projection, and its energy ----------
  {
    const X = ST.newman, L = 1.54 * 1.2, B = 1.09 * 1.4, CM = 1.53 * 1.4;
    const g = asm('front', root, { title: "Carbono frontal, C2", sub: "sus enlaces se juntan en el centro del círculo" });
    const bg = asm('back', root, { title: "Carbono de atrás, C3", sub: "sus enlaces salen de detrás del círculo; girando" });
    const disc = part(bg, cyl(1.45, 0.04, 64), { pal: 'board', tone: 'lo', name: "Círculo de Newman", rot: [Math.PI / 2, 0, 0], pos: [X - 4, 0, 0] });
    disc.userData.home = null;
    const sub = (front, ang, me) => { const dz = front ? 0.36 : -0.36, s = Math.sqrt(1 - dz * dz), len = me ? CM : B; return V(Math.cos(ang) * s * len, Math.sin(ang) * s * len, dz * len); };
    // atoms: 0 front C, 1 back C, 2 front CH3, 3,4 front H, 5 back CH3, 6,7 back H
    const atoms = [['C', 0, 0, L / 2], ['C', 0, 0, -L / 2], ['C', 0, 0, 0], ['H', 0, 0, 0], ['H', 0, 0, 0], ['C', 0, 0, 0], ['H', 0, 0, 0], ['H', 0, 0, 0]];
    const bonds = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [1, 7]];
    const fg = new THREE.Group(); fg.position.set(X - 4, 0, 0); g.add(fg);
    const m = mol(fg, { atoms, bonds }, { unit: 1, scale: 0.8, name: (i, el) => i === 2 || i === 5 ? "Grupo metilo" : nm(i, el) });
    m.paint(5, 'red'); m.paint(2, 'blue');
    const P = atoms.map(a => V(a[1], a[2], a[3]));
    const front = [Math.PI / 2, Math.PI / 2 + 2 * Math.PI / 3, Math.PI / 2 - 2 * Math.PI / 3];
    // the energy curve
    const eg = asm('curve', root, { title: "Energía frente a la rotación", sub: "kJ/mol por encima de la conformación anti" });
    const G = graphBoard(root, { at: [X + 0.4, -2.2, 0], x: [0, 360], y: [0, 20], unit: [0.016, 0.22], grid: [60, 5], ticks: [60, 5] });
    curve(G, eg, M.butaneE, 0, 360, { r: 0.04, n: 360 });
    const pg = asm('now', root, { title: "Esta conformación", sub: "su ángulo y su energía" });
    const pt = dot(pg, { r: 0.14, pal: 'red', name: "Energía ahora" });
    let phi = 0;
    labels.push(...G.tickLabels({ xName: "φ (°)", yName: "<i>E</i> (kJ/mol)" }),
      mark('anti', () => G.P(180, 0).add(V(0, 0.35, 0.1)), 'tick'), mark('gauche', () => G.P(60, M.BUTANE.gauche).add(V(0, 0.4, 0.1)), 'tick'), mark('gauche', () => G.P(300, M.BUTANE.gauche).add(V(0, 0.4, 0.1)), 'tick'),
      live(() => V(X - 4, 2.4, 0), () => M.confName(phi), 'board'), live(() => V(X - 4, -2.3, 0), () => `φ = ${phi.toFixed(0)}°`));
    ups.push(s => {
      phi = M.phiAt(t(s, 'newman'));
      const r = phi * Math.PI / 180;
      P[2].copy(P[0]).add(sub(true, front[0], true)); P[3].copy(P[0]).add(sub(true, front[1])); P[4].copy(P[0]).add(sub(true, front[2]));
      P[5].copy(P[1]).add(sub(false, front[0] + r, true)); P[6].copy(P[1]).add(sub(false, front[1] + r)); P[7].copy(P[1]).add(sub(false, front[2] + r));
      m.pose(P);
      putAt(G, pt, phi, M.butaneE(phi), 0.1);
    });
  }

  // ---------- 3.3 ring strain: three- to six-membered rings ----------
  {
    const X = ST.rings;
    const shown = M.RINGS.map((r, n) => {
      const g = asm(r.key, root, { title: r.name[0].toUpperCase() + r.name.slice(1), sub: `${r.n} carbonos; un anillo plano tendría ángulos de ${M.planarAngle(r.n)}°` });
      const piv = new THREE.Group(); piv.position.set(X - 6 + n * 4, 2.2, 0); g.add(piv);
      const m = mol(piv, r.key, { unit: 1.1, scale: 0.65, name: nm }); m.group.position.sub(heavyC(m, r.key));
      return piv;
    });
    const G = graphBoard(root, { at: [X - 7.6, -4, 0], x: [0, 4], y: [0, 120], unit: [4, 0.03], grid: [0, 20], ticks: [1, 20] });
    const bg = asm('strain', root, { title: "Tensión de anillo", sub: "kJ/mol, respecto de una cadena sin tensión" });
    const bs = bars(G, bg, 4, { pal: 'blue', name: "Energía de tensión" }); bs.set(M.RINGS.map((r, n) => [n + 0.25, n + 0.75, M.strainKJ(r)]));
    const hb = bars(G, bg, 1, { pal: 'red', name: "Este anillo", depth: 0.16 });
    labels.push(...G.tickLabels({ xName: '', yName: "tensión (kJ/mol)", xTicks: false }),
      ...M.RINGS.map((r, n) => mark(`${Math.round(M.strainKJ(r))}`, () => G.P(n + 0.5, M.strainKJ(r)).add(V(0, 0.3, 0.2)), 'tick')),
      ...M.RINGS.map((r, n) => mark(`C${r.n}`, () => V(X - 6 + n * 4, 4.2, 0), 'board')));
    ups.push(s => {
      const c = t(s, 'rings'), { i, j, u } = M.ringAt(c), k = u < 0.5 ? i : j;
      hb.set([[k + 0.2, k + 0.8, M.strainKJ(M.RINGS[k])]]);
      shown.forEach((p, n) => { p.rotation.x = n === k ? 0.5 * Math.sin(c * 0.9) : 0; p.rotation.y = n === k ? c * 0.6 : 0.3; });
    });
  }

  // ---------- 3.4 the chair: axial bonds (red) and equatorial (blue), and the flip that swaps them ----------
  {
    const X = ST.chair, k = 'c6', src = MOLS[k], ring = [0, 1, 2, 3, 4, 5], U = 1.6;
    const { pose, axial } = chairFlip(src, ring);
    const pals = {}; src.atoms.forEach((a, i) => { if (a[0] === 'H') pals[i] = axial.has(i) ? 'red' : 'blue'; });
    const g = asm('ring', root, { title: "Ciclohexano en silla", sub: "cada C–C escalonado, cada ángulo cerca de 109.5°" });
    const m = mol(g, k, { at: [X, 0, 0], unit: U, scale: 0.7, pals, name: (i, el) => el === 'H' ? (axial.has(i) ? "Hidrógeno axial (comienza axial)" : "Hidrógeno ecuatorial (comienza ecuatorial)") : nm(i, el) });
    const ag = asm('axial', root, { title: "Hidrógenos axiales", sub: "rectos hacia arriba o hacia abajo, paralelos al eje del anillo" });
    const eg = asm('equatorial', root, { title: "Hidrógenos ecuatoriales", sub: "hacia afuera, alrededor del ecuador del anillo" });
    // the balls belong to the molecule; these clouds mark the two sets so they can be lit and opened
    const ax = [...axial].map(i => ({ q: cloud(ag, { pal: 'red', opacity: 0.15, r: 0.38, name: "Posición axial" }), i }));
    const eq = src.atoms.map((a, i) => a[0] === 'H' && !axial.has(i) ? i : -1).filter(i => i >= 0).map(i => ({ q: cloud(eg, { pal: 'blue', opacity: 0.15, r: 0.38, name: "Posición ecuatorial" }), i }));
    const A = m.P.map(p => p.clone()), Bp = pose.map(p => p.clone().multiplyScalar(U)), cur = A.map(p => p.clone());
    let u = 0;
    labels.push(live(() => V(X, 3.2, 0), () => u < 0.05 ? "silla: enlaces rojos axiales" : u > 0.95 ? "volteada: los enlaces rojos ahora son ecuatoriales" : "volteo del anillo", 'board'));
    ups.push(s => {
      u = M.flipU(t(s, 'chair'));
      cur.forEach((p, i) => p.lerpVectors(A[i], Bp[i], u)); m.pose(cur);
      for (const o of [...ax, ...eq]) o.q.position.copy(m.at(o.i));
    });
  }

  // ---------- 3.5 methylcyclohexane: equatorial methyl, flipped to axial and its 1,3-diaxial neighbors ----------
  {
    const X = ST.methyl, k = 'mecyhex', src = MOLS[k], ring = [1, 2, 3, 4, 5, 6], U = 1.6;
    const { pose, axial } = chairFlip(src, ring);
    const g = asm('mecy', root, { title: "Metilciclohexano", sub: "el anillo se voltea; el metilo cambia entre ecuatorial y axial" });
    const m = mol(g, k, { at: [X, 0, 0], unit: U, scale: 0.7, pals: { 0: 'red' }, name: (i, el) => i === 0 ? "Carbono del metilo" : nm(i, el) });
    m.group.position.sub(heavyC(m, k));
    // in the flipped chair the methyl is axial: the axial H's on C3 and C5, same side, are the ones it bumps
    const flipped = chairFlip({ atoms: pose.map((p, i) => [src.atoms[i][0], p.x, p.y, p.z]), bonds: src.bonds }, ring).axial;
    const nb = i => src.bonds.filter(([p, q]) => p === i || q === i).map(([p, q]) => p === i ? q : p);
    const c3c5 = [3, 5].map(r => nb(r).find(h => flipped.has(h)));
    const dg = asm('diaxial', root, { title: "interacciones 1,3-diaxiales", sub: "el metilo axial estorba a los H axiales que están a dos carbonos de distancia" });
    const bumps = c3c5.map(i => ({ q: cloud(dg, { pal: 'red', opacity: 0.25, r: 0.5, name: "H 1,3-diaxial" }), i }));
    void axial;
    const A = m.P.map(p => p.clone()), Bp = pose.map(p => p.clone().multiplyScalar(U)), cur = A.map(p => p.clone());
    let u = 0;
    const sh = M.share(M.AVAL.Me);
    labels.push(live(() => V(X, 3.4, 0), () => u < 0.5 ? `metilo ecuatorial: ${(100 * sh.eq).toFixed(0)}%` : `metilo axial: ${(100 * (1 - sh.eq)).toFixed(0)}%`, 'board'));
    ups.push(s => {
      u = M.flipU(t(s, 'methyl'));
      cur.forEach((p, i) => p.lerpVectors(A[i], Bp[i], u)); m.pose(cur);
      for (const o of bumps) { o.q.position.copy(m.at(o.i)); o.q.scale.setScalar(Math.max(u, 0.001)); o.q.visible = u > 0.02; }
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
