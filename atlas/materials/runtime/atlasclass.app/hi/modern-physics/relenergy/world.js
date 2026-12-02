// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Colour code: red is the relativistic quantity (momentum, energy, the hypotenuse E, energy released); blue is a moving
// particle and its momentum (and the pc leg); grey and ink are the classical comparisons and rest energy.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod } from '../kit.js';
import { part, box, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { V, ball, bead, dashes, packet, mark, live, ends, fx } from '../rel.js';
import * as M from './model.js';

export const ST = { triangle: 0, momentum: 28, energy: 56, binding: 84, decay: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 3.3 the energy–momentum triangle: mc² fixed, pc growing, E the hypotenuse ----------
  {
    const X = ST.triangle, U = 2.8, O = V(X - 4.6, -1.6, 0);
    const rg = asm('rest', root, { title: "विराम ऊर्जा", sub: "mc²: हर निर्देश तंत्र में समान" });
    const rl = rod(rg, { r: 0.06, pal: 'ink', name: "mc²" }); setRod(rl, O, O.clone().add(V(0, U, 0)));
    const pg = asm('pc', root, { title: "संवेग × c", sub: "pc: विरामावस्था में शून्य, v → c पर बिना सीमा के" });
    const pl = rod(pg, { r: 0.06, pal: 'blue', name: 'pc' });
    const eg = asm('total', root, { title: "कुल ऊर्जा", sub: "E² = (pc)² + (mc²)²" });
    const el = rod(eg, { r: 0.07, pal: 'red', name: 'E' });
    const kl = rod(eg, { r: 0.03, pal: 'red', tone: 'lo', name: "गतिज ऊर्जा, E − mc²" });
    // a photon's triangle beside it: no rest energy, so E = pc
    const fg = asm('photon', root, { title: "एक फोटॉन", sub: "द्रव्यमानहीन: E = pc, चपटा किया हुआ त्रिभुज" });
    const ph = packet(fg, 'red', "फोटॉन", { amp: 0.15 }); ph.set(V(X - 1.6, -4.6, 0), V(1, 0, 0), 3.0, 0.4, 0);
    setRod(rod(fg, { r: 0.06, pal: 'red', name: "E = pc" }), V(X - 4.6, -3.8, 0), V(X - 1.6, -3.8, 0));
    labels.push(mark("<i>mc</i><sup>2</sup>", () => O.clone().add(V(-0.6, U / 2, 0)), 'vec'),
      live(() => O.clone().add(V(M.triP(cur) * U / 2, -0.4, 0)), () => "<i>pc</i>", "vec blue"),
      live(() => O.clone().add(V(M.triP(cur) * U / 2 - 0.5, U / 2 + 0.55, 0)), () => "<i>E</i>", "vec red"),
      mark("फ़ोटॉन: <i>E</i> = <i>pc</i>", () => V(X + 0.6, -4.2, 0), 'tick'),
      live(() => O.clone().add(V(1.2, U + 1.3, 0)), () => { const p = M.triP(cur), e = Math.hypot(p, 1); return `<i>p</i> = ${p.toFixed(2)} <i>mc</i>: <i>E</i> = ${e.toFixed(2)} <i>mc</i><sup>2</sup>, <i>v</i> = ${(p / e).toFixed(2)}<i>c</i>`; }));
    ups.push(s => {
      const p = M.triP(s.c), A = O.clone().add(V(p * U, 0, 0)), T = O.clone().add(V(0, U, 0));
      setRod(pl, O, A); setRod(el, A, T);
      // the kinetic energy: how much longer the hypotenuse is than mc², marked along it from the top
      const e = Math.hypot(p, 1), d = A.clone().sub(T).normalize();
      setRod(kl, T.clone().addScaledVector(d, U).add(V(0.12, 0.12, 0.02)), T.clone().addScaledVector(d, e * U).add(V(0.12, 0.12, 0.02)));
    });
  }

  // ---------- 3.1 momentum: γmv against mv, and a steady push that never reaches c ----------
  {
    const X = ST.momentum;
    const B = graphBoard(root, { at: [X - 6.6, -3.2, 0], x: [0, 1], y: [0, 3.2], unit: [4.4, 1.6], grid: [0.1, 0.5], ticks: [0.5, 1] });
    const mg = asm('prel', root, { title: "आपेक्षिकीय संवेग", sub: "p = γmv: v → c पर बिना सीमा के" });
    curve(B, mg, M.pRel, 0, 0.954, { r: 0.035, pal: 'red', name: "γmv" });
    const cg = asm('pcl', root, { title: "न्यूटन का संवेग", sub: "p = mv: केवल कम चाल पर सही" });
    curve(B, cg, b => b, 0, 1, { r: 0.016, pal: 'dark', tone: 'lo', name: "mv" });
    dashes(root, B.P(1, 0, 0.02), B.P(1, 3.2, 0.02), 20, COLOR.red);
    const md = dot(mg, { r: 0.11, pal: 'blue', name: "अभी" });
    const F = graphBoard(root, { at: [X + 1.2, -3.2, 0], x: [0, 4], y: [0, 1.6], unit: [1.25, 2.0], grid: [0.5, 0.25], ticks: [1, 0.5] });
    const fg = asm('push', root, { title: "एक स्थिर बल", sub: "p सीधी रेखा में बढ़ता है; v धीरे-धीरे c की ओर रेंगती है" });
    curve(F, fg, M.vOfT, 0, 4, { r: 0.035, pal: 'blue', name: "स्थिर बल में v/c" });
    curve(F, fg, t => t, 0, 1.6, { r: 0.016, pal: 'dark', tone: 'lo', name: "न्यूटन: v = Ft/m" });
    dashes(root, F.P(0, 1, 0.02), F.P(4, 1, 0.02), 24, COLOR.red);
    const fd = dot(fg, { r: 0.11, pal: 'blue', name: "अभी" });
    labels.push(...B.tickLabels({ xName: "<i>v</i>/<i>c</i>", yName: "<i>p</i>/<i>mc</i>" }), ...F.tickLabels({ xName: "<i>Ft</i>/<i>mc</i>", yName: "<i>v</i>/<i>c</i>" }),
      mark("γ<i>mv</i>", () => B.P(0.78, 2.5), "vec red"), mark("<i>mv</i>", () => B.P(0.9, 0.62), 'tick'), mark("<i>c</i>", () => F.P(4.15, 1.05), "vec red"));
    ups.push(s => {
      const b = M.momBeta(s.c); putAt(B, md, b, M.pRel(b), 0.08);
      const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; putAt(F, fd, t, M.vOfT(t), 0.08);
    });
  }

  // ---------- 3.2 kinetic energy: (γ − 1)mc² against ½mv², with a stacked energy bar ----------
  {
    const X = ST.energy;
    const B = graphBoard(root, { at: [X - 6.4, -3.2, 0], x: [0, 1], y: [0, 2.5], unit: [4.6, 2.0], grid: [0.1, 0.25], ticks: [0.5, 1] });
    const kg = asm('krel', root, { title: "गतिज ऊर्जा", sub: "K = (γ − 1)mc²: v → c पर बिना सीमा के" });
    curve(B, kg, M.kRel, 0, 0.94, { r: 0.035, pal: 'red', name: "(γ − 1)mc²" });
    const cg = asm('kcl', root, { title: "न्यूटन की गतिज ऊर्जा", sub: "½mv²: केवल कम चाल पर सही" });
    curve(B, cg, M.kCl, 0, 1, { r: 0.016, pal: 'dark', tone: 'lo', name: "½mv²" });
    dashes(root, B.P(1, 0, 0.02), B.P(1, 2.5, 0.02), 20, COLOR.red);
    const ed = dot(kg, { r: 0.11, pal: 'blue', name: "अभी" });
    const xd = dot(kg, { r: 0.1, pal: 'red', name: "1.00 MeV का इलेक्ट्रॉन" }); putAt(B, xd, M.EX2_B, M.EX2.K / M.MEV.e, 0.08);
    const bg = asm('ebar', root, { title: "कुल ऊर्जा", sub: "E = γmc²: विराम ऊर्जा (धूसर) और गतिज (लाल)" });
    const BX = X + 1.6, BY = -3.2, BU = 1.4;
    const restB = part(bg, box(0.9, BU, 0.5, 0.02), { pal: 'base', tone: 'mid', name: "विराम ऊर्जा mc²", pos: [BX, BY + BU / 2, 0] });
    const kinB = part(bg, new THREE.BoxGeometry(0.9, 1, 0.5), { pal: 'red', tone: 'hi', name: "गतिज ऊर्जा", mat: shadeMat('red', { opacity: 0.9 }) });
    kinB.userData.home = null;
    labels.push(...B.tickLabels({ xName: "<i>v</i>/<i>c</i>", yName: "<i>K</i>/<i>mc</i><sup>2</sup>" }),
      mark("(γ − 1)<i>mc</i><sup>2</sup>", () => B.P(0.6, 1.9), "vec red"), mark("½<i>mv</i><sup>2</sup>", () => B.P(0.95, 0.35), 'tick'),
      mark("1.00 MeV का इलेक्ट्रॉन", () => B.P(M.EX2_B - 0.38, M.EX2.K / M.MEV.e + 0.1), 'tick'),
      mark("<i>mc</i><sup>2</sup>", () => V(BX + 0.85, BY + BU / 2, 0), 'tick'),
      live(() => V(BX, BY - 0.5, 0), () => `<i>E</i> = ${M.gamma(M.eneBeta(cur)).toFixed(2)} <i>mc</i><sup>2</sup>`));
    ups.push(s => {
      const b = M.eneBeta(s.c), k = M.kRel(b); putAt(B, ed, b, Math.min(k, 2.5), 0.08);
      kinB.visible = k > 0.005; kinB.scale.set(1, Math.max(k * BU, 1e-3), 1); kinB.position.set(BX, BY + BU + k * BU / 2, 0);
    });
  }

  // ---------- 3.4 a proton and a neutron bind into a deuteron, and the deuteron weighs less ----------
  {
    const X = ST.binding, R = M.BIND.run, hit = M.BIND.hit, Y = 2.2;
    const ng = asm('nucleons', root, { title: "एक प्रोटॉन और एक न्यूट्रॉन", sub: "अलग और विरामावस्था में: साथ में 1877.837 MeV/c²" });
    const pB = bead(ng, 0.42, 'dark', "प्रोटॉन"), nB = bead(ng, 0.42, 'paper', "न्यूट्रॉन");
    const gg = asm('gammaray', root, { title: "गामा किरण", sub: "बंधन ऊर्जा, 2.224 MeV, दूर ले जाई गई" });
    const gr = packet(gg, 'red', "गामा-किरण फोटॉन", { amp: 0.18 }), gh = V();
    const mg = asm('massbars', root, { title: "पहले और बाद का द्रव्यमान", sub: "ड्यूटेरॉन 2.224 MeV/c² हल्का है" });
    const BY = -3.8, KM = 0.9, base = 1874.5, bx = [X - 1.5, X + 1.5];
    part(mg, box(1.1, (M.MEV.p + M.MEV.n - base) * KM, 0.5, 0.02), { pal: 'base', tone: 'mid', name: "प्रोटॉन + न्यूट्रॉन", pos: [bx[0], BY + (M.MEV.p + M.MEV.n - base) * KM / 2, 0] });
    part(mg, box(1.1, (M.MEV.d - base) * KM, 0.5, 0.02), { pal: 'base', tone: 'mid', name: "ड्यूटॉन", pos: [bx[1], BY + (M.MEV.d - base) * KM / 2, 0] });
    const miss = part(mg, box(1.1, M.D_B * KM, 0.5, 0.02), { pal: 'red', tone: 'hi', name: "बंधन ऊर्जा / c²", mat: shadeMat('red', { opacity: 0.85 }), pos: [bx[1], BY + (M.MEV.d - base) * KM + M.D_B * KM / 2, 0] });
    miss.userData.home = null;
    dashes(root, V(bx[0] + 0.55, BY + (M.MEV.p + M.MEV.n - base) * KM, 0.01), V(bx[1] + 0.85, BY + (M.MEV.p + M.MEV.n - base) * KM, 0.01), 12);
    labels.push(mark("<i>p</i> + <i>n</i>", () => V(bx[0], BY - 0.4, 0.3), 'tick'), mark('deuteron', () => V(bx[1], BY - 0.4, 0.3), 'tick'),
      mark(`अक्ष ${base} MeV/<i>c</i><sup>2</sup> से`, () => V(bx[0] - 2.0, BY, 0), 'tick'),
      { cls: 'mark', html: `Δ<i>m</i> = ${M.D_B.toFixed(3)} MeV/<i>c</i><sup>2</sup>`, at: () => M.bindU(cur) > hit ? V(bx[1] + 2.2, BY + (M.MEV.d - base) * KM + 1.6, 0) : null },
      { cls: 'mark', html: "γ, 2.224 MeV", at: () => { const w = M.bindU(cur) - hit; return w > 0.3 && w < 4 ? gh.clone().add(V(0, 0.5, 0)) : null; } });
    ups.push(s => {
      const t = M.bindU(s.c), a = M.ease(M.clamp01(t / hit)), f = ends(t / R, 0.06), sz = Math.max(f, 1e-3);
      const gap = 2.6 * (1 - a) + 0.75 * a;
      pB.position.set(X - gap / 2, Y, 0); nB.position.set(X + gap / 2, Y, 0); pB.scale.setScalar(0.42 * sz); nB.scale.setScalar(0.42 * sz);
      const w = (t - hit) / 4; gr.visible = w > 0 && w < 1; gh.set(X + 0.3 + 6 * w, Y + 0.6 + 2.4 * w, 0.2);
      if (gr.visible) gr.set(gh, tmp.set(0.93, 0.37, 0), Math.min(1.6, 6 * w + 0.01), 0.3, 0);
      const mv = M.smooth(hit, hit + 0.8, t) * f; miss.visible = mv > 0.01; miss.material.uniforms.uOpacity.value = 0.85 * mv;
    });
  }

  // ---------- 3.5 a pion at rest decays: a muon and a neutrino leave with equal and opposite momenta ----------
  {
    const X = ST.decay, D = M.DEC, Y = 0.4, s = 1.5;   // figure speed per c
    const pg = asm('pion', root, { title: "विरामावस्था में एक पायॉन", sub: `π⁺: ${M.MEV.pi} MeV विराम ऊर्जा` });
    const pi = bead(pg, 0.42, 'dark', "पायॉन");
    const mg = asm('muon', root, { title: "म्यूऑन", sub: `p = ${M.PI_P.toFixed(1)} MeV/c, केवल ${M.PI_KMU.toFixed(2)} MeV गतिज ऊर्जा` });
    const mu = bead(mg, 0.34, 'blue', "म्यूऑन", 'hi'), ma = arrow(mg, 'blue', { r: 0.05, head: 0.26, headR: 0.13, name: "म्यूऑन का संवेग" });
    const vg = asm('neutrino', root, { title: "न्यूट्रिनो", sub: `लगभग द्रव्यमानहीन: E = pc = ${M.PI_ENU.toFixed(1)} MeV` });
    const nu = bead(vg, 0.12, 'dark', "न्यूट्रिनो", 'lo'), na = arrow(vg, 'red', { r: 0.05, head: 0.26, headR: 0.13, name: "न्यूट्रिनो का संवेग" });
    const fl = part(root, ball, { tone: 'faint', name: "क्षय", mat: shadeMat('red', { opacity: 0.3 }) }); fl.userData.noEdge = true; fl.userData.home = null;
    labels.push({ cls: 'mark', html: "π<sup>+</sup>", at: () => M.decU(cur) < D.hit ? V(X, Y + 0.85, 0.3) : null },
      { cls: 'mark', html: "μ<sup>+</sup>", at: () => M.decU(cur) > D.hit + 0.2 ? mu.position.clone().add(V(0, 0.7, 0)) : null },
      { cls: 'mark', html: "ν<sub>μ</sub>", at: () => M.decU(cur) > D.hit + 0.2 ? nu.position.clone().add(V(0, 0.5, 0)) : null },
      { cls: 'tick', html: `${M.PI_BMU.toFixed(2)}<i>c</i>`, at: () => M.decU(cur) > D.hit + 0.4 ? mu.position.clone().add(V(0, -0.7, 0)) : null },
      { cls: 'tick', html: "≈ <i>c</i>", at: () => M.decU(cur) > D.hit + 0.4 ? nu.position.clone().add(V(0, -0.5, 0)) : null });
    ups.push(st => {
      const t = M.decU(st.c), w = Math.max(t - D.hit, 0), f = ends(t / D.run, 0.06), sz = Math.max(f, 1e-3), on = t >= D.hit;
      pi.visible = !on; pi.position.set(X, Y, 0); pi.scale.setScalar(0.42 * (1 + 0.06 * Math.sin(2 * Math.PI * 3 * t)) * sz);
      mu.visible = nu.visible = on && f > 0.02;
      mu.position.set(X - 0.4 - s * M.PI_BMU * w, Y, 0); nu.position.set(X + 0.3 + s * Math.min(w, D.fly), Y, 0);
      mu.scale.setScalar(0.34 * sz); nu.scale.setScalar(0.12 * sz);
      setArrow(ma, mu.position.clone().add(V(0, -0.0, 0.3)), tmp.set(-2.0, 0, 0), on ? f : 0); setArrow(na, nu.position.clone().add(V(0, 0, 0.3)), tmp2.set(2.0, 0, 0), on ? f : 0);
      const q = (t - D.hit) / 0.8; fl.visible = q > 0 && q < 1; fl.position.set(X, Y, 0); fl.scale.setScalar(0.4 + 1.4 * q); fl.material.uniforms.uOpacity.value = 0.35 * (1 - q);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
