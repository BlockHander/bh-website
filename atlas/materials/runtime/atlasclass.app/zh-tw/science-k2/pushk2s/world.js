// The figure: one scene per idea along +x, the camera flying between them page by page. A cart pushed away and pulled
// back, a ball started and stopped, a soft and a hard push side by side, a ball turned around by a wall, a ball bumping
// a block, and a ramp tested at three heights. Floors are marked in steps. Colour code: red is the push or pull the
// page is about (the arrow, the string, the goal line); blue a second push (the one that stops, the push back).
// Every number comes from model.js.
import * as THREE from 'three';
import { ball, block, ground, slab, stroke, setStroke, cart, arrow, setArrow, mark, live, lines, pop, V, COLOR } from '../k2s.js';
import { part, box } from '../engine/parts.js';
import * as M from './model.js';

// where each scene sits along x
export const ST = { open: 0, startstop: 40, strength: 80, direction: 120, bump: 160, ramp: 200 };
const R = 0.35;                                   // every ball's radius

export function buildWorld(E) {
  const { scene, asm } = E;
  const root = new THREE.Group(); scene.add(root);
  const labels = [], ups = [];
  let now = 0;
  const S = M.STEP, X = V(1, 0, 0);
  // a floor from x0 marked every step from 0 to n, its top at y
  const floor = (parent, x0, n, y = 0, name = "地板") => {
    ground(parent, x0 - 1.4, x0 + n * S + 1.4, { y, d: 2.4, name });
    const seg = []; for (let k = 0; k <= n; k++) seg.push(x0 + k * S, y + 0.004, 1.2, x0 + k * S, y + 0.004, 0.75);
    lines(parent, seg, COLOR.axis);
    for (let k = 0; k <= n; k += 1) labels.push({ cls: 'tick k2', html: String(k), at: () => V(x0 + k * S, y - 0.3, 1.2) });
  };

  // ---------- opener: you push the cart away, then pull it back with a string ----------
  {
    const ox = ST.open, x0 = ox - 3;
    floor(root, x0, M.AWAY0 + 1);
    const yg = asm('you0', root, { title: "你", sub: "在推和拉的那個人" });
    part(yg, box(0.5, 2.4, 0.5, 0.06), { pal: 'dark', tone: 'mid', name: "你", pos: [x0 - 2.0, 1.2, 0] });
    labels.push(mark('you', V(x0 - 2.0, 2.8, 0)));
    const cg = asm('cart0', root, { title: "小車", sub: "只有東西推它或拉它,它才會動" });
    const c = cart(cg, { w: 1.8 }); c.children.forEach(m => { m.userData.home = null; });
    const fg = asm('force0', root, { title: "先推,再拉", sub: "推讓它離你遠去,拉讓它朝你過來" });
    const a = arrow(fg, 'red', { r: 0.06, head: 0.36, headR: 0.18, name: "推或拉" });
    const str = stroke(fg, { r: 0.025, pal: 'red', tone: 'hi', name: "繩" });
    labels.push(live(() => V(ox + 0.4, 3.4, 0), () => ({ push: "推:離開你", pull: "拉:朝向你", still: 'still' })[M.phase0(now)], 'num'));
    ups.push(t => {
      const x = x0 + 0.9 + M.cart0(t) * S, ph = M.phase0(t);
      c.position.set(x, 0, 0); c.roll(M.cart0(t) * S);
      if (ph === 'push') setArrow(a, V(x - 0.9 - 1.6, 0.95, 0.6), V(1.5, 0, 0)); else if (ph === 'pull') setArrow(a, V(x - 0.95, 0.95, 0.6), V(-1.5, 0, 0)); else a.visible = false;
      str.visible = ph === 'pull'; if (str.visible) setStroke(str, V(x0 - 1.75, 0.95, 0), V(x - 0.9, 0.95, 0));
    });
  }

  // ---------- 1.1 a push starts the ball; a push the other way stops it ----------
  {
    const ox = ST.startstop, x0 = ox - 2.6;
    floor(root, x0, M.STOP1 + 2);
    const bg = asm('ball1', root, { title: "一顆球", sub: "被推之前不動;被再推一次之前一直滾" });
    const b = ball(bg, R, { pal: 'paper', name: "球" });
    const pg = asm('push1', root, { title: "讓它開始滾的那一推", sub: "朝向球要去的方向" });
    const a = arrow(pg, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: "開始的推" });
    const sg = asm('stop1', root, { title: "讓它停下來的那一推", sub: "和球滾動的方向相反" });
    const s = arrow(sg, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "停下來的推" });
    labels.push(live(() => V(ox + 0.2, 2.4, 0), () => M.moving1(now) ? 'rolling' : 'still', 'num'));
    ups.push(t => {
      const x = x0 + M.ball1(t) * S; b.position.set(x, R, 0); b.rotation.z = -M.ball1(t) * S / R;
      const k = M.start1(t) * (1 - M.smooth(0.16, 0.22, M.U(t))); if (k > 0.05) setArrow(a, V(x - R - 1.3, R, 0.5), V(1.2 * k, 0, 0)); else a.visible = false;
      const q = M.stop1(t); if (q > 0.05) setArrow(s, V(x + R + 1.3, R, 0.5), V(-1.2 * q, 0, 0)); else s.visible = false;
    });
  }

  // ---------- 1.2 a soft push and a hard push: the hard one rolls farther ----------
  {
    const ox = ST.strength, x0 = ox - 3.4, n = M.HARD2 + 1, yS = 2.2, yH = -0.6;
    floor(root, x0, n, yS, "上層"); floor(root, x0, n, yH, "下層");
    const lane = (key, y, steps, len, title, sub) => {
      const g = asm(key, root, { title, sub });
      const b = ball(g, R, { pal: key === 'hard2' ? 'red' : 'paper', name: `${title},球` });
      const a = arrow(g, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: title });
      ups.push(t => {
        const d = steps * M.roll2(t) * S; b.position.set(x0 + d, y + R, 0); b.rotation.z = -d / R;
        const k = M.kick2(t); if (k > 0.05) setArrow(a, V(x0 - R - 0.2 - len, y + R, 0.5), V(len * k, 0, 0)); else a.visible = false;
      });
      labels.push(mark(title.toLowerCase(), V(x0 - 2.2, y + 1.1, 0)));
      labels.push(live(() => V(x0 + steps * S, y + 1.1, 0), () => M.roll2(now) > 0.97 ? `${steps} steps` : '', "num sm"));
    };
    lane('soft2', yS, M.SOFT2, 0.6, "輕推", `球滾了 ${M.SOFT2} 步`);
    lane('hard2', yH, M.HARD2, 1.6, "重推", `球滾了 ${M.HARD2} 步`);
  }

  // ---------- 1.3 the ball rolls to a wall, the wall pushes it back the other way ----------
  {
    const ox = ST.direction, x0 = ox - 2.8, xw = x0 + M.WALL3 * S + R + 0.15;
    floor(root, x0, M.WALL3);
    const bg = asm('ball3', root, { title: "一顆滾動的球", sub: "同一顆球,出去再回來" });
    const b = ball(bg, R, { pal: 'paper', name: "球" });
    const v = arrow(bg, 'blue', { r: 0.04, head: 0.26, headR: 0.12, name: "它往哪個方向滾" });
    const wg = asm('wall3', root, { title: "一面壁", sub: "它把球推回來,讓球轉了方向" });
    part(wg, box(0.3, 2.0, 2.2, 0.04), { pal: 'dark', tone: 'mid', name: "牆", pos: [xw + 0.15, 1.0, 0] });
    const p = arrow(wg, 'red', { r: 0.06, head: 0.34, headR: 0.17, name: "牆的推" });
    labels.push(live(() => V(ox + 0.2, 2.8, 0), () => M.goingOut3(now) ? "朝牆壁滾去" : "滾回來", 'num'));
    ups.push(t => {
      const d = M.ball3(t) * S, x = x0 + d; b.position.set(x, R, 0); b.rotation.z = -d / R;
      setArrow(v, V(x, R * 2 + 0.35, 0), V(M.goingOut3(t) ? 1 : -1, 0, 0));
      const k = M.hit3(t); if (k > 0.05) setArrow(p, V(xw - 0.05, R + 0.2, 0.5), V(-1.3 * k, 0, 0)); else p.visible = false;
    });
  }

  // ---------- 1.4 a rolling ball bumps a block: they push on each other ----------
  {
    const ox = ST.bump, x0 = ox - 3.4, bw = 1.0;
    floor(root, x0, M.GAP4 + M.SLIDE4 + 1);
    const bg = asm('ball4', root, { title: "一顆滾動的球", sub: "它撞到積木就停下來" });
    const b = ball(bg, R, { pal: 'paper', name: "球" });
    const back = arrow(bg, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "積木推了球" });
    const kg = asm('block4', root, { title: "一塊積木", sub: `它原本不動;這一碰把它推了 ${M.SLIDE4} 步` });
    const k = block(kg, [bw, bw, bw], { pal: 'red', name: "木塊", moving: true });
    const fwd = arrow(kg, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: "球推了積木" });
    const xb = x0 + M.GAP4 * S + R + bw / 2;
    labels.push(live(() => V(ox + 0.4, 2.6, 0), () => M.U(now) < M.HIT4 ? "球在滾" : M.U(now) < 0.88 ? "碰!積木動了" : '', 'num'));
    ups.push(t => {
      const d = M.ball4(t) * S; b.position.set(x0 + d, R, 0); b.rotation.z = -d / R;
      const xk = xb + M.block4(t) * S; k.position.set(xk, bw / 2, 0);
      const q = M.bump4(t);
      if (q > 0.05) { setArrow(fwd, V(xk - bw / 2, bw + 0.6, 0.5), V(1.3 * q, 0, 0)); setArrow(back, V(x0 + d, bw + 0.6, 0.5), V(-1.3 * q, 0, 0)); } else fwd.visible = back.visible = false;
    });
  }

  // ---------- 1.5 testing a design: ramps of 1, 2 and 3 blocks; which one gets the ball past the goal? ----------
  {
    const ox = ST.ramp, foot = ox - 3.6, L = 2.6, BH = 0.55, n = M.dist5(3) + 1;
    floor(root, foot, n);
    const rg = asm('ramp5', root, { title: "斜面", sub: `${M.HEIGHTS5.join(', ')} 塊積木高,一次一個測試` });
    const wedge = slab(rg, [[-L, 0], [0, 0], [-L, 1]], { depth: 1.2, pal: 'paper', name: "斜面", z: -0.6 }); wedge.userData.home = null; wedge.position.x = foot;
    const blocks = M.HEIGHTS5.map((_, i) => block(rg, [0.7, BH * 0.96, 1.2], { pal: 'base', name: `區塊 ${i + 1}`, pos: [foot - L - 0.35, BH * (i + 0.5), 0], moving: true }));
    const bg = asm('ball5', root, { title: "球", sub: "每次都從斜坡最上面放手" });
    const b = ball(bg, R, { pal: 'paper', name: "球" });
    const gg = asm('goal5', root, { title: "目標線", sub: `離斜坡底部 ${M.GOAL5} 步` });
    const goal = part(gg, box(0.1, 0.03, 2.4, 0.01), { pal: 'red', tone: 'hi', name: "目標線", pos: [foot + M.GOAL5 * S, 0.02, 0] });
    labels.push(mark('goal', goal.position.clone().add(V(0, 1.5, 0)), "num red"));
    const flags = M.HEIGHTS5.map(h => { const m = ball(bg, R * 0.5, { pal: 'blue', name: `${h} 塊積木高的斜坡,球停在哪裡` }); m.position.set(foot + M.dist5(h) * S, R * 0.5, 0.6); return m; });
    labels.push(live(() => V(ox + 0.6, 3.6, 0), () => { const h = M.HEIGHTS5[M.trial5(now)], r = M.roll5(now) > 0.97; return `${h} 塊積木${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}高${r ? `:${M.dist5(h)} 步,${M.reaches5(h) ? "滾過了目標" : "沒到目標"}` : ''}`; }, 'num'));
    const top = V(), tmp = V();
    ups.push(t => {
      const i = M.trial5(t), h = M.HEIGHTS5[i], H = h * BH;
      wedge.scale.y = H; blocks.forEach((m, j) => { m.visible = j < h; });
      top.set(foot - L + 0.25, H * (1 - 0.25 / L) + R * 1.1, 0);
      const dn = M.down5(t), r = M.roll5(t);
      if (r <= 0.001) tmp.lerpVectors(top, V(foot, R, 0), dn); else tmp.set(foot + r * M.dist5(h) * S, R, 0);
      b.position.copy(tmp); b.rotation.z = -(tmp.x - top.x) / R;
      flags.forEach((m, j) => pop(m, j < i || (j === i && r > 0.97) ? 1 : 0, R * 0.5));
    });
  }

  return { labels, update: (s) => { now = s.c; for (const f of ups) f(s.c); } };
}
