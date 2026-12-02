// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Atoms from ../molecules.js (carbon ink, oxygen red, nitrogen blue, hydrogen paper); graph paper from ../kit.js.
// Colour code: red is the thing the page is about (the R group, the carboxylate, the H-bond's acceptor, the folding
// chain); blue is the second actor (the amino group, the hydrogen bonds, the positive side chains).
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, V } from '../kit.js';
import { part, box, cyl, shadeMat } from '../engine/parts.js';
import { atom, bond, domains } from '../molecules.js';
import * as M from './model.js';

export const ST = { aa: 0, titr: 28, side: 56, pep: 84, helix: 112, fold: 140 };
export const LIVE = { phi: 0, psi: 0 };
const TAU = 2 * Math.PI, D2R = Math.PI / 180;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const free = m => { m.userData.home = null; return m; };

// a group of atoms hung off a centre: the heavy atom one bond out along dir, its hydrogens (or oxygens) fanned behind it
function branch(g, c, dir, el, outs, { len = 1.5, name, pal } = {}) {
  const h = c.clone().addScaledVector(dir, len);
  atom(g, el, h.toArray(), { name: name ?? el, pal }); bond(g, c, h, { name: "सहसंयोजक आबंध" });
  const p = Math.abs(dir.y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0), u = p.clone().cross(dir).normalize(), w = dir.clone().cross(u);
  outs.forEach(([e2, order = 1], i) => {
    const a = i * TAU / outs.length + 0.4, o = h.clone().addScaledVector(dir, 0.55).addScaledVector(u, 0.95 * Math.cos(a)).addScaledVector(w, 0.95 * Math.sin(a));
    atom(g, e2, o.toArray(), { name: name ?? e2 }); bond(g, h, o, { order, name: order === 2 ? "द्विआबंध" : "सहसंयोजक आबंध" });
  });
  return h;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- 1.1 an amino acid and its mirror image ----------
  {
    const X = ST.aa, D = domains(4), mir = v => V(-v.x, v.y, v.z);
    const make = (key, at, flip, title, sub) => {
      const A = asm(key, root, { title, sub });
      const g = new THREE.Group(); g.position.set(...at); A.add(g);
      const d = D.map(v => flip ? mir(v) : v.clone()), c = V();
      atom(g, 'C', [0, 0, 0], { scale: 1.15, name: "α कार्बन (काइरल केंद्र)" });
      branch(g, c, d[0], 'N', [['H'], ['H'], ['H']], { name: "अमीनो समूह, –NH₃⁺" });
      branch(g, c, d[1], 'C', [['O', 2], ['O']], { name: "कार्बोक्सिल समूह, –COO⁻" });
      branch(g, c, d[2], 'C', [['H'], ['H'], ['H']], { name: "R समूह (ऐलेनीन में –CH₃)", pal: 'red' });
      const hp = c.clone().addScaledVector(d[3], 1.1); atom(g, 'H', hp.toArray(), { name: "α कार्बन पर हाइड्रोजन" }); bond(g, c, hp);
      return { g, d };
    };
    const L = make('lAla', [X - 3.4, 0, 0], false, 'L-Alanine', "प्रोटीनों में पाया जाने वाला रूप");
    const R = make('dAla', [X + 3.4, 0, 0], true, 'D-Alanine', "उसका दर्पण प्रतिबिंब: वही परमाणु, पर अध्यारोपित नहीं हो सकते");
    const MP = asm('mirror', root, { title: "दर्पण", sub: "परावर्तन α कार्बन के चारों ओर दो समूहों की अदला-बदली कर देता है" });
    part(MP, box(0.06, 6, 4, 0.01), { pos: [X, 0, 0], mat: shadeMat('board', { opacity: 0.35 }), tone: 'faint', name: "दर्पण तल" });
    const at = (S, i, k = 2.3) => () => S.g.position.clone().add(S.d[i].clone().applyQuaternion(S.g.quaternion).multiplyScalar(k));
    labels.push(mark("NH<sub>3</sub><sup>+</sup>", at(L, 0)), mark("COO<sup>−</sup>", at(L, 1)), mark('R', at(L, 2), "vec red"), mark('H', at(L, 3, 1.7)),
      mark("C<sub>α</sub>", () => L.g.position.clone().add(V(0.35, 0.45, 0.4))),
      mark("NH<sub>3</sub><sup>+</sup>", at(R, 0)), mark("COO<sup>−</sup>", at(R, 1)), mark('R', at(R, 2), "vec red"),
      mark('L-alanine', () => V(X - 3.4, -3.3, 0), 'board'), mark('D-alanine', () => V(X + 3.4, -3.3, 0), 'board'), mark('mirror', () => V(X, 3.3, 0)));
    ups.push(({ c }) => {
      const a = TAU * c / M.ALA.run;
      L.g.rotation.set(0.25, a, 0); R.g.rotation.set(0.25, -a, 0);   // mirror images turn the opposite way, so they stay reflections
    });
  }

  // ---------- 1.2 glycine titrated with base: pH against equivalents of OH⁻ ----------
  {
    const X = ST.titr;
    const B = graphBoard(root, { at: [X - 6.5, -3.6, 0], x: [0, 2], y: [0, 14], unit: [3.4, 0.5], grid: [0.25, 1], ticks: [0.5, 2] });
    const cv = asm('curve', root, { title: "ग्लाइसीन का अनुमापन वक्र", sub: "दो समतल भाग: दो समूह H⁺ छोड़ते हुए" });
    curve(B, cv, M.titrPH, 0.02, 1.98, { pal: 'ink', r: 0.045, name: "pH बनाम मिलाया गया OH⁻" });
    const now = dot(cv, { pal: 'red', r: 0.13, name: "अभी का विलयन" });
    const pk = asm('pka', root, { title: "दोनों pKa और pI", sub: "हर समतल भाग के मध्य बिंदु; उनके बीच pI" });
    [[M.GLY.pKa1, 0.5], [M.GLY.pKa2, 1.5], [M.pI, 1]].forEach(([y, x], i) => {
      const r = rod(pk, { pal: i === 2 ? 'red' : 'blue', r: 0.022, name: i === 2 ? "समविद्युत बिंदु" : "pKa" }); setRod(r, B.P(0, y, 0.03), B.P(2, y, 0.03));
      part(pk, new THREE.SphereGeometry(0.1, 16, 12), { pal: i === 2 ? 'red' : 'blue', pos: B.P(x, y, 0.06).toArray(), name: i === 2 ? "pI" : "pKa" });
    });
    // the three forms, as bars of their share: cation, zwitterion, anion
    const fm = asm('forms', root, { title: "ग्लाइसीन के तीन रूप", sub: "अभी के pH पर हर रूप का अंश" });
    const FX = X + 2.6, names = ["<sup>+</sup>H<sub>3</sub>N–CH<sub>2</sub>–COOH", "<sup>+</sup>H<sub>3</sub>N–CH<sub>2</sub>–COO<sup>−</sup>", "H<sub>2</sub>N–CH<sub>2</sub>–COO<sup>−</sup>"];
    const barsF = ['blue', 'paper', 'red'].map((pal, i) => free(part(fm, box(1, 1, 0.5, 0.04), { pal, name: ["धनायन", "उभयायनी", "ऋणायन"][i] })));
    part(fm, box(4.6, 0.06, 0.6, 0.01), { pal: 'dark', pos: [FX + 1.6, -3.6, 0], name: "आधार रेखा" });
    let e = 0, pH = 1;
    labels.push(...B.tickLabels({ xName: "मिलाया गया OH<sup>−</sup> (तुल्यांक)", yName: 'pH' }),
      mark(`p<i>K</i><sub>a1</sub> = ${M.GLY.pKa1}`, () => B.P(0.12, M.GLY.pKa1 + 0.55)), mark(`p<i>K</i><sub>a2</sub> = ${M.GLY.pKa2}`, () => B.P(1.25, M.GLY.pKa2 + 0.6)),
      mark(`pI = ${M.pI.toFixed(2)}`, () => B.P(1.08, M.pI - 0.6), "vec red"),
      ...names.map((n, i) => mark(n, () => V(FX + i * 1.6, -4.3 - (i % 2) * 0.55, 0))),
      live(() => B.P(e, pH).add(V(0.45, 0.35, 0)), () => `pH ${pH.toFixed(2)}`));
    ups.push(({ c }) => {
      e = M.titrE(c); pH = M.titrPH(e);
      putAt(B, now, e, pH, 0.1);
      M.glyForms(pH).forEach((f, i) => { const h = Math.max(f * 6, 0.02); barsF[i].scale.set(1, h, 1); barsF[i].position.set(FX + i * 1.6, -3.6 + h / 2, 0); });
    });
  }

  // ---------- 1.3 the twenty side chains, by class ----------
  {
    const X = ST.side;
    const cols = M.CLASSES.map((C, k) => ({ C, A: asm(`cls${k}`, root, { title: C.name[0].toUpperCase() + C.name.slice(1), sub: M.AMINO.filter(a => a[2] === C.k).map(a => a[0]).join(', ') }), list: M.AMINO.filter(a => a[2] === C.k) }));
    const balls = [];
    cols.forEach(({ C, A, list }, k) => list.forEach((a, j) => {
      const m = free(part(A, new THREE.SphereGeometry(0.5, 24, 16), { pal: C.pal, tone: 'mid', name: `${a[0]} (${a[1]})` }));
      const p = V(X + (k - 2) * 2.4, 3 - j * 1.35, 0); m.position.copy(p);
      balls.push({ m, p, k });
      labels.push(mark(`${a[0]}`, () => m.position.clone().add(V(0.95, 0, 0))));
    }));
    let lit = 0;
    labels.push(...cols.map(({ C }, k) => mark(C.name.replace(', ', ',<br>'), () => V(X + (k - 2) * 2.4, 4.3, 0), 'board')));
    ups.push(({ c }) => {
      lit = M.sideClass(c);
      const u = ((c % M.SIDE.step) / M.SIDE.step);
      for (const b of balls) { const s = b.k === lit ? 1 + 0.18 * Math.sin(Math.PI * u) : 1; b.m.scale.setScalar(s); b.m.position.z = b.k === lit ? 0.5 * Math.sin(Math.PI * u) : 0; }
    });
  }

  // ---------- 1.4 the peptide bond: two rigid planes swiveling at the α carbon ----------
  {
    const X = ST.pep;
    // one amide plane, local: Cα at the origin, the next Cα at NEXT; C=O up, N–H down
    const PL = { Ca: V(0, 0, 0), C: V(1.25, 0.7, 0), O: V(1.25, 1.95, 0), N: V(2.5, 0, 0), H: V(2.5, -1.0, 0) }, NEXT = V(3.75, 0.7, 0);
    const plane = (parent, key, title) => {
      const A = asm(key, parent, { title, sub: "C, O, N, H और दोनों α कार्बन एक ही कठोर तल में" });
      const g = new THREE.Group(); A.add(g);
      atom(g, 'C', PL.Ca.toArray(), { name: "α कार्बन" }); atom(g, 'C', PL.C.toArray(), { name: "कार्बोनिल कार्बन" }); atom(g, 'O', PL.O.toArray(), { name: "कार्बोनिल ऑक्सीजन" });
      atom(g, 'N', PL.N.toArray(), { name: "ऐमाइड नाइट्रोजन" }); atom(g, 'H', PL.H.toArray(), { name: "ऐमाइड हाइड्रोजन" });
      bond(g, PL.Ca, PL.C); bond(g, PL.C, PL.O, { order: 2, name: "C=O" }); bond(g, PL.N, PL.H); bond(g, PL.N, NEXT);
      bond(g, PL.C, PL.N, { pal: 'red', tone: 'hi', r: 0.09, name: "पेप्टाइड आबंध (आंशिक द्विआबंध)" });
      const sh = part(g, box(4.4, 3.6, 0.04, 0.02), { pos: [1.9, 0.45, 0], mat: shadeMat('board', { opacity: 0.4 }), tone: 'faint', name: "ऐमाइड तल" });
      return { A, g, sh };
    };
    const P1 = plane(root, 'plane1', "पेप्टाइड समूह 1");
    P1.g.position.set(X - 4, -0.4, 0);
    const mid = new THREE.Group(); P1.g.add(mid); mid.position.copy(NEXT);
    atom(mid, 'C', [0, 0, 0], { scale: 1.1, name: "अवशेष 2 का α कार्बन" });
    const rg = asm('rgroup', root, { title: "R समूह", sub: "α कार्बन से, दोनों तलों के बीच, बाहर निकला हुआ" });
    const rAt = V(-0.3, 0.1, 1.4), rb = part(rg, new THREE.SphereGeometry(0.42, 22, 16), { pal: 'red', name: "पार्श्व शृंखला (R)" }); free(rb);
    const phiG = new THREE.Group(); mid.add(phiG);
    const psiG = new THREE.Group(); phiG.add(psiG);
    const P2 = plane(psiG, 'plane2', "पेप्टाइड समूह 2");
    P2.g.rotation.z = -1.15;   // the tetrahedral bend at Cα
    const uPhi = NEXT.clone().sub(PL.N).normalize(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion();
    const uPsi = PL.C.clone().normalize().applyAxisAngle(V(0, 0, 1), -1.15);
    let phi = 0, psi = 0;
    const tmp = V();
    labels.push(live(() => P1.g.localToWorld(NEXT.clone().add(V(-0.6, -0.9, 0))), () => `<i>φ</i> = ${Math.round(phi)}°`, "vec blue"),
      live(() => P1.g.localToWorld(NEXT.clone().add(V(0.6, 0.9, 0.2))), () => `<i>ψ</i> = ${Math.round(psi)}°`, "vec blue"),
      mark(`C–N ${M.BOND.CN} Å`, () => P1.g.localToWorld(V(1.9, 0.0, 0.4)), "vec red"),
      mark("अवशेष 2", () => rb.position.clone().add(V(0, 0.6, 0))));
    ups.push(({ c }) => {
      [phi, psi] = M.phiPsi(c); LIVE.phi = phi; LIVE.psi = psi;
      phiG.quaternion.copy(q1.setFromAxisAngle(uPhi, (phi + 180) * D2R * 0.5));
      psiG.quaternion.copy(q2.setFromAxisAngle(uPsi, (psi - 180) * D2R * 0.5));
      rb.position.copy(mid.localToWorld(tmp.copy(rAt)));
    });
  }

  // ---------- 1.5 the α-helix and the β-sheet ----------
  {
    const X = ST.helix, U = 0.36, R = 2.3 * U, N = M.HELIX.n, dA = TAU / M.HELIX.perTurn;
    const hx = asm('helix', root, { title: "α-कुंडली", sub: `${M.HELIX.perTurn} अवशेष प्रति चक्कर, हर एक की उठान ${M.HELIX.rise} Å` });
    const hb = asm('hbonds', root, { title: "आधार-रज्जु के हाइड्रोजन आबंध", sub: `अवशेष n का C=O, अवशेष n + ${M.HB_GAP} के N–H तक` });
    const tw = new THREE.Group(); hx.add(tw); tw.position.set(X - 3, 0, 0);
    const pts = Array.from({ length: N }, (_, i) => V(R * Math.cos(i * dA), (i - (N - 1) / 2) * M.HELIX.rise * U, R * Math.sin(i * dA)));
    part(tw, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N * 8, 0.09, 8), { pal: 'dark', name: "आधार-रज्जु" });
    const ca = pts.map((p, i) => free(part(tw, new THREE.SphereGeometry(0.2, 16, 12), { pal: i % 4 === 0 ? 'red' : 'paper', pos: p.toArray(), name: `अवशेष ${i + 1}` })));
    const hbs = pts.slice(0, N - M.HB_GAP).map(() => { const r = rod(hb, { pal: 'blue', r: 0.04, name: "हाइड्रोजन बंध" }); return r; });
    // the sheet: two antiparallel strands, zigzag, hydrogen-bonded across
    const sh = asm('sheet', root, { title: "प्रतिसमांतर β-पट्टिका", sub: `फैली हुई रज्जुएँ, लगभग ${M.SHEET.rise} Å प्रति अवशेष, अगल-बगल आबंधित` });
    const SU = 0.36, n = M.SHEET.n, sx = [X + 2.6, X + 4.4];
    const strand = s => Array.from({ length: n }, (_, i) => V(sx[s] + (i % 2 ? 0.25 : -0.25) * (s ? -1 : 1), (i - (n - 1) / 2) * M.SHEET.rise * SU * 1.4, (i % 2 ? 0.35 : -0.35)));
    [0, 1].forEach(s => { const P = strand(s); part(sh, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 60, 0.09, 8), { pal: 'dark', name: `रज्जु ${s + 1}` }); P.forEach((p, i) => part(sh, new THREE.SphereGeometry(0.2, 16, 12), { pal: 'paper', pos: p.toArray(), name: "अवशेष" })); });
    const A0 = strand(0), A1 = strand(1);
    for (let i = 0; i < n; i += 2) { const r = rod(hb, { pal: 'blue', r: 0.04, name: "हाइड्रोजन आबंध (रज्जुओं के बीच)" }); setRod(r, A0[i], A1[i]); }
    let shown = N;
    labels.push(mark('α-helix', () => V(X - 3, 4.2, 0), 'board'), mark('β-sheet', () => V(X + 3.5, 4.2, 0), 'board'),
      mark(`${(M.pitch).toFixed(1)} Å प्रति चक्कर`, () => V(X - 1.6, 0.3, 0)), mark('↑', () => V(X + 2.2, 3.3, 0)), mark('↓', () => V(X + 4.8, 3.3, 0)),
      live(() => V(X - 3, -4.2, 0), () => `अवशेष ${shown}   H-आबंध ${Math.max(shown - M.HB_GAP, 0)}`));
    const w1 = V(), w2 = V();
    ups.push(({ c }) => {
      const u = (c % M.HELIX.run) / M.HELIX.run;
      shown = Math.round(M.smooth(0, 0.7, u) * (N - 1)) + 1;
      if (u > 0.9) shown = Math.round((1 - M.smooth(0.9, 1, u)) * (N - 1)) + 1;
      tw.rotation.y = TAU * c / M.HELIX.run;
      ca.forEach((m, i) => { m.visible = i < shown; });
      hbs.forEach((r, i) => { if (i + M.HB_GAP < shown) { tw.localToWorld(w1.copy(pts[i])); tw.localToWorld(w2.copy(pts[i + M.HB_GAP])); setRod(r, w1, w2); } else r.visible = false; });
    });
  }

  // ---------- 1.6 folding: down a funnel of free energy ----------
  {
    const X = ST.fold, H = 6, R0 = 5;
    const fn = asm('funnel', root, { title: "वलन-कीप", sub: "चौड़ाई: कितने संरूपण; ऊँचाई: मुक्त ऊर्जा" });
    const prof = Array.from({ length: 24 }, (_, i) => { const t = i / 23; return new THREE.Vector2(0.25 + R0 * Math.pow(t, 0.6), -H / 2 + H * t); });
    const lm = shadeMat('board', { opacity: 0.5 }).clone(); lm.side = THREE.DoubleSide;
    part(fn, new THREE.LatheGeometry(prof, 64), { pos: [X, 0, 0], mat: lm, tone: 'faint', name: "मुक्त ऊर्जा सतह" });
    const ch = asm('chain', root, { title: "एक प्रोटीन, मुड़ता हुआ", sub: "हर क़दम नीचे उतरना एक अधिक सघन, कम ऊर्जा वाला आकार है" });
    const ball = free(part(ch, new THREE.SphereGeometry(0.28, 20, 14), { pal: 'red', tone: 'hi', name: "शृंखला अभी" }));
    const trailN = 60, trail = Array.from({ length: trailN }, () => free(part(ch, new THREE.SphereGeometry(0.07, 8, 6), { pal: 'red', tone: 'lo', name: "तय किया गया मार्ग" })));
    const nat = asm('native', root, { title: "प्राकृत अवस्था", sub: "एक आकार, सबसे कम मुक्त ऊर्जा" });
    part(nat, new THREE.SphereGeometry(0.32, 20, 14), { pal: 'blue', pos: [X, -H / 2 + 0.05, 0], name: "प्राकृत संरचना" });
    const pos = u => { const y = H / 2 - H * u, t = (y + H / 2) / H, r = 0.25 + R0 * Math.pow(Math.max(t, 0), 0.6), a = 5 * TAU * u; return V(X + r * Math.cos(a) * 0.92, y + 0.2, r * Math.sin(a) * 0.92); };
    let fu = 0;
    labels.push(mark("खुला हुआ: अनेक आकार, उच्च <i>G</i>", () => V(X, H / 2 + 0.7, 0)), mark("प्राकृत: एक आकार, न्यूनतम <i>G</i>", () => V(X, -H / 2 - 0.7, 0), "vec blue"),
      live(() => V(X + R0 + 0.8, 0, 0), () => `नीचे के रास्ते का ${Math.round(fu * 100)}%`));
    ups.push(({ c }) => {
      fu = M.foldU(c);
      ball.position.copy(pos(fu));
      trail.forEach((m, i) => { const v = fu * i / (trailN - 1); m.position.copy(pos(v)); m.visible = fu > 0.01; });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
