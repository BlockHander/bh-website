// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: S phase, sister chromatids from one parent and the hits of cancer red; M phase, their sisters and
// cytochrome c blue; the M cyclin red, the S cyclin blue, the G1/S cyclin grey.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { V, TAU, mark, card, ball, grow, glass, capsule, rod, setRod, swarm, moving, prng } from '../cyto.js';
import * as M from './model.js';

export const ST = { clock: 0, cyclin: 24, spindle: 48, apop: 72, hits: 96 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 6.1: the cycle as a clock, and DNA per cell through it ----------
  {
    const X = ST.clock, C = V(X - 2.4, 0.2, 0), R = 2.3;
    card(root, [X, 0], [11, 7.2], -1);
    const gc = asm('cycle', root, { title: "El ciclo celular", sub: "G1 11 h, S 8 h, G2 4 h, M 1 h" });
    const pals = { G1: 'paper', S: 'red', G2: 'dark', M: 'blue' };
    M.PHASES.forEach(([n, h], i) => {
      const a0 = TAU * M.starts[i] / M.HOURS, arc = TAU * h / M.HOURS;
      const m = part(gc, new THREE.TorusGeometry(R, 0.32, 14, 64, arc - 0.03), { pal: pals[n], tone: 'mid', name: `${n}: ${h} h` });
      m.position.copy(C); m.rotation.z = Math.PI / 2 - a0 - arc;   // clockwise from the top
      const mid = Math.PI / 2 - a0 - arc / 2;
      labels.push(mark(n, () => C.clone().add(V((R + 0.85) * Math.cos(mid), (R + 0.85) * Math.sin(mid), 0)), 'board'));
    });
    const hand = rod(gc, { r: 0.07, pal: 'ink', tone: 'hi', name: "Ahora" });
    part(gc, new THREE.SphereGeometry(0.16, 16, 10), { pal: 'ink', tone: 'hi', name: "Cubo", pos: C.toArray() });
    const B = graphBoard(root, { at: [X + 1.4, -2.2, 0], x: [0, 24], y: [0, 4.5], unit: [0.16, 0.9], grid: [2, 1], ticks: [6, 1] });
    const gd = asm('dna', root, { title: "ADN por célula", sub: "2C en G1, se duplica durante S, 4C en G2 y M" });
    const tr = liveCurve(B, gd, { pal: 'red', name: "Contenido de ADN (C)", r: 0.035 });
    const pd = dot(gd, { pal: 'ink', r: 0.09, name: "Ahora" }); moving(pd);
    labels.push(...B.tickLabels({ xName: 'hours', yName: "ADN (C)" }));
    ups.push(st => {
      const h = M.hourAt(st.c), a = Math.PI / 2 - TAU * h / M.HOURS;
      setRod(hand, C, C.clone().add(V((R - 0.5) * Math.cos(a), (R - 0.5) * Math.sin(a), 0.1)));
      tr.set(M.dnaAt, 0, Math.max(h, 0.02)); putAt(B, pd, h, M.dnaAt(h), 0.08);
    });
  }

  // ---------- 6.2 cyclin levels through one cycle, and the hour hand sweeping them ----------
  {
    const X = ST.cyclin;
    card(root, [X, 0], [11, 7], -1);
    const B = graphBoard(root, { at: [X - 4.6, -2.4, 0], x: [0, 24], y: [0, 1.2], unit: [0.38, 3.6], grid: [1, 0.2], ticks: [6, 0.5] });
    const pals = ['dark', 'blue', 'red'], keys = ['cycE', 'cycA', 'cycB'];
    const dots = M.CYCLINS.map((cy, i) => {
      const g = asm(keys[i], root, { title: cy.name, sub: `pareja: ${cy.cdk}` });
      curve(B, g, cy.at, 0, 24, { pal: pals[i], name: cy.name, n: 400 });
      const d = dot(g, { pal: pals[i], r: 0.11, name: `${cy.name} ahora` }); moving(d); return d;
    });
    const gn = asm('nowLine', root, { title: "Ahora", sub: "la hora del ciclo" });
    const now = rod(gn, { r: 0.025, pal: 'ink', tone: 'mid', name: "Ahora" });
    M.starts.slice(1, 4).forEach(s => { const m = rod(root, { r: 0.012, pal: 'dark', tone: 'faint', name: "Frontera de fase" }); setRod(m, B.P(s, 0, 0.01), B.P(s, 1.2, 0.01)); });
    labels.push(...B.tickLabels({ xName: 'hours', yName: 'level' }), ...M.PHASES.map(([n], i) => mark(n, () => B.P((M.starts[i] + M.starts[i + 1]) / 2, 1.12), 'tick')),
      mark("ciclina E", () => B.P(11.3, 1.06), 'tick'), mark("ciclina A", () => B.P(17, 1.06), 'tick'), mark("ciclina B", () => B.P(20.5, 0.75), 'tick'));
    ups.push(st => { const h = M.hourAt(st.c); setRod(now, B.P(h, 0, 0.05), B.P(h, 1.2, 0.05)); M.CYCLINS.forEach((cy, i) => putAt(B, dots[i], h, cy.at(h), 0.1)); });
  }

  // ---------- 6.3 mitosis: capture, the checkpoint waiting on one pair, anaphase, cytokinesis ----------
  {
    const X = ST.spindle, n = M.MIT.pairs, P = [V(X - 3.4, 0, 0), V(X + 3.4, 0, 0)];
    card(root, [X, 0], [11, 7], -2);
    const gcell = asm('mcell', root, { title: "La célula en división", sub: "un anillo contráctil de actina y miosina la estrangula en dos" });
    const cell = moving(part(gcell, new THREE.SphereGeometry(1, 40, 28), { pal: 'paper', tone: 'faint', name: "Célula", mat: glass('paper', 0.18) }));
    const ringM = moving(part(gcell, new THREE.TorusGeometry(1, 0.08, 10, 48).rotateY(Math.PI / 2), { pal: 'ink', tone: 'hi', name: "Anillo contráctil" }));
    const gp = asm('poles', root, { title: "Polos del huso", sub: "centrosomas en cada extremo" });
    P.forEach(p => ball(gp, 'ink', 0.3, "Polo del huso (centrosoma)", 'hi').position.copy(p));
    const gch = asm('chromosomes', root, { title: "Cromátidas hermanas", sub: "unidas por cohesina hasta la anafase" });
    const rand = prng(9), start = Array.from({ length: n }, () => V(X - 1 + 2 * rand(), -1 + 2 * rand(), -0.5 + rand()));
    const sis = Array.from({ length: n }, (_, k) => [0, 1].map(s => { const m = capsule(gch, s ? 'blue' : 'red', 0.13, 0.7, `Cromátida hermana ${s + 1} del par ${k + 1}`, 'hi'); m.rotation.z = Math.PI / 2; moving(m); return m; }));
    const gf = asm('fibers', root, { title: "Microtúbulos del cinetocoro", sub: "de cada polo al cinetocoro de una hermana" });
    const fib = Array.from({ length: n * 2 }, () => rod(gf, { r: 0.025, pal: 'dark', tone: 'mid', name: "Microtúbulo del cinetocoro" }));
    const gk = asm('checkpoint', root, { title: "El punto de control del huso", sub: "un solo cinetocoro sin unir frena la anafase (Mad2)" });
    const flag = ball(gk, 'ink', 0.12, "Cinetocoro sin unir: señal de Mad2", 'hi');
    labels.push({ ...mark('', () => V(X, 3.1, 0), 'board'), text: () => M.mitStep(cur) });
    let cur = 0;
    ups.push(st => {
      cur = st.c; const u = M.phase(st.c, M.MIT.run), S = M.MSPLIT;
      const cap = M.smooth(S[1], S[2], u), align = M.smooth(S[1] + 0.04, S[2] + 0.04, u), late = M.smooth(S[2] + 0.06, S[3], u), sep = M.smooth(S[4], S[5] - 0.06, u), cyto = M.smooth(S[5], S[6] - 0.08, u);
      const fade = 1 - M.smooth(0.96, 1, u);
      cell.position.set(X, 0, 0); cell.scale.set(4.1 + 0.4 * sep, 2.6 * (1 - 0.15 * cyto), 2.2);
      ringM.position.set(X, 0, 0); ringM.scale.set(1, 2.6 * (1 - 0.9 * cyto), 2.2 * (1 - 0.9 * cyto)); ringM.visible = cyto > 0.02;
      sis.forEach((pair, k) => {
        const lag = k === n - 1, al = lag ? late : align, mid = V(X, -1.5 + k, 0), pos = V().lerpVectors(start[k], mid, al);
        pair.forEach((m, s) => {
          const toPole = s ? 1 : -1, off = V(toPole * (0.18 + (3.0 - 0.2) * sep), 0, 0);
          m.position.copy(pos).add(off); grow(m, fade * M.smooth(0, 0.04, u));
          const f = fib[2 * k + s], att = lag ? (s ? late : cap) : cap;
          f.visible = att > 0.02 && u < S[6] - 0.08; if (f.visible) setRod(f, P[s], V().lerpVectors(P[s], m.position.clone().add(V(-toPole * 0.35, 0, 0)), att));
        });
      });
      flag.position.copy(sis[n - 1][1].position).add(V(-0.35, 0.3, 0)); grow(flag, cap > 0.5 && late < 0.95 ? 1 : 0);
    });
  }

  // ---------- 6.4 apoptosis: cytochrome c out, shrinking and blebbing, fragments eaten by a macrophage ----------
  {
    const X = ST.apop, C = V(X - 1.6, 0, 0);
    card(root, [X, 0], [11, 7], -2.4);
    const gc = asm('dyingCell', root, { title: "La célula moribunda", sub: "se encoge, forma ampollas y se rompe en pedazos envueltos en membrana" });
    const cell = ball(gc, 'paper', 2, "Célula", 'lo', glass('paper', 0.3));
    const nuc = ball(gc, 'dark', 0.7, "Núcleo (cromatina que se condensa)", 'mid');
    const blebs = Array.from({ length: 10 }, () => ball(gc, 'paper', 0.4, "Ampolla / cuerpo apoptótico", 'mid', glass('paper', 0.5)));
    const gm = asm('mitoApo', root, { title: "Mitocondrias", sub: "Bax y Bak abren sus membranas externas" });
    const mito = [0, 1, 2].map(k => { const m = capsule(gm, 'red', 0.2, 0.5, "Mitocondria"); moving(m); return m; });
    const gy = asm('cytc', root, { title: "Citocromo c", sub: "liberado en el citosol, forma el apoptosoma" });
    const cy = swarm(gy, new THREE.SphereGeometry(0.07, 8, 6), 30, { pal: 'blue', tone: 'hi', name: "Citocromo c", o: [C.x, 0, 0] });
    const gmac = asm('macrophage', root, { title: "Un macrófago", sub: "reconoce la fosfatidilserina y se come los pedazos" });
    const mac = ball(gmac, 'base', 1.4, "Macrófago", 'mid', glass('base', 0.55));
    const rand = prng(21), dir = Array.from({ length: 10 }, () => V(rand() * 2 - 1, rand() * 2 - 1, rand() - 0.5).normalize()), cdir = Array.from({ length: 30 }, () => V(rand() * 2 - 1, rand() * 2 - 1, rand() - 0.5).normalize().multiplyScalar(0.3 + 1.2 * rand()));
    labels.push({ ...mark('', () => V(X, 3.1, 0), 'board'), text: () => M.apoStep(cur) });
    let cur = 0;
    ups.push(st => {
      cur = st.c; const u = M.phase(st.c, M.APO.run), s = u * 6;
      const shrink = M.smooth(2.6, 3.6, s), frag = M.smooth(3.8, 4.6, s), eat = M.smooth(5, 5.8, s), back = M.smooth(5.85, 6, s);
      cell.position.copy(C); grow(cell, (1 - 0.35 * shrink) * (1 - frag) + back);
      nuc.position.copy(C); grow(nuc, (1 - 0.4 * shrink) * (1 - frag) + back);
      mito.forEach((m, k) => { m.position.set(C.x - 0.9 + 0.9 * k, 0.9 - 0.5 * k, 0.6); m.rotation.z = k; grow(m, ((1 - 0.4 * shrink) * (1 - frag)) + back); });
      const rel = M.smooth(1, 2, s);
      cy.begin(); cdir.forEach((d, i) => { const k = i % 3, from = mito[k].position; cy.put(from.x + d.x * rel * 1.4, from.y + d.y * rel * 1.4, from.z + d.z * rel, rel > 0.02 ? (1 - frag) : 0); }); cy.end();
      const macX = X + 3.6 - 2.2 * eat;
      mac.position.set(macX, -0.4, 0); grow(mac, 1);
      blebs.forEach((b, k) => {
        const r = 1.3 * (1 - 0.35 * shrink), out = V().copy(dir[k]).multiplyScalar(r + 0.4 * frag);
        b.position.copy(C).add(out); if (eat > 0) b.position.lerp(V(macX - 0.2 + 0.1 * (k % 3), -0.4 + 0.15 * (k % 4) - 0.3, 0.1), eat);
        grow(b, M.smooth(2.8, 3.6, s) * (0.6 + 0.4 * frag) * (1 - M.smooth(5.6, 5.9, s)));
      });
    });
  }

  // ---------- 6.5 cancer from several hits: incidence against age on log–log axes, and a cell collecting mutations ----------
  {
    const X = ST.hits, lo = Math.log10(25), hi = Math.log10(90);
    card(root, [X, 0], [11, 7.2], -1);
    const B = graphBoard(root, { at: [X - 4.4 - lo * 12, -0.6, 0], x: [lo, hi], y: [-2, 1.5], unit: [12, 0.8], grid: [0.1, 0.5], ticks: [0.1, 1] });
    const g6 = asm('sixHits', root, { title: "Seis golpes necesarios", sub: "la incidencia aumenta como la edad⁵: una recta de pendiente 5" });
    const g2 = asm('twoHits', root, { title: "Dos golpes necesarios", sub: "pendiente 1: retinoblastoma hereditario, en el que un golpe es congénito" });
    curve(B, g6, x => Math.log10(M.incidence(10 ** x)), lo, hi, { pal: 'red', name: "k = 6" });
    curve(B, g2, x => Math.log10(M.incidence(10 ** x, 2)), lo, hi, { pal: 'blue', name: "k = 2" });
    const pd = dot(g6, { pal: 'ink', r: 0.1, name: "Ahora" }); moving(pd);
    const gc = asm('hitCell', root, { title: "Las mutaciones de una línea celular", sub: "cada golpe es impulsor: un oncogén activado o un supresor tumoral perdido" });
    const slots = Array.from({ length: M.HITS.k }, (_, k) => { part(gc, box(0.42, 0.42, 0.1, 0.05), { pal: 'board', tone: 'lo', name: "Gen", pos: [X + 2.4 + 0.55 * (k % 3), 2.4 - 0.55 * (k / 3 | 0), 0] }); const b = ball(gc, 'red', 0.17, "Mutación impulsora", 'hi'); b.position.set(X + 2.4 + 0.55 * (k % 3), 2.4 - 0.55 * (k / 3 | 0), 0.1); return b; });
    labels.push(...B.tickLabels({ xName: 'log(age)', yName: 'log(rate)' }), mark("<i>k</i> = 6", () => B.P(hi - 0.02, Math.log10(M.incidence(85)) - 0.3), "vec red"), mark("<i>k</i> = 2", () => B.P(hi - 0.02, Math.log10(M.incidence(85, 2)) - 0.35), "vec blue"),
      { ...mark('', () => V(X + 2.9, 3.2, 0), 'board'), text: () => `age ${Math.round(age)}` });
    let age = 30;
    ups.push(st => {
      age = M.ageAt(st.c); putAt(B, pd, Math.log10(age), Math.log10(M.incidence(age)), 0.1);
      const got = Math.floor(M.HITS.k * M.phase(st.c, M.HITS.run) * 1.05);
      slots.forEach((b, k) => grow(b, k < got ? 1 : 0));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
