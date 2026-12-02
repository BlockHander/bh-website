// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Filaments are built from their subunits (instanced balls). Colour code: plus ends, new (ATP- or GTP-bound) subunits
// and the cargo red; minus ends, the second end's rate and dynein blue; the rest paper and grey.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { V, TAU, mark, card, ball, grow, glass, strand, swarm, moving, rod, setRod } from '../cyto.js';
import * as M from './model.js';

export const ST = { fil: 0, tread: 24, dyn: 48, kin: 72, cil: 96 };
const sub = r => new THREE.SphereGeometry(r, 12, 9);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  // ---------- opener and 5.1: actin, an intermediate filament and a microtubule, side by side, to scale ----------
  // built in a group of its own where 1 unit = 5 nm, shrunk by K into the scene
  {
    const K = 0.45, X = ST.fil, L = 20, x0 = -L / 2, fg = new THREE.Group(); fg.position.set(X, 0, 0); fg.scale.setScalar(K); root.add(fg);
    const W = (x, y, z = 0) => V(X + K * x, K * y, K * z);
    const yA = 5.2, yI = 1.9, yM = -3.6;
    card(root, [X, 0], [11, 7.4], -2);
    // actin: two strands of 5.5 nm beads twisting round each other
    const ga = asm('actin', fg, { title: "Filamento de actina", sub: "7 nm: dos hebras de actina enroscadas" });
    const na = Math.floor(L / (M.ACTIN_RISE / 5)), A = swarm(ga, sub(0.5), na, { pal: 'paper', tone: 'mid', name: "Subunidad de actina", o: [0, yA, 0], r: 12 });
    const gi = asm('ifil', fg, { title: "Filamento intermedio", sub: "10 nm: una cuerda de proteínas de espiral enrollada" });
    const ropes = Array.from({ length: 8 }, () => strand(gi, 160, 0.22, 'dark', "Tetrámeros de espiral enrollada", 'mid'));
    const gm = asm('mt', fg, { title: "Microtúbulo", sub: "25 nm: un tubo hueco de 13 protofilamentos" });
    const rows = Math.floor(L / (M.MT.dimer / 10)), nm = rows * M.MT.pf;
    const T = swarm(gm, sub(0.38), nm, { pal: 'paper', tone: 'mid', name: "β-tubulina", o: [0, yM, 0], r: 12 });
    const Tb = swarm(gm, sub(0.38), nm, { pal: 'dark', tone: 'mid', name: "α-tubulina", o: [0, yM, 0], r: 12 });
    labels.push(mark("actina, 7 nm", () => W(x0 + 2, yA + 1.6)), mark("filamento intermedio, 10 nm", () => W(x0 + 4, yI + 1.7)), mark("microtúbulo, 25 nm", () => W(x0 + 3, yM + 3.1)),
      mark('+', () => W(-x0 + 1, yA), "vec red"), mark('−', () => W(x0 - 1, yA), "vec blue"), mark('+', () => W(-x0 + 1, yM), "vec red"), mark('−', () => W(x0 - 1, yM), "vec blue"));
    ups.push(st => {
      const t = st.c / M.FIL.run;   // one slow turn of every filament per run
      A.begin(); for (let i = 0; i < na; i++) { const x = x0 + i * M.ACTIN_RISE / 5, a = TAU * i / 13 * 6 + (i % 2) * Math.PI + TAU * t; A.put(x, yA + 0.45 * Math.cos(a), 0.45 * Math.sin(a)); } A.end();
      ropes.forEach((m, k) => m.set((u, out) => { const a = TAU * k / 8 + u * 18 + TAU * t; out.set(x0 + u * L, yI + 0.7 * Math.cos(a), 0.7 * Math.sin(a)); }));
      T.begin(); Tb.begin();
      for (let r = 0; r < rows; r++) for (let p = 0; p < M.MT.pf; p++) {
        const a = TAU * p / M.MT.pf + TAU * t, x = x0 + r * 0.8 + p * 0.06, R = 2.1;
        (r % 2 ? T : Tb).put(x, yM + R * Math.cos(a), R * Math.sin(a));
      }
      T.end(); Tb.end();
    });
  }

  // ---------- 5.2 actin: each end's growth rate against the monomer concentration, and a filament treadmilling ----------
  {
    const X = ST.tread;
    card(root, [X, 0], [11, 7.6], -1);
    const B = graphBoard(root, { at: [X - 1.4, -1.6, 0], x: [0, 1], y: [-1.5, 6], unit: [5.2, 0.42], grid: [0.1, 1], ticks: [0.2, 2] });
    const gp = asm('plusEnd', root, { title: "El extremo más (con púas)", sub: "se une y se separa rápido: Cc ≈ 0.12 µM" });
    const gn = asm('minusEnd', root, { title: "El extremo menos (puntiagudo)", sub: "lento: Cc ≈ 0.6 µM" });
    curve(B, gp, c => M.rate('plus', c), 0, 0.64, { pal: 'red', name: "Velocidad del extremo más" });
    curve(B, gn, c => M.rate('minus', c), 0, 1, { pal: 'blue', name: "Velocidad del extremo menos" });
    const gt = asm('treadmill', root, { title: "Treadmilling", sub: "entre las dos Cc: se añade en el extremo más, se pierde en el extremo menos" });
    const n = M.TREAD.n, s = 0.34, beads = Array.from({ length: n + 2 }, (_, k) => ball(gt, 'paper', 0.17, "Subunidad de actina (ADP)", 'mid')), newB = ball(gt, 'red', 0.17, "Subunidad nueva (actina-ATP)", 'hi');
    const dTread = dot(gt, { pal: 'ink', r: 0.12, name: "Concentración de treadmilling" }); putAt(B, dTread, M.C_TREAD, 0, 0.06);
    labels.push(...B.tickLabels({ xName: "[actina G] (µM)", yName: 'subunits/s' }), mark("extremo más", () => B.P(0.68, M.rate('plus', 0.6) - 0.2), "vec red"), mark("extremo menos", () => B.P(1.02, M.rate('minus', 1) + 0.6), "vec blue"),
      mark('treadmilling', () => B.P(M.C_TREAD + 0.03, -0.9), 'tick'), mark('−', () => V(X - 5, 3.1, 0), "vec blue"), mark('+', () => V(X + 4.2, 3.1, 0), "vec red"));
    ups.push(st => {
      // the filament keeps its length but moves right one subunit per beat: one added at +, one lost at −
      const u = M.phase(st.c, M.TREAD.run), k = (u * 8) % 1;
      beads.forEach((b, i) => { b.position.set(X - 4.6 + (i - k) * s, 3.1 + 0.12 * (i % 2), 0); grow(b, i === 0 ? 1 - M.ease(k * 2) : i === n + 1 ? 0 : 1); });
      newB.position.set(X - 4.6 + (n + 1 - k) * s, 3.1 + 0.12 * ((n + 1) % 2) + 0.6 * (1 - M.ease(k * 2)), 0); grow(newB, M.ease(k * 3));
    });
  }

  // ---------- 5.3 dynamic instability: one microtubule from the centrosome, and its length record ----------
  {
    const X = ST.dyn;
    card(root, [X, 0], [11, 7.6], -1);
    const gc = asm('centrosome', root, { title: "El centrosoma", sub: "los anillos de γ-tubulina nuclean los microtúbulos y anclan sus extremos menos" });
    ball(gc, 'dark', 0.45, "Centrosoma (complejos de anillo de γ-tubulina)", 'mid').position.set(X - 4.4, 2.2, 0);
    const gm = asm('dynMT', root, { title: "Un microtúbulo", sub: "una cubierta de GTP (roja) mientras crece; deshilachado cuando se acorta" });
    const tube = moving(part(gm, cyl(0.25, 1, 20).rotateZ(-Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Microtúbulo (tubulina-GDP)" }));
    const cap = moving(part(gm, cyl(0.26, 0.4, 20).rotateZ(-Math.PI / 2), { pal: 'red', tone: 'hi', name: "Cubierta de GTP" }));
    const fray = [0, 1, 2].map(k => strand(gm, 8, 0.05, 'paper', "Protofilamento que se curva", 'mid'));
    const B = graphBoard(root, { at: [X - 4.4, -2.8, 0], x: [0, 1], y: [0, 3], unit: [8.6, 1.1], grid: [0.1, 0.5], ticks: [0.25, 1] });
    const gr = asm('lengthRecord', root, { title: "Su longitud a lo largo del tiempo", sub: "crece despacio, se acorta rápido, cambia al azar" });
    const rec = liveCurve(B, gr, { pal: 'ink', name: "Longitud", r: 0.03, n: 240 });
    const pd = dot(gr, { pal: 'red', r: 0.1, name: "Ahora" }); moving(pd);
    const W = 2.4;   // world units per µm of microtubule
    labels.push(...B.tickLabels({ xName: `tiempo (${M.DYN.run} s)`, yName: 'µm' }), mark('catastrophe', () => B.P(0.3, 2.15), 'tick'), mark('rescue', () => B.P(0.38, 0.65), 'tick'), mark('centrosome', () => V(X - 4.4, 3, 0), 'tick'));
    ups.push(st => {
      const u = M.phase(st.c, M.DYN.run), L = M.lengthAt(u), g = M.growing(u), x0 = X - 4.0, x1 = x0 + L * W;
      tube.visible = L > 0.02; tube.scale.set(1, Math.max(L * W - (g ? 0.4 : 0), 1e-3), 1); tube.position.set((x0 + x1 - (g ? 0.4 : 0)) / 2, 2.2, 0);
      cap.visible = g && L > 0.1; cap.position.set(x1 - 0.2, 2.2, 0);
      fray.forEach((m, k) => { m.visible = !g && L > 0.05; m.set((a, out) => { const ang = TAU * k / 3; out.set(x1 + 0.5 * a, 2.2 + 0.22 * Math.cos(ang) + 0.6 * a * a * Math.cos(ang), 0.22 * Math.sin(ang) + 0.6 * a * a * Math.sin(ang)); }); });
      rec.set(x => x <= u ? M.lengthAt(x) : M.lengthAt(u), 0, Math.max(u, 0.002)); putAt(B, pd, u, L, 0.08);
    });
  }

  // ---------- 5.4 kinesin walking hand over hand to the plus end, a vesicle in tow ----------
  {
    const X = ST.kin, y = -0.6, step = 0.8;   // 1 world unit = 10 nm here: an 8 nm step is 0.8
    card(root, [X, 0], [11, 6.6], -1.6);
    const gm = asm('track', root, { title: "La pista", sub: "un microtúbulo, con el extremo más a la derecha" });
    part(gm, cyl(0.5, 10, 26).rotateZ(Math.PI / 2), { pal: 'paper', tone: 'lo', name: "Microtúbulo", pos: [X, y, 0] });
    for (let i = 0; i < 13; i++) part(gm, box(0.05, 1.04, 1.04, 0.02), { pal: 'dark', tone: 'faint', name: "Límite entre dímeros de tubulina (8 nm)", pos: [X - 4.8 + i * step, y, 0] });
    const gk = asm('kinesin', root, { title: "Cinesina-1", sub: "dos cabezas, un paso de 8 nm por ATP" });
    const heads = [0, 1].map(k => ball(gk, k ? 'paper' : 'dark', 0.28, "Cabeza motora", 'hi'));
    const stalk = strand(gk, 20, 0.06, 'ink', "Tallo de espiral enrollada", 'mid');
    const gv = asm('cargoVes', root, { title: "La carga", sub: "una vesícula que baja por un axón" });
    const ves = ball(gv, 'red', 0.6, "Vesícula", 'mid', glass('red', 0.45));
    labels.push(mark('−', () => V(X - 5.3, y, 0), "vec blue"), mark('+', () => V(X + 5.3, y, 0), "vec red"), mark("8 nm", () => V(X - 4.4, y - 0.95, 0), 'tick'));
    ups.push(st => {
      const T = M.KIN.run / 8, n = Math.floor(st.c / T) % 8, k = (st.c / T) % 1, base = X - 3.6;
      // the rear head swings past the front one to the next site (16 nm) while the body moves 8 nm; heads swap roles each step
      const sw = M.ease(k / 0.6);
      heads.forEach((h, i) => { const rear = n % 2 === i, x = base + (rear ? n + 2 * sw : n + 1) * step; h.position.set(x, y + 0.75 + (rear ? 0.5 * Math.sin(Math.PI * sw) : 0), 0.15); });
      const mid = V((heads[0].position.x + heads[1].position.x) / 2, y + 1.6, 0.1), V0 = V(mid.x, y + 3.2, 0.1);
      stalk.set((a, out) => out.lerpVectors(mid, V0, a).add(V(0.08 * Math.sin(a * 8), 0, 0)));
      ves.position.set(mid.x, y + 3.75, 0.1);
      // loop: the walk of 8 steps covers 8 × 8 nm; the whole picture slides back at the wrap (hidden by a fade)
      const fade = M.ends(M.phase(st.c, M.KIN.run), 0.04);
      [...heads, ves].forEach(m => m.scale.setScalar((m.userData.r ?? 1) * Math.max(fade, 1e-3))); stalk.visible = fade > 0.05;
    });
  }

  // ---------- 5.5 the 9 + 2 axoneme in cross-section, and a beating cilium ----------
  {
    const X = ST.cil, C = V(X - 2.4, 0, 0);
    card(root, [X, 0], [11, 7], -1.6);
    const ga = asm('axoneme', root, { title: "El axonema", sub: "nueve microtúbulos dobles alrededor de un par central" });
    part(ga, cyl(2.7, 0.12, 64).rotateX(Math.PI / 2), { pal: 'paper', tone: 'faint', name: "Membrana ciliar", pos: [C.x, C.y, -0.3], mat: glass('paper', 0.3) });
    for (let k = 0; k < 9; k++) {
      const a = TAU * k / 9 + 0.3, p = V(C.x + 2 * Math.cos(a), C.y + 2 * Math.sin(a), 0);
      const g = new THREE.Group(); g.position.copy(p); g.rotation.z = a; ga.add(g);
      part(g, cyl(0.3, 0.6, 20).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Túbulo A (13 protofilamentos)", pos: [0, -0.18, 0] });
      part(g, cyl(0.27, 0.6, 20).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "Túbulo B", pos: [0.05, 0.36, 0] });
    }
    for (const s of [-1, 1]) part(ga, cyl(0.28, 0.6, 20).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Microtúbulo del par central", pos: [C.x + s * 0.35, C.y, 0] });
    const gd = asm('dyneinArms', root, { title: "Brazos de dineína", sub: "caminan sobre el siguiente doblete: el deslizamiento se convierte en flexión" });
    const arms = Array.from({ length: 18 }, (_, i) => ball(gd, 'blue', 0.13, i % 2 ? "Brazo de dineína interno" : "Brazo de dineína externo", 'hi'));
    const gb = asm('beat', root, { title: "Un cilio en movimiento", sub: `unos ${M.CIL.beat} latidos por segundo: un golpe de potencia rígido y una recuperación curvada` });
    const cil = strand(gb, 40, 0.11, 'paper', "Cilio", 'mid');
    part(gb, box(2.6, 0.3, 1, 0.08), { pal: 'base', tone: 'lo', name: "Superficie de la célula", pos: [X + 3.2, -2.6, 0] });
    const mucus = ball(gb, 'red', 0.22, "Moco con una partícula atrapada", 'mid');
    labels.push(mark('9 + 2', () => V(C.x, C.y + 3.2, 0), 'board'));
    ups.push(st => {
      const u = M.phase(st.c, M.CIL.run);
      arms.forEach((b, i) => { const k = i >> 1, a = TAU * k / 9 + 0.3 + (i % 2 ? 0.25 : 0.3), r = 1.62 + (i % 2 ? 0 : 0.12) + 0.06 * Math.sin(TAU * (u * 3 + k / 9)); b.position.set(C.x + r * Math.cos(a), C.y + r * Math.sin(a), 0.3); });
      // power stroke (first 40%): straight, swinging right; recovery: curled, sweeping back low
      const pw = u < 0.4, th = pw ? -0.9 + 1.8 * M.ease(u / 0.4) : 0.9 - 1.8 * M.ease((u - 0.4) / 0.6);
      cil.set((a, out) => { const curl = pw ? 0 : 1.6 * a * a, ang = th * a + curl * (th < 0 ? -1 : 1) * Math.sin(Math.PI * (u - 0.4) / 0.6); out.set(X + 3.2 + 3.6 * a * Math.sin(th - (pw ? 0 : curl * 0.6)), -2.45 + 3.6 * a * Math.cos(th - (pw ? 0 : curl * 0.6)) * (pw ? 1 : 0.85), 0); });
      mucus.position.set(X + 1.2 + 4 * u, 1.5 + 0.1 * Math.sin(TAU * u), 0); grow(mucus, M.ends(u, 0.1));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
