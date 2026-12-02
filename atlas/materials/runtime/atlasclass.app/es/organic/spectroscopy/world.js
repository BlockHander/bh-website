// The figure: one scene per kind of spectrum, spread along +x. Each puts the molecule above its spectrum on graph
// paper, with the atoms or bond behind the lit signal in red. Spectra run the way chemists draw them: wavenumber and
// chemical shift decrease to the right. Colour code: red for the lit signal and what makes it, blue for its neighbors
// (the H's that split it) and the other signals.
import * as THREE from 'three';
import { graphBoard, curve, bars, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import { mol, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { ms: 0, ir: 28, nmr: 56, split: 84, c13: 112 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "Hidrógeno", C: "Carbono", O: "Oxígeno", N: "Nitrógeno", Cl: "Cloro", Br: "Bromo", bond: "Enlace" })[el] ?? el;
const heavyC = src => { const h = src.atoms.filter(a => a[0] !== 'H'); return h.reduce((p, a) => p.add(V(a[1], a[2], a[3])), V()).multiplyScalar(1 / h.length); };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;
  const RED = shadeMat('red');

  // one ethyl acetate, posable, whose H's or C's can be repainted
  const ester = (parent, at, unit = 1.3) => {
    const src = MOLS.ethylacetate, piv = new THREE.Group(); piv.position.set(...at); parent.add(piv);
    const m = mol(piv, 'ethylacetate', { unit, scale: 0.7, name: nm }); m.group.position.copy(heavyC(src)).multiplyScalar(-unit);
    const mats = m.balls.map(b => b.material);
    m.reset = i => { m.balls[i].material = mats[i]; };
    return { piv, m, src };
  };

  // ---------- 7.1 mass spectra: the molecular-ion cluster ----------
  {
    const X = ST.ms;
    const shown = M.MS.map((s, n) => {
      const g = asm(s.key, root, { title: s.name, sub: s.X === 'Cl' ? "M y M+2 en proporción de cerca de 3:1, por el ³⁵Cl y el ³⁷Cl" : "M y M+2 en proporción de cerca de 1:1, por el ⁷⁹Br y el ⁸¹Br" });
      const piv = new THREE.Group(); piv.position.set(X + (n ? 3 : -3), 2.6, 0); g.add(piv);
      mol(piv, s.key, { unit: 1.3, scale: 0.8, name: nm, pals: { 1: 'red' } }).group.position.copy(heavyC(MOLS[s.key])).multiplyScalar(-1.3);
      return piv;
    });
    const G = graphBoard(root, { at: [X - 5.2 - 40 * 0.175, -5.0, 0], x: [40, 100], y: [0, 100], unit: [0.175, 0.045], grid: [10, 20], ticks: [10, 20] });
    const cl = asm('clpeaks', root, { title: "Iones moleculares del CH₃Cl", sub: "m/z 50 y 52" }), br = asm('brpeaks', root, { title: "Iones moleculares del CH₃Br", sub: "m/z 94 y 96" });
    const bc = bars(G, cl, 2, { pal: 'red', name: "Pico" }), bb = bars(G, br, 2, { pal: 'blue', name: "Pico" });
    bc.set(M.cluster('Cl').map(([m, h]) => [m - 0.6, m + 0.6, h])); bb.set(M.cluster("Br").map(([m, h]) => [m - 0.6, m + 0.6, h]));
    labels.push(...G.tickLabels({ xName: 'm/z', yName: "abundancia relativa" }),
      ...['Cl', "Br"].flatMap(X2 => M.cluster(X2).map(([m, h]) => mark(`${m}`, () => G.P(m, h).add(V(0, 0.3, 0.2)), 'tick'))),
      mark('M', () => G.P(50, 100).add(V(0, 0.75, 0.2)), 'tick'), mark('M+2', () => G.P(52, 32).add(V(0.35, 0.75, 0.2)), 'tick'));
    ups.push(s => {
      const c = t(s, 'ms'), { i, j, u } = M.msAt(c), k = u < 0.5 ? i : j;
      shown.forEach((p, n) => { p.rotation.y = n === k ? 0.6 * Math.sin(c * 0.8) : 0; p.scale.setScalar(n === k ? 1.12 : 1); });
      bc.children.forEach(m => { m.material = shadeMat(k === 0 ? 'red' : 'blue', { opacity: 0.85 }); });
      bb.children.forEach(m => { m.material = shadeMat(k === 1 ? 'red' : 'blue', { opacity: 0.85 }); });
    });
  }

  // ---------- 7.2 infrared: a bond stretches, and its band lights ----------
  {
    const X = ST.ir;
    const mols = {};
    for (const [n, key] of ['ethanol', 'acetone'].entries()) {
      const g = asm(key, root, { title: key === 'ethanol' ? "Etanol" : "Acetona", sub: key === 'ethanol' ? "su O–H vibra cerca de 3400 cm⁻¹" : "su C=O vibra cerca de 1715 cm⁻¹, sus C–H cerca de 2900" });
      const piv = new THREE.Group(); piv.position.set(X + (n ? 2.6 : -2.6), 2.8, 0); g.add(piv);
      const m = mol(piv, key, { unit: 1.25, scale: 0.75, name: nm }); m.group.position.copy(heavyC(MOLS[key])).multiplyScalar(-1.25);
      mols[key] = { piv, m, P: m.P.map(p => p.clone()), mats: m.balls.map(b => b.material) };
    }
    // the correlation chart: one row per bond, its range a bar on a reversed wavenumber axis (x = 4000 − ν)
    const G = graphBoard(root, { at: [X - 4.6, -5.4, 0], x: [0, 3500], y: [0, M.RANGES.length], unit: [0.003, 0.48], grid: [500, 0], ticks: [5000, 100] });
    const cg = asm('chart', root, { title: "Dónde absorben los enlaces", sub: "cm⁻¹, de OpenStax 12.8" });
    const rows = M.RANGES.map(([name, lo, hi], r) => {
      const b = part(cg, box(1, 1, 0.1, 0.01), { pal: 'blue', tone: 'mid', name: `vibración de ${name}` });
      const y = M.RANGES.length - r - 0.5, x0 = 4000 - hi, x1 = 4000 - lo;
      b.scale.set(Math.max((x1 - x0) * G.ux, 0.06), 0.3, 1); b.position.copy(G.P((x0 + x1) / 2, y, 0.06)); b.userData.home = null;
      labels.push(mark(name, () => G.P(0, y).add(V(-0.25, 0, 0.1)), 'tick'));
      return b;
    });
    const lg = asm('band', root, { title: "La banda de este enlace", sub: "la vibración mostrada arriba" });
    const lit = part(lg, box(1, 1, 0.14, 0.01), { pal: 'red', tone: 'hi', name: "La banda de este enlace" }); lit.userData.home = null;
    labels.push(...[4000, 3000, 2000, 1500, 1000, 500].map(v => mark(`${v}`, () => G.P(4000 - v, 0).add(V(0, -0.3, 0.1)), 'tick')),
      mark("número de onda (cm<sup>−1</sup>) →", () => G.P(1750, 0).add(V(0, -0.85, 0.1)), 'axis'),
      live(() => V(X, 5.4, 0), () => M.IR[M.irAt(t(S, 'ir')).i].name, 'board'));
    let S = { c: 0 };
    const tmp = V();
    ups.push(s => {
      S = s; const c = t(s, 'ir'), { i, j, u } = M.irAt(c), k = u < 0.5 ? i : j, b = M.IR[k];
      const row = M.RANGES.findIndex(r => b.name.startsWith(r[0])), rr = rows[row];
      lit.scale.set(rr.scale.x, 0.42, 1); lit.position.copy(rr.position).add(V(0, 0, 0.03));
      for (const [key, o] of Object.entries(mols)) {
        const on = key === b.mol, P = o.P.map(p => p.clone());
        o.m.balls.forEach((bl, n) => { bl.material = on && b.bond.slice(0, 2).includes(n) ? RED : o.mats[n]; });
        if (on) {
          const [a, z] = b.bond, d = tmp.subVectors(P[z], P[a]).normalize().multiplyScalar(0.14 * M.vib(c));
          P[a].addScaledVector(d, -0.35); P[z].add(d);
          if (b.bond[2] !== undefined) P[b.bond[2]].add(d);
        }
        o.m.pose(P);
        o.piv.rotation.y = on ? 0.4 * Math.sin(c * 0.5) : 0;
      }
    });
  }

  // ---------- 7.3 ¹H NMR of ethyl acetate: three kinds of H, three signals ----------
  {
    const X = ST.nmr;
    const g = asm('ester', root, { title: "Acetato de etilo, CH₃CO₂CH₂CH₃", sub: "tres conjuntos de H equivalentes" });
    const { piv, m } = ester(g, [X, 2.8, 0]);
    const G = graphBoard(root, { at: [X - 5.5, -5.0, 0], x: [0, 5], y: [0, 3.2], unit: [2.2, 0.95], grid: [0.5, 0], ticks: [100, 100] });
    const sg = asm('spectrum', root, { title: "Su espectro de RMN de ¹H", sub: "CDCl₃, 90 MHz (PubChem); δ disminuye hacia la derecha" });
    curve(G, sg, x => M.spectrum(5 - x), 0, 5, { n: 3000, r: 0.025 });
    const lg = asm('signal', root, { title: "Esta señal", sub: "los H iluminados en rojo en la molécula" });
    const lit = M.SIGNALS.map(sig => curve(G, lg, x => M.lines(sig).reduce((y, [d, h]) => y + h / (1 + ((5 - x - d) / M.W) ** 2), 0), 5 - sig.d - 0.25, 5 - sig.d + 0.25, { n: 600, r: 0.04, pal: 'red', name: `señal de ${sig.name}` }));
    labels.push(...[0, 1, 2, 3, 4, 5].map(d => mark(`${d}`, () => G.P(5 - d, 0).add(V(0, -0.3, 0.1)), 'tick')),
      mark("δ (ppm)", () => G.P(2.5, 0).add(V(0, -0.85, 0.1)), 'axis'),
      ...M.SIGNALS.map(sig => mark(`${sig.n}H`, () => G.P(5 - sig.d, M.spectrum(sig.d)).add(V(0, 0.35, 0.2)), 'tick')),
      ...M.SIGNALS.map(sig => mark(`${sig.d.toFixed(2)}`, () => G.P(5 - sig.d, 0).add(V(0, 0.25, 0.2)), 'tick')));
    ups.push(s => {
      const c = t(s, 'nmr'), { i, j, u } = M.nmrAt(c), k = u < 0.5 ? i : j;
      lit.forEach((cv, n) => { cv.visible = n === k; });
      M.SIGNALS.forEach((sig, n) => sig.H.forEach(h => n === k ? m.paint(h, 'red') : m.reset(h)));
      piv.rotation.y = 0.35 * Math.sin(c * 0.5);
    });
  }

  // ---------- 7.4 splitting: a quartet and a triplet, close up ----------
  {
    const X = ST.split;
    const g = asm('ethyl', root, { title: "El grupo etilo, CH₂–CH₃", sub: "cada conjunto de H es desdoblado por el otro" });
    const { piv, m } = ester(g, [X, 2.8, 0]);
    const zoom = (sig, x0, key, title) => {
      const G = graphBoard(root, { at: [x0, -5.0, 0], x: [0, 0.44], y: [0, 1.6], unit: [11, 1.6], grid: [0.04, 0], ticks: [100, 100] });
      const zg = asm(key, root, { title, sub: `${M.MULT[sig.nb]}: H vecinos: ${sig.nb}; líneas ${M.pascal(sig.nb).join(':')}` });
      const lo = sig.d - 0.22, f = x => M.lines(sig).reduce((y, [d, h]) => y + h / (1 + ((lo + 0.44 - x - d) / M.W) ** 2), 0);
      curve(G, zg, f, 0, 0.44, { n: 800, r: 0.04 });
      const ls = M.lines(sig);
      labels.push(...ls.map(([d]) => mark(`${d.toFixed(2)}`, () => G.P(lo + 0.44 - d, 0).add(V(0, -0.3, 0.1)), 'tick')),
        mark(`<i>J</i> = ${M.J} Hz`, () => G.P(lo + 0.44 - (ls[0][0] + ls[1][0]) / 2, Math.max(...ls.map(l => l[1])) * 1.05).add(V(0, 0.5, 0.2)), 'tick'),
        mark(`${M.MULT[sig.nb]}, ${sig.name}`, () => G.P(0.22, 1.6).add(V(0, 0.4, 0.1)), 'board'));
      return G;
    };
    zoom(M.SIGNALS[1], X - 6.4, 'quartet', "El cuarteto del O–CH₂"); zoom(M.SIGNALS[2], X + 1.4, 'triplet', "El triplete del CH₃");
    ups.push(s => {
      const c = t(s, 'split'), k = Math.floor(c / 3.5) % 2, me = M.SIGNALS[1 + k], other = M.SIGNALS[2 - k];
      M.SIGNALS.forEach(sig => sig.H.forEach(h => m.reset(h)));
      me.H.forEach(h => m.paint(h, 'red')); other.H.forEach(h => m.paint(h, 'blue'));
      piv.rotation.y = 0.35 * Math.sin(c * 0.5);
    });
  }

  // ---------- 7.5 ¹³C NMR: one line per kind of carbon ----------
  {
    const X = ST.c13;
    const g = asm('carbons', root, { title: "Los cuatro carbonos del acetato de etilo", sub: "no hay dos iguales, así que cuatro líneas" });
    const { piv, m } = ester(g, [X, 2.8, 0]);
    const G = graphBoard(root, { at: [X - 5.5, -5.0, 0], x: [0, 220], y: [0, 3], unit: [0.05, 0.9], grid: [20, 0], ticks: [1000, 100] });
    const lg = asm('lines', root, { title: "Su espectro de ¹³C", sub: "alturas sin escala" });
    bars(G, lg, M.C13.length, { pal: 'blue', name: "línea de ¹³C" }).set(M.C13.map(l => [220 - l.d - 0.8, 220 - l.d + 0.8, 2.4]));
    const hg = asm('cline', root, { title: "La línea de este carbono", sub: "iluminado en rojo en la molécula" });
    const hb = bars(G, hg, 1, { pal: 'red', name: "Este carbono", depth: 0.16 });
    labels.push(...[0, 50, 100, 150, 200].map(d => mark(`${d}`, () => G.P(220 - d, 0).add(V(0, -0.3, 0.1)), 'tick')),
      mark("δ (ppm)", () => G.P(110, 0).add(V(0, -0.85, 0.1)), 'axis'),
      ...M.C13.map(l => mark(`${l.d}`, () => G.P(220 - l.d, 2.4).add(V(0, 0.3, 0.2)), 'tick')));
    ups.push(s => {
      const c = t(s, 'c13'), { i, j, u } = M.c13At(c), k = u < 0.5 ? i : j, l = M.C13[k];
      hb.set([[220 - l.d - 1.2, 220 - l.d + 1.2, 2.4]]);
      M.C13.forEach((x, n) => n === k ? m.paint(x.C, 'red') : m.reset(x.C));
      piv.rotation.y = 0.35 * Math.sin(c * 0.5);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
