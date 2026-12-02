// The figure: six scenes along +x. A crate hung from a ring by two cables, and the ring's free-body diagram; a spring
// taking up a load; a cable over a pulley; the force triangle that solves the ring; the same rig loaded until a cable
// gives; a crate hung from three cables in space.
// Colour code: ink = the weight and the bodies; red = the unknown tensions and spring forces; blue = a hand's
// support, and anything over its limit is shown by the red cable.
import * as THREE from 'three';
import { part, box, lines, liveTube, setArrow, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { force, tipOf, midOf, member, joint, ceiling, crate, angleArc, rod, setRod } from '../statics.js';
import * as M from './model.js';

export const STATIONS = { ring: 0, spring: 14, pulley: 26, solve: 38, maxload: 52, threed: 66 };
export const KN = 0.75;          // ring scenes: arrow metres per kilonewton
const rad = d => d * Math.PI / 180;

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [];
  const label = (cls, html, at) => labels.push({ cls, html, at });
  const f0 = x => Math.abs(x).toFixed(0);
  const W3 = (p, s = 1) => V(...M.W3(p, s));
  const dirA = a => V(Math.cos(rad(a)), Math.sin(rad(a)), 0);

  // a crate hung from a ring by two cables to anchors on a wall and a ceiling: returns the ring's position and the parts
  function rig(g, X, { len1 = 2.3, len2 = 2.0, cs = 0.7 } = {}) {
    const O = V(X, 1.9, 0), A = O.clone().addScaledVector(dirA(180 - M.RING.a1), len1), B = O.clone().addScaledVector(dirA(M.RING.a2), len2);
    part(root, box(0.3, 1.4, 0.6, 0.02), { pal: 'base', tone: 'lo', pos: [A.x - 0.15, A.y, 0], name: "Tường" });
    ceiling(root, [B.x, B.y + 0.05, 0], 1.4);
    const c1 = member(g, O, A, { r: 0.016, pal: 'ink', tone: 'hi', name: "Dây cáp 1" }), c2 = member(g, O, B, { r: 0.016, pal: 'ink', tone: 'hi', name: "Dây cáp 2" });
    part(g, new THREE.TorusGeometry(0.09, 0.025, 10, 28), { tone: 'hi', pos: O.toArray(), name: "Vòng dây" });
    const box0 = crate(g, cs, `Thùng · ${M.RING.m} kg`); box0.position.set(X, O.y - 1.1 - cs / 2, 0);
    member(g, O, V(X, O.y - 1.1, 0), { r: 0.016, pal: 'ink', tone: 'hi', name: "Dây cáp 3" });
    angleArc(root, O, V(-1, 0, 0), dirA(180 - M.RING.a1), 0.55); angleArc(root, O, V(1, 0, 0), dirA(M.RING.a2), 0.55);
    lines(root, [O.x - 0.75, O.y, 0, O.x + 0.75, O.y, 0], COLOR.lo);
    label('tick', `${M.RING.a1}°`, () => O.clone().add(V(-0.75, 0.15, 0))); label('tick', `${M.RING.a2}°`, () => O.clone().add(V(0.72, 0.25, 0)));
    return { O, A, B, c1, c2, box: box0 };
  }

  // ---------- opener: the ring and its free-body diagram ----------
  const g0 = asm('ring', root, { title: "Một thùng trên hai dây cáp", sub: "cái vòng là chất điểm" });
  const R0 = rig(g0, STATIONS.ring);
  const t1a = force(g0, 'red', { name: "Lực căng T₁" }), t2a = force(g0, 'red', { name: "Lực căng T₂" }), wa = force(g0, 'ink', { name: "Trọng lượng W " });
  label("vec red", "<i>T</i><sub>1</sub>", () => tipOf(t1a)); label("vec red", "<i>T</i><sub>2</sub>", () => tipOf(t2a)); label('vec', "<i>W</i>", () => tipOf(wa));
  label('mark', 'A', () => R0.A.clone().add(V(0.1, 0.2, 0))); label('mark', 'B', () => R0.B.clone().add(V(0.2, -0.1, 0)));

  // ---------- 2.1 a spring taking up a load ----------
  const X1 = STATIONS.spring, SC = 2.5, top1 = V(X1, 3.0, 0);   // world metres per metre
  ceiling(root, [X1, 3.05, 0], 1.6);
  const g1 = asm('spring', root, { title: "Một lò xo tuyến tính", sub: "F = ks" });
  const coilN = 160, coilGeo = liveTube(coilN, 0.018, 6), coil = part(g1, coilGeo, { pal: 'ink', tone: 'hi', name: `Lò xo · k = ${M.SPR.k} N/m` }); coil.userData.home = null;
  const coilPts = Array.from({ length: coilN + 1 }, () => V());
  const lamp = part(g1, box(0.5, 0.4, 0.5, 0.05), { tone: 'hi', name: `Vật nặng · ${M.SPR.m} kg` }); lamp.userData.home = null;
  const fs = force(g1, 'red', { name: "Lực lò xo" }), ws = force(g1, 'ink', { name: "Trọng lực" }), hs = force(g1, 'blue', { small: true, name: "Kim" });
  label("vec red", "<i>F</i> = <i>ks</i>", () => midOf(fs, V(0.45, 0, 0))); label('vec', "<i>W</i>", () => tipOf(ws)); label("vec blue", 'hand', () => midOf(hs, V(-0.42, 0, 0)));
  // the unstretched length, as a faint tick
  lines(root, [X1 - 0.5, top1.y - M.SPR.l0 * SC, 0, X1 - 0.2, top1.y - M.SPR.l0 * SC, 0], COLOR.lo);
  label('tick', "<i>l</i><sub>0</sub>", () => V(X1 - 0.65, top1.y - M.SPR.l0 * SC, 0));
  let springS = 0;   // the stretch now, for its label
  const sLine = lines(root, [], COLOR.red); sLine.geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3));
  label('tick', "<i>s</i>", () => V(X1 - 0.65, top1.y - (M.SPR.l0 + springS / 2) * SC, 0));

  // ---------- 2.2 a cable over a pulley ----------
  const X2 = STATIONS.pulley, C2 = V(X2, 2.6, 0), PR = 0.35, NP = 90;
  ceiling(root, [X2, 3.35, 0], 1.4);
  const g2 = asm('pulley', root, { title: "Một dây cáp vắt qua ròng rọc", sub: "lực căng như nhau ở cả hai phía" });
  part(g2, new THREE.CylinderGeometry(PR, PR, 0.16, 40).rotateX(Math.PI / 2), { pal: 'base', tone: 'mid', pos: C2.toArray(), name: "Ròng rọc" });
  joint(g2, C2, { r: 0.05, name: "Trục" });
  member(g2, C2, V(X2, 3.3, 0), { r: 0.05, pal: 'dark', name: "Giá đỡ" });
  const ropeGeo = liveTube(NP, 0.016, 6), rope = part(g2, ropeGeo, { pal: 'ink', tone: 'hi', name: "Dây cáp" }); rope.userData.home = null;
  const ropePts = Array.from({ length: NP + 1 }, () => V());
  const blk2 = crate(g2, 0.55, `Khối · ${M.PUL.m} kg`); blk2.position.set(X2 - PR, 0.75, 0); blk2.userData.home = null;
  const end2 = part(g2, new THREE.SphereGeometry(0.07, 16, 12), { pal: 'ink', tone: 'hi', name: "Đầu tự do" }); end2.userData.home = null;
  const tL = force(g2, 'ink', { name: "Lực căng, phía khối" }), tR = force(g2, 'ink', { name: "Lực căng, phía tự do" }), axle = force(g2, 'red', { name: "Tải lên trục" });
  label('vec', "<i>T</i>", () => tipOf(tL)); label('vec', "<i>T</i>", () => tipOf(tR)); label("vec red", "<i>F</i><sub>trục</sub>", () => tipOf(axle));

  // ---------- 2.3 the force triangle ----------
  const g3 = asm('solve', root, { title: "Giải bài toán cái vòng", sub: "ΣFx = 0 và ΣFy = 0" });
  const R3 = rig(g3, STATIONS.solve - 0.8);
  const Q = V(STATIONS.solve + 2.4, 2.6, 0);
  const tw = force(g3, 'ink', { name: 'W' }), tt1 = force(g3, 'red', { name: "T₁" }), tt2 = force(g3, 'red', { name: "T₂" });
  label('vec', "<i>W</i>", () => midOf(tw, V(-0.3, 0, 0))); label("vec red", "<i>T</i><sub>1</sub>", () => midOf(tt1, V(0.15, -0.2, 0))); label("vec red", "<i>T</i><sub>2</sub>", () => midOf(tt2, V(-0.35, 0.1, 0)));
  const r3t1 = force(g3, 'red', { small: true, name: "T₁" }), r3t2 = force(g3, 'red', { small: true, name: "T₂" }), r3w = force(g3, 'ink', { small: true, name: 'W' });

  // ---------- 2.4 the largest load ----------
  const g4 = asm('maxload', root, { title: "Tải trọng an toàn lớn nhất", sub: `mỗi dây cáp chịu ${M.CAP / 1000} kN` });
  const R4 = rig(g4, STATIONS.maxload);
  const over = rod(g4, { r: 0.03, pal: 'red', name: "Dây cáp 2, quá tải" }); setRod(over, R4.O, R4.B);
  const m1 = force(g4, 'red', { small: true, name: "T₁" }), m2 = force(g4, 'red', { small: true, name: "T₂" }), mw = force(g4, 'ink', { name: 'W' });
  label("vec red", "<i>T</i><sub>1</sub>", () => tipOf(m1)); label("vec red", "<i>T</i><sub>2</sub>", () => tipOf(m2)); label('vec', "<i>W</i>", () => tipOf(mw));
  R4.box.userData.home = null;

  // ---------- 2.5 a crate on three cables in space ----------
  const X5 = STATIONS.threed, O5 = V(X5, 1.4, 0), S5 = 0.8, D = M.D3;
  const g5 = asm('threed', root, { title: "Một thùng trên ba dây cáp", sub: "ΣFx = ΣFy = ΣFz = 0" });
  part(g5, new THREE.TorusGeometry(0.08, 0.022, 10, 28), { tone: 'hi', pos: O5.toArray(), name: "Vòng O" });
  const T5 = {};
  for (const k of ['A', 'B', 'C']) {
    const P = O5.clone().add(W3(D[k], S5));
    member(g5, O5, P, { r: 0.014, pal: 'ink', tone: 'hi', name: `Dây cáp O${k}` });
    part(root, box(0.45, 0.06, 0.45, 0.02), { pal: 'base', tone: 'lo', pos: [P.x, P.y + 0.03, P.z], name: "Điểm neo" });
    label('mark', k, () => P.clone().add(V(0.15, 0.2, 0)));
    T5[k] = force(g5, 'red', { name: `Lực căng T_${k}` });
    label("vec red", `<i>T</i><sub>${k}</sub>`, () => tipOf(T5[k]));
  }
  member(g5, O5, O5.clone().add(V(0, -0.8, 0)), { r: 0.014, pal: 'ink', tone: 'hi', name: "Dây cáp đến thùng" });
  const c5 = crate(g5, 0.6, `Thùng · ${D.m} kg`); c5.position.copy(O5).add(V(0, -1.1, 0));
  const w5 = force(g5, 'ink', { name: "Trọng lực" }); label('vec', "<i>W</i>", () => tipOf(w5));
  { const ax = [], Ob = O5.clone().add(V(0, -2.4, 0)); for (const d of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { const e = W3(d, 0.9); ax.push(Ob.x, Ob.y, Ob.z, Ob.x + e.x, Ob.y + e.y, Ob.z + e.z); } lines(root, ax, COLOR.axis);
    label('tick', 'x', () => Ob.clone().add(W3([1, 0, 0], 1.0))); label('tick', 'y', () => Ob.clone().add(W3([0, 1, 0], 1.0))); label('tick', 'z', () => Ob.clone().add(W3([0, 0, 1], 1.0))); }
  const N5 = 1 / 500;

  // ---------- per frame ----------
  const along = (a, len) => dirA(a).multiplyScalar(len);
  function update(s) {
    // opener: the free-body diagram's arrows grow out of the ring
    { const u = M.ringAt(M.T(s, 'ring')).fbd;
      setArrow(t1a, R0.O, along(180 - M.RING.a1, M.RING.T1 / 1000 * KN * u), u > 0.02 ? 1 : 0);
      setArrow(t2a, R0.O, along(M.RING.a2, M.RING.T2 / 1000 * KN * u), u > 0.02 ? 1 : 0);
      setArrow(wa, R0.O, V(0, -M.RING.W / 1000 * KN * u, 0.05), u > 0.02 ? 1 : 0); }

    // spring: the load is lowered on, the spring stretches until it carries all of it
    { const sp = M.springAt(M.T(s, 'spring')), L = (M.SPR.l0 + sp.s) * SC, bot = top1.clone().add(V(0, -L, 0));
      springS = sp.s;
      for (let i = 0; i <= coilN; i++) { const u = i / coilN, a = u * 12 * 2 * Math.PI, y = top1.y - 0.08 - (L - 0.16) * u;
        coilPts[i].set(X1 + (i < 6 || i > coilN - 6 ? 0 : 0.13 * Math.cos(a)), y, i < 6 || i > coilN - 6 ? 0 : 0.13 * Math.sin(a)); }
      coilPts[0].set(X1, top1.y, 0); coilPts[coilN].set(X1, bot.y, 0);
      coilGeo.update(coilPts);
      lamp.position.set(X1, bot.y - 0.2, 0);
      const c = V(X1 + 0.38, bot.y - 0.2, 0.3), K = 1 / 60;
      setArrow(fs, c, V(0, sp.F * K, 0), sp.F > 1 ? 1 : 0); setArrow(ws, c.clone().add(V(0.12, 0, 0)), V(0, -M.SPR.W * K, 0));
      setArrow(hs, V(X1, bot.y - 0.4 - sp.hand * K, 0), V(0, sp.hand * K, 0), sp.hand > 1 ? 1 : 0);
      const p = sLine.geometry.attributes.position; p.array.set([X1 - 0.5, top1.y - M.SPR.l0 * SC, 0, X1 - 0.5, bot.y, 0]); p.needsUpdate = true; sLine.visible = sp.s > 0.01; }

    // pulley: the free end swings; the axle load is the sum of the two equal tensions
    { const th = M.pulleyAt(M.T(s, 'pulley')), d = V(Math.sin(rad(th)), -Math.cos(rad(th)), 0);
      const PL = C2.clone().add(V(-PR, 0, 0)), PRt = C2.clone().add(V(PR * Math.cos(rad(th)), PR * Math.sin(rad(th)), 0)), endP = PRt.clone().addScaledVector(d, 1.7);
      const nA = 20, nB = 50, nC = NP - nA - nB;
      for (let i = 0; i <= nA; i++) ropePts[i].copy(V(X2 - PR, 1.02, 0).lerp(PL, i / nA));
      for (let i = 1; i <= nB; i++) { const a = Math.PI - (Math.PI - rad(th)) * i / nB; ropePts[nA + i].set(C2.x + PR * Math.cos(a), C2.y + PR * Math.sin(a), 0); }
      for (let i = 1; i <= nC; i++) ropePts[nA + nB + i].copy(PRt.clone().lerp(endP, i / nC));
      ropeGeo.update(ropePts); end2.position.copy(endP);
      const K = 1 / 400, T = M.PUL.W;
      setArrow(tL, PL.clone().add(V(0, -0.15, 0.1)), V(0, -T * K, 0)); setArrow(tR, PRt.clone().addScaledVector(d, 0.15).add(V(0, 0, 0.1)), d.clone().multiplyScalar(T * K));
      setArrow(axle, C2.clone().add(V(0, 0, 0.12)), V(0, -1, 0).add(d).normalize().multiplyScalar(M.axleOf(th) * K)); }

    // the force triangle: W, then T1 from its tip, then T2 back to the start
    { const p = M.solveAt(M.T(s, 'solve')), K = KN / 1000;
      const w = V(0, -M.RING.W * K, 0), a = along(180 - M.RING.a1, M.RING.T1 * K), b = along(M.RING.a2, M.RING.T2 * K);
      setArrow(tw, Q, w.clone().multiplyScalar(Math.max(p.w, 0.001)), p.w > 0.02 ? 1 : 0);
      setArrow(tt1, Q.clone().add(w), a.clone().multiplyScalar(Math.max(p.t1, 0.001)), p.t1 > 0.02 ? 1 : 0);
      setArrow(tt2, Q.clone().add(w).add(a), b.clone().multiplyScalar(Math.max(p.t2, 0.001)), p.t2 > 0.02 ? 1 : 0);
      setArrow(r3t1, R3.O, a.clone().multiplyScalar(0.6)); setArrow(r3t2, R3.O, b.clone().multiplyScalar(0.6)); setArrow(r3w, R3.O, w.clone().multiplyScalar(0.6)); }

    // the largest load: the crate grows; past the limit cable 2 turns red
    { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G, t1 = M.K1 * W, t2 = M.K2 * W, K = KN / 1000;
      const cs = 0.5 * Math.cbrt(m / 100); R4.box.scale.setScalar(cs / 0.7); R4.box.position.set(R4.O.x, R4.O.y - 1.1 - cs / 2, 0);
      over.visible = t2 > M.CAP; R4.c2.visible = !over.visible;
      setArrow(m1, R4.O, along(180 - M.RING.a1, t1 * K)); setArrow(m2, R4.O, along(M.RING.a2, t2 * K)); setArrow(mw, R4.O.clone().add(V(0, 0, 0.05)), V(0, -W * K, 0)); }

    // three cables: the tensions grow as the crate is let down onto the ring
    { const u = M.threedAt(M.T(s, 'threed')).on;
      for (const k of ['A', 'B', 'C']) setArrow(T5[k], O5, W3(D['u' + k], D['T' + k] * N5 * Math.max(u, 0.001)), u > 0.02 ? 1 : 0);
      setArrow(w5, O5.clone().add(V(0.05, 0, 0.05)), V(0, -D.W * N5 * Math.max(u, 0.001), 0), u > 0.02 ? 1 : 0); }
  }

  return { update, labels };
}
