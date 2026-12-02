// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Spacetime diagrams are graph paper (x across, ct up, light at 45°). Light is red; the moving frame (its tilted
// axes, the rocket, the traveling twin, the moving source) is blue; the rest frame and its worldlines are grey and ink.
import * as THREE from 'three';
import { graphBoard, curve, dot, putAt, rod, setRod, region } from '../kit.js';
import { part, box, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { V, bead, dashes, packet, ring, mark, live, ends, fx } from '../rel.js';
import * as M from './model.js';

export const ST = { diagram: 0, interval: 28, addition: 56, doppler: 84, twins: 112 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;
  ups.push(s => { cur = s.c; });

  // ---------- 2.1, 2.2 a spacetime diagram: the event in S and in S′, whose axes tilt toward the light line ----------
  {
    const X = ST.diagram, B = graphBoard(root, { at: [X - 3.6, -3.6, 0], x: [-0.6, 2.2], y: [-0.6, 2.2], unit: 3.0, grid: [0.25, 0.25], ticks: [0.5, 0.5] });
    const lg = asm('light', root, { title: "प्रकाश रेखाएँ", sub: "x = ±ct: हर निर्देश तंत्र में वही 45°" });
    curve(B, lg, x => x, -0.6, 2.2, { r: 0.022, pal: 'red', tone: 'mid', name: "प्रकाश, दाईं ओर चलता" });
    curve(B, lg, x => -x, -0.6, 0.6, { r: 0.022, pal: 'red', tone: 'mid', name: "प्रकाश, बाईं ओर चलता" });
    const pg = asm('primed', root, { title: "गतिमान निर्देश तंत्र की अक्षें", sub: "उसकी विश्व-रेखा के अनुदिश ct′, उसकी “अब” के अनुदिश x′: दोनों एक ही कोण से झुकती हैं" });
    const ctA = rod(pg, { r: 0.03, pal: 'blue', name: "ct′ अक्ष" }), xA = rod(pg, { r: 0.03, pal: 'blue', name: "x′ अक्ष" });
    const tk = [1, 2, 3, 4].map(() => bead(pg, 0.07, 'blue', "प्राइम वाली अक्ष पर इकाई", 'hi'));
    const eg = asm('event', root, { title: "घटना", sub: `S में x = ${M.EV.x} m, t = ${(M.EV.t * 1e6).toFixed(2)} μs` });
    const ev = dot(eg, { r: 0.13, pal: 'red', name: "इवेंट" }); putAt(B, ev, M.EV.x / 1000, M.EV_CT / 1000, 0.1);
    const pr = [rod(eg, { r: 0.016, pal: 'ink', tone: 'lo', name: "S में इसका x" }), rod(eg, { r: 0.016, pal: 'ink', tone: 'lo', name: "S में इसका ct" })];
    setRod(pr[0], B.P(M.EV.x / 1000, 0, 0.03), B.P(M.EV.x / 1000, M.EV_CT / 1000, 0.03)); setRod(pr[1], B.P(0, M.EV_CT / 1000, 0.03), B.P(M.EV.x / 1000, M.EV_CT / 1000, 0.03));
    const pp = [rod(eg, { r: 0.016, pal: 'blue', tone: 'mid', name: "S′ में इसका x′" }), rod(eg, { r: 0.016, pal: 'blue', tone: 'mid', name: "S′ में इसका ct′" })];
    labels.push(...B.tickLabels({ xName: "<i>x</i> (km)", yName: "<i>ct</i> (km)" }),
      mark('light', () => B.P(1.95, 2.1), 'tick'), mark('E', () => B.P(M.EV.x / 1000 + 0.1, M.EV_CT / 1000 + 0.12), "vec red"),
      live(() => { const b = M.diaBeta(cur); return B.P(2.1 * b + 0.12, 2.1, 0.05); }, () => M.diaBeta(cur) > 0.03 ? "<i>ct</i>′" : '', "vec blue"),
      live(() => { const b = M.diaBeta(cur); return B.P(2.15, 2.15 * b + 0.12, 0.05); }, () => M.diaBeta(cur) > 0.03 ? "<i>x</i>′" : '', "vec blue"),
      live(() => B.P(1.1, -0.45), () => `S′ ${M.diaBeta(cur).toFixed(2)}<i>c</i> पर चलता है`));
    ups.push(s => {
      const b = M.diaBeta(s.c), g = M.gamma(b);
      setRod(ctA, B.P(-0.6 * b, -0.6, 0.04), B.P(2.2 * b, 2.2, 0.04)); setRod(xA, B.P(-0.6, -0.6 * b, 0.04), B.P(2.2, 2.2 * b, 0.04));
      ctA.visible = xA.visible = b > 0.03;
      // units on the primed axes: (x, ct) = (γβk, γk) and (γk, γβk)
      [[0, 1], [0, 2], [1, 0], [2, 0]].forEach(([xp, cp], i) => { const x = g * (xp + b * cp) * 0.5, ct = g * (cp + b * xp) * 0.5; putAt(B, tk[i], x, ct, 0.06); tk[i].visible = b > 0.03 && B.inside(x, ct); });
      // the event's primed coordinates: lines parallel to each primed axis, back to the other
      const [xp, ctp] = M.boost(b, M.EV.x / 1000, M.EV_CT / 1000), e = B.P(M.EV.x / 1000, M.EV_CT / 1000, 0.035), show = b > 0.03;
      setRod(pp[0], B.P(g * xp, g * b * xp, 0.035), e); setRod(pp[1], B.P(g * b * ctp, g * ctp, 0.035), e);
      pp.forEach(m => { m.visible = m.visible && show; });
    });
  }

  // ---------- 2.3 the interval: the event slides along its hyperbola as the frame changes ----------
  {
    const X = ST.interval, B = graphBoard(root, { at: [X - 3.8, -3.2, 0], x: [-1.6, 2.0], y: [0, 2.6], unit: 2.6, grid: [0.25, 0.25], ticks: [0.5, 0.5] });
    const cg = asm('cone', root, { title: "प्रकाश शंकु", sub: "भीतर: कालवत्, पहुँच के भीतर; बाहर: दिक्वत्, नहीं" });
    region(B, cg, { pal: 'red', opacity: 0.08, name: "कालवत्: प्रकाश शंकु के भीतर" }).set(x => Math.abs(x), () => 2.6, -1.6, 2.0);
    curve(B, cg, x => Math.abs(x), -1.6, 2.0, { r: 0.022, pal: 'red', tone: 'mid', name: "प्रकाश शंकु" });
    const hg = asm('hyper', root, { title: "एक अंतराल का अतिपरवलय", sub: "हर निर्देश तंत्र के निर्देशांकों के लिए (ct)² − x² = s²" });
    for (const s of [0.5, 1.5]) curve(B, hg, x => Math.sqrt(s * s + x * x), -1.6, 2.0, { r: 0.012, pal: 'dark', tone: 'faint', name: `s = ${s} km` });
    curve(B, hg, x => Math.sqrt(M.S2 / 1e6 + x * x), -1.6, 2.0, { r: 0.03, pal: 'ink', name: `s = ${(M.S).toFixed(0)} m` });
    const eg = asm('evframe', root, { title: "β पर चलते निर्देश तंत्र में घटना", sub: "इसके x और ct बदलते हैं; (ct)² − x² नहीं" });
    const ev = dot(eg, { r: 0.13, pal: 'blue', name: "इस निर्देश तंत्र में घटना" });
    const og = dot(root, { r: 0.1, pal: 'ink', name: "मूल बिंदु की घटना" }); putAt(B, og, 0, 0, 0.08);
    const sg = asm('spacelike', root, { title: "एक दिक्वत् युग्म", sub: "Δx = 1500 m, cΔt = 600 m: कोई संकेत उन्हें नहीं जोड़ सकता" });
    const sp = dot(sg, { r: 0.11, pal: 'dark', name: "दिक्वत् घटना" }); putAt(B, sp, M.SP.x / 1000, M.C * M.SP.t / 1000, 0.08);
    const rest = dashes(root, B.P(0, 0, 0.02), B.P(M.REST_B * 2.0, 2.0, 0.02), 20, COLOR.blue);
    labels.push(...B.tickLabels({ xName: "<i>x</i> (km)", yName: "<i>ct</i> (km)" }),
      mark('timelike', () => B.P(-0.35, 2.3), 'tick'), mark('spacelike', () => B.P(-1.3, 0.35), 'tick'),
      mark(`<i>s</i> = ${M.S.toFixed(0)} m`, () => B.P(-1.25, 1.75), 'tick'),
      live(() => B.P(1.35, -0.5), () => { const b = M.intBeta(cur), [x, ct] = M.intAt(b); return `β = ${fx(b)}: <i>x</i>′ = ${fx(x * 1000, 0)} m, <i>ct</i>′ = ${fx(ct * 1000, 0)} m`; }));
    ups.push(s => { const [x, ct] = M.intAt(M.intBeta(s.c)); putAt(B, ev, x, ct, 0.1); });
  }

  // ---------- 2.4 a rocket at 0.6c fires a probe at 0.6c: it goes 0.88c, not 1.2c ----------
  {
    const X = ST.addition, A = M.ADD, Y = 2.4, x0 = X - 6.2, fc = A.fc;
    part(root, box(14, 0.12, 0.8, 0.02), { pal: 'base', tone: 'lo', name: "भूमि", pos: [X + 0.6, Y - 0.6, 0] });
    const rg = asm('rocket', root, { title: "रॉकेट", sub: "ज़मीन के सापेक्ष 0.6c" });
    const rk = new THREE.Group(); rg.add(rk);
    part(rk, box(1.3, 0.42, 0.42, 0.12), { pal: 'blue', tone: 'mid', name: "रॉकेट" });
    part(rk, cyl(0.001, 0.4, 20, 0.21), { pal: 'blue', tone: 'mid', name: "रॉकेट की नोक", pos: [0.85, 0, 0], rot: [0, 0, -Math.PI / 2] });
    const pg = asm('probe', root, { title: "यंत्र", sub: "रॉकेट के सापेक्ष 0.6c: ज़मीन के सापेक्ष 0.882c" });
    const pb = bead(pg, 0.14, 'red', "परीक्षण यंत्र", 'hi');
    const gg = asm('galileo', root, { title: "गैलीलियो का यंत्र", sub: "चालें बस जुड़तीं: 1.2c, प्रकाश से आगे। ऐसा कभी नहीं होता" });
    const gb = bead(gg, 0.12, 'dark', "यंत्र, यदि चालें बस जुड़तीं", 'lo');
    const lg = asm('lightp', root, { title: "एक प्रकाश स्पंद", sub: "यंत्र के साथ दागा गया: हर प्रेक्षक के लिए c" });
    const lp = packet(lg, 'red', "प्रकाश स्पंद", { amp: 0.12 });
    const B = graphBoard(root, { at: [X - 3.0, -4.2, 0], x: [0, 1], y: [0, 1.6], unit: 3.2, grid: [0.1, 0.1], ticks: [0.5, 0.5] });
    const cg = asm('addcurve', root, { title: "वेगों का योग", sub: "u = (u′ + v)/(1 + u′v/c²), जहाँ v = 0.6c" });
    curve(B, cg, u => M.add(u, A.v), 0, 1, { r: 0.03, pal: 'ink', name: "आपेक्षिकीय योग" });
    curve(B, cg, u => u + A.v, 0, 1, { r: 0.014, pal: 'dark', tone: 'lo', name: "गैलीलियन योग" });
    dashes(root, B.P(0, 1, 0.02), B.P(1, 1, 0.02), 20, COLOR.red);
    const cd = dot(cg, { r: 0.11, pal: 'red', name: "u′ = 0.6c" }); putAt(B, cd, A.u, M.ADD_U, 0.08);
    labels.push(...B.tickLabels({ xName: "<i>u</i>′/<i>c</i>", yName: "<i>u</i>/<i>c</i>" }), mark("<i>c</i>", () => B.P(1.06, 1.0), "vec red"), mark("गैलीलियन", () => B.P(0.55, 1.42), 'tick'),
      mark(`${M.ADD_U.toFixed(3)}<i>c</i>`, () => B.P(A.u - 0.08, M.ADD_U + 0.14), 'tick'),
      live(() => rk.position.clone().add(V(0, 0.6, 0)), () => "0.6<i>c</i>", "vec blue"));
    ups.push(s => {
      const t = M.addT(s.c), f = ends(t / A.run, 0.06), w = Math.max(t - A.go, 0);
      rk.position.set(x0 + A.v * fc * t, Y, 0); rk.scale.setScalar(Math.max(f, 1e-3));
      const xl = x0 + A.v * fc * A.go + 0.95;
      pb.visible = gb.visible = lp.visible = t > A.go && f > 0.05;
      pb.position.set(xl + M.ADD_U * fc * w, Y + 0.05, 0.25); gb.position.set(xl + Math.min(M.ADD_GAL * fc * w, 13), Y - 0.25, 0.25);
      lp.set(tmp.set(xl + fc * w, Y + 0.5, 0.25), tmp2.set(1, 0, 0), Math.min(1.2, fc * w + 0.01), 0.3, 0);
    });
  }

  // ---------- 2.5 a source at 0.5c: its wave crests bunch ahead and spread behind ----------
  {
    const X = ST.doppler, D = M.DOP, Y = 0.2, x0 = X - 4.0;
    const sg = asm('source', root, { title: "स्रोत", sub: "0.5c पर दाईं ओर चलता हुआ, हर आवर्तकाल में एक शृंग छोड़ता" });
    const src = bead(sg, 0.2, 'blue', "गतिमान स्रोत", 'hi');
    const cg = asm('crests', root, { title: "तरंग शृंगें", sub: "हर एक उस जगह केंद्रित वृत्त जहाँ वह छोड़ी गई, c पर बढ़ता हुआ" });
    const rings = Array.from({ length: D.n }, () => ring(cg, 'red', "तरंग शृंग", 0.025));
    const og = asm('observers', root, { title: "दो प्रेक्षक", sub: "आगे: ऊँची आवृत्ति (नीला विस्थापन); पीछे: कम (रक्त विस्थापन)" });
    for (const [x, n] of [[X + 6.6, "आगे का प्रेक्षक"], [X - 6.6, "पीछे का प्रेक्षक"]]) { part(og, cyl(0.14, 0.8, 14), { pal: 'dark', tone: 'mid', name: n, pos: [x, Y - 0.3, 0] }); part(og, new THREE.SphereGeometry(0.18, 14, 10), { pal: 'dark', tone: 'mid', name: n, pos: [x, Y + 0.3, 0] }); }
    labels.push(mark(`× ${M.DOP_UP.toFixed(2)}`, () => V(X + 6.6, Y + 1.0, 0), 'tick'), mark(`× ${M.DOP_DN.toFixed(3)}`, () => V(X - 6.6, Y + 1.0, 0), 'tick'),
      mark('blueshift', () => V(X + 6.6, Y - 1.2, 0), 'tick'), mark('redshift', () => V(X - 6.6, Y - 1.2, 0), 'tick'),
      live(() => src.position.clone().add(V(0, 0.6, 0)), () => "0.5<i>c</i>", "vec blue"));
    // crest k is emitted at time k·T (in the source's frame, γT in this one) from where the source was then
    const Tg = D.T * M.gamma(D.beta), xs = t => x0 + D.beta * D.fc * t;
    ups.push(s => {
      const t = M.dopT(s.c), f = ends(t / D.run, 0.05);
      src.position.set(xs(t), Y, 0.05); src.scale.setScalar(0.2 * Math.max(f, 1e-3));
      rings.forEach((r, k) => { const te = k * Tg, R = D.fc * (t - te); r.visible = t > te && R < 7.2 && f > 0.05; if (r.visible) { r.set(tmp.set(xs(te), Y, 0), R); } });
    });
  }

  // ---------- 2.6 the twins: Earth's straight worldline, the traveler's bent one, a year mark on each ----------
  {
    const X = ST.twins, T = M.TW, B = graphBoard(root, { at: [X - 2.8, -4.4, 0], x: [0, 4.5], y: [0, 10.5], unit: [1.25, 0.8], grid: [0.5, 1], ticks: [1, 2] });
    const eg = asm('earthtwin', root, { title: "जो जुड़वाँ रुकती है", sub: "10.0 वर्ष: सीधी विश्व-रेखा उचित समय में सबसे लंबी है" });
    setRod(rod(eg, { r: 0.04, pal: 'ink', name: "पृथ्वी की जुड़वाँ की विश्व-रेखा" }), B.P(0, 0, 0.03), B.P(0, M.TW_EARTH, 0.03));
    const tg = asm('traveler', root, { title: "जो जुड़वाँ यात्रा करती है", sub: `${T.d} ly दूर एक तारे तक ${T.beta}c पर और वापस: 6.0 वर्ष` });
    setRod(rod(tg, { r: 0.04, pal: 'blue', name: "यात्री की विश्व-रेखा, जाते समय" }), B.P(0, 0, 0.03), B.P(T.d, M.TW_EARTH / 2, 0.03));
    setRod(rod(tg, { r: 0.04, pal: 'blue', name: "यात्री की विश्व-रेखा, लौटते समय" }), B.P(T.d, M.TW_EARTH / 2, 0.03), B.P(0, M.TW_EARTH, 0.03));
    const ye = Array.from({ length: 10 }, (_, k) => { const m = bead(eg, 0.08, 'dark', "पृथ्वी की घड़ी पर एक वर्ष"); putAt(B, m, 0, k + 1, 0.06); return m; });
    const yt = Array.from({ length: 6 }, (_, k) => { const t = (k + 1) * M.TW_G, m = bead(tg, 0.09, 'blue', "यात्री की घड़ी पर एक वर्ष", 'hi'); putAt(B, m, M.twX(t), t, 0.06); return m; });
    const ng = asm('nows', root, { title: "यात्री की “अब” रेखाएँ", sub: "मुड़ना उन्हें घुमा देता है: पृथ्वी की घड़ियाँ 1.8 से 8.2 वर्ष पर कूद जाती हैं" });
    setRod(rod(ng, { r: 0.016, pal: 'blue', tone: 'lo', name: "यात्री के लिए समकालिक, जाते समय" }), B.P(0, M.TW_OUT, 0.02), B.P(T.d, M.TW_EARTH / 2, 0.02));
    setRod(rod(ng, { r: 0.016, pal: 'blue', tone: 'lo', name: "यात्री के लिए समकालिक, लौटते समय" }), B.P(0, M.TW_IN, 0.02), B.P(T.d, M.TW_EARTH / 2, 0.02));
    const pe = dot(root, { r: 0.13, pal: 'ink', name: "पृथ्वी की जुड़वाँ अभी" }), pt = dot(root, { r: 0.14, pal: 'blue', name: "यात्री अभी" });
    labels.push(...B.tickLabels({ xName: "<i>x</i> (ly)", yName: "<i>t</i> (yr)" }), mark('star', () => B.P(T.d + 0.3, M.TW_EARTH / 2), 'tick'),
      mark(`${M.TW_OUT.toFixed(1)}`, () => B.P(-0.45, M.TW_OUT), 'tick'), mark(`${M.TW_IN.toFixed(1)}`, () => B.P(-0.45, M.TW_IN), 'tick'),
      live(() => B.P(2.5, 10.2), () => { const t = M.twT(cur); return `पृथ्वी ${t.toFixed(1)} yr · यात्री ${M.twTau(t).toFixed(1)} yr`; }));
    ups.push(s => {
      const t = M.twT(s.c);
      putAt(B, pe, 0, t, 0.1); putAt(B, pt, M.twX(t), t, 0.1);
      ye.forEach((m, k) => { m.scale.setScalar(k + 1 <= t + 1e-6 ? 0.08 : 0.04); });
      yt.forEach((m, k) => { m.scale.setScalar((k + 1) * M.TW_G <= t + 1e-6 ? 0.09 : 0.045); });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
