// The figure for Businesses, competition, and new ideas: one scene per idea along +x, the camera flying between them.
// Colour code: red the thing the page is about (the deliverable being added, the product, the captured margin, the market
// price, the would-be entrant, a threat, the profit or loss, the token of the process); blue the second thing (customers
// served, what the customer keeps, sellers, barriers, an opportunity, the second town, benefits, limited liability, the
// board); dark and paper the rest.
//   canvas   the Business Canvas: six component tiles; Unit 1's seven deliverables drop onto them one by one
//   fit      three groups of would-be customers, each with its own problem; the product goes to the one it serves;
//            beside them a parent (the customer) hands the bottle to a child (the consumer)
//   value    one bottle's worth, stacked: what it costs to make, the margin the business captures, what the customer keeps
//   market   a price ladder: sellers' asks fall and buyers' offers rise to one market price, and they trade
//   compete  four markets from a commodity to a monopoly; a new firm tries to enter each, and barriers hold it off
//   pestel   a business ringed by the six PESTEL factors, each pushing on it in turn
//   score    a PESTEL scorecard for two towns, factor by factor, and the totals
//   risk     launch costs against what a first year's sales bring in: a profit one year, a shortfall the next
//   design   the design-thinking loop with its token, and the evidence gathered on the way
//   values   core values as a foundation, competencies on it, and doors of opportunity that open or stay shut
//   goals    revenue and costs for a business, a social enterprise and a nonprofit; the profit or surplus on top
//   ethics   stakeholders in two rings, and each response's benefits and harms to them
//   forms    four forms of organization: owners, the business's debts, a liability shield, access to funding
//   org      a founder wearing every hat, then a board, a CEO and six departments, and a function outsourced
//   make     an artisan's bench and a mass-production line, side by side
//   chain    the supply chain for a good, station by station, with a parcel held up by a disruption
// Every loop closes on M.RUN (24 s): turns divide it, sweeps go out and back.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, shadeMat, V } from '../engine/parts.js';
import { graphBoard, dot, rod, setRod } from '../kit.js';
import * as M from './model.js';

export const ST = { canvas: 0, fit: 50, value: 92, market: 128, compete: 175, pestel: 230, score: 280, risk: 322, design: 362, values: 410, goals: 456, ethics: 505, forms: 560, org: 620, make: 672, chain: 730 };
const { smooth } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const env = u => smooth(0, 0.15, u) * (1 - smooth(0.85, 1, u));   // a turn's rise and fall, so the next starts from rest
const sc = (o, s) => { o.scale.setScalar(Math.max(s, 1e-3)); o.visible = s > 1e-3; };
const k$ = v => `$${(v / 1000).toLocaleString('en-US')}k`;
// a box moved and sized every frame: place(m, x0, x1, y0, y1, z0, z1)
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { tone = 'mid', opacity = 1 } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.visible = y1 - y0 > 1e-3; };
const floor = (parent, x, w, d, name = "फ़र्श", z = 0, pal = 'board') => part(parent, box(w, 0.16, d, 0.03), { pal, tone: 'faint', name, pos: [x, -0.08, z] });
// a person: a tapered body and a head; s scales it (s = 1 is 0.4 tall)
function pawn(parent, { pal = 'paper', name = "व्यक्ति", s = 3.5, tone = 'mid', moved = false } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const a = part(g, cyl(0.09 * s, 0.26 * s, 20, 0.05 * s), { pal, tone, name, pos: [0, 0.13 * s, 0] });
  const b = part(g, new THREE.SphereGeometry(0.07 * s, 16, 12), { pal, tone, name, pos: [0, 0.33 * s, 0] });
  if (moved) a.userData.home = b.userData.home = null;
  g.paint = p => { a.material = b.material = shadeMat(p); };
  return g;
}
// a bottle: body, shoulder and cap
function bottle(parent, { pal = 'red', name = "Kestrel की एक बोतल", s = 1, tone = 'hi' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const ms = [part(g, cyl(0.22 * s, 0.8 * s, 24), { pal, tone, name, pos: [0, 0.4 * s, 0] }),
    part(g, cyl(0.12 * s, 0.14 * s, 24, 0.22 * s), { pal, tone, name, pos: [0, 0.87 * s, 0] }),
    part(g, cyl(0.13 * s, 0.14 * s, 24), { pal: 'ink', tone, name, pos: [0, 1.0 * s, 0] })];
  ms.forEach(m => (m.userData.home = null));
  g.paint = p => { ms[0].material = ms[1].material = shadeMat(p); };
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the Business Canvas, and the seven Unit 1 deliverables dropping onto it ----------
  {
    const X = ST.canvas, tx = i => X + 7 * (i % 3 - 1), tz = i => (i < 3 ? -2.7 : 2.7);
    const cv = asm('canvas', root, { title: "बिज़नेस कैनवास", sub: "छह घटक: संगठन, परिचालन, ग्राहक, उत्पाद, बाज़ार, वित्त/लेखांकन" });
    part(cv, box(22, 0.2, 11.4, 0.05), { pal: 'base', tone: 'lo', name: "कैनवस", pos: [X, -0.1, 0] });
    M.CANVAS.forEach((k, i) => part(cv, box(6.6, 0.3, 5, 0.05), { pal: 'board', tone: 'lo', name: k, pos: [tx(i), 0.15, tz(i)] }));
    const cd = asm('cards', root, { title: "इकाई 1 के डिलीवरेबल", sub: "कैनवास के पहले मसौदे, हर एक अपने घटक पर" });
    const slot = M.DELIV.map((d, j) => M.DELIV.slice(0, j).filter(e => e.on === d.on).length);
    const rest = j => V(tx(M.DELIV[j].on), 0.37, tz(M.DELIV[j].on) - 0.5 + 1.5 * slot[j]);
    const cards = M.DELIV.map(d => block(cd, 'paper', d.k, { tone: 'hi' }));
    let t = M.delivNow(0), fade = 1;
    labels.push(...M.CANVAS.map((k, i) => mark(k, () => V(tx(i) - 3.0, 0.4, tz(i) - 1.75), 'board')),
      // each card's name written on it (tick labels are right-aligned at their anchor: the card's right end)
      ...M.DELIV.map((d, j) => ({ cls: 'tick', html: d.k, at: () => (j <= t.k && fade > 0.5 ? cards[j].position.clone().add(V(2.6, 0, 0.8)) : null) })));
    ups.push(s => {
      const c = s.reduced ? M.CANVAS_STILL : s.c; t = M.delivNow(c); fade = 1 - smooth(0.95, 1, M.runU(c));
      cards.forEach((m, j) => {
        const p = rest(j), y = j === t.k ? 5 * (1 - smooth(0, 0.35, t.u)) : 0;
        place(m, p.x - 2.7, p.x + 2.7, p.y - 0.07 + y, p.y + 0.07 + y, p.z - 0.55, p.z + 0.55);
        m.material = shadeMat(j === t.k ? 'red' : 'paper');
        m.visible = j <= t.k && fade > 0.01; m.scale.x *= fade;
      });
    });
  }

  // ---------- 1.1 whom to serve: three groups with three problems; the product goes to one ----------
  {
    const X = ST.fit, gx = i => X - 11 + 6.6 * i;
    const grp = asm('groups', root, { title: "संभावित ग्राहक", sub: "हर समूह अपनी समस्या, ज़रूरत या चाहत के साथ" });
    const tg = asm('target', root, { title: "वे ग्राहक जिनकी वह सेवा करता है", sub: `${M.GROUPS[0].k}: ${M.GROUPS[0].need}` });
    const people = M.GROUPS.map((g, i) => {
      floor(i === 0 ? tg : grp, gx(i), 5.6, 3.8, g.k);
      return Array.from({ length: g.n }, (_, j) => { const p = pawn(i === 0 ? tg : grp, { pal: 'paper', name: g.k, moved: true }); p.position.set(gx(i) - 1.8 + (j % 3) * 1.8, 0, -0.8 + Math.floor(j / 3) * 1.6); return p; });
    });
    const bt = asm('bottle', root, { title: "उत्पाद", sub: "एक लीक-रोधी बोतल: एक समूह की समस्या का समाधान" });
    const b = bottle(bt, { s: 1.3 });
    // the customer and the consumer
    const cu = asm('buyer', root, { title: "ग्राहक और उपभोक्ता", sub: `${M.BUYER.customer} ख़रीदता है (ग्राहक); ${M.BUYER.consumer} उपयोग करता है (उपभोक्ता)` });
    floor(cu, X + 10.5, 5, 3.8, "एक परिवार");
    pawn(cu, { pal: 'dark', name: "ग्राहक: इसे ख़रीदता है", s: 4.2 }).position.set(X + 9.2, 0, 0);
    pawn(cu, { pal: 'paper', name: "उपभोक्ता: इसका उपयोग करता है", s: 3 }).position.set(X + 11.8, 0, 0);
    const b2 = bottle(cu, { s: 0.8 });
    let served = 0;
    labels.push(...M.GROUPS.map((g, i) => mark(`<b>${g.short}</b><br>${g.need}`, () => V(gx(i) - 2.7, 2.4 + 1.3 * (i % 2), -1.2), 'board')),
      mark('customer', () => V(X + 8.6, 2.2, 0.4), "vec grey"), mark('consumer', () => V(X + 12.4, 0.9, 0.6), "vec grey"),
      live(() => V(gx(0) - 1, -0.2, 2.8), () => (served > 0.5 ? "सेवा दी गई: समस्या-समाधान की फिटिंग" : ''), "vec blue"));
    ups.push(s => {
      const u = M.runU(M.clk(s)), go = smooth(0.08, 0.38, u) * (1 - smooth(0.86, 0.97, u));
      served = smooth(0.36, 0.42, u) * (1 - smooth(0.84, 0.88, u));
      const a = V(X - 1.5, 0, 4.2), z = V(gx(0), 0, 2.2);
      b.position.lerpVectors(a, z, go); b.position.y = 2.2 * Math.sin(Math.PI * go);
      people[0].forEach(p => p.paint(served > 0.5 ? 'blue' : 'paper'));
      // the hand-off: parent to child and back, twice a run
      const h = M.sweep(u * M.RUN, 0, 1, M.RUN / 2);
      b2.position.set(X + 9.6 + 1.8 * h, 1.0 - 0.35 * h + 0.4 * Math.sin(Math.PI * h), 0.5);
    });
  }

  // ---------- 1.1 value: cost, the captured margin, and what the customer keeps, in one column ----------
  {
    const X = ST.value, k = 0.28, y0 = 0.4, y = v => y0 + k * v;
    floor(root, X, 9, 5, "फ़र्श");
    part(root, box(3.4, 0.4, 3.4, 0.04), { pal: 'base', tone: 'lo', name: "चबूतरा", pos: [X, 0.2, 0] });
    const co = asm('cost', root, { title: "उत्पादन की लागत", sub: `${M.usd(M.VAL.cost)} प्रति बोतल: सामग्री और श्रम` });
    const ca = asm('capture', root, { title: "अर्जित मूल्य", sub: `लागत से ऊपर की कीमत: ${M.usd(M.VAL.price)} − ${M.usd(M.VAL.cost)} = ${M.usd(M.CAPTURE)} प्रति बोतल` });
    const ke = asm('keep', root, { title: "ग्राहक के पास क्या रहता है", sub: `कीमत से ऊपर का मूल्य: ${M.usd(M.VAL.worth)} − ${M.usd(M.VAL.price)} = ${M.usd(M.KEEP)}` });
    const bc = block(co, 'dark', "उत्पादन की लागत"), bp = block(ca, 'red', "अर्जित मूल्य", { tone: 'hi' }), bk = block(ke, 'blue', "ग्राहक के पास क्या रहता है");
    // a scale beside the column, ticked at the three amounts
    const sk = asm('scale', root, { title: "प्रति बोतल डॉलर", sub: "लागत, कीमत और ग्राहक के लिए मूल्य" });
    part(sk, cyl(0.04, k * M.VAL.worth, 10), { pal: 'ink', tone: 'lo', name: "डॉलर", pos: [X + 2.4, y0 + k * M.VAL.worth / 2, 0] });
    for (const v of [M.VAL.cost, M.VAL.price, M.VAL.worth]) part(sk, box(0.5, 0.05, 0.05, 0.01), { pal: 'ink', tone: 'hi', name: `$${v}`, pos: [X + 2.4, y(v), 0] });
    let g = M.valG(0);
    labels.push(mark(`बनाने की ${M.usd(M.VAL.cost)} लागत`, () => V(X + 2.9, y(M.VAL.cost), 0), 'board'), mark(`${M.usd(M.VAL.price)} price`, () => V(X + 2.9, y(M.VAL.price), 0), 'board'),
      mark(`ग्राहक के लिए ${M.usd(M.VAL.worth)} का मूल्य`, () => V(X + 2.9, y(M.VAL.worth), 0), 'board'),
      live(() => (g.cap > 0.9 && g.out < 0.5 ? V(X - 5.6, y((M.VAL.cost + M.VAL.price) / 2), 0) : null), () => `अर्जित मूल्य: ${M.usd(M.CAPTURE)}`, "vec red"),
      live(() => (g.keep > 0.9 && g.out < 0.5 ? V(X - 5.6, y((M.VAL.price + M.VAL.worth) / 2), 0) : null), () => `ग्राहक के पास ${M.usd(M.KEEP)} रहता है`, "vec blue"));
    ups.push(s => {
      g = M.valG(M.clk(s)); const o = 1 - g.out;
      const a = y0, b1 = a + k * M.VAL.cost * g.cost * o, b2 = b1 + k * M.CAPTURE * g.cap * o, b3 = b2 + k * M.KEEP * g.keep * o;
      place(bc, X - 1.3, X + 1.3, a, b1, -1.3, 1.3); place(bp, X - 1.3, X + 1.3, b1, b2, -1.3, 1.3); place(bk, X - 1.3, X + 1.3, b2, b3, -1.3, 1.3);
    });
  }

  // ---------- 1.2 a market: asks fall, offers rise, and they meet at one price ----------
  {
    const X = ST.market, y = p => (p - M.PRICE_AXIS[0]) * 1.3;
    floor(root, X, 20, 4, "बाज़ार");
    const ax = asm('ladder', root, { title: "कीमत की सीढ़ी", sub: `स्ट्रॉबेरी का एक पिंट, $${M.PRICE_AXIS[0]} से $${M.PRICE_AXIS[1]}` });
    part(ax, cyl(0.05, y(M.PRICE_AXIS[1]), 10), { pal: 'ink', tone: 'lo', name: "कीमत", pos: [X, y(M.PRICE_AXIS[1]) / 2, -1.2] });
    for (let p = M.PRICE_AXIS[0]; p <= M.PRICE_AXIS[1]; p++) part(ax, box(0.5, 0.05, 0.05, 0.01), { pal: 'ink', tone: 'mid', name: `$${p}`, pos: [X, y(p), -1.2] });
    const se = asm('sellers', root, { title: "विक्रेता", sub: "हर एक लाभ के लिए ऊँची कीमत माँगता है" });
    const bu = asm('buyers', root, { title: "ख़रीदार", sub: "हर एक बचत के लिए नीची कीमत की पेशकश करता है" });
    const who = (g, pal, xs, open) => open.map((o, i) => { const sh = block(g, 'base', "एक स्टॉल"), p = pawn(g, { pal, name: `$${o.toFixed(2)} से शुरू हुआ`, s: 3, moved: true }); return { sh, p, x: xs(i), o }; });
    const S = who(se, 'blue', i => X + 2.6 + 1.6 * i, M.ASKS), B = who(bu, 'dark', i => X - 2.6 - 1.6 * i, M.OFFERS);
    const pr = asm('price', root, { title: "बाज़ार कीमत", sub: `जहाँ माँगें और पेशकशें मिलती हैं: $${M.PRICE.toFixed(2)}` });
    const line = block(pr, 'red', "बाज़ार कीमत", { tone: 'hi' });
    const coins = S.map(() => { const d = dot(pr, { r: 0.18, pal: 'red', name: "भुगतान" }); d.userData.home = null; return d; });
    let g = 0, show = 0;
    labels.push(...[M.PRICE_AXIS[0], 3, 5, M.PRICE_AXIS[1]].map(p => mark(`$${p}`, () => V(X - 0.35, y(p), -1.2), 'tick')),
      mark("विक्रेता माँगते हैं", () => V(X + 4, y(M.PRICE_AXIS[1]) + 0.6, 0), "vec blue"), mark("ख़रीदार पेशकश करते हैं", () => V(X - 7.4, y(M.PRICE_AXIS[1]) + 0.6, 0), "vec grey"),
      ...[...S, ...B].map(w => live(() => V(w.x, y(w.o + (M.PRICE - w.o) * g) + 1.75, 0), () => `$${(w.o + (M.PRICE - w.o) * g).toFixed(2)}`, 'tick')),
      live(() => (show > 0.5 ? V(X + 9.4, y(M.PRICE), 0) : null), () => `बाज़ार कीमत $${M.PRICE.toFixed(2)}`, "vec red"));
    ups.push(s => {
      const c = M.clk(s), u = M.runU(c); g = M.mktG(c); show = smooth(0.46, 0.52, u) * (1 - smooth(0.8, 0.84, u));
      for (const w of [...S, ...B]) { const h = y(M.quote(w.o, c)); place(w.sh, w.x - 0.6, w.x + 0.6, 0, Math.max(h, 0.02), -0.6, 0.6); w.p.position.set(w.x, h, 0); }
      place(line, X - 9 * show, X + 9 * show, y(M.PRICE) - 0.04, y(M.PRICE) + 0.04, 0.75, 0.85);
      const tr = smooth(0.55, 0.75, u);
      coins.forEach((d, i) => { const a = V(B[i].x, y(M.PRICE) + 1.4, 0.3), b = V(S[i].x, y(M.PRICE) + 1.4, 0.3); d.position.lerpVectors(a, b, tr); d.position.y += 1.2 * Math.sin(Math.PI * tr); sc(d, tr > 0.01 && tr < 0.99 ? 1 : 0); });
    });
  }

  // ---------- 1.2 competitiveness: four markets, and a new firm trying to get in ----------
  {
    const X = ST.compete, px = i => X - 12.3 + 8.2 * i;
    const mk = asm('markets', root, { title: "चार बाज़ार", sub: "कई एक जैसे विक्रेताओं से एक तक" });
    const plin = M.MARKETS.map((m, i) => floor(mk, px(i), 7, 6.4, m.k, 0, 'base'));
    // the rivals already there: identical cubes, assorted shapes, a few, one
    const cube = (x, z, w = 0.9, h = 0.9) => part(mk, box(w, h, w, 0.05), { pal: 'paper', name: "एक प्रतिद्वंद्वी", pos: [x, h / 2, z] });
    for (let j = 0; j < 9; j++) cube(px(0) - 1.6 + 1.6 * (j % 3), -2.1 + 1.3 * Math.floor(j / 3));
    [[0.9, 0.9], [0.7, 1.6], [1.3, 0.6], [0.9, 1.2], [1.1, 0.8], [0.6, 1.4]].forEach(([w, h], j) => cube(px(1) - 1.6 + 1.6 * (j % 3), -1.6 + 1.6 * Math.floor(j / 3), w, h));
    for (let j = 0; j < 3; j++) cube(px(2) - 1.6 + 1.6 * j, -1.2);
    cube(px(3), -0.6, 1.3, 1.3);
    const wl = asm('walls', root, { title: "प्रवेश की बाधाएँ", sub: M.BARRIERS.join(', ') });
    part(wl, box(6.6, 1.0, 0.25, 0.04), { pal: 'blue', name: "बाधाएँ: पेटेंट, नियमन, शुरुआती लागतें", pos: [px(2), 0.5, 0.6] });
    for (const [x, z, w, d] of [[0, 1.0, 4.6, 0.25], [0, -2.2, 4.6, 0.25], [-2.2, -0.6, 0.25, 3.2], [2.2, -0.6, 0.25, 3.2]]) part(wl, box(w, 2.0, d, 0.04), { pal: 'blue', name: "एकाधिकार के चारों ओर बाधाएँ", pos: [px(3) + x, 1.0, z] });
    const en = asm('entrant', root, { title: "घुसने का इच्छुक एक प्रवेशक", sub: "बाज़ार में ग्राहक जीतने की कोशिश करती एक नई फ़र्म" });
    const ent = block(en, 'red', "एक नई फर्म", { tone: 'hi' });
    let t = M.mktNow(0);
    labels.push(...M.MARKETS.map((m, i) => mark(`<b>${m.k}</b><br>${m.eg}`, () => V(px(i) - 3.6, -0.1, 4.3), 'board')),
      live(() => V(X - 14, 4.6, -2), () => `<b>${M.MARKETS[t.k].k}</b>: ${M.MARKETS[t.k].how}<br>एक नई फ़र्म ${M.MARKETS[t.k].entry}`, 'board'));
    ups.push(s => {
      t = M.mktNow(M.clk(s)); const k = t.k, u = t.u, x = px(k);
      // where it gets to: inside (a commodity, a differentiated market), or up against the wall
      const stop = [1.9, 1.9, 1.5, 1.9][k], blocked = k >= 2, go = smooth(0.05, 0.4, u), back = blocked ? smooth(0.45, 0.6, u) * 0.9 : 0;
      const z = 6 + (stop - 6) * go + back, hgt = 0.9, e = env(u);
      place(ent, x - 0.45 * e + (k === 1 ? 1.6 : 0), x + 0.45 * e + (k === 1 ? 1.6 : 0), 0, hgt * e, z - 0.45 * e, z + 0.45 * e);
      plin.forEach((m, i) => { m.material = shadeMat(i === k ? 'paper' : 'base'); });
    });
  }

  // ---------- 1.3 PESTEL: six outside forces around one business ----------
  {
    const X = ST.pestel, R = 7, lab = i => { const a = -Math.PI / 2 - Math.PI / 6 + i * Math.PI / 3; return V(X + 9.2 * Math.cos(a), 0, 9.2 * 0.8 * Math.sin(a)); }, at = i => { const a = -Math.PI / 2 - Math.PI / 6 + i * Math.PI / 3; return V(X + R * Math.cos(a), 0, R * 0.8 * Math.sin(a)); };
    floor(root, X, 19, 14, "व्यावसायिक वातावरण");
    const fm = asm('firm', root, { title: M.CO, sub: "अपने वातावरण के भीतर एक व्यवसाय (काल्पनिक)" });
    const firm = part(fm, box(2.4, 2.4, 2.4, 0.06), { pal: 'paper', name: M.CO, pos: [X, 1.2, 0] }); firm.userData.home = null;
    const fc = asm('factors', root, { title: "PESTEL कारक", sub: "राजनीतिक, आर्थिक, सामाजिक, तकनीकी, पर्यावरणीय, क़ानूनी" });
    const pl = M.PESTEL.map((p, i) => { const m = part(fc, cyl(1.1, 1, 32), { pal: 'base', name: p.f, pos: [at(i).x, 0.3, at(i).z] }); m.userData.home = null; return m; });
    const pu = asm('push', root, { title: "कारक का दबाव", sub: "नीला अवसर, लाल ख़तरा" });
    const up = arrow(pu, 'blue', { r: 0.09, head: 0.6, headR: 0.3, name: "एक अवसर" }), dn = arrow(pu, 'red', { r: 0.09, head: 0.6, headR: 0.3, name: "एक ख़तरा" });
    let t = M.pestelNow(0);
    labels.push(...M.PESTEL.map((p, i) => mark(`<b>${p.f[0]}</b> ${p.f.toLowerCase()}`, () => lab(i).add(V(-1.2, 0.6, 0)))),
      mark(M.CO, () => V(X - 1.2, 2.9, 0), 'board'),
      live(() => V(X - 9.5, 0.2, 6.6), () => `<b>${M.PESTEL[t.k].f}</b>: ${M.PESTEL[t.k].ex}`, 'board'));
    ups.push(s => {
      t = M.pestelNow(M.clk(s)); const p = M.PESTEL[t.k], e = env(t.u), push = smooth(0.15, 0.45, t.u) * (1 - smooth(0.8, 0.95, t.u));
      pl.forEach((m, i) => { const h = 0.6 + (i === t.k ? 1.6 * e : 0); m.scale.y = h; m.position.y = h / 2; m.material = shadeMat(i === t.k ? (p.s > 0 ? 'blue' : 'red') : 'base'); });
      const from = at(t.k).setY(1.2), to = V(X, 1.2, 0), d = to.clone().sub(from), L = d.length() - 2.0;
      d.normalize();
      setArrow(up, from.clone().addScaledVector(d, 1.2), d.clone().multiplyScalar(Math.max(L - 1.2, 0.01) * push), p.s > 0 ? 1 : 0);
      setArrow(dn, from.clone().addScaledVector(d, 1.2), d.clone().multiplyScalar(Math.max(L - 1.2, 0.01) * push), p.s < 0 ? 1 : 0);
      firm.scale.setScalar(1 + 0.08 * p.s * push);
    });
  }

  // ---------- 1.3 a PESTEL scorecard for two towns ----------
  {
    const X = ST.score, B = graphBoard(root, { at: [X - 7, 0, 0], x: [0, 8], y: [-2, 4], unit: [1.6, 1.1], grid: [0, 1], ticks: [1, 1] });
    const sb = asm('scorecard', root, { title: "स्कोरकार्ड", sub: "हर PESTEL कारक को हर कस्बे के लिए −2 (जोखिम) से +2 (आकर्षक) तक अंक" });
    const tt = asm('totals', root, { title: "कुल", sub: `${M.TOWNS[0]} ${M.TOTAL[0] > 0 ? '+' : ''}${M.TOTAL[0]}, ${M.TOWNS[1]} ${M.TOTAL[1] > 0 ? '+' : ''}${M.TOTAL[1]}` });
    const bars = M.SCORES.map(r => [block(sb, 'red', `${M.TOWNS[0]}: ${r.f} ${r.a}`), block(sb, 'blue', `${M.TOWNS[1]}: ${r.f} ${r.b}`)]);
    const tots = [block(tt, 'red', `${M.TOWNS[0]} total`, { tone: 'hi' }), block(tt, 'blue', `${M.TOWNS[1]} total`, { tone: 'hi' })];
    let t = M.scoreNow(0), gs = M.SCORES.map(() => 0);
    const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
    labels.push(...B.tickLabels({ xName: '', yName: 'score', xTicks: false }),
      ...M.SCORES.map((r, i) => mark(r.f.slice(0, 4) + '.', () => B.P(i + 0.5, -2).add(V(0.4, -0.4, 0.2)), 'tick')),
      mark('total', () => B.P(7, -2).add(V(0.3, -0.4, 0.2)), 'tick'),
      mark(M.TOWNS[0], () => B.P(0.2, 4).add(V(0, 0.5, 0)), "vec red"), mark(M.TOWNS[1], () => B.P(2.6, 4).add(V(0, 0.5, 0)), "vec blue"),
      ...[0, 1].map(j => live(() => { const v = gs.reduce((a, g, i) => a + g * (j ? M.SCORES[i].b : M.SCORES[i].a), 0); return B.P(6.65 + 0.7 * j, Math.max(v, 0)).add(V(0.15, 0.35, 0.3)); },
        () => sgn(Math.round(gs.reduce((a, g, i) => a + g * (j ? M.SCORES[i].b : M.SCORES[i].a), 0))), 'tick')),
      live(() => B.P(0, -2).add(V(0, -1.3, 0)), () => `<b>${M.SCORES[t.k].f}</b>: ${M.TOWNS[0]}, ${M.SCORES[t.k].why[0]}; ${M.TOWNS[1]}, ${M.SCORES[t.k].why[1]}`, 'board'));
    ups.push(s => {
      const c = M.clk(s); t = M.scoreNow(c); const out = 1 - smooth(0.95, 1, M.runU(c));
      gs = M.SCORES.map((_, i) => (i < t.k ? 1 : i === t.k ? smooth(0.08, 0.4, t.u) : 0) * out);
      M.SCORES.forEach((r, i) => [r.a, r.b].forEach((v, j) => { const p = B.P(i + 0.12 + 0.4 * j, 0), q = B.P(i + 0.48 + 0.4 * j, v * gs[i]); place(bars[i][j], p.x, q.x, Math.min(p.y, q.y), Math.max(p.y, q.y), 0.02, 0.4); }));
      [0, 1].forEach(j => { const v = gs.reduce((a, g, i) => a + g * (j ? M.SCORES[i].b : M.SCORES[i].a), 0), p = B.P(6.4 + 0.7 * j, 0), q = B.P(6.95 + 0.7 * j, v); place(tots[j], p.x, q.x, Math.min(p.y, q.y), Math.max(p.y, q.y), 0.02, 0.45); });
    });
  }

  // ---------- 1.4 risk: launch costs against what a first year brings in ----------
  {
    const X = ST.risk, B = graphBoard(root, { at: [X - 4, 0, 0], x: [0, 5], y: [0, 15], unit: [1.6, 0.5], grid: [0, 1], ticks: [1, 3] });
    const cs = asm('costs', root, { title: "लॉन्च की लागतें", sub: `${M.LAUNCH.map(r => `${r.k} ${k$(r.v)}`).join(', ')}: ${M.usd(M.FIXED)}` });
    const segs = M.LAUNCH.map((r, i) => block(cs, ['dark', 'base', 'paper'][i], `${r.k} संसाधन: ${r.what}, ${M.usd(r.v)}`));
    const mg = asm('margin', root, { title: "बिक्री से क्या आता है", sub: `बिकी बोतलें × ${M.usd(M.MARGIN)} (कीमत ${M.usd(M.VAL.price)} घटा बनाने की ${M.usd(M.VAL.cost)})` });
    const bar = block(mg, 'blue', "बिक्री से मार्जिन");
    const gp = asm('gap', root, { title: "लाभ या हानि", sub: "कोई गारंटी नहीं कि बिक्री लागतें पाट देगी" });
    const win = block(gp, 'red', "लाभ", { tone: 'hi' }), lose = block(gp, 'red', "कमी", { opacity: 0.45, tone: 'hi' });
    const ln = rod(root, { r: 0.04, pal: 'ink', tone: 'hi', name: "लॉन्च की लागतें" }); setRod(ln, B.P(0.2, M.FIXED / 1000, 0.5), B.P(4.8, M.FIXED / 1000, 0.5));
    let t = M.caseNow(0), g = 0;
    const units = () => M.CASES[t.k].units * g, res = () => units() * M.MARGIN - M.FIXED;
    let acc = 0; const mid = M.LAUNCH.map(r => { const m = acc + r.v / 2; acc += r.v; return m / 1000; });
    labels.push(...B.tickLabels({ xName: '', yName: "$ हज़ार", xTicks: false }),
      mark(`लॉन्च की लागतें ${M.usd(M.FIXED)}`, () => B.P(5, M.FIXED / 1000).add(V(0.3, 0, 0.5)), 'board'),
      ...M.LAUNCH.map((r, i) => mark(r.what, () => B.P(0.4, mid[i]).add(V(-0.2, 0, 0.5)), 'tick')),
      live(() => B.P(3.2, 0).add(V(0, -0.6, 0.3)), () => `${Math.round(units())} बोतलें × ${M.usd(M.MARGIN)}`, 'tick'),
      live(() => (g > 0.98 ? B.P(3.9, Math.max(M.FIXED / 1000, units() * M.MARGIN / 1000)).add(V(0.3, 0.5, 0.4)) : null), () => (res() >= 0 ? `profit ${M.usd(Math.round(res()))}` : `short ${M.usd(Math.round(-res()))}`), "vec red"),
      live(() => B.P(0, 15).add(V(0.2, 0.8, 0)), () => `<b>${M.CASES[t.k].k}</b>`, 'board'));
    ups.push(s => {
      t = M.caseNow(M.clk(s)); g = smooth(0.05, 0.55, t.u) * (1 - smooth(0.88, 0.99, t.u));
      let y = 0; M.LAUNCH.forEach((r, i) => { const p = B.P(0.6, y), q = B.P(1.8, y + r.v / 1000); place(segs[i], p.x, q.x, p.y, q.y, 0.02, 0.5); y += r.v / 1000; });
      const top = units() * M.MARGIN / 1000, f = M.FIXED / 1000, show = smooth(0.5, 0.6, t.u) * (1 - smooth(0.88, 0.95, t.u));
      const a = B.P(2.6, 0), b = B.P(3.8, top); place(bar, a.x, b.x, a.y, b.y, 0.02, 0.5);
      const hi = B.P(0, top > f ? top : f).y, lo = B.P(0, top > f ? f : top).y, wide = show > 0.01;
      place(win, a.x - 0.05, b.x + 0.05, lo, top > f && wide ? lo + (hi - lo) * show : lo, 0.0, 0.55);
      place(lose, a.x - 0.05, b.x + 0.05, lo, top < f && wide ? lo + (hi - lo) * show : lo, 0.0, 0.55);
    });
  }

  // ---------- 1.4 design thinking: the loop, its token, and the evidence ----------
  {
    const X = ST.design, R = 6.2, n = M.STAGES.length, at = (s, y = 0) => { const a = -Math.PI / 2 + 2 * Math.PI * s / n + Math.PI; return V(X + R * Math.cos(a), y, 0.75 * R * Math.sin(a)); };
    floor(root, X, 17, 12.5, "डिज़ाइन-थिंकिंग चक्र");
    const lp = asm('loop', root, { title: "एक उद्यमशीलता डिज़ाइन-थिंकिंग प्रक्रिया", sub: M.STAGES.join(' → ') });
    const st = M.STAGES.map((k, i) => { const m = part(lp, cyl(1.1, 1, 32), { pal: 'base', name: k, pos: [at(i).x, 0.25, at(i).z] }); m.userData.home = null; return m; });
    for (let i = 0; i < 40; i++) part(lp, new THREE.SphereGeometry(0.06, 8, 6), { pal: 'dark', tone: 'lo', name: "पथ", pos: at(i * n / 40, 0.05).toArray() });
    const tk = asm('token', root, { title: "विचार", sub: "चक्र में घूमता हुआ: वह कई बार घूम सकता है" });
    const tok = dot(tk, { r: 0.42, pal: 'red', name: "विचार" }); tok.userData.home = null;
    const ev = asm('evidence', root, { title: "प्रमाण", sub: `इंटरव्यू: ${M.INTERVIEW.n} में से ${M.INTERVIEW.yes}; MVP: ${M.MVP.n} में से ${M.MVP.yes} ख़रीदेंगे` });
    const H = 4, gx = [X - 1, X + 1];
    const fill = [block(ev, 'blue', "रिसाव हुआ"), block(ev, 'blue', "ख़रीदेंगे")];
    gx.forEach((x, j) => { part(ev, box(1.2, H, 1.2, 0.04), { pal: 'paper', name: "सभी पूछे गए लोगों में से", mat: shadeMat('paper', { opacity: 0.35 }), pos: [x, H / 2, 0] }); part(ev, box(1.4, 0.06, 1.4, 0.01), { pal: 'ink', tone: 'hi', name: "परिकल्पना की पट्टी", pos: [x, H * [M.INTERVIEW.bar, M.MVP.bar][j], 0] }); });
    let sAt = 0, gg = [0, 0];
    labels.push(...M.STAGES.map((k, i) => mark(k, () => at(i, 1.4 + 1.2 * Math.max(0, 1 - Math.abs(((sAt - i + n + 0.5) % n) - 0.5) * 2)).add(V(-1.0, 0, 0)))),
      live(() => (gg[0] > 0.9 ? V(gx[0] - 0.6, H + 0.6, 0) : null), () => `${M.INTERVIEW.n} में से ${M.INTERVIEW.yes} की बोतल रिसी`, 'tick'),
      live(() => (gg[1] > 0.9 ? V(gx[1] + 0.6, H + 1.1, 0) : null), () => `${M.MVP.n} में से ${M.MVP.yes} ख़रीदेंगे`, 'tick'));
    ups.push(s => {
      const c = M.clk(s), u = M.runU(c); sAt = M.stageAt(c);
      tok.position.copy(at(sAt, 0.95 + 0.25 * Math.abs(Math.sin(Math.PI * sAt))));
      st.forEach((m, i) => { const d = Math.max(0, 1 - Math.abs(((sAt - i + n + 0.5) % n) - 0.5) * 2), h = 0.5 + 1.2 * d; m.scale.y = h; m.position.y = h / 2; });
      const out = 1 - smooth(0.95, 1, u);
      gg = [smooth(0.7, 1.3, sAt) * out, smooth(3.7, 4.3, sAt) * out];
      [M.share(M.INTERVIEW), M.share(M.MVP)].forEach((v, j) => place(fill[j], gx[j] - 0.55, gx[j] + 0.55, 0.01, H * v * gg[j], -0.55, 0.55));
    });
  }

  // ---------- 1.5 values, competencies, and which opportunity to pursue ----------
  {
    const X = ST.values, xs = i => X - 6 + 3 * i;
    floor(root, X, 18, 13, "फ़र्श", 2);
    const va = asm('values', root, { title: "मूल मूल्य", sub: M.VALUES.join(', ') });
    M.VALUES.forEach((v, i) => part(va, box(2.8, 0.8, 2.2, 0.05), { pal: 'base', name: v, pos: [xs(i), 0.4, 0] }));
    const cp = asm('competencies', root, { title: "मूल क्षमताएँ", sub: `${M.COMPETENCIES.join(', ')}; ${M.CO} की अपनी नीले रंग में` });
    M.COMPETENCIES.forEach((v, i) => part(cp, box(2.4, 1.2, 1.8, 0.05), { pal: M.OWN.includes(i) ? 'blue' : 'paper', name: v, pos: [xs(i), 1.4, 0] }));
    const op = asm('opps', root, { title: "अवसर", sub: "वहाँ अपनाए गए जहाँ वे व्यवसाय की क्षमताओं पर टिके हों" });
    const dx = j => X - 6 + 6 * j, dz = 6;
    const doors = M.OPPS.map((o, j) => {
      part(op, box(0.25, 3, 0.25, 0.03), { pal: 'dark', name: o.k, pos: [dx(j) - 1.1, 1.5, dz] }); part(op, box(0.25, 3, 0.25, 0.03), { pal: 'dark', name: o.k, pos: [dx(j) + 1.1, 1.5, dz] });
      part(op, box(2.45, 0.25, 0.25, 0.03), { pal: 'dark', name: o.k, pos: [dx(j), 3.1, dz] });
      const hinge = new THREE.Group(); hinge.position.set(dx(j) - 1.0, 0, dz); op.add(hinge);
      const panel = part(hinge, box(2.0, 2.85, 0.12, 0.02), { pal: 'paper', name: o.k, pos: [1.0, 1.45, 0] }); panel.userData.home = null;
      return { hinge, panel };
    });
    const pt = asm('pointer', root, { title: "चयन", sub: "क्या वह उस पर टिका है जिसमें व्यवसाय अच्छा है?" });
    const ar = arrow(pt, 'red', { r: 0.08, head: 0.5, headR: 0.25, name: "विचार किया जा रहा" });
    let t = M.oppNow(0);
    labels.push(...M.VALUES.map((v, i) => mark(v, () => V(xs(i) - 1.0, 0.25, 1.2), 'tick')), ...M.COMPETENCIES.map((v, i) => mark(v, () => V(xs(i) - 1.1, 2.3 + 0.5 * (i % 2), 0.9))),
      mark("मूल मूल्य", () => V(X - 11.5, 0.4, 0), 'board'), mark("मूल क्षमताएँ", () => V(X - 11.5, 1.5, 0), 'board'),
      ...M.OPPS.map((o, j) => mark(o.k, () => V(dx(j) - 1.2, 3.7, dz))),
      live(() => V(X - 5, -0.2, 8.4), () => { const o = M.OPPS[t.k]; return o.uses >= 0 ? `आगे बढ़ें: यह ${M.COMPETENCIES[o.uses]} पर टिका है` : "छोड़ें: यह उस पर नहीं टिका जो Kestrel सबसे अच्छा करता है"; }, "vec red"));
    ups.push(s => {
      t = M.oppNow(M.clk(s)); const o = M.OPPS[t.k], e = env(t.u), go = o.uses >= 0;
      doors.forEach((d, j) => { const open = j === t.k && go ? smooth(0.3, 0.55, t.u) * (1 - smooth(0.8, 0.95, t.u)) : 0; d.hinge.rotation.y = 1.3 * open; d.panel.material = shadeMat(j === t.k ? (go ? 'red' : 'dark') : 'paper'); });
      const from = V(go ? xs(o.uses) : X, 2.2, 1.0), to = V(dx(t.k), 1.6, dz - 0.4), v = to.sub(from);
      setArrow(ar, from, v.multiplyScalar((go ? 1 : 0.55) * smooth(0.05, 0.3, t.u)), e);
    });
  }

  // ---------- 1.5 goals: revenue, costs and profit for three kinds of organization ----------
  {
    const X = ST.goals, B = graphBoard(root, { at: [X - 8, 0, 0], x: [0, 9], y: [0, 500], unit: [1.8, 0.016], grid: [0, 100], ticks: [1, 100] });
    const rv = asm('revenue', root, { title: "राजस्व", sub: "साल भर में हर एक ने क्या कमाया" });
    const cs = asm('spend', root, { title: "लागतें", sub: "साल भर में हर एक ने क्या ख़र्च किया" });
    const pf = asm('profit', root, { title: "लाभ, या अधिशेष", sub: "लागतों से ज़्यादा राजस्व: मालिकों को, या गैर-लाभकारी संस्था में, फिर से निवेश" });
    const R = M.ORGS.map(o => block(rv, 'blue', `${o.k}: राजस्व ${M.usd(o.rev)}`)), C = M.ORGS.map(o => block(cs, 'dark', `${o.k}: लागत ${M.usd(o.cost)}`)), P = M.ORGS.map((o, i) => block(pf, 'red', `${o.k}: ${i === 2 ? 'surplus' : 'profit'} ${M.usd(M.PROFIT[i])}`, { tone: 'hi' }));
    const back = arrow(pf, 'red', { r: 0.07, head: 0.4, headR: 0.2, name: "फिर से निवेश" });
    let t = M.orgNow(0), cut = 0;
    labels.push(...B.tickLabels({ xName: '', yName: "$ हज़ार", xTicks: false }),
      ...M.ORGS.map((o, i) => mark(`<b>${o.k}</b>`, () => B.P(3 * i + 1.3, 0).add(V(0, -0.6, 0.3)))),
      live(() => B.P(0, 500).add(V(0.2, 0.9, 0)), () => `<b>${cap(M.ORGS[t.k].k)}</b>: ${M.ORGS[t.k].who}। ${t.k === 2 ? "अधिशेष" : "लाभ"} ${M.usd(M.PROFIT[t.k] + (t.k === 0 ? M.LIFT * cut : 0))}, ${M.ORGS[t.k].to} तक`, 'board'),
      live(() => (t.k === 0 && cut > 0.5 ? B.P(1.6, M.ORGS[0].cost / 1000 - 20).add(V(0.4, 0, 0.5)) : null), () => `लागतें ${M.usd(M.LIFT)} घटीं`, "vec red"));
    ups.push(s => {
      const c = M.clk(s), u = M.runU(c); t = M.orgNow(c);
      const g = smooth(0.02, 0.12, u) * (1 - smooth(0.94, 1, u)); cut = t.k === 0 ? smooth(0.35, 0.55, t.u) * (1 - smooth(0.8, 0.95, t.u)) : 0;
      M.ORGS.forEach((o, i) => {
        const cost = (o.cost - (i === 0 ? M.LIFT * cut : 0)) / 1000 * g, rev = o.rev / 1000 * g;
        let p = B.P(3 * i + 0.3, 0), q = B.P(3 * i + 1.2, rev); place(R[i], p.x, q.x, p.y, q.y, 0.02, 0.45);
        p = B.P(3 * i + 1.3, 0); q = B.P(3 * i + 2.2, cost); place(C[i], p.x, q.x, p.y, q.y, 0.02, 0.45);
        const r = B.P(3 * i + 2.2, rev); place(P[i], p.x, q.x, q.y, r.y, 0.0, 0.5);
      });
      const e = t.k === 2 ? env(t.u) * g : 0;
      setArrow(back, B.P(8.6, M.ORGS[2].rev / 1000, 0.3), V(0, -B.P(0, M.ORGS[2].rev / 1000 - 40).y * smooth(0.2, 0.6, t.u), 0), e);
    });
  }
  function cap(s) { return s[0].toUpperCase() + s.slice(1); }

  // ---------- 1.6 stakeholders, and the benefits and harms of two responses ----------
  {
    const X = ST.ethics, cx = X - 10;
    floor(root, cx, 11, 11, "फ़र्श");
    const fm = asm('firm2', root, { title: M.CO, sub: `${M.LIDS.n.toLocaleString('en-US')} ढक्कनों का एक बैच, ${1 / M.LIDS.bad} में 1 दोषपूर्ण` });
    part(fm, box(1.8, 1.8, 1.8, 0.05), { pal: 'paper', name: M.CO, pos: [cx, 0.9, 0] });
    const ins = asm('internal', root, { title: "आंतरिक हितधारक", sub: "मालिक, प्रबंधक, कर्मचारी: व्यवसाय में सीधे शामिल" });
    const ext = asm('external', root, { title: "बाहरी हितधारक", sub: "ग्राहक, सरकारी एजेंसियाँ, समुदाय के सदस्य: बाहर से निहित स्वार्थ" });
    const ring = M.STAKE.map((k, i) => { const r = k.in ? 2.6 : 4.6, a = Math.PI * (k.in ? 0.25 + i * 0.75 : 0.1 + (i - 3) * 0.6) + Math.PI / 2; const p = pawn(k.in ? ins : ext, { pal: k.in ? 'blue' : 'dark', name: k.k, s: 3.4, moved: true }); p.position.set(cx + r * Math.cos(a), 0, r * Math.sin(a) * 0.9); return p; });
    const B = graphBoard(root, { at: [X - 2.5, 3.2, 0], x: [0, 8], y: [-6, 4], unit: [1.6, 0.55], grid: [0, 1], ticks: [1, 2] });
    const wb = asm('weigh', root, { title: "लाभ और हानियाँ", sub: "हर जवाब, हर हितधारक समूह के लिए तौला गया (एक आकलन, −3 से +3)" });
    const bars = M.STAKE.map(k => block(wb, 'blue', k.k));
    const nt = asm('net', root, { title: "कुल", sub: `वापस मँगाना ${M.NET[0] > 0 ? '+' : ''}${M.NET[0]}; चुपचाप बेचना ${M.NET[1]}` });
    const net = block(nt, 'red', "कुल लाभ", { tone: 'hi' });
    let t = M.optNow(0), vals = M.OPTIONS[0].v, tot = 0;
    const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
    labels.push(mark('internal', () => V(cx - 1.4, 2.1, 2.6), "vec blue"), mark('external', () => V(cx + 3.5, 2.1, 4.3), "vec grey"),
      ...M.STAKE.map((k, i) => mark(k.k.split(' ')[0], () => B.P(i + 0.5, -6).add(V(0.5, -0.35 - 0.4 * (i % 2), 0.2)), 'tick')), mark('total', () => B.P(7.2, -6).add(V(0.4, -0.35, 0.2)), 'tick'),
      live(() => B.P(7.2, Math.max(tot, 0)).add(V(0.1, 0.4, 0.4)), () => sgn(tot), 'tick'),
      live(() => B.P(0, 4).add(V(0.1, 0.9, 0)), () => `<b>${cap(M.OPTIONS[t.k].k)}</b>`, 'board'));
    ups.push(s => {
      t = M.optNow(M.clk(s)); const e = env(t.u);
      vals = M.OPTIONS[t.k].v.map(v => v * e); tot = vals.reduce((a, b) => a + b, 0);
      vals.forEach((v, i) => { const p = B.P(i + 0.2, 0, 0), q = B.P(i + 0.8, v); place(bars[i], p.x, q.x, Math.min(p.y, q.y), Math.max(p.y, q.y), 0.02, 0.4); bars[i].material = shadeMat(v >= 0 ? 'blue' : 'dark'); });
      const p = B.P(6.8, 0), q = B.P(7.6, tot); place(net, p.x, q.x, Math.min(p.y, q.y), Math.max(p.y, q.y), 0.02, 0.5);
      ring.forEach((r, i) => { r.position.y = 0.3 * Math.max(0, M.OPTIONS[t.k].v[i]) * e * 0.3; });
    });
  }

  // ---------- 1.7 the four forms: owners, debts, a liability shield, funding ----------
  {
    const X = ST.forms, bx = i => X - 12 + 8 * i;
    const fo = asm('forms', root, { title: "व्यावसायिक संगठन के रूप", sub: M.FORMS.map(f => f.k).join(', ') });
    const fl = M.FORMS.map((f, i) => { floor(fo, bx(i), 7.4, 7, f.k, 0.4, 'base'); return part(fo, box(2.4, 1.8, 1.6, 0.05), { pal: 'paper', name: `व्यवसाय: ${f.k}`, pos: [bx(i) - 0.8, 0.9, -1.8] }); });
    const ow = asm('owners', root, { title: "मालिक", sub: "एक, दो, कुछ सदस्य, या कई शेयरधारक" });
    M.FORMS.forEach((f, i) => { const n = Math.min(f.owners, 12), cols = n > 6 ? 6 : n, s = n > 6 ? 2.4 : 3.4; for (let j = 0; j < n; j++) pawn(ow, { pal: 'paper', name: `एक मालिक: ${f.k}`, s }).position.set(bx(i) - 0.8 - (cols - 1) * 0.5 + (j % cols), 0, 2.0 + 0.8 * Math.floor(j / cols)); });
    const sh = asm('shield', root, { title: "सीमित देयता", sub: "कर्ज़ों के लिए व्यवसाय उत्तरदायी है, उसके मालिक नहीं" });
    M.FORMS.forEach((f, i) => f.shield && part(sh, box(5.4, 1.5, 0.18, 0.03), { pal: 'blue', name: "सीमित देयता", pos: [bx(i) - 0.8, 0.75, 0.3] }));
    const fu = asm('funding', root, { title: "धन तक पहुँच", sub: "निगमों के लिए सबसे ज़्यादा, जो शेयर बेच सकते हैं (उदाहरण के लिए ऊँचाइयाँ)" });
    const cols = M.FORMS.map((f, i) => part(fu, box(0.7, 0.7 * f.funding, 0.7, 0.04), { pal: 'dark', name: `धन: ${f.k}`, pos: [bx(i) + 2.6, 0.35 * f.funding, -1.8] }));
    const db = asm('debt', root, { title: "व्यवसाय के कर्ज़", sub: "किसी ऋणदाता या आपूर्तिकर्ता का दावा: वह कितनी दूर तक पहुँचता है" });
    const ar = arrow(db, 'red', { r: 0.1, head: 0.5, headR: 0.28, name: "एक कर्ज़" });
    let t = M.formNow(0);
    labels.push(...M.FORMS.map((f, i) => mark(`<b>${f.short}</b>`, () => V(bx(i) - 3.4, 0, 4.6), 'board')),
      ...M.FORMS.map((f, i) => mark('funding', () => V(bx(i) + 2.3, 0.7 * f.funding + 0.5, -1.8), 'tick')),
      live(() => V(X - 14, 4.4, -2), () => { const f = M.FORMS[t.k]; return `<b>${cap(f.k)}</b>: नियंत्रण ${f.control} के पास; ${f.shield ? "मालिक व्यक्तिगत रूप से उत्तरदायी नहीं" : "मालिक उसके सभी कर्ज़ों के लिए व्यक्तिगत रूप से उत्तरदायी"}`; }, 'board'));
    ups.push(s => {
      t = M.formNow(M.clk(s)); const f = M.FORMS[t.k], go = smooth(0.15, 0.5, t.u) * (1 - smooth(0.82, 0.96, t.u));
      const reach = f.shield ? 1.4 : 3.2;
      setArrow(ar, V(bx(t.k) - 0.8, 1.0, -0.9), V(0, 0, reach * go), go > 0.02 ? 1 : 0);
      fl.forEach((m, i) => { m.material = shadeMat(i === t.k ? 'paper' : 'base'); });
      cols.forEach((m, i) => { m.material = shadeMat(i === t.k ? 'blue' : 'dark'); });
    });
  }

  // ---------- 1.7 roles: a founder's hats, then an organization chart ----------
  {
    const X = ST.org, dx = i => X - 7 + 2.8 * i, yd = 2.0, yc = 4.4, yb = 6.4;
    floor(root, X - 0.5, 26, 5, "फ़र्श");
    const fd = asm('founder', root, { title: "एक एकल स्वामी", sub: `हर भूमिका एक साथ: ${M.HATS.join(', ')}` });
    pawn(fd, { pal: 'paper', name: "संस्थापक", s: 4.4 }).position.set(X - 11.5, 0, 0);
    const hats = M.HATS.map(h => { const d = dot(fd, { r: 0.22, pal: 'red', name: h }); d.userData.home = null; return d; });
    const ex = asm('exec', root, { title: "कार्यकारी नेतृत्व", sub: "CEO निदेशक मंडल और शेयरधारकों के प्रति जवाबदेह है" });
    const board = block(ex, 'blue', "निदेशक मंडल"), ceo = block(ex, 'paper', "मुख्य कार्यकारी अधिकारी (CEO)", { tone: 'hi' });
    const dp = asm('depts', root, { title: "विशिष्ट विभाग", sub: M.DEPTS.map(d => d.k).join(', ') });
    const D = M.DEPTS.map(d => block(dp, 'paper', `${d.k}: ${d.does}`));
    const oc = asm('outsource', root, { title: "आउटसोर्स किया गया", sub: M.OUTSOURCE });
    const ob = block(oc, 'paper', `Outsourced: ${M.OUTSOURCE}`, { opacity: 0.5 });
    const link = () => rod(root, { r: 0.03, pal: 'ink', tone: 'lo', name: "को रिपोर्ट करता है" });
    const up = link(), bus = link(), down = link(), legs = M.DEPTS.map(link), con = rod(root, { r: 0.03, pal: 'dark', tone: 'faint', name: "एक अनुबंध" });
    let g = M.orgG(0), t = M.deptNow(0), hatAt = 0;
    labels.push(live(() => (g.hats > 0.5 ? V(X - 13.5, 3.4, 0) : null), () => M.HATS[hatAt], "vec red"),
      live(() => (g.top > 0.5 ? V(X + 1.6, yb, 0) : null), () => "निदेशक मंडल", 'mark'), live(() => (g.top > 0.5 ? V(X + 1.6, yc, 0) : null), () => 'CEO', 'mark'),
      ...M.DEPTS.map((d, i) => live(() => (g.depts[i] > 0.5 ? V(dx(i) - 1.2, yd - 1.1 - 0.45 * (i % 2), 0.7) : null), () => d.k, 'tick')),
      live(() => (g.out > 0.5 ? V(X + 9.0, yd - 1.1, 0.7) : null), () => "आउटसोर्स किया गया: शिपिंग", 'tick'));
    ups.push(s => {
      const c = M.clk(s), u = M.runU(c); g = M.orgG(c); t = M.deptNow(c); const o = 1 - g.end;
      hatAt = Math.floor(M.frac(u * 10) * M.HATS.length) % M.HATS.length;
      hats.forEach((h, i) => { const a = 2 * Math.PI * (u * 6 + i / M.HATS.length); h.position.set(X - 11.5 + 1.1 * Math.cos(a), 2.0 + 0.15 * Math.sin(2 * a), 1.1 * Math.sin(a)); sc(h, g.hats * (i === hatAt ? 1.4 : 1)); h.material = shadeMat(i === hatAt ? 'red' : 'paper'); });
      const sz = (m, x, y, w, h, k) => place(m, x - w / 2 * k, x + w / 2 * k, y - h / 2 * k, y + h / 2 * k, -0.6 * k, 0.6 * k);
      sz(board, X, yb, 3.2, 1.0, g.top * o); sz(ceo, X, yc, 2.4, 1.0, g.top * o);
      D.forEach((m, i) => { sz(m, dx(i), yd, 2.4, 1.0, g.depts[i] * o); m.material = shadeMat(i === t.k && g.depts[i] > 0.9 ? 'red' : 'paper'); });
      sz(ob, X + 10.2, yd, 2.4, 1.0, g.out * o);
      const on = g.top * o > 0.9, yh = yc - 1.2;
      setRod(up, V(X, yb - 0.5, 0), V(X, on ? yc + 0.5 : yb - 0.5, 0));
      setRod(down, V(X, yc - 0.5, 0), V(X, on && g.depts[0] * o > 0.9 ? yh : yc - 0.5, 0));
      const last = g.depts.reduce((a, d, i) => (d * o > 0.9 ? i : a), -1);
      setRod(bus, V(dx(0), yh, 0), V(last >= 0 ? dx(last) : dx(0), yh, 0));
      legs.forEach((m, i) => setRod(m, V(dx(i), yh, 0), V(dx(i), g.depts[i] * o > 0.9 ? yd + 0.5 : yh, 0)));
      setRod(con, V(dx(5) + 1.2, yd, 0), V(g.out * o > 0.9 ? X + 9.0 : dx(5) + 1.2, yd, 0));
    });
  }

  // ---------- 1.8 production: an artisan bench and a mass-production line ----------
  {
    const X = ST.make, ax = X - 9, lx0 = X - 2, lx1 = X + 12;
    floor(root, X + 1.5, 28, 7, "कार्यशाला का फ़र्श");
    const ar = asm('artisan', root, { title: "एक कारीगरी प्रक्रिया", sub: `${M.MAKE[0].how}: कुशल श्रम और बारीकी पर ध्यान, ${M.MAKE[0].per} प्रति दिन` });
    part(ar, box(3.6, 1.0, 1.6, 0.05), { pal: 'base', name: "वर्कबेंच", pos: [ax, 0.5, 0] });
    pawn(ar, { pal: 'paper', name: "एक कुशल कामगार", s: 4.2 }).position.set(ax, 0, -1.6);
    const made = [0, 1, 2].map(i => { const b = bottle(ar, { pal: 'blue', s: 0.7, name: "हाथ से तैयार की गई बोतल" }); b.position.set(ax - 1.1 + 1.1 * i, 1.0, 0.2); return b; });
    const ln = asm('line', root, { title: "बड़े पैमाने का उत्पादन", sub: `${M.MAKE[1].how}: मशीनरी और एक असेंबली लाइन, ${M.MAKE[1].per.toLocaleString('en-US')} प्रति दिन` });
    part(ln, box(lx1 - lx0, 0.6, 1.4, 0.05), { pal: 'base', name: "कन्वेयर", pos: [(lx0 + lx1) / 2, 0.3, 0] });
    [0.2, 0.5, 0.8].forEach(f => { const x = lx0 + (lx1 - lx0) * f; part(ln, box(1.4, 0.3, 1.9, 0.04), { pal: 'dark', name: "एक मशीन", pos: [x, 2.1, 0] }); [-0.85, 0.85].forEach(z => part(ln, box(0.25, 1.6, 0.25, 0.03), { pal: 'dark', name: "एक मशीन", pos: [x, 1.2, z] })); });
    for (let i = 0; i < 4; i++) pawn(ln, { pal: 'paper', name: "एक लाइन कामगार", s: 3 }).position.set(lx0 + 2 + 3.4 * i, 0, -1.6);
    const NB = 16, stream = Array.from({ length: NB }, () => bottle(ln, { pal: 'paper', s: 0.55, name: "एक बोतल" }));
    labels.push(mark(`<b>कारीगरी</b>: ${M.MAKE[0].per} प्रति दिन, ${M.usd(M.MAKE[0].cost)} प्रति बोतल`, () => V(ax - 2.4, 3.4, 0), 'board'),
      mark(`<b>बड़े पैमाने का उत्पादन</b>: ${M.MAKE[1].per.toLocaleString('en-US')} प्रति दिन, ${M.usd(M.MAKE[1].cost)} प्रति बोतल`, () => V(lx0, 3.4, 0), 'board'));
    ups.push(s => {
      const c = M.clk(s), u = M.runU(c);
      made.forEach((b, i) => sc(b, smooth(0.2 + 0.25 * i, 0.26 + 0.25 * i, u) * (1 - smooth(0.94, 1, u))));
      stream.forEach((b, i) => { const f = M.frac(u * 4 + i / NB); b.position.set(lx0 + 0.4 + (lx1 - lx0 - 0.8) * f, 0.6, 0); sc(b, smooth(0, 0.04, f) * (1 - smooth(0.96, 1, f))); });
    });
  }

  // ---------- 1.8 the supply chain for a good ----------
  {
    const X = ST.chain, n = M.CHAIN.length, sx = i => X - 13.5 + 4.5 * i;
    floor(root, X, 31, 6, "फ़र्श");
    const stn = asm('stations', root, { title: "आपूर्ति शृंखला", sub: M.CHAIN.join(' → ') });
    // raw materials, components, factory, warehouse, distribution center, retail store, customer
    [[-0.5, -0.3], [0.5, -0.3], [0, 0.5]].forEach(([x, z]) => part(stn, box(0.9, 0.7, 0.9, 0.05), { pal: 'dark', name: "कच्चा माल: स्टील, रेज़िन", pos: [sx(0) + x, 0.35, z] }));
    [-0.6, 0, 0.6].forEach(x => part(stn, cyl(0.25, 0.5, 20), { pal: 'paper', name: "घटक: ढक्कन, गैस्केट", pos: [sx(1) + x, 0.25, 0] }));
    part(stn, box(2.6, 1.8, 2.2, 0.05), { pal: 'paper', name: "कारख़ाना", pos: [sx(2), 0.9, 0] }); part(stn, cyl(0.25, 1.2, 16), { pal: 'dark', name: "कारख़ाना", pos: [sx(2) + 0.8, 2.4, -0.5] });
    part(stn, box(3.2, 1.2, 2.2, 0.05), { pal: 'base', name: "गोदाम", pos: [sx(3), 0.6, 0] });
    part(stn, box(2.6, 1.5, 2.2, 0.05), { pal: 'paper', name: "वितरण केंद्र", pos: [sx(4), 0.75, 0] });
    part(stn, box(2.0, 1.3, 1.8, 0.05), { pal: 'paper', name: "खुदरा स्टोर", pos: [sx(5), 0.65, 0] }); part(stn, box(2.3, 0.12, 0.7, 0.02), { pal: 'blue', name: "खुदरा स्टोर", pos: [sx(5), 1.25, 1.1] });
    pawn(stn, { pal: 'paper', name: "ग्राहक", s: 4.2 }).position.set(sx(6), 0, 0);
    for (let i = 0; i < n - 1; i++) setRod(rod(stn, { r: 0.03, pal: 'ink', tone: 'lo', name: `${M.LEG_DAYS[i]} दिन` }), V(sx(i) + 1.0, 0.05, 1.6), V(sx(i + 1) - 1.0, 0.05, 1.6));
    const pc = asm('parcel', root, { title: "रास्ते में एक ऑर्डर", sub: `दरवाज़े से दरवाज़े तक ${M.TRANSIT} दिन; किसी आपूर्तिकर्ता पर मार पड़े तो ${M.DELAY.days} और` });
    const box1 = block(pc, 'red', "ऑर्डर", { tone: 'hi' });
    const ds = asm('disrupt', root, { title: "एक रुकावट", sub: M.DELAY.what });
    const storm = block(ds, 'dark', "एक रुकावट");
    let p = M.parcelAt(0);
    const pos = s => { const i = Math.min(Math.floor(s), n - 2), f = s - i; return V(sx(i) + 4.5 * f, 2.6 + 0.8 * Math.sin(Math.PI * f), 1.6); };
    labels.push(...M.CHAIN.map((k, i) => mark(k, () => V(sx(i) - 1.2, -0.1, 2.9 + 0.7 * (i % 2)), 'board')),
      ...M.LEG_DAYS.map((d, i) => mark(`${d} days`, () => V(sx(i) + 1.6, 0.1, 1.9), 'tick')),
      live(() => (p.k === 1 && p.u > 0.1 && p.u < 0.55 ? V(sx(M.DELAY.leg) + 0.5, 4.6, 0) : null), () => `${M.DELAY.what}: +${M.DELAY.days} दिन`, "vec red"));
    ups.push(s => {
      p = M.parcelAt(M.clk(s)); const q = pos(p.s), f = p.fade;
      place(box1, q.x - 0.4 * f, q.x + 0.4 * f, q.y - 0.4 * f, q.y + 0.4 * f, q.z - 0.4 * f, q.z + 0.4 * f);
      const h = p.k === 1 ? smooth(0.08, 0.14, p.u) * (1 - smooth(0.46, 0.52, p.u)) : 0, mx = sx(M.DELAY.leg) + 2.25;
      place(storm, mx - 1.4 * h, mx + 1.4 * h, 3.4, 3.4 + 0.9 * h, 0.8, 2.4);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
