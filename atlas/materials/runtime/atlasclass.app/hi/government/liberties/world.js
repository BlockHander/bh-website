// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Rights are paper tablets standing on the page; people are paper pawns; courts, Congress and governments plain blocks;
// time runs left to right along graph paper. Colour code: red is the right or liberty at stake (the tablet a government
// action meets, unprotected speech, the Establishment wall, the district drawn by race, the reserved seats); blue is
// government power and order (its pushes, the Free Exercise wall, laws passed, the order pan, a second group of voters).
import * as THREE from 'three';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, dot, rod, setRod } from '../kit.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { bill: 0, relig: 30, gate: 60, tests: 90, press: 120, guns: 150, balance: 180, incorp: 210, accused: 240, privacy: 270, brown: 300, chain: 330, long: 360, districts: 390, seats: 420 };
const G = -2;   // the floor of every standing scene

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized every frame
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a floor slab, centred at (x, z), top at G
const floor = (parent, x, z, w, d, name = "फ़र्श") => part(parent, box(w, 0.2, d, 0.04), { pal: 'base', tone: 'faint', name, pos: [x, G - 0.1, z] });
// a person: a paper pawn standing at its group's origin
const bodyGeo = cyl(0.2, 0.5, 20, 0.1), headGeo = new THREE.SphereGeometry(0.14, 18, 12);
function pawn(parent, pal = 'paper', name = "व्यक्ति", s = 1) {
  const g = new THREE.Group(); parent.add(g);
  part(g, bodyGeo, { pal, name, pos: [0, 0.25, 0] }); part(g, headGeo, { pal, name, pos: [0, 0.64, 0] });
  g.scale.setScalar(s); return g;
}
// a tablet: a slab with a rounded top, standing on its base at the group's origin
const halfDisc = (r, d) => new THREE.CylinderGeometry(r, r, d, 32, 1, false, Math.PI / 2, Math.PI).rotateX(Math.PI / 2);
function tablet(parent, { w = 1.1, h = 1.3, d = 0.2, pal = 'paper', name = "पट्टिका" } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const a = part(g, box(w, h, d, 0.03), { pal, name, pos: [0, h / 2, 0] }), b = part(g, halfDisc(w / 2, d), { pal, name, pos: [0, h, 0] });
  g.paint = p => { a.material = b.material = shadeMat(p); };
  return g;
}
// a dashed guide between two world points
function guide(parent, a, b, color = COLOR.mid) {
  const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.14, gapSize: 0.1 }));
  l.computeLineDistances(); l.userData = { noEdge: true }; parent.add(l); return l;
}
const yr = y => Math.floor(y);

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and 3.1: government pushes, the Bill of Rights stops it ----------
  {
    const X = ST.bill, xs = M.AMEND.map((_, i) => X - 6.75 + 1.5 * i), zs = xs.map(x => -0.05 * (x - X) ** 2 + 1);
    floor(root, X, 0, 17, 9.5);
    const tabs = M.AMEND.map(([n, short], i) => {
      const a = asm(`a${i + 1}`, root, { title: `संशोधन ${n}`, sub: short });
      const t = tablet(a, { name: `संशोधन ${n}` }); t.position.set(xs[i], G, zs[i]); return t;
    });
    const gv = asm('gov', root, { title: "राष्ट्रीय सरकार", sub: "इसकी कार्रवाइयाँ, जो लोगों की ओर दबाव डालती हैं" });
    part(gv, box(15.5, 1.6, 0.8, 0.05), { pal: 'dark', name: "सरकार", pos: [X, G + 0.8, -3.6] });
    const pushes = xs.map(() => arrow(gv, 'blue', { r: 0.07, head: 0.34, headR: 0.19, name: "सरकारी कार्रवाई" }));
    const pp = asm('people', root, { title: "जनता", sub: "जिनकी स्वतंत्रताओं की रक्षा संशोधन करते हैं" });
    for (let i = 0; i < 13; i++) { const p = pawn(pp, 'paper', "व्यक्ति"); p.position.set(X - 6.6 + 1.1 * i + (i % 2) * 0.2, G, 3.1 + (i % 3) * 0.55); }
    let k = 0;
    labels.push(...M.AMEND.map(([n], i) => mark(n, () => V(xs[i], G + 1.0, zs[i] + 0.12), 'vec')),
      mark('government', () => V(X, G + 2.15, -3.6)), mark("लोग", () => V(X, G - 0.35, 4.9)),
      live(() => V(xs[k], G + 2.7, zs[k]), () => M.AMEND[k][1].split(',')[0].toLowerCase(), "vec red"));
    let last = -1;
    ups.push(s => {
      const b = M.billAt(M.clk(s, 'bill')); k = b.k;
      xs.forEach((x, i) => {
        setArrow(pushes[i], V(x, G + 0.75, -3.15), V(0, 0, i === k ? b.push * (zs[i] - 0.12 + 3.15) : 0));
      });
      const hit = b.hit > 0.5 ? k : -1;
      if (hit !== last) { tabs.forEach((t, i) => t.paint(i === hit ? 'red' : 'paper')); last = hit; }
    });
  }

  // ---------- 3.2 the lane between the Establishment and Free Exercise walls ----------
  {
    const X = ST.relig, W = 4.6, zr = r => -2.1 + 2.1 * r;
    floor(root, X, 0, 12.4, 7.4);
    const es = asm('estab', root, { title: "स्थापना खंड (Establishment Clause)", sub: "सरकार धर्म को प्रायोजित या स्थापित नहीं कर सकती" });
    part(es, box(0.4, 2.6, 7, 0.04), { pal: 'red', name: "स्थापना की दीवार", pos: [X - W - 0.4, G + 1.3, 0] });
    const fe = asm('freeex', root, { title: "स्वतंत्र आचरण खंड (Free Exercise Clause)", sub: "सरकार धर्म के पालन पर रोक नहीं लगा सकती" });
    part(fe, box(0.4, 2.6, 7, 0.04), { pal: 'blue', name: "स्वतंत्र आचरण की दीवार", pos: [X + W + 0.4, G + 1.3, 0] });
    lines(root, [X, G + 0.01, -3.4, X, G + 0.01, 3.4], COLOR.lo);
    const cs = asm('relcases', root, { title: "मामले", sub: "हर सरकारी कार्रवाई, जहाँ न्यायालय ने उसे रखा" });
    const toks = M.RELIG.map(r => { const m = part(cs, box(1.1, 0.5, 1.1, 0.05), { pal: Math.abs(r.x) === 1 ? 'paper' : 'base', name: r.name }); m.userData.home = null; return m; });
    let k = 0;
    labels.push(mark("स्थापना खंड (Establishment Clause)", () => V(X - W - 0.4, G + 3.0, 0), "vec red"), mark("स्वतंत्र आचरण खंड (Free Exercise Clause)", () => V(X + W + 0.4, G + 3.0, 0), "vec blue"),
      mark("प्रायोजन ←", () => V(X - 2.3, G - 0.05, 3.9)), mark("→ बाधा डालना", () => V(X + 2.3, G - 0.05, 3.9)), mark('neutral', () => V(X, G - 0.05, 3.9)),
      ...M.RELIG.map((r, i) => mark(`${r.short} ${r.year}`, () => V(X + r.x * (W - 0.6), G + 0.95 + (i === k ? 0.9 : 0), zr(r.row)))));
    ups.push(s => {
      const a = M.relAt(M.clk(s, 'relig')); k = a.k;
      M.RELIG.forEach((r, i) => { toks[i].position.set(X + r.x * (W - 0.6), G + 0.25 + (i === k ? a.go * 0.9 : 0), zr(r.row)); toks[i].material = shadeMat(i === k && a.go > 0.3 ? (r.x === -1 ? 'red' : r.x === 1 ? 'blue' : 'ink') : Math.abs(r.x) === 1 ? 'paper' : 'base'); });
    });
  }

  // ---------- 3.3 Tinker: through the schoolhouse gate, armbands kept ----------
  {
    const X = ST.gate, T = M.TINKER;
    floor(root, X, 0, 16, 6);
    const gt = asm('gate', root, { title: "विद्यालय का द्वार", sub: "विद्यार्थी इसके दोनों ओर अपने अधिकार बनाए रखते हैं" });
    [-1.6, 1.6].forEach(z => part(gt, box(0.45, 3.2, 0.45, 0.04), { pal: 'dark', name: "द्वार का खंभा", pos: [X, G + 1.6, z] }));
    part(gt, box(0.6, 0.4, 3.9, 0.04), { pal: 'dark', name: "द्वार की चौखट", pos: [X, G + 3.35, 0] });
    lines(root, [X - 7.5, G + 0.01, 0, X + 7.5, G + 0.01, 0], COLOR.lo);
    const st = asm('students', root, { title: "विद्यार्थी", sub: `${T.n} में से ${T.bands.length} काली पट्टियों में, जैसे Des Moines में` });
    const band = new THREE.TorusGeometry(0.2, 0.06, 10, 28).rotateX(Math.PI / 2);
    const kids = Array.from({ length: T.n }, (_, i) => { const p = pawn(st, 'paper', "विद्यार्थी", 1.25); if (T.bands.includes(i)) part(p, band, { pal: 'red', name: "काली बाँह-पट्टी (यहाँ लाल: अभिव्यक्ति)", pos: [0, 0.36, 0] }); return p; });
    labels.push(mark("विद्यालय का द्वार", () => V(X, G + 4.1, 0), 'board'), mark("विद्यालय के बाहर", () => V(X - 5, G - 0.4, 2.9)), mark("विद्यालय के भीतर", () => V(X + 5, G - 0.4, 2.9)),
      mark("बाँह-पट्टियाँ: प्रतीकात्मक अभिव्यक्ति", () => V(X - 4.6, G + 2.0, 0), "vec red"));
    ups.push(s => {
      const u = M.frac(M.clk(s, 'gate'), T.run);
      kids.forEach((p, i) => { const f = M.frac(u + i / T.n, 1), x = X - 7.2 + 14.4 * f; p.position.set(x, G, (i % 2 ? 0.45 : -0.45)); p.scale.setScalar(1.25 * M.smooth(f / 0.06) * M.smooth((1 - f) / 0.06)); });
    });
  }

  // ---------- 3.3 the zone of punishable speech shrinks: Schenck (1919) to Brandenburg (1969) ----------
  {
    const X = ST.tests, T = M.TESTS, P = (r, a) => V(X + r * Math.cos(a * Math.PI / 180), 0, r * Math.sin(a * Math.PI / 180));
    const pf = asm('allspeech', root, { title: "सारी अभिव्यक्ति", sub: "संरक्षित, जब तक वह लाल क्षेत्र या किसी अन्य असंरक्षित श्रेणी में न आए" });
    part(pf, cyl(T.R, 0.3, 64), { pal: 'paper', tone: 'lo', name: "संरक्षित अभिव्यक्ति", pos: [X, G + 0.15, 0] });
    const zn = asm('zone', root, { title: "वह अभिव्यक्ति जिसे सरकार दंडित कर सकती है", sub: "खतरनाक के रूप में: इसकी सीमा न्यायालय की कसौटी से तय होती है" });
    const zone = part(zn, cyl(1, 0.2, 64), { pal: 'red', name: "असंरक्षित: खतरनाक अभिव्यक्ति", mat: shadeMat('red', { opacity: 0.55 }) }); zone.userData.home = null;
    const pg = asm('pegs', root, { title: "अभिव्यक्ति के चार प्रकार", sub: "इस आधार पर रखे गए कि वे अब गैरकानूनी कार्रवाई कराने के कितने निकट हैं" });
    const pegs = M.PEGS.map(p => { const m = part(pg, cyl(0.2, 0.7, 24), { pal: 'paper', name: p.t, pos: [P(p.r, p.a).x, G + 0.65, P(p.r, p.a).z] }); return m; });
    let y = T.y0;
    labels.push(...M.PEGS.map(p => mark(p.t, () => P(p.r, p.a).add(V(0, G + 1.35, 0)))),
      live(() => V(X - 4.2, G + 3.4, -1.5), () => `${yr(y)}: ${M.testName(y)}`, 'board'));
    let lastIn = '';
    ups.push(s => {
      y = M.testYear(M.clk(s, 'tests')); const r = M.testR(y);
      zone.scale.set(r, 1, r); zone.position.set(X, G + 0.4, 0);
      const ins = M.PEGS.map(p => p.r < r ? 1 : 0).join('');
      if (ins !== lastIn) { pegs.forEach((m, i) => { m.material = shadeMat(ins[i] === '1' ? 'red' : 'paper'); }); lastIn = ins; }
    });
  }

  // ---------- 3.4 the Pentagon Papers: a prior restraint comes down, and is lifted ----------
  {
    const X = ST.press, Pr = M.PRESS;
    floor(root, X, 0, 18, 5);
    const tr = asm('track', root, { title: "प्रेस से पाठकों तक", sub: "New York Times की Pentagon Papers शृंखला" });
    part(tr, box(14, 0.15, 1.6, 0.03), { pal: 'board', tone: 'lo', name: "प्रकाशन का मार्ग", pos: [X, G + 0.08, 0] });
    part(tr, box(1.8, 1.8, 2.2, 0.06), { pal: 'dark', name: "प्रेस", pos: [X - 7.6, G + 0.9, 0] });
    for (let i = 0; i < 6; i++) { const p = pawn(tr, 'paper', "पाठक"); p.position.set(X + 7.3 + (i % 2) * 0.7, G, -1.2 + i * 0.5); }
    const sheets = Array.from({ length: Pr.n }, () => { const m = part(tr, box(0.7, 0.06, 1.0, 0.02), { pal: 'paper', tone: 'hi', name: "समाचार पत्र" }); m.userData.home = null; return m; });
    const gr = asm('restraint', root, { title: "पूर्व प्रतिबंध", sub: "प्रकाशन होने से पहले उसे रोकने वाला न्यायालय का आदेश" });
    const gate = part(gr, box(0.3, 1.8, 2.4, 0.04), { pal: 'red', name: "निषेधाज्ञा" }); gate.userData.home = null;
    const frame = asm('scotus', root, { title: "सर्वोच्च न्यायालय, June 30, 1971", sub: `${Pr.vote}: सरकार अपना भारी भार नहीं उठा सकी` });
    [-1.4, 1.4].forEach(z => part(frame, box(0.25, 3.4, 0.25, 0.03), { pal: 'dark', name: "चौखट", pos: [X, G + 1.7, z] }));
    // the papers' travel: a flow time that stops while the order stands, so every sheet waits behind it
    const N = 600, tau = new Float32Array(N + 1);
    for (let i = 1; i <= N; i++) tau[i] = tau[i - 1] + (1 - M.pressGate((i - 0.5) / N * Pr.run)) / N;
    const tauAt = u => { const f = u * N, i = Math.min(Math.floor(f), N - 1); return (tau[i] + (tau[i + 1] - tau[i]) * (f - i)) / tau[N]; };
    let ph = 0;
    labels.push(mark("प्रेस", () => V(X - 7.6, G + 2.3, 0)), mark('readers', () => V(X + 7.65, G + 1.35, 0)),
      live(() => V(X, G + 4.0, 0), () => ['publishing', "निषेधाज्ञा", "आदेश हटाया गया"][ph], "vec red"),
      live(() => V(X, G - 0.5, 2.6), () => Pr.dates[ph]));
    ups.push(s => {
      const c = M.clk(s, 'press'), u = M.frac(c, Pr.run), g = M.pressGate(c); ph = M.pressPhase(c);
      gate.position.set(X, G + 0.9 + 2.6 * (1 - g), 0); gate.visible = g > 0.01;
      const t = tauAt(u) * 3;   // three trips per run
      sheets.forEach((m, i) => { const f = M.frac(t + i / Pr.n, 1), x = X - 6.6 + 13.2 * f; m.position.set(x, G + 0.2, 0); m.scale.setScalar(M.smooth(f / 0.05) * M.smooth((1 - f) / 0.05)); });
    });
  }

  // ---------- 3.5 the Second Amendment: who it binds, and where ----------
  {
    const X = ST.guns, cx = [X - 2.1, X + 2.1], cz = [-2.4, -0.1];
    floor(root, X, -0.2, 14, 8.6);
    const gr = asm('gungrid', root, { title: "अधिकार कहाँ तक पहुँचता है", sub: "स्तंभ: घर पर, सार्वजनिक स्थान पर; पंक्तियाँ: संघीय कानून, राज्य और स्थानीय कानून" });
    const tiles = [0, 1].map(r => [0, 1].map(c => part(gr, box(3.8, 0.2, 2.0, 0.04), { pal: 'board', tone: 'lo', name: `${['federal', "राज्य और स्थानीय"][r]} कानून, ${["घर पर", "सार्वजनिक स्थान पर"][c]}`, pos: [cx[c], G + 0.1, cz[r]] })));
    const rt = asm('gunright', root, { title: "अधिकार, जैसे-जैसे मामले आते हैं", sub: "जहाँ न्यायालय ने इसे लागू किया है, वहाँ एक खंड उठता है" });
    const blocks = [0, 1].map(r => [0, 1].map(() => block(rt, 'red', "अधिकार लागू होता है")));
    const lim = asm('gunlimits', root, { title: "इतिहास द्वारा समर्थित सीमाएँ", sub: "Rahimi (2024): जिस व्यक्ति को विश्वसनीय खतरा पाया गया, उसे निरस्त्र किया जा सकता है" });
    const caps = [0, 1].map(r => [0, 1].map(() => block(lim, 'blue', "ऐतिहासिक सीमा", { opacity: 0.85 })));
    // the timeline in front
    const tl = asm('guntime', root, { title: "मामले", sub: "Heller, McDonald, Bruen, Rahimi" }), tx = y => X - 6 + 12 * (y - M.GUN.y0) / (M.GUN.y1 - M.GUN.y0), tz = 2.9;
    part(tl, box(12.2, 0.1, 0.12, 0.02), { pal: 'dark', name: "समयरेखा", pos: [X, G + 0.05, tz] });
    M.GUNCASES.forEach(k => part(tl, cyl(0.12, 0.35, 16), { pal: 'ink', name: k.name, pos: [tx(k.year), G + 0.18, tz] }));
    const cur = dot(tl, { r: 0.2, pal: 'red', name: "वर्ष" }); cur.userData.home = null;
    let y = M.GUN.y0;
    labels.push(mark("घर पर", () => V(cx[0], G + 0.1, cz[1] + 1.35)), mark("सार्वजनिक स्थान पर", () => V(cx[1], G + 0.1, cz[1] + 1.35)),
      mark('federal', () => V(X - 4.6, G + 0.1, cz[0]), 'axis'), mark('state', () => V(X - 4.6, G + 0.1, cz[1]), 'axis'),
      ...M.GUNCASES.map((k, i) => mark(`${k.name.split(' v. ').at(-1).replace('United States', 'Rahimi').replace('Chicago', 'McDonald')} ${k.year}`, () => V(tx(k.year), G - (i % 2 ? 0.75 : -0.5), tz + (i % 2 ? 0.5 : 0)))),
      live(() => V(tx(y), G + 0.75, tz), () => `${yr(y)}`, "vec red"));
    ups.push(s => {
      y = M.gunYear(M.clk(s, 'guns')); cur.position.set(tx(y), G + 0.2, tz);
      [0, 1].forEach(r => [0, 1].forEach(c => {
        const k = M.GUNCASES.find(q => q.tiles.some(([a, b]) => a === r && b === c)), h = 1.3 * M.smooth((y - k.year) / 0.8), lm = M.smooth((y - 2024) / 0.8) * (h > 0.05 ? 1 : 0);
        place(blocks[r][c], cx[c] - 1.6, cx[c] + 1.6, G + 0.2, G + 0.2 + h, cz[r] - 0.8, cz[r] + 0.8); blocks[r][c].visible = h > 0.02;
        place(caps[r][c], cx[c] - 1.6, cx[c] + 1.6, G + 0.2 + h, G + 0.2 + h + 0.22 * lm, cz[r] - 0.8, cz[r] + 0.8); caps[r][c].visible = lm > 0.02;
      }));
    });
  }

  // ---------- 3.6 the balance: liberty against order, case by case ----------
  {
    const X = ST.balance, L = 4.2, top = G + 3.0;
    floor(root, X, 0, 13, 5);
    const st = asm('fulcrum', root, { title: "न्यायालय का संतुलन", sub: "व्यक्तिगत स्वतंत्रता बनाम सार्वजनिक व्यवस्था और सुरक्षा" });
    part(st, new THREE.ConeGeometry(0.9, 2.9, 4).rotateY(Math.PI / 4), { pal: 'dark', name: "आधार-बिंदु", pos: [X, G + 1.45, 0] });
    const beam = part(st, box(2 * L + 0.6, 0.22, 0.5, 0.04), { pal: 'ink', name: "बीम" }); beam.userData.home = null;
    const lp = asm('libpan', root, { title: "स्वतंत्रता", sub: "व्यक्ति का अधिकार" }), op = asm('ordpan', root, { title: "व्यवस्था", sub: "सार्वजनिक व्यवस्था और सुरक्षा" });
    const pans = [[lp, 'red', "स्वतंत्रता का पलड़ा"], [op, 'blue', "व्यवस्था का पलड़ा"]].map(([a, pal, name]) => { const m = part(a, cyl(1.2, 0.18, 40), { pal, name }); m.userData.home = null; return m; });
    const strings = [0, 1].map(i => rod([lp, op][i], { r: 0.02, pal: 'dark', name: "लटकाने वाला हुक" }));
    const ck = asm('balcase', root, { title: "यह मामला", sub: "जीतने वाले पक्ष की ओर गिरा" });
    const tok = part(ck, box(0.9, 0.9, 0.9, 0.06), { pal: 'paper', tone: 'hi', name: "मामला" }); tok.userData.home = null;
    let k = 0, tip = 0;
    const end = sgn => V(X + sgn * L * Math.cos(tip), top + sgn * L * Math.sin(tip), 0);
    labels.push(live(() => end(-1).add(V(0, -2.4, 1.3)), () => 'liberty', "vec red"), live(() => end(1).add(V(0, -2.4, 1.3)), () => 'order', "vec blue"),
      live(() => V(X, top + 3.0, 0), () => `${M.BAL[k].name}, ${M.BAL[k].year}`, 'mark'),
      live(() => V(X, top + 2.45, 0), () => M.BAL[k].t, 'mark'));
    ups.push(s => {
      const b = M.balAt(M.clk(s, 'balance')); k = b.k; tip = -b.tilt * 0.2;
      beam.position.set(X, top, 0); beam.rotation.z = tip;
      [-1, 1].forEach((sg, i) => { const e = end(sg), p = e.clone().add(V(0, -1.6, 0)); pans[i].position.copy(p); setRod(strings[i], e, p); });
      const side = M.BAL[k].side === 1 ? -1 : 1, e = end(side), land = e.y - 1.6 + 0.09 + 0.45;
      tok.position.set(e.x, land + (top + 3.6 - land) * (1 - b.drop), 0); tok.scale.setScalar(Math.max(b.fade, 0.001));
    });
  }

  // ---------- 3.7 selective incorporation: each right lit against the states as its case arrives ----------
  {
    const X = ST.incorp, Y0 = M.INCR.y0, Y1 = M.INCR.y1, ux = 0.075, rows = M.INC.length + M.NOT_INC.length, dy = 0.5;
    const B = graphBoard(root, { at: [X - 6.4 - Y0 * ux, -4.2, 0], x: [Y0, Y1], y: [0, rows], unit: [ux, dy], grid: [10, 1], ticks: [20, 0], axes: false });
    const rowY = i => rows - 0.5 - i;
    const ft = asm('fourteenth', root, { title: "चौदहवाँ संशोधन, 1868", sub: "कोई राज्य किसी व्यक्ति को विधि की सम्यक प्रक्रिया के बिना जीवन, स्वतंत्रता या संपत्ति से वंचित नहीं करेगा" });
    setRod(rod(ft, { r: 0.05, pal: 'blue', name: "चौदहवाँ संशोधन" }), B.P(M.FOURTEENTH, 0, 0.05), B.P(M.FOURTEENTH, rows, 0.05));
    const inc = asm('incorporated', root, { title: "समाविष्ट अधिकार", sub: "अपने मामले से आगे, हर अधिकार राज्यों पर बाध्यकारी" });
    const pegs = M.INC.map((r, i) => { const m = part(inc, cyl(0.16, 0.5, 20).rotateX(Math.PI / 2), { pal: 'red', name: `${r.right} (${r.am}): ${r.kase}, ${r.year}` }); m.userData.home = null; return m; });
    const bars = M.INC.map(() => block(inc, 'red', "राज्यों पर बाध्यकारी", { opacity: 0.35 }));
    const ni = asm('notinc', root, { title: "कभी समाविष्ट नहीं हुए", sub: "ये केवल राष्ट्रीय सरकार पर बाध्यकारी हैं" });
    M.NOT_INC.forEach((r, j) => { const i = M.INC.length + j, a = B.P(Y0 + 2, rowY(i), 0.02), b = B.P(Y1 - 2, rowY(i), 0.02); place(block(ni, 'dark', `${r.right} (${r.am}): ${r.why}`, { opacity: 0.25 }), a.x, b.x, a.y - 0.06, a.y + 0.06, 0.01, 0.05); });
    const cur = rod(root, { r: 0.035, pal: 'ink', name: "वर्ष" });
    let y = Y0;
    labels.push(...B.tickLabels({ xName: 'year', yName: '' }),
      ...M.INC.map((r, i) => r.year < 1975 ? mark(`${r.right} · ${r.kase.split(' v. ')[0].replace('Chicago, B. & Q. R.R.', 'Chicago, B.&Q.')} ${r.year}`, () => B.P(r.year, rowY(i)).add(V(0.35, 0, 0.1)), 'board') : { cls: 'axis', html: `${r.right} · ${r.kase.split(' v. ')[0]} ${r.year}`, at: () => B.P(r.year, rowY(i)).add(V(-0.3, 0, 0.1)) }),
      ...M.INC.map((r, i) => ({ cls: 'tick', html: r.am, at: () => B.P(Y0, rowY(i)).add(V(-0.4, 0, 0)) })),
      ...M.NOT_INC.map((r, j) => mark(`${r.am} · ${r.right}: कभी नहीं (${r.why})`, () => B.P((Y0 + Y1) / 2, rowY(M.INC.length + j)).add(V(0, 0, 0.1)))),
      ...M.NOT_INC.map((r, j) => ({ cls: 'tick', html: r.am, at: () => B.P(Y0, rowY(M.INC.length + j)).add(V(-0.4, 0, 0)) })),
      mark("चौदहवाँ संशोधन, 1868", () => B.P(M.FOURTEENTH, rows).add(V(0.15, 0.4, 0)), 'board'),
      live(() => B.P(y, 0).add(V(0, -0.85, 0)), () => `${yr(y)}`, "vec red"));
    ups.push(s => {
      y = M.incYear(M.clk(s, 'incorp'));
      setRod(cur, B.P(y, 0, 0.06), B.P(y, rows, 0.06));
      M.INC.forEach((r, i) => {
        const g = M.smooth((y - r.year) / 3), p = B.P(r.year, rowY(i));
        pegs[i].position.set(p.x, p.y, 0.25 * g); pegs[i].scale.set(1, 1, Math.max(g, 0.001)); pegs[i].visible = g > 0.01;
        const e = B.P(Math.max(y, r.year), rowY(i)); place(bars[i], p.x, e.x, p.y - 0.09, p.y + 0.09, 0.01, 0.06); bars[i].visible = y > r.year + 0.3;
      });
    });
  }

  // ---------- 3.8 the accused, station by station ----------
  {
    const X = ST.accused, sx = k => X - 5.4 + 3.6 * k;
    floor(root, X, 0, 16, 6);
    const pt = asm('path', root, { title: "एक आपराधिक मामला", sub: "तलाशी से सज़ा तक" });
    part(pt, box(14.4, 0.12, 1.4, 0.03), { pal: 'board', tone: 'lo', name: "मार्ग", pos: [X, G + 0.06, 0.4] });
    const tabs = M.STAGES.map((st, k) => { const a = asm(`st${k}`, root, { title: `${st.at[0].toUpperCase() + st.at.slice(1)}: संशोधन ${st.am}`, sub: st.kase }); const t = tablet(a, { w: 1.2, h: 1.5, name: `संशोधन ${st.am}` }); t.position.set(sx(k), G, -1.4); return t; });
    const ac = asm('accused', root, { title: "अभियुक्त", sub: "अभियुक्त के अधिकारों को हर चरण में आगे ले जाना" });
    const who = pawn(ac, 'paper', "अभियुक्त", 1.4); who.traverse(o => { if (o.userData) o.userData.home = null; });
    const ev = part(ac, box(0.45, 0.45, 0.45, 0.04), { pal: 'dark', name: "बिना वारंट जब्त किए गए साक्ष्य" }); ev.userData.home = null;
    const card = part(ac, box(0.7, 0.9, 0.06, 0.02), { pal: 'blue', name: "Miranda चेतावनियाँ" }); card.userData.home = null;
    const law = pawn(ac, 'blue', "वकील, नियुक्त", 1.4);
    let s = 0;
    labels.push(...M.STAGES.map((st, k) => mark(st.am, () => V(sx(k), G + 1.0, -1.25), 'vec')), ...M.STAGES.map((st, k) => mark(st.at, () => V(sx(k), G - 0.4, 2.0))),
      live(() => V(X, G + 3.6, -1.4), () => M.STAGES[M.accStage(s)].kase, "vec red"));
    let last = -1;
    ups.push(st => {
      const a = M.accAt(M.clk(st, 'accused')); s = a.s;
      const k = M.accStage(s), w = s - Math.floor(s), walk = k < 3 ? M.ramp(0.6, 1, w) : 0, x = sx(k) + 3.6 * walk, sc = 1 - a.fade;
      const pos = s >= 4 ? sx(3) : x;
      who.position.set(pos, G + 0.12, 0.4); who.scale.setScalar(1.4 * Math.max(sc, 0.001));
      // stage 0: the evidence, seized illegally, is thrown out
      const drop = k === 0 ? M.ramp(0.2, 0.55, w) : 1;
      ev.position.set(sx(0) + 0.7, G + 0.35 + 0.6 - 3.2 * drop * drop, 0.4 + 1.6 * drop); ev.visible = drop < 0.98 && sc > 0.5; ev.scale.setScalar(1 - drop * 0.6);
      card.position.set(pos + 0.55, G + 1.3, 0.4); card.visible = k >= 1 && !(k === 1 && w < 0.2) && sc > 0.5;
      const lw = k >= 2 && !(k === 2 && w < 0.2); law.visible = lw; law.position.set(pos - 0.8, G + 0.12, 0.9); law.scale.setScalar(1.4 * Math.max(sc, 0.001) * (k === 2 ? M.ramp(0.2, 0.4, w) : 1));
      if (k !== last) { tabs.forEach((t, i) => t.paint(i === k ? 'red' : 'paper')); last = k; }
    });
  }

  // ---------- 3.9 privacy: a right recognised, then overruled and returned to the states ----------
  {
    const X = ST.privacy, Y0 = M.PRV.y0, Y1 = M.PRV.y1, ux = 0.17;
    const B = graphBoard(root, { at: [X - 6 - Y0 * ux, -3.2, 0], x: [Y0, Y1], y: [0, 4], unit: [ux, 1], grid: [5, 1], ticks: [10, 0], axes: false });
    const rb = asm('ribbon', root, { title: "गर्भपात का संवैधानिक अधिकार", sub: "Roe (1973) से Dobbs (2022) तक" });
    const ribs = [block(rb, 'red', "संरक्षित: Roe की तिमाहियाँ"), block(rb, 'red', "संरक्षित: Casey का अनुचित-बोझ मानक")];
    const gw = asm('griswold', root, { title: "Griswold v. Connecticut, 1965", sub: "Bill of Rights की “छायाओं (penumbras)” में निजता का अधिकार" });
    const gb = block(gw, 'blue', "निजता का अधिकार", { opacity: 0.6 });
    const pins = asm('privcases', root, { title: "मामले", sub: M.PRIV.map(p => p.name.split(' v. ')[0]).join(', ') });
    M.PRIV.forEach(p => setRod(rod(pins, { r: 0.025, pal: 'dark', name: p.name }), B.P(p.year, 0, 0.05), B.P(p.year, 3.6, 0.05)));
    const sts = asm('states', root, { title: "Dobbs के बाद: प्रत्येक राज्य", sub: "गर्भपात कानून, जो हर राज्य की जनता और विधायिका तय करती है" });
    const fifty = Array.from({ length: 50 }, (_, i) => { const m = part(sts, box(0.32, 0.32, 0.32, 0.03), { pal: 'paper', name: "एक राज्य" }); m.userData.home = null; m.position.copy(B.P(2023.5 + (i % 5) * 2.4, 0.35 + Math.floor(i / 5) * 0.34, 0.2)); return m; });
    const cur = rod(root, { r: 0.035, pal: 'ink', name: "वर्ष" });
    let y = Y0;
    labels.push(...B.tickLabels({ xName: 'year', yName: '' }),
      ...M.PRIV.map((p, i) => mark(`${p.name.split(' v. ')[0].replace('Planned Parenthood', 'Casey').replace('Roe', 'Roe').replace('Dobbs', 'Dobbs')} ${p.year}`, () => B.P(p.year, 3.6).add(V(0, 0.3 + (i % 2) * 0.4, 0)))),
      mark('trimesters', () => B.P(1982.5, 1.75)), mark("अनुचित बोझ", () => B.P(2007, 1.35)), mark("राज्य", () => B.P(2028, 3.95)),
      live(() => B.P(y, 0).add(V(0, -0.85, 0)), () => `${yr(y)}`, "vec red"));
    ups.push(s => {
      y = M.privYear(M.clk(s, 'privacy'));
      setRod(cur, B.P(y, 0, 0.08), B.P(y, 3.6, 0.08));
      const a = B.P(1973, 0), e = B.P(Math.min(Math.max(y, 1973), 2022), 0);
      // a taller block under Roe's trimesters, lower once Casey allows more regulation (undue burden)
      const c = B.P(Math.min(e.x > B.P(1992, 0).x ? 1992 : Math.max(y, 1973), 2022), 0);
      place(ribs[0], a.x, c.x, a.y, a.y + 1.4, 0.02, 0.5); ribs[0].visible = y > 1973.2;
      place(ribs[1], c.x, e.x, a.y, a.y + 1.0, 0.02, 0.5); ribs[1].visible = y > 1992.2;
      const g0 = B.P(1965, 0), g1 = B.P(Math.min(Math.max(y, 1965), Y1), 0); place(gb, g0.x, g1.x, g0.y, g0.y + 0.35, 0.02, 0.3); gb.visible = y > 1965.2;
      fifty.forEach((m, i) => { m.visible = y > 2022.3 + i * 0.015; });
    });
  }

  // ---------- 3.10 Brown: the wall between two schools comes down ----------
  {
    const X = ST.brown, Bn = M.BROWN, zs = [-2.4, -0.8, 0.8, 2.4];
    floor(root, X, 0, 13, 7);
    const wl = asm('wall', root, { title: "“पृथक किंतु समान”", sub: "Plessy v. Ferguson (1896), जिसे Brown (1954) ने पलट दिया" });
    const wall = part(wl, box(0.3, 2.2, 6.6, 0.04), { pal: 'red', name: "कानून द्वारा पृथक्करण" }); wall.userData.home = null;
    const rooms = asm('rooms', root, { title: "दो विद्यालय, फिर एक", sub: "डेस्क और छात्र" });
    const deskGeo = box(0.8, 0.12, 0.55, 0.03);
    const units = Array.from({ length: 24 }, (_, i) => {
      const g = new THREE.Group(); rooms.add(g);
      part(g, deskGeo, { pal: 'base', name: "डेस्क", pos: [0, 0.55, 0.42] });
      const p = pawn(g, i < 12 ? 'dark' : 'paper', "छात्र"); p.scale.setScalar(1.1);
      const r = Math.floor((i % 12) / 3), c = i % 3, a = V(X + (i < 12 ? -4.6 + 1.3 * c : 1.9 + 1.3 * c), G, zs[r]);
      // one room: the two groups alternate, seat by seat
      const j = i < 12 ? 2 * (i % 12) + (Math.floor(i / 6) % 2) : 2 * (i % 12) + 1 - (Math.floor((i - 12) / 6) % 2), rr = Math.floor(j / 6), cc = j % 6;
      const b = V(X - 4.4 + 1.76 * cc, G, zs[rr]);
      return { g, a, b };
    });
    let ph = 0;
    labels.push(live(() => V(X - 6.2, G + 3.0, -3.4), () => ph < 0.5 ? "Plessy v. Ferguson, 1896: “पृथक् पर समान”" : "Brown v. Board of Education, 1954: “स्वभावतः असमान”", 'board'));
    ups.push(s => {
      const b = M.brownAt(M.clk(s, 'brown')); ph = b.wall;
      wall.position.set(X, G + 1.1 - 2.3 * b.wall, 0); wall.visible = b.wall < 0.97;
      units.forEach(({ g, a, b: t }) => { g.position.lerpVectors(a, t, b.mix); g.scale.setScalar(Math.max(1 - b.fade, 0.001)); });
    });
  }

  // ---------- 3.10–3.11 movement → law → court ----------
  {
    const X = ST.chain, mx = X - 6, cx = X, kx = X + 6;
    floor(root, X, 0, 17, 6);
    const mv = asm('movement', root, { title: "आंदोलन", sub: "मार्च, बहिष्कार, धरने, पत्र: कानून में बदलाव के लिए दबाव" });
    for (let i = 0; i < 9; i++) { const p = pawn(mv, 'paper', "मार्च करने वाला", 1.2); p.position.set(mx - 1 + (i % 3) * 0.8, G, -1 + Math.floor(i / 3) * 0.9); }
    const cg = asm('congress', root, { title: "कांग्रेस", sub: "आंदोलन की माँगों को कानून में लिखता है" });
    part(cg, box(2.8, 1.6, 2.2, 0.05), { pal: 'paper', name: "कांग्रेस", pos: [cx, G + 0.8, 0] });
    part(cg, new THREE.SphereGeometry(0.75, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), { pal: 'paper', name: "गुंबद", pos: [cx, G + 1.6, 0] });
    const ct = asm('court', root, { title: "सर्वोच्च न्यायालय", sub: "तय करता है कि कानून टिकेगा या नहीं" });
    part(ct, box(3, 0.3, 2.2, 0.04), { pal: 'paper', name: "न्यायालय की सीढ़ियाँ", pos: [kx, G + 0.15, 0] });
    for (let i = 0; i < 5; i++) part(ct, cyl(0.14, 1.5, 16), { pal: 'paper', name: "स्तंभ", pos: [kx - 1.1 + 0.55 * i, G + 1.05, 0.6] });
    part(ct, box(3, 0.35, 2.2, 0.04), { pal: 'paper', name: "न्यायालय की छत", pos: [kx, G + 1.95, 0] });
    const tk = asm('demand', root, { title: "पहले माँग, फिर कानून", sub: "लाल आंदोलन की माँग के रूप में; नीला जब वह कानून बन जाए" });
    const dem = part(tk, box(0.55, 0.55, 0.55, 0.05), { pal: 'red', name: "माँग" }); dem.userData.home = null;
    const lawb = part(tk, box(0.9, 0.12, 0.65, 0.03), { pal: 'blue', name: "कानून" }); lawb.userData.home = null;
    let k = 0, a = 0, b = 0;
    const arc = (x0, x1, u, h) => V(x0 + (x1 - x0) * u, G + 2.4 + h * Math.sin(Math.PI * u), 0);
    labels.push(mark('movement', () => V(mx, G - 0.4, 2.2)), mark("कांग्रेस", () => V(cx, G - 0.4, 2.2)), mark("न्यायालय", () => V(kx, G - 0.4, 2.2)),
      live(() => V(mx, G + 3.6, 0), () => M.CHAIN[k].move, "vec red"),
      live(() => V(cx, G + 4.6, 0), () => a > 0.95 ? M.CHAIN[k].law : '', "vec blue"),
      live(() => V(kx, G + 3.6, 0), () => b > 0.95 ? M.CHAIN[k].short : '', 'mark'));
    ups.push(s => {
      const c = M.chainAt(M.clk(s, 'chain')); k = c.k; a = c.a; b = c.b;
      dem.position.copy(arc(mx, cx, c.a, 1.0)); dem.visible = c.a < 0.98;
      lawb.position.copy(arc(cx, kx, c.b, 1.0)); lawb.visible = c.a >= 0.98; lawb.scale.setScalar(Math.max(c.fade, 0.001));
    });
  }

  // ---------- 3.12 from the Emancipation Proclamation to equal protection ----------
  {
    const X = ST.long, Y0 = M.LNG.y0, Y1 = M.LNG.y1, ux = 0.066;
    const B = graphBoard(root, { at: [X - 6.4 - Y0 * ux, -3.2, 0], x: [Y0, Y1], y: [0, 3.8], unit: [ux, 1], grid: [10, 1], ticks: [20, 0], axes: false });
    const ev = asm('events', root, { title: "मील के पत्थर", sub: "Bill of Rights से नागरिक अधिकार कानूनों तक" });
    const em = asm('emancipation', root, { title: "Emancipation Proclamation और Thirteenth Amendment", sub: "1863: विद्रोही राज्यों में स्वतंत्रता; 1865: हर जगह दासता समाप्त" });
    const hOf = i => 0.7 + 0.85 * M.LONG[i].L;
    const pins = M.LONG.map((e, i) => { const m = rod(e.red ? em : ev, { r: 0.05, pal: e.red ? 'red' : e.grey ? 'dark' : 'ink', name: e.t }); return m; });
    const heads = M.LONG.map(e => { const m = dot(e.red ? em : ev, { r: 0.13, pal: e.red ? 'red' : e.grey ? 'dark' : 'ink', name: e.t }); m.userData.home = null; return m; });
    const cur = rod(root, { r: 0.035, pal: 'ink', name: "वर्ष" });
    let y = Y0;
    labels.push(...B.tickLabels({ xName: 'year', yName: '' }),
      ...M.LONG.map((e, i) => ({ cls: e.r ? 'axis' : 'board', html: e.t, at: () => y >= e.year ? B.P(e.year, hOf(i)).add(V(e.r ? -0.2 : 0.2, 0, 0.05)) : null })),
      live(() => B.P(y, 0).add(V(0, -0.85, 0)), () => `${yr(y)}`, "vec red"));
    ups.push(s => {
      y = M.longYear(M.clk(s, 'long'));
      setRod(cur, B.P(y, 0, 0.08), B.P(y, 3.8, 0.08));
      M.LONG.forEach((e, i) => { const g = M.smooth((y - e.year) / 3); setRod(pins[i], B.P(e.year, 0, 0.06), B.P(e.year, hOf(i) * g, 0.06)); heads[i].position.copy(B.P(e.year, hOf(i) * g, 0.06)); heads[i].visible = pins[i].visible = g > 0.02; });
    });
  }

  // ---------- 3.12 Shaw v. Reno: a district drawn by race ----------
  {
    const X = ST.districts, Gd = M.GRID, s = 0.95, px = x => X + (x - (Gd.w - 1) / 2) * s, pz = y => (y - (Gd.h - 1) / 2) * s;
    floor(root, X, 0, Gd.w * s + 1, Gd.h * s + 1);
    const vt = asm('voters', root, { title: "मतदाता", sub: `एक काल्पनिक राज्य: ${Gd.w * Gd.h} मतदान क्षेत्र; नीला समूह उनमें ${Math.round(100 * M.SH_ALL)}% है` });
    for (let x = 0; x < Gd.w; x++) for (let y = 0; y < Gd.h; y++) part(vt, new THREE.SphereGeometry(0.13, 16, 10), { pal: M.MINOR.has(`${x},${y}`) ? 'blue' : 'ink', tone: 'mid', name: M.MINOR.has(`${x},${y}`) ? "मतदान क्षेत्र, अधिकांशतः अल्पसंख्यक समूह का" : "मतदान क्षेत्र", pos: [px(x), G + 0.45, pz(y)] });
    const ds = asm('district', root, { title: "एक ज़िला", sub: "पहले सुसंहत, फिर उस पट्टी के साथ खींचा गया जहाँ नीला समूह रहता है" });
    const tiles = new Map();
    for (let x = 0; x < Gd.w; x++) for (let y = 0; y < Gd.h; y++) { const k = `${x},${y}`; if (M.COMPACT.has(k) || M.SNAKE.has(k)) tiles.set(k, block(ds, 'red', "ज़िले में", { opacity: 0.55 })); }
    let u = 0;
    labels.push(live(() => V(X - 5.4, G + 2.6, -3.6), () => u < 0.5 ? `एक सुसंहत जिला: ${Math.round(100 * M.SH_COMPACT)}% नीला` : `नस्ल के आधार पर खींचा गया जिला: ${Math.round(100 * M.SH_SNAKE)}% नीला`, 'board'));
    ups.push(st => {
      u = M.distU(M.clk(st, 'districts'));
      for (const [k, m] of tiles) {
        const [x, y] = k.split(',').map(Number), stg = M.smooth(u * 2.2 - x / Gd.w * 1.2);
        const h = (M.COMPACT.has(k) ? 1 - stg : 0) + (M.SNAKE.has(k) ? stg : 0);
        place(m, px(x) - s / 2 + 0.03, px(x) + s / 2 - 0.03, G, G + 0.3 * h, pz(y) - s / 2 + 0.03, pz(y) + s / 2 - 0.03); m.visible = h > 0.02;
      }
    });
  }

  // ---------- 3.13 affirmative action: 100 seats ----------
  {
    const X = ST.seats, S = M.SEATS, s = 0.82, px = c => X + (c - 4.5) * s, pz = r => (r - 4.5) * s;
    floor(root, X, 0, 10 * s + 1, 10 * s + 1);
    const ss = asm('seats', root, { title: "100 विद्यार्थियों की एक कक्षा", sub: "University of California, Davis का चिकित्सा विद्यालय" });
    const reserved = i => Math.floor(i / 10) >= 8 && i % 10 < 8;
    const seats = Array.from({ length: S.n }, (_, i) => { const m = part(ss, box(0.62, 0.3, 0.62, 0.04), { pal: 'paper', name: "सीट" }); m.userData.home = null; return m; });
    const qa = asm('quota', root, { title: "कोटा", sub: `100 में से ${S.reserved} सीटें एक विशेष प्रवेश कार्यक्रम के लिए आरक्षित` });
    const qs = seats.map((_, i) => reserved(i) ? block(qa, 'red', "आरक्षित सीट") : null);
    const pl = asm('plus', root, { title: "नस्ल एक कारक के रूप में", sub: "हर आवेदक के लिए व्यक्तिगत समीक्षा में तौला गया (Bakke, Grutter); SFFA, 2023 द्वारा समाप्त" });
    const caps = seats.map(() => block(pl, 'red', "नस्ल पर विचार किया गया", { opacity: 0.5 }));
    let a = M.seatsAt(0);
    labels.push(live(() => V(X - 4.3, G + 2.2, -4.6), () => `${a.year}: ${M.seatEra(a.year)}`, 'board'));
    ups.push(st => {
      a = M.seatsAt(M.clk(st, 'seats'));
      seats.forEach((m, i) => {
        const c = i % 10, r = Math.floor(i / 10), q = reserved(i) ? Math.max(a.quota, a.fade) : 0;
        m.position.set(px(c), G + 0.15, pz(r));
        if (qs[i]) { place(qs[i], px(c) - 0.33, px(c) + 0.33, G, G + 0.32 + 0.5 * q, pz(r) - 0.33, pz(r) + 0.33); qs[i].visible = q > 0.02; }
        const p = a.plus * (1 - a.fade); place(caps[i], px(c) - 0.3, px(c) + 0.3, G + 0.3, G + 0.3 + 0.18 * p, pz(r) - 0.3, pz(r) + 0.3); caps[i].visible = p > 0.02;
      });
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
