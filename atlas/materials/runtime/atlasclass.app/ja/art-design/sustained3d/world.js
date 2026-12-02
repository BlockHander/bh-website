// The figure: one scene per idea, spread along +x, the camera flying between them page by page. The sculpture in it is
// one made-up investigation: a column of folded paper layers that grows, twists and finally floats on a wire across
// its 15 images. Images are paper panels, process documentation blue cards, details ink lenses; rubric rows are lanes of
// gates a portfolio walks through. Colour code: red is what the page is about (the thread of the inquiry, a field's
// characters, the newest attempt, the test now running, the actual state, the cursor in the sequence, prompt 1, the
// portfolio walking a rubric row, the student's final work); blue the second thing (process documentation, the control,
// the desired state, prompt 2, generative AI).
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, arrow, setArrow, liveTube, shadeMat, V } from '../engine/parts.js';
import { rod, setRod, dot } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { wall: 0, fields: 36, practice: 66, experiment: 96, revise: 126, path: 158, writing: 196, rubric: 232, ai: 272 };

const DEG = Math.PI / 180, { smooth } = M;
let seed = 2027;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));
const lerp = (a, b, t) => a + (b - a) * t;
const T1 = V();

// one geometry per size: many layers share it
const BOX = new Map();
const bx = (w, h, d, r = 0.02) => { const k = `${w}|${h}|${d}|${r}`; if (!BOX.has(k)) BOX.set(k, box(w, h, d, r)); return BOX.get(k); };
const unitBox = new THREE.BoxGeometry(1, 1, 1);
// a block moved and sized every frame
function block(parent, pal, name, { opacity = 1, tone = 'mid' } = {}) {
  const m = part(parent, unitBox, { pal, tone, name, mat: opacity < 1 ? shadeMat(pal, { opacity }) : undefined });
  m.userData.home = null; return m;
}
const place = (m, x0, x1, y0, y1, z0, z1) => { m.scale.set(Math.max(x1 - x0, 1e-3), Math.max(y1 - y0, 1e-3), Math.max(z1 - z0, 1e-3)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
// a solid that stays where it is built (and springs out by ex when its assembly opens)
const slab = (parent, w, h, d, pos, { pal = 'paper', tone = 'mid', name, ex, opacity, rot } = {}) =>
  part(parent, bx(w, h, d, 0.04), { pal, tone, name, pos, ex, rot, mat: opacity ? shadeMat(pal, { opacity }) : undefined });
// the investigation's column at stage st (0 → 1): square layers of width s, stacked, each turned a little more; late
// stages float above the base on a wire. Returns the column's top.
function column(parent, [x, y, z], st, s, { pal = 'paper', name = "折り紙の柱", ex } = {}) {
  const f = M.formAt(st), hl = 0.2 * s, gap = 0.05 * s, lift = 0.9 * s * f.lift;
  for (let i = 0; i < f.layers; i++) part(parent, bx(s, hl, s, 0.02), { pal, name, ex, pos: [x, y + lift + i * (hl + gap) + hl / 2, z], rot: [0, f.twist * DEG * i / (f.layers - 1), 0] });
  const top = y + lift + f.layers * (hl + gap);
  if (f.lift > 0.01) { const w = rod(parent, { r: 0.012 * s + 0.006, pal: 'ink', tone: 'mid', name: "鋼の針金" }); setRod(w, V(x, y, z), V(x, top + 0.8 * s, z)); }
  return top;
}
// a process image: a blue card with a few drawn lines (a sketch, a test sheet)
function card(parent, [x, y, z], w, { name = "制作過程の記録", ex, tilt = 0 } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.x = -tilt; parent.add(g);
  part(g, bx(w, w * 0.7, 0.06, 0.01), { pal: 'blue', name, ex });
  for (let i = 0; i < 3; i++) part(g, bx(w * (0.7 - 0.15 * i), 0.035 * w, 0.02, 0.005), { pal: 'paper', tone: 'lo', name, pos: [-0.05 * w * i, w * (0.18 - 0.16 * i), 0.04] });
  return g;
}
// a detail image: an ink ring (a lens) over a few creases
function lens(parent, [x, y, z], r, { name = "ディテールの画像" } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  part(g, new THREE.TorusGeometry(r, r * 0.09, 10, 40), { pal: 'ink', tone: 'hi', name });
  for (let i = 0; i < 3; i++) part(g, bx(r * 1.3, r * 0.12, 0.05, 0.01), { pal: 'paper', tone: 'mid', name, pos: [0, r * (0.4 - 0.4 * i), -0.04], rot: [0, 0, 0.3] });
  return g;
}

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener and summary: the 15 images go up on the wall one at a time, joined by the inquiry ----------
  {
    const X = ST.wall, W = 4.8, H = 3.6;
    const wl = asm('wall', root, { title: "Sustained Investigation", sub: "15枚の画像、ポートフォリオの60%" });
    slab(wl, 26, 12.2, 0.4, [X, 6, -0.5], { pal: 'base', tone: 'lo', name: "ポートフォリオ" });
    const im = asm('images', root, { title: "15枚の画像", sub: "作品、制作過程の記録、ディテール" });
    const centre = i => { const r = Math.floor(i / 5), c = r % 2 ? 4 - i % 5 : i % 5; return V(X + (c - 2) * W, 9.6 - r * H, 0); };   // rows snake, so the thread steps straight down
    const panels = M.PLAN.map((p, i) => {
      const c = centre(i), g = new THREE.Group(); im.add(g);
      slab(g, 4.1, 3.0, 0.16, [c.x, c.y, -0.2], { pal: 'paper', tone: 'lo', name: `画像${i + 1}:${p.what}` });
      if (p.kind === 'work') { slab(g, 2.2, 0.12, 0.8, [c.x, c.y - 1.15, 0.2], { pal: 'base', tone: 'lo', name: `画像${i + 1}:${p.what}` }); column(g, [c.x, c.y - 1.09, 0.2], M.stageOf(i), 0.62, { name: `画像${i + 1}:${p.what}` }); }
      else if (p.kind === 'process') card(g, [c.x, c.y, 0.1], 2.0, { name: `画像${i + 1}:${p.what}` });
      else lens(g, [c.x, c.y, 0.1], 1.05, { name: `画像${i + 1}:${p.what}` });
      return { g, c };
    });
    const th = asm('thread', root, { title: "問い", sub: "すべての画像を貫く1つの導きの問い" });
    const N = 140, geo = liveTube(N, 0.06, 8), tube = part(th, geo, { pal: 'red', tone: 'hi', name: "問い" }); tube.userData.home = null;
    const knots = panels.map(p => V(p.c.x, p.c.y + 1.72, 0.25)), pts = Array.from({ length: N + 1 }, () => V());
    let u = 0, k = 0;
    labels.push(...panels.map((p, i) => live(() => k > i ? V(p.c.x - 1.75, p.c.y - 1.75, 0.3) : null, () => `${i + 1}`, 'tick')),
      live(() => V(X, 12.9, 0), () => k ? `画像 ${M.N_IMAGES}枚中${k}枚目:${M.PLAN[k - 1].kind === 'work' ? "作品" : M.PLAN[k - 1].kind === 'process' ? "制作過程の記録" : "ディテール"}` : "1つの探究、15枚の画像", 'board'));
    ups.push(s => {
      u = M.U(s, 'wall'); k = M.wallCount(u);
      const out = 1 - smooth(0.93, 1, u);
      panels.forEach((p, i) => { const o = i < M.WALL0 ? 1 : out; p.g.visible = k > i && o > 0.02; p.g.scale.setScalar(Math.max(o, 0.01)); p.g.position.set(p.c.x * (1 - o), p.c.y * (1 - o), 0); });
      // the thread runs through the panels up so far, its tip easing toward the newest, and draws back at the end
      const t = M.WALL0 - 1 + M.wallG(u) * out;
      for (let j = 0; j <= N; j++) {
        const a = Math.min(t, M.N_IMAGES - 1) * j / N, i0 = Math.min(Math.floor(a), M.N_IMAGES - 2), f = a - i0;
        pts[j].lerpVectors(knots[i0], knots[i0 + 1], f);
        if (Math.floor(i0 / 5) !== Math.floor((i0 + 1) / 5)) { pts[j].x += 2.3 * (Math.floor(i0 / 5) % 2 ? -1 : 1) * Math.sin(Math.PI * f); }   // a row change loops round the outside
      }
      geo.update(pts);
    });
  }

  // ---------- the per-image fields, filled for one image, and its size h × w × d ----------
  {
    const X = ST.fields, ex = M.PLAN[M.EX_I], [hIn, wIn, dIn] = ex.size;
    const wk = asm('work', root, { title: `画像${M.EX_I + 1}:${ex.what}`, sub: "探究の1つの作品(仮の例)" });
    slab(wk, 3.6, 2.4, 3.6, [X - 6, 1.2, 0], { pal: 'base', tone: 'lo', name: "台座" });
    const top = column(wk, [X - 6, 2.4, 0], M.stageOf(M.EX_I), 1.6, { name: ex.what });
    const sz = asm('size', root, { title: "サイズ", sub: "高さ × 幅 × 奥行き、インチ" });
    const hr = rod(sz, { r: 0.05, pal: 'red', name: `高さ:${hIn} in` }), wr = rod(sz, { r: 0.05, pal: 'red', name: `幅:${wIn} in` }), dr = rod(sz, { r: 0.05, pal: 'red', name: `奥行き:${dIn} in` });
    const cd = asm('card', root, { title: "各画像の欄", sub: "材料、技法、デジタルツール、サイズ、出典の明記" });
    slab(cd, 10.6, 7.4, 0.2, [X + 4.2, 4.2, -0.6], { pal: 'board', tone: 'faint', name: "欄" });
    const k = 6 / 350, x0 = X + 1.4;
    const rows = M.FIELDS.map(([name, max], i) => {
      const y = 6.6 - i * 1.45;
      slab(cd, max * k, 0.44, 0.12, [x0 + max * k / 2, y, -0.4], { pal: 'base', tone: 'lo', name: `${name}:最大${max}文字` });
      return { name, max, y, fill: block(cd, 'red', `${name}：${M.EX_LEN[name]}文字`) };
    });
    let w = 0;
    labels.push(...rows.map(r => mark(r.name, () => V(x0 + 1.2, r.y + 0.6, -0.3), 'tick')),
      ...rows.map(r => live(() => V(x0 + r.max * k + 2.0, r.y, -0.3), () => `${Math.round(M.EX_LEN[r.name] * w)} / ${r.max}`, 'tick')),
      mark("サイズ（高さ × 幅 × 奥行き、インチ）", () => V(X + 8.9, 1.55, -0.3), 'tick'), live(() => V(X + 4.2, 1.0, -0.3), () => w > 0.5 ? M.sizeStr(ex) : '', 'mark'),
      live(() => w > 0.3 ? V(X - 8.6, (2.4 + top) / 2, 2) : null, () => `<i>高</i> ${hIn} in`, "vec red"),
      live(() => w > 0.3 ? V(X - 6, 2.0, 3.0) : null, () => `<i>幅</i> ${wIn} in`, "vec red"),
      live(() => w > 0.3 ? V(X - 3.4, 2.0, 1.2) : null, () => `<i>奥</i> ${dIn} in`, "vec red"));
    const h = top - 2.4, s2 = 0.8 * wIn / hIn * h / 2 + 0.5, d2 = 0.8 * dIn / hIn * h / 2 + 0.5;
    ups.push(s => {
      w = M.fieldsU(M.U(s, 'fields'));
      rows.forEach(r => { const L = M.EX_LEN[r.name] * k * w; r.fill.visible = L > 0.01; place(r.fill, x0, x0 + L, r.y - 0.2, r.y + 0.2, -0.3, -0.18); });
      const g = smooth(0.2, 0.5, w);
      setRod(hr, V(X - 8.2, 2.4, 1.9), V(X - 8.2, 2.4 + h * g, 1.9)); hr.visible = g > 0.01;
      setRod(wr, V(X - 6 - s2, 2.5, 2.2), V(X - 6 - s2 + 2 * s2 * g, 2.5, 2.2)); wr.visible = g > 0.01;
      setRod(dr, V(X - 3.6, 2.5, -d2), V(X - 3.6, 2.5, -d2 + 2 * d2 * g)); dr.visible = g > 0.01;
    });
  }

  // ---------- 2.B.1 practice: the same coil vessel, five times, steadier each time ----------
  {
    const X = ST.practice, n = M.WOB.length, TOR = new THREE.TorusGeometry(0.85, 0.15, 10, 40).rotateX(Math.PI / 2);
    const old = asm('attempts', root, { title: "これまでの試み", sub: "同じ器を、コイルごとに何度も何度も" });
    const now = asm('attempt', root, { title: "最新の試み", sub: "練習:同じ技法の繰り返し" });
    const coils = [];
    for (let a = 0; a < n; a++) {
      const x = X - 8 + a * 4;
      slab(old, 2.8, 1.2, 2.8, [x, 0.6, 0], { pal: 'base', tone: 'lo', name: "台座" });
      for (let i = 0; i < M.COILS; i++) {
        const amp = M.WOB[a] * 0.03, dx = (rand() - 0.5) * amp, dz = (rand() - 0.5) * amp, sx = 1 + (rand() - 0.5) * amp, sz = 1 + (rand() - 0.5) * amp;
        // the coil is drawn twice: paper once the attempt is done, red while it is being built
        const pos = [x + dx, 1.35 + i * 0.29, dz], name = `${a + 1}回目、コイル${i + 1}:±${M.WOB[a]} mm`;
        const p = part(old, TOR, { name, pos }), r = part(now, TOR, { pal: 'red', name, pos });
        p.scale.set(sx, 1, sz); r.scale.set(sx, 1, sz);
        coils.push({ a, i, p, r });
      }
    }
    let at = M.pracAt(0);
    labels.push(...M.WOB.map((wb, a) => mark(`${a + 1}回目<br>±${wb} mm`, () => V(X - 7 + a * 4, -0.4, 1.8), 'tick')),
      live(() => V(X, 5.6, 0), () => `${n}回中${at.k + 1}回目、コイル ${M.COILS}本中${at.coils}本目`, 'board'));
    ups.push(s => {
      const u = M.U(s, 'practice'), out = 1 - smooth(0.92, 1, u); at = M.pracAt(u);
      coils.forEach(c => { const built = c.a < at.k || (c.a === at.k && c.i < at.coils); c.p.visible = built && c.a < at.k && out > 0.02; c.r.visible = built && c.a === at.k && out > 0.02; });
    });
  }

  // ---------- 2.B.2 experimentation: what if…? three tests on the same form, beside the control ----------
  {
    const X = ST.experiment, L = 6, s = 1.8, hl = 0.3;
    const ct = asm('control', root, { title: "対照", sub: "もとの形のまま残し、比べるために使う" });
    const ts = asm('tests', root, { title: "テスト", sub: "実験:一度に1つだけ変える" });
    const xs = [X - 8, X - 2.6, X + 2.8, X + 8.2];
    xs.forEach((x, j) => slab(j ? ts : ct, 2.8, 0.8, 2.8, [x, 0.4, 0], { pal: 'base', tone: 'lo', name: "台座" }));
    for (let i = 0; i < L; i++) slab(ct, s, hl, s, [xs[0], 0.8 + hl / 2 + i * hl, 0], { pal: 'blue', name: "対照" });
    const lay = [], vd = [], tw = [];
    for (let i = 0; i < L; i++) {
      lay.push(block(ts, 'red', "テスト1:層に切る"));
      // the void test: each layer a frame of four bars around a plug that slides out
      vd.push({ bars: [0, 1, 2, 3].map(() => block(ts, 'red', "テスト2:空洞を貫通させる")), plug: block(ts, 'red', "テスト2:栓を抜いた状態") });
      const t = part(ts, bx(s, hl * 0.96, s, 0.02), { pal: 'red', name: "テスト3:各層を回す" }); t.userData.home = null; tw.push(t);
    }
    let at = { k: 0, u: 0 };
    // the running test's question is set in bold; a test not yet run has no label
    labels.push(mark('control', () => V(xs[0], 3.6, 0), "vec blue"), ...M.TESTS.map((t, j) => live(() => j <= at.k ? V(xs[j + 1], j % 2 ? 6.4 : 5.4, 0) : null, () => j === at.k ? `<b>${t.q}</b>` : t.q, 'mark')));
    ups.push(s0 => {
      at = M.testAt(s0);
      const reset = smooth(0.94, 1, M.U(s0, 'experiment')), g = j => (j < at.k ? 1 : j === at.k ? smooth(0.1, 0.6, at.u) : 0) * (1 - reset);
      const y0 = 0.8, g0 = g(0), g1 = g(1), g2 = g(2);
      for (let i = 0; i < L; i++) {
        const y = y0 + i * (hl + 0.32 * g0);
        place(lay[i], xs[1] - s / 2, xs[1] + s / 2, y + 0.01, y + hl - 0.01, -s / 2, s / 2);
        const yv = y0 + i * hl, x = xs[2], h = s * 0.3, c = s / 2;
        const [b0, b1, b2, b3] = vd[i].bars;
        place(b0, x - c, x + c, yv + 0.01, yv + hl - 0.01, -c, -c + h); place(b1, x - c, x + c, yv + 0.01, yv + hl - 0.01, c - h, c);
        place(b2, x - c, x - c + h, yv + 0.01, yv + hl - 0.01, -c + h, c - h); place(b3, x + c - h, x + c, yv + 0.01, yv + hl - 0.01, -c + h, c - h);
        const pz = 3.4 * g1; place(vd[i].plug, x - c + h, x + c - h, yv + 0.02, yv + hl - 0.02, -c + h + pz, c - h + pz); vd[i].plug.visible = g1 < 0.97;
        tw[i].position.set(xs[3], y0 + hl / 2 + i * hl, 0); tw[i].rotation.y = M.TESTS[2].deg * DEG * i / (L - 1) * g2;
      }
    });
  }

  // ---------- 2.B.3 revision: the actual state brought to the desired one, quickly, then after stopping to evaluate ----------
  {
    const X = ST.revise;
    const dz = asm('desired', root, { title: "望ましい状態", sub: "作品がめざすもの" });
    const ac = asm('actual', root, { title: "現状", sub: "いまの作品。修正中" });
    slab(ac, 9, 0.6, 4, [X, 0.3, 0], { pal: 'base', tone: 'lo', name: "台座" });
    // six blocks: desired, a stack that alternates out over its base and balances; actual, all leaning one way
    const B = [[3.2, 0.7], [2.8, 0.7], [2.6, 0.7], [2.4, 0.7], [2.2, 0.7], [2.0, 0.7]];
    const D = B.map((b, i) => [X + (i % 2 ? 0.9 : -0.9) * (i > 0), 0.6 + i * 0.72 + 0.35, 0, 0]);
    const A = B.map((b, i) => [X + 0.55 * i + 0.1 * i * i, 0.6 + i * 0.7 + 0.35, 0.3 * (i % 2), -0.06 * i]);
    B.forEach(([w, h], i) => slab(dz, w, h, 1.6, D[i].slice(0, 3), { pal: 'blue', name: "望ましい状態", opacity: 0.28 }));
    const bl = B.map(([w, h]) => { const m = part(ac, bx(w, h * 0.96, 1.5, 0.03), { pal: 'red', name: "現状" }); m.userData.home = null; return m; });
    let u = 0;
    labels.push(live(() => V(X, 6.4, 0), () => M.reviseStep(u), 'board'), mark('desired', () => V(X - 3.4, 4.2, 0.9), "vec blue"),
      live(() => V(X + 4.4, 3.2, 0.9), () => `差 ${Math.round(100 * M.gapOf(u))}%`, "vec red"));
    ups.push(s => {
      u = M.U(s, 'revise'); const r = M.reviseP(u), p = r.p * (1 - r.back);
      bl.forEach((m, i) => { m.position.set(lerp(A[i][0], D[i][0], p), lerp(A[i][1], D[i][1], p), lerp(A[i][2], D[i][2], p)); m.rotation.z = lerp(A[i][3], 0, p); });
    });
  }

  // ---------- the 15 images as made in the studio, in the order submitted; a cursor walks the sequence ----------
  {
    const X = ST.path, n = M.N_IMAGES;
    const fl = asm('floor', root, { title: "スタジオ", sub: "探究を、画像を提出する順に" });
    slab(fl, 34, 0.3, 9, [X, -0.15, 0], { pal: 'base', tone: 'lo', name: "スタジオの床" });
    const wk = asm('works', root, { title: "作品", sub: `15枚の画像のうち${M.COUNT.work}枚(仮の例)` });
    const pr = asm('process', root, { title: "制作過程の記録", sub: `${M.COUNT.process}枚の画像:試作、スケッチ、習作` });
    const dt = asm('details', root, { title: "Details（細部）", sub: `${M.COUNT.detail}枚のクローズアップ。意味のある場合だけ` });
    const at = i => [X - 15.4 + i * 2.2, 0, 1.6 * Math.sin(i * 0.7)];
    const items = M.PLAN.map((p, i) => {
      const [x, , z] = at(i), g = new THREE.Group(), name = `画像${i + 1}:${p.what}`;
      (p.kind === 'work' ? wk : p.kind === 'process' ? pr : dt).add(g);
      if (p.kind === 'work') { slab(g, 1.3, 1.0, 1.3, [x, 0.5, z], { pal: 'paper', tone: 'lo', name: "台座" }); column(g, [x, 1.0, z], M.stageOf(i), 0.75 + 0.012 * p.size[0], { name }); }
      else if (p.kind === 'process') { slab(g, 0.9, 0.6, 0.9, [x, 0.3, z], { pal: 'paper', tone: 'lo', name: "スタンド" }); card(g, [x, 1.3, z], 1.4, { name, tilt: 0.35 }); }
      else lens(g, [x, 2.4, z + 0.6], 0.65, { name });
      return g;
    });
    const cu = asm('cursor', root, { title: "いま見ている画像", sub: "順に1枚ずつ" });
    const ring = part(cu, new THREE.TorusGeometry(0.95, 0.07, 10, 48).rotateX(Math.PI / 2), { pal: 'red', tone: 'hi', name: "いま見ている画像" }); ring.userData.home = null;
    let k = 0, u = 0;
    labels.push(...M.PLAN.map((p, i) => live(() => k >= i ? V(at(i)[0], -0.55, at(i)[2] + 1.3) : null, () => `${i + 1}`, 'tick')),
      live(() => V(X - 6, 6.4, 0), () => { const p = M.PLAN[k]; return `画像${k + 1}:${p.kind === 'work' ? "作品" : p.kind === 'process' ? 'process' : "ディテール"}、サイズ ${M.sizeStr(p)}`; }, 'board'));
    ups.push(s => {
      u = M.U(s, 'path'); k = M.pathAt(u);
      const out = 1 - smooth(0.93, 1, u), f = smooth(0.02, 0.9, u) * n * 0.9999, c = Math.min(f, n - 1);
      items.forEach((g, i) => { g.visible = k >= i && out > 0.02; });
      const i0 = Math.floor(c), e = smooth(0.6, 1, c - i0), A = at(i0), B = at(Math.min(i0 + 1, n - 1));
      ring.position.set(lerp(A[0], B[0], e), 0.05, lerp(A[2], B[2], e)); ring.scale.setScalar(Math.max(out, 0.01)); ring.visible = out > 0.02;
    });
  }

  // ---------- the two writing prompts: 850 characters each, a draft over the limit, then cut to fit ----------
  {
    const X = ST.writing, NC = 21, cw = 0.5, gap = 0.08, x0 = X - 6.2;
    const lim = asm('limit', root, { title: "極限", sub: `スペースを含めて${M.PROMPT_MAX}文字` });
    const meters = M.DRAFTS.map((d, j) => {
      const y = j ? 1.6 : 5.0, key = j ? 'prompt2' : 'prompt1';
      const g = asm(key, root, { title: `記述プロンプト${j + 1}`, sub: j ? "練習、実験、修正を通じて探究がどう展開したか" : "探究と、それをどう展開し磨いたか" });
      slab(g, NC * (cw + gap) + 0.6, 1.6, 0.2, [x0 + NC * (cw + gap) / 2 - gap / 2, y, -0.3], { pal: 'board', tone: 'faint', name: `プロンプト ${j + 1}` });
      const cells = Array.from({ length: NC }, (_, i) => block(g, i < M.PROMPT_MAX / M.CELL ? (j ? 'blue' : 'red') : 'ink', i < M.PROMPT_MAX / M.CELL ? `プロンプト${j + 1}:50文字` : "制限超過"));
      const r = rod(lim, { r: 0.04, pal: 'ink', name: `${M.PROMPT_MAX}文字` }), lx = x0 + M.PROMPT_MAX / M.CELL * (cw + gap) - gap / 2;
      setRod(r, V(lx, y - 0.95, 0), V(lx, y + 0.95, 0));
      return { d, y, cells, n: 0 };
    });
    let u = 0;
    labels.push(...meters.map((m, j) => mark(`prompt ${j + 1}`, () => V(x0 - 1.4, m.y, 0), j ? "vec blue" : "vec red")),
      mark(`${M.PROMPT_MAX}`, () => V(x0 + 17 * (cw + gap), 6.25, 0), 'tick'),
      ...meters.map(m => live(() => V(x0 + NC * (cw + gap) + 1.6, m.y, 0), () => `${M.charsAt(m.d, u)}`, 'tick')));
    ups.push(s => {
      u = M.U(s, 'writing');
      meters.forEach(m => {
        const c = M.charsAt(m.d, u);
        m.cells.forEach((b, i) => { const f = Math.min(Math.max(c / M.CELL - i, 0), 1), x = x0 + i * (cw + gap); b.visible = f > 0.01; place(b, x, x + cw * f, m.y - 0.45, m.y + 0.45, -0.18, 0.12); });
      });
    });
  }

  // ---------- the rubric: four rows, each a lane of decision rules; a portfolio walks the gates to a score ----------
  {
    const X = ST.rubric, YR = [11.6, 8.4, 5.2, 2.0], gx = g => X - 5.2 + 4.2 * g, px = w => X - 5.9 + 4.2 * w, bxs = s => X + 7.6 + (s - 1) * 1.5;
    const sh = asm('sheet', root, { title: "Sustained Investigationのルーブリック", sub: "4つの行を、それぞれ1~3で個別に採点" });
    slab(sh, 24, 13.2, 0.3, [X, 6.8, -0.7], { pal: 'board', tone: 'faint', name: "採点基準" });
    const lanes = M.ROWS.map((row, j) => {
      const y = YR[j], g = asm(`row${row.key}`, root, { title: `行${row.key}：${row.name}`, sub: `セクションの${Math.round(100 * row.weight)}%・技能 ${row.skills}` });
      slab(g, 19.5, 0.2, 1.6, [X + 1.4, y - 1.0, 0], { pal: 'base', tone: 'lo', name: `${row.key}行` });
      row.gates.forEach((q, i) => {
        slab(g, 0.2, 2.0, 0.5, [gx(i) - 0.7, y, 0], { name: `判定ルール${i + 1}:${q.q}` });
        slab(g, 0.2, 2.0, 0.5, [gx(i) + 0.7, y, 0], { name: `判定ルール${i + 1}:${q.q}` });
        slab(g, 1.6, 0.2, 0.5, [gx(i), y + 1.1, 0], { name: `判定ルール${i + 1}:${q.q}` });
      });
      [1, 2, 3].forEach(sc => slab(g, 1.1, 0.45 * sc, 1.1, [bxs(sc), y - 0.9 + 0.225 * sc, 0], { pal: 'paper', name: `得点 ${sc}` }));
      const tok = dot(g, { r: 0.34, pal: 'red', name: "ポートフォリオ(仮の例)" }); tok.userData.home = null;
      const bar = block(g, 'ink', "いいえ:そのルールの得点になる");
      return { row, y, tok, bar, t: M.tokenAt(row, 0, 0) };
    });
    labels.push(...lanes.flatMap(({ row, y }) => [mark(`<b>${row.key}</b>`, () => V(X - 10.4, y + 0.5, 0.3), 'board'), mark(`${row.tag} · ${Math.round(100 * row.weight)}%`, () => V(X - 8.0, y - 0.4, 0.3), 'tick'),
      ...row.gates.map((q, i) => mark(q.short, () => V(gx(i) + 1.5, y - 1.5, 0.6), 'tick')), ...[1, 2, 3].map(sc => mark(`${sc}`, () => V(bxs(sc) + 0.1, y - 1.55, 0.6), 'tick'))]),
      ...lanes.map(l => live(() => l.t.drop > 0.9 && l.t.out < 0.5 ? V(bxs(l.t.sc), l.y + 0.9 + 0.45 * l.t.sc, 0.4) : null, () => `${l.t.sc}`, "vec red")));
    ups.push(s => {
      const { k, u } = M.rubAt(s);
      lanes.forEach(l => {
        const t = l.t = M.tokenAt(l.row, k, u), o = 1 - t.out, from = px(t.x), to = bxs(t.sc), land = l.y - 0.9 + 0.45 * t.sc + 0.34;
        const x = lerp(from, to, t.drop), y = lerp(l.y - 0.3, land, t.drop) + 1.6 * Math.sin(Math.PI * t.drop);
        l.tok.position.set(x, y, 0.1); l.tok.scale.setScalar(Math.max(o * smooth(0, 0.04, u), 0.01)); l.tok.visible = o > 0.02;
        // the gate it fails at swings a bar down across it
        const fails = t.stop < l.row.gates.length, b = smooth(0.5, 0.6, u) * o;
        l.bar.visible = fails && b > 0.01;
        if (fails) place(l.bar, gx(t.stop) - 0.6, gx(t.stop) + 0.6, l.y + 1.0 - 1.6 * b, l.y + 1.2 - 1.6 * b, -0.15, 0.15);
      });
    });
  }

  // ---------- authorship and AI: generative AI visits the early stages; the final work is the student's alone ----------
  {
    const X = ST.ai, n = M.STAGES.length, sx = i => X - 10 + i * 3;
    const stg = asm('stages', root, { title: "初期段階", sub: "調査、発想、練習、実験、修正" });
    M.STAGES.forEach((st, i) => {
      slab(stg, 2.0, 1.4, 2.0, [sx(i), 0.7, 0], { pal: 'base', tone: 'lo', name: st });
      if (i < 2) card(stg, [sx(i), 2.1, 0], 1.3, { name: st, tilt: 0.3 }); else column(stg, [sx(i), 1.4, 0], 0.15 + 0.15 * i, 0.8, { name: st });
    });
    const fn = asm('final', root, { title: "最終的に提出する作品", sub: "生徒自身が作る。生成AIは入れない" });
    slab(fn, 3.2, 1.8, 3.2, [X + 8.4, 0.9, 0], { pal: 'base', tone: 'lo', name: "台座" });
    column(fn, [X + 8.4, 1.8, 0], 1, 1.4, { pal: 'red', name: "最終的に提出する作品" });
    const br = asm('barrier', root, { title: "規則", sub: "生成AIは最終的に提出する作品を作ってはならない" });
    slab(br, 0.2, 6.2, 4.4, [X + 5.6, 3.1, 0], { pal: 'paper', name: "最終的に提出する作品では不可", opacity: 0.45 });
    const ai = asm('genai', root, { title: "生成AIツール", sub: "初期段階では可。明記と説明が必要" });
    slab(ai, 1.4, 1.0, 1.4, [X - 4, 8.2, 0], { pal: 'blue', name: "生成AIツール" });
    const tok = dot(ai, { r: 0.3, pal: 'blue', name: "生成AI" }); tok.userData.home = null;
    const ar = arrow(ai, 'blue', { r: 0.05, head: 0.4, headR: 0.18, name: "生成AI" });
    let at = { k: 0, u: 0 };
    labels.push(...M.STAGES.map((st, i) => mark(st, () => V(sx(i) + 1.1, i % 2 ? -1.2 : -0.5, 1.6), 'tick')), mark("最終的に提出する作品", () => V(X + 10.4, -0.5, 2.2), 'tick'),
      mark("生成AI", () => V(X - 4, 9.3, 0), "vec blue"),
      live(() => V(X, 11, 0), () => at.k < n ? `${M.STAGES[at.k]}:可` : "最終的に提出する作品:不可", 'board'));
    const S0 = V(X - 4, 7.6, 0.6);
    ups.push(s => {
      at = M.aiAt(s);
      const { k, u } = at, toFinal = k === n, T = toFinal ? V(X + 5.3, 3.4, 0.6) : V(sx(k), 3.0, 0.6);
      // there and back: out over the first half, back over the second; at the barrier it stops short and returns
      const go = smooth(0.05, 0.45, u), back = smooth(0.55, 0.95, u), f = go * (1 - back);
      tok.position.set(lerp(S0.x, T.x, f), lerp(S0.y, T.y, f) + 1.6 * Math.sin(Math.PI * f), lerp(S0.z, T.z, f));
      tok.visible = u > 0.03 && u < 0.97;
      setArrow(ar, S0, T1.subVectors(T, S0).normalize().multiplyScalar(1.4), ends(u, 0.1) * (toFinal ? 0 : 1));
      tok.scale.setScalar(toFinal ? 1 + 0.25 * Math.sin(Math.PI * smooth(0.4, 0.6, u)) : 1);
    });
  }

  return { labels, update: s => { for (const f of ups) f(s); } };
}
