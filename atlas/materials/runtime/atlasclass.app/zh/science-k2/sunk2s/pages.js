// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 2 章", title: "阳光、温暖与天气", sub: "太阳让地面变暖",
    body: `
      <p class="lede">阳光让东西变暖。</p>
      <p>全班把两支温度计放在外面。一支在阳光下。一支在阴凉处。</p>
      <p>早晨，两支都显示${M.START0}°。中午，阳光下的那支显示${M.SUN0}°。阴凉处的那支显示${M.SHADE0}°。</p>
      <p>天气变<b>暖</b>时，红线就往上升。</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "阳光下和阴凉处",
  },
  {
    kicker: "2.1 · 幼儿园", title: "太阳让东西变暖", sub: "沙子、岩石和水",
    body: `
      <p class="lede">太阳照在沙子、岩石和水上。</p>
      <p>全班早晨检查它们。三样都是${M.START1}°。</p>
      <p>中午再检查一次：</p>
      <table class="data"><tr><th>东西</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>中午</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>三样东西在阳光下都变暖了。有的比别的暖得更多。</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "太阳下的沙子、岩石和水",
  },
  {
    kicker: '2.2 · Kindergarten', title: "做一块阴凉", sub: "挡住阳光，保持凉爽",
    body: `
      <p class="lede">操场上有一处地方变得很热。</p>
      <p>全班搭了一个<b>遮阳棚</b>。它挡住阳光。</p>
      <p>在阳光下，这个地方是${M.OPEN2}°。在遮阳棚下，是${M.UNDER2}°。</p>
      <p>一棵树、一把伞或一个屋顶，都能造出阴凉。</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "热点上方的遮阳棚",
  },
  {
    kicker: "2.3 · 幼儿园", title: "天气是什么样的？", sub: "抬头看看天，再看看温度计",
    body: `
      <p class="lede"><b>天气</b>就是今天天空和空气的样子。</p>
      <p>它可能是${M.KINDS3.slice(0, -1).join(", ")}，也可能是${M.KINDS3.at(-1)}。它也可能有风。</p>
      <p>我们看天空。我们读温度计，看有多暖和。</p>
      <p>天气每天都可能不同。</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "四种天气",
  },
  {
    kicker: "2.4 · 幼儿园", title: "天气有规律", sub: "数一数天数",
    body: `
      <p class="lede">全班每天都记录${M.MONTH4}的天气。</p>
      <table class="data"><tr><th>天气</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>天数</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>${cap(M.most4)}的天数最多。${cap(M.least4)}的天数最少。</p>
      <p>有些规律每年都会回来。夏天暖和。冬天寒冷。</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `我们${M.MONTH4}的天气`,
  },
  {
    kicker: "2.5 · 幼儿园", title: "为风暴做好准备", sub: "天气预报告诉我们将要发生什么",
    body: `
      <p class="lede"><b>天气预报</b>告诉我们天气将会怎样。</p>
      <p>这条预报说风暴要来了。风暴来之前，一家人走进屋里。</p>
      <p>风暴可能带来大风、大雨和闪电。听到雷声，就要进屋。</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "风暴滚滚而来",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "太阳的光让地面变暖。", facts: () => [["照在", "空旷的地面"]] },
  inSun0: { text: "这一支放在阳光下。", facts: s => [['now', `${M.sun0(s.c)}°`], ["中午", `${M.SUN0}°`]] },
  inShade0: { text: "这一支放在遮阳棚下。", facts: s => [['now', `${M.shade0(s.c)}°`], ["中午", `${M.SHADE0}°`]] },
  sun1: { text: "太阳照在三样东西上。", facts: () => [['morning', `每样${M.START1}°`]] },
  sand1: { text: "太阳下的沙子。", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["中午", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "太阳下的岩石。", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["中午", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "太阳下的水。", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["中午", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "中午的太阳照下来。", facts: () => [["在空旷的地面上", `${M.OPEN2}°`]] },
  shade2: { text: "遮阳棚挡住阳光。", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "在阳光下"]] },
  spot2: { text: "遮阳棚下的地方更凉。", facts: s => [['now', `${M.ground2(s.c)}°`], ["在阳光下", `${M.OPEN2}°`], ["在阴影里", `${M.UNDER2}°`]] },
  sky3: { text: "天空每天都会变。", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "温度计告诉我们有多暖和。", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `${M.MONTH4}的每一天画一个记号。`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `${cap(M.most4)}的天数最多。`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "风暴来时，屋里是安全的地方。", facts: () => [["进屋", "风暴来之前"]] },
  family5: { text: "他们听到了天气预报，做好了准备。", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "走进屋里"]] },
  storm5: { text: "乌云、下雨和闪电。", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "天气预报告诉我们将要来的天气。", facts: s => [['says', M.stage5(s.c)]] },
};
