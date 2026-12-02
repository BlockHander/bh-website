// The figure: one scene per idea, spread along +x. Red is heat and the hot side; blue the cold side and work; the
// T–s boards draw temperature in kelvins from zero, so an area under a reversible path is the heat it carries.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, region } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat, swarm, atomGeo, glassMat, cylinder, energyBars, stream, polyTube, dashes, tsDome, mark, live, V, COLOR } from '../thermo.js';
import { SAT_S, CRIT } from '../props.js';
import * as M from './model.js';

export const ST = { transfer: 0, boil: 30, ts: 60, gas: 88, isen: 118, eff: 148 };
const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const g3 = [0, 0, 0];
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 6.0 / 6.2 heat through a wall, from a hot block to a cold one; the entropy books ----------
  {
    const X = ST.transfer, y0 = 0;
    const hg = asm('hotb', root, { title: `${M.XFER.TH} K पर एक गुटका`, sub: "उस ताप पर बने रहने जितना बड़ा" });
    part(hg, box(2.4, 2.4, 1.8, 0.08), { pal: 'red', tone: 'mid', name: "गर्म गुटका", pos: [X - 6.2, y0, 0] });
    const cg = asm('coldb', root, { title: `${M.XFER.TL} K पर एक गुटका`, sub: "उस ताप पर बने रहने जितना बड़ा" });
    part(cg, box(2.4, 2.4, 1.8, 0.08), { pal: 'blue', tone: 'mid', name: "ठंडा गुटका", pos: [X - 0.6, y0, 0] });
    const wg = asm('wall', root, { title: "एक चालक छड़", sub: "अपरिवर्तनीयता यहीं रहती है: परिमित ΔT के पार ऊष्मा" });
    part(wg, box(3.2, 0.7, 0.7, 0.04), { pal: 'paper', tone: 'mid', name: "चालक छड़", pos: [X - 3.4, y0, 0] });
    const qg = asm('heat', root, { title: `${M.XFER.Q} kJ ऊष्मा`, sub: "गर्म से ठंडे की ओर, अपने आप" });
    const n = 10, sq = stream(qg, [V(X - 5.0, y0, 0.5), V(X - 1.8, y0, 0.5)], n, { pal: 'red', name: "ऊष्मा", r: 0.1 });
    const bx = [X + 2.8, X + 4.0], K = 0.75;
    const sb = asm('sbars', root, { title: "हर गुटके की एन्ट्रॉपी में परिवर्तन", sub: "ΔS = Q/T: गर्म गुटका उससे कम खोता है जितना ठंडा पाता है" });
    const setS = energyBars(sb, bx, y0 - 0.6, { k: K, pals: ['red', 'blue'], names: ["गर्म गुटके का ΔS", "ठंडे गुटके का ΔS"] });
    const gg = asm('sgen', root, { title: "उत्पन्न एन्ट्रॉपी", sub: "योग: धनात्मक, इसलिए प्रक्रिया हो सकती है, और केवल इसी तरह" });
    const setG = energyBars(gg, [X + 5.6], y0 - 0.6, { k: K, pals: ['dark'], names: ["उत्पन्न एन्ट्रॉपी"] });
    labels.push(mark(`${M.XFER.TH} K`, () => V(X - 6.2, y0 + 1.6, 0), "vec red"), mark(`${M.XFER.TL} K`, () => V(X - 0.6, y0 + 1.6, 0), "vec blue"),
      live(() => V(X - 3.4, y0 + 0.9, 0), () => `<i>Q</i> = ${(M.XFER.Q * M.xferF(cur)).toFixed(0)} kJ`, "vec red"),
      mark("Δ<i>S</i><sub>hot</sub>", () => V(bx[0], y0 - 0.6 + 0.4, 0.6), 'tick'), mark("Δ<i>S</i><sub>cold</sub>", () => V(bx[1], y0 - 0.6 - 0.4, 0.6), 'tick'), mark("<i>S</i><sub>gen</sub>", () => V(X + 5.6, y0 - 0.6 - 0.4, 0.6), 'tick'),
      mark(`${f(M.DS_H, 2)}`, () => V(bx[0], y0 - 0.6 + M.DS_H * K - 0.35, 0.6), 'tick'), mark(`+${f(M.DS_L, 2)}`, () => V(bx[1], y0 - 0.6 + M.DS_L * K + 0.35, 0.6), 'tick'), mark(`+${f(M.S_GEN, 2)} kJ/K`, () => V(X + 5.9, y0 - 0.6 + M.S_GEN * K + 0.35, 0.6), 'tick'));
    ups.push(s => {
      const F = M.xferF(s.c), on = F > 0.002 && F < 0.998 ? 1 : 0;
      sq.set(i => [(i / n + 3 * s.c / M.XFER.run) % 1, on]);
      setS([M.DS_H * F, M.DS_L * F]); setG([M.S_GEN * F]);
    });
  }

  // ---------- 6.1 boiling water at 1 atm, and the same process on a T–s diagram ----------
  {
    const X = ST.boil, bx = X - 7.2, y0 = -2.4, R = 1.15, H = 2.8, yK = T => T + M.K0;
    const kg = asm('beaker', root, { title: "1 atm पर एक खुला बर्तन", sub: "पानी एक ही ताप पर उबलता है, 99.97 °C" });
    part(kg, cyl(R, H, 40), { tone: 'lo', name: "बर्तन", mat: glassMat(0.16), pos: [bx, y0 + H / 2, 0] });
    part(kg, box(2 * R + 0.8, 0.3, 2 * R + 0.4, 0.04), { pal: 'dark', tone: 'mid', name: "बर्नर", pos: [bx, y0 - 0.2, 0] });
    const wg = asm('water', root, { title: `${M.BOIL.m} kg पानी`, sub: "द्रव वाष्प में बदलता हुआ; उसकी एन्ट्रॉपी बढ़ती है" });
    const liq = part(wg, cyl(R - 0.06, 1, 40).translate(0, 0.5, 0), { pal: 'blue', tone: 'mid', name: "द्रव जल", mat: shadeMat('blue', { opacity: 0.55 }), pos: [bx, y0 + 0.02, 0] }); liq.userData.home = null;
    const nb = 30, bub = swarm(wg, new THREE.SphereGeometry(0.07, 10, 8), nb, { pal: 'paper', name: "वाष्प", o: [bx, y0 + 2.5, 0], r: 3 });
    const fg = asm('flame', root, { title: "ऊष्मा अंदर", sub: `q = h_fg = ${M.B1.hfg} kJ/kg, सब ${f(M.BOIL_TK, 2)} K पर` });
    const qa = arrow(fg, 'red', { r: 0.07, head: 0.3, headR: 0.16, name: "ऊष्मा अंदर" });
    setArrow(qa, V(bx, y0 - 1.6, 0), V(0, 1.15, 0));
    const B = graphBoard(root, { at: [X - 3.6, -2.6, 0], x: [0, 10], y: [0, 700], unit: [0.72, 0.0063], grid: [1, 50], ticks: [2, 100] });
    const dg = asm('dome', root, { title: "जल का T–s आरेख", sub: "संतृप्ति गुंबद, T केल्विन में" });
    tsDome(B, dg, SAT_S, CRIT, { dot, putAt, yOf: yK });
    const lg = asm('boilLine', root, { title: "1 atm पर उबलना", sub: `${f(M.BOIL_TK, 2)} K पर s, ${M.B1.sf} से ${M.B1.sg} kJ/(kg·K) तक` });
    polyTube(lg, [B.P(M.B1.sf, M.BOIL_TK, 0.04), B.P(M.B1.sg, M.BOIL_TK, 0.04)], { r: 0.035, pal: 'red', name: "1 atm पर उबलना" });
    const ag = asm('boilArea', root, { title: "पथ के नीचे का क्षेत्रफल", sub: "T Δs: जोड़ी गई ऊष्मा, उत्क्रमणीय प्रक्रिया के लिए" });
    const area = region(B, ag, { pal: 'red', opacity: 0.22, name: "जोड़ी गई ऊष्मा = क्षेत्रफल" });
    const ng = asm('boilNow', root, { title: "अभी की अवस्था", sub: "शुष्कता x वाला द्रव–वाष्प मिश्रण" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "अभी की अवस्था" });
    labels.push(...B.tickLabels({ xName: "<i>s</i> (kJ/kg·K)", yName: "<i>T</i> (K)", skipY: [700] }),
      mark("1 atm", () => B.P(M.B1.sg, M.BOIL_TK).add(V(0.5, 0.25, 0)), 'tick'),
      live(() => B.P((M.B1.sf + M.B1.sg) / 2, M.BOIL_TK / 2), () => { const x = M.boilX(cur); return `<i>q</i> = <i>T</i>Δ<i>s</i> = ${(M.B1.hfg * x).toFixed(0)} kJ/kg`; }, "vec red"),
      live(() => V(bx, y0 + H + 0.5, 0), () => `<i>x</i> = ${M.boilX(cur).toFixed(2)}`));
    ups.push(s => {
      const x = M.boilX(s.c), sNow = M.B1.sf + x * (M.B1.sg - M.B1.sf), u = M.frac(s.c / M.BOIL.run);
      liq.scale.y = Math.max(2.0 * (1 - x), 0.02);
      putAt(B, sd, sNow, M.BOIL_TK, 0.1);
      area.set(() => 0, () => M.BOIL_TK, M.B1.sf, Math.max(sNow, M.B1.sf + 1e-3));
      const top = y0 + 0.02 + liq.scale.y, live1 = x > 0.01 && x < 0.99 ? 1 : 0;
      bub.begin(); for (let i = 0; i < nb; i++) { const p = M.frac(i / nb + 2 * s.c / M.BOIL.run), a = i * 2.39; bub.put(bx + 0.8 * Math.cos(a) * (0.3 + 0.7 * M.frac(i * 0.37)), y0 + 0.1 + p * (H + 1.2), 0.8 * Math.sin(a) * 0.6, live1 * (p * (H + 1.2) > top - y0 - 0.1 ? 1 : 0.7)); } bub.end();
      qa.visible = u > 0.06 && u < 0.86;
    });
  }

  // ---------- 6.3 the Carnot cycle on a T–s diagram: a rectangle ----------
  {
    const X = ST.ts;
    const B = graphBoard(root, { at: [X - 3.8, -2.6, 0], x: [0, 0.3], y: [0, 700], unit: [24, 0.0063], grid: [0.05, 50], ticks: [0.1, 100] });
    const lg = asm('qlArea', root, { title: "त्यागी गई ऊष्मा, q_L", sub: `T_L Δs = ${f(M.CT_QL, 2)} kJ/kg: निचली भुजा के नीचे का क्षेत्रफल` });
    region(B, lg, { pal: 'blue', opacity: 0.22, name: "त्यागी गई ऊष्मा" }).set(() => 0, () => M.CT.TL, 0, M.CT_DS);
    const wg = asm('wArea', root, { title: "शुद्ध कार्य, w_net", sub: `q_H − q_L = ${f(M.CT_W, 2)} kJ/kg: आयत के भीतर का क्षेत्रफल` });
    region(B, wg, { pal: 'red', opacity: 0.3, name: "शुद्ध कार्य" }).set(() => M.CT.TL, () => M.CT.TH, 0, M.CT_DS);
    const cg = asm('rect', root, { title: "T–s पर कार्नो चक्र", sub: "समतापी रेखाएँ क्षैतिज हैं, उत्क्रमणीय रुद्धोष्म रेखाएँ ऊर्ध्वाधर" });
    const P = M.CT_PTS.map(([s, T]) => B.P(s, T, 0.04));
    [['red', "समतापी प्रसार, ऊष्मा भीतर"], ['dark', "समएन्ट्रॉपिक प्रसार"], ['blue', "समतापी संपीडन, ऊष्मा बाहर"], ['dark', "समएन्ट्रॉपिक संपीडन"]]
      .forEach(([pal, name], i) => polyTube(cg, [P[i], P[(i + 1) % 4]], { r: 0.035, pal, name }));
    P.forEach((p, i) => labels.push(mark(`${i + 1}`, () => p.clone().add(V(i === 1 || i === 2 ? 0.25 : -0.25, i < 2 ? 0.3 : -0.3, 0)), 'board')));
    const ng = asm('ctNow', root, { title: "अभी की अवस्था", sub: "एक चक्कर: ऊपर ऊष्मा भीतर, नीचे ऊष्मा बाहर" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "अभी की अवस्था" });
    labels.push(...B.tickLabels({ xName: "<i>s</i> − <i>s</i><sub>1</sub> (kJ/kg·K)", yName: "<i>T</i> (K)", skipY: [700, 600, 400] }),
      mark(`<i>T</i><sub>H</sub> = ${M.CT.TH} K`, () => B.P(M.CT_DS, M.CT.TH).add(V(1.3, 0, 0)), "vec red"), mark(`<i>T</i><sub>L</sub> = ${M.CT.TL} K`, () => B.P(M.CT_DS, M.CT.TL).add(V(1.3, 0, 0)), "vec blue"),
      mark(`<i>w</i><sub>net</sub>`, () => B.P(M.CT_DS / 2, (M.CT.TH + M.CT.TL) / 2), "vec red"), mark(`<i>q</i><sub>L</sub>`, () => B.P(M.CT_DS / 2, M.CT.TL / 2), "vec blue"),
      mark(`Δ<i>s</i> = ${f(M.CT_DS, 4)}`, () => B.P(M.CT_DS / 2, 0).add(V(0, 0.45, 0)), 'tick'));
    ups.push(s => { const [ss, T] = M.ctAt(s.c); putAt(B, sd, ss, T, 0.1); });
  }

  // ---------- 6.4 entropy change of an ideal gas: two paths between the same states ----------
  {
    const X = ST.gas, cx = X - 7.6, y0 = -2.4, W = 2.2, D = 1.8, hk = 2.4;
    const cg = asm('agas', root, { title: "1 kg वायु", sub: `${M.GS.T1} K, ${M.GS.P1} kPa → ${M.GS.T2} K, ${M.GS.P2} kPa` });
    const pg = asm('apiston', root, { title: "एक पिस्टन", sub: "स्थिर दाब पर तापन, फिर स्थिर ताप पर संपीडन" });
    const c0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 4.0, weight: false });
    const GAS = M.makeGas(24), sw = swarm(cg, atomGeo, GAS.length, { name: "वायु", o: [cx, y0 + 1.5, 0], r: 2.5 });
    const B = graphBoard(root, { at: [X - 2.6, -2.6 - 200 * 0.011, 0], x: [-0.1, 0.6], y: [200, 600], unit: [10, 0.011], grid: [0.05, 25], ticks: [0.1, 100] });
    const ig = asm('isobars', root, { title: "वायु की दो समदाब रेखाएँ", sub: "अधिक दाब बाईं ओर है: समान T पर कम एन्ट्रॉपी" });
    curve(B, ig, s => M.isobarT(s, M.GS.P1), -0.1, 0.6, { r: 0.022, pal: 'ink', tone: 'mid', name: `${M.GS.P1} kPa समदाब रेखा` });
    curve(B, ig, s => M.isobarT(s, M.GS.P2), -0.1, 0.6, { r: 0.022, pal: 'ink', tone: 'mid', name: `${M.GS.P2} kPa समदाब रेखा` });
    const pathg = asm('gpath', root, { title: "अवस्थाओं के बीच एक पथ", sub: "कोई भी पथ समान Δs देता है: एन्ट्रॉपी एक गुण है" });
    polyTube(pathg, Array.from({ length: 41 }, (_, i) => { const T = M.GS.T1 + (M.GS.T2 - M.GS.T1) * i / 40; return B.P(M.sAir(T, M.GS.P1), T, 0.035); }), { r: 0.035, pal: 'red', name: "100 kPa पर तापन" });
    polyTube(pathg, [B.P(M.GS_A, M.GS.T2, 0.035), B.P(M.GS_DS, M.GS.T2, 0.035)], { r: 0.035, pal: 'blue', name: "500 K पर संपीडन" });
    const ng = asm('gnow', root, { title: "अभी की अवस्था", sub: "s = c_p ln(T/T₁) − R ln(P/P₁)" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "अभी की अवस्था" });
    putAt(B, dot(pathg, { r: 0.08, pal: 'ink', name: "अवस्था 1" }), 0, M.GS.T1, 0.06); putAt(B, dot(pathg, { r: 0.08, pal: 'ink', name: "अवस्था 2" }), M.GS_DS, M.GS.T2, 0.06);
    labels.push(...B.tickLabels({ xName: "<i>s</i> − <i>s</i><sub>1</sub> (kJ/kg·K)", yName: "<i>T</i> (K)", skipY: [600] }),
      mark(`${M.GS.P1} kPa`, () => B.P(0.45, M.isobarT(0.45, M.GS.P1)).add(V(0.6, -0.25, 0)), 'tick'), mark(`${M.GS.P2} kPa`, () => B.P(0.15, M.isobarT(0.15, M.GS.P2)).add(V(-0.75, 0.1, 0)), 'tick'),
      mark('1', () => B.P(0, M.GS.T1).add(V(-0.25, -0.3, 0)), 'board'), mark('2', () => B.P(M.GS_DS, M.GS.T2).add(V(-0.25, 0.3, 0)), 'board'),
      mark(`Δ<i>s</i> = ${f(M.GS_DS, 4)}`, () => B.P(M.GS_DS / 2, M.GS.T2).add(V(0, 0.5, 0)), "vec blue"),
      live(() => V(cx, y0 + 4.6, 0), () => { const st = M.gsAt(cur); return `${st.T.toFixed(0)} K · ${st.P.toFixed(0)} kPa`; }));
    ups.push(s => {
      const st = M.gsAt(s.c), h = M.AIR.R * st.T / st.P * hk;
      c0.set(h); putAt(B, sd, st.s, st.T, 0.1);
      sw.begin(); GAS.forEach(g => { M.gasAt(g, s.c / M.GS.run * 4 * Math.sqrt(st.T / 400), g3); sw.put(cx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + 0.15 + g3[1] * (h - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); sw.end();
    });
  }

  // ---------- 6.5 isentropic compression: an insulated cylinder, and T against P ----------
  {
    const X = ST.isen, cx = X - 7.2, y0 = -2.4, W = 2.2, D = 1.8, hk = 4.2;
    const cg = asm('igas', root, { title: "1 kg वायु", sub: "धीरे-धीरे संपीडित, बिना ऊष्मा भीतर या बाहर गए: s स्थिर रहता है" });
    const pg = asm('ipiston', root, { title: "एक घर्षणरहित पिस्टन", sub: "उत्क्रमणीय: न घर्षण, न अचानक धक्के" });
    const c0 = cylinder(cg, pg, { x: cx, y0, W, D, HC: 4.0, weight: false });
    const wrap = asm('insul', root, { title: "रोधन", sub: "रुद्धोष्म: Q = 0" });
    for (const sx of [-1, 1]) part(wrap, box(0.25, 4.0, D + 0.3, 0.03), { pal: 'base', tone: 'mid', name: "रोधन", pos: [cx + sx * (W / 2 + 0.16), y0 + 2.0, 0] });
    const sw = swarm(cg, atomGeo, M.IS_GAS.length, { name: "वायु", o: [cx, y0 + 1.5, 0], r: 2.5 });
    const B = graphBoard(root, { at: [X - 3.2, -2.6 - 200 * 0.011, 0], x: [0, 900], y: [200, 600], unit: [0.0078, 0.011], grid: [100, 25], ticks: [200, 100] });
    const eg = asm('isentrope', root, { title: "समएन्ट्रॉपी रेखा", sub: "T₂/T₁ = (P₂/P₁)^((k−1)/k)" });
    curve(B, eg, P => M.isT(P), M.IS.P1, M.IS.P2, { r: 0.035, pal: 'red', name: "समएन्ट्रॉपिक संपीडन" });
    const tg = asm('isotherm', root, { title: "तुलना के लिए: समतापी", sub: "ठंडा करते हुए संपीडित, T 300 K पर बना रहता है" });
    curve(B, tg, () => M.IS.T1, M.IS.P1, M.IS.P2, { r: 0.022, pal: 'blue', tone: 'mid', name: "समतापी संपीडन" });
    const ng = asm('inow', root, { title: "अभी की अवस्था", sub: "दाब और ताप साथ-साथ बढ़ते हैं" });
    const sd = dot(ng, { r: 0.12, pal: 'red', name: "अभी की अवस्था" });
    labels.push(...B.tickLabels({ xName: "<i>P</i> (kPa)", yName: "<i>T</i> (K)", skipY: [600] }),
      mark(`${f(M.IS_T2, 1)} K`, () => B.P(M.IS.P2, M.IS_T2).add(V(0.6, 0.15, 0)), 'tick'), mark(`${M.IS.T1} K`, () => B.P(M.IS.P2, M.IS.T1).add(V(0.5, 0.15, 0)), 'tick'),
      mark("<i>s</i> = const", () => B.P(450, M.isT(450)).add(V(-0.6, 0.45, 0)), "vec red"),
      live(() => V(cx, y0 + 4.6, 0), () => { const P = M.isP(cur); return `${M.isT(P).toFixed(0)} K · ${P.toFixed(0)} kPa`; }));
    ups.push(s => {
      const P = M.isP(s.c), T = M.isT(P), h = M.isV(P) * hk;
      c0.set(h); putAt(B, sd, P, T, 0.1);
      sw.begin(); M.IS_GAS.forEach(g => { M.gasAt(g, s.c / M.IS.run * 4 * Math.sqrt(T / 400), g3); sw.put(cx - W / 2 + 0.15 + g3[0] * (W - 0.3), y0 + 0.15 + g3[1] * (h - 0.3), -D / 2 + 0.15 + g3[2] * (D - 0.3)); }); sw.end();
    });
  }

  // ---------- 6.6 isentropic efficiency: the ideal and the actual compressor on T–s, and their work ----------
  {
    const X = ST.eff;
    const B = graphBoard(root, { at: [X - 1.6, -2.6 - 200 * 0.0098, 0], x: [-0.05, 0.15], y: [200, 650], unit: [35, 0.0098], grid: [0.025, 25], ticks: [0.05, 100] });
    const ig = asm('eIsobars', root, { title: "प्रवेश और निकास दाब", sub: `${M.IS.P1} kPa और ${M.IS.P2} kPa` });
    for (const P of [M.IS.P1, M.IS.P2]) curve(B, ig, s => M.isobarT(s, P), -0.05, 0.15, { r: 0.022, pal: 'ink', tone: 'mid', name: `${P} kPa समदाब रेखा` });
    const sg = asm('ideal', root, { title: "आदर्श संपीडक", sub: `समएन्ट्रॉपिक: सीधा ${f(M.IS_T2, 1)} K तक ऊपर` });
    polyTube(sg, [B.P(0, M.IS.T1, 0.04), B.P(0, M.IS_T2, 0.04)], { r: 0.035, pal: 'blue', name: "समएन्ट्रॉपिक संपीडन" });
    const ag = asm('actual', root, { title: "वास्तविक संपीडक", sub: `घर्षण और मिश्रण: वह ${f(M.EFF_T2, 1)} K पर निकलता है, अधिक एन्ट्रॉपी के साथ` });
    dashes(ag, B.P(0, M.IS.T1, 0.04), B.P(M.EFF_S2, M.EFF_T2, 0.04), 18, COLOR.ink);
    putAt(B, dot(ag, { r: 0.09, pal: 'red', name: "वास्तविक निकास, 2a" }), M.EFF_S2, M.EFF_T2, 0.06);
    putAt(B, dot(sg, { r: 0.09, pal: 'blue', name: "आदर्श निकास, 2s" }), 0, M.IS_T2, 0.06);
    putAt(B, dot(ig, { r: 0.09, pal: 'ink', name: "प्रवेश, 1" }), 0, M.IS.T1, 0.06);
    const bx = [X + 6.2, X + 7.4], K = 0.0115;
    const wb = asm('wbars', root, { title: "प्रति किलोग्राम कार्य भीतर", sub: `η_C = w_s/w_a = ${M.EFF.eta}` });
    const setW = energyBars(wb, bx, -2.6, { k: K, pals: ['blue', 'red'], names: ["समएन्ट्रॉपिक कार्य, w_s", "वास्तविक कार्य, w_a"] });
    labels.push(...B.tickLabels({ xName: "<i>s</i> − <i>s</i><sub>1</sub> (kJ/kg·K)", yName: "<i>T</i> (K)", skipY: [600] }),
      mark('1', () => B.P(0, M.IS.T1).add(V(-0.3, -0.25, 0)), 'board'), mark('2s', () => B.P(0, M.IS_T2).add(V(-0.35, 0.25, 0)), 'board'), mark('2a', () => B.P(M.EFF_S2, M.EFF_T2).add(V(0.35, 0.25, 0)), 'board'),
      mark(`${M.IS.P2} kPa`, () => B.P(0.13, M.isobarT(0.13, M.IS.P2)).add(V(0.2, 0.3, 0)), 'tick'), mark(`${M.IS.P1} kPa`, () => B.P(0.13, M.isobarT(0.13, M.IS.P1)).add(V(0.2, 0.3, 0)), 'tick'),
      mark("<i>w</i><sub>s</sub>", () => V(bx[0], -3.0, 0.6), "vec blue"), mark("<i>w</i><sub>a</sub>", () => V(bx[1], -3.0, 0.6), "vec red"),
      mark(`${f(M.IS_W, 1)}`, () => V(bx[0], -2.6 + M.IS_W * K + 0.35, 0.6), 'tick'), mark(`${f(M.EFF_WA, 1)} kJ/kg`, () => V(bx[1] + 0.3, -2.6 + M.EFF_WA * K + 0.35, 0.6), 'tick'));
    ups.push(s => { const u = M.effU(s.c), a = M.smooth(0.05, 0.4, u) * (1 - M.smooth(0.9, 0.98, u)), b = M.smooth(0.45, 0.8, u) * (1 - M.smooth(0.9, 0.98, u)); setW([M.IS_W * a, M.EFF_WA * b]); });
  }

  return { labels, update: s => { for (const fn of ups) fn(s); } };
}
