// The figure for Medieval China and the Mongols: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover): red the land the ruling dynasty holds as the years pass, blue the two great rivers. The
// canal (10.1): blue the Grand Canal being dug, a red grain boat on it. The Tang and Song (10.2): blue the Tang about
// 750, red the Song about 1100. The exams (10.3): red the candidates who pass and climb. The inventions (10.4): red the
// inked block, the compass needle, the fire arrow and the paper notes. The Mongols (10.5): red the empire spreading from
// Karakorum. Zheng He (10.6): red the voyage under way, gray the farther routes reached before. Every loop closes on
// its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl } from '../engine/parts.js';
import { hexMap, pawn, crowd, ship, placed, camAt as cam, inPoly, mark, mover, sc, homeless, smooth, tiers, block, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, exam: 48, inv: 82, mongol: 120, sea: 170 };
const MAP = { map: { key: 'asia', w: 30, crop: [70, 135, 15, 50] }, mongol: { key: 'afroeurasia', w: 36, crop: [20, 140, 15, 62] }, sea: { key: 'indian', w: 32, crop: [35, 125, -12, 35] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent, nm = "भूमि") => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: nm });
  let now = 0;

  // ---------- cover, 10.1, 10.2: the dynasties, the Grand Canal, the Tang and the Song ----------
  {
    const map = mapOf('map', asm('land', root, { title: "पूर्वी एशिया", sub: "स्टेपी, पहाड़ों और समुद्र के बीच चीन" }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const inD = map.tiles.map(t => M.DYN.map(d => inPoly(d.poly, t.lon, t.lat)));
    const D = Object.fromEntries(M.DYN.map((d, j) => [d.key, j]));
    const dg = asm('dyn', root, { title: "शासक राजवंश", sub: "उसके अधीन भूमि, वर्ष-दर-वर्ष (रूपरेखाएँ सरल की गई हैं)" });
    const lay = map.layer(dg, { pal: 'red', name: "शासक राजवंश की भूमि", where: t => inD[t.i].some(Boolean) });
    const tg = asm('tang', root, { title: "तांग, लगभग 750", sub: "मध्य एशिया में दूर तक फैला एक विशाल साम्राज्य" });
    const tang = map.layer(tg, { pal: 'blue', name: "तांग", where: t => inD[t.i][D.tang], grow: 0 });
    const sg = asm('song', root, { title: "सोंग, लगभग 1100", sub: "छोटा, पर पहले से कहीं अधिक संपन्न और भीड़भाड़ वाला" });
    const song = map.layer(sg, { pal: 'red', name: "सोंग", where: t => inD[t.i][D.song], grow: 0 });
    const rg = asm('rivers', root, { title: "दो महान नदियाँ", sub: "उत्तर में ह्वांग हो, दक्षिण में यांग्त्ज़े" });
    for (const r of Object.values(M.RIVERS)) map.route(rg, r.pts, { pal: 'blue', tone: 'mid', r: 0.06, lift: 0.18, name: r.name });
    const cg = asm('canal', root, { title: "ग्रैंड कैनाल", sub: `पीली नदी और यांग्त्ज़े को जोड़ती हुई; सुई की नहरें ${M.CANAL.done} तक पूरी हुईं` });
    const canal = map.growRoute(cg, M.CANAL.pts, { pal: 'blue', r: 0.1, lift: 0.25, name: "ग्रैंड कैनाल", n: 120 });
    const boat = homeless(ship(cg, { pal: 'red', sail: 'paper', name: "अनाज की नाव", s: 0.7, masts: 1 }));
    const pg = asm('cities', root, { title: "राजधानियाँ और नहर के शहर", sub: "चांगआन और लुओयांग (तांग), काइफ़ेंग और हांगझोउ (सोंग), बीजिंग (युआन और मिंग)" });
    for (const [n, lo, la] of Object.values(M.CITY)) map.pin(pg, lo, la, { pal: 'ink', name: n, s: 1.2 });
    let lk = {};
    const showCity = key => () => { const [, lo, la] = M.CITY[key]; return (lk.canal || 0) > 0.5 || (lk.ts || 0) > 0.5 ? P(lo, la, 1.0).add(V(0, 0, -0.5)) : null; };
    labels.push(mark("ह्वांग हो", () => P(110, 38.4)), mark("यांग्त्ज़े", () => P(106, 31)), mark("गोबी मरुस्थल", () => P(105, 43.5), 'tick'), mark("तिब्बत का पठार", () => P(88, 33.5), 'tick'),
      mark("प्रशांत महासागर", () => P(127, 27), 'tick'), ...Object.keys(M.CITY).filter(k => k !== 'luoyang').map(k => mark(M.CITY[k][0], showCity(k))),
      mark("ग्रैंड कैनाल", () => (lk.canal || 0) > 0.5 ? P(117.8, 35.6, 0.6).add(V(1.4, 0, 0)) : null));
    ups.push((s, look) => {
      lk = look; const cn = look.canal || 0, ts = look.ts || 0, y = M.yearOf(s.c), out = M.fadeOut(s.c);
      const plain = Math.max(0, 1 - cn - ts);
      lay.set(t => { let u = 0; M.DYN.forEach((d, j) => { if (inD[t.i][j]) u = Math.max(u, smooth(d.a - 15, d.a + 15, y) * (1 - smooth(d.b - 15, d.b + 15, y))); }); return u * out * plain; });
      const sw = M.tsSong(s.c); tang.all(ts > 0.5 ? 1 - sw : 0); song.all(ts > 0.5 ? sw : 0);
      const cu = cn > 0.5 ? M.canalU(s.c) : 0; canal.set(cu);
      const bu = M.boatU(s.c), on = cn > 0.5 && cu > 0.99;
      sc(boat, on ? 1 : 0); if (on) { const w = bu < 0.5 ? bu * 2 : 2 - bu * 2, a = canal.at(w), b = canal.at(Math.min(w + 0.01, 1)); boat.position.copy(a); boat.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); }
      map.flush();
    });
  }

  // ---------- 10.3 the exams: three levels, many candidates at the bottom, a few at the palace ----------
  {
    const X = ST.exam, H = 0.7, N = M.LEVELS.length, W = [10, 6.6, 3.4];
    part(root, box(18, 0.2, 12, 0.03), { pal: 'board', tone: 'faint', name: "भूमि", pos: [X, -0.1, 0] });
    const lg = asm('levels', root, { title: "परीक्षाओं के तीन स्तर", sub: "हर एक कठिन, हर एक को केवल थोड़े ही पास करते" });
    const tw = tiers(lg, { n: N, w0: W[0], w1: W[2], d0: 6, d1: 2.4, h: H, pal: 'paper', name: "परीक्षा का स्तर" }); tw.group.position.set(X, 0, 0);
    const cg = asm('candidates', root, { title: "उम्मीदवार", sub: "अधिकतर युवा पुरुष, ऐसे परिवारों से जो वर्षों की पढ़ाई का ख़र्च उठा सकते थे" });
    const total = M.TAKERS[0], pc = crowd(cg, total, { pal: 'paper', tone: 'mid', name: "उम्मीदवार", o: [X, 0, 0], r: 6 });
    const ng = asm('passers', root, { title: "पास होने वाले", sub: "शीर्ष परीक्षा पास करने वाले थोड़े-से लोगों को सरकार में ऊँचे पद मिले" });
    const pp = crowd(ng, M.TAKERS[1], { pal: 'red', tone: 'mid', name: "पास होने वाले परीक्षार्थी", o: [X, 0, 0], r: 6 });
    // each level's front step: the strip of tier i not covered by tier i + 1
    const spot = (lv, j, n) => { const w = W[lv] - 0.8, d = [6, 4.2, 2.4][lv], z = lv < N - 1 ? d / 2 - 0.45 : 0; return V(X - w / 2 + w * (j + 0.5) / n, H * (lv + 1), z); };
    const cells = asm('cells', root, { title: "परीक्षा की कोठरियाँ", sub: "परीक्षार्थियों को अपने उत्तर लिखने के लिए कई दिन छोटी कोठरियों में बंद रखा जाता था" });
    for (let i = 0; i < 8; i++) block(cells, { w: 0.8, d: 0.8, h: 0.9, pal: 'base', name: "परीक्षा की कोठरी", pos: [X - 6.6 + i, 0, -4.6] });
    labels.push(...M.LEVELS.map(([n], i) => mark(n, () => V(X + W[i] / 2 + 0.9, H * (i + 1), [6, 4.2, 2.4][i] / 2 - 0.2), 'tick')), mark("परीक्षा की कोठरियाँ", () => V(X - 3.1, 1.6, -4.6), 'tick'),
      { ...mark('', () => V(X, 4.0, 0), 'board'), text: () => { const a = M.onLevel(1, now), b = M.onLevel(2, now); return `${b > 0.5 ? `${M.TAKERS[2]} राजमहल तक पहुँचते हैं` : a > 0.5 ? `${M.TAKERS[0]} में से ${M.TAKERS[1]} पहला स्तर पास करते हैं` : `${M.TAKERS[0]} परीक्षार्थी पहली परीक्षा देते हैं`}<br><small>आकृति की संख्याएँ एक नमूना हैं, असली गिनती नहीं</small>`; } });
    ups.push(s => {
      const a = M.onLevel(1, s.c), b = M.onLevel(2, s.c);
      pc.begin(); for (let j = M.TAKERS[1]; j < total; j++) { const p = spot(0, j - M.TAKERS[1], total - M.TAKERS[1]); pc.put(p.x, p.y, p.z + 0.5, 1.4); } pc.end();
      pp.begin();
      for (let j = 0; j < M.TAKERS[1]; j++) {
        const p0 = spot(0, j, M.TAKERS[1]).add(V(0, 0, 1.4)), p1 = spot(1, j, M.TAKERS[1]), top = j < M.TAKERS[2], p2 = top ? spot(2, j, M.TAKERS[2]) : p1;
        const p = p0.clone().lerp(p1, a).lerp(p2, top ? b : 0); p.y += 0.6 * Math.sin(Math.PI * (top && b > 0 && b < 1 ? b : a > 0 && a < 1 ? a : 0));
        pp.put(p.x, p.y, p.z, 1.4);
      }
      pp.end();
    });
  }

  // ---------- 10.4 four inventions: a printing block, a compass, a fire arrow, paper money ----------
  {
    const X = ST.inv, S = 3.6;
    part(root, box(22, 0.2, 7, 0.03), { pal: 'board', tone: 'faint', name: "मेज़", pos: [X, -0.1, 0] });
    const xs = M.INV.map((_, i) => X - 1.5 * S + i * S);
    // printing: an inked block presses a sheet; printed sheets pile up
    const pg = asm('print', root, { title: "काष्ठ-ब्लॉक छपाई", sub: M.INV[0].when });
    part(pg, box(2.2, 0.06, 1.6, 0.01), { pal: 'paper', tone: 'lo', name: "कागज़ की शीट", pos: [xs[0], 0.03, 0] });
    const blk = mover(pg, box(1.8, 0.4, 1.3, 0.02), { pal: 'paper', tone: 'mid', name: "खुदा हुआ लकड़ी का ब्लॉक" });
    const ink = mover(pg, box(1.7, 0.04, 1.2, 0.01), { pal: 'red', tone: 'hi', name: "ब्लॉक की स्याही लगी सतह" });
    const pile = mover(pg, box(1.4, 0.04, 1.0, 0.01), { pal: 'blue', tone: 'mid', name: "छपे हुए पृष्ठ" });
    // the compass: a needle on a dish, swinging and settling north–south
    const cg = asm('compass', root, { title: "चुंबकीय कंपास", sub: M.INV[1].when });
    part(cg, cyl(1.0, 0.2, 40), { pal: 'paper', tone: 'mid', name: "कुतुबनुमा की तश्तरी", pos: [xs[1], 0.1, 0] });
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; part(cg, box(0.04, 0.03, 0.16, 0.005), { pal: 'dark', tone: 'mid', name: "दिशा के निशान", pos: [xs[1] + 0.82 * Math.sin(a), 0.21, 0.82 * Math.cos(a)], rot: [0, a, 0] }); }
    const ndl = mover(cg, box(0.1, 0.06, 1.5, 0.02), { pal: 'red', tone: 'hi', name: "चुंबकित सुई" }); ndl.position.set(xs[1], 0.26, 0);
    // gunpowder: a fire arrow on a stand, launched and reset
    const fg = asm('powder', root, { title: "बारूद", sub: M.INV[2].when });
    part(fg, box(0.8, 0.1, 0.8, 0.01), { pal: 'base', tone: 'mid', name: "स्टैंड", pos: [xs[2], 0.05, 0] });
    const arrowG = new THREE.Group(); fg.add(arrowG);
    part(arrowG, cyl(0.03, 2.2, 8), { pal: 'paper', tone: 'mid', name: "तीर की डंडी", pos: [0, 1.1, 0] });
    part(arrowG, cyl(0.12, 0.6, 14), { pal: 'red', tone: 'mid', name: "बारूद की नली", pos: [0, 1.5, 0.12] }); homeless(arrowG);
    // paper money: a string of bronze coins shrinks as one paper note appears
    const mg = asm('money', root, { title: "कागज़ी मुद्रा", sub: M.INV[3].when });
    const coins = Array.from({ length: 10 }, (_, i) => mover(mg, cyl(0.22, 0.08, 20), { pal: 'paper', tone: 'mid', name: "लड़ी में काँसे के सिक्के" }));
    const note = mover(mg, box(1.4, 0.03, 2.2, 0.01), { pal: 'red', tone: 'mid', name: "एक कागज़ी नोट" });
    labels.push(...M.INV.map((v, i) => mark(v.name, () => V(xs[i], 2.4, -1.2))), { ...mark('', () => V(xs[1], 0.2, 1.6), 'tick'), text: () => "दक्षिण ↓ उत्तर ↑" },
      { ...mark('', () => V(xs[3], 1.6, 1.4), 'tick'), text: () => M.notes(now) > 0.5 ? "एक नोट" : `${M.k(M.COINS_PER_STRING)} सिक्कों की एक लड़ी` });
    ups.push(s => {
      const p = M.press(s.c), y = 0.07 + 0.2 + 1.0 * (1 - p);
      blk.position.set(xs[0], y, 0); ink.position.set(xs[0], y - 0.22, 0);
      const n = Math.floor(s.c / 3) % 8; pile.scale.set(1, Math.max(n, 1e-3), 1); pile.visible = n > 0; pile.position.set(xs[0], 0.02 * n, 1.6);
      ndl.rotation.y = M.needle(s.c);
      const r = M.rocket(s.c); arrowG.position.set(xs[2], 6 * r, 0); arrowG.visible = r < 0.95;
      const m = M.notes(s.c);
      coins.forEach((o, i) => { o.position.set(xs[3] - 0.8, 0.04 + i * 0.09, 0); sc(o, Math.max(1 - 2 * m, 0)); });
      note.position.set(xs[3] + 0.4, 0.03, 0); sc(note, Math.max(2 * m - 1, 0));
    });
  }

  // ---------- 10.5 the Mongols: an empire spreading from Karakorum ----------
  {
    const map = mapOf('mongol', asm('steppe', root, { title: "एशिया और यूरोप", sub: "स्टेपी के घास के मैदान मंगोलिया से यूरोप तक फैले हैं" }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const [, klo, kla] = M.MPL.karakorum;
    const fell = map.tiles.map(t => inPoly(M.MONGOL_POLY, t.lon, t.lat) ? M.fellIn(t.lon, t.lat, map.deg(t, klo, kla)) : null);
    const eg = asm('empire', root, { title: "मंगोल साम्राज्य", sub: `${M.MONGOL.genghis[0]} से: दुनिया का अब तक देखा गया सबसे बड़ा ज़मीनी साम्राज्य (फैलाव सरल किया गया है)` });
    const lay = map.layer(eg, { pal: 'red', name: "मंगोल शासन के अधीन", where: t => fell[t.i] !== null });
    const pg = asm('mplaces', root, { title: "स्थान", sub: "काराकोरम, राजधानी; वे शहर जिन्हें मंगोलों ने लिया" });
    for (const [n, lo, la] of Object.values(M.MPL)) map.pin(pg, lo, la, { pal: n === 'Karakorum' ? 'red' : 'ink', name: n, s: 1.4 });
    labels.push(...Object.values(M.MPL).map(([n, lo, la]) => mark(n, () => P(lo, la, 0.9).add(V(0, 0, -0.6)))), mark('China', () => P(110, 31, 0.2), 'tick'), mark("यूरोप", () => P(25, 54, 0.2), 'tick'), mark("फ़ारस", () => P(55, 31, 0.2), 'tick'));
    ups.push(s => { const y = M.mYear(s.c), out = 1 - smooth(0.93, 0.99, M.frac(s.c / M.MONGOL.run)); lay.set(t => fell[t.i] !== null ? smooth(fell[t.i] - 4, fell[t.i] + 4, y) * out : 0); map.flush(); });
  }

  // ---------- 10.6 Zheng He's voyages across the Indian Ocean ----------
  {
    const map = mapOf('sea', asm('ocean', root, { title: "हिंद महासागर", sub: "चीन से भारत, अरब और पूर्वी अफ़्रीका तक" }));
    const P = (lo, la, y = 0.6) => map.P(lo, la, y);
    const vg = asm('voyage', root, { title: "चल रही यात्रा", sub: `सात यात्राएँ, ${M.ZHENG.from}–${M.ZHENG.to}` });
    const R = Object.fromEntries(Object.entries(M.SEA).map(([key, pts]) => [key, map.growRoute(vg, pts, { pal: 'red', r: 0.07, lift: 0.2, name: `${M.REACH[key]} की ओर`, n: 100 })]));
    const og = asm('reached', root, { title: "पहले पहुँचे मार्ग", sub: "हर यात्रा थोड़ी और दूर गई" });
    const old = Object.fromEntries(['hormuz', 'africa'].map(key => [key, map.route(og, M.SEA[key], { pal: 'dark', tone: 'mid', r: 0.04, lift: 0.1, name: `${M.REACH[key]} तक का पिछला मार्ग` })]));
    const fg = asm('fleet', root, { title: "ख़ज़ाना बेड़ा", sub: `पहला: ${M.ZHENG.ships} बड़े ख़ज़ाना जहाज़, ${M.ZHENG.small} से अधिक छोटे जहाज़, लगभग ${M.k(M.ZHENG.men)} आदमी` });
    const fleet = [0, 1, 2].map(() => homeless(ship(fg, { pal: 'paper', sail: 'red', name: "ख़ज़ाने का जहाज़", s: 0.8, masts: 3 })));
    const pg = asm('ports', root, { title: "पोर्ट", sub: "जहाँ बेड़े ने व्यापार किया और उपहार व दूत लाए" });
    const PORTS = [["नानजिंग", 118.8, 32.06], ["मलक्का ", 102.25, 2.2], ["कालीकट ", 75.78, 11.25], ["होर्मुज़ ", 56.3, 27.1], ["मोगादिशु ", 45.34, 2.04], ["Malindi", 40.1, -3.2]];
    for (const [n, lo, la] of PORTS) map.pin(pg, lo, la, { pal: 'ink', name: n, s: 1.4 });
    labels.push(...PORTS.map(([n, lo, la]) => mark(n, () => P(lo, la, 0.9).add(V(0, 0, -0.6)))), mark("हिंद महासागर", () => P(75, -5, 0.1), 'tick'), mark("Arabia", () => P(47, 20, 0.2), 'tick'), mark("अफ़्रीका", () => P(37, 6, 0.2), 'tick'));
    ups.push(s => {
      const i = M.voyI(s.c), u = M.voyU(s.c), key = M.VOY[i][1];
      const far = key === 'calicut' ? 0 : 1, a = far ? Math.min(u * 2, 1) : u, b = far ? Math.max(u * 2 - 1, 0) : 0;
      R.calicut.set(a); R.hormuz.set(key === 'hormuz' ? b : 0); R.africa.set(key === 'africa' ? b : 0);
      old.hormuz.visible = i > 3; old.africa.visible = i > 4;
      const tip = far && b > 0 ? R[key] : R.calicut, tu = far && b > 0 ? b : a;
      fleet.forEach((f, j) => { const w = Math.max(tu - j * 0.03, 0); sc(f, u > 0.01 ? 1 : 0); if (f.visible) { const p = tip.at(w), q = tip.at(Math.min(w + 0.01, 1)); f.position.copy(p); f.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x); } });
      map.flush();
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
