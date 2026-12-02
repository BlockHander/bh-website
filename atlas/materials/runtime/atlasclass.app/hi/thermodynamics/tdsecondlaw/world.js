// The figure: one scene per idea, spread along +x. Engines and refrigerators are drawn as energy-flow diagrams: a hot
// reservoir (a red block) above, a cold one (a blue block) below, the device between, and streams of beads whose
// counts stand for the amounts of energy. Colour code: red is heat (Q_H, Q_L, the hot reservoir); blue is work (W)
// and the cold reservoir; dark is a device the second law forbids.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, region } from '../kit.js';
import { part, box, cyl, zAxis, arrow, setArrow, shadeMat, swarm, atomGeo, glassMat, cylinder, energyBars, reservoir, stream, polyTube, mark, live, ends, V } from '../thermo.js';
import * as M from './model.js';

export const ST = { engine: 0, fridge: 32, irrev: 62, carnot: 88, limits: 118 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V(), g3 = [0, 0, 0];
  let cur = 0;
  ups.push(s => { cur = s.c; });
  // a device: a paper disc that turns (an engine, a compressor)
  const device = (g, x, y, name) => { const d = new THREE.Group(); d.position.set(x, y, 0); g.add(d); part(d, zAxis(cyl(0.9, 0.5, 40)), { pal: 'paper', tone: 'mid', name }); for (let i = 0; i < 3; i++) part(d, box(1.5, 0.12, 0.56, 0.02), { pal: 'base', tone: 'mid', name, rot: [0, 0, i * Math.PI / 3] }); d.children.forEach(m => { m.userData.home = null; }); return d; };
  // beads along a path, n of them, a whole number of passes per run
  const flowOn = (st, n, run, laps = 2) => c => st.set(i => [(i / n + laps * c / run) % 1, 1]);

  // ---------- 5.0 / 5.1 a heat engine between two reservoirs, and one the second law forbids ----------
  {
    const X = ST.engine, ex = X - 3.0;
    const hg = asm('hot', root, { title: "गर्म भंडार", sub: "T_H पर एक भट्ठी: बिना ठंडी हुए ऊष्मा देती है" });
    reservoir(hg, [ex, 3.4, 0], 'red', "गर्म भंडार");
    const cg = asm('cold', root, { title: "ठंडा भंडार", sub: "T_L पर एक नदी या हवा: बिना गर्म हुए ऊष्मा लेती है" });
    reservoir(cg, [ex, -3.4, 0], 'blue', "ठंडा भंडार");
    const eg = asm('engine', root, { title: "ऊष्मा इंजन", sub: "एक चक्र: ऊष्मा भीतर, कार्य बाहर, बाकी त्यागी गई" });
    const dev = device(eg, ex, 0, "ऊष्मा इंजन");
    const fg = asm('flows', root, { title: "ऊर्जा प्रवाह", sub: `${M.ENG.QH} MW भीतर, ${M.ENG.W} MW कार्य, ${M.ENG_QL} MW त्यागी गई` });
    const nW = Math.round(M.ENG_N * M.ENG_ETA), nL = M.ENG_N - nW;
    const sH = stream(fg, [V(ex, 2.7, 0.4), V(ex, 0.9, 0.4)], M.ENG_N, { pal: 'red', name: "Q_H, भीतर ऊष्मा", r: 0.11 });
    const sW = stream(fg, [V(ex + 0.9, 0, 0.4), V(ex + 4.2, 0, 0.4)], nW, { pal: 'blue', name: "W, बाहर कार्य", r: 0.11 });
    const sL = stream(fg, [V(ex, -0.9, 0.4), V(ex, -2.7, 0.4)], nL, { pal: 'red', name: "Q_L, त्यागी गई ऊष्मा", r: 0.11 });
    const run = M.ENG.run, fH = flowOn(sH, M.ENG_N, run, 1), fW = flowOn(sW, nW, run, 1), fL = flowOn(sL, nL, run, 1);
    // the engine the Kelvin–Planck statement forbids: heat in, all of it out as work
    const ix = X + 5.2, ig = asm('kp', root, { title: "असंभव: एक पूर्ण इंजन", sub: "केल्विन–प्लांक: कोई चक्र अपनी सारी ऊष्मा को कार्य में नहीं बदलता" });
    part(ig, box(3.0, 1.0, 1.6, 0.08), { pal: 'dark', tone: 'lo', name: "गर्म भंडार", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, 3.4, 0] });
    part(ig, zAxis(cyl(0.8, 0.45, 40)), { pal: 'dark', tone: 'lo', name: "असंभव इंजन", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, 0, 0] });
    setArrow(arrow(ig, 'dark', { r: 0.07, head: 0.3, headR: 0.16, name: "Q_H" }), V(ix, 2.8, 0), V(0, -1.8, 0));
    setArrow(arrow(ig, 'dark', { r: 0.07, head: 0.3, headR: 0.16, name: "W = Q_H" }), V(ix + 0.85, 0, 0), V(1.8, 0, 0));
    labels.push(mark(`<i>T</i><sub>H</sub>`, () => V(ex - 2.5, 3.4, 0), "vec red"), mark(`<i>T</i><sub>L</sub>`, () => V(ex - 2.5, -3.4, 0), "vec blue"),
      mark(`<i>Q</i><sub>H</sub> = ${M.ENG.QH} MW`, () => V(ex - 1.3, 1.8, 0), "vec red"), mark(`<i>W</i> = ${M.ENG.W} MW`, () => V(ex + 2.6, 0.55, 0), "vec blue"), mark(`<i>Q</i><sub>L</sub> = ${M.ENG_QL} MW`, () => V(ex - 1.3, -1.8, 0), "vec red"),
      mark("कोई ठंडा भंडार नहीं:<br>असंभव", () => V(ix, -1.4, 0)), mark(`η = ${f(100 * M.ENG_ETA)}%`, () => V(ex + 1.6, -1.0, 0), 'board'));
    ups.push(s => { dev.rotation.z = -2 * Math.PI * s.c / M.ENG.run; fH(s.c); fW(s.c); fL(s.c); });
  }

  // ---------- 5.2 a refrigerator: work moves heat uphill; and the device the Clausius statement forbids ----------
  {
    const X = ST.fridge, fx = X - 3.0;
    const hg = asm('kitchen', root, { title: "रसोई, T_H", sub: "जहाँ ऊष्मा छोड़ी जाती है" });
    reservoir(hg, [fx, 3.4, 0], 'red', "गर्म रसोई");
    const cg = asm('inside', root, { title: "फ़्रिज के भीतर, T_L", sub: "जहाँ से ऊष्मा ली जाती है" });
    reservoir(cg, [fx, -3.4, 0], 'blue', "ठंडा स्थान");
    const rg = asm('fridge', root, { title: "रेफ़्रिजरेटर", sub: "कार्य से चलने वाला एक चक्र" });
    const dev = device(rg, fx, 0, "रेफ़्रिजरेटर");
    const fg = asm('rflows', root, { title: "ऊर्जा प्रवाह", sub: `Q_L ${M.FR.QL} W + W ${M.FR.W} W = Q_H ${M.FR_QH} W` });
    const n = 21, nW = 6, nL = 15;
    const sL = stream(fg, [V(fx, -2.7, 0.4), V(fx, -0.9, 0.4)], nL, { pal: 'red', name: "Q_L, निकाली गई ऊष्मा", r: 0.11 });
    const sW = stream(fg, [V(fx - 4.2, 0, 0.4), V(fx - 0.9, 0, 0.4)], nW, { pal: 'blue', name: "W, भीतर कार्य", r: 0.11 });
    const sH = stream(fg, [V(fx, 0.9, 0.4), V(fx, 2.7, 0.4)], n, { pal: 'red', name: "Q_H, त्यागी गई ऊष्मा", r: 0.11 });
    const fL = flowOn(sL, nL, M.FR.run, 1), fW = flowOn(sW, nW, M.FR.run, 1), fH = flowOn(sH, n, M.FR.run, 1);
    const ix = X + 5.2, ig = asm('clausius', root, { title: "असंभव: मुफ़्त में ऊष्मा ऊपर चढ़ाना", sub: "क्लॉसियस: कोई चक्र बिना कार्य भीतर लगाए ऊष्मा को ठंडे से गर्म की ओर नहीं ले जाता" });
    part(ig, box(3.0, 1.0, 1.6, 0.08), { pal: 'dark', tone: 'lo', name: "गर्म", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, 3.4, 0] });
    part(ig, box(3.0, 1.0, 1.6, 0.08), { pal: 'dark', tone: 'lo', name: "ठंडा", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, -3.4, 0] });
    part(ig, zAxis(cyl(0.8, 0.45, 40)), { pal: 'dark', tone: 'lo', name: "असंभव रेफ़्रिजरेटर", mat: shadeMat('dark', { opacity: 0.35 }), pos: [ix, 0, 0] });
    setArrow(arrow(ig, 'dark', { r: 0.06, head: 0.3, headR: 0.16, name: 'Q' }), V(ix, -2.8, 0), V(0, 1.8, 0)); setArrow(arrow(ig, 'dark', { r: 0.06, head: 0.3, headR: 0.16, name: 'Q' }), V(ix, 0.85, 0), V(0, 1.8, 0));
    labels.push(mark(`<i>Q</i><sub>L</sub> = ${M.FR.QL} W`, () => V(fx - 1.3, -1.8, 0), "vec red"), mark(`<i>W</i> = ${M.FR.W} W`, () => V(fx - 2.6, 0.55, 0), "vec blue"), mark(`<i>Q</i><sub>H</sub> = ${M.FR_QH} W`, () => V(fx - 1.3, 1.8, 0), "vec red"),
      mark("कोई कार्य भीतर नहीं:<br>असंभव", () => V(ix + 1.6, 0, 0)), mark(`COP<sub>R</sub> = ${f(M.COP_R, 1)}`, () => V(fx + 1.8, -1.0, 0), 'board'));
    ups.push(s => { dev.rotation.z = 2 * Math.PI * s.c / M.FR.run; fL(s.c); fW(s.c); fH(s.c); });
  }

  // ---------- 5.3 an irreversible process: a block slides to a stop, warming the floor ----------
  {
    const X = ST.irrev, y0 = -1.2, x0 = X - 6.0, L = 8.0;
    const fl = asm('floor', root, { title: "एक खुरदरा फ़र्श", sub: "घर्षण गुटके की गति को आंतरिक ऊर्जा में बदल देता है" });
    part(fl, box(L + 3, 0.3, 2.0, 0.03), { pal: 'base', tone: 'mid', name: "फ़र्श", pos: [x0 + L / 2, y0 - 0.15, 0] });
    const warm = swarm(fl, new THREE.SphereGeometry(0.07, 10, 8), 40, { pal: 'red', name: "गर्म हुआ फ़र्श", o: [x0 + L / 2, y0, 0], r: 5 });
    const bg = asm('block', root, { title: `${M.SLIDE.m} kg का एक गुटका`, sub: `${M.SLIDE.V} m/s से फिसलता हुआ, फिर रुका` });
    const blk = part(bg, box(1.2, 1.0, 1.2, 0.05), { pal: 'paper', tone: 'mid', name: "गुटका" }); blk.userData.home = null;
    const va = arrow(bg, 'blue', { r: 0.045, head: 0.22, headR: 0.12, name: "वेग" });
    const gg = asm('never', root, { title: "उलटी प्रक्रिया", sub: "फ़र्श कभी ठंडा होकर गुटके को वापस नहीं धकेलता" });
    const ghost = part(gg, box(1.2, 1.0, 1.2, 0.05), { pal: 'dark', tone: 'lo', name: "उलटी (कभी नहीं होती)", mat: shadeMat('dark', { opacity: 0.25 }), pos: [x0 + L, y0 + 0.5, -1.6] });
    setArrow(arrow(gg, 'dark', { r: 0.035, head: 0.2, headR: 0.1, name: "उलटी (कभी नहीं होती)" }), V(x0 + L - 0.8, y0 + 0.5, -1.6), V(-2.4, 0, 0));
    const eb = asm('kebars', root, { title: "ऊर्जा कहाँ जाती है", sub: "गतिज ऊर्जा आंतरिक ऊर्जा में, पूरी की पूरी" });
    const bx = [X + 3.6, X + 4.8], K = 0.25, setB = energyBars(eb, bx, y0 + 0.3, { k: K, pals: ['blue', 'red'], names: ["गुटके की गतिज ऊर्जा", "गुटके और फ़र्श को मिली आंतरिक ऊर्जा"] });
    labels.push(mark('KE', () => V(bx[0], y0 - 0.1, 0.5), "vec blue"), mark("Δ<i>U</i>", () => V(bx[1], y0 - 0.1, 0.5), "vec red"), mark(`${f(M.SLIDE_KE, 0)} J`, () => V((bx[0] + bx[1]) / 2, y0 + 0.3 + M.SLIDE_KE * K + 0.4, 0.5), 'tick'),
      mark("अपने आप कभी नहीं", () => V(x0 + L - 2.0, y0 + 1.3, -1.6)));
    ups.push(s => {
      const u = M.slideU(s.c), a = ends(u, 0.05), x = x0 + L * M.slideX(u), t = Math.min(u / 0.6, 1);
      blk.position.set(x, y0 + 0.5, 0); blk.visible = a > 0.05;
      setArrow(va, tmp.set(x + 0.7, y0 + 0.5, 0), tmp2.set(1.6 * (1 - t), 0, 0), a);
      warm.begin(); for (let i = 0; i < 40; i++) { const xi = i / 40; if (xi < M.slideX(u)) warm.put(x0 + L * xi, y0 + 0.02, 0.6 * Math.sin(i * 2.4), a); } warm.end();
      setB([M.SLIDE_KE * (1 - t) ** 2 * a, M.SLIDE_KE * (1 - (1 - t) ** 2) * a]);
    });
    ghost.userData.home = null;
  }

  // ---------- 5.4 the Carnot cycle: a cylinder of air on a hot reservoir, insulation, a cold reservoir, insulation ----------
  {
    const X = ST.carnot, cx = X - 6.4, y0 = -2.0, W = 2.4, D = 1.8, hk = 7.0;
    const cg = asm('gas', root, { title: "1 kg वायु", sub: "कार्नो इंजन का कार्यकारी तरल" });
    const pg = asm('cpiston', root, { title: "एक घर्षणरहित पिस्टन", sub: "धीरे-धीरे चलाया गया: हर अवस्था एक साम्य अवस्था" });
    const c0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 4.4, weight: false });
    const sw = swarm(cg, atomGeo, M.CAR_GAS.length, { name: "वायु", o: [cx, y0 + 1.5, 0], r: 2.5 });
    const rg = asm('contact', root, { title: "बेलन किस पर खड़ा है", sub: "गर्म भंडार, रोधन, ठंडा भंडार, रोधन" });
    const under = [['red', "T_H पर गर्म भंडार"], ['base', "रोधन"], ['blue', "T_L पर ठंडा भंडार"], ['base', "रोधन"]].map(([pal, nm]) => { const m = part(rg, box(W + 0.6, 0.6, D + 0.4, 0.05), { pal, tone: 'mid', name: nm, mat: shadeMat(pal, { opacity: 0.999 }) }); m.userData.home = null; return m; });
    const B = graphBoard(root, { at: [X - 2.4, -2.6, 0], x: [0, 0.6], y: [0, 1800], unit: [11.5, 0.0027], grid: [0.05, 100], ticks: [0.2, 500] });
    const yg = asm('cycle', root, { title: "P–v आरेख पर कार्नो चक्र", sub: "दो रुद्धोष्म रेखाओं से जुड़ी दो समतापी रेखाएँ" });
    M.LEGS.forEach((L, i) => polyTube(yg, Array.from({ length: 61 }, (_, k) => { const st = M.carAt(i, k / 60); return B.P(st.v, st.P, 0.025); }), { r: 0.025, pal: i % 2 ? 'dark' : i ? 'blue' : 'red', tone: 'mid', name: L.name }));
    M.CSTATE.forEach((st, i) => { putAt(B, dot(yg, { r: 0.08, pal: 'ink', name: `अवस्था ${i + 1}` }), st.v, st.P, 0.05); labels.push(mark(`${i + 1}`, () => B.P(st.v, st.P).add(V(i < 2 ? 0.25 : -0.25, 0.3, 0)), 'board')); });
    const ng = asm('cnow', root, { title: "अभी की अवस्था", sub: "एक चक्कर: शुद्ध कार्य बाहर, घिरा क्षेत्रफल" });
    const sd = dot(ng, { r: 0.13, pal: 'red', name: "अभी की अवस्था" });
    const top = v => v < M.CAR.v2 ? M.Pof(M.CAR.TH, v) : M.CSTATE[1].P * (M.CAR.v2 / v) ** M.AIR.k;
    const bot = v => v < M.CV4 ? M.CSTATE[0].P * (M.CAR.v1 / v) ** M.AIR.k : M.Pof(M.CAR.TL, v);
    region(B, ng, { pal: 'blue', opacity: 0.18, name: "शुद्ध कार्य" }).set(bot, top, M.CAR.v1, M.CV3);
    labels.push(...B.tickLabels({ xName: "<i>v</i> (m³/kg)", yName: "<i>P</i> (kPa)", skipY: [1800] }),
      mark(`<i>T</i><sub>H</sub> = ${M.CAR.TH} K`, () => B.P(0.19, 1500), "vec red"), mark(`<i>T</i><sub>L</sub> = ${M.CAR.TL} K`, () => B.P(0.46, 450), "vec blue"),
      live(() => V(cx, y0 + 5.0, 0), () => { const st = M.carAt(M.legOf(cur), M.legU(cur)); return `${st.T.toFixed(0)} K`; }));
    ups.push(s => {
      const i = M.legOf(s.c), st = M.carAt(i, M.legU(s.c)), h = st.v * hk;
      c0.set(h);
      sw.begin(); M.CAR_GAS.forEach(g => { M.gasAt(g, s.c / M.CAR.run * 4 * Math.sqrt(st.T / 500), g3); sw.put(cx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + 0.15 + g3[1] * (h - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); sw.end();
      under.forEach((m, k) => { m.visible = k === i; m.position.set(cx, y0 - 0.45, 0); });
      putAt(B, sd, st.v, st.P, 0.1);
    });
  }

  // ---------- 5.5 the Carnot limits: the best efficiency against the furnace temperature ----------
  {
    const X = ST.limits;
    const B = graphBoard(root, { at: [X - 4.0, -2.6, 0], x: [0, 2000], y: [0, 1], unit: [0.0036, 4.4], grid: [100, 0.1], ticks: [500, 0.2] });
    const lg = asm('etaCurve', root, { title: "कार्नो दक्षता", sub: `1 − T_L/T_H, T_L = ${M.LIM.TL} K के साथ` });
    curve(B, lg, T => M.etaMax(T), M.LIM.TL, 2000, { r: 0.04, pal: 'red', name: "अधिकतम दक्षता" });
    const xg = asm('example', root, { title: `${M.EX_ENG.TH} K और ${M.EX_ENG.TL} K के बीच का इंजन`, sub: `अधिक से अधिक ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%` });
    putAt(B, dot(xg, { r: 0.09, pal: 'ink', name: "उदाहरण इंजन" }), M.EX_ENG.TH, M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 0.06);
    const cl = asm('claim', root, { title: "एक दावा किया गया इंजन", sub: `${M.CLAIM.TH} K और ${M.CLAIM.TL} K के बीच ${f(100 * M.CLAIM_ETA)}%: असंभव` });
    putAt(B, dot(cl, { r: 0.09, pal: 'dark', name: "दावा किया गया इंजन" }), M.CLAIM.TH, M.CLAIM_ETA, 0.06);
    const ng = asm('limNow', root, { title: "एक भट्ठी का ताप और उसकी सीमा", sub: "इन भंडारों के बीच कोई भी इंजन इससे बेहतर नहीं कर सकता" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "अभी सीमा" }), vr = rod(ng, { r: 0.014, pal: 'ink', tone: 'lo', name: "T_H" });
    labels.push(...B.tickLabels({ xName: "<i>T</i><sub>H</sub> (K)", yName: "η<sub>max</sub>", skipY: [1] }),
      mark(`${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`, () => B.P(M.EX_ENG.TH, M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL)).add(V(-0.45, 0.3, 0)), 'tick'),
      mark("दावा किया गया: वक्र के ऊपर", () => B.P(M.CLAIM.TH, M.CLAIM_ETA).add(V(0, 0.35, 0))),
      live(() => B.P(M.limT(cur), M.etaMax(M.limT(cur))).add(V(0.6, -0.35, 0)), () => `${M.limT(cur).toFixed(0)} K: ${(100 * M.etaMax(M.limT(cur))).toFixed(1)}%`, "vec red"));
    ups.push(s => { const T = M.limT(s.c); putAt(B, sd, T, M.etaMax(T), 0.1); setRod(vr, B.P(T, 0, 0.04), B.P(T, M.etaMax(T), 0.04)); });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
