// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Glands, cells and the pituitary as paper solids (../body.js); the glucose and cycle curves on graph paper (the
// calculus kit). Colour code: red is what the page is about (the gland lit, the hormone, glucose, LH, the lining);
// blue the second thing (receptors and second messengers, posterior pituitary paths, feedback, the normal range,
// progesterone). Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, setArrow, arrow, shadeMat } from '../engine/parts.js';
import { graphBoard, curve, liveCurve, dot, rod, setRod, putAt } from '../kit.js';
import { V, lerp, smooth, frac, ends, mark, live, slab, ball, stick, tube, fader, cut, arcPoly, swarm, along, person, TOKEN } from '../body.js';
import * as M from './model.js';

export const ST = { glands: 0, receptors: 40, pituitary: 76, thyroid: 110, glucose: 146, adrenal: 184, cycle: 218, fert: 258 };

const T1 = V();
const meshes = g => { const out = []; g.traverse(o => { if (o.isMesh && !o.isInstancedMesh) out.push(o); }); return out; };
function lighter(groups, RED) {
  const mats = groups.map(l => l.map(m => m.material));
  return k => groups.forEach((l, i) => l.forEach((m, j) => { m.material = i === k ? RED : mats[i][j]; }));
}
const still = m => { m.userData.home = null; return m; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  const RED = shadeMat('red');

  // ---------- opener: the endocrine glands on a see-through body, lit in turn ----------
  {
    const X = ST.glands;
    const bd = asm('bodyE', root, { title: "Cơ thể", sub: "vẽ trong suốt" });
    person(bd, { pos: [X, 0, 0], mat: fader('paper', 0.3) });
    const by = {}; const g = k => by[k] || (by[k] = asm(k, root, { title: M.GLANDS.find(q => q.key === k).name, sub: M.GLANDS.find(q => q.key === k).makes }));
    const at = k => M.GLANDS.find(q => q.key === k).at, P = (k, dx = 0, dy = 0, dz = 0) => [X + at(k)[0] + dx, at(k)[1] + dy, at(k)[2] + dz];
    ball(g('hypothalamusE'), 0.2, P('hypothalamusE', -0.05), { name: "Vùng dưới đồi", s: [1.3, 0.8, 1] });
    ball(g('pituitaryE'), 0.13, P('pituitaryE'), { name: "Tuyến yên" });
    ball(g('pineal'), 0.09, P('pineal'), { name: "Tuyến tùng" });
    for (const s of [-1, 1]) ball(g('thyroidE'), 0.13, P('thyroidE', 0.15 * s), { name: "Thùy tuyến giáp", s: [0.8, 1.4, 0.7] });
    for (const s of [-1, 1]) for (const dy of [-0.1, 0.1]) ball(g('parathyroid'), 0.055, P('parathyroid', 0.17 * s, dy), { name: "Tuyến cận giáp" });
    ball(g('thymus'), 0.24, P('thymus'), { name: "Tuyến ức", s: [1, 1.3, 0.5] });
    for (const s of [-1, 1]) ball(g('adrenalE'), 0.16, [X + at('adrenalE')[0] * s, at('adrenalE')[1], at('adrenalE')[2]], { name: "Tuyến thượng thận", s: [1.1, 0.7, 0.8] });
    ball(g('pancreasE'), 0.22, P('pancreasE'), { name: "Tụy", s: [3, 0.6, 0.7] });
    for (const s of [-1, 1]) ball(g('gonads'), 0.15, [X + at('gonads')[0] * s, at('gonads')[1], at('gonads')[2]], { name: "Buồng trứng", s: [1.3, 0.8, 0.8] });
    const light = lighter(M.GLANDS.map(q => meshes(by[q.key])), RED);
    let k = 0;
    labels.push(live(() => { const a = M.GLANDS[k].at; return V(X + a[0] + (a[0] ? 0.9 : 1.1), a[1] + 0.15, 0.6); }, () => M.GLANDS[k].name.toLowerCase(), "vec red"),
      live(() => V(X - 2.5, 10.2, 0), () => `${M.GLANDS[k].makes}`, 'board'));
    ups.push(s => { k = M.cycle(s, 'glands', M.GLANDS.length).k; light(k); });
  }

  // ---------- 5.1 how hormones act: a surface receptor and second messenger; a steroid inside ----------
  {
    const X = ST.receptors, L = V(X - 4, 4, 0), R = V(X + 4, 4, 0), r = 2.5;
    const cl = asm('cellsR', root, { title: "Tế bào đích", sub: "chỉ những tế bào có thụ thể phù hợp mới đáp ứng" });
    for (const c of [L, R]) { ball(cl, r, c.toArray(), { name: "Tế bào đích", mat: fader('paper', 0.3) }); ball(cl, 0.75, [c.x, c.y - 0.6, 0], { pal: 'base', name: "Hạt nhân" }); }
    const rc = asm('surfaceR', root, { title: "Thụ thể bề mặt", sub: "các hormone tan trong nước (peptide, epinephrine) gắn bên ngoài tế bào" });
    slab(rc, 0.5, 0.8, 0.5, [L.x, L.y + r, 0], { pal: 'blue', name: "Thụ thể màng" });
    const ic = asm('innerR', root, { title: "Thụ thể nội bào", sub: "các hormone tan trong lipid (steroid, hormone tuyến giáp) gắn bên trong" });
    ball(ic, 0.28, [R.x, R.y - 0.6, 0.7], { pal: 'blue', name: "Thụ thể nội bào" });
    const hm = asm('hormoneR', root, { title: "Hormone", sub: "một peptide (trái) và một steroid (phải)" });
    const pep = still(ball(hm, 0.26, [0, 0, 0], { pal: 'red', name: "Hormone peptide" })), ste = still(ball(hm, 0.22, [0, 0, 0], { pal: 'red', name: "Hormone steroid" }));
    const sm = asm('cAMP', root, { title: "Chất truyền tin thứ hai (cAMP)", sub: "mang tín hiệu từ thụ thể vào trong tế bào" });
    const msg = swarm(sm, TOKEN, 6, { pal: 'blue', tone: 'hi', name: "cAMP", o: L.toArray(), r: 4 });
    let u = 0;
    labels.push(mark('water-soluble', () => V(L.x - 1.6, L.y + r + 2.4, 0), 'tick'), mark('lipid-soluble', () => V(R.x - 1.4, R.y + r + 2.4, 0), 'tick'),
      mark('receptor', () => V(L.x + 0.6, L.y + r + 0.4, 0.3), "vec blue"), mark('cAMP', () => V(L.x + 1.3, L.y + 0.4, 0.5), "vec blue"), mark('receptor', () => V(R.x + 0.6, R.y - 0.3, 0.8), "vec blue"),
      live(() => V(X - 3.6, 10.2, 0), () => M.recStep(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'receptors'); const a = Math.min(u / 0.5, 1), b = Math.max((u - 0.5) / 0.5, 0);
      pep.position.set(L.x, lerp(L.y + r + 3, L.y + r + 0.55, smooth(0, 0.35, a)), 0); pep.visible = u < 0.5;
      msg.begin(); for (let j = 0; j < 6; j++) { const f = smooth(0.45 + j * 0.05, 0.95, a), ang = j * 1.05; msg.put(L.x + Math.cos(ang) * 1.6 * f, L.y + r - 0.5 - 1.6 * f + Math.sin(ang) * 0.6 * f, 0.6, u < 0.5 ? f : 0); } msg.end();
      ste.visible = u >= 0.5; ste.position.set(R.x + lerp(0, 0.15, b), lerp(R.y + r + 3, R.y - 0.25, smooth(0, 0.6, b)), lerp(0, 0.7, smooth(0.4, 0.6, b)));
    });
  }

  // ---------- 5.2 the hypothalamus and pituitary ----------
  {
    const X = ST.pituitary;
    const hy = asm('hypo', root, { title: "Vùng dưới đồi", sub: "tạo các hormone giải phóng, cùng ADH và oxytocin" });
    ball(hy, 1.4, [X, 7.2, 0], { name: "Vùng dưới đồi", s: [1.5, 0.7, 0.8] });
    stick(hy, V(X + 0.2, 6.1, 0), V(X + 0.35, 4.2, 0), 0.32, { name: "Phễu tuyến yên (cuống)" });
    const an = asm('anterior', root, { title: "Tuyến yên trước", sub: "mô tuyến: tự tạo hormone của mình khi các hormone giải phóng đến" });
    ball(an, 1.25, [X - 0.9, 3.0, 0], { name: "Tuyến yên trước", s: [1, 0.9, 0.9] });
    tube(an, [V(X - 1.4, 6.4, 0.4), V(X - 1.1, 5.2, 0.4), V(X - 0.9, 4.1, 0.4)], 0.09, { pal: 'red', name: "Mạch cửa" });
    const po = asm('posterior', root, { title: "Tuyến yên sau", sub: "mô thần kinh: dự trữ và giải phóng ADH và oxytocin" });
    ball(po, 0.95, [X + 1.45, 3.1, 0], { name: "Tuyến yên sau" });
    const AX = [V(X + 0.9, 7.4, 0.3), V(X + 0.5, 5.4, 0.3), V(X + 1.35, 3.5, 0.3)];
    tube(po, AX, 0.07, { pal: 'blue', name: "Sợi trục tiết thần kinh" });
    const PV = [V(X - 1.4, 6.4, 0.6), V(X - 1.1, 5.2, 0.6), V(X - 0.9, 4.1, 0.6)];
    const hz = asm('pitH', root, { title: "Hormone", sub: "các hormone giải phóng đi xuống theo mạch cửa (đỏ); ADH và oxytocin đi xuống theo sợi trục (xanh)" });
    const rh = swarm(hz, TOKEN, 3, { pal: 'red', tone: 'hi', name: "Hormone giải phóng", o: [X, 5, 0], r: 4 }), nh = swarm(hz, TOKEN, 3, { pal: 'blue', tone: 'hi', name: "ADH hoặc oxytocin", o: [X, 5, 0], r: 4 });
    const outA = swarm(hz, TOKEN, 4, { pal: 'red', tone: 'hi', name: "Hormone của tuyến yên trước", o: [X, 1, 0], r: 4 }), outP = swarm(hz, TOKEN, 3, { pal: 'blue', tone: 'hi', name: "Hormone của tuyến yên sau", o: [X, 1, 0], r: 4 });
    const light = lighter([meshes(an), meshes(po)], RED);
    let k = 0;
    labels.push(mark('hypothalamus', () => V(X - 3.3, 8.6, 0), 'tick'), mark('anterior', () => V(X - 3.4, 3.6, 0), "vec red"), mark('posterior', () => V(X + 2.6, 3.9, 0), "vec blue"),
      mark("mạch cửa", () => V(X - 3.6, 5.4, 0), 'tick'), mark('axons', () => V(X + 1.4, 5.6, 0), 'tick'),
      live(() => V(X - 3, 10.2, 0), () => k ? "thùy sau: ADH và oxytocin đi xuống theo sợi trục" : "thùy trước: các hormone giải phóng đến trong máu cửa", 'board'));
    ups.push(s => {
      const c = M.cycle(s, 'pituitary', 2); k = c.k; light(k); const t = M.clk(s, 'pituitary');
      rh.begin(); nh.begin(); outA.begin(); outP.begin();
      for (let j = 0; j < 3; j++) { const f = frac(t / 2 + j / 3); along(PV, f, T1); rh.put(T1.x, T1.y, T1.z, k === 0 ? ends(f, 0.1) : 0); along(AX, f, T1); nh.put(T1.x, T1.y, T1.z + 0.1, k === 1 ? ends(f, 0.1) : 0); }
      for (let j = 0; j < 4; j++) { const f = frac(t / 2 + j / 4); outA.put(X - 0.9 + (j - 1.5) * 0.4, lerp(2.2, -0.4, f), 0.8, k === 0 ? ends(f, 0.12) : 0); }
      for (let j = 0; j < 3; j++) { const f = frac(t / 2 + j / 3); outP.put(X + 1.45 + (j - 1) * 0.35, lerp(2.4, -0.4, f), 0.8, k === 1 ? ends(f, 0.12) : 0); }
      rh.end(); nh.end(); outA.end(); outP.end();
    });
  }

  // ---------- 5.3 negative feedback: hypothalamus → pituitary → thyroid → body, and back ----------
  {
    const X = ST.thyroid, CX = X - 2, Y = [8.6, 6.0, 3.4, 0.8];
    const nd = asm('axisT', root, { title: "Trục tuyến giáp", sub: "vùng dưới đồi → tuyến yên trước → tuyến giáp → tế bào cơ thể" });
    ball(nd, 0.9, [CX, Y[0], 0], { name: "Vùng dưới đồi", s: [1.5, 0.8, 0.8] });
    ball(nd, 0.6, [CX, Y[1], 0], { name: "Tuyến yên trước" });
    const th = asm('thyroidT', root, { title: "Tuyến giáp", sub: "tạo T₄ và T₃ từ iodine; T₄ được tạo nhiều hơn hẳn, T₃ mạnh hơn" });
    for (const s of [-1, 1]) ball(th, 0.6, [CX + 0.6 * s, Y[2], 0], { name: "Thùy tuyến giáp", s: [0.8, 1.3, 0.6] });
    stick(th, V(CX - 0.5, Y[2] - 0.3, 0), V(CX + 0.5, Y[2] - 0.3, 0), 0.22, { name: "Eo tuyến giáp" });
    slab(nd, 4, 0.8, 1.2, [CX, Y[3], 0], { name: "Tế bào cơ thể" });
    const dn = asm('downT', root, { title: "Các hormone dọc theo trục", sub: "TRH, rồi TSH, rồi T₃ và T₄" });
    const arr = [0, 1, 2].map(i => { const a = arrow(dn, 'red', { name: M.AXIS_H[i] }); setArrow(a, V(CX, Y[i] - 0.95, 0.5), V(0, Y[i + 1] - Y[i] + 1.75, 0)); return a; });
    const fb = asm('feedbackT', root, { title: "Điều hòa ngược âm tính", sub: "T₃ và T₄ trong máu làm chậm sự giải phóng TRH và TSH" });
    const FB = [V(CX + 1.3, Y[2], 0), V(CX + 3.2, Y[1] - 0.5, 0), V(CX + 3.0, Y[0] - 0.4, 0), V(CX + 1.5, Y[0], 0)];
    tube(fb, FB, 0.06, { pal: 'blue', name: "Phản hồi" });
    const tk = swarm(dn, TOKEN, 9, { pal: 'red', tone: 'hi', name: "Hormone", o: [CX, 5, 0], r: 6 }), fk = swarm(fb, TOKEN, 3, { pal: 'blue', tone: 'hi', name: "T₃ và T₄", o: [CX, 5, 0], r: 6 });
    const lv = asm('levelT', root, { title: "Hormone tuyến giáp trong máu", sub: "nồng độ tương đối (minh họa)" });
    slab(lv, 1.2, 6, 0.3, [X + 4.6, 4.2, -0.1], { pal: 'board', name: "Cân" });
    const bar = still(slab(lv, 0.9, 1, 0.4, [X + 4.6, 1.2, 0], { pal: 'blue', name: "Mức" }));
    let lev = 0;
    labels.push(...M.AXIS.map((n, i) => mark(n.toLowerCase(), () => V(CX - 2.6, Y[i] + 0.9, 0), 'tick')), ...M.AXIS_H.map((h, i) => mark(h, () => V(CX + 0.35, (Y[i] + Y[i + 1]) / 2 + 0.1, 0.5), "vec red")),
      mark('feedback', () => V(CX + 3.4, Y[1] + 1.6, 0), "vec blue"), mark("nồng độ T₃, T₄", () => V(X + 3.6, 7.8, 0), 'tick'),
      live(() => V(CX - 2, 10.6, 0), () => lev > 0.55 ? "nồng độ cao: điều hòa ngược làm chậm TRH và TSH" : "nồng độ thấp: điều hòa ngược yếu, nhiều TRH và TSH hơn", 'board'));
    ups.push(s => {
      const u = M.U(s, 'thyroid'), t = M.clk(s, 'thyroid'), d = M.driveAt(u); lev = M.levelAt(u);
      bar.scale.y = 5.6 * lev; bar.position.y = 1.2 + 2.8 * lev;
      arr.forEach((a, i) => setArrow(a, V(CX, Y[i] - 0.95, 0.5), V(0, Y[i + 1] - Y[i] + 1.75, 0), d));
      tk.begin(); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const f = frac(t / 2 + j / 3); tk.put(CX - 0.35, lerp(Y[i] - 0.95, Y[i + 1] + 0.8, f), 0.5, ends(f, 0.12) * smooth(0.25, 0.6, d) * 1.2); } tk.end();
      fk.begin(); for (let j = 0; j < 3; j++) { const f = frac(t / 2 + j / 3); along(FB, f, T1); fk.put(T1.x, T1.y, T1.z + 0.1, ends(f, 0.1) * smooth(0.4, 0.75, lev) * 1.2); } fk.end();
    });
  }

  // ---------- 5.4 blood glucose after a meal: insulin and glucagon ----------
  {
    const X = ST.glucose, B = graphBoard(root, { at: [X - 5, -50 * 0.07, 0], x: [0, M.GLU.span], y: [50, 150], unit: [2, 0.07], grid: [1, 10], ticks: [1, 50], axes: false });
    const gl = asm('glucoseG', root, { title: "Đường huyết", sub: "mg/dL trong năm giờ, với một bữa ăn lúc nửa giờ (minh họa)" });
    const cv = liveCurve(B, gl, { pal: 'red', r: 0.05, name: "Đường huyết" });
    const hd = still(dot(gl, { r: 0.15, pal: 'red', name: "Hiện tại" }));
    const nr = asm('normalG', root, { title: "Khoảng bình thường lúc đói", sub: `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL` });
    for (const y of M.GLU.normal) setRod(rod(nr, { pal: 'blue', r: 0.025, name: "Khoảng bình thường" }), B.P(0, y, 0.02), B.P(M.GLU.span, y, 0.02));
    const pc = asm('islets', root, { title: "Các tiểu đảo tụy", sub: "tế bào beta tiết insulin; tế bào alpha tiết glucagon" });
    ball(pc, 0.7, [X - 2.6, 9.4, 0], { name: "Tiểu đảo", s: [1.6, 1, 0.8] });
    const ins = asm('insulin', root, { title: "Insulin", sub: "làm giảm glucose máu: tế bào hấp thụ nó; gan dự trữ nó dưới dạng glycogen" });
    const glc = asm('glucagon', root, { title: "Glucagon", sub: "làm tăng glucose máu: gan phân giải glycogen" });
    slab(pc, 0.9, 2.2, 0.2, [X + 1.2, 9.4, -0.15], { pal: 'board', name: "Cân" }); slab(pc, 0.9, 2.2, 0.2, [X + 3.4, 9.4, -0.15], { pal: 'board', name: "Cân" });
    const bi = still(slab(ins, 0.7, 1, 0.35, [X + 1.2, 8.3, 0], { pal: 'blue', name: "Insulin" })), bg = still(slab(glc, 0.7, 1, 0.35, [X + 3.4, 8.3, 0], { pal: 'dark', name: "Glucagon" }));
    let t = 0;
    labels.push(...[0, 1, 2, 3, 4, 5].map(x => mark(`${x}`, () => B.P(x, 50).add(V(0, -0.3, 0)), 'tick')), mark('hours', () => B.P(M.GLU.span, 50).add(V(0.9, -0.3, 0)), 'axis'),
      ...[50, 100, 150].map(y => mark(`${y}`, () => B.P(0, y).add(V(-0.5, 0, 0)), 'tick')), mark('mg/dL', () => B.P(0, 150).add(V(-0.4, 0.5, 0)), 'axis'),
      mark("khoảng bình thường lúc đói", () => B.P(3.4, 85), "vec blue"), mark('islet', () => V(X - 4.2, 10.6, 0), 'tick'),
      mark('insulin', () => V(X + 1.2, 10.9, 0), "vec blue"), mark('glucagon', () => V(X + 3.4, 10.9, 0), 'tick'),
      live(() => V(X - 5, 11.6, 0), () => M.gluSay(t).split(';')[0], 'board'));
    ups.push(s => {
      t = M.tGlu(M.U(s, 'glucose')); cv.visible = t > 0.05; if (cv.visible) cv.set(M.gluAt, 0, t); putAt(B, hd, t, M.gluAt(t), 0.08);
      const a = 0.05 + 2 * M.insulinAt(t), b = 0.05 + 2 * M.glucagonAt(t);
      bi.scale.y = a; bi.position.y = 8.3 + a / 2; bg.scale.y = b; bg.position.y = 8.3 + b / 2;
    });
  }

  // ---------- 5.5 the adrenal gland in section, outside in ----------
  {
    const X = ST.adrenal, Y0 = 4.1;
    const kd = asm('kidneyA', root, { title: "Thận", sub: "mỗi tuyến thượng thận nằm trên đỉnh một quả" });
    ball(kd, 1.8, [X, 1.6, 0], { name: "Thận", s: [0.8, 1.25, 0.6], mat: fader('paper', 0.5) });
    const by = {}; const g = k => by[k] || (by[k] = asm(k, root, { title: M.ZONES.find(z => z.key === k).name, sub: M.ZONES.find(z => z.key === k).makes }));
    const R = [[2.9, 3.3], [1.9, 2.9], [1.4, 1.9], [0.01, 1.4]];
    M.ZONES.forEach((z, i) => part(g(z.key), cut(arcPoly(R[i][0], R[i][1], 0, Math.PI, 40), 1.0 - 0.12 * i, 0.03), { name: z.name, pos: [X, Y0, 0.06 * i] }));
    const light = lighter(M.ZONES.map(z => meshes(by[z.key])), RED);
    let k = 0;
    const AT = [V(X + 4.1, Y0 + 2.4, 0.6), V(X + 4.1, Y0 + 1.4, 0.6), V(X + 4.1, Y0 + 0.6, 0.6), V(X + 4.1, Y0 - 0.2, 0.6)];
    labels.push(live(() => AT[k], () => M.ZONES[k].name.toLowerCase(), "vec red"), live(() => V(X - 3.5, 9.6, 0), () => M.ZONES[k].makes, 'board'),
      mark('cortex', () => V(X - 4.4, Y0 + 2.2, 0.6), 'tick'), mark('medulla', () => V(X - 1.0, Y0 + 0.3, 0.7), 'tick'), mark('kidney', () => V(X + 1.8, 0.8, 0), 'tick'));
    ups.push(s => { k = M.cycle(s, 'adrenal', M.ZONES.length).k; light(k); });
  }

  // ---------- 5.6 the 28-day ovarian and uterine cycle ----------
  {
    const X = ST.cycle, B = graphBoard(root, { at: [X - 5.9, -0.5, 0], x: [0, M.DAYS], y: [0, 1], unit: [0.42, 5], grid: [7, 0.25], ticks: [7, 1], axes: false });
    const hs = asm('hormonesC', root, { title: "Nồng độ hormone", sub: "tương đối, trong một chu kì 28 ngày (hình dạng minh họa)" });
    const lh = asm('lhC', root, { title: "LH", sub: "hormone hoàng thể hóa: đỉnh của nó kích hoạt rụng trứng" });
    curve(B, lh, M.LH, 0, M.DAYS, { pal: 'red', r: 0.05, name: "LH" });
    curve(B, hs, M.FSH, 0, M.DAYS, { pal: 'ink', r: 0.03, name: "FSH" });
    curve(B, hs, M.EST, 0, M.DAYS, { pal: 'dark', r: 0.04, name: "Estrogen" });
    const pr = asm('progC', root, { title: "Progesterone", sub: "từ hoàng thể: giữ lớp niêm mạc sẵn sàng" });
    curve(B, pr, M.PROG, 0, M.DAYS, { pal: 'blue', r: 0.05, name: "Progesterone" });
    const nw = still(rod(hs, { pal: 'dark', r: 0.03, name: "Hôm nay" }));
    const ov = asm('ovaryC', root, { title: "Buồng trứng", sub: "một nang trứng lớn lên, giải phóng trứng, và trở thành hoàng thể" });
    ball(ov, 1.4, [X - 3.4, 7.6, 0], { name: "Buồng trứng", s: [1.5, 1, 0.8], mat: fader('paper', 0.4) });
    const fol = still(ball(ov, 1, [X - 3.4, 7.6, 0.4], { name: "Nang trứng" })), cl = still(ball(ov, 1, [X - 3.4, 7.6, 0.4], { pal: 'base', name: "Hoàng thể" }));
    const egg = still(ball(ov, 0.16, [0, 0, 0], { pal: 'red', name: "Trứng" }));
    const ut = asm('liningC', root, { title: "Lớp niêm mạc tử cung (nội mạc tử cung)", sub: "bong ra khi hành kinh, được estrogen xây lại, được progesterone duy trì" });
    slab(ut, 6, 0.3, 0.8, [X + 2.6, 7.0, 0], { name: "Thành tử cung" });
    const lin = still(slab(ut, 6, 1, 0.8, [X + 2.6, 7.4, 0], { pal: 'red', name: "Lớp niêm mạc" }));
    let d = 0;
    labels.push(...[0, 7, 14, 21, 28].map(x => mark(`${x}`, () => B.P(x, 0).add(V(0, -0.3, 0)), 'tick')), mark('day', () => B.P(M.DAYS, 0).add(V(0.7, -0.3, 0)), 'axis'),
      mark('LH', () => B.P(15.2, 0.92), "vec red"), mark('FSH', () => B.P(3, 0.42), 'tick'), mark('estrogen', () => B.P(9.2, 0.62), 'tick'), mark('progesterone', () => B.P(23.5, 0.74), "vec blue"),
      mark('ovary', () => V(X - 5.9, 9.2, 0), 'tick'), mark("lớp niêm mạc tử cung", () => V(X + 0.2, 9.0, 0), "vec red"),
      live(() => V(X - 5.9, 11.2, 0), () => `ngày ${Math.min(Math.floor(d) + 1, M.DAYS)}: ${M.phase(d)}`, 'board'));
    ups.push(s => {
      d = M.dayAt(M.U(s, 'cycle')); setRod(nw, B.P(d, 0, 0.05), B.P(d, 1, 0.05));
      const gF = d < M.OVULATE ? lerp(0.25, 0.75, smooth(1, M.OVULATE, d)) : 0, gC = d >= M.OVULATE ? 0.75 * (1 - smooth(22, 28, d)) : 0;
      fol.visible = gF > 0; fol.scale.setScalar(gF + 1e-3); cl.visible = gC > 0.02; cl.scale.setScalar(gC + 1e-3);
      const e = smooth(M.OVULATE, M.OVULATE + 4, d); egg.visible = d >= M.OVULATE && d < M.OVULATE + 4; egg.position.set(X - 2.6 + 2.6 * e, 7.6 + 0.8 * Math.sin(Math.PI * e), 0.8);
      const h = M.lining(d) * 1.4; lin.scale.y = h; lin.position.y = 7.15 + h / 2;
    });
  }

  // ---------- 5.7 fertilization and cleavage ----------
  {
    const X = ST.fert, C = V(X + 1.5, 4, 0);
    const eg = asm('eggF', root, { title: "Trứng (noãn bào)", sub: `${M.CHROMO.gamete} nhiễm sắc thể; có một lớp vỏ (màng trong suốt) bao quanh` });
    ball(eg, 2.1, C.toArray(), { name: "Màng trong suốt", mat: fader('paper', 0.22) });
    const big = still(ball(eg, 1.8, C.toArray(), { name: "Trứng" }));
    const sp = asm('spermF', root, { title: "Tinh trùng", sub: `mỗi tinh trùng mang ${M.CHROMO.gamete} nhiễm sắc thể; một tinh trùng thụ tinh cho trứng` });
    const heads = swarm(sp, TOKEN, 7, { pal: 'blue', tone: 'hi', name: "Tinh trùng", o: C.toArray(), r: 9 });
    const zy = asm('zygoteF', root, { title: "Hợp tử và phân cắt", sub: `${M.CHROMO.zygote} nhiễm sắc thể; phân chia mà không lớn lên: 2, 4, 8 tế bào, một phôi dâu` });
    const cells = Array.from({ length: 8 }, () => still(ball(zy, 1, C.toArray(), { pal: 'red', name: "Tế bào (phôi bào)" })));
    const POS = { 1: [[0, 0, 0]], 2: [[-0.7, 0, 0], [0.7, 0, 0]], 4: [[-0.65, 0.5, 0.3], [0.65, 0.5, 0.3], [-0.65, -0.5, -0.3], [0.65, -0.5, -0.3]],
      8: [-1, 1].flatMap(a => [-1, 1].flatMap(b => [-1, 1].map(c => [0.62 * a, 0.62 * b, 0.62 * c]))) }, RAD = { 1: 1.5, 2: 1.05, 4: 0.85, 8: 0.68 };
    let k = 0;
    labels.push(mark("màng trong suốt", () => V(C.x + 1.4, C.y + 2.6, 0), 'tick'), mark('sperm', () => V(X - 6.4, C.y + 1.8, 0), "vec blue"),
      live(() => V(X - 5.5, 9.6, 0), () => M.FERT[k], 'board'));
    ups.push(s => {
      const u = M.U(s, 'fert'), t = M.clk(s, 'fert'); k = M.fertAt(u); const v = u * M.FERT.length - k;
      big.visible = k === 0;
      heads.begin(); for (let j = 0; j < 7; j++) { const a = (j - 3) * 0.32, f = smooth(0, 1, k === 0 ? v : 1), rr = lerp(8.5, j === 3 ? 1.85 : 2.25 + 0.15 * Math.sin(t * 6 + j), f);
        heads.put(C.x - rr * Math.cos(a), C.y + rr * Math.sin(a), 0, k <= 1 ? (k === 1 ? 1 - smooth(0, 0.6, v) : 1) : 0); } heads.end();
      const n = k <= 1 ? 1 : [2, 4, 8][k - 2], split = k >= 2 ? smooth(0, 0.35, v) : 1;
      cells.forEach((m, i) => { m.visible = k >= 1 && i < n; if (!m.visible) return; const p = POS[n][i], q = n > 1 ? POS[n / 2][Math.floor(i / 2)] : p;
        m.position.set(C.x + lerp(q[0], p[0], split), C.y + lerp(q[1], p[1], split), lerp(q[2], p[2], split)); m.scale.setScalar(RAD[n]); });
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
