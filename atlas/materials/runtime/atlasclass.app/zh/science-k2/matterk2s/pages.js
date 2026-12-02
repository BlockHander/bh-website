// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "第 7 章", title: "材料", sub: "东西是用什么做的",
    body: `
      <p class="lede">每样东西都是用某种东西做成的。做成它的东西，就是它的<b>材料</b>。</p>
      <p>这里有${M.MATS.length}种材料：${M.MATS.map(m => m.name.toLowerCase()).join(', ')}。</p>
      <p>每一种都有自己的<b>性质</b>。它是硬的还是软的？它能弯吗？你能透过它看到对面吗？</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "五种材料",
  },
  {
    kicker: "7.1 · 2年级", title: "按性质分类", sub: "一次测一项",
    body: `
      <p class="lede">科学家按性质给东西分类。</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} 是：${yesOf(t.key).join(', ')}。</li>`).join('')}</ul>
      <p>每一次测试，都用新的方式给同样的方块分类。</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "给五个方块分类",
  },
  {
    kicker: "7.2 · 2年级", title: "固体和液体", sub: "保持自己的形状，还是变成容器的形状",
    body: `
      <p class="lede">方块是<b>固体</b>。不管放在哪里，它都保持自己的形状。</p>
      <p>水是<b>液体</b>。它会变成容器的形状。</p>
      <p>把${M.WATER_ML} mL 水从高杯子倒进宽碗里。它现在看起来又矮又宽。但它还是同样的水，水量也一样多。</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "同样的水，两种形状",
  },
  {
    kicker: "7.3 · 2年级", title: "最适合这项工作的材料", sub: "测一测",
    body: `
      <p class="lede">用哪种材料做弹力球最好？全班测试三个球。</p>
      <p>他们让每个球从${M.DROP_CM} cm 的高度落下，看它能弹回多高。</p>
      <table class="data"><tr><th>球</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>弹起高度 (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>橡胶球弹得最高。橡胶是做弹力球最好的材料。</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "三个落下的球",
  },
  {
    kicker: "7.4 · 2年级", title: "小块拼成新东西", sub: "拆开，再重新搭起来",
    body: `
      <p class="lede">这里有${M.BLOCKS4}个方块搭成的一座塔。</p>
      <p>把塔拆开。用同样的${M.BLOCKS4}个方块搭一座桥。</p>
      <p>许多大东西都是由小块组成的。同样的小块可以搭成新的东西。</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "塔变成了桥",
  },
  {
    kicker: "7.5 · 2年级", title: "加热和冷却", sub: "有些变化能变回去，有些不能",
    body: `
      <p class="lede">加热能改变材料。冷却也能。</p>
      <p>把冰块加热，它就融化成水。把水冷却，它又冻成冰。这种变化可以<b>变回去</b>。</p>
      <p>把鸡蛋煮熟，它就变白、变硬。再让它冷下来，它还是熟的。这种变化不能变回去。</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "加热和冷却的冰与鸡蛋",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "每种材料都有自己的性质。", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "左边是“是”。右边是“不是”。", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "同样的方块，每次用新的方式分类。", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "固体保持自己的形状。", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "液体会变成容器的形状。", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "碗" : "杯子"]] },
  stick3: { text: "每个球都从同样的高度落下。", facts: () => [["落下的高度", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `一个${b.name.toLowerCase()}球。`, facts: () => [["落下的高度", `${M.DROP_CM} cm`], ["弹回的高度", `${b.cm} cm`]] }])),
  blocks4: { text: "同样的小块，新的形状。", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "一座桥" : "一座塔"]] },
  ice5: { text: "暖了就融化。冷了就冻住。它可以变回去。", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["冰融化了", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "煮熟了就是熟了。它不能变回去。", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "生的还是在煮"]] },
};
