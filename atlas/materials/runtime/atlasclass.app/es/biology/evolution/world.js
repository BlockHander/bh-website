// The figure: one scene per topic, spread along +x, the camera flying between them page by page.
// Populations are solids that live, die and breed on the clock; data is drawn on the calculus graph paper.
// Colour code throughout: red for what selection acts on (or the allele that matters), blue for a second actor.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, bars, V } from '../kit.js';
import { part, box, cyl, lines, shadeMat, TONE } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { moths: 0, sel: 26, art: 52, drift: 78, hw: 104, limb: 130, cells: 156, dish: 182, tree: 208, spec: 234, blight: 260, origin: 286 };
const TAU = Math.PI * 2;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
// a mesh not made by part(): pickable and lit like one
const tag = (m, name, tone = 'mid') => { Object.assign(m.userData, { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() }); return m; };
// glass and washes: seen in colour, left out of the ink pass so what is inside keeps its outlines
function wash(parent, geo, pal, opacity, name) {
  const mat = shadeMat(pal, { opacity }).clone(); mat.side = THREE.DoubleSide;
  const m = tag(new THREE.Mesh(geo, mat), name, 'faint'); m.userData.noEdge = true; parent.add(m);
  return m;
}
const setMat = (m, pal) => { const mat = shadeMat(pal); if (m.material !== mat) m.material = mat; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void

  // ---------- opener and 7.1: moths on a soot-darkened trunk; birds take the ones they can see ----------
  {
    const TX = ST.moths - 2.3, R = 1.5;
    const tr = asm('trunk', root, { title: "Corteza ennegrecida por el hollín", sub: "el ambiente que realiza la selección" });
    part(tr, cyl(R, 8.4, 48), { pal: 'dark', tone: 'lo', name: "Tronco", pos: [TX, 0, 0] });
    { const seg = [], r = M.rng(5); for (let k = 0; k < 26; k++) { const a = -1.3 + 2.6 * r(), y = -4 + 7 * r(), h = 0.4 + r(); seg.push(TX + Math.sin(a) * (R + 0.005), y, Math.cos(a) * (R + 0.005), TX + Math.sin(a) * (R + 0.005), y + h, Math.cos(a) * (R + 0.005)); } lines(tr, seg, COLOR.axis); }
    const wing = new THREE.Shape(); wing.moveTo(0, 0.02); wing.lineTo(0.36, 0.2); wing.lineTo(0.34, -0.06); wing.lineTo(0.12, -0.2); wing.lineTo(0, -0.08);
    const wingL = new THREE.Shape(); wingL.moveTo(0, 0.02); wingL.lineTo(-0.36, 0.2); wingL.lineTo(-0.34, -0.06); wingL.lineTo(-0.12, -0.2); wingL.lineTo(0, -0.08);
    const wingGeo = new THREE.ExtrudeGeometry([wing, wingL], { depth: 0.03, bevelEnabled: false });
    const bodyGeo = cyl(0.04, 0.34, 10);
    const mg = asm('moths', root, { title: "La población de polillas", sub: "formas clara y oscura; la oscura es hereditaria" });
    const r = M.rng(12), moths = [];
    for (let i = 0; i < M.MOTH.n; i++) {
      const row = Math.floor(i / 4), col = i % 4;
      const a = -1.05 + (col + 0.2 + 0.6 * r()) * 2.1 / 4, y = -3.7 + (row + 0.15 + 0.7 * r()) * 7.4 / 11;
      const g = new THREE.Group(); g.position.set(TX + Math.sin(a) * (R + 0.02), y, Math.cos(a) * (R + 0.02)); g.rotation.set(0, a, (r() - 0.5) * 0.6); mg.add(g);
      const w = part(g, wingGeo, { pal: 'paper', tone: 'mid', name: "Polilla" }); w.userData.home = null;
      const b = part(g, bodyGeo, { pal: 'ink', tone: 'mid', name: "Polilla", pos: [0, -0.02, 0.04] }); b.userData.home = null;
      moths.push({ g, w });
    }
    // the dark fraction, generation by generation: expected (grey) and what these moths did (red)
    const B = graphBoard(root, { at: [ST.moths + 0.6, -2.4, 0], x: [0, 8], y: [0, 1], unit: [0.5, 4], grid: [1, 0.25], ticks: [2, 0.5] });
    const fq = asm('freq', root, { title: "Polillas oscuras, por generación", sub: "la fracción de la población que es oscura" });
    curve(B, fq, x => { const i = Math.min(Math.floor(x), 7), u = x - i; return M.MOTH_F[i] + (M.MOTH_F[i + 1] - M.MOTH_F[i]) * u; }, 0, 8, { pal: 'dark', r: 0.015, tone: 'lo', name: "Esperado" });
    const dots = M.MOTHS.map((G, g) => { const d = dot(fq, { pal: 'red', r: 0.09, name: `Generación ${g}` }); putAt(B, d, g, G.n / M.MOTH.n, 0.08); return d; });
    let gen = 0;
    labels.push(...B.tickLabels({ xName: 'generation', yName: 'dark' }),
      live(() => V(TX - 0.9, 4.75, 0), () => `generation ${gen}`, 'board'));
    ups.push(s => {
      const { k, u, held } = M.mothAt(s.c), G = M.MOTHS[k], N = M.MOTHS[k + 1];
      const next = !held && u >= 0.72; gen = next || held ? k + 1 : k;
      const restart = held ? smoothOut((s.c % (M.MOTH.gens * M.MOTH.len + M.MOTH.rest) - M.MOTH.gens * M.MOTH.len) / M.MOTH.rest) : 1;
      moths.forEach((m, i) => {
        let sc = 1, pal;
        if (held) { pal = N.on[i] ? 'ink' : 'paper'; sc = restart; }
        else if (!next) {
          pal = G.on[i] ? 'ink' : 'paper';
          if (G.dead[i]) { if (u > 0.2) pal = 'red'; sc = 1 - M.smooth((u - 0.3) / 0.25); }
          if (k === 0 && u < 0.12) sc *= M.smooth(u / 0.12);
        } else { pal = N.on[i] ? 'ink' : 'paper'; if (G.dead[i]) sc = M.smooth((u - 0.76) / 0.2); }
        setMat(m.w, pal); m.g.scale.setScalar(Math.max(sc, 1e-3)); m.g.visible = sc > 0.01;
      });
      dots.forEach((d, g) => { d.visible = g <= gen; });
    });
  }
  function smoothOut(x) { return x < 0.75 ? 1 : 1 - M.smooth((x - 0.75) / 0.25); }

  // ---------- 7.2 directional, stabilizing, disruptive: a distribution reshaped ----------
  {
    const kinds = [['directional', "Selección direccional", "se favorece un extremo: la media se desplaza"], ['stabilizing', "Selección estabilizadora", "se favorece el centro: la dispersión se estrecha"], ['disruptive', "Selección disruptiva", "se favorecen ambos extremos: el centro se adelgaza"]];
    const fit = asm('fitness', root, { title: "Aptitud de cada fenotipo", sub: "qué tan bien sobrevive y se reproduce cada valor del rasgo" });
    const before = asm('before', root, { title: "La población inicial", sub: "la distribución del rasgo antes de la selección" });
    kinds.forEach(([k, title, sub], j) => {
      const B = graphBoard(root, { at: [ST.sel - 2.25, 2.3 - j * 2.75, 0], x: [0, 6], y: [0, 2], unit: [0.75, 0.9], grid: [0.5, 0.5], ticks: [6, 6] });
      curve(B, before, x => M.bell(x - 3), 0, 6, { pal: 'dark', r: 0.016, tone: 'lo', name: "Antes" });
      curve(B, fit, x => 1.9 * M.FIT[k](x - 3), 0, 6, { pal: 'blue', r: 0.014, tone: 'lo', name: "Aptitud" });
      const g = asm(k, root, { title, sub });
      const lc = liveCurve(B, g, { pal: 'red', r: 0.035, name: "Después de la selección" });
      labels.push(mark(title, () => B.P(0, 2).add(V(0.05, 0.38, 0)), 'board'));
      if (j === 2) labels.push(mark("valor del rasgo →", () => B.P(6, 0).add(V(0, -0.3, 0)), 'axis'));
      ups.push(s => { const u = M.selU(s.c), fn = M.DIST[k](u); lc.set(x => fn(x - 3), 0, 6); });
    });
    labels.push(live(() => V(ST.sel + 2.3, 4.85, 0), () => `generation ${M.selGen(globalC)}`, 'tick'));
  }
  let globalC = 0;
  ups.unshift(s => { globalC = s.c; });

  // ---------- 7.3 artificial selection: the tallest fifth bred, generation after generation ----------
  {
    const B = graphBoard(root, { at: [ST.art - 3.5 - M.ART.x0 * 0.1, -1.6, 0], x: [M.ART.x0, M.ART.x1], y: [0, 1.15], unit: [0.1, 3], grid: [5, 0.25], ticks: [10, 1] });
    const nb = Math.round((M.ART.x1 - M.ART.x0) / M.ART.bin), cen = i => M.ART.x0 + (i + 0.5) * M.ART.bin;
    const pg = asm('crop', root, { title: "El cultivo", sub: "alturas de las plantas en una generación" });
    const cg = asm('chosen', root, { title: "Los progenitores elegidos", sub: "el 20% más alto, conservado para la reproducción" });
    const popBars = bars(B, pg, nb, { pal: 'base', tone: 'mid', name: "Plantas", opacity: 1 }), chBars = bars(B, cg, nb, { pal: 'red', tone: 'mid', name: "Conservadas", opacity: 1 });
    const popR = Array.from({ length: nb }, (_, i) => [cen(i) - M.ART.bin / 2, cen(i) + M.ART.bin / 2, 0]), chR = popR.map(x => [...x]);
    const cut = rod(cg, { r: 0.025, pal: 'red', name: "Punto de corte" });
    const mn = asm('mean', root, { title: "La altura media", sub: "donde se ubica el promedio del cultivo" });
    const mr = rod(mn, { r: 0.03, pal: 'blue', name: "Media" });
    curve(B, pg, x => M.artDensity(x, 0), M.ART.x0, M.ART.x1, { pal: 'dark', r: 0.014, tone: 'lo', name: "El inicio silvestre" });
    let gen = 0, mean = M.ART.m0;
    labels.push(...[30, 40, 50, 60, 70, 80, 90, 100].map(x => ({ cls: 'tick', html: `${x}`, at: () => B.P(x, 0).add(V(0.12, -0.2, 0)) })),
      mark("altura (cm)", () => B.P(M.ART.x1, 0).add(V(0.3, 0.3, 0)), 'axis'), mark('plants', () => B.P(M.ART.x0, 1.15).add(V(0.45, 0.15, 0)), 'axis'),
      live(() => B.P(M.ART.x0, 1.15).add(V(0.3, 0.7, 0)), () => `generación ${gen}   media ${mean.toFixed(1)} cm`, 'board'));
    ups.push(s => {
      const { k, u, held } = M.artAt(s.c), pick = !held && u > 0.25 && u < 0.72, mv = held ? 1 : M.smooth((u - 0.72) / 0.25);
      mean = M.ART_MEAN[k] + (M.ART_MEAN[k + 1] - M.ART_MEAN[k]) * mv; gen = held || u >= 0.72 ? k + 1 : k;
      const c0 = M.artCut(k);
      for (let i = 0; i < nb; i++) {
        const h = M.artDensity(cen(i), k) * (1 - mv) + M.artDensity(cen(i), k + 1) * mv, kept = pick && cen(i) >= c0;
        popR[i][2] = kept ? 0 : h; chR[i][2] = kept ? h : 0;
      }
      popBars.set(popR); chBars.set(chR);
      cut.visible = pick; if (pick) setRod(cut, B.P(c0, 0, 0.2), B.P(c0, 1.1, 0.2));
      setRod(mr, B.P(mean, 0, 0.22), B.P(mean, 1.08, 0.22));
    });
  }

  // ---------- 7.4 genetic drift: six small and six large populations ----------
  {
    const B = graphBoard(root, { at: [ST.drift - 3.6, -2, 0], x: [0, 60], y: [0, 1], unit: [0.12, 4], grid: [5, 0.125], ticks: [10, 0.25] });
    const sg = asm('small', root, { title: `Seis poblaciones de ${M.DRIFT.small}`, sub: "la deriva es fuerte: los alelos se pierden o se fijan" });
    const lg = asm('large', root, { title: `Seis poblaciones de ${M.DRIFT.large}`, sub: "la deriva es débil: las frecuencias casi no varían" });
    const mk = (set, g, pal, r) => set.map(line => ({ line, c: liveCurve(B, g, { n: 120, pal, r, name: "Frecuencia alélica" }), d: dot(g, { pal, r: r * 2.6, name: "Ahora" }) }));
    const all = [...mk(M.DRIFT_LARGE, lg, 'blue', 0.022), ...mk(M.DRIFT_SMALL, sg, 'red', 0.028)];
    let gen = 0;
    labels.push(...B.tickLabels({ xName: 'generation', yName: "<i>p</i>" }),
      mark(`<i>N</i> = ${M.DRIFT.small}`, () => B.P(60, 1).add(V(0.25, 0.25, 0))), mark(`<i>N</i> = ${M.DRIFT.large}`, () => B.P(60, 0.5).add(V(0.3, 0.4, 0))),
      live(() => B.P(0, 1).add(V(0.1, 0.55, 0)), () => `generation ${Math.floor(gen)}`, 'board'));
    ups.push(s => {
      gen = M.driftGen(s.c);
      for (const L of all) {
        const on = gen > 0.3; L.c.visible = on;
        if (on) L.c.set(x => M.pAt(L.line, x), 0, gen);
        putAt(B, L.d, gen, M.pAt(L.line, gen), 0.07);
      }
    });
  }

  // ---------- 7.5 Hardy–Weinberg: the allele pool and the genotype square ----------
  {
    const S = 4.2, O = V(ST.hw - 1.8, -2.6, 0), D = 0.3;
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const blk = (g, pal, name, tone = 'hi') => { const m = part(g, unitBox, { pal, tone, name }); m.userData.home = null; return m; };
    const place = (m, x0, y0, w, h, d = D) => { m.position.set(O.x + x0 + w / 2, O.y + y0 + h / 2, d / 2); m.scale.set(Math.max(w - 0.03, 1e-3), Math.max(h - 0.03, 1e-3), d); };
    const pool = asm('pool', root, { title: "El acervo génico", sub: "frecuencias alélicas p (A) y q (a)" });
    const pA = blk(pool, 'red', "A, frecuencia p"), pa = blk(pool, 'blue', "a, frecuencia q"), eA = blk(pool, 'red', "A, frecuencia p"), ea = blk(pool, 'blue', "a, frecuencia q");
    const AA = asm('AA', root, { title: "AA", sub: "p × p = p²" }), Aa = asm('Aa', root, { title: 'Aa', sub: "p × q dos veces: 2pq" }), aa = asm('aa', root, { title: "aa", sub: "q × q = q²" });
    const bAA = blk(AA, 'red', 'AA', 'hi'), bAa1 = blk(Aa, 'paper', 'Aa'), bAa2 = blk(Aa, 'paper', 'Aa'), baa = blk(aa, 'blue', 'aa');
    let G = M.hw(0.5);
    const P = (x, y) => V(O.x + x, O.y + y, D + 0.05);
    labels.push(
      live(() => P(G.p * S / 2, G.p * S / 2), () => `<i>p</i>² = ${G.AA.toFixed(2)}`),
      live(() => P(G.p * S + G.q * S / 2, G.p * S / 2), () => `<i>pq</i> = ${(G.Aa / 2).toFixed(2)}`),
      live(() => P(G.p * S / 2, G.p * S + G.q * S / 2), () => `<i>pq</i> = ${(G.Aa / 2).toFixed(2)}`),
      live(() => P(G.p * S + G.q * S / 2, G.p * S + G.q * S / 2), () => `<i>q</i>² = ${G.aa.toFixed(2)}`),
      live(() => P(G.p * S / 2, S + 0.85), () => `<i>p</i> = ${G.p.toFixed(2)}`), live(() => P(G.p * S + G.q * S / 2, S + 0.85), () => `<i>q</i> = ${G.q.toFixed(2)}`),
      mark('sperm', () => P(S + 0.75, S + 0.42), 'axis'), mark('eggs', () => P(-0.35, -0.3), 'axis'));
    ups.push(s => {
      G = M.hw(M.hwP(s.c)); const a = G.p * S, b = S - a;
      place(pA, 0, S + 0.25, a, 0.32); place(pa, a, S + 0.25, b, 0.32);
      place(eA, -0.6, 0, 0.32, a); place(ea, -0.6, a, 0.32, b);
      place(bAA, 0, 0, a, a); place(bAa1, a, 0, b, a); place(bAa2, 0, a, a, b); place(baa, a, a, b, b);
    });
  }

  // ---------- 7.6 homologous forelimbs: one set of bones, four uses ----------
  {
    const SH = V(ST.limb - 2.4, 2.4, 0);
    const unitBox = box(1, 1, 1, 0.3);
    const hg = asm('humerus', root, { title: "Húmero", sub: "el brazo: un hueso" });
    const fg = asm('forearm', root, { title: "Radio y cúbito", sub: "el antebrazo: dos huesos" });
    const wg = asm('wrist', root, { title: "Carpos", sub: "la muñeca: un conjunto de huesos pequeños" });
    const dg = asm('digits', root, { title: "Metacarpianos y falanges", sub: "la mano: cinco dedos" });
    const bone = (g, pal, name) => { const m = part(g, unitBox, { pal, tone: 'hi', name }); m.userData.home = null; return m; };
    const hum = bone(hg, 'red', "Húmero"), rad = bone(fg, 'blue', "Radio"), uln = bone(fg, 'blue', "Cúbito");
    const carp = [0, 1, 2].map(() => bone(wg, 'dark', "Carpiano"));
    const digits = [0, 1, 2, 3, 4].map(k => [0, 1, 2, 3].map(j => bone(dg, 'paper', j === 0 ? "Metacarpiano" : "Falange")));
    const dir = V(), perp = V(), A = V(), Bp = V(), W = V();
    const lay = (m, a, ang, len, w) => {           // a box from point a along angle ang (radians), length len, thickness w
      dir.set(Math.cos(ang), Math.sin(ang), 0);
      m.position.copy(a).addScaledVector(dir, len / 2); m.rotation.set(0, 0, ang); m.scale.set(Math.max(len - 0.04, 0.01), w, w * 0.9);
    };
    let L = M.limbAt(0);
    part(root, new THREE.SphereGeometry(0.3, 20, 14), { pal: 'base', tone: 'lo', name: "Hombro", pos: SH.toArray() });
    labels.push(live(() => SH.clone().add(V(-0.4, 0.9, 0)), () => `${L.name}`, 'board'),
      live(() => SH.clone().add(V(-0.4, 0.45, 0)), () => (L.u < 0.5 ? L.from : L.to).use, 'tick'));
    ups.push(s => {
      L = M.limbAt(s.c); const rd = Math.PI / 180, a0 = L.a0 * rd, a1 = L.a1 * rd;
      lay(hum, SH, a0, L.L0, L.w * 1.3);
      A.copy(SH).add(V(Math.cos(a0) * L.L0, Math.sin(a0) * L.L0, 0));             // the elbow
      perp.set(-Math.sin(a1), Math.cos(a1), 0);
      lay(rad, Bp.copy(A).addScaledVector(perp, L.w * 0.62), a1, L.L1, L.w * 0.85); lay(uln, Bp.copy(A).addScaledVector(perp, -L.w * 0.62), a1, L.L1, L.w * 0.85);
      W.copy(A).add(V(Math.cos(a1) * L.L1, Math.sin(a1) * L.L1, 0));              // the wrist
      carp.forEach((m, j) => { m.position.copy(W).addScaledVector(perp, (j - 1) * L.w * 1.05).add(V(Math.cos(a1) * L.w * 0.6, Math.sin(a1) * L.w * 0.6, 0)); m.rotation.set(0, 0, a1); m.scale.set(L.w * 1.1, L.w, L.w * 0.9); });
      const hand = a1 + L.bend * rd;
      digits.forEach((segs, k) => {
        const ang = hand + (k - 2) * L.spread * rd, sz = k === 0 ? L.thumb : 1;
        Bp.copy(W).addScaledVector(perp, (k - 2) * L.w * 0.75).add(V(Math.cos(a1) * L.w * 1.2, Math.sin(a1) * L.w * 1.2, 0));
        segs.forEach((m, j) => {
          const len = (j === 0 ? L.Lm : L.Lp * (1 - 0.12 * (j - 1))) * sz;
          m.visible = !(k === 0 && j === 3);
          lay(m, Bp, ang, len, L.w * (j === 0 ? 0.62 : 0.5));
          Bp.add(V(Math.cos(ang) * len, Math.sin(ang) * len, 0));
        });
      });
    });
  }

  // ---------- 7.7 common ancestry: three cells, one inheritance ----------
  {
    const C = [V(ST.cells - 3.5, -0.9, 0), V(ST.cells, -0.9, 0), V(ST.cells + 3.4, -0.9, 0)];
    const mem = asm('membrane', root, { title: "Membrana plasmática", sub: "una bicapa lipídica alrededor de cada célula" });
    const cap = new THREE.CapsuleGeometry(0.6, 1.3, 8, 24); cap.rotateZ(Math.PI / 2); cap.scale(1, 1, 0.3);
    part(mem, cap, { pal: 'base', tone: 'mid', name: "Bacteria", pos: C[0].toArray() });
    part(mem, box(2.6, 2.6, 0.26, 0.1), { pal: 'base', tone: 'mid', name: "Célula vegetal", pos: C[1].toArray() });
    part(mem, box(2.85, 2.85, 0.16, 0.12), { pal: 'dark', tone: 'lo', name: "Pared celular", pos: [C[1].x, C[1].y, -0.06] });
    const blob = new THREE.SphereGeometry(1.45, 40, 20); blob.scale(1, 0.92, 0.18);
    part(mem, blob, { pal: 'base', tone: 'mid', name: "Célula animal", pos: C[2].toArray() });
    const dna = asm('dna', root, { title: "ADN", sub: "el material genético: un nucleoide en la bacteria, un núcleo en los eucariontes" });
    part(dna, new THREE.TorusGeometry(0.32, 0.045, 10, 40), { pal: 'blue', tone: 'hi', name: "Cromosoma circular", pos: [C[0].x - 0.2, C[0].y, 0.2] });
    const nucGeo = new THREE.SphereGeometry(0.5, 28, 16); nucGeo.scale(1, 1, 0.45);
    part(dna, nucGeo, { pal: 'blue', tone: 'hi', name: "Núcleo", pos: [C[1].x + 0.45, C[1].y + 0.4, 0.15] });
    part(dna, nucGeo, { pal: 'blue', tone: 'hi', name: "Núcleo", pos: [C[2].x - 0.3, C[2].y + 0.2, 0.15] });
    const org = asm('organelles', root, { title: "Organelos con membrana", sub: "mitocondrias: solo en eucariontes" });
    const mito = new THREE.CapsuleGeometry(0.13, 0.3, 6, 14); mito.rotateZ(Math.PI / 2); mito.scale(1, 1, 0.6);
    for (const [c, dx, dy, a] of [[1, -0.6, -0.6, 0.4], [1, 0.5, -0.7, -0.3], [2, 0.6, -0.5, 0.7], [2, 0.4, 0.6, -0.2], [2, -0.7, -0.6, 0.1]])
      part(org, mito, { pal: 'dark', tone: 'mid', name: "Mitocondria", pos: [C[c].x + dx, C[c].y + dy, 0.12], rot: [0, 0, a] });
    const rb = asm('ribo', root, { title: "Ribosomas", sub: "la misma maquinaria para fabricar proteínas en todas las células" });
    const rgeo = new THREE.SphereGeometry(0.065, 12, 8), r = M.rng(31), ribos = [];
    M.CELLS.ribo.forEach((n, c) => {
      for (let k = 0; k < n; k++) {
        let x, y;
        do { x = (r() * 2 - 1); y = (r() * 2 - 1); } while (c !== 1 && x * x + y * y > 0.85);
        const p = c === 0 ? V(C[0].x + x * 1.15, C[0].y + y * 0.42, 0.14) : c === 1 ? V(C[1].x + x * 1.1, C[1].y + y * 1.1, 0.17) : V(C[2].x + x * 1.3, C[2].y + y * 1.2, 0.17);
        if (c > 0 && p.distanceTo(c === 1 ? V(C[1].x + 0.45, C[1].y + 0.4, 0.15) : V(C[2].x - 0.3, C[2].y + 0.2, 0.15)) < 0.62) { k--; continue; }
        const m = part(rb, rgeo, { pal: 'red', tone: 'mid', name: "Ribosoma", pos: p.toArray() }); m.userData.home = null;
        ribos.push({ m, p, c, ph: r() * TAU });
      }
    });
    // the common ancestor above, its lineages running down to each cell; a pulse of inheritance runs down them
    const anc = asm('ancestor', root, { title: "El ancestro común", sub: "una población cuyos descendientes son las tres células" });
    const top = V(ST.cells - 1.2, 3.4, 0), nodeE = V(ST.cells + 1.7, 2.2, 0), tips = [V(C[0].x, 0.15, 0), V(C[1].x, 0.65, 0), V(C[2].x, 0.65, 0)];
    const segs = [[top, tips[0]], [top, nodeE], [nodeE, tips[1]], [nodeE, tips[2]]];
    for (const [a, b] of segs) setRod(rod(anc, { r: 0.03, pal: 'ink', tone: 'mid', name: "Linaje" }), a, b);
    dot(anc, { r: 0.13, pal: 'ink', name: "Ancestro común" }).position.copy(top);
    dot(anc, { r: 0.09, pal: 'ink', name: "Ancestro de los eucariontes" }).position.copy(nodeE);
    const runners = [0, 1, 2].map(() => { const d = dot(anc, { r: 0.1, pal: 'red', name: "Código genético heredado" }); d.userData.home = null; return d; });
    const routes = [[[top, tips[0]]], [[top, nodeE], [nodeE, tips[1]]], [[top, nodeE], [nodeE, tips[2]]]];
    labels.push(mark("Bacterias", () => C[0].clone().add(V(-0.8, -1.0, 0)), 'board'), mark("Planta", () => C[1].clone().add(V(-0.6, -1.85, 0)), 'board'), mark("Animal", () => C[2].clone().add(V(-0.6, -1.85, 0)), 'board'),
      mark("ancestro común", () => top.clone().add(V(0.25, 0.3, 0))));
    let wave = 0;
    ups.push(s => {
      const T = s.c / M.CELLS.pulse, u = T % 1;
      runners.forEach((d, i) => {
        const rt = routes[i], f = M.smooth(u / 0.55) * rt.length, j = Math.min(Math.floor(f), rt.length - 1);
        d.visible = u < 0.6; d.position.copy(rt[j][0]).lerp(rt[j][1], Math.min(f - j, 1));
      });
      wave = u < 0.55 ? 0 : Math.sin(Math.PI * (u - 0.55) / 0.45);
      for (const R of ribos) { R.m.position.set(R.p.x + 0.03 * Math.sin(s.c * 1.7 + R.ph), R.p.y + 0.03 * Math.cos(s.c * 1.3 + R.ph * 2), R.p.z); R.m.scale.setScalar(1 + 0.45 * wave); }
    });
  }

  // ---------- 7.8 antibiotic resistance: rounds of treatment in a dish ----------
  {
    const O = V(ST.dish, -0.6, 0);
    const dg = asm('dish', root, { title: "La caja de cultivo", sub: "agar, donde crecen las bacterias" });
    part(dg, cyl(3.1, 0.12, 64), { pal: 'paper', tone: 'mid', name: "Plato", pos: [O.x, O.y - 0.06, O.z] });
    part(dg, new THREE.TorusGeometry(3.1, 0.07, 10, 80).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: "Rin", pos: [O.x, O.y + 0.08, O.z] });
    part(dg, cyl(3.02, 0.06, 64), { pal: 'base', tone: 'lo', name: "Agar", pos: [O.x, O.y + 0.03, O.z] });
    const cg = asm('colony', root, { title: "La población bacteriana", sub: "células susceptibles en gris, resistentes en rojo" });
    const bug = new THREE.CapsuleGeometry(0.11, 0.24, 4, 10); bug.rotateZ(Math.PI / 2);
    const r = M.rng(77), bugs = [];
    for (let i = 0; i < M.DRUG.n; i++) {
      const a = r() * TAU, rr = 2.75 * Math.sqrt(r());
      const m = part(cg, bug, { pal: 'dark', tone: 'mid', name: "Bacteria", pos: [O.x + Math.cos(a) * rr, O.y + 0.13, O.z + Math.sin(a) * rr], rot: [0, r() * TAU, 0] });
      m.userData.home = null; bugs.push(m);
    }
    const drug = asm('drug', root, { title: "El antibiótico", sub: "mata las células susceptibles; no causa mutaciones" });
    const film = wash(drug, cyl(3.0, 0.03, 64), 'blue', 0.3, "Antibiótico");
    film.position.set(O.x, O.y + 0.24, O.z); const fm = film.material.uniforms.uOpacity;
    let round = 0, res = 0;
    labels.push(live(() => O.clone().add(V(-3.1, 0, 3.2)), () => `ronda ${round}   resistentes ${res} de ${M.DRUG.n}`, 'board'));
    ups.push(s => {
      const { k, u, held } = M.drugAt(s.c), G = M.BUGS[k], N = M.BUGS[k + 1], next = !held && u >= 0.72;
      round = next || held ? k + 1 : k; res = M.BUGS[round].n;
      const op = held ? 0 : u < 0.12 ? 0 : u < 0.25 ? (u - 0.12) / 0.13 : u < 0.62 ? 1 : u < 0.72 ? 1 - (u - 0.62) / 0.1 : 0;
      fm.value = 0.32 * op; film.visible = op > 0.01;
      const restart = held ? smoothOut((s.c % (M.DRUG.rounds * M.DRUG.len + M.DRUG.rest) - M.DRUG.rounds * M.DRUG.len) / M.DRUG.rest) : 1;
      bugs.forEach((m, i) => {
        let sc = 1, on;
        if (held) { on = N.on[i]; sc = restart; }
        else if (!next) { on = G.on[i]; if (G.dead[i]) sc = 1 - M.smooth((u - 0.3) / 0.25); if (k === 0 && u < 0.1) sc *= M.smooth(u / 0.1); }
        else { on = N.on[i]; if (G.dead[i]) sc = M.smooth((u - 0.74) / 0.22); }
        setMat(m, on ? 'red' : 'dark'); m.scale.setScalar(Math.max(sc, 1e-3)); m.visible = sc > 0.01;
      });
    });
  }

  // ---------- 7.9 phylogeny: a cladogram growing upward in time ----------
  {
    const U = 0.78, O = V(ST.tree - 0.3, -2.4, 0), P = (a, h) => V(O.x + a * U, O.y + h * U, 0), T = M.TREE.top;
    const sg = asm('stem', root, { title: "El linaje y sus nodos", sub: "cada nodo: el ancestro común de todo lo que está arriba" });
    const stem = rod(sg, { r: 0.05, pal: 'ink', name: "Linaje" });
    const nodes = [0, 1, 2, 3, 4].map(j => { const d = dot(sg, { r: 0.12, pal: 'ink', name: "Nodo" }); d.position.copy(P(M.nodeH(j), M.nodeH(j))); return d; });
    const og = asm('outgroup', root, { title: "El grupo externo", sub: "anfioxo: emparentado, pero fuera del grupo estudiado" });
    const bg = asm('branches', root, { title: "Los taxones", sub: "grupos vivos en las puntas: ninguno es ancestro de otro" });
    const br = [0, 1, 2, 3, 4].map(j => rod(j === 0 ? og : bg, { r: 0.04, pal: j === 0 ? 'dark' : 'ink', name: M.TAXA[j] }));
    const tips = M.TAXA.map((n, j) => dot(j === 0 ? og : bg, { r: 0.1, pal: j === 0 ? 'dark' : 'ink', name: n }));
    const tg = asm('traits', root, { title: "Caracteres derivados compartidos", sub: "cada uno se adquirió una sola vez, en la rama inferior al grupo que lo comparte" });
    const th = [0, 1, 2, 3].map(t => (M.nodeH(t) + M.nodeH(t + 1)) / 2).concat([(M.nodeH(4) + T) / 2]);
    const marks = th.map((h, t) => { const m = part(tg, box(0.62, 0.13, 0.13, 0.03), { pal: 'red', tone: 'hi', name: M.TRAITS[t] }); m.position.copy(P(h, h)); m.rotation.z = -Math.PI / 4; m.userData.home = null; return m; });
    let sNow = 0;
    labels.push(...M.TAXA.map((n, j) => mark(n, () => sNow >= T - 1e-6 ? P(j < 5 ? 2 * M.nodeH(j) - T : T, T).add(V(-0.45, 0.42, 0)) : null)),
      ...M.TRAITS.map((n, t) => mark(n, () => sNow >= th[t] ? P(th[t], th[t]).add(V(0.75, -0.3, 0)) : null, 'tick')),
      mark("tiempo →", () => P(-6.4, 3).add(V(0, 0, 0)), 'axis'));
    ups.push(s => {
      const h = M.treeS(s.c); sNow = h;
      setRod(stem, P(0, 0), P(h, h));
      br.forEach((m, j) => { const a = M.nodeH(j); m.visible = h > a; if (m.visible) setRod(m, P(a, a), P(a - (h - a), h)); });
      nodes.forEach((d, j) => { d.visible = h >= M.nodeH(j); });
      tips.forEach((d, j) => { d.visible = h >= T - 1e-6; d.position.copy(P(j < 5 ? 2 * M.nodeH(j) - T : T, T)); });
      marks.forEach((m, t) => { m.visible = h >= th[t]; });
    });
  }

  // ---------- 7.10 allopatric speciation: a barrier divides one population ----------
  {
    const O = V(ST.spec, -1.2, 0), HW = 4.2, HD = 2.6;
    part(root, box(2 * HW + 0.6, 0.12, 2 * HD + 0.6, 0.04), { pal: 'board', tone: 'faint', name: "Suelo", pos: [O.x, O.y - 0.06, O.z] });
    const ga = asm('popA', root, { title: "La población occidental", sub: "aislada por la barrera, diverge en un sentido" });
    const gb = asm('popB', root, { title: "La población oriental", sub: "aislada por la barrera, diverge en el otro sentido" });
    const bw = asm('barrier', root, { title: "Una barrera geográfica", sub: "un río: sin flujo génico a través de él" });
    const river = part(bw, box(0.7, 1, 2 * HD + 0.5, 0.05), { pal: 'blue', tone: 'mid', name: "Río" }); river.userData.home = null;
    const bodyGeo = new THREE.SphereGeometry(0.17, 18, 12); bodyGeo.scale(1.45, 0.62, 1);
    const r = M.rng(91), half = M.SPEC.n / 2, folk = [];
    for (let i = 0; i < M.SPEC.n; i++) {
      const west = i < half, hx = (west ? -1 : 1) * (0.7 + r() * (HW - 1)), hz = (r() * 2 - 1) * (HD - 0.3);
      const m = part(west ? ga : gb, bodyGeo, { pal: 'paper', tone: 'mid', name: "Individuo" }); m.userData.home = null;
      folk.push({ m, west, hx, hz, w: 1 + Math.floor(r() * 3), ph: r() * TAU, ph2: r() * TAU, rank: Math.floor(r() * 1000) / 1000 });
    }
    let ph = '';
    labels.push(live(() => O.clone().add(V(-HW, 0.2, -HD - 0.7)), () => ph, 'board'));
    ups.push(s => {
      const S = M.specAt(s.c); ph = S.phase;
      river.visible = S.wall > 0.01; river.scale.y = Math.max(S.wall, 0.01) * 0.45; river.position.set(O.x, O.y + river.scale.y / 2 - 0.02, O.z);
      const mix = 1 - M.smooth(Math.min(S.wall * 1.6, 1)), om = TAU / M.SPEC.loop;
      for (const F of folk) {
        const wide = (HW - 0.3) * Math.sin(om * F.w * S.t + F.ph), x = F.hx * (1 - mix) + wide * mix + 0.25 * Math.sin(om * 3 * S.t + F.ph2) * (1 - mix);
        const z = F.hz + 0.35 * Math.sin(om * 2 * S.t + F.ph2);
        F.m.position.set(O.x + x, O.y + 0.1, O.z + z); F.m.rotation.y = F.ph + 0.4 * Math.sin(om * 4 * S.t + F.ph);
        setMat(F.m, F.rank < S.div ? (F.west ? 'red' : 'blue') : 'paper');
      }
    });
  }

  // ---------- 7.11 variation: a blight crosses a clone field and a varied field ----------
  {
    const O = V(ST.blight, -1.2, 0), SP = 0.62, rows = M.BLIGHT.rows, cols = M.BLIGHT.cols;
    const fields = [['mono', -2.35, "Un campo de clones", "todas las plantas son genéticamente idénticas y susceptibles"], ['diverse', 2.35, "Un campo variado", "genotipos distintos; algunos tienen resistencia"]];
    const stemGeo = cyl(0.045, 1, 8), headGeo = new THREE.SphereGeometry(0.2, 16, 10);
    const r = M.rng(55), plants = [];
    for (const [key, dx, title, sub] of fields) {
      const g = asm(key, root, { title, sub });
      part(g, box(cols * SP + 0.3, 0.14, rows * SP + 0.3, 0.04), { pal: 'base', tone: 'lo', name: "Suelo", pos: [O.x + dx, O.y - 0.07, O.z] });
      for (let k = 0; k < rows * cols; k++) {
        const i = k % cols, j = Math.floor(k / cols), varied = key === 'diverse', h = varied ? 0.55 + 0.5 * r() : 0.8;
        const pv = new THREE.Group(); pv.position.set(O.x + dx + (i - (cols - 1) / 2) * SP, O.y, O.z + (j - (rows - 1) / 2) * SP); g.add(pv);
        const st = part(pv, stemGeo, { pal: 'dark', tone: 'lo', name: "Tallo", pos: [0, h / 2, 0] }); st.scale.y = h;
        const resist = varied && M.RESIST[k];
        const hd = part(pv, headGeo, { pal: resist ? 'blue' : 'paper', tone: 'mid', name: resist ? "Planta resistente" : "Planta susceptible", pos: [0, h + 0.12, 0] }); hd.userData.home = null;
        plants.push({ pv, hd, resist, z: pv.position.z - O.z, base: resist ? 'blue' : 'paper', ph: r() * TAU, standing: true, key });
      }
    }
    const bl = asm('blight', root, { title: "El tizón", sub: "una oleada de patógenos: mata a toda planta sin resistencia" });
    const front = wash(bl, new THREE.BoxGeometry(2 * 2.35 + cols * SP + 0.4, 0.9, 0.18), 'red', 0.3, "Frente del tizón");
    const Z0 = -(rows * SP) / 2 - 0.3, Z1 = (rows * SP) / 2 + 0.3;
    const alive = { mono: 0, diverse: 0 };
    labels.push(live(() => O.clone().add(V(-2.35 - 1.6, 0, Z1 + 0.9)), () => `quedan ${alive.mono} de ${M.PLOT_N}`, 'board'),
      live(() => O.clone().add(V(2.35 - 1.6, 0, Z1 + 0.9)), () => `quedan ${alive.diverse} de ${M.PLOT_N}`, 'board'));
    ups.push(s => {
      const B = M.blightAt(s.c), zf = Z0 + (Z1 - Z0) * B.front;
      front.visible = B.front > 0 && B.front < 1; front.position.set(O.x, O.y + 0.45, O.z + zf);
      alive.mono = alive.diverse = 0;
      for (const P of plants) {
        const w = P.resist ? 0 : M.smooth((zf - P.z) / 0.7) * (1 - B.back);
        P.pv.rotation.x = 1.25 * w; P.pv.rotation.z = 0.05 * Math.sin(s.c * 1.3 + P.ph) * (1 - w);
        P.hd.scale.setScalar(1 - 0.35 * w); setMat(P.hd, w > 0.5 ? 'ink' : P.base);
        if (w < 0.5) alive[P.key]++;
      }
    });
  }

  // ---------- 7.12 origin of life: the Miller–Urey apparatus, circulating ----------
  {
    const O = V(ST.origin, 0, 0), at = (x, y) => V(O.x + x, O.y + y, 0);
    const boil = at(-2.7, -2.0), sparkC = at(0.3, 2.0), trapC = at(2.6, -2.55);
    const path = new THREE.CatmullRomCurve3([boil, at(-2.7, -0.6), at(-2.7, 1.6), at(-1.6, 2.15), sparkC, at(1.7, 2.0), at(2.6, 1.2), at(2.6, -0.8), at(2.6, -2.1), trapC, at(1.6, -2.85), at(-0.6, -2.7), at(-1.9, -2.3)], true, 'centripetal');
    const fl = asm('ocean', root, { title: "El «océano»", sub: "agua hirviendo: el vapor de agua sube a la atmósfera" });
    wash(fl, new THREE.SphereGeometry(0.95, 32, 20), 'paper', 0.25, "Matraz de ebullición").position.copy(boil);
    part(fl, new THREE.TorusGeometry(0.95, 0.025, 8, 64), { pal: 'ink', tone: 'mid', name: "Matraz de ebullición", pos: boil.toArray() });
    part(fl, cyl(0.45, 0.35, 24), { pal: 'dark', tone: 'mid', name: "Calor", pos: [boil.x, boil.y - 1.35, 0] });
    const flame = part(fl, new THREE.ConeGeometry(0.2, 0.45, 16), { pal: 'red', tone: 'mid', name: "Calor", pos: [boil.x, boil.y - 1.0, 0] }); flame.userData.home = null;
    const sk = asm('atmosphere', root, { title: "La «atmósfera» y los «rayos»", sub: "CH₄, NH₃, H₂ y vapor de agua, con chispas de electrodos" });
    wash(sk, new THREE.SphereGeometry(1.25, 32, 20), 'paper', 0.2, "Matraz de gases").position.copy(sparkC);
    part(sk, new THREE.TorusGeometry(1.25, 0.025, 8, 64), { pal: 'ink', tone: 'mid', name: "Matraz de gases", pos: sparkC.toArray() });
    for (const sx of [-1, 1]) setRod(rod(sk, { r: 0.04, pal: 'ink', tone: 'mid', name: "Electrodo" }), at(0.3 + sx * 1.0, 3.4), at(0.3 + sx * 0.28, 2.25));
    const sparks = [0, 1, 2].map(() => rod(sk, { r: 0.028, pal: 'red', tone: 'lit', name: "Chispa" }));
    const cd = asm('condenser', root, { title: "El condensador", sub: "“lluvia”: el enfriamiento vuelve líquido el vapor" });
    wash(cd, new THREE.CylinderGeometry(0.42, 0.42, 1.9, 24, 1, true), 'blue', 0.28, "Camisa de enfriamiento").position.copy(at(2.6, 0.2));
    for (const y of [-0.75, 1.15]) part(cd, new THREE.TorusGeometry(0.42, 0.03, 8, 40).rotateX(Math.PI / 2), { pal: 'blue', tone: 'mid', name: "Camisa de enfriamiento", pos: at(2.6, y).toArray() });
    const tp = asm('trap', root, { title: "La trampa", sub: "donde se acumulan los productos: entre ellos, aminoácidos" });
    wash(tp, new THREE.SphereGeometry(0.4, 24, 16), 'paper', 0.25, "Trampa").position.copy(trapC);
    part(tp, new THREE.TorusGeometry(0.4, 0.022, 8, 40), { pal: 'ink', tone: 'mid', name: "Trampa", pos: trapC.toArray() });
    wash(root, new THREE.TubeGeometry(path, 240, 0.13, 10, true), 'paper', 0.18, "Tubo de vidrio");
    // where along the loop the spark is and where the loop re-enters the water, by nearest sample
    const near = p => { let best = 0, d = Infinity; for (let k = 0; k < 400; k++) { const q = path.getPointAt(k / 400), e = q.distanceTo(p); if (e < d) { d = e; best = k / 400; } } return best; };
    const uSpark = near(sparkC), uBack = near(at(-1.9, -2.3));
    const mg = asm('molecules', root, { title: "Las moléculas", sub: "gases simples en gris; nuevas moléculas orgánicas en rojo" });
    const mgeo = new THREE.SphereGeometry(0.1, 14, 10);
    const mol = Array.from({ length: M.ORIGIN.n }, () => { const m = part(mg, mgeo, { pal: 'dark', tone: 'mid', name: "Molécula" }); m.userData.home = null; return m; });
    const made = u => u > uSpark && u < uBack;
    labels.push(mark('electrodes', () => at(0.3, 3.75)), mark('heat', () => at(-3.75, -3.35)), mark('condenser', () => at(3.15, 0.2)), mark('trap', () => at(3.15, -2.55)));
    ups.push(s => {
      mol.forEach((m, i) => { const u = M.originU(s.c, i); path.getPointAt(u, m.position); setMat(m, made(u) ? 'red' : 'dark'); });
      const f = Math.sin(s.c * 23) * Math.sin(s.c * 7.3);
      sparks.forEach((sp, j) => { sp.visible = f > 0.15 * j; const y = 2.25 + 0.12 * Math.sin(s.c * 31 + j * 2); setRod(sp, at(0.3 - 0.28 + j * 0.19, j % 2 ? y : 2.25), at(0.3 - 0.28 + (j + 1) * 0.19, j % 2 ? 2.25 : y)); });
      flame.scale.set(1, 0.85 + 0.2 * Math.sin(s.c * 9), 1);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
