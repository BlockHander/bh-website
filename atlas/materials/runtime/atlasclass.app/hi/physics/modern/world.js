// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Photons are wave packets (a tube that wiggles at its own wavelength); electrons and nucleons are paper balls; plots
// are graph paper from the kit. Colour code: red is the photon, or the energy and the particle a process gives off
// (emitted light, the curve being drawn, the alpha particle, missing mass); blue is the electron (and positron), and a
// photon taken in. Protons are grey, neutrons white.
import * as THREE from 'three';
import { graphBoard, curve, liveCurve, dot, putAt, rod, setRod, region, V } from '../kit.js';
import { part, box, cyl, lines, arrow, setArrow, shadeMat, liveTube } from '../engine/parts.js';
import * as M from './model.js';
import { COLOR } from '../engine/colors.js';

// where each scene sits along x
export const ST = { dual: 0, bohr: 28, spec: 56, bb: 84, photo: 112, comp: 140, nuc: 168, dec: 196, types: 224 };

const TAU = Math.PI * 2;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ball = new THREE.SphereGeometry(1, 18, 12);
// a small sphere placed by hand each frame (never by the explode springs)
const bead = (parent, r, pal, name, tone = 'mid') => { const m = part(parent, ball, { pal, tone, name }); m.scale.setScalar(r); m.userData.home = null; return m; };
// a fade at both ends of a stretch u ∈ [0, 1]
const ends = (u, e = 0.08) => M.smooth(0, e, u) * (1 - M.smooth(1 - e, 1, u));
const sci = x => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(2)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// dashed line between two world points
function dashes(parent, a, b, n = 24, color = COLOR.mid) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(...a.clone().lerp(b, k / n).toArray(), ...a.clone().lerp(b, (k + 0.55) / n).toArray());
  return lines(parent, out, color);
}
// a photon: a short wave train along dir, ending at head. set(head, dir, len, lam, ph) — lam is its drawn wavelength
function packet(parent, pal, name, { n = 90, r = 0.03, amp = 0.2 } = {}) {
  const geo = liveTube(n, r, 8), m = part(parent, geo, { pal, tone: 'hi', name });
  m.userData.home = null;
  const pts = Array.from({ length: n + 1 }, () => V()), side = V();
  m.set = (head, dir, len, lam, ph = 0, a = amp) => {
    side.set(-dir.y, dir.x, 0);
    for (let i = 0; i <= n; i++) {
      const s = i / n, env = Math.sin(Math.PI * s) ** 2, back = (1 - s) * len;
      pts[i].copy(head).addScaledVector(dir, -back).addScaledVector(side, a * env * Math.sin(TAU * back / lam + ph));
    }
    geo.update(pts);
  };
  return m;
}
// a ball of nucleons around c: [[pal, offset], …], placed once
function cluster(parent, list, r, name) {
  return list.map(([pal, o]) => { const m = bead(parent, r, pal, name); m.userData.o = o; return m; });
}
const placeCluster = (beads, c, s = 1) => beads.forEach(m => { m.position.copy(c).addScaledVector(m.userData.o, s); });
// n nucleon offsets packed in a ball (a Fibonacci spiral), alternating proton/neutron
const packed = (n, R) => Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + 0.5) / n, rr = Math.sqrt(1 - y * y), a = i * 2.39996; return V(R * rr * Math.cos(a), R * y, R * rr * Math.sin(a)); });

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const ups = [];          // per-frame updates, each (state) => void
  const tmp = V(), tmp2 = V(), dir = V();
  let cur = 0;             // the clock, for live labels
  ups.push(s => { cur = s.c; });

  // ---------- 15.1 a photon, and electrons through two slits building fringes ----------
  {
    const X = ST.dual, Y = -0.9, gun = V(X - 5.4, Y, 0), SX = X - 2.1, sy = 0.42, PX = X + 0.4, PW = 2.4, PH = 5.6;
    const pg = asm('photon', root, { title: "एक फोटॉन", sub: "प्रकाश की एक गुच्छी जिसकी ऊर्जा E = hf है" });
    const ph = packet(pg, 'red', "फोटॉन, 500 nm");
    const sl = asm('slits', root, { title: "दो झिरियाँ", sub: "हर इलेक्ट्रॉन तरंग के रूप में दोनों से गुज़रता है" });
    part(sl, box(0.5, 0.45, 0.6, 0.05), { pal: 'dark', tone: 'mid', name: "इलेक्ट्रॉन स्रोत", pos: [gun.x - 0.25, Y, 0] });
    for (const [y0, y1] of [[sy + 0.12, 2.6], [-sy + 0.12, sy - 0.12], [-2.6, -sy - 0.12]]) part(sl, box(0.14, y1 - y0, 1.2, 0.02), { pal: 'base', tone: 'mid', name: "दो झिरियों वाला अवरोध", pos: [SX, Y + (y0 + y1) / 2, 0] });
    const sc = asm('screen', root, { title: "परदा, सामने से", sub: "हर इलेक्ट्रॉन का एक बिंदु: फ्रिंजें उभरती हैं" });
    part(sc, box(PW, PH, 0.06, 0.02), { pal: 'board', tone: 'lo', name: "स्क्रीन", pos: [PX + PW / 2, Y, -0.04] });
    // where the electrons land: drawn from the two-slit pattern, once (seeded)
    let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const hits = [];
    while (hits.length < M.DUAL.hits) { const y = (rand() * 2 - 1) * 2.75, x = rand(); if (rand() < M.fringe(y)) hits.push(V(PX + 0.15 + x * (PW - 0.3), Y + y, 0.04)); }
    const dots = hits.map(p => { const m = bead(sc, 0.055, 'blue', "इलेक्ट्रॉनों का आगमन", 'mid'); m.position.copy(p); return m; });
    const prof = Array.from({ length: 121 }, (_, i) => { const y = -2.75 + 5.5 * i / 120; return V(PX + PW + 0.25 + 1.3 * M.fringe(y), Y + y, 0); });
    part(sc, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(prof), 240, 0.018, 6), { pal: 'dark', tone: 'lo', name: "तरंग द्वारा अनुमानित पैटर्न" });
    const POOL = 14, flying = Array.from({ length: POOL }, () => bead(sl, 0.09, 'blue', "इलेक्ट्रॉन", 'hi'));
    const hitT = i => M.DUAL.t0 + (M.DUAL.t1 - M.DUAL.t0) * Math.sqrt((i + 1) / M.DUAL.hits);
    const FLY = 0.7;
    labels.push(mark('photon', () => V(X - 4.6, 3.75, 0)), live(() => V(X + 3.6, 3.75, 0), () => `<i>E</i> = <i>hf</i> = ${M.PH_E.toFixed(2)} eV`),
      mark('electrons', () => V(gun.x - 0.2, Y - 0.6, 0.4)), mark("दो झिरियाँ", () => V(SX, Y - 2.95, 0.5)),
      mark("परदा, सामने से", () => V(PX + PW / 2, Y - PH / 2 - 0.35, 0.3)), mark("तरंग पैटर्न", () => V(PX + PW + 1.0, Y + 3.2, 0)),
      live(() => V(PX + PW / 2, Y + PH / 2 + 0.35, 0.3), () => `${M.dualN(cur)} electrons`));
    ups.push(s => {
      const t = M.dualU(s.c), R = M.DUAL.run;
      // the photon crosses the top of the figure four times a run
      const u = M.frac(4 * t / R), d = dir.set(1, 0, 0);
      ph.set(tmp.set(X - 6.0 + 12.4 * u, 3.1, 0), d, 2.6, 0.42, 0);
      ph.visible = u > 0.02 && u < 0.98;
      const fade = 1 - M.smooth(R - 0.9, R - 0.15, t);
      dots.forEach((m, i) => { m.visible = t >= hitT(i) && fade > 0.01; m.scale.setScalar(0.055 * Math.max(fade, 1e-3)); });
      flying.forEach(m => { m.visible = false; });
      const n = M.dualN(s.c);
      for (let i = Math.max(0, n - POOL); i < Math.min(M.DUAL.hits, n + POOL); i++) {
        const w = (t - (hitT(i) - FLY)) / FLY;
        if (w < 0 || w >= 1) continue;
        const m = flying[i % POOL], slit = tmp.set(SX, Y + (i % 2 ? sy : -sy), 0), hp = hits[i];
        m.visible = true;
        if (w < 0.55) m.position.lerpVectors(gun, slit, w / 0.55);
        else m.position.lerpVectors(slit, tmp2.set(PX + 0.05, hp.y, 0.05), (w - 0.55) / 0.45);
      }
    });
  }

  // ---------- 15.2 the Bohr atom: orbits that fit 1, 2 and 3 wavelengths ----------
  {
    const X = ST.bohr, N0 = V(X - 0.8, 0, 0), RAD = n => 0.55 * n * n;
    const ng = asm('nucleus', root, { title: "नाभिक", sub: "एक प्रोटॉन, आवेश +e" });
    part(ng, ball, { pal: 'dark', tone: 'mid', name: "प्रोटॉन", pos: N0.toArray() }).scale.setScalar(0.2);
    const og = asm('orbit', root, { title: "अनुमत कक्षाएँ", sub: "2πr = nλ: एक अप्रगामी तरंग जो बंद होती है" });
    [1, 2, 3].forEach(n => part(root, new THREE.TorusGeometry(RAD(n), 0.01, 6, 160), { pal: 'dark', tone: 'faint', name: `कक्षा n = ${n}`, pos: N0.toArray() }));
    const WN = 300, wgeo = liveTube(WN, 0.03, 8), wave = part(og, wgeo, { pal: 'red', tone: 'hi', name: "इलेक्ट्रॉन की अप्रगामी तरंग" });
    wave.userData.home = null;
    const wpts = Array.from({ length: WN + 1 }, () => V());
    const eg = asm('electron', root, { title: "इलेक्ट्रॉन", sub: "कूलॉम बल उसे वृत्त में घुमाता है" });
    const el = bead(eg, 0.15, 'blue', "इलेक्ट्रॉन", 'hi');
    const va = arrow(eg, 'blue', { r: 0.035, head: 0.2, headR: 0.1, name: "वेग" }), fa = arrow(eg, 'ink', { r: 0.035, head: 0.2, headR: 0.1, name: "कूलॉम बल" });
    labels.push(...[1, 2, 3].map(n => mark(`<i>n</i> = ${n}: ${fx(M.lev(n))} eV`, () => N0.clone().add(n === 1 ? V(-1.75, -0.85, 0) : V(RAD(n) * 0.72 + 0.9, -RAD(n) * 0.69 - 0.2, 0)))),
      live(() => V(N0.x - 4.3, -4.7, 0), () => { const n = M.bohrN(cur); return `2π<i>r</i> = ${n}λ`; }),
      live(() => el.position.clone().add(V(0.35, 0.35, 0)), () => "<i>v</i>", 'vec blue'));
    ups.push(s => {
      const t = M.phase(s.c, M.BOHR.run), third = M.BOHR.run / 3, n = M.bohrN(s.c), u = (t % third) / third;
      // the electron eases out from the last orbit at the start of each third
      const prevR = RAD(n === 1 ? 3 : n - 1), R = prevR + (RAD(n) - prevR) * M.smooth(0, 0.06, u), A = (0.12 + 0.06 * n) * ends(u, 0.07) * M.bohrW(s.c);
      for (let i = 0; i <= WN; i++) { const a = TAU * i / WN, rr = R + A * Math.cos(n * a); wpts[i].set(N0.x + rr * Math.cos(a), N0.y + rr * Math.sin(a), 0.02); }
      wgeo.update(wpts);
      const a = M.bohrA(s.c), c = Math.cos(a), sn = Math.sin(a);
      el.position.set(N0.x + R * c, N0.y + R * sn, 0.05);
      setArrow(va, el.position, tmp.set(-sn, c, 0).multiplyScalar(0.9 / n));
      setArrow(fa, el.position, tmp.set(-c, -sn, 0).multiplyScalar(Math.min(0.5, R - 0.22) / n));
    });
  }

  // ---------- 15.3 hydrogen's levels: absorb a 486 nm photon, drop back in two steps ----------
  {
    const X = ST.spec, lx = X - 2.9, yE = e => 3.3 + 0.65 * e, ex = lx - 0.8, S = M.SPEC;
    const lg = asm('levels', root, { title: "हाइड्रोजन के ऊर्जा स्तर", sub: "पैमाने पर, eV में: शून्य मुक्त इलेक्ट्रॉन है" });
    M.LEVELS.forEach((e, i) => part(lg, box(3.8, 0.07, 1.2, 0.02), { pal: 'base', tone: 'mid', name: `स्तर n = ${i + 1}`, pos: [lx, yE(e), 0] }));
    dashes(root, V(lx - 1.9, yE(0), 0), V(lx + 1.9, yE(0), 0), 16);
    const ag = asm('atomE', root, { title: "इलेक्ट्रॉन", sub: "एक समय में एक स्तर पर" });
    const el = bead(ag, 0.13, 'blue', "इलेक्ट्रॉन", 'hi');
    const bg = asm('absorbed', root, { title: "अवशोषित फोटॉन", sub: `${M.lamOf(M.dE(2, 4)).toFixed(0)} nm: ठीक 2 → 4 का अंतराल` });
    const pin = packet(bg, 'blue', "अवशोषित फोटॉन"), upA = arrow(bg, 'blue', { r: 0.04, head: 0.2, headR: 0.11, name: "ऊपर छलाँग" });
    const rg = asm('emitted', root, { title: "उत्सर्जित फोटॉन", sub: "4 → 3 (अवरक्त) और 3 → 2 (लाल)" });
    const p43 = packet(rg, 'red', "फोटॉन, 4 → 3"), p32 = packet(rg, 'red', "फोटॉन, 3 → 2");
    const dn43 = arrow(rg, 'red', { r: 0.04, head: 0.16, headR: 0.1, name: "नीचे 4 → 3" }), dn32 = arrow(rg, 'red', { r: 0.04, head: 0.2, headR: 0.11, name: "नीचे 3 → 2" });
    // the visible spectrum: emission lines (red) and the same lines missing in absorption (blue)
    const sg = asm('strip', root, { title: "हाइड्रोजन की दृश्य रेखाएँ", sub: "उत्सर्जन और अवशोषण समान तरंगदैर्ध्यों पर" });
    const strips = [[-0.4, 'red', "उत्सर्जन रेखा"], [-2.4, 'blue', "अवशोषण रेखा"]].map(([y, pal, name]) => {
      const B = graphBoard(sg, { at: [X + 1.3 - 400 * 0.0125, y, 0], x: [400, 700], y: [0, 1], unit: [0.0125, 1.0], grid: [50, 0], ticks: [100, 1] });
      [3, 4, 5].forEach(n => setRod(rod(sg, { r: 0.035, pal, name: `${name}, ${M.lamOf(M.dE(n, 2)).toFixed(0)} nm` }), B.P(M.lamOf(M.dE(n, 2)), 0.06, 0.04), B.P(M.lamOf(M.dE(n, 2)), 0.94, 0.04)));
      return B;
    });
    const lam = e => M.lamOf(e) / 1250;           // drawn wavelength, to scale between photons
    labels.push(...M.LEVELS.slice(0, 4).map((e, i) => mark(`<i>n</i> = ${i + 1}`, () => V(lx - 2.4, yE(e), 0))),
      ...M.LEVELS.slice(0, 4).map((e, i) => ({ cls: 'tick', html: `${fx(e)} eV`, at: () => V(lx + 3.0, yE(e), 0) })),
      mark("0 (मुक्त)", () => V(lx + 3.0, yE(0) + 0.12, 0), 'tick'),
      mark('emission', () => strips[0].P(550, 1.3), 'board'), mark('absorption', () => strips[1].P(550, 1.3), 'board'),
      ...[3, 4, 5].map(n => ({ cls: 'tick', html: `${M.lamOf(M.dE(n, 2)).toFixed(0)}`, at: () => strips[1].P(M.lamOf(M.dE(n, 2)), -0.3) })),
      mark("λ (nm)", () => strips[1].P(550, -0.75), 'axis'),
      live(() => V(ex - 2.4, yE(M.lev(2)) - 0.45, 0), () => { const t = M.specU(cur); return t < S.abs[1] ? `${M.lamOf(M.dE(2, 4)).toFixed(0)} nm अंदर` : ''; }),
      live(() => V(X + 3.0, yE(M.lev(4)) + 0.8, 0), () => { const t = M.specU(cur); return t > S.d32[0] + 0.5 && t < S.d32[1] + 2.4 ? `${M.lamOf(M.dE(3, 2)).toFixed(0)} nm बाहर` : t > S.d43[0] + 0.5 && t < S.d43[1] + 2.4 ? `${M.lamOf(M.dE(4, 3)).toFixed(0)} nm बाहर` : ''; }));
    const dx = V(1, 0, 0);
    ups.push(s => {
      const t = M.specU(s.c), lvl = M.specLevel(s.c), y = yE(M.levE(lvl));
      el.position.set(ex, y, 0.12);
      // the absorbed photon arrives from the left, its front reaching the electron as it jumps
      const ua = (t - S.abs[0]) / (S.abs[1] - 0.5 - S.abs[0]);
      pin.visible = ua > 0 && ua < 1; if (pin.visible) pin.set(tmp.set(ex - 5.0 + 4.9 * ua, yE(M.lev(2)), 0.1), dx, 2.0, lam(M.dE(2, 4)), 0);
      const fly = (u0, p, e, from) => { const w = (t - u0) / 2.4; p.visible = w > 0 && w < 1; if (p.visible) p.set(tmp.set(ex + 0.3 + 9.0 * w, from, 0.1), dx, Math.min(2.6, 9.0 * w + 0.01), lam(e), 0); };
      fly(S.d43[0] + 0.25, p43, M.dE(4, 3), (yE(M.lev(4)) + yE(M.lev(3))) / 2);
      fly(S.d32[0] + 0.25, p32, M.dE(3, 2), (yE(M.lev(3)) + yE(M.lev(2))) / 2);
      // each jump leaves its arrow a while
      const show = (a, t0, from, to, hold = 2.2) => { const w = t - t0; setArrow(a, tmp.set(ex + 0.55, yE(M.lev(from)), 0.1), tmp2.set(0, (yE(M.lev(to)) - yE(M.lev(from))) * M.smooth(0, 0.5, w), 0), w > 0 && w < hold ? 1 : 0); };
      show(upA, S.abs[1] - 0.5, 2, 4, 3.0); show(dn43, S.d43[0], 4, 3); show(dn32, S.d32[0], 3, 2);
    });
  }

  // ---------- 15.4 the blackbody spectrum, its temperature sweeping between 4000 K and 6000 K ----------
  {
    const X = ST.bb, B = graphBoard(root, { at: [X - 5.3, -2.6, 0], x: [0, 2000], y: [0, 1.2], unit: [0.0052, 4.0], grid: [100, 0.1], ticks: [500, 0.5] });
    const vb = asm('band', root, { title: "दृश्य पट्टी", sub: "400 से 700 nm" });
    region(B, vb, { pal: 'dark', opacity: 0.1, name: "दृश्य प्रकाश" }).set(() => 0, () => 1.2, 400, 700);
    const pg = asm('planck', root, { title: "कृष्णिका स्पेक्ट्रम", sub: "हर तरंगदैर्ध्य पर शक्ति, केवल T से तय" });
    for (const T of [M.BB.lo, M.BB.hi]) curve(B, pg, l => M.bbI(l, T), 20, 2000, { r: 0.014, pal: 'dark', tone: 'lo', name: `${T} K` });
    const lc = liveCurve(B, pg, { n: 220, r: 0.035, pal: 'red', name: "अभी का स्पेक्ट्रम" });
    const ar = asm('area', root, { title: "कुल शक्ति", sub: "वक्र के नीचे का क्षेत्रफल: प्रति m² σT⁴" });
    const rg = region(B, ar, { pal: 'red', opacity: 0.14, name: "प्रति m² कुल शक्ति" });
    const kg = asm('peak', root, { title: "शिखर", sub: "λmax = b/T" });
    const pk = dot(kg, { r: 0.1, pal: 'red', name: "शिखर" }), pl = rod(kg, { r: 0.012, pal: 'red', name: "λmax" });
    labels.push(...B.tickLabels({ xName: "λ (nm)", yName: 'intensity', skipY: [0.5, 1] }),
      mark('visible', () => B.P(550, 1.27), 'tick'),
      mark(`${M.BB.hi} K`, () => B.P(M.wien(M.BB.hi) * 1e9 + 210, 1.02)), mark(`${M.BB.lo} K`, () => B.P(1150, 0.2)),
      live(() => B.P(1500, 1.0), () => `<i>T</i> = ${M.bbT(cur).toFixed(0)} K`),
      live(() => B.P(M.wien(M.bbT(cur)) * 1e9, 0).add(V(0, -0.55, 0)), () => `λ<sub>max</sub> ${(M.wien(M.bbT(cur)) * 1e9).toFixed(0)} nm`));
    ups.push(s => {
      const T = M.bbT(s.c), fn = l => M.bbI(l, T), lm = M.wien(T) * 1e9;
      lc.set(fn, 20, 2000); rg.set(() => 0, fn, 20, 2000);
      putAt(B, pk, lm, fn(lm), 0.08); setRod(pl, B.P(lm, 0, 0.05), B.P(lm, fn(lm), 0.05));
    });
  }

  // ---------- 15.5 the photoelectric effect: frequency sweeps across the threshold ----------
  {
    const X = ST.photo, PX = X - 3.9, PY = -2.2, F = 1e14, Pd = M.PE;
    const mg = asm('metal', root, { title: "धातु", sub: `कार्य फलन φ = ${Pd.phi.toFixed(2)} eV` });
    part(mg, box(3.2, 0.35, 1.6, 0.03), { pal: 'dark', tone: 'mid', name: "धातु की सतह", pos: [PX, PY - 0.175, 0] });
    const lg = asm('light', root, { title: "प्रकाश", sub: "फोटॉन, हर एक की ऊर्जा hf" });
    const eg = asm('pelec', root, { title: "प्रकाश-इलेक्ट्रॉन", sub: "प्रति फोटॉन एक, K अधिकतम hf − φ तक" });
    const NP = 32, EVERY = Pd.run / NP, TRAVEL = 1.2, OUT = 1.6, POOL = 6;
    let seed = 11; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const hitX = Array.from({ length: NP }, () => PX + (rand() - 0.5) * 2.4);
    const photons = Array.from({ length: POOL }, () => packet(lg, 'red', "फोटॉन", { n: 70, amp: 0.16 }));
    const elecs = Array.from({ length: POOL }, () => bead(eg, 0.1, 'blue', "फोटोइलेक्ट्रॉन", 'hi'));
    const din = V(1, -1, 0).normalize(), dout = V(0.45, 1, 0).normalize(), KTOP = M.kmax(Pd.fHi);
    const B = graphBoard(root, { at: [X + 0.6, 0.2, 0], x: [0, 10], y: [-2.5, 2], unit: [0.44, 0.85], grid: [1, 0.5], ticks: [2, 1] });
    const kg = asm('kgraph', root, { title: "K_max बनाम f", sub: "ढाल h, देहली f₀, अंतःखंड −φ" });
    const f0 = M.PE_F0 / F;
    dashes(root, B.P(0, -Pd.phi, 0.03), B.P(f0, 0, 0.03), 14, COLOR.axis);
    curve(B, kg, x => M.kmax(x * F), f0, 10, { r: 0.04, pal: 'red', name: "K_max = hf − φ" });
    setRod(rod(kg, { r: 0.03, pal: 'blue', tone: 'mid', name: "f₀ से नीचे कोई इलेक्ट्रॉन नहीं" }), B.P(0, 0, 0.04), B.P(f0, 0, 0.04));
    const kd = dot(kg, { r: 0.11, pal: 'red', name: "अभी" });
    labels.push(...B.tickLabels({ xName: "<i>f</i> (10<sup>14</sup> Hz)", yName: "<i>K</i><sub>max</sub> (eV)", skipY: [2] }),
      mark("<i>f</i><sub>0</sub>", () => B.P(f0, 0).add(V(0.0, 0.35, 0))), mark('−φ', () => B.P(0, -Pd.phi).add(V(0.4, -0.05, 0))),
      mark("ढाल <i>h</i>", () => B.P(8.2, M.kmax(8.2 * F)).add(V(-0.95, 0.3, 0))),
      mark('metal', () => V(PX, PY - 0.75, 0.8)),
      live(() => V(PX, 3.3, 0), () => { const f = M.peF(cur); return `<i>f</i> = ${(f / F).toFixed(1)} × 10<sup>14</sup> Hz`; }),
      live(() => V(PX, 2.7, 0), () => { const k = M.kmax(M.peF(cur)); return k > 0 ? `<i>K</i><sub>max</sub> = ${k.toFixed(2)} eV` : "कोई इलेक्ट्रॉन नहीं"; }));
    ups.push(s => {
      const t = M.phase(s.c, Pd.run), f = M.peF(s.c), k = M.kmax(f);
      putAt(B, kd, f / F, Math.max(k, 0), 0.08);
      photons.forEach(m => { m.visible = false; }); elecs.forEach(m => { m.visible = false; });
      const i0 = Math.floor(t / EVERY);
      for (let j = i0 - 5; j <= i0; j++) {
        const i = ((j % NP) + NP) % NP, ti = M.phase(t - j * EVERY, Pd.run), hp = tmp2.set(hitX[i], PY, 0.1);
        if (ti < TRAVEL) {                                              // the photon, coming down onto the plate
          const fi = M.peF(s.c - ti), m = photons[i % POOL], w = ti / TRAVEL;
          m.visible = true; m.set(tmp.copy(hp).addScaledVector(din, -3.2 * (1 - w)), din, 1.6 * Math.min(1, w * 3 + 0.05), 0.45 * 6e14 / fi, 0);
        } else if (ti < TRAVEL + OUT) {                                 // its electron, if the photon had enough energy
          const kk = M.kmax(M.peF(s.c - ti + TRAVEL));
          if (kk <= 0) continue;
          const m = elecs[i % POOL], w = (ti - TRAVEL) / OUT;
          m.visible = true; m.position.copy(hp).addScaledVector(dout, 0.15 + 3.4 * Math.sqrt(kk / KTOP) * w);
        }
      }
    });
  }

  // ---------- 15.6 Compton scattering at 90°, and the momentum triangle ----------
  {
    const X = ST.comp, E0 = V(X - 3.0, -0.2, 0), C0 = M.CO, L0 = 0.42, L2 = L0 * M.CO_LAM2 / C0.lam;
    const phi = -M.CO_PHI * Math.PI / 180, de = V(Math.cos(phi), Math.sin(phi), 0);
    const xg = asm('xray', root, { title: "X-किरण फोटॉन", sub: `${C0.lam.toFixed(4)} nm, ${M.CO_E0.toFixed(0)} keV` });
    const pin = packet(xg, 'red', "आता हुआ फोटॉन");
    const sg = asm('scattered', root, { title: "प्रकीर्णित फोटॉन", sub: "अधिक तरंगदैर्ध्य, कम ऊर्जा" });
    const pout = packet(sg, 'red', "प्रकीर्णित फोटॉन");
    const rg = asm('recoil', root, { title: "पीछे हटता इलेक्ट्रॉन", sub: "वह फोटॉन द्वारा खोई ऊर्जा और संवेग ले लेता है" });
    const el = bead(rg, 0.15, 'blue', "इलेक्ट्रॉन", 'hi');
    dashes(root, E0.clone().add(V(0.3, 0, 0)), E0.clone().add(V(3.0, 0, 0)), 12);
    dashes(root, E0.clone().add(V(0, 0.3, 0)), E0.clone().add(V(0, 4.4, 0)), 14, COLOR.lo); dashes(root, E0.clone().addScaledVector(de, 0.3), E0.clone().addScaledVector(de, 2.8), 10, COLOR.lo);
    // the momentum diagram: before (red, along x) = after photon (red, up) + electron (blue), tip to tail
    const pd = asm('pdiag', root, { title: "संवेग, पहले और बाद में", sub: "p = p′ + pₑ, सदिश रूप में" });
    const O = V(X + 1.2, -1.2, 0), K0 = 3.4, K2 = K0 * M.CO_P2 / M.CO_P0;
    const a0 = arrow(pd, 'red', { r: 0.045, head: 0.26, headR: 0.13, name: "p, आता हुआ फोटॉन" });
    const a2 = arrow(pd, 'red', { r: 0.035, head: 0.24, headR: 0.12, name: "p′, प्रकीर्णित फोटॉन" }), ae = arrow(pd, 'blue', { r: 0.04, head: 0.26, headR: 0.13, name: "pₑ, इलेक्ट्रॉन" });
    const tc = mark('', () => null);
    labels.push(mark("<i>p</i> = <i>h</i>/λ", () => O.clone().add(V(K0 / 2, -0.35, 0)), 'vec red'),
      { ...tc, at: () => M.coU(cur) > C0.hit + 0.6 ? O.clone().add(V(-0.5, K2 / 2, 0)) : null, html: "<i>p</i>′", cls: 'vec red' },
      { cls: 'vec blue', html: "<i>p</i><sub>e</sub>", at: () => M.coU(cur) > C0.hit + 0.6 ? O.clone().add(V(K0 / 2 + 0.45, K2 / 2 + 0.2, 0)) : null },
      { cls: 'mark', html: `θ = ${C0.th}°`, at: () => M.coU(cur) > C0.hit + 0.3 ? E0.clone().add(V(0.55, 0.65, 0)) : null },
      { cls: 'mark', html: `${M.CO_PHI.toFixed(1)}°`, at: () => M.coU(cur) > C0.hit + 0.8 ? E0.clone().add(V(1.5, -0.45, 0)) : null },
      mark("विरामावस्था में इलेक्ट्रॉन", () => M.coU(cur) < C0.hit ? E0.clone().add(V(0, -0.5, 0.2)) : null),
      { cls: 'mark', html: '', at: () => V(E0.x - 2.6, 0.6, 0), text: () => M.coU(cur) < C0.hit + 0.2 ? `λ = ${C0.lam.toFixed(4)} nm` : '' },
      { cls: 'mark', html: '', at: () => E0.clone().add(V(-1.5, 3.4, 0)), text: () => M.coU(cur) > C0.hit + 1.2 ? `λ′ = ${M.CO_LAM2.toFixed(5)} nm` : '' });
    const ux = V(1, 0, 0), uy = V(0, 1, 0);
    ups.push(s => {
      const t = M.coU(s.c), hit = C0.hit, w = M.smooth(hit, hit + 0.8, t), fade = 1 - M.smooth(C0.run - 1.2, C0.run - 0.2, t);
      const wi = (t - 0.3) / (hit - 0.3);
      pin.visible = wi > 0 && wi < 1; if (pin.visible) pin.set(tmp.set(E0.x - 5 + 4.85 * wi, E0.y, 0.05), ux, 2.4, L0, 0);
      const wo = Math.min((t - hit) / 3.6, 1);
      pout.visible = wo > 0 && fade > 0.05; if (pout.visible) pout.set(tmp.set(E0.x, E0.y + 0.2 + 4.0 * wo, 0.05), uy, Math.min(2.4, 4.0 * wo + 0.01), L2, 0, 0.2 * fade);
      el.position.copy(E0).addScaledVector(de, 2.4 * M.clamp01((t - hit) / 3.6)); el.position.z = 0.1;
      el.scale.setScalar(0.15 * Math.max(t < hit ? M.smooth(0, 0.5, t) : fade, 1e-3));
      setArrow(a0, O, tmp.set(K0, 0, 0), fade);
      setArrow(a2, O, tmp.set(0, K2 * w, 0), w * fade);
      setArrow(ae, tmp2.set(O.x, O.y + K2, 0), tmp.set(K0, -K2, 0).multiplyScalar(w), w * fade);
    });
  }

  // ---------- 15.7 fission of uranium-235 and fusion of deuterium and tritium, and the missing mass ----------
  {
    const X = ST.nuc, FX = X - 3.6, FY = 0.8, UX = X + 2.9, UY = 1.2, R = M.NUC.run, hit = 3.6;
    const fg = asm('fission', root, { title: "विखंडन", sub: "n + यूरेनियम-235 → बेरियम-141 + क्रिप्टॉन-92 + 3 n" });
    const nr = A => 0.17 * Math.cbrt(A);
    const U = bead(fg, nr(236), 'paper', 'Uranium-235'), Ba = bead(fg, nr(141), 'paper', 'Barium-141'), Kr = bead(fg, nr(92), 'paper', 'Krypton-92');
    const nIn = bead(fg, 0.14, 'paper', "न्यूट्रॉन", 'hi'), nOut = [0, 1, 2].map(() => bead(fg, 0.14, 'paper', "न्यूट्रॉन", 'hi'));
    const flash = (g, name) => { const m = part(g, ball, { tone: 'faint', name, mat: shadeMat('red', { opacity: 0.3 }) }); m.userData.noEdge = true; m.userData.home = null; return m; };
    const fl1 = flash(fg, "मुक्त ऊर्जा");
    const ug = asm('fusion', root, { title: "संलयन", sub: "ड्यूटेरियम + ट्रिशियम → हीलियम-4 + n" });
    const D = cluster(ug, [['dark', V(-0.17, 0, 0)], ['paper', V(0.17, 0, 0)]], 0.19, "ड्यूटेरियम");
    const T = cluster(ug, [['dark', V(0, 0.18, 0)], ['paper', V(-0.17, -0.1, 0)], ['paper', V(0.17, -0.1, 0.05)]], 0.19, "ट्रिशियम");
    const He = cluster(ug, [['dark', V(-0.17, 0.12, 0)], ['dark', V(0.17, -0.12, 0)], ['paper', V(0.17, 0.12, 0.05)], ['paper', V(-0.17, -0.12, 0.05)]], 0.19, 'Helium-4');
    const nf = bead(ug, 0.19, 'paper', "न्यूट्रॉन", 'hi'), fl2 = flash(ug, "मुक्त ऊर्जा");
    const mb = asm('massbar', root, { title: "लुप्त द्रव्यमान", sub: "Δm × 931 MeV/u = मुक्त हुई ऊर्जा" });
    const BY = -3.8, KM = 80, w = 0.8, bx = [UX - 0.8, UX + 0.8];
    part(mb, box(w, (M.FU_IN - 5) * KM, 0.5, 0.02), { pal: 'base', tone: 'mid', name: "पहले का द्रव्यमान", pos: [bx[0], BY + (M.FU_IN - 5) * KM / 2, 0] });
    part(mb, box(w, (M.FU_OUT - 5) * KM, 0.5, 0.02), { pal: 'base', tone: 'mid', name: "बाद का द्रव्यमान", pos: [bx[1], BY + (M.FU_OUT - 5) * KM / 2, 0] });
    const miss = part(mb, box(w, M.FU_DM * KM, 0.5, 0.02), { pal: 'red', tone: 'hi', name: "ऊर्जा में बदला द्रव्यमान", mat: shadeMat('red', { opacity: 0.85 }), pos: [bx[1], BY + (M.FU_OUT - 5) * KM + M.FU_DM * KM / 2, 0] });
    miss.userData.home = null;
    lines(root, [bx[0] - 0.8, BY, 0.01, bx[1] + 0.8, BY, 0.01], COLOR.axis);
    dashes(root, V(bx[0] + w / 2, BY + (M.FU_IN - 5) * KM, 0.01), V(bx[1] + w / 2 + 0.3, BY + (M.FU_IN - 5) * KM, 0.01), 10);
    labels.push(mark('fission', () => V(FX, 4.0, 0), 'board'), mark('fusion', () => V(UX, 4.0, 0), 'board'),
      mark('before', () => V(bx[0], BY - 0.35, 0.4), 'tick'), mark('after', () => V(bx[1], BY - 0.35, 0.4), 'tick'), mark("5.000 u", () => V(bx[0] - 1.2, BY, 0), 'tick'),
      mark(`${M.FU_IN.toFixed(3)} u`, () => V(bx[0] - 1.2, BY + (M.FU_IN - 5) * KM, 0), 'tick'),
      { cls: 'mark', html: `Δ<i>m</i> = ${M.FU_DM.toFixed(4)} u`, at: () => M.nucU(cur) > hit ? V(UX, BY + (M.FU_IN - 5) * KM + 0.5, 0) : null },
      { cls: 'mark', html: `${M.FI_E.toFixed(0)} MeV`, at: () => { const t = M.nucU(cur); return t > hit && t < R - 1 ? V(FX + 1.2, FY + 1.6, 0.4) : null; } },
      { cls: 'mark', html: `${M.FU_E.toFixed(1)} MeV`, at: () => { const t = M.nucU(cur); return t > hit && t < R - 1 ? V(UX, UY + 1.1, 0.4) : null; } },
      { cls: 'mark', html: "<sup>235</sup>U", at: () => M.nucU(cur) < hit ? V(FX, FY - 1.35, 0.5) : null },
      { cls: 'mark', html: "Ba", at: () => M.nucU(cur) > hit + 0.5 ? Ba.position.clone().add(V(0, 0.95, 0)) : null },
      { cls: 'mark', html: "Kr", at: () => M.nucU(cur) > hit + 0.5 ? Kr.position.clone().add(V(0, -0.85, 0)) : null },
      { cls: 'mark', html: "<sup>2</sup>H", at: () => M.nucU(cur) < hit - 0.4 ? D[0].position.clone().add(V(0.15, 0.5, 0)) : null },
      { cls: 'mark', html: "<sup>3</sup>H", at: () => M.nucU(cur) < hit - 0.4 ? T[0].position.clone().add(V(0, 0.45, 0)) : null },
      { cls: 'mark', html: "<sup>4</sup>He", at: () => M.nucU(cur) > hit + 0.4 ? He[0].position.clone().add(V(0.1, 0.55, 0)) : null },
      { cls: 'mark', html: 'n', at: () => M.nucU(cur) > hit + 0.4 ? nf.position.clone().add(V(0.0, 0.4, 0)) : null });
    const fdir = [V(-0.55, 0.83, 0), V(0.55, -0.83, 0)], ndir = [V(1, 0.15, 0), V(-0.9, -0.5, 0), V(0.2, 1, 0)].map(v => v.normalize());
    const heD = V(-0.94, 0.34, 0), nD = V(0.94, -0.34, 0);
    ups.push(s => {
      const t = M.nucU(s.c), a = M.smooth(0, 0.6, t), after = M.clamp01((t - hit) / 3.4), out = 1 - M.smooth(R - 1.6, R - 0.3, t);
      const go = M.ease(after) * 0.6 + after * 0.4;          // flying apart, quickly at first
      // fission: the neutron comes in, the nucleus wobbles and splits
      nIn.visible = t < hit; nIn.position.set(FX - 2.6 + (2.6 - nr(236) - 0.1) * M.clamp01(t / (hit - 0.6)), FY, 0.1); nIn.scale.setScalar(0.14 * Math.max(a, 1e-3));
      const wob = M.smooth(hit - 0.6, hit, t) * Math.sin(TAU * 4 * t);
      U.visible = t < hit; U.position.set(FX, FY, 0); U.scale.set(nr(236) * (1 + 0.15 * wob), nr(236) * (1 - 0.1 * wob), nr(236)).multiplyScalar(Math.max(a, 1e-3));
      for (const [m, d, k, A] of [[Ba, fdir[0], 1.2, 141], [Kr, fdir[1], 1.2 * 141 / 92, 92]]) { m.visible = t >= hit; m.position.set(FX, FY, 0).addScaledVector(d, nr(A) * 0.6 + k * go); m.scale.setScalar(nr(A) * Math.max(out, 1e-3)); }
      nOut.forEach((m, i) => { m.visible = t >= hit; m.position.set(FX, FY, 0.2).addScaledVector(ndir[i], 0.3 + 2.4 * go); m.scale.setScalar(0.14 * Math.max(out, 1e-3)); });
      const fw = M.clamp01((t - hit) / 1.2);
      for (const [f, c] of [[fl1, V(FX, FY, 0)], [fl2, V(UX, UY, 0)]]) { f.visible = fw > 0 && fw < 1; f.position.copy(c); f.scale.setScalar(0.4 + 1.6 * fw); f.material.uniforms.uOpacity.value = 0.35 * (1 - fw); }
      // fusion: deuterium and tritium close in, then helium and a neutron leave with equal and opposite momenta
      const app = M.ease(M.clamp01(t / hit)), sz = Math.max(a, 1e-3);
      placeCluster(D, tmp.set(UX - 2.2 + (2.2 - 0.3) * app, UY, 0), sz); placeCluster(T, tmp.set(UX + 2.2 - (2.2 - 0.3) * app, UY, 0), sz);
      [...D, ...T].forEach(m => { m.visible = t < hit; m.scale.setScalar(0.19 * sz); });
      placeCluster(He, tmp.set(UX, UY, 0).addScaledVector(heD, 0.75 * go), out); He.forEach(m => { m.visible = t >= hit; m.scale.setScalar(0.19 * Math.max(out, 1e-3)); });
      nf.visible = t >= hit; nf.position.set(UX, UY, 0.1).addScaledVector(nD, 0.4 + 2.2 * go); nf.scale.setScalar(0.19 * Math.max(out, 1e-3));
      // the missing mass shows once the energy is out
      const mv = M.smooth(hit, hit + 0.8, t) * out; miss.visible = mv > 0.01; miss.material.uniforms.uOpacity.value = 0.85 * mv;
    });
  }

  // ---------- 15.7 decay: a hundred nuclei, each at its own random moment; the count follows N₀e^(−λt) ----------
  {
    const X = ST.dec, GX = X - 5.6, GY = -1.6, S = 0.4, Dd = M.DEC;
    const sg = asm('sample', root, { title: `${Dd.N0} नाभिक`, sub: "हर एक किसी यादृच्छिक क्षण में क्षय होता है" });
    const sites = Array.from({ length: Dd.N0 }, (_, i) => {
      const p = [GX + (i % 10) * S, GY + Math.floor(i / 10) * S, 0];
      const a = part(sg, ball, { pal: 'red', tone: 'mid', name: "अक्षयित नाभिक", pos: p }), b = part(sg, ball, { pal: 'base', tone: 'lo', name: "क्षयित", pos: p });
      a.scale.setScalar(0.15); b.scale.setScalar(0.1); a.userData.home = b.userData.home = null;
      return [a, b];
    });
    const B = graphBoard(root, { at: [X - 0.6, -2.4, 0], x: [0, 24], y: [0, 100], unit: [0.24, 0.05], grid: [2, 10], ticks: [6, 25] });
    const ng = asm('ncurve', root, { title: "बचे हुए नाभिकों की संख्या", sub: "N = N₀e^(−λt), हर अर्ध-आयु पर आधी" });
    curve(B, ng, M.decN, 0, Dd.span, { r: 0.014, pal: 'dark', tone: 'lo', name: "N₀e^(−λt)" });
    const lc = liveCurve(B, ng, { n: 160, r: 0.035, pal: 'red', name: "N₀e^(−λt)" }), cc = liveCurve(B, ng, { n: 240, r: 0.02, pal: 'blue', tone: 'mid', name: "गिने गए" });
    const cd = dot(ng, { r: 0.1, pal: 'blue', name: "अभी गिने गए" });
    for (let k = 1; k <= 3; k++) { const x = k * Dd.half, y = Dd.N0 / 2 ** k; dashes(root, B.P(x, 0, 0.01), B.P(x, y, 0.01), 6 + k); dashes(root, B.P(0, y, 0.01), B.P(x, y, 0.01), 6 + 2 * k); }
    labels.push(...B.tickLabels({ xName: "<i>t</i> (घंटे)", yName: "<i>N</i>", skipY: [100] }),
      ...[1, 2, 3].map(k => mark(k === 1 ? "<i>t</i><sub>½</sub>" : `${k}<i>t</i><sub>½</sub>`, () => B.P(k * Dd.half, Dd.N0 / 2 ** k).add(V(0.35, 0.3, 0)))),
      live(() => V(GX + 1.8, GY + 4.4, 0), () => { const tt = M.decT(cur); return `<i>t</i> = ${tt.toFixed(1)} h: ${M.decCount(tt)} बचे`; }));
    ups.push(s => {
      const tt = M.decT(s.c);
      sites.forEach(([a, b], i) => { const left = M.DEC_TIMES[i] > tt; a.visible = left; b.visible = !left; });
      lc.set(M.decN, 0, Math.max(tt, 0.05)); cc.set(x => M.decCount(x), 0, Math.max(tt, 0.05)); putAt(B, cd, tt, M.decCount(tt), 0.08);
    });
  }

  // ---------- 15.8 alpha, beta-minus, beta-plus and gamma, one after another ----------
  {
    const X = ST.types, Ty = M.TYPES, xs = { alpha: [X - 3.3, 1.9], betam: [X + 3.0, 1.9], betap: [X - 3.3, -3.1], gamma: [X + 3.0, -3.1] };
    const T = { alpha: ["ऐल्फ़ा क्षय", "यूरेनियम-238 → थोरियम-234 + हीलियम-4"], betam: ["बीटा-ऋण क्षय", "एक न्यूट्रॉन प्रोटॉन बनता है: e⁻ बाहर"], betap: ["बीटा-धन क्षय", "एक प्रोटॉन न्यूट्रॉन बनता है: e⁺ बाहर"], gamma: ["गामा क्षय", "उत्तेजित नाभिक एक फोटॉन उत्सर्जित करता है"] };
    const NB = 18, offs = packed(NB, 0.62), up = V(0.55, 0.83, 0).normalize(), down = V(0.8, -0.6, 0).normalize();
    const not = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
    const plain = s => s.replace('*', '<sup>*</sup>');
    for (const k of Object.keys(xs)) {
      const [x, Y] = xs[k], g = asm(k, root, { title: T[k][0], sub: T[k][1] }), at = Ty.at[k], d = M.DECAYS[k];
      // the nucleus: protons grey, neutrons white; one swappable bead for beta decay
      const nb = offs.map((o, i) => { const m = bead(g, 0.25, i % 2 ? 'paper' : 'dark', i % 2 ? "न्यूट्रॉन" : "प्रोटॉन"); m.userData.o = o; return m; });
      const swap = bead(g, 0.25, k === 'betam' ? 'dark' : 'paper', k === 'betam' ? "प्रोटॉन (पहले न्यूट्रॉन था)" : "न्यूट्रॉन (पहले प्रोटॉन था)"); swap.userData.o = offs[k === 'betam' ? 1 : 0];
      let part1, part2 = null, gam = null;
      if (k === 'alpha') part1 = cluster(g, [['red', V(-0.14, 0.1, 0)], ['red', V(0.14, -0.1, 0)], ['red', V(0.14, 0.12, 0.05)], ['red', V(-0.14, -0.12, 0.05)]], 0.16, "ऐल्फ़ा कण");
      else if (k === 'gamma') gam = packet(g, 'red', "गामा-किरण फोटॉन");
      else { part1 = [bead(g, 0.13, 'blue', k === 'betam' ? "इलेक्ट्रॉन" : "पॉज़िट्रॉन", 'hi')]; part1[0].userData.o = V(); part2 = bead(g, 0.07, 'dark', k === 'betam' ? "प्रति-न्यूट्रिनो" : "न्यूट्रिनो", 'lo'); }
      const gone = k === 'alpha' ? [0, 1, 2, 3] : [];           // the nucleons that leave as the alpha
      const N0 = V(x, Y, 0), sym = [d.from, d.to].map(([s, A, Z]) => not(A, Z, plain(s)));
      const pname = { alpha: 'α', betam: "e<sup>−</sup>", betap: "e<sup>+</sup>", gamma: 'γ' }[k];
      labels.push(mark(T[k][0].replace(' decay', ''), () => V(x - 0.3, Y + 1.5, 0), 'board'),
        { cls: 'mark', html: '', at: () => V(x, Y - 1.3, 0.5), text: () => (M.typesU(cur) < at ? sym[0] : sym[1]) },
        { cls: 'mark', html: pname, at: () => { const w = (M.typesU(cur) - at) / Ty.fly; return w > 0.1 && w < 1 ? N0.clone().addScaledVector(up, 0.9 + 2.0 * w).add(V(0.35, 0.3, 0)) : null; } },
        ...(part2 ? [{ cls: 'mark', html: k === 'betam' ? 'ν̄' : 'ν', at: () => { const w = (M.typesU(cur) - at) / Ty.fly; return w > 0.1 && w < 1 ? N0.clone().addScaledVector(down, 0.9 + 2.6 * w).add(V(0.25, -0.3, 0)) : null; } }] : []));
      ups.push(s => {
        const t = M.typesU(s.c), w = (t - at) / Ty.fly, done = t >= at, show = w > 0 && w < 1, sc = 1 - M.smooth(0.75, 1, w);
        const jig = k === 'gamma' && !done ? 0.035 * Math.sin(TAU * 8 * t / Ty.run) : 0;      // the excited nucleus shivers
        nb.forEach((m, i) => { m.position.copy(N0).add(m.userData.o).x += jig * (i % 3 - 1); m.visible = !(done && gone.includes(i)) && !(done && (k === 'betam' ? i === 1 : k === 'betap' ? i === 0 : false)); });
        swap.position.copy(N0).add(swap.userData.o); swap.visible = done && (k === 'betam' || k === 'betap');
        if (part1) { placeCluster(part1, tmp.copy(N0).addScaledVector(up, (k === 'alpha' ? 0.5 : 0.7) + 2.0 * M.clamp01(w)), 1); part1.forEach(m => { m.visible = show; m.scale.setScalar((k === 'alpha' ? 0.16 : 0.13) * Math.max(sc, 1e-3)); }); }
        if (part2) { part2.visible = show; part2.position.copy(N0).addScaledVector(down, 0.8 + 2.6 * M.clamp01(w)); part2.scale.setScalar(0.07 * Math.max(sc, 1e-3)); }
        if (gam) { gam.visible = show; if (show) gam.set(tmp.copy(N0).addScaledVector(up, 0.7 + 3.0 * w), up, Math.min(1.6, 3.0 * w + 0.05), 0.22, 0, 0.16 * sc); }
      });
    }
    labels.push(mark("प्रोटॉन धूसर, न्यूट्रॉन सफ़ेद", () => V(X, -5.4, 0), 'tick'));
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
