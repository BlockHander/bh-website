// The figure: one scene per principle, spread along +x, the camera flying between them page by page. Every design is a
// paper picture plane standing up with thin paper shapes laid on it, made up for the figure (never a real work).
// Colour code: red is what the page is about (the focal point, the weight that moves, the break, the beat, the level
// being read, the line that connects, the group seen); blue the second thing (the eye travelling, the other hue in a
// contrast, a good score). Greys are the elements being arranged: value from paper through dark to ink.
// Every moving thing runs on loops whose periods divide the scene's run, so the motion never jumps.
import * as THREE from 'three';
import { part, box, cyl, shadeMat, lines, V } from '../engine/parts.js';
import { COLOR } from '../engine/colors.js';
import { rod, setRod } from '../kit.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, unity: 30, sym: 60, beam: 92, emph: 124, contrast: 156, pattern: 186, rhythm: 216, move: 248, scale: 280, fg: 316, juxt: 350, hier: 380, group: 408, closure: 438, rowd: 470 };

const TAU = 2 * Math.PI, DEG = Math.PI / 180, { smooth, frac, lerp } = M;
const mark = (html, at, cls = 'mark') => ({ cls, html, at });
const live = (at, text, cls = 'mark') => ({ cls, html: '', at, text });
const ends = (u, a = 0.1, b = 0.35, c = 0.75, d = 0.95) => smooth(a, b, u) * (1 - smooth(c, d, u));
const clamp01 = x => Math.min(Math.max(x, 0), 1);
const MAT = p => shadeMat(p);
// thin paper shapes, one unit across, sized by scale (the bevel is small enough not to show the stretch)
const D = 0.14, Z = 0.16;                                                      // shape thickness; the plane's face
const TILE = box(1, 1, D, 0.03), DISC = new THREE.CylinderGeometry(1, 1, D, 48).rotateX(Math.PI / 2);
const HALF = new THREE.CylinderGeometry(1, 1, D, 32, 1, false, 0, Math.PI).rotateX(Math.PI / 2);   // the half with x ≥ 0
const BALL = new THREE.SphereGeometry(1, 28, 18), BODY = new THREE.CylinderGeometry(0.75, 1, 1, 24);
const tile = (g, { pal = 'base', tone = 'mid', name, x = 0, y = 0, z = Z, w = 1, h = 1, rot = 0, ex, moves } = {}) => {
  const m = part(g, TILE, { pal, tone, name, pos: [x, y, z + D / 2], rot: [0, 0, rot * DEG], ex }); m.scale.set(w, h, 1); if (moves) m.userData.home = null; return m;
};
const disc = (g, { pal = 'base', tone = 'mid', name, x = 0, y = 0, z = Z, r = 1, ex, moves, geo = DISC, rot = 0 } = {}) => {
  const m = part(g, geo, { pal, tone, name, pos: [x, y, z + D / 2], rot: [0, 0, rot], ex }); m.scale.set(r, r, 1); if (moves) m.userData.home = null; return m;
};
const put = (m, x, y, w, h = w, rot = 0, z = Z) => { m.position.set(x, y, z + D / 2); m.scale.set(Math.max(w, 1e-3), Math.max(h, 1e-3), 1); m.rotation.z = rot * DEG; m.visible = w > 1e-3 && h > 1e-3; };
// the picture plane: a standing sheet of paper whose front face is at z = Z
// (its face sits a hair behind Z, so shapes laid on it never share a face with it)
const plane = (g, w, h, x, y, name = "画面", pal = 'paper') => part(g, box(w, h, Z - 0.02, 0.04), { pal, tone: 'lo', name, pos: [x, y, (Z - 0.02) / 2] });
// a flat shape cut out of paper (a zigzag half), given depth and set on the plane
const cut = (poly, depth = D) => new THREE.ExtrudeGeometry(new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1]))), { depth, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 });
const ring = (cx, cy, r, z, n = 96) => { const out = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU; out.push(cx + r * Math.cos(a), cy + r * Math.sin(a), z, cx + r * Math.cos(b), cy + r * Math.sin(b), z); } return out; };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];

  // ---------- opener: the same six shapes, scattered and then arranged ----------
  {
    const X = ST.open, { w: FW, h: FH } = M.FRAME_O;
    const fr = asm('frameO', root, { title: "画面（ピクチャープレーン）", sub: "2-D作品がつくられる平らな面" });
    plane(fr, FW, FH, X, 0);
    const gs = asm('shapesO', root, { title: "単体", sub: "5つの灰色の形: 原理が配置するもの" });
    const fo = asm('focalO', root, { title: "焦点", sub: "赤い円板: 形が配置されたとき、目が最初に行き着く場所" });
    const ms = M.SHAPES_O.map(s => s.kind === 'disc' ? disc(fo, { pal: s.pal, r: s.r, name: "赤い円板", moves: true }) : tile(gs, { pal: s.pal, w: s.w, h: s.h, name: s.key[0] === 's' ? "小さな正方形" : s.key === 'big' ? "大きなブロック" : "中くらいのブロック", moves: true }));
    let w = 0;
    labels.push(live(() => V(X, FH / 2 + 0.8, 0), () => w > 0.5 ? "配置: 原理が働いている" : "散らばり: 要素はあるが、デザインはない", 'board'),
      live(() => w > 0.95 ? V(X + 1.3, 3.1, 0.4) : null, () => "焦点", "vec red"),
      live(() => w > 0.95 ? V(X - 1.9, 4.4, 0.4) : null, () => 'rhythm', 'tick'),
      live(() => w > 0.95 ? V(X - 1.4, -4.1, 0.4) : null, () => "大きさの階層", 'tick'));
    ups.push(s => {
      w = M.openW(M.U(s, 'open'));
      M.SHAPES_O.forEach((sh, i) => { const x = X + lerp(sh.scat[0], sh.comp[0], w), y = lerp(sh.scat[1], sh.comp[1], w), r = lerp(sh.scat[2], sh.comp[2], w);
        if (sh.kind === 'disc') put(ms[i], x, y, sh.r); else put(ms[i], x, y, sh.w, sh.h, r); });
    });
  }

  // ---------- 2.1 unity and variety: a grid of like tiles, a few varied, then all ----------
  {
    const X = ST.unity, { cols, rows, pitch } = M.UNI;
    const fr = asm('frameU', root, { title: "画面（ピクチャープレーン）", sub: "1枚のシートに20枚のタイル" });
    plane(fr, 9, 7.4, X, 0.4);
    const tg = asm('tilesU', root, { title: "タイルのように、いくつかを変化させる", sub: "反復がそれらをまとめ、変化したものが目を飽きさせない" });
    const ts = M.UNI_VAR.map(() => tile(tg, { name: "タイル", moves: true }));
    const sc = asm('scaleU', root, { title: "単調から混沌へ", sub: "変化のない統一は退屈。統一のない変化はばらばらになる" });
    part(sc, box(8, 0.2, 0.2, 0.05), { pal: 'base', tone: 'lo', name: "はかり", pos: [X, -4.2, 0.2] });
    const mk = disc(sc, { pal: 'red', r: 0.26, z: 0.25, name: "今のデザイン", moves: true });
    const sx = v => X - 4 + 8 * v;
    let u = 0;
    labels.push(mark('monotony', () => V(sx(0), -4.85, 0.3), 'tick'), mark("変化のある統一", () => V(sx(M.UNI_FEW / M.UNI_N), -4.85, 0.3), 'tick'), mark('chaos', () => V(sx(1), -4.85, 0.3), 'tick'),
      live(() => V(X, 4.7, 0), () => `${M.UNI_N}枚のうち${M.uniK(u)}枚を変化: ${M.uniZone(M.uniK(u))}`, 'board'));
    ups.push(s => {
      u = M.U(s, 'unity');
      M.UNI_VAR.forEach((v, i) => { const a = M.uniA(u, i), c = i % cols, r = Math.floor(i / cols), sz = M.UNI.size * lerp(1, v.s, a);
        put(ts[i], X + (c - (cols - 1) / 2) * pitch + v.dx * a, 0.4 + (r - (rows - 1) / 2) * pitch + v.dy * a, sz, sz, v.rot * a);
        ts[i].material = MAT(a > 0.5 && v.dark ? 'dark' : 'base'); });
      put(mk, sx(M.uniV(u)), -4.2, 0.26, 0.26, 0, 0.18);
    });
  }

  // ---------- 2.2 symmetrical and radial balance ----------
  {
    const X = ST.sym, L = X - 4, R = X + 4;
    const sf = asm('symS', root, { title: "対称バランス", sub: "それぞれの形が、中心軸をはさんで鏡像になる" });
    plane(sf, 6.4, 7.6, L, 0);
    const ax = rod(sf, { pal: 'dark', tone: 'lo', r: 0.025, name: "対称軸" }); setRod(ax, V(L, -3.6, Z + 0.05), V(L, 3.6, Z + 0.05));
    const pr = asm('pairs', root, { title: "鏡像の対", sub: "同じ形が、軸から同じ距離で、両側にある" });
    const PAIRS = [{ y: 2.0, w: 1, h: 1.6, d: 1.4, pal: 'dark', k: 'tile' }, { y: -0.6, r: 0.55, d: 1.7, pal: 'base', k: 'disc' }, { y: -2.6, w: 0.6, h: 0.6, d: 0.8, pal: 'ink', k: 'tile' }];
    const pm = PAIRS.map(p => [-1, 1].map(sd => p.k === 'disc' ? disc(pr, { pal: p.pal, r: p.r, name: "鏡像の円板", moves: true }) : tile(pr, { pal: p.pal, w: p.w, h: p.h, name: "鏡像のブロック", moves: true })));
    tile(pr, { pal: 'red', w: 0.5, h: 0.5, x: L, y: 0.6, name: "軸上の形" });
    const rf = asm('radialS', root, { title: "放射バランス", sub: `${M.RADIAL.n}個の繰り返しが中心のまわりを回り、${M.RAD_STEP}°ずつ離れている` });
    plane(rf, 6.4, 7.6, R, 0);
    const piv = new THREE.Group(); piv.position.set(R, 0, 0); rf.add(piv);
    for (let i = 0; i < M.RADIAL.n; i++) { const a = i * M.RAD_STEP * DEG;
      tile(piv, { pal: 'dark', w: 0.45, h: 1.5, x: 1.6 * Math.cos(a + Math.PI / 2), y: 1.6 * Math.sin(a + Math.PI / 2), rot: i * M.RAD_STEP, name: "花びら" });
      disc(piv, { pal: 'base', r: 0.28, x: 2.65 * Math.cos(a + Math.PI / 2 + Math.PI / M.RADIAL.n), y: 2.65 * Math.sin(a + Math.PI / 2 + Math.PI / M.RADIAL.n), name: "外側の円板" }); }
    const ce = asm('centre', root, { title: "中心", sub: "放射デザインは目を中央へ引き寄せる" });
    disc(ce, { pal: 'red', r: 0.55, x: R, y: 0, name: "中心" });
    labels.push(mark('symmetrical', () => V(L, 4.5, 0), 'board'), mark('radial', () => V(R, 4.5, 0), 'board'), mark('axis', () => V(L, -4.05, 0.3), 'tick'), mark('center', () => V(R + 0.95, -0.55, 0.4), 'tick'));
    ups.push(s => {
      const u = M.U(s, 'sym'), b = 0.3 * Math.sin(TAU * u);
      PAIRS.forEach((p, i) => [-1, 1].forEach((sd, j) => { const x = L + sd * (p.d + b); if (p.k === 'disc') put(pm[i][j], x, p.y, p.r); else put(pm[i][j], x, p.y, p.w, p.h); }));
      piv.rotation.z = M.RAD_STEP * DEG * u;
    });
  }

  // ---------- 2.2 asymmetrical balance: a beam under the picture answers the moving weight ----------
  {
    const X = ST.beam, FY = 3.6, BY = -1.7, { bw, bh, bd, ss } = M.BAL;
    const fr = asm('frameB', root, { title: "画面（ピクチャープレーン）", sub: "垂直な中心線が支点" });
    plane(fr, 9, 5.6, X, FY);
    const cl = rod(fr, { pal: 'dark', tone: 'lo', r: 0.02, name: "中心線" }); setRod(cl, V(X, FY - 2.6, Z + 0.04), V(X, FY + 2.6, Z + 0.04));
    const bg = asm('bigB', root, { title: "大きな灰色のブロック", sub: `面積${M.BAL_BIG}、中心から${bd}` });
    tile(bg, { pal: 'dark', w: bw, h: bh, x: X - bd, y: FY - 0.4, name: "大きなブロック" });
    const sm = asm('smallB', root, { title: "小さな赤い正方形", sub: `面積${M.BAL_SMALL}: 釣り合うには中心から${M.BAL_D}の位置に置く必要がある` });
    const sq = tile(sm, { pal: 'red', w: ss, h: ss, y: FY + 0.6, name: "小さな正方形", moves: true });
    const bm = asm('beamB', root, { title: "視覚的な重さのてんびん", sub: "重さ × 距離の大きいほうの側へ傾く" });
    part(bm, new THREE.ConeGeometry(0.55, 1, 32), { pal: 'dark', name: "支点", pos: [X, BY - 0.6, 0] });
    // the beam and the two weights it carries turn together about the fulcrum's tip
    const pivs = [bm, bg, sm].map(g => { const p = new THREE.Group(); p.position.set(X, BY, 0); g.add(p); return p; });
    part(pivs[0], box(9, 0.2, 0.9, 0.05), { pal: 'paper', tone: 'hi', name: "はり", pos: [0, 0.1, 0] });
    part(pivs[1], box(bw, bh, 0.6, 0.04), { pal: 'dark', name: "大きなブロックの重さ", pos: [-bd, 0.2 + bh / 2, 0] });
    const wt = part(pivs[2], box(ss, ss, 0.6, 0.04), { pal: 'red', name: "小さな正方形の重さ" }); wt.userData.home = null;
    const g1 = rod(bg, { pal: 'dark', tone: 'faint', r: 0.012, name: "ガイド" }), g2 = rod(sm, { pal: 'red', tone: 'faint', r: 0.012, name: "ガイド" });
    let d = 0; const T1 = V(), T2 = V();
    labels.push(mark(`面積${M.BAL_BIG} × ${bd}`, () => V(X - bd, FY - 2.0, 0.4), 'tick'), live(() => V(X + d, FY + 1.5, 0.4), () => `面積${M.BAL_SMALL} × ${d.toFixed(1)}`, "vec red"),
      mark('fulcrum', () => V(X, BY - 1.5, 0.6), 'tick'));
    ups.push(s => {
      d = M.balD(M.U(s, 'beam'));
      put(sq, X + d, FY + 0.6, ss);
      const t = -M.balTilt(d) * DEG; pivs.forEach(p => { p.rotation.z = t; p.updateMatrixWorld(true); });
      wt.position.set(d, 0.2 + ss / 2, 0);
      // guides from each shape down to its weight on the beam
      pivs[1].localToWorld(T1.set(-bd, 0.2 + bh, 0)); setRod(g1, V(X - bd, FY - 0.4 - bh / 2, Z), T1);
      pivs[2].localToWorld(T2.set(d, 0.2 + ss, 0)); setRod(g2, V(X + d, FY + 0.6 - ss / 2, Z), T2);
    });
  }

  // ---------- 2.3 emphasis: one dot of a field made the focal point four ways ----------
  {
    const X = ST.emph, { cols, rows, pitch, r, focal, grow, iso } = M.EMPH;
    const fr = asm('frameE', root, { title: "画面（ピクチャープレーン）", sub: `似た点が${cols * rows}個並ぶ場` });
    plane(fr, 10, 7.2, X, 0);
    const fg = asm('fieldE', root, { title: "畑", sub: "似た点: 目立たせるまで、どれも目立たない" });
    const fc = asm('focalE', root, { title: "焦点", sub: "目立つようにされたひとつの点" });
    const ds = Array.from({ length: cols * rows }, (_, i) => i === focal ? disc(fc, { pal: 'dark', r, name: "焦点の点", moves: true }) : disc(fg, { pal: 'dark', r, name: "点", moves: true }));
    const red = disc(fc, { pal: 'red', r, z: Z + 0.02, name: "焦点の点", moves: true });
    const ld = asm('leadsE', root, { title: "収束する線", sub: "すべてがひとつの場所を向く線が、目をそこへ運ぶ" });
    const CORNERS = [[-4.6, 3.2], [4.6, 3.2], [-4.6, -3.2], [4.6, -3.2]], leads = CORNERS.map(() => rod(ld, { pal: 'ink', tone: 'hi', r: 0.04, name: "導線" }));
    let at = { k: 0, u: 0 };
    labels.push(live(() => V(X, 4.3, 0), () => `強調: ${M.METHODS[at.k].name}`, 'board'), live(() => V(X, -4.3, 0), () => M.METHODS[at.k].how, 'tick'));
    ups.push(s => {
      at = M.cycle(s, 'emph', M.METHODS.length);
      const w = ends(at.u, 0.08, 0.3, 0.75, 0.95), key = M.METHODS[at.k].key;
      const isoW = key === 'isolation' ? w : 0, conv = key === 'convergence' ? w : 0;
      let FX = 0, FY = 0;
      ds.forEach((m, i) => { const c = i % cols, rr = Math.floor(i / cols); let x = (c - (cols - 1) / 2) * pitch, y = (rr - (rows - 1) / 2) * pitch, sz = r;
        if (i === focal) { x = lerp(x, iso, isoW); y = lerp(y, 0, isoW); sz = r * (key === 'size' ? lerp(1, grow, w) : 1); FX = x; FY = y; }
        else { x = lerp(x, -1.6 + (c - (cols - 1) / 2) * pitch * 0.72, isoW); y = lerp(y, (rr - (rows - 1) / 2) * pitch * 0.72, isoW); }
        put(m, X + x, y, sz); });
      put(red, X + FX, FY, key === 'color' ? r * w : 0, key === 'color' ? r * w : 0, 0, Z + 0.02);
      CORNERS.forEach(([cx, cy], j) => { const A = V(X + cx * 0.92, cy * 0.92, Z + 0.05), B = V(X + FX, FY, Z + 0.05), dl = B.clone().sub(A), L0 = dl.length() - 0.7;
        if (conv < 0.01) { leads[j].visible = false; return; } setRod(leads[j], A, A.clone().addScaledVector(dl.normalize(), L0 * conv)); });
    });
  }

  // ---------- 2.4 contrast: one pair of tiles, four kinds of difference ----------
  {
    const X = ST.contrast, LX = X - 2.2, RX = X + 2.2, S = 2.4;
    const fr = asm('frameC', root, { title: "画面（ピクチャープレーン）", sub: "並んだ2つの形" });
    plane(fr, 9.4, 6, X, 0);
    const pc = asm('pairC', root, { title: "2人組", sub: "コントラストとは、どれだけ、何が違うか" });
    tile(pc, { pal: 'base', w: S, h: S, x: LX, name: "左のタイル" }); const lr = tile(pc, { pal: 'red', x: LX, z: Z + 0.02, name: "左のタイル、赤", moves: true });
    const rt = tile(pc, { pal: 'base', x: RX, name: "右のタイル", moves: true }), ri = tile(pc, { pal: 'ink', x: RX, z: Z + 0.02, name: "右のタイル、暗い", moves: true }),
      rb = tile(pc, { pal: 'blue', x: RX, z: Z + 0.02, name: "右のタイル、青", moves: true }), rd = disc(pc, { pal: 'base', x: RX, name: "右の円", moves: true });
    let at = { k: 0, u: 0 }, k = 0;
    labels.push(live(() => V(X, 3.8, 0), () => `コントラスト: ${M.CONTRASTS[at.k].name}`, 'board'), live(() => V(X, -3.6, 0), () => `${k < 0.5 ? 'low' : 'high'}: ${k < 0.5 ? M.CONTRASTS[at.k].low : M.CONTRASTS[at.k].high}`, 'tick'));
    ups.push(s => {
      at = M.cycle(s, 'contrast', M.CONTRASTS.length); k = M.contrastK(at.u);
      const key = M.CONTRASTS[at.k].key, sz = key === 'size' ? S * lerp(1, M.SMALL_C, k) : S, sh = key === 'shape' ? k : 0;
      put(rt, RX, 0, sz * (1 - sh), sz * (1 - sh)); put(rd, RX, 0, (sz / 2) * sh);
      put(ri, RX, 0, key === 'value' ? S * k : 0, key === 'value' ? S * k : 0, 0, Z + 0.02);
      put(rb, RX, 0, key === 'hue' ? S * k : 0, key === 'hue' ? S * k : 0, 0, Z + 0.02);
      put(lr, LX, 0, key === 'hue' ? S * k : 0, key === 'hue' ? S * k : 0, 0, Z + 0.02);
    });
  }

  // ---------- 2.5 repetition and pattern: one motif, a row, a grid, a break ----------
  {
    const X = ST.pattern, { cols, rows, pitch, brk } = M.PAT, BI = brk[1] * cols + brk[0];
    const fr = asm('frameP', root, { title: "画面（ピクチャープレーン）", sub: "ひとつのモチーフを繰り返す" });
    plane(fr, 9.4, 6.6, X, 0);
    const mo = asm('motifP', root, { title: "モチーフ", sub: "ひとつの単位: 角に暗い点がある明るい正方形" });
    const pa = asm('patternP', root, { title: "パターン", sub: `仕組みとして繰り返されるモチーフ: ${cols} × ${rows}` });
    const bk = asm('breakP', root, { title: "崩れ", sub: "回転して色のついた1つの単位: 目はまっすぐそこへ行く" });
    const units = Array.from({ length: M.PAT_N }, (_, i) => { const g = i === 0 ? mo : i === BI ? bk : pa;
      return { sq: tile(g, { pal: 'base', name: "正方形", moves: true }), dot: disc(g, { pal: 'ink', name: "点", moves: true }) }; });
    let u = 0;
    labels.push(live(() => V(X, 4.0, 0), () => M.patSay(u), 'board'));
    ups.push(s => {
      u = M.U(s, 'pattern'); const st = M.patStage(u);
      units.forEach(({ sq, dot }, i) => {
        const c = i % cols, r = Math.floor(i / cols), x = X + (c - (cols - 1) / 2) * pitch, y = ((rows - 1) / 2 - r) * pitch;
        const sc = i === 0 ? 1 : clamp01(st.row - c) * clamp01(st.grid - r) * (1 - st.out), turn = i === BI ? 90 * st.brk * (1 - st.out) : 0, a = turn * DEG;
        put(sq, x, y, sc, sc, turn);
        put(dot, x + sc * (0.25 * Math.cos(a) - 0.25 * Math.sin(a)), y + sc * (0.25 * Math.sin(a) + 0.25 * Math.cos(a)), 0.2 * sc, 0.2 * sc, 0, Z + 0.02);
        if (i === BI) dot.material = MAT(st.brk > 0.5 && st.out < 0.5 ? 'red' : 'ink');
      });
    });
  }

  // ---------- 2.5 rhythm: regular, alternating, progressive; a beat runs along them ----------
  {
    const X = ST.rhythm, { n, pitch, w } = M.RHY, BASE = [1.9, -0.8, -3.7];
    const fr = asm('frameR', root, { title: "画面（ピクチャープレーン）", sub: "3列の棒" });
    plane(fr, 10.6, 8.6, X, -0.15);
    const rowsG = M.RHYTHMS.map(r => asm(r.key, root, { title: `${r.name[0].toUpperCase()}${r.name.slice(1)}のリズム`, sub: r.how }));
    const bars = rowsG.map((g, row) => Array.from({ length: n }, (_, i) => { const h = M.rhyH(row, i); return tile(g, { pal: 'dark', w, h, x: X + (i - (n - 1) / 2) * pitch, y: BASE[row] + h / 2, name: "バー" }); }));
    const bt = asm('beatR', root, { title: "拍", sub: "目が1列に沿って、棒から棒へ進む" });
    const head = rod(bt, { pal: 'red', tone: 'lo', r: 0.03, name: "拍" });
    let px = 0;
    labels.push(...M.RHYTHMS.map((r, row) => mark(r.name, () => V(X - 5.9, BASE[row] + 0.7, 0.3), 'tick')));
    ups.push(s => {
      const c = M.clk(s, 'rhythm'); px = lerp(-n / 2 * pitch, n / 2 * pitch, frac(c * M.BEATS / M.RUN.rhythm));
      setRod(head, V(X + px, -4.1, Z + 0.25), V(X + px, 3.9, Z + 0.25));
      bars.forEach(row => row.forEach((b, i) => { b.material = MAT(Math.abs((i - (n - 1) / 2) * pitch - px) < pitch / 2 ? 'red' : 'dark'); }));
    });
  }

  // ---------- 2.6 movement: the eye's path through a layout ----------
  {
    const X = ST.move;
    const fr = asm('frameM', root, { title: "画面（ピクチャープレーン）", sub: "目を導くレイアウト" });
    plane(fr, M.MOVE.w, M.MOVE.h, X, 0);
    const ly = asm('layoutM', root, { title: "形", sub: "斜め線と2つの副次的な形が、目を先へ渡すように置かれている" });
    const P = M.STOPS.map(s => V(X + s.at[0], s.at[1], Z + 0.3)), dg = P[2].clone().sub(P[0]);
    tile(ly, { pal: 'dark', w: 0.45, h: dg.length() - 1.2, x: X + (M.STOPS[0].at[0] + M.STOPS[2].at[0]) / 2 - 0.35, y: (M.STOPS[0].at[1] + M.STOPS[2].at[1]) / 2 - 0.35, rot: Math.atan2(dg.y, dg.x) / DEG - 90, name: "斜め線" });
    tile(ly, { pal: 'base', w: 1.5, h: 1.5, x: X + M.STOPS[3].at[0], y: M.STOPS[3].at[1], name: "2番目の形" });
    tile(ly, { pal: 'base', w: 1.1, h: 1.1, x: X + M.STOPS[4].at[0], y: M.STOPS[4].at[1], rot: 15, name: "3番目の形" });
    const fo = asm('focalM', root, { title: "焦点", sub: "道すじが行き着き、戻る場所" });
    disc(fo, { pal: 'red', r: 0.9, x: X + M.STOPS[2].at[0], y: M.STOPS[2].at[1], name: "焦点" });
    const pt = asm('pathM', root, { title: "目の道すじ", sub: "見る人が形をたどる順" });
    const path = new THREE.CatmullRomCurve3(P, false, 'centripetal', 0.5);
    part(pt, new THREE.TubeGeometry(path, 160, 0.035, 8, false), { pal: 'blue', tone: 'lo', name: "道すじ" });
    const eye = part(pt, BALL, { pal: 'blue', tone: 'hi', name: "眼" }); eye.userData.home = null; eye.scale.setScalar(0.24);
    let u = 0;
    labels.push(live(() => V(X, 5.8, 0), () => `目は${M.STOPS[M.moveLeg(u) + 1].say}`, 'board'), mark('enters', () => V(X - 3.2, -4.6, 0.4), 'tick'));
    ups.push(s => {
      u = M.U(s, 'move'); const o = smooth(0, 0.04, u) * (1 - smooth(0.96, 1, u));
      // equal time per leg: the curve's own parameter passes each stop at k / (n − 1)
      path.getPoint(u, eye.position); eye.scale.setScalar(0.24 * Math.max(o, 1e-3));
    });
  }

  // ---------- 2.7 proportion (a figure in head-heights) and scale (works beside a viewer) ----------
  {
    const X = ST.scale, PX = X - 6, T = M.PROP.tall, k = 1 / M.IN_PER_UNIT;
    const fp = asm('figureP', root, { title: "頭身で測った人物", sub: `同じ身長を、${M.PROP.adult}頭身(大人)または${M.PROP.child}(幼児)に描く` });
    const head = part(fp, BALL, { pal: 'paper', name: "頭" }), body = part(fp, BODY, { pal: 'paper', name: "車体" }); head.userData.home = body.userData.home = null;
    const hp = asm('headsP', root, { title: "単位としての頭", sub: "プロポーションは、部分どうし、また部分と全体を比べる" });
    const ticks = Array.from({ length: 8 }, () => part(hp, box(0.5, 0.05, 0.05, 0.01), { pal: 'ink', name: "頭1つ分" })); ticks.forEach(t => { t.userData.home = null; });
    part(hp, box(0.06, T, 0.06, 0.01), { pal: 'dark', tone: 'lo', name: "高さ", pos: [PX - 1.2, T / 2, 0] });
    const wl = asm('formatsS', root, { title: "3つの形式", sub: `${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w}インチ`).join(', ')}` });
    part(wl, box(15, 7, 0.16, 0.04), { pal: 'board', tone: 'faint', name: "壁", pos: [X + 5.5, 3.5, -0.3] });
    const FX = { postcard: X + 0.9, poster: X + 2.6, mural: X + 8.4 }, EYE = 60 * k;
    M.FORMATS.forEach(f => { const h = f.h * k, w = f.w * k, y = f.key === 'mural' ? 0.5 + h / 2 : EYE;
      part(wl, box(w, h, 0.12, Math.min(0.04, h / 3)), { pal: f.key === 'mural' ? 'base' : 'dark', name: `${f.name[0].toUpperCase()}${f.name.slice(1)}`, pos: [FX[f.key], y, -0.12] }); });
    const vw = asm('viewerS', root, { title: "見る人", sub: `身長${M.VIEWER} in: スケールは体に対する大きさ` });
    const VH = M.VIEWER * k, VX = X - 2.6;
    part(vw, BODY, { pal: 'red', name: "見る人の体", pos: [VX, (VH - 0.5) / 2, 1.2] }).scale.set(0.5, VH - 0.5, 0.5);
    part(vw, BALL, { pal: 'red', name: "見る人の頭", pos: [VX, VH - 0.25, 1.2] }).scale.setScalar(0.25);
    part(vw, box(24, 0.1, 4, 0.03), { pal: 'base', tone: 'faint', name: "床", pos: [X + 2, -0.05, 0.6] });
    let H = M.PROP.adult;
    labels.push(live(() => V(PX, T + 0.9, 0), () => `${H.toFixed(1)}頭身`, 'board'),
      ...M.FORMATS.map(f => mark(f.name, () => V(FX[f.key], f.key === 'mural' ? 0.5 + f.h * k + 0.4 : EYE + f.h * k / 2 + 0.4, 0), 'tick')),
      mark('viewer', () => V(VX, VH + 0.45, 1.2), "vec red"));
    ups.push(s => {
      H = M.headsAt(M.U(s, 'scale')); const dh = T / H;
      head.position.set(PX, T - dh / 2, 0); head.scale.setScalar(dh / 2);
      body.position.set(PX, (T - dh) / 2, 0); body.scale.set(Math.min(0.55, dh * 0.75), T - dh, Math.min(0.4, dh * 0.6));
      ticks.forEach((t, i) => { const y = i * dh; t.visible = y <= T + 1e-6; t.position.set(PX - 1.2, y, 0); });
    });
  }

  // ---------- 2.8 figure/ground: stable, reversible, ambiguous ----------
  {
    const X = ST.fg, S = M.FG.side, G = S + 1.2, A = X - G, C = X + G, h = S / 2;
    const sf = asm('stableF', root, { title: "安定した図と地", sub: M.FG_KINDS[0].how });
    plane(sf, S, S, A, 0);
    const sd = disc(sf, { pal: 'ink', r: 0.75, name: "人物", moves: true });
    const rf = asm('reversF', root, { title: "反転する図と地", sub: M.FG_KINDS[1].how });
    // two halves split by a zigzag edge, equal in area: each in turn lifts forward as the figure
    const n = 2 * M.FG.teeth, edge = Array.from({ length: n + 1 }, (_, j) => [j % 2 ? M.FG.amp : -M.FG.amp, -h + j * S / n]);
    const left = part(rf, cut([[-h, -h], ...edge, [-h, h]]), { pal: 'ink', name: "暗い半分" }), right = part(rf, cut([[h, h], ...edge.slice().reverse(), [h, -h]]), { pal: 'paper', name: "明るい半分" });
    left.userData.home = right.userData.home = null;
    const af = asm('ambigF', root, { title: "あいまいな図と地", sub: M.FG_KINDS[2].how });
    tile(af, { pal: 'ink', w: h, h: S, x: C - h / 2, z: 0, name: "暗い地" }); tile(af, { pal: 'paper', w: h, h: S, x: C + h / 2, z: 0, name: "明るい地" });
    const ar = disc(af, { pal: 'ink', r: 0.85, geo: HALF, name: "円板の暗い半分", moves: true }), al = disc(af, { pal: 'paper', r: 0.85, geo: HALF, rot: Math.PI, name: "円板の明るい半分", moves: true });
    let u = 0;
    labels.push(...M.FG_KINDS.map((f, i) => mark(f.name, () => V(X + (i - 1) * G, h + 0.7, 0), 'board')),
      live(() => V(X + (u < 0.5 ? -1.1 : 1.1), -h - 0.5, 0.4), () => `図: ${M.fgSide(u)}の半分`, "vec red"), mark('figure', () => V(A, -h - 0.5, 0.4), "vec red"));
    ups.push(s => {
      u = M.U(s, 'fg'); const dz = 0.35 * (1 - smooth(0.44, 0.56, u) + smooth(0.94, 1, u));
      put(sd, A + 0.5 * Math.sin(TAU * u), 0.3 * Math.sin(2 * TAU * u), 0.75);
      left.position.set(X, 0, dz); right.position.set(X, 0, 0.35 - dz);
      const y = 1.0 * Math.sin(TAU * u); ar.position.set(C, y, Z - 0.02 + D / 2); al.position.set(C, y, Z - 0.02 + D / 2);
    });
  }

  // ---------- 2.9 connection and juxtaposition: two works side by side ----------
  {
    const X = ST.juxt, S = 4.4, { n, pitch, s: sq } = M.JUX;
    const fo = asm('orderJ', root, { title: "秩序", sub: `グリッドに並ぶ${n * n}個の正方形` });
    const fc = asm('chaosJ', root, { title: "無秩序", sub: "同じ正方形が転がり落ちている" });
    const ln = asm('lineJ', root, { title: "連結する線", sub: "1本の赤い線が両方の作品を貫き、1組に読める" });
    const pa = plane(fo, S, S, X - S / 2 - 0.3, 0), pb = plane(fc, S, S, X + S / 2 + 0.3, 0); pa.userData.home = pb.userData.home = null;
    const qa = Array.from({ length: n * n }, () => tile(fo, { pal: 'ink', name: "正方形", moves: true })), qb = Array.from({ length: n * n }, () => tile(fc, { pal: 'ink', name: "正方形", moves: true }));
    const la = rod(ln, { pal: 'red', r: 0.06, name: "連結する線" }), lb = rod(ln, { pal: 'red', r: 0.06, name: "連結する線" });
    let w = 0;
    labels.push(live(() => V(X, S / 2 + 0.8, 0), () => w > 0.5 ? "並置: 秩序と無秩序を並べる" : "並べた2つの作品", 'board'), live(() => V(X, -S / 2 - 0.55, 0.4), () => "連結: 両方を貫く1本の線", "vec red"));
    ups.push(s => {
      w = M.juxW(M.U(s, 'juxt')); const gap = 0.3 + 0.9 * w, ca = X - S / 2 - gap, cb = X + S / 2 + gap;
      pa.position.set(ca, 0, (Z - 0.02) / 2); pb.position.set(cb, 0, (Z - 0.02) / 2);
      for (let i = 0; i < n * n; i++) { const c = i % n, r = Math.floor(i / n), x = (c - (n - 1) / 2) * pitch, y = (r - (n - 1) / 2) * pitch + 0.2, j = M.JUX_SCAT[i];
        put(qa[i], ca + x, y, sq); put(qb[i], cb + x + j.dx * w, y + j.dy * w, sq, sq, j.rot * w); }
      setRod(la, V(ca - S / 2 + 0.25, -1.75, Z + 0.1), V(ca + S / 2, -1.75, Z + 0.1)); setRod(lb, V(cb - S / 2, -1.75, Z + 0.1), V(cb + S / 2 - 0.25, -1.75, Z + 0.1));
    });
  }

  // ---------- 2.10 hierarchy: nine equal blocks become a ranked layout, read level by level ----------
  {
    const X = ST.hier, VAL = ['ink', 'dark', 'base', 'base'];
    const fr = asm('frameH', root, { title: "ページ", sub: "9つのブロックのレイアウト" });
    plane(fr, 6.4, 8.4, X, 0);
    const bg = asm('blocksH', root, { title: "順位づけされたブロック", sub: "大きさ、明度、位置が、1番目、2番目、最後に何を読むかを伝える" });
    const bs = M.BLOCKS.map(() => tile(bg, { name: "物体", moves: true }));
    let u = 0, w = 0;
    labels.push(live(() => V(X, 5, 0), () => w < 0.5 ? "ヒエラルキーなし: 同じ9つのブロック、最初に読むものがない" : M.hierLevel(u) < 0 ? "ヒエラルキーあり: 1番目、2番目、最後の読み" : `${M.LEVELS[M.hierLevel(u)].name}: ${M.LEVELS[M.hierLevel(u)].by}`, 'board'),
      ...[0, 1, 2, 3].map(l => { const b = M.BLOCKS.find(x => x.lv === l); return live(() => w > 0.95 ? V(X - 3.6, b.rank[1], 0.4) : null, () => `${l + 1}`, M.hierLevel(u) === l ? "vec red" : 'tick'); }));
    ups.push(s => {
      u = M.U(s, 'hier'); w = M.hierW(u); const lv = M.hierLevel(u);
      M.BLOCKS.forEach((b, i) => { const p = b.flat.map((v, j) => lerp(v, b.rank[j], w)); put(bs[i], X + p[0], p[1], p[2], p[3]);
        bs[i].material = MAT(b.lv === lv ? 'red' : w > 0.5 ? VAL[b.lv] : 'base'); });
    });
  }

  // ---------- 2.11 Gestalt: proximity, then similarity ----------
  {
    const X = ST.group, { n, pitch, pull } = M.GRP;
    const fr = asm('frameG', root, { title: "画面（ピクチャープレーン）", sub: `似た点${n} × ${n}個` });
    plane(fr, 8, 8, X, 0);
    const dg = asm('dotsG', root, { title: "点", sub: "目は、近くにあるものと、似ているものをグループにする" });
    const rg = asm('redG', root, { title: "似たもの同士", sub: "類同: 同じ色はひとつのグループに見える" });
    const ds = Array.from({ length: n * n }, () => disc(dg, { pal: 'dark', r: 0.3, name: "点", moves: true }));
    const rs = Array.from({ length: n * n / 2 }, () => disc(rg, { pal: 'red', r: 0.3, name: "赤い点", moves: true }));
    let u = 0;
    labels.push(live(() => V(X, 4.8, 0), () => M.grpPhase(u), 'board'), live(() => V(X, -4.6, 0), () => M.GRP_SAY[M.grpPhase(u)], 'tick'));
    ups.push(s => {
      u = M.U(s, 'group'); const w = M.grpW(u), prox = M.grpPhase(u) === 'proximity'; let k = 0;
      for (let i = 0; i < n * n; i++) { const c = i % n, r = Math.floor(i / n), x = X + (c - (n - 1) / 2) * pitch + (prox ? pull * w * (c % 2 ? -1 : 1) : 0), y = (r - (n - 1) / 2) * pitch;
        put(ds[i], x, y, 0.3); if (r % 2 === 0) put(rs[k++], x, y, prox ? 0 : 0.3 * w, prox ? 0 : 0.3 * w, 0, Z + 0.02); }
    });
  }

  // ---------- 2.11 closure and continuation ----------
  {
    const X = ST.closure, CX = X - 3.6, KX = X + 3.6, { n, R } = M.CLO, chord = 2 * R * Math.sin(Math.PI / n);
    const fa = asm('dashesC', root, { title: "閉合", sub: `${n}本の破線の円: 目が隙間を閉じる` });
    plane(fa, 6.4, 6.4, CX, 0);
    lines(fa, ring(CX, 0, R, Z + 0.01), COLOR.lo);
    const ds = Array.from({ length: n }, () => part(fa, cyl(0.1, 1, 12), { pal: 'ink', tone: 'hi', name: "破線の1本" })); ds.forEach(d => { d.userData.home = null; });
    const fb = asm('curveC', root, { title: "連続", sub: "目は、隠すものの向こうまで線をたどる" });
    plane(fb, 6.4, 6.4, KX, 0);
    const pts = [[-2.7, -1.6], [-1.2, -1.4], [0, 0], [1.2, 1.4], [2.7, 1.6]].map(([x, y]) => V(KX + x, y, Z + 0.1));
    part(fb, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.08, 10, false), { pal: 'red', tone: 'hi', name: "直線" });
    const bc = asm('blockC', root, { title: "覆う形", sub: "線の一部を隠すが、目は1本の線として見る" });
    const blk = tile(bc, { pal: 'base', w: 1.4, h: 2.6, z: Z + 0.22, name: "覆う形", moves: true });
    let cov = 1;
    labels.push(mark('closure', () => V(CX, 3.9, 0), 'board'), mark('continuation', () => V(KX, 3.9, 0), 'board'),
      live(() => V(CX, -3.7, 0.4), () => `破線が${Math.round(100 * cov)}%を覆っても、まだひとつの円`, 'tick'));
    ups.push(s => {
      const u = M.U(s, 'closure'); cov = M.cloCover(u);
      ds.forEach((d, i) => { const a = (i + 0.5) / n * TAU; d.position.set(CX + R * Math.cos(a), R * Math.sin(a), Z + 0.1); d.rotation.set(0, 0, a); d.scale.set(1, chord * cov, 1); });
      put(blk, KX + M.CONT.slide * Math.sin(TAU * u), 0, 1.4, 2.6, 0, Z + 0.22);
    });
  }

  // ---------- 2.12 Sustained Investigation row D: fifteen works scored by the decision rules ----------
  {
    const X = ST.rowd, WX = X - 4.4, pitch = 1.75;
    const wk = asm('worksD', root, { title: "15の作品", sub: "各棒: 審査する人がひとつの画像に見るスキル(仮のもの)" });
    const bars = M.PORTS[0].levels.map((_, i) => { const c = i % 5, r = Math.floor(i / 5), x = WX + (c - 2) * pitch, y = (1 - r) * pitch * 1.25;
      plane(wk, 1.45, 1.9, x, y, "像"); return { x, y, b: tile(wk, { pal: 'dark', w: 0.5, name: "示されたスキル", moves: true }) }; });
    const rl = asm('rulesD', root, { title: "判断の規則", sub: "Sustained Investigation 評価基準のD観点を、順に問う" });
    const QY = [2.4, 0.4, -1.6], RX = X + 5.8;
    QY.forEach(y => part(rl, box(6.4, 1.5, 0.12, 0.04), { pal: 'board', tone: 'lo', name: "問い", pos: [RX, y, 0] }));
    const sc = asm('scoreD', root, { title: "得点", sub: "問いが止まる場所" });
    const mk = part(sc, BALL, { pal: 'red', tone: 'hi', name: "停止" }); mk.userData.home = null; mk.scale.setScalar(0.28);
    let at = { k: 0, u: 0 };
    const P = () => M.PORTS[at.k], sc_ = () => M.rowD(P().levels), stopAt = () => { const L = P().levels; return !L.some(l => l >= 3) ? 0 : !L.some(l => l >= 4) ? 1 : 2; };
    const ans = q => { const L = P().levels; if (q > stopAt()) return ''; return q === 0 ? (L.some(l => l >= 3) ? 'yes' : "いいえ: 1点") : q === 1 ? (L.some(l => l >= 4) ? 'yes' : "いいえ: 2点") : (L.every(l => l >= 3) ? "はい: 3点" : "いいえ: 2点"); };
    const QS = ["良いスキルを示す作品がいくつかあるか。", "高度なスキルを示す作品がいくつかあるか。", "すべての作品を通して、良いものから高度なものか。"];
    labels.push(live(() => V(WX, 3.9, 0), () => `ポートフォリオ${P().key}: ${[4, 3, 2, 1].map(l => `${M.count(P().levels, l)} ${M.SKILL[l]}`).join(', ')}`, 'board'),
      ...QS.map((q, i) => live(() => V(RX, QY[i] + 0.3, 0.2), () => q, 'mark')), ...QS.map((q, i) => live(() => ans(i) ? V(RX, QY[i] - 0.3, 0.2) : null, () => ans(i), 'mark')),
      live(() => V(RX, -3.2, 0), () => `D観点の得点は3点中${sc_()}点`, 'board'));
    ups.push(s => {
      at = M.cycle(s, 'rowd', M.PORTS.length); const nx = M.PORTS[(at.k + 1) % M.PORTS.length].levels, t = smooth(0.86, 1, at.u);
      bars.forEach(({ x, y, b }, i) => { const l = lerp(P().levels[i], nx[i], t), h = 0.36 * l, lr = Math.round(l);
        put(b, x, y - 0.75 + h / 2, 0.5, h); b.material = MAT(lr >= 4 ? 'red' : lr === 3 ? 'blue' : 'dark'); });
      mk.position.set(RX - 3.9, QY[stopAt()], 0.3); mk.scale.setScalar(0.28 * (1 - smooth(0.86, 0.9, at.u) + smooth(0.96, 1, at.u)) + 1e-3);
    });
  }

  return { labels, update: (s, look = {}) => { for (const f of ups) f(s, look); } };
}
