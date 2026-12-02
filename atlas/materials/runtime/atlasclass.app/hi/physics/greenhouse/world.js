// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Bodies are paper and ink solids; radiation is arrows and travelling beads; spectra and balances are graph paper from
// the kit. Colour code: red is the Sun's short-wave radiation and what a hot body sends out (sunlight in and
// scattered, the hot sphere's power, the absorbed share); blue is long-wave infrared (what the Earth, the air and a
// cool body emit, and a second curve). Every moving thing runs on loops whose periods divide the scene's run.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, liveTube, TONE } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { body: 0, sb: 26, planck: 52, albedo: 80, solar: 110, balance: 142, absorb: 170, atmos: 200, enhanced: 228 };

const { smooth, frac } = M;
const TAU = 2 * Math.PI;
const Q0 = new THREE.Quaternion(), M4 = new THREE.Matrix4(), P3 = V(), S3 = V();
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const glassMat = (pal = 'paper', opacity = 0.18) => { const m = shadeMat(pal, { opacity }).clone(); m.side = THREE.DoubleSide; m.depthWrite = false; return m; };
// a fade at both ends of a run u ∈ [0, 1]
const ends = (u, e = 0.08) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const ball = new THREE.SphereGeometry(1, 28, 18);
const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// an atom ball in the molecules kit's colours (C ink, O red, N blue); physics has no molecules.js of its own
const atom = (parent, el, pos) => { const m = part(parent, ball, { pal: { C: 'ink', O: 'red', N: 'blue' }[el], tone: 'mid', name: { C: "कार्बन परमाणु", O: "ऑक्सीजन परमाणु", N: "नाइट्रोजन परमाणु" }[el], pos }); m.scale.setScalar({ C: 0.34, O: 0.32, N: 0.33 }[el]); return m; };
const fx = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

// many copies of one small solid (photons, molecules): put(x, y, z, s) between begin() and end()
function swarm(parent, geo, n, { pal = 'paper', tone = 'mid', name, o = [0, 0, 0], r = 5 }) {
  const m = new THREE.InstancedMesh(geo, shadeMat(pal), n);
  m.userData = { tone: TONE[tone], baseTone: TONE[tone], part: name, home: null, ex: V() };
  m.position.set(...o); m.boundingSphere = new THREE.Sphere(V(), r); m.count = 0; parent.add(m);
  let k = 0;
  m.begin = () => { k = 0; };
  m.put = (x, y, z, s = 1) => {
    if (k >= n || s < 1e-3) return;
    P3.set(x - o[0], y - o[1], z - o[2]); S3.set(s, s, s); M4.compose(P3, Q0, S3); m.setMatrixAt(k++, M4);
  };
  m.end = () => { m.count = k; m.instanceMatrix.needsUpdate = true; };
  return m;
}
// dashed line between two world points (levels, guides)
function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}
// a thermometer standing at (x, y0, z): returns set(h) that raises its red column to height h (world units)
function thermometer(g, x, y0, z, len, name = "तापमापी") {
  part(g, cyl(0.075, len, 16), { tone: 'lo', name, mat: glassMat('paper', 0.35), pos: [x, y0 + len / 2, z] });
  part(g, new THREE.SphereGeometry(0.13, 20, 14), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  const col = part(g, cyl(0.04, 1, 12).translate(0, 0.5, 0), { pal: 'red', tone: 'mid', name, pos: [x, y0, z] });
  col.userData.home = null;
  return h => { col.scale.y = Math.max(0.1 + h, 0.1); };
}
// a photon as a short wave packet travelling along a line: set(from, dir, u, amp) puts its middle at from + dir·u
function packet(parent, pal, name, { n = 48, len = 1.8, waves = 4, r = 0.035 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name }); m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V()), side = V();
  m.set = (mid, dir, amp = 0.22) => {
    const d = dir.clone().normalize(); side.set(-d.y, d.x, 0);
    for (let i = 0; i <= n; i++) {
      const s = i / n - 0.5, env = Math.sin(Math.PI * (s + 0.5));
      pts[i].copy(mid).addScaledVector(d, s * len).addScaledVector(side, amp * env * Math.sin(TAU * waves * s));
    }
    geo.update(pts);
  };
  return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const tmp = V(), tmp2 = V();
  let cur = 0;     // the clock, for live labels
  ups.push(s => { cur = s.c; });

  // ---------- B.2 a black body: a cavity whose hole swallows every ray, and glows ----------
  {
    const X = ST.body, W = 6.0, H = 4.0, D = 2.6, x0 = X - 2.6, yc = 0;
    const cg = asm('cavity', root, { title: "एक छोटे छेद वाली गुहा", sub: "कृष्णिका के सबसे निकट की चीज़" });
    part(cg, box(W, H, D, 0.05), { tone: 'mid', name: "गुहा की दीवार", mat: glassMat('ink', 0.22), pos: [x0 + W / 2, yc, 0] });
    part(cg, new THREE.TorusGeometry(0.32, 0.06, 10, 32).rotateY(Math.PI / 2), { pal: 'base', tone: 'hi', name: "छिद्र", pos: [x0, yc + 0.4, 0] });
    // the ray's path inside: in through the hole, six bounces, each keeping half of what arrives
    const P = [[x0 - 3.2, yc + 2.2], [x0, yc + 0.4], [x0 + W, yc - 1.3], [x0 + 3.6, yc + H / 2], [x0 + 1.4, yc - H / 2], [x0 + W, yc + 0.9], [x0 + 2.4, yc + H / 2], [x0, yc - 1.2]].map(([x, y]) => V(x, y, 0.2));
    const rg = asm('ray', root, { title: "प्रकाश की एक किरण, फँसी हुई", sub: `हर टकराव आधा अवशोषित करता है: ${M.CAV.bounces} के बाद 1/${1 / M.CAV_LEFT} बचता है` });
    P.slice(0, -1).forEach((a, i) => setRod(rod(rg, { r: 0.018, pal: 'dark', tone: 'lo', name: "किरण का पथ" }), a, P[i + 1]));
    const ph = bead(rg, 0.16, 'red', "प्रकाश", 'hi');
    const seg = P.slice(1).map((p, i) => p.distanceTo(P[i])), tot = seg.reduce((a, b) => a + b);
    const eg = asm('glow', root, { title: "छेद से जो बाहर आता है", sub: "कृष्णिका विकिरण, केवल तापमान से तय" });
    const out = [-0.5, -0.25, 0, 0.25, 0.5].map(() => arrow(eg, 'blue', { r: 0.035, head: 0.2, headR: 0.1, name: "छेद से विकिरण" }));
    labels.push(mark('hole', () => V(x0 - 0.2, yc + 1.05, 0)),
      mark("कृष्णिका: सब अवशोषित करती है, कुछ परावर्तित नहीं करती", () => V(x0 + W / 2, yc + H / 2 + 0.6, 0), 'board'),
      live(() => V(x0 + W / 2, yc - H / 2 - 0.55, 0), () => { const k = Math.min(Math.floor(lapsAt(cur)), M.CAV.bounces); return `किरण में बचा: 1/${2 ** k}`; }));
    // how many walls the ray has struck so far this run
    let lapsAt = () => 0;
    ups.push(s => {
      const u = frac(s.c / M.CAV.run), w = smooth(0.04, 0.82, u) * tot;
      let acc = 0, k = 0;
      while (k < seg.length - 1 && acc + seg[k] < w) acc += seg[k++];
      ph.position.copy(P[k]).lerp(P[k + 1], Math.min((w - acc) / seg[k], 1));
      const hits = Math.max(k - 1 + ((w - acc) / seg[k] >= 1 ? 1 : 0), 0);
      lapsAt = () => hits;
      ph.scale.setScalar(0.17 * Math.sqrt(M.CAV.keep ** hits) * ends(u, 0.04) + 1e-3);
      ph.visible = u < 0.9;
      // the hole glows outward all the while, gently
      const g = 0.9 + 0.25 * Math.sin(TAU * u * 2);
      out.forEach((a, i) => { const t = -0.5 + i * 0.25, d = tmp2.set(-Math.cos(t + 1.0), -Math.sin(t + 1.0), 0); setArrow(a, tmp.set(x0 - 0.15, yc + 0.4, 0.1).addScaledVector(d, 0.35), d.multiplyScalar(g * 1.3)); });
    });
  }

  // ---------- B.2 Stefan–Boltzmann: a black sphere warmed from 300 K to 600 K; its power goes as T⁴ ----------
  {
    const X = ST.sb, sx = X - 5.4;
    const bg = asm('sphere', root, { title: `एक काला गोला, त्रिज्या ${(M.BALL.r * 100).toFixed(1)} cm`, sub: "300 K और 600 K के बीच गर्म और ठंडा किया गया" });
    part(bg, ball.clone().scale(1.0, 1.0, 1.0), { pal: 'ink', tone: 'mid', name: "काला गोला", pos: [sx, 0, 0] });
    const pg = asm('rays', root, { title: "जो शक्ति यह विकीर्ण करता है", sub: "P = σAT⁴: T दोगुना, शक्ति सोलह गुनी" });
    const dirs = Array.from({ length: 12 }, (_, i) => V(Math.cos(i * TAU / 12), Math.sin(i * TAU / 12), 0));
    const ra = dirs.map(() => arrow(pg, 'red', { r: 0.04, head: 0.22, headR: 0.11, name: "विकीर्ण शक्ति" }));
    const B = graphBoard(root, { at: [X - 2.4, -2.2, 0], x: [0, 700], y: [0, 8000], unit: [0.011, 0.0005], grid: [50, 500], ticks: [100, 2000] });
    const lg = asm('t4', root, { title: "प्रति वर्ग मीटर शक्ति बनाम तापमान", sub: "σT⁴: और भी तेज़ी से बढ़ता हुआ" });
    curve(B, lg, T => M.power(T), 0, 700, { r: 0.035, pal: 'red', name: "σT⁴" });
    const nd = dot(lg, { r: 0.12, pal: 'red', name: "अब का गोला" });
    const nr = rod(lg, { r: 0.02, pal: 'dark', tone: 'lo', name: "उसका तापमान" });
    labels.push(...B.tickLabels({ xName: "<i>T</i> (K)", yName: "<i>P</i>/<i>A</i> (W/m²)", skipY: [8000] }),
      live(() => V(sx, -1.6, 0), () => `${M.ballT(cur).toFixed(0)} K`, 'board'),
      live(() => V(sx, 2.3, 0), () => `<i>P</i> = ${M.power(M.ballT(cur), M.BALL_A).toFixed(0)} W`));
    ups.push(s => {
      const T = M.ballT(s.c), k = (T / M.BALL.hi) ** 4;
      dirs.forEach((d, i) => setArrow(ra[i], tmp.set(sx, 0, 0).addScaledVector(d, 1.05), tmp2.copy(d).multiplyScalar(0.25 + 1.6 * k)));
      putAt(B, nd, T, M.power(T), 0.1); setRod(nr, B.P(T, 0, 0.05), B.P(T, M.power(T), 0.05));
    });
  }

  // ---------- B.2 Wien: black-body spectra; the peak slides to shorter wavelength as T rises ----------
  {
    const X = ST.planck;
    const B = graphBoard(root, { at: [X - 4.6, -2.0, 0], x: [0, M.PL.xmax], y: [0, 1.1], unit: [3.6, 3.4], grid: [0.1, 0.1], ticks: [0.5, 0.2] });
    const vg = asm('visible', root, { title: "दृश्य प्रकाश", sub: "0.38 µm से 0.75 µm" });
    region(B, vg, { pal: 'blue', opacity: 0.14, name: "दृश्य पट्टी" }).set(() => 0, () => 1.1, M.VIS[0], M.VIS[1]);
    const fg = asm('fixed', root, { title: "4000, 5000 और 6000 K पर कृष्णिकाएँ", sub: "अधिक गर्म: हर तरंगदैर्घ्य पर अधिक, शिखर और बाईं ओर" });
    for (const T of M.PL.fixed) curve(B, fg, l => M.plRel(l, T), 0.05, M.PL.xmax, { r: 0.022, pal: 'dark', tone: 'lo', name: `${T} K` });
    const lg = asm('live', root, { title: "ताप T पर एक कृष्णिका", sub: "λmax T = 2.9 × 10⁻³ m K" });
    const lc = liveCurve(B, lg, { pal: 'red', r: 0.04, n: 200, name: "T पर स्पेक्ट्रम" });
    const pg = asm('peak', root, { title: "शिखर तरंगदैर्घ्य", sub: "λmax = b/T" });
    const pd = dot(pg, { r: 0.11, pal: 'red', name: "शिखर" }), pr = rod(pg, { r: 0.02, pal: 'red', tone: 'mid', name: "λmax" });
    labels.push(...B.tickLabels({ xName: "λ (µm)", yName: "प्रति इकाई λ तीव्रता", skipY: [0] }),
      mark('visible', () => B.P(0.565, 1.04)),
      ...M.PL.fixed.map(T => mark(`${T} K`, () => B.P(M.lmax(T) * 1e6 + 0.5, M.plRel(M.lmax(T) * 1e6, T) + 0.03), 'tick')),
      live(() => { const T = M.plT(cur), l = M.lmax(T) * 1e6; return B.P(l, 0).add(V(0.15, -0.55, 0)); }, () => `λ<sub>max</sub> = ${(M.lmax(M.plT(cur)) * 1e9).toFixed(0)} nm`, "vec red"),
      live(() => B.P(1.9, 0.92), () => `<i>T</i> = ${M.plT(cur).toFixed(0)} K`, "vec red"));
    ups.push(s => {
      const T = M.plT(s.c), l = M.lmax(T) * 1e6;
      lc.set(x => M.plRel(x, T), 0.05, M.PL.xmax);
      putAt(B, pd, l, M.plRel(l, T), 0.1); setRod(pr, B.P(l, 0, 0.05), B.P(l, M.plRel(l, T), 0.05));
    });
  }

  // ---------- B.2 albedo (sunlight on four surfaces) and emissivity (a black and a grey body at one temperature) ----------
  {
    const X = ST.albedo, tw = 2.0, gap = 0.5, y0 = -2.2, x0 = X - 7.6, nb = 20, top = 2.6;
    const tiles = M.SURF.map((S, k) => {
      const cx = x0 + k * (tw + gap) + tw / 2;
      const g = asm(S.key, root, { title: `${S.name[0].toUpperCase()}${S.name.slice(1)}`, sub: `एल्बीडो ${S.a.toFixed(2)}: यह ${(100 * S.a).toFixed(0)}% बिखेरती है` });
      part(g, box(tw, 0.3, 1.6, 0.04), { pal: ['paper', 'base', 'dark', 'ink'][k], tone: 'mid', name: S.name, pos: [cx, y0, 0] });
      // the absorbed share, as a bar under the tile
      const h = 1.4 * (1 - S.a);
      part(g, box(0.5, Math.max(h, 0.02), 0.5, 0.02), { pal: 'red', tone: 'mid', name: "अवशोषित हिस्सा", pos: [cx, y0 - 0.25 - h / 2, 0.9] });
      return { S, cx, g, n: Math.round(S.a * nb) };
    });
    const lg = asm('light', root, { title: "प्रत्येक सतह पर सूर्य का प्रकाश", sub: "चारों पर एक ही प्रकाश पड़ता है" });
    const sw = swarm(lg, new THREE.SphereGeometry(0.08, 12, 8), nb * tiles.length, { pal: 'red', tone: 'hi', name: "सूर्य का प्रकाश", o: [X - 3, 0, 0], r: 7 });
    // emissivity: a black and a grey body at the same 400 K
    const ex = X + 4.6;
    const bodies = [['black', 'ink', 1.0, 0.9], ['grey', 'dark', M.EM.e, -1.7]].map(([key, pal, e, y]) => {
      const g = asm(key, root, { title: key === 'black' ? `${M.EM.T} K पर एक कृष्णिका` : `${M.EM.T} K पर एक धूसर पिंड`, sub: `उत्सर्जकता ${e.toFixed(2)}` });
      part(g, ball, { pal, tone: 'mid', name: key === 'black' ? "कृष्णिका" : "धूसर पिंड", pos: [ex, y, 0] }).scale.setScalar(0.65);
      const a = [0, 1, 2, 3, 4].map(() => arrow(g, 'blue', { r: 0.035, head: 0.18, headR: 0.09, name: "यह जो अवरक्त उत्सर्जित करता है" }));
      return { e, y, a };
    });
    labels.push(...tiles.map(({ S, cx }) => mark(S.name, () => V(cx, y0 - 2.05, 0.9))),
      ...tiles.map(({ S, cx }) => mark(`α = ${S.a.toFixed(2)}`, () => V(cx, top + 0.55, 0), 'tick')),
      mark('absorbed', () => V(x0 + 0.2, y0 - 1.0, 0.9), 'tick'),
      mark(`<i>e</i> = 1`, () => V(ex + 2.5, 1.5, 0), "vec blue"), mark(`<i>e</i> = ${M.EM.e.toFixed(2)}`, () => V(ex + 2.5, -1.2, 0), "vec blue"),
      mark(`प्रत्येक ${M.EM.T} K`, () => V(ex, 2.4, 0), 'board'));
    ups.push(s => {
      const u = frac(s.c / M.ALB.run);
      sw.begin();
      for (const { cx, n } of tiles) for (let i = 0; i < nb; i++) {
        // bead i of a tile: down in the first half of its cycle; back up if it is one of the n scattered, else sinks in
        const v = frac(u * 2 + i / nb), dx = (i % 5 - 2) * 0.32, z = 0.25 * ((i * 7) % 3 - 1);
        const down = Math.min(v / 0.5, 1), hitX = cx + dx;
        if (v < 0.5) sw.put(hitX - 0.9 * (1 - down), top - (top - y0 - 0.2) * down, z, smooth(0, 0.08, v));
        else if (i % nb < n) { const up = (v - 0.5) / 0.5; sw.put(hitX + 0.9 * up, y0 + 0.2 + (top - y0 - 0.2) * up, z, 1 - smooth(0.9, 1, v)); }
        else sw.put(hitX, y0 + 0.2 - 0.25 * (v - 0.5), z, 1 - smooth(0.5, 0.62, v));
      }
      sw.end();
      for (const { e, y, a } of bodies) a.forEach((ar, i) => { const t = (i - 2) * 0.45, d = tmp2.set(Math.cos(t), Math.sin(t), 0); setArrow(ar, tmp.set(ex, y, 0).addScaledVector(d, 0.68), d.multiplyScalar(0.3 + 1.3 * e * (0.92 + 0.08 * Math.sin(TAU * u)))); });
    });
  }

  // ---------- B.2 the solar constant: the Sun's power spreading over ever larger spheres; the Earth's disc ----------
  {
    const X = ST.solar, sunX = X - 9.5, d1 = 4.0, E0 = V(X + 5.6, 0, 0), RE = 1.1;
    const sg = asm('sun', root, { title: "सूर्य", sub: `L = ${(M.SUN.L / 1e26).toFixed(2)} × 10²⁶ W, हर ओर समान रूप से भेजी गई` });
    part(sg, ball, { pal: 'red', tone: 'mid', name: "सूर्य", pos: [sunX, 0, 0] }).scale.setScalar(1.3);
    const wg = asm('fronts', root, { title: "फैलती हुई शक्ति", sub: "वही शक्ति 4πd² क्षेत्रफल के गोले पर" });
    // fixed rings, each lit as a wavefront passes it (scaling one ring would thicken its line too)
    const RR = Array.from({ length: 22 }, (_, k) => 1.5 + k * 0.4);
    const rings = RR.map(r => { const m = part(wg, new THREE.TorusGeometry(r, 0.022, 6, 120), { pal: 'red', tone: 'faint', name: "फैलता तरंगाग्र", mat: shadeMat('red', { opacity: 0.999 }).clone(), pos: [sunX, 0, 0] }); m.userData.noEdge = true; return m; });
    // the inverse square: one square at d, four at 2d, the same rays through both
    const qg = asm('square', root, { title: "d पर एक वर्ग, 2d पर चार", sub: "दोगुनी दूरी: वही शक्ति चार गुने क्षेत्रफल पर" });
    const sq = (x, s, n) => { const k = n; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) part(qg, box(0.02, s / k - 0.04, s / k - 0.04, 0.005), { tone: 'mid', name: n === 1 ? "d पर क्षेत्रफल A" : "2d पर क्षेत्रफल 4A", mat: glassMat('red', 0.22), pos: [x, -s / 2 + (i + 0.5) * s / k, -s / 2 + (j + 0.5) * s / k] }); };
    sq(sunX + d1, 1.0, 1); sq(sunX + 2 * d1, 2.0, 2);
    for (const [y, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) setRod(rod(qg, { r: 0.008, pal: 'dark', tone: 'faint', name: "किरण पुंज का किनारा" }), V(sunX, 0, 0), V(sunX + 2 * d1, y, z));
    // the Earth, its sunlit disc and the shadow it casts
    const eg = asm('earth', root, { title: "पृथ्वी", sub: "वह सूर्य के प्रकाश को πR² की चक्रिका पर पकड़ती है और 4πR² के गोले पर फैलाती है" });
    const earth = part(eg, ball, { pal: 'paper', tone: 'mid', name: "पृथ्वी", pos: E0.toArray() }); earth.scale.setScalar(RE); earth.userData.home = null;
    const belt = part(eg, new THREE.TorusGeometry(RE * 1.002, 0.02, 8, 64).rotateX(Math.PI / 2), { pal: 'dark', tone: 'lo', name: "विषुवत रेखा", pos: E0.toArray() }); belt.userData.home = null;
    const dg = asm('disc', root, { title: "वह चकती जिसे पृथ्वी रोकती है", sub: "क्षेत्रफल πR²: गोले के 4πR² का चौथाई" });
    part(dg, new THREE.CircleGeometry(RE, 48).rotateY(-Math.PI / 2), { tone: 'mid', name: "छाया की चकती, πR²", mat: glassMat('ink', 0.35), pos: [E0.x + 3.0, 0, 0] });
    part(dg, box(0.04, 3.4, 3.4, 0.01), { pal: 'board', tone: 'faint', name: "स्क्रीन", pos: [E0.x + 3.05, 0, 0] });
    const beams = [-0.8, -0.4, 0, 0.4, 0.8].map(() => arrow(eg, 'red', { r: 0.03, head: 0.18, headR: 0.09, name: "सूर्य का प्रकाश" }));
    labels.push(mark("<i>d</i>", () => V(sunX + d1, 0.85, 0), 'tick'), mark("2<i>d</i>", () => V(sunX + 2 * d1, 1.35, 0), 'tick'),
      mark("<i>I</i> = <i>L</i>/4π<i>d</i>²", () => V(sunX + 1.5 * d1, 2.6, 0), 'board'),
      mark("π<i>R</i>²", () => V(E0.x + 3.0, -1.6, 0)), mark("4π<i>R</i>²", () => V(E0.x, -1.65, 0)),
      mark(`${M.S0.toFixed(0)} W/m²`, () => V(E0.x - 2.6, 1.35, 0), "vec red"));
    ups.push(s => {
      const u = frac(s.c / M.SOL.run);
      rings.forEach((m, k) => { let o = 0; for (let j = 0; j < M.SOL.shells; j++) { const w = M.shellU(s.c, j), R = 1.5 + w * 8.4; o += Math.exp(-(((RR[k] - R) / 0.35) ** 2)) * (1 - w); } m.material.uniforms.uOpacity.value = Math.min(0.75 * o, 0.75); m.visible = o > 0.02; });
      earth.rotation.y = TAU * u; belt.rotation.y = TAU * u;
      beams.forEach((a, i) => setArrow(a, tmp.set(E0.x - 3.6, [-0.8, -0.4, 0, 0.4, 0.8][i] * RE, 0.3), tmp2.set(3.6 - Math.sqrt(Math.max(RE * RE - (0.8 * RE * (i - 2) / 2) ** 2, 0)) - 0.05, 0, 0)));
    });
  }

  // ---------- B.2 Earth's energy balance: sunlight absorbed against σT⁴ emitted, at a trial temperature ----------
  {
    const X = ST.balance, E0 = V(X - 7.2, 0.2, 0), RE = 1.3;
    const eg = asm('planet', root, { title: "वायुमंडल के बिना पृथ्वी", sub: "एक परीक्षण ताप T पर" });
    part(eg, ball, { pal: 'paper', tone: 'mid', name: "पृथ्वी", pos: E0.toArray() }).scale.setScalar(RE);
    const ig = asm('inflow', root, { title: "सूर्य का प्रकाश अंदर", sub: `${(100 * M.EARTH.albedo).toFixed(0)}% बिखरा, ${(100 * (1 - M.EARTH.albedo)).toFixed(0)}% अवशोषित` });
    const ins = [-0.6, 0, 0.6].map(() => arrow(ig, 'red', { r: 0.045, head: 0.22, headR: 0.12, name: "सूर्य का प्रकाश अंदर" }));
    const refl = arrow(ig, 'red', { r: 0.025, head: 0.16, headR: 0.08, name: "बिखरा हुआ सूर्य का प्रकाश (ऐल्बिडो)" });
    const og = asm('outflow', root, { title: "बाहर जाता अवरक्त", sub: "हर वर्ग मीटर से σT⁴" });
    const od = [0.9, 1.6, 2.3, 3.0, 3.7, -0.9, -1.6].map(a => V(Math.cos(a), Math.sin(a), 0));
    const outs = od.map(() => arrow(og, 'blue', { r: 0.035, head: 0.2, headR: 0.1, name: "उत्सर्जित अवरक्त" }));
    const B = graphBoard(root, { at: [X - 2.8 - 150 * 0.047, -2.2, 0], x: [150, 340], y: [0, 500], unit: [0.047, 0.0078], grid: [10, 50], ticks: [50, 100] });
    const ag = asm('absLine', root, { title: "अवशोषित शक्ति", sub: `(1 − α)S/4 = ${M.S_ABS.toFixed(0)} W/m², तापमान चाहे जो हो` });
    curve(B, ag, () => M.S_ABS, 150, 340, { r: 0.035, pal: 'red', name: "अवशोषित" });
    const cg = asm('emitCurve', root, { title: "उत्सर्जित शक्ति", sub: "σT⁴, T के साथ तेज़ी से बढ़ता हुआ" });
    curve(B, cg, T => M.power(T), 150, 340, { r: 0.035, pal: 'blue', name: "उत्सर्जित, σT⁴" });
    const qg = asm('eq', root, { title: "साम्यावस्था", sub: `${M.T_BARE.toFixed(0)} K पर अंदर = बाहर` });
    putAt(B, dot(qg, { r: 0.12, pal: 'ink', name: "साम्यावस्था" }), M.T_BARE, M.S_ABS, 0.08);
    dashes(root, B.P(M.T_BARE, 0, 0.02), B.P(M.T_BARE, M.S_ABS, 0.02), 14);
    dashes(root, B.P(M.EARTH.Tobs, 0, 0.02), B.P(M.EARTH.Tobs, M.OUT_OBS, 0.02), 20);
    const ng = asm('trial', root, { title: "परीक्षण ताप", sub: "साम्य से ठंडी: वह गर्म होती है; अधिक गर्म: वह ठंडी होती है" });
    const nd = dot(ng, { r: 0.11, pal: 'blue', name: "T पर उत्सर्जित" }), gapR = rod(ng, { r: 0.03, pal: 'dark', tone: 'mid', name: "नेट शक्ति, अंदर − बाहर" });
    labels.push(...B.tickLabels({ xName: "<i>T</i> (K)", yName: 'W/m²', skipY: [500] }),
      mark(`${M.T_BARE.toFixed(0)} K`, () => B.P(M.T_BARE, 0).add(V(-0.1, 0.35, 0))),
      mark(`प्रेक्षित ${M.EARTH.Tobs} K`, () => B.P(M.EARTH.Tobs, M.OUT_OBS).add(V(-1.4, 0.35, 0))),
      mark('absorbed', () => B.P(170, M.S_ABS).add(V(0, 0.3, 0)), "vec red"), mark("σ<i>T</i>⁴", () => B.P(330, M.power(330)).add(V(0.45, -0.3, 0)), "vec blue"),
      live(() => V(E0.x, E0.y - RE - 0.55, 0), () => `<i>T</i> = ${M.balT(cur).toFixed(0)} K`, 'board'),
      live(() => V(E0.x, E0.y + RE + 1.15, 0), () => { const n = M.net(M.balT(cur)); return Math.abs(n) < 6 ? 'balanced' : n > 0 ? "नेट अंदर: गरम होता है" : "नेट बाहर: ठंडा होता है"; }));
    ups.push(s => {
      const T = M.balT(s.c), k = M.power(T) / M.S_ABS;
      ins.forEach((a, i) => setArrow(a, tmp.set(E0.x - RE - 2.4, E0.y + [-0.6, 0, 0.6][i], 0.2), tmp2.set(2.4 - 0.15 - (i === 1 ? 0 : 0.18), 0, 0)));
      setArrow(refl, tmp.set(E0.x - RE - 0.1, E0.y + 0.2, 0.25), tmp2.set(-1.6 * M.EARTH.albedo * 2.2, 0.35, 0));
      od.forEach((d, i) => setArrow(outs[i], tmp.copy(E0).addScaledVector(d, RE + 0.05), tmp2.copy(d).multiplyScalar(0.6 * k)));
      putAt(B, nd, T, Math.min(M.power(T), 500), 0.1);
      setRod(gapR, B.P(T, M.S_ABS, 0.06), B.P(T, Math.min(M.power(T), 500), 0.06));
    });
  }

  // ---------- B.2 greenhouse gases: CO₂ set ringing by 15 µm infrared; N₂ lets it by. The bands, on Earth's spectrum ----------
  {
    const X = ST.absorb, cx = X - 5.8, cy = 1.0, ny = -1.9, bl = 1.16;
    const mg = asm('co2', root, { title: "एक कार्बन डाइऑक्साइड अणु", sub: "उसके मुड़ाव कंपन की आवृत्ति अवरक्त की आवृत्ति के समान है" });
    const C0 = atom(mg, 'C', [cx, cy, 0]), O1 = atom(mg, 'O', [cx - bl, cy, 0]), O2 = atom(mg, 'O', [cx + bl, cy, 0]);
    [C0, O1, O2].forEach(a => { a.userData.home = null; });
    const bonds = [0, 1, 2, 3].map(() => rod(mg, { r: 0.05, pal: 'dark', tone: 'lo', name: "C=O द्वि-आबंध" }));
    const n2 = asm('n2', root, { title: "एक नाइट्रोजन अणु", sub: "दो समान परमाणु: उसका कंपन कोई आवेश नहीं हिलाता, इसलिए कोई अवरक्त अवशोषित नहीं होता" });
    atom(n2, 'N', [cx - 0.55, ny, 0]); atom(n2, 'N', [cx + 0.55, ny, 0]);
    for (const z of [-0.12, 0, 0.12]) setRod(rod(n2, { r: 0.04, pal: 'dark', tone: 'lo', name: "N≡N त्रि-आबंध" }), V(cx - 0.55, ny, z), V(cx + 0.55, ny, z));
    const pg = asm('photons', root, { title: "अवरक्त फ़ोटॉन, 15 µm", sub: `f = ${(M.CO2_F / 1e13).toFixed(1)} × 10¹³ Hz` });
    const pIn = packet(pg, 'blue', "अवरक्त फ़ोटॉन अंदर"), pOut = packet(pg, 'blue', "अवरक्त फ़ोटॉन पुनः उत्सर्जित"), pN = packet(pg, 'blue', "N₂ के पास से गुज़रता अवरक्त फ़ोटॉन");
    const outDir = V(Math.cos(2.3), Math.sin(2.3), 0);
    // the spectrum: what a 288 K surface emits, and where the gases absorb
    const B = graphBoard(root, { at: [X - 1.4, -2.2, 0], x: [0, 30], y: [0, 1.1], unit: [0.26, 3.4], grid: [1, 0.1], ticks: [5, 0.5] });
    const sg = asm('spectrum', root, { title: "पृथ्वी की सतह जो उत्सर्जित करती है", sub: `${M.EARTH.Tobs} K पर एक कृष्णिका, शिखर ${(M.LMAX_EARTH * 1e6).toFixed(0)} µm के पास` });
    curve(B, sg, l => M.earthRel(l), 1.5, 30, { r: 0.035, pal: 'blue', name: "288 K पर उत्सर्जन" });
    const bg = asm('bands', root, { title: "अवशोषण बैंड", sub: "वे तरंगदैर्घ्य जो ग्रीनहाउस गैसें अवशोषित करती हैं (लगभग)" });
    for (const b of M.BANDS) region(B, bg, { pal: 'red', opacity: 0.26, name: `${b.gas} बैंड` }).set(() => 0, () => 1.05, b.a, b.b);
    labels.push(...B.tickLabels({ xName: "λ (µm)", yName: 'intensity', skipY: [0, 0.5] }),
      ...M.BANDS.filter((b, i) => i !== 2).map((b, i) => mark(b.gas, () => B.P((b.a + b.b) / 2, 1.05).add(V(0, 0.3 + 0.32 * (i % 2), 0)), 'tick')),
      mark('window', () => B.P((M.WINDOW[0] + M.WINDOW[1]) / 2 + 1.2, 0.18)),
      mark('CO₂', () => V(cx, cy + 1.05, 0), 'board'), mark('N₂', () => V(cx, ny + 0.85, 0), 'board'),
      live(() => V(cx, cy - 1.0, 0), () => { const u = frac(cur / M.ABS.run); return u < M.ABS.ring[0] ? '' : u < M.ABS.emit[0] ? "अवशोषित: कंपन करता है" : u < M.ABS.emit[1] ? "पुनः उत्सर्जित, किसी भी दिशा में" : ''; }));
    ups.push(s => {
      const u = frac(s.c / M.ABS.run), A = M.ABS;
      // the bend: a small thermal wobble, rising after absorption and falling as the photon is re-emitted
      const amp = 0.05 + 0.32 * smooth(A.ring[0], A.ring[0] + 0.08, u) * (1 - smooth(A.emit[0], A.emit[0] + 0.12, u));
      const b = amp * Math.sin(TAU * A.vib * u);
      C0.position.set(cx, cy - b, 0); O1.position.set(cx - bl, cy + b, 0); O2.position.set(cx + bl, cy + b, 0);
      [[C0, O1], [C0, O2]].forEach(([a, o], k) => { const sd = tmp2.subVectors(o.position, a.position).normalize(); const n = V(-sd.y, sd.x, 0).multiplyScalar(0.07); setRod(bonds[2 * k], tmp.copy(a.position).add(n), o.position.clone().add(n)); setRod(bonds[2 * k + 1], tmp.copy(a.position).sub(n), o.position.clone().sub(n)); });
      const a = smooth(A.arrive[0], A.arrive[1], u);
      pIn.visible = u > A.arrive[0] - 0.02 && u < A.arrive[1];
      if (pIn.visible) pIn.set(V(cx - 6 + 5.6 * a, cy, 0), V(1, 0, 0));
      const e = smooth(A.emit[0], A.emit[1], u);
      pOut.visible = u > A.emit[0] && u < A.emit[1] + 0.02;
      if (pOut.visible) pOut.set(V(cx, cy, 0).addScaledVector(outDir, 0.5 + 4.6 * e), outDir);
      const w = frac(u * 2);
      pN.visible = w > 0.03 && w < 0.97;
      if (pN.visible) pN.set(V(cx - 5.2 + 10.4 * w, ny, 0.05), V(1, 0, 0), 0.22 * ends(w, 0.1));
    });
  }

  // ---------- B.2 the greenhouse effect: sunlight through the air, infrared up, absorbed, re-emitted both ways ----------
  {
    const X = ST.atmos, W = 13, gy = -2.6, ay = 0.9, ah = 1.2, sky = 4.4;
    const gg = asm('ground', root, { title: "पृथ्वी की सतह", sub: `${M.EARTH.Tobs} K पर यह σT⁴ = ${M.OUT_OBS.toFixed(0)} W/m² उत्सर्जित करती है` });
    part(gg, box(W, 0.5, 3.0, 0.04), { pal: 'base', tone: 'mid', name: "सतह", pos: [X, gy - 0.25, 0] });
    const lg = asm('layer', root, { title: "वायुमंडल", sub: "सूर्य के प्रकाश के लिए पारदर्शी, अधिकांश अवरक्त को अवशोषित करता है" });
    part(lg, box(W, ah, 3.0, 0.05), { tone: 'lo', name: "ग्रीनहाउस गैसों वाला वायुमंडल", mat: glassMat('blue', 0.14), pos: [X, ay, 0] });
    // the photons: sunlight down; infrared up into the layer; from the layer up to space and down to the ground;
    // a little infrared straight through the window. [x0, y0, x1, y1] for each path; each runs twice a run.
    const sun = [], irUp = [], irOut = [], irBack = [], win = [];
    for (let i = 0; i < M.ATM.n; i++) {
      const x = X - W / 2 + 1 + i * (W - 2) / (M.ATM.n - 1);
      sun.push([x - 1.0, sky, x + 0.4, gy]); irUp.push([x + 0.3, gy, x + 0.1, ay - 0.1]);
      irOut.push([x - 0.2, ay + 0.3, x - 0.5, sky]); irBack.push([x + 0.5, ay - 0.3, x + 0.7, gy]);
    }
    win.push([X - 1.4, gy, X - 1.8, sky], [X + 3.6, gy, X + 3.3, sky]);
    const sg = asm('sunIn', root, { title: "सूर्य का प्रकाश", sub: `लघु तरंगदैर्घ्य हवा से गुज़र जाती हैं; ${M.S_ABS.toFixed(0)} W/m² अवशोषित` });
    const rs = swarm(sg, new THREE.SphereGeometry(0.1, 12, 8), 40, { pal: 'red', tone: 'hi', name: "सूर्य का प्रकाश", o: [X, 1, 0], r: 7 });
    const ig = asm('irPaths', root, { title: "अवरक्त", sub: "सतह से, और हवा द्वारा ऊपर-नीचे पुनः उत्सर्जित" });
    const bs = swarm(ig, new THREE.SphereGeometry(0.1, 12, 8), 60, { pal: 'blue', tone: 'hi', name: "अवरक्त", o: [X, 0, 0], r: 7 });
    const sp = asm('space', root, { title: "अंतरिक्ष की ओर", sub: `${M.S_ABS.toFixed(0)} W/m², अवशोषित सूर्य के प्रकाश को संतुलित करता हुआ` });
    part(sp, box(W, 0.04, 3.0, 0.01), { pal: 'board', tone: 'faint', name: "वायुमंडल का शीर्ष", pos: [X, sky + 0.05, 0] });
    labels.push(mark('space', () => V(X - W / 2 + 0.8, sky + 0.45, 0), 'board'), mark('atmosphere', () => V(X - W / 2 + 1.25, ay + ah / 2 + 0.3, 0), 'board'),
      mark(`सतह ${M.EARTH.Tobs} K`, () => V(X - W / 2 + 1.3, gy - 0.95, 0), 'board'),
      mark(`${M.OUT_OBS.toFixed(0)} W/m² ऊपर`, () => V(X + 4.6, gy + 1.2, 1.6), "vec blue"), mark(`${M.BACK.toFixed(0)} W/m² वापस नीचे`, () => V(X - 4.2, gy + 1.2, 1.6), "vec blue"),
      mark(`${M.S_ABS.toFixed(0)} W/m² बाहर`, () => V(X + 4.6, sky - 0.7, 1.6), "vec blue"), mark(`${M.S_ABS.toFixed(0)} W/m² सूर्य का प्रकाश`, () => V(X - 4.2, sky - 0.7, 1.6), "vec red"));
    const put = (sw, list, c, phase) => list.forEach(([x0, y0, x1, y1], i) => { const u = frac(M.atmU(c, i) + phase); sw.put(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, 0.2 * ((i % 3) - 1), ends(u, 0.12)); });
    ups.push(s => {
      rs.begin(); put(rs, sun, s.c, 0); rs.end();
      bs.begin(); put(bs, irUp, s.c, 0.5); put(bs, irOut, s.c, 0.25); put(bs, irBack, s.c, 0.75); put(bs, win, s.c, 0.1); bs.end();
    });
  }

  // ---------- B.2 the enhanced greenhouse effect: CO₂ at Mauna Loa, and a column of air filling with it ----------
  {
    const X = ST.enhanced, cx = X - 7.0, cw = 2.6, ch = 4.6, y0 = -2.4;
    const B = graphBoard(root, { at: [X - 3.6 - 1955 * 0.125, -2.2 - 260 * 0.02, 0], x: [1955, 2025], y: [260, 440], unit: [0.125, 0.02], grid: [5, 10], ticks: [10, 20] });
    const kg = asm('keeling', root, { title: "हवा में कार्बन डाइऑक्साइड", sub: "मौना लोआ, हवाई पर वार्षिक माध्य (NOAA)" });
    curve(B, kg, M.co2At, 1960, 2023, { r: 0.035, pal: 'red', name: "CO₂ की सांद्रता" });
    for (const [y, p] of M.KEELING) putAt(B, dot(kg, { r: 0.07, pal: 'ink', name: "वार्षिक माध्य" }), y, p, 0.07);
    const pg = asm('pre', root, { title: "उद्योग से पहले", sub: `${M.CO2_PRE} ppm, बर्फ़ के क्रोड में फँसी हवा से` });
    setRod(rod(pg, { r: 0.02, pal: 'dark', tone: 'mid', name: "पूर्व-औद्योगिक स्तर" }), B.P(1955, M.CO2_PRE, 0.03), B.P(2025, M.CO2_PRE, 0.03));
    const nd = dot(kg, { r: 0.12, pal: 'red', name: "दिखाया गया वर्ष" });
    const ag = asm('column', root, { title: "हवा का एक स्तंभ", sub: "अधिक CO₂ अणु: अधिक अवरक्त अवशोषित और नीचे की ओर पुनः उत्सर्जित" });
    part(ag, box(cw, ch, 1.6, 0.04), { tone: 'lo', name: "हवा का स्तंभ", mat: glassMat('blue', 0.1), pos: [cx, y0 + ch / 2, 0] });
    part(ag, box(cw + 0.6, 0.3, 2.0, 0.04), { pal: 'base', tone: 'mid', name: "भूमि", pos: [cx, y0 - 0.15, 0] });
    let seed = 777; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const spots = Array.from({ length: 48 }, () => [cx - cw / 2 + 0.2 + rand() * (cw - 0.4), y0 + 0.25 + rand() * (ch - 0.5), -0.6 + rand() * 1.2, rand()]);
    const mol = swarm(ag, new THREE.SphereGeometry(0.09, 12, 8), spots.length, { pal: 'ink', tone: 'mid', name: "CO₂ अणु", o: [cx, 0, 0], r: 3.5 });
    const tg = asm('thermo', root, { title: "सतह का ताप", sub: "यह तब तक बढ़ता है जब तक बाहर जाता अवरक्त फिर संतुलित न हो जाए" });
    const setT = thermometer(tg, cx + cw / 2 + 0.7, y0 + 0.2, 0.4, 3.6);
    labels.push(...B.tickLabels({ xName: 'year', yName: "CO₂ (ppm)", skipY: [440] }),
      mark(`उद्योग से पहले ${M.CO2_PRE} ppm`, () => B.P(1975, M.CO2_PRE).add(V(0, 0.3, 0))),
      live(() => B.P(M.enhYear(cur), M.co2At(M.enhYear(cur))).add(V(-0.3, 0.55, 0)), () => `${M.enhYear(cur).toFixed(0)}: ${M.co2At(M.enhYear(cur)).toFixed(0)} ppm`, "vec red"));
    ups.push(s => {
      const y = M.enhYear(s.c), p = M.co2At(y), share = (p - 300) / (M.CO2_NOW - 300);
      putAt(B, nd, y, p, 0.11);
      mol.begin(); for (const [x, yy, z, r] of spots) mol.put(x, yy, z, smooth(r - 0.06, r, 0.35 + 0.65 * share)); mol.end();
      setT(1.4 + 0.9 * share);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
