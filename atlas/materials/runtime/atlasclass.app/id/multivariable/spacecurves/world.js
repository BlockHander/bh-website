// The figure: one frame of 3D axes per idea, spread along x, the camera flying between them.
// Colour code: red is the derivative (the tangent vector, the chords, T), blue a second quantity (the secant, the
// osculating circle, N, the velocity); ink is the curve itself and the binormal.
//   helix    r(t) = ⟨2 cos t, 2 sin t, t/4⟩ traced, with its shadow on the floor (opener, 2.1)
//   tangent  secant vectors (r(t + h) − r(t))/h closing in on r′(t) (2.2)
//   arc      chords inscribed in one turn, closing in on its length (2.3)
//   curv     the osculating circle riding the helix (2.4)
//   frame    T, N and B riding the helix (2.5)
//   motion   a projectile in space, its velocity and its constant acceleration (2.6)
import * as THREE from 'three';
import { frame, spaceCurve, liveCurve3, vec3, setVec3, ball, putAt3, rod3, setRod3, V } from '../space.js';
import { lines } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import * as M from './model.js';

export const AT = { helix: [0, 0, 0], tangent: [16, 0, 0], arc: [32, 0, 0], curv: [48, 0, 0], frame: [64, 0, 0], motion: [80, 0, 0] };
export const VS = 0.25, AS = 0.1;    // 2.6: drawn length per m/s, per m/s²

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const fr = (key, o) => frame(root, { at: AT[key], ...o });
  const helixBox = { x: [-2.5, 2.5], y: [-2.5, 2.5], z: [0, 3.6] };

  // ---------- helix: tracing, and its shadow ----------
  const SH = fr('helix', helixBox);
  const gH = asm('hCurve', root, { title: "Heliks", sub: "r(t) = ⟨2 cos t, 2 sin t, t/4⟩, dua putaran" });
  spaceCurve(SH, gH, M.R, 0, M.T1, { pal: 'dark', tone: 'lo', r: 0.02, n: 400 });
  const hTrace = liveCurve3(SH, gH, { pal: 'ink', r: 0.045, n: 300, name: "Sudah ditelusuri" });
  const gHS = asm('hShadow', root, { title: "Bayangan", sub: "x dan y saja: lingkaran x² + y² = 4" });
  spaceCurve(SH, gHS, t => [M.A * Math.cos(t), M.A * Math.sin(t), 0], 0, 2 * Math.PI, { pal: 'blue', tone: 'mid', r: 0.025, n: 120, closed: true });
  const hShadow = ball(gHS, { pal: 'blue', r: 0.08, name: "Titik bayangan" }), hDrop = rod3(gHS, { pal: 'dark', tone: 'lo', r: 0.012, name: "Garis jatuh" });
  const gHP = asm('hPoint', root, { title: "Titik yang bergerak", sub: "tempat r(t) sekarang" });
  const hPt = ball(gHP, { pal: 'red', r: 0.12, name: 'r(t)' }), hPos = vec3(gHP, 'ink', { r: 0.025, head: 0.22, headR: 0.08, name: "Posisi r(t)" });
  labels.push(...SH.tickLabels({ every: 1 }));

  // ---------- tangent: secants closing in on r′ ----------
  const ST = fr('tangent', helixBox);
  const gTC = asm('tCurve', root, { title: "Heliks", sub: `titik contoh t = π/3: (1, √3, π/12)` });
  spaceCurve(ST, gTC, M.R, 0, M.T1, { pal: 'ink', tone: 'mid', r: 0.025, n: 400 });
  putAt3(ST, ball(gTC, { r: 0.1, name: 'r(π/3)' }), M.R(M.TS));
  const gTS = asm('tSecant', root, { title: "Vektor sekan", sub: "(r(t + h) − r(t))/h" });
  const tSec = vec3(gTS, 'blue', { name: "Vektor sekan" }), tChord = rod3(gTS, { pal: 'blue', tone: 'mid', r: 0.015, name: "Tali busur" }), tFar = ball(gTS, { pal: 'blue', r: 0.08, name: 'r(t + h)' });
  const gTD = asm('tDeriv', root, { title: "Turunan r′(t)", sub: "⟨−2 sin t, 2 cos t, 1/4⟩: menyinggung kurva" });
  const tDer = vec3(gTD, 'red', { name: "r′(t)" }); setVec3(ST, tDer, M.R(M.TS), M.R1(M.TS));
  { const r = rod3(gTD, { pal: 'red', tone: 'mid', r: 0.012, name: "Garis singgung" }); setRod3(ST, r, M.add(M.R(M.TS), M.mul(-1.2, M.R1(M.TS))), M.add(M.R(M.TS), M.mul(1.6, M.R1(M.TS)))); }
  const tv = { h: M.HS[0] };
  labels.push(...ST.tickLabels({ every: 1 }),
    { cls: 'vec red', html: "<b>r</b>′(<i>t</i>)", at: () => ST.P(...M.add(M.R(M.TS), M.mul(1.15, M.R1(M.TS)))).add(V(0, 0.3, 0)) },
    { cls: 'mark', html: '', at: () => ST.P(...M.R(M.TS + tv.h)).add(V(0.35, 0.25, 0)), text: () => `<i>h</i> = ${tv.h}` });

  // ---------- arc: chords over one turn ----------
  const SA = fr('arc', { x: [-2.5, 2.5], y: [-2.5, 2.5], z: [0, 2.2] });
  const gAC = asm('aCurve', root, { title: "Satu putaran", sub: `0 ≤ t ≤ 2π: panjang 2π√65/4 ≈ ${M.TURN.toFixed(3)}` });
  spaceCurve(SA, gAC, M.R, 0, 2 * Math.PI, { pal: 'ink', r: 0.03, n: 240 });
  const gAK = asm('aChords', root, { title: "Tali busur", sub: "ruas lurus di antara t yang berjarak sama" });
  const NMAX = Math.max(...M.CHORD_NS);
  const aRods = Array.from({ length: NMAX }, () => rod3(gAK, { pal: 'red', r: 0.03, name: "Tali busur" }));
  const aDots = Array.from({ length: NMAX + 1 }, () => ball(gAK, { pal: 'red', r: 0.06, name: "Titik puncak" }));
  labels.push(...SA.tickLabels({ every: 1 }));

  // ---------- curv: the osculating circle ----------
  const SK = fr('curv', helixBox);
  const gKC = asm('kCurve', root, { title: "Heliks", sub: `kelengkungan 32/65 ≈ ${M.KAPPA.toFixed(3)} di mana-mana` });
  spaceCurve(SK, gKC, M.R, 0, M.T1, { pal: 'ink', tone: 'mid', r: 0.025, n: 400 });
  const gKO = asm('kCircle', root, { title: "Lingkaran oskulasi", sub: `jari-jari 1/κ = 65/32 ≈ ${M.RHO.toFixed(3)}` });
  const kCirc = liveCurve3(SK, gKO, { pal: 'blue', r: 0.025, n: 120, name: "Lingkaran oskulasi" });
  const kCen = ball(gKO, { pal: 'blue', r: 0.06, name: "Pusat kelengkungan" }), kRad = rod3(gKO, { pal: 'blue', tone: 'mid', r: 0.012, name: "Jari-jari" });
  const gKP = asm('kPoint', root, { title: "Titik", sub: "lingkaran memeluk kurva di sini" });
  const kPt = ball(gKP, { pal: 'red', r: 0.11, name: 'r(t)' });
  labels.push(...SK.tickLabels({ every: 1 }));

  // ---------- frame: T, N, B ----------
  const SF = fr('frame', helixBox);
  const gFC = asm('fCurve', root, { title: "Heliks", sub: "kerangka bergerak bersamanya" });
  spaceCurve(SF, gFC, M.R, 0, M.T1, { pal: 'dark', tone: 'mid', r: 0.025, n: 400 });
  const fPt = ball(gFC, { r: 0.1, name: 'r(t)' });
  const gFT = asm('fT', root, { title: "T, vektor singgung satuan", sub: "r′/|r′|: ke arah mana kurva berjalan" });
  const fT = vec3(gFT, 'red', { name: 'T' });
  const gFN = asm('fN', root, { title: "N, normal utama", sub: "T′/|T′|: ke arah mana ia berbelok" });
  const fN = vec3(gFN, 'blue', { name: 'N' });
  const gFB = asm('fB', root, { title: "B, binormal", sub: "T × N: tegak lurus terhadap keduanya" });
  const fB = vec3(gFB, 'ink', { name: 'B' });
  const fv = { t: 0 };
  const tipF = (fn, k = 1.25) => () => SF.P(...M.add(M.R(fv.t), M.mul(k, fn(fv.t))));
  labels.push(...SF.tickLabels({ every: 1 }),
    { cls: 'vec red', html: "<b>T</b>", at: tipF(M.Tv) }, { cls: 'vec blue', html: "<b>N</b>", at: tipF(M.Nv) }, { cls: 'vec', html: "<b>B</b>", at: tipF(M.Bv) });

  // ---------- motion: a projectile ----------
  const SM = fr('motion', { x: [0, 5.5], y: [0, 4], z: [0, 3.6] });
  const gMP = asm('mPath', root, { title: "Lintasan", sub: "r(t) = ⟨3t, 2t, 8t − 4.9t²⟩" });
  spaceCurve(SM, gMP, M.P, 0, M.TLAND, { pal: 'ink', tone: 'mid', r: 0.025, n: 120 });
  { const e = [...SM.P(0, 0, 0).toArray(), ...SM.P(...M.P(M.TLAND)).toArray()]; lines(gMP, e, COLOR.lo); }
  const gMB = asm('mBall', root, { title: "Bola", sub: `mendarat setelah 16/9.8 ≈ ${M.TLAND.toFixed(3)} s` });
  const mBall = ball(gMB, { pal: 'paper', r: 0.14, name: "Bola" }), mShadow = ball(gMB, { pal: 'dark', r: 0.06, name: "Bayangan" });
  const gMV = asm('mVel', root, { title: "Kecepatan", sub: "v = ⟨3, 2, 8 − 9.8t⟩, menyinggung lintasan" });
  const mVel = vec3(gMV, 'blue', { name: 'v' });
  const gMA = asm('mAcc', root, { title: "Percepatan", sub: "a = ⟨0, 0, −9.8⟩, sama pada setiap saat" });
  const mAcc = vec3(gMA, 'red', { name: 'a' });
  const mv = { t: 0 };
  labels.push(...SM.tickLabels({ every: 1 }),
    { cls: 'vec blue', html: "<b>v</b>", at: () => SM.P(...M.add(M.P(mv.t), M.mul(VS * 1.1, M.PV(mv.t)))).add(V(0.15, 0.2, 0)) },
    { cls: 'vec red', html: "<b>a</b>", at: () => SM.P(...M.add(M.P(mv.t), M.mul(AS * 0.6, M.PA))).add(V(0.3, 0, 0)) });

  return {
    labels,
    update(s) {
      // helix
      { const t = s.helix, p = M.R(t), q = [p[0], p[1], 0];
        hTrace.set(M.R, 0, t); putAt3(SH, hPt, p); putAt3(SH, hShadow, q); setRod3(SH, hDrop, q, p); setVec3(SH, hPos, [0, 0, 0], p); }
      // tangent
      { const h = tv.h = s.tangent, p = M.R(M.TS), far = M.R(M.TS + h);
        setVec3(ST, tSec, p, M.secant(M.TS, h)); setRod3(ST, tChord, p, far); putAt3(ST, tFar, far); }
      // arc
      { const n = s.arc;
        aRods.forEach((m, i) => { if (i < n) setRod3(SA, m, M.R(2 * Math.PI * i / n), M.R(2 * Math.PI * (i + 1) / n)); else m.visible = false; });
        aDots.forEach((d, i) => { d.visible = i <= n; if (d.visible) putAt3(SA, d, M.R(2 * Math.PI * i / n)); }); }
      // curv: the circle through r(t) in the plane of T and N, centered at r + ρN
      { const t = s.curv, p = M.R(t), T = M.Tv(t), N = M.Nv(t), c = M.add(p, M.mul(M.RHO, N));
        kCirc.set(a => M.add(c, M.add(M.mul(-M.RHO * Math.cos(a), N), M.mul(M.RHO * Math.sin(a), T))), 0, 2 * Math.PI);
        putAt3(SK, kPt, p); putAt3(SK, kCen, c); setRod3(SK, kRad, p, c); }
      // frame
      { const t = fv.t = s.frame, p = M.R(t);
        putAt3(SF, fPt, p); setVec3(SF, fT, p, M.Tv(t)); setVec3(SF, fN, p, M.Nv(t)); setVec3(SF, fB, p, M.Bv(t)); }
      // motion
      { const t = mv.t = s.motion, p = M.P(t);
        putAt3(SM, mBall, p); putAt3(SM, mShadow, [p[0], p[1], 0]);
        setVec3(SM, mVel, p, M.PV(t), VS); setVec3(SM, mAcc, p, M.PA, AS); }
    },
  };
}
