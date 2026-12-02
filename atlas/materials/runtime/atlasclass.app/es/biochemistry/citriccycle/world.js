// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Atoms from ../molecules.js; graph paper from ../kit.js. Colour code: red is the acetyl group's carbons (followed
// round the cycle) and the regulated steps; blue is energy captured (NADH, FADH₂, GTP). Carbon lost as CO₂ is ink.
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { atom } from '../molecules.js';
import * as M from './model.js';

export const ST = { pdh: 0, cycle: 28, dg: 56, beta: 84 };
const TAU = 2 * Math.PI;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const free = m => { m.userData.home = null; return m; };
const ball = (parent, r, pal, name, tone = 'mid') => free(part(parent, new THREE.SphereGeometry(r, 18, 12), { pal, tone, name }));
// a CO₂ molecule as its own group, the O=C=O along x
function co2(parent) {
  const g = new THREE.Group(); parent.add(g);
  atom(g, 'C', [0, 0, 0], { scale: 0.7, name: "CO₂" }); atom(g, 'O', [-0.42, 0, 0], { scale: 0.7, name: "CO₂" }); atom(g, 'O', [0.42, 0, 0], { scale: 0.7, name: "CO₂" });
  return g;
}
const chip = (parent, name) => { const g = new THREE.Group(); parent.add(g); part(g, box(1.1, 0.45, 0.2, 0.08), { pal: 'blue', tone: 'hi', name }); return g; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 5.1 pyruvate dehydrogenase: pyruvate loses CO₂, its acetyl goes onto coenzyme A ----------
  {
    const X = ST.pdh;
    const py = asm('pyruvate', root, { title: "Piruvato", sub: "tres carbonos: carboxilo, ceto, metilo" });
    const cx = free(new THREE.Group()); py.add(cx);     // the carboxyl carbon and its two oxygens: becomes CO₂
    atom(cx, 'C', [0, 0, 0], { name: "Carbono carboxilo" }); atom(cx, 'O', [0.35, 0.5, 0], { name: "Oxígeno" }); atom(cx, 'O', [0.35, -0.5, 0], { name: "Oxígeno" });
    const ac = free(new THREE.Group()); py.add(ac);     // the acetyl: keto carbon (with its O) and methyl carbon
    atom(ac, 'C', [0, 0, 0], { pal: 'red', name: "Carbono ceto (C-1 del acetilo)" }); atom(ac, 'O', [0, 0.6, 0], { name: "Oxígeno" }); atom(ac, 'C', [-0.75, -0.2, 0], { pal: 'red', name: "Carbono metilo (C-2 del acetilo)" });
    const coa = asm('coa', root, { title: "Coenzima A", sub: "su tiol (–SH) lleva el acetilo como tioéster" });
    part(coa, cyl(0.12, 4.2, 12), { pal: 'dark', pos: [X + 3.2, -1.8, 0], rot: [0, 0, Math.PI / 2], name: "Coenzima A (pantotenato, nucleótido de adenina)" });
    atom(coa, 'S', [X + 1.0, -1.8, 0], { name: "Azufre del tiol" });
    const ec = asm('complex', root, { title: "Complejo de la piruvato deshidrogenasa", sub: "tres enzimas, cinco cofactores, una sola máquina" });
    const shell = part(ec, new THREE.SphereGeometry(2.6, 32, 20), { pos: [X, 0, -0.8], tone: 'faint', name: "E1, E2, E3", mat: undefined });
    shell.material = shell.material.clone(); shell.material.transparent = true; shell.material.uniforms.uOpacity.value = 0.18; shell.material.depthWrite = false;
    const nad = asm('nad', root, { title: "NAD⁺ → NADH", sub: "los dos electrones de la oxidación" });
    const nOx = ball(nad, 0.36, 'paper', 'NAD⁺', 'hi'), nRed = ball(nad, 0.36, 'blue', 'NADH', 'hi');
    const out = asm('co2', root, { title: "CO₂", sub: "el carbono carboxilo del piruvato, liberado" });
    const C0 = V(X - 0.2, 0.6, 0), A0 = V(X + 0.6, 0.6, 0), S = V(X + 1.0 - 0.75, -1.4, 0);
    const label = co2(out); label.visible = false;
    let u = 0;
    labels.push(live(() => cx.position.clone().add(V(-0.6, 0.9, 0)), () => u < 0.3 ? "COO<sup>−</sup>" : "CO<sub>2</sub>"), live(() => ac.position.clone().add(V(0.7, 1.1, 0)), () => u < 0.55 ? 'acetyl' : 'acetyl-CoA', "vec red"),
      mark('CoA–SH', () => V(X + 3.4, -2.5, 0)), live(() => nOx.position.clone().add(V(0, 0.65, 0)), () => u < 0.6 ? "NAD<sup>+</sup>" : 'NADH', "vec blue"),
      mark("piruvato + CoA + NAD<sup>+</sup> → acetil-CoA + CO<sub>2</sub> + NADH", () => V(X, 3.4, 0)));
    ups.push(({ c }) => {
      u = M.pdhU(c);
      const off = M.smooth(0.25, 0.5, u) * (1 - M.smooth(0.9, 1, u)), on = M.smooth(0.5, 0.8, u) * (1 - M.smooth(0.9, 1, u));
      cx.position.copy(C0).add(V(-2.2 * off, 2.0 * off, 0.6 * off)); cx.rotation.z = off * 1.5;
      ac.position.lerpVectors(A0, S, on);
      const n = M.smooth(0.55, 0.65, u) * (1 - M.smooth(0.9, 1, u));
      nOx.position.set(X + 2.6, 1.6, 0.4); nRed.position.copy(nOx.position); nOx.visible = n < 0.5; nRed.visible = n >= 0.5;
    });
  }

  // ---------- 5.2 to 5.5 the cycle: eight stations; the carbons go round ----------
  {
    const X = ST.cycle, R0 = 3.6, n = M.CYCLE.length;
    const ang = k => Math.PI / 2 - k * TAU / n, at = (k, r = R0) => V(X + r * Math.cos(ang(k)), r * Math.sin(ang(k)), 0);
    const st = asm('stations', root, { title: "Los ocho intermediarios", sub: "el oxaloacetato se regenera al final de cada vuelta" });
    part(st, new THREE.TorusGeometry(R0, 0.05, 8, 128), { pal: 'dark', pos: [X, 0, 0], name: "El ciclo" });
    M.CYCLE.forEach((s, k) => {
      part(st, cyl(0.42, 0.14, 24), { pal: 'board', tone: 'lo', pos: at(k).toArray(), rot: [Math.PI / 2, 0, 0], name: s[0] });
      const o = at(k, R0 + 1.25); labels.push(mark(`${s[0]} <span class="tick">(C<sub>${s[1]}</sub>)</span>`, () => o, 'board'));
    });
    const cg = asm('carbons', root, { title: "Los carbonos", sub: "rojo: carbonos del acetilo de esta vuelta; tinta: los del oxaloacetato" });
    const Cs = Array.from({ length: 6 }, (_, j) => ball(cg, 0.17, 'ink', "Carbono (del oxaloacetato)"));
    const Rs = Array.from({ length: 2 }, () => ball(cg, 0.17, 'red', "Carbono (del acetil-CoA)", 'hi'));
    const outG = asm('outputs', root, { title: "Lo que desprende una vuelta", sub: "2 CO₂, 3 NADH, 1 FADH₂, 1 GTP" });
    const gas = [2, 3].map(k => ({ k, g: co2(outG) }));
    const chips = M.CYCLE.map((s, k) => s[4] && !/acetyl/.test(s[4]) ? { k, g: chip(outG, s[4]), name: s[4].split(',')[0] } : null).filter(Boolean);
    const ctl = asm('control', root, { title: "Los pasos regulados", sub: "citrato sintasa, isocitrato deshidrogenasa y α-cetoglutarato deshidrogenasa" });
    M.CONTROL.forEach(k => { const a = at(k).lerp(at(k + 1), 0.5); part(ctl, new THREE.TorusGeometry(0.5, 0.06, 8, 40), { pal: 'red', tone: 'hi', pos: a.toArray(), name: M.CYCLE[k][2] }); });
    ctl.visible = false;
    const tmp = V();
    let k = 0, u = 0;
    labels.push(live(() => V(X - 1.6, R0 + 2.5, 0), () => k === 0 && u < 0.6 ? 'acetyl-CoA' : '', "vec red"),
      ...chips.map(ch => live(() => ch.g.position.clone().add(V(0, 0.45, 0)), () => ch.g.visible ? ch.name : '', "vec blue")),
      live(() => V(X, 0, 0), () => `paso ${k + 1}<br>${M.CYCLE[k][2]}`));
    ups.push(({ c }, look) => {
      ctl.visible = (look?.ctl ?? 0) > 0.5;
      const a = M.cycAt(c); k = Math.min(Math.floor(a), n - 1); u = M.smooth(0.2, 0.8, a - k);
      tmp.copy(at(k)).lerp(at((k + 1) % n), u);
      // carbons on the token: ink ones (oxaloacetate's) lose one at step 3 and one at step 4; red ones join at step 1
      const nInk = k < 2 ? 4 : k === 2 ? (u < 0.5 ? 4 : 3) : k === 3 ? (u < 0.5 ? 3 : 2) : 2;
      const redIn = k === 0 ? u : 1;
      const tot = nInk + 2;
      Cs.forEach((b, j) => { b.visible = j < nInk; b.position.copy(tmp).add(V((j - (tot - 1) / 2) * 0.38, 0.1 * (j % 2 ? 1 : -1), 0.3)); });
      Rs.forEach((b, j) => { const home = tmp.clone().add(V((nInk + j - (tot - 1) / 2) * 0.38, 0.1 * ((nInk + j) % 2 ? 1 : -1), 0.3)); b.position.copy(V(X - 1.6 + j * 0.38, R0 + 2.0, 0.3)).lerp(home, redIn); });
      for (const G of gas) { const on = k === G.k && u > 0.45; const f = on ? M.smooth(0.45, 1, u) : 0; G.g.visible = on; G.g.position.copy(at(G.k).lerp(at(G.k + 1), 0.5)).multiplyScalar(1).sub(V(X, 0, 0)).multiplyScalar(1 + 0.55 * f).add(V(X, 0, 0.5)); }
      for (const ch of chips) { const on = k === ch.k && u > 0.4; const f = on ? M.smooth(0.4, 1, u) : 0; ch.g.visible = on; ch.g.position.copy(at(ch.k).lerp(at(ch.k + 1), 0.5)).sub(V(X, 0, 0)).multiplyScalar(0.85 - 0.25 * f).add(V(X, 0, 0.6)); }
    });
  }

  // ---------- 5.4 ΔG°′ of each step ----------
  {
    const X = ST.dg, n = M.CYCLE.length;
    const B = graphBoard(root, { at: [X - 4, 0.5, 0], x: [0, n], y: [-35, 35], unit: [1, 0.09], grid: [1, 5], ticks: [100, 10] });
    const pair = asm('pair', root, { title: "El último paso y el primero", sub: "la malato DH, cuesta arriba; la citrato sintasa la arrastra" });
    const rest = asm('steps', root, { title: "Los demás pasos", sub: "ΔG°′ de cada uno, kJ/mol" });
    const isPair = k => k === 0 || k === n - 1;
    bars(B, pair, 2, { pal: 'red', name: "Par acoplado" }).set(M.CYCLE.map((s, k) => isPair(k) ? [k + 0.15, k + 0.85, s[3]] : null).filter(Boolean));
    bars(B, rest, n, { pal: 'dark', name: "Paso" }).set(M.CYCLE.map((s, k) => isPair(k) ? null : [k + 0.15, k + 0.85, s[3] || 0.4]).filter(Boolean));
    labels.push(...M.CYCLE.map((s, k) => mark(`${k + 1}`, () => B.P(k + 0.5, s[3] >= 0 ? -3 : 3), 'tick')),
      ...M.CYCLE.map((s, k) => mark(`${s[3] > 0 ? '+' : s[3] < 0 ? '−' : ''}${Math.abs(s[3]).toFixed(1)}`, () => B.P(k + 0.5, s[3] + (s[3] >= 0 ? 3.5 : -3.5)), isPair(k) ? "vec red" : 'tick')),
      mark("Δ<i>G</i>′° (kJ/mol)", () => B.P(-0.2, 38), 'axis'), mark('step', () => B.P(n + 0.4, 0), 'axis'),
      mark(`suma ${M.sumDG0.toFixed(1)} kJ/mol`, () => V(X, -3.4, 0), 'board'));
  }

  // ---------- 5.6 β-oxidation: palmitate cut two carbons at a time ----------
  {
    const X = ST.beta, N = M.PALM.n;
    const ch = asm('chain', root, { title: "Palmitoil-CoA", sub: `${N} carbonos; cada ronda corta dos del extremo de CoA` });
    const Cb = Array.from({ length: N }, (_, i) => ball(ch, 0.2, 'ink', `Carbono ${N - i}`));
    const home = i => V(X - 4 + i * 0.5, 1.2 + (i % 2 ? 0.17 : -0.17), 0);
    const pile = d => V(X - 3.6 + d * 1.05, -1.6, 0);
    const ac = asm('acetylcoa', root, { title: "Acetil-CoA", sub: "dos carbonos cada uno, ocho en total: hacia el ciclo del ácido cítrico" });
    const Ab = Array.from({ length: N }, () => ball(ac, 0.2, 'red', "Carbono del acetilo", 'hi'));
    const ox = asm('carriers', root, { title: "FADH₂ y NADH", sub: "uno de cada uno por ronda" });
    const fad = Array.from({ length: M.rounds }, (_, d) => { const g = chip(ox, "FADH₂ + NADH"); g.scale.setScalar(0.75); g.position.set(X - 3.6 + d * 1.05, -3.0, 0); return g; });
    let d = 0;
    labels.push(live(() => home(Math.max(N - 2 * d - 1, 0)).add(V(0.8, 0.3, 0)), () => d < M.rounds ? '–CoA' : ''),
      live(() => V(X, 3.0, 0), () => `ronda ${Math.min(d + 1, M.rounds)} de ${M.rounds}`, 'board'),
      mark('acetyl-CoA', () => V(X + 5.3, -1.6, 0), "vec red"), mark("FADH<sub>2</sub> + NADH", () => V(X + 4.5, -3.0, 0), "vec blue"));
    ups.push(({ c }) => {
      d = M.palmDone(c); const u = M.smooth(0.3, 0.9, M.palmU(c)), last = d >= M.rounds;
      // round d cuts the two carbons at the CoA end into acetyl-CoA number d; the last round leaves two (numbers 6 and 7)
      const before = N - 2 * d, keep = last ? 0 : d === M.rounds - 1 ? 0 : before - 2;
      Cb.forEach((b, i) => { b.visible = i < keep; b.position.copy(home(i)); });
      Ab.forEach((b, j) => {
        const p = Math.floor(j / 2), w = j % 2, to = pile(p).add(V(w * 0.38 - 0.19, 0, 0));
        const moving = !last && (p === d || (d === M.rounds - 1 && p === M.rounds));
        b.visible = last || p < d || moving;
        if (moving) b.position.lerpVectors(home(p === M.rounds ? w : before - 2 + w), to, u); else b.position.copy(to);
      });
      fad.forEach((g, k) => { g.visible = k < d || (k === d && u > 0.5); });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
