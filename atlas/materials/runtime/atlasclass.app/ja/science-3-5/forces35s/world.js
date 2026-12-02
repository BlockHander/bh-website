// The figure: one scene per idea, spread along +x, the camera flying between them page by page. Paper solids: a tug
// of war, a ball turned by a push, a swing keeping its beat, two bar magnets, and a cabinet door with a magnet latch.
// Colour code: red for the force the page is about (the push, the extra pull, the flag that shows which way the rope
// goes, a magnet's north pole, the swinging bob, the latch magnet); blue for a magnet's south pole and the other team.
import * as THREE from 'three';
import { part, box, cyl, arrow, setArrow, xAxis } from '../engine/parts.js';
import { V, mark, mover, ends, pawn, ground, ball } from '../sci.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { tug: 0, push: 30, swing: 60, magnets: 90, latch: 120 };

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;

  // ---------- opener and 1.2: a tug of war, 4 against 4, then a fifth child joins the right ----------
  {
    const x0 = ST.tug, gap = 0.9;
    const fl = asm('floor1', root, { title: "地", sub: "真ん中に線がひいてある" });
    ground(fl, x0, 16, 4, { name: "地面" });
    part(fl, box(0.06, 0.02, 3.6, 0.005), { pal: 'ink', tone: 'mid', pos: [x0, 0.01, 0], name: "真ん中の線" });
    const rp = asm('rope1', root, { title: "綱", sub: "強く引くほうへ動く" });
    const rope = new THREE.Group(); rp.add(rope);
    part(rope, xAxis(cyl(0.05, 13, 12)), { pal: 'base', tone: 'mid', pos: [0, 1.0, 0], name: "ロープ" });
    const flag = part(rope, box(0.08, 0.6, 0.5, 0.01), { pal: 'red', tone: 'hi', pos: [0, 0.68, 0], name: "旗" });
    flag.userData.home = null;
    const lt = asm('left1', root, { title: "左のチーム", sub: `左に引く子ども ${M.LEFT} 人` });
    const rt = asm('right1', root, { title: "右のチーム", sub: `右に引く子ども ${M.RIGHT} 人、そのあと ${M.RIGHT2} 人` });
    const left = [...Array(M.LEFT)].map((_, i) => pawn(lt, { pal: 'paper', pos: [-1.6 - i * gap, 0, 0], name: "左のチーム" }));
    const right = [...Array(M.RIGHT2)].map((_, i) => pawn(rt, { pal: i < M.RIGHT ? 'blue' : 'red', pos: [1.6 + i * gap, 0, 0], name: i < M.RIGHT ? "右のチーム" : "5人目の子" }));
    const fs = asm('forces1', root, { title: "2つの引き", sub: "等しい引きはつりあい、等しくない引きは綱を動かす" });
    const aL = arrow(fs, 'dark', { r: 0.05, head: 0.3, headR: 0.14, name: "左の引き" }), aR = arrow(fs, 'blue', { r: 0.05, head: 0.3, headR: 0.14, name: "右の引き" });
    const net = arrow(fs, 'red', { r: 0.06, head: 0.34, headR: 0.16, name: "つりあっていない：綱が動く" });
    let s = 0;
    ups.push(c => {
      s = M.shift(c); const j = M.joined(c), [pl, pr] = M.pullsAt(c);
      rope.position.set(x0 + s, 0, 0);
      left.forEach((p, i) => p.position.set(x0 - 1.6 - i * gap + s, 0, 0));
      right.forEach((p, i) => { p.position.set(x0 + 1.6 + i * gap + s, 0, 0); if (i >= M.RIGHT) p.scale.setScalar(Math.max(j, 0.001)); });
      setArrow(aL, V(x0 + s, 2.4, 0), V(-0.45 * M.LEFT, 0, 0)); setArrow(aR, V(x0 + s, 2.4, 0), V(0.45 * (M.RIGHT + j * M.JOIN), 0, 0));
      setArrow(net, V(x0 + s, 3.1, 0), V(0.45 * (pr - pl), 0, 0), pr > pl ? 1 : 0);
    });
    labels.push(mark('balanced', () => M.pullsAt(now)[1] === M.LEFT ? V(x0 + s, 3.2, 0) : null, 'vec'),
      mark('unbalanced', () => M.pullsAt(now)[1] > M.LEFT ? V(x0 + s + 0.4, 3.7, 0) : null, "vec red"),
      mark('middle', () => V(x0, -0.3, 1.8), 'tick'));
  }

  // ---------- 1.1 a push from the side turns a rolling ball ----------
  {
    const x0 = ST.push;
    const fl = asm('floor2', root, { title: "床", sub: "平らなので、ボールは一直線にころがる" });
    part(fl, box(16, 0.2, 9, 0.02), { pal: 'base', tone: 'lo', pos: [x0, -0.1, -1.5], name: "床" });
    const bg = asm('ball2', root, { title: "ボール", sub: "押されて曲がるまで、まっすぐころがる" });
    const b = mover(bg, ball, { pal: 'paper', tone: 'hi', name: "球" });
    // its path: in along x, then off at 45° after the push
    const pg = asm('path2', root, { title: "その経路", sub: "直線、押されたところで曲がり、また直線" });
    const t1 = M.KICK * M.RUN * M.SPEED, rad = M.TURN * Math.PI / 180, t2 = (1 - M.KICK) * M.RUN * M.SPEED;
    part(pg, xAxis(cyl(0.03, t1, 8)), { pal: 'dark', tone: 'lo', pos: [x0 - t1 / 2, 0.01, 0], name: "押される前の道" });
    const after = part(pg, xAxis(cyl(0.03, t2, 8)), { pal: 'dark', tone: 'lo', pos: [x0 + t2 / 2 * Math.cos(rad), 0.01, -t2 / 2 * Math.sin(rad)], name: "押されたあとの道" });
    after.rotation.y = rad;
    part(pg, xAxis(cyl(0.02, 4, 8)), { pal: 'dark', tone: 'faint', pos: [x0 + 2, 0.01, 0], name: "本当なら進んでいた道" });
    const kg = asm('push2', root, { title: "押す力", sub: "横から：ボールの向きを変える" });
    const kick = arrow(kg, 'red', { r: 0.07, head: 0.36, headR: 0.18, name: "押す" });
    const mv = asm('motion2', root, { title: "ボールの動き", sub: "どちらの向きに、どれだけ速く" });
    const go = arrow(mv, 'blue', { r: 0.04, head: 0.24, headR: 0.1, name: "動く向き" });
    ups.push(c => {
      const [x, z] = M.ball1(c), u = M.U(c), k = ends(u, 0.05);
      b.position.set(x0 + x, 0.5, z); b.scale.setScalar(0.5 * k + 0.001);
      const after = u > M.KICK, d = after ? V(Math.cos(rad), 0, -Math.sin(rad)) : V(1, 0, 0);
      setArrow(go, V(x0 + x, 1.25, z), d.multiplyScalar(1.4), k);
      setArrow(kick, V(x0 + 0.1, 0.5, 2.6), V(0, 0, -2.0), M.pushing(c) ? 1 : 0);
    });
    labels.push(mark('push', () => M.pushing(now) ? V(x0 + 0.1, 1.0, 2.8) : null, "vec red"),
      mark('before', () => V(x0 - 3.5, 0, 0.6), 'tick'), mark('after', () => V(x0 + 3.4, 0, -2.4), 'tick'),
      mark("押す力なし：まっすぐ進む", () => V(x0 + 3.4, 0, 0.6), 'tick'));
  }

  // ---------- 1.3 a swing keeps its beat ----------
  {
    const x0 = ST.swing, top = 4.6, L = 3.6;
    const fr = asm('frame3', root, { title: "額縁", sub: "ブランコを上でささえる" });
    part(fr, xAxis(cyl(0.08, 4, 16)), { pal: 'dark', tone: 'mid', pos: [x0, top, 0], name: "上の横棒" });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const leg = part(fr, cyl(0.07, 4.7, 12), { pal: 'dark', tone: 'mid', pos: [x0 + sx * 1.9, top / 2, sz * 0.9], name: "脚" }); leg.rotation.x = -sz * 0.2; }
    ground(fr, x0, 9, 4);
    const sw = asm('bob3', root, { title: "ブランコ", sub: `約 ${M.PERIOD} 秒ごとに行ったり来たり` });
    const pivot = new THREE.Group(); pivot.position.set(x0, top, 0); sw.add(pivot);
    part(pivot, cyl(0.025, L, 8), { pal: 'ink', tone: 'mid', pos: [0, -L / 2, 0], name: "鎖" });
    part(pivot, box(0.9, 0.12, 0.6, 0.03), { pal: 'red', tone: 'hi', pos: [0, -L, 0], name: "座席" });
    const gh = asm('ends3', root, { title: "2つの端", sub: "両はしでちょっと止まり、またもどる" });
    for (const sgn of [-1, 1]) { const a = sgn * M.AMP * Math.PI / 180; part(gh, box(0.9, 0.12, 0.6, 0.03), { pal: 'paper', tone: 'faint', pos: [x0 + L * Math.sin(a), top - L * Math.cos(a), 0], rot: [0, 0, a], name: "ブランコのはし" }); }
    ups.push(c => { pivot.rotation.z = M.angle(c) * Math.PI / 180; });
    labels.push(mark("真下", () => V(x0, top - L - 0.6, 0.4), 'tick'));
  }

  // ---------- 1.4 two bar magnets: opposite poles pull together, the same poles push apart ----------
  {
    const x0 = ST.magnets, W = 2.4, Hh = 0.5, D = 0.7;
    const tb = asm('table4', root, { title: "表", sub: "なめらかで、磁石がすべれる" });
    ground(tb, x0 + 1, 10, 3, { name: "台" });
    const A = asm('magA4', root, { title: "動かないように持った棒磁石", sub: "N極（赤）は右を向いている" });
    part(A, box(W / 2, Hh, D, 0.02), { pal: 'blue', tone: 'mid', pos: [x0 - 3 * W / 4, Hh / 2, 0], name: "S 極" });
    part(A, box(W / 2, Hh, D, 0.02), { pal: 'red', tone: 'hi', pos: [x0 - W / 4, Hh / 2, 0], name: "N 極" });
    const B = asm('magB4', root, { title: "自由にすべる磁石", sub: "ふれなくても、引きよせられたり、はじかれたりする" });
    const bm = new THREE.Group(); B.add(bm);
    part(bm, box(W / 2, Hh, D, 0.02), { pal: 'blue', tone: 'mid', pos: [-W / 4, 0, 0], name: "S 極" });
    part(bm, box(W / 2, Hh, D, 0.02), { pal: 'red', tone: 'hi', pos: [W / 4, 0, 0], name: "N 極" });
    const fg = asm('force4', root, { title: "磁気力", sub: "磁石が近いほど強い" });
    const f = arrow(fg, 'red', { r: 0.06, head: 0.3, headR: 0.15, name: "磁石の力" });
    let gx = 0;
    ups.push(c => {
      const g = M.gap(c), t = M.turned(c);
      gx = x0 + g + W / 2;
      bm.position.set(gx, Hh / 2 + 0.6 * Math.sin(Math.PI * t), 0); bm.rotation.y = Math.PI * t;
      const len = Math.min(2.2, 0.9 / (g + 0.6) ** 2 + 0.25), dir = M.attracts(c) ? -1 : 1;
      setArrow(f, V(gx + (dir < 0 ? -W / 2 + 0.2 : W / 2 + 0.1) * 1, Hh + 0.75, 0), V(dir * len, 0, 0), t > 0.05 && t < 0.95 ? 0 : 1);
    });
    const poleL = i => () => { const t = M.turned(now), flip = t > 0.5; const side = (i === 0) !== flip ? -1 : 1; return V(gx + side * W / 4, Hh + 0.9 + 0.6 * Math.sin(Math.PI * t), 0.4); };
    labels.push(mark('S', () => V(x0 - 3 * W / 4, Hh + 0.35, 0.4), "vec blue"), mark('N', () => V(x0 - W / 4, Hh + 0.35, 0.4), "vec red"),
      mark('S', poleL(0), "vec blue"), mark('N', poleL(1), "vec red"),
      mark("引きよせあう", () => M.attracts(now) && M.turned(now) < 0.05 ? V(x0 + 1.5, 2.2, 0) : null, 'mark'),
      mark("しりぞけあう", () => !M.attracts(now) && M.turned(now) > 0.95 ? V(x0 + 1.5, 2.2, 0) : null, 'mark'));
  }

  // ---------- 1.5 a cabinet door with a magnet latch ----------
  {
    const x0 = ST.latch, W = 2.4, H = 3, D = 1.6;
    const cb = asm('cabinet5', root, { title: "キャビネット", sub: "ちょうつがいで開く戸のついた箱" });
    ground(cb, x0, 8, 4);
    part(cb, box(0.1, H, D, 0.01), { pal: 'paper', tone: 'mid', pos: [x0 - W / 2, H / 2, 0], name: "辺" });
    part(cb, box(0.1, H, D, 0.01), { pal: 'paper', tone: 'mid', pos: [x0 + W / 2, H / 2, 0], name: "辺" });
    part(cb, box(W, 0.1, D, 0.01), { pal: 'paper', tone: 'mid', pos: [x0, H, 0], name: "最高点" });
    part(cb, box(W, 0.1, D, 0.01), { pal: 'paper', tone: 'mid', pos: [x0, 0.05, 0], name: "最下点" });
    part(cb, box(W, H, 0.08, 0.01), { pal: 'base', tone: 'lo', pos: [x0, H / 2, -D / 2], name: "背もたれ" });
    const lm = asm('magnet5', root, { title: "とめ具の磁石", sub: "戸棚の、戸のふちのそばについている" });
    part(lm, box(0.24, 0.5, 0.2, 0.02), { pal: 'red', tone: 'hi', pos: [x0 + W / 2 - 0.2, H / 2, D / 2 - 0.12], name: "とめ具の磁石" });
    const dr = asm('door5', root, { title: "扉", sub: "ふちの鋼の板が磁石に引きつけられる" });
    const hinge = new THREE.Group(); hinge.position.set(x0 - W / 2, 0, D / 2 + 0.05); dr.add(hinge);
    part(hinge, box(W, H, 0.1, 0.02), { pal: 'paper', tone: 'mid', pos: [W / 2, H / 2, 0], name: "ドア" });
    part(hinge, box(0.2, 0.44, 0.06, 0.01), { pal: 'dark', tone: 'mid', pos: [W - 0.2, H / 2, -0.08], name: "鋼の板" });
    part(hinge, cyl(0.07, 0.3, 12), { pal: 'ink', tone: 'mid', pos: [W - 0.35, H / 2 - 0.5, 0.12], rot: [Math.PI / 2, 0, 0], name: "つまみ" });
    ups.push(c => { hinge.rotation.y = -M.doorOpen(c) * M.DOOR_DEG * Math.PI / 180; });
    labels.push(mark('magnet', () => V(x0 + W / 2 + 0.4, H / 2 + 0.6, D / 2), 'mark'), mark('hinge', () => V(x0 - W / 2 - 0.4, H + 0.3, D / 2), 'tick'),
      mark('shut', () => M.doorOpen(now) < 0.02 ? V(x0, H + 0.6, D / 2) : null, "vec red"));
  }

  return { labels, update: s => { now = s.c; for (const f of ups) f(s.c); } };
}
