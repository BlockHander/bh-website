// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Athletes as jointed paper figures (built here from ../body.js solids), balls, sleds and bikes as paper solids;
// traces on graph paper (../kit.js). Color code: red is what the page is about (the displacement, the net or
// propulsive force, gravity on a projectile, the ground reaction force, the soft landing, the friction, the drag,
// the Magnus force, the force-plate trace, the center of mass); blue the second thing (distance run, velocity, the
// force on the ground, the stiff landing, the push on the sled, kinetic energy, the bar). Amber is potential energy.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, cyl, arrow, setArrow, shadeMat } from '../engine/parts.js';
import '../engine/colors.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt, region } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, setStick, tube, fader, swarm, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { vectors: 0, sprint: 44, newton: 88, third: 128, landing: 168, flight: 212, release: 256, com: 300, bounce: 340, friction: 380, work: 420, drag: 460, magnus: 504, analysis: 548 };

const TAU = 2 * Math.PI, f = M.f, D2R = Math.PI / 180;
const free = m => { m.userData.home = null; return m; };
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
const setOp = (mat, o) => { mat.uniforms.uOpacity.value = o; };
const UM = 2.2;                                   // world units per meter for a figure of scale 1 (legs 2 units ≈ 0.9 m)

// a jointed athlete seen side-on, facing +x: place(joints) poses it from points; pose(angles) from joint angles
// (thigh a and arm b from straight down, forward positive; knee k and elbow e bends). Left limbs nearer the camera.
const SEGL = { trunk: 1.3, upper: 0.72, fore: 0.68, thigh: 1, shank: 1 };
const legY = (a, k) => Math.cos(a) + Math.cos(a - k);
function rig(parent, { s = 1, mat, pal = 'paper', tone = 'mid' } = {}) {
  const g = new THREE.Group(); parent.add(g);
  const o = { pal, tone, mat };
  const seg = (rA, rB, name) => free(part(g, cyl(rA * s, 1, 14, rB * s), { ...o, name }));
  const head = free(ball(g, 0.3 * s, [0, 0, 0], { ...o, name: "Đầu", s: [0.9, 1.05, 0.9] }));
  const trunk = seg(0.3, 0.4, "Thân cây");
  const limbs = [1, -1].map(side => ({ side, upper: seg(0.15, 0.12, "Cánh tay trên"), fore: seg(0.11, 0.09, "Cẳng tay"), thigh: seg(0.24, 0.17, "Đùi"), shank: seg(0.16, 0.11, "Cẳng chân"),
    foot: free(ball(g, 0.2 * s, [0, 0, 0], { ...o, name: "Chân", s: [1.4, 0.5, 0.8] })) }));
  const W = (p, z) => V(p[0], p[1], z * s);
  const place = J => {
    setStick(trunk, W(J.hip, 0), W(J.sh, 0)); head.position.copy(W(J.head, 0));
    limbs.forEach((L, i) => { const z = 0.3 * L.side, l = J.limbs[i];
      setStick(L.thigh, W(J.hip, z), W(l.knee, z)); setStick(L.shank, W(l.knee, z), W(l.ankle, z)); L.foot.position.copy(W([l.ankle[0] + 0.14 * s, l.ankle[1] - 0.06 * s], z)); L.foot.rotation.z = J.rot ?? 0;
      setStick(L.upper, W(J.sh, z * 1.3), W(l.elbow, z * 1.3)); setStick(L.fore, W(l.elbow, z * 1.3), W(l.hand, z * 1.3)); });
  };
  // angles → joints; hip is a point in the parent's frame; rot turns the whole body about the hip
  const pose = ({ hip = [0, 2 * s], lean = 0, rot = 0, legs = [[0, 0], [0, 0]], arms = [[0, 0], [0, 0]] }) => {
    const c = Math.cos(rot), sn = Math.sin(rot);
    const at = (dx, dy) => [hip[0] + (dx * c - dy * sn) * s, hip[1] + (dx * sn + dy * c) * s];
    const dn = (ang, L) => [L * Math.sin(ang), -L * Math.cos(ang)];
    const sh = [SEGL.trunk * Math.sin(lean), SEGL.trunk * Math.cos(lean)], hd = [sh[0] + 0.45 * Math.sin(lean), sh[1] + 0.45 * Math.cos(lean)];
    const J = { hip: at(0, 0), sh: at(...sh), head: at(...hd), rot, limbs: [0, 1].map(i => {
      const [a, k] = legs[i], [b, e] = arms[i], kn = dn(a, SEGL.thigh), an = dn(a - k, SEGL.shank), el = dn(b, SEGL.upper), ha = dn(b + e, SEGL.fore);
      return { knee: at(kn[0], kn[1]), ankle: at(kn[0] + an[0], kn[1] + an[1]), elbow: at(sh[0] + el[0], sh[1] + el[1]), hand: at(sh[0] + el[0] + ha[0], sh[1] + el[1] + ha[1]) };
    }) };
    place(J); return J;
  };
  return { group: g, place, pose, s };
}
// a running stride: phase 0..1 is one full cycle (two steps); amp scales the swing
const gait = (ph, amp = 1) => {
  const L = p => { const w = TAU * p; return [0.62 * amp * Math.sin(w), 0.25 + 1.1 * amp * Math.max(0, Math.sin(w + 2.4))]; };
  const A = p => [-0.75 * amp * Math.sin(TAU * p), 1.5];
  return { legs: [L(ph), L(ph + 0.5)], arms: [A(ph), A(ph + 0.5)] };
};
// a two-bone limb reaching from A to B (lengths l1, l2), bending toward side (+1 forward/up)
const reach = (A, B, l1, l2, side = 1) => {
  const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 1e-3), a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(l1 * l1 - a * a, 0));
  const ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy);
  return [A[0] + a * ux - side * h * uy, A[1] + a * uy + side * h * ux];
};
// a squat of depth dy (world units, ≥ 0) as equal-and-opposite thigh and shank angles
const squat = (dy, s) => { const th = Math.acos(Math.min(Math.max((2 - dy / s) / 2, -1), 1)); return th; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: a winger's run in three legs; distance (blue) against displacement (red) ----------
  {
    const X = ST.vectors;
    const B = graphBoard(root, { at: [X - 6, -1.5, 0], x: [-5, 35], y: [-5, 45], unit: 0.27, grid: [5, 5], ticks: [10, 10] });
    const lg = asm('legs', root, { title: "Ba chặng của đường chạy", sub: "30 m về phía đông, 40 m về phía bắc, 30 m về phía tây: mỗi đoạn là một vectơ" });
    M.LEGS.forEach((d, i) => setArrow(arrow(lg, 'ink', { r: 0.03, head: 0.4, headR: 0.16, name: `Đoạn ${i + 1}`, tone: 'lo' }), B.P(...M.PATH[i], 0.02), V(d[0] * B.ux, d[1] * B.uy, 0)));
    const ds = asm('distance', root, { title: "Khoảng cách", sub: "một đại lượng vô hướng: độ dài của đường đi, bất kể hướng nào" });
    const trail = M.LEGS.map(() => rod(ds, { pal: 'blue', r: 0.09, name: "Quãng đường đã chạy" }));
    const dp = asm('displacement', root, { title: "Độ dời", sub: "một vectơ: thẳng từ điểm đầu đến điểm cuối, có hướng" });
    const dA = arrow(dp, 'red', { r: 0.1, head: 0.6, headR: 0.28, name: "Độ dời" });
    const rn = asm('runner', root, { title: "Cầu thủ chạy cánh", sub: `chạy ${M.DIST} m trong ${M.RUN_S} s, nhìn từ trên xuống` });
    const who = free(ball(rn, 0.35, [0, 0, 0], { pal: 'ink', name: "Cầu thủ chạy cánh" }));
    let p = 0, pos = [0, 0];
    const run = () => p * M.DIST, dis = () => Math.hypot(...pos);
    labels.push(...B.tickLabels({ xName: "đông (m)", yName: "bắc (m)" }), mark('start', () => B.P(0, 0).add(V(0.4, -0.6, 0)), 'tick'),
      live(() => B.P(...pos).add(V(0.9, 0.4, 0.3)), () => `quãng đường ${f(run())} m`, "vec blue"),
      live(() => dis() > 3 ? B.P(pos[0] / 2, pos[1] / 2).add(V(-2.6, 0, 0.3)) : null, () => `độ dời ${f(dis())} m`, "vec red"));
    ups.push(s => {
      p = smooth(0.04, 0.82, M.U(s, 'vectors')); pos = M.posAt(p);
      let d = p * M.DIST;
      trail.forEach((r, i) => { const k = Math.min(Math.max(d / M.LEG_LEN[i], 0), 1); d -= M.LEG_LEN[i]; setRod(r, B.P(...M.PATH[i], 0.06), B.P(M.PATH[i][0] + M.LEGS[i][0] * k, M.PATH[i][1] + M.LEGS[i][1] * k, 0.06)); r.visible = k > 0.01; });
      who.position.copy(B.P(...pos, 0.4));
      setArrow(dA, B.P(0, 0, 0.2), V(pos[0] * B.ux, pos[1] * B.uy, 0));
    });
  }

  // ---------- a 100 m sprint: the runner on the lane, velocity against time below ----------
  {
    const X = ST.sprint, LY = 6.6, K = 0.2, X0 = X - 10;
    const B = graphBoard(root, { at: [X - 9.6, -0.6, 0], x: [0, 10.4], y: [0, 12], unit: [1.8, 0.45], grid: [1, 2], ticks: [2, 4] });
    const ln = asm('lane', root, { title: "Con hẻm", sub: "100 m, đánh dấu mỗi 10 m" });
    slab(ln, 21, 0.12, 1.4, [X + 0.5, LY - 0.06, 0], { pal: 'base', name: "Đường lăn" });
    for (let i = 0; i <= 10; i++) slab(ln, 0.06, 0.13, 1.42, [X0 + 2 * i, LY - 0.05, 0], { pal: i % 10 ? 'dark' : 'ink', name: `mốc ${10 * i} m` });
    const sp = asm('sprinter', root, { title: "Vận động viên chạy nước rút", sub: `giả định: tốc độ tối đa ${M.SPRINT.vmax} m/s, ${M.SPRINT.m} kg` });
    const R = rig(sp, { s: 0.55 });
    const vg = asm('velocity', root, { title: "Đồ thị vận tốc–thời gian", sub: "ban đầu dốc (gia tốc lớn), rồi phẳng dần khi đạt tốc độ tối đa" });
    const cv = liveCurve(B, vg, { pal: 'red', r: 0.06, name: "Vận tốc" }), hd = free(dot(vg, { r: 0.16, pal: 'red', name: "Hiện tại" }));
    let t = 0;
    labels.push(...B.tickLabels({ xName: "thời gian (s)", yName: "vận tốc (m/s)" }), mark("0 m", () => V(X0, LY - 0.7, 0.8), 'tick'), mark("100 m", () => V(X0 + 20, LY - 0.7, 0.8), 'tick'),
      ...M.SPLITS.map((sp, i) => live(() => t >= sp.t ? V(X0 + 2 * (i + 1) - 1, LY + 0.5, -0.9) : null, () => `${f(sp.split, 2)} s`, 'tick')),
      live(() => B.P(t, M.vAt(t), 0.1).add(V(0.6, 0.6, 0)), () => `${f(M.vAt(t), 1)} m/s`, "vec red"), mark("thời gian cho mỗi 10 m", () => V(X0 + 10, LY + 1.4 + 2.4, -0.9), 'board'));
    ups.push(s => {
      t = M.sprintT(M.U(s, 'sprint'));
      const x = Math.min(M.xAt(t), 104), g = gait(x / 4.6, 0.5 + 0.5 * Math.min(M.vAt(t) / 6, 1));
      R.pose({ hip: [X0 + K * x, LY + 1.95 * R.s - 0.04 * Math.cos(2 * TAU * x / 4.6)], lean: 0.12 + 0.6 * Math.exp(-t / 0.8), ...g });
      const tc = Math.min(t, 10.4); cv.visible = tc > 0.02; if (cv.visible) cv.set(M.vAt, 0, tc); putAt(B, hd, tc, M.vAt(tc), 0.1);
    });
  }

  // ---------- Newton's first and second laws: the sprinter's first three seconds, a free-body diagram ----------
  {
    const X = ST.newton, X0 = X - 9, K = 0.55, FS = 0.003;
    const gr = asm('ground', root, { title: "Đường ray", sub: "đẩy lên (phản lực) và đẩy về phía trước (ma sát lên giày đinh)" });
    slab(gr, 22, 0.2, 3, [X, -0.1, 0], { pal: 'base', name: "Đường ray" });
    slab(gr, 0.9, 0.5, 1.2, [X0 - 1.0, 0.25, 0], { pal: 'dark', name: "Bệ xuất phát" });
    const mat = fader('paper', 1);
    const sp = asm('athlete', root, { title: "Vận động viên chạy nước rút", sub: `${M.SPRINT.m} kg: các lực tác dụng lên cô quyết định gia tốc của cô` });
    const R = rig(sp, { s: 1, mat });
    const fz = asm('netforce', root, { title: "Hợp lực", sub: "lực đẩy về phía trước của đường chạy lên vận động viên: F = ma" });
    const aF = arrow(fz, 'red', { r: 0.1, head: 0.55, headR: 0.26, name: "Lực đẩy tới" });
    const wz = asm('weightreaction', root, { title: "Trọng lực và phản lực", sub: "bằng và ngược chiều theo phương thẳng đứng: không có gia tốc thẳng đứng" });
    const aW = arrow(wz, 'ink', { r: 0.07, head: 0.45, headR: 0.2, name: "Trọng lực" }), aR = arrow(wz, 'ink', { r: 0.07, head: 0.45, headR: 0.2, name: "Phản lực pháp tuyến" });
    const vz = asm('vel', root, { title: "Vận tốc", sub: "tăng lên khi hợp lực còn tác dụng" });
    const aV = arrow(vz, 'blue', { r: 0.08, head: 0.5, headR: 0.22, name: "Vận tốc" });
    let t = 0, J = null;
    const com = () => V(J.hip[0] + 0.3, J.hip[1] + 0.5, 0.9);
    labels.push(live(() => J ? V(J.limbs[1].ankle[0] + 1.2, -0.7, 1) : null, () => `F = ${f(M.SPRINT.m * M.aAt(t))} N`, "vec red"),
      live(() => J ? com().add(V(-1.4, -1.6, 0)) : null, () => `W = ${f(M.W_SPRINT)} N`, 'vec'),
      live(() => J ? com().add(V(3.4, 1.8, 0)) : null, () => `v = ${f(M.vAt(t), 1)} m/s`, "vec blue"),
      live(() => V(X, 7.2, 0), () => `a = F / m = ${f(M.aAt(t), 2)} m/s²`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'newton'); t = 3 * smooth(0.06, 0.84, u); const x = M.xAt(t), op = smooth(0, 0.05, u) * (1 - smooth(0.93, 0.99, u));
      setOp(mat, op); sp.visible = op > 0.01;
      const lean = 0.95 * Math.exp(-t / 1.1) + 0.18, g = gait(x / 3.6, 0.6 + 0.4 * Math.min(t / 1.5, 1));
      J = R.pose({ hip: [X0 + K * x, 1.6 + 0.35 * (1 - Math.exp(-t / 0.7))], lean, ...g });
      const c = com(), foot = V(J.limbs[1].ankle[0], 0.05, 1);
      setArrow(aF, foot, V(FS * M.SPRINT.m * M.aAt(t), 0, 0), op);
      setArrow(aW, c, V(0, -FS * M.W_SPRINT * 0.7, 0), op); setArrow(aR, foot.clone().add(V(-0.5, 0, 0)), V(0, FS * M.W_SPRINT * 0.7, 0), op);
      setArrow(aV, c.clone().add(V(0.6, 1.8, 0)), V(0.28 * M.vAt(t), 0, 0), op);
    });
  }

  // ---------- Newton's third law: a squat jump; the ground pushes the athlete as hard as she pushes it ----------
  const jumpRig = (X, sp, R) => s => {
    const j = M.jumpAt(M.U(s, sp)), yU = j.y * UM;
    let J;
    if (yU < 0) { const th = squat(-yU, 1); J = R.pose({ hip: [X - 0.15 * Math.sin(th), 2 + yU], lean: 0.55 * th, legs: [[th, 2 * th], [th, 2 * th]], arms: [[-0.9 * th / 0.8 + (j.key === 'push' ? 0.6 : 0), 0.4], [-0.9 * th / 0.8 + (j.key === 'push' ? 0.6 : 0), 0.4]] }); }
    else { const up = j.key === 'flight' ? 1 : 0; J = R.pose({ hip: [X, 2 + yU], lean: 0.05, legs: [[0.05, 0.1], [0.05, 0.1]], arms: [[0.3 + 2.4 * up, 0.2], [0.3 + 2.4 * up, 0.2]] }); }
    return { j, J };
  };
  {
    const X = ST.third, FS = 0.0024;
    const gr = asm('floor', root, { title: "Nền", sub: "vận động viên đẩy xuống nó; nó đẩy lại lên" });
    slab(gr, 12, 0.3, 4, [X, -0.15, 0], { pal: 'base', name: "Mặt đất" });
    const ath = asm('jumper', root, { title: "Người nhảy", sub: `${M.JUMP.m} kg, một cú nhảy squat` });
    const R = rig(ath, { s: 1 }), pose = jumpRig(X - 1.2, 'third', R);
    const gz = asm('grf', root, { title: "Phản lực từ mặt đất", sub: "mặt đất tác dụng lên vận động viên: hướng lên" });
    const aG = arrow(gz, 'red', { r: 0.11, head: 0.6, headR: 0.28, name: "Phản lực từ mặt đất" });
    const oz = asm('onground', root, { title: "Vận động viên trên mặt đất", sub: "vận động viên lên mặt đất: hướng xuống, cùng độ lớn" });
    const aO = arrow(oz, 'blue', { r: 0.11, head: 0.6, headR: 0.28, name: "Lực tác dụng lên mặt đất" });
    const wz = asm('jweight', root, { title: "Trọng lực", sub: "Trái Đất tác dụng lên vận động viên" });
    const aW = arrow(wz, 'ink', { r: 0.07, head: 0.45, headR: 0.2, name: "Trọng lực" });
    let j = M.jumpAt(0), J = null;
    labels.push(live(() => j.F > 1 ? V(X + 2.2, 2.2, 1) : null, () => `mặt đất lên vận động viên ${f(j.F)} N`, "vec red"), live(() => j.F > 1 ? V(X + 2.2, -1.9, 1) : null, () => `vận động viên lên mặt đất ${f(j.F)} N`, "vec blue"),
      live(() => J ? V(J.hip[0] - 2.8, J.hip[1] + 0.2, 1) : null, () => `W = ${f(M.J_W)} N`, 'vec'), live(() => V(X, 9.6, 0), () => j.name, 'board'));
    ups.push(s => {
      ({ j, J } = pose(s));
      const ft = V((J.limbs[0].ankle[0] + J.limbs[1].ankle[0]) / 2 + 0.2, 0, 1.2);
      setArrow(aG, ft.clone().add(V(0.3, 0, 0)), V(0, FS * j.F, 0)); setArrow(aO, ft.clone().add(V(0.9, 0, 0)), V(0, -FS * j.F, 0));
      setArrow(aW, V(J.hip[0] - 0.2, J.hip[1] + 0.4, 1), V(0, -FS * M.J_W, 0));
    });
  }

  // ---------- momentum and impulse: a stiff landing and a soft one, the same impulse ----------
  {
    const X = ST.landing, GY = 6.5, DROP = M.DROP.h * UM * 0.8;
    const B = graphBoard(root, { at: [X - 9, -1, 0], x: [0, 0.3], y: [0, 10000], unit: [60, 0.00052], grid: [0.025, 1000], ticks: [0.05, 2000] });
    slab(root, 20, 0.2, 3, [X, GY - 0.1, 0], { pal: 'base', name: "Sàn" });
    const mk = (key, at, title, sub, pal, fn) => {
      const g = asm(key, root, { title, sub }), R = rig(g, { s: 0.8 });
      const cv = liveCurve(B, g, { pal, r: 0.06, name: `${title}: lực` }), rg = region(B, g, { pal, opacity: 0.16, name: "Xung lượng" });
      return { R, cv, rg, fn, at };
    };
    const L = [mk('stiff', X - 5, "Tiếp đất cứng", `chân giữ thẳng: dừng lại trong ${M.DROP.stiff} s`, 'blue', t => M.pulse(t, M.DROP.stiff)),
      mk('soft', X + 4, "Tiếp đất mềm", `đầu gối và hông gập: dừng lại trong ${M.DROP.soft} s`, 'red', t => M.pulse(t, M.DROP.soft))];
    let tau = 0, fall = 0;
    labels.push(...B.tickLabels({ xName: "thời gian sau khi chạm đất (s)", yName: "lực tăng thêm (N)" }),
      mark(`cứng: ${M.DROP.stiff} s, đỉnh ${f(Math.round(M.PEAK_STIFF / 100) * 100)} N`, () => B.P(0.12, 9000), "vec blue"), mark(`mềm: ${M.DROP.soft} s, đỉnh ${f(M.PEAK_SOFT)} N`, () => B.P(0.16, 1700).add(V(0, 0.8, 0)), "vec red"),
      live(() => V(X, GY + 6.4, 0), () => tau > 0 ? `cùng xung lượng: ${f(M.L_P)} N s` : `rơi ${M.DROP.h} m: ${f(M.L_V, 2)} m/s khi chạm đất`, 'board'),
      mark('stiff', () => V(X - 5, GY - 0.8, 1.2), 'tick'), mark('soft', () => V(X + 4, GY - 0.8, 1.2), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'landing'); fall = smooth(0.1, 0.34, u); tau = u < 0.34 ? 0 : 0.3 * Math.min((u - 0.34) / 0.44, 1);
      L.forEach(({ R, cv, rg, fn, at }, i) => {
        const d = i ? M.DROP.soft : M.DROP.stiff, q = Math.min(tau / d, 1), bend = i ? 1.05 * Math.sin(Math.PI / 2 * q) : 0.12 * Math.sin(Math.PI / 2 * q);
        const rec = smooth(0.82, 0.98, u), b = bend * (1 - rec), y = GY + 0.05 + 0.8 * 2 * Math.cos(b) + DROP * (1 - fall) * (1 - rec);
        R.pose({ hip: [at, y], lean: 0.6 * b, legs: [[b, 2 * b], [b, 2 * b]], arms: [[0.4 + 0.5 * b, 0.4], [0.4 + 0.5 * b, 0.4]] });
        const te = Math.max(tau, 1e-4); cv.visible = tau > 0.001; if (cv.visible) { cv.set(fn, 0, te); rg.set(() => 0, fn, 0, te); } rg.visible = cv.visible;
      });
    });
  }

  // ---------- projectile motion: a shot put, velocity resolved, gravity the only force ----------
  {
    const X = ST.flight, a = M.SHOT.deg * D2R;
    const B = graphBoard(root, { at: [X - 9.5, -0.5, 0], x: [0, 22], y: [0, 8], unit: 0.85, grid: [1, 1], ticks: [5, 2] });
    const th = asm('thrower', root, { title: "Người ném", sub: `ném ra với ${M.SHOT.v} m/s, ${M.SHOT.deg}°, cao ${M.SHOT.h} m` });
    const R = rig(th, { s: 0.42 });
    { const J = R.pose({ hip: [0, B.P(0, 0).y + 2 * 0.42], lean: -0.25, legs: [[0.35, 0.2], [-0.3, 0.1]], arms: [[Math.PI / 2 + a, 0], [0.2, 0.6]] }); R.group.position.x = B.P(0, 0).x - J.limbs[0].hand[0]; }   // the hand at the release point
    const pz = asm('path', root, { title: "Đường bay", sub: "một parabol: đều theo phương ngang, tăng tốc theo phương thẳng đứng hướng xuống" });
    curve(B, pz, x => M.SHOT.h + Math.tan(a) * x - M.G * x * x / (2 * M.S_VX ** 2), 0, M.S_R, { pal: 'dark', r: 0.03, tone: 'lo', name: "Lộ trình" });
    const strobe = Array.from({ length: 8 }, (_, i) => { const p = M.shotAt(M.S_T * (i + 1) / 9), m = free(dot(pz, { r: 0.1, pal: 'dark', name: "Vị trí sau những khoảng thời gian bằng nhau" })); putAt(B, m, p.x, p.y, 0.05); return [m, M.S_T * (i + 1) / 9]; });
    const sh = asm('shot', root, { title: "Cảnh quay", sub: `${M.SHOT.m} kg: sau khi ném ra, chỉ có trọng lực (và một chút lực cản) tác dụng` });
    const ballM = free(ball(sh, 0.22, [0, 0, 0], { pal: 'ink', name: "Cảnh quay" }));
    const vz = asm('svel', root, { title: "Vận tốc và các thành phần của nó", sub: "thành phần ngang không đổi; thành phần đứng thay đổi 9.81 m/s mỗi giây" });
    const aV = arrow(vz, 'blue', { r: 0.07, head: 0.45, headR: 0.2, name: "Vận tốc" }), aX = arrow(vz, 'dark', { r: 0.045, head: 0.32, headR: 0.14, name: "Vận tốc theo phương ngang", tone: 'mid' }), aY = arrow(vz, 'dark', { r: 0.045, head: 0.32, headR: 0.14, name: "Vận tốc theo phương thẳng đứng", tone: 'mid' });
    const gz = asm('gravity', root, { title: "Trọng lực", sub: "lực duy nhất trong khi bay: hướng thẳng xuống" });
    const aG = arrow(gz, 'red', { r: 0.09, head: 0.5, headR: 0.24, name: "Trọng lực" });
    let t = 0, p = M.shotAt(0);
    labels.push(...B.tickLabels({ xName: "quãng đường (m)", yName: "độ cao (m)" }), mark(`${M.SHOT.deg}°`, () => B.P(1.6, M.SHOT.h + 0.5), 'tick'),
      mark(`rơi xuống ở ${f(M.S_R, 2)} m`, () => B.P(M.S_R, 0).add(V(-1.4, 0.7, 0)), 'mark'), mark(`đỉnh ${f(M.S_TOP, 2)} m`, () => B.P(M.S_VX * M.S_TUP, M.S_TOP).add(V(0, 0.6, 0)), 'tick'),
      live(() => B.P(p.x, p.y).add(V(0.5, -1.1, 0.3)), () => t > 0.01 && t < M.S_T ? 'mg' : '', "vec red"),
      live(() => B.P(p.x, p.y).add(V(1.6, 1.2, 0.3)), () => t > 0.01 && t < M.S_T ? `v<sub>x</sub> ${f(p.vx, 1)} · v<sub>y</sub> ${f(p.vy, 1)} m/s` : '', "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'flight'); t = M.S_T * smooth(0.08, 0.74, u); p = M.shotAt(t);
      const show = u < 0.95; ballM.visible = show; ballM.position.copy(B.P(p.x, Math.max(p.y, 0.12), 0.2));
      const on = show && t > 0.005 && t < M.S_T - 0.005 ? 1 : 0, o = B.P(p.x, p.y, 0.3), k = 0.17;
      setArrow(aV, o, V(p.vx * k, p.vy * k, 0), on); setArrow(aX, o, V(p.vx * k, 0, 0), on); setArrow(aY, o, V(0, p.vy * k, 0), on && Math.abs(p.vy) > 0.4 ? 1 : 0); setArrow(aG, o, V(0, -1.3, 0), on);
      strobe.forEach(([m, ts]) => { m.visible = t >= ts && show; });
    });
  }

  // ---------- release speed, angle and height: the shot's range as the angle sweeps ----------
  {
    const X = ST.release;
    const B = graphBoard(root, { at: [X - 9.5, -0.5, 0], x: [0, 24], y: [0, 10], unit: 0.78, grid: [1, 1], ticks: [5, 2] });
    const traj = (deg, h = M.SHOT.h) => x => { const a = deg * D2R, vx = M.SHOT.v * Math.cos(a); return h + Math.tan(a) * x - M.G * x * x / (2 * vx * vx); };
    const gh = asm('ghosts', root, { title: "Các góc ném khác", sub: "cùng tốc độ và độ cao ở 30° và 45°" });
    for (const d of [30, 45]) curve(B, gh, traj(d), 0, M.rangeOf(M.SHOT.v, d, M.SHOT.h), { pal: 'dark', r: 0.03, tone: 'lo', name: `${d}°` });
    const op = asm('optimum', root, { title: "Góc tối ưu", sub: `với điểm ném cao ${M.SHOT.h} m: ${f(M.S_OPT, 1)}°, nhỏ hơn 45°` });
    curve(B, op, traj(M.S_OPT), 0, M.S_OPT_R, { pal: 'blue', r: 0.045, name: "Đường bay tối ưu" });
    const lv = asm('angle', root, { title: "Lần ném này", sub: `${M.SHOT.v} m/s từ độ cao ${M.SHOT.h} m, góc quét từ ${M.SWEEP[0]}° đến ${M.SWEEP[1]}°` });
    const cv = liveCurve(B, lv, { pal: 'red', r: 0.06, name: "Lộ trình" }), ld = free(dot(lv, { r: 0.18, pal: 'red', name: "Điểm rơi" }));
    const aR = arrow(lv, 'red', { r: 0.06, head: 0.4, headR: 0.18, name: "Vận tốc lúc rời tay" });
    let deg = M.SHOT.deg;
    labels.push(...B.tickLabels({ xName: "quãng đường (m)", yName: "độ cao (m)" }), mark('30°', () => B.P(6, traj(30)(6) - 0.6), 'tick'), mark('45°', () => B.P(7, traj(45)(7) + 0.6), 'tick'),
      mark(`tối ưu ${f(M.S_OPT, 1)}° → ${f(M.S_OPT_R, 2)} m`, () => B.P(16, 9.3), "vec blue"),
      live(() => B.P(M.rangeOf(M.SHOT.v, deg, M.SHOT.h), 0).add(V(0, 1.2, 0)), () => `${f(deg)}° → ${f(M.rangeOf(M.SHOT.v, deg, M.SHOT.h), 2)} m`, "vec red"));
    ups.push(s => {
      deg = M.sweepDeg(M.U(s, 'release')); const R = M.rangeOf(M.SHOT.v, deg, M.SHOT.h);
      cv.set(traj(deg), 0, R); putAt(B, ld, R, 0, 0.1);
      setArrow(aR, B.P(0, M.SHOT.h, 0.15), V(Math.cos(deg * D2R), Math.sin(deg * D2R), 0).multiplyScalar(2.2));
    });
  }

  // ---------- center of mass: a Fosbury flop, the center of mass passing under the bar ----------
  {
    const X = ST.com, U2 = 2, BY = M.FLOP.bar * U2;
    slab(root, 22, 0.2, 7, [X, -0.1, 0], { pal: 'base', name: "Mặt đất" });
    const bz = asm('bar', root, { title: "Thanh", sub: `cao ${M.FLOP.bar} m, nhìn từ đầu xà` });
    stick(bz, V(X, BY, -3), V(X, BY, 3), 0.08, { pal: 'blue', name: "Thanh đòn" });
    for (const z of [-3, 3]) stick(bz, V(X, 0, z), V(X, BY + 0.6, z), 0.1, { pal: 'dark', name: "Cột đứng" });
    const jz = asm('arch', root, { title: "Người nhảy, uốn cong người", sub: "đầu, thân, đùi và cẳng chân thõng xuống hai bên xà" });
    const body = new THREE.Group(); jz.add(body);
    const r = M.FLOP.r * U2, cY = -M.ARC_COM * U2, pt = deg => V(r * Math.sin(deg * D2R), cY + r * Math.cos(deg * D2R), 0);
    stick(body, pt(85), pt(12), 0.36, { r2: 0.3, name: "Thân cây" }); ball(body, 0.3, pt(103).toArray(), { name: "Đầu" });
    for (const z of [-0.28, 0.28]) { const o = V(0, 0, z); stick(body, pt(12).add(o), pt(-42).add(o), 0.22, { r2: 0.16, name: "Đùi" }); stick(body, pt(-42).add(o), pt(-96).add(o), 0.15, { r2: 0.1, name: "Cẳng chân" }); stick(body, pt(80).add(o.clone().multiplyScalar(1.6)), pt(40).add(o.clone().multiplyScalar(1.6)), 0.12, { name: "Cánh tay" }); }
    const cz = asm('center', root, { title: "Khối tâm", sub: "điểm mà khối lượng cơ thể cân bằng quanh nó; nó đi theo một parabol trong không khí" });
    const cm = free(ball(cz, 0.2, [0, 0, 0], { pal: 'red', tone: 'hi', name: "Khối tâm", mat: RED }));
    const path = x => BY + (M.COM_Y - M.FLOP.bar) * U2 - 0.075 * (x - X) ** 2;
    tube(cz, Array.from({ length: 41 }, (_, i) => V(X - 4.2 + 8.4 * i / 40, path(X - 4.2 + 8.4 * i / 40), 0.6)), 0.03, { pal: 'red', tone: 'lo', name: "Quỹ đạo của khối tâm" });
    const sz = asm('stander', root, { title: "Đứng", sub: "khối tâm nằm ngay phía trước xương cùng, khoảng 55% chiều cao" });
    const S = rig(sz, { s: 0.9 }); S.pose({ hip: [X - 8, 2 * 0.9], arms: [[0.05, 0.1], [0.05, 0.1]] });
    ball(sz, 0.18, [X - 8 + 0.05, 2 * 0.9 + 0.35, 0.6], { pal: 'red', name: "Khối tâm" });
    let dx = 0;
    labels.push(mark('bar', () => V(X + 0.6, BY + 0.8, 3), "vec blue"), mark("đứng: khối tâm ở vùng hông", () => V(X - 8, -0.8, 1), 'tick'),
      live(() => Math.abs(dx) < 0.9 ? V(X, BY - 1.6, 1.4) : null, () => `khối tâm thấp hơn xà ${f(M.COM_BELOW * 100)} cm`, "vec red"),
      live(() => Math.abs(dx) >= 0.9 ? cm.position.clone().add(V(0, -0.8, 1)) : null, () => "khối tâm", "vec red"));
    ups.push(s => {
      const u = M.U(s, 'com'); dx = 4.2 * (2 * smooth(0.04, 0.9, u) - 1);
      const P = V(X + dx, path(X + dx), 0); body.position.copy(P); body.rotation.z = -0.55 * dx / 4.2; cm.position.copy(P).add(V(0, 0, 0.6));
      body.visible = cm.visible = u < 0.95;
    });
  }

  // ---------- HL: a tennis ball's bounces; the coefficient of restitution ----------
  {
    const X = ST.bounce, BX = X - 7;
    slab(root, 4, 0.3, 3, [BX, -0.15, 0], { pal: 'dark', name: "Bê tông" });
    const rz = asm('ruler', root, { title: "Thí nghiệm thả rơi", sub: `thả từ ${M.ITF.drop} cm; luật cho phép nảy lên ${M.ITF.lo}–${M.ITF.hi} cm` });
    stick(rz, V(BX - 1.6, 0, 0), V(BX - 1.6, 5.4, 0), 0.05, { pal: 'dark', name: "Thước" });
    for (const h of [M.BALL.drop, M.BALL.bounce]) stick(rz, V(BX - 1.9, h / 50, 0), V(BX - 0.6, h / 50, 0), 0.03, { pal: 'ink', name: `${h} cm` });
    const bz = asm('tennis', root, { title: "Quả bóng", sub: `e = ${f(M.E_BALL, 2)}: rời mặt đất với ${f(100 * M.E_BALL)}% tốc độ lúc chạm` });
    const bl = free(ball(bz, 0.3, [BX, 0, 0], { pal: 'red', name: "Quả bóng tennis", mat: RED }));
    const B = graphBoard(root, { at: [X - 3.6, -0.4, 0], x: [0, 3.8], y: [0, 2.6], unit: [3.3, 2], grid: [0.2, 0.2], ticks: [1, 0.5] });
    const hz = asm('heights', root, { title: "Độ cao theo thời gian", sub: "mỗi lần nảy đạt e² của lần trước" });
    const cv = liveCurve(B, hz, { pal: 'red', r: 0.05, n: 400, name: "Độ cao" }), hd = free(dot(hz, { r: 0.14, pal: 'red', name: "Hiện tại" }));
    const yAt = t => M.ballAt(t).y;
    let t = 0;
    labels.push(...B.tickLabels({ xName: "thời gian (s)", yName: "độ cao (m)" }), mark(`${M.BALL.drop} cm`, () => V(BX - 2.9, M.BALL.drop / 50, 0), 'tick'), mark(`${M.BALL.bounce} cm`, () => V(BX - 2.9, M.BALL.bounce / 50, 0), 'tick'),
      mark(`e = √(${M.BALL.bounce} / ${M.BALL.drop}) = ${f(M.E_BALL, 2)}`, () => B.P(1.9, 2.6).add(V(0, 0.8, 0)), 'board'),
      live(() => B.P(t, yAt(t)).add(V(0.6, 0.5, 0)), () => `bounce ${M.ballAt(t).n}`, "vec red"));
    ups.push(s => {
      t = M.B_TOTAL * 0.999 * smooth(0.04, 0.9, M.U(s, 'bounce'));
      bl.position.set(BX, 0.3 + yAt(t) * 2, 0.4); cv.visible = t > 0.02; if (cv.visible) cv.set(yAt, 0, t); putAt(B, hd, t, yAt(t), 0.1);
    });
  }

  // ---------- HL: friction on a sled: static up to its limit, then kinetic ----------
  {
    const X = ST.friction, GY = 5, FS = 0.006;
    const B = graphBoard(root, { at: [X - 8, -0.6, 0], x: [0, M.RUN.friction], y: [0, 400], unit: [1.35, 0.0095], grid: [1, 50], ticks: [2, 100] });
    const gz = asm('turf', root, { title: "Bề mặt", sub: `sân cỏ nhân tạo: μs ${M.SLED.us}, μk ${M.SLED.uk} (giả định)` });
    slab(gz, 20, 0.2, 3, [X, GY - 0.1, 0], { pal: 'base', name: "Sân cỏ" });
    const mat = fader('paper', 1);
    const sz = asm('sled', root, { title: "Xe trượt", sub: `${M.SLED.m} kg có tải; phản lực pháp tuyến ${f(M.SLED_R)} N` });
    const sled = free(slab(sz, 2.6, 1.3, 1.8, [0, 0, 0], { name: "Xe trượt", mat }));
    const pz = asm('push', root, { title: "Lực đẩy", sub: "lực của vận động viên tác dụng lên xe trượt" });
    const aP = arrow(pz, 'blue', { r: 0.1, head: 0.5, headR: 0.24, name: "Lực đẩy" });
    const cp = liveCurve(B, pz, { pal: 'blue', r: 0.05, name: "Lực đẩy" });
    const fz = asm('fric', root, { title: "Ma sát", sub: "cản trở sự trượt: ma sát nghỉ đến μs R, rồi ma sát trượt, μk R" });
    const aF = arrow(fz, 'red', { r: 0.1, head: 0.5, headR: 0.24, name: "Ma sát" });
    const cf = liveCurve(B, fz, { pal: 'red', r: 0.06, name: "Ma sát" });
    const lz = asm('limits', root, { title: "Các giới hạn", sub: "μs R, ma sát nghỉ lớn nhất có thể có; μk R, ma sát trượt" });
    curve(B, lz, () => M.F_SMAX, 0, M.RUN.friction, { pal: 'dark', r: 0.025, tone: 'lo', name: "Giới hạn tĩnh" }); curve(B, lz, () => M.F_K, 0, M.RUN.friction, { pal: 'dark', r: 0.025, tone: 'lo', name: "Ma sát động" });
    const T = M.RUN.friction;
    let u = 0;
    labels.push(...B.tickLabels({ xName: "thời gian (s)", yName: "lực (N)" }), mark(`μs R = ${f(M.F_SMAX)} N`, () => B.P(1.6, M.F_SMAX + 30), 'tick'), mark(`μk R = ${f(M.F_K)} N`, () => B.P(T - 2.6, M.F_K - 40), 'tick'),
      live(() => V(X, GY + 4.2, 0), () => M.slipAt(u) ? "trượt: ma sát động" : M.pushAt(u) > 1 ? "không chuyển động: ma sát nghỉ bằng lực đẩy" : "đứng yên", 'board'),
      live(() => sled.position.clone().add(V(-3.2, 0.9, 1)), () => `đẩy ${f(M.pushAt(u))} N`, "vec blue"), live(() => sled.position.clone().add(V(-0.4, -1.3, 1.2)), () => `ma sát ${f(M.frictionAt(u))} N`, "vec red"));
    ups.push(s => {
      u = M.U(s, 'friction'); const o = smooth(0, 0.03, u) * (1 - smooth(0.95, 0.99, u)); setOp(mat, o);
      sled.position.set(X - 2 + 4 * M.sledX(u), GY + 0.65, 0); sled.visible = o > 0.01;
      setArrow(aP, sled.position.clone().add(V(-1.3 - FS * M.pushAt(u), 0.2, 1)), V(FS * M.pushAt(u), 0, 0), o);
      setArrow(aF, sled.position.clone().add(V(0.4, -0.6, 1.1)), V(-FS * M.frictionAt(u), 0, 0), o);
      const tt = T * u; cp.visible = cf.visible = tt > 0.05; if (cp.visible) { cp.set(x => M.pushAt(x / T), 0, tt); cf.set(x => M.frictionAt(x / T), 0, tt); }
    });
  }

  // ---------- HL: work, energy and power in the squat jump ----------
  {
    const X = ST.work, K = 0.008, BX = X + 2.5;
    slab(root, 18, 0.3, 4, [X, -0.15, 0], { pal: 'base', name: "Mặt đất" });
    const az = asm('wjumper', root, { title: "Người nhảy", sub: `cũng cú nhảy squat ${M.JUMP.m} kg đó` });
    const R = rig(az, { s: 1 }), pose = jumpRig(X - 5, 'work', R);
    const bar = (key, title, sub, pal, i) => { const g = asm(key, root, { title, sub }); const m = free(slab(g, 1.5, 1, 1.2, [BX + 2.3 * i, 0.5, 0], { pal, name: title })); return m; };
    const bW = bar('workdone', "Công thực hiện bởi lực đẩy", "lực × quãng đường hông nâng lên khi đẩy", 'red', 0), bK = bar('ke', "Động năng", '½mv²', 'blue', 1), bP = bar('pe', "Thế năng thu được", "mgh, tính từ đáy của động tác squat", 'amber', 2);
    let e = { W: 0, KE: 0, PE: 0 }, j = M.jumpAt(0);
    const set = (m, v) => { m.scale.y = Math.max(v * K, 0.001); m.position.y = Math.max(v * K, 0.001) / 2; m.visible = v > 0.5; };
    labels.push(...[['W', 0, "vec red"], ['KE', 1, "vec blue"], ['PE', 2, 'tick']].map(([k, i, c]) => live(() => V(BX + 2.3 * i, e[k] * K + 0.6, 0.8), () => e[k] > 0.5 ? `${f(e[k])} J` : '', c)),
      mark("công đã thực hiện", () => V(BX, -0.8, 1), 'tick'), mark('kinetic', () => V(BX + 2.3, -0.8, 1), 'tick'), mark('potential', () => V(BX + 4.6, -0.8, 1), 'tick'),
      live(() => V(X, 9.4, 0), () => j.key === 'push' ? `đang đẩy: công suất = ${f(M.JUMP.F)} N × ${f(j.v, 2)} m/s = ${f(M.JUMP.F * j.v)} W` : j.name, 'board'));
    ups.push(s => {
      ({ j } = pose(s));
      if (j.key === 'push') { const d = j.y + M.J_D; e = { W: M.JUMP.F * d, KE: 0.5 * M.JUMP.m * j.v ** 2, PE: M.J_W * d }; }
      else if (j.key === 'flight') e = { W: M.W_PUSH, KE: 0.5 * M.JUMP.m * j.v ** 2, PE: M.J_W * (M.J_D + j.y) };
      else e = { W: 0, KE: 0, PE: 0 };
      set(bW, e.W); set(bK, e.KE); set(bP, e.PE);
    });
  }

  // ---------- B.2.2 drag on a cyclist: it grows with the square of speed ----------
  {
    const X = ST.drag, BXL = X - 9;
    const B = graphBoard(root, { at: [X - 2.4, -0.6, 0], x: [0, M.VMAX_G], y: [0, 70], unit: [0.9, 0.08], grid: [1, 10], ticks: [4, 20] });
    const cz = asm('cyclist', root, { title: "Người đạp xe", sub: "cúi thấp ở đoạn xuống dốc: diện tích cản phía trước nhỏ hơn" });
    const R = rig(cz, { s: 1 });
    const bk = asm('bike', root, { title: "Chiếc xe đạp", sub: "bánh xe quay theo tốc độ" });
    const WR = 0.9, w1 = V(BXL - 1.9, WR, 0), w2 = V(BXL + 1.9, WR, 0), crank = V(BXL, WR, 0), saddle = [BXL - 0.6, 2.25], bars = [BXL + 1.6, 2.3];
    const spokes = [w1, w2].map((c, i) => { part(bk, new THREE.TorusGeometry(WR, 0.06, 10, 48), { pal: 'dark', name: "Bánh xe", pos: c.toArray() }); const sp = free(stick(bk, V(0, -WR, 0), V(0, WR, 0), 0.03, { pal: 'dark', tone: 'lo', name: "Nan hoa" })); return [sp, c]; });
    for (const [a, b] of [[w1, crank], [crank, V(...saddle, 0)], [V(...saddle, 0), w1], [crank, V(...bars, 0)], [V(...bars, 0), w2], [V(...saddle, 0), V(...bars, 0)]]) stick(bk, a, b, 0.07, { pal: 'ink', name: "Khung cửa" });
    const dz = asm('dragf', root, { title: "Lực cản", sub: "không khí cản chuyển động: ½ρv²C<sub>D</sub>A" });
    const aD = arrow(dz, 'red', { r: 0.1, head: 0.5, headR: 0.24, name: "Lực cản" });
    const cT = curve(B, dz, v => M.dragOf(M.CDA.tuck, v), 0, M.VMAX_G, { pal: 'red', r: 0.05, name: "Lực cản, khi cúi người" }), dT = free(dot(dz, { r: 0.16, pal: 'red', name: "Hiện tại, khi cúi người" }));
    const uz = asm('upright', root, { title: "Ngồi thẳng lưng", sub: `C<sub>D</sub>A ${M.CDA.upright} m² so với ${M.CDA.tuck} m² khi cúi thấp` });
    curve(B, uz, v => M.dragOf(M.CDA.upright, v), 0, M.VMAX_G, { pal: 'dark', r: 0.035, name: "Lực cản, khi ngồi thẳng" }); const dU = free(dot(uz, { r: 0.12, pal: 'dark', name: "Hiện tại, khi ngồi thẳng" }));
    const vz = asm('speed', root, { title: "Vận tốc", sub: "tốc độ của người đạp xe trong không khí đứng yên" });
    const aV = arrow(vz, 'blue', { r: 0.08, head: 0.45, headR: 0.2, name: "Vận tốc" });
    const air = swarm(dz, TOKEN, 24, { pal: 'dark', tone: 'lo', name: "Không khí", o: [BXL, 2.5, 0], r: 8 });
    let v = 0, F = 0;
    // the crank and the air both advance with distance (the integral of speed), whole turns per loop
    const dist = u => u - Math.sin(TAU * u) / TAU;
    labels.push(...B.tickLabels({ xName: "tốc độ (m/s)", yName: "lực cản (N)" }), mark('tucked', () => B.P(15, M.dragOf(M.CDA.tuck, 15)).add(V(0.4, -0.9, 0)), "vec red"), mark('upright', () => B.P(13.4, M.dragOf(M.CDA.upright, 13.4)).add(V(-1.6, 0.6, 0)), 'tick'),
      live(() => V(BXL - 3.6, 4.6, 1), () => `lực cản ${f(F, 1)} N`, "vec red"), live(() => V(BXL + 2.8, 4.8, 1), () => `${f(v, 1)} m/s`, "vec blue"));
    ups.push(s => {
      const u = M.U(s, 'drag'); v = M.rideV(u); F = M.dragOf(M.CDA.tuck, v); const d = dist(u);
      const ca = -TAU * 16 * d, ped = [0, 1].map(i => [crank.x + 0.4 * Math.cos(ca + Math.PI * i), crank.y + 0.4 * Math.sin(ca + Math.PI * i)]);
      const hip = [saddle[0], saddle[1] + 0.15], lean = 1.2, sh = [hip[0] + 1.3 * Math.sin(lean), hip[1] + 1.3 * Math.cos(lean)];
      const knee = ped.map(p => reach(hip, p, 1, 1, 1)), elbow = reach(sh, bars, 0.72, 0.68, -1);
      R.place({ hip, sh, head: [sh[0] + 0.45 * Math.sin(lean - 0.3), sh[1] + 0.45 * Math.cos(lean - 0.3)], limbs: [0, 1].map(i => ({ knee: knee[i], ankle: ped[i], elbow, hand: bars })) });
      spokes.forEach(([m, c]) => { m.position.copy(c); m.rotation.z = -TAU * 24 * d; });
      setArrow(aD, V(BXL - 1.2, 3.4, 1), V(-0.075 * F, 0, 0)); setArrow(aV, V(BXL + 1.2, 4.1, 1), V(0.2 * v, 0, 0));
      putAt(B, dT, v, F, 0.1); putAt(B, dU, v, M.dragOf(M.CDA.upright, v), 0.1);
      air.begin(); for (let i = 0; i < 24; i++) { const ph = frac(i * 0.618 + 10 * d), x = BXL + 5 - 10 * ph; air.put(x, 0.6 + (i % 6) * 0.8, -1.2 + (i % 4) * 0.8, ends(ph, 0.15)); } air.end();
    });
  }

  // ---------- HL: the Magnus effect bending a free kick around the wall, seen from above ----------
  {
    const X = ST.magnus, BY = 3.8;
    const B = graphBoard(root, { at: [X - 9.5, BY, 0], x: [-1, 27], y: [-5.5, 2.5], unit: 0.68, grid: [1, 1], ticks: [5, 2] });
    const wz = asm('wall', root, { title: "Bức tường", sub: `hàng rào cách bóng ${M.WALL} m` });
    for (let i = 0; i < 4; i++) part(wz, cyl(0.3, 0.6, 20), { pal: 'dark', name: "Defender", pos: B.P(M.WALL, -0.3 + 0.55 * i, 0.3).toArray(), rot: [Math.PI / 2, 0, 0] });
    const gz = asm('goal', root, { title: "Mục tiêu", sub: "rộng 7.32 m" });
    for (const y of [-M.GOAL_HALF, M.GOAL_HALF]) part(gz, cyl(0.12, 0.8, 16), { pal: 'blue', name: "Cột", pos: B.P(25, y, 0.4).toArray(), rot: [Math.PI / 2, 0, 0] });
    stick(gz, B.P(25, -M.GOAL_HALF, 0.15), B.P(25, M.GOAL_HALF, 0.15), 0.05, { pal: 'blue', name: "Vạch đích" });
    const sz = asm('straight', root, { title: "Không xoáy", sub: `bóng sẽ đi thẳng và trượt ${f(M.K_BEND - M.GOAL_HALF, 1)} m` });
    setRod(rod(sz, { pal: 'dark', r: 0.03, tone: 'lo', name: "Lối đi thẳng" }), B.P(0, 0, 0.05), B.P(25, -M.K_BEND, 0.05));
    const kz = asm('kick', root, { title: "Quả bóng đang xoáy", sub: "xoáy ngang: không khí bị lệch về một phía, bóng bị đẩy sang phía kia" });
    const kp = x => { const t = x / M.KICK.v; return M.kickAt(t).y; };
    curve(B, kz, kp, 0, 25, { pal: 'red', r: 0.03, tone: 'lo', name: "Đường bay cong" });
    const bG = new THREE.Group(); kz.add(bG);
    ball(bG, 0.3, [0, 0, 0], { pal: 'paper', name: "Quả bóng" }); const seam = part(bG, new THREE.TorusGeometry(0.31, 0.035, 8, 40), { pal: 'ink', name: "Đường khâu" }); seam.rotation.x = Math.PI / 2;
    const mz = asm('magnusf', root, { title: "Lực Magnus", sub: `khoảng ${f(M.K_F, 1)} N, vuông góc với quỹ đạo của bóng` });
    const aM = arrow(mz, 'red', { r: 0.08, head: 0.45, headR: 0.2, name: "Lực Magnus" });
    const vz = asm('kvel', root, { title: "Vận tốc", sub: `${M.KICK.v} m/s` });
    const aV = arrow(vz, 'blue', { r: 0.07, head: 0.4, headR: 0.18, name: "Vận tốc" });
    let t = 0, p = M.kickAt(0);
    labels.push(...B.tickLabels({ xName: "quãng đường (m)", yName: "ngang sông (m)" }), mark('wall', () => B.P(M.WALL, 2.3), 'tick'), mark('goal', () => B.P(25, 2.6), "vec blue"),
      mark("không xoáy", () => B.P(22, -M.K_BEND * 22 / 25 - 0.9), 'tick'), mark("nhìn từ trên xuống", () => B.P(13, 3.8), 'board'),
      live(() => t > 0.02 ? B.P(p.x, p.y).add(V(0.2, 1.4, 0.4)) : null, () => `cong lệch ${f(M.K_BEND * (t / M.K_T) ** 2, 1)} m so với đường thẳng`, "vec red"));
    ups.push(s => {
      const u = M.U(s, 'magnus'); t = M.K_T * smooth(0.06, 0.82, u); p = M.kickAt(t);
      bG.visible = u < 0.95; bG.position.copy(B.P(p.x, p.y, 0.35)); bG.rotation.z = TAU * 8 * u;
      const vel = V(M.KICK.v, p.vy, 0).normalize(), o = bG.visible ? 1 : 0;
      setArrow(aV, B.P(p.x, p.y, 0.6), vel.clone().multiplyScalar(2.2), o); setArrow(aM, B.P(p.x, p.y, 0.6), V(-vel.y, vel.x, 0).multiplyScalar(1.5), o);
    });
  }

  // ---------- B.2.3 movement analysis: a countermovement jump on a force plate ----------
  {
    const X = ST.analysis, PX = X - 7.6;
    const B = graphBoard(root, { at: [X - 4, -0.5, 0], x: [0, 2.1], y: [0, 4], unit: [7.4, 1.25], grid: [0.1, 0.25], ticks: [0.5, 1] });
    const pz = asm('plate', root, { title: "Bàn đo lực", sub: "đo phản lực thẳng đứng của mặt đất, một nghìn lần mỗi giây" });
    slab(pz, 3.2, 0.25, 2.4, [PX, 0.12, 0], { pal: 'blue', name: "Bàn đo lực" }); slab(root, 6, 0.1, 3, [PX, -0.05, 0], { pal: 'base', name: "Sàn" });
    const jz = asm('cmjumper', root, { title: "Người nhảy", sub: `${M.CMJ.m} kg: hạ người, rồi đẩy lên` });
    const R = rig(jz, { s: 0.9 });
    const tz = asm('trace', root, { title: "Đồ thị lực–thời gian", sub: "lực tính theo trọng lượng cơ thể; diện tích phía trên trọng lượng cơ thể là xung lượng tổng hợp" });
    const cv = liveCurve(B, tz, { pal: 'red', r: 0.05, n: 300, name: "Lực" }), hd = free(dot(tz, { r: 0.12, pal: 'red', name: "Hiện tại" }));
    const ph = region(B, tz, { pal: 'blue', opacity: 0.14, name: "Giai đoạn hiện tại" });
    const bw = asm('bodyweight', root, { title: "Trọng lượng cơ thể", sub: `${f(M.CMJ_W)} N: trên đường này vận động viên tăng tốc lên, dưới nó thì xuống` });
    curve(B, bw, () => 1, 0, 2.1, { pal: 'dark', r: 0.03, tone: 'lo', name: "Trọng lượng cơ thể" });
    let t = 0;
    labels.push(...B.tickLabels({ xName: "thời gian (s)", yName: "lực (× trọng lượng cơ thể)" }), mark("trọng lượng cơ thể", () => B.P(0.05, 1.15), 'tick'),
      live(() => B.P(1.05, 4).add(V(0, 0.8, 0)), () => M.phaseAt(t).name, 'board'),
      mark(`vận tốc rời đất ${f(M.CMJ_V, 2)} m/s → nhảy cao ${f(100 * M.CMJ_H)} cm`, () => B.P(1.3, 3.2), "vec red"));
    ups.push(s => {
      t = M.PLATE_SPAN * 0.999 * smooth(0.03, 0.9, M.U(s, 'analysis'));
      const tc = Math.min(t, 2.1); cv.visible = tc > 0.01; if (cv.visible) cv.set(M.forceBW, 0, tc); putAt(B, hd, tc, M.forceBW(tc), 0.1);
      const p = M.phaseAt(t); ph.visible = t > p.from + 0.005; if (ph.visible) ph.set(() => 0, () => 4, p.from, Math.min(t, p.to, 2.1));
      const yU = M.cmjY(t) * UM * 0.9, key = p.key;
      if (yU < 0.05 && key !== 'flight') { const th = squat(Math.max(-yU, 0), 0.9), arm = key === 'unweight' || key === 'brake' ? -0.9 : key === 'propel' ? 2.2 : 0.1;
        R.pose({ hip: [PX - 0.1 * Math.sin(th), 0.25 + 1.8 + Math.min(yU, 0)], lean: 0.6 * th, legs: [[th, 2 * th], [th, 2 * th]], arms: [[arm, 0.3], [arm, 0.3]] }); }
      else R.pose({ hip: [PX, 0.25 + 1.8 + yU], lean: 0.05, legs: [[0.02, 0.05], [0.02, 0.05]], arms: [[2.6, 0.2], [2.6, 0.2]] });
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
