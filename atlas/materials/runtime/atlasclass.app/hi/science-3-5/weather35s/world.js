// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a
// weather station through a day, a year of Chicago's rain as bars, a globe banded by climate, and a river town with a
// levee and a lightning rod.
// Colour code: red for what the page is about (the thermometer's liquid, the month being drawn, the hot tropics, the
// lightning); blue for water and cold (rain, the rain gauge, the polar caps, the river).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { V, D2R, mark, mover, ends, ground, cloud, ball, tube, slab, ghost, bar, setBar } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { station: 0, year: 30, globe: 62, hazard: 92 };
// an HTML label whose text can change (text: () => html)
const lab = (html, at, cls, text) => ({ cls, html, at, text });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 3.1: a weather station through one day ----------
  {
    const x0 = ST.station;
    const gr = asm('ground1', root, { title: "पृष्ठभूमि", sub: "एक खुली जगह, इमारतों और पेड़ों से दूर" });
    ground(gr, x0, 14, 6);
    // thermometer: a glass tube with red liquid that rises as the air warms
    const th = asm('thermo1', root, { title: "तापमापी", sub: "मापता है कि हवा कितनी गरम है" });
    const T0 = 0.4, TH = 4;
    part(th, cyl(0.22, TH + 0.2, 20), { pal: 'paper', tone: 'mid', pos: [x0 - 4, T0 + TH / 2, 0], name: "थर्मामीटर की नली", mat: ghost('paper', 0.5) });
    part(th, ball, { pal: 'red', tone: 'hi', pos: [x0 - 4, T0, 0], name: "बल्ब" }).scale.setScalar(0.34);
    const liq = mover(th, cyl(0.12, 1, 12), { pal: 'red', tone: 'hi', name: "द्रव" });
    const yOf = F => T0 + TH * (F - 30) / 60;     // the scale reads 30 °F at the bottom to 90 °F at the top
    for (let F = 30; F <= 90; F += 10) part(th, box(0.3, 0.03, 0.03, 0.005), { pal: 'ink', tone: 'mid', pos: [x0 - 3.7, yOf(F), 0.2], name: "चिह्न" });
    // rain gauge: a clear tube that collects rain
    const rg = asm('gauge1', root, { title: "वर्षामापी", sub: "बारिश इकट्ठा करता है ताकि आप माप सकें कि कितनी गिरी" });
    const GH = 2.2;
    part(rg, cyl(0.45, GH, 24), { pal: 'paper', tone: 'mid', pos: [x0 - 1.4, GH / 2, 0], name: "वर्षामापी", mat: ghost('paper', 0.45) });
    const water = mover(rg, cyl(0.4, 1, 24), { pal: 'blue', tone: 'mid', name: "इकट्ठा हुई बारिश" });
    // wind vane and anemometer on a pole
    const pole = asm('pole1', root, { title: "खंभा", sub: "हवा के उपकरणों को ऊँचा, खुली हवा में थामे रखता है" });
    part(pole, cyl(0.08, 5, 12), { pal: 'dark', tone: 'mid', pos: [x0 + 2.5, 2.5, 0], name: "डंडा" });
    const vg = asm('vane1', root, { title: "पवन-दिशा सूचक", sub: "उसका तीर उस ओर इशारा करता है जिधर से हवा आती है" });
    const vane = new THREE.Group(); vane.position.set(x0 + 2.5, 5.1, 0); vg.add(vane);
    part(vane, cyl(0.04, 2.2, 8).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "वेन" });
    part(vane, new THREE.ConeGeometry(0.16, 0.4, 16).rotateZ(Math.PI / 2), { pal: 'ink', tone: 'mid', pos: [-1.2, 0, 0], name: "सूचक का तीर" });
    part(vane, slab([[0, 0], [0.6, 0.35], [0.6, -0.35]], 0.04), { pal: 'paper', tone: 'mid', pos: [0.6, 0, 0], name: "सूचक की पूँछ" });
    const ag = asm('cups1', root, { title: "पवनवेगमापी", sub: "हवा तेज़ चलने पर इसके प्याले ज़्यादा तेज़ घूमते हैं" });
    const cups = new THREE.Group(); cups.position.set(x0 + 2.5, 3.9, 0); ag.add(cups);
    for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3; part(cups, cyl(0.03, 1.2, 8).rotateZ(Math.PI / 2).rotateY(a).translate(0.6 * Math.cos(a), 0, -0.6 * Math.sin(a)), { pal: 'dark', tone: 'mid', name: "भुजा" });
      part(cups, new THREE.SphereGeometry(0.22, 16, 8, 0, Math.PI), { pal: 'paper', tone: 'mid', pos: [1.2 * Math.cos(a), 0, -1.2 * Math.sin(a)], rot: [0, a, 0], name: "कप" }); }
    // the day's cloud, passing over and raining
    const cg = asm('cloud1', root, { title: "बारिश का बादल", sub: "दोपहर में ऊपर से गुज़रता हुआ" });
    const cl = cloud(cg, { s: 1.2, name: "बादल" });
    const drops = [...Array(8)].map((_, i) => ({ i, m: mover(cg, new THREE.CapsuleGeometry(0.04, 0.16, 4, 8), { pal: 'blue', tone: 'hi', name: "वर्षा की बूँद" }) }));
    const wind = asm('wind1', root, { title: "पवन", sub: `${M.DAY.from} से चलती हुई` });
    const wa = arrow(wind, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "पवन" });
    ups.push(c => {
      const u = M.U(c), t = M.tempAt(c), h = yOf(t) - T0;
      liq.scale.y = h; liq.position.set(x0 - 4, T0 + h / 2, 0);
      const r = M.rainAt(c) / M.DAY.rain * 0.9 + 0.001; water.scale.y = r; water.position.set(x0 - 1.4, r / 2 + 0.02, 0);
      vane.rotation.y = M.vaneDeg(c) * D2R; cups.rotation.y = 2 * Math.PI * c * M.CUPS_TURN;
      const cx = -8 + 16 * u; cl.position.set(x0 + cx, 7.2, -0.5); cl.scale.setScalar(ends(u, 0.1) + 0.001);
      const rn = M.raining(c);
      drops.forEach(D => { const t2 = M.frac(c / 0.75 + D.i / 8); D.m.position.set(x0 + cx - 1 + 0.28 * D.i, 6.6 - 6.4 * t2, -0.5 + 0.2 * (D.i % 3)); D.m.visible = rn > 0.5 && t2 < 0.96; });
      setArrow(wa, V(x0 - 6, 6, 1.4), V(2.2, 0, 0));
    });
    labels.push(lab('', () => V(x0 - 4, T0 + TH + 0.7, 0), "vec red", () => `${Math.round(M.tempAt(now))} °F`),
      lab('', () => V(x0 - 1.4, GH + 0.5, 0), "vec blue", () => `${M.rainAt(now).toFixed(1)} in`),
      mark('thermometer', () => V(x0 - 4, -0.5, 1.5), 'tick'), mark("वर्षामापी", () => V(x0 - 1.4, -0.5, 1.5), 'tick'),
      mark("पवन-दिशा सूचक", () => V(x0 + 2.5, 5.8, 0), 'tick'), mark('anemometer', () => V(x0 + 4.2, 3.9, 0), 'tick'),
      mark("हवा पश्चिम से", () => V(x0 - 5, 6.6, 1.4), 'tick'));
  }

  // ---------- 3.2 a year of rain in Chicago: one bar per month, drawn month by month ----------
  {
    const x0 = ST.year, W = 1.1, S = 1.4;       // bar spacing; S figure units per inch of rain
    const ax = asm('axis2', root, { title: "आलेख", sub: "नीचे महीने, बगल में बारिश के इंच" });
    part(ax, box(12 * W + 0.6, 0.06, 1.2, 0.01), { pal: 'ink', tone: 'mid', pos: [x0, -0.03, 0], name: "अक्ष" });
    part(ax, box(0.06, 5 * S + 0.3, 0.06, 0.01), { pal: 'ink', tone: 'mid', pos: [x0 - 6 * W - 0.3, (5 * S + 0.3) / 2, -0.6], name: "अक्ष" });
    for (let i = 1; i <= 5; i++) part(ax, box(12 * W + 0.6, 0.02, 0.02, 0.005), { pal: 'dark', tone: 'faint', pos: [x0, i * S, -0.6], name: "ग्रिड रेखा" });
    const bg = asm('bars2', root, { title: "हर महीने की बारिश", sub: "शिकागो की सामान्य वर्षा, 1991–2020 (NWS)" });
    const bs = M.PRECIP.map((p, i) => bar(bg, x0 + (i - 5.5) * W, { w: 0.8, d: 0.8, pal: 'blue', name: `${M.MONTHS[i]} बारिश` }));
    const mg = asm('month2', root, { title: "जो महीना अभी बन रहा है", sub: "साल के हर महीने के लिए एक दंड" });
    const hl = bar(mg, x0, { w: 0.86, d: 0.86, pal: 'red', name: "इस महीने" });
    ups.push(c => { const k = M.drawn(c), m = M.monthAt(c);
      bs.forEach((b, i) => { setBar(b, i < k ? M.PRECIP[i] * S : 0.001); b.visible = i < k; });
      hl.visible = k >= 0; setBar(hl, M.PRECIP[m] * S); hl.position.x = x0 + (m - 5.5) * W; });
    M.MONTHS.forEach((n, i) => labels.push(mark(n, () => V(x0 + (i - 5.5) * W, -0.45, 0.6), 'tick')));
    for (let i = 1; i <= 5; i++) labels.push(mark(`${i} in`, () => V(x0 - 6 * W - 1.0, i * S, -0.6), 'tick'));
    labels.push(lab('', () => M.drawn(now) >= 0 ? V(x0 + (M.monthAt(now) - 5.5) * W, M.PRECIP[M.monthAt(now)] * S + 0.5, 0) : null, "vec red", () => `${M.PRECIP[M.monthAt(now)].toFixed(2)} in`),
      mark("शिकागो: हर महीने की बारिश और बर्फ़", () => V(x0, 5 * S + 1.2, 0), 'board'));
  }

  // ---------- 3.3 a globe banded by climate, turning ----------
  {
    const x0 = ST.globe, R = 4;
    const band = (key, title, sub, pal, a, b) => { const g = asm(key, root, { title, sub });
      return part(g, new THREE.SphereGeometry(R, 64, 24, 0, Math.PI * 2, a * D2R, (b - a) * D2R), { pal, tone: 'mid', pos: [x0, 0, 0], name: title }); };
    const parts = [
      band('tropics3', "उष्णकटिबंधीय क्षेत्र", "भूमध्य रेखा के पास: पूरे साल गरम", 'red', M.POLAR, 180 - M.POLAR),
      band('northT3', "शीतोष्ण क्षेत्र (उत्तर)", "गरम गर्मियाँ, ठंडी सर्दियाँ: संयुक्त राज्य का ज़्यादातर हिस्सा", 'paper', M.TILT, M.POLAR),
      band('southT3', "शीतोष्ण क्षेत्र (दक्षिण)", "गरम गर्मियाँ, ठंडी सर्दियाँ", 'paper', 180 - M.POLAR, 180 - M.TILT),
      band('northP3', "ध्रुवीय क्षेत्र (उत्तर)", "आर्कटिक: पूरे साल ठंडा", 'blue', 0, M.TILT),
      band('southP3', "ध्रुवीय क्षेत्र (दक्षिण)", "अंटार्कटिका: सबसे ठंडा, सबसे हवादार, सबसे सूखा महाद्वीप", 'blue', 180 - M.TILT, 180),
    ];
    parts.forEach(m => { m.userData.home = null; });
    const sg = asm('sun3', root, { title: "सूर्य का प्रकाश", sub: "वहाँ सबसे तेज़ जहाँ सीधी पड़ती है, भूमध्य रेखा के पास" });
    for (const lat of [0, 30, 60]) setArrow(arrow(sg, 'dark', { r: 0.035, head: 0.22, headR: 0.09, name: "सूर्य का प्रकाश" }), V(x0 - R * Math.cos(lat * D2R) - 3.2, R * Math.sin(lat * D2R), 0), V(2.8, 0, 0));
    ups.push(c => { const a = 2 * Math.PI * M.SPIN_TURNS * M.U(c); parts.forEach(m => { m.rotation.y = a; }); });
    labels.push(mark('tropical', () => V(x0 + R + 1.4, 0, 0), 'mark'), mark('temperate', () => V(x0 + R * 0.86 + 1.4, R * 0.6, 0), 'mark'),
      mark('polar', () => V(x0 + 1.6, R + 0.6, 0), 'mark'), mark('temperate', () => V(x0 + R * 0.86 + 1.4, -R * 0.6, 0), 'mark'),
      mark('polar', () => V(x0 + 1.6, -R - 0.6, 0), 'mark'), mark('sunlight', () => V(x0 - R - 3, 0.5, 0), 'tick'));
  }

  // ---------- 3.4 a river town: a levee holds back the flood; a lightning rod takes the strike ----------
  {
    const x0 = ST.hazard, D = 5;
    const ld = asm('land4', root, { title: "कस्बे की ज़मीन", sub: "नदी के किनारे की नीची ज़मीन" });
    part(ld, box(9, 0.6, D, 0.02), { pal: 'base', tone: 'lo', pos: [x0 + 2.5, -0.3, 0], name: "भूमि" });
    part(ld, box(5, 0.4, D, 0.02), { pal: 'base', tone: 'lo', pos: [x0 - 5, -1.4, 0], name: "नदी की तलहटी" });
    const rv = asm('river4', root, { title: "नदी", sub: "कई दिन की भारी बारिश के बाद वह चढ़ जाती है" });
    const river = mover(rv, box(4.9, 1, D - 0.1, 0.02), { pal: 'blue', tone: 'mid', name: "नदी का पानी", mat: ghost('blue', 0.55) });
    const lv = asm('levee4', root, { title: "एक तटबंध", sub: "मिट्टी की एक लंबी दीवार जो बाढ़ वाली नदी को कस्बे से दूर रखती है" });
    part(lv, slab([[-1.4, -1.2], [1.4, -1.2], [0.4, 1.2], [-0.4, 1.2]], D), { pal: 'paper', tone: 'mid', pos: [x0 - 1.4, 0, 0], name: "तटबंध" });
    const hs = asm('house4', root, { title: "एक घर", sub: "तटबंध से सूखा, चालक से सुरक्षित" });
    part(hs, box(2.4, 1.8, 2, 0.02), { pal: 'paper', tone: 'mid', pos: [x0 + 3, 0.9, 0], name: "हाउस" });
    part(hs, slab([[-1.4, 0], [1.4, 0], [0, 1.1]], 2.1), { pal: 'dark', tone: 'mid', pos: [x0 + 3, 1.8, 0], name: "छत" });
    const rd = asm('rod4', root, { title: "एक तड़ित चालक", sub: "छत पर एक धातु की छड़, जिसका तार नीचे ज़मीन में जाता है" });
    part(rd, cyl(0.04, 1.2, 8), { pal: 'ink', tone: 'hi', pos: [x0 + 3, 3.4, 0], name: "तड़ित चालक" });
    tube(rd, [V(x0 + 3, 2.9, 0), V(x0 + 4.4, 1.8, 0.1), V(x0 + 4.3, 0.2, 1.05), V(x0 + 4.3, -0.6, 1.05)], { r: 0.03, pal: 'ink', tone: 'mid', name: "भू-तार" });
    const bl = asm('bolt4', root, { title: "बिजली", sub: "बिजली घर पर नहीं, ऊँची छड़ पर गिरती है, और सुरक्षित रूप से ज़मीन में चली जाती है" });
    const bolt = tube(bl, [V(x0 + 1.6, 9, 0), V(x0 + 3.4, 7.4, 0), V(x0 + 2.4, 6.2, 0), V(x0 + 3.3, 4.8, 0), V(x0 + 3, 4.0, 0)], { r: 0.07, pal: 'red', tone: 'hi', name: "बिजली की कौंध" });
    const sc = asm('storm4', root, { title: "एक तूफ़ानी बादल", sub: "भारी बारिश और बिजली" });
    cloud(sc, { s: 1.6, name: "तूफ़ानी बादल" }).position.set(x0 + 1, 9.4, -0.5);
    ups.push(c => { const f = M.flood(c), h = 1.0 + 1.6 * f; river.scale.y = h; river.position.set(x0 - 5, -1.2 + h / 2, 0); bolt.visible = M.strike(c); });
    labels.push(mark('levee', () => V(x0 - 1.4, 1.8, D / 2), 'mark'), mark('river', () => V(x0 - 5, -1.6, D / 2 + 0.4), 'tick'),
      mark("तड़ित चालक", () => V(x0 + 3.6, 4.3, 0), 'tick'), mark('flood', () => M.flood(now) > 0.8 ? V(x0 - 5, 1.2, D / 2) : null, "vec blue"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
