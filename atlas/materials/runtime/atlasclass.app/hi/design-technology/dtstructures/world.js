// The figure: one scene per idea, spread along +x, the camera flying between them page by page. A shelf taking dead,
// live and dynamic loads; five members under the five forces; a hanger rod stretching beside its stress–strain line;
// working stress against strength; a frame, a shell and a mass; a square racking beside a braced one; a two-rafter
// truss; three beams of one area; a tripod stool. Colour code: red is what the page is about (the live load, the
// force on a member, the rod's stress, the margin of safety, the load on a structure, the bracing member, compression,
// the I-section, the stool's loaded legs); blue the second thing (dead load, reactions, tension, working stress).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow } from '../engine/parts.js';
import { graphBoard, curve, dot, rod, setRod, bars } from '../kit.js';
import { V, smooth, mark, live, slab, stick, setStick, fader, fade, cut } from '../dt.js';
import * as M from './model.js';

export const ST = { loads: 0, forces: 40, stress: 80, fos: 120, kinds: 160, triang: 200, truss: 240, beams: 280, choose: 320 };
const TAU = 2 * Math.PI;
// the shape of a simply supported beam's bend under a central load, 1 at the middle (s: distance from the nearer end)
const bendShape = (x, L) => { const s = Math.min(x, L - x); return (3 * L * L * s - 4 * s ** 3) / L ** 3; };
// a beam of n segments along x that bends: place(x0, y, dmax) lays them on the bend curve
const bendable = (parent, geo, n, Lw, opts) => {
  const segs = Array.from({ length: n }, () => { const m = part(parent, geo, opts); m.userData.home = null; return m; });
  return (x0, y, dmax) => segs.forEach((m, j) => { const xm = (j + 0.5) / n * Lw, d = -dmax * bendShape(xm, Lw), d2 = -dmax * bendShape(xm + 0.01, Lw); m.position.set(x0 + xm, y + d, 0); m.rotation.z = Math.atan((d2 - d) / 0.01); });
};

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = { c: 0 };
  const home = m => { m.userData.home = null; return m; };

  // ---------- A3.2 loads: a shelf carrying its own weight, books, and a box dropped on it ----------
  {
    const x0 = ST.loads, S = M.SHELF, Lw = 12, xa = x0 - Lw / 2, y = 3.4, k = 0.9 / (S.Wd + S.Wl + S.Wb);
    const sg = asm('shelf', root, { title: "अलमारी", sub: `${S.L} m तख़्ता, ${S.m} kg: उसका अपना भार मृत भार है` });
    const place = bendable(sg, box(Lw / 16 * 1.03, 0.35, 2.6, 0.02), 16, Lw, { pal: 'base', tone: 'mid', name: "अलमारी का तख़्ता" });
    const bg = asm('brackets', root, { title: "कर स्लैब", sub: "प्रतिक्रियाओं के साथ अलमारी पर ऊपर की ओर धकेलें" });
    for (const s of [-1, 1]) slab(bg, 0.6, y - 0.2, 2.2, [x0 + s * (Lw / 2 - 0.4), (y - 0.2) / 2, 0], { pal: 'dark', tone: 'mid', name: "ब्रैकेट" });
    slab(bg, Lw + 6, 0.1, 5, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "फ़र्श" });
    const dg = asm('deadload', root, { title: "मृत भार", sub: "संरचना का अपना भार: हमेशा मौजूद, कभी नहीं बदलता" });
    const dead = Array.from({ length: 7 }, () => arrow(dg, 'blue', { r: 0.04, head: 0.22, headR: 0.1, name: "मृत भार" }));
    const lg = asm('books', root, { title: "जीवित भार", sub: `किताबें, ${S.books} kg: एक भार जो आता-जाता रहता है` });
    const books = Array.from({ length: 6 }, (_, i) => home(part(lg, box(0.55, 2.0 - (i % 3) * 0.25, 1.7, 0.04), { pal: i % 2 ? 'paper' : 'dark', tone: 'mid', name: "किताब" })));
    const larr = arrow(lg, 'red', { r: 0.08, head: 0.4, headR: 0.2, name: "जीवित भार" });
    const xg = asm('dropbox', root, { title: "एक गतिक भार", sub: `ऊपर गिराया ${S.box} kg का डिब्बा: अचानक लगाया भार दोगुने तक ज़ोर से लगता है` });
    const bx = home(part(xg, box(1.6, 1.2, 1.6, 0.06), { pal: 'paper', tone: 'hi', name: "डिब्बा" }));
    const rg = asm('reactions', root, { title: "प्रतिक्रियाएँ", sub: "ब्रैकेट अपने बीच के कुल भार के बराबर पीछे धकेलते हैं" });
    const reac = [-1, 1].map(() => arrow(rg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "प्रतिक्रिया" }));
    const load = u => { const a = M.shelfAt(u); return { ...a, F: S.Wd + S.Wl * a.books + S.Wb * a.ring }; };
    labels.push(mark("मृत भार", () => V(xa + 1.2, y + 1.3, 0), "vec blue"), live(() => V(x0 + 2.4, y + 4.6, 0), () => { const a = load(M.U(now, 'loads')); return a.ring > 0.02 ? `${M.r0(S.Wl * a.books + S.Wb * a.ring)} N जीवंत` : a.books > 0.02 ? `${M.r0(S.Wl * a.books)} N जीवंत` : ''; }, "vec red"),
      live(() => V(x0 - Lw / 2 + 0.4, -0.7, 1.5), () => `${M.r0(load(M.U(now, 'loads')).F / 2)} N`, "vec blue"), live(() => V(x0 + Lw / 2 - 0.4, -0.7, 1.5), () => `${M.r0(load(M.U(now, 'loads')).F / 2)} N`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'loads'), a = load(u), dmax = k * a.F, top = y + 0.18 - dmax;
      place(xa, y, dmax);
      dead.forEach((m, i) => { const x = (i + 0.5) / 7 * Lw; setArrow(m, V(xa + x, y + 0.95 - dmax * bendShape(x, Lw), 0.9), V(0, -0.7, 0)); });
      books.forEach((m, i) => { const h = m.geometry.parameters.height; m.visible = a.books > 0.01; m.position.set(x0 - 1.6 + i * 0.6, top + h / 2 + 4 * (1 - a.books), 0); });
      bx.visible = u > 0.26 && a.box > 0.01; bx.position.set(x0 + 0.8, top + 2.0 + 0.6 + 4.5 * (1 - a.drop) ** 2, 0); bx.scale.setScalar(Math.max(a.box, 0.01));
      const live = S.Wl * a.books + S.Wb * a.ring;
      setArrow(larr, V(x0 + 0.2, top + 4.2 + 2.4 * live / (S.Wl + 2 * S.Wb), 0), V(0, -0.4 - 2.4 * live / (S.Wl + 2 * S.Wb), 0), live > 2 ? 1 : 0);
      reac.forEach((m, i) => setArrow(m, V(x0 + (i ? 1 : -1) * (Lw / 2 - 0.4), -1.4 - 1.6 * a.F / 2 / S.R, 1.4), V(0, 0.4 + 1.6 * a.F / 2 / S.R, 0)));
    });
  }

  // ---------- A3.2 the five forces, each on its own member ----------
  {
    const x0 = ST.forces, xs = M.FORCES.map((_, i) => x0 + (i - 2) * 4.6), A = (g, n) => arrow(g, 'red', { r: 0.06, head: 0.32, headR: 0.15, name: n });
    const gs = M.FORCES.map(([n, sub, ex]) => asm(n, root, { title: n[0].toUpperCase() + n.slice(1), sub: `${sub}: ${ex}` }));
    const ten = home(part(gs[0], box(1, 4, 1, 0.05), { pal: 'paper', tone: 'mid', name: "तनाव में सदस्य" })), ta = [A(gs[0], "आकर्षण"), A(gs[0], "आकर्षण")];
    const com = home(part(gs[1], box(1, 4, 1, 0.05), { pal: 'paper', tone: 'mid', name: "संपीडन में सदस्य" })), ca = [A(gs[1], "धक्का"), A(gs[1], "धक्का")];
    const lay = Array.from({ length: 8 }, (_, i) => home(part(gs[2], box(1.8, 0.48, 1.4, 0.02), { pal: i % 2 ? 'base' : 'paper', tone: 'mid', name: "परत" })));
    const sa = [A(gs[2], "अपरूपण बल"), A(gs[2], "अपरूपण बल")];
    const discs = Array.from({ length: 10 }, () => { const d = new THREE.Group(); gs[3].add(d); part(d, cyl(0.7, 0.4, 32), { pal: 'paper', tone: 'mid', name: "शाफ़्ट" }); part(d, box(0.14, 0.42, 0.14, 0.02), { pal: 'red', tone: 'hi', name: "रंगी हुई पट्टी", pos: [0, 0, 0.66] }); return d; });
    const bar = home(part(gs[3], cyl(0.09, 2.6, 12).rotateZ(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "हैंडल" })), qa = [A(gs[3], "ऐंठन"), A(gs[3], "ऐंठन")];
    const place = bendable(gs[4], box(4.2 / 10 * 1.03, 0.6, 1, 0.02), 10, 4.2, { pal: 'paper', tone: 'mid', name: "बीम" }), ba = A(gs[4], "भार");
    for (const s of [0, 1]) part(gs[4], cyl(0.3, 0.4, 3).rotateX(Math.PI / 2), { pal: 'ink', tone: 'mid', name: "आधार", pos: [xs[4] - 2.1 + s * 4.2, 0.85, 0] });
    slab(gs[0], 30, 0.1, 4, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "फ़र्श" });
    labels.push(...M.FORCES.map(([n], i) => mark(n, () => V(xs[i], -0.9, 1), 'mark')), mark('compression', () => V(xs[4], 3.1, 0), 'tick'), mark('tension', () => V(xs[4], 0.3, 1), 'tick'));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'forces'), 0, 1);
      ten.scale.set(1 - 0.1 * w, 1 + 0.25 * w, 1 - 0.1 * w); ten.position.set(xs[0], 3.2, 0);
      const th = 2 * ten.scale.y; setArrow(ta[0], V(xs[0], 3.2 + th + 0.1, 0), V(0, 0.4 + 1.0 * w, 0)); setArrow(ta[1], V(xs[0], 3.2 - th - 0.1, 0), V(0, -0.4 - 1.0 * w, 0));
      com.scale.set(1 + 0.1 * w, 1 - 0.2 * w, 1 + 0.1 * w); com.position.set(xs[1], 3.2, 0);
      const ch = 2 * com.scale.y; setArrow(ca[0], V(xs[1], 3.2 + ch + 0.5 + 1.0 * w, 0), V(0, -0.4 - 1.0 * w, 0)); setArrow(ca[1], V(xs[1], 3.2 - ch - 0.5 - 1.0 * w, 0), V(0, 0.4 + 1.0 * w, 0));
      lay.forEach((m, i) => m.position.set(xs[2] + (i - 3.5) * 0.12 * w, 0.24 + i * 0.5, 0));
      setArrow(sa[0], V(xs[2] - 1.6 + 0.42 * w, 3.75, 0), V(0.5 + 1.0 * w, 0, 0)); setArrow(sa[1], V(xs[2] + 1.6 - 0.42 * w, 0.25, 0), V(-0.5 - 1.0 * w, 0, 0));
      discs.forEach((d, i) => { d.position.set(xs[3], 0.2 + i * 0.41, 0); d.rotation.y = i * 0.1 * w; });
      bar.position.set(xs[3], 4.3, 0); bar.rotation.y = 9 * 0.1 * w;
      const c = Math.cos(bar.rotation.y), sn = Math.sin(bar.rotation.y);
      setArrow(qa[0], V(xs[3] + 1.3 * c, 4.3, -1.3 * sn), V(-sn, 0, -c).multiplyScalar(0.5 + w)); setArrow(qa[1], V(xs[3] - 1.3 * c, 4.3, 1.3 * sn), V(sn, 0, c).multiplyScalar(0.5 + w));
      place(xs[4] - 2.1, 1.5, 0.5 * w); setArrow(ba, V(xs[4], 3.4 - 0.5 * w + 1.2 * w, 0), V(0, -0.5 - 1.2 * w, 0));
    });
  }

  // ---------- A3.2 stress and strain: a hanger rod stretching under its load, and its σ–ε line ----------
  {
    const x0 = ST.stress, R = M.ROD, xr = x0 - 7, yt = 8.4, Lr = 6.5, mag = 200;
    const B = graphBoard(root, { at: [x0 - 2.5, 0, 0], x: [0, 4.4], y: [0, 300], unit: [2, 0.026], grid: [0.5, 50], ticks: [1, 100] });
    const rg = asm('rod', root, { title: "लटकाने वाली छड़", sub: `एल्युमीनियम, ${R.d} mm चौड़ी, ${R.L / 1000} m लंबी: खिंचाव ${mag}× बड़ा खींचा गया` });
    const rodm = stick(rg, V(xr, yt, 0), V(xr, yt - Lr, 0), 0.14, { pal: 'paper', tone: 'mid', name: "छड़" }); rodm.userData.home = null;
    const hot = stick(rg, V(xr, yt, 0), V(xr, yt - Lr, 0), 0.145, { pal: 'red', tone: 'hi', name: "छड़ में प्रतिबल", mat: fader('red', 0) }); hot.userData.home = null;
    const sg = asm('beamtop', root, { title: "समर्थन", sub: "एक धरन जिससे छड़ लटकी है" });
    slab(sg, 4, 0.6, 2, [xr, yt + 0.3, 0], { pal: 'dark', tone: 'mid', name: "सहारा देने वाली धरन" });
    const wg = asm('weight', root, { title: "भार", sub: `${R.F} N तक` });
    const wt = home(part(wg, box(1.6, 1.2, 1.6, 0.06), { pal: 'dark', tone: 'mid', name: "भार" })), wa = arrow(wg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: 'F' });
    const lg = asm('ssline', root, { title: "प्रतिबल बनाम विकृति", sub: `छड़ के प्रत्यास्थ रहते तक ढलान E = ${R.E} GPa की सीधी रेखा` });
    curve(B, lg, e => R.E * e, 0, R.sy / R.E, { pal: 'ink', tone: 'hi', r: 0.05, name: "σ = Eε" });
    const yl = rod(lg, { r: 0.03, pal: 'red', name: "पराभव सामर्थ्य" }); setRod(yl, B.P(0, R.sy, 0.03), B.P(4.4, R.sy, 0.03));
    const pt = home(dot(lg, { r: 0.16, pal: 'blue', name: "अब की छड़" }));
    const F = u => R.F * M.sweep(u, 0, 1);
    labels.push(...B.tickLabels({ xName: "विकृति ε (×10<sup>−3</sup>)", yName: "प्रतिबल σ (MPa)" }), mark(`उपज ${R.sy} MPa`, () => B.P(3.3, R.sy).add(V(0, 0.4, 0)), "vec red"),
      live(() => V(xr + 1.9, yt - Lr - 2.4, 0), () => `${M.r0(F(M.U(now, 'stress')))} N`, "vec blue"),
      live(() => { const f = F(M.U(now, 'stress')), sg2 = f / R.A; return B.P(sg2 / R.E, sg2).add(V(1.4, -0.2, 0.2)); }, () => { const sg2 = F(M.U(now, 'stress')) / R.A; return `σ = ${M.f(sg2, 1)} MPa`; }, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'stress'), f = F(u), sg2 = f / R.A, dL = sg2 / (R.E * 1000) * Lr * mag, yb = yt - Lr - dL;
      setStick(rodm, V(xr, yt, 0), V(xr, yb, 0)); setStick(hot, V(xr, yt, 0), V(xr, yb, 0)); fade(hot, 0.85 * f / R.F);
      wt.position.set(xr, yb - 0.6, 0); setArrow(wa, V(xr, yb - 1.25, 0), V(0, -0.2 - 1.4 * f / R.F, 0));
      pt.position.copy(B.P(sg2 / R.E, sg2, 0.08));
    });
  }

  // ---------- A3.2 factor of safety: working stress against yield, for a 6 mm and an 8 mm rod ----------
  {
    const x0 = ST.fos, R = M.ROD, Fo = M.FOS, ds = [R.d, Fo.d2], sg = [R.sigma, Fo.s2];
    const B = graphBoard(root, { at: [x0 - 2.5, 0, 0], x: [0.4, 2.6], y: [0, 300], unit: [3.2, 0.024], grid: [0, 50], ticks: [1, 50] });
    const wg = asm('working', root, { title: "कार्यकारी प्रतिबल", sub: `${R.F} N भार के नीचे σ = F/A` });
    const wb = ds.map(d => bars(B, wg, 1, { pal: 'blue', opacity: 0.95, depth: 0.08, name: `${d} mm की छड़: कार्यकारी प्रतिबल` }));
    const mg = asm('margin', root, { title: "सुरक्षा का अंतर", sub: "कार्यकारी प्रतिबल से उपज सामर्थ्य तक: FoS = उपज ÷ कार्यकारी" });
    const mb = ds.map(d => home(part(mg, new THREE.BoxGeometry(1, 1, 1), { pal: 'red', tone: 'mid', name: `${d} mm की छड़: अंतर`, mat: fader('red', 0.35) })));
    const yg = asm('yieldline', root, { title: "पराभव सामर्थ्य", sub: `${R.sy} MPa: इसके पार छड़ स्थायी रूप से खिंच जाती है` });
    setRod(rod(yg, { r: 0.05, pal: 'red', name: "पराभव सामर्थ्य" }), B.P(0.4, R.sy, 0.1), B.P(2.6, R.sy, 0.1));
    const ng = asm('need', root, { title: `FoS ${Fo.need}`, sub: `अनुमत सबसे बड़ा कार्यकारी प्रतिबल ${R.sy} ÷ ${Fo.need} = ${M.f(R.sy / Fo.need, 1)} MPa है` });
    setRod(rod(ng, { r: 0.035, pal: 'ink', name: `FoS ${Fo.need} के लिए अनुमत` }), B.P(0.4, R.sy / Fo.need, 0.12), B.P(2.6, R.sy / Fo.need, 0.12));
    const sec = asm('sections', root, { title: "दोनों छड़ें, आमने-सामने", sub: `${R.d} mm और ${Fo.d2} mm चौड़ी (चार्ट के पैमाने का 6× खींची गई)` });
    ds.forEach((d, i) => part(sec, cyl(d * 0.06, 0.3, 40).rotateX(Math.PI / 2), { pal: 'paper', tone: 'mid', name: `${d} mm छड़ का अनुप्रस्थ काट`, pos: [x0 - 6.4, 5.6 - i * 2.6, 0] }));
    const g = u => smooth(0.05, 0.3, u) * (1 - smooth(0.9, 0.98, u)), m2 = u => smooth(0.35, 0.55, u) * (1 - smooth(0.9, 0.98, u));
    labels.push(...B.tickLabels({ xName: '', yName: "प्रतिबल (MPa)", xTicks: false }), ...ds.map((d, i) => mark(`${d} mm`, () => B.P(i + 1, 0).add(V(0, -0.4, 0)), 'mark')),
      ...ds.map((d, i) => mark(`${d} mm`, () => V(x0 - 6.4 + 1.1, 5.6 - i * 2.6, 0), 'tick')),
      mark(`उपज ${R.sy} MPa`, () => B.P(2.6, R.sy).add(V(1.2, 0, 0)), "vec red"), mark(`FoS ${Fo.need} की सीमा`, () => B.P(2.6, R.sy / Fo.need).add(V(1.3, 0, 0)), 'tick'),
      ...ds.map((d, i) => live(() => (g(M.U(now, 'fos')) > 0.95 ? B.P(i + 1, sg[i]).add(V(0, 0.35, 0.2)) : null), () => `${M.f(sg[i], 1)} MPa`, "vec blue")),
      ...ds.map((d, i) => live(() => (m2(M.U(now, 'fos')) > 0.9 ? B.P(i + 1, R.sy).add(V(0, 0.4, 0.2)) : null), () => `FoS ${M.f(R.sy / sg[i], 2)}`, "vec red")));
    ups.push(s => {
      const u = M.U(s, 'fos');
      wb.forEach((b, i) => b.set([[i + 0.7, i + 1.3, sg[i] * g(u)]]));
      mb.forEach((b, i) => { const h = (R.sy - sg[i]) * m2(u), p = B.P(i + 1, sg[i] + h / 2, 0.05); b.visible = h > 0.5; b.position.copy(p); b.scale.set(0.56 * B.ux, Math.max(h * B.uy, 0.001), 0.06); });
    });
  }

  // ---------- B3.2 a frame, a shell and a mass, each pressed in turn ----------
  {
    const x0 = ST.kinds, xs = [x0 - 7.5, x0, x0 + 7.5], gs = M.KINDS.map(([n, sub, ex]) => asm(n, root, { title: `${n[0].toUpperCase() + n.slice(1)} संरचना`, sub: `${sub}: ${ex}` }));
    // a frame: a tapering tower of rods, braced on every face
    const c = (s, y) => [[-s, -s], [s, -s], [s, s], [-s, s]].map(([a, b]) => V(xs[0] + a, y, b));
    const lv = [c(1.6, 0), c(1.15, 2), c(0.75, 3.8), c(0.4, 5.4)];
    for (let l = 0; l < 3; l++) for (let i = 0; i < 4; i++) { stick(gs[0], lv[l][i], lv[l + 1][i], 0.07, { pal: 'dark', tone: 'mid', name: "पैर" }); stick(gs[0], lv[l][i], lv[l + 1][(i + 1) % 4], 0.04, { pal: 'paper', tone: 'mid', name: "टेक" }); }
    for (let l = 1; l < 4; l++) for (let i = 0; i < 4; i++) stick(gs[0], lv[l][i], lv[l][(i + 1) % 4], 0.05, { pal: 'paper', tone: 'mid', name: "वलय" });
    // a shell: a thin dome
    part(gs[1], new THREE.SphereGeometry(2.8, 48, 20, 0, TAU, 0, Math.PI / 2), { pal: 'paper', tone: 'mid', name: "गुंबद", pos: [xs[1], 0, 0] });
    part(gs[1], new THREE.TorusGeometry(2.8, 0.06, 8, 64).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "गुंबद का किनारा", pos: [xs[1], 0, 0] });
    // a mass: a wall of blocks, laid in a bond
    for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - (r % 2); i++) slab(gs[2], 1.3, 0.75, 2, [xs[2] + (i - 1.5 + (r % 2) * 0.5) * 1.34, 0.38 + r * 0.77, 0], { pal: r % 2 ? 'base' : 'paper', tone: 'mid', name: "गुटका" });
    slab(gs[2], 27, 0.1, 6, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "भूमि" });
    const lg = asm('kload', root, { title: "एक भार", sub: "हर संरचना पर बारी-बारी से दबाया गया" });
    const la = arrow(lg, 'red', { r: 0.08, head: 0.4, headR: 0.2, name: "भार" }), tops = [5.4, 2.8, 3.1];
    labels.push(...M.KINDS.map(([n], i) => mark(n, () => V(xs[i], -0.9, 2), 'mark')));
    ups.push(s => { const { k, u } = M.cycle(s, 'kinds', 3), w = smooth(0.1, 0.4, u) * (1 - smooth(0.75, 0.95, u)); setArrow(la, V(xs[k], tops[k] + 0.2 + 2.2 * w + 0.4, 0), V(0, -0.4 - 2.2 * w, 0), w > 0.02 ? 1 : 0); });
  }

  // ---------- A3.2 triangulation: a pin-jointed square racks; with one diagonal it cannot ----------
  {
    const x0 = ST.triang, a = 4.2, bases = [x0 - 5.2, x0 + 2.2], y0 = 0.5;
    const sq = asm('square', root, { title: "एक वर्गाकार ढाँचा", sub: "चार अवयव, कीलित जोड़: एक यांत्रिक व्यवस्था, बगल के भार में डगमगाती है" });
    const br = asm('braced', root, { title: "एक त्रिभुजीकृत ढाँचा", sub: "वही वर्ग एक विकर्ण के साथ: दो त्रिभुज, और त्रिभुज आकार नहीं बदल सकता" });
    const dg = asm('diagonal', root, { title: "विकर्ण टेक", sub: "यहाँ वह बगल का भार संपीडन में वहन करता है" });
    const mk = (g, nm) => ({ l: stick(g, V(), V(0, 1, 0), 0.12, { pal: 'paper', tone: 'mid', name: `${nm}: बायाँ खंभा` }), r: stick(g, V(), V(0, 1, 0), 0.12, { pal: 'paper', tone: 'mid', name: `${nm}: दायाँ खंभा` }), t: stick(g, V(), V(0, 1, 0), 0.12, { pal: 'paper', tone: 'mid', name: `${nm}: ऊपरी पटरी` }), b: stick(g, V(), V(0, 1, 0), 0.12, { pal: 'paper', tone: 'mid', name: `${nm}: निचली पटरी` }), pins: Array.from({ length: 4 }, () => home(part(g, new THREE.SphereGeometry(0.22, 20, 12), { pal: 'ink', tone: 'mid', name: "पिन जोड़" }))) });
    const fr = [mk(sq, "वर्ग"), mk(br, "टेक लगा हुआ")];
    for (const f of fr) for (const k of ['l', 'r', 't', 'b']) f[k].userData.home = null;
    const diag = stick(dg, V(), V(0, 1, 0), 0.13, { pal: 'red', tone: 'hi', name: "विकर्ण टेक" }); diag.userData.home = null;
    for (const xb of bases) { slab(sq, a + 2, 0.4, 2, [xb + a / 2, 0.2, 0], { pal: 'dark', tone: 'mid', name: "भूमि की धरन" }); }
    const pg = asm('push', root, { title: "एक पार्श्व भार", sub: "प्रत्येक ढाँचे पर समान धक्का" });
    const pa = [arrow(pg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "पार्श्व भार" }), arrow(pg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "पार्श्व भार" })];
    labels.push(mark('racks', () => V(bases[0] + a / 2, -0.7, 1), 'mark'), mark('rigid', () => V(bases[1] + a / 2, -0.7, 1), 'mark'),
      live(() => V(bases[0] + a / 2, a + 2.2, 0), () => `${M.r0(M.RACK * M.sweep(M.U(now, 'triang'), 0, 1))}°`, "vec blue"));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'triang'), 0, 1);
      fr.forEach((f, i) => {
        const ang = (i ? 0 : M.RACK * w) * Math.PI / 180, xb = bases[i], A = V(xb, y0 + 0.4, 0), Bp = V(xb + a, y0 + 0.4, 0), D = A.clone().add(V(Math.sin(ang) * a, Math.cos(ang) * a, 0)), C = Bp.clone().add(V(Math.sin(ang) * a, Math.cos(ang) * a, 0));
        setStick(f.l, A, D); setStick(f.r, Bp, C); setStick(f.t, D, C); setStick(f.b, A, Bp);
        [A, Bp, C, D].forEach((p, j) => f.pins[j].position.copy(p));
        if (i) setStick(diag, A, C);
        setArrow(pa[i], D.clone().add(V(-0.4 - 1.8 * w, 0, 0)), V(0.2 + 1.8 * w - 0.05, 0, 0));
      });
    });
  }

  // ---------- A3.2 a simple truss: two rafters in compression, a tie in tension, a load at the apex ----------
  {
    const x0 = ST.truss, Tr = M.TRUSS, k = 2.5, y0 = 1.2, A = V(x0 - Tr.L / 2 * k, y0, 0), Bp = V(x0 + Tr.L / 2 * k, y0, 0), C = V(x0, y0 + Tr.h * k, 0);
    const rg = asm('rafters', root, { title: "शहतीर", sub: `संपीडन में: पूरे भार पर हर एक ${M.f(Tr.Fr, 1)} kN` });
    stick(rg, A, C, 0.16, { pal: 'red', tone: 'hi', name: "शहतीर (संपीडन)" }); stick(rg, Bp, C, 0.16, { pal: 'red', tone: 'hi', name: "शहतीर (संपीडन)" });
    const tg = asm('tie', root, { title: "जोड़", sub: `तनाव में: पूरे भार पर ${M.f(Tr.Ft, 1)} kN; यह कड़ियों को फैलने से रोकती है` });
    stick(tg, A, Bp, 0.12, { pal: 'blue', tone: 'hi', name: "टाई (तनाव)" });
    const sg = asm('supports', root, { title: "टेकें", sub: `एक कील और एक रोलर; हर एक आधे भार, ${M.f(Tr.R, 1)} kN, से ऊपर धकेलता है` });
    part(sg, cyl(0.55, 0.8, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), { pal: 'ink', tone: 'mid', name: "पिन आधार", pos: [A.x, y0 - 0.55, 0] });
    part(sg, cyl(0.55, 0.8, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), { pal: 'ink', tone: 'mid', name: "रोलर आधार", pos: [Bp.x, y0 - 0.55, 0] });
    for (const dx of [-0.35, 0.35]) part(sg, cyl(0.14, 0.8, 16).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "रोलर", pos: [Bp.x + dx, y0 - 1.1, 0] });
    for (const p of [A, Bp, C]) part(sg, new THREE.SphereGeometry(0.24, 20, 12), { pal: 'ink', tone: 'mid', name: "पिन जोड़", pos: p.toArray() });
    slab(sg, 16, 0.1, 4, [x0, y0 - 1.3, 0], { pal: 'base', tone: 'lo', name: "भूमि" });
    const lg = asm('apexload', root, { title: "भार", sub: `शिखर पर ${Tr.P} kN` });
    const pa = arrow(lg, 'ink', { r: 0.08, head: 0.4, headR: 0.2, name: "भार P" }), ra = [arrow(sg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "प्रतिक्रिया" }), arrow(sg, 'blue', { r: 0.07, head: 0.35, headR: 0.17, name: "प्रतिक्रिया" })];
    // the member forces as arrows at each end: into the joint for compression (the member pushes), away for tension
    const fa = Array.from({ length: 6 }, (_, i) => arrow(i < 4 ? rg : tg, i < 4 ? 'red' : 'blue', { r: 0.06, head: 0.3, headR: 0.14, name: i < 4 ? "शहतीर का बल" : "टाई का बल" }));
    const ends = [[A, C], [C, A], [Bp, C], [C, Bp], [A, Bp], [Bp, A]];
    const P = u => Tr.P * M.sweep(u, 0, 1);
    labels.push(live(() => V(x0, C.y + 2.9, 0), () => `P = ${M.f(P(M.U(now, 'truss')), 1)} kN`, 'mark'),
      live(() => A.clone().lerp(C, 0.5).add(V(-1.6, 0.4, 0)), () => `${M.f(P(M.U(now, 'truss')) / Tr.P * Tr.Fr, 1)} kN C`, "vec red"), live(() => Bp.clone().lerp(C, 0.5).add(V(1.6, 0.4, 0)), () => `${M.f(P(M.U(now, 'truss')) / Tr.P * Tr.Fr, 1)} kN C`, "vec red"),
      live(() => V(x0, y0 - 0.6, 1), () => `${M.f(P(M.U(now, 'truss')) / Tr.P * Tr.Ft, 1)} kN T`, "vec blue"), mark('θ', () => A.clone().add(V(1.6, 0.4, 0)), 'tick'));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'truss'), 0, 1);
      setArrow(pa, V(x0, C.y + 0.4 + 2.2 * w, 0), V(0, -0.15 - 2.2 * w, 0), w > 0.03 ? 1 : 0);
      ra.forEach((m, i) => setArrow(m, V(i ? Bp.x : A.x, y0 - 1.25 - (0.4 + 1.1 * w), 1), V(0, 0.4 + 1.1 * w, 0), w > 0.03 ? 1 : 0));
      ends.forEach(([J, O], i) => { const d = O.clone().sub(J).normalize(), L = (0.25 + 1.0 * w), comp = i < 4, s0 = J.clone().addScaledVector(d, 0.5 + (comp ? L : 0)); setArrow(fa[i], s0.add(V(0, 0, 0.3)), d.multiplyScalar(comp ? -L : L), w > 0.03 ? 1 : 0); });
    });
  }

  // ---------- B3.2 beams: the same area as a flat plank, a plank on edge and an I-section; one load, three bends ----------
  {
    const x0 = ST.beams, Lw = 10, xa = x0 - Lw / 2 - 2, kp = 0.03, ys = [6, 3.2, 0.6], vis = 0.09, n = 14;
    const rect = (b, h) => [[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, h / 2], [-b / 2, h / 2]].map(([p, q]) => [p * kp, q * kp]);
    const Ish = s => { const { B: Bw, D, tf, tw } = s, h = D / 2, w = Bw / 2, t = tw / 2; return [[-w, -h], [w, -h], [w, -h + tf], [t, -h + tf], [t, h - tf], [w, h - tf], [w, h], [-w, h], [-w, h - tf], [-t, h - tf], [-t, -h + tf], [-w, -h + tf]].map(([p, q]) => [p * kp, q * kp]); };
    const sg = asm('bsupports', root, { title: "समर्थन करता है", sub: `हर धरन के नीचे ${M.BEAM.L} mm की दूरी पर` });
    const lg = asm('bload', root, { title: "वही भार", sub: `हर धरन के बीच में ${M.BEAM.F} N` });
    const beams = M.SECTIONS.map((S, i) => {
      const g = asm(S.k, root, { title: S.n[0].toUpperCase() + S.n.slice(1), sub: `${S.area} mm² अनुप्रस्थ काट; I = ${S.I.toLocaleString('en-US')} mm⁴` });
      const poly = S.k === 'ibeam' ? Ish(S) : rect(S.b, S.h), geo = cut(poly, Lw / n * 1.02, 0.005).rotateY(Math.PI / 2);
      const place = bendable(g, geo, n, Lw, { pal: S.k === 'ibeam' ? 'red' : 'paper', tone: 'mid', name: S.n });
      const hh = (S.h ?? S.D) * kp / 2;
      for (const x of [xa, xa + Lw]) part(sg, cyl(0.3, 0.45, 3).rotateX(Math.PI / 2).rotateZ(Math.PI), { pal: 'ink', tone: 'mid', name: "आधार", pos: [x, ys[i] - hh - 0.3, 0] });
      return { S, place, hh, y: ys[i], a: arrow(lg, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "भार" }) };
    });
    labels.push(...beams.map(b => live(() => V(xa + Lw + 2.6, b.y, 0), () => `δ = ${M.f(b.S.d * M.sweep(M.U(now, 'beams'), 0, 1), 2)} mm`, b.S.k === 'ibeam' ? "vec red" : 'mark')),
      ...beams.map(b => mark(b.S.n, () => V(xa + 1.6, b.y + b.hh + 0.55, 0), 'tick')));
    ups.push(s => {
      const w = M.sweep(M.U(s, 'beams'), 0, 1);
      for (const b of beams) { const d = vis * b.S.d * w; b.place(xa, b.y, d); setArrow(b.a, V(xa + Lw / 2, b.y + b.hh - d + 0.25 + 0.9 * w + 0.2, 0.2), V(0, -0.2 - 0.9 * w, 0)); }
    });
  }

  // ---------- B3.2 choosing: a tripod stool of aluminum tubes and a textile seat; someone sits down hard ----------
  {
    const x0 = ST.choose, St = M.STOOL, hs = 4.5, rs = 1.6, rf = rs + hs * Math.tan(St.ang * Math.PI / 180), k = 1.3 / St.W;
    const ang = i => i * TAU / 3 + Math.PI / 6, top = i => V(x0 + rs * Math.cos(ang(i)), hs, rs * Math.sin(ang(i))), foot = i => V(x0 + rf * Math.cos(ang(i)), 0, rf * Math.sin(ang(i)));
    const lg = asm('legs', root, { title: "तीन पाए", sub: `एल्युमीनियम नली, ${St.D} mm × ${St.t} mm दीवार, ऊर्ध्वाधर से ${St.ang}°: संपीडन में` });
    const legs = [0, 1, 2].map(i => ({ m: stick(lg, foot(i), top(i), 0.1, { pal: 'paper', tone: 'mid', name: "पैर" }), o: stick(lg, foot(i), top(i), 0.105, { pal: 'red', tone: 'hi', name: "पाया (भार वाला)", mat: fader('red', 0) }) }));
    const seat = asm('seat', root, { title: "एक कपड़े की सीट", sub: "टाँगों के ऊपरी सिरों के बीच तनाव में कपड़े का त्रिभुज" });
    const tri = [0, 1, 2].map(i => [rs * 1.05 * Math.cos(ang(i)), rs * 1.05 * Math.sin(ang(i))]);
    part(seat, cut(tri, 0.06, 0.01).rotateX(Math.PI / 2), { pal: 'dark', tone: 'mid', name: "सीट", pos: [x0, hs + 0.05, 0] });
    const pg = asm('sitter', root, { title: "बैठने वाला", sub: `${St.m} kg; ज़ोर से बैठना क्षण भर के लिए बल दोगुना कर देता है` });
    const body = home(part(pg, box(2.2, 2.4, 1.6, 0.4), { pal: 'base', tone: 'mid', name: "बैठने वाला (एक भार)" }));
    const la = arrow(pg, 'blue', { r: 0.08, head: 0.4, headR: 0.2, name: "भार" });
    slab(lg, 10, 0.1, 8, [x0, -0.05, 0], { pal: 'base', tone: 'lo', name: "भूमि" });
    const F = u => St.W * M.sitAt(u);
    labels.push(live(() => V(x0 + 3.4, hs + 3.2, 0), () => `${M.r0(F(M.U(now, 'choose')))} N`, "vec blue"),
      live(() => foot(0).add(V(1.2, 0.6, 0)), () => `प्रति टाँग ${M.r0(F(M.U(now, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'choose'), f = F(u), d = M.seatAt(u);
      body.position.set(x0, hs + 0.1 + 1.2 + 4 * (1 - d), 0); body.visible = d > 0.01; body.scale.setScalar(Math.max(Math.min(d * 3, 1), 0.01));
      setArrow(la, V(x0, hs + 2.6 + 4 * (1 - d) + 0.3 + k * f, 0.9), V(0, -0.3 - k * f, 0), f > 5 ? 1 : 0);
      legs.forEach(l => fade(l.o, 0.9 * Math.min(f / St.Wd, 1)));
    });
  }

  return { labels, update: s => { now = s; for (const f of ups) f(s); } };
}
