// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is the electron's ground state (1s) and the electron itself; blue is what changes it or what is
// read off it (a photon taken in, Lz, the 2s and 2p states); dark and ink are the rest.
import * as THREE from 'three';
import { graphBoard, curve, region, rod, setRod, V } from '../kit.js';
import { part, arrow, setArrow } from '../engine/parts.js';
import { mark, live, bead, dashes, photon, rungs, swarm } from '../waves.js';
import * as M from './model.js';

export const ST = { orbitals: 0, angmom: 30, levels: 60, radial: 90 };
const TAU = Math.PI * 2;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [], tmp = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });
  const ring = (g, c, r, o) => part(g, new THREE.TorusGeometry(r, o.r || 0.018, 8, 96), { ...o, pos: c, rot: [Math.PI / 2, 0, 0] });

  // ---------- 6.5 orbitals: where the electron may be found, as a cloud of points ----------
  {
    const X = ST.orbitals, dotGeo = new THREE.SphereGeometry(1, 8, 6);
    const SPEC = [
      ['s1', 'red', X - 5.6, 0.42, '1s', "n = 1, ℓ = 0, m = 0", 2],
      ['p2', 'blue', X - 1.2, 0.24, '2p', "n = 2, ℓ = 1, m = 0", 5],
      ['d3', 'dark', X + 4.6, 0.16, '3d', "n = 3, ℓ = 2, m = 0", 10],
    ];
    const ng = asm('nuclei', root, { title: "El protón", sub: "en el centro, cerca de 1/60 000 del tamaño de la nube" });
    for (const [key, pal, cx, k, nm, qn, bar] of SPEC) {
      const g = asm(key, root, { title: `El estado ${nm}`, sub: qn });
      const sw = swarm(g, dotGeo, M.CLOUD_N, { pal, tone: 'mid', name: `${nm}: lugares donde puede encontrarse el electrón`, r: 5 });
      bead(ng, 0.09, 'ink', "Protón", 'hi').position.set(cx, 0, 0);
      dashes(ng, V(cx, -k * 24 * 0.95, 0), V(cx, k * 24 * 0.95, 0), 30);
      const y0 = -4.2, x0 = cx - bar * k / 2;
      setRod(rod(ng, { r: 0.02, pal: 'ink', name: "Escala gráfica" }), V(x0, y0, 0), V(x0 + bar * k, y0, 0));
      labels.push(mark(nm, () => V(cx, 4.4, 0)), mark(`${bar} <i>a</i><sub>0</sub>`, () => V(cx, y0 - 0.5, 0), 'tick'));
      const pts = M.CLOUDS[key];
      ups.push(s => {
        const a = M.orbTurn(s.c), c = Math.cos(a), sn = Math.sin(a);
        sw.begin();
        for (const [x, y, z] of pts) sw.put(cx + k * (x * c - y * sn), k * z, k * (x * sn + y * c), 0.032);
        sw.end();
      });
    }
    labels.push(mark("<i>z</i>", () => V(X - 0.9, 3.5, 0), 'tick'));
  }

  // ---------- 6.2 angular momentum: ℓ = 2 has five allowed tilts, Lz = mħ ----------
  {
    const X = ST.angmom, U = 1.35, O = V(X, -0.6, 0), L = M.L_MAG;
    const ag = asm('zaxis', root, { title: "El eje z", sub: "la única dirección que puede fijarse con precisión" });
    setArrow(arrow(ag, 'ink', { r: 0.03, head: 0.24, headR: 0.1, name: "eje z" }), V(X, O.y - (L + 0.5) * U, 0), V(0, (2 * L + 1.1) * U, 0));
    const cg = asm('cones', root, { title: "Los cinco conos permitidos", sub: "Lz = 2ħ, ħ, 0, −ħ, −2ħ; |L| = √6 ħ en todos" });
    M.CONES.forEach(({ m }) => ring(cg, [O.x, O.y + m * U, 0], Math.sqrt(L * L - m * m) * U, { pal: 'dark', tone: 'lo', name: `Cono m = ${m}`, r: 0.016 }));
    const sph = Array.from({ length: 97 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 96; return V(O.x + Math.cos(a) * L * U, O.y + Math.sin(a) * L * U, 0); });
    part(cg, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sph), 120, 0.01, 6), { pal: 'dark', tone: 'lo', name: "|L| = √6 ħ" });
    const lg = asm('lvec', root, { title: "El momento angular L", sub: "longitud √6 ħ, girando alrededor de su cono" });
    const lv = arrow(lg, 'red', { r: 0.05, head: 0.3, headR: 0.13, name: 'L' });
    const zg = asm('lz', root, { title: "Su componente z", sub: "Lz = mħ: precisa, mientras que Lx y Ly no lo son" });
    const lz = rod(zg, { r: 0.06, pal: 'blue', name: "Lz" });
    const drop = rod(zg, { r: 0.01, pal: 'dark', tone: 'lo', name: "Proyección" });
    labels.push(...M.CONES.map(({ m }) => mark(`<i>m</i> = ${m < 0 ? '−' : ''}${Math.abs(m)}`, () => V(O.x + Math.sqrt(L * L - m * m) * U + 0.9, O.y + m * U, 0), 'tick')),
      mark("<i>z</i>", () => V(X + 0.4, O.y + (L + 0.75) * U, 0)),
      { cls: 'vec red', html: "<b>L</b>", at: () => { const m = M.angM(cur), a = M.angPhi(cur), r = Math.sqrt(L * L - m * m); return V(O.x + r * U * Math.cos(a) * 1.15, O.y + m * U + 0.35, r * U * Math.sin(a) * 1.15); } },
      live(() => V(X - 4.4, O.y + 3.9, 0), () => { const m = M.angM(cur); return `<i>L<sub>z</sub></i> = ${m < 0 ? '−' : ''}${Math.abs(m) === 1 ? '' : Math.abs(m)}${m === 0 ? '0' : 'ħ'}`; }));
    ups.push(s => {
      const m = M.angM(s.c), a = M.angPhi(s.c), r = Math.sqrt(L * L - m * m) * U;
      const tip = V(O.x + r * Math.cos(a), O.y + m * U, r * Math.sin(a));
      setArrow(lv, O, tmp.copy(tip).sub(O));
      setRod(lz, V(O.x, O.y, 0.001), V(O.x, O.y + m * U + (m === 0 ? 0.001 : 0), 0.001));
      setRod(drop, tip, V(O.x, tip.y, 0));
    });
  }

  // ---------- 6.3 energy levels: −13.6 eV/n², columns by ℓ, and the photons of each jump ----------
  {
    const X = ST.levels;
    const B = graphBoard(root, { at: [X - 3.6, 4.0, 0], x: [-0.7, 3.7], y: [-14.4, 0.8], unit: [2.2, 0.55], grid: [1, 1], ticks: [1, 2], axes: false });
    const lg = asm('levels6', root, { title: "Los niveles de energía", sub: "Eₙ = −13.6 eV/n², igual para todo ℓ" });
    const list = [];
    for (let n = 1; n <= 5; n++) for (let l = 0; l < Math.min(n, 4); l++) list.push([M.LEV[n - 1], l - 0.38, l + 0.38, `${n}${'spdf'[l]}, ${M.LEV[n - 1].toFixed(2)} eV`]);
    rungs(B, lg, list, { r: 0.02 });
    const ig = asm('ionize', root, { title: "Ionización", sub: "E = 0: el electrón está libre" });
    dashes(ig, B.P(-0.6, 0, 0.04), B.P(3.6, 0, 0.04), 40);
    const eg = asm('electron6', root, { title: "El electrón", sub: "saltos entre niveles, con ℓ cambiando en uno cada vez" });
    const el = bead(eg, 0.17, 'red', "Electrón", 'hi');
    const pg = asm('photons6', root, { title: "Los fotones", sub: "cada uno lleva la diferencia de energía, hf = Eᵢ − E_f" });
    const pin = photon(pg, 'blue', "Fotón absorbido"), pout = photon(pg, 'red', "Fotón emitido");
    const drawn = lam => 0.32 * Math.sqrt(lam / 656);   // the drawn wavelength: longer for longer light, squeezed to fit
    const at = (n, l) => B.P(l, M.LEV[n - 1], 0.2);
    labels.push(...[0, 1, 2, 3].map(l => ({ cls: 'tick', html: 'spdf'[l], at: () => B.P(l, 0.75) })),
      ...[1, 2, 3, 4].map(n => mark(`<i>n</i> = ${n}`, () => B.P(-0.68, M.LEV[n - 1] + (n === 1 ? 0 : 0.06)), 'tick')),
      mark(`−${M.ION.toFixed(1)} eV`, () => B.P(-0.68, M.LEV[0] - 0.9), 'tick'), mark("0 eV", () => B.P(-0.68, 0.45), 'tick'),
      live(() => B.P(2.6, -10.0), () => { const t = M.specAt(cur), [a, b] = [t.from, t.to]; const lam = M.HC / Math.abs(M.hEr(a[0]) - M.hEr(b[0])); return `${a[0]}${'spdf'[a[1]]} → ${b[0]}${'spdf'[b[1]]}<br>${lam < 1000 ? lam.toFixed(1) : lam.toFixed(0)} nm`; }));
    ups.push(s => {
      const t = M.specAt(s.c), [a, b] = [t.from, t.to];
      const p = at(a[0], a[1]).lerp(at(b[0], b[1]), t.u);
      el.position.copy(p);
      const lam = M.HC / Math.abs(M.hEr(a[0]) - M.hEr(b[0])), d = tmp.set(1, 0, 0);
      pin.visible = t.absorb && t.w < M.SPEC.jump[0];
      if (pin.visible) pin.set(p.clone().addScaledVector(d, -5.5 * (1 - t.w / M.SPEC.jump[0])), d, 1.8, drawn(lam), 0, 0.2);
      pout.visible = !t.absorb && t.w > M.SPEC.jump[1] - 0.1;
      if (pout.visible) pout.set(at(b[0], b[1]).addScaledVector(d, 0.3 + 4.2 * (t.w - M.SPEC.jump[1] + 0.1) / (M.SPEC.step - M.SPEC.jump[1])), d, 1.8, drawn(lam), 0, 0.2);
    });
  }

  // ---------- 6.4 radial probability: P(r) = r²R², where the electron is, by distance ----------
  {
    const X = ST.radial;
    const B = graphBoard(root, { at: [X - 5.4, -3.0, 0], x: [0, 14], y: [0, 0.6], unit: [0.76, 9], grid: [1, 0.1], ticks: [2, 0.1], axes: true });
    const cols = { '1s': 'red', '2s': 'blue', '2p': 'dark', '3d': 'ink' }, keys = { '1s': 'r1s', '2s': 'r2s', '2p': 'r2p', '3d': 'r3d' };
    for (const [n, l, nm] of M.STATES.filter(st => cols[st[2]])) {
      const g = asm(keys[nm], root, { title: `P(r) para ${nm}`, sub: `n = ${n}, ℓ = ${l}: ${n - l - 1} nodo${n - l - 1 === 1 ? '' : 's'} de tipo radial` });
      curve(B, g, r => M.hP(n, l, r), 0, 14, { r: nm === '1s' ? 0.04 : 0.028, pal: cols[nm], tone: nm === '1s' ? 'hi' : 'mid', name: `P(r), ${nm}` });
    }
    const ag = asm('inside', root, { title: "La probabilidad de que esté más cerca que r", sub: "el área bajo la curva de 1s" });
    const rg = region(B, ag, { pal: 'red', opacity: 0.3, name: 'P(within r)' });
    const mk = rod(ag, { r: 0.022, pal: 'red', name: 'r' });
    const mg = asm('mean1s', root, { title: "La distancia promedio", sub: "⟨r⟩ = 1.5 a₀ en 1s, aunque el pico está en a₀" });
    setRod(rod(mg, { r: 0.02, pal: 'ink', name: "⟨r⟩ = 1.5 a₀" }), B.P(M.MEAN_1S, 0, 0.06), B.P(M.MEAN_1S, 0.57, 0.06));
    dashes(mg, B.P(M.PEAK_1S, 0, 0.06), B.P(M.PEAK_1S, M.hP(1, 0, 1), 0.06), 14);
    labels.push(mark("<i>r</i> / <i>a</i><sub>0</sub>", () => B.P(14.6, -0.02), 'tick'), mark("<i>P</i>(<i>r</i>)", () => B.P(0.3, 0.64), 'tick'),
      ...[2, 4, 6, 8, 10, 12, 14].map(r => ({ cls: 'tick', html: `${r}`, at: () => B.P(r, -0.035) })),
      { cls: 'vec red', html: '1s', at: () => B.P(1.3, 0.57) }, { cls: 'vec blue', html: '2s', at: () => B.P(5.6, 0.23) },
      mark('2p', () => B.P(3.2, 0.23), 'tick'), mark('3d', () => B.P(9.4, 0.13), 'tick'),
      mark('node', () => B.P(M.NODE_2S, 0.06), 'tick'), mark("⟨<i>r</i>⟩", () => B.P(M.MEAN_1S + 0.25, 0.6), 'tick'),
      live(() => B.P(9.5, 0.45), () => { const r = M.radR(cur); return `<i>P</i>(<i>r</i> &lt; ${r.toFixed(1)} <i>a</i><sub>0</sub>) = ${M.cumP(1, 0, r).toFixed(2)}`; }));
    ups.push(s => {
      const r = Math.max(M.radR(s.c), 1e-3);
      rg.set(() => 0, x => M.hP(1, 0, x), 0, r);
      setRod(mk, B.P(r, 0, 0.07), B.P(r, Math.max(M.hP(1, 0, r), 0.004), 0.07));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
