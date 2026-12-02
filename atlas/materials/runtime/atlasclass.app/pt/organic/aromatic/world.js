// The figure: one scene per idea, spread along +x. Rings are drawn flat to the page with their p orbitals and π
// clouds; the Diels–Alder and nitration are org.js mechanisms (one set of atoms in its states); stabilities and product
// shares are bars on graph paper; Hückel's rule is a Frost circle. Colour code: red for the π electrons and what they
// attack or make (the lit bar, the new bonds, the electrophile), blue for a second actor (the other bars, the H⁺ lost).
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box, shadeMat } from '../engine/parts.js';
import { mol, mech, pOrbital, MOLS } from '../org.js';
import * as M from './model.js';

export const ST = { benzene: 0, da: 26, stab: 52, huckel: 78, eas: 104, direct: 130 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const nm = (i, el) => ({ H: "Hidrogênio", C: "Carbono", O: "Oxigênio", N: "Nitrogênio", Cl: "Cloro", bond: "Ligação" })[el] ?? el;
const heavyC = src => { const h = src.atoms.filter(a => a[0] !== 'H'); return h.reduce((p, a) => p.add(V(a[1], a[2], a[3])), V()).multiplyScalar(1 / h.length); };
const ringC = (src, ring) => ring.reduce((p, i) => p.add(V(...src.atoms[i].slice(1))), V()).multiplyScalar(1 / ring.length);
const glass = (pal, opacity) => { const m = shadeMat(pal, { opacity }).clone(); m.depthWrite = false; return m; };

// H's for a carbon: sp² with one or two H's in the plane normal to n, or sp³ CH₂ between two neighbors
function hs(C, nbs, k, n) {
  const u = nbs.map(p => V().subVectors(p, C).normalize());
  if (k === 1) return [C.clone().addScaledVector(u.reduce((a, b) => a.add(b), V()).normalize(), -1.08)];
  if (u.length === 1) { const s = V().crossVectors(n, u[0]).normalize(); return [1, -1].map(g => C.clone().addScaledVector(u[0], -0.54).addScaledVector(s, 0.935 * g)); }
  const b = u[0].clone().add(u[1]).normalize().negate(), p = V().crossVectors(u[0], u[1]).normalize();
  return [1, -1].map(g => C.clone().addScaledVector(b, 1.09 * 0.577).addScaledVector(p, 1.09 * 0.816 * g));
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const t = M.tOf;

  // ---------- intro: benzene's six p orbitals and its π cloud ----------
  {
    const X = ST.benzene, U = 1.4, src = MOLS.benzene;
    const g = asm('ring', root, { title: "Benzeno, C₆H₆", sub: "seis carbonos sp² em um hexágono plano, todas as ligações C–C com 140 pm" });
    const piv = new THREE.Group(); piv.position.set(X, 0.4, 0); g.add(piv);
    mol(piv, 'benzene', { unit: U, scale: 0.7, name: nm });
    const pg = asm('porb', piv, { title: "Seis orbitais p", sub: "um em cada carbono, lado a lado, todos paralelos" });
    const lobes = [0, 1, 2, 3, 4, 5].map(i => pOrbital(pg, V(...src.atoms[i].slice(1)).multiplyScalar(U), V(0, 0, 1), { pal: 'blue', opacity: 0.18, len: 0.5 }));
    const cg = asm('pi', piv, { title: "A nuvem π", sub: "seis elétrons em anéis acima e abaixo do plano" });
    const R = V(...src.atoms[0].slice(1)).length() * U;
    const rings = [1, -1].map(s => { const m = part(cg, new THREE.TorusGeometry(R, 0.38, 20, 64), { pal: 'red', tone: 'faint', name: "densidade eletrônica π", mat: glass('red', 0.28) }); m.position.z = 0.62 * s; m.userData.noEdge = true; m.userData.home = null; return m; });
    labels.push(mark("seis elétrons π, compartilhados pelos seis carbonos", () => V(X, -3.4, 0)));
    ups.push(s => { const c = t(s, 'benzene'), w = 0.5 + 0.5 * Math.sin(c * 0.8); piv.rotation.x = -0.9 + 0.25 * Math.sin(c * 0.4); piv.rotation.z = c * 0.15;
      lobes.forEach(l => l.scale.setScalar(0.8 + 0.4 * (1 - w))); rings.forEach(r => r.scale.setScalar(0.85 + 0.15 * w)); });
  }

  // ---------- 8.1 Diels–Alder: buta-1,3-diene + ethylene → cyclohexene ----------
  {
    const X = ST.da, U = 1.2;
    const C = (h, hd) => [V(-1.42, h, 0.55), V(-0.73, h, -0.6), V(0.73, h, -0.6), V(1.42, h, 0.55), V(-0.67, -hd, 0.55), V(0.67, -hd, 0.55)];
    const Cp = [V(-1.3, 0.75, 0.75), V(-0.67, 0.9, -0.6), V(0.67, 0.9, -0.6), V(1.3, 0.75, 0.75), V(-0.77, -0.75, 0.6), V(0.77, -0.75, 0.6)];
    const up = V(0, 1, 0);
    const withH = (Cs, prod) => {
      const N = [[1], [0, 2], [1, 3], [2], [5], [4]], NP = [[1, 4], [0, 2], [1, 3], [2, 5], [0, 5], [3, 4]];
      const out = [...Cs];
      Cs.forEach((c, i) => {
        const nb = (prod ? NP : N)[i].map(j => Cs[j]), k = i === 1 || i === 2 ? 1 : 2;
        let h = hs(c, nb, k, up);
        if (k === 2 && h[0].z < h[1].z) h = [h[1], h[0]];
        out.push(...h);
      });
      return out;
    };
    const reac = withH(C(1.7, 1.7), false), prod = withH(Cp, true);
    const ts = reac.map((p, i) => p.clone().lerp(prod[i], 0.5));
    // atoms: 0–3 diene C1–C4, 4–5 dienophile; H's: C1 ×2, C2, C3, C4 ×2, C5 ×2, C6 ×2
    const els = ['C', 'C', 'C', 'C', 'C', 'C', ...Array(10).fill('H')];
    const hb = []; let h = 6; [2, 1, 1, 2, 2, 2].forEach((k, i) => { for (let q = 0; q < k; q++) hb.push([i, h++, [1, 1, 1]]); });
    const g = asm('dienes', root, { title: "Butadieno e etileno", sub: "o dieno em sua forma s-cis, com as pontas prontas para fechar um anel" });
    const piv = new THREE.Group(); piv.position.set(X, 0.4, 0); g.add(piv);
    const m = mech(piv, { els, poses: [reac, ts, prod], bonds: [[0, 1, [2, 1.5, 1]], [1, 2, [1, 1.5, 2]], [2, 3, [2, 1.5, 1]], [4, 5, [2, 1.5, 1]], [0, 4, [0, 0.5, 1]], [3, 5, [0, 0.5, 1]], ...hb] },
      { unit: U, scale: 0.7, name: nm, pals: { 0: 'red', 3: 'red', 4: 'blue', 5: 'blue' } });
    let u = 0;
    labels.push(live(() => V(X, 4.0, 0), () => M.DA.states[Math.round(u)], 'board'),
      mark('diene', () => V(X - 3.4, 2.1, 0), 'tick'), mark('dienophile', () => V(X - 3.4, -2.1, 0), 'tick'),
      live(() => V(X, -3.8, 0), () => u > 1.5 ? "ciclo-hexeno: um novo anel de seis membros" : ''));
    ups.push(s => { const c = t(s, 'da'); u = M.daAt(c).u; m.set(u); piv.rotation.y = 0.5 + 0.25 * Math.sin(c * 0.4); piv.rotation.x = 0.25; });
  }

  // ---------- 8.2 heats of hydrogenation: benzene is ~150 kJ/mol lower than expected ----------
  {
    const X = ST.stab;
    const G = graphBoard(root, { at: [X - 5.6, -5.4, 0], x: [0, 4], y: [0, 400], unit: [2.8, 0.019], grid: [0, 50], ticks: [1, 100] });
    const bg = asm('heats', root, { title: "Calores de hidrogenação", sub: "kJ/mol liberados ao adicionar H₂ para formar ciclo-hexano" });
    bars(G, bg, 3, { pal: 'blue', name: "Calor de hidrogenação" }).set(M.STAB.slice(0, 3).map((b, k) => [k + 0.25, k + 0.75, b.dH]));
    const rg = asm('benzenebar', root, { title: "Benzeno", sub: `${M.HH.benzene} kJ/mol, e não os ${M.expected()} que três C=C dariam` });
    bars(G, rg, 1, { pal: 'red', name: "Benzeno", depth: 0.16 }).set([[3.25, 3.75, M.HH.benzene]]);
    const gg = asm('gap', root, { title: "A energia de ressonância", sub: `cerca de ${M.resonance()} kJ/mol: o benzeno é tanto mais estável` });
    const gap = part(gg, box(0.12, (M.expected() - M.HH.benzene) * G.uy, 0.12, 0.02), { pal: 'red', tone: 'hi', name: "Energia de ressonância", pos: G.P(3.5, (M.expected() + M.HH.benzene) / 2, 0.2).toArray() });
    const ghost = part(gg, box(0.5 * G.ux, 0.04, 0.05, 0.01), { pal: 'red', tone: 'mid', name: "Esperado para três C=C", pos: G.P(3.5, M.expected(), 0.1).toArray() });
    void gap; void ghost;
    const shown = M.STAB.map((b, k) => {
      if (!b.key) return null;
      const g = asm(`m${k}`, root, { title: b.name[0].toUpperCase() + b.name.slice(1), sub: `${b.dH} kJ/mol` });
      const piv = new THREE.Group(); piv.position.copy(G.P(k + 0.5, 0)).add(V(0, 9.4, 0)); g.add(piv);
      const mo = mol(piv, b.key, { unit: 0.5, scale: 0.75, name: nm }); mo.group.position.copy(heavyC(MOLS[b.key])).multiplyScalar(-0.5);
      return piv;
    });
    labels.push(...G.tickLabels({ xName: '', yName: 'kJ/mol', xTicks: false }),
      ...M.STAB.map((b, k) => mark(`${b.dH}`, () => G.P(k + 0.5, b.dH).add(V(0, 0.3, 0.2)), 'tick')),
      ...M.STAB.map((b, k) => mark(b.html, () => G.P(k + 0.5, 0).add(V(0, -0.5, 0.1)), 'tick')),
      mark(`${M.resonance()} kJ/mol`, () => G.P(3.5, (M.expected() + M.HH.benzene) / 2).add(V(1.1, 0, 0.2)), 'board'));
    ups.push(s => { const c = t(s, 'stab'); shown.forEach((p, k) => { if (p) { p.rotation.x = -0.6; p.rotation.z = c * 0.3 + k; } }); });
  }

  // ---------- 8.3 Hückel's rule: the ring and its Frost circle ----------
  {
    const X = ST.huckel;
    const items = M.RINGS.map((r, n) => {
      const src = MOLS[r.key], g = asm(n === 0 ? 'hring' : r.key === 'benzene' ? 'hring2' : r.key, root, { title: r.name[0].toUpperCase() + r.name.slice(1), sub: `${r.pi} elétrons π: ${M.huckel(r.pi)}` });
      const piv = new THREE.Group(); piv.position.set(X - 3.6, 0.3, 0); g.add(piv);
      const mo = mol(piv, r.key, { unit: 1.3, scale: 0.75, name: nm }); mo.group.position.copy(ringC(src, r.ring)).multiplyScalar(-1.3);
      return piv;
    });
    const fg = asm('frost', root, { title: "O círculo de Frost", sub: "os níveis de energia π do anel: um polígono, com um vértice para baixo, em um círculo" });
    const R = 2.2, cx = X + 3.6, cy = 0.3;
    part(fg, new THREE.TorusGeometry(R, 0.025, 8, 96), { pal: 'dark', tone: 'lo', name: "círculo de Frost", pos: [cx, cy, 0] });
    part(fg, box(5.4, 0.03, 0.03, 0.005), { pal: 'dark', tone: 'faint', name: "Nível não ligante, α", pos: [cx, cy, 0] });
    const eg = asm('electrons', root, { title: "Os elétrons π", sub: "preenchidos de baixo para cima; dois por nível" });
    const diagrams = M.RINGS.map(r => {
      const grp = new THREE.Group(); fg.add(grp); const eg2 = new THREE.Group(); eg.add(eg2);
      const L = M.frost(r.n), f = M.fill(r.n, r.pi);
      L.forEach((l, k) => {
        part(grp, box(0.9, 0.07, 0.07, 0.01), { pal: 'dark', tone: 'hi', name: "Nível de energia", pos: [cx + R * l.x, cy + R * l.y, 0.05] });
        for (let e = 0; e < f[k]; e++) part(eg2, new THREE.SphereGeometry(0.13, 16, 12), { pal: 'red', tone: 'hi', name: "elétron π", pos: [cx + R * l.x + (e ? 0.2 : -0.2), cy + R * l.y + 0.2, 0.1] });
      });
      return [grp, eg2];
    });
    labels.push(mark('bonding', () => V(cx + 3.3, cy - 1.2, 0), 'tick'), mark('antibonding', () => V(cx + 3.3, cy + 1.2, 0), 'tick'),
      live(() => V(X, 4.4, 0), () => { const r = M.RINGS[M.hkAt(t(S, 'huckel')).i]; return `${r.name}: ${r.pi} elétrons π, ${M.huckel(r.pi)}`; }, 'board'));
    let S = { c: 0 };
    ups.push(s => {
      S = s; const c = t(s, 'huckel'), { i, j, u } = M.hkAt(c), k = u < 0.5 ? i : j;
      items.forEach((p, n) => { p.visible = n === k; p.rotation.y = 0.35 * Math.sin(c * 0.6); });
      diagrams.forEach(([a, b], n) => { a.visible = b.visible = n === k; });
    });
  }

  // ---------- 8.4 nitration: NO₂⁺ attacks the π cloud, the σ complex loses H⁺ ----------
  {
    const X = ST.eas, U = 1.15, src = MOLS.benzene;
    const B = src.atoms.map(([, x, y, z]) => V(x, y, z));
    const r0 = B[0].clone().normalize(), z = V(0, 0, 1), tg = V().crossVectors(z, r0).normalize();
    const C0 = B[0];
    // 0–5 ring C, 6–11 H (6 on C0), 12 N, 13–14 O
    const N0 = C0.clone().addScaledVector(r0, 0.6).addScaledVector(z, 3.0);
    const reac = [...B, N0, N0.clone().addScaledVector(tg, 1.15), N0.clone().addScaledVector(tg, -1.15)];
    const dN = r0.clone().multiplyScalar(0.55).addScaledVector(z, 0.83).normalize(), N1 = C0.clone().addScaledVector(dN, 1.5);
    const o = (N, d, s) => N.clone().addScaledVector(d, 1.22 * 0.5).addScaledVector(tg, 1.22 * 0.866 * s);
    const sig = [...B.map(p => p.clone()), N1, o(N1, dN, 1), o(N1, dN, -1)];
    sig[6] = C0.clone().addScaledVector(r0.clone().multiplyScalar(0.55).addScaledVector(z, -0.83).normalize(), 1.1);
    const N2 = C0.clone().addScaledVector(r0, 1.47);
    const prod = [...B.map(p => p.clone()), N2, o(N2, r0, 1), o(N2, r0, -1)];
    prod[6] = C0.clone().addScaledVector(r0.clone().multiplyScalar(0.55).addScaledVector(z, -0.83).normalize(), 3.6);
    const ringB = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]].map(([a, b]) => [a, b, a === 0 || b === 0 ? [1.5, 1, 1.5] : [1.5, 1.4, 1.5]]);
    const g = asm('arene', root, { title: "Benzeno e o íon nitrônio", sub: "HNO₃ + H₂SO₄ formam NO₂⁺, um eletrófilo forte" });
    const piv = new THREE.Group(); piv.position.set(X, 0, 0); g.add(piv);
    const m = mech(piv, { els: ['C', 'C', 'C', 'C', 'C', 'C', 'H', 'H', 'H', 'H', 'H', 'H', 'N', 'O', 'O'], poses: [reac, sig, prod],
      bonds: [...ringB, ...[0, 1, 2, 3, 4, 5].map(i => [i, i + 6, i === 0 ? [1, 1, 0] : [1, 1, 1]]), [0, 12, [0, 1, 1]], [12, 13, [2, 1.5, 1.5]], [12, 14, [2, 1.5, 1.5]]] },
      { unit: U, scale: 0.7, name: nm, pals: { 12: 'red', 6: 'blue' } });
    const sg = asm('sigma', root, { title: "O complexo σ", sub: "C1 agora é sp³; o + se espalha pelos outros cinco carbonos" });
    const cl = part(sg, new THREE.TorusGeometry(1.1 * U, 0.3, 16, 48, Math.PI * 1.45), { pal: 'red', tone: 'faint', name: "Carga positiva, espalhada por cinco carbonos", mat: glass('red', 0.25) });
    cl.userData.noEdge = true; cl.userData.home = null; cl.position.set(X, 0, 0); cl.rotation.z = Math.atan2(r0.y, r0.x) + Math.PI * 0.275;
    let u = 0;
    labels.push(live(() => V(X, 4.4, 0), () => M.EAS.states[Math.round(u)], 'board'),
      live(() => m.at(12).add(V(0.3, 0.5, 0.4)), () => u < 0.5 ? '+' : ''), live(() => m.at(6).add(V(0.3, 0.4, 0.3)), () => u > 1.5 ? 'H⁺' : ''),
      live(() => V(X, -3.6, 0), () => u > 0.5 && u < 1.5 ? "não aromático: a etapa lenta" : u >= 1.5 ? "aromático de novo" : ''));
    ups.push(s => {
      const c = t(s, 'eas'); u = M.easAt(c).u; m.set(u);
      cl.visible = u > 0.6 && u < 1.6; cl.scale.setScalar(Math.max(0.01, Math.min((u - 0.6) / 0.3, 1, (1.6 - u) / 0.3)));
      piv.rotation.x = -0.75; cl.rotation.x = -0.75; cl.position.set(X, 0, 0);
      piv.rotation.z = 0.2 * Math.sin(c * 0.3);
    });
  }

  // ---------- 8.5 where a second group goes: nitration of substituted benzenes ----------
  {
    const X = ST.direct;
    const items = M.DIRECT.map(d => {
      const src = MOLS[d.key], g = asm(d.key === 'nitrobenzene' ? 'nitro' : d.key, root, { title: `${d.name[0].toUpperCase() + d.name.slice(1)}, ${d.group}`, sub: d.kind });
      const piv = new THREE.Group(); piv.position.set(X - 3.8, 0.4, 0); g.add(piv);
      const mo = mol(piv, d.key, { unit: 1.2, scale: 0.75, name: nm }); mo.group.position.copy(ringC(src, d.ring)).multiplyScalar(-1.2);
      // turn so the substituent points straight down
      const ip = V(...src.atoms[d.ring[0]].slice(1)).sub(ringC(src, d.ring)); piv.rotation.z = -Math.PI / 2 - Math.atan2(ip.y, ip.x);
      const where = M.major(d), sites = where === 'm' ? [2, 4] : where === 'o' ? [1, 5] : [3];
      const sites2 = where === 'm' ? [] : where === 'o' ? [3] : [1, 5];
      for (const k of sites) mo.paint(d.ring[k], 'red');
      for (const k of sites2) mo.paint(d.ring[k], 'red');
      return piv;
    });
    const G = graphBoard(root, { at: [X + 0.8, -3.2, 0], x: [0, 3], y: [0, 100], unit: [1.6, 0.06], grid: [0, 20], ticks: [1, 20] });
    const bg = asm('split', root, { title: "Para onde vai o NO₂", sub: "% orto, meta e para (Tabela 16.1 do OpenStax)" });
    const bs = bars(G, bg, 3, { pal: 'blue', name: "% do produto" });
    let k = 0;
    labels.push(...G.tickLabels({ xName: '', yName: "% do produto", xTicks: false }),
      ...['ortho', 'meta', 'para'].map((n, q) => mark(n, () => G.P(q + 0.5, 0).add(V(0, -0.35, 0.1)), 'tick')),
      ...['o', 'm', 'p'].map((p, q) => ({ cls: 'tick', html: '', at: () => G.P(q + 0.5, M.DIRECT[k][p]).add(V(0, 0.3, 0.2)), text: () => `${M.DIRECT[k][p]}` })),
      live(() => V(X, 4.6, 0), () => `${M.DIRECT[k].name}: ${M.DIRECT[k].kind}`, 'board'));
    ups.push(s => {
      const c = t(s, 'direct'), { i, j, u } = M.drAt(c); k = u < 0.5 ? i : j;
      bs.set(['o', 'm', 'p'].map((p, q) => [q + 0.2, q + 0.8, M.DIRECT[k][p]]));
      items.forEach((p, n) => { p.visible = n === k; });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
