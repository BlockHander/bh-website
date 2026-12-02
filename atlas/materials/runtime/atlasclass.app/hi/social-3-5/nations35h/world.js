// The figure: a map of North America's culture areas (../maps.js), then a paper diorama for each way of life, the ground
// in the xz plane. Colour code: red is what the page reads (the area named, the crop or animal a people lived by, the
// home and its builders' work); blue is water and the second thing (beans in the garden, the river and its salmon, a
// nation's capital today); the rest paper. Every number and place comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, V } from '../engine/parts.js';
import { hexMap, pawn, house } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { areas: 0, woodlands: 50, plains: 80, southwest: 110, northwest: 140 };
const W = 32, CROP = [-130, -64, 24, 54];
export function mapPt(which, lon, lat) {
  const m = MAPS.na, cosR = Math.cos(m.ref * Math.PI / 180), k = W / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST[which] + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const loose = m => { m.userData.home = null; return m; };
const ground = (g, x, w, d, name) => part(g, box(w, 0.12, d, 0.03), { pal: 'board', tone: 'faint', name, pos: [x, -0.06, 0] });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, today = 0;

  // ---------- cover and 3.5: the culture areas, one lit at a time; today, three nations' capitals ----------
  {
    const g = asm('namap', root, { title: "उत्तरी अमेरिका", sub: "सैकड़ों मूल निवासी राष्ट्रों का घर" });
    const map = hexMap(g, 'na', { at: [ST.areas, 0, 0], width: W, crop: CROP });
    const ag = asm('area', root, { title: "एक संस्कृति क्षेत्र", sub: "ऐसे राष्ट्र जिनकी ज़मीन ने उन्हें एक जैसी जीवन-शैली दी" });
    const A = new Map(map.tiles.map(t => [t.i, M.areaOf(t)]));
    const grey = map.layer(g, { where: t => A.get(t.i), pal: 'base', lift: 0.1, grow: 0, name: "संस्कृति क्षेत्र" });
    const red = map.layer(ag, { where: t => A.get(t.i), pal: 'red', lift: 0.45, grow: 0, name: "संस्कृति क्षेत्र" });
    const tg = asm('today', root, { title: "आज के मूल निवासी राष्ट्र", sub: `संयुक्त राज्य द्वारा मान्यता प्राप्त ${M.TRIBES} जनजातियाँ` });
    const pins = M.CAPS.map(([n, , lo, la]) => { const p = map.pin(tg, lo, la, { pal: 'blue', s: 2.4, name: n }); p.children.forEach(loose); return p; });
    let last = '';
    ups.push((c, look) => {
      today = look.today ?? 0;
      const key = today > 0.5 ? '' : M.AREAS[M.areaAt(c)].key;
      if (key !== last) { last = key; grey.set(t => A.get(t.i) && A.get(t.i) !== key ? 1 : 0); red.set(t => A.get(t.i) === key ? 1 : 0); }
      pins.forEach((p, i) => { p.visible = today > 0.5; p.scale.setScalar(i === M.capAt(c) ? 1.4 : 1); });
      map.flush();
    });
    M.AREAS.forEach((a, i) => labels.push(mark(a.name, () => today > 0.5 ? null : map.P(...a.at, i === M.areaAt(now) ? 0.9 : 0.4), 'board')));
    M.CAPS.forEach(([n, , lo, la], i) => labels.push(mark(n, () => today > 0.5 ? map.P(lo, la, i === M.capAt(now) ? 1.8 : 1.3) : null, "vec blue")));
    labels.push(mark("प्रशांत महासागर", () => map.P(-127, 37, 0.1)), mark("अटलांटिक महासागर", () => map.P(-68, 35, 0.1)));
  }

  // ---------- 3.1 Eastern Woodlands: a longhouse and a Three Sisters garden ----------
  {
    const X = ST.woodlands, g = asm('longhouse', root, { title: "एक हौडेनोसौनी लंबा घर", sub: "एक कुल के कई परिवार एक छत के नीचे" });
    ground(g, X, 12, 8, "जंगल का खुला स्थान");
    // the arched roof: a cylinder along the house, its lower half hidden in the walls
    const roof = new THREE.CylinderGeometry(1.1, 1.1, 5, 24).rotateZ(Math.PI / 2).scale(1, 0.85, 1);
    part(g, box(5, 0.8, 2.2, 0.05), { pal: 'paper', tone: 'mid', name: "लंबे घर की दीवारें (एल्म की छाल)", pos: [X - 2.4, 0.4, -1.4] });
    part(g, roof, { pal: 'paper', tone: 'mid', name: "लंबे घर की छत (एल्म की छाल)", pos: [X - 2.4, 0.8, -1.4], ex: [0, 0.6, 0] });
    for (const dx of [-2.52, 2.52]) part(g, box(0.06, 0.6, 0.5, 0.01), { pal: 'dark', tone: 'mid', name: "दरवाज़ा", pos: [X - 2.4 + dx, 0.3, -1.4] });
    for (let i = 0; i < 4; i++) part(g, box(0.25, 0.08, 0.25, 0.01), { pal: 'dark', tone: 'mid', name: "धुआँ निकलने का छेद", pos: [X - 4 + i * 1.07, 1.72, -1.4] });
    for (const [dx, dz] of [[-4.6, 1.2], [-3.9, 1.6], [-0.6, 0.8]]) pawn(g, { s: 2.2, name: "हौडेनोसौनी लोग" }).position.set(X + dx, 0, dz);
    for (const [dx, dz] of [[-5.5, -3.4], [-4.5, -3.6], [5.3, -3.4], [4.8, 3.3]]) part(g, new THREE.ConeGeometry(0.45, 1.6, 12), { pal: 'paper', tone: 'lo', name: "वन", pos: [X + dx, 0.8, dz] });
    const ss = asm('sisters', root, { title: "तीन बहनें", sub: "मक्का, फलियाँ और कद्दू साथ-साथ बोए गए" });
    const grow = [];
    for (let i = 0; i < 6; i++) {
      const mx = X + 1.2 + (i % 3) * 1.4, mz = -0.6 + Math.floor(i / 3) * 1.6;
      part(ss, new THREE.SphereGeometry(0.45, 16, 8, 0, 2 * Math.PI, 0, Math.PI / 2).scale(1, 0.4, 1), { pal: 'paper', tone: 'lo', name: "टीला", pos: [mx, 0, mz] });
      const cornM = loose(part(ss, cyl(0.05, 1, 8), { pal: 'red', tone: 'hi', name: "मक्का", pos: [mx, 0, mz] }));
      const ear = loose(part(ss, new THREE.SphereGeometry(0.08, 10, 8).scale(1, 2.2, 1), { pal: 'red', tone: 'hi', name: "मक्का", pos: [mx + 0.08, 0, mz] }));
      const beans = Array.from({ length: 4 }, () => loose(part(ss, new THREE.TorusGeometry(0.08, 0.025, 6, 16), { pal: 'blue', tone: 'hi', name: "फलियाँ", rot: [Math.PI / 2, 0, 0] })));
      const sq = [0, 1, 2].map(k => loose(part(ss, new THREE.SphereGeometry(0.2, 14, 10).scale(1, 0.6, 1), { pal: 'paper', tone: 'mid', name: "कद्दू" })));
      grow.push(c => {
        const h = 1.8 * M.corn(c), b = M.beans(c), s = M.squash(c);
        cornM.scale.y = Math.max(h, 0.001); cornM.position.y = h / 2; cornM.visible = h > 0.02;
        ear.position.y = h * 0.6; ear.visible = h > 1.2;
        beans.forEach((r, k) => { const y = (k + 1) / 5 * h * b; r.position.set(mx, y, mz); r.visible = b > (k + 1) / 5 && h > 0.05; });
        sq.forEach((m, k) => { const a = k * 2.1 + i; m.position.set(mx + 0.55 * s * Math.cos(a), 0.1, mz + 0.55 * s * Math.sin(a)); m.scale.setScalar(Math.max(s, 0.001)); m.visible = s > 0.02; });
      });
    }
    ups.push(c => grow.forEach(f => f(c)));
    labels.push(mark('longhouse', () => V(X - 2.4, 2.6, -1.4)), mark('corn', () => V(X + 1.2, 2.2, -0.6), "vec red"), mark('beans', () => M.beans(now) > 0.3 ? V(X + 2.6, 1.2, -0.6) : null, "vec blue"),
      mark('squash', () => M.squash(now) > 0.3 ? V(X + 4.3, 0.4, 1.4) : null));
  }

  // ---------- 3.2 Great Plains: tipis, and a bison herd crossing the grass ----------
  {
    const X = ST.plains, g = asm('camp', root, { title: "एक लकोटा पड़ाव", sub: "टिपी जिन्हें समेटकर ले जाया जा सकता था" });
    ground(g, X, 13, 8, "घास का मैदान");
    for (const [dx, dz, s] of [[-4.5, -1.8, 1], [-3, -2.6, 0.85], [-4.2, -0.2, 0.8]]) {
      part(g, new THREE.ConeGeometry(0.8 * s, 2 * s, 20, 1, true), { pal: 'paper', tone: 'mid', name: "टिपी (बाइसन की खाल)", pos: [X + dx, s, dz] });
      for (let k = 0; k < 5; k++) { const a = k * 2 * Math.PI / 5; part(g, cyl(0.02, 0.7 * s, 6), { pal: 'dark', tone: 'mid', name: "टिपी के खंभे", pos: [X + dx + 0.08 * Math.cos(a), 2.15 * s, dz + 0.08 * Math.sin(a)], rot: [0.3 * Math.sin(a), 0, -0.3 * Math.cos(a)] }); }
    }
    const bg = asm('bison', root, { title: "बाइसन का झुंड", sub: "भोजन, कपड़े, आश्रय और औज़ार" });
    const herd = Array.from({ length: M.HERD }, (_, i) => {
      const b = new THREE.Group(); bg.add(b);
      loose(part(b, box(0.9, 0.5, 0.42, 0.12), { pal: 'red', tone: 'mid', name: "बाइसन", pos: [0, 0.55, 0] }));
      loose(part(b, box(0.42, 0.62, 0.46, 0.12), { pal: 'red', tone: 'mid', name: "बाइसन", pos: [0.32, 0.68, 0] }));
      loose(part(b, box(0.22, 0.3, 0.26, 0.06), { pal: 'red', tone: 'mid', name: "बाइसन", pos: [0.62, 0.5, 0] }));
      for (const [lx, lz] of [[-0.3, -0.12], [-0.3, 0.12], [0.25, -0.12], [0.25, 0.12]]) loose(part(b, cyl(0.05, 0.36, 6), { pal: 'dark', tone: 'mid', name: "बाइसन", pos: [lx, 0.18, lz] }));
      b.userData.o = [(i % 3) * 1.1 + (i * 0.37 % 0.5), -0.6 + Math.floor(i / 3) * 1.1]; b.scale.setScalar(0.9 + 0.1 * (i % 2));
      return b;
    });
    const rider = asm('rider', root, { title: "घोड़े पर सवार एक व्यक्ति", sub: "घोड़े स्पेनी उपनिवेशों से उत्तर आए" });
    const hr = new THREE.Group(); rider.add(hr);
    loose(part(hr, box(0.8, 0.4, 0.3, 0.1), { pal: 'paper', tone: 'mid', name: "घोड़ा", pos: [0, 0.7, 0] }));
    loose(part(hr, box(0.2, 0.45, 0.2, 0.06), { pal: 'paper', tone: 'mid', name: "घोड़ा", pos: [0.45, 0.95, 0] }));
    for (const [lx, lz] of [[-0.3, -0.1], [-0.3, 0.1], [0.3, -0.1], [0.3, 0.1]]) loose(part(hr, cyl(0.04, 0.5, 6), { pal: 'paper', tone: 'mid', name: "घोड़ा", pos: [lx, 0.25, lz] }));
    pawn(hr, { pal: 'blue', s: 2, name: "सवार" }).position.set(0, 0.9, 0);
    ups.push(c => {
      const u = M.herd(c), dir = Math.sin(2 * Math.PI * M.U(c)) >= 0 ? 0 : Math.PI;
      herd.forEach((b, i) => { b.position.set(X - 2.2 + 5.2 * u + b.userData.o[0], 0, 1.6 + b.userData.o[1] + 0.08 * Math.sin(9 * u + i)); b.rotation.y = dir; });
      hr.position.set(X - 3.6 + 5.2 * u, 0, 3.2); hr.rotation.y = dir;
    });
    labels.push(mark('tipis', () => V(X - 4, 2.8, -1.8)), mark('bison', () => V(X - 1 + 5.2 * M.herd(now), 1.8, 1.0), "vec red"));
  }

  // ---------- 3.3 Southwest: a pueblo of stepped adobe stories, and a Diné hogan ----------
  let ladderTop = [];
  {
    const X = ST.southwest, g = asm('pueblo', root, { title: "एक प्वेब्लो", sub: "अडोबी के घर, मंज़िलों में एक के ऊपर एक" });
    ground(g, X, 12, 8, "मरुस्थल");
    const w = 5, d = 3, h = 0.9;
    for (let k = 0; k < M.STORIES; k++) part(g, box(w - k * 1.4, h, d - k * 0.7, 0.04), { pal: 'red', tone: 'mid', name: `मंज़िल ${k + 1} (अडोबी)`, pos: [X - 1.4 + k * 0.7, h * (k + 0.5), -1.2 - k * 0.35], ex: [0, 0.3 * k, 0] });
    for (let k = 0; k < M.STORIES; k++) for (let j = 0; j < 3 - k; j++) part(g, box(0.3, 0.45, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: "द्वार", pos: [X - 2.9 + k * 0.7 + j * 1.3 + 0.6, h * k + 0.3, -1.2 - k * 0.35 + (d - k * 0.7) / 2 + 0.02] });
    // a ladder up each story's front edge
    const lad = (x, z, y0) => { const lg = new THREE.Group(); lg.position.set(x, y0, z); g.add(lg); for (const dx of [-0.15, 0.15]) part(lg, cyl(0.025, 1.4, 6), { pal: 'dark', tone: 'mid', name: "सीढ़ी", pos: [dx, 0.7, 0], rot: [-0.2, 0, 0] }); for (let r = 0; r < 4; r++) part(lg, cyl(0.02, 0.3, 6), { pal: 'dark', tone: 'mid', name: "सीढ़ी", pos: [0, 0.25 + r * 0.32, -0.05 * r], rot: [0, 0, Math.PI / 2] }); };
    ladderTop = Array.from({ length: M.STORIES }, (_, k) => [X + 0.4 - 0.5 * k, -1.2 - k * 0.35 + (d - k * 0.7) / 2 + 0.2, h * k]);
    ladderTop.forEach(([x, z, y]) => lad(x, z, y));
    const cl = asm('climber', root, { title: "छत पर चढ़ना", sub: "छतें कमरे और काम की जगह भी थीं" });
    const p = pawn(cl, { pal: 'blue', s: 2.2, name: "प्वेब्लो का एक व्यक्ति" }); p.children.forEach(loose);
    for (let i = 0; i < 6; i++) part(g, box(4.6, 0.05, 0.3, 0.02), { pal: 'paper', tone: 'lo', name: "मक्के का खेत", pos: [X + 0.2, 0.03, 1.6 + i * 0.45] });
    const hg = asm('hogan', root, { title: "एक दिने (नवाजो) होगन", sub: "लट्ठों और मिट्टी का गोल घर, दरवाज़ा पूर्व की ओर" });
    part(hg, cyl(0.9, 0.7, 8), { pal: 'paper', tone: 'mid', name: "होगन", pos: [X + 4.2, 0.35, -1.5] });
    part(hg, new THREE.ConeGeometry(1.0, 0.6, 8), { pal: 'paper', tone: 'mid', name: "होगन की छत", pos: [X + 4.2, 1.0, -1.5], ex: [0, 0.4, 0] });
    part(hg, box(0.05, 0.45, 0.35, 0.01), { pal: 'dark', tone: 'mid', name: "दरवाज़ा (पूर्व की ओर)", pos: [X + 5.1, 0.25, -1.5] });
    ups.push(c => {
      const s = M.climb(c), k = Math.min(M.STORIES - 1, Math.floor(s)), f = s - k, [x, z, y] = ladderTop[k];
      p.position.set(x, y + h * f, z + 0.15 - 0.3 * f);
    });
    labels.push(mark('pueblo', () => V(X - 1.4, 3.4, -1.2)), mark('ladder', () => V(ladderTop[0][0] + 0.6, 0.9, ladderTop[0][1])), mark('hogan', () => V(X + 4.2, 1.8, -1.5)), mark('corn', () => V(X + 2.8, 0.3, 4.2)));
  }

  // ---------- 3.4 Northwest Coast: a plank house, a totem pole, salmon running upriver, a cedar canoe ----------
  {
    const X = ST.northwest, g = asm('plankhouse', root, { title: "देवदार के तख़्तों का एक घर", sub: "कई परिवारों के लिए काफ़ी बड़ा" });
    ground(g, X, 13, 8, "किनारा");
    const hs = house(g, { w: 3.6, d: 2.6, h: 1.1, name: "तख़्तों का घर (देवदार)", roof: 'paper' }); hs.position.set(X - 2.6, 0, -2);
    for (let i = 0; i < 8; i++) part(g, box(0.02, 1.05, 0.04, 0.005), { pal: 'dark', tone: 'lo', name: "देवदार के तख़्ते", pos: [X - 4.2 + i * 0.45, 0.55, -0.69] });
    const tp = asm('totem', root, { title: "एक टोटेम खंभा", sub: "किसी परिवार का इतिहास बताने के लिए तराशा गया" });
    for (let k = 0; k < 5; k++) part(tp, cyl(0.3 - k * 0.02, 0.6, 16), { pal: 'red', tone: 'mid', name: "टोटेम खंभा", pos: [X + 0.2, 0.3 + k * 0.62, -1.8] });
    part(tp, box(1.6, 0.1, 0.3, 0.02), { pal: 'red', tone: 'mid', name: "टोटेम खंभा (पंख)", pos: [X + 0.2, 3.0, -1.8] });
    const rv = asm('salmon', root, { title: "सैल्मन की दौड़", sub: "हर साल सैल्मन अंडे देने के लिए नदियों में ऊपर की ओर तैरती हैं" });
    part(rv, box(13, 0.04, 1.4, 0.02), { pal: 'blue', tone: 'lo', name: "नदी", pos: [X, 0.02, 1.8] });
    const fish = Array.from({ length: M.SALMON }, () => loose(part(rv, new THREE.SphereGeometry(1, 12, 8).scale(0.32, 0.1, 0.1), { pal: 'blue', tone: 'hi', name: "सैल्मन" })));
    const cn = asm('canoe', root, { title: "देवदार की एक डोंगी", sub: "एक विशाल पेड़ से तराशी गई" });
    const boat = new THREE.Group(); cn.add(boat);
    loose(part(boat, new THREE.SphereGeometry(1, 24, 10, 0, 2 * Math.PI, Math.PI / 2, Math.PI / 2).scale(1.2, 0.25, 0.25), { pal: 'paper', tone: 'mid', name: "डोंगी", pos: [0, 0.22, 0] }));
    for (const dx of [-0.5, 0, 0.5]) pawn(boat, { s: 1.6, name: "चप्पू चलाने वाले" }).position.set(dx, 0.1, 0);
    ups.push(c => {
      fish.forEach((m, i) => { const u = M.salmon(c, i); m.position.set(X + 6 - 12 * u, 0.12 + 0.25 * Math.max(0, Math.sin(Math.PI * (u * 12 % 1))), 1.5 + 0.5 * ((i * 0.37) % 1)); });
      boat.position.set(X - 4 + 6 * M.canoe(c), 0, 2.0);
    });
    labels.push(mark("तख़्तों का घर", () => V(X - 2.6, 2.6, -2)), mark("टोटेम खंभा", () => V(X + 0.2, 3.6, -1.8), "vec red"), mark('salmon', () => V(X + 4.5, 0.6, 1.3), "vec blue"));
  }

  return { labels, update(s, look) { now = s.c; for (const u of ups) u(s.c, look); } };
}
