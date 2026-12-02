// The figure: one scene per topic, spread along +x, the camera flying between them page by page.
// Colour code throughout: old or template DNA in ink, what is being made on the page in red (new DNA, RNA, the
// mutated base), a second actor in blue (RNA primers, tRNAs, the repressor, the activator). Proteins are paper solids.
import * as THREE from 'three';
import { rod, setRod, dot, graphBoard, bars, V } from '../kit.js';
import { part, box, cyl, lines, liveTube, shadeMat, TONE } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

export const ST = { dna: 0, fork: 30, tx: 60, tl: 90, lac: 120, spec: 150, mut: 180, bio: 210 };
const TAU = Math.PI * 2;
const BASE_PAL = { A: 'red', T: 'blue', U: 'blue', G: 'ink', C: 'dark' };
const PURINE = { A: 1, G: 1 };
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const moving = m => { m.userData.home = null; return m; };
// an InstancedMesh, pickable and lit like a part
function instanced(parent, geo, pal, n, name, tone = 'mid') {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { part: name, tone: TONE[tone], baseTone: TONE[tone], home: null, ex: V() };
  m.frustumCulled = false; parent.add(m);
  return m;
}
const dummy = new THREE.Object3D();
function setInst(m, i, x, y, z, sx = 1, sy = 1, sz = 1) {
  dummy.position.set(x, y, z); dummy.scale.set(sx, sy, sz); dummy.rotation.set(0, 0, 0); dummy.updateMatrix();
  m.setMatrixAt(i, dummy.matrix);
}
// a translucent paper solid (a ribosome, a polymerase), so what it holds stays in view
const glass = (pal = 'paper', opacity = 0.55) => { const m = shadeMat(pal, { opacity }).clone(); m.depthWrite = false; return m; };
// a flexible strand: liveTube of n segments; set(fn) with fn(u in [0, 1]) → Vector3 into a reused point
function strand(parent, n, r, pal, name, tone = 'hi') {
  const geo = liveTube(n, r, 10), m = moving(part(parent, geo, { pal, tone, name }));
  const pts = Array.from({ length: n + 1 }, () => V());
  m.set = fn => { for (let i = 0; i <= n; i++) fn(i / n, pts[i]); geo.update(pts); };
  m.frustumCulled = false; m.pts = pts;
  return m;
}
const sphere = new THREE.SphereGeometry(1, 28, 18);
const blob = (parent, pal, [sx, sy, sz], name, mat) => { const m = moving(part(parent, sphere, { pal, tone: 'mid', name, mat })); m.scale.set(sx, sy, sz); m.userData.s = [sx, sy, sz]; return m; };
const scaleBlob = (m, k) => { const [a, b, c] = m.userData.s; m.scale.set(a * k + 1e-4, b * k + 1e-4, c * k + 1e-4); m.visible = k > 0.01; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 6.1 the double helix, and a strand of RNA ----------
  {
    const X = ST.dna, seq = M.HELIX.seq, N = seq.length, rise = 0.36, R = 1, twist = TAU / M.HELIX.turn, off = 0.78 * Math.PI;
    const g = new THREE.Group(); g.position.set(X, 1.3, 0); root.add(g);
    const x0 = -(N - 1) * rise / 2, at = (i, s) => { const a = i * twist + (s ? off : 0); return V(x0 + i * rise, R * Math.cos(a), R * Math.sin(a)); };
    const bb = asm('backbone', g, { title: "Los esqueletos de azúcar y fosfato", sub: "dos cadenas, antiparalelas" });
    for (const s of [0, 1]) {
      const pts = []; for (let k = 0; k <= (N - 1) * 8; k++) { const i = k / 8, a = i * twist + (s ? off : 0); pts.push(V(x0 + i * rise, R * Math.cos(a), R * Math.sin(a))); }
      part(bb, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.08, 10), { pal: 'paper', tone: 'hi', name: s ? "Cadena 2 (3′→5′)" : "Cadena 1 (5′→3′)" });
      for (let i = 0; i < N; i++) part(bb, new THREE.SphereGeometry(0.13, 14, 10), { pal: 'dark', tone: 'lo', name: "Fosfato", pos: at(i, s).toArray() });
    }
    const pr = asm('pairs', g, { title: "Pares de bases", sub: "A con T, G con C, mediante puentes de hidrógeno" });
    const pairs = { A: 'T', T: 'A', G: 'C', C: 'G' };
    for (let i = 0; i < N; i++) {
      const a = at(i, 0), b = at(i, 1), b1 = seq[i], b2 = pairs[b1], k = PURINE[b1] ? 0.56 : 0.44, mid = a.clone().lerp(b, k);
      const r1 = rod(pr, { r: 0.075, pal: BASE_PAL[b1], name: b1 }), r2 = rod(pr, { r: 0.075, pal: BASE_PAL[b2], name: b2 });
      setRod(r1, a, mid.clone().lerp(a, 0.04)); setRod(r2, mid.clone().lerp(b, 0.04), b);
      r1.userData.home = r1.position.clone(); r2.userData.home = r2.position.clone();
    }
    // RNA: one strand, U for T, bending freely
    const rg = asm('rna', root, { title: "ARN", sub: "monocatenario; ribosa; U en lugar de T" });
    const rs = M.GENE.mrna.slice(0, 14), nR = rs.length, rx0 = X - (nR - 1) * 0.25, ry = -2.3;
    const back = strand(rg, 80, 0.075, 'paper', "Esqueleto del ARN");
    const stubs = [...rs].map(b => rod(rg, { r: 0.07, pal: BASE_PAL[b], name: b }));
    const rp = (u, c, p) => p.set(rx0 + u * (nR - 1) * 0.5, ry + 0.28 * Math.sin(u * 7 - c * 1.1), 0.3 * Math.cos(u * 5 - c * 0.8));
    const A = V(), Bv = V(), T0 = V(), T1 = V();
    const lab = (_, p) => { const v = V(); return () => g.localToWorld(v.copy(p)); };
    labels.push(
      mark('5′', lab(0, at(0, 0).add(V(-0.35, 0, 0)))), mark('3′', lab(0, at(N - 1, 0).add(V(0.35, 0, 0)))),
      mark('3′', lab(0, at(0, 1).add(V(-0.35, 0, 0)))), mark('5′', lab(0, at(N - 1, 1).add(V(0.35, 0, 0)))),
      mark('DNA', () => V(X - 4.4, 1.3, 0), 'board'), mark('RNA', () => V(X - 4.4, ry, 0), 'board'),
      mark('5′', () => V(rx0 - 0.35, ry, 0)), mark('3′', () => V(rx0 + (nR - 1) * 0.5 + 0.35, ry, 0)));
    ups.push(s => {
      g.rotation.x = M.helixTurn(s.c);
      back.set((u, p) => rp(u, s.c, p));
      stubs.forEach((m, i) => { const u = i / (nR - 1); rp(u, s.c, A); rp(Math.min(u + 0.01, 1), s.c, T0); rp(Math.max(u - 0.01, 0), s.c, T1);
        T0.sub(T1).normalize(); Bv.set(-T0.y, T0.x, 0).normalize(); if (Bv.y < 0) Bv.negate(); setRod(m, A, T1.copy(A).addScaledVector(Bv, PURINE[rs[i]] ? 0.6 : 0.45)); });
    });
  }

  // ---------- 6.2 the replication fork, drawn in its own frame: the parent duplex flows in from the right ----------
  {
    const F = M.FORK, O = ST.fork + 1.5, W = (x, y, z = 0) => V(O + x, y, z);
    // the top template's path: arm (3′ end at left), diagonal into the fork, duplex; the bottom one is its mirror
    const P0 = [F.left, F.armY], P1 = [F.knee, F.armY], P2 = [0, F.duY], P3 = [F.right, F.duY];
    const L1 = P1[0] - P0[0], L2 = Math.hypot(P2[0] - P1[0], P2[1] - P1[1]), L3 = P3[0] - P2[0], Lt = L1 + L2 + L3;
    const along = p => p < L1 ? [P0[0] + p, P0[1]] : p < L1 + L2 ? [P1[0] + (P2[0] - P1[0]) * (p - L1) / L2, P1[1] + (P2[1] - P1[1]) * (p - L1) / L2] : [P2[0] + p - L1 - L2, P2[1]];
    const pg = asm('parent', root, { title: "Las cadenas parentales", sub: "separadas; cada una es un molde" });
    for (const sg of [1, -1]) for (const [a, b] of [[P0, P1], [P1, P2], [P2, P3]]) { const r = rod(pg, { r: 0.07, pal: 'ink', name: sg > 0 ? "Molde de la cadena líder" : "Molde de la cadena retrasada" }); setRod(r, W(a[0], sg * a[1]), W(b[0], sg * b[1])); r.userData.home = r.position.clone(); }
    const nT = Math.ceil(Lt / F.nt), stubGeo = new THREE.CylinderGeometry(0.045, 0.045, 1, 6);
    const tst = instanced(pg, stubGeo, 'dark', 2 * nT, "Base molde");
    const lead = asm('leading', root, { title: "La cadena líder", sub: "sintetizada de forma continua, hacia la horquilla" });
    const lr = rod(lead, { r: 0.07, pal: 'red', name: "Cadena líder (nueva)" });
    const leadTip = F.knee - 0.25;
    setRod(lr, W(F.left, F.inY), W(leadTip, F.inY)); lr.userData.home = lr.position.clone();
    const lagG = asm('lagging', root, { title: "La cadena retrasada", sub: "se sintetiza alejándose de la horquilla, en fragmentos de Okazaki" });
    const nst = instanced(root, stubGeo, 'red', 2 * nT, "Base nueva");
    const frags = Array.from({ length: 6 }, () => ({ d: rod(lagG, { r: 0.07, pal: 'red', name: "Fragmento de Okazaki" }) }));
    const prim = asm('primer', root, { title: "Cebadores de ARN", sub: "un breve inicio de ARN para cada fragmento" });
    frags.forEach(f => { f.p = rod(prim, { r: 0.085, pal: 'blue', name: "Cebador de ARN" }); });
    const polG = asm('pol', root, { title: "ADN polimerasa", sub: "agrega nucleótidos solo a un extremo 3′" });
    const pol1 = blob(polG, 'paper', [0.42, 0.34, 0.34], "ADN polimerasa (líder)", glass());
    const pol2 = blob(polG, 'paper', [0.42, 0.34, 0.34], "ADN polimerasa (retrasada)", glass());
    pol1.position.copy(W(leadTip + 0.15, F.inY + 0.05));
    const hel = asm('helicase', root, { title: "Helicasa", sub: "abre el dúplex parental en la horquilla" });
    const hr = moving(part(hel, new THREE.TorusGeometry(0.42, 0.13, 12, 28), { pal: 'paper', tone: 'hi', name: "Helicasa" }));
    hr.position.copy(W(0.05, 0)); hr.rotation.y = Math.PI / 2;
    const topo = asm('topo', root, { title: "Topoisomerasa", sub: "alivia la torsión delante de la horquilla" });
    const tr = moving(part(topo, new THREE.TorusGeometry(0.3, 0.1, 10, 24), { pal: 'dark', tone: 'hi', name: "Topoisomerasa" }));
    tr.position.copy(W(3.6, 0)); tr.rotation.y = Math.PI / 2;
    const lig = asm('ligase', root, { title: "ADN ligasa", sub: "une los fragmentos en una sola cadena" });
    const ligs = frags.map(() => blob(lig, 'ink', [0.16, 0.16, 0.16], "ADN ligasa"));
    const fade = x => Math.min(1, (x - F.left) / 0.6, (F.right - x) / 0.6);
    labels.push(
      mark('3′', () => W(F.left - 0.35, F.armY)), mark('5′', () => W(F.left - 0.35, F.inY)),
      mark('5′', () => W(F.left - 0.35, -F.armY)), mark('3′', () => W(F.left - 0.35, -F.inY)),
      mark('5′', () => W(F.right + 0.35, F.duY)), mark('3′', () => W(F.right + 0.35, -F.duY)),
      mark("cadena líder", () => W(-6.5, F.inY - 0.55)), mark("cadena retrasada", () => W(-6.5, -F.inY + 0.55)),
      mark('helicase', () => W(0.3, 0.95)), mark('topoisomerase', () => W(3.6, 0.95)), mark("la horquilla avanza →", () => W(1.2, -1.2)),
      mark("Fragmento de Okazaki", () => W(-5, -2.05)), mark("Cebador de ARN", () => W(-1.2, -2.5)));
    ups.push(s => {
      const fed = M.forkFed(s.c), k0 = Math.floor(s.c / F.T);
      // fragments on the bottom arm (what is made, what is primed, what is sealed)
      const live = [];
      frags.forEach((f, j) => {
        const k = k0 - j, o = M.okazaki(k, s.c);
        const vis = o && o.right > F.left; f.d.visible = f.p.visible = !!vis; ligs[j].visible = false;
        if (!vis) return;
        const l = Math.max(o.left, F.left); live.push([l, o.right]);
        setRod(f.d, W(l, -F.inY), W(o.right, -F.inY));
        const next = k * F.T + F.T + F.frag / F.vpol;          // when fragment k + 1 reaches this one's primer
        const tp = s.c - next;
        if (tp < 0.5) setRod(f.p, W(Math.max(o.right - 0.45, l), -F.inY), W(o.right, -F.inY)); else f.p.visible = false;
        if (tp > 0.5 && tp < 1.9) { ligs[j].visible = true; ligs[j].position.copy(W(o.right, -F.inY - 0.05, 0.12)); }
        if (j === 0) { pol2.position.copy(W(o.left - 0.12, -F.inY - 0.05)); pol2.visible = !o.done; }
      });
      // template bases flowing through, and the new bases opposite them where a new strand exists
      let ni = 0;
      for (let i = 0; i < nT; i++) {
        const p = Lt - M.mod(i * F.nt + fed, Lt), [x, y] = along(p), sc = Math.max(0, fade(x)) * 0.25;
        setInst(tst, i, O + x, y - sc / 2, 0, 1, sc + 1e-4, 1); setInst(tst, nT + i, O + x, -y + sc / 2, 0, 1, sc + 1e-4, 1);
        if (p > L1 || sc <= 0) continue;
        if (x < leadTip) setInst(nst, ni++, O + x, F.inY + sc / 2, 0, 1, sc, 1);
        if (live.some(([a, b]) => x > a && x < b)) setInst(nst, ni++, O + x, -F.inY - sc / 2, 0, 1, sc, 1);
      }
      nst.count = ni; tst.instanceMatrix.needsUpdate = nst.instanceMatrix.needsUpdate = true;
      hr.rotation.x = s.c * 2.2; tr.rotation.x = s.c * 3;
    });
  }

  // ---------- 6.3 transcription (top) and RNA processing (below) ----------
  {
    const X = ST.tx, Y = 1.6;
    const dg = asm('template', root, { title: "El ADN", sub: "cadena molde leída 3′→5′" });
    const cod = strand(dg, 160, 0.07, 'dark', "Cadena codificante (no molde)"), tem = strand(dg, 160, 0.07, 'ink', "Cadena molde");
    const prm = moving(part(dg, box(1.1, 0.75, 0.32, 0.06), { pal: 'dark', tone: 'lo', name: "Promotor", pos: [X - 5.0, Y, -0.1] }));
    const trm = moving(part(dg, box(0.8, 0.75, 0.32, 0.06), { pal: 'base', tone: 'lo', name: "Terminador", pos: [X + 4.95, Y, -0.1] }));
    prm.userData.home = prm.position.clone(); trm.userData.home = trm.position.clone();
    const pg = asm('rnap', root, { title: "ARN polimerasa", sub: "abre el ADN y construye ARN 5′→3′" });
    const pol = blob(pg, 'paper', [1.0, 0.7, 0.6], "ARN polimerasa", glass('paper', 0.5));
    const rg = asm('transcript', root, { title: "El transcrito de ARN", sub: "complementario a la cadena molde" });
    const rna = strand(rg, 90, 0.075, 'red', 'RNA');
    let st = M.txState(0);
    const bump = x => 0.42 * Math.exp(-(((x - st.x) / 0.75) ** 2)) * st.grow * (1 - st.release);
    labels.push(
      mark('promoter', () => V(X - 5.0, Y - 0.85, 0)), mark('terminator', () => V(X + 4.95, Y - 0.85, 0)),
      mark('5′', () => V(X - 6.6, Y + 0.2, 0)), mark('3′', () => V(X + 6.6, Y + 0.2, 0)), mark('3′', () => V(X - 6.6, Y - 0.2, 0)), mark('5′', () => V(X + 6.6, Y - 0.2, 0)),
      mark("cadena codificante", () => V(X - 3.1, Y + 0.5, 0)), mark("cadena molde", () => V(X - 3.1, Y - 0.55, 0)),
      mark('5′', () => rna.visible && st.len > 1.2 ? rna.pts[90].clone().add(V(-0.3, 0.1, 0)) : null), mark('3′', () => rna.visible && st.len > 1.2 && st.release < 0.05 ? rna.pts[0].clone().add(V(0.15, 0.55, 0)) : null));
    ups.push(s => {
      st = M.txState(s.c);
      const xp = st.x, lift = 2.2 * st.release;
      cod.set((u, p) => { const x = -6.4 + 12.8 * u; p.set(X + x, Y + 0.2 + bump(x), 0); });
      tem.set((u, p) => { const x = -6.4 + 12.8 * u; p.set(X + x, Y - 0.2 - bump(x), 0); });
      pol.position.set(X + xp, Y + lift, 0.05); scaleBlob(pol, st.grow * (1 - smooth01(st.release, 0.7, 1)));
      rna.visible = st.len > 0.05 && st.release < 0.97;
      if (rna.visible) rna.set((u, p) => { const q = u * st.len; p.set(X + xp - 0.4 * Math.min(q * 4, 1) - 0.55 * q, Y - 0.25 + 0.75 * Math.min(q * 2, 1) + 1.6 * (1 - Math.exp(-q / 2)) * Math.min(q, 1) + 0.12 * Math.sin(4 * q - 2 * s.c) + lift, 0.15 * Math.sin(3 * q)); });
    });

    // processing: a pre-mRNA's introns loop out and are cut away; the exons join; a 5′ cap and a poly-A tail
    const PY = -2.5, sc = 9 / M.PRE_NT;
    const sp = asm('splice', root, { title: "Procesamiento del ARN", sub: "caperuza, cola y eliminación de los intrones" });
    const exons = M.SPLICE.exons.map((n, i) => moving(part(sp, box(1, 0.36, 0.36, 0.06), { pal: 'red', tone: 'hi', name: `Exón ${i + 1} (${n} nt)` })));
    const introns = M.SPLICE.introns.map((n, i) => strand(sp, 48, 0.06, 'dark', `Intrón ${i + 1} (${n} nt)`));
    const cap = blob(sp, 'ink', [0.22, 0.22, 0.22], "Caperuza 5′");
    const tail = Array.from({ length: 7 }, () => blob(sp, 'paper', [0.11, 0.11, 0.11], "Cola poli-A"));
    let su = 0, xs = [];
    labels.push(mark("pre-ARNm → ARNm", () => V(X - 4.6, PY + 1.2, 0), 'board'),
      mark("Caperuza 5′", () => su > 0.3 ? V(xs[0] - 0.75, PY - 0.5, 0) : null), mark("cola poli-A", () => su > 0.5 ? V(xs[1] + 0.9, PY - 0.5, 0) : null),
      ...M.SPLICE.introns.map((_, i) => mark('intron', () => su < 0.85 ? V(X + (xs[2 + i] ?? 0), PY + 0.45 + 1.6 * su, 0) : null)),
      ...M.SPLICE.exons.map((_, i) => mark('exon', () => V(X + (xs[5 + i] ?? 0), PY - 0.5, 0))));
    ups.push(s => {
      su = M.spliceU(s.c);
      const ew = M.SPLICE.exons.map(n => n * sc), iw = M.SPLICE.introns.map(n => n * sc * (1 - su) + 0.06 * su);
      const Wt = ew.reduce((a, b) => a + b) + iw.reduce((a, b) => a + b);
      let x = -Wt / 2; const a0 = x;
      xs = [X + a0, 0, 0, 0, 0, 0, 0, 0];
      ew.forEach((w, i) => {
        exons[i].position.set(X + x + w / 2, PY, 0); exons[i].scale.set(w, 1, 1); xs[5 + i] = x + w / 2; x += w;
        if (i < iw.length) {
          const a = x, b = x + iw[i], h = 1.6 * su, w0 = iw[i];
          xs[2 + i] = (a + b) / 2;
          introns[i].visible = su < 0.93;
          introns[i].set((u, p) => p.set(X + (a + b) / 2 - Math.cos(Math.PI * u) * w0 / 2 - 0.5 * su * Math.sin(TAU * u), PY + h * Math.sin(Math.PI * u), 0));
          x = b;
        }
      });
      xs[1] = X + x;
      const ck = smooth01(su, 0, 0.35); cap.position.set(X + a0 - 0.2, PY, 0); scaleBlob(cap, ck);
      tail.forEach((b, i) => { const k = smooth01(su, 0.2 + i * 0.06, 0.3 + i * 0.06); b.position.set(X + x + 0.12 + i * 0.22, PY, 0); scaleBlob(b, k); });
    });
  }

  // ---------- 6.4 translation: a ribosome walks the mRNA, tRNAs bring amino acids, the chain grows ----------
  {
    const X = ST.tl, w = 1.25, cod = M.codons(M.GENE.mrna), n = cod.length, lead = M.TL.start;
    const total = lead + n + 2, x0 = X - total * w / 2;
    const cx = j => x0 + (lead + j + 0.5) * w;          // centre of gene codon j
    const mg = asm('mrna', root, { title: "El ARNm", sub: "se lee 5′→3′, tres bases por codón" });
    const mr = rod(mg, { r: 0.09, pal: 'red', name: "ARNm" }); setRod(mr, V(x0, 0, 0), V(x0 + total * w, 0, 0)); mr.userData.home = mr.position.clone();
    const tk = []; for (let j = 0; j <= total; j++) { const x = x0 + j * w; tk.push(x, -0.18, 0.1, x, 0.18, 0.1); }
    lines(mg, tk, COLOR.mid);
    const rb = asm('ribosome', root, { title: "El ribosoma", sub: "dos subunidades; sitios E, P y A" });
    const big = blob(rb, 'paper', [1.95, 1.05, 1.0], "Subunidad grande", glass('paper', 0.42)), small = blob(rb, 'paper', [1.85, 0.52, 0.95], "Subunidad pequeña", glass('paper', 0.42));
    const tg = asm('trna', root, { title: "ARNt", sub: "anticodón abajo, aminoácido arriba" });
    const stem = new THREE.CylinderGeometry(0.15, 0.15, 1.15, 14), arm = new THREE.CylinderGeometry(0.12, 0.12, 0.5, 12);
    const trnas = cod.slice(0, n - 1).map((c, j) => {
      const g = new THREE.Group(); tg.add(g);
      part(g, stem, { pal: 'blue', tone: 'hi', name: `ARNt (anticodón para ${c})`, pos: [0, 0.78, 0] });
      part(g, arm, { pal: 'blue', tone: 'hi', name: `ARNt (anticodón para ${c})`, pos: [0.2, 1.05, 0], rot: [0, 0, Math.PI / 2] });
      return g;
    });
    const rf = blob(rb, 'dark', [0.4, 0.62, 0.35], "Factor de liberación");
    const cg = asm('chain', root, { title: "El polipéptido", sub: "un aminoácido por codón, unidos por enlaces peptídicos" });
    const aaPal = ['ink', 'dark', 'base', 'ink', 'dark'];
    const beads = M.GENE.protein.map((a, j) => moving(part(cg, new THREE.SphereGeometry(0.2, 20, 14), { pal: aaPal[j], tone: 'hi', name: a })));
    const pos = M.GENE.protein.map(() => V());
    const slot = (i, out) => out.set(-0.16 * i - 0.03 * i * i, 0.36 * i, 0);
    let S = M.tlState(0), rbx = 0;
    const top = (j, out) => { out.copy(trnas[j].position); out.y += 1.62; return out; };
    const tmp = V(), tmp2 = V(), tmp3 = V();
    labels.push(...cod.map((c, j) => mark(c, () => V(cx(j), -0.42, 0.6), 'mark')),
      mark('5′', () => V(x0 - 0.4, 0, 0)), mark('3′', () => V(x0 + total * w + 0.4, 0, 0)),
      ...['E', 'P', 'A'].map((k, i) => mark(k, () => S.stage === 'term' && S.u > 0.55 ? null : V(rbx + (i - 1.5) * w, 2.3, 0.4))),
      ...M.GENE.protein.map((a, j) => mark(a, () => beads[j].visible ? V(beads[j].position.x + 0.42, beads[j].position.y, 0.3) : null)),
      mark('stop', () => S.stage === 'term' && S.u < 0.55 ? V(cx(n - 1), 2.05, 0.3) : null));
    ups.push(s => {
      S = M.tlState(s.c);
      const { stage, p, f, u } = S;
      // the ribosome: P over codon p, A over p + 1; translocation moves it one codon at the end of each step
      const shift = stage === 'elong' ? smooth01(f, 0.58, 0.95) : 0;
      rbx = cx(p) + w / 2 + shift * w;
      const join = stage === 'init' ? smooth01(u, 0, 0.7) : 1, part2 = stage === 'term' ? smooth01(u, 0.55, 1) : 0;
      big.position.set(rbx, 1.2 + (1 - join) * 1.8 + part2 * 1.8, 0); small.position.set(rbx, -0.45 - (1 - join) * 1.2 - part2 * 1.2, 0);
      scaleBlob(big, join * (1 - part2)); scaleBlob(small, join * (1 - part2));
      // tRNA j: arrives over codon j, waits, leaves from the E site
      trnas.forEach((g, j) => {
        let inn = 0, out = 0;
        if (j === 0) inn = stage === 'init' ? smooth01(u, 0.2, 0.9) : 1;
        else inn = stage === 'init' ? 0 : stage === 'term' || p > j - 1 ? 1 : p === j - 1 ? smooth01(f, 0, 0.32) : 0;
        if (stage === 'term') out = j === n - 3 ? smooth01(u, 0, 0.35) : j === n - 2 ? smooth01(u, 0.55, 1) : j < n - 3 ? 1 : 0;
        else if (stage === 'elong') out = p > j + 1 ? 1 : p === j + 1 ? smooth01(f, 0, 0.35) : 0;
        g.visible = inn > 0.01 && out < 0.99;
        g.position.set(cx(j) + 1.6 * (1 - inn) - 1.4 * out, 0.12 + 2.4 * (1 - inn) + 2.4 * out, 0);
      });
      // release factor in the A site at the stop codon
      const rfk = stage === 'term' ? smooth01(u, 0, 0.25) * (1 - smooth01(u, 0.55, 0.8)) : 0;
      rf.position.set(cx(n - 1), 0.75 + (1 - rfk) * 2, 0); scaleBlob(rf, rfk);
      // the chain: before the bond it hangs from the P-site tRNA; after, from the A-site tRNA, one slot longer
      const bond = stage === 'elong' ? smooth01(f, 0.3, M.TL.bond + 0.05) : stage === 'init' ? 0 : 1;
      const holder = p, chainN = p + 1;    // the tRNA holding the chain, and the amino acids already joined
      const away = stage === 'term' ? smooth01(u, 0.3, 0.75) : 0;
      beads.forEach((b, j) => {
        b.visible = false;
        if (stage === 'term') { if (j < chainN) { top(holder, tmp); slot(chainN - 1 - j, tmp2); b.position.copy(tmp).add(tmp2).add(tmp3.set(-1.6 * away, 2.2 * away, 0)); b.visible = away < 0.97; } return; }
        if (j < chainN) {           // already in the chain: aa j sits chainN − 1 − j slots from the holder
          top(holder, tmp); slot(chainN - 1 - j, tmp2); tmp.add(tmp2);
          if (stage === 'elong' && p + 1 < trnas.length) { top(p + 1, tmp3); slot(chainN - j, tmp2); tmp3.add(tmp2); tmp.lerp(tmp3, bond); }
          b.position.copy(tmp); b.visible = trnas[holder].visible || j > 0;
        } else if (stage === 'elong' && j === p + 1) { top(p + 1, tmp); b.position.copy(tmp); b.visible = trnas[p + 1].visible; }
      });
    });
  }

  // ---------- 6.5 the lac operon ----------
  {
    const X = ST.lac, Y = -0.4;
    const dna = asm('lacdna', root, { title: "El operón", sub: "un promotor y un operador para tres genes" });
    const dr = rod(dna, { r: 0.08, pal: 'ink', name: "ADN" }); setRod(dr, V(X - 7, Y, 0), V(X + 6.4, Y, 0)); dr.userData.home = dr.position.clone();
    const seg = (parent, a, b, pal, name) => part(parent, box(b - a - 0.05, 0.5, 0.4, 0.06), { pal, tone: 'mid', name, pos: [X + (a + b) / 2, Y, 0] });
    seg(dna, -6.8, -5.2, 'base', "lacI: el gen del represor, con su propio promotor");
    seg(dna, -4.4, -3.2, 'dark', "Promotor: donde se une la ARN polimerasa");
    const op = asm('operator', root, { title: "El operador", sub: "el sitio de unión del represor" });
    seg(op, -3.2, -2.4, 'red', "Operador");
    const gz = asm('lacgenes', root, { title: "lacZ, lacY, lacA", sub: "los genes para usar la lactosa" });
    seg(gz, -2.3, 1.7, 'paper', "lacZ: β-galactosidasa"); seg(gz, 1.7, 3.9, 'paper', "lacY: permeasa"); seg(gz, 3.9, 5.6, 'paper', "lacA: transacetilasa");
    const rp = asm('repressor', root, { title: "El represor lac", sub: "bloquea la transcripción hasta que llega la lactosa" });
    const rep = new THREE.Group(); rp.add(rep);
    for (const dx of [-0.32, 0.32]) moving(part(rep, sphere, { pal: 'blue', tone: 'hi', name: "Represor lac", pos: [dx, 0, 0] })).scale.set(0.42, 0.36, 0.36);
    const lc = asm('lactose', root, { title: "Alolactosa", sub: "se produce a partir de la lactosa; el inductor" });
    const hexGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.09, 6);
    const sugars = Array.from({ length: 7 }, (_, i) => moving(part(lc, hexGeo, { pal: 'ink', tone: 'hi', name: "Alolactosa", rot: [Math.PI / 2, 0, 0] })));
    const pg = asm('lacpol', root, { title: "ARN polimerasa", sub: "en el promotor" });
    const pol = blob(pg, 'paper', [0.8, 0.6, 0.5], "ARN polimerasa", glass('paper', 0.5));
    const mg = asm('lacmrna', root, { title: "El ARNm", sub: "un transcrito para tres genes" });
    const mr = strand(mg, 90, 0.07, 'red', "ARNm de lacZYA");
    let L = M.lacState(0);
    const opX = X - 2.8, prX = X - 3.8, endX = X + 5.6;
    labels.push(mark("<i>lacI</i>", () => V(X - 6, Y - 0.6, 0)), mark('promoter', () => V(X - 3.8, Y - 0.6, 0)), mark('operator', () => V(X - 2.75, Y - 0.95, 0)),
      mark("<i>lacZ</i>", () => V(X - 0.3, Y - 0.6, 0)), mark("<i>lacY</i>", () => V(X + 2.8, Y - 0.6, 0)), mark("<i>lacA</i>", () => V(X + 4.75, Y - 0.6, 0)),
      mark('repressor', () => V(rep.position.x + 0.2, rep.position.y + 0.6, 0)),
      { ...mark('', () => V(X - 6.6, 3.2, 0), 'board'), text: () => L.lact > 0.5 ? "lactosa presente" : "sin lactosa" });
    ups.push(s => {
      L = M.lacState(s.c);
      // repressor: on the operator, or lifted off and turned (its shape changed by allolactose)
      rep.position.set(opX + 0.2 * L.off, Y + 0.52 + 1.9 * L.off, 0); rep.rotation.z = 0.55 * L.off;
      sugars.forEach((m, i) => {
        const k = L.lact, a = i * 1.7 + s.c * 0.35;
        if (i === 0 && L.bound) { m.position.set(rep.position.x + 0.05, rep.position.y + 0.32, 0.2); scaleBlobFlat(m, k); return; }
        m.position.set(X - 1 + 2.4 * Math.cos(a) + i * 0.7, Y + 2.6 + 0.8 * Math.sin(a * 1.3), 0.3 * Math.sin(a)); scaleBlobFlat(m, k);
      });
      // polymerase: waits at the promoter; runs the genes; is gone, then back at the promoter
      const run = L.txOn && L.t < M.LAC.tx[1] ? L.tx : 0, xp = prX + (endX - prX) * run;
      const back = smooth01(L.t, M.LAC.tx[1], M.LAC.tx[1] + 0.5) * (1 - smooth01(L.t, M.LAC.tx[1] + 1, M.LAC.tx[1] + 2.2));
      pol.position.set(L.t > M.LAC.tx[1] ? prX : xp, Y + 0.55, 0.05); scaleBlob(pol, 1 - back);
      const len = (xp - prX) * (L.t < M.LAC.tx[1] ? 1 : 0) + (L.t >= M.LAC.tx[1] ? endX - prX : 0);
      const lift = smooth01(L.t, M.LAC.tx[1], M.LAC.gone[1] + 1.5) * 2.5, gone = L.t > M.LAC.gone[1] + 1.4;
      mr.visible = len > 0.1 && !gone && L.t > M.LAC.tx[0];
      if (mr.visible) { const x1 = L.t < M.LAC.tx[1] ? xp : endX; mr.set((u, p) => { const q = u * len; p.set(x1 - 0.3 - q * 0.95, Y + 0.9 + 0.9 * Math.min(q / 2, 1) + 0.15 * Math.sin(3 * q - 2 * s.c) + lift, 0.1); }); }
    });
  }

  // ---------- 6.6 a eukaryotic gene opened: histones acetylated, an activator at an enhancer, a DNA loop ----------
  {
    const X = ST.spec, Y = -0.6;
    const dg = asm('chromatin', root, { title: "Cromatina", sub: "ADN enrollado en histonas" });
    const dna = strand(dg, 220, 0.06, 'ink', 'DNA');
    const nuc = Array.from({ length: 4 }, () => moving(part(dg, new THREE.CylinderGeometry(0.4, 0.4, 0.42, 28), { pal: 'paper', tone: 'mid', name: "Nucleosoma (histonas)", rot: [Math.PI / 2, 0, 0] })));
    const wraps = nuc.map(() => moving(part(dg, new THREE.TorusGeometry(0.42, 0.055, 8, 30), { pal: 'ink', tone: 'hi', name: "ADN en un nucleosoma" })));
    const ac = asm('acetyl', root, { title: "Acetilación de histonas", sub: "afloja la cromatina; los genes se vuelven legibles" });
    const tags = nuc.flatMap(() => [0, 1].map(() => moving(part(ac, new THREE.SphereGeometry(0.11, 12, 8), { pal: 'red', tone: 'hi', name: "Grupo acetilo" }))));
    const enG = asm('enhancer', root, { title: "Potenciador y activador", sub: "un sitio distante del ADN y la proteína que se une a él" });
    const act = blob(enG, 'blue', [0.42, 0.36, 0.36], "Activador (un factor de transcripción)");
    const enh = moving(part(enG, new THREE.CylinderGeometry(0.12, 0.12, 0.7, 12), { pal: 'blue', tone: 'lo', name: "Potenciador", rot: [0, 0, Math.PI / 2] }));
    const pg = asm('specpol', root, { title: "ARN polimerasa y factores generales", sub: "ensamblados en el promotor" });
    const pol = blob(pg, 'paper', [0.75, 0.55, 0.5], "ARN polimerasa con factores generales de transcripción", glass('paper', 0.5));
    const mg = asm('specmrna', root, { title: "Transcritos", sub: "se produce solo mientras el activador está presente" });
    const sq = []; for (let k = 0; k <= 12; k++) sq.push(V(k * 0.07, 0.12 * Math.sin(k * 0.8), 0));
    const sqGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sq), 40, 0.06, 8);
    const mrnas = Array.from({ length: 4 }, () => moving(part(mg, sqGeo, { pal: 'red', tone: 'hi', name: "ARNm" })));
    const closed = [0.5, 1.35, 2.2, 3.05], open = [2.0, 3.4, 4.8, 6.2], prX = 0.7;
    const E0 = V(-4.6, 0, 0), E1 = V(-0.15, 0.95, 0), Ep = V(), c1 = V(), c2 = V(), Pp = V(prX, 0, 0), C1 = [V(-3.1, 0, 0), V(-4.8, 4.2, 0)], C2 = [V(-1.4, 0, 0), V(0.6, 4.2, 0)];
    const bez = (t, a, b, c, d, out) => { const s = 1 - t; return out.set(0, 0, 0).addScaledVector(a, s * s * s).addScaledVector(b, 3 * s * s * t).addScaledVector(c, 3 * s * t * t).addScaledVector(d, t * t * t); };
    let S = M.specState(0);
    labels.push(mark('enhancer', () => V(X + Ep.x - 0.3, Y + Ep.y - 0.55, 0)), mark('promoter', () => V(X + prX + 0.2, Y - 0.6, 0)), mark('gene', () => V(X + 4.4, Y - 1.05, 0)),
      mark('activator', () => act.visible ? V(act.position.x - 0.2, act.position.y + 0.6, 0) : null),
      { ...mark('', () => V(X - 6.6, 3.4, 0), 'board'), text: () => S.open < 0.5 ? "condensada: silenciosa" : S.loop < 0.5 ? "acetilada: abierta" : "activador unido: se transcribe" });
    ups.push(s => {
      S = M.specState(s.c);
      Ep.copy(E0).lerp(E1, S.loop);
      c1.copy(C1[0]).lerp(C1[1], S.loop); c2.copy(C2[0]).lerp(C2[1], S.loop);
      const n1 = 0.18, n2 = 0.62;                     // shares of the strand: tail to the enhancer, the loop, the rest
      dna.set((u, p) => {
        if (u < n1) p.set(-7 + (Ep.x + 7) * u / n1, Ep.y * u / n1, 0);
        else if (u < n2) bez((u - n1) / (n2 - n1), Ep, c1, c2, Pp, p);
        else p.set(prX + (7 - prX) * (u - n2) / (1 - n2), 0, 0);
        p.x += X; p.y += Y;
      });
      enh.position.set(X + Ep.x, Y + Ep.y, 0);
      act.position.set(X + Ep.x + 0.1 * S.loop, Y + Ep.y + 0.4, 0.05); scaleBlob(act, smooth01(S.t, 3.2, 4.2) * (1 - smooth01(S.t, 13, 14)));
      nuc.forEach((m, i) => { const x = closed[i] + (open[i] - closed[i]) * S.open; m.position.set(X + x, Y - 0.42, 0); wraps[i].position.copy(m.position); m.userData.x = x; });
      tags.forEach((t, j) => { const m = nuc[j >> 1]; t.position.set(m.position.x + (j & 1 ? 0.25 : -0.25), m.position.y - 0.3, 0.25); scaleBlobFlat(t, smooth01(S.open, 0.1 + (j % 4) * 0.1, 0.5 + (j % 4) * 0.1)); });
      pol.position.set(X + prX + 0.35, Y + 0.4, 0.05); scaleBlob(pol, smooth01(S.open, 0.6, 1));
      mrnas.forEach((m, i) => { const ph = M.mod(s.c / 1.4 + i / 4, 1); m.visible = S.tx && S.loop > 0.9; m.position.set(X + prX + 0.9 + ph * 4.5, Y + 0.6 + ph * 3.4, 0.1); m.rotation.z = 0.65; });
    });
  }

  // ---------- 6.7 four mutations of one short gene ----------
  {
    const X = ST.mut, wt = M.MUT.wt, step = 0.44, gap = 0.18, Ytop = 2.4, Ybot = -1.0;
    const nx = i => X - 5.2 + i * step + Math.floor(i / 3) * gap;
    const cubeG = new THREE.BoxGeometry(0.36, 0.36, 0.36);
    const wg = asm('codons', root, { title: "El ARNm, base por base", sub: "se lee en codones a partir de AUG" });
    const wtBox = [...wt].map((b, i) => part(wg, cubeG, { pal: 'paper', tone: 'mid', name: b, pos: [nx(i), Ytop, 0] }));
    const mutG = asm('mutant', root, { title: "El ARNm mutante", sub: "una base cambiada, agregada o perdida" });
    const mBox = Array.from({ length: wt.length + 1 }, () => moving(part(mutG, cubeG, { pal: 'paper', tone: 'mid', name: "Base" })));
    const hit = moving(part(mutG, cubeG, { pal: 'red', tone: 'hi', name: "La base mutada" }));
    const pgW = asm('protein', root, { title: "Las proteínas", sub: "normal arriba, mutante abajo" });
    const aaGeo = new THREE.SphereGeometry(0.24, 20, 14);
    const wB = M.WT_PROTEIN.map((a, j) => part(pgW, aaGeo, { pal: 'dark', tone: 'mid', name: a, pos: [nx(3 * j + 1), Ytop - 1.05, 0] }));
    const mB = Array.from({ length: 8 }, () => moving(part(pgW, aaGeo, { pal: 'dark', tone: 'mid', name: "Aminoácido" })));
    const mBred = Array.from({ length: 8 }, () => moving(part(pgW, aaGeo, { pal: 'red', tone: 'hi', name: "Aminoácido cambiado" })));
    let S = M.mutState(0), seqNow = wt, protNow = M.WT_PROTEIN;
    labels.push(mark('normal', () => V(X - 6.4, Ytop, 0), 'board'), mark('mutant', () => V(X - 6.4, Ybot, 0), 'board'),
      ...[...wt].map((b, i) => mark(b, () => V(nx(i), Ytop + 0.42, 0.2))),
      ...M.WT_PROTEIN.map((a, j) => mark(a, () => V(nx(3 * j + 1), Ytop - 1.55, 0.2))),
      ...mBox.map((_, i) => ({ ...mark('', () => i < seqNow.length && mBox[i].visible ? V(mBox[i].position.x, Ybot + 0.42, 0.2) : null), text: () => seqNow[i] ?? '' })),
      ...mB.map((_, j) => ({ ...mark('', () => j < protNow.length ? V(nx(3 * j + 1), Ybot - 1.55, 0.2) : null), text: () => protNow[j] ?? '' })),
      { ...mark('', () => V(X + 3.6, Ybot - 2.4, 0), 'board'), text: () => S.m.name });
    ups.push(s => {
      S = M.mutState(s.c);
      const m = S.m, done = S.on > 0.5, fs = m.key === 'frameshift';
      seqNow = fs || done ? m.seq : wt; protNow = done ? m.protein : M.WT_PROTEIN;
      mBox.forEach((b, i) => {
        if (!fs) { b.visible = i < wt.length; b.position.set(nx(i), Ybot, 0); b.scale.setScalar(1); return; }
        b.visible = i !== m.at || S.on > 0.02;
        b.position.set(i < m.at ? nx(i) : i === m.at ? nx(i) : nx(i - 1) + (nx(i) - nx(i - 1)) * S.on, Ybot, 0);
        b.scale.setScalar(i === m.at ? Math.max(S.on, 1e-3) : 1);
      });
      hit.position.set(nx(m.at), Ybot + 0.18 * S.on, 0.02); hit.scale.setScalar(Math.max(S.on * 1.08, 1e-3)); hit.visible = S.on > 0.02;
      for (let j = 0; j < 8; j++) {
        const a = protNow[j], changed = a !== undefined && a !== M.WT_PROTEIN[j];
        mB[j].visible = a !== undefined && !changed; mBred[j].visible = a !== undefined && changed;
        mB[j].position.set(nx(3 * j + 1), Ybot - 1.05, 0); mBred[j].position.copy(mB[j].position);
      }
    });
  }

  // ---------- 6.8 a gel and PCR ----------
  {
    const X = ST.bio - 3.2, top = 2.6, mmU = 0.1, lanes = M.LANES, lw = 1.2;
    const gg = asm('gel', root, { title: "El gel", sub: "agarosa; el ADN corre de − a +" });
    const gW = lanes.length * lw + 0.6, gH = 5.6;
    part(gg, box(gW, gH, 0.3, 0.05), { pal: 'base', tone: 'lo', name: "Gel de agarosa", pos: [X, top - gH / 2 + 0.3, -0.16] });
    lanes.forEach((_, i) => part(gg, box(0.7, 0.14, 0.32, 0.02), { pal: 'dark', tone: 'mid', name: "Pozo", pos: [X + (i - (lanes.length - 1) / 2) * lw, top, -0.1] }));
    part(gg, box(gW, 0.12, 0.12, 0.03), { pal: 'ink', tone: 'hi', name: "Cátodo (−)", pos: [X, top + 0.45, 0] });
    part(gg, box(gW, 0.12, 0.12, 0.03), { pal: 'red', tone: 'hi', name: "Ánodo (+)", pos: [X, top - gH + 0.1, 0] });
    const bg = asm('bands', root, { title: "Las bandas", sub: "cada una es un conjunto de fragmentos de ADN de la misma longitud" });
    const lg = asm('ladder', root, { title: "La escalera", sub: "fragmentos de longitud conocida, para leer los demás" });
    const bandGeo = new THREE.BoxGeometry(0.68, 0.1, 0.06);
    const bands = lanes.flatMap((L, i) => L.bands.map(bp => ({ bp, i, m: moving(part(i ? bg : lg, bandGeo, { pal: i ? 'ink' : 'dark', tone: 'hi', name: `${bp} pb` })) })));
    let gu = 0;
    labels.push(mark('−', () => V(X - gW / 2 - 0.3, top + 0.45, 0)), mark('+', () => V(X - gW / 2 - 0.3, top - gH + 0.1, 0)),
      ...lanes.map((L, i) => mark(L.name, () => V(X + (i - (lanes.length - 1) / 2) * lw, top + 0.85, 0))),
      ...M.LADDER.map(bp => mark(`${bp}`, () => gu > 0.95 ? V(X - gW / 2 - 0.15, top - M.migrate(bp) * mmU, 0) : null, 'tick')));
    // PCR: copies of the target after each cycle, on graph paper
    const Bp = graphBoard(root, { at: [ST.bio + 1.6, -2.6, 0], x: [0, 5.5], y: [0, 32], unit: [0.85, 0.16], grid: [1, 4], ticks: [1, 8] });
    const pc = asm('pcr', root, { title: "PCR", sub: "cada ciclo duplica el blanco" });
    const br = bars(Bp, pc, M.PCR.cycles + 1, { pal: 'red', name: "Copias" });
    let cyc = 0;
    labels.push(...Bp.tickLabels({ xName: 'cycle', yName: 'copies' }),
      { ...mark('', () => Bp.P(0.2, 30), 'board'), text: () => { const ph = cyc % 1; return cyc >= M.PCR.cycles + 0.999 ? `${M.copies(M.PCR.cycles)} copies` : `${M.PCR.steps[Math.min(2, Math.floor(ph * 3))][0]}, ${M.PCR.steps[Math.min(2, Math.floor(ph * 3))][1]} °C`; } });
    const rects = Array.from({ length: M.PCR.cycles + 1 }, () => [0, 0, 0]);
    ups.push(s => {
      gu = M.gelU(s.c);
      for (const b of bands) b.m.position.set(X + (b.i - (lanes.length - 1) / 2) * lw, top - 0.1 - (M.migrate(b.bp) * mmU - 0.1) * gu, 0.02);
      cyc = Math.min(M.pcrCycle(s.c), M.PCR.cycles + 0.999);
      for (let n = 0; n <= M.PCR.cycles; n++) { const r = rects[n]; r[0] = n + 0.15; r[1] = n + 0.85; r[2] = n <= Math.floor(cyc) ? M.copies(n) : 0; }
      br.set(rects);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
const smooth01 = (x, a, b) => M.smooth(a, b, x);
function scaleBlobFlat(m, k) { m.scale.setScalar(Math.max(k, 1e-4)); m.visible = k > 0.01; }
