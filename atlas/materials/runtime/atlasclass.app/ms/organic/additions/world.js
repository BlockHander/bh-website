// The figure: one scene per idea, spread along +x. Additions are org.js mechanisms (one set of atoms posed in its
// states, bonds thinning as they break and thickening as they form); stabilities are bars on graph paper.
// Colour code: red for what adds or is lit (the electrophile, the new OH, the lit bar), blue for a second actor (the
// bromide, the other path, the metal's hydrogens).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, bars, V } from '../kit.js';
import { part } from '../engine/parts.js';
import { mol, mech, curly, pOrbital, energyPath, frame, tet, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { heat: 0, hbr: 28, hyd: 56, br2: 84, h2: 110, alkyne: 136 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "Hidrogen", C: "Karbon", O: "Oksigen", Br: "Bromin", bond: "Ikatan" })[el] ?? el;
const fade = (u, a, b) => 1 - M.smooth((u - a) / (b - a));
const heavyC = (src, ids) => ids.reduce((p, i) => p.add(V(...src.atoms[i].slice(1))), V()).multiplyScalar(1 / ids.length);
const heavy = src => src.atoms.map((a, i) => a[0] === 'H' ? -1 : i).filter(i => i >= 0);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  let S = { c: 0 };

  // ---------- 6.1 heats of hydrogenation: more alkyl groups on the C=C, less heat ----------
  {
    const X = ST.heat;
    const G = graphBoard(root, { at: [X - 5.2, -5.2, 0], x: [0, 7], y: [0, 140], unit: [1.5, 0.03], grid: [0, 20], ticks: [1, 20] });
    const bg = asm('bars', root, { title: "Haba penghidrogenan", sub: "kJ/mol dibebaskan apabila H₂ menambah; haba kurang, alkena lebih stabil" });
    bars(G, bg, M.HYDRO.length, { pal: 'blue', name: "Haba penghidrogenan" }).set(M.HYDRO.map((h, k) => [k + 0.2, k + 0.8, h.dH]));
    const hg = asm('this', root, { title: "Alkena ini", sub: "haba penghidrogenannya" });
    const hb = bars(G, hg, 1, { pal: 'red', name: "Alkena ini", depth: 0.16 });
    const shown = M.HYDRO.map((h, k) => {
      const g = asm(h.key, root, { title: h.name, sub: `kumpulan alkil pada C=C: ${h.subs}; ${h.dH} kJ/mol` });
      const piv = new THREE.Group(); piv.position.set(X, 2.6, 0); g.add(piv);
      const src = MOLS[h.key], dbl = src.bonds.find(b => b[2] === 2);
      const m = mol(piv, h.key, { unit: 1.1, scale: 0.7, name: nm, pals: { [dbl[0]]: 'red', [dbl[1]]: 'red' } });
      m.group.position.copy(heavyC(src, heavy(src))).multiplyScalar(-1.1);
      return piv;
    });
    let k = 0;
    labels.push(...G.tickLabels({ xName: '', yName: "Δ<i>H</i> (kJ/mol)", xTicks: false }),
      ...M.HYDRO.map((h, n) => mark(`${h.dH}`, () => G.P(n + 0.5, h.dH).add(V(0, 0.3, 0.2)), 'tick')),
      ...M.HYDRO.map((h, n) => mark(`${h.subs}`, () => G.P(n + 0.5, 0).add(V(0, -0.35, 0.1)), 'tick')),
      mark("kumpulan alkil pada C=C", () => G.P(3.5, 0).add(V(0, -0.85, 0.1)), 'tick'),
      live(() => V(X, 5.0, 0), () => M.HYDRO[k].name, 'board'));
    ups.push(s => {
      const c = t(s, 'heat'), { i, j, u } = M.heatAt(c); k = u < 0.5 ? i : j;
      hb.set([[k + 0.15, k + 0.85, M.HYDRO[k].dH]]);
      shown.forEach((p, n) => { p.visible = n === k; p.rotation.y = 0.5 * Math.sin(c * 0.6); p.rotation.x = 0.35; });
    });
  }

  // ---------- 6.2 HBr adds to propene through the secondary carbocation ----------
  {
    const X = ST.hbr, U = 1.1;
    // propene flat in the xz plane, π above and below; HBr comes down from +y over C1 (the CH₂ end)
    const P0 = frame('propene', [0, 1, 2], [-0.67, 0, 0], [1, 0, 0], [0, 0, 1]);
    const C0 = P0[0], C1 = P0[1];
    const reac = [...P0, C0.clone().add(V(0, 2.3, 0)), C0.clone().add(V(0, 3.7, 0))];
    const cat = reac.map(p => p.clone());
    cat[3].y -= 0.4; cat[4].y -= 0.4; cat[3].x -= 0.1; cat[4].x -= 0.1;   // the CH₂ turns into a tetrahedral CH₃
    cat[0] = C0.clone().add(V(-0.1, -0.05, 0)); cat[9] = cat[0].clone().add(V(0.15, 1.08, 0)); cat[10] = C1.clone().add(V(0.3, 3.4, 0));
    const prod = cat.map(p => p.clone());
    for (const i of [0, 2, 5]) prod[i].y -= 0.35;
    for (const i of [3, 4, 6, 7, 8]) prod[i].y -= 0.35;
    prod[10] = C1.clone().add(V(0, 1.95, 0)); prod[1] = C1.clone();
    const g = asm('hbr', root, { title: "Propena dan HBr", sub: "H pergi ke hujung CH₂, yang sudah mempunyai lebih banyak H" });
    const piv = new THREE.Group(); piv.position.set(X - 0.6, 0.6, 0); g.add(piv);
    const m = mech(piv, { els: ['C', 'C', 'C', 'H', 'H', 'H', 'H', 'H', 'H', 'H', "Br"], poses: [reac, cat, prod],
      bonds: [[0, 1, [2, 1, 1]], [1, 2, [1, 1, 1]], [0, 3, [1, 1, 1]], [0, 4, [1, 1, 1]], [1, 5, [1, 1, 1]], [2, 6, [1, 1, 1]], [2, 7, [1, 1, 1]], [2, 8, [1, 1, 1]],
        [9, 10, [1, 0, 0]], [0, 9, [0, 1, 1]], [1, 10, [0, 0, 1]]] },
      { unit: U, scale: 0.7, name: nm, pals: { 9: 'red', 10: 'blue', 1: 'red' } });
    const cg = asm('cation', root, { title: "Karbokation sekunder", sub: "+ pada karbon tengah, yang mempunyai dua kumpulan alkil" });
    const p = pOrbital(cg, V(X - 0.6, 0.6, 0).addScaledVector(C1, U), V(0, 1, 0), { pal: 'red', opacity: 0.25, len: 0.7 });
    const ag = asm('arrows', root, { title: "Anak panah melengkung", sub: "pasangan π mengambil H; kemudian Br⁻ berikat dengan kation" });
    const a1 = curly(ag), a2 = curly(ag, { pal: 'blue' });
    const G = graphBoard(root, { at: [X - 2.2, -6.0, 0], x: [0, 2], y: [0, 5.5], unit: [2.2, 0.45], grid: [0, 1], ticks: [1, 100] });
    const eg = asm('paths', root, { title: "Dua laluan yang mungkin", sub: "melalui kation sekunder (dakwat) atau kation primer (biru), lebih tinggi" });
    const E2 = energyPath(M.PATH2), E1 = energyPath(M.PATH1);
    curve(G, eg, E2, 0, 2, { r: 0.04 }); curve(G, eg, E1, 0, 2, { r: 0.03, pal: 'blue', tone: 'mid', name: "Laluan kation primer" });
    const pt = dot(eg, { r: 0.15, pal: 'red', name: "Kedudukan tindak balas" });
    let u = 0;
    labels.push(live(() => V(X, 4.6, 0), () => M.HBR.states[Math.round(u)], 'board'),
      live(() => m.at(1).add(V(0.35, 0.5, 0.4)), () => u > 0.5 && u < 1.5 ? '+' : ''),
      live(() => m.at(10).add(V(0.4, 0.4, 0.3)), () => u > 0.5 && u < 1.5 ? '−' : ''),
      mark("kation 2°", () => G.P(1, M.PATH2[2][1]).add(V(0, -0.4, 0.1)), 'tick'), mark("kation 1°", () => G.P(1, M.PATH1[2][1]).add(V(0, 0.4, 0.1)), 'tick'),
      ...G.tickLabels({ xName: "kemajuan tindak balas", yName: "<i>G</i>", xTicks: false }));
    const A = V(), B = V();
    ups.push(s => {
      S = s; u = M.hbrAt(t(s, 'hbr')).u; m.set(u); putAt(G, pt, u, E2(u), 0.1);
      p.visible = u > 0.6 && u < 1.6; p.scale.setScalar(Math.max(0.01, Math.min((u - 0.6) / 0.3, 1, (1.6 - u) / 0.3)));
      a1.set(m.at(0, A).lerp(m.at(1, B), 0.5).add(V(0, 0.3, 0)), m.at(9, B).add(V(0, -0.2, 0)), 0.3, fade(u, 0.05, 0.3));
      a2.set(m.at(10, A).add(V(-0.3, -0.2, 0)), m.at(1, B).add(V(0, 0.35, 0)), -0.3, u > 0.95 && u < 1.2 ? 1 : 0);
    });
  }

  // ---------- 6.3 three ways to add water: where the OH ends up ----------
  {
    const X = ST.hyd, U = 1.05;
    const make = (key, x, y, pals, gkey, title, sub) => {
      const src = MOLS[key], g = asm(gkey, root, { title, sub });
      const piv = new THREE.Group(); piv.position.set(x, y, 0); g.add(piv);
      const m = mol(piv, key, { unit: U, scale: 0.7, name: nm, pals }); m.group.position.copy(heavyC(src, heavy(src))).multiplyScalar(-U);
      return piv;
    };
    const top = make('propene', X, 2.8, { 0: 'blue', 1: 'blue' }, 'alkene', "Propena", "air boleh menambah merentasi C=C-nya dengan dua cara");
    const mk = make('isopropanol', X - 4.2, -2.4, { 3: 'red' }, 'markov', 'Propan-2-ol', "OH pada karbon tengah: Markovnikov");
    const an = make('propanol', X + 4.2, -2.4, { 3: 'red' }, 'boron', 'Propan-1-ol', "OH pada karbon hujung: bukan Markovnikov, daripada hidroborasi");
    const ag = asm('routes', root, { title: "Tiga laluan", sub: "dua menghasilkan propan-2-ol, satu menghasilkan propan-1-ol" });
    const arr = [curly(ag, { r: 0.05, name: "Laluan" }), curly(ag, { r: 0.05, pal: 'blue', name: "Laluan" })];
    let k = 0;
    labels.push(mark("Markovnikov", () => V(X - 4.2, -4.6, 0)), mark('non-Markovnikov', () => V(X + 4.2, -4.6, 0)),
      live(() => V(X, 5.2, 0), () => M.HYDRATION[k].name, 'board'), live(() => V(X, 0.4, 0), () => M.HYDRATION[k].reagent));
    ups.push(s => {
      const c = t(s, 'hyd'), { i, j, u } = M.hydAt(c); k = u < 0.5 ? i : j;
      const toB = M.HYDRATION[k].product === 'propanol';
      arr[0].set(V(X - 1.2, 1.4, 0), V(X - 3.6, -0.8, 0), 0.4, toB ? 0 : 1);
      arr[1].set(V(X + 1.2, 1.4, 0), V(X + 3.6, -0.8, 0), -0.4, toB ? 1 : 0);
      for (const [p, on] of [[top, true], [mk, !toB], [an, toB]]) p.rotation.y = on ? 0.5 * Math.sin(c * 0.7) : 0;
    });
  }

  // ---------- 6.4 Br₂: a bromonium ion, then bromide from the back (anti addition) ----------
  {
    const X = ST.br2, U = 1.15;
    // 0 C1, 1 C2, 2–3 H on C1, 4–5 H on C2, 6 Br (adds first, from above), 7 Br (becomes Br⁻, adds from below)
    const flatH = (cx, sx) => [V(cx + 0.54 * sx, 0, 0.93), V(cx + 0.54 * sx, 0, -0.93)];
    const reac = [V(-0.665, 0, 0), V(0.665, 0, 0), ...flatH(-0.665, -1), ...flatH(0.665, 1), V(0, 2.9, 0), V(0, 5.2, 0)];
    const ium = [V(-0.74, 0, 0), V(0.74, 0, 0), ...flatH(-0.74, -1).map(p => p.add(V(-0.05, -0.3, 0))), ...flatH(0.74, 1).map(p => p.add(V(0.05, -0.3, 0))), V(0, 1.86, 0), V(1.6, 4.4, 0)];
    const round = ium.map(p => p.clone()); round[7] = V(3.0, -2.8, 0);
    const C1 = V(-0.77, 0, 0), C2 = V(0.77, 0, 0);
    const t1 = tet(C1, V(-1, 0, 0), V(0, 1, 0)), t2 = tet(C2, V(1, 0, 0), V(0, -1, 0));
    const byZ = (a, b) => a.z > b.z ? [a, b] : [b, a];
    const prod = [C1, C2, ...byZ(t1[1], t1[2]), ...byZ(t2[1], t2[2]), C1.clone().addScaledVector(t1[0].clone().sub(C1).normalize(), 1.95), C2.clone().addScaledVector(t2[0].clone().sub(C2).normalize(), 1.95)];
    const g = asm('ethylene', root, { title: "Etilena dan bromin", sub: "elektron π menyerang Br₂ seolah-olah ia Br⁺" });
    const piv = new THREE.Group(); piv.position.set(X, 0.2, 0); g.add(piv);
    const m = mech(piv, { els: ['C', 'C', 'H', 'H', 'H', 'H', "Br", "Br"], poses: [reac, ium, round, prod],
      bonds: [[0, 1, [2, 1, 1, 1]], [0, 2, [1, 1, 1, 1]], [0, 3, [1, 1, 1, 1]], [1, 4, [1, 1, 1, 1]], [1, 5, [1, 1, 1, 1]],
        [6, 7, [1, 0, 0, 0]], [0, 6, [0, 1, 1, 1]], [1, 6, [0, 1, 1, 0]], [1, 7, [0, 0, 0, 1]]] },
      { unit: U, scale: 0.7, name: nm, pals: { 6: 'red', 7: 'blue' } });
    const ig = asm('attack', root, { title: "Bromida menyerang dari bawah", sub: "Br penjambat menghalang muka atas" });
    const ring = curly(ig, { pal: 'blue', r: 0.04, name: "Anak panah melengkung bromida" });
    let u = 0;
    labels.push(live(() => V(X, 4.8, 0), () => M.BR2.states[Math.round(u)], 'board'),
      live(() => m.at(6).add(V(0.4, 0.4, 0.3)), () => u > 0.5 && u < 2.6 ? '+' : ''),
      live(() => m.at(7).add(V(0.4, 0.4, 0.3)), () => u > 0.5 && u < 2.6 ? '−' : ''),
      live(() => V(X, -3.6, 0), () => u > 2.5 ? "dua Br pada muka bertentangan: anti" : ''));
    const A = V(), B = V();
    ups.push(s => {
      u = M.br2At(t(s, 'br2')).u; m.set(u);
      ring.set(m.at(7, A).add(V(-0.3, -0.2, 0)), m.at(1, B).add(V(0.2, -0.4, 0)), 0.5, u > 1.85 && u < 2.15 ? 1 : 0);
    });
  }

  // ---------- 6.5 catalytic hydrogenation: both H's come from the metal, on one face (syn) ----------
  {
    const X = ST.h2, U = 1.15;
    const mg = asm('metal', root, { title: "Permukaan logam", sub: "Pd, Pt atau Ni: ia memecahkan H₂ kepada atom H yang dipegang pada permukaannya" });
    const ball = new THREE.SphereGeometry(0.42, 24, 16);
    for (let a = -3; a <= 3; a++) for (let b = -2; b <= 2; b++) part(mg, ball, { pal: 'base', tone: 'lo', name: "Atom logam", pos: [X + a * 0.95 + (b % 2 ? 0.475 : 0), -1.62, b * 0.85] });
    const flatH = (cx, sx, y) => [V(cx + 0.54 * sx, y, 0.93), V(cx + 0.54 * sx, y, -0.93)];
    const lay = y => [V(-0.665, y, 0), V(0.665, y, 0), ...flatH(-0.665, -1, y), ...flatH(0.665, 1, y), V(-0.77, -0.85, 0), V(0.77, -0.85, 0)];
    const s0 = lay(1.8), s1 = lay(0.55);
    const C1 = V(-0.77, 0.5, 0), C2 = V(0.77, 0.5, 0), t1 = tet(C1, V(-1, 0, 0), V(0, -1, 0)), t2 = tet(C2, V(1, 0, 0), V(0, -1, 0));
    const byZ = (a, b) => a.z > b.z ? [a, b] : [b, a];
    const s2 = [C1, C2, ...byZ(t1[1], t1[2]), ...byZ(t2[1], t2[2]), t1[0], t2[0]];
    const s3 = s2.map(p => p.clone().add(V(0, 2.4, 0)));
    const g = asm('ethane', root, { title: "Etilena, kemudian etana", sub: "ia terbaring rata pada logam; dua H menambah dari bawah" });
    const piv = new THREE.Group(); piv.position.set(X, 0, 0); g.add(piv);
    const m = mech(piv, { els: ['C', 'C', 'H', 'H', 'H', 'H', 'H', 'H'], poses: [s0, s1, s2, s3],
      bonds: [[0, 1, [2, 1.6, 1, 1]], [0, 2, [1, 1, 1, 1]], [0, 3, [1, 1, 1, 1]], [1, 4, [1, 1, 1, 1]], [1, 5, [1, 1, 1, 1]], [0, 6, [0, 0, 1, 1]], [1, 7, [0, 0, 1, 1]]] },
      { unit: U, scale: 0.7, name: nm, pals: { 6: 'red', 7: 'red' } });
    let u = 0;
    labels.push(live(() => V(X, 4.0, 0), () => M.H2.states[Math.round(u)], 'board'), mark("logam (Pd, Pt atau Ni)", () => V(X - 3.6, -2.4, 2.2), 'tick'));
    ups.push(s => { u = M.h2At(t(s, 'h2')).u; m.set(u); });
  }

  // ---------- 6.6 alkynes: reduced to cis or trans alkenes ----------
  {
    const X = ST.alkyne;
    const make = (key, x, y, gkey, title, sub, pals) => {
      const src = MOLS[key], g = asm(gkey, root, { title, sub });
      const piv = new THREE.Group(); piv.position.set(x, y, 0); g.add(piv);
      const m = mol(piv, key, { unit: 1.15, scale: 0.7, name: nm, pals }); m.group.position.copy(heavyC(src, heavy(src))).multiplyScalar(-1.15);
      return piv;
    };
    const yne = make('butyne', X, 2.6, 'yne', 'But-2-yne', "satu C≡C: satu ikatan σ dan dua ikatan π, lurus", { 1: 'red', 2: 'red' });
    const cis = make('cisbutene', X - 4.4, -2.4, 'lindlar', 'cis-But-2-ene', "H₂ pada mangkin Lindlar: satu ikatan π diturunkan, sin", { 1: 'blue', 2: 'blue' });
    const tr = make('transbutene', X + 4.4, -2.4, 'dissolving', 'trans-But-2-ene', "Na dalam NH₃ cecair: elektron dan proton satu demi satu, anti", { 1: 'blue', 2: 'blue' });
    const ag = asm('reduce', root, { title: "Dua penurunan", sub: "alkuna yang sama, alkena yang bertentangan" });
    const arr = [curly(ag, { r: 0.05, name: "Penurunan" }), curly(ag, { r: 0.05, name: "Penurunan" })];
    labels.push(mark("H<sub>2</sub>, mangkin Lindlar", () => V(X - 3.6, 0.9, 0)), mark("Na, NH<sub>3</sub>(<i>l</i>)", () => V(X + 3.6, 0.9, 0)),
      mark("cis (<i>Z</i>)", () => V(X - 4.4, -4.6, 0), 'board'), mark("trans (<i>E</i>)", () => V(X + 4.4, -4.6, 0), 'board'));
    ups.push(s => {
      const c = t(s, 'alkyne'), { i, j, u } = M.alkAt(c), k = u < 0.5 ? i : j;
      arr[0].set(V(X - 1.4, 1.6, 0), V(X - 3.8, -0.9, 0), 0.4, k === 0 ? 1 : 0.0);
      arr[1].set(V(X + 1.4, 1.6, 0), V(X + 3.8, -0.9, 0), -0.4, k === 1 ? 1 : 0.0);
      yne.rotation.x = 0.4 * Math.sin(c * 0.6);
      cis.rotation.y = k === 0 ? 0.5 * Math.sin(c * 0.8) : 0; tr.rotation.y = k === 1 ? 0.5 * Math.sin(c * 0.8) : 0;
    });
  }

  void S;
  return { labels, update: s => { for (const f of ups) f(s); } };
}
