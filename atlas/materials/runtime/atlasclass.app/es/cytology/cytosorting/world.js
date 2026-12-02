// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: the protein being sorted and its signal (or the presequence) red; the machinery that reads it (importin,
// SRP, receptors, translocators) blue; membranes paper or base; GTP and ATP ink.
import * as THREE from 'three';
import { graphBoard, bars } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { V, TAU, mark, card, ball, grow, glass, capsule, slab, sheet, strand, rod, setRod, barrel, moving, prng } from '../cyto.js';
import * as M from './model.js';

export const ST = { comp: 0, signals: 24, pore: 48, srp: 72, mito: 96 };
const lerp3 = (a, b, u, out = V()) => out.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 3.1: a cell's compartments, and its volume by compartment ----------
  {
    const X = ST.comp, C = V(X - 2.6, 0, 0);
    card(root, [X, 0], [12, 7.4], -3);
    const gc = asm('cellComp', root, { title: "Los compartimentos de una célula", sub: "cada uno con su propia membrana y sus propias proteínas" });
    const cellM = part(gc, new THREE.SphereGeometry(3.2, 48, 32), { pal: 'paper', tone: 'faint', name: "Membrana plasmática", mat: glass('paper', 0.22) }); cellM.position.copy(C); cellM.scale.set(1, 0.85, 0.6);
    part(gc, new THREE.SphereGeometry(1, 36, 24), { pal: 'base', tone: 'mid', name: "Núcleo", pos: [C.x - 0.6, 0.3, 0], mat: glass('base', 0.6) });
    for (let k = 0; k < 4; k++) { const m = part(gc, new THREE.TorusGeometry(1.35 + 0.22 * k, 0.06, 8, 40, 2.2), { pal: 'base', tone: 'mid', name: "RE rugoso" }); m.position.set(C.x - 0.6, 0.3, 0); m.rotation.z = 2.3; }
    for (let k = 0; k < 4; k++) part(gc, box(1.1 - 0.12 * k, 0.12, 0.5, 0.05), { pal: 'blue', tone: 'mid', name: "Cisterna del Golgi", pos: [C.x + 1.4, 0.9 - 0.22 * k, 0.1] });
    [[C.x + 1.2, -1.2, 0.3], [C.x - 1.9, -1.4, 0.2], [C.x + 2.1, 0.1, -0.2], [C.x - 2.2, 1.0, 0]].forEach((p, k) => { const m = capsule(gc, 'red', 0.22, 0.55, "Mitocondria"); m.position.set(...p); m.rotation.z = k; });
    [[C.x + 0.2, -1.6, 0.4, "Peroxisoma"], [C.x + 2.2, -0.9, 0.3, "Lisosoma"], [C.x - 0.6, -1.9, 0.2, "Endosoma"]].forEach(([x, y, z, n]) => part(gc, new THREE.SphereGeometry(0.2, 16, 12), { pal: 'dark', tone: 'mid', name: n, pos: [x, y, z] }));
    const gv = asm('volumes', root, { title: "Dónde está el volumen", sub: "una célula del hígado, por compartimento" });
    const B = graphBoard(gv, { at: [X + 1.2, -2.4, 0], x: [0, 8], y: [0, 60], unit: [0.56, 0.08], grid: [0, 10], ticks: [1, 20] });
    const br = bars(B, gv, M.VOLUME.length, { pal: 'red', name: "Parte del volumen celular (%)" });
    labels.push(...B.tickLabels({ xName: '', yName: "% del volumen", xTicks: false }), ...['cytosol', 'mito.', 'RER', 'SER+Golgi', 'nucleus', 'perox.', 'lyso.', 'endo.'].map((n, k) => mark(n, () => B.P(k + 0.5, -4).add(V(0, -0.2 - 0.34 * (k % 2), 0)), 'tick')),
      mark('nucleus', () => V(C.x - 0.6, 1.6, 0.6), 'tick'), mark("Golgi", () => V(C.x + 1.4, 1.35, 0.6), 'tick'), mark("RE rugoso", () => V(C.x - 2.4, 2.3, 0.6), 'tick'), mark('mitochondrion', () => V(C.x + 1.6, -1.9, 0.6), 'tick'));
    ups.push(st => { const u = M.phase(st.c, M.COMP.run); br.set(M.VOLUME.map(([, p], k) => [k + 0.15, k + 0.85, p * M.smooth(0.05 + 0.06 * k, 0.2 + 0.06 * k, u) * (1 - M.smooth(0.93, 1, u))])); });
  }

  // ---------- 3.2 five chains, each with its signal (red) at its own end, each sent to its own compartment ----------
  {
    const X = ST.signals, n = M.SIGNALS.length;
    card(root, [X, 0], [11.6, 7.2], -1);
    const gd = asm('destinations', root, { title: "Los destinos", sub: "RE, de vuelta al RE, mitocondrias, núcleo, peroxisoma" });
    const dests = M.SIGNALS.map((s, k) => {
      const y = 2.6 - 1.3 * k, at = [X + 3.8, y, 0];
      if (k === 2) { const m = capsule(gd, 'base', 0.35, 0.8, "Mitocondria"); m.position.set(...at); }
      else part(gd, k === 3 ? new THREE.SphereGeometry(0.45, 24, 16) : k === 4 ? new THREE.SphereGeometry(0.32, 20, 14) : box(1.3, 0.5, 0.6, 0.1), { pal: 'base', tone: 'mid', name: s.to, pos: at });
      labels.push(mark(s.to, () => V(X + 3.8, y + 0.62, 0), 'tick'), mark(`${s.where}: ${s.seq.length > 9 ? s.seq.slice(0, 9) + '…' : s.seq}`, () => V(X - 3.4, y + 0.45, 0), 'tick'));
      return V(...at);
    });
    const gp = asm('chains', root, { title: "Las proteínas y sus señales", sub: "la señal (roja) es lo único que decide adónde va cada una" });
    const chains = M.SIGNALS.map((s, k) => ({ body: strand(gp, 40, 0.07, 'paper', `Proteína destinada a: ${s.to}`, 'mid'), sig: strand(gp, 12, 0.1, 'red', `Signal: ${s.seq}`), s }));
    const sp = [];
    ups.push(st => {
      const u = M.phase(st.c, M.SIG.run);
      chains.forEach(({ body, sig, s }, k) => {
        const y = 2.6 - 1.3 * k, go = M.smooth(0.15 + 0.1 * k, 0.5 + 0.1 * k, u) * (1 - M.smooth(0.92, 1, u)), x0 = X - 3.6 + go * 5.4;
        // the chain is a wavy line; the signal sits at its N end (left), its C end (right), or in the middle
        const L = 2.4, f = (a, out) => out.set(x0 + a * L, y + 0.12 * Math.sin(TAU * (2 * a + st.c / 3)), 0);
        body.set(f);
        const [a0, a1] = s.where === 'N-terminal' ? [0, 0.22] : s.where === 'C-terminal' ? [0.85, 1] : [0.42, 0.58];
        sig.set((v, out) => f(a0 + (a1 - a0) * v, out));
        body.scale.setScalar(1); sig.position.z = 0.02;
      });
    });
  }

  // ---------- 3.3 a nuclear pore: importin carries a cargo in, Ran-GTP sets it free, importin goes back ----------
  {
    const X = ST.pore, gap = 0.9;
    card(root, [X, 0], [10.6, 7.2], -2.4);
    const ge = asm('envelope', root, { title: "La envoltura nuclear", sub: "dos membranas, unidas en cada poro" });
    for (const y of [gap / 2, -gap / 2]) for (const s of [-1, 1]) sheet(ge, [X + s * 2.65, y, 0], [4.3, 3.6], y > 0 ? "Membrana nuclear externa" : "Membrana nuclear interna", 'base', 0.18);
    const gn = asm('npc', root, { title: "Complejo del poro nuclear", sub: "unos 30 tipos de nucleoporina, en anillos con simetría de orden ocho" });
    for (const y of [gap / 2 + 0.25, -gap / 2 - 0.25]) part(gn, new THREE.TorusGeometry(0.7, 0.2, 12, 32).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Anillo del poro", pos: [X, y, 0] });
    for (let k = 0; k < 8; k++) { const a = TAU * k / 8; part(gn, cyl(0.07, 1.4, 8), { pal: 'dark', tone: 'lo', name: "Radio", pos: [X + 0.62 * Math.cos(a), 0, 0.62 * Math.sin(a)] }); }
    const gi = asm('importin', root, { title: "La importina y su carga", sub: "la importina (azul) lee la NLS (roja) de la carga" });
    const imp = ball(gi, 'blue', 0.34, "Importina", 'mid'), cargo = ball(gi, 'red', 0.28, "Carga con una señal de localización nuclear", 'mid');
    const gr = asm('ran', root, { title: "Ran", sub: "Ran-GTP abunda en el núcleo, Ran-GDP en el citosol" });
    const ran = ball(gr, 'ink', 0.2, 'Ran-GTP', 'hi');
    labels.push(mark('cytosol', () => V(X - 4.2, 2.7, 0), 'tick'), mark('nucleus', () => V(X - 4.2, -2.7, 0), 'tick'), mark('pore', () => V(X + 1.2, 1.2, 0), 'tick'),
      { ...mark('', () => V(X + 1.8, 2.9, 0), 'board'), text: () => M.poreStep(cur) });
    let cur = 0;
    const A = [X - 2.6, 2.4, 0.4], P1 = [X, 0, 0], N1 = [X + 0.6, -2.2, 0.3], R0 = [X + 1.8, -2.6, 0.4], Cy = [X + 2.4, 2.4, 0.4];
    ups.push(st => {
      cur = st.c; const u = M.phase(st.c, M.NPC.run), s = u * 5;
      // importin: cytosol → pore → nucleus (0–2), then back out with Ran (2–4), then free in the cytosol (4–5)
      if (s < 1) lerp3(A, [X - 0.2, 1.5, 0.2], M.ease(s), imp.position); else if (s < 2) lerp3([X - 0.2, 1.5, 0.2], N1, M.ease(s - 1), imp.position);
      else if (s < 3) imp.position.set(...N1); else if (s < 4) lerp3(N1, Cy, M.ease(s - 3), imp.position); else lerp3(Cy, A, M.ease(s - 4), imp.position);
      cargo.position.copy(imp.position).add(V(0.42, 0.1, 0.1));
      if (s >= 2) lerp3([N1[0] + 0.42, N1[1] + 0.1, N1[2] + 0.1], [X - 2.4, -2.6, 0.4], M.ease(s - 2), cargo.position);
      grow(cargo, s < 4.5 ? M.ends(u, 0.03) : 1 - M.ease((s - 4.5) * 4));
      if (s < 2) { ran.position.set(...R0); } else if (s < 3) lerp3(R0, [N1[0] - 0.35, N1[1] - 0.2, N1[2]], M.ease(s - 2), ran.position); else if (s < 4) ran.position.copy(imp.position).add(V(-0.35, -0.2, 0)); else lerp3([Cy[0] - 0.35, Cy[1] - 0.2, Cy[2]], [Cy[0] + 0.6, Cy[1] + 0.3, Cy[2]], M.ease(s - 4), ran.position);
      grow(ran, s < 4 ? 1 : 1 - M.smooth(0.85, 1, s - 4));
    });
  }

  // ---------- 3.4 into the ER: a ribosome on the translocon, the chain threading into the lumen ----------
  {
    const X = ST.srp, my = -0.4;
    card(root, [X, 0], [10.6, 7.4], -2.4);
    const gm = asm('erMembrane', root, { title: "La membrana del RE", sub: "citosol arriba, lumen abajo" });
    for (const s of [-1, 1]) sheet(gm, [X + s * 2.6, my, 0], [4.4, 3.4], "Membrana del RE", 'base', 0.3);
    const gt = asm('translocon', root, { title: "El translocón Sec61", sub: "un poro por el que pasa la cadena, con una compuerta lateral hacia la bicapa" });
    barrel(gt, { at: [X, my, 0], n: 5, r: 0.5, rr: 0.18, h: 0.55, pal: 'blue', name: "Subunidad de Sec61" });
    const gr = asm('ribosome', root, { title: "El ribosoma", sub: "traduce la proteína a medida que entra" });
    const big = ball(gr, 'paper', 0.75, "Subunidad grande (60S)"), small = ball(gr, 'paper', 0.55, "Subunidad pequeña (40S)");
    const mrna = strand(gr, 30, 0.04, 'ink', 'mRNA', 'mid');
    const gs = asm('srp', root, { title: "Partícula de reconocimiento de la señal", sub: "se une a la señal, detiene la traducción y encuentra el receptor" });
    const srp = ball(gs, 'blue', 0.36, 'SRP'), rec = part(gs, box(0.8, 0.3, 0.7, 0.1), { pal: 'blue', tone: 'mid', name: "Receptor de la SRP", pos: [X + 1.3, my + 0.3, 0] });
    const gc = asm('chainER', root, { title: "La proteína nueva", sub: "su secuencia señal (roja) se corta en el lumen" });
    const chain = strand(gc, 60, 0.07, 'paper', "Polipéptido en crecimiento", 'mid'), sig = strand(gc, 10, 0.09, 'red', "Secuencia señal");
    const pep = ball(gc, 'red', 0.1, "Péptido señal cortado");
    labels.push(mark('cytosol', () => V(X - 4.2, 2.8, 0), 'tick'), mark("Lumen del RE", () => V(X - 4.2, -2.9, 0), 'tick'), { ...mark('', () => V(X + 1.4, 3, 0), 'board'), text: () => M.erStep(cur) });
    let cur = 0;
    const docked = V(X, my + 1.1, 0), free = V(X - 2.6, 1.9, 0);
    ups.push(st => {
      cur = st.c; const u = M.phase(st.c, M.SRP.run), s = u * 6;
      const dock = M.smooth(1.6, 2.6, s) * (1 - M.smooth(5.7, 6, s)), R = V().lerpVectors(free, docked, dock);
      big.position.copy(R).add(V(0, 0.35, 0)); small.position.copy(R).add(V(0, 1.1, 0.1));
      mrna.set((a, out) => out.set(R.x - 1.8 + 3.6 * a, R.y + 0.85, 0.5));
      // the chain's length grows through the run; its path runs from the ribosome's exit down through the pore
      const len = 0.4 + 3.4 * M.smooth(0.2, 5.4, s) * (1 - M.smooth(5.8, 6, s)), exit = R.clone().add(V(0, -0.35, 0));
      const path = (a, out) => { const d = a * len, k = Math.min(d, 0.6); if (s < 1.6 || dock < 0.99) return out.set(exit.x + 0.5 * Math.sin(d * 2), exit.y - k * 0.8, 0.2); return d < 1.4 ? out.set(exit.x, exit.y - d, 0) : out.set(exit.x + 0.6 * Math.sin((d - 1.4) * 2.2), exit.y - 1.4 - 0.45 * (d - 1.4), 0.15 * Math.cos(d * 3)); };
      chain.set(path);
      const cut = s >= 4;
      sig.visible = !cut; if (!cut) sig.set((a, out) => path(Math.min(1, 0.18 * a * (3.8 / len)), out));
      pep.visible = cut && s < 5; pep.position.set(X + 0.45, my - 0.15, 0);
      // SRP: comes to the signal (1–2), rides to the receptor (2–3), leaves (3–4)
      if (s < 1) srp.position.set(X - 4, 2.6, 0); else if (s < 3) srp.position.copy(exit).add(V(-0.55, -0.1, 0.2)); else srp.position.lerpVectors(V(X - 0.55, my + 0.65, 0.2), V(X - 4, 2.6, 0), M.ease(s - 3));
      grow(srp, s < 1 ? M.ease(s) : s < 4 ? 1 : 1 - M.ease(s - 4));
      rec.visible = true;
    });
  }

  // ---------- 3.5 into a mitochondrion: through TOM and TIM23, presequence cut in the matrix ----------
  {
    const X = ST.mito;
    card(root, [X, 0], [10.6, 7.4], -2.4);
    const gm = asm('mitoMembranes', root, { title: "Dos membranas", sub: "la externa (arriba) y la interna (abajo); la matriz debajo" });
    for (const [y, n] of [[1.1, "Membrana externa"], [-0.6, "Membrana interna"]]) for (const s of [-1, 1]) sheet(gm, [X + s * 2.5, y, 0], [4.2, 3.4], n, 'base', 0.26);
    const gt = asm('tomtim', root, { title: "TOM y TIM23", sub: "translocadores de las membranas externa e interna" });
    barrel(gt, { at: [X, 1.1, 0], n: 6, r: 0.42, rr: 0.15, h: 0.5, pal: 'blue', name: "Complejo TOM" });
    barrel(gt, { at: [X, -0.6, 0], n: 6, r: 0.42, rr: 0.15, h: 0.5, pal: 'blue', name: "Complejo TIM23" });
    const gp = asm('precursor', root, { title: "La proteína precursora", sub: "desplegada, guiada por su presecuencia (roja)" });
    const chain = strand(gp, 60, 0.07, 'paper', "Proteína precursora", 'mid'), pre = strand(gp, 10, 0.1, 'red', "Presecuencia (hélice anfipática)");
    const fold = ball(gp, 'paper', 0.45, "Proteína plegada en la matriz");
    const hsp = ball(gp, 'ink', 0.22, "Hsp70 de la matriz");
    labels.push(mark('cytosol', () => V(X - 4.2, 2.9, 0), 'tick'), mark("espacio intermembrana", () => V(X - 3.5, 0.25, 0), 'tick'), mark('matrix', () => V(X - 4.2, -2.6, 0), 'tick'),
      mark('+ + +', () => V(X + 3, 0.05, 0.2), 'tick'), mark('− − −', () => V(X + 3, -1.2, 0.2), 'tick'),
      { ...mark('', () => V(X + 1.4, 3.1, 0), 'board'), text: () => M.mitoStep(cur) });
    let cur = 0;
    ups.push(st => {
      cur = st.c; const u = M.phase(st.c, M.MITO.run), s = u * 5, L = 4;
      // how far the leading end has gone down the path: 0 at y = 2.6 in the cytosol, down to the matrix
      const depth = 4.4 * M.smooth(0.3, 3.8, s), y0 = 2.6 - depth, folded = M.smooth(4, 4.6, s);
      const path = (a, out) => { const y = y0 + a * L; return y < 1.5 ? out.set(X, y, 0) : y < 2.6 ? out.set(X + 0.5 * Math.sin((y - 1.5) * 3), y, 0.15 * Math.cos(y * 4)) : out.set(X + 0.5 * Math.sin(3.3) - 1.4 * (y - 2.6), 2.6 + 0.2 * Math.sin((y - 2.6) * 5), 0.1); };
      chain.set(path); chain.visible = folded < 0.6; pre.visible = s < 4; pre.set((a, out) => path(0.14 * a, out));
      grow(fold, folded); fold.position.set(X + 0.2, -2.3, 0.2);
      grow(hsp, M.smooth(2.6, 3, s) * (1 - M.smooth(4.2, 4.5, s))); hsp.position.set(X + 0.35, Math.max(y0 + 0.3, -2.6), 0.2);
      grow(fold, folded * M.ends(u, 0.04));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
