// The figure for Ancient Israel and Judaism: one scene per idea along +x, the camera flying between them.
// Colour code. The map (cover, 4.1, 4.4, 4.5): blue the rivers; red Canaan, and Abraham's journey as the Bible tells it
// (4.1); on 4.4 red the one kingdom and then Judah, blue Israel in the north after the split; on 4.5 red Judah
// and the exiles' road to Babylon and back. The tablets (4.2): red the commandment being read. The scroll (4.3): red
// the book of the Torah the scroll is open at, and the Torah in the Hebrew Bible. The diaspora (4.6): red the roads
// from Jerusalem to the Jewish communities abroad. The roots (4.7): red Judaism, blue the two faiths that grew from it.
// Every loop closes on its scene's run (model.js).
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { hexMap, pawn, placed, camAt as cam, inPoly, mark, mover, sc, homeless, strip, yr, V } from '../ancient.js';
import * as M from './model.js';

export const ST = { map: 0, tab: 44, scroll: 74, dias: 112, roots: 160 };
const MAP = { map: { key: 'islam', w: 24, crop: [28, 49, 26, 39] }, dias: { key: 'islam', w: 34, crop: [-10, 52, 24, 48] } };
export const camAt = (s, lon, lat) => cam(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop, lon, lat);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const mapOf = (s, parent) => hexMap(parent, MAP[s].key, { ...placed(MAP[s].key, ST[s], MAP[s].w, MAP[s].crop), name: "भूमि" });
  let now = 0, lk = {};

  // ---------- cover, 4.1, 4.2, 4.4, 4.5: Canaan between Egypt and Mesopotamia ----------
  {
    const map = mapOf('map', asm('land', root, { title: "दक्षिण-पश्चिम एशिया और मिस्र", sub: "कनान नील और उर्वर अर्धचंद्र के बीच है" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const cg = asm('canaan', root, { title: "कनान", sub: "जॉर्डन नदी और भूमध्य सागर के बीच की भूमि" });
    const canaan = map.layer(cg, { pal: 'red', name: "कनान", where: t => inPoly(M.CANAAN, t.lon, t.lat), grow: 0 });
    const kg = asm('kingdom', root, { title: "दाऊद और सुलैमान का राज्य", sub: `एक राज्य, लगभग ${yr(M.DAVID)} से लगभग ${yr(M.SPLIT)} तक` });
    const unitedI = map.layer(kg, { pal: 'red', name: "संयुक्त राज्य", where: t => inPoly(M.ISRAEL, t.lon, t.lat), grow: 0 });
    const ig = asm('israel', root, { title: "इज़राइल का राज्य", sub: `उत्तर, राजधानी सामरिया; लगभग ${yr(M.ASSYRIA)} में अश्शूर द्वारा जीता गया` });
    const israel = map.layer(ig, { pal: 'blue', name: "इज़राइल", where: t => inPoly(M.ISRAEL, t.lon, t.lat), grow: 0 });
    const jg = asm('judah', root, { title: "यहूदा का राज्य", sub: `दक्षिण, राजधानी यरूशलम; ${yr(M.EXILE.fall)} में बेबीलोन द्वारा जीता गया` });
    const judah = map.layer(jg, { pal: 'red', name: "यहूदा", where: t => inPoly(M.JUDAH, t.lon, t.lat), grow: 0 });
    const ag = asm('abraham', root, { title: "इब्राहीम की यात्रा", sub: "जैसा उत्पत्ति बताती है: उर से, हारान होते हुए, कनान तक" });
    const abe = map.growRoute(ag, M.ABRAHAM_ROUTE, { pal: 'red', r: 0.07, lift: 0.3, name: "इब्राहीम की यात्रा", n: 120 });
    const abeP = homeless(pawn(ag, { pal: 'red', name: "इब्राहीम और उसका परिवार", s: 2 }));
    const eg = asm('exile', root, { title: "निर्वासन की राह", sub: `यरूशलम से बेबीलोन, ${yr(M.EXILE.fall)}; ${yr(M.EXILE.cyrus)} के बाद फिर घर` });
    const exr = map.route(eg, M.EXILE_ROUTE, { pal: 'red', tone: 'hi', r: 0.06, lift: 0.25, name: "बेबीलोन की राह" });
    const exP = [0, 1, 2].map(() => homeless(pawn(eg, { pal: 'red', name: "यहूदा के निर्वासित", s: 1.6 })));
    const wg = asm('rivers', root, { title: "महान नदियाँ", sub: "मिस्र में नील; मेसोपोटामिया में फ़रात और दजला" });
    for (const [n, pts] of Object.entries(M.RIVERS)) map.route(wg, pts, { pal: 'blue', tone: 'mid', r: 0.06, lift: 0.12, name: n[0].toUpperCase() + n.slice(1) });
    const pg = asm('places', root, { title: "स्थान", sub: "कहानियों और राज्यों के नगर" });
    for (const k of ['ur', 'harran', 'jerusalem', 'samaria', 'babylon', 'memphis', 'nineveh', 'damascus']) map.pin(pg, ...M.PL[k], { pal: 'ink', name: k[0].toUpperCase() + k.slice(1), s: 1.2 });
    const on = (key, html, at) => mark(html, () => (lk[key] || 0) > 0.5 ? at() : null);
    const any = (keys, html, at, cls) => mark(html, () => keys.some(k => (lk[k] || 0) > 0.5) || (keys.includes('cover') && !['abe', 'king', 'exile'].some(k => (lk[k] || 0) > 0.5)) ? at() : null, cls);
    labels.push(mark("भूमध्य सागर", () => P(31, 34, 0)), mark("अरब का रेगिस्तान", () => P(41, 29, 0), 'tick'),
      mark("फ़रात", () => P(40.6, 35.6, 0), 'tick'), mark("दजला", () => P(44.6, 35.4, 0), 'tick'), mark("नील", () => P(31.9, 27.6, 0), 'tick'),
      any(['abe', 'exile'], "उर", () => P(...M.PL.ur).add(V(0.7, 0, 0.3))), on('abe', "हारान", () => P(...M.PL.harran).add(V(0, 0, -0.5))),
      any(['cover', 'abe'], "कनान", () => P(35.4, 32.4, 0.4).add(V(1.4, 0, 0))), mark("मिस्र", () => P(30.2, 28.0, 0), 'tick'),
      any(['king', 'exile'], "येरुशलम ", () => P(...M.PL.jerusalem).add(V(-1.3, 0, 0.3))), on('king', "सामरिया", () => P(...M.PL.samaria).add(V(-1.2, 0, -0.3))),
      on('king', "इज़राइल", () => P(36.9, 33.0, 0.3)), on('king', "यहूदा", () => P(36.6, 31.0, 0.3)), on('king', "अश्शूर", () => P(...M.PL.nineveh).add(V(0, 0, -0.5))),
      any(['exile'], "बेबीलोन", () => P(...M.PL.babylon).add(V(0.4, 0, 0.6))));
    ups.push((s, look) => {
      lk = look; const ab = look.abe || 0, ki = look.king || 0, xl = look.exile || 0;
      const yk = M.kingYear(s.c), ye = M.exYear(s.c);
      canaan.all(Math.max(0, 1 - ki - xl));
      unitedI.all(ki * (yk < M.SPLIT ? 1 : 0)); israel.all(ki * (yk >= M.SPLIT && yk < M.ASSYRIA ? 1 : 0));
      judah.all(Math.max(ki, xl * (ye < M.EXILE.fall || ye >= M.EXILE.cyrus + 12 ? 1 : 0.15)));
      const ua = M.abeU(s.c); abe.set(ab > 0.5 ? ua : 0); sc(abeP, ab > 0.5 && ua > 0.01 ? 1 : 0); if (abeP.visible) abeP.position.copy(abe.at(ua));
      exr.visible = xl > 0.5; const uu = M.exU(ye);
      exP.forEach((p, i) => { sc(p, xl > 0.5 && ye >= M.EXILE.first ? 1 : 0); if (p.visible) p.position.copy(exr.at(Math.max(uu - i * 0.03, 0))); });
      map.flush();
    });
  }

  // ---------- 4.2 the Ten Commandments: two tablets, read one line at a time ----------
  {
    const X = ST.tab;
    part(root, box(16, 0.2, 9, 0.03), { pal: 'board', tone: 'faint', name: "भूमि", pos: [X, -0.1, 0] });
    const mg = asm('sinai', root, { title: "सीनै पर्वत", sub: "जहाँ, बाइबल के अनुसार, ईश्वर ने मूसा को आज्ञाएँ दीं" });
    part(mg, new THREE.ConeGeometry(3.4, 4.2, 7), { pal: 'base', tone: 'lo', name: "सीनै पर्वत", pos: [X, 2.1, -3.2] });
    const tg = asm('tablets', root, { title: "दो पटियाएँ", sub: "पत्थर की दो पटियाओं पर दस आज्ञाएँ (निर्गमन 20, व्यवस्थाविवरण 5)" });
    const rows = [];
    for (const [sx, k0] of [[-1, 0], [1, 5]]) {
      const tx = X + sx * 1.15;
      part(tg, box(1.9, 2.4, 0.3, 0.03), { pal: 'paper', tone: 'mid', name: "पत्थर की पटिया", pos: [tx, 1.4, 0] });
      part(tg, cyl(0.95, 0.3, 32), { pal: 'paper', tone: 'mid', name: "पत्थर की पटिया", pos: [tx, 2.6, 0], rot: [Math.PI / 2, 0, 0] });
      for (let i = 0; i < 5; i++) rows.push(part(tg, box(1.4, 0.1, 0.04, 0.01), { pal: 'dark', tone: 'mid', name: M.TEN[k0 + i], pos: [tx, 2.6 - i * 0.48, 0.17] }));
    }
    const lg = asm('law', root, { title: "जो आज्ञा पढ़ी जा रही है", sub: "ईश्वर के बारे में नियम, और दूसरे लोगों के साथ व्यवहार के बारे में नियम" });
    const lit = mover(lg, box(1.5, 0.14, 0.06, 0.01), { pal: 'red', tone: 'hi', name: "यह आज्ञा" });
    const who = pawn(mg, { pal: 'paper', name: "मूसा", s: 3 }); who.position.set(X - 3.2, 0, 1.2);
    labels.push(mark("सीनै पर्वत", () => V(X, 4.7, -3.2)), mark("मूसा", () => V(X - 3.2, 1.4, 1.2), 'tick'),
      { ...mark('', () => V(X, 3.9, 0.6), 'board'), text: () => `${M.tabStep(now) + 1}. ${M.TEN[M.tabStep(now)]}` });
    ups.push(s => { const i = M.tabStep(s.c); lit.position.copy(rows[i].position).add(V(0, 0, 0.03)); });
  }

  // ---------- 4.3 the Torah scroll, and the three parts of the Hebrew Bible ----------
  {
    const X = ST.scroll, W = 7, N = M.BOOKS.length;
    part(root, box(16, 0.2, 8, 0.03), { pal: 'board', tone: 'faint', name: "भूमि", pos: [X + 2, -0.1, 0] });
    const sg = asm('scroll', root, { title: "एक तोराह चर्मपत्र", sub: "मूसा की पाँच पुस्तकें, चर्मपत्र पर हाथ से लिखी हुई और दो बेलनों पर लिपटी हुई" });
    const rollers = [-1, 1].map(sx => { const g = new THREE.Group(); g.position.set(X - 1.5 + sx * (W / 2 + 0.2), 0, 0); sg.add(g);
      part(g, cyl(0.06, 3.6, 10), { pal: 'dark', tone: 'mid', name: "लकड़ी का बेलन", pos: [0, 1.8, 0] });
      part(g, cyl(0.26, 2.4, 24), { pal: 'paper', tone: 'mid', name: "लिपटा हुआ चर्मपत्र", pos: [0, 1.8, 0] }); return homeless(g); });
    part(sg, box(W, 2.3, 0.04, 0.01), { pal: 'paper', tone: 'lo', name: "चर्मपत्र", pos: [X - 1.5, 1.8, 0] });
    const cols = M.BOOKS.map((b, i) => part(sg, box(W / N - 0.3, 1.8, 0.06, 0.01), { pal: 'base', tone: 'lo', name: `${b} की पुस्तक`, pos: [X - 1.5 - W / 2 + W * (i + 0.5) / N, 1.8, 0.04] }));
    const bg = asm('book', root, { title: "वह पुस्तक जिस पर चर्मपत्र खुला है", sub: "यहूदी प्रार्थनागृह में ज़ोर से पढ़ी जाती है, हर सप्ताह एक अंश" });
    const lit = mover(bg, box(W / N - 0.28, 1.82, 0.08, 0.01), { pal: 'red', tone: 'mid', name: "यह पुस्तक" });
    const hg = asm('tanakh', root, { title: "इब्रानी बाइबल", sub: "तोराह, नबी और लेखन: इब्रानी में, तनख़ (Tanakh)" });
    M.TANAKH.forEach(([n], i) => part(hg, box(1.8, 0.5, 1.2, 0.03), { pal: i ? 'paper' : 'red', tone: 'mid', name: n, pos: [X + 5.2, 0.25 + i * 0.52, 0] }));
    labels.push(...M.BOOKS.map((b, i) => mark(b, () => V(X - 1.5 - W / 2 + W * (i + 0.5) / N, 0.4, 0.3), 'tick')), mark("तोराह", () => V(X - 1.5, 3.9, 0)),
      ...M.TANAKH.map(([n], i) => mark(n, () => V(X + 6.6, 0.25 + i * 0.52, 0.6), 'tick')), mark("इब्रानी बाइबल", () => V(X + 5.2, 2.2, 0)));
    ups.push(s => {
      const i = M.bookAt(s.c), u = M.scrollU(s.c);
      lit.position.copy(cols[i].position).add(V(0, 0, 0.02));
      rollers.forEach(r => { r.rotation.y = 6 * u; });
    });
  }

  // ---------- 4.6 the diaspora: from Jerusalem to Jewish communities around the Mediterranean and beyond ----------
  {
    const map = mapOf('dias', asm('diasland', root, { title: "भूमध्य सागर की दुनिया", sub: "स्पेन से फ़ारस तक" }));
    const P = (lo, la, y = 0.5) => map.P(lo, la, y);
    const jg = asm('jerusalem', root, { title: "येरुशलम ", sub: `${M.TEMPLE_FALL} CE में रोम द्वारा दूसरा मंदिर नष्ट किया गया` });
    map.pin(jg, ...M.PL.jerusalem, { pal: 'red', name: "येरुशलम ", s: 1.8 });
    const dg = asm('diaspora', root, { title: "प्रवासी समुदाय (diaspora)", sub: "इज़राइल की भूमि के बाहर रहने वाले यहूदी समुदाय" });
    const roads = M.COMMUNITIES.map(([n, k]) => map.growRoute(dg, [M.PL.jerusalem, M.PL[k]], { pal: 'red', r: 0.06, lift: 0.2, arc: 0.12, name: `${n} की ओर`, n: 48 }));
    const cg = asm('communities', root, { title: "यहूदी समुदाय", sub: "रोमन समय और उसके बाद के कुछ सबसे बड़े" });
    const pins = M.COMMUNITIES.map(([n, k]) => homeless(map.pin(cg, ...M.PL[k], { pal: 'ink', name: n, s: 1.4 })));
    labels.push(mark("येरुशलम ", () => P(...M.PL.jerusalem).add(V(0.4, 0, 0.8))), ...M.COMMUNITIES.map(([n, k], i) => mark(n, () => M.diaU(i, now) > 0.5 ? P(...M.PL[k], 0.8).add(V(0, 0, -0.5)) : null)),
      mark("भूमध्य सागर", () => P(18, 35, 0), 'tick'));
    ups.push(s => {
      roads.forEach((r, i) => r.set(M.diaU(i, s.c)));
      pins.forEach((p, i) => { const u = M.diaU(i, s.c); p.visible = u > 0.95; });
      map.flush();
    });
  }

  // ---------- 4.7 roots: Judaism, and the two faiths that grew from it ----------
  {
    const X = ST.roots, T = M.ROOTS;
    const tg = asm('timeline', root, { title: "समय के साथ तीन आस्थाएँ", sub: "हर आस्था की पट्टी तब शुरू होती है जब इतिहासकार उसकी शुरुआत की तिथि तय करते हैं" });
    const tl = strip(tg, { at: [X, 0, 0], from: T.from, to: T.to, width: 15, step: 100, label: 400 });
    const g0 = asm('judaism', root, { title: 'Judaism', sub: M.FAITHS[0].what });
    const g1 = asm('daughters', root, { title: "ईसाई धर्म और इस्लाम", sub: "दोनों अपनी आस्था की जड़ इब्राहीम और एक ईश्वर तक ले जाते हैं" });
    const bars = M.FAITHS.map((f, i) => ({ f, i, m: mover(i ? g1 : g0, box(1, 0.3, 0.5, 0.03), { pal: i ? 'blue' : 'red', tone: 'mid', name: f.name }) }));
    const links = [1, 2].map(i => arrow(g1, 'ink', { r: 0.05, head: 0.3, headR: 0.14, name: `${M.FAITHS[i].name} यहूदी धर्म से उपजा` }));
    const Z = i => -1 - i * 1.3;
    labels.push(...tl.tickLabels(), ...bars.map(({ f, i }) => mark(f.name, () => now && M.rootsYear(now) > f.from ? tl.X(f.from, 0.6).add(V(0.9, 0, Z(i))) : null)),
      { ...mark('', () => V(X, 3.2, -2.5), 'board'), text: () => yr(Math.round(M.rootsYear(now) / 10) * 10) });
    ups.push(s => {
      const y = M.rootsYear(s.c);
      for (const { f, i, m } of bars) {
        const w = Math.max((y - f.from) * tl.u, 0); m.visible = w > 0.02; m.scale.set(Math.max(w, 1e-3), 1, 1);
        m.position.copy(tl.X(f.from, 0.2)).add(V(w / 2, 0, Z(i)));
      }
      links.forEach((a, j) => { const f = M.FAITHS[j + 1], on = y > f.from; a.visible = on; if (on) setArrow(a, tl.X(f.from, 0.4).add(V(0, 0, Z(0) - 0.2)), V(0, 0, Z(j + 1) - Z(0) + 0.5)); });
    });
  }

  return { labels, update: (s, look) => { now = s.c; for (const f of ups) f(s, look); } };
}
