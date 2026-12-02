// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "第 3 章", title: "地图和地球仪", sub: "图例、方向、陆地和水",
    body: `
      <p class="lede"><b>地球仪</b>是地球的模型。它是圆的，和地球一样。</p>
      <p>蓝色是水。白色是陆地。红色图钉插在美国上。</p>
      <p>地球的大部分被水覆盖：100 份里大约有 ${M.WATER} 份。</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "地球仪上的地球",
  },
  {
    kicker: '3.1', title: "从上往下看的图", sub: "地图是什么",
    body: `
      <p class="lede"><b>地图</b>是从上往下看一个地方时画出的图。</p>
      <p>想一想，一只鸟飞过一座小镇。它看到的是房子的顶、树和道路。</p>
      <p>看小镇慢慢压平。现在它是一幅地图了。你可以画一幅你房间或学校的地图。</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "一座小镇，然后是它的地图",
  },
  {
    kicker: '3.2', title: "地图图例", sub: "符号是什么意思",
    body: `
      <p class="lede">地图用<b>符号</b>：用小小的形状代表真实的东西。</p>
      <p><b>图例</b>说明每个符号是什么意思。</p>
      <table class="data"><tr><th>符号</th><th>意思</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>先在图例里找到一个符号。再在地图上找到它。</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "一幅地图和它的图例",
  },
  {
    kicker: '3.3', title: "往哪边走？", sub: "北、南、东、西",
    body: `
      <p class="lede">有 4 个主要<b>方向</b>：北、南、东、西。</p>
      <p>在大多数地图上，上方是北。下方是南。右边是东。左边是西。</p>
      <p><b>指南针玫瑰图</b>标出方向。</p>
      <p>要去公园，先向北走 ${M.NORTH3} 个街区。再向东走 ${M.EAST3} 个街区。</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "走路去公园",
  },
  {
    kicker: '3.4', title: "陆地与水域", sub: "地形和水域",
    body: `
      <p class="lede">地球上有许多种陆地和水。</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b>是${what}。</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "陆地与水域",
  },
  {
    kicker: '3.5', title: "大洲和大洋", sub: "最大的陆地和最大的水",
    body: `
      <p class="lede">最大的几块陆地叫<b>大洲</b>。一共有 ${M.CONTINENTS.length} 个。</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}。</p>
      <p>最大的几片水域叫<b>大洋</b>。一共有 ${M.OCEANS.length} 个。</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}。</p>
      <p>美国在北美洲这个大洲上。</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "地球仪转起来",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "地球仪是一个小小的、圆圆的地球模型。", facts: () => [['water', `100 份里大约有 ${M.WATER} 份`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "美国，在北美洲。", facts: () => [['continent', "北美洲"]] },
  town1: { text: "一座有房子、树和一条路的小镇。", facts: s => [["被看成", M.flat1(s.c) > 0.5 ? "一幅地图" : "一座小镇"]] },
  school1: { text: "从上往下看，学校只是一个形状。", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "画成地图的小镇。", facts: () => [["观看角度", 'above']] },
  school2: { text: "学校，用一个符号表示。", facts: () => [['symbol', "红色方块"]] },
  key2: { text: "图例说明每个符号是什么意思。", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "街道交叉，围出一个个街区。", facts: () => [["已走的街区", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "路从家里出发。", facts: () => [['start', 'home']] },
  park3: { text: "路在公园结束。", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "地图上方是北。", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "先向北，再向东。", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "几座山、一座小山、一片平原和一座岛屿。", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "一条河、一个湖和大海。", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "现在说到的这个。", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "地球仪在转，就像地球每天自转一样。", facts: s => [["正对着你", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
