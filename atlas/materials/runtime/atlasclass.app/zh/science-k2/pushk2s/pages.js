// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "第1章", title: "推和拉", sub: "是什么让东西动起来",
    body: `
      <p class="lede">一辆小车停在那里。它自己不会动。</p>
      <p>给它一个<b>推</b>。它就离你远去。</p>
      <p>给它一个<b>拉</b>。它就朝你过来。</p>
      <p>推和拉能让东西动起来。它们也能让东西停下，让东西转向。</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "一个推和一个拉",
  },
  {
    kicker: "1.1 · 幼儿园", title: "start 和 stop", sub: "一个推可以做到两件事",
    body: `
      <p class="lede">球是不动的。没有东西让它动。</p>
      <p>一个推让它滚起来。它朝着推的方向滚。</p>
      <p>然后，朝另一个方向推一下，它就停了。</p>
      <p>不动的东西会一直不动，直到有推或拉让它动起来。</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "让球动起来，再让它停下",
  },
  {
    kicker: "1.2 · 幼儿园", title: "轻和重", sub: "推得有多用力？",
    body: `
      <p class="lede">两个球，各得到一次推。</p>
      <p>上面的球得到轻推。它滚了${M.SOFT2}步。</p>
      <p>下面的球得到重推。它滚了${M.HARD2}步。</p>
      <p>推得越重，东西就走得越<b>快</b>、越<b>远</b>。</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "一次轻推和一次重推",
  },
  {
    kicker: "1.3 · 幼儿园", title: "转向", sub: "一个推可以改变它前进的方向",
    body: `
      <p class="lede">球朝着一面墙滚去。</p>
      <p>它撞到墙上。墙把它推回来。现在球朝另一个方向滚。</p>
      <p>一个推能改变东西运动的<b>方向</b>。</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "被墙挡回来的球",
  },
  {
    kicker: "1.4 · 幼儿园", title: "砰！", sub: "两个东西碰到一起的时候",
    body: `
      <p class="lede">一个滚动的球撞到一个不动的方块。</p>
      <p>球推着方块。方块移动了${M.SLIDE4}步。</p>
      <p>方块也推着球。球停下来了。</p>
      <p>东西相撞时，它们会互相推对方。</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "一个球撞到一个方块",
  },
  {
    kicker: "1.5 · 幼儿园到2年级", title: "测试你的想法", sub: "哪个斜坡能让球到达终点线？",
    body: `
      <p class="lede">球必须滚过终点线。终点线在${M.GOAL5}步远的地方。</p>
      <p>全班测试一个斜坡${H.length}次：${H.join(', ')}块积木高。每次都数一数球滚了几步。</p>
      <table class="data"><tr><th>积木高度（块）</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>滚了几步</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>斜坡越高，球就走得越快、越远。只有${H.find(M.reaches5)}块积木高的斜坡能让球越过终点线。</p>
      <p>试一试。数一数。然后选出<b>行得通</b>的想法。</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "在三种高度下测试的斜坡",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "推和拉都由你来做。", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "小车只有被推或被拉时才会动。", facts: s => [["离起点的步数", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "推让它远离。拉让它朝你过来。", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "不被推就一直不动。被再次推之前，一直滚动。", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "这个推让球滚起来。", facts: () => [['push', "它滚动的方向"]] },
  stop1: { text: "这个推和滚动的方向相反。它让球停下。", facts: () => [['push', "反方向"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "轻推：慢，走不远。", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "重推：快，走得远。", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "同一个球，出去又回来。", facts: s => [['going', M.goingOut3(s.c) ? "朝着墙" : 'back']] },
  wall3: { text: "墙把球推回来，让它转向。", facts: () => [["到墙的步数", `${M.WALL3}`]] },
  ball4: { text: "滚动的球推着方块，然后停下。", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "这一撞推动了不动的方块。它动起来了。", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "斜坡越高，球越快。", facts: s => [["积木高度（块）", `${H[M.trial5(s.c)]}`], ["滚了几步", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "每次都从顶上松手。不推。", facts: s => [["滚了几步", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `球必须滚过${M.GOAL5}步。`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "越过整点" : 'short']) },
};
