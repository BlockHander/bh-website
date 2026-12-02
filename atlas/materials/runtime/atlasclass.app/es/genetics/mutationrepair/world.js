// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Color code: the change (a mutated base, a mutant colony, damage, a moved segment) red; the unchanged or the
// comparison blue; DNA ink; new DNA made in repair red. Bases: A red, U/T blue, G ink, C grey.
import * as THREE from 'three';
import { graphBoard, bars, V } from '../kit.js';
import { part, box, cyl } from '../engine/parts.js';
import { mark, card, ball, grow, glass, rod, setRod, chromatid, BASE_PAL, PAIR, moving } from '../gen.js';
import * as M from './model.js';

export const ST = { subst: 0, fluct: 20, ames: 40, repair: 60, rearr: 80, ploidy: 100 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // the four base colors as materials, swapped onto the stubs as the sequence changes
  const PALM = (() => { const g = new THREE.Group(), o = {}; for (const p of ['red', 'blue', 'ink', 'dark']) o[p] = rod(g, { pal: p }).material; return o; })();

  // ---------- opener and 6.1: one codon of β-globin, mutated four ways ----------
  {
    const X = ST.subst, n = M.HBB.length + 1, dx = 0.3, x0 = X - (n - 1) * dx / 2, Y = 0.6;
    card(root, [X, 0], [10, 5.6]);
    const gm = asm('mrnaMut', root, { title: "El inicio del ARNm de la β-globina", sub: "el codón 6 (después de Met) es GAG, glutamato" });
    const bb = rod(gm, { r: 0.06, pal: 'ink', name: "esqueleto del ARNm" });
    const stubs = Array.from({ length: n }, () => rod(gm, { r: 0.05, pal: 'ink', name: "Base" }));
    const gp = asm('protein', root, { title: "La proteína que codifica", sub: "una cuenta por aminoácido" });
    const beads = Array.from({ length: 10 }, () => ball(gp, 'paper', 0.2, "Aminoácido", 'hi'));
    const red = Array.from({ length: 10 }, () => ball(gp, 'red', 0.2, "Aminoácido cambiado", 'hi'));
    let k = 0;
    labels.push({ ...mark('', () => V(X, 2.3, 0), 'board'), text: () => M.MUTS[k].name },
      { ...mark('', () => V(X, 1.85, 0)), text: () => M.MUTS[k].note ?? "GAG en el codón 6: Glu" },
      ...Array.from({ length: n }, (_, i) => ({ ...mark('', () => i < M.MUTS[k].seq.length ? V(x0 + i * dx, Y + 0.6, 0) : null, 'tick'), text: () => M.MUTS[k].seq[i] ?? '' })),
      ...Array.from({ length: 10 }, (_, j) => ({ ...mark('', () => j < M.MUTS[k].protein.length ? V(x0 + (3 * j + 1) * dx, Y - 1.35, 0) : null, 'tick'), text: () => M.MUTS[k].protein[j] ?? '' })));
    ups.push(st => {
      k = M.mutAt(st.c); const S = M.MUTS[k], W = M.MUTS[0], t = (M.phase(st.c, M.SUBST.run) * M.MUTS.length) % 1, e = M.smooth(0.05, 0.25, t);
      setRod(bb, V(x0 - 0.15, Y, 0), V(x0 + (S.seq.length - 0.5) * dx, Y, 0));
      stubs.forEach((r, i) => { const b = S.seq[i]; r.visible = !!b; if (!b) return; setRod(r, V(x0 + i * dx, Y, 0), V(x0 + i * dx, Y + 0.32, 0)); r.material = PALM[BASE_PAL[b]]; const changed = b && b !== W.seq[i] && i >= M.AT6; r.scale.x = r.scale.z = changed ? 0.05 * (1 + 0.8 * e) : 0.05; });
      beads.forEach((m, j) => { const a = S.protein[j], show = !!a && a !== 'Stop', ch = show && a !== W.protein[j]; m.visible = show && !ch; red[j].visible = ch; [m, red[j]].forEach(b => b.position.set(x0 + (3 * j + 1) * dx, Y - 0.9, 0)); });
    });
  }

  // ---------- 6.2 the fluctuation test: separate cultures against one culture sampled ----------
  {
    const X = ST.fluct;
    card(root, [X, 0], [10.4, 6.8]);
    const B1 = graphBoard(root, { at: [X - 4.4, 0.4, 0], x: [0, 20], y: [0, 16], unit: [0.42, 0.14], grid: [0, 4], ticks: [5, 8] });
    const B2 = graphBoard(root, { at: [X - 4.4, -2.9, 0], x: [0, 20], y: [0, 16], unit: [0.42, 0.14], grid: [0, 4], ticks: [5, 8] });
    const g1 = asm('cultures', root, { title: "20 cultivos separados", sub: "casi todos ninguna, unos pocos premios mayores: varianza ≫ media" });
    const g2 = asm('samples', root, { title: "20 muestras de un mismo cultivo", sub: "todas parecidas: varianza ≈ media" });
    const b1 = bars(B1, g1, 20, { pal: 'red', name: "Colonias resistentes" }), b2 = bars(B2, g2, 20, { pal: 'blue', name: "Colonias resistentes" });
    labels.push(...B1.tickLabels({ xName: 'culture', yName: 'resistant' }), ...B2.tickLabels({ xName: 'sample', yName: 'resistant' }),
      mark(`${M.CULTURES[13]} (fuera de la escala)`, () => B1.P(13.5, 16).add(V(0, 0.25, 0)), 'tick'),
      mark(`media ${M.mean(M.CULTURES)}, varianza ${Math.round(M.variance(M.CULTURES))}`, () => B1.P(5.5, 14), 'board'),
      mark(`media ${M.mean(M.SAMPLES)}, varianza ${M.variance(M.SAMPLES).toFixed(1)}`, () => B2.P(5.5, 14), 'board'));
    ups.push(st => {
      const g = M.fluctU(st.c);
      b1.set(M.CULTURES.map((v, i) => [i + 0.15, i + 0.85, Math.min(v, 16) * g]));
      b2.set(M.SAMPLES.map((v, i) => [i + 0.15, i + 0.85, v * g]));
    });
  }

  // ---------- 6.3 the Ames test: two plates ----------
  {
    const X = ST.ames, R = 1.9;
    card(root, [X, 0], [9.6, 6]);
    const gc = asm('control', root, { title: "Placa de control", sub: "revertantes his⁺ espontáneas" });
    const gt = asm('testPlate', root, { title: "Placa con la sustancia de prueba", sub: "y extracto de hígado (S9)" });
    const geo = new THREE.SphereGeometry(0.06, 10, 8);
    const plate = (g, cx, list) => {
      part(g, cyl(R, 0.1, 64), { pal: 'board', tone: 'lo', name: "Caja de Petri", pos: [cx, 0, -0.05], rot: [Math.PI / 2, 0, 0] });
      const m = new THREE.InstancedMesh(geo, rod(new THREE.Group(), { pal: 'red' }).material, list.length); m.userData = { part: "Colonia revertante", tone: 0.6, baseTone: 0.6, home: null, ex: V() }; m.frustumCulled = false; g.add(m);
      const d = new THREE.Object3D(); return { m, d, list, cx };
    };
    const P = [plate(gc, X - 2.2, M.COLONIES.control), plate(gt, X + 2.2, M.COLONIES.test)];
    let shown = [0, 0];
    labels.push(mark('control', () => V(X - 2.2, R + 0.4, 0)), mark("sustancia de prueba + S9", () => V(X + 2.2, R + 0.4, 0)),
      { ...mark('', () => V(X - 2.2, -R - 0.45, 0), 'board'), text: () => `${shown[0]} colonies` }, { ...mark('', () => V(X + 2.2, -R - 0.45, 0), 'board'), text: () => `${shown[1]} colonies` });
    ups.push(st => {
      const g = M.amesU(st.c);
      P.forEach((p, k) => {
        let n = 0;
        p.list.forEach(([x, y, t], i) => { const on = t < g; if (on) n++; p.d.position.set(p.cx + x * R, y * R, 0.05); p.d.scale.setScalar(on ? 1 : 1e-4); p.d.updateMatrix(); p.m.setMatrixAt(i, p.d.matrix); });
        p.m.instanceMatrix.needsUpdate = true; shown[k] = n;
      });
    });
  }

  // ---------- 6.4 nucleotide excision repair of a thymine dimer ----------
  {
    const X = ST.repair, N = M.NER, dx = 0.36, x0 = X - (N.n - 1) * dx / 2, yT = 0.5, yB = -0.5;
    card(root, [X, 0.3], [10, 5.6]);
    // the damaged (top) strand: T T at the dimer, the rest a repeating sequence
    const seq = 'GACTGCATGCATTCAGCATGCAGT'.split(''); seq[N.dimer] = seq[N.dimer + 1] = 'T';
    const gs = asm('dnaRepair', root, { title: "El ADN", sub: "la cadena dañada arriba, su pareja intacta abajo" });
    const bot = rod(gs, { r: 0.06, pal: 'ink', name: "Cadena sin daño (molde)" }); setRod(bot, V(x0 - 0.2, yB, 0), V(x0 + (N.n - 0.5) * dx, yB, 0)); bot.userData.home = bot.position.clone();
    seq.forEach((b, i) => { const r = rod(gs, { r: 0.05, pal: BASE_PAL[PAIR[b]], name: PAIR[b] }); setRod(r, V(x0 + i * dx, yB, 0), V(x0 + i * dx, -0.04, 0)); r.userData.home = r.position.clone(); });
    const topL = rod(gs, { r: 0.06, pal: 'ink', name: "Cadena dañada" }), topR = rod(gs, { r: 0.06, pal: 'ink', name: "Cadena dañada" });
    const [c0, c1] = N.cut, inside = i => i >= c0 && i < c1;
    const old = seq.map((b, i) => { const r = rod(gs, { r: 0.05, pal: BASE_PAL[b], name: b }); return { r, i, b }; });
    const gd = asm('dimer', root, { title: "El dímero de timina", sub: "la luz UV une dos T adyacentes; la hélice se tuerce" });
    const dim = moving(part(gd, box(2 * dx - 0.05, 0.16, 0.18, 0.03), { pal: 'red', tone: 'hi', name: "Dímero de timina" }));
    const gx = asm('excised', root, { title: "El fragmento escindido", sub: `${N.cut[1] - N.cut[0]} nucleótidos cortados alrededor del dímero` });
    const piece = new THREE.Group(); gx.add(piece);
    const pb = rod(piece, { r: 0.06, pal: 'ink', name: "Oligonucleótido escindido" });
    const pStubs = old.filter(o => inside(o.i)).map(o => { const r = rod(piece, { r: 0.05, pal: BASE_PAL[o.b], name: o.b }); return { r, i: o.i }; });
    const gn = asm('patch', root, { title: "El parche de reparación", sub: "la ADN polimerasa rellena el hueco; la ligasa lo sella" });
    const nb = rod(gn, { r: 0.065, pal: 'red', name: "ADN nuevo" });
    const nStubs = old.filter(o => inside(o.i)).map(o => { const b = o.b, r = rod(gn, { r: 0.05, pal: BASE_PAL[b], name: b }); return { r, i: o.i }; });
    const pol = ball(gn, 'paper', 0.4, "ADN polimerasa", 'mid', glass('paper', 0.5));
    const lig = ball(gn, 'ink', 0.16, "ADN ligasa");
    let stage = 0;
    labels.push({ ...mark('', () => V(X, 2.5, 0), 'board'), text: () => M.NER_STAGES[stage][1] }, mark('5′', () => V(x0 - 0.45, yT, 0)), mark('3′', () => V(x0 - 0.45, yB, 0)));
    ups.push(st => {
      const u = M.nerU(st.c), ls = M.loopScale(u); stage = M.nerStage(st.c);
      const lift = M.smooth(0.36, 0.5, u), fill = M.smooth(0.56, 0.74, u), seal = u > 0.76;
      // the strand outside the cut stays; inside, the old piece lifts away and new DNA fills in
      setRod(topL, V(x0 - 0.2, yT, 0), V(x0 + (c0 - 0.5) * dx, yT, 0)); setRod(topR, V(x0 + (c1 - 0.5) * dx, yT, 0), V(x0 + (N.n - 0.5) * dx, yT, 0));
      old.forEach(o => { if (inside(o.i)) { o.r.visible = false; return; } setRod(o.r, V(x0 + o.i * dx, yT, 0), V(x0 + o.i * dx, 0.04, 0)); });
      piece.position.set(0, 1.4 * lift, 0); piece.visible = u < 0.55 && ls > 0.02;
      setRod(pb, V(x0 + (c0 - 0.5) * dx, yT, 0), V(x0 + (c1 - 0.5) * dx, yT, 0));
      pStubs.forEach(p => { const kink = p.i === N.dimer || p.i === N.dimer + 1 ? 0.08 : 0; setRod(p.r, V(x0 + p.i * dx, yT, 0), V(x0 + p.i * dx + kink * (p.i === N.dimer ? 1 : -1), 0.04 + kink, 0)); });
      dim.position.set(x0 + (N.dimer + 0.5) * dx, 0.22 + 1.4 * lift, 0.05); dim.visible = piece.visible;
      const xf = c0 + (c1 - c0) * fill;
      nb.visible = fill > 0.01 && ls > 0.02; setRod(nb, V(x0 + (c0 - 0.5) * dx, yT, 0), V(x0 + (xf - 0.5) * dx, yT, 0));
      nStubs.forEach(p => { p.r.visible = p.i < xf - 0.5 && ls > 0.02; setRod(p.r, V(x0 + p.i * dx, yT, 0), V(x0 + p.i * dx, 0.04, 0)); });
      pol.position.set(x0 + (xf - 0.3) * dx, yT + 0.2, 0.1); grow(pol, fill > 0.01 && fill < 0.99 ? ls : 0);
      lig.position.set(x0 + (c1 - 0.5) * dx, yT + 0.25, 0.1); grow(lig, seal && u < 0.9 ? ls : 0);
      // the cut marks: the strand opens at both ends of the patch
      topL.visible = topR.visible = ls > 0.02;
    });
  }

  // ---------- 6.5 rearrangements: one chromosome, five arrangements ----------
  {
    const X = ST.rearr, Y = 0.2, w = 0.95, R = 0.24;
    card(root, [X, 0], [10.4, 5]);
    const gc = asm('segments', root, { title: "Los segmentos del cromosoma", sub: "de A a G, el centrómero entre D y E" });
    const gm = asm('moved', root, { title: "Qué cambió", sub: "segmentos perdidos, duplicados o invertidos" });
    const segs = Array.from({ length: 9 }, () => ({ m: moving(part(gc, new THREE.CapsuleGeometry(R, w - 2 * R - 0.06, 6, 14), { pal: 'paper', tone: 'hi', name: "Segmento" })), r: moving(part(gm, new THREE.CapsuleGeometry(R, w - 2 * R - 0.06, 6, 14), { pal: 'red', tone: 'hi', name: "Segmento cambiado" })) }));
    segs.forEach(s => { s.m.rotation.z = s.r.rotation.z = Math.PI / 2; });
    const cen = ball(gc, 'ink', 0.2, "Centrómero");
    let k = 0, items = [];
    labels.push({ ...mark('', () => V(X, 2, 0), 'board'), text: () => M.MODES[k].name },
      ...Array.from({ length: 9 }, (_, i) => ({ ...mark('', () => items[i] ? V(items[i].x, Y - 0.6, 0) : null, 'tick'), text: () => items[i]?.label ?? '' })));
    ups.push(st => {
      k = M.rearrAt(st.c); const order = M.MODES[k].order, t = (M.phase(st.c, M.REARR.run) * M.MODES.length) % 1, e = M.smooth(0.05, 0.25, t);
      const [l, r] = order.split('|'), letters = (l + r).split(''), x0 = X - (letters.length * w + 0.4) / 2 + w / 2;
      items = letters.map((c, i) => ({ x: x0 + i * w + (i >= l.length ? 0.4 : 0), label: c.toUpperCase() + (c !== c.toUpperCase() ? ' ↺' : ''), changed: c !== c.toUpperCase() || (k === 2 && (i === 3 || i === 4)) }));
      if (k === 1) items[l.length + 1].changed = true;    // where F was lost, G now sits beside E
      segs.forEach((s, i) => { const it = items[i]; s.m.visible = !!it && !it.changed; s.r.visible = !!it && it.changed; if (!it) return; for (const m of [s.m, s.r]) { m.position.set(it.x, Y, 0); m.scale.set(1, it.changed ? Math.max(e, 0.05) : 1, 1); } });
      cen.position.set(x0 + l.length * w - w / 2 + 0.2, Y, 0.05);
    });
  }

  // ---------- 6.6 karyotypes: euploid, aneuploid, polyploid ----------
  {
    const X = ST.ploidy, lens = [1.3, 0.9, 0.55];
    card(root, [X, 0], [9.6, 5.6]);
    const gk = asm('karyotype', root, { title: "El cariotipo", sub: "tres tipos de cromosoma; cuántos de cada uno" });
    const gx = asm('extra', root, { title: "De más o de menos", sub: "un cromosoma por encima (o por debajo) del número habitual" });
    const pool = lens.map((L, j) => Array.from({ length: 4 }, (_, i) => ({ n: chromatid(gk, j === 0 ? 'blue' : j === 1 ? 'paper' : 'dark', L, `Cromosoma ${j + 1}`, 0.14), x: chromatid(gx, 'red', L, `Cromosoma ${j + 1} extra`, 0.14) })));
    let k = 0;
    labels.push({ ...mark('', () => V(X, 2.3, 0), 'board'), text: () => `${M.KARYO[k].name}: ${M.KARYO[k].label} = ${M.count(k)}` },
      ...lens.map((_, j) => mark(`${j + 1}`, () => V(X - 2.8 + j * 2.8, -1.6, 0), 'tick')));
    ups.push(st => {
      k = M.karyoAt(st.c); const sets = M.KARYO[k].sets, t = (M.phase(st.c, M.PLOIDY.run) * M.KARYO.length) % 1, e = M.smooth(0.05, 0.25, t);
      pool.forEach((list, j) => list.forEach((c, i) => {
        const on = i < sets[j], extra = on && k === 1 && j === 1 && i === 2;   // the trisomy's third copy
        c.n.visible = on && !extra; c.x.visible = extra;
        for (const m of [c.n, c.x]) { m.position.set(X - 2.8 + j * 2.8 + (i - (sets[j] - 1) / 2) * 0.45, 0.3, 0); m.scale.setScalar(extra ? Math.max(e, 0.05) : 1); }
      }));
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
