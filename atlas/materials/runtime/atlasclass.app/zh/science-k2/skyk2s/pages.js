// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "第 6 章", title: "天空中的规律", sub: "太阳、月亮和星星",
    body: `
      <p class="lede">每天早晨，太阳升起来。每天傍晚，它落下去。</p>
      <p>它从<b>东方</b>升起。中午它高高地挂在天上。它在<b>西方</b>落下。</p>
      <p>天空有规律。事情一次又一次地重复发生，所以我们能知道接下来会发生什么。</p>
      <p class="note">千万不要直接看太阳。它会伤害你的眼睛。</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "太阳一天的路径",
  },
  {
    kicker: "6.1 · 1年级", title: "一天中的影子", sub: "长、短、长",
    body: `
      <p class="lede">一根杆子立在阳光下。它的影子指向和太阳相反的方向。</p>
      <p>早晨，太阳低。影子长。</p>
      <p>中午，太阳高。影子短。</p>
      <p>傍晚，太阳又变低了。影子又变长了，不过现在它指向另一边。</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "一天中杆子的影子",
  },
  {
    kicker: '6.2 · Grade 1', title: "昼夜", sub: "地球在转动",
    body: `
      <p class="lede">太阳照亮地球的一半。这一半是白天。另一半是黑夜。</p>
      <p>地球每${M.HOURS}小时完整地转一圈。随着它转动，你的家转进光里，然后又转出去。</p>
      <p>所以太阳看起来会升起和落下。其实是地球在转。</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "地球转动，从白天转到黑夜",
  },
  {
    kicker: "6.3 · 1年级", title: "月亮的形状", sub: "每个月重复的规律",
    body: `
      <p class="lede">月亮看起来在变形状。其实它并没有变。</p>
      <p>太阳总是照亮月亮的一半。月亮绕着地球转，我们看到被照亮的那一半的多一点或少一点。</p>
      <p>它从细细的<b>月牙</b>，变成<b>半月</b>，再变成圆圆的<b>满月</b>，然后再变回去。这要花大约${M.MONTH}天。然后又重新开始。</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "一个月里月亮的形状",
  },
  {
    kicker: "6.4 · 1年级", title: "Stars", sub: "一直都在",
    body: `
      <p class="lede">晚上你能看到很多星星。白天看不到。</p>
      <p>白天星星还在那里。太阳的光太亮了，把它们遮住了。</p>
      <p>太阳也是一颗星星。它是离我们最近的星星。</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "星星在夜里出来",
  },
  {
    kicker: "6.5 · 1年级", title: "长的白天，短的白天", sub: "一年里的日照",
    body: `
      <p class="lede">有些日子的白天比别的日子长。</p>
      <p>柱子表示芝加哥每个月某一天的白天有几个小时。</p>
      <p>12 月，白天只有大约${winter}小时。6 月，大约有${summer}小时。</p>
      <p>冬天的白天短。夏天的白天长。这个规律每年都会回来。</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "芝加哥的白天有几个小时",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "我们面朝南。东在左边。西在右边。", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "在东边升高，在西边落下。", facts: s => [['time', M.clockText(s.c)], ["一天中的某一段时间", M.part(s.c)]] },
  post1: { text: "它挡住阳光，形成影子。", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "早晨和傍晚低，中午高。", facts: s => [["在天空中的高度", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "太阳低时影子长。太阳高时影子短。", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "它照亮地球朝向它的那一半。", facts: () => [['lights', "地球的一半"]] },
  earth2: { text: "它一天转一圈。", facts: () => [["转一圈", `${M.HOURS} hours`]] },
  you2: { text: "你的家转进白天，再转进黑夜。", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "这些形状按顺序出现，然后重新开始。", facts: () => [["所有的形状", `约 ${M.MONTH} 天`]] },
  moon3: { text: "我们看到它被照亮的那一半的多一点或少一点。", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["新月之后的天数", `${M.day3(s.c)}`]] },
  sky4: { text: "白天亮。夜里暗。", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "一直都在。白天被阳光遮住了。", facts: () => [["画出的星星", `${M.STARS}`]] },
  sun4: { text: "最近的星星。它的光遮住了别的星星。", facts: () => [] },
  chart5: { text: "夏天白天长，冬天白天短。", facts: s => [[M.MONTHS[M.month5(s.c)], `约 ${M.HOURS5[M.month5(s.c)]} 小时`], ["12月", `约 ${winter} 小时`], ["6月", `约 ${summer} 小时`]] },
};
