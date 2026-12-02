// The figure for La época medieval (CED Unit 1): one scene per idea along +x, the camera flying between them page by
// page. Colour code: red is what the page is about (the Christian kingdoms as they grow, the exemplo inside its frame,
// the young man who shows who he is at once, the assonance á-a, the king's loss, the evidence a paragraph is built on);
// blue the second thing (Al-Andalus, the count who asks, the wife, the alfaquí who answers the king, the paragraph).
// Places are paper relief (../maps.js); a passage is a leaf (../text.js); a line of verse its syllables (../verso.js).
// Every loop closes on its scene's run.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { leaf, pawn, pawns, swarm, TOKEN, block, place, slab, arcAt, ends, mark, live } from '../text.js';
import { verso, lazo } from '../verso.js';
import { hexMap, timeline } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { iberia: 0, frame: 48, table: 84, power: 120, octo: 156, alhama: 192, compare: 232, explain: 272 };

const TAU = 2 * Math.PI, { smooth, frac } = M;
const T1 = V(), T2 = V();
const CONE = new THREE.ConeGeometry(0.5, 1, 18);
const IBERIA = [-10, 3.6, 35.8, 43.9];   // the map's crop: lon0, lon1, lat0, lat1
const iberian = t => t.country === 'Spain' || t.country === 'Portugal';
// an animal as two blocks (body and head) in a group standing on y = 0, facing +x; s: its size
const beast = (parent, s, { pal = 'paper', name }) => {
  const g = new THREE.Group(); parent.add(g);
  part(g, box(1.0 * s, 0.5 * s, 0.4 * s, 0.05), { pal, tone: 'mid', name, pos: [0, 0.55 * s, 0] });
  part(g, box(0.36 * s, 0.32 * s, 0.3 * s, 0.04), { pal, tone: 'mid', name, pos: [0.6 * s, 0.85 * s, 0] });
  for (const [dx, dz] of [[-0.38, -0.14], [-0.38, 0.14], [0.38, -0.14], [0.38, 0.14]]) part(g, box(0.1 * s, 0.32 * s, 0.1 * s, 0.02), { pal, tone: 'lo', name, pos: [dx * s, 0.16 * s, dz * s] });
  return g;
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: Iberia, 711–1492, the frontier moving south ----------
  {
    const X = ST.iberia;
    const mg = asm('iberia', root, { title: "इबेरियाई प्रायद्वीप", sub: `${M.YEARS.from}–${M.YEARS.to}` });
    // the europe map's centre is far from Iberia: shift it so Iberia's centre (CEN) lands at x = X, z = 0
    const E0 = MAPS.europe, MW = 72, cosR = Math.cos(E0.ref * Math.PI / 180), k = MW / ((E0.lon[1] - E0.lon[0]) * cosR), CEN = [-3.2, 39.9];
    const at = [X - (CEN[0] - (E0.lon[0] + E0.lon[1]) / 2) * cosR * k, 0, (CEN[1] - (E0.lat[0] + E0.lat[1]) / 2) * k];
    const map = hexMap(mg, 'europe', { at, width: MW, crop: IBERIA, graticule: 5, name: "भूमि" });
    const ch = map.layer(asm('kingdoms', root, { title: "ईसाई राज्य", sub: "अस्तूरियास, लेओन, कस्तीया, नवारा, आरागोन, पुर्तगाल" }), { pal: 'red', name: "ईसाई राज्य", where: iberian });
    const an = map.layer(asm('andalus', root, { title: "अल-अंदलुस", sub: "मुस्लिम इबेरिया, 711 से; 1248 के बाद केवल ग्रानादा का राज्य" }), { pal: 'blue', name: "अल-अंदलुस", where: iberian });
    const pg = asm('cities', root, { title: "तीन संस्कृतियों के नगर", sub: "तोलेदो, कोर्दोबा, सेविया, ग्रानादा" });
    for (const [k, nm] of [['toledo', "तोलेदो, 1085 में कस्तीया द्वारा लिया गया"], ['cordoba', "कोर्दोबा, 1031 तक ख़लीफ़ा की राजधानी"], ['sevilla', "सेविया, 1248 में लिया गया"], ['granada', "ग्रानादा, अंतिम मुस्लिम राज्य, 1492 तक"]])
      map.pin(pg, ...M.PLACES[k], { pal: k === 'granada' ? 'ink' : 'dark', s: 1.4, name: nm });
    const { z1 } = map.bounds;
    const tg = asm('time', root, { title: "समय-रेखा", sub: '700–1500' });
    const tl = timeline(tg, { at: [X, 0, z1 + 1.6], from: 700, to: 1500, width: 18, step: 50, label: 100, name: "समय-रेखा, 700–1500" });
    tl.span(M.YEARS.from, M.YEARS.to, { pal: 'blue', name: `अल-अंदलुस, ${M.YEARS.from}–${M.YEARS.to}`, h: 0.08 });
    for (const e of M.EVENTS) part(tg, box(0.08, 0.5, 0.08, 0.02), { pal: e.y === M.LUCANOR.done || e.y === 1482 ? 'red' : 'dark', tone: 'mid', name: `${e.y}: ${e.what}`, pos: [tl.X(e.y).x, 0.3, z1 + 1.35] });
    const cur = part(tg, box(0.07, 0.9, 0.07, 0.01), { pal: 'red', tone: 'hi', name: "वर्ष" }); cur.userData.home = null;
    let y = M.YEARS.from;
    labels.push(...tl.tickLabels(),
      mark("तोलेदो", () => map.P(...M.PLACES.toledo, 0.9).add(V(0.3, 0, 0))), mark("कोर्दोबा", () => map.P(...M.PLACES.cordoba, 0.9).add(V(0.3, 0, 0))),
      mark("ग्रेनाडा", () => map.P(...M.PLACES.granada, 0.9).add(V(0.3, 0, 0))), mark("Sevilla", () => map.P(...M.PLACES.sevilla, 0.9).add(V(-1.6, 0, 0))),
      live(() => tl.X(y).add(V(0, 1.1, 0)), () => `${Math.round(y)}`, 'board'),
      mark("los reinos cristianos", () => map.P(-6.5, 43.6, 1.6), "vec red"), mark('al-Ándalus', () => map.P(-4.6, 37.0, 1.4), "vec blue"));
    ups.push(s => {
      y = M.yearAt(M.U(s, 'iberia'));
      an.set(t => M.andalus(t.lon, t.lat, y) ? 1 : 0); ch.set(t => M.andalus(t.lon, t.lat, y) ? 0 : 0.6);
      map.flush();
      cur.position.copy(tl.X(y)).add(V(0, 0.45, 0));
    });
  }

  // ---------- the frame tale: the count asks, Patronio tells, the book keeps it ----------
  {
    const X = ST.frame;
    const bk = asm('book', root, { title: "El conde Lucanor", sub: `दोन ख़ुआन मानुएल, ${M.LUCANOR.done} में पूरी की` });
    slab(bk, 16, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "पुस्तक: हर कहानी के चारों ओर का फ़्रेम" });
    const fr = asm('marco', root, { title: "फ़्रेम (el marco)", sub: "काउंट पूछता है; पात्रोनियो एक कहानी से उत्तर देता है" });
    const conde = pawn(fr, { pal: 'blue', name: "काउंट लुकानोर", pos: [X - 5.6, 0, 1], s: 1.3 });
    const patronio = pawn(fr, { pal: 'paper', name: "पात्रोनियो, उसका सलाहकार", pos: [X - 3.2, 0, 1], s: 1.3 });
    conde.rotation.y = 0; patronio.rotation.y = Math.PI;
    const ex = asm('exemplo', root, { title: "Exemplo", sub: "कहानी के भीतर की कहानी (एक metacuento)" });
    const boxM = block(ex, 'red', "Exemplo: वह कहानी जो पात्रोनियो सुनाता है", { opacity: 0.32 });
    const inner = pawns(ex, 2, { pal: 'paper', name: "कहानी के लोग", o: [X + 2.6, 0.3, 0], r: 3 });
    const mv = asm('moraleja', root, { title: "नीति (la moraleja)", sub: "दोन ख़ुआन के पद्य की दो समापन पंक्तियाँ" });
    const L = leaf(mv, [42, 47], { pos: [X + 6.2, 0, -2.4], width: 3.2, gap: 0.5, name: "समापन-पद्य", lineName: i => ["“Si al comienço non muestras qui eres,”", "“nunca podrás después cuando quisieres.”"][i] });
    L.mark(0, 'red'); L.mark(1, 'red');
    const q = swarm(fr, TOKEN, 1, { pal: 'blue', tone: 'hi', name: "काउंट की समस्या", o: [X - 4, 1.5, 1], r: 4 });
    const back = arrow(root, 'ink', { r: 0.05, head: 0.35, headR: 0.15, name: "काउंट पर लागू की गई कहानी" });
    let p = 0, u = 0;
    labels.push(mark("el marco", () => V(X - 6.4, 3.2, 1), 'board'), mark("el exemplo", () => V(X + 1.2, 3.4, 0), 'board'),
      live(() => V(X - 1, -1.2, 4), () => `${p + 1} · ${M.FRAME_STEPS[p]}`, 'mark'),
      mark("la moraleja", () => V(X + 4.8, 2.6, -2.4), 'board'));
    ups.push(s => {
      u = M.U(s, 'frame'); p = M.frameStep(u);
      const e = ends(u), a = smooth(0.04, 0.2, u), b = smooth(0.2, 0.36, u) * e;
      q.begin(); if (a > 0.02 && a < 0.98) { arcAt(V(X - 5.6, 1.6, 1), V(X - 3.2, 1.6, 1), 0.9, 0.4, a, T1); q.put(T1.x, T1.y, T1.z, 1.4); } q.end();
      boxM.visible = b > 0.01; place(boxM, X + 1, X + 1 + 3.6 * b, 0, 2.6 * b + 0.001, -1.3, -1.3 + 2.8 * b);
      inner.begin(); if (b > 0.9) { inner.put(X + 2.2, 0, 0, 0.8); inner.put(X + 3.4, 0, 0, 0.8); } inner.end();
      const c = smooth(0.38, 0.52, u) * e; setArrow(back, V(X + 0.8, 1.2, 0.6), V(-3.4, 0, 0.4).multiplyScalar(c), c);
      L.group.visible = u > 0.56 && e > 0.02; L.group.scale.setScalar(Math.max(smooth(0.56, 0.7, u) * e, 1e-3));
    });
  }

  // ---------- Exemplo XXXV: the dog, the cat, the horse, the wife ----------
  {
    const X = ST.table;
    const rm = asm('casa', root, { title: "घर, सुहागरात", sub: "moros की प्रथा के अनुसार, जोड़े को सुबह तक अकेला छोड़ दिया जाता है" });
    slab(rm, 14, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "घर का फ़र्श" });
    slab(rm, 3.2, 0.2, 1.6, [X, 1.0, 0], { pal: 'paper', name: "भोज के लिए सजी मेज़" });
    for (const dx of [-1.3, 1.3]) for (const dz of [-0.6, 0.6]) part(rm, cyl(0.06, 0.9, 8), { pal: 'dark', tone: 'lo', name: "सारणी", pos: [X + dx, 0.45, dz] });
    const mz = asm('mozo', root, { title: "नौजवान (el mancebo)", sub: "भला, पर ग़रीब; नगर की सबसे अमीर, सबसे “उग्र” लड़की से विवाह करता है" });
    const mozo = pawn(mz, { pal: 'red', name: "युवक", pos: [X - 2.4, 0, 0], s: 1.3 });
    const sw = part(mz, box(0.06, 0.06, 1.1, 0.01), { pal: 'ink', tone: 'hi', name: "उसकी तलवार" }); sw.userData.home = null;
    const mj = asm('mujer', root, { title: "पत्नी", sub: "“la más fuerte et más brava cosa del mundo”" });
    const wife = pawn(mj, { pal: 'blue', name: "पत्नी", pos: [X + 2.4, 0, 0], s: 1.2 });
    const jug = part(mj, cyl(0.16, 0.36, 14), { pal: 'paper', name: "उसके हाथों के लिए पानी" }); jug.userData.home = null;
    const an = asm('animales', root, { title: "तीनों पशु", sub: "हर एक को उसके हाथों के लिए पानी लाने का हुक्म" });
    const AN = [[-1.6, 3.2, 0.55], [0.4, 3.4, 0.4], [3.6, 2.8, 1.25]].map(([dx, dz, s], i) => {
      const g = beast(an, s, { name: `${M.ANIMALS[i].key === 'caballo' ? "घोड़ा, उसका इकलौता" : M.ANIMALS[i].es}`, pal: 'paper' });
      g.position.set(X + dx, 0, dz); g.rotation.y = Math.PI / 2; return g;
    });
    const es = asm('escalada', root, { title: "तीव्रता का क्रम", sub: "हर हत्या पिछली से बदतर" });
    const steps = M.ANIMALS.map((a, i) => block(es, i === 2 ? 'red' : 'paper', `हुक्म ${i + 1}: ${a.es}`));
    const wb = block(es, 'blue', "हुक्म 4: पत्नी आज्ञा मानती है");
    const kin = pawns(rm, 3, { pal: 'paper', name: "माता-पिता और स्वजन दरवाज़े पर, भोर में", o: [X - 5, 0, -3], r: 3 });
    let p = M.tableU(0);
    labels.push(...M.ANIMALS.map((a, i) => live(() => p.k > i + 0.5 && p.out < 0.5 ? V(X + 6.6, 0.6 + 0.9 * (i + 1), -2.5) : null, () => `${i + 1}. «¡${a.es === 'cavallo' ? "Don cavallo" : a.es[0].toUpperCase() + a.es.slice(1)}, danos agua a las manos!»`, 'tick')),
      live(() => p.obey > 0.5 && p.out < 0.5 ? V(X + 6.6, 4.5, -2.5) : null, () => "4. «Levantadvos et datme agua a las manos.»", "vec blue"),
      live(() => p.k > 1.5 && p.k < 2.6 && p.out < 0.5 ? V(X + 1, 3, 3.4) : null, () => "“más de çient pedaços”", 'mark'),
      live(() => p.dawn > 0.5 && p.out < 0.5 ? V(X - 5, 2.2, -3) : null, () => "«¡Callad, sinon todos … somos muertos!»", 'mark'));
    ups.push(s => {
      const u = M.U(s, 'table'); p = M.tableU(u);
      const o = 1 - p.out, c = M.clk(s, 'table');
      AN.forEach((g, i) => { const d = smooth(i + 0.55, i + 0.95, p.k); g.rotation.x = d * Math.PI / 2 * o; g.visible = true; });
      // the sword swings toward the animal being killed
      const k = Math.min(Math.floor(p.k), 2), sw0 = AN[k].position;
      const hit = frac(p.k) > 0.4 && frac(p.k) < 0.95 && p.k < 3;
      T1.set(X - 2.4, 1.2, 0.4); if (hit) T1.lerp(sw0.clone().setY(1.2), 0.75);
      sw.position.copy(T1); sw.rotation.y = hit ? Math.atan2(sw0.x - X, sw0.z) : 0; sw.rotation.x = hit ? 0.6 * Math.sin(TAU * c) : 0;
      mozo.position.set(hit ? X - 1.6 : X - 2.4, 0, 0);
      steps.forEach((b, i) => { const g = smooth(i + 0.8, i + 1, p.k) * o; b.visible = g > 0.01; place(b, X + 5.6, X + 6.4, 0, 0.9 * (i + 1) * g + 0.001, -2.9, -2.1); });
      const w = p.obey * o; wb.visible = w > 0.01; place(wb, X + 5.6, X + 6.4, 0, 4 * w + 0.001, -1.8, -1.0);
      wife.position.set(X + 2.4 - 3.4 * p.obey * (1 - p.dawn), 0, 0.6 * p.obey);
      jug.visible = p.obey > 0.1 && o > 0.5; jug.position.copy(wife.position).add(V(-0.3, 0.9, 0.3));
      kin.begin(); if (p.dawn > 0.05 && o > 0.5) for (let i = 0; i < 3; i++) kin.put(X - 6.2 + i * 0.9, 0, -3, p.dawn); kin.end();
    });
  }

  // ---------- the moral: power shown at once, or too late ----------
  {
    const X = ST.power;
    const fl = asm('sala', root, { title: "दो विवाह", sub: "दामाद का, और फिर ससुर की नक़ल" });
    slab(fl, 18, 0.3, 8, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "फ़र्श" });
    const saw = (cx, nm, a, b) => {
      const g = asm(nm.key, root, { title: nm.title, sub: nm.sub });
      part(g, CONE, { pal: 'dark', tone: 'lo', name: "धुरी", pos: [cx, 0.5, 0] });
      const beam = new THREE.Group(); beam.position.set(cx, 1.05, 0); g.add(beam);
      part(beam, box(6, 0.16, 0.8, 0.03), { pal: 'paper', name: "घर में शक्ति-संतुलन" });
      const L1 = pawn(beam, { pal: a.pal, name: a.name, pos: [-2.6, 0.08, 0], s: 1.1 }), L2 = pawn(beam, { pal: b.pal, name: b.name, pos: [2.6, 0.08, 0], s: 1.1 });
      return { beam, L1, L2 };
    };
    const A = saw(X - 4.6, { key: 'yerno', title: "नौजवान और उसकी पत्नी", sub: "वह पहली रात “वह कौन है” दिखा देता है" }, { pal: 'red', name: "युवक" }, { pal: 'blue', name: "उसकी पत्नी" });
    const B = saw(X + 4.6, { key: 'suegro', title: "ससुर और उसकी पत्नी", sub: "वह एक मुर्ग़े को मारता है, बरसों देर से" }, { pal: 'paper', name: "ससुर" }, { pal: 'blue', name: "उसकी पत्नी" });
    const gallo = asm('gallo', root, { title: "मुर्ग़ा", sub: "“tarde vos acordastes”" });
    const rooster = beast(gallo, 0.35, { name: "वह मुर्ग़ा जिसे वह मारता है", pal: 'paper' }); rooster.position.set(X + 2.6, 0, 1.6);
    const TILT = 0.22;
    let p = M.powerU(0);
    labels.push(mark("«Si al comienço non muestras qui eres,", () => V(X - 7, 4.6, -1), 'board'), mark("nunca podrás después cuando quisieres.»", () => V(X - 6.4, 4.0, -1), 'board'),
      mark("al comienzo", () => V(X - 6.2, -0.9, 3), "vec red"), mark('tarde', () => V(X + 4.2, -0.9, 3), "vec blue"),
      live(() => p.father > 0.5 && p.out < 0.5 ? V(X + 3.4, 3.2, 1.2) : null, () => "«ya bien nos conosçemos»", 'mark'));
    ups.push(s => {
      p = M.powerU(M.U(s, 'power'));
      const o = 1 - p.out;
      A.beam.rotation.z = TILT - 2 * TILT * p.son * o;   // from her side down to his
      B.beam.rotation.z = -TILT + 0.04 * Math.sin(TAU * p.father) * o;   // his attempt does nothing
      rooster.visible = p.father > 0.02 && o > 0.02; rooster.rotation.x = smooth(0.6, 0.9, p.father) * Math.PI / 2;
    });
  }

  // ---------- the romance: eight syllables, á-a in the even lines, a refrain ----------
  {
    const X = ST.octo, W0 = X - 5.4;
    const vg = asm('versos', root, { title: "romance की शुरुआत", sub: "चार octosílabos और estribillo" });
    const rows = M.OCTO.map((l, j) => verso(vg, l.syl.length, { pos: [W0, 0, -3 + j * 1.5], stress: l.stress, name: i => `“${l.syl[i]}”: “${l.line}” का अक्षर ${i + 1}`, pal: l.refrain ? 'base' : 'paper' }));
    const ry = asm('rima', root, { title: "तुक (rima asonante)", sub: "हर सम पंक्ति में á-a: अंतिम बलाघात से आगे केवल स्वर" });
    const ties = [lazo(ry, { pal: 'red', name: "á-a: Granada, Vivarambla" }), lazo(ry, { pal: 'red', name: "á-a: Vivarambla, Alhama" })];
    const tot = M.OCTO.map((l, j) => M.OCTO.slice(0, j).reduce((a, m) => a + m.syl.length, 0));
    const marked = new Set();
    let p = M.octoU(0);
    labels.push(...M.OCTO.map((l, j) => mark(l.line, () => V(W0 - 0.4, 0.2, -3 + j * 1.5), 'tick')),
      ...M.OCTO.map((l, j) => live(() => p.count >= tot[j] + 0.5 ? V(W0 + rows[j].width + 0.6, 0.3, -3 + j * 1.5) : null, () => `${Math.min(Math.max(Math.floor(p.count - tot[j]), 0), l.syl.length)}`, 'board')),
      live(() => p.rhyme > 0.5 && p.out < 0.5 ? V(X + 4.2, 2.2, 1) : null, () => 'á-a', "vec red"));
    ups.push(s => {
      p = M.octoU(M.U(s, 'octo'));
      const o = 1 - p.out;
      rows.forEach((r, j) => r.show(o > 0.5 ? Math.max(0, Math.min(r.blocks.length, Math.floor(p.count - tot[j]))) : 0));
      // the last stressed syllable of each even line (and the refrain's) turns red as the rhyme is found
      const want = p.rhyme > 0.3 && o > 0.5;
      [[1, 6], [3, 6], [4, 3]].forEach(([j, i]) => { const k = `${j}.${i}`; if (want !== marked.has(k)) { rows[j].mark(i, want ? 'red' : M.OCTO[j].refrain ? 'base' : 'paper'); want ? marked.add(k) : marked.delete(k); } });
      ties[0].set(rows[1].at(6), rows[3].at(6), 0.8, p.rhyme * o, V(0, 1, 0));
      ties[1].set(rows[3].at(6), rows[4].at(3), 0.8, p.rhyme * o, V(0, 1, 0));
    });
  }

  // ---------- Romance de la pérdida de Alhama: Granada, 1482 ----------
  {
    const X = ST.alhama;
    const ci = asm('granada', root, { title: "ग्रानादा (एक योजना, पैमाने के अनुसार नहीं)", sub: "फाटक, Zacatín, अलहाम्ब्रा की पहाड़ी" });
    slab(ci, 18, 0.3, 11, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "ग्रानादा नगर" });
    slab(ci, 1.6, 1.6, 0.6, [X - 6.5, 0.8, -3], { pal: 'paper', name: "La puerta de Elvira" });
    slab(ci, 1.6, 1.6, 0.6, [X - 6.5, 0.8, 3.4], { pal: 'paper', name: "La puerta de Vivarambla" });
    slab(ci, 6, 0.06, 0.9, [X - 2.4, 0.03, 0.6], { pal: 'paper', tone: 'lo', name: "El Zacatín, बाज़ार की गली" });
    const ah = asm('alhambra', root, { title: "अलहाम्ब्रा", sub: "अपनी पहाड़ी पर नस्री महल-क़िला" });
    slab(ah, 6, 1.6, 5, [X + 5.4, 0.8, -1], { pal: 'paper', tone: 'lo', name: "अलहाम्ब्रा की पहाड़ी" });
    for (const [dx, dz, h] of [[-1.8, -2.2, 2.4], [0.4, -2.2, 1.8], [2.2, -1.6, 2.8], [-1.6, 0.6, 1.4]]) slab(ah, 0.9, h, 0.9, [X + 5.4 + dx, 1.6 + h / 2, -1 + dz], { pal: 'paper', name: "अलहाम्ब्रा की एक मीनार" });
    const tr = [-0.8, 0.8].map(dz => { const m = part(ah, CONE, { pal: 'dark', name: "“sus añafiles de plata”: तुरहियाँ", pos: [X + 3.2, 2.2, -1 + dz], rot: [0, 0, Math.PI / 2] }); m.scale.set(0.3, 0.8, 0.3); m.userData.home = null; return m; });
    const ky = asm('rey', root, { title: "मूर राजा", sub: "“Paseábase el rey moro / por la ciudad de Granada”" });
    const king = new THREE.Group(); ky.add(king);
    part(king, box(1.0, 0.5, 0.36, 0.05), { pal: 'red', tone: 'mid', name: "उसका घोड़ा", pos: [0, 0.55, 0] });
    pawn(king, { pal: 'red', name: "राजा", pos: [0, 0.8, 0], s: 0.9 });
    const lt = asm('cartas', root, { title: "पत्र", sub: "“que Alhama era ganada”" });
    const letter = part(lt, box(0.5, 0.06, 0.36, 0.01), { pal: 'paper', tone: 'hi', name: "अलहामा से चिट्ठियाँ" }); letter.userData.home = null;
    const toA = arrow(lt, 'dark', { r: 0.05, head: 0.35, headR: 0.15, name: `अलहामा की ओर, लगभग ${M.ALHAMA.km} km दक्षिण-पश्चिम` });
    setArrow(toA, V(X - 7.4, 0.4, 5.2), V(-2, 0, 0.6));
    const cr = asm('moros', root, { title: "वेगा और ग्रानादा के मूर", sub: "“uno a uno y dos a dos”" });
    const crowd = pawns(cr, 14, { pal: 'paper', name: "युद्ध के लिए बुलाए गए मूर", o: [X + 1, 0, 2], r: 6 });
    const viejo = pawn(cr, { pal: 'paper', name: "एक बूढ़ा मूर: “¿Para qué nos llamas, rey?”", pos: [X - 0.6, 0, 3.2], s: 1.1 });
    const af = asm('alfaqui', root, { title: "Alfaquí", sub: "इस्लामी विधि का एक विद्वान, “de barba crecida y cana”" });
    const alf = pawn(af, { pal: 'blue', name: "Alfaquí", pos: [X + 1.0, 0, 3.6], s: 1.15 });
    const path = [V(X - 6.5, 0, -2), V(X - 6.5, 0, 2.6), V(X - 4.8, 0, 0.6), V(X + 0.4, 0, 0.6), V(X + 3.2, 1.6, -0.2)];
    const L = [0]; for (let i = 1; i < path.length; i++) L.push(L[i - 1] + path[i].distanceTo(path[i - 1]));
    const along = (t, out) => { const d = t * L.at(-1); let i = 1; while (i < L.length - 1 && L[i] < d) i++; return out.lerpVectors(path[i - 1], path[i], (d - L[i - 1]) / (L[i] - L[i - 1])); };
    const spots = Array.from({ length: 14 }, (_, i) => [X - 0.2 + (i % 7) * 0.7, 1.4 + Math.floor(i / 7) * 0.8 + (i % 2) * 0.2]);
    let p = M.alhamaU(0);
    labels.push(mark("la puerta de Elvira", () => V(X - 6.5, 2.1, -3)), mark("la de Vivarambla", () => V(X - 6.5, 2.1, 3.4)), mark("el Zacatín", () => V(X - 2.4, 0.4, 1.4)),
      mark("el Alhambra", () => V(X + 5.4, 5, -1.6), 'board'), mark(`अलहामा (${M.ALHAMA.km} km)`, () => V(X - 9.2, 0.6, 5.6)),
      live(() => p.letters > 0.1 && p.ride < 0.3 ? king.position.clone().add(V(0, 2.2, 0)) : null, () => "“Las cartas echó en el fuego”", "vec red"),
      live(() => p.call > 0.5 && p.viejo < 0.5 ? V(X + 3, 4, 1) : null, () => "“que se toquen sus trompetas”", 'mark'),
      live(() => p.viejo > 0.5 && p.alfaqui < 0.5 ? V(X - 0.6, 2, 3.2) : null, () => "«¿Para qué nos llamas, rey?»", 'mark'),
      live(() => p.alfaqui > 0.5 && p.out < 0.5 ? V(X + 1, 2.1, 3.6) : null, () => "«Bien se te emplea, buen rey»", "vec blue"),
      live(() => p.out < 0.5 ? V(X + 6.4, 0.5, 4.6) : null, () => "—¡Ay de mi Alhama!", "vec red"));
    ups.push(s => {
      const u = M.U(s, 'alhama'), c = M.clk(s, 'alhama'); p = M.alhamaU(u);
      const o = 1 - p.out;
      letter.visible = p.letters > 0.02 && p.letters < 0.98;
      arcAt(V(X - 9, 0.5, 5.4), V(X - 6.5, 1.6, -2), 2.4, 0.4, p.letters, T1); letter.position.copy(T1);
      along(p.ride, T2); king.position.copy(T2);
      T1.copy(along(Math.min(p.ride + 0.02, 1), V())).sub(T2); if (T1.lengthSq() > 1e-6) king.rotation.y = Math.atan2(-T1.z, T1.x);
      tr.forEach((m, i) => { m.visible = p.call > 0.02 && o > 0.02; m.scale.set(0.3, 0.8 + 0.15 * p.call * Math.sin(TAU * (c * 2 + i / 2)) ** 2, 0.3); });
      crowd.begin(); spots.forEach(([x, z], i) => { const g = smooth(i / 20, i / 20 + 0.3, p.crowd) * o; if (g > 0.01) crowd.put(x, 0, z, g); }); crowd.end();
      viejo.visible = p.viejo > 0.02 && o > 0.02; alf.visible = p.alfaqui > 0.02 && o > 0.02;
      viejo.position.y = alf.position.y = 0;
    });
  }

  // ---------- text and art: the romance, Pradilla's painting, Lorca's ballad ----------
  {
    const X = ST.compare;
    const tx = asm('romance', root, { title: "Romance", sub: "अज्ञात कवि, पंद्रहवीं सदी की एक सीमांत गीत-कथा" });
    const R = leaf(tx, M.OCTO.slice(0, 4).map(l => l.line.length).concat([17, 0, 20, 25, 23, 18]), { pos: [X - 7.4, 0, 0], width: 3.6, gap: 0.42, name: "Romance de la pérdida de Alhama", lineName: i => i < 4 ? `“${M.OCTO[i].line}”` : "romance की एक पंक्ति" });
    R.mark(4, 'red');
    const ar = asm('pradilla', root, { title: `${M.PRADILLA.title} (${M.PRADILLA.year})`, sub: `${M.PRADILLA.artist}; ${M.PRADILLA.where}` });
    slab(ar, 7.4, 4.6, 0.2, [X + 1, 2.6, -0.4], { pal: 'paper', tone: 'mid', name: "कैनवस" });
    slab(ar, 7.0, 0.5, 0.5, [X + 1, 0.85, 0], { pal: 'base', tone: 'lo', name: "ग्रानादा के बाहर की ज़मीन" });
    for (const [dx, h] of [[-2.6, 1.4], [-1.9, 1.0], [-1.2, 1.7]]) slab(ar, 0.5, h, 0.2, [X + 1 + dx, 3.6 + h / 2, -0.25], { pal: 'base', tone: 'lo', name: "ग्रानादा की मीनारें, पीछे" });
    const nas = pawns(ar, 3, { pal: 'blue', name: "बोआब्दिल और उसके थोड़े से अनुयायी, चाबियाँ लेकर निकलते हुए", o: [X - 1, 1.1, 0.2], r: 3 });
    const cas = pawns(ar, 6, { pal: 'red', name: "इसाबेल और फ़र्नान्दो और उनका दरबार, घोड़ों पर प्रतीक्षा करते हुए", o: [X + 3, 1.1, 0.2], r: 3 });
    nas.begin(); [[-1.6, 1.0], [-2.3, 0.8], [-2.9, 0.8]].forEach(([dx, s]) => nas.put(X + 1 + dx, 1.1, 0.2, s)); nas.end();
    cas.begin(); [[1.2, 1.0], [1.9, 1.0], [2.5, 0.8], [3.0, 0.8], [2.2, 0.7], [2.8, 0.7]].forEach(([dx, s], i) => cas.put(X + 1 + dx, 1.1, i > 3 ? -0.1 : 0.2, s)); cas.end();
    const lg = asm('lorca', root, { title: `Lorca, ${M.LORCA.book} (${M.LORCA.year})`, sub: "romance का रूप, पाँच सदी बाद" });
    const Lr = leaf(lg, [23, 26, 23, 26], { pos: [X + 8.4, 0, 0], width: 2.8, gap: 0.42, name: "“Prendimiento de Antoñito el Camborio”", lineName: i => ["“Antonio Torres Heredia,”", "“hijo y nieto de Camborios,”", "“con una vara de mimbre”", "“va a Sevilla a ver los toros.”"][i] });
    const tie1 = lazo(root, { pal: 'red', name: "साझा विषय: ग्रानादा की हानि" }), tie2 = lazo(root, { pal: 'blue', name: "साझा रूप: octosílabo romance" });
    let p = M.compareU(0);
    labels.push(mark('texto', () => V(X - 9.2, R.height + 0.6, 0), 'board'), mark('arte', () => V(X - 2.4, 5.6, 0), 'board'), mark('1928', () => V(X + 7.4, Lr.height + 0.6, 0), 'board'),
      live(() => p.tie > 0.5 && p.out < 0.5 ? V(X - 3, 5.8, 1.6) : null, () => "la pérdida", "vec red"),
      live(() => p.tie > 0.5 && p.out < 0.5 ? V(X + 1.6, -0.6, 2) : null, () => "la forma del romance", "vec blue"));
    ups.push(s => {
      p = M.compareU(M.U(s, 'compare'));
      const o = 1 - p.out;
      tie1.set(R.at(4), V(X - 1.2, 2.2, 0.4), 1.4, p.tie * o, V(0, 1, 0.4));
      tie2.set(R.at(1), Lr.at(1), 1.6, smooth(0.6, 0.8, M.U(s, 'compare')) * o, V(0, -1, 0.6));
    });
  }

  // ---------- the short answer: author and period, the theme, the whole work ----------
  {
    const X = ST.explain, LX = X - 9;
    const lf = asm('fragmento', root, { title: "अंश", sub: "Exemplo XXXV का अंत (कोई शीर्षक नहीं दिया गया, जैसा परीक्षा में होता है)" });
    const L = leaf(lf, M.END_LINES.map(l => l.length), { pos: [LX, 0, 0], width: 5.6, gap: 0.48, lineName: i => `“${M.END_LINES[i]}”` });
    M.END_MARKS.forEach(m => L.mark(m.line, 'red'));
    const pr = asm('pasos', root, { title: "तीन चालें", sub: M.STEPS.join(' · ') });
    const cubes = M.STEPS.map((s, i) => block(pr, 'red', `चरण ${i + 1}: ${s}`));
    const pa = asm('parrafo', root, { title: "अनुच्छेद", sub: "स्पेनिश में एक अनुच्छेद, लगभग 15 मिनट" });
    const pb = block(pa, 'blue', "अनुच्छेद");
    const tok = swarm(pr, TOKEN, 1, { pal: 'red', tone: 'hi', name: "सबूत रास्ते में", o: [X, 2, 0], r: 10 });
    const at = i => V(X + 0.6 + i * 2.2, 0, 0.3);
    let p = M.explainU(0);
    labels.push(...M.STEPS.map((s, i) => live(() => p.go > i + 0.8 && p.out < 0.5 ? at(i).add(V(-0.7, 2.2 + 0.9 * i, 0.8)) : null, () => ["Don Juan Manuel · la Edad Media", "el poder en el matrimonio", "el marco: la lección para el conde"][i], 'mark')),
      live(() => p.go > 2.9 && p.out < 0.5 ? V(X + 8.2, 3.6, 0) : null, () => "el párrafo", "vec blue"));
    ups.push(s => {
      p = M.explainU(M.U(s, 'explain'));
      const o = 1 - p.out;
      tok.begin();
      M.END_MARKS.forEach((m, i) => {
        const t = Math.min(Math.max(p.go - i, 0), 1) * o, a = at(i);
        if (t > 0.02 && t < 0.8) { arcAt(L.at(m.line), a.clone().setY(1), 1.6, 1.4, t / 0.8, T1); tok.put(T1.x, T1.y, T1.z, 1.4); }
        const g = smooth(0.75, 1, t); cubes[i].visible = g > 0.01; place(cubes[i], a.x - 0.7, a.x + 0.7, 0, 1.6 * g + 0.001, a.z - 0.5, a.z + 0.5);
      });
      tok.end();
      const k = smooth(2.9, 3, p.go) * o; pb.visible = k > 0.01; place(pb, X + 7.4, X + 9.2, 0, 3 * k + 0.001, -0.6, 0.8);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
