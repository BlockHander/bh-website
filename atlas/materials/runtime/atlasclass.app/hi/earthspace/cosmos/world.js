// The figure: one scene per idea, spread along +x. A lab spectrum over a galaxy's redshifted one; Hubble's graph of
// speed against distance; a sheet of galaxies stretching apart; the background radiation's spectrum cooling; and the
// first minutes, when neutrons and protons made helium.
// Colour code: red for what the page is about (the shifted lines, the probe galaxy, the home galaxy, today's curve,
// helium), blue for motion and a second quantity (recession arrows, the line of best fit, hydrogen's share).
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, rod, setRod } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { V, TAU, mark, mover, ends, prng } from '../es.js';
import * as M from './model.js';

export const ST = { spectra: 0, hubble: 28, expand: 56, cmb: 84, abund: 112 };
const rand = prng(23);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const ball = new THREE.SphereGeometry(1, 24, 16);
  let zNow = 0, Tnow = M.T_REC;

  // ---------- 2.1 a lab spectrum and a galaxy's, its lines shifted toward the red ----------
  {
    const x0 = ST.spectra, W = 11, X = lam => x0 - W / 2 + W * (lam - M.SPEC.lo) / (M.SPEC.hi - M.SPEC.lo), yl = 1.6, yg = -1.4;
    const lab = asm('lab', root, { title: "प्रयोगशाला में हाइड्रोजन", sub: "उसकी रेखाएँ अपनी विराम तरंगदैर्घ्य पर" });
    part(lab, box(W, 1.3, 0.12), { pal: 'board', tone: 'mid', pos: [x0, yl, 0], name: "प्रयोगशाला स्पेक्ट्रम" });
    M.LINES.forEach(([n, l]) => { part(lab, box(0.07, 1.3, 0.16, 0.005), { pal: 'ink', tone: 'hi', pos: [X(l), yl, 0], name: `${n} रेखा` }); labels.push(mark(n, () => V(X(l), yl + 0.95, 0), 'tick')); });
    const gal = asm('galaxy', root, { title: "एक दूर की आकाशगंगा का स्पेक्ट्रम", sub: "वही पैटर्न, हर रेखा उसी गुणक से खिसकी हुई" });
    part(gal, box(W, 1.3, 0.12), { pal: 'board', tone: 'mid', pos: [x0, yg, 0], name: "आकाशगंगा का स्पेक्ट्रम" });
    const gl = M.LINES.map(([n]) => { const m = mover(gal, box(0.07, 1.3, 0.16, 0.005), { pal: 'red', tone: 'hi', name: `${n} रेखा, खिसकी हुई` }); m.position.set(0, yg, 0); return m; });
    const sh = asm('shift', root, { title: "अभिरक्त विस्थापन", sub: "z = Δλ / λ: हर रेखा के लिए एक ही" });
    const gd = M.LINES.map(() => rod(sh, { r: 0.02, pal: 'dark', tone: 'mid', name: "विराम तरंगदैर्घ्य" }));
    const ar = arrow(sh, 'red', { name: "Hα का विस्थापन" });
    // the galaxy itself, a flattened swirl of stars, receding
    const gx = asm('far', root, { title: "आकाशगंगा", sub: "हमसे दूर जाती हुई: उसका प्रकाश खिंच गया है" });
    const disc = new THREE.Group(); gx.add(disc); disc.position.set(x0 - W / 2 - 1.8, yg, 0); disc.userData.home = null;
    for (let i = 0; i < 40; i++) { const r = 0.9 * Math.sqrt(rand()), a = TAU * rand(); part(disc, ball, { pal: 'dark', tone: 'mid', pos: [r * Math.cos(a), 0.12 * (rand() - 0.5), r * Math.sin(a)], name: "तारे" }).scale.setScalar(0.06); }
    disc.rotation.x = 0.5;
    const ga = arrow(gx, 'blue', { name: "दूर जाती हुई" });
    ups.push(s => {
      const z = zNow = M.zAt(s.c);
      gl.forEach((m, i) => { m.position.x = X(M.shifted(M.LINES[i][1], z)); });
      gd.forEach((m, i) => setRod(m, V(X(M.LINES[i][1]), yl - 0.65, 0.05), V(X(M.LINES[i][1]), yg + 0.65, 0.05)));
      setArrow(ar, V(X(M.LINES[0][1]), yg - 0.9, 0.1), V(X(M.shifted(M.LINES[0][1], z)) - X(M.LINES[0][1]), 0, 0), z > 0.003 ? 1 : 0);
      setArrow(ga, V(x0 - W / 2 - 1.8, yg - 1.3, 0), V(-0.4 - 20 * z, 0, 0));
    });
    labels.push(mark('lab', () => V(x0 - W / 2 - 0.9, yl, 0), 'board'), mark('galaxy', () => V(x0 - W / 2 - 1.8, yg + 1.2, 0), 'board'),
      ...[400, 500, 600, 700].map(l => mark(`${l} nm`, () => V(X(l), yl - 1.0, 0), 'tick')),
      { cls: 'vec red', html: '', at: () => V(X(M.LINES[0][1]) + 0.3, yg - 1.35, 0.1), text: () => zNow > 0.003 ? `<i>z</i> = ${zNow.toFixed(3)}` : '' });
  }

  // ---------- 2.2 Hubble's law: speed against distance ----------
  {
    const x0 = ST.hubble, H = M.HUB;
    const B = graphBoard(root, { at: [x0 - 5, -3, 0], x: [0, H.dMax], y: [0, H.vMax], unit: [0.02, 0.00015], grid: [50, 5000], ticks: [100, 10000] });
    labels.push(...B.tickLabels({ xName: "दूरी (Mpc)", yName: "दूर जाने की चाल (km/s)" }));
    const dt = asm('data', root, { title: "आकाशगंगाएँ (काल्पनिक सर्वेक्षण)", sub: "हर एक की दूरी और उसके अभिरक्त विस्थापन की चाल" });
    M.SURVEY.forEach(([d, v]) => dot(dt, { r: 0.1, pal: 'ink', name: "आकाशगंगा" }).position.copy(B.P(d, v, 0.08)));
    const ln = asm('fit', root, { title: "हबल का नियम", sub: `v = H₀d, जहाँ H₀ ≈ ${M.H0} km/s प्रति मेगापारसेक` });
    curve(B, ln, d => M.H0 * d, 0, H.dMax, { pal: 'blue', tone: 'hi', r: 0.04, name: "v = H₀d" });
    const pb = asm('probe', root, { title: "रेखा पर एक आकाशगंगा", sub: "दोगुनी दूर: दोगुनी तेज़" });
    const pm = mover(pb, ball, { pal: 'red', tone: 'hi', name: "आकाशगंगा" });
    const rx = rod(pb, { r: 0.018, pal: 'red', tone: 'mid', name: "दूरी" }), ry = rod(pb, { r: 0.018, pal: 'red', tone: 'mid', name: "चाल" });
    ups.push(s => { const d = M.hubD(s.c), v = M.H0 * d; pm.position.copy(B.P(d, v, 0.14)); pm.scale.setScalar(0.17); setRod(rx, B.P(d, 0, 0.1), B.P(d, v, 0.1)); setRod(ry, B.P(0, v, 0.1), B.P(d, v, 0.1)); });
    labels.push(mark("प्रवणता = <i>H</i><sub>0</sub>", () => B.P(330, 29000, 0.1), 'board'));
  }

  // ---------- 2.3 every galaxy moving away from every other ----------
  {
    const x0 = ST.expand, n = M.EXP.n, g = M.EXP.gap, h = (n - 1) / 2;
    const sh = asm('space', root, { title: "दिक्-काल स्वयं, खिंचता हुआ", sub: "कोई केंद्र नहीं: हर बिंदु को बाकी सब दूर जाते दिखते हैं" });
    part(sh, box(n * g * 2 + 0.6, 0.06, n * g * 2 + 0.6, 0.02), { pal: 'board', tone: 'faint', pos: [x0, -0.08, 0], name: "दिक्-काल (एक 2-D परिच्छेद)" });
    const ga = asm('gals', root, { title: "आकाशगंगाएँ", sub: "दिक्-काल में चलती हुई नहीं, बल्कि उसके द्वारा दूर ले जाई जाती हुई" });
    const hm = asm('home', root, { title: "हमारी आकाशगंगा", sub: "किसी भी आकाशगंगा को घर चुनिए: चित्र वैसा ही दिखता है" });
    const gals = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const base = V((i - h) * g, 0, (j - h) * g), home = i === h && j === h;
      const m = mover(home ? hm : ga, cyl(0.28, 0.08, 24), { pal: home ? 'red' : 'dark', tone: 'hi', name: home ? "घरेलू आकाशगंगा" : "आकाशगंगा" });
      const ghost = part(ga, cyl(0.28, 0.02, 24), { pal: 'base', tone: 'faint', pos: [x0 + base.x, -0.03, base.z], name: "जहाँ से शुरू हुई" });
      gals.push({ base, m, ghost, a: home ? null : arrow(ga, 'blue', { name: "घर से दूर जाने की चाल" }) });
    }
    ups.push(s => { const a = M.scale(s.c), sp = (a - 1) > 0.01 ? 1 : 0; gals.forEach(G => {
      G.m.position.set(x0 + G.base.x * a, 0.05, G.base.z * a);
      if (G.a) setArrow(G.a, G.m.position.clone().add(V(0, 0.15, 0)), G.base.clone().multiplyScalar(0.45), sp);
    }); });
    labels.push(mark('home', () => V(x0, 0.8, 0), 'board'));
  }

  // ---------- 2.4 the background radiation's spectrum, cooling as the universe expands ----------
  {
    const x0 = ST.cmb, C = M.CMB;
    const B = graphBoard(root, { at: [x0 + 5 - 2 * C.hi, -2.6, 0], x: [C.lo, C.hi], y: [0, 1.1], unit: [2, 4.4], grid: [1, 0.25], axes: false });
    const bb = asm('spectrum', root, { title: "एक कृष्णिका स्पेक्ट्रम", sub: "उसकी शिखर तरंगदैर्घ्य केवल तापमान से तय होती है" });
    const lc = liveCurve(B, bb, { pal: 'blue', r: 0.04, name: "तब का स्पेक्ट्रम" });
    const now = asm('today', root, { title: `आज: ${M.T_CMB} K`, sub: `शिखर लगभग ${M.peakMM(M.T_CMB).toFixed(2)} mm के पास, माइक्रोवेव में` });
    curve(B, now, x => M.planck(10 ** x / M.peakMM(M.T_CMB)), C.lo, C.hi, { pal: 'red', r: 0.035, name: "आज का स्पेक्ट्रम" });
    const pk = rod(bb, { r: 0.02, pal: 'blue', tone: 'mid', name: "शिखर तरंगदैर्घ्य" });
    ups.push(s => {
      const T = Tnow = M.tempAt(s.c), lp = M.peakMM(T);
      lc.set(x => M.planck(10 ** x / lp), C.lo, C.hi);
      setRod(pk, B.P(Math.log10(lp), 0, 0.06), B.P(Math.log10(lp), 1, 0.06));
    });
    labels.push(...[-4, -3, -2, -1, 0, 1].map(e => mark(['0.0001', '0.001', '0.01', '0.1', '1', '10'][e + 4], () => B.P(e, 0).add(V(0, -0.35, 0)), 'tick')),
      mark("तरंगदैर्घ्य (mm)", () => B.P(-1.5, 0).add(V(0, -0.85, 0)), 'axis'), mark("तीव्रता (हर वक्र उसके शिखर के अनुसार मापित)", () => B.P(C.lo, 1.1).add(V(2.3, 0.45, 0)), 'axis'),
      mark("दृश्य प्रकाश", () => B.P(-3.3, 0.15), 'tick'), mark('microwaves', () => B.P(0.6, 0.15), 'tick'),
      { cls: 'vec blue', html: '', at: () => B.P(Math.log10(M.peakMM(Tnow)), 1.05, 0.1), text: () => `${Tnow >= 10 ? Math.round(Tnow).toLocaleString('en-US') : Tnow.toFixed(1)} K` });
  }

  // ---------- 2.5 the first minutes: two neutrons and fourteen protons make one helium nucleus ----------
  {
    const x0 = ST.abund, N = M.NP.n + M.NP.p;
    const pt = asm('particles', root, { title: "प्रोटॉन और न्यूट्रॉन", sub: `${M.BBN.minutes} मिनट तक हर ${M.NP.p} प्रोटॉन पर लगभग ${M.NP.n} न्यूट्रॉन` });
    const he = asm('helium', root, { title: "हीलियम-4", sub: "हर मुक्त न्यूट्रॉन एक हीलियम नाभिक में पहुँच जाता है" });
    const r = prng(41), cl = [V(0.22, 0.22, 0.1), V(-0.22, -0.22, 0.1), V(-0.22, 0.22, -0.1), V(0.22, -0.22, -0.1)];
    const ps = [...Array(N)].map((_, i) => {
      const neutron = i < M.NP.n, inHe = i < 4;   // neutrons 0, 1 and protons 2, 3 build the helium nucleus
      const start = V(x0 - 6 + 4.6 * r(), -2 + 4 * r(), -1 + 2 * r());
      const end = inHe ? V(x0 - 3.7, 0, 0).add(cl[i]) : start.clone();
      return { start, end, inHe, ph: r(), m: mover(inHe ? he : pt, ball, { pal: neutron ? 'dark' : 'red', tone: 'hi', name: neutron ? "न्यूट्रॉन" : "प्रोटॉन (एक हाइड्रोजन नाभिक)" }) };
    });
    // the result by mass: 12 of 16 units hydrogen, 4 of 16 helium
    const bs = asm('share', root, { title: "द्रव्यमान के अनुसार मिश्रण", sub: `${Math.round(100 * (1 - M.HE_MASS))}% हाइड्रोजन, ${Math.round(100 * M.HE_MASS)}% हीलियम` });
    const hBar = mover(bs, box(1, 1, 1, 0.02), { pal: 'blue', tone: 'mid', name: "हाइड्रोजन" }), heBar = mover(bs, box(1, 1, 1, 0.02), { pal: 'red', tone: 'mid', name: "हीलियम" });
    part(bs, box(4, 0.04, 1.2, 0.01), { pal: 'ink', tone: 'hi', pos: [x0 + 4.2, -2.5, 0], name: "क्षारक" });
    ups.push(s => {
      const u = M.abundU(s.c), a = M.smooth((u - 0.25) / 0.3), b = M.smooth((u - 0.55) / 0.25), f = ends(u, 0.05);
      ps.forEach(P => { const w = 0.12 * Math.sin(TAU * (2 * u + P.ph)) * (1 - a * (P.inHe ? 1 : 0)); P.m.position.copy(P.start).lerp(P.end, P.inHe ? a : 0).add(V(w, w * 0.6, 0)); P.m.scale.setScalar(0.27 * f); });
      const hh = 4 * (1 - M.HE_MASS) * b, eh = 4 * M.HE_MASS * b;
      hBar.scale.set(1.2, Math.max(hh, 0.001), 0.9); hBar.position.set(x0 + 3.2, -2.5 + hh / 2, 0); hBar.visible = b > 0.01;
      heBar.scale.set(1.2, Math.max(eh, 0.001), 0.9); heBar.position.set(x0 + 5.2, -2.5 + eh / 2, 0); heBar.visible = b > 0.01;
    });
    labels.push(mark("<sup>4</sup>He", () => V(x0 - 3.7, 0.9, 0), 'mark'), mark('hydrogen', () => V(x0 + 3.2, -2.95, 0.5), 'tick'), mark('helium', () => V(x0 + 5.2, -2.95, 0.5), 'tick'),
      mark(`${Math.round(100 * (1 - M.HE_MASS))}%`, () => V(x0 + 3.2, 1.9, 0), 'tick'), mark(`${Math.round(100 * M.HE_MASS)}%`, () => V(x0 + 5.2, -1.1, 0), 'tick'));
  }

  return { labels, update(s) { ups.forEach(f => f(s)); } };
}
