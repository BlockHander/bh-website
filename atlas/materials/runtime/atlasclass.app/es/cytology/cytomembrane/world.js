// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Membranes are phospholipid bilayers seen edge-on: outside the cell above, cytosol below. Colour code: Na⁺ red and
// K⁺ blue on every page; the lipid being followed and the hydrophobic stretch red; potentials red for Na⁺, blue for K⁺.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, region } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { V, TAU, mark, card, ball, grow, rod, setRod, swarm, prng, moving, bilayer, barrel, wob } from '../cyto.js';
import * as M from './model.js';

export const ST = { bilayer: 0, prot: 24, pump: 48, nernst: 72, ghk: 96, chan: 120 };
const ionGeo = new THREE.SphereGeometry(0.17, 14, 10);
// a crowd of ions wandering in a box, drawn each frame: n of them, homes seeded, wander closed on the loop
function crowd(g, pal, n, [x0, x1], [y0, y1], name, seed, z = 1.2) {
  const rand = prng(seed), s = swarm(g, ionGeo, n, { pal, tone: 'mid', name, o: [(x0 + x1) / 2, (y0 + y1) / 2, 0] });
  const P = Array.from({ length: n }, () => ({ x: x0 + rand() * (x1 - x0), y: y0 + rand() * (y1 - y0), z: (rand() * 2 - 1) * z, a: rand() * TAU, b: rand() * TAU, k: 1 + (rand() * 2 | 0) }));
  s.draw = (t, count = n) => { s.begin(); P.slice(0, count).forEach(p => s.put(p.x + 0.25 * wob(t, p.a, p.b, p.k, 2), p.y + 0.25 * wob(t, p.b, p.a, 1, p.k + 1), p.z)); s.end(); };
  return s;
}
// one lipid of its own (to follow): a head and two tails, in leaflet s (+1 outer, −1 inner)
function lipid(g, pal, name, s = 1) {
  const l = new THREE.Group(); g.add(l); moving(l);
  part(l, new THREE.SphereGeometry(0.15, 14, 10), { pal, tone: 'hi', name, pos: [0, s * 0.5, 0] });
  for (const dx of [-0.05, 0.05]) part(l, cyl(0.036, 0.4, 8), { pal, tone: 'mid', name, pos: [dx, s * 0.27, 0] });
  return l;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 2.1: a patch of bilayer, one red lipid wandering in the outer leaflet ----------
  {
    const X = ST.bilayer, w = 9, d = 4.2;
    card(root, [X, 0], [10.4, 5.6], -2.6);
    const gb = asm('bilayer', root, { title: "Bicapa de fosfolípidos", sub: "unos 5 nm de grosor: cabezas hacia afuera, colas hacia adentro" });
    const red = { x: 0, z: 0 };
    const bl = bilayer(gb, { o: [X, 0, 0], w, d, jiggle: 0.03, holes: () => [[red.x, red.z, 0.2]] });
    const gl = asm('wanderer', root, { title: "Un lípido", sub: "intercambia lugares con sus vecinos millones de veces por segundo" });
    const L = lipid(gl, 'red', "Un fosfolípido, seguido"), Lb = lipid(gl, 'blue', "Un fosfolípido de la capa interna", -1);
    labels.push(mark("fuera de la célula", () => V(X - 3.6, 1.4, 1.6)), mark('cytosol', () => V(X - 3.6, -1.4, 1.6)), mark("5 nm", () => V(X + 4.9, 0, 2.1), 'tick'),
      mark("cabezas hidrofílicas", () => V(X + 3.4, 1, 2.2), 'tick'), mark("colas hidrofóbicas", () => V(X + 3.4, 0, 2.2), 'tick'));
    ups.push(st => {
      const t = M.phase(st.c, M.BI.run);
      red.x = X + 3.2 * wob(t, 0.3, 1.7, 1, 3); red.z = 1.4 * wob(t, 2.1, 0.4, 2, 1);
      L.position.set(red.x, 0, red.z); Lb.position.set(X - 2 * wob(t, 1.1, 2.6, 1, 2), 0, -1.2 * wob(t, 0.7, 1.9, 1, 2));
      bl.set(st.c / M.BI.run);
    });
  }

  // ---------- 2.2 membrane proteins in the bilayer, and a hydropathy plot finding the stretch that spans it ----------
  {
    const X = ST.prot, w = 9, d = 3;
    card(root, [X, 0.9], [10.6, 8], -2);
    const P = { single: X - 3, multi: X - 0.6, barrel: X + 2, periph: X + 3.6 };
    bilayer(root, { o: [X, -1.4, 0], w, d, holes: [[P.single, 0, 0.35], [P.multi, 0, 0.95], [P.barrel, 0, 0.85]], seed: 4 });
    const g1 = asm('single', root, { title: "Proteína de paso único", sub: "una hélice α de unos 20 residuos hidrofóbicos" });
    part(g1, cyl(0.24, 3, 20), { pal: 'red', tone: 'mid', name: "Hélice α que atraviesa la membrana", pos: [P.single, -1.4, 0] });
    part(g1, new THREE.SphereGeometry(0.55, 20, 14), { pal: 'paper', tone: 'mid', name: "Dominio externo", pos: [P.single, 0.5, 0] });
    const g2 = asm('multi', root, { title: "Proteína de paso múltiple", sub: "siete hélices, como en un receptor acoplado a proteína G" });
    for (let k = 0; k < 7; k++) { const a = TAU * k / 7; part(g2, cyl(0.2, 2.6, 16), { pal: 'paper', tone: 'mid', name: `Hélice ${k + 1}`, pos: [P.multi + 0.58 * Math.cos(a), -1.4, 0.58 * Math.sin(a)] }); }
    const g3 = asm('betabarrel', root, { title: "Barril β", sub: "hebras enrolladas en un poro (membranas externas de bacterias y mitocondrias)" });
    barrel(g3, { at: [P.barrel, -1.4, 0], n: 12, r: 0.6, rr: 0.1, h: 2.2, name: "Hebra β" });
    const g4 = asm('periph', root, { title: "Proteína periférica", sub: "unida a la superficie, no está en la bicapa" });
    part(g4, new THREE.SphereGeometry(0.45, 20, 14), { pal: 'blue', tone: 'mid', name: "Proteína periférica (cara citosólica)", pos: [P.periph, -2.35, 0] });
    // the hydropathy plot above
    const gh = asm('hydropathy', root, { title: "Gráfico de hidropatía", sub: "una proteína hipotética: un tramo por encima del umbral" });
    const B = graphBoard(gh, { at: [X - 3.9, 1.9, 0], x: [0, M.HYD.n], y: [-2, 3], unit: [0.065, 0.5], grid: [20, 1], ticks: [40, 1] });
    curve(B, gh, M.hydro, 0, M.HYD.n, { pal: 'ink', name: "Hidropatía promedio, ventana de 19 residuos", r: 0.03 });
    const th = rod(gh, { r: 0.02, pal: 'blue', tone: 'mid', name: `Umbral ${M.HYD.threshold}` }); setRod(th, B.P(0, M.HYD.threshold, 0.03), B.P(M.HYD.n, M.HYD.threshold, 0.03));
    region(B, gh, { pal: 'red', opacity: 0.3, name: "Tramo que atraviesa la membrana" }).set(x => M.HYD.threshold, x => Math.max(M.hydro(x), M.HYD.threshold), 40, 70);
    const pd = dot(gh, { pal: 'red', r: 0.1, name: "Centro de la ventana" }); moving(pd);
    labels.push(...B.tickLabels({ xName: 'residue', yName: 'hydropathy' }), mark('single-pass', () => V(P.single, -3.4, 1.6), 'tick'), mark('multipass', () => V(P.multi, -3.4, 1.6), 'tick'),
      mark('β-barrel', () => V(P.barrel, -3.4, 1.6), 'tick'), mark('peripheral', () => V(P.periph, -3.4, 1.6), 'tick'));
    ups.push(st => { const i = M.HYD.n * M.phase(st.c, M.PROT.run); putAt(B, pd, i, M.hydro(i), 0.08); });
  }

  // ---------- 2.3 the Na⁺/K⁺ pump: 3 Na⁺ out, 2 K⁺ in, one ATP a cycle; the gradients it keeps ----------
  {
    const X = ST.pump, w = 9, d = 3;
    card(root, [X, 0], [10.4, 7.4], -2);
    bilayer(root, { o: [X, 0, 0], w, d, holes: [[X, 0, 1.05]], seed: 8 });
    const gp = asm('pump', root, { title: "La bomba Na⁺/K⁺", sub: "una ATPasa: 3 Na⁺ hacia afuera y 2 K⁺ hacia adentro por cada ATP" });
    const halves = [-1, 1].map(s => { const m = part(gp, box(0.75, 2.6, 1.6, 0.2), { pal: 'paper', tone: 'mid', name: "Subunidad de la bomba" }); moving(m); m.userData.s = s; return m; });
    const na = [0, 1, 2].map(k => ball(gp, 'red', 0.17, 'Na⁺', 'hi')), k2 = [0, 1].map(() => ball(gp, 'blue', 0.17, 'K⁺', 'hi'));
    const pi = ball(gp, 'ink', 0.13, "Fosfato del ATP", 'hi');
    const gi = asm('gradients', root, { title: "Los gradientes", sub: "Na⁺ alto afuera, K⁺ alto adentro" });
    const out = crowd(gi, 'red', 26, [X - 4.2, X + 4.2], [1.3, 3.2], "Na⁺ afuera (145 mM)", 3), outK = crowd(gi, 'blue', 2, [X - 4, X + 4], [1.3, 3.2], "K⁺ afuera (5 mM)", 9);
    const inK = crowd(gi, 'blue', 26, [X - 4.2, X + 4.2], [-3.2, -1.3], "K⁺ adentro (140 mM)", 5), inN = crowd(gi, 'red', 3, [X - 4, X + 4], [-3.2, -1.3], "Na⁺ adentro (12 mM)", 7);
    labels.push(mark('outside', () => V(X - 4.6, 2.2, 1.8), 'tick'), mark('cytosol', () => V(X - 4.6, -2.2, 1.8), 'tick'));
    const lerp = (a, b, u, out) => out.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u);
    ups.push(st => {
      const t = st.c / M.PUMP.run, u = M.phase(st.c, M.PUMP.run), s6 = u * 6, open = s6 < 1.5 || s6 >= 5 ? -1 : s6 < 2.2 ? 2 * (s6 - 1.5) / 0.7 - 1 : s6 < 4.4 ? 1 : 1 - 2 * (s6 - 4.4) / 0.6;
      halves.forEach(m => { m.position.set(X + m.userData.s * 0.45, 0, 0); m.rotation.z = -m.userData.s * 0.22 * open; });
      na.forEach((b, k) => {
        const site = [X - 0.15 + 0.15 * k, -0.2 + 0.12 * (k % 2), 0.35], from = [X - 1.6 + 1.2 * k, -2.4, 0.8], to = [X - 1.5 + 1.4 * k, 2.6, 0.6];
        if (s6 < 1) lerp(from, site, M.ease(s6 * 1.2), b.position); else if (s6 < 2.2) lerp(site, site, 0, b.position); else lerp(site, to, M.ease((s6 - 2.2) / 0.9), b.position);
        grow(b, M.ends(u, 0.03) * (s6 > 3.3 ? 1 - M.ease((s6 - 3.3) / 0.4) : 1));
      });
      k2.forEach((b, k) => {
        const site = [X - 0.1 + 0.2 * k, 0.2, 0.35], from = [X + 1.2 - 2 * k, 2.6, 0.6], to = [X + 1.4 - 2.4 * k, -2.5, 0.7];
        if (s6 < 3.1) lerp(from, site, M.ease((s6 - 2.3) / 0.8), b.position); else if (s6 < 5) lerp(site, site, 0, b.position); else lerp(site, to, M.ease((s6 - 5) / 0.9), b.position);
        grow(b, s6 < 2.2 ? 0 : M.ease((s6 - 2.2) / 0.3) * (1 - M.smooth(0.96, 1, u)));
      });
      pi.position.set(X + 0.55, -1.1, 0.5); grow(pi, s6 >= 1 && s6 < 4.2 ? 1 : 0);
      out.draw(t); outK.draw(t); inK.draw(t); inN.draw(t);
    });
  }

  // ---------- 2.4 the Nernst potential: E_K against the K⁺ ratio, with the gradient drawn beside ----------
  {
    const X = ST.nernst;
    card(root, [X, 0], [11, 7], -1);
    const B = graphBoard(root, { at: [X - 1.2, 2.4, 0], x: [-2, 0], y: [-130, 0], unit: [2.2, 0.036], grid: [0.5, 10], ticks: [1, 30] });
    const gc = asm('nernstLine', root, { title: "La ecuación de Nernst", sub: "E = 61.5 mV × log(fuera/dentro) para K⁺ a 37 °C" });
    curve(B, gc, x => M.SLOPE * x, -2, 0, { pal: 'blue', name: "E_K" });
    const pd = dot(gc, { pal: 'red', r: 0.12, name: "Ahora" }); moving(pd);
    const gk = asm('kSides', root, { title: "El gradiente de K⁺", sub: "140 mM adentro; afuera se barre de 140 mM a 1.4" });
    part(gk, box(0.3, 5, 2.4, 0.05), { pal: 'base', tone: 'lo', name: "Membrana permeable solo al K⁺", pos: [X + 2.2, -0.2, 0] });
    const kin = crowd(gk, 'blue', 30, [X + 2.6, X + 4.6], [-2.4, 2], "K⁺ adentro", 21, 0.9), kout = crowd(gk, 'blue', 30, [X - 0.2, X + 1.8], [-2.4, 2], "K⁺ afuera", 23, 0.9);
    let r = 1;
    labels.push(...B.tickLabels({ xName: 'log(out/in)', yName: "E (mV)" }), mark('outside', () => V(X + 0.8, 2.5, 0), 'tick'), mark('inside', () => V(X + 3.6, 2.5, 0), 'tick'),
      { ...mark('', () => V(X - 3.4, -2.8, 0), 'board'), text: () => `E<sub>K</sub> = ${(M.SLOPE * Math.log10(r)).toFixed(0).replace('-', '−')} mV` });
    ups.push(st => { r = M.ratioAt(st.c); putAt(B, pd, Math.log10(r), M.SLOPE * Math.log10(r), 0.1); const t = st.c / M.NERN.run; kin.draw(t); kout.draw(t, Math.max(0, Math.round(30 * r))); });
  }

  // ---------- 2.5 the resting potential: the Goldman equation as Na⁺ permeability rises against K⁺ ----------
  {
    const X = ST.ghk;
    card(root, [X, 0], [10.6, 7.2], -1);
    const B = graphBoard(root, { at: [X, -0.6, 0], x: [-2, 2], y: [-100, 80], unit: [2, 0.03], grid: [0.5, 20], ticks: [1, 40] });
    const ge = asm('equilibria', root, { title: "Los dos potenciales de equilibrio", sub: "E_K −89 mV y E_Na +67 mV" });
    for (const [ion, pal] of [['K⁺', 'blue'], ['Na⁺', 'red']]) { const m = rod(ge, { r: 0.03, pal, tone: 'mid', name: `E para ${ion}` }); setRod(m, B.P(-2, M.E[ion], 0.02), B.P(2, M.E[ion], 0.02)); }
    const gv = asm('goldman', root, { title: "El potencial de membrana", sub: "una mezcla ponderada de los dos, según la permeabilidad" });
    curve(B, gv, x => M.ghk(10 ** x), -2, 2, { pal: 'ink', name: "Potencial de Goldman" });
    const pd = dot(gv, { pal: 'red', r: 0.13, name: "Ahora" }); moving(pd);
    const rest = dot(gv, { pal: 'ink', r: 0.09, name: "En reposo (P_Na/P_K = 0.04)" }); putAt(B, rest, Math.log10(M.P.Na), M.VREST, 0.06);
    labels.push(...B.tickLabels({ xName: 'log(P<sub>Na</sub>/P<sub>K</sub>)', yName: "V (mV)" }), mark("<i>E</i><sub>Na</sub>", () => B.P(2.2, M.ENA), "vec red"), mark("<i>E</i><sub>K</sub>", () => B.P(2.2, M.EK), "vec blue"),
      mark('rest', () => B.P(Math.log10(M.P.Na) - 0.25, M.VREST - 14), 'tick'));
    ups.push(st => { const p = M.pNaAt(st.c); putAt(B, pd, Math.log10(p), M.ghk(p), 0.1); });
  }

  // ---------- 2.6 a K⁺ channel opening and closing, and the current it passes ----------
  {
    const X = ST.chan, C = V(X - 2.4, 0, 0);
    card(root, [X, 0], [11, 7], -2);
    bilayer(root, { o: [C.x, 0, 0], w: 4, d: 3, holes: [[C.x, 0, 0.85]], seed: 13 });
    const gc = asm('channel', root, { title: "Un canal de K⁺", sub: "un filtro de selectividad que deja pasar el K⁺ en fila india" });
    barrel(gc, { at: [C.x, 0, 0], n: 4, r: 0.48, rr: 0.26, h: 2.2, name: "Subunidad del canal" });
    const gate = part(gc, box(0.9, 0.18, 0.9, 0.05), { pal: 'ink', tone: 'hi', name: "Puerta" }); moving(gate);
    const ions = Array.from({ length: 7 }, () => ball(gc, 'blue', 0.15, 'K⁺', 'hi'));
    const B = graphBoard(root, { at: [X + 0.6, -1.6, 0], x: [0, 1], y: [0, 1.5], unit: [4.2, 2], grid: [0.25, 0.5], ticks: [0.5, 0.5] });
    const gr = asm('record', root, { title: "El registro de patch clamp", sub: "alrededor de 1 pA cuando está abierto, ninguna cuando está cerrado (registro hipotético)" });
    const tr = liveCurve(B, gr, { pal: 'red', name: "Corriente a través de un canal", r: 0.03, n: 300 });
    labels.push(...B.tickLabels({ xName: "tiempo (un bucle)", yName: 'pA' }), mark('outside', () => V(C.x - 1.8, 1.7, 1.4), 'tick'), mark('cytosol', () => V(C.x - 1.8, -1.7, 1.4), 'tick'));
    ups.push(st => {
      const u = M.phase(st.c, M.CH.run), open = M.isOpen(u);
      gate.position.set(C.x + (open ? 0.75 : 0), -1.15, 0);
      // ions stream up through the pore only while it is open (outward K⁺ current at −40 mV)
      ions.forEach((b, k) => { const y = -2.4 + ((st.c * 1.6 + k * 0.7) % 4.9); b.position.set(C.x, y, 0); b.visible = open || y < -1.3; });
      tr.set(x => x <= u ? (M.isOpen(x) ? M.I1 * 1e12 : 0) : 0, 0, Math.max(u, 0.002));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
