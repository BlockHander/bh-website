// The figure: one scene per page, spread along +x. Color code: blue is water and its velocity; red is the page's
// quantity (the system, a force on a solid, the energy grade line); ink is solids (plates, vanes, carts, bolts).
//   rtt     a system of water (red) leaving a fixed control volume      tank     a tank filling faster than it drains
//   plate   a jet on a flat plate, the force on it                     vane     a jet turned by a curved vane
//   moving  a vane on a cart running away from the jet                 nozzle   the force on a nozzle at a pipe's end
//   pump    a pump lifting water between reservoirs, the EGL           turbine  a turbine below a dam, the EGL
import * as THREE from 'three';
import { part, box, cyl, setArrow, xAxis } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { water, level, tank, outline, force, dots, ground, stick, setStick, pathPipe, inPipe, rng, V } from '../fluid.js';
import * as M from './model.js';

export const SPOT = { rtt: 0, tank: 12, plate: 24, vane: 36, moving: 48, nozzle: 60, pump: 72, turbine: 84 };
const fmt = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const zAxis = g => g.rotateX(Math.PI / 2);
// particles carried through a pipe table P by a volume coordinate (as in Chapter 4)
function stream(parent, P, n, seed, { pal = 'blue', r = 0.022, z = 0 } = {}) {
  const rnd = rng(seed), pts = Array.from({ length: n }, () => [rnd() * P.vol, Math.sqrt(rnd()) * 0.85, rnd() * 2 * Math.PI]), d = dots(parent, n, pal, r);
  return vol => { d.begin(); for (const [v0, rf, th] of pts) { const v = ((v0 + vol) % P.vol + P.vol) % P.vol; d.put(...inPipe(P, P.sOfVol(v), rf, th, z)); } d.end(); };
}
// a straight run of line segments as thin sticks, A → B (a grade line that slopes)
function seg(parent, A, B, pal = 'red', name = "Đường năng lượng ") { const m = stick(parent, { r: 0.012, pal, name }); m.userData.noEdge = true; setStick(m, V(...A), V(...B)); return m; }
// a nozzle on the left: a short ink barrel ending at x, pointing +x
function nozzleAt(parent, x, y, name = "Vòi phun ") {
  part(parent, xAxis(new THREE.CylinderGeometry(0.06, 0.1, 0.35, 24)), { tone: 'hi', pal: 'paper', pos: [x - 0.175, y, 0], name });
  part(parent, xAxis(cyl(0.1, 0.5, 24)), { tone: 'hi', pal: 'paper', pos: [x - 0.6, y, 0], name: "Ống cấp " });
}
// a jet's cross-section: offsets that stay with each particle
const spread = (rnd, r) => { const a = 2 * Math.PI * rnd(), q = Math.sqrt(rnd()) * r; return [q * Math.cos(a), q * Math.sin(a)]; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], updates = [];
  const mark = (html, at, cls = 'mark', text) => labels.push({ cls, html, at, text });
  ground(root, -4, 92, 2);

  // ---------- opener: a system and a control volume ----------
  {
    const X = SPOT.rtt, Y = 0.9, R = 0.35, P = M.makePipe({ x0: X - 2.6, x1: X + 2.6, y: () => Y, r: () => R });
    const gc = asm('cv', root, { title: "Thể tích kiểm soát ", sub: "một cái hộp cố định mà nước chảy qua " });
    pathPipe(gc, P);
    const [a, b] = M.RTT.cv; outline(gc, new THREE.BoxGeometry(b - a, 2 * R + 0.3, 2 * R + 0.3), [X + (a + b) / 2, Y, 0], COLOR.ink);
    const gs = asm('system', root, { title: "Hệ", sub: "cùng khối nước đó, được theo dõi đi đến đâu cũng theo " });
    const rnd = rng(3), pts = Array.from({ length: 420 }, () => [-2.6 + 5.2 * rnd(), ...spread(rnd, R * 0.9)]);
    const sys = pts.filter(p => p[0] > a && p[0] < b), rest = pts.filter(p => !(p[0] > a && p[0] < b));
    const ds = dots(gs, sys.length, 'red', 0.026, "Hệ"), dr = dots(gc, rest.length, 'blue', 0.022);
    mark("thể tích kiểm soát (cố định) ", () => V(X, Y + R + 0.35, 0), 'tick');
    mark("hệ ", () => V(X - 1.5, Y - R - 0.35, 0), "vec red");
    updates.push(s => {
      const sh = M.rttShift(M.phase('rtt', s)), wrap = x => ((x + 2.6 + sh) % 5.2 + 5.2) % 5.2 - 2.6;
      ds.begin(); for (const [x, y, z] of sys) ds.put(X + x + sh, Y + y, z); ds.end();
      dr.begin(); for (const [x, y, z] of rest) { const xx = wrap(x); if (!(xx > a + sh && xx < b + sh)) dr.put(X + xx, Y + y, z); } dr.end();
    });
  }

  // ---------- 5.1 a tank filling ----------
  {
    const X = SPOT.tank, T = M.TANK, w = 1.0, d = T.A / w, H = 1.6;
    const gt = asm('tankc', root, { title: "Bể nước", sub: `${T.A} m² đáy: mực nước dâng (Q_in − Q_out)/A ` });
    tank(gt, w, H, d, [X, 0]); const lv = level(gt, w, d, X, 0, 0, { opacity: 0.2 });
    const gf = asm('flows', root, { title: "Vào và ra ", sub: `${T.Qin * 1000} L/s vào ở trên, ${T.Qout * 1000} L/s ra ở dưới ` });
    part(gf, xAxis(cyl(0.05, 0.8, 20)), { tone: 'hi', pal: 'paper', pos: [X - 0.75, H + 0.25, 0], name: "Ống vào " });
    part(gf, xAxis(cyl(0.04, 0.8, 20)), { tone: 'hi', pal: 'paper', pos: [X + w / 2 + 0.4, 0.12, 0], name: "Ống ra " });
    const rnd = rng(5), fin = Array.from({ length: 70 }, () => [rnd(), ...spread(rnd, 0.035)]), fout = Array.from({ length: 50 }, () => [rnd(), ...spread(rnd, 0.03)]);
    const din = dots(gf, 70, 'blue', 0.02, "Nước vào "), dout = dots(gf, 50, 'blue', 0.02, "Nước ra ");
    let h = T.h0, t = 0;
    mark(`<i>Q</i><sub>in</sub> = ${T.Qin * 1000} L/s `, () => V(X - 0.8, H + 0.5, 0), "vec blue");
    mark(`<i>Q</i><sub>out</sub> = ${T.Qout * 1000} L/s `, () => V(X + 1.0, 0.4, 0), "vec blue");
    mark('', () => V(X - w / 2 - 0.45, h, 0), "vec red", () => `<i>h</i> = ${fmt(h, 2)} m`);
    updates.push(s => {
      const u = M.phase('tank', s); h = M.tankH(u); t = M.tankT(u); lv.set(h);
      const c = s.c * 0.6;
      din.begin(); for (const [o, dx, dz] of fin) { const k = M.frac(o + c), x = X - 0.35 + 0.25 * Math.min(k * 4, 1) + dx, y = H + 0.25 - (H + 0.25 - h) * Math.max(0, (k - 0.25) / 0.75) ** 2; din.put(x, y, dz); } din.end();
      dout.begin(); for (const [o, dy, dz] of fout) dout.put(X + w / 2 + 0.8 * M.frac(o + c * 1.2), 0.12 + dy, dz); dout.end();
    });
  }

  // ---------- 5.2 a jet on a flat plate ----------
  {
    const X = SPOT.plate, Y = 1.0, xn = X - 1.2, xp = X + 0.6;
    const gj = asm('jetp', root, { title: "Tia nước ", sub: `đường kính ${M.JET.D * 100} cm, tốc độ ${M.JET.V} m/s ` });
    nozzleAt(gj, xn, Y);
    const gp = asm('plate', root, { title: "Chiếc đĩa", sub: "nó nhận toàn bộ động lượng của tia nước theo phương x " });
    part(gp, box(0.06, 1.6, 1.0, 0.01), { tone: 'hi', pal: 'paper', pos: [xp + 0.03, Y, 0], name: "Bản" });
    part(gp, box(0.1, Y - 0.2, 0.1, 0.005), { tone: 'mid', pal: 'paper', pos: [xp + 0.2, (Y - 0.2) / 2, 0], name: "Giá đỡ" });
    const F = force(gp, 'red', "Lực lên tấm ", 1.2);
    const rnd = rng(9), jp = Array.from({ length: 240 }, () => [rnd(), rnd() * 2 * Math.PI, Math.sqrt(rnd()) * 0.06]), dj = dots(gj, 240, 'blue', 0.022, "Tia nước ");
    let Vn = M.JET.V;
    mark('', () => V(xn + 0.6, Y + 0.3, 0), "vec blue", () => `<i>V</i> = ${fmt(Vn, 1)} m/s `);
    mark('', () => V(xp + 0.9, Y + 0.25, 0), "vec red", () => `<i>F</i> = ρ<i>QV</i> = ${fmt(M.plateF(Vn), 0)} N `);
    updates.push(s => {
      const u = M.phase('plate', s); Vn = M.plateV(u);
      setArrow(F, V(xp + 0.08, Y, 0), V(M.plateF(Vn) / 900, 0, 0));
      const c = s.c * 0.06 * Vn, L = xp - xn;
      dj.begin(); for (const [o, a, q] of jp) {
        const k = M.frac(o + c / 2.4) * 2.4;     // path length from the nozzle: L to the plate, then out along it
        if (k < L) dj.put(xn + k, Y + q * Math.cos(a), q * Math.sin(a));
        else { const r = 0.06 + (k - L); if (r < 0.75) dj.put(xp - 0.03, Y + r * Math.cos(a), r * Math.sin(a) * 0.65); }
      } dj.end();
    });
  }

  // ---------- 5.3 a turning vane ----------
  {
    const X = SPOT.vane, Y = 0.7, xn = X - 1.3, xv = X, R = M.VANE_R, n = 36;
    const gj = asm('vjet', root, { title: "Tia nước ", sub: `${M.JET.D * 100} cm, ${M.JET.V} m/s: ṁ = ${fmt(M.jetMdot(), 1)} kg/s ` });
    nozzleAt(gj, xn, Y);
    const gv = asm('vane', root, { title: "Cánh quạt", sub: "nó làm tia nước quay đi góc θ mà không làm chậm lại " });
    const arc = p => [xv + R * Math.sin(p), Y + R - R * Math.cos(p)];
    const segs = Array.from({ length: n }, (_, i) => { const m = stick(gv, { r: 0.05, pal: 'paper', name: "Cánh dẫn " }); const a = Math.PI * i / n, b = Math.PI * (i + 1) / n, [x0, y0] = arc(a), [x1, y1] = arc(b);
      setStick(m, V(x0, y0, 0), V(x1, y1, 0)); m.userData.mid = (a + b) / 2;
      m.position.x += Math.sin((a + b) / 2) * 0.07; m.position.y -= Math.cos((a + b) / 2) * 0.07; return m; });
    part(gv, box(0.08, Y - 0.15, 0.08, 0.005), { tone: 'mid', pal: 'paper', pos: [xv + 0.1, (Y - 0.15) / 2, 0], name: "Giá đỡ" });
    const Fx = force(gv, 'red', "F_x lên cánh dẫn ", 0.9), Fy = force(gv, 'red', "F_y lên cánh dẫn ", 0.9);
    const rnd = rng(17), jp = Array.from({ length: 220 }, () => [rnd(), (rnd() - 0.5) * 0.08, (rnd() - 0.5) * 0.08]), dj = dots(gj, 220, 'blue', 0.022, "Tia nước ");
    let th = 90;
    mark('', () => V(xv + 0.35, Y - 0.55, 0), "vec red", () => `<i>F<sub>x</sub></i> = ${fmt(M.vaneFx(th), 0)} N `);
    mark('', () => V(xv - 0.55, Y + R - 0.2, 0), "vec red", () => `<i>F<sub>y</sub></i> = ${fmt(M.vaneFy(th), 0)} N `);
    mark('', () => V(xv + R + 0.4, Y + 2 * R + 0.25, 0), 'vec', () => `θ = ${fmt(th, 0)}°`);
    updates.push(s => {
      th = M.vaneTheta(M.phase('vane', s)); const T = th * Math.PI / 180;
      for (const m of segs) m.visible = m.userData.mid < T;
      const fx = M.vaneFx(th) / 500, fy = M.vaneFy(th) / 500;
      setArrow(Fx, V(xv + 0.15, Y - 0.25, 0), V(fx, 0, 0)); setArrow(Fy, V(xv - 0.1, Y + R, 0), V(0, -fy, 0)); Fy.visible = fy > 0.02;
      const c = s.c * 0.5, Lj = xv - xn, La = R * T, [ex, ey] = arc(T), dx = Math.cos(T), dy = Math.sin(T);
      dj.begin(); for (const [o, a, b] of jp) {
        const k = M.frac(o + c / 3) * 3;
        if (k < Lj) dj.put(xn + k, Y + a, b);
        else if (k < Lj + La) { const p = (k - Lj) / R, [x, y] = arc(p); dj.put(x - Math.sin(p) * a, y + Math.cos(p) * a, b); }
        else { const q = k - Lj - La; if (q < 1.2) dj.put(ex + dx * q - dy * a, ey + dy * q + dx * a, b); }
      } dj.end();
    });
  }

  // ---------- 5.4 a moving vane ----------
  {
    const X = SPOT.moving, Y = 0.75, xn = X - 2.2, R = 0.3, U = M.MOV_U, Vj = M.JET.V, slow = 0.1, life = 0.5, xc0 = X - 1.0;
    const gj = asm('mjet', root, { title: "Tia nước ", sub: `cố định, ${Vj} m/s ` });
    nozzleAt(gj, xn, Y);
    const gc = asm('cart', root, { title: "Chiếc xe và cánh dẫn của nó ", sub: `chạy ra xa với U = V/3 = ${fmt(U, 2)} m/s ` });
    const cart = new THREE.Group(); gc.add(cart);
    part(cart, box(0.7, 0.3, 0.5, 0.02), { tone: 'hi', pal: 'paper', pos: [0.25, Y - 0.3, 0], name: "Toa xe" });
    for (const dx of [0, 0.5]) for (const dz of [-0.27, 0.27]) part(cart, zAxis(cyl(0.12, 0.05, 20)), { tone: 'mid', pal: 'dark', pos: [dx, 0.12, dz], name: "Bánh xe" });
    for (let i = 0; i < 24; i++) { const a = Math.PI * (i + 0.5) / 24, m = stick(cart, { r: 0.04, pal: 'paper', name: "Cánh dẫn (làm tia nước quay 180°) " });
      const p = b => V(R * Math.sin(b) + Math.sin(a) * 0.06, Y + R - R * Math.cos(b) - Math.cos(a) * 0.06, 0); setStick(m, p(Math.PI * i / 24), p(Math.PI * (i + 1) / 24)); }
    const Fc = force(gc, 'red', "Lực lên cánh dẫn ", 0.9);
    const rnd = rng(23), jp = Array.from({ length: 260 }, () => [rnd(), (rnd() - 0.5) * 0.07, (rnd() - 0.5) * 0.07]), dj = dots(gj, 260, 'blue', 0.022, "Tia nước ");
    let xc = xc0;
    mark('', () => V(xc + 0.25, Y + 2 * R + 0.35, 0), 'vec', () => `<i>U</i> = ${fmt(U, 2)} m/s `);
    mark('', () => V(xc + 0.9, Y - 0.15, 0), "vec red", () => `<i>F</i> = ${fmt(M.movF(U), 0)} N `);
    mark(`rời đi với ${fmt(Vj - 2 * U, 2)} m/s ngược về phía sau `, () => V(xc - 0.9, Y + 2 * R + 0.25, 0), "vec blue");
    updates.push(s => {
      const t = M.phase('moving', s) * M.RUN.moving * slow; xc = xc0 + U * t; cart.position.x = xc;
      setArrow(Fc, V(xc + 0.45, Y + 0.05, 0), V(M.movF(U) / 400, 0, 0));
      dj.begin(); for (const [o, a, b] of jp) {
        const tau = M.frac(o + t / life) * life, t0 = t - tau, x = xn + Vj * tau;
        const th = (xc0 - xn + Vj * t0) / (Vj - U);                  // when this drop reaches the vane
        if (t < th) { if (x < xc) dj.put(x, Y + a, b); continue; }
        const l = (Vj - U) * (t - th);                            // distance along the vane, in the cart's frame
        if (l < Math.PI * R) { const p = l / R; dj.put(xc + Math.sin(p) * (R - a), Y + R - Math.cos(p) * (R - a), b); }
        else { const q = l - Math.PI * R; if (q < 2.0) dj.put(xc - q, Y + 2 * R - a, b); }
      } dj.end();
    });
  }

  // ---------- 5.5 the force on a nozzle ----------
  {
    const X = SPOT.nozzle, Y = 1.0, P = M.NOZ_PIPE, g = new THREE.Group(); g.position.set(X, Y, 0); root.add(g);
    const up = M.makePipe({ x0: -2.6, x1: -1.6, y: () => 0, r: () => M.KN * M.NOZ.D1 / 2 });
    const gn = asm('noz', g, { title: "Đầu phun", sub: `${M.NOZ.D1 * 100} cm đến ${M.NOZ.D2 * 100} cm, ra ngoài không khí ` });
    pathPipe(gn, P); pathPipe(g, up, { name: "Ống" });
    const f1 = stream(gn, P, 220, 29), f0 = stream(g, up, 80, 31);
    outline(gn, new THREE.BoxGeometry(3.0, 0.8, 0.8), [-0.1, 0, 0], COLOR.ink);
    const gb = asm('bolts', g, { title: "Mặt bích và các bu lông của nó ", sub: "chúng giữ vòi phun lại chống lại nước " });
    const rf = M.KN * M.NOZ.D1 / 2 + 0.08;
    for (const dx of [-0.03, 0.03]) part(gb, xAxis(cyl(rf, 0.04, 40)), { tone: 'hi', pal: 'paper', pos: [-1.6 + dx, 0, 0], name: "Mặt bích " });
    for (let i = 0; i < 6; i++) { const a = 2 * Math.PI * i / 6; part(gb, xAxis(cyl(0.018, 0.16, 10)), { tone: 'hi', pal: 'dark', pos: [-1.6, Math.cos(a) * (rf - 0.04), Math.sin(a) * (rf - 0.04)], name: "Bu lông" }); }
    const Fw = force(gn, 'red', "Lực của nước lên vòi phun ", 1.0), Fb = force(gb, 'ink', "Các bu lông kéo vòi phun lại ", 1.0), Fp = force(g, 'blue', "p₁A₁ lên thể tích kiểm soát ", 0.8);
    setArrow(Fw, V(0.2, 0.45, 0), V(M.nozBolts() / 250, 0, 0)); setArrow(Fb, V(-1.55, -0.55, 0), V(-M.nozBolts() / 250, 0, 0)); setArrow(Fp, V(-2.3, 0, 0), V(0.55, 0, 0));
    mark(`${fmt(M.nozBolts(), 0)} N về phía hạ lưu `, () => V(X + 0.9, Y + 0.7, 0), "vec red");
    mark(`<i>p</i><sub>1</sub> = ${fmt(M.nozP1() / 1000, 1)} kPa `, () => V(X - 2.1, Y + 0.45, 0), "vec blue");
    mark("thể tích kiểm soát ", () => V(X - 0.1, Y - 0.55, 0.45), 'tick');
    updates.push(s => { const v = P.vol * M.phase('nozzle', s); f1(v); f0(v / P.vol * up.vol * 3); });
  }

  // ---------- 5.6 a pump lifting water ----------
  {
    const X = SPOT.pump, k = 0.08, p = M.PUMP, z1 = 0.6, z2 = z1 + p.dz * k, xa = X - 2.4, xb = X + 2.4, xp = X - 1.0, yp = 0.25;
    const gr = asm('res', root, { title: "Hai hồ chứa ", sub: `hồ trên cao hơn ${p.dz} m (vẽ theo tỉ lệ 1:${1 / k}) ` });
    tank(gr, 1.0, z1 + 0.15, 0.8, [xa, 0]); water(gr, 1.0, z1, 0.8, [xa, z1 / 2, 0], { opacity: 0.16 });
    tank(gr, 1.0, 0.7, 0.8, [xb, z2 - 0.55]); water(gr, 1.0, 0.55, 0.8, [xb, z2 - 0.275, 0], { opacity: 0.16 });
    part(gr, box(1.0, z2 - 0.55, 0.8, 0.01), { tone: 'mid', pal: 'paper', pos: [xb, (z2 - 0.55) / 2, 0], name: "Ngọn đồi" });
    const P = M.makePipe({ x0: xa + 0.5, x1: xb - 0.5, y: x => yp + (z2 - 0.45 - yp) * M.smooth(xp + 0.4, xb - 0.9, x), r: () => 0.06 });
    const gp = asm('pumpu', root, { title: "Máy bơm ", sub: `thêm h_p = ${M.pumpHead()} m cột áp cho mỗi newton nước ` });
    pathPipe(root, P, { name: "Ống" }); const fl = stream(root, P, 160, 37, { r: 0.016 });
    part(gp, zAxis(cyl(0.2, 0.22, 36)), { tone: 'hi', pal: 'paper', pos: [xp, yp, 0], name: "Vỏ bơm " });
    part(gp, box(0.5, 0.06, 0.4, 0.01), { tone: 'mid', pal: 'paper', pos: [xp, 0.03, 0], name: "Base" });
    const imp = new THREE.Group(); imp.position.set(xp, yp, 0.12); gp.add(imp);
    for (let i = 0; i < 6; i++) { const b = part(imp, box(0.16, 0.025, 0.02, 0.003), { tone: 'hi', pal: 'blue', name: "Cánh quạt " }); b.rotation.z = Math.PI * i / 3; b.position.set(0.08 * Math.cos(Math.PI * i / 3), 0.08 * Math.sin(Math.PI * i / 3), 0); b.userData.home = null; }
    const gl = asm('pline', root, { title: "Đường năng lượng ", sub: "phẳng, nhảy lên tại máy bơm, rồi giảm xuống theo các tổn thất ma sát " });
    const e2 = z1 + M.pumpHead() * k;
    seg(gl, [xa - 0.5, z1, 0.45], [xp - 0.25, z1, 0.45]); seg(gl, [xp - 0.25, z1, 0.45], [xp + 0.25, e2, 0.45]); seg(gl, [xp + 0.25, e2, 0.45], [xb - 0.5, z2, 0.45]); seg(gl, [xb - 0.5, z2, 0.45], [xb + 0.5, z2, 0.45]);
    mark(`<i>h<sub>p</sub></i> = ${M.pumpHead()} m `, () => V(xp + 0.55, (z1 + e2) / 2, 0.45), "vec red");
    mark(`<i>h<sub>L</sub></i> = ${p.hL} m `, () => V((xp + xb) / 2 + 0.3, (e2 + z2) / 2 + 0.25, 0.45), "vec red");
    mark(`Δ<i>z</i> = ${p.dz} m `, () => V(xb + 0.75, (z1 + z2) / 2, 0), 'tick');
    updates.push(s => { const u = M.phase('pump', s); fl(P.vol * u); imp.rotation.z = -u * 2 * Math.PI * 6; });
  }

  // ---------- 5.7 a turbine below a dam ----------
  {
    const X = SPOT.turbine, k = 0.04, t = M.TURB, z1 = 2.4, z2 = z1 - t.dz * k, xa = X - 2.4, xt = X + 0.6, yt = 0.25;
    const gd = asm('dam', root, { title: "Đập và hồ chứa của nó ", sub: `${t.dz} m từ mặt nước đến mực nước hạ lưu (vẽ theo tỉ lệ 1:${1 / k}) ` });
    tank(gd, 1.2, z1 + 0.2, 0.9, [xa, 0], { name: "Hồ chứa" }); water(gd, 1.2, z1, 0.9, [xa, z1 / 2, 0], { opacity: 0.16 });
    part(gd, box(0.25, z1 + 0.25, 1.0, 0.01), { tone: 'mid', pal: 'paper', pos: [xa + 0.72, (z1 + 0.25) / 2, 0], name: "Đập " });
    water(gd, 1.6, z2, 0.9, [X + 2.0, z2 / 2, 0], { opacity: 0.16 });
    const P = M.makePipe({ x0: xa + 0.6, x1: X + 1.6, y: x => 0.5 + (yt - 0.5) * M.smooth(xa + 0.9, xt - 0.4, x), r: () => 0.08 });
    pathPipe(root, P, { name: "Ống áp lực " }); const fl = stream(root, P, 160, 41, { r: 0.018 });
    const gt = asm('turb', root, { title: "Tuabin ", sub: `lấy đi h_T = ${M.turbHead()} m cột áp từ nước ` });
    part(gt, zAxis(cyl(0.26, 0.24, 40)), { tone: 'hi', pal: 'paper', pos: [xt, yt, 0], name: "Vỏ tuabin " });
    const run = new THREE.Group(); run.position.set(xt, yt, 0.13); gt.add(run);
    for (let i = 0; i < 8; i++) { const a = Math.PI * i / 4, b = part(run, box(0.2, 0.03, 0.02, 0.003), { tone: 'hi', pal: 'red', name: "Rôto " }); b.rotation.z = a + 0.4; b.position.set(0.1 * Math.cos(a), 0.1 * Math.sin(a), 0); b.userData.home = null; }
    part(gt, cyl(0.03, 0.6, 12), { tone: 'mid', pal: 'dark', pos: [xt, yt + 0.5, 0], name: "Trục nối với máy phát " });
    part(gt, cyl(0.2, 0.25, 32), { tone: 'hi', pal: 'paper', pos: [xt, yt + 0.9, 0], name: "Máy phát" });
    const gl = asm('tline', root, { title: "Đường năng lượng ", sub: "giảm một chút do ma sát, rồi giảm mạnh tại tuabin " });
    const e1 = z1 - t.hL * k;
    seg(gl, [xa - 0.6, z1, 0.5], [xa + 0.6, z1, 0.5]); seg(gl, [xa + 0.6, z1, 0.5], [xt - 0.3, e1, 0.5]); seg(gl, [xt - 0.3, e1, 0.5], [xt + 0.3, z2, 0.5]); seg(gl, [xt + 0.3, z2, 0.5], [X + 2.8, z2, 0.5]);
    mark(`<i>h<sub>T</sub></i> = ${M.turbHead()} m `, () => V(xt + 0.6, (e1 + z2) / 2, 0.5), "vec red");
    mark(`<i>h<sub>L</sub></i> = ${t.hL} m `, () => V((xa + xt) / 2, z1 + 0.2, 0.5), "vec red");
    updates.push(s => { const u = M.phase('turbine', s); fl(P.vol * u); run.rotation.z = -u * 2 * Math.PI * 5; });
  }

  return { labels, update: s => { for (const f of updates) f(s); } };
}
