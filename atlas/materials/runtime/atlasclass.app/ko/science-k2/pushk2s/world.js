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
  const floor = (parent, x0, n, y = 0, name = "바닥") => {
    ground(parent, x0 - 1.4, x0 + n * S + 1.4, { y, d: 2.4, name });
    const seg = []; for (let k = 0; k <= n; k++) seg.push(x0 + k * S, y + 0.004, 1.2, x0 + k * S, y + 0.004, 0.75);
    lines(parent, seg, COLOR.axis);
    for (let k = 0; k <= n; k += 1) labels.push({ cls: 'tick k2', html: String(k), at: () => V(x0 + k * S, y - 0.3, 1.2) });
  };

  // ---------- opener: you push the cart away, then pull it back with a string ----------
  {
    const ox = ST.open, x0 = ox - 3;
    floor(root, x0, M.AWAY0 + 1);
    const yg = asm('you0', root, { title: "당신", sub: "밀고 당기는 사람" });
    part(yg, box(0.5, 2.4, 0.5, 0.06), { pal: 'dark', tone: 'mid', name: "당신", pos: [x0 - 2.0, 1.2, 0] });
    labels.push(mark('you', V(x0 - 2.0, 2.8, 0)));
    const cg = asm('cart0', root, { title: "수레", sub: "무언가가 밀거나 당길 때만 움직여요" });
    const c = cart(cg, { w: 1.8 }); c.children.forEach(m => { m.userData.home = null; });
    const fg = asm('force0', root, { title: "밀기, 그다음 당기기", sub: "밀면 나에게서 멀어지고, 당기면 나 쪽으로 와요" });
    const a = arrow(fg, 'red', { r: 0.06, head: 0.36, headR: 0.18, name: "밀기 또는 당기기" });
    const str = stroke(fg, { r: 0.025, pal: 'red', tone: 'hi', name: "줄" });
    labels.push(live(() => V(ox + 0.4, 3.4, 0), () => ({ push: "밀기: 나에게서 멀어져요", pull: "당기기: 나 쪽으로 와요", still: 'still' })[M.phase0(now)], 'num'));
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
    const bg = asm('ball1', root, { title: "공", sub: "밀기 전까지는 가만히 있고, 다시 밀기 전까지는 계속 굴러가요" });
    const b = ball(bg, R, { pal: 'paper', name: "공" });
    const pg = asm('push1', root, { title: "굴러가게 하는 힘", sub: "공이 가는 쪽으로" });
    const a = arrow(pg, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: "굴러가게 밀기" });
    const sg = asm('stop1', root, { title: "멈추게 하는 힘", sub: "공이 굴러가는 방향과 반대로" });
    const s = arrow(sg, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "멈추게 밀기" });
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
    floor(root, x0, n, yS, "위층 바닥"); floor(root, x0, n, yH, "아래층 바닥");
    const lane = (key, y, steps, len, title, sub) => {
      const g = asm(key, root, { title, sub });
      const b = ball(g, R, { pal: key === 'hard2' ? 'red' : 'paper', name: `${title}, 공` });
      const a = arrow(g, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: title });
      ups.push(t => {
        const d = steps * M.roll2(t) * S; b.position.set(x0 + d, y + R, 0); b.rotation.z = -d / R;
        const k = M.kick2(t); if (k > 0.05) setArrow(a, V(x0 - R - 0.2 - len, y + R, 0.5), V(len * k, 0, 0)); else a.visible = false;
      });
      labels.push(mark(title.toLowerCase(), V(x0 - 2.2, y + 1.1, 0)));
      labels.push(live(() => V(x0 + steps * S, y + 1.1, 0), () => M.roll2(now) > 0.97 ? `${steps} steps` : '', "num sm"));
    };
    lane('soft2', yS, M.SOFT2, 0.6, "약하게 밀기", `공이 ${M.SOFT2}걸음 굴러가요`);
    lane('hard2', yH, M.HARD2, 1.6, "세게 밀기", `공이 ${M.HARD2}걸음 굴러가요`);
  }

  // ---------- 1.3 the ball rolls to a wall, the wall pushes it back the other way ----------
  {
    const ox = ST.direction, x0 = ox - 2.8, xw = x0 + M.WALL3 * S + R + 0.15;
    floor(root, x0, M.WALL3);
    const bg = asm('ball3', root, { title: "굴러가는 공", sub: "같은 공이 갔다가 돌아와요" });
    const b = ball(bg, R, { pal: 'paper', name: "공" });
    const v = arrow(bg, 'blue', { r: 0.04, head: 0.26, headR: 0.12, name: "굴러가는 방향" });
    const wg = asm('wall3', root, { title: "벽 한 면", sub: "공을 되밀어서 방향을 바꿔요" });
    part(wg, box(0.3, 2.0, 2.2, 0.04), { pal: 'dark', tone: 'mid', name: "벽", pos: [xw + 0.15, 1.0, 0] });
    const p = arrow(wg, 'red', { r: 0.06, head: 0.34, headR: 0.17, name: "벽이 미는 힘" });
    labels.push(live(() => V(ox + 0.2, 2.8, 0), () => M.goingOut3(now) ? "벽을 향해 굴러가요" : "되돌아 굴러가요", 'num'));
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
    const bg = asm('ball4', root, { title: "굴러가는 공", sub: "블록에 부딪히면 멈춰요" });
    const b = ball(bg, R, { pal: 'paper', name: "공" });
    const back = arrow(bg, 'blue', { r: 0.05, head: 0.3, headR: 0.15, name: "블록이 공을 밀어요" });
    const kg = asm('block4', root, { title: "블록", sub: `가만히 있었는데, 부딪히면서 ${M.SLIDE4}걸음 밀려요` });
    const k = block(kg, [bw, bw, bw], { pal: 'red', name: "블록", moving: true });
    const fwd = arrow(kg, 'red', { r: 0.05, head: 0.3, headR: 0.15, name: "공이 블록을 밀어요" });
    const xb = x0 + M.GAP4 * S + R + bw / 2;
    labels.push(live(() => V(ox + 0.4, 2.6, 0), () => M.U(now) < M.HIT4 ? "공이 굴러가요" : M.U(now) < 0.88 ? "쿵! 블록이 움직여요" : '', 'num'));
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
    const rg = asm('ramp5', root, { title: "경사면", sub: `높이 블록 ${M.HEIGHTS5.join(', ')}개, 한 번에 한 가지씩 시험해요` });
    const wedge = slab(rg, [[-L, 0], [0, 0], [-L, 1]], { depth: 1.2, pal: 'paper', name: "경사면", z: -0.6 }); wedge.userData.home = null; wedge.position.x = foot;
    const blocks = M.HEIGHTS5.map((_, i) => block(rg, [0.7, BH * 0.96, 1.2], { pal: 'base', name: `블록 ${i + 1}`, pos: [foot - L - 0.35, BH * (i + 0.5), 0], moving: true }));
    const bg = asm('ball5', root, { title: "공", sub: "매번 경사면 꼭대기에서 놓아요" });
    const b = ball(bg, R, { pal: 'paper', name: "공" });
    const gg = asm('goal5', root, { title: "골라인", sub: `경사면 아래에서 ${M.GOAL5}걸음 떨어져 있어요` });
    const goal = part(gg, box(0.1, 0.03, 2.4, 0.01), { pal: 'red', tone: 'hi', name: "골라인", pos: [foot + M.GOAL5 * S, 0.02, 0] });
    labels.push(mark('goal', goal.position.clone().add(V(0, 1.5, 0)), "num red"));
    const flags = M.HEIGHTS5.map(h => { const m = ball(bg, R * 0.5, { pal: 'blue', name: `블록 ${h}개 높이의 경사면에서 공이 멈춘 곳` }); m.position.set(foot + M.dist5(h) * S, R * 0.5, 0.6); return m; });
    labels.push(live(() => V(ox + 0.6, 3.6, 0), () => { const h = M.HEIGHTS5[M.trial5(now)], r = M.roll5(now) > 0.97; return `높이 블록 ${h}개${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}${r ? `: ${M.dist5(h)}걸음, ${M.reaches5(h) ? "골라인을 지났어요" : "골라인에 못 미쳤어요"}` : ''}`; }, 'num'));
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
