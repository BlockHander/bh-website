// The figure: one scene per idea, spread along +x. Molecules are the organic kit's posable models. Colour code: red
// for what the page is about (the stereocenter, the priority sweep, the plane of polarized light, the mirror plane in
// meso), blue for a second actor (the mirror image, the lowest priority pointing away, the second stereoisomer).
import * as THREE from 'three';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { mol, curly, cloud, MOLS, V } from '../org.js';
import * as M from './model.js';

export const ST = { mirror: 0, cip: 26, polar: 52, tart: 82, ez: 110 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "Hidrógeno", C: "Carbono", O: "Oxígeno", F: "Flúor", Cl: "Cloro", Br: "Bromo", bond: "Enlace" })[el] ?? el;
const heavyC = (src, ids) => ids.reduce((p, i) => p.add(V(...src.atoms[i].slice(1))), V()).multiplyScalar(1 / ids.length);
const sheet = (parent, w, h, name) => { const m = part(parent, box(w, h, 0.03, 0.01), { pal: 'red', tone: 'faint', name, mat: (() => { const x = shadeMat('red', { opacity: 0.12 }).clone(); x.depthWrite = false; return x; })() }); m.userData.noEdge = true; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  let S = { c: 0 };

  // ---------- 4.1 CHFClBr and its mirror image ----------
  {
    const X = ST.mirror, src = MOLS.chfclbr, U = 1.6;
    // centered on the carbon; the image is the same atoms reflected through x = 0
    const at = src.atoms.map(([el, x, y, z]) => [el, x - src.atoms[1][1], y - src.atoms[1][2], z - src.atoms[1][3]]);
    const img = at.map(([el, x, y, z]) => [el, -x, y, z]);
    const lg = asm('left', root, { title: "Un enantiómero", sub: "C con cuatro grupos distintos: H, F, Cl, Br" });
    const rg = asm('right', root, { title: "Su imagen especular", sub: "gírala como quieras: nunca coincide" });
    const L = mol(lg, { atoms: at, bonds: src.bonds }, { at: [X - 3.2, 0, 0], unit: U, scale: 0.75, name: nm, pals: { 1: 'red' } });
    const piv = new THREE.Group(); piv.position.set(X + 3.2, 0, 0); rg.add(piv);
    const R = mol(piv, { atoms: img, bonds: src.bonds }, { unit: U, scale: 0.75, name: nm, pals: { 1: 'red' } });
    const mg = asm('plane', root, { title: "El espejo", sub: "cada lado es el reflejo del otro" });
    sheet(mg, 0.1, 5, "Plano de simetría").position.set(X, 0, 0);
    void L; void R;
    labels.push(mark('mirror', () => V(X, 2.9, 0), 'board'), live(() => V(X + 3.2, -2.6, 0), () => "girada: sigue sin ser la izquierda"));
    ups.push(s => { S = s; piv.rotation.y = M.mirrorTurn(t(s, 'mirror')); });
  }

  // ---------- 4.2 R or S: lowest priority away, then 1 → 2 → 3 ----------
  {
    const X = ST.cip, src = MOLS.sbutanol, U = 1.7, C = M.CIP.center;
    // turn the molecule so that the C–H points straight away from the viewer (−z)
    const P = src.atoms.map(([, x, y, z]) => V(x, y, z).sub(V(...src.atoms[C].slice(1))));
    const q = new THREE.Quaternion().setFromUnitVectors(P[M.CIP.order[3]].clone().normalize(), V(0, 0, -1));
    const atoms = src.atoms.map(([el], i) => [el, ...P[i].clone().applyQuaternion(q).toArray()]);
    const g = asm('butanol', root, { title: "(S)-Butan-2-ol", sub: "el estereocentro lleva OH, etilo, metilo y H" });
    const piv = new THREE.Group(); piv.position.set(X, 0, 0); g.add(piv);
    const m = mol(piv, { atoms, bonds: src.bonds }, { unit: U, scale: 0.7, name: nm, pals: { [C]: 'red', [M.CIP.order[3]]: 'blue' } });
    const ag = asm('sweep', root, { title: "El recorrido, 1 → 2 → 3", sub: "en sentido antihorario con el H hacia atrás: S" });
    const arcs = [0, 1, 2].map(() => curly(ag, { r: 0.05 }));
    const hg = asm('away', root, { title: "Prioridad más baja, H", sub: "apuntando lejos del observador" });
    const hc = cloud(hg, { pal: 'blue', opacity: 0.22, r: 0.45, name: "Prioridad más baja" }); hc.position.copy(m.at(M.CIP.order[3]));
    labels.push(...M.CIP.order.map((i, k) => mark(`<b>${k + 1}</b>`, () => m.at(i).add(V(0.35, 0.45, 0.3)), 'board')),
      ...M.CIP.order.slice(0, 3).map((i, k) => mark(M.CIP.names[k], () => m.at(i).multiplyScalar(1).sub(V(X, 0, 0)).multiplyScalar(1.45).add(V(X, 0, 0)))),
      live(() => V(X, -3.0, 0), () => M.cipU(t(S, 'cip')) > 0.8 ? "en sentido antihorario: <b>S</b>" : "sigue 1 → 2 → 3"));
    const a = V(), b = V();
    ups.push(s => {
      const u = M.cipU(t(s, 'cip'));
      arcs.forEach((ar, k) => {
        const w = Math.min(Math.max(u * 3.6 - k, 0), 1);
        m.at(M.CIP.order[k], a).lerp(V(X, 0, a.z), 0.25); m.at(M.CIP.order[(k + 1) % 3], b).lerp(V(X, 0, b.z), 0.25);
        ar.set(a, b, k === 2 ? 0.9 : 0.6, w);
      });
    });
  }

  // ---------- 4.3 a polarimeter: the plane of light turns in a chiral sample ----------
  {
    const X = ST.polar, L0 = X - 7, L1 = X - 2.5, L2 = X + 2.5, L3 = X + 7;
    const tg = asm('tube', root, { title: "El tubo de la muestra", sub: "1 dm de butan-2-ol líquido" });
    const tube = part(tg, cyl(1.1, L2 - L1, 40), { pal: 'base', tone: 'lo', name: "Tubo de la muestra", rot: [0, 0, Math.PI / 2], pos: [X, 0, 0] });
    tube.material = (() => { const x = shadeMat('base', { opacity: 0.35 }).clone(); x.depthWrite = false; return x; })();
    const mg = asm('mols', root, { title: "Las moléculas que contiene", sub: "S, R o una mezcla" });
    let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const src = MOLS.sbutanol, mir = { atoms: src.atoms.map(([el, x, y, z]) => [el, -x, y, z]), bonds: src.bonds };
    const crowd = Array.from({ length: 8 }, (_, k) => { const p = new THREE.Group(); p.position.set(L1 + 0.6 + k * 0.55, (rand() - 0.5) * 1.1, (rand() - 0.5) * 1.1); p.rotation.set(rand() * 6, rand() * 6, 0); mg.add(p);
      const s = mol(p, src, { unit: 0.18, scale: 0.6, name: "Molécula S", noH: true }), r = mol(p, mir, { unit: 0.18, scale: 0.6, name: "Molécula R", noH: true, pals: { 1: 'blue' } }); return { s, r }; });
    const lg = asm('light', root, { title: "Luz polarizada en un plano", sub: "su plano girado por la muestra" });
    const planes = Array.from({ length: 9 }, () => { const p = sheet(lg, 0.04, 1.6, "Plano de polarización"); p.material = p.material.clone(); p.material.uniforms.uOpacity.value = 0.45; return p; });
    labels.push(mark('polarizer', () => V(L0, 1.6, 0), 'tick'), mark('analyzer', () => V(L3, 1.6, 0), 'tick'),
      live(() => V(X, 2.4, 0), () => M.sampleNow(t(S, 'polar')).name, 'board'),
      live(() => V(L3, -1.6, 0), () => { const a = M.observed(M.sampleNow(t(S, 'polar')).ee); return `α = ${a < -0.01 ? '−' : a > 0.01 ? '+' : ''}${Math.abs(a).toFixed(1)}°`; }));
    ups.push(s => {
      const c = t(s, 'polar'), { i, j, u } = M.polAt(c), ee = M.SAMPLES[i].ee * (1 - u) + M.SAMPLES[j].ee * u, alpha = M.observed(ee) * Math.PI / 180 * 4;   // drawn 4× so it can be seen
      const fS = (1 + ee) / 2;
      crowd.forEach((o, k) => { const isS = (k + 0.5) / crowd.length < fS; o.s.group.visible = isS; o.r.group.visible = !isS; });
      planes.forEach((p, k) => {
        const x = L0 + ((k / planes.length + c * M.POL.speed / (L3 - L0)) % 1) * (L3 - L0);
        p.position.set(x, 0, 0);
        p.rotation.x = x < L1 ? 0 : x > L2 ? alpha : alpha * (x - L1) / (L2 - L1);
      });
    });
  }

  // ---------- 4.4 tartaric acid: an enantiomer pair and the meso form ----------
  {
    const X = ST.tart;
    M.TART.forEach((T, n) => {
      const g = asm(T.key, root, { title: T.name, sub: T.note });
      const src = MOLS[T.key], P = src.atoms.map(([, x, y, z]) => V(x, y, z)).map(p => p.sub(heavyC(src, [3, 5])));
      // meso drawn eclipsed: the C3 half is the mirror image of the C2 half through the plane bisecting C2–C3
      // (in geom's staggered conformer it has a center of symmetry instead)
      if (!T.active) { const d = V().subVectors(P[5], P[3]).normalize(); for (const [a, b] of [[3, 5], [4, 6], [1, 7], [0, 8], [2, 9], [11, 13], [12, 14], [10, 15]]) P[b].copy(P[a]).addScaledVector(d, -2 * P[a].dot(d)); }
      const piv = new THREE.Group(); piv.position.set(X - 6 + n * 6, 0, 0); g.add(piv);
      const m = mol(piv, { atoms: src.atoms.map(([el], i) => [el, ...P[i].toArray()]), bonds: src.bonds }, { unit: 1.05, scale: 0.65, name: nm, pals: { 3: 'red', 5: 'red' } });
      labels.push(mark(T.cip, () => V(X - 6 + n * 6, 3.0, 0), 'board'), mark(T.active ? 'chiral' : "aquiral (meso)", () => V(X - 6 + n * 6, -3.0, 0)));
      if (!T.active) {
        const pg = asm('mesoplane', piv, { title: "El plano de simetría interno", sub: "una mitad se refleja sobre la otra" });
        const p = sheet(pg, 3.4, 3.4, "Plano de simetría interno");
        // the plane bisects C2–C3, its normal along that bond
        const d = V().subVectors(m.P[5], m.P[3]).normalize(); p.quaternion.setFromUnitVectors(V(0, 0, 1), d); p.position.lerpVectors(m.P[3], m.P[5], 0.5);
      }
      ups.push(s => { piv.rotation.y = 0.35 * Math.sin(t(s, 'tart') * 0.5 + n); });
      void m;
    });
  }

  // ---------- 4.5 cis and trans but-2-ene ----------
  {
    const X = ST.ez;
    const shown = M.BUTENE.map((b, n) => {
      const g = asm(b.key, root, { title: b.name, sub: b.ez === 'Z' ? "metilos del mismo lado: Z" : "metilos en lados opuestos: E" });
      const piv = new THREE.Group(); piv.position.set(X + (n ? 3.6 : -3.6), 0, 0); g.add(piv);
      const m = mol(piv, b.key, { unit: 1.4, scale: 0.7, name: nm, pals: { 0: 'red', 3: 'red' } });
      m.group.position.sub(heavyC(MOLS[b.key], [0, 1, 2, 3]).multiplyScalar(1.4));
      labels.push(mark(`(${b.ez})`, () => V(X + (n ? 3.6 : -3.6), 2.6, 0), 'board'), mark(b.name, () => V(X + (n ? 3.6 : -3.6), -2.6, 0)));
      return piv;
    });
    ups.push(s => { const c = t(s, 'ez'); shown.forEach((p, n) => { p.rotation.x = 0.4 * Math.sin(c * 0.6 + n * 1.3); }); });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
