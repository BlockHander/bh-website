// The figure: paper models of the three branches' buildings, a map of the states ratifying (../maps.js), three stacked
// levels of government and the ten amendments as tablets, the ground in the xz plane. Colour code: red is the thing
// being read (the branch named, a state that has ratified, the level named, the right named); blue is the check
// passing from one branch to another, and the ninth state that put the Constitution in force. Every date and number
// comes from model.js.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, arrow, setArrow, V } from '../engine/parts.js';
import { hexMap, house, pawn } from '../maps.js';
import { MAPS } from '../geo.js';
import * as M from './model.js';

export const ST = { branches: 0, ratify: 50, levels: 100, rights: 135 };
export const MAP = { key: 'east', width: 20, crop: [-85.5, -66, 30, 47.5] };
export function mapPt(lon, lat) {
  const m = MAPS[MAP.key], cosR = Math.cos(m.ref * Math.PI / 180), k = MAP.width / ((m.lon[1] - m.lon[0]) * cosR);
  return [ST.ratify + (lon - (m.lon[0] + m.lon[1]) / 2) * cosR * k, -(lat - (m.lat[0] + m.lat[1]) / 2) * k];
}
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const MAT = { red: shadeMat('red') };
const paint = (g, on) => g.traverse(o => { if (o.isMesh && o.userData.mat0) o.material = on ? MAT.red : o.userData.mat0; });
const remember = g => g.traverse(o => { if (o.isMesh) o.userData.mat0 = o.material; });
const board = (g, x, w, d, name = "भूमि") => part(g, box(w, 0.12, d, 0.03), { pal: 'board', tone: 'faint', name, pos: [x, -0.06, 0] });
const columns = (g, x, z, n, w, h, name) => { for (let i = 0; i < n; i++) part(g, cyl(0.07, h, 12), { pal: 'paper', tone: 'mid', name, pos: [x - w / 2 + w * i / (n - 1), h / 2 + 0.2, z] }); };
// the three buildings' places on the branches board
export const SPOT = { leg: [-4, -0.6], exe: [4, -0.6], jud: [0, 2.6] };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0, checks = 0;

  // ---------- cover, 6.2 and 6.3: the Capitol, the White House and the Supreme Court; checks pass between them ----------
  {
    const X = ST.branches, gb = asm('mall', root, { title: "राष्ट्रीय सरकार", sub: "तीन शाखाएँ, वॉशिंगटन, D.C. में" });
    board(gb, X, 14, 9, "वाशिंगटन, डी.सी.");
    const at = k => [X + SPOT[k][0], SPOT[k][1]];
    const leg = asm('leg', root, { title: "विधायिका शाखा: कांग्रेस", sub: "कानून बनाती है" });
    { const [x, z] = at('leg');
      part(leg, box(3.4, 0.6, 1.4, 0.03), { pal: 'paper', tone: 'mid', name: "कैपिटल", pos: [x, 0.3, z] });
      part(leg, cyl(0.6, 0.6, 24), { pal: 'paper', tone: 'mid', name: "कैपिटल (ढोलाकार भाग)", pos: [x, 0.9, z] });
      part(leg, new THREE.SphereGeometry(0.62, 24, 12, 0, 2 * Math.PI, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "कैपिटल (गुंबद)", pos: [x, 1.2, z], ex: [0, 0.6, 0] });
      for (const dx of [-1.25, 1.25]) part(leg, box(0.8, 0.75, 1.2, 0.03), { pal: 'paper', tone: 'mid', name: dx < 0 ? "सीनेट वाला भाग" : "प्रतिनिधि सभा वाला भाग", pos: [x + dx, 0.37, z], ex: [dx * 0.4, 0, 0] }); }
    const exe = asm('exe', root, { title: "कार्यपालिका शाखा: राष्ट्रपति", sub: "क़ानूनों को लागू करता है" });
    { const [x, z] = at('exe');
      part(exe, box(2.6, 0.8, 1.2, 0.03), { pal: 'paper', tone: 'mid', name: "व्हाइट हाउस", pos: [x, 0.4, z] });
      part(exe, box(2.7, 0.08, 1.3, 0.02), { pal: 'paper', tone: 'mid', name: "व्हाइट हाउस (छत)", pos: [x, 0.84, z] });
      columns(exe, x, z + 0.7, 6, 1.0, 0.65, "पोर्टिको"); }
    const jud = asm('jud', root, { title: "न्यायपालिका शाखा: सर्वोच्च न्यायालय", sub: "तय करती है कि क़ानूनों का क्या मतलब है" });
    { const [x, z] = at('jud');
      part(jud, box(2.8, 0.2, 1.6, 0.03), { pal: 'paper', tone: 'mid', name: "सर्वोच्च न्यायालय (सीढ़ियाँ)", pos: [x, 0.1, z] });
      columns(jud, x, z + 0.55, 8, 2.2, 1.0, "स्तंभ");
      part(jud, box(2.4, 1.0, 0.9, 0.03), { pal: 'paper', tone: 'mid', name: "सर्वोच्च न्यायालय", pos: [x, 0.7, z - 0.2] });
      const tri = new THREE.Shape([[-1.3, 0], [1.3, 0], [0, 0.5]].map(([a, b]) => new THREE.Vector2(a, b)));
      part(jud, new THREE.ExtrudeGeometry(tri, { depth: 1.5, bevelEnabled: false }), { pal: 'paper', tone: 'mid', name: "त्रिकोणीय शीर्ष", pos: [x, 1.25, z - 0.7], ex: [0, 0.5, 0] }); }
    const B = { leg, exe, jud }; Object.values(B).forEach(remember);
    const ck = asm('checks', root, { title: "नियंत्रण और संतुलन", sub: "हर शाखा दूसरी शाखाओं को सीमित कर सकती है" });
    const ar = arrow(ck, 'blue', { r: 0.07, head: 0.4, headR: 0.2, name: "एक नियंत्रण" });
    const A = V(), D = V();
    ups.push((c, look) => {
      checks = look.checks ?? 0;
      const k = M.branchAt(c);
      for (const [key, g] of Object.entries(B)) paint(g, checks < 0.5 && M.BRANCHES[k].key === key);
      ar.visible = checks > 0.5;
      if (checks > 0.5) {
        const [f, t] = M.CHECKS[M.checkAt(c)], a = at(f), b = at(t), u = M.flight(c);
        A.set(a[0], 2.4, a[1]); D.set(b[0] - a[0], 0, b[1] - a[1]).multiplyScalar(0.15 + 0.7 * u);
        setArrow(ar, A, D);
        paint(B[f], true); paint(B[t], false); for (const key of Object.keys(B)) if (key !== f) paint(B[key], false);
      }
    });
    labels.push(mark("कांग्रेस", () => V(...[X + SPOT.leg[0], 2.6, SPOT.leg[1]])), mark("राष्ट्रपति", () => V(X + SPOT.exe[0], 1.9, SPOT.exe[1])), mark("सर्वोच्च न्यायालय", () => V(X + SPOT.jud[0], 2.4, SPOT.jud[1])),
      { cls: 'board', html: '', at: () => V(X, 0.2, -4.0), text: () => checks > 0.5 ? M.CHECKS[M.checkAt(now)][3] : `${M.BRANCHES[M.branchAt(now)].name} branch` });
  }

  // ---------- 6.1 ratification: the states approve the Constitution, one by one ----------
  {
    const g = asm('states', root, { title: "तेरह राज्य", sub: "हर एक ने संविधान पर वोट देने के लिए सम्मेलन किया" });
    const map = hexMap(g, MAP.key, { at: [ST.ratify, 0, 0], width: MAP.width, crop: MAP.crop });
    const rg = asm('ratified', root, { title: "जिन राज्यों ने पुष्टि की", sub: `13 में से ${M.NEEDED} की ज़रूरत थी` });
    const nth = t => t.country === 'USA' ? M.orderOf(t.state) : -1;
    const red = map.layer(rg, { where: t => nth(t) >= 0 && nth(t) !== M.NEEDED - 1, pal: 'red', lift: 0.3, name: "अनुसमर्थित" });
    const ninth = map.layer(rg, { where: t => nth(t) === M.NEEDED - 1, pal: 'blue', lift: 0.5, name: `न्यू हैम्पशायर, ${M.ord(M.NEEDED)} राज्य` });
    let last = -1;
    ups.push(c => { const n = M.ratified(c); if (n !== last) { last = n; red.set(t => nth(t) < n ? 1 : 0); ninth.all(n >= M.NEEDED ? 1 : 0); } map.flush(); });
    labels.push({ cls: 'board', html: '', at: () => map.P(-71, 34, 0.3), text: () => { const n = M.ratified(now); return n ? `13 में से ${n}${n >= M.NEEDED ? ": लागू" : ''}` : "अभी कोई नहीं"; } },
      { cls: 'vec red', html: '', at: () => { const n = M.ratified(now); if (!n) return null; const st = M.RATIFY[n - 1][0], ts = map.tiles.filter(t => t.state === st); return map.P(ts.reduce((a, t) => a + t.lon, 0) / ts.length, ts.reduce((a, t) => a + t.lat, 0) / ts.length, 1.2); },
        text: () => { const n = M.ratified(now); return n ? `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}` : ''; } },
      mark("फ़िलाडेल्फ़िया", () => map.P(-75.17, 39.95, 0.6), 'tick'));
  }

  // ---------- 6.4 three levels: nation, state, town, stacked ----------
  {
    const X = ST.levels;
    const tiers = M.LEVELS.map((l, i) => {
      const t = asm(l.key, root, { title: l.name, sub: `${l.leader} के नेतृत्व में` });
      const w = 9 - i * 2.8, y = i * 0.5;
      part(t, box(w, 0.45, w * 0.7, 0.04), { pal: 'paper', tone: 'mid', name: l.name, pos: [X, y + 0.22, 0] });
      return t;
    });
    // a building on each tier: the Capitol's dome, a state capitol, a town hall
    part(tiers[0], new THREE.SphereGeometry(0.5, 20, 10, 0, 2 * Math.PI, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "संयुक्त राज्य का कैपिटल", pos: [X - 3.4, 0.45, -2.2] });
    part(tiers[1], cyl(0.35, 0.5, 16), { pal: 'paper', tone: 'mid', name: "राज्य का कैपिटल", pos: [X - 1.9, 0.95, -1.4] });
    part(tiers[1], new THREE.SphereGeometry(0.36, 16, 8, 0, 2 * Math.PI, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "राज्य का कैपिटल", pos: [X - 1.9, 1.2, -1.4] });
    house(tiers[2], { w: 0.9, d: 0.6, h: 0.5, name: "टाउन हॉल" }).position.set(X, 1.25, 0);
    const ppl = asm('citizens', root, { title: "नागरिक", sub: "तीनों स्तरों द्वारा एक साथ सेवा" });
    for (const [dx, dz] of [[3.6, 2.6], [3.0, 2.9], [-3.4, 2.7]]) pawn(ppl, { pal: 'blue', s: 2, name: "नागरिक" }).position.set(X + dx, 0.45, dz);
    tiers.forEach(remember);
    ups.push(c => { const k = M.levelAt(c); tiers.forEach((t, i) => paint(t, i === k)); });
    labels.push(...M.LEVELS.map((l, i) => mark(l.name.split(' (')[0], () => V(X + (4.5 - i * 1.4) - 0.3, i * 0.5 + 0.5, (9 - i * 2.8) * 0.35), 'tick')),
      { cls: 'board', html: '', at: () => V(X, 0.3, -4.2), text: () => M.LEVELS[M.levelAt(now)].name.split(' (')[0] });
  }

  // ---------- 6.5 the Bill of Rights: ten tablets, one read at a time ----------
  {
    const X = ST.rights, g = asm('bill', root, { title: "अधिकार-पत्र (Bill of Rights)", sub: `पहले ${M.BILL.amendments} संशोधन, ${M.BILL.ratified}` });
    board(g, X, 12, 5, "मेज़");
    const tabs = M.RIGHTS.map((_, i) => { const t = new THREE.Group(); t.position.set(X - 4.5 + i, 0, 0); g.add(t);
      part(t, box(0.8, 1.3, 0.16, 0.05), { pal: 'paper', tone: 'mid', name: `${M.ord(i + 1)} संशोधन`, pos: [0, 0.65, 0] });
      for (let k = 0; k < 4; k++) part(t, box(0.5, 0.03, 0.02, 0.005), { pal: 'dark', tone: 'faint', name: `${M.ord(i + 1)} संशोधन`, pos: [0, 0.95 - k * 0.18, 0.09] });
      remember(t); return t; });
    const vg = asm('vote', root, { title: "मतपेटी", sub: `नागरिक ${M.BILL.votingAge} वर्ष की उम्र से वोट देते हैं` });
    part(vg, box(0.8, 0.7, 0.6, 0.04), { pal: 'paper', tone: 'mid', name: "मतपेटी", pos: [X + 3.8, 0.35, 1.6] });
    part(vg, box(0.3, 0.02, 0.06, 0.005), { pal: 'ink', tone: 'mid', name: "मत डालने का छेद", pos: [X + 3.8, 0.71, 1.6] });
    const ballot = part(vg, box(0.25, 0.01, 0.35, 0.005), { pal: 'blue', tone: 'hi', name: "मतपत्र" }); ballot.userData.home = null;
    ups.push(c => {
      const k = M.rightAt(c); tabs.forEach((t, i) => { paint(t, i === k); t.position.y = i === k ? 0.25 : 0; });
      const p = M.U(c) * 4 % 1; ballot.position.set(X + 3.8, 1.3 - 0.9 * M.smooth(0.2, 0.8, p), 1.6); ballot.rotation.x = Math.PI / 2; ballot.visible = p < 0.8;
    });
    M.RIGHTS.forEach((_, i) => labels.push(mark(String(i + 1), () => V(X - 4.5 + i, 0.3, 0.5), 'tick')));
    labels.push({ cls: 'board', html: '', at: () => V(X, 0.3, -2.0), text: () => `${M.ord(M.rightAt(now) + 1)} संशोधन` });
  }

  return { labels, update(s, look) { now = s.c; for (const u of ups) u(s.c, look); } };
}
