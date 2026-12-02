// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: protons grey, neutrons white (the book's nuclei); red is energy released (gamma rays, Q, the curve's
// payoff); blue is what decays or flies off (radioactive nuclei still waiting, alphas, electrons, free neutrons' paths).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { part, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { V, ball, bead, dashes, packet, mark, live, ends } from '../rel.js';
import * as M from './model.js';

export const ST = { size: 0, binding: 28, decay: 56, modes: 84, fission: 112 };

// a nucleus as a packed ball: A nucleons (Z grey protons, spread evenly from center to surface) on a face-centered-cubic
// lattice sized so they fill a sphere of radius R, the A sites nearest the center. In a group that moves as one.
function cluster(parent, A, Z, R, name) {
  const g = new THREE.Group(); parent.add(g);
  const a = Math.cbrt(16 * Math.PI * R ** 3 / (3 * A)), r = 0.38 * a, off = V(0.11, 0.07, 0.05).multiplyScalar(a), sites = [], n = Math.ceil(R / a) + 2;
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -n; k <= n; k++) if ((i + j + k) % 2 === 0) sites.push(V(i * a / 2, j * a / 2, k * a / 2).add(off));
  sites.sort((p, q) => p.length() - q.length());
  sites.slice(0, A).forEach((o, i) => {
    const p = Math.floor((i + 1) * Z / A) > Math.floor(i * Z / A);
    const m = part(g, ball, { pal: p ? 'dark' : 'paper', tone: 'mid', name: `${name}: ${p ? 'proton' : 'neutron'}`, pos: o.toArray() });
    m.scale.setScalar(r); m.userData.home = null;
  });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 6.1 four nuclei to scale: R = 1.2 fm A^(1/3), so every one has the same density ----------
  {
    const X = ST.size, S = 0.26, list = M.SZ.list, names = ['⁴He', '¹²C', '⁵⁶Fe', '²³⁸U'], Zs = [2, 6, 26, 92], keys = ['he4', 'c12', 'fe56', 'u238'];
    const xs = [X - 5.4, X - 3.9, X - 1.6, X + 2.6], Y = 0.6;
    const bars = [];
    list.forEach((A, k) => {
      const R = M.radius(A) * S, g = asm(keys[k], root, { title: names[k], sub: `A = ${A}: R = ${M.radius(A).toFixed(2)} fm` });
      cluster(g, A, Zs[k], R, names[k]).position.set(xs[k], Y, 0);
      const b = rod(g, { r: 0.04, pal: 'blue', name: `${names[k]}: diámetro` }); setRod(b, V(xs[k] - R, Y - R - 0.45, 0), V(xs[k] + R, Y - R - 0.45, 0)); bars.push(b);
      labels.push(mark(names[k], () => V(xs[k], Y + R + 0.45, 0.2), 'vec'), mark(`${(2 * M.radius(A)).toFixed(1)} fm`, () => V(xs[k], Y - R - 0.85, 0.2), 'ctick'));
    });
    const sc = asm('scalebar', root, { title: "Balanza", sub: "5 fm: un femtómetro es 10⁻¹⁵ m" });
    setRod(rod(sc, { r: 0.03, pal: 'ink', name: "5 fm" }), V(X - 5.8, -3.2, 0), V(X - 5.8 + 5 * S, -3.2, 0));
    labels.push(mark("5 fm", () => V(X - 5.8 + 2.5 * S, -3.55, 0.2), 'ctick'),
      live(() => V(X - 0.6, -3.4, 0), () => { const A = list[M.szIndex(cur)]; return `A = ${A}: R = 1.2 fm × ${A}<sup>1/3</sup> = ${M.radius(A).toFixed(2)} fm`; }, 'mark'));
    ups.push(s => { const j = M.szIndex(s.c), u = M.phase(s.c, M.SZ.run / 4) / (M.SZ.run / 4), on = ends(u, 0.15); bars.forEach((b, k) => { b.scale.x = b.scale.z = k === j ? 1 + 1.6 * on : 1; }); });
  }

  // ---------- 6.2 the binding-energy curve, with the data and arrows toward iron ----------
  {
    const X = ST.binding;
    const B = graphBoard(root, { at: [X - 6.0, -3.6, 0], x: [0, 240], y: [0, 9.5], unit: [0.046, 0.68], grid: [20, 1], ticks: [60, 2] });
    const cg = asm('curve', root, { title: "Energía de enlace por nucleón", sub: "Fórmula de Weizsäcker: términos de volumen, superficie, Coulomb y simetría" });
    curve(B, cg, M.semf, 6, 240, { r: 0.035, pal: 'red', name: "B/A" });
    const dg = asm('data', root, { title: "Núcleos medidos", sub: "a partir de masas atómicas: B = (Zm_H + Nm_n − M)c²" });
    M.NUC.forEach(([nm, Z, A, m]) => { putAt(B, dot(dg, { r: 0.09, pal: 'ink', name: nm }), A, M.perN(Z, A, m), 0.06); });
    const pk = asm('iron', root, { title: "El pico", sub: `⁶²Ni ${M.NI_BA.toFixed(3)} MeV, ⁵⁶Fe ${M.FE_BA.toFixed(3)} MeV: los más fuertemente ligados` });
    dashes(pk, B.P(58, 0, 0.02), B.P(58, 9.5, 0.02), 24, COLOR.lo);
    const ag = asm('arrows', root, { title: "Energía desde ambos extremos", sub: "fusionar núcleos ligeros o dividir núcleos pesados sube hacia el máximo" });
    const fu = arrow(ag, 'blue', { r: 0.05, head: 0.26, headR: 0.13, name: "Fusión" }), fi = arrow(ag, 'blue', { r: 0.05, head: 0.26, headR: 0.13, name: "Fisión" });
    setArrow(fu, B.P(10, 5.0, 0.1), B.P(42, 8.0, 0.1).sub(B.P(10, 5.0, 0.1)), 1); setArrow(fi, B.P(230, 7.0, 0.1), B.P(130, 8.2, 0.1).sub(B.P(230, 7.0, 0.1)), 1);
    const md = dot(cg, { r: 0.12, pal: 'blue', name: "Ahora" });
    labels.push(...B.tickLabels({ xName: "<i>A</i>", yName: "<i>B</i>/<i>A</i> (MeV)" }),
      ...M.NUC.filter(n => ['²H', '⁴He', '¹²C', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => mark(nm, () => B.P(A + 9, M.perN(Z, A, m) + (nm === '⁵⁶Fe' ? 0.45 : -0.45)), 'tick')),
      mark('fusion', () => B.P(44, 5.6), "vec blue"), mark('fission', () => B.P(196, 8.6), "vec blue"),
      live(() => B.P(150, 3.4), () => { const A = M.bcA(cur); return `<i>A</i> = ${A.toFixed(0)}: ${M.semf(A).toFixed(2)} MeV por nucleón`; }, 'mark'));
    ups.push(s => { const A = M.bcA(s.c); putAt(B, md, A, M.semf(A), 0.1); });
  }

  // ---------- 6.3 the decay law: a field of nuclei, each decaying at its own random moment; N halves every T½ ----------
  {
    const X = ST.decay, DE = M.DE, n = 12, G = 0.4, gx = X - 5.6, gy = 2.4;
    const ng = asm('sample', root, { title: "Una muestra radiactiva", sub: "cada núcleo tiene la misma probabilidad de decaer cada segundo, sin importar su edad" });
    const nuc = M.LIFE.map((_, i) => { const m = bead(ng, 0.15, 'blue', "Núcleo sin desintegrar", 'hi'); m.position.set(gx + (i % n) * G, gy - Math.floor(i / n) * G, 0); return m; });
    const dk = M.LIFE.map((_, i) => { const m = bead(ng, 0.09, 'dark', "Núcleo decaído", 'lo'); m.position.set(gx + (i % n) * G, gy - Math.floor(i / n) * G, 0); return m; });
    const B = graphBoard(root, { at: [X + 0.2, -3.2, 0], x: [0, 4.5], y: [0, 1.05], unit: [1.0, 5.0], grid: [0.5, 0.125], ticks: [1, 0.5] });
    const lg = asm('law', root, { title: "N = N₀e^(−λt)", sub: "la mitad queda tras cada vida media: ½, ¼, ⅛, 1/16" });
    curve(B, lg, t => 2 ** -t, 0, 4.5, { r: 0.035, pal: 'red', name: "N/N₀" });
    for (let k = 1; k <= 4; k++) dashes(lg, B.P(k, 0, 0.02), B.P(k, 2 ** -k, 0.02), 8, COLOR.lo);
    const cg = asm('count', root, { title: "El conteo", sub: "la muestra real: aleatoria, pero cercana a la curva" });
    const cd = dot(cg, { r: 0.11, pal: 'blue', name: "Núcleos restantes" });
    labels.push(...B.tickLabels({ xName: "<i>t</i> / <i>T</i><sub>½</sub>", yName: "<i>N</i>/<i>N</i><sub>0</sub>" }),
      live(() => V(gx + 2.2, gy + 0.6, 0), () => { const t = M.deT(cur); return `quedan ${M.LIFE.filter(l => l > t).length} de ${DE.n} tras ${t.toFixed(2)} vidas medias`; }, 'mark'));
    ups.push(s => {
      const t = M.deT(s.c), u = M.phase(s.c, DE.run) / DE.run, f = ends(u, 0.04);
      nuc.forEach((m, i) => { m.visible = M.LIFE[i] > t; m.scale.setScalar(0.15 * Math.max(f, 1e-3)); });
      dk.forEach((m, i) => { m.visible = M.LIFE[i] <= t; m.scale.setScalar(0.09 * Math.max(f, 1e-3)); });
      putAt(B, cd, Math.min(t, 4.5), M.LIFE.filter(l => l > t).length / DE.n, 0.1);
    });
  }

  // ---------- 6.4 three kinds of decay side by side: alpha, beta, gamma ----------
  {
    const X = ST.modes, MO = M.MO, Y = 1.6, xa = X - 4.4, xb = X, xg = X + 4.4;
    // alpha: a heavy nucleus throws out a ⁴He cluster
    const ag = asm('alpha', root, { title: "Desintegración alfa", sub: `²³⁸U → ²³⁴Th + α, Q = ${M.QA.toFixed(2)} MeV` });
    cluster(ag, 40, 16, 0.9, "Núcleo padre (representativo)").position.set(xa, Y, 0);
    const al = cluster(ag, 4, 2, 0.16, "Partícula alfa");
    // beta: one neutron becomes a proton, an electron and an antineutrino fly off
    const bg = asm('beta', root, { title: "Decaimiento beta", sub: `¹⁴C → ¹⁴N + e⁻ + ν̄, Q = ${(M.QB * 1000).toFixed(0)} keV repartidos entre tres` });
    cluster(bg, 13, 6, 0.55, "Núcleo").position.set(xb, Y, 0);
    const nn = bead(bg, 0.2, 'paper', "El neutrón"), pp = bead(bg, 0.2, 'dark', "Ahora un protón");
    const el = bead(bg, 0.11, 'blue', "Electrón", 'hi'), nu = bead(bg, 0.07, 'dark', "Antineutrino", 'lo');
    // gamma: an excited nucleus settles and gives off a photon
    const gg = asm('gammad', root, { title: "Desintegración gamma", sub: `⁶⁰Ni* → ⁶⁰Ni + γ: fotones de ${M.CO60[0]} y ${M.CO60[1]} MeV` });
    const gn = cluster(gg, 34, 15, 0.82, "Núcleo excitado"); gn.position.set(xg, Y, 0);
    const gp = packet(gg, 'red', "Rayo gamma", { amp: 0.14 });
    // the beta spectrum: a continuous spread, not one line
    const B = graphBoard(root, { at: [X - 2.0, -3.6, 0], x: [0, 160], y: [0, 1.1], unit: [0.025, 2.6], grid: [20, 0.25], ticks: [50, 0.5] });
    const sg = asm('spectrum', root, { title: "Las energías de los electrones", sub: "una distribución continua hasta Q: una tercera partícula se lleva el resto" });
    const mx = Math.max(...Array.from({ length: 200 }, (_, i) => M.betaSpec(i / 200 * M.QB)));
    curve(B, sg, K => M.betaSpec(K / 1000) / mx, 0, M.QB * 1000, { r: 0.035, pal: 'blue', name: "Número de electrones contra K" });
    labels.push(mark('α', () => al.position.clone().add(V(0, 0.4, 0.2)), "vec blue"),
      { cls: 'mark', html: "e<sup>−</sup>", at: () => el.visible ? el.position.clone().add(V(0.25, 0.25, 0.2)) : null },
      { cls: 'mark', html: 'ν̄', at: () => nu.visible ? nu.position.clone().add(V(0.25, -0.25, 0.2)) : null },
      { cls: 'mark', html: 'γ', at: () => gp.visible ? gHead.clone().add(V(0, 0.35, 0)) : null },
      mark('α', () => V(xa, Y - 1.5, 0.3), 'ctick'), mark('β⁻', () => V(xb, Y - 1.5, 0.3), 'ctick'), mark('γ', () => V(xg, Y - 1.5, 0.3), 'ctick'),
      ...B.tickLabels({ xName: "<i>K</i> (keV)", yName: 'electrons', skipY: [0.5, 1] }),
      mark(`<i>Q</i> = ${(M.QB * 1000).toFixed(0)} keV`, () => B.P(M.QB * 1000 - 14, 0.2), 'tick'));
    const gHead = V();
    ups.push(s => {
      const t = M.moU(s.c), f = ends(t / MO.run, 0.05), w = Math.max(t - MO.hit, 0), on = t > MO.hit && f > 0.02;
      al.position.set(xa + 0.95 + 1.4 * w, Y + 0.3 + 0.3 * w, 0.1); al.visible = f > 0.02; al.scale.setScalar(Math.max(f, 1e-3));
      nn.position.set(xb + 0.45, Y + 0.25, 0.4); pp.position.copy(nn.position); nn.visible = !on && f > 0.02; pp.visible = on;
      el.visible = nu.visible = on;
      el.position.set(xb + 0.55 + 1.3 * w, Y + 0.35 + 0.9 * w, 0.4); nu.position.set(xb + 0.55 + 1.6 * w, Y + 0.15 - 0.95 * w, 0.4);
      gn.scale.setScalar((1 + (on ? 0 : 0.05 * Math.sin(TAU6 * t))) * Math.max(f, 1e-3));
      gp.visible = on && w < 3; if (gp.visible) { gHead.set(xg + 0.9 + 1.8 * w, Y + 0.2 + 0.6 * w, 0.2); gp.set(gHead, tmp.set(0.95, 0.31, 0), Math.min(1.3, 1.9 * w + 0.01), 0.22, -w * 18); }
    });
  }

  // ---------- 6.5 fission of uranium-235, and fusion of deuterium and tritium ----------
  {
    const X = ST.fission, FI = M.FI, P = V(X - 3.0, 0.8, 0), Q = V(X + 3.4, 0.8, 0);
    const ug = asm('uranium', root, { title: "Uranio-235", sub: "un neutrón lento basta para dividirlo" });
    const un = cluster(ug, 60, 24, 1.15, "²³⁵U (dibujado con menos nucleones)"); un.position.copy(P);
    const ng = asm('neutrons', root, { title: "Neutrones", sub: "entra uno, salen unos 2.5 en promedio: una reacción en cadena" });
    const nin = bead(ng, 0.17, 'paper', "Neutrón incidente");
    const nout = [0, 1, 2].map(() => bead(ng, 0.17, 'paper', "Neutrón liberado"));
    const fg = asm('fragments', root, { title: "Fragmentos de fisión", sub: `¹⁴¹Ba + ⁹²Kr salen disparados con la mayor parte de los ${M.QF.toFixed(0)} MeV` });
    const ba = cluster(fg, 36, 14, 0.95, '¹⁴¹Ba'), kr = cluster(fg, 24, 10, 0.8, '⁹²Kr');
    const dg = asm('fusion', root, { title: "Fusión: D + T", sub: `²H + ³H → ⁴He + n, Q = ${M.QDT.toFixed(1)} MeV` });
    const de = cluster(dg, 2, 1, 0.14, "Deuterón"), tr = cluster(dg, 3, 1, 0.18, "Tritón");
    const he = cluster(dg, 4, 2, 0.2, 'Helium-4'), fn = bead(dg, 0.17, 'paper', "Neutrón rápido, 14.1 MeV");
    const fl = part(root, ball, { tone: 'faint', name: "Energía liberada", mat: shadeMat('red', { opacity: 0.3 }) }); fl.userData.noEdge = true; fl.userData.home = null;
    const nd = [V(1, 0.5, 0), V(-0.3, 1, 0), V(0.2, -1, 0)].map(v => v.normalize());
    labels.push(mark('²³⁵U', () => P.clone().add(V(0, 1.5, 0.2)), 'vec'),
      { cls: 'tick', html: "Ba", at: () => ba.visible ? ba.position.clone().add(V(0, 1.2, 0.2)) : null }, { cls: 'tick', html: "Kr", at: () => kr.visible ? kr.position.clone().add(V(0, -1.1, 0.2)) : null },
      { cls: 'tick', html: 'D', at: () => de.visible ? de.position.clone().add(V(0, 0.45, 0.2)) : null }, { cls: 'tick', html: 'T', at: () => tr.visible ? tr.position.clone().add(V(0, 0.5, 0.2)) : null },
      { cls: 'tick', html: "⁴He, 3.5 MeV", at: () => he.visible ? he.position.clone().add(V(0, 0.5, 0.2)) : null }, { cls: 'tick', html: "n, 14.1 MeV", at: () => fn.visible ? fn.position.clone().add(V(0, -0.45, 0.2)) : null });
    ups.push(s => {
      const t = M.fiU(s.c), f = ends(t / FI.run, 0.04), sz = Math.max(f, 1e-3), w = Math.max(t - FI.hit, 0), split = t > FI.hit + 0.6;
      nin.visible = t < FI.hit && f > 0.02; nin.position.copy(P).add(V(-1.4 - 2.2 * (FI.hit - t), 0, 0)); nin.scale.setScalar(0.17 * sz);
      // the struck nucleus wobbles into a dumbbell, then splits
      un.visible = !split && f > 0.02; const st = t > FI.hit ? M.smooth(0, 0.6, w) : 0; un.scale.set((1 + 0.35 * st) * sz, (1 - 0.2 * st) * sz, (1 - 0.2 * st) * sz);
      const v = Math.max(w - 0.6, 0);
      ba.visible = kr.visible = split && f > 0.02 && t < FI.fuse - 1.5;
      ba.position.copy(P).add(V(-0.55 - 0.8 * v, 0.15 + 0.35 * v, 0)); kr.position.copy(P).add(V(0.55 + 1.1 * v, -0.15 - 0.45 * v, 0));
      nout.forEach((m, i) => { m.visible = split && f > 0.02 && t < FI.fuse - 1.5; m.position.copy(P).addScaledVector(nd[i], 0.6 + 2.2 * v); m.scale.setScalar(0.17 * sz); });
      // fusion: D and T approach, touch, and become He-4 and a neutron
      const u = t - FI.fuse, fused = u > 0;
      de.visible = tr.visible = !fused && t > FI.fuse - 3 && f > 0.02;
      de.position.copy(Q).add(V(-0.3 - 0.9 * Math.max(-u, 0), 0, 0)); tr.position.copy(Q).add(V(0.3 + 0.9 * Math.max(-u, 0), 0, 0));
      he.visible = fn.visible = fused && f > 0.02;
      he.position.copy(Q).add(V(-0.35 * u, 0.25 * u, 0)); fn.position.copy(Q).add(V(1.3 * u, -0.95 * u, 0)); fn.scale.setScalar(0.17 * sz); he.scale.setScalar(sz);
      const qa = (t - FI.hit - 0.6) / 0.8, qb = u / 0.8, q = qa > 0 && qa < 1 ? qa : qb > 0 && qb < 1 ? qb : -1;
      fl.visible = q >= 0; fl.position.copy(qa > 0 && qa < 1 ? P : Q); fl.scale.setScalar(0.4 + 1.6 * q); fl.material.uniforms.uOpacity.value = 0.35 * (1 - q);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
const TAU6 = Math.PI * 2 * 3;
