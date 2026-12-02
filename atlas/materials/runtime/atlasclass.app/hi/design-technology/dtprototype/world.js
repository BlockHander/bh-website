// The figure: one scene per idea, spread along +x, the camera flying between them page by page. One product runs
// through the chapter: a phone stand whose side profile (model.js SIDE) is extruded, cut, printed and drawn; people are
// ../dt.js's paper figures. Colour code: red is what the page is about (the prototype in focus, stress, the team's path
// through the diamonds, the phone that doesn't fit, the winning concept, the projected views, the nozzle and the laser,
// a failed test); blue the second thing (a moving part, a load, a dimension, a criterion, a successful time).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { graphBoard, dot, rod, setRod } from '../kit.js';
import { V, smooth, ends, mark, live, slab, setStick, fader, fade, cut, person, dim, HIP_STAND } from '../dt.js';
import * as M from './model.js';

export const ST = { stand: 0, fidelity: 40, looks: 80, fea: 120, diamond: 160, spec: 200, matrix: 240, ortho: 280, explode: 320, print: 360, laser: 400, testing: 440 };
const K = 0.06;                                          // world units per mm of the stand
const DEG = Math.PI / 180, TAU = 2 * Math.PI;
const prof = (k = K) => M.SIDE.map(([x, y]) => [x * k, y * k]);
const sideGeo = (depth, bevel = 0.03) => cut(prof(), depth, bevel);
const CX = 47 * K, CY = 44 * K;                          // the profile's middle, for centring
// the phone, leaning on the arm's front face with its bottom on the base: centre and tilt for thickness t (mm)
const A = M.ARM, ux = (A.to[0] - A.from[0]) / A.len, uy = (A.to[1] - A.from[1]) / A.len;
const phoneAt = t => V((A.from[0] + ux * M.PHONE.len / 2 + uy * t / 2) * K, (A.from[1] + uy * M.PHONE.len / 2 - ux * t / 2) * K, 0);
const PHONE_ROT = Math.atan2(-ux, uy);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const phone = (parent, t = M.PHONE.t, name = "फ़ोन") => { const m = part(parent, box(t * K, M.PHONE.len * K, M.PHONE.wide * K, 0.08), { pal: 'ink', tone: 'mid', name }); m.rotation.z = PHONE_ROT; return m; };

  // ---------- opener: the finished stand; a phone slides down its arm into place ----------
  {
    const x0 = ST.stand - CX;
    const sg = asm('stand', root, { title: "फ़ोन स्टैंड", sub: "वह उत्पाद जिसे यह अध्याय डिज़ाइन करता, मॉडल बनाता और परखता है" });
    part(sg, sideGeo(M.WIDTH * K), { pal: 'red', tone: 'mid', name: "स्टैंड", pos: [x0, 0, 0] });
    slab(sg, 14, 0.1, 8, [ST.stand, -0.05, 0], { pal: 'base', tone: 'lo', name: "डेस्क" });
    const pg = asm('phone', root, { title: "एक फ़ोन", sub: `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm` });
    const ph = phone(pg); ph.userData.home = null;
    ups.push(s => { const d = M.sweep(M.U(s, 'stand'), 0, 1) * 4.5, p = phoneAt(M.PHONE.t); ph.position.set(x0 + p.x + ux * d, p.y + uy * d, 0); });
  }

  // ---------- A2.2 fidelity: a sketch, a card mock-up, a foam model and a 3D print ----------
  {
    const xs = [-10.5, -3.5, 3.5, 10.5].map(x => ST.fidelity + x - CX), d = M.WIDTH * K;
    const kinds = [['sketch', "एक रेखाचित्र", "कागज़ पर पेंसिल: कुछ मिनट, लगभग मुफ़्त"], ['mockup', "गत्ते का एक नमूना", "कार्ड और टेप: एक घंटा; आकार और अनुपात"], ['foam', "फ़ोम का एक मॉडल", "गढ़ा हुआ फ़ोम: हाथ में रूप और अनुभव"], ['printed', "एक 3D प्रिंट", "PLA में असली रूप: घंटे; उत्पाद के करीब"]];
    const gs = kinds.map(([k, t, sub]) => asm(k, root, { title: t, sub }));
    // the sketch: the profile drawn as ink lines on a card standing up
    slab(gs[0], 7, 6.4, 0.06, [xs[0] + CX, 2.9, -0.5], { pal: 'board', tone: 'lo', name: "रेखाचित्र का कागज़" });
    prof().forEach((p, i, a) => { const q = a[(i + 1) % a.length]; setRod(rod(gs[0], { r: 0.035, pal: 'ink', tone: 'mid', name: "खींची गई रेखा" }), V(xs[0] + p[0], p[1] + 0.3, -0.42), V(xs[0] + q[0], q[1] + 0.3, -0.42)); });
    for (const z of [-d / 2, d / 2]) part(gs[1], sideGeo(0.06, 0), { pal: 'base', tone: 'mid', name: "गत्ते का किनारा", pos: [xs[1], 0, z] });
    for (const [x, y] of [[90, 14], [6, 4], [30, 84]]) part(gs[1], box(0.12, 0.3, d, 0.02), { pal: 'base', tone: 'mid', name: "गत्ते की पट्टी", pos: [xs[1] + x * K, y * K, 0] });
    part(gs[2], sideGeo(d, 0), { pal: 'base', tone: 'lo', name: "फ़ोम का मॉडल", pos: [xs[2], 0, 0] });
    part(gs[3], sideGeo(d), { pal: 'paper', tone: 'mid', name: "3D प्रिंट", pos: [xs[3], 0, 0] });
    slab(gs[3], 30, 0.1, 6, [ST.fidelity, -0.05, 0], { pal: 'base', tone: 'lo', name: "कार्य-मेज़" });
    const mg = asm('fidmark', root, { title: "यह प्रोटोटाइप", sub: "बाईं ओर निम्न निष्ठा, दाईं ओर उच्च" });
    const ring = part(mg, new THREE.TorusGeometry(3.4, 0.08, 10, 60), { pal: 'red', tone: 'hi', name: "यह प्रोटोटाइप" }); ring.rotation.x = Math.PI / 2; ring.userData.home = null;
    const fa = arrow(mg, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "निष्ठा" }); setArrow(fa, V(ST.fidelity - 13, -1.3, 3.2), V(26, 0, 0));
    labels.push(mark("निम्न निष्ठा", () => V(ST.fidelity - 11.5, -1.9, 3.2), 'tick'), mark("उच्च निष्ठा", () => V(ST.fidelity + 11.5, -1.9, 3.2), 'tick'),
      ...kinds.map(([, t], i) => mark(t.replace(/^A /, ''), () => V(xs[i] + CX, 7.2, 0))));
    ups.push(s => { const { k, u } = M.cycle(s, 'fidelity', 4); ring.position.set(xs[k] + CX, 0.06, 0); ring.scale.setScalar(0.9 + 0.1 * Math.sin(Math.PI * u)); });
  }

  // ---------- A2.2 an appearance model and a functional prototype side by side ----------
  {
    const xa = ST.looks - 7 - CX, xf = ST.looks + 4, d = M.WIDTH * K;
    const ag = asm('appearance', root, { title: "रूप-रंग का मॉडल", sub: "उत्पाद जैसा दिखता है: फ़िनिश, रंग, अनुपात; काम नहीं करता" });
    part(ag, sideGeo(d), { pal: 'red', tone: 'mid', name: "रूप-रंग का मॉडल", pos: [xa, 0, 0] });
    const ph = phone(ag, M.PHONE.t, "नकली फ़ोन (रंगा हुआ गुटका)"); const p = phoneAt(M.PHONE.t); ph.position.set(xa + p.x, p.y, 0);
    const fg = asm('functional', root, { title: "कार्यात्मक प्रोटोटाइप", sub: "उत्पाद की तरह काम करता है: भुजा का कोण आज़माया जा सकता है; खुरदरा दिखता है" });
    part(fg, box(94 * K, 8 * K, d, 0.02), { pal: 'base', tone: 'mid', name: "आधार (गत्ता)", pos: [xf + 47 * K, 4 * K, 0] });
    part(fg, box(8 * K, 12 * K, d, 0.02), { pal: 'base', tone: 'mid', name: "होंठ (गत्ता)", pos: [xf + 90 * K, 14 * K, 0] });
    const hg = asm('hinge', root, { title: "समायोज्य भुजा", sub: "पैर पर कीलित, ताकि उपयोगकर्ता कोण आज़मा सकें" });
    const arm = part(hg, box(12 * K, M.ARM.len * K, d * 0.9, 0.02), { pal: 'blue', tone: 'mid', name: "भुजा (गत्ता, एक पिन पर)" }); arm.userData.home = null;
    part(hg, cyl(0.12, d + 0.3, 16), { pal: 'ink', tone: 'mid', name: "कील", pos: [xf + 67 * K, 8 * K, 0], rot: [Math.PI / 2, 0, 0] });
    slab(fg, 26, 0.1, 6, [ST.looks, -0.05, 0], { pal: 'base', tone: 'lo', name: "कार्य-मेज़" });
    const ang = s => M.sweep(M.U(s, 'looks'), 50, 80);
    labels.push(mark("रूप-रंग का मॉडल", () => V(xa + CX, 7, 0), 'board'), mark("कार्यात्मक प्रोटोटाइप", () => V(xf + CX, 7, 0), 'board'),
      live(() => V(xf + 67 * K + 1.1, 1.2, d / 2), () => `${M.f(ang(now), 0)}°`, "vec blue"));
    ups.push(s => { const a = ang(s) * DEG, L = M.ARM.len * K; arm.position.set(xf + 67 * K - Math.cos(a) * L / 2, 8 * K + Math.sin(a) * L / 2, 0); arm.rotation.z = Math.PI / 2 - a; });
  }

  // ---------- A2.2 a virtual prototype: the arm as a meshed cantilever, its elements shaded by stress ----------
  {
    const F = M.FEA, k = 0.1, X = 12, n = F.n, L = F.L * k, x0 = ST.fea - L / 2, h = F.h * k, b = 2.4;
    const wg = asm('fixed', root, { title: "स्थिर सिरा", sub: "जहाँ भुजा आधार से मिलती है: कठोर मानकर बनाया गया" });
    slab(wg, 0.5, 4, 4, [x0 - 0.25, 0, 0], { pal: 'dark', tone: 'mid', name: "दृढ़ आधार" });
    const mg = asm('mesh', root, { title: "जाली", sub: `${n} अवयव: सॉफ़्टवेयर हर एक का प्रतिबल हल करता है` });
    const els = Array.from({ length: n }, (_, i) => {
      const e = part(mg, box(L / n * 0.985, h, b, 0.01), { pal: 'paper', tone: 'mid', name: `तत्व ${i + 1}` }); e.userData.home = null;
      const o = part(mg, box(L / n * 0.99, h * 1.01, b * 1.01, 0.01), { pal: 'red', tone: 'mid', name: `अवयव ${i + 1} का प्रतिबल`, mat: fader('red', 0) }); o.userData.home = null;
      return { e, o, xm: (i + 0.5) / n * F.L };
    });
    const lg = asm('load', root, { title: "भार", sub: `${F.F} N, भुजा के ऊपर ज़ोर की थपकी` });
    const ar = arrow(lg, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "भार" });
    labels.push(mark("भुजा सीधी खींची गई; विक्षेपण ×" + X, () => V(ST.fea, -3.6, 0), 'tick'), mark("उच्च प्रतिबल", () => V(x0 + 0.8, 1.6, 0), "vec red"), mark('low', () => V(x0 + L - 0.6, 1.6, 0), 'tick'));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'fea'), 0, 1);
      for (const { e, o, xm } of els) {
        const y = -M.deflAt(xm) * k * X * w, slope = -F.F * xm * (2 * F.L - xm) / (2 * F.E * F.I) * X * w;
        for (const m of [e, o]) { m.position.set(x0 + xm * k, y, 0); m.rotation.z = Math.atan(slope); }
        fade(o, 0.85 * w * M.sigmaAt(xm) / F.sigma);
      }
      const tip = V(x0 + L, -M.deflAt(F.L) * k * X * w + h / 2 + 0.1, 0); setArrow(ar, tip.clone().add(V(0, 0.4 + 1.8 * w, 0)), V(0, -0.4 - 1.8 * w, 0));
    });
  }

  // ---------- B2.1 the double diamond: diverge, converge, twice ----------
  {
    const x0 = ST.diamond, W = 10, H = 3.6;
    const bg = asm('diamonds', root, { title: "दोहरा हीरा", sub: "खोज, परिभाषा, विकास, प्रदान" });
    slab(bg, 2 * W + 2, 2 * H + 2.4, 0.12, [x0, 0, -0.1], { pal: 'board', tone: 'lo', name: "बोर्ड" });
    const pts = [[-W, 0], [-W / 2, H], [0, 0], [-W / 2, -H], [-W, 0], [0, 0], [W / 2, H], [W, 0], [W / 2, -H], [0, 0]];
    pts.slice(0, -1).forEach((p, i) => { if (i === 4) return; setRod(rod(bg, { r: 0.04, pal: 'ink', tone: 'mid', name: "हीरे की कोर" }), V(x0 + p[0], p[1], 0.05), V(x0 + pts[i + 1][0], pts[i + 1][1], 0.05)); });
    const half = x => H * (1 - Math.abs(((x + W) % W) - W / 2) / (W / 2));    // the diamond's half-height at x
    const tg = asm('ideas', root, { title: "टीम की सोच", sub: "कई विकल्पों के लिए खुलना, फिर एक तक सिमटना" });
    const dots = Array.from({ length: 9 }, () => { const m = dot(tg, { r: 0.16, pal: 'red', name: "एक विकल्प" }); m.userData.home = null; return m; });
    ;["खोज", "परिभाषा", "विकास", "प्रदान"].forEach((t, i) => labels.push(mark(t, () => V(x0 - W + W / 4 + i * W / 2, H + 0.6, 0.1), 'board')));
    labels.push(mark('problem', () => V(x0 - W - 0.4, -0.7, 0.1), 'tick'), mark('brief', () => V(x0, -0.7, 0.1), 'tick'), mark('solution', () => V(x0 + W + 0.4, -0.7, 0.1), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'diamond'), x = -W + 2 * W * smooth(0.04, 0.92, u), hh = Math.min(half(Math.min(x, W - 1e-6)), H) * 0.85, o = ends(u, 0.04);
      dots.forEach((m, i) => { m.position.set(x0 + x, hh * (i / 4 - 1), 0.15); m.visible = o > 0.3; });
    });
  }

  // ---------- B2.1 the specification tested: phones of growing thickness; past the gap they no longer fit ----------
  {
    const x0 = ST.spec - CX, d = M.WIDTH * K;
    const sg = asm('specstand', root, { title: "स्टैंड, जैसा निर्दिष्ट है", sub: `भुजा ${M.f(M.ARM.angle, 1)}° पर, होंठ तक ${M.GAP} mm का अंतर` });
    part(sg, sideGeo(d), { pal: 'paper', tone: 'mid', name: "स्टैंड", pos: [x0, 0, 0] });
    slab(sg, 12, 0.1, 7, [ST.spec, -0.05, 0], { pal: 'base', tone: 'lo', name: "डेस्क" });
    const pg = asm('testphone', root, { title: "अलग-अलग मोटाई के फ़ोन", sub: "खाली फ़ोन से लेकर मोटे कवर वाले फ़ोन तक" });
    const ph = part(pg, box(1, M.PHONE.len * K, M.PHONE.wide * K, 0.05), { pal: 'ink', tone: 'mid', name: "फ़ोन" }); ph.userData.home = null; ph.rotation.z = PHONE_ROT;
    const bad = part(pg, box(1.01, M.PHONE.len * K * 1.005, M.PHONE.wide * K * 1.01, 0.05), { pal: 'red', tone: 'hi', name: "बहुत मोटा", mat: fader('red', 0) }); bad.userData.home = null; bad.rotation.z = PHONE_ROT;
    const dg = asm('gap', root, { title: "अंतर", sub: `आधार के अनुदिश ${M.GAP} mm: ${M.f(M.MAXT, 1)} mm मोटाई तक के फ़ोन बैठते हैं` });
    const dm = dim(dg, { pal: 'blue', name: "अंतर" }); dm.set(V(x0 + 74 * K, 8 * K, d / 2 + 0.2), V(x0 + 86 * K, 8 * K, d / 2 + 0.2), V(0, -1.2, 0));
    labels.push(mark(`${M.GAP} mm`, () => dm.mid.clone().add(V(0, -0.35, 0)), "vec blue"), mark(`${M.f(M.ARM.angle, 1)}°`, () => V(x0 + 64 * K, 1.0, d / 2), "vec blue"),
      live(() => ph.position.clone().add(V(1.6, 2.6, 0)), () => { const t = M.phoneT(M.U(now, 'spec')); return `${M.f(t, 1)} mm${t > M.MAXT ? ": नहीं समाएगा" : ''}`; }, "vec red"));
    ups.push(s => {
      const t = M.phoneT(M.U(s, 'spec')), over = Math.max(0, t - M.MAXT), p = phoneAt(t);
      // a phone too thick can't drop past the lip: it rides up the arm
      const up = over * 4 * K;
      for (const m of [ph, bad]) { m.scale.x = t * K; m.position.set(x0 + p.x + ux * up, p.y + uy * up, 0); }
      fade(bad, smooth(0, 0.6, over));
    });
  }

  // ---------- B2.1 the decision matrix as stacked bars: each criterion's weighted score added in turn ----------
  {
    const B = graphBoard(root, { at: [ST.matrix - 6 - 0.5 * 3.4, -3.4, 0], x: [0.5, 3.5], y: [0, 40], unit: [3.4, 0.17], grid: [0, 5], ticks: [1, 10] });
    const PAL = ['blue', 'paper', 'dark', 'base'];
    const cg = M.CRIT.map(([c, w]) => asm(`crit_${c}`, root, { title: `${c[0].toUpperCase() + c.slice(1)} (भार ${w})`, sub: "5 में से अंक × भार" }));
    const segs = M.CONCEPTS.map((cn, j) => M.CRIT.map((c, i) => { const m = part(cg[i], box(1, 1, 0.5, 0.02), { pal: PAL[i], tone: 'mid', name: `${cn[0]}: ${c[0]}` }); m.userData.home = null; return m; }));
    const wg = asm('winner', root, { title: "चुनी गई अवधारणा", sub: `${M.CONCEPTS[M.BEST][0]}: ${M.CONCEPTS[M.BEST][1]}, ${M.MAXTOTAL} में से ${M.TOTALS[M.BEST]}` });
    const star = dot(wg, { r: 0.3, pal: 'red', name: "सबसे अधिक कुल" }); star.userData.home = null;
    labels.push(...B.tickLabels({ xName: '', yName: "भारित कुल", xTicks: false }), ...M.CONCEPTS.map(([n, d], j) => mark(`<b>${n}</b>`, () => B.P(j + 1, 0).add(V(0, -0.6, 0)))),
      ...M.CONCEPTS.map((c, j) => live(() => (M.U(now, 'matrix') > 0.8 ? B.P(j + 1, M.TOTALS[j]).add(V(0, 0.45, 0.3)) : null), () => `${M.TOTALS[j]}`, j === M.BEST ? "vec red" : 'vec')),
      ...M.CRIT.map(([c, w], i) => mark(`${c} ×${w}`, () => B.P(3.5, 36 - 4 * i).add(V(2.1, 0, 0)), 'tick')));
    M.CRIT.forEach((c, i) => { const m = part(cg[i], box(0.4, 0.4, 0.2, 0.02), { pal: PAL[i], tone: 'mid', name: c[0] }); m.position.copy(B.P(3.5, 36 - 4 * i).add(V(2.6, 0, 0))); });
    ups.push(s => {
      const u = M.U(s, 'matrix'), o = 1 - smooth(0.95, 1, u);
      M.CONCEPTS.forEach(([, , sc], j) => {
        let base = 0;
        sc.forEach((v, i) => { const g = smooth(0.04 + 0.18 * i, 0.18 + 0.18 * i, u) * o, h = v * M.CRIT[i][1] * g, m = segs[j][i]; m.visible = h > 0.05; m.scale.set(1.6, Math.max(h, 0.01) * B.uy, 1); m.position.copy(B.P(j + 1, base + h / 2, 0.3)); base += h; });
      });
      star.visible = u > 0.8 && o > 0.5; star.position.copy(B.P(M.BEST + 1, M.TOTALS[M.BEST] + 5, 0.3));
    });
  }

  // ---------- B2.2 orthographic projection: front, top and end views squashed onto the three far planes ----------
  {
    const x0 = ST.ortho, d = M.WIDTH * K, P = 6.5;
    const sg = asm('solid', root, { title: "आधार", sub: "जिस वस्तु का चित्र बनाया जा रहा है" });
    const geo = sideGeo(d, 0); geo.translate(-CX, -CY, 0);
    part(sg, geo, { pal: 'paper', tone: 'mid', name: "स्टैंड", pos: [x0, 0, 0] });
    const pg = asm('planes', root, { title: "प्रक्षेपण के तल", sub: "वस्तु के चारों ओर काँच का एक डिब्बा" });
    part(pg, box(13, 11, 0.05, 0.01), { pal: 'board', tone: 'faint', name: "अगला तल", pos: [x0, 0, -P], mat: shadeMat('board', { opacity: 0.6 }) });
    part(pg, box(13, 0.05, 13, 0.01), { pal: 'board', tone: 'faint', name: "क्षैतिज तल", pos: [x0, -P + 1, 0], mat: shadeMat('board', { opacity: 0.6 }) });
    part(pg, box(0.05, 11, 13, 0.01), { pal: 'board', tone: 'faint', name: "सिरे का तल", pos: [x0 - P, 0, 0], mat: shadeMat('board', { opacity: 0.6 }) });
    const vg = asm('views', root, { title: "तीनों दृश्य", sub: "सामने, योजना और सिरे का दृश्य: हर एक चपटा चित्र" });
    const views = [["सम्मुख दृश्य", [0, 0, -1], 'z'], ["ऊपरी दृश्य (प्लान)", [0, -1, 0], 'y'], ["सिरे का दृश्य", [-1, 0, 0], 'x']].map(([n, dir, ax]) => {
      const m = part(vg, geo, { pal: 'red', tone: 'hi', name: n, mat: fader('red', 0.7) }); m.userData.home = null; return { m, dir, ax };
    });
    labels.push(mark("सम्मुख दृश्य", () => V(x0, 4.6, -P), "vec red"), mark('plan', () => V(x0 + 4.5, -P + 1.1, 3), "vec red"), mark("सिरे का दृश्य", () => V(x0 - P, 4.6, 0), "vec red"));
    ups.push(s => {
      const w = smooth(0.08, 0.5, M.U(s, 'ortho')) * (1 - smooth(0.88, 0.98, M.U(s, 'ortho')));
      for (const { m, dir, ax } of views) {
        const dist = ax === 'y' ? P - 1 : P;
        m.position.set(x0 + dir[0] * dist * w, dir[1] * dist * w, dir[2] * dist * w);
        m.scale.set(ax === 'x' ? 1 - 0.99 * w : 1, ax === 'y' ? 1 - 0.99 * w : 1, ax === 'z' ? 1 - 0.99 * w : 1);
        fade(m, w > 0.03 ? 0.2 + 0.6 * w : 0);
      }
    });
  }

  // ---------- B2.2 an exploded view of the flat-pack stand ----------
  {
    const x0 = ST.explode - CX, d = M.WIDTH * K, t = M.LASER.sheet * K * 3;
    const sides = [-1, 1].map(sd => { const g = asm(sd < 0 ? 'sideL' : 'sideR', root, { title: `बगल की प्लेट (${sd < 0 ? 'left' : 'right'})`, sub: `${M.LASER.sheet} mm ऐक्रिलिक, लेज़र से कटी` }); const m = part(g, sideGeo(t), { pal: sd < 0 ? 'red' : 'paper', tone: 'mid', name: "किनारे की प्लेट" }); m.userData.home = null; return { m, sd }; });
    const bg = asm('bars', root, { title: "तीन आड़ी पट्टियाँ", sub: "एल्युमीनियम की नली, बगलों के छेदों में धकेली गई" });
    const BARS = [[90, 14], [6, 4], [30, 82]].map(([x, y]) => { const m = part(bg, cyl(0.16, d, 20), { pal: 'blue', tone: 'mid', name: "आड़ी पट्टी", rot: [Math.PI / 2, 0, 0] }); m.userData.home = null; return { m, x: x * K, y: y * K }; });
    const fg = asm('feet', root, { title: "चार रबड़ के पाए", sub: "इसे मेज़ पर फिसलने से रोकते हैं" });
    const feet = [8, 86].flatMap(x => [-1, 1].map(sd => { const m = part(fg, cyl(0.25, 0.18, 20), { pal: 'ink', tone: 'mid', name: "पाया" }); m.userData.home = null; return { m, x: x * K, sd }; }));
    const cg = asm('centre', root, { title: "केंद्र रेखाएँ", sub: "दिखाती हैं कि पुर्ज़े वापस कैसे जुड़ते हैं" });
    for (const b of BARS) setRod(rod(cg, { r: 0.015, pal: 'ink', tone: 'faint', name: "केंद्र रेखा" }), V(x0 + b.x, b.y, -d / 2 - 4), V(x0 + b.x, b.y, d / 2 + 4));
    ups.push(s => {
      const e = M.sweep(M.U(s, 'explode'), 0, 1), dz = 3 * e;
      for (const { m, sd } of sides) m.position.set(x0, 0, sd * (d / 2 + dz));
      for (const b of BARS) b.m.position.set(x0 + b.x, b.y + 1.2 * e * (b.y > 3 ? 1 : 0), 0);
      for (const ft of feet) ft.m.position.set(x0 + ft.x, -0.09 - 1.4 * e, ft.sd * (d / 2 + dz));
    });
  }

  // ---------- B2.2 3D printing: the part built layer by layer, lying on its side, the nozzle tracing each outline ----------
  {
    const x0 = ST.print - CX, z0 = CY, n = M.SHOWN, lh = M.WIDTH * K / n;
    const bg = asm('printer', root, { title: "प्रिंटर", sub: "एक गरम बिस्तर और एक चलती नोज़ल (FDM)" });
    slab(bg, 10, 0.25, 9, [ST.print, -0.125, 0], { pal: 'dark', tone: 'mid', name: "बिल्ड प्लेट" });
    const pg = asm('part', root, { title: "पुर्ज़ा", sub: `${M.PRINT.layer} mm की ${M.PRINT.layers} परतें (${n} खिंची)` });
    const lay = Array.from({ length: n }, (_, i) => { const g = cut(prof(), lh * 0.96, 0).rotateX(-Math.PI / 2).translate(0, lh * 0.48, 0); const m = part(pg, g, { pal: 'paper', tone: 'mid', name: `परत ${i + 1}`, pos: [x0, i * lh, z0] }); m.userData.home = null; return m; });
    const ng = asm('nozzle', root, { title: "नोज़ल", sub: `${M.PRINT.flow} mm³/s पर पिघला PLA` });
    const head = new THREE.Group(); ng.add(head);
    part(head, new THREE.ConeGeometry(0.22, 0.5, 20).rotateX(Math.PI), { pal: 'red', tone: 'hi', name: "नोज़ल", pos: [0, 0.25, 0] });
    part(head, box(1.2, 0.9, 1.2, 0.05), { pal: 'dark', tone: 'mid', name: "प्रिंट हेड", pos: [0, 0.95, 0] });
    const gantry = part(ng, box(12, 0.2, 0.3, 0.03), { pal: 'dark', tone: 'lo', name: "गैन्ट्री" }); gantry.userData.home = null;
    ups.push(s => {
      const u = M.U(s, 'print'), g = n * smooth(0.03, 0.85, u), done = Math.floor(g), o = 1 - smooth(0.93, 1, u);
      lay.forEach((m, i) => { m.visible = i < done && o > 0.02; });
      const top = Math.min(done, n) * lh, [px, py] = M.pathAt(M.PERIM * (g % 1));
      head.position.set(x0 + px * K, top + 0.02, z0 - py * K); head.visible = done < n;
      gantry.position.set(ST.print, top + 1.2, z0 - py * K); gantry.visible = head.visible;
    });
  }

  // ---------- B2.2 laser cutting: the head traces the outline; the cut part lifts out of the sheet ----------
  {
    const x0 = ST.laser - CX, z0 = CY;
    const sg = asm('sheet', root, { title: "चादर", sub: `${M.LASER.sheet} mm ऐक्रिलिक` });
    slab(sg, 9, 0.18, 8, [ST.laser, -0.09, 0], { pal: 'base', tone: 'mid', name: "ऐक्रेलिक की चादर" });
    const cg = asm('cut', root, { title: "कट", sub: `${M.LASER.speed} mm/s पर ${M.f(M.PERIM, 0)} mm रूपरेखा; कर्फ़ ${M.LASER.kerf} mm` });
    const segs = M.SIDE.map(() => { const m = rod(cg, { r: 0.035, pal: 'red', name: "कटाई की रेखा" }); return m; });
    const pc = part(cg, cut(prof(), 0.18, 0).rotateX(-Math.PI / 2), { pal: 'paper', tone: 'mid', name: "कटा हुआ पुर्ज़ा" }); pc.userData.home = null;
    const lg = asm('laser', root, { title: "लेज़र हेड", sub: "फ़ोकस की गई किरण एक पतली रेखा पिघलाती और वाष्पित करती है" });
    const head = part(lg, box(0.8, 1.2, 0.8, 0.05), { pal: 'dark', tone: 'mid', name: "लेज़र हेड" }); head.userData.home = null;
    const beam = rod(lg, { r: 0.04, pal: 'red', name: "बीम" });
    const W = (x, y) => V(x0 + x * K, 0.02, z0 - y * K);
    ups.push(s => {
      const u = M.U(s, 'laser'), dd = M.PERIM * smooth(0.04, 0.7, u), lift = Math.sin(Math.PI * smooth(0.72, 0.98, u)) * 0.9, o = 1 - smooth(0.9, 1, u);
      M.SIDE.forEach((a, i) => { const b = M.SIDE[(i + 1) % M.SIDE.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = Math.min(Math.max((dd - M.CUM[i]) / L, 0), 1);
        segs[i].visible = t > 0 && o > 0.3; if (t > 0) setRod(segs[i], W(a[0], a[1]), W(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)); });
      const [px, py] = M.pathAt(dd), p = W(px, py), on = u > 0.04 && u < 0.7;
      head.position.set(p.x, 2.2, p.z); setRod(beam, p, V(p.x, 1.6, p.z)); beam.visible = on;
      pc.position.set(x0, lift, z0); pc.visible = u > 0.7 && o > 0.05;
    });
  }

  // ---------- B2.2 user testing: six users set the stand up; their times rise as bars, one gives up ----------
  {
    const x0 = ST.testing - 7.5, gap = 3, k = 0.06;
    const ug = asm('users', root, { title: "छह परीक्षण उपयोगकर्ता", sub: "हर कोई मोटे कवर वाले फ़ोन के साथ स्टैंड लगाता है" });
    slab(ug, 20, 0.1, 4, [ST.testing, -0.05, 0], { pal: 'base', tone: 'lo', name: "फ़र्श" });
    const tg = asm('times', root, { title: "तैयार करने का समय", sub: `सफलता दर ${M.r0(M.SUCCESS)}%, सफल होने वालों का माध्य ${M.f(M.MEANT, 1)} s` });
    const bars = M.TRIAL.map(([nm, t], i) => {
      const H = (1640 + 60 * Math.sin(i * 2.1)) * 0.0028, w = person(ug, { name: nm }); w.set({ sh: 0.08 }, V(x0 + i * gap, HIP_STAND * H, 0), H);
      const m = part(tg, box(1.1, 1, 0.5, 0.03), { pal: t === null ? 'red' : 'blue', tone: 'mid', name: t === null ? `${nm}: हार मान ली` : `${nm}: ${t} s` }); m.userData.home = null;
      labels.push(mark(nm, () => V(x0 + i * gap, -0.5, 0.8), 'tick'), live(() => (M.U(now, 'testing') > 0.12 + 0.12 * i ? V(x0 + i * gap, 5.6 + (t ?? M.TIMEOUT) * k + 0.4, 0) : null), () => (t === null ? "हार मान ली" : `${t} s`), t === null ? "vec red" : "vec blue"));
      return { m, t: t ?? M.TIMEOUT, x: x0 + i * gap };
    });
    ups.push(s => {
      const u = M.U(s, 'testing'), o = 1 - smooth(0.94, 1, u);
      bars.forEach(({ m, t, x }, i) => { const h = t * k * smooth(0.04 + 0.12 * i, 0.12 + 0.12 * i, u) * o; m.visible = h > 0.02; m.scale.y = Math.max(h, 0.01); m.position.set(x, 5.4 + h / 2, 0); });
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
