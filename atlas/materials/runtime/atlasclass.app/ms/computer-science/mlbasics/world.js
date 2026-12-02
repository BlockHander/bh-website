// The figure: one scene per idea, spread along +x, the camera flying between them page by page.
// Data are dots on graph paper (kit.js graphBoard); a model is a line, a curve or a vote drawn over them.
// Color code: red is class one and what the page is about (apples, the fitted line or curve, the residuals, the agent's
// reward, a positive, the work done); blue is class two and the second quantity (pears, the data points, the learned
// values, a negative). Grey is unlabeled, ink the new example. Every loop closes on its scene's run (model.js RUN).
import * as THREE from 'three';
import { graphBoard, curve, dot, hole, rod, setRod, setLineThrough, putAt, V } from '../kit.js';
import { part, box, cyl, shadeMat, arrow, setArrow } from '../engine/parts.js';
import { tableRow, rowLabels } from '../cs.js';
import * as M from './model.js';

export const ST = { title: 0, rules: 30, features: 60, split: 90, knn: 120, regress: 150, fit: 180, cluster: 210, rl: 240, hw: 270, bias: 300, cost: 330 };

const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const lerp = (a, b, t) => a + (b - a) * t;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3);
const unitBox = new THREE.BoxGeometry(1, 1, 1);
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x, y, z, w, h, d = 0.2) => { m.position.set(x, y, z); m.scale.set(w, h, d); };
const PAL = c => c === 0 ? 'red' : 'blue';
// the fruit board: width 5–9 cm across, height 6–11 cm up
const fruitBoard = (parent, at) => graphBoard(parent, { at, x: [5, 9], y: [6, 11], unit: 1.1, grid: [0.5, 0.5], ticks: [1, 1] });
const fruitDot = (parent, p, i, r = 0.12) => { const m = dot(parent, { r, pal: PAL(p[2]), name: `${M.LABEL[p[2]]} ${i + 1}: ${p[0]} × ${p[1]} cm` }); m.userData.home = null; return m; };
// a flat translucent disc in the paper's plane (a neighborhood)
function disc(parent, pal, name, opacity = 0.14) {
  const m = part(parent, new THREE.CylinderGeometry(1, 1, 0.02, 64), { pal, tone: 'lo', name, mat: shadeMat(pal, { opacity }) });
  m.rotation.x = Math.PI / 2; m.userData.home = null; return m;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: fruit appear on the board; a boundary turns from a guess to the learned line ----------
  {
    const X = ST.title, B = fruitBoard(root, [X - 2.2 - 5 * 1.1, -3.3 - 6 * 1.1, 0]);
    const dg = asm('tfruit', root, { title: "Contoh-contoh", sub: `${M.ALL.length} buah yang diukur, berlabel` });
    const ds = M.ALL.map((p, i) => { const m = fruitDot(dg, p, i); putAt(B, m, p[0], p[1], 0.12); return m; });
    const bg = asm('tbound', root, { title: "Model", sub: "satu garis yang memisahkan epal daripada pir" });
    const ln = rod(bg, { r: 0.04, pal: 'ink', name: "Sempadan keputusan" });
    const cs = M.CENT.map((c, k) => { const m = part(bg, box(0.26, 0.26, 0.26, 0.04), { pal: PAL(k), tone: 'hi', name: `Min bagi ${M.LABEL[k]}` }); m.userData.home = null; putAt(B, m, c[0], c[1], 0.2); return m; });
    let a = M.titleAt(0);
    labels.push(...B.tickLabels({ xName: "lebar (cm)", yName: "tinggi (cm)" }), mark('apples', () => B.P(8.4, 6.5), "vec red"), mark('pears', () => B.P(5.6, 10.6), "vec blue"),
      live(() => a.turn > 0.9 ? B.P(8.5, 9.3) : null, () => "sempadan yang dipelajari", 'mark'), live(() => a.turn > 0.05 && a.turn < 0.9 ? B.P(8.5, 9.3) : null, () => 'learning…', 'mark'));
    ups.push(s => {
      a = M.titleAt(M.U(s, 'title'));
      ds.forEach((m, i) => { m.visible = i < a.k; });
      const sl = M.BOUND.slope * M.smooth(a.turn); setLineThrough(B, ln, M.BOUND.mid[0], M.BOUND.mid[1], sl, 5, 9, 0.08); ln.visible = ln.visible && a.k > 3;
      cs.forEach(c => { c.visible = a.turn > 0.6; });
    });
  }

  // ---------- rules vs learning: two pipelines ----------
  {
    const X = ST.rules, yT = 1.7, yB = -1.9, bx = [X - 4.6, X, X + 4.6];
    const pg = asm('program', root, { title: "Atur cara tradisional", sub: "seseorang menulis peraturannya" });
    const lg = asm('learning', root, { title: "Pembelajaran mesin", sub: "peraturan dipelajari daripada contoh" });
    const node = (g, name, x, y, pal = 'paper', w = 2.5) => part(g, box(w, 0.95, 0.3, 0.06), { pal, tone: 'mid', name, pos: [x, y, 0] });
    node(pg, "Data masuk", bx[0], yT + 0.6); node(pg, "Peraturan, ditulis tangan", bx[0], yT - 0.6); node(pg, "Atur cara menjalankan peraturan", bx[1], yT, 'base'); node(pg, "Jawapan keluar", bx[2], yT);
    node(lg, "Data masuk", bx[0], yB + 0.6); node(lg, "Jawapan (label) masuk", bx[0], yB - 0.6); node(lg, "Algoritma pembelajaran", bx[1], yB, 'base'); node(lg, "Peraturan keluar: model", bx[2], yB, 'paper');
    const ars = [[bx[0] + 1.3, yT + 0.6, bx[1] - 1.3, yT + 0.1], [bx[0] + 1.3, yT - 0.6, bx[1] - 1.3, yT - 0.1], [bx[1] + 1.3, yT, bx[2] - 1.3, yT],
      [bx[0] + 1.3, yB + 0.6, bx[1] - 1.3, yB + 0.1], [bx[0] + 1.3, yB - 0.6, bx[1] - 1.3, yB - 0.1], [bx[1] + 1.3, yB, bx[2] - 1.3, yB]];
    ars.forEach(([x0, y0, x1, y1], j) => setArrow(arrow(j < 3 ? pg : lg, 'ink', { name: "Aliran", tone: 'mid', r: 0.025 }), V(x0, y0, 0.1), V(x1 - x0, y1 - y0, 0)));
    const tk = [0, 1].map(j => block(j ? lg : pg, 'red', j ? "Satu contoh, yang dipelajari" : "Satu nilai, diproses"));
    let a = M.rulesAt(0);
    labels.push(...[['data', yT + 0.6], ['rules', yT - 0.6], ['data', yB + 0.6], ['answers', yB - 0.6]].map(([t, y]) => mark(t, () => V(bx[0], y, 0.25), 'vec')),
      mark('program', () => V(bx[1], yT, 0.25), 'vec'), mark('answers', () => V(bx[2], yT, 0.25), 'vec'), mark('learning', () => V(bx[1], yB, 0.25), 'vec'), mark('model', () => V(bx[2], yB, 0.25), "vec red"),
      mark(`tinggi &gt; ${M.RULE.h} cm → pear`, () => V(bx[0], yT - 1.35, 0.2), 'mark'), mark("(7.2, 6.8) epal, (6.0, 9.2) pir, …", () => V(bx[0], yB - 1.35, 0.2), 'mark'),
      mark("seseorang menentukan caranya", () => V(X - 5.85, yT + 1.6, 0), 'board'), mark("komputer mencari caranya", () => V(X - 5.85, yB + 1.6, 0), 'board'));
    ups.push(s => {
      a = M.rulesAt(M.U(s, 'rules'));
      [yT, yB].forEach((y, j) => { const t = a.t, x = t < 0.5 ? lerp(bx[0] + 1.3, bx[1], M.smooth(t * 2)) : lerp(bx[1], bx[2] - 1.3, M.smooth(t * 2 - 1)); place(tk[j], x, y + (t < 0.5 ? 0.6 * (1 - M.smooth(t * 2)) : 0), 0.3, 0.3, 0.3, 0.3); tk[j].visible = t > 0.03 && t < 0.97; });
    });
  }

  // ---------- features and labels: rows of a table become points ----------
  {
    const X = ST.features, B = fruitBoard(root, [X + 0.6 - 5 * 1.1, -3.0 - 6 * 1.1, 0]), w = [1.25, 1.25, 1.0], tx = X - 4.6, ty = 1.6, rh = 0.55;
    const tg = asm('ftable', root, { title: "Set data", sub: "satu baris bagi setiap contoh" });
    const hd = tableRow(tg, w, { pal: 'base', name: "Nama lajur", pos: [tx, ty, 0], rh: 0.5, tone: 'lo' });
    const rows = M.SHOW.map((i, k) => tableRow(tg, w, { name: `Contoh ${k + 1}`, names: ['width', 'height', 'label'], hot: { 2: 'base' }, pos: [tx, ty - (k + 1) * rh, 0], rh }));
    const pg = asm('fpoints', root, { title: "Ruang ciri", sub: "setiap contoh satu titik; labelnya warnanya" });
    const ds = M.SHOW.map((i, k) => fruitDot(pg, M.TRAIN[i], i, 0.14));
    let a = M.featAt(0);
    labels.push(...B.tickLabels({ xName: "lebar (cm)", yName: "tinggi (cm)" }), ...rowLabels(hd, ['width', 'height', 'label'], "val hd"),
      ...rows.flatMap((r, k) => { const p = M.TRAIN[M.SHOW[k]]; return rowLabels(r, [f1(p[0]), f1(p[1]), M.LABEL[p[2]]], j => j === 2 ? (p[2] ? 'b' : 'r') : ''); }),
      mark('features', () => V(tx - 0.6, ty + 0.55, 0), 'mark'), mark('label', () => V(tx + 1.25, ty + 0.55, 0), 'mark'));
    ups.push(s => {
      a = M.featAt(M.U(s, 'features'));
      ds.forEach((m, k) => { const p = M.TRAIN[M.SHOW[k]], f = M.smooth(a.k - k), from = V(tx + 1.9, ty - (k + 1) * rh, 0.3), to = B.P(p[0], p[1], 0.15);
        m.visible = f > 0.01 && a.show > 0.5; m.position.copy(from.lerp(to, f)).add(V(0, 0, Math.sin(Math.PI * f) * 1.2)); });
    });
  }

  // ---------- training and test data ----------
  {
    const X = ST.split, B = fruitBoard(root, [X - 1.4 - 5 * 1.1, -3.0 - 6 * 1.1, 0]);
    const tg = asm('strain', root, { title: "Set latihan", sub: `${M.SPLIT.train} contoh yang dipelajari model` });
    M.TRAIN.forEach((p, i) => putAt(B, fruitDot(tg, p, i), p[0], p[1], 0.12));
    const ln = rod(tg, { r: 0.035, pal: 'ink', name: "Sempadan yang dipelajari daripada set latihan" }); setLineThrough(B, ln, M.BOUND.mid[0], M.BOUND.mid[1], M.BOUND.slope, 5, 9, 0.08);
    const sg = asm('stest', root, { title: "Set ujian", sub: `${M.SPLIT.test} contoh diasingkan, tidak pernah dilatih` });
    const ts = M.TEST.map((p, i) => { const g = new THREE.Group(); sg.add(g); const d = dot(g, { r: 0.13, pal: PAL(p[2]), name: `Ujian ${M.LABEL[p[2]]} ${i + 1}` }); part(g, new THREE.TorusGeometry(0.22, 0.035, 8, 32), { pal: 'ink', tone: 'hi', name: `Contoh ujian ${i + 1}` }); return g; });
    let a = M.splitAt(0);
    const home = (i, p) => B.P(p[0], p[1], 0.15), away = i => V(X + 4.3, 1.6 - i * 0.9, 0.15);
    labels.push(...B.tickLabels({ xName: "lebar (cm)", yName: "tinggi (cm)" }), live(() => a.apart > 0.5 ? V(X + 4.3, 2.5, 0) : null, () => `set ujian (${M.TEST.length})`, 'mark'),
      ...M.TEST.map((p, i) => live(() => a.judge > 0.5 ? away(i).add(V(0.85, 0, 0)) : null, () => { const ok = M.nearest(p) === p[2]; return `${ok ? '✓' : '✗'} ${M.LABEL[M.nearest(p)]}`; }, M.nearest(p) === p[2] ? 'mark' : "vec red")));
    ups.push(s => { a = M.splitAt(M.U(s, 'split')); ts.forEach((g, i) => { const f = M.smooth(a.apart); g.position.copy(home(i, M.TEST[i]).lerp(away(i), f)).add(V(0, 0, Math.sin(Math.PI * f))); }); });
  }

  // ---------- k-nearest neighbors ----------
  {
    const X = ST.knn, B = fruitBoard(root, [X - 2.0 - 5 * 1.1, -3.0 - 6 * 1.1, 0]), K = M.KNN;
    const tg = asm('ktrain', root, { title: "Contoh latihan", sub: "k-NN menyimpan kesemuanya: ia tidak mempunyai model lain" });
    M.TRAIN.forEach((p, i) => putAt(B, fruitDot(tg, p, i), p[0], p[1], 0.12));
    const qg = asm('kquery', root, { title: "Buah baharu", sub: `${K.q[0]} × ${K.q[1]} cm, label tidak diketahui` });
    const q = dot(qg, { r: 0.17, pal: 'ink', name: "Buah baharu" }); putAt(B, q, ...K.q, 0.2);
    const qr = dot(qg, { r: 0.18, pal: 'blue', name: "Buah baharu, dikelaskan" }); putAt(B, qr, ...K.q, 0.21);
    const ng = asm('kneigh', root, { title: `${K.k} jiran terdekat`, sub: "mereka mengundi; majoriti menang" });
    const dk = disc(ng, 'dark', "Kejiranan"), rs = K.d.slice(0, K.k).map((n, j) => rod(ng, { r: 0.03, pal: PAL(n.c), name: `Jiran ${j + 1}: berjarak ${f2(n.d)} cm` }));
    const R = K.d[K.k - 1].d * 1.08;
    let a = M.knnAt(0);
    labels.push(...B.tickLabels({ xName: "lebar (cm)", yName: "tinggi (cm)" }), mark('?', () => B.P(K.q[0] + 0.12, K.q[1] + 0.35, 0.3), 'qmark'),
      ...K.d.slice(0, K.k).map((n, j) => live(() => a.grow * R >= n.d ? B.P((K.q[0] + M.TRAIN[n.i][0]) / 2 + 0.25, (K.q[1] + M.TRAIN[n.i][1]) / 2, 0.3) : null, () => f2(n.d), 'tick')),
      live(() => a.vote > 0.5 ? B.P(7.0, 10.6, 0.3) : null, () => `${K.vote.v[0]} epal, ${K.vote.v[1]} pear → ${M.LABEL[K.vote.win]}`, `vec ${K.vote.win ? 'blue' : 'red'}`));
    ups.push(s => {
      a = M.knnAt(M.U(s, 'knn'));
      const r = Math.max(a.grow * R, 0.01) * B.ux, c = B.P(...K.q, 0.03); dk.position.copy(c); dk.scale.set(r, 1, r); dk.visible = a.grow > 0.01;
      K.d.slice(0, K.k).forEach((n, j) => { const p = M.TRAIN[n.i]; setRod(rs[j], B.P(...K.q, 0.16), B.P(p[0], p[1], 0.16)); rs[j].visible = rs[j].visible && a.grow * R >= n.d; });
      qr.visible = a.vote > 0.5; q.visible = !qr.visible;
    });
  }

  // ---------- linear regression ----------
  {
    const X = ST.regress, R = M.REG, B = graphBoard(root, { at: [X - 3.6, -3.4 - 40 * 0.1, 0], x: [0, 5.5], y: [40, 90], unit: [1.3, 0.1], grid: [0.5, 5], ticks: [1, 10] });
    const pg = asm('rpoints', root, { title: "Data", sub: `${R.x.length} pelajar: jam belajar dan skor ujian` });
    R.x.forEach((x, i) => { const m = dot(pg, { r: 0.12, pal: 'blue', name: `Pelajar ${i + 1}: ${x} j, skor ${R.y[i]}` }); putAt(B, m, x, R.y[i], 0.12); });
    const lg = asm('rline', root, { title: "Garis regresi", sub: "garis dengan jumlah ralat kuasa dua terkecil" });
    const ln = rod(lg, { r: 0.04, pal: 'red', name: "Garis penyuaian terbaik" });
    const rs = R.x.map((x, i) => rod(lg, { r: 0.022, pal: 'red', tone: 'mid', name: `Reja ${i + 1}` }));
    const prg = asm('rpred', root, { title: "Suatu ramalan", sub: `${R.at} jam belajar` });
    const pd = dot(prg, { r: 0.15, pal: 'red', name: "Skor ramalan" }); putAt(B, pd, R.at, R.pred, 0.15);
    const g1 = rod(prg, { r: 0.018, pal: 'dark', name: "Dibaca" }), g2 = rod(prg, { r: 0.018, pal: 'dark', name: "Dibaca" });
    setRod(g1, B.P(R.at, 40, 0.05), B.P(R.at, R.pred, 0.05)); setRod(g2, B.P(0, R.pred, 0.05), B.P(R.at, R.pred, 0.05));
    let a = M.regAt(0);
    labels.push(...B.tickLabels({ xName: 'hours', yName: 'score', skipY: [40] }),
      live(() => B.P(0.4, 87, 0.2), () => `skor = ${f1(R.a)} + ${f2(a.b)} × jam`, "vec red"),
      live(() => B.P(4.3, 46, 0.2), () => `ralat kuasa dua ${f1(M.sseOf(a.b))}`, 'mark'),
      live(() => a.pred > 0.5 ? B.P(R.at + 0.3, R.pred - 4, 0.2) : null, () => `${R.at} j → ${f1(R.pred)}`, "vec red"));
    ups.push(s => {
      a = M.regAt(M.U(s, 'regress'));
      setLineThrough(B, ln, R.mx, R.my, a.b, 0, 5.5, 0.08);
      R.x.forEach((x, i) => { setRod(rs[i], B.P(x, R.y[i], 0.1), B.P(x, R.my + a.b * (x - R.mx), 0.1)); rs[i].visible = rs[i].visible && a.res > 0.5; });
      [pd, g1, g2].forEach(m => { m.visible = a.pred > 0.5; });
    });
  }

  // ---------- under- and overfitting ----------
  {
    const X = ST.fit, F = M.FIT, B = graphBoard(root, { at: [X - 4.5, -0.2, 0], x: [0, 1], y: [-1.6, 1.6], unit: [9, 1.5], grid: [0.1, 0.4], ticks: [2, 2] });
    curve(B, root, M.truth, 0, 1, { r: 0.015, pal: 'dark', tone: 'lo', name: "Corak sebenar" });
    const pg = asm('ftrain', root, { title: "Titik latihan", sub: `${F.train.length} ukuran yang berhingar` });
    F.train.forEach(([x, y], i) => putAt(B, dot(pg, { r: 0.11, pal: 'blue', name: `Titik latihan ${i + 1}` }), x, y, 0.12));
    const tg = asm('ftest', root, { title: "Titik ujian", sub: `${F.test.length} ukuran baharu, tidak dilatih` });
    F.test.forEach(([x, y], i) => putAt(B, hole(tg, { r: 0.11, name: `Titik ujian ${i + 1}` }), x, y, 0.12));
    const cg = asm('fcurve', root, { title: "Model yang disuaikan", sub: "polinomial berdarjah 1, 3 atau 9" });
    const cs = F.models.map(m => curve(B, cg, m.f, 0, 1, { r: 0.04, pal: 'red', tone: 'hi', name: `Padanan darjah ${m.d}`, n: 400 }));
    let a = M.fitAt(0);
    const mo = () => F.models[a.k];
    labels.push(live(() => B.P(0.02, 1.95, 0.2), () => `darjah ${mo().d}: ${F.names[a.k]}`, "vec red"),
      live(() => B.P(0.62, 1.95, 0.2), () => `ralat latihan ${f3(mo().train)}   ralat ujian ${f3(mo().test)}`, 'mark'),
      mark("kelabu: corak sebenar", () => B.P(1, -1.95, 0.1), 'tick'), mark("● latihan   ○ ujian", () => B.P(0.3, -1.95, 0.1), 'tick'));
    ups.push(s => { a = M.fitAt(M.U(s, 'fit')); cs.forEach((c, k) => { c.visible = k === a.k && a.on > 0.5; }); });
  }

  // ---------- unsupervised: k-means finds the two groups with the labels hidden ----------
  {
    const X = ST.cluster, B = fruitBoard(root, [X - 2.0 - 5 * 1.1, -3.0 - 6 * 1.1, 0]), C = M.CLU;
    const pg = asm('cpoints', root, { title: "Contoh tanpa label", sub: "ukuran sahaja, tiada jawapan" });
    const grey = M.TRAIN.map((p, i) => { const m = dot(pg, { r: 0.12, pal: 'dark', name: `Buah ${i + 1}` }); m.userData.home = null; putAt(B, m, p[0], p[1], 0.12); return m; });
    const col = M.TRAIN.map((p, i) => { const m = dot(pg, { r: 0.125, pal: PAL(C.asg[i]), name: `Buah ${i + 1}, kelompok ${C.asg[i] + 1}` }); m.userData.home = null; putAt(B, m, p[0], p[1], 0.125); return m; });
    const cg = asm('ccent', root, { title: "Pusat kluster", sub: "setiap satu ialah min kluster itu" });
    const cs = C.c.map((c, k) => { const m = part(cg, box(0.3, 0.3, 0.3, 0.04), { pal: PAL(k), tone: 'hi', name: `Pusat kelompok ${k + 1}` }); m.userData.home = null; putAt(B, m, c[0], c[1], 0.25); return m; });
    let a = M.cluAt(0);
    labels.push(...B.tickLabels({ xName: "lebar (cm)", yName: "tinggi (cm)" }),
      live(() => a.col > 0.6 ? B.P(8.3, 6.4, 0.2) : null, () => `kelompok 1 (${C.size[0]})`, "vec red"), live(() => a.col > 0.6 ? B.P(5.7, 10.6, 0.2) : null, () => `kelompok 2 (${C.size[1]})`, "vec blue"),
      live(() => a.col < 0.4 ? B.P(7.0, 10.6, 0.2) : null, () => "tiada label: hanya titik", 'mark'));
    ups.push(s => {
      a = M.cluAt(M.U(s, 'cluster'));
      grey.forEach((m, i) => { m.scale.setScalar(Math.max(1 - a.col, 1e-3)); col[i].scale.setScalar(Math.max(a.col, 1e-3)); });
      cs.forEach(c => { c.visible = a.cent > 0.5; });
    });
  }

  // ---------- reinforcement learning: a corridor; value spreads back from the reward ----------
  {
    const X = ST.rl, R = M.RL, cw = 1.5, cx = i => X - (R.cells - 1) * cw / 2 + i * cw, y0 = -1.4, hk = 0.3;
    const eg = asm('rlenv', root, { title: "Persekitaran", sub: `${R.cells} keadaan berderet; matlamat memberi +${R.reward}` });
    for (let i = 0; i < R.cells; i++) part(eg, box(cw - 0.08, 0.3, 1.2, 0.04), { pal: i === R.cells - 1 ? 'red' : 'paper', tone: 'mid', name: i === R.cells - 1 ? "Keadaan matlamat" : `Keadaan ${i + 1}`, pos: [cx(i), y0, 0] });
    const ag = asm('rlagent', root, { title: "Pelaku", sub: "bertindak, mendapat ganjaran, mempelajari nilai" });
    const bot = part(ag, cyl(0.32, 0.7, 24), { pal: 'ink', tone: 'hi', name: "Ejen", pos: [cx(0), y0 + 0.5, 0] }); bot.userData.home = null;
    const vg = asm('rlvalues', root, { title: "Nilai yang dipelajari", sub: "berapa banyak ganjaran yang dicapai oleh setiap keadaan" });
    const bars = Array.from({ length: R.cells - 1 }, (_, i) => block(vg, 'blue', `Nilai keadaan ${i + 1}`));
    let a = M.rlAt(0);
    labels.push(...Array.from({ length: R.cells - 1 }, (_, i) => live(() => V(cx(i), y0 + 0.5 + a.V[i] * hk + 0.35, 0.3), () => a.V[i] ? f2(a.V[i]) : '0', a.V[i] ? 'val blue' : 'val grey')),
      mark(`+${R.reward}`, () => V(cx(R.cells - 1), y0 + 0.75, 0.3), "vec red"), mark('start', () => V(cx(0), y0 - 0.75, 0.6), 'tick'),
      live(() => V(X, 3.4, 0), () => `episod ${a.e + 1} daripada ${R.episodes}`, 'vec'), mark(`setiap langkah: V ← ganjaran + ${R.gamma} × V(seterusnya)`, () => V(X, 2.8, 0), 'mark'));
    ups.push(s => {
      a = M.rlAt(M.U(s, 'rl'));
      bot.position.set(lerp(cx(0), cx(R.cells - 1), a.pos / (R.cells - 1)), y0 + 0.5 + Math.abs(Math.sin(Math.PI * a.pos)) * 0.25, 0);
      bars.forEach((b, i) => { const v = a.V[i] * (1 - a.fade); b.visible = v > 0.01; place(b, cx(i), y0 + 0.15 + v * hk / 2, -0.4, 0.7, Math.max(v * hk, 1e-3), 0.3); });
    });
  }

  // ---------- hardware: 4 CPU cores against 64 GPU cores on one 8 × 8 output ----------
  {
    const X = ST.hw, H = M.HW, t = 0.42, grid = (x0, y0) => (i => V(x0 + (i % H.n) * t, y0 - Math.floor(i / H.n) * t, 0));
    const at = [grid(X - 5.3, 1.2), grid(X + 1.9, 1.2)];
    const gs = [asm('hwcpu', root, { title: "CPU", sub: `${H.cpu} teras besar: ${H.cpuSteps} langkah` }), asm('hwgpu', root, { title: "GPU", sub: `${H.gpu} teras kecil: ${H.gpuSteps} langkah` })];
    const done = gs.map((g, j) => Array.from({ length: H.cells }, (_, i) => { part(g, box(t - 0.05, t - 0.05, 0.08, 0.02), { pal: 'paper', tone: 'lo', name: "Nilai output, belum dikira", pos: at[j](i).toArray() });
      const m = part(g, box(t - 0.05, t - 0.05, 0.2, 0.02), { pal: 'red', tone: 'mid', name: "Nilai output, sudah dikira", pos: at[j](i).add(V(0, 0, 0.08)).toArray() }); m.userData.home = null; return m; }));
    for (let c = 0; c < H.cpu; c++) part(gs[0], box(0.65, 0.65, 0.25, 0.06), { pal: 'dark', tone: 'mid', name: `Teras CPU ${c + 1}`, pos: [X - 5.3 + c * 0.95 + 0.15, 2.25, 0] });
    for (let c = 0; c < H.gpu; c++) part(gs[1], box(0.18, 0.18, 0.12, 0.02), { pal: 'dark', tone: 'lo', name: "Teras GPU", pos: [X + 1.9 + (c % 16) * 0.22, 2.55 - Math.floor(c / 16) * 0.22, 0] });
    let a = M.hwAt(0);
    labels.push(mark('CPU', () => V(X - 5.4, 3.3, 0), 'board'), mark('GPU', () => V(X + 1.8, 3.3, 0), 'board'),
      live(() => V(X - 3.85, -2.5, 0.2), () => `${a.cpu} daripada ${H.cells} selesai`, a.cpu === H.cells ? "vec red" : 'mark'), live(() => V(X + 3.35, -2.5, 0.2), () => `${a.gpu} daripada ${H.cells} selesai`, "vec red"),
      live(() => V(X, -3.3, 0.2), () => `langkah ${Math.min(H.cpuSteps, Math.floor(a.t))} daripada ${H.cpuSteps}`, 'mark'));
    ups.push(s => { a = M.hwAt(M.U(s, 'hw')); done[0].forEach((m, i) => { m.visible = i < a.cpu && a.fade < 0.5; }); done[1].forEach((m, i) => { m.visible = i < a.gpu && a.fade < 0.5; }); });
  }

  // ---------- bias: a threshold learned mostly from group A misjudges group B ----------
  {
    const X = ST.bias, Bi = M.BIAS, k = 1.15, x = v => X - 4.6 + v * k, yA = 1.0, yB = -1.6;
    const lines = asm('bscale', root, { title: "Skor", sub: "satu ciri yang digunakan oleh model" });
    [yA, yB].forEach((y, j) => part(lines, box(8 * k + 0.4, 0.08, 0.3, 0.02), { pal: 'base', tone: 'lo', name: `Skala skor, kumpulan ${'AB'[j]}`, pos: [X - 4.6 + 4 * k, y - 0.32, 0] }));
    const ga = asm('bgroupa', root, { title: "Kumpulan A", sub: `${Bi.A.length} daripada ${Bi.train.length} contoh latihan` }), gbb = asm('bgroupb', root, { title: "Kumpulan B", sub: `hanya ${Bi.B.length} daripada ${Bi.train.length}` });
    const lay = (pts, y) => { const seen = {}; return pts.map(([v, c]) => { const key = Math.round(v * 2); seen[key] = (seen[key] || 0) + 1; return [x(v), y + (c ? 0.24 : -0.0) + (seen[key] - 1) * 0.0]; }); };
    const pa = lay(Bi.A, yA), pb = lay(Bi.B, yB);
    Bi.A.forEach(([v, c], i) => { const m = dot(ga, { r: 0.1, pal: c ? 'red' : 'blue', name: `Kumpulan A, ${c ? 'positive' : 'negative'}, skor ${v}` }); m.position.set(pa[i][0], yA + (c ? 0.15 : -0.12), 0.1); });
    const bds = Bi.B.map(([v, c], i) => { const m = dot(gbb, { r: 0.12, pal: c ? 'red' : 'blue', name: `Kumpulan B, ${c ? 'positive' : 'negative'}, skor ${v}` }); m.position.set(pb[i][0], yB + (c ? 0.15 : -0.12), 0.1); m.userData.home = null; return m; });
    const tg = asm('bthresh', root, { title: "Ambang yang dipelajari", sub: `skor ≥ ${Bi.t} dinilai positif` });
    const th = rod(tg, { r: 0.04, pal: 'ink', name: "Ambang" });
    const wrong = [...Bi.A.map((p, i) => [p, pa[i], yA]), ...Bi.B.map((p, i) => [p, pb[i], yB])].filter(([[v, c]]) => (v >= Bi.t ? 1 : 0) !== c)
      .map(([[v, c], [px], y]) => { const m = part(tg, new THREE.TorusGeometry(0.2, 0.03, 8, 28), { pal: 'ink', tone: 'hi', name: `Dinilai salah: skor ${v}` }); m.position.set(px, y + (c ? 0.15 : -0.12), 0.12); m.userData.home = null; m.g = y === yB; return m; });
    let a = M.biasAt(0);
    labels.push(mark("kumpulan A", () => V(x(0) + 0.6, yA + 0.75, 0), 'mark'), mark("kumpulan B", () => V(x(0) + 0.6, yB + 0.75, 0), 'mark'),
      ...[0, 2, 4, 6, 8].map(v => mark(`${v}`, () => V(x(v) + 0.1, yB - 0.65, 0), 'tick')), mark('score', () => V(x(8) + 0.3, yB - 0.65, 0), 'axis'),
      live(() => a.judge > 0.5 ? V(X + 5.4, yA + 0.6, 0.2) : null, () => `ketepatan ${Math.round(Bi.accA * 100)}%`, 'mark'),
      live(() => a.judge > 0.5 ? V(X + 5.4, yB + 0.6, 0.2) : null, () => `ketepatan ${Math.round(Bi.accB * 100)}%`, "vec red"),
      live(() => V(x(Bi.t * M.smooth(a.t)), yA + 1.25, 0.2), () => `threshold ${f2(Bi.t * M.smooth(a.t))}`, 'mark'),
      mark('positive', () => V(X + 5.0, 3.0, 0), "vec red"), mark('negative', () => V(X + 5.0, 2.45, 0), "vec blue"));
    ups.push(s => {
      a = M.biasAt(M.U(s, 'bias'));
      const tx = x(Bi.t * M.smooth(a.t)); setRod(th, V(tx, yB - 0.5, 0.15), V(tx, yA + 0.95, 0.15));
      bds.forEach(m => { m.scale.setScalar(Math.max(0.35 + 0.65 * a.b, 1e-3)); });
      wrong.forEach(m => { m.visible = a.judge > 0.5; });
    });
  }

  // ---------- cost: one training run against inference day after day ----------
  {
    const X = ST.cost, C = M.COST, B = graphBoard(root, { at: [X - 4.2, -2.8, 0], x: [0, 10], y: [0, 32000], unit: [0.85, 0.00018], grid: [1, 4000], ticks: [2, 8000] });
    const tg = asm('ctrain', root, { title: "Latihan", sub: `${C.gpus} GPU × ${C.kw} kW × ${C.hours} j, sekali` });
    const tl = rod(tg, { r: 0.04, pal: 'blue', name: "Tenaga untuk melatih" });
    const ig = asm('cinfer', root, { title: "Inferens", sub: `${C.perQuery} kWj × ${C.perDay.toLocaleString('en-US')} jawapan sehari` });
    const il = rod(ig, { r: 0.045, pal: 'red', name: "Tenaga untuk menjawab, setakat ini" }), id = dot(ig, { r: 0.13, pal: 'red', name: "Hari ini" }); id.userData.home = null;
    const xd = dot(ig, { r: 0.12, pal: 'ink', name: "Tempat inferens mengatasi latihan" }); putAt(B, xd, C.cross, C.train, 0.12);
    let a = M.costAt(0);
    labels.push(...B.tickLabels({ xName: "hari digunakan", yName: 'kWh' }).map(l => l.html === '<i>kWh</i>' ? { ...l, html: 'kWh' } : l),
      live(() => a.train > 0.5 ? B.P(7.8, C.train + 1800, 0.2) : null, () => `latihan ${C.train.toLocaleString('en-US')} kWj`, "vec blue"),
      live(() => a.d > 0.2 && a.fade < 0.5 ? B.P(Math.min(a.d, 9) - 0.6, C.day * a.d + 2600, 0.2) : null, () => `inferens ${Math.round(C.day * a.d).toLocaleString('en-US')} kWj`, "vec red"),
      live(() => a.d > C.cross ? B.P(C.cross + 0.9, C.train - 2300, 0.2) : null, () => `day ${f1(C.cross)}`, 'mark'));
    ups.push(s => {
      a = M.costAt(M.U(s, 'cost'));
      setRod(tl, B.P(0, C.train, 0.06), B.P(10 * M.smooth(a.train), C.train, 0.06)); tl.visible = tl.visible && a.train > 0.01;
      const d = a.d * (1 - a.fade); setRod(il, B.P(0, 0, 0.08), B.P(d, C.day * d, 0.08)); il.visible = il.visible && d > 0.02;
      putAt(B, id, d, C.day * d, 0.1); id.visible = d > 0.02; xd.visible = a.d > C.cross && a.fade < 0.5;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
