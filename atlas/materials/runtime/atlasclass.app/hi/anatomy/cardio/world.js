// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Blood, cells, the heart and vessels as paper solids (../body.js); the ECG, ventricle volume and pressure on graph
// paper (the calculus kit). Colour code: red is what the page is about (red cells and blood rich in O₂, the part lit,
// the trace); blue the second thing (blood low in O₂, the second antigen, the normal marks). Every moving thing runs
// on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, shadeMat } from '../engine/parts.js';
import { graphBoard, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, cut, ellipse, swarm, along, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { blood: 0, rbc: 36, abo: 72, flow: 112, ecg: 150, cycle: 188, bp: 226, lymph: 264 };

const T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const still = m => { m.userData.home = null; return m; };
const DISC = new THREE.TorusGeometry(0.62, 0.38, 16, 32);
const disc = (parent, r, pos, o = {}) => { const m = part(parent, DISC, { pal: 'red', ...o, pos }); m.scale.set(r, r, r * 0.9); return m; };
const lenAt = (pts, i) => { let a = 0, b = 0; for (let j = 1; j < pts.length; j++) { const d = pts[j].distanceTo(pts[j - 1]); b += d; if (j <= i) a += d; } return a / b; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: a tube of blood, spun down ----------
  {
    const X = ST.blood, H = 7, Y0 = 0.6, hR = H * M.SPUN.rbc / 100, hB = 0.12, hP = H - hR - hB;
    const tb = asm('tube', root, { title: "रक्त की एक नली, अपकेंद्रित्र में घुमाई गई", sub: "सबसे भारी भाग नीचे बैठ जाते हैं" });
    stick(tb, V(X, Y0 - 0.1, 0), V(X, Y0 + H + 1.2, 0), 1.25, { name: "नली", mat: fader('paper', 0.18) });
    const rb = asm('rbcLayer', root, { title: "इरिथ्रोसाइट", sub: `लगभग ${M.SPUN.rbc}% आयतन: हेमाटोक्रिट` });
    stick(rb, V(X, Y0, 0), V(X, Y0 + hR, 0), 1.1, { pal: 'red', name: "लाल रक्त कोशिकाएँ" });
    const bf = asm('buffy', root, { title: "बफ़ी कोट", sub: `श्वेत कोशिकाएँ और प्लेटलेट: ${M.SPUN.buffy}% से कम` });
    stick(bf, V(X, Y0 + hR, 0), V(X, Y0 + hR + hB, 0), 1.1, { pal: 'paper', tone: 'hi', name: "बफ़ी कोट" });
    const pl = asm('plasma', root, { title: "प्लाज़्मा", sub: `लगभग ${M.SPUN.plasma}%: जल, प्रोटीन और विलेय` });
    stick(pl, V(X, Y0 + hR + hB, 0), V(X, Y0 + H, 0), 1.1, { pal: 'board', name: "प्लाज़्मा", mat: fader('board', 0.75) });
    const fall = swarm(rb, TOKEN, 8, { pal: 'red', tone: 'hi', name: "लाल कोशिकाओं का बैठना", o: [X, 5, 0], r: 6 });
    labels.push(mark(`प्लाज़्मा ${M.SPUN.plasma}%`, () => V(X + 1.6, Y0 + hR + hP / 2, 0), 'tick'), mark(`बफ़ी कोट &lt;${M.SPUN.buffy}%`, () => V(X + 1.6, Y0 + hR + 0.1, 0), 'tick'),
      mark(`लाल कोशिकाएँ ${M.SPUN.rbc}%`, () => V(X + 1.6, Y0 + hR / 2, 0), "vec red"), mark('hematocrit', () => V(X - 3.6, Y0 + hR / 2, 0), 'tick'));
    ups.push(s => { const t = M.clk(s, 'blood'); fall.begin();
      for (let j = 0; j < 8; j++) { const f = frac(t / 3 + j / 8), a = j * 2.4; fall.put(X + 0.7 * Math.cos(a), lerp(Y0 + H - 0.3, Y0 + hR + 0.2, f), 0.7 * Math.sin(a), 1.4 * ends(f, 0.15)); }
      fall.end(); });
  }

  // ---------- 6.1 a red cell loading O₂ in the lungs and unloading it in the tissues ----------
  {
    const X = ST.rbc, Y = 4;
    const lu = asm('lungSide', root, { title: "फेफड़े", sub: "अधिक O₂: हीमोग्लोबिन उसे भर लेता है" });
    ball(lu, 1.6, [X - 6, Y, -1.5], { name: "वायुकोशिका", mat: fader('paper', 0.4) });
    const ts = asm('tissueSide', root, { title: "ऊतक", sub: "कम O₂: हीमोग्लोबिन उसे छोड़ता है" });
    slab(ts, 2.6, 3, 1.2, [X + 6, Y, -1.5], { name: "ऊतक कोशिकाएँ", mat: fader('paper', 0.4) });
    const rc = asm('rbcCell', root, { title: "एक लाल रक्त कोशिका", sub: `बिना केंद्रक का उभयावतल बिंब; अधिकतम ${M.RBC.life} दिन जीती है` });
    const cell = still(disc(rc, 1.9, [X, Y, 0], { name: "इरिथ्रोसाइट" }));
    const hb = asm('hb', root, { title: "हीमोग्लोबिन", sub: `${M.RBC.hemes} हीम समूह, हर एक में लोहा जो एक O₂ को बाँधता है` });
    const heme = [0, 1, 2, 3].map(i => still(ball(hb, 0.3, [0, 0, 0], { pal: 'dark', name: "हीम समूह" })));
    const ox = asm('o2', root, { title: "ऑक्सीजन", sub: "हर हीम के लोहे से बंधी" });
    const o2 = [0, 1, 2, 3].map(() => still(ball(ox, 0.2, [0, 0, 0], { pal: 'blue', tone: 'hi', name: "O₂" })));
    let L = 0;
    labels.push(mark('lungs', () => V(X - 6.6, Y + 2.3, 0), 'tick'), mark('tissues', () => V(X + 5.4, Y + 2.3, 0), 'tick'), mark('O₂', () => V(X - 0.2, Y + 2.6, 1), "vec blue"),
      live(() => V(X - 3.5, Y + 4.4, 0), () => `हीमोग्लोबिन: ${M.RBC.hemes} में से ${Math.round(L * M.RBC.hemes)} स्थान O₂ ले जाते हैं`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'rbc'); L = M.loadAt(u); const cx = lerp(X + 3.4, X - 3.4, L);
      cell.position.set(cx, Y, 0); cell.rotation.y = 0.5 * Math.sin(2 * Math.PI * u);
      heme.forEach((h, i) => { const a = Math.PI / 4 + i * Math.PI / 2; h.position.set(cx + 0.7 * Math.cos(a), Y + 0.7 * Math.sin(a), 0.75); });
      o2.forEach((o, i) => { const a = Math.PI / 4 + i * Math.PI / 2, on = smooth(i / 4, (i + 1) / 4, L); o.visible = on > 0.02; o.scale.setScalar(0.2 * on + 1e-3);
        o.position.set(cx + lerp(1.8, 1.05, on) * Math.cos(a), Y + lerp(1.8, 1.05, on) * Math.sin(a), 0.9); });
    });
  }

  // ---------- 6.2 the ABO groups ----------
  {
    const X = ST.abo, Y = 4.4, by = {};
    const g = k => by[k] || (by[k] = asm(`type${k}`, root, { title: `समूह ${k}`, sub: (() => { const t = M.ABO.find(a => a.type === k); return `कोशिकाओं पर प्रतिजन: ${t.antigens.join(' and ') || 'none'}; प्लाज़्मा में प्रतिरक्षी: ${t.antibodies}`; })() }));
    const ab = asm('antibodies', root, { title: "प्लाज़्मा में प्रतिरक्षी", sub: "anti-A (लाल) और anti-B (नीला): वे उस प्रतिजन वाली कोशिकाओं को गुच्छों में जमा देते हैं" });
    const Y_ = (parent, pal, x, y) => { stick(parent, V(x, y, 0.6), V(x, y + 0.35, 0.6), 0.05, { pal, name: "प्रतिरक्षी" }); stick(parent, V(x, y + 0.35, 0.6), V(x - 0.25, y + 0.65, 0.6), 0.05, { pal, name: "प्रतिरक्षी" }); stick(parent, V(x, y + 0.35, 0.6), V(x + 0.25, y + 0.65, 0.6), 0.05, { pal, name: "प्रतिरक्षी" }); };
    M.ABO.forEach((t, i) => {
      const cx = X - 6 + 4 * i; disc(g(t.type), 1.1, [cx, Y, 0], { pal: 'paper', name: "लाल रक्त कोशिका" });
      for (let j = 0; j < 6; j++) { const a = j * Math.PI / 3, p = [cx + 1.25 * Math.cos(a), Y + 1.25 * Math.sin(a), 0.2];
        if (t.antigens.length === 2) ball(g(t.type), 0.15, p, { pal: j % 2 ? 'blue' : 'red', name: j % 2 ? "B प्रतिजन" : "A प्रतिजन" });
        else if (t.antigens[0]) ball(g(t.type), 0.15, p, { pal: t.antigens[0] === 'A' ? 'red' : 'blue', name: `${t.antigens[0]} प्रतिजन` }); }
      if (/anti-B/.test(t.antibodies)) Y_(ab, 'blue', cx + (/anti-A/.test(t.antibodies) ? 0.5 : 0), Y - 3.2);
      if (/anti-A/.test(t.antibodies)) Y_(ab, 'red', cx - (/anti-B/.test(t.antibodies) ? 0.5 : 0), Y - 3.2);
    });
    const light = lighter(M.ABO.map(t => meshes(by[t.type])), RED);
    let k = 0;
    labels.push(...M.ABO.map((t, i) => mark(t.type, () => V(X - 6.3 + 4 * i, Y + 2.1, 0), 'axis')), mark("प्लाज़्मा प्रतिरक्षी", () => V(X - 9.4, Y - 2.4, 0), 'tick'), mark("कोशिका प्रतिजन", () => V(X - 9.4, Y + 0.3, 0), 'tick'),
      live(() => V(X - 6.5, Y + 4.6, 0), () => { const r = M.ABO[k]; return `समूह ${r.type} इनसे लाल कोशिकाएँ ले सकता है: ${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')}`; }, 'board'));
    ups.push(s => { k = M.cycle(s, 'abo', M.ABO.length).k; light(k); });
  }

  // ---------- 6.3 the heart: four chambers and the two circuits ----------
  {
    const X = ST.flow, by = {};
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.PATH.find(p => p.key === k).name, sub: M.PATH.find(p => p.key === k).say }));
    ball(g('ra'), 1.0, [X - 1.25, 5.4, 0], { name: "दायाँ अलिंद" }); ball(g('la'), 1.0, [X + 1.25, 5.4, 0], { name: "बायाँ अलिंद" });
    ball(g('rv'), 1.25, [X - 1.05, 3.3, 0], { name: "दायाँ निलय", s: [1, 1.15, 1] }); ball(g('lv'), 1.4, [X + 1.05, 3.2, 0], { name: "बायाँ निलय", s: [1, 1.2, 1] });
    for (const s of [-1, 1]) ball(g('lungs'), 0.95, [X + 2.0 * s, 9.3, -0.8], { name: s < 0 ? "दायाँ फेफड़ा" : "बायाँ फेफड़ा", s: [1, 1.3, 0.7] });
    slab(g('bodyH'), 7, 0.9, 1.2, [X, -0.6, -0.4], { name: "शरीर के ऊतक" });
    const P = [V(X - 3.6, -0.2, 0), V(X - 2.4, 6.4, 0.4), V(X - 1.25, 5.4, 1), V(X - 1.05, 3.3, 1.3), V(X - 0.2, 6.6, 1), V(X - 2.2, 8.4, 0.6), V(X, 10.6, 0.6), V(X + 2.2, 8.4, 0.6), V(X + 1.25, 6.8, 0.8),
      V(X + 1.25, 5.4, 1), V(X + 1.05, 3.2, 1.4), V(X + 0.3, 6.8, 1), V(X + 2.6, 7.2, 0.4), V(X + 3.6, -0.2, 0), V(X, -1.6, 0.6), V(X - 3.6, -0.2, 0)];
    const fl = asm('bloodFlow', root, { title: "रक्त", sub: "दाईं ओर O₂ कम (नीला); बाईं ओर O₂ भरपूर (लाल)" });
    const fO = lenAt(P, 6), fD = lenAt(P, 14);
    const bl = swarm(fl, TOKEN, 14, { pal: 'blue', tone: 'hi', name: "कम O₂ वाला रक्त", o: [X, 4, 0], r: 9 }), rd = swarm(fl, TOKEN, 14, { pal: 'red', tone: 'hi', name: "भरपूर O₂ वाला रक्त", o: [X, 4, 0], r: 9 });
    const light = lighter(M.PATH.map(p => meshes(by[p.key])), RED);
    let k = 0;
    labels.push(mark("दायाँ अलिंद", () => V(X - 4.4, 5.6, 0), 'tick'), mark("दायाँ निलय", () => V(X - 4.8, 2.6, 0), 'tick'), mark("बायाँ अलिंद", () => V(X + 2.4, 5.8, 0), 'tick'), mark("बायाँ निलय", () => V(X + 2.6, 2.4, 0), 'tick'),
      mark('lungs', () => V(X + 3.6, 10.2, 0), 'tick'), mark('body', () => V(X + 3.8, -0.8, 0), 'tick'), mark("(व्यक्ति का दायाँ आपके बाईं ओर है)", () => V(X - 4.6, -2.2, 0), 'axis'),
      live(() => V(X - 4.5, 12.2, 0), () => `${M.PATH[k].name}: ${M.PATH[k].say}`, 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'flow', M.PATH.length); k = c.k; light(k); const t = M.clk(s, 'flow');
      bl.begin(); rd.begin();
      for (let j = 0; j < 14; j++) { const f = frac(t / 12 + j / 14); along(P, f, T1); const ox = f > fO && f < fD; (ox ? rd : bl).put(T1.x, T1.y, T1.z, 1.3); }
      bl.end(); rd.end();
    });
  }

  // ---------- 6.4 the conduction system and the ECG ----------
  {
    const X = ST.ecg, HY = 7.6, by = {};
    const hs = asm('heartC', root, { title: "हृदय", sub: "पारदर्शी बनाया गया, ताकि उसका संवहन तंत्र दिखे" });
    ball(hs, 2.4, [X, HY, -0.5], { name: "हृदय", s: [1.1, 1.15, 0.6], mat: fader('paper', 0.3) });
    const g = k => by[k] || (by[k] = asm(k, root, { title: M.COND.find(c => c.key === k).name, sub: M.COND.find(c => c.key === k).say }));
    ball(g('sa'), 0.3, [X - 1.4, HY + 1.7, 0.3], { name: "SA नोड" });
    ball(g('av'), 0.26, [X - 0.2, HY + 0.4, 0.3], { name: "AV नोड" });
    stick(g('his'), V(X - 0.2, HY + 0.3, 0.3), V(X, HY - 0.6, 0.3), 0.1, { name: "AV बंडल" });
    for (const s of [-1, 1]) stick(g('his'), V(X, HY - 0.6, 0.3), V(X + 0.3 * s, HY - 2.0, 0.3), 0.08, { name: s < 0 ? "दाईं बंडल शाखा" : "बाईं बंडल शाखा" });
    for (const s of [-1, 1]) tube(g('purk'), [V(X + 0.3 * s, HY - 2.0, 0.3), V(X + 0.6 * s, HY - 2.5, 0.3), V(X + 1.9 * s, HY - 1.0, 0.3), V(X + 2.2 * s, HY + 0.4, 0.3)], 0.06, { name: "पर्किंजे तंतु" });
    const light = lighter(M.COND.map(c => meshes(by[c.key])), RED);
    const B = graphBoard(root, { at: [X - 6, 2.0, 0], x: [0, 2 * M.BEAT], y: [-0.4, 1.2], unit: [7.5, 2], grid: [0.2, 0.2], ticks: [0.4, 1], axes: false });
    const tr = asm('ecgTrace', root, { title: "विद्युत हृद्लेख (ECG)", sub: "त्वचा पर दर्ज हृदय की विद्युत गतिविधि (उदाहरण आकार)" });
    const cv = liveCurve(B, tr, { pal: 'red', r: 0.045, name: "ECG" });
    const hd = still(dot(tr, { r: 0.13, pal: 'red', name: "अभी" }));
    let t = 0, k = -1;
    labels.push(mark("SA नोड", () => V(X - 3.2, HY + 2.3, 0), 'tick'), mark("AV नोड", () => V(X - 2.8, HY + 0.6, 0), 'tick'), mark("बंडल शाखाएँ", () => V(X + 0.6, HY - 0.5, 0.4), 'tick'), mark("पर्किंजे तंतु", () => V(X + 2.4, HY - 1.6, 0.3), 'tick'),
      mark('P', () => B.P(0.08, 0.32), 'axis'), mark('QRS', () => B.P(0.235, 1.15), 'axis'), mark('T', () => B.P(0.45, 0.45), 'axis'),
      ...[0, 0.4, 0.8, 1.2, 1.6].map(x => mark(`${x}`, () => B.P(x, -0.4).add(V(0, -0.3, 0)), 'tick')), mark('seconds', () => B.P(1.6, -0.4).add(V(1.0, -0.3, 0)), 'axis'),
      live(() => V(X - 6, 11.4, 0), () => M.ecgSay(t), 'board'));
    ups.push(s => {
      t = M.clk(s, 'ecg') % (2 * M.BEAT); k = M.condAt(t); light(k);
      cv.visible = t > 0.02; if (cv.visible) cv.set(M.ecgAt, 0, t); putAt(B, hd, t, M.ecgAt(t), 0.08);
    });
  }

  // ---------- 6.5 the cardiac cycle: the ventricle filling and emptying ----------
  {
    const X = ST.cycle, B = graphBoard(root, { at: [X - 5.5, 0, 0], x: [0, M.CC_MS], y: [0, 150], unit: [0.0125, 0.035], grid: [100, 25], ticks: [200, 50], axes: false });
    const vv = asm('lvVol', root, { title: "बाएँ निलय का आयतन", sub: `लगभग ${M.EDV} mL (भरा हुआ) से लगभग ${M.ESV} mL (खाली) तक: प्रति धड़कन ${M.SV} mL पंप` });
    const cv = liveCurve(B, vv, { pal: 'red', r: 0.05, name: "निलय का आयतन" });
    const hd = still(dot(vv, { r: 0.14, pal: 'red', name: "अभी" }));
    const ph = asm('phases', root, { title: "चरण", sub: `अलिंद प्रकुंचन ${M.CC.atrial} ms, निलय प्रकुंचन ${M.CC.vsys} ms, अनुशिथिलन ${M.CC.diast} ms` });
    let x0 = 0; [['atrial', 'blue'], ['vsys', 'red'], ['diast', 'paper']].forEach(([k, pal]) => { const w = M.CC[k] * 0.0125; slab(ph, w - 0.06, 0.45, 0.3, [X - 5.5 + (x0 + M.CC[k] / 2) * 0.0125, 6.0, 0], { pal, name: k }); x0 += M.CC[k]; });
    const ht = asm('heartV', root, { title: "निलय", sub: "भरते समय फूलते, बाहर फेंकते समय सिकुड़ते हुए" });
    const vent = still(ball(ht, 1, [X + 0.2, 8.9, 0], { name: "निलय", s: [1.2, 1.3, 1] }));
    ball(ht, 0.8, [X + 0.2, 10.6, -0.2], { name: "अलिंद", s: [1.6, 0.6, 0.8], mat: fader('paper', 0.5) });
    let ms = 0;
    labels.push(...[0, 200, 400, 600, 800].map(x => mark(`${x}`, () => B.P(x, 0).add(V(0, -0.3, 0)), 'tick')), mark('ms', () => B.P(M.CC_MS, 0).add(V(0.6, -0.3, 0)), 'axis'),
      ...[0, 50, 100, 150].map(y => mark(`${y}`, () => B.P(0, y).add(V(-0.5, 0, 0)), 'tick')), mark('mL', () => B.P(0, 150).add(V(-0.3, 0.5, 0)), 'axis'),
      mark('atrial', () => V(X - 6.4, 7.3, 0), "vec blue"), mark("निलय प्रकुंचन", () => V(X - 4.3, 6.7, 0), "vec red"), mark('diastole', () => V(X + 0.6, 6.7, 0), 'tick'),
      live(() => V(X - 5.5, 12.4, 0), () => M.ccSay(ms), 'board'));
    ups.push(s => {
      ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; cv.visible = ms > 5; if (cv.visible) cv.set(M.volAt, 0, ms); putAt(B, hd, ms, M.volAt(ms), 0.08);
      vent.scale.setScalar(1.2 * Math.cbrt(M.volAt(ms) / M.EDV)); vent.scale.y *= 1.1;
    });
  }

  // ---------- 6.6 vessels and the pressure along the circuit ----------
  {
    const X = ST.bp, Y = 8.6;
    const ring = (parent, r0, r1, pos, o) => part(parent, cut([...ellipse(r1, r1, 40)], 0.8, 0.03), { ...o, pos }) && part(parent, cut(ellipse(r0, r0, 40), 0.84, 0.02), { pal: 'board', name: "गुहा", pos: [pos[0], pos[1], pos[2] + 0.01] });
    const ar = asm('artery', root, { title: "धमनी", sub: M.VESSELS[0][1] }), ca = asm('capillary', root, { title: "केशिका", sub: M.VESSELS[1][1] }), ve = asm('vein', root, { title: "शिरा", sub: M.VESSELS[2][1] });
    ring(ar, 0.7, 1.4, [X - 4, Y, 0], { pal: 'red', name: "धमनी की दीवार" }); ring(ca, 0.18, 0.26, [X, Y, 0], { name: "केशिका की दीवार" }); ring(ve, 1.1, 1.35, [X + 4, Y, 0], { pal: 'blue', name: "शिरा की दीवार" });
    const B = graphBoard(root, { at: [X - 6, 0, 0], x: [0, 1], y: [0, 130], unit: [12, 0.04], grid: [0.1, 20], ticks: [1, 40], axes: false });
    const pr = asm('pressure', root, { title: "दैहिक परिसंचरण के साथ रक्तचाप", sub: "महाधमनी से दाएँ अलिंद तक (उदाहरण आकार)" });
    const cv = liveCurve(B, pr, { pal: 'red', r: 0.05, name: "दाब" });
    const mp = asm('mapLine', root, { title: "माध्य धमनी दाब", sub: `अनुशिथिलन + (प्रकुंचन − अनुशिथिलन)/3 = ${Math.round(M.MAP)} mm Hg, ${M.BP.sys}/${M.BP.dia} के लिए` });
    setRod(rod(mp, { pal: 'blue', r: 0.025, name: "MAP" }), B.P(0, M.MAP, 0.02), B.P(0.3, M.MAP, 0.02));
    let ph = 0;
    labels.push(mark('artery', () => V(X - 4.6, Y + 2.0, 0), "vec red"), mark('capillary', () => V(X - 0.6, Y + 1.0, 0), 'tick'), mark('vein', () => V(X + 3.6, Y + 2.0, 0), "vec blue"),
      ...M.SEGS.map(([n, x]) => mark(n, () => B.P(x, 0).add(V(0.2, -0.35, 0)), 'tick')), ...[0, 40, 80, 120].map(y => mark(`${y}`, () => B.P(0, y).add(V(-0.5, 0, 0)), 'tick')), mark("mm Hg", () => B.P(0, 130).add(V(-0.3, 0.5, 0)), 'axis'),
      mark(`MAP ${Math.round(M.MAP)}`, () => B.P(0.31, M.MAP).add(V(0.4, 0.2, 0)), "vec blue"),
      live(() => V(X - 6, 11.6, 0), () => ph > 0.6 ? `प्रकुंचन: महाधमनी दाब लगभग ${M.BP.sys} mm Hg` : ph < 0.25 ? `अनुशिथिलन: महाधमनी दाब लगभग ${M.BP.dia} mm Hg` : "नाड़ी धमनिकाओं में मद्धम पड़ जाती है", 'board'));
    ups.push(s => { ph = M.phAt(M.U(s, 'bp')); cv.set(x => M.pAt(x, ph), 0, 1); });
  }

  // ---------- 6.7 lymph: fluid back from the tissues, through a node ----------
  {
    const X = ST.lymph, Y = 4.2;
    const cb = asm('capBed', root, { title: "एक केशिका जाल", sub: "कुछ प्लाज़्मा ऊतकों में रिस जाता है" });
    tube(cb, [V(X - 8, Y - 2, 0), V(X - 6, Y - 1.4, 0), V(X - 4, Y - 2, 0)], 0.16, { pal: 'red', name: "रक्त केशिका" });
    const lv = asm('lymphVessel', root, { title: "लसीका वाहिकाएँ", sub: "रिसा हुआ द्रव (लसीका) इकट्ठा करती हैं; कपाट उसे एक ही दिशा में बहाते हैं" });
    const IN = [V(X - 7.4, Y - 0.6, 0.3), V(X - 5.2, Y + 0.2, 0.3), V(X - 3, Y + 0.3, 0.3), V(X - 1.6, Y, 0.3)], OUT = [V(X + 1.6, Y, 0.3), V(X + 3.6, Y + 0.6, 0.3), V(X + 6.4, Y + 1.6, 0.3)];
    tube(lv, IN, 0.14, { name: "अभिवाही लसीका वाहिका" }); tube(lv, OUT, 0.16, { name: "अपवाही लसीका वाहिका" });
    const nd = asm('node', root, { title: "एक लसीका ग्रंथि", sub: "लसीका को छानती है; उसकी लिम्फोसाइट उसमें मौजूद किसी भी रोगजनक से मिलती हैं" });
    ball(nd, 1.8, [X, Y, 0], { name: "लसीका ग्रंथि", s: [1, 0.75, 0.7], mat: fader('paper', 0.45) });
    const lc = asm('lymphocytes', root, { title: "लिम्फोसाइट", sub: "B कोशिकाएँ और T कोशिकाएँ: अनुकूली प्रतिरक्षा अनुक्रिया" });
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.4 + 0.12 * (i % 4); ball(lc, 0.2, [X + r * 2 * Math.cos(a), Y + r * Math.sin(a), 0.3 * Math.sin(3 * a)], { pal: 'blue', name: i % 2 ? "T कोशिका" : "B कोशिका" }); }
    const vn = asm('veinL', root, { title: "हृदय के पास की एक शिरा", sub: "लसीका यहाँ रक्त में फिर मिल जाती है" });
    stick(vn, V(X + 6.4, Y + 4, 0), V(X + 6.4, Y - 1, 0), 0.35, { pal: 'blue', name: "अवजत्रुक शिरा" });
    const fl = swarm(lv, TOKEN, 10, { pal: 'dark', tone: 'hi', name: "लसीका", o: [X, Y, 0], r: 9 });
    labels.push(mark("रक्त केशिका", () => V(X - 8.4, Y - 2.8, 0), "vec red"), mark("लसीका वाहिका", () => V(X - 7.6, Y + 1.0, 0), 'tick'), mark("लसीका ग्रंथि", () => V(X - 1, Y + 2.0, 0), 'tick'),
      mark('lymphocytes', () => V(X + 0.6, Y - 1.8, 0.6), "vec blue"), mark('vein', () => V(X + 6.8, Y + 4.2, 0), 'tick'),
      live(() => V(X - 7, Y + 5.4, 0), () => "केशिकाओं से द्रव रिसता है; लसीका वाहिकाएँ उसे रास्ते में छानकर रक्त में लौटा देती हैं", 'board'));
    ups.push(s => { const t = M.clk(s, 'lymph'); fl.begin();
      for (let j = 0; j < 6; j++) { const f = frac(t / 6 + j / 6); along(IN, f, T1); fl.put(T1.x, T1.y, T1.z + 0.1, 1.2 * ends(f, 0.1)); }
      for (let j = 0; j < 4; j++) { const f = frac(t / 4 + j / 4); along(OUT, f, T1); fl.put(T1.x, T1.y, T1.z + 0.1, 1.2 * ends(f, 0.1)); }
      fl.end(); });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
