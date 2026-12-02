// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "第 1 章", title: "推與拉", sub: "是什麼讓東西動起來",
    body: `
      <p class="lede">一輛小車停著不動。它不會自己動。</p>
      <p>給它一個<b>推</b>。它就離你遠去。</p>
      <p>給它一個<b>拉</b>。它就朝你過來。</p>
      <p>推和拉能讓東西動起來。它們也能讓東西停下來,或轉個方向。</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "一個推和一個拉",
  },
  {
    kicker: "1.1 · 幼兒園", title: "起點與終點", sub: "推可以兩樣都做到",
    body: `
      <p class="lede">球停著不動。沒有東西讓它動。</p>
      <p>一推,它就開始滾。它會朝推的方向滾。</p>
      <p>然後從另一邊推一下,它就停下來。</p>
      <p>不動的東西會一直不動,直到有推或拉讓它動。</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "讓球開始滾和停下來",
  },
  {
    kicker: "1.2 · 幼兒園", title: "輕和重", sub: "推的力量有多大?",
    body: `
      <p class="lede">兩顆球各被推了一下。</p>
      <p>上面那顆球被輕輕推一下。它滾了 ${M.SOFT2} 步。</p>
      <p>下面那顆球被重重推一下。它滾了 ${M.HARD2} 步。</p>
      <p>推得越重,東西就跑得越<b>快</b>、越<b>遠</b>。</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "一次輕推和一次重推",
  },
  {
    kicker: "1.3 · 幼兒園", title: "轉個方向", sub: "推可以改變它前進的方向",
    body: `
      <p class="lede">球朝牆壁滾過去。</p>
      <p>它撞到牆。牆把它推回來。現在球往另一個方向滾。</p>
      <p>推可以改變東西移動的<b>方向</b>。</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "被牆壁彈回去的球",
  },
  {
    kicker: "1.4 · 幼兒園", title: "碰!", sub: "當兩樣東西碰在一起",
    body: `
      <p class="lede">一顆滾動的球撞到一塊不動的積木。</p>
      <p>球推了積木。積木移動了 ${M.SLIDE4} 步。</p>
      <p>積木也推了球。球就停下來。</p>
      <p>東西相撞的時候,它們會互相推對方。</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "一顆球撞到一塊積木",
  },
  {
    kicker: "1.5 · 幼兒園到 2 年級", title: "測試你的想法", sub: "哪一個斜坡能到達目標?",
    body: `
      <p class="lede">球必須滾過目標。目標在 ${M.GOAL5} 步遠的地方。</p>
      <p>全班測試斜坡 ${H.length} 次:${H.join(', ')} 塊積木高。他們每次都數有幾步。</p>
      <table class="data"><tr><th>積木高度</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>滾了幾步</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>斜坡越高,球就跑得越快、越遠。只有 ${H.find(M.reaches5)} 塊積木高的斜坡,球才能滾過目標。</p>
      <p>試試看。數一數。然後選出<b>行得通</b>的想法。</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "從三種高度測試的斜坡",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "推和拉都是你在做。", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "小車只有被推或被拉的時候才會動。", facts: s => [["離起點的步數", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "推讓它離開。拉讓它朝你過來。", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "被推之前不動。被再推一次之前一直滾。", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "這一推讓球開始滾。", facts: () => [['push', "它滾的方向"]] },
  stop1: { text: "這一推和滾動的方向相反。它讓球停下來。", facts: () => [['push', "反方向"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "輕推:慢,滾不遠。", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "重推:快,滾得遠。", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "同一顆球,出去再回來。", facts: s => [['going', M.goingOut3(s.c) ? "朝向牆壁" : 'back']] },
  wall3: { text: "牆把球推回來,讓球轉了方向。", facts: () => [["到牆的步數", `${M.WALL3}`]] },
  ball4: { text: "滾動的球推了積木,然後停下來。", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "這一碰推了不動的積木。它就動了。", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "斜坡越高,球越快。", facts: s => [["積木高度", `${H[M.trial5(s.c)]}`], ["滾了幾步", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "每次都從最上面放手。不要推。", facts: s => [["滾了幾步", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `球必須滾過 ${M.GOAL5} 步。`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "過了整點" : 'short']) },
};
