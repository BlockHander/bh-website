// The figure for Islam, Africa and the Americas: one scene per idea along +x, the camera flying between them.
// Colour code. Dar al-Islam (cover, 9.1, 9.2): red the lands under Muslim rule as the years pass, and the Hijra's route.
// The Sahara (9.3): red gold going north, blue salt going south. Mali (9.4): red Mali spreading, and Mansa Musa's
// pilgrimage; blue Ghana before it. The Americas (9.5, 9.7): dark the Maya, blue the Aztec, red the Inca and their road.
// Tenochtitlan (9.6): red the chinampas being built, blue the lake. Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, shadeMat, V } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, mark, mover, sc, homeless, smooth, frac, tiers, rng } from '../ancient.js';
import * as M from './model.js';

export const ST = { islam: 0, sahara: 50, am: 98, city: 140 };
const MAP = { islam: { key: 'islam', w: 34, crop: [-12, 80, 5, 48] }, sahara: { key: 'africa', w: 30, crop: [-20, 42, 5, 37] }, am: { key: 'americas', w: 22, crop: [-118, -60, -38, 32] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);
const TAU = 2 * Math.PI;
const face = (o, a, b) => { o.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); };

// a camel facing +x: body, legs, neck and head, one hump, a load slung on each side
function camel(parent, { load = 'red', loadName = "भार", s = 1 } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const P = (geo, pos, rot, pal = 'paper', nm = "ऊँट") => part(g, geo, { pal, tone: 'mid', name: nm, pos, rot });
  P(box(0.42, 0.14, 0.14, 0.05), [0, 0.32, 0]);
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) P(cyl(0.02, 0.26, 6), [x * 0.15, 0.13, z * 0.045]);
  P(box(0.07, 0.24, 0.07, 0.02), [0.24, 0.42, 0], [0, 0, -0.55]);
  P(box(0.14, 0.07, 0.07, 0.02), [0.33, 0.53, 0]);
  P(new THREE.SphereGeometry(0.075, 14, 8, 0, TAU, 0, Math.PI / 2), [-0.01, 0.38, 0]);
  for (const z of [-0.095, 0.095]) P(box(0.15, 0.11, 0.05, 0.015), [-0.02, 0.31, z], null, load, loadName);
  g.scale.setScalar(s); return homeless(g);
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "भूमि" });
  let now = 0;

  // ---------- cover, 9.1, 9.2: Muslim rule spreads from Arabia ----------
  {
    const map = mapOf('islam', asm('islamland', root, { title: "दक्षिण-पश्चिम एशिया, उत्तरी अफ़्रीका और यूरोप", sub: "पहले ख़लीफ़ाओं की भूमि" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const rg = asm('rule', root, { title: "मुस्लिम शासन के अधीन भूमि", sub: "632 तक अरब; 750 तक स्पेन से सिंधु तक" });
    const lay = map.layer(rg, { pal: 'red', name: "मुस्लिम शासन के अधीन", where: t => M.SPREAD.some(s => s.where(t)) });
    const yOf = map.tiles.map(t => M.SPREAD.find(s => s.where(t))?.y);
    const hg = asm('hijra', root, { title: "हिजरा, 622", sub: "मुहम्मद और उनके अनुयायी मक्का से मदीना जाते हैं" });
    const hr = map.growRoute(hg, [M.PL.mecca, [39.2, 23], M.PL.medina], { pal: 'red', r: 0.07, lift: 0.25, name: "हिजरा", n: 60 });
    const cg = asm('cities', root, { title: "ख़लीफ़ाओं के नगर", sub: "मक्का और मदीना; दमिश्क, उमय्यद राजधानी; बग़दाद, अब्बासी राजधानी; कॉर्दोबा" });
    for (const k of ['mecca', 'medina', 'damascus', 'baghdad', 'cordoba']) map.pin(cg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.4 });
    const wg = asm('wisdom', root, { title: "बैतुल-हिकमत (House of Wisdom), बग़दाद", sub: "विद्वानों ने यूनानी, फ़ारसी और भारतीय ज्ञान का अनुवाद किया और उसे आगे बढ़ाया" });
    const books = Array.from({ length: 6 }, (_, i) => mover(wg, box(0.12, 0.42, 0.32, 0.01), { pal: i % 2 ? 'blue' : 'paper', tone: 'mid', name: "किताबें" }));
    labels.push(mark("मक्का ", () => P(...M.PL.mecca).add(V(0.5, 0, 0.4))), mark("मदीना", () => P(...M.PL.medina).add(V(0.7, 0, 0))), mark("दमिश्क ", () => P(...M.PL.damascus).add(V(-0.9, 0, 0))),
      mark("बग़दाद ", () => P(...M.PL.baghdad).add(V(0.9, 0, 0))), mark("कोर्दोबा", () => P(...M.PL.cordoba).add(V(0, 0, 0.6))), mark("Arabia", () => P(46, 19)), mark('Spain', () => P(-4, 41)), mark("फ़ारस", () => P(55, 32)));
    ups.push(s => {
      lay.set(t => yOf[t.i] ? M.islOn(yOf[t.i], s.c) : 0);
      hr.set(M.hijraU(s.c));
      const on = M.islOn(M.ABBASID.baghdad, s.c), b = P(...M.PL.baghdad, 0.1);
      books.forEach((m, i) => { const h = Math.min(Math.max(on * 6 - i, 0), 1); sc(m, h); m.position.set(b.x - 1.2 + i * 0.15, b.y + 0.21 * h, b.z + 0.7); });
      map.flush();
    });
  }

  // ---------- 9.3, 9.4: the Sahara's caravans; Ghana, then Mali and Mansa Musa ----------
  {
    const map = mapOf('sahara', asm('saharaland', root, { title: "पश्चिमी और उत्तरी अफ़्रीका", sub: "भूमध्य सागर और साहेल के बीच सहारा" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const gg = asm('ghana', root, { title: "घाना", sub: "पश्चिमी अफ़्रीका का पहला बड़ा व्यापारिक साम्राज्य, c. 1076 से पहले अपने चरम पर" });
    const ghana = map.layer(gg, { pal: 'blue', name: "घाना", where: t => M.inPoly(M.GHANA.poly, t.lon, t.lat), grow: 0 });
    const mg = asm('mali', root, { title: "माली", sub: `लगभग ${M.MALI.from} में सुंदियाता द्वारा स्थापित; मनसा मूसा के समय अपने चरम पर` });
    const mali = map.layer(mg, { pal: 'red', name: "माली", where: t => M.inPoly(M.MALI.poly, t.lon, t.lat), lift: 0.18 });
    const tg = asm('caravan', root, { title: "कारवाँ मार्ग", sub: "सिजिलमासा से तघाज़ा होते हुए टिम्बकटू: ऊँट से लगभग दो महीने" });
    const road = map.route(tg, M.TRADE.route, { pal: 'dark', tone: 'mid', r: 0.05, lift: 0.04, name: "कारवाँ मार्ग" });
    const goldG = asm('gold', root, { title: "सोना, उत्तर की ओर", sub: "घाना और माली के दक्षिण की खदानों से, उत्तरी अफ़्रीका और यूरोप तक" });
    const saltG = asm('salt', root, { title: "नमक, दक्षिण की ओर", sub: "तघाज़ा में पटियों में काटा जाता था; गर्म दक्षिण में जीवित रहने और खाना सुरक्षित रखने के लिए ज़रूरी" });
    const files = [0, 1].map(j => [0, 1, 2].map(() => camel(j ? saltG : goldG, { load: j ? 'blue' : 'red', loadName: j ? "सॉल्ट" : "सोना", s: 1.5 })));
    const pg = asm('places', root, { title: "व्यापारिक नगर", sub: "जहाँ कारवाँ शुरू और ख़त्म होते थे" });
    for (const k of ['sijilmasa', 'taghaza', 'timbuktu', 'koumbi', 'gao', 'cairo']) map.pin(pg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.3 });
    const hg = asm('musa', root, { title: `मनसा मूसा की हज यात्रा, ${M.MUSA.hajj}`, sub: "काहिरा होते हुए मक्का तक, इतने सोने के साथ कि काहिरा में उसकी क़ीमत गिर गई" });
    const musa = map.growRoute(hg, M.MUSA_ROUTE, { pal: 'red', r: 0.08, lift: 0.3, name: "मनसा मूसा का मार्ग", n: 160 });
    const who = homeless(pawn(hg, { pal: 'red', name: "मंसा मूसा ", s: 2.4 }));
    labels.push(mark("सहारा", () => P(5, 25)), mark("सिजिलमासा ", () => P(...M.PL.sijilmasa).add(V(1.2, 0, 0))), mark("तगाज़ा ", () => P(...M.PL.taghaza).add(V(1.1, 0, 0))),
      mark("टिम्बकटू ", () => P(...M.PL.timbuktu).add(V(0, 0, 0.6))), mark("Koumbi Saleh", () => P(...M.PL.koumbi).add(V(-1.0, 0, -0.4))), mark("गाओ ", () => P(...M.PL.gao).add(V(0.6, 0, 0.3))), mark("काहिरा", () => P(...M.PL.cairo).add(V(0, 0, -0.5))),
      mark("नाइजर नदी", () => P(-1, 13.6), 'tick'));
    ups.push((s, lk) => {
      const m = lk.mali || 0;
      ghana.all(1 - m);   // Ghana had faded before Mali rose
      mali.set(t => m * M.maliOn(t, s.c));
      const mu = m * M.musaU(s.c); musa.set(mu); musa.visible = musa.visible && m > 0.5;
      sc(who, mu > 0.01 && mu < 0.999 ? 1 : 0); if (who.visible) who.position.copy(musa.at(mu));
      files.forEach((f, j) => f.forEach((c, k) => {
        const u0 = frac(M.tradeU(s.c, j) - k * 0.025), u = j ? u0 : 1 - u0, a = (1 - m) * smooth(0, 0.06, u0) * (1 - smooth(0.94, 1, u0));
        sc(c, 1.5 * a); if (!c.visible) return;
        const p = road.curve.getPointAt(u), q = road.curve.getPointAt(Math.min(Math.max(u + (j ? 0.01 : -0.01), 0), 1));
        c.position.copy(p).add(V(j ? 0.25 : -0.25, 0, 0)); face(c, p, q);
      }));
      map.flush();
    });
  }

  // ---------- 9.5, 9.7: the Americas, 200–1560 CE: Maya, Aztec, Inca ----------
  {
    const map = mapOf('am', asm('amland', root, { title: "मेसोअमेरिका और दक्षिण अमेरिका", sub: "मेक्सिको से चिली तक" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const mg = asm('maya', root, { title: "माया", sub: `यूकाटान और ग्वाटेमाला के नगर-राज्य; शास्त्रीय काल c. ${M.MAYA.from}–${M.MAYA.classicEnd} CE` });
    const maya = map.layer(mg, { pal: 'dark', name: "माया नगर-राज्य", where: t => M.inPoly(M.MAYA.poly, t.lon, t.lat) });
    const ag = asm('aztec', root, { title: "एज़्टेक साम्राज्य", sub: `तेनोचतित्लान से, ${M.AZTEC.alliance}–${M.AZTEC.fall}` });
    const aztec = map.layer(ag, { pal: 'blue', name: "एज़्टेक साम्राज्य", where: t => M.inPoly(M.AZTEC.poly, t.lon, t.lat), lift: 0.16 });
    const ig = asm('inca', root, { title: "इंका साम्राज्य", sub: `कुज़्को से एंडीज़ के साथ-साथ, ${M.INCA.pachacuti}–${M.INCA.fall}` });
    const inca = map.layer(ig, { pal: 'red', name: "इंका साम्राज्य", where: t => M.inPoly(M.INCA.poly, t.lon, t.lat), lift: 0.16 });
    const rg = asm('road', root, { title: "इंका सड़क", sub: `लगभग ${M.INCA.roadKm.toLocaleString('en-US')} km सड़कें, रस्सी के पुलों और विश्राम-गृहों के साथ` });
    const road = map.growRoute(rg, [[-78.5, 0.2], [-79, -5], [-77.5, -9], [-74.2, -13.2], [-71.97, -13.53], [-69, -16.5], [-66.5, -21], [-66, -26], [-68.5, -31], [-70.6, -33.4]], { pal: 'red', r: 0.06, lift: 0.3, name: "इंका सड़क", n: 120 });
    const cg = asm('amcities', root, { title: "राजधानियाँ ", sub: "टिकाल (माया), तेनोचतित्लान (एज़्टेक), कुज़्को (इंका)" });
    for (const k of ['tikal', 'tenochtitlan', 'cuzco']) map.pin(cg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.2 });
    labels.push(mark("माया", () => P(-88.5, 19.5)), mark("एज़्टेक", () => P(-103, 23)), mark("इंका", () => P(-80, -18)), mark("टिकाल", () => P(...M.PL.tikal).add(V(0.6, 0, 0.3)), 'tick'),
      mark("तेनोच्तित्लान", () => P(...M.PL.tenochtitlan).add(V(-0.9, 0, 0.3)), 'tick'), mark("कुस्को", () => P(...M.PL.cuzco).add(V(0.7, 0, 0)), 'tick'), mark("एंडीज़", () => P(-64, -27), 'tick'));
    ups.push(s => {
      maya.set(t => M.mayaOn(t, s.c)); aztec.set(t => M.aztecOn(t, s.c)); inca.set(t => M.incaOn(t, s.c));
      const y = M.amYear(s.c); road.set(smooth(M.INCA.pachacuti, M.INCA.height, y) * (1 - smooth(0.94, 0.99, M.amU(s.c))));
      map.flush();
    });
  }

  // ---------- 9.6 Tenochtitlan: an island city in a lake, ringed by chinampas ----------
  {
    const X = ST.city, R0 = 2.6;
    const lg = asm('lake', root, { title: "तेक्सकोको झील", sub: "मेक्सिको की घाटी की एक उथली झील" });
    part(lg, box(17, 0.12, 12, 0.03), { pal: 'blue', tone: 'lo', name: "तेक्सकोको झील", pos: [X, -0.06, 0], mat: shadeMat('blue', { opacity: 0.35 }) });
    const ig = asm('island', root, { title: "तेनोच्तित्लान", sub: `लगभग ${M.AZTEC.founded} में एक द्वीप पर स्थापित; 1519 तक शायद 200,000 या उससे ज़्यादा लोग` });
    part(ig, cyl(R0, 0.2, 48), { pal: 'paper', tone: 'mid', name: "द्वीप", pos: [X, 0.1, 0] });
    for (const [dx, dz, w, d] of [[-5.2, 0, 6.2, 0.4], [0, 3.9, 0.4, 3.2], [0, -3.9, 0.4, 3.2]]) part(ig, box(w, 0.16, d, 0.02), { pal: 'base', tone: 'mid', name: "पुल-सड़क", pos: [X + dx, 0.08, dz] });
    const r = rng(77);
    for (let i = 0; i < 16; i++) { const a = r() * TAU, d = 1.1 + r() * 1.2; part(ig, box(0.32, 0.22, 0.32, 0.01), { pal: 'paper', tone: 'mid', name: "घर", pos: [X + Math.cos(a) * d, 0.31, Math.sin(a) * d] }); }
    const tg = asm('templo', root, { title: "महान मंदिर", sub: "ऊपर दो पूजास्थलों वाला सीढ़ीदार पिरामिड, वर्षा और युद्ध के देवताओं के लिए" });
    const tp = tiers(tg, { n: 4, w0: 1.3, w1: 0.6, h: 0.22, pal: 'paper', name: "महान मंदिर" }); tp.group.position.set(X, 0.2, 0);
    for (const dx of [-0.15, 0.15]) part(tg, box(0.22, 0.2, 0.3, 0.01), { pal: 'base', tone: 'mid', name: "मंदिर-संपुट", pos: [X + dx, 0.2 + tp.top + 0.1, 0] });
    // chinampas: long plots built out into the lake in rings round the island
    const cg = asm('chinampas', root, { title: "चिनाम्पा", sub: "झील की मिट्टी और पौधों से बने खेत, जिन्हें बुनी हुई बाड़ें और पेड़ थामे रखते हैं" });
    const plots = [], plantG = new THREE.ConeGeometry(0.07, 0.3, 6); plantG.translate(0, 0.15, 0);
    for (let i = 0; i < M.CITY.plots; i++) {
      const a = (i + 0.5) / M.CITY.plots * TAU, d = R0 + 0.9 + (i % 2) * 0.9;
      if (Math.abs(Math.sin(a)) < 0.12 && Math.cos(a) < 0) continue;   // the western causeway
      const m = mover(cg, box(0.75, 0.14, 0.32, 0.01), { pal: 'red', tone: 'mid', name: "चिनाम्पा" }); m.position.set(X + Math.cos(a) * d, 0.07, Math.sin(a) * d); m.rotation.y = -a + Math.PI / 2;
      const plants = [-0.22, 0, 0.22].map(o => { const p = mover(cg, plantG, { pal: 'base', tone: 'lo', name: "मक्का, फलियाँ और कद्दू" }); p.position.set(m.position.x + Math.cos(a + Math.PI / 2) * o, 0.14, m.position.z + Math.sin(a + Math.PI / 2) * o); return p; });
      plots.push({ m, plants, i });
    }
    const canoe = mover(lg, box(0.6, 0.08, 0.16, 0.03), { pal: 'paper', tone: 'mid', name: "डोंगी" });
    labels.push(mark("तेक्सकोको झील", () => V(X + 6.5, 0.3, 4.5)), mark("महान मंदिर", () => V(X, 1.6, 0)), mark('causeway', () => V(X - 6.4, 0.4, -0.5), 'tick'),
      mark('chinampas', () => V(X + 4.6, 0.4, -2.6), 'tick'), { ...mark('', () => V(X, 0.4, 6.4), 'board'), text: () => M.cityStep(now) });
    ups.push(s => {
      const n = M.plotsBuilt(s.c), g = M.crops(s.c);
      plots.forEach((p, k) => { const on = Math.min(Math.max(n - k, 0), 1); sc(p.m, on); p.plants.forEach(q => { q.scale.set(1, Math.max(g * on, 1e-3), 1); q.visible = g * on > 0.02; }); });
      const u = M.cityU(s.c) * 2 % 1, a = TAU * u; canoe.position.set(X + Math.cos(a) * 5.0, 0.04, Math.sin(a) * 4.2); canoe.rotation.y = -a;
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
